import { randomUUID } from "node:crypto";

import type {
  AccountRecord,
  AdminAuditRecord,
  AnalysisRecord,
  OrderRecord,
  OrderStatus,
  SessionRecord,
  UserRole,
} from "@/domains/commerce/types";

import {
  getMemoryStore,
  resetMemoryStore,
  setMemoryStore,
  type CommerceStoreData,
} from "./memory-store";
import { getDatabaseUrl, query, queryOne, withTransaction } from "./postgres";

export type PersistenceMode = "postgres" | "memory";

let forcedMode: PersistenceMode | null = null;

export function useMemoryPersistence(): void {
  forcedMode = "memory";
  process.env.PERSISTENCE_MODE = "memory";
  resetMemoryStore();
}

export function usePostgresPersistence(): void {
  forcedMode = "postgres";
  process.env.PERSISTENCE_MODE = "postgres";
}

export function getPersistenceMode(): PersistenceMode {
  if (forcedMode) {
    return forcedMode;
  }
  if (process.env.PERSISTENCE_MODE === "memory") {
    return "memory";
  }
  if (getDatabaseUrl()) {
    return "postgres";
  }
  // next build may evaluate modules without a live database
  if (process.env.NEXT_PHASE === "phase-production-build") {
    return "memory";
  }
  throw new Error(
    "DATABASE_URL is required for application persistence. Use PERSISTENCE_MODE=memory only in tests.",
  );
}

export function createId(prefix: string): string {
  return `${prefix}_${randomUUID().replace(/-/g, "").slice(0, 16)}`;
}

function iso(value: Date | string): string {
  return typeof value === "string" ? new Date(value).toISOString() : value.toISOString();
}

type UserRow = {
  id: string;
  email: string;
  name: string;
  password_hash: string;
  role: UserRole;
  created_at: Date | string;
};

type SessionRow = {
  id: string;
  user_id: string;
  created_at: Date | string;
  expires_at: Date | string;
};

type AnalysisRow = {
  id: string;
  owner_user_id: string;
  full_birth_name: string;
  birth_date: string;
  y_roles: Record<string, "vowel" | "consonant"> | string;
  kind: "demonstration";
  created_at: Date | string;
};

type OrderRow = {
  id: string;
  public_number: string;
  owner_user_id: string;
  analysis_id: string;
  product_code: "integral-map";
  amount_pyg: number;
  currency: "PYG";
  status: OrderStatus;
  created_at: Date | string;
  updated_at: Date | string;
  paid_at: Date | string | null;
  decided_by_admin_id: string | null;
  decision_note: string | null;
};

function mapUser(row: UserRow): AccountRecord {
  return {
    id: row.id,
    email: row.email,
    name: row.name,
    passwordHash: row.password_hash,
    role: row.role,
    createdAt: iso(row.created_at),
  };
}

function mapSession(row: SessionRow): SessionRecord {
  return {
    id: row.id,
    userId: row.user_id,
    createdAt: iso(row.created_at),
    expiresAt: iso(row.expires_at),
  };
}

function mapAnalysis(row: AnalysisRow): AnalysisRecord {
  const yRoles =
    typeof row.y_roles === "string" ? (JSON.parse(row.y_roles) as AnalysisRecord["yRoles"]) : row.y_roles;
  return {
    id: row.id,
    ownerUserId: row.owner_user_id,
    fullBirthName: row.full_birth_name,
    birthDate: row.birth_date,
    yRoles,
    kind: "demonstration",
    createdAt: iso(row.created_at),
  };
}

function mapOrder(row: OrderRow): OrderRecord {
  return {
    id: row.id,
    publicNumber: row.public_number,
    ownerUserId: row.owner_user_id,
    analysisId: row.analysis_id,
    productCode: "integral-map",
    amountPyg: row.amount_pyg,
    currency: "PYG",
    status: row.status,
    createdAt: iso(row.created_at),
    updatedAt: iso(row.updated_at),
    paidAt: row.paid_at ? iso(row.paid_at) : null,
    decidedByAdminId: row.decided_by_admin_id,
    decisionNote: row.decision_note,
  };
}

async function readMemory(): Promise<CommerceStoreData> {
  return structuredClone(getMemoryStore());
}

