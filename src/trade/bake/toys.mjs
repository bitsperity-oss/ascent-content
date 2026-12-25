// Everybody and everything on the table, as bodies melted together. Sizes: a grown person is about 2 high, looks along +z and stands at y = 0.
import { ball, bend, both, box, egg, hex, move, ring, sawn, shell, stick, thing, turn, turned, within, without } from "./sdf.mjs";

const { sin, cos, hypot, atan2, abs, floor, PI, max } = Math;
const mixed = (a, b, t) => a.map((v, i) => v + (b[i] - v) * Math.min(1, Math.max(0, t)));
const stripes = (a, b, f) => { const [p, q] = [hex(a), hex(b)]; return (x, y, z) => (f(x, y, z) ? p : q); };
const plain = (v) => floor(v) % 2 === 0;

export const toys = {};
const add = (name, parts, options) => (toys[name] = { thing: thing(parts), options });

// ---------------------------------------------------------------- people

const legs = (cloth, shoe) => [
  [both(stick([0.15, 0.12, 0], [0.14, 0.5, 0], 0.125, 0.15)), cloth],
  [both(egg(0.155, 0.075, 0.05, 0.13, 0.095, 0.19)), shoe, { k: 0.02 }],
  [both(box(0.155, 0.015, 0.05, 0.12, 0.02, 0.18, 0.02)), "#3a2a20", { mat: "raw", k: 0.01 }],
];
const torso = (r0, r1, r2, y0 = 0.36, y1 = 1.13) => turned([[r0 * 0.94, y0], [r0, y0 + 0.08], [r1, y0 + 0.34], [r2, y1 - 0.12], [r2 * 0.62, y1]], 0.05);
const gown = (r0, r1, r2, y1 = 1.13) => turned([[r0, 0], [r0 * 0.98, 0.08], [r1, 0.55], [r2, y1 - 0.13], [r2 * 0.6, y1]], 0.05);
const buttons = (colour, ys, z) => ys.map((y, i) => [ball(0, y, z[i], 0.032), colour, { k: 0.008, mat: "glaze" }]);
const arms = (sleeve, skin, { cuff, wide = 0, y = 0, reach = 0 } = {}) => [
  [both(stick([0.265, -0.03 + y, 0.02], [0.335, -0.27 + y, 0.16], 0.1, 0.095 + wide * 0.5)), sleeve, { k: 0.05 }],
  [both(stick([0.335, -0.27 + y, 0.16], [0.265, -0.33 + y, 0.42 + reach], 0.09 + wide * 0.4, 0.075 + wide)), sleeve, { k: 0.05 }],
  cuff && [both(stick([0.272, -0.327 + y, 0.4 + reach], [0.266, -0.33 + y, 0.425 + reach], 0.092 + wide)), cuff, { k: 0.01 }],
  [both(egg(0.25, -0.33 + y, 0.5 + reach, 0.07, 0.075, 0.085)), skin, { k: 0.02, mat: "skin" }],
];
const face = (skin, { nose = 0.062, ears = true, wide = 1, x = 0.335, y = 0.36 } = {}) => [
  [egg(0, 0.33, 0, x * wide, y, 0.325), skin, { mat: "skin" }],
  [stick([0, -0.06, 0], [0, 0.08, 0], 0.13), skin, { mat: "skin" }],
  [egg(0, 0.285, 0.335, nose * 0.95, nose, nose), mixed(hex(skin), [214, 92, 70], 0.32).reduce((t, v) => t + Math.round(v).toString(16).padStart(2, "0"), "#"), { k: 0.03, mat: "skin" }],
  ears && [both(egg(x * wide * 0.98, 0.31, -0.01, 0.05, 0.075, 0.06)), skin, { k: 0.02, mat: "skin" }],
];
const cut = (part) => [part[0], part[1], { ...part[2], cut: true }];
const person = { low: [-0.75, -0.06, -0.72], high: [0.75, 1.3, 0.75], floor: true, step: 0.031 };
const heads = { low: [-0.72, -0.2, -0.66], high: [0.72, 1.12, 0.66], step: 0.026 };
const armed = { low: [-0.55, -0.62, -0.2], high: [0.55, 0.2, 0.75], step: 0.03 };
const who = (name, body, head, arm) => {
  add(`${name}.body`, body, person);
  add(`${name}.head`, head, heads);
  add(`${name}.arms`, arm, armed);
};

// The potter: clay on the apron, a turquoise dress, a red cloth in her hair.
who("potter", [
  [gown(0.5, 0.37, 0.27), "#1f8a8c"],
  [within(gown(0.52, 0.39, 0.285), box(0, 0.52, 0.42, 0.27, 0.42, 0.3, 0.06)), stripes("#c9774c", "#ead7b2", (x, y) => hypot(x - 0.1, (y - 0.42) * 0.9) < 0.07 || hypot(x + 0.13, y - 0.62) < 0.05 || y < 0.14), { k: 0.012, over: 0.004 }],
  [ring(0, 0.8, 0, 0.315, 0.03), "#ead7b2", { k: 0.015 }],
], [
  ...face("#e3a987"),
  [without(egg(0, 0.4, -0.05, 0.37, 0.37, 0.345), box(0, 0.25, 0.42, 0.6, 0.27, 0.36, 0.1), 0.05), "#5a2d1a"],
  [ball(0, 0.79, -0.12, 0.17), "#5a2d1a", { k: 0.04 }],
  [turn(within(shell(egg(0, 0.42, -0.02, 0.375, 0.37, 0.355), 0.03), box(0, 0.6, 0, 0.6, 0.075, 0.6, 0.02)), "x", -0.22, [0, 0.5, 0]), "#d8472f", { k: 0.012 }],
  [both(stick([0.04, 0.8, 0.16], [0.17, 0.92, 0.17], 0.03, 0.055)), "#d8472f", { k: 0.03 }],
], arms("#ead7b2", "#e3a987", { cuff: "#1f8a8c" }));

// Tomás: round, a red shirt, an apron and a cap as high as his bread.
who("baker", [
  ...legs("#4a4754", "#3a2a24"),
  [turned([[0.36, 0.34], [0.5, 0.48], [0.52, 0.68], [0.4, 0.94], [0.2, 1.13]], 0.08), "#b8402a"],
  [within(turned([[0.4, 0.2], [0.53, 0.46], [0.545, 0.68], [0.425, 0.94], [0.2, 1.14]], 0.06), box(0, 0.5, 0.5, 0.33, 0.44, 0.4, 0.08)), "#f4ead4", { k: 0.01, over: 0.005 }],
  [ring(0, 0.72, 0, 0.535, 0.022), "#f4ead4", { k: 0.012 }],
], [
  ...face("#cf8d66", { nose: 0.08, wide: 1.06 }),
  [without(egg(0, 0.36, -0.06, 0.375, 0.34, 0.33), box(0, 0.2, 0.36, 0.6, 0.36, 0.36, 0.08), 0.04), "#2c1a14"],
  [both(bend([[0.02, 0.215, 0.345], [0.13, 0.18, 0.33], [0.24, 0.24, 0.27]], 0.055, 0.022)), "#2c1a14", { k: 0.015 }],
  [turned([[0.33, 0.56], [0.33, 0.76]], 0.03), "#fbf3e2", { k: 0.02 }],
  [(x, y, z) => { const a = atan2(z, x); return egg(0.03, 0.88, -0.03, 0.42 + 0.022 * cos(a * 9), 0.19, 0.4 + 0.022 * cos(a * 9))(x, y, z); }, "#fbf3e2", { k: 0.05 }],
], arms("#b8402a", "#cf8d66", { cuff: "#f4ead4", wide: 0.015 }));

