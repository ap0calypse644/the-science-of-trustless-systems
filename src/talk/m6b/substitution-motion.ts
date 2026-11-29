import { ease, fade, mix, move, type Hold } from '../m5f/motion';
import { svgArt } from '../m6a/art';
import { text } from './art';
import { alphabet, substitution } from './examples';
import { arrive, draw, layers, opening, zoom } from './motion';
import { substitutionStills } from './substitution';

const [shuffle, keyspace, joke] = substitutionStills;
const factors = [
  [615, '26'], [685, '×'], [755, '25'], [825, '×'],
  [895, '…'], [965, '×'], [1026, '1'],
] as const;
const openingArt = `<g data-aligned-start>${svgArt(shuffle)}</g>`;
const keyspaceMotion = layers(shuffle, keyspace, `<g data-factors>${factors.map(([x, label]) =>
  text(x, 256, label, 'equation')).join('')}</g>`);
const jokeMotion = layers(keyspace, joke);
const origins = Array.from(substitution, (letter) => alphabet.indexOf(letter));

export const substitutionHolds: readonly Hold[] = [
  { time: 0, label: 'Aligned alphabets', still: opening(shuffle, '37-aligned-opening', openingArt) },
  { time: 7.5, label: 'The shuffled alphabet', still: shuffle, motion(view, p) {
    view.animateStill(shuffle);
    const takeoff = (origin: number) => .085 + origin * .024;
    const reference = ease(p, .85, .99);
    view.all('[data-strip="aligned"] [data-position]').forEach((node, i) => {
      const lifted = ease(p, takeoff(i) - .065, takeoff(i));
      fade(node, 1 - lifted * (1 - reference));
    });
    const tiles = view.all('[data-strip="ciphertext"] [data-position]');
    tiles.forEach((node, destination) => {
      const origin = origins[destination];
      const launch = takeoff(origin);
      const travel = ease(p, launch, launch + .198);
      const appear = ease(p, launch - .065, launch);
      const arch = (14 + origin % 4 * 10) * Math.sin(Math.PI * travel);
      move(node, (origin - destination) * 45 * (1 - travel), -173 * (1 - travel) - arch, appear);
      const rect = node.querySelector('rect')!;
      rect.setAttribute('class', travel < .26 && !'QWE'.includes(substitution[destination]) ? 'neutral'
        : 'QWE'.includes(substitution[destination]) ? 'gold-tile' : 'violet-tile');
    });
    fade(view.one('[data-strip="ciphertext"] > .label'), ease(p, .51, .68));
    view.all('[data-flying-letter]').forEach((node, i) => draw(node, ease(p, .79 + .022 * i, .93 + .028 * i)));
    view.all('svg.art > .strong').forEach((node, i) => arrive(node, ease(p, .77 + i * .04, .90 + i * .04), 0, 14));
    const cheer = ease(p, .66, .89);
    move(view.one('[data-character="alice"]'), 23 * (1 - cheer), -19 * Math.sin(Math.PI * cheer), cheer);
  } },
  { time: 14, label: 'The size of the keyspace', still: keyspace, motion(view, p) {
    view.show('motion-37-keyspace', keyspaceMotion);
    const clear = ease(p, .02, .29);
    move(view.one('[data-from-frame]'), 0, 43 * clear, 1 - clear);
    const [factor, result] = view.all('[data-to-frame] > .equation');
    fade(factor, ease(p, .77, .90));
    view.all('[data-factors] > text').forEach((node, i) => arrive(node, ease(p, .12 + i * .06, .23 + i * .06), 0, 23));
    fade(view.one('[data-factors]'), 1 - ease(p, .77, .90));
    draw(view.one('[data-to-frame] > path.guide'), ease(p, .32, .62));
    const count = ease(p, .48, .69);
    arrive(result, count, 0, 31);
    zoom(result, mix(.80, 1, count), 800, 408);
    fade(view.one('[data-to-frame] > .caption'), ease(p, .60, .73));
    view.all('[data-to-frame] > :is(.rail, .subtitle, rect, .glyph)').forEach((node) => arrive(node, ease(p, .68, .94), 0, 19));
    draw(view.all('[data-to-frame] > path.guide')[1], ease(p, .77, .97));
  } },
  { time: 22, label: 'Try brute-forcing that', still: joke, motion(view, p) {
    view.show('motion-37-scraps', jokeMotion);
    const clear = ease(p, .06, .31);
    move(view.one('[data-from-frame]'), 0, -55 * clear, 1 - clear);
    fade(view.one('[data-to-frame] > .rail'), ease(p, .18, .34));
    const alice = ease(p, .21, .50);
    move(view.one('[data-to-frame] [data-character="alice"]'), -67 * (1 - alice), -32 * Math.sin(Math.PI * alice), alice);
    arrive(view.one('[data-to-frame] [data-character="eve"]'), ease(p, .24, .42), 74, 12);
    const [challenge, response] = view.all('[data-to-frame] > g:has(> .dialogue)');
    arrive(challenge, ease(p, .31, .49), 0, 19);
    view.all('[data-to-frame] > g:has(.scrap)').forEach((node, i) => {
      const falls = ease(p, .40 + i * .092, .59 + i * .092);
      move(node, (i - 1.5) * 93 * (1 - falls), -183 * (1 - falls) - 11 * Math.sin(Math.PI * falls), falls);
    });
    arrive(response, ease(p, .76, .98), 0, 18);
  } },
];
