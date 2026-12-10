"use client";

import Link from "next/link";
import { useEffect, useState, useTransition } from "react";

import {
  loadFreeSampleReport,
  submitSampleInterest,
} from "@/app/map/sample/actions";
import type { FreeSampleReport } from "@/domains/numerology/sample-report";

import { EmptyState } from "./EmptyState";
import { useReadingDraft } from "./ReadingDraft";
import { surfaceCard } from "./surface";

export type FreeSampleLabels = {
  title: string;
  loading: string;
  missingTitle: string;
  missingBody: string;
  createLabel: string;
  editLabel: string;
  demoBadge: string;
  nameLabel: string;
  dateLabel: string;
  overviewHeading: string;
  freeChapterHeading: string;
  lockedHeading: string;
  lockedBadge: string;
  preparing: string;
  previewLabel: string;
  openChapter: string;
  waitlistEmail: string;
  waitlistSubmit: string;
  waitlistSuccess: string;
  waitlistDuplicate: string;
  waitlistInvalid: string;
  blockersHeading: string;
  indicatorNames: Record<
    | "expression"
    | "soul"
    | "personality"
    | "life-path"
    | "life-cycles"
    | "pinnacles"
    | "challenges",
    string
  >;
};

function formatDate(iso: string): string {
  const [year, month, day] = iso.split("-");
  if (!year || !month || !day) {
    return iso;
  }
  return `${day}/${month}/${year}`;
}

