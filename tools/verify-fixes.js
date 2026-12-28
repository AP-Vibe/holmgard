// exploit/bug fix round verify: paid options, hiring cap, morale, wet drying,
// save migration, name escaping, score terms — against the real game files,
// loaded the same way tools/verify-trade.js loads them.
const fs = require('fs');
const code = ['game1.js', 'art-a.js', 'art-b.js', 'game2.js'].map(f => fs.readFileSync(f, 'utf8')).join('\n;\n');
const store = {};
global.localStorage = {
  setItem(k, v) { store[k] = String(v); },
  getItem(k) { return (k in store) ? store[k] : null; },
  removeItem(k) { delete store[k]; }
};
global.document = { getElementById: () => ({ set innerHTML(v) {}, get innerHTML() { return ''; } }) };
global.window = global; global.scrollTo = () => {};
(0, eval)(code);
const g = global, HMG = global.HMG;
let fails = 0, checks = 0;
function ok(c, m) { checks++; if (!c) { fails++; console.log('FAIL', m); } }
function state(extra) {
  const s = HMG.newRun(777);
  s.phase = 'day'; s.progress = 10; s.day = 5;
  Object.assign(s, extra || {});
  return s;
}

// ---------- 1. paid event options are never free when broke ----------
// the COSTS table covers every silver/food deduction in the outcome switch:
// sweep the switch source for deductions and require a priced option for each.
const src1 = fs.readFileSync('game1.js', 'utf8');
const switchSrc = src1.slice(src1.indexOf('function applyChoice'), src1.indexOf('// crew replacement'));
const priced = [];
Object.keys(HMG.COSTS).forEach(id => Object.keys(HMG.COSTS[id]).forEach(i => priced.push(id + ':' + i)));
ok(priced.length === 29, 'COSTS prices 29 paid options (got ' + priced.length + ')');
{
  // every deduction site in the switch is priced, amount for amount: adj() silver/food
  // negatives, clamped purse deductions, and guarded purse deductions
  const sites = [];
  [/silver: -(\d+)/g, /food: -(\d+)/g, /s\.silver = Math\.max\(0, s\.silver - (\d+)\)/g, /s\.silver -= (\d+)/g]
    .forEach(re => { let m; while ((m = re.exec(switchSrc))) sites.push(+m[1]); });
  const amounts = priced.map(p => { const c = HMG.COSTS[p.split(':')[0]][p.split(':')[1]]; return c.silver || c.food; });
  ok(JSON.stringify(sites.sort((a, b) => a - b)) === JSON.stringify(amounts.sort((a, b) => a - b)),
     'every switch deduction is priced in COSTS, amount for amount (' + sites.length + ' sites)');
}
// every priced option: broke -> refused with no day burned and no fate drawn;
// exactly-enough -> the full price leaves the purse/pot.
Object.keys(HMG.COSTS).forEach(id => {
  Object.keys(HMG.COSTS[id]).forEach(iStr => {
    const i = +iStr, cost = HMG.COSTS[id][i];
    const broke = state({ silver: 0, food: 0, pending: { id } });
    const day0 = broke.day, rng0 = broke.rngS, prog0 = broke.progress;
    const ev = HMG.currentEvent(broke);
    ok(ev.costs[i] === cost, id + '[' + i + '] currentEvent carries its cost');
    ok(ev.affordable[i] === false, id + '[' + i + '] unaffordable when broke');
    const desperate = ev.desperate;
    const ret = HMG.applyChoice(broke, i);
    if (!desperate) {
      ok(ret === false, id + '[' + i + '] refused when broke');
      ok(broke.day === day0 && broke.rngS === rng0 && broke.progress === prog0 && broke.pending.id === id,
         id + '[' + i + '] refusal burns no day, draws no fate, keeps the card');
      ok(broke.silver === 0 && broke.food === 0, id + '[' + i + '] refusal takes nothing');
    } else {
      ok(ret === true && broke.day === day0 + 1, id + '[' + i + '] desperate card still answers (no softlock)');
    }
    const rich = state({ silver: cost.silver || 0, food: 200, pending: { id } });
    if (cost.food) { rich.food = cost.food; rich.silver = 50; }
    const s0 = rich.silver, f0 = rich.food;
    ok(HMG.applyChoice(rich, i) === true, id + '[' + i + '] payable choice goes through');
    if (cost.silver) ok(rich.silver <= s0 - cost.silver || id === 'hoard', id + '[' + i + '] full silver price paid (' + s0 + '->' + rich.silver + ')');
    if (cost.food) ok(rich.food < f0 - cost.food + 1, id + '[' + i + '] full food price paid (' + f0 + '->' + rich.food + ')');
  });
});
// the two all-paid cards make do without the bought benefit
{
  const k = state({ silver: 0, food: 0, pending: { id: 'kinsman' }, morale: 7 });
  ok(HMG.currentEvent(k).desperate === true, 'kinsman broke on both roads is desperate');
  HMG.applyChoice(k, 0);
  ok(k.morale === 6 && k.silver === 0, 'kinsman make-do grants no morale gift (starvation -1 only, no +1 bought)');
  const u = state({ silver: 0, food: 0, pending: { id: 'uzhok' }, morale: 7, progress: 0 });
  HMG.applyChoice(u, 1);
  ok(u.progress === 4 && u.morale === 5, 'uzhok make-do is the slow hard climb (progress 4), not the provisioned road (12)');
  const k2 = state({ silver: 0, food: 10, pending: { id: 'kinsman' } });
  ok(HMG.applyChoice(k2, 0) === false, 'kinsman: silver road refused while the food road is payable');
}
// the buttons: unaffordable greyed with the price showing, affordable priced, desperate live
{
  const s = state({ silver: 0, food: 100, pending: { id: 'parley' } });
  g.S = s;
  let html = g.viewDay();
  ok(html.indexOf('daymap') >= 0 && html.indexOf('choose(') === -1, 'Round 5: the day opens on the map, no decision yet');
  g.dayStage = 'event'; html = g.viewDay();
  ok(html.indexOf('scene iris ff') >= 0, 'Round 5: the event stage wears its plate');
  ok(/<button disabled>.*purse too light \(5 dirhams\)/.test(html), 'parley cattle button greyed with price when broke');
  s.silver = 9; html = g.viewDay();
  ok(html.indexOf('choose(0)') !== -1 && html.indexOf('costs 5 dirhams') !== -1, 'parley cattle button live and priced when payable');
  const d = state({ silver: 0, food: 0, pending: { id: 'kinsman' } });
  g.S = d; html = g.viewDay(); g.dayStage = 'event'; html = g.viewDay();
  ok(html.indexOf('disabled') === -1 && html.indexOf('make do without') !== -1, 'desperate card keeps both buttons live, saying why');
}
console.log('1. paid options: fails=' + fails);

