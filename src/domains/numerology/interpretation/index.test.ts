import assert from "node:assert/strict";
import { test } from "node:test";

import { findInterpretation, interpretationCatalog } from "./index.ts";

test("interpretations are not authored before methodology approval", () => {
  assert.equal(interpretationCatalog.length, 0);
  assert.equal(
    findInterpretation({
      methodologyId: "pythagorean",
      methodologyVersion: "unapproved",
      topic: "life-path",
      value: 1,
      locale: "pt",
    }),
    null,
  );
});
