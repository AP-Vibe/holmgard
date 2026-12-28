// round 65/66 verify: the trading season — drift (B), wax and beads (C), the ledger (F); round 66 adds vignettes/rush/credit/saga (G)
// round 68: the ending2 freight pins re-recorded to purse payouts (his call — the Holmgard consignment pays like the other hubs)
// The sweep pins prove the run's fate stream behaves: round 66's vignette decks change which events a seed draws (by design),
// so the pins were re-recorded; the 120-seed careful sweep proves no seed strands the run.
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
ok(JSON.stringify(care.map(s => s.result.days)) === JSON.stringify([20, 23, 24, 20, 22]), 'careful day pins (re-recorded round 66): ' + care.map(s => s.result.days).join(','));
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
// round 66: the seeded sweep — no seed strands the run; the fixed careful policy still reaches an ending everywhere
let notEnded = 0, wd2 = 0, maxD = 0, minD = 99, tiers = {};
for (let sd = 1; sd <= 120; sd++) {
  const st = run(sd, policies.careful, careMkt);
  if (st.phase !== 'end') { notEnded++; continue; }
  wd2 = Math.max(wd2, st.result.deaths);
  maxD = Math.max(maxD, st.result.days); minD = Math.min(minD, st.result.days);
  tiers[st.result.tier] = (tiers[st.result.tier] || 0) + 1;
  if (st.result.marks < 0) negMarks++;
}
ok(notEnded === 0 && negMarks === 0 && wd2 <= 9 && minD >= 10 && maxD <= 60, 'seeded careful sweep: notEnded=' + notEnded + ' worstDeaths=' + wd2 + ' days=' + minD + '-' + maxD);
console.log('A. sweep pins: fails=' + fails + ' worstDeaths=' + worst + ' carefulDays=' + care.map(s => s.result.days).join(',') + ' tiers=' + JSON.stringify(tiers));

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
ok(html.indexOf('price">' + HMG.driftPrice(sUI, 'timerevo', 2) + ' dirhams</span>') !== -1 && html.indexOf('\u2014 +15 rations') !== -1, 'east card honey label drifted');   // Round 2: price lives in the price column now
sUI.hub = 'itil'; html = g.viewHub3();
ok(html.indexOf('price">' + HMG.driftPrice(sUI, 'itil', 2) + ' dirhams</span>') !== -1 && html.indexOf('\u2014 +30 rations') !== -1, 'east card itil label drifted');   // Round 2: price column
// Aldeigjuborg leg-2 card
const aUp = findSeed('aldeigjuborg', 1) || 777;
sUI = HMG.newRun(aUp); sUI.phase = 'hub'; sUI.leg = 2; sUI.silver = 30; g.S = sUI;
html = g.viewHub();
ok(html.indexOf('price">' + HMG.driftPrice(sUI, 'aldeigjuborg', 2) + ' dirhams</span>') !== -1 && html.indexOf('\u2014 1 unit') !== -1, 'leg-2 furs buy label drifted');   // Round 2: price column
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

