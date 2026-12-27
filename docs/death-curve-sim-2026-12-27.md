# Death-curve simulation — 2026-12-27

Proposal 2 (death-curve simulation) for the parked death-curve re-tune that
gates Trading Round 3. This is evidence, not a re-tune: no balance was changed.

Tool: `tools/sim-deathcurve.js` (node builtins only, deterministic).
Headline run: `node tools/sim-deathcurve.js --seeds 1000` — 1000 seeds per
strategy×road cell, current engine plus original engine, 6.4s runtime.

## Headline verdict

- **Competent careful play essentially always arrives**: 1000/1000 full
  arrivals on both roads. The death curve for careful play is not arrival —
  it is crew deaths (any death in ~9–10% of runs) and the full-arrival tier
  (91.1% south, 90.4% east).
- **Greedy play is road-asymmetric**: east 99.0% arrival with median score
  6910; south 81.6% arrival with median score 4050. The east road is
  shorter (median 62 vs 90 days), safer and much richer for a trader.
- **Rushing costs crew and hull, not mostly days**: rusher saves ~9 days
  south / ~6 east against careful, at 82.8% / 72.6% arrival and any-death
  rates of 77.1% / 58.5%.
- **Season gates never bind for these bots**: 0 lesser endings (Bulgar/Itil
  terms, sea-close) in 12,000 current-engine runs. Median hub arrivals are
  Kiev day 58–60 (fleet gate 90), Cherson day 74–75 (sea close ~138),
  Bulgar day 46 (gate 135), Itil day 61–62 (delta ~152). What kills runs is
  starvation cascade and hull loss, not the calendar.
- **Session length**: south is ~153–155 decisions (careful/greedy), east
  ~98–101. South reaches the locked 60–90 min target only at roughly
  24–35 s/decision average; east needs ~36–55 s/decision, i.e. first-play
  reading pace, not repeat pace. East is about two-thirds of a south session.
- **Fix round, before/after**: wet-bale drying is the big visible change —
  full-arrival tier jumps (e.g. careful south full3 405→911 of 1000, rusher
  south 12→183) while arrival/deaths barely move. Morale-at-the-ends shows
  up as a small rusher-east drag. Paid-option refusal and the hire cap are
  invisible to these bots by construction (see below).

## Method

- The sim loads the real engine (`game1.js`) in an isolated `vm` context per
  engine variant, stubbing browser globals the way `tools/verify-trade.js`
  and `tools/verify-roads.js` do. The views (`game2.js`, art) are not needed
  to drive `HMG` and are not loaded. Runs are driven through the same API a
  player uses: `newRun`/`begin`, `currentEvent`/`applyChoice`, `marketAct`,
  `hubAct`, `hub3Act`, plus the UI's continuation transitions (`enterHub`
  after leg 1, `begin3` after Holmgard; road fork forced per cell at
  Aldeigjuborg: `castoff2` south, `eastroad` east).
- Seeds 1..1000, the same seed set in every cell (paired seeds across
  strategies, roads and engines). Policies are pure functions of run state;
  the engine's seeded RNG is the only randomness. Re-running produces
  byte-identical output (checked). A second seed set (1001..2000, current
  engine) moved arrival rates by 0–3.7 points, consistent with binomial
  noise at N=1000 (SE ≈1.3 points near p=0.8).
- Outcomes: **full arrival** = Miklagard (south) / Baghdad (east) with
  `how='arrived'`; **lesser ending** = Bulgar/Itil terms or sea-close;
  **hard fail** = sunk / crewlost / frozen. Score is the engine's own
  `runScore` (marks×100 + living crew×50 + speed + silver×20; the speed
  term is zero after day 32, so final scores are marks/crew/silver).
- Decisions = day choices + hub/market actions + continuation buttons, each
  counted once (every fish/freight bale click counts, as it does for a
  player). Minutes are estimates under stated assumptions, not measurements.
- Before/after: the original engine is extracted read-only with
  `git show HEAD:game1.js` into a temp dir (`--compare-dir` / `--no-compare`
  override). The working tree is never touched by the sim.
- Paid options: policies consult `currentEvent().costs`/`affordable` when
  the engine exposes them (fix round) and a mirror of the cost table when it
  does not (original engine). A refused choice (`applyChoice === false`) is
  never retried — the next affordable preference is taken. Every policy loop
  has an iteration cap and a no-state-change bail-out. Refused choices in
  the headline run: 0.000/run in every cell.
