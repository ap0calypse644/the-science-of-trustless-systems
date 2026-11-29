import { character } from '../../illustration/character';
import { arrow, chip, network, record, rule, still, text } from './art';
import { accounts, audit, transfer, units } from './fixtures';

const title = 'Putting It All Together';
const disclosure = 'Say aloud that this is a symbolic case study. The balances, amount, proof outcome, audited record and 3-of-5 threshold are illustrative fixtures.';

const institution = `<g data-central-institution transform="translate(415 441)">
  <path class="m7-paper" d="M-125-48L-2-121 129-48Z"/>
  <path class="m7-paper" d="M-110-48H111V96H-110Z"/>
  <path class="m7-ink" d="M-78-34V80m51-114V80m52-114V80m50-114V80"/>
  <path class="m7-paper" d="M-124 80H124V101H-124Z"/>
  <path class="m7-paper" d="M-136 102H136V119H-136Z"/>
  </g>`;
const decentralize = institution + network(1178, 445, 1.43) + arrow(633, 442, 929, 442)
  + text(415, 643, 'Central institution')
  + text(415, 696, 'One authority controls the ledger', 'dialogue')
  + text(1178, 643, 'Ethereum network', 'public-text')
  + text(1178, 696, 'Many operators validate a shared ledger', 'dialogue')
  + text(800, 822, 'Less dependence on one central authority', 'handwritten');

const glassLedger = `<g data-glass-house-ledger>
  <path class="m7-glass" d="M1176 411L1273 345V679L1176 747Z"/>
  <path class="m7-glass" d="M420 411L798 222 1176 411 1273 345 892 178 798 222Z"/>
  <path class="m7-glass" d="M420 411L798 222 1176 411V747H420Z"/>
  <path class="m7-glass-seam" d="M420 411H1176M459 398l93-47m432 8 74 37m151 54 43-29m-43 72 43-29"/>
  <rect class="m7-public" x="515" y="438" width="570" height="268" rx="12"/>
  ${text(800, 489, 'Public balances · units', 'public-text')}
  ${accounts.map(({ name, balance }, i) => {
    const y = 551 + 63 * i;
    return `<g data-public-balance="${name}">${rule(557, 1043, y - 41)}
      ${text(573, y, name, 'left')}${text(1027, y, units.format(balance), 'right')}</g>`;
  }).join('')}
  </g>
  ${character('bob', { x: 221, y: 530, scale: 1.18, pose: 'point' })}
  ${character('charlie', { x: 1393, y: 530, scale: 1.18, facing: 'left', pose: 'hold' })}
  ${text(221, 762, 'Bob', 'dialogue')}${text(1393, 762, 'Charlie', 'dialogue')}
  ${text(800, 827, 'Everyone can read the ledger', 'handwritten')}`;

const privateTransfer = `<g data-view="audience" data-illustrative-plaintext>
  ${text(316, 223, 'Audience only', 'handwritten private-text')}
  ${text(316, 277, 'Illustrative plaintext', 'small muted')}
  ${text(316, 351, 'Alice pays Bob ' + units.format(transfer.amount) + ' units', 'private-text small')}
  ${accounts.map((account, i) => {
    const y = 428 + i * 106;
    const delta = account === transfer.from ? -transfer.amount : account === transfer.to ? transfer.amount : 0;
    const equation = delta
      ? units.format(account.balance) + (delta < 0 ? ' − ' : ' + ') + units.format(transfer.amount)
        + ' = ' + units.format(account.balance + delta)
      : units.format(account.balance) + ' stays the same';
    return `<g data-audience-balance="${account.name}">
      ${text(316, y, account.name)}${text(316, y + 42, equation, 'small muted')}</g>`;
  }).join('')}
  </g>
  <path class="m7-boundary" d="M582 210V771"/>
  <g data-view="network" data-encrypted-ledger>
    ${text(1064, 243, 'Public encrypted ledger', 'handwritten public-text')}
    ${text(814, 328, 'Before', 'small muted')}
    ${text(1052, 328, 'Encrypted change', 'small muted')}
    ${text(1380, 328, 'After', 'small muted')}
    ${accounts.map((account, i) => {
      const y = 423 + 119 * i;
      const change = account === transfer.from ? 'Enc(−a)' : account === transfer.to ? 'Enc(a)' : '';
      return `<g data-encrypted-account="${account.name}">
        ${text(618, y, account.name, 'left small')}
        ${chip(814, y, account.ciphertext, 116)}
        ${change ? text(930, y, '⊕', 'cipher') + chip(1052, y, change, 178)
          : text(1052, y, 'Unchanged', 'small muted')}
        ${arrow(1165, y - 9, 1292, y - 9)}
        ${chip(1380, y, account.ciphertext + (change ? '′' : ''), 138)}
      </g>`;
    }).join('')}
    ${text(1064, 776, 'a is the private amount · ⊕ applies an encrypted change', 'dialogue')}
  </g>`;

