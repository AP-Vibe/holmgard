// round-69 map checks: the travel map is a render-only view over state — all four roads, the ship hops, set-piece iris set, hub toggle, ending route
const fs = require('fs');
const code = ['game1.js', 'art-a.js', 'art-b.js', 'game2.js'].map(f => fs.readFileSync(f, 'utf8')).join('\n;\n');
const store = {};
global.localStorage = { setItem(k, v) { store[k] = String(v); }, getItem(k) { return (k in store) ? store[k] : null; }, removeItem(k) { delete store[k]; } };
global.document = { getElementById: () => ({ set innerHTML(v) {}, get innerHTML() { return ''; } }) };
global.window = global; global.scrollTo = () => {};
global.fetch = () => Promise.resolve({ ok: true, json: () => Promise.resolve({}) });
(0, eval)(code);
const g = global, HMG = g.HMG;
let fails = 0;
function ok(c, m) { if (!c) { fails++; console.log('FAIL', m); } }

// 1. mapState: chain + edge index + fraction per road
const chains = {
  south: ['birka', 'aldeigjuborg', 'holmgard', 'gnezdovo', 'kiev', 'cherson', 'miklagard'],
  east: ['aldeigjuborg', 'timerevo', 'bulgar', 'itil', 'baghdad'],
  truso: ['birka', 'jomsborg', 'truso', 'krakow', 'praha'],
  san: ['krakow', 'przemysl', 'stryi', 'echimauti', 'deltadni', 'miklagard']
};
ok(JSON.stringify(g.mapState({ phase: 'day', leg: 1, progress: 30 }).chain) === JSON.stringify(chains.south), 'south chain');
ok(g.mapState({ phase: 'day', leg: 1, progress: 30 }).idx === 0, 'south leg1 rides edge 0');
ok(g.mapState({ phase: 'day', leg: 2, progress: 80 }).idx === 1, 'south leg2 rides edge 1');
ok(g.mapState({ phase: 'day', leg: 3, sub: 2, progress: 40 }).idx === 3, 'south leg3 sub2 rides edge 3 (Smaleskja to Kiev)');
ok(g.mapState({ phase: 'day', leg: 3, sub: 4, progress: 100 }).idx === 5, 'south leg3 sub4 rides the last edge');
ok(g.mapState({ road: 'east', phase: 'day', leg: 3, sub: 2, progress: 50 }).idx === 1, 'east sub2 rides edge 1');
ok(g.mapState({ road: 'truso', phase: 'day', leg: 3, sub: 3, progress: 10 }).idx === 2, 'truso sub3 rides edge 2');
ok(g.mapState({ road: 'san', phase: 'day', leg: 3, sub: 1, progress: 99 }).idx === 0, 'san sub1 rides edge 0');
ok(Math.abs(g.mapState({ phase: 'day', leg: 1, progress: 65 }).frac - 0.65) < 1e-9, 'frac follows progress');
const hk = g.mapState({ phase: 'hub3', road: 'south', hub: 'kiev', leg: 3, sub: 3, progress: 77 });
ok(hk.idx === 4 && hk.frac === 0, 'hub3 pins the ship at Kiev');
const h2 = g.mapState({ phase: 'hub', leg: 2, progress: 100 });
ok(h2.idx === 1 && h2.frac === 0, 'leg-2 hub pins the ship at Aldeigjuborg');

// 2. mapSVG: saga labels, day pills, ship, no 'marks'
const LABELS = { gnezdovo: 'Smaleskja', krakow: 'Krak\u00f3w', przemysl: 'Przemy\u015bl', echimauti: 'Echim\u0103u\u021bi', deltadni: 'The Dniester mouth' };
for (const road of ['south', 'east', 'truso', 'san']) {
  const svg = g.mapSVG({ road: road, phase: 'day', leg: 3, sub: 1, progress: 30 }, false);
  ok(svg.indexOf('class="mapsvg"') >= 0, road + ': svg root');
  ok(svg.indexOf('class="ship"') >= 0, road + ': the knarr rides');
  ok(svg.indexOf('class="edge') >= 0, road + ': edges drawn');
  ok(svg.indexOf('\u2248') >= 0 && / d<\/text>/.test(svg), road + ': approx-day pills');
  ok(svg.indexOf('marks') < 0, road + ': no marks anywhere');
  chains[road].forEach(id => {
    const label = LABELS[id] || (id.charAt(0).toUpperCase() + id.slice(1));
    ok(svg.indexOf(label) >= 0, road + ': node label ' + label);
  });
}
ok(g.mapSVG({ phase: 'day', leg: 3, sub: 2, progress: 40 }, false).indexOf('Smaleskja') >= 0, 'saga name Smaleskja on the south chart');

