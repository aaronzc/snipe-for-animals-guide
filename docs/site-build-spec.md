# Site Build Spec — Snipe For Animals Guide

Version: 1.0 (2026-12-05). Author: 鲁班 (parent). Builder: host coding agent — implement EXACTLY this contract. Stop and report on any self-contradiction; do not guess.

## 0. Identity, evidence and posture

- site_type: `game_demand_hub` (Roblox simulator fan guide), English-only launch on the day-one i18n framework.
- Entity (official games API record, read 2026-12-05 18:35 CST): **Snipe For Animals**, place `134649509355224`, universe `10776692342`, developer group **Marde Studios** (`943135088`, verified badge, 3,455,397 members at read), created 2026-11-14T19:03:12.724Z (UTC), listing metadata updated 2026-12-04T22:29:59.381Z (UTC), Simulation / Tycoon, 6-player servers, MorphToR15. Playing 226,451 · Visits 32,733,675 · Favorites 527,122 (live counts at read time, not a window statistic).
- Trend verdict: `do`, ledger `checked_at 2026-12-05T10:15:58Z` — rising on 3-m; young-game gate cleared (0.474x GPTs 4-week, 2.36x GPTs latest week, 15.75x own 12-m average).
- Suggest evidence: probe 2026-12-05 18:2x CST reached=False (Google endpoint network-blocked from both container and host; `n_queries_used: 0` is a transport fault, NOT a real zero). Query surface instead derived from live SERP pull (web search, 2026-12-05): titles players actually publish/search — "codes", "how to play", "guide", "wiki", "range", "dummy stand", "rarities", "animals", "badges", "game passes", "winter update". Page titles below mirror that surface; no invented long-tail.
- SERP verdict (P0 re-check by this build job, 2026-12-05): **contested-crowded with an executable wedge**. On "snipe for animals codes": robloxden.com, pcgamesn.com, games.gg, pockettactics.com, snipeforanimals.com, bloxgamer, bloxgg.org, bloxarchive + dedicated fan domains (snipeforanimals.com, snipeforanimalsgame.wiki, snipeforanimals.org, snipeforanima.wiki, snipeforanimalsdb.wiki — all registered after the 2026-11-14 launch). On guides: snipeforanimals.wiki, robloxguides.org, allthings.how, bloxwaypoint.com, bloxron.com, nisu.io. Wedge (measured, checkable): (1) snipeforanimals.wiki's "how to play" describes mechanics this game does not have (scope zoom upgrades, combo multipliers, points-per-hit scoring — the real game is Range-gated lane catching with pen-per-second income and egg hatches; official listing + other mechanics sources confirm); a mechanically correct beginner/route set is unowned at quality. (2) Nobody ships the complete official records: all 8 badges with live awardedCount/pastDayAwardedCount/winRate rows, both passes with live R$ prices, and a status-labelled codes table with the 100KCCU disagreement stated instead of hidden.
- Domain: NOT purchased (owner buys). Launch origin = `https://snipe-for-animals-guide.pages.dev` (or the assigned `-NNN` variant read back from the Pages project BEFORE the first build — if it differs, that assigned host replaces the origin in `src/lib/site.ts`; the origin literal lives ONLY there — `next.config.ts` and `scripts/static-smoke.mjs` must read it from there, never hold their own literal).
- Capture vs durable: capture-first micro-hub, 11 routes, real facts only.

## 1. Non-negotiable content rules (portfolio standing contract)

1. Every visible string in `src/lib/i18n/messages/en.json` keyed by page path and block. No literal sentence longer than a short label inside page components. One locale = no switcher, no hreflang alternates.
2. No competitor names or links in body copy. ONE footer sentence for provenance: "Figures come from the official Roblox listing, badge and store records and public player reports, checked on the dates shown." Never per-row publisher tags, never a cadence promise ("daily", "every hour"). Publish check DATES only.
3. Status vocabulary for community claims: `official`, `community`, `single report`. Each community row carries one verify-in-game line where it matters. Never label unsourced advice official.
4. A stated count must equal what the page renders: 8 badges, 2 game passes, 4 code rows on /codes (2 active + 1 reported + 1 expired), 5 range gates, 5 dummy tiers, 8 gun tiers, 5 areas, 3 official rarity families. Counts in titles/descriptions use those numbers only where the rendered table matches.
5. Banned visible strings (any casing): `competitor`, `wedge`, `source-count`, `unowned`, `fan wiki`, `our sources`, `sourced`, `sourced material`, `TBD`, `主公`, `freshness gap`, `other sites`, `no one else`, `we cannot confirm`, `← Home`, raw endpoint text, `pub-1751212163990879` visible as text, `daily`, `re-checked every`, `guide grouping only`. Footer identity: "Snipe For Animals Guide" + scope line "Independent fan guide for the Roblox game by Marde Studios." NO affiliation disclaimer sentence elsewhere.
6. Dates shown carry their calendar and timezone where the source gives one: badge/pass records display as `5 December 2026` / `19 Nov 2026, 11:27 UTC` style; the badge win-rate note must say it is the badge API's lifetime award share, not per-catch odds. Pass record `updated` stamps are store edits, not patch history.

