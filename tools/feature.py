"""One uninterrupted, chaptered screening of the 18 approved prints.

    node tools/prologue.js
    python3 tools/feature.py de --study say moonstone
    python3 tools/feature.py de

There are no speech fades. At each return to the lake, cut on the star.
Keep the uncompressed performances, mix just the shore between the two,
and encode the full soundtrack once. All edit decisions use whole frames.
"""
import argparse
import hashlib
import json
import os
from pathlib import Path
import re
import subprocess as sp

import numpy as np
from scipy.io import wavfile

from proof import decoder, read, timing, subtitles
from mix import RATE, measure, projections, check_levels

FPS = 25
SAMPLES = RATE // FPS
BEFORE, AFTER = 13, 17
FF = ["ffmpeg", "-v", "error", "-nostdin", "-y", "-threads", "2", "-filter_threads", "1"]
NAMES = {"de": ("Die 39 Minuten", "Deutsch", "deu"), "en": ("The 39 Minutes", "English", "eng")}


def digest(file):
    with file.open("rb") as stream:
        return hashlib.file_digest(stream, "sha256").hexdigest()


def write(path, data):
    part = path.with_suffix(".json.part")
    part.write_text(json.dumps(data, ensure_ascii=False, indent=2) + "\n")
    part.replace(path)


def frames(file, first, count):
    """Sample luminance in display order. Never seek by I-frame number."""
    data = sp.check_output([
        *FF, *(["-ss", f"{first / FPS:.2f}"] if first else []), "-i", file, "-map", "0:v:0", "-frames:v", str(count),
        "-vf", "scale=480:270:flags=area,format=gray", "-threads", "1", "-f", "rawvideo", "-",
    ])
    return np.frombuffer(data, np.uint8).reshape(count, 270, 480).astype(np.float32)


def landing(previous, film):
    # The incoming lake has become visible and the star is breathing.
    # Choose the closest match, including the star's shape, not just
    # the average exposure. The following frame must still be matched.
    options = frames(film, 18, 15)
    changes = options - previous
    error = np.mean(changes ** 2, axis=(1, 2)) ** .5
    centre = np.mean(changes[:, 64:164, 190:290] ** 2, axis=(1, 2)) ** .5
    score = error + centre * .15
    slot = int(np.argmin(score[:-1] + .2 * score[1:]))
    assert error[slot] < 6 and error[slot + 1] < 8, (film, error)
    return 18 + slot, round(float(error[slot]), 3)


def series_names():
    script = "import {fieldnotes} from './shared/together/fieldnotes.js'; console.log(Object.keys(fieldnotes).join(' '))"
    names = sp.check_output(["node", "--input-type=module", "-e", script], text=True).split()
    assert len(set(names)) == len(names) == 18
    return names


def programme(directory, language, study):
    names = series_names()
    select = study or names
    assert len(select) >= 2 and select == names[names.index(select[0]):names.index(select[0]) + len(select)]
    title = read(directory, "title.json")
    assert title["language"] == language and title["frames"] == 224
    folder = Path(title["folder"])
    artwork = [folder / f"{n:04}.jpg" for n in range(title["frames"])]
    identity = hashlib.sha256("".join(digest(file) for file in artwork).encode()).hexdigest()
    credits = dict(name="title", file=str(folder / "%04d.jpg"), first=0, stop=title["frames"],
                   at=0, sha256=identity, frames=title["frames"])
    last = frames(artwork[-1], 0, 1)[0]
    clock = credits["frames"]
    cuts = [credits]
    for index, name in enumerate(select):
        number = names.index(name) + 1
        reel = Path(".look/roll") / language / f"{name}-1080-25-soft"
        proof = read(reel, "proof.json")
        cues = read(reel, "cues.json")
        file = Path(proof["file"])
        assert proof["language"] == language and proof["name"] == name and not proof["warnings"]
        assert cues["complete"] and cues["fps"] == FPS and cues["rate"] == RATE
        assert proof["frames"] == cues["frames"] and file.stem == f"{number:02}-{name}"
        assert proof["exposure"]["frames"] == proof["frames"] and not proof["exposure"]["lost"], file
        assert not proof["flashes"], file
        assert digest(file) == proof["sha256"]
        first, rms = landing(last, file)
        final = index + 1 == len(select)
        stop = cues["frames"] if final else cues["end"] + 1
        assert first > BEFORE and (final or stop + AFTER < cues["frames"])
        # Preserve half a second of space on both sides of any voice,
        # in addition to the complete duration of both mix handles.
        assert (first + AFTER) / FPS + .5 < cues["lines"][0]["begin"]
        line = cues["lines"][-1]
        assert line["begin"] + line["duration"] + .5 < (stop - BEFORE) / FPS
        if not final:
            last = frames(file, stop - 1, 1)[0]
        label = read(Path("works") / name, "work.json")["title"][language]
        chapter = dict(name=name, file=str(file), reel=str(reel), first=first, stop=stop, rms=rms,
                       at=clock, frames=stop-first, sha256=proof["sha256"], title=f"{number:02} · {label}",
                       tracks=proof["captions"]["count"], lines=len(cues["lines"]))
        print(f"{clock:6}  {name:12}  {first:2} → {stop:5}   Δ {rms}", flush=True)
        cuts.append(chapter)
        clock += stop - first
    return cuts, clock


