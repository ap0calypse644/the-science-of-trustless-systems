import { character } from '../../illustration/character';
import { laptop } from '../../illustration/props';
import { signature } from '../m5c/art';
import { wheelFace } from '../m6a/caesar';
import { historicalNote, parchment } from '../m6a/messenger';
import { cipherCounts, substitution } from '../m6b/examples';
import { machine, operator, rotorSpool } from '../m6b/machine';
import { castle } from '../two-generals/art';
import { key, lock, still, text, translate } from './art';

function substitutionProps(): string {
  const strips = ['ABCDEFG', substitution.slice(0, 7)];
  return `<g data-timeline-prop="substitution">
    <path class="vignette-paper" d="M470 373Q576 358 682 370l-4 84q-106-11-208 2Z"/>
    ${strips.map((letters, row) => Array.from(letters, (letter, i) => {
      const x = 491 + 28 * i;
      return `<rect class="${row ? 'gold-tile' : 'blue-tile'}" x="${x - 12}" y="${381 + row * 34}" width="24" height="27" rx="3"/>
        ${text(x, 401 + row * 34, letter, 'chart-glyph')}`;
    }).join('')).join('')}
    <path class="chart-rule" d="M565 604V498m0 106h168"/>
    ${cipherCounts.slice(0, 6).map(([glyph, count], i) => {
      const x = 572 + 26 * i;
      const height = count * 2.12;
      return `<rect x="${x}" y="${603 - height}" width="18" height="${height}" rx="2" class="chart-bar"/>
        ${text(x + 9, 628, glyph, 'chart-glyph')}`;
    }).join('')}
  </g>`;
}

function panorama(): string {
  return `
    <path class="landscape-detail" d="M325 410Q382 355 438 398M373 382q17-19 39-21
      M682 485Q731 449 799 483Q835 450 882 461M1062 487Q1114 430 1171 459"/>
    <path class="building" d="M1285 527V419h45v108z M1342 526v-150h48v150z M1405 528V402h44v126z M1463 528v-89h41v89z"/>
    <path class="landscape-detail" d="M1298 438h16m-16 20h16m-16 20h16m41-83h22m-22 20h22m-22 20h22m-22 20h22m41-32h18m-18 20h18
      m-18 20h18m34-5h15m-15 20h15"/>
    <path data-panorama-ground class="landscape-line" d="M83 626C215 576 292 629 404 641
      S624 656 737 649 S971 600 1081 623 S1332 675 1517 627"/>
    <path class="landscape-detail" d="M103 690C257 643 357 690 510 704S807 678 921 675
      1092 723 1201 719S1431 657 1491 674 M124 632l16 13m250 22 18 5m324-3 22-6m295-11 22 5m341 10 24-7"/>
    <g data-era="Caesar">
      ${translate(226, 477, `<g class="medieval" transform="translate(-800 -503)">${castle}</g>`, .79)}
      ${character('alice', { x: 128, y: 492, scale: .72, pose: 'point', headwear: 'plume' })}
      ${translate(289, 546, wheelFace(true), .266)}
      ${parchment(178, 613, 'MEET AT DAWN', '', 167)}
      ${text(222, 805, 'Caesar', 'display-label')}
    </g>
    <g data-era="Substitution">
      ${character('charlie', { x: 467, y: 519, scale: .75, pose: 'point', headwear: 'courier' })}
      ${substitutionProps()}
      ${text(578, 805, 'Substitution', 'display-label')}
    </g>
    <g data-era="Enigma">
      ${operator('alice', 828, 502, .78)}
      ${machine(898, 468, .267, true)}
      ${rotorSpool(1067, 431, .38)}
      ${text(946, 805, 'Enigma', 'display-label')}
    </g>
    <g data-era="Modern cryptography">
      ${character('bob', { x: 1239, y: 524, scale: .77, pose: 'point' })}
      ${translate(1349, 589, laptop(0, 0, true), .9)}
      <g data-phone transform="translate(1450 599) rotate(10)">
        <rect class="device-case" x="-27" y="-55" width="54" height="102" rx="10"/>
        <rect class="device-screen plain-fill" x="-20" y="-45" width="40" height="77" rx="4"/>
        <path class="signal detail" d="M-11-5l8 8 15-16"/>
      </g>
      ${lock(1265, 401, .67, true)}${key(1356, 442, .65, -12, 'private')}
      <g transform="translate(1451 388) rotate(9)">
        <path class="box-paper" d="M-42-54H33l15 18v79H-42Z"/>
        <path class="parcel-edge" d="M33-54v18h15M-29-26h51m-51 16h35"/>
        ${translate(1, 18, signature(0, 0), .52)}
      </g>
      ${text(1328, 805, 'Modern cryptography', 'display-label')}
    </g>`;
}

const notes = `Disclose aloud that the panorama uses selected teaching examples. The castle is a framing device from the messenger story. Caesar’s shift and general substitution appear separately here because we taught them separately; a Caesar shift is a type of substitution. Present the sequence as a recap, with many other developments between and alongside these examples.

Point from the paired alphabets and frequency bars to the stepping rotors. Mention the Polish cryptanalysts and the later work at Bletchley Park in the Enigma recap. At the modern end, recall that public-key encryption and signatures have distinct purposes. Close aloud with “Secure communication is only the beginning.”

${historicalNote}

Sources: NSA National Cryptologic Museum, Polish Enigma exhibit, https://www.nsa.gov/Press-Room/Press-Releases-Statements/Press-Release-View/Article/1632427/nsacss-national-cryptologic-museum-unveils-new-polish-enigma-exhibit/; RFC 8017 §7 and §8, https://www.rfc-editor.org/rfc/rfc8017.html.`;

export const timelineStill = still(
  '44-caesar-to-cyberspace', 'From Caesar to Cyberspace',
  'A continuous landscape connects four selected examples: Caesar, Substitution, Enigma and modern cryptography.',
  panorama(), notes,
);
