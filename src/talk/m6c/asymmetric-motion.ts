import { character } from '../../illustration/character';
import { ease, fade, mix, move, type Hold } from '../m5f/motion';
import { svgArt, withArt } from '../m6a/art';
import { eve } from '../m6a/eve';
import { draw, layers } from '../m6b/motion';
import { key, lock, text } from './art';
import { asymmetricStills, box, messageSlip } from './asymmetric';
import { arrive, placed, revealParts, shackle, travel } from './motion';

const [open, copies, journey, diagram] = asymmetricStills;
const from = '[data-from-frame]';
const to = '[data-to-frame]';
const bobHand = [1114, 510] as const;
const aliceHand = [447, 507] as const;
const displayLock = [796, 467] as const;
const offer = withArt(open, svgArt(open)
  .replace('translate(796 467) scale(1.7)', 'translate(1114 510) scale(.92)')
  .replace('class="flow-line"', 'class="flow-line" opacity="0"')
  .replace('class="display-label"', 'class="display-label" opacity="0"'));
const opening = { ...open, id: '43-bob-offers-lock', composition: offer };
const shares = layers(open, copies, `<g data-bob-private>${key(0, 0, 1, 0, 'private')}</g>`);
const transfer = withArt(journey, `<g data-distribution>${svgArt(copies)}</g>
  <g data-story>
    <path class="muted-line" d="M88 695C324 678 505 687 663 696S1070 704 1510 688"/>
    ${character('alice', { x: 214, y: 385, scale: 1.05, pose: 'hold' })}
    <g data-charlie-running>${character('charlie', { scale: 1.12, pose: 'run', expression: 'stand' })}</g>
    ${eve(948, 385, 1.13, 'confused', 'left')}
    ${character('bob', { x: 1329, y: 391, scale: 1.07, pose: 'hold' })}
    ${text(214, 754, 'Alice', 'person-name')}
    <g data-charlie-name>${text(0, 754, 'Charlie', 'person-name')}</g>
    ${text(948, 754, 'Eve', 'person-name')}
    ${text(1329, 754, 'Bob', 'person-name')}
    <g data-journey-box>${box(0, 0, 'loading')}</g>
    <g data-moving-slip>${messageSlip(0, 0)}</g>
    <g data-spare-lock>${lock(0, 0, .68, true)}</g>
    <path data-attempt-fails class="alarm outline" d="M1046 518l27 27m0-27-27 27"/>
    <g data-bob-unlocks>${key(0, 0, 1, 0, 'private')}</g>
  </g>
  <g data-story-summary>${svgArt(journey)}</g>`);
const unpack = layers(journey, diagram);
const summaryAt = .94;

function packBox(box: SVGElement, open: number): void {
  const lid = box.firstElementChild!;
  const edge = lid.nextElementSibling!;
  lid.setAttribute('d', `M-88-28 L${mix(-64, -69, open)} ${mix(-51, -122, open)}
    ${mix(117, 94, open)} ${mix(-51, -134, open)} ${mix(88, 117, open)} ${mix(-28, -51, open)}Z`);
  lid.setAttribute('class', open === 0 ? 'parcel-front' : 'parcel-inner');
  edge.setAttribute('d', `M${mix(-2, -73, open)} ${mix(-29, -47, open)}
    L${mix(24, -59, open)} ${mix(-51, -112, open)}
    ${mix(24, 90, open)} ${mix(-51, -122, open)} ${mix(24, 104, open)} ${mix(-51, -58, open)}`);
}

const recipients = [[263, 712], [798, 712], [1333, 712]] as const;

