import { character } from '../../illustration/character';
import { speech } from '../m5c/art';
import { eve } from '../m6a/eve';
import { arrow, still, text } from './art';
import { fixedLetter, keypresses, sampleInput, sampleOutput, settings, toyRotorLetters } from './examples';
import { machine, operator, rotorSpool } from './machine';

const history = `Disclose aloud that the introductory shifting wheel and its sample letters are authored. The visual assembly is a teaching transition between mechanisms. Polyalphabetic ideas precede Enigma. Enigma was a family of electromechanical machines. Marian Rejewski, Jerzy Różycki and Henryk Zygalski worked on its early cryptanalysis in the Polish Cipher Bureau. Their work was shared with Britain and France before the war and informed continuing work at Bletchley Park. Designs, settings and success varied. See Marian Rejewski, “How Polish Mathematicians Deciphered the Enigma”, https://historiainformatyki.pl/dokument.php?handle=1&sygn=VII%2F1%2F13 and the National Museum of Computing, https://www.tnmoc.org/bh-3-the-polish-connection`;
const enigmaNotes = `Disclose aloud that the contacts and outputs are shown from a precomputed example. This is a three-rotor Enigma I example with I, II, III from left to right, reflector B, ring settings AAA, starting windows AAA and no plugboard cables. The drawing uses letters for window positions. A corresponds to 01 on numbered windows. The uncabled plugboard passes each letter through. The right rotor advances before each shown signal. These five presses stay short of turnover, so the left and middle rotors stay at A. The schematic omits the identity entry wheel, detailed wiring, and the full stepping mechanism. Compare the recovered letters only after restarting from identical settings. Historical wiring and cabinet reference: https://www.cryptomuseum.com/crypto/enigma/wiring.htm and https://www.cryptomuseum.com/crypto/enigma/i/index.htm. Independent example: https://github.com/NuMetriq/enigma-simulator#try-an-example`;

const title40 = 'What If the Cipher Keeps Changing?';
const title41 = 'The Enigma Machine';

function letters(letters: string, y: number, style: string, kind: string): string {
  return `<g data-letter-row="${kind}">${Array.from(letters, (letter, index) => {
    const x = 400 + index * 185;
    return `<g data-slot="${index}"><rect class="${style}" x="${x - 47}" y="${y - 43}" width="94" height="65" rx="9"/>
      ${text(x, y + 4, letter, 'strong')}</g>`;
  }).join('')}</g>`;
}

function wheel(x: number, y: number): string {
  return `<g data-toy-wheel transform="translate(${x} ${y})">
    <circle class="blue-tile" r="131"/><circle class="gold-tile" r="94"/><circle class="key-face" r="38"/>
    <path class="guide" d="M-81-29A86 86 0 0 1 48-72l-25-4m25 4-12-20"/>
    ${text(-4, 14, '↻', 'strong')}
    ${['T', 'X', 'K', 'R', 'B'].map((letter, index) => {
      const angle = (index - 1.2) * .56;
      return text(108 * Math.sin(angle), 108 * Math.cos(angle) + 8, letter, 'glyph');
    }).join('')}
  </g>`;
}

