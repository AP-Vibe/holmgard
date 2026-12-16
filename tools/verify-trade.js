// round 65 verify: the trading season — drift (B), wax and beads (C), the ledger (F)
// Plus the standing sweep pins, which prove the run's own fate stream is untouched.
const fs = require('fs');
const code = ['game1.js', 'art-a.js', 'art-b.js', 'game2.js'].map(f => fs.readFileSync(f, 'utf8')).join('\n;\n');
const store = {};
global.localStorage = {
  setItem(k, v) { store[k] = String(v); },
  getItem(k) { return (k in store) ? store[k] : null; },
  removeItem(k) { delete store[k]; }
};
global.document = { getElementById: () => ({ set innerHTML(v){}, get innerHTML(){ return ''; } }) };
global.window = global; global.scrollTo = () => {};
(0, eval)(code);
const g = global, HMG = global.HMG;
let fails = 0;
function ok(c, m) { if (!c) { fails++; console.log('FAIL', m); } }

// ---------- A. standing sweep pins (the rng stream must be untouched) ----------
const policies = {
  careful: { storm: 1, calm: 1, fog: 0, seals: 0, chud: 0, seam: 0, squall: 1, w1: 0, w2: 0 },
  neglect: { storm: 0, calm: 0, fog: 1, seals: 1, chud: 1, seam: 1, squall: 0, w1: 2, w2: 1 },
  reckless: { storm: 2, calm: 0, fog: 1, seals: 1, chud: 1, seam: 1, squall: 0, w1: 2, w2: 1 }
};
function run(seed, pol, mktFn) {
  const s = HMG.newRun(seed); HMG.begin(s); let steps = 0;
  while (s.phase !== 'end' && steps++ < 200) {
    if (s.phase === 'day') {
      const ev = HMG.currentEvent(s);
      HMG.applyChoice(s, ((pol[ev.id] !== undefined ? pol[ev.id] : 0) % ev.options.length));
    } else if (s.phase === 'market') { mktFn(s); }
  }
  ok(s.crew.length === 9, 'nine crew');
  ok(s.result.marks >= 0, 'marks non-negative');
  return s;
}
const careMkt = s => { if (s.food < 60 && s.silver >= 2) HMG.marketAct(s, 'fish'); if (!s.flags.rested) HMG.marketAct(s, 'rest'); HMG.marketAct(s, 'castoff'); };
const rushMkt = s => HMG.marketAct(s, 'castoff');
const care = [777, 12345, 42, 999, 2026].map(sd => run(sd, policies.careful, careMkt));
care.forEach(s => ok(s.result.tier === 'full' && s.result.deaths === 0, 'careful full: ' + s.result.tier + ' d' + s.result.days));
const neg = run(777, policies.neglect, rushMkt);
ok(neg.result.deaths === 1 && neg.result.marks === 20, 'neglect: deaths=' + neg.result.deaths + ' marks=' + neg.result.marks);
let negMarks = 0, worst = 0;
for (let sd = 1; sd <= 60; sd++) {
  for (const p of [policies.neglect, policies.reckless]) {
    const st = run(sd, p, rushMkt);
    worst = Math.max(worst, st.result.deaths);
    if (st.result.marks < 0) negMarks++;
  }
}
ok(worst < 9 && negMarks === 0, 'sweep sanity: worstDeaths=' + worst + ' negMarks=' + negMarks);
console.log('A. sweep pins: fails=' + fails + ' worstDeaths=' + worst + ' carefulDays=' + care.map(s => s.result.days).join(','));

