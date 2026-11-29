import { ease, fade, mix, move, pose, type Hold } from '../m5f/motion';
import { svgArt, withArt } from '../m6a/art';
import { arrive, draw, layers, opening } from '../m6b/motion';
import { floor, text } from './art';
import { duelStills } from './duel';
import { scholar, scholarName } from './scholars';

const [challenge, work, verification, tally, result] = duelStills;

const challengeOpening = opening(challenge, '55-contest-opening',
  text(800, 215, 'Italy, 1535', 'statement gold-text') + floor(287, 1321, 718)
  + scholar('Tartaglia', 'think', 534, 419, 1.69)
  + scholar('Fior', 'offer', 1097, 419, 1.69, true)
  + scholarName('Tartaglia', 534, 777) + scholarName('Fior', 1097, 777));

const workMotion = withArt(work, `${svgArt(work)}
  <g data-thinking>${scholar('Tartaglia', 'think', 378, 416, 1.36)}</g>
  <g data-rolling-parchment>
    <path class="paper" d="M-91-19Q-11-27 91-14L95 28Q11 33-85 26Z"/>
    <path class="ink-line" d="M89-11q-17 8-10 23l14 12m-154-33 127 8"/>
  </g>`);
const closeMotion = layers(tally, result);
const durationFractions = [[.035, .21], [.26, .405], [.43, .54], [.555, .64]] as const;

export const duelHolds: readonly Hold[] = [
  { time: 0, label: 'Italy, 1535', still: challengeOpening },
  { time: 7, label: 'Fior offers thirty problems', still: challenge, motion(view, p) {
    view.animateStill(challenge);
    const deliver = ease(p, .12, .78);
    pose(view.one('[data-problem-stack]'), mix(988, 840, deliver),
      mix(501, 467, deliver) - 27 * Math.sin(Math.PI * deliver), mix(.64, 1, deliver), mix(8, -9, deliver));
    fade(view.one('[data-problem-stack]'), ease(p, .07, .29));
    move(view.one('[data-scholar="Fior"]'), -9 * Math.sin(Math.PI * deliver), 0);
  } },
  { time: 24, label: 'Tartaglia discovers and seals the method', still: work, motion(view, p) {
    view.show('motion-55-seal-method', workMotion);
    const desk = ease(p, 0, .23);
    const thought = ease(p, .34, .48);
    move(view.one('[data-thinking]'), 156 * (1 - desk), 0, 1 - thought);
    fade(view.one('svg > [data-scholar="Tartaglia"]'), thought);
    arrive(view.one('[data-desk]'), desk, 95, 24);
    const idea = ease(p, .24, .405);
    arrive(view.one('[data-realization]'), idea, 0, 27);
    const pen = view.one('[data-desk] > .ink-line:last-child');
    const write = ease(p, .42, .62);
    const shake = 6 * Math.sin(write * 6 * Math.PI) * Math.sin(Math.PI * write);
    pen.setAttribute('transform', `translate(${18 * Math.sin(Math.PI * write)} 0) rotate(${shake} 538 494)`);
    fade(pen, ease(p, .38, .51));
    draw(view.one('[data-desk] .light-line'), ease(p, .43, .61));
    const chest = view.one('[data-locked-formula]');
    arrive(chest, ease(p, .58, .75), 76, 16);
    fade(view.one('[data-locked-formula] > .paper'), ease(p, .82, .90));
    fade(view.one('[data-locked-formula] > .ink-line:nth-child(2)'), ease(p, .82, .90));
    const lock = ease(p, .83, .95);
    view.all('[data-locked-formula] > .gold, [data-locked-formula] > .ink-line:last-child')
      .forEach((part) => arrive(part, lock, 0, -31));
    const roll = ease(p, .64, .86);
    const parchment = view.one('[data-rolling-parchment]');
    pose(parchment, mix(674, 1196, roll), mix(524, 520, roll) - 77 * Math.sin(Math.PI * roll),
      mix(1.03, .55, roll), mix(-3, 16, roll));
    fade(parchment, ease(p, .61, .67) * (1 - ease(p, .82, .90)));
    const labels = view.all('svg > .voice');
    arrive(labels[0], ease(p, .10, .28) * (1 - .8 * Math.sin(Math.PI * roll)), 0, 14);
    arrive(labels[1], ease(p, .90, .98), 0, 16);
    fade(labels[2], desk);
  } },
  { time: 32, label: 'Check the first solution by substitution', still: verification, motion(view, p) {
    view.animateStill(verification);
    const slide = ease(p, .035, .47);
    pose(view.one('[data-locked-formula]'), mix(1196, 1224, slide), mix(548, 508, slide), mix(1.11, .86, slide));
    arrive(view.one('svg > .voice'), ease(p, .34, .54), 0, 16);
    const lines = view.all('[data-duel-example] > text');
    arrive(lines[0], ease(p, .13, .35), -65, 0);
    arrive(lines[1], ease(p, .37, .58), 0, 28);
    arrive(lines[2], ease(p, .65, .87), 0, 30);
  } },
  { time: 42, label: 'Illustrative answers and the reported 30/30', still: tally, motion(view, p) {
    view.animateStill(tally);
    const transition = ease(p, 0, .35);
    pose(view.one('[data-locked-formula]'), mix(1224, 1195, transition), mix(508, 672, transition), mix(.86, .69, transition));
    view.all('[data-duel-example]').forEach((row, index) => {
      const [start, end] = durationFractions[index];
      arrive(row, ease(p, start, end), index ? -50 : 126, index ? 8 : 26);
      fade(view.all('[data-duel-example] > .blue-text')[index], ease(p, start + .04, end));
    });
    const tallyLabel = view.one('[data-duel-tally]');
    const total = 1 + Math.floor(29 * ease(p, .25, .91));
    view.one('[data-duel-tally] > .claim').textContent = `${total}/30`;
    arrive(tallyLabel, ease(p, .11, .35), 0, 18);
  } },
  { time: 52, label: 'The method stays sealed', still: result, motion(view, p) {
    view.show('motion-55-close-duel', closeMotion);
    fade(view.one('[data-from-frame] [data-locked-formula]'), 0);
    const clear = ease(p, .025, .32);
    move(view.one('[data-from-frame]'), -82 * clear, -57 * clear, 1 - clear);
    const enter = ease(p, .23, .69);
    const settle = ease(p, .12, .62);
    pose(view.one('[data-to-frame] [data-locked-formula]'), mix(1195, 802, settle), mix(672, 559, settle), mix(.69, .94, settle));
    view.all('[data-to-frame] > [data-scholar], [data-to-frame] > .voice').forEach((node, i) =>
      arrive(node, enter, i % 2 ? 185 : -185, 10));
    fade(view.one('[data-to-frame] > .scene-floor'), enter);
    view.all('[data-to-frame] > .handwritten').forEach((line, i) =>
      arrive(line, ease(p, .66 + i * .12, .83 + i * .13), 0, 18));
  } },
];
