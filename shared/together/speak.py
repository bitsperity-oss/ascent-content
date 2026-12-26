"""Lets the narrator speak the lines of a film: python shared/together/speak.py <film> [en|de] [line ...]

Reads `told` and the lines out of src/<film>/words.js, writes src/<film>/public/voice/<language>/<line>.mp3 and the seconds of
each into src/<film>/voice.json. The voice belongs to nobody: Qwen3-TTS (Apache 2.0) made it up from the description below, and
shared/together/narrator/<language>.wav keeps it, so that all films have the same one. Every line is written down again by a
second program and spoken anew when words are missing. Runs on this computer only. Needs: qwen-tts, soundfile, faster-whisper, scipy, FFmpeg.
Use SPEAK_ALL=1 to replace pre-mastering takes even where the text did not change.
"""
import json, os, re, sys, time
from difflib import SequenceMatcher
from pathlib import Path

import numpy as np
import soundfile as sf
import torch
from faster_whisper import WhisperModel
from huggingface_hub import constants, snapshot_download
from qwen_tts import Qwen3TTSModel

from master import master, trim
from align import note

ROOT = Path(__file__).resolve().parents[2]
NAMES = {"en": "English", "de": "German"}
MADE_UP = "A warm, calm female narrator in her forties, low and clear voice, close to the microphone, speaking to one friend at night. Unhurried, natural, curious, a slight smile. Like a very good nature documentary. No announcer tone."
FIRST = {
    "en": "Come a little closer, I want to show you something. It is small, and most people walk past it, but once you have seen it, you will see it everywhere.",
    "de": "Komm ein bisschen näher, ich möchte dir etwas zeigen. Es ist klein, und die meisten gehen daran vorbei, aber wenn du es einmal gesehen hast, siehst du es überall.",
}


def model(kind):
    name = f"Qwen/Qwen3-TTS-12Hz-1.7B-{kind}"
    # A model ID makes the tokenizer query the Hub for metadata even in offline mode.
    if constants.HF_HUB_OFFLINE:
        name = snapshot_download(name, local_files_only=True)
    return Qwen3TTSModel.from_pretrained(name, device_map="cuda:0", dtype=torch.bfloat16)


def narrator(language):
    file = ROOT / f"shared/together/narrator/{language}.wav"
    if not file.exists():
        file.parent.mkdir(exist_ok=True)
        torch.manual_seed(7)
        maker = model("VoiceDesign")
        [wave], rate = maker.generate_voice_design(text=FIRST[language], instruct=MADE_UP, language=NAMES[language])
        sf.write(file, wave, rate)
        del maker
        torch.cuda.empty_cache()
    return str(file)


NUMBER = re.compile(r"\d|(one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|\w+teen|\w+teenth|\w+ty|hundred|thousands?|million|billion|fourth)$|(ein|eins|zwei|drei|vier|fünf|sechs|sieben|acht|neun|zehn|elf|zwölf|\w*hundert|\w*tausend|millionen|milliarden|\w+zehn|\w+zig|\w+ßig)$")


def plain(text):
    # One writes twenty, the other 20: numbers are left out on both sides.
    return "".join(word for word in re.sub(r"[^a-zäöüß0-9 ]", "", text.lower().replace("-", " ")).split() if not NUMBER.match(word))


def keep(film, one, best, done, done_file):
    """Cuts the silence away, makes every line equally loud and writes it down."""
    language, key, line = one
    like, wave, rate, heard, words = best
    # Keep the original performances out of the public tree. Only delivery files ship.
    folder = ROOT / f"src/{film}/public/voice/{language}"
    originals = ROOT / f".look/takes/{film}/{language}"
    originals.mkdir(parents=True, exist_ok=True)
    sf.write(originals / f"{key}.wav", wave, rate, subtype="FLOAT")
    master(wave, rate, folder / f"{key}.mp3")
    note(film, language, key, line, words, len(wave) / rate)
    done.setdefault(language, {})[key] = {"line": line, "seconds": round(len(wave) / rate, 2)}
    done_file.write_text(json.dumps(done, indent=1, ensure_ascii=False) + "\n")
    print(f"{language} {key:10} {len(wave) / rate:5.1f} s  {like:.2f}" + ("" if like > 0.93 else f"  LISTEN: {heard}"), flush=True)


