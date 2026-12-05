# Build task — snipe-for-animals-guide

You are building this site from scratch inside an existing toolchain scaffold (copied from a sibling portfolio site; the sibling's route dirs /zones and /instruments were deleted and its media replaced).

READ FIRST, IN ORDER:
1. docs/site-build-spec.md — the complete contract. Every route, title, H1, module order, fact source, gate and acceptance command is there. It is the only authority; do not invent routes, facts, numbers or pages it does not name.
2. src/data/*.json — frozen official payloads (games, badges, game-passes, codes, community-facts, group, media-manifest). Pages render from these; you may NOT edit these files (their facts were read live from official APIs; the gate `git diff --quiet -- src/data` must stay green). NOTE the schemas: codes rows use `string`/`status`/`independent_confirmations`; badges rows use `awardedCount`/`pastDayAwardedCount`/`winRatePercentage`/`iconFile`; community-facts has `range_gates`/`dummy_stands`/`guns`/`areas`/`mechanics`/`update_reports` — there are NO `zones`/`instruments` keys.
3. src/lib/routes.ts + src/lib/site.ts — already re-pointed to this site (11 routes, wedges /codes /how-to-play /range, entity ids 134649509355224 / 10776692342 / 943135088, origin snipe-for-animals-guide.pages.dev). Do not change paths, order, entity ids or the origin.

WHAT ALREADY EXISTS (keep working): the toolchain scripts/, src/components/, i18n loader, fonts, eslint/tsconfig, public/_headers, ads.txt, and the new PNG media in public/media (game-icon.png 512×512, listing-hero.png 767×432 actual bytes, badge-<id>.png ×8).

Round A — product tree:
- src/lib/data.ts — re-point every payload reader to the actual JSON shapes above.
- src/lib/i18n/messages/en.json — full dictionary keyed by page path and block for all 11 routes per spec §2–§3 (this is where ALL prose lives).
- src/lib/i18n/content.ts, messages/types.ts — re-point to this site's routes/entities.
- 11 page components under src/app/(english)/ per spec §2 routes: /, /codes, /how-to-play, /range, /animals, /badges, /game-passes, /winter-update, /about, /privacy, /contact. Create the missing /range and /winter-update dirs; REWRITE every existing page.tsx — the shipped ones still contain the sibling game's prose and data keys. Reuse the existing components (PageShell/Section/TitleBand/FaqBlock/CopyButton/WinRateMeter/StatusMark/JsonLd/ExternalLink...) — read the sibling repo at /Users/aaronzc/works/agentworks/roblox/wake-up-an-animal-guide/src/app/(english)/ for reference patterns ONLY; its prose, data and anchors are stale.
- scripts/make-mark-assets.py: draw a NEW original mark for this site (spec §4), regenerate mark.png/svg, favicon.svg, icon-96/192.png, apple-touch-icon.png, media/og-card.png (1200×630). Then update ICON_VERSION in src/lib/site.ts to "v-" + sha256(public/mark.svg)[:8].
- npm run assets is NOT wired here; no live collector may run inside prebuild.

Round B — gate re-pointing (after Round A builds):
- scripts/*: re-point every site-bound expected array, media filename, anchor id, entity id, word floor, title/H1 map and identity string in the gate suites listed in spec §5 (static-smoke.mjs is the most stale: EXPECTED_PRIMARY_HREFS, WORD_FLOORS, TITLE_H1, badge block, hardcoded sitemap count). Derive expectations from ROUTES (no hardcoded URL counts). Any path pointing at /home/agent/... must become a repo-local script.
- media-footer.contract.json: this site's exact media inventory per spec §4 (hero width/height = 767×432 actual bytes; 8 badge rows bound by badge id).

RULES (violations fail the release):
- Every visible string in the dictionary; page components contain no literal sentences.
- No competitor/site names or links in body copy; one provenance sentence in the footer; dates only, never cadence promises; banned-string list in spec §1.5.
- Counts on pages must equal rendered rows (8 badges, 2 passes, 4 code rows, 5 gates, 5 dummies, 8 guns, 5 areas).
- Never claim "no codes exist" anywhere; never assert the hallucinated mechanics (scope-zoom upgrades / combo multipliers) — this game gates by Range.
- English-only: no switcher, no hreflang, no locale prefixes.
- Do not git commit, do not push, do not create GitHub/Cloudflare resources.

FINISH CRITERIA (run and make all green, fix until they are):
export NEXT_PUBLIC_SITE_URL="https://snipe-for-animals-guide.pages.dev"
npm run lint && npm run typecheck && npm run prebuild && npx next build && npm run postbuild && npm run test:depth && git diff --quiet -- src/data
Then run every negative suite (qa:frozen minus lint/typecheck) and fix until green.
Also: grep -ri "wake up an animal\|wake-up\|fixeye\|instruments\|/zones" src/ out/ scripts/ — zero hits outside docs/ reference notes.
Stop and report if any spec line contradicts another or a required fact is missing from the payloads.
