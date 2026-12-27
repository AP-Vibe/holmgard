// verify-score — scoring and the skippers' board (resurrected 2026-12-27 from
// the absent canvas file; now loads the shipped game1/art/game2). The original
// only logged; these are assertions now. Two behaviour changes since the canvas
// era are pinned as they stand: the end screen scores itself (no form, no
// explicit boardSave needed), and since round 63 the local board is hidden
// from the title — only the leg's own board rides, at the leg's end.
// The market policy buys fish: the canvas-era rest-only policy now starves
// the whole crew on seed 777 (food runs out ~day 17, wounds-first does the
// rest), which is the death curve working, not a scoring bug.
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..');
const code = ['game1.js', 'art-a.js', 'art-b.js', 'game2.js'].map(f => fs.readFileSync(path.join(ROOT, f), 'utf8')).join('\n;\n');
const store = {};
global.document = { getElementById: () => ({ set innerHTML(v){}, get innerHTML(){ return ''; }, value: '' }) };
global.localStorage = { setItem(k, v){ store[k] = String(v); }, getItem(k){ return (k in store) ? store[k] : null; }, removeItem(k){ delete store[k]; } };
global.window = global; global.scrollTo = () => {};
global.fetch = () => Promise.reject(new Error('offline'));   // sbPush/sbRank must swallow this
global.alert = () => {};
(0, eval)(code);
const g = global;
let pass = 0, fail = 0;
function chk(name, ok) { if (ok) { pass++; console.log('PASS', name); } else { fail++; console.log('FAIL', name); } }

// drive a careful run to the end (render() runs after every choice => viewEnd exercised)
g.newGame(777); g.board();
const pol = { storm:1, calm:1, fog:0, seals:0, chud:0, seam:0, squall:1, w1:0, w2:0 };
let steps = 0;
while (g.S.phase !== 'end' && steps++ < 200) {
  if (g.S.phase === 'day') { const ev = g.HMG.currentEvent(g.S); g.choose((pol[ev.id] !== undefined ? pol[ev.id] : 0) % ev.options.length); }
  else if (g.S.phase === 'market') { if (g.S.food < 60 && g.S.silver >= 2) g.mkt('fish'); if (!g.S.flags.rested) g.mkt('rest'); g.mkt('castoff'); }
  else break;
}
const r = g.S.result, sc = g.runScore(r);
chk('careful 777 ends whole at Aldeigjuborg', g.S.phase === 'end' && r.tier === 'full' && r.dest === 'Aldeigjuborg');
// formula: dirhams x100 + living crew x50 + days ahead of the convoys (FREEZE=32) x25 + silver x20
const alive = r.crew.filter(c => !c.dead).length;
const expect = r.marks * 100 + alive * 50 + Math.max(0, (g.HMG.FREEZE - r.days) * 25) + r.silver * 20;
chk('score formula: ' + sc.total + ' = ' + r.marks + 'x100 + ' + alive + 'x50 + speed ' + sc.speed + ' + ' + r.silver + 'x20',
  sc.total === expect && sc.alive === alive && sc.speed === Math.max(0, (g.HMG.FREEZE - r.days) * 25));
// the end screen already scored the run itself, tagged by destination
chk('end screen auto-saves to the board (scoreSaved, one Aldeigjuborg row at the run score)',
  g.S.scoreSaved === true && g.boardGet().length === 1 && g.boardGet()[0].g === 'Aldeigjuborg' && g.boardGet()[0].s === sc.total);
chk('boardHtml renders heading + entry rows', (g.boardHtml(10).match(/class="row/g) || []).length === 2);
// an explicit save under a name still works and sorts to the top on a tie-break by insertion order
g.boardSave('Andrzej');
chk('boardSave(name) adds a named row', g.boardGet().some(e => e.n === 'Andrzej' && e.s === sc.total));
// round 63: the board no longer rides on the title screen
g.toTitle();
chk('title renders without the local board (round 63: leg board only, at leg end)',
  g.viewTitle().indexOf('all crossings') < 0 && g.viewTitle().indexOf('How to play') >= 0);

console.log(fail === 0 ? 'SCORE ALL PASS' : 'SCORE FAILURES: ' + fail);
process.exit(fail === 0 ? 0 : 1);
