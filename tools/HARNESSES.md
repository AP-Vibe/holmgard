# Verify harnesses

Every harness loads the shipped files (`game1.js`, `art-a.js`, `art-b.js`,
`game2.js`, and `index.html` where noted) with DOM/localStorage stubs, the
same pattern `verify-roads.js` established. Node builtins only (`fs`, `path`);
no dependencies, no network — `fetch` is stubbed to reject in each harness so
the Supabase far-shore board is never touched. Each exits non-zero on failure.

Run one: `node tools/verify-leg2.js` (from anywhere; paths resolve from the
script). Run all, as CI does:

```sh
for f in tools/verify-*.js tools/sweep9.js; do echo "===== $f"; node "$f" || echo "FAIL $f"; done
```

CI: `.github/workflows/verify.yml` runs that glob on every push and pull
request (ubuntu, Node LTS). A new `tools/verify-*.js` joins CI automatically.

## The harnesses

| Script | Covers |
|---|---|
| `sweep9.js` | Leg-1 policy sweep: careful play on 5 seeds lands whole (`full`, no deaths); neglect on 777 loses one man, settles 20; 120 neglect/reckless runs never settle negative and do cost lives. |
| `verify-death.js` | Death curve: `crewFactor` (1.0 → 0.9 per death, floor 0.5), upkeep mouths, no mid-leg hire buyback, board embedded in the v2 save slot and restored on boot, round-56 wounds-first (wound → downed → grace days → death only untended; hub rest/wisewoman mend; rapids/Nenasytets wound, parley unchanged). |
| `verify-leg2.js` | The long regression suite (~420 assertions): leg 1 → hub → leg 2 end-to-end, then per-round pins through round 59 — freight, leg-3 south (Lovat/portage, rapids, Greek sea gates), east road (fork, spines, Bulgar payday/gates, Baghdad), art sets, PWA/board wiring, 950 pivot text. |
| `verify-map.js` | The travel chart (pre-existing, current). |
| `verify-roads.js` | Every road plays end-to-end from test jumps; determinism; credit/rush freight smoke (pre-existing, current). |
| `verify-score.js` | Score formula (dirhams×100 + alive×50 + speed×25 + silver×20), end screen auto-saves to the board tagged by destination, `boardSave(name)`, board hidden from title (round 63). |
| `verify-trade.js` | Trading season: drift, ledger, vignettes, rush, credit, saga (pre-existing, current). |
| `verify-ui.js` | Help screen from title/mid-run, header, `boardSave` scroll anchoring, board label, v2 slot, carry-your-log fully retired (round 50). |
| `verify-wired.js` | Engine/UI wiring smoke: careful and neglectful leg-1 runs through the real UI globals (`choose`/`mkt`, so `render`/end screen run); every leg-1 scene id resolves to an image. |
| `verify-fixes.js` | The 2026-12-27 bug-fix round (affordability, hiring cap, morale, wet drying, save migration, escaping, score) — added by that round, picked up by the CI glob. |

## Resurrection notes (2026-12-27)

Eight harnesses read `canvases/holmgard-01-the-crossing/CANVAS.md`, which is
not in the repo, so none of them could run. All eight subjects still exist in
the current game, so **none were deleted for obsolescence** — each was ported
to load the real files, preserving its assertions wherever the behaviour
still exists:

- **Deduplication:** root `verify-leg2.js` (963 lines, through round 59) and
  root `verify-ui.js` (round-50 version) were newer than their `tools/`
  copies (round 30 / pre-round-50, still pinning the retired GAS cloud board
  and the carry-log roundtrip). The root versions became canonical in
  `tools/`; the root duplicates are deleted. One canonical location: `tools/`.
- **Exit codes:** `sweep9`, `verify-death`, and `verify-ui` only printed
  results; `verify-score` and `verify-wired` only logged. All now assert and
  exit non-zero on failure (score/wired logs became assertions on the same
  drives).
- **Source pins in `verify-leg2`:** the canvas held literal UTF-8; the split
  files carry `\uXXXX` escapes. Pins search raw code plus an escape-decoded
  copy, so either spelling matches. One original pin was tautological
  (`m.indexOf(...)` on the regex match array) and now checks the source.
- **Pins adapted to genuine evolution** (each commented in place): freight
  pays the purse, marks score own cargo only (round 68); Dniester gate added
  to the sea spine (round 60); east fork moved Holmgard → lake landing,
  `backwest` retired, `HUB3E` re-anchored (round 63); drift pricing changed
  exact price strings (round 65 — behaviour pins kept, and the harness clears
  `s.drift` + pins the clock so base-price pins are deterministic; drift
  itself is swept by `verify-trade`); shared board hidden from title
  (round 63); Olga/weigher flavor and Kiev/Cherson intros trimmed (round-67
  text diet); chart art is jpeg/png, so the round-47 no-jpeg pin became a
  format whitelist and the 1 MB canvas cap became a 2.6 MB bundle bloat
  guard (bundle is ~2.06 MB after rounds 69–72 chart art).
- **Adapted to the 2026-12-27 bug fixes:** paid options are refused when
  unaffordable, so sim drives (`verify-leg2`, `verify-ui`) fall back to the
  first payable option instead of spinning on a refused card; hiring is
  replacement-only under the ten-mouth cap, so the hub-shopping section
  proves the cap, loses two hands, then hires Audun and Thorstein back.
- **Score policy:** the canvas-era rest-only market policy now starves the
  whole crew on seed 777 (food out ~day 17; wounds-first does the rest) —
  the death curve working, not a scoring bug. `verify-score` buys fish like
  the other careful policies.
- **Known lag, flagged not masked:** the `index.html` footer still says
  "c. 911/912" and never got the round-59 c.950/evidence-band rewrite
  (review finding 9, docs territory). `verify-leg2` pins the 950 text the
  game itself carries and comments the footer debt instead of asserting
  either way. Fix the footer and that comment can become a real pin.

- **Known flaky, not from the resurrection:** `verify-roads.js` (pre-existing)
  intermittently fails/crashes since the affordability fix — its `drive()`
  always picks option 0, and when that option is paid and unaffordable (e.g.
  `sickcamp` option 0 costs 5 rations with the pot empty on the Kiev jump)
  the choice is correctly refused and the drive spins to its step cap with
  `phase='day'`, `result=null`. Reproduced 6/12 runs failing on 2026-12-27.
  Fix is the same fallback the resurrected sims use: if the day does not
  advance, pick the next option. Until then CI can go red on roads alone.
