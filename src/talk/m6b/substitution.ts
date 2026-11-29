import { character } from '../../illustration/character';
import { speech } from '../m5c/art';
import { eve } from '../m6a/eve';
import { arrow, scraps, still, text } from './art';
import { alphabet, substitution } from './examples';

const title = 'A Better Secret';
export const permutation = '403,291,461,126,605,635,584,000,000';
const notes = `Disclose aloud that the 26-letter permutation is an authored classroom key. Each plaintext letter has one unique ciphertext letter. The first position has 26 choices, the second 25, and so on to one choice. The resulting 26! includes the identity. The Caesar comparison counts its 25 nontrivial shifts. A larger keyspace frustrates a naive search, while the same substitution still preserves repetitions.`;
const letterX = (index: number) => 332 + 45 * index;

export function strip(letters: string, y: number, kind: string, label: string, tile: string): string {
  return `<g data-strip="${kind}">${text(105, y + 36, label, 'label start')}
    ${Array.from(letters, (letter, index) => {
      const x = letterX(index);
      const traced = (kind === 'ciphertext' || kind === 'aligned') && 'QWE'.includes(letter);
      const style = traced ? 'gold-tile' : tile;
      return `<g data-position="${index}"><rect class="${style}" x="${x - 21}" y="${y}" width="42" height="55" rx="5"/>
        ${text(x, y + 37, letter, 'glyph')}</g>`;
    }).join('')}</g>`;
}

function rearrangementPaths(): string {
  return [...'QWE'].map((letter) => {
    const from = alphabet.indexOf(letter);
    const to = substitution.indexOf(letter);
    const start = letterX(from);
    const end = letterX(to);
    return `<path class="shuffle-guide" data-flying-letter="${letter}" data-from="${from}" data-to="${to}"
      d="M${start} 389 C${start} 437 ${end} 417 ${end} 477m-8-12 8 12 8-12"/>`;
  }).join('');
}

export const substitutionStills = [
  still('37-shuffled-alphabet', title, 'Alice takes the aligned Caesar alphabets and rearranges the lower strip. The final mapping begins A to Q, B to W, C to E.',
    `${strip(alphabet, 221, 'plaintext', 'Plaintext', 'blue-tile')}
      ${strip(alphabet, 320, 'aligned', 'Aligned start', 'neutral')}
      ${rearrangementPaths()}
      ${strip(substitution, 493, 'ciphertext', 'Rearranged', 'violet-tile')}
      ${text(359, 660, 'A → Q', 'strong')}${text(585, 660, 'B → W', 'strong')}${text(811, 660, 'C → E', 'strong')}
      ${character('alice', { x: 1254, y: 639, scale: .91, pose: 'excited', headwear: 'plume', facing: 'left' })}`,
    `Open by pointing out the aligned starting rows from slide 36. In the motion pass, move each lower tile to its unique destination in the rearranged row. The top row stays fixed.\n\n${notes}`),
  still('37-keyspace', title, 'A substitution key can use any one-to-one ordering of the 26 letters. The full keyspace includes the identity.',
    `${text(800, 256, '26 × 25 × … × 1', 'equation')}
      <path class="guide" d="M566 293 Q809 300 1031 292"/>
      ${text(800, 408, `26! = ${permutation}`, 'equation')}
      ${text(800, 481, 'possible rearrangements, including the identity', 'caption')}
      <path class="rail" d="M423 585 H1177"/>
      ${text(800, 655, 'Caesar has 25 nontrivial shifts', 'subtitle')}
      ${arrow(602, 730, 999)}
      <rect class="neutral" x="494" y="703" width="88" height="55" rx="6"/>
      <rect class="gold-tile" x="1019" y="703" width="88" height="55" rx="6"/>
      ${text(538, 741, 'A', 'glyph')}${text(1063, 741, 'D', 'glyph')}`,
    notes),
  still('37-brute-force-joke', title, 'Alice celebrates the much larger keyspace while Eve sits among discarded attempts.',
    `<path class="rail" d="M121 742 Q410 759 677 745 M864 745 Q1175 752 1473 741"/>
      ${character('alice', { x: 452, y: 472, scale: 1.53, pose: 'excited', headwear: 'plume' })}
      ${speech(436, 292, 353, 'Try brute-forcing that!')}
      ${eve(1144, 459, 1.55, 'confused', 'left')}
      ${speech(1150, 291, 449, "You've got to be kidding me.")}
      ${scraps(899, 700)}${scraps(1063, 742)}${scraps(1306, 714)}${scraps(1457, 735)}`,
    `${notes}\n\nLet the joke land. Ask what Eve might try other than enumerating keys. Save the frequency evidence for the next slide.`),
];
