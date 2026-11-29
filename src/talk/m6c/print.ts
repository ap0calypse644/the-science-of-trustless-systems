import { svgArt } from '../m6a/art';
import { arrow, key, lock, still, text, translate } from './art';
import { distributionStills, wrappedKeys } from './distribution';

export const distributionPrint = still('42-key-distribution', 'The Key Distribution Problem',
  'Wrapping each requested key creates a new request. The pile illustrates the result of repeating this approach.',
  `${text(485, 250, 'Wrapping the key', 'display-label')}
  ${text(1188, 250, 'The growing pile', 'display-label')}
  ${text(273, 319, 'Alice sends', 'story-label')}
  ${text(726, 319, 'Bob still needs', 'story-label')}
  ${wrappedKeys.map((row, i) => translate(0, 392 + 143 * i, `
    <g data-print-wrap="${row.key}">
      <path class="vignette-paper" d="M93-47Q281-54 476-47L470 44Q280 41 97 46Z"/>
      ${key(136, -1, .40)}${text(222, 9, row.key, 'tech-label')}
      ${lock(307, -11, .39)}${text(401, 7, 'with ' + row.needs, 'm6c-detail')}
      ${arrow(502, 0, 577)}
      ${text(726, 9, row.response, 'story-label')}
      <path class="key-route" d="M691 38Q610 99 416 71Q323 60 249 83m13-12-13 12 17 5"/>
    </g>`)).join('')}
  ${text(243, 805, 'Key 4 …', 'tech-label')}
  <g data-print-key-mountain transform="translate(833 324) scale(.46)">${svgArt(distributionStills[3])}</g>`,
  '').composition;
