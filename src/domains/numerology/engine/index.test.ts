import assert from "node:assert/strict";
import { test } from "node:test";

import {
  METHODOLOGY_ID,
  METHODOLOGY_STATUS,
  assertMethodologyApproved,
} from "./index.ts";

test("the pythagorean methodology is identified and still pending", () => {
  assert.equal(METHODOLOGY_ID, "pythagorean");
  assert.equal(METHODOLOGY_STATUS, "pending");
});

test("calculations stay blocked until a methodology decision approves them", () => {
  assert.throws(() => assertMethodologyApproved(), {
    name: "MethodologyNotApprovedError",
  });
});
