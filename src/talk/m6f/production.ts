import { scene, type Hold } from '../m5f/motion';
import type { TalkSlide } from '../slides';
import { ageHolds } from './age-motion';
import { applicationsStill } from './applications';
import { duelHolds } from './duel-motion';
import { formulaStill } from './formula';
import { duelPrint } from './print';

function animated(id: string, holds: readonly Hold[], print: string): TalkSlide {
  const [, ...notes] = holds[0].still.notes.split('\n\n');
  const cues = holds.map(({ label, still }) => `${label}. ${still.notes.split('\n\n')[0]}`);
  return {
    id,
    composition: holds[0].still.composition,
    print,
    notes: [...cues, ...notes].join('\n\n'),
    scene: scene(holds, 'data-m6f-frame'),
  };
}

export const m6fSlides: readonly TalkSlide[] = [
  animated('54-prove-it-without-showing-it', ageHolds, ageHolds[3].still.composition),
  animated('55-mathematical-duel', duelHolds, duelPrint),
  { ...formulaStill, id: '56-cubic-formula', print: formulaStill.composition },
  { ...applicationsStill, id: '57-what-can-you-prove', print: applicationsStill.composition },
];
