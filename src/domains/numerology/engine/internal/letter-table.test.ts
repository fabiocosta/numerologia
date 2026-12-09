import assert from "node:assert/strict";
import { test } from "node:test";

import { LETTER_VALUES, isAutomaticConsonant, isAutomaticVowel, letterValue } from "./letter-table.ts";

const GRID: Readonly<Record<number, string>> = {
  1: "AJS",
  2: "BKT",
  3: "CLU",
  4: "DMV",
  5: "ENW",
  6: "FOX",
  7: "GPY",
  8: "HQZ",
  9: "IR",
};

test("the Pythagorean table assigns Y = 7 and W = 5", () => {
  assert.equal(letterValue("Y"), 7);
  assert.equal(letterValue("W"), 5);
  assert.equal(Object.keys(LETTER_VALUES).length, 26);

  for (const [value, letters] of Object.entries(GRID)) {
    for (const letter of letters) {
      assert.equal(letterValue(letter), Number(value), letter);
    }
  }
});

test("A E I O U are vowels, W is a consonant, and Y has no automatic class", () => {
  for (const letter of "AEIOU") {
    assert.equal(isAutomaticVowel(letter), true, letter);
    assert.equal(isAutomaticConsonant(letter), false, letter);
  }
  assert.equal(isAutomaticVowel("W"), false);
  assert.equal(isAutomaticConsonant("W"), true);
  assert.equal(isAutomaticVowel("Y"), false);
  assert.equal(isAutomaticConsonant("Y"), false);
  for (const letter of "BCDFGHJKLMNPQRSTVXZ") {
    assert.equal(isAutomaticConsonant(letter), true, letter);
  }
});
