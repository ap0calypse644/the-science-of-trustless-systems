import { character } from '../../illustration/character';
import { poses } from '../../illustration/geometry';
import { speech } from '../m5c/art';
import { magnifier } from '../m6a/art';
import { eve } from '../m6a/eve';
import { arrow, message, paper, scraps, still, text } from './art';
import { cipherCounts, ciphertext, plaintext, renamedCounts } from './examples';

const researchNotes = `Disclose aloud that the intercepted text is an authored classroom sample, and that the English profile uses a different corpus. Frequencies can suggest where to look. They vary with the corpus, topic and sample length, and ranks can tie. An early surviving written account is al-Kindi’s treatise on deciphering cryptographic messages, which compares symbol counts to ordinary text and checks combinations. See al-Kindi, Risala fi istikhraj al-muamma, critical edition by Marayati, Mir Alam and al-Tayyan, pp. 216–218. English percentages from Peter Norvig’s original Google Books analysis, “Mayzner Revisited”, https://www.norvig.com/mayzner.html#letter`;
const exerciseNotes = `Disclose aloud that the message, key and deductions are pre-authored. Count only A–Z and ignore spaces and punctuation. The sample has 173 letters and 44 words. Word boundaries were deliberately preserved. The message is unusually repetitive to support discussion. Frequency ranks suggest hypotheses and do not guarantee a unique or correct decoding. A one-to-one substitution moves a letter’s count to its replacement without changing the count.`;

const englishProfile = [
  ['E', 12.49], ['T', 9.28], ['A', 8.04], ['O', 7.64], ['I', 7.57], ['N', 7.23],
] as const;
const cipherProfile = [
  ['T', 24.28], ['Z', 20.23], ['I', 7.51], ['L', 6.94], ['Q', 6.94], ['K', 6.36],
] as const;

const eveAtLetter = { x: 1317, y: 566, scale: 1.53 } as const;
const [gripX, gripY] = poses.suspicious.rightHand;

type Profile = readonly (readonly [string, number])[];

function bars(x: number, y: number, title: string, values: Profile, scale: number, percent: boolean, gold: boolean): string {
  return `<g data-profile="${gold ? 'ciphertext' : 'comparison'}" transform="translate(${x} ${y})">
    ${text(0, 0, title, 'subtitle start')}
    <path class="rail" d="M52 31v301"/>
    ${values.map(([letter, value], i) => {
      const row = 60 + 48 * i;
      return `<g data-symbol="${letter}" data-value="${value}">
        ${text(17, row + 8, letter, 'glyph')}
        <rect class="${gold ? 'bar-gold' : 'bar-blue'}" x="55" y="${row - 15}" width="${value * scale}" height="26" rx="3"/>
        ${text(67 + value * scale, row + 8, percent ? `${value.toFixed(2)}%` : String(value), 'chart-count start')}
      </g>`;
    }).join('')}
  </g>`;
}

function bookStack(x: number, y: number): string {
  return `<g transform="translate(${x} ${y})">
    <path class="book" d="M-126 2 L117-8 132 33-122 45Z M-103-52 115-45 110-10-111-13Z"/>
    <path class="book-edge" d="M-118-102 100-116 118-61-128-50Z M-139-146 81-155 101-115-123-102Z"/>
    <path class="fine" d="M-100 12l173-7 m-173 20l171-8 M-84-39l164 4 m-174-50 162-10 m-167-36 162-9"/>
  </g>`;
}

function lightbulb(x: number, y: number): string {
  return `<g transform="translate(${x} ${y})">
    <path class="bulb" d="M-17 22 Q-20 13-28 4 Q-53-30-27-48 Q0-70 27-48 Q53-29 27 4 Q21 13 17 22Z"/>
    <path class="guide" d="M-15 29h30 m-26 8h22 m-11-30v14 M-55-14h-15 M55-14h15 M-46-56l-10-11 M43-56l10-11 M0-70v-14"/>
  </g>`;
}

