import { ease, fade, mix, move, type Hold } from '../m5f/motion';
import { svgArt } from '../m6a/art';
import { text } from './art';
import { keypresses, sampleInput } from './examples';
import { arrive, draw, layers, opening, zoom } from './motion';
import { enigmaStills, rotorStills } from './rotors';

const [open, trace, presses, recover, settings] = enigmaStills;
const cabinet = rotorStills[3];
const closed = opening(open, '41-cabinet-opening', svgArt(cabinet));
const openLid = layers(closed, open);
const outgoingRail = 'M1442 421H145';
const incomingRail = 'M145 421Q101 421 101 504T145 587H1442';

const traceMotion = layers(open, trace, `<g data-active-signal>
  <defs><mask id="m6b-return-mask" maskUnits="userSpaceOnUse" x="50" y="390" width="1440" height="245">
    <path data-return-mask d="${incomingRail}" stroke="#fff" stroke-width="28"/>
  </mask></defs>
  <path data-outgoing d="${outgoingRail}" class="forward"/>
  <path data-return-route d="${incomingRail}" class="returning" mask="url(#m6b-return-mask)"/>
  <circle data-signal-pulse class="signal-dot" r="11"/>
</g>`);
const repeatMotion = layers(trace, presses);
const recoverMotion = layers(presses, recover,
  `<g data-reset-window>
    <rect x="1269" y="568" width="194" height="76" rx="8" class="step-cell"/>
    ${text(1366, 622, 'AAA', 'code')}
  </g>`);
const settingsMotion = layers(recover, settings);

const contacts = [211, 467, 704, 932, 1188, 1441];

