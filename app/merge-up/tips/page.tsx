import type { Metadata } from "next";
import Link from "next/link";
import { SiteHeader } from "../../_components/site-header";
import { SiteFooter } from "../../_components/site-footer";
import { PLAY_LISTING } from "../challenge";

export const dynamic = "force-static";

const URL = "https://sypher.in/merge-up/tips";
const TITLE = "2048 drop number tips: how to merge past 2048";
const ABOUT =
  "How to get bigger tiles in a drop number merge puzzle: merge three at once, plan two tiles ahead, set up chains and keep the board open. A short guide to Merge Up.";
const PLAY_URL = `${PLAY_LISTING}&referrer=utm_source%3Dsypher.in%26utm_medium%3Dweb%26utm_campaign%3Dtips`;

export const metadata: Metadata = {
  title: TITLE,
  description: ABOUT,
  alternates: { canonical: URL },
  openGraph: {
    type: "article",
    siteName: "Sypher",
    title: TITLE,
    description: ABOUT,
    url: URL,
    images: [{ url: "/merge-up/banner.png", width: 1024, height: 500 }],
  },
  twitter: { card: "summary_large_image", title: TITLE, description: ABOUT, images: ["/merge-up/banner.png"] },
};

// Every tip is a rule the game really has; change this page when a rule changes.
const tips = [
  {
    title: "Merge three at once",
    text: "Two equal tiles make the next number. Three that touch jump two steps: three 4s become a 16, not an 8. Four 4s become a 32. A well-placed tile next to a pair is worth far more than a plain merge.",
  },
  {
    title: "Read both tiles that are coming",
    text: "You always see the tile in your hand and the one after it. Choose the column for the first so that the second has somewhere good to go.",
  },
  {
    title: "Keep your biggest tiles together",
    text: "Pick one side of the board for the large numbers and build towards it. Big tiles scattered in the middle split the board and block the small ones from meeting.",
  },
  {
    title: "Build a staircase for chains",
    text: "Put a 16 next to an 8 next to a 4. One drop can then set off merge after merge, and every step of a chain scores more than the one before.",
  },
  {
    title: "Do not let one column run away",
    text: "A full column takes no more tiles, and the run ends when the whole board is full. Spread the tiles you cannot use yet across the lower columns.",
  },
  {
    title: "Let the small numbers leave",
    text: "As you reach bigger tiles, the smallest ones leave the board. That frees space, so it can be worth pushing for the next milestone when things are tight.",
  },
  {
    title: "Save the boosters for a real jam",
    text: "The hammer smashes one tile, the swap trades two, and undo takes back your last drop. One of them at the right moment can reopen a board that looks finished.",
  },
  {
    title: "In levels, merge beside the stones",
    text: "Stones never merge. They break when a merge happens right next to them, so plan your pairs where the stones are.",
  },
  {
    title: "Watch the cat",
    text: "In endless mode, Mochi sometimes takes a turn and drops your tile where it hurts, or swaps two of them. It never ends your run, but leave yourself some room for its bad ideas.",
  },
];

export default function TipsPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: TITLE,
    description: ABOUT,
    url: URL,
    image: "https://sypher.in/merge-up/banner.png",
    author: { "@type": "Organization", name: "Sypher", url: "https://sypher.in" },
    about: { "@type": "VideoGame", name: "Merge Up", url: "https://sypher.in/merge-up" },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <SiteHeader />
      <main className="flex-1">
        <article className="section-wrap py-14 md:py-20">
          <p className="text-[14px] text-ink-muted">
            <Link href="/merge-up" className="underline decoration-hairline underline-offset-4 hover:decoration-ink">
              Merge Up
            </Link>
          </p>
          <h1 className="t-display mt-3 max-w-[760px] text-[clamp(36px,5vw,60px)] text-balance">{TITLE}</h1>
          <p className="mt-5 max-w-[620px] text-[18px] leading-relaxed text-ink-muted">
            In Merge Up you pick a column and drop one number at a time. Equal numbers that touch become
            one bigger number. These habits take you further.
          </p>
          <ol className="mt-10 grid max-w-[980px] gap-8 md:grid-cols-2 md:gap-10">
            {tips.map((t, i) => (
              <li key={t.title}>
                <h2 className="text-[19px] font-semibold tracking-tight">
                  {i + 1}. {t.title}
                </h2>
                <p className="mt-2 text-[15px] leading-relaxed text-ink-muted">{t.text}</p>
              </li>
            ))}
          </ol>
          <div className="mt-12 flex flex-wrap items-center gap-x-5 gap-y-3">
            <a href={PLAY_URL} target="_blank" rel="noopener" className="btn btn-primary px-6 py-3 text-[15px]">
              Get it on Google Play
            </a>
            <Link href="/merge-up" className="text-[14px] text-ink-muted underline decoration-hairline underline-offset-4 hover:decoration-ink">
              Play it in your browser
            </Link>
          </div>
        </article>
      </main>
      <SiteFooter />
    </>
  );
}
