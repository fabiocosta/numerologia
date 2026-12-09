import { NextResponse } from "next/server";

import { getDatabaseUrl, query } from "@/lib/persistence/postgres";

export const dynamic = "force-dynamic";

/**
 * Liveness/readiness for Render health checks.
 * Does not expose connection strings, secrets, or internal errors.
 * Does not import the numerology engine (interface boundary).
 */
export async function GET() {
  let database: "up" | "down" | "unconfigured" = "unconfigured";

  if (getDatabaseUrl()) {
    try {
      await query("SELECT 1 AS ok");
      database = "up";
    } catch {
      database = "down";
    }
  }

  const ready = database === "up";
  return NextResponse.json(
    {
      status: ready ? "ok" : "degraded",
      database,
      environment: process.env.RENDER === "true" ? "render" : "local",
    },
    {
      status: ready ? 200 : 503,
      headers: {
        "Cache-Control": "no-store",
      },
    },
  );
}
