import { character } from '../../illustration/character';
import { envelope } from '../../illustration/props';
import { cafeRoom, cafeTable, speech } from '../m5c/art';
import { still, text } from './art';
import { average, participants, salaries } from './salaries';

const title = 'How Much Do You Earn?';
const notes = `Disclose aloud that the salaries, the café story and the average are authored in neutral units. The audience sees all three thought bubbles. Alice, Bob and Charlie only see their own numbers. The trusted accountant receives all three inputs privately and announces only the average.

Ask what the accountant has learned, then ask who else could derive a salary from the average. Someone who already knows the other two salaries can calculate the third. Even a correct aggregate can reveal information. Leave Alice’s question open.`;

const seats = [313, 800, 1287] as const;

function thought(x: number, name: typeof participants[number]): string {
  return `<g data-thought="${name}" transform="translate(${x} 324)">
    <path class="thought-paper" d="M-100 24Q-128 18-121-5 Q-123-32-95-39 Q-66-57-35-48
      Q-1-63 26-50 Q71-61 94-35 Q124-33 124-7 Q131 22 98 33 Q51 47 13 37 Q-26 46-53 37 Q-91 43-100 24Z"/>
    <circle class="thought-paper" cx="-18" cy="54" r="8"/><circle class="thought-paper" cx="-23" cy="73" r="5"/>
    ${text(0, 10, String(salaries[name]), 'number')}
  </g>`;
}

function cafe(): string {
  return `<g opacity=".56">${cafeRoom}</g>
    ${speech(800, 207, 442, 'What’s our average salary?')}
    <g class="cafe-guests">${participants.map((name, i) => character(name === 'Alice' ? 'alice' : name === 'Bob' ? 'bob' : 'charlie', {
      x: seats[i], y: 456, scale: 1.16, pose: name === 'Bob' ? 'point' : 'hold',
      facing: name === 'Charlie' ? 'left' : 'right',
    })).join('')}</g>
    ${cafeTable}
    <path class="table-leg" d="M186 576l15 105m-22 0h45m1176-106-17 105m-23 0h45"/>
    ${participants.map((name, i) => thought(seats[i], name) + text(seats[i], 730, name, 'name')).join('')}
    <g data-refuses="Alice" transform="translate(319 800)">
      <path class="head" d="M-214-8Q-215-31-191-31h166l19-22 7 22h186q24 0 25 26v11q0 24-23 24h-381q-23 0-22-25Z"/>
      ${text(0, 12, 'I’d rather keep mine private.', 'story')}
    </g>
    <g data-refuses="Charlie" transform="translate(1287 800)">
      <path class="head" d="M-126-8Q-126-31-105-31h84l16-22 6 22h102q23 0 23 24V4q0 24-23 26H-104q-22 0-22-23Z"/>
      ${text(0, 12, 'Same here.', 'story')}
    </g>`;
}

function accountant(): string {
  const routes = [
    'M402 303C424 397 559 463 690 500m-10-12 10 12-16 2',
    'M889 303C920 421 843 475 767 500m10-12-10 12 16 2',
    'M1376 303C1453 424 1380 447 854 500m12-11-12 11 16 5',
  ];
  return `${participants.map((name, i) => {
    const x = seats[i];
    return `<g data-private-sender="${name}">
      ${character(name === 'Alice' ? 'alice' : name === 'Bob' ? 'bob' : 'charlie',
        { x, y: 243, scale: .73, pose: 'point' })}
      ${text(x, 403, name, 'name')}
      ${envelope(x + 82, 274, .38, -7)}
      <path class="private-line" d="${routes[i]}"/>
    </g>`;
  }).join('')}
    ${text(586, 375, 'Private handoffs', 'detail-label')}
    <g data-accountant>
      ${character('generic', { x: 510, y: 549, scale: .72, pose: 'hold' })}
      ${text(477, 713, 'Trusted accountant', 'accountant-label')}
      <path class="worksheet" d="M627 518L949 515 953 685 631 691Z"/>
      ${participants.map((name, i) =>
        `<g data-private-input="${name}">${text(724, 561 + 49 * i, name, 'detail-label')}${text(875, 561 + 49 * i, String(salaries[name]), 'number small-number')}</g>`).join('')}
      <path class="table-edge" d="M604 694h367v14H604Z"/>
    </g>
    <g data-average="${average}">
      <path class="head" d="M1032 519h283q27 0 27 26v18q0 24-27 24h-283q-25 0-25-24l-32-10 32-9q2-25 25-25Z"/>
      ${text(1174, 565, 'The average is 4000.', 'story')}
      ${text(1198, 658, 'The accountant saw every salary.', 'story')}
    </g>
    <g data-final-question="Alice">
      <path class="head" d="M208 780Q208 752 238 752h44l21-27 8 27h1047q32 0 32 28v43q0 27-31 27H240q-32 0-32-28Z"/>
      ${text(342, 793, 'Alice', 'name')}
      ${text(866, 790, 'Can we calculate the average without anyone knowing', 'question-line')}
      ${text(866, 829, 'our individual salaries?', 'question-line')}
    </g>`;
}

export const salaryStills = [
  still('45-cafe-salaries', title, 'Bob proposes finding their average salary. Alice and Charlie keep their salaries private. The three thought bubbles are visible only to the audience.', cafe(), notes),
  still('45-trusted-accountant', title, 'The accountant privately receives all three salaries and announces 4000. The group sees that the accountant now knows every salary, and Alice asks if they can calculate the average without revealing the individual amounts.', accountant(), notes),
] as const;
