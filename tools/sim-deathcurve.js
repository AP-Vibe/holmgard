// sim-deathcurve.js — death-curve simulation for holmgard (proposal 2, 2026-12-27).
//
// Plays many seeded full runs (Birka -> Aldeigjuborg -> south to Miklagard, or
// east to Baghdad) with three bot policies — careful, greedy, rusher — against
// the REAL engine (game1.js, loaded in a vm context the way tools/verify-trade.js
// and tools/verify-roads.js load it; the views in game2.js/art-*.js are not
// needed to drive HMG, so they are not loaded). No balance is changed: this is
// evidence for the parked death-curve re-tune, not a re-tune.
//
// Before/after: by default the same cells are also run against the ORIGINAL
// engine from git HEAD, extracted read-only with `git show HEAD:game1.js` into
// a temp dir (the working tree is never touched). --compare-dir DIR uses a
// directory holding a game1.js instead; --no-compare skips the second engine;
// --engine-dir DIR runs a different engine as the primary.
//
// Usage:
//   node tools/sim-deathcurve.js [--seeds N] [--seed-start S]
//       [--strategies careful,greedy,rusher] [--roads south,east]
//       [--engine-dir DIR] [--compare-dir DIR | --no-compare] [--json]
//
// Deterministic: the same seed set is used for every strategy/road/engine cell
// (paired seeds), policies are pure functions of run state, and the engine's
// own seeded RNG is the only randomness. Node builtins only.
//
// Policy notes (full definitions in docs/death-curve-sim-2026-12-27.md):
//  - Day events: a per-event preference table per strategy (derived from the
//    outcome switch in applyChoice) plus state overrides (low food -> take
//    food, low hull -> shelter/repair, low morale -> morale options).
//  - Paid options: policies consult currentEvent().costs/affordable when the
//    engine exposes them (fix round) and fall back to a mirror of the cost
//    table for the original engine, which exposes neither. A refused choice
//    (applyChoice === false) is never retried: the next affordable preference
//    is taken. Every loop has an iteration cap.
//  - Hiring is self-capped at 9 living crew in BOTH engines (the canon), so
//    the hire-cap fix is invisible to these bots by construction; the sim
//    counts how often a 10th hand could have been hired in the original.
//  - East-road cargo is loaded at the Aldeigjuborg hub phase before casting
//    east: the east hub3 card's buyfur/buycap buttons are gated to Holmgard
//    in the engine and would be no-ops, and Aldeigjuborg freight is not
//    loaded eastbound (the UI says that contract never pays east; the bots
//    follow the stated intent, not the engine's settle-all-freight path).
'use strict';
const fs = require('fs');
const os = require('os');
const path = require('path');
const vm = require('vm');
const { execFileSync } = require('child_process');

// ---------------------------------------------------------------- CLI ----
function parseArgs(argv) {
  const o = {
    seeds: 1000, seedStart: 1,
    strategies: ['careful', 'greedy', 'rusher'],
    roads: ['south', 'east'],
    engineDir: path.join(__dirname, '..'),
    compareDir: null, compareHead: true, json: false
  };
  for (let i = 2; i < argv.length; i++) {
    const a = argv[i];
    const next = () => argv[++i];
    if (a === '--seeds') o.seeds = parseInt(next(), 10);
    else if (a === '--seed-start') o.seedStart = parseInt(next(), 10);
    else if (a === '--strategies') o.strategies = next().split(',');
    else if (a === '--roads') o.roads = next().split(',');
    else if (a === '--engine-dir') o.engineDir = next();
    else if (a === '--compare-dir') { o.compareDir = next(); o.compareHead = false; }
    else if (a === '--no-compare') o.compareHead = false;
    else if (a === '--json') o.json = true;
    else if (a === '--help' || a === '-h') { console.log('see header of tools/sim-deathcurve.js'); process.exit(0); }
    else { console.error('unknown arg: ' + a); process.exit(2); }
  }
  if (!(o.seeds > 0)) { console.error('--seeds must be positive'); process.exit(2); }
  return o;
}

// ------------------------------------------------------- engine loading ----
// Same pattern as verify-trade/verify-roads (stub browser globals, eval the
// engine), but in an isolated vm context per engine variant so the current
// and original engines can run side by side in one process.
function loadEngine(dir, label) {
  const file = path.join(dir, 'game1.js');
  const code = fs.readFileSync(file, 'utf8');
  const store = {};
  const ctx = { console };
  ctx.window = ctx; ctx.global = ctx; ctx.scrollTo = () => {};
  ctx.localStorage = {
    setItem(k, v) { store[k] = String(v); },
    getItem(k) { return (k in store) ? store[k] : null; },
    removeItem(k) { delete store[k]; }
  };
  ctx.document = { getElementById: () => ({ set innerHTML(v) {}, get innerHTML() { return ''; } }) };
  vm.createContext(ctx);
  vm.runInContext(code, ctx, { filename: file });
  if (!ctx.HMG || typeof ctx.HMG.newRun !== 'function') throw new Error('HMG not found in ' + file);
  return { label, dir, HMG: ctx.HMG, runScore: (typeof ctx.runScore === 'function') ? ctx.runScore : null };
}

function extractHeadEngine(repoDir) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'hmg-head-'));
  const code = execFileSync('git', ['-C', repoDir, 'show', 'HEAD:game1.js'], { maxBuffer: 16 * 1024 * 1024 });
  fs.writeFileSync(path.join(dir, 'game1.js'), code);
  return dir;
}

