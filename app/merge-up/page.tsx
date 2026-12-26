import type { Metadata } from "next";
import Image from "next/image";
import { SiteHeader } from "../_components/site-header";
import { SiteFooter } from "../_components/site-footer";

export const dynamic = "force-static";

const URL = "https://sypher.in/merge-up";
const PLAY_LISTING = "https://play.google.com/store/apps/details?id=com.merge.mergeup";
// The referrer shows up in Play Console, so installs from this page can be counted.
const PLAY_URL = `${PLAY_LISTING}&referrer=utm_source%3Dsypher.in%26utm_medium%3Dweb`;
const POLICY = "/mergeup-privacy-policy.html";
const ABOUT =
  "Drop number tiles, merge equal ones and climb to 2048 and beyond. Merge Up is a free number puzzle for Android that plays offline.";

export const metadata: Metadata = {
  title: "Merge Up, a 2048 drop number puzzle for Android",
  description: ABOUT,
  keywords: [
    "2048 drop game",
    "drop number puzzle",
    "merge number game",
    "number block puzzle",
    "offline number puzzle",
  ],
  alternates: { canonical: URL },
  openGraph: {
    type: "website",
    siteName: "Sypher",
    title: "Merge Up, a 2048 drop number puzzle",
    description: ABOUT,
    url: URL,
    images: [
      {
        url: "/merge-up/banner.png",
        width: 1024,
        height: 500,
        alt: "A number tile flying up a column towards its match, beside the words Drop, Merge, Climb.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Merge Up, a 2048 drop number puzzle",
    description: ABOUT,
    images: ["/merge-up/banner.png"],
  },
};

const rules = [
  {
    title: "Drop",
    text: "Pick a column and send the next tile up it. You always see the two tiles coming.",
  },
  {
    title: "Merge",
    text: "Equal numbers that touch become the next one: 2 and 2 make 4, 4 and 4 make 8, all the way to 2048.",
  },
  {
    title: "Chain",
    text: "One merge can set off another. Every step of a chain scores more than the last.",
  },
];

const shots = [
  {
    file: "chain",
    alt: "A five-step chain in progress, with the score climbing and the word Insane on the board.",
    title: "Chains",
    text: "Line up the board so one drop clears half of it.",
  },
  {
    file: "new-tile",
    alt: "A celebration screen for making the 2048 tile for the first time.",
    title: "Past 2048",
    text: "Endless mode keeps going: 4096, 8192 and up.",
  },
  {
    file: "level",
    alt: "A level where grey stone tiles must be broken within nine drops.",
    title: "Levels",
    text: "Short puzzles with a goal, a drop limit and up to three stars.",
  },
];

const questions = [
  {
    q: "Is it free?",
    a: "Yes. The game shows ads: a small banner, and now and then a full-screen ad when a run or level ends. Ads that pay a reward only play when you choose them.",
  },
  {
    q: "Does it work offline?",
    a: "Yes. You can play both modes without a connection. Ads and the leaderboard need one.",
  },
  {
    q: "How is it different from 2048?",
    a: "In 2048 you slide the whole board. Here you choose a column and drop one tile at a time, so where you place each number matters.",
  },
  {
    q: "Is there a timer?",
    a: "No. Take as long as you like over every drop.",
  },
];

function PlayButton() {
  return (
    <a href={PLAY_URL} target="_blank" rel="noopener" className="btn btn-primary px-6 py-3 text-[15px]">
      Get it on Google Play
      <span className="arrow" aria-hidden>
        &rarr;
      </span>
    </a>
  );
}

export default function MergeUpPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": ["VideoGame", "MobileApplication"],
    name: "Merge Up",
    url: URL,
    description: ABOUT,
    image: "https://sypher.in/icons/merge-up.png",
    screenshot: ["play", ...shots.map((s) => s.file)].map((f) => `https://sypher.in/merge-up/${f}.webp`),
    genre: "Puzzle",
    gamePlatform: "Android",
    operatingSystem: "Android",
    applicationCategory: "GameApplication",
    installUrl: PLAY_LISTING,
    offers: { "@type": "Offer", price: "0", priceCurrency: "INR" },
    author: { "@type": "Organization", name: "Sypher", url: "https://sypher.in" },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <SiteHeader />
      <main className="flex-1">
        <section className="section-wrap grid items-center gap-12 pt-14 pb-16 md:grid-cols-[1fr_320px] md:gap-16 md:pt-20 md:pb-24">
          <div>
            <Image
              src="/icons/merge-up.png"
              alt=""
              width={72}
              height={72}
              className="size-[72px] rounded-[18px]"
            />
            <h1 className="t-display mt-7 text-[clamp(44px,6.4vw,76px)] text-balance">Merge Up</h1>
            <p className="mt-5 max-w-[500px] text-[19px] leading-relaxed text-ink-muted">
              A 2048 puzzle where you drop the tiles. Match equal numbers, set off chains and see how
              far past 2048 you get.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-3">
              <PlayButton />
              <span className="text-[14px] text-ink-faint">Free, with ads. Plays offline.</span>
            </div>
          </div>
          <Image
            src="/merge-up/play.webp"
            alt="A board of numbered tiles up to 1024, with the next tile aimed at a column."
            width={720}
            height={1280}
            loading="eager"
            fetchPriority="high"
            sizes="(min-width: 768px) 320px, 280px"
            className="mx-auto h-auto w-[280px] rounded-[28px] border border-hairline md:w-full"
          />
        </section>

        <section className="border-y border-hairline bg-deep">
          <div className="section-wrap py-14 md:py-20">
            <h2 className="t-display text-[clamp(28px,3.4vw,40px)]">How it plays</h2>
            <dl className="mt-8 grid gap-8 md:grid-cols-3 md:gap-10">
              {rules.map((r) => (
                <div key={r.title}>
                  <dt className="text-[18px] font-semibold tracking-tight">{r.title}</dt>
                  <dd className="mt-2 text-[15px] leading-relaxed text-ink-muted">{r.text}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section className="section-wrap py-14 md:py-20">
          <h2 className="t-display text-[clamp(28px,3.4vw,40px)]">Two ways to play</h2>
          <p className="mt-4 max-w-[560px] text-[16px] leading-relaxed text-ink-muted">
            Chase a high score in endless mode, or work through levels with their own goals. A hammer,
            a swap and an undo help when the board gets tight.
          </p>
          <div className="mt-10 grid grid-cols-1 gap-10 sm:grid-cols-3 sm:gap-6 md:gap-10">
            {shots.map((s) => (
              <figure key={s.file}>
                <Image
                  src={`/merge-up/${s.file}.webp`}
                  alt={s.alt}
                  width={720}
                  height={1280}
                  sizes="(min-width: 640px) 300px, 280px"
                  className="mx-auto h-auto w-full max-w-[280px] rounded-[22px] border border-hairline sm:max-w-none"
                />
                <figcaption className="mx-auto mt-4 max-w-[280px] sm:max-w-none">
                  <span className="block text-[16px] font-semibold tracking-tight">{s.title}</span>
                  <span className="mt-1 block text-[15px] leading-relaxed text-ink-muted">{s.text}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </section>

        <section className="border-t border-hairline bg-deep">
          <div className="section-wrap grid gap-10 py-14 md:grid-cols-[280px_1fr] md:gap-16 md:py-20">
            <h2 className="t-display text-[clamp(28px,3.4vw,40px)]">Questions</h2>
            <div>
              <dl className="grid gap-7">
                {questions.map((item) => (
                  <div key={item.q}>
                    <dt className="text-[16px] font-semibold tracking-tight">{item.q}</dt>
                    <dd className="mt-1.5 max-w-[600px] text-[15px] leading-relaxed text-ink-muted">{item.a}</dd>
                  </div>
                ))}
              </dl>
              <div className="mt-10 flex flex-wrap items-center gap-x-5 gap-y-3">
                <PlayButton />
                <a
                  href={POLICY}
                  className="text-[14px] text-ink-muted underline decoration-hairline underline-offset-4 transition-colors hover:decoration-ink"
                >
                  Privacy policy
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
