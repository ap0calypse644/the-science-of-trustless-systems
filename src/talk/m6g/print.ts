import { svgArt, withArt } from '../m6a/art';
import { floor, text } from './art';
import { board } from './board';
import { protocolStills } from './protocol';

export const protocolPrint = withArt(protocolStills[1], `
  <g data-print-commitments>
    ${board(261, 190, 390, { kind: 'committed', round: 1 })}
    ${text(456, 626, '81 individually sealed cells', 'public-text')}
  </g>
  <g data-print-challenge>
    ${text(1083, 270, 'Commit before the challenge', 'handwritten')}
    ${text(1083, 355, 'One of 28 equally likely choices', 'public-text')}
    ${text(1083, 433, '9 rows · 9 columns · 9 boxes', 'annotation')}
    ${text(1083, 490, 'or all original clues', 'annotation')}
    ${text(1083, 570, 'Open only the selected cells', 'public-text')}
  </g>
  ${floor(213, 1387, 657)}
  <g transform="translate(176 403) scale(.78)">${svgArt(protocolStills[9])}</g>`);
