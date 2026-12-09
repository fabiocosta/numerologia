export function ContentColumn({
  children,
  width = "reading",
}: {
  children: React.ReactNode;
  width?: "reading" | "wide";
}) {
  const maxWidth = width === "wide" ? "max-w-6xl" : "max-w-3xl";

  return <div className={`mx-auto w-full px-5 py-12 sm:px-8 sm:py-16 ${maxWidth}`}>{children}</div>;
}
