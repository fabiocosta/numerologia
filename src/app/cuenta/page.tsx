import Link from "next/link";
import { redirect } from "next/navigation";

import { logoutAction } from "@/app/actions/auth";
import { ContentColumn } from "@/components/ContentColumn";
import { surfaceCard } from "@/components/surface";
import { orderAmountLabel, statusLabelEs } from "@/domains/commerce";
import { getCurrentUser } from "@/lib/auth/session";
import { listOrdersForUser } from "@/lib/persistence/repository";

export default async function AccountPage() {
  const user = await getCurrentUser();
  if (!user) {
    redirect("/cuenta/iniciar-sesion?next=/cuenta");
  }

  const orders = await listOrdersForUser(user.id);

  return (
    <ContentColumn>
      <h1 className="font-editorial text-4xl text-ink">Mi cuenta</h1>
      <div className={`${surfaceCard} mt-8 space-y-2`}>
        <p>
          <span className="font-medium">Nombre:</span> {user.name}
        </p>
        <p>
          <span className="font-medium">Correo:</span> {user.email}
        </p>
      </div>

      <section className="mt-12">
        <h2 className="font-editorial text-3xl text-ink">Mis pedidos</h2>
        {orders.length === 0 ? (
          <p className="mt-4 text-ink">Todavía no tenés pedidos.</p>
        ) : (
          <ul className="mt-6 space-y-4">
            {orders.map((order) => (
              <li key={order.id} className={surfaceCard}>
                <p className="font-medium text-ink">{order.publicNumber}</p>
                <p className="mt-2 text-sm text-ink">
                  {statusLabelEs(order.status)} · {orderAmountLabel(order)}
                </p>
                <div className="mt-4 flex flex-wrap gap-4 text-sm">
                  <Link href={`/pago/${order.id}`} className="text-institutional underline">
                    Ver pedido
                  </Link>
                  {order.status === "PAID" ? (
                    <>
                      <Link href={`/mapa/${order.id}`} className="text-institutional underline">
                        Abrir mapa
                      </Link>
                      <a href={`/api/pdf/${order.id}`} className="text-institutional underline">
                        Descargar PDF
                      </a>
                    </>
                  ) : null}
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>

      <form action={logoutAction} className="mt-10">
        <button type="submit" className="text-sm text-institutional underline">
          Cerrar sesión
        </button>
      </form>
      {user.role === "admin" ? (
        <p className="mt-4">
          <Link href="/admin/pedidos" className="text-sm text-institutional underline">
            Panel administrativo
          </Link>
        </p>
      ) : null}
    </ContentColumn>
  );
}