// ---------- B. drift: side-stream determinism, 2-3 hubs, +/-1 ----------
const POOL = ['aldeigjuborg', 'holmgard', 'gnezdovo', 'kiev', 'cherson', 'timerevo', 'bulgar', 'itil'];
const BASES = { aldeigjuborg: 2, holmgard: 3, gnezdovo: 2, kiev: 3, cherson: 3, timerevo: 2, bulgar: 4, itil: 2 };
let sawTwo = 0, sawThree = 0, distinct = new Set(), bySeed = {};
for (let sd = 1; sd <= 200; sd++) {
  const a = HMG.newRun(sd), b = HMG.newRun(sd);
  ok(JSON.stringify(a.drift) === JSON.stringify(b.drift), 'drift deterministic for seed ' + sd);
  const keys = Object.keys(a.drift);
  ok(keys.length === 2 || keys.length === 3, 'drift count 2-3 for seed ' + sd + ' got ' + keys.length);
  if (keys.length === 2) sawTwo++; else sawThree++;
  keys.forEach(h => {
    ok(POOL.indexOf(h) !== -1, 'drift hub in pool: ' + h);
    ok(a.drift[h].d === 1 || a.drift[h].d === -1, 'drift d is +/-1');
    ok(typeof a.drift[h].why === 'string' && a.drift[h].why.length > 3, 'drift has a reason');
    ok(HMG.driftPrice(a, h, BASES[h]) === BASES[h] + a.drift[h].d, 'driftPrice matches base+d for ' + h);
    ok(HMG.driftPrice(a, h, BASES[h]) >= 1, 'driftPrice floors at 1');
    const note = HMG.driftNote(a, h);
    ok(note === ' (' + (a.drift[h].d > 0 ? '+1' : '-1') + ' \u2014 ' + a.drift[h].why + ')', 'driftNote format for ' + h);
  });
  POOL.forEach(h => {
    if (!a.drift[h]) { ok(HMG.driftPrice(a, h, BASES[h]) === BASES[h] && HMG.driftNote(a, h) === '', 'undrifted hub stays at base: ' + h); }
  });
  distinct.add(JSON.stringify(a.drift));
  bySeed[sd] = a.drift;
}
ok(sawTwo > 20 && sawThree > 20, 'both 2-hub and 3-hub seasons occur (' + sawTwo + '/' + sawThree + ')');
ok(distinct.size > 50, 'drift varies across seeds (' + distinct.size + ' distinct maps)');
console.log('B. drift: fails=' + fails + ' twoHub=' + sawTwo + ' threeHub=' + sawThree + ' distinct=' + distinct.size);

// ---------- C. wax and beads: round trips, guards, no same-hub loops ----------
function hubState(seed, hub, extra) {
  const s = HMG.newRun(seed);
  s.phase = 'hub3'; s.leg = 4; s.hub = hub; s.flags.sc32 = s.flags.sc33 = s.flags.sc34 = true;
  Object.assign(s, extra || {});
  return s;
}
const sx = hubState(777, 'gnezdovo', { silver: 20, furs: 0 });
const hold0 = HMG.holdUsed(sx);
HMG.hub3Act(sx, 'gwax');
ok(sx.silver === 18 && sx.wax === 1 && HMG.holdUsed(sx) === hold0 + 1, 'gwax: 2 dirhams, 1 wax, 1 hold unit');
ok(sx.ledger.length === 1 && sx.ledger[0].d === -2 && /Gnezdovo/.test(sx.ledger[0].t), 'gwax ledgered');
const poor = hubState(777, 'gnezdovo', { silver: 1 });
HMG.hub3Act(poor, 'gwax');
ok(poor.wax === 0 && poor.silver === 1, 'gwax needs the purse (no buy on 1 dirham)');
const sk = hubState(777, 'kiev', { silver: 20, wax: 2, beads: 0 });
HMG.hub3Act(sk, 'ksellwax');
ok(sk.silver === 26 && sk.wax === 0 && sk.ledger[sk.ledger.length - 1].d === 6, 'ksellwax: 3 a block, ledgered +6');
HMG.hub3Act(sk, 'kbeads');
ok(sk.silver === 25 && sk.beads === 1, 'kbeads: 1 dirham, 1 string');
const sc2 = hubState(777, 'cherson', { silver: 10, wax: 2, beads: 3 });
HMG.hub3Act(sc2, 'csellwax');
HMG.hub3Act(sc2, 'csellbeads');
ok(sc2.silver === 10 + 8 + 6 && sc2.wax === 0 && sc2.beads === 0, 'cherson: wax 4 each, beads 2 each');
// no same-hub loops: every buy hub never buys back what it sells
const loopChecks = [
  ['gnezdovo', 'ksellwax'], ['gnezdovo', 'kbeads'], ['gnezdovo', 'csellwax'], ['gnezdovo', 'csellbeads'],
  ['kiev', 'gwax'], ['kiev', 'csellwax'], ['kiev', 'csellbeads'],
  ['cherson', 'gwax'], ['cherson', 'kbeads'], ['cherson', 'ksellwax']
];
loopChecks.forEach(([hub, act]) => {
  const s = hubState(777, hub, { silver: 50, wax: 2, beads: 2, furs: 2, captives: 1 });
  const before = JSON.stringify([s.silver, s.wax, s.beads, s.furs, s.captives, s.ledger.length]);
  HMG.hub3Act(s, act);
  ok(JSON.stringify([s.silver, s.wax, s.beads, s.furs, s.captives, s.ledger.length]) === before, 'no loop: ' + act + ' is inert at ' + hub);
});
console.log('C. wax/beads: fails=' + fails);

