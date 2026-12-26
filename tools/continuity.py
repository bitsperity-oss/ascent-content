"""Inspect joins and insert an uninterrupted shot from the same build.

    python3 tools/continuity.py de hers
    INSERT=first-last node tools/render.js de hers
    python3 tools/continuity.py de hers --take first-last
    python3 tools/continuity.py de hers --take first-last --apply

Frame numbers are inclusive and start at zero. Inspect the pictures as
well as the scores before cutting. A changing number can be minute.
"""
from argparse import ArgumentParser
import json
import os
from pathlib import Path
import re
import subprocess

from framing import shelf


def compare(before, after):
    """Same instant, two performances. Always inspect any non-identical join."""
    # Retakes can reuse a path, file size and timestamp. Compare the bytes afresh.
    if before.read_bytes() == after.read_bytes():
        return 1.0, None
    # A single digit or the stroke of a pen may change even when nearly
    # the whole frame matches. Locate strong differences at full resolution.
    check = subprocess.run([
        "ffmpeg", "-nostdin", "-hide_banner", "-threads", "2", "-i", before,
        "-threads", "2", "-i", after, "-filter_complex_threads", "1",
        "-filter_complex", "[0:v]split[a][old];[1:v]split[b][new];[a][b]ssim;"
        "[old]format=gray[p];[new]format=gray[q];[p][q]blend=all_mode=difference,bbox=min_val=40",
        "-f", "null", "-",
    ], check=True, stdout=subprocess.DEVNULL, stderr=subprocess.PIPE, text=True)
    score = float(re.search(r"\bAll:(\d+\.\d+)", check.stderr)[1])
    region = re.search(r"\bcrop=\d+:\d+:\d+:\d+", check.stderr)
    return score, region[0] if region else None


def joins(folder):
    cuts = {}
    for file in sorted((folder / "joins").glob("*.jpg")):
        score, region = compare(file, folder / file.name)
        cuts[file.stem] = score
        print(file.stem, f"{int(file.stem) / 25:.2f}", f"{score:.6f}", region or "")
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
    edges = []
    for file in (files[0], files[-1]):
        score, region = compare(original(file), tape / file)
        if region:
            print(file, region)
        edges.append(score)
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
