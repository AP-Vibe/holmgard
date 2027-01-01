function hub3Img(hub) {
  if (hub === 'holmgard') return villageSVG('holmgard');   // the hub the river already has
  // Round 3 art pass: Aldeigjuborg and Birka wear their own ART3 plates (were the village fallback)
  return (ART3[hub]) ? '<img class="scene-img" src="' + ART3[hub] + '" alt=""/>' : villageSVG('market');
}
function ev3Img(id) { return (ART3EV[id]) ? '<img class="scene-img" src="' + ART3EV[id] + '" alt=""/>' : ''; }
var ARTKEY = { fair: 'calm', seam: 'calm', w1: 'calm', squall: 'storm', chud: 'village', w2: 'halfr', lowwater: 'fog', portage: 'seals',
  // build round 2: the southern decks wear the leg-1 scene art (SVT fallback if a key misses)
  lovat: 'fog', portage3: 'seals', ilmenstorm: 'storm', hoard: 'chud', tailwind: 'calm', fmarket: 'village', ferry: 'seals', kinsman: 'chud',
  rapids1: 'seals', nenasytets: 'storm', khortytsia: 'village', parley: 'chud', delta: 'fog',
  summons: 'fog', escort: 'storm', cstorm: 'storm', mesembria: 'village', statherios: 'seals',
  // round 58: the east road carries its own ART3EV scenes now; these leg-1 lines stay as dormant safety nets (merya/judge/volgastorm still ride them by design)
  msta: 'fog', hauler: 'seals', merya: 'village', watchers: 'chud', volgastorm: 'storm', kama: 'calm', judge: 'village', deltaE: 'fog',
  // round 61: the south road's events wear the leg-1 scene art until the art pass (his C9 phasing)
  lagoon: 'fog', rumor: 'chud', cieple: 'village', morava: 'seals',
  // round 62: the San road's own events wear the leg-1 scene art until the art pass (his C9 phasing)
  sanford: 'seals', uzhok: 'fog', wagons: 'chud',
  // round 63: the route-fork briefing off Birka wears the calm-water plate
  thefork: 'calm', scales: 'village', nets: 'calm', hearth: 'village', dniester: 'fog' };   // Round 5: the last unmapped events wear plates too
function sceneImg(key) {
  if (key && !ART[key]) key = 'village';   // Round 5: a mapped-but-missing plate (chud) falls back to the village, never a blank scene
  if (!key || !ART[key]) return '';
  return '<img class="scene-img" src="' + ART[key] + '" alt=""/>';
}
function riverImg(id) { return ART2[id] ? '<img class="scene-img" src="' + ART2[id] + '" alt=""/>' : ''; }
function sceneSVG(id, leg) {
  if (typeof ART5EV !== 'undefined' && ART5EV[id]) return '<img class="scene-img" alt="" src="' + ART5EV[id] + '">';   // Round 5 vignette plates
  var _img = (leg === 3 && ART3EV[id]) ? ev3Img(id) : (((leg === 2 || leg === 3) && ART2[id]) ? riverImg(id) : sceneImg(ARTKEY[id] || (ART[id] ? id : null)));
  if (_img) return _img;
  var c = COL(id);
  var extra = '';
  if (id === 'fair') extra = '<circle cx="292" cy="102" r="15" fill="#d9a24a" opacity=".9"/><rect x="0" y="110" width="360" height="10" fill="#d9a24a" opacity=".16"/>';
  if (id === 'calm') extra = '<rect x="40" y="122" width="280" height="3" fill="#9aa1a8" opacity=".3"/><rect x="90" y="132" width="180" height="2" fill="#9aa1a8" opacity=".22"/>';
  if (id === 'fog') extra = '<rect x="20" y="46" width="320" height="16" rx="8" fill="#9aa1a8" opacity=".45"/><rect x="0" y="72" width="340" height="20" rx="10" fill="#9aa1a8" opacity=".4"/><rect x="40" y="100" width="300" height="18" rx="9" fill="#9aa1a8" opacity=".45"/>';
  if (id === 'rain') {
    var rr = '';
    for (var i = 0; i < 22; i++) { var rx = i * 18 - 8; rr += '<line x1="' + rx + '" y1="' + (8 + (i % 3) * 26) + '" x2="' + (rx - 10) + '" y2="' + (76 + (i % 3) * 26) + '" stroke="#8a95a0" stroke-width="1.4" opacity=".55"/>'; }
    extra = rr;
  }
  if (id === 'storm') extra = '<ellipse cx="90" cy="40" rx="90" ry="26" fill="#161c24" opacity=".9"/><ellipse cx="250" cy="30" rx="110" ry="30" fill="#161c24" opacity=".9"/><path d="M20 130 q 30 6 60 0" stroke="#aeb6bd" stroke-width="2" fill="none" opacity=".5"/><path d="M200 150 q 34 7 68 0" stroke="#aeb6bd" stroke-width="2" fill="none" opacity=".4"/><line x1="150" y1="40" x2="140" y2="90" stroke="#e8e4d8" stroke-width="2.5" opacity=".85"/>';
  if (id === 'squall') extra = '<rect x="214" y="0" width="146" height="200" fill="#161d24" opacity=".75"/><line x1="236" y1="10" x2="226" y2="120" stroke="#e8e4d8" stroke-width="2.5" opacity=".7"/>';
  if (id === 'aurora') extra = '<path d="M40 20 Q 120 60 200 26 T 340 30" stroke="#6fb98a" stroke-width="10" fill="none" opacity=".38" stroke-linecap="round"/><path d="M70 44 Q 150 84 230 50 T 350 54" stroke="#7d84c4" stroke-width="8" fill="none" opacity=".3" stroke-linecap="round"/><path d="M20 10 Q 90 44 180 18 T 320 22" stroke="#d9a24a" stroke-width="5" fill="none" opacity=".3" stroke-linecap="round"/>';
  if (id === 'seals') extra = '<path d="M236 122 q 24 -10 48 0 z" fill="#20262b"/><ellipse cx="252" cy="119" rx="9" ry="5" fill="#574b3e"/><ellipse cx="268" cy="121" rx="7" ry="4" fill="#574b3e"/><ellipse cx="240" cy="121" rx="6" ry="4" fill="#4a4139"/>';
  if (id === 'chud') extra = '<rect x="284" y="140" width="52" height="8" rx="4" fill="#20262b"/><rect x="292" y="128" width="4" height="12" fill="#e8e0d0"/><rect x="308" y="126" width="4" height="14" fill="#e8e0d0"/><rect x="296" y="122" width="12" height="8" fill="#574b3e"/>';
  if (id === 'seam') extra = '<path d="M120 96 q 6 -14 -2 -28" stroke="#9aa1a8" stroke-width="3" fill="none" opacity=".38"/>';
  if (id === 'w1' || id === 'w2') extra = '<rect x="176" y="126" width="8" height="10" fill="#2b3036"/><rect x="177" y="122" width="6" height="5" fill="#2b3036"/>';
  var b2 = (id === 'squall') ? boatSVG(120, 138) : boatSVG(180, 140);
  if (id === 'w1' || id === 'w2') b2 = boatSVG(180, 140) + extra, extra = '';
  return '<svg viewBox="0 0 360 200" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice">' +
    '<rect width="360" height="122" fill="' + c[0] + '"/>' +
    '<rect y="122" width="360" height="78" fill="' + c[1] + '"/>' +
    extra + b2 + '</svg>';
}
function villageSVG(kind) {
  var _vk = (kind === 'holmgard') ? 'holmgard' : (kind === 'full') ? 'landfall' : (kind === 'ice' || kind === 'winterover') ? 'ice' : 'village';
  var _vi = sceneImg(_vk);
  if (_vi) return _vi;
  var sky = '#3a444f', sea = '#2b3a44', land = '#2f3a33', amber = true;
  if (kind === 'full') { sky = '#504438'; }
  if (kind === 'ice' || kind === 'winterover') { sky = '#5d6672'; sea = '#7d8894'; land = '#434e48'; }
  if (kind === 'fail') { sky = '#1c242e'; sea = '#18222c'; amber = false; }
  var floes = '';
  if (kind === 'ice' || kind === 'winterover') {
    floes = '<rect x="30" y="156" width="52" height="10" rx="5" fill="#e6ecf1" opacity=".85"/><rect x="120" y="168" width="66" height="9" rx="4" fill="#e6ecf1" opacity=".7"/><rect x="250" y="150" width="48" height="9" rx="4" fill="#e6ecf1" opacity=".7"/>';
  }
  var racks = '<path d="M300 128 v -18 M314 128 v -18 M328 128 v -18 M298 112 h 34" stroke="#243038" stroke-width="2.5" fill="none"/>' +
    '<rect x="303" y="114" width="4" height="8" fill="#574b3e"/><rect x="313" y="116" width="4" height="8" fill="#574b3e"/><rect x="323" y="113" width="4" height="8" fill="#574b3e"/>';
  var glow = amber ? '<rect x="0" y="112" width="360" height="12" fill="#d9a24a" opacity=".14"/>' : '';
  return '<svg viewBox="0 0 360 200" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice">' +
    '<rect width="360" height="122" fill="' + sky + '"/>' + glow +
    '<rect y="122" width="360" height="34" fill="' + land + '"/>' +
    '<rect y="156" width="360" height="44" fill="' + sea + '"/>' +
    hall(50, 122, 96, amber) + hall(192, 122, 64, amber) + racks +
    (kind === 'market' ? boatSVG(180, 178, '#242b31') : '') +
    floes + '</svg>';
}

/* ---------- UI ---------- */
function hullWord(h) {
  if (h >= 80) return 'sound';
  if (h >= 55) return 'weary';
  if (h >= 30) return 'strained';
  return 'failing';
}
function chip(c) {   // Round 2: state is icon + word, never colour alone
  if (c.dead) return '<span class="chip dead">\u2715 ' + c.name + ' \u00b7 dead</span>';
  var st = [['\u2715', 'failing'], ['\u25b2', 'hurt'], ['\u25cf', 'hale']][Math.max(0, Math.min(2, c.hp))];
  return '<span class="chip st' + c.hp + '">' + st[0] + ' ' + c.name + ' \u00b7 ' + st[1] + '</span>';
}
function header() {
  var legName = (S.leg === 3)
    ? (S.road === 'san'
      ? ({ 1: 'The San road \u2014 up the San to Przemy\u015bl', 2: 'The San road \u2014 over the passes to the upper Dniester', 3: 'The San road \u2014 down the middle Dniester to Echim\u0103u\u021bi', 4: 'The San road \u2014 the long meander to the mouth', 5: 'The San road \u2014 the Greek sea to Miklagard' })[S.sub || 1]
      : (S.road === 'truso'
      ? ({ 1: 'The south road \u2014 the open Baltic to Jomsborg', 2: 'The south road \u2014 the lagoon to Truso', 3: 'The south road \u2014 the Vistula upstream to Krak\u00f3w', 4: 'The south road \u2014 the Moravian road to Praha' })[S.sub || 1]
      : (S.road === 'east'
      ? ({ 1: 'Third leg \u2014 the east road: the Volkhov and the Msta corridor to Timerevo', 2: 'Third leg \u2014 the east road: the Volga trunk to Bulgar', 3: 'Third leg \u2014 the east road: the Khazar shore to Itil', 4: 'Third leg \u2014 the east road: Itil, city of the khagan' })[S.sub || 1]
      : ({ 1: 'Third leg \u2014 the Lovat and the portage, south to Smaleskja', 2: 'Third leg \u2014 down the Dnieper to Kiev', 3: 'Third leg \u2014 the rapids road to Cherson', 4: 'Third leg \u2014 the Greek sea to Miklagard' })[S.sub || 1])))
    : ((S.leg === 2) ? 'Second leg \u2014 the road to Holmgard' : 'First leg \u2014 Birka to Aldeigjuborg');
  var cargo = (S.leg >= 2)
    ? '<span>Purse <b>' + S.silver + '</b> dirhams</span>' +
      '<span>Hold <b>' + HMG.holdUsed(S) + '/' + HMG.HOLD + '</b> \u00b7 furs <b>' + S.furs + '</b> \u00b7 freight <b>' + (S.freight || 0) + '</b> \u00b7 captives <b>' + S.captives + '</b>' + ((S.greek) ? ' \u00b7 Greek <b>' + S.greek + '</b>' : '') + ((S.amber) ? ' \u00b7 amber <b>' + S.amber + '</b>' : '') + ((S.wax) ? ' \u00b7 wax <b>' + S.wax + '</b>' : '') + ((S.beads) ? ' \u00b7 beads <b>' + S.beads + '</b>' : '') + '</span>'
    : '<span>Provision <b>' + S.silver + '</b> dirhams</span>';   // round 51: the purse shows on every leg

  return '<div class="minihead" aria-hidden="true">Day <b>' + S.day + '</b> \u00b7 ' + HMG.dateStr(S.day) + ' \u00b7 Purse <b>' + S.silver + '</b> dirhams \u00b7 Rations <b>' + S.food + '</b></div>' +   // Round 2: sticky mini-header (slides in on scroll, see index.html)
    '<div class="top">' +
    '<div class="dayline">Day ' + S.day + ' \u2014 ' + HMG.dateStr(S.day) + ' 950 \u00b7 ' + legName + '</div>' +
    '<div class="stats">' +
    '<span>Rations <b>' + S.food + '</b></span>' +
    cargo +
    '<span>Hull <b>' + hullWord(S.hull) + '</b></span>' +
    '<span>Spirits <b>' + HMG.moraleLabel(S.morale) + '</b></span>' +
    '</div>' +
    '<div class="barrow"><div class="bar" role="progressbar" aria-label="Route progress" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + Math.round(S.progress) + '"><i style="width:' + S.progress + '%"></i></div><span class="barpct">route ' + Math.round(S.progress) + '%</span></div>' +   // Round 2: progress % beside the bar
    '<div class="chips">' + S.crew.map(chip).join('') + '</div>' +
    '</div>';
}
function viewTitle() {
  var saved = SR.get(KEY);
  var seed = SR.get(KEYS);
  var ps = parseSaga(seed);   // round 66 (T11): the seed carries the build's tag \u2014 an older telling's number is shown, never re-read
  var b = '<h1 class="logo serif">HOLMGARD <b>AND BEYOND</b></h1>' +
    '<div class="sub">0.4 \u2014 The Road to Miklagard \u00b7 950</div>' +
    '<div class="card"><p class="hint center">Prototype: the skerry crossing out of Birka to the lake landing at Aldeigjuborg, and at the landing the road forks \u2014 south by the river to Holmgard and the Greek sea to Miklagard, or east on the Volga venture: the Volkhov and the Msta corridor, Timerevo, Bulgar, Itil, and the narrated caravan to Baghdad.</p>';
  // Round 1 UX: Resume is primary+first when a run is saved; a new crossing is demoted
  // and needs a second tap before it abandons the saved run (no confirm with no save).
  newArmed = false;
  var st0 = saved ? loadSlot() : null;
  var hasResume = !!(st0 && st0.phase && st0.phase !== 'end');
  if (hasResume) b += '<button class="primary" onclick="resumeGame()">Resume the crossing \u2014 Day ' + st0.day + '</button>';
  b += '<button' + (hasResume ? '' : ' class="primary"') + ' onclick="newCrossing(this)">A new crossing' +
    (hasResume ? ' <span class="mut">\u2014 abandons the Day ' + st0.day + ' crossing</span>' : '') + '</button>';
  b += '<button class="small" onclick="showHelp(\'title\')">How to play</button>';
  if (ps && ps.tag === SAGATAG) b += '<button onclick="newGame(' + ps.sd + ')">Retry the same fate \u2014 Saga \u2116 ' + ps.sd + '</button>';
  else if (seed) b += '<p class="mut" style="font-size:13px;margin:6px 0 0">Saga \u2116 ' + (/^\d{1,10}$/.test(String(seed).trim()) ? seed : '?') + ' belongs to an older telling \u2014 it will not be read again.</p>';
  if (SR.get('hmg01done')) b +=   // round 66 (T11): after one completed journey, the saga of old can be heard by number
    '<div style="margin-top:10px"><p class="hint center" style="margin:0 0 6px">Hear the saga of old \u2014 paste a number, walk its road again:</p>' +
    '<div style="display:flex;gap:6px;align-items:stretch"><input id="sagain" class="sagainput" placeholder="Saga \u2116" />' +
    '<button class="small pill" onclick="sagaGo()">Hear it</button></div></div>';
  b += '</div>';
  b += '<details style="margin-top:12px"><summary class="mut" style="font-size:13px">Test jumps \u2014 start mid-road (not scored on the skippers\u2019 board)</summary>' +
    '<p class="mut" style="font-size:13px;margin:8px 0">Each jump lands you in the hub before that stage with a full company, an average purse, and the day an average run reaches it.</p>' +
    '<button class="small" onclick="jumpTest(\'leg2\')">Second leg \u2014 the Aldeigjuborg landing (day 24, 32 dirhams)</button>' +
    '<button class="small" onclick="jumpTest(1)">Third leg \u2014 Holmgard (day 45, 42 dirhams)</button>' +
    '<button class="small" onclick="jumpTest(2)">Third leg \u2014 Smaleskja (day 68, 36 dirhams)</button>' +
    '<button class="small" onclick="jumpTest(3)">Third leg \u2014 Kiev (day 88, 30 dirhams)</button>' +
    '<button class="small" onclick="jumpTest(4)">Third leg \u2014 Cherson (day 114, 24 dirhams)</button>' +
    '<button class="small" onclick="jumpTest(\'e1\')">East road \u2014 the Ladoga fork (day 24, 32 dirhams)</button>' +
    '<button class="small" onclick="jumpTest(\'e2\')">East road \u2014 Timerevo (day 48, 36 dirhams)</button>' +
    '<button class="small" onclick="jumpTest(\'e3\')">East road \u2014 Bulgar (day 72, 30 dirhams)</button>' +
    '<button class="small" onclick="jumpTest(\'e4\')">East road \u2014 Itil (day 102, 24 dirhams)</button>' +
    '<button class="small" onclick="jumpTest(\'t1\')">South road \u2014 Birka, the amber venture (day 1, 8 dirhams)</button>' +
    '<button class="small" onclick="jumpTest(\'t2\')">South road \u2014 Jomsborg (day 14, 24 dirhams)</button>' +
    '<button class="small" onclick="jumpTest(\'t3\')">South road \u2014 Truso (day 30, 26 dirhams)</button>' +
    '<button class="small" onclick="jumpTest(\'t4\')">South road \u2014 Krak\u00f3w (day 68, 30 dirhams)</button>' +
    '<button class="small" onclick="jumpTest(\'t5\')">South road \u2014 Praha (day 96, 34 dirhams)</button>' +
    '<button class="small" onclick="jumpTest(\'s1\')">San road \u2014 Krak\u00f3w, the fork (day 68, 30 dirhams)</button>' +
    '<button class="small" onclick="jumpTest(\'s2\')">San road \u2014 Przemy\u015bl (day 78, 28 dirhams)</button>' +
    '<button class="small" onclick="jumpTest(\'s3\')">San road \u2014 Stryi (day 92, 30 dirhams)</button>' +
    '<button class="small" onclick="jumpTest(\'s4\')">San road \u2014 Echim\u0103u\u021bi (day 101, 34 dirhams)</button>' +
    '<button class="small" onclick="jumpTest(\'s5\')">San road \u2014 the Dniester mouth (day 116, 36 dirhams)</button>' +
    '</details>';
  // round 63, his call: the global skippers' board is hidden from the title for now \u2014 only the exact leg's board rides, at each leg's end
  return b;
}
var newArmed = false;   // Round 1 UX: first tap on "A new crossing" arms it, second tap starts (only when a save would be lost)
function newCrossing(btn) {
  var st = SR.get(KEY) ? loadSlot() : null;
  if (!st || !st.phase || st.phase === 'end' || newArmed) { newArmed = false; newGame(); return; }
  newArmed = true;
  if (btn) {
    btn.className = 'primary';
    btn.innerHTML = 'Tap again to abandon Day ' + st.day + ' and start anew';
    setTimeout(function () {   // disarm if the second tap never comes; restore the label if it is still on screen
      if (!newArmed) return;
      newArmed = false;
      if (btn.isConnected) { btn.className = ''; btn.innerHTML = 'A new crossing <span class="mut">\u2014 abandons the Day ' + st.day + ' crossing</span>'; }
    }, 5000);
  }
}
function resumeGame() {
  var st = SR.get(KEY) ? loadSlot() : null;
  if (!st || !st.phase) { newGame(); return; }
  S = st;
  inTitle = false;
  render();
}
function viewIntro() {
  var crew = S.crew.map(function (c) { return c.name + ', ' + c.role; }).join(' \u00b7 ');
  return '<h1 class="logo serif">HOLMGARD <b>AND BEYOND</b></h1>' +
    '<div class="sub">0.4 \u2014 The Road to Miklagard \u00b7 950</div>' +
    '<div class="card contract">' +
    '<h2 class="serif" style="margin-top:0">Birka, the 1st of September, 949</h2>' +
    '<p>The merchant Halvdan weighs three bales of Gotland cloth into the hold of your knarr \u2014 half a year of someone\u2019s weaving. He speaks a number, and it is a good one.</p>' +
    '<div class="terms">' +
    '<div><span>Cargo </span>three bales of Gotland cloth \u2014 keep them dry</div>' +
    '<div><span>Buyer </span>Farman Leif, Aldeigjuborg \u2014 the journey\u2019s end</div>' +
    '<div><span>On delivery </span>30 dirhams</div>' +
    '<div><span>Paid now </span>8 dirhams for provision</div>' +
    '<div><span>The run </span>near 500 sea-miles of skerries, open Baltic and one great lake \u2014 a fair crossing takes 15\u201320 days</div>' +
    '<div><span>The saga </span>\u2116 ' + ((S && S.seed) || 12345) + ' \u2014 the season\u2019s prices and road drawn the moment the crossing begins</div>' +
    '<div><span>Provision </span>140 rations aboard \u00b7 ten mouths eat ten a day \u2014 fourteen days of food, less if storms stall you</div>' +
    '<div><span>The clock </span>the early convoys leave the landing about the 11th of May (day 32) \u2014 arrive after and the buyer pays half</div>' +
    '</div>' +
    '<p>Aldeigjuborg is where this contract ends. But the water-road does not: behind the buyer\u2019s weighing-house the river runs south to Holmgard, and furs travel cheap that way. The last of the lake ice is gone about the eleventh of May.</p>' +
    '<p class="mut" style="font-size:13px">Under your hand: you, the skipper, and nine crew \u2014 ' + crew + '. Ten mouths eat ten rations a day. A man gone from the oars slows the ship; a man gone from the pot eats nothing. His share of the silver goes back to the merchant\u2019s tally.</p>' +
    '<input id="skippername" class="boardinput" placeholder="Skipper\u2019s name (for the skippers\u2019 board)" maxlength="18" value="' + sbEsc(SR.get('hmg01name') || '') + '"/>' +
    '<button class="primary" onclick="board()">Board the knarr</button>' +
    // round 64: the intro's first-morning road-choice hint removed with the fork card (the corridor is parked)
    '<button class="small" onclick="toTitle()">Back</button>' +
    '</div>';
}
function board() {
  var el = document.getElementById('skippername');
  var nm = el && el.value ? el.value.trim().slice(0, 18) : '';
  if (nm) { SR.set('hmg01name', nm); S.name = nm; }
  else if (SR.get('hmg01name')) S.name = SR.get('hmg01name');
  if (!S.name) S.name = 'The skipper';
  if (el && el.blur) { try { el.blur(); } catch (e) {} }
  HMG.begin(S); save(); render();
}
function choose(i) { var _b = snap(); if (HMG.applyChoice(S, i) === false) { render(); toast('That road costs more than you carry.'); return; } save(); render(); actToast(_b); }   // round 56: a choice is never silent \u2014 wounds and losses answer on the toast; an unaffordable road is refused, no day burns
function mkt(a) { if (a !== 'castoff') keepScroll = true; var _b = snap(); HMG.marketAct(S, a); save(); render(); actToast(_b); }
// Round 5: the day loop is map -> transition -> event -> decision -> map.
// The chart is home: the knarr sails to her new water, then the event irises
// in over its plate (every event wears one now, not only the set pieces).
// Stage is render-only and never saved; a new day/event resets to the map.
var dayStage = 'map', dayStageKey = null;
function dayKeyOf(ev) { return [S.leg, S.sub, S.day, S.progress, ev.id].join(':'); }
function advanceDayStage(key) {
  if (!S || S.phase !== 'day' || inTitle || inHelp) return;
  if (key && key !== dayStageKey) return;
  if (dayStage !== 'map') return;
  dayStage = 'event'; render();
}
function viewDay() {
  var ev = HMG.currentEvent(S);
  var key = dayKeyOf(ev);
  if (key !== dayStageKey) { dayStageKey = key; dayStage = 'map'; }
  if (dayStage === 'map') {
    return '<div class="card">' +
      '<div class="scene map daymap iris" onclick="advanceDayStage()" role="button" aria-label="Sail on">' + mapSVG(S, false) + '</div>' +
      '<p class="mut" style="text-align:center;margin:8px 0 2px">Under way \u2014 the knarr makes her water.</p>' +
      '<button class="primary" onclick="advanceDayStage()">Sail on</button>' +
      '<button class="small" onclick="toTitle()">Save &amp; to title</button>' +
      '</div>';
  }
  var btns = ev.options.map(function (o, i) {
    var c = ev.costs && ev.costs[i];
    if (!c) return '<button onclick="choose(' + i + ')">' + o + '</button>';
    var price = c.silver ? (c.silver + ' dirham' + (c.silver === 1 ? '' : 's')) : (c.food + ' rations');
    if (ev.affordable[i]) return '<button onclick="choose(' + i + ')">' + o + ' <span class="mut">\u2014 costs ' + price + '</span></button>';
    if (ev.desperate) return '<button onclick="choose(' + i + ')">' + o + ' <span class="mut">\u2014 ' + price + ' you do not have; make do without</span></button>';
    return '<button disabled>' + o + ' <span class="mut">\u2014 ' + (c.silver ? 'purse too light' : 'not enough rations') + ' (' + price + ')</span></button>';
  }).join('');
  var plate = sceneSVG(ev.id, S.leg);
  return '<div class="card">' +
    '<div class="scene iris ff">' + (plate || mapSVG(S, false)) + '</div>' +   // Round 5: every event irises into its plate
    '<h2 class="ev-title serif">' + ev.title + '</h2>' +
    '<p class="ev-text">' + ev.text + '</p>' +
    btns +
    '<button class="small" onclick="toTitle()">Save &amp; to title</button>' +
    '</div>';
}
/* Round 2 (structure): hub grouping + price column. The hub cards are long
   string concatenations in five view functions; rather than rewriting every
   button, the rendered card is regrouped here — buttons and actions are
   byte-identical, only their order (Trade / Crew & ship / Depart, stable
   within a group), a heading per group, and a right-aligned price pulled out
   of the sub-line into its own column. No price is invented: a button whose
   sub-line carries no dirham figure (hold full, already rested, cast off)
   simply has no price cell. */
