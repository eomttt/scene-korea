# Official YouTube clip posters · Batch 2 · 2026-12-24

Extends Batch 1 official clip posters (carousel slide 1) across remaining published tours. No copyrighted video frames were downloaded or committed under `public/images/`. Location photographs stay intact as slides 2+.

## Schema / boundary

- Runtime mapping: `src/domains/drama/data/official-clips.json` (one clip → one or more `routeIds`).
- Provenance: [reviewed-official-clips.json](reviewed-official-clips.json) — all **32** Batch 1 entries preserved; Batch 2 clips marked `"batch": 2`.
- Disjoint from the parallel location-photo PR: no edits to `approved-images.json`, `public/images/tours/*`, phase-2 image docs, README, or Cloudflare/Travelpayouts config.

## Verification bar (same as Batch 1)

For every included video (verified **2026-12-24**):

1. YouTube oEmbed returned HTTP 200 (embeddable).
2. `author_name` / channel is an official distributor, broadcaster, or platform channel.
3. Title matches the exact drama/film (or that work’s season trailer/teaser when appropriate).
4. Thumbnail `maxresdefault` / `sddefault` / `hqdefault` (or documented fallback) returned HTTP 200 with a real JPEG (not the 120×90 placeholder).

## Coverage

| Metric | Before (Batch 1) | After Batch 2 |
| --- | --- | --- |
| Unique official clips | **32** | **75** (+43) |
| Tours with clip slide 1 | **38** / 119 | **110** / 119 (+72) |
| Tours still without a verified clip | **81** | **9** (7 works) |

### Reused existing clips (same work, additional tours)

23 tours appended to Batch 1 `routeIds` for the exact same drama/film:

| Work | Video | Added routes |
| --- | --- | --- |
| Business Proposal | `M-PHcxPyasA` | `business-proposal-jayu-promise` |
| Crash Landing on You | `eXMjTXL2Vks` | `cloy-yeongwol-first-flight` |
| Goblin | `GIAnKeKXzGU` | `goblin-seoul-walls`, `goblin-incheon-summons`, `goblin-yongdap-fateful-meeting` |
| Hometown Cha-Cha-Cha | `z66fazyp3-M` | `hometown-wolpo-first-meeting` |
| Hotel del Luna | `zMWpcJ_n3_o` | `hotel-del-luna-mokpo-front-door` |
| Itaewon Class | `NeaHNQJ1kCo` | `itaewon-finally-us`, `itaewon-yiseo-stairs-rooftop` |
| It’s Okay to Not Be Okay | `89i-Fn2CqQg` | `okay-incheon-first-impressions` |
| King the Land | `AGF16szMOmo` | `king-the-land-parnas-lobby` |
| Kingdom | `4l-yByZpaaM` | `kingdom-mungyeong-gates` |
| Lovely Runner | `5kk0dYa8Ccc` | `lovely-bukchon-future`, `lovely-sapgyoho-second-ride` |
| Mr. Sunshine | `rPJSo4fhtRU` | `mr-sunshine-andong-lets-love` |
| My Love from the Star | `8452AW5GIjM` | `my-love-star-petite-france-kiss` |
| Our Beloved Summer | `p_dDoDQ8u94` | `summer-onbit-documentary-retreat` |
| Queen of Tears | `Gg2D8zrzlOA` | `queen-mungyeong-goodbyes`, `queen-irwol-rooftop-garden` |
| True Beauty | `BhP1eYQ5Pxk` | `true-beauty-namhae-seaside-date` |
| Vincenzo | `S12-4mXCNj4` | `vincenzo-seongsu-coffee-truce`, `vincenzo-chungju-riverside-confession` |
| When Life Gives You Tangerines | `4ECAaQkNAbc` | `tangerines-hallim-homecoming` |

### New clips (43 unique videos → 49 tours)

Notable multi-route shares added in this batch:

| Work | Video | Channel | Routes |
| --- | --- | --- | --- |
| The Glory | `tqVVrTvrI8U` | Netflix K-Content | 2 |
| Parasite | `isOGD_7hNIY` | NEON | 3 |
| Avengers: Age of Ultron | `tmeOjFno6Do` | Marvel Entertainment | 3 |
| Black Panther | `xjDjIWPwcPU` | Marvel Entertainment | 2 |

Other new works (1 route each unless noted): Alchemy of Souls, Pachinko (Apple TV), Past Lives (A24), Train to Busan (Well Go USA), 20th Century Girl, Start-Up, Decision to Leave (CJ ENM Movie), My Demon, Welcome to Samdal-ri, Our Blues, Broker (NEON), Nevertheless, Strong Girl Bong-soon, The King: Eternal Monarch, Navillera, My Liberation Notes, When the Camellia Blooms, Twinkling Watermelon, Romance Is a Bonus Book, While You Were Sleeping, Encounter, Love in the Big City (Plus M Entertainment — official Korean theatrical distributor), The Host (Magnolia 4K restoration trailer), She Was Pretty, Another Miss Oh, Dr. Romantic, Moon Lovers: Scarlet Heart Ryeo, Love in the Moonlight, Fight for My Way, Architecture 101 (Lotte Entertainment International), Ode to My Father, Descendants of the Sun, The Legend of the Blue Sea, Oldboy (NEON restoration trailer), Something in the Rain, Love Rain, Little Forest (Plus M), My Mister, Misaeng: Incomplete Life.

### Love in the Big City (re-check)

Batch 1 skipped this tour because candidates looked like a cinema-chain or fan upload. Re-checked: Plus M Entertainment (`@plusm_entertainment`) published the official theatrical teaser `5VPwCGe9S5c` for the 2024 film — now included.

## Skipped / honest gaps (9 tours · 7 works)

| Work | Route(s) | Reason |
| --- | --- | --- |
| Winter Sonata | `winter-sonata-nami-first-kiss`, `winter-sonata-chuncheon-promise`, `winter-sonata-yongpyong-mountain-love` | No embeddable trailer/teaser on an allowlisted official KBS / Netflix / distributor channel (2002-era; search hits were fan/anime/Animax uploads). |
| Autumn in My Heart | `autumn-heart-sokcho-near-miss` | Same: no official allowlisted trailer found (only fan/compilation/episode clips). |
| Boys Over Flowers | `boys-flowers-daegu-shinhwa` | KBS Drama Classic hosts episode clips only; no official trailer on an allowlisted channel. |
| Coffee Prince | `coffee-prince-buam-quiet-heart` | No MBC/Netflix official trailer found; remaining hits were fan/foreign broadcaster dubs. |
| Dae Jang Geum | `dae-jang-geum-jeju-new-calling` | No MBC/Netflix official trailer; Channel K / fan uploads only. |
| Christmas in August | `christmas-gunsan-photo` | 1998 film — no CJ/Lotte/Showbox/Plus M official YouTube trailer located (fan/archive uploads only). |
| HERO (2007 JP) | `hero-busan-investigation` | Japanese Toho/Fuji theatrical trailer not found on an allowlisted official channel (regional promo / non-studio uploads only). |

## Channel allowlist notes (Batch 2 additions)

Used in addition to Batch 1 channels: Apple TV, A24, NEON, Marvel Entertainment, Well Go USA Entertainment, Magnolia Pictures & Magnet Releasing, Lotte Entertainment (International), KBS WORLD TV / KBS Drama Classic / KBS 한국방송, Plus M Entertainment (플러스엠 엔터테인먼트), CJ ENM Movie, Netflix Malaysia / Philippines.
