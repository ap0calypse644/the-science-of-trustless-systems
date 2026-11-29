export type Polynomial = readonly [constant: number, linear: number, quadratic: number, cubic: number];

// All coefficients are integer numerators over the same denominator. At every
// authored x, Horner evaluation can therefore verify intersections exactly.
export const denominator = 256;
export const mainCurve: Polynomial = [0, -320, 0, 32];
const selectionOrder = [0, -2, 2, 3, -3, -1, 1] as const;
const removedPoints = [-2, 3] as const;

export function numeratorAt(coefficients: Polynomial, x: number): number {
  const [constant, linear, quadratic, cubic] = coefficients;
  return ((cubic * x + quadratic) * x + linear) * x + constant;
}

const factors = [
  [],
  [[155, -5, -12], [111, 3, -8], [85, -11, -3], [38, 10, -2], [-33, -13, 2], [-77, 10, 3], [-116, -6, 9], [-161, 1, 12]],
  [[-40, 7], [-24, -1], [-8, -6], [12, -7], [20, 1], [39, -6]],
  [[-10], [-4], [4], [10]],
] as const;

/** Add Q(x) times the product of the required roots (x - x_i). */
function alternative(roots: readonly number[], q: readonly number[]): Polynomial {
  let product = [...q];
  for (const root of roots) {
    product = [0, ...product].map((coefficient, i) => coefficient - root * (product[i] ?? 0));
  }
  const [a = 0, b = 0, c = 0, d = 0] = product;
  return [mainCurve[0] + a, mainCurve[1] + b, mainCurve[2] + c, mainCurve[3] + d];
}

export const graphHolds = [
  { id: '48-bold-cubic', pointCount: 0, label: 'One cubic' },
  { id: '48-one-point', pointCount: 1, label: '1 known point' },
  { id: '48-two-points', pointCount: 2, label: '2 known points' },
  { id: '48-three-points', pointCount: 3, label: '3 known points' },
  { id: '48-four-points', pointCount: 4, label: '4 known points' },
  { id: '48-seven-points', pointCount: 7, label: '7 known points' },
  { id: '48-five-remain', pointCount: 5, label: '5 remain' },
] as const satisfies readonly { id: string; pointCount: number; label: string }[];

export function knownPoints(count: number): readonly number[] {
  return count === 5 ? selectionOrder.filter((x) => x !== removedPoints[0] && x !== removedPoints[1])
    : selectionOrder.slice(0, count);
}

export function alternatives(count: number): readonly Polynomial[] {
  const roots = knownPoints(count);
  return (factors[count] ?? []).map((q) => alternative(roots, q));
}