// The fisherman: yellow oilskin, a sou'wester, a white beard.
who("fisher", [
  ...legs("#24344f", "#22303f"),
  [turned([[0.44, 0.26], [0.45, 0.34], [0.36, 0.72], [0.29, 1.0], [0.18, 1.13]], 0.05), "#f0b321"],
  [without(shell(turned([[0.44, 0.26], [0.45, 0.34], [0.36, 0.72], [0.29, 1.0], [0.18, 1.13]], 0.05), 0.012), box(0.3, 0.6, 0, 0.29, 0.8, 0.8, 0.0)), "#d3921a", { k: 0.01 }],
  ...buttons("#24344f", [0.86, 0.68, 0.5], [0.335, 0.385, 0.43]),
], [
  ...face("#dd9c80", { nose: 0.085 }),
  [without(egg(0, 0.13, 0.1, 0.3, 0.31, 0.27), box(0, 0.45, 0.4, 0.5, 0.2, 0.5, 0.05), 0.05), (x, y, z) => (sin(atan2(x, z + 0.1) * 26 + y * 5) > 0.75 ? hex("#cfc8bd") : hex("#f7f1e6")), { k: 0.03 }],
  [both(egg(0.1, 0.225, 0.325, 0.12, 0.045, 0.05)), "#f7f1e6", { k: 0.02 }],
  [turn(turned([[0.5, 0.5], [0.52, 0.53], [0.37, 0.58], [0.34, 0.74], [0.2, 0.88], [0.02, 0.91]], 0.028), "x", -0.14, [0, 0.55, 0]), "#f0b321", { k: 0.02 }],
  [turn(ring(0, 0.585, 0, 0.365, 0.028), "x", -0.14, [0, 0.55, 0]), "#24344f", { k: 0.008 }],
], arms("#f0b321", "#dd9c80", { cuff: "#d3921a", wide: 0.012 }));

// Nora: an ochre jacket, red hair, a pencil behind her ear, a roll with a drawing on her back.
who("nora", [
  ...legs("#26395c", "#4d2f20"),
  [torso(0.35, 0.335, 0.28), "#d08a22"],
  [turned([[0.355, 0.4], [0.36, 0.52]], 0.03), "#8f5512", { k: 0.01 }],
  [both(box(0.17, 0.66, 0.31, 0.075, 0.07, 0.04, 0.025)), "#b87616", { k: 0.012 }],
  [ring(0, 1.08, 0, 0.17, 0.055), "#e9d9b4", { k: 0.02 }],
  [stick([-0.36, 0.5, -0.33], [0.3, 1.2, -0.3], 0.085), stripes("#f3ead2", "#d9c79c", (x, y) => abs(y + x * 0.9 - 1.18) > 0.06), { k: 0.012 }],
], [
  ...face("#e3a585"),
  [without((x, y, z) => egg(0, 0.4, -0.05, 0.4, 0.39, 0.375)(x, y, z) + 0.012 * sin(atan2(x, z) * 11 + y * 7), box(0, 0.22, 0.42, 0.6, 0.3, 0.36, 0.1), 0.06), "#a4401d"],
  [turn(egg(0.1, 0.63, 0.24, 0.26, 0.11, 0.14), "z", -0.3, [0.1, 0.6, 0]), "#b54c22", { k: 0.05 }],
  [stick([0.36, 0.36, -0.26], [0.37, 0.47, 0.3], 0.03), "#f2c230", { k: 0.004 }],
  [stick([0.37, 0.47, 0.3], [0.372, 0.485, 0.38], 0.028, 0.006), "#e8c99a", { k: 0.004, mat: "raw" }],
], arms("#d08a22", "#e3a585", { cuff: "#8f5512" }));

// Amara: a crimson dress, a golden wrap, rings in her ears.
who("amara", [
  [gown(0.5, 0.33, 0.265, 1.16), stripes("#f0b13c", "#c4304a", (x, y) => (y > 0.1 && y < 0.17) || (y > 0.22 && y < 0.25))],
  [ring(0, 0.74, 0, 0.315, 0.035), "#f0b13c", { k: 0.012 }],
  [ring(0, 1.1, 0, 0.16, 0.035), "#f0b13c", { k: 0.01, mat: "metal" }],
], [
  ...face("#7a452c", { nose: 0.06 }),
  [(x, y, z) => egg(0, 0.62, -0.06, 0.38, 0.27, 0.37)(x, y, z) + 0.014 * sin((y * 1.2 + x * 0.6 + z * 0.35) * 34), (x, y, z) => (sin((y * 1.2 + x * 0.6 + z * 0.35) * 34) > 0.1 ? hex("#eea42a") : hex("#c9581f")), { k: 0.02 }],
  [egg(0.02, 0.88, -0.1, 0.24, 0.17, 0.23), "#eea42a", { k: 0.04 }],
  [both(turn(ring(0, 0, 0, 0.07, 0.018), "x", PI / 2)), "#f0b13c", { k: 0 }],
  [both(turn(move(ring(0, 0, 0, 0.065, 0.02), 0.36, 0, -0.17), "x", PI / 2)), "#f0b13c", { k: 0.004, mat: "metal" }],
], arms("#c4304a", "#7a452c", { cuff: "#f0b13c", wide: 0.03 }));

// The bootmaker: bald, round glasses, a green waistcoat, a leather apron.
who("cobbler", [
  ...legs("#57402f", "#2c201b"),
  [torso(0.37, 0.355, 0.285), "#efe2c4"],
  [without(torso(0.385, 0.37, 0.3, 0.38, 1.1), box(0, 1.05, 0.4, 0.1, 0.35, 0.3, 0.05)), "#2f6b3c", { k: 0.01 }],
  [within(torso(0.4, 0.385, 0.315, 0.2, 1.1), box(0, 0.45, 0.42, 0.25, 0.27, 0.3, 0.05)), "#8a5230", { k: 0.01, over: 0.004 }],
  [both(egg(0.07, 1.06, 0.225, 0.075, 0.05, 0.04)), "#c43c2c", { k: 0.008 }],
], [
  ...face("#d79a74", { nose: 0.075, y: 0.375 }),
  [both(egg(0.325, 0.36, -0.08, 0.085, 0.14, 0.17)), "#8d8378", { k: 0.02 }],
  [both(bend([[0.02, 0.21, 0.335], [0.15, 0.2, 0.31]], 0.04, 0.02)), "#8d8378", { k: 0.015 }],
  [both(turn(move(ring(0, 0, 0, 0.088, 0.014), 0.13, 0.33, 0.385), "x", 0)), "#3c2b20", { k: 0 }],
], arms("#efe2c4", "#d79a74", { cuff: "#2f6b3c", wide: 0.012 }));