// ------------------------------------------------------------- policies ----
// Mirror of the engine's COSTS table (fix round). The original engine does
// not expose costs/affordable on currentEvent, so the bots price options
// themselves in both engines and therefore never knowingly pick a paid
// option they cannot afford — the same policy on both sides of the compare.
const COSTS = {
  chud: { 0: { silver: 1 } }, w1: { 1: { food: 3 } }, portage3: { 1: { silver: 6 } },
  hoard: { 0: { silver: 3 } }, fmarket: { 0: { silver: 2 } }, ferry: { 0: { silver: 2 } },
  kinsman: { 0: { silver: 1 }, 1: { food: 4 } }, parley: { 0: { silver: 5 } },
  summons: { 0: { silver: 3 } }, cstorm: { 1: { silver: 4 } }, dniester: { 1: { silver: 2 } },
  sanford: { 2: { silver: 2 } }, uzhok: { 0: { silver: 4 }, 1: { food: 10 } },
  morava: { 0: { silver: 2 } }, mesembria: { 0: { silver: 2 } }, msta: { 2: { silver: 3 } },
  hauler: { 1: { silver: 6 } }, merya: { 0: { silver: 2 } }, watchers: { 1: { silver: 1 } },
  volgastorm: { 1: { silver: 4 } }, kama: { 0: { silver: 2 } }, judge: { 1: { silver: 2 } },
  scales: { 0: { silver: 1 } }, boatwright: { 0: { silver: 2 } }, paperwork: { 0: { silver: 2 } },
  grainhold: { 0: { silver: 2 } }, sickcamp: { 0: { food: 5 } }
};
function costOf(ev, i) {
  if (ev.costs && ev.costs[i] !== undefined) return ev.costs[i];
  const c = COSTS[ev.id];
  return (c && c[i]) || null;
}
function affordable(s, ev, i) {
  if (ev.affordable && ev.affordable[i] !== undefined) return !!ev.affordable[i];
  const c = costOf(ev, i);
  if (!c) return true;
  if (c.silver && s.silver < c.silver) return false;
  if (c.food && s.food < c.food) return false;
  return true;
}

// Food targets are in days of mouths. Starvation is catastrophic in this
// engine (every living crew member loses 1 hp per day the pot is short), so
// even the greedy/rusher bots provision past the expected subleg length and
// differ mainly in how much silver they tie up in cargo vs keep liquid.
const STRAT = {
  careful: { reserve: 8, foodDays: 21, foodDaysFinal: 20, foodDaysMarket: 12, repairBelow: 75, feastAtOrBelow: 6, hireTo: 9 },
  greedy:  { reserve: 5, foodDays: 18, foodDaysFinal: 17, foodDaysMarket: 11, repairBelow: 65, feastAtOrBelow: 6, hireTo: 9 },
  rusher:  { reserve: 3, foodDays: 17, foodDaysFinal: 16, foodDaysMarket: 9,  repairBelow: 55, feastAtOrBelow: 4, hireTo: 6 }
};

// Per-event preferred option index: [careful, greedy, rusher]. Derived from
// the applyChoice outcome switch: careful = safest (least hull/wound/death
// risk, pays for safety/food when the purse allows), greedy = best expected
// silver/food/cargo value at moderate risk, rusher = highest expected
// progress (deterministic fast options beat slower gambles).
const PREF = {
  storm: [1, 0, 0], w1: [0, 0, 2], w2: [0, 0, 1], calm: [1, 0, 0], fog: [0, 1, 1],
  seals: [0, 0, 1], chud: [0, 0, 1], seam: [0, 1, 1], rain: [0, 0, 0], aurora: [0, 0, 0],
  fair: [0, 0, 0], squall: [1, 0, 0], lowwater: [0, 1, 1], portage: [0, 0, 1],
  nets: [0, 0, 1], hearth: [0, 1, 1], lovat: [0, 1, 1], portage3: [0, 2, 2],
  ilmenstorm: [1, 1, 0], hoard: [1, 0, 1], tailwind: [0, 0, 0], fmarket: [0, 0, 1],
  ferry: [0, 0, 0], kinsman: [0, 0, 0], rapids1: [2, 0, 1], nenasytets: [0, 1, 1],
  khortytsia: [0, 0, 1], parley: [1, 1, 1], delta: [1, 0, 0], summons: [0, 0, 0],
  escort: [0, 0, 1], cstorm: [1, 0, 0], dniester: [0, 1, 2], mesembria: [0, 0, 1],
  statherios: [0, 0, 1], msta: [0, 1, 1], hauler: [0, 2, 2], merya: [0, 0, 1],
  watchers: [0, 0, 2], volgastorm: [1, 0, 0], kama: [0, 0, 1], judge: [0, 0, 1],
  spell: [0, 1, 1], convoy: [0, 1, 1], scales: [0, 1, 1], boatwright: [0, 0, 1],
  paperwork: [0, 0, 0], sickcamp: [0, 1, 1], grainhold: [0, 0, 1], recruiter: [0, 1, 2],
  deltaE: [0, 0, 0]
};
const STRAT_IDX = { careful: 0, greedy: 1, rusher: 2 };

function alive(s) { return s.crew.filter(c => !c.dead).length; }
function hurt(s) { return s.crew.filter(c => !c.dead && c.hp < 2).length; }
function down(s) { return s.crew.filter(c => !c.dead && c.hp === 0).length; }
function mouths(s) { return 1 + alive(s) + (s.leg >= 2 ? (s.captives || 0) : 0); }

