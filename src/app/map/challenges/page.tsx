import type { Metadata } from "next";

import { IndicatorDetail } from "@/components/IndicatorDetail";
import { DEFAULT_LOCALE, getMessages } from "@/domains/internationalization";

const copy = getMessages(DEFAULT_LOCALE);

export const metadata: Metadata = {
  title: copy.indicators.challenges.name,
};

export default function ChallengesPage() {
  return <IndicatorDetail indicator="challenges" />;
}