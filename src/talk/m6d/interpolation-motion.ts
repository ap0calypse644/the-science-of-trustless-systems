import { TIME_EPSILON, type Checkpoint } from '../../engine/checkpoints';
import type { AnimatedScene } from '../../engine/playback';
import { ease } from '../m5f/motion';
import { interpolationStills } from './interpolation';

export const interpolationBeats = [
  { time: 5, label: 'One bold cubic' },
  { time: 15, label: 'One point, eight alternatives' },
  { time: 27, label: 'Two points, six alternatives' },
  { time: 39, label: 'Three points, four alternatives' },
  { time: 48, label: 'Four points determine one curve' },
  { time: 59, label: 'Seven points on the curve' },
  { time: 68, label: 'Five points still determine the curve' },
] as const satisfies readonly Checkpoint[];

const markerStarts = [0, 6.2, 18.7, 30.7, 42.7] as const;
const fanStarts = [0, 7.7, 20.1, 32.1] as const;

// Clip the already styled path in its own stroke box. The dotted patterns and
// exact Bézier geometry are the same while drawing and at the review holds.
function reveal(path: SVGPathElement, progress: number): void {
  if (progress >= 1) {
    path.removeAttribute('style');
  } else {
    const clip = `clip-path: inset(0 ${(100 * (1 - progress)).toFixed(4)}% 0 0) stroke-box`;
    path.setAttribute('style', progress === 0 ? `${clip}; visibility: hidden` : clip);
  }
}

function fade(node: SVGElement, opacity: number): void {
  node.setAttribute('style', `opacity: ${opacity.toFixed(4)}`);
}

type Fan = 'include' | 'omit';

export const interpolationScene: AnimatedScene = {
  duration: interpolationBeats.at(-1)!.time,
  checkpoints: [{ time: 0, label: 'Draw the cubic' }, ...interpolationBeats],
  pauseAtCheckpoints: true,
  mount(root) {
    const templates = interpolationStills.map(({ composition }) => {
      const template = document.createElement('template');
      template.innerHTML = composition;
      return template.content.querySelector('svg')!;
    });

    root.append(templates[0].parentElement!.cloneNode(true));
    const canvas = root.querySelector('svg')!;
    const main = canvas.querySelector<SVGPathElement>('[data-main-curve]')!;
    let installed = '0/include/motion-48-draw-cubic';
    let candidates: SVGPathElement[] = [];
    let markers: SVGCircleElement[] = [];
    let captions = [...canvas.querySelectorAll<SVGTextElement>('.board-caption, .rule-line')];

    function frame(index: number, fan: Fan, phase: string): void {
      root.setAttribute('data-m6d-frame', phase);
      const key = `${index}/${fan}/${phase}`;
      if (installed === key) return;
      installed = key;
      const source = templates[index];
      canvas.setAttribute('aria-label', source.getAttribute('aria-label')!);
      const nodes = [...source.querySelector('[data-polynomial-graph]')!.childNodes];
      const pivot = nodes.indexOf(source.querySelector('[data-main-curve]')!);
      const before = nodes.slice(0, pivot).filter((node) =>
        fan === 'include' || !(node instanceof Element && node.hasAttribute('data-alternative')));

      // The bold curve stays attached for the lifetime of this scene. Restore
      // the exact staging siblings at each checkpoint, including their order.
      while (main.previousSibling) main.previousSibling.remove();
      while (main.nextSibling) main.nextSibling.remove();
      main.before(...before.map((node) => node.cloneNode(true)));
      main.after(...nodes.slice(pivot + 1).map((node) => node.cloneNode(true)));
      candidates = [...canvas.querySelectorAll<SVGPathElement>('[data-alternative]')];
      markers = [...canvas.querySelectorAll<SVGCircleElement>('[data-known-x]')];
      captions = [...canvas.querySelectorAll<SVGTextElement>('.board-caption, .rule-line')];
    }

    function clean(): void {
      [...candidates, ...markers, ...captions].forEach((node) => node.removeAttribute('style'));
    }

    return {
      render(time) {
        if (time < interpolationBeats[0].time - TIME_EPSILON) {
          frame(0, 'include', 'motion-48-draw-cubic');
          reveal(main, ease(time, .25, 4.6));
          fade(captions[0], ease(time, 4.25, 4.85));
          return;
        }
        if (main.hasAttribute('style')) main.removeAttribute('style');
        const upcoming = interpolationBeats.findIndex(({ time: at }) => at > time + TIME_EPSILON);
        const index = upcoming < 0 ? interpolationBeats.length - 1 : upcoming - 1;
        const elapsed = time - interpolationBeats[index].time;
        const next = index + 1;
        if (next === interpolationStills.length || elapsed <= .25) {
          frame(index, 'include', interpolationStills[index].id);
          clean();
          return;
        }

        if (next <= 4) {
          const addAt = markerStarts[next];
          if (time < addAt) {
            const clearing = index > 0 && elapsed < 2.55;
            frame(index, clearing ? 'include' : 'omit', clearing ? 'motion-48-clear-fan' : 'motion-48-before-marker');
            markers.forEach((node) => node.removeAttribute('style'));
            captions.forEach((node) => fade(node, 1 - ease(elapsed, .3, 1)));
            candidates.forEach((node, i) => {
              reveal(node, 1);
              fade(node, 1 - ease(elapsed, .6 + i * .065, 1.75 + i * .085));
            });
            return;
          }
          const drawAt = fanStarts[next] ?? Infinity;
          const drawing = time >= drawAt;
          frame(next, drawing ? 'include' : 'omit', drawing ? 'motion-48-draw-fan' : 'motion-48-add-marker');
          markers.slice(0, -1).forEach((node) => node.removeAttribute('style'));
          fade(markers.at(-1)!, ease(time, addAt, addAt + .65));
          captions.forEach((node) => fade(node, ease(time, addAt + .65, addAt + 1.55)));
          candidates.forEach((node, i) => reveal(node, ease(time, drawAt + i * .54, drawAt + 2.2 + i * .56)));
          return;
        }

        if (next === 5) {
          frame(5, 'include', 'motion-48-add-three-points');
          markers.slice(0, 4).forEach((node) => node.removeAttribute('style'));
          markers.slice(4).forEach((node, i) => fade(node, ease(time, 50.0 + i * 2.55, 50.65 + i * 2.55)));
          captions.forEach((node) => fade(node, ease(time, 56.15, 57.2)));
          return;
        }

        const removes = new Map([['-2', 61.2], ['3', 64]]);
        const haveFive = time >= 64.65;
        frame(haveFive ? 6 : 5, 'include', 'motion-48-remove-two-points');
        markers.forEach((node) => {
          const at = removes.get(node.dataset.knownX!);
          if (at === undefined) node.removeAttribute('style');
          else fade(node, 1 - ease(time, at, at + .65));
        });
        captions.forEach((node) => fade(node, haveFive ? ease(time, 64.65, 66) : 1 - ease(time, 60.2, 61.2)));
      },
      dispose: () => root.removeAttribute('data-m6d-frame'),
    };
  },
};
