import type { TalkSlide } from '../slides';
import { svgText } from '../../illustration/svg';
import { text } from '../m6a/art';
import './staging.css';

export { text };

export function still(id: string, title: string, description: string, art: string, notes: string): TalkSlide {
  return {
    id,
    notes: `${description}\n\n${notes}`,
    composition: `<div class="talk-sheet m6b-sheet cafe-sheet">
      <h1>${svgText(title)}</h1>
      <svg class="art" viewBox="0 0 1600 900" role="img" aria-label="${svgText(description)}">${art}</svg>
    </div>`,
  };
}

export function arrow(x: number, y: number, to: number, style = 'guide'): string {
  const head = Math.sign(to - x) * 14;
  return `<path class="${style}" d="M${x} ${y}H${to}m${-head}-9 ${head} 9 ${-head} 9"/>`;
}

export function paper(x: number, y: number, width: number, height: number): string {
  return `<path class="letter-page" d="M${x} ${y + 6}q${width * .49} -17 ${width} -6
    l-4 ${height}q${-width * .48} 15 ${4 - width} 0z"/>`;
}

export function message(x: number, y: number, lines: readonly string[], style: string, highlight = ''): string {
  return `<g data-message="${style}">${lines.map((line, index) => `<text class="message-line ${style} start" x="${x}" y="${y + 46 * index}" xml:space="preserve">${Array.from(line, (glyph) => (
    highlight.includes(glyph) ? `<tspan class="letter-mark" data-highlight="${glyph}">${glyph}</tspan>` : svgText(glyph)
  )).join('')}</text>`).join('')}</g>`;
}

export function scraps(x: number, y: number): string {
  return `<g transform="translate(${x} ${y})">
    <path class="scrap" d="M-49-8l44-13 17 30-37 20z M17 14l46-31 28 30-35 24z M-5 39l37 4 2 24-48-6z"/>
    <path class="fine" d="M-33-3l19-6 m-14 14l22-7 m36 18l32-18 M3 48l20 3"/>
  </g>`;
}
