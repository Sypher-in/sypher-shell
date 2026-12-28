/**
 * sypher-shell — next.config.ts
 *
 * Stitches every tool repo's Vercel deployment into the apex domain via rewrites.
 * The browser sees sypher.in/<slug>/* throughout. Cookies set on .sypher.in
 * propagate naturally because rewrites are server-side.
 *
 * IMPORTANT: each tool repo must serve its pages at the same prefix
 * (e.g., reel-hooks repo serves /reel-hooks, not /). See docs/sypher-factory/repo-structure.md.
 */

import createMDX from '@next/mdx';
import type { NextConfig } from 'next';

interface ToolRoute {
  slug: string;
  rewriteTarget: string;
}

// Add a tool here once its Vercel project is live.
// Example: { slug: 'reel-hooks', rewriteTarget: 'https://sypher-tool-reel-hooks.vercel.app' }
const tools: ToolRoute[] = [
  { slug: 'hello', rewriteTarget: 'https://sypher-tool-hello.vercel.app' },
  { slug: 'pegasus', rewriteTarget: 'https://sypher-tool-pegasus.vercel.app' },
  // Temporary host for the Myhealthcare client site (own domain later).
  // Rewrite only — deliberately NOT in lib/tools-registry.ts, so it does not
  // surface on the sypher.in homepage grid, sitemap or pricing as a Sypher tool.
  // The target must match this repo's Vercel production URL (name the Vercel
  // project `sypher-tool-myhealthcare`, or update this line to the real URL).
  { slug: 'myhealthcare', rewriteTarget: 'https://sypher-tool-myhealthcare.vercel.app' },
];

const config: NextConfig = {
  reactStrictMode: true,
  pageExtensions: ['ts', 'tsx', 'mdx'],

  async rewrites() {
    // Two rules per tool:
    //   1) exact /<slug>      → matches the bare prefix without adding a trailing slash
    //   2) /<slug>/:path+     → matches one-or-more deeper segments
    // Using a single /<slug>/:path* (zero-or-more) interpolates to ".../<slug>/" when the
    // path is empty, which Next.js 308s to remove the trailing slash, causing a loop.
    return tools.flatMap((tool) => [
      {
        source: `/${tool.slug}`,
        destination: `${tool.rewriteTarget}/${tool.slug}`,
      },
      {
        source: `/${tool.slug}/:path+`,
        destination: `${tool.rewriteTarget}/${tool.slug}/:path+`,
      },
    ]);
  },

  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          { key: 'X-Frame-Options', value: 'DENY' },
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
        ],
      },
    ];
  },

  async redirects() {
    return [
      // "Beat my score" links may arrive as /merge-up?score=3100&tile=128.
      {
        source: '/merge-up',
        has: [
          { type: 'query', key: 'score', value: '(?<score>\\d{1,9})' },
          { type: 'query', key: 'tile', value: '(?<tile>\\d{1,10})' },
        ],
        destination: '/merge-up/beat/:score-:tile',
        permanent: false,
      },
      {
        source: '/merge-up',
        has: [{ type: 'query', key: 'score', value: '(?<score>\\d{1,9})' }],
        destination: '/merge-up/beat/:score',
        permanent: false,
      },
      {
        source: '/:path*',
        has: [{ type: 'host', value: 'www.sypher.in' }],
        destination: 'https://sypher.in/:path*',
        permanent: true,
      },
    ];
  },
};

const withMDX = createMDX({
  // Plugin paths as strings — Turbopack/webpack serializer requires this.
  options: {
    remarkPlugins: [['remark-gfm', {}]],
    rehypePlugins: [['rehype-slug', {}]],
  },
});

export default withMDX(config);
