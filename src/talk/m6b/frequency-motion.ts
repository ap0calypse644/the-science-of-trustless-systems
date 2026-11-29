import { svgText } from '../../illustration/svg';
import { ease, fade, move, type Hold } from '../m5f/motion';
import { message } from './art';
import { cipherCounts, ciphertext, plaintext, renamedCounts } from './examples';
import { frequencyStills, patternStills } from './frequency';
import { arrive, draw, layers, zoom } from './motion';

const [inspect, library, profiles] = patternStills;
const [intercept, counts, deductions, solved, renamed] = frequencyStills;
const research = layers(inspect, library);
const compare = layers(library, profiles);

export const patternHolds: readonly Hold[] = [
  { time: 0, label: 'Repeated symbols', still: inspect },
  { time: 8, label: 'Counting ordinary English', still: library, motion(view, p) {
    view.show('motion-38-library', research);
    const lift = ease(p, 0, .18);
    const pack = ease(p, .25, .52);
    const scan = ease(p, .07, .29);
    for (const node of view.all('[data-from-frame] > :is(.letter-page, [data-message], .subtitle)')) {
      move(node, 160 * pack, -42 * lift + 58 * pack, 1 - pack);
      zoom(node, 1 - .13 * pack, 1210, 553);
    }
    // Eve and the prop share the same displacement, including when the lens reaches the sheet.
    for (const node of view.all('[data-from-frame] > :is([data-character="eve"], [data-prop="magnifier"])')) {
      move(node, -69 * Math.sin(Math.PI * scan) - 104 * pack, -30 * Math.sin(Math.PI * scan), 1 - pack);
    }
    view.all('[data-from-frame] .letter-mark').forEach((node, i) =>
      node.classList.toggle('scan-current', p < .33 && Math.abs(i - 76 * scan) < 5));
    view.all('[data-from-frame] > :not(.letter-page, [data-message], .subtitle, [data-character="eve"], [data-prop="magnifier"])')
      .forEach((node) => fade(node, 1 - ease(p, .12, .34)));
    const room = ease(p, .34, .63);
    for (const node of view.all('[data-to-frame] > path, [data-to-frame] > text')) arrive(node, room, 0, 35);
    view.all('[data-to-frame] > g:has(.book-edge)').forEach((node, i) =>
      arrive(node, ease(p, .33 + .04 * i, .60 + .06 * i), -64, 11));
    arrive(view.one('[data-to-frame] [data-character="eve"]'), ease(p, .34, .59), 124, 19);
    view.all('[data-to-frame] > g:has(> .guide)').forEach((row, i) => {
      fade(row, ease(p, .58 + .10 * i, .63 + .10 * i));
      draw(row.querySelector<SVGElement>('.guide')!, ease(p, .60 + .10 * i, .75 + .10 * i));
    });
  } },
  { time: 16, label: 'Comparing both frequency profiles', still: profiles, motion(view, p) {
    view.show('motion-38-profile', compare);
    const turnPage = ease(p, .03, .30);
    move(view.one('[data-from-frame]'), -97 * turnPage, 27 * turnPage, 1 - turnPage);
    for (const profile of view.all('[data-to-frame] [data-profile]')) {
      const grows = ease(p, .30, .77);
      fade(profile, ease(p, .19, .37));
      profile.querySelectorAll<SVGGElement>('[data-symbol]').forEach((row, i) => {
        const value = Number(row.dataset.value);
        const q = ease(grows, .035 * i, .79 + .035 * i);
        row.querySelector('rect')!.setAttribute('width', String(18 * value * q));
        const label = row.querySelector<SVGTextElement>('.chart-count')!;
        label.setAttribute('x', String(67 + 18 * value * q));
        fade(label, ease(q, .91, 1));
      });
    }
    view.all('[data-to-frame] > text').forEach((node, i) => arrive(node, ease(p, .67 + .10 * i, .83 + .12 * i), 0, 13));
    const noticed = ease(p, .66, .91);
    move(view.one('[data-to-frame] [data-character="eve"]'), 29 * (1 - noticed), -16 * Math.sin(Math.PI * noticed), noticed);
    arrive(view.one('[data-to-frame] > g:has(.bulb)'), ease(p, .76, .96), 0, 34);
  } },
];