- Hiring is self-capped at 9 living crew in **both** engines (the ten-mouths
  canon), so the hire-cap fix cannot show up in bot outcomes. The sim instead
  counts "hire-past-9 opportunities" (hub visits with a whole company, ≥5
  silver and a hireable name): 2.0–4.9 per run depending on cell. In the
  original engine a human could have taken up to 4 extra hands (the hire
  pool) at those points.
- East-road cargo is loaded at the Aldeigjuborg hub phase before casting
  east, and Aldeigjuborg freight is not loaded eastbound. Reason: the east
  hub3 card's buyfur/buycap/sellfur/sellcap buttons are gated to
  `hub === 'holmgard'` in the engine and would be no-ops at Aldeigjuborg,
  and the UI text says Aldeigjuborg freight never pays on the east road
  (the bots follow the stated intent, not the engine's settle-all-freight
  path at Bulgar). See incidental findings.

## Policies

Three bots, differing in risk, cargo and liquidity. All three provision
**food first** at hubs (starvation costs every living crew member 1 hp/day,
so a short pot kills faster than a leaking hull), provision until the next
purse refill rather than just the next hub, sell cargo for liquidity when
the purse is about to strand them, and never pick a paid option they cannot
afford. Day-event preferences are a per-event table derived from the
`applyChoice` outcome switch, plus state overrides (short pot → take food;
low hull → shelter/repair; low morale → morale options).

| | careful | greedy | rusher |
|---|---|---|---|
| Day events | safest road, but sails: moderate options on a sound hull/steady morale (crawling burns food) | best expected silver/food value; keel gambles only on a sound hull; teamsters when rich | highest expected progress, gambles included |
| Food target | ~21–32 days of mouths, stage-aware | ~18–28 days | ~15–24 days |
| Repair / feast / hire | hull <75; feast morale ≤6; hire to 9 if silver ≥20 | hull <65; feast morale ≤6; hire to 9 if silver ≥20 | hull <55; feast morale ≤4; hire only if ≤6 alive |
| South cargo | 4 furs + rush freight fills hold at Aldeigjuborg; credit bale + freight at Holmgard; beads at Kiev; ≤4 Greek bales | 6 furs + rush; sell furs at Holmgard, 3 captives + credit + furs to 5 + freight; sell furs at Kiev if silver <20 | 2 furs + rush fills hold; credit + freight; ≤3 Greek bales; no beads/wax |
| East cargo | 6 furs, leave hold for Timerevo rush freight | 8 furs, leave hold for rush freight | 5 furs, leave hold for rush freight |
| Liquidity sales | sell furs at Holmgard/Kiev/Gnezdovo/Bulgar when silver is low | same, thresholds looser; captives at Kiev/Bulgar when desperate | almost never sells; lives on freight purse |