export const enigmaHolds: readonly Hold[] = [
  { time: 0, label: 'The cabinet from the previous slide', still: closed },
  { time: 5.5, label: 'Open cabinet and components', still: open, motion(view, p) {
    view.show('motion-41-lid', openLid);
    const closeIn = ease(p, 0, .47);
    fade(view.one('[data-from-frame] [data-enigma-machine]'), 0);
    view.all('[data-from-frame] > :not([data-enigma-machine])').forEach((node) =>
      move(node, -95 * closeIn, 9 * closeIn, 1 - closeIn));
    const enclosure = view.one('[data-to-frame] [data-enigma-machine]');
    enclosure.setAttribute('transform', `translate(${mix(535, 360, closeIn)} ${mix(172, 170, closeIn)}) scale(${mix(1.08, 1.06, closeIn)})`);
    const hinges = ease(p, .18, .62);
    view.all('[data-to-frame] [data-enigma-machine] > :nth-child(-n+4)').forEach((node) => {
      node.setAttribute('transform', `translate(0 147) scale(1 ${mix(.24, 1, hinges)}) translate(0 -147)`);
    });
    [1, 2, 3].forEach((rotor) => {
      const detail = view.all('[data-to-frame] [data-rotor]')[rotor - 1];
      detail.querySelectorAll<SVGElement>('path').forEach((node) => fade(node, hinges));
    });
    draw(view.one('[data-to-frame] > path.guide'), ease(p, .52, .91));
    view.all('[data-to-frame] > .label').forEach((node, i) =>
      arrive(node, ease(p, .53 + .067 * i, .69 + .068 * i), i < 2 ? -28 : 28, 0));
    arrive(view.one('[data-to-frame] > .caption'), ease(p, .79, .99), 0, 13);
  } },
  { time: 28, label: 'A reaches lamp B', still: trace, motion(view, p) {
    view.show('motion-41-trace', traceMotion);
    const key = view.one('[data-from-frame] [data-key="A"] circle');
    key.setAttribute('class', p >= .045 ? 'gold-tile' : 'key-face');
    const step = ease(p, .12, .26);
    const window = view.one('[data-from-frame] [data-rotor="III"] text');
    window.textContent = step < .50 ? 'A' : 'B';
    move(window, 0, -13 * Math.sin(2 * Math.PI * step), 1 - .75 * Math.sin(Math.PI * step));
    const cutaway = ease(p, .33, .46);
    move(view.one('[data-from-frame]'), 0, -56 * cutaway, 1 - cutaway);
    zoom(view.one('[data-from-frame]'), 1 + .11 * ease(p, .20, .44), 895, 375);
    fade(view.one('[data-to-frame]'), cutaway);

    const forward = ease(p, .45, .68);
    const back = ease(p, .71, .95);
    const rail = view.one('[data-outgoing]') as SVGPathElement;
    const inverse = view.one('[data-return-mask]') as SVGPathElement;
    draw(rail, forward);
    draw(inverse, back);
    const outgoingPoint = rail.getPointAtLength(rail.getTotalLength() * forward);
    const returnPoint = inverse.getPointAtLength(inverse.getTotalLength() * back);
    const dot = view.one('[data-signal-pulse]');
    const point = back > 0 ? returnPoint : outgoingPoint;
    dot.setAttribute('class', back > 0 ? 'signal-dot returning' : 'signal-dot');
    dot.setAttribute('cx', String(point.x));
    dot.setAttribute('cy', String(point.y));
    fade(dot, (1 - ease(p, .94, .99)) * ease(p, .446, .463));
    view.all('[data-to-frame] [data-signal-path] > .forward').forEach((node, i) => fade(node, i === 0 ? .18 + .82 * ease(p, .92, .99) : forward));
    view.all('[data-to-frame] [data-signal-path] > .returning').forEach((node, i) => fade(node, i === 0 ? .18 + .82 * ease(p, .94, .99) : back));
    view.all('[data-contact]').forEach((node, i) => {
      const [inBox, outBox] = node.querySelectorAll<SVGElement>('rect');
      const [inLetter, outLetter] = node.querySelectorAll<SVGElement>('text');
      const inShown = ease(contacts[i] - outgoingPoint.x, -20, 24);
      const outShown = back > 0 ? ease(returnPoint.x - contacts[i], -30, i === 5 ? 1 : 17) : 0;
      [inBox, inLetter].forEach((part) => fade(part, inShown));
      [outBox, outLetter].forEach((part) => fade(part, outShown));
    });
  } },
  { time: 45, label: 'Five presses, five lamps', still: presses, motion(view, p) {
    view.show('motion-41-presses', repeatMotion);
    const reset = ease(p, 0, .15);
    move(view.one('[data-from-frame]'), 0, -44 * reset, 1 - reset);
    view.all('[data-to-frame] > text, [data-presses] > text').forEach((node) => arrive(node, ease(p, .09, .20), 0, 18));
    const pressesDone = Math.max(0, Math.min(5, (p - .14) * 5 / .82));
    view.all('[data-press]').forEach((node, i) => {
      const phase = pressesDone - i;
      const [key, windows, lamp] = node.querySelectorAll<SVGTextElement>('.strong');
      const tile = node.querySelector<SVGRectElement>('rect')!;
      const light = node.querySelector<SVGCircleElement>('circle')!;
      const strike = ease(phase, .04, .19);
      const step = ease(phase, .26, .56);
      const lit = ease(phase, .66, .93);
      arrive(node.querySelector<SVGTextElement>('.label')!, strike, 0, -15);
      arrive(key, strike, 0, -18);
      arrive(tile, strike, 0, -18);
      windows.textContent = phase < .47 ? (keypresses[i - 1]?.[0] ?? 'AAA') : keypresses[i][0];
      move(windows, 0, -16 * Math.sin(step * Math.PI * 2), strike * (1 - .60 * Math.sin(step * Math.PI)));
      zoom(light, mix(.75, 1, lit), 424 + i * 228, 703);
      fade(light, lit);
      fade(lamp, lit);
      tile.setAttribute('class', phase > .15 && phase < .55 ? 'violet-tile' : 'step-cell');
    });
  } },
  { time: 56, label: 'Bob recovers the message', still: recover, motion(view, p) {
    view.show('motion-41-recover', recoverMotion);
    const close = ease(p, 0, .26);
    move(view.one('[data-from-frame]'), 0, 65 * close, 1 - close);
    arrive(view.one('[data-to-frame] [data-radio-operator="alice"]'), ease(p, .12, .33), -52, 13);
    arrive(view.one('[data-to-frame] [data-radio-operator="bob"]'), ease(p, .15, .36), 52, 13);
    const reset = ease(p, .29, .45);
    const window = view.one('[data-reset-window]');
    window.querySelector('text')!.textContent = reset >= .49 ? 'AAA' : 'AAF';
    move(window, 0, -17 * Math.sin(2 * Math.PI * reset), ease(p, .20, .30) * (1 - ease(p, .68, .81)));
    draw(view.one('[data-to-frame] > .guide'), ease(p, .32, .62));
    const send = ease(p, .36, .72);
    const archive = ease(p, .81, .98);
    view.all('[data-to-frame] > :is(rect.gold-tile, .strong)').forEach((node) => {
      move(node, mix(-469, 411, send) * (1 - archive),
        (45 * (1 - send) - 25 * Math.sin(Math.PI * send)) * (1 - archive), ease(p, .34, .45));
    });
    arrive(view.one('[data-to-frame] [data-character="eve"]'), ease(p, .47, .69), 0, 40);
    arrive(view.one('[data-to-frame] > g:has(> .dialogue)'), ease(p, .56, .76), 0, 17);
    const [alice, bob] = view.all('[data-to-frame] > .caption');
    const recovered = ease(p, .75, .95);
    bob.textContent = `Bob recovers ${sampleInput.slice(0, Math.floor(recovered * sampleInput.length))}`;
    arrive(alice, ease(p, .23, .40), 0, 17);
    arrive(bob, ease(p, .76, .91), 0, 17);
    fade(view.one('[data-to-frame] > .small'), ease(p, .70, .87));
  } },
  { time: 65, label: 'Matching settings', still: settings, motion(view, p) {
    view.show('motion-41-settings', settingsMotion);
    const exit = ease(p, 0, .28);
    move(view.one('[data-from-frame]'), 0, 98 * exit, 1 - exit);
    view.all('[data-to-frame] > .subtitle').forEach((node, i) =>
      arrive(node, ease(p, .11, .33), i ? 68 : -102, -35));
    view.all('[data-setting]').forEach((row, i) => {
      const q = ease(p, .27 + i * .109, .45 + i * .116);
      const [from, to] = row.querySelectorAll<SVGRectElement>('rect');
      const [label, alice, bob, equal] = row.querySelectorAll<SVGTextElement>('text');
      [from, alice].forEach((node) => arrive(node, q, -109, -21));
      [to, bob].forEach((node) => arrive(node, q, 101, -21));
      fade(label, q);
      fade(equal, ease(q, .51, 1));
      fade(row.querySelector<SVGPathElement>('path')!, q);
    });
  } },
];
