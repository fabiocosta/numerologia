"use client";

import { useReadingDraft } from "@/components/ReadingDraft";
import { surfaceCard } from "@/components/surface";

export function PurchaseClient({
  action,
}: {
  action: (formData: FormData) => Promise<void>;
}) {
  const { draft } = useReadingDraft();

  if (!draft) {
    return (
      <div className={`${surfaceCard} mt-10`}>
        <p className="text-ink">
          Primero generá tu muestra gratuita con nombre y fecha de nacimiento.
        </p>
        <a href="/map/birth" className="mt-4 inline-flex text-institutional underline">
          Ir a la muestra
        </a>
      </div>
    );
  }

  return (
    <form action={action} className={`${surfaceCard} mt-10 max-w-xl space-y-4`}>
      <input type="hidden" name="fullBirthName" value={draft.fullBirthName} />
      <input type="hidden" name="birthDate" value={draft.birthDate} />
      <input type="hidden" name="yRoles" value={JSON.stringify(draft.yRoles)} />
      <p className="text-ink">
        <span className="font-medium">Nombre:</span> {draft.fullBirthName}
      </p>
      <p className="text-ink">
        <span className="font-medium">Fecha:</span> {draft.birthDate}
      </p>
      <button
        type="submit"
        className="inline-flex min-h-11 items-center rounded-md bg-institutional px-5 py-2 text-sm font-medium text-white"
      >
        Confirmar pedido
      </button>
    </form>
  );
}
