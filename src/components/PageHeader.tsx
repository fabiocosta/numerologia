export function PageHeader({
  eyebrow,
  title,
  lede,
}: {
  eyebrow?: string;
  title: string;
  lede?: string;
}) {
  return (
    <header className="max-w-3xl">
      {eyebrow ? (
        <p className="text-xs font-medium uppercase tracking-[0.2em] text-institutional">{eyebrow}</p>
      ) : null}
      <h1 className="mt-4 font-editorial text-4xl leading-tight text-ink sm:text-5xl">{title}</h1>
      {lede ? <p className="mt-5 text-lg leading-relaxed text-ink">{lede}</p> : null}
    </header>
  );
}