def stamp(frame):
    seconds, remainder = divmod(frame, FPS)
    h, other = divmod(seconds, 3600)
    m, s = divmod(other, 60)
    return f"{h:02}:{m:02}:{s:02},{remainder * 40:03}"


def frame(stamp):
    h, m, s, ms = map(int, re.split("[:,]", stamp))
    assert ms % 40 == 0
    return (h * 3600 + m * 60 + s) * FPS + ms // 40


def chapter_text(cuts, folder, file):
    """Move intact captions with the shots. Never re-wrap them here."""
    notes = [";FFMETADATA1"]
    captions = []
    previous = 0
    for i, cut in enumerate(cuts[1:]):
        start = cut["at"] if i else 0
        stop = cut["at"] + cut["frames"]
        title = re.sub(r"([\\=#;\n])", r"\\\1", cut["title"])
        notes.extend(["[CHAPTER]", f"TIMEBASE=1/{FPS}", f"START={start}", f"END={stop}", f"title={title}"])
        source = Path(cut["file"])
        text = (source.parent / "CC" / (source.stem + ".srt")).read_text().strip().split("\n\n")
        assert len(text) == cut["tracks"]
        for block in text:
            _, times, lines = block.split("\n", 2)
            a, b = [frame(t) + cut["at"] - cut["first"] for t in times.split(" --> ")]
            assert previous <= a and cut["at"] <= a < b <= stop
            captions.append(f"{len(captions) + 1}\n{stamp(a)} --> {stamp(b)}\n{lines}")
            previous = b
    cc = file.parent / "CC"
    cc.mkdir(exist_ok=True)
    srt = "\n\n".join(captions) + "\n"
    (cc / (file.stem + ".srt")).write_text(srt)
    vtt = "WEBVTT\n\n" + re.sub(r"(\d\d:\d\d:\d\d),(\d{3})", r"\1.\2", srt)
    (cc / (file.stem + ".vtt")).write_text(vtt)
    (folder / "chapters.txt").write_text("\n".join(notes) + "\n")
    return len(captions)