function priceButton(btn) {
  var m = btn.match(/<span class="mut">([\s\S]*?)<\/span>/);
  if (!m) return btn;
  var inner = m[1], price = null, next = inner, mm;
  if (/^\u2014 free\b/.test(inner)) { price = 'free'; next = inner.replace(/^\u2014 free( \u00b7 )?/, '\u2014 '); }
  else if ((mm = inner.match(/^\u2014 (\d+) dirhams? \u00b7 /))) { price = mm[1] + (mm[1] === '1' ? ' dirham' : ' dirhams'); next = '\u2014 ' + inner.slice(mm[0].length); }
  else if ((mm = inner.match(/purse too light \((\d+) dirhams?\)/))) { price = mm[1] + (mm[1] === '1' ? ' dirham' : ' dirhams'); next = inner.replace(' (' + mm[1] + (mm[1] === '1' ? ' dirham' : ' dirhams') + ')', ''); }
  else if ((mm = inner.match(/ \u00b7 (\d+) dirhams?( each| less)?/))) {   // sell side: gain, marked +
    price = '+' + mm[1] + (mm[1] === '1' ? ' dirham' : ' dirhams') + (mm[2] === ' each' ? ' each' : '');
    next = inner.replace(mm[0], ' \u00b7' + (mm[2] === ' less' ? ' less' : ''));
    next = next.replace(/ \u00b7 \u00b7 /g, ' \u00b7 ').replace(/ \u00b7$/, '');
  }
  if (!price) return btn;
  next = next.replace(/^\u2014\s*$/, '');
  var out = btn.replace(m[0], next ? '<span class="mut">' + next + '</span>' : '');
  out = out.replace(/^<button([^>]*)>/, function (tag, attrs) {
    return '<button' + (attrs.indexOf('class="') >= 0 ? attrs.replace('class="', 'class="priced ') : attrs + ' class="priced"') + '><span class="btnmain">';
  });
  return out.replace(/<\/button>$/, '</span><span class="price">' + price + '</span></button>');
}
function hubStructure(html) {
  html = html.replace(/<div class="holdbar"><i style="width:(\d+)%"><\/i><\/div>/,
    '<div class="holdbar" role="progressbar" aria-label="Hold full" aria-valuemin="0" aria-valuemax="100" aria-valuenow="$1"><i style="width:$1%"></i></div><div class="holdpct">Hold $1% full</div>');   // Round 2: hold % as a number
  var CREW = { hire: 1, wise: 1, rest: 1, feast: 1, caulk: 1, careen: 1, ibath: 1, jmead: 1 };
  var DEPART = { castoff: 1, castoff2: 1, castoff3: 1, castoffE: 1, castoffT: 1, castoffS: 1, eastroad: 1, sanroad: 1 };
  var re = /<button\b[^>]*>[\s\S]*?<\/button>/g, m, items = [];
  while ((m = re.exec(html))) {
    var a = m[0].match(/onclick="(?:hub3?|mkt)\('([^']+)'\)"/);
    var act = a ? a[1] : (/onclick="toTitle\(\)"/.test(m[0]) ? 'toTitle' : null);
    if (act) items.push({ act: act, btn: m[0], at: m.index, end: m.index + m[0].length });
  }
  if (!items.length) return html;
  var groups = [[], [], []], names = ['Trade', 'Crew &amp; ship', 'Depart'];
  items.forEach(function (it, i) {
    var pre = (i === 0) ? '' : html.slice(items[i - 1].end, it.at);   // e.g. the fork hint rides with Depart
    var g = (DEPART[it.act] || it.act === 'toTitle') ? 2 : (CREW[it.act] ? 1 : 0);
    groups[g].push(pre + priceButton(it.btn));
  });
  var out = html.slice(0, items[0].at);
  groups.forEach(function (g, i) { if (g.length) out += '<h3 class="hubgroup">' + names[i] + '</h3>' + g.join(''); });
  return out + html.slice(items[items.length - 1].end);
}
function viewMarket() {
  var anySick = S.crew.some(function (c) { return !c.dead && c.hp < 2; });
  var done = '';
  return hubStructure('<div class="card">' +
    '<div class="scene">' + villageSVG('market') + '</div>' +
    '<h2 class="ev-title serif">A Chud fishing village</h2>' +
    '<p class="ev-text">Drying racks, dogfish smoke, a sheltered bay. They will trade \u2014 the season does not wait.</p>' +
    '<button onclick="mkt(\'fish\')" ' + (S.silver < 2 ? 'disabled' : '') + '>Buy smoked fish <span class="mut">' + (S.silver < 2 ? '\u2014 purse too light (2 dirhams)' : '\u2014 2 dirhams \u00b7 +30 rations') + '</span></button>' +
    '<button onclick="mkt(\'careen\')" ' + (S.silver < 4 ? 'disabled' : '') + '>Beach the ship, seal her seams <span class="mut">' + (S.silver < 4 ? '\u2014 purse too light (4 dirhams)' : '\u2014 4 dirhams \u00b7 hull +25') + '</span></button>' +
    '<button onclick="mkt(\'wise\')" ' + (S.silver < 2 ? 'disabled' : '') + '>The wisewoman Ingered ' + (S.silver < 2 ? '<span class="mut">\u2014 purse too light (2 dirhams)</span>' : (anySick ? '<span class="mut">\u2014 2 dirhams \u00b7 heals the sick</span>' : '<span class="mut">\u2014 2 dirhams \u00b7 heals the hurt</span>')) + '</button>' +
    '<button onclick="mkt(\'rest\')" ' + (S.flags.rested ? 'disabled' : '') + '>Rest the crew a day ' + (S.flags.rested ? '<span class="mut">\u2014 already rested</span>' : '<span class="mut">\u2014 everyone eats \u00b7 no sailing \u00b7 +spirits</span>') + '</button>' +
    '<button class="primary" onclick="mkt(\'castoff\')">Cast off</button>' +
    '<button class="small" onclick="toTitle()">Save &amp; to title</button>' +
    '</div>');
}
function toHub() {
  HMG.enterHub(S);
  save();
  render();
}
function hub(a) { if (a !== 'castoff2') keepScroll = true; var _b = snap(); HMG.hubAct(S, a); save(); render(); actToast(_b); }
function viewHub() {
  var held = S.crew.length;
  var usedH = HMG.holdUsed(S);
  var freeH = HMG.HOLD - usedH;
  var taken = S.crew.map(function (c) { return c.name; });
  var hireable = HMG.HIRES.filter(function (n) { return taken.indexOf(n) < 0; });
  var crewFull = S.crew.filter(function (c) { return !c.dead; }).length >= HMG.MOUTHS - 1;   // ten mouths: hiring replaces the dead, never grows the company
  var anySick = S.crew.some(function (c) { return !c.dead && c.hp < 2; });
  return hubStructure('<div class="card">' +
    '<div class="mapbar"><button class="small" onclick="toggleMap()">' + (showMap ? 'Hide the chart' : 'Show the chart') + '</button></div>' +
    (showMap ? '<div class="scene map">' + mapSVG(S, false) + '</div>' : '') +
    '<div class="scene">' + hub3Img('aldeigjuborg') + '</div>' +   // Round 3: the fork hub's own plate
    '<h2 class="ev-title serif">The landing at Aldeigjuborg</h2>' +
    '<p class="ev-text">Leif\u2019s weighing-house stands behind the beach. The settlement silver is in your purse; the river road south is open. What you load now, you carry to Holmgard.</p>' +
    '<div class="tally" style="margin:0 0 12px">' +
    '<div class="row"><span>Purse after settlement</span><span>' + S.silver + ' dirhams</span></div>' +
    '<div class="row loadrow"><span>Cargo hold</span><span>' + usedH + ' of ' + HMG.HOLD + ' units \u2014 ' + freeH + ' free</span></div>' +
    '</div>' +
    '<div class="holdbar"><i style="width:' + Math.round(usedH / HMG.HOLD * 100) + '%"></i></div>' +
    '<p class="hint">Loaded: ' + S.furs + ' fur \u00b7 ' + (S.freight ? S.freight + ' freight bale' + (S.freight === 1 ? '' : 's') + (S.flags.rush2 ? ' (' + S.flags.rush2 + ' Grim\u2019s rush \u2014 4 by ' + HMG.dateStr(HMG.RUSH2) + ', 1 after)' : '') : '') + ' \u00b7 ' + S.captives + ' captive' + (S.captives === 1 ? '' : 's') + '. ' + freeH + ' unit' + (freeH === 1 ? '' : 's') + ' free. ' + held + ' hands \u2014 every oar speeds the river days.</p>' +
    (function () {
      var alive = S.crew.filter(function (c) { return !c.dead; }).length;
      var m2 = 1 + alive + (S.captives || 0);
      var daysOf = Math.floor(S.food / m2);
      var cap = S.captives ? ' and ' + S.captives + ' captive' + (S.captives === 1 ? '' : 's') : '';
      var rows = '<div class="tally" style="margin:12px 0">' +
      '<div class="row"><span>The river road</span><span>near 120 miles upriver to Holmgard \u2014 a loaded knarr makes it in 15\u201420 days</span></div>' +
      '<div class="row"><span>River mouths to feed</span><span>' + m2 + ' (you, the hands' + cap + ') eat ' + m2 + ' rations a day</span></div>' +
      '<div class="row"><span>Rations aboard</span><span>' + S.food + ' \u2014 about ' + daysOf + ' days of food</span></div>' +
      '</div>';
      if (daysOf < 15) return rows + '<p class="hint"><b>' + daysOf + ' days of food for a 15\u201420 day river.</b> The river runs thin over her sandbars after a dry summer, and the Gostinopol rapids above the landing guard the way \u2014 cargo walked round them can cost a captive. Buy fish before you cast off.</p>';
      return rows + '<p class="mut" style="font-size:13px;margin:0 0 10px">Mind the river all the same: sandbars in the dry season, the Gostinopol rapids above the landing, and the Kiev road closing to stragglers not far behind.</p>';
    })() +
    '<button onclick="hub(\'hire\')" ' + (crewFull || !hireable.length || S.silver < 5 ? 'disabled' : '') + '>Hire a hand <span class="mut">' + (crewFull ? '\u2014 the company is whole (ten mouths)' : (!hireable.length ? '\u2014 no hands left on the beach' : (S.silver < 5 ? '\u2014 purse too light (5 dirhams)' : '\u2014 5 dirhams \u00b7 ' + hireable[0] + ' waits on the beach'))) + '</span></button>' +
    '<button onclick="hub(\'furs\')" ' + (S.silver < HMG.driftPrice(S, 'aldeigjuborg', 2) || freeH < 1 ? 'disabled' : '') + '>Buy a fur bale <span class="mut">' + (S.silver < HMG.driftPrice(S, 'aldeigjuborg', 2) ? '\u2014 purse too light (' + HMG.driftPrice(S, 'aldeigjuborg', 2) + ' dirhams)' : (freeH < 1 ? '\u2014 hold full' : '\u2014 ' + HMG.driftPrice(S, 'aldeigjuborg', 2) + ' dirhams \u00b7 1 unit \u00b7 sells ~5' + HMG.driftNote(S, 'aldeigjuborg'))) + '</span></button>' +
    '<button onclick="hub(\'freight\')" ' + (freeH < 1 ? 'disabled' : '') + '>Take a merchant\u2019s freight bale <span class="mut">' + (freeH < 1 ? '\u2014 hold full' : '\u2014 free \u00b7 1 unit \u00b7 pays 2 dirhams at Holmgard') + '</span></button>' +
    '<button onclick="hub(\'rushfreight\')" ' + (freeH < 1 ? 'disabled' : '') + '>Take Grim\u2019s rush bale <span class="mut">' + (freeH < 1 ? '\u2014 hold full' : '\u2014 free \u00b7 1 unit \u00b7 pays 4 dirhams by ' + HMG.dateStr(HMG.RUSH2) + ', 1 after') + '</span></button>' +   // round 66 (arm D): the rush contract, a reconstructed offer
    '<button onclick="hub(\'captive\')" ' + (S.silver < 4 || freeH < 2 ? 'disabled' : '') + '>Buy a captive <span class="mut">' + (S.silver < 4 ? '\u2014 purse too light (4 dirhams)' : (freeH < 2 ? '\u2014 hold full (needs 2 units)' : '\u2014 4 dirhams \u00b7 2 units \u00b7 sells ~12')) + '</span></button>' +
    '<button onclick="hub(\'fish\')" ' + (S.silver < 2 ? 'disabled' : '') + '>Buy smoked fish <span class="mut">' + (S.silver < 2 ? '\u2014 purse too light (2 dirhams)' : '\u2014 2 dirhams \u00b7 +30 rations') + '</span></button>' +
    '<button onclick="hub(\'careen\')" ' + (S.silver < 4 ? 'disabled' : '') + '>Beach the ship, seal her seams <span class="mut">' + (S.silver < 4 ? '\u2014 purse too light (4 dirhams)' : '\u2014 4 dirhams \u00b7 hull +25') + '</span></button>' +
    '<button onclick="hub(\'wise\')" ' + (S.silver < 2 ? 'disabled' : '') + '>The wisewoman Ingered ' + (S.silver < 2 ? '<span class="mut">\u2014 purse too light (2 dirhams)</span>' : (anySick ? '<span class="mut">\u2014 2 dirhams \u00b7 heals the sick</span>' : '<span class="mut">\u2014 2 dirhams \u00b7 heals the hurt</span>')) + '</button>' +
    '<button onclick="hub(\'rest\')" ' + (S.flags.rested ? 'disabled' : '') + '>Rest the crew a day ' + (S.flags.rested ? '<span class="mut">\u2014 already rested</span>' : '<span class="mut">\u2014 everyone eats \u00b7 +spirits</span>') + '</button>' +
    '<button onclick="hub(\'feast\')" ' + (S.flags.feasted || S.silver < 2 ? 'disabled' : '') + '>Throw a feast for the crew <span class="mut">' + (S.flags.feasted ? '\u2014 already feasted' : (S.silver < 2 ? '\u2014 purse too light (2 dirhams)' : '\u2014 2 dirhams \u00b7 mead and meat \u00b7 spirits +2')) + '</span></button>' +
    '<p class="hint" style="margin:12px 0 6px"><b>The road forks here.</b> South, the river runs to Holmgard and on to the Greek sea. East, the Volkhov and the Msta corridor run to the Volga: Timerevo, Bulgar, Itil \u2014 and past the delta, by caravan, Baghdad. One season, either way; no keel turns back.</p>' +
    '<button class="primary" onclick="hub(\'castoff2\')">South \u2014 cast off upriver for Holmgard</button>' +
    '<button class="primary" onclick="hub(\'eastroad\')">East \u2014 take the Volga road <span class="mut">\u2014 the Volkhov and the Msta corridor, Timerevo, Bulgar, Itil, and the narrated caravan to Baghdad</span></button>' +
    '<button class="small" onclick="toTitle()">Save &amp; to title</button>' +
    '</div>');
}
function viewEnd() {
  var r = S.result;
  var sc = runScore(r);
  var scn;
  if (S && S.leg === 2 && (r.how === 'sunk' || r.how === 'crewlost' || r.how === 'frozen')) {
    // leg-2 fail art: the river's own wrecks and winters, not the Baltic set
    if (r.how === 'sunk') scn = sceneSVG('riftwreck', 2);
    else if (r.how === 'crewlost') scn = sceneSVG('barloss', 2);
    else scn = sceneSVG('riverice', 2);
  }
  else if (r.how === 'sunk' || r.how === 'crewlost') scn = sceneSVG('storm');
  else if (r.how === 'frozen') scn = villageSVG('ice');
  else if (r.dest === 'Miklagard') scn = '<img class="scene-img" src="' + ART3.miklagard + '" alt=""/>';
  else if (r.dest === 'Praha' || r.dest === 'Truso' || r.dest === 'Jomsborg' || r.dest === 'Dniester' || r.dest === 'Przemy\u015bl' || r.dest === 'Stryi' || r.dest === 'Echim\u0103u\u021bi') scn = villageSVG('market');   // round 61/62: the corridor's landings \u2014 the art pass rides this round (his C9 phasing)
  else if (r.dest === 'Krakov') scn = villageSVG('holmgard');
  else if (r.dest === 'Baghdad') scn = '<img class="scene-img" src="' + ART3.baghdad + '" alt=""/><img class="scene-img" src="' + ART3EV.caravan + '" alt=""/>';   // round 58: the caravan strip rides under the city card (the epilogue's second image, per the brief)
  else if (r.dest === 'Itil') scn = '<img class="scene-img" src="' + ART3.itil + '" alt=""/>';
  else if (r.dest === 'Bulgar') scn = '<img class="scene-img" src="' + ART3.bulgar + '" alt=""/>';
  else if (r.tier === 'seafail') scn = '<img class="scene-img" src="' + ART3.cherson + '" alt=""/>';
  else if (r.dest === 'Holmgard') scn = villageSVG('holmgard');
  else if (r.tier === 'full') scn = villageSVG('full');
  else if (r.tier === 'ice' || r.tier === 'winterover') scn = villageSVG('ice');
  else scn = villageSVG('market');
  var seedNum = ((S.seed || 0) >>> 0) || ((parseSaga(SR.get(KEYS)) || {}).sd || S.rngS);   // round 66 (T11): the saga number rides the seed, never the storage slot
  var aliveN = r.crew.filter(function (c) { return !c.dead; }).length;
  var crew = '<div class="row"><span>Crew</span><span>' + aliveN + ' of ' + r.crew.length + ' alive</span></div>';
  var lost = r.crew.filter(function (c) { return c.dead; }).map(function (c) { return c.name; });
  if (lost.length) crew += '<div class="row"><span>Lost</span><span>' + lost.join(', ') + '</span></div>';
  return '<div class="card">' +
    '<div class="scene' + ((scn.match(/<img/g) || []).length > 1 ? ' duo' : '') + '">' + scn + '</div>' +   // Round 2: fixed-aspect box, except the two-plate Baghdad ending
    '<h2 class="ev-title serif">' + r.title + '</h2>' +
    '<p class="ev-text">' + r.text + '</p>' +
    '<div class="tally">' +
    '<div class="row"><span>Leg\u2019s end</span><span>' + r.dest + '</span></div>' +
    '<div class="row"><span>The saga</span><span>\u2116 ' + seedNum + '</span></div>' +
    '<div class="row"><span>Arrived</span><span>' + (r.how === 'arrived' ? r.date : '\u2014') + '</span></div>' +
    '<div class="row"><span>Days out</span><span>' + r.days + '</span></div>' +
    '<div class="row"><span>Bales wet</span><span>' + r.wet + '</span></div>' +
    crew +
    '<div class="row big"><span>Dirhams earned</span><span>' + r.marks + '</span></div>' +
    '<div class="row"><span>Silver in hand</span><span>' + r.silver + '</span></div>' +
    '<div class="row"><span>Spirits at the end</span><span>' + HMG.moraleLabel(r.morale) + '</span></div>' +
    '</div>' +
    HMG.ledgerHtml(S) +   // round 65: the venture's ledger on every ending card (his F call) - reported, never scored
    '<h3 class="serif" style="margin:14px 0 4px">Score: ' + sc.total + '</h3>' +
    '<p class="mut" style="font-size:13px;margin:0 0 10px">Dirhams \u00d7 100 \u00b7 living crew ' + sc.alive + ' \u00d7 50 \u00b7 days before the convoys \u00d7 25 \u00b7 silver \u00d7 20.</p>' +
    (function () {
      if (!S.scoreSaved) boardSave(S.name);   // every leg\u2019s end scores itself: no forms, no friction
      return '<p class="hint">Scored on the skippers\u2019 board as <b>' + sbEsc(S.name || 'The skipper') + '</b> \u2014 ' + sbEsc(r.dest || 'Aldeigjuborg') + '.</p>';   // the name is the player's own typing — escaped, as on both boards
    })() +
    (function () {   // round 50: the landing\u2019s leaderboard, right where the score lands
      var d = window.sbRankData;
      if (!d || d.g !== (r.dest || 'Aldeigjuborg') || d.s !== sc.total) return '';
      var h = '<div class="tally" style="margin:2px 0 10px"><div class="row big"><span>Among the skippers at ' + sbEsc(d.g) + '</span><span></span></div>';
      d.top.forEach(function (e, i) {
        h += '<div class="row"><span>' + (i + 1) + '. ' + sbEsc(e.n || 'The skipper') + '</span><span>' + (e.s | 0) + '</span></div>';
      });
      if (d.rank > 5) h += '<div class="row"><span>\u2026</span><span></span></div><div class="row"><span style="color:var(--amber)">' + d.rank + '. ' + sbEsc(S.name || 'The skipper') + ' \u2014 this venture</span><span style="color:var(--amber)">' + d.s + '</span></div>';
      h += '<div class="row"><span>Standing</span><span>' + d.rank + ' of ' + d.total + ' logged ventures at ' + sbEsc(d.g) + '</span></div></div>';
      return h;
    })() +
    ((r.how === 'arrived' && S.leg === 1)
      ? '<button class="primary" onclick="toHub()">Continue to Holmgard</button>' +
        '<p class="mut" style="font-size:13px;margin:0 0 10px">The river road is a new venture \u2014 near 15\u201420 days loaded. Fill the pantry and hire hands at the landing before you cast off; a run that ends on the river is scored as it stands.</p>'
      : '') +
    ((r.how === 'arrived' && S.leg === 2 && r.dest === 'Holmgard')
      ? '<button class="primary" onclick="goSouth()">The road does not end here \u2014 south to Miklagard</button>' +
        '<p class="mut" style="font-size:13px;margin:0 0 10px">The third leg is the long one, near 90 days: the Lovat, the Dnieper to Kiev\u2019s June gathering, the rapids to Cherson, the Greek sea. The fleet clears Kiev early in July; whatever you carry now, you carry to Miklagard.</p>'
      : '') +
    (function () { var bh = boardHtml(10); return bh ? '<details class="mut" style="font-size:13px;margin:4px 0 8px"><summary>The skippers\u2019 board \u2014 the top ten</summary>' + bh + '</details>' : ''; })() +
    '<details class="mut" style="font-size:13px;margin:4px 0 8px"><summary>The route taken</summary><div class="scene map" style="margin:8px 0 2px">' + mapSVG(S, true, r.dest) + '</div></details>' +   // round 69: the ending card charts the road home
    '<button class="primary" onclick="newGame()">A new crossing</button>' +
    '<button onclick="newGame(' + seedNum + ')">Retry this fate \u2014 Saga \u2116 ' + seedNum + '</button>' +
    '<button class="small" onclick="toTitle()">To title</button>' +
    '</div>';
}
function viewHub3() {
  if (S.road === 'east') return hubStructure(viewHubE());   // round 57: the east road keeps its own hub cards
  if (S.road === 'truso') return hubStructure(viewHubT());   // round 61: the south road keeps its own hub cards
  if (S.road === 'san') return hubStructure(viewHubS());   // round 62: the San road keeps its own hub cards
  var hub = S.hub || 'holmgard';
  if (S.leg === 3 && (S.sub === 2 || S.sub === 3 || S.sub === 4) && !S.flags['sc3' + S.sub]) farArrival();   // round 53, his call: every arrival scores and boards, once per landing
  var usedH = HMG.holdUsed(S);
  var freeH = HMG.HOLD - usedH;
  var aliveN = S.crew.filter(function (c) { return !c.dead; }).length;
  var m3 = 1 + aliveN + (S.captives || 0);
  var daysOf = Math.floor(S.food / m3);
  var taken = S.crew.map(function (c) { return c.name; });
  var hireable = HMG.HIRES.filter(function (n) { return taken.indexOf(n) < 0; });
  var crewFull = S.crew.filter(function (c) { return !c.dead; }).length >= HMG.MOUTHS - 1;   // ten mouths: hiring replaces the dead, never grows the company
  var sick3 = S.crew.some(function (c) { return !c.dead && c.hp < 2; });   // round 56: the wisewoman's label answers the crew's state
  var names3 = { holmgard: 'Holmgard', gnezdovo: 'Smaleskja \u2014 the smola-tar waystation', kiev: 'Kiev \u2014 the June gathering', cherson: 'Cherson \u2014 the emperor\u2019s gate' };
  var intro3 = {
    holmgard: 'The wharf pays entrusted freight in dirhams \u2014 purse money like any market; your own cargo counts on the settlement tally, scored with the arrival. South of the town the water-road runs to the Greek sea; load the southern venture, for the road is long.',
    gnezdovo: 'The greatest settlement east of the Belt: timber walls over the river, a tar smell on the water, the Krivich traders\u2019 rows. The bank news says the June fleet gathers at Kiev. Caulk, provision, trade or take freight \u2014 the Dnieper runs from here.',
    kiev: 'The bluffs are black with beached keels and the gathering is loud on the sand. The river market is open \u2014 grain, pitch, and quick silver from the fleet merchants for furs or captives. Whatever you carry past here must run the rapids road.',
    cherson: 'Greek brick over the white bluffs, the empire\u2019s patience in the harbour \u2014 the treaties\u2019 ink five years old: no wintering at St Mamas, provisions granted, the fifty-bezant silk cap. The Greek market is open \u2014 wine, oil and silk pay six dirhams a bale at Miklagard. Take the open water while the summons holds.'
  };
  var cast3 = ['Run the Lovat and the portage to Smaleskja', 'Cast off down the Dnieper for Kiev', 'Run the rapids road to Cherson', 'Take the Greek sea for Miklagard'][(S.sub || 1) - 1];
  var gateTxt = '';
  if (hub === 'holmgard' || hub === 'gnezdovo') gateTxt = 'Kiev gates the road: the June fleet clears about ' + HMG.dateStr(HMG.FLEET) + ' \u2014 miss it and you run the rapids alone. The sea closes at Cherson about ' + HMG.dateStr(HMG.SEACLOSE) + '.';
  if (hub === 'kiev') gateTxt = (S.flags.lateFleet ? '<b>The June fleet has sailed.</b> You will run the rapids alone \u2014 watch the hull and your parleys.' : 'The fleet waits a little yet. Do not linger; the summonses at Cherson stop about ' + HMG.dateStr(HMG.SEACLOSE) + '.');
  if (hub === 'cherson') gateTxt = 'The summons holds while the summer light lasts \u2014 about ' + Math.max(0, HMG.SEACLOSE - S.day) + ' days of season left. Past that, the sea closes.';
  var ETA3 = { holmgard: 20, gnezdovo: 15, kiev: 20, cherson: 18 };   // round 53, his ask: measured sims (not pushed hard, one closing sentence)
  gateTxt += ' The water ahead \u2014 average distance ' + ETA3[hub] + ' days.';
  return hubStructure('<div class="card">' +
    '<div class="mapbar"><button class="small" onclick="toggleMap()">' + (showMap ? 'Hide the chart' : 'Show the chart') + '</button></div>' +
    (showMap ? '<div class="scene map">' + mapSVG(S, false) + '</div>' : '') +
    '<div class="scene">' + hub3Img(hub) + '</div>' +
    '<h2 class="ev-title serif">' + names3[hub] + '</h2>' +
    '<p class="ev-text">' + intro3[hub] + '</p>' +
    ((S.flags.hubLift) ? '<p class="hint" style="margin:-6px 0 12px">The sight of the landing lifts the crew \u2014 spirits are up.</p>' : '') +
    '<div class="tally" style="margin:0 0 12px">' +
    '<div class="row"><span>Purse</span><span>' + S.silver + ' dirhams</span></div>' +
    '<div class="row loadrow"><span>Cargo hold</span><span>' + usedH + ' of ' + HMG.HOLD + ' units \u2014 ' + freeH + ' free</span></div>' +
    '<div class="row"><span>Mouths to feed</span><span>' + m3 + ' eat ' + m3 + ' rations a day \u2014 ' + S.food + ' aboard, about ' + daysOf + ' days</span></div>' +
    (function () { var L3 = { gnezdovo: 'Gnezdovo', kiev: 'Kiev', cherson: 'Cherson' }[S.hub]; if (!L3) return ''; var N3 = { Gnezdovo: 'Smaleskja', Kiev: 'Kiev', Cherson: 'Cherson' }[L3]; return ((S.flags.arrivalScore && S.flags.arrivalScore.g === L3) ? '<div class="row"><span>Venture so far \u2014 scored at ' + N3 + '</span><span>' + S.flags.arrivalScore.m + ' dirhams aboard \u00b7 score ' + S.flags.arrivalScore.s + ' on the skippers\' board</span></div>' : '') + ((window.sbRankData && window.sbRankData.g === L3) ? '<div class="row"><span>Among the skippers at ' + N3 + '</span><span>' + window.sbRankData.rank + ' of ' + window.sbRankData.total + ' logged ventures</span></div>' : ''); })() +
    ((hub === 'holmgard' && S.flags.freightPaid2) ? '<div class="row"><span>Freight settled here</span><span>' + S.flags.freightPaid2 + ' bale' + (S.flags.freightPaid2 === 1 ? '' : 's') + ' \u2014 ' + (S.flags.paid2 || 0) + ' dirhams to the purse</span></div>' : '') +   // round 68: the consignment paid at the wharf, shown in plain sight
    ((hub === 'kiev' && S.flags.freightPaid) ? '<div class="row"><span>Freight settled here</span><span>' + S.flags.freightPaid + ' bale' + (S.flags.freightPaid === 1 ? '' : 's') + ' \u2014 ' + (S.flags.paid3 || S.flags.freightPaid * 2) + ' dirhams to the purse</span></div>' : '') +
    ((S.debt > 0) ? '<div class="row"><span>Owed to the Holmgard factor</span><span>' + S.debt + ' dirham' + (S.debt === 1 ? '' : 's') + ' \u2014 paid from the purse at the settlement</span></div>' : '') +   // round 66 (arm D): the credit rides in plain sight, never silently cancelled
    '<div class="row"><span>Loaded</span><span>' + S.furs + ' furs \u00b7 ' + (S.freight || 0) + ' freight \u00b7 ' + S.captives + ' captive' + (S.captives === 1 ? '' : 's') + ((S.greek) ? ' \u00b7 ' + S.greek + ' Greek bale' + (S.greek === 1 ? '' : 's') : '') + ((S.wax) ? ' \u00b7 ' + S.wax + ' wax' : '') + ((S.beads) ? ' \u00b7 ' + S.beads + ' beads' : '') + '</span></div>' +
    '</div>' +
    '<div class="holdbar"><i style="width:' + Math.round(usedH / HMG.HOLD * 100) + '%"></i></div>' +
    '<p class="hint">' + gateTxt + '</p>' +
    '<button onclick="hub3(\'fish\')" ' + (S.silver < 2 ? 'disabled' : '') + '>Buy smoked fish <span class="mut">' + (S.silver < 2 ? '\u2014 purse too light (2 dirhams)' : '\u2014 2 dirhams \u00b7 +30 rations') + '</span></button>' +
    '<button onclick="hub3(\'caulk\')" ' + (S.silver < 4 ? 'disabled' : '') + '>Caulk and seal the hull <span class="mut">' + (S.silver < 4 ? '\u2014 purse too light (4 dirhams)' : '\u2014 4 dirhams \u00b7 hull +25') + '</span></button>' +
    '<button onclick="hub3(\'hire\')" ' + (crewFull || !hireable.length || S.silver < 5 ? 'disabled' : '') + '>Hire a hand <span class="mut">' + (crewFull ? '\u2014 the company is whole (ten mouths)' : (!hireable.length ? '\u2014 no hands left on the bank' : (S.silver < 5 ? '\u2014 purse too light (5 dirhams)' : '\u2014 5 dirhams \u00b7 ' + hireable[0] + ' waits'))) + '</span></button>' +
    ((hub === 'holmgard' || hub === 'gnezdovo')
      ? '<button onclick="hub3(\'freight\')" ' + (freeH < 1 ? 'disabled' : '') + '>Take a merchant\u2019s freight bale <span class="mut">' + (freeH < 1 ? '\u2014 hold full' : '\u2014 free \u00b7 1 unit \u00b7 pays 2 dirhams at Kiev') + '</span></button>'
      : '') +
    ((hub === 'gnezdovo')
      ? '<button onclick="hub3(\'rush3freight\')" ' + (freeH < 1 ? 'disabled' : '') + '>Take Sveinn\u2019s rush bale <span class="mut">' + (freeH < 1 ? '\u2014 hold full' : '\u2014 free \u00b7 1 unit \u00b7 4 dirhams before the fleet (' + HMG.dateStr(HMG.FLEET) + '), 1 after') + '</span></button>'
      : '') +
    ((hub === 'cherson')
      ? '<button onclick="hub3(\'buygreek\')" ' + (S.silver < HMG.driftPrice(S, 'cherson', 3) || freeH < 1 ? 'disabled' : '') + '>Buy a bale of Greek goods <span class="mut">' + (S.silver < HMG.driftPrice(S, 'cherson', 3) ? '\u2014 purse too light (' + HMG.driftPrice(S, 'cherson', 3) + ' dirhams)' : (freeH < 1 ? '\u2014 hold full' : '\u2014 ' + HMG.driftPrice(S, 'cherson', 3) + ' dirhams \u00b7 1 unit \u00b7 pays 6 dirhams at Miklagard' + HMG.driftNote(S, 'cherson'))) + '</span></button>' +
        (S.wax ? '<button onclick="hub3(\'csellwax\')">Sell wax at the Greek market <span class="mut">\u2014 ' + S.wax + ' block' + (S.wax === 1 ? '' : 's') + ' \u00b7 4 dirhams each \u00b7 to the purse</span></button>' : '') +
        (S.beads ? '<button onclick="hub3(\'csellbeads\')">Sell beads at the Greek market <span class="mut">\u2014 ' + S.beads + ' string' + (S.beads === 1 ? '' : 's') + ' \u00b7 2 dirhams each \u00b7 to the purse</span></button>' : '')
      : '') +
    ((hub === 'gnezdovo')   // round 53, his call: the biggest settlement on the road offers the most
      ? '<button onclick="hub3(\'buybread\')" ' + (S.silver < 2 ? 'disabled' : '') + '>Buy bread and dried fish <span class="mut">' + (S.silver < 2 ? '\u2014 purse too light (2 dirhams)' : '\u2014 2 dirhams \u00b7 +20 rations') + '</span></button>' +
        (S.furs ? '<button onclick="hub3(\'gsellfur\')">Sell furs to the smola factor <span class="mut">\u2014 ' + S.furs + ' bale' + (S.furs === 1 ? '' : 's') + ' \u00b7 ' + HMG.driftPrice(S, 'gnezdovo', 2) + ' dirhams each' + HMG.driftNote(S, 'gnezdovo') + ' \u00b7 to the purse</span></button>' : '') +
        (S.captives ? '<button onclick="hub3(\'gsellcap\')">Sell captives to the factor <span class="mut">\u2014 ' + S.captives + ' head \u00b7 4 dirhams each \u00b7 to the purse</span></button>' : '') +
        '<button onclick="hub3(\'gwax\')" ' + (S.silver < 2 || freeH < 1 ? 'disabled' : '') + '>Buy a block of wax <span class="mut">' + (S.silver < 2 ? '\u2014 purse too light (2 dirhams)' : (freeH < 1 ? '\u2014 hold full' : '\u2014 2 dirhams \u00b7 1 unit \u00b7 sells 3 at Kiev, 4 at Cherson')) + '</span></button>'
      : '') +
    ((hub === 'kiev')   // round 55, his call: every hub on the road trades \u2014 the June gathering's market
      ? '<button onclick="hub3(\'kbread\')" ' + (S.silver < 2 ? 'disabled' : '') + '>Buy bread and grain <span class="mut">' + (S.silver < 2 ? '\u2014 purse too light (2 dirhams)' : '\u2014 2 dirhams \u00b7 +25 rations \u00b7 the crew\'s spirits rise') + '</span></button>' +
        (S.furs ? '<button onclick="hub3(\'ksellfur\')">Sell furs to the fleet merchants <span class="mut">\u2014 ' + S.furs + ' bale' + (S.furs === 1 ? '' : 's') + ' \u00b7 ' + HMG.driftPrice(S, 'kiev', 3) + ' dirhams each' + HMG.driftNote(S, 'kiev') + ' \u00b7 to the purse</span></button>' : '') +
        (S.captives ? '<button onclick="hub3(\'ksellcap\')">Sell captives to the fleet merchants <span class="mut">\u2014 ' + S.captives + ' head \u00b7 5 dirhams each \u00b7 to the purse</span></button>' : '') +
        (S.wax ? '<button onclick="hub3(\'ksellwax\')">Sell wax to the fleet merchants <span class="mut">\u2014 ' + S.wax + ' block' + (S.wax === 1 ? '' : 's') + ' \u00b7 3 dirhams each \u00b7 to the purse</span></button>' : '') +
        '<button onclick="hub3(\'kbeads\')" ' + (S.silver < 1 || freeH < 1 ? 'disabled' : '') + '>Buy a string of glass beads <span class="mut">' + (S.silver < 1 ? '\u2014 purse too light (1 dirham)' : (freeH < 1 ? '\u2014 hold full' : '\u2014 1 dirham \u00b7 1 unit \u00b7 sells 2 at Cherson')) + '</span></button>'
      : '') +
    ((hub === 'holmgard')
      ? '<button onclick="hub3(\'buyfur\')" ' + (S.silver < 2 || freeH < 1 ? 'disabled' : '') + '>Buy a fur bale <span class="mut">' + (S.silver < 2 ? '\u2014 purse too light (2 dirhams)' : (freeH < 1 ? '\u2014 hold full' : '\u2014 2 dirhams \u00b7 1 unit \u00b7 pays 5 at Miklagard')) + '</span></button>' +
        '<button onclick="hub3(\'buycap\')" ' + (S.silver < 4 || freeH < 2 ? 'disabled' : '') + '>Take a captive <span class="mut">' + (S.silver < 4 ? '\u2014 purse too light (4 dirhams)' : (freeH < 2 ? '\u2014 hold full' : '\u2014 4 dirhams \u00b7 2 units \u00b7 walks and eats')) + '</span></button>' +
        '<button onclick="hub3(\'creditfur\')" ' + (S.debt > 0 || freeH < 1 ? 'disabled' : '') + '>Take the factor\u2019s credit bale <span class="mut">' + (S.debt > 0 ? '\u2014 one bale\u2019s credit a venture' : (freeH < 1 ? '\u2014 hold full' : '\u2014 free \u00b7 1 fur bale \u00b7 2 dirhams owed at the end \u00b7 reconstructed')) + '</span></button>' +
        ((S.furs - (S.flags.hmgFur || 0)) ? '<button onclick="hub3(\'sellfur\')">Sell the furs to a factor <span class="mut">\u2014 ' + (S.furs - (S.flags.hmgFur || 0)) + ' bale' + ((S.furs - (S.flags.hmgFur || 0)) === 1 ? '' : 's') + ' not bought here \u00b7 ' + HMG.driftPrice(S, 'holmgard', 3) + ' dirhams each' + HMG.driftNote(S, 'holmgard') + ' \u00b7 to the purse</span></button>' : '') +
        ((S.captives - (S.flags.hmgCap || 0)) ? '<button onclick="hub3(\'sellcap\')">Sell the captives to a factor <span class="mut">\u2014 ' + (S.captives - (S.flags.hmgCap || 0)) + ' head not bought here \u00b7 6 dirhams each \u00b7 to the purse</span></button>' : '')
      : '') +
    '<button onclick="hub3(\'wise\')" ' + (S.silver < 2 ? 'disabled' : '') + '>The wisewoman at the landing <span class="mut">' + (S.silver < 2 ? '\u2014 purse too light (2 dirhams)' : (sick3 ? '\u2014 2 dirhams \u00b7 heals the hurt' : '\u2014 2 dirhams \u00b7 no one hurt')) + '</span></button>' +
    '<button onclick="hub3(\'rest\')" ' + (S.flags.rested ? 'disabled' : '') + '>Rest the crew a day <span class="mut">' + (S.flags.rested ? '\u2014 already rested' : '\u2014 everyone eats \u00b7 +spirits \u00b7 the hurt mend') + '</span></button>' +
    '<button onclick="hub3(\'feast\')" ' + (S.flags.feasted || S.silver < 2 ? 'disabled' : '') + '>Throw a feast for the crew <span class="mut">' + (S.flags.feasted ? '\u2014 already feasted' : (S.silver < 2 ? '\u2014 purse too light (2 dirhams)' : '\u2014 2 dirhams \u00b7 spirits +2')) + '</span></button>' +
    '<button class="primary" onclick="hub3(\'castoff3\')">' + cast3 + '</button>' +
    '<button class="small" onclick="toTitle()">Save &amp; to title</button>' +
    '</div>');
}
function viewHubS() {   // round 62: the San road's hub cards \u2014 Krak\u00f3w (the fork), Przemy\u015bl, Stryi, Echim\u0103u\u021bi, the Dniester mouth
  var hub = S.hub || 'krakow';
  var usedH = HMG.holdUsed(S);
  var freeH = HMG.HOLD - usedH;
  var aliveN = S.crew.filter(function (c) { return !c.dead; }).length;
  var m3 = 1 + aliveN + (S.captives || 0);
  var daysOf = Math.floor(S.food / m3);
  var taken = S.crew.map(function (c) { return c.name; });
  var hireable = HMG.HIRES.filter(function (n) { return taken.indexOf(n) < 0; });
  var crewFull = S.crew.filter(function (c) { return !c.dead; }).length >= HMG.MOUTHS - 1;   // ten mouths: hiring replaces the dead, never grows the company
  var sick3 = S.crew.some(function (c) { return !c.dead && c.hp < 2; });
  var namesS = { krakow: 'Krak\u00f3w \u2014 the fork of the roads', przemysl: 'Przemy\u015bl \u2014 the San fort', stryi: 'Stryi \u2014 the upper Dniester', echimauti: 'Echim\u0103u\u021bi \u2014 the merchants\u2019 half', deltadni: 'The Dniester mouth \u2014 the fisher haven' };
  var introS = {
    krakow: 'The Prague road runs west and level; the San road runs south and then it runs over a mountain. The factor\u2019s word for the one who took it: the amber pays all the way to the Greek sea, but the middle of the road is walked, not sailed \u2014 the passes of the Beskids, then the Dniester\u2017s long meanders to the river\u2019s mouth, and the treaty coast beyond to Miklagard. No keel has turned back from it yet in this game: take it or don\u2019t.',
    przemysl: 'A timber fort above the San ford, the upland trade stacked in its yard \u2014 the fort the project\u2019s research pinned as the San road\u2017s gate (the archaeology on file, no 950 attestation claimed for its name). Upland furs are cheap here, bread and smoked fish cheaper, and the bank news is all the pass: teamsters, weather on the crest, and the Dniester running high with the spring.',
    stryi: 'The upper Dniester, where the mountain road finally meets water again: a river landing of reed and net, the current broad and brown and heading the way you must go \u2014 south and east, to the merchants\u2019 half. The cargo re-loads, the backs unclench, and the keel takes the strain again.',
    echimauti: 'The merchants\u2019 half of a middle-Dniester town above the river: two markets, scales of two nations, and a law the river runs on \u2014 a visitor trades by license, one coin of silver for the season\u2019s leave (a design-tuned working of the hub the research pinned; the town is never 950-dated in the telling). With the license the trade opens: amber at five, furs at four, the market\u2019s other ledger at eight a head \u2014 a labeled backprojection, no slave market attested here in 950, the game says so. The mouth lies downstream.',
    deltadni: 'The delta and its fisher towns: the treaty-summer rest stop the Greek sea\u2017s own keels make, and the corridor\u2019s gate to the coast. The bank news: the escort sails when the emperor\u2017s men gather it, the coastal weather holds while the summer light lasts \u2014 and past about ' + HMG.dateStr(HMG.TCOAST) + ' it holds no longer. Take the open water while the summons holds.'
  };
  var castS = ['Up the San for Przemy\u015bl', 'Take the passes for the upper Dniester', 'Run the middle Dniester for Echim\u0103u\u021bi', 'Run the long meander for the mouth', 'Take the Greek sea for Miklagard'][Math.min(4, (S.sub || 1) - 1)];
  var gateTxt = '';
  if (hub === 'krakow') gateTxt = 'The San road in one breath: the San upstream (about 10 days), the passes on foot (about 12), the middle river to Echim\u0103u\u021bi (about 8), the meander to the mouth (about 12), the Greek sea (about 18). The mouth should be made by ' + HMG.dateStr(HMG.TMOUTH) + ' \u2014 make it late and the clean finale is barred; the coast holds to about ' + HMG.dateStr(HMG.TCOAST) + '.';
  if (hub === 'przemysl') gateTxt = 'The passes are the walking leg: the hull is safe ashore, but the food and the backs pay. Furs bought here pay 4 at Echim\u0103u\u021bi, 5 at the Horn.';
  if (hub === 'stryi') gateTxt = 'The current runs your way from here: the middle Dniester downstream to the merchants\u2019 half.';
  if (hub === 'echimauti') gateTxt = (S.flags.eLic ? 'The license holds for the season: the trade is open. ' : 'Without the visiting-merchant license the scales stay shut (3 dirhams, once). ') + 'The mouth waits downstream \u2014 make it by ' + HMG.dateStr(HMG.TMOUTH) + ' (' + Math.max(0, HMG.TMOUTH - S.day) + ' days) or the clean finale is barred.';
  if (hub === 'deltadni') gateTxt = (S.day > HMG.TCOAST) ? '<b>The coast has shut for the year.</b> Casting off now ends the venture at Dniester terms \u2014 sell what you can at the fisher towns, and let it end here.' : 'The treaty coast to Miklagard \u2014 about 18 days. The sea holds to about ' + HMG.dateStr(HMG.TCOAST) + ' (' + Math.max(0, HMG.TCOAST - S.day) + ' days). Past it, the venture ends at Dniester terms.';
  return '<div class="card">' +
    '<div class="mapbar"><button class="small" onclick="toggleMap()">' + (showMap ? 'Hide the chart' : 'Show the chart') + '</button></div>' +
    (showMap ? '<div class="scene map">' + mapSVG(S, false) + '</div>' : '') +
    '<div class="scene">' + hub3Img(hub) + '</div>' +
    '<h2 class="ev-title serif">' + namesS[hub] + '</h2>' +
    '<p class="ev-text">' + introS[hub] + '</p>' +
    ((S.flags.hubLift) ? '<p class="hint" style="margin:-6px 0 12px">The sight of the landing lifts the crew \u2014 spirits are up.</p>' : '') +
    '<div class="tally" style="margin:0 0 12px">' +
    '<div class="row"><span>Purse</span><span>' + S.silver + ' dirhams</span></div>' +
    '<div class="row loadrow"><span>Cargo hold</span><span>' + usedH + ' of ' + HMG.HOLD + ' units \u2014 ' + freeH + ' free</span></div>' +
    '<div class="row"><span>Mouths to feed</span><span>' + m3 + ' eat ' + m3 + ' rations a day \u2014 ' + S.food + ' aboard, about ' + daysOf + ' days</span></div>' +
    ((hub === 'echimauti') ? '<div class="row"><span>Visiting-merchant license</span><span>' + (S.flags.eLic ? 'held \u2014 the trade is open' : 'not held \u2014 the scales stay shut (3 dirhams)') + '</span></div>' : '') +
    ((hub === 'deltadni' && S.flags.sanLate) ? '<div class="row"><span>The mouth was made late</span><span>the clean finale is barred \u2014 the Horn will still take the venture, at Miklagard terms</span></div>' : '') +
    '<div class="row"><span>Loaded</span><span>' + S.furs + ' furs \u00b7 ' + S.captives + ' captive' + (S.captives === 1 ? '' : 's') + ((S.amber) ? ' \u00b7 ' + S.amber + ' amber bale' + (S.amber === 1 ? '' : 's') : '') + '</span></div>' +
    '</div>' +
    '<div class="holdbar"><i style="width:' + Math.round(usedH / HMG.HOLD * 100) + '%"></i></div>' +
    '<p class="hint">' + gateTxt + '</p>' +
    '<button onclick="hub3(\'fish\')" ' + (S.silver < 2 ? 'disabled' : '') + '>Buy smoked fish <span class="mut">' + (S.silver < 2 ? '\u2014 purse too light (2 dirhams)' : '\u2014 2 dirhams \u00b7 +30 rations') + '</span></button>' +
    '<button onclick="hub3(\'caulk\')" ' + (S.silver < 4 ? 'disabled' : '') + '>Caulk and seal the hull <span class="mut">' + (S.silver < 4 ? '\u2014 purse too light (4 dirhams)' : '\u2014 4 dirhams \u00b7 hull +25') + '</span></button>' +
    '<button onclick="hub3(\'hire\')" ' + (crewFull || !hireable.length || S.silver < 5 ? 'disabled' : '') + '>Hire a hand <span class="mut">' + (crewFull ? '\u2014 the company is whole (ten mouths)' : (!hireable.length ? '\u2014 no hands left on the bank' : (S.silver < 5 ? '\u2014 purse too light (5 dirhams)' : '\u2014 5 dirhams \u00b7 ' + hireable[0] + ' waits'))) + '</span></button>' +
    ((hub === 'krakow')
      ? '<button onclick="hub3(\'wcaptive\')" ' + (S.silver < 4 || freeH < 2 ? 'disabled' : '') + '>Take a captive at the hill-fort <span class="mut">' + (S.silver < 4 ? '\u2014 purse too light (4 dirhams)' : (freeH < 2 ? '\u2014 hold full' : '\u2014 4 dirhams \u00b7 2 units \u00b7 the hill-fort\'s trade, a labeled backprojection \u00b7 sells at Praha, Echim\u0103u\u021bi and Miklagard')) + '</span></button>'
      : '') +
    ((hub === 'przemysl')
      ? '<button onclick="hub3(\'pbfur\')" ' + (S.silver < 2 || freeH < 1 ? 'disabled' : '') + '>Buy an upland fur bale <span class="mut">' + (S.silver < 2 ? '\u2014 purse too light (2 dirhams)' : (freeH < 1 ? '\u2014 hold full' : '\u2014 2 dirhams \u00b7 1 unit \u00b7 pays 4 at Echim\u0103u\u021bi, 5 at the Horn')) + '</span></button>' +
        '<button onclick="hub3(\'pbread\')" ' + (S.silver < 2 ? 'disabled' : '') + '>Buy bread and smoked fish <span class="mut">' + (S.silver < 2 ? '\u2014 purse too light (2 dirhams)' : '\u2014 2 dirhams \u00b7 +20 rations') + '</span></button>'
      : '') +
    ((hub === 'stryi')
      ? '<button onclick="hub3(\'sbread\')" ' + (S.silver < 2 ? 'disabled' : '') + '>Buy bread and river fish <span class="mut">' + (S.silver < 2 ? '\u2014 purse too light (2 dirhams)' : '\u2014 2 dirhams \u00b7 +20 rations') + '</span></button>'
      : '') +
    ((hub === 'echimauti') && !S.flags.eLic
      ? '<button onclick="hub3(\'elicense\')" ' + (S.silver < 3 ? 'disabled' : '') + '>Buy the visiting-merchant license <span class="mut">' + (S.silver < 3 ? '\u2014 purse too light (3 dirhams)' : '\u2014 3 dirhams \u00b7 once \u00b7 the hub\u2019s trade opens') + '</span></button>'
      : '') +
    ((hub === 'echimauti') && S.flags.eLic
      ? '<button onclick="hub3(\'efish\')" ' + (S.silver < 2 ? 'disabled' : '') + '>Buy river fish and grain <span class="mut">' + (S.silver < 2 ? '\u2014 purse too light (2 dirhams)' : '\u2014 2 dirhams \u00b7 +30 rations') + '</span></button>' +
        ((S.amber) ? '<button onclick="hub3(\'esellamber\')">Sell the amber to the middle-river merchants <span class="mut">\u2014 ' + S.amber + ' bale' + (S.amber === 1 ? '' : 's') + ' \u00b7 5 dirhams each \u00b7 the Horn pays 8</span></button>' : '') +
        (S.furs ? '<button onclick="hub3(\'esellfur\')">Sell furs at the merchants\u2019 scales <span class="mut">\u2014 ' + S.furs + ' bale' + (S.furs === 1 ? '' : 's') + ' \u00b7 4 dirhams each \u00b7 to the purse</span></button>' : '') +
        (S.captives ? '<button onclick="hub3(\'esellcap\')">Sell captives at the market\u2019s other ledger <span class="mut">\u2014 ' + S.captives + ' head \u00b7 8 dirhams each \u00b7 a labeled backprojection, no market attested here in 950 \u00b7 the sale eats 2 days</span></button>' : '')
      : '') +
    ((hub === 'deltadni')
      ? '<button onclick="hub3(\'dbread\')" ' + (S.silver < 2 ? 'disabled' : '') + '>Buy fish and fresh water <span class="mut">' + (S.silver < 2 ? '\u2014 purse too light (2 dirhams)' : '\u2014 2 dirhams \u00b7 +15 rations') + '</span></button>'
      : '') +
    '<button onclick="hub3(\'wise\')" ' + (S.silver < 2 ? 'disabled' : '') + '>The wisewoman at the landing <span class="mut">' + (S.silver < 2 ? '\u2014 purse too light (2 dirhams)' : (sick3 ? '\u2014 2 dirhams \u00b7 heals the hurt' : '\u2014 2 dirhams \u00b7 no one hurt')) + '</span></button>' +
    '<button onclick="hub3(\'rest\')" ' + (S.flags.rested ? 'disabled' : '') + '>Rest the crew a day <span class="mut">' + (S.flags.rested ? '\u2014 already rested' : '\u2014 everyone eats \u00b7 +spirits \u00b7 the hurt mend') + '</span></button>' +
    '<button onclick="hub3(\'feast\')" ' + (S.flags.feasted || S.silver < 2 ? 'disabled' : '') + '>Throw a feast for the crew <span class="mut">' + (S.flags.feasted ? '\u2014 already feasted' : (S.silver < 2 ? '\u2014 purse too light (2 dirhams)' : '\u2014 2 dirhams \u00b7 spirits +2')) + '</span></button>' +
    '<button class="primary" onclick="hub3(\'castoffS\')">' + castS + '</button>' +
    '<button class="small" onclick="toTitle()">Save &amp; to title</button>' +
    '</div>';
}
function viewHubT() {   // round 61: the south road's hub cards \u2014 Birka, Jomsborg, Truso, Krak\u00f3w, Praha (the corridor brief, phase 1)
  var hub = S.hub || 'birka';
  var usedH = HMG.holdUsed(S);
  var freeH = HMG.HOLD - usedH;
  var aliveN = S.crew.filter(function (c) { return !c.dead; }).length;
  var m3 = 1 + aliveN + (S.captives || 0);
  var daysOf = Math.floor(S.food / m3);
  var taken = S.crew.map(function (c) { return c.name; });
  var hireable = HMG.HIRES.filter(function (n) { return taken.indexOf(n) < 0; });
  var crewFull = S.crew.filter(function (c) { return !c.dead; }).length >= HMG.MOUTHS - 1;   // ten mouths: hiring replaces the dead, never grows the company
  var sick3 = S.crew.some(function (c) { return !c.dead && c.hp < 2; });
  var namesT = { birka: 'Birka \u2014 the fork of the roads', jomsborg: 'Jomsborg \u2014 the camp on the strait', truso: 'Truso \u2014 the amber beach', krakow: 'Krak\u00f3w \u2014 the hill-fort on the Vistula', praha: 'Praha \u2014 the far market' };
  var introT = {
    birka: 'Two ventures ask for your keel, and this is the one you took: no cloth contract \u2014 the amber venture. The factor\u2019s word is simple. South out of the skerries for the great camp on the strait, east along the coast and the lagoons to the amber beach at Truso, raw amber bought there off the sand, then the Vistula warped upstream against her current to the hill-fort at Krak\u00f3w, and the last stretch overland to the far market at Praha. One season, all of it. The factor\u2019s consignment rides free and settles at Truso \u2014 whole if the spring run makes it.',
    jomsborg: 'A strait town of jetties and hall smoke, war-camp and market in the same walls \u2014 the name it goes by here is the saga name; the tollmen and the fisher folk simply call it the town. Mead in the halls, keels on the ways, and the bank news: amber moving east from the beaches, the Vistula running high with the spring, and the far road to the south open as it ever is. The north road\u2019s contract still waits at Birka \u2014 but a keel committed to the south road does not turn back.',
    truso: 'The beach market at the edge of the lagoon: amber in baskets and by the jar, Sambian and Kurish sellers, and the sand itself paying out the sea\u2019s cargo. Raw amber buys cheap here and sells dear at the far market \u2014 the whole venture is that arithmetic, plus the sailing. The Birka factor\u2019s consignment settles at this landing. East of here the Vistula runs upstream to the hill country.',
    krakow: 'The hill-fort stands over a bend of the upper Vistula, and the lord of the hill-fort takes his toll of the ford without asking anyone\u2019s leave \u2014 his men haul the keels through the shallows on the word of the weighers below the hill. The market is grain and meat and salt; the road news is all to the south and west: the Moravian gate, the passes, and the far market beyond them. Sell modest here or carry on \u2014 the far road pays better, and the season\u2019s clock is running. Leave by ' + HMG.dateStr(HMG.TPRAHA) + ' or the venture ends at Krak\u00f3w terms.',
    praha: 'The far market: a town of stone footings and timber above its river, the weighing-house full of buyers who pay in counted silver \u2014 the road\u2019s end and the venture\u2019s settle. Sell what you carry, then settle the venture and let it end here. The market\u2019s dealings are the chroniclers\u2019 silence \u2014 nothing here is written down; the game draws it as it might have run, and says so.'
  };
  var castT = ['Run the open Baltic for Jomsborg', 'Thread the lagoon for Truso', 'Warp up the Vistula for Krak\u00f3w', 'Take the Moravian road for Praha', 'Settle the venture at Praha'][Math.min(4, (S.sub || 1) - 1)];
  var gateTxt = '';
  if (hub === 'birka') gateTxt = 'The amber road in one breath: the Baltic (about 12 days), the lagoon to Truso (about 10), the Vistula upstream (about 25), the Prague road (about 20). The consignment pays whole at Truso only if made by ' + HMG.dateStr(HMG.TSEASON) + ' \u2014 leave Krak\u00f3w by ' + HMG.dateStr(HMG.TPRAHA) + ' or the venture ends at Krak\u00f3w terms.';
  if (hub === 'jomsborg') gateTxt = 'The coast and the barrier beaches east: the lagoon road to Truso, and the amber market at the end of it.';
  if (hub === 'truso') gateTxt = 'Amber buys at 3 dirhams a bale here \u2014 pays 4 at Krak\u00f3w, 7 at Praha (design-tuned). The Vistula upstream is the long pull: 20\u201330 days against her current.';
  if (hub === 'krakow') gateTxt = (S.day > HMG.TPRAHA) ? '<b>The season has died at the hill-fort.</b> Casting off now ends the venture at Krak\u00f3w terms \u2014 sell what you can, and let it end here.' : 'The Moravian gate and the passes \u2014 about 20 days overland to the far market. Leave by ' + HMG.dateStr(HMG.TPRAHA) + ' (' + Math.max(0, HMG.TPRAHA - S.day) + ' days) or the venture ends at Krak\u00f3w terms.';
  if (hub === 'praha') gateTxt = 'The playable road ends here: sell what you carry, then settle the venture and end the run. The sales eat days \u2014 the captive sale eats two.';
  return '<div class="card">' +
    '<div class="mapbar"><button class="small" onclick="toggleMap()">' + (showMap ? 'Hide the chart' : 'Show the chart') + '</button></div>' +
    (showMap ? '<div class="scene map">' + mapSVG(S, false) + '</div>' : '') +
    '<div class="scene">' + hub3Img(hub) + '</div>' +
    '<h2 class="ev-title serif">' + namesT[hub] + '</h2>' +
    '<p class="ev-text">' + introT[hub] + '</p>' +
    ((S.flags.hubLift) ? '<p class="hint" style="margin:-6px 0 12px">The sight of the landing lifts the crew \u2014 spirits are up.</p>' : '') +
    '<div class="tally" style="margin:0 0 12px">' +
    '<div class="row"><span>Purse</span><span>' + S.silver + ' dirhams</span></div>' +
    '<div class="row loadrow"><span>Cargo hold</span><span>' + usedH + ' of ' + HMG.HOLD + ' units \u2014 ' + freeH + ' free</span></div>' +
    '<div class="row"><span>Mouths to feed</span><span>' + m3 + ' eat ' + m3 + ' rations a day \u2014 ' + S.food + ' aboard, about ' + daysOf + ' days</span></div>' +
    ((hub === 'truso' && S.flags.freightPaidT) ? '<div class="row"><span>Consignment settled here</span><span>' + S.flags.freightPaidT + ' bale' + (S.flags.freightPaidT === 1 ? '' : 's') + ' \u2014 ' + S.flags.tPaid + ' dirham' + (S.flags.tPaid === 1 ? '' : 's') + ' to the purse</span></div>' : '') +
    '<div class="row"><span>Loaded</span><span>' + S.furs + ' furs \u00b7 ' + (S.freight || 0) + ' freight \u00b7 ' + S.captives + ' captive' + (S.captives === 1 ? '' : 's') + ((S.amber) ? ' \u00b7 ' + S.amber + ' amber bale' + (S.amber === 1 ? '' : 's') : '') + '</span></div>' +
    '</div>' +
    '<div class="holdbar"><i style="width:' + Math.round(usedH / HMG.HOLD * 100) + '%"></i></div>' +
    '<p class="hint">' + gateTxt + '</p>' +
    '<button onclick="hub3(\'fish\')" ' + (S.silver < 2 ? 'disabled' : '') + '>Buy smoked fish <span class="mut">' + (S.silver < 2 ? '\u2014 purse too light (2 dirhams)' : '\u2014 2 dirhams \u00b7 +30 rations') + '</span></button>' +
    '<button onclick="hub3(\'caulk\')" ' + (S.silver < 4 ? 'disabled' : '') + '>Caulk and seal the hull <span class="mut">' + (S.silver < 4 ? '\u2014 purse too light (4 dirhams)' : '\u2014 4 dirhams \u00b7 hull +25') + '</span></button>' +
    '<button onclick="hub3(\'hire\')" ' + (crewFull || !hireable.length || S.silver < 5 ? 'disabled' : '') + '>Hire a hand <span class="mut">' + (crewFull ? '\u2014 the company is whole (ten mouths)' : (!hireable.length ? '\u2014 no hands left on the bank' : (S.silver < 5 ? '\u2014 purse too light (5 dirhams)' : '\u2014 5 dirhams \u00b7 ' + hireable[0] + ' waits'))) + '</span></button>' +
    ((hub === 'birka')
      ? '<button onclick="hub3(\'tconsign\')" ' + (freeH < 1 ? 'disabled' : '') + '>Take the factor\u2019s consignment bale <span class="mut">' + (freeH < 1 ? '\u2014 hold full' : '\u2014 free \u00b7 1 unit \u00b7 settles at Truso by ' + HMG.dateStr(HMG.TSEASON)) + '</span></button>'
      : '') +
    ((hub === 'jomsborg')
      ? '<button onclick="hub3(\'jmead\')" ' + (S.silver < 2 || S.flags.jMead ? 'disabled' : '') + '>The mead of the war-camp\u2019s hall <span class="mut">' + (S.flags.jMead ? '\u2014 the hall has seen enough of you' : (S.silver < 2 ? '\u2014 purse too light (2 dirhams)' : '\u2014 2 dirhams \u00b7 spirits +2')) + '</span></button>'
      : '') +
    ((hub === 'truso')
      ? '<button onclick="hub3(\'tamber\')" ' + (S.silver < 3 || freeH < 1 ? 'disabled' : '') + '>Buy a bale of raw amber <span class="mut">' + (S.silver < 3 ? '\u2014 purse too light (3 dirhams)' : (freeH < 1 ? '\u2014 hold full' : '\u2014 3 dirhams \u00b7 1 unit \u00b7 pays 4 at Krak\u00f3w, 7 at Praha')) + '</span></button>' +
        '<button onclick="hub3(\'tbread\')" ' + (S.silver < 2 ? 'disabled' : '') + '>Buy bread and smoked fish <span class="mut">' + (S.silver < 2 ? '\u2014 purse too light (2 dirhams)' : '\u2014 2 dirhams \u00b7 +20 rations') + '</span></button>'
      : '') +
    ((hub === 'krakow')
      ? '<button onclick="hub3(\'wbread\')" ' + (S.silver < 2 ? 'disabled' : '') + '>Buy grain and meat <span class="mut">' + (S.silver < 2 ? '\u2014 purse too light (2 dirhams)' : '\u2014 2 dirhams \u00b7 +25 rations \u00b7 the crew\'s spirits rise') + '</span></button>' +
        ((S.amber) ? '<button onclick="hub3(\'wsellamber\')">Sell the amber at the near market <span class="mut">\u2014 ' + S.amber + ' bale' + (S.amber === 1 ? '' : 's') + ' \u00b7 4 dirhams each \u00b7 the far road pays 7</span></button>' : '') +
        (S.furs ? '<button onclick="hub3(\'wsellfur\')">Sell furs to the Vistula factor <span class="mut">\u2014 ' + S.furs + ' bale' + (S.furs === 1 ? '' : 's') + ' \u00b7 3 dirhams each \u00b7 to the purse</span></button>' : '') +
        '<button onclick="hub3(\'sanroad\')">Take the San road \u2014 the Dniester gamble <span class="mut">\u2014 Przemy\u015bl, the passes, Echim\u0103u\u021bi and the Dniester to the Greek sea \u2014 one season, no turning back (his C7 route)</span></button>' +
        '<button onclick="hub3(\'wcaptive\')" ' + (S.silver < 4 || freeH < 2 ? 'disabled' : '') + '>Take a captive at the hill-fort <span class="mut">' + (S.silver < 4 ? '\u2014 purse too light (4 dirhams)' : (freeH < 2 ? '\u2014 hold full' : '\u2014 4 dirhams \u00b7 2 units \u00b7 the hill-fort\'s trade, a labeled backprojection \u00b7 sells at Praha, Echim\u0103u\u021bi and Miklagard')) + '</span></button>'
      : '') +
    ((hub === 'praha')
      ? ((S.amber) ? '<button onclick="hub3(\'psellamber\')">Sell the amber at the weighing-house <span class="mut">\u2014 ' + S.amber + ' bale' + (S.amber === 1 ? '' : 's') + ' \u00b7 7 dirhams each \u00b7 the far road\'s payday</span></button>' : '') +
        (S.furs ? '<button onclick="hub3(\'psellfur\')">Sell furs at the far market <span class="mut">\u2014 ' + S.furs + ' bale' + (S.furs === 1 ? '' : 's') + ' \u00b7 4 dirhams each \u00b7 to the purse</span></button>' : '') +
        (S.captives ? '<button onclick="hub3(\'psellcap\')">Sell captives at the far market <span class="mut">\u2014 ' + S.captives + ' head \u00b7 8 dirhams each \u00b7 a labeled backprojection, no market attested here in 950 \u00b7 the sale eats 2 days</span></button>' : '')
      : '') +
    '<button onclick="hub3(\'wise\')" ' + (S.silver < 2 ? 'disabled' : '') + '>The wisewoman at the landing <span class="mut">' + (S.silver < 2 ? '\u2014 purse too light (2 dirhams)' : (sick3 ? '\u2014 2 dirhams \u00b7 heals the hurt' : '\u2014 2 dirhams \u00b7 no one hurt')) + '</span></button>' +
    '<button onclick="hub3(\'rest\')" ' + (S.flags.rested ? 'disabled' : '') + '>Rest the crew a day <span class="mut">' + (S.flags.rested ? '\u2014 already rested' : '\u2014 everyone eats \u00b7 +spirits \u00b7 the hurt mend') + '</span></button>' +
    '<button onclick="hub3(\'feast\')" ' + (S.flags.feasted || S.silver < 2 ? 'disabled' : '') + '>Throw a feast for the crew <span class="mut">' + (S.flags.feasted ? '\u2014 already feasted' : (S.silver < 2 ? '\u2014 purse too light (2 dirhams)' : '\u2014 2 dirhams \u00b7 spirits +2')) + '</span></button>' +
    '<button class="primary" onclick="hub3(\'castoffT\')">' + castT + '</button>' +
    '<button class="small" onclick="toTitle()">Save &amp; to title</button>' +
    '</div>';
}
function viewHubE() {   // round 57: the east road's hub cards \u2014 the fork, Timerevo, Bulgar, Itil (per the signed brief)
  var hub = S.hub || 'aldeigjuborg';   // round 63: the east road's fork card rides at the lake landing
  var usedH = HMG.holdUsed(S);
  var freeH = HMG.HOLD - usedH;
  var aliveN = S.crew.filter(function (c) { return !c.dead; }).length;
  var m3 = 1 + aliveN + (S.captives || 0);
  var daysOf = Math.floor(S.food / m3);
  var taken = S.crew.map(function (c) { return c.name; });
  var hireable = HMG.HIRES.filter(function (n) { return taken.indexOf(n) < 0; });
  var crewFull = S.crew.filter(function (c) { return !c.dead; }).length >= HMG.MOUTHS - 1;   // ten mouths: hiring replaces the dead, never grows the company
  var sick3 = S.crew.some(function (c) { return !c.dead && c.hp < 2; });
  var namesE = { aldeigjuborg: 'Aldeigjuborg \u2014 the fork of the roads', timerevo: 'Timerevo \u2014 the timber waypoint', bulgar: 'Bulgar \u2014 the market of the Volga', itil: 'Itil \u2014 the khagan\u2019s city' };
  var introE = {
    aldeigjuborg: 'Two roads run out of the lake landing, and this is where they part. The south road runs by the river to Holmgard and on to the Greek sea and Miklagard. The east road runs to the Volga: the Volkhov upstream past the Holmgard booms without a landing, the Msta corridor and its haul-overs, the timber waypoint at Timerevo, the great market at Bulgar, the khagan\u2019s city at Itil \u2014 and past the delta, by caravan, Baghdad, the City of Peace, a road no keel sails whole. One season, either way. The east is the farther reach, and they say the furs pay for the distance.',
    timerevo: 'A timber town above the Msta\u2019s last easy water \u2014 clinker hulls on the ways, smoke off the tar-kilns, Svear and Merya and Slav in the same market rows. This is the corridor\u2019s gate. Freight loads here for Bulgar and pays at the far end; smoked fish and honey are cheap; and the bank news is all Volga \u2014 broad water downstream, the khagan\u2019s riders on the east shore, and the market where the season\u2019s silver is made.',
    bulgar: 'The market of the Volga stands above its riverside \u2014 the tribute town, merchants of four nations trading under the peace, buyers who come to the house over days and haggle by weight, asking their prices in dirhams and some in dinars, the money-changers keeping both scales. Here is the payday: furs by weight at four a bale, captives by head-count at six less the ruler\u2019s tenth \u2014 the one-in-ten law of this market \u2014 and both sales eat days off the season. The elders still tell of the embassy from Baghdad that came up this river a generation back \u2014 the Arab who wrote down how the Rus trade, and pray, and bury their dead \u2014 and the market keeps his book\u2019s ways. Bread and fish for the pots, and the clock: leave by ' + HMG.dateStr(HMG.EBULGAR) + ', or the season dies at the market. Captives sell nowhere past this town.',
    itil: 'A city of felt, and one palace of brick \u2014 the khagan\u2019s Itil, two halves stitched by a bridge of boats, markets and baths, rice and fish, seven judges for the confessions that ride this water, one of them for the Rus and the pagans. In summer the court is absent \u2014 the khagan\u2019s tent is on the steppe \u2014 and you deal with the officials and the merchants\u2019 half, its scales still honest. The delta crossing takes the khagan\u2019s tenth at the gulf: one coin in ten, a bale in ten, counted whole. The bank whisper says keels gather at the gulf, asking leave for the southern water \u2014 and the riders answer that the leave is granted while the tenth is paid, as it has been all their lives. Hold to about ' + HMG.dateStr(HMG.EDELTA) + ': past it, the fleet does not sail this year.'
  };
  var castE = ['Run the Volkhov and the Msta corridor for Timerevo', 'Run the Volga trunk for Bulgar', 'Run the Khazar shore for Itil', 'Pay the tenth and take the delta'][Math.min(3, (S.sub || 1) - 1)];
  var gateTxt = '';
  if (hub === 'aldeigjuborg') gateTxt = 'The east road in one breath: the Volkhov and the corridor (about 24 days), the trunk to Bulgar (about 15), the Khazar shore to Itil (about 12). Leave Bulgar by ' + HMG.dateStr(HMG.EBULGAR) + ' \u2014 the delta holds to about ' + HMG.dateStr(HMG.EDELTA) + '. Baghdad itself is narrated: the playable road ends at Itil.';
  if (hub === 'timerevo') gateTxt = 'The Volga trunk downstream \u2014 broad water, the Kama junction, the khagan\u2019s shore watchers, weather with fetch in it. Freight loaded here settles at Bulgar.';
  if (hub === 'bulgar') gateTxt = (S.day > HMG.EBULGAR) ? '<b>The season has died at the market.</b> Casting off now ends the venture at Bulgar terms \u2014 sell what you can, and let it end here.' : 'The sales eat days: furs at two days a sale, captives at three. Leave by ' + HMG.dateStr(HMG.EBULGAR) + ' (' + Math.max(0, HMG.EBULGAR - S.day) + ' days) or the season dies at the market.';
  if (hub === 'itil') gateTxt = (S.day > HMG.EDELTA) ? '<b>The delta is shut for the year.</b> Casting off now ends the venture at Itil terms \u2014 the fleet does not sail this year.' : 'The tenth at the gulf, then the one choice of the crossing. The delta holds to about ' + HMG.dateStr(HMG.EDELTA) + ' (' + Math.max(0, HMG.EDELTA - S.day) + ' days).';
  return '<div class="card">' +
    '<div class="mapbar"><button class="small" onclick="toggleMap()">' + (showMap ? 'Hide the chart' : 'Show the chart') + '</button></div>' +
    (showMap ? '<div class="scene map">' + mapSVG(S, false) + '</div>' : '') +
    '<div class="scene">' + hub3Img(hub) + '</div>' +
    '<h2 class="ev-title serif">' + namesE[hub] + '</h2>' +
    '<p class="ev-text">' + introE[hub] + '</p>' +
    ((S.flags.hubLift) ? '<p class="hint" style="margin:-6px 0 12px">The sight of the landing lifts the crew \u2014 spirits are up.</p>' : '') +
    '<div class="tally" style="margin:0 0 12px">' +
    '<div class="row"><span>Purse</span><span>' + S.silver + ' dirhams</span></div>' +
    '<div class="row loadrow"><span>Cargo hold</span><span>' + usedH + ' of ' + HMG.HOLD + ' units \u2014 ' + freeH + ' free</span></div>' +
    '<div class="row"><span>Mouths to feed</span><span>' + m3 + ' eat ' + m3 + ' rations a day \u2014 ' + S.food + ' aboard, about ' + daysOf + ' days</span></div>' +
    ((hub === 'bulgar' && S.flags.freightPaidE) ? '<div class="row"><span>Freight settled here</span><span>' + S.flags.freightPaidE + ' bale' + (S.flags.freightPaidE === 1 ? '' : 's') + ' \u2014 ' + (S.flags.paidE || S.flags.freightPaidE * 2) + ' dirhams to the purse</span></div>' : '') +
    ((hub === 'itil') ? '<div class="row"><span>The khagan\u2019s tenth</span><span>one coin in ten, a bale in ten \u2014 counted whole at the gulf crossing</span></div>' : '') +
    '<div class="row"><span>Loaded</span><span>' + S.furs + ' furs \u00b7 ' + (S.freight || 0) + ' freight \u00b7 ' + S.captives + ' captive' + (S.captives === 1 ? '' : 's') + '</span></div>' +
    '</div>' +
    '<div class="holdbar"><i style="width:' + Math.round(usedH / HMG.HOLD * 100) + '%"></i></div>' +
    '<p class="hint">' + gateTxt + '</p>' +
    '<button onclick="hub3(\'fish\')" ' + (S.silver < 2 ? 'disabled' : '') + '>Buy smoked fish <span class="mut">' + (S.silver < 2 ? '\u2014 purse too light (2 dirhams)' : '\u2014 2 dirhams \u00b7 +30 rations') + '</span></button>' +
    '<button onclick="hub3(\'caulk\')" ' + (S.silver < 4 ? 'disabled' : '') + '>Caulk and seal the hull <span class="mut">' + (S.silver < 4 ? '\u2014 purse too light (4 dirhams)' : '\u2014 4 dirhams \u00b7 hull +25') + '</span></button>' +
    '<button onclick="hub3(\'hire\')" ' + (crewFull || !hireable.length || S.silver < 5 ? 'disabled' : '') + '>Hire a hand <span class="mut">' + (crewFull ? '\u2014 the company is whole (ten mouths)' : (!hireable.length ? '\u2014 no hands left on the bank' : (S.silver < 5 ? '\u2014 purse too light (5 dirhams)' : '\u2014 5 dirhams \u00b7 ' + hireable[0] + ' waits'))) + '</span></button>' +
    ((hub === 'aldeigjuborg')
      ? '<button onclick="hub3(\'buyfur\')" ' + (S.silver < 2 || freeH < 1 ? 'disabled' : '') + '>Buy a fur bale <span class="mut">' + (S.silver < 2 ? '\u2014 purse too light (2 dirhams)' : (freeH < 1 ? '\u2014 hold full' : '\u2014 2 dirhams \u00b7 1 unit \u00b7 pays 8 at Baghdad')) + '</span></button>' +
        '<button onclick="hub3(\'buycap\')" ' + (S.silver < 4 || freeH < 2 ? 'disabled' : '') + '>Take a captive <span class="mut">' + (S.silver < 4 ? '\u2014 purse too light (4 dirhams)' : (freeH < 2 ? '\u2014 hold full' : '\u2014 4 dirhams \u00b7 2 units \u00b7 sells at Bulgar, nowhere past')) + '</span></button>' +
        ((S.furs - (S.flags.hmgFur || 0)) ? '<button onclick="hub3(\'sellfur\')">Sell the furs to a factor <span class="mut">\u2014 ' + (S.furs - (S.flags.hmgFur || 0)) + ' bale' + ((S.furs - (S.flags.hmgFur || 0)) === 1 ? '' : 's') + ' not bought here \u00b7 3 dirhams each \u00b7 quick silver</span></button>' : '') +
        ((S.captives - (S.flags.hmgCap || 0)) ? '<button onclick="hub3(\'sellcap\')">Sell the captives to a factor <span class="mut">\u2014 ' + (S.captives - (S.flags.hmgCap || 0)) + ' head not bought here \u00b7 6 dirhams each \u00b7 quick silver</span></button>' : '') +
        (((S.freight || 0) > ((S.flags.eFreight || 0) + (S.flags.rushE || 0)) ? '<p class="mut" style="font-size:13px;margin:0 0 10px">The merchants\u2019 bale in the hold is bound for Kiev \u2014 on the east road it rides unsold, and the contract never pays.</p>' : ''))
      : '') +
    ((hub === 'timerevo')
      ? '<button onclick="hub3(\'thoney\')" ' + (S.silver < HMG.driftPrice(S, 'timerevo', 2) ? 'disabled' : '') + '>Buy honey and bread <span class="mut">' + (S.silver < HMG.driftPrice(S, 'timerevo', 2) ? '\u2014 purse too light (' + HMG.driftPrice(S, 'timerevo', 2) + ' dirhams)' : '\u2014 ' + HMG.driftPrice(S, 'timerevo', 2) + ' dirhams \u00b7 +15 rations \u00b7 spirits rise' + HMG.driftNote(S, 'timerevo')) + '</span></button>' +
        '<button onclick="hub3(\'tfreight\')" ' + (freeH < 1 ? 'disabled' : '') + '>Take a merchant\u2019s freight bale <span class="mut">' + (freeH < 1 ? '\u2014 hold full' : '\u2014 free \u00b7 1 unit \u00b7 pays 2 dirhams at Bulgar') + '</span></button>' +
        '<button onclick="hub3(\'rushEfreight\')" ' + (freeH < 1 ? 'disabled' : '') + '>Take Yaqub\u2019s rush bale <span class="mut">' + (freeH < 1 ? '\u2014 hold full' : '\u2014 free \u00b7 1 unit \u00b7 4 dirhams before the season closes (' + HMG.dateStr(HMG.RUSHE) + '), 1 after') + '</span></button>'
      : '') +
    ((hub === 'bulgar')
      ? '<button onclick="hub3(\'bbread\')" ' + (S.silver < 2 ? 'disabled' : '') + '>Buy bread and dried fish <span class="mut">' + (S.silver < 2 ? '\u2014 purse too light (2 dirhams)' : '\u2014 2 dirhams \u00b7 +25 rations') + '</span></button>' +
        (S.furs ? '<button onclick="hub3(\'bsellfur\')">Sell furs at the market <span class="mut">\u2014 ' + S.furs + ' bale' + (S.furs === 1 ? '' : 's') + ' \u00b7 ' + HMG.driftPrice(S, 'bulgar', 4) + ' dirhams each' + HMG.driftNote(S, 'bulgar') + ' \u00b7 to the purse \u00b7 the sale eats 2 days</span></button>' : '') +
        (S.captives ? '<button onclick="hub3(\'bsellcap\')">Sell captives at the market <span class="mut">\u2014 ' + S.captives + ' head \u00b7 6 dirhams less the ruler\u2019s tenth \u00b7 the sale eats 3 days</span></button>' : '')
      : '') +
    ((hub === 'itil')
      ? '<button onclick="hub3(\'ifish\')" ' + (S.silver < HMG.driftPrice(S, 'itil', 2) ? 'disabled' : '') + '>Buy rice and dried fish <span class="mut">' + (S.silver < HMG.driftPrice(S, 'itil', 2) ? '\u2014 purse too light (' + HMG.driftPrice(S, 'itil', 2) + ' dirhams)' : '\u2014 ' + HMG.driftPrice(S, 'itil', 2) + ' dirhams \u00b7 +30 rations' + HMG.driftNote(S, 'itil')) + '</span></button>' +
        '<button onclick="hub3(\'ibath\')" ' + (S.silver < 2 ? 'disabled' : '') + '>The baths of the city <span class="mut">' + (S.silver < 2 ? '\u2014 purse too light (2 dirhams)' : '\u2014 2 dirhams \u00b7 spirits +2') + '</span></button>'
      : '') +
    '<button onclick="hub3(\'wise\')" ' + (S.silver < 2 ? 'disabled' : '') + '>The wisewoman at the landing <span class="mut">' + (S.silver < 2 ? '\u2014 purse too light (2 dirhams)' : (sick3 ? '\u2014 2 dirhams \u00b7 heals the hurt' : '\u2014 2 dirhams \u00b7 no one hurt')) + '</span></button>' +
    '<button onclick="hub3(\'rest\')" ' + (S.flags.rested ? 'disabled' : '') + '>Rest the crew a day <span class="mut">' + (S.flags.rested ? '\u2014 already rested' : '\u2014 everyone eats \u00b7 +spirits \u00b7 the hurt mend') + '</span></button>' +
    '<button onclick="hub3(\'feast\')" ' + (S.flags.feasted || S.silver < 2 ? 'disabled' : '') + '>Throw a feast for the crew <span class="mut">' + (S.flags.feasted ? '\u2014 already feasted' : (S.silver < 2 ? '\u2014 purse too light (2 dirhams)' : '\u2014 2 dirhams \u00b7 spirits +2')) + '</span></button>' +
    '<button class="primary" onclick="hub3(\'castoffE\')">' + castE + '</button>' +
    '<button class="small" onclick="toTitle()">Save &amp; to title</button>' +
    '</div>';
}
function goSouth() { HMG.begin3(S); save(); render(); }
// round 42: felt answers \u2014 every hub/market action confirms what changed, so a tap is never silent
var toastT = null;
function toast(msg) {
  if (!document.createElement || !document.body) return;   // headless verify harness: silently skip
  var box = document.getElementById('toastbox');
  if (!box) { box = document.createElement('div'); box.id = 'toastbox'; if (box.setAttribute) { box.setAttribute('role', 'status'); box.setAttribute('aria-live', 'polite'); } document.body.appendChild(box); }
  box.innerHTML = '<div>' + msg + '</div>';
  if (toastT) clearTimeout(toastT);
  // Round 1 UX: longer deltas stay up longer (2.4s floor for a short note, ~45ms/char, 6s cap)
  var ms = Math.min(6000, Math.max(2400, 1600 + String(msg).length * 45));
  toastT = setTimeout(function () { box.innerHTML = ''; }, ms);
}
function snap() { return { s: S.silver, d: S.food, h: S.hull, f: S.furs, c: S.captives, g: S.freight || 0, m: S.morale, k: S.greek || 0, am: S.amber || 0, wx: S.wax || 0, bd: S.beads || 0, w: S.crew.filter(function (c) { return !c.dead && c.hp < 2; }).length, x: S.crew.filter(function (c) { return c.dead; }).length }; }   // round 56: the crew's hurt counts in the felt-answer snapshot (round 65: wax and beads ride the snapshot)
function actToast(b) {
  var t = [];
  if (S.silver !== b.s) t.push(((S.silver - b.s > 0) ? '+' : '') + (S.silver - b.s) + ' dirhams');
  if (S.food !== b.d) t.push(((S.food - b.d > 0) ? '+' : '') + (S.food - b.d) + ' rations');
  if (S.hull !== b.h) t.push(((S.hull - b.h > 0) ? '+' : '') + (S.hull - b.h) + ' hull');
  if (S.furs !== b.f) t.push(((S.furs - b.f > 0) ? '+' : '') + (S.furs - b.f) + (S.furs - b.f === 1 ? ' fur' : ' furs'));
  if (S.captives !== b.c) t.push(((S.captives - b.c > 0) ? '+' : '') + (S.captives - b.c) + (S.captives - b.c === 1 ? ' captive' : ' captives'));
  if ((S.freight || 0) !== b.g) t.push((((S.freight || 0) - b.g > 0) ? '+' : '') + ((S.freight || 0) - b.g) + ' freight');
  if ((S.greek || 0) !== b.k) t.push((((S.greek || 0) - b.k > 0) ? '+' : '') + (S.greek || 0) - b.k + ((S.greek || 0) - b.k === 1 ? ' Greek bale' : ' Greek bales'));
  if ((S.amber || 0) !== b.am) t.push((((S.amber || 0) - b.am > 0) ? '+' : '') + ((S.amber || 0) - b.am) + (((S.amber || 0) - b.am === 1 || (S.amber || 0) - b.am === -1) ? ' amber bale' : ' amber bales'));   // Round 1 UX: amber rides the snapshot (buying amber used to toast only the cost)
  if ((S.wax || 0) !== b.wx) t.push((((S.wax || 0) - b.wx > 0) ? '+' : '') + ((S.wax || 0) - b.wx) + ' wax');
  if ((S.beads || 0) !== b.bd) t.push((((S.beads || 0) - b.bd > 0) ? '+' : '') + ((S.beads || 0) - b.bd) + ' beads');
  var nd = S.crew.filter(function (c) { return c.dead; }).length;
  var nw = S.crew.filter(function (c) { return !c.dead && c.hp < 2; }).length;
  if (nd !== b.x) t.push((nd - b.x) === 1 ? 'a man lost' : (nd - b.x) + ' men lost');   // round 56: losses and wounds surface the moment they happen
  if (nw > b.w) t.push((nw - b.w) === 1 ? 'one of the crew hurt' : (nw - b.w) + ' of the crew hurt');
  else if (nw < b.w && nd === b.x) t.push('the hurt seen to');
  if (S.morale !== b.m) t.push('spirits ' + ((S.morale - b.m > 0) ? '+' : '') + (S.morale - b.m));
  if (t.length) toast(t.join(' \u00b7 '));
  // Round 3 juice: the purse/hold answer the tap where the eye already is, not only on the toast
  if (S.silver !== b.s) flashStat(/^(Purse|Provision)/);
  if (S.furs !== b.f || S.captives !== b.c || (S.freight || 0) !== b.g || (S.greek || 0) !== b.k || (S.amber || 0) !== b.am || (S.wax || 0) !== b.wx || (S.beads || 0) !== b.bd) { flashStat(/^Hold/); flashEl('.holdbar'); }
}
function reducedMotion() { try { return !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches); } catch (e) { return false; } }
function flashEl(sel) {
  try {
    if (reducedMotion() || !document.querySelector) return;
    var el = document.querySelector(sel); if (!el || !el.classList) return;
    el.classList.remove('juice-flash'); void el.offsetWidth; el.classList.add('juice-flash');
  } catch (e) {}
}
function flashStat(re) {
  try {
    if (reducedMotion() || !document.querySelectorAll) return;
    var spans = document.querySelectorAll('.stats span');
    for (var i = 0; i < spans.length; i++) if (re.test(spans[i].textContent || '')) { spans[i].classList.remove('juice-flash'); void spans[i].offsetWidth; spans[i].classList.add('juice-flash'); }
    if (/Purse|Provision/.test(re.source)) flashEl('.minihead');
  } catch (e) {}
}
function hub3(a) { if (a !== 'castoff3' && a !== 'castoffE' && a !== 'castoffT' && a !== 'castoffS') keepScroll = true; var _b = snap(); HMG.hub3Act(S, a); save(); render(); actToast(_b); }
// test jumps (round 39, his ask): land mid-road with a full company, an average purse, and the average day for that stage
function jumpTest(kind) {
  newGame();
  S.flags.test = true;   // test runs never touch the skippers' board
  if (kind === 'leg2') {
    S.day = 24; S.silver = 32; S.food = 110; S.hull = 72; S.morale = 6;
    S.furs = 0; S.captives = 0; S.freight = 0;
    S.phase = 'hub';   // the Aldeigjuborg landing (castoff2 sets leg 2)
  } else if (kind === 's1' || kind === 's2' || kind === 's3' || kind === 's4' || kind === 's5') {   // round 62: the San road's test jumps
    var ps = { s1: { day: 68, silver: 30, food: 120 }, s2: { day: 78, silver: 28, food: 110 }, s3: { day: 92, silver: 30, food: 95 }, s4: { day: 101, silver: 34, food: 80 }, s5: { day: 116, silver: 36, food: 65 } }[kind];
    HMG.beginSan(S);
    S.day = ps.day; S.silver = ps.silver; S.food = ps.food; S.hull = 72; S.morale = 6;
    S.sub = parseInt(kind.slice(1), 10); S.hub = HMG.HUBS[S.sub - 1];
  } else if (kind === 't1' || kind === 't2' || kind === 't3' || kind === 't4' || kind === 't5') {   // round 61: the south road's test jumps
    var pt = { t1: { day: 1, silver: 8, food: 140 }, t2: { day: 14, silver: 24, food: 110 }, t3: { day: 30, silver: 26, food: 95 }, t4: { day: 68, silver: 30, food: 70 }, t5: { day: 96, silver: 34, food: 55 } }[kind];
    HMG.beginT(S);
    S.day = pt.day; S.silver = pt.silver; S.food = pt.food; S.hull = 72; S.morale = 6;
    S.sub = parseInt(kind.slice(1), 10); S.hub = HMG.HUBT[S.sub - 1];
  } else if (kind === 'e1' || kind === 'e2' || kind === 'e3' || kind === 'e4') {   // round 57: the east road's test jumps
    var pe = { e1: { day: 24, silver: 32, food: 95 }, e2: { day: 48, silver: 36, food: 80 }, e3: { day: 72, silver: 30, food: 65 }, e4: { day: 102, silver: 24, food: 50 } }[kind];   // round 63: the east jumps re-anchored to the Ladoga start
    HMG.beginEast(S);
    S.day = pe.day; S.silver = pe.silver; S.food = pe.food; S.hull = 72; S.morale = 6;
    S.sub = parseInt(kind.slice(1), 10); S.hub = HMG.HUB3E[S.sub - 1];
  } else {
    var p3 = { 1: { day: 45, silver: 42, food: 95 }, 2: { day: 68, silver: 36, food: 80 }, 3: { day: 88, silver: 30, food: 65 }, 4: { day: 114, silver: 24, food: 50 } }[kind];
    HMG.begin3(S);
    S.day = p3.day; S.silver = p3.silver; S.food = p3.food; S.hull = 72; S.morale = 6;
    S.sub = parseInt(kind, 10); S.hub = HMG.HUB3N[kind - 1];   // numeric: sub was carrying the string kind, which broke arrive3's (done === 2) gates in jumps
  }
  save(); render();
}

