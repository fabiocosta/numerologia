"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useState } from "react";

export type NavItem = {
  href: string;
  label: string;
  match: "exact" | "section";
};

export function MainNavigation({
  items,
  openLabel,
  closeLabel,
  label,
}: {
  items: NavItem[];
  openLabel: string;
  closeLabel: string;
  label: string;
}) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [menuPath, setMenuPath] = useState(pathname);
  const panelId = useId();

  if (menuPath !== pathname) {
    setMenuPath(pathname);
    setOpen(false);
  }

  useEffect(() => {
    if (!open) {
      return;
    }

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
      }
    }

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  function isActive(item: NavItem) {
    if (item.match === "exact") {
      return pathname === item.href;
    }
    return pathname === item.href || pathname.startsWith(`${item.href}/`);
  }

  return (
    <nav aria-label={label} className="md:flex md:items-center">
      <button
        type="button"
        className="inline-flex min-h-11 items-center rounded-md border border-line bg-surface px-4 text-sm font-medium text-ink md:hidden"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((current) => !current)}
      >
        {open ? closeLabel : openLabel}
      </button>
      <ul
        id={panelId}
        className={`${open ? "absolute inset-x-0 top-full z-50 flex flex-col border-b border-line bg-ivory px-3 py-2" : "hidden"} list-none gap-1 md:static md:inset-auto md:mt-0 md:flex md:w-auto md:flex-row md:items-center md:gap-7 md:border-0 md:bg-transparent md:p-0`}
      >
        {items.map((item) => {
          const active = isActive(item);
          return (
            <li key={item.href}>
              <Link
                href={item.href}
                aria-current={active ? "page" : undefined}
                onClick={() => setOpen(false)}
                className={`block rounded-md px-3 py-2 text-sm text-ink md:px-0 md:py-1 ${
                  active ? "bg-sand md:bg-transparent md:underline md:decoration-gold md:decoration-2 md:underline-offset-8" : ""
                }`}
              >
                {item.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
