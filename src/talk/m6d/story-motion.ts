import type { Checkpoint } from '../../engine/checkpoints';
import { ease, fade, mix, move, type Hold } from '../m5f/motion';
import { arrive, draw, layers } from '../m6b/motion';
import { opening, place } from './scene-art';
import { privateRoutes, salaryStills } from './salary-story';
import { thresholdStills } from './threshold';

const [cafe, accounting] = salaryStills;
const [threeLocks, anyTwo] = thresholdStills;
const handoff = layers(cafe, accounting, privateRoutes.map((d) =>
  `<path data-envelope-track visibility="hidden" d="${d.split('m')[0]}"/>`).join(''));
const comparison = layers(threeLocks, anyTwo);
const from = '[data-from-frame]';
const to = '[data-to-frame]';

export const salaryHolds: readonly Hold[] = [
  { time: 0, label: 'The café conversation', still: opening(cafe, '45-salary-opening', 'salary') },
  { time: 8, label: 'They keep their salaries private', still: cafe, motion(view, p) {
    view.animateStill(cafe);
    arrive(view.one('svg > g:has(> .dialogue)'), ease(p, .03, .22), 0, 14);
    view.all('[data-thought]').forEach((node, i) =>
      arrive(node, ease(p, .24 + i * .115, .40 + i * .115), 0, 22));
    view.all('[data-refuses]').forEach((node, i) =>
      arrive(node, ease(p, .67 + i * .10, .81 + i * .10), 0, 12));
  } },
  { time: 25, label: 'The trusted accountant learns all three salaries', still: accounting, motion(view, p) {
    view.show('motion-45-private-handoffs', handoff);
    const cut = ease(p, .01, .23);
    move(view.one(from), 0, 38 * cut, 1 - cut);
    const senders = view.all('[data-private-sender]');
    const startX = [395, 882, 1369];
    const tracks = view.all('[data-envelope-track]') as readonly SVGPathElement[];
    senders.forEach((sender, i) => {
      const start = .24 + i * .08;
      const end = .50 + i * .082;
      const q = ease(p, start, end);
      const actor = sender.querySelector<SVGElement>('[data-character]')!;
      const label = sender.querySelector<SVGTextElement>('.name')!;
      const envelope = sender.querySelector<SVGGElement>(':scope > g:not([data-character])')!;
      const route = sender.querySelector<SVGPathElement>('.private-line')!;
      const entered = ease(p, .08 + .02 * i, .25 + .015 * i);
      arrive(actor, entered, 0, 105);
      arrive(label, entered, 0, 52);
      const track = tracks[i];
      const point = track.getPointAtLength(q * track.getTotalLength());
      const x = point.x + (startX[i] - track.getPointAtLength(0).x) * (1 - q);
      const y = point.y - 29 * (1 - q);
      const settled = p > end;
      place(envelope, settled ? startX[i] : x, settled ? 274 : y, mix(.38, .30, settled ? 0 : q), -7 + (settled ? 0 : 11 * q));
      const opacity = settled ? ease(p, .85, .96) : entered * (1 - ease(q, .88, 1));
      envelope.setAttribute('style', `opacity: ${opacity.toFixed(4)}`);
      fade(route, ease(p, start - .08, start + .11));
      envelope.toggleAttribute('data-envelope-in-flight', p > start && p < end);
      envelope.toggleAttribute('data-envelope-arrived', p >= end);
    });
    fade(view.one(`${to} > .detail-label`), ease(p, .22, .36));
    const accountant = view.one('[data-accountant]');
    const arrival = ease(p, .16, .33);
    accountant.querySelectorAll<SVGElement>('[data-character], .accountant-label, .table-edge').forEach((node) => fade(node, arrival));
    const worksheet = ease(p, .69, .77);
    arrive(accountant.querySelector<SVGElement>('.worksheet')!, worksheet, 0, 11);
    view.all('[data-private-input]').forEach((node, i) => arrive(node, ease(p, .72 + i * .016, .775 + i * .018), 0, 11));
    const claim = view.one('[data-average]');
    claim.querySelectorAll<SVGElement>(':scope > :nth-child(-n+2)').forEach((node) => fade(node, ease(p, .81, .88)));
    fade(claim.querySelector<SVGElement>('text:last-child')!, ease(p, .865, .934));
    arrive(view.one('[data-final-question]'), ease(p, .91, .995), 0, 22);
  } },
];

export const salaryPauses: readonly Checkpoint[] = [{ time: 17.1, label: 'The private envelopes are in transit' }];

export const thresholdHolds: readonly Hold[] = [
  { time: 0, label: 'All three locks are required', still: threeLocks },
  { time: 12, label: 'Any pair can satisfy the desired threshold', still: anyTwo, motion(view, p) {
    view.show('motion-47-compare-policies', comparison);
    view.one(`${from} [data-chest]`).remove();
    const shift = ease(p, .06, .63);
    place(view.one(`${to} [data-chest]`), mix(800, 407, shift), mix(533, 502, shift), mix(1.12, .88, shift));
    view.all(`${from} > :not([data-chest])`).forEach((node) => move(node, -120 * shift, 0, 1 - ease(p, .12, .51)));
    const labels = view.all(`${to} > text`);
    labels.slice(0, 4).forEach((node, i) => arrive(node, ease(p, .39 + i * .03, .54 + i * .04), 0, 16));
    draw(view.one(`${to} > .matrix-rule`), ease(p, .40, .68));
    view.all('[data-allowed-pair]').forEach((node, i) => arrive(node, ease(p, .52 + .10 * i, .66 + .10 * i), 48, 0));
    labels.slice(4).forEach((node, i) => arrive(node, ease(p, .84 + .03 * i, .94 + .04 * i), 0, 12));
  } },
];
