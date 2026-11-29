import { character } from '../../illustration/character';
import { eve } from '../m6a/eve';
import { plaintext } from '../m6a/messenger';
import { arrow, key, lock, still, text, translate } from './art';

const title = 'Two Keys Are Better Than One';
const notes = `Disclose aloud that the snap-lock story, message, and sample ciphertext are authored. A padlock is a physical analogy for a public encryption key. The matching unlocking key stands for Bob’s private decryption key.

Assume Alice has Bob’s authentic public key. Alice and Bob need no pre-shared secret for public-key encryption. Recipients still need a trusted way to associate a public key with its owner. Bob keeps the private key to himself. Ask aloud what Eve can do with an open padlock and which key opens Alice’s box.

Encryption protects confidentiality. A digital signature uses a signing algorithm and a private signing key; the corresponding public key verifies the signature. In practice, hybrid encryption commonly establishes a symmetric key using public-key techniques and uses symmetric encryption for the message. Mention that verbally.

Sources: RFC 9180 §1 and §5, https://www.rfc-editor.org/rfc/rfc9180.html; RFC 8017 §7 and §8 for separate scheme examples, https://www.rfc-editor.org/rfc/rfc8017.html; NIST SP 800-57 Part 1 Rev. 5 for public-key assurance, https://csrc.nist.gov/pubs/sp/800/57/pt1/r5/final.`;

function handoff(): string {
  return `<path class="muted-line" d="M135 714 Q401 687 653 717M954 717Q1200 688 1464 712"/>
    ${character('alice', { x: 341, y: 465, scale: 1.43, pose: 'point' })}
    ${character('bob', { x: 1220, y: 465, scale: 1.43, pose: 'point', facing: 'left' })}
    <path class="flow-line" d="M1095 502 C974 452 927 451 881 455 M714 455Q578 455 466 505m12-17-12 17 22 1"/>
    ${lock(796, 467, 1.7, true)}
    ${text(796, 625, 'Open snap-lock', 'display-label')}
    <g data-owner="bob">${key(1289, 603, .9, -17, 'private')}</g>
    ${text(1372, 669, 'Unlocking key', 'story-label')}
    ${text(341, 767, 'Alice', 'person-name')}${text(1220, 767, 'Bob', 'person-name')}`;
}

function publicCopies(): string {
  return `
    ${character('bob', { x: 798, y: 256, scale: .9, pose: 'point' })}
    ${text(798, 444, 'Bob', 'person-name')}
    <g data-owner="bob">${key(927, 286, .72, 0, 'private')}${text(1134, 298, 'Private key', 'tech-label')}</g>
    <path class="flow-line" d="M746 339 Q524 355 297 496m12-17-12 17 22-1 M798 470v34m-9-13 9 13 9-13
      M852 339Q1067 352 1296 496m-22-1 22 1-13-17"/>
    ${text(800, 562, 'Public key', 'tech-label')}
    ${character('alice', { x: 263, y: 633, scale: .95, pose: 'hold' })}
    ${character('charlie', { x: 798, y: 633, scale: .95, pose: 'hold' })}
    ${eve(1333, 633, .95, 'excited', 'left')}
    ${[263, 798, 1333].map((x) => lock(x, 712, .72, true)).join('')}
    <path class="muted-line" d="M132 805Q797 790 1464 805"/>
    ${text(263, 850, 'Alice', 'person-name')}
    ${text(798, 850, 'Charlie', 'person-name')}
    ${text(1333, 850, 'Eve', 'person-name')}`;
}

export function box(x: number, y: number, state: 'loading' | 'closed' | 'recovered'): string {
  const open = state !== 'closed';
  return translate(x, y, `<g data-box="${state}">
    ${open
      ? '<path class="parcel-inner" d="M-88-28L-69-122 94-134 117-51Z"/><path class="parcel-edge" d="M-73-47L-59-112 90-122 104-58"/>'
      : '<path class="parcel-front" d="M-88-28L-64-51 117-51 88-28Z"/><path class="parcel-edge" d="M-2-29l26-22"/>'}
    <path class="parcel-side" d="M88-28L117-51 115 48 88 72Z"/>
    <path class="parcel-front" d="M-88-28L88-28 88 72-86 69Z"/>
    <path class="parcel-edge" d="M-79 57l155 3"/>
    ${lock(32, 9, .56, open)}
  </g>`);
}

export function messageSlip(x: number, y: number): string {
  return translate(x, y, `<g data-message-slip>
    <path class="box-paper" d="M-129-23Q0-29 130-23L127 23Q0 18-130 24Z"/>
    ${text(0, 9, plaintext, 'slip-text')}
  </g>`);
}

