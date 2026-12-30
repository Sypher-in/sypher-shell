import type { Metadata } from "next";
import { ABOUT, GamePage, URL } from "./game-page";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "Merge Up: 2048 drop number puzzle, play online or on Android",
  description: ABOUT,
  keywords: [
    "2048 drop game",
    "drop number puzzle",
    "merge number game",
    "number block puzzle",
    "offline number puzzle",
    "drop number game online",
    "number merge game",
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

export default function MergeUpPage() {
  return <GamePage />;
}
