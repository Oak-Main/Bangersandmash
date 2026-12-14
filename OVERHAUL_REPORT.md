# Architectural Overhaul & Golden-Master Report — `bangersandmash.uk` (`v2.2.0-gm`)

- **Domain:** `https://bangersandmash.uk` (`www.bangersandmash.uk` -> `https://bangersandmash.uk` 301)
- **Repository:** `Oak-Main/Bangersandmash` (Default branch: `claude/frontend-site-audit-g8zkms`)
- **Entity:** `Oak & Main Developers LLC` (`contact@bangersandmash.uk`, `1223 Cleveland Ave, Suite 200, San Diego, CA 92103, United States`)
- **Cloudflare Runtime:** Edge Worker `bangersandmash-v2` (`worker/wrangler.toml` with `ASSETS` + `AEO_MD_KV` `acdfe3e449874e9482758b647bac0559`, zero `AEO_DB`) + Fallback Pages Project `bangersandmash`
- **Portfolio State Ledger:** Cloudflare D1 `master-aeo-db` (`08051b3e-2423-4900-813b-774f368ec210`, `domains.id = 'dom_bangersandmash'`, `action_queue.id = 30`)

---

## 1. Key Remediations & Golden-Master Upgrades (`v2.2.0-gm`)

### A. Passive-Rest Timing Parity & UK FSA Thermal Safety
- Enforced deterministic schema validation in [`src/schemas/recipe.ts`](src/schemas/recipe.ts): `prepMinutes + cookMinutes + passiveMinutes === totalMinutes` across all **92 published recipes** (`0` quarantined stubs), synchronized 1:1 across visible specs strips, `.md` AX mirrors, and ISO 8601 `Recipe` JSON-LD (`prepTime`, `cookTime`, `totalTime`).
- Verified UK Food Standards Agency (FSA) thermal safety endpoints across meat, offal, and poultry recipes:
  - Pork bangers: `75°C / 167°F` (`30s`) core check + mandatory 5-minute off-heat juice-redistribution rest.
  - Lamb & offal (`roast-lamb-mint`, `liver-onions-bacon`, `chicken-liver-pate`): `70°C / 158°F` (`2m`) with zero pink/sear cues on liver.
  - Whole poultry (`roast-goose`): 4-point `74°C` check before 30-minute rest.

### B. Zero-CLS Shell, Tactile Gastropub UI & WCAG AAA Media Compositor
- Ported the `v2.2.0-gm` Zero-CLS CSS shell (`src/assets/site.css`) with metric-matched fallback font metrics, `scrollbar-gutter: stable`, single-row `68px` desktop navigation header (`>=1024px`), dual-unit inline SSR (`Both / UK Metric / US`), Dark Cook Mode (`>=7:1` WCAG AAA contrast), and `@media print` layouts.
- Processed `92` authentic local recipe photo sets (`1200x675`, `800x600`, `600x600` `.avif` + `.webp`), **`105` Branded `1200x630` OG Cards** (`max 74.4 KB` <= 110 KB), **`75` Top-25 3-Stage Process Plates** (`480x360`, `max 26.1 KB AVIF / 31.1 KB WebP` <= 40 KB, `min contrast 7.97:1`, `0` bounding-box clipping), 7 hub banners, and 3 PWA PNG icons via [`scripts/generate-media.mjs`](scripts/generate-media.mjs).

### C. Interactive Kitchen Tools, Glossary, PWA & AEO/WebMCP Surface
- **Micro-Tool A:** Potato Cultivar Mash Physics & Dairy Ratio Calculator (Maris Piper, King Edward, Desiree, Rooster, Yukon Gold, Russet Burbank, Red Bliss across 6 mash styles).
- **Micro-Tool B:** Regional Sausage-to-Gravy Pairing & Casing Heat Calculator + 8 full-screen Butcher & Deli Counter Spec Modals.
- **End-to-End Kitchen Utility:** `0.5x–3x` dual-unit scaler, Screen Wake Lock Cook Mode, Web Audio step timers, 4-Slot Anatomy of the Pub Plate, Count-Backwards Hosting Blueprint Clocks, 5-Aisle Smart Grocery Aggregator (`grocery-index.json`), Reverse-Pantry Matcher, **54-term** Gastropub Glossary (`/glossary/` + `/glossary.md` + `DefinedTermSet` JSON-LD), and AEO-safe Offline PWA (`/manifest.webmanifest`, `/sw.js`).
- **AEO & Edge Contract (`fnd_bm_01`):** `134` AX `.md` mirrors (`133` indexed HTML routes + `/offline/` HTML/MD parity verified), `5` CITABLE landmarks + `#uk-oven-temperature-and-roast-reference`, `8` `navigator.modelContext` WebMCP tools, `/llms.txt` (`3609` bytes), `X-Robots-Tag: noindex` on `.md` and `/llms*.txt`, `/_aeo/*` `405` isolation, inert `/ga4.js`, and verbatim `/privacy` pause notice.
- **Workers Static Assets Edge Fix:** Removed conflicting `_redirects` wildcard rules from [`scripts/build.mjs`](scripts/build.mjs) (preventing Workers Assets from rewriting `/recipes/index.html` via `/recipes/:slug`) and added directory fallback resolution (`${clean}/`) inside [`worker/worker.js`](worker/worker.js) so both extensionless (`/recipes`) and trailing-slash routes return `200 OK` on Cloudflare Edge.

