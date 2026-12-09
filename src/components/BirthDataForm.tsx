"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

import { findYOccurrences, isCalendarDate } from "./y-occurrences";
import { useReadingDraft } from "./ReadingDraft";

export type BirthDataLabels = {
  nameLabel: string;
  nameHint: string;
  dateLabel: string;
  dateHint: string;
  submit: string;
  nameError: string;
  dateError: string;
};

export function BirthDataForm({ labels }: { labels: BirthDataLabels }) {
  const router = useRouter();
  const { draft, saveBirthData } = useReadingDraft();
  const [fullBirthName, setFullBirthName] = useState(draft?.fullBirthName ?? "");
  const [birthDate, setBirthDate] = useState(draft?.birthDate ?? "");
  const [nameError, setNameError] = useState<string | null>(null);
  const [dateError, setDateError] = useState<string | null>(null);

  function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const name = fullBirthName.trim();
    const nextNameError = name.length === 0 ? labels.nameError : null;
    const nextDateError = isCalendarDate(birthDate) ? null : labels.dateError;
    setNameError(nextNameError);
    setDateError(nextDateError);

    if (nextNameError || nextDateError) {
      return;
    }

    saveBirthData({ fullBirthName: name, birthDate });
    router.push(findYOccurrences(name).length > 0 ? "/map/y" : "/map/sample");
  }

  return (
    <form className="mt-10 max-w-xl space-y-8" onSubmit={onSubmit} noValidate>
      <div>
        <label htmlFor="birth-name" className="text-sm font-medium text-ink">
          {labels.nameLabel}
        </label>
        <input
          id="birth-name"
          name="fullBirthName"
          type="text"
          autoComplete="off"
          spellCheck={false}
          value={fullBirthName}
          aria-invalid={nameError !== null}
          aria-describedby={nameError ? "birth-name-hint birth-name-error" : "birth-name-hint"}
          onChange={(event) => setFullBirthName(event.target.value)}
          className="mt-2 w-full rounded-lg border border-line bg-surface px-4 py-3 text-base text-ink"
        />
        <p id="birth-name-hint" className="mt-2 text-sm leading-relaxed text-ink">
          {labels.nameHint}
        </p>
        {nameError ? (
          <p id="birth-name-error" className="mt-2 text-sm text-danger" role="alert">
            {nameError}
          </p>
        ) : null}
      </div>

      <div>
        <label htmlFor="birth-date" className="text-sm font-medium text-ink">
          {labels.dateLabel}
        </label>
        <input
          id="birth-date"
          name="birthDate"
          type="date"
          value={birthDate}
          aria-invalid={dateError !== null}
          aria-describedby={dateError ? "birth-date-hint birth-date-error" : "birth-date-hint"}
          onChange={(event) => setBirthDate(event.target.value)}
          className="mt-2 w-full rounded-lg border border-line bg-surface px-4 py-3 text-base text-ink"
        />
        <p id="birth-date-hint" className="mt-2 text-sm leading-relaxed text-ink">
          {labels.dateHint}
        </p>
        {dateError ? (
          <p id="birth-date-error" className="mt-2 text-sm text-danger" role="alert">
            {dateError}
          </p>
        ) : null}
      </div>

      <button
        type="submit"
        className="inline-flex min-h-11 items-center rounded-md bg-institutional px-5 py-2 text-sm font-medium text-white motion-safe:transition-colors hover:bg-institutional/90"
      >
        {labels.submit}
      </button>
    </form>
  );
}