// ---------- D. drift reaches the transactions ----------
function findSeed(hub, d) { for (let sd = 1; sd <= 500; sd++) { const dr = HMG.newRun(sd).drift; if (dr[hub] && dr[hub].d === d) return sd; } return null; }
const kUp = findSeed('kiev', 1), kDn = findSeed('kiev', -1);
ok(kUp !== null && kDn !== null, 'found kiev drift-up and drift-down seeds');
const up = hubState(kUp, 'kiev', { silver: 10, furs: 3 });
HMG.hub3Act(up, 'ksellfur');
ok(up.silver === 10 + 3 * 4 && up.ledger[up.ledger.length - 1].d === 12, 'kiev drift-up: furs pay 4 each');
const dn = hubState(kDn, 'kiev', { silver: 10, furs: 3 });
HMG.hub3Act(dn, 'ksellfur');
ok(dn.silver === 10 + 3 * 2, 'kiev drift-down: furs pay 2 each');
const alUp = findSeed('aldeigjuborg', 1);
const sAl = HMG.newRun(alUp); sAl.phase = 'hub'; sAl.silver = 10;
HMG.hubAct(sAl, 'furs');
ok(sAl.silver === 7 && sAl.furs === 1, 'aldeigjuborg drift-up: a fur bale costs 3');
const blDn = findSeed('bulgar', -1);
const sBl = hubState(blDn, 'bulgar', { silver: 10, furs: 2 });
HMG.hub3Act(sBl, 'bsellfur');
ok(sBl.silver === 10 + 2 * 3, 'bulgar drift-down: furs pay 3 each (slow sale)');
const chUp = findSeed('cherson', 1);
const sCh = hubState(chUp, 'cherson', { silver: 10 });
HMG.hub3Act(sCh, 'buygreek');
ok(sCh.silver === 6 && sCh.greek === 1, 'cherson drift-up: Greek bale costs 4');
const tUp = findSeed('timerevo', 1);
const sT = hubState(tUp, 'timerevo', { silver: 10 });
HMG.hub3Act(sT, 'thoney');
ok(sT.silver === 7 && sT.food === 155, 'timerevo drift-up: honey costs 3');
console.log('D. drift in transactions: fails=' + fails);

// ---------- E. the buttons agree with the engine ----------
function uiState(seed, hub, extra) {
  const s = hubState(seed, hub, extra);
  g.S = s; g.keepScroll = false;
  return s;
}
function checkBtn(html, hub, base) {
  const p = HMG.driftPrice(g.S, hub, base);
  const want = p + ' dirhams each';
  ok(html.indexOf(want) !== -1, 'label shows drifted price ' + want + ' for ' + hub);
  if (g.S.drift[hub]) ok(html.indexOf(HMG.driftNote(g.S, hub)) !== -1, 'label carries the drift reason for ' + hub);
  else ok(html.indexOf('dirhams each \u00b7 to the purse') !== -1 || html.indexOf('dirhams \u00b7') !== -1, 'undrifted label is clean for ' + hub);
}
let sUI = uiState(kUp, 'kiev', { silver: 30, furs: 2, wax: 1 });
let html = g.viewHub3();
checkBtn(html, 'kiev', 3);
ok(html.indexOf('ksellwax') !== -1 && html.indexOf('kbeads') !== -1, 'kiev card has wax sell + beads buy buttons');
ok(/wax/.test(html), 'kiev card mentions wax');
sUI = uiState(findSeed('gnezdovo', 1) || 777, 'gnezdovo', { silver: 30, furs: 2 });
html = g.viewHub3();
checkBtn(html, 'gnezdovo', 2);
ok(html.indexOf('gwax') !== -1, 'gnezdovo card has the wax buy button');
sUI = uiState(findSeed('cherson', 1) || 777, 'cherson', { silver: 30, wax: 2, beads: 1 });
html = g.viewHub3();
checkBtn(html, 'cherson', 3);
ok(html.indexOf('csellwax') !== -1 && html.indexOf('csellbeads') !== -1, 'cherson card has wax + beads sell buttons');
ok(g.header().indexOf('wax <b>2</b>') !== -1, 'header shows wax when loaded');
sUI = uiState(findSeed('holmgard', 1) || 777, 'holmgard', { silver: 30, furs: 3 });
html = g.viewHub3();
checkBtn(html, 'holmgard', 3);
// east card
const eUp = findSeed('bulgar', 1) || 777;
sUI = HMG.newRun(eUp); sUI.phase = 'hub3'; sUI.leg = 4; sUI.road = 'east'; sUI.hub = 'bulgar'; sUI.silver = 30; sUI.furs = 2; g.S = sUI;
html = g.viewHub3();
ok(html.indexOf(HMG.driftPrice(sUI, 'bulgar', 4) + ' dirhams each') !== -1, 'east card bulgar label drifted');
sUI.hub = 'timerevo'; html = g.viewHub3();
ok(html.indexOf('\u2014 ' + HMG.driftPrice(sUI, 'timerevo', 2) + ' dirhams \u00b7 +15 rations') !== -1, 'east card honey label drifted');
sUI.hub = 'itil'; html = g.viewHub3();
ok(html.indexOf('\u2014 ' + HMG.driftPrice(sUI, 'itil', 2) + ' dirhams \u00b7 +30 rations') !== -1, 'east card itil label drifted');
// Aldeigjuborg leg-2 card
const aUp = findSeed('aldeigjuborg', 1) || 777;
sUI = HMG.newRun(aUp); sUI.phase = 'hub'; sUI.leg = 2; sUI.silver = 30; g.S = sUI;
html = g.viewHub();
ok(html.indexOf('\u2014 ' + HMG.driftPrice(sUI, 'aldeigjuborg', 2) + ' dirhams \u00b7 1 unit') !== -1, 'leg-2 furs buy label drifted');
console.log('E. UI agreement: fails=' + fails);

