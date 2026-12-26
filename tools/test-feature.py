"""Check both sides of each picture edit, including seeks between keyframes."""
import os
from pathlib import Path
import subprocess as sp
from tempfile import TemporaryDirectory
import unittest
from unittest.mock import patch

import numpy as np

import feature
from continuity import compare as compare_join


class Feature(unittest.TestCase):
    def setUp(self):
        directory = TemporaryDirectory()
        self.addCleanup(directory.cleanup)
        self.root = Path(directory.name)
        self.folder = self.root / "study"
        self.folder.mkdir()
        self.source = self.root / "ruler.mp4"
        feature.write(self.folder / "cues.json", dict(lines=[dict(key="yours", begin=4.4)]))
        self.cut = dict(name="sand", first=7, stop=410, frames=403, file=str(self.source), reel=str(self.folder))

    def test_small_change_at_a_join(self):
        first, second = [self.root / (name + ".pgm") for name in "ab"]
        frame = np.full((360, 640), 160, np.uint8)
        header = b"P5\n640 360\n255\n"
        first.write_bytes(header + frame.tobytes())
        second.write_bytes(first.read_bytes())
        # Two captures can have identical metadata even after a retake.
        os.utime(second, (1234567890, 1234567890))
        self.assertEqual(compare_join(first, second), (1., None))
        frame[120:126, 241:255] = 5
        second.write_bytes(header + frame.tobytes())
        os.utime(second, (1234567890, 1234567890))
        score, region = compare_join(first, second)
        self.assertGreater(score, .99)
        self.assertEqual(region, "crop=14:6:241:120")

    def test_grain_budget(self):
        def cq(name, rate=None):
            options = feature.encoder(rate, True, name)
            return options[options.index("-cq") + 1]

        self.assertEqual(cq("breaks"), "14")
        self.assertEqual(cq("seabed"), "16")
        self.assertEqual(cq("breaks", feature.RATES["breaks"]), "0")

    def test_intervals(self):
        rate = feature.RATES["sand"]
        self.assertEqual(list(feature.spans(self.cut)), [(7, 60, rate), (60, 385, None), (385, 410, rate)])
        inside = dict(self.cut, first=80, stop=300, frames=220)
        self.assertEqual(list(feature.spans(inside)), [(80, 300, None)])
        plain = dict(self.cut, name="number")
        self.assertEqual(list(feature.spans(plain)), [(7, 410, feature.RATES["number"])])

    def test_carousel_until_the_next_line(self):
        cut = dict(self.cut, name="breaks", first=21, stop=600, frames=579)
        for entrance, end in [(17.60, 440), (17.04, 434)]:
            feature.write(self.folder / "cues.json", dict(lines=[
                dict(key="crash", begin=2.36), dict(key="how", begin=entrance)]))
            self.assertEqual(list(feature.spans(cut)), [
                (21, end, None), (end, 600, feature.RATES["breaks"])])

    def test_overlapping_inserts(self):
        with patch.dict(feature.DETAIL, sand=[("yours", 2, 1), ("yours", 1, 2)]):
            with self.assertRaises(AssertionError):
                list(feature.spans(self.cut))

    def test_timestamps(self):
        for frame in [0, 1, 24, 25, 1499, 1500, 89999, 90000, 95123]:
            self.assertEqual(feature.frame(feature.stamp(frame)), frame)
        with self.assertRaises(AssertionError):
            feature.frame("00:00:01,039")

    @patch.dict(os.environ, ENCODE_THREADS="2")
    def test_decoded_order(self):
        # Each picture carries a distinct pair of grey values. A missing
        # picture balanced by a duplicate can pass a timestamp test.
        width, height, count = 320, 180, 424
        ruler = np.arange(count)
        pairs = np.stack((22 + ruler % 19 * 11, 20 + ruler // 19 * 9), axis=-1).astype(np.uint8)
        pattern = np.broadcast_to(np.repeat(pairs, width // 2, axis=1)[:, None], (count, height, width))
        sp.run([*feature.FF, "-f", "rawvideo", "-pix_fmt", "gray", "-s", f"{width}x{height}", "-r", "25",
                "-i", "-", "-c:v", "libx264", "-threads:v", "2", "-g", "75", "-sc_threshold", "0",
                "-pix_fmt", "yuv420p", "-crf", "14", self.source], input=pattern.tobytes(), check=True)
        self.cut["sha256"] = feature.digest(self.source)
        listing = feature.pictures([self.cut], self.folder)
        self.assertEqual(len(listing.read_text().splitlines()), 3)
        movie = self.root / "joined.mp4"
        sp.run([*feature.FF, "-f", "concat", "-safe", "1", "-i", listing, "-c:v", "copy", movie], check=True)
        feature.timing(movie, self.cut["frames"])
        # Sample well inside each half, away from the single vertical edge.
        def values(file):
            output = sp.check_output([*feature.FF, "-i", file, "-vsync", "0", "-threads", "1",
                                      "-pix_fmt", "gray", "-f", "rawvideo", "-"])
            decoded = np.frombuffer(output, np.uint8).reshape(-1, height, width)
            return decoded[:, height // 2, [width // 4, 3 * width // 4]]
        expected = values(self.source)[7:410]
        self.assertEqual(len(np.unique(expected, axis=0)), self.cut["frames"])
        np.testing.assert_allclose(values(movie), expected, atol=2, rtol=0)
        self.cut["at"] = 0
        for step in (20, 1):
            score = feature.compare(movie, self.folder, self.cut, step)
            self.assertEqual(score["pictures"], len(range(0, self.cut["frames"], step)))
            self.assertGreater(score["low"], .98)


if __name__ == "__main__":
    unittest.main()
