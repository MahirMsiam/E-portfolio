export type Vec3 = [number, number, number];

// A closed loop through all 8 corners of a unit cube (a Hamiltonian cycle).
// Drawn with thick square bars it reads as interlocking square frames.
export const LOOP: Vec3[] = [
  [0, 0, 0],
  [1, 0, 0],
  [1, 1, 0],
  [0, 1, 0],
  [0, 1, 1],
  [1, 1, 1],
  [1, 0, 1],
  [0, 0, 1],
];

// One box per edge. Each box is extended by the bar thickness along its axis
// so neighbouring bars overlap fully at the corners (solid joints, no gaps).
export function segmentBoxes(path: Vec3[], thickness: number) {
  return path.map((a, i) => {
    const b = path[(i + 1) % path.length];
    const center = a.map((v, k) => (v + b[k]) / 2) as Vec3;
    const size = a.map((v, k) => Math.abs(b[k] - v) + thickness) as Vec3;
    return { center, size };
  });
}
