import assert from "node:assert/strict";
import { test } from "node:test";

import { parseBirthDate } from "./birth-date.ts";

test("a proleptic Gregorian date uses YYYY-MM-DD and years 0001 through 9999", () => {
  const accepted = parseBirthDate("1987-01-22");
  assert.equal(accepted.accepted, true);
  if (accepted.accepted) {
    assert.equal(accepted.date.day, 22);
    assert.equal(accepted.date.month, 1);
    assert.equal(accepted.date.year, 1987);
    assert.equal(accepted.date.iso, "1987-01-22");
  }

  const early = parseBirthDate("0087-01-22");
  assert.equal(early.accepted, true);
  if (early.accepted) {
    assert.equal(early.date.year, 87);
  }
  assert.equal(parseBirthDate("1582-10-10").accepted, true);
  assert.equal(parseBirthDate("2000-02-29").accepted, true);
  assert.equal(parseBirthDate("0001-01-01").accepted, true);
  assert.equal(parseBirthDate("9999-12-31").accepted, true);
});

test("TC-DATE-INVALID and TC-DATE-ORDER produce no accepted date", () => {
  const rejected = [
    "1987-04-31",
    "1900-02-29",
    "1500-02-29",
    "1987-22-01",
    "87",
    "1987-1-22",
    "1987-01-22T00:00:00-03:00",
    "22/01/1987",
    "0000-01-01",
    "1987-00-10",
    "1987-01-00",
    "",
    null,
  ];
  for (const entry of rejected) {
    assert.equal(parseBirthDate(entry).accepted, false, String(entry));
  }
});
