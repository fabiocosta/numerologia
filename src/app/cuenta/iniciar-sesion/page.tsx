import Link from "next/link";

import { loginAction } from "@/app/actions/auth";
import { AuthForm } from "@/components/AuthForm";
import { ContentColumn } from "@/components/ContentColumn";

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const params = await searchParams;
  const next = typeof params.next === "string" ? params.next : "/cuenta";

  return (
    <ContentColumn>
      <AuthForm
        action={loginAction}
        mode="login"
        title="Iniciar sesión"
        submitLabel="Entrar"
        next={next}
      />
      <p className="mt-6 text-sm text-ink">
        ¿No tenés cuenta?{" "}
        <Link href={`/cuenta/registro?next=${encodeURIComponent(next)}`} className="text-institutional underline">
          Crear cuenta
        </Link>
      </p>
    </ContentColumn>
  );
}
