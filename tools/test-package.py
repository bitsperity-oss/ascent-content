"""Check the finished portable folder and optionally write a USB copy checklist.

    python3 -B tools/test-package.py --manifest
    (cd Filme && sha256sum --check --quiet SHA256SUMS)
"""
from argparse import ArgumentParser
import csv
import hashlib
from html.parser import HTMLParser
import json
from pathlib import Path
import re
from urllib.parse import parse_qsl, unquote, urlsplit

ROOT = Path("Filme")
CHECKLIST = ROOT / "SHA256SUMS"


class Page(HTMLParser):
    def __init__(self, path):
        super().__init__()
        self.path = path
        self.links = 0
        self.captions = []
        self.ids = set()
        self.fragments = []
        self.stylesheet = False
        self.feed(path.read_text(encoding="utf-8"))
        self.close()

    def check(self, url, reference=False):
        parts = urlsplit(url)
        if parts.scheme in ("https", "http"):
            # External readings are the viewer's choice. A poster, font,
            # script or playable stream must never need the network.
            assert reference and parts.hostname, (self.path, url)
            return
        if parts.scheme == "data":
            return
        name = unquote(parts.path)
        assert not (parts.scheme or parts.netloc or Path(name).is_absolute()), (self.path, url)
        target = self.path.parent / name if name else self.path
        assert target.resolve().is_relative_to(ROOT.resolve()) and target.is_file(), (self.path, url)
        if parts.fragment:
            self.fragments.append((target.resolve(), parts.fragment))
        self.links += 1

    def handle_starttag(self, tag, attrs):
        self.stylesheet = tag == "style"
        assert tag != "base", self.path
        identifier = dict(attrs).get("id")
        if identifier:
            assert identifier not in self.ids, (self.path, identifier)
            self.ids.add(identifier)
        if tag == "track" and dict(attrs).get("kind") == "captions":
            media, data = dict(attrs)["src"].split(",", 1)
            assert media == "data:text/vtt;charset=utf-8", self.path
            self.captions.append(unquote(data))
        for key, value in attrs:
            if key in ("href", "src", "poster") and value:
                self.check(value, tag == "a" and key == "href")

    def handle_endtag(self, tag):
        if tag == "style":
            self.stylesheet = False

    def handle_data(self, text):
        if self.stylesheet:
            for url in re.findall(r"""url\(\s*['"]?([^'")]+)['"]?\s*\)""", text):
                self.check(url)


def check_passages(pages, shelf):
    """Check all glossary links and every spoken passage in both viewing aids."""
    index = (ROOT / "index.html").resolve()
    ids = {page.path.resolve(): page.ids for page in pages}
    available = set()
    for film in shelf["films"]:
        for language, copy in film["editions"].items():
            roll = Path(".look/roll") / language / (film["name"] + "-1080-25-soft")
            cues = json.loads((roll / "cues.json").read_text())["lines"]
            assert copy["times"] == [0] + [line["begin"] for line in cues]
            for i in range(1, len(cues) + 1):
                available.add((film["name"], language, str(i)))
    aids = {ROOT / "Begleitbuch.html", ROOT / "Daten/Bildprotokoll.html"}
    for page in pages:
        found = set()
        for target, fragment in page.fragments:
            if target != index:
                assert unquote(fragment) in ids[target], (page.path, fragment)
                continue
            query = parse_qsl(fragment, strict_parsing=True)
            data = dict(query)
            assert len(query) == len(data), fragment
            assert data["language"] in shelf["available"], fragment
            if set(data) == {"language"}:
                continue
            assert set(data) == {"film", "language", "passage"}, fragment
            key = data["film"], data["language"], data["passage"]
            assert key in available, (page.path, key)
            found.add(key)
        if page.path in aids:
            assert found == available, (page.path, available - found)
            aids.remove(page.path)
    assert not aids and available
    print(len(available), "passages linked from both the reader and the picture register")