async function writeMemory(data: CommerceStoreData): Promise<void> {
  setMemoryStore(structuredClone(data));
}

export async function findUserByEmail(email: string): Promise<AccountRecord | null> {
  const normalized = email.trim().toLowerCase();
  if (getPersistenceMode() === "memory") {
    const store = await readMemory();
    return store.users.find((user) => user.email === normalized) ?? null;
  }
  const row = await queryOne<UserRow>(
    `SELECT id, email, name, password_hash, role, created_at
     FROM users WHERE email = $1`,
    [normalized],
  );
  return row ? mapUser(row) : null;
}

export async function findUserById(id: string): Promise<AccountRecord | null> {
  if (getPersistenceMode() === "memory") {
    const store = await readMemory();
    return store.users.find((user) => user.id === id) ?? null;
  }
  const row = await queryOne<UserRow>(
    `SELECT id, email, name, password_hash, role, created_at
     FROM users WHERE id = $1`,
    [id],
  );
  return row ? mapUser(row) : null;
}

export async function createUser(input: {
  email: string;
  name: string;
  passwordHash: string;
  role?: UserRole;
}): Promise<AccountRecord> {
  const email = input.email.trim().toLowerCase();
  const existing = await findUserByEmail(email);
  if (existing) {
    throw new Error("EMAIL_TAKEN");
  }

  const user: AccountRecord = {
    id: createId("usr"),
    email,
    name: input.name.trim(),
    passwordHash: input.passwordHash,
    role: input.role ?? "customer",
    createdAt: new Date().toISOString(),
  };

  if (getPersistenceMode() === "memory") {
    const store = await readMemory();
    store.users.push(user);
    await writeMemory(store);
    return user;
  }

  await query(
    `INSERT INTO users (id, email, name, password_hash, role, created_at)
     VALUES ($1, $2, $3, $4, $5, $6::timestamptz)`,
    [user.id, user.email, user.name, user.passwordHash, user.role, user.createdAt],
  );
  return user;
}

export async function createSession(userId: string, days = 14): Promise<SessionRecord> {
  const now = Date.now();
  const session: SessionRecord = {
    id: createId("ses"),
    userId,
    createdAt: new Date(now).toISOString(),
    expiresAt: new Date(now + days * 24 * 60 * 60 * 1000).toISOString(),
  };

  if (getPersistenceMode() === "memory") {
    const store = await readMemory();
    store.sessions.push(session);
    await writeMemory(store);
    return session;
  }

  await query(
    `INSERT INTO sessions (id, user_id, created_at, expires_at)
     VALUES ($1, $2, $3::timestamptz, $4::timestamptz)`,
    [session.id, session.userId, session.createdAt, session.expiresAt],
  );
  return session;
}

export async function findSession(sessionId: string): Promise<SessionRecord | null> {
  if (getPersistenceMode() === "memory") {
    const store = await readMemory();
    const session = store.sessions.find((item) => item.id === sessionId) ?? null;
    if (!session) {
      return null;
    }
    if (Date.parse(session.expiresAt) < Date.now()) {
      store.sessions = store.sessions.filter((item) => item.id !== sessionId);
      await writeMemory(store);
      return null;
    }
    return session;
  }

  const row = await queryOne<SessionRow>(
    `SELECT id, user_id, created_at, expires_at FROM sessions WHERE id = $1`,
    [sessionId],
  );
  if (!row) {
    return null;
  }
  const session = mapSession(row);
  if (Date.parse(session.expiresAt) < Date.now()) {
    await deleteSession(sessionId);
    return null;
  }
  return session;
}

export async function deleteSession(sessionId: string): Promise<void> {
  if (getPersistenceMode() === "memory") {
    const store = await readMemory();
    store.sessions = store.sessions.filter((item) => item.id !== sessionId);
    await writeMemory(store);
    return;
  }
  await query(`DELETE FROM sessions WHERE id = $1`, [sessionId]);
}

export async function deleteExpiredSessions(): Promise<number> {
  if (getPersistenceMode() === "memory") {
    const store = await readMemory();
    const before = store.sessions.length;
    const now = Date.now();
    store.sessions = store.sessions.filter((item) => Date.parse(item.expiresAt) >= now);
    await writeMemory(store);
    return before - store.sessions.length;
  }
  const rows = await query<{ count: string }>(
    `WITH deleted AS (
       DELETE FROM sessions WHERE expires_at < NOW() RETURNING 1
     )
     SELECT COUNT(*)::text AS count FROM deleted`,
  );
  return Number(rows[0]?.count ?? 0);
}