// The beekeeper: striped like her bees, a straw hat as wide as a hive.
who("beekeeper", [
  [gown(0.48, 0.38, 0.27), (x, y) => (plain(y * 6.3 + 0.2) && y < 0.92 ? hex("#33291f") : hex("#f3c33c"))],
  [ring(0, 1.07, 0, 0.17, 0.05), "#fbf1da", { k: 0.02 }],
], [
  ...face("#f0c4a2", { ears: false }),
  [without(egg(0, 0.32, -0.06, 0.375, 0.39, 0.34), box(0, 0.2, 0.42, 0.6, 0.36, 0.36, 0.1), 0.05), "#c98a34"],
  [both(egg(0.31, 0.02, 0.06, 0.09, 0.2, 0.09)), "#c98a34", { k: 0.05 }],
  [turn((x, y, z) => turned([[0.66, 0.545], [0.67, 0.57], [0.36, 0.6], [0.33, 0.76], [0.2, 0.87], [0.02, 0.89]], 0.025)(x, y, z) + 0.004 * sin(hypot(x, z) * 90), "x", 0.08, [0, 0.55, 0]), "#e9c778", { k: 0.02, mat: "cloth" }],
  [turn(ring(0, 0.615, 0, 0.352, 0.035), "x", 0.08, [0, 0.55, 0]), "#d8472f", { k: 0.008 }],
], arms("#fbf1da", "#f0c4a2", { cuff: "#33291f", wide: 0.02 }));

// Ida: small, bent, a white bun, a shawl of lilac wool.
who("ida", [
  [gown(0.44, 0.35, 0.26, 1.05), "#4b3860"],
  [turn(turned([[0.44, 0.62], [0.455, 0.67], [0.33, 0.9], [0.17, 1.07]], 0.04), "x", 0.1, [0, 0.8, 0]), (x, y, z) => (plain(atan2(x, z) * 5) === plain(y * 9) ? hex("#b571a0") : hex("#a05a90")), { k: 0.02, mat: "cloth" }],
  [both(stick([0.03, 0.84, 0.36], [0.09, 0.62, 0.42], 0.045, 0.03)), "#c98bb8", { k: 0.02, mat: "cloth" }],
], [
  ...face("#e8b596", { nose: 0.07 }),
  [without(egg(0, 0.38, -0.05, 0.37, 0.37, 0.355), box(0, 0.24, 0.42, 0.6, 0.29, 0.36, 0.1), 0.06), (x, y) => (sin(x * 60) > 0.7 ? hex("#d9d2c8") : hex("#f4eee6"))],
  [ball(0, 0.79, -0.15, 0.15), "#f4eee6", { k: 0.03 }],
  [stick([-0.24, 0.86, -0.12], [0.24, 0.74, -0.16], 0.018), "#94602f", { k: 0, mat: "raw" }],
  [both(turn(move(ring(0, 0, 0, 0.09, 0.013), 0.13, 0.33, 0.38), "x", 0)), "#b98f3e", { k: 0 }],
], arms("#4b3860", "#e8b596", { cuff: "#b571a0", y: -0.06 }));

// The farmer with the hen: two plaits, a red cloth with white dots.
const dots = (x, y, z) => { const a = atan2(x, z) * 3.2, b = y * 9; return hypot(((a % 1) + 1) % 1 - 0.5, (((b + floor(a) * 0.5) % 1) + 1) % 1 - 0.5) < 0.2; };
who("farmer", [
  [gown(0.49, 0.36, 0.265), "#5f8f3a"],
  [within(gown(0.505, 0.375, 0.275), box(0, 0.42, 0.42, 0.26, 0.36, 0.3, 0.06)), "#fbf4e4", { k: 0.01, over: 0.004 }],
  [ring(0, 0.78, 0, 0.315, 0.028), "#fbf4e4", { k: 0.012 }],
], [
  ...face("#eab493", { ears: false }),
  [without(egg(0, 0.4, -0.05, 0.385, 0.385, 0.365), box(0, 0.22, 0.42, 0.6, 0.31, 0.36, 0.1), 0.05), stripes("#fff6e6", "#d2382c", dots)],
  [both((x, y, z) => egg(0.35, -0.02, 0.07, 0.075, 0.25, 0.08)(x, y, z) + 0.018 * sin(y * 34)), "#a65f24", { k: 0.02 }],
  [both(ball(0.35, -0.24, 0.08, 0.055)), "#d2382c", { k: 0.01 }],
], arms("#fbf4e4", "#eab493", { cuff: "#5f8f3a", wide: 0.02 }));

// The child: a striped jersey, blue shorts, a red cap, and a head too big for it, as children have.
const kid = (f, s = 0.74) => (x, y, z) => f(x / s, y / s, z / s) * s;
who("child", [
  ...legs("#e8b08c", "#c43c2c").map(([f, c, o]) => [kid(f), c, o]),
  [kid(turned([[0.36, 0.3], [0.37, 0.42], [0.34, 0.66]], 0.05)), "#2d5f95", { k: 0.02 }],
  [kid(turned([[0.35, 0.58], [0.355, 0.66], [0.28, 1.0], [0.17, 1.13]], 0.05)), (x, y) => (plain(y * 13) ? hex("#2f6fae") : hex("#fbf4e4")), { k: 0.01 }],
], [
  ...face("#eebb98", { nose: 0.05, x: 0.325, y: 0.335 }).map(([f, c, o]) => [f, c, o]),
  [without(egg(0, 0.39, -0.05, 0.36, 0.34, 0.345), box(0, 0.2, 0.42, 0.6, 0.32, 0.36, 0.1), 0.05), "#c98d3f"],
  [turn(turned([[0.37, 0.5], [0.375, 0.55], [0.3, 0.7], [0.02, 0.76]], 0.03), "x", -0.12, [0, 0.5, 0]), "#d8412c", { k: 0.015 }],
  [egg(0, 0.53, 0.34, 0.25, 0.028, 0.2), "#b8301f", { k: 0.02 }],
  [ball(0, 0.79, 0.03, 0.05), "#fbf4e4", { k: 0.01 }],
], arms("#2f6fae", "#eebb98", { cuff: "#fbf4e4" }).map(([f, c, o]) => [kid(f, 0.8), c, o]));

// ---------------------------------------------------------------- things, held in the middle

const small = (s, options = {}) => ({ low: [-s, -s, -s], high: [s, s, s], step: 0.02, knife: 0.09, ...options });

add("jug", [
  [turned([[0.15, -0.31], [0.2, -0.27], [0.265, -0.08], [0.23, 0.1], [0.125, 0.2], [0.13, 0.27], [0.165, 0.34]], 0.018), (x, y, z) => {
    const a = atan2(x, z);
    if (y > 0.31 || y < -0.27) return hex("#c98d5c");
    if (abs(y + 0.07 + 0.035 * sin(a * 7)) < 0.02) return hex("#f7efda");
    return abs(y - 0.13) < 0.013 ? hex("#f7efda") : hex("#1d5fa8");
  }, { mat: "glaze" }],
  [turned([[0.06, 0.12], [0.1, 0.24], [0.125, 0.4]], 0.01), "#123a63", { cut: true, k: 0.01, mat: "glaze" }],
  [bend([[0.12, 0.25, 0], [0.3, 0.25, 0], [0.34, 0.08, 0], [0.24, -0.08, 0]], 0.034), "#1d5fa8", { mat: "glaze", k: 0.02 }],
  [egg(-0.15, 0.32, 0, 0.07, 0.035, 0.05), "#c98d5c", { mat: "glaze", k: 0.04 }],
], small(0.42, { step: 0.016 }));

