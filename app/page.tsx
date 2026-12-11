import Image from "next/image";
import { SiteHeader } from "./_components/site-header";
import { SiteFooter } from "./_components/site-footer";
import { WaitlistForm } from "./_components/waitlist-form";

export const dynamic = "force-static";

const EMAIL = "buildwithshubham.dixit@gmail.com";

interface Item {
  name: string;
  kind: string;
  about: string;
  icon?: string;
  href?: string;
  linkLabel: string;
  external?: boolean;
}

const items: Item[] = [
  {
    name: "Pegasus",
    kind: "Web app",
    about: "Keep track of job applications, follow-ups and interview notes, without the clutter of a spreadsheet.",
    icon: "/icons/pegasus.svg",
    href: "/pegasus",
    linkLabel: "Open Pegasus",
  },
  {
    name: "Merge Up",
    kind: "Android game",
    about: "A number-merging puzzle game. It only asks for a username and keeps your score, nothing else.",
    icon: "/icons/merge-up.png",
    href: "https://play.google.com/store/apps/details?id=com.merge.mergeup",
    linkLabel: "Get it on Play Store",
    external: true,
  },
  {
    name: "Pegasus Clipper",
    kind: "Chrome extension",
    about: "Save a job posting from LinkedIn or any careers page straight into Pegasus in one click.",
    icon: "/icons/pegasus-clipper.png",
    href: "https://chromewebstore.google.com/detail/pegasus-%E2%80%94-job-clipper/oghjgddbopcpgdbpgijkkaabiaebedgp",
    linkLabel: "Add to Chrome",
    external: true,
  },
  {
    name: "Reel Hooks",
    kind: "In progress",
    about: "A weekly breakdown of what's working in a creator's top reels: the hooks, the transcripts, the patterns.",
    linkLabel: "Coming soon",
  },
];

function ItemIcon({ item }: { item: Item }) {
  if (!item.icon) {
    return (
      <span
        className="grid size-14 place-items-center rounded-[16px] bg-saffron text-[26px] text-white t-display"
        aria-hidden
      >
        R
      </span>
    );
  }
  return (
    <Image
      src={item.icon}
      alt=""
      width={56}
      height={56}
      className="size-14 rounded-[16px] shadow-[0_6px_16px_-6px_rgba(0,0,0,0.35)]"
    />
  );
}

function ItemCard({ item }: { item: Item }) {
  const body = (
    <>
      <div className="flex items-start justify-between gap-4">
        <ItemIcon item={item} />
        <span className="rounded-full border border-hairline px-2.5 py-1 text-[12px] text-ink-muted">
          {item.kind}
        </span>
      </div>
      <h3 className="mt-6 text-[20px] font-semibold tracking-tight">{item.name}</h3>
      <p className="mt-2 text-[15px] leading-relaxed text-ink-muted">{item.about}</p>
      <p
        className={`mt-6 text-[14px] font-medium ${
          item.href ? "text-ink" : "text-ink-faint"
        }`}
      >
        {item.linkLabel}
        {item.href && (
          <span className="arrow ml-1.5 inline-block" aria-hidden>
            {item.external ? "↗" : "→"}
          </span>
        )}
      </p>
    </>
  );

  if (!item.href) {
    return <div className="card border-dashed bg-transparent">{body}</div>;
  }
  return (
    <a
      href={item.href}
      {...(item.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className="card card-hover tool-card block"
    >
      {body}
    </a>
  );
}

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
        <section className="section-wrap pt-20 pb-16 md:pt-28 md:pb-24">
          <p className="text-[14px] text-ink-muted">Shubham Dixit &middot; Sypher</p>
          <h1 className="t-display mt-5 max-w-[820px] text-[clamp(44px,6.4vw,80px)] text-balance">
            I build small tools that each do{" "}
            <em className="italic text-ink-muted">one thing</em> properly.
          </h1>
          <p className="mt-7 max-w-[540px] text-[17px] leading-relaxed text-ink-muted">
            Sypher is where they live. Most started as something I needed myself:
            a calmer job tracker, a puzzle game, a way to study reels.
          </p>
          <p className="mt-8 inline-flex items-center gap-2.5 text-[14px] text-ink-muted">
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-saffron opacity-60" />
              <span className="relative inline-flex size-2 rounded-full bg-saffron" />
            </span>
            Now building Reel Hooks
          </p>
        </section>

        <section id="tools" className="border-y border-hairline bg-deep">
          <div className="section-wrap py-16 md:py-20">
            <div className="flex items-baseline justify-between">
              <h2 className="t-display text-[clamp(28px,3.4vw,40px)]">What&rsquo;s out so far</h2>
              <span className="hidden sm:inline text-[14px] text-ink-faint">3 live &middot; 1 on the way</span>
            </div>
            <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2">
              {items.map((item) => (
                <ItemCard key={item.name} item={item} />
              ))}
            </div>
          </div>
        </section>

        <section id="waitlist" className="section-wrap py-16 md:py-24">
          <div className="card grid gap-8 rounded-[20px] p-8 md:grid-cols-2 md:items-center md:gap-12 md:p-12">
            <div>
              <h2 className="t-display text-[clamp(28px,3.4vw,40px)] text-balance">
                Get a note when the next one ships.
              </h2>
              <p className="mt-3 text-[15px] leading-relaxed text-ink-muted">
                One email per launch, nothing else. Or just write to me at{" "}
                <a
                  href={`mailto:${EMAIL}`}
                  className="text-ink underline underline-offset-4 decoration-hairline hover:decoration-ink transition-colors"
                >
                  {EMAIL}
                </a>
                .
              </p>
            </div>
            <div className="md:-mt-5">
              <WaitlistForm source="homepage" />
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
