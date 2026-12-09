export function NumberDisplay({
  value,
  label,
  pendingLabel,
  size = "card",
}: {
  value: number | null;
  label?: string;
  pendingLabel: string;
  size?: "card" | "hero";
}) {
  const figure = size === "hero" ? "text-6xl sm:text-7xl" : "text-4xl";

  return (
    <div>
      {label ? <p className="text-sm font-medium text-ink">{label}</p> : null}
      <p className={`font-editorial leading-none text-ink ${label ? "mt-3" : ""} ${figure}`}>
        {value === null ? "—" : value}
      </p>
      {value === null ? <p className="mt-3 text-sm font-medium text-institutional">{pendingLabel}</p> : null}
    </div>
  );
}
