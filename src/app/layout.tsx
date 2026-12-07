import type { Metadata } from "next";

import { DEFAULT_LOCALE, getMessages } from "@/domains/internationalization";

import "./globals.css";

const copy = getMessages(DEFAULT_LOCALE);

export const metadata: Metadata = {
  title: copy.title,
  description: copy.description,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang={DEFAULT_LOCALE}>
      <body>{children}</body>
    </html>
  );
}
