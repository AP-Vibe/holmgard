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