import { EmptyState } from "./EmptyState";

export function InterpretationSection({
  title,
  pendingTitle,
  pendingBody,
  children,
}: {
  title: string;
  pendingTitle: string;
  pendingBody: string;
  children?: React.ReactNode;
}) {
  return (
    <section className="border-t border-line pt-8">
      <h2 className="font-editorial text-3xl text-ink">{title}</h2>
      <div className="mt-5">
        {children ? children : <EmptyState title={pendingTitle} description={pendingBody} level={3} />}
      </div>
    </section>
  );
}