export const rotorStills = [
  still('40-fixed-substitution', title40, 'Five E occurrences in the previous plaintext each map to T under the same substitution.',
    `${text(800, 251, 'Five occurrences of E', 'subtitle')}
      ${letters('EEEEE', 375, 'blue-tile', 'input')}
      ${Array.from({ length: 5 }, (_, i) => {
        const x = 400 + i * 185;
        return `<path class="guide" d="M${x} 414v85m-10-12 10 12 10-12"/>`;
      }).join('')}
      ${letters(fixedLetter, 590, 'gold-tile', 'output')}
      ${text(800, 737, 'One fixed substitution', 'caption')}`,
    `${history}\n\nLift five E tokens from slide 39 in the motion pass. Ask what every E becomes under the same key.`),
  still('40-rotating-substitution', title40, 'An illustrative rotating wheel maps the five E occurrences to T X K R B. These are toy wheel outputs.',
    `${letters('EEEEE', 245, 'blue-tile', 'input')}
      ${wheel(770, 451)}
      ${text(1000, 425, 'A different mapping', 'caption start')}
      ${text(1000, 469, 'after each step', 'caption start')}
      ${letters(toyRotorLetters, 683, 'gold-tile', 'output')}
      ${text(800, 794, 'Toy wheel outputs · not Enigma ciphertext', 'caption')}
      ${eve(1358, 568, 1.12, 'confused', 'left')}`,
    `${history}\n\nPoint out why Eve’s old assumption fails once the mapping changes at each position.`),
  still('40-machine-assembly', title40, 'An exploded drawing links the previous wheel idea to a stylized metal rotor bank and cabinet. Alice appears as a radio operator.',
    `<path class="template" d="M525 305q106 59 106 190 m120-254v260 m213-170q-86 61-117 155 M1133 438q-97 42-134 86"/>
      ${rotorSpool(543, 296, .83)}${rotorSpool(752, 260, .84)}${rotorSpool(963, 301, .85)}
      <g transform="translate(1110 405)">
        <path class="guide" d="M0 7q54-72 141-31 m-117 45q61-56 144-7 m-122 30q63-45 120 3"/>
        <g transform="translate(170 20)">
          ${Array.from({ length: 8 }, (_, i) => `<rect class="metal" x="-6" y="-34" width="12" height="15" rx="2" transform="rotate(${i * 45})"/>`).join('')}
          <circle class="metal" r="28"/><circle class="metal" r="11"/>
        </g>
      </g>
      <path class="casing" d="M455 506 1059 501 1124 709H395Z"/>
      <path class="metal" d="M482 535 1034 533 1080 670H440Z"/>
      <path class="dark-metal" d="M536 553h433l20 87H511Z"/>
      ${Array.from({ length: 8 }, (_, i) => `<circle class="key-face" cx="${561 + i * 54}" cy="581" r="12"/><circle class="key-face" cx="${582 + i * 54}" cy="616" r="13"/>`).join('')}
      <path class="wood-side" d="M395 709H1124L1105 755H405Z"/>
      ${operator('alice', 263, 532, 1.33)}`,
    `${history}\n\nBring the three rotors, wires, keys and cabinet together. The change of costume signals a change of era. Describe it as a visual bridge, not a chronology of inventions.`),
  still('40-enigma-reveal', title40, 'Alice stands beside the assembled Enigma machine, whose three starting windows show AAA.',
    `${machine(535, 172, 1.08)}
      ${operator('alice', 314, 494, 1.49)}
      ${text(319, 385, 'Enigma', 'subtitle')}
      ${text(1002, 826, 'Three rotors change the mapping', 'caption')}`,
    `${history}\n\nName the Polish cryptanalysts, then acknowledge the continuing work at Bletchley Park. Move to the rotor windows and ask what one keypress does.`),
];

function signalComponent(x: number, width: number, title: string, decoration = ''): string {
  return `<g data-component="${title}">
    <rect class="signal-component" x="${x - width / 2}" y="355" width="${width}" height="298" rx="10"/>
    ${text(x, 335, title, 'label')}
    ${decoration}
  </g>`;
}

function trace(): string {
  const contactX = [211, 467, 704, 932, 1188, 1441];
  const forward = ['F', 'D', 'C', 'A', 'A', 'A'];
  const returned = ['S', 'S', 'E', 'B', 'B', 'B'];
  return `<g data-signal-path>
    ${signalComponent(126, 119, 'Reflector B')}
    ${signalComponent(337, 145, 'Rotor I', rotorSpool(337, 509, .40))}
    ${signalComponent(572, 145, 'Rotor II', rotorSpool(572, 509, .40))}
    ${signalComponent(805, 145, 'Rotor III', rotorSpool(805, 509, .40))}
    ${signalComponent(1059, 177, 'Plugboard', text(1059, 515, 'No cables', 'small'))}
    ${text(1408, 373, 'Keyboard', 'label')}${text(1408, 649, 'Lampboard', 'label')}
    <path class="forward" d="M1442 421H145 M156 411l-14 10 14 10"/>
    <path class="returning" d="M145 421Q101 421 101 504T145 587H1442"/>
    ${[1088, 852, 622, 384].map((x) => `<path class="forward" d="M${x + 11} 413l-11 8 11 8"/>`).join('')}
    ${[377, 611, 841, 1078, 1417].map((x) => `<path class="returning" d="M${x - 11} 579l11 8-11 8"/>`).join('')}
    ${contactX.map((x, i) => `<g data-contact="${i}">
      <rect class="blue-tile" x="${x - 24}" y="393" width="48" height="56" rx="5"/>
      <rect class="${i === 5 ? 'gold-tile' : 'violet-tile'}" x="${x - 24}" y="559" width="48" height="56" rx="5"/>
      ${text(x, 432, forward[i], 'contact')}${text(x, 598, returned[i], 'contact')}
    </g>`).join('')}
    ${arrow(661, 736, 568, 'forward')}${text(681, 747, 'Out through III, II, I', 'small start')}
    ${arrow(996, 736, 1084, 'returning')}${text(1107, 747, 'Back through I, II, III', 'small start')}
  </g>`;
}