function allCounts(): string {
  const baseline = 770;
  return `<g data-counts>
    <path class="grid" d="M103 578h1384 M103 674h1384 M103 ${baseline}h1384"/>
    ${cipherCounts.map(([letter, count], index) => {
      const x = 131 + index * 53.1;
      const height = 4.55 * count;
      return `<g data-count-letter="${letter}" data-count="${count}">
        ${count ? `<rect class="${index < 2 ? 'bar-gold' : 'bar-muted'}" x="${x - 17}" y="${baseline - height}" width="34" height="${height}" rx="2"/>`
          : `<path class="bar-zero" d="M${x - 16} ${baseline}h32"/>`}
        ${text(x, baseline - height - 12, String(count), 'chart-count')}
        ${text(x, baseline + 41, letter, 'glyph')}
      </g>`;
    }).join('')}
  </g>`;
}

const patterns = [
  { cipher: 'ZIT', partial: 'T_E', guess: 'THE', clues: 'I → H' },
  { cipher: 'ZIT STZZTK', partial: 'THE _ETTE_', guess: 'THE LETTER', clues: 'S → L · K → R' },
  { cipher: 'DTTZ DT', partial: '_EET _E', guess: 'MEET ME', clues: 'D → M' },
] as const;

function deductions(): string {
  return `<g data-deductions>
    ${text(277, 348, 'Ciphertext', 'label')}
    ${text(650, 348, 'Letters found so far', 'label')}
    ${text(1020, 348, 'Word guess', 'label')}
    ${text(1363, 348, 'New guesses', 'label')}
    ${patterns.map(({ cipher, partial, guess, clues }, index) => {
      const y = 431 + index * 135;
      return `<g data-deduction>
        <path class="rail" d="M103 ${y + 44}H1490"/>
        ${text(277, y, cipher, 'code')}
        ${arrow(414, y - 12, 470)}
        ${text(650, y, partial, 'code')}
        ${arrow(800, y - 12, 856)}
        ${text(1020, y, guess, 'code blue-letters')}
        ${text(1363, y, clues, 'label')}
      </g>`;
    }).join('')}
  </g>`;
}

