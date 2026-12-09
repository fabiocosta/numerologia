import type { Metadata } from "next";
import Link from "next/link";

import { ContentColumn } from "@/components/ContentColumn";
import { DemonstrationNotice } from "@/components/DemonstrationNotice";
import { IndicatorCard } from "@/components/IndicatorCard";
import { PageHeader } from "@/components/PageHeader";
import { SessionIdentity } from "@/components/SessionIdentity";
import { INDICATOR_IDS, demonstrationReading, indicatorHref } from "@/app/demonstration/fixture";
import { DEFAULT_LOCALE, getMessages } from "@/domains/internationalization";

const copy = getMessages(DEFAULT_LOCALE);

export const metadata: Metadata = {
  title: copy.map.title,
};

export default function MapPage() {
  return (
    <ContentColumn width="wide">
      <PageHeader eyebrow={copy.title} title={copy.map.title} lede={copy.map.lead} />
      <div className="mt-8">
        <DemonstrationNotice title={copy.demonstration.title} body={copy.demonstration.body} />
      </div>
      <div className="mt-8">
        <SessionIdentity
          locale={DEFAULT_LOCALE}
          nameLabel={copy.map.nameLabel}
          dateLabel={copy.map.dateLabel}
          analysisLabel={copy.map.analysisLabel}
          analysisPending={copy.map.analysisPending}
          sessionNote={copy.map.sessionNote}
          editLabel={copy.map.editData}
          emptyTitle={copy.map.noDraftTitle}
          emptyBody={copy.map.noDraftBody}
          createLabel={copy.map.create}
        />
      </div>
      <p className="mt-6">
        <Link
          href="/map/sample"
          className="inline-flex min-h-11 items-center rounded-md bg-institutional px-5 py-2 text-sm font-medium text-white motion-safe:transition-colors hover:bg-institutional/90"
        >
          {copy.sample.title}
        </Link>
      </p>
      <ul className="mt-10 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {INDICATOR_IDS.map((id) => (
          <li key={id}>
            <IndicatorCard
              name={copy.indicators[id].name}
              description={copy.indicators[id].summary}
              href={indicatorHref[id]}
              value={demonstrationReading.indicators[id].value}
              pendingLabel={copy.map.pendingNumber}
              openLabel={copy.map.open}
            />
          </li>
        ))}
      </ul>
    </ContentColumn>
  );
}