// Preferred option for a day event, with state overrides. Returns an index;
// the caller checks affordability and falls through preferences if refused.
function preferredChoice(s, ev, strat) {
  const id = ev.id;
  const foodDaysLeft = s.food / Math.max(1, mouths(s));
  // Paid safe/fast options only when the purse can carry them.
  if (id === 'portage3' || id === 'hauler') {
    if (strat === 'careful') return s.silver >= 18 ? 1 : 0;      // teamsters if rich, rollers otherwise
    if (strat === 'rusher') return s.silver >= 6 ? 1 : 2;        // teamsters are the fast road
    return s.silver >= 14 ? 1 : (s.hull > 85 ? 2 : 0);           // greedy: teamsters, else rollers; keel gamble only on a sound hull
  }
  if ((id === 'lowwater' || id === 'lovat' || id === 'msta') && strat === 'greedy') return s.hull > 70 ? 1 : 0;
  if (id === 'storm' && strat === 'greedy') return s.hull > 70 ? 0 : 1;
  if (id === 'delta' && strat === 'greedy') return s.hull > 70 ? 0 : 1;
  if (id === 'nenasytets' && strat === 'greedy') return s.hull > 55 ? 1 : 0;
  if (id === 'msta' && strat === 'careful') return s.silver >= 10 ? 2 : 0; // hire bank men
  if (id === 'cstorm' || id === 'volgastorm') {
    if (strat === 'careful') return s.silver >= 4 ? 1 : 0;       // fisher haven
    if (s.hull < 30 && s.silver >= 4) return 1;                   // anyone shelters a dying hull
    return 0;
  }
  if (id === 'rapids1' && strat === 'careful') return (down(s) > 0 || hurt(s) >= 2) ? 2 : 0; // warp through; walk only with hurt aboard
  if (id === 'parley' && strat === 'careful') return (foodDaysLeft < 12 && s.silver >= 10) ? 0 : 1;
  if (id === 'judge' && strat === 'greedy') return (s.morale >= 6 && s.silver >= 8) ? 1 : 0;
  if (id === 'judge' && strat === 'rusher') return s.silver >= 2 ? 1 : 0;
  // Food overrides: a short pot takes food wherever it is offered.
  if (foodDaysLeft < 6) {
    if (id === 'seals' || id === 'nets') return 0;
    if ((id === 'chud' || id === 'fmarket' || id === 'merya' || id === 'kama' || id === 'grainhold') && s.silver >= 2) return 0;
    if (id === 'parley' && s.silver >= 5) return 0;
    if (id === 'dniester' && s.silver >= 2) return 1;
    if (id === 'mesembria' && s.silver >= 2) return 0;
  }
  if (strat === 'greedy' && foodDaysLeft >= 15 &&
      (id === 'fmarket' || id === 'merya' || id === 'kama' || id === 'grainhold')) return 1; // pot full: push on
  // Hull overrides.
  if (s.hull < 45) {
    if (id === 'seam' || id === 'dniester' || id === 'statherios') return 0;
    if (id === 'boatwright' && s.silver >= 2) return 0;
    if (id === 'mesembria' && s.silver >= 2) return 0;
  }
  if (strat !== 'rusher' && s.hull >= 85 && (id === 'boatwright' || id === 'statherios')) return 1;
  if (strat === 'greedy' && s.hull >= 80 && id === 'mesembria') return 1;
  // Morale overrides: keep out of the near-mutiny drag zone (morale 0-1).
  if (s.morale <= (strat === 'rusher' ? 4 : 3)) {
    if (id === 'calm' || id === 'hearth' || id === 'khortytsia' || id === 'convoy' ||
        id === 'watchers' || id === 'tailwind' || id === 'escort' || id === 'recruiter') return 0;
    if (id === 'sickcamp' && s.food > 50) return 0;
    if (id === 'spell') return 0;
  }
  if (strat === 'greedy') {
    if (id === 'hearth' || id === 'khortytsia' || id === 'escort') return s.morale <= 6 ? 0 : (id === 'hearth' ? 1 : id === 'khortytsia' ? 1 : 1);
    if (id === 'convoy' || id === 'watchers') return s.morale <= 5 ? 0 : (id === 'convoy' ? 1 : 2);
    if (id === 'seam') return s.hull > 75 ? 1 : 0;
  }
  if (strat === 'careful') {
    if (id === 'tailwind') return s.morale <= 6 ? 1 : 0;
    if (id === 'scales') return (s.morale <= 7 && s.silver >= 4) ? 0 : 1;
    if (id === 'boatwright') return (s.hull < 85 && s.silver >= 6) ? 0 : 1;
    if (id === 'mesembria') return s.silver >= 2 ? 0 : 1;
    if (id === 'statherios') return s.hull < 90 ? 0 : 1;
    if (id === 'sickcamp') return s.food > 80 ? 0 : 1;
    if (id === 'calm') return s.morale >= 8 ? 0 : 1;
  }
  if (strat === 'careful') {
    // Risk-averse, but not crawling: extra days burn food and silver, so on a
    // sound hull with steady morale the careful bot takes the moderate road.
    if (id === 'storm') return s.hull > 70 ? 0 : 1;
    if (id === 'fog') return s.hull > 65 ? 1 : 0;
    if (id === 'seam') return s.hull > 65 ? 1 : 0;
    if (id === 'squall') return s.hull > 65 ? 0 : 1;
    if (id === 'lowwater' || id === 'lovat') return s.hull > 75 ? 1 : 0;
    if (id === 'calm') return s.morale >= 5 ? 0 : 1;
    if (id === 'hearth') return s.morale >= 7 ? 1 : 0;
    if (id === 'spell') return s.morale >= 6 ? 1 : 0;
    if (id === 'convoy' || id === 'escort') return s.morale >= 7 ? 1 : 0;
    if (id === 'khortytsia') return s.morale >= 8 ? 1 : 0;
    if (id === 'watchers') return s.morale >= 7 ? 2 : 0;
    if (id === 'delta') return s.hull > 70 ? 0 : 1;
    if (id === 'nenasytets') return s.hull > 70 ? 1 : 0;
    if (id === 'cstorm' || id === 'volgastorm') return s.hull > 70 ? 0 : (s.silver >= 4 ? 1 : 0);
    if (id === 'fmarket' || id === 'merya' || id === 'kama' || id === 'grainhold')
      return (foodDaysLeft < 14 && s.silver >= 6) ? 0 : 1;
    if (id === 'dniester') return s.silver >= 6 ? 1 : 0;
    if (id === 'mesembria') return (s.hull < 85 || foodDaysLeft < 12) && s.silver >= 2 ? 0 : 1;
    if (id === 'statherios') return s.hull > 75 ? 1 : 0;
    if (id === 'boatwright') return (s.hull < 70 && s.silver >= 6) ? 0 : 1;
    if (id === 'recruiter') return s.morale >= 7 ? 1 : 0;
  }
  const p = PREF[id];
  return p ? p[STRAT_IDX[strat]] : 0;
}

// ------------------------------------------------------------ run driver ----
const SOUTH_STAGES = ['leg1 Birka>Aldeigjuborg', 'leg2 Aldeigjuborg>Holmgard',
  'south Holmgard>Gnezdovo', 'south Gnezdovo>Kiev', 'south Kiev>Cherson', 'south Cherson>Miklagard'];
const EAST_STAGES = ['leg1 Birka>Aldeigjuborg', 'east Aldeigjuborg>Timerevo',
  'east Timerevo>Bulgar', 'east Bulgar>Itil', 'east Itil>Baghdad (epilogue)'];
function stageOf(s, road) {
  if (s.leg === 1) return SOUTH_STAGES[0];
  if (s.leg === 2) return SOUTH_STAGES[1];
  if (road === 'east') return EAST_STAGES[Math.min(4, (s.sub || 1))]; // sub1->idx1 ... sub4(itil hub)->idx4
  return SOUTH_STAGES[1 + (s.sub || 1)];                              // sub1->idx2 ... sub4->idx5
}

function runOne(engine, seed, strat, road) {
  const HMG = engine.HMG;
  const P = STRAT[strat];
  const s = HMG.newRun(seed);
  const rec = {
    seed, strat, road, decisions: 0, dayChoices: 0, hubActions: 0, continuations: 0,
    deathsByStage: {}, reached: {}, desperate: 0, refused: 0, hireCapOpportunities: 0,
    starveDays: 0, lowMoraleDays: 0, fullMoraleDays: 0, minHull: 100, stuck: false,
    leg1Tier: null, leg2Tier: null, gateDays: {}
  };
  let prevAlive = alive(s);
  let guard = 0;
  const MAX_STEPS = 3000;

  function noteDeaths(stageBefore) {
    const now = alive(s);
    if (now < prevAlive) {
      rec.deathsByStage[stageBefore] = (rec.deathsByStage[stageBefore] || 0) + (prevAlive - now);
    }
    prevAlive = now;
  }
  function act(fn, a) { // one counted hub/market decision, with death attribution
    const stageBefore = stageOf(s, road);
    rec.decisions++; rec.hubActions++;
    fn(s, a);
    noteDeaths(stageBefore);
  }
  function holdFree() { return HMG.HOLD - HMG.holdUsed(s); }
  function hireable() {
    const taken = s.crew.map(c => c.name);
    return HMG.HIRES.filter(n => taken.indexOf(n) < 0).length;
  }
  // Repeat an action while cond() holds; bail out if it stops changing state
  // (engine refused / no-op) so a policy can never loop forever.
  function repeat(fn, a, cond, cap) {
    let n = 0;
    while (cond() && n++ < (cap || 30)) {
      const before = JSON.stringify([s.silver, s.food, s.hull, s.furs, s.captives, s.freight, s.wax, s.beads, s.greek, s.crew.length, s.morale, s.day]);
      act(fn, a);
      const after = JSON.stringify([s.silver, s.food, s.hull, s.furs, s.captives, s.freight, s.wax, s.beads, s.greek, s.crew.length, s.morale, s.day]);
      if (before === after) break;
      if (s.phase === 'end') break;
    }
  }

  // Shared hub upkeep: heal, repair, hire, provision, feast, rest.
  // fn is marketAct/hubAct/hub3Act; opts: {foodDays, repairAction, canRest...}
  function upkeep(fn, foodDays, repairAction) {
    // Provision FIRST: a short pot loses every crew member 1 hp a day, which
    // kills faster than a leaking hull. (One emergency caulk first if the
    // hull is about to go.) Food targets are stage-aware: bots provision
    // until the next purse refill (freight settlement / cargo sale), not
    // just to the next hub, because intermediate hubs may find them broke.
    if (repairAction && s.hull < 30 && s.silver >= 4) act(fn, repairAction);
    const target = foodDays * mouths(s);
    repeat(fn, 'fish', () => s.food < target && s.silver >= 2, 30);
    // wisewoman
    repeat(fn, 'wise', () => s.silver >= 2 && (strat === 'careful' ? hurt(s) > 0
      : strat === 'greedy' ? (down(s) > 0 || hurt(s) >= 2) : down(s) > 0), 3);
    // hull repair
    if (repairAction) repeat(fn, repairAction, () => s.hull < P.repairBelow && s.silver >= 4, 4);
    // hire replacements (self-capped at 9 living in both engines)
    if (alive(s) >= 9 && s.silver >= 5 && hireable() > 0) rec.hireCapOpportunities++;
    repeat(fn, 'hire', () => alive(s) < Math.min(9, P.hireTo) && hireable() > 0 &&
      s.silver >= (strat === 'rusher' ? 8 : 20), 5);
    // feast (no day burns)
    if (!s.flags.feasted && s.morale <= P.feastAtOrBelow &&
        s.silver >= (strat === 'careful' ? 18 : strat === 'greedy' ? 12 : 2)) act(fn, 'feast');
    // rest (a day burns, everyone eats)
    const wantRest = strat === 'careful' ? (down(s) > 0 || s.morale <= 4 || s.wet >= 3)
      : strat === 'greedy' ? (down(s) > 0 || s.morale <= 3)
      : (down(s) >= 2);
    if (wantRest && !s.flags.rested && s.phase !== 'end') act(fn, 'rest');
  }

  function marketPolicy() {
    upkeep(HMG.marketAct, P.foodDaysMarket, 'careen');
    if (s.phase === 'market') act(HMG.marketAct, 'castoff');
  }

  function aldeigjuborgPolicy() { // phase 'hub': the fork
    // eastbound there is no purse refill until Bulgar freight settles, so
    // provision for corridor + trunk; southbound Holmgard freight refills.
    const fd = road === 'east'
      ? (strat === 'careful' ? 32 : strat === 'greedy' ? 28 : 24)
      : (strat === 'careful' ? 24 : strat === 'greedy' ? 20 : 17);
    upkeep(HMG.hubAct, fd, 'careen');
    if (s.phase !== 'hub') return;
    const furPrice = HMG.driftPrice ? HMG.driftPrice(s, 'aldeigjuborg', 2) : 2;
    if (road === 'south') {
      const furTarget = strat === 'careful' ? 4 : strat === 'greedy' ? 6 : 2;
      repeat(HMG.hubAct, 'furs', () => s.furs < furTarget && holdFree() >= 1 && s.silver - furPrice >= P.reserve);
      // Grim's rush freight fills the rest of the hold (free; 4 at Holmgard in window, 1 after)
      const fillTo = HMG.HOLD;
      repeat(HMG.hubAct, 'rushfreight', () => HMG.holdUsed(s) < fillTo);
      act(HMG.hubAct, 'castoff2');
    } else {
      // east: furs for Baghdad (8 marks); leave hold room for Timerevo rush freight
      const furTarget = strat === 'careful' ? 6 : strat === 'greedy' ? 8 : 5;
      repeat(HMG.hubAct, 'furs', () => s.furs < furTarget && holdFree() >= 1 && s.silver - furPrice >= P.reserve);
      act(HMG.hubAct, 'eastroad');
    }
  }

  function hub3Policy() {
    const hub = s.hub;
    const finalHub = (hub === 'cherson' || hub === 'itil');
    if (hub === 'itil') { act(HMG.hub3Act, 'castoffE'); return; } // epilogue only: no food/hull check past the delta
    // --- sells first (raise the purse) ---
    if (hub === 'holmgard' && strat === 'careful' && s.silver < 18) {
      // liquidity first: sell the Aldeigjuborg furs rather than starve holding them
      if (s.furs - (s.flags.hmgFur || 0) > 0) act(HMG.hub3Act, 'sellfur');
      if (s.captives - (s.flags.hmgCap || 0) > 0) act(HMG.hub3Act, 'sellcap');
    }
    if (hub === 'holmgard' && strat === 'greedy') {
      if (s.furs - (s.flags.hmgFur || 0) > 0) act(HMG.hub3Act, 'sellfur');
      if (s.captives - (s.flags.hmgCap || 0) > 0) act(HMG.hub3Act, 'sellcap');
    }
    if (hub === 'cherson') {
      if (s.wax > 0) act(HMG.hub3Act, 'csellwax');
      if (s.beads > 0) act(HMG.hub3Act, 'csellbeads');
    }
    if (hub === 'bulgar') {
      if (s.captives > 0) act(HMG.hub3Act, 'bsellcap'); // captives sell here or nowhere (3 days)
      else if (s.furs > 0 && s.silver < 16 && s.food < 14 * mouths(s)) act(HMG.hub3Act, 'bsellfur'); // emergency liquidity only
    }
    if (hub === 'kiev' && strat === 'greedy' && s.wax > 0 && s.silver < 8) act(HMG.hub3Act, 'ksellwax');
    if (hub === 'kiev' && strat !== 'rusher' && s.silver < 20 && s.furs > 0) act(HMG.hub3Act, 'ksellfur'); // liquidity for the rapids/sea
    if (hub === 'kiev' && strat === 'greedy' && s.silver < 8 && s.captives > 0) act(HMG.hub3Act, 'ksellcap');
    if (hub === 'gnezdovo' && strat !== 'rusher' && s.silver < 8 && s.furs > 0) act(HMG.hub3Act, 'gsellfur');
    // morale food specials before generic fish (bread/honey lift spirits)
    if (hub === 'kiev' && strat !== 'rusher' && s.morale <= 7 && s.silver >= 2) act(HMG.hub3Act, 'kbread');
    if (hub === 'timerevo' && strat !== 'rusher' && s.morale <= 7 && s.silver >= 3) act(HMG.hub3Act, 'thoney');
    const stageFoodDays = {
      holmgard: [28, 24, 20], gnezdovo: [24, 20, 17], kiev: [24, 20, 17],
      aldeigjuborg: [24, 20, 17], timerevo: [24, 20, 17], bulgar: [22, 19, 16]
    }[hub];
    upkeep(HMG.hub3Act, finalHub ? P.foodDaysFinal
      : stageFoodDays ? stageFoodDays[STRAT_IDX[strat]] : P.foodDays, 'caulk');
    if (s.phase !== 'hub3') return;
    // --- cargo ---
    if (hub === 'holmgard') {
      if (strat === 'greedy') {
        repeat(HMG.hub3Act, 'buycap', () => s.captives < 3 && holdFree() >= 2 && s.silver - 4 >= P.reserve);
        if (holdFree() >= 1 && !(s.debt > 0)) act(HMG.hub3Act, 'creditfur');
        repeat(HMG.hub3Act, 'buyfur', () => s.furs < 5 && holdFree() >= 1 && s.silver - 2 >= P.reserve);
        repeat(HMG.hub3Act, 'freight', () => holdFree() >= 1);
      } else if (strat === 'careful') {
        if (holdFree() >= 1 && !(s.debt > 0)) act(HMG.hub3Act, 'creditfur');
        repeat(HMG.hub3Act, 'freight', () => holdFree() >= 1);
      } else { // rusher
        if (holdFree() >= 1 && !(s.debt > 0)) act(HMG.hub3Act, 'creditfur');
        repeat(HMG.hub3Act, 'freight', () => holdFree() >= 1);
      }
    } else if (hub === 'gnezdovo') {
      repeat(HMG.hub3Act, 'rush3freight', () => holdFree() >= 1); // Sveinn's rush fills free hold
      if (strat !== 'rusher') repeat(HMG.hub3Act, 'gwax', () => holdFree() >= 1 && s.silver - 2 >= P.reserve);
    } else if (hub === 'kiev') {
      if (strat !== 'rusher') repeat(HMG.hub3Act, 'kbeads', () => holdFree() >= 1 && s.silver - 1 >= P.reserve);
    } else if (hub === 'cherson') {
      const gp = HMG.driftPrice ? HMG.driftPrice(s, 'cherson', 3) : 3;
      const cap = strat === 'careful' ? 4 : strat === 'rusher' ? 3 : 99;
      let n = 0;
      repeat(HMG.hub3Act, 'buygreek', () => n++ < cap && holdFree() >= 1 && s.silver - gp >= P.reserve);
    } else if (hub === 'timerevo') {
      repeat(HMG.hub3Act, 'rushEfreight', () => holdFree() >= 1); // Yaqub's rush fills free hold
    }
    // --- cast off ---
    if (s.phase === 'hub3') act(HMG.hub3Act, road === 'east' ? 'castoffE' : 'castoff3');
  }

  HMG.begin(s);
  rec.reached[SOUTH_STAGES[0]] = true;
  while (guard++ < MAX_STEPS) {
    if (s.phase === 'day') {
      const stageBefore = stageOf(s, road);
      rec.reached[stageBefore] = true;
      if (s.food <= 0) rec.starveDays++;
      if (s.morale <= 1) rec.lowMoraleDays++;
      if (s.morale >= 10) rec.fullMoraleDays++;
      if (s.hull < rec.minHull) rec.minHull = s.hull;
      const ev = HMG.currentEvent(s);
      const pref = preferredChoice(s, ev, strat);
      const order = [pref];
      for (let i = 0; i < ev.options.length; i++) if (i !== pref) order.push(i);
      const anyAffordable = order.some(i => affordable(s, ev, i));
      if (!anyAffordable) rec.desperate++;
      let done = false;
      for (const i of order) {
        if (anyAffordable && !affordable(s, ev, i)) continue; // never pick a refused road
        rec.decisions++; rec.dayChoices++;
        const r = HMG.applyChoice(s, i);
        if (r === false) { rec.refused++; continue; }          // refused: no day burned, try next preference
        done = true;
        break;
      }
      if (!done) { rec.stuck = true; break; }
      noteDeaths(stageBefore);
    } else if (s.phase === 'market') {
      marketPolicy();
    } else if (s.phase === 'hub') {
      rec.reached[SOUTH_STAGES[0]] = true;
      aldeigjuborgPolicy();
    } else if (s.phase === 'hub3') {
      rec.reached[stageOf(s, road)] = true;
      if (s.hub && rec.gateDays[s.hub] === undefined) rec.gateDays[s.hub] = s.day;
      hub3Policy();
    } else if (s.phase === 'end') {
      const r = s.result || {};
      if (r.how === 'arrived' && s.leg === 1) {
        rec.leg1Tier = r.tier;
        rec.decisions++; rec.continuations++;   // "Continue to Holmgard" / fork button
        HMG.enterHub(s);
        prevAlive = alive(s);
        continue;
      }
      if (r.how === 'arrived' && s.leg === 2 && r.dest === 'Holmgard' && road === 'south') {
        rec.leg2Tier = r.tier;
        rec.decisions++; rec.continuations++;   // "south to Miklagard"
        HMG.begin3(s);
        prevAlive = alive(s);
        continue;
      }
      break; // terminal ending
    } else {
      rec.stuck = true; break;
    }
  }
  if (guard >= MAX_STEPS) rec.stuck = true;

  const r = s.result || {};
  rec.dest = r.dest || '(none)';
  rec.tier = r.tier || '(none)';
  rec.how = r.how || '(none)';
  rec.days = (r.days !== undefined ? r.days : s.day);
  rec.deaths = (r.deaths !== undefined ? r.deaths : s.crew.filter(c => c.dead).length);
  rec.aliveEnd = alive(s);
  rec.silver = (r.silver !== undefined ? r.silver : s.silver);
  rec.marks = r.marks || 0;
  rec.wet = (r.wet !== undefined ? r.wet : s.wet);
  rec.moraleEnd = (r.morale !== undefined ? r.morale : s.morale);
  rec.hullEnd = s.hull;
  rec.foodEnd = s.food;
  rec.debtEnd = s.debt || 0;
  rec.endStage = stageOf(s, road);
  rec.ledgerNet = (s.ledger || []).reduce((a, e) => a + (e.d || 0), 0);
  rec.ledgerEarned = (s.ledger || []).reduce((a, e) => a + (e.d > 0 ? e.d : 0), 0);
  rec.ledgerSpent = (s.ledger || []).reduce((a, e) => a + (e.d < 0 ? -e.d : 0), 0);
  if (engine.runScore && r.crew) {
    try { rec.score = engine.runScore(r).total; } catch (e) { rec.score = null; }
  }
  if (rec.score === undefined || rec.score === null) {
    rec.score = rec.marks * 100 + Math.min(9, rec.aliveEnd) * 50 +
      Math.max(0, (32 - rec.days) * 25) + rec.silver * 20;
  }
  const fullDest = road === 'east' ? 'Baghdad' : 'Miklagard';
  rec.outcome = rec.stuck ? 'stuck'
    : (r.how === 'arrived' && r.dest === fullDest) ? 'full'
    : (r.how === 'arrived') ? 'lesser'          // Bulgar / Itil terms
    : (r.tier === 'seafail') ? 'lesser'         // sea closes at Cherson
    : 'fail';                                   // sunk / crewlost / frozen
  if (rec.outcome === 'full') rec.reached[road === 'east' ? EAST_STAGES[4] : SOUTH_STAGES[5]] = true;
  return rec;
}

