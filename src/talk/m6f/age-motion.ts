import { ease, fade, mix, move, pose, type Hold, type View } from '../m5f/motion';
import { arrive, draw, opening } from '../m6b/motion';
import { ageStills, cast } from './age';

const [request, exposed, claim] = ageStills;

function speakers(view: View, progress: number): void {
  const scale = mix(1.55, 1.19, progress);
  const y = mix(411, 396, progress);
  const left = mix(466, 271, progress);
  const right = mix(1120, 1328, progress);
  view.one('[data-character="alice"]').setAttribute('transform', `translate(${left} ${y}) scale(${scale})`);
  view.one('[data-character="charlie"]').setAttribute('transform', `translate(${right} ${y}) scale(${-scale} ${scale})`);
  view.all('svg > .voice').forEach((node, i) => move(node,
    i ? right - 1328 : left - 271, y + 215 * scale - (396 + 215 * 1.19)));
  const floor = y + 177 * scale;
  view.one('.scene-floor').setAttribute('d', `M${left - 118} ${floor}Q${(left + right) / 2} ${floor - 5} ${right + 118} ${floor}`);
}

export const ageHolds: readonly Hold[] = [
  { time: 0, label: 'Alice approaches the service', still: opening(request, '54-service-opening', cast(466, 1120, 411, 1.55)) },
  { time: 6, label: 'Charlie requests an age check', still: request, motion(view, p) {
    view.animateStill(request);
    const bubbles = view.all('svg > g:has(.bubble-text)');
    arrive(bubbles[0], ease(p, .08, .38), -18, 24);
    const respond = ease(p, .47, .84);
    arrive(bubbles[1], respond, 18, 24);
    const tilt = 9 * Math.sin(Math.PI * respond);
    view.one('[data-character="charlie"] [data-part="head"]').style.rotate = `${tilt.toFixed(2)}deg`;
  } },
  { time: 16, label: 'Five fields on a sample credential', still: exposed, motion(view, p) {
    if (p < .20) {
      view.show('motion-54-clear-dialogue', request.composition);
      view.all('svg > g:has(.bubble-text)').forEach((bubble, i) =>
        move(bubble, i ? 16 * p : -16 * p, -60 * p, 1 - ease(p, .01, .18)));
      return;
    }
    view.animateStill(exposed);
    speakers(view, ease(p, .20, .64));
    const handoff = ease(p, .22, .73);
    const id = view.one('[data-credential]');
    pose(id, mix(572, 800, handoff), mix(484, 469, handoff) - 27 * Math.sin(Math.PI * handoff),
      mix(.12, .96, handoff), -12 * (1 - handoff));
    fade(id, ease(p, .20, .34));
    view.all('[data-id-field]').forEach((field, i) =>
      arrive(field, ease(p, .51 + i * .054, .69 + i * .061), 0, 12));
    arrive(view.one('svg > .handwritten'), ease(p, .82, .98), 0, 18);
  } },
  { time: 29, label: 'Can Alice prove just this?', still: claim, motion(view, p) {
    if (p < .53) {
      view.show('motion-54-withhold-fields', exposed.composition);
      const shift = ease(p, .24, .53);
      const id = view.one('[data-credential]');
      pose(id, mix(800, 438, shift), mix(469, 434, shift), mix(.96, .75, shift));
      fade(id, mix(1, .62, shift));
      view.all('[data-id-field]').forEach((field, i) => {
        const remove = ease(p, .09 + i * .026, .29 + i * .039);
        move(field, -12 * remove, 0, 1 - remove);
      });
      fade(view.one('[data-credential] > .statement'), 1 - ease(p, .12, .35));
      view.all('svg > [data-character], svg > .voice').forEach((node, i) => {
        const exit = ease(p, .13, .36);
        move(node, (i % 2 ? 51 : -51) * exit, 0, 1 - exit);
      });
      fade(view.one('svg > .handwritten'), 1 - ease(p, 0, .22));
      fade(view.one('.scene-floor'), 1 - ease(p, .12, .33));
      return;
    }
    view.animateStill(claim);
    view.all('.redact').forEach((mark) => fade(mark, ease(p, .53, .65)));
    arrive(view.one('[data-age-claim] > text'), ease(p, .55, .79), 25, 0);
    draw(view.one('[data-age-claim] > path'), ease(p, .66, .82));
    arrive(view.one('svg > .handwritten'), ease(p, .81, .97), 0, 20);
  } },
];
