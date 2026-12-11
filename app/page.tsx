import { SiteHeader } from "./_components/site-header";
import { SiteFooter } from "./_components/site-footer";
import { WaitlistForm } from "./_components/waitlist-form";

export const dynamic = "force-static";

const EMAIL = "buildwithshubham.dixit@gmail.com";

interface Item {
  name: string;
  about: string;
  href?: string;
  linkLabel: string;
  external?: boolean;
}

const items: Item[] = [
  {
    name: "Pegasus",
    about: "Keep track of job applications, follow-ups and interview notes.",
    href: "/pegasus",
    linkLabel: "Open",
  },
  {
    name: "Pegasus Clipper",
    about: "A Chrome extension that saves a job posting to Pegasus in one click.",
    href: "https://chromewebstore.google.com/detail/pegasus-%E2%80%94-job-clipper/oghjgddbopcpgdbpgijkkaabiaebedgp",
    linkLabel: "Chrome Web Store",
    external: true,
  },
  {
    name: "Merge Up",
    about: "A number-merging puzzle game for Android.",
    href: "https://play.google.com/store/apps/details?id=com.merge.mergeup",
    linkLabel: "Play Store",
    external: true,
  },
  {
    name: "Reel Hooks",
    about: "A weekly breakdown of what's working in a creator's top reels.",
    linkLabel: "Coming soon",
  },
];

export default function Home() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Sypher",
    url: "https://sypher.in",
    description:
      "A growing library of small SaaS tools, each focused on a single specific job.",
    founder: {
      "@type": "Person",
      name: "Shubham Dixit",
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <SiteHeader />
      <main className="flex-1">
        <div className="section-wrap">
          <div className="max-w-[620px] py-16 md:py-24">
            <h1 className="text-[28px] md:text-[32px] font-semibold tracking-tight leading-tight text-balance">
              Sypher is where I put the small tools I build.
            </h1>
            <p className="mt-4 text-[16px] leading-relaxed text-ink-muted">
              I&rsquo;m Shubham. I make these on my own, usually to fix a
              problem I had myself. Some are out, one is still being built.
            </p>

            <section id="tools" className="mt-14">
              <h2 className="text-[13px] font-medium text-ink-faint">Things I&rsquo;ve made</h2>
              <ul className="mt-3 border-t border-hairline">
                {items.map((item) => (
                  <li key={item.name} className="border-b border-hairline py-4">
                    <div className="flex items-baseline justify-between gap-4">
                      <span className="text-[16px] font-medium">{item.name}</span>
                      {item.href ? (
                        <a
                          href={item.href}
                          {...(item.external
                            ? { target: "_blank", rel: "noopener noreferrer" }
                            : {})}
                          className="shrink-0 text-[14px] text-ink-muted underline underline-offset-4 decoration-hairline hover:text-ink hover:decoration-ink transition-colors"
                        >
                          {item.linkLabel}
                        </a>
                      ) : (
                        <span className="shrink-0 text-[14px] text-ink-faint">
                          {item.linkLabel}
                        </span>
                      )}
                    </div>
                    <p className="mt-1 text-[15px] leading-relaxed text-ink-muted">
                      {item.about}
                    </p>
                  </li>
                ))}
              </ul>
            </section>

            <section id="waitlist" className="mt-14">
              <h2 className="text-[18px] font-semibold tracking-tight">
                Hear when something new is out
              </h2>
              <p className="mt-2 text-[15px] leading-relaxed text-ink-muted">
                I send one email when a new tool launches. Nothing else.
              </p>
              <WaitlistForm source="homepage" />
            </section>

            <p className="mt-14 text-[15px] leading-relaxed text-ink-muted">
              Questions or ideas? Email me at{" "}
              <a
                href={`mailto:${EMAIL}`}
                className="text-ink underline underline-offset-4 decoration-hairline hover:decoration-ink transition-colors"
              >
                {EMAIL}
              </a>
              .
            </p>
          </div>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
