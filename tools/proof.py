"""Read back a film print after reel.js and mix.py --export.

    python3 tools/proof.py de flash hers

Check every timestamp, decode every frame and compare the embedded
captions to the text edition. A contact sheet cannot reveal a one-frame
flash. Save a list of the abrupt changes for a human to look at.
"""
import argparse
import hashlib
import json
import os
from pathlib import Path
import re
import subprocess as sp

import numpy as np

from framing import PORTRAIT, shelf


def read(folder, file):
    return json.loads((folder / file).read_text())


def decoder():
    """Optional hardware readback of our 8-bit, progressive H.264 prints."""
    return ["-c:v", "h264_cuvid"] if os.environ.get("VIDEO_DECODER") == "cuvid" else []


def decode(file, frames):
    # Decode the entire stream even though the contact samples are small.
    # No interpolation or frame duplication. A missing frame is an error.
    w, h = (90, 160) if PORTRAIT else (160, 90)
    ff = ["ffmpeg", "-v", "error", "-nostdin", "-xerror", "-threads", "3",
          *decoder(), "-i", file, "-map", "0:v:0", "-vsync", "0", "-filter_threads", "1",
          "-vf", f"format=yuv420p,scale={w}:{h}:flags=area,format=gray", "-f", "rawvideo", "-"]
    run = sp.run(ff, stdout=sp.PIPE, check=True)
    pixels = np.frombuffer(run.stdout, np.uint8)
    assert len(pixels) == w * h * frames, (file, len(pixels), frames)
    return pixels.reshape(-1, h, w)


def timing(file, frames):
    pts = sp.check_output([
        "ffprobe", "-v", "error", "-select_streams", "v:0",
        "-show_entries", "packet=pts_time,duration_time", "-of", "csv=p=0", file,
    ], text=True).splitlines()
    entries = sorted([list(map(float, s.split(",")[:2])) for s in pts if s])
    assert len(entries) == frames
    assert all(abs(n / 25 - t) < .00001 and abs(d - .04) < .00001 for n, (t, d) in enumerate(entries))


def subtitles(file, tracks):
    CC = file.parent / "CC"
    srt = (CC / (file.stem + ".srt")).read_text().strip()
    vtt = (CC / (file.stem + ".vtt")).read_text().strip()
    embedded = sp.check_output([
        "ffmpeg", "-v", "error", "-nostdin", "-i", file, "-map", "0:s:0", "-f", "srt", "-",
    ], text=True).strip()
    assert embedded == srt, f"{file} embedded captions diverged"
    assert re.sub(r"(\d\d:\d\d:\d\d),(\d{3})", r"\1.\2", srt) == vtt.removeprefix("WEBVTT\n\n")
    blocks = srt.split("\n\n")
    assert len(blocks) == tracks
    rate, longest, shortest, rows = [], 0, 100000, 0
    def seconds(stamp):
        h, m, s = stamp.replace(",", ".").split(":")
        return int(h) * 3600 + int(m) * 60 + float(s)
    for i, block in enumerate(blocks):
        n, times, *lines = block.splitlines()
        a, b = map(seconds, times.split(" --> "))
        assert i + 1 == int(n) and b > a >= 0 and lines
        longest = max(longest, *map(len, lines))
        rows = max(rows, len(lines))
        shortest = min(shortest, b - a)
        rate.append(len(" ".join(lines)) / (b - a))
    return dict(count=tracks, rows=rows, longest=longest, shortest=round(shortest, 3),
                maxCps=round(max(rate), 1), medianCps=round(float(np.median(rate)), 1))


