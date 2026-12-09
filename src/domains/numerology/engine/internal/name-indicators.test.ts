import assert from "node:assert/strict";
import { test } from "node:test";

import { calculateExpression } from "./expression.ts";
import { normalizeName, type YConfirmations, type YRole } from "./name-normalization.ts";
import { calculatePersonality } from "./personality.ts";
import type { NameIndicatorResult } from "./reduction.ts";
import { calculateSoul } from "./soul.ts";

function yAt(name: string, role: YRole): YConfirmations {
  const normalized = normalizeName(name);
  if (!normalized.accepted || normalized.yIndexes.length !== 1) {
    throw new Error(`Expected one Y in ${name}`);
  }
  return { [normalized.yIndexes[0] as number]: role };
}

function calculated(result: NameIndicatorResult): Extract<NameIndicatorResult, { state: "calculated" }> {
  if (result.state !== "calculated") {
    throw new Error(result.state);
  }
  return result;
}

test("TC-REF-NAME keeps the integral sum of Fabio Santos Costa", () => {
  const expression = calculated(calculateExpression("Fabio Santos Costa"));
  const soul = calculated(calculateSoul("Fabio Santos Costa"));
  const personality = calculated(calculatePersonality("Fabio Santos Costa"));

  assert.equal(expression.originalSum, 53);
  assert.deepEqual(expression.steps, [8]);
  assert.equal(expression.result, 8);
  assert.equal(expression.master, null);
  assert.equal(soul.originalSum, 30);
  assert.equal(soul.result, 3);
  assert.equal(personality.originalSum, 23);
  assert.equal(personality.result, 5);
  assert.equal(soul.originalSum + personality.originalSum, expression.originalSum);
  assert.notEqual(expression.result, 17);
});

test("TC-FOLD repeats the reference numbers and TC-DROP does not discard the base letter", () => {
  for (const name of ["Fábio Santos Costa", `F${"a"}\u0301bio Santos Costa`]) {
    assert.equal(calculated(calculateExpression(name)).originalSum, 53);
    assert.equal(calculated(calculateExpression(name)).result, 8);
    assert.equal(calculated(calculateSoul(name)).result, 3);
    assert.notEqual(calculated(calculateExpression(name)).originalSum, 52);
    assert.notEqual(calculated(calculateSoul(name)).result, 11);
  }
});

test("TC-SURNAME and TC-PARTICLE follow the full name that was supplied", () => {
  const surname = calculated(calculateExpression("Fabio Santos"));
  assert.equal(surname.originalSum, 40);
  assert.equal(surname.result, 4);
  assert.equal(calculated(calculateSoul("Fabio Santos")).result, 5);
  assert.equal(calculated(calculatePersonality("Fabio Santos")).result, 8);

  const particle = calculated(calculateExpression("Fabio de Santos Costa"));
  assert.equal(particle.originalSum, 62);
  assert.equal(particle.result, 8);
  assert.equal(calculated(calculateSoul("Fabio de Santos Costa")).result, 8);
  assert.equal(calculated(calculatePersonality("Fabio de Santos Costa")).result, 9);
});

test("TC-HYPHEN and TC-APOS ignore separators and keep integral masters", () => {
  assert.equal(calculated(calculateExpression("Ana-Maria")).originalSum, 31);
  assert.equal(calculated(calculateExpression("Ana-Maria")).result, 4);
  assert.equal(calculated(calculateSoul("Ana-Maria")).originalSum, 13);
  assert.equal(calculated(calculateSoul("Ana-Maria")).result, 4);
  assert.equal(calculated(calculatePersonality("Ana-Maria")).result, 9);

  const personality = calculated(calculatePersonality("O'Connor"));
  assert.equal(personality.originalSum, 22);
  assert.equal(personality.result, 22);
  assert.equal(personality.master, 22);
  assert.equal(personality.unappliedRoot, 4);
  assert.equal(calculated(calculateExpression("O'Connor")).result, 4);
  assert.equal(calculated(calculateSoul("O'Connor")).result, 9);
});

