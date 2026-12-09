import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { test } from "node:test";
import pg from "pg";

/**
 * Optional live PostgreSQL check. Skips when DATABASE_URL is absent or unreachable
 * so CI and local unit runs stay independent of Docker.
 */
test("optional postgres: migrations apply and data survive reconnect", async (t) => {
  const databaseUrl = process.env.DATABASE_URL?.trim();
  if (!databaseUrl) {
    t.skip("DATABASE_URL not set");
    return;
  }

  const client = new pg.Client({ connectionString: databaseUrl });
  try {
    await client.connect();
  } catch {
    t.skip("PostgreSQL unreachable");
    return;
  }

  try {
    const sql = await readFile(
      path.join(process.cwd(), "db", "migrations", "001_commerce_schema.sql"),
      "utf8",
    );
    await client.query(sql);

    const marker = `usr_it_${Date.now()}`;
    await client.query(
      `INSERT INTO users (id, email, name, password_hash, role)
       VALUES ($1, $2, 'Integration', 'hash', 'customer')
       ON CONFLICT (id) DO NOTHING`,
      [marker, `${marker}@example.com`],
    );

    await client.end();

    const again = new pg.Client({ connectionString: databaseUrl });
    await again.connect();
    const found = await again.query(`SELECT id FROM users WHERE id = $1`, [marker]);
    assert.equal(found.rowCount, 1);
    await again.query(`DELETE FROM users WHERE id = $1`, [marker]);
    await again.end();
  } catch (error) {
    try {
      await client.end();
    } catch {
      // already closed
    }
    throw error;
  }
});
