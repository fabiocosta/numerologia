"use client";

import Link from "next/link";

import { EmptyState } from "./EmptyState";
import { useReadingDraft } from "./ReadingDraft";
import { surfaceCard } from "./surface";

const intlLocale = {
  pt: "pt-BR",
  es: "es",
  en: "en",
} as const;

export function SessionIdentity({
  locale,
  nameLabel,
  dateLabel,
  analysisLabel,
  analysisPending,
  sessionNote,
  editLabel,
  emptyTitle,
  emptyBody,
  createLabel,
}: {
  locale: "pt" | "es" | "en";
  nameLabel: string;
  dateLabel: string;
  analysisLabel: string;
  analysisPending: string;
  sessionNote: string;
  editLabel: string;
  emptyTitle: string;
  emptyBody: string;
  createLabel: string;
}) {
  const { draft } = useReadingDraft();

  if (!draft) {
    return (
      <EmptyState
        title={emptyTitle}
        description={emptyBody}
        action={{ href: "/map/birth", label: createLabel }}
      />
    );
  }

  const [year, month, day] = draft.birthDate.split("-").map(Number);
  const formattedDate = new Intl.DateTimeFormat(intlLocale[locale], { dateStyle: "long" }).format(
    new Date(year, month - 1, day),
  );

  return (
    <section className={surfaceCard}>
      <p className="text-sm text-ink">{sessionNote}</p>
      <dl className="mt-6 grid gap-6 sm:grid-cols-2">
        <div>
          <dt className="text-xs font-medium uppercase tracking-[0.16em] text-institutional">{nameLabel}</dt>
          <dd className="mt-2 font-editorial text-2xl text-ink sm:text-3xl">{draft.fullBirthName}</dd>
        </div>
        <div>
          <dt className="text-xs font-medium uppercase tracking-[0.16em] text-institutional">{dateLabel}</dt>
          <dd className="mt-2 font-editorial text-2xl text-ink sm:text-3xl">{formattedDate}</dd>
        </div>
      </dl>
      <div className="mt-6 border-t border-line pt-5">
        <p className="text-xs font-medium uppercase tracking-[0.16em] text-institutional">{analysisLabel}</p>
        <p className="mt-2 text-sm leading-relaxed text-ink">{analysisPending}</p>
      </div>
      <Link
        href="/map/birth"
        className="mt-6 inline-flex text-sm font-medium text-institutional underline decoration-gold underline-offset-4"
      >
        {editLabel}
      </Link>
    </section>
  );
}
