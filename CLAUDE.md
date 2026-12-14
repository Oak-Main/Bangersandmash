@AGENTS.md

## Repository Notes
- Production source is the standalone Cloudflare Worker in `worker/` (`bangersandmash-v2`) serving `https://bangersandmash.uk/`.
- Default branch: `claude/frontend-site-audit-g8zkms`.
- Run Worker tests with `npm test --prefix worker`.
- Build static AEO snapshot with `node scripts/build-static-snapshot.mjs`, compile mirrors with `python3 scripts/compile_md_mirrors.py --config aeo.config.json --dist-dir dist`, and lint with `python3 scripts/aeo_build_linter.py --config aeo.config.json --build-dir dist --mode master`.
