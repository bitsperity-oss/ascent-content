"""Inspect joins and insert an uninterrupted shot from the same build.

    python3 tools/continuity.py de hers
    INSERT=first-last node tools/render.js de hers
    python3 tools/continuity.py de hers --take first-last
    python3 tools/continuity.py de hers --take first-last --apply

Frame numbers are inclusive and start at zero. Inspect the pictures as
well as the scores before cutting. A changing number can be minute.
"""
from argparse import ArgumentParser
import filecmp
import json
import os
from pathlib import Path
import re
import subprocess

from framing import shelf


def compare(before, after):
    """Same instant, two performances. Always inspect any non-identical join."""
    if filecmp.cmp(before, after, shallow=False):
        return 1.0
    check = subprocess.run([
        "ffmpeg", "-nostdin", "-hide_banner", "-threads", "2", "-i", before,
        "-threads", "2", "-i", after, "-filter_complex_threads", "1",
        "-filter_complex", "ssim", "-f", "null", "-",
    ], check=True, stdout=subprocess.DEVNULL, stderr=subprocess.PIPE, text=True)
    return float(re.search(r"\bAll:(\d+\.\d+)", check.stderr)[1])


def joins(folder):
    cuts = {}
    for file in sorted((folder / "joins").glob("*.jpg")):
        score = compare(file, folder / file.name)
        cuts[file.stem] = score
        print(file.stem, f"{int(file.stem) / 25:.2f}", f"{score:.6f}")
    return cuts


def change(folder, label, apply):
    assert re.fullmatch(r"[0-9]+-[0-9]+", label)
    tape = folder / ("take-" + label)
    info = json.loads((tape / "take.json").read_text())
    first, last = map(int, label.split("-"))
    assert [first, last] == [info["first"], info["last"]]
    assert info["version"] == (folder / "version.txt").read_text()
    assert info["made"] == last - first + 1
    assert info["time"]["number"] == last
    backup = tape / "outtakes"
    files = [f"{i:06}.jpg" for i in range(first, last + 1)]
    for file in files:
        assert (tape / file).stat().st_size > 0 and (folder / file).stat().st_size > 0
    def original(file):
        return backup / file if (backup / file).exists() else folder / file
    edges = [compare(original(file), tape / file) for file in (files[0], files[-1])]
    print("first, last", edges)
    # Force review if different camera angles meet. At the end title,
    # no following frame is kept.
    if not apply:
        return
    assert edges[0] > .985 and (edges[-1] > .985 or info["time"]["complete"]), "choose a wider insert"
    backup.mkdir(exist_ok=True)
    for file in files:
        if not (backup / file).exists():
            os.link(folder / file, backup / file)
        if os.path.samefile(folder / file, tape / file):
            continue
        target = tape / (file + ".part")
        if not target.exists():
            os.link(tape / file, target)
        target.replace(folder / file)
    # Preserve the old problematic joins beside the original take.
    for file in (folder / "joins").glob("*.jpg"):
        if first <= int(file.stem) <= last:
            file.replace(backup / ("join-" + file.name))
    (tape / "cut.json").write_text(json.dumps({**info, "edges": edges}, indent=2))
    print("inserted", len(files), "frames")


def main():
    parser = ArgumentParser()
    parser.add_argument("language", choices=["de", "en"])
    parser.add_argument("name")
    parser.add_argument("--height", default=1080, type=int)
    parser.add_argument("--take")
    parser.add_argument("--apply", action="store_true")
    args = parser.parse_args()
    assert re.fullmatch(r"[a-z-]+", args.name)
    folder = Path(".look/roll") / shelf(args.language) / f"{args.name}-{args.height}-25-soft"
    if args.take:
        change(folder, args.take, args.apply)
    else:
        cuts = joins(folder)
        (folder / "comparisons.json").write_text(json.dumps(cuts, indent=2))


if __name__ == "__main__":
    main()
