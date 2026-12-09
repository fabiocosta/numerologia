import Link from "next/link";

import { registerAction } from "@/app/actions/auth";
import { AuthForm } from "@/components/AuthForm";
import { ContentColumn } from "@/components/ContentColumn";

export default async function RegisterPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const params = await searchParams;
  const next = typeof params.next === "string" ? params.next : "/cuenta";
  const hiddenFields: Record<string, string> = {};
  for (const key of ["fullBirthName", "birthDate", "yRoles"] as const) {
    const value = params[key];
    if (typeof value === "string") {
      hiddenFields[key] = value;
    }
  }

  return (
    <ContentColumn>
      <AuthForm
        action={registerAction}
        mode="register"
        title="Crear cuenta"
        submitLabel="Crear cuenta"
        next={next === "/comprar" ? "/comprar" : next}
        hiddenFields={Object.keys(hiddenFields).length ? hiddenFields : undefined}
      />
      <p className="mt-6 text-sm text-ink">
        ¿Ya tenés cuenta?{" "}
        <Link href={`/cuenta/iniciar-sesion?next=${encodeURIComponent(next)}`} className="text-institutional underline">
          Iniciar sesión
        </Link>
      </p>
    </ContentColumn>
  );
}
