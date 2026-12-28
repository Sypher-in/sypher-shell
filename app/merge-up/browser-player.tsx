"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

// The browser build of the game, hosted on itch.io and shown in itch.io's own embed frame.
// The number is the id of the uploaded build: a new upload on itch.io gets a new id, and
// this line must follow it. The colour is the game's own background, shown while it loads.
const EMBED_URL = "https://itch.io/embed-upload/22086779?color=14161b";
export const ITCH_PAGE = "https://lazycocoon.itch.io/merge-up";
// Sent by a "Play in your browser" button anywhere on the page.
const START = "merge-up:play";

/** Starts the game in the player and brings it into view. */
export function PlayHereButton() {
  return (
    <a
      href="#play"
      onClick={() => window.dispatchEvent(new Event(START))}
      className="btn btn-secondary px-6 py-3 text-[15px]"
    >
      Play in your browser
    </a>
  );
}

/**
 * The game, playable on the page. It opens as a picture of the board with a play button, so
 * the page stays light; the game itself is only fetched once someone asks for it.
 */
export function BrowserPlayer() {
  const [playing, setPlaying] = useState(false);
  const frame = useRef<HTMLIFrameElement>(null);

  useEffect(() => {
    const start = () => setPlaying(true);
    window.addEventListener(START, start);
    return () => window.removeEventListener(START, start);
  }, []);

  // Keys go to the game as soon as it is on the page.
  useEffect(() => {
    if (playing) frame.current?.focus({ preventScroll: true });
  }, [playing]);

  return (
    <div id="play" className="mx-auto w-full max-w-[380px] scroll-mt-6 md:max-w-none">
      <div className="relative aspect-[9/16] overflow-hidden rounded-[28px] border border-hairline bg-[#14161b]">
        {playing ? (
          <iframe
            ref={frame}
            src={EMBED_URL}
            title="Merge Up, playable here"
            allow="fullscreen; autoplay"
            allowFullScreen
            className="absolute inset-0 size-full border-0"
          />
        ) : (
          <button
            type="button"
            onClick={() => setPlaying(true)}
            aria-label="Play Merge Up here in your browser"
            className="group absolute inset-0 size-full cursor-pointer"
          >
            <Image
              src="/merge-up/play.webp"
              alt="A board of numbered tiles up to 1024, with the next tile aimed at a column."
              width={720}
              height={1280}
              loading="eager"
              fetchPriority="high"
              sizes="(min-width: 768px) 360px, 380px"
              className="size-full object-cover"
            />
            <span className="absolute inset-0 bg-black/35 transition-colors duration-200 group-hover:bg-black/45" />
            <span className="absolute inset-0 flex flex-col items-center justify-center gap-4">
              <span className="flex size-[84px] items-center justify-center rounded-full bg-white shadow-[0_10px_30px_rgba(0,0,0,0.45)] transition-transform duration-200 group-hover:scale-105">
                <svg viewBox="0 0 24 24" aria-hidden className="ml-1 size-9 fill-[#14161b]">
                  <path d="M7 4.5v15a1 1 0 0 0 1.52.85l12-7.5a1 1 0 0 0 0-1.7l-12-7.5A1 1 0 0 0 7 4.5z" />
                </svg>
              </span>
              <span className="rounded-full bg-black/60 px-4 py-1.5 text-[15px] font-semibold tracking-tight text-white">
                Play here
              </span>
            </span>
          </button>
        )}
      </div>
      <p className="mt-3 text-center text-[13px] text-ink-faint">
        No install, no ads.{" "}
        <a
          href={ITCH_PAGE}
          target="_blank"
          rel="noopener"
          className="underline decoration-hairline underline-offset-4 transition-colors hover:decoration-ink"
        >
          Open on itch.io
        </a>
      </p>
    </div>
  );
}
