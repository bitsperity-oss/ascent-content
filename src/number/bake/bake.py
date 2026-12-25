"""Makes the three sands of the work once: real dunes and ripples, carried grain by grain after B. T. Werner
(Eolian dunes: computer simulations and attractor interpretation, Geology 23, 1995), and a bed of loose grains.
The grains are drawn stone by stone. Each picture repeats without a seam. Red and green are the slope to the east and south, blue is the light that a low sun
leaves after the shadows. python3 bake.py ../public [folder for pictures to look at]
"""
import sys
import numpy as np
from numba import njit
from PIL import Image
from scipy.ndimage import gaussian_filter, zoom

SUN = np.array([-0.80, 0.36, -0.48])
SUN /= np.linalg.norm(SUN)


@njit(cache=True)
def carry(h, steps, hop, sticks_sand, sticks_bare, shade, seed):
    np.random.seed(seed)
    n = h.shape[0]
    around = ((0, 1), (1, 1), (1, 0), (1, -1), (0, -1), (-1, -1), (-1, 0), (-1, 1))

    def is_shaded(y, x):
        for k in range(1, 40):
            if h[y, (x - k) % n] - h[y, x] > k * shade:
                return True
        return False

    for _ in range(steps * n * n):
        y, x = np.random.randint(n), np.random.randint(n)
        if h[y, x] <= 0 or is_shaded(y, x):
            continue
        # Taking one away may let a steeper neighbour slide down into the hole.
        a, b = y, x
        while True:
            best, to, turn = 2, (-1, -1), np.random.randint(8)
            for q in range(8):
                dy, dx = around[(q + turn) % 8]
                c, d = (a + dy) % n, (b + dx) % n
                if h[c, d] - h[a, b] > best:
                    best, to = h[c, d] - h[a, b], (c, d)
            if to[0] < 0:
                break
            a, b = to
        h[a, b] -= 1
        while True:
            x = (x + hop) % n
            y = (y + (np.random.random() < 0.18) - (np.random.random() < 0.18)) % n
            if is_shaded(y, x) or np.random.random() < (sticks_sand if h[y, x] > 0 else sticks_bare):
                break
        a, b = y, x
        while True:
            best, to, turn = 2, (-1, -1), np.random.randint(8)
            for q in range(8):
                dy, dx = around[(q + turn) % 8]
                c, d = (a + dy) % n, (b + dx) % n
                if h[a, b] - h[c, d] > best:
                    best, to = h[a, b] - h[c, d], (c, d)
            if to[0] < 0:
                break
            a, b = to
        h[a, b] += 1


@njit(cache=True)
def sunlight(h, sx, sy, sz, reach):
    """How much of a sun with a soft edge each place sees."""
    n = h.shape[0]
    out = np.empty_like(h)
    flat = np.hypot(sx, sz)
    dx, dz = sx / flat, sz / flat
    for y in range(n):
        for x in range(n):
            worst = -9.0
            for k in range(1, reach):
                u, v = x + dx * k, y + dz * k
                i, j = int(np.floor(u)), int(np.floor(v))
                a, b = u - i, v - j
                i %= n; j %= n
                i2, j2 = (i + 1) % n, (j + 1) % n
                g = (h[j, i] * (1 - a) + h[j, i2] * a) * (1 - b) + (h[j2, i] * (1 - a) + h[j2, i2] * a) * b
                worst = max(worst, (g - h[y, x]) / k)
            t = (sy / flat - worst) / 0.14 + 0.5
            out[y, x] = min(1.0, max(0.0, t))
    return out


@njit(cache=True)
def grains(n, across, seed):
    np.random.seed(seed)
    h = np.full((n, n), -9.0)
    tone = np.zeros((n, n))
    size = n / across
    for layer in range(5):
        for _ in range(int(across * across * 0.62)):
            cx, cy = np.random.random() * n, np.random.random() * n
            a = size * (0.38 + 0.26 * np.random.random())
            b = a * (0.66 + 0.34 * np.random.random())
            t = np.random.random() * 3.1416
            c, s = np.cos(t), np.sin(t)
            z = layer * size * 0.30 + np.random.random() * size * 0.25
            col = np.random.random()
            # A stone has flat places: a few planes cut it.
            cut = [(np.random.random() * 6.283, 0.55 + 0.4 * np.random.random(), 0.5 + np.random.random() * 0.8) for _ in range(5)]
            r = int(a) + 2
            for j in range(-r, r + 1):
                for i in range(-r, r + 1):
                    u, v = (i * c + j * s) / a, (-i * s + j * c) / b
                    q = (abs(u) ** 2.5 + abs(v) ** 2.5)
                    if q >= 1:
                        continue
                    top = (1 - q) ** 0.42 * 0.95
                    for ang, d, steep in cut:
                        top = min(top, (d - (u * np.cos(ang) + v * np.sin(ang))) * steep + 0.25)
                    if top < 0:
                        continue
                    y, x = (int(cy) + j) % n, (int(cx) + i) % n
                    if z + top * b > h[y, x]:
                        h[y, x] = z + top * b
                        tone[y, x] = col
    return h, tone


