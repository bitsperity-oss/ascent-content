"""Makes the map of the Earth and the valleys. python3 bake/earth.py <land-50m.json of world-atlas> ../public [folder to look at]
The coasts are Natural Earth's (public domain). Red: how far it is to the coast, land above 0.5. Green: how much grows there.
Blue: ice. The valleys are cut by water that runs over a rough land that repeats: slope, slope, light, like the dunes.
"""
import json
import sys
import numpy as np
from numba import njit
from PIL import Image, ImageDraw
from scipy.ndimage import gaussian_filter
from scipy.spatial import cKDTree

SUN = np.array([-0.80, 0.36, -0.48])
SUN /= np.linalg.norm(SUN)
source, public = sys.argv[1:3]
look = sys.argv[3] if len(sys.argv) > 3 else None

# ---- the coasts
data = json.load(open(source))
scale, move = np.array(data["transform"]["scale"]), np.array(data["transform"]["translate"])
arcs = [np.cumsum(np.array(a), axis=0) * scale + move for a in data["arcs"]]
line = lambda i: arcs[i] if i >= 0 else arcs[~i][::-1]
FW, FH = 8192, 4096
land = Image.new("L", (FW, FH), 0)
pen = ImageDraw.Draw(land)
shapes = data["objects"]["land"]["geometries"]
for shape in shapes:
    for polygon in shape["arcs"] if shape["type"] == "MultiPolygon" else [shape["arcs"]]:
        for k, ring in enumerate(polygon):
            points = np.concatenate([line(i) for i in ring])
            # Some lands go over the edge of the map, and one goes all the way round the pole.
            points[:, 0] = np.degrees(np.unwrap(np.radians(points[:, 0])))
            if abs(points[-1, 0] - points[0, 0]) > 180:
                points = np.concatenate([points, [[points[-1, 0], -90], [points[0, 0], -90]]])
            for over in (-360, 0, 360):
                xy = [((x + over + 180) / 360 * FW, (90 - y) / 180 * FH) for x, y in points]
                pen.polygon(xy, fill=0 if k else 255)
land = np.asarray(land) > 127


def ball(lat, lon):
    lat, lon = np.radians(lat), np.radians(lon)
    return np.stack([np.cos(lat) * np.cos(lon), np.cos(lat) * np.sin(lon), np.sin(lat)], -1)


edge = land != np.roll(land, 1, 1)
edge[1:] |= land[1:] != land[:-1]
y, x = np.nonzero(edge)
coast = cKDTree(ball(90 - y / FH * 180, x / FW * 360 - 180))
W, H = 2048, 1024
lon, lat = np.meshgrid((np.arange(W) + 0.5) / W * 360 - 180, 90 - (np.arange(H) + 0.5) / H * 180)
far = coast.query(ball(lat, lon))[0] * 6371
inside = land[np.minimum(FH - 1, ((90 - lat) / 180 * FH).astype(int)), np.minimum(FW - 1, ((lon + 180) / 360 * FW).astype(int))]
far = np.where(inside, far, -far)
red = 0.5 + 0.5 * np.sign(far) * np.sqrt(np.minimum(np.abs(far), 1200) / 1200)

# ---- where it is green and where it is ice: a few soft patches
def patch(a, b, c, d, soft=5.0):
    s = lambda v: 1 / (1 + np.exp(-np.clip(v / soft * 3, -40, 40)))
    return s(lat - a) * s(b - lat) * s(lon - c) * s(d - lon)


dry = np.zeros_like(lat)
for p in [(17, 31, -18, 36), (13, 33, 34, 62), (24, 38, 50, 74), (37, 49, 52, 110), (-29, -17, 13, 23), (-31, -19, 114, 142), (26, 38, -118, -102), (-30, -17, -72, -67), (-50, -38, -72, -65), (2, 11, 43, 52)]:
    dry = np.maximum(dry, patch(*p))
green = (0.35 + 0.65 * np.exp(-((lat / 13) ** 2)) + 0.32 * np.exp(-(((np.abs(lat) - 50) / 12) ** 2))) * (1 - dry)
green = np.clip(green, 0, 1)
ice = np.maximum.reduce([patch(-90, -66, -200, 200, 3), patch(61, 84, -56, -22, 5), patch(77, 91, -200, 200, 4), 0.45 * patch(68, 91, -200, 200, 5) * inside])
print("ice", ice.max())
Image.fromarray((np.stack([red, green, ice], -1) * 255 + 0.5).clip(0, 255).astype(np.uint8)).save(f"{public}/earth.webp", quality=88, method=6)

