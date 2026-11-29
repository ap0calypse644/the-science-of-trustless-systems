import { ease, fade, mix, move, type Hold } from '../m5f/motion';
import { svgArt, withArt } from '../m6a/art';
import { layers } from '../m6b/motion';
import { key, lock } from './art';
import { distributionStills } from './distribution';
import { arrive, placed, shackle, travel } from './motion';

const [missing, open, recursion, mountain] = distributionStills;
const route = withArt(open, `<g data-network>${svgArt(open)}</g>
  <g data-cipher-source>${svgArt(missing)}</g>
  <g data-k1-to-bob>${key(0, 0)}</g><g data-k1-to-eve>${key(0, 0)}</g>`);
const wrap = layers(open, recursion, `<g data-wrapping-key>${key(0, 0)}</g>`);
const pile = layers(recursion, mountain, `<g data-seed-pile>${key(0, 0)}</g>`);
const network = '[data-network]';
const sender = '[data-insecure-channel]';
const to = '[data-to-frame]';

export const distributionHolds: readonly Hold[] = [
  { time: 0, label: 'Bob lacks the shared key', still: missing },
  { time: 13, label: 'Eve copies K1', still: open, motion(view, p) {
    view.show('motion-42-send-and-copy', route);
    const devices = view.all(`${network} .device`);
    const arrivedBob = p >= .61;
    const arrivedEve = p >= .66;
    const decoded = ease(p, .71, .79);
    const presence = ease(p, .27, .45);
    const original = view.one(`${network} > [data-key-kind]`);
    const copyOff = view.one('[data-k1-to-eve]');
    const sendOff = view.one('[data-k1-to-bob]');

    fade(original, 1);
    fade(view.one(`${network} ${sender} > [data-key-kind]`), ease(p, .80, .93));
    const [sendPath, copyPath] = view.all(`${network} ${sender} path.key-route`);
    fade(sendPath, ease(p, .03, .19));
    fade(copyPath, ease(p, .28, .39));
    fade(view.one(`${network} ${sender} text`), ease(p, .03, .15));

    const toBranch = ease(p, .08, .32);
    const toBob = ease(p, .32, .61);
    const toEve = ease(p, .32, .66);
    if (p < .32) travel(sendOff, [336, 556], [787, 237], toBranch, 54, .53);
    else travel(sendOff, [787, 237], [1004, 556], toBob, 68, .53);
    fade(sendOff, p >= .08 && !arrivedBob ? 1 : 0);
    travel(copyOff, [787, 237], [705, 564], toEve, 0, .46);
    fade(copyOff, p >= .32 && !arrivedEve ? 1 : 0);

    const [missingBob, missingDevice, missingLabel] = view.all(
      '[data-cipher-source] > :is([data-character="bob"], g:has(> .device > .cipher-fill), text.missing)');
    view.all('[data-cipher-source] > *').forEach((node) => fade(node, 0));
    fade(missingBob, 1 - decoded);
    fade(missingDevice, 1 - decoded);
    fade(missingLabel, arrivedBob ? 0 : 1);
    fade(view.one(`${network} > [data-character="bob"]`), decoded);
    fade(devices[1], decoded);
    fade(view.all(`${network} > [data-key-kind]`)[1], arrivedBob ? 1 : 0);
    fade(view.all(`${network} > text.tech-label`)[1], arrivedBob ? 1 : 0);
    fade(view.one('[data-key-copy]'), arrivedEve ? 1 : 0);

    const eve = view.one(`${network} > [data-character="eve"]`);
    arrive(eve, presence, -27, 23);
    fade(view.one(`${network} > text[y="849"]`), presence);
    fade(view.one(`${network} > .desk-line`), presence);
    fade(view.one(`${network} > g:has(.coffee)`), presence);
    const eveScreen = devices[2].querySelector('.device-screen')!;
    eveScreen.setAttribute('class', `device-screen ${decoded > .5 ? 'decoded-fill' : 'cipher-fill'}`);
    fade(devices[2], presence);
    devices[2].querySelectorAll<SVGElement>('.read-line, text').forEach((node) => fade(node, decoded));
  } },
  { time: 30, label: 'Each new key needs another key', still: recursion, motion(view, p) {
    view.show('motion-42-wrap-next-key', wrap);
    const clear = ease(p, 0, .17);
    view.all('[data-from-frame] > *').forEach((node) => move(node, 0, -22 * clear, 1 - clear));
    view.all(`${to} > :is([data-character], .person-name, .display-label)`).forEach(
      (node) => arrive(node, ease(p, .07, .22), 0, 19));

    const rows = view.all(`${to} [data-wraps]`);
    const route = view.one(`${to} > .key-route`);
    // The still uses one joined path. Reveal each return arrow only after that row's request.
    const returnArrows = [
      'M1080 367Q1016 422 785 408Q630 407 538 425m14-13-14 13 18 5',
      'M1080 526Q1016 581 785 567Q630 566 538 584m14-13-14 13 18 5',
      'M1080 684Q1016 739 785 725Q630 724 538 743m14-13-14 13 18 5',
    ];
    route.setAttribute('d', returnArrows.slice(0, rows.filter((_, i) => p >= .38 + i * .22).length).join(' '));
    rows.forEach((row, i) => {
      const start = .16 + .22 * i;
      const incoming = ease(p, start, start + .066);
      const closes = ease(p, start + .073, start + .128);
      const sent = ease(p, start + .125, start + .175);
      const request = ease(p, start + .168, start + .211);
      const padlock = row.querySelector<SVGElement>('[data-lock]')!;
      shackle(padlock, 1 - closes);
      arrive(row.querySelector<SVGElement>('[data-key-kind]')!, incoming, -86, -29);
      row.querySelectorAll<SVGElement>('.vignette-paper, .tech-label').forEach((node) => fade(node, incoming));
      row.querySelectorAll<SVGElement>('[data-lock], .m6c-detail').forEach((node) => fade(node, ease(p, start + .04, start + .08)));
      row.querySelectorAll<SVGElement>('.flow-line, .story-label').forEach(
        (node) => fade(node, node.matches('.flow-line') ? sent : request));
    });
    const i = Math.min(2, Math.max(0, Math.floor((p - .16) / .22)));
    const cycle = p - (.16 + .22 * i);
    const wrapper = view.one('[data-wrapping-key]');
    travel(wrapper, [1150, 291 + 159 * i], [567, 317 + 159 * i], ease(cycle, .035, .11), 32, .43);
    fade(wrapper, ease(cycle, .027, .052) * (1 - ease(cycle, .106, .139)));
    fade(view.one(`${to} > .tech-label`), ease(p, .89, .97));
  } },
  { time: 45, label: 'Alice under a mountain of keys', still: mountain, motion(view, p) {
    view.show('motion-42-mountain', pile);
    const depart = ease(p, .06, .28);
    move(view.one('[data-from-frame]'), -78 * depart, -47 * depart, 1 - depart);
    const sceneIn = ease(p, .05, .29);
    view.all(`${to} > :not([data-key-pile], .flow-line)`).forEach((node) => arrive(node, sceneIn, 12, 22));
    const falling = view.all('[data-key-pile] [data-key-kind]').slice().reverse();
    falling.forEach((node, i) => {
      const start = .18 + i * .014;
      const settle = ease(p, start, start + .15);
      move(node, (i % 2 === 0 ? 72 : -88) * (1 - settle), (-450 + (i % 5) * 33) * (1 - settle),
        ease(p, start, start + .034));
    });
    fade(view.one('[data-key-pile] .key-shadow'), ease(p, .36, .80));
    fade(view.one(`${to} > .flow-line`), ease(p, .76, .93));
    const seed = view.one('[data-seed-pile]');
    placed(seed, mix(373, 302, ease(p, 0, .38)), mix(641, 759, ease(p, .03, .42)), .53, 18);
    fade(seed, Math.sin(Math.PI * ease(p, .02, .48)));
  } },
];

export const distributionPauses = [
  { time: 19.55, label: 'Bob asks for Key 2' },
];
