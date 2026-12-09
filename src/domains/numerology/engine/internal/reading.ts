import { parseBirthDate, type BirthDateResult } from "./birth-date";
import { calculateChallenges, type ChallengesResult } from "./challenges";
import { calculateExpression } from "./expression";
import { calculateLifeCycles, type LifeCyclesResult } from "./life-cycles";
import { calculateLifePath, type LifePathResult } from "./life-path";
import { type YConfirmations } from "./name-normalization";
import { calculatePersonality } from "./personality";
import { calculatePinnacles, type PinnaclesResult } from "./pinnacles";
import { type NameIndicatorResult } from "./reduction";
import { calculateSoul } from "./soul";

export type InternalReading = {
  expression: NameIndicatorResult;
  soul: NameIndicatorResult;
  personality: NameIndicatorResult;
  birthDate: BirthDateResult;
  lifePath: LifePathResult;
  lifeCycles: LifeCyclesResult;
  pinnacles: PinnaclesResult;
  challenges: ChallengesResult;
  editorialInterpretation: null;
};

export function composeInternalReading(input: {
  originalName: string;
  birthDate: string | null;
  yConfirmations?: YConfirmations;
}): InternalReading {
  const confirmations = input.yConfirmations ?? {};
  return {
    expression: calculateExpression(input.originalName, confirmations),
    soul: calculateSoul(input.originalName, confirmations),
    personality: calculatePersonality(input.originalName, confirmations),
    birthDate: parseBirthDate(input.birthDate),
    lifePath: calculateLifePath(input.birthDate),
    lifeCycles: calculateLifeCycles(input.birthDate),
    pinnacles: calculatePinnacles(input.birthDate),
    challenges: calculateChallenges(input.birthDate),
    editorialInterpretation: null,
  };
}
