import type { Checkpoint } from '../../engine/checkpoints';
import { scene, type Hold } from '../m5f/motion';
import type { TalkSlide } from '../slides';
import { asymmetricHolds, asymmetricPauses } from './asymmetric-motion';
import { asymmetricStills } from './asymmetric';
import { distributionHolds, distributionPauses } from './distribution-motion';
import { distributionPrint } from './print';
import { timelineStill } from './timeline';

function animated(id: string, holds: readonly Hold[], print: string, pauses: readonly Checkpoint[]): TalkSlide {
  const definition = scene(holds, 'data-m6c-frame');
  const [, ...sourceNotes] = holds[0].still.notes.split('\n\n');
  const cues = holds.map(({ label, still }) => `${label}. ${still.notes.split('\n\n')[0]}`);
  return {
    id,
    composition: holds[0].still.composition,
    notes: [...cues, ...sourceNotes].join('\n\n'),
    print,
    scene: { ...definition, checkpoints: [...definition.checkpoints, ...pauses].sort((a, b) => a.time - b.time) },
  };
}

export const m6cSlides: readonly TalkSlide[] = [
  animated('42-key-distribution', distributionHolds, distributionPrint, distributionPauses),
  animated('43-two-keys', asymmetricHolds, asymmetricStills[3].composition, asymmetricPauses),
  {
    ...timelineStill,
    notes: `${timelineStill.notes}\n\nTransition aloud: Secure communication is only the beginning. What if we could compute together without revealing our secrets?`,
  },
];
