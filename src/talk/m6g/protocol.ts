import { character } from '../../illustration/character';
import { arrow, floor, still, text } from './art';
import { board } from './board';
import { challengeCells, challenges, digits, falseAcceptance, openings, permutedDigit, repetitionCounts, rounds, solution } from './fixtures';

const title = 'How Do You Prove It?';
const notes = `Say aloud that all permutations, commitments, challenges and openings here are authored for the lecture. The seal is a visual metaphor for a hiding and binding cryptographic commitment. A live execution needs real commitments and fresh randomness. The mapping view is Alice and the audience only. Charlie sees the board of commitments before selecting one uniformly unpredictable challenge from 28. He receives only the selected openings, plus the information needed to verify they match those commitments. The clue round checks equality and inequality among the originally filled-in cells. It may reveal a mapping on the clue digits for that round, so Charlie must not receive a unit response under that mapping. Each new round has its own independent permutation and fresh commitments.

This adapts Protocol 1, §3.1, of Gradwohl, Naor, Pinkas and Rothblum. The 9 × 9 instance, authored transcript and seal drawings are classroom adaptations. The paper checks one row, column or subgrid for distinct symbols in the agreed alphabet, or all original clues for a consistent injection. A true solution passes each check. A false Sudoku statement must fail at least one check for any binding board. With independent uniform challenges and sequential fresh rounds, its probability of being accepted in every round is bounded above by (27/28)^k, apart from any failure of the idealized commitment assumptions. This is not a probability that Alice lacks a solution. Ordinary soundness concerns false statements. Knowledge soundness is a separate extraction property. The lecture does not demonstrate extraction.

For the honest-verifier intuition, a unit response is distributed as a fresh random permutation of the nine allowed symbols. A clue response is distributed as a random injection of public clue labels. In the formal model a simulator can reproduce the verifier’s view from the public statement without the witness, subject to the commitment and protocol assumptions in the paper. A public unique puzzle can itself determine its solution. This is a direct Sudoku-specific protocol, not a general proof of slide 59’s algebraic equations. Primary source: https://www.wisdom.weizmann.ac.il/~naor/PAPERS/sudoku.pdf.`;

const firstRow = challengeCells(rounds[0].challenge);
const mapping = `<g data-view="alice" data-audience-only>
  ${text(577, 240, 'Alice and audience only', 'private-text')}
  ${text(222, 335, 'Original', 'small right')}
  ${text(222, 432, 'Relabeled', 'small right')}
  ${digits.map((digit, index) => {
    const x = 281 + 86 * index;
    return `<g data-map-from="${digit}">${text(x, 337, String(digit), 'public-text')}
      ${arrow(x, 356, x, 395)}${text(x, 435, String(rounds[0].permutation[index]), 'private-text')}</g>`;
  }).join('')}
  ${floor(210, 1000, 497)}
  ${text(586, 559, 'First row', 'annotation')}
  <g data-original-row>${text(585, 634, firstRow.map((index) => solution[index]).join('   '), 'math digit-strip')}</g>
  <g data-permuted-row>${text(585, 722, firstRow.map((index) => permutedDigit(rounds[0], index)).join('   '), 'math private-text digit-strip')}</g>
  </g>
  <path class="boundary" d="M1079 212V781"/>
  <g data-view="verifier">
    ${character('charlie', { x: 1308, y: 391, scale: 1.64, facing: 'left' })}
    ${text(1308, 765, 'Charlie', 'annotation')}
  </g>`;

const coveredBoard = board(194, 215, 532, { kind: 'committed', round: 1 });
const sealed = `<g data-view="verifier">${coveredBoard}
  ${text(460, 817, '81 individually sealed cells', 'public-text')}
  ${text(1130, 326, 'Commit before the challenge', 'handwritten')}
  ${text(1130, 456, 'Hiding', 'private-text')}
  ${text(1130, 512, 'Each value stays concealed', 'annotation')}
  ${text(1130, 620, 'Binding', 'private-text')}
  ${text(1130, 676, 'Each value is fixed', 'annotation')}
  </g>`;

const options = [
  ['row', '9 rows'], ['column', '9 columns'], ['box', '9 boxes'], ['clues', 'All original clues'],
] as const;
const choose = `<g data-view="verifier">${coveredBoard}
  ${text(1128, 282, 'One unpredictable challenge', 'handwritten')}
  ${options.map(([id, label], index) => `<g data-challenge-option="${id}">${text(1128, 376 + 76 * index, label, 'public-text')}</g>`).join('')}
  ${text(1128, 753, 'Each of the ' + challenges.length + ' choices is equally likely', 'annotation muted')}
  </g>`;

export const challengeLabels = ['First row', 'Fifth column', 'Bottom-left box', 'Original clues', 'Third column'] as const;

