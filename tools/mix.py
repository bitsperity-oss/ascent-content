"""Verify the shipped mono voice in a real stereo playback, alongside music.
After node tools/listen.js de switch ...: python3 tools/mix.py de switch ...
After TRACK_ONLY=1 node tools/render.js de switch: python3 tools/mix.py --track de switch
After node tools/reel.js de switch: python3 tools/mix.py --export de switch
Match at sample precision. Estimate the gain against the clean source every
half second to catch a several-second dip even in a loud orchestral passage.
"""
import argparse
import json
import subprocess
import tempfile
import math
from pathlib import Path
import sys
import numpy as np
from scipy import signal
from scipy.io import wavfile

from framing import shelf

sys.path.append(str(Path(__file__).resolve().parents[1] / "shared/together"))
from master import RATE, decode, measure, programme, weighted

def meter(sound, rate):
    """K-weighted stereo power, summed across channels. 100 ms hops."""
    columns = []
    step = math.gcd(rate, RATE)
    for channel in sound.T:
        data = channel.astype(float)
        if rate != RATE:
            data = signal.resample_poly(data, RATE // step, rate // step)
        mono = weighted(data)
        n = RATE // 10
        columns.append(np.mean(np.square(mono[:(len(mono) // n) * n]).reshape(-1, n), axis=1))
    power = sum(columns)
    def curve(length):
        average = np.convolve(power, np.ones(length) / length, "valid")
        return np.round(-.691 + 10 * np.log10(np.maximum(average, 1e-10)), 2).tolist()
    return dict(hop=0.1, momentary=curve(4), short=curve(30))


def exported(language, name, height, track):
    folder = Path(".look/roll") / shelf(language) / f"{name}-{height}-25-soft"
    info = json.loads((folder / ("track.json" if track else "cues.json")).read_text())
    target = folder / "mix.wav" if track else json.loads((folder / "encoded.json").read_text())["destination"] + ".mp4"
    assert info["complete"] and info["film"] == name and info["language"] == language
    info.update(seconds=info["frames"] / info["fps"], voiceGain=.98, errors=[])
    return info, target


def projections(language, name, play, rate, sound):
    """Align the same spoken masters in a real playback or a chapter of the film."""
    master = json.loads((Path("src") / name / "spoken.json").read_text())[language]
    assert [entry["key"] for entry in play["lines"]] == list(master), f"{name}: line order changed"
    assert abs(play["voiceGain"] - .98) < .001
    assert sound.ndim == 2 and sound.shape[1] == 2 and rate == play["rate"]
    divisor = math.gcd(rate, RATE)
    mono = signal.resample_poly(sound.mean(axis=1).astype(float), RATE // divisor, rate // divisor)
    lines = []
    for entry in play["lines"]:
        key = entry["key"]
        ref = decode(Path("works") / name / "voice" / language / (key + ".mp3"))
        sample = int((entry["begin"] - entry["offset"]) * RATE)
        # Slow first WebGL shader compilation can fill the test tap's
        # ring before the very first spoken word. Search back at least
        # as far as the total duration missing from the test recording.
        missing = max(0, int(play["seconds"] * RATE) - len(mono), int(sum(n for _, n in play["errors"] if n > 0) * RATE / rate))
        a = max(0, sample - missing - 2 * RATE)
        b = min(len(mono), sample + len(ref) + 2 * RATE)
        search = signal.correlate(mono[a:b], ref, mode="valid", method="fft")
        found = a + int(np.argmax(search))
        clip = mono[found:found+len(ref)]
        assert abs(len(ref) / RATE - entry["duration"]) < .08, f"{name}/{key}: wrong duration"
        if len(clip) != len(ref):
            raise ValueError(f"{name}/{key}: incomplete playback")
        gains = []
        n = RATE // 2
        for start in range(0, len(ref)-n+1, n//2):
            clean = ref[start:start+n]
            if np.mean(clean**2) < 0.0007:
                continue
            actual = clip[start:start+n]
            factor = (clean * actual).sum() / (clean * clean).sum()
            gains.append(round(20 * math.log10(max(0.0001, factor)), 2))
        # A conservative screen for masking in the listening position.
        # The residual includes music, ambient sound and any mismatch
        # between the browser's MP3 decoder / resampler and FFmpeg.
        voice = play['voiceGain'] * ref
        residual = clip - voice
        try:
            margin = programme(voice) - programme(residual)
        except ValueError:
            margin = 70
        # In a very short pause a pluck can dominate a 500 ms interval.
        # Integrate the projection again across whole spoken phrases.
        sustained = []
        for pos in range(0, len(ref)-3*n+1, n//2):
            clean = ref[pos:pos+3*n]
            actual = clip[pos:pos+3*n]
            if np.mean(clean**2) < 0.001:
                continue
            gain = (clean * actual).sum() / (clean * clean).sum()
            sustained.append(20 * math.log10(max(0.0001, gain)))
        if not gains:
            raise ValueError(f"{name} {key}: no speech found")
        lines.append(dict(key=key, at=round(found / RATE, 4), late=round((found - sample) / RATE, 4),
                          active=round(programme(clip) + 3.01, 2), median=float(np.median(gains)),
                          low=min(gains), high=max(gains), margin=round(margin, 2),
                          quiet=round(min(sustained or [np.median(gains)]), 2),
                          loud=round(max(sustained or [np.median(gains)]), 2)))
    return lines


def check_levels(lines, loudness, peak, interrupted, check_timing):
    warnings = []
    if abs(loudness + 16) > 1 or peak > -2:
        warnings.append("Check overall loudness or headroom")
    if interrupted:
        warnings.append("Interrupted recording")
    for line in lines:
        if line["quiet"] < -1.3 or line["loud"] > 1:
            warnings.append(f"{line['key']} sustained speech level changed")
        if line["low"] < -2 or line["high"] > 2:
            warnings.append(f"{line['key']} short speech level change")
        if check_timing and abs(line["late"]) > .042:
            warnings.append(f"{line['key']} audio sync")
    return warnings


def verify(language, name, screen=False, height=1080, track=False):
    key = shelf(language) if track or screen else language
    base = Path(".look/mixes") / (key + ("-track" if track else "-export" if screen else "")) / name
    base.parent.mkdir(parents=True, exist_ok=True)
    if track:
        play, source = exported(language, name, height, True)
        rate, sound = wavfile.read(source)
    elif screen:
        play, source = exported(language, name, height, False)
        with tempfile.TemporaryDirectory() as work:
            pcm = Path(work) / "screen.wav"
            subprocess.run(["ffmpeg", "-v", "error", "-nostdin", "-i", source, "-map", "0:a:0", "-vn",
                            "-c:a", "pcm_f32le", str(pcm)], check=True)
            rate, sound = wavfile.read(pcm)
    else:
        source = base.with_suffix(".wav")
        play = json.loads(base.with_suffix(".json").read_text())
        rate, sound = wavfile.read(source)
    lines = projections(language, name, play, rate, sound)
    loudness, peak = measure(str(source))
    levels = meter(sound, rate)
    base.with_suffix(".levels.json").write_text(json.dumps(levels) + "\n")
    print(language, name, loudness, peak, len(lines), "lines", len(play["errors"]), "recording discontinuities")
    for line in lines:
        print(line["key"].ljust(15), *(f"{value:6.2f}" for value in list(line.values())[1:]))
    warnings = check_levels(lines, loudness, peak, play["errors"], screen or track)
    summary = dict(language=language, film=name, output="PCM" if track else "MP4" if screen else "Ascent",
                   integrated=loudness, peak=peak, seconds=round(len(sound) / rate, 3),
                   lines=lines, warnings=warnings)
    if not (screen or track):
        summary["player"] = play.get("player")
    base.with_suffix(".measured.json").write_text(json.dumps(summary, indent=2) + "\n")
    for warning in warnings:
        print(name, language, warning, file=sys.stderr)
    return summary


if __name__ == "__main__":
    cli = argparse.ArgumentParser(description=__doc__)
    mode = cli.add_mutually_exclusive_group()
    mode.add_argument("--export", action="store_true")
    mode.add_argument("--track", action="store_true")
    cli.add_argument("--height", type=int, default=1080)
    cli.add_argument("language", choices=["de", "en"])
    cli.add_argument("films", nargs="+")
    args = cli.parse_args()
    failed = []
    for film in args.films:
        data = verify(args.language, film, args.export, args.height, args.track)
        if data["warnings"]:
            failed.append(film)
    if failed:
        raise SystemExit("Listen again to " + ", ".join(failed))
