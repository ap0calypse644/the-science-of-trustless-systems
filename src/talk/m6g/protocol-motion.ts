import { character } from '../../illustration/character';
import { ease, fade, move, type Hold, type Motion } from '../m5f/motion';
import { withArt } from '../m6a/art';
import { arrive, draw, layers, opening } from '../m6b/motion';
import type { TalkSlide } from '../slides';
import { text } from './art';
import { board } from './board';
import { rounds } from './fixtures';
import { challengeLabels, liftingSeals, protocolStills } from './protocol';

const [mapping, sealed, options, firstRow, fifthColumn, bottomLeft, clues, thirdColumn, chart, properties] = protocolStills;
const charlie = character('charlie', { x: 1308, y: 391, scale: 1.64, facing: 'left' });
const privateOpening = opening(mapping, '60-private-opening',
  `<g data-view="alice" data-audience-only>${text(577, 240, 'Alice and audience only', 'private-text')}</g>
    <path class="boundary" d="M1079 212V781"/>
    <g data-view="verifier">${charlie}${text(1308, 765, 'Charlie', 'annotation')}</g>`);

function roundMotion(index: number, previous: TalkSlide, revealed: TalkSlide): Motion {
  const round = rounds[index];
  const clue = round.challenge.kind === 'clues';
  const boardX = clue ? 962 : 197;
  const boardY = clue ? 264 : 230;
  const boardSize = clue ? 452 : 500;
  const boardCenter = boardX + boardSize / 2;
  const speaker = clue ? 407 : 1114;
  const covered = board(boardX, boardY, boardSize, { kind: 'committed', round: round.number });
  const label = text(boardCenter, 790, 'Round ' + round.number + ' · Fresh commitments', 'annotation muted');
  const committed = withArt(revealed,
    `<g data-view="verifier" data-round="${round.number}" data-round-phase="sealed">
      ${covered}${label}${text(speaker, 492, '81 individually sealed cells', 'public-text')}
    </g>`);
  const request = withArt(revealed,
    `<g data-view="verifier" data-round="${round.number}" data-round-phase="challenge">
      ${covered}${label}<g data-challenge-request>
        ${text(speaker, 286, 'Charlie asks to open', 'annotation')}
        ${text(speaker, 358, challengeLabels[index], 'handwritten public-text')}
        ${character('charlie', { x: speaker, y: 475, scale: 1.18, facing: clue ? 'right' : 'left', pose: 'point' })}
      </g>
    </g>`);
  const lifting = withArt(revealed, '<g data-round-phase="opening">' + liftingSeals(round) + '</g>');
  return (view, p) => {
    if (p < .15) {
      view.show('motion-60-retire-' + round.number, previous.composition);
      const depart = ease(p, .01, .15);
      if (index === 0) {
        view.all('[data-view="verifier"] > :not([data-board])').forEach((node) => fade(node, 1 - depart));
      } else {
        move(view.one('[data-view="verifier"]'), -102 * depart, -12 * depart, 1 - depart);
      }
      return;
    }
    if (p < .39) {
      view.show('motion-60-sealed-' + round.number, committed);
      arrive(view.one('[data-board]'), index === 0 ? 1 : ease(p, .15, .30), 100, 0);
      view.all('[data-round-phase] > text').forEach((node) => arrive(node, ease(p, .18, .33), 0, 13));
      return;
    }
    if (p < .66) {
      view.show('motion-60-challenge-' + round.number, request);
      arrive(view.one('[data-challenge-request]'), ease(p, .39, .53), clue ? -37 : 37, 0);
      return;
    }
    view.show('motion-60-open-' + round.number, lifting);
    const progress = (p - .66) / .34;
    const targets = view.all('[data-opened]');
    targets.forEach((cell, i) => {
      const onset = .46 * i / (targets.length - 1);
      const lift = ease(progress, onset, onset + .24);
      move(cell.querySelector<SVGElement>('[data-lifting-seal]')!, 0, -30 * lift, 1 - lift);
      fade(cell.querySelector<SVGElement>('.opened')!, lift);
      arrive(cell.querySelector<SVGElement>('.digit')!, ease(progress, onset + .06, onset + .31), 0, 12);
    });
    view.all('[data-view="verifier"] > text').forEach((caption, i) =>
      arrive(caption, ease(progress, i === 0 ? 0 : .34, i === 0 ? .22 : .94), 0, 11));
    if (clue) {
      arrive(view.one('[data-board="puzzle"]'), ease(progress, .04, .45), -45, 0);
      view.all('[data-view="verifier"] > .flow').forEach((wire) => draw(wire, ease(progress, .35, .66)));
    }
  };
}