// round 69: the travel map — a render-only chart of the road (node positions and ≈day labels are design; the footer says so)
var MAPN = {
  birka: { x: 13.9, y: 7.7, lx: 18.9, ly: 6.9, la: 'start', label: 'Birka' },
  aldeigjuborg: { x: 47.2, y: 8.7, lx: 47.2, ly: 5.3, label: 'Aldeigjuborg' },
  holmgard: { x: 45.4, y: 9.6, lx: 41.9, ly: 11.2, la: 'end', label: 'Holmgard' },   // Round 4: label clear of the knarr at the fork hub,
  gnezdovo: { x: 47.2, y: 16.9, lx: 49.7, ly: 16.1, la: 'start', label: 'Smaleskja' },
  kiev: { x: 43.7, y: 25.3, lx: 46.2, ly: 24.5, la: 'start', label: 'Kiev' },
  cherson: { x: 50.5, y: 36.6, lx: 53, ly: 35.8, la: 'start', label: 'Cherson' },
  miklagard: { x: 40.2, y: 43.6, lx: 37.7, ly: 42.8, la: 'end', label: 'Miklagard' },
  timerevo: { x: 65.2, y: 11.4, lx: 70.2, ly: 19, la: 'start', label: 'Timerevo' },
  bulgar: { x: 86.4, y: 14.9, lx: 86.4, ly: 11.5, label: 'Bulgar' },
  itil: { x: 83.9, y: 33.3, lx: 81.4, ly: 32.5, la: 'end', label: 'Itil' },
  baghdad: { x: 75.7, y: 58.4, lx: 78.2, ly: 57.6, la: 'start', label: 'Baghdad' },
  jomsborg: { x: 7.2, y: 18.7, lx: 4.7, ly: 12.3, la: 'start', label: 'Jomsborg' },
  truso: { x: 18, y: 18.2, lx: 20.5, ly: 17.4, la: 'start', label: 'Truso' },
  krakow: { x: 19.4, y: 26, lx: 19.4, ly: 22.6, label: 'Krak\u00f3w' },
  praha: { x: 6.7, y: 26, lx: 9.2, ly: 30.6, label: 'Praha' },
  przemysl: { x: 25.9, y: 26.6, lx: 25.9, ly: 37.2, label: 'Przemy\u015bl' },
  stryi: { x: 28.4, y: 27.6, lx: 28.4, ly: 24.2, la: 'start', label: 'Stryi' },
  echimauti: { x: 39.9, y: 31.1, lx: 37.4, ly: 32.1, la: 'end', label: 'Echim\u0103u\u021bi' },
  deltadni: { x: 42, y: 33.2, lx: 44.5, ly: 40.8, la: 'start', label: 'The Dniester mouth' },
};
var MAPR = {
  south: { title: 'The river road south', chain: ['birka', 'aldeigjuborg', 'holmgard', 'gnezdovo', 'kiev', 'cherson', 'miklagard'], river: true },
  east: { title: 'The Volga road', chain: ['aldeigjuborg', 'timerevo', 'bulgar', 'itil', 'baghdad'], river: 'itil' },
  truso: { title: 'The amber road', chain: ['birka', 'jomsborg', 'truso', 'krakow', 'praha'], river: true },
  san: { title: 'The San road', chain: ['krakow', 'przemysl', 'stryi', 'echimauti', 'deltadni', 'miklagard'], river: true }
};
var MAPD = {
  'birka>aldeigjuborg': 24, 'aldeigjuborg>holmgard': 21, 'holmgard>gnezdovo': 23, 'gnezdovo>kiev': 20, 'kiev>cherson': 26, 'cherson>miklagard': 18,
  'aldeigjuborg>timerevo': 24, 'timerevo>bulgar': 24, 'bulgar>itil': 30, 'itil>baghdad': 18,
  'birka>jomsborg': 13, 'jomsborg>truso': 16, 'truso>krakow': 38, 'krakow>praha': 28,
  'krakow>przemysl': 10, 'przemysl>stryi': 14, 'stryi>echimauti': 9, 'echimauti>deltadni': 15, 'deltadni>miklagard': 20
};
// round 70: the chart wears his picked art — the honey-vellum plate under the ink, the painted knarr as the marker
var MAPPLATE = 'data:image/jpeg;base64,' +
  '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';