export const patternStills = [
  still('38-repeated-letters', 'Patterns Never Lie', 'Eve picks up the intercepted letter. Her magnifier draws attention to repeated T and Z symbols.',
    `${paper(81, 222, 1129, 333)}
      ${text(126, 294, 'Intercepted letter', 'subtitle start')}
      ${message(125, 353, ciphertext, 'intercept', 'TZ')}
      ${eve(eveAtLetter.x, eveAtLetter.y, eveAtLetter.scale, 'suspicious', 'left')}
      ${magnifier(eveAtLetter.x - gripX * eveAtLetter.scale, eveAtLetter.y + gripY * eveAtLetter.scale, 1.1, -35)}
      ${scraps(1119, 706)}${scraps(1404, 754)}
      ${text(434, 691, 'The same symbols keep turning up.', 'caption')}`,
    `${researchNotes}\n\nAsk the room what repeats. Give them time to notice before moving to the library.`),
  still('38-library-counts', 'Patterns Never Lie', 'In the library, Eve makes tally marks for letters in ordinary English.',
    `<path class="rail" d="M154 255H585 M148 389H573 M156 520H588"/>
      ${bookStack(345, 466)}${bookStack(489, 685)}
      ${eve(724, 426, 1.6, 'suspicious')}
      <path class="book" d="M612 643q119-18 216-6l-6 37-219 1z"/>
      ${paper(900, 258, 550, 416)}
      ${text(1171, 328, 'Letter tally', 'subtitle')}
      ${text(1171, 377, 'Ordinary English', 'caption')}
      ${['E', 'T', 'A'].map((letter, i) => {
        const y = 443 + 68 * i;
        return `<g>${text(978, y, letter, 'code')}
          <path class="guide" d="M1045 ${y - 31}v29 m15-29v29 m15-29v29 m15-29v29 m-57-3 66-22
            m34-4v29 m15-29v29 m15-29v29 ${i === 0 ? 'm15-29v29 m-57-3 66-22 m35-4v29' : i === 1 ? 'm15-29v29' : ''}"/></g>`;
      }).join('')}`,
    `${researchNotes}\n\nThe tally marks are an illustration of collecting evidence. The next hold uses the sourced corpus percentages.`),
  still('38-frequency-comparison', 'Patterns Never Lie', 'Eve compares the share of the six most common symbols in each sample. She wonders whether the largest ciphertext bar stands for E.',
    `${bars(118, 273, 'Google Books English', englishProfile, 18, true, false)}
      ${bars(819, 273, 'Intercepted letter', cipherProfile, 18, true, true)}
      ${text(123, 678, 'Six most frequent letters in each sample', 'small start')}
      ${text(123, 748, 'Could the most common symbol stand for E?', 'caption start')}
      ${eve(1417, 681, .78, 'excited')}${lightbulb(1426, 559)}`,
    `${researchNotes}\n\nPause for a verbal prediction. Reveal the comparison here and leave actual decoding for slide 39.`),
];

const title = 'Frequency Analysis';

export const frequencyStills = [
  still('39-intercepted-message', title, 'Eve reads the complete five-line ciphertext.',
    `${paper(79, 209, 1176, 371)}
      ${text(133, 285, 'Ciphertext', 'subtitle start')}
      ${message(134, 357, ciphertext, 'intercept')}
      ${eve(1375, 539, 1.23, 'confused', 'left')}
      ${text(133, 655, '173 letters · 44 words', 'caption start')}`,
    exerciseNotes),
  still('39-letter-counts', title, 'Highlighted T and Z occurrences lead into counts for all 26 letters. T appears 42 times and Z 35 times.',
    `${paper(83, 182, 937, 298)}
      ${message(115, 239, ciphertext, 'compact', 'TZ')}
      ${text(1102, 243, 'Most frequent symbols', 'caption start')}
      ${text(1102, 328, 'T · 42', 'strong start')}
      ${text(1304, 328, 'Z · 35', 'strong start')}
      ${text(1102, 413, '173 total letters', 'caption start')}
      ${allCounts()}`,
    `${exerciseNotes}\n\nGrow the bars from the highlighted repetitions in the motion pass. Ask which plaintext letters are plausible for T and Z.`),
  still('39-word-deductions', title, 'Tentative guesses turn ZIT into T underscore E. THE suggests I to H. The patterns in THE LETTER and MEET ME supply more candidate letters.',
    `${text(800, 256, 'Initial guesses    T → E     ·     Z → T', 'subtitle')}
      ${deductions()}`,
    `${exerciseNotes}\n\nStart with T to E and Z to T as guesses. Substitute those letters into ZIT, giving T_E. Pause so the audience can suggest THE before filling I to H. Then compare THE _ETTE_ with THE LETTER and _EET _E with MEET ME. Verify candidate letters against the rest of the message.`),
  still('39-plaintext-reveal', title, 'Eve reveals the complete five-line plaintext and asks who needs brute force. Alice facepalms.',
    `${paper(75, 213, 1172, 376)}
      ${text(125, 289, 'Plaintext', 'subtitle start')}
      ${message(125, 361, plaintext, 'cleartext blue-letters')}
      ${eve(1101, 697, .85, 'excited')}
      ${speech(847, 685, 364, 'Who needs brute force?')}
      ${character('alice', { x: 1397, y: 577, scale: 1.21, pose: 'facepalm', facing: 'left', headwear: 'plume' })}`,
    exerciseNotes),
  still('39-same-patterns', title, 'Renaming the six most frequent symbols keeps each frequency fixed. The bar shapes and six counts match across ciphertext and plaintext.',
    `${bars(120, 265, 'Ciphertext symbols', cipherCounts.slice(0, 6), 10, false, true)}
      ${bars(808, 265, 'Plaintext letters', renamedCounts, 10, false, false)}
      ${text(800, 714, 'Different letters, same counts.', 'subtitle')}`,
    `${exerciseNotes}\n\nTrace T42 to E42 and Z35 to T35. Equal counts stay equal. The same invariance applies to the other 20 symbols.`),
];
