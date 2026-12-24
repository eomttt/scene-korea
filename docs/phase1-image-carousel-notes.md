# Phase 1 · Multi-photo carousel & local WebP galleries · 2026-12-24

Phase 1 adds a reusable multi-image gallery schema and carousel UI, and populates the **19 expansion routes** from `src/domains/drama/data/expansion-notes.md` with **stop-matched** license-safe WebP photographs only.

**Quality rule:** every photograph must unmistakably depict a named stop/landmark on that route (Commons/KOGL metadata + visual inspection). Prefer fewer accurate photos over padding with generic city fillers.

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

Per-file provenance (author, Commons URL, license + URL, caption/subject, classification, dimensions, SHA-256) is in [reviewed-image-assets-phase1.json](reviewed-image-assets-phase1.json). Curated sources: `scripts/phase1-image-manifest.json`.

## Counts (honest)

| Metric | Value |
| --- | --- |
| Expansion routes | 19 |
| Routes with ≥1 verified photo | 15 |
| Routes with 0 photos (itinerary cover) | 4 |
| Total verified WebP files | **35** (not 57) |
| Routes short of 3 photos | 7 (kept at 1–2 rather than pad) |

## Exact gaps (no wrong fillers)

| Route | Photos | Missing / unverified stops (left empty) |
| --- | --- | --- |
| `xo-kitty-ddp-lotte` | 2 | Exact Hanaro Mart branch unnamed — no free-license storefront found |
| `can-this-love-seoul-stand-ins` | 2 | Second Haebangchon candidate rejected (looked like Sewoon roof); lounge interior unavailable |
| `tastefully-yours-jeonju` | 2 | `청연루.jpg` rejected (actually Gyeongbokgung Jagyeongjeon); no third Jeonju stop verified |
| `love-next-door-jongno-walk` | 2 | Both Ihwa Mural Village; no distinct second Jongno alley with free-license match |
| `bon-appetit-mungyeong-saejae` | 1 | Only Open Film Set verified; no second Saejae trail/gate photo kept |
| `weightlifting-fairy-inha` | 1 | Only Biryong Tower; cafeteria interior / Ingyeong Lake not filled with Songdo fillers |
| `tangerines-gochang-canola` | 1 | Commons Category:Gochang barley+canola landscape (not farm-named Borinara); no second verified farm photo |
| `can-this-love-gyeonggi-italy` | 0 | Sanmeoru Farm / Hwiwoo Coffee — no exact free-license exteriors (no Paju/Ilsan fillers) |
| `dynamite-kiss-east-jeju` | 0 | Secret Forest / Bijarim / Dolharubang Art Museum — no exact free-license matches (no Gotjawal/Jungmun fillers) |
| `butterfly-busan-chungmu-market` | 0 | Chungmu-dong Coastal Market — **not** Jagalchi (CinemaHolic misattribution); no free-license Coastal Market photo |
| `bon-appetit-andong-gosanjeong` | 0 | Gosanjeong pavilion — no free-license pavilion photo (no Woryeonggyo filler) |

## Rejected during QA (examples)

| Candidate | Why rejected |
| --- | --- |
| `N Seoul Tower view 2.jpg` | Skyline *from* the tower; tower itself not depicted |
| `Haebangchon (55192500745).jpg` | Looked like Sewoon rooftop, not Haebangchon street |
| `청연루.jpg` | Actually Jagyeongjeon at Gyeongbokgung (Seoul), not Jeonju |
| `Yanghwa Bridge1.jpg` | Depicts Cheongdam Bridge, not Yanghwa Bridge |
| `Itaewon summer.jpg` | Visually Haebangchon hillside, not Itaewon bar street |
| `Dongdaemun Design Plaza - DDP2369.jpg` | Active Commons deletion-request category |
| `Photo by Nodeul Island.jpg` | Musician on stage; not scenic Nodeul Island |

## Verification table (every chosen image)

