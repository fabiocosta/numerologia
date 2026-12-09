import Link from "next/link";

import { DEFAULT_LOCALE, getMessages } from "@/domains/internationalization";

import { MainNavigation, type NavItem } from "./MainNavigation";

export function Header() {
  const copy = getMessages(DEFAULT_LOCALE);
  const items: NavItem[] = [
    { href: "/", label: copy.navigation.home, match: "exact" },
    { href: "/map", label: copy.navigation.map, match: "section" },
    { href: "/cuenta", label: "Mi cuenta", match: "section" },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-ivory/95 backdrop-blur-sm">
      <div className="relative mx-auto flex max-w-6xl items-center justify-between gap-6 px-5 py-4 sm:px-8">
        <Link href="/" className="font-editorial text-xl tracking-tight text-ink">
          {copy.title}
        </Link>
        <MainNavigation
          items={items}
          openLabel={copy.navigation.openMenu}
          closeLabel={copy.navigation.closeMenu}
          label={copy.navigation.label}
        />
      </div>
    </header>
  );
}
