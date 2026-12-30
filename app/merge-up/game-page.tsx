import Image from "next/image";
import Link from "next/link";
import { SiteHeader } from "../_components/site-header";
import { SiteFooter } from "../_components/site-footer";
import { BrowserPlayer, PlayHereButton } from "./browser-player";
import { type Challenge, PLAY_LISTING, formatScore, formatTile } from "./challenge";

export const URL = "https://sypher.in/merge-up";
// The referrer shows up in Play Console, so installs from this page can be counted.
const PLAY_URL = `${PLAY_LISTING}&referrer=utm_source%3Dsypher.in%26utm_medium%3Dweb`;
// Installs that come from a shared score are counted apart from the rest.
const CHALLENGE_PLAY_URL = `${PLAY_LISTING}&referrer=utm_source%3Dshare%26utm_medium%3Dweb`;
const POLICY = "/mergeup-privacy-policy.html";
export const ABOUT =
  "Drop number tiles, merge equal ones and climb to 2048 and beyond. Merge Up is a free number puzzle for Android that plays offline.";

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
    q: "Can I try it without installing?",
    a: "Yes. You can play it right on this page, on a computer or a phone. That version has no ads, and it keeps your progress in that browser only.",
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
    q: "What is the cat doing?",
    a: "That is Mochi. It watches you play, and in endless mode it sometimes takes a turn and spoils your plan by dropping your tile where it hurts or swapping two tiles. It never ends your run.",
  },
  {
    q: "Is there a timer?",
    a: "No. Take as long as you like over every drop.",
  },
];

function PlayButton({ href }: { href: string }) {
  return (
    <a href={href} target="_blank" rel="noopener" className="btn btn-primary px-6 py-3 text-[15px]">
      Get it on Google Play
      <span className="arrow" aria-hidden>
        &rarr;
      </span>
    </a>
  );
}

/** The whole Merge Up page. With a challenge it opens on a friend's score to beat. */
export function GamePage({ challenge }: { challenge?: Challenge }) {
  const playUrl = challenge ? CHALLENGE_PLAY_URL : PLAY_URL;
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": ["VideoGame", "MobileApplication"],
    name: "Merge Up",
    url: URL,
    description: ABOUT,
    image: "https://sypher.in/icons/merge-up.png",
    screenshot: ["play", ...shots.map((s) => s.file)].map((f) => `https://sypher.in/merge-up/${f}.webp`),
    genre: "Puzzle",
    gamePlatform: ["Android", "Web browser"],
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
        <section className="section-wrap grid items-center gap-12 pt-14 pb-16 md:grid-cols-[1fr_360px] md:gap-16 md:pt-20 md:pb-24">
          <div>
            <Image
              src="/icons/merge-up.png"
              alt=""
              width={72}
              height={72}
              className="size-[72px] rounded-[18px]"
            />
            {challenge ? (
              <>
                <p className="mt-7 text-[15px] font-semibold tracking-tight text-ink-muted">
                  A friend scored {formatScore(challenge.score)} in Merge Up
                </p>
                <h1 className="t-display mt-2 text-[clamp(44px,6.4vw,76px)] text-balance">
                  Can you beat {formatScore(challenge.score)}?
                </h1>
                <p className="mt-5 max-w-[500px] text-[19px] leading-relaxed text-ink-muted">
                  {challenge.tile ? `They made a ${formatTile(challenge.tile)} tile. ` : ""}
                  Merge Up is a 2048 puzzle where you drop the tiles. Match equal numbers, set off
                  chains and see if you can go higher.
                </p>
              </>
            ) : (
              <>
                <h1 className="t-display mt-7 text-[clamp(44px,6.4vw,76px)] text-balance">Merge Up</h1>
                <p className="mt-5 max-w-[500px] text-[19px] leading-relaxed text-ink-muted">
                  A 2048 puzzle where you drop the tiles. Match equal numbers, set off chains and see
                  how far past 2048 you get.
                </p>
              </>
            )}
            <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-3">
              <PlayButton href={playUrl} />
              <PlayHereButton />
              <span className="text-[14px] text-ink-faint">Free, with ads. Plays offline.</span>
            </div>
          </div>
          <BrowserPlayer />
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

        <section className="border-t border-hairline">
          <div className="section-wrap grid items-center gap-10 py-14 sm:grid-cols-[220px_1fr] md:gap-16 md:py-20">
            <Image
              src="/merge-up/mochi.webp"
              alt="Mochi, the game's cream-coloured cat, grinning."
              width={220}
              height={286}
              className="mx-auto h-auto w-[170px] sm:w-[220px]"
            />
            <div>
              <h2 className="t-display text-[clamp(28px,3.4vw,40px)]">Mind the cat</h2>
              <p className="mt-4 max-w-[560px] text-[16px] leading-relaxed text-ink-muted">
                Mochi sits on your board and watches every drop. Now and then it takes a turn of its own,
                and it is not trying to help. Tap it, rub it, flick it off the board: it comes back.
              </p>
              <p className="mt-5 text-[15px]">
                <Link href="/merge-up/tips" className="underline decoration-hairline underline-offset-4 transition-colors hover:decoration-ink">
                  Tips for merging past 2048
                </Link>
              </p>
            </div>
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
                <PlayButton href={playUrl} />
                <PlayHereButton />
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
