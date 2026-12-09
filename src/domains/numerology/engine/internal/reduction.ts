export const NAME_MASTER_NUMBERS = [11, 22, 33] as const;
export const LIFE_PATH_MASTER_NUMBERS = [11, 22, 33] as const;
export const LIFE_CYCLE_MASTER_NUMBERS = [11, 22] as const;
export const PINNACLE_MASTER_NUMBERS = [11, 22, 33] as const;
export const CHALLENGE_COMPONENT_MASTER_NUMBERS = [] as const;

export type PreservedMaster = 11 | 22 | 33;

export type Reduction = {
  original: number;
  steps: readonly number[];
  result: number;
  master: PreservedMaster | null;
  unappliedRoot: number | null;
};

export type NameIndicatorState = "calculated" | "empty" | "incomplete" | "rejected";

export type YOccurrenceTrace = {
  index: number;
  value: number;
  role: "vowel" | "consonant";
  indicator: "soul" | "personality";
  runningSum: number;
};

export type NameIndicatorResult =
  | { state: "rejected"; originalName: string }
  | { state: "incomplete"; originalName: string; normalizedName: string }
  | {
      state: "empty";
      originalName: string;
      normalizedName: string;
      contributions?: readonly { index: number; letter: string; value: number; runningSum: number }[];
      yOccurrences?: readonly YOccurrenceTrace[];
    }
  | {
      state: "calculated";
      originalName: string;
      normalizedName: string;
      originalSum: number;
      steps: readonly number[];
      result: number;
      master: PreservedMaster | null;
      unappliedRoot: number | null;
      contributions?: readonly { index: number; letter: string; value: number; runningSum: number }[];
      yOccurrences?: readonly YOccurrenceTrace[];
    };

function digitSum(value: number): number {
  let sum = 0;
  let rest = value;
  while (rest > 0) {
    sum += rest % 10;
    rest = Math.floor(rest / 10);
  }
  return sum;
}

function unappliedRoot(master: PreservedMaster): number {
  if (master === 11) {
    return 2;
  }
  if (master === 22) {
    return 4;
  }
  return 6;
}

export function reduceUntilPolicy(value: number, masters: readonly number[]): Reduction {
  const steps: number[] = [];
  let current = value;
  while (current > 9 && !masters.includes(current)) {
    current = digitSum(current);
    steps.push(current);
  }

  const master = masters.includes(current) ? (current as PreservedMaster) : null;
  return {
    original: value,
    steps,
    result: current,
    master,
    unappliedRoot: master === null ? null : unappliedRoot(master),
  };
}

export function calculatedNameIndicator(
  originalName: string,
  normalizedName: string,
  originalSum: number,
): NameIndicatorResult {
  const reduced = reduceUntilPolicy(originalSum, NAME_MASTER_NUMBERS);
  return {
    state: "calculated",
    originalName,
    normalizedName,
    originalSum,
    steps: reduced.steps,
    result: reduced.result,
    master: reduced.master,
    unappliedRoot: reduced.unappliedRoot,
  };
}
