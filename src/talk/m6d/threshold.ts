import { character } from '../../illustration/character';
import { still, text } from './art';
import { participants, type Participant } from './salaries';

const title = 'Secret Sharing';
const notes = `Disclose aloud that this is a physical access-policy analogy. Each of the three padlocks on the chest is independently required. Ask what would happen if one key were unavailable. The third lock would still hold the lid shut.

Ask the audience to name all pairs that should be sufficient if the policy changes to any two of three. One participant alone is insufficient. This desired rule is the availability side of threshold secret sharing. The chest itself remains an all-three physical policy. The illustration does not construct a cryptographic scheme.

Transition aloud: how many pieces of information are enough to reconstruct something? Source for threshold secret sharing: Adi Shamir, How to Share a Secret, Communications of the ACM (1979). https://doi.org/10.1145/359168.359176`;

const teeth: Record<Participant, string> = {
  Alice: 'M17-7H92L100 0 91 8H82V21H69V8H61V15H51V8H17Z',
  Bob: 'M17-7H91L98 0 88 8H75V15H63V8H48V23H36V8H17Z',
  Charlie: 'M17-7H90L99 0 91 8H77V19H64V8H44V13H32V8H17Z',
};

function token(name: Participant): string {
  if (name === 'Alice') return '<circle class="token-cut" r="9"/>';
  if (name === 'Bob') return '<path class="token-cut" d="M0-11 10 8H-10Z"/>';
  return '<rect class="token-cut" x="-8" y="-8" width="16" height="16" rx="1"/>';
}

function key(name: Participant, x: number, y: number, angle: number, scale: number): string {
  return `<g data-key-owner="${name}" class="origin-${name.toLowerCase()}" transform="translate(${x} ${y}) rotate(${angle}) scale(${scale})">
    <path class="policy-metal" d="${teeth[name]}"/>
    <path class="policy-metal" d="M22 0Q21 25 0 25Q-25 25-25 0Q-25-25 0-25Q21-25 22 0Z"/>
    ${token(name)}
  </g>`;
}

function padlock(name: Participant, x: number): string {
  return `<g data-chest-lock="${name}" data-lock-state="closed"
      class="origin-${name.toLowerCase()}" transform="translate(${x} 43)">
    <path class="chest-strap" d="M-26-88h52v73h-52Z"/>
    <circle class="chest-pin" cy="-66" r="4"/>
    <path class="policy-shackle" d="M-25 5v-19a25 25 0 0 1 50 0V5"/>
    <path class="policy-metal" d="M-37 4Q0-3 37 4v52q-37 7-74 0Z"/>
    <g transform="translate(0 29)">${token(name)}</g>
  </g>`;
}

function chest(x: number, y: number, scale: number): string {
  return `<g data-chest="closed" transform="translate(${x} ${y}) scale(${scale})">
    <path class="chest-shadow" d="M-259 167Q0 148 280 166Q235 196-245 182Z"/>
    <path class="wood-dark" d="M209-29l42-24v191l-42 28Z"/>
    <path class="wood-top" d="M-222-29v-35Q-222-113-163-128H189q59 14 62 75l-42 24Z"/>
    <path class="wood-front" d="M-222-29H209V166Q-6 179-222 166Z"/>
    <path class="chest-rim" d="M-221-30H208M-220 139Q-5 148 207 138M-164-126l-24 23h372l20 31"/>
    <path class="wood-grain" d="M-207 112q59 12 125 0M-54 115q45 10 92 2M75 115h106M-151-83h90m105 0h133"/>
    ${participants.map((name, i) => padlock(name, [-140, 0, 140][i])).join('')}
  </g>`;
}

function lockedChest(): string {
  return `<path class="ground-mark" d="M94 713Q800 694 1509 713"/>
    ${character('charlie', { x: 792, y: 281, scale: .82, pose: 'point' })}
    ${chest(800, 533, 1.12)}
    ${character('alice', { x: 263, y: 476, scale: 1.12, pose: 'point' })}
    ${character('bob', { x: 1313, y: 473, scale: 1.12, pose: 'point', facing: 'left' })}
    ${key('Alice', 354, 503, -17, .79)}
    ${key('Bob', 1226, 504, 164, .79)}
    ${key('Charlie', 864, 304, 13, .76)}
    ${text(263, 742, 'Alice', 'name')}${text(1314, 742, 'Bob', 'name')}${text(791, 215, 'Charlie', 'name')}
    ${text(800, 807, 'All three locks have to open.', 'board-caption')}`;
}

function badge(name: Participant, x: number, y: number): string {
  return `<g class="origin-${name.toLowerCase()}" data-policy-token="${name}" transform="translate(${x} ${y})">
    <circle class="policy-metal" r="25"/>${token(name)}
  </g>`;
}

function policy(): string {
  const pairs = [[0, 1], [0, 2], [1, 2]] as const;
  return `${text(407, 267, 'All 3 required', 'board-caption')}
    ${text(1173, 267, 'Any 2 of 3', 'board-caption')}
    ${text(407, 325, 'The chest’s rule', 'story')}${text(1173, 325, 'The desired rule', 'story')}
    ${chest(407, 502, .88)}
    <path class="matrix-rule" d="M788 277v385"/>
    ${pairs.map(([a, b], i) => {
      const y = 408 + 97 * i;
      return `<g data-allowed-pair="${participants[a]}-${participants[b]}">
        ${badge(participants[a], 950, y)}${badge(participants[b], 1020, y)}
        ${text(1211, y + 11, participants[a] + ' + ' + participants[b], 'detail-label')}
        <path class="keep-mark" d="M1398 ${y}l10 10 20-22"/>
      </g>`;
    }).join('')}
    ${text(1186, 731, 'One person alone is insufficient.', 'story')}
    ${text(800, 825, 'Threshold secret sharing', 'board-caption')}`;
}

export const thresholdStills = [
  still('47-three-locks', title, 'Alice, Bob and Charlie have distinct keys for the three independently required locks on a closed chest.', lockedChest(), notes),
  still('47-any-two', title, 'The chest requires all three keys. The desired threshold allows any of the three pairs, with one person alone insufficient.', policy(), notes),
] as const;
