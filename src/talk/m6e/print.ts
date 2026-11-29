import { character } from '../../illustration/character';
import { server } from '../../illustration/props';
import { svgArt, withArt } from '../m6a/art';
import { arrow, boundary, chip, key, still, text } from './art';
import { circuitStills } from './circuit';
import { rsa, rsaKeyRules, rsaStills } from './rsa';
import { documentCard, serviceStills } from './service';
import { addBoard, additionStills, dilemmaStills } from './story';

const additionAlice = `${text(495, 280, 'Private inputs', 'small plain-label')}
  ${chip(429, 328, '5', 'plain', 97)}${chip(566, 328, '7', 'plain', 97)}
  ${[429, 566].map((x) => arrow(x, 367, x, 405, 'encrypted')).join('')}
  ${chip(429, 449, 'c₁', 'cipher', 97)}${chip(566, 449, 'c₂', 'cipher', 97)}
  ${text(497, 510, 'Encrypt locally', 'small cipher-label')}
  ${key(342, 602)}${chip(573, 581, 'cΣ', 'cipher', 97)}
  ${arrow(573, 618, 573, 662, 'encrypted')}${text(686, 649, 'Decrypt locally', 'small plain-label')}
  ${chip(573, 701, '12', 'plain', 95)}`;
const additionCharlie = `${text(1065, 378, 'Ciphertext addition', 'section-label cipher-label')}
  ${chip(963, 449, 'c₁', 'cipher', 97)}${text(1055, 463, '⊕', 'math-compact')}
  ${chip(1153, 449, 'c₂', 'cipher', 97)}
  ${arrow(1055, 490, 1055, 537, 'encrypted')}${chip(1055, 581, 'cΣ', 'cipher', 97)}`;
const additionFlow = addBoard(additionAlice, additionCharlie, `
  <g data-print-channel="ciphertexts-to-server">${arrow(632, 449, 899, 449, 'encrypted')}
    ${text(768, 424, 'Encrypted inputs', 'small cipher-label')}</g>
  <g data-print-channel="ciphertext-to-client">${arrow(989, 581, 636, 581, 'encrypted')}
    ${text(807, 555, 'Encrypted result', 'small cipher-label')}</g>`,
`<g data-audience-only>
  <rect class="audience-band" x="172" y="770" width="1256" height="82" rx="12"/>
  ${text(800, 802, 'Audience only · symbolic meaning', 'small')}
  ${text(800, 834, 'Encrypted 5 ⊕ encrypted 7 → encrypted result for 12 → decrypt to 12', 'small')}
</g>`);

function compactDocument(x: number, y: number, type: Parameters<typeof documentCard>[2]): string {
  return `<g transform="translate(${x} ${y}) scale(.8)">${documentCard(0, 0, type)}</g>`;
}

const serviceFlow = `${boundary(185, 750)}
  <g data-print-party="alice">
    ${text(377, 212, 'Alice · client', 'section-label')}
    ${character('alice', { x: 246, y: 402, scale: 1.11, pose: 'point' })}
    ${compactDocument(480, 322, 'plain')}
    ${text(480, 253, 'Confidential document', 'small plain-label')}
    ${arrow(480, 382, 480, 424, 'encrypted')}${text(606, 409, 'Encrypt locally', 'small cipher-label')}
    ${compactDocument(480, 481, 'cipher-input')}
    ${compactDocument(480, 623, 'cipher-response')}
    ${arrow(532, 675, 587, 714, 'encrypted')}${text(498, 704, 'Decrypt', 'small plain-label')}
    ${compactDocument(690, 713, 'answer')}
    ${key(248, 625)}
  </g>
  <g data-print-party="charlie">
    ${text(1192, 212, 'Charlie · compatible AI service', 'section-label')}
    ${server(1239, 446, true)}${server(1378, 446, true)}
    ${character('charlie', { x: 1450, y: 650, scale: .64, facing: 'left', pose: 'point' })}
    ${compactDocument(1038, 481, 'cipher-input')}${compactDocument(1038, 623, 'cipher-response')}
    ${arrow(1038, 540, 1038, 567, 'encrypted')}
    ${text(1295, 600, 'Evaluate on ciphertext', 'small cipher-label')}
  </g>
  <g data-print-channel="ciphertext-to-server">${arrow(596, 481, 925, 481, 'encrypted')}
    ${text(765, 452, 'Encrypted input', 'small cipher-label')}</g>
  <g data-print-channel="ciphertext-to-client">${arrow(925, 623, 594, 623, 'encrypted')}
    ${text(765, 592, 'Encrypted response', 'small cipher-label')}</g>
  ${text(800, 839, 'The server computes. Alice decrypts.', 'handwritten')}`;

export const dilemmaPrint = dilemmaStills[4].composition;
export const additionPrint = still('50-add-first-decrypt-later', 'Add first, decrypt later',
  'Complete additive flow with encrypted input and return arrows, local decryption and an audience annotation.', additionFlow, '').composition;
export const rsaPrint = withArt(rsaStills[5], `
  ${text(800, 164, `Modulus n = ${rsa.n}`, 'section-label')}
  <g data-print-rsa-keys transform="translate(304 21) scale(.62)">${rsaKeyRules}</g>
  <g data-print-rsa-correspondence transform="translate(200 191) scale(.75)">${svgArt(rsaStills[5])}</g>`);
export const circuitPrint = circuitStills[2].composition;
export const servicePrint = withArt(serviceStills[4], serviceFlow);
