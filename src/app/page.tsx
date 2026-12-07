import { DEFAULT_LOCALE, getMessages } from "@/domains/internationalization";

const copy = getMessages(DEFAULT_LOCALE);

export default function Home() {
  return (
    <main className="mx-auto flex min-h-screen max-w-2xl flex-col gap-10 px-6 py-20">
      <header className="flex flex-col gap-3">
        <p className="text-xs font-medium uppercase tracking-[0.18em] text-stone-500">
          {copy.eyebrow}
        </p>
        <h1 className="text-4xl font-semibold tracking-tight text-stone-900">{copy.title}</h1>
        <p className="text-lg leading-relaxed text-stone-700">{copy.description}</p>
      </header>

      <p className="border-l-2 border-stone-300 pl-4 text-stone-800">{copy.status}</p>

      <section className="grid gap-4">
        <h2 className="text-sm font-medium uppercase tracking-[0.14em] text-stone-500">
          {copy.productsHeading}
        </h2>
        <article className="rounded-lg border border-stone-200 bg-white p-5">
          <h3 className="font-medium text-stone-900">{copy.integralMap}</h3>
          <p className="mt-1 text-stone-600">{copy.integralMapDetail}</p>
        </article>
        <article className="rounded-lg border border-stone-200 bg-white p-5">
          <h3 className="font-medium text-stone-900">{copy.cycles}</h3>
          <p className="mt-1 text-stone-600">{copy.cyclesDetail}</p>
        </article>
        <article className="rounded-lg border border-stone-200 bg-white p-5">
          <h3 className="font-medium text-stone-900">{copy.notebook}</h3>
          <p className="mt-1 text-stone-600">{copy.notebookDetail}</p>
        </article>
      </section>

      <footer className="flex flex-col gap-1 text-sm text-stone-500">
        <p>{copy.languages}</p>
        <p>{copy.currencies}</p>
      </footer>
    </main>
  );
}
