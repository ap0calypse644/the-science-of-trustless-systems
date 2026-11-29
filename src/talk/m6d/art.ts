import { svgText } from '../../illustration/svg';
import type { TalkSlide } from '../slides';
import './staging.css';

export function still(id: string, title: string | null, description: string, art: string, notes: string): TalkSlide {
  const heading = title === null ? '' : `<h1>${svgText(title)}</h1>`;
  return {
    id,
    composition: `<div class="talk-sheet cafe-sheet m6d-sheet">
      ${heading}
      <svg class="art" viewBox="0 0 1600 900" role="img" aria-label="${svgText(description)}">${art}</svg>
    </div>`,
    notes: `${description}\n\n${notes}`,
  };
}

export function text(x: number, y: number, content: string, style: string): string {
  return `<text x="${x}" y="${y}" class="${style}">${svgText(content)}</text>`;
}
