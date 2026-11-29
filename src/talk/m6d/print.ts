import { svgArt } from '../m6a/art';
import { still, text } from './art';
import { interpolationStills } from './interpolation';
import { salaryStills } from './salary-story';
import { average, localSums, participants, salaries, total } from './salaries';
import { card, caveat } from './splitting';
import { thresholdStills } from './threshold';

export const salaryPrint = still('45-salary-problem', null, 'The salary question and the trusted accountant’s access to the three individual salaries.',
  `<g data-print-cafe transform="translate(18 215) scale(.475)">${svgArt(salaryStills[0])}</g>
    <g data-print-accountant transform="translate(803 215) scale(.493)">${svgArt(salaryStills[1])}</g>`, '').composition;

const columns = [516, 899, 1282] as const;
export const splitPrint = still('46-splitting-a-secret', 'Splitting a Secret', 'The exchange matrix, recipient totals, and public average.',
  `${text(233, 248, 'From', 'detail-label')}
    ${participants.map((name, i) => text(columns[i], 248, name, 'column-name')).join('')}
    <path class="matrix-rule" d="M111 271H1462"/>
    ${participants.map((origin, row) => {
      const y = 345 + 106 * row;
      return `<g data-print-origin="${origin}">
        ${text(233, y - 6, origin, 'column-name')}${text(233, y + 31, String(salaries[origin]), 'detail-label')}
        ${participants.map((recipient, column) => card(columns[column], y, origin, recipient)).join('')}
      </g>`;
    }).join('')}
    <path class="matrix-rule" d="M111 610H1462"/>
    ${text(233, 677, 'Local sums', 'detail-label')}
    ${participants.map((recipient, i) => text(columns[i], 677, String(localSums[recipient]), 'sum-result')).join('')}
    ${text(800, 783, `Total = ${total} · Average = ${total} ÷ 3 = ${average}`, 'equation')}
    ${caveat}`, '').composition;

export const thresholdPrint = still('47-secret-sharing', 'Secret Sharing', 'The closed chest and its distinct keys beside the desired any-two policy.',
  `<g data-print-locked-chest transform="translate(20 218) scale(.48)">${svgArt(thresholdStills[0])}</g>
    <g data-print-threshold transform="translate(785 208) scale(.49)">${svgArt(thresholdStills[1])}</g>`, '').composition;

export const interpolationPrint = still('48-points-determine-curve', 'How Many Points Determine a Curve?',
  'One, two and three points allow alternative cubics. Four points determine the curve, and five of the seven still suffice.',
  `${interpolationStills.slice(1).map((hold, i) => `<g data-print-graph="${hold.id}" class="m6d-print-graph"
    transform="translate(${-8 + (i % 3) * 518} ${115 + Math.floor(i / 3) * 335}) scale(.34)">
    ${svgArt(hold)}
  </g>`).join('')}
  ${text(800, 844, 'd + 1 points with distinct x determine a polynomial of degree at most d', 'rule-line')}`, '').composition;