def check():
    files = sorted(p for p in ROOT.rglob("*") if p.is_file() and p != CHECKLIST)
    for file in files:
        assert file.resolve() == file.absolute() and file.stat().st_size, file
        assert re.fullmatch(r"[a-zA-Z0-9._/-]+", file.as_posix()), file
        assert file.stat().st_size < 2**32, file
    # A removable drive may fold the case of two otherwise different files.
    assert len({file.as_posix().casefold() for file in files}) == len(files)
    pages = [Page(file) for file in files if file.suffix == ".html"]
    by_path = {page.path: page for page in pages}
    print(len(pages), "pages,", sum(page.links for page in pages), "local links")
    index = (ROOT / "index.html").read_text(encoding="utf-8")
    shelf = json.loads(index.split('id="programme">', 1)[1].split("</script>", 1)[0])
    assert len(shelf["films"]) == 18 and set(shelf["available"]) == {"de", "en"}
    check_passages(pages, shelf)
    entry = (ROOT / "START.txt").read_text(encoding="utf-8")
    assert all(name in entry for name in ("index.html", "Begleitbuch.html", "Abspann.html"))
    proofs = {}
    for language in shelf["available"]:
        for film in shelf["films"]:
            copy = film["editions"][language]
            for label, key in [(language, "file"), ("portrait-" + language, "portrait")]:
                path = Path(".look/roll") / label / (film["name"] + "-1080-25-soft") / "proof.json"
                movie = ROOT / copy[key]
                assert (movie.parent / "CC" / (movie.stem + ".vtt")).read_text() == copy["vtt"]
                proofs[movie] = path
        feature = ROOT / shelf["cinema"][language]["file"]
        sheet = ROOT / shelf["cinema"][language]["programme"]
        assert sheet == feature.with_suffix(".html")
        assert all(file.relative_to(ROOT).as_posix() in entry for file in (feature, sheet))
        vtt = feature.parent / "CC" / (feature.stem + ".vtt")
        assert by_path[sheet].captions == [vtt.read_text(encoding="utf-8")], sheet
        proofs[feature] = Path(".look/cinema") / language / "screening/proof.json"
    assert len(proofs) == 74 and set(proofs) == set(ROOT.rglob("*.mp4"))
    for ext in (".srt", ".vtt"):
        captions = {file.parent / "CC" / (file.stem + ext) for file in proofs}
        assert captions == set(ROOT.rglob("*" + ext))
    return files, proofs


def check_handouts():
    """Both one-page programmes must match the browser-checked printouts."""
    entry = (ROOT / "START.txt").read_text(encoding="utf-8")
    for lang, name in (("de", "Programm-DE.pdf"), ("en", "Programme-EN.pdf")):
        path = ROOT / "Kino" / name
        assert path.relative_to(ROOT).as_posix() in entry, name
        receipt = json.loads(Path(".look/player/cinema", lang + "-print.json").read_text())
        film = json.loads(Path(".look/cinema", lang, "screening/proof.json").read_text())
        data = path.read_bytes()
        sheet = Path(film["file"]).with_suffix(".html")
        assert film["sha256"] == receipt["movie"] and data.startswith(b"%PDF-"), name
        assert hashlib.sha256(sheet.read_bytes()).hexdigest() == receipt["sheet"], name
        assert hashlib.sha256(data).hexdigest() == receipt["pdf"], name
        assert len(re.findall(rb"/Type\s*/Page\b", data)) == 1, name
        assert b"file:///" not in data, name


def check_stereo(proofs):
    pending = {(file, side) for file in proofs for side in ("L", "R")}
    with (ROOT / "Daten/Stereo.csv").open(encoding="utf-8-sig", newline="") as stream:
        for row in csv.DictReader(stream, delimiter=";"):
            movie, side = ROOT / row["Film"], row["Kanal"]
            pending.remove((movie, side))
            report = json.loads(proofs[movie].with_name("stereo.json").read_text())
            assert row["SHA256 MP4"] == report["identity"]["movie"] == json.loads(proofs[movie].read_text())["sha256"]
            assert report["identity"]["test"] == hashlib.sha256(Path("tools/stereo.py").read_bytes()).hexdigest()
            measured = report["channels"][("L", "R").index(side)]
            assert int(row["Aktive Fenster 250 ms"]) == measured["count"] > 0
            for key, column in [("low", "Pegel min (dB)"), ("high", "Pegel max (dB)"), ("similarity", "Kosinus min"),
                                ("quietAt", "Min ab (s)"), ("loudAt", "Max ab (s)"), ("leastAt", "Kosinus ab (s)")]:
                assert float(row[column].replace(",", ".")) == measured[key], (movie, side, column)
    assert not pending, sorted(pending)


def main():
    parser = ArgumentParser(description=__doc__)
    parser.add_argument("--manifest", action="store_true", help="save SHA256SUMS after all comparisons pass")
    args = parser.parse_args()
    if not __debug__:
        parser.error("Verification needs Python assertions enabled.")
    from proof import subtitles

    files, proofs = check()
    if args.manifest:
        check_handouts()
    if args.manifest or (ROOT / "Daten/Stereo.csv").exists():
        check_stereo(proofs)
    sums = []
    for file in files:
        with file.open("rb") as stream:
            digest = hashlib.file_digest(stream, "sha256").hexdigest()
        if file in proofs:
            proof = json.loads(proofs[file].read_text())
            assert Path(proof["file"]) == file and not proof["warnings"] and proof["sha256"] == digest, file
            # Re-read the completed folder. A caption file may have been
            # replaced or truncated after the individual print was checked.
            captions = proof["captions"]
            assert subtitles(file, captions["count"]) == captions, file
            if args.manifest and file.parent == ROOT / "Kino":
                assert proof["compared"] == proof["frames"], "Run feature.py --check --all-frames"
        sums.append(digest + "  " + file.relative_to(ROOT).as_posix() + "\n")
    if args.manifest:
        CHECKLIST.write_text("".join(sums), encoding="ascii")
    print(len(proofs), "approved MP4s,", len(sums), "files,", sum(f.stat().st_size for f in files), "bytes")


if __name__ == "__main__":
    main()
