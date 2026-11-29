import type { TalkSlide } from '../slides';
import { patternStills, frequencyStills } from './frequency';
import { enigmaStills, rotorStills } from './rotors';
import { substitutionStills } from './substitution';

export const stills: readonly TalkSlide[] = [
  ...substitutionStills, ...patternStills, ...frequencyStills, ...rotorStills, ...enigmaStills,
];
