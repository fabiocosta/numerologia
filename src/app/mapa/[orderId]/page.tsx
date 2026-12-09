import Link from "next/link";
import { notFound, redirect } from "next/navigation";

import { ContentColumn } from "@/components/ContentColumn";
import { surfaceCard } from "@/components/surface";
import { DEFAULT_LOCALE, getMessages } from "@/domains/internationalization";
import { getCurrentUser } from "@/lib/auth/session";
import { findAnalysisById, findOrderById } from "@/lib/persistence/repository";

const copy = getMessages(DEFAULT_LOCALE);

export default async function FullMapPage({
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
  if (order.status !== "PAID") {
    redirect(`/pago/${order.id}`);
  }

  const analysis = await findAnalysisById(order.analysisId);
  if (!analysis) {
    notFound();
  }

  return (
    <ContentColumn width="wide">
      <aside className="rounded-lg border border-attention/40 bg-sand px-5 py-4">
        <p className="text-xs font-medium uppercase tracking-[0.18em] text-attention">Demostración</p>
        <p className="mt-3 leading-relaxed text-ink">
          El acceso comercial está liberado para este pedido. Los resultados matemáticos personales
          siguen pendientes de autorización metodológica. Este mapa muestra la estructura completa
          sin presentar números ficticios como si fueran tu cálculo.
        </p>
      </aside>

      <header className="mt-10 max-w-3xl">
        <p className="text-xs font-medium uppercase tracking-[0.22em] text-institutional">
          Mapa completo
        </p>
        <h1 className="mt-4 font-editorial text-4xl text-ink sm:text-5xl">Tu mapa numerológico</h1>
        <p className="mt-4 text-ink">{analysis.fullBirthName}</p>
        <p className="text-ink">{analysis.birthDate}</p>
      </header>

      <ul className="mt-10 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {(
          [
            "expression",
            "soul",
            "personality",
            "life-path",
            "life-cycles",
            "pinnacles",
            "challenges",
          ] as const
        ).map((id) => (
          <li key={id} className={surfaceCard}>
            <h2 className="font-editorial text-2xl text-ink">{copy.indicators[id].name}</h2>
            <p className="mt-4 text-sm uppercase tracking-[0.14em] text-mineral">Pendiente</p>
            <p className="mt-4 leading-relaxed text-ink">{copy.indicators[id].summary}</p>
            <p className="mt-4 text-sm text-mineral">Interpretación disponible tras autorización del cálculo.</p>
          </li>
        ))}
      </ul>

      <div className="mt-10 flex flex-wrap gap-4">
        <a
          href={`/api/pdf/${order.id}`}
          className="inline-flex min-h-11 items-center rounded-md bg-institutional px-5 py-2 text-sm font-medium text-white"
        >
          Descargar PDF de demostración
        </a>
        <Link href="/cuenta" className="inline-flex min-h-11 items-center text-institutional underline">
          Volver a mi cuenta
        </Link>
      </div>
    </ContentColumn>
  );
}