def cloud(n, cells, seed):
    """Soft noise without a seam, about -1 to 1."""
    rng = np.random.default_rng(seed)
    k = np.fft.fftfreq(n) * n
    far = np.hypot(*np.meshgrid(k, k))
    wave = np.fft.ifft2(np.fft.fft2(rng.normal(size=(n, n))) * np.exp(-((far - cells) / (cells * 0.6)) ** 2)).real
    return wave / wave.std() / 1.6


def trains(n, across, bend, seed):
    y, x = np.mgrid[0:n, 0:n] / n
    out = np.zeros((n, n))
    for i in range(2):
        warp = bend * (cloud(n, across * 0.28, seed + i) + 0.22 * cloud(n, across * 0.8, seed + 7 + i))
        phase = (across + i) * x + (1 - 2 * i) * y + warp
        t = phase - np.floor(phase)
        back = 0.74
        wave = np.where(t < back, np.sin(t / back * np.pi / 2) ** 1.7, np.clip(1 - (t - back) / (1 - back), 0, 1) ** 1.05)
        tall = np.clip(0.62 + 0.5 * cloud(n, across * 0.35, seed + 20 + i), 0.12, 1.25)
        out = np.maximum(out, wave * tall * 0.3)
    return out


def write(path, h, steep, light, quality=90):
    gx = (np.roll(h, -1, 1) - np.roll(h, 1, 1)) / 2
    gz = (np.roll(h, -1, 0) - np.roll(h, 1, 0)) / 2
    pack = lambda g: np.clip(g / steep * 0.5 + 0.5, 0, 1)
    rgb = np.stack([pack(gx), pack(gz), light], -1)
    Image.fromarray((rgb * 255 + 0.5).astype(np.uint8)).save(path, quality=quality, method=6)


def shade(h):
    """A lit picture to look at."""
    gx = (np.roll(h, -1, 1) - np.roll(h, 1, 1)) / 2
    gz = (np.roll(h, -1, 0) - np.roll(h, 1, 0)) / 2
    k = 1 / np.sqrt(1 + gx**2 + gz**2)
    return np.clip((-gx * SUN[0] + SUN[1] - gz * SUN[2]) * k, 0, 1)


if __name__ == "__main__":
    to = sys.argv[1]
    look = sys.argv[2] if len(sys.argv) > 2 else None
    n = 1024
    # Ripples and long dunes: trains of waves with a gentle back and a steep front, that split and meet. Dunes carry some of the
    # crescents that the wind makes.
    m = 512
    h = np.random.default_rng(3).poisson(9, (m, m)).astype(np.int64)
    carry(h, 420, 5, 0.6, 0.4, 0.28, 3)
    big = zoom(np.pad(gaussian_filter(h * 0.36, 1.4, mode="wrap"), 8, mode="wrap"), 2, order=3) * 2
    crescents = big[16:16 + n, 16:16 + n]
    for name, across, bend, steep, seed in (("dunes", 9, 0.55, 0.62, 8), ("ripples", 19, 0.36, 0.52, 4)):
        h = trains(n, across, bend, seed) * steep * n / across
        if name == "dunes":
            soft = np.clip(cloud(n, 3, 21) * 0.9 + 0.5, 0, 1)
            h = np.maximum(h * (0.35 + 0.75 * soft), crescents * 0.9 * (1.1 - soft))
        h = gaussian_filter(h, 1.0, mode="wrap")
        light = sunlight(h, *SUN, 160)
        print(name, h.min(), h.max(), np.abs(np.gradient(h)[1]).max(), light.mean(), flush=True)
        write(f"{to}/{name}.webp", h, 1.0, gaussian_filter(light, 0.6, mode="wrap"))
        if look:
            Image.fromarray((np.sqrt(shade(h) * light) * 255).astype(np.uint8)).save(f"{look}/{name}.png")
    h, tone = grains(n, 58, 5)
    h = gaussian_filter(h, 0.7, mode="wrap")
    light = sunlight(h, *SUN, 40)
    print("grains", h.min(), h.max())
    write(f"{to}/grains.webp", h, 3.0, gaussian_filter(light, 0.8, mode="wrap") * (0.72 + 0.28 * tone), 82)
    if look:
        Image.fromarray((np.sqrt(shade(h) * light) * 255).astype(np.uint8)).save(f"{look}/grains.png")