add("loaf", [
  [(x, y, z) => max(egg(0, -0.04, 0, 0.42, 0.25, 0.24)(x, y, z), -0.15 - y), (x, y, z) => mixed(hex("#8a4614"), hex("#d08a3c"), (0.18 - y) * 1.9 + 0.25 * sin(x * 23 + z * 17) ** 2)],
  ...[-0.18, 0, 0.18].map((x) => [turn(egg(x, 0.2, 0, 0.045, 0.06, 0.2), "y", 0.45, [x, 0, 0]), "#f3d49a", { cut: true, k: 0.05, over: 0.012, mat: "cloth" }]),
], small(0.46));

add("fish", [
  [egg(0.03, 0, 0, 0.34, 0.165, 0.1), (x, y) => (y < -0.05 ? hex("#eef0e6") : sin(x * 38 + sin(y * 20)) > 0.45 && x < 0.18 ? hex("#1d4f73") : hex("#4a9bb8")), { mat: "glaze" }],
  [sawn([[-0.27, 0], [-0.44, 0.17], [-0.4, 0], [-0.44, -0.17]], 0, 0.028, 0.012), "#e2703a", { k: 0.05, mat: "glaze" }],
  [sawn([[0.12, 0.13], [-0.03, 0.27], [-0.14, 0.13]], 0, 0.022, 0.01), "#e2703a", { k: 0.03, mat: "glaze" }],
  [sawn([[0.06, -0.12], [-0.05, -0.24], [-0.08, -0.12]], 0, 0.022, 0.01), "#e2703a", { k: 0.03, mat: "glaze" }],
  [(x, y, z) => ball(0.23, 0.045, 0.078, 0.036)(x, y, abs(z)), "#fdf8ec", { k: 0, mat: "glaze" }],
  [(x, y, z) => ball(0.236, 0.045, 0.1, 0.022)(x, y, abs(z)), "#12161c", { k: 0, mat: "glaze" }],
  [(x, y, z) => turn(ring(0, 0, 0, 0.12, 0.01), "x", PI / 2)(x - 0.05, y, abs(z) > 0.05 ? 0 : 1), "#1d4f73", { k: 0 }],
], small(0.48, { step: 0.018, low: [-0.5, -0.3, -0.16], high: [0.42, 0.32, 0.16] }));

add("stool", [
  [turned([[0.29, 0.14], [0.3, 0.2], [0.29, 0.24]], 0.025), (x, y, z) => (sin(hypot(x - 0.05, z) * 70) > 0.3 ? hex("#c98947") : hex("#dda463")), { mat: "raw" }],
  [turned([[0.24, 0.225], [0.26, 0.28]], 0.02), "#c98947", { cut: true, k: 0.03, mat: "raw" }],
  ...[0, 1, 2].map((i) => { const a = i * 2.094 + 0.5; return [stick([cos(a) * 0.17, 0.16, sin(a) * 0.17], [cos(a) * 0.28, -0.3, sin(a) * 0.28], 0.042, 0.03), "#b5753a", { mat: "raw", k: 0.03 }]; }),
  ...[0, 1, 2].map((i) => { const [a, b] = [i * 2.094 + 0.5, (i + 1) * 2.094 + 0.5]; return [stick([cos(a) * 0.23, -0.1, sin(a) * 0.23], [cos(b) * 0.23, -0.1, sin(b) * 0.23], 0.022), "#b5753a", { mat: "raw", k: 0.015 }]; }),
], small(0.4));

const oneBoot = (x) => [
  [stick([x, 0.24, -0.08], [x, -0.12, -0.08], 0.115, 0.1), "#8f3a1e", { k: 0.03 }],
  [egg(x, -0.17, 0.05, 0.105, 0.1, 0.2), "#8f3a1e", { k: 0.07 }],
  [box(x, -0.27, 0.04, 0.1, 0.025, 0.2, 0.024), "#2a1b16", { k: 0.008 }],
  [box(x, -0.28, -0.12, 0.085, 0.045, 0.06, 0.02), "#2a1b16", { k: 0.008 }],
  [turned([[0.125, 0.2], [0.13, 0.3]], 0.02, [x, -0.08]), "#e0a45c", { k: 0.01 }],
  [turned([[0.075, 0.12], [0.085, 0.4]], 0.01, [x, -0.08]), "#2a1b16", { k: 0.01, cut: true }],
  ...[0.12, 0.03, -0.06].map((y) => [stick([x - 0.045, y, 0.035 + (0.12 - y) * 0.35], [x + 0.045, y + 0.02, 0.035 + (0.12 - y) * 0.35], 0.014), "#f3d49a", { k: 0.002 }]),
];
add("boots", [...oneBoot(-0.135), ...oneBoot(0.135)], small(0.36, { low: [-0.3, -0.36, -0.26], high: [0.3, 0.36, 0.32], step: 0.018 }));

add("honey", [
  [turned([[0.17, -0.27], [0.22, -0.23], [0.24, -0.02], [0.21, 0.12], [0.17, 0.17]], 0.03), "#f0a01c", { mat: "light" }],
  [turned([[0.225, 0.15], [0.22, 0.2], [0.17, 0.28], [0.02, 0.3]], 0.025), (x, y, z) => (plain(x * 14) !== plain(z * 14) ? hex("#fbf4e4") : hex("#d8472f")), { k: 0.01, mat: "cloth" }],
  [ring(0, 0.155, 0, 0.205, 0.02), "#a97b42", { k: 0.004, mat: "cloth" }],
  [within(turned([[0.18, -0.3], [0.232, -0.23], [0.252, -0.02], [0.222, 0.12]], 0.03), box(0, -0.07, 0.3, 0.12, 0.085, 0.16, 0.02)), (x, y) => (hypot(x, y + 0.07) < 0.045 || (abs(y + 0.07) < 0.012 && abs(x) < 0.07) ? hex("#d08a22") : hex("#fbf4e4")), { k: 0.002, over: 0.004, mat: "cloth" }],
], small(0.36, { step: 0.017 }));

add("lamp", [
  [turned([[0.19, -0.31], [0.2, -0.24]], 0.02), "#a8452c", { mat: "metal" }],
  [turned([[0.15, -0.22], [0.165, -0.05], [0.13, 0.1]], 0.02), "#ffd27a", { mat: "light", k: 0.005 }],
  ...[0, 1, 2, 3].map((i) => { const a = (i * PI) / 2 + PI / 4; return [stick([cos(a) * 0.18, -0.26, sin(a) * 0.18], [cos(a) * 0.15, 0.12, sin(a) * 0.15], 0.018), "#a8452c", { mat: "metal", k: 0.006 }]; }),
  [turned([[0.2, 0.1], [0.2, 0.13], [0.1, 0.22], [0.05, 0.27]], 0.02), "#a8452c", { mat: "metal", k: 0.008 }],
  [(x, y, z) => hypot(hypot(x, y - 0.33) - 0.1, z) - 0.018, "#d9a441", { mat: "metal", k: 0.006 }],
], small(0.46, { step: 0.017 }));

