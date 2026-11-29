import { scene } from '../m5f/motion';
import type { TalkSlide } from '../slides';
import { transferHolds } from './motion';
import { closing } from './stills';
import { transferStills } from './transfers';

const [settlement, ledger, encrypted, proof, audit, recap] = transferStills;

function detail(still: TalkSlide): string {
  const [, , ...paragraphs] = still.notes.split('\n\n');
  return paragraphs.join('\n\n');
}

export const m7Slides: readonly TalkSlide[] = [
  {
    id: '62-confidential-transfers',
    composition: settlement.composition,
    print: recap.composition,
    scene: scene(transferHolds, 'data-m7-frame'),
    notes: [
      'Say aloud that this is a symbolic case study. The balances, amount, proof outcome, audited record and 3-of-5 threshold are illustrative fixtures.',
      detail(settlement),
      detail(ledger),
      'Explain that the public and encrypted ledgers compare two designs. Previously public records remain visible in the public design’s history. The new encrypted figures are candidate balances. The “After” column shows proposed results pending proof and authorization checks.',
      detail(encrypted),
      detail(proof),
      'Watch π travel from Alice to the network. The witness stays with Alice. The network verifies the bound proof and checks applicable authorization before accepting the balance update.',
      detail(audit),
      'Wait for policy approval before the holders contribute. Selected record R is opened for authorized audit only after the three participating holders contribute.',
      detail(recap),
    ].join('\n\n'),
  },
  closing,
];