// ------------------------------------------------------------ statistics ----
function pct(sorted, q) {
  if (!sorted.length) return NaN;
  const i = Math.min(sorted.length - 1, Math.max(0, Math.floor(q * sorted.length)));
  return sorted[i];
}
function dist(vals) {
  const v = vals.slice().sort((a, b) => a - b);
  const mean = v.length ? v.reduce((a, b) => a + b, 0) / v.length : NaN;
  return { n: v.length, mean, p10: pct(v, 0.10), median: pct(v, 0.50), p90: pct(v, 0.90), min: v[0], max: v[v.length - 1] };
}
function countBy(recs, key) {
  const m = {};
  recs.forEach(r => { const k = typeof key === 'function' ? key(r) : r[key]; m[k] = (m[k] || 0) + 1; });
  return m;
}
function fmt(x, d) { return (x === undefined || x === null || isNaN(x)) ? '—' : Number(x).toFixed(d === undefined ? 1 : d); }
function pc(n, total) { return total ? (100 * n / total).toFixed(1) + '%' : '—'; }

function summarise(recs, road) {
  const n = recs.length;
  const full = recs.filter(r => r.outcome === 'full');
  const lesser = recs.filter(r => r.outcome === 'lesser');
  const fail = recs.filter(r => r.outcome === 'fail');
  const stages = road === 'east' ? EAST_STAGES : SOUTH_STAGES;
  const deathsByStage = {};
  recs.forEach(r => Object.keys(r.deathsByStage).forEach(k => {
    deathsByStage[k] = (deathsByStage[k] || 0) + r.deathsByStage[k];
  }));
  return {
    n, full: full.length, lesser: lesser.length, fail: fail.length,
    stuck: recs.filter(r => r.outcome === 'stuck').length,
    destTier: countBy(recs, r => r.dest + '/' + r.tier),
    failHow: countBy(fail.concat(lesser), r => r.how + '/' + r.tier + ' @ ' + r.endStage),
    days: dist(recs.map(r => r.days)),
    daysFull: dist(full.map(r => r.days)),
    decisions: dist(recs.map(r => r.decisions)),
    dayChoices: dist(recs.map(r => r.dayChoices)),
    hubActions: dist(recs.map(r => r.hubActions)),
    score: dist(recs.map(r => r.score)),
    scoreFull: dist(full.map(r => r.score)),
    silver: dist(recs.map(r => r.silver)),
    ledgerNet: dist(recs.map(r => r.ledgerNet)),
    marks: dist(recs.map(r => r.marks)),
    deathsPerRun: recs.reduce((a, r) => a + r.deaths, 0) / n,
    anyDeath: recs.filter(r => r.deaths > 0).length,
    aliveEnd: dist(recs.map(r => r.aliveEnd)),
    wetEndMean: recs.reduce((a, r) => a + r.wet, 0) / n,
    wetEndAny: recs.filter(r => r.wet > 0).length,
    moraleEnd: dist(recs.map(r => r.moraleEnd)),
    hullEnd: dist(recs.map(r => r.hullEnd)),
    debtEndAny: recs.filter(r => r.debtEnd > 0).length,
    desperatePerRun: recs.reduce((a, r) => a + r.desperate, 0) / n,
    refusedPerRun: recs.reduce((a, r) => a + r.refused, 0) / n,
    hireCapPerRun: recs.reduce((a, r) => a + r.hireCapOpportunities, 0) / n,
    starveDaysPerRun: recs.reduce((a, r) => a + r.starveDays, 0) / n,
    lowMoraleDaysPerRun: recs.reduce((a, r) => a + r.lowMoraleDays, 0) / n,
    fullMoraleDaysPerRun: recs.reduce((a, r) => a + r.fullMoraleDays, 0) / n,
    reach: stages.map(st => recs.filter(r => r.reached[st]).length),
    leg1Tier: countBy(recs, r => r.leg1Tier || '(died leg1)'),
    gateDays: ['holmgard', 'gnezdovo', 'kiev', 'cherson', 'timerevo', 'bulgar', 'itil']
      .filter(h => recs.some(r => r.gateDays[h] !== undefined))
      .map(h => h + ' median day ' + dist(recs.filter(r => r.gateDays[h] !== undefined).map(r => r.gateDays[h])).median),
    stages, deathsByStage,
    totalDeaths: recs.reduce((a, r) => a + r.deaths, 0)
  };
}

