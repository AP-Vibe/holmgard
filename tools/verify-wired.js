// verify-wired — engine/UI wiring smoke (resurrected 2026-12-27 from the absent
// canvas file; now loads the shipped game1/art/game2). The original only
// logged its findings; the same drives are assertions now, with an exit code:
// a careful and a neglectful leg-1 run through the real UI globals (choose/mkt,
// so render() and the end screen run too), and every leg-1 scene id resolving
// to an image rather than the SVG fallback.
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..');
const code = ['game1.js', 'art-a.js', 'art-b.js', 'game2.js'].map(f => fs.readFileSync(path.join(ROOT, f), 'utf8')).join('\n;\n');
global.document = { getElementById: () => ({ set innerHTML(v){}, get innerHTML(){ return ''; }, value: '' }) };
global.localStorage = { setItem(){}, getItem(){ return null; }, removeItem(){} };
global.window = global; global.scrollTo = () => {};
global.fetch = () => Promise.reject(new Error('offline'));
global.alert = () => {};
(0, eval)(code);
const g = global;
let pass = 0, fail = 0;
function chk(name, ok) { if (ok) { pass++; console.log('PASS', name); } else { fail++; console.log('FAIL', name); } }

function drive(pol, mktFn) {
  let steps = 0;
  while (g.S.phase !== 'end' && steps++ < 200) {
    if (g.S.phase === 'day') {
      const ev = g.HMG.currentEvent(g.S);
      g.choose((pol[ev.id] !== undefined ? pol[ev.id] : 0) % ev.options.length);
    } else if (g.S.phase === 'market') { mktFn(); }
    else break;
  }
  return g.S;
}

g.newGame(777); g.board();
const care = drive({ storm:1, calm:1, fog:0, seals:0, chud:0, seam:0, squall:1, w1:0, w2:0 },
  () => { if (g.S.food < 60 && g.S.silver >= 2) g.mkt('fish'); if (!g.S.flags.rested) g.mkt('rest'); g.mkt('castoff'); });
chk('careful 777 lands whole (tier full, 38 dirhams, day 20)',
  care.phase === 'end' && care.result.tier === 'full' && care.result.marks === 38 && care.result.days === 20);

g.newGame(777); g.board();
const neg = drive({ storm:0, calm:0, fog:1, seals:1, chud:1, seam:1, squall:0, w1:2, w2:1 },
  () => g.mkt('castoff'));
chk('neglect 777 loses one man and settles at scales (20 dirhams)',
  neg.phase === 'end' && neg.result.tier === 'scales' && neg.result.marks === 20 && neg.result.deaths === 1);

// art sanity: every leg-1 event id maps to an image, not the SVG fallback
const ids = ['fair','calm','fog','seals','chud','seam','rain','aurora','storm','squall','w1','w2'];
const missing = ids.filter(id => g.sceneSVG(id).indexOf('<img') !== 0);
chk('every leg-1 scene id renders an image (missing: ' + (missing.join(',') || 'NONE') + ')', missing.length === 0);
chk('village scenes render images (full/ice/market)',
  ['full', 'ice', 'market'].every(k => g.villageSVG(k).indexOf('<img') === 0));

console.log(fail === 0 ? 'WIRED ALL PASS' : 'WIRED FAILURES: ' + fail);
process.exit(fail === 0 ? 0 : 1);
