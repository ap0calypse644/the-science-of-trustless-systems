import { alphabet } from '../m6a/caesar';

export { alphabet };
export const substitution = 'QWERTYUIOPASDFGHJKLZXCVBNM';

export const plaintext = [
  'THE SECRET MESSAGE IS HIDDEN IN THE LETTER.',
  'MEET ME AT THE EAST GATE AFTER THE SUN SETS.',
  'TAKE THE LETTER TO THE GUARD AT THE GATE.',
  'TELL THE GUARD TO KEEP THE LETTER SAFE.',
  'THEN RETURN TO THE CASTLE BEFORE THE NEXT SUNRISE.',
] as const;

export const ciphertext = [
  'ZIT LTEKTZ DTLLQUT OL IORRTF OF ZIT STZZTK.',
  'DTTZ DT QZ ZIT TQLZ UQZT QYZTK ZIT LXF LTZL.',
  'ZQAT ZIT STZZTK ZG ZIT UXQKR QZ ZIT UQZT.',
  'ZTSS ZIT UXQKR ZG ATTH ZIT STZZTK LQYT.',
  'ZITF KTZXKF ZG ZIT EQLZST WTYGKT ZIT FTBZ LXFKOLT.',
] as const;

export const cipherCounts = [
  ['T', 42], ['Z', 35], ['I', 13], ['L', 12], ['Q', 12], ['K', 11],
  ['F', 7], ['S', 6], ['U', 5], ['X', 5], ['O', 4], ['R', 4], ['G', 4],
  ['D', 3], ['Y', 3], ['E', 2], ['A', 2], ['H', 1], ['W', 1], ['B', 1],
  ['C', 0], ['J', 0], ['M', 0], ['N', 0], ['P', 0], ['V', 0],
] as const;

export const renamedCounts = [
  ['E', 42], ['T', 35], ['H', 13], ['S', 12], ['A', 12], ['R', 11],
] as const;

export const keypresses = [
  ['AAB', 'B'], ['AAC', 'D'], ['AAD', 'Z'], ['AAE', 'G'], ['AAF', 'O'],
] as const;

export const settings = [
  ['Rotors · left to right', 'I  II  III'],
  ['Reflector', 'B'],
  ['Starting windows', 'AAA'],
  ['Ring settings', 'AAA'],
  ['Plugboard', 'No cables'],
] as const;

export const fixedLetter = 'TTTTT';
export const toyRotorLetters = 'TXKRB';
export const sampleInput = 'AAAAA';
export const sampleOutput = 'BDZGO';
