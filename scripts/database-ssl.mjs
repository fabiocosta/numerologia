/** Shared SSL resolution for migrate/create-admin against hosted Postgres. */

export function resolveDatabaseSsl(databaseUrl, env = process.env) {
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

  return { rejectUnauthorized: false };
}

export function clientSslOption(databaseUrl, env = process.env) {
  const ssl = resolveDatabaseSsl(databaseUrl, env);
  return ssl === false ? undefined : ssl;
}
