import { character } from '../../illustration/character';
import { bubble } from '../../illustration/props';
import { arrow, floor, page, still, text } from './art';
import { repetitionCounts } from './fixtures';
import { convergingApplications } from './reduction';

const title = 'From Sudoku to Anything';
const notes = `Say aloud that the discussion and proof exchange are authored and symbolic. The 500-round count recaps the staged Sudoku soundness example rather than running any rounds. This workflow illustrates one general-purpose noninteractive proof system. The verifier reuses the same public relation C and public inputs x as the prover, and receives the proof π. The witness w stays with Alice. The workflow assumes suitable setup, parameters, and proving and verification material for the chosen system. Zero knowledge alone does not require noninteractivity or succinctness.

The examples of proof systems are Groth16, PLONK and STARKs. Discuss trade-offs in proving time, proof size, verification cost and assumptions, including setup where applicable. Their names are examples; they do not imply identical costs or guarantees. Primary references: https://eprint.iacr.org/2016/260, https://eprint.iacr.org/2019/953 and https://eprint.iacr.org/2018/046.`;

const exhausted = `${text(800, 206, 'Sudoku rounds', 'annotation muted')}
  ${repetitionCounts.map((count, index) => {
    const x = 225 + index * 285;
    return `<g data-round-count="${count}">${text(x, 317, String(count), 'large public-text')}
      ${index < repetitionCounts.length - 1 ? arrow(x + 82, 294, x + 188, 294) : ''}</g>`;
  }).join('')}
  ${bubble(476, 453, 650, 'Can’t I just send you one proof?', 1)}
  ${character('alice', { x: 487, y: 576, scale: 1.28, pose: 'point' })}
  ${character('charlie', { x: 1122, y: 576, scale: 1.28, facing: 'left', pose: 'facepalm', expression: 'frustrated', angles: { head: -9 } })}
  ${floor(270, 1324, 797)}
  ${text(489, 850, 'Alice', 'annotation')}
  ${text(1123, 850, 'Charlie', 'annotation')}`;

const workflow = `<g data-public-inputs>
    ${text(800, 230, 'Public constraints C and public inputs x', 'public-text')}
    <path class="flow" d="M800 257V303M625 303H1016"/>
    ${arrow(625, 303, 625, 348)}
    ${arrow(1016, 303, 1016, 348)}
    ${text(625, 396, 'C, x', 'small public-text')}
    ${text(1016, 396, 'C, x', 'small public-text')}
    ${arrow(625, 416, 625, 628)}
    ${arrow(1016, 416, 1016, 628)}
  </g>
  <g data-view="alice">
    ${character('alice', { x: 283, y: 446, scale: 1.1, pose: 'hold' })}
    ${text(282, 668, 'Alice', 'annotation')}
    <g data-private-witness>${page(498, 422, 'private', 'w')}${text(498, 508, 'Private witness', 'small private-text')}</g>
    ${arrow(498, 530, 498, 608)}
    <rect x="351" y="635" width="294" height="86" rx="15" class="private-card"/>
    ${text(498, 689, 'Prove(C, x, w)', 'private-text')}
  </g>
  <g data-transmitted="proof">
    ${arrow(662, 678, 945, 678)}
    ${page(800, 572, 'valid', 'π')}
    ${text(800, 754, 'One proof', 'valid-text')}
  </g>
  <g data-view="verifier">
    ${character('charlie', { x: 1342, y: 407, scale: 1.03, facing: 'left', pose: 'point' })}
    ${text(1342, 610, 'Charlie', 'annotation')}
    <rect x="963" y="635" width="440" height="86" rx="15" class="valid-card"/>
    ${text(1183, 689, 'Verify(C, x, π) = True', 'valid-text')}
  </g>`;

const systems = ['Groth16', 'PLONK', 'STARKs'].map((system, index) => {
  const x = 330 + index * 470;
  return `<g data-proof-system="${system}">${text(x, 422, system, 'large public-text')}
      ${floor(x - 99, x + 99, 464)}</g>`;
}).join('') + text(800, 623, 'Proving time · Proof size · Verification cost · Assumptions', 'annotation');

export const generalStills = [
  still('61-one-proof', title, 'After hundreds of rounds an exhausted Charlie hears Alice ask for one proof.', exhausted, notes),
  still('61-prove-and-verify', title, 'Both parties use the public relation and inputs. Only the proof goes to Charlie.',
    workflow, notes),
  still('61-general-proof-system', title, 'The six applications now share a general proof system through their distinct constraints.',
    convergingApplications(true), notes),
  still('61-proof-system-tradeoffs', title, 'Name three proof systems and compare the kinds of trade-offs they make.',
    systems, notes),
] as const;
