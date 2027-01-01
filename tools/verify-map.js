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
  const full = g.mapSVG({ road: road, phase: 'end', leg: 3, sub: 1, progress: 100 }, true);
  chains[road].forEach(id => {
    const label = LABELS[id] || (id.charAt(0).toUpperCase() + id.slice(1));
    ok(full.indexOf(label) >= 0, road + ': node label ' + label + ' (full chart; cropped charts omit off-frame labels, Round 4)');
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
ok(g.viewDay.toString().indexOf('scene iris ff') >= 0 && g.viewDay.toString().indexOf('sceneSVG(ev.id, S.leg)') >= 0, 'Round 5: viewDay iris-wraps every event plate, not only set pieces');
['spell','convoy','boatwright','paperwork','sickcamp','grainhold','recruiter','scales'].forEach(function (id) {
  [1, 2, 3].forEach(function (leg) { ok(g.sceneSVG(id, leg).indexOf('<img') >= 0, 'Round 5: vignette ' + id + ' wears a plate on leg ' + leg); });
});
ok(g.juiceAfterRender.toString().indexOf('3200') >= 0, 'Round 5 pacing: map beat is a 2.8s sail + hold before the event');
ok(g.viewDay.toString().indexOf('daymap') >= 0 && typeof g.advanceDayStage === 'function', 'Round 5: map stage precedes the event, advance is wired');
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
  ok(typeof g.MAPPLATE === 'string' && g.MAPPLATE.length > 30000 /* chart pass: leaner vellum encode */ && g.MAPPLATE.indexOf('data:image/jpeg;base64,') === 0, 'round 70: MAPPLATE data URI in place');
  ok(typeof g.MAPSHIP === 'string' && g.MAPSHIP.length > 3000 /* chart pass: muted, palette-quantised knarr */ && g.MAPSHIP.indexOf('data:image/png;base64,') === 0, 'round 70: MAPSHIP data URI in place');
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
  ok((svg.match(/edge ghost/g) || []).length === 9, 'round 4: only the dormant truso + san roads ghost on leg 1 — the east road is still open');
  ok(svg.indexOf('scale(-1,1)') >= 0, 'round 72: the knarr mirrored eastward, keel down');
  ok(svg.indexOf('rotate(180deg)') < 0, 'round 72: no keel-up spin');
  ok(g.MAPN.miklagard.x === 40.2 && g.MAPN.miklagard.y === 43.6, 'round 72: Miklagard at the real-projected place');
  ok(g.MAPN.birka.x === 13.9 && g.MAPN.birka.y === 7.7, 'round 72: Birka on Björkö');
  ok(g.MAPN.baghdad.x === 75.7 && g.MAPN.baghdad.y === 58.4, 'round 72: Baghdad round the Caspian\u2019s shoulder');
  ok(g.mapSVG({ phase: 'end', leg: 3, sub: 4, progress: 100 }, true, 'Miklagard').indexOf('x="37.7" y="42.8"') >= 0, 'round 72: Miklagard\u2019s name placed by the solver (full chart; cropped charts omit off-frame labels, Round 4)');
  ok(svg.indexOf('text-anchor="start"') >= 0 && svg.indexOf('text-anchor="end"') >= 0, 'round 72: labels ride their solved anchors');
  const wg = g.mapSVG({ road: 'truso', phase: 'day', leg: 3, sub: 4, progress: 50 }, false);
  ok(wg.indexOf('rotate(0deg)') >= 0 && wg.indexOf('scale(1,1)') >= 0, 'round 72: the westward hop mirrors the knarr, keel down');
}

// 9. Round 4 (review): fork honesty + the cropped daily chart
{
  const edgeCls = (svg, x1, y1, x2, y2) => {
    const m = svg.match(new RegExp('class="(edge[^"]*)" x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '"'));
    return m ? m[1] : null;
  };
  // leg 1: the Ladoga fork is ahead — south and east carry equal ink, neither ghosted, title names the fork
  const leg1 = g.mapSVG({ phase: 'day', leg: 1, progress: 30 }, false);
  ok(edgeCls(leg1, 47.2, 8.7, 45.4, 9.6) === 'edge', 'round 4 leg1: Aldeigjuborg to Holmgard open ink, not coloured as chosen');
  ok(edgeCls(leg1, 47.2, 8.7, 65.2, 11.4) === 'edge', 'round 4 leg1: Aldeigjuborg to Timerevo (east) equally open');
  ok(edgeCls(leg1, 13.9, 7.7, 47.2, 8.7) === 'edge cur', 'round 4 leg1: the skerry road rides amber');
  ok(leg1.indexOf('The fork of the roads') >= 0, 'round 4 leg1: title names the fork, not the south road');
  // the Aldeigjuborg hub: decision point — travelled water solid, both branches open, nothing amber
  const hub = g.mapSVG({ phase: 'hub', leg: 1, progress: 100 }, false);
  ok(edgeCls(hub, 13.9, 7.7, 47.2, 8.7) === 'edge done', 'round 4 hub: Birka to Aldeigjuborg solid (travelled)');
  ok(edgeCls(hub, 47.2, 8.7, 45.4, 9.6) === 'edge' && edgeCls(hub, 47.2, 8.7, 65.2, 11.4) === 'edge', 'round 4 hub: both branches equal ink');
  ok(hub.indexOf('edge cur') < 0, 'round 4 hub: no amber leg before the choice');
  // leg 2: cast off south — the east road ghosts only now
  const leg2 = g.mapSVG({ phase: 'day', leg: 2, progress: 40 }, false);
  ok(edgeCls(leg2, 47.2, 8.7, 65.2, 11.4) === 'edge ghost', 'round 4 leg2: east road ghosted after the fork is passed');
  ok(edgeCls(leg2, 47.2, 8.7, 45.4, 9.6) === 'edge cur', 'round 4 leg2: the Holmgard leg rides amber');
  // east chosen at the landing: the south road ghosts, the Volga leg rides amber
  const east = g.mapSVG({ road: 'east', phase: 'hub3', leg: 3, sub: 1, hub: 'aldeigjuborg', progress: 0 }, false);
  ok(edgeCls(east, 47.2, 8.7, 45.4, 9.6) === 'edge ghost', 'round 4 east: Holmgard track ghosted once east is chosen');
  ok(edgeCls(east, 47.2, 8.7, 65.2, 11.4) === 'edge cur', 'round 4 east: the Timerevo leg rides amber');
  // cropped daily chart: leg 2 window holds the fork cluster at readable scale; ending keeps the full world
  const vb = leg2.match(/viewBox="([\d.]+) ([\d.]+) ([\d.]+) ([\d.]+)"/);
  ok(!!vb && parseFloat(vb[3]) === 40, 'round 4: daily chart crops to a 40-unit window');
  ok(leg2.indexOf('--ms:0.4') >= 0, 'round 4: ink and type counter-scale inside the crop');
  const vx = parseFloat(vb[1]), vy = parseFloat(vb[2]), vw = parseFloat(vb[3]), vh = parseFloat(vb[4]);
  ok(45.4 >= vx && 47.2 <= vx + vw && 8.7 >= vy && 9.6 <= vy + vh, 'round 4: Aldeigjuborg and Holmgard both inside the leg-2 crop');
  const endFull = g.mapSVG({ phase: 'end', leg: 1, progress: 100 }, true, 'Aldeigjuborg');
  ok(endFull.indexOf('viewBox="0 0 100 62"') >= 0, 'round 4: ending chart keeps the full world');
  ok((endFull.match(/edge done/g) || []).length === 1, 'round 4: an Aldeigjuborg ending solids only the travelled leg');
  // labels of in-frame towns never clip at the crop edge: Timerevo flips to the
  // west side of its town on the hub chart instead of running off the right edge
  ok(/text-anchor="end">Timerevo<\/text>/.test(hub), 'round 4 hub: Timerevo label flipped inside the crop');
  const ald = leg1.match(/<text class="nlabel" x="([\d.]+)" y="[\d.]+" text-anchor="middle">Aldeigjuborg<\/text>/);
  ok(!!ald && parseFloat(ald[1]) < 47.2, 'round 4 leg1: Aldeigjuborg label clamped off the right edge');
  ok(leg1.indexOf('>Praha</text>') < 0 && hub.indexOf('The Dniester mouth</text>') < 0, 'round 4: off-crop town labels are omitted, not clipped fragments');
  ok((leg1.match(/class="epill"/g) || []).length === 2, 'round 4 leg1: only in-crop hops carry day pills');
  ok((hub.match(/class="epill"/g) || []).length === 3, 'round 4 hub: only in-crop hops carry day pills');
  // the dormant Krakow fork (test jumps): San open at the hub, ghost once the Praha road is taken
  const krk = g.mapSVG({ road: 'truso', phase: 'hub3', leg: 3, sub: 4, hub: 'krakow', progress: 0 }, false);
  ok(edgeCls(krk, 19.4, 26, 25.9, 26.6) === 'edge', 'round 4 krakow hub: San road open at the fork');
  const pra = g.mapSVG({ road: 'truso', phase: 'day', leg: 3, sub: 4, progress: 30 }, false);
  ok(edgeCls(pra, 19.4, 26, 25.9, 26.6) === 'edge ghost', 'round 4 praha road: San ghosted once past the fork');
}

console.log(fails === 0 ? 'MAP ALL PASS' : 'MAP FAILURES: ' + fails);
process.exit(fails === 0 ? 0 : 1);
