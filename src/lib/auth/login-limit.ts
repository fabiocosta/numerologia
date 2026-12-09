/**
 * Simple login throttle. Uses PostgreSQL when available, memory otherwise.
 * Limits consecutive failures per email to reduce password guessing.
 */

import {
  getDatabaseUrl,
  query,
  queryOne,
} from "../persistence/postgres";

const WINDOW_MS = 15 * 60 * 1000;
const MAX_FAILURES = 8;
const LOCK_MS = 15 * 60 * 1000;

type AttemptRow = {
  key: string;
  fail_count: number;
  window_started_at: string;
  locked_until: string | null;
};

type MemoryAttempt = {
  failCount: number;
  windowStartedAt: number;
  lockedUntil: number | null;
};

const memoryAttempts = new Map<string, MemoryAttempt>();

function persistenceIsMemory(): boolean {
  return process.env.PERSISTENCE_MODE === "memory" || !getDatabaseUrl();
}

// When tests force memory mode, never touch PostgreSQL login_attempts.

export async function assertLoginAllowed(email: string): Promise<void> {
  const key = email.trim().toLowerCase();
  const now = Date.now();

  if (persistenceIsMemory()) {
    const current = memoryAttempts.get(key);
    if (current?.lockedUntil && current.lockedUntil > now) {
      throw new Error("LOGIN_LOCKED");
    }
    return;
  }

  const row = await queryOne<AttemptRow>(
    `SELECT key, fail_count, window_started_at::text, locked_until::text
     FROM login_attempts WHERE key = $1`,
    [key],
  );
  if (row?.locked_until && Date.parse(row.locked_until) > now) {
    throw new Error("LOGIN_LOCKED");
  }
}

export async function registerLoginFailure(email: string): Promise<void> {
  const key = email.trim().toLowerCase();
  const now = Date.now();

  if (persistenceIsMemory()) {
    const current = memoryAttempts.get(key);
    if (!current || now - current.windowStartedAt > WINDOW_MS) {
      memoryAttempts.set(key, {
        failCount: 1,
        windowStartedAt: now,
        lockedUntil: null,
      });
      return;
    }
    const failCount = current.failCount + 1;
    memoryAttempts.set(key, {
      failCount,
      windowStartedAt: current.windowStartedAt,
      lockedUntil: failCount >= MAX_FAILURES ? now + LOCK_MS : null,
    });
    return;
  }

  const row = await queryOne<AttemptRow>(
    `SELECT key, fail_count, window_started_at::text, locked_until::text
     FROM login_attempts WHERE key = $1`,
    [key],
  );

  if (!row || now - Date.parse(row.window_started_at) > WINDOW_MS) {
    await query(
      `INSERT INTO login_attempts (key, fail_count, window_started_at, locked_until)
       VALUES ($1, 1, NOW(), NULL)
       ON CONFLICT (key) DO UPDATE
       SET fail_count = 1, window_started_at = NOW(), locked_until = NULL`,
      [key],
    );
    return;
  }

  const failCount = row.fail_count + 1;
  await query(
    `UPDATE login_attempts
     SET fail_count = $2,
         locked_until = CASE WHEN $2 >= $3 THEN NOW() + ($4 || ' milliseconds')::interval ELSE NULL END
     WHERE key = $1`,
    [key, failCount, MAX_FAILURES, String(LOCK_MS)],
  );
}

export async function clearLoginFailures(email: string): Promise<void> {
  const key = email.trim().toLowerCase();
  if (persistenceIsMemory()) {
    memoryAttempts.delete(key);
    return;
  }
  await query(`DELETE FROM login_attempts WHERE key = $1`, [key]);
}

/** Test helper */
export function resetLoginLimitForTests(): void {
  memoryAttempts.clear();
}
