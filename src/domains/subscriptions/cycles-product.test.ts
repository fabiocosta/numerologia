import assert from "node:assert/strict";
import { test } from "node:test";

import { COMMERCIAL_PRODUCTS } from "../billing/index.ts";
import { cycleSubscription } from "./index.ts";

test("quarterly cycles point at the recurring commercial product", () => {
  const product = COMMERCIAL_PRODUCTS.find(
    (item) => item.code === cycleSubscription.productCode,
  );

  assert.ok(product);
  assert.equal(product.billingMode, "recurring");
  assert.equal(cycleSubscription.cadence, "quarterly");
  assert.equal(cycleSubscription.implementation, "pending");
});
