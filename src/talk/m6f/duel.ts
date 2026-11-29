import { floor, still, text } from './art';
import { lockedScroll, scholar, scholarName } from './scholars';

const title = 'The Mathematical Duel of 1535';
const notes = `Say aloud that the expressions, dialogue and desk-and-lock scenes are a classroom reenactment. The contest took place in Italy in 1535. Tartaglia and Antonio Maria Fior each set thirty problems for the other. Scipione del Ferro had earlier found a rule for a class of depressed cubics (unknowns and cubes equal to numbers) and shared it with Fior. Shortly before the deadline Tartaglia independently found a rule for that class. According to his account he solved all thirty of Fior’s problems. Sources: https://mathshistory.st-andrews.ac.uk/HistTopics/Tartaglia_v_Cardan/ and https://mathshistory.st-andrews.ac.uk/Strick/cardan.pdf

The four equations on the screen are illustrative modern examples. They are not transcriptions of the historical contest questions. Verify the first by substitution and then use the other three examples and the reported tally to evoke the pace of the story. The checked answers show an ability to solve these instances without exposing a method. The scene is an analogy, not a formal zero-knowledge proof, a proof of possession of a particular formula, or a guarantee against all leakage.`;

export const examples = [
  { coefficient: 2, result: 12, root: 2 },
  { coefficient: 5, result: 42, root: 3 },
  { coefficient: 3, result: 76, root: 4 },
  { coefficient: 7, result: 160, root: 5 },
] as const;

export const problem = (example: typeof examples[number]): string => `x³ + ${example.coefficient}x = ${example.result}`;
const first = examples[0];
export const substitution = `${first.root}³ + ${first.coefficient}(${first.root}) = ${first.result}`;
const illustrative = text(800, 208, 'Illustrative modern equations · written for this lecture', 'small gold-text');

function problemStack(): string {
  return `<g data-problem-stack="30" transform="translate(840 467) rotate(-9)">
    <path class="paper" d="M-114-69l206 6 18 111-207 1zM-110-83l213 10 9 111-207-3zM-112-97l208 12 10 112-213-7z"/>
    ${text(-3, -32, '30 problems', 'statement')}${text(0, 7, 'from Fior', 'small muted')}
  </g>`;
}

function desk(): string {
  return `
    ${floor(200, 1390, 697)}
    ${scholar('Tartaglia', 'write', 378, 416, 1.36)}
    <g data-desk>
      <path class="wood" d="M483 503H932L948 572H468Z"/><path class="ink-line" d="M482 573v122m451-122v122"/>
      <path class="paper" d="M528 513l207-1 38 47-231-2z"/>
      <path class="light-line" d="M557 523h73m-80 10h59m30-12 26 19m0-20-28 18m54-8h34m-76 17h72"/>
      <path class="ink-line" d="M473 522l65-28m-33 14q13-30 41-33-8 28-41 33"/>
    </g>
    <g data-realization transform="translate(477 301)">
      <path class="gold" d="M-24-5q-4-29 23-29T26-6Q22 5 9 17h-17Q-21 7-24-5Z"/>
      <path class="ink-line" d="M-8 21h17m-15 7h13m-8-72v-12m-31 19-10-10m74 10 10-11m-82 38h-13m97 0h12"/>
    </g>
    ${text(694, 443, 'Working it out', 'voice muted')}
    ${lockedScroll(1196, 548, 1.11)}
    ${text(1196, 672, 'Method sealed away', 'voice')}
    ${scholarName('Tartaglia', 381, 749)}`;
}

export const duelStills = [
  still('55-thirty-problems', title, 'In Italy in 1535, Fior presents his stack of thirty problems to Tartaglia.',
    text(800, 215, 'Italy, 1535', 'statement gold-text') + floor(287, 1321, 718)
    + scholar('Tartaglia', 'think', 534, 419, 1.69)
    + scholar('Fior', 'offer', 1097, 419, 1.69, true)
    + problemStack() + scholarName('Tartaglia', 534, 777) + scholarName('Fior', 1097, 777), notes),
  still('55-secret-method', title, 'Tartaglia works late, sees how to proceed, rolls the parchment and locks it away.',
    desk(), notes),
  still('55-first-verification', title, 'A classroom equation demonstrates how an answer can be checked by substitution.',
    `${illustrative}
    <g data-duel-example data-coefficient="${first.coefficient}" data-root="${first.root}" data-rhs="${first.result}">
      ${text(735, 388, problem(first), 'math')}
      ${text(735, 490, `Try x = ${first.root}`, 'statement blue-text')}
      ${text(735, 609, substitution, 'math')}
    </g>
    ${lockedScroll(1224, 508, .86)}
    ${text(1224, 620, 'Method stays sealed', 'voice')}`, notes),
  still('55-thirty-solved', title, 'Four illustrative answers show the sequence while the tally reaches thirty out of thirty.',
    `${illustrative}
     <g data-duel-tally="30/30">
       ${text(1195, 458, '30/30', 'claim blue-text')}
       ${text(1195, 516, 'Tartaglia’s reported tally', 'small muted')}
     </g>
     ${examples.map((ex, i) => {
       const y = 365 + 98 * i;
       return `<g data-duel-example data-coefficient="${ex.coefficient}" data-root="${ex.root}" data-rhs="${ex.result}">
          ${text(540, y, problem(ex), 'math')}${text(855, y, `→ ${ex.root}`, 'math blue-text')}
          ${i < examples.length - 1 ? `<path class="field-rule" d="M310 ${y + 29}H930"/>` : ''}
       </g>`;
     }).join('')}
     ${lockedScroll(1195, 672, .69)}`, notes),
  still('55-knowledge-withheld', title, 'Tartaglia demonstrates that he can solve the problems, and his method stays under lock.',
    `${floor(275, 1320, 660)}
    ${scholar('Tartaglia', 'proud', 539, 366, 1.65)}${scholar('Fior', 'defeated', 1066, 366, 1.65, true)}
    ${scholarName('Tartaglia', 539, 712)}${scholarName('Fior', 1066, 712)}
    ${lockedScroll(802, 559, .94)}
    ${text(800, 782, 'He demonstrated what he knew', 'handwritten')}
    ${text(800, 839, 'without revealing how he knew it.', 'handwritten')}`, notes),
] as const;
