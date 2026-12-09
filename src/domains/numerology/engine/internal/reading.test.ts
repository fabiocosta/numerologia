import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { test } from "node:test";

import { composeInternalReading } from "./reading.ts";

test("the internal reading keeps the seven documented results apart from editorial text", () => {
  const reading = composeInternalReading({
    originalName: "Fabio Santos Costa",
    birthDate: "1987-01-22",
  });

  assert.equal(reading.expression.state, "calculated");
  assert.equal(reading.soul.state, "calculated");
  assert.equal(reading.personality.state, "calculated");
  if (
    reading.expression.state === "calculated" &&
    reading.soul.state === "calculated" &&
    reading.personality.state === "calculated"
  ) {
    assert.equal(reading.expression.originalSum, 53);
    assert.equal(reading.expression.result, 8);
    assert.equal(reading.soul.result, 3);
    assert.equal(reading.personality.result, 5);
  }

  assert.equal(reading.birthDate.accepted, true);
  assert.equal(reading.lifePath.state, "calculated");
  if (reading.lifePath.state === "calculated") {
    assert.equal(reading.lifePath.final.result, 3);
  }
  assert.equal(reading.lifeCycles.state, "calculated");
  if (reading.lifeCycles.state === "calculated") {
    assert.equal(reading.lifeCycles.month.result, 1);
    assert.equal(reading.lifeCycles.day.result, 22);
    assert.equal(reading.lifeCycles.year.result, 7);
    assert.equal(reading.lifeCycles.currentCycle, null);
  }
  assert.equal(reading.challenges.state, "calculated");
  if (reading.challenges.state === "calculated") {
    assert.deepEqual(
      [
        reading.challenges.first,
        reading.challenges.second,
        reading.challenges.principal,
        reading.challenges.fourth,
      ],
      [3, 3, 0, 6],
    );
    assert.equal(reading.challenges.currentChallenge, null);
  }
  assert.equal(reading.pinnacles.state, "calculated");
  if (reading.pinnacles.state === "calculated") {
    assert.equal(reading.pinnacles.currentPinnacle, null);
    assert.equal(reading.pinnacles.transitionDay, null);
  }
  assert.equal(reading.editorialInterpretation, null);
});

test("1984-05-11 in the same reading keeps the documented pinnacles and challenges", () => {
  const reading = composeInternalReading({
    originalName: "Héctor",
    birthDate: "1984-05-11",
  });
  assert.equal(reading.expression.state, "calculated");
  if (reading.expression.state === "calculated") {
    assert.equal(reading.expression.result, 33);
  }
  assert.equal(reading.pinnacles.state, "calculated");
  if (reading.pinnacles.state === "calculated") {
    assert.deepEqual(
      [
        reading.pinnacles.first.result,
        reading.pinnacles.second.result,
        reading.pinnacles.third.result,
        reading.pinnacles.fourth.result,
      ],
      [7, 33, 4, 9],
    );
    assert.equal(reading.pinnacles.currentPinnacle, null);
  }
  assert.equal(reading.challenges.state, "calculated");
  if (reading.challenges.state === "calculated") {
    assert.deepEqual(
      [
        reading.challenges.first,
        reading.challenges.second,
        reading.challenges.principal,
        reading.challenges.fourth,
      ],
      [3, 2, 1, 1],
    );
  }
});

test("an invalid name does not remove a valid date, and an invalid date does not remove a valid name", () => {
  const invalidName = composeInternalReading({
    originalName: "Jr.",
    birthDate: "1987-01-22",
  });
  assert.equal(invalidName.expression.state, "rejected");
  assert.equal(invalidName.soul.state, "rejected");
  assert.equal(invalidName.personality.state, "rejected");
  assert.equal(invalidName.lifePath.state, "calculated");

  const invalidDate = composeInternalReading({
    originalName: "Fabio Santos Costa",
    birthDate: "1987-04-31",
  });
  assert.equal(invalidDate.expression.state, "calculated");
  assert.equal(invalidDate.lifePath.state, "unavailable");
  assert.equal(invalidDate.lifeCycles.state, "unavailable");
  assert.equal(invalidDate.pinnacles.state, "unavailable");
  assert.equal(invalidDate.challenges.state, "unavailable");

  const missingDate = composeInternalReading({
    originalName: "Ann",
    birthDate: null,
  });
  assert.equal(missingDate.expression.state, "calculated");
  assert.equal(missingDate.lifePath.state, "unavailable");
  assert.equal(missingDate.lifeCycles.currentCycle, null);
});

test("the public engine module does not export the internal reading", async () => {
  const source = await readFile(
    path.resolve("src/domains/numerology/engine/index.ts"),
    "utf8",
  );
  assert.equal(source.includes("composeInternalReading"), false);
  assert.equal(source.includes("calculateLifePath"), false);
  assert.equal(source.includes("calculateExpression"), false);
});
