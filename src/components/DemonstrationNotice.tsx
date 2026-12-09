export function DemonstrationNotice({ title, body }: { title: string; body: string }) {
  return (
    <aside className="rounded-lg border border-line bg-sand px-5 py-4" data-reading="demonstration">
      <p className="text-xs font-medium uppercase tracking-[0.16em] text-institutional">{title}</p>
      <p className="mt-2 max-w-3xl text-sm leading-relaxed text-ink">{body}</p>
    </aside>
  );
}
