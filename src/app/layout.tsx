import type { Metadata } from "next";
import { Inter, Lora } from "next/font/google";

import { ReadingDraftProvider } from "@/components/ReadingDraft";
import { SiteFrame } from "@/components/SiteFrame";
import { DEFAULT_LOCALE, getMessages } from "@/domains/internationalization";

import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

const lora = Lora({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-lora",
});

const copy = getMessages(DEFAULT_LOCALE);

export const metadata: Metadata = {
  title: {
    default: copy.title,
    template: `%s · ${copy.title}`,
  },
  description: copy.homePage.lead,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang={DEFAULT_LOCALE} className={`${inter.variable} ${lora.variable}`}>
      <body className="bg-ivory font-sans text-ink antialiased">
        <ReadingDraftProvider>
          <SiteFrame>{children}</SiteFrame>
        </ReadingDraftProvider>
      </body>
    </html>
  );
}
