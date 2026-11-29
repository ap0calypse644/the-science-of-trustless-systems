import { text } from './art';
import { cellIndices, givens } from './fixtures';

type BoardFace =
  | { readonly kind: 'puzzle'; readonly highlight?: readonly number[] }
  | { readonly kind: 'committed'; readonly round: number; readonly openings?: ReadonlyMap<number, number>; readonly liftSeals?: boolean };

const seal = '<rect x="8" y="8" width="38" height="38" rx="6" class="sealed"/><circle cx="27" cy="27" r="3" class="seal-mark"/>';

export function board(x: number, y: number, size: number, face: BoardFace): string {
  const cells = cellIndices.map((index) => {
    const left = index % 9 * 54;
    const top = Math.floor(index / 9) * 54;
    const digit = face.kind === 'puzzle' ? givens[index] : face.openings?.get(index);
    const given = face.kind === 'puzzle' && digit !== '0';
    const opened = face.kind === 'committed' && digit !== undefined;
    const fill = opened ? 'opened' : face.kind === 'puzzle' && face.highlight?.includes(index) ? 'selected' : given ? 'given' : 'grid-paper';
    const state = face.kind === 'committed'
      ? ` data-commitment="${face.round}-${index + 1}"${opened ? ' data-opened' : ' data-sealed'}`
      : given ? ' data-given' : '';
    return `<g data-cell="${index}"${state} transform="translate(${left} ${top})">
      <rect width="54" height="54" class="${fill}"/>
      ${given || opened ? text(27, 39, String(digit), 'digit') : ''}
      ${face.kind === 'committed' ? (opened ? (face.liftSeals ? '<g data-lifting-seal>' + seal + '</g>' : '') : seal) : ''}
    </g>`;
  }).join('');
  const lines = Array.from({ length: 10 }, (_, index) => {
    const offset = 54 * index;
    return `<path class="${index % 3 ? 'grid-line' : 'box-line'}" d="M0 ${offset}H486M${offset} 0V486"/>`;
  }).join('');
  return `<g data-board="${face.kind}" transform="translate(${x} ${y}) scale(${size / 486})">${cells}${lines}</g>`;
}
