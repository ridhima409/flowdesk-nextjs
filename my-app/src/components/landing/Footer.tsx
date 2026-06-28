export default function Footer() {
  return (
    <footer className="px-6 py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 text-sm text-paper-dim sm:flex-row">
        <div className="flex items-center gap-2">
          <span className="grid h-6 w-6 place-items-center rounded-md bg-amber text-xs font-bold text-ink">
            F
          </span>
          <span className="font-display text-paper">Flowdesk</span>
        </div>
        <p>© {new Date().getFullYear()} Flowdesk. Built for teams who ship.</p>
        <div className="flex gap-5">
          <a href="#" className="transition-colors hover:text-paper">
            Privacy
          </a>
          <a href="#" className="transition-colors hover:text-paper">
            Terms
          </a>
          <a href="#" className="transition-colors hover:text-paper">
            Status
          </a>
        </div>
      </div>
    </footer>
  );
}
