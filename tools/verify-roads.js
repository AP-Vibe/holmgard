// round-66 road smoke: every road (south, east, truso, san) still plays end-to-end with the round-66 engine
const fs = require('fs');
const code = ['game1.js', 'art-a.js', 'art-b.js', 'game2.js'].map(f => fs.readFileSync(f, 'utf8')).join('\n;\n');
const store = {};
global.localStorage = { setItem(k, v) { store[k] = String(v); }, getItem(k) { return (k in store) ? store[k] : null; }, removeItem(k) { delete store[k]; } };
global.document = { getElementById: () => ({ set innerHTML(v){}, get innerHTML(){ return ''; } }) };
global.window = global; global.scrollTo = () => {};
(0, eval)(code);
const g = global, HMG = global.HMG;
let fails = 0;
function ok(c, m) { if (!c) { fails++; console.log('FAIL', m); } }

// drive whatever run state to its end with a simple, survivable policy
function drive(s, maxSteps) {
  let steps = 0;
  while (s.phase !== 'end' && steps++ < (maxSteps || 600)) {
    if (s.phase === 'day') {
      const ev = HMG.currentEvent(s);
      // first (careful-leaning) option, unless it is a paid option the purse
      // cannot cover — since the fix round those are refused, so fall back
      // to the first payable option instead of spinning on the card.
      let pick = 0;
      if (ev && ev.affordable && !ev.affordable[0] && !ev.desperate) {
        const alt = ev.affordable.findIndex(a => a);
        if (alt >= 0) pick = alt;
      }
      HMG.applyChoice(s, pick);
    } else if (s.phase === 'market') {
      if (s.food < 60 && s.silver >= 2) HMG.marketAct(s, 'fish');
      HMG.marketAct(s, 'castoff');
    } else if (s.phase === 'hub') {
      HMG.hubAct(s, 'rest');
      HMG.hubAct(s, 'castoff2');
    } else if (s.phase === 'hub3') {
      if (!s.flags.rested) HMG.hub3Act(s, 'rest');
      if (s.food < 40 && s.silver >= 2 && (s.hub === 'holmgard' || s.hub === 'gnezdovo' || s.hub === 'kiev')) HMG.hub3Act(s, s.hub === 'holmgard' ? 'fish' : s.hub === 'gnezdovo' ? 'buybread' : 'kbread');
      if (s.hub === 'bulgar') HMG.hub3Act(s, 'bbread');
      if (s.road === 'east' && (s.hub === 'timerevo' || s.hub === 'bulgar' || s.hub === 'itil')) { HMG.hub3Act(s, 'rushEfreight'); HMG.hub3Act(s, 'castoffE'); }
      else if (s.road === 'east') HMG.hub3Act(s, 'castoffE');
      else if (s.road === 'truso') HMG.hub3Act(s, 'castoffT');
      else if (s.road === 'san') HMG.hub3Act(s, 'castoffS');
      else if (s.road !== 'east') HMG.hub3Act(s, 'castoff3');
      else HMG.hub3Act(s, 'castoff3');
    }
  }
  return s;
}

// south road from each jump
for (const j of [1, 2, 3, 4]) {
  delete store['hmg01save'];
  g.jumpTest(j);
  const s = drive(g.S);
  ok(s.phase === 'end' && s.result, 'south jump ' + j + ' reaches an end (phase=' + s.phase + ')');
  console.log('south jump', j, s.result ? ('dest=' + s.result.dest + ' tier=' + s.result.tier + ' days=' + s.result.days + ' deaths=' + s.result.deaths) : 'NO RESULT');
}
// east road
for (const j of ['e1', 'e2', 'e3', 'e4']) {
  delete store['hmg01save'];
  g.jumpTest(j);
  const s = drive(g.S);
  ok(s.phase === 'end' && s.result, 'east jump ' + j + ' reaches an end');
  console.log('east jump', j, s.result ? ('dest=' + s.result.dest + ' tier=' + s.result.tier + ' days=' + s.result.days) : 'NO RESULT');
}
// truso road
for (const j of ['t1', 't2', 't3', 't4', 't5']) {
  delete store['hmg01save'];
  g.jumpTest(j);
  const s = drive(g.S);
  ok(s.phase === 'end' && s.result, 'truso jump ' + j + ' reaches an end');
  console.log('truso jump', j, s.result ? ('dest=' + s.result.dest + ' tier=' + s.result.tier + ' days=' + s.result.days) : 'NO RESULT');
}
// san road
for (const j of ['s1', 's2', 's3', 's4', 's5']) {
  delete store['hmg01save'];
  g.jumpTest(j);
  const s = drive(g.S);
  ok(s.phase === 'end' && s.result, 'san jump ' + j + ' reaches an end');
  console.log('san jump', j, s.result ? ('dest=' + s.result.dest + ' tier=' + s.result.tier + ' days=' + s.result.days) : 'NO RESULT');
}
// determinism: same seed + same jump = identical outcome (the side streams never touch the fate stream)
const realNow = Date.now;
Date.now = () => 123456789;   // jumpTest calls newGame() unseeded \u2014 pin the clock so every jump draws the same saga
function jumpRun(j) {
  delete store['hmg01save'];
  g.jumpTest(j);
  const s = drive(g.S);
  return JSON.stringify([s.result.dest, s.result.tier, s.result.days, s.result.deaths, s.crew.map(c => c.dead), s.silver, JSON.stringify(s.roads)]);
}
for (const j of [1, 'e2', 't3', 's2']) ok(jumpRun(j) === jumpRun(j), 'jump ' + j + ' deterministic');
Date.now = realNow;
// credit smoke on a south run: the credit bale loads at Holmgard; a run that dies owes it openly (Run 26: never silently cancelled)
delete store['hmg01save'];
g.jumpTest(1);
{
  const s = g.S;
  HMG.hub3Act(s, 'creditfur');
  HMG.hub3Act(s, 'creditfur');
  ok(s.debt === 2 && s.furs === 1, 'credit loads one bale, one bale only (debt=' + s.debt + ' furs=' + s.furs + ')');
  drive(s, 600);
  ok(s.phase === 'end', 'run ends');
  if (s.debt > 0) {
    ok(/Owed at the end, unpaid/.test(HMG.ledgerHtml(s)), 'a failed run shows the debt unpaid, never cancelled');
    console.log('credit south run:', s.result.dest, 'tier=' + s.result.tier, 'debt unpaid and shown');
  } else {
    ok((s.ledger || []).some(e => /factor\u2019s credit repaid/.test(e.t)), 'a settled run repays the credit, ledgered');
    console.log('credit south run:', s.result.dest, 'tier=' + s.result.tier, 'debt repaid');
  }
}
// rush smoke: Sveinn's bale rides from Gnezdovo
delete store['hmg01save'];
g.jumpTest(2);
{
  const s = g.S;
  HMG.hub3Act(s, 'rush3freight');
  ok(s.freight === 1 && s.flags.rush3 === 1, 'Sveinn\u2019s rush bale loads at Gnezdovo');
  drive(s, 600);
  ok(s.phase === 'end', 'run ends');
  if (s.flags.paid3 !== undefined) ok(s.flags.paid3 >= 1, 'the rush bale paid out at Kiev (paid3=' + s.flags.paid3 + ')');
  console.log('rush south run:', s.result.dest, 'tier=' + s.result.tier, 'paid3=' + s.flags.paid3);
}
console.log(fails === 0 ? 'ROADS ALL PASS' : 'ROADS FAILURES: ' + fails);
process.exit(fails === 0 ? 0 : 1);
