const FEATURES: { title: string; body: string }[] = [
  {
    title: "Boards that match how work actually moves",
    body: "Backlog, in progress, review, done. Drag a task forward and everyone watching the board sees it shift in real time — no refresh, no status meeting.",
  },
  {
    title: "Deadlines that speak up before they're missed",
    body: "Flowdesk surfaces what's due in the next 48 hours on every teammate's morning view, instead of burying it in a filter they have to remember to set.",
  },
  {
    title: "One inbox, not five notification settings",
    body: "Mentions, due dates, and review requests land in a single calm list. Mute a project for a week without missing the one thing that needed you.",
  },
  {
    title: "Context that travels with the task",
    body: "Comments, file links, and decision history stay attached to the card itself — so the answer to 'why did we do it this way' is always one click away.",
  },
];

export default function Features() {
  return (
    <section id="product" className="border-b border-hairline px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <div className="max-w-xl">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-teal">
            What you get
          </p>
          <h2 className="mt-4 font-display text-4xl tracking-tight text-paper">
            Built for the work, not the workflow diagram.
          </h2>
        </div>

        <div className="mt-14 grid gap-px overflow-hidden rounded-xl border border-hairline bg-hairline sm:grid-cols-2">
          {FEATURES.map((feature) => (
            <div key={feature.title} className="bg-panel p-8">
              <h3 className="font-display text-xl text-paper">
                {feature.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-paper-dim">
                {feature.body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