const proof = `<g data-public-inputs>
    ${text(800, 225, 'Public inputs bind the proof to this transfer', 'public-text')}
    ${text(800, 276, 'C₁, C₂ → C₁′, C₂′ · transfer context', 'small muted')}
    ${arrow(643, 303, 461, 370)}${arrow(957, 303, 1139, 370)}
  </g>
  <g data-view="alice">
    ${character('alice', { x: 206, y: 476, scale: 1.17, pose: 'hold' })}
    ${text(206, 724, 'Alice', 'dialogue')}
    <g data-private-witness>
      ${text(483, 436, 'Private balance and amount', 'private-text small')}
      ${text(483, 492, 'Balance ≥ amount', 'small')}
      ${text(483, 539, 'Valid encrypted update', 'small')}
      ${text(483, 585, 'Authorized debit', 'small')}
    </g>
    <rect class="m7-private" x="357" y="651" width="252" height="80" rx="15"/>
    ${text(483, 701, 'Prove', 'private-text')}
  </g>
  <g data-proof-transmitted>
    ${arrow(634, 692, 963, 692)}
    ${record(800, 576, 'π', 'valid', .88)}
    ${text(800, 764, 'Only the proof', 'dialogue valid-text')}
  </g>
  <g data-view="network">
    ${network(1215, 503, .91)}
    <rect class="m7-valid" x="987" y="651" width="456" height="80" rx="15"/>
    ${text(1215, 701, 'Network verifies proof ✓', 'valid-text')}
  </g>`;

const threshold = `<g data-audit-policy>
    ${text(800, 230, 'Approved audit request under policy', 'handwritten')}
    ${rule(226, 1374, 279)}
  </g>
  <g data-threshold="${audit.required}-of-${audit.holders}">
    ${text(800, 353, '3 of 5 key-share holders · illustrative', 'public-text')}
    ${Array.from({ length: audit.holders }, (_, i) => {
      const number = i + 1;
      const active = audit.participants.some((holder) => holder === number);
      const x = 532 + i * 134;
      return `<g data-key-share="${number}" data-participates="${active}">
        <rect class="${active ? 'm7-public' : 'm7-inactive'}" x="${x - 45}" y="397" width="90" height="72" rx="15"/>
        ${text(x - (active ? 10 : 0), 443, String(number), active ? 'public-text small' : 'small muted')}
        ${active ? `<path class="m7-ink" d="M${x + 6} 433l9 9 15-18"/>` + arrow(x, 484, 800 + (i - 2) * 60, 569) : ''}
      </g>`;
    }).join('')}
    <rect class="m7-public" x="585" y="590" width="430" height="87" rx="15"/>
    ${text(800, 643, 'Threshold decryption', 'public-text')}
  </g>
  <g data-encrypted-record="R">
    ${record(306, 632, 'R', 'private', .94)}
    ${text(306, 758, 'Selected encrypted record', 'small private-text')}
  </g>
  ${arrow(380, 632, 553, 632)}
  ${arrow(1040, 632, 1213, 632)}
  <g data-authorized-record="R">
    ${record(1292, 632, 'R', 'valid', .94)}
    ${text(1292, 758, 'Selected record only', 'small valid-text')}
    ${text(1292, 803, 'For authorized audit', 'dialogue')}
  </g>`;

const layers = [
  ['Blockchain', 'Decentralized settlement', network(235, 271, .52)],
  ['Homomorphic Encryption', 'Confidential balances and computation', record(235, 402, 'C', 'private', .85)],
  ['Zero-Knowledge Proofs', 'Verifiable validity', record(235, 532, 'π', 'valid', .85)],
  ['MPC', 'Threshold-controlled auditability', record(235, 662, '3/5', 'public', .85)],
] as const;
const together = layers.map(([idea, purpose, icon], i) => {
  const y = 288 + i * 130;
  return `<g data-layer="${idea}">${icon}
    ${text(335, y, idea, 'left')}
    ${text(929, y, purpose, 'left small muted')}
    ${i < layers.length - 1 ? rule(164, 1450, y + 56) : ''}
  </g>`;
}).join('') + text(800, 801, 'Four ideas. One system.', 'handwritten');