# ---- where the hand is: on the straight coast of dunes west of the Nile
at = np.array([29.6, 30.95])
d = ball(at[1], at[0])
near = coast.data[coast.query(d)[1]]
lat0, lon0 = np.degrees(np.arcsin(near[2])), np.degrees(np.arctan2(near[1], near[0]))
north = ball(lat0 + 90, lon0)
east = np.cross(ball(90, 0), near); east /= np.linalg.norm(east); north = np.cross(near, east)
angles = np.radians(np.arange(360))
ring = [ball(lat0, lon0) + 0.02 * (np.cos(a) * north + np.sin(a) * east) for a in angles]
wet = np.array([not land[int((90 - np.degrees(np.arcsin(p[2] / np.linalg.norm(p)))) / 180 * FH), int((np.degrees(np.arctan2(p[1], p[0])) + 180) / 360 * FW)] for p in ring])
beta = np.angle(np.sum(wet * np.exp(1j * angles)))
to = lambda a: np.cos(a) * north + np.sin(a) * east
m = np.stack([to(beta + np.pi / 2), near, -to(beta)], -1)
print("hand at", lat0, lon0, "sea towards", np.degrees(beta))
print("mat3 columns:", ", ".join("vec3(" + ", ".join(f"{v:.5f}" for v in m[:, i]) + ")" for i in range(3)))


# ---- the valleys
@njit(cache=True)
def carve(h, rounds, k):
    n = h.shape[0]
    N = n * n
    dy = np.array([0, 1, 1, 1, 0, -1, -1, -1]); dx = np.array([1, 1, 0, -1, -1, -1, 0, 1])
    for turn in range(rounds):
        flat = h.ravel()
        order = np.argsort(-flat)
        water = np.ones(N)
        down = np.full(N, -1)
        for i in order:
            y, x = i // n, i % n
            best = 0.0
            for q in range(8):
                j = ((y + dy[q]) % n) * n + (x + dx[q]) % n
                fall = (flat[i] - flat[j]) / (1.0 if q % 2 == 0 else 1.41421)
                if fall > best:
                    best, down[i] = fall, j
            if down[i] >= 0:
                water[down[i]] += water[i]
        for t in range(N - 1, -1, -1):
            i = order[t]
            j = down[i]
            if j < 0:
                flat[i] += 0.5  # hollows fill up
                continue
            f = k * np.sqrt(water[i])
            flat[i] = (flat[i] + f * flat[j]) / (1 + f)
        h = flat.copy().reshape(n, n)
    return h


n = 768
random = np.random.default_rng(12)
fy, fx = np.meshgrid(np.fft.fftfreq(n), np.fft.fftfreq(n), indexing="ij")
f = np.hypot(fy, fx); f[0, 0] = 1
h = np.fft.ifft2(np.fft.fft2(random.normal(size=(n, n))) * f ** -1.75 * (f > 1.5 / n)).real
h = (h - h.min()) / (h.max() - h.min()) * 150
h = carve(h, 40, 0.16)
h = gaussian_filter(h, 0.8, mode="wrap")
sx, sy = (np.roll(h, -1, 1) - np.roll(h, 1, 1)) / 2, (np.roll(h, -1, 0) - np.roll(h, 1, 0)) / 2
print("slope", np.percentile(np.hypot(sx, sy), [50, 90, 99]))


@njit(cache=True)
def shade(h, sx, sy, up):
    n = h.shape[0]
    out = np.ones_like(h)
    for y in range(n):
        for x in range(n):
            worst = 1.0
            for k in range(1, 70):
                a, b = y + sy * k, x + sx * k
                ia, ib = int(np.floor(a)), int(np.floor(b))
                fa, fb = a - ia, b - ib
                v = (h[ia % n, ib % n] * (1 - fb) + h[ia % n, (ib + 1) % n] * fb) * (1 - fa) + (h[(ia + 1) % n, ib % n] * (1 - fb) + h[(ia + 1) % n, (ib + 1) % n] * fb) * fa
                worst = min(worst, 0.5 + (h[y, x] + up * k - v) / (0.6 + 0.10 * k))
            out[y, x] = max(0.0, worst)
    return out


flat_ = np.hypot(SUN[0], SUN[2])
light = shade(h * 0.36, SUN[0] / flat_, SUN[2] / flat_, SUN[1] / flat_)
light = gaussian_filter(light, 0.7, mode="wrap")
steep = np.percentile(np.hypot(sx, sy), 99.3)
pic = np.stack([sx / steep * 0.5 + 0.5, sy / steep * 0.5 + 0.5, light], -1).clip(0, 1)
Image.fromarray((pic * 255 + 0.5).astype(np.uint8)).save(f"{public}/valleys.webp", quality=84, method=6)
if look:
    Image.fromarray((np.stack([red, green, ice], -1) * 255).clip(0, 255).astype(np.uint8)).save(f"{look}/earth.png")
    lit = np.maximum(0, (-sx / steep * SUN[0] - sy / steep * SUN[2] + SUN[1])) * light
    Image.fromarray((np.tile(lit / lit.max(), (1, 1)) * 255).astype(np.uint8)).save(f"{look}/valleys.png")
