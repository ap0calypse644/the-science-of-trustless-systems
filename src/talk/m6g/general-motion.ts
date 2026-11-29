import { ease, fade, mix, move, type Hold } from '../m5f/motion';
import { arrive, draw, layers, opening } from '../m6b/motion';
import { text } from './art';
import { generalStills } from './general';
import { wireCircuits } from './reduction-motion';

const [oneProof, workflow, generalSystem] = generalStills;
const counting = opening(oneProof, '61-counter-opening',
  text(800, 206, 'Sudoku rounds', 'annotation muted') + '<g data-round-count="1">' + text(225, 317, '1', 'large public-text') + '</g>');
const workflowMotion = layers(oneProof, workflow);
const returnMotion = layers(workflow, generalSystem);

export const generalHolds: readonly Hold[] = [
  { time: 0, label: 'Recap one Sudoku round', still: counting },
  { time: 6, label: 'Can Alice send one proof?', still: oneProof, motion(view, p) {
    view.animateStill(oneProof);
    view.all('[data-round-count]').slice(1).forEach((counter, i) =>
      arrive(counter, ease(p, .08 + i * .07, .18 + i * .065), -25, 0));
    view.all('[data-round-count] .flow').forEach((wire, i) =>
      draw(wire, ease(p, .025 + Math.floor(i / 2) * .07, .12 + Math.floor(i / 2) * .065)));
    const alice = ease(p, .34, .61);
    const charlie = ease(p, .36, .63);
    arrive(view.one('[data-character="alice"]'), alice, -38, 6);
    arrive(view.one('[data-character="charlie"]'), charlie, 40, 10);
    const shake = 8 * Math.sin(charlie * Math.PI * 3) * Math.sin(charlie * Math.PI);
    view.one('[data-character="charlie"] [data-part="head"]').style.rotate = shake.toFixed(2) + 'deg';
    fade(view.one('svg > .rule'), ease(p, .36, .62));
    view.all('svg > .annotation').slice(1).forEach((label) => fade(label, ease(p, .39, .64)));
    arrive(view.one('svg > g:has(.bubble-text)'), ease(p, .66, .93), 0, 22);
  } },
  { time: 19, label: 'Only the proof goes to Charlie', still: workflow, motion(view, p) {
    view.show('motion-61-workflow', workflowMotion);
    const clear = ease(p, 0, .23);
    move(view.one('[data-from-frame]'), 0, -34 * clear, 1 - clear);
    const shared = view.one('[data-public-inputs]');
    arrive(shared, ease(p, .11, .33), 0, -16);
    shared.querySelectorAll<SVGElement>('path').forEach((wire, i) =>
      draw(wire, i < 5 ? ease(p, .18, .41) : ease(p, .34, .55)));
    const [alice, charlie] = view.all('[data-to-frame] > [data-view]');
    alice.querySelectorAll<SVGElement>('[data-character], :scope > .annotation').forEach((node) =>
      arrive(node, ease(p, .12, .37), -30, 0));
    charlie.querySelectorAll<SVGElement>('[data-character], :scope > .annotation').forEach((node) =>
      arrive(node, ease(p, .16, .41), 30, 0));
    arrive(view.one('[data-private-witness]'), ease(p, .25, .49), -42, -19);
    view.all('[data-view="alice"] > .flow').forEach((wire) => draw(wire, ease(p, .39, .56)));
    view.all('[data-view="alice"] > rect, [data-view="alice"] > .private-text')
      .forEach((node) => arrive(node, ease(p, .45, .59)));
    const send = ease(p, .56, .79);
    const settle = ease(p, .82, .98);
    const proof = view.one('[data-transmitted] > g');
    move(proof, mix(-182, 201, send) * (1 - settle), -27 * Math.sin(send * Math.PI), ease(p, .54, .63));
    view.all('[data-transmitted] > .flow').forEach((wire) => draw(wire, send));
    arrive(view.one('[data-transmitted] > text'), ease(p, .80, .97));
    view.all('[data-view="verifier"] > rect, [data-view="verifier"] > .valid-text')
      .forEach((node) => arrive(node, ease(p, .78, .94), 0, 16));
  } },
  { time: 30, label: 'Six applications, one proof system', still: generalSystem, motion(view, p) {
    view.show('motion-61-six-applications', returnMotion);
    const leave = ease(p, .01, .30);
    move(view.one('[data-from-frame]'), 0, 44 * leave, 1 - leave);
    view.all('[data-application] > [data-application-icon], [data-application] > text').forEach((node, i) =>
      arrive(node, ease(p, .12 + Math.floor(i / 2) * .048, .33 + Math.floor(i / 2) * .052), 0, 21));
    arrive(view.one('[data-to-frame] > .annotation'), ease(p, .28, .55), 0, 17);
    wireCircuits(view, p);
    // The framework's horizontal output arrow appears after the six incoming wires.
    view.all('[data-to-frame] > .flow').slice(-2).forEach((wire) => draw(wire, ease(p, .87, .97)));
    view.all('[data-to-frame] > g[transform], [data-to-frame] > text.small').forEach((output) =>
      arrive(output, ease(p, .87, .99), -37, 0));
  } },
];