test("TC-Y-MARY, TC-Y-YOLANDA and TC-Y-LYNN require one confirmation per Y", () => {
  const maryVowel = yAt("Mary", "vowel");
  const maryConsonant = yAt("Mary", "consonant");
  assert.equal(calculated(calculateExpression("Mary")).originalSum, 21);
  assert.equal(calculated(calculateExpression("Mary")).result, 3);
  assert.equal(calculateSoul("Mary").state, "incomplete");
  assert.equal(calculatePersonality("Mary").state, "incomplete");
  assert.equal(calculated(calculateSoul("Mary", maryVowel)).result, 8);
  assert.equal(calculated(calculatePersonality("Mary", maryVowel)).originalSum, 13);
  assert.equal(calculated(calculatePersonality("Mary", maryVowel)).result, 4);
  assert.equal(calculated(calculateSoul("Mary", maryConsonant)).result, 1);
  assert.equal(calculated(calculatePersonality("Mary", maryConsonant)).originalSum, 20);
  assert.equal(calculated(calculatePersonality("Mary", maryConsonant)).result, 2);

  assert.equal(calculated(calculateExpression("Yolanda")).originalSum, 27);
  assert.equal(calculated(calculateExpression("Yolanda")).result, 9);
  assert.notEqual(calculated(calculateExpression("Yolanda")).result, 22);
  assert.equal(calculated(calculateSoul("Yolanda", yAt("Yolanda", "consonant"))).result, 8);
  const yolandaPersonality = calculated(
    calculatePersonality("Yolanda", yAt("Yolanda", "consonant")),
  );
  assert.deepEqual(yolandaPersonality.steps, [10, 1]);
  assert.equal(yolandaPersonality.result, 1);
  assert.equal(calculated(calculateSoul("Yolanda", yAt("Yolanda", "vowel"))).result, 6);
  assert.equal(calculated(calculatePersonality("Yolanda", yAt("Yolanda", "vowel"))).result, 3);

  assert.equal(calculateSoul("Lynn", yAt("Lynn", "consonant")).state, "empty");
  assert.equal(calculated(calculatePersonality("Lynn", yAt("Lynn", "consonant"))).result, 2);
  assert.equal(calculated(calculateExpression("Lynn", yAt("Lynn", "consonant"))).result, 2);
  assert.equal(calculated(calculateSoul("Lynn", yAt("Lynn", "vowel"))).result, 7);
  assert.equal(calculated(calculatePersonality("Lynn", yAt("Lynn", "vowel"))).result, 4);
});