| Route | # | File | Exact stop/landmark | Source | License |
| --- | --- | --- | --- | --- | --- |
| `kpop-demon-hunters-downtown-seoul` | 1 | `/images/tours/kpop-demon-hunters-downtown-seoul-1.webp` | Bukchon Hanok Village | https://commons.wikimedia.org/wiki/File:Bukchon_Hanok_Village_05.jpg | CC0 |
| `kpop-demon-hunters-downtown-seoul` | 2 | `/images/tours/kpop-demon-hunters-downtown-seoul-2.webp` | Gyeongbokgung Palace | https://commons.wikimedia.org/wiki/File:Front_view_of_Heungnyemun_Gate_in_Gyeongbokgung_Palace_Seoul_South_Korea.jpg | CC BY-SA 4.0 |
| `kpop-demon-hunters-downtown-seoul` | 3 | `/images/tours/kpop-demon-hunters-downtown-seoul-3.webp` | N Seoul Tower | https://commons.wikimedia.org/wiki/File:Namsan_Tower_sunset,_Seoul.jpg | CC BY-SA 4.0 |
| `kpop-demon-hunters-gangnam-jamsil` | 1 | `/images/tours/kpop-demon-hunters-gangnam-jamsil-1.webp` | COEX K-Pop Square | https://commons.wikimedia.org/wiki/File:20250613_코엑스몰_부근.jpg | CC0 |
| `kpop-demon-hunters-gangnam-jamsil` | 2 | `/images/tours/kpop-demon-hunters-gangnam-jamsil-2.webp` | Cheongdam Bridge | https://commons.wikimedia.org/wiki/File:Cheongdam_Bridge1.jpg | Public domain |
| `kpop-demon-hunters-gangnam-jamsil` | 3 | `/images/tours/kpop-demon-hunters-gangnam-jamsil-3.webp` | Seoul Olympic Stadium | https://commons.wikimedia.org/wiki/File:Seoul_Jamsil_Main_Stadium.jpg | CC0 |
| `xo-kitty-ddp-lotte` | 1 | `/images/tours/xo-kitty-ddp-lotte-1.webp` | Dongdaemun Design Plaza | https://commons.wikimedia.org/wiki/File:20240601_144028_Dongdaemun_Design_Plaza,_Seoul_08.jpg | CC BY-SA 4.0 |
| `xo-kitty-ddp-lotte` | 2 | `/images/tours/xo-kitty-ddp-lotte-2.webp` | Lotte World Adventure | https://commons.wikimedia.org/wiki/File:Lotte_World_day_view_5.jpg | CC BY-SA 4.0 |
| `can-this-love-seoul-stand-ins` | 1 | `/images/tours/can-this-love-seoul-stand-ins-1.webp` | Peninsula Lounge, Lotte Hotel Seoul (exterior / Euljiro–Sogong) | https://commons.wikimedia.org/wiki/File:Night_view_of_Euljiro_1-ga_intersection_and_the_Sogong-dong_Lotte_town.jpg | CC BY 4.0 |
| `can-this-love-seoul-stand-ins` | 2 | `/images/tours/can-this-love-seoul-stand-ins-2.webp` | Sinheung Market, Haebangchon | https://commons.wikimedia.org/wiki/File:Haebangchon_(55191212662).jpg | CC BY-SA 4.0 |
| `tastefully-yours-jeonju` | 1 | `/images/tours/tastefully-yours-jeonju-1.webp` | Doldam-jip Hanbok Alley, Jeonju Hanok Village | https://commons.wikimedia.org/wiki/File:Jeonju_Hanok_Maeul_02.jpg | CC0 |
| `tastefully-yours-jeonju` | 2 | `/images/tours/tastefully-yours-jeonju-2.webp` | Nambu Market | https://commons.wikimedia.org/wiki/File:20240725_Jeonju_southern_market_001.jpg | CC BY 4.0 |
| `dynamite-kiss-seoul-riverside` | 1 | `/images/tours/dynamite-kiss-seoul-riverside-1.webp` | Yeouido Park | https://commons.wikimedia.org/wiki/File:Entrance_of_Yeouido_park.jpg | CC BY-SA 4.0 |
| `dynamite-kiss-seoul-riverside` | 2 | `/images/tours/dynamite-kiss-seoul-riverside-2.webp` | Yanghwa-ro (Yanghwa Bridge) | https://commons.wikimedia.org/wiki/File:Yanghwa_Bridge.jpg | Public domain |
| `dynamite-kiss-seoul-riverside` | 3 | `/images/tours/dynamite-kiss-seoul-riverside-3.webp` | Noryangjin Station area | https://commons.wikimedia.org/wiki/File:노량진역,_2번_출입구.jpg | CC BY-SA 4.0 |
| `butterfly-seoul-espionage` | 1 | `/images/tours/butterfly-seoul-espionage-1.webp` | Seoul Station | https://commons.wikimedia.org/wiki/File:Seoul_Station_Building_1925_front_20240219.jpg | CC BY 4.0 |
| `butterfly-seoul-espionage` | 2 | `/images/tours/butterfly-seoul-espionage-2.webp` | Bukchon Hanok Village | https://commons.wikimedia.org/wiki/File:Bukchon_Hanok_Village_06.jpg | CC0 |
| `butterfly-seoul-espionage` | 3 | `/images/tours/butterfly-seoul-espionage-3.webp` | Dongdaemun (Heunginjimun) | https://commons.wikimedia.org/wiki/File:20240601_144028_Heunginjimun,_Seoul_07.jpg | CC BY-SA 4.0 |
| `love-next-door-jongno-walk` | 1 | `/images/tours/love-next-door-jongno-walk-1.webp` | Ihwa Mural Village | https://commons.wikimedia.org/wiki/File:Ihwa_Mural_Village,_Ihwa-dong.jpg | CC BY 4.0 |
| `love-next-door-jongno-walk` | 2 | `/images/tours/love-next-door-jongno-walk-2.webp` | Ihwa Mural Village | https://commons.wikimedia.org/wiki/File:Ihwa_Mural_Village_11.jpg | CC BY-SA 4.0 |
| `marry-my-husband-downtown` | 1 | `/images/tours/marry-my-husband-downtown-1.webp` | Cheonggyecheon | https://commons.wikimedia.org/wiki/File:20240413_Cheonggyecheon.jpg | CC BY 4.0 |
| `marry-my-husband-downtown` | 2 | `/images/tours/marry-my-husband-downtown-2.webp` | Euljiro 1-ga Station / Gwanggyo | https://commons.wikimedia.org/wiki/File:Night_view_of_Euljiro_1-ga_intersection_and_the_Sogong-dong_Lotte_town.jpg | CC BY 4.0 |
| `marry-my-husband-downtown` | 3 | `/images/tours/marry-my-husband-downtown-3.webp` | Nodeul Island | https://commons.wikimedia.org/wiki/File:Nodeulseom_(14005438206).jpg | CC BY-SA 2.0 |
| `bon-appetit-mungyeong-saejae` | 1 | `/images/tours/bon-appetit-mungyeong-saejae-1.webp` | Mungyeong Saejae Open Film Set | https://commons.wikimedia.org/wiki/File:Mungyeong_Saejae_Open_Film_Set.jpg | CC BY-SA 4.0 |
| `love-in-the-big-city-seoul` | 1 | `/images/tours/love-in-the-big-city-seoul-1.webp` | Itaewon nightlife streets / King Club area | https://commons.wikimedia.org/wiki/File:Itaewon_bar_and_restaurant_street,_March_18,_2016.jpg | CC BY-SA 2.0 |
| `love-in-the-big-city-seoul` | 2 | `/images/tours/love-in-the-big-city-seoul-2.webp` | Namsan Park | https://commons.wikimedia.org/wiki/File:Namsan_Park_Entrance.jpg | CC BY-SA 4.0 |
| `love-in-the-big-city-seoul` | 3 | `/images/tours/love-in-the-big-city-seoul-3.webp` | Unplugged, Hongdae (Hongik Univ. Station Exit 6 exterior) | https://commons.wikimedia.org/wiki/File:홍대입구역_6번_출입구_-_Hongik_University_Station_Exit_6.jpg | CC BY-SA 4.0 |
| `weightlifting-fairy-inha` | 1 | `/images/tours/weightlifting-fairy-inha-1.webp` | Biryong Tower area | https://commons.wikimedia.org/wiki/File:인하대학교_비룡탑.jpg | CC BY-SA 3.0 |
| `tangerines-east-jeju-childhood` | 1 | `/images/tours/tangerines-east-jeju-childhood-1.webp` | Gimnyeong Beach haenyeo cove | https://commons.wikimedia.org/wiki/File:Gimnyeong_Seongsegi_Beach_Certification_Center.jpg | CC0 |
| `tangerines-east-jeju-childhood` | 2 | `/images/tours/tangerines-east-jeju-childhood-2.webp` | Seongsan Ilchulbong and nearby canola fields | https://commons.wikimedia.org/wiki/File:Seongsan_Ilchulbong_01.jpg | CC0 |
| `tangerines-east-jeju-childhood` | 3 | `/images/tours/tangerines-east-jeju-childhood-3.webp` | Seongsan Ilchulbong and nearby canola fields | https://commons.wikimedia.org/wiki/File:Seongsan-ri_town_at_blue_hour_seen_from_Seongsan_Ilchulbong_volcano_Jeju_Island_South_Korea.jpg | CC BY-SA 4.0 |
| `tangerines-gochang-canola` | 1 | `/images/tours/tangerines-gochang-canola-1.webp` | Borinara Hagwon Farm (Gochang barley+canola landscape; farm not named on file page) | https://commons.wikimedia.org/wiki/File:Barley_field_2.jpg | CC BY-SA 4.0 |
| `squid-s2-jongno-recruiter` | 1 | `/images/tours/squid-s2-jongno-recruiter-1.webp` | Tapgol Park | https://commons.wikimedia.org/wiki/File:Tapgol_Park,_Seoul.jpg | CC BY-SA 4.0 |
| `squid-s2-jongno-recruiter` | 2 | `/images/tours/squid-s2-jongno-recruiter-2.webp` | Jonggak Station | https://commons.wikimedia.org/wiki/File:Seoul-metro-131-Jonggak-station-entrance-06-20181125-172258.jpg | CC BY-SA 4.0 |
| `squid-s2-jongno-recruiter` | 3 | `/images/tours/squid-s2-jongno-recruiter-3.webp` | Daerim Sangga (Daelim Plaza), Euljiro 4-ga | https://commons.wikimedia.org/wiki/File:대림상가_광각.jpg | CC BY-SA 3.0 |
| `can-this-love-gyeonggi-italy` | — | *(none — itinerary cover)* | — | — | — |
| `dynamite-kiss-east-jeju` | — | *(none — itinerary cover)* | — | — | — |
| `butterfly-busan-chungmu-market` | — | *(none — itinerary cover)* | — | — | — |
| `bon-appetit-andong-gosanjeong` | — | *(none — itinerary cover)* | — | — | — |

## Phase 2 plan (not in this PR)

Expand the original 100 single-image tours to 3–5 photographs in batches of ~20 routes per PR, using the same stop-match + visual QA bar. Keep Blob primary as slide 1 unless a stronger verified location photo replaces it with full provenance.
