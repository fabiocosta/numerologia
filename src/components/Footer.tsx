import { DEFAULT_LOCALE, getMessages } from "@/domains/internationalization";

export function Footer() {
  const copy = getMessages(DEFAULT_LOCALE);

  return (
    <footer className="mt-auto border-t border-line">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-5 py-10 sm:px-8 md:flex-row md:items-end md:justify-between">
        <div className="max-w-md">
          <p className="font-editorial text-2xl text-ink">{copy.title}</p>
          <p className="mt-3 text-sm leading-relaxed text-ink">{copy.footer.note}</p>
        </div>
        <div className="space-y-1 text-sm text-ink">
          <p>
            {copy.footer.languagesLabel}: {copy.languages}
          </p>
          <p>
            {copy.footer.currenciesLabel}: {copy.currencies}
          </p>
        </div>
      </div>
    </footer>
  );
}
