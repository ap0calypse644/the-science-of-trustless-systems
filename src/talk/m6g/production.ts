import { scene, type Hold } from '../m5f/motion';
import type { TalkSlide } from '../slides';
import { generalHolds } from './general-motion';
import { generalStills } from './general';
import { protocolPrint } from './print';
import { protocolHolds } from './protocol-motion';
import { reductionHolds } from './reduction-motion';
import { reductionStills } from './reduction';
import { sudokuHolds } from './sudoku-motion';
import { sudokuStills } from './sudoku';

function animated(id: string, holds: readonly Hold[], print: string, cue?: string): TalkSlide {
  const [, ...notes] = holds[0].still.notes.split('\n\n');
  const cues = holds.map(({ label, still }) => label + '. ' + still.notes.split('\n\n')[0]);
  return {
    id,
    composition: holds[0].still.composition,
    print,
    notes: [...cues, ...notes, ...(cue ? [cue] : [])].join('\n\n'),
    scene: scene(holds, 'data-m6g-frame'),
  };
}

export const m6gSlides: readonly TalkSlide[] = [
  animated('58-different-problems-same-problem', reductionHolds, reductionStills[2].composition),
  animated('59-prove-youve-solved-it', sudokuHolds, sudokuStills[5].composition),
  animated('60-how-do-you-prove-it', protocolHolds, protocolPrint,
    'The chart spaces the five round counts as ordered categories on the horizontal axis. Only the vertical position uses a numerical, logarithmic scale.'),
  animated('61-from-sudoku-to-anything', generalHolds, generalStills[1].composition),
];
