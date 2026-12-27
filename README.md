# Nag-Link

<p align="center">
  <a href="https://nagssho.vercel.app/"><img src="https://img.shields.io/badge/LIVE_DEMO-OPEN_THE_APP-00E676?style=for-the-badge&amp;labelColor=043C2A&amp;logo=googlechrome&amp;logoColor=white" alt="Open the live live_demo" height="46"></a>
</p>

<h3 align="center"><a href="https://nagssho.vercel.app/">&#9654; Live demo: nagssho.vercel.app</a></h3>


A small URL shortener. Paste a link, get a short one back, and the redirect is answered straight out of Redis.

**Live:** https://nagssho.vercel.app

## How it works

| Piece | File | What it does |
|---|---|---|
| Shorten | `app/api/shorten/route.ts` | `POST /api/shorten` with `{ "url": "..." }`. Adds `https://` if the scheme is missing, rejects anything `new URL()` cannot parse with a 400, then stores the target in Upstash Redis. |
| Slugs | same file | `nanoid(5)` plus a `nags` suffix, so a slug looks like `k3f9qnags`. The key is written with a 90-day expiry. |
| Redirect | `app/[slug]/route.ts` | `GET /<slug>` does one Redis `GET` and answers `307` to the stored target. An unknown slug is sent back to `/` rather than a 404 page. |
| Page | `app/page.tsx` | Client component: submit a URL, copy the result, and keep your own history in `localStorage` under `nag-history`. Clearing the list deletes the browser copy only - the link in Redis stays live until it expires. |

## Stack

Next.js 16 (App Router) · React 19 · TypeScript · Tailwind 4 · Upstash Redis (REST) · nanoid · Vercel

## Run it locally

```bash
npm install
```

`.env.local`:

```
UPSTASH_REDIS_REST_URL=...
UPSTASH_REDIS_REST_TOKEN=...
NEXT_PUBLIC_BASE_URL=http://localhost:3000
```

```bash
npm run dev     # http://localhost:3000
npm run build   # production build
```

`NEXT_PUBLIC_BASE_URL` only decides what the returned short URL looks like. On Vercel it falls back to `VERCEL_URL`, and to `http://localhost:3000` when neither is set.

## Limits, stated plainly

- **Slugs are generated, not chosen.** There is no custom-slug field in this version: every link gets 5 random characters plus `nags`.
- **Links expire after 90 days.** The TTL is set on write and there is no renewal path.
- **No click analytics.** Nothing counts hits and nothing is logged per redirect; there is no database, only Redis keys.
- **Needs Upstash.** `lib/redis.ts` throws at import time when the two env vars are missing, so the app will not start without them.
- **No tests.** The validation in `app/api/shorten/route.ts` is the only guard against a bad URL.
