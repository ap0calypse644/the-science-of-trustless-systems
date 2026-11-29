import { svgArt, withArt } from '../m6a/art';
import { ease, fade, mix, move, pose, type Hold } from '../m5f/motion';
import { arrive, draw, layers, opening } from '../m6b/motion';
import { sudokuStills } from './sudoku';

const [puzzle, rules, four, twelve, distinct, constraints, question] = sudokuStills;
const handoffStart = opening(puzzle, '59-handoff-opening',
  svgArt(puzzle)
    .replace('translate(175 214) scale(', 'translate(789 421) scale(')
    .replace(/(<g data-board="puzzle" transform="translate\(789 421\) scale\()[^)]+/, '$1.135')
    .replace('>Public puzzle</text>', '></text>'));
const rulesMotion = layers(puzzle, rules);
const cellMotion = layers(rules, four);
const nextInput = layers(four, twelve);
const lastQuestion = layers(constraints, question);

export const sudokuHolds: readonly Hold[] = [
  { time: 0, label: 'Charlie brings the puzzle', still: handoffStart },
  { time: 6, label: 'Public puzzle handoff', still: puzzle, motion(view, p) {
    view.animateStill(puzzle);
    const handoff = ease(p, .12, .78);
    pose(view.one('[data-board="puzzle"]'), mix(789, 175, handoff),
      mix(421, 214, handoff) - 28 * Math.sin(handoff * Math.PI), mix(.135, 520 / 486, handoff));
    arrive(view.one('svg > .public-text'), ease(p, .68, .97), 0, 16);
    move(view.one('[data-view="verifier"] [data-character]'), -14 * Math.sin(handoff * Math.PI), 0);
  } },
  { time: 14, label: 'Rows, columns and boxes', still: rules, motion(view, p) {
    view.show('motion-59-rules', rulesMotion);
    const focus = ease(p, .07, .31);
    const original = view.one('[data-from-frame] [data-board]');
    pose(original, 175, mix(214, 287, focus), mix(520, 360, focus) / 486);
    fade(view.one('[data-from-frame]'), 1 - focus);
    view.all('[data-rule-unit]').forEach((unit, i) =>
      arrive(unit, ease(p, .23 + i * .18, .51 + i * .17), 0, 28));
    view.all('[data-to-frame] > text').forEach((line, i) =>
      arrive(line, ease(p, .75 + i * .08, .90 + i * .08), 0, 18));
  } },
  { time: 22, label: 'A blank cell takes 4', still: four, motion(view, p) {
    view.show('motion-59-four', cellMotion);
    const leave = ease(p, .01, .31);
    move(view.one('[data-from-frame]'), 0, -20 * leave, 1 - leave);
    const zoom = ease(p, .08, .48);
    pose(view.one('[data-to-frame] [data-board]'), mix(174, 132, zoom), mix(287, 263, zoom),
      (mix(360, 404, zoom) + 47 * Math.sin(zoom * Math.PI)) / 486);
    fade(view.one('[data-to-frame] [data-board]'), ease(p, .10, .27));
    view.all('[data-to-frame] > .flow').forEach((line) => draw(line, ease(p, .28, .54)));
    view.all('[data-cell-domain] > text').forEach((line, i) =>
      arrive(line, ease(p, .31 + i * .11, .50 + i * .115), 0, 16));
  } },
  { time: 28, label: 'Try 12 and compare the nonzero product', still: twelve, motion(view, p) {
    view.show('motion-59-twelve', nextInput);
    view.all('[data-from-frame] > :not([data-cell-domain]), [data-from-frame] [data-cell-domain] > text:nth-child(-n+2)')
      .forEach((node) => fade(node, 0));
    const clear = ease(p, .04, .25);
    move(view.one('[data-from-frame] [data-cell-domain]'), 0, -22 * clear, 1 - clear);
    view.all('[data-to-frame] [data-cell-domain] > text:nth-child(n+3)').forEach((line, i) =>
      arrive(line, ease(p, .25 + i * .21, .48 + i * .23), 0, 15));
  } },
  { time: 37, label: 'Distinct pair and fixed clue', still: distinct, motion(view, p) {
    view.animateStill(distinct);
    const shift = ease(p, .02, .34);
    pose(view.one('[data-board]'), mix(132, 148, shift), mix(263, 250, shift), mix(404, 438, shift) / 486);
    view.all('[data-distinct-check] > text').forEach((line, i) =>
      arrive(line, ease(p, .11 + i * .13, .28 + i * .16), 0, 18));
    draw(view.one('svg > .rule'), ease(p, .48, .66));
    arrive(view.one('[data-given-check]'), ease(p, .63, .94), 0, 28);
  } },
  { time: 45, label: 'Hundreds of algebraic constraints', still: constraints, motion(view, p) {
    view.animateStill(constraints);
    const back = ease(p, .05, .45);
    pose(view.one('[data-board]'), mix(132, 163, back), mix(234, 251, back), mix(472, 410, back) / 486);
    view.all('svg > .flow').forEach((line) => draw(line, ease(p, .23, .52)));
    view.all('[data-constraint-counts] > text').forEach((line, i) =>
      arrive(line, ease(p, .29 + i * .085, .48 + i * .083), 32, 12));
    arrive(view.one('svg > .handwritten'), ease(p, .77, .97));
  } },
  { time: 53, label: 'Can Alice prove it without revealing the solution?', still: question, motion(view, p) {
    view.show('motion-59-question', lastQuestion);
    const leave = ease(p, .03, .29);
    move(view.one('[data-from-frame]'), 0, -29 * leave, 1 - leave);
    arrive(view.one('[data-view="alice"]'), ease(p, .21, .52), -55, 4);
    arrive(view.one('[data-view="verifier"]'), ease(p, .29, .61), 70, 4);
    fade(view.one('[data-to-frame] > .boundary'), ease(p, .30, .66));
    view.all('[data-to-frame] > .handwritten').forEach((line, i) =>
      arrive(line, ease(p, .61 + i * .15, .79 + i * .18), 0, 18));
  } },
];
