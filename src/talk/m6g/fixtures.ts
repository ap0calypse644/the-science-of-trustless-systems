export const givens = '530070000600195000098000060800060003400803001700020006060000280000419005000080079';
export const solution = '534678912672195348198342567859761423426853791713924856961537284287419635345286179';

export const digits = Array.from({ length: 9 }, (_, index) => index + 1);
export const cellIndices = Array.from({ length: 81 }, (_, index) => index);
export const clueIndices = cellIndices.filter((index) => givens[index] !== '0');
export function cellProduct(value: number): number {
  const product = digits.reduce((total, digit) => total * (value - digit), 1);
  return product === 0 ? 0 : product;
}

type Unit = 'row' | 'column' | 'box';
export type Challenge = { readonly kind: Unit; readonly index: number } | { readonly kind: 'clues' };

export const challenges: readonly Challenge[] = [
  ...(['row', 'column', 'box'] as const).flatMap((kind) => digits.map((index) => ({ kind, index }))),
  { kind: 'clues' },
];

export function challengeCells(challenge: Challenge): readonly number[] {
  if (challenge.kind === 'clues') return clueIndices;
  const index = challenge.index - 1;
  if (challenge.kind === 'row') return digits.map((digit) => 9 * index + digit - 1);
  if (challenge.kind === 'column') return digits.map((digit) => 9 * (digit - 1) + index);
  const origin = 27 * Math.floor(index / 3) + 3 * (index % 3);
  return digits.map((digit) => origin + 9 * Math.floor((digit - 1) / 3) + (digit - 1) % 3);
}

interface Round {
  readonly number: number;
  readonly permutation: readonly number[];
  readonly challenge: Challenge;
}

export const rounds: readonly Round[] = [
  { number: 1, permutation: [7, 4, 9, 1, 8, 2, 6, 3, 5], challenge: { kind: 'row', index: 1 } },
  { number: 2, permutation: [3, 6, 2, 8, 9, 4, 1, 5, 7], challenge: { kind: 'column', index: 5 } },
  { number: 3, permutation: [6, 9, 3, 5, 1, 7, 4, 8, 2], challenge: { kind: 'box', index: 7 } },
  { number: 4, permutation: [9, 7, 5, 1, 3, 8, 2, 6, 4], challenge: { kind: 'clues' } },
  { number: 5, permutation: [2, 1, 8, 7, 5, 6, 9, 4, 3], challenge: { kind: 'column', index: 3 } },
];

export function permutedDigit(round: Round, index: number): number {
  return round.permutation[Number(solution[index]) - 1];
}

export function openings(round: Round): ReadonlyMap<number, number> {
  return new Map(challengeCells(round.challenge).map((index) => [index, permutedDigit(round, index)]));
}

export const repetitionCounts = [1, 20, 100, 200, 500] as const;
export const falseAcceptance = (count: number): number => (27 / 28) ** count;
