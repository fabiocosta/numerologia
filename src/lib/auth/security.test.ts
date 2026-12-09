import assert from "node:assert/strict";
import { test } from "node:test";

import { METHODOLOGY_STATUS } from "../../domains/numerology/engine/index.ts";
import { canAccessOrder, canDownloadOrderPdf } from "../../domains/commerce/index.ts";
import type { OrderRecord } from "../../domains/commerce/types.ts";
import { hashPassword, verifyPassword } from "./password.ts";
import {
  assertLoginAllowed,
  clearLoginFailures,
  registerLoginFailure,
  resetLoginLimitForTests,
} from "./login-limit.ts";
import { toPublicAccount } from "./public-account.ts";
import { createUser, useMemoryPersistence } from "../persistence/repository.ts";

test("gate stays closed while securing commerce", () => {
  assert.equal(METHODOLOGY_STATUS, "pending");
});

test("passwords are hashed and public accounts never expose the hash", async () => {
  useMemoryPersistence();
  const passwordHash = await hashPassword("secreto123");
  assert.notEqual(passwordHash, "secreto123");
  assert.equal(await verifyPassword("secreto123", passwordHash), true);

  const user = await createUser({
    email: "hash@example.com",
    name: "Hash",
    passwordHash,
  });
  const publicUser = toPublicAccount(user);
  assert.equal("passwordHash" in publicUser, false);
  assert.equal(publicUser.email, "hash@example.com");
});

test("login lockout triggers after repeated failures", async () => {
  useMemoryPersistence();
  resetLoginLimitForTests();
  const email = "locked@example.com";

  for (let index = 0; index < 8; index += 1) {
    await registerLoginFailure(email);
  }

  await assert.rejects(() => assertLoginAllowed(email), /LOGIN_LOCKED/);
  await clearLoginFailures(email);
  await assertLoginAllowed(email);
});

test("customers cannot treat foreign orders as their own", () => {
  const order = {
    id: "ord_x",
    publicNumber: "NP-1",
    ownerUserId: "usr_owner",
    analysisId: "anl_1",
    productCode: "integral-map",
    amountPyg: 250000,
    currency: "PYG",
    status: "PENDING_PAYMENT",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    paidAt: null,
    decidedByAdminId: null,
    decisionNote: null,
  } satisfies OrderRecord;

  assert.equal(canAccessOrder(order, "usr_owner", "customer"), true);
  assert.equal(canAccessOrder(order, "usr_other", "customer"), false);
  assert.equal(canAccessOrder(order, "usr_other", "admin"), true);
  assert.equal(canDownloadOrderPdf(order, "usr_owner", "customer"), false);

  const paid = { ...order, status: "PAID" as const, paidAt: new Date().toISOString() };
  assert.equal(canDownloadOrderPdf(paid, "usr_owner", "customer"), true);
  assert.equal(canDownloadOrderPdf(paid, "usr_other", "customer"), false);
  assert.equal(canDownloadOrderPdf(paid, "usr_other", "admin"), true);
});