function glyphLines(x: number, y: number, lines: readonly string[], style: string): string {
  return `<g data-message="${style}">${lines.map((line, row) => {
    const glyphs = Array.from(line, (glyph) => /^[A-Z]$/.test(glyph)
      ? `<tspan data-scanned="${glyph}">${glyph}</tspan>` : svgText(glyph)).join('');
    return `<text class="message-line ${style} start" x="${x}" y="${y + 46 * row}" xml:space="preserve">${glyphs}</text>`;
  }).join('')}</g>`;
}

// The count at any time is the prefix of one fixed, authored scan.
const letters = ciphertext.join('').match(/[A-Z]/g)!;
const clearLetters = plaintext.join('').match(/[A-Z]/g)!;
const prefixes: readonly Readonly<Record<string, number>>[] = letters.reduce<Record<string, number>[]>((prefix, glyph) => {
  const prior = prefix.at(-1)!;
  prefix.push({ ...prior, [glyph]: (prior[glyph] ?? 0) + 1 });
  return prefix;
}, [{}]);

const countMotion = layers(intercept, counts)
  .replace(message(115, 239, ciphertext, 'compact', 'TZ'), glyphLines(115, 239, ciphertext, 'compact'));
const deductionMotion = layers(counts, deductions);
const resolveMotion = layers(deductions, solved)
  .replace(message(125, 361, plaintext, 'cleartext blue-letters'), glyphLines(125, 361, ciphertext, 'cleartext blue-letters'));
const renameMotion = layers(solved, renamed);

