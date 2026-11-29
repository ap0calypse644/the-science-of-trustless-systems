import { svgArt } from '../m6a/art';
import { still, text } from './art';
import { alphabet, fixedLetter, keypresses, substitution, toyRotorLetters } from './examples';
import { frequencyStills, patternStills } from './frequency';
import { machine } from './machine';
import { enigmaStills } from './rotors';
import { permutation, strip } from './substitution';

export const substitutionPrint = still('37-better-secret', 'A Better Secret', 'The 26-letter substitution and its keyspace.',
  `${strip(alphabet, 217, 'plaintext', 'Plaintext', 'blue-tile')}
    ${strip(substitution, 319, 'ciphertext', 'Ciphertext', 'violet-tile')}
    ${text(800, 477, 'A → Q   ·   B → W   ·   C → E', 'strong')}
    ${text(800, 583, '26 × 25 × … × 1', 'subtitle')}
    ${text(800, 661, `26! = ${permutation}`, 'equation')}
    ${text(800, 731, 'Rearrangements including identity', 'label')}
    ${text(800, 816, 'Caesar has 25 nontrivial shifts', 'caption')}`, '').composition;

export const patternPrint = patternStills[2].composition;

export const frequencyPrint = still('39-frequency-analysis', 'Frequency Analysis',
  'A sample word deduction and the same six counts under ciphertext and plaintext symbols.',
  `${text(800, 218, 'T → E and Z → T are initial hypotheses', 'label')}
    ${text(800, 297, 'ZIT → T_E → THE       I → H', 'code')}
    <g transform="translate(0 89)">${svgArt(frequencyStills[4])}</g>`, '').composition;

export const rotorPrint = still('40-changing-cipher', 'What If the Cipher Keeps Changing?',
  'Five E occurrences use one fixed substitution or five illustrative mappings. The Enigma cabinet is shown beside them.',
  `${text(395, 262, 'Five occurrences of E', 'subtitle')}
    ${text(395, 338, 'E  E  E  E  E', 'strong')}
    <path class="guide" d="M395 366v39m-12-12 12 12 12-12"/>
    ${text(395, 460, 'One fixed substitution', 'label')}
    ${text(395, 533, [...fixedLetter].join('  '), 'strong')}
    ${text(395, 639, 'Toy rotating mechanism', 'label')}
    ${text(395, 712, [...toyRotorLetters].join('  '), 'strong')}
    ${text(395, 781, 'Toy outputs · not Enigma ciphertext', 'small')}
    ${machine(784, 266, .85)}
    ${text(1134, 779, 'Enigma', 'subtitle')}`, '').composition;

export const enigmaPrint = still('41-enigma-machine', 'The Enigma Machine',
  'The first signal route and all five keypresses with the approved starting settings.',
  `<g transform="translate(120 -30) scale(.85)">${svgArt(enigmaStills[1])}</g>
    ${text(800, 662, 'Start AAA · Rotors I II III · Reflector B · Rings AAA · No cables', 'label')}
    ${text(109, 722, 'A press', 'small start')}
    ${text(109, 769, 'Windows', 'small start')}
    ${text(109, 817, 'Lamp', 'small start')}
    ${keypresses.map(([windows, lamp], index) => {
      const x = 425 + 224 * index;
      return `<g data-print-press="${index + 1}">
        ${text(x, 722, String(index + 1), 'small')}
        ${text(x, 769, windows, 'code')}
        ${text(x, 819, lamp, 'code')}
      </g>`;
    }).join('')}`, '').composition;
