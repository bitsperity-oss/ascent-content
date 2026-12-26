"""Narration mastering. Level dialogue offline, then measure each encoded take.

FFmpeg, numpy and scipy. No engine or GPU required. Run with --check for the
independent measurement of the actual MP3s. Never process a delivery MP3 twice.
"""
import argparse
import concurrent.futures
import json
import math
import os
from pathlib import Path
import re
import subprocess
import tempfile

import numpy as np
from scipy import ndimage, signal

ROOT = Path(__file__).resolve().parents[2]
RATE = 48000
LUFS = -18.0  # one mono channel, before duplication to the stereo bus
CEILING = -3.4
FF = ["ffmpeg", "-nostdin", "-hide_banner", "-nostats", "-threads", "1", "-filter_threads", "1"]


def measure(path):
    """EBU integrated (includes gating even for short lines) and true peak."""
    log = subprocess.run([*FF, "-i", str(path), "-map", "0:a:0", "-vn", "-af", "ebur128=peak=true:framelog=verbose",
                          "-f", "null", "-"], check=True, capture_output=True, text=True).stderr
    level = float(re.findall(r"I:\s+(-?[0-9.]+) LUFS", log)[-1])
    true_peak = float(re.search(r"Peak:\s+(-?[0-9.]+) dBFS", log)[1])
    if not math.isfinite(level + true_peak) or level < -65:
        raise ValueError(f"{path}: no usable audio")
    return level, true_peak


def decode(path):
    raw = subprocess.check_output([*FF, "-loglevel", "error", "-i", str(path), "-ac", "1",
                                   "-ar", str(RATE), "-f", "f32le", "-"])
    return np.frombuffer(raw, "<f4").astype(float)


def trim(wave, rate):
    """Keep consonants, the room at the end of a word and a short natural intake."""
    edge = np.max(np.abs(wave))
    if not np.isfinite(edge) or edge < 0.003:
        raise ValueError("Empty or broken take")
    peaks = np.flatnonzero(np.abs(wave) > edge * 0.009)
    return wave[max(0, peaks[0] - int(rate * 0.075)):peaks[-1] + int(rate * 0.18)]


def weighted(wave):
    # BS.1770 K weighting at 48 kHz.
    k = signal.lfilter([1.53512485958697, -2.69169618940638, 1.19839281085285],
                       [1, -1.69065929318241, 0.73248077421585], wave)
    return signal.lfilter([1, -2, 1], [1, -1.99004745483398, 0.99007225036621], k)


