import { character } from '../../illustration/character';
import { ease, fade, mix, move, type Hold } from '../m5f/motion';
import { message, paper, text } from './art';
import { plaintext } from './examples';
import { arrive, draw, layers, opening, zoom } from './motion';
import { rotorStills } from './rotors';

const [fixed, turning, assembly, reveal] = rotorStills;
const sourceArt = `<g data-plain-source>${paper(98, 192, 1197, 381)}
  ${text(152, 268, 'Plaintext', 'subtitle start')}${message(152, 324, plaintext, 'cleartext blue-letters')}</g>`;
const source = opening(fixed, '40-plaintext-opening', sourceArt);
const liftLetters = layers(source, fixed);
const stepWheel = layers(fixed, turning);
const assemble = layers(turning, assembly, `<g data-medieval-alice>${character('alice', {
  x: 263, y: 532, scale: 1.33, headwear: 'plume', pose: 'hold',
})}</g>`);
const closeCase = layers(assembly, reveal);

const occurrences = plaintext.map((line, row) => ({ row, column: line.indexOf('E') }));
const partOrigins = [[543, 296], [752, 260], [963, 301], [1110, 405]];
const partScales = [.83, .84, .85, 1];
const installedPositions = [[871, 375], [978, 375], [1085, 375], [1147, 722]];

