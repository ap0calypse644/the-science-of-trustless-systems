import { ease, fade, mix, move, type Hold } from '../m5f/motion';
import { opening, arrive } from '../m6b/motion';
import { chip, text } from './art';
import { channelBehindCards, location, motionFrame, reveal, sweep, traceArrows, travel } from './motion';
import { additionStills, dilemmaStills, handoff, sheet } from './story';

const [paper, snatch, unreadable, dilemma, question] = dilemmaStills;
const [inputs, encryption, addition, returned, decryption, summary] = additionStills;

export const dilemmaHolds: readonly Hold[] = [
  { time: 0, label: 'Alice has private numbers', still: opening(paper, '49-before-handoff',
    handoff({ x: 555, pose: 'point' }, { x: 1040, pose: 'stand' }, sheet(665, 452, -16, false))) },
  { time: 5, label: 'The private paper changes hands', still: paper, motion(view, p) {
    view.animateStill(paper);
    const handoffProgress = ease(p, .20, .84);
    location(view.one('[data-story-paper]'), mix(665, 776, handoffProgress), sweep(handoffProgress, 452, 415, 22),
      mix(-16, -12, handoffProgress));
    travel(view.one('[data-character="charlie"]'), 46, 0, handoffProgress);
    travel(view.one('svg > .story:last-child'), 46, 0, handoffProgress);
    arrive(view.one('svg > g:has(.bubble-text)'), ease(p, .06, .29), 0, 12);
  } },
  { time: 13, label: 'Alice snatches the paper back', still: snatch, motion(view, p) {
    if (p < .35) {
      view.show('motion-49-charlie-leans', paper.composition);
      const lean = ease(p, 0, .23);
      move(view.one('[data-character="charlie"]'), -33 * lean, -10 * lean);
      move(view.one('[data-story-paper]'), 66 * lean, -18 * lean);
      fade(view.one('svg > g:has(.bubble-text)'), 1 - ease(p, .02, .21));
      return;
    }
    view.animateStill(snatch);
    const retrieve = ease(p, .35, .68);
    location(view.one('[data-story-paper]'), mix(842, 663, retrieve), sweep(retrieve, 397, 410, 26), mix(-12, -24, retrieve));
    travel(view.one('[data-character="charlie"]'), -56, -10, retrieve);
    travel(view.one('[data-character="alice"]'), 29, 0, retrieve);
    traceArrows(view.all('svg > .he-arrow'), ease(p, .37, .66));
    arrive(view.one('svg > g:has(.bubble-text)'), ease(p, .36, .53), 0, 14);
  } },
  { time: 22, label: 'Alice hands over ciphertext', still: unreadable, motion(view, p) {
    const flipped = p >= .31;
    if (flipped) view.animateStill(unreadable);
    else view.show('motion-49-seal-numbers', snatch.composition);
    const transfer = ease(p, .52, .90);
    const flip = Math.max(.075, 1 - ease(p, .13, .31) + ease(p, .31, .48));
    location(view.one('[data-story-paper]'), mix(663, 776, transfer), sweep(transfer, 410, 415, 24),
      mix(-24, -12, transfer), flip);
    if (flipped) {
      travel(view.one('[data-character="alice"]'), -29, 0, transfer);
      travel(view.one('[data-character="charlie"]'), 23, 0, transfer);
      arrive(view.one('svg > g:has(.bubble-text)'), ease(p, .45, .65), 0, 10);
    } else {
      view.all('svg > .he-arrow, svg > g:has(.bubble-text)').forEach((node) => fade(node, 1 - ease(p, 0, .12)));
    }
  } },
  { time: 31, label: 'Charlie puzzles over the calculator', still: dilemma, motion(view, p) {
    view.animateStill(dilemma);
    const settle = ease(p, .03, .44);
    location(view.one('[data-story-paper]'), mix(776, 932, settle), sweep(settle, 415, 443, 30), mix(-12, -14, settle));
    travel(view.one('[data-character="alice"]'), 50, 0, settle);
    travel(view.one('[data-character="charlie"]'), -106, 0, settle);
    const lift = ease(p, .37, .70);
    location(view.one('[data-prop="calculator"]'), 1242, mix(648, 508, lift), mix(-24, -10, lift));
    fade(view.one('[data-prop="calculator"]'), ease(p, .19, .40));
    arrive(view.one('svg > .handwritten'), ease(p, .72, .90), 0, 16);
  } },
  { time: 36, label: 'Can you calculate what you cannot see?', still: question, motion(view, p) {
    view.animateStill(question);
    arrive(view.one('.m6e-sheet h1'), ease(p, .39, .87), 0, 18);
  } },
];

