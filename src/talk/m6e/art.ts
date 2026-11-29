import { svgText } from '../../illustration/svg';
import type { TalkSlide } from '../slides';
import './staging.css';

export function still(id: string, title: string | null, description: string, art: string, notes: string): TalkSlide {
  return {
    id,
    composition: `<div class="talk-sheet m6e-sheet">
      ${title === null ? '' : `<h1>${svgText(title)}</h1>`}
      <svg class="art" viewBox="0 0 1600 900" role="img" aria-label="${svgText(description)}">${art}</svg>
    </div>`,
    notes: `${description}\n\n${notes}`,
  };
}

export function text(x: number, y: number, content: string, style = 'label'): string {
  return `<text x="${x}" y="${y}" class="${style}">${svgText(content)}</text>`;
}

export function caption(x: number, y: number, lines: readonly string[], style = 'label'): string {
  return lines.map((line, i) => text(x, y + i * 37, line, style)).join('');
}

export function arrow(x1: number, y1: number, x2: number, y2: number, style = ''): string {
  const angle = Math.atan2(y1 - y2, x1 - x2) * 180 / Math.PI;
  return `<path class="he-arrow ${style}" d="M${x1} ${y1}L${x2} ${y2}"/>
    <path class="he-arrow ${style}" transform="translate(${x2} ${y2}) rotate(${angle})" d="M15-8L0 0 15 8"/>`;
}

export function key(x: number, y: number): string {
  return `<g data-secret-key="Alice" transform="translate(${x} ${y})"><path class="key-shape"
    d="M-34 0a15 15 0 1 1 28 7H24v-9h-8v-9H3a15 15 0 0 1-37 11Z"/>
    <circle class="key-hole" cx="-20" cy="-5" r="4"/>${text(0, 48, 'Secret key stays here', 'small')}</g>`;
}

export function chip(x: number, y: number, content: string, kind: 'plain' | 'cipher', width = 108): string {
  return `<g data-${kind}="${svgText(content)}" transform="translate(${x} ${y})">
    <rect class="he-chip ${kind}" x="${-width / 2}" y="-31" width="${width}" height="62" rx="${kind === 'cipher' ? 12 : 3}"/>
    ${text(0, 12, content, kind === 'cipher' ? 'cipher-code' : 'number')}
  </g>`;
}

export function boundary(y1: number, y2: number): string {
  return `<path data-privacy-boundary class="privacy-boundary" d="M800 ${y1}V${y2}"/>`;
}
