"""Align printed words to a local performance. Run after a take or by itself.

    python shared/together/align.py switch number

The browser only gets integer centiseconds at the beginning of each printed
word. Keep a separate, local copy of the recognition for the listening pass.
"""
from difflib import SequenceMatcher
from pathlib import Path
import json
import re
import sys
import unicodedata

import numpy as np

from master import decode, ROOT


def letters(word):
    return "".join(c for c in unicodedata.normalize("NFKD", word.casefold()) if c.isalnum())


def position(text, words, duration):
    # Character alignment lets us preserve punctuation, digits, compounds
    # and phonetic readings without ever displaying the recogniser's guesses.
    tokens, left, starts = text.split(), "", []
    for token in tokens:
        starts.append(len(left))
        left += letters(token)
    right, spoken = "", []
    for item in words:
        s = letters(item.word)
        right += s
        spoken.extend(np.linspace(item.start, item.end, len(s), endpoint=False))
    match = SequenceMatcher(None, left, right, autojunk=False)
    anchors = {0: 0.0, len(left): duration}
    for a, b, count in match.get_matching_blocks():
        for i in range(count):
            anchors[a + i] = min(duration, spoken[b + i])
    points = sorted(anchors)
    seconds = np.interp(starts, points, [anchors[i] for i in points])
    # Some single-word timestamps are fused. Keep adjacent captions ordered.
    return np.rint(np.maximum.accumulate(seconds) * 100).astype(int).tolist()


def note(film, language, key, text, words, seconds):
    target = ROOT / f"src/{film}/timing.json"
    timing = json.loads(target.read_text()) if target.exists() else {}
    timing.setdefault(language, {})[key] = position(text, words, seconds)
    target.write_text(json.dumps(timing, ensure_ascii=False, separators=(",", ":")) + "\n")
    folder = ROOT / f".look/listen/{film}/{language}"
    folder.mkdir(parents=True, exist_ok=True)
    (folder / f"{key}.json").write_text(json.dumps([
        [w.word.strip(), w.start, w.end, round(w.probability, 2)] for w in words
    ], ensure_ascii=False))


def align(film, ear):
    source = ROOT / "src" / film
    for language, lines in json.loads((source / "spoken.json").read_text()).items():
        for key, row in lines.items():
            voice = source / f"public/voice/{language}/{key}.mp3"
            wave = decode(voice)[::3].astype(np.float32)
            segments, _ = ear.transcribe(wave, language=language, beam_size=1, word_timestamps=True)
            words = [w for s in segments for w in s.words]
            note(film, language, key, row["line"], words, row["seconds"])
            print(language, key, " ".join(w.word.strip() for w in words), flush=True)


if __name__ == "__main__":
    from faster_whisper import WhisperModel
    ear = WhisperModel("base", device="cpu", compute_type="int8", cpu_threads=3, local_files_only=True)
    for film in sys.argv[1:]:
        align(film, ear)