function boxJourney(): string {
  return `<path class="muted-line" d="M87 695 C326 677 507 689 662 697S1070 704 1507 689"/>
    <g class="custom-arms">
      ${character('alice', { x: 214, y: 385, scale: 1.05, pose: 'hold' })}
      ${character('charlie', { x: 548, y: 426, scale: 1.16, pose: 'run', expression: 'stand' })}
      ${character('bob', { x: 1329, y: 391, scale: 1.07, pose: 'hold' })}
    </g>
    ${eve(940, 385, 1.13, 'confused', 'left')}
    <g data-box-beat="seals">
      ${box(216, 572, 'loading')}
      ${messageSlip(215, 490)}
      <path class="flow-line" d="M201 534l15 14 15-14"/>
    </g>
    <g data-box-beat="carries">${box(557, 548, 'closed')}</g>
    <g data-box-beat="intercepts">
      ${box(948, 572, 'closed')}
      ${lock(855, 490, .59, true)}
      <path class="alarm outline" d="M1039 519l24 24m0-24-24 24"/>
    </g>
    <g data-box-beat="opens">
      ${box(1323, 571, 'recovered')}
      <g data-owner="bob">${key(1449, 556, .71, 154, 'private')}</g>
      <path class="actor-line" d="M1322 447Q1268 440 1237 472 M1334 445Q1420 450 1447 548"/>
      ${messageSlip(1321, 490)}
    </g>
    <path class="actor-line" d="M209 444Q147 444 117 476 M219 444Q282 432 312 473
      M542 492Q483 500 471 546 M552 491Q615 466 660 513"/>
    ${arrow(341, 596, 424)}${arrow(689, 596, 806)}${arrow(1083, 596, 1195)}
    ${text(216, 764, 'Alice seals', 'display-label')}
    ${text(557, 764, 'Charlie carries', 'display-label')}
    ${text(948, 764, 'Eve can’t open it', 'display-label')}
    ${text(1323, 764, 'Bob unlocks', 'display-label')}`;
}

function flow(): string {
  return `
    <g data-crypto-step="encrypt">
      ${lock(523, 290, 1.0, true)}
      ${text(523, 391, 'Bob’s public key', 'tech-label')}
      <path class="flow-line" d="M523 414v39m-9-13 9 13 9-13"/>
      ${text(523, 500, 'Encrypt', 'story-label')}
      ${arrow(405, 530, 640)}
    </g>
    <g data-crypto-step="decrypt">
      ${key(1037, 296, .94, 0, 'private')}
      ${text(1077, 391, 'Bob’s private key', 'tech-label')}
      <path class="flow-line" d="M1077 414v39m-9-13 9 13 9-13"/>
      ${text(1077, 500, 'Decrypt', 'story-label')}
      ${arrow(960, 530, 1196)}
    </g>
    ${([
      [253, 'Plaintext', plaintext, 'plain-fill'],
      [800, 'Ciphertext', '5C 81 DE 2A …', 'cipher-fill'],
      [1347, 'Plaintext', plaintext, 'decoded-fill'],
    ] as const).map(([x, label, line, fill]) => translate(x, 530, `<g data-flow-node="${label.toLowerCase()}">
      <rect class="device-screen ${fill}" x="-140" y="-58" width="280" height="120" rx="12"/>
      ${text(0, -17, label, 'tech-label')}
      ${text(0, 30, line, label === 'Ciphertext' ? 'code-text' : 'message-text')}
    </g>`)).join('')}
    ${text(800, 733, 'No pre-shared secret needed', 'display-label')}
    ${text(800, 781, 'Alice needs Bob’s authentic public key.', 'm6c-detail')}`;
}

export const asymmetricStills = [
  still('43-open-padlock', title, 'Bob gives Alice an open snap-lock padlock and keeps its unlocking key.', handoff(), notes),
  still('43-public-and-private', title, 'Alice, Charlie and Eve each get an identical open padlock. Bob alone keeps the private key.', publicCopies(), notes),
  still('43-locked-box-journey', title, 'Alice puts MEET AT DAWN in the box and closes Bob’s padlock. Charlie carries it; Eve intercepts it and tries another padlock. It stays closed until Bob opens it with the private key.', boxJourney(), notes),
  still('43-encrypt-and-decrypt', title, 'Alice encrypts plaintext with Bob’s authentic public key and Bob decrypts the ciphertext with his private key.', flow(), notes),
] as const;
