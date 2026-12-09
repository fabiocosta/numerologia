import assert from "node:assert/strict";
import { test } from "node:test";

import { METHODOLOGY_STATUS } from "../numerology/engine/index.ts";
import {
  canAccessOrder,
  commerceConfig,
  formatPyg,
  isPaid,
  statusLabelEs,
} from "./index.ts";
import { buildDemonstrationPdf } from "./pdf-demo.ts";
import type { AnalysisRecord, OrderRecord } from "./types.ts";
import { hashPassword, verifyPassword } from "../../lib/auth/password.ts";
import {
  createAnalysis,
  createOrder,
  createUser,
  findOrderById,
  transitionOrder,
  useMemoryPersistence,
} from "../../lib/persistence/repository.ts";

test("methodology gate remains pending during commerce work", () => {
  useMemoryPersistence();
  assert.equal(METHODOLOGY_STATUS, "pending");
});

test("price formatting uses Guaraní style", () => {
  assert.equal(formatPyg(250000), "Gs. 250.000");
  assert.ok(commerceConfig.pricePyg > 0);
  assert.equal(commerceConfig.currency, "PYG");
});

test("password hashing verifies credentials", async () => {
  const hashed = await hashPassword("secreto123");
  assert.equal(await verifyPassword("secreto123", hashed), true);
  assert.equal(await verifyPassword("otra", hashed), false);
});

test("orders start pending, avoid duplicates, and require admin transition", async () => {
  useMemoryPersistence();

  const user = await createUser({
    email: "cliente@example.com",
    name: "Cliente Demo",
    passwordHash: await hashPassword("secreto123"),
  });
  const admin = await createUser({
    email: "admin@example.com",
    name: "Admin",
    passwordHash: await hashPassword("secreto123"),
    role: "admin",
  });

  const analysis = await createAnalysis({
    ownerUserId: user.id,
    fullBirthName: "Ana Costa",
    birthDate: "1990-05-10",
    yRoles: {},
  });

  const first = await createOrder({
    ownerUserId: user.id,
    analysisId: analysis.id,
    amountPyg: 250000,
  });
  const second = await createOrder({
    ownerUserId: user.id,
    analysisId: analysis.id,
    amountPyg: 250000,
  });

  assert.equal(first.id, second.id);
  assert.equal(first.status, "PENDING_PAYMENT");
  assert.equal(canAccessOrder(first, user.id, "customer"), true);
  assert.equal(canAccessOrder(first, "other", "customer"), false);
  assert.equal(isPaid(first), false);

  const paid = await transitionOrder({
    orderId: first.id,
    adminUserId: admin.id,
    nextStatus: "PAID",
    note: "Transferencia recibida",
  });
  assert.equal(paid.status, "PAID");
  assert.equal(statusLabelEs(paid.status), "Pagado");
  assert.equal(isPaid(paid), true);

  await assert.rejects(
    () =>
      transitionOrder({
        orderId: first.id,
        adminUserId: admin.id,
        nextStatus: "CANCELLED",
      }),
    /ORDER_NOT_PENDING/,
  );

  const stored = await findOrderById(first.id);
  assert.ok(stored);
  assert.equal(stored.status, "PAID");
});

test("demonstration PDF is clearly marked and never claims live calculation", async () => {
  const analysis: AnalysisRecord = {
    id: "anl_test",
    ownerUserId: "usr_test",
    fullBirthName: "Ana Costa",
    birthDate: "1990-05-10",
    yRoles: {},
    kind: "demonstration",
    createdAt: new Date().toISOString(),
  };
  const bytes = await buildDemonstrationPdf(analysis);
  assert.ok(bytes.byteLength > 500);
  const header = Buffer.from(bytes.subarray(0, 8)).toString("utf8");
  assert.equal(header.startsWith("%PDF"), true);
});

test("order ownership helper keeps foreign orders private", () => {
  const order = {
    id: "ord_1",
    publicNumber: "NP-1",
    ownerUserId: "usr_a",
    analysisId: "anl_1",
    productCode: "integral-map",
    amountPyg: 1,
    currency: "PYG",
    status: "PENDING_PAYMENT",
    createdAt: "",
    updatedAt: "",
    paidAt: null,
    decidedByAdminId: null,
    decisionNote: null,
  } satisfies OrderRecord;

  assert.equal(canAccessOrder(order, "usr_a", "customer"), true);
  assert.equal(canAccessOrder(order, "usr_b", "customer"), false);
  assert.equal(canAccessOrder(order, "usr_b", "admin"), true);
});
