import { isAutomaticVowel, sumLetters, type LetterContribution } from "./letter-table";
import { prepareName, type YConfirmations } from "./name-normalization";
import {
  calculatedNameIndicator,
  type NameIndicatorResult,
  type YOccurrenceTrace,
} from "./reduction";

function vowelUses(contributions: readonly LetterContribution[]): YOccurrenceTrace[] {
  return contributions
    .filter((contribution) => contribution.letter === "Y")
    .map((contribution) => ({
      index: contribution.index,
      value: contribution.value,
      role: "vowel",
      indicator: "soul",
      runningSum: contribution.runningSum,
    }));
}

export function calculateSoul(
  originalName: string,
  confirmations: YConfirmations = {},
): NameIndicatorResult {
  const prepared = prepareName(originalName, confirmations);
  if (!prepared.accepted) {
    return { state: "rejected", originalName };
  }
  if (!prepared.yComplete) {
    return { state: "incomplete", originalName, normalizedName: prepared.normalized };
  }

  const vowels = sumLetters(prepared.normalized, (letter, index) => {
    if (letter === "Y") {
      return prepared.confirmations[index] === "vowel";
    }
    return isAutomaticVowel(letter);
  });
  if (vowels.count === 0) {
    return {
      state: "empty",
      originalName,
      normalizedName: prepared.normalized,
      contributions: [],
      yOccurrences: [],
    };
  }
  const calculated = calculatedNameIndicator(originalName, prepared.normalized, vowels.sum);
  if (calculated.state !== "calculated") {
    return calculated;
  }
  return {
    ...calculated,
    contributions: vowels.contributions,
    yOccurrences: vowelUses(vowels.contributions),
  };
}