def overture(samples):
    """The plucked opening from the series, on the same shore as chapter one."""
    def source(name, gain):
        raw = sp.check_output([*FF, "-i", Path("shared/together") / name, "-map", "0:a:0",
                               "-ar", str(RATE), "-ac", "2", "-f", "f32le", "-"])
        sound = np.frombuffer(raw, "<f4").reshape(-1, 2)
        assert len(sound) >= samples
        return sound[:samples] * 10 ** (gain / 20)
    sound = source("recordings/margin.mp3", 3) + source("public/shore.mp3", -6.8)
    sound[:RATE//2] *= np.sin(np.linspace(0, np.pi/2, RATE//2))[:, None]
    return sound


def soundtrack(cuts, folder, count):
    # The shoulders live beyond the picture edit. In the first half of
    # a crossfade we hear the next shore, in the second the last shore
    # lingers. Neither narrator is speaking anywhere in these intervals.
    a, b = BEFORE * SAMPLES, AFTER * SAMPLES
    angle = np.linspace(0, np.pi/2, a + b, dtype=np.float32)[:, None]
    outgoing, incoming = np.cos(angle), np.sin(angle)
    end = cuts[0]["frames"] * SAMPLES
    intro = overture(end + b)
    previous = intro[end-a:end+b]
    path = folder / "sound.f32"
    with path.open("wb") as stream:
        intro[:end-a].astype("<f4").tofile(stream)
        for i, cut in enumerate(cuts[1:], 1):
            rate, take = wavfile.read(Path(cut["reel"]) / "mix.wav", mmap=True)
            assert rate == RATE and take.shape[1] == 2 and take.dtype == np.float32
            start, end = cut["first"] * SAMPLES, cut["stop"] * SAMPLES
            assert stream.tell() == (cut["at"] * SAMPLES - a) * 8
            join = previous * outgoing + take[start-a:start+b] * incoming
            assert np.max(np.abs(join)) < .79, (cut["name"], "shore peak")
            join.astype("<f4").tofile(stream)
            if i + 1 == len(cuts):
                # Same 900 ms fade as the end of the last individual film.
                begin = end - round(RATE * .94)
                assert end == len(take)
                take[start+b:begin].tofile(stream)
                tail = take[begin:end].copy()
                n = round(.90 * RATE)
                tail[:n] *= (1 - np.arange(n) / n)[:, None]
                tail[n:] = 0
                tail.tofile(stream)
            else:
                take[start+b:end-a].tofile(stream)
                previous = take[end-a:end+b].copy()
    assert path.stat().st_size == count * SAMPLES * 8


# Reserve space on the drive for a few very short, detail-rich shots.
# Average rates in kb/s. All parts have a common VBV and High profile.
RATES = {
    "title": 8600, "switch": 8400, "number": 8200, "say": 8000, "moonstone": 7900,
    "silence": 8300, "sand": 9400, "trade": 8000, "hold": 7200, "seabed": 8700,
    "rewrite": 7300, "drop": 7200, "breaks": 6400, "flash": 7500, "hers": 8500,
    "pencil": 7500, "gravity": 9600, "dont-read": 8800, "morning": 8500,
}

# Voice cue, seconds before and after. Foam, light on the seabed, falling
# snow and drifting pencil dust move throughout the field of view. Tie
# the extra bits to the shot in either language, not an absolute time.
TITLE_GRADE = "scale=in_range=full:out_range=tv:out_color_matrix=bt709,format=yuv420p"
DETAIL = {
    "sand": [("yours", 2, 11)],
    "seabed": [("idea", 2, 24)],
    "drop": [("stepThree", 4, 4), ("honest", 5, 4)],
    "breaks": [("crash", 2.4, 15)],
    "pencil": [("boards", 12, 1)],
}


def spans(cut):
    """Cover every source frame exactly once, including the last frame."""
    name, first, stop = cut["name"], cut["first"], cut["stop"]
    if name in DETAIL:
        lines = read(Path(cut["reel"]), "cues.json")["lines"]
        starts = {line["key"]: round(FPS * line["begin"]) for line in lines}
        for cue, before, after in DETAIL[name]:
            a = max(cut["first"], starts[cue] - round(FPS * before))
            finish = starts[cue] + round(FPS * after)
            if name == "breaks" and cue == "crash":
                # Keep the grain through the last carousel lights. In
                # German, the fade reaches black six frames later than
                # the nominal end of the detail shot.
                finish = max(finish, starts["how"])
            b = min(stop, finish)
            assert first <= a < b and b - a >= FPS, (name, cue)
            if a > first:
                yield first, a, RATES[name]
            yield a, b, None
            first = b
    if first < stop:
        yield first, stop, RATES[name]


def encoder(rate, nvenc, name):
    # Encode the short, higher-detail inserts as complete, closed GOPs.
    # Longer passages share the remaining file budget.
    if nvenc:
        # At CQ 12 the grain on the carousel softened near the end of
        # the shot. CQ 14 gave the highest minimum SSIM among the three
        # tested settings across the 413 German pictures.
        quality = "14" if name == "breaks" else "16"
        return ["-c:v", "h264_nvenc", "-preset", "p6", "-tune", "hq", "-rc", "vbr",
                "-profile:v", "high", "-multipass", "fullres", "-cq", "0" if rate else quality,
                "-b:v", f"{rate}k" if rate else "0", "-rc-lookahead", "24", "-bf", "3", "-b_ref_mode", "middle"]
    # Switching x264 between ABR and CRF changes the initial QP in its
    # picture parameter set. Keep ABR throughout these copy-joined shots.
    return ["-c:v", "libx264", "-threads:v", os.environ.get("ENCODE_THREADS", "5"),
            "-preset", "medium", "-profile:v", "high", "-level:v", "4.1",
            "-b:v", f"{rate or 24000}k"]


def configuration(file):
    # MP4 players can keep a single decoder configuration for all chapters.
    info = sp.check_output([
        "ffprobe", "-v", "error", "-select_streams", "v:0", "-show_data_hash", "sha256",
        "-show_entries", "stream=codec_name,profile,level,width,height,pix_fmt,color_space,extradata_hash",
        "-of", "json", file,
    ])
    stream = json.loads(info)["streams"][0]
    assert stream["codec_name"] == "h264" and stream["profile"] == "High"
    assert stream["extradata_hash"].startswith("SHA256:")
    return stream


def pictures(cuts, folder):
    nvenc = os.environ.get("VIDEO_ENCODER") == "nvenc"
    settings = ["-maxrate", "45000k", "-bufsize", "60000k", "-g", "75", "-pix_fmt", "yuv420p",
                "-colorspace", "bt709", "-color_trc", "bt709", "-color_primaries", "bt709"]
    directory = folder.parent / "cuts"
    directory.mkdir(exist_ok=True)
    papers = []
    config = None
    for cut in cuts:
        title = cut["name"] == "title"
        made = 0
        for first, stop, rate in spans(cut):
            assert first == cut["first"] + made and stop > first
            size = stop - first
            start = ["-framerate", str(FPS)] if title else ["-ss", f"{first / FPS:.2f}", *decoder()]
            args = [*start, "-i", cut["file"], "-map", "0:v:0", *(["-vf", TITLE_GRADE] if title else []),
                    "-frames:v", str(size), *encoder(rate, nvenc, cut["name"]), *settings]
            key = hashlib.sha256(json.dumps([args, cut["sha256"]]).encode()).hexdigest()[:20]
            film = directory / (cut["name"] + "-" + key + ".mp4")
            if not film.exists():
                print("Picture", film, first, stop, flush=True)
                temp = film.with_suffix(".part.mp4")
                sp.run([*FF, *args, temp], check=True)
                timing(temp, size)
                temp.replace(film)
            actual = configuration(film)
            if config is None:
                config = actual
            assert actual == config, (film, config, actual)
            made += size
            papers.append(f"file {film.name}")
        assert made == cut["frames"], (cut["name"], made, cut["frames"])
    listfile = directory / (folder.name + ".txt")
    listfile.write_text("\n".join(papers) + "\n")
    return listfile


def assemble(language, movie, folder, count, pictures):
    title, edition, tag = NAMES[language]
    temp = movie.with_suffix(".part.mp4")
    codec = ["-c:a", "aac", "-b:a", "448k", "-aac_pns", "0", "-aac_coder", "twoloop", "-ar", str(RATE)]
    key = hashlib.sha256((digest(folder / "sound.f32") + json.dumps(codec)).encode()).hexdigest()[:20]
    track = folder / ("master-" + key + ".m4a")
    if not track.exists():
        print("Stereo", track, flush=True)
        work = folder / "mix.part.m4a"
        sp.run([*FF, "-f", "f32le", "-ar", str(RATE), "-ac", "2", "-i", folder / "sound.f32",
                *codec, "-progress", folder / "mix.log", work], check=True)
        work.replace(track)
    sp.run([
        *FF, "-f", "concat", "-safe", "1", "-i", pictures, "-i", track,
        "-i", movie.parent / "CC" / (movie.stem + ".srt"),
        "-f", "ffmetadata", "-i", folder / "chapters.txt",
        "-map", "0:v:0", "-map", "1:a:0", "-map", "2:s:0", "-map_metadata", "3", "-map_chapters", "3",
        "-t", f"{count / FPS:.2f}", "-c:v", "copy", "-c:a", "copy", "-metadata:s:a:0", "language=" + tag,
        "-c:s", "mov_text", "-metadata:s:s:0", "language=" + tag, "-metadata:s:s:0", "handler_name=" + edition,
        "-disposition:s:0", "0", "-metadata", "title=" + title, "-metadata", "artist=bitsperity",
        "-metadata", "genre=Education", "-movflags", "+faststart", "-progress", folder / "encode.log", temp,
    ], check=True)
    temp.replace(movie)


def compare(movie, folder, cut, step=20):
    """Compare the final file to the approved pictures in display order."""
    def source(name, begin):
        return ["-ss", f"{begin / FPS:.2f}", "-t", f"{cut['frames'] / FPS:.2f}", "-threads", "2", *decoder(), "-i", name]
    sample = (rf"select=not(mod(n\,{step}))," if step > 1 else "") + "format=yuv420p,setpts=N/(25*TB)"
    if cut["name"] == "title":
        reference = ["-framerate", str(FPS), "-i", cut["file"]]
        grade = TITLE_GRADE + ","
    else:
        reference = source(cut["file"], cut["first"])
        grade = ""
    report = folder / (cut["name"] + (".full" if step == 1 else "") + ".ssim")
    sp.run([*FF, *source(movie, cut["at"]), *reference, "-filter_complex_threads", "1",
            "-filter_complex", f"[0:v:0]{sample}[a];[1:v:0]{grade}{sample}[b];[a][b]ssim=stats_file={report}:shortest=1",
            "-an", "-vsync", "0", "-f", "null", "-"], check=True)
    quality = np.array([float(v) for v in re.findall(r"All:([.0-9]+)", report.read_text())])
    assert len(quality) == (cut["frames"] + step - 1) // step, (cut["name"], len(quality))
    return dict(pictures=len(quality), mean=round(float(quality.mean()), 5), low=round(float(quality.min()), 5),
                frame=step * int(quality.argmin()) + cut["at"])


def verify(movie, folder, language, cuts, count, tracks, every=False):
    title, _, tag = NAMES[language]
    data = json.loads(sp.check_output(["ffprobe", "-v", "error", "-show_format", "-show_streams", "-show_chapters",
                                      "-of", "json", movie]))
    assert data["format"]["tags"]["title"] == title
    assert int(data["format"]["size"]) < 2**32
    assert abs(float(data["format"]["duration"]) - count / FPS) < .043
    video, audio, captions = data["streams"][:3]
    assert video["codec_name"] == "h264" and video["avg_frame_rate"] == "25/1"
    assert video["color_space"] == "bt709" and video["pix_fmt"] == "yuv420p"
    assert (video["width"], video["height"]) == (1920, 1080) and int(video["nb_frames"]) == count
    assert audio["codec_name"] == "aac" and audio["channels"] == 2 and int(audio["sample_rate"]) == RATE
    assert abs(float(audio["duration"]) - count / FPS) < .043
    assert audio["tags"]["language"] == captions["tags"]["language"] == tag
    assert captions["codec_name"] == "mov_text"
    assert len(data["chapters"]) == len(cuts) - 1
    for i, (chapter, cut) in enumerate(zip(data["chapters"], cuts[1:], strict=True)):
        assert chapter["tags"]["title"] == cut["title"]
        assert abs(float(chapter["start_time"]) - (cut["at"] / FPS if i else 0)) < .001
        assert abs(float(chapter["end_time"]) - (cut["at"] + cut["frames"]) / FPS) < .001
    timing(movie, count)
    cc = subtitles(movie, tracks)
    key = digest(movie)
    print("Measure", movie, cc, flush=True)
    level, peak = measure(movie)
    sound = folder / "projection.f32"
    sp.run([*FF, "-i", movie, "-map", "0:a:0", "-f", "f32le", sound], check=True)
    stereo = np.memmap(sound, dtype="<f4", mode="r").reshape(-1, 2)
    assert abs(len(stereo) - count * SAMPLES) < SAMPLES
    rows = []
    warnings = []
    step = 1 if every else 20
    opening = compare(movie, folder, cuts[0], step)
    if opening["mean"] < .965 or opening["low"] < .89:
        warnings.append("title check picture")
    print("title SSIM", opening["mean"], opening["low"], flush=True)
    for cut in cuts[1:]:
        name, start = cut["name"], cut["at"]
        cache = folder / f"{name}-{key[:16]}.json"
        if cache.exists():
            row = json.loads(cache.read_text())
            if every and row["pictures"] != cut["frames"]:
                row.update(compare(movie, folder, cut, step))
                write(cache, row)
        else:
            play = read(Path(cut["reel"]), "cues.json")
            play.update(seconds=cut["frames"] / FPS, voiceGain=.98, errors=[])
            for line in play["lines"]:
                line["begin"] -= cut["first"] / FPS
            part = stereo[start*SAMPLES:(start+cut["frames"])*SAMPLES]
            lines = projections(language, name, play, RATE, part)
            picture = compare(movie, folder, cut, step)
            boundary = frames(movie, start - 1, 2)
            rms = float(np.mean((boundary[0] - boundary[1]) ** 2) ** .5)
            row = dict(name=name, lines=lines, at=start, rms=round(rms, 3), **picture)
            write(cache, row)
        assert row["name"] == name and row["at"] == start and len(row["lines"]) == cut["lines"]
        for issue in check_levels(row["lines"], level, peak, False, True):
            warnings.append(name + " " + issue)
        if row["rms"] > 6 or row["mean"] < .965 or row["low"] < .89:
            warnings.append(name + " check picture")
        print(name, "SSIM", row["mean"], row["low"], "join", row["rms"], len(row["lines"]), "lines", flush=True)
        rows.append(row)
    compared = opening["pictures"] + sum(row["pictures"] for row in rows)
    assert not every or compared == count
    summary = dict(file=str(movie), sha256=key, size=movie.stat().st_size, language=language, frames=count,
                   compared=compared, opening=opening,
                   integrated=level, peak=peak, captions=cc, warnings=warnings, chapters=data["chapters"], shots=rows)
    write(folder / "verification.json", summary)
    print(movie, count, "frames", len(rows), "chapters", sum(len(row["lines"]) for row in rows), "lines", level, peak)
    assert not warnings, warnings
    write(folder / "proof.json", summary)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("language", choices=["de", "en"])
    parser.add_argument("--study", nargs="+", help="try a contiguous sequence of chapters in .look only")
    parser.add_argument("--check", action="store_true", help="read back the current copy without exporting again")
    parser.add_argument("--plan", action="store_true", help="check the picture edit and prepare the soundtrack")
    parser.add_argument("--all-frames", action="store_true", help="compare every picture with its source")
    args = parser.parse_args()
    lang = args.language
    directory = Path(".look/cinema") / lang
    folder = directory / ("study" if args.study else "screening")
    folder.mkdir(exist_ok=True, parents=True)
    target = folder if args.study else Path("Filme/Kino")
    target.mkdir(exist_ok=True, parents=True)
    movie = target / (NAMES[lang][0].replace(" ", "-") + ".mp4")
    cuts, count = programme(directory, lang, args.study)
    tracks = sum(cut["tracks"] for cut in cuts[1:])
    if args.check:
        assert cuts == read(folder, "edit.json") and movie.exists()
    else:
        write(folder / "edit.json", cuts)
        assert chapter_text(cuts, folder, movie) == tracks
        soundtrack(cuts, folder, count)
        if args.plan:
            return
        assemble(lang, movie, folder, count, pictures(cuts, folder))
    verify(movie, folder, lang, cuts, count, tracks, args.all_frames)


if __name__ == "__main__":
    main()
