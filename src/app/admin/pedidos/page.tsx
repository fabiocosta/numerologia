import Link from "next/link";
import { redirect } from "next/navigation";

import { ContentColumn } from "@/components/ContentColumn";
import { surfaceCard } from "@/components/surface";
import { orderAmountLabel, statusLabelEs } from "@/domains/commerce";
import { getCurrentUser } from "@/lib/auth/session";
import { findUserById, listOrders } from "@/lib/persistence/repository";

export default async function AdminOrdersPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const user = await getCurrentUser();
  if (!user) {
    redirect("/cuenta/iniciar-sesion?next=/admin/pedidos");
  }
  if (user.role !== "admin") {
    redirect("/cuenta");
  }

  const params = await searchParams;
  const status =
    typeof params.status === "string" &&
    ["PENDING_PAYMENT", "PAID", "PAYMENT_REJECTED", "CANCELLED"].includes(params.status)
      ? (params.status as "PENDING_PAYMENT" | "PAID" | "PAYMENT_REJECTED" | "CANCELLED")
      : undefined;

  const orders = await listOrders(status ? { status } : undefined);
  const rows = await Promise.all(
    orders.map(async (order) => ({
      order,
      owner: await findUserById(order.ownerUserId),
    })),
  );

  return (
    <ContentColumn width="wide">
      <h1 className="font-editorial text-4xl text-ink">Pedidos</h1>
      <div className="mt-6 flex flex-wrap gap-3 text-sm">
        <Link href="/admin/pedidos" className="underline">
          Todos
        </Link>
        <Link href="/admin/pedidos?status=PENDING_PAYMENT" className="underline">
          Pendientes
        </Link>
        <Link href="/admin/pedidos?status=PAID" className="underline">
          Aprobados
        </Link>
      </div>
      <ul className="mt-8 space-y-4">
        {rows.map(({ order, owner }) => (
          <li key={order.id} className={surfaceCard}>
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <p className="font-medium">{order.publicNumber}</p>
                <p className="mt-2 text-sm text-ink">
                  {owner?.name ?? "Cliente"} · {owner?.email ?? "—"}
                </p>
                <p className="mt-1 text-sm text-ink">
                  {statusLabelEs(order.status)} · {orderAmountLabel(order)}
                </p>
                <p className="mt-1 text-sm text-mineral">
                  {new Date(order.createdAt).toLocaleString("es-PY")}
                </p>
              </div>
              <Link href={`/admin/pedidos/${order.id}`} className="text-institutional underline">
                Abrir
              </Link>
            </div>
          </li>
        ))}
      </ul>
    </ContentColumn>
  );
}
