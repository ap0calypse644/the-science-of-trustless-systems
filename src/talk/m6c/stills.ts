import type { TalkSlide } from '../slides';
import { asymmetricStills } from './asymmetric';
import { distributionStills } from './distribution';
import { timelineStill } from './timeline';

export const stills: readonly TalkSlide[] = [...distributionStills, ...asymmetricStills, timelineStill];
