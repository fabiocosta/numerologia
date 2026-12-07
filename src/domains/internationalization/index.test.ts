import assert from "node:assert/strict";
import { test } from "node:test";

import { DEFAULT_LOCALE, SUPPORTED_LOCALES, messages } from "./index.ts";

test("the interface supports Portuguese, Spanish, and English", () => {
  assert.deepEqual(SUPPORTED_LOCALES, ["pt", "es", "en"]);
  assert.equal(SUPPORTED_LOCALES.includes(DEFAULT_LOCALE), true);

  const keys = Object.keys(messages.pt).sort();

  for (const locale of SUPPORTED_LOCALES) {
    assert.deepEqual(Object.keys(messages[locale]).sort(), keys);
  }
});
