export const participants = ['Alice', 'Bob', 'Charlie'] as const;
export type Participant = typeof participants[number];

export const salaries = {
  Alice: 4000, Bob: 5000, Charlie: 3000,
} as const satisfies Record<Participant, number>;

export const shares = {
  Alice: { Alice: 1250, Bob: 2400, Charlie: 350 },
  Bob: { Alice: 3100, Bob: 1100, Charlie: 800 },
  Charlie: { Alice: 600, Bob: 1700, Charlie: 700 },
} as const satisfies Record<Participant, Record<Participant, number>>;

export const localSums = {
  Alice: 4950, Bob: 5200, Charlie: 1850,
} as const satisfies Record<Participant, number>;

export const total = 12000;
export const average = 4000;