// the ship never runs backward as progress grows (round 72 real bearings: Timerevo to Bulgar runs east, Bulgar to Itil runs south)
{
  let lastX = -1, mono = true;
  for (let p = 0; p <= 100; p += 10) {
    const svg = g.mapSVG({ road: 'east', phase: 'day', leg: 3, sub: 2, progress: p }, false);
    const m = svg.match(/class="ship" style="transform:translate\(([\d.]+)px/);
    if (!m || parseFloat(m[1]) < lastX - 1e-9) mono = false; else lastX = parseFloat(m[1]);
  }
  ok(mono, 'ship x monotonic in progress');
  let lastY = -1, monoY = true;
  for (let p = 0; p <= 100; p += 10) {
    const svg = g.mapSVG({ road: 'east', phase: 'day', leg: 3, sub: 3, progress: p }, false);
    const m = svg.match(/class="ship" style="transform:translate\([\d.]+px,([\d.]+)px/);
    if (!m || parseFloat(m[1]) < lastY - 1e-9) monoY = false; else lastY = parseFloat(m[1]);
  }
  ok(monoY, 'ship y monotonic on the southward Bulgar to Itil hop');
}

// 3. route-only mode (ending card): all edges solid, ring on the destination
{
  const svg = g.mapSVG({ phase: 'end', leg: 3, sub: 4, progress: 100 }, true, 'Miklagard');
  ok((svg.match(/edge done/g) || []).length === 6, 'ending chart: all six south edges solid');
  ok(svg.indexOf('class="ring" cx="40.2"') >= 0, 'ending chart: ring on Miklagard');
  const svg2 = g.mapSVG({ road: 'san', phase: 'end', leg: 3, sub: 5, progress: 100 }, true, 'The Dniester mouth');
  ok(svg2.indexOf('class="ring" cx="42"') >= 0, 'san ending chart: ring on the Dniester mouth');
}

// 4. view-layer wiring (string checks on the render functions — the engine stays untouched)
ok(g.viewDay.toString().indexOf('mapSVG(S, false)') >= 0, 'viewDay renders the chart as the day scene');
ok(g.viewDay.toString().indexOf('SETPIECE[ev.id]') >= 0 && g.viewDay.toString().indexOf(' iris') >= 0, 'viewDay iris-wraps the set pieces');
['viewHub', 'viewHub3', 'viewHubS', 'viewHubT', 'viewHubE'].forEach(v => {
  ok(g[v].toString().indexOf('toggleMap()') >= 0 && g[v].toString().indexOf('mapSVG(S, false)') >= 0, v + ': chart toggle + panel');
});
ok(g.viewEnd.toString().indexOf('mapSVG(S, true') >= 0, 'viewEnd carries the route taken');
ok(g.render.toString().indexOf('showMap = false') >= 0, 'render resets the toggle off the hub cards');
ok(typeof g.toggleMap === 'function', 'toggleMap global');

// 5. set-piece membership
const sp = ['thefork', 'lowwater', 'portage', 'lovat', 'portage3', 'rapids1', 'nenasytets', 'khortytsia', 'delta', 'summons', 'dniester', 'escort', 'mesembria', 'statherios', 'msta', 'hauler', 'kama', 'judge', 'lagoon', 'rumor', 'cieple', 'morava', 'sanford', 'uzhok', 'wagons'];
sp.forEach(id => ok(g.SETPIECE[id] === 1, 'set piece: ' + id));
ok(!g.SETPIECE.fair && !g.SETPIECE.seam, 'ordinary days stay plain swaps');

// 6. live drive: every day phase renders the chart without throwing, on all four roads
function driveMap(s, maxSteps) {
  let steps = 0, rendered = 0;
  while (s.phase !== 'end' && steps++ < (maxSteps || 600)) {
    if (s.phase === 'day') {
      const svg = g.mapSVG(s, false);
      if (svg.indexOf('class="ship"') >= 0) rendered++;
      HMG.applyChoice(s, 0);
    } else if (s.phase === 'market') {
      HMG.marketAct(s, 'castoff');
    } else if (s.phase === 'hub') {
      HMG.hubAct(s, 'castoff2');
    } else if (s.phase === 'hub3') {
      const a = s.road === 'east' ? 'castoffE' : s.road === 'truso' ? 'castoffT' : s.road === 'san' ? 'castoffS' : 'castoff3';
      HMG.hub3Act(s, a);
    }
  }
  return rendered;
}
const realNow = Date.now;
Date.now = () => 123456789;
for (const j of [1, 'e1', 't1', 's1']) {
  delete store['hmg01save'];
  g.jumpTest(j);
  const n = driveMap(g.S);
  ok(n > 3, 'jump ' + j + ': the chart rendered on ' + n + ' day scenes');
  ok(g.S.phase === 'end', 'jump ' + j + ' still reaches an end');
  const end = g.mapSVG(g.S, true, g.S.result && g.S.result.dest);
  ok(end.indexOf('class="mapsvg"') >= 0, 'jump ' + j + ': ending chart renders for dest ' + (g.S.result && g.S.result.dest));
}
Date.now = realNow;

// 7. round 70: the chart wears its plate — the picked art wired as ground and marker
{
  const svg = g.mapSVG({ phase: 'day', leg: 1, progress: 30 }, false);
  ok(svg.indexOf('data:image/jpeg;base64,') >= 0, 'round 70: the honey-vellum plate is the ground');
  ok(svg.indexOf('data:image/png;base64,') >= 0, 'round 70: the painted knarr is the marker');
  ok(svg.indexOf('feTurbulence') < 0 && svg.indexOf('pgrain') < 0, 'round 70: the flat SVG parchment is gone');
  ok(typeof g.MAPPLATE === 'string' && g.MAPPLATE.length > 40000 && g.MAPPLATE.indexOf('data:image/jpeg;base64,') === 0, 'round 70: MAPPLATE data URI in place');
  ok(typeof g.MAPSHIP === 'string' && g.MAPSHIP.length > 10000 && g.MAPSHIP.indexOf('data:image/png;base64,') === 0, 'round 70: MAPSHIP data URI in place');
  const m = svg.match(/class="ship" style="transform:translate\(([\d.]+)px/);
  ok(!!m, 'round 70: the marker still carries the hop transform');
}
// 8. round 72: the chart is the world — real contours, blue water, painted trees, towns at their true places
{
  const svg = g.mapSVG({ phase: 'day', leg: 1, progress: 30 }, false);
  ok(typeof g.MAPGEO === 'undefined', 'round 72: the round-71 terrain wash is gone');
  ok(typeof g.GEO === 'string' && g.GEO.length > 3000, 'round 72: real-contour GEO block in place');
  ok((svg.match(/geo-sea/g) || []).length >= 6, 'round 72: the seas drawn from real coastlines');
  ok((svg.match(/geo-lake/g) || []).length >= 5, 'round 72: the lakes — Ladoga, Onega, Mälaren, Ilmen, Peipus');
  ok((svg.match(/geo-isle/g) || []).length >= 11, 'round 72: the islands ride out of the sea');
  ok((svg.match(/geo-river/g) || []).length >= 15, 'round 72: the rivers of the world');
  ok((svg.match(/geo-tree/g) || []).length >= 30, 'round 72: painted trees on the forest lands');
  ok(typeof g.MAPTREEP === 'string' && g.MAPTREEP.indexOf('data:image/png;base64,') === 0, 'round 72: the taiga pine sprite');
  ok(typeof g.MAPTREEB === 'string' && g.MAPTREEB.indexOf('data:image/png;base64,') === 0, 'round 72: the broadleaf sprite');
  ok(svg.indexOf('feTurbulence') < 0, 'round 72: no filter parchment left');
  ok((svg.match(/edge ghost/g) || []).length === 13, 'round 72: east + truso + san ghost edges on the south chart');
  ok(svg.indexOf('scale(-1,1)') >= 0, 'round 72: the knarr mirrored eastward, keel down');
  ok(svg.indexOf('rotate(180deg)') < 0, 'round 72: no keel-up spin');
  ok(g.MAPN.miklagard.x === 40.2 && g.MAPN.miklagard.y === 43.6, 'round 72: Miklagard at the real-projected place');
  ok(g.MAPN.birka.x === 13.9 && g.MAPN.birka.y === 7.7, 'round 72: Birka on Björkö');
  ok(g.MAPN.baghdad.x === 75.7 && g.MAPN.baghdad.y === 58.4, 'round 72: Baghdad round the Caspian\u2019s shoulder');
  ok(svg.indexOf('x="37.7" y="42.8"') >= 0, 'round 72: Miklagard\u2019s name placed by the solver');
  ok(svg.indexOf('text-anchor="start"') >= 0 && svg.indexOf('text-anchor="end"') >= 0, 'round 72: labels ride their solved anchors');
  const wg = g.mapSVG({ road: 'truso', phase: 'day', leg: 3, sub: 4, progress: 50 }, false);
  ok(wg.indexOf('rotate(0deg)') >= 0 && wg.indexOf('scale(1,1)') >= 0, 'round 72: the westward hop mirrors the knarr, keel down');
}
console.log(fails === 0 ? 'MAP ALL PASS' : 'MAP FAILURES: ' + fails);
process.exit(fails === 0 ? 0 : 1);
