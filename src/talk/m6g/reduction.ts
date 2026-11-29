import { applicationCases, applicationIcons } from '../m6f/applications';
import { arrow, floor, page, still, text } from './art';

const title = 'Different Problems. Same Problem.';
const notes = `Say aloud that the predicates and circuit shapes are authored sketches of different constraints. The artwork shows different addition and multiplication wiring, as on slide 52. It does not give full implementations of comparisons, hashes, credential validation or transfer rules. Those would need appropriate encodings and additional checks.

An arithmetic circuit is one way to represent constraints. C identifies what gets checked, x is public and w is private. The proof has to bind to the public inputs for the actual statement being verified. A real system also needs the appropriate public context, for example the issuer and reference date for an age credential. See the use of arithmetic circuit satisfiability in https://eprint.iacr.org/2016/260.`;

const predicates = ['age ≥ 18', 'balance ≥ 50', 'H(secret) = h', 'v ∈ {0, 1}', 'ValidCredential(c)', 'ValidTransfer(t)'] as const;

function icon(index: number, x: number, y: number, scale = 1): string {
  const { icon: name } = applicationCases[index];
  return `<g data-application-icon="${name}" transform="translate(${x} ${y}) scale(${scale})">${applicationIcons[name]}</g>`;
}

function applicationGrid(showPredicates: boolean): string {
  return applicationCases.map(({ id, claim }, index) => {
    const x = 300 + 500 * (index % 3);
    const y = index < 3 ? 276 : 553;
    return `<g data-application="${id}">
      ${icon(index, x, y)}
      ${showPredicates ? text(x, y + 115, predicates[index], 'public-text')
        : claim.map((line, row) => text(x, y + 115 + 43 * row, line)).join('')}
    </g>`;
  }).join('');
}

type Gate = readonly [x: number, y: number, op: '+' | '×'];
interface CircuitShape {
  readonly gates: readonly Gate[];
  readonly edges: readonly (readonly [from: number, to: number])[];
}

const shapes: readonly CircuitShape[] = [
  { gates: [[0, 78, '+']], edges: [] },
  { gates: [[0, 48, '×'], [0, 126, '+']], edges: [[0, 1]] },
  { gates: [[-43, 48, '+'], [43, 48, '×'], [0, 139, '+']], edges: [[0, 2], [1, 2]] },
  { gates: [[-40, 48, '+'], [0, 132, '×']], edges: [[0, 1]] },
  { gates: [[-43, 48, '×'], [43, 48, '×'], [0, 139, '+']], edges: [[0, 2], [1, 2]] },
  { gates: [[-43, 48, '+'], [43, 48, '+'], [0, 122, '×'], [0, 195, '+']], edges: [[0, 2], [1, 2], [2, 3]] },
];

function circuit(index: number, x: number, y: number): string {
  const { gates, edges } = shapes[index];
  return `<g data-circuit="${applicationCases[index].id}" transform="translate(${x} ${y})">
    ${gates.map(([gx, gy], i) => {
      const inputs = edges.filter(([, to]) => to === i);
      const wires = inputs.map(([from], side) => arrow(gates[from][0], gates[from][1] + 23, gx + (side ? 10 : -10), gy - 25)).join('');
      const freePorts = inputs.length === 0 ? [-23, 23] : inputs.length === 1 ? [23] : [];
      return wires + freePorts.map((offset) => `<circle cx="${gx + offset}" cy="${gy - 57}" r="4" class="public-card"/>${arrow(gx + offset, gy - 49, gx + Math.sign(offset) * 8, gy - 23)}`).join('');
    }).join('')}
    ${gates.map(([gx, gy, op]) => `<g data-operation="${op}">
      <circle cx="${gx}" cy="${gy}" r="22" class="${op === '+' ? 'public-card' : 'private-card'}"/>
      ${text(gx, gy + 10, op, 'gate-sign')}
    </g>`).join('')}
    ${arrow(gates.at(-1)![0], gates.at(-1)![1] + 23, 0, 263)}
  </g>`;
}

export function convergingApplications(general: boolean): string {
  const spread = applicationCases.map(({ id, kind }, index) => {
    const x = 170 + index * 252;
    return `<g data-application="${id}">
      ${icon(index, x, 218, .62)}
      ${text(x, 293, id === 'transactions' ? 'Transactions' : kind, 'small')}
      ${circuit(index, x, 383)}
    </g>`;
  }).join('');
  return spread + text(800, 348, general ? 'Distinct constraints' : 'Illustrative arithmetic circuits', 'annotation muted')
    + floor(170, 1430, 648) + arrow(800, 650, 800, 709)
    + `<g data-proof-framework>
      <rect class="valid-card" x="489" y="722" width="622" height="71" rx="18"/>
      ${text(800, 768, general ? 'General-purpose proof system' : 'Common proof framework', 'valid-text')}
    </g>`
    + (general ? arrow(1115, 757, 1255, 757) + page(1320, 754, 'valid', 'π') + text(1430, 767, 'Proof', 'small') : '');
}

const generic = `<g data-public-input>${page(372, 330, 'public', 'x')}${text(372, 426, 'Public inputs', 'public-text')}</g>
  <g data-private-witness>${page(1228, 330, 'private', 'w')}${text(1228, 426, 'Private witness', 'private-text')}</g>
  ${arrow(462, 365, 600, 487)}${arrow(1138, 365, 1000, 487)}
  ${text(800, 533, 'C(x, w) = 1', 'large')}
  ${text(800, 611, 'The constraints are satisfied', 'muted')}
  ${text(800, 783, 'I know a private witness satisfying these constraints.', 'handwritten')}`;

export const reductionStills = [
  still('58-six-applications', title, 'The same six illustrations from slide 57 return.', applicationGrid(false)
    + text(800, 808, 'How can one technique prove all of these?', 'handwritten'), notes),
  still('58-predicates', title, 'Each example becomes an illustrative predicate.', applicationGrid(true)
    + text(800, 804, 'Illustrative predicates', 'annotation muted'), notes),
  still('58-arithmetic-circuits', title, 'Six distinct illustrative addition and multiplication circuits lead to a shared proof framework.',
    convergingApplications(false), notes),
  still('58-public-and-private', title, 'Public inputs and a private witness meet in a single constraint statement.', generic, notes),
  still('58-reducibility', title, 'Reveal reducibility after the different circuit shapes converge.',
    text(800, 422, 'Reducibility', 'large public-text') + floor(653, 947, 465)
    + text(800, 558, 'Transforming different problems into a common', 'handwritten')
    + text(800, 632, 'problem we know how to solve', 'handwritten'), notes),
] as const;
