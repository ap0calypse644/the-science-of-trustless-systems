import { character } from '../../illustration/character';
import { coffee, speech } from '../m5c/art';
import { eve } from '../m6a/eve';
import { plaintext } from '../m6a/messenger';
import { arrow, device, key, lock, still, text, translate } from './art';

const title = 'The Key Distribution Problem';
const sharedLabel = 'Toy key · K1';
const ciphertext = '8F 2C A7 91 …';
const notes = `Disclose aloud that the toy key label K1, the messages and the ciphertext bytes are authored. K1 is a label, and the bytes are illustrative.

Symmetric encryption assumes that Alice and Bob already share a secret key securely. In this story Eve observes the same insecure channel as Bob. Sending the secret through it gives Eve the key and lets her read the conversation too.

Alice and Bob could establish a shared secret in person or through a pre-existing trusted confidential channel. Wrapping Key 1 under Key 2 leaves Bob needing Key 2. Repeating it just moves the problem to the next key. Ask aloud where Bob could get the last key safely.

Source: NIST SP 800-57 Part 1 Rev. 5, key establishment and key transport. https://csrc.nist.gov/pubs/sp/800/57/pt1/r5/final`;

function conversation(): string {
  return `<path class="read-line" d="M-158-26 H134Q145-26 145-15V9Q145 21 134 21H-120l-19 12 4-12H-158Q-170 21-170 10V-15Q-170-26-158-26Z"/>
    ${text(-13, 9, plaintext, 'message-text')}
    <path class="read-line" d="M-39 28 H153Q163 28 163 37V49Q163 57 153 57l-11 8 1-8H-39Q-49 57-49 48V36Q-49 28-39 28Z"/>
    ${text(57, 51, 'See you there.', 'm6c-detail')}`;
}

function endpoints(shared: boolean): string {
  return `
    ${character('alice', { x: 162, y: 391, scale: 1.03, pose: 'point' })}
    ${character('bob', { x: 1438, y: 391, scale: 1.03, facing: 'left', pose: shared ? 'point' : 'confused' })}
    ${text(162, 623, 'Alice', 'person-name')}${text(1438, 623, 'Bob', 'person-name')}
    ${device(468, 413, text(0, -17, plaintext, 'message-text') + text(0, 33, 'Plaintext', 'm6c-detail'), 'plain-fill')}
    ${device(1132, 413, shared ? conversation() : text(0, -17, ciphertext, 'code-text') + text(0, 33, 'Ciphertext', 'm6c-detail'), shared ? 'decoded-fill' : 'cipher-fill')}
    ${arrow(707, 414, 894)}
    ${text(799, 384, 'Ciphertext', 'm6c-detail')}
    ${key(336, 556, .55)}${text(500, 566, sharedLabel, 'tech-label')}
    ${shared
      ? key(1004, 556, .55) + text(1168, 566, sharedLabel, 'tech-label')
      : text(1130, 566, 'Key missing', 'tech-label missing')}`;
}

function onTheWire(): string {
  return `<g data-insecure-channel>
      <path class="key-route" d="M492 300C539 234 666 237 752 237 M854 237C988 237 1063 234 1108 300m-15-8 15 8-2-17"/>
      ${text(800, 211, 'Key sent in the open', 'story-label')}
      ${key(787, 237, .48)}
      <path class="key-route" d="M805 264V335 M805 443v89m-10-15 10 15 10-15"/>
    </g>
    ${endpoints(true)}
    <g data-key-copy>${key(705, 564, .46)}${text(827, 573, 'Copied K1', 'm6c-detail')}</g>
    ${eve(565, 687, .75, 'stand')}
    ${text(565, 849, 'Eve', 'person-name')}
    ${translate(808, 718, device(0, 0, conversation(), 'decoded-fill'), .86)}
    <path class="desk-line" d="M1006 811h116m-101 0v25m84-25v25"/>
    ${coffee(1049, 792, .64)}`;
}

export const wrappedKeys = [
  { key: 'Key 1', needs: 'Key 2', response: 'I need Key 2.' },
  { key: 'Key 2', needs: 'Key 3', response: 'Now I need Key 3.' },
  { key: 'Key 3', needs: 'Key 4', response: 'And Key 4?' },
] as const;

