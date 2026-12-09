"use client";

import { ContentColumn } from "@/components/ContentColumn";
import { ErrorState } from "@/components/ErrorState";
import { DEFAULT_LOCALE, getMessages } from "@/domains/internationalization";

export default function RouteError({
  error: _error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  void _error;
  const copy = getMessages(DEFAULT_LOCALE);

  return (
    <ContentColumn>
      <ErrorState
        title={copy.states.errorTitle}
        description={copy.states.errorBody}
        retryLabel={copy.states.retry}
        onRetry={reset}
        homeHref="/"
        homeLabel={copy.states.home}
      />
    </ContentColumn>
  );
}
