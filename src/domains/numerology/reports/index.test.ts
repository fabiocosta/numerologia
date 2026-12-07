import assert from "node:assert/strict";
import { test } from "node:test";

import { createReportVersionStamp } from "./index.ts";

test("a report stamp keeps the methodology and calculation versions", () => {
  assert.deepEqual(
    createReportVersionStamp({
      product: "integral-map",
      methodologyId: "pythagorean",
      methodologyVersion: "methodology-version",
      calculationVersion: "calculation-version",
    }),
    {
      product: "integral-map",
      methodologyId: "pythagorean",
      methodologyVersion: "methodology-version",
      calculationVersion: "calculation-version",
    },
  );
});

test("a report stamp rejects missing versions", () => {
  assert.throws(
    () =>
      createReportVersionStamp({
        product: "cycles",
        methodologyId: "pythagorean",
        methodologyVersion: " ",
        calculationVersion: "",
      }),
    { name: "ReportVersionError" },
  );
});