// ---------- 2. hiring cap: ten mouths, replacement only ----------
{
  const hub = state({ phase: 'hub', silver: 100 });
  HMG.hubAct(hub, 'hire');
  ok(hub.crew.length === 9 && hub.silver === 100, 'hub hire refused at a whole company (9 living + skipper)');
  hub.crew[0].dead = true; hub.crew[1].dead = true;
  HMG.hubAct(hub, 'hire'); HMG.hubAct(hub, 'hire'); HMG.hubAct(hub, 'hire');
  ok(HMG.aliveCrew(hub) === 9 && hub.silver === 90, 'hub hire replaces the dead up to nine living, then stops');
  const hub3 = state({ phase: 'hub3', leg: 3, hub: 'kiev', silver: 100 });
  HMG.hub3Act(hub3, 'hire');
  ok(hub3.crew.length === 9 && hub3.silver === 100, 'hub3 hire refused at a whole company');
  hub3.crew[2].dead = true;
  HMG.hub3Act(hub3, 'hire');
  ok(HMG.aliveCrew(hub3) === 9 && hub3.silver === 95, 'hub3 hire replaces one dead hand');
  // a legacy save with thirteen hands sails and scores as ten mouths
  const legacy = state({ morale: 7 });
  HMG.HIRES.forEach(n => legacy.crew.push({ name: n, role: 'oarsman', hp: 2, dead: false, graveF: 2 }));
  ok(HMG.crewFactor(legacy) === 1, 'crewFactor caps at the whole company (13 hands = 1.0, not 1.4)');
  const sc = g.runScore({ crew: legacy.crew, days: 20, marks: 10, silver: 0 });
  ok(sc.alive === 9 && sc.total === 10 * 100 + 9 * 50 + 12 * 25, 'score counts at most nine living crew');
  // the button says the company is whole
  const ui = state({ phase: 'hub', silver: 100 }); g.S = ui;
  ok(g.viewHub().indexOf('the company is whole (ten mouths)') !== -1, 'hub hire button shows the cap');
  const ui3 = state({ phase: 'hub3', leg: 3, hub: 'kiev', silver: 100 }); g.S = ui3;
  ok(g.viewHub3().indexOf('the company is whole (ten mouths)') !== -1, 'hub3 hire button shows the cap');
}
console.log('2. hiring cap: fails=' + fails);