## 2. Route table — exact metadata

| path | role | title | H1 | meta description (exact) |
|---|---|---|---|---|
| / | home dashboard (450) | Snipe For Animals on Roblox — Codes, Range, Badges & Animals | Snipe For Animals Guide | A player guide to Snipe For Animals on Roblox: working codes, the Range gates for every area, all eight badges with official award counts, and the gun and dummy ladders. |
| /codes | task (450) | Snipe For Animals Codes (December 2026) | Snipe For Animals Codes | The Snipe For Animals codes working as of 5 December 2026, what each boost gives, how to redeem them in the Shop, and why a rejected code fails. |
| /how-to-play | support/overview (350) | How to Play Snipe For Animals: Loop, Controls and Pen Income | How to Play Snipe For Animals | What Snipe For Animals is, how the snipe-pen-train loop runs, which controls matter in your first hour, and what the game's description actually promises. |
| /range | task (450) | Snipe For Animals Range: Dummy Stands and Area Gates | Snipe For Animals Range | Every reported Range gate from Savanna at 750 to Swamp at 200,000, the dummy stand ladder that raises it, and what to train before chasing guns. |
| /animals | task (450) | Snipe For Animals Animals: Rarities, Mutations and the Index | Snipe For Animals Animals | How catches, eggs, sizes and mutations work in Snipe For Animals: the official Rainbow, Mystery and Colossal lines, the 1-in-25,000 ladder, and the Animal Index stages. |
| /badges | task (450, table-driven, complete rows) | Snipe For Animals Badges: Award Counts and Win Rates | Snipe For Animals Badges | The eight official Snipe For Animals badges with each award count, lifetime win rate and unlock condition, read from the Roblox badge records on 5 December 2026. |
| /game-passes | purchase (650) | Snipe For Animals Game Passes: x2 Range and x2 Money Prices | Snipe For Animals Game Passes | Both Snipe For Animals game passes with live Robux prices, what each multiplier actually doubles, which to buy first, and what free play already covers. |
| /winter-update | support (350) | Snipe For Animals Winter Update: What Changed | Snipe For Animals Winter Update | The Winter is Coming! update reported for 5 December 2026: the Snow biome gate, the WINTERISCOMING boost and what players report changes, dated and labelled. |
| /about | policy (300) | About This Guide — Snipe For Animals | About This Guide | What this independent Snipe For Animals guide covers, how its figures are dated, and where game or account problems actually belong. |
| /privacy | policy (300) | Privacy Policy — Snipe For Animals Guide | Privacy Policy | How this Snipe For Animals fan guide handles visitor data, scripts installed and links to Roblox, effective 5 December 2026. |
| /contact | policy (300) | Contact and In-Game Help — Snipe For Animals Guide | Contact and In-Game Help | Where to send feedback about this guide and where Roblox or Snipe For Animals account and purchase problems must go instead. |

Nav (already in `src/lib/routes.ts`): Home first, then wedges `/codes /how-to-play /range` contiguous, then ordinary `/animals /badges /game-passes /winter-update`. More menu must NOT render (empty). Footer: About/Privacy/Contact + official links.

## 3. Page modules (ordered). Facts come ONLY from `src/data/*.json` frozen payloads.

