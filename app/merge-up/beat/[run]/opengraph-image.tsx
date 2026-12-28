import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { formatScore, formatTile, parseRun, tileColors } from "../../challenge";

export const alt = "A score to beat in Merge Up, beside the best tile of that game.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// The game's own look: graphite background, orange for the thing to tap, Teko for numbers.
const BG_TOP = "#14161b";
const BG_BOTTOM = "#272b35";
const ORANGE = "#ee6c0a";
const MUTED = "#aeb4c2";

export default async function Image({ params }: { params: Promise<{ run: string }> }) {
  const challenge = parseRun((await params).run);
  const teko = await readFile(join(process.cwd(), "assets/fonts/Teko-Bold.ttf"));
  const score = challenge ? formatScore(challenge.score) : "";
  // Without a best tile the picture shows the 2048 tile, the one the game is named for.
  const tile = challenge?.tile ?? 2048;
  const tileText = formatTile(tile);
  const colors = tileColors(tile);
  // The score is as large as fits beside the tile: Teko's digits are about 0.44 of their size wide.
  const scoreSize = Math.min(236, Math.floor(700 / (0.44 * (score.length + 1))));

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "0 72px",
          backgroundImage: `linear-gradient(180deg, ${BG_TOP}, ${BG_BOTTOM})`,
          fontFamily: "Teko",
          color: "#ffffff",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", width: 720 }}>
          <div style={{ display: "flex", fontSize: 44, letterSpacing: 4, color: ORANGE }}>MERGE UP</div>
          <div style={{ display: "flex", fontSize: 92, lineHeight: 1, marginTop: 14 }}>
            {challenge ? "CAN YOU BEAT" : "DROP. MERGE. CLIMB."}
          </div>
          {challenge ? (
            <div style={{ display: "flex", fontSize: scoreSize, lineHeight: 0.92, marginTop: 6 }}>
              {score}?
            </div>
          ) : null}
          <div style={{ display: "flex", fontSize: 34, letterSpacing: 1, color: MUTED, marginTop: 10 }}>
            2048 DROP NUMBER PUZZLE ON GOOGLE PLAY
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", width: 320 }}>
          <div
            style={{
              width: 280,
              height: 280,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              borderRadius: 52,
              background: colors.face,
              color: colors.text,
              // Teko sits high in its box, so the number is pushed down to the middle.
              paddingTop: 22,
              fontSize: tileText.length > 3 ? 128 : 168,
              lineHeight: 1,
              boxShadow: "0 18px 0 rgba(0,0,0,0.28)",
              transform: "rotate(6deg)",
            }}
          >
            {tileText}
          </div>
          {challenge?.tile ? (
            <div style={{ display: "flex", fontSize: 36, letterSpacing: 2, color: MUTED, marginTop: 44 }}>
              THEIR BEST TILE
            </div>
          ) : null}
        </div>
      </div>
    ),
    { ...size, fonts: [{ name: "Teko", data: teko, style: "normal", weight: 700 }] },
  );
}
