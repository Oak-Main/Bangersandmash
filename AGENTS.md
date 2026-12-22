# Oak & Main Master AEO Contract & Repository Guide — Bangers & Mash (`bangersandmash.uk`, v2.2.0-gm)

This contract governs every Answer Engine Optimization (AEO), Agent Experience (AX), WebMCP, UK FSA food-safety, and structured-data edit across `Oak-Main/Bangersandmash` (`https://bangersandmash.uk`).

## 1. Operational Identity & Zero-Telemetry Privacy Gate (`fnd_bm_01` — Mandatory Exception)
- **Site:** `https://bangersandmash.uk` (`www.bangersandmash.uk` -> `https://bangersandmash.uk` `301`).
- **Repository:** `Oak-Main/Bangersandmash` — Default production branch: `claude/frontend-site-audit-g8zkms`.
- **Owner / Entity:** Oak & Main Developers LLC (`contact@bangersandmash.uk`), corporate postal address only (`1223 Cleveland Ave, Suite 200, San Diego, CA 92103, United States`; zero personal PII).
- **Portfolio Ledger:** Cloudflare D1 `master-aeo-db` (`08051b3e-2423-4900-813b-774f368ec210`, `domains.id = 'dom_bangersandmash'`, `action_queue.id = 30`), KV (`acdfe3e449874e9482758b647bac0559`).
- **Zero-Telemetry Privacy Gate (`fnd_bm_01`):**
  - **Analytics and ads allowed (Kevyn, Dec 22 2026):** the site may run analytics now and ads once it qualifies for an ad network. `/privacy` names every tool that runs (today Cloudflare Web Analytics, added at Cloudflare's edge; the worker CSP allows its beacon) and keeps `"Application Google Analytics is paused pending reviewed visitor controls."` while GA stays paused. Never write that the site runs no analytics, no tracking or no cookies.
  - Production Worker (`worker/`, `bangersandmash-v2`) binds `AEO_MD_KV` and static `ASSETS` ONLY (`assets = { directory = "../dist", binding = "ASSETS", run_worker_first = true }`) and MUST NEVER bind `AEO_DB` or any D1 telemetry database in `worker/wrangler.toml`.
  - `/_aeo/attribution` and all `/_aeo/*` endpoints MUST return **HTTP `405`** with `Cache-Control: no-store` and zero database/analytics writes.
  - Keep `/ga4.js` inert (`/* Google Analytics is paused... */`); zero `googletagmanager.com` or tracking pixels in HTML/Worker responses.
  - Keep display ad slots hidden behind `PUBLIC_MONETIZATION_ADS="false"` until Jan 1, 2027 cutover; outbound affiliate links on `/pantry/` and `/equipment/` carry `rel="sponsored noopener noreferrer"` beneath visible FTC & UK ASA disclosure.

## 2. Non-Negotiable Content, Timing Parity & UK FSA Gates (v2.2.0-gm)
1. **Strict Zod Schema (`src/schemas/recipe.ts`):** All `92/92` published English heritage recipes must pass `npm run validate:recipes`:
   - Preserved 1:1 URLs across `/`, `/recipes`, `/heritage`, 9 `/collections/<id>`, 92 `/recipe/<slug>`, `/privacy`, `/terms`, `/affiliate-disclosure`, and `/contact`, plus 6 canonical `/courses/<slug>/`, 6 `/regions/<slug>/`, `/pantry/`, `/guides/`, `/glossary/`, `/sources/`, `/equipment/`, `/about/`, `/offline/`.
   - Deterministic timing parity on 100% of recipes: `prepMinutes + cookMinutes + passiveMinutes === totalMinutes` (`passiveMinutes >= 1`, explicit `restSummary`), mirrored identically in `Recipe` JSON-LD (`parseIso(prepTime) + parseIso(cookTime) === parseIso(totalTime)`).
   - Dual inline UK metric + US imperial quantities on all measurable ingredients, 4-scale UK oven temperatures (`°C`, `Fan °C`, `°F`, `Gas Mark`), `[en-GB]` `pronunciationEn` + audio button, `etymologyNote`, `spoSummary`, 90–140w gastopub-physics `headnote`, 3-row `troubleshooting` Rescue Table, Top-25 Flagship 3-stage `visualCheckpoints` (`75` plates `480x360 <= 40 KB`), and `105` Branded `1200x630` OG cards (`<= 110 KB`, `>= 7.0:1` WCAG AAA contrast, zero clipping) registered in `data/media-manifest.json`.
   - Zero banned AI-slop clichés or outdated unsafe phrasing (`findBannedSlop`, `aeo.config.json` `stale_blacklist`).
   - **UK FSA Food-Safety Endpoints (`food.gov.uk`):** `roast-lamb-mint`, `liver-onions-bacon`, and `chicken-liver-pate` verify `>= 70 °C` held `2 minutes` via calibrated thermometer; `roast-goose` verifies 4 points (`breast`, `inner thigh`, `wing`, `stuffing`) `>= 74 °C` BEFORE its 30-minute rest; pork sausages verify `>= 75 °C / 30s` + 5-minute rest.
   - **Zero Fabricated Ratings or Unverified Nutrition:** NEVER emit `AggregateRating`, `ratingValue`, `reviewCount`, synthetic reviews, or unverified `nutrition` claims in JSON-LD or DOM.
2. **Every-Build AEO & AX Mirror Synchronization:**
   - Emits `134` HTML pages paired `1:1` with `134` static AX `.md` mirrors, `/llms.txt` (`< 4096 B`), `/llms-full.txt`, `sitemap.xml`, `rss.xml`, `manifest.webmanifest`, scoped `/sw.js` (bypassing `.md`, `/llms*.txt`, `/sitemap.xml`, `/_aeo/*`), `search-index.json`, `grocery-index.json`, `glossary-index.json`, `_headers`, `_redirects`, and AI-crawler `robots.txt`.
   - Five mandatory CITABLE sections + `#uk-oven-temperature-and-roast-reference`, `DefinedTermSet` JSON-LD on `/glossary/` (`54` terms), and eight deterministic WebMCP tools (`search_bangers_and_mash_recipes`, `scale_pub_recipe`, `calculate_mash_cultivar_ratios`, `pair_sausage_and_gravy`, `get_british_sausage_butcher_spec`, `check_sausage_resting_and_fsa_temp`, `match_recipes_by_pantry`, `define_british_pub_culinary_term`) with zero `toolautosubmit`.

## 3. Core Verification Commands
- `npm run validate:recipes` — Gate 1 Zod schema, passive-rest parity, UK FSA safety, anti-slop, glossary & media manifest audit.
- `npm run build` — Legal check -> strict recipe validation -> static HTML/JSON-LD/AX `.md` build -> legal overlay check.
- `npm run test` — Unit UK FSA & rest-parity tests + Edge Worker (`worker/test.mjs`) integration suite.
- `npm run lint:aeo` — Gate 3 CITABLE DOM, JSON-LD timing parity, 1:1 `.md` mirror, WebMCP & zero-telemetry audit.
- `npm run check` — Complete Gates 1–3 pipeline (`validate:recipes && build && test && lint:aeo`).