// ----------------------------------------------------------------- main ----
function main() {
  const o = parseArgs(process.argv);
  const t0 = Date.now();
  const engines = [{ engine: loadEngine(o.engineDir, 'current (' + o.engineDir + ')'), key: 'current' }];
  if (o.compareDir) engines.push({ engine: loadEngine(o.compareDir, 'compare (' + o.compareDir + ')'), key: 'compare' });
  else if (o.compareHead) {
    const dir = extractHeadEngine(path.join(__dirname, '..'));
    engines.push({ engine: loadEngine(dir, 'original (git HEAD:game1.js)'), key: 'original' });
  }
  const seeds = [];
  for (let i = 0; i < o.seeds; i++) seeds.push(o.seedStart + i);

  const cells = {}; // key: engineKey|strat|road -> {recs, sum}
  for (const { engine, key } of engines) {
    for (const strat of o.strategies) {
      for (const road of o.roads) {
        const recs = seeds.map(sd => runOne(engine, sd, strat, road));
        cells[key + '|' + strat + '|' + road] = { engine: engine.label, strat, road, recs, sum: summarise(recs, road) };
      }
    }
  }
  const runtimeS = (Date.now() - t0) / 1000;

  if (o.json) {
    const out = { seeds: o.seeds, seedStart: o.seedStart, runtimeS, cells: {} };
    Object.keys(cells).forEach(k => {
      const c = cells[k];
      out.cells[k] = Object.assign({ engine: c.engine }, c.sum);
    });
    console.log(JSON.stringify(out, null, 1));
    return;
  }

  console.log('holmgard death-curve sim — ' + o.seeds + ' seeds/cell (seeds ' + o.seedStart + '..' +
    (o.seedStart + o.seeds - 1) + ', paired across cells), runtime ' + fmt(runtimeS, 1) + 's');
  console.log('Session-length proxy: decisions = day choices + hub/market actions + continuation buttons.');
  console.log('Minutes shown at a flat 20s/decision assumption, and weighted (day card 25s, hub action 8s, continuation 5s).');
  for (const { engine, key } of engines) {
    console.log('\n=== engine: ' + engine.label + ' ===');
    for (const strat of o.strategies) {
      for (const road of o.roads) {
        const c = cells[key + '|' + strat + '|' + road];
        const S = c.sum;
        const wMin = (S.dayChoices.median * 25 + S.hubActions.median * 8) / 60;
        console.log('\n-- ' + strat + ' / ' + road + ' (N=' + S.n + ') --');
        console.log('  outcome: full arrival ' + S.full + ' (' + pc(S.full, S.n) + ') · lesser ending ' +
          S.lesser + ' (' + pc(S.lesser, S.n) + ') · hard fail ' + S.fail + ' (' + pc(S.fail, S.n) + ')' +
          (S.stuck ? ' · STUCK ' + S.stuck : ''));
        console.log('  dest/tier: ' + Object.keys(S.destTier).sort().map(k => k + ' ' + S.destTier[k]).join(' · '));
        console.log('  days: median ' + S.days.median + ' p10 ' + S.days.p10 + ' p90 ' + S.days.p90 +
          ' (full arrivals: median ' + fmt(S.daysFull.median, 0) + ' p10 ' + fmt(S.daysFull.p10, 0) + ' p90 ' + fmt(S.daysFull.p90, 0) + ')');
        console.log('  decisions: median ' + S.decisions.median + ' p10 ' + S.decisions.p10 + ' p90 ' + S.decisions.p90 +
          ' (day ' + S.dayChoices.median + ' + hub ' + S.hubActions.median + ') → ~' +
          fmt(S.decisions.median * 20 / 60, 0) + ' min flat-20s, ~' + fmt(S.decisions.median * 30 / 60, 0) +
          ' min flat-30s, ~' + fmt(wMin, 0) + ' min weighted');
        console.log('  crew: deaths/run ' + fmt(S.deathsPerRun, 2) + ' · any death ' + pc(S.anyDeath, S.n) +
          ' · alive at end median ' + S.aliveEnd.median + ' p10 ' + S.aliveEnd.p10);
        console.log('  score: median ' + S.score.median + ' p10 ' + S.score.p10 + ' p90 ' + S.score.p90 +
          ' (full: median ' + fmt(S.scoreFull.median, 0) + ') · marks median ' + S.marks.median);
        console.log('  silver at end median ' + S.silver.median + ' p10 ' + S.silver.p10 + ' p90 ' + S.silver.p90 +
          ' · ledger net median ' + S.ledgerNet.median + ' p10 ' + S.ledgerNet.p10 + ' p90 ' + S.ledgerNet.p90);
        console.log('  wet at end: mean ' + fmt(S.wetEndMean, 2) + ' bales · any wet ' + pc(S.wetEndAny, S.n) +
          ' · morale end median ' + S.moraleEnd.median + ' · hull end median ' + S.hullEnd.median +
          (S.debtEndAny ? ' · unpaid credit ' + S.debtEndAny : ''));
        console.log('  reach: ' + S.stages.map((st, i) => st.split(' ').slice(1).join(' ') + ' ' + pc(S.reach[i], S.n)).join(' → '));
        console.log('  leg1 tier: ' + Object.keys(S.leg1Tier).sort().map(k => k + ' ' + S.leg1Tier[k]).join(' · ') +
          (S.gateDays.length ? ' · hub arrival: ' + S.gateDays.join(' · ') : ''));
        const dbs = Object.keys(S.deathsByStage).sort((a, b) => S.deathsByStage[b] - S.deathsByStage[a]);
        console.log('  crew deaths by stage (total ' + S.totalDeaths + '): ' +
          (dbs.length ? dbs.map(k => k + ' ' + S.deathsByStage[k] + ' (' + pc(S.deathsByStage[k], S.totalDeaths) + ')').join(' · ') : 'none'));
        const fh = Object.keys(S.failHow).sort((a, b) => S.failHow[b] - S.failHow[a]);
        if (fh.length) console.log('  lesser/fail endings: ' + fh.map(k => k + ' ' + S.failHow[k]).join(' · '));
        console.log('  diagnostics/run: desperate cards ' + fmt(S.desperatePerRun, 3) + ' · refused choices ' +
          fmt(S.refusedPerRun, 3) + ' · hire-past-9 opportunities ' + fmt(S.hireCapPerRun, 2) +
          ' · starve days ' + fmt(S.starveDaysPerRun, 2) + ' · morale 0-1 days ' + fmt(S.lowMoraleDaysPerRun, 2) +
          ' · morale 10 days ' + fmt(S.fullMoraleDaysPerRun, 2));
      }
    }
  }
  if (engines.length === 2) {
    const [a, b] = [engines[0].key, engines[1].key];
    console.log('\n=== before/after: ' + engines[1].engine.label + ' → ' + engines[0].engine.label + ' (same seeds/policies) ===');
    console.log('cell               full% orig→curr   deaths/run      median days   median score   wet-end mean   any-death%');
    for (const strat of o.strategies) {
      for (const road of o.roads) {
        const so = cells[b + '|' + strat + '|' + road].sum;
        const sc = cells[a + '|' + strat + '|' + road].sum;
        const cell = (strat + '/' + road).padEnd(18);
        console.log(cell + ' ' + pc(so.full, so.n) + '→' + pc(sc.full, sc.n) +
          '   ' + fmt(so.deathsPerRun, 2) + '→' + fmt(sc.deathsPerRun, 2) +
          '        ' + so.days.median + '→' + sc.days.median +
          '          ' + so.score.median + '→' + sc.score.median +
          '        ' + fmt(so.wetEndMean, 2) + '→' + fmt(sc.wetEndMean, 2) +
          '        ' + pc(so.anyDeath, so.n) + '→' + pc(sc.anyDeath, sc.n));
      }
    }
  }
}

if (require.main === module) main();
module.exports = { runOne, loadEngine, summarise, preferredChoice };
