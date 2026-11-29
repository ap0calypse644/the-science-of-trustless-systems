import { ease, fade, mix, move, type Hold, type View } from '../m5f/motion';
import { arrive, draw, layers } from '../m6b/motion';
import { record, text } from './art';
import { transferStills } from './transfers';

const [settlement, glassHouse, encrypted, proof, audit, recap] = transferStills;

const to = '[data-to-frame]';
const from = '[data-from-frame]';

const settlementToLedger = layers(settlement, glassHouse,
  `<g data-settlement-record aria-hidden="true">${record(636, 442, '≡', 'public', .55)}</g>`);
const encryptedLedger = layers(glassHouse, encrypted,
  `<g data-candidate-change>${text(1064, 839, 'Proposed balances · pending verification', 'small private-text')}</g>`);
const verifyTransfer = layers(encrypted, proof, `
  <g data-pending-update>${text(800, 839, 'Proposed balances · pending verification', 'small private-text')}</g>
  <g data-proof-in-flight aria-hidden="true">${record(800, 576, 'π', 'valid', .88)}</g>`);
const auditRecord = layers(proof, audit,
  `<g data-accepted-update>${text(800, 839, 'Proof verified · balance update accepted', 'valid-text')}</g>`);
const fourLayers = layers(audit, recap);

function drawFlow(parts: readonly SVGElement[], progress: number): void {
  parts.forEach((part, i) => draw(part, i % 2 ? ease(progress, .8, 1) : progress));
}

function revealLedger(view: View, p: number): void {
  view.show('motion-62-settlement-to-ledger', settlementToLedger);
  const handoff = ease(p, .06, .43);
  const clear = ease(p, .46, .63);
  move(view.one('[data-settlement-record]'), mix(0, 270, handoff), 0,
    ease(p, .02, .12) * (1 - ease(p, .37, .50)));
  fade(view.one(`${from} [data-central-institution]`), 1 - .62 * ease(p, .11, .41));
  const network = view.one(`${from} [data-settlement-network]`);
  const pulse = Math.sin(Math.PI * ease(p, .29, .57));
  network.setAttribute('transform', `translate(1178 445) scale(${(1.43 + .07 * pulse).toFixed(4)})`);
  fade(view.one(from), 1 - clear);
  const ledger = `${to} [data-glass-house-ledger]`;
  arrive(view.one(ledger), ease(p, .57, .78), 0, 32);
  view.all(`${ledger} [data-public-balance]`).forEach((row, i) =>
    arrive(row, ease(p, .69 + .05 * i, .83 + .05 * i), 0, 10));
  view.all(`${to} > :not([data-glass-house-ledger])`).forEach((part) =>
    arrive(part, ease(p, .74, .98)));
}

function proposeBalances(view: View, p: number): void {
  view.show('motion-62-propose-encrypted-balances', encryptedLedger);
  fade(view.one(from), 1 - ease(p, .03, .28));
  arrive(view.one(`${to} [data-view="audience"]`), ease(p, .31, .56), -34, 0);
  fade(view.one(`${to} > .m7-boundary`), ease(p, .27, .41));
  const ledger = `${to} [data-encrypted-ledger]`;
  view.all(`${ledger} > text`).forEach((line) => fade(line, ease(p, .26, .43)));
  view.all(`${ledger} [data-encrypted-account]`).forEach((row, i) => {
    const [name, before, operator] = Array.from(row.children) as SVGElement[];
    const start = .45 + i * .07;
    arrive(name, ease(p, .29, .48), 0, 12);
    arrive(before, ease(p, .32, .50), 0, 12);
    const apply = ease(p, start, start + .17);
    fade(operator, apply);
    row.querySelectorAll<SVGElement>('[data-cipher^="Enc"]').forEach((delta) => arrive(delta, apply, -63, 0));
    drawFlow(Array.from(row.querySelectorAll<SVGElement>('.m7-flow')), ease(p, start + .14, start + .29));
    arrive(row.lastElementChild as SVGElement, ease(p, start + .24, start + .39), -31, 0);
  });
  fade(view.one('[data-candidate-change]'), ease(p, .47, .60));
}

