import type { Metadata } from "next";

import { ContentColumn } from "@/components/ContentColumn";
import { PageHeader } from "@/components/PageHeader";
import { YConfirmation } from "@/components/YConfirmation";
import { DEFAULT_LOCALE, getMessages } from "@/domains/internationalization";

const copy = getMessages(DEFAULT_LOCALE);

export const metadata: Metadata = {
  title: copy.y.title,
};

export default function YConfirmationPage() {
  return (
    <ContentColumn>
      <PageHeader eyebrow={copy.title} title={copy.y.title} lede={copy.y.lead} />
      <YConfirmation labels={copy.y} />
    </ContentColumn>
  );
}
