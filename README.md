# Holmgard and beyond

A Viking merchant-crew route-survival game in the spirit of Oregon Trail. Leave Birka on 10 April 950 with a company of ten, and manage rations, silver, hull and crew spirits across one season — April to September, no winters, no way back. Every run is seeded: its saga number replays the same prices, the same road, the same tales.

**Play:** https://ap-vibe.github.io/holmgard/

Two roads are open:

- **The southern road** — Birka to Aldeigjuborg, upriver to Holmgard, then the water-road south through Smaleskja and Kiev, down the seven rapids past Cherson, and across the Greek sea to Miklagard (Constantinople). Catch the June gathering at Kiev or run the rapids alone; arrive at Cherson too late and the sea closes.
- **The eastern road** — from Aldeigjuborg up the Volkhov and the Msta corridor to Timerevo, down the Volga trunk to Bulgar, then the Khazar shore to Itil, with Baghdad as the narrated epilogue beyond the delta.

A third road, the Vistula/Truso corridor (Jomsborg–Truso–Kraków–Praha, with a San/Dniester branch to Miklagard), was built in rounds 61–62 and parked in round 64: fully implemented but dormant — not selectable in normal play, held as a possible western second start.

- Installable PWA: works offline after first load (the shared board is the one thing that needs a network)
- The skippers' board records every finished run twice over — a local board on your device, and the shared far-shore board (Supabase, since round 49) where all players' landings stand together
- Art: HD-2D "fake pixel" dioramas, sprites and scenes, and a hand-inked travel chart
- Design and code: AP-Vibe (Vibe / Mistral AI) for Andrzej Pietras
- 72 development rounds shipped live so far

## What's in the repo

- `index.html` — the page shell and styles
- `game1.js` — the engine: state machine, roads, economy, board (no DOM)
- `game2.js` — the view layer: screens, chart, input, service-worker registration
- `art-a.js`, `art-b.js` — the embedded scene art
- `sw.js`, `manifest.webmanifest`, `icons/` — the offline/installable PWA shell
- `KNOWLEDGE.md` — the canonical design/research ledger (decisions, rounds, locks)
- `research-digests.md` — digests of the research runs the numbers rest on
- Briefs at the root (`leg3-miklagard-brief.md`, `trading-brief.md`, `truso-branch-brief.md`, `date-migration-950.md` — the 911→950 pivot record) and verify harnesses under `tools/`

One honesty note: not every research source referenced in `research-digests.md` lives in this repo. A subset of verbatim reports is under `research/sources/` (and a few older ones under `knowledge/holmgard-game/`); the rest are archived outside the repo, in Drive and canvas copies.

Every number, crew name and price is design-tuned from research runs on the Rus trade routes; the game is fiction, not a history lesson.

(c) 2026 Andrzej Pietras. All rights reserved.
