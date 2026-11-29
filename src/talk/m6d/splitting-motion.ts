import { ease, fade, mix, move, type Hold } from '../m5f/motion';
import { arrive, draw, layers } from '../m6b/motion';
import { svgArt, withArt } from '../m6a/art';
import { opening, place } from './scene-art';
import { participants } from './salaries';
import { inboxes, matrixColumns, splittingStills } from './splitting';

const [alice, everyone, exchange, local, announce, regrouped] = splittingStills;
const from = '[data-from-frame]';
const to = '[data-to-frame]';
const shareSelector = '[data-share-origin]';
const cards = participants.flatMap((origin, row) => participants.map((recipient, column) => ({
  origin, recipient, row, column, kept: row === column,
  startX: matrixColumns[column], startY: 358 + 154 * row,
  inboxX: inboxes[column] + 69, inboxY: 350 + 112 * row,
})));
const sentCards = cards.filter(({ kept }) => !kept);
const sendTime = (index: number) => .225 + .105 * index;

function pathFor(card: typeof cards[number]): string {
  const cx = (card.startX + card.inboxX) / 2 - (card.row < card.column ? 97 : 53);
  const cy = Math.min(card.startY, card.inboxY) - 110;
  return `M${card.startX} ${card.startY} Q${cx} ${cy} ${card.inboxX} ${card.inboxY}`;
}

const exchangeFrame = withArt(exchange, `<g data-from-frame>${svgArt(everyone)}</g>
  ${sentCards.map((card) => `<path data-private-travel="${card.origin}-${card.recipient}" class="private-line" d="${pathFor(card)}"/>`).join('')}
  <g data-to-frame>${svgArt(exchange)}</g>
  <text data-transfer-caption x="800" y="188" class="story"></text>`);
const splitRows = layers(alice, everyone);
const announcements = layers(local, announce);
const regroupFrame = layers(announce, regrouped);

function splitCard(node: SVGElement, column: number, y: number, progress: number, arc: number): void {
  place(node, mix(479, matrixColumns[column], progress), y + arc * Math.sin(Math.PI * progress));
  fade(node, ease(progress, 0, .19));
}

