import assert from "node:assert/strict";
import { test } from "node:test";

import { normalizeName, prepareName, type NormalizedName } from "./name-normalization.ts";

function calculationString(original: string): string | false {
  const normalized: NormalizedName = normalizeName(original);
  return normalized.accepted ? normalized.normalized : false;
}

test("TC-FOLD removes diacritics after NFD and uppercases without a locale", () => {
  const expected = "FABIO SANTOS COSTA";
  assert.equal(calculationString("Fabio Santos Costa"), expected);
  assert.equal(calculationString("Fábio Santos Costa"), expected);
  assert.equal(calculationString(`F${"a"}\u0301bio Santos Costa`), expected);
});

test("TC-SPACE discards empty words created by separators", () => {
  assert.equal(calculationString("  fabio   santos costa  "), "FABIO SANTOS COSTA");
  assert.equal(calculationString("Ana-Maria"), "ANA MARIA");
  assert.equal(calculationString("Ana\u2013Maria"), "ANA MARIA");
  assert.equal(calculationString("O'Connor"), "O CONNOR");
  assert.equal(calculationString("O\u2019Connor"), "O CONNOR");
  assert.equal(calculationString("O\u2018Connor"), "O CONNOR");
  assert.equal(calculationString("O\u02BCConnor"), "O CONNOR");
});

test("accented bases keep the letter and its class source", () => {
  assert.equal(calculationString("Conceição"), "CONCEICAO");
  assert.equal(calculationString("Muñoz"), "MUNOZ");
  assert.equal(calculationString("Agüero"), "AGUERO");
  assert.equal(calculationString("João"), "JOAO");
  assert.equal(calculationString("María José"), "MARIA JOSE");
  assert.equal(calculationString("García y López"), "GARCIA Y LOPEZ");
});

test("TC-REFUSE rejects characters outside A-Z and the allowed separators", () => {
  const refused = ["ß", "ﬁ", "ø", "ł", "æ", "Ａ", "Ⅲ", "Fabio2 Santos Costa", "Фабио", "ファビオ", "法比奥", "Jr."];
  for (const entry of refused) {
    const normalized = normalizeName(entry);
    assert.equal(normalized.accepted, false, entry);
  }
  assert.equal(normalizeName("   ").accepted, false);
  assert.equal(normalizeName("---").accepted, false);
  assert.equal(normalizeName("Ana\u200DMaria").accepted, false);
});

test("Y indexes belong to the normalized calculation string", () => {
  const mary = normalizeName("Mary");
  assert.equal(mary.accepted, true);
  if (mary.accepted) {
    assert.deepEqual(mary.yIndexes, [3]);
  }
  const lynn = normalizeName("Mary Lynn");
  assert.equal(lynn.accepted, true);
  if (lynn.accepted) {
    assert.deepEqual(lynn.yIndexes, [3, 6]);
  }
});

test("a confirmation that does not point at a Y rejects the snapshot", () => {
  assert.equal(prepareName("Mary", { 0: "vowel" }).accepted, false);
  const ready = prepareName("Mary", { 3: "consonant" });
  assert.equal(ready.accepted && ready.yComplete, true);
  const pending = prepareName("Mary");
  assert.equal(pending.accepted && pending.yComplete, false);
  const ana = prepareName("Ana");
  assert.equal(ana.accepted && ana.yComplete, true);
});