add("fiddle", [
  [(x, y, z) => {
    const outline = Math.min(hypot(x, y + 0.17) - 0.165, hypot(x, y - 0.05) - 0.13, max(abs(x) - 0.095, abs(y + 0.06) - 0.12));
    const q = abs(z) - 0.05, p = outline + 0.02;
    return hypot(max(p, 0), max(q, 0)) + Math.min(max(p, q), 0) - 0.02;
  }, (x, y) => (Math.min(hypot(x, y + 0.17) - 0.165, hypot(x, y - 0.05) - 0.13, max(abs(x) - 0.095, abs(y + 0.06) - 0.12)) > -0.018 ? hex("#6d2c10") : sin(x * 90) > 0.5 ? hex("#b9571f") : hex("#c96526")), { mat: "glaze" }],
  [both(bend([[0.075, 0.0, 0.07], [0.06, -0.06, 0.07], [0.08, -0.12, 0.07]], 0.013)), "#1c0f0a", { k: 0.004 }],
  [box(0, 0.2, 0.062, 0.028, 0.23, 0.02, 0.012), "#1c1310", { k: 0.004 }],
  [stick([0, 0.4, 0.05], [0, 0.47, 0.02], 0.035, 0.04), "#6d2c10", { k: 0.02, mat: "glaze" }],
  [both(stick([0.0, 0.41, 0.04], [0.075, 0.42, 0.04], 0.016)), "#1c1310", { k: 0.004 }],
  [box(0, -0.075, 0.085, 0.055, 0.012, 0.025, 0.006), "#efd9a6", { k: 0.003, mat: "raw" }],
  ...[-0.015, 0.015].map((x) => [stick([x, -0.27, 0.075], [x, 0.4, 0.088], 0.0055), "#fff4d8", { k: 0, mat: "metal" }]),
], small(0.5, { step: 0.0165, low: [-0.22, -0.38, -0.12], high: [0.22, 0.54, 0.16] }));

add("hen", [
  [egg(0, -0.05, 0, 0.27, 0.2, 0.19), (x, y, z) => (abs(z) > 0.12 && sin(x * 40 + y * 22) > 0.3 ? hex("#e9d9bd") : hex("#fbf6ea")), { k: 0.03 }],
  [stick([0.15, 0.02, 0], [0.22, 0.2, 0], 0.13, 0.095), "#fbf6ea", { k: 0.1 }],
  [stick([-0.18, 0.02, 0], [-0.32, 0.2, 0], 0.12, 0.035), (x, y) => (sin((x - y) * 45) > 0 ? hex("#2f3a34") : hex("#fbf6ea")), { k: 0.08 }],
  [stick([-0.16, 0.05, 0], [-0.25, 0.27, 0], 0.09, 0.03), "#2f3a34", { k: 0.04 }],
  ...[[0.17, 0.32, 0.035], [0.22, 0.335, 0.042], [0.27, 0.31, 0.034]].map(([x, y, r]) => [ball(x, y, 0, r), "#d62f22", { k: 0.015 }]),
  [egg(0.3, 0.13, 0, 0.028, 0.05, 0.028), "#d62f22", { k: 0.008 }],
  [stick([0.29, 0.205, 0], [0.38, 0.185, 0], 0.036, 0.006), "#f0a01c", { k: 0.006 }],
  [(x, y, z) => ball(0.255, 0.235, 0.082, 0.02)(x, y, abs(z)), "#15110f", { k: 0, mat: "glaze" }],
  [(x, y, z) => egg(-0.03, -0.03, 0.17, 0.17, 0.11, 0.045)(x, y, abs(z)), "#efe3c9", { k: 0.02 }],
  [(x, y, z) => stick([0.02, -0.2, 0.07], [0.03, -0.32, 0.08], 0.018)(x, y, abs(z)), "#f0a01c", { k: 0.004 }],
  [(x, y, z) => stick([0.02, -0.325, 0.08], [0.11, -0.33, 0.1], 0.016)(x, y, abs(z)), "#f0a01c", { k: 0.004 }],
], small(0.44, { low: [-0.42, -0.38, -0.27], high: [0.42, 0.42, 0.27], step: 0.018 }));

// A sea snail's house, turned by nobody. Its small cousins are still money in New Britain.
const snail = (() => {
  const beads = [];
  const turns = 5.2, count = 78;
  for (let i = 0; i <= count; i++) {
    const t = i / count, a = t * turns * PI * 2 + 2.6, r = 0.021 * Math.exp(t * 2.06);
    const y = 0.335 - 0.05 * (Math.exp(t * 2.32) - 1);
    beads.push([cos(a) * r * 1.02, y, sin(a) * r * 1.02, r * 1.0, t]);
  }
  const f = (x, y, z) => { let d = 9; for (const [p, q, s, r] of beads) { const e = hypot(x - p, (y - q) * 0.92, z - s) - r; if (e < d + 0.05) d = Math.min(d, e); } return d; };
  const along = (x, y, z) => { let d = 9, t = 0; for (const [p, q, s, r, k] of beads) { const e = hypot(x - p, y - q, z - s) - r; if (e < d) [d, t] = [e, k]; } return t; };
  return { f, along, last: beads.at(-1) };
})();
{
  const [lx, ly, lz, lr] = snail.last, out = Math.atan2(lz, lx);
  const mouth = [lx + cos(out + 0.75) * lr * 0.62, ly - 0.02, lz + sin(out + 0.75) * lr * 0.62];
  const spun = (g) => turn(g, "y", out + 0.75 - PI / 2 - 0.25);
  add("shell", [
    [spun((x, y, z) => snail.f(x, y, z) + 0.0045 * sin(atan2(x, z) * 34) * Math.min(1, hypot(x, z) * 6 - 0.3)), (x0, y, z0) => {
      const a = -(out + 0.75 - PI / 2 - 0.25), x = x0 * cos(a) + z0 * sin(a), z = -x0 * sin(a) + z0 * cos(a);
      const t = snail.along(x, y, z), band = sin(atan2(x, z) * 7 + t * 9), low = ((t * 5.2) % 1);
      const cream = mixed(hex("#fff3df"), hex("#f3b48c"), 0.15 + 0.5 * sin(y * 38) ** 2 * (1 - t));
      void low;
      return band > 0.42 ? mixed(cream, hex("#b4552c"), (band - 0.42) * 2.6) : cream;
    }, { mat: "pearl" }],
    [spun(egg(...mouth, lr * 0.62, lr * 0.92, lr * 0.62)), "#e8745a", { cut: true, k: 0.03, mat: "pearl", over: 0.004 }],
  ], small(0.36, { step: 0.0125, low: [-0.32, -0.38, -0.32], high: [0.32, 0.4, 0.32] }));
}

// What other squares find, each by itself.
add("salt", [[(x, y, z) => box(0, 0, 0, 0.21, 0.15, 0.15, 0.03)(x, y, z) + 0.008 * sin(x * 31) * sin(y * 37 + 1) * sin(z * 33), (x, y, z) => mixed(hex("#fffdf8"), hex("#e7dcd6"), sin(x * 19 + y * 13 + z * 23) * 0.6), { mat: "pearl" }]], small(0.28, { step: 0.03 }));
add("silver", [[turned([[0.2, -0.045], [0.22, 0], [0.2, 0.045]], 0.02), "#dfe4e8", { mat: "metal" }], [turned([[0.03, -0.2], [0.03, 0.2]], 0.005), "#6b6f75", { cut: true, k: 0.02, mat: "metal" }]], small(0.27, { step: 0.03 }));
add("bean", [[egg(0, 0, 0, 0.1, 0.2, 0.09), "#6a341b", { mat: "glaze" }]], small(0.25, { step: 0.035 }));

