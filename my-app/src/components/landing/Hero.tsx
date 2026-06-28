const LANES: { label: string; chips: { text: string; delay: string }[] }[] = [
  {
    label: "Backlog",
    chips: [
      { text: "Vendor renewal", delay: "0s" },
      { text: "Referral tracking", delay: "2.4s" },
    ],
  },
  {
    label: "In Progress",
    chips: [
      { text: "Onboarding redesign", delay: "0.9s" },
      { text: "Billing migration", delay: "3.6s" },
    ],
  },
  {
    label: "Review",
    chips: [{ text: "Invite-link bug", delay: "1.8s" }],
  },
];

export default function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-hairline px-6 pt-20 pb-24">
      <div className="mx-auto grid max-w-6xl gap-16 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
        <div className="fade-up">
          <p className="mb-5 font-mono text-xs uppercase tracking-[0.2em] text-amber">
            For teams of 3–40
          </p>
          <h1 className="font-display text-5xl leading-[1.05] tracking-tight text-paper sm:text-6xl">
            Where small teams
            <br />
            <em className="text-amber not-italic font-display italic">
              keep their word.
            </em>
          </h1>
          <p className="mt-6 max-w-md text-lg leading-relaxed text-paper-dim">
            Flowdesk is a board, a deadline, and a calm inbox — nothing a
            tool needs to be that it isn&apos;t. Tasks move left to right.
            Everyone can see where things stand without asking.
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-4">
            <a
              href="/dashboard"
              className="rounded-md bg-amber px-6 py-3 text-sm font-semibold text-ink transition-transform hover:scale-[1.03]"
            >
              Start free — no card needed
            </a>
            <a
              href="#product"
              className="text-sm font-medium text-paper underline decoration-hairline decoration-2 underline-offset-4 transition-colors hover:decoration-amber"
            >
              See how it works
            </a>
          </div>
          <p className="mt-6 font-mono text-xs text-paper-dim">
            14-day trial · 4.8/5 from 600+ small teams
          </p>
        </div>

        {/* Signature element: live pipeline strip */}
        <div
          aria-hidden="true"
          className="relative rounded-2xl border border-hairline bg-panel p-5"
        >
          <div className="mb-4 flex items-center justify-between">
            <span className="font-mono text-xs uppercase tracking-widest text-paper-dim">
              Today&apos;s board
            </span>
            <span className="h-2 w-2 rounded-full bg-amber" />
          </div>
          <div className="grid grid-cols-3 gap-3">
            {LANES.map((lane) => (
              <div
                key={lane.label}
                className="relative h-64 overflow-hidden rounded-lg border border-hairline bg-panel-raised/60"
              >
                <div className="border-b border-hairline px-3 py-2 font-mono text-[10px] uppercase tracking-wider text-paper-dim">
                  {lane.label}
                </div>
                <div className="relative h-full p-2">
                  {lane.chips.map((chip) => (
                    <span
                      key={chip.text}
                      className="pipeline-chip absolute left-2 top-2 w-[88%] rounded-md border border-amber/30 bg-ink px-2 py-1.5 text-[11px] leading-snug text-paper shadow-sm"
                      style={{ animationDelay: chip.delay }}
                    >
                      {chip.text}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
