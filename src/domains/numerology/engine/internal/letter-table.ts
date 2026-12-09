export const LETTER_VALUES: Readonly<Record<string, number>> = {
  A: 1,
  J: 1,
  S: 1,
  B: 2,
  K: 2,
  T: 2,
  C: 3,
  L: 3,
  U: 3,
  D: 4,
  M: 4,
  V: 4,
  E: 5,
  N: 5,
  W: 5,
  F: 6,
  O: 6,
  X: 6,
  G: 7,
  P: 7,
  Y: 7,
  H: 8,
  Q: 8,
  Z: 8,
  I: 9,
  R: 9,
};

const AUTOMATIC_VOWELS = new Set(["A", "E", "I", "O", "U"]);

export function letterValue(letter: string): number {
  const value = LETTER_VALUES[letter];
  if (value === undefined) {
    throw new Error(`Letter ${letter} is outside the Pythagorean table.`);
  }
  return value;
}

export function isAutomaticVowel(letter: string): boolean {
  return AUTOMATIC_VOWELS.has(letter);
}

export function isAutomaticConsonant(letter: string): boolean {
  return letter !== "Y" && LETTER_VALUES[letter] !== undefined && !AUTOMATIC_VOWELS.has(letter);
}

export type LetterContribution = {
  index: number;
  letter: string;
  value: number;
  runningSum: number;
};

export function sumLetters(
  normalized: string,
  include: (letter: string, index: number) => boolean,
): { sum: number; count: number; contributions: LetterContribution[] } {
  const contributions: LetterContribution[] = [];
  let sum = 0;
  for (let index = 0; index < normalized.length; index += 1) {
    const letter = normalized[index] ?? "";
    if (letter === " " || !include(letter, index)) {
      continue;
    }
    const value = letterValue(letter);
    sum += value;
    contributions.push({ index, letter, value, runningSum: sum });
  }
  return { sum, count: contributions.length, contributions };
}
