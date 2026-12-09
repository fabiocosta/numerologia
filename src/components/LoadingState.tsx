export function LoadingState({ label }: { label: string }) {
  return (
    <div role="status" className="mx-auto flex min-h-[40vh] w-full max-w-3xl flex-col justify-center px-5 sm:px-8">
      <p className="font-editorial text-3xl text-ink">{label}</p>
      <div className="mt-6 h-px w-24 bg-gold motion-safe:animate-pulse" />
    </div>
  );
}
