"""Puts the pictures of the profile on one sheet: Nora's banner and portrait, three pictures, seven contacts. python3 profile.py ../../../shared/apps/people ../public"""
import sys
from PIL import Image
people, out = sys.argv[1:3]
sheet = Image.new("RGB", (1000, 760))
def put(name, box, size, at):
    sheet.paste(Image.open(f"{people}/{name}.webp").convert("RGB").crop(box).resize(size, Image.LANCZOS), at)
put("nora-banner", (0, 200, 1680, 660), (1000, 274), (0, 0))
put("nora", (20, 20, 492, 492), (240, 240), (0, 280))
for i, (name, x) in enumerate([("jonas-banner", 760), ("ida-banner", 640), ("tomas-banner", 520)]):
    put(name, (x, 20, x + 912, 680), (290, 210), (i * 300, 530))
for i, name in enumerate(["jonas", "ida", "amara", "tomas", "elif", "yuki", "theo"]):
    put(name, (50, 30, 462, 442), (96, 96), (250 + i * 100, 290))
sheet.save(f"{out}/profile.webp", quality=84, method=6)