// ---------------------------------------------------------------- the square

const roof = (w, d, y0, h, over = 0.16) => sawn([[-w - over, y0], [0, y0 + h], [w + over, y0], [w + over - 0.02, y0 - 0.09], [0, y0 + h - 0.14], [-w - over + 0.02, y0 - 0.09]], 0, d + over, 0.015);
function house({ w, d, h, top, wall, tiles, door, frame = "#fbf4e4", windows, chimney = 0.4 }) {
  const gable = sawn([[-w, 0], [-w, h], [0, h + top - 0.09], [w, h], [w, 0]], 0, d, 0.02);
  const rows = (x, y, z) => { const s = hypot(x, 0) * top / (w + 0.16) + y; return 0.012 * (((x * 5.5) % 1 + 1) % 1) + 0.008 * sin(z * 24 + floor(abs(x) * 5.5) * 1.6) + s * 0; };
  return [
    [gable, wall],
    [(x, y, z) => roof(w, d, h, top)(x, y, z) + rows(abs(x), y, z) - 0.014, (x, y, z) => { const n = sin(floor(abs(x) * 5.5) * 12.7 + floor(z * 4 + 50) * 7.9); return mixed(hex(tiles), n > 0 ? [255, 214, 160] : [60, 20, 20], abs(n) * 0.16); }, { k: 0.004 }],
    [box(w * 0.52, h + top * 0.72, -d * 0.35, 0.1, chimney, 0.1, 0.02), "#b86a4c", { k: 0.005 }],
    [box(w * 0.52, h + top * 0.72 + chimney, -d * 0.35, 0.13, 0.035, 0.13, 0.015), "#7d4434", { k: 0.005 }],
    ...windows.flatMap(([x, y, a = 0.13, b = 0.17]) => [
      [box(x, y, d + 0.01, a + 0.045, b + 0.045, 0.03, 0.012), frame, { k: 0.003 }],
      [box(x, y, d + 0.05, a, b, 0.045, 0.008), "#2f4a5c", { k: 0.002, cut: true, mat: "glaze", over: 0.004 }],
      [box(x, y, d + 0.02, 0.014, b, 0.014, 0.004), frame, { k: 0 }],
      [box(x, y, d + 0.02, a, 0.014, 0.014, 0.004), frame, { k: 0 }],
      [box(x - a - 0.12, y, d + 0.02, 0.06, b + 0.03, 0.02, 0.01), door, { k: 0.002 }],
      [box(x + a + 0.12, y, d + 0.02, 0.06, b + 0.03, 0.02, 0.01), door, { k: 0.002 }],
      [box(x, y - b - 0.09, d + 0.05, a + 0.05, 0.045, 0.05, 0.02), "#8a5230", { k: 0.004 }],
      ...[-0.09, 0, 0.09].map((q, i) => [ball(x + q, y - b - 0.03, d + 0.07, 0.05), ["#e2503a", "#f3c33c", "#e8799a"][i], { k: 0.01 }]),
    ]),
    [box(-w * 0.42, 0.33, d + 0.005, 0.2, 0.36, 0.03, 0.015), frame, { k: 0.003 }],
    [box(-w * 0.42, 0.31, d + 0.02, 0.155, 0.32, 0.03, 0.012), door, { k: 0.002 }],
    [ball(-w * 0.42 + 0.1, 0.32, d + 0.055, 0.022), "#e9b84a", { k: 0.002, mat: "metal" }],
    [box(-w * 0.42, 0.02, d + 0.1, 0.24, 0.035, 0.1, 0.015), "#b9a58a", { k: 0.004, mat: "raw" }],
  ];
}
const built = (w, h, d) => ({ low: [-w - 0.3, -0.05, -d - 0.3], high: [w + 0.3, h, d + 0.3], step: 0.062, carve: 0.12, knife: 0.2, floor: true });
add("house1", house({ w: 0.95, d: 0.8, h: 1.55, top: 1.0, wall: "#f0c987", tiles: "#c4553a", door: "#2f6f8a", windows: [[0.42, 0.62], [0.42, 1.28], [-0.4, 1.28], [0, 2.0, 0.09, 0.11]] }), built(0.95, 3.1, 0.8));
add("house2", house({ w: 0.8, d: 0.75, h: 2.05, top: 0.95, wall: "#e58f77", tiles: "#8a4a3a", door: "#3b6b46", windows: [[0.34, 0.62], [0.34, 1.35], [-0.36, 1.35], [0, 2.2, 0.1, 0.12]] }), built(0.8, 3.5, 0.75));
add("house3", house({ w: 1.15, d: 0.75, h: 1.25, top: 0.85, wall: "#8fb9b2", tiles: "#d0713f", door: "#a03c2c", windows: [[0.3, 0.62], [0.82, 0.62, 0.11], [0, 1.45, 0.11, 0.12]] }), built(1.15, 2.7, 0.75));
add("house4", house({ w: 0.75, d: 0.7, h: 1.75, top: 1.05, wall: "#f6ead0", tiles: "#5d7f93", door: "#c4503a", windows: [[0.32, 0.62], [0.32, 1.3], [-0.34, 1.3], [0, 2.0, 0.09, 0.11]] }), built(0.75, 3.3, 0.7));
add("tower", [
  [box(0, 1.6, 0, 0.55, 1.6, 0.55, 0.03), "#efdcb6"],
  ...[0.02, 1.4, 2.5].map((y) => [box(0, y, 0, 0.61, 0.06, 0.61, 0.02), "#c98d5c", { k: 0.004 }]),
  [(x, y, z) => { const t = (y - 3.15) / 1.35; return max(max(abs(x), abs(z)) - 0.72 * (1 - t), 3.1 - y) * 0.85; }, (x, y) => (plain(y * 7) ? hex("#2f7f78") : hex("#256a66")), { k: 0.006 }],
  [ball(0, 4.5, 0, 0.09), "#f0b13c", { mat: "metal", k: 0.02 }],
  [(x, y, z) => hypot(hypot(x, y - 2.05) - 0.36, z - 0.56) - 0.045, "#b0402e", { k: 0.004 }],
  [(x, y, z) => max(hypot(x, y - 2.05) - 0.34, abs(z - 0.55) - 0.025), "#fbf4e4", { k: 0.002 }],
  [stick([0, 2.05, 0.59], [0, 2.3, 0.59], 0.022), "#2c201b", { k: 0 }],
  [stick([0, 2.05, 0.59], [0.15, 1.97, 0.59], 0.026), "#2c201b", { k: 0 }],
  [(x, y, z) => Math.min(box(0, 2.75, 0.6, 0.17, 0.15, 0.2, 0.02)(x, y, z), ...[0].map(() => max(hypot(x, y - 2.86) - 0.17, abs(z - 0.6) - 0.2))), "#3a2a2a", { cut: true, k: 0.01 }],
  [ball(0, 2.76, 0.47, 0.13), "#d9a441", { mat: "metal", k: 0 }],
  [box(0, 0.42, 0.55, 0.24, 0.44, 0.04, 0.02), "#a03c2c", { k: 0.004 }],
], { low: [-0.85, -0.05, -0.85], high: [0.85, 4.7, 0.9], step: 0.055, carve: 0.12, knife: 0.2, floor: true });

