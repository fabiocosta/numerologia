import assert from "node:assert/strict";
import { test } from "node:test";

import { calculateLifeCycles } from "./life-cycles.ts";

test("cycle numbers keep 11 and 22 and reduce 33, 13, 14, 16 and 19", () => {
  const cases: Array<[string, number, number, number]> = [
    ["1987-01-22", 1, 22, 7],
    ["1980-10-15", 1, 6, 9],
    ["1994-11-22", 11, 22, 5],
    ["1985-12-31", 3, 4, 5],
    ["1980-07-11", 7, 11, 9],
    ["2018-11-29", 11, 11, 11],
    ["2009-03-15", 3, 6, 11],
    ["1939-11-11", 11, 11, 22],
    ["6999-01-01", 1, 1, 6],
    ["1994-04-13", 4, 4, 5],
    ["1990-01-14", 1, 5, 1],
    ["1980-01-16", 1, 7, 9],
    ["1975-01-19", 1, 1, 22],
    ["1984-02-29", 2, 11, 22],
  ];

  for (const [date, month, day, year] of cases) {
    const cycles = calculateLifeCycles(date);
    assert.equal(cycles.state, "calculated", date);
    if (cycles.state === "calculated") {
      assert.equal(cycles.month.result, month, date);
      assert.equal(cycles.day.result, day, date);
      assert.equal(cycles.year.result, year, date);
      assert.equal(cycles.currentCycle, null);
    }
  }
});

test("6999-01-01 reduces the cycle year through 33 while the life path stays 8", () => {
  const cycles = calculateLifeCycles("6999-01-01");
  assert.equal(cycles.state, "calculated");
  if (cycles.state !== "calculated") {
    return;
  }
  assert.deepEqual(cycles.year.steps, [33, 6]);
  assert.equal(cycles.lifePath, 8);
  assert.equal(cycles.duration.row, 8);
  assert.equal(cycles.duration.firstTransitionAge, 28);
  assert.equal(cycles.duration.secondCycleStarts, "7027-01-01");
  assert.equal(cycles.duration.thirdCycleStarts, "7054-01-01");
});

test("duration follows the approved table, including masters and the 33 extrapolation", () => {
  const cases: Array<[string, number, number, number, string, string, string]> = [
    ["1999-09-09", 1, 26, 53, "2025-09-09", "2052-09-09", "life-path-digit"],
    ["2009-03-15", 2, 34, 61, "2043-03-15", "2070-03-15", "life-path-digit"],
    ["1987-01-22", 3, 33, 60, "2020-01-22", "2047-01-22", "life-path-digit"],
    ["1994-04-13", 4, 32, 59, "2026-04-13", "2053-04-13", "life-path-digit"],
    ["1990-01-30", 5, 31, 58, "2021-01-30", "2048-01-30", "life-path-digit"],
    ["2000-02-29", 6, 30, 57, "2030-03-01", "2057-03-01", "life-path-digit"],
    ["2000-02-03", 7, 29, 56, "2029-02-03", "2056-02-03", "life-path-digit"],
    ["1939-11-11", 8, 28, 55, "1967-11-11", "1994-11-11", "life-path-digit"],
    ["1980-07-11", 9, 27, 54, "2007-07-11", "2034-07-11", "life-path-digit"],
    ["1994-11-22", 11, 34, 61, "2028-11-22", "2055-11-22", "life-path-11-uses-row-2"],
    ["1985-11-15", 22, 32, 59, "2017-11-15", "2044-11-15", "life-path-22-uses-row-4"],
    ["2018-11-29", 33, 30, 57, "2048-11-29", "2075-11-29", "life-path-33-uses-row-6-extrapolation"],
  ];

  for (const [date, lifePath, first, second, secondStarts, thirdStarts, source] of cases) {
    const cycles = calculateLifeCycles(date);
    assert.equal(cycles.state, "calculated", date);
    if (cycles.state !== "calculated") {
      continue;
    }
    assert.equal(cycles.lifePath, lifePath, date);
    assert.equal(cycles.duration.firstTransitionAge, first, date);
    assert.equal(cycles.duration.secondTransitionAge, second, date);
    assert.equal(cycles.duration.secondCycleStarts, secondStarts, date);
    assert.equal(cycles.duration.thirdCycleStarts, thirdStarts, date);
    assert.equal(cycles.duration.source, source, date);
    assert.equal(cycles.currentCycle, null);
  }
});

test("rejected duration formulas are not the stored boundaries", () => {
  const pathOne = calculateLifeCycles("1999-09-09");
  const pathTwo = calculateLifeCycles("2009-03-15");
  const pathEleven = calculateLifeCycles("1994-11-22");
  assert.equal(pathOne.state, "calculated");
  assert.equal(pathTwo.state, "calculated");
  assert.equal(pathEleven.state, "calculated");
  if (pathOne.state === "calculated") {
    assert.notEqual(pathOne.duration.secondCycleStarts, "2034-09-09");
    assert.equal(pathOne.duration.row, 1);
  }
  if (pathTwo.state === "calculated") {
    assert.notEqual(pathTwo.duration.secondCycleStarts, "2035-03-15");
  }
  if (pathEleven.state === "calculated") {
    assert.equal(pathEleven.duration.row, 2);
    assert.notEqual(pathEleven.duration.firstTransitionAge, 25);
    assert.equal(pathEleven.month.result, 11);
    assert.equal(pathEleven.day.result, 22);
    assert.equal(pathEleven.year.result, 5);
  }

  const pathTwentyTwo = calculateLifeCycles("1985-11-15");
  assert.equal(pathTwentyTwo.state, "calculated");
  if (pathTwentyTwo.state === "calculated") {
    assert.equal(pathTwentyTwo.duration.row, 4);
    assert.equal(pathTwentyTwo.month.result, 11);
    assert.equal(pathTwentyTwo.day.result, 6);
    assert.equal(pathTwentyTwo.year.result, 5);
  }
});

