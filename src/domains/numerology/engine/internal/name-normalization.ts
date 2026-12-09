const HYPHENS = new Set(["-", "\u2010", "\u2011", "\u2013", "\u2014"]);
const APOSTROPHES = new Set(["'", "\u2019", "\u2018", "\u02BC"]);

export type YRole = "vowel" | "consonant";

export type YConfirmations = Readonly<Record<number, YRole>>;

export type NormalizedName =
  | { accepted: false; original: string }
  | {
      accepted: true;
      original: string;
      normalized: string;
      yIndexes: readonly number[];
    };

export type PreparedName =
  | { accepted: false; original: string }
  | {
      accepted: true;
      original: string;
      normalized: string;
      yIndexes: readonly number[];
      confirmations: YConfirmations;
      yComplete: boolean;
    };

function isSeparator(character: string): boolean {
  return /^\p{Zs}$/u.test(character) || HYPHENS.has(character) || APOSTROPHES.has(character);
}

function isAsciiLetter(character: string): boolean {
  return character.length === 1 && character >= "A" && character <= "Z";
}

export function normalizeName(original: string): NormalizedName {
  const decomposed = original.normalize("NFD");
  let stripped = "";
  for (const character of decomposed) {
    if (/^\p{Mn}$/u.test(character)) {
      continue;
    }
    stripped += character;
  }

  const words: string[] = [];
  let current = "";
  for (const character of stripped) {
    if (isSeparator(character)) {
      if (current.length > 0) {
        words.push(current);
        current = "";
      }
      continue;
    }

    const upper = character.toUpperCase();
    if (!isAsciiLetter(upper)) {
      return { accepted: false, original };
    }
    current += upper;
  }
  if (current.length > 0) {
    words.push(current);
  }
  if (words.length === 0) {
    return { accepted: false, original };
  }

  const normalized = words.join(" ");
  const yIndexes: number[] = [];
  for (let index = 0; index < normalized.length; index += 1) {
    if (normalized[index] === "Y") {
      yIndexes.push(index);
    }
  }

  return { accepted: true, original, normalized, yIndexes };
}

function confirmationsAreConsistent(
  yIndexes: readonly number[],
  confirmations: YConfirmations,
): boolean {
  return Object.entries(confirmations).every(([key, role]) => {
    if (role !== "vowel" && role !== "consonant") {
      return false;
    }
    const index = Number(key);
    return Number.isInteger(index) && yIndexes.includes(index);
  });
}

export function prepareName(
  original: string,
  confirmations: YConfirmations = {},
): PreparedName {
  const normalized = normalizeName(original);
  if (!normalized.accepted) {
    return { accepted: false, original };
  }
  if (!confirmationsAreConsistent(normalized.yIndexes, confirmations)) {
    return { accepted: false, original };
  }

  const yComplete = normalized.yIndexes.every(
    (index) => confirmations[index] === "vowel" || confirmations[index] === "consonant",
  );

  return {
    accepted: true,
    original,
    normalized: normalized.normalized,
    yIndexes: normalized.yIndexes,
    confirmations,
    yComplete,
  };
}
