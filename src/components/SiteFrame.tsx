import { DEFAULT_LOCALE, getMessages } from "@/domains/internationalization";

import { Footer } from "./Footer";
import { Header } from "./Header";

export function SiteFrame({ children }: { children: React.ReactNode }) {
  const copy = getMessages(DEFAULT_LOCALE);

  return (
    <div className="flex min-h-screen flex-col">
      <a
        href="#content"
        className="absolute left-4 top-4 z-50 -translate-y-24 rounded-md bg-institutional px-4 py-2 text-sm text-white focus:translate-y-0"
      >
        {copy.shell.skip}
      </a>
      <Header />
      <main id="content" className="flex-1">
        {children}
      </main>
      <Footer />
    </div>
  );
}
