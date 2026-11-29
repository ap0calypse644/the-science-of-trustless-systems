import type { TalkSlide } from '../slides';
import { fade, mix, move, type View } from '../m5f/motion';
import { svgArt, withArt } from '../m6a/art';
import { draw } from '../m6b/motion';

export function motionFrame(view: View, still: TalkSlide, extra: string): void {
  view.show(`motion-${still.id}`, () => withArt(still, `${svgArt(still)}<g data-motion-art>${extra}</g>`));
}

export function channelBehindCards(channel: SVGElement): void {
  channel.parentElement!.prepend(channel);
}

export function reveal(node: SVGElement, q: number): void {
  node.style.clipPath = `inset(0 ${(100 * (1 - q)).toFixed(3)}% 0 0) fill-box`;
  fade(node, q > 0 ? 1 : 0);
}

export function trace(line: SVGPathElement, head: SVGElement, q: number): void {
  const length = line.getTotalLength();
  const end = line.getPointAtLength(length);
  const point = line.getPointAtLength(length * q);
  draw(line, q);
  move(head, point.x - end.x, point.y - end.y, q > .025 ? 1 : 0);
}

export function traceArrows(nodes: readonly SVGElement[], q: number): void {
  for (let i = 0; i < nodes.length; i += 2) {
    trace(nodes[i] as SVGPathElement, nodes[i + 1], q);
  }
}

export function location(node: SVGElement, x: number, y: number, angle = 0, scaleY = 1): void {
  node.setAttribute('transform', `translate(${x.toFixed(3)} ${y.toFixed(3)}) rotate(${angle.toFixed(3)}) scale(1 ${scaleY.toFixed(3)})`);
}

export function travel(node: SVGElement, dx: number, dy: number, q: number, arc = 0): void {
  move(node, dx * (1 - q), dy * (1 - q) - arc * Math.sin(Math.PI * q));
}

export function sweep(p: number, from: number, to: number, height: number): number {
  return mix(from, to, p) - height * Math.sin(Math.PI * p);
}
