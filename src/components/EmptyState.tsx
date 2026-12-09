import Link from "next/link";

export function EmptyState({
  title,
  description,
  action,
  level = 2,
}: {
  title: string;
  description: string;
  action?: { href: string; label: string };
  level?: 2 | 3;
}) {
  const Title = level === 3 ? "h3" : "h2";

  return (
    <div className="rounded-lg border border-dashed border-line bg-sand px-6 py-8">
      <Title className="font-editorial text-2xl text-ink">{title}</Title>
      <p className="mt-3 max-w-xl leading-relaxed text-ink">{description}</p>
      {action ? (
        <Link
          href={action.href}
          className="mt-6 inline-flex min-h-11 items-center rounded-md bg-institutional px-5 py-2 text-sm font-medium text-white motion-safe:transition-colors hover:bg-institutional/90"
        >
          {action.label}
        </Link>
      ) : null}
    </div>
  );
}
