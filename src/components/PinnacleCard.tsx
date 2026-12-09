import { NumberDisplay } from "./NumberDisplay";
import { surfaceCard } from "./surface";

export function PinnacleCard({
  title,
  value,
  pendingLabel,
}: {
  title: string;
  value: number | null;
  pendingLabel: string;
}) {
  return (
    <article className={surfaceCard}>
      <h3 className="font-editorial text-2xl text-ink">{title}</h3>
      <div className="mt-6">
        <NumberDisplay value={value} pendingLabel={pendingLabel} />
      </div>
    </article>
  );
}
