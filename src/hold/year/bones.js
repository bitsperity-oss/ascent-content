// The bones of the hand, in units of about two centimetres. A left hand on its back: fingers to -z, thumb to -x, the palm looks up.
const turn = ([x, y, z], up, side) => {
  // Bends a direction that points to -z upwards, then to the side.
  const [a, b] = [y * Math.cos(up) - z * Math.sin(up), y * Math.sin(up) + z * Math.cos(up)];
  return [x * Math.cos(side) - b * Math.sin(side), a, x * Math.sin(side) + b * Math.cos(side)];
};
/** at: the knuckle, long: the three parts, thick: radius at each joint, up: how far each joint is bent, side: spread. */
const finger = (at, long, thick, up, side) => {
  const joints = [at];
  let bent = 0;
  long.forEach((length, i) => {
    bent += up[i];
    const d = turn([0, 0, -length], bent, side);
    const p = joints[i];
    joints.push([p[0] + d[0], p[1] + d[1], p[2] + d[2]]);
  });
  return { joints, thick, side, bent };
};

export const FINGERS = [
  finger([-1.36, -0.46, -1.95], [1.92, 1.12, 0.78], [0.5, 0.41, 0.355, 0.285], [0.2, 0.34, 0.2], -0.14),
  finger([-0.45, -0.5, -2.2], [2.12, 1.3, 0.84], [0.5, 0.42, 0.365, 0.29], [0.24, 0.4, 0.24], -0.03),
  finger([0.46, -0.48, -2.05], [1.98, 1.22, 0.82], [0.48, 0.4, 0.35, 0.28], [0.3, 0.46, 0.28], 0.08),
  finger([1.3, -0.42, -1.65], [1.52, 0.86, 0.74], [0.43, 0.345, 0.3, 0.245], [0.34, 0.5, 0.3], 0.2),
];
/** The thumb starts low at the wrist and lies out to the side. */
export const THUMB = { joints: [[-1.15, -0.55, 2.0], [-2.3, -0.12, 0.62], [-3.02, 0.2, -0.62], [-3.36, 0.5, -1.55]], thick: [0.66, 0.5, 0.43, 0.31], side: 0.62, bent: 0.2 };
export const HANDS = [...FINGERS, THUMB];
