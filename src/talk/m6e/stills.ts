import type { TalkSlide } from '../slides';
import { circuitStills } from './circuit';
import { rsaStills } from './rsa';
import { serviceStills } from './service';
import { additionStills, dilemmaStills } from './story';

export const stills: readonly TalkSlide[] = [
  ...dilemmaStills, ...additionStills, ...rsaStills, ...circuitStills, ...serviceStills,
];
