"""Check both channels, including the music and lake between spoken lines.

    python3 -B tools/stereo.py
    python3 -B tools/stereo.py --cinema

Compare the decoded print with the exact input to its AAC encoder.
The independent speech comparison with the solo recordings is in mix.py.
"""
from argparse import ArgumentParser
import csv
from pathlib import Path
import subprocess as sp
from tempfile import TemporaryDirectory

import numpy as np
from scipy.io import wavfile

from feature import FF, RATE, SAMPLES, digest, read, series_names, soundtrack, write

STEP = RATE // 100  # 10 ms divides both a picture and a quarter second.
SPAN = 25
HOP = 5


def energy(x, y):
    return np.einsum("ijk,ijk->ik", x, y, dtype=np.float64)


def windows(blocks):
    total = np.cumsum(blocks, axis=0)
    total[SPAN:] -= total[:-SPAN]
    return total[SPAN-1::HOP]


def channel(samples):
    source, output, match = samples
    assert np.isfinite(samples).all()
    # Do not let a long, nearly silent tail dominate a relative reading.
    # A missing 10 ms block at an audible level must still be detected.
    assert not np.any((source > STEP * 1e-5) & (output == 0)), "Missing channel samples"
    a, b, xy = map(windows, (source, output, match))
    valid = np.flatnonzero(a > SPAN * STEP * 1e-5)
    assert len(valid) and np.all(b[valid] > 0)
    level = 10 * np.log10(b[valid] / a[valid])
    similarity = xy[valid] / np.sqrt(a[valid] * b[valid])
    low, high, least = np.argmin(level), np.argmax(level), np.argmin(similarity)
    def stamp(n):
        return int(valid[n]) * HOP / 100
    return dict(count=len(valid), low=round(float(level[low]), 5), high=round(float(level[high]), 5),
                similarity=round(float(similarity[least]), 6), quietAt=stamp(low),
                loudAt=stamp(high), leastAt=stamp(least))


def measure(stream, source):
    blocks = []
    assert len(source) % STEP == 0 and source.shape == (len(source), 2)
    for start in range(0, len(source), RATE * 20):
        x = source[start:start+RATE*20].reshape(-1, STEP, 2)
        data = stream.read(x.size * 4)
        assert len(data) == x.size * 4, "Truncated audio"
        y = np.frombuffer(data, "<f4").reshape(x.shape)
        blocks.append(np.stack([energy(x, x), energy(y, y), energy(x, y)]))
    assert len(stream.read(SAMPLES * 8)) < SAMPLES * 8, "Unexpected audio after the film"
    values = np.concatenate(blocks, axis=1)
    return [channel(values[:, :, side]) for side in range(2)]


def check(rows):
    for row in rows:
        assert row["similarity"] >= .95 and -.75 <= row["low"] <= row["high"] <= .75, row


def verify(folder, source, tag):
    proof = read(folder, "proof.json")
    movie = Path(proof["file"])
    assert not proof["warnings"] and len(source) == proof["frames"] * SAMPLES
    identity = dict(movie=proof["sha256"], source=tag, test=digest(Path(__file__)))
    cache = folder / "stereo.json"
    assert digest(movie) == identity["movie"], movie
    if cache.exists() and (report := read(folder, cache.name))["identity"] == identity:
        rows = report["channels"]
    else:
        with sp.Popen([*FF, "-xerror", "-i", movie, "-map", "0:a:0", "-f", "f32le", "-"],
                      stdout=sp.PIPE) as run:
            try:
                rows = measure(run.stdout, source)
            finally:
                run.stdout.close()
        assert run.returncode == 0
        check(rows)
        write(cache, dict(identity=identity, channels=rows))
    check(rows)
    print(movie, min(r["low"] for r in rows), max(r["high"] for r in rows),
          min(r["similarity"] for r in rows), flush=True)
    for side, row in zip(("L", "R"), rows, strict=True):
        yield [movie.relative_to("Filme").as_posix(), side, row["count"], row["low"], row["quietAt"],
               row["high"], row["loudAt"], row["similarity"], row["leastAt"], identity["movie"]]


def films(cinema):
    names = series_names()
    for lang in ("de", "en"):
        for name in names:
            folder = Path(".look/roll", lang, name + "-1080-25-soft")
            wave = folder / "mix.wav"
            rate, audio = wavfile.read(wave)
            assert rate == RATE and audio.dtype == np.float32
            # Match the 900 ms fade in reel.js on an in-memory copy.
            # The upright print uses these same AAC packets.
            tail = audio[-round(RATE * .94):]
            n = round(.90 * RATE)
            tail[:n] *= (1 - np.arange(n) / n)[:, None]
            tail[n:] = 0
            tag = digest(wave)
            yield from verify(folder, audio, tag)
            yield from verify(folder.parent.parent / ("portrait-" + lang) / folder.name, audio, tag)
        if cinema:
            folder = Path(".look/cinema", lang, "screening")
            with TemporaryDirectory() as temp:
                path = folder / "sound.f32"
                if not path.exists():
                    soundtrack(read(folder, "edit.json"), Path(temp), read(folder, "proof.json")["frames"])
                    path = Path(temp) / path.name
                audio = np.memmap(path, "<f4", mode="r").reshape(-1, 2)
                yield from verify(folder, audio, digest(path))
                del audio


if __name__ == "__main__":
    parser = ArgumentParser(description=__doc__)
    parser.add_argument("--cinema", action="store_true", help="include the two continuous cuts")
    args = parser.parse_args()
    if not __debug__:
        parser.error("Verification needs Python assertions enabled.")
    rows = list(films(args.cinema))
    assert len(rows) == (148 if args.cinema else 144)
    report = Path("Filme/Daten/Stereo.csv")
    report.parent.mkdir(exist_ok=True)
    with report.open("w", encoding="utf-8-sig", newline="") as stream:
        table = csv.writer(stream, delimiter=";")
        table.writerow(["Film", "Kanal", "Aktive Fenster 250 ms", "Pegel min (dB)", "Min ab (s)",
                        "Pegel max (dB)", "Max ab (s)", "Kosinus min", "Kosinus ab (s)", "SHA256 MP4"])
        for row in rows:
            table.writerow([str(v).replace(".", ",") if isinstance(v, float) else v for v in row])
    print(report, len(rows), "channels")
