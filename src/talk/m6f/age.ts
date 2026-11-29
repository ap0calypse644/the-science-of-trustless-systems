import { character } from '../../illustration/character';
import { bubble } from '../../illustration/props';
import { floor, still, text } from './art';

const title = 'Prove It Without Showing It';
const notes = `Say aloud that the service rule, names, credential, dates and dialogue are classroom illustrations. Use 30 November 2026 as the reference date in the scenario. A birth date of 4 February 2004 would satisfy this service’s age ≥18 requirement on that date. Do not read any of the sample ID fields as real personal data.

The provider needs the age predicate. Sending the entire credential discloses identity, date of birth, address, ID number and photo. A credible proof would need to bind the claim to an authentic credential issued by an issuer trusted for the birth-date claim, validate the issuer’s signature, and use the correct reference date and applicable age calculation. The verifier may also need holder binding, credential status and a fresh challenge. A proof does not authenticate a self-declared birthday. Explain aloud that homomorphic encryption lets us compute under encryption and zero-knowledge proofs let us verify claims with private inputs. Leave the proof mechanism for later. Source: https://www.w3.org/TR/vc-data-model-2.0/#data-minimization`;

const fields = [
  ['Name', 'Alice Example'],
  ['Date of birth', '4 February 2004'],
  ['Address', '12 Paper Lane'],
  ['ID number', 'SAMPLE-054'],
] as const;

function credential(x: number, y: number, scale: number, masked = false): string {
  return `<g data-credential="${masked ? 'withheld' : 'synthetic'}" transform="translate(${x} ${y}) scale(${scale})">
    <path class="credential" d="M-356-137Q-356-161-331-162L326-161Q354-162 356-135V159Q355 184 331 186L-329 185Q-354 185-356 158Z"/>
    <path class="credential-detail" d="M-352-133Q-352-158-328-158H331Q352-158 352-133V-91H-352Z"/>
    ${masked ? '' : text(0, -111, 'Sample ID · classroom example', 'statement blue-text')}
    <rect class="photo" x="-310" y="-58" width="167" height="170" rx="12"/>
    ${masked ? '<path class="redact" d="M-299-47h145v148h-145z"/>' :
    `<g data-id-field="Photo">
      <g transform="translate(-225 20) scale(.84)">
        <path class="scholar-head" d="M-38-7Q-53-3-49-24Q-45-35-30-24M-34-20Q-31-48-1-49Q29-46 35-23L32 9Q23 39 0 38Q-28 36-35 10Z"/>
        <path class="scholar-ink" d="M-32-20Q-15-18-7-33Q6-22 27-22M-14 2v3m28-3v3m-25 13q10 8 21 0m-48 42q10-27 39-26q29 2 39 26"/>
      </g>
      ${text(-226, 151, 'Photo', 'card-label')}
    </g>`}
    ${fields.map(([label, value], i) => {
      const row = -55 + 63 * i;
      return masked
        ? `<rect class="redact" x="-91" y="${row + 2}" width="${286 - (i % 3) * 38}" height="24" rx="5"/>`
        : `<g data-id-field="${label}">${text(-91, row, label, 'left card-label')}
          ${text(-91, row + 34, value, 'left card-value')}</g>`;
    }).join('')}
  </g>`;
}

export function cast(left: number, right: number, y: number, scale: number): string {
  return `${floor(left - 118, right + 118, y + 177 * scale)}
    ${character('alice', { x: left, y, scale, pose: 'point' })}
    ${character('charlie', { x: right, y, scale, facing: 'left', pose: 'point' })}
    ${text(left, y + 215 * scale, 'Alice', 'voice')}${text(right, y + 215 * scale, 'Charlie', 'voice')}`;
}

export const ageStills = [
  still('54-request-id', title, 'Alice asks to access a service. Charlie asks for ID to check whether she is at least 18.',
    cast(466, 1120, 411, 1.55)
    + bubble(452, 260, 395, 'Can I use this service?', 1)
    + bubble(1113, 252, 650, 'ID, please. I need to check you’re 18 or older.', -1), notes),
  still('54-exposed-id', title, 'Showing the full sample ID gives Charlie five personal details for a single age check.',
    cast(271, 1328, 396, 1.19) + credential(800, 469, .96)
    + text(800, 746, 'One age check. Five personal details.', 'handwritten'), notes),
  still('54-prove-the-claim', title, 'The personal details are withheld. Only the proposed statement age at least 18 remains.',
    `<g opacity=".62">${credential(438, 434, .75, true)}</g>
     <g data-age-claim>
       ${text(1089, 429, 'Age ≥18', 'claim blue-text')}
       <path class="light-line" d="M899 478H1279"/>
     </g>
     ${text(800, 726, 'Can Alice prove just this?', 'handwritten')}`, notes),
] as const;
