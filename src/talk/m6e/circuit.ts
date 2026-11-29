import { arrow, chip, still, text } from './art';

const title = 'What If We Could Do Both?';
const notes = `Disclose aloud that the values, ciphertext IDs and circuits are authored examples. A homomorphic mapping from the plaintext operations does not mean the evaluator can read the encoded inputs or intermediate values. The inset maps symbolic E(m) labels for the audience. Repeated labels can refer to different ciphertexts. The evaluator gets compatible ciphertexts and required evaluation material for one illustrative scheme. Only the keyholder decrypts the final ciphertext.

Fully homomorphic encryption supports evaluation of arbitrary finite circuits in principle for appropriate encodings. A bounded-depth scheme can only support an allowed computation depth for its chosen parameters. Representation, parameter selection and evaluation cost matter. Source: https://doi.org/10.1145/1536414.1536440`;

type Node = { readonly id: string; readonly x: number; readonly y: number; readonly value: number };
type Input = Node & { readonly token: string };
type Gate = Node & { readonly op: '+' | '×'; readonly in: readonly [string, string]; readonly token: string };

export const circuitInputs: readonly Input[] = [
  { id: 'a', x: 305, y: 352, value: 3, token: 'c₁' },
  { id: 'b', x: 603, y: 352, value: 4, token: 'c₂' },
  { id: 'c', x: 997, y: 352, value: 5, token: 'c₃' },
  { id: 'd', x: 1295, y: 352, value: 2, token: 'c₄' },
];

const circuitGates: readonly Gate[] = [
  { id: 'left', x: 454, y: 467, value: 7, op: '+', in: ['a', 'b'], token: 'c₅' },
  { id: 'right', x: 1146, y: 467, value: 7, op: '+', in: ['c', 'd'], token: 'c₆' },
  { id: 'result', x: 800, y: 608, value: 49, op: '×', in: ['left', 'right'], token: 'c₇' },
];
const nodes = [...circuitInputs, ...circuitGates];

function gate(x: number, y: number, op: '+' | '×', encrypted = false): string {
  return `<circle cx="${x}" cy="${y}" r="30" class="${op === '+' ? 'sum-gate' : 'product-gate'}"/>
    ${text(x, y + 12, encrypted ? (op === '+' ? '⊕' : '⊗') : op, 'number')}`;
}

export function tree(encrypted: boolean): string {
  const kind = encrypted ? 'cipher' : 'plain';
  const edges = circuitGates.flatMap((target) => target.in.map((id, i) => {
    const source = nodes.find((node) => node.id === id)!;
    const offset = source.y === circuitInputs[0].y ? 36 : 42;
    return `<g data-edge-from="${id}" data-edge-to="${target.id}">${arrow(source.x, source.y + offset, target.x + (i === 0 ? -12 : 12), target.y - 31, encrypted ? 'encrypted' : '')}</g>`;
  })).join('');
  return `<g data-tree="${encrypted ? 'ciphertext' : 'plaintext'}">
    ${edges}
    ${circuitInputs.map((node) => `<g data-input="${node.id}">${chip(node.x, node.y, encrypted ? node.token : String(node.value), kind)}</g>`).join('')}
    ${circuitGates.map((node) => `<g data-gate="${node.id}" data-operation="${node.op}">
      ${gate(node.x, node.y, node.op, encrypted)}
      ${text(node.x + 80, node.y + 12, encrypted ? node.token : String(node.value), encrypted ? 'cipher-code' : 'number plain-label')}
    </g>`).join('')}
  </g>`;
}

const symbolic = `<g data-audience-only>
  <rect class="audience-band" x="172" y="172" width="1256" height="92" rx="12"/>
  ${text(800, 206, 'Audience only · symbolic meanings', 'section-label')}
  ${nodes.map((node, i) => text(273 + 175 * i, 244, `${node.token}: E(${node.value})`, 'small')).join('')}
</g>`;

const recap = `<path class="board-divider" d="M800 290V699"/>
  ${text(428, 350, 'Additive homomorphism', 'section-label plain-label')}
  ${text(428, 482, 'E(a) ⊕ E(b)', 'math-compact')}
  ${text(428, 601, 'Decrypts to a + b', 'label')}
  ${text(1164, 350, 'Multiplicative homomorphism', 'section-label cipher-label')}
  ${text(1164, 482, 'E(a) ⊗ E(b)', 'math-compact')}
  ${text(1164, 601, 'Decrypts to a × b', 'label')}`;

const largeGates = [
  { x: 370, y: 376, op: '+' }, { x: 650, y: 376, op: '×' },
  { x: 950, y: 376, op: '+' }, { x: 1230, y: 376, op: '×' },
  { x: 510, y: 510, op: '×' }, { x: 1090, y: 510, op: '+' },
  { x: 800, y: 635, op: '×' },
] as const;
const largeEdges = [[0, 4], [1, 4], [2, 5], [3, 5], [4, 6], [5, 6]] as const;
const expanded = `<g data-expanded-circuit>
  ${largeEdges.map(([from, to]) => arrow(largeGates[from].x, largeGates[from].y + 32, largeGates[to].x + (from % 2 === 0 ? -12 : 12), largeGates[to].y - 31)).join('')}
  ${largeGates.slice(0, 4).map(({x, y}) => [-67, 67].map((offset) =>
    `<circle cx="${x + offset}" cy="270" r="8" class="product-gate"/>${arrow(x + offset, 286, x + Math.sign(offset) * 12, y - 31)}`).join('')).join('')}
  ${largeGates.map(({ x, y, op }) => gate(x, y, op)).join('')}
</g>
  ${text(800, 765, 'Fully Homomorphic Encryption', 'handwritten')}
  ${text(800, 826, 'Compute without decrypting', 'section-label')}`;

export const circuitStills = [
  still('52-two-operations', title, 'A symbolic recap of addition and multiplication on ciphertexts.', recap, notes),
  still('52-plaintext-tree', title, 'Two addition gates each produce 7. A multiplication gate combines them to give 49.',
    text(800, 233, '(3 + 4) × (5 + 2) = 49', 'math-compact') + tree(false), notes),
  still('52-encrypted-tree', title, 'The same tree runs on compatible ciphertexts. A separate keyholder decrypts only the final result to 49.',
    symbolic + text(800, 299, 'Evaluator · ciphertexts only', 'section-label cipher-label') + tree(true)
    + `<path class="board-divider" d="M190 685H1410"/>
      ${arrow(800, 645, 800, 714, 'encrypted')}
      <g data-keyholder><rect class="he-callout" x="423" y="726" width="754" height="99" rx="12"/>
        ${text(570, 788, 'Keyholder', 'section-label')}${chip(716, 776, 'c₇', 'cipher', 85)}
        ${arrow(773, 777, 1008, 777, 'encrypted')}${text(892, 758, 'decrypt final', 'small')}
        ${chip(1070, 776, '49', 'plain', 85)}
      </g>`, notes),
  still('52-fully-homomorphic', title, 'More addition and multiplication gates form a larger circuit to illustrate general encrypted computation.',
    expanded, notes),
] as const;
