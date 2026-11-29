import type { TalkSlide } from '../slides';
import { generalStills } from './general';
import { protocolStills } from './protocol';
import { reductionStills } from './reduction';
import { sudokuStills } from './sudoku';

export const stills: readonly TalkSlide[] = [
  ...reductionStills, ...sudokuStills, ...protocolStills, ...generalStills,
];
