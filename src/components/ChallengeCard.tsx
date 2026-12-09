import { NumberDisplay } from "./NumberDisplay";
import { surfaceCard } from "./surface";

export function ChallengeCard({
  name,
  detail,
  principal,
  principalLabel,
  reference,
  value,
  pendingLabel,
}: {
  name: string;
  detail: string;
  principal: boolean;
  principalLabel: string;
  reference: string;
  value: number | null;
  pendingLabel: string;
}) {
  return (
    <article className={`${surfaceCard} ${principal ? "border-institutional" : ""}`}>
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-xs font-medium uppercase tracking-[0.16em] text-institutional">{detail}</p>
          <h3 className="mt-2 font-editorial text-2xl text-ink">{name}</h3>
        </div>
        {principal ? (
          <p className="rounded-full border border-gold px-3 py-1 text-xs font-medium uppercase tracking-[0.14em] text-ink">
            {principalLabel}
          </p>
        ) : null}
      </div>
      <div className="mt-6">
        <NumberDisplay value={value} pendingLabel={pendingLabel} />
      </div>
      <p className="mt-5 text-sm leading-relaxed text-ink">{reference}</p>
    </article>
  );
}
