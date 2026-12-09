import type { Metadata } from "next";

import { IndicatorDetail } from "@/components/IndicatorDetail";
import { DEFAULT_LOCALE, getMessages } from "@/domains/internationalization";

const copy = getMessages(DEFAULT_LOCALE);

export const metadata: Metadata = {
  title: copy.indicators["life-cycles"].name,
};

export default function LifeCyclesPage() {
  return <IndicatorDetail indicator="life-cycles" />;
}
