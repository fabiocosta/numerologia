import Link from "next/link";

import { ContentColumn } from "@/components/ContentColumn";
import { INDICATOR_IDS, indicatorHref } from "@/app/demonstration/fixture";
import { DEFAULT_LOCALE, getMessages } from "@/domains/internationalization";

const copy = getMessages(DEFAULT_LOCALE);

export default function Home() {
  return (
    <ContentColumn width="wide">
      <section className="max-w-3xl">
        <p className="text-xs font-medium uppercase tracking-[0.22em] text-institutional">
          {copy.homePage.eyebrow}
        </p>
        <h1 className="mt-6 font-editorial text-4xl leading-tight text-ink sm:text-5xl md:text-6xl">
          {copy.homePage.title}
        </h1>
        <p className="mt-6 text-lg leading-relaxed text-ink">{copy.homePage.lead}</p>
        <Link
          href="/map/birth"
          className="mt-10 inline-flex min-h-11 items-center rounded-md bg-institutional px-6 py-3 text-sm font-medium text-white motion-safe:transition-colors hover:bg-institutional/90"
        >
          {copy.homePage.cta}
        </Link>
      </section>

      <section className="mt-20 max-w-5xl">
        <h2 className="font-editorial text-3xl text-ink sm:text-4xl">{copy.homePage.indicatorsHeading}</h2>
        <p className="mt-4 max-w-3xl text-lg leading-relaxed text-ink">{copy.homePage.indicatorsIntro}</p>
        <ol className="mt-8 border-y border-line">
          {INDICATOR_IDS.map((id, index) => (
            <li key={id} className="border-b border-line last:border-b-0">
              <Link
                href={indicatorHref[id]}
                className="group grid gap-3 py-6 sm:grid-cols-[7rem_1fr] sm:items-baseline"
              >
                <span className="flex items-center gap-3 font-editorial text-lg text-ink">
                  <span className="h-px w-6 bg-gold" aria-hidden="true" />
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span>
                  <span className="block font-editorial text-2xl text-ink motion-safe:transition-colors group-hover:text-institutional">
                    {copy.indicators[id].name}
                  </span>
                  <span className="mt-2 block leading-relaxed text-ink">{copy.indicators[id].summary}</span>
                </span>
              </Link>
            </li>
          ))}
        </ol>
      </section>

      <section className="mt-20 max-w-3xl border-t border-line pt-10">
        <h2 className="font-editorial text-3xl text-ink">{copy.homePage.proposalHeading}</h2>
        <p className="mt-4 text-lg leading-relaxed text-ink">{copy.homePage.proposal}</p>
      </section>
    </ContentColumn>
  );
}