function pressSequence(): string {
  return `<g data-presses>
    ${text(114, 378, 'Press', 'label start')}
    ${text(114, 489, 'Key', 'label start')}
    ${text(114, 599, 'Windows', 'label start')}
    ${text(114, 718, 'Lamp', 'label start')}
    ${keypresses.map(([windows, lamp], index) => {
      const x = 424 + index * 228;
      return `<g data-press="${index + 1}">
        ${text(x, 377, String(index + 1), 'label')}
        <rect class="step-cell" x="${x - 76}" y="433" width="152" height="78" rx="8"/>
        ${text(x, 490, 'A', 'strong')}
        ${text(x, 602, windows, 'strong')}
        <circle class="gold-tile" cx="${x}" cy="703" r="47"/>
        ${text(x, 721, lamp, 'strong')}
      </g>`;
    }).join('')}
  </g>`;
}

export const enigmaStills = [
  still('41-machine-open', title41, 'The same cabinet opens to reveal its rotor bank. The keyboard, lampboard, rotors and front plugboard are labeled.',
    `${machine(360, 170, 1.06, true)}
      <path class="guide" d="M366 288h149l145 81 M360 454h166l78 39 M1255 553h-124l-62 40 M1249 747h-148l-101-33"/>
      ${text(348, 292, 'Three rotors', 'label end')}
      ${text(340, 459, 'Lampboard', 'label end')}
      ${text(1272, 558, 'Keyboard', 'label start')}
      ${text(1263, 751, 'Plugboard', 'label start')}
      ${text(800, 830, 'Press a key → right rotor steps → signal flows', 'caption')}`,
    `${enigmaNotes}\n\nUse the windows to introduce stepping before illuminating a lamp. The cutaway traces a single keypress next.`),
  still('41-signal-path', title41, 'After stepping to AAB, A enters at right, crosses the identity plugboard and rotors III, II, I, reflects, and returns through the inverse path to the B lamp.',
    `${text(800, 215, 'First press  ·  AAB after the step', 'subtitle')}${trace()}`,
    `${enigmaNotes}\n\nRead the upper rail from right to left and the dashed lower rail left to right. At the external contacts the forward sequence is A through the plugboard, C after III, D after II, F after I. The reflector returns S. The inverse rotors produce S, then E, then B. The second pass through the uncabled plugboard preserves B and that lamp lights.`),
  still('41-five-keypresses', title41, 'Five A presses start from AAA. The windows advance through AAB, AAC, AAD, AAE and AAF. The lamps spell BDZGO.',
    `${text(800, 240, 'Start at AAA', 'subtitle')}
      ${text(800, 297, 'I · II · III     /     Reflector B     /     Rings AAA     /     No plugboard cables', 'small')}
      ${pressSequence()}`,
    `${enigmaNotes}\n\nPause after the first press and invite a prediction. In the motion pass, step the window before revealing the lamp for each press.`),
  still('41-recover-message', title41, 'Alice sends BDZGO. Eve hears those letters. Bob resets to identical settings, types the received letters, and reads AAAAA.',
    `${operator('alice', 230, 395, 1.34)}
      ${operator('bob', 1366, 395, 1.34, 'left')}
      ${text(225, 690, 'Alice types AAAAA', 'caption')}
      ${text(1366, 690, 'Bob recovers AAAAA', 'caption')}
      ${text(1366, 741, 'Reset to AAA first', 'small')}
      ${arrow(374, 422, 1199)}
      <rect class="gold-tile" x="628" y="359" width="344" height="117" rx="12"/>
      ${text(800, 434, sampleOutput, 'strong')}
      ${eve(799, 605, .98, 'confused')}
      ${speech(1000, 567, 194, 'BDZGO?')}`,
    `${enigmaNotes}\n\nAlice types ${sampleInput} and sends ${sampleOutput}. Bob uses the same rotor and ring settings, resets his window display to AAA and types BDZGO. The lamps return AAAAA because each position’s signal follows the same reciprocal route at the same stepped position. Eve hears the ciphertext.`),
  still('41-matching-settings', title41, 'Alice and Bob start with the same rotor order, reflector, window positions, ring settings and plugboard configuration.',
    `${text(862, 241, 'Alice', 'subtitle')}${text(1265, 241, 'Bob', 'subtitle')}
      ${settings.map(([label, value], i) => {
        const y = 305 + i * 95;
        return `<g data-setting="${label}">
          <path class="rail" d="M163 ${y + 63}H1438"/>
          ${text(206, y + 34, label, 'label start')}
          <rect class="step-cell" x="688" y="${y - 11}" width="349" height="66" rx="7"/>
          <rect class="step-cell" x="1091" y="${y - 11}" width="349" height="66" rx="7"/>
          ${text(862, y + 34, value, 'code')}${text(1265, y + 34, value, 'code')}
          ${text(1063, y + 31, '=', 'code')}
        </g>`;
      }).join('')}`,
    `${enigmaNotes}\n\nAsk aloud: How can Alice and Bob share these settings securely in the first place?`),
];
