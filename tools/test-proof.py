"""Run with python3 -B tools/test-proof.py. No media or browser required."""
import unittest

import numpy as np

from proof import exposure


class Exposure(unittest.TestCase):
    def test_occlusion(self):
        for width, height in ((160, 90), (90, 160)):
            with self.subTest(width=width):
                # Before, after and obscured region all have the same mean.
                frames = np.full((30, height, width), 153, np.uint8)
                frames[3:28, :, :2*width//5] = 0
                frames[3:28, :, 2*width//5:] = 255
                self.assertEqual(float(np.ptp(frames.mean(axis=(1, 2)))), 0)
                result = exposure(frames)
                self.assertEqual(result["frames"], 30)
                self.assertEqual(result["split"], [3, .4, .6])
                self.assertEqual(result["lost"], list(range(3, 28)))

    def test_single_fault(self):
        frames = np.full((20, 90, 160), 180, np.uint8)
        frames[-1, :, :80] = 5
        frames[-1, :, 80:] = 250
        self.assertEqual(exposure(frames)["lost"], [19])

    def test_sky_and_snow(self):
        frames = np.broadcast_to(np.arange(256, dtype=np.uint8)[:, None, None], (256, 90, 160)).copy()
        # A few lights on a dark stage and a dark caption over snow.
        frames[1, ::5, ::5] = 255
        frames[-2, 44:50, 20:140] = 0
        result = exposure(frames)
        self.assertEqual(result["lost"], [])
        self.assertEqual(result["brightest"], [248, 0., 1.])


if __name__ == "__main__":
    unittest.main()