var MAPSHIP = "data:image/png;base64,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";
// round 72: the chart is the world — real coastlines under the ink, blue water, painted trees, towns at their true places
var GEO = "<polygon class=\"geo-sea\" points=\"-1.1,16.7 -0.2,17.8 1.6,18.2 3.9,17.5 5.5,18.5 8,18.4 10.8,18 13.1,16.9 15.9,17.2 16.8,17.7 17.9,17.5 19.3,17.2 20.5,16.6 21.8,15.6 22.3,15 21.6,14 21.8,12.8 26.2,11.9 29.7,10.9 30,9.9 28,9.5 27.4,8.9 29.7,8.1 30.6,7.9 33.3,7.7 38.4,7.8 40.7,7.1 43,7 43.7,6.8 41.4,6.5 37.9,6.4 33.3,6.5 31,6.5 27.6,7.1 26.2,7.3 23.9,6.9 22.8,5.9 22.5,5.7 22.3,4.8 22.5,3.7 22.2,2.3 23.2,0.8 25.1,-0.2 27.6,-1.5 31,-2.1 29.4,-3.5 24.1,-3.7 21.6,-2.7 20.9,-1.4 20.5,0 18.4,0.4 13.6,2.1 12.9,3.5 12.6,5.4 13.8,6.2 16.1,7.6 16.8,8.3 15.6,8.9 14.7,9.5 12.4,10.9 11.7,12.2 11,13.8 9.4,14.1 7.8,15.3 6.4,15.7 3.9,15.8 3.2,15.4 2.9,14.8 2.3,14 2.8,12.6 1.1,11.6 0,10.1 -1.1,9.5\"/>" +
  "<polygon class=\"geo-sea\" points=\"40.6,43.1 39.3,41.7 37.9,39.7 37.7,38.4 39.3,38.3 40.7,37.2 41.6,37 42,35.8 42.3,35.2 42.8,33.7 44,33.2 44.3,32.8 45.7,33.2 46.8,33.4 47,32.8 47.6,32.6 48.3,33.3 49.4,33.5 51,33.6 49.4,33.8 48.5,34 48,35.2 49.9,36.2 50.6,36.6 51.7,37 52.9,36.9 54.9,35.8 56.8,35.7 57.7,35.3 57.6,35 56.3,34.9 54.8,34.9 58,34.9 59.3,34.4 59.8,34.7 61.4,33.3 62.2,32.5 63.2,31.9 63.8,31.6 62.5,31.3 59.5,31.8 58.2,32.4 57,33.1 54.8,33.9 54.7,34.7 59.3,36 60.5,36.3 61.4,36.7 63.7,37.9 65.3,38.8 67.4,39.6 67.9,39.9 69.3,42.3 68.7,42.8 66,43.4 62.8,43.5 58.6,43.5 54.3,41.6 51.7,41.6 48.3,41.7 46,42.6 43.7,43.1\"/>" +
  "<polygon class=\"geo-sea\" points=\"57.9,34.9 59.3,34.4 59.8,34.7 61.4,33.3 62.2,32.5 63.2,31.9 63.8,31.6 62.5,31.3 59.5,31.8 58.2,32.4 57,33.1 54.8,33.9 54.7,34.7\"/>" +
  "<polygon class=\"geo-sea\" points=\"34,45.8 34.7,46.7 36.1,48.6 35.6,50.2 36.6,51.3 36.1,51.8 34.5,52.7 39.1,52.1 44.1,51.6 48.3,52.5 50.6,53.1 54,52.9 55.9,52.1 56.6,52.9 56.1,54.3 56.1,56 55.2,57.4 55.2,58.7 53.6,61.2 52.9,63 -1.1,63 -1.1,40.9 0,40.9 1.1,41.9 6.2,44 9.2,45.5 10.1,47.7 9.5,48.8 11.5,47.5 13.1,45.7 15.9,45.5 14.9,44.9 12.6,43.8 9.4,41.9 6.9,40.7 4.8,38.6 1.8,37 2.3,36 2.3,34.9 3.4,34.5 4.8,34.7 5.5,36 8.5,37.6 11.3,38.8 15.2,40.5 16.1,41.1 18.2,42 17.9,43.6 18.2,44.8 18.4,45.7 21.4,46.9 21.6,48.2 23.2,49.2 23,50.2 24.6,51.7 26.9,52.3 28.5,50.4 29.4,48.8 27.6,47.1 27.1,45.1 27.8,44.4 29.9,43.8 32.2,44 33.8,45.1\"/>" +
  "<polygon class=\"geo-sea\" points=\"34.9,44.9 36.8,45 39.1,44.9 40.9,44.6 41.5,44.1 40.7,43.8 38.4,43.9 36.1,44 34.5,44.2\"/>" +
  "<polygon class=\"geo-sea\" points=\"86.5,43.1 85.2,42 82.7,39.7 83,38.4 80.9,36.6 83.2,34.6 85.4,34.3 86.4,33.1 88.6,32.7 91.2,31.9 93.2,32.4 95.5,32.3 95.9,33.5 95.5,35.3 93.5,35 91.5,35.4 91.4,36.8 89.2,36.6 89.3,37.2 90.6,37.7 91.6,39.5 94.3,40.1 94.7,40.8 94.1,41.6 94.3,42.1 95,43.3 95.2,41.9 97.1,41.4 97.7,42.5 99.4,43.7 97.4,44.3 95.2,43.8 94.7,45.5 96.2,45.6 95.6,46.9 97.4,47.6 97.1,49.6 97.5,51 97.3,51.4 93.7,51.9 90.4,51.6 88.9,50.6 86.7,50.2 85.9,48.8 85.9,47.8 86.7,47.4 87.1,46.7 87.5,45.2 89.4,45 88.7,44.5 87.6,44.4 86.5,43.1\"/>" +
  "<polyline class=\"geo-river\" points=\"40.5,43.3 40.1,43.7 40.5,44.1\"/>" +
  "<polyline class=\"geo-river\" points=\"34.5,44.7 33.9,45.3 34,45.8\"/>" +
  "<polygon class=\"geo-lake\" points=\"42.2,4.4 42.2,4.4 42.2,4.4 42.2,4.3 42.3,4.3 42.4,4.3 42.6,4.4 42.7,4.4 42.7,4.3 42.7,4.3 42.7,4.3 42.8,4.2 42.9,4.2 43,4.2 43,4.2 42.9,4.1 42.9,4.1 43,4.1 43,4 43,4 43.1,4 43.1,4 43.1,3.9 43.1,3.9 43.1,3.9 43.2,3.8 43.6,3.9 43.6,3.9 43.7,3.9 43.7,3.8 43.8,3.8 43.9,3.8 44,3.8 43.9,3.7 43.9,3.7 44.3,3.4 44.5,3.3 44.6,3.4 44.6,3.4 44.6,3.4 44.9,3.5 45,3.5 45,3.6 45.1,3.6 45.2,3.6 45.2,3.6 45.4,3.6 45.4,3.6 45.5,3.6 45.5,3.7 45.6,3.6 45.6,3.6 45.7,3.6 46,3.8 46,3.9 46.2,4 46.2,4 46.3,4 46.3,4 46.3,4 46.3,4 46.4,4 46.6,4.1 46.8,4.2 46.9,4.2 48,4.5 48.3,4.6 48.4,4.7 48.5,4.8 48.5,4.8 48.5,4.8 48.6,4.9 48.6,4.9 48.9,5.1 49,5.2 49,5.3 49.1,5.4 49.2,5.4 49.3,5.5 49.3,5.5 49.2,5.6 49.1,5.8 49,5.9 48.9,5.8 48.8,5.8 48.6,5.7 48.5,5.8 48.5,5.8 48.6,5.9 48.6,5.9 48.7,6 48.6,6.1 48.5,6.1 48.5,6.1 48.5,6.2 48.5,6.3 48.5,6.4 48.3,6.4 48,6.5 47.7,6.5 47.6,6.4 47.3,6.3 46.8,6.3 46.4,6.3 46.2,6.5 46.2,6.5 46.2,6.5 46.2,6.5 46.2,6.5 46.1,6.6 46.1,6.7 46.1,6.8 46.1,6.8 46.1,6.9 46,6.9 45.9,7 45.7,7 45.6,6.9 45.4,6.9 45.2,6.9 45.1,6.9 45,6.9 44.9,6.9 45,6.9 45.2,6.8 45.1,6.7 45.1,6.7 45.1,6.6 45.1,6.5 45.1,6.5 44.9,6.4 44.7,6.3 44.5,5.9 44.4,5.9 44.4,5.9 44.4,5.9 44.3,5.9 44.3,5.8 44.3,5.8 44.2,5.7 44,5.6 43.7,5.6 43.7,5.5 43.7,5.4 43.7,5.4 43.7,5.3 43.7,5.3 43.7,5.2 43.7,5.2 43.6,5.1 43.5,5.1 43.5,5 43.5,5 43.2,4.8 42.8,4.7 42.2,4.5 42.1,4.4\"/>" +
  "<polygon class=\"geo-lake\" points=\"52.6,3.7 53.8,3.1 55.4,2.8 57.7,2.7 59.1,3.1 60.5,3.7 60.9,4.1 60,4.3 58.2,4.2 56.8,4.1 55.9,4.3 54.5,4.3 53.6,4.1 52.4,4.1\"/>" +
  "<polygon class=\"geo-lake\" points=\"14.9,8.1 14.7,8.2 14,8.2 13.7,8.2 13.5,8.2 13.3,8.2 13.1,8 12.8,8 12.4,7.8 12,7.9 11.7,7.8 10.7,7.8 10.4,7.8 10.9,7.8 11.4,7.7 11.7,7.5 11.8,7.6 12.1,7.7 12.3,7.6 12.6,7.7 12.8,7.6 13.5,7.8 13.5,7.6 13.9,7.7 14.2,7.7 14.2,7.6 14.4,7.5 14.5,7.6 14.5,7.7 14.4,7.9 14.6,8 14.9,8\"/>" +
  "<polygon class=\"geo-lake\" points=\"44.9,11.3 45.5,11.6 46.1,11.2 46,10.7 45.4,10.5 44.8,10.8\"/>" +
  "<polygon class=\"geo-lake\" points=\"36.6,10.7 37.5,10.9 38.6,10.5 38.3,9.5 37.2,8.7 36.3,9.3\"/>" +
  "<polygon class=\"geo-isle\" points=\"16,12.2 17,12.6 17.7,11.8 17.5,10.9 16.6,10.1 15.9,10.7 15.6,11.6\"/>" +
  "<polygon class=\"geo-isle\" points=\"12,13.2 12.4,13.2 12.5,12.2 12.2,11.8 11.7,12 11.6,12.8\"/>" +
  "<polygon class=\"geo-isle\" points=\"23.9,10.9 24.8,10.8 25.7,10.4 25.4,9.7 24.4,10 23.8,10.5\"/>" +
  "<polygon class=\"geo-isle\" points=\"25.1,9.2 25.9,9.1 26.2,8.8 25.6,8.6 24.9,8.9\"/>" +
  "<polygon class=\"geo-isle\" points=\"3.8,17.6 4.6,17.5 4.8,17.8 4.3,17.9 3.7,17.8\"/>" +
  "<polygon class=\"geo-isle\" points=\"6.1,18.5 7.2,18.4 8,18.4 7.9,18.1 6.7,18.2 6,18.4\"/>" +
  "<polygon class=\"geo-isle\" points=\"-0.2,15.9 1.6,15.8 2.6,15 2.4,14.1 1.5,14 -0.2,14.3\"/>" +
  "<polygon class=\"geo-isle\" points=\"18.6,6.8 19.8,6.7 19.9,6.1 19,6 18.4,6.4\"/>" +
  "<polygon class=\"geo-isle\" points=\"2.5,49.6 6.9,49.1 9.3,48.9 9.5,49.3 8.5,50.1 4.4,50.4 2.3,50.2\"/>" +
  "<polygon class=\"geo-isle\" points=\"34,54.6 33.7,55.2 30.4,55.4 30.4,55.1 27.6,54.7 28,53.8 29.3,54.5 31.1,54.4 32.8,54.5 32.8,54.9 34,54.6\"/>" +
  "<polygon class=\"geo-isle\" points=\"49.3,54.5 51,54.5 53.1,53.9 51.5,54.7 51.7,55.3 49.4,56.1 48.3,55.8 47.7,55 49,54.9 49.3,54.5\"/>" +
  "<polyline class=\"geo-river\" points=\"48.3,12.2 52.6,14 56.1,14 60.9,10.7 65.2,11.4 67.7,11.1 71.3,12.2 75.9,14 82.3,14.3 86.4,14.9 89.2,20 84.6,20.5 79.3,23.3 77.9,26 75.9,28.7 78.9,31.6 83.9,33.3 82.8,34.1\"/>" +
  "<polyline class=\"geo-river\" points=\"61.6,18.4 63.7,22.9 65.7,25.4 69,26.7 73.6,28.7 72,30.4 64.8,31.6 63,31.8\"/>" +
  "<polyline class=\"geo-river\" points=\"47.1,16.9 43.4,17.4 43.2,18.6 42.5,20.5 43.7,25.3 50.1,27.9 54,29.1 54.3,30.3 52.6,30.8 49.4,32 48.5,32.7 48.3,32.8\"/>" +
  "<polyline class=\"geo-river\" points=\"26.9,27.3 29.9,28.5 32.6,28.9 34.7,29.3 38.6,29.7 39.9,31.1 40.7,31.4 41.6,32.3 42,33.2\"/>" +
  "<polyline class=\"geo-river\" points=\"17.2,26.7 19.3,26 23.4,24.8 21.8,21.8 17.9,21.1 16.3,20.3 16.6,19.4 16.3,17.7\"/>" +
  "<polyline class=\"geo-river\" points=\"25.5,28 26,26.5 25.1,25.6 23.7,24.6\"/>" +
  "<polyline class=\"geo-river\" points=\"47.6,14 43,16.1 40.7,15.5 34.5,14.7 32.2,13.6 29,12.8 28.7,12.2\"/>" +
  "<polyline class=\"geo-river\" points=\"45.5,9.7 46.2,8.9 47.2,8.7 47.6,7.6 47.4,6.7\"/>" +
  "<polyline class=\"geo-river\" points=\"49.2,12.4 45.3,11.8 45.5,11.3\"/>" +
  "<polyline class=\"geo-river\" points=\"50.6,11 52.2,9.9 48.3,10.3 46.2,10.4\"/>" +
  "<polyline class=\"geo-river\" points=\"52.4,4.6 50.8,5.1 49,5\"/>" +
  "<polyline class=\"geo-river\" points=\"45.3,6.7 43.9,6.9 42.5,6.9\"/>" +
  "<polyline class=\"geo-river\" points=\"69,50.4 72.6,52.6 74.3,55.6 75.6,58.5 78.9,60.1 80.5,61.4\"/>" +
  "<polyline class=\"geo-river\" points=\"65.7,54.6 68,56.4 71,57 73.1,58.3 74.7,59.9 75.9,61.4\"/>" +
  "<polyline class=\"geo-river\" points=\"20.8,36.2 21.3,36.3 22.7,36.2 23.1,36.3 24.5,36.9 25.2,36.4 25.8,36.7 25.2,37 25.7,37.3 26.3,38.1 27.2,38 29,38.3 32.3,38.4 33.5,37.9 36.2,37.4 36.5,37.5 37,37.3 37.5,37.2 37.8,37.1 38,37 38,36.8 37.7,36.3 37.9,35.4 38.3,35.1 38.4,34.9 38.7,35 39.2,35.2 39.5,35.3 40.6,35 41.6,35.3\"/>";
