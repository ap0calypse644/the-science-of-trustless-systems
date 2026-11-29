import { ease, fade, mix, move, type Hold, type View } from '../m5f/motion';
import { svgArt, text, withArt } from './art';
import { alphabet, caesarStills, conversion, step } from './caesar';
import { ciphertext, plaintext } from './messenger';

const [aligned, shifted, flat, encrypt, decrypt, guesses, solved] = caesarStills;
const inner = '[data-wheel-ring="inner"]';
const outer = '[data-wheel-ring="outer"]';
const wheelLegend = 'svg.art > :not([data-wheel], [data-flat])';
const radiansPerLetter = step * Math.PI / 180;
const focus = '<rect data-cipher-focus x="-21" y="255" width="42" height="55" rx="5" fill="none" stroke="#527da8" stroke-width="5"/>';
const unroll = withArt(shifted, `${svgArt(shifted)}<g data-flat>${svgArt(flat)}</g>`);
const encrypting = withArt(encrypt, `${svgArt(encrypt)}${focus}`);
const decrypting = withArt(decrypt, `${svgArt(decrypt)}${focus}<g data-forward>${conversion(false)}</g>`);
const trialScene = withArt(guesses, `<g data-previous>${svgArt(decrypt)}</g>
  <g data-guesses>${svgArt(guesses)}</g><g data-intercepted>${text(597, 235, ciphertext, 'message')}</g>`);
const solution = withArt(solved, `${svgArt(solved)}<g data-unsolved>${svgArt(guesses)}</g>`);

function turnRing(view: View, ring: string, angle: number): void {
  view.one(ring).setAttribute('transform', `rotate(${angle})`);
  view.all(`${ring} .wheel-letter`).forEach((node) => node.setAttribute('transform', `rotate(${-angle} 0 1)`));
}

function wheelMarks(view: View, key: number): void {
  view.all(`${outer} circle`).forEach((node, index) =>
    node.setAttribute('class', index < 3 || (key === 3 && index === 23) ? 'marked-sector' : 'wheel-sector'));
  view.all(`${inner} circle`).forEach((node, index) =>
    node.setAttribute('class', (index >= key && index < key + 3) || (key === 3 && index === 0) ? 'marked-sector' : 'wheel-sector'));
}

function positionRing(view: View, ring: string, radius: number, turns: number, turn: number): void {
  turnRing(view, ring, turn);
  view.all(`${ring} [data-letter-index]`).forEach((node, index) => {
    const angle = (index - turns) * radiansPerLetter;
    node.setAttribute('transform', `translate(${radius * Math.sin(angle)} ${-radius * Math.cos(angle)})`);
  });
}

function openRing(view: View, ring: string, radius: number, row: number, q: number): void {
  turnRing(view, ring, 0);
  const nodes = view.all(`${ring} [data-letter-index]`);
  const half = nodes.length / 2;
  // Open the seam at the bottom of the aligned ring. Decreasing curvature preserves
  // letter order and spacing while the arc straightens into the horizontal strip.
  const spacing = mix(radius * radiansPerLetter, 45, q);
  const angleStep = radiansPerLetter * (1 - q);
  const coordinates = nodes.map((_, index) => {
    const offset = index - half;
    if (q === 1) return { x: offset * spacing, y: 0 };
    const arcRadius = spacing / angleStep;
    const midline = (1 + Math.cos(half * angleStep)) / 2;
    return { x: arcRadius * Math.sin(offset * angleStep), y: arcRadius * (midline - Math.cos(offset * angleStep)) };
  });
  const centerX = mix(533, 332 + 45 * half, q);
  const centerY = Math.max(mix(490, row, q), 181 - Math.min(...coordinates.map(({ y }) => y)));
  nodes.forEach((node, index) => {
    const { x, y } = coordinates[index];
    node.setAttribute('transform', `translate(${centerX + x - 533} ${centerY + y - 490})`);
  });
}

// Cursor positions on the approved strip for each character of the authored example.
const messageColumns = [12, 4, 4, 19, null, 0, 19, null, 3, 0, 22, 13] as const;

function traceMessage(view: View, p: number, reverse: boolean): void {
  const cursor = p * messageColumns.length;
  const index = Math.min(messageColumns.length - 1, Math.floor(cursor));
  const column = messageColumns[index];
  const output = view.all(`svg.art > [data-conversion] .message`)[1];
  if (!output.childElementCount) {
    output.style.whiteSpace = 'pre';
    output.replaceChildren(...Array.from(output.textContent!, (letter) => {
      const glyph = document.createElementNS('http://www.w3.org/2000/svg', 'tspan');
      glyph.textContent = letter;
      return glyph;
    }));
  }
  Array.from(output.children).forEach((glyph, i) => fade(glyph as SVGElement, ease(cursor, i + .50, i + .93)));
  const marker = view.one('[data-cipher-focus]');
  const position = ease(cursor % 1, .12, .65);
  move(marker, column === null ? 0 : 332 + 45 * column, 130 * (reverse ? 1 - position : position),
    p > 0 && p < 1 && column !== null ? 1 : 0);
}