// ---------- G. round 66: vignettes (E), rush freight + credit (D), the saga number (T11) ----------
// G1. deckDraw: determinism, structure, 2 valid picks per family
const FAMS = Object.keys(HMG.VGPOOL);
ok(FAMS.length === 18, '18 deck families');
let vgDistinct = new Set(), vgOk = true, vgDet = true;
for (let sd = 1; sd <= 50; sd++) {
  const a = HMG.roadsDraw(sd), b = HMG.newRun(sd).roads;
  if (JSON.stringify(a) !== JSON.stringify(b)) vgDet = false;
  FAMS.forEach(f => {
    if (!Array.isArray(a[f]) || a[f].length !== 2 || !a[f].every(id => HMG.VGPOOL[f].indexOf(id) !== -1)) vgOk = false;
  });
  vgDistinct.add(JSON.stringify(a));
}
ok(vgDet, 'deckDraw deterministic and equals newRun.roads');
ok(vgOk, 'every family draws exactly 2 valid candidates');
ok(vgDistinct.size > 40, 'roads vary across seeds (' + vgDistinct.size + ' distinct)');
// G2. vignettes fire at most once a saga in real runs
let vgRepeat = 0, vgCount = 0;
for (let sd = 1; sd <= 40; sd++) {
  const s = HMG.newRun(sd); HMG.begin(s); let steps = 0; const seen = {};
  while (s.phase !== 'end' && steps++ < 300) {
    if (s.phase === 'day') {
      const ev = HMG.currentEvent(s);
      if (['spell', 'convoy', 'scales', 'boatwright', 'paperwork', 'sickcamp', 'grainhold', 'recruiter'].indexOf(ev.id) !== -1) seen[ev.id] = (seen[ev.id] || 0) + 1;
      HMG.applyChoice(s, 0);
    } else if (s.phase === 'market') { HMG.marketAct(s, 'castoff'); }
  }
  Object.keys(seen).forEach(k => { vgCount += 1; if (seen[k] > 1) vgRepeat++; });
}
ok(vgRepeat === 0 && vgCount > 10, 'vignettes told at most once a saga (seen=' + vgCount + ' repeats=' + vgRepeat + ')');
// G3. rush freight: leg-2 loading, hold cap, and the three windows
const sR2 = HMG.newRun(777); sR2.phase = 'hub';
HMG.hubAct(sR2, 'rushfreight');
ok(sR2.freight === 1 && sR2.flags.rush2 === 1, 'leg-2 rushfreight loads with the rush2 flag');
const sR2b = HMG.newRun(777); sR2b.phase = 'hub';
for (let i = 0; i < 13; i++) HMG.hubAct(sR2b, 'rushfreight');
ok(sR2b.freight <= HMG.HOLD, 'rush bales respect the hold cap');
const mk2 = (day, fr, r2) => { const s = HMG.newRun(777); s.day = day; s.freight = fr; s.flags.rush2 = r2; s.silver = 10; return s; };   // round 68: purse pinned so the payouts are exact
const r2w = mk2(30, 3, 2), e2w = HMG.ending2(r2w);
ok(r2w.silver === 20 && e2w.marks === 0 && e2w.silver === 20 && r2w.flags.paid2 === 10, 'ending2 in-window rush pays 4 a bale to the purse (silver=' + r2w.silver + ' marks=' + e2w.marks + ')');
const r2l = mk2(45, 3, 2), e2l = HMG.ending2(r2l);
ok(r2l.silver === 14 && e2l.marks === 0, 'ending2 late rush pays 1 to the purse');
const r2s = mk2(30, 2, 0), e2s = HMG.ending2(r2s);
ok(r2s.silver === 14 && e2s.marks === 0, 'ending2 standard freight pays 2 a bale to the purse');
ok(r2w.ledger.some(e => e.d === 10 && /freight settled/.test(e.t)) && !r2w.ledger.some(e => e.m === 10), 'ending2 freight rides the ledger as purse dirhams, never scored marks');
const mk3 = (day, fr, r3) => { const s = HMG.newRun(777); s.leg = 3; s.sub = 2; s.hub = 'kiev'; s.day = day; s.freight = fr; s.flags.rush3 = r3; s.silver = 10; return s; };
const a3w = mk3(85, 2, 1); HMG.arrive3(a3w);
ok(a3w.silver === 16 && a3w.flags.paid3 === 6 && a3w.flags.rush3 === 0 && !a3w.flags.lateFleet, 'Kiev rush in-window pays 4');
const a3l = mk3(95, 2, 1); HMG.arrive3(a3l);
ok(a3l.silver === 13 && a3l.flags.paid3 === 3 && a3l.flags.lateFleet, 'Kiev rush after the fleet pays 1, lateFleet set');
const mkE = (day, fr, rE, eF) => { const s = HMG.newRun(777); s.road = 'east'; s.leg = 4; s.sub = 2; s.hub = 'timerevo'; s.day = day; s.freight = fr; s.flags.rushE = rE; s.flags.eFreight = eF; s.silver = 10; return s; };
const aEw = mkE(100, 2, 1, 1); HMG.arriveEast(aEw);
ok(aEw.silver === 16 && aEw.flags.paidE === 6, 'Bulgar rush in-window pays 4');
const aEl = mkE(120, 2, 1, 1); HMG.arriveEast(aEl);
ok(aEl.silver === 13 && aEl.flags.paidE === 3, 'Bulgar rush late pays 1');
// G4. the factor's credit: load, cap, no sell-back, settlement, unpaid row
const sCr = hubState(777, 'holmgard', { silver: 0 });
HMG.hub3Act(sCr, 'creditfur');
ok(sCr.furs === 1 && sCr.debt === 2 && sCr.flags.hmgFur === 1 && sCr.silver === 0, 'creditfur: one bale, 2 dirhams owed, no coin down');
HMG.hub3Act(sCr, 'creditfur');
ok(sCr.furs === 1 && sCr.debt === 2, 'the credit is one bale a venture');
const sCr2 = hubState(777, 'holmgard', { silver: 10, furs: 1, debt: 2, wax: 0, beads: 0, captives: 0, greek: 0, amber: 0 });
sCr2.flags.hmgFur = 1;
HMG.hub3Act(sCr2, 'sellfur');
ok(sCr2.furs === 1, 'the credit bale is never sold back at its own hub');
const sDe = hubState(777, 'holmgard', { silver: 5, debt: 2 });
HMG.settleDebt(sDe);
ok(sDe.silver === 3 && sDe.debt === 0 && sDe.ledger[sDe.ledger.length - 1].d === -2, 'settleDebt pays from the purse, ledgered');
const sDp = hubState(777, 'holmgard', { silver: 1, debt: 2 });
HMG.settleDebt(sDp);
ok(sDp.silver === 0 && sDp.debt === 1, 'a short purse pays what it can');
const s2d = hubState(777, 'holmgard', { silver: 3, debt: 2, furs: 2, freight: 2 });
HMG.ending2(s2d);   // round 68: the credit settles at the Holmgard arrival, from the freight the wharf just paid
ok(s2d.silver === 5 && s2d.debt === 0, 'ending2 settles the factor\u2019s credit from the paid freight (silver=' + s2d.silver + ')');
ok(/Owed at the end, unpaid/.test(HMG.ledgerHtml(sDp)), 'the unpaid debt rides the ledger');
const s3c = hubState(777, 'holmgard', { silver: 5, debt: 2, furs: 2 });
s3c.leg = 3; s3c.sub = 4; s3c.day = 100;
const r3c = HMG.ending3(s3c);
ok(s3c.silver === 3 && r3c.silver === 3 && s3c.debt === 0, 'ending3 settles the debt before the tally');
const sEc = hubState(777, 'holmgard', { silver: 4, debt: 2, furs: 2 });
sEc.road = 'east'; sEc.day = 130;
const rEc = HMG.endingE(sEc, 'Baghdad');
ok(sEc.silver === 2 && rEc.silver === 2, 'endingE settles the debt');
// G5. the saga number (T11)
ok(g.SAGATAG === 66, 'SAGATAG is 66');
ok(JSON.stringify(g.parseSaga('12345.66')) === JSON.stringify({ sd: 12345, tag: 66 }), 'parseSaga reads a tagged number');
ok(JSON.stringify(g.parseSaga('12345')) === JSON.stringify({ sd: 12345, tag: 0 }), 'parseSaga reads an older bare seed as tag 0');
ok(g.parseSaga('abc') === null && g.parseSaga('') === null && g.parseSaga(null) === null, 'parseSaga refuses junk');
delete store['hmg01save']; delete store['hmg01done'];
g.newGame(4242);
ok(store['hmg01seed'] === '4242.66', 'newGame tags the seed with the build (KEYS=' + store['hmg01seed'] + ')');
ok(g.S.seed === 4242, 'the run carries its seed');
delete store['hmg01done'];
const sEnd2 = HMG.newRun(777); sEnd2.phase = 'end';
sEnd2.result = { title: 'x', text: 'y', crew: [], how: 'arrived', dest: 'Holmgard', marks: 1, silver: 1, morale: 5, wet: 0, days: 20, deaths: 0 };
g.S = sEnd2; g.render();
ok(store['hmg01done'] === '1' && sEnd2.flags.journeyDone === true, 'a completed journey unlocks the saga-of-old box');
const sEndT = HMG.newRun(777); sEndT.phase = 'end'; sEndT.flags.test = true; sEndT.result = sEnd2.result;
delete store['hmg01done']; g.S = sEndT; g.render();
ok(store['hmg01done'] === undefined, 'test jumps do not unlock the box');
store['hmg01seed'] = '4242.66'; delete store['hmg01done'];
g.inTitle = true; g.keepScroll = false;
let th = g.viewTitle();
ok(th.indexOf('Retry the same fate \u2014 Saga \u2116 4242') !== -1, 'title retry carries the saga number');
ok(th.indexOf('sagain') === -1, 'no paste box before a completed journey');
store['hmg01done'] = '1';
th = g.viewTitle();
ok(th.indexOf('sagain') !== -1 && th.indexOf('Hear the saga of old') !== -1, 'paste box appears after one journey');
store['hmg01seed'] = '4242';
th = g.viewTitle();
ok(th.indexOf('Retry the same fate') === -1 && th.indexOf('older telling') !== -1, 'an older telling is shown muted, never re-read');
const sIn2 = HMG.newRun(555); sIn2.phase = 'intro'; g.S = sIn2;
ok(g.viewIntro().indexOf('\u2116 555') !== -1, 'the intro names the saga');
const sVe = hubState(777, 'holmgard', { silver: 10, furs: 2 });
HMG.hub3Act(sVe, 'sellfur');
sVe.result = HMG.ending2(sVe); sVe.phase = 'end'; sVe.name = 'Test'; sVe.flags.test = true; sVe.scoreSaved = true; g.S = sVe;
const vh = g.viewEnd();
ok(vh.indexOf('The saga') !== -1 && vh.indexOf('\u2116 777') !== -1, 'the ending card carries the saga row');
ok(vh.indexOf('Retry this fate \u2014 Saga') !== -1, 'the ending retry names the saga');
// G6. the buttons exist with their windows in plain words
let sUi = HMG.newRun(777); sUi.phase = 'hub'; sUi.leg = 2; sUi.silver = 30; g.S = sUi; g.keepScroll = false;
let uh = g.viewHub();
ok(uh.indexOf('rushfreight') !== -1 && uh.indexOf('Grim') !== -1 && uh.indexOf(String(HMG.dateStr(HMG.RUSH2))) !== -1, 'leg-2 card: Grim rush button with the window date');
sUi = hubState(777, 'gnezdovo', { silver: 30 }); g.S = sUi;
uh = g.viewHub3();
ok(uh.indexOf('rush3freight') !== -1 && uh.indexOf('Sveinn') !== -1 && uh.indexOf(String(HMG.dateStr(HMG.FLEET))) !== -1, 'Gnezdovo card: Sveinn rush button with the fleet date');
sUi = hubState(777, 'holmgard', { silver: 30 }); g.S = sUi;
uh = g.viewHub3();
ok(uh.indexOf('creditfur') !== -1 && uh.indexOf('credit bale') !== -1, 'Holmgard card: the factor\u2019s credit button');
sUi = hubState(777, 'timerevo', { silver: 30 }); sUi.road = 'east'; sUi.leg = 4; g.S = sUi;
uh = g.viewHub3();
ok(uh.indexOf('rushEfreight') !== -1 && uh.indexOf('Yaqub') !== -1 && uh.indexOf(String(HMG.dateStr(HMG.RUSHE))) !== -1, 'Timerevo card: Yaqub rush button with the season date');
console.log('G. round 66 (vignettes, rush, credit, saga): fails=' + fails);

console.log(fails === 0 ? 'ALL PASS' : 'FAILURES: ' + fails);
process.exit(fails === 0 ? 0 : 1);