export async function createAnalysis(input: {
  ownerUserId: string;
  fullBirthName: string;
  birthDate: string;
  yRoles: Record<string, "vowel" | "consonant">;
}): Promise<AnalysisRecord> {
  const analysis: AnalysisRecord = {
    id: createId("anl"),
    ownerUserId: input.ownerUserId,
    fullBirthName: input.fullBirthName.trim(),
    birthDate: input.birthDate,
    yRoles: input.yRoles,
    kind: "demonstration",
    createdAt: new Date().toISOString(),
  };

  if (getPersistenceMode() === "memory") {
    const store = await readMemory();
    store.analyses.push(analysis);
    await writeMemory(store);
    return analysis;
  }

  await query(
    `INSERT INTO analyses (id, owner_user_id, full_birth_name, birth_date, y_roles, kind, created_at)
     VALUES ($1, $2, $3, $4, $5::jsonb, $6, $7::timestamptz)`,
    [
      analysis.id,
      analysis.ownerUserId,
      analysis.fullBirthName,
      analysis.birthDate,
      JSON.stringify(analysis.yRoles),
      analysis.kind,
      analysis.createdAt,
    ],
  );
  return analysis;
}

export async function findAnalysisById(id: string): Promise<AnalysisRecord | null> {
  if (getPersistenceMode() === "memory") {
    const store = await readMemory();
    return store.analyses.find((item) => item.id === id) ?? null;
  }
  const row = await queryOne<AnalysisRow>(
    `SELECT id, owner_user_id, full_birth_name, birth_date, y_roles, kind, created_at
     FROM analyses WHERE id = $1`,
    [id],
  );
  return row ? mapAnalysis(row) : null;
}

export async function listAnalysesForUser(userId: string): Promise<AnalysisRecord[]> {
  if (getPersistenceMode() === "memory") {
    const store = await readMemory();
    return store.analyses.filter((item) => item.ownerUserId === userId);
  }
  const rows = await query<AnalysisRow>(
    `SELECT id, owner_user_id, full_birth_name, birth_date, y_roles, kind, created_at
     FROM analyses WHERE owner_user_id = $1 ORDER BY created_at DESC`,
    [userId],
  );
  return rows.map(mapAnalysis);
}

export async function findOpenOrderForAnalysis(
  userId: string,
  analysisId: string,
): Promise<OrderRecord | null> {
  if (getPersistenceMode() === "memory") {
    const store = await readMemory();
    return (
      store.orders.find(
        (order) =>
          order.ownerUserId === userId &&
          order.analysisId === analysisId &&
          order.status === "PENDING_PAYMENT",
      ) ?? null
    );
  }
  const row = await queryOne<OrderRow>(
    `SELECT id, public_number, owner_user_id, analysis_id, product_code, amount_pyg, currency,
            status, created_at, updated_at, paid_at, decided_by_admin_id, decision_note
     FROM orders
     WHERE owner_user_id = $1 AND analysis_id = $2 AND status = 'PENDING_PAYMENT'
     LIMIT 1`,
    [userId, analysisId],
  );
  return row ? mapOrder(row) : null;
}