test("two Y occurrences keep separate confirmed classes in the trails", () => {
  const normalized = normalizeName("Mary Lynn");
  assert.equal(normalized.accepted, true);
  if (!normalized.accepted) {
    return;
  }
  const [first, second] = normalized.yIndexes;
  assert.deepEqual([first, second], [3, 6]);

  const firstVowel = { [first as number]: "vowel" as const, [second as number]: "consonant" as const };
  const firstConsonant = {
    [first as number]: "consonant" as const,
    [second as number]: "vowel" as const,
  };

  const soulVowel = calculated(calculateSoul("Mary Lynn", firstVowel));
  const personalityConsonant = calculated(calculatePersonality("Mary Lynn", firstVowel));
  assert.deepEqual(
    soulVowel.yOccurrences?.map((occurrence) => [
      occurrence.index,
      occurrence.value,
      occurrence.role,
      occurrence.indicator,
      occurrence.runningSum,
    ]),
    [[3, 7, "vowel", "soul", 8]],
  );
  assert.deepEqual(
    personalityConsonant.yOccurrences?.map((occurrence) => [
      occurrence.index,
      occurrence.value,
      occurrence.role,
      occurrence.indicator,
      occurrence.runningSum,
    ]),
    [[6, 7, "consonant", "personality", 23]],
  );
  assert.deepEqual(
    soulVowel.contributions?.map((contribution) => contribution.index),
    [1, 3],
  );
  assert.equal(
    personalityConsonant.contributions?.some((contribution) => contribution.index === 3),
    false,
  );
  assert.equal(soulVowel.contributions?.some((contribution) => contribution.index === 6), false);

  const soulSwapped = calculated(calculateSoul("Mary Lynn", firstConsonant));
  const personalitySwapped = calculated(calculatePersonality("Mary Lynn", firstConsonant));
  assert.deepEqual(
    soulSwapped.yOccurrences?.map((occurrence) => [occurrence.index, occurrence.role, occurrence.indicator]),
    [[6, "vowel", "soul"]],
  );
  assert.deepEqual(
    personalitySwapped.yOccurrences?.map((occurrence) => [
      occurrence.index,
      occurrence.role,
      occurrence.indicator,
      occurrence.runningSum,
    ]),
    [[3, "consonant", "personality", 20]],
  );
  assert.equal(soulVowel.originalSum, soulSwapped.originalSum);
  assert.equal(personalityConsonant.originalSum, personalitySwapped.originalSum);

  const pending = calculateSoul("Mary Lynn");
  assert.equal(pending.state, "incomplete");
  assert.equal("yOccurrences" in pending, false);
  assert.equal(calculatePersonality("Mary Lynn").state, "incomplete");
});

test("two Y occurrences can receive different confirmed classes", () => {
  const normalized = normalizeName("Mary Lynn");
  assert.equal(normalized.accepted, true);
  if (!normalized.accepted) {
    return;
  }
  const [first, second] = normalized.yIndexes;
  const mixed: YConfirmations = { [first as number]: "vowel", [second as number]: "consonant" };
  assert.equal(calculateSoul("Mary Lynn").state, "incomplete");
  assert.equal(calculateSoul("Mary Lynn", { [first as number]: "vowel" }).state, "incomplete");
  const expression = calculated(calculateExpression("Mary Lynn"));
  const soul = calculated(calculateSoul("Mary Lynn", mixed));
  const personality = calculated(calculatePersonality("Mary Lynn", mixed));
  assert.equal(soul.originalSum + personality.originalSum, expression.originalSum);
});

test("TC-W, TC-WYNN and TC-EMPTY keep an empty side distinct from zero", () => {
  assert.equal(calculated(calculateExpression("W")).result, 5);
  assert.equal(calculateSoul("W").state, "empty");
  assert.equal(calculated(calculatePersonality("W")).result, 5);
  assert.equal(calculateSoul("W").state === "empty" && !("result" in calculateSoul("W")), true);

  assert.equal(calculated(calculateExpression("Wynn")).originalSum, 22);
  assert.equal(calculated(calculateExpression("Wynn")).result, 22);
  assert.equal(calculated(calculateSoul("Wynn", yAt("Wynn", "vowel"))).result, 7);
  assert.equal(calculated(calculatePersonality("Wynn", yAt("Wynn", "vowel"))).result, 6);
  assert.equal(calculateSoul("Wynn", yAt("Wynn", "consonant")).state, "empty");
  assert.equal(calculated(calculatePersonality("Wynn", yAt("Wynn", "consonant"))).result, 22);

  assert.equal(calculated(calculateExpression("B")).result, 2);
  assert.equal(calculateSoul("B").state, "empty");
  assert.equal(calculated(calculatePersonality("B")).result, 2);
  assert.equal(calculatePersonality("A").state, "empty");
  assert.equal(calculated(calculateSoul("A")).result, 1);
  assert.equal(calculated(calculateExpression("AEIOU")).result, 6);
  assert.equal(calculatePersonality("AEIOU").state, "empty");
  assert.equal(calculated(calculateSoul("Y", yAt("Y", "vowel"))).result, 7);
  assert.equal(calculatePersonality("Y", yAt("Y", "vowel")).state, "empty");
  assert.equal(calculateExpression("Y").state, "calculated");
  assert.equal(calculated(calculateExpression("Y")).result, 7);
  assert.equal(calculateSoul("Y").state, "incomplete");
  assert.equal(calculatePersonality("Y").state, "incomplete");
});

