import type { TalkSlide } from '../slides';
import { still, text } from './art';
import { transferStills } from './transfers';

const closingLines = [
  'Agree without a central authority.',
  'Compute without revealing.',
  'Verify without knowing.',
] as const;

export const closing = still('63-closing', null, closingLines.join(' '),
  closingLines.map((line, i) => text(800, 322 + 148 * i, line, 'handwritten closing-line')).join(''),
  'Pause on the three lines. The earlier caveats and security assumptions still apply. Cryptography works alongside distributed systems assumptions. End the numbered deck here and continue with verbal AMA.');

export const stills: readonly TalkSlide[] = [...transferStills, closing];