const alice = '[data-party="alice"]';
const charlie = '[data-party="charlie"]';
const operator = '[data-cipher-add]';
const local = '[data-local-decryption]';

export const additionHolds: readonly Hold[] = [
  { time: 0, label: 'Private 5 and 7', still: inputs },
  { time: 8, label: 'Alice encrypts locally', still: encryption, motion(view, p) {
    motionFrame(view, encryption, chip(430, 374, '5', 'plain') + chip(558, 374, '7', 'plain'));
    view.all(`${alice} [data-cipher]`).forEach((node, i) => {
      const start = .28 + i * .19;
      const turn = ease(p, start, start + .16);
      location(node, 430 + i * 128, 374, 0, Math.max(.08, turn));
      fade(node, turn > 0 ? 1 : 0);
      const previous = view.all('[data-motion-art] [data-plain]')[i];
      const fold = ease(p, start - .16, start);
      location(previous, 430 + i * 128, 374, 0, Math.max(.08, 1 - fold));
      fade(previous, fold < 1 ? 1 : 0);
    });
    arrive(view.one(`${alice} .plain-label`), ease(p, .07, .28), 0, 13);
    fade(view.one('[data-secret-key]'), ease(p, 0, .16));
  } },
  { time: 19, label: 'Charlie adds the ciphertexts', still: addition, motion(view, p) {
    view.animateStill(addition);
    const deliveries = view.all(`${operator} [data-cipher]:not([data-cipher="cΣ"])`);
    deliveries.forEach((node, i) => travel(node, i ? -545 : -508, 0, ease(p, .07 + i * .12, .42 + i * .12), i ? -90 : 5));
    channelBehindCards(view.one('[data-transfer]'));
    traceArrows(view.all('[data-transfer] .he-arrow'), ease(p, .05, .39));
    move(view.one('[data-transfer] text'), 0, -30 * (1 - ease(p, .58, .96)), ease(p, .03, .19));
    const combine = ease(p, .56, .73);
    arrive(view.one(`${operator} .math-compact`), combine, 0, 12);
    arrive(view.one(`${operator} > .cipher-label`), combine, 0, 14);
    traceArrows(view.all(`${operator} .he-arrow`), ease(p, .66, .84));
    arrive(view.one(`${operator} [data-cipher="cΣ"]`), ease(p, .82, .97), 0, -20);
  } },
  { time: 27, label: 'The encrypted result returns', still: returned, motion(view, p) {
    view.animateStill(returned);
    const delivery = ease(p, .20, .75);
    travel(view.one(`${alice} [data-cipher]`), 457, -8, delivery, 14);
    fade(view.one(`${charlie} [data-cipher]`), ease(p, .86, .995));
    channelBehindCards(view.one('[data-transfer]'));
    traceArrows(view.all('[data-transfer] .he-arrow'), ease(p, .08, .55));
    fade(view.one('[data-transfer] text'), ease(p, .12, .33));
  } },
  { time: 35, label: 'Alice decrypts to 12', still: decryption, motion(view, p) {
    view.animateStill(decryption);
    const settle = ease(p, .02, .35);
    travel(view.one(`${local} [data-cipher]`), 98, 132, settle, 12);
    arrive(view.one(`${local} > text`), ease(p, .32, .52), 0, 12);
    traceArrows(view.all(`${local} .he-arrow`), ease(p, .46, .72));
    arrive(view.one(`${local} [data-plain]`), ease(p, .73, .93), -42, 0);
  } },
  { time: 41, label: 'Audience-only symbolic recap', still: summary, motion(view, p) {
    view.animateStill(summary);
    reveal(view.one(operator), ease(p, .05, .45));
    arrive(view.one('[data-audience-only]'), ease(p, .31, .56), 0, 25);
    reveal(view.one('[data-audience-only] > .label'), ease(p, .49, .77));
    traceArrows(view.all('[data-audience-only] .he-arrow'), ease(p, .71, .87));
    fade(view.one('[data-audience-only] .small'), ease(p, .69, .85));
    fade(view.one('[data-audience-only] .number'), ease(p, .86, .97));
  } },
];