### /codes
1. TitleBand: H1 + "Working codes checked 5 December 2026" eyebrow (player date, not process talk).
2. Codes table (`codes.json.codes`, 4 rows): Code | Reward | Status | Checked. Rows WINTERISCOMING (active; reward note verbatim from payload), R4NG3 (active; digit-3 note from payload), 100KCCU (status must read Reported; the row states the disagreement — two guides working 3 Dec, one retired same day, low tracker vote share — plus the try-once advice), CRIMSON (expired; granted 1 Lucky Snipe before 4 Dec). Copy button per code (native clipboard + localised feedback).
3. Expired block: the one dated row (CRIMSON) — not "there are no more expired codes ever".
4. Redeem steps (`codes.json.redemption.steps`, 5 ordered, Shop→bottom→"Enter code here" box→type exactly→REDEEM).
5. Why a code fails (`codes.json.failure_cases`, 4 rows: case-sensitivity, retired milestone codes, checkout star codes, redeemed-while-idle).
6. What the boosts are for: one paragraph tying 2x Money to pen income and 2x Training to Range gates (loop facts from listing text). Player judgement, no provenance narration.
7. Next-step links (visible, contextual): → /range (spend the training boost at a dummy stand), → /game-passes (permanent x2 alternatives), → /winter-update. FAQ: none invented — omit FAQ schema.

### /how-to-play — THE OVERVIEW PAGE (ships as a deliverable)
Must contain, in order: (a) what the game is + publisher + place ID + live count line (games.json); (b) the core loop in order from the official listing text: snipe an animal as far as you can → keep catches in your pen to earn money → buy better guns to catch rarer animals → train on dummy stands to boost Range → reach new areas with stronger and rarer animals; (c) run rules and limits: Range caps what you can hit (Too Far! warning past the MAX RANGE marker — community), 6-player servers, no published end — the Animal Index and the eight badges are the endgame (listing + badge records); (d) every element the listing names, one line each: Pen, Guns, Range, Dummy stands, Areas, Rarity ladder, Badges, Codes; (e) links INTO EVERY task page (/codes /range /animals /badges /game-passes /winter-update) — smoke asserts all six anchors exist. FAQ none.

### /range
1. H1 + "Range gates as reported on 5 December 2026" band (community vocabulary throughout — the gates are player-reported).
2. Gate table (`community-facts.json.range_gates`, 5 rows): Area | Range | Status label. 750 Savanna → 3,000 Jungle → 15,000 Desert → 50,000 Snow → 200,000 Swamp.
3. Dummy stand ladder (`dummy_stands`, 5 rows) with the one-line note that costs are single-report and move with updates. The gun ladder (`guns`, 8 rows) renders as the "what to buy on the way" table, same single-report label — Range is the gate, guns only help within it (listing wording "buy better guns to catch rarer animals").
4. How Range interacts with catches: farther shots reach farther biomes; changing shot distance along the lane selects the herd (mechanics rows from payload, labelled).
5. The training cadence (advice, labelled): shoot until the pen earns → run a focused dummy block → convert the new Range into farther catches (community practice).
6. Next links: /animals (what the new areas unlock), /game-passes (x2 Range), /codes (R4NG3 while training). FAQ none.

### /animals
1. Official frame: the listing promises rarer animals via stronger guns and new areas; Rainbow, Mystery and Colossal appear verbatim in official badge lines; the badge ladder proves catches rarer than 1-in-25,000 and 1-in-1,000,000 exist.
2. Catch flow (community, labelled): shot → egg → hatch with size and sometimes mutation → pen slot pays cash per second; bigger/mutated earn more; Equip Best loads top earners.
3. Animal Index: stages exist (Collector badge "Complete a stage of the Animal Index"; Master Hunter "Complete every stage") — per-stage species lists are not published; say so as the honest missing state, do NOT invent a species table.
4. Rarity words row: Rainbow / Mystery / Colossal official; Normal/Golden result rolls and Gold/Ruby mutations are community wording — label them.
5. Next links: /badges, /range. FAQ none.

### /badges
1. H1 + "Official badge records read 5 December 2026" band.
2. Eight rows (descending awardedCount): badge icon (its own file, alt = badge name), name, exact unlock line from payload, awardedCount (formatted 4,688,799 style), winRatePercentage (labelled "lifetime award share — how many players ever reached it, not your odds per catch"), pastDayAwardedCount, created date.
3. Reading the numbers: one block — Rookie Hunter is near-universal (1.0) while Master Hunter (complete every Animal Index stage) has reached only ~6 thousand players at 0.002: that is the real long-game wall; One in a Million at 0.066 puts a number on how deep the catch ladder goes.
4. Next links: /animals, /winter-update. FAQ none.

