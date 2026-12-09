import assert from "node:assert/strict";
import { test } from "node:test";

import { calculateLifePath } from "./life-path.ts";

const COMPONENT_RESULTS: Readonly<Record<string, number>> = {
  "1950-01-04": 11,
  "1980-01-03": 4,
  "1988-11-03": 22,
  "1973-11-29": 6,
  "2018-11-29": 33,
  "2006-03-29": 22,
  "1900-01-09": 11,
  "1988-01-20": 11,
  "1987-01-22": 3,
};

test("the accepted life path is the component assembly", () => {
  for (const [date, result] of Object.entries(COMPONENT_RESULTS)) {
    const path = calculateLifePath(date);
    assert.equal(path.state, "calculated", date);
    if (path.state === "calculated") {
      assert.equal(path.final.result, result, date);
      assert.equal(path.normalizedDate, date);
    }
  }
});

test("1987-01-22 preserves day 22 and reduces the total to 3", () => {
  const path = calculateLifePath("1987-01-22");
  assert.equal(path.state, "calculated");
  if (path.state !== "calculated") {
    return;
  }
  assert.equal(path.day.result, 22);
  assert.equal(path.day.master, 22);
  assert.equal(path.day.unappliedRoot, 4);
  assert.equal(path.month.result, 1);
  assert.deepEqual(path.year.steps, [25, 7]);
  assert.equal(path.intermediateSum, 30);
  assert.deepEqual(path.final.steps, [3]);
  assert.equal(path.final.master, null);
});

test("2018-11-29 stays 33 and 1950-01-04 stays 11", () => {
  const thirtyThree = calculateLifePath("2018-11-29");
  assert.equal(thirtyThree.state, "calculated");
  if (thirtyThree.state === "calculated") {
    assert.equal(thirtyThree.day.result, 11);
    assert.equal(thirtyThree.month.result, 11);
    assert.equal(thirtyThree.year.result, 11);
    assert.equal(thirtyThree.intermediateSum, 33);
    assert.equal(thirtyThree.final.result, 33);
    assert.equal(thirtyThree.final.unappliedRoot, 6);
    assert.notEqual(thirtyThree.final.result, 6);
  }

  const eleven = calculateLifePath("1950-01-04");
  assert.equal(eleven.state, "calculated");
  if (eleven.state === "calculated") {
    assert.equal(eleven.final.result, 11);
    assert.equal(eleven.final.unappliedRoot, 2);
  }
});

test("2006-03-29 keeps the component 11 and the total 22", () => {
  const path = calculateLifePath("2006-03-29");
  assert.equal(path.state, "calculated");
  if (path.state !== "calculated") {
    return;
  }
  assert.equal(path.day.result, 11);
  assert.equal(path.month.result, 3);
  assert.equal(path.year.result, 8);
  assert.equal(path.intermediateSum, 22);
  assert.equal(path.final.result, 22);
  assert.notEqual(path.final.result, 4);
});

test("an invalid or incomplete date produces no life path", () => {
  for (const entry of ["1987-04-31", "1900-02-29", "22/01/1987", "1987-01-22T00:00:00-03:00", null]) {
    const path = calculateLifePath(entry);
    assert.equal(path.state, "unavailable", String(entry));
    assert.equal("final" in path, false);
  }
});
