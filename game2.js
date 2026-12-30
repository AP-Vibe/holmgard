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
var MAPSHIP = 'data:image/png;base64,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';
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
var MAPTREEP = "data:image/png;base64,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";   // round 72: the taiga pine, in the knarr's painted style
var MAPTREEB = "data:image/png;base64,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";   // round 72: the Carpathian broadleaf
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
  h += '<rect x="' + n2(vx + k) + '" y="' + n2(vy + k) + '" width="' + n2(vw - 2 * k) + '" height="' + n2(vh - 2 * k) + '" fill="none" stroke="#4a3b28" stroke-width="' + n2(0.8 * k) + '"/>';
  h += '<rect x="' + n2(vx + 2.2 * k) + '" y="' + n2(vy + 2.2 * k) + '" width="' + n2(vw - 4.4 * k) + '" height="' + n2(vh - 4.4 * k) + '" fill="none" stroke="#4a3b28" stroke-width="' + n2(0.3 * k) + '"/>';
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
  h += '<g transform="translate(' + n2(vx + 5 * k) + ',' + n2(vy + 7.5 * k) + ') scale(' + k + ')"><circle r="3" fill="none" stroke="#4a3b28" stroke-width="0.4"/><path d="M0,-2.6 L0.8,0.8 L0,0.2 L-0.8,0.8 Z" fill="#a06a1f"/><text class="nlabel" x="0" y="-3.8" style="font-size:2.6px;stroke-width:1.1px">N</text></g>';
  var barLen = routeOnly ? 12 : 6, barIn = barLen / k;
  h += '<g transform="translate(' + n2(vx + 6 * k) + ',' + n2(vy + vh - 5.5 * k) + ') scale(' + k + ')"><line x1="0" y1="0" x2="' + n2(barIn) + '" y2="0" stroke="#4a3b28" stroke-width="0.5"/><line x1="0" y1="-0.8" x2="0" y2="0.8" stroke="#4a3b28" stroke-width="0.4"/><line x1="' + n2(barIn) + '" y1="-0.8" x2="' + n2(barIn) + '" y2="0.8" stroke="#4a3b28" stroke-width="0.4"/><text class="nlabel" x="' + n2(barIn / 2) + '" y="3" style="font-size:2.4px;stroke-width:1.1px">\u2248 ' + (routeOnly ? 10 : 5) + ' days</text></g>';
  h += '<g transform="translate(' + n2(vx + vw - 20 * k) + ',' + n2(vy + 5.4 * k) + ') scale(' + k + ')"><rect x="-18" y="-2.6" width="36" height="5.2" rx="1.4" fill="#dcc48d" stroke="#4a3b28" stroke-width="0.4"/><text class="nlabel" x="0" y="1.2" style="font-size:3px;stroke-width:1.1px">' + plan.title + '</text></g>';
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