const sources = {
  ethereum: 'https://ethereum.org/developers/docs/intro-to-ethereum/',
  additive: 'https://doi.org/10.1007/3-540-48910-X_16',
  proofs: 'https://eprint.iacr.org/2016/260',
  threshold: 'https://doi.org/10.6028/NIST.IR.8214',
};

export const transferStills = [
  still('62-decentralized-settlement', title, 'A central institution gives way to shared settlement on the Ethereum network.',
    decentralize, disclosure + '\n\n' + `Recall the shift from one authority keeping the ledger to distributed settlement in Part I. The example reduces dependence on a central authority for settlement. It still depends on consensus rules, independent operators and their incentives, and software assumptions. Ethereum is an example of the settlement network. A token or issuer on that network can retain centralized control or separate policies. Source: ${sources.ethereum}`),
  still('62-glass-house-ledger', title, 'The glass-house ledger makes all three example balances visible.',
    glassLedger, disclosure + '\n\nRecall slide 32’s glass house and readable ledger. In this transparent classroom example, anyone who can read the public ledger sees Alice’s 5,000, Bob’s 3,000 and Charlie’s 8,000 units. These are fresh illustrative balances, separate from the earlier café records.'),
  still('62-encrypted-transfer', title, 'Alice pays Bob. Only the audience inset shows the sample plaintext.',
    privateTransfer, disclosure + '\n\n' + `The audience inset shows Alice paying Bob 1,200 units. Alice goes from 5,000 to 3,800, Bob from 3,000 to 4,200 and Charlie stays at 8,000. The total stays 16,000. The public network view contains symbolic ciphertexts and encrypted changes. The audience inset does not imply Alice knows Bob’s balance or that the network sees plaintext.\n\nThe balance and delta ciphertexts require compatible keys and an encoding that supports signed balance updates without unintended wraparound. ⊕ denotes the supported addition in the encrypted domain, as in the slide 52 circuit motif. Additive homomorphic encryption suffices for these debit and credit updates. The example does not require fully homomorphic encryption. Sender, recipient, timing or other metadata can still be visible depending on the design. Source: ${sources.additive}`),
  still('62-transfer-validity', title, 'The network checks a proof tied to this encrypted transfer. Alice keeps the witness private.',
    proof, disclosure + '\n\n' + `Recall slide 61’s Prove/Verify paths. The public statement commits to the actual before and after ciphertexts and the transaction context. Alice’s witness includes her balance and the amount and provides what the chosen relation needs to link those values to the ciphertexts. The proof attests that the amount is valid, Alice has sufficient funds, the debit and credit encode the same amount with opposite signs, the update has the required authorization, and range checks prevent wraparound. Those checks must be enforced by the relation or the relevant authenticated transaction rules.\n\nThe network verifies the proof and the statement it is bound to. It does not compare the ordering of ciphertexts directly or learn the private balance or amount from the proof. Security depends on the chosen proof system, the encoding and transaction binding, and the authorization assumptions. Source: ${sources.proofs}`),
  still('62-threshold-audit', title, 'An authorized request uses three participating holders to open one selected audit record.',
    threshold, disclosure + '\n\n' + `Recall threshold secret sharing and MPC. Relevant transaction information can be encrypted separately for a defined audit workflow. Under an applicable authorization policy, holders 1, 3 and 5 provide cooperating decryption contributions to recover the selected record R for an authorized audit. In this illustrative 3-of-5 setup no single holder can decrypt alone. Threshold decryption can combine partial results without reconstructing a full key.\n\nThe authorization policy governs when holders should cooperate. The cryptographic threshold only specifies how many contributions are needed. A threshold of holders can collude, so procedures, access controls and trust assumptions remain important. This is not a claim that every transfer can be audited or that a specific deployment uses this configuration. Source: ${sources.threshold}`),
  still('62-confidential-transfers', 'Confidential Transfers', 'Four ideas. One system.',
    together, disclosure + '\n\n' + `Recap decentralized settlement, confidentiality for the supported encrypted balance updates, verifiable validity through a proof bound to the transfer, and threshold-controlled audit of selected records. Issuer control, consensus, metadata exposure and setup remain design assumptions. Audit eligibility, authorization and holder independence depend on deployment and policy. The illustration makes no specific production audit guarantee.`),
] as const;
