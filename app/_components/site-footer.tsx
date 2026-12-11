const links = [
  { href: "/blog", label: "Blog" },
  { href: "https://github.com/TheBharathProject", label: "GitHub", external: true },
  { href: "/privacy", label: "Privacy" },
  { href: "/terms", label: "Terms" },
];

export function SiteFooter() {
  return (
    <footer className="border-t border-hairline">
      <div className="section-wrap py-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 text-[13px] text-ink-faint">
        <span>&copy; {new Date().getFullYear()} Sypher &middot; Made in India by Shubham Dixit</span>
        <nav className="flex gap-5">
          {links.map((l) => (
            <a
              key={l.label}
              href={l.href}
              {...(l.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              className="hover:text-ink transition-colors"
            >
              {l.label}
            </a>
          ))}
        </nav>
      </div>
    </footer>
  );
}
