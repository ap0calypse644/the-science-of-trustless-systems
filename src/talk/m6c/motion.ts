import { ease, fade, mix, move } from '../m5f/motion';

export function arrive(node: SVGElement, progress: number, dx = 0, dy = 18): void {
  move(node, dx * (1 - progress), dy * (1 - progress), progress);
}

export function placed(node: SVGElement, x: number, y: number, scale = 1, angle = 0): void {
  node.setAttribute('transform', `translate(${x.toFixed(2)} ${y.toFixed(2)}) rotate(${angle.toFixed(2)}) scale(${scale.toFixed(3)})`);
}

/** Animate a prop between two anchors, in sheet coordinates. */
export function travel(node: SVGElement, from: readonly [number, number], to: readonly [number, number],
  progress: number, lift = 0, scale = 1, angle = 0): void {
  placed(node, mix(from[0], to[0], progress), mix(from[1], to[1], progress) - lift * Math.sin(Math.PI * progress), scale, angle);
}

export function shackle(lock: SVGElement, openness: number): void {
  const top = mix(-12, -27, openness);
  const end = mix(10, -16, openness);
  const curve = `V${top} A26 26 0 0 1 26 ${top} V${end}`;
  lock.querySelector('.lock-shackle')!.setAttribute('d', 'M-26 10' + curve);
  lock.querySelector('.lock-glint')!.setAttribute('d', `M-26 ${mix(1, -3, openness)}` + curve);
  lock.setAttribute('data-lock', openness === 0 ? 'closed' : openness === 1 ? 'open' : 'moving');
}

export function revealParts(nodes: readonly SVGElement[], progress: number, start: number, end: number): void {
  nodes.forEach((node, index) => fade(node, ease(progress, start + index * .025, end + index * .025)));
}
