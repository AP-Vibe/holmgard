function hub3Img(hub) {
  if (hub === 'holmgard') return villageSVG('holmgard');   // the hub the river already has
  if (hub === 'aldeigjuborg') return villageSVG('market');   // round 63: the east road's lake-landing fork card wears the market scene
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
  thefork: 'calm' };
function sceneImg(key) {
  if (!key || !ART[key]) return '';
  return '<img class="scene-img" src="' + ART[key] + '" alt=""/>';
}
function riverImg(id) { return ART2[id] ? '<img class="scene-img" src="' + ART2[id] + '" alt=""/>' : ''; }
function sceneSVG(id, leg) {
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
function chip(c) {
  if (c.dead) return '<span class="chip dead">' + c.name + '</span>';
  return '<span class="chip st' + c.hp + '">' + c.name + '</span>';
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

  return '<div class="top">' +
    '<div class="dayline">Day ' + S.day + ' \u2014 ' + HMG.dateStr(S.day) + ' 950 \u00b7 ' + legName + '</div>' +
    '<div class="stats">' +
    '<span>Rations <b>' + S.food + '</b></span>' +
    cargo +
    '<span>Hull <b>' + hullWord(S.hull) + '</b></span>' +
    '<span>Spirits <b>' + HMG.moraleLabel(S.morale) + '</b></span>' +
    '</div>' +
    '<div class="bar"><i style="width:' + S.progress + '%"></i></div>' +
    '<div class="chips">' + S.crew.map(chip).join('') + '</div>' +
    '</div>';
}
function viewTitle() {
  var saved = SR.get(KEY);
  var seed = SR.get(KEYS);
  var ps = parseSaga(seed);   // round 66 (T11): the seed carries the build's tag \u2014 an older telling's number is shown, never re-read
  var b = '<div class="logo serif">HOLMGARD <b>AND BEYOND</b></div>' +
    '<div class="sub">0.4 \u2014 The Road to Miklagard \u00b7 950</div>' +
    '<div class="card"><p class="hint center">Prototype: the skerry crossing out of Birka to the lake landing at Aldeigjuborg, and at the landing the road forks \u2014 south by the river to Holmgard and the Greek sea to Miklagard, or east on the Volga venture: the Volkhov and the Msta corridor, Timerevo, Bulgar, Itil, and the narrated caravan to Baghdad.</p>';
  b += '<button class="primary" onclick="newGame()">A new crossing</button>';
  b += '<button class="small" onclick="showHelp(\'title\')">How to play</button>';
  if (ps && ps.tag === SAGATAG) b += '<button onclick="newGame(' + ps.sd + ')">Retry the same fate \u2014 Saga \u2116 ' + ps.sd + '</button>';
  else if (seed) b += '<p class="mut" style="font-size:13px;margin:6px 0 0">Saga \u2116 ' + (/^\d{1,10}$/.test(String(seed).trim()) ? seed : '?') + ' belongs to an older telling \u2014 it will not be read again.</p>';
  if (SR.get('hmg01done')) b +=   // round 66 (T11): after one completed journey, the saga of old can be heard by number
    '<div style="margin-top:10px"><p class="hint center" style="margin:0 0 6px">Hear the saga of old \u2014 paste a number, walk its road again:</p>' +
    '<div style="display:flex;gap:6px"><input id="sagain" placeholder="Saga \u2116" style="flex:1;padding:8px;border:1px solid #3a4149;background:#14181d;color:#e8e0d0;border-radius:6px" />' +
    '<button class="small" onclick="sagaGo()">Hear it</button></div></div>';
  if (saved) {
    var st = loadSlot();
    if (st && st.phase && st.phase !== 'end') b += '<button onclick="resumeGame()">Resume the crossing \u2014 Day ' + st.day + '</button>';
  }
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
function resumeGame() {
  var st = SR.get(KEY) ? loadSlot() : null;
  if (!st || !st.phase) { newGame(); return; }
  S = st;
  inTitle = false;
  render();
}
function viewIntro() {
  var crew = S.crew.map(function (c) { return c.name + ', ' + c.role; }).join(' \u00b7 ');
  return '<div class="logo serif">HOLMGARD <b>AND BEYOND</b></div>' +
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
    '<input id="skippername" class="boardinput" placeholder="Skipper\u2019s name (for the skippers\u2019 board)" maxlength="18" value="' + (SR.get('hmg01name') || '').replace(/"/g, '&quot;') + '"/>' +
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
function choose(i) { var _b = snap(); HMG.applyChoice(S, i); save(); render(); actToast(_b); }   // round 56: a choice is never silent \u2014 wounds and losses answer on the toast
function mkt(a) { if (a !== 'castoff') keepScroll = true; var _b = snap(); HMG.marketAct(S, a); save(); render(); actToast(_b); }
function viewDay() {
  var ev = HMG.currentEvent(S);
  var btns = ev.options.map(function (o, i) { return '<button onclick="choose(' + i + ')">' + o + '</button>'; }).join('');
  return '<div class="card">' +
    '<div class="scene map' + (SETPIECE[ev.id] ? ' iris' : '') + '">' + (SETPIECE[ev.id] ? sceneSVG(ev.id, S.leg) : mapSVG(S, false)) + '</div>' +   // round 69: the chart is the day scene; set pieces iris into their plates
    '<h2 class="ev-title serif">' + ev.title + '</h2>' +
    '<p class="ev-text">' + ev.text + '</p>' +
    btns +
    '<button class="small" onclick="toTitle()">Save &amp; to title</button>' +
    '</div>';
}
function viewMarket() {
  var anySick = S.crew.some(function (c) { return !c.dead && c.hp < 2; });
  var done = '';
  return '<div class="card">' +
    '<div class="scene">' + villageSVG('market') + '</div>' +
    '<h2 class="ev-title serif">A Chud fishing village</h2>' +
    '<p class="ev-text">Drying racks, dogfish smoke, a sheltered bay. They will trade \u2014 the season does not wait.</p>' +
    '<button onclick="mkt(\'fish\')" ' + (S.silver < 2 ? 'disabled' : '') + '>Buy smoked fish <span class="mut">' + (S.silver < 2 ? '\u2014 purse too light (2 dirhams)' : '\u2014 2 dirhams \u00b7 +30 rations') + '</span></button>' +
    '<button onclick="mkt(\'careen\')" ' + (S.silver < 4 ? 'disabled' : '') + '>Beach the ship, seal her seams <span class="mut">' + (S.silver < 4 ? '\u2014 purse too light (4 dirhams)' : '\u2014 4 dirhams \u00b7 hull +25') + '</span></button>' +
    '<button onclick="mkt(\'wise\')" ' + (S.silver < 2 ? 'disabled' : '') + '>The wisewoman Ingered ' + (S.silver < 2 ? '<span class="mut">\u2014 purse too light (2 dirhams)</span>' : (anySick ? '<span class="mut">\u2014 2 dirhams \u00b7 heals the sick</span>' : '<span class="mut">\u2014 2 dirhams \u00b7 heals the hurt</span>')) + '</button>' +
    '<button onclick="mkt(\'rest\')" ' + (S.flags.rested ? 'disabled' : '') + '>Rest the crew a day ' + (S.flags.rested ? '<span class="mut">\u2014 already rested</span>' : '<span class="mut">\u2014 everyone eats \u00b7 no sailing \u00b7 +spirits</span>') + '</button>' +
    '<button class="primary" onclick="mkt(\'castoff\')">Cast off</button>' +
    '<button class="small" onclick="toTitle()">Save &amp; to title</button>' +
    '</div>';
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
  var anySick = S.crew.some(function (c) { return !c.dead && c.hp < 2; });
  return '<div class="card">' +
    '<div class="mapbar"><button class="small" onclick="toggleMap()">' + (showMap ? 'Hide the chart' : 'Show the chart') + '</button></div>' +
    (showMap ? '<div class="scene map">' + mapSVG(S, false) + '</div>' : '') +
    '<div class="scene">' + villageSVG('market') + '</div>' +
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
    '<button onclick="hub(\'hire\')" ' + (!hireable.length || S.silver < 5 ? 'disabled' : '') + '>Hire a hand <span class="mut">' + (!hireable.length ? '\u2014 no hands left on the beach' : (S.silver < 5 ? '\u2014 purse too light (5 dirhams)' : '\u2014 5 dirhams \u00b7 ' + hireable[0] + ' waits on the beach')) + '</span></button>' +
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
    '</div>';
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
    '<div class="scene">' + scn + '</div>' +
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
      return '<p class="hint">Scored on the skippers\u2019 board as <b>' + (S.name || 'The skipper') + '</b> \u2014 ' + (r.dest || 'Aldeigjuborg') + '.</p>';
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
  if (S.road === 'east') return viewHubE();   // round 57: the east road keeps its own hub cards
  if (S.road === 'truso') return viewHubT();   // round 61: the south road keeps its own hub cards
  if (S.road === 'san') return viewHubS();   // round 62: the San road keeps its own hub cards
  var hub = S.hub || 'holmgard';
  if (S.leg === 3 && (S.sub === 2 || S.sub === 3 || S.sub === 4) && !S.flags['sc3' + S.sub]) farArrival();   // round 53, his call: every arrival scores and boards, once per landing
  var usedH = HMG.holdUsed(S);
  var freeH = HMG.HOLD - usedH;
  var aliveN = S.crew.filter(function (c) { return !c.dead; }).length;
  var m3 = 1 + aliveN + (S.captives || 0);
  var daysOf = Math.floor(S.food / m3);
  var taken = S.crew.map(function (c) { return c.name; });
  var hireable = HMG.HIRES.filter(function (n) { return taken.indexOf(n) < 0; });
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
  return '<div class="card">' +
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
    '<button onclick="hub3(\'hire\')" ' + (!hireable.length || S.silver < 5 ? 'disabled' : '') + '>Hire a hand <span class="mut">' + (!hireable.length ? '\u2014 no hands left on the bank' : (S.silver < 5 ? '\u2014 purse too light (5 dirhams)' : '\u2014 5 dirhams \u00b7 ' + hireable[0] + ' waits')) + '</span></button>' +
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
    '</div>';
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
    '<button onclick="hub3(\'hire\')" ' + (!hireable.length || S.silver < 5 ? 'disabled' : '') + '>Hire a hand <span class="mut">' + (!hireable.length ? '\u2014 no hands left on the bank' : (S.silver < 5 ? '\u2014 purse too light (5 dirhams)' : '\u2014 5 dirhams \u00b7 ' + hireable[0] + ' waits')) + '</span></button>' +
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
    '<button onclick="hub3(\'hire\')" ' + (!hireable.length || S.silver < 5 ? 'disabled' : '') + '>Hire a hand <span class="mut">' + (!hireable.length ? '\u2014 no hands left on the bank' : (S.silver < 5 ? '\u2014 purse too light (5 dirhams)' : '\u2014 5 dirhams \u00b7 ' + hireable[0] + ' waits')) + '</span></button>' +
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
    '<button onclick="hub3(\'hire\')" ' + (!hireable.length || S.silver < 5 ? 'disabled' : '') + '>Hire a hand <span class="mut">' + (!hireable.length ? '\u2014 no hands left on the bank' : (S.silver < 5 ? '\u2014 purse too light (5 dirhams)' : '\u2014 5 dirhams \u00b7 ' + hireable[0] + ' waits')) + '</span></button>' +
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
  if (!box) { box = document.createElement('div'); box.id = 'toastbox'; document.body.appendChild(box); }
  box.innerHTML = '<div>' + msg + '</div>';
  if (toastT) clearTimeout(toastT);
  toastT = setTimeout(function () { box.innerHTML = ''; }, 2400);
}
function snap() { return { s: S.silver, d: S.food, h: S.hull, f: S.furs, c: S.captives, g: S.freight || 0, m: S.morale, k: S.greek || 0, wx: S.wax || 0, bd: S.beads || 0, w: S.crew.filter(function (c) { return !c.dead && c.hp < 2; }).length, x: S.crew.filter(function (c) { return c.dead; }).length }; }   // round 56: the crew's hurt counts in the felt-answer snapshot (round 65: wax and beads ride the snapshot)
function actToast(b) {
  var t = [];
  if (S.silver !== b.s) t.push(((S.silver - b.s > 0) ? '+' : '') + (S.silver - b.s) + ' dirhams');
  if (S.food !== b.d) t.push(((S.food - b.d > 0) ? '+' : '') + (S.food - b.d) + ' rations');
  if (S.hull !== b.h) t.push(((S.hull - b.h > 0) ? '+' : '') + (S.hull - b.h) + ' hull');
  if (S.furs !== b.f) t.push(((S.furs - b.f > 0) ? '+' : '') + (S.furs - b.f) + (S.furs - b.f === 1 ? ' fur' : ' furs'));
  if (S.captives !== b.c) t.push(((S.captives - b.c > 0) ? '+' : '') + (S.captives - b.c) + (S.captives - b.c === 1 ? ' captive' : ' captives'));
  if ((S.freight || 0) !== b.g) t.push((((S.freight || 0) - b.g > 0) ? '+' : '') + ((S.freight || 0) - b.g) + ' freight');
  if ((S.greek || 0) !== b.k) t.push((((S.greek || 0) - b.k > 0) ? '+' : '') + (S.greek || 0) - b.k + ((S.greek || 0) - b.k === 1 ? ' Greek bale' : ' Greek bales'));
  if ((S.wax || 0) !== b.wx) t.push((((S.wax || 0) - b.wx > 0) ? '+' : '') + ((S.wax || 0) - b.wx) + ' wax');
  if ((S.beads || 0) !== b.bd) t.push((((S.beads || 0) - b.bd > 0) ? '+' : '') + ((S.beads || 0) - b.bd) + ' beads');
  var nd = S.crew.filter(function (c) { return c.dead; }).length;
  var nw = S.crew.filter(function (c) { return !c.dead && c.hp < 2; }).length;
  if (nd !== b.x) t.push((nd - b.x) === 1 ? 'a man lost' : (nd - b.x) + ' men lost');   // round 56: losses and wounds surface the moment they happen
  if (nw > b.w) t.push((nw - b.w) === 1 ? 'one of the crew hurt' : (nw - b.w) + ' of the crew hurt');
  else if (nw < b.w && nd === b.x) t.push('the hurt seen to');
  if (S.morale !== b.m) t.push('spirits ' + ((S.morale - b.m > 0) ? '+' : '') + (S.morale - b.m));
  if (t.length) toast(t.join(' \u00b7 '));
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
  birka: { x: 12, y: 8, label: 'Birka' },
  aldeigjuborg: { x: 26, y: 12, label: 'Aldeigjuborg' },
  holmgard: { x: 36, y: 22, label: 'Holmgard' },
  gnezdovo: { x: 47, y: 30, label: 'Smaleskja' },
  kiev: { x: 56, y: 37, label: 'Kiev' },
  cherson: { x: 60, y: 47, label: 'Cherson' },
  miklagard: { x: 88, y: 58, label: 'Miklagard' },
  timerevo: { x: 42, y: 14, label: 'Timerevo' },
  bulgar: { x: 58, y: 20, label: 'Bulgar' },
  itil: { x: 74, y: 28, label: 'Itil' },
  baghdad: { x: 89, y: 41, label: 'Baghdad' },
  jomsborg: { x: 22, y: 22, label: 'Jomsborg' },
  truso: { x: 34, y: 28, label: 'Truso' },
  krakow: { x: 48, y: 40, label: 'Krak\u00f3w' },
  praha: { x: 36, y: 52, label: 'Praha' },
  przemysl: { x: 57, y: 43, label: 'Przemy\u015bl' },
  stryi: { x: 65, y: 47, label: 'Stryi' },
  echimauti: { x: 73, y: 50, label: 'Echim\u0103u\u021bi' },
  deltadni: { x: 82, y: 53, label: 'The Dniester mouth' }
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
function mapSVG(s, routeOnly, destLabel) {
  var st = mapState(s);
  var chain = st.chain, R = MAPR[st.road];
  var shipIdx = st.idx, shipFrac = st.frac;
  if (routeOnly) {
    shipIdx = chain.length - 1; shipFrac = 0;
    if (destLabel) {
      var want = String(destLabel).toLowerCase().replace(/[^a-z]/g, '');
      for (var i = 0; i < chain.length; i++) if (MAPN[chain[i]].label.toLowerCase().replace(/[^a-z]/g, '') === want) { shipIdx = i; break; }
      if (/dniester/.test(String(destLabel).toLowerCase()) && chain.indexOf('deltadni') >= 0) shipIdx = chain.indexOf('deltadni');
    }
  }
  var a = MAPN[chain[shipIdx]];
  var b = MAPN[chain[Math.min(chain.length - 1, shipIdx + 1)]];
  var sx = a.x + (b.x - a.x) * shipFrac, sy = a.y + (b.y - a.y) * shipFrac;
  var ang = Math.round(Math.atan2(b.y - a.y, b.x - a.x) * 180 / Math.PI);
  var h = '<svg class="mapsvg" viewBox="0 0 100 62" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="' + R.title + '">';
  h += '<defs><filter id="pgrain" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" result="n"/><feColorMatrix in="n" type="matrix" values="0 0 0 0 0.32  0 0 0 0 0.25  0 0 0 0 0.15  0 0 0 0.55 0"/></filter></defs>';
  h += '<rect width="100" height="62" fill="#e6d3a3"/>';
  h += '<rect width="100" height="62" filter="url(#pgrain)" opacity="0.22"/>';
  h += '<rect x="1" y="1" width="98" height="60" fill="none" stroke="#4a3b28" stroke-width="0.8"/>';
  h += '<rect x="2.2" y="2.2" width="95.6" height="57.6" fill="none" stroke="#4a3b28" stroke-width="0.3"/>';
  var rn = chain.slice();
  if (R.river && R.river !== true) rn = chain.slice(0, chain.indexOf(R.river) + 1);
  h += '<polyline class="river" points="' + rn.map(function (id) { return MAPN[id].x + ',' + MAPN[id].y; }).join(' ') + '"/>';
  for (var e = 0; e < chain.length - 1; e++) {
    var n1 = MAPN[chain[e]], n2 = MAPN[chain[e + 1]];
    var cls = 'edge';
    if (routeOnly || e < st.idx) cls += ' done';
    else if (e === st.idx) cls += ' cur';
    if (chain[e] === 'itil' && chain[e + 1] === 'baghdad') cls += ' land';
    h += '<line class="' + cls + '" x1="' + n1.x + '" y1="' + n1.y + '" x2="' + n2.x + '" y2="' + n2.y + '"/>';
    var d = MAPD[chain[e] + '>' + chain[e + 1]];
    if (d) {
      var mx = ((n1.x + n2.x) / 2).toFixed(1), my = ((n1.y + n2.y) / 2 - 2.6).toFixed(1);
      h += '<g class="epill" transform="translate(' + mx + ',' + my + ')"><rect x="-4.6" y="-2.1" width="9.2" height="4.2" rx="2.1"/><text y="1.05">\u2248' + d + ' d</text></g>';
    }
  }
  chain.forEach(function (id) {
    var n = MAPN[id];
    h += '<g class="town"><path d="M' + (n.x - 1.7) + ',' + (n.y + 1.1) + ' h3.4 v-2 l-1.7,-1.5 l-1.7,1.5 z"/></g>';
    h += '<text class="nlabel" x="' + n.x + '" y="' + (n.y + 4.6) + '">' + n.label + '</text>';
  });
  var cn = MAPN[chain[shipIdx]];
  h += '<circle class="ring" cx="' + cn.x + '" cy="' + cn.y + '" r="3"/>';
  h += '<g class="ship" style="transform:translate(' + sx.toFixed(1) + 'px,' + sy.toFixed(1) + 'px) rotate(' + ang + 'deg)"><g class="shipbob">' +
    '<path d="M-2.7,0.8 L2.7,0.8 L1.7,2.1 L-1.7,2.1 Z" fill="#3a2f24"/>' +
    '<line x1="0" y1="0.8" x2="0" y2="-2.7" stroke="#3a2f24" stroke-width="0.35"/>' +
    '<path d="M0.25,-2.7 L0.25,0.3 L2.4,0.3 Z" fill="#d9a24a"/></g></g>';
  h += '<g transform="translate(93,7)"><circle r="3" fill="none" stroke="#4a3b28" stroke-width="0.4"/><path d="M0,-2.6 L0.8,0.8 L0,0.2 L-0.8,0.8 Z" fill="#a06a1f"/><text class="nlabel" x="0" y="-3.8" style="font-size:2.6px">N</text></g>';
  h += '<g transform="translate(6,58)"><line x1="0" y1="0" x2="12" y2="0" stroke="#4a3b28" stroke-width="0.5"/><line x1="0" y1="-0.8" x2="0" y2="0.8" stroke="#4a3b28" stroke-width="0.4"/><line x1="12" y1="-0.8" x2="12" y2="0.8" stroke="#4a3b28" stroke-width="0.4"/><text class="nlabel" x="6" y="3" style="font-size:2.4px">\u2248 10 days</text></g>';
  h += '<g transform="translate(50,5.4)"><rect x="-21" y="-2.6" width="42" height="5.2" rx="1.4" fill="#dcc48d" stroke="#4a3b28" stroke-width="0.4"/><text class="nlabel" x="0" y="1.2" style="font-size:3px">' + R.title + '</text></g>';
  h += '</svg>';
  return h;
}
var showMap = false;
function toggleMap() { showMap = !showMap; render(); }   // round 69: the hub chart toggle

function render() {
  if (S && S.phase === 'end' && !S.flags.test && !S.flags.journeyDone) { S.flags.journeyDone = true; SR.set('hmg01done', '1'); }   // round 66 (T11): one completed journey unlocks the saga-of-old paste box
  var app = document.getElementById('app');
  if (S && S.phase !== 'hub' && S.phase !== 'hub3') showMap = false;   // round 69: the chart toggle lives on the hub cards only
  if (inHelp) { app.innerHTML = viewHelp(); return; }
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
  if (!keep) {
    var ae = document.activeElement;
    if (ae && ae.blur) { try { ae.blur(); } catch (e) {} }
    window.scrollTo(0, 0);
  }
}
if (SR.get(KEY)) loadSlot();   // boot: restore the skippers' board from the save slot
if (typeof navigator !== 'undefined' && navigator.serviceWorker) { try { navigator.serviceWorker.register('./sw.js'); } catch (e) {} }   // offline cache after first load
render();