export const rotorHolds: readonly Hold[] = [
  { time: 0, label: 'Five letters from the plaintext', still: source },
  { time: 6.5, label: 'One fixed substitution', still: fixed, motion(view, p) {
    view.show('motion-40-lift', liftLetters);
    const fileAway = ease(p, .32, .62);
    move(view.one('[data-plain-source]'), -55 * fileAway, -47 * fileAway, 1 - fileAway);
    const lines = view.all('[data-plain-source] .message-line') as readonly SVGTextElement[];
    view.all('[data-letter-row="input"] [data-slot]').forEach((node, i) => {
      const { row, column } = occurrences[i];
      const origin = lines[row].getStartPositionOfChar(column);
      const x = origin.x + lines[row].getSubStringLength(column, 1) / 2;
      const shift = ease(p, .085 + .036 * i, .39 + .041 * i);
      const fadeIn = ease(p, .065 + .036 * i, .125 + .036 * i);
      const target = 400 + i * 185;
      move(node, (x - target) * (1 - shift), (origin.y - 379) * (1 - shift) - 57 * Math.sin(Math.PI * shift), fadeIn);
      zoom(node, mix(.38, 1, shift), target, 379);
    });
    arrive(view.one('[data-to-frame] > .subtitle'), ease(p, .51, .71), 0, -20);
    view.all('[data-to-frame] > path.guide').forEach((node, i) => draw(node, ease(p, .55 + .044 * i, .70 + .046 * i)));
    view.all('[data-letter-row="output"] [data-slot]').forEach((node, i) =>
      arrive(node, ease(p, .66 + .042 * i, .78 + .042 * i), 0, -29));
    arrive(view.one('[data-to-frame] > .caption'), ease(p, .85, .98), 0, 15);
  } },
  { time: 15, label: 'A different mapping after each step', still: turning, motion(view, p) {
    view.show('motion-40-turning', stepWheel);
    const reset = ease(p, 0, .24);
    move(view.one('[data-from-frame]'), 0, 34 * reset, 1 - reset);
    move(view.one('[data-to-frame] [data-letter-row="input"]'), 0, 130 * (1 - reset), reset);
    const wheel = view.one('[data-toy-wheel]');
    const advances = Math.max(0, Math.min(5, (p - .19) / .65 * 5));
    const slot = Math.floor(advances);
    const turn = ease(advances - slot, .08, .54);
    wheel.setAttribute('transform', `translate(770 451) rotate(${72 * (slot + turn)})`);
    fade(wheel, ease(p, .09, .34));
    view.all('[data-to-frame] [data-letter-row="input"] rect').forEach((node, i) =>
      node.setAttribute('class', i === slot && p >= .19 ? 'violet-tile' : 'blue-tile'));
    view.all('[data-to-frame] [data-letter-row="output"] [data-slot]').forEach((node, i) => {
      const output = ease(advances, i + .59, i + .92);
      move(node, (770 - (400 + i * 185)) * (1 - output), -183 * (1 - output), output);
    });
    view.all('[data-to-frame] > .caption').forEach((node, i) => arrive(node, ease(p, i === 2 ? .24 : .15, i === 2 ? .49 : .37), 0, 15));
    arrive(view.one('[data-to-frame] [data-character="eve"]'), ease(p, .72, .93), 48, 20);
  } },
  { time: 22.5, label: 'Metal wheels, keys and cabinet', still: assembly, motion(view, p) {
    view.show('motion-40-parts', assemble);
    const retire = ease(p, .02, .38);
    view.all('[data-from-frame] > :not([data-toy-wheel])').forEach((node) => move(node, 0, 35 * retire, 1 - retire));
    const metal = ease(p, .23, .56);
    const toy = view.one('[data-from-frame] [data-toy-wheel]');
    move(toy, -17 * metal, -191 * metal, 1 - ease(p, .26, .62));
    zoom(toy, 1 - .25 * metal, 770, 451);
    const [first, second, third, wires, operator] = view.all('[data-to-frame] > g');
    [first, second, third, wires].forEach((node, i) => {
      const spread = ease(p, .28 + .047 * i, .66 + .061 * i);
      arrive(node, spread, 770 - partOrigins[i][0], 451 - partOrigins[i][1]);
    });
    const base = ease(p, .20, .69);
    view.all('[data-to-frame] > :is(.casing, .metal, .dark-metal, .wood-side)').forEach((node, i) =>
      arrive(node, ease(base, i * .08, .68 + i * .07), 0, 72));
    view.all('[data-to-frame] > .key-face').forEach((node, i) =>
      arrive(node, ease(p, .49 + (i % 8) * .032, .67 + (i % 8) * .032), 0, -43));
    draw(view.one('[data-to-frame] > .template'), ease(p, .66, .95));
    const alice = ease(p, .33, .69);
    move(view.one('[data-medieval-alice]'), 0, -16 * alice, ease(p, .10, .27) * (1 - alice));
    arrive(operator, alice, 0, 16);
  } },
  { time: 29, label: 'The Enigma cabinet', still: reveal, motion(view, p) {
    view.show('motion-40-cabinet', closeCase);
    const lock = ease(p, .06, .63);
    view.all('[data-from-frame] > g').slice(0, 4).forEach((node, i) => {
      const q = ease(p, .02 + .05 * i, .49 + .05 * i);
      const [fromX, fromY] = partOrigins[i];
      const [toX, toY] = installedPositions[i];
      node.setAttribute('transform', `translate(${mix(fromX, toX, q)} ${mix(fromY, toY, q)}) scale(${partScales[i] * (1 - .55 * q)})`);
      fade(node, 1 - ease(p, .35 + .047 * i, .51 + .047 * i));
    });
    view.all('[data-from-frame] > :not(g)').forEach((node) => move(node, 126 * lock, -37 * lock, 1 - ease(p, .24, .54)));
    fade(view.one('[data-from-frame] [data-radio-operator]'), 0);
    const person = ease(p, .03, .76);
    const alice = view.one('[data-to-frame] [data-radio-operator]');
    alice.setAttribute('transform', `translate(${mix(263, 314, person)} ${mix(532, 494, person)}) scale(${mix(1.33, 1.49, person)})`);
    const box = view.one('[data-enigma-machine]');
    const formed = ease(p, .27, .82);
    box.setAttribute('transform', `translate(${mix(395, 535, lock)} ${mix(269, 172, lock)}) scale(${mix(.90, 1.08, lock)})`);
    fade(box, formed);
    view.all('[data-to-frame] > text').forEach((node, i) => arrive(node, ease(p, .68 + i * .09, .88 + i * .095), 0, 17));
  } },
];