function unitReveal(round: typeof rounds[number], liftSeals = false): string {
  return `<g data-view="verifier" data-round="${round.number}">
    ${board(197, 230, 500, { kind: 'committed', round: round.number, openings: openings(round), liftSeals })}
    ${text(447, 799, 'Round ' + round.number + ' · Fresh commitments', 'annotation muted')}
    ${text(1114, 350, challengeLabels[round.number - 1], 'handwritten')}
    ${text(1114, 467, 'Open only these nine cells', 'public-text')}
    ${text(1114, 565, 'The opened cells contain', 'annotation')}
    ${text(1114, 617, '1–9 exactly once ✓', 'valid-text')}
  </g>`;
}

const clueRound = rounds[3];
function clueReveal(liftSeals = false): string {
  return `<g data-view="verifier" data-round="${clueRound.number}">
  ${text(411, 230, 'Original clues', 'public-text')}
  ${text(1187, 230, 'Open only the clue cells', 'public-text')}
  ${board(185, 264, 452, { kind: 'puzzle' })}
  ${arrow(694, 492, 906, 492)}
  ${board(962, 264, 452, { kind: 'committed', round: clueRound.number, openings: openings(clueRound), liftSeals })}
  ${text(800, 780, 'Equal clues stay equal. Different clues stay different.', 'valid-text')}
  ${text(800, 836, 'Round 4 · Fresh commitments', 'annotation muted')}
  </g>`;
}

export function liftingSeals(round: typeof rounds[number]): string {
  return round.challenge.kind === 'clues' ? clueReveal(true) : unitReveal(round, true);
}

const chartTicks = [
  [100, '100%'], [1, '1%'], [.01, '0.01%'], [.0001, '0.0001%'], [.000001, '0.000001%'],
] as const;
function plotY(percent: number): number {
  return 338 + 48 * (2 - Math.log10(percent));
}

const chart = `<g data-soundness-chart>
  ${text(800, 225, 'Upper bound on accepting a false statement', 'public-text')}
  ${text(800, 292, '(27/28)ᵏ after k independent rounds', 'math')}
  <path class="axis" d="M265 338V722H1480"/>
  ${chartTicks.map(([value, label]) => `<g data-axis-percent="${value}">
    ${floor(270, 1480, plotY(value))}${text(245, plotY(value) + 9, label, 'small muted right')}
  </g>`).join('')}
  ${repetitionCounts.map((count, index) => {
    const x = 377 + 242 * index;
    const probability = falseAcceptance(count);
    const percent = 100 * probability;
    const y = plotY(percent);
    return `<g data-repetitions="${count}" data-bound="${probability}">
      <circle cx="${x}" cy="${y}" r="9" class="public-card"/>
      ${text(x, y + (index < 2 ? 40 : -23), percent.toPrecision(4) + '%', 'small public-text')}
      ${text(x, 776, String(count), 'small')}
    </g>`;
  }).join('')}
  ${text(874, 836, 'Rounds', 'annotation')}
  ${text(87, 292, 'Log scale', 'small muted left')}
  </g>`;

const properties = [
  ['Completeness', 'A true statement passes', 'with an honest prover.'],
  ['Soundness', 'A false statement is', 'unlikely to pass.'],
  ['Zero knowledge', 'The verifier learns nothing', 'beyond the public statement.'],
] as const;
const propertyArt = properties.map(([name, first, second], index) => {
  const x = 310 + 490 * index;
  return `<g data-property="${name}">
    ${text(x, 390, name, 'handwritten public-text')}
    ${floor(x - 74, x + 74, 425)}
    ${text(x, 506, first, 'annotation')}
    ${text(x, 562, second, 'annotation')}
  </g>`;
}).join('');

export const protocolStills = [
  still('60-private-permutation', title, 'Alice privately relabels the nine symbols. Only Alice and the audience see the mapping.',
    mapping, notes),
  still('60-sealed-board', title, 'The verifier gets 81 individual commitments before issuing a challenge.',
    sealed, notes),
  still('60-challenge-options', title, 'One uniform choice asks for a row, a column, a box or the original clues.',
    choose, notes),
  still('60-first-row', title, 'The nine openings of the first row contain each allowed symbol once.',
    unitReveal(rounds[0]), notes),
  still('60-fifth-column', title, 'A fresh round opens only the fifth column.',
    unitReveal(rounds[1]), notes),
  still('60-bottom-left-box', title, 'A fresh round opens only the bottom-left box.',
    unitReveal(rounds[2]), notes),
  still('60-original-clues', title, 'The opened clue cells preserve the equality and inequality pattern of the public clues.',
    clueReveal(), notes),
  still('60-third-column', title, 'A new permutation and set of commitments precede the third-column challenge.',
    unitReveal(rounds[4]), notes),
  still('60-soundness-bound', title, 'An upper bound for acceptance of a false statement falls with independent rounds.',
    chart, notes),
  still('60-zero-knowledge-proof', 'Zero-Knowledge Proof', 'Completeness, soundness and zero knowledge describe different guarantees.',
    propertyArt, notes),
] as const;
