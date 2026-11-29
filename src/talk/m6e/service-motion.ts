import { ease, fade, mix, move, type Hold, type View } from '../m5f/motion';
import { arrive, draw, opening } from '../m6b/motion';
import { text } from './art';
import { channelBehindCards, location, motionFrame, sweep, traceArrows, travel } from './motion';
import { documentCard, lane, serviceStills } from './service';

const [ordinary, encrypt, evaluate, response, opened] = serviceStills;
const client = '[data-service-party="alice"]';
const provider = '[data-service-party="charlie"]';

function channel(view: View, p: number, start: number, end: number): void {
  channelBehindCards(view.one('[data-channel]'));
  traceArrows(view.all('[data-channel] .he-arrow'), ease(p, start, end));
  fade(view.one('[data-channel] text'), ease(p, start, start + .20));
}

function racks(view: View, p: number): void {
  view.all(`${provider} > g:not([data-character], [data-document])`).forEach((node, i) => {
    const scan = ease(p, .12 + i * .20, .30 + i * .20);
    const q = Math.sin(Math.PI * scan);
    move(node, 0, -15 * q);
    const mark = node.querySelector<SVGPathElement>('.signal')!;
    draw(mark, scan);
  });
}

export const serviceHolds: readonly Hold[] = [
  { time: 0, label: 'Alice has a confidential plan', still: opening(ordinary, '53-client-document',
    lane(documentCard(492, 392, 'plain') + text(492, 493, 'Confidential document', 'plain-label'),
      '', '', 'Can you review this confidential plan?', true)) },
  { time: 8, label: 'The ordinary provider sees the document', still: ordinary, motion(view, p) {
    view.animateStill(ordinary);
    const delivery = ease(p, .22, .75);
    const copy = view.one(`${provider} [data-document]`);
    location(copy, mix(492, 1066, delivery), sweep(delivery, 392, 392, 10));
    fade(copy, ease(p, .13, .23));
    channel(view, p, .08, .64);
    arrive(view.one(`${provider} > .visible-risk`), ease(p, .73, .94), 0, 18);
  } },
  { time: 17, label: 'Alternative workflow: encrypt locally', still: encrypt, motion(view, p) {
    if (p < .28) {
      view.show('motion-53-reset-readable-flow', ordinary.composition);
      const clear = ease(p, .06, .26);
      const prior = view.one(`${provider} [data-document]`);
      location(prior, 1066, 392, 0, Math.max(.08, 1 - clear));
      fade(prior, 1 - clear);
      fade(view.one(`${provider} > .visible-risk`), 1 - clear);
      fade(view.one('svg > .handwritten'), 1 - clear);
      fade(view.one('[data-channel]'), 1 - clear);
      return;
    }

    motionFrame(view, encrypt, text(800, 835, 'Alternative · encrypt before sending', 'handwritten'));
    travel(view.one(`${client} [data-document="plain"]`), 54, 60, ease(p, .32, .58));
    fade(view.one('[data-secret-key]'), ease(p, .34, .49));
    view.all(`${client} > .he-arrow`).forEach((node) => fade(node, ease(p, .54, .68)));
    fade(view.one(`${client} > .cipher-label`), ease(p, .47, .61));
    const seal = ease(p, .64, .89);
    arrive(view.one(`${client} [data-document="cipher-input"]`), seal, -51, -37);
    fade(view.one('[data-motion-art] text'), ease(p, .29, .43) * (1 - ease(p, .87, 1)));
  } },
  { time: 27, label: 'Send ciphertext for evaluation', still: evaluate, motion(view, p) {
    motionFrame(view, evaluate, documentCard(438, 332, 'plain'));
    const clientInput = view.one(`${client} [data-document]`);
    travel(clientInput, 135, 136, ease(p, .02, .30), 18);
    fade(view.one('[data-motion-art] [data-document]'), 1 - ease(p, .06, .31));
    const delivery = ease(p, .30, .72);
    const moving = view.one(`${provider} [data-document]`);
    location(moving, mix(492, 1066, delivery), sweep(delivery, 392, 392, 12));
    fade(moving, ease(p, .23, .31));
    channel(view, p, .19, .64);
    arrive(view.one(`${provider} > .cipher-label`), ease(p, .72, .94), 0, 18);
  } },
  { time: 36, label: 'Evaluate and return encrypted response', still: response, motion(view, p) {
    if (p < .46) {
      view.show('motion-53-run-evaluation', evaluate.composition);
      fade(view.one('[data-channel]'), 1 - ease(p, .04, .20));
      racks(view, p);
      const fold = 1 - ease(p, .37, .46);
      location(view.one(`${provider} [data-document]`), 1066, 392, 0, Math.max(.08, fold));
      fade(view.one(`${provider} [data-document]`), fold);
      fade(view.one(`${client} [data-document]`), 1 - ease(p, .18, .36));
      return;
    }

    view.animateStill(response);
    const delivery = ease(p, .57, .91);
    const moving = view.one(`${client} [data-document]`);
    location(moving, mix(1066, 492, delivery), sweep(delivery, 392, 392, 13), 0, Math.max(.08, ease(p, .46, .56)));
    fade(view.one(`${provider} [data-document]`), ease(p, .93, .995));
    channel(view, p, .52, .82);
    arrive(view.one(`${provider} > .cipher-label`), ease(p, .74, .93), 0, 13);
  } },
  { time: 46, label: 'The server computes. Alice decrypts.', still: opened, motion(view, p) {
    view.animateStill(opened);
    const local = '[data-service-decryption]';
    fade(view.one(`${local} > .plain-label`), ease(p, .18, .38));
    traceArrows(view.all(`${local} .he-arrow`), ease(p, .30, .57));
    arrive(view.one(`${local} [data-document="answer"]`), ease(p, .57, .76), 0, -30);
    // The transfer is over. Settle the key to the approved client-side position beside the clear response.
    travel(view.one('[data-secret-key]'), 257, -50, ease(p, .77, .94));
    arrive(view.one(`${provider} > .cipher-label`), ease(p, .34, .60), 0, 12);
    arrive(view.one('svg > .handwritten'), ease(p, .82, .975), 0, 24);
  } },
];
