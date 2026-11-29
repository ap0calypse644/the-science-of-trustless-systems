import type { Checkpoint } from '../../engine/checkpoints';
import { scene, type Hold } from '../m5f/motion';
import type { TalkSlide } from '../slides';
import { interpolationBeats, interpolationScene } from './interpolation-motion';
import { interpolationStills } from './interpolation';
import { interpolationPrint, salaryPrint, splitPrint, thresholdPrint } from './print';
import { splittingHolds } from './splitting-motion';
import { salaryHolds, salaryPauses, thresholdHolds } from './story-motion';

function notesFor(holds: readonly Pick<Hold, 'label' | 'still'>[]): string {
  const [, ...speakerNotes] = holds[0].still.notes.split('\n\n');
  const cues = holds.map(({ label, still }) => `${label}. ${still.notes.split('\n\n')[0]}`);
  return [...cues, ...speakerNotes].join('\n\n');
}

function animated(id: string, holds: readonly Hold[], print: string, pauses: readonly Checkpoint[] = []): TalkSlide {
  const definition = scene(holds, 'data-m6d-frame');
  return {
    id,
    composition: holds[0].still.composition,
    print,
    notes: notesFor(holds),
    scene: { ...definition, checkpoints: [...definition.checkpoints, ...pauses].sort((a, b) => a.time - b.time) },
  };
}

export const m6dSlides: readonly TalkSlide[] = [
  animated('45-salary-problem', salaryHolds, salaryPrint, salaryPauses),
  animated('46-splitting-a-secret', splittingHolds, splitPrint),
  animated('47-secret-sharing', thresholdHolds, thresholdPrint),
  {
    ...interpolationStills[0],
    id: '48-points-determine-curve',
    print: interpolationPrint,
    notes: notesFor(interpolationBeats.map(({ label }, i) => ({ label, still: interpolationStills[i] }))),
    scene: interpolationScene,
  },
];
