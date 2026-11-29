import { svgText } from '../../illustration/svg';
import type { TalkSlide } from '../slides';
import './staging.css';

export function still(id: string, title: string, description: string, art: string, notes: string): TalkSlide {
  return {
    id,
    composition: '<div class="talk-sheet m6g-sheet"><h1>' + svgText(title) + '</h1>'
      + '<svg class="art" viewBox="0 0 1600 900" role="img" aria-label="' + svgText(description) + '">' + art + '</svg></div>',
    notes: description + '\n\n' + notes,
  };
}

export function text(x: number, y: number, content: string, style = ''): string {
  return '<text x="' + x + '" y="' + y + '" class="' + style + '">' + svgText(content) + '</text>';
}

export function arrow(x1: number, y1: number, x2: number, y2: number): string {
  const angle = Math.atan2(y1 - y2, x1 - x2) * 180 / Math.PI;
  return '<path class="flow" d="M' + x1 + ' ' + y1 + 'L' + x2 + ' ' + y2 + '"/>'
    + '<path class="flow" transform="translate(' + x2 + ' ' + y2 + ') rotate(' + angle + ')" d="M13-7L0 0 13 7"/>';
}

export function floor(x1: number, x2: number, y: number): string {
  return '<path class="rule" d="M' + x1 + ' ' + y + 'H' + x2 + '"/>';
}

export function page(x: number, y: number, kind: 'public' | 'private' | 'valid', mark: string): string {
  return '<g transform="translate(' + x + ' ' + y + ')">'
    + '<path class="' + kind + '-card" d="M-42-50H23l19 18v82h-84z"/><path class="ink-line" d="M23-49v18h18"/>'
    + text(0, 20, mark, kind + '-text') + '</g>';
}
