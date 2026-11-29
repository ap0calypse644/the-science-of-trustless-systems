import { character } from '../../illustration/character';
import { arrow, still, text } from './art';
import { strips, trials } from './caesar';
import { eve } from './eve';
import { ciphertext, parchment, plaintext } from './messenger';

function panel(x: number, y: number, title: string, body: string): string {
  return `<g transform="translate(${x} ${y})">
    <rect class="ledger-slip" width="699" height="293" rx="9"/>
    ${text(28, 51, title, 'annotation start')}${body}
  </g>`;
}

export const messengerPrint = still('35-caesar-messenger', 'The Caesar Cipher',
  'Alice sends two letters. Eve can read the first. Bob receives both and recovers the message from the second letter.',
  [
    panel(83, 196, 'First letter · Alice writes',
      `${character('alice', { x: 133, y: 148, scale: .68, headwear: 'plume', pose: 'hold' })}
      ${parchment(439, 155, plaintext, '', 401)}`),
    panel(818, 196, 'Eve reads and returns the original',
      `${eve(127, 115, .66, 'suspicious')}${arrow(280, 153, 437)}
      ${character('bob', { x: 570, y: 112, scale: .66, headwear: 'kettle', pose: 'hold', facing: 'left' })}
      ${text(350, 261, 'Bob receives the same letter.', 'annotation')}`),
    panel(83, 516, 'Second letter · Charlie delivers',
      `${character('charlie', { x: 139, y: 148, scale: .68, pose: 'run', headwear: 'courier', hands: { right: { kind: 'envelope' } } })}
      ${parchment(439, 155, ciphertext, '', 401)}`),
    panel(818, 516, 'Eve is baffled · Bob deciphers',
      `${eve(87, 145, .65, 'confused')}
      ${parchment(348, 151, plaintext, '', 371)}
      ${character('bob', { x: 607, y: 140, scale: .66, headwear: 'kettle', pose: 'hold', expression: 'excited', facing: 'left' })}`),
  ].join(''), '').composition;

export const caesarPrint = still('36-caesar-cipher', 'The Caesar Cipher',
  'The complete shifted alphabet, encryption and decryption with key 3, and all three inverse-shift trials.',
  `<g transform="translate(0 -46)">${strips(true)}</g>
   ${text(405, 467, plaintext, 'message')}${text(1195, 467, ciphertext, 'message')}
   ${text(800, 432, 'Encrypt +3', 'table-heading')}${arrow(655, 451, 945)}
   <g transform="translate(1600 0) scale(-1 1)">${arrow(655, 476, 945)}</g>
   ${text(800, 516, 'Decrypt −3 with Key = 3', 'table-heading')}
   ${trials.map((words, index) => {
     const y = 548 + 72 * index;
     const success = index === 2;
     return `<g data-trial="${index + 1}">
       <rect class="${success ? 'solved-slip' : 'ledger-slip'}" x="294" y="${y}" width="1012" height="62" rx="7"/>
       ${text(416, y + 43, `Shift −${index + 1}`, 'table-heading')}
       ${text(800, y + 45, words, 'message')}
       ${text(1211, y + 44, success ? '✓' : '×', success ? 'trial-pass' : 'trial-fail')}
     </g>`;
   }).join('')}
   ${text(800, 829, 'Brute force · 25 nontrivial shifts, 26 including no shift', 'annotation')}`, '').composition;
