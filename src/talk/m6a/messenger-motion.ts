import { ease, fade, mix, move, type Hold } from '../m5f/motion';
import { character } from '../../illustration/character';
import { envelope } from '../../illustration/props';
import { svgArt, withArt } from './art';
import { ciphertext, courier, messengerStills, plaintext, quill } from './messenger';

const [first, intercepted, second, reveal] = messengerStills;

function sequence(from: typeof first, to: typeof first, props = ''): string {
  return withArt(to, `<g data-outbound>${svgArt(from)}</g><g data-delivery>${svgArt(to)}</g>${props}`);
}

const firstTrip = sequence(first, intercepted, `<g data-running-courier>${courier(711, 491, 1.06, false)}</g>`);
const writeAgain = sequence(intercepted, second, `<g data-writing-quill>${quill}</g>`);
const secondTrip = withArt(reveal, `<g data-outbound>${svgArt(second)}</g>
  <g data-running-courier>${courier(722, 581, .95, false)}</g>
  <g data-bob-waiting>${character('bob', { x: 1175, y: 486, scale: 1.31, headwear: 'kettle', pose: 'hold' })}</g>
  <g data-delivery>${svgArt(reveal)}</g><g data-travelling-letter>${envelope(0, 0, .42, -14)}</g>`);

export const messengerHolds: readonly Hold[] = [
  { time: 0, label: 'First message', still: first },
  { time: 9, label: 'Eve reads, Bob receives', still: intercepted, motion(view, p) {
    view.show('motion-35-interception', firstTrip);
    const trip = ease(p, 0, .25);
    move(view.one('[data-outbound] [data-character="charlie"]'), 138 * trip, -15 * Math.sin(Math.PI * trip));
    move(view.one('[data-outbound] > .name-tag:nth-last-child(2)'), 138 * trip, 0);
    const closeup = ease(p, .19, .29);
    fade(view.one('[data-outbound]'), 1 - closeup);
    fade(view.one('[data-delivery]'), closeup);

    const peek = ease(p, .28, .43);
    move(view.one('[data-delivery] [data-character="eve"]'), -133 * (1 - peek), 29 * (1 - peek), peek);
    const look = ease(p, .23, .35);
    move(view.one('[data-delivery] .bird'), -63 * (1 - look), 6 * Math.sin(Math.PI * p), look);
    fade(view.one('[data-delivery] > g:has(> .dialogue)'), look);

    // The same addressed envelope goes from the courier to Eve, back to the courier, then to Bob.
    const take = ease(p, .35, .45);
    const returnLetter = ease(p, .58, .69);
    const deliver = ease(p, .71, .85);
    const archive = ease(p, .91, .99);
    const onRoad = ease(p, .68, .73) * (1 - ease(p, .83, .90));
    move(view.one('[data-running-courier]'), 393 * deliver, -13 * Math.sin(Math.PI * deliver), onRoad);
    fade(view.one('[data-delivery] [data-character="charlie"]'), 1 - ease(p, .68, .73) + ease(p, .90, .97));
    const original = view.one('[data-delivery] [data-original-letter]');
    move(original, (199 * (1 - take) + 301 * returnLetter + 478 * deliver) * (1 - archive),
      (26 * (1 - take) + 27 * returnLetter + 21 * deliver - 26 * Math.sin(Math.PI * deliver)) * (1 - archive),
      1 - .96 * Math.sin(Math.PI * archive));
    const opening = ease(p, .43, .51);
    const [copy, receipt] = view.all('[data-delivery] [data-letter]');
    move(copy, 43 * (1 - opening), 143 * (1 - opening), opening);
    fade(view.one('[data-delivery] .inference-line'), opening);
    const [eveCaption, bobCaption] = view.all('[data-delivery] > .annotation');
    fade(eveCaption, opening);
    fade(view.one('[data-delivery] .m6-arrow'), deliver);
    const received = ease(p, .82, .94);
    move(receipt, -39 * (1 - received), 18 * (1 - received), received);
    fade(bobCaption, received);
  } },
  { time: 15, label: 'Second message', still: second, motion(view, p) {
    view.show('motion-35-rewrite', writeAgain);
    const cut = ease(p, .08, .21);
    fade(view.one('[data-outbound]'), 1 - cut);
    fade(view.one('[data-delivery]'), cut);
    const writing = ease(p, .28, .68);
    const letters = Math.floor(ciphertext.length * writing);
    view.one('[data-delivery] .lettering').textContent = ciphertext.slice(0, letters);
    const quillNode = view.one('[data-writing-quill]');
    move(quillNode, mix(241, 468, writing), -28 + 5 * Math.sin(letters * Math.PI / 2),
      ease(p, .23, .32) * (1 - ease(p, .64, .72)));
    const depart = ease(p, .66, .97);
    move(view.one('[data-delivery] [data-character="charlie"]'), -283 * (1 - depart), -14 * Math.sin(Math.PI * depart), depart);
  } },
  { time: 24, label: 'Caesar Cipher reveal', still: reveal, motion(view, p) {
    view.show('motion-35-recovery', secondTrip);
    const trip = ease(p, 0, .19);
    const closeup = ease(p, .16, .27);
    move(view.one('[data-outbound] [data-character="charlie"]'), 156 * trip, -14 * Math.sin(Math.PI * trip));
    fade(view.one('[data-outbound]'), 1 - closeup);
    fade(view.one('[data-delivery]'), closeup);

    const peek = ease(p, .24, .41);
    move(view.one('[data-delivery] [data-character="eve"]'), -109 * (1 - peek), 24 * (1 - peek), peek);
    const read = ease(p, .34, .46);
    const returnLetter = ease(p, .49, .56);
    const send = ease(p, .56, .73);
    move(view.one('[data-running-courier]'), 363 * send, -10 * Math.sin(Math.PI * send),
      ease(p, .23, .32) * (1 - ease(p, .68, .76)));
    const sending = view.one('[data-travelling-letter]');
    move(sending, 790 - 212 * read + 212 * returnLetter + 472 * send,
      630 + 43 * read - 43 * returnLetter - 26 * send - 25 * Math.sin(Math.PI * send),
      ease(p, .20, .28) * (1 - ease(p, .68, .74)));

    const [evePaper, bobPaper] = view.all('[data-delivery] [data-letter]');
    move(evePaper, 28 * (1 - read), 24 * (1 - read), read);
    const [eveBubble, bobBubble] = view.all('[data-delivery] > g:has(> .dialogue)');
    fade(eveBubble, ease(p, .44, .55));
    const arrival = ease(p, .71, .78);
    move(bobPaper, -63 * (1 - arrival), 11 * (1 - arrival), arrival);
    const recover = ease(p, .77, .89);
    const flip = bobPaper.style;
    flip.transformBox = 'fill-box';
    flip.transformOrigin = 'center';
    flip.scale = `1 ${mix(.14, 1, Math.abs(2 * recover - 1))}`;
    bobPaper.querySelector('.lettering')!.textContent = recover >= .5 ? plaintext : ciphertext;
    const pleased = ease(p, .84, .91);
    fade(view.one('[data-delivery] [data-character="bob"]'), pleased);
    fade(view.one('[data-bob-waiting]'), closeup * (1 - pleased));
    fade(bobBubble, ease(p, .86, .96));
    fade(view.one('[data-delivery] [data-original-letter]'), ease(p, .87, .99));
    const heading = view.one('h1');
    const newTitle = p >= .91;
    heading.textContent = newTitle ? 'The Caesar Cipher' : 'A Long Time Ago...';
    move(heading, 0, newTitle ? 11 * (1 - ease(p, .91, 1)) : -10 * ease(p, .88, .91),
      newTitle ? ease(p, .91, 1) : 1 - ease(p, .88, .91));
  } },
];