export const frequencyHolds: readonly Hold[] = [
  { time: 0, label: 'The intercepted message', still: intercept },
  { time: 10, label: 'The full letter count', still: counts, motion(view, p) {
    view.show('motion-39-counting', countMotion);
    const moveToChart = ease(p, 0, .22);
    move(view.one('[data-from-frame]'), -28 * moveToChart, -35 * moveToChart, 1 - moveToChart);
    const [paper, glyphs] = [view.one('[data-to-frame] > .letter-page'), view.one('[data-to-frame] > [data-message]')];
    [paper, glyphs].forEach((node) => arrive(node, moveToChart, 33, 86));
    const scanned = Math.floor(letters.length * Math.min(1, Math.max(0, (p - .21) / .69)));
    const totals = prefixes[scanned];
    view.all('[data-scanned]').forEach((node, i) => {
      const glyph = letters[i];
      node.classList.toggle('letter-mark', i < scanned && 'TZ'.includes(glyph));
      node.classList.toggle('scan-current', i === scanned && p >= .21);
    });
    fade(view.one('[data-counts]'), ease(p, .13, .27));
    view.all('[data-count-letter]').forEach((node, i) => {
      const count = totals[cipherCounts[i][0]] ?? 0;
      const height = count * 4.55;
      const bar = node.querySelector('rect');
      bar?.setAttribute('height', String(height));
      bar?.setAttribute('y', String(770 - height));
      const number = node.querySelector('.chart-count')!;
      number.textContent = String(count);
      number.setAttribute('y', String(758 - height));
    });
    const [t, z] = view.all('[data-to-frame] > .strong');
    t.textContent = `T · ${totals.T ?? 0}`;
    z.textContent = `Z · ${totals.Z ?? 0}`;
    const [caption, total] = view.all('[data-to-frame] > .caption');
    total.textContent = `${scanned} total letters`;
    [caption, t, z, total].forEach((node) => fade(node, ease(p, .21, .39)));
  } },
  { time: 24, label: 'Word-pattern deductions', still: deductions, motion(view, p) {
    view.show('motion-39-deductions', deductionMotion);
    const clear = ease(p, 0, .23);
    move(view.one('[data-from-frame]'), 0, -47 * clear, 1 - clear);
    arrive(view.one('[data-to-frame] > .subtitle'), ease(p, .11, .25), 0, 19);
    view.all('[data-deductions] > text').forEach((node) => fade(node, ease(p, .18, .31)));
    const starts = [.23, .57, .76];
    view.all('[data-deduction]').forEach((row, i) => {
      const start = starts[i];
      const [cipher, partial, guess, clue] = row.querySelectorAll<SVGTextElement>('text');
      const [rule, intoPartial, intoGuess] = row.querySelectorAll<SVGPathElement>('path');
      const partialTime = start + .03;
      const guessTime = i === 0 ? .43 : start + .08;
      arrive(cipher, ease(p, start - .04, start + .025), -42, 12);
      draw(intoPartial, ease(p, partialTime - .015, partialTime + .069));
      arrive(partial, ease(p, partialTime, partialTime + .065), -96, 0);
      draw(intoGuess, ease(p, guessTime - .02, guessTime + .054));
      arrive(guess, ease(p, guessTime, guessTime + .059), -100, 0);
      arrive(clue, ease(p, guessTime + .036, guessTime + .095), -48, 0);
      fade(rule, ease(p, guessTime + .035, guessTime + .10));
    });
  } },
  { time: 34, label: 'The full plaintext', still: solved, motion(view, p) {
    view.show('motion-39-reveal', resolveMotion);
    const clear = ease(p, 0, .28);
    move(view.one('[data-from-frame]'), 0, 63 * clear, 1 - clear);
    const paper = ease(p, .10, .33);
    view.all('[data-to-frame] > :is(.letter-page, [data-message])').forEach((node) => arrive(node, paper, 31, -82));
    const title = view.one('[data-to-frame] > .subtitle');
    title.textContent = p < .31 ? 'Ciphertext' : p < .76 ? 'Decoding the message' : 'Plaintext';
    arrive(title, paper, 31, -82);
    view.all('[data-scanned]').forEach((node, index) => {
      const beat = .31 + index / letters.length * .38;
      const q = ease(p, beat, beat + .058);
      node.textContent = q >= .5 ? clearLetters[index] : letters[index];
      fade(node, 1 - .72 * Math.sin(Math.PI * q));
    });
    arrive(view.one('[data-to-frame] [data-character="eve"]'), ease(p, .62, .84), -37, 22);
    arrive(view.one('[data-to-frame] > g:has(> .dialogue)'), ease(p, .74, .92), 0, 19);
    const reaction = ease(p, .62, .79);
    const alice = view.one('[data-to-frame] [data-character="alice"]');
    arrive(alice, reaction, 61, 19);
    const arm = alice.querySelector<SVGPathElement>('[data-part="left-arm"] > path')!;
    const hand = alice.querySelector<SVGElement>('[data-part="facepalm-hand"]')!;
    const q = ease(p, .79, .97);
    arm.setAttribute('d', `M1 58 Q-35 64-31 ${86 - 54 * q} L${-39 + 19 * q} ${98 - 91 * q}`);
    fade(hand, ease(q, .86, 1));
  } },
  { time: 41, label: 'Same counts under new labels', still: renamed, motion(view, p) {
    view.show('motion-39-rename', renameMotion);
    const clear = ease(p, .02, .29);
    move(view.one('[data-from-frame]'), -63 * clear, 14 * clear, 1 - clear);
    const left = ease(p, .22, .41);
    arrive(view.one('[data-to-frame] [data-profile="ciphertext"]'), left, -42, 0);
    fade(view.one('[data-to-frame] [data-profile="comparison"] > .subtitle'), ease(p, .47, .71));
    fade(view.one('[data-to-frame] [data-profile="comparison"] > .rail'), ease(p, .68, .92));
    const sourceBars = view.all('[data-to-frame] [data-profile="ciphertext"] [data-symbol]');
    view.all('[data-to-frame] [data-profile="comparison"] [data-symbol]').forEach((node, i) => {
      const travel = ease(p, .40 + .027 * i, .76 + .022 * i);
      move(node, -688 * (1 - travel), -32 * Math.sin(Math.PI * travel), ease(p, .40 + .027 * i, .51 + .027 * i));
      fade(sourceBars[i], 1 - .58 * Math.sin(Math.PI * travel));
      const glyph = node.querySelector('.glyph')!;
      glyph.textContent = travel < .76 ? cipherCounts[i][0] : renamedCounts[i][0];
      node.querySelector('rect')!.setAttribute('class', travel < .76 ? 'bar-gold' : 'bar-blue');
    });
    arrive(view.one('[data-to-frame] > .subtitle'), ease(p, .79, .98), 0, 19);
  } },
];
