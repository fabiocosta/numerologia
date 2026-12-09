import assert from "node:assert/strict";
import { readdir, readFile } from "node:fs/promises";
import path from "node:path";
import { test } from "node:test";

import { demonstrationReading } from "./demonstration/fixture.ts";

const ROOT = path.resolve("src");

async function sourceFiles(directory: string): Promise<string[]> {
  const entries = await readdir(directory, { withFileTypes: true });
  const files = await Promise.all(
    entries.map(async (entry) => {
      const fullPath = path.join(directory, entry.name);
      if (entry.isDirectory()) {
        return sourceFiles(fullPath);
      }
      if (!entry.name.endsWith(".ts") && !entry.name.endsWith(".tsx")) {
        return [];
      }
      if (entry.name.endsWith(".test.ts")) {
        return [];
      }
      return [fullPath];
    }),
  );
  return files.flat();
}

test("the interface does not import the calculation engine", async () => {
  const files = [
    ...(await sourceFiles(path.join(ROOT, "app"))),
    ...(await sourceFiles(path.join(ROOT, "components"))),
  ];
  const forbidden =
    /numerology\/engine|assertMethodologyApproved|METHODOLOGY_STATUS|METHODOLOGY_ID/;

  for (const file of files) {
    const source = await readFile(file, "utf8");
    assert.equal(forbidden.test(source), false, file);
  }
});

test("the demonstration reading has no numeric results", () => {
  assert.equal(demonstrationReading.kind, "demonstration");
  assert.equal(demonstrationReading.analysis.id, null);
  assert.equal(demonstrationReading.lifeCycles.currentCycle, null);
  assert.equal(demonstrationReading.pinnacles.currentPinnacle, null);
  assert.equal(demonstrationReading.challenges.currentChallenge, null);

  for (const indicator of Object.values(demonstrationReading.indicators)) {
    assert.equal(indicator.status, "pending");
    assert.equal(indicator.value, null);
  }

  for (const cycle of demonstrationReading.lifeCycles.cycles) {
    assert.equal(cycle.value, null);
  }
  for (const transition of demonstrationReading.lifeCycles.transitions) {
    assert.equal(transition.value, null);
  }
  for (const pinnacle of demonstrationReading.pinnacles.pinnacles) {
    assert.equal(pinnacle.value, null);
  }
  for (const milestone of demonstrationReading.pinnacles.milestones) {
    assert.equal(milestone.value, null);
  }
  for (const challenge of demonstrationReading.challenges.challenges) {
    assert.equal(challenge.value, null);
  }

  assert.equal(demonstrationReading.challenges.challenges[2]?.principal, true);
  assert.equal(demonstrationReading.challenges.challenges[2]?.id, "D3");
});
