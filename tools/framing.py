"""Print layout used by render.js, reel.js and the independent checks."""
import os

PORTRAIT = os.environ.get("PORTRAIT") == "1"


def shelf(language):
    return ("portrait-" if PORTRAIT else "") + language
