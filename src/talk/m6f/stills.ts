import type { TalkSlide } from '../slides';
import { ageStills } from './age';
import { applicationsStill } from './applications';
import { duelStills } from './duel';
import { formulaStill } from './formula';

export const stills: readonly TalkSlide[] = [
  ...ageStills, ...duelStills, formulaStill, applicationsStill,
];
