import { ease, fade, mix, move, pose, type Hold, type View } from '../m5f/motion';
import { arrive, draw, layers } from '../m6b/motion';
import { reductionStills } from './reduction';

const [applications, predicates, circuits, relation, reducibility] = reductionStills;
const predicateMotion = layers(applications, predicates);
const circuitMotion = layers(predicates, circuits);
const relationMotion = layers(circuits, relation);
const definitionMotion = layers(relation, reducibility);

export function wireCircuits(view: View, p: number): void {
  view.all('[data-to-frame] [data-circuit]').forEach((circuit, i) => {
    const build = ease(p, .22 + i * .065, .48 + i * .054);
    fade(circuit, build);
    circuit.querySelectorAll<SVGElement>('.flow').forEach((wire) => draw(wire, build));
  });
  const collect = ease(p, .71, .89);
  view.all('[data-to-frame] > .rule, [data-to-frame] > .flow').forEach((wire) => draw(wire, collect));
  arrive(view.one('[data-to-frame] [data-proof-framework]'), ease(p, .82, .97), 0, 20);
}

export const reductionHolds: readonly Hold[] = [
  { time: 0, label: 'Six applications', still: applications },
  { time: 7, label: 'Illustrative predicates', still: predicates, motion(view, p) {
    view.show('motion-58-predicates', predicateMotion);
    view.all('[data-from-frame] [data-application-icon]').forEach((node) => fade(node, 0));
    view.all('[data-from-frame] [data-application]').forEach((application, i) => {
      const clear = ease(p, .05 + i * .078, .26 + i * .078);
      application.querySelectorAll<SVGElement>(':scope > text').forEach((label) => move(label, 0, -12 * clear, 1 - clear));
    });
    view.all('[data-to-frame] [data-application] > text').forEach((label, i) =>
      arrive(label, ease(p, .23 + i * .08, .43 + i * .08), 0, 17));
    fade(view.one('[data-from-frame] > .handwritten'), 1 - ease(p, .04, .35));
    arrive(view.one('[data-to-frame] > .annotation'), ease(p, .77, .97));
  } },
  { time: 17, label: 'Distinct circuits, common proof framework', still: circuits, motion(view, p) {
    view.show('motion-58-circuits', circuitMotion);
    view.all('[data-from-frame] [data-application-icon]').forEach((node) => fade(node, 0));
    fade(view.one('[data-from-frame]'), 1 - ease(p, .04, .31));
    view.all('[data-to-frame] [data-application-icon]').forEach((icon, i) => {
      const travel = ease(p, .05 + i * .052, .32 + i * .047);
      pose(icon, mix(300 + 500 * (i % 3), 170 + i * 252, travel),
        mix(i < 3 ? 276 : 553, 218, travel) - 21 * Math.sin(Math.PI * travel), mix(1, .62, travel));
    });
    view.all('[data-to-frame] [data-application] > text').forEach((label, i) =>
      arrive(label, ease(p, .23 + i * .05, .42 + i * .055), 0, 10));
    arrive(view.one('[data-to-frame] > .annotation'), ease(p, .31, .60), 0, 13);
    wireCircuits(view, p);
  } },
  { time: 26, label: 'Public inputs and a private witness', still: relation, motion(view, p) {
    view.show('motion-58-relation', relationMotion);
    const leave = ease(p, .02, .26);
    move(view.one('[data-from-frame]'), 0, -40 * leave, 1 - leave);
    arrive(view.one('[data-public-input]'), ease(p, .16, .47), -85, -20);
    arrive(view.one('[data-private-witness]'), ease(p, .25, .56), 85, -20);
    view.all('[data-to-frame] > .flow').forEach((part) => draw(part, ease(p, .42, .65)));
    view.all('[data-to-frame] > text').forEach((line, i) =>
      arrive(line, ease(p, .53 + i * .13, .72 + i * .13), 0, 18));
  } },
  { time: 33, label: 'Reducibility', still: reducibility, motion(view, p) {
    view.show('motion-58-reducibility', definitionMotion);
    const leave = ease(p, .04, .31);
    move(view.one('[data-from-frame]'), 0, -34 * leave, 1 - leave);
    view.all('[data-to-frame] > text').forEach((line, i) =>
      arrive(line, ease(p, .25 + i * .17, .53 + i * .21), 0, 26));
    draw(view.one('[data-to-frame] > .rule'), ease(p, .40, .70));
  } },
];
