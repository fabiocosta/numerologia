import Link from "next/link";

import {
  demonstrationReading,
  type IndicatorId,
} from "@/app/demonstration/fixture";
import { DEFAULT_LOCALE, getMessages } from "@/domains/internationalization";

import { ChallengeCard } from "./ChallengeCard";
import { ContentColumn } from "./ContentColumn";
import { DemonstrationNotice } from "./DemonstrationNotice";
import { InterpretationSection } from "./InterpretationSection";
import { LifeCycleCard } from "./LifeCycleCard";
import { NumberDisplay } from "./NumberDisplay";
import { PageHeader } from "./PageHeader";
import { PinnacleCard } from "./PinnacleCard";
import { surfaceCard } from "./surface";

const singleNumberIndicators = new Set<IndicatorId>([
  "expression",
  "soul",
  "personality",
  "life-path",
]);

export function IndicatorDetail({ indicator }: { indicator: IndicatorId }) {
  const copy = getMessages(DEFAULT_LOCALE);
  const indicatorCopy = copy.indicators[indicator];
  const wide = indicator === "life-cycles" || indicator === "pinnacles" || indicator === "challenges";
  const sections = [
    copy.sections.introduction,
    copy.sections.interpretation,
    copy.sections.traits,
    copy.sections.attention,
    copy.sections.development,
  ];

  return (
    <ContentColumn width={wide ? "wide" : "reading"}>
      <Link
        href="/map"
        className="text-sm font-medium text-institutional underline decoration-gold underline-offset-4"
      >
        {copy.navigation.map}
      </Link>
      <div className="mt-8">
        <PageHeader eyebrow={copy.title} title={indicatorCopy.name} lede={indicatorCopy.summary} />
      </div>
      <div className="mt-8">
        <DemonstrationNotice title={copy.demonstration.title} body={copy.demonstration.body} />
      </div>

      {singleNumberIndicators.has(indicator) ? (
        <div className={`${surfaceCard} mt-10`}>
          <NumberDisplay
            value={demonstrationReading.indicators[indicator].value}
            pendingLabel={copy.map.pendingNumber}
            size="hero"
          />
        </div>
      ) : null}

      {indicator === "life-cycles" ? <LifeCycles indicatorCopy={copy} /> : null}
      {indicator === "pinnacles" ? <Pinnacles indicatorCopy={copy} /> : null}
      {indicator === "challenges" ? <Challenges indicatorCopy={copy} /> : null}

      <div className="mt-12 space-y-10">
        {sections.map((title) => (
          <InterpretationSection
            key={title}
            title={title}
            pendingTitle={copy.sections.pendingTitle}
            pendingBody={copy.sections.pendingBody}
          />
        ))}
      </div>
    </ContentColumn>
  );
}

function LifeCycles({ indicatorCopy }: { indicatorCopy: ReturnType<typeof getMessages> }) {
  const titles = {
    first: indicatorCopy.lifeCycles.first,
    second: indicatorCopy.lifeCycles.second,
    third: indicatorCopy.lifeCycles.third,
  } as const;
  const details = {
    first: indicatorCopy.lifeCycles.firstDetail,
    second: indicatorCopy.lifeCycles.secondDetail,
    third: indicatorCopy.lifeCycles.thirdDetail,
  } as const;

  return (
    <div className="mt-12">
      <h2 className="font-editorial text-3xl text-ink">{indicatorCopy.lifeCycles.orderLabel}</h2>
      <p className="mt-4 max-w-3xl leading-relaxed text-ink">{indicatorCopy.lifeCycles.noCurrent}</p>
      <ol className="mt-8 grid gap-4 md:grid-cols-3">
        {demonstrationReading.lifeCycles.cycles.map((cycle) => (
          <li key={cycle.id}>
            <LifeCycleCard
              title={titles[cycle.id]}
              detail={details[cycle.id]}
              value={cycle.value}
              pendingLabel={indicatorCopy.map.pendingNumber}
            />
          </li>
        ))}
      </ol>
      <h3 className="mt-10 font-editorial text-2xl text-ink">{indicatorCopy.lifeCycles.milestones}</h3>
      <ol className="mt-4 grid gap-4 sm:grid-cols-2">
        {demonstrationReading.lifeCycles.transitions.map((transition) => (
          <li key={transition.id} className={surfaceCard}>
            <NumberDisplay
              label={transition.label}
              value={transition.value}
              pendingLabel={indicatorCopy.lifeCycles.pendingAge}
            />
          </li>
        ))}
      </ol>
    </div>
  );
}

