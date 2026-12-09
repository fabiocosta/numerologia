import assert from "node:assert/strict";
import { test } from "node:test";

import { calculateChallenges } from "./challenges.ts";

test("documented challenges reduce masters before the absolute differences", () => {
  const cases: Array<[string, number, number, number, number, number, number, number]> = [
    ["1987-01-22", 1, 4, 7, 3, 3, 0, 6],
    ["1962-07-03", 7, 3, 9, 4, 6, 2, 2],
    ["1936-10-12", 1, 3, 1, 2, 2, 0, 0],
    ["1991-07-07", 7, 7, 2, 0, 5, 5, 5],
    ["1984-05-11", 5, 2, 4, 3, 2, 1, 1],
  ];

  for (const [date, month, day, year, first, second, principal, fourth] of cases) {
    const challenges = calculateChallenges(date);
    assert.equal(challenges.state, "calculated", date);
    if (challenges.state !== "calculated") {
      continue;
    }
    assert.equal(challenges.month.result, month, date);
    assert.equal(challenges.day.result, day, date);
    assert.equal(challenges.year.result, year, date);
    assert.equal(challenges.first, first, date);
    assert.equal(challenges.second, second, date);
    assert.equal(challenges.principal, principal, date);
    assert.equal(challenges.fourth, fourth, date);
    assert.equal(challenges.principalIsThird, true);
    assert.equal(challenges.zeroIsResult, true);
    assert.equal(challenges.currentChallenge, null);
    assert.equal("ageBand" in challenges, false);
  }
});

test("1987-01-22 keeps life-path day 22 out of the challenge subtraction", () => {
  const challenges = calculateChallenges("1987-01-22");
  assert.equal(challenges.state, "calculated");
  if (challenges.state !== "calculated") {
    return;
  }
  assert.equal(challenges.day.original, 22);
  assert.deepEqual(challenges.day.steps, [4]);
  assert.equal(challenges.principal, 0);
  assert.notEqual(challenges.principal, 3);
});

test("an invalid date produces no challenges", () => {
  assert.equal(calculateChallenges("1900-02-29").state, "unavailable");
  assert.equal(calculateChallenges(null).currentChallenge, null);
});
