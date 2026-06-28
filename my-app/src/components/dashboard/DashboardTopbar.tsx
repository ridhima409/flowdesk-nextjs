export default function DashboardTopbar() {
  return (
    <header className="flex items-center justify-between border-b border-hairline bg-ink px-8 py-4">
      <div>
        <h1 className="font-display text-2xl text-paper">Product launch</h1>
        <p className="text-sm text-paper-dim">9 tasks · 4 teammates</p>
      </div>

      <div className="flex items-center gap-4">
        <label className="relative">
          <span className="sr-only">Search tasks</span>
          <input
            type="text"
            placeholder="Search tasks…"
            className="w-56 rounded-md border border-hairline bg-panel px-3 py-2 text-sm text-paper placeholder:text-paper-dim focus:border-amber focus:outline-none"
          />
        </label>

        <button
          type="button"
          aria-label="Notifications"
          className="relative grid h-9 w-9 place-items-center rounded-md border border-hairline bg-panel text-paper-dim transition-colors hover:text-paper"
        >
          🔔
          <span className="absolute right-1.5 top-1.5 h-1.5 w-1.5 rounded-full bg-amber" />
        </button>

        <div className="flex items-center gap-2 rounded-md border border-hairline bg-panel px-2 py-1.5">
          <span className="grid h-6 w-6 place-items-center rounded-full bg-teal/30 text-xs font-semibold text-teal">
            R
          </span>
          <span className="text-sm text-paper">Ridhima</span>
        </div>
      </div>
    </header>
  );
}
