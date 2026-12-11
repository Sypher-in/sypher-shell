import Link from "next/link";
import { ThemeToggle } from "./theme-toggle";

export function SiteHeader() {
  return (
    <header className="border-b border-hairline">
      <div className="section-wrap flex items-center justify-between py-4">
        <Link href="/" className="text-[15px] font-semibold text-ink">
          Sypher
        </Link>

        <nav className="flex items-center gap-5 text-[14px] text-ink-muted">
          <Link href="/#tools" className="hover:text-ink transition-colors">
            Tools
          </Link>
          <Link href="/blog" className="hover:text-ink transition-colors">
            Blog
          </Link>
          <ThemeToggle />
        </nav>
      </div>
    </header>
  );
}
