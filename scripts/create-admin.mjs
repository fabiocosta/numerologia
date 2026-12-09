import { readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { randomBytes } from "node:crypto";
import pg from "pg";

import { clientSslOption } from "./database-ssl.mjs";

const bcrypt = await import("bcryptjs");

const __dirname = path.dirname(fileURLToPath(import.meta.url));

async function readDotEnv() {
  try {
    const raw = await readFile(path.join(__dirname, "..", ".env"), "utf8");
    for (const line of raw.split(/\r?\n/)) {
      const trimmed = line.trim();
      if (!trimmed || trimmed.startsWith("#") || !trimmed.includes("=")) {
        continue;
      }
      const index = trimmed.indexOf("=");
      const key = trimmed.slice(0, index).trim();
      const value = trimmed.slice(index + 1).trim();
      if (!(key in process.env)) {
        process.env[key] = value;
      }
    }
  } catch {
    // optional
  }
}

await readDotEnv();

const databaseUrl = process.env.DATABASE_URL;
const email = (process.env.ADMIN_EMAIL ?? "").trim().toLowerCase();
const password = process.env.ADMIN_PASSWORD ?? "";
const name = (process.env.ADMIN_NAME ?? "Administrador").trim();

if (!databaseUrl || !email || !password) {
  console.error("DATABASE_URL, ADMIN_EMAIL and ADMIN_PASSWORD are required.");
  process.exit(1);
}

if (password.length < 8) {
  console.error("ADMIN_PASSWORD must have at least 8 characters.");
  process.exit(1);
}

const client = new pg.Client({
  connectionString: databaseUrl,
  ssl: clientSslOption(databaseUrl),
});
await client.connect();

try {
  const existing = await client.query(`SELECT id, role FROM users WHERE email = $1`, [email]);
  if ((existing.rowCount ?? 0) > 0) {
    await client.query(`UPDATE users SET role = 'admin', name = $2 WHERE email = $1`, [
      email,
      name,
    ]);
    console.log(`Updated existing user to admin: ${email}`);
  } else {
    const id = `usr_${randomBytes(8).toString("hex")}`;
    const passwordHash = await bcrypt.hash(password, 12);
    await client.query(
      `INSERT INTO users (id, email, name, password_hash, role, created_at)
       VALUES ($1, $2, $3, $4, 'admin', NOW())`,
      [id, email, name, passwordHash],
    );
    console.log(`Created admin: ${email}`);
  }
} finally {
  await client.end();
}