---

## 2. Verified Gate Results (Gates 1–7)

- **Gate 1 (`npm run validate:recipes`):** `92/92` published recipes (`0` quarantined), `75` process plates, `54` glossary terms, `0` banned AI-slop terms, `0` external hotlinks, passive-rest & UK FSA checks verified.
- **Gate 2 & Unit/Worker Tests:** Legal hygiene verified (`Oak & Main Developers LLC`, `contact@bangersandmash.uk`, corporate postal address only, FTC/UK ASA `rel="sponsored noopener noreferrer"`, `PUBLIC_MONETIZATION_ADS="false"`, `0` `AggregateRating`). `tests/unit/safety-and-rest-parity.test.mjs`: `4/4 passed`. `worker/test.mjs`: `4/4 passed`.
- **Gate 3 (`npm run lint:aeo`):** `134` HTML pages paired `1:1` with `134` AX `.md` mirrors (`92` `Recipe` JSON-LD verified), `5` CITABLE landmarks + `#uk-oven-temperature-and-roast-reference`, `/llms.txt = 3609 B`, `8` WebMCP tools, `0` telemetry or rating violations.
- **Gate 4A (`scripts/verify-gate4-browser.mjs`):** Headless Chrome Desktop (`1440x900`) & Mobile (`390x844`) across all `12` audited views: `CLS = 0` (`0` console/404 errors, `0` mobile overflow, `headerH = 68px`, `stageBroken = 0`, Mash/Gravy/Pantry/Search/Offline SW verified).
- **Gate 4B (`scripts/verify-monetization-dryrun.mjs`):** Temporary `PUBLIC_MONETIZATION_ADS="true"` Headless Chrome dry-run passed with `CLS = 0`, `rectHeight = 110`, `insideWorkspace = false` on Desktop `/`, Desktop `/recipe/bangers-and-mash`, and Mobile `/recipe/bangers-and-mash`, and cleanly restored production `PUBLIC_MONETIZATION_ADS="false"`.
- **Gate 5 (GitHub PR #30 & Edge Lock PR):** Merged PR #30 (`dc3903c`) into `claude/frontend-site-audit-g8zkms` with `7/7` checks passing/neutral (`CodeQL`, `aeo-gate`, `build-and-safety`, `Analyze (python)`, `Analyze (javascript-typescript)`, `Analyze (actions)`).
- **Gate 6 (Cloudflare Pages, Worker & KV):** Deployed fallback Pages [`206e1525.bangersandmash.pages.dev`](https://206e1525.bangersandmash.pages.dev), Edge Worker `bangersandmash-v2` (Version ID `01f04777-5f86-45a2-94b2-97d50e99550a`), and synced `271` KV keys to `acdfe3e449874e9482758b647bac0559` via [`scripts/sync-portfolio-kv.mjs`](scripts/sync-portfolio-kv.mjs).
- **Gate 7 (Live HTTPS & D1 Lock):** `node scripts/verify-live-gate7.mjs` passed `48/48` live checks on `https://bangersandmash.uk` (`0` failures: `www` -> apex `301`, `/_aeo/attribution` `405`, inert `/ga4.js`, `/privacy` notice, all core routes & `/recipes` `200`, `text/markdown` mirrors + `Accept` negotiation, `/llms.txt < 4096 B`, OG/process media, UK FSA endpoints, `404` on invalid slug, D1 ledger verification).

---

## 3. January 1, 2027 1-Minute Monetization Activation Checklist

1. Keep `Oak-Main/Bangersandmash` locked through December 31, 2026 under `PUBLIC_MONETIZATION_ADS="false"`.
2. Populate live UK/US affiliate destination parameters in [`src/data/affiliate-map.ts`](src/data/affiliate-map.ts) (preserving existing `rel="sponsored noopener noreferrer"` attributes and visible FTC/UK ASA disclosures).
3. Flip `PUBLIC_MONETIZATION_ADS="true"` for production build, run `npm run check && node scripts/verify-monetization-dryrun.mjs`, deploy `dist/` + `worker/`, and re-run `node scripts/verify-live-gate7.mjs`.