def flicker(pictures):
    # A saturated point near the lens can light up just one corner. A
    # whole-frame average is then uninformative. Compare the 144 tiles
    # against both of their neighbours in time, looking for a single
    # isolated jump. The list is for editorial inspection, not a medical
    # assessment of photosensitivity.
    frames = len(pictures)
    rows, columns = pictures.shape[1] // 10, pictures.shape[2] // 10
    grid = pictures.reshape(frames, rows, 10, columns, 10).mean(axis=(2, 4))
    change = np.diff(grid, axis=0)
    incoming, outgoing = change[:-1], -change[1:]
    rise = np.minimum(incoming, outgoing)
    fall = np.minimum(-incoming, -outgoing)
    outside = np.abs(grid[2:] - grid[:-2])
    net = np.maximum(rise, fall) - outside
    outliers = []
    for t in np.flatnonzero(net.max(axis=(1, 2)) >= 44):
        y, x = np.unravel_index(net[t].argmax(), (rows, columns))
        amplitude = min(abs(incoming[t, y, x]), abs(outgoing[t, y, x]))
        outliers.append(dict(frame=int(t + 1), x=int(x), y=int(y),
                             count=int(np.sum(net[t] > 28)),
                             amplitude=round(float(np.copysign(amplitude, incoming[t, y, x])), 1)))
    return outliers


def exposure(pictures):
    """Catch large clipped regions, even if they last for a whole shot.

    A deferred point sprite once filled the image with a black arc on
    white for over a second. Neither an isolated flash nor a dark frame,
    it had an ordinary mean brightness. Look for BOTH extremes together.
    Keep the brightest frame and the most extreme split for inspection.
    """
    dark = (pictures < 8).mean(axis=(1, 2))
    white = (pictures > 247).mean(axis=(1, 2))
    total = dark + white
    both = np.minimum(dark, white)
    suspect = np.flatnonzero((total > .80) & (both > .075))

    def levels(n):
        return [int(n), round(float(dark[n]), 4), round(float(white[n]), 4)]

    return dict(frames=len(pictures), lost=list(map(int, suspect)),
                brightest=levels(np.argmax(white)), split=levels(np.argmax(both)))


def review(pictures, cues):
    light = pictures.mean(axis=(1, 2))
    peak = pictures.max(axis=(1, 2))
    # Cap working memory on long films. Compute how much changed between
    # each picture and the one before it, including segment boundaries.
    steps = []
    for i in range(0, len(light)-1, 200):
        step = np.diff(pictures[i:i+201].astype("f"), axis=0)
        steps.extend(np.sqrt(np.mean(step * step, axis=(1, 2))).tolist())
    delta = np.asarray([0.] + steps)
    quick = np.r_[False, (delta[1:-1] > 28) & (delta[2:] > 28), False]
    near = []
    for i in np.flatnonzero(quick):
        before, after = pictures[i-1].astype(float), pictures[i+1].astype(float)
        if np.sqrt(np.mean((before - after)**2)) < .4 * min(delta[i], delta[i+1]):
            near.append(int(i))
    changes = []
    for i in np.argsort(delta)[::-1]:
        if delta[i] < 14 or len(changes) >= 16:
            break
        if all(abs(i - n) > 12 for n in changes):
            changes.append(int(i))
    def runs(mask):
        edges = np.diff(np.asarray([0, *mask, 0], np.int8))
        return list(zip(map(int, np.flatnonzero(edges == 1)), map(int, np.flatnonzero(edges == -1))))
    dark = [(a, b) for a, b in runs(peak <= 5) if a > 20 and b < len(light)-20]
    static = [(a, b) for a, b in runs(delta < .07) if b - a >= 25*3]
    # Keep one small, reproducible measure of movement for the shot
    # register. This includes fades, type and light as well as motion.
    starts = [round(line["begin"] * 25) for line in cues]
    starts[0] = 0
    intervals = []
    for i, line in enumerate(cues):
        a = starts[i]
        b = starts[i + 1] if i + 1 < len(cues) else len(delta)
        assert 0 <= a < b <= len(delta)
        values = delta[a:b]
        intervals.append(dict(key=line["key"], start=a, until=b,
                              mean=round(float(values.mean()), 3),
                              strongest=int(a + np.argmax(values)),
                              maximum=round(float(values.max()), 3)))
    return dict(movement=intervals, glints=flicker(pictures), exposure=exposure(pictures),
                flashes=near, black=dark, still=static,
                changes=[[n, round(float(delta[n]), 2)] for n in sorted(changes)],
                brightness=[round(float(light.min()), 3), round(float(light.max()), 3)])


