// A "beat my score" link from the game: sypher.in/merge-up/beat/<score>-<best tile>.
// Everything here is numbers only, so nothing a sender types can end up on the page.

export type Challenge = { score: number; tile: number | null };

export const PLAY_LISTING = "https://play.google.com/store/apps/details?id=com.merge.mergeup";

const RUN = /^(\d{1,9})(?:-(\d{1,10}))?$/;
const MAX_TILE = 2 ** 30;

export function parseRun(run: string): Challenge | null {
  const m = RUN.exec(run);
  if (!m) return null;
  const score = Number(m[1]);
  if (score < 1) return null;
  const tile = m[2] ? Number(m[2]) : null;
  // A tile is always a power of two. Anything else is dropped, the score still counts.
  const real = tile !== null && tile >= 2 && tile <= MAX_TILE && (tile & (tile - 1)) === 0;
  return { score, tile: real ? tile : null };
}

export function formatScore(score: number): string {
  return score.toLocaleString("en-US");
}

// Same short form as the game: 8192, then 16K, 131K, 1M.
export function formatTile(tile: number): string {
  if (tile < 10000) return String(tile);
  const suffixes = ["", "K", "M", "B"];
  let v = tile;
  let tier = 0;
  while (v >= 1000 && tier < suffixes.length - 1) {
    v /= 1000;
    tier += 1;
  }
  return `${Math.round(v)}${suffixes[tier]}`;
}

// The game's tile colours (classic set): hue, saturation, value for 2, 4, 8 ... 2048.
// Higher tiles go round the same wheel again, a little deeper each lap.
const TILE_LAP: [number, number, number][] = [
  [0.985, 0.78, 0.96],
  [0.065, 0.86, 1.0],
  [0.128, 0.92, 0.98],
  [0.245, 0.72, 0.86],
  [0.395, 0.8, 0.78],
  [0.48, 0.86, 0.8],
  [0.545, 0.8, 0.96],
  [0.615, 0.8, 1.0],
  [0.705, 0.66, 0.98],
  [0.79, 0.68, 0.92],
  [0.9, 0.72, 0.98],
];

function hsvToRgb(h: number, s: number, v: number): [number, number, number] {
  const i = Math.floor(h * 6);
  const f = h * 6 - i;
  const p = v * (1 - s);
  const q = v * (1 - f * s);
  const t = v * (1 - (1 - f) * s);
  const rgb = [
    [v, t, p],
    [q, v, p],
    [p, v, t],
    [p, q, v],
    [t, p, v],
    [v, p, q],
  ][i % 6];
  return [rgb[0], rgb[1], rgb[2]];
}

export function tileColors(tile: number): { face: string; text: string } {
  const tier = Math.max(0, Math.round(Math.log2(Math.max(2, tile))) - 1);
  const lap = Math.min(2, Math.floor(tier / TILE_LAP.length));
  const [h, s, v] = TILE_LAP[tier % TILE_LAP.length];
  const [r, g, b] = hsvToRgb(h, Math.min(1, s + 0.06 * lap), v * (1 - 0.1 * lap));
  const hex = (x: number) =>
    Math.round(x * 255)
      .toString(16)
      .padStart(2, "0");
  const luminance = 0.2126 * r + 0.7152 * g + 0.0722 * b;
  return { face: `#${hex(r)}${hex(g)}${hex(b)}`, text: luminance > 0.62 ? "#1c1e24" : "#ffffff" };
}
