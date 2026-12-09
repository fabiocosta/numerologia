import Link from "next/link";

export function ErrorState({
  title,
  description,
  retryLabel,
  onRetry,
  homeHref,
  homeLabel,
}: {
  title: string;
  description: string;
  retryLabel: string;
  onRetry: () => void;
  homeHref: string;
  homeLabel: string;
}) {
  return (
    <div className="border-l-2 border-danger pl-5" role="alert">
      <h1 className="font-editorial text-4xl text-ink">{title}</h1>
      <p className="mt-4 max-w-xl text-lg leading-relaxed text-ink">{description}</p>
      <div className="mt-8 flex flex-wrap gap-3">
        <button
          type="button"
          onClick={onRetry}
          className="inline-flex min-h-11 items-center rounded-md bg-institutional px-5 py-2 text-sm font-medium text-white"
        >
          {retryLabel}
        </button>
        <Link
          href={homeHref}
          className="inline-flex min-h-11 items-center rounded-md border border-line bg-surface px-5 py-2 text-sm font-medium text-ink"
        >
          {homeLabel}
        </Link>
      </div>
    </div>
  );
}