const awning = (a, b) => [
  ...[[-0.85, 0.35], [0.85, 0.35], [-0.85, -0.4], [0.85, -0.4]].map(([x, z]) => [stick([x, 0, z], [x, z > 0 ? 1.62 : 1.95, z], 0.045), "#b5753a", { mat: "raw" }]),
  [box(0, 0.62, 0.2, 0.92, 0.045, 0.3, 0.02), "#c98947", { mat: "raw", k: 0.004 }],
  [box(0, 0.33, 0.42, 0.88, 0.27, 0.035, 0.015), "#dda463", { mat: "raw", k: 0.004 }],
  [(x, y, z) => { const t = (z + 0.55) / 1.3; const line = 2.06 - 0.5 * t - 0.06 * sin(max(0, Math.min(1, t)) * PI); const wave = 0.02 * cos(x * 21); return max(abs(y - line - wave) - 0.05, abs(x) - 1.02, abs(z - 0.1) - 0.66) * 0.8; }, (x) => (plain(x * 4.7 + 100.5) ? hex(a) : hex(b)), { mat: "cloth", k: 0 }],
  [(x, y, z) => { const drop = 0.16 + 0.05 * abs(cos((x * 4.7 + 0.5) * PI)) * 0 - 0.09 * (1 - abs(sin((x * 4.7 + 0.5) * PI))); return max(abs(z - 0.77) - 0.045, abs(x) - 1.02, y - 1.58, 1.58 - drop - y) * 0.8; }, (x) => (plain(x * 4.7 + 100.5) ? hex(a) : hex(b)), { mat: "cloth", k: 0.01 }],
];
const booth = { low: [-1.15, -0.05, -0.68], high: [1.15, 2.25, 0.9], step: 0.048, carve: 0.1, floor: true };
add("stall1", [...awning("#d8472f", "#fbf4e4"), ...[-0.6, -0.2, 0.2, 0.6].map((x, i) => [egg(x, 0.77, 0.2 + (i % 2) * 0.05, 0.19, 0.11, 0.14), "#c07a30", { k: 0.004 }]), [egg(0.02, 0.93, 0.2, 0.18, 0.1, 0.13), "#d08a3c", { k: 0.004 }]], booth);
add("stall2", [...awning("#2f6f8a", "#fbf4e4"), ...[-0.62, -0.36, -0.1, 0.16, 0.42, 0.66].map((x, i) => [turn(egg(x, 0.71, 0.22, 0.07, 0.05, 0.23), "y", 0.35, [x, 0, 0.22]), i % 2 ? "#4a9bb8" : "#7fb7c4", { k: 0.004, mat: "glaze" }])], booth);
add("stall3", [...awning("#e8a52c", "#fbf4e4"), ...[-0.6, -0.3, 0, 0.3, 0.6].flatMap((x, i) => [[ball(x, 0.77, 0.26, 0.12), ["#d8472f", "#e8a52c", "#7d9a3a", "#d8472f", "#9b3f63"][i], { k: 0.004 }], [ball(x + 0.14, 0.76, 0.08, 0.11), ["#e8a52c", "#7d9a3a", "#d8472f", "#9b3f63", "#e8a52c"][i], { k: 0.004 }]])], booth);

add("tree", [
  [stick([0, 0, 0], [0, 0.8, 0], 0.11, 0.07), "#8a5230", { mat: "raw" }],
  [turned([[0.5, 0.5], [0.62, 0.62], [0.4, 1.1], [0.26, 1.2]], 0.06), "#4f8a3f", { k: 0.02 }],
  [turned([[0.36, 1.05], [0.48, 1.15], [0.28, 1.58], [0.17, 1.66]], 0.05), "#5f9a47", { k: 0.02 }],
  [turned([[0.24, 1.52], [0.33, 1.6], [0.12, 2.02], [0.02, 2.12]], 0.04), "#74ad52", { k: 0.02 }],
], { low: [-0.7, -0.05, -0.7], high: [0.7, 2.2, 0.7], step: 0.05, carve: 0.3, knife: 0.2, floor: true });
add("bush", [
  [stick([0, 0, 0], [0, 0.7, 0], 0.08, 0.06), "#8a5230", { mat: "raw" }],
  [(x, y, z) => ball(0, 1.05, 0, 0.52)(x, y, z) + 0.03 * sin(x * 11) * sin(y * 12) * sin(z * 10), "#7d9a3a", { k: 0.02 }],
  ...[[0.35, 1.25, 0.3], [-0.2, 1.4, 0.32], [-0.42, 0.95, 0.24], [0.05, 0.95, 0.51], [0.42, 0.9, 0.12], [0.1, 1.52, 0.05], [-0.35, 1.2, -0.25]].map(([x, y, z]) => [ball(x, y, z, 0.085), "#e8622f", { k: 0.004, mat: "glaze" }]),
], { low: [-0.65, -0.05, -0.65], high: [0.65, 1.7, 0.65], step: 0.045, carve: 0.35, knife: 0.17, floor: true });

