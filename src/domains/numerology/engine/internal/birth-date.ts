const DATE_PATTERN = /^(\d{4})-(\d{2})-(\d{2})$/;

export type GregorianDate = {
  year: number;
  month: number;
  day: number;
  iso: string;
};

export type BirthDateResult =
  | { accepted: false; received: string | null }
  | { accepted: true; received: string; date: GregorianDate };

export function isLeapYear(year: number): boolean {
  return year % 4 === 0 && (year % 100 !== 0 || year % 400 === 0);
}

function daysInMonth(year: number, month: number): number {
  if (month === 2) {
    return isLeapYear(year) ? 29 : 28;
  }
  if (month === 4 || month === 6 || month === 9 || month === 11) {
    return 30;
  }
  if (month >= 1 && month <= 12) {
    return 31;
  }
  return 0;
}

function iso(year: number, month: number, day: number): string {
  return `${String(year).padStart(4, "0")}-${String(month).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
}

export function parseBirthDate(received: string | null): BirthDateResult {
  if (received === null) {
    return { accepted: false, received };
  }
  const match = DATE_PATTERN.exec(received);
  if (!match) {
    return { accepted: false, received };
  }

  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  if (year < 1 || year > 9999 || day < 1 || day > daysInMonth(year, month)) {
    return { accepted: false, received };
  }

  return {
    accepted: true,
    received,
    date: { year, month, day, iso: `${match[1]}-${match[2]}-${match[3]}` },
  };
}

export function anniversaryIso(birth: GregorianDate, age: number): string {
  const year = birth.year + age;
  if (birth.month === 2 && birth.day === 29 && !isLeapYear(year)) {
    return iso(year, 3, 1);
  }
  return iso(year, birth.month, birth.day);
}
