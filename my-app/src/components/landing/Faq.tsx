const FAQS: { q: string; a: string }[] = [
  {
    q: "Do you support guest access for clients?",
    a: "Yes. Invite a client as a guest on a single board — they see only that board's cards, not the rest of your workspace.",
  },
  {
    q: "Can I move from Trello or Asana?",
    a: "Import boards as a CSV and Flowdesk maps columns to stages automatically. Most teams are fully migrated within a day.",
  },
  {
    q: "What happens to our data if we cancel?",
    a: "You can export every board to CSV at any time. We keep cancelled workspaces accessible (read-only) for 30 days before deletion.",
  },
  {
    q: "Is there a limit on attachments?",
    a: "Each card can hold up to 200MB in linked files. For most teams that's links to Drive or Figma, not raw uploads.",
  },
];

export default function Faq() {
  return (
    <section id="faq" className="border-b border-hairline px-6 py-24">
      <div className="mx-auto max-w-3xl">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-teal">
          Questions
        </p>
        <h2 className="mt-4 font-display text-4xl tracking-tight text-paper">
          Before you ask support.
        </h2>

        <div className="mt-12 divide-y divide-hairline border-y border-hairline">
          {FAQS.map((item) => (
            <details key={item.q} className="group py-5">
              <summary className="flex cursor-pointer items-center justify-between gap-4 text-left font-display text-lg text-paper">
                {item.q}
                <span className="shrink-0 font-mono text-amber transition-transform group-open:rotate-45">
                  +
                </span>
              </summary>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-paper-dim">
                {item.a}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
