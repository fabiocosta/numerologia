import Link from "next/link";

import { NumberDisplay } from "./NumberDisplay";
import { surfaceCard } from "./surface";

export function IndicatorCard({
  name,
  description,
  href,
  value,
  pendingLabel,
  openLabel,
}: {
  name: string;
  description: string;
  href: string;
  value: number | null;
  pendingLabel: string;
  openLabel: string;
}) {
  return (
    <article className={`${surfaceCard} flex h-full flex-col`}>
      <h2 className="font-editorial text-2xl text-ink">{name}</h2>
      <div className="mt-6">
        <NumberDisplay value={value} pendingLabel={pendingLabel} />
      </div>
      <p className="mt-5 flex-1 leading-relaxed text-ink">{description}</p>
      <Link
        href={href}
        className="mt-6 inline-flex text-sm font-medium text-institutional underline decoration-gold underline-offset-4"
      >
        {openLabel}
      </Link>
    </article>
  );
}