test("birthday boundaries and 29 February stay on the documented side", () => {
  const ordinary = calculateLifeCycles("1990-01-30");
  assert.equal(ordinary.state, "calculated");
  if (ordinary.state === "calculated") {
    assert.equal(ordinary.month.result, 1);
    assert.equal(ordinary.day.result, 3);
    assert.equal(ordinary.year.result, 1);
    assert.equal("2021-01-29" < ordinary.duration.secondCycleStarts, true);
    assert.equal(ordinary.duration.secondCycleStarts, "2021-01-30");
    assert.equal("2048-01-29" < ordinary.duration.thirdCycleStarts, true);
    assert.equal(ordinary.duration.thirdCycleStarts, "2048-01-30");
    assert.notEqual(ordinary.duration.secondCycleStarts, "2021-01-01");
  }

  const leapTransition = calculateLifeCycles("1984-02-29");
  assert.equal(leapTransition.state, "calculated");
  if (leapTransition.state === "calculated") {
    assert.equal(leapTransition.lifePath, 8);
    assert.equal(leapTransition.duration.secondCycleStarts, "2012-02-29");
    assert.equal(leapTransition.duration.thirdCycleStarts, "2039-03-01");
    assert.equal("2012-02-28" < leapTransition.duration.secondCycleStarts, true);
    assert.equal("2039-02-28" < leapTransition.duration.thirdCycleStarts, true);
  }

  const commonYears = calculateLifeCycles("2000-02-29");
  assert.equal(commonYears.state, "calculated");
  if (commonYears.state === "calculated") {
    assert.equal(commonYears.month.result, 2);
    assert.equal(commonYears.day.result, 11);
    assert.equal(commonYears.year.result, 2);
    assert.equal(commonYears.lifePath, 6);
    assert.equal(commonYears.duration.secondCycleStarts, "2030-03-01");
    assert.equal(commonYears.duration.thirdCycleStarts, "2057-03-01");
    assert.notEqual(commonYears.duration.secondCycleStarts, "2030-02-28");
    assert.notEqual(commonYears.duration.secondCycleStarts, "2028-02-29");
    assert.equal("2030-02-28" < commonYears.duration.secondCycleStarts, true);
    assert.equal("2057-02-28" < commonYears.duration.thirdCycleStarts, true);
  }
});

test("documented consultation dates stay on the calculated cycle boundaries", () => {
  const ordinary = calculateLifeCycles("1990-01-30");
  assert.equal(ordinary.state, "calculated");
  if (ordinary.state !== "calculated") {
    return;
  }
  assert.equal(ordinary.currentCycle, null);
  assert.equal(ordinary.duration.firstTransitionAge, 31);
  assert.equal(ordinary.duration.secondTransitionAge, 58);
  assert.equal(ordinary.duration.secondCycleStarts, "2021-01-30");
  assert.equal(ordinary.duration.thirdCycleStarts, "2048-01-30");
  assert.equal(ordinary.month.result, 1);
  assert.equal(ordinary.day.result, 3);
  assert.equal("2021-01-01" < ordinary.duration.secondCycleStarts, true);
  assert.equal("2021-01-31" >= ordinary.duration.secondCycleStarts, true);
  assert.equal("2021-01-31" < ordinary.duration.thirdCycleStarts, true);
  assert.equal("2021-06-15" >= ordinary.duration.secondCycleStarts, true);
  assert.equal("2021-06-15" < ordinary.duration.thirdCycleStarts, true);

  const leapDay = calculateLifeCycles("1984-02-29");
  assert.equal(leapDay.state, "calculated");
  if (leapDay.state !== "calculated") {
    return;
  }
  assert.equal(leapDay.currentCycle, null);
  assert.equal(leapDay.duration.firstTransitionAge, 28);
  assert.equal(leapDay.duration.secondCycleStarts, "2012-02-29");
  assert.equal(leapDay.duration.thirdCycleStarts, "2039-03-01");
  assert.equal(leapDay.day.result, 11);
  assert.equal("2012-03-01" >= leapDay.duration.secondCycleStarts, true);
  assert.equal("2012-03-01" < leapDay.duration.thirdCycleStarts, true);
});

test("an invalid date produces no cycles and no transition age", () => {
  for (const entry of ["1987-04-31", "1900-02-29", "1987-22-01", "87", "1987-01-22T00:00:00-03:00", null]) {
    const cycles = calculateLifeCycles(entry);
    assert.equal(cycles.state, "unavailable", String(entry));
    assert.equal(cycles.currentCycle, null);
    assert.equal("duration" in cycles, false);
  }
});