### /game-passes (650 words — decision support, not prose restatement)
1. Table of both passes from `game-passes.json`: Pass | Price (R$) | For sale | Record dates (created 19 Nov 2026 UTC; store edit 4 Dec 2026 UTC). The names x2 Range / x2 Money are the official wording; both records print an empty developer description — say that plainly.
2. What each pass doubles: Money → pen cash per second (listing: pens earn money); Range → your Range stat, the same lever dummy stands train (listing). Both effects are the names + listing systems, not invented per-pass mechanics.
3. What the passes do NOT do: neither raises catch luck (no official luck pass exists in the two records); a permanent x2 overlaps the timed WINTERISCOMING/R4NG3 boosts (decision advice, labelled).
4. Bundle arithmetic executed from payload: x2 Money R$99 + x2 Range R$149 = R$248 together; cheapest first purchase is x2 Money R$99 for idle-earning players, x2 Range for Range-gated walls.
5. Re-confirm price in the in-game store before buying (Robux prices shown are store records checked 5 Dec 2026).
6. Next links: /codes (free boosts first), /range. FAQ none.

### /winter-update
1. What is official: listing metadata updated 4 December 2026 22:29 UTC; the badge set was created 1 December 2026; the WINTERISCOMING code row ties to the seasonal drop (code row, 6 confirmations).
2. What players report (all community-labelled, dated 5 Dec): update name "Winter is Coming!", reported launch hour 13:00 UTC, Snow biome at the 50,000 Range gate becoming the current chase, winter animals tied to the Snow pen reports.
3. Honest state: the exact hour is a countdown claim, not an official stamp — verify in-game; what changed will be updated on the next dated check.
4. Next links: /codes, /range. FAQ none.

