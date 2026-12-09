import { isAutomaticConsonant, sumLetters, type LetterContribution } from "./letter-table";
import { prepareName, type YConfirmations } from "./name-normalization";
import {
  calculatedNameIndicator,
  type NameIndicatorResult,
  type YOccurrenceTrace,
} from "./reduction";

function consonantUses(contributions: readonly LetterContribution[]): YOccurrenceTrace[] {
  return contributions
    .filter((contribution) => contribution.letter === "Y")
    .map((contribution) => ({
      index: contribution.index,
      value: contribution.value,
      role: "consonant",
      indicator: "personality",
      runningSum: contribution.runningSum,
    }));
}

export function calculatePersonality(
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

  const consonants = sumLetters(prepared.normalized, (letter, index) => {
    if (letter === "Y") {
      return prepared.confirmations[index] === "consonant";
    }
    return isAutomaticConsonant(letter);
  });
  if (consonants.count === 0) {
    return {
      state: "empty",
      originalName,
      normalizedName: prepared.normalized,
      contributions: [],
      yOccurrences: [],
    };
  }
  const calculated = calculatedNameIndicator(originalName, prepared.normalized, consonants.sum);
  if (calculated.state !== "calculated") {
    return calculated;
  }
  return {
    ...calculated,
    contributions: consonants.contributions,
    yOccurrences: consonantUses(consonants.contributions),
  };
}
