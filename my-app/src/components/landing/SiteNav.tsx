import Link from "next/link";

const NAV_LINKS = [
  { href: "#product", label: "Product" },
  { href: "#pricing", label: "Pricing" },
  { href: "#faq", label: "FAQ" },
];

export default function SiteNav() {
  return (
    <header className="sticky top-0 z-50 border-b border-hairline/70 bg-ink/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <Link href="/" className="flex items-center gap-2">
          <span className="grid h-7 w-7 place-items-center rounded-md bg-amber text-sm font-bold text-ink">
            F
          </span>
          <span className="font-display text-lg tracking-tight text-paper">
            Flowdesk
          </span>
        </Link>

        <nav className="hidden items-center gap-8 text-sm text-paper-dim md:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="transition-colors hover:text-paper"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <Link
            href="/dashboard"
            className="hidden text-sm text-paper-dim transition-colors hover:text-paper sm:inline"
          >
            Sign in
          </Link>
          <Link
            href="/dashboard"
            className="rounded-md bg-amber px-4 py-2 text-sm font-semibold text-ink transition-transform hover:scale-[1.03]"
          >
            Start free
          </Link>
        </div>
      </div>
    </header>
  );
}
