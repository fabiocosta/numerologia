import { prepareName, type YConfirmations } from "./name-normalization";
import { sumLetters } from "./letter-table";
import { calculatedNameIndicator, type NameIndicatorResult } from "./reduction";

export function calculateExpression(
  originalName: string,
  confirmations: YConfirmations = {},
): NameIndicatorResult {
  const prepared = prepareName(originalName, confirmations);
  if (!prepared.accepted) {
    return { state: "rejected", originalName };
  }

  const letters = sumLetters(prepared.normalized, () => true);
  return calculatedNameIndicator(originalName, prepared.normalized, letters.sum);
}
