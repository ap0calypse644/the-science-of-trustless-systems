import { svgText } from '../../illustration/svg';
import type { TalkSlide } from '../slides';
import './staging.css';

export function still(id: string, title: string, description: string, art: string, notes: string): TalkSlide {
  return {
    id,
    composition: `<div class="talk-sheet m6f-sheet">
      <h1>${svgText(title)}</h1>
      <svg class="art" viewBox="0 0 1600 900" role="img" aria-label="${svgText(description)}">${art}</svg>
    </div>`,
    notes: `${description}\n\n${notes}`,
  };
}

export function text(x: number, y: number, words: string, style = ''): string {
  return `<text x="${x}" y="${y}" class="${style}">${svgText(words)}</text>`;
}

export function floor(x1: number, x2: number, y: number): string {
  return `<path class="scene-floor" d="M${x1} ${y}Q${(x1 + x2) / 2} ${y - 5} ${x2} ${y}"/>`;
}
