import assert from "node:assert/strict";
import { test } from "node:test";

import { METHODOLOGY_STATUS } from "../engine/index.ts";
import {
  buildFreeSampleReport,
  clearSampleInterestForTests,
  DEMO_READING,
  getCalculationReleaseBlockers,
  LOCKED_CONTENT_MARKERS,
  registerSampleInterest,
  SAMPLE_INDICATOR_IDS,
} from "./index.ts";
import {
  CHALLENGE_0_FULL,
  LIFE_PATH_7_FULL,
  PINNACLE_1_FULL,
} from "./locked-source.ts";

test("calculation release stays blocked while the methodology is pending", () => {
  assert.equal(METHODOLOGY_STATUS, "pending");
  const blockers = getCalculationReleaseBlockers();
  assert.ok(blockers.length >= 3);
  assert.ok(blockers.some((item) => item.includes("metodología") || item.includes("pendiente")));
  assert.ok(blockers.some((item) => item.includes("P20")));
});

test("free sample shows seven indicators with demonstration numbers", () => {
  const report = buildFreeSampleReport({
    fullBirthName: "Ana Costa",
    birthDate: "1990-05-10",
  });

  assert.equal(report.kind, "demonstration");
  assert.equal(report.authorization.calculationsLive, false);
  assert.equal(report.overview.length, 7);
  assert.deepEqual(
    report.overview.map((card) => card.id),
    [...SAMPLE_INDICATOR_IDS],
  );
  assert.equal(report.freeChapter.id, "expression");
  assert.equal(report.freeChapter.value, DEMO_READING.expression);
  assert.match(report.freeChapter.body, /Expressão 8/);
  assert.equal(report.lockedChapters.length, 6);
  assert.equal(report.person.fullBirthName, "Ana Costa");
});

test("locked chapter payload never includes full locked editorial text", () => {
  const report = buildFreeSampleReport({
    fullBirthName: "Ana Costa",
    birthDate: "1990-05-10",
  });
  const serialized = JSON.stringify(report);

  for (const marker of LOCKED_CONTENT_MARKERS) {
    assert.equal(serialized.includes(marker), false, marker);
  }

  assert.equal(serialized.includes(LIFE_PATH_7_FULL), false);
  assert.equal(serialized.includes(PINNACLE_1_FULL), false);
  assert.equal(serialized.includes(CHALLENGE_0_FULL), false);

  const lifePath = report.lockedChapters.find((chapter) => chapter.id === "life-path");
  assert.ok(lifePath);
  assert.equal(lifePath.locked, true);
  assert.ok(lifePath.preview);
  assert.ok(!("body" in lifePath));
  assert.ok(lifePath.preview.length < LIFE_PATH_7_FULL.length / 2);
});

test("expression is the only free chapter with full body", () => {
  const report = buildFreeSampleReport({
    fullBirthName: "Bruno Silva",
    birthDate: "1985-01-01",
  });

  assert.equal(report.overview.filter((card) => card.access === "free").length, 1);
  assert.equal(report.overview[0]?.id, "expression");
  assert.ok(report.freeChapter.body.includes("talento de conduzir"));
  for (const chapter of report.lockedChapters) {
    assert.equal(chapter.locked, true);
    assert.equal("body" in chapter, false);
  }
});

test("waitlist accepts a valid email without claiming payment", () => {
  clearSampleInterestForTests();
  const first = registerSampleInterest("pessoa@example.com");
  const second = registerSampleInterest("pessoa@example.com");
  assert.equal(first.ok, true);
  assert.equal(second.ok, true);
  if (first.ok && second.ok) {
    assert.equal(first.alreadyRegistered, false);
    assert.equal(second.alreadyRegistered, true);
  }
  assert.equal(registerSampleInterest("nao-email").ok, false);
});
