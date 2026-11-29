import { svgText } from '../../illustration/svg';
import { text } from '../m6a/art';
import type { TalkSlide } from '../slides';
import './staging.css';

export { text };

export function still(id: string, title: string, description: string, art: string, notes: string): TalkSlide {
  return {
    id,
    notes: `${description}\n\n${notes}`,
    composition: `<div class="talk-sheet m6c-sheet m6a-sheet m6b-sheet cafe-sheet">
      <h1>${svgText(title)}</h1>
      <svg class="art" viewBox="0 0 1600 900" role="img" aria-label="${svgText(description)}">${art}</svg>
    </div>`,
  };
}

export function translate(x: number, y: number, art: string, scale = 1): string {
  return `<g transform="translate(${x} ${y}) scale(${scale})">${art}</g>`;
}

/** Origin at the center of the bow. The key extends to the right. */
export function key(x: number, y: number, scale = 1, angle = 0, kind: 'shared' | 'private' = 'shared'): string {
  const bow = kind === 'private'
    ? 'M-23-15 L0-30 24-15 24 15 0 30-23 15Z'
    : 'M24-1 Q22-28-1-27 Q-27-27-28 0 Q-28 26-3 27 Q22 27 24-1Z';
  return `<g data-key-kind="${kind}" class="${kind}-key" transform="translate(${x} ${y}) rotate(${angle}) scale(${scale})">
    <path d="M19-9 H97L105-2 95 9H87V21H73V9H63V16H51V9H19Z"/>
    <path d="${bow}"/><circle class="head" r="9"/>
  </g>`;
}

export function lock(x: number, y: number, scale = 1, open = false): string {
  return `<g data-lock="${open ? 'open' : 'closed'}" transform="translate(${x} ${y}) scale(${scale})">
    <path class="lock-shackle" d="${open ? 'M-26 10V-27 A26 26 0 0 1 26-27 V-16' : 'M-26 10V-12 A26 26 0 0 1 26-12 V10'}"/>
    <path class="lock-glint" d="${open ? 'M-26-3V-27 A26 26 0 0 1 26-27 V-16' : 'M-26 1V-12 A26 26 0 0 1 26-12 V1'}"/>
    <path class="lock-case" d="M-39 4 Q0 0 40 4L38 55Q-1 59-40 55Z"/>
    <path class="lock-seam" d="M-30 47Q0 51 29 47"/>
    <path class="keyhole" d="M-5 38l3-9a5 5 0 1 1 5 0l3 9Z"/>
  </g>`;
}

export function arrow(x: number, y: number, end: number, style = 'flow-line'): string {
  return `<path class="${style}" d="M${x} ${y}H${end}m-15-10 15 10-15 10"/>`;
}

export function device(x: number, y: number, contents: string, style: string): string {
  return translate(x, y, `<g class="device">
    <path class="device-case" d="M-205-104 Q0-114 201-106 Q215-105 215-90 L204 86 H-200 L-217-90Q-218-103-205-104Z"/>
    <path class="device-screen ${style}" d="M-191-84 H191 L183 61 H-182Z"/>
    <path class="device-base" d="M-200 86 H204L231 104 Q0 122-226 105Z"/>
    <path class="device-detail" d="M-26 99h52"/>
    ${contents}
  </g>`);
}
