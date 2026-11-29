import { ease, fade, mix, move, type Hold } from '../m5f/motion';
import { arrive, opening } from '../m6b/motion';
import { chip, text } from './art';
import { circuitInputs, circuitStills, tree } from './circuit';
import { motionFrame, reveal, traceArrows, travel } from './motion';
import { rsa, rsaStills } from './rsa';

const [keys, ciphertexts, product, decrypt, identity, parallel] = rsaStills;

function revealFormula(node: SVGElement, progress: number): void {
  const terms = [...node.textContent!.matchAll(/ (?:=|≡) /g)];
  const boundary = terms[Math.floor(progress * (terms.length + 1))];
  if (progress <= 0 || !boundary) {
    reveal(node, progress > 0 ? 1 : 0);
    return;
  }
  const formula = node as SVGTextContentElement;
  const extent = formula.getSubStringLength(0, boundary.index);
  reveal(node, Math.min(1, (extent + 1) / formula.getComputedTextLength()));
}

export const rsaHolds: readonly Hold[] = [
  { time: 0, label: 'Start with the modulus', still: opening(keys, '51-before-keys',
    text(800, 215, `Modulus n = ${rsa.n}`, 'section-label')
    + text(800, 835, 'Textbook RSA · insecure toy example', 'section-label visible-risk')) },
  { time: 7, label: 'Textbook RSA keys and rules', still: keys, motion(view, p) {
    view.animateStill(keys);
    view.all('[data-rsa-key]').forEach((node, i) => {
      const enter = ease(p, .08 + i * .17, .40 + i * .17);
      arrive(node, enter, i ? 72 : -72, 0);
    });
    view.all('[data-rsa-step]').forEach((node, i) => revealFormula(node, ease(p, .45 + i * .14, .77 + i * .14)));
  } },
  { time: 16, label: 'Encrypt 2 to 8 and 4 to 31', still: ciphertexts, motion(view, p) {
    motionFrame(view, ciphertexts, rsa.messages.map((value, i) => text(800, 413 + 160 * i, String(value), 'math')).join(''));
    view.all('[data-rsa-step="encrypt-output"]').forEach((node, i) => {
      const start = .10 + .38 * i;
      const input = view.all('[data-motion-art] > text')[i];
      const position = ease(p, start, start + .17);
      move(input, -295 * position, -24 * (1 - position),
        ease(p, start - .08, start) * (1 - ease(p, start + .125, start + .174)));
      revealFormula(node, ease(p, start + .18, start + .45));
    });
  } },
  { time: 24, label: 'Multiply ciphertexts modulo 33', still: product, motion(view, p) {
    motionFrame(view, product, rsa.ciphertexts.map((value, i) => text(800, 413 + 160 * i, String(value), 'math')).join(''));
    const combine = ease(p, .07, .47);
    const out = 1 - ease(p, .37, .53);
    view.all('[data-motion-art] text').forEach((node, i) =>
      move(node, (i ? -92 : -233) * combine, (i ? -86 : 74) * combine, out));
    revealFormula(view.one('[data-rsa-step="multiply"]'), ease(p, .42, .86));
    arrive(view.one('svg > .handwritten'), ease(p, .04, .34), 0, 20);
  } },
  { time: 31, label: 'Decrypt and check 2 × 4', still: decrypt, motion(view, p) {
    motionFrame(view, decrypt, text(1100, 487, String(rsa.combined), 'math'));
    const carry = ease(p, .03, .39);
    move(view.one('[data-motion-art] text'), -587 * carry, -49 * carry, 1 - ease(p, .32, .46));
    arrive(view.one('svg > .handwritten'), ease(p, .12, .41), 0, 18);
    revealFormula(view.one('[data-rsa-step="decrypt-output"]'), ease(p, .37, .72));
    arrive(view.one('[data-rsa-step="plaintext-check"]'), ease(p, .71, .94), 0, 25);
  } },
  { time: 42, label: 'Multiplicative homomorphism', still: identity, motion(view, p) {
    view.animateStill(identity);
    revealFormula(view.one('[data-rsa-step="correspondence"]'), ease(p, .08, .68));
    fade(view.one('svg > .section-label:not(.visible-risk)'), ease(p, .18, .41));
    arrive(view.one('svg > .handwritten'), ease(p, .71, .92), 0, 28);
  } },
  { time: 51, label: 'Homomorphic encryption', still: parallel, motion(view, p) {
    view.animateStill(parallel);
    const rows = view.all('[data-rsa-step="parallel"] > text');
    rows.slice(0, 5).forEach((node, i) =>
      arrive(node, ease(p, .04 + i * .024, .38 + i * .018), (800 - Number(node.getAttribute('x'))) * .7, 55));
    rows.slice(5, 11).forEach((node, i) =>
      arrive(node, ease(p, .43 + i * .024, .67 + i * .018), 0, -128));
    rows.slice(11).forEach((node) => fade(node, ease(p, .39, .59)));
    view.all('svg > .plain-label, svg > .cipher-label').forEach((node, i) =>
      arrive(node, ease(p, i ? .53 : .08, i ? .72 : .32), -40, 0));
    traceArrows(view.all('[data-rsa-step="parallel"] > .he-arrow'), ease(p, .39, .69));
    arrive(view.one('svg > .handwritten'), ease(p, .75, .95), 0, 24);
  } },
];

