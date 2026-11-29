import { svgText } from '../../illustration/svg';
import type { TalkSlide } from '../slides';
import './staging.css';

export function still(id: string, title: string, description: string, art: string, notes: string): TalkSlide {
  return {
    id,
    composition: `<div class="talk-sheet cafe-sheet m6d-sheet">
      <h1>${svgText(title)}</h1>
      <svg class="art" viewBox="0 0 1600 900" role="img" aria-label="${svgText(description)}">${art}</svg>
    </div>`,
    notes: `${description}\n\n${notes}`,
  };
}

export function text(x: number, y: number, content: string, style: string): string {
  return `<text x="${x}" y="${y}" class="${style}">${svgText(content)}</text>`;
}
