// sweep9 — leg-1 policy sweep (resurrected 2026-12-27: was reading the absent
// canvases/holmgard-01-the-crossing/CANVAS.md; now loads the shipped files the
// same way tools/verify-roads.js does). Careful play must land whole; neglect
// and recklessness must cost blood but never break the settlement maths.
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..');
const code = ['game1.js', 'art-a.js', 'art-b.js', 'game2.js'].map(f => fs.readFileSync(path.join(ROOT, f), 'utf8')).join('\n;\n');
global.document = { getElementById: () => ({ set innerHTML(v){}, get innerHTML(){ return ''; }, value: '' }) };
global.localStorage = { setItem(){}, getItem(){ return null; }, removeItem(){} };
global.window = global; global.scrollTo = () => {};
global.fetch = () => Promise.reject(new Error('offline'));   // the far-shore board must never be touched by a harness
global.alert = () => {};
(0, eval)(code);
const HMG = global.HMG;
const policies = {
  careful: { storm:1, calm:1, fog:0, seals:0, chud:0, seam:0, squall:1, w1:0, w2:0 },
  neglect: { storm:0, calm:0, fog:1, seals:1, chud:1, seam:1, squall:0, w1:2, w2:1 },
  reckless: { storm:2, calm:0, fog:1, seals:1, chud:1, seam:1, squall:0, w1:2, w2:1 }
};
let fails = 0;
function ok(c, m) { if (!c) { fails++; console.log('FAIL', m); } }
function run(seed, pol, mktFn) {
  const s = HMG.newRun(seed); HMG.begin(s); let steps = 0;
  while (s.phase !== 'end' && steps++ < 200) {
    if (s.phase === 'day') {
      const ev = HMG.currentEvent(s);
      HMG.applyChoice(s, ((pol[ev.id] !== undefined ? pol[ev.id] : 0) % ev.options.length));
    } else if (s.phase === 'market') { mktFn(s); }
  }
  ok(s.phase === 'end' && s.result, 'seed ' + seed + ' reaches an end (phase=' + s.phase + ')');
  ok(s.crew.length === 9, 'nine crew');
  ok(s.result && s.result.marks >= 0, 'marks non-negative');
  return s;
}
const careMkt = s => { if (s.food < 60 && s.silver >= 2) HMG.marketAct(s, 'fish'); if (!s.flags.rested) HMG.marketAct(s, 'rest'); HMG.marketAct(s, 'castoff'); };
const rushMkt = s => HMG.marketAct(s, 'castoff');
const care = [777, 12345, 42, 999, 2026].map(sd => run(sd, policies.careful, careMkt));
care.forEach(s => ok(s.result.tier === 'full' && s.result.deaths === 0, 'careful full: ' + s.result.tier + ' d' + s.result.days));
const neg = run(777, policies.neglect, rushMkt);
ok(neg.result.deaths === 1 && neg.result.marks === 20, 'neglect: deaths=' + neg.result.deaths + ' marks=' + neg.result.marks);
let negMarks = 0, worst = 0, tiers = {};
for (let sd = 1; sd <= 60; sd++) {
  for (const p of [policies.neglect, policies.reckless]) {
    const st = run(sd, p, rushMkt);
    worst = Math.max(worst, st.result.deaths);
    if (st.result.marks < 0) negMarks++;
    tiers[st.result.tier] = (tiers[st.result.tier] || 0) + 1;
  }
}
ok(negMarks === 0, 'no negative settlements in the sweep');
ok(worst >= 1, 'neglect/recklessness actually costs lives somewhere in 120 runs (worst=' + worst + ')');
console.log('sweep: fails=' + fails, 'worstDeaths=' + worst, 'negMarks=' + negMarks, 'carefulDays=' + care.map(s => s.result.days).join(','), 'tiers=' + JSON.stringify(tiers));
console.log(fails === 0 ? 'SWEEP ALL PASS' : 'SWEEP FAILURES: ' + fails);
process.exit(fails === 0 ? 0 : 1);
