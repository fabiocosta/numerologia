import Link from "next/link";
import { notFound, redirect } from "next/navigation";

import { ContentColumn } from "@/components/ContentColumn";
import { surfaceCard } from "@/components/surface";
import {
  commerceConfig,
  formatPyg,
  orderAmountLabel,
  statusLabelEs,
  whatsappHref,
} from "@/domains/commerce";
import { getCurrentUser } from "@/lib/auth/session";
import { findAnalysisById, findOrderById } from "@/lib/persistence/repository";

export default async function PaymentPage({
  params,
}: {
  params: Promise<{ orderId: string }>;
}) {
  const user = await getCurrentUser();
  if (!user) {
    redirect("/cuenta/iniciar-sesion?next=/cuenta");
  }

  const { orderId } = await params;
  const order = await findOrderById(orderId);
  if (!order || (order.ownerUserId !== user.id && user.role !== "admin")) {
    notFound();
  }

  const analysis = await findAnalysisById(order.analysisId);
  const wa = whatsappHref(
    `Hola, envió el comprobante del pedido ${order.publicNumber} por ${formatPyg(order.amountPyg)}.`,
  );

  return (
    <ContentColumn>
      <h1 className="font-editorial text-4xl text-ink">Realizá tu pago</h1>
      <p className="mt-4 max-w-2xl text-lg leading-relaxed text-ink">
        Para completar tu compra, realizá el pago por el medio indicado y enviá el comprobante
        directamente a nuestro equipo por WhatsApp. Una vez confirmado el pago, habilitaremos tu
        mapa completo.
      </p>

      <div className={`${surfaceCard} mt-10 space-y-3`}>
        <p>
          <span className="font-medium">Pedido:</span> {order.publicNumber}
        </p>
        <p>
          <span className="font-medium">Producto:</span> Mapa numerológico completo
        </p>
        <p>
          <span className="font-medium">Valor:</span> {orderAmountLabel(order)}
        </p>
        <p>
          <span className="font-medium">Estado:</span> {statusLabelEs(order.status)}
        </p>
        <p>
          <span className="font-medium">Fecha:</span> {new Date(order.createdAt).toLocaleString("es-PY")}
        </p>
        {analysis ? (
          <p>
            <span className="font-medium">Análisis:</span> {analysis.fullBirthName}
          </p>
        ) : null}
      </div>

      {order.status === "PENDING_PAYMENT" ? (
        <section className={`${surfaceCard} mt-8 space-y-4`}>
          <h2 className="font-editorial text-2xl text-ink">Datos para el pago</h2>
          <p className="text-ink">
            <span className="font-medium">Monto exacto:</span> {formatPyg(commerceConfig.pricePyg)}
          </p>
          <p className="whitespace-pre-wrap text-ink">{commerceConfig.paymentRecipient}</p>
          <p className="whitespace-pre-wrap text-ink">{commerceConfig.paymentInstructions}</p>
          {wa ? (
            <a
              href={wa}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-11 items-center rounded-md bg-institutional px-5 py-2 text-sm font-medium text-white"
            >
              Enviar comprobante por WhatsApp
            </a>
          ) : (
            <p className="text-sm text-attention">
              El contacto de WhatsApp todavía no fue configurado por el administrador.
            </p>
          )}
          <p className="text-sm text-mineral">
            Estamos aguardando la confirmación de tu pago. Podés volver a esta página para consultar
            el estado.
          </p>
        </section>
      ) : null}

      {order.status === "PAID" ? (
        <div className="mt-8 flex flex-wrap gap-4">
          <Link href={`/mapa/${order.id}`} className="text-institutional underline">
            Abrir mapa completo
          </Link>
          <a href={`/api/pdf/${order.id}`} className="text-institutional underline">
            Descargar PDF
          </a>
        </div>
      ) : null}

      <p className="mt-10">
        <Link href="/cuenta" className="text-sm text-institutional underline">
          Volver a mi cuenta
        </Link>
      </p>
    </ContentColumn>
  );
}
