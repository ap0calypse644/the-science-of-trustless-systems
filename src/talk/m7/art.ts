import { svgText } from '../../illustration/svg';
import type { TalkSlide } from '../slides';
import './staging.css';

export function still(id: string, title: string | null, description: string, art: string, notes: string): TalkSlide {
  return {
    id,
    composition: `<div class="talk-sheet m7-sheet">
      ${title === null ? '' : `<h1>${svgText(title)}</h1>`}
      <svg class="art" viewBox="0 0 1600 900" role="img" aria-label="${svgText(description)}">${art}</svg>
    </div>`,
    notes: description + '\n\n' + notes,
  };
}

export function text(x: number, y: number, words: string, style = ''): string {
  return `<text x="${x}" y="${y}" class="${style}">${svgText(words)}</text>`;
}

export function arrow(x1: number, y1: number, x2: number, y2: number): string {
  const angle = Math.atan2(y1 - y2, x1 - x2) * 180 / Math.PI;
  return `<path class="m7-flow" d="M${x1} ${y1}L${x2} ${y2}"/>
    <path class="m7-flow" transform="translate(${x2} ${y2}) rotate(${angle})" d="M15-8L0 0 15 8"/>`;
}

export function rule(x1: number, x2: number, y: number): string {
  return `<path class="m7-rule" d="M${x1} ${y}H${x2}"/>`;
}

const nodes = [[-104,-31],[-17,-86],[103,-59],[-69,78],[48,89],[120,36]] as const;
const edges = [[0,1],[0,3],[0,4],[1,2],[1,3],[1,5],[2,4],[2,5],[3,4],[4,5]] as const;

export function network(x: number, y: number, scale = 1): string {
  return `<g data-settlement-network transform="translate(${x} ${y}) scale(${scale})">
    ${edges.map(([a,b]) => `<path class="m7-ink" d="M${nodes[a].join(' ')}L${nodes[b].join(' ')}"/>`).join('')}
    ${nodes.map(([nx,ny]) => `<g transform="translate(${nx} ${ny})"><rect class="m7-public" x="-29" y="-23" width="58" height="46" rx="8"/><path class="m7-ink" d="M-15-7h30M-15 7H4"/></g>`).join('')}
  </g>`;
}

export function record(x: number, y: number, mark: string, kind: 'public' | 'private' | 'valid', scale = 1): string {
  return `<g transform="translate(${x} ${y}) scale(${scale})">
    <path class="m7-${kind}" d="M-46-57H22L46-35V57H-46Z"/><path class="m7-ink" d="M22-56v21h24"/>
    ${text(0, 23, mark, kind + '-text record-mark')}
  </g>`;
}

export function chip(x: number, y: number, token: string, width: number): string {
  return `<g data-cipher="${token}">
    <rect class="m7-private" x="${x - width / 2}" y="${y - 39}" width="${width}" height="61" rx="13"/>
    ${text(x, y, token, 'cipher')}
  </g>`;
}
