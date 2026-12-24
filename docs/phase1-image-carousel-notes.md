# Phase 1 · Multi-photo carousel & local WebP galleries · 2026-12-24

Phase 1 adds a reusable multi-image gallery schema and carousel UI, and populates the **19 expansion routes** from `src/domains/drama/data/expansion-notes.md` with **3 license-safe WebP photographs each** (57 unique files).

## Schema

`approved-images.json` stays backwards compatible:

- Legacy rows keep flat fields (`image`, `imageCaption`, `credit`, …) for the primary photograph.
- Optional `images[]` (1–5 ordered slides) holds the full gallery. When omitted, the flat fields form a one-image gallery.
- `drama-routes.ts` normalizes both shapes into `route.images`.
- `getImageUrl()` resolves Blob asset ids **or** local public paths under `/images/…`.

Original 100 tours are unchanged: one Blob image, no carousel chrome.

## Storage

New photographs live in the repository at `public/images/tours/<route-id>-<n>.webp` so Cloudflare Workers / OpenNext can serve them as static assets. Existing Vercel Blob URLs and `image-assets.json` entries for the original 100 tours were not modified.

## Rights

Same commercial-reuse bar as [image-rights-review-2026-10-06.md](image-rights-review-2026-10-06.md): Wikimedia Commons `CC0` / `CC BY` / `CC BY-SA` / Public Domain, or KOGL Type 1. No NC/ND, no production stills, no scraped random web photos.

Per-file provenance (author, Commons URL, license + URL, caption/subject, classification, dimensions, SHA-256) is in [reviewed-image-assets-phase1.json](reviewed-image-assets-phase1.json).

## Honest substitutions

| Route | Gap | Substitution |
| --- | --- | --- |
| `xo-kitty-ddp-lotte` | Exact Hanaro Mart branch unnamed | Dongdaemun shopping streets near DDP |
| `dynamite-kiss-east-jeju` | No free-license Secret Forest / Bijarim photo | Jeju Gotjawal forest canopy |
| `dynamite-kiss-east-jeju` | Dolharubang Art Museum grounds | Seongeup / Jungmun dolhareubang sculptures |
| `bon-appetit-andong-gosanjeong` | No free-license Gosanjeong pavilion photo | Woryeonggyo + Andong riverside pavilion scenery |
| `butterfly-busan-chungmu-market` | No free-license Chungmu-dong Coastal Market photo | Nearby Jagalchi Market atmosphere (captioned honestly) |
| `weightlifting-fairy-inha` | Cafeteria interior / Biryong Tower / Ingyeong Lake | Campus exteriors + Songdo street scenery |
| `can-this-love-gyeonggi-italy` | Sanmeoru Farm / Hwiwoo Coffee exteriors | Paju Heyri + Goyang/Ilsan nearby scenery |
| `tangerines-gochang-canola` | Exact Borinara Hagwon Farm canola rows | Gochang barley / green-field photographs |

## Counts

- Routes with galleries: 19 × 3 = **57** WebP files
- Total size under `public/images/tours/`: see `du` / PR report (target compact for Workers static assets)
- Original 100 Blob tours: untouched

## Phase 2 plan (not in this PR)

Expand the original 100 single-image tours to 3–5 photographs in batches of ~20 routes per PR:

1. Seoul central / palace / hanok walks
2. Seoul riverside / Gangnam / Itaewon
3. Busan & coastal films
4. Jeju & island routes
5. Gyeonggi / provinces / heritage sets

Each batch: Commons/KOGL verification → local WebP under `public/images/tours/` → `images[]` on the existing approved row → rights manifest append. Keep Blob primary as slide 1 unless a stronger verified location photo replaces it with full provenance.
