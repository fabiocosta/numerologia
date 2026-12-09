import { LoadingState } from "@/components/LoadingState";
import { DEFAULT_LOCALE, getMessages } from "@/domains/internationalization";

export default function Loading() {
  return <LoadingState label={getMessages(DEFAULT_LOCALE).states.loading} />;
}