def programme(wave):
    # 400 ms windows in 100 ms hops. Do not let a long pause turn up the line.
    k = weighted(wave)
    n = RATE // 10
    energy = np.mean(np.square(k[:(len(k)//n)*n]).reshape(-1, n), axis=1)
    if len(energy) < 4:
        raise ValueError("Need at least 400 ms to measure a line")
    powers = np.convolve(energy, np.full(4, 0.25), "valid")
    gate = powers > 10 ** ((-70 + 0.691) / 10)
    if not gate.any():
        raise ValueError("No programme above the absolute gate")
    active = powers[gate & (powers > powers[gate].mean() * 0.1)]
    return -0.691 + 10 * math.log10(active.mean())


def passages(wave):
    """Measure active speech over two seconds, every 50 ms.

    Only windows with at least one full second of speech are useful.
    A deliberate pause should never be flagged as a drop in level.
    These diagnostic values are K-weighted active levels, not LUFS-I.
    """
    n = RATE // 20
    k = weighted(wave)
    if len(k) < 40 * n:
        return None
    power = np.mean(np.square(k[:(len(k) // n) * n]).reshape(-1, n), axis=1)
    audible = power > 10 ** ((-32 + .691) * .1)
    counts = np.convolve(audible.astype(int), np.ones(40), "valid")
    total = np.convolve(power * audible, np.ones(40), "valid")
    active = counts >= 20
    if not active.any():
        return None
    levels = -.691 + 10 * np.log10(total[active] / counts[active])
    return {"quiet": round(float(levels.min()), 2), "loud": round(float(levels.max()), 2),
            "spread": round(float(levels.max() - levels.min()), 2), "windows": int(active.sum())}


def inspect(path):
    loudness, peak = measure(path)
    return dict(file=str(path.relative_to(ROOT)), LUFS=loudness, dBTP=peak, speech=passages(decode(path)))


def balance(wave):
    """Draw a smooth fader curve from the clean take, before adding any music.

    A quiet question and a more emphatic reply often share one take.
    Compare speech on both sides of each 20 ms block. Keep consonants,
    and interpolate across gaps so a breath never opens a compressor.
    The live player always uses one fixed speech gain.
    """
    n = RATE // 50
    k = weighted(wave)
    power = np.mean(np.square(k[:(len(k) // n) * n]).reshape(-1, n), axis=1)
    reference = 10 ** ((programme(wave) + .691) * .1)
    mask = (power >= reference * .04).astype(float)

    def smooth(data):
        return ndimage.gaussian_filter1d(data, 10.5)  # sigma 210 ms

    activity = smooth(mask)
    moving = smooth(power * mask) / np.maximum(activity, .01)
    if not mask.any():
        return wave
    mean = np.average(power, weights=mask)
    delta = 10 * np.log10(mean / np.maximum(moving, 1e-14))
    target = np.clip(np.sign(delta) * np.maximum(0, np.abs(delta) - .15) * 1.02, -5., 5.25)
    locations = np.flatnonzero(activity > .27)
    if not len(locations):
        return wave
    contour = np.interp(np.arange(len(target)), locations, target[locations])
    contour = ndimage.gaussian_filter1d(contour, 5)
    gain = np.interp(np.arange(len(wave)), np.arange(len(contour)) * n + n // 2, contour)
    return wave * 10 ** (gain * .05)


def peaks(wave, ceiling):
    # Catch only exceptional consonants, with look-ahead on both sides.
    # No release tail that could swallow the beginning of the next word.
    limit = 10 ** (ceiling / 20)
    width = round(0.006 * RATE)
    over = ndimage.maximum_filter1d(np.abs(wave), 2 * width + 1)
    factor = np.minimum(1, limit / np.maximum(over, 1e-6))
    for _ in range(2):
        factor = ndimage.uniform_filter1d(factor, width)
    return wave * factor


def master(source, rate, target):
    """Work from the original each time. Verify after resampling and encoding."""
    wave = np.asarray(source, dtype=float)
    if wave.ndim != 1 or not np.isfinite(wave).all():
        raise ValueError(f"{target}: expected one clean mono signal")
    if rate != RATE:
        step = math.gcd(rate, RATE)
        wave = signal.resample_poly(wave, RATE // step, rate // step)
    first = balance(wave)
    output = Path(target)
    output.parent.mkdir(parents=True, exist_ok=True)
    with tempfile.TemporaryDirectory(dir=output.parent) as temp:
        path = Path(temp, "take.mp3")
        reading = encode(first, path)
        speech = passages(decode(path))
        if speech and speech["spread"] > 4:
            # Only a few takes start with a short, very quiet question.
            # Keep its inflection by blending a little more than half of
            # one further contour. Always start from uncompressed PCM.
            reading = encode(.45 * first + .55 * balance(first), path)
            speech = passages(decode(path))
            if speech and speech["spread"] > 4:
                raise ValueError(f"{target}: listen again, {speech['spread']} dB active range")
        os.replace(path, output)
        return reading


def encode(wave, path):
    wave = signal.sosfilt(signal.butter(2, 55, btype="highpass", fs=RATE, output="sos"), wave)
    edge = np.sin(np.linspace(0, np.pi / 2, 240)) ** 2
    wave[:len(edge)] *= edge
    wave[-len(edge):] *= edge[::-1]
    level = programme(wave)
    if level < -58 or level > -3:
        raise ValueError(f"{path}: examine source at {level:.1f} LUFS")
    desired, cap = LUFS, CEILING - 0.55
    for _ in range(5):
        take = peaks(wave * 10 ** ((desired - level) / 20), cap)
        subprocess.run([*FF, "-loglevel", "error", "-f", "f32le", "-ar", str(RATE),
                        "-ac", "1", "-i", "pipe:0", "-map_metadata", "-1", "-codec:a",
                        "libmp3lame", "-b:a", "96k", "-y", str(path)],
                       check=True, input=take.astype("<f4").tobytes())
        loudness, peak = measure(path)
        if abs(loudness - LUFS) <= 0.25 and peak <= CEILING:
            return loudness, peak
        desired += LUFS - loudness
        if peak > CEILING:
            cap -= peak - CEILING + 0.2
    raise ValueError(f"{path}: got {loudness} LUFS, {peak} dBTP, review the take")


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--check", action="store_true", required=True)
    parser.add_argument("--built", action="store_true", help="measure works instead of src")
    parser.add_argument("--json", type=Path)
    parser.add_argument("films", nargs="*")
    args = parser.parse_args()
    files = []
    for script in sorted(ROOT.glob("src/*/spoken.json")):
        name = script.parent.name
        if args.films and name not in args.films:
            continue
        folder = ROOT / (f"works/{name}" if args.built else f"src/{name}/public")
        for lang, rows in json.loads(script.read_text()).items():
            files.extend(folder / "voice" / lang / f"{key}.mp3" for key in rows)
    if not files:
        raise ValueError("No films")
    rows, bad = [], []
    with concurrent.futures.ThreadPoolExecutor(4) as pool:
        for row in pool.map(inspect, files):
            rows.append(row)
            active = row["speech"]
            if abs(row["LUFS"] - LUFS) > 0.3 or row["dBTP"] > CEILING or (active and active["spread"] > 4):
                bad.append(row)
    if args.json:
        args.json.write_text(json.dumps(rows, indent=1) + "\n")
    for row in bad:
        print(f"{row['file']}  {row['LUFS']} LUFS  {row['dBTP']} dBTP, {row['speech']}")
    levels = [row["LUFS"] for row in rows]
    print(f"{len(files)} lines, {min(levels)} … {max(levels)} LUFS, "
          f"peak {max(row['dBTP'] for row in rows)} dBTP. {len(bad)} out of bounds.")
    active = [row["speech"] for row in rows if row["speech"] is not None]
    if active:
        print(f"{sum(a['windows'] for a in active)} active two-second windows on {len(active)} takes, "
              f"largest spread within a take {max(a['spread'] for a in active)} dB")
    if bad:
        raise SystemExit(1)


if __name__ == "__main__":
    main()
