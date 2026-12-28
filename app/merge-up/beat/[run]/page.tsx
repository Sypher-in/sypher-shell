// sypher.in/merge-up/beat/<score>-<best tile>: the link the game's share button sends.
// It is the game page, opening on the score to beat. The preview picture beside this file
// is what chat apps show for the link.

import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { GamePage, URL } from "../../game-page";
import { formatScore, formatTile, parseRun } from "../../challenge";

type Props = { params: Promise<{ run: string }> };

// No links are built ahead of time; each one is made the first time it is opened.
export function generateStaticParams() {
  return [];
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const challenge = parseRun((await params).run);
  if (!challenge) return {};
  const score = formatScore(challenge.score);
  const title = `Can you beat ${score} in Merge Up?`;
  const description = challenge.tile
    ? `A friend scored ${score} and made a ${formatTile(challenge.tile)} tile in Merge Up, a 2048 drop number puzzle for Android.`
    : `A friend scored ${score} in Merge Up, a 2048 drop number puzzle for Android.`;
  return {
    title,
    description,
    // Every score would be its own near-copy of the game page, so search engines get the one page.
    alternates: { canonical: URL },
    robots: { index: false, follow: true },
    openGraph: { type: "website", siteName: "Sypher", title, description },
    twitter: { card: "summary_large_image", title, description },
  };
}

export default async function BeatPage({ params }: Props) {
  const challenge = parseRun((await params).run);
  if (!challenge) notFound();
  return <GamePage challenge={challenge} />;
}
