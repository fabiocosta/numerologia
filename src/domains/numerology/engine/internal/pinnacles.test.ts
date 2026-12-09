import assert from "node:assert/strict";
import { test } from "node:test";

import { calculatePinnacles } from "./pinnacles.ts";

test("documented pinnacles keep 11, 22 and 33 and the duration digit", () => {
  const may1984 = calculatePinnacles("1984-05-11");
  assert.equal(may1984.state, "calculated");
  if (may1984.state === "calculated") {
    assert.equal(may1984.month.result, 5);
    assert.equal(may1984.day.result, 11);
    assert.equal(may1984.year.result, 22);
    assert.equal(may1984.first.result, 7);
    assert.equal(may1984.second.result, 33);
    assert.equal(may1984.second.master, 33);
    assert.equal(may1984.third.result, 4);
    assert.equal(may1984.fourth.result, 9);
    assert.equal(may1984.lifePath, 11);
    assert.equal(may1984.durationDigit, 2);
    assert.deepEqual(
      [may1984.firstTransitionAge, may1984.secondTransitionAge, may1984.thirdTransitionAge],
      [34, 43, 52],
    );
    assert.equal(may1984.transitionDay, null);
    assert.equal(may1984.currentPinnacle, null);
  }

  const may1949 = calculatePinnacles("1949-05-15");
  assert.equal(may1949.state, "calculated");
  if (may1949.state === "calculated") {
    assert.equal(may1949.day.result, 6);
    assert.equal(may1949.year.result, 5);
    assert.deepEqual(
      [may1949.first.result, may1949.second.result, may1949.third.result, may1949.fourth.result],
      [11, 11, 22, 1],
    );
    assert.equal(may1949.lifePath, 7);
    assert.deepEqual(
      [may1949.firstTransitionAge, may1949.secondTransitionAge, may1949.thirdTransitionAge],
      [29, 38, 47],
    );
    assert.equal(may1949.transitionDay, null);
    assert.equal(may1949.currentPinnacle, null);
  }

  const november2002 = calculatePinnacles("2002-11-18");
  assert.equal(november2002.state, "calculated");
  if (november2002.state === "calculated") {
    assert.equal(november2002.day.result, 9);
    assert.deepEqual(
      [
        november2002.first.result,
        november2002.second.result,
        november2002.third.result,
        november2002.fourth.result,
      ],
      [2, 4, 6, 6],
    );
    assert.notEqual(november2002.third.result, 33);
    assert.equal(november2002.lifePath, 6);
    assert.deepEqual(
      [
        november2002.firstTransitionAge,
        november2002.secondTransitionAge,
        november2002.thirdTransitionAge,
      ],
      [30, 39, 48],
    );
    assert.equal(november2002.currentPinnacle, null);
  }
});

test("an invalid date produces no pinnacles and no transition age", () => {
  const pinnacles = calculatePinnacles("1987-04-31");
  assert.equal(pinnacles.state, "unavailable");
  assert.equal(pinnacles.transitionDay, null);
  assert.equal(pinnacles.currentPinnacle, null);
  assert.equal(calculatePinnacles(null).state, "unavailable");
});
