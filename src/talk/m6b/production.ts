import type { Checkpoint } from '../../engine/checkpoints';
import { scene, type Hold } from '../m5f/motion';
import type { TalkSlide } from '../slides';
import { enigmaHolds } from './enigma-motion';
import { frequencyHolds, patternHolds } from './frequency-motion';
import { enigmaPrint, frequencyPrint, patternPrint, rotorPrint, substitutionPrint } from './print';
import { rotorHolds } from './rotor-motion';
import { substitutionHolds } from './substitution-motion';

function animated(id: string, holds: readonly Hold[], print: string, pauses: readonly Checkpoint[] = []): TalkSlide {
  const definition = scene(holds, 'data-m6b-frame');
  const notes = new Set<string>();
  for (const { label, still } of holds) {
    const [description, ...speakerNotes] = still.notes.split('\n\n');
    notes.add(`${label}. ${description}`);
    speakerNotes.forEach((note) => notes.add(note));
  }
  const checkpoints = [...definition.checkpoints, ...pauses].sort((a, b) => a.time - b.time);
  return {
    id,
    composition: holds[0].still.composition,
    print,
    notes: [...notes].join('\n\n'),
    scene: { ...definition, checkpoints },
  };
}

export const m6bSlides: readonly TalkSlide[] = [
  animated('37-better-secret', substitutionHolds, substitutionPrint),
  animated('38-patterns-never-lie', patternHolds, patternPrint),
  animated('39-frequency-analysis', frequencyHolds, frequencyPrint, [
    { time: 15.3, label: 'Predict the missing letter in T_E' },
    { time: 17.6, label: 'THE suggests I → H' },
  ]),
  animated('40-changing-cipher', rotorHolds, rotorPrint),
  animated('41-enigma-machine', enigmaHolds, enigmaPrint, [
    { time: 12.5, label: 'The right rotor has stepped to B' },
    { time: 21.25, label: 'The signal reaches reflector B' },
    { time: 33.25, label: 'The first A lights B' },
  ]),
];