var TREETAG = "<use class=\"geo-tree\" href=\"#treeP\" x=\"38.5\" y=\"3.7\"/><use class=\"geo-tree\" href=\"#treeP\" x=\"25.5\" y=\"4.1\"/><use class=\"geo-tree\" href=\"#treeP\" x=\"40.7\" y=\"3.5\"/><use class=\"geo-tree\" href=\"#treeP\" x=\"31.1\" y=\"4.1\"/><use class=\"geo-tree\" href=\"#treeP\" x=\"28.5\" y=\"2.6\"/><use class=\"geo-tree\" href=\"#treeP\" x=\"42.2\" y=\"5.4\"/><use class=\"geo-tree\" href=\"#treeP\" x=\"34.6\" y=\"3.6\"/><use class=\"geo-tree\" href=\"#treeP\" x=\"51.5\" y=\"3.8\"/><use class=\"geo-tree\" href=\"#treeP\" x=\"54.1\" y=\"4.4\"/><use class=\"geo-tree\" href=\"#treeP\" x=\"49.3\" y=\"3\"/><use class=\"geo-tree\" href=\"#treeP\" x=\"45.5\" y=\"1.9\"/><use class=\"geo-tree\" href=\"#treeP\" x=\"57.7\" y=\"4.4\"/><use class=\"geo-tree\" href=\"#treeP\" x=\"54.7\" y=\"6.5\"/><use class=\"geo-tree\" href=\"#treeP\" x=\"76.2\" y=\"8\"/><use class=\"geo-tree\" href=\"#treeP\" x=\"78.2\" y=\"9.8\"/><use class=\"geo-tree\" href=\"#treeP\" x=\"59.6\" y=\"6.6\"/><use class=\"geo-tree\" href=\"#treeP\" x=\"68.6\" y=\"8.4\"/><use class=\"geo-tree\" href=\"#treeP\" x=\"73.9\" y=\"8.1\"/><use class=\"geo-tree\" href=\"#treeP\" x=\"82\" y=\"9.4\"/><use class=\"geo-tree\" href=\"#treeP\" x=\"72.1\" y=\"9.6\"/><use class=\"geo-tree\" href=\"#treeP\" x=\"92.1\" y=\"10.5\"/><use class=\"geo-tree\" href=\"#treeP\" x=\"95\" y=\"12.5\"/><use class=\"geo-tree\" href=\"#treeP\" x=\"90.2\" y=\"15.3\"/><use class=\"geo-tree\" href=\"#treeP\" x=\"84.3\" y=\"8.6\"/><use class=\"geo-tree\" href=\"#treeP\" x=\"88.7\" y=\"9.6\"/><use class=\"geo-tree\" href=\"#treeP\" x=\"91.6\" y=\"13.1\"/><use class=\"geo-tree\" href=\"#treeP\" x=\"10.5\" y=\"7.3\"/><use class=\"geo-tree\" href=\"#treeP\" x=\"6\" y=\"8.4\"/><use class=\"geo-tree\" href=\"#treeP\" x=\"3.9\" y=\"10.5\"/><use class=\"geo-tree\" href=\"#treeP\" x=\"10.8\" y=\"4.6\"/><use class=\"geo-tree\" href=\"#treeP\" x=\"38.3\" y=\"15\"/><use class=\"geo-tree\" href=\"#treeP\" x=\"42.2\" y=\"12.7\"/><use class=\"geo-tree\" href=\"#treeP\" x=\"35.8\" y=\"16.7\"/><use class=\"geo-tree\" href=\"#treeP\" x=\"50.5\" y=\"11.7\"/><use class=\"geo-tree\" href=\"#treeP\" x=\"33.6\" y=\"13.3\"/><use class=\"geo-tree\" href=\"#treeP\" x=\"28.7\" y=\"11.6\"/><use class=\"geo-tree\" href=\"#treeP\" x=\"23.7\" y=\"18.7\"/><use class=\"geo-tree\" href=\"#treeP\" x=\"20.2\" y=\"18.3\"/><use class=\"geo-tree\" href=\"#treeP\" x=\"26.6\" y=\"17.3\"/><use class=\"geo-tree\" href=\"#treeP\" x=\"22.3\" y=\"16.7\"/><use class=\"geo-tree\" href=\"#treeB\" x=\"26.7\" y=\"29.5\"/><use class=\"geo-tree\" href=\"#treeB\" x=\"18.2\" y=\"28.4\"/><use class=\"geo-tree\" href=\"#treeB\" x=\"20.8\" y=\"29.2\"/><use class=\"geo-tree\" href=\"#treeB\" x=\"23.2\" y=\"30.1\"/><use class=\"geo-tree\" href=\"#treeB\" x=\"22.3\" y=\"27.3\"/><use class=\"geo-tree\" href=\"#treeB\" x=\"29.4\" y=\"28.7\"/><use class=\"geo-tree\" href=\"#treeB\" x=\"31.1\" y=\"30.1\"/><use class=\"geo-tree\" href=\"#treeB\" x=\"68.6\" y=\"38.4\"/><use class=\"geo-tree\" href=\"#treeB\" x=\"73.9\" y=\"38.2\"/><use class=\"geo-tree\" href=\"#treeB\" x=\"72.1\" y=\"41\"/><use class=\"geo-tree\" href=\"#treeB\" x=\"78.3\" y=\"41.2\"/><use class=\"geo-tree\" href=\"#treeB\" x=\"71.1\" y=\"36.4\"/><use class=\"geo-tree\" href=\"#treeB\" x=\"77.1\" y=\"38.8\"/>";   // round 72: the painted trees, placed on the forest lands
var PILLOFF = {
  "birka>aldeigjuborg": [6.7, 8.7],
  "gnezdovo>kiev": [-0.7, 1.7],
  "kiev>cherson": [0.3, 0.5],
  "cherson>miklagard": [-4.6, 9.4],
  "aldeigjuborg>timerevo": [0, 2.1],
  "timerevo>bulgar": [-1.1, 1.9],
  "bulgar>itil": [-0.2, 0.9],
  "itil>baghdad": [-0.4, 1.3],
  "birka>jomsborg": [2.3, -6.2],
  "jomsborg>truso": [-4.9, 6.5],
  "krakow>praha": [-1.2, 11.9],
  "stryi>echimauti": [2.3, 0.8],
  "deltadni>miklagard": [-0.5, 0.8]
};   // round 72: the day pills slide clear of names and marks (short hops carry no pill)
var MAPTREEP = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAAAwCAMAAACWlYwtAAABgFBMVEUAAAAzNihHRzJqY1kUExBjXVMpLCJRUjtYWUM2Nyo0NSlFQzVGRDVIRzQ2NipcVkw+QC10bWF6cmZJPCtJRjZtZE06Oi5FRThWU0YkJx4zMyg2NipIRzUhHhpCOCtBMyYZFxMlIx0rKyMoKiFDOClOS0BfYEllUjxpXUxrWEKDem0ODwskJBwnJx8uKyUqKSErLCItLiI+PDI/QDQ+QCxKPzFMPCtGQzdTUz9aWEViTzpgUD5jWEdiU0JtXUp0alp3aVeAblWDcl2Dcl6JeGOOgG0AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB7FRbAAAAYHRSTlMA+vsDCgL9/vuw1VBzzWsF+AgF84z6NDUs9EuFsAmKtyUYdNRuLvf3S/4DIX+LGC9Ntx+ny0PZHtOd+cVmktAtkf3f5OUGAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAl0NqrAAAB7UlEQVR42s1WaXObMBDVigUkEGAbjG87sVPXuZq0OXs31///S5Fk15k6kCDhTLrD8IGZfbz3drVaQghpERVNUiNcQt4xvSycoo+turQOahB2N5x2ylj+P7ElenFugJc8/3Qa8LxOqxzyBhyXVLgKJvYbFGZ9tDalO6QUPN61OhmyaVFQnwKAQJuTIwE6EWOSAgQhWpUaM9ZuM0XhrJqIZINkHDHf1xpgsEndfZ0GhhFVofIhmKKxgqshPEXAvxj3fC64SvU8T9WhzEYp+6Fw0Li4krBkwDtYSuCgcCIj5sM5Y7IIvgZ5CaF4xPSHTNeALnsJeI5Vmsj5i9DnMo2Cei0pSA5GEyT7zAPQ/kFDWSkLEZvMH3ROxKoAOjwQH9DoRO2G17qJ/cYKYH0eqh1qWUPlIWNzn2oJ3qsSNiah7gGfKhSJ4Hk9hVBdRXyu6Ev31QNLgF5vlrlrFcnLAKHIIq2dpvIVQRBAMJ4exUl1DdgVfBAOBlGapj+yr91QdKwukJ3v3ygNd5sjbKLVirDzq/0x3SMyGa0uLfx9e7NPx8ZbyfoHo8V9e59OrO9FbP25kxIuL1aYiaEDzmiR/RTjyWSvuvXOP6jY/OSgNX+FhcQ6fyub3xZWlKQYMXnLlcg4WlWMdEoYujWcfLqJHgHzkBbJrV+dXgAAAABJRU5ErkJggg==";   // round 72: the taiga pine, in the knarr's painted style
var MAPTREEB = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAAA1CAMAAADGWB2eAAABgFBMVEUAAABtaFB6dFhKSDcXFRKCelxaVkNiW0dwaFSNg2JxaFeMfWFjXFNUUT0hHRltZVKHgF5jXEtvZlMkIRxaVkVxZFJcV01iW0xsZFluZlNNSDpWUkNjW0t6c1yAbVctKiNZVEZZVERkXEsbGRUgHRhSTT1YVEZkXlBpXEt4clx6c2R5cmKFc12CeWqKemaPg3FBPjBPSz5TT0FTT0BybGF+dmKCblqBdmIjIBo9PS5DPzVSTj9QTT1RS0FSTkBST0BfWk10cF94cVl2cFp9dmWCb1qAcV6RfGeGc2CShW+Ygmuhj3SijnOjk3oAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB3zKyJAAAAYHRSTlMA/f78DP38/NL9MfkC/hBQ/82NENCrBGgIbdKSUNLzEVWnsSEjtWoqkLcTJdsWNiz8VbDyBEnPUi7/kXKEC0lyMiBzkGywX42rH9G4yiAAAAAAAAAAAAAAAAAAAAAAAADpJ9ygAAACv0lEQVR42s1XaZOiMBSckISEoCAgo3jfjo7j7Nx73/fx///OvgBBrHWCYk3VpvwAH7rT3e+9EE9O/utVOZaAkHK4psI7wnVdcTjNbYp3fY4Q8+q+KKWENDgyDAPB4p3x4cGQGQc4pQnDcDptDw7zIjigqWUnDDHLP1be6AgayKA1y0pNJMvv711YMr6GAKgFImobBi76xTbkHkREZx4CCeCiRjcK0Kg92KeqJOIKAQryHpBpetEyKCgG1A/UJziFN4w0DBPXP1+Q4vyNmhV7NxIGw1AMJjb5QwFBA1E7iy4VAHEm76xqolBPQEaISgs551BQlSWTEs61DHOOMsEZAVWEJsZVfkl0IUIEifAcAxCk+1cxxrsU5PiIp/bdlhEXEQRgPCwIsa3wWQ+oEpqxANwp6KOr+sZ4SmDBUDCAS/yz1vOiRmyz2H8WJRTRgjIyeMT4BcbvoJt1U0XcbrJ1FgKUUT7BTyrA9btbrYL5Ag4Buh2faqo4RNPfkeLp5jGScxx33lYVWGJBrmutACcEnCWPou1+MtMiwmppI7zoSrsxvJYjkD1cTRmGWoLlYjPJOQmwP4rLCGugtRB8ygZg2wGISBS0C6bxrqsmQOJZakD5x63h+4JGCj52E0yyMZPp3TCWwl9eFR+Kjut7vBvHXq0yOYFqCvDNLGg6la2q7/4qk/PLhcnk5gwagCFloD7f9/NE+mLkAd7jvfQcifGD/b9uFYd0Gg1X+BTZvWjakvCwc/BnmgQPcMKGE/L21euZ++Fx/KOhkDW1UaheytwSxMpGZ8fckxy+D4GmrIRbaHTUTQ0UeOMjboSTld3j4nDlWTcI26YoIuUdfIWzCYVOeQLfprTH3ZIMp/3OPbUtu/dFlGMgbsi///r9c3X/rXl4DBV5wopJ8OPP5XqtU9Bs6u/rARwPmu2XzSf/1/DE6y8msicGT1Z8uQAAAABJRU5ErkJggg==";   // round 72: the Carpathian broadleaf
// the set-piece days that iris into their plates (his call: the wipe only on the big events)
var SETPIECE = { thefork: 1, lowwater: 1, portage: 1, lovat: 1, portage3: 1, rapids1: 1, nenasytets: 1, khortytsia: 1, delta: 1, summons: 1, dniester: 1, escort: 1, mesembria: 1, statherios: 1, msta: 1, hauler: 1, kama: 1, judge: 1, lagoon: 1, rumor: 1, cieple: 1, morava: 1, sanford: 1, uzhok: 1, wagons: 1 };
function mapState(s) {
  var road = s.road || 'south';
  if (!MAPR[road]) road = 'south';
  var chain = MAPR[road].chain;
  var frac = Math.max(0, Math.min(100, s.progress || 0)) / 100;
  var idx;
  if (s.phase === 'hub' || s.phase === 'hub3') {
    idx = (s.hub && chain.indexOf(s.hub) >= 0) ? chain.indexOf(s.hub) : (road === 'south' ? (s.leg === 2 ? 1 : 0) : 0);
    frac = 0;
  } else if (road === 'south') {
    idx = s.leg === 1 ? 0 : s.leg === 2 ? 1 : Math.max(2, Math.min(chain.length - 2, (s.sub || 1) + 1));
  } else {
    idx = Math.max(0, Math.min(chain.length - 2, (s.sub || 1) - 1));
  }
  return { road: road, chain: chain, idx: idx, frac: frac };
}
// Round 4 (review): fork honesty. The chart used to default a blank s.road to
// 'south', inking the whole river road to Miklagard and ghosting the east road
// from day 1 — pre-deciding the Aldeigjuborg fork while it was still open.
// mapPlan derives what is travelled, what is current, and which roads are
// still open from leg/road/sub/phase alone (render-only, no save change):
// open branches carry equal dashed ink, only travelled water goes solid, the
// current leg rides amber, and a road ghosts only once its fork is passed.
function mapEdges(rd) { var c = MAPR[rd].chain, out = []; for (var i = 0; i < c.length - 1; i++) out.push(c[i] + '>' + c[i + 1]); return out; }
function mapPlan(s, routeOnly, destLabel) {
  var road = s.road || null, leg = s.leg || 1, sub = s.sub || 1, phase = s.phase || 'day';
  var done = {}, open = {}, cur = null, shipNode = null, title = null, fork = false;
  function markDone(rd, from, to) { var e = mapEdges(rd); for (var i = from; i < to && i < e.length; i++) done[e[i]] = 1; }
  if (routeOnly) {
    var taken = road || 'south'; open[taken] = 1; title = MAPR[taken].title;
    var chain = MAPR[taken].chain, di = chain.length - 1;
    if (destLabel) {
      var want = String(destLabel).toLowerCase().replace(/[^a-z]/g, '');
      for (var i = 0; i < chain.length; i++) if (MAPN[chain[i]].label.toLowerCase().replace(/[^a-z]/g, '') === want) { di = i; break; }
      if (/dniester/.test(String(destLabel).toLowerCase()) && chain.indexOf('deltadni') >= 0) di = chain.indexOf('deltadni');
    }
    if (taken === 'east') done['birka>aldeigjuborg'] = 1;
    if (taken === 'san') markDone('truso', 0, 3);
    markDone(taken, 0, di);   // only the water actually travelled goes solid — the road beyond the landing ghosts
    shipNode = chain[di];
    return { done: done, open: open, cur: null, shipNode: shipNode, title: title, fork: false, frac: 0, roadKey: taken };
  }
  if (phase === 'hub') {   // the Aldeigjuborg landing: south and east both still open, neither inked over the other
    done['birka>aldeigjuborg'] = 1; open.south = 1; open.east = 1; shipNode = 'aldeigjuborg'; fork = true;
  } else if (road === 'east') {
    open.east = 1; done['birka>aldeigjuborg'] = 1;
    var ei = Math.max(0, Math.min(3, sub - 1)); markDone('east', 0, ei);
    cur = mapEdges('east')[ei]; shipNode = MAPR.east.chain[ei];
  } else if (road === 'truso') {
    open.truso = 1;
    var ti = Math.max(0, Math.min(3, sub - 1)); markDone('truso', 0, ti);
    cur = mapEdges('truso')[ti]; shipNode = MAPR.truso.chain[ti];
    if (sub <= 3 || (phase === 'hub3' && s.hub === 'krakow')) open.san = 1;   // the Krakow fork, until the Praha road is taken
    if (phase === 'hub3' && s.hub === 'krakow') fork = true;
  } else if (road === 'san') {
    open.san = 1; markDone('truso', 0, 3);
    var si = Math.max(0, Math.min(4, sub - 1)); markDone('san', 0, si);
    cur = mapEdges('san')[si]; shipNode = MAPR.san.chain[si];
  } else if (leg === 1) {   // the skerry road, the Ladoga fork still ahead: south and east equal
    open.south = 1; open.east = 1; fork = true; shipNode = 'birka';
    if (phase !== 'intro') cur = 'birka>aldeigjuborg';
  } else if (leg === 2) {   // cast off upriver: the east road is behind her now
    open.south = 1; done['birka>aldeigjuborg'] = 1;
    cur = 'aldeigjuborg>holmgard'; shipNode = 'aldeigjuborg';
  } else {   // leg 3, the river road south
    open.south = 1;
    var idx = Math.max(2, Math.min(5, sub + 1)); markDone('south', 0, idx);
    cur = mapEdges('south')[idx]; shipNode = MAPR.south.chain[idx];
  }
  if (!title) title = fork ? 'The fork of the roads' : MAPR[road || 'south'].title;
  var frac = (phase === 'hub' || phase === 'hub3' || phase === 'intro') ? 0 : Math.max(0, Math.min(100, s.progress || 0)) / 100;
  return { done: done, open: open, cur: cur, shipNode: shipNode, title: title, fork: fork, frac: frac, roadKey: Object.keys(open).sort().join('+') };
}
function mapSVG(s, routeOnly, destLabel) {
  var plan = mapPlan(s, routeOnly, destLabel);
  var a = MAPN[plan.shipNode], sx = a.x, sy = a.y, ang = 0, curA = null, curB = null;
  if (plan.cur) {
    var p = plan.cur.split('>'); curA = MAPN[p[0]]; curB = MAPN[p[1]];
    sx = curA.x + (curB.x - curA.x) * plan.frac; sy = curA.y + (curB.y - curA.y) * plan.frac;
    ang = Math.round(Math.atan2(curB.y - curA.y, curB.x - curA.x) * 180 / Math.PI);
  }
  var mir = 'scale(-1,1)';
  if (Math.cos(ang * Math.PI / 180) < 0) { ang += ang > 0 ? -180 : 180; mir = 'scale(1,1)'; }   // round 72: real roads run west too — the knarr mirrors instead of spinning keel-up
  // Round 4 (review): the daily chart crops to the waters around the knarr and
  // the next hub instead of the whole Birka-to-Baghdad world — at phone width
  // Aldeigjuborg and Holmgard sat ~8px apart on the full chart, the fork
  // cluster illegible. Hubs crop wider (the decision view, both branches in
  // frame); the ending card keeps the full-world portrait. Type, ink and
  // glyphs counter-scale by k so they hold their phone size inside the crop.
  var vx = 0, vy = 0, vw = 100, vh = 62;
  if (!routeOnly) {
    var fx = sx, fy = sy;
    if (curA && curB) { fx = (curA.x + curB.x) / 2; fy = (curA.y + curB.y) / 2; }
    vw = (s.phase === 'hub' || s.phase === 'hub3') ? 52 : 40;
    if (curA && curB) vw = Math.max(vw, Math.abs(curB.x - curA.x) + 12, Math.abs(curB.y - curA.y) / 0.62 + 10);
    vw = Math.min(100, vw); vh = vw * 0.62;
    vx = Math.max(0, Math.min(100 - vw, fx - vw / 2));
    vy = Math.max(0, Math.min(62 - vh, fy - vh / 2));
  }
  var k = vw / 100;
  function n2(v) { return Math.round(v * 100) / 100; }
  var h = '<svg class="mapsvg" viewBox="' + n2(vx) + ' ' + n2(vy) + ' ' + n2(vw) + ' ' + n2(vh) + '" style="--ms:' + k + '" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="' + plan.title + '">';
  h += '<image href="' + MAPPLATE + '" x="0" y="0" width="100" height="62" preserveAspectRatio="none"/>';   // round 70: the honey-vellum plate is the ground
  h += GEO;   // round 72: the inked world — real coastlines, lakes and rivers
  h += '<defs><image id="treeP" href="' + MAPTREEP + '" width="' + n2(1.6 * k) + '" height="' + n2(1.2 * k) + '"/><image id="treeB" href="' + MAPTREEB + '" width="' + n2(1.7 * k) + '" height="' + n2(1.4 * k) + '"/></defs>';
  h += TREETAG;   // round 72: painted trees on the forest lands
  h += '<rect x="' + n2(vx + k) + '" y="' + n2(vy + k) + '" width="' + n2(vw - 2 * k) + '" height="' + n2(vh - 2 * k) + '" fill="none" stroke="#4a3220" stroke-width="' + n2(0.8 * k) + '"/>';
  h += '<rect x="' + n2(vx + 2.2 * k) + '" y="' + n2(vy + 2.2 * k) + '" width="' + n2(vw - 4.4 * k) + '" height="' + n2(vh - 4.4 * k) + '" fill="none" stroke="#4a3220" stroke-width="' + n2(0.3 * k) + '"/>';
  // edges in ink order: ghost roads first, then open branches, travelled, current
  var edgeList = [];
  for (var rd in MAPR) {
    var es = mapEdges(rd);
    for (var e = 0; e < es.length; e++) {
      var key = es[e], cls = plan.done[key] ? 'done' : (key === plan.cur ? 'cur' : (plan.open[rd] ? '' : 'ghost'));
      edgeList.push({ key: key, rd: rd, cls: cls });
    }
  }
  ['ghost', '', 'done', 'cur'].forEach(function (pass) {
    edgeList.forEach(function (ed) {
      if (ed.cls !== pass) return;
      var q = ed.key.split('>'), n1 = MAPN[q[0]], n2p = MAPN[q[1]];
      var cls = 'edge' + (ed.cls ? ' ' + ed.cls : '') + (ed.key === 'itil>baghdad' && ed.cls !== 'ghost' ? ' land' : '');
      h += '<line class="' + cls + '" x1="' + n1.x + '" y1="' + n1.y + '" x2="' + n2p.x + '" y2="' + n2p.y + '"/>';
    });
  });
  // day pills ride the open and current hops — the decision-relevant water
  edgeList.forEach(function (ed) {
    if (ed.cls === 'ghost' || ed.cls === 'done') return;
    var q = ed.key.split('>'), n1 = MAPN[q[0]], n2p = MAPN[q[1]];
    var d = MAPD[ed.key];
    if (d && Math.hypot(n2p.x - n1.x, n2p.y - n1.y) >= 9) {   // round 72: pills ride the long hops — the short ones read clean without them
      var mx = (n1.x + n2p.x) / 2, my = (n1.y + n2p.y) / 2 - 3.3;
      var po = PILLOFF[ed.key];
      if (po) { mx += po[0]; my += po[1]; }   // round 72: the solver's slide, clear of names and marks
      if (mx < vx + 5 * k || mx > vx + vw - 5 * k || my < vy + 2.6 * k || my > vy + vh - 2.6 * k) return;   // Round 4: off-crop hops carry no pill fragment
      h += '<g class="epill" transform="translate(' + mx.toFixed(1) + ',' + my.toFixed(1) + ') scale(' + k + ')"><rect x="-4.6" y="-2.1" width="9.2" height="4.2" rx="2.1"/><text y="1.05">\u2248' + d + ' d</text></g>';
    }
  });
  // towns once each: full ink if any open road or travelled water touches them
  var townOpen = {};
  for (var rd2 in MAPR) if (plan.open[rd2]) MAPR[rd2].chain.forEach(function (id) { townOpen[id] = 1; });
  Object.keys(plan.done).forEach(function (key) { key.split('>').forEach(function (id) { townOpen[id] = 1; }); });
  if (plan.cur) plan.cur.split('>').forEach(function (id) { townOpen[id] = 1; });
  townOpen[plan.shipNode] = 1;
  [false, true].forEach(function (wantOpen) {
    Object.keys(MAPN).forEach(function (id) {
      if (!!townOpen[id] !== wantOpen) return;
      var n = MAPN[id], gcls = wantOpen ? '' : ' ghost';
      h += '<g class="town' + gcls + '" transform="translate(' + n.x + ',' + n.y + ') scale(' + k + ')"><path d="M-1.7,1.1 h3.4 v-2 l-1.7,-1.5 l-1.7,1.5 z"/></g>';
      // Round 4: a label whose town is in frame must not clip at the crop edge —
      // flip its anchor to the other side of the town, or clamp it inside.
      var lx = n.lx, ly = n.ly, la = n.la || 'middle';
      var lw = n.label.length * (wantOpen ? 4.1 : 3.4) * k * 0.55;
      var inFrame = n.x >= vx - 2 && n.x <= vx + vw + 2 && n.y >= vy - 2 && n.y <= vy + vh + 2;
      // a label anchored outside the crop is not drawn at all — no clipped
      // fragments of off-chart towns (Praha/Truso/Dniester) at the frame edge
      if (n.lx < vx || n.lx > vx + vw || n.ly < vy || n.ly > vy + vh) return;
      if (inFrame) {
      if (la === 'start' && lx + lw > vx + vw - 0.5 * k && n.x - 2.5 * k - lw >= vx) { la = 'end'; lx = n.x - 2.5 * k; }
      else if (la === 'end' && lx - lw < vx + 0.5 * k && n.x + 2.5 * k + lw <= vx + vw) { la = 'start'; lx = n.x + 2.5 * k; }
      if (la === 'start') lx = Math.min(lx, vx + vw - lw - 0.5 * k);
      else if (la === 'end') lx = Math.max(lx, vx + lw + 0.5 * k);
      else lx = Math.max(vx + lw / 2 + 0.5 * k, Math.min(vx + vw - lw / 2 - 0.5 * k, lx));
      ly = Math.max(vy + 3.4 * k, Math.min(vy + vh - 1.6 * k, ly));
      }
      h += '<text class="nlabel' + gcls + '" x="' + n2(lx) + '" y="' + n2(ly) + '" text-anchor="' + la + '">' + n.label + '</text>';
    });
  });
  h += '<circle class="ring" cx="' + a.x + '" cy="' + a.y + '" r="' + n2(3 * k) + '"/>';
  // Round 3 juice: the knarr actually sails. Markup carries the FINAL transform (harnesses and
  // no-JS-motion readers see the true position); data-from records where she last lay so render()
  // can FLIP her across after the innerHTML swap recreates the node. Long jumps (test jumps,
  // endings, a fresh saga) teleport by design: only a short hop on the same road animates.
  var shipFrom = '';
  if (!routeOnly && lastShip && lastShip.road === plan.roadKey && Math.hypot(sx - lastShip.x, sy - lastShip.y) > 0.05 && Math.hypot(sx - lastShip.x, sy - lastShip.y) <= 15) shipFrom = ' data-from="translate(' + lastShip.x.toFixed(1) + 'px,' + lastShip.y.toFixed(1) + 'px) rotate(' + ang + 'deg)"';
  if (!routeOnly) lastShip = { road: plan.roadKey, x: sx, y: sy };
  h += '<g class="ship" style="transform:translate(' + sx.toFixed(1) + 'px,' + sy.toFixed(1) + 'px) rotate(' + ang + 'deg)"' + shipFrom + '><g class="shipbob">' +
    '<image href="' + MAPSHIP + '" x="' + n2(-3.25 * k) + '" y="' + n2(-3.3 * k) + '" width="' + n2(6.5 * k) + '" height="' + n2(5.96 * k) + '" transform="' + mir + '"/></g></g>';   // round 71: the knarr mirrored, not spun — keel down, bow to the road
  h += '<g transform="translate(' + n2(vx + 5 * k) + ',' + n2(vy + 7.5 * k) + ') scale(' + k + ')"><circle r="3" fill="none" stroke="#4a3220" stroke-width="0.4"/><path d="M0,-2.6 L0.8,0.8 L0,0.2 L-0.8,0.8 Z" fill="#b97a1e"/><text class="nlabel" x="0" y="-3.8" style="font-size:2.6px;stroke-width:1.1px">N</text></g>';
  var barLen = routeOnly ? 12 : 6, barIn = barLen / k;
  h += '<g transform="translate(' + n2(vx + 6 * k) + ',' + n2(vy + vh - 5.5 * k) + ') scale(' + k + ')"><line x1="0" y1="0" x2="' + n2(barIn) + '" y2="0" stroke="#4a3220" stroke-width="0.5"/><line x1="0" y1="-0.8" x2="0" y2="0.8" stroke="#4a3220" stroke-width="0.4"/><line x1="' + n2(barIn) + '" y1="-0.8" x2="' + n2(barIn) + '" y2="0.8" stroke="#4a3220" stroke-width="0.4"/><text class="nlabel" x="' + n2(barIn / 2) + '" y="3" style="font-size:2.4px;stroke-width:1.1px">\u2248 ' + (routeOnly ? 10 : 5) + ' days</text></g>';
  h += '<g transform="translate(' + n2(vx + vw - 20 * k) + ',' + n2(vy + 5.4 * k) + ') scale(' + k + ')"><rect x="-18" y="-2.6" width="36" height="5.2" rx="1.4" fill="#d9c096" stroke="#4a3220" stroke-width="0.4"/><text class="nlabel" x="0" y="1.2" style="font-size:3px;stroke-width:1.1px">' + plan.title + '</text></g>';
  h += '</svg>';
  return h;
}
var showMap = false;
var lastShip = null;   // Round 3 juice: where the knarr last lay on the chart (render-only, never saved)
function toggleMap() { showMap = !showMap; render(); }   // round 69: the hub chart toggle