export async function createOrder(input: {
  ownerUserId: string;
  analysisId: string;
  amountPyg: number;
}): Promise<OrderRecord> {
  const open = await findOpenOrderForAnalysis(input.ownerUserId, input.analysisId);
  if (open) {
    return open;
  }

  const now = new Date().toISOString();
  const order: OrderRecord = {
    id: createId("ord"),
    publicNumber: `NP-${Date.now().toString().slice(-8)}`,
    ownerUserId: input.ownerUserId,
    analysisId: input.analysisId,
    productCode: "integral-map",
    amountPyg: input.amountPyg,
    currency: "PYG",
    status: "PENDING_PAYMENT",
    createdAt: now,
    updatedAt: now,
    paidAt: null,
    decidedByAdminId: null,
    decisionNote: null,
  };

  if (getPersistenceMode() === "memory") {
    const store = await readMemory();
    store.orders.push(order);
    await writeMemory(store);
    return order;
  }

  try {
    await query(
      `INSERT INTO orders (
         id, public_number, owner_user_id, analysis_id, product_code, amount_pyg, currency,
         status, created_at, updated_at, paid_at, decided_by_admin_id, decision_note
       ) VALUES (
         $1, $2, $3, $4, $5, $6, $7, $8, $9::timestamptz, $10::timestamptz, NULL, NULL, NULL
       )`,
      [
        order.id,
        order.publicNumber,
        order.ownerUserId,
        order.analysisId,
        order.productCode,
        order.amountPyg,
        order.currency,
        order.status,
        order.createdAt,
        order.updatedAt,
      ],
    );
    return order;
  } catch (error) {
    const code = typeof error === "object" && error && "code" in error ? String(error.code) : "";
    if (code === "23505") {
      const again = await findOpenOrderForAnalysis(input.ownerUserId, input.analysisId);
      if (again) {
        return again;
      }
    }
    throw error;
  }
}

export async function findOrderById(id: string): Promise<OrderRecord | null> {
  if (getPersistenceMode() === "memory") {
    const store = await readMemory();
    return store.orders.find((item) => item.id === id) ?? null;
  }
  const row = await queryOne<OrderRow>(
    `SELECT id, public_number, owner_user_id, analysis_id, product_code, amount_pyg, currency,
            status, created_at, updated_at, paid_at, decided_by_admin_id, decision_note
     FROM orders WHERE id = $1`,
    [id],
  );
  return row ? mapOrder(row) : null;
}

export async function listOrdersForUser(userId: string): Promise<OrderRecord[]> {
  if (getPersistenceMode() === "memory") {
    const store = await readMemory();
    return store.orders
      .filter((item) => item.ownerUserId === userId)
      .sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  }
  const rows = await query<OrderRow>(
    `SELECT id, public_number, owner_user_id, analysis_id, product_code, amount_pyg, currency,
            status, created_at, updated_at, paid_at, decided_by_admin_id, decision_note
     FROM orders WHERE owner_user_id = $1 ORDER BY created_at DESC`,
    [userId],
  );
  return rows.map(mapOrder);
}

export async function listOrders(filter?: {
  status?: OrderStatus;
}): Promise<OrderRecord[]> {
  if (getPersistenceMode() === "memory") {
    const store = await readMemory();
    const rows = filter?.status
      ? store.orders.filter((item) => item.status === filter.status)
      : [...store.orders];
    return rows.sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  }

  if (filter?.status) {
    const rows = await query<OrderRow>(
      `SELECT id, public_number, owner_user_id, analysis_id, product_code, amount_pyg, currency,
              status, created_at, updated_at, paid_at, decided_by_admin_id, decision_note
       FROM orders WHERE status = $1 ORDER BY created_at DESC`,
      [filter.status],
    );
    return rows.map(mapOrder);
  }

  const rows = await query<OrderRow>(
    `SELECT id, public_number, owner_user_id, analysis_id, product_code, amount_pyg, currency,
            status, created_at, updated_at, paid_at, decided_by_admin_id, decision_note
     FROM orders ORDER BY created_at DESC`,
  );
  return rows.map(mapOrder);
}