// ---------- 3. morale has teeth at the ends of the scale ----------
{
  const base = state({ morale: 7 });
  ok(HMG.crewFactor(base) === 1, 'steady spirits: factor 1.0 (the tuned working range is untouched)');
  ok(HMG.crewFactor(state({ morale: 3 })) === 1 && HMG.crewFactor(state({ morale: 9 })) === 1,
     'low/high-but-not-extreme spirits: still 1.0');
  ok(Math.abs(HMG.crewFactor(state({ morale: 1 })) - 0.85) < 1e-9, 'near mutiny (1): oars drag at 0.85');
  ok(Math.abs(HMG.crewFactor(state({ morale: 0 })) - 0.85) < 1e-9, 'near mutiny (0): oars drag at 0.85');
  ok(Math.abs(HMG.crewFactor(state({ morale: 10 })) - 1.05) < 1e-9, 'full spirits (10): the crew pulls 1.05');
  const slow = state({ morale: 0, pending: { id: 'fair' }, progress: 0 });
  HMG.applyChoice(slow, 0);
  const fast = state({ morale: 7, pending: { id: 'fair' }, progress: 0 });
  HMG.applyChoice(fast, 0);
  ok(slow.progress < fast.progress, 'near-mutiny crew makes less way on the same wind (' + slow.progress + ' < ' + fast.progress + ')');
}
console.log('3. morale: fails=' + fails);

// ---------- 4. wet bales dry ----------
{
  const s = state({ wet: 2, day: 9, food: 500 });
  HMG.upkeep(s);   // day 9 -> 10: no airing yet
  ok(s.wet === 2 && s.day === 10, 'no drying off the ten-day mark');
  HMG.upkeep(s);   // day 10: the hold is aired
  ok(s.wet === 1, 'one bale dries at the ten-day airing');
  const rest = state({ phase: 'market', wet: 2, food: 500 });
  HMG.marketAct(rest, 'rest');
  ok(rest.wet === 1, 'a market rest airs one bale');
  const hub = state({ phase: 'hub', wet: 2, silver: 10, food: 500 });
  HMG.hubAct(hub, 'feast');
  ok(hub.wet === 1, 'a hub feast airs one bale');
  HMG.hubAct(hub, 'rest');
  ok(hub.wet === 0, 'a hub rest airs the last bale');
  const hub3 = state({ phase: 'hub3', leg: 3, hub: 'kiev', wet: 1, silver: 10, food: 500 });
  HMG.hub3Act(hub3, 'feast');
  ok(hub3.wet === 0, 'a leg-3 feast airs one bale');
  const dry = state({ wet: 0, day: 10, food: 500 });
  HMG.upkeep(dry);
  ok(dry.wet === 0, 'drying never goes below dry');
  // an early soaking worked off by the landing reaches the full tier again
  const end = state({ wet: 1, day: 20, leg: 1 });
  HMG.dryWet(end, 1);
  ok(end.wet === 0, 'dryWet floors at zero');
}
console.log('4. wet drying: fails=' + fails);