export const splittingHolds: readonly Hold[] = [
  { time: 0, label: 'Alice begins with 4000', still: opening(alice, '46-alice-opening', 'split') },
  { time: 7, label: 'Alice’s three shares', still: alice, motion(view, p) {
    view.animateStill(alice);
    draw(view.one('.flow-arrow'), ease(p, .05, .32));
    view.all(shareSelector).forEach((node, i) => {
      const q = ease(p, .18 + .19 * i, .42 + .17 * i);
      splitCard(node, i, 464, q, -110);
    });
    arrive(view.one('.equation'), ease(p, .79, .96), 0, 16);
  } },
  { time: 18, label: 'Bob and Charlie split their salaries', still: everyone, motion(view, p) {
    view.show('motion-46-create-all-shares', splitRows);
    const settle = ease(p, 0, .23);
    const first = view.one(`${from} [data-salary-row]`);
    first.querySelectorAll<SVGElement>(`${shareSelector}, text, .flow-arrow`).forEach((node) => fade(node, 0));
    move(view.one(`${to} [data-salary-row="Alice"]`), 0, 106 * (1 - settle));
    view.all(`${from} > :not(.toy-caveat)`).forEach((node) => fade(node, node === first ? 1 - settle : 0));
    fade(view.one(`${from} > .toy-caveat`), 0);
    for (const [i, row] of view.all(`${to} [data-salary-row]:not([data-salary-row="Alice"])`).entries()) {
      const start = .18 + .34 * i;
      row.querySelectorAll<SVGElement>(':scope > text').forEach((node) => arrive(node, ease(p, start, start + .1), -22, 0));
      draw(row.querySelector<SVGPathElement>('.flow-arrow')!, ease(p, start + .035, start + .18));
      [...row.querySelectorAll<SVGElement>(shareSelector)].forEach((node, column) => {
        const q = ease(p, start + .095 + .08 * column, start + .21 + .08 * column);
        splitCard(node, column, 512 + 154 * i, q, 104);
      });
    }
  } },
  { time: 38, label: 'Six private deliveries, three shares kept', still: exchange, motion(view, p) {
    view.show('motion-46-private-deliveries', exchangeFrame);
    view.all(`${from} ${shareSelector}`).forEach((node) => node.remove());
    const layout = ease(p, .02, .19);
    fade(view.one(from), 1 - layout);
    view.all(`${to} [data-inbox] > :not([data-kept], [data-transfer])`).forEach((node) => fade(node, layout));
    view.all(`${to} .inbox-outline`).forEach((node) => { node.style.fill = 'none'; });
    const routes = view.all('[data-private-travel]') as readonly SVGPathElement[];
    const targets = view.all(`${to} ${shareSelector}`);
    let transfer = '';
    targets.forEach((node) => {
      const card = cards.find(({ origin, recipient }) =>
        node.dataset.shareOrigin === origin && node.dataset.shareRecipient === recipient)!;
      const sendIndex = sentCards.indexOf(card);
      const track = routes[sendIndex];
      const start = card.kept ? 0 : sendTime(sendIndex);
      const q = card.kept ? layout : ease(p, start, start + .091);
      const point = track?.getPointAtLength(q * track.getTotalLength());
      place(node, point?.x ?? mix(card.startX, card.inboxX, q), point?.y ?? mix(card.startY, card.inboxY, q));
      const inFlight = q > 0 && q < 1 && !card.kept;
      node.toggleAttribute('data-share-in-flight', inFlight);
      node.toggleAttribute('data-share-delivered', p >= start + .091 && !card.kept);
      if (track) fade(track, inFlight ? .8 : 0);
      if (inFlight) transfer = `${card.origin} → ${card.recipient} · Private handoff`;
      const delivered = ease(p, card.kept ? .15 : start + .083, card.kept ? .22 : start + .125);
      view.all(`${to} [data-${card.kept ? 'kept' : 'transfer'}="${card.origin}-${card.recipient}"] > :not(${shareSelector})`)
        .forEach((node) => fade(node, delivered));
    });
    view.one('[data-transfer-caption]').textContent = transfer;
    fade(view.one(`${to} > .story`), ease(p, .90, .98));
  } },
  { time: 49, label: 'Each recipient adds their three shares', still: local, motion(view, p) {
    view.animateStill(local);
    view.all('[data-inbox]').forEach((node, i) => {
      const add = ease(p, .10 + i * .23, .28 + i * .23);
      const sum = ease(p, .25 + i * .23, .43 + i * .23);
      arrive(node.querySelector<SVGElement>('.local-addends')!, add, 0, -26);
      arrive(node.querySelector<SVGElement>('.sum-result')!, sum, 0, -18);
    });
  } },
  { time: 64, label: 'The public totals give an average of 4000', still: announce, motion(view, p) {
    view.show('motion-46-announce-totals', announcements);
    const clear = ease(p, .04, .18);
    view.all(`${from} > :not(.toy-caveat)`).forEach((node) => fade(node, 1 - clear));
    fade(view.one(`${from} > .toy-caveat`), 0);
    const sums = view.all('[data-public-sum]');
    sums.forEach((node, i) => {
      const q = ease(p, .20 + i * .10, .45 + i * .10);
      move(node, 0, 357 * (1 - q), ease(p, .18 + i * .10, .29 + i * .1));
    });
    draw(view.one(`${to} > .flow-arrow`), ease(p, .62, .73));
    arrive(view.one('.public-equation'), ease(p, .68, .81), 0, -23);
    arrive(view.one('[data-mean]'), ease(p, .83, .97), 0, -20);
  } },
  { time: 80, label: 'Same numbers. Different grouping.', still: regrouped, motion(view, p) {
    view.show('motion-46-regroup-by-origin', regroupFrame);
    view.all(`${from} > :not(.toy-caveat)`).forEach((node) => fade(node, 1 - ease(p, .03, .23)));
    fade(view.one(`${from} > .toy-caveat`), 0);
    view.all('[data-regrouped-origin]').forEach((group, row) => {
      const start = .16 + row * .17;
      group.querySelectorAll<SVGElement>(':scope > :not([data-share-origin], .sum-result, .matrix-rule)').forEach(
        (node) => fade(node, ease(p, start, start + .13)));
      [...group.querySelectorAll<SVGElement>(shareSelector)].forEach((node, column) => {
        const card = cards[row * 3 + column];
        const enter = ease(p, start + .035 * column, start + .115 + .035 * column);
        const travel = ease(p, start + .09 + .035 * column, start + .31 + .035 * column);
        const x = mix(card.inboxX, inboxes[row], travel);
        const y = mix(card.inboxY, 322 + 89 * column, travel) - 36 * Math.sin(Math.PI * travel);
        place(node, x, y);
        fade(node, enter);
      });
      group.querySelectorAll<SVGElement>('.sum-result, .matrix-rule').forEach((node) =>
        arrive(node, ease(p, start + .32, start + .49), 0, -14));
    });
    arrive(view.one(`${to} > .equation`), ease(p, .78, .91), 0, 16);
    arrive(view.one(`${to} > .board-caption`), ease(p, .87, .985), 0, 16);
  } },
];
