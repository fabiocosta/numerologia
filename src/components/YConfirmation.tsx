"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";

import { EmptyState } from "./EmptyState";
import { useReadingDraft, type YRole } from "./ReadingDraft";
import { surfaceCard } from "./surface";
import { findYOccurrences } from "./y-occurrences";

export type YConfirmationLabels = {
  occurrence: string;
  position: string;
  contextLabel: string;
  vowel: string;
  consonant: string;
  choiceLegend: string;
  required: string;
  submit: string;
  notApplicableTitle: string;
  notApplicableBody: string;
  continue: string;
  noNameTitle: string;
  noNameBody: string;
  backToForm: string;
  nameLabel: string;
};

export function YConfirmation({ labels }: { labels: YConfirmationLabels }) {
  const router = useRouter();
  const { draft, saveYRoles } = useReadingDraft();
  const occurrences = draft ? findYOccurrences(draft.fullBirthName) : [];
  const [roles, setRoles] = useState<Record<number, YRole | null>>(() => {
    const initial: Record<number, YRole | null> = {};
    for (const occurrence of occurrences) {
      initial[occurrence.index] = draft?.yRoles[occurrence.index] ?? null;
    }
    return initial;
  });
  const [invalidIndexes, setInvalidIndexes] = useState<number[]>([]);

  if (!draft) {
    return (
      <div className="mt-10">
        <EmptyState
          title={labels.noNameTitle}
          description={labels.noNameBody}
          action={{ href: "/map/birth", label: labels.backToForm }}
        />
      </div>
    );
  }

  if (occurrences.length === 0) {
    return (
      <div className="mt-10">
        <EmptyState
          title={labels.notApplicableTitle}
          description={labels.notApplicableBody}
          action={{ href: "/map/sample", label: labels.continue }}
        />
      </div>
    );
  }

  function choose(index: number, role: YRole) {
    setRoles((current) => ({ ...current, [index]: role }));
    setInvalidIndexes((current) => current.filter((item) => item !== index));
  }

  function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const missing = occurrences
      .filter((occurrence) => roles[occurrence.index] !== "vowel" && roles[occurrence.index] !== "consonant")
      .map((occurrence) => occurrence.index);

    setInvalidIndexes(missing);
    if (missing.length > 0) {
      return;
    }

    const confirmed: Record<number, YRole> = {};
    for (const occurrence of occurrences) {
      const role = roles[occurrence.index];
      if (role === "vowel" || role === "consonant") {
        confirmed[occurrence.index] = role;
      }
    }

    saveYRoles(confirmed);
    router.push("/map/sample");
  }

  return (
    <form className="mt-10 space-y-6" onSubmit={onSubmit} noValidate>
      <p className="text-sm text-ink">
        <span className="font-medium">{labels.nameLabel}: </span>
        {draft.fullBirthName}
      </p>
      <ol className="space-y-5">
        {occurrences.map((occurrence, position) => {
          const invalid = invalidIndexes.includes(occurrence.index);
          const errorId = `y-${occurrence.index}-error`;
          const selected = roles[occurrence.index] ?? null;

          return (
            <li key={occurrence.index} className={surfaceCard}>
              <p className="text-xs font-medium uppercase tracking-[0.16em] text-institutional">
                {labels.occurrence} {position + 1}
              </p>
              <p className="mt-4 font-editorial text-3xl leading-tight text-ink">
                {draft.fullBirthName.slice(0, occurrence.index)}
                <mark className="rounded-sm bg-line px-1 text-ink ring-1 ring-gold">
                  {occurrence.letter}
                </mark>
                {draft.fullBirthName.slice(occurrence.index + 1)}
              </p>
              <dl className="mt-4 space-y-1 text-sm text-ink">
                <div className="flex flex-wrap gap-2">
                  <dt className="font-medium">{labels.position}:</dt>
                  <dd>{occurrence.index + 1}</dd>
                </div>
                <div>
                  <dt className="font-medium">{labels.contextLabel}</dt>
                  <dd className="mt-1 font-editorial text-lg">{occurrence.context}</dd>
                </div>
              </dl>
              <fieldset className="mt-5" aria-describedby={invalid ? errorId : undefined}>
                <legend className="text-sm font-medium text-ink">{labels.choiceLegend}</legend>
                <div className="mt-3 grid gap-3 sm:grid-cols-2">
                  {(["vowel", "consonant"] as const).map((role) => (
                    <label
                      key={role}
                      className={`flex min-h-11 cursor-pointer items-center gap-3 rounded-lg border px-4 py-3 text-sm text-ink ${
                        selected === role ? "border-institutional bg-sand" : "border-line bg-surface"
                      }`}
                    >
                      <input
                        type="radio"
                        name={`y-${occurrence.index}`}
                        value={role}
                        checked={selected === role}
                        onChange={() => choose(occurrence.index, role)}
                      />
                      {role === "vowel" ? labels.vowel : labels.consonant}
                    </label>
                  ))}
                </div>
              </fieldset>
              {invalid ? (
                <p id={errorId} className="mt-3 text-sm text-danger" role="alert">
                  {labels.required}
                </p>
              ) : null}
            </li>
          );
        })}
      </ol>
      <div className="flex flex-wrap gap-3">
        <button
          type="submit"
          className="inline-flex min-h-11 items-center rounded-md bg-institutional px-5 py-2 text-sm font-medium text-white"
        >
          {labels.submit}
        </button>
        <Link
          href="/map/birth"
          className="inline-flex min-h-11 items-center rounded-md border border-line bg-surface px-5 py-2 text-sm font-medium text-ink"
        >
          {labels.backToForm}
        </Link>
      </div>
    </form>
  );
}
