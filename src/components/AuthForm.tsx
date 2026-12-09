"use client";

import { useActionState } from "react";

import type { AuthFormState } from "@/app/actions/auth";
import { surfaceCard } from "@/components/surface";

const initial: AuthFormState = { error: null };

export function AuthForm({
  action,
  title,
  submitLabel,
  next,
  hiddenFields,
  mode,
}: {
  action: (prev: AuthFormState, formData: FormData) => Promise<AuthFormState>;
  title: string;
  submitLabel: string;
  next?: string;
  hiddenFields?: Record<string, string>;
  mode: "login" | "register";
}) {
  const [state, formAction, pending] = useActionState(action, initial);

  return (
    <form action={formAction} className={`${surfaceCard} mt-10 max-w-md space-y-5`}>
      <h1 className="font-editorial text-3xl text-ink">{title}</h1>
      {next ? <input type="hidden" name="next" value={next} /> : null}
      {hiddenFields
        ? Object.entries(hiddenFields).map(([key, value]) => (
            <input key={key} type="hidden" name={key} value={value} />
          ))
        : null}
      {mode === "register" ? (
        <div>
          <label htmlFor="name" className="text-sm font-medium text-ink">
            Nombre
          </label>
          <input
            id="name"
            name="name"
            required
            className="mt-2 w-full rounded-lg border border-line bg-surface px-4 py-3"
          />
        </div>
      ) : null}
      <div>
        <label htmlFor="email" className="text-sm font-medium text-ink">
          Correo electrónico
        </label>
        <input
          id="email"
          name="email"
          type="email"
          required
          autoComplete="email"
          className="mt-2 w-full rounded-lg border border-line bg-surface px-4 py-3"
        />
      </div>
      <div>
        <label htmlFor="password" className="text-sm font-medium text-ink">
          Contraseña
        </label>
        <input
          id="password"
          name="password"
          type="password"
          required
          minLength={8}
          autoComplete={mode === "login" ? "current-password" : "new-password"}
          className="mt-2 w-full rounded-lg border border-line bg-surface px-4 py-3"
        />
      </div>
      {state.error ? (
        <p className="text-sm text-danger" role="alert">
          {state.error}
        </p>
      ) : null}
      <button
        type="submit"
        disabled={pending}
        className="inline-flex min-h-11 items-center rounded-md bg-institutional px-5 py-2 text-sm font-medium text-white disabled:opacity-60"
      >
        {submitLabel}
      </button>
    </form>
  );
}