def audio_digest(file):
    # Hash just the AAC packets. A player can switch formats between films
    # without changing a single sample of a matched performance.
    return sp.check_output([
        "ffmpeg", "-v", "error", "-nostdin", "-i", file, "-map", "0:a:0",
        "-c:a", "copy", "-f", "hash", "-hash", "sha256", "-",
    ], text=True).strip().split("=")[1]


def prove(language, name):
    assert re.fullmatch(r"[a-z-]+", name)
    folder = Path(".look/roll") / shelf(language) / f"{name}-1080-25-soft"
    metadata = read(folder, "encoded.json")
    file = Path(metadata["destination"] + ".mp4")
    with file.open("rb") as stream:
        digest = hashlib.file_digest(stream, "sha256").hexdigest()
    assert file.stat().st_size == int(metadata["format"]["size"])
    movie = read(folder, "cues.json")
    assert movie["complete"] and movie["language"] == language and movie["film"] == name
    count = movie["frames"]
    video = metadata["streams"][0]
    assert (video["width"], video["height"]) == ((1080, 1920) if PORTRAIT else (1920, 1080))
    timing(file, count)
    cc = subtitles(file, metadata["tracks"])
    mix = read(Path(".look/mixes") / (shelf(language) + "-export"), name + ".measured.json")
    assert mix["output"] == "MP4" and mix["language"] == language and mix["film"] == name
    assert abs(mix["seconds"] - count / 25) < .043 and not mix["warnings"], mix["warnings"]
    checked = review(decode(file, count), movie["lines"])
    report = dict(file=str(file), sha256=digest, frames=count, language=language, name=name,
                  seconds=count/25, captions=cc, warnings=mix["warnings"], **checked)
    if (folder / "paired.json").is_file():
        assert PORTRAIT
        original = folder.parents[1] / language / folder.name
        pair = read(folder, "paired.json")
        reference = read(original, "proof.json")
        assert pair["sha256"] == reference["sha256"] and pair["file"] == reference["file"]
        assert read(original, "cues.json")["lines"] == movie["lines"]
        assert count == reference["frames"] and reference["captions"] == cc
        source = Path(reference["file"])
        assert (source.parent / "CC" / (source.stem + ".vtt")).read_bytes() == (
            file.parent / "CC" / (file.stem + ".vtt")).read_bytes()
        report["audio"] = audio_digest(file)
        assert audio_digest(source) == report["audio"], "Paired soundtrack changed"
        report["paired"] = pair["sha256"]
    print(language, name, count, "frames", cc, {k: v for k, v in checked.items() if k in ["black", "flashes", "still"] and v})
    if checked["glints"]:
        print("Check local light changes", len(checked["glints"]),
              sorted(checked["glints"], key=lambda item: -abs(item["amplitude"]))[:2])
    lost = report["exposure"]["lost"]
    assert not lost, (file, "Review large black and white regions", lost[:10], lost[-1:])
    save(folder, report)
    return report


def save(folder, report):
    draft = folder / "proof.json.part"
    draft.write_text(json.dumps(report, indent=2) + "\n")
    draft.replace(folder / "proof.json")


def check_exposure(language, name):
    """Apply the same check to a complete earlier print with a proven digest."""
    assert re.fullmatch(r"[a-z-]+", name)
    folder = Path(".look/roll") / shelf(language) / f"{name}-1080-25-soft"
    proof = read(folder, "proof.json")
    assert proof["language"] == language and proof["name"] == name
    file = Path(proof["file"])
    if "exposure" not in proof:
        with file.open("rb") as stream:
            assert hashlib.file_digest(stream, "sha256").hexdigest() == proof["sha256"]
        proof["exposure"] = exposure(decode(file, proof["frames"]))
        save(folder, proof)
    result = proof["exposure"]
    print(file, result["frames"], "frames", result["brightest"], result["split"], flush=True)
    assert result["frames"] == proof["frames"] and not result["lost"], result["lost"][:10]


if __name__ == "__main__":
    cli = argparse.ArgumentParser(description=__doc__)
    cli.add_argument("language", choices=["de", "en"])
    cli.add_argument("films", nargs="+")
    cli.add_argument("--exposure", action="store_true", help="check for large simultaneous black and white regions")
    args = cli.parse_args()
    for item in args.films:
        (check_exposure if args.exposure else prove)(args.language, item)
