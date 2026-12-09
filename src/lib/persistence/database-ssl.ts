/**
 * Render Postgres (and most hosted Postgres) requires TLS.
 * Local Docker Compose does not. Prefer explicit DATABASE_SSL or sslmode in DATABASE_URL.
 */

export type PgSslConfig = false | { rejectUnauthorized: boolean };

export function resolveDatabaseSsl(
  databaseUrl: string | null | undefined,
  env: Record<string, string | undefined> = process.env,
): PgSslConfig {
  if (env.DATABASE_SSL === "disable") {
    return false;
  }

  const url = databaseUrl ?? "";
  const required =
    env.DATABASE_SSL === "require" ||
    env.RENDER === "true" ||
    /[?&]sslmode=require\b/i.test(url);

  if (!required) {
    return false;
  }

  // Render managed certs: verify-full is not always usable on internal URLs.
  return { rejectUnauthorized: false };
}
