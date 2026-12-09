import assert from "node:assert/strict";
import { test } from "node:test";

import { resolveDatabaseSsl } from "./database-ssl.ts";

test("local docker URLs stay without SSL by default", () => {
  assert.equal(
    resolveDatabaseSsl("postgresql://numerologia:x@localhost:5433/numerologia", {}),
    false,
  );
});

test("DATABASE_SSL=require enables TLS", () => {
  const ssl = resolveDatabaseSsl("postgresql://x", { DATABASE_SSL: "require" });
  assert.deepEqual(ssl, { rejectUnauthorized: false });
});

test("RENDER=true enables TLS", () => {
  const ssl = resolveDatabaseSsl("postgresql://x", { RENDER: "true" });
  assert.deepEqual(ssl, { rejectUnauthorized: false });
});

test("sslmode=require in the URL enables TLS", () => {
  const ssl = resolveDatabaseSsl("postgresql://x/db?sslmode=require", {});
  assert.deepEqual(ssl, { rejectUnauthorized: false });
});

test("DATABASE_SSL=disable wins over RENDER", () => {
  assert.equal(
    resolveDatabaseSsl("postgresql://x?sslmode=require", {
      DATABASE_SSL: "disable",
      RENDER: "true",
    }),
    false,
  );
});
