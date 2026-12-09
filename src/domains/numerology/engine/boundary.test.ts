import assert from "node:assert/strict";
import { readdir, readFile } from "node:fs/promises";
import path from "node:path";
import { test } from "node:test";

import {
  METHODOLOGY_STATUS,
  assertMethodologyApproved,
  MethodologyNotApprovedError,
} from "./index.ts";

const ROOT = path.resolve("src");
const ENGINE = path.join(ROOT, "domains", "numerology", "engine");
const INTERNAL = path.join(ENGINE, "internal");
const MARKER = ["numerology", "engine", "internal"].join("/");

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
      return [fullPath];
    }),
  );
  return files.flat();
}

function isInsideInternal(file: string): boolean {
  const relative = path.relative(INTERNAL, file);
  return relative === "" || (!relative.startsWith("..") && !path.isAbsolute(relative));
}

test("the public engine stays pending and does not export calculations", async () => {
  assert.equal(METHODOLOGY_STATUS, "pending");
  assert.throws(
    () => assertMethodologyApproved(),
    (error: unknown) => error instanceof MethodologyNotApprovedError,
  );

  const source = await readFile(path.join(ENGINE, "index.ts"), "utf8");
  assert.equal(source.includes(MARKER), false);
  assert.equal(source.includes("./internal"), false);
  assert.match(source, /METHODOLOGY_STATUS: MethodologyStatus = "pending"/);
  assert.equal(source.includes("export function"), true);
  assert.equal(source.split("export function").length - 1, 1);
});

test("production code outside the internal module does not import it", async () => {
  const files = await sourceFiles(ROOT);

  for (const file of files) {
    if (isInsideInternal(file) || file.endsWith(".test.ts")) {
      continue;
    }
    const source = await readFile(file, "utf8");
    assert.equal(source.includes(MARKER), false, file);
    if (path.dirname(file) === ENGINE) {
      assert.equal(source.includes("./internal"), false, file);
    }
  }
});

test("tests outside the internal module do not import calculations", async () => {
  const files = await sourceFiles(ROOT);

  for (const file of files) {
    if (!file.endsWith(".test.ts") || isInsideInternal(file)) {
      continue;
    }
    const source = await readFile(file, "utf8");
    assert.equal(source.includes(MARKER), false, file);
  }
});

test("internal calculations do not call the application gate", async () => {
  let files: string[] = [];
  try {
    files = await sourceFiles(INTERNAL);
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === "ENOENT") {
      return;
    }
    throw error;
  }

  for (const file of files) {
    if (file.endsWith(".test.ts")) {
      continue;
    }
    const source = await readFile(file, "utf8");
    assert.equal(source.includes("assertMethodologyApproved"), false, file);
    assert.equal(source.includes("METHODOLOGY_STATUS"), false, file);
  }
});
