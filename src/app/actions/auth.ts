"use server";

import { redirect } from "next/navigation";

import { toPublicAccount } from "@/lib/auth/public-account";
import { clearUserSession, createUserSession, getCurrentUser } from "@/lib/auth/session";
import {
  assertLoginAllowed,
  clearLoginFailures,
  registerLoginFailure,
} from "@/lib/auth/login-limit";
import { hashPassword, verifyPassword } from "@/lib/auth/password";
import { createUser, findUserByEmail } from "@/lib/persistence/repository";

export type AuthFormState = {
  error: string | null;
};

function safeNextPath(next: string): string {
  return next.startsWith("/") && !next.startsWith("//") ? next : "/cuenta";
}

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export async function registerAction(
  _prev: AuthFormState,
  formData: FormData,
): Promise<AuthFormState> {
  const name = String(formData.get("name") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim().toLowerCase();
  const password = String(formData.get("password") ?? "");
  const next = safeNextPath(String(formData.get("next") ?? "/cuenta"));

  if (!name || name.length > 120 || !isValidEmail(email) || password.length < 8 || password.length > 200) {
    return { error: "Completá nombre, correo válido y una contraseña de al menos 8 caracteres." };
  }

  try {
    const user = await createUser({
      email,
      name,
      passwordHash: await hashPassword(password),
    });
    await createUserSession(user.id);
  } catch (error) {
    if (error instanceof Error && error.message === "EMAIL_TAKEN") {
      return { error: "Ya existe una cuenta con ese correo." };
    }
    return { error: "No se pudo crear la cuenta." };
  }

  redirect(next);
}

export async function loginAction(
  _prev: AuthFormState,
  formData: FormData,
): Promise<AuthFormState> {
  const email = String(formData.get("email") ?? "").trim().toLowerCase();
  const password = String(formData.get("password") ?? "");
  const next = safeNextPath(String(formData.get("next") ?? "/cuenta"));

  if (!isValidEmail(email) || password.length < 1) {
    return { error: "Correo o contraseña incorrectos." };
  }

  try {
    await assertLoginAllowed(email);
  } catch {
    return {
      error: "Demasiados intentos fallidos. Probá de nuevo en unos minutos.",
    };
  }

  const user = await findUserByEmail(email);
  const valid = user ? await verifyPassword(password, user.passwordHash) : false;
  if (!user || !valid) {
    await registerLoginFailure(email);
    return { error: "Correo o contraseña incorrectos." };
  }

  await clearLoginFailures(email);
  await createUserSession(user.id);
  redirect(next);
}

export async function logoutAction(): Promise<void> {
  await clearUserSession();
  redirect("/");
}

export async function currentUserAction() {
  const user = await getCurrentUser();
  return user ? toPublicAccount(user) : null;
}
