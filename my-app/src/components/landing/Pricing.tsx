interface Plan {
  name: string;
  price: string;
  period: string;
  description: string;
  features: string[];
  highlighted?: boolean;
}

const PLANS: Plan[] = [
  {
    name: "Starter",
    price: "$0",
    period: "forever",
    description: "For a single project finding its footing.",
    features: ["Up to 3 teammates", "1 active board", "7-day activity history"],
  },
  {
    name: "Team",
    price: "$9",
    period: "per seat / month",
    description: "For teams who ship every week.",
    features: [
      "Unlimited teammates",
      "Unlimited boards",
      "Full activity history",
      "Priority review queue",
    ],
    highlighted: true,
  },
  {
    name: "Scale",
    price: "$19",
    period: "per seat / month",
    description: "For teams coordinating across several projects.",
    features: [
      "Everything in Team",
      "Cross-board reporting",
      "SSO & audit log",
      "Dedicated onboarding",
    ],
  },
];

export default function Pricing() {
  return (
    <section id="pricing" className="border-b border-hairline px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <div className="max-w-xl">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-amber">
            Pricing
          </p>
          <h2 className="mt-4 font-display text-4xl tracking-tight text-paper">
            Pay for seats, not for features you'll never enable.
          </h2>
        </div>

        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {PLANS.map((plan) => (
            <div
              key={plan.name}
              className={`flex flex-col rounded-xl border p-8 ${
                plan.highlighted
                  ? "border-amber bg-panel-raised shadow-[0_0_0_1px_rgba(244,163,64,0.25)]"
                  : "border-hairline bg-panel"
              }`}
            >
              {plan.highlighted && (
                <span className="mb-4 w-fit rounded-full bg-amber px-3 py-1 font-mono text-[10px] uppercase tracking-widest text-ink">
                  Most chosen
                </span>
              )}
              <h3 className="font-display text-2xl text-paper">{plan.name}</h3>
              <p className="mt-2 text-sm text-paper-dim">{plan.description}</p>
              <div className="mt-6 flex items-baseline gap-2">
                <span className="font-display text-4xl text-paper">
                  {plan.price}
                </span>
                <span className="text-sm text-paper-dim">{plan.period}</span>
              </div>
              <ul className="mt-6 flex-1 space-y-3">
                {plan.features.map((f) => (
                  <li
                    key={f}
                    className="flex items-start gap-2 text-sm text-paper-dim"
                  >
                    <span className="mt-1 text-amber">＋</span>
                    {f}
                  </li>
                ))}
              </ul>
              <a
                href="/dashboard"
                className={`mt-8 rounded-md px-5 py-2.5 text-center text-sm font-semibold transition-transform hover:scale-[1.02] ${
                  plan.highlighted
                    ? "bg-amber text-ink"
                    : "border border-hairline text-paper"
                }`}
              >
                Choose {plan.name}
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