export function FreeSampleReportView({ labels }: { labels: FreeSampleLabels }) {
  const { draft } = useReadingDraft();
  const [report, setReport] = useState<FreeSampleReport | null>(null);
  const [loadError, setLoadError] = useState(false);
  const [pending, startTransition] = useTransition();
  const [email, setEmail] = useState("");
  const [waitlistMessage, setWaitlistMessage] = useState<string | null>(null);
  const [waitlistError, setWaitlistError] = useState<string | null>(null);
  const [activeChapter, setActiveChapter] = useState<string>("life-path");

  const matchedReport =
    draft &&
    report &&
    report.person.fullBirthName === draft.fullBirthName &&
    report.person.birthDate === draft.birthDate
      ? report
      : null;

  useEffect(() => {
    if (!draft) {
      return;
    }

    let cancelled = false;
    startTransition(() => {
      void loadFreeSampleReport({
        fullBirthName: draft.fullBirthName,
        birthDate: draft.birthDate,
      })
        .then((result) => {
          if (cancelled) {
            return;
          }
          if ("error" in result) {
            setLoadError(true);
            return;
          }
          setLoadError(false);
          setReport(result);
        })
        .catch(() => {
          if (!cancelled) {
            setLoadError(true);
          }
        });
    });

    return () => {
      cancelled = true;
    };
  }, [draft]);

  if (!draft) {
    return (
      <div className="mt-10">
        <EmptyState
          title={labels.missingTitle}
          description={labels.missingBody}
          action={{ href: "/map/birth", label: labels.createLabel }}
        />
      </div>
    );
  }

  if (loadError && !matchedReport) {
    return (
      <div className="mt-10">
        <EmptyState
          title={labels.missingTitle}
          description={labels.missingBody}
          action={{ href: "/map/birth", label: labels.createLabel }}
        />
      </div>
    );
  }

  if (pending || !matchedReport) {
    return <p className="mt-10 text-ink">{labels.loading}</p>;
  }

  const reportView = matchedReport;

  const freeChapter = reportView.freeChapter;
  const locked =
    activeChapter === "expression"
      ? null
      : (reportView.lockedChapters.find((chapter) => chapter.id === activeChapter) ??
        reportView.lockedChapters[0] ??
        null);

  async function onWaitlist(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setWaitlistError(null);
    setWaitlistMessage(null);
    const result = await submitSampleInterest(email);
    if (!result.ok) {
      setWaitlistError(labels.waitlistInvalid);
      return;
    }
    setWaitlistMessage(result.alreadyRegistered ? labels.waitlistDuplicate : labels.waitlistSuccess);
  }

  return (
    <div className="mt-10 space-y-14">
      <aside className="rounded-lg border border-attention/40 bg-sand px-5 py-4" data-reading="demonstration">
        <p className="text-xs font-medium uppercase tracking-[0.18em] text-attention">{labels.demoBadge}</p>
        <p className="mt-3 leading-relaxed text-ink">{reportView.introduction}</p>
      </aside>

      <header className="max-w-3xl">
        <p className="text-xs font-medium uppercase tracking-[0.22em] text-institutional">{labels.title}</p>
        <h1 className="mt-4 font-editorial text-4xl leading-tight text-ink sm:text-5xl">
          {reportView.title}
        </h1>
        <dl className="mt-6 space-y-2 text-ink">
          <div>
            <dt className="inline font-medium">{labels.nameLabel}: </dt>
            <dd className="inline">{reportView.person.fullBirthName}</dd>
          </div>
          <div>
            <dt className="inline font-medium">{labels.dateLabel}: </dt>
            <dd className="inline">{formatDate(reportView.person.birthDate)}</dd>
          </div>
        </dl>
        <Link
          href="/map/birth"
          className="mt-6 inline-flex text-sm font-medium text-institutional underline decoration-gold underline-offset-4"
        >
          {labels.editLabel}
        </Link>
      </header>

      <section aria-labelledby="sample-overview">
        <h2 id="sample-overview" className="font-editorial text-3xl text-ink">
          {labels.overviewHeading}
        </h2>
        <ul className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {reportView.overview.map((card) => (
            <li key={card.id}>
              <article className={`${surfaceCard} flex h-full flex-col`}>
                <div className="flex items-start justify-between gap-3">
                  <h3 className="font-editorial text-2xl text-ink">{labels.indicatorNames[card.id]}</h3>
                  {card.access === "locked" ? (
                    <span className="rounded-md border border-line bg-ivory px-2 py-1 text-xs text-mineral">
                      {labels.lockedBadge}
                    </span>
                  ) : null}
                </div>
                <p className="mt-6 font-editorial text-4xl text-institutional">{card.displayValue}</p>
                <p className="mt-5 flex-1 text-sm leading-relaxed text-ink">
                  {card.teaser ?? labels.preparing}
                </p>
                <button
                  type="button"
                  onClick={() => setActiveChapter(card.id)}
                  className="mt-6 inline-flex text-left text-sm font-medium text-institutional underline decoration-gold underline-offset-4"
                >
                  {labels.openChapter}
                </button>
              </article>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="sample-free" className="max-w-3xl">
        <h2 id="sample-free" className="font-editorial text-3xl text-ink">
          {labels.freeChapterHeading}
        </h2>
        <article className={`${surfaceCard} mt-8`} id="chapter-expression">
          <p className="text-xs font-medium uppercase tracking-[0.18em] text-institutional">
            {freeChapter.title}
          </p>
          <p className="mt-4 font-editorial text-5xl text-institutional">{freeChapter.value}</p>
          <div className="mt-8 space-y-5 text-lg leading-relaxed text-ink">
            {freeChapter.body.split("\n\n").map((paragraph) => (
              <p key={paragraph.slice(0, 48)}>{paragraph}</p>
            ))}
          </div>
        </article>
      </section>

      <section aria-labelledby="sample-locked" className="max-w-3xl">
        <h2 id="sample-locked" className="font-editorial text-3xl text-ink">
          {labels.lockedHeading}
        </h2>
        {locked ? (
          <article className={`${surfaceCard} relative mt-8 overflow-hidden`}>
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-xs font-medium uppercase tracking-[0.18em] text-institutional">
                  {labels.indicatorNames[locked.id]}
                </p>
                <p className="mt-4 font-editorial text-5xl text-institutional">{locked.displayValue}</p>
              </div>
              <span className="rounded-md border border-gold/50 bg-ivory px-2 py-1 text-xs font-medium uppercase tracking-[0.14em] text-gold">
                {labels.lockedBadge}
              </span>
            </div>
            {locked.preview ? (
              <div className="relative mt-8">
                <p className="text-sm font-medium text-mineral">{labels.previewLabel}</p>
                <p className="mt-3 text-lg leading-relaxed text-ink">{locked.preview}</p>
                <div
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-surface to-transparent"
                  aria-hidden="true"
                />
              </div>
            ) : (
              <p className="mt-8 text-ink">{labels.preparing}</p>
            )}
            <div className="mt-10 rounded-md border border-line bg-ivory px-4 py-5">
              <p className="font-editorial text-xl text-ink">{reportView.commercial.headline}</p>
              <p className="mt-3 text-sm leading-relaxed text-ink">{reportView.commercial.body}</p>
            </div>
          </article>
        ) : (
          <p className="mt-6 leading-relaxed text-ink">{labels.preparing}</p>
        )}
      </section>

      <section aria-labelledby="sample-cta" className={`${surfaceCard} max-w-3xl`}>
        <h2 id="sample-cta" className="font-editorial text-3xl text-ink">
          {reportView.commercial.headline}
        </h2>
        <p className="mt-4 leading-relaxed text-ink">{reportView.commercial.body}</p>
        <ul className="mt-6 list-disc space-y-2 pl-5 text-ink">
          <li>Los siete indicadores del mapa</li>
          <li>Interpretaciones completas cuando estén autorizadas</li>
          <li>Informe en PDF</li>
          <li>Acceso a tu cuenta personal</li>
        </ul>
        <Link
          href="/comprar"
          className="mt-8 inline-flex min-h-11 items-center rounded-md bg-institutional px-5 py-2 text-sm font-medium text-white motion-safe:transition-colors hover:bg-institutional/90"
        >
          {reportView.commercial.cta}
        </Link>
        <form className="mt-10 space-y-4 border-t border-line pt-8" onSubmit={onWaitlist}>
          <p className="text-sm text-ink">Si preferís, dejá tu correo para recibir novedades.</p>
          <label htmlFor="sample-interest-email" className="block text-sm font-medium text-ink">
            {labels.waitlistEmail}
          </label>
          <input
            id="sample-interest-email"
            type="email"
            autoComplete="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            className="w-full rounded-lg border border-line bg-surface px-4 py-3 text-base text-ink"
            required
          />
          <button
            type="submit"
            className="inline-flex min-h-11 items-center rounded-md border border-line bg-surface px-5 py-2 text-sm font-medium text-ink"
          >
            {labels.waitlistSubmit}
          </button>
          {waitlistMessage ? (
            <p className="text-sm text-success" role="status">
              {waitlistMessage}
            </p>
          ) : null}
          {waitlistError ? (
            <p className="text-sm text-danger" role="alert">
              {waitlistError}
            </p>
          ) : null}
        </form>
      </section>

      <section className="max-w-3xl border-t border-line pt-8">
        <h2 className="text-sm font-medium uppercase tracking-[0.16em] text-mineral">
          {labels.blockersHeading}
        </h2>
        <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-relaxed text-ink">
          {reportView.authorization.missing.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>
    </div>
  );
}