function Pinnacles({ indicatorCopy }: { indicatorCopy: ReturnType<typeof getMessages> }) {
  const titles = {
    first: indicatorCopy.pinnacles.first,
    second: indicatorCopy.pinnacles.second,
    third: indicatorCopy.pinnacles.third,
    fourth: indicatorCopy.pinnacles.fourth,
  } as const;

  return (
    <div className="mt-12">
      <h2 className="font-editorial text-3xl text-ink">{indicatorCopy.pinnacles.orderLabel}</h2>
      <p className="mt-4 max-w-3xl leading-relaxed text-ink">{indicatorCopy.pinnacles.noCurrent}</p>
      <ol className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {demonstrationReading.pinnacles.pinnacles.map((pinnacle) => (
          <li key={pinnacle.id}>
            <PinnacleCard
              title={titles[pinnacle.id]}
              value={pinnacle.value}
              pendingLabel={indicatorCopy.map.pendingNumber}
            />
          </li>
        ))}
      </ol>
      <h3 className="mt-10 font-editorial text-2xl text-ink">{indicatorCopy.pinnacles.milestones}</h3>
      <ol className="mt-4 grid gap-4 md:grid-cols-3">
        {demonstrationReading.pinnacles.milestones.map((milestone) => (
          <li key={milestone.id} className={surfaceCard}>
            <NumberDisplay
              label={milestone.label}
              value={milestone.value}
              pendingLabel={indicatorCopy.map.pendingNumber}
            />
          </li>
        ))}
      </ol>
    </div>
  );
}

function Challenges({ indicatorCopy }: { indicatorCopy: ReturnType<typeof getMessages> }) {
  const details = {
    first: indicatorCopy.challenges.first,
    second: indicatorCopy.challenges.second,
    principal: indicatorCopy.challenges.principal,
    fourth: indicatorCopy.challenges.fourth,
  } as const;
  const references = {
    first: indicatorCopy.challenges.band1,
    second: indicatorCopy.challenges.band2,
    principal: indicatorCopy.challenges.band3,
    fourth: indicatorCopy.challenges.band4,
  } as const;

  return (
    <div className="mt-12">
      <h2 className="font-editorial text-3xl text-ink">{indicatorCopy.challenges.orderLabel}</h2>
      <p className="mt-4 max-w-3xl leading-relaxed text-ink">{indicatorCopy.challenges.noCurrent}</p>
      <ol className="mt-8 grid gap-4 md:grid-cols-2">
        {demonstrationReading.challenges.challenges.map((challenge) => (
          <li key={challenge.id}>
            <ChallengeCard
              name={challenge.id}
              detail={details[challenge.slot]}
              principal={challenge.principal}
              principalLabel={indicatorCopy.challenges.principal}
              reference={references[challenge.slot]}
              value={challenge.value}
              pendingLabel={indicatorCopy.map.pendingNumber}
            />
          </li>
        ))}
      </ol>
      <div className="mt-8">
        <h3 className="font-editorial text-2xl text-ink">{indicatorCopy.challenges.bandsTitle}</h3>
        <blockquote className="mt-4 border-l-2 border-gold pl-5 text-sm leading-relaxed text-ink">
          {indicatorCopy.challenges.note}
        </blockquote>
      </div>
    </div>
  );
}
