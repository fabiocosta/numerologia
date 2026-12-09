import { parseBirthDate } from "./birth-date";
import { LIFE_PATH_MASTER_NUMBERS, reduceUntilPolicy, type Reduction } from "./reduction";

export type LifePathResult =
  | { state: "unavailable"; received: string | null }
  | {
      state: "calculated";
      received: string;
      normalizedDate: string;
      day: Reduction;
      month: Reduction;
      year: Reduction;
      intermediateSum: number;
      final: Reduction;
    };

export function calculateLifePath(received: string | null): LifePathResult {
  const parsed = parseBirthDate(received);
  if (!parsed.accepted) {
    return { state: "unavailable", received };
  }

  const day = reduceUntilPolicy(parsed.date.day, LIFE_PATH_MASTER_NUMBERS);
  const month = reduceUntilPolicy(parsed.date.month, LIFE_PATH_MASTER_NUMBERS);
  const year = reduceUntilPolicy(parsed.date.year, LIFE_PATH_MASTER_NUMBERS);
  const intermediateSum = day.result + month.result + year.result;

  return {
    state: "calculated",
    received: parsed.received,
    normalizedDate: parsed.date.iso,
    day,
    month,
    year,
    intermediateSum,
    final: reduceUntilPolicy(intermediateSum, LIFE_PATH_MASTER_NUMBERS),
  };
}