const [recap, plaintext, encrypted, expanded] = circuitStills;
const gates = '[data-gate]';

export const circuitHolds: readonly Hold[] = [
  { time: 0, label: 'Addition and multiplication', still: recap },
  { time: 10, label: 'Build the arithmetic tree', still: plaintext, motion(view, p) {
    view.animateStill(plaintext);
    const expression = view.one('svg > .math-compact');
    reveal(expression, ease(p, .02, .33));
    view.all('[data-input]').forEach((node, i) => {
      const q = ease(p, .23 + i * .024, .49 + i * .024);
      arrive(node, q, 650 + i * 85 - circuitInputs[i].x, -115);
    });
    view.all(gates).forEach((node, i) => {
      const q = ease(p, i < 2 ? .45 : .70, i < 2 ? .67 : .87);
      arrive(node, q, 0, -36);
      fade(view.all(`${gates} .plain-label`)[i], ease(p, i < 2 ? .67 : .91, i < 2 ? .80 : .99));
    });
    traceArrows(view.all('[data-edge-to]:not([data-edge-to="result"]) .he-arrow'), ease(p, .39, .67));
    traceArrows(view.all('[data-edge-to="result"] .he-arrow'), ease(p, .67, .91));
  } },
  { time: 25, label: 'Evaluate encrypted and decrypt only the result', still: encrypted, motion(view, p) {
    if (p < .23) {
      view.show('motion-52-switch-domain', plaintext.composition);
      fade(view.one('svg > .math-compact'), 1 - ease(p, .01, .20));
      view.all('[data-input] text, [data-gate] text').forEach((node) => fade(node, 1 - ease(p, .05, .23)));
      return;
    }

    motionFrame(view, encrypted, chip(880, 608, 'c₇', 'cipher', 85));
    view.all('[data-input] text, [data-gate] text').forEach((node) => fade(node, ease(p, .23, .38)));
    arrive(view.one('[data-audience-only]'), ease(p, .36, .52), 0, 20);
    arrive(view.one('svg > .cipher-label'), ease(p, .32, .47), 0, 15);
    fade(view.one('svg > .board-divider'), ease(p, .49, .59));
    traceArrows(view.all('svg > .he-arrow'), ease(p, .53, .71));
    const transfer = ease(p, .56, .74);
    const moving = view.one('[data-motion-art] [data-cipher]');
    move(moving, -164 * transfer, 168 * transfer, ease(p, .54, .59) * (1 - ease(p, .70, .76)));
    const keyholder = '[data-keyholder]';
    fade(view.one(keyholder), ease(p, .59, .71));
    fade(view.one(`${keyholder} [data-cipher]`), ease(p, .71, .76));
    traceArrows(view.all(`${keyholder} .he-arrow`), ease(p, .77, .87));
    fade(view.one(`${keyholder} .small`), ease(p, .76, .84));
    arrive(view.one(`${keyholder} [data-plain]`), ease(p, .86, .97), -35, 0);
  } },
  { time: 38, label: 'Fully homomorphic encryption', still: expanded, motion(view, p) {
    motionFrame(view, expanded, tree(true));
    const shrink = ease(p, .02, .29);
    const old = view.one('[data-motion-art] [data-tree]');
    old.setAttribute('transform', `translate(800 620) scale(${mix(1, .70, shrink).toFixed(3)}) translate(-800 -620)`);
    fade(old, 1 - shrink);
    const graph = '[data-expanded-circuit]';
    const progress = ease(p, .23, .68);
    const scale = mix(.42, 1, progress);
    view.one(graph).setAttribute('transform', `translate(800 635) scale(${scale.toFixed(3)}) translate(-800 -635)`);
    fade(view.one(graph), ease(p, .21, .48));
    traceArrows(view.all(`${graph} > .he-arrow`), ease(p, .32, .77));
    view.all(`${graph} > text, ${graph} > circle`).forEach((node) => {
      const y = Number(node.getAttribute('y') ?? node.getAttribute('cy'));
      fade(node, ease(p, .30 + (635 - Math.min(y, 635)) / 2200, .65 + (635 - Math.min(y, 635)) / 3500));
    });
    arrive(view.one('svg > .handwritten'), ease(p, .74, .91), 0, 22);
    arrive(view.one('svg > .section-label'), ease(p, .85, .98), 0, 20);
  } },
];
