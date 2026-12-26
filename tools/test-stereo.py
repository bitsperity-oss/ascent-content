"""Independent, deterministic checks of the stereo readback."""
from io import BytesIO
import unittest

import numpy as np

from stereo import STEP, RATE, measure, check


class Stereo(unittest.TestCase):
    def setUp(self):
        self.original = np.random.default_rng(42).normal(0, .1, (RATE * 2, 2)).astype("<f4")
        self.heard = self.original.copy()

    def compare(self):
        return measure(BytesIO(self.heard.tobytes()), self.original)

    def test_silence_between_phrases(self):
        self.heard[RATE:] = self.original[RATE:] = 0
        rows = self.compare()
        check(rows)
        self.assertEqual(rows[1]["count"], 20)
        self.assertEqual(rows[0]["low"], 0)

    def test_right_channel_falls(self):
        self.heard[RATE:RATE + 25 * STEP, 1] *= 10 ** (-1.5 / 20)
        rows = self.compare()
        self.assertEqual(rows[0]["low"], 0)
        self.assertEqual(rows[1]["low"], -1.5)
        self.assertEqual(rows[1]["quietAt"], 1.)
        with self.assertRaises(AssertionError):
            check(rows)

    def test_same_level_reversed_polarity(self):
        self.heard[:, 0] *= -1
        rows = self.compare()
        self.assertEqual(rows[0]["low"], 0)
        self.assertEqual(rows[0]["similarity"], -1.)
        with self.assertRaises(AssertionError):
            check(rows)

    def test_short_dropout_and_early_end(self):
        self.heard[RATE:RATE+STEP, 1] = 0
        with self.assertRaisesRegex(AssertionError, "Missing channel"):
            self.compare()
        self.heard = self.original[:-STEP]
        with self.assertRaisesRegex(AssertionError, "Truncated"):
            self.compare()

    def test_across_chunk_boundary(self):
        self.original = np.tile(self.original, (11, 1))
        self.heard = self.original.copy()
        self.heard[20 * RATE - 10 * STEP:20 * RATE + 15 * STEP, 1] *= .5
        row = self.compare()[1]
        self.assertAlmostEqual(row["low"], -6.0206, places=4)
        self.assertEqual(row["quietAt"], 19.9)


if __name__ == "__main__":
    unittest.main()
