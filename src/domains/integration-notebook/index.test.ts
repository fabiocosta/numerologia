import assert from "node:assert/strict";
import { test } from "node:test";

import { assertUserAuthored, createNotebookEntry } from "./index.ts";

const entryInput = {
  id: "entry-1",
  ownerUserId: "user-1",
  kind: "intention" as const,
  body: "Cuidar do ritmo deste trimestre.",
  createdAt: "2026-12-06T21:00:00.000Z",
  perceptionLabel: "atento",
};

test("a notebook entry is private and authored by the user", () => {
  const entry = createNotebookEntry(entryInput);

  assert.equal(entry.visibility, "private");
  assert.equal(entry.author, "user");
  assert.equal(entry.perceptionLabel, "atento");
  assert.equal(entry.themeId, null);
});

test("the assistant cannot author a notebook entry", () => {
  assert.throws(() => assertUserAuthored("assistant"), {
    name: "NotebookPrivacyError",
  });
  assert.doesNotThrow(() => assertUserAuthored("user"));
});

test("a notebook entry rejects an invalid timestamp", () => {
  assert.throws(
    () => createNotebookEntry({ ...entryInput, createdAt: "06/12/2026" }),
    { name: "NotebookPrivacyError" },
  );
});