Two policy facts worth knowing before reading the numbers: hub sells are
all-or-nothing in the engine, so "sell for liquidity" means selling every
fur/captive aboard; and wax is never bought by any bot (Sveinn's rush
freight fills the free hold at Gnezdovo first, and rush pays 4 in-window
against wax's +2 to Cherson). Beads are bought at Kiev by careful/greedy
when hold space frees up after freight settles.

## Results — current engine (N=1000 per cell)

| cell | full arrival | full tier | lesser | hard fail | days med (p10–p90) | decisions med | deaths/run | any death | score med (p10–p90) | silver med | ledger net med |
|---|---|---|---|---|---|---|---|---|---|---|---|
| careful / south | 100.0% | full3 91.1% | 0 | 0 | 88 (83–93) | 153 | 0.09 | 8.9% | 3070 (2900–3430) | 12 | +49 |
| careful / east | 100.0% | full4 90.4% | 0 | 0 | 61 (57–66) | 101 | 0.10 | 9.6% | 5330 (3910–5470) | 11 | +18 |
| greedy / south | 81.6% | full3 54.3% | 0 | 18.4% | 90 (85–96) | 155 | 2.06 | 45.7% | 4050 (20–4290) | 0 | +28 |
| greedy / east | 99.0% | full4 82.2% | 0 | 1.0% | 62 (57–67) | 98 | 0.19 | 17.3% | 6910 (6040–7010) | 5 | 0 |
| rusher / south | 82.8% | full3 18.3% | 0 | 17.2% | 80 (63–90) | 141 | 1.46 | 77.1% | 1970 (1200–2550) | 26 | +61 |
| rusher / east | 72.6% | full4 40.8% | 0 | 27.4% | 55 (43–63) | 91 | 2.32 | 58.5% | 4610 (20–4790) | 11 | +18 |

Marks medians: careful 25 south / 48 east; greedy 36 / 64; rusher 10 / 40.
Alive at end: median 9 in every cell except rusher south (8); p10 is 0 for
greedy south and rusher east (the starvation-cascade tail). Wet bales at
the end: mean 0.00 in every cell except rusher south (0.13, any-wet 10.2%).
Unpaid Holmgard credit at the end: careful south 614/1000, greedy south
826/1000, rusher south 379/1000 (see incidental findings — settlement order
matters here). Ledger net is purse trade only; it excludes the leg-1
settlement, food/repair/hire/feast spending and paid day-events, so it is
not venture profit. Silver-at-end and score are the cleaner money reads.

Leg 1 is not where competent runs die: careful and greedy take the `full`
leg-1 tier in 1000/1000 runs on both roads; rusher takes `scales` in
361/1000 (the Halfr arc pushed through, wet bales, or both) and no bot
hard-fails leg 1.

## Where runs die

Reach rates (current engine): careful reaches every stage at 100% on both
roads. Greedy south reaches Cherson>Miklagard in 98.5% but only 81.6%
arrive — the last sea leg is the killer. Rusher south reaches
Holmgard>Gnezdovo 98.4%, Kiev>Cherson 93.5%, Cherson>Miklagard 84.8%.
Rusher east reaches Bulgar>Itil 79.4%, Baghdad 72.6%.

Crew deaths by stage (share of all crew deaths in the cell):

- careful south: Kiev>Cherson rapids 80/90 (88.9%), sea leg 10. Wound
  deaths, mostly — starve days 0.00/run.
- careful east: Timerevo>Bulgar trunk 96/96 (100%).
- greedy south: Cherson>Miklagard 1800/2057 (87.5%). Fail endings:
  crewlost on the sea leg 168, crewlost Kiev>Cherson 9, crewlost
  Gnezdovo>Kiev 6, sunk 1. This is the starvation cascade: 3 captives eat,
  the purse is empty at Cherson (silver median 0), food runs out mid-sea,
  everyone loses hp together, the ship slows, food runs out harder.
  Starve days 0.64/run.
- greedy east: Timerevo>Bulgar 186/193 (96.4%); fails are 9 sunk on the
  trunk, 1 crewlost Bulgar>Itil.
- rusher south: deaths spread — sea 37.0%, rapids 30.9%, leg 1 24.8%,
  Holmgard>Gnezdovo 7.3%. Fail endings are mostly sunk: rapids 85,
  Holmgard>Gnezdovo 49, leg 2 16, plus 19 crewlost on the sea leg.
- rusher east: Timerevo>Bulgar 58.3%, Bulgar>Itil 24.5%, leg 1 15.5%.
  Fails: crewlost 194 (126 trunk, 68 Bulgar>Itil), sunk 80. Starve days
  1.08/run and morale 0–1 days 2.72/run — the drag/starve spiral.

So the death curve has three distinct killers by play style: wounds on the
rapids/trunk for careful play, purse-starvation for greedy south and rusher
east, and hull loss for rusher south. The calendar (fleet/sea-close/Bulgar/
delta gates) kills nobody who plays competently; median gate slack is
32 days at Kiev, ~63 at Cherson, ~89 at Bulgar, ~90 at Itil.

## Session length vs the 60–90 min target

Decisions (median): south 153 careful / 155 greedy / 141 rusher
(day choices ~87–89, hub actions ~59–65); east 101 / 98 / 91
(day ~55–62, hub ~35–38).

| cell | decisions | flat 20 s/dec | flat 30 s/dec | weighted* |
|---|---|---|---|---|
| careful / south | 153 | ~51 min | ~77 min | ~45 min |
| greedy / south | 155 | ~52 min | ~78 min | ~45 min |
| rusher / south | 141 | ~47 min | ~71 min | ~41 min |
| careful / east | 101 | ~34 min | ~51 min | ~30 min |
| greedy / east | 98 | ~33 min | ~49 min | ~31 min |
| rusher / east | 91 | ~30 min | ~46 min | ~28 min |

\* Weighted assumption: day card 25 s, hub action 8 s, continuation 5 s.
All three columns are assumptions, not measurements. Title/intro/ending
reading and chart-gazing are not counted (add a few minutes).

Reading: a south run lands in the 60–90 min band if the player averages
roughly 24–35 s per decision — plausible for a first run reading every card,
fast for a repeat run. An east run needs ~36–55 s/decision to reach 60 min,
which is first-play pace only. If the 60–90 target is meant to cover both
roads at repeat pace, east is structurally short (about 50 fewer decisions)
and south is at the low end. Note also what the hub decisions are: careful
south clicks fish ~24 times and freight/rush ~15 times per run (200-seed
action counts). Bulk-buy/load buttons would cut decision count without
cutting days — that moves session length the other way.

## Before/after the fix round

Same seeds, same policies; original = `git show HEAD:game1.js`.

| cell | full arrival orig→curr | deaths/run | median days | median score | wet-end mean | any-death |
|---|---|---|---|---|---|---|
| careful / south | 100.0%→100.0% | 0.07→0.09 | 89→88 | 3070→3070 | 0.77→0.00 | 7.4%→8.9% |
| careful / east | 100.0%→100.0% | 0.10→0.10 | 61→61 | 5330→5330 | 0.00→0.00 | 9.9%→9.6% |
| greedy / south | 79.7%→81.6% | 2.21→2.06 | 90→90 | 4050→4050 | 0.96→0.00 | 47.6%→45.7% |
| greedy / east | 99.0%→99.0% | 0.18→0.19 | 62→62 | 6910→6910 | 0.25→0.00 | 17.2%→17.3% |
| rusher / south | 83.5%→82.8% | 1.44→1.46 | 80→80 | 1970→1970 | 2.43→0.13 | 76.9%→77.1% |
| rusher / east | 75.4%→72.6% | 2.08→2.32 | 55→55 | 4620→4610 | 0.66→0.01 | 58.1%→58.5% |

Attribution, cautiously:

- **Wet drying** is the clear effect, and it lands on tier, not survival:
  any-wet at the end falls from 58.7%→0.0% (careful south), 69.2%→0.0%
  (greedy south), 96.8%→10.2% (rusher south), 25.4%→0.0% (greedy east),
  57.1%→0.5% (rusher east); full-tier counts jump accordingly (careful
  south full3 405→911, greedy south 182→543, rusher south 12→183, greedy
  east full4 646→822, rusher east 244→408). Careful east was already dry
  in both engines (it avoids wet options and the trunk/sea wet sources are
  south-weighted).
- **Morale at the ends** is small and two-sided: careful south spends
  ~19.6 days/run at morale 10 and finishes a median day sooner (89→88);
  rusher east spends 2.72 days/run at morale 0–1 (2.40 in the original,
  where it cost nothing) and its arrival slips 75.4%→72.6% with starve
  days 0.94→1.08. That is the drag biting exactly the play style that
  craters morale. Small numbers; RNG cascades after any changed outcome
  mean ±1–2 points in a cell should not be over-read.
- **Paid-option refusal**: no measurable bot effect. Bots never knowingly
  pick an unaffordable option in either engine (refused 0.000/run);
  desperate cards (every option paid, none affordable — the kinsman case)
  occur 0.006/run in greedy south and 0 elsewhere. The fix protects human
  misclicks and purse-empty states the bots avoid; this sim cannot price it.
- **Hire cap**: no bot effect by construction (bots self-cap at 9 in both
  engines). Hire-past-9 opportunities run 2.0–4.9/run, so the original
  engine offered a human that many chances to grow the company past canon
  (pool-capped at +4). Whether that was run-saving in practice is a human
  question the bots can't answer — note bots almost never hire at all
  (0–4 hires per 200 runs in most cells; the company is usually whole
  until it is suddenly not, and then silver/hubs are lacking).

## Caveats

- Bots are not humans. These policies have perfect threshold knowledge, no
  misclicks, no learning curve, no roleplay, and they provision/sell with a
  discipline a first-time player will not have. Arrival rates are best read
  as "competent play" ceilings, not player-base predictions. The first-run
  human death curve will be worse everywhere, especially on food/purse
  management, which is where the bots' edge is largest.
- Policies are crude in specific ways: all-or-nothing hub sells force cliff
  decisions; cargo targets are fixed numbers, not price/drift-aware beyond
  reserve checks; wax is never bought; bread/honey are bought only for
  morale; Itil is cast off from immediately (the epilogue has no food/hull
  check, so baths/feast/hire there are pure score-negative for a bot).
- East freight follows the UI's stated intent, not the engine's
  settle-all-freight-at-Bulgar path. If eastbound Aldeigjuborg freight is
  meant to pay, east purse numbers here are understated.
- Score comparisons inherit the score formula: marks dominate (1 mark =
  5 silver of score), the speed term is dead after day 32, and Baghdad furs
  at 8 marks vs Miklagard 5 is most of the east score advantage.
- N=1000/cell: arrival-rate differences under ~2 points between cells or
  engines are within noise. Paired seeds reduce, but do not remove, this.
- Session minutes are assumption-driven. Only the decision counts are
  measured.

## Incidental findings (not fixed, not in scope)

- East hub3 card (Aldeigjuborg) offers buyfur/buycap/sellfur/sellcap
  buttons, but `hub3Act` gates all four to `hub === 'holmgard'` — dead
  buttons on the east road. East cargo can only load in the hub phase.
- The east card text says Aldeigjuborg freight "rides unsold, and the
  contract never pays", but `arriveEast` settles all freight at Bulgar.
  Text and engine disagree; bots followed the text.
- Holmgard credit usually ends unpaid on the south road (61–83% of runs)
  even when final silver is healthy (careful median 12): `ending3` settles
  debt before Greek-goods silver lands, and the purse at landfall is often
  <2. If the credit is meant to be repaid by a successful venture, the
  settlement order defeats it.
- Wax is crowded out by rush freight at Gnezdovo in every bot policy
  (0 wax buys in 600 south runs sampled). Beads do get used at Kiev.
- Hiring is nearly vestigial in competent bot play (see above).

## Observations for the death-curve re-tune / Trading Round 3 gate

Proposals and questions for Andrzej — nothing here is implemented.

1. **What is the death curve supposed to threaten?** For competent play,
   arrival is ~100% careful / 99% greedy-east, and the season gates have
   32–90 days of slack. The live threats are crew deaths, tier, and the
   greedy-south/rusher starvation cliff. If arrival itself should be at
   risk for good play, the levers that bind are the food/purse economy and
   wound accumulation — tightening season gates would need to move them by
   weeks, not days, to matter. If tier/crew is the intended curve, it is
   already working and the re-tune is about slope, not existence.
2. **The starvation cliff is binary.** One short day costs every living
   crew member 1 hp; two-three short days kill the whole company, and
   deaths slow the ship into more short days. Greedy south (18.4% fail,
   87.5% of deaths on the last leg) and rusher east both die this way, not
   by inches. Is that cliff the intended shape, or should hunger bite
   gradually (morale first, then random crew, then all crew)? This single
   choice probably moves the death curve more than any price tweak.
3. **East vs south asymmetry.** East is ~28 days and ~52 decisions shorter,
   greedy arrival 99.0% vs 81.6%, greedy median score 6910 vs 4050,
   careful score 5330 vs 3070. If Baghdad's premium is meant to pay for a
   harder road, the sim says the east road is currently the easier one.
   Trading Round 3 options: price south cargo/freight up, east food/freight
   down, or accept east as the rich short road and south as the long
   prestige road — but that also bears on the 60–90 min session target,
   which east only meets at first-play reading pace.
4. **Purse liquidity, not cargo value, is the binding constraint.** Freight
   (free, purse-paid) funds the road; cargo carried to the terminus starves
   the purse; all-or-nothing hub sells turn liquidity into cliff decisions;
   credit settles before Greek silver and mostly goes unpaid; wax never
   competes with rush freight for hold space. For Trading Round 3: partial
   sells, credit settlement order, and rush-freight hold crowding are
   probably worth more than new goods — the existing goods (wax especially)
   are not reaching the hold.

## QA

- `node --check tools/sim-deathcurve.js` — pass.
- Full run `node tools/sim-deathcurve.js --seeds 1000` — exit 0, 6.4s,
  no stuck runs in any cell.
- Determinism: two `--seeds 200 --no-compare` runs byte-identical.
- `node tools/verify-trade.js` — ALL PASS (engine untouched by this work).
- Files created: `tools/sim-deathcurve.js`, this report. Nothing else
  touched; no commits.
