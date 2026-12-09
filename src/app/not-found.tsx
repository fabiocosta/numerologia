import { ContentColumn } from "@/components/ContentColumn";
import { EmptyState } from "@/components/EmptyState";
import { DEFAULT_LOCALE, getMessages } from "@/domains/internationalization";

export default function NotFound() {
  const copy = getMessages(DEFAULT_LOCALE);

  return (
    <ContentColumn>
      <EmptyState
        title={copy.states.notFoundTitle}
        description={copy.states.notFoundBody}
        action={{ href: "/", label: copy.states.home }}
      />
    </ContentColumn>
  );
}