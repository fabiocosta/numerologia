import { NumberDisplay } from "./NumberDisplay";
import { surfaceCard } from "./surface";

export function LifeCycleCard({
  title,
  detail,
  value,
  pendingLabel,
}: {
  title: string;
  detail: string;
  value: number | null;
  pendingLabel: string;
}) {
  return (
    <article className={surfaceCard}>
      <p className="text-xs font-medium uppercase tracking-[0.16em] text-institutional">{detail}</p>
      <h3 className="mt-3 font-editorial text-2xl text-ink">{title}</h3>
      <div className="mt-6">
        <NumberDisplay value={value} pendingLabel={pendingLabel} />
      </div>
    </article>
  );
}
