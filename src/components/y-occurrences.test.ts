import assert from "node:assert/strict";
import { test } from "node:test";

import { findYOccurrences, isCalendarDate } from "./y-occurrences.ts";

test("Y occurrences are located and left unclassified", () => {
  const found = findYOccurrences("Mary Lynn");

  assert.deepEqual(
    found.map((occurrence) => [occurrence.index, occurrence.letter]),
    [
      [3, "y"],
      [6, "y"],
    ],
  );
  assert.equal(found[0]?.context.includes("y"), true);
  assert.deepEqual(findYOccurrences("Ana"), []);
  assert.equal(Object.hasOwn(findYOccurrences("Yara")[0] ?? {}, "role"), false);
});

test("calendar checks accept real dates and reject impossible ones", () => {
  assert.equal(isCalendarDate("1990-02-28"), true);
  assert.equal(isCalendarDate("2024-02-29"), true);
  assert.equal(isCalendarDate("2023-02-29"), false);
  assert.equal(isCalendarDate("1990-13-01"), false);
  assert.equal(isCalendarDate(""), false);
  assert.equal(isCalendarDate("0087-01-22"), true);
  assert.equal(isCalendarDate("2000-02-29"), true);
  assert.equal(isCalendarDate("1900-02-29"), false);
  assert.equal(isCalendarDate("1500-02-29"), false);
  assert.equal(isCalendarDate("0001-01-01"), true);
  assert.equal(isCalendarDate("9999-12-31"), true);
  assert.equal(isCalendarDate("0000-01-01"), false);
});