// Round 1 UX: focus survives the innerHTML swap for keyboard play. Modality is tracked so
// touch/mouse taps never get focus stolen back, and initial load (focus on <body>) is untouched.
var lastModality = '';
if (typeof document !== 'undefined' && document.addEventListener) {
  document.addEventListener('keydown', function () { lastModality = 'keyboard'; }, true);
  document.addEventListener('pointerdown', function () { lastModality = 'pointer'; }, true);
  document.addEventListener('touchstart', function () { lastModality = 'pointer'; }, true);
}
if (typeof window !== 'undefined' && window.addEventListener && typeof document !== 'undefined' && document.body) {
  window.addEventListener('scroll', function () {   // Round 2: mini-header slides in once the top card scrolls away
    document.body.classList.toggle('scrolled', (window.scrollY || 0) > 190);
  }, { passive: true });
}
function captureFocus(app) {
  try {
    var ae = document.activeElement;
    if (!ae || ae === document.body || !app.contains || !app.contains(ae)) return null;
    if (lastModality === 'pointer') return null;
    if (lastModality !== 'keyboard' && ae.matches && !ae.matches(':focus-visible')) return null;
    return { id: ae.id || '', tag: ae.tagName || '',
      onclick: (ae.getAttribute && ae.getAttribute('onclick')) || '',
      text: (ae.textContent || '').replace(/\s+/g, ' ').trim().slice(0, 80) };
  } catch (e) { return null; }
}
function restoreFocus(app, cap) {
  if (!cap || !app.querySelectorAll) return;
  try {
    var els = app.querySelectorAll('button, input, summary, a[href], [tabindex]');
    var pick = null, i, el;
    for (i = 0; i < els.length && !pick; i++) { el = els[i]; if (cap.id && el.id === cap.id) pick = el; }
    for (i = 0; i < els.length && !pick; i++) { el = els[i]; if (cap.onclick && el.getAttribute && el.getAttribute('onclick') === cap.onclick) pick = el; }
    for (i = 0; i < els.length && !pick; i++) { el = els[i]; if (el.tagName === cap.tag && (el.textContent || '').replace(/\s+/g, ' ').trim().slice(0, 80) === cap.text) pick = el; }
    if (!pick) pick = app.querySelector('button.primary') || els[0] || null;   // the control is gone (cast off, day turned): land on the main action, not <body>
    if (pick && pick.focus) { try { pick.focus({ preventScroll: true }); } catch (e2) { pick.focus(); } }
  } catch (e) {}
}

