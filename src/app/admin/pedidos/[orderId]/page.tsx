import Link from "next/link";
import { notFound, redirect } from "next/navigation";

import {
  adminCancelOrderAction,
  adminConfirmPaymentAction,
  adminRejectPaymentAction,
} from "@/app/actions/orders";
import { ContentColumn } from "@/components/ContentColumn";
import { surfaceCard } from "@/components/surface";
import { orderAmountLabel, statusLabelEs } from "@/domains/commerce";
import { getCurrentUser } from "@/lib/auth/session";
import { findAnalysisById, findOrderById, findUserById } from "@/lib/persistence/repository";

export default async function AdminOrderDetailPage({
  params,
  searchParams,
}: {
  params: Promise<{ orderId: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const user = await getCurrentUser();
  if (!user) {
    redirect("/cuenta/iniciar-sesion?next=/admin/pedidos");
  }
  if (user.role !== "admin") {
    redirect("/cuenta");
  }

  const { orderId } = await params;
  const query = await searchParams;
  const order = await findOrderById(orderId);
  if (!order) {
    notFound();
  }

  const owner = await findUserById(order.ownerUserId);
  const analysis = await findAnalysisById(order.analysisId);

  return (
    <ContentColumn>
      <h1 className="font-editorial text-4xl text-ink">Pedido {order.publicNumber}</h1>
      {typeof query.error === "string" ? (
        <p className="mt-4 text-sm text-danger">Confirmá explícitamente la aprobación.</p>
      ) : null}
      {typeof query.ok === "string" ? (
        <p className="mt-4 text-sm text-success">Operación registrada.</p>
      ) : null}

      <div className={`${surfaceCard} mt-8 space-y-2`}>
        <p>
          <span className="font-medium">Cliente:</span> {owner?.name} ({owner?.email})
        </p>
        <p>
          <span className="font-medium">Estado:</span> {statusLabelEs(order.status)}
        </p>
        <p>
          <span className="font-medium">Valor:</span> {orderAmountLabel(order)}
        </p>
        <p>
          <span className="font-medium">Producto:</span> Mapa numerológico completo
        </p>
        {analysis ? (
          <>
            <p>
              <span className="font-medium">Nombre de nacimiento:</span> {analysis.fullBirthName}
            </p>
            <p>
              <span className="font-medium">Fecha:</span> {analysis.birthDate}
            </p>
          </>
        ) : null}
      </div>

      {order.status === "PENDING_PAYMENT" ? (
        <div className="mt-10 space-y-8">
          <form action={adminConfirmPaymentAction} className={`${surfaceCard} space-y-4`}>
            <h2 className="font-editorial text-2xl text-ink">Confirmar pago</h2>
            <input type="hidden" name="orderId" value={order.id} />
            <label className="flex items-start gap-3 text-sm text-ink">
              <input type="checkbox" name="confirm" value="yes" required className="mt-1" />
              Confirmo que recibí el pago y autorizo liberar el mapa.
            </label>
            <textarea
              name="note"
              placeholder="Nota interna (opcional)"
              className="w-full rounded-lg border border-line px-3 py-2 text-sm"
              rows={3}
            />
            <button
              type="submit"
              className="inline-flex min-h-11 items-center rounded-md bg-institutional px-5 py-2 text-sm font-medium text-white"
            >
              Confirmar pago
            </button>
          </form>

          <form action={adminRejectPaymentAction} className={`${surfaceCard} space-y-4`}>
            <h2 className="font-editorial text-2xl text-ink">Rechazar pago</h2>
            <input type="hidden" name="orderId" value={order.id} />
            <textarea
              name="note"
              placeholder="Motivo"
              className="w-full rounded-lg border border-line px-3 py-2 text-sm"
              rows={3}
            />
            <button
              type="submit"
              className="inline-flex min-h-11 items-center rounded-md border border-line px-5 py-2 text-sm"
            >
              Rechazar
            </button>
          </form>

          <form action={adminCancelOrderAction} className={`${surfaceCard} space-y-4`}>
            <h2 className="font-editorial text-2xl text-ink">Cancelar pedido</h2>
            <input type="hidden" name="orderId" value={order.id} />
            <textarea
              name="note"
              placeholder="Motivo"
              className="w-full rounded-lg border border-line px-3 py-2 text-sm"
              rows={3}
            />
            <button
              type="submit"
              className="inline-flex min-h-11 items-center rounded-md border border-line px-5 py-2 text-sm"
            >
              Cancelar pedido
            </button>
          </form>
        </div>
      ) : null}

      <p className="mt-10">
        <Link href="/admin/pedidos" className="text-sm text-institutional underline">
          Volver a la lista
        </Link>
      </p>
    </ContentColumn>
  );
}
