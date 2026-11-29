import { ease, fade, mix, move, pose, type Hold } from '../m5f/motion';
import { svgArt, withArt } from './art';
import { privacyStills } from './privacy';

const [, named, reused, clue, linked] = privacyStills;
const identity = ':is([data-address-ledger] > text:first-of-type, [data-address-ledger] .record-address)';

const replaceNames = withArt(reused, `<g data-after>${svgArt(reused)}</g><g data-before>${svgArt(named)}</g>`);
const moveToClue = withArt(clue, `${svgArt(clue)}
  <text x="777" y="787" class="annotation" data-reuse-caption>One address, three records</text>`);
const linkRecords = withArt(linked, `<g data-clue-frame>${svgArt(clue)}</g><g data-linked>${svgArt(linked)}</g>`);

export function drawPath(path: SVGElement, p: number): void {
  path.setAttribute('pathLength', '1');
  path.style.strokeDasharray = '1 1';
  path.style.strokeDashoffset = String(1 - p);
  fade(path, p > 0 ? 1 : 0);
}

export const privacyHolds: readonly Hold[] = [
  { time: 0, label: 'Names in the ledger', still: named },
  { time: 5, label: 'Reused address', still: reused, motion(view, p) {
    view.show('motion-34-addresses', replaceNames);
    // The address frame carries the unchanged ledger. Only its first column is replaced.
    view.all('[data-before] [data-address-ledger] > :not(text:first-of-type, [data-record]), [data-before] [data-record] > :not(.record-address)')
      .forEach((node) => fade(node, 0));
    view.all(`[data-before] > :not([data-address-ledger])`).forEach((node) =>
      move(node, node.matches('[data-character]') ? -62 * ease(p, .24, .58) : 0, 0, 1 - ease(p, .26, .58)));
    // Place the original names above the shared ledger so the page itself stays put.
    const incoming = view.all(`[data-after] ${identity}`);
    const old = view.all(`[data-before] ${identity}`);
    const outgoing = ease(p, .04, .25);
    const column = ease(p, .19, .45);
    old.forEach((node) => move(node, 0, -23 * outgoing, 1 - outgoing));
    incoming.forEach((node) => move(node, 0, 23 * (1 - column), column));
    view.all('[data-after] .match-band').forEach((node, index) => {
      const band = ease(p, .47 + index * .12, .61 + index * .12);
      node.setAttribute('width', String(908 * band));
      fade(node, band);
    });
    const step = ease(p, .41, .77);
    move(view.one('[data-after] [data-detective]'), 78 * (1 - step), -11 * Math.sin(Math.PI * step), step);
    fade(view.one('[data-after] > .annotation'), ease(p, .76, .96));
  } },
  { time: 9.5, label: 'Outside coffee clue', still: clue, motion(view, p) {
    view.show('motion-34-clue', moveToClue);
    const slide = ease(p, 0, .47);
    move(view.one('[data-address-ledger]'), 212 * (1 - slide), 0);
    move(view.one('[data-detective]'), 89 * (1 - slide), -82 * (1 - slide));
    fade(view.one('[data-reuse-caption]'), 1 - ease(p, .02, .32));
    const card = ease(p, .34, .69);
    move(view.one('[data-coffee-clue]'), 64 * (1 - card), -44 * (1 - card), card);
    drawPath(view.one('svg.art > .red-string'), ease(p, .66, .94));
    fade(view.one('svg.art > .pin'), ease(p, .60, .74));
  } },
  { time: 15, label: 'Linked records', still: linked, motion(view, p) {
    view.show('motion-34-linked', linkRecords);
    fade(view.one('[data-clue-frame] [data-address-ledger]'), 0);
    const retract = ease(p, .23, .55);
    move(view.one('[data-clue-frame] [data-coffee-clue]'), 48 * retract, -98 * retract, 1 - retract);
    drawPath(view.one('[data-clue-frame] > .red-string'), 1 - retract);
    fade(view.one('[data-clue-frame] > .pin'), 1 - retract);
    move(view.one('[data-clue-frame] [data-detective]'), 92 * retract, -38 * retract, 1 - retract);
    // Keep the outgoing clue above the shared ledger until the strings replace it.
    view.all('[data-linked] .red-string').forEach((node, i) => drawPath(node, ease(p, .49 + .065 * i, .77 + .055 * i)));
    view.all('[data-linked] .pin').forEach((node, i) => fade(node, ease(p, .45 + .065 * i, .58 + .065 * i)));
    const facepalm = ease(p, .56, .84);
    const alice = '[data-linked] [data-character="alice"]';
    move(view.one(alice), 32 * (1 - facepalm), 0, ease(p, .43, .60));
    const arm = view.one(`${alice} [data-part="left-arm"] > path`);
    arm.setAttribute('d', `M1 58 Q-35 64-31 ${mix(84, 32, facepalm)} L${mix(-38, -20, facepalm)} ${mix(99, 7, facepalm)}`);
    fade(view.one(`${alice} [data-part="facepalm-hand"]`), ease(facepalm, .84, 1));
    fade(view.one('[data-linked] > .column-title'), ease(p, .52, .72));
    const charlie = ease(p, .51, .82);
    move(view.one('[data-linked] [data-character="charlie"]'), 29 * (1 - charlie), 0, charlie);
    const takeaway = ease(p, .79, 1);
    const title = view.one('[data-linked] .takeaway');
    pose(title, 0, 17 * (1 - takeaway), mix(.94, 1, takeaway), 0, 800, 772);
    fade(title, takeaway);
    fade(view.one('[data-linked] .caveat'), ease(p, .87, 1));
  } },
];