test("TC-HECTOR distinguishes the three master numbers on one name", () => {
  const expression = calculated(calculateExpression("Héctor"));
  const soul = calculated(calculateSoul("Héctor"));
  const personality = calculated(calculatePersonality("Héctor"));
  assert.equal(expression.result, 33);
  assert.equal(expression.unappliedRoot, 6);
  assert.equal(soul.result, 11);
  assert.equal(soul.unappliedRoot, 2);
  assert.equal(personality.result, 22);
  assert.equal(personality.unappliedRoot, 4);
  assert.equal(expression.normalizedName, "HECTOR");
});

test("documented name reductions keep 11, 22 and 33 only on the integral sum", () => {
  assert.equal(calculated(calculateExpression("Henrique")).result, 7);
  assert.equal(calculated(calculateSoul("Henrique")).result, 22);
  assert.equal(calculated(calculatePersonality("Henrique")).result, 3);

  assert.deepEqual(calculated(calculateExpression("Maria Jose")).steps, [10, 1]);
  assert.equal(calculated(calculateSoul("Maria Jose")).result, 22);
  assert.equal(calculated(calculatePersonality("Maria Jose")).result, 6);
  assert.equal(calculated(calculateSoul("María José")).result, 22);

  const ann = calculated(calculateExpression("Ann"));
  assert.equal(ann.originalSum, 11);
  assert.equal(ann.result, 11);
  assert.equal(ann.unappliedRoot, 2);
  assert.equal(calculated(calculateSoul("Ann")).result, 1);
  assert.equal(calculated(calculatePersonality("Ann")).originalSum, 10);
  assert.equal(calculated(calculatePersonality("Ann")).result, 1);

  assert.equal(calculated(calculateExpression("Ed Lopez")).result, 11);
  assert.equal(calculated(calculatePersonality("Ed Lopez")).result, 22);
  assert.notEqual(calculated(calculateExpression("Ed Lopez")).result, 2);
  assert.notEqual(calculated(calculatePersonality("Ed Lopez")).result, 4);

  assert.equal(calculated(calculateExpression("João")).originalSum, 14);
  assert.equal(calculated(calculateExpression("João")).result, 5);
  assert.equal(calculated(calculateSoul("João")).result, 4);
  assert.equal(calculated(calculatePersonality("João")).result, 1);

  const quevedoSoul = calculated(calculateSoul("Quevedo"));
  assert.deepEqual(quevedoSoul.steps, [10, 1]);
  assert.equal(quevedoSoul.result, 1);
  assert.equal(calculated(calculatePersonality("Quevedo")).originalSum, 16);
  assert.equal(calculated(calculatePersonality("Quevedo")).result, 7);
  assert.equal(calculated(calculateExpression("Quevedo")).result, 8);

  assert.equal(calculated(calculatePersonality("Filho")).originalSum, 17);
  assert.equal(calculated(calculatePersonality("Filho")).result, 8);
  assert.equal(calculated(calculateSoul("Filho")).result, 6);
  assert.equal(calculated(calculateExpression("Filho")).result, 5);

  assert.deepEqual(calculated(calculateExpression("Castillo")).steps, [10, 1]);
  assert.equal(calculated(calculateSoul("Castillo")).result, 7);
  assert.equal(calculated(calculatePersonality("Castillo")).result, 3);

  assert.equal(calculated(calculateExpression("Agüero")).result, 4);
  assert.equal(calculated(calculateSoul("Agüero")).result, 6);
  assert.equal(calculated(calculatePersonality("Agüero")).result, 7);

  assert.equal(calculated(calculateExpression("Conceição")).originalSum, 41);
  assert.equal(calculated(calculateExpression("Conceição")).result, 5);
  assert.equal(calculated(calculateSoul("Conceição")).result, 9);
  assert.equal(calculated(calculatePersonality("Conceição")).originalSum, 14);
  assert.equal(calculated(calculatePersonality("Conceição")).result, 5);
  assert.equal(calculated(calculateExpression("Muñoz")).originalSum, 26);
  assert.equal(calculated(calculateExpression("Muñoz")).result, 8);
});

