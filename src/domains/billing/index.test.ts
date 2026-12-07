import assert from "node:assert/strict";
import { test } from "node:test";

import { COMMERCIAL_PRODUCTS, SUPPORTED_CURRENCIES, paymentProviders } from "./index.ts";

test("commercial products describe billing mode without prices or providers", () => {
  assert.deepEqual(SUPPORTED_CURRENCIES, ["BRL", "PYG", "USD"]);
  assert.deepEqual(paymentProviders, []);
  assert.deepEqual(
    COMMERCIAL_PRODUCTS.map((product) => [product.code, product.billingMode]),
    [
      ["integral-map", "one-time"],
      ["cycles", "recurring"],
    ],
  );

  for (const product of COMMERCIAL_PRODUCTS) {
    assert.deepEqual(Object.keys(product).sort(), ["billingMode", "code"]);
  }
});
