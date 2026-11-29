import { svgArt, withArt } from '../m6a/art';
import { text } from './art';
import { duelStills, examples, problem, substitution } from './duel';
import { lockedScroll } from './scholars';

export const duelPrint = withArt(duelStills[0], `
  <g data-print-challenge>
    ${text(400, 267, 'Fior presents the challenge', 'statement')}
    <g transform="translate(-49 233) scale(.56)">${svgArt(duelStills[0])}</g>
  </g>
  <path class="field-rule" d="M778 260V784"/>
  <g data-print-verification>
    ${text(1170, 267, 'Check the first answer', 'statement')}
    ${text(1170, 315, 'Illustrative modern equation', 'small gold-text')}
    ${text(1170, 409, problem(examples[0]), 'math')}
    ${text(1170, 500, substitution, 'math blue-text')}
  </g>
  ${lockedScroll(1170, 662, 1)}
  ${text(1170, 773, 'Method stays sealed', 'voice')}`);