def main():
    film, *rest = sys.argv[1:]
    languages = [rest.pop(0)] if rest and rest[0] in NAMES else list(NAMES)
    source = next(file for name in ("words.js", "lines.js", "spoken.js", "film/text.js", "film/words.js") if (file := ROOT / f"src/{film}/{name}").exists() and "told = [" in file.read_text()).read_text()
    told = json.loads(re.search(r"told = (\[.*?\]);", source, re.S).group(1))
    # What is spoken already, word for word. Only what is new or was changed is spoken again.
    done_file, times_file = ROOT / f"src/{film}/spoken.json", ROOT / f"src/{film}/voice.json"
    done = json.loads(done_file.read_text()) if done_file.exists() else {}
    todo = []
    aliases = {}
    for language in languages:
        part = source[source.index(f"\n  {language}: {{"):].split("\n  },", 1)[0] + "\n"
        for key in told:
            line = json.loads(re.search(rf"\n    {key}: (\".*?\"),\n", part).group(1))
            # Optional phonetic reading of a name or number. Captions keep the normal spelling.
            alias = re.search(rf'\n    {key}Read: (".*?"),\n', part)
            aliases[language, key] = json.loads(alias[1]) if alias else line
            if (key in rest or done.get(language, {}).get(key, {}).get("line") != line
                    or (os.getenv("SPEAK_ALL") and not (ROOT / f".look/takes/{film}/{language}/{key}.wav").exists())):
                todo.append((language, key, line))
    if todo:
        prompts = {language: narrator(language) for language, *_ in todo}
        # The rest of the card belongs to others.
        torch.cuda.set_per_process_memory_fraction(0.82)
        speaker = model("Base")
        # The quick ear listens first, the good one only where the quick one was not content.
        ears = [WhisperModel(size, device="cpu", compute_type="int8", cpu_threads=4) for size in ("base", "small")]
        voices = {language: speaker.create_voice_clone_prompt(ref_audio=file, ref_text=FIRST[language]) for language, file in prompts.items()}
    # Up to three lines at once, long ones with long ones, that is quicker. All of them take as much room as the longest,
    # and a card with 8 GB has room for about 260 letters.
    todo.sort(key=lambda one: (one[0], len(aliases[one[:2]])))
    best, tries = {}, [(one, 0) for one in todo]
    while tries:
        some = [tries.pop(0)]
        while tries and len(some) < 3 and tries[0][0][0] == some[0][0][0] and tries[0][1] == some[0][1] and len(aliases[tries[0][0][:2]]) * (len(some) + 1) <= 240:
            some.append(tries.pop(0))
        since, attempt, language = time.time(), some[0][1], some[0][0][0]
        torch.cuda.empty_cache()
        torch.manual_seed(int(os.environ.get("SPEAK_SEED", 11)) + attempt)
        lines = [aliases[lang, key] for (lang, key, _), _ in some]
        # Twelve and a half steps make a second. A voice that finds no end is stopped.
        waves, rate = speaker.generate_voice_clone(text=lines, language=[NAMES[language]] * len(lines), voice_clone_prompt=voices[language] * len(lines), max_new_tokens=int(40 + max(map(len, lines)) * 1.6))
        spoke = time.time() - since
        for (one, _), wave in zip(some, waves):
            line = aliases[one[:2]]
            wave = trim(wave, rate)
            low = np.interp(np.arange(0, len(wave), rate / 16000), np.arange(len(wave)), wave).astype(np.float32)
            for ear in ears:
                parts = list(ear.transcribe(low, language=language, beam_size=1, word_timestamps=True)[0])
                heard = " ".join(s.text for s in parts)
                words = [w for s in parts for w in s.words]
                like = SequenceMatcher(None, plain(line), plain(heard)).ratio()
                if like > 0.93:
                    break
            if one not in best or like > best[one][0]:
                best[one] = (like, np.array(wave), rate, heard, words)
            if like > 0.93 or attempt == 3:
                keep(film, one, best.pop(one), done, done_file)
            else:
                # Settle a doubtful take before the next scene. If a batch
                # is interrupted its accepted recordings survive the restart.
                tries.insert(0, (one, attempt + 1))
        print(f"   {len(some)} lines, {spoke:.0f} s to speak, {time.time() - since - spoke:.0f} s to listen", flush=True)
    # Lines that are gone are gone here too. A language that nobody has spoken yet gets a guess, so that the film runs.
    times = {}
    for language in NAMES:
        part = source[source.index(f"\n  {language}: {{"):]
        spoken = done.get(language, {})
        done[language] = {key: spoken[key] for key in told if key in spoken}
        times[language] = {key: spoken[key]["seconds"] if key in spoken else round(1 + len(re.search(rf"\n    {key}: (\".*?\"),\n", part).group(1)) * 0.066, 2) for key in told}
        for file in (ROOT / f"src/{film}/public/voice/{language}").glob("*.mp3"):
            if file.stem not in told:
                file.unlink()
    done_file.write_text(json.dumps(done, indent=1, ensure_ascii=False) + "\n")
    times_file.write_text(json.dumps(times, indent=1) + "\n")
    target = ROOT / f"src/{film}/timing.json"
    if target.exists():
        timings = json.loads(target.read_text())
        ordered = {lang: {key: values[key] for key in told if key in values} for lang, values in timings.items()}
        target.write_text(json.dumps(ordered, separators=(",", ":")) + "\n")


if __name__ == "__main__":
    main()