export async function transitionOrder(input: {
  orderId: string;
  adminUserId: string;
  nextStatus: Exclude<OrderStatus, "PENDING_PAYMENT">;
  note?: string;
}): Promise<OrderRecord> {
  const action =
    input.nextStatus === "PAID"
      ? "confirm_payment"
      : input.nextStatus === "PAYMENT_REJECTED"
        ? "reject_payment"
        : "cancel_order";
  const note = input.note?.trim() || null;
  const updatedAt = new Date().toISOString();
  const paidAt = input.nextStatus === "PAID" ? updatedAt : null;
  const auditId = createId("aud");

  if (getPersistenceMode() === "memory") {
    const store = await readMemory();
    const order = store.orders.find((item) => item.id === input.orderId);
    if (!order) {
      throw new Error("ORDER_NOT_FOUND");
    }
    if (order.status !== "PENDING_PAYMENT") {
      throw new Error("ORDER_NOT_PENDING");
    }
    const previousStatus = order.status;
    order.status = input.nextStatus;
    order.updatedAt = updatedAt;
    order.decidedByAdminId = input.adminUserId;
    order.decisionNote = note;
    order.paidAt = paidAt;
    const audit: AdminAuditRecord = {
      id: auditId,
      orderId: order.id,
      adminUserId: input.adminUserId,
      action,
      previousStatus,
      nextStatus: input.nextStatus,
      createdAt: updatedAt,
      note,
    };
    store.audits.push(audit);
    await writeMemory(store);
    return order;
  }

  return withTransaction(async (client) => {
    const current = await client.query<OrderRow>(
      `SELECT id, public_number, owner_user_id, analysis_id, product_code, amount_pyg, currency,
              status, created_at, updated_at, paid_at, decided_by_admin_id, decision_note
       FROM orders WHERE id = $1 FOR UPDATE`,
      [input.orderId],
    );
    const row = current.rows[0];
    if (!row) {
      throw new Error("ORDER_NOT_FOUND");
    }
    if (row.status !== "PENDING_PAYMENT") {
      throw new Error("ORDER_NOT_PENDING");
    }
    const previousStatus = row.status;

    await client.query(
      `UPDATE orders
       SET status = $2,
           updated_at = $3::timestamptz,
           paid_at = $4::timestamptz,
           decided_by_admin_id = $5,
           decision_note = $6
       WHERE id = $1`,
      [input.orderId, input.nextStatus, updatedAt, paidAt, input.adminUserId, note],
    );

    await client.query(
      `INSERT INTO admin_audits (
         id, order_id, admin_user_id, action, previous_status, next_status, created_at, note
       ) VALUES ($1, $2, $3, $4, $5, $6, $7::timestamptz, $8)`,
      [
        auditId,
        input.orderId,
        input.adminUserId,
        action,
        previousStatus,
        input.nextStatus,
        updatedAt,
        note,
      ],
    );

    const updated = await client.query<OrderRow>(
      `SELECT id, public_number, owner_user_id, analysis_id, product_code, amount_pyg, currency,
              status, created_at, updated_at, paid_at, decided_by_admin_id, decision_note
       FROM orders WHERE id = $1`,
      [input.orderId],
    );
    return mapOrder(updated.rows[0]!);
  });
}

export async function listAuditsForOrder(orderId: string): Promise<AdminAuditRecord[]> {
  if (getPersistenceMode() === "memory") {
    const store = await readMemory();
    return store.audits
      .filter((item) => item.orderId === orderId)
      .sort((a, b) => a.createdAt.localeCompare(b.createdAt));
  }

  const rows = await query<{
    id: string;
    order_id: string;
    admin_user_id: string;
    action: AdminAuditRecord["action"];
    previous_status: string;
    next_status: string;
    created_at: Date | string;
    note: string | null;
  }>(
    `SELECT id, order_id, admin_user_id, action, previous_status, next_status, created_at, note
     FROM admin_audits WHERE order_id = $1 ORDER BY created_at ASC`,
    [orderId],
  );

  return rows.map((row) => ({
    id: row.id,
    orderId: row.order_id,
    adminUserId: row.admin_user_id,
    action: row.action,
    previousStatus: row.previous_status as OrderStatus,
    nextStatus: row.next_status as OrderStatus,
    createdAt: iso(row.created_at),
    note: row.note,
  }));
}

export async function ensureBootstrapAdmin(): Promise<void> {
  const email = (process.env.ADMIN_EMAIL ?? "").trim().toLowerCase();
  const password = process.env.ADMIN_PASSWORD ?? "";
  if (!email || !password) {
    return;
  }

  const existing = await findUserByEmail(email);
  if (existing) {
    if (existing.role === "admin") {
      return;
    }
    if (getPersistenceMode() === "memory") {
      const store = await readMemory();
      const user = store.users.find((item) => item.id === existing.id);
      if (user) {
        user.role = "admin";
        await writeMemory(store);
      }
      return;
    }
    await query(`UPDATE users SET role = 'admin' WHERE id = $1`, [existing.id]);
    return;
  }

  const { hashPassword } = await import("@/lib/auth/password");
  await createUser({
    email,
    name: "Administrador",
    passwordHash: await hashPassword(password),
    role: "admin",
  });
}

