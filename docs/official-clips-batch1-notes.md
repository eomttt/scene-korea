# Official YouTube clip posters · Batch 1 · 2026-12-24

Adds an optional **official clip poster** as **slide 1** of tour carousels. Location photographs stay intact as slides 2+. No copyrighted video frames are downloaded or committed under `public/images/`.

## Schema

- Runtime mapping: `src/domains/drama/data/official-clips.json` (one clip → one or more `routeIds`).
- Provenance: [reviewed-official-clips.json](reviewed-official-clips.json).
- `drama-routes.ts` attaches `route.officialClip` when present; tours without a clip render unchanged.
- Primary `route.image` / gallery `images[]` remain licensed location photos (Blob or local WebP). The clip is a separate slide ahead of those photos in the carousel UI only.

## Verification bar

For every included video:

1. YouTube oEmbed (`/oembed?url=…&format=json`) returned HTTP 200 and is embeddable.
2. `author_name` / channel is an official distributor, broadcaster, or platform channel (Netflix / Netflix K-Content / Netflix regional, tvN DRAMA, JTBC Drama, SBS, MBCdrama, CJ ENM Global, Prime Video, Sony Pictures Animation, …).
3. Title matches the exact drama/film (or that work’s season trailer when the route is season-specific).
4. Thumbnail `https://i.ytimg.com/vi/<id>/maxresdefault.jpg` (or documented fallback) returned HTTP 200 with a real JPEG (not the 120×90 placeholder).

Verified at **2026-12-24**.

## Batch 1 coverage

| Metric | Value |
| --- | --- |
| Unique official clips | **32** |
| Tours with clip slide 1 | **38** |
| Priority works skipped | **1** (`Love in the Big City`) |
| Phase 1 expansion routes covered | **18 / 19** |
| Phase 2 Batch 1 routes covered | **20 / 20** |

### Shared clips (same work, multiple tours)

| Work | Video | Routes |
| --- | --- | --- |
| KPop Demon Hunters | `AzCAwdp1uIQ` | downtown-seoul, gangnam-jamsil |
| Can This Love Be Translated? | `tNZG1aLBATY` | seoul-stand-ins, gyeonggi-italy |
| Dynamite Kiss | `x4W9cq3O3nE` | seoul-riverside, east-jeju |
| Butterfly | `RBmyiyZba3s` | seoul-espionage, busan-chungmu-market |
| Bon Appétit, Your Majesty | `AKovyWZKBpw` | mungyeong-saejae, andong-gosanjeong |
| When Life Gives You Tangerines | `4ECAaQkNAbc` | east-jeju-childhood, gochang-canola |

Squid Game uses **two** clips: Season 1 trailer → `squid`; Season 2 trailer → `squid-s2-jongno-recruiter`.

## Skipped / future batch

| Work | Route | Reason |
| --- | --- | --- |
| Love in the Big City | `love-in-the-big-city-seoul` | No embeddable trailer on an allowlisted official distributor/broadcaster channel in this pass (candidates were a regional cinema chain upload and a fan/clip channel). |

## UI notes

- **Cards:** still `<img>` / `next/image` thumbnail + discreet play/clip cue; no iframe.
- **Detail:** poster `object-cover`; play swaps to `youtube-nocookie` embed with `autoplay=1&rel=0`; iframe unmounts when leaving slide 1; auto-rotate pauses while playing; channel attribution + Watch on YouTube link.
- **Config:** `i.ytimg.com` added to `images.remotePatterns`. No CSP `frame-src` was previously set; none required for OpenNext/Workers beyond existing security headers.