function proveAndVerify(view: View, p: number): void {
  view.show('motion-62-prove-before-acceptance', verifyTransfer);
  fade(view.one(from), 1 - ease(p, .04, .24));
  const inputs = `${to} [data-public-inputs]`;
  view.all(`${inputs} > text`).forEach((line) => fade(line, ease(p, .19, .35)));
  drawFlow(view.all(`${inputs} > .m7-flow`), ease(p, .30, .46));
  const alice = `${to} [data-view="alice"]`;
  view.all(`${alice} > :not([data-private-witness])`).forEach((part) =>
    arrive(part, ease(p, .25, .44), -30, 0));
  arrive(view.one(`${alice} [data-private-witness]`), ease(p, .34, .51), 0, 20);
  const verify = `${to} [data-view="network"]`;
  arrive(view.one(`${verify} [data-settlement-network]`), ease(p, .23, .43), 24, 0);
  const sent = `${to} [data-proof-transmitted]`;
  const travel = ease(p, .55, .75);
  drawFlow(view.all(`${sent} > .m7-flow`), travel);
  move(view.one('[data-proof-in-flight]'), mix(-142, 184, travel), 42,
    ease(p, .52, .56) * (1 - ease(p, .72, .77)));
  view.all(`${sent} > g, ${sent} > text`).forEach((part) => fade(part, ease(p, .75, .84)));
  view.all(`${verify} > rect, ${verify} > text`).forEach((part) => fade(part, ease(p, .79, .88)));
  fade(view.one('[data-pending-update]'), 1 - ease(p, .72, .79));
}

function approveAndDecrypt(view: View, p: number): void {
  view.show('motion-62-accept-and-audit', auditRecord);
  fade(view.one(from), 1 - ease(p, .19, .29));
  const acceptance = ease(p, .015, .07) * (1 - ease(p, .24, .33));
  fade(view.one('[data-accepted-update]'), acceptance);
  arrive(view.one(`${to} [data-audit-policy]`), ease(p, .32, .43), 0, 19);
  const holders = `${to} [data-threshold]`;
  fade(view.one(`${holders} > text`), ease(p, .42, .53));
  arrive(view.one(`${to} [data-encrypted-record]`), ease(p, .43, .57), -25, 0);
  view.all(`${holders} [data-key-share]`).forEach((holder, i) => {
    fade(holder, ease(p, .43, .53));
    if (holder.dataset.participates === 'true') {
      const contribute = ease(p, .55 + .021 * i, .66 + .021 * i);
      const box = holder.querySelector('rect')!;
      const number = holder.querySelector('text')!;
      box.setAttribute('class', contribute > 0 ? 'm7-public' : 'm7-inactive');
      number.style.translate = `${10 * (1 - contribute)}px 0px`;
      fade(holder.querySelector<SVGElement>('.m7-ink')!, contribute);
      drawFlow(Array.from(holder.querySelectorAll<SVGElement>('.m7-flow')), contribute);
    }
  });
  const [thresholdBox, thresholdLabel] = view.all(`${holders} > rect, ${holders} > text:last-child`);
  const decrypt = ease(p, .58, .70);
  fade(thresholdBox, decrypt);
  fade(thresholdLabel, decrypt);
  const arrows = view.all(`${to} > .m7-flow`);
  drawFlow(arrows.slice(0, 2), ease(p, .67, .77));
  drawFlow(arrows.slice(2), ease(p, .80, .88));
  arrive(view.one(`${to} [data-authorized-record]`), ease(p, .87, .98), -40, 0);
}

function recapLayers(view: View, p: number): void {
  view.show('motion-62-four-layers', fourLayers);
  fade(view.one(from), 1 - ease(p, .02, .22));
  view.all(`${to} [data-layer]`).forEach((layer, i) =>
    arrive(layer, ease(p, .20 + .14 * i, .41 + .14 * i), 0, 30));
  arrive(view.one(`${to} > .handwritten`), ease(p, .77, .98));
}

export const transferHolds: readonly Hold[] = [
  { time: 0, label: 'Shared settlement', still: settlement },
  { time: 7, label: 'Glass-house ledger', still: glassHouse, motion: revealLedger },
  { time: 18, label: 'Proposed encrypted balances', still: encrypted, motion: proposeBalances },
  { time: 32, label: 'Verify the bound proof', still: proof, motion: proveAndVerify },
  { time: 46, label: 'Authorized threshold audit', still: audit, motion: approveAndDecrypt },
  { time: 53, label: 'Four ideas. One system.', still: recap, motion: recapLayers },
];