test("TC-GARCIA-Y closes only after the single Y is confirmed", () => {
  const roles = yAt("García y López", "vowel");
  const consonant = yAt("García y López", "consonant");
  assert.equal(calculated(calculateExpression("García y López")).originalSum, 66);
  assert.deepEqual(calculated(calculateExpression("García y López")).steps, [12, 3]);
  assert.equal(calculateSoul("García y López").state, "incomplete");
  const vowelSoul = calculated(calculateSoul("García y López", roles));
  assert.equal(vowelSoul.originalSum, 29);
  assert.equal(vowelSoul.result, 11);
  assert.equal(vowelSoul.unappliedRoot, 2);
  assert.deepEqual(calculated(calculatePersonality("García y López", roles)).steps, [10, 1]);
  assert.equal(calculated(calculateSoul("García y López", consonant)).result, 22);
  assert.equal(calculated(calculatePersonality("García y López", consonant)).originalSum, 44);
  assert.equal(calculated(calculatePersonality("García y López", consonant)).result, 8);
});

test("TC-BRA, TC-BIIIO and TC-RHQZA place 11 and 33 on the documented side", () => {
  assert.equal(calculated(calculatePersonality("Bra")).result, 11);
  assert.equal(calculated(calculateExpression("Bra")).result, 3);
  assert.equal(calculated(calculateSoul("Biiio")).result, 33);
  assert.equal(calculated(calculateSoul("Biiio")).unappliedRoot, 6);
  assert.equal(calculated(calculatePersonality("Rhqza")).result, 33);
  assert.equal(calculated(calculateExpression("Rhqza")).result, 7);
});

test("TC-PARTITION holds for closed names and is not required while a Y is pending", () => {
  const closed = ["Fabio Santos Costa", "Héctor", "Ann", "Ed Lopez", "A", "B"];
  for (const name of closed) {
    const expression = calculated(calculateExpression(name));
    const soul = calculateSoul(name);
    const personality = calculatePersonality(name);
    const soulSum = soul.state === "calculated" ? soul.originalSum : 0;
    const personalitySum = personality.state === "calculated" ? personality.originalSum : 0;
    const present = Number(soul.state === "calculated") + Number(personality.state === "calculated");
    if (present === 2) {
      assert.equal(soulSum + personalitySum, expression.originalSum, name);
    } else {
      assert.equal(soulSum + personalitySum, expression.originalSum, name);
    }
  }
  assert.equal(calculateSoul("Mary").state, "incomplete");
  assert.equal("originalSum" in calculateSoul("Mary"), false);
});

test("TC-REFUSE rejects all three indicators together and preserves the original", () => {
  for (const name of ["ß", "ﬁ", "ø", "ł", "æ", "Ａ", "Ⅲ", "Fabio2 Santos Costa", "Jr.", " ", "-"]) {
    for (const result of [
      calculateExpression(name),
      calculateSoul(name),
      calculatePersonality(name),
    ]) {
      assert.equal(result.state, "rejected", name);
      assert.equal(result.originalName, name);
      assert.equal("result" in result, false);
    }
  }
});

test("a corrupt Y snapshot rejects the three indicators", () => {
  assert.equal(calculateExpression("Mary", { 0: "vowel" }).state, "rejected");
  assert.equal(calculateSoul("Mary", { 0: "vowel" }).state, "rejected");
  assert.equal(calculatePersonality("Mary", { 0: "vowel" }).state, "rejected");
});
