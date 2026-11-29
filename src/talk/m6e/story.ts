import { character, type CharacterOptions } from '../../illustration/character';
import { bubble } from '../../illustration/props';
import { arrow, boundary, chip, key, still, text } from './art';

const dilemmaTitle = 'Can you calculate what you cannot see?';
const dilemmaNotes = `Tell the audience this is a staged, fictional handoff. Alice has private numbers; Charlie is merely curious. The scribbles represent unreadable ciphertext. The ordinary calculator has no way to interpret these symbols as inputs to the desired calculation. Leave the question open at the freeze.`;

export function sheet(x: number, y: number, angle: number, encrypted: boolean): string {
  return `<g data-story-paper="${encrypted ? 'ciphertext' : 'private-numbers'}" transform="translate(${x} ${y}) rotate(${angle})">
    <path class="paper" d="M-70-82L42-84 72-53 69 82-68 86Z"/><path class="paper-rule" d="M42-84l1 32 29-1"/>
    ${text(0, -12, encrypted ? '◇ ⌁ ▪' : '18   27', encrypted ? 'cipher-code' : 'number')}
    ${text(0, 39, encrypted ? '▧ ⋮ ⊙' : '43   16', encrypted ? 'cipher-code' : 'number')}
  </g>`;
}

function calculator(x: number, y: number): string {
  return `<g data-prop="calculator" transform="translate(${x} ${y}) rotate(-10)">
    <path class="paper" d="M-46-65L47-66 49 60Q1 69-47 61Z"/>
    <rect x="-32" y="-48" width="64" height="29" rx="3" class="he-chip plain"/>
    <path class="he-outline" d="M-21 0h3m18 0h3m18 0h3m-45 20h3m18 0h3m18 0h3m-45 20h3m18 0h3m18 0h3"/>
  </g>`;
}

export function handoff(alice: CharacterOptions, charlie: CharacterOptions, props: string): string {
  return `<path class="floor" d="M370 707Q800 700 1240 707"/>
    ${character('alice', { x: 505, y: 357, scale: 1.95, ...alice })}
    ${character('charlie', { x: 1100, y: 357, scale: 1.95, facing: 'left', ...charlie })}
    ${props}
    ${text(alice.x ?? 505, 762, 'Alice', 'story')}${text(charlie.x ?? 1100, 762, 'Charlie', 'story')}`;
}

const puzzled = handoff({ pose: 'hold' }, { pose: 'confused', angles: { head: -10 } },
  sheet(932, 443, -14, true) + calculator(1242, 508) + text(1168, 287, '?', 'handwritten'));

export const dilemmaStills = [
  still('49-private-paper', null, 'Alice hands Charlie a page of private numbers and asks him to calculate something.',
    handoff({ x: 555, pose: 'point' }, { x: 994, pose: 'point' },
      sheet(776, 415, -12, false) + bubble(490, 217, 428, 'Can you calculate this for me?', 1)), dilemmaNotes),
  still('49-paper-back', null, 'Charlie leans in to read the numbers with curiosity. Alice snatches the paper back.',
    handoff({ x: 526, pose: 'point', expression: 'confused' }, { x: 1017, pose: 'hold', angles: { head: 21 } },
      sheet(663, 410, -24, false) + arrow(875, 352, 751, 344)
      + bubble(968, 213, 288, 'Oh, what’s this?', -1)), dilemmaNotes),
  still('49-unreadable-paper', null, 'Alice encrypts the numbers and hands the resulting unreadable symbols to Charlie.',
    handoff({ x: 555, pose: 'point' }, { x: 994, pose: 'point' },
      sheet(776, 415, -12, true) + bubble(490, 217, 396, 'Try the encrypted version.', 1)), dilemmaNotes),
  still('49-calculator-dilemma', null, 'Charlie looks from the encrypted page to his calculator, unsure how to proceed.',
    puzzled, dilemmaNotes),
  still('49-title-question', dilemmaTitle, 'The dilemma freezes on Charlie, the unreadable page and the ordinary calculator.',
    puzzled, dilemmaNotes),
] as const;

