import { redirect } from "next/navigation";

import { resumePurchaseAction } from "@/app/actions/orders";
import { ContentColumn } from "@/components/ContentColumn";
import { PurchaseClient } from "@/components/PurchaseClient";
import { commerceConfig, formatPyg } from "@/domains/commerce";
import { getCurrentUser } from "@/lib/auth/session";

export default async function BuyPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const user = await getCurrentUser();
  const params = await searchParams;

  if (!user) {
    const next = new URLSearchParams({ next: "/comprar" });
    for (const key of ["fullBirthName", "birthDate", "yRoles"] as const) {
      const value = params[key];
      if (typeof value === "string") {
        next.set(key, value);
      }
    }
    redirect(`/cuenta/registro?${next.toString()}`);
  }

  return (
    <ContentColumn>
      <h1 className="font-editorial text-4xl text-ink">Obtener mi mapa completo</h1>
      <p className="mt-4 max-w-2xl text-lg leading-relaxed text-ink">
        Vas a crear un pedido por {formatPyg(commerceConfig.pricePyg)}. El pago se confirma fuera de
        la plataforma y liberamos el acceso manualmente.
      </p>
      <PurchaseClient action={resumePurchaseAction} />
    </ContentColumn>
  );
}