// Round 3 juice helpers. Every step is guarded: headless harnesses (DOM stubs) and
// prefers-reduced-motion both get the final state instantly, exactly as before.
function captureBars(app) {
  try {
    if (!app.querySelectorAll) return null;
    var els = app.querySelectorAll('.bar i, .holdbar i'), out = [];
    for (var i = 0; i < els.length; i++) out.push(els[i].style && els[i].style.width);
    return out;
  } catch (e) { return null; }
}
function juiceAfterRender(app, barFrom, keep) {
  try {
    // Round 5: after the knarr's sail beat, iris into the event. Key-guarded:
    // a stale timer (title, help, next day) never advances the wrong card.
    if (app.querySelector && app.querySelector('.daymap')) {
      var _key = dayStageKey;
      setTimeout(function () { advanceDayStage(_key); }, 3200);   // 2.8s sail + a beat, then the 0.5s transition — the encounter loop is exempt from reduced-motion flattening (his spec 2026-12-28)
    }
    var _rm = reducedMotion();
    if (!app.querySelectorAll) return;
    if (!_rm && app.classList) {   // a new day/hub/title enters; shopping re-renders (keep) stay still
      app.classList.remove('enter');
      if (!keep) { void app.offsetWidth; app.classList.add('enter'); setTimeout(function () { if (app.classList) app.classList.remove('enter'); }, 350); }
    }
    var raf = window.requestAnimationFrame || function (f) { f(); };
    var bars = app.querySelectorAll('.bar i, .holdbar i');
    if (!_rm && barFrom) for (var i = 0; i < bars.length && i < barFrom.length; i++) {
      if (barFrom[i] && bars[i].style && barFrom[i] !== bars[i].style.width) {
        (function (el, from, to) { el.style.width = from; raf(function () { el.style.width = to; }); })(bars[i], barFrom[i], bars[i].style.width);
      }
    }
    var ship = app.querySelector ? app.querySelector('.mapsvg .ship') : null;
    if (ship && ship.getAttribute && ship.getAttribute('data-from')) {
      var toT = ship.style.transform, fromT = ship.getAttribute('data-from');
      ship.style.transition = 'none'; ship.style.transform = fromT; void ship.getBoundingClientRect().width;
      ship.style.transition = '';
      raf(function () { raf(function () { ship.style.transform = toT; }); });   // placing without transition: else the final->from leg reverse-shortens the sail to instant
    }
  } catch (e) {}
}
function render() {
  if (S && S.phase === 'end' && !S.flags.test && !S.flags.journeyDone) { S.flags.journeyDone = true; SR.set('hmg01done', '1'); }   // round 66 (T11): one completed journey unlocks the saga-of-old paste box
  var app = document.getElementById('app');
  var focusCap = captureFocus(app);   // Round 1 UX: remember the keyboard-focused control before the swap
  var barFrom = captureBars(app);   // Round 3 juice: bar widths before the swap, so they can transition to the new ones
  if (S && S.phase !== 'hub' && S.phase !== 'hub3') showMap = false;   // round 69: the chart toggle lives on the hub cards only
  if (inHelp) { app.innerHTML = viewHelp(); restoreFocus(app, focusCap); return; }
  var keep = keepScroll; keepScroll = false;
  var h;
  if (inTitle) h = viewTitle();
  else if (!S) { inTitle = true; h = viewTitle(); }
  else if (S.phase === 'intro') h = '<div style="height:6px"></div>' + viewIntro();
  else if (S.phase === 'day') h = header() + viewDay();
  else if (S.phase === 'market') h = header() + viewMarket();
  else if (S.phase === 'hub') h = header() + viewHub();
  else if (S.phase === 'hub3') h = header() + viewHub3();
  else if (S.phase === 'end') h = header() + viewEnd();
  else { inTitle = true; h = viewTitle(); }
  app.innerHTML = h;
  if (!keep) window.scrollTo(0, 0);   // Round 1 UX: no more blur-on-every-render; keyboard focus is restored below
  juiceAfterRender(app, barFrom, keep);   // Round 3 juice: card enter (view changes only), bars + ship FLIP
  restoreFocus(app, focusCap);
}
if (SR.get(KEY)) loadSlot();   // boot: restore the skippers' board from the save slot
if (typeof navigator !== 'undefined' && navigator.serviceWorker) { try { navigator.serviceWorker.register('./sw.js'); } catch (e) {} }   // offline cache after first load
render();