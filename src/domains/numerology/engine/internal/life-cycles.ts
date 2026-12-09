import { anniversaryIso, parseBirthDate } from "./birth-date";
import { calculateLifePath } from "./life-path";
import { LIFE_CYCLE_MASTER_NUMBERS, reduceUntilPolicy, type Reduction } from "./reduction";

const DURATION_BY_LIFE_PATH: Record<
  number,
  {
    row: 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9;
    firstTransitionAge: number;
    source:
      | "life-path-digit"
      | "life-path-11-uses-row-2"
      | "life-path-22-uses-row-4"
      | "life-path-33-uses-row-6-extrapolation";
  }
> = {
  1: { row: 1, firstTransitionAge: 26, source: "life-path-digit" },
  2: { row: 2, firstTransitionAge: 34, source: "life-path-digit" },
  3: { row: 3, firstTransitionAge: 33, source: "life-path-digit" },
  4: { row: 4, firstTransitionAge: 32, source: "life-path-digit" },
  5: { row: 5, firstTransitionAge: 31, source: "life-path-digit" },
  6: { row: 6, firstTransitionAge: 30, source: "life-path-digit" },
  7: { row: 7, firstTransitionAge: 29, source: "life-path-digit" },
  8: { row: 8, firstTransitionAge: 28, source: "life-path-digit" },
  9: { row: 9, firstTransitionAge: 27, source: "life-path-digit" },
  11: { row: 2, firstTransitionAge: 34, source: "life-path-11-uses-row-2" },
  22: { row: 4, firstTransitionAge: 32, source: "life-path-22-uses-row-4" },
  33: { row: 6, firstTransitionAge: 30, source: "life-path-33-uses-row-6-extrapolation" },
};

export type LifeCyclesResult =
  | { state: "unavailable"; received: string | null; currentCycle: null }
  | {
      state: "calculated";
      received: string;
      normalizedDate: string;
      month: Reduction;
      day: Reduction;
      year: Reduction;
      lifePath: number;
      duration: {
        row: 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9;
        source: string;
        firstTransitionAge: number;
        secondTransitionAge: number;
        secondCycleStarts: string;
        thirdCycleStarts: string;
      };
      currentCycle: null;
    };

export function calculateLifeCycles(received: string | null): LifeCyclesResult {
  const parsed = parseBirthDate(received);
  if (!parsed.accepted) {
    return { state: "unavailable", received, currentCycle: null };
  }

  const lifePath = calculateLifePath(parsed.received);
  if (lifePath.state !== "calculated") {
    return { state: "unavailable", received, currentCycle: null };
  }

  const duration = DURATION_BY_LIFE_PATH[lifePath.final.result];
  if (duration === undefined) {
    throw new Error(`Life path ${lifePath.final.result} has no approved cycle duration.`);
  }

  const firstTransitionAge = duration.firstTransitionAge;
  const secondTransitionAge = firstTransitionAge + 27;

  return {
    state: "calculated",
    received: parsed.received,
    normalizedDate: parsed.date.iso,
    month: reduceUntilPolicy(parsed.date.month, LIFE_CYCLE_MASTER_NUMBERS),
    day: reduceUntilPolicy(parsed.date.day, LIFE_CYCLE_MASTER_NUMBERS),
    year: reduceUntilPolicy(parsed.date.year, LIFE_CYCLE_MASTER_NUMBERS),
    lifePath: lifePath.final.result,
    duration: {
      row: duration.row,
      source: duration.source,
      firstTransitionAge,
      secondTransitionAge,
      secondCycleStarts: anniversaryIso(parsed.date, firstTransitionAge),
      thirdCycleStarts: anniversaryIso(parsed.date, secondTransitionAge),
    },
    currentCycle: null,
  };
}