export const asymmetricHolds: readonly Hold[] = [
  { time: 0, label: 'Bob offers an open snap-lock', still: opening },
  { time: 6, label: 'Bob gives Alice an open lock', still: open, motion(view, p) {
    view.animateStill(open);
    const q = ease(p, .03, .75);
    travel(view.one('svg > [data-lock]'), bobHand, displayLock, q, 57, mix(.92, 1.7, q), 18 * (1 - q));
    draw(view.one('svg > .flow-line'), ease(p, .1, .87));
    arrive(view.one('svg > .display-label'), ease(p, .59, .9), 0, 16);
  } },
  { time: 18, label: 'Identical public locks, one private key', still: copies, motion(view, p) {
    view.show('motion-43-distribute-padlocks', shares);
    const deliver = ease(p, .0, .20);
    travel(view.one(`${from} > [data-lock]`), displayLock, aliceHand, deliver, 54, mix(1.7, .85, deliver));
    fade(view.one(`${from} > [data-lock]`), 1 - ease(p, .18, .31));
    const change = ease(p, .16, .38);
    view.all(`${from} > :not([data-lock], [data-owner])`).forEach((node) => fade(node, 1 - change));
    view.all(`${to} > :not([data-lock], [data-owner], .flow-line, .tech-label)`).forEach((node) => fade(node, change));
    fade(view.one(`${from} > [data-owner]`), 0);
    fade(view.one(`${to} > [data-owner] [data-key-kind]`), 0);
    fade(view.one(`${to} > [data-owner] .tech-label`), ease(p, .38, .55));
    const privateKey = view.one('[data-bob-private]');
    travel(privateKey, [1289, 603], [927, 286], change, 34, mix(.9, .72, change), mix(-17, 0, change));

    draw(view.one(`${to} > .flow-line`), ease(p, .34, .69));
    view.all(`${to} > [data-lock]`).forEach((node, i) => {
      const start = .33 + .065 * i;
      const arrives = ease(p, start, .72 + .08 * i);
      travel(node, [798, 353], recipients[i], arrives, 66 + 15 * i, mix(.54, .72, arrives), (i - 1) * 17 * (1 - arrives));
      fade(node, ease(p, start, start + .075));
    });
    fade(view.one(`${to} > .tech-label`), ease(p, .72, .96));
  } },
  { time: 47, label: 'One box, from Alice to Bob', still: journey, motion(view, p) {
    view.show('motion-43-follow-the-box', transfer);
    const swap = ease(p, 0, .13);
    move(view.one('[data-distribution]'), 0, -24 * swap, 1 - swap);
    const summary = ease(p, summaryAt, .995);
    fade(view.one('[data-story]'), swap * (1 - summary));

    const load = ease(p, .10, .22);
    const seal = ease(p, .213, .275);
    const carry = ease(p, .32, .51);
    const interception = ease(p, .51, .59);
    const deliver = ease(p, .66, .80);
    const unlock = ease(p, .84, .892);
    const hinge = Math.max(1 - seal, ease(p, .871, .925));
    const moving = view.one('[data-journey-box]');
    // The box is never remounted during the journey. Its owner changes as the same unit is handed off.
    const position = mix(216, 842, carry) + 106 * interception + 375 * deliver;
    const bounce = -21 * Math.sin(Math.PI * carry) - 27 * Math.sin(Math.PI * deliver);
    placed(moving, position, 572 + bounce, 1, 4 * Math.sin(Math.PI * carry) - 6 * Math.sin(Math.PI * deliver));
    const owner = p < .32 ? 'alice' : p < .59 ? 'charlie' : p < .67 ? 'eve' : p < .80 ? 'charlie' : 'bob';
    moving.setAttribute('data-carried-by', owner);
    const cabinet = view.one('[data-journey-box] [data-box]');
    packBox(cabinet, hinge);
    cabinet.setAttribute('data-box', hinge === 0 ? 'closed' : unlock > 0 ? 'recovered' : 'loading');
    shackle(view.one('[data-journey-box] [data-lock]'), Math.max(1 - ease(p, .24, .285), unlock));

    const slip = view.one('[data-moving-slip]');
    const recover = ease(p, .90, .948);
    const slipX = p < .8 ? mix(359, position, load) : mix(position, 1428, recover);
    const slipY = p < .8 ? mix(453, 575, load) : mix(572, 464, recover);
    placed(slip, slipX, slipY, 1, p < .8 ? -7 * (1 - load) : 7 * recover);
    fade(slip, p < .8 ? 1 - ease(p, .171, .211) : ease(p, .90, .93));

    const steps = ease(p, .24, .32);
    const makesRoom = 133 * ease(p, .48, .58) * (1 - ease(p, .66, .75));
    const travelX = mix(457, 142, steps) + 626 * carry + 106 * interception + 375 * deliver - makesRoom;
    const gait = Math.sin(16 * Math.PI * (carry + deliver));
    const running = view.one('[data-charlie-running]');
    placed(running, travelX, 420 + gait * 9 * Math.sin(Math.PI * (carry + deliver)), 1, gait * 3);
    fade(running, 1 - ease(p, .79, .86));
    const nearest = Math.min(...[214, 948, 1329].map((x) => Math.abs(x - travelX)));
    move(view.one('[data-charlie-name]'), travelX, 0, ease(nearest, 100, 160) * (1 - ease(p, .79, .86)));

    const attempt = ease(p, .535, .581);
    const tryAgain = ease(p, .58, .64);
    const spare = view.one('[data-spare-lock]');
    travel(spare, [876, 455], [924, 535], attempt, 30, 1, 14 * Math.sin(tryAgain * Math.PI * 5));
    fade(spare, ease(p, .51, .55) * (1 - ease(p, .65, .72)));
    fade(view.one('[data-attempt-fails]'), ease(p, .60, .623) * (1 - ease(p, .65, .71)));

    const privateKey = view.one('[data-bob-unlocks]');
    const insert = ease(p, .793, .849);
    travel(privateKey, [1438, 489], [1426, 584], insert, 16, .70, mix(6, 166, insert) - 24 * unlock);
    fade(privateKey, ease(p, .72, .77));
    fade(view.one('[data-story-summary]'), summary);
  } },
  { time: 62, label: 'Encrypt with the public key, decrypt with the private key', still: diagram, motion(view, p) {
    view.show('motion-43-build-encryption-flow', unpack);
    const clear = ease(p, 0, .3);
    const q = ease(p, .07, .47);
    view.all(`${from} > :not([data-box-beat])`).forEach((node) => move(node, 0, 38 * clear, 1 - clear));
    view.all(`${from} > [data-box-beat] > *`).forEach((node) => {
      if (node.matches('g:has([data-message-slip]), [data-owner]')) fade(node, 0);
      else move(node, 0, 23 * clear, 1 - clear);
    });
    fade(view.one(`${from} [data-box="loading"] [data-lock]`), 0);

    const pub = view.one(`${to} [data-crypto-step="encrypt"] > [data-lock]`);
    travel(pub, [248, 581], [523, 290], q, 58, mix(.56, 1, q));
    const priv = view.one(`${to} [data-crypto-step="decrypt"] > [data-key-kind]`);
    travel(priv, [1449, 556], [1037, 296], q, 33, mix(.71, .94, q), 154 * (1 - q));

    view.all(`${to} [data-flow-node]`).forEach((node, i) => {
      const appear = ease(p, [.18, .50, .67][i], [.40, .65, .83][i]);
      const message = node.querySelector<SVGElement>('.message-text, .code-text')!;
      const label = node.querySelector<SVGElement>('.tech-label')!;
      const card = node.querySelector<SVGElement>('rect')!;
      const shift = i === 0 ? [-38, -70] : i === 2 ? [-26, -70] : [-64, -3];
      arrive(message, i === 1 ? appear : 1, shift[0], shift[1]);
      if (i !== 1) {
        const readable = i === 0 ? 1 : Math.max(1 - ease(p, .13, .30), ease(p, .71, .83));
        move(message, shift[0] * (1 - q), shift[1] * (1 - q), readable);
      }
      arrive(label, appear, 0, 12);
      fade(card, appear);
    });
    view.all(`${to} [data-crypto-step]`).forEach((operation, i) => {
      const read = ease(p, .26 + .19 * i, .49 + .19 * i);
      revealParts([...operation.querySelectorAll<SVGElement>('text')], read, .05, .95);
      draw(operation.querySelector<SVGPathElement>('path.flow-line')!, read);
      draw(operation.querySelectorAll<SVGPathElement>('path.flow-line')[1], ease(p, .41 + .19 * i, .57 + .19 * i));
    });
    revealParts(view.all(`${to} > text`), p, .79, .94);
  } },
];

export const asymmetricPauses = [
  { time: 28, label: 'The box is locked. Who can open it?' },
  { time: 36.5, label: 'Eve’s spare lock fails' },
];
