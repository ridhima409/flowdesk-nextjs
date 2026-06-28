import Link from "next/link";

const NAV_ITEMS: { label: string; icon: string; active?: boolean }[] = [
  { label: "Board", icon: "▦", active: true },
  { label: "Inbox", icon: "✉" },
  { label: "Reports", icon: "◷" },
  { label: "Members", icon: "◎" },
  { label: "Settings", icon: "⚙" },
];

export default function DashboardSidebar() {
  return (
    <aside className="flex h-screen w-60 flex-col border-r border-hairline bg-panel px-4 py-6">
      <Link href="/" className="mb-8 flex items-center gap-2 px-2">
        <span className="grid h-7 w-7 place-items-center rounded-md bg-amber text-sm font-bold text-ink">
          F
        </span>
        <span className="font-display text-lg text-paper">Flowdesk</span>
      </Link>

      <nav className="flex flex-1 flex-col gap-1">
        {NAV_ITEMS.map((item) => (
          <a
            key={item.label}
            href="#"
            aria-current={item.active ? "page" : undefined}
            className={`flex items-center gap-3 rounded-md px-3 py-2 text-sm transition-colors ${
              item.active
                ? "bg-panel-raised text-paper"
                : "text-paper-dim hover:bg-panel-raised/60 hover:text-paper"
            }`}
          >
            <span className="text-amber">{item.icon}</span>
            {item.label}
          </a>
        ))}
      </nav>

      <div className="mt-auto rounded-lg border border-hairline bg-panel-raised p-3">
        <p className="font-mono text-[10px] uppercase tracking-widest text-paper-dim">
          Trial
        </p>
        <p className="mt-1 text-sm text-paper">9 days left on Starter</p>
        <Link
          href="/#pricing"
          className="mt-3 block rounded-md bg-amber px-3 py-1.5 text-center text-xs font-semibold text-ink"
        >
          Upgrade
        </Link>
      </div>
    </aside>
  );
}
