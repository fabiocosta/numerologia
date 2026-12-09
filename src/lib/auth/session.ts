import { SignJWT, jwtVerify } from "jose";
import { cookies } from "next/headers";

import type { AccountRecord } from "@/domains/commerce/types";
import { toPublicAccount, type PublicAccount } from "@/lib/auth/public-account";
import {
  createSession,
  deleteExpiredSessions,
  deleteSession,
  ensureBootstrapAdmin,
  findSession,
  findUserById,
} from "@/lib/persistence/repository";

const COOKIE_NAME = "numerologia_session";

export type { PublicAccount };
export { toPublicAccount };

function authSecret(): Uint8Array {
  const secret = process.env.AUTH_SECRET?.trim();
  if (!secret) {
    if (process.env.NODE_ENV === "production") {
      throw new Error("AUTH_SECRET is required in production.");
    }
    return new TextEncoder().encode("dev-only-change-me-numerologia-paraguay");
  }
  if (process.env.NODE_ENV === "production" && secret.length < 32) {
    throw new Error("AUTH_SECRET must be at least 32 characters in production.");
  }
  return new TextEncoder().encode(secret);
}

export async function createUserSession(userId: string): Promise<void> {
  await deleteExpiredSessions();
  const session = await createSession(userId);
  const token = await new SignJWT({ sid: session.id, uid: userId })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime("14d")
    .sign(authSecret());

  const jar = await cookies();
  jar.set(COOKIE_NAME, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 14 * 24 * 60 * 60,
  });
}

export async function clearUserSession(): Promise<void> {
  const jar = await cookies();
  const token = jar.get(COOKIE_NAME)?.value;
  if (token) {
    try {
      const { payload } = await jwtVerify(token, authSecret());
      const sid = typeof payload.sid === "string" ? payload.sid : null;
      if (sid) {
        await deleteSession(sid);
      }
    } catch {
      // Ignore invalid tokens on logout.
    }
  }
  jar.delete(COOKIE_NAME);
}

export async function getCurrentUser(): Promise<AccountRecord | null> {
  await ensureBootstrapAdmin();
  const jar = await cookies();
  const token = jar.get(COOKIE_NAME)?.value;
  if (!token) {
    return null;
  }

  try {
    const { payload } = await jwtVerify(token, authSecret());
    const sid = typeof payload.sid === "string" ? payload.sid : null;
    const uid = typeof payload.uid === "string" ? payload.uid : null;
    if (!sid || !uid) {
      return null;
    }
    const session = await findSession(sid);
    if (!session || session.userId !== uid) {
      return null;
    }
    return findUserById(uid);
  } catch {
    return null;
  }
}

export async function requireUser(): Promise<AccountRecord> {
  const user = await getCurrentUser();
  if (!user) {
    throw new Error("UNAUTHENTICATED");
  }
  return user;
}

export async function requireAdmin(): Promise<AccountRecord> {
  const user = await requireUser();
  if (user.role !== "admin") {
    throw new Error("FORBIDDEN");
  }
  return user;
}
