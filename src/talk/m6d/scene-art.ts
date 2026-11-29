import type { TalkSlide } from '../slides';
import { svgArt, withArt } from '../m6a/art';

export function opening(still: TalkSlide, id: string, kind: 'salary' | 'split'): TalkSlide {
  return { ...still, id, composition: withArt(still, `<g data-m6d-opening="${kind}">${svgArt(still)}</g>`) };
}

export function place(node: SVGElement, x: number, y: number, scale = 1, angle = 0): void {
  node.setAttribute('transform', `translate(${x.toFixed(3)} ${y.toFixed(3)}) rotate(${angle.toFixed(2)}) scale(${scale.toFixed(3)})`);
}
