import type { Metadata } from "next";

import { BirthDataForm } from "@/components/BirthDataForm";
import { ContentColumn } from "@/components/ContentColumn";
import { PageHeader } from "@/components/PageHeader";
import { DEFAULT_LOCALE, getMessages } from "@/domains/internationalization";

const copy = getMessages(DEFAULT_LOCALE);

export const metadata: Metadata = {
  title: copy.birth.title,
};

export default function BirthDataPage() {
  return (
    <ContentColumn>
      <PageHeader eyebrow={copy.title} title={copy.birth.title} lede={copy.birth.lead} />
      <BirthDataForm labels={copy.birth} />
    </ContentColumn>
  );
}
