import assert from "node:assert/strict";
import { test } from "node:test";

import { ownPersonalRecord } from "./index.ts";

test("personal records are owned and private", () => {
  assert.deepEqual(ownPersonalRecord("user-1"), {
    ownerUserId: "user-1",
    visibility: "private",
  });
});

test("a personal record without an owner is rejected", () => {
  assert.throws(() => ownPersonalRecord("  "), /owner/);
});
