import { scene, type Hold } from '../m5f/motion';
import type { TalkSlide } from '../slides';
import { circuitHolds, rsaHolds } from './math-motion';
import { additionPrint, circuitPrint, dilemmaPrint, rsaPrint, servicePrint } from './print';
import { serviceHolds } from './service-motion';
import { additionHolds, dilemmaHolds } from './story-motion';

function animated(id: string, holds: readonly Hold[], print: string): TalkSlide {
  const [, ...speakerNotes] = holds[0].still.notes.split('\n\n');
  const cues = holds.map(({ label, still }) => `${label}. ${still.notes.split('\n\n')[0]}`);
  return {
    id,
    composition: holds[0].still.composition,
    print,
    notes: [...cues, ...speakerNotes].join('\n\n'),
    scene: scene(holds, 'data-m6e-frame'),
  };
}

export const m6eSlides: readonly TalkSlide[] = [
  animated('49-can-you-calculate', dilemmaHolds, dilemmaPrint),
  animated('50-add-first-decrypt-later', additionHolds, additionPrint),
  animated('51-textbook-rsa', rsaHolds, rsaPrint),
  animated('52-fully-homomorphic-encryption', circuitHolds, circuitPrint),
  animated('53-fhe-in-the-real-world', serviceHolds, servicePrint),
];
