import { character } from '../../illustration/character';
import { still, text } from './art';
import { average, localSums, participants, salaries, shares, total, type Participant } from './salaries';

const title = 'Splitting a Secret';
const notes = `Disclose aloud that the positive-number shares are authored classroom examples. Alice, Bob and Charlie each split their salary into three shares. Each keeps the share addressed to them and sends the other two privately. Ask the audience to predict which three cards each person sees. The audience can see all nine amounts to follow the arithmetic. Each participant sees their own original salary and outgoing shares, their incoming shares, and the published local sums. People announce only their local sums, and all nine contributions are counted once.

This is a toy illustration of the goal of secure multiparty computation. Name that goal aloud. Positive shares leak bounds. For example, receiving a positive share of 3100 from Bob tells Alice his salary is greater than 3100 in this example. Real protocols require appropriately randomized shares and private channels, with guarantees tied to who may collude or behave dishonestly. The output itself can leak information. This exercise does not provide a full secure protocol.

Regroup by origin to explain why the total stays the same. Changing the order and grouping of the same nine addends leaves the sum unchanged. Source for private channels and adversary assumptions: Ben-Or, Goldwasser and Wigderson, STOC 1988. https://doi.org/10.1145/62212.62213`;

export const caveat = text(800, 858, 'Toy positive-number splitting illustrates the idea. It gives no privacy guarantee.', 'toy-caveat');
export const inboxes = [358, 800, 1242] as const;
export const matrixColumns = [662, 985, 1308] as const;

export function card(x: number, y: number, origin: Participant, recipient: Participant): string {
  return `<g data-share-origin="${origin}" data-share-recipient="${recipient}" data-share-amount="${shares[origin][recipient]}"
      class="origin-${origin.toLowerCase()}" transform="translate(${x} ${y})">
    <path class="share-card" d="M-96-34 Q1-38 96-34 L96 34 Q2 36-96 34Z"/>
    <path class="share-tab" d="M-96-34 H-55V34H-96Z"/>
    ${text(-75, 11, origin[0], 'share-initial')}
    ${text(18, 13, String(shares[origin][recipient]), 'card-number')}
  </g>`;
}

function matrix(first: boolean): string {
  return `${matrixColumns.map((x, i) => text(x, 244, participants[i], 'column-name')).join('')}
    ${text(301, 244, 'From', 'detail-label')}
    <path class="matrix-rule" d="M113 272H1439"/>
    ${(first ? participants.slice(0, 1) : participants).map((origin, i) => {
      const y = first ? 464 : 358 + 154 * i;
      return `<g data-salary-row="${origin}">
        ${first ? character('alice', { x: 175, y: 409, pose: 'point', scale: 1.07 }) : ''}
        ${text(first ? 353 : 301, y - 17, origin, 'column-name')}
        ${text(first ? 353 : 301, y + 39, String(salaries[origin]), 'number')}
        <path class="flow-arrow" d="M460 ${y}h69m-14-10 14 10-14 10"/>
        ${participants.map((recipient, n) => card(matrixColumns[n], y, origin, recipient)).join('')}
      </g>`;
    }).join('')}
    ${first ? text(877, 633, '1250 + 2400 + 350 = 4000', 'equation') : ''}
    ${caveat}`;
}

function inbox(showSum: boolean): string {
  return `${participants.map((recipient, i) => {
    const x = inboxes[i];
    return `<g data-inbox="${recipient}">
      ${text(x, 257, recipient, 'column-name')}
      <path class="inbox-outline" d="M${x - 185} 294 v321 q0 21 21 21 h328 q21 0 21-21 V294"/>
      ${participants.map((origin, j) => {
        const y = 342 + 112 * j;
        const own = origin === recipient;
        return `<g ${own ? 'data-kept' : 'data-transfer'}="${origin}-${recipient}">
          ${text(x - 108, y - 7, own ? 'Keeps own' : 'From ' + origin, 'route-label')}
          ${own ? `<path class="keep-mark" d="M${x - 121} ${y + 23} l9 9 18-20"/>`
            : `<path class="private-line" d="M${x - 157} ${y + 20}h105m-12-9 12 9-12 9"/>`}
          ${card(x + 69, y + 8, origin, recipient)}
        </g>`;
      }).join('')}
      ${showSum ? `${text(x, 693, participants.map((origin) => shares[origin][recipient]).join(' + '), 'equation local-addends')}
        ${text(x, 755, '= ' + localSums[recipient], 'sum-result')}` : ''}
    </g>`;
  }).join('')}
    ${showSum ? '' : text(800, 732, 'Six private sends · Each person keeps one card', 'story')}
    ${caveat}`;
}

function announcement(): string {
  return `${participants.map((name, i) => `<g data-public-sum="${name}">
      ${text(inboxes[i], 300, name, 'column-name')}
      <path class="sum-slip origin-${name.toLowerCase()}" d="M${inboxes[i] - 125} 334h250v90h-250Z"/>
      ${text(inboxes[i], 398, String(localSums[name]), 'sum-result')}
    </g>`).join('')}
    <path class="flow-arrow" d="M800 450v68m-12-16 12 16 12-16"/>
    ${text(800, 590, '4950 + 5200 + 1850 = ' + total, 'equation public-equation')}
    <g data-mean="${average}">
      <path class="mean-backdrop" d="M441 638Q795 626 1159 638l-4 115Q803 763 445 751Z"/>
      ${text(800, 710, 'Average = 12000 ÷ 3 = ' + average, 'sum-result')}
    </g>
    ${caveat}`;
}

function regroup(): string {
  return `${participants.map((origin, i) => `<g data-regrouped-origin="${origin}">
      ${text(inboxes[i], 247, origin, 'column-name')}
      ${participants.map((recipient, j) => card(inboxes[i], 322 + 89 * j, origin, recipient)).join('')}
      <path class="matrix-rule" d="M${inboxes[i] - 129} 562h258"/>
      ${text(inboxes[i], 621, String(salaries[origin]), 'sum-result')}
    </g>`).join('')}
    ${text(800, 709, '4000 + 5000 + 3000 = 12000', 'equation')}
    ${text(800, 782, 'Same numbers. Different grouping.', 'board-caption')}
    ${caveat}`;
}

export const splittingStills = [
  still('46-alice-splits', title, 'Alice splits 4000 into cards for Alice, Bob and Charlie in that order: 1250, 2400, 350.', matrix(true), notes),
  still('46-all-three-split', title, 'Bob and Charlie split their salaries too. Rows identify the origin of each card and columns identify recipients.', matrix(false), notes),
  still('46-private-exchange', title, 'Six cards move through private channels. Each participant keeps one share and receives one from each of the other two.', inbox(false), notes),
  still('46-local-sums', title, 'Alice’s local sum is 4950, Bob’s is 5200, and Charlie’s is 1850.', inbox(true), notes),
  still('46-announce-sums', title, 'Only local sums are announced. Their total is 12000 and the average is 4000.', announcement(), notes),
  still('46-same-numbers', title, 'Regroup the same nine share cards by origin. The original salary groups add to the same total.', regroup(), notes),
] as const;