const addTitle = 'Add first, decrypt later';
const addNotes = `Disclose aloud that the marks, token IDs, dialogue and ciphertext flow are authored illustrations. The visible numbers start on Alice’s side. The compatible additive homomorphic scheme lets Charlie combine ciphertexts so decryption yields the sum 12. The operation symbol ⊕ represents the scheme’s ciphertext-domain operation. It need not be ordinary integer addition. Paillier is a primary example, where a particular ciphertext multiplication corresponds to plaintext addition. This example does not use the RSA scheme on slide 51.

Assume matching keys and encoding, adequate plaintext range and correct evaluation. Charlie receives ciphertexts and keeps an encrypted result until he returns it. Only Alice retains the secret key. The last strip explains E(5), E(7) and the encrypted result to the audience. The ciphertexts do not carry the input or result as plaintext labels. The evaluated result decrypts to 12 and need not match the bits of a fresh encryption of 12. Source: https://www.cs.tau.ac.il/~fiat/crypt07/papers/Pai99pai.pdf`;

export function addBoard(alice: string, charlie: string, transfer = '', audience = ''): string {
  return `${boundary(196, 631)}
    <g data-party="alice">${text(392, 227, 'Alice · keyholder', 'section-label')}
      ${character('alice', { x: 239, y: 315, scale: 1.16, pose: 'point' })}
      ${alice}
    </g>
    <g data-party="charlie">${text(1190, 227, 'Charlie · evaluator', 'section-label')}
      ${character('charlie', { x: 1362, y: 315, scale: 1.16, facing: 'left', pose: 'point' })}
      ${charlie}
    </g>${transfer}${audience}`;
}

const inputs = chip(430, 374, '5', 'plain') + chip(558, 374, '7', 'plain');
const cipherInputs = chip(430, 374, 'c₁', 'cipher') + chip(558, 374, 'c₂', 'cipher');
const retainedKey = key(357, 549);
const operate = `<g data-cipher-add>
  ${chip(938, 374, 'c₁', 'cipher', 94)}${text(1022, 388, '⊕', 'math-compact')}${chip(1103, 374, 'c₂', 'cipher', 94)}
  ${arrow(1015, 421, 1015, 482, 'encrypted')}${chip(1015, 525, 'cΣ', 'cipher')}
  ${text(1075, 295, 'Ciphertext addition', 'cipher-label')}
</g>`;
const returned = `<g data-transfer="encrypted-return">
  ${arrow(1005, 533, 628, 533, 'encrypted')}${text(800, 490, 'Encrypted result', 'small cipher-label')}
</g>`;
const encryptedReceived = chip(558, 533, 'cΣ', 'cipher');
const opened = `<g data-local-decryption>
  ${chip(460, 401, 'cΣ', 'cipher')}${arrow(525, 401, 622, 401, 'encrypted')}
  ${chip(686, 401, '12', 'plain', 96)}${text(572, 345, 'Decrypt locally', 'small plain-label')}
</g>`;

const annotation = `<g data-audience-only>
  <rect x="148" y="683" width="1304" height="159" rx="14" class="audience-band"/>
  ${text(800, 728, 'Audience only · symbolic labels', 'section-label')}
  ${text(610, 793, 'Encrypted 5 ⊕ encrypted 7 → encrypted result for 12', 'label')}
  ${arrow(1081, 784, 1230, 784, 'encrypted')}${text(1143, 763, 'decrypt', 'small')}
  ${text(1310, 798, '12', 'number plain-label')}
</g>`;

export const additionStills = [
  still('50-private-inputs', addTitle, 'Alice starts with the private numbers 5 and 7. Charlie has no inputs yet.',
    addBoard(inputs + text(495, 454, 'Private inputs', 'plain-label'), ''), addNotes),
  still('50-encrypt-inputs', addTitle, 'Alice encrypts both inputs under one illustrative additive scheme and retains her secret key.',
    addBoard(cipherInputs + retainedKey + text(493, 302, 'Encrypt locally', 'plain-label'), ''), addNotes),
  still('50-add-ciphertexts', addTitle, 'Charlie receives two compatible ciphertexts and combines them with the scheme’s ciphertext addition operation.',
    addBoard(retainedKey, operate, `<g data-transfer="encrypted-send">
      ${arrow(593, 374, 870, 374, 'encrypted')}${text(737, 338, 'Ciphertexts', 'small cipher-label')}</g>`), addNotes),
  still('50-return-ciphertext', addTitle, 'Charlie sends only the encrypted result to Alice.',
    addBoard(retainedKey + encryptedReceived, chip(1070, 533, 'cΣ', 'cipher'), returned), addNotes),
  still('50-decrypt-sum', addTitle, 'Alice decrypts the returned ciphertext locally with the retained key and learns 12.',
    addBoard(retainedKey + opened, ''), addNotes),
  still('50-audience-equation', addTitle, 'An audience-only annotation maps the encrypted inputs to 5 and 7 and the returned result to 12 after local decryption.',
    addBoard(retainedKey + opened, operate, '', annotation), addNotes),
] as const;
