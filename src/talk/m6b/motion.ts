import type { TalkSlide } from '../slides';
import { fade, move } from '../m5f/motion';
import { svgArt, withArt } from '../m6a/art';

export function layers(from: TalkSlide, to: TalkSlide, extra = ''): string {
  return withArt(to, `<g data-from-frame>${svgArt(from)}</g><g data-to-frame>${svgArt(to)}</g>${extra}`);
}

export function opening(still: TalkSlide, name: string, art: string): TalkSlide {
  return { ...still, id: name, composition: withArt(still, art) };
}

export function arrive(node: SVGElement, q: number, x = 0, y = 24): void {
  move(node, x * (1 - q), y * (1 - q), q);
}

export function draw(node: SVGElement, q: number): void {
  node.setAttribute('pathLength', '1');
  node.style.strokeDasharray = '1 1';
  node.style.strokeDashoffset = String(1 - q);
  fade(node, q > 0 ? 1 : 0);
}

export function zoom(node: SVGElement, scale: number, x: number, y: number): void {
  node.style.transformOrigin = `${x}px ${y}px`;
  node.style.scale = String(scale);
}