function recursion(): string {
  return `
    ${character('alice', { x: 183, y: 404, scale: 1.32, pose: 'point', expression: 'confused' })}
    ${character('bob', { x: 1422, y: 404, scale: 1.32, facing: 'left', pose: 'confused' })}
    ${text(183, 694, 'Alice', 'person-name')}${text(1422, 694, 'Bob', 'person-name')}
    ${text(495, 248, 'Alice sends', 'display-label')}${text(1141, 248, 'Bob still needs', 'display-label')}
    ${wrappedKeys.map((row, index) => {
      const y = 323 + index * 159;
      return translate(0, y, `<g data-wraps="${row.key}" data-needs="${row.needs}">
        <path class="vignette-paper" d="M324-47 Q545-51 769-47L761 48Q548 45 329 49Z"/>
        ${key(373, 1, .42)}
        ${text(491, 11, row.key, 'tech-label')}
        ${lock(594, -9, .42)}
        ${text(688, 8, 'with ' + row.needs, 'm6c-detail')}
        ${arrow(792, 0, 947)}
        ${text(1141, 11, row.response, 'story-label')}
      </g>`);
    }).join('')}
    <path class="key-route" d="M1080 367Q1016 422 785 408Q630 407 538 425m14-13-14 13 18 5
      M1080 526Q1016 581 785 567Q630 566 538 584m14-13-14 13 18 5
      M1080 684Q1016 739 785 725Q630 724 538 743m14-13-14 13 18 5"/>
    ${text(529, 807, 'Key 4 …', 'tech-label')}`;
}

const keyRows = [
  { y: 458, x: 563, count: 3 },
  { y: 513, x: 476, count: 5 },
  { y: 569, x: 402, count: 7 },
  { y: 622, x: 331, count: 9 },
  { y: 682, x: 260, count: 11 },
  { y: 745, x: 188, count: 13 },
] as const;
const tilts = [-22, 22, -13, 175, 36, -28, 155];

function pile(): string {
  return `<path class="muted-line" d="M94 780Q553 792 1014 781 Q1237 797 1507 781"/>
    ${character('alice', { x: 637, y: 438, scale: 1.28, pose: 'frustrated', instance: 'buried-alice' })}
    <g data-key-pile>
      <path class="key-shadow" d="M170 776Q281 712 335 639Q426 547 531 480Q560 460 600 469
        Q706 457 781 507Q880 575 946 693L1015 779Z"/>
      ${keyRows.map(({ y, x, count }, row) => Array.from({ length: count }, (_, column) =>
        key(x + 60 * column, y + (column % 3) * 12, .67 + .05 * ((column + row) % 3), tilts[(row * 2 + column) % tilts.length]),
      ).join('')).join('')}
    </g>
    <path class="flow-line" d="M573 362l-13-18m78-4 3-22m59 42 15-16"/>
    ${character('bob', { x: 1110, y: 590, scale: 1.1, pose: 'hold', expression: 'confused', facing: 'left' })}
    ${speech(1110, 471, 225, 'Still waiting…')}
    ${text(1110, 834, 'Bob', 'person-name')}
    ${eve(1362, 608, 1.0, 'stand')}
    <path class="desk-line" d="M1393 718h114m-101 0v62m84-62v62"/>
    ${coffee(1438, 691, .67)}
    ${text(1362, 834, 'Eve', 'person-name')}`;
}

export const distributionStills = [
  still('42-missing-key', title, 'Alice has the toy shared secret. Bob receives unreadable ciphertext and has no key.', endpoints(false), notes),
  still('42-key-in-the-open', title, 'Alice sends K1 in the open; Eve copies it. Bob decrypts and Eve reads the same conversation over coffee.', onTheWire(), notes),
  still('42-keys-all-the-way-down', title, 'Alice encrypts Key 1 with Key 2. Bob asks for Key 2, which Alice wraps with Key 3, which she wraps with Key 4. Bob now needs Key 4.', recursion(), notes),
  still('42-key-mountain', title, 'Alice is buried under a mountain of keys. Bob is still waiting and Eve relaxes with her coffee.', pile(), notes),
] as const;
