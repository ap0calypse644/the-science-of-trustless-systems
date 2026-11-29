import { character } from '../../illustration/character';
import { arrow, floor, page, still, text } from './art';
import { board } from './board';
import { cellProduct, challengeCells, clueIndices, digits } from './fixtures';

const title = 'Prove You’ve Solved It';
const notes = `Say aloud that the puzzle, solution and every reveal are fixed classroom fixtures. On this slide we express Sudoku as a constraint problem. Slide 60 uses a direct Sudoku protocol rather than a general proof of these equations. This public puzzle has a unique solution and is useful for teaching the representation, even though someone with the public puzzle can compute the solution.

For a cell the degree-nine product vanishes exactly on 1 through 9 over the integers or in a suitable field. Characteristic greater than 9 keeps those digits distinct. Use ordinary integer arithmetic to show the product for 12, or a field of characteristic greater than 12 if using that input there, so 12 cannot coincide with a permitted digit. For two different cell values the inverse witness u exists in a field. A nonzero integer does not generally have an integer inverse. The same inverse trick does not change the value of the original clue. With one pair equation for every unordered pair in each unit there are 27 × 36 = 972 pair checks before deduplicating across units, plus 81 cell restrictions and 30 clue equations. The pair equations use auxiliary witnesses.`;

const publicBoard = board(175, 214, 520, { kind: 'puzzle' });
const selection = [0];
const domain = '(x − 1)(x − 2) ⋯ (x − 9) = 0';

function cellExample(value: 4 | 12): string {
  const allowed = value === 4;
  return board(132, 263, 404, { kind: 'puzzle', highlight: [2] })
    + '<path class="flow" d="M244 258V231H571"/>'
    + arrow(571, 231, 620, 231)
    + `<g data-cell-domain="${value}">
      ${text(1048, 284, 'One blank cell', 'annotation')}
      ${text(1048, 390, domain, 'math')}
      ${text(1048, 485, 'Try x = ' + value, 'large')}
      ${text(1048, 582, allowed ? '⋯ × (4 − 4) × ⋯ = 0' : '11 × 10 × 9 × 8 × 7 × 6 × 5 × 4 × 3', 'math')}
      ${text(1048, 681, allowed ? 'Zero factor ✓' : cellProduct(value).toLocaleString('en-US') + ' ≠ 0', allowed ? 'valid-text' : 'invalid-text')}
    </g>`;
}

const rules = (['row', 'column', 'box'] as const).map((kind, index) => {
  const x = 174 + index * 446;
  const unit = { kind, index: [1, 5, 7][index] };
  return `<g data-rule-unit="${kind}">
    ${text(x + 180, 242, ['Row', 'Column', '3 × 3 box'][index], 'public-text')}
    ${board(x, 287, 360, { kind: 'puzzle', highlight: challengeCells(unit) })}
  </g>`;
}).join('') + text(800, 747, 'Each row, column and box uses 1–9 exactly once', 'handwritten')
  + text(800, 812, 'The original clues stay fixed', 'annotation muted');

const distinct = `${board(148, 250, 438, { kind: 'puzzle', highlight: selection })}
  <g data-distinct-check>
    ${text(1031, 278, 'Two cells in the same row, column or box', 'annotation')}
    ${text(1031, 372, 'xᵢ − xⱼ ≠ 0', 'math')}
    ${text(1031, 467, '(xᵢ − xⱼ)u = 1', 'math public-text')}
  </g>
  ${floor(798, 1264, 536)}
  <g data-given-check>
    ${text(1031, 611, 'An original clue', 'annotation')}
    ${text(1031, 692, 'x₁,₁ = 5', 'math')}
  </g>`;

const questions = `<g data-view="alice">
  ${character('alice', { x: 285, y: 374, scale: 1.43, pose: 'hold' })}
  ${page(423, 488, 'private', 'w')}
  ${text(295, 672, 'Alice · private solution', 'private-text')}
  </g>
  <path class="boundary" d="M570 235V624"/>
  <g data-view="verifier">
    ${board(689, 252, 346, { kind: 'puzzle' })}
    ${character('charlie', { x: 1267, y: 367, scale: 1.4, facing: 'left', pose: 'point' })}
    ${text(1033, 672, 'Charlie · public puzzle and constraints', 'public-text')}
  </g>
  ${text(800, 762, 'Can Alice prove she knows values satisfying these equations', 'handwritten')}
  ${text(800, 829, 'without revealing them?', 'handwritten')}`;

export const sudokuStills = [
  still('59-public-puzzle', title, 'Charlie presents the public Sudoku. Alice keeps her solution private.', publicBoard
    + `<g data-view="verifier">
      ${character('charlie', { x: 908, y: 371, scale: 1.55, facing: 'left', pose: 'point' })}
      ${text(902, 708, 'Charlie', 'annotation')}
    </g><g data-view="alice">
      ${character('alice', { x: 1209, y: 371, scale: 1.55, pose: 'hold' })}
      ${page(1362, 461, 'private', 'w')}
      ${text(1245, 708, 'Alice keeps her solution', 'annotation')}
    </g>${text(435, 805, 'Public puzzle', 'public-text')}`, notes),
  still('59-sudoku-rules', title, 'Zoom into the row, column and box checks without changing any clue.', rules, notes),
  still('59-cell-four', title, 'The domain product is zero when the cell is assigned 4.', cellExample(4), notes),
  still('59-cell-twelve', title, 'The domain product evaluated at 12 is 19,958,400 in ordinary integer arithmetic.', cellExample(12), notes),
  still('59-distinct-and-given', title, 'Different cells in a unit need different values, and the top-left clue stays five.', distinct, notes),
  still('59-constraint-view', title, 'Pull back to the board and hundreds of constraints.', board(163, 251, 410, { kind: 'puzzle' })
    + arrow(617, 460, 747, 460)
    + `<g data-constraint-counts>
      ${text(1090, 300, digits.length ** 2 + ' cell restrictions', 'public-text')}
      ${text(1090, 353, domain, 'small')}
      ${text(1090, 452, 'Hundreds of pair checks', 'public-text')}
      ${text(1090, 505, '(xᵢ − xⱼ)u = 1', 'small')}
      ${text(1090, 604, clueIndices.length + ' fixed clues', 'public-text')}
      ${text(1090, 657, 'x₁,₁ = 5, …', 'small')}
    </g>${text(800, 795, 'Different representation. Same problem.', 'handwritten')}`, notes),
  still('59-private-solution', title, 'The solution stays with Alice. Charlie sees the puzzle and its constraints.', questions, notes),
] as const;
