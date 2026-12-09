import type { Metadata } from "next";

import { ContentColumn } from "@/components/ContentColumn";
import { FreeSampleReportView } from "@/components/FreeSampleReport";
import { DEFAULT_LOCALE, getMessages } from "@/domains/internationalization";

const copy = getMessages(DEFAULT_LOCALE);

export const metadata: Metadata = {
  title: copy.sample.title,
};

export default function SampleReportPage() {
  return (
    <ContentColumn width="wide">
      <FreeSampleReportView
        labels={{
          title: copy.sample.title,
          loading: copy.sample.loading,
          missingTitle: copy.sample.missingTitle,
          missingBody: copy.sample.missingBody,
          createLabel: copy.sample.createLabel,
          editLabel: copy.sample.editLabel,
          demoBadge: copy.sample.demoBadge,
          nameLabel: copy.sample.nameLabel,
          dateLabel: copy.sample.dateLabel,
          overviewHeading: copy.sample.overviewHeading,
          freeChapterHeading: copy.sample.freeChapterHeading,
          lockedHeading: copy.sample.lockedHeading,
          lockedBadge: copy.sample.lockedBadge,
          preparing: copy.sample.preparing,
          previewLabel: copy.sample.previewLabel,
          openChapter: copy.sample.openChapter,
          waitlistEmail: copy.sample.waitlistEmail,
          waitlistSubmit: copy.sample.waitlistSubmit,
          waitlistSuccess: copy.sample.waitlistSuccess,
          waitlistDuplicate: copy.sample.waitlistDuplicate,
          waitlistInvalid: copy.sample.waitlistInvalid,
          blockersHeading: copy.sample.blockersHeading,
          indicatorNames: {
            expression: copy.indicators.expression.name,
            soul: copy.indicators.soul.name,
            personality: copy.indicators.personality.name,
            "life-path": copy.indicators["life-path"].name,
            "life-cycles": copy.indicators["life-cycles"].name,
            pinnacles: copy.indicators.pinnacles.name,
            challenges: copy.indicators.challenges.name,
          },
        }}
      />
    </ContentColumn>
  );
}
