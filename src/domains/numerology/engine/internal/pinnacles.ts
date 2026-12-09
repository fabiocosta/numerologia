import { parseBirthDate } from "./birth-date";
import { calculateLifePath } from "./life-path";
import { PINNACLE_MASTER_NUMBERS, reduceUntilPolicy, type Reduction } from "./reduction";

export type PinnaclesResult =
  | { state: "unavailable"; received: string | null; transitionDay: null; currentPinnacle: null }
  | {
      state: "calculated";
      received: string;
      normalizedDate: string;
      month: Reduction;
      day: Reduction;
      year: Reduction;
      first: Reduction;
      second: Reduction;
      third: Reduction;
      fourth: Reduction;
      lifePath: number;
      durationDigit: number;
      firstTransitionAge: number;
      secondTransitionAge: number;
      thirdTransitionAge: number;
      transitionDay: null;
      currentPinnacle: null;
    };

export function calculatePinnacles(received: string | null): PinnaclesResult {
  const parsed = parseBirthDate(received);
  if (!parsed.accepted) {
    return { state: "unavailable", received, transitionDay: null, currentPinnacle: null };
  }

  const lifePath = calculateLifePath(parsed.received);
  if (lifePath.state !== "calculated") {
    return { state: "unavailable", received, transitionDay: null, currentPinnacle: null };
  }

  const month = reduceUntilPolicy(parsed.date.month, PINNACLE_MASTER_NUMBERS);
  const day = reduceUntilPolicy(parsed.date.day, PINNACLE_MASTER_NUMBERS);
  const year = reduceUntilPolicy(parsed.date.year, PINNACLE_MASTER_NUMBERS);
  const first = reduceUntilPolicy(month.result + day.result, PINNACLE_MASTER_NUMBERS);
  const second = reduceUntilPolicy(day.result + year.result, PINNACLE_MASTER_NUMBERS);
  const durationDigit = lifePath.final.unappliedRoot ?? lifePath.final.result;

  return {
    state: "calculated",
    received: parsed.received,
    normalizedDate: parsed.date.iso,
    month,
    day,
    year,
    first,
    second,
    third: reduceUntilPolicy(first.result + second.result, PINNACLE_MASTER_NUMBERS),
    fourth: reduceUntilPolicy(month.result + year.result, PINNACLE_MASTER_NUMBERS),
    lifePath: lifePath.final.result,
    durationDigit,
    firstTransitionAge: 36 - durationDigit,
    secondTransitionAge: 36 - durationDigit + 9,
    thirdTransitionAge: 36 - durationDigit + 18,
    transitionDay: null,
    currentPinnacle: null,
  };
}
