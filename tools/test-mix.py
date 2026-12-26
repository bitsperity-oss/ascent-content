"""Regression test for a voice which goes quiet for a few seconds.

Run from the checkout with python3 -B tools/test-mix.py. The experiment is
entirely in memory. All source recordings and film copies stay untouched.
"""
import json
import math
from pathlib import Path
import unittest

import numpy as np

from mix import RATE, check_levels, decode, projections


def dip(clip, begin, duration, change, random):
    """Lower the voice and put the missing power into a different sound.

    Each quarter-second block has exactly the same total energy as before.
    A full-mix RMS meter alone would miss this failure. The added signal
    is orthogonal to the voice in every block, so the expected result of
    measuring the gain against the original take is known.
    """
    factor = 10 ** (change / 20)
    n = RATE // 4
    section = clip[begin * RATE:(begin + duration) * RATE]
    assert len(section) == duration * RATE
    blocks = section.reshape(-1, n)
    energy = np.sum(blocks ** 2, axis=1, keepdims=True)
    mask = random.standard_normal(blocks.shape)
    mask -= np.sum(mask * blocks, axis=1, keepdims=True) / np.maximum(energy, 1e-20) * blocks
    mask *= np.sqrt(energy / np.sum(mask ** 2, axis=1, keepdims=True))
    blocks[:] = factor * blocks + math.sqrt(1 - factor ** 2) * mask
    np.testing.assert_allclose(np.sum(blocks ** 2, axis=1, keepdims=True), energy, atol=1e-10, rtol=1e-12)


class Speech(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        keys = json.loads(Path("src/switch/spoken.json").read_text())["de"]
        random = np.random.default_rng(39)
        gap = np.zeros(RATE // 2)
        pieces = [gap]
        lines = []
        cursor = len(gap)
        for key in keys:
            take = .98 * decode(Path("works/switch/voice/de") / (key + ".mp3"))
            lines.append(dict(key=key, begin=cursor/RATE, offset=0, duration=len(take)/RATE))
            if key == "outage":
                dip(take, 2, 3, -6, random)
            if key == "hang":
                dip(take, 1, 3, -1.5, random)
            if key == "name":
                # Silence in the print, followed by the undamaged voice.
                take[3 * RATE:5 * RATE] = 0
            if key == "take":
                # A merely late entrance, with no change in level.
                pieces.append(np.zeros(round(.08 * RATE)))
                cursor += len(pieces[-1])
            pieces.extend([take, gap])
            cursor += len(take) + len(gap)
        signal = np.concatenate(pieces)
        play = dict(lines=lines, voiceGain=.98, rate=RATE, seconds=len(signal)/RATE, errors=[])
        stereo = np.repeat(signal[:, None], 2, axis=1)
        result = projections("de", "switch", play, RATE, stereo)
        cls.rows = {line["key"]: line for line in result}
        cls.warnings = check_levels(result, -16, -3.4, [], True)

    def test_masked_dip_and_return(self):
        row = self.rows["outage"]
        self.assertAlmostEqual(row["quiet"], -6.18, places=2)
        self.assertAlmostEqual(row["loud"], -.18, places=2)
        self.assertIn("outage sustained speech level changed", self.warnings)

    def test_small_persistent_loss(self):
        self.assertGreater(self.rows["hang"]["low"], -2)
        self.assertIn("hang sustained speech level changed", self.warnings)
        self.assertNotIn("hang short speech level change", self.warnings)

    def test_dropout(self):
        self.assertIn("name sustained speech level changed", self.warnings)
        self.assertIn("name short speech level change", self.warnings)

    def test_late_entrance(self):
        self.assertAlmostEqual(self.rows["take"]["late"], .08, places=4)
        self.assertEqual(self.rows["take"]["quiet"], -.18)
        self.assertIn("take audio sync", self.warnings)

    def test_natural_pauses(self):
        self.assertEqual({warning.split()[0] for warning in self.warnings}, {"outage", "hang", "name", "take"})
        for key, row in self.rows.items():
            if key not in {"outage", "hang", "name"}:
                self.assertEqual([row["low"], row["high"]], [-.18, -.18])


if __name__ == "__main__":
    unittest.main()
