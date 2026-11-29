import type { TalkSlide } from '../slides';
import { interpolationStills } from './interpolation';
import { salaryStills } from './salary-story';
import { splittingStills } from './splitting';
import { thresholdStills } from './threshold';

export const stills: readonly TalkSlide[] = [...salaryStills, ...splittingStills, ...thresholdStills, ...interpolationStills];
