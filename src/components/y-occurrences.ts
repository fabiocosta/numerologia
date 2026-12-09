/**
 * Locates the letters Y and y in the text the person typed.
 * It does not normalize the name, does not decide vowel or consonant,
 * and does not assign a numeric value.
 */
export type YOccurrence = {
  index: number;
  letter: string;
  context: string;
};

export function findYOccurrences(name: string): YOccurrence[] {
  const occurrences: YOccurrence[] = [];

  for (let index = 0; index < name.length; index += 1) {
    const letter = name[index];
    if (letter !== "Y" && letter !== "y") {
      continue;
    }

    const start = Math.max(0, index - 8);
    const end = Math.min(name.length, index + 9);
    occurrences.push({
      index,
      letter,
      context: name.slice(start, end),
    });
  }

  return occurrences;
}

function isProlepticLeapYear(year: number): boolean {
  return year % 4 === 0 && (year % 100 !== 0 || year % 400 === 0);
}

function daysInMonth(year: number, month: number): number {
  if (month === 2) {
    return isProlepticLeapYear(year) ? 29 : 28;
  }
  if (month === 4 || month === 6 || month === 9 || month === 11) {
    return 30;
  }
  if (month >= 1 && month <= 12) {
    return 31;
  }
  return 0;
}

export function isCalendarDate(value: string): boolean {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);
  if (!match) {
    return false;
  }

  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  if (year < 1 || year > 9999 || month < 1 || month > 12) {
    return false;
  }
  return day >= 1 && day <= daysInMonth(year, month);
}
