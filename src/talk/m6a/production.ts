import type { TalkSlide } from '../slides';
import { scene, type Hold } from '../m5f/motion';
import { caesarHolds } from './caesar-motion';
import { messengerHolds } from './messenger-motion';
import { caesarPrint, messengerPrint } from './print';
import { privacyHolds } from './privacy-motion';
import { privacyStills } from './privacy';

function animated(id: string, holds: readonly Hold[], print: string, cues: readonly string[]): TalkSlide {
  const [first] = holds;
  const notes = holds.map(({ label, still }, index) => `${label}. ${still.notes.split('\n\n')[0]} ${cues[index]}`);
  return {
    id,
    composition: first.still.composition,
    print,
    scene: scene(holds, 'data-m6a-frame'),
    notes: [...notes, ...first.still.notes.split('\n\n').slice(1)].join('\n\n'),
  };
}

export const m6aSlides: readonly TalkSlide[] = [
  privacyStills[0],
  animated('34-whats-in-a-name', privacyHolds, privacyStills[4].composition, [
    'Ask aloud whether replacing names is enough to hide who paid.',
    'Ask which records can already be grouped without identifying anyone.',
    'Recall the $345 purchase from the café and ask what that extra fact supplies.',
    'Explain which assumptions connect the records to Alice. Ask aloud what changes if we hide the contents of a message instead.',
  ]),
  animated('35-caesar-messenger', messengerHolds, messengerPrint, [
    'Ask what the sealed letter hides if a courier is distracted.',
    'Follow the same paper back to Charlie and onward to Bob. Eve learns the contents while the delivery still appears normal.',
    'Have students read the second letter. Save the alphabet mechanics for the next slide.',
    'Ask aloud how Bob recovered the message. Let students propose a rule.',
  ]),
  animated('36-caesar-cipher', caesarHolds, caesarPrint, [
    'Read outer to inner. Invite a prediction for A after a shift of three.',
    'Trace D under A and A under X. Letters increase clockwise, so bringing D to A turns the inner wheel counterclockwise.',
    'Reset to zero so the two flattened alphabets can be compared before shifting.',
    'Watch the lower row wrap and follow the first M to P. Ask students to predict another letter.',
    'Read the same map upward. Bob uses key 3 with the inverse operation.',
    'Try the inverse shifts in order. Pause for a prediction before trying shift three.',
    'Count 25 nontrivial shifts. Ask aloud what changes if we rearrange the entire alphabet.',
  ]),
];
