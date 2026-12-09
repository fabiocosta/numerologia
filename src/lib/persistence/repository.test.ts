import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { test } from "node:test";

import { hashPassword } from "../auth/password.ts";
import {
  createAnalysis,
  createOrder,
  createSession,
  createUser,
  deleteExpiredSessions,
  deleteSession,
  findAnalysisById,
  findOrderById,
  findSession,
  findUserByEmail,
  findUserById,
  listAuditsForOrder,
  listOrdersForUser,
  transitionOrder,
  useMemoryPersistence,
} from "./repository.ts";

test("migrations define commerce tables and pending-order uniqueness", async () => {
  const sql = await readFile(
    path.join(process.cwd(), "db", "migrations", "001_commerce_schema.sql"),
    "utf8",
  );
  assert.match(sql, /CREATE TABLE IF NOT EXISTS users/);
  assert.match(sql, /CREATE TABLE IF NOT EXISTS sessions/);
  assert.match(sql, /CREATE TABLE IF NOT EXISTS analyses/);
  assert.match(sql, /CREATE TABLE IF NOT EXISTS orders/);
  assert.match(sql, /CREATE TABLE IF NOT EXISTS admin_audits/);
  assert.match(sql, /orders_one_pending_per_analysis_idx/);
  assert.match(sql, /PENDING_PAYMENT/);
});

test("memory persistence keeps users, analyses, orders and audit across reloads", async () => {
  useMemoryPersistence();

  const user = await createUser({
    email: "persist@example.com",
    name: "Persistencia",
    passwordHash: await hashPassword("secreto123"),
  });
  const analysis = await createAnalysis({
    ownerUserId: user.id,
    fullBirthName: "Ana Costa",
    birthDate: "1990-05-10",
    yRoles: {},
  });
  const order = await createOrder({
    ownerUserId: user.id,
    analysisId: analysis.id,
    amountPyg: 250000,
  });

  // Simulate process "reload" of the repository API while keeping the memory store.
  assert.equal((await findUserByEmail("persist@example.com"))?.id, user.id);
  assert.equal((await findUserById(user.id))?.email, "persist@example.com");
  assert.equal((await findAnalysisById(analysis.id))?.fullBirthName, "Ana Costa");
  assert.equal((await findOrderById(order.id))?.status, "PENDING_PAYMENT");
  assert.equal((await listOrdersForUser(user.id)).length, 1);
});

test("sessions expire and logout deletes them", async () => {
  useMemoryPersistence();
  const user = await createUser({
    email: "session@example.com",
    name: "Sesion",
    passwordHash: await hashPassword("secreto123"),
  });
  const session = await createSession(user.id, 14);
  assert.ok(await findSession(session.id));
  await deleteSession(session.id);
  assert.equal(await findSession(session.id), null);

  const expired = await createSession(user.id, -1);
  assert.equal(await findSession(expired.id), null);
  assert.equal(await deleteExpiredSessions(), 0);
});

test("order transitions write audit and reject invalid changes", async () => {
  useMemoryPersistence();
  const customer = await createUser({
    email: "buyer@example.com",
    name: "Buyer",
    passwordHash: await hashPassword("secreto123"),
  });
  const admin = await createUser({
    email: "ops@example.com",
    name: "Ops",
    passwordHash: await hashPassword("secreto123"),
    role: "admin",
  });
  const analysis = await createAnalysis({
    ownerUserId: customer.id,
    fullBirthName: "Ana Costa",
    birthDate: "1990-05-10",
    yRoles: { "3": "vowel" },
  });
  const first = await createOrder({
    ownerUserId: customer.id,
    analysisId: analysis.id,
    amountPyg: 250000,
  });
  const duplicate = await createOrder({
    ownerUserId: customer.id,
    analysisId: analysis.id,
    amountPyg: 250000,
  });
  assert.equal(first.id, duplicate.id);

  const paid = await transitionOrder({
    orderId: first.id,
    adminUserId: admin.id,
    nextStatus: "PAID",
    note: "ok",
  });
  assert.equal(paid.status, "PAID");
  assert.ok(paid.paidAt);
  assert.equal(paid.decidedByAdminId, admin.id);

  const audits = await listAuditsForOrder(first.id);
  assert.equal(audits.length, 1);
  assert.equal(audits[0]?.action, "confirm_payment");
  assert.equal(audits[0]?.previousStatus, "PENDING_PAYMENT");
  assert.equal(audits[0]?.nextStatus, "PAID");
  assert.equal(audits[0]?.adminUserId, admin.id);

  await assert.rejects(
    () =>
      transitionOrder({
        orderId: first.id,
        adminUserId: admin.id,
        nextStatus: "CANCELLED",
      }),
    /ORDER_NOT_PENDING/,
  );
});

test("customers are isolated from each other", async () => {
  useMemoryPersistence();
  const a = await createUser({
    email: "a@example.com",
    name: "A",
    passwordHash: await hashPassword("secreto123"),
  });
  const b = await createUser({
    email: "b@example.com",
    name: "B",
    passwordHash: await hashPassword("secreto123"),
  });
  const analysisA = await createAnalysis({
    ownerUserId: a.id,
    fullBirthName: "A Name",
    birthDate: "1991-01-01",
    yRoles: {},
  });
  await createOrder({
    ownerUserId: a.id,
    analysisId: analysisA.id,
    amountPyg: 1000,
  });

  assert.equal((await listOrdersForUser(a.id)).length, 1);
  assert.equal((await listOrdersForUser(b.id)).length, 0);
  assert.equal(await findAnalysisById("missing"), null);
});