const chartMotion = layers(thirdColumn, chart);
const propertiesMotion = layers(chart, properties);

export const protocolHolds: readonly Hold[] = [
  { time: 0, label: 'Alice’s private view', still: privateOpening },
  { time: 5, label: 'Private relabeling', still: mapping, motion(view, p) {
    view.animateStill(mapping);
    view.all('[data-map-from]').forEach((digit, i) =>
      arrive(digit, ease(p, .02 + i * .035, .30 + i * .037), 0, 16));
    view.all('[data-view="alice"] > .small, [data-view="alice"] > .annotation, [data-view="alice"] > .rule')
      .forEach((label) => fade(label, ease(p, .10, .40)));
    arrive(view.one('[data-original-row]'), ease(p, .52, .72), 0, 14);
    arrive(view.one('[data-permuted-row]'), ease(p, .69, .94), 0, 14);
  } },
  { time: 12, label: 'Commit all 81 cells before the challenge', still: sealed, motion(view, p) {
    if (p < .25) {
      view.show('motion-60-close-private-view', mapping.composition);
      const close = ease(p, 0, .25);
      move(view.one('[data-view="alice"]'), -68 * close, 0, 1 - close);
      view.all('svg > .boundary, svg > [data-view="verifier"]').forEach((node) => fade(node, 1 - close));
      return;
    }
    view.animateStill(sealed);
    arrive(view.one('[data-board]'), ease(p, .25, .50), -45, 0);
    view.all('[data-sealed]').forEach((cell, i) => {
      const row = Math.floor(i / 9);
      const covered = ease(p, .30 + row * .045, .47 + row * .042);
      cell.querySelectorAll<SVGElement>('.sealed, .seal-mark').forEach((part) =>
        move(part, 0, -10 * (1 - covered), covered));
    });
    view.all('[data-view="verifier"] > text').forEach((node, i) =>
      arrive(node, ease(p, .50 + i * .077, .65 + i * .065), 0, 13));
  } },
  { time: 19, label: '28 equally likely challenges', still: options, motion(view, p) {
    view.animateStill(options);
    arrive(view.one('[data-view="verifier"] > .handwritten'), ease(p, .02, .25));
    view.all('[data-challenge-option]').forEach((line, i) =>
      arrive(line, ease(p, .22 + i * .12, .46 + i * .115), 26, 0));
    arrive(view.one('[data-view="verifier"] > .annotation'), ease(p, .76, .98));
  } },
  { time: 27, label: 'Round 1 opens the first row', still: firstRow, motion: roundMotion(0, options, firstRow) },
  { time: 36, label: 'Round 2 opens the fifth column', still: fifthColumn, motion: roundMotion(1, firstRow, fifthColumn) },
  { time: 45, label: 'Round 3 opens the bottom-left box', still: bottomLeft, motion: roundMotion(2, fifthColumn, bottomLeft) },
  { time: 54, label: 'Round 4 checks the original clues', still: clues, motion: roundMotion(3, bottomLeft, clues) },
  { time: 63, label: 'Round 5 opens the third column', still: thirdColumn, motion: roundMotion(4, clues, thirdColumn) },
  { time: 73, label: 'Upper bound for accepting a false statement', still: chart, motion(view, p) {
    view.show('motion-60-soundness', chartMotion);
    const leave = ease(p, .01, .27);
    move(view.one('[data-from-frame]'), -35 * leave, 0, 1 - leave);
    view.all('[data-soundness-chart] > text').forEach((node) => fade(node, ease(p, .22, .40)));
    view.all('[data-axis-percent], [data-soundness-chart] > .axis').forEach((node) => fade(node, ease(p, .26, .46)));
    view.all('[data-repetitions]').forEach((point, i) =>
      arrive(point, ease(p, .34 + i * .116, .48 + i * .123), 0, 13));
  } },
  { time: 81, label: 'Completeness, soundness and zero knowledge', still: properties, motion(view, p) {
    view.show('motion-60-properties', propertiesMotion);
    const leave = ease(p, .02, .26);
    move(view.one('[data-from-frame]'), 0, -42 * leave, 1 - leave);
    view.all('[data-property]').forEach((definition, i) => {
      const reveal = ease(p, .25 + i * .20, .48 + i * .23);
      arrive(definition, reveal, 0, 24);
      draw(definition.querySelector<SVGElement>('.rule')!, reveal);
    });
  } },
];
