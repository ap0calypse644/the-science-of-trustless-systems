import { still, text } from './art';
import { alternatives, denominator, graphHolds, knownPoints, mainCurve, numeratorAt, type Polynomial } from './curves';

const title = 'How Many Points Determine a Curve?';
const notes = `Disclose aloud that the graph uses fixed authored examples. Start with the bold cubic. Ask how many observed points would pin it down among polynomials of degree at most three. With one, two or three distinct x-coordinates, each dotted example goes through all highlighted points in that hold. The dotted curves are examples of the many possibilities.

With four distinct x-coordinates and consistent points, two degree-at-most-three candidates would differ by a degree-at-most-three polynomial with four distinct roots. Such a difference must be identically zero. Add three points on the same curve, then remove two previously marked points. Any four of the five remaining distinct x-coordinates still determine the same polynomial. In general, d + 1 points with distinct x-coordinates determine one polynomial of degree at most d.

This real-number geometry illustrates a reconstruction threshold. It offers no cryptographic secrecy guarantee. Source: MIT 18.330, Lagrange interpolation theorem. https://math.mit.edu/icg/resources/teaching/18.330/18.330-Mar15.pdf`;

const xToSvg = (x: number) => 800 + 155 * x;
const yToSvg = (y: number) => 483 - 48 * y;
const knots = [-4, -3, -2, -1, 0, 1, 2, 3, 4];

function cubicPath(coefficients: Polynomial): string {
  const value = (x: number) => numeratorAt(coefficients, x) / denominator;
  const slope = (x: number) => (coefficients[1] + 2 * coefficients[2] * x + 3 * coefficients[3] * x * x) / denominator;
  const pair = (x: number, y: number) => `${xToSvg(x).toFixed(5)} ${yToSvg(y).toFixed(5)}`;
  // For each unit interval, Bézier controls match the endpoint values and
  // first derivatives. Each selected x is also a Bézier segment endpoint.
  return `M${pair(knots[0], value(knots[0]))}${knots.slice(1).map((b) => {
    const a = b - 1;
    return ` C${pair(a + 1 / 3, value(a) + slope(a) / 3)} ${pair(b - 1 / 3, value(b) - slope(b) / 3)} ${pair(b, value(b))}`;
  }).join('')}`;
}

const grid = `
  <g class="graph-grid">
    ${knots.map((x) => `<path d="M${xToSvg(x)} 215V749"/>`).join('')}
    ${[-4, -3, -2, -1, 1, 2, 3, 4].map((y) => `<path d="M180 ${yToSvg(y)}H1420"/>`).join('')}
  </g>
  <path class="graph-axis" d="M153 483H1454m-14-9 14 9-14 9 M800 750V202m-9 14 9-14 9 14"/>
  ${text(1480, 494, 'x', 'axis-name')}${text(829, 208, 'y', 'axis-name')}`;

function graph(pointCount: number, label: string): string {
  const points = knownPoints(pointCount);
  const others = alternatives(pointCount);
  const caption = pointCount === 0 ? '' : pointCount <= 3 ? 'Many possible cubics'
    : pointCount === 4 ? 'Unique polynomial of degree at most 3'
      : pointCount === 7 ? 'Four are enough' : 'Still enough to recover the curve';
  const heading = caption ? `${label} · ${caption}` : label;
  return `<g data-polynomial-graph>${grid}
    ${others.map((coefficients, index) => `<path class="candidate candidate-${index % 2}" data-alternative="${coefficients.join(',')}" d="${cubicPath(coefficients)}"/>`).join('')}
    <path class="main-cubic" data-main-curve="${mainCurve.join(',')}" d="${cubicPath(mainCurve)}"/>
    ${points.map((x) => `<circle class="known-point" data-known-x="${x}" data-y-numerator="${numeratorAt(mainCurve, x)}"
      cx="${xToSvg(x)}" cy="${yToSvg(numeratorAt(mainCurve, x) / denominator)}" r="10"/>`).join('')}
    ${text(800, pointCount === 5 ? 795 : 828, heading, 'board-caption')}
    ${pointCount === 5 ? text(800, 852, 'd + 1 points with distinct x determine a polynomial of degree at most d', 'rule-line') : ''}
  </g>`;
}

const descriptions = [
  'One bold cubic on a whiteboard graph.',
  'One selected point. Eight different dotted cubics pass through it.',
  'The previous alternatives are gone. Six new dotted cubics pass through both selected points.',
  'The previous alternatives are gone. Four new dotted cubics pass through all three selected points.',
  'Four distinct x-coordinates determine a unique polynomial of degree at most three.',
  'Three further points on the same bold curve bring the total to seven.',
  'Two previously marked points are gone. Five still determine the same curve.',
] as const;

export const interpolationStills = graphHolds.map(({ id, pointCount, label }, i) =>
  still(id, title, descriptions[i], graph(pointCount, label), notes));
