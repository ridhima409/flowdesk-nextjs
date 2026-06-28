export default function CtaBand() {
  return (
    <section className="border-b border-hairline px-6 py-24">
      <div className="mx-auto max-w-3xl text-center">
        <h2 className="font-display text-4xl tracking-tight text-paper sm:text-5xl">
          Move your first task in{" "}
          <span className="text-amber italic">under two minutes.</span>
        </h2>
        <p className="mx-auto mt-5 max-w-md text-paper-dim">
          No setup call, no required integrations. Create a board, add your
          team, and watch the first card move to Done.
        </p>
        <a
          href="/dashboard"
          className="mt-8 inline-block rounded-md bg-amber px-7 py-3 text-sm font-semibold text-ink transition-transform hover:scale-[1.03]"
        >
          Start free — no card needed
        </a>
      </div>
    </section>
  );
}