// ---------- 5. save migration / validation ----------
{
  // an old save missing every newer field
  const old = {
    phase: 'day', day: 12, progress: 40, food: 90, silver: 3, hull: 80, morale: 6, wet: 1,
    crew: [{ name: 'Ketil', role: 'boatswain', hp: 2, dead: false, graveF: 2 },
           { name: 'Halfr', role: 'oarsman', hp: 1, dead: false, graveF: 2 }],
    leg: 1, furs: 0, captives: 0, freight: 0,
    flags: { storm: true }, lastEv: [], pending: { id: 'fair' }, result: null, rngS: 4242, seed: 4242
  };
  const m = HMG.migrateSave(JSON.parse(JSON.stringify(old)));
  ok(m && m.drift && typeof m.drift === 'object', 'old save gains drift');
  ok(m && m.roads && Object.keys(m.roads).length === 18, 'old save gains the road draw');
  ok(m && Array.isArray(m.ledger) && m.debt === 0 && m.wax === 0 && m.beads === 0 && m.amber === 0 && m.greek === 0,
     'old save gains ledger/debt/road goods at their defaults');
  ok(m && m.sick && m.sick.resolved === true && m.flags.storm === true && m.flags.rested === false,
     'old save keeps its flags, gains the missing ones');
  ok(m && JSON.stringify(m.drift) === JSON.stringify(HMG.newRun(4242).drift), 'drift re-derived from the saga seed');
  // corrupt slots are refused, never crash
  [null, undefined, 42, 'x', [], {}, { phase: 'nope', crew: [{}] },
   { phase: 'day', crew: 'nine' }, { phase: 'day', crew: [] },
   { phase: 'day', crew: [{ hp: 2 }] }, { phase: 'end', crew: [{ name: 'Ketil' }], result: null }
  ].forEach((bad, i) => ok(HMG.migrateSave(bad) === null, 'corrupt save #' + i + ' refused'));
  // wrong-typed numbers fall back, out-of-range numbers clamp
  const wild = HMG.migrateSave({ phase: 'hub', crew: [{ name: 'Ketil' }], day: 'soon', silver: -5, morale: 99, hull: 400, wet: -2, seed: 7 });
  ok(wild && wild.day === 1 && wild.silver === 0 && wild.morale === 10 && wild.hull === 100 && wild.wet === 0,
     'wild numbers default/clamp instead of poisoning the run');
  // stale pending redraws; currentEvent/applyChoice guard the same way
  const stale = HMG.migrateSave({ phase: 'day', crew: [{ name: 'Ketil' }], pending: { id: 'retired-event' }, seed: 7 });
  ok(stale && stale.pending && stale.pending.id !== 'retired-event', 'stale pending redrawn on load');
  const s2 = state({ pending: { id: 'retired-event' } });
  ok(HMG.currentEvent(s2).id === 'fair', 'currentEvent guards a stale pending id');
  ok(HMG.applyChoice(s2, 0) === false && s2.pending.id !== 'retired-event', 'applyChoice redraws a stale pending id, burns no day');
  ok(HMG.applyChoice(state({ pending: { id: 'fair' } }), 9) === false, 'out-of-range choice refused');
  // loadSlot end to end, both formats, plus junk in the slot
  store['hmg01save'] = JSON.stringify({ v: 2, s: old, b: '[]' });
  ok(g.loadSlot() && g.loadSlot().day === 12, 'loadSlot migrates the v2 slot');
  store['hmg01save'] = JSON.stringify(old);
  ok(g.loadSlot() && g.loadSlot().silver === 3, 'loadSlot migrates the old plain blob');
  store['hmg01save'] = '{not json';
  ok(g.loadSlot() === null, 'loadSlot refuses junk');
  store['hmg01save'] = JSON.stringify({ v: 2, s: { phase: 'day', crew: [] }, b: 42 });
  ok(g.loadSlot() === null, 'loadSlot refuses a corrupt run inside a v2 slot');
  delete store['hmg01save'];
  // a full current save round-trips its shape
  const cur = HMG.newRun(999); HMG.begin(cur);
  const rt = HMG.migrateSave(JSON.parse(JSON.stringify(cur)));
  ok(rt && rt.seed === 999 && rt.pending.id === cur.pending.id && rt.crew.length === 9 &&
     JSON.stringify(rt.drift) === JSON.stringify(cur.drift), 'current save round-trips');
}
console.log('5. save migration: fails=' + fails);

// ---------- 6. skipper name escaping ----------
{
  const evil = '<img src=x onerror=alert(1)>';
  store['hmg01board'] = JSON.stringify([{ n: evil, s: 100, d: 20, m: 30, t: 'full', g: evil }]);
  const bh = g.boardHtml(10);
  ok(bh.indexOf('<img') === -1 && bh.indexOf('&lt;img') !== -1, 'local board escapes the skipper name and destination');
  delete store['hmg01board'];
  const s = state({ phase: 'end', name: evil });
  s.result = { title: 'T', text: 'x', crew: s.crew.map(c => ({ name: c.name, dead: false })),
               how: 'arrived', dest: 'Aldeigjuborg', marks: 1, silver: 1, morale: 5, wet: 0, days: 20, deaths: 0, tier: 'full' };
  s.scoreSaved = true; s.flags.test = true; g.S = s;
  const eh = g.viewEnd();
  ok(eh.indexOf(evil) === -1 && eh.indexOf('&lt;img') !== -1, 'ending card escapes the skipper name');
}
console.log('6. escaping: fails=' + fails);

// ---------- 7. score speed term: leg-1 clock, documented dead past it ----------
{
  const crew = state({}).crew.map(c => ({ name: c.name, dead: false }));
  ok(g.runScore({ crew, days: 20, marks: 0, silver: 0 }).speed === 300, 'leg-1 speed term pays before the convoys');
  ok(g.runScore({ crew, days: 32, marks: 0, silver: 0 }).speed === 0, 'speed term ends at FREEZE');
  ok(g.runScore({ crew, days: 110, marks: 0, silver: 0 }).speed === 0, 'speed term is dead on the far roads (documented in runScore)');
}
console.log('7. score: fails=' + fails);

console.log((fails === 0 ? 'ALL PASS' : 'FAILURES: ' + fails) + ' (' + checks + ' checks)');
process.exit(fails === 0 ? 0 : 1);