const crate = (x, z, a) => (f) => turn(move(f, x, 0, z), "y", a, [x, 0, z]);
const slats = [
  ...[0.1, 0.26, 0.42].flatMap((y) => [[(p, q, s) => box(0, y, 0.3, 0.44, 0.06, 0.02, 0.01)(p, q, abs(s)), "#dda463", { mat: "raw", k: 0.002 }], [(p, q, s) => box(0.42, y, 0, 0.02, 0.06, 0.3, 0.01)(abs(p), q, s), "#d09752", { mat: "raw", k: 0.002 }]]),
  [(p, q, s) => box(0.42, 0.26, 0.29, 0.035, 0.25, 0.035, 0.01)(abs(p), q, abs(s)), "#b5753a", { mat: "raw", k: 0.002 }],
  [box(0, 0.05, 0, 0.42, 0.03, 0.29, 0.01), "#b5753a", { mat: "raw", k: 0.002 }],
];
const bin = { low: [-0.6, -0.04, -0.5], high: [0.6, 0.85, 0.5], step: 0.036, carve: 0.12, floor: true };
add("crateOfFish", [...slats, ...Array.from({ length: 12 }, (_, i) => { const [x, z, y] = [((i % 4) - 1.5) * 0.19, (floor(i / 4) - 1) * 0.17, 0.46 + ((i * 7) % 3) * 0.05]; return [turn(turn(egg(x, y, z, 0.075, 0.055, 0.2), "y", (i * 1.3) % 1 - 0.5, [x, y, z]), "x", ((i * 0.7) % 1) - 0.5, [x, y, z]), i % 3 ? "#4a9bb8" : "#8cc0c9", { k: 0.004, mat: "glaze" }]; })], bin);
add("crateOfLoaves", [...slats, ...Array.from({ length: 7 }, (_, i) => { const [x, z, y] = [((i % 3) - 1) * 0.26, (floor(i / 3) - 1) * 0.2 + 0.06, 0.48 + (i === 4 ? 0.12 : (i % 2) * 0.05)]; return [turn(egg(x, y, z, 0.17, 0.1, 0.11), "y", i * 0.9, [x, y, z]), i % 2 ? "#c07a30" : "#d08a3c", { k: 0.004 }]; })], bin);
add("barrel", [
  [turned([[0.24, 0], [0.31, 0.2], [0.33, 0.38], [0.31, 0.56], [0.24, 0.76]], 0.02), (x, y, z) => (sin(atan2(x, z) * 14) > 0.92 ? hex("#8a5230") : hex("#c98947")), { mat: "raw" }],
  ...[0.14, 0.62].map((y) => [ring(0, y, 0, 0.3, 0.025), "#5a5f66", { mat: "metal", k: 0.004 }]),
  [turned([[0.2, 0.7], [0.2, 0.9]], 0.01), "#6d4424", { cut: true, k: 0.01, mat: "raw" }],
], { low: [-0.42, -0.04, -0.42], high: [0.42, 0.85, 0.42], step: 0.038, carve: 0.1, floor: true });
add("well", [
  [without(turned([[0.78, 0], [0.8, 0.06], [0.72, 0.12], [0.7, 0.42], [0.78, 0.48], [0.78, 0.56]], 0.03), turned([[0.6, 0.16], [0.6, 0.9]], 0.02)), (x, y, z) => { const a = atan2(x, z); const n = sin(floor(a * 3.2 + floor(y * 6) * 0.5) * 9.7 + floor(y * 6) * 5.1); return mixed(hex("#d8c6a4"), hex("#b59c78"), n * 0.5 + 0.4); }, { mat: "raw" }],
  [turned([[0.16, 0.1], [0.14, 0.5], [0.09, 0.9], [0.13, 1.0]], 0.02), "#d8c6a4", { mat: "raw", k: 0.02 }],
  [turned([[0.12, 0.98], [0.34, 1.08], [0.36, 1.14]], 0.02), "#d8c6a4", { mat: "raw", k: 0.03 }],
  [turned([[0.05, 1.1], [0.05, 1.3], [0.02, 1.42]], 0.015), "#c98d5c", { k: 0.02, mat: "metal" }],
  [ball(0, 1.46, 0, 0.075), "#e9b84a", { k: 0.01, mat: "metal" }],
], { low: [-0.88, -0.05, -0.88], high: [0.88, 1.6, 0.88], step: 0.036, carve: 0.1, floor: true });
add("cat", [
  [egg(0, 0.12, 0, 0.27, 0.14, 0.19), stripes("#c4702a", "#e59a4a", (x) => sin(x * 34) > 0.45), { k: 0.03 }],
  [ball(0.2, 0.17, 0.1, 0.115), stripes("#c4702a", "#e59a4a", (x) => sin(x * 40) > 0.6), { k: 0.03 }],
  [(x, y, z) => stick([0.2 + 0.055, 0.25, 0.1], [0.2 + 0.075, 0.31, 0.1], 0.035, 0.008)(0.2 + abs(x - 0.2), y, z), "#c4702a", { k: 0.01 }],
  [bend([[-0.22, 0.08, 0.02], [-0.24, 0.06, 0.2], [-0.05, 0.05, 0.25], [0.1, 0.05, 0.24]], 0.042, 0.03), "#c4702a", { k: 0.015 }],
], { low: [-0.36, -0.03, -0.26], high: [0.4, 0.38, 0.34], step: 0.024, floor: true });
// A little cloud of white wood: what somebody has in mind.
add("cloud", [
  ...[[0, 0, 0.34], [0.34, -0.04, 0.25], [-0.34, -0.05, 0.26], [0.17, 0.2, 0.26], [-0.18, 0.18, 0.27], [0.16, -0.18, 0.24], [-0.16, -0.18, 0.24]].map(([x, y, r]) => [(p, q, s) => { const d = hypot(p - x, q - y) - r + 0.03; return hypot(max(d, 0), max(abs(s + 0.06) - 0.03, 0)) + Math.min(max(d, abs(s + 0.06) - 0.03), 0) - 0.03; }, "#fffaf0", { k: 0.06, mat: "cloth" }]),
], { low: [-0.68, -0.52, -0.18], high: [0.68, 0.55, 0.08], step: 0.035 });

// The scale under it all.
add("scale", [
  [turned([[1.7, -5.0], [1.75, -4.85], [1.2, -4.6], [0.9, -4.2]], 0.05), "#8e2f25", { mat: "glaze" }],
  [box(0, -3.0, 0, 1.28, 1.42, 0.62, 0.42), "#b23a2b", { mat: "glaze", k: 0.35 }],
  [turned([[0.5, -1.75], [0.42, -1.4], [0.34, -1.0], [0.62, -0.82]], 0.05), "#d9a441", { mat: "metal", k: 0.05 }],
  [(x, y, z) => hypot(hypot(x, y + 3.0) - 1.13, z - 0.62) - 0.085, "#d9a441", { mat: "metal", k: 0.02 }],
], { low: [-1.9, -5.1, -1.9], high: [1.9, -0.75, 1.9], step: 0.062, carve: 0 });

// The hand that did it all: of wood, with joints, as painters have one.
const joint = [];
const wood = (x, y, z) => mixed(hex("#e0b27a"), hex("#c08a50"), 0.5 + 0.5 * sin((x * 1.5 + y * 0.6 + 0.4 * sin(z * 2.2)) * 16));
const finger = (root, way, sizes, r, curl) => {
  let [p, a] = [root, 0.12];
  sizes.forEach((long, i) => {
    a += curl[i];
    const to = [p[0] + way[0] * long * cos(a), p[1] + long * sin(a), p[2] + way[1] * long * cos(a)];
    const inset = [p[0] + (to[0] - p[0]) * 0.13, p[1] + (to[1] - p[1]) * 0.13, p[2] + (to[2] - p[2]) * 0.13];
    joint.push([stick(inset, to, r * (1 - i * 0.09), r * (0.92 - i * 0.1)), wood, { mat: "raw", k: 0.012 }]);
    joint.push([ball(...p, r * 0.82), "#8f5a2c", { mat: "raw", k: 0.006 }]);
    p = to;
  });
};
joint.push([(x, y, z) => egg(0, -0.02, 0.1, 0.56, 0.2, 0.62)(x, y, z), wood, { mat: "raw" }]);
joint.push([egg(0, 0.3, 0.02, 0.42, 0.24, 0.42), wood, { mat: "raw", cut: true, k: 0.12 }]);
joint.push([egg(0.33, 0.04, 0.36, 0.24, 0.17, 0.3), wood, { mat: "raw", k: 0.08 }]);
joint.push([stick([0, -0.04, 0.68], [0, -0.35, 5.4], 0.27, 0.42), wood, { mat: "raw", k: 0.03 }]);
joint.push([ball(0, -0.03, 0.7, 0.25), "#8f5a2c", { mat: "raw", k: 0.006 }]);
finger([-0.42, 0.0, -0.32], [-0.24, -0.97], [0.36, 0.27, 0.22], 0.105, [0.18, 0.42, 0.4]);
finger([-0.155, 0.01, -0.45], [-0.07, -1], [0.44, 0.33, 0.25], 0.12, [0.14, 0.34, 0.36]);
finger([0.13, 0.01, -0.46], [0.05, -1], [0.47, 0.35, 0.26], 0.125, [0.1, 0.3, 0.34]);
finger([0.4, 0.0, -0.34], [0.2, -0.98], [0.42, 0.31, 0.24], 0.12, [0.12, 0.3, 0.3]);
finger([0.52, 0.03, 0.2], [0.8, -0.6], [0.36, 0.3], 0.135, [0.32, 0.36]);
add("hand", joint, { low: [-1.0, -0.95, -1.65], high: [1.35, 0.95, 5.2], step: 0.036, carve: 0.08, knife: 0.16 });
