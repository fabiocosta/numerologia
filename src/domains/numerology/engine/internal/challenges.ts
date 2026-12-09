import { parseBirthDate } from "./birth-date";
import { CHALLENGE_COMPONENT_MASTER_NUMBERS, reduceUntilPolicy, type Reduction } from "./reduction";

export type ChallengesResult =
  | { state: "unavailable"; received: string | null; currentChallenge: null }
  | {
      state: "calculated";
      received: string;
      normalizedDate: string;
      month: Reduction;
      day: Reduction;
      year: Reduction;
      first: number;
      second: number;
      principal: number;
      fourth: number;
      principalIsThird: true;
      zeroIsResult: true;
      currentChallenge: null;
    };

export function calculateChallenges(received: string | null): ChallengesResult {
  const parsed = parseBirthDate(received);
  if (!parsed.accepted) {
    return { state: "unavailable", received, currentChallenge: null };
  }

  const month = reduceUntilPolicy(parsed.date.month, CHALLENGE_COMPONENT_MASTER_NUMBERS);
  const day = reduceUntilPolicy(parsed.date.day, CHALLENGE_COMPONENT_MASTER_NUMBERS);
  const year = reduceUntilPolicy(parsed.date.year, CHALLENGE_COMPONENT_MASTER_NUMBERS);
  const first = Math.abs(month.result - day.result);
  const second = Math.abs(day.result - year.result);

  return {
    state: "calculated",
    received: parsed.received,
    normalizedDate: parsed.date.iso,
    month,
    day,
    year,
    first,
    second,
    principal: Math.abs(first - second),
    fourth: Math.abs(month.result - year.result),
    principalIsThird: true,
    zeroIsResult: true,
    currentChallenge: null,
  };
}