// ---------- F. the ledger rides the ending card ----------
const sEnd = hubState(777, 'holmgard', { silver: 10, furs: 4, captives: 1, wax: 1, beads: 2 });
HMG.hub3Act(sEnd, 'sellfur');   // a purse trade
const res = HMG.ending2(sEnd);  // the finale tally
ok(sEnd.ledger.some(e => e.m !== undefined && /wharf tally/.test(e.t)), 'ending2 ledgered as marks');
ok(sEnd.flags.soldFinal === true, 'soldFinal set at the finale');
const lh = HMG.ledgerHtml(sEnd);
ok(/venture\u2019s ledger/.test(lh), 'ledgerHtml renders the card');
ok(/fur bales? sold to a factor/.test(lh), 'ledgerHtml lists the purse trade');
ok(/Never sold at the end/.test(lh), 'ledgerHtml lists what never sold');
ok(/block of wax/.test(lh) && /strings of beads/.test(lh), 'unsold wax and beads show as open positions');
ok(!/fur bale/.test(lh.match(/Never sold at the end<\/span><span>([^<]*)/)[1]), 'furs counted out at the finale are not listed unsold');
// lifetime line: stored + net before the board save, stored only after
delete store['hmg01life'];
const sLife = hubState(777, 'holmgard', { silver: 10, furs: 1 });
HMG.hub3Act(sLife, 'sellfur');   // +3 (or drifted price) purse silver
let net = 0; sLife.ledger.forEach(e => { if (e.d) net += e.d; });
let l1 = HMG.ledgerHtml(sLife);
ok(l1.indexOf('+' + net + ' dirhams of trade') !== -1, 'lifetime line shows stored+net before the save');
store['hmg01life'] = String(net); sLife.scoreSaved = true;
let l2 = HMG.ledgerHtml(sLife);
ok(l2.indexOf('+' + net + ' dirhams of trade') !== -1, 'lifetime line shows stored only after the save');
// empty ledger still shows the card (every ending card carries it)
const sEmpty = HMG.newRun(777);
ok(/Across your crossings/.test(HMG.ledgerHtml(sEmpty)), 'empty ledger still renders the lifetime line');
// viewEnd carries the ledger
const sV = hubState(777, 'holmgard', { silver: 10, furs: 2 });
HMG.hub3Act(sV, 'sellfur');
sV.result = HMG.ending2(sV); sV.phase = 'end'; sV.name = 'Test'; sV.flags.test = true; g.S = sV;
const endHtml = g.viewEnd();
ok(/venture\u2019s ledger/.test(endHtml), 'the ending card carries the ledger');
ok(/Score:/.test(endHtml), 'the ending card still scores');
console.log('F. ledger: fails=' + fails);

console.log(fails === 0 ? 'ALL PASS' : 'FAILURES: ' + fails);
process.exit(fails === 0 ? 0 : 1);