export const caesarHolds: readonly Hold[] = [
  { time: 0, label: 'Aligned wheel', still: aligned },
  { time: 5, label: 'Rotate to key 3', still: shifted, motion(view, p) {
    view.animateStill(shifted);
    const turn = ease(p, .04, .79);
    turnRing(view, inner, 3 * step * (1 - turn));
    const key = Math.round(3 * turn);
    wheelMarks(view, key);
    view.one('.wheel-key').textContent = `Key = ${key}`;
    view.all('svg.art > .mapping, svg.art > .annotation').forEach((node) => fade(node, ease(p, .77, .99)));
  } },
  { time: 11, label: 'Unroll aligned alphabets', still: flat, motion(view, p) {
    view.show('motion-36-unroll', unroll);
    // Realign the rings, bring both seams to the bottom and open the two arcs in place.
    const realign = ease(p, .02, .28);
    const key = Math.round(3 * (1 - realign));
    view.one('.wheel-key').textContent = `Key = ${key}`;
    wheelMarks(view, key);
    if (p < .49) {
      const seam = 180 * ease(p, .28, .49);
      positionRing(view, outer, 295, 0, seam);
      positionRing(view, inner, 219, 3, seam + 3 * step * realign);
    } else {
      const unfolding = ease(p, .49, .97);
      openRing(view, outer, 295, 283, unfolding);
      openRing(view, inner, 219, 413, unfolding);
    }
    view.all(wheelLegend).forEach((node) => fade(node, 1 - ease(p, .03, .22)));
    view.all('[data-wheel] > :not(.wheel-ring)').forEach((node) => fade(node, 1 - ease(p, .34, .57)));
    view.all('.wheel-ring').forEach((node) => fade(node, 1 - ease(p, .89, 1)));
    fade(view.one('[data-flat]'), ease(p, .91, 1));
  } },
  { time: 22, label: 'Shift and encrypt', still: encrypt, motion(view, p) {
    view.show('motion-36-encrypt', encrypting);
    const slide = ease(p, .04, .29);
    view.all('[data-column]').forEach((column, i) => {
      const wraps = i >= alphabet.length - 3;
      const offset = (wraps ? -(alphabet.length - 3) : 3) * 45 * (1 - slide);
      const loop = wraps ? 109 * Math.sin(slide * Math.PI) : 0;
      column.querySelectorAll<SVGElement>('.strip-bottom, text:last-child').forEach((node) => move(node, offset, loop));
    });
    view.all('.strip-guide').forEach((node) => fade(node, ease(p, .26, .35)));
    fade(view.one('[data-conversion]'), ease(p, .26, .36));
    traceMessage(view, ease(p, .37, .97), false);
  } },
  { time: 29.5, label: 'Decrypt in reverse', still: decrypt, motion(view, p) {
    view.show('motion-36-decrypt', decrypting);
    const flip = ease(p, 0, .23);
    view.all('.strip-guide').forEach((node) => node.setAttribute('transform', `rotate(${180 * (1 - flip)} 0 345)`));
    move(view.one('[data-forward]'), 0, 23 * ease(p, 0, .14), 1 - ease(p, 0, .14));
    const inverse = ease(p, .13, .26);
    move(view.one('[data-conversion="decryption"]'), 0, 31 * (1 - inverse), inverse);
    traceMessage(view, ease(p, .26, .97), true);
  } },
  { time: 36, label: 'Inverse trials 1 and 2', still: guesses, motion(view, p) {
    view.show('motion-36-guesses', trialScene);
    const carry = ease(p, .07, .39);
    // Carry the intercepted ciphertext into Eve’s trial area as the mapping clears.
    fade(view.all('[data-previous] [data-conversion] .message')[0], 0);
    const previous = ease(p, 0, .28);
    move(view.one('[data-previous]'), 0, 52 * previous, 1 - previous);
    move(view.one('[data-intercepted]'), -236 * (1 - carry), 456 * (1 - carry), 1 - ease(p, .93, 1));
    const [message, subtitle, prediction] = view.all('[data-guesses] > text');
    fade(message, ease(p, .93, 1));
    fade(subtitle, ease(p, .21, .39));
    move(view.one('[data-guesses] [data-character="eve"]'), 57 * (1 - carry), 0, carry);
    view.all('[data-guesses] [data-trial]').forEach((node, i) => {
      const trial = ease(p, .38 + i * .22, .54 + i * .22);
      move(node, 75 * (1 - trial), 0, trial);
      fade(node.querySelector<SVGElement>('.trial-fail')!, ease(p, .53 + i * .22, .64 + i * .22));
    });
    fade(view.one('[data-guesses] > g:has(> .dialogue)'), ease(p, .75, .89));
    fade(prediction, ease(p, .78, .96));
  } },
  { time: 41.5, label: 'Trial 3 and keyspace', still: solved, motion(view, p) {
    view.show('motion-36-solve', solution);
    view.all('[data-unsolved] > :not([data-character="eve"], .annotation, g:has(> .dialogue))').forEach((node) => fade(node, 0));
    const result = ease(p, .10, .42);
    move(view.one('svg.art > [data-trial="3"]'), 68 * (1 - result), 0, result);
    fade(view.one('.trial-pass'), ease(p, .39, .48));
    const celebrate = ease(p, .44, .63);
    fade(view.one('[data-unsolved] [data-character="eve"]'), 1 - celebrate);
    view.all('[data-unsolved] > .annotation, [data-unsolved] > g:has(> .dialogue)').forEach((node) => fade(node, 1 - ease(p, .04, .18)));
    const bounce = ease(p, .49, .77);
    move(view.one('svg.art > [data-character="eve"]'), 0, 41 * (1 - celebrate) - 23 * Math.sin(Math.PI * bounce), celebrate);
    fade(view.one('svg.art > g:has(> .dialogue)'), ease(p, .53, .72));
    move(view.one('[data-character="alice"]'), 36 * (1 - celebrate), 0, ease(p, .53, .72));
    const keyspace = ease(p, .72, .99);
    move(view.one('.takeaway'), 0, 19 * (1 - keyspace), keyspace);
    fade(view.one('.caveat'), ease(p, .81, .99));
  } },
];