### /about (policy modules: scope, how figures are dated, ownership, official destinations)
Identity + scope (fan guide for the Roblox game by Marde Studios), what it covers, the date model (each volatile block shows its check date), game/account/purchase problems belong to Roblox support and the developer group (links: official game page, group page, https://en.help.roblox.com/hc/en-us). No fake inbox, no invented author.

### /privacy (modules: data handling, scripts, cookies, third parties, effective date)
Describe the ACTUAL shipped state: no ad units served (ads.txt ownership only, Auto ads off), no first-party analytics enabled on this deployment at launch — verify against the built HTML before finalising wording; Cloudflare/Next static hosting note; links to Roblox are third-party navigation. Effective date 5 December 2026.

### /contact (modules: guide feedback, game help routing)
Feedback route for the guide itself (none fabricated — corrections arrive via the Roblox community; the guide is updated on re-check and there is no mailbox yet — honest missing state); game bugs/suggestions → Marde Studios group and the Roblox page; account/billing → Roblox support (link). All three links real: official game URL, group URL, https://en.help.roblox.com/hc/en-us.

## 4. Footer / media / SEO inventory

- Footer per route: exactly one `<main>` one `<footer>`; site identity line; grouped internal links (all 8 primary + 3 policy, localized labels from dictionary); official links (game page, group page) `target="_blank"` + `rel="noopener noreferrer"`; the ONE provenance sentence; no ads, no raw URLs as link text.
- Media: `game-icon.png` (512×512) in home `<main>` above the fold + header mark usage; `listing-hero.png` (ACTUAL served size 767×432 — img width/height attributes must equal these bytes) on /how-to-play, caption says it is promotional art from the official listing; badge icons bound per row (8 files, `media/badge-<id>.png`, rendered width/height = 150×150 intrinsic, shrink with CSS only). Passes/videos: declared `none` with the payload reasons. All files locally served, hashes in `media-manifest.json`. Alt text meaningful, non-empty, dictionary-keyed.
- Mark/favicon: NEW original mark for this site — rewrite `scripts/make-mark-assets.py` to draw a different mark (suggested: a long flat crosshair arc over three stacked hill lines in teal/amber — geometric, no game art), regenerate `mark.png/svg`, `favicon.svg`, `icon-96/192.png`, `apple-touch-icon.png`, `media/og-card.png` (1200×630; the wake-up files were deleted, media/og-card.png MUST be regenerated or the build tripwires). The WAKE-UP-AN-ANIMAL mark must not ship. Then set `ICON_VERSION = "v-" + sha256(mark.svg)[:8]` in `src/lib/site.ts` (the SVG bytes, not the png). Byte check: new mark.png/og-card.png sha256 must differ from the sibling repo's files.
- SEO: one origin from `site.ts`; every page unique title/desc/canonical; sitemap 11 URLs, lastmod from `SITEMAP_LAST_MODIFIED` (CST calendar rule from sibling), zero hreflang alternates (one locale); robots + llms.txt via the existing writers; OG card path `/media/og-card.png`, og:image/site_name updated to THIS site, no sibling URL anywhere in built HTML (tripwire: grep -i `wake up an animal|wake-up|fixeye|find-the-anomaly|suzy|throwaseed` in `out/` must show zero hits).
- AdSense trio: `public/ads.txt` keeps pub-1751212163990879 (ownership only), Auto ads OFF, no ad slots/placeholders anywhere; privacy copy must match that.

## 5. Gate re-pointing (sibling residue — every file below hardcodes the old site; re-point to THIS site's tables, keep the gate logic intact)

`scripts/`: nav-audit.test.mjs, nav-negative-tests.mjs, media-footer.contract.json + media-footer suites, official-facts-audit.mjs + official-facts-negative-tests.mjs, code-publication-audit.mjs/.test.mjs/negative-tests, copy-truth.test.mjs + negatives, lastmod-gate.mjs, route-parity.mjs, site-identity-audit.mjs/.test.mjs, static-smoke.mjs (routes array, origin import from site.ts, media names, anchor ids, WORD_FLOORS, EXPECTED_PRIMARY_HREFS, TITLE_H1 — a "re-pointed" claim must survive `grep -n "wake\\|zones\\|instruments\\|FixEye" scripts/*.mjs`), locale-audit.mjs/negative, gen-sitemap-lastmod.mjs (route table + CST rule), gen-llms-config.mjs, final-gate-negative-tests.mjs, make-mark-assets.py, check-native-arch.cjs (keep), src/lib/data.ts readers (payload schemas changed: codes rows use `string`/`status`/`independent_confirmations`; no `zones`/`instruments` keys — check every reader against the actual files), src/lib/i18n/content.ts + messages/types.ts + index.ts (fingerprint paths), src/app/sitemap.ts, global-not-found.tsx, (english)/layout.tsx, globals.css comments. Expected arrays derive from ROUTES (never a hardcoded URL count): sitemap `<loc>` count = ROUTES.length × LOCALES.length; alternates = 0 while one locale.
A case whose mutation cannot be applied is a FAILED case. Negative suites must assert THIS site's routes (/, /codes, /how-to-play, /range, /animals, /badges, /game-passes, /winter-update) and THIS site's entity ids (134649509355224 / 10776692342 / 943135088).

## 6. Acceptance (all must pass before commit; run from repo root)

```
export NEXT_PUBLIC_SITE_URL="https://<assigned-pages-subdomain>"
npm run lint && npm run typecheck && npm run prebuild && npx next build && npm run postbuild
npm run test:depth        # vendored shared contract (scripts/verify_page_depth_local.py); floors from site-build-spec/references/page-depth-contract.md
node scripts/static-smoke.mjs   # one H1 per page, /how-to-play links all six task pages, 8 badge rows bind their icons, 2 pass rows bind prices, code rows == payload rows
git diff --quiet -- src/data     # no collector drift
node scripts/check-copy.mjs 2>/dev/null || true   # if the sibling vendors a copy-truth gate, it runs inside postbuild; the parent re-runs profile check_no_competitor_refs.py against out/ and the LIVE origin after deploy
```
Depth floors (shared contract, measured on built export `<main>` visible words): task 450, support 350, purchase 650, home 450, policy 300+modules. Table pages additionally render complete rows (8/8 badges, 2/2 passes, 4/4 code rows).
Also: `out/` fresh (mtime check); exactly one served locale; zero hreflang; canonical host == assigned pages subdomain on every rendered page; no sibling string anywhere in `out/`.

## 7. Out of scope (do not build)

/script·exploit pages · /tier-list (no own odds evidence) · per-animal income figures (single-run reports only) · extra locales · ads slots, Web Analytics enablement, AdSense submission, GSC submits · any new dependency without lockfile regeneration · hero video embeds · any "no codes exist" claim (four dated code rows ship on /codes).

## 8. One release batch

One commit with message: `Snipe For Animals guide: 11 routes, live official badge/pass tables, dated codes, English dictionary launch`. Parent handles push + GitHub + Cloudflare Pages project creation. Builder: do not push, do not create repos.
