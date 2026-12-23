
function toggleMenu() {
  closeSearch();
  document.getElementById('menuBtn').classList.toggle('open');
  document.getElementById('sideMenu').classList.toggle('open');
  document.getElementById('menuOverlay').classList.toggle('open');
}
function showView(name) {
  document.querySelectorAll('.view').forEach(function(v) { v.classList.remove('active'); });
  document.getElementById('view-' + name).classList.add('active');
  document.getElementById('backLink').style.display = (name === 'home') ? 'none' : 'flex';
  document.body.classList.toggle('not-home', name !== 'home');
  if (name !== 'tool' && typeof toolLeft === 'function') toolLeft();
  closeSearch();
  closeMenuUI();
  window.scrollTo(0, 0);
  /* keep the page in the address bar so a refresh or shared link opens the same page */
  try {
    var hv = { apps: 'apps', games: 'games', tools: 'tools', feedback: 'feedback', vouchers: 'vouchers', vcodes: 'vouchers' }[name];
    if (hv) history.replaceState(null, '', '#' + hv);
    else if (name === 'home' && location.hash) history.replaceState(null, '', location.pathname + location.search);
  } catch (e) {}
}
function closeMenuUI() {
  document.getElementById('menuBtn').classList.remove('open');
  document.getElementById('sideMenu').classList.remove('open');
  document.getElementById('menuOverlay').classList.remove('open');
}
/* Follow us button: show / hide the 4 icons in the same line */
(function () {
  var w = document.getElementById('followWrap'), b = document.getElementById('followMain');
  if (!w || !b) return;
  b.onclick = function (e) { e.stopPropagation(); var o = w.classList.toggle('open'); b.setAttribute('aria-expanded', o ? 'true' : 'false'); };
  document.addEventListener('click', function (e) { if (w.classList.contains('open') && !w.contains(e.target)) { w.classList.remove('open'); b.setAttribute('aria-expanded', 'false'); } });
})();
function socialClick(el) {
  el.classList.add('clicked');
  var url = el.getAttribute('data-href');
  setTimeout(function() {
    window.open(url, '_blank');
    el.classList.remove('clicked');
  }, 700);
}

var thankTimer = null;
function openDonate() {
  closeSearch();
  closeMenuUI();
  donateShow('choose');
  document.getElementById('donateOverlay').classList.add('open');
  document.body.style.overflow = 'hidden';
}
function closeDonate() {
  document.getElementById('donateOverlay').classList.remove('open');
  closeThanks();
  document.body.style.overflow = '';
}
function donateShow(name) {
  document.querySelectorAll('.d-view').forEach(function(v) { v.classList.remove('active'); });
  document.getElementById('dv-' + name).classList.add('active');
  document.getElementById('donateBack').style.display = (name === 'choose') ? 'none' : 'flex';
  if (name === 'india') { showThanks(); }
}
function showThanks() {
  document.getElementById('thankOverlay').classList.add('open');
  clearTimeout(thankTimer);
  thankTimer = setTimeout(closeThanks, 5000);
}
function closeThanks() {
  clearTimeout(thankTimer);
  document.getElementById('thankOverlay').classList.remove('open');
}
document.addEventListener('keydown', function(e) {
  if (e.key === 'Escape') {
    if (document.getElementById('thankOverlay').classList.contains('open')) closeThanks();
    else closeDonate();
  }
});

function openPartner() {
  closeSearch();
  closeMenuUI();
  partnerShow('terms');
  document.getElementById('partnerOverlay').classList.add('open');
  document.body.style.overflow = 'hidden';
}
function closePartner() {
  document.getElementById('partnerOverlay').classList.remove('open');
  document.body.style.overflow = '';
}
function partnerShow(name) {
  document.querySelectorAll('#partnerOverlay .d-view').forEach(function(v) { v.classList.remove('active'); });
  document.getElementById('pv-' + name).classList.add('active');
  var t = document.querySelector('#pv-terms .p-terms'); if (t) t.scrollTop = 0;
}
function partnerAgree() { partnerShow('contact'); }
var PARTNER_TERMS_PDF = '/assets/Games-Crusher-97-Partnership-Terms.pdf';
function partnerDownload() {
  var a = document.createElement('a');
  a.href = PARTNER_TERMS_PDF;
  a.download = 'Games-Crusher-97-Partnership-Terms.pdf';
  document.body.appendChild(a); a.click();
  setTimeout(function() { a.remove(); }, 600);
}
document.addEventListener('keydown', function(e) {
  if (e.key === 'Escape') closePartner();
});

var searchIndex = [];
var searchMatches = [];
var searchActive = -1;
function searchBuild() {
  searchIndex = [];
  [['apps', 'Application'], ['games', 'Game'], ['tools', 'Tool']].forEach(function(v) {
    var root = document.getElementById('view-' + v[0]);
    if (!root) return;
    root.querySelectorAll('.game-card').forEach(function(card) {
      var h = card.querySelector('h3');
      if (!h) return;
      var p = card.querySelector('p');
      var img = card.querySelector('img');
      searchIndex.push({
        name: h.textContent.trim(), type: v[1], view: v[0],
        desc: p ? p.textContent.trim() : '',
        text: card.textContent.toLowerCase().replace(/\s+/g, ' '),
        icon: img ? img.src : '', card: card
      });
    });
  });
}
function searchRun() {
  if (!searchIndex.length) searchBuild();
  var q = document.getElementById('searchInput').value.trim().toLowerCase();
  if (!q) { searchMatches = []; searchActive = -1; var b0 = document.getElementById('searchResults'); b0.innerHTML = ''; b0.classList.remove('open'); return; }
  var terms = q ? q.split(/\s+/) : [];
  searchMatches = searchIndex.filter(function(it) {
    return terms.every(function(t) { return it.text.indexOf(t) > -1; });
  });
  if (q) {
    searchMatches.sort(function(a, b) {
      return (a.name.toLowerCase().indexOf(q) > -1 ? 0 : 1) - (b.name.toLowerCase().indexOf(q) > -1 ? 0 : 1);
    });
  }
  searchActive = -1;
  var box = document.getElementById('searchResults');
  box.innerHTML = '';
  if (!searchMatches.length) {
    var none = document.createElement('div');
    none.className = 'sr-none';
    none.textContent = 'Nothing found';
    box.appendChild(none);
  }
  searchMatches.forEach(function(it, i) {
    var b = document.createElement('button');
    b.type = 'button';
    b.className = 'sr-item';
    if (it.icon) { var im = document.createElement('img'); im.className = 'sr-icon'; im.alt = ''; im.src = it.icon; b.appendChild(im); }
    var t = document.createElement('span'); t.className = 'sr-text';
    var n = document.createElement('span'); n.className = 'sr-name'; n.textContent = it.name;
    var ty = document.createElement('span'); ty.className = 'sr-type'; ty.textContent = it.type;
    var d = document.createElement('span'); d.className = 'sr-desc'; d.textContent = it.desc;
    t.appendChild(n); t.appendChild(ty); t.appendChild(d); b.appendChild(t);
    b.onclick = function() { searchGo(it); };
    box.appendChild(b);
  });
  box.classList.add('open');
}
function searchMark() {
  var items = document.querySelectorAll('#searchResults .sr-item');
  items.forEach(function(el, i) { el.classList.toggle('active', i === searchActive); });
  if (items[searchActive]) items[searchActive].scrollIntoView({ block: 'nearest' });
}
function searchKey(e) {
  if (e.key === 'Escape') { closeSearch(); e.target.blur(); return; }
  if (!searchMatches.length) return;
  if (e.key === 'ArrowDown') { e.preventDefault(); searchActive = (searchActive + 1) % searchMatches.length; searchMark(); }
  else if (e.key === 'ArrowUp') { e.preventDefault(); searchActive = (searchActive <= 0 ? searchMatches.length : searchActive) - 1; searchMark(); }
}
function searchSubmit(e) {
  if (e) e.preventDefault();
  var input = document.getElementById('searchInput');
  if (!input.value.trim()) { input.focus(); return false; }
  searchRun();
  if (searchMatches.length) searchGo(searchMatches[searchActive >= 0 ? searchActive : 0]);
  return false;
}
function searchGo(it) {
  closeSearch();
  var input = document.getElementById('searchInput');
  input.value = '';
  input.blur();
  showView(it.view);
  setTimeout(function() {
    it.card.scrollIntoView({ behavior: 'smooth', block: 'center' });
    it.card.classList.remove('search-hit');
    void it.card.offsetWidth;
    it.card.classList.add('search-hit');
    setTimeout(function() { it.card.classList.remove('search-hit'); }, 2300);
  }, 60);
}
function closeSearch() {
  var box = document.getElementById('searchResults');
  if (box) { box.classList.remove('open'); box.innerHTML = ''; }
  var w = document.getElementById('searchWrap'); if (w) w.classList.remove('open');
  var tg = document.getElementById('searchToggle'); if (tg) tg.classList.remove('on');
  document.body.classList.remove('search-push');
  var inp = document.getElementById('searchInput'); if (inp) inp.value = '';
  searchMatches = [];
  searchActive = -1;
}
document.addEventListener('click', function(e) {
  var w = document.getElementById('searchWrap');
  if (w && !w.contains(e.target) && !(e.target.closest && e.target.closest('#searchToggle'))) closeSearch();
});

/* Festival lists live in small files (made by _build-day-data.py): /assets/days/<month>.json for the day strip, /assets/cal/<country>.json for World Calendar */
var HOLM = {}, holWait = {};
function dayFile(m) {
  if (holWait[m]) return holWait[m];
  var p = window.__dayP && window.__dayM === m ? window.__dayP : fetch('/assets/days/' + m + '.json').then(function(r) { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); });
  window.__dayP = null;
  holWait[m] = p.then(function(j) { HOLM[m] = j; return true; }).catch(function() { holWait[m] = null; return false; });
  return holWait[m];
}
var SHOTS = {"lv":[["img/shots/lv-1.webp",540,675],["img/shots/lv-2.webp",540,675],["img/shots/lv-3.webp",540,675]],"m3":[["img/shots/m3-1.webp",400,813],["img/shots/m3-2.webp",400,813],["img/shots/m3-3.webp",400,813]],"gmb":[["img/shots/gmb-1.webp",400,813],["img/shots/gmb-2.webp",400,813],["img/shots/gmb-3.webp",400,813]]};

/* ================= v5: day theme (India first, then UAE, then world) ================= */
var MONTHS = ['January','February','March','April','May','June','July','August','September','October','November','December'];
var DAYS = ['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
var TH = {
  christmas: { c: ['#ff6b6b','#5fd38a','#ffffff'], i: '🎄', f: ['snow', ['❄','❅','❆'], 24] },
  newyear:   { c: ['#ffe27a','#ffb347','#c58bff'], i: '🎆', f: ['twinkle', ['✦','✧','★'], 24] },
  diwali:    { c: ['#ffb300','#ff6a00','#ffd86f'], i: '🪔', f: ['glow', null, 12] },
  holi:      { c: ['#ff6ec7','#4dd0e1','#ffd86f'], i: '🎨', f: ['blob', null, 8] },
  eid:       { c: ['#6ee7a0','#ffd86f','#35a97a'], i: '🌙', f: ['twinkle', ['✦','☾'], 18] },
  love:      { c: ['#ff4f81','#ff8fab','#ffd1dc'], i: '💖', f: ['rise', ['❤','♥'], 18] },
  choco:     { c: ['#d9a066','#a0522d','#f6d7b0'], i: '🍫', f: ['rain', ['🍫','🍬','🍪'], 12] },
  halloween: { c: ['#ff8c1a','#a65bff','#ffd86f'], i: '🎃', f: ['rain', ['🦇','🎃','👻'], 14] },
  easter:    { c: ['#ffd86f','#c9a7ff','#7ee0c3'], i: '🐣', f: ['rain', ['🥚','🌷','🐣'], 12] },
  harvest:   { c: ['#f6c244','#7acb4f','#e8883a'], i: '🌾', f: ['rain', ['🌾','🍃','🌻'], 14] },
  saffron:   { c: ['#ff9933','#ffd86f','#e8590c'], i: '🙏', f: ['twinkle', ['✦','❀','✿'], 16] },
  lotus:     { c: ['#ff9acb','#ffd86f','#7ee0c3'], i: '🪷', f: ['rain', ['🌸','✿'], 14] },
  women:     { c: ['#c471ed','#ff6ec7','#ffb3d9'], i: '🌸', f: ['rain', ['🌸','✿','❀'], 14] },
  family:    { c: ['#ff9acb','#6ec1ff','#ffd86f'], i: '💐', f: ['rise', ['💗','🌷'], 12] },
  nature:    { c: ['#6ee7a0','#4dd0e1','#b8e986'], i: '🌍', f: ['rain', ['🍃','🌿'], 16] },
  kids:      { c: ['#ff6b6b','#ffd86f','#4dd0e1'], i: '🎈', f: ['rise', ['🎈'], 10] },
  india:     { c: ['#ff9933','#ffffff','#2fbf4a'], i: '', f: ['confetti', null, 26], flag: 'IN' },
  uae:       { c: ['#2fbf6a','#ffffff','#ff4d5a','#222222'], i: '', f: ['confetti', null, 26], flag: 'AE' },
  festive:   { c: ['#ffd86f','#fc6262','#ffb347'], i: '✨', f: ['twinkle', ['✦'], 12] }
};
/* flags: type, colours. h = horizontal bands, v = vertical bands, d = disc on background, c = colours only (no drawing) */
var FL = {
  DE:['h','#000000','#dd0000','#ffce00'], NL:['h','#ae1c28','#ffffff','#21468b'], RU:['h','#ffffff','#0039a6','#d52b1e'], UA:['h','#0057b7','#ffd700'],
  PL:['h','#ffffff','#dc143c'], ID:['h','#e70011','#ffffff'], AT:['h','#ed2939','#ffffff','#ed2939'], HU:['h','#ce2939','#ffffff','#477050'],
  BG:['h','#ffffff','#00966e','#d62612'], LT:['h','#fdb913','#006a44','#c1272d'], EE:['h','#0072ce','#000000','#ffffff'], LU:['h','#ed2939','#ffffff','#00a2e1'],
  EG:['h','#ce1126','#ffffff','#000000'], IQ:['h','#ce1126','#ffffff','#000000'], YE:['h','#ce1126','#ffffff','#000000'], MC:['h','#ce1126','#ffffff'],
  FR:['v','#0055a4','#ffffff','#ef4135'], IT:['v','#009246','#ffffff','#ce2b37'], IE:['v','#169b62','#ffffff','#ff883e'], BE:['v','#000000','#fdda24','#ef3340'],
  RO:['v','#002b7f','#fcd116','#ce1126'], NG:['v','#008751','#ffffff','#008751'], ML:['v','#14b53a','#fcd116','#ce1126'], GN:['v','#ce1126','#fcd116','#009460'],
  SN:['v','#00853f','#fdef42','#e31b23'], PE:['v','#d91023','#ffffff','#d91023'], CA:['v','#d80621','#ffffff','#d80621'], TD:['v','#002664','#fecb00','#c60c30'],
  CI:['v','#f77f00','#ffffff','#009e60'], MX:['v','#006847','#ffffff','#ce1126'],
  JP:['d','#ffffff','#bc002d'], BD:['d','#006a4e','#f42a41'],
  US:['c','#b22234','#ffffff','#3c3b6e'], GB:['c','#012169','#ffffff','#c8102e'], PK:['c','#01411c','#ffffff'], SA:['c','#006c35','#ffffff'], QA:['c','#8a1538','#ffffff'],
  KW:['c','#007a3d','#ffffff','#ce1126'], OM:['c','#db161b','#ffffff','#008000'], BH:['c','#ce1126','#ffffff'], JO:['c','#007a3d','#ffffff','#ce1126'],
  LK:['c','#8d153a','#ffbe29','#ff5b00'], NP:['c','#dc143c','#003893'], CN:['c','#de2910','#ffde00'], TR:['c','#e30a17','#ffffff'], BR:['c','#009c3b','#ffdf00','#002776'],
  ZA:['c','#007749','#ffb81c','#de3831'], KR:['c','#cd2e3a','#0047a0','#ffffff'], PH:['c','#0038a8','#ce1126','#fcd116'], ES:['c','#aa151b','#f1bf00'],
  SE:['c','#006aa7','#fecc00'], NO:['c','#ba0c2f','#00205b','#ffffff'], FI:['c','#003580','#ffffff'], DK:['c','#c8102e','#ffffff'], CH:['c','#d52b1e','#ffffff'],
  GR:['c','#0d5eaf','#ffffff'], PT:['c','#006600','#ff0000'], AR:['c','#74acdf','#ffffff','#f6b40e'], CL:['c','#d52b1e','#0039a6','#ffffff'], VN:['c','#da251d','#ffff00'],
  MY:['c','#cc0001','#010066','#ffcc00'], SG:['c','#ed2939','#ffffff'], NZ:['c','#00247d','#cc142b','#ffffff'], AU:['c','#00008b','#ff0000','#ffffff'], IL:['c','#0038b8','#ffffff'],
  IR:['c','#239f40','#ffffff','#da0000'], MA:['c','#c1272d','#006233'], DZ:['c','#006233','#ffffff','#d21034'], TN:['c','#e70013','#ffffff'], KE:['c','#bb0000','#006600','#000000'],
  CO:['c','#fcd116','#003893','#ce1126'], TH:['c','#a51931','#2d2a4a','#ffffff'], CZ:['c','#11457e','#d7141a','#ffffff'], SK:['c','#0b4ea2','#ee1c25','#ffffff'],
  HR:['c','#ff0000','#171796','#ffffff'], RS:['c','#c6363c','#0c4076','#ffffff'], GH:['c','#ce1126','#fcd116','#006b3f'], ET:['c','#078930','#fcdd09','#da121a'],
  TZ:['c','#1eb53a','#fcd116','#00a3dd'], UG:['c','#000000','#fcdc04','#d90000'], CU:['c','#002a8f','#cf142b','#ffffff'], VE:['c','#ffcc00','#00247d','#cf142b']
};
var curTheme = null, lastDayKey = '';
function p2(n) { return (n < 10 ? '0' : '') + n; }
function todayDate() {
  var q = '';
  try { q = new URLSearchParams(location.search).get('date') || ''; } catch (e) {}
  var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(q);
  if (m) return new Date(+m[1], +m[2] - 1, +m[3], 12);
  return new Date();
}
/* India first, then UAE, then the rest of the world */
function dayData(d) {
  var y = d.getFullYear(), md = p2(d.getMonth() + 1) + '-' + p2(d.getDate()), tiers = ['I', 'U', 'W'], M = HOLM[p2(d.getMonth() + 1)];
  for (var i = 0; M && i < 3; i++) {
    var T = M[tiers[i]];
    var list = (T.Y[y] && T.Y[y][md]) || T.F[md];
    if (list && list.length) return { list: list, theme: list[0][1], greet: list[0][2] || '' };
  }
  return { list: [], theme: '', greet: '' };
}
function themeOf(key) {
  if (TH[key]) return TH[key];
  if (key.indexOf('flag:') === 0) {
    var cc = key.slice(5), f = FL[cc];
    if (f) return { c: f.slice(1), i: '', f: ['confetti', null, 26], flag: cc };
  }
  return TH.festive;
}
function lum(hex) { var n = parseInt(hex.slice(1), 16); return (0.299 * (n >> 16) + 0.587 * ((n >> 8) & 255) + 0.114 * (n & 255)) / 255; }
function mixHex(a, b, t) {
  var x = parseInt(a.slice(1), 16), y = parseInt(b.slice(1), 16), o = '#';
  [16, 8, 0].forEach(function(s) { var v = Math.round(((x >> s) & 255) * t + ((y >> s) & 255) * (1 - t)); o += (v < 16 ? '0' : '') + v.toString(16); });
  return o;
}
function rgba(hex, a) { var n = parseInt(hex.slice(1), 16); return 'rgba(' + (n >> 16) + ',' + ((n >> 8) & 255) + ',' + (n & 255) + ',' + a + ')'; }
function flagSVG(cc) {
  var f = FL[cc], r = '';
  if (cc === 'IN') {
    r = '<rect width="36" height="8" fill="#ff9933"/><rect y="8" width="36" height="8" fill="#ffffff"/><rect y="16" width="36" height="8" fill="#138808"/><circle cx="18" cy="12" r="3.3" fill="none" stroke="#000080" stroke-width="0.8"/><circle cx="18" cy="12" r="0.8" fill="#000080"/>';
    for (var k = 0; k < 12; k++) { var a = k * Math.PI / 6; r += '<line x1="18" y1="12" x2="' + (18 + 3.3 * Math.sin(a)).toFixed(2) + '" y2="' + (12 - 3.3 * Math.cos(a)).toFixed(2) + '" stroke="#000080" stroke-width="0.4"/>'; }
  } else if (cc === 'AE') {
    r = '<rect width="36" height="24" fill="#ffffff"/><rect x="9" width="27" height="8" fill="#00732f"/><rect x="9" y="16" width="27" height="8" fill="#000000"/><rect width="9" height="24" fill="#ef3340"/>';
  } else if (cc === 'US') {
    for (var s = 0; s < 13; s++) r += '<rect y="' + (s * 24 / 13).toFixed(2) + '" width="36" height="' + (24 / 13 + 0.05).toFixed(2) + '" fill="' + (s % 2 ? '#ffffff' : '#b22234') + '"/>';
    r += '<rect width="15.5" height="12.9" fill="#3c3b6e"/>';
  } else if (f && f[0] === 'h') {
    var n = f.length - 1; for (var i = 0; i < n; i++) r += '<rect y="' + (i * 24 / n) + '" width="36" height="' + (24 / n + 0.05) + '" fill="' + f[i + 1] + '"/>';
  } else if (f && f[0] === 'v') {
    var m = f.length - 1; for (var j = 0; j < m; j++) r += '<rect x="' + (j * 36 / m) + '" width="' + (36 / m + 0.05) + '" height="24" fill="' + f[j + 1] + '"/>';
  } else if (f && f[0] === 'd') {
    r = '<rect width="36" height="24" fill="' + f[1] + '"/><circle cx="18" cy="12" r="7" fill="' + f[2] + '"/>';
  } else return '';
  return '<svg viewBox="0 0 36 24" width="36" height="24" aria-hidden="true"><g>' + r + '</g><rect width="36" height="24" fill="none" stroke="rgba(255,255,255,0.35)" stroke-width="1"/></svg>';
}

/* gives back the room kept for live data (on = there is little or nothing to show) */
function rzOff(el, on) { if (el) el.classList.toggle('rz0', on !== false); }
function renderDay(noList) {
  var strip = document.getElementById('dayStrip');
  if (!strip) return;
  var d = todayDate(), dk = d.getFullYear() + '-' + d.getMonth() + '-' + d.getDate(), mm = p2(d.getMonth() + 1);
  if (dk === lastDayKey) return;
  /* wait for the festival list of this month; without it only the date is shown and it is tried again a minute later */
  if (!HOLM[mm] && !noList) {
    dayFile(mm).then(function(ok) { renderDay(!ok); });
    /* slow internet: the date is not kept waiting for the festival names */
    if (!renderDay.w) renderDay.w = setTimeout(function() { renderDay.w = 0; if (!lastDayKey) renderDay(true); }, 1200);
    return;
  }
  var info = dayData(d), th = info.theme ? themeOf(info.theme) : null;
  if (HOLM[mm]) lastDayKey = dk;
  document.getElementById('dsDate').textContent = DAYS[d.getDay()] + ', ' + d.getDate() + ' ' + MONTHS[d.getMonth()] + ' ' + d.getFullYear();
  document.getElementById('dsIcon').textContent = th ? th.i : '';
  var fl = document.getElementById('dsFlag');
  if (fl) fl.innerHTML = (th && th.flag) ? flagSVG(th.flag) : '';
  var g = document.getElementById('dsGreet'), l = document.getElementById('dsList');
  g.textContent = info.greet;
  g.style.display = info.greet ? 'block' : 'none';
  var items = info.list.map(function(it) { return it[0]; });
  l.textContent = '';
  if (!items.length) { l.style.display = 'none'; }
  else {
    l.style.display = 'block';
    var lim = info.greet ? 1 : 2, pre = info.greet ? '' : 'Today: ';
    var first = info.greet ? items.slice(1) : items;
    if (info.greet) { lim = 1; }
    var show = info.greet ? items.slice(1, 1 + lim) : items.slice(0, lim);
    if (!show.length && info.greet) { l.style.display = 'none'; }
    else {
      l.appendChild(document.createTextNode(pre + show.join(' · ')));
      var rest = (info.greet ? items.slice(1) : items).length - lim;
      if (rest > 0) {
        var b = document.createElement('button');
        b.type = 'button'; b.className = 'ds-more'; b.textContent = '+' + rest + ' more';
        b.onclick = function() { l.textContent = pre + (info.greet ? items.slice(1) : items).join(' · '); };
        l.appendChild(b);
      }
    }
  }
  strip.classList.add('ready');
  applyTheme(info.theme);
}

var THEME_VARS = ['--ac1','--ac2','--ac3','--ac-border','--glow','--clk','--bar-line','--bar-bg','--stripe','--bg1','--bg2','--bg3','--bg4'];
function applyTheme(key) {
  if (key === curTheme) return;
  curTheme = key;
  var b = document.body, layer = document.getElementById('fxLayer');
  if (layer) layer.textContent = '';
  if (!key) { b.removeAttribute('data-theme'); THEME_VARS.forEach(function(v) { b.style.removeProperty(v); }); return; }
  var th = themeOf(key), dark = '#0d0b21';
  var cols = th.c.filter(function(c) { return lum(c) > 0.04; });
  var acc = cols.filter(function(c) { return lum(c) < 0.86; }).concat(cols.filter(function(c) { return lum(c) >= 0.86; }));
  if (!acc.length) acc = ['#ffd86f'];
  var a1 = acc[0], a2 = acc[1] || a1, a3 = acc[2] || a2;
  var st = [], n = th.c.length;
  th.c.forEach(function(c, i) { st.push(c + ' ' + (i * 100 / n) + '% ' + ((i + 1) * 100 / n) + '%'); });
  var set = function(k, v) { b.style.setProperty(k, v); };
  set('--ac1', a1); set('--ac2', a2); set('--ac3', a3);
  set('--ac-border', rgba(a1, 0.6)); set('--glow', rgba(a1, 0.26)); set('--clk', a1); set('--bar-line', rgba(a1, 0.6));
  set('--bar-bg', mixHex(a1, dark, 0.2));
  set('--stripe', 'linear-gradient(90deg,' + st.join(',') + ')');
  set('--bg1', mixHex(a1, dark, 0.2)); set('--bg2', mixHex(a2, dark, 0.16)); set('--bg3', mixHex(a3, dark, 0.2)); set('--bg4', mixHex(a1, dark, 0.12));
  b.setAttribute('data-theme', 'on');
  if (layer) buildFx(layer, th, a1);
}
function buildFx(layer, th, a1) {
  var type = th.f[0], chars = th.f[1], count = th.f[2];
  var confCols = th.c.filter(function(c) { return lum(c) > 0.04; });
  var blobCols = ['#ff6ec7', '#ffd86f', '#4dd0e1', '#6ee7a0', '#ff9a5a', '#9b7bff', '#ff5f5f'];
  for (var i = 0; i < count; i++) {
    var e = document.createElement('span');
    var cls = { snow: 'fx-snow', rain: 'fx-snow fx-emo', rise: 'fx-rise', twinkle: 'fx-twinkle', glow: 'fx-glow', blob: 'fx-blob', confetti: 'fx-conf' }[type];
    e.className = 'fx ' + cls;
    e.style.left = (Math.random() * 96) + '%';
    e.style.setProperty('--t', (Math.random() * 90) + '%');
    var dur = 7 + Math.random() * 9, del = -Math.random() * dur;
    if (chars) {
      e.textContent = chars[i % chars.length];
      e.style.fontSize = (12 + Math.random() * 14) + 'px';
      if (type === 'rise' || type === 'twinkle') e.style.color = type === 'rise' ? a1 : (i % 2 ? a1 : th.c[1] || a1);
      if (type === 'twinkle') { e.style.top = (Math.random() * 92) + '%'; dur = 2.5 + Math.random() * 3; del = -Math.random() * dur; }
      if (type === 'rise') dur = 9 + Math.random() * 9;
    } else if (type === 'confetti') {
      e.style.background = confCols[i % confCols.length];
      e.style.width = (6 + Math.random() * 5) + 'px'; e.style.height = (9 + Math.random() * 7) + 'px';
      e.style.borderRadius = '2px'; e.style.opacity = '0.85';
      dur = 8 + Math.random() * 8;
    } else {
      var s = type === 'blob' ? (120 + Math.random() * 140) : (40 + Math.random() * 60);
      e.style.setProperty('--s', s + 'px');
      if (type === 'blob') { e.style.top = (Math.random() * 90) + '%'; e.style.background = blobCols[i % blobCols.length]; dur = 9 + Math.random() * 8; }
    }
    e.style.animationDuration = dur + 's';
    e.style.animationDelay = del + 's';
    layer.appendChild(e);
  }
}

function setHand(id, a) { var e = document.getElementById(id); if (e) e.setAttribute('transform', 'rotate(' + a + ' 50 50)'); }
function tickClock() {
  var d = new Date(), s = d.getSeconds(), m = d.getMinutes() + s / 60, h = (d.getHours() % 12) + m / 60;
  setHand('clkH', h * 30); setHand('clkM', m * 6); setHand('clkS', s * 6);
}

/* ===== big clock: smooth second hand, opens full screen ===== */
(function() {
  var box = document.getElementById('bigClock'), btn = document.getElementById('clockBtn');
  if (!box || !btn) return;
  var NS = 'http://www.w3.org/2000/svg', ticks = document.getElementById('bcTicks'), nums = document.getElementById('bcNums');
  for (var i = 0; i < 60; i++) {
    var big = i % 5 === 0, a = i * Math.PI / 30, r1 = big ? 160 : 168, r2 = 176;
    var l = document.createElementNS(NS, 'line');
    l.setAttribute('x1', 200 + r1 * Math.sin(a)); l.setAttribute('y1', 200 - r1 * Math.cos(a));
    l.setAttribute('x2', 200 + r2 * Math.sin(a)); l.setAttribute('y2', 200 - r2 * Math.cos(a));
    l.style.stroke = big ? 'var(--clk,#ffd86f)' : 'rgba(255,255,255,.55)'; l.setAttribute('stroke-width', big ? 5 : 2); l.setAttribute('stroke-linecap', 'round');
    ticks.appendChild(l);
    if (big) { var t = document.createElementNS(NS, 'text'); t.setAttribute('x', 200 + 136 * Math.sin(a)); t.setAttribute('y', 200 - 136 * Math.cos(a)); t.textContent = (i / 5) || 12; nums.appendChild(t); }
  }
  var H = document.getElementById('bcH'), M = document.getElementById('bcM'), S = document.getElementById('bcS'),
      dg = document.getElementById('bcDigital'), dt = document.getElementById('bcDate'), raf = 0, lastSec = -1;
  var p2 = function(n) { return (n < 10 ? '0' : '') + n; };
  function frame() {
    var d = new Date(), s = d.getSeconds() + d.getMilliseconds() / 1000, m = d.getMinutes() + s / 60, h = (d.getHours() % 12) + m / 60;
    S.setAttribute('transform', 'rotate(' + (s * 6) + ' 200 200)');
    M.setAttribute('transform', 'rotate(' + (m * 6) + ' 200 200)');
    H.setAttribute('transform', 'rotate(' + (h * 30) + ' 200 200)');
    if (d.getSeconds() !== lastSec) {
      lastSec = d.getSeconds();
      dg.textContent = p2(d.getHours() % 12 || 12) + ':' + p2(d.getMinutes()) + ':' + p2(d.getSeconds()) + (d.getHours() < 12 ? ' AM' : ' PM');
      dt.textContent = d.toLocaleDateString(undefined, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
    }
    raf = requestAnimationFrame(frame);
  }
  function open() {
    if (box.classList.contains('open')) return;
    lastSec = -1; frame(); box.classList.add('open'); box.setAttribute('aria-hidden', 'false');
    var el = document.documentElement;
    try { var r = el.requestFullscreen ? el.requestFullscreen() : (el.webkitRequestFullscreen && el.webkitRequestFullscreen()); if (r && r.catch) r.catch(function() {}); } catch (e) {}
  }
  function close() {
    if (!box.classList.contains('open')) return;
    box.classList.remove('open'); box.setAttribute('aria-hidden', 'true'); cancelAnimationFrame(raf);
    try { if (document.fullscreenElement) document.exitFullscreen(); else if (document.webkitFullscreenElement) document.webkitExitFullscreen(); } catch (e) {}
  }
  btn.setAttribute('role', 'button'); btn.setAttribute('tabindex', '0'); btn.setAttribute('aria-label', 'Open big clock');
  btn.addEventListener('click', open);
  btn.addEventListener('keydown', function(e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(); } });
  box.addEventListener('click', close);
  document.addEventListener('keydown', function(e) { if (e.key === 'Escape') close(); });
  document.addEventListener('fullscreenchange', function() { if (!document.fullscreenElement) close(); });
})();

function toggleSearch() {
  var w = document.getElementById('searchWrap');
  if (w.classList.contains('open')) { closeSearch(); return; }
  closeMenuUI();
  w.classList.add('open');
  if (window.scrollY < 160) document.body.classList.add('search-push');
  document.getElementById('searchToggle').classList.add('on');
  setTimeout(function() { document.getElementById('searchInput').focus(); }, 30);
}

function buildShots() {
  document.querySelectorAll('.shots[data-shots]').forEach(function(box) {
    var key = box.getAttribute('data-shots'), list = SHOTS[key] || [];
    box.textContent = '';
    list.forEach(function(s, i) {
      var im = document.createElement('img');
      im.src = /^(img\/|https?:)/.test(s[0]) ? s[0] : 'data:image/jpeg;base64,' + s[0];
      im.onerror = function() { im.onerror = null; if (/\.webp$/.test(im.src)) im.src = im.src.replace(/\.webp$/, '.jpg'); }; /* very old phones cannot show webp */
      im.loading = 'lazy';
      im.width = s[1]; im.height = s[2];
      im.alt = (box.getAttribute('data-name') || (key === 'm3' ? 'M3 Player' : key === 'lv' ? 'Loviko' : 'Glass Marble Balls')) + ' screenshot ' + (i + 1);
      im.decoding = 'async';
      box.appendChild(im);
    });
  });
}
function openLightbox(src, alt) {
  var im = document.getElementById('lightboxImg');
  im.src = src; im.alt = alt || '';
  document.getElementById('lightbox').classList.add('open');
  document.body.style.overflow = 'hidden';
}
function closeLightbox() {
  var lb = document.getElementById('lightbox');
  if (!lb.classList.contains('open')) return;
  lb.classList.remove('open');
  document.body.style.overflow = '';
}
document.addEventListener('click', function(e) {
  var t = e.target;
  if (t && t.tagName === 'IMG' && t.closest && t.closest('.shots')) openLightbox(t.src, t.alt);
});
document.addEventListener('keydown', function(e) { if (e.key === 'Escape') closeLightbox(); });

/* ================= v7: Other Tools (all code written for Games Crusher 97) ================= */
var TOOLS = {
  currency: 'Currency Converter', gold: 'Gold & Silver Price', stocks: 'Stock Market', weather: 'Weather & Air Quality',
  calendar: 'World Calendar', calc: 'Calculator', image: 'Image Compressor & Resizer', qr: 'QR Code Scanner & Generator',
  password: 'Password Generator', words: 'Word Counter', crypto: 'Crypto Prices',
  bg: 'Background Remover', pdf: 'PDF Tools', prompt: 'Photo to Prompt', speed: 'Internet Speed Test', bugs: 'Bugs Finder'
};
var TOOL_SUB = {
  currency: 'Convert any world currency at the latest market rate.',
  gold: 'Live gold and silver price in any currency.',
  stocks: 'Real-time prices and charts for Indian, US and world markets.',
  crypto: 'Live Bitcoin, Ethereum and top coin prices in any currency.',
  weather: 'Yesterday, now and tomorrow for any city, with air quality.',
  calendar: 'Every world calendar with festivals and holidays.',
  calc: 'Normal and advanced calculator, plus EMI, age, percentage and units.',
  image: 'Make photos smaller in seconds, right on your device.',
  qr: 'Scan any QR code or make your own.',
  password: 'Strong random passwords in one tap.',
  words: 'Count words, characters and reading time.',
  bg: 'Remove the background from any photo with AI, right on your device.',
  pdf: 'Photos to PDF, merge PDFs and compress PDF. View and download.',
  prompt: 'Get an AI image prompt from any photo.',
  speed: 'Check your download speed, upload speed and ping.',
  bugs: 'Check your Android app before you upload it to a store.'
};
/* old links (v7) still work */
var TOOL_ALIAS = { emi: ['calc', 'emi'], age: ['calc', 'age'], percent: ['calc', 'percent'], unit: ['calc', 'unit'] };
var curTool = '', toolInit = {}, toolTimers = [];
var tStore = { get: function(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }, set: function(k, v) { try { localStorage.setItem(k, v); } catch (e) {} } };
function tEl(id) { return document.getElementById(id); }
function tSlug(t) { return t.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, ''); }

function openTool(key, sub) {
  if (TOOL_ALIAS[key]) { sub = TOOL_ALIAS[key][1]; key = TOOL_ALIAS[key][0]; }
  if (!TOOLS[key]) return;
  if (key === 'calc' && sub) calcWant = sub;
  curTool = key;
  toolTimers.forEach(clearInterval); toolTimers = [];
  document.querySelectorAll('.tool-panel').forEach(function(p) { p.classList.toggle('active', p.getAttribute('data-tool') === key); });
  tEl('toolTitle').textContent = TOOLS[key];
  tEl('toolSub').textContent = TOOL_SUB[key] || '';
  showView('tool');
  try { history.replaceState(null, '', '#' + tSlug(TOOLS[key])); } catch (e) {}
  document.title = TOOLS[key] + ' - Free Online Tool | Games Crusher 97';
  var init = { currency: fxInit, gold: auInit, stocks: stInit, weather: wxInit, calendar: clInit, calc: calcInit, image: imInit, qr: qrInit, password: pwInit, words: wcInit, bg: bgInit, pdf: pdfInit, prompt: ppInit, crypto: crInit, speed: function(f){ if (window.spInit) spInit(f); else window.spWant = 1; }, bugs: bfInit }[key];
  if (!toolInit[key]) { toolInit[key] = true; init(true); } else init(false);
}
/* Bugs Finder: loaded only when it is opened */
function bfInit(first) {
  if (!first) return;
  import('/assets/bugs-finder/ui.js').then(function(m) { m.init(); }).catch(function() {
    toolInit.bugs = false;
    tEl('bfResult').textContent = 'The tool could not be loaded. Please check your internet and open it again.';
  });
}
function goBack() {
  var cur = document.querySelector('.view.active');
  if (cur && cur.id === 'view-tool') showView('tools');
  else if (cur && cur.id === 'view-vcodes') openVouchers();
  else showView('home');
}
function toolLeft() {
  toolTimers.forEach(clearInterval); toolTimers = [];
  if (typeof qrStop === 'function') qrStop();
  if (window.spStop) spStop();
  if (location.hash) { try { history.replaceState(null, '', location.pathname + location.search); } catch (e) {} }
  document.title = 'Games Crusher 97 - Free Online Tools, Android Apps & Games';
}
tEl('toolRate').onclick = function() {
  var card = document.querySelector('#view-tools .game-card[data-tool="' + curTool + '"]');
  var b = card && card.querySelector('.det-btn');
  if (b) b.click();
};

/* ---------- shared: open a photo file as a canvas (max side in px) ---------- */
function imgToCanvas(file, max) {
  return new Promise(function(res, rej) {
    var url = URL.createObjectURL(file), im = new Image();
    im.onload = function() {
      var w = im.naturalWidth, h = im.naturalHeight, k = Math.min(1, max / Math.max(w, h));
      var c = document.createElement('canvas'); c.width = Math.max(1, Math.round(w * k)); c.height = Math.max(1, Math.round(h * k));
      var x = c.getContext('2d'); x.imageSmoothingQuality = 'high'; x.drawImage(im, 0, 0, c.width, c.height);
      URL.revokeObjectURL(url); res(c);
    };
    im.onerror = function() { URL.revokeObjectURL(url); rej(new Error('This file could not be opened as a photo.')); };
    im.src = url;
  });
}
function saveBlob(blob, name) {
  var u = URL.createObjectURL(blob), a = document.createElement('a'); a.href = u; a.download = name;
  document.body.appendChild(a); a.click(); setTimeout(function() { a.remove(); URL.revokeObjectURL(u); }, 1500);
}
function loadScript(src) {
  return new Promise(function(res, rej) {
    var sc = document.createElement('script'); sc.src = src; sc.async = true;
    sc.onload = res; sc.onerror = function() { rej(new Error('Could not load a part of the tool. Please check your internet and try again.')); };
    document.head.appendChild(sc);
  });
}
function errText(e) { return (e && e.message) || String(e || 'Unknown error'); }

/* ---------- 11. Background remover: free AI that runs in the browser (ormbg, Apache-2.0) ---------- */
var BG = { T: null, seg: null, loading: null, cut: null, blob: null, url: '', name: 'photo' };
function bgModel(msg) {
  if (BG.seg) return Promise.resolve(BG.seg);
  if (!BG.loading) {
    BG.loading = import('https://cdn.jsdelivr.net/npm/@huggingface/transformers@4.3.2/dist/transformers.min.js').then(function(T) {
      BG.T = T;
      return T.pipeline('background-removal', 'onnx-community/ormbg-ONNX', { dtype: 'q8', device: 'wasm',
        progress_callback: function(p) { if (p && p.status === 'progress' && /\.onnx$/.test(p.file || '')) msg('Downloading the AI (only the first time): ' + Math.round(p.progress || 0) + '%'); } });
    }).then(function(sg) { BG.seg = sg; return sg; }, function(e) { BG.loading = null; throw e; });
  }
  return BG.loading;
}
function bgInit(first) {
  if (!first) return;
  var msg = function(t) { tEl('bgMsg').textContent = t; };
  tEl('bgFile').addEventListener('change', function() {
    var f = this.files && this.files[0], inp = this; if (!f) return;
    BG.name = f.name.replace(/\.[^.]+$/, '') || 'photo';
    tEl('bgOut').style.display = 'none'; inp.disabled = true; msg('Opening the photo...');
    imgToCanvas(f, 2048).then(function(c) {
      tEl('bgA').src = c.toDataURL('image/jpeg', 0.9);
      msg('Loading the AI...');
      return bgModel(msg).then(function(sg) {
        msg('Removing the background... please wait (up to a minute on phones).');
        return new Promise(function(r) { setTimeout(r, 60); }).then(function() {
          return sg(BG.T.RawImage && BG.T.RawImage.fromCanvas ? BG.T.RawImage.fromCanvas(c) : c.toDataURL('image/png'));
        });
      });
    }).then(function(out) {
      var im = Array.isArray(out) ? out[0] : out;
      var px = im.channels === 4 ? im.data : im.rgba().data;
      var cv = document.createElement('canvas'); cv.width = im.width; cv.height = im.height;
      cv.getContext('2d').putImageData(new ImageData(new Uint8ClampedArray(px), im.width, im.height), 0, 0);
      BG.cut = cv; bgPaint(); tEl('bgOut').style.display = 'block';
      msg('Done! Pick a new background if you like, then View or Download.');
    }).catch(function(e) {
      msg('Sorry, it did not work on this device (' + errText(e) + '). Try a smaller photo, or Chrome on a computer.');
    }).then(function() { inp.disabled = false; inp.value = ''; });
  });
  tEl('bgBack').addEventListener('change', function() { tEl('bgColW').style.display = this.value === 'custom' ? '' : 'none'; bgPaint(); });
  tEl('bgCol').addEventListener('input', bgPaint);
  tEl('bgView').onclick = function() { if (BG.url) openLightbox(BG.url, 'Photo without background'); };
  tEl('bgDl').onclick = function() { if (BG.blob) saveBlob(BG.blob, BG.name + (tEl('bgBack').value ? '-new-background.png' : '-no-background.png')); };
}
function bgPaint() {
  if (!BG.cut) return;
  var v = tEl('bgBack').value, col = v === 'custom' ? tEl('bgCol').value : v;
  var c = document.createElement('canvas'); c.width = BG.cut.width; c.height = BG.cut.height;
  var x = c.getContext('2d');
  if (col) { x.fillStyle = col; x.fillRect(0, 0, c.width, c.height); }
  x.drawImage(BG.cut, 0, 0);
  tEl('bgB').classList.toggle('tchk', !col);
  c.toBlob(function(b) {
    if (!b) return;
    if (BG.url) URL.revokeObjectURL(BG.url);
    BG.blob = b; BG.url = URL.createObjectURL(b); tEl('bgB').src = BG.url;
  }, 'image/png');
}

/* ---------- 12. PDF tools: photos to PDF, merge, compress (pdf-lib MIT + pdf.js Apache-2.0, all in the browser) ---------- */
var PD = { mode: 'img', files: [], out: null, name: 'document.pdf', libP: null, jsP: null };
function pdfLib() {
  if (window.PDFLib) return Promise.resolve(window.PDFLib);
  return PD.libP || (PD.libP = loadScript('https://cdnjs.cloudflare.com/ajax/libs/pdf-lib/1.17.1/pdf-lib.min.js').then(function() { return window.PDFLib; }, function(e) { PD.libP = null; throw e; }));
}
function pdfJs() {
  var base = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/6.5.438/';
  return PD.jsP || (PD.jsP = import(base + 'pdf.min.mjs').then(function(L) {
    return fetch(base + 'pdf.worker.min.mjs').then(function(r) { if (!r.ok) throw new Error('worker'); return r.text(); }).then(function(code) {
      L.GlobalWorkerOptions.workerPort = new Worker(URL.createObjectURL(new Blob([code], { type: 'text/javascript' })), { type: 'module' });
      return L;
    }).catch(function() { L.GlobalWorkerOptions.workerSrc = base + 'pdf.worker.min.mjs'; return L; });
  }, function(e) { PD.jsP = null; throw e; }));
}
var PDF_MODES = {
  img: { t: '&#128247; Choose photos', s: 'Choose one or more photos. You can change the order.', acc: 'image/*', multi: true, go: 'Make PDF' },
  merge: { t: '&#128206; Choose PDF files', s: 'Choose two or more PDFs. You can change the order.', acc: 'application/pdf,.pdf', multi: true, go: 'Merge PDFs' },
  comp: { t: '&#128476;&#65039; Choose a PDF', s: 'Choose one PDF to make it smaller.', acc: 'application/pdf,.pdf', multi: false, go: 'Compress PDF' }
};
function pdfInit(first) {
  if (!first) return;
  tEl('pdfMode').addEventListener('change', function() { PD.mode = this.value; PD.files = []; pdfSetMode(); });
  tEl('pdfFile').addEventListener('change', function() {
    var add = Array.prototype.slice.call(this.files || []);
    PD.files = PDF_MODES[PD.mode].multi ? PD.files.concat(add) : add.slice(0, 1);
    this.value = ''; tEl('pdfRes').style.display = 'none'; tEl('pdfMsg').textContent = ''; pdfList();
  });
  tEl('pdfList').addEventListener('click', function(e) {
    var b = e.target.closest('button'); if (!b) return;
    var i = +b.getAttribute('data-i'), a = b.getAttribute('data-a'), f = PD.files;
    if (a === 'x') f.splice(i, 1);
    else { var j = a === 'u' ? i - 1 : i + 1; if (j >= 0 && j < f.length) { var t = f[i]; f[i] = f[j]; f[j] = t; } }
    pdfList();
  });
  tEl('pdfGo').onclick = pdfRun;
  tEl('pdfView').onclick = function() { if (PD.out) pdfvOpen(PD.out, PD.name); };
  tEl('pdfDl').onclick = function() { if (PD.out) saveBlob(new Blob([PD.out], { type: 'application/pdf' }), PD.name); };
  tEl('pdfvDl').onclick = function() { if (PD.viewing) saveBlob(new Blob([PD.viewing.bytes], { type: 'application/pdf' }), PD.viewing.name); };
  document.addEventListener('keydown', function(e) { if (e.key === 'Escape') pdfvClose(); });
  pdfSetMode();
}
function pdfSetMode() {
  var m = PDF_MODES[PD.mode], inp = tEl('pdfFile');
  tEl('pdfDropT').innerHTML = m.t; tEl('pdfDropS').textContent = m.s;
  inp.accept = m.acc; inp.multiple = m.multi;
  tEl('pdfGo').textContent = m.go;
  tEl('pdfOptImg').style.display = PD.mode === 'img' ? '' : 'none';
  tEl('pdfOptComp').style.display = PD.mode === 'comp' ? '' : 'none';
  tEl('pdfRes').style.display = 'none'; tEl('pdfMsg').textContent = ''; pdfList();
}
function pdfList() {
  var box = tEl('pdfList'); box.textContent = '';
  PD.files.forEach(function(f, i) {
    var d = document.createElement('div'); d.className = 'pdf-item';
    var n = document.createElement('span'); n.textContent = (i + 1) + '. ' + f.name;
    var z = document.createElement('small'); z.textContent = fmtBytes(f.size);
    d.appendChild(n); d.appendChild(z);
    [['u', '&#9650;', 'Move up'], ['d', '&#9660;', 'Move down'], ['x', '&#10005;', 'Remove']].forEach(function(b) {
      if (!PDF_MODES[PD.mode].multi && b[0] !== 'x') return;
      var bt = document.createElement('button'); bt.type = 'button'; bt.innerHTML = b[1]; bt.title = b[2]; bt.setAttribute('aria-label', b[2]);
      bt.setAttribute('data-i', i); bt.setAttribute('data-a', b[0]); d.appendChild(bt);
    });
    box.appendChild(d);
  });
}
function canvasJpeg(c, q) { return new Promise(function(r) { c.toBlob(function(b) { b.arrayBuffer().then(function(a) { r(new Uint8Array(a)); }); }, 'image/jpeg', q); }); }
function pdfRun() {
  var mode = PD.mode, files = PD.files.slice(), msg = function(t) { tEl('pdfMsg').textContent = t; };
  if (!files.length) { msg('Please choose ' + (mode === 'img' ? 'at least one photo.' : mode === 'merge' ? 'at least two PDF files.' : 'a PDF file.')); return; }
  if (mode === 'merge' && files.length < 2) { msg('Please choose at least two PDF files to merge.'); return; }
  tEl('pdfGo').disabled = true; tEl('pdfRes').style.display = 'none'; msg('Working... please wait.');
  var before = files.reduce(function(a, f) { return a + f.size; }, 0);
  (mode === 'comp' ? Promise.all([pdfLib(), pdfJs()]) : pdfLib().then(function(L) { return [L]; })).then(function(libs) {
    var L = libs[0], doc;
    return L.PDFDocument.create().then(function(d) {
      doc = d; doc.setProducer('Games Crusher 97 - gamescrusher97.com'); doc.setCreator('Games Crusher 97 PDF Tools');
      var chain = Promise.resolve();
      if (mode === 'img') {
        var size = tEl('pdfSize').value, mg = +tEl('pdfMargin').value;
        files.forEach(function(f, i) {
          chain = chain.then(function() {
            msg('Adding photo ' + (i + 1) + ' of ' + files.length + '...');
            return imgToCanvas(f, 2400).then(function(c) {
              var x = document.createElement('canvas'); x.width = c.width; x.height = c.height;
              var g = x.getContext('2d'); g.fillStyle = '#fff'; g.fillRect(0, 0, x.width, x.height); g.drawImage(c, 0, 0);
              return canvasJpeg(x, 0.9).then(function(bytes) { return doc.embedJpg(bytes); }).then(function(img) {
                var pw, ph, land = img.width > img.height;
                if (size === 'fit') { pw = img.width * 0.75 + mg * 2; ph = img.height * 0.75 + mg * 2; }
                else { var A = size === 'a4' ? [595.28, 841.89] : [612, 792]; pw = land ? A[1] : A[0]; ph = land ? A[0] : A[1]; }
                var k = Math.min((pw - mg * 2) / img.width, (ph - mg * 2) / img.height), w = img.width * k, h = img.height * k;
                doc.addPage([pw, ph]).drawImage(img, { x: (pw - w) / 2, y: (ph - h) / 2, width: w, height: h });
              });
            });
          });
        });
      } else if (mode === 'merge') {
        files.forEach(function(f, i) {
          chain = chain.then(function() {
            msg('Adding PDF ' + (i + 1) + ' of ' + files.length + '...');
            return f.arrayBuffer().then(function(a) { return L.PDFDocument.load(a, { ignoreEncryption: true }); })
              .then(function(src) { return doc.copyPages(src, src.getPageIndices()); })
              .then(function(pages) { pages.forEach(function(p) { doc.addPage(p); }); })
              .catch(function(e) { throw new Error('"' + f.name + '" could not be read (' + errText(e) + '). If it has a password, remove it first.'); });
          });
        });
      } else {
        var Q = { high: [1.6, 0.75], med: [1.3, 0.6], low: [1.0, 0.45] }[tEl('pdfQual').value];
        chain = files[0].arrayBuffer().then(function(a) { return libs[1].getDocument({ data: new Uint8Array(a) }).promise; }).then(function(src) {
          var c2 = Promise.resolve();
          for (var n = 1; n <= src.numPages; n++) (function(n) {
            c2 = c2.then(function() {
              msg('Making page ' + n + ' of ' + src.numPages + ' smaller...');
              return src.getPage(n).then(function(pg) {
                var v1 = pg.getViewport({ scale: 1 }), v = pg.getViewport({ scale: Q[0] });
                var c = document.createElement('canvas'); c.width = Math.ceil(v.width); c.height = Math.ceil(v.height);
                var g = c.getContext('2d'); g.fillStyle = '#fff'; g.fillRect(0, 0, c.width, c.height);
                return pg.render({ canvasContext: g, canvas: c, viewport: v }).promise.then(function() { return canvasJpeg(c, Q[1]); })
                  .then(function(bytes) { return doc.embedJpg(bytes); })
                  .then(function(img) { doc.addPage([v1.width, v1.height]).drawImage(img, { x: 0, y: 0, width: v1.width, height: v1.height }); pg.cleanup(); });
              });
            });
          })(n);
          return c2.then(function() { pdfFree(src); });
        });
      }
      return chain;
    }).then(function() { msg('Saving...'); return doc.save(); }).then(function(bytes) {
      var base = mode === 'img' ? 'photos' : mode === 'merge' ? 'merged' : files[0].name.replace(/\.pdf$/i, '') + '-small';
      PD.out = bytes; PD.name = base + '.pdf';
      var info = 'Your PDF is ready: ' + doc.getPageCount() + ' page' + (doc.getPageCount() === 1 ? '' : 's') + ', ' + fmtBytes(bytes.length) + '.';
      if (mode === 'comp') {
        var p = Math.round((1 - bytes.length / before) * 100);
        info += p > 0 ? ' It is ' + p + '% smaller (was ' + fmtBytes(before) + ').' : ' It is not smaller than the original (' + fmtBytes(before) + '). Try "Smallest", or keep your original file.';
      }
      tEl('pdfInfo').textContent = info; tEl('pdfRes').style.display = 'block'; msg('');
    });
  }).catch(function(e) { msg('Sorry, something went wrong: ' + errText(e)); })
    .then(function() { tEl('pdfGo').disabled = false; });
}
function pdfFree(doc) { try { if (doc.destroy) doc.destroy(); else if (doc.loadingTask) doc.loadingTask.destroy(); else if (doc.cleanup) doc.cleanup(); } catch (e) {} }
/* PDF viewer: draws every page, works on phones too */
function pdfvOpen(bytes, name) {
  var box = tEl('pdfvB'), run = (PD.viewRun = (PD.viewRun || 0) + 1);
  PD.viewing = { bytes: bytes, name: name };
  tEl('pdfvT').textContent = name; box.innerHTML = '<p class="tmeta">Opening...</p>';
  tEl('pdfv').classList.add('open'); document.body.style.overflow = 'hidden';
  pdfJs().then(function(L) { return L.getDocument({ data: bytes.slice() }).promise; }).then(function(doc) {
    if (run !== PD.viewRun) return;
    box.textContent = ''; PD.viewDoc = doc;
    var W = Math.min(box.clientWidth - 24, 900), dpr = Math.min(window.devicePixelRatio || 1, 2), chain = Promise.resolve();
    for (var n = 1; n <= doc.numPages; n++) (function(n) {
      chain = chain.then(function() {
        if (run !== PD.viewRun) return;
        return doc.getPage(n).then(function(pg) {
          var v0 = pg.getViewport({ scale: 1 }), v = pg.getViewport({ scale: W / v0.width * dpr });
          var c = document.createElement('canvas'); c.width = Math.ceil(v.width); c.height = Math.ceil(v.height); c.style.width = W + 'px';
          box.appendChild(c);
          return pg.render({ canvasContext: c.getContext('2d'), canvas: c, viewport: v }).promise;
        });
      });
    })(n);
    return chain;
  }).catch(function(e) { if (run === PD.viewRun) box.innerHTML = ''; var p = document.createElement('p'); p.className = 'tmeta'; p.textContent = 'This PDF could not be shown here (' + errText(e) + '). You can still download it.'; box.appendChild(p); });
}
function pdfvClose() {
  var v = tEl('pdfv'); if (!v || !v.classList.contains('open')) return;
  PD.viewRun = (PD.viewRun || 0) + 1; v.classList.remove('open'); document.body.style.overflow = '';
  tEl('pdfvB').textContent = ''; if (PD.viewDoc) { pdfFree(PD.viewDoc); PD.viewDoc = null; }
}

/* ---------- 13. Photo to prompt (Google Gemini AI through our server; free daily limit) ---------- */
var PP_URL = 'https://us-central1-glass-marble-balls.cloudfunctions.net/photoPrompt';
var PP = { img: '' };
function ppUsage(d) {
  if (!d || !d.limit) return;
  var full = d.used >= d.limit;
  tEl('ppUse').innerHTML = 'Free prompts today: <b>' + nf(Math.min(d.used, d.limit), 0) + '</b> of <b>' + nf(d.limit, 0) + '</b> used' + (full ? ' &ndash; the limit for today is reached. Please come back tomorrow.' : ' (it starts again every day).');
}
function ppInit(first) {
  fetch(PP_URL, { cache: 'no-store' }).then(function(r) { return r.json(); }).then(ppUsage).catch(function() {});
  if (!first) return;
  var msg = function(t) { tEl('ppMsg').textContent = t; };
  tEl('ppFile').addEventListener('change', function() {
    var f = this.files && this.files[0]; if (!f) return;
    this.value = ''; PP.img = ''; tEl('ppGo').disabled = true; tEl('ppOut').style.display = 'none'; msg('Opening the photo...');
    imgToCanvas(f, 1024).then(function(c) {
      var x = document.createElement('canvas'); x.width = c.width; x.height = c.height;
      var g = x.getContext('2d'); g.fillStyle = '#fff'; g.fillRect(0, 0, x.width, x.height); g.drawImage(c, 0, 0);
      var u = x.toDataURL('image/jpeg', 0.85);
      PP.img = u.split(',')[1]; tEl('ppImg').src = u; tEl('ppPrev').style.display = 'block';
      tEl('ppGo').disabled = false; msg('Now press "Make prompt".');
    }).catch(function(e) { msg(errText(e)); });
  });
  tEl('ppGo').onclick = function() {
    if (!PP.img) return;
    var b = this; b.disabled = true; tEl('ppOut').style.display = 'none'; msg('The AI is looking at your photo... (about 5-15 seconds)');
    fetch(PP_URL, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ img: PP.img, style: tEl('ppStyle').value }) })
      .then(function(r) { return r.json().catch(function() { return { error: 'The server did not answer. Please try again.' }; }); })
      .then(function(j) {
        ppUsage(j);
        if (!j.prompt) { msg(j.error || 'Sorry, no prompt was made. Please try again.'); return; }
        tEl('ppText').value = j.prompt; tEl('ppOut').style.display = 'block'; msg('');
      })
      .catch(function() { msg('Could not reach the server. Please check your internet and try again.'); })
      .then(function() { b.disabled = false; });
  };
  tEl('ppCopy').onclick = function() {
    var t = tEl('ppText').value, b = this, ok = function() { b.innerHTML = '&#10004; Copied'; setTimeout(function() { b.innerHTML = '&#128203; Copy prompt'; }, 1800); };
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(t).then(ok, function() { tEl('ppText').select(); document.execCommand('copy'); ok(); });
    else { tEl('ppText').select(); document.execCommand('copy'); ok(); }
  };
}

/* ---------- number helpers ---------- */
function nf(n, max, min) {
  if (!isFinite(n)) return '-';
  return new Intl.NumberFormat(undefined, { maximumFractionDigits: max == null ? 2 : max, minimumFractionDigits: min || 0 }).format(n);
}
function smartDp(n) { var a = Math.abs(n); return a >= 100 ? 2 : a >= 1 ? 4 : a >= 0.01 ? 5 : 8; }
function money(n, cur) {
  try { return new Intl.NumberFormat(undefined, { style: 'currency', currency: cur, currencyDisplay: 'code', maximumFractionDigits: 2, minimumFractionDigits: 2 }).format(n).replace(/ /g, ' '); }
  catch (e) { return nf(n, 2, 2) + ' ' + cur; }
}
function ago(ms) {
  var s = Math.max(0, (Date.now() - ms) / 1000);
  if (s < 90) return 'just now';
  if (s < 3600) return Math.round(s / 60) + ' min ago';
  if (s < 172800) return Math.round(s / 3600) + ' hours ago';
  return Math.round(s / 86400) + ' days ago';
}
function whenText(ms) { return new Date(ms).toLocaleString(undefined, { day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' }); }
function getJSON(url, ms) {
  return new Promise(function(res, rej) {
    var done = false, t = setTimeout(function() { if (!done) { done = true; rej(new Error('timeout')); } }, ms || 9000);
    fetch(url, { cache: 'no-store' }).then(function(r) { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); })
      .then(function(j) { if (!done) { done = true; clearTimeout(t); res(j); } })
      .catch(function(e) { if (!done) { done = true; clearTimeout(t); rej(e); } });
  });
}

/* ---------- exchange rates: 3 free sources + last good copy ---------- */
var FX = null, fxLoading = null;
var FX_SOURCES = [
  function() { return getJSON('https://api.coingecko.com/api/v3/exchange_rates', 10000).then(function(j) {
    var R = j && j.rates, u = R && R.usd && R.usd.value, live = {};
    if (!(u > 0)) throw new Error('bad');
    Object.keys(R).forEach(function(k) { var x = R[k]; if (x && x.type === 'fiat' && x.value > 0 && /^[a-z]{3}$/.test(k)) live[k.toUpperCase()] = x.value / u; });
    if (!live.INR || !live.AED || !live.EUR) throw new Error('bad');
    live.USD = 1;
    return getJSON('https://open.er-api.com/v6/latest/USD', 8000).then(function(e) { return e && e.rates ? e.rates : {}; }).catch(function() { return {}; }).then(function(all) {
      var r = {}; Object.keys(all).forEach(function(k) { if (all[k] > 0) r[k] = all[k]; }); Object.keys(live).forEach(function(k) { r[k] = live[k]; });
      return { r: r, t: Date.now() };
    });
  }); },
  function() { return getJSON('https://open.er-api.com/v6/latest/USD').then(function(j) {
    if (j.result !== 'success' || !j.rates || !j.rates.INR) throw new Error('bad'); return { r: j.rates, t: j.time_last_update_unix * 1000 }; }); },
  function() { return getJSON('https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/usd.json').then(fxFaw); },
  function() { return getJSON('https://latest.currency-api.pages.dev/v1/currencies/usd.json').then(fxFaw); }
];
function fxFaw(j) {
  if (!j || !j.usd || !j.usd.inr) throw new Error('bad');
  var r = {}, NOT = { xau: 1, xag: 1, xpt: 1, xpd: 1, xdr: 1 };
  Object.keys(j.usd).forEach(function(k) { if (/^[a-z]{3}$/.test(k) && !NOT[k] && j.usd[k] > 0) r[k.toUpperCase()] = j.usd[k]; });
  r.USD = 1;
  return { r: r, t: Date.parse(j.date + 'T00:00:00Z'), xau: j.usd.xau, xag: j.usd.xag };
}
function loadFX(force) {
  if (FX && !FX.cached && !force && Date.now() - FX.got < 60000) return Promise.resolve(FX);
  if (fxLoading) return fxLoading;
  var i = 0;
  fxLoading = new Promise(function(res) {
    (function next() {
      if (i >= FX_SOURCES.length) {
        var c = null; try { c = JSON.parse(tStore.get('gc97_fx') || 'null'); } catch (e) {}
        if (c && c.r) { c.cached = true; FX = c; } res(FX); return;
      }
      FX_SOURCES[i++]().then(function(d) {
        d.got = Date.now(); FX = d; tStore.set('gc97_fx', JSON.stringify({ r: d.r, t: d.t, got: d.got })); res(FX);
      }).catch(next);
    })();
  }).then(function(v) { fxLoading = null; return v; });
  return fxLoading;
}
var CUR_TOP = ['USD','AED','INR','EUR','GBP','SAR','PKR','QAR','KWD','OMR','BHD','BDT','NPR','LKR','PHP','CAD','AUD','SGD','MYR','JPY','CNY','CHF','TRY','EGP','ZAR','NZD','HKD','THB','IDR','KRW','RUB','BRL','MXN'];
var curNames = null;
function curName(c) {
  if (curNames === null) { try { curNames = new Intl.DisplayNames(['en'], { type: 'currency' }); } catch (e) { curNames = false; } }
  var n = ''; try { n = curNames ? curNames.of(c) : ''; } catch (e) {}
  return n && n !== c ? n : '';
}
function fillCurSelect(sel, rates, val) {
  var all = Object.keys(rates).filter(function(c) { return /^[A-Z]{3}$/.test(c); });
  var top = CUR_TOP.filter(function(c) { return rates[c]; });
  var rest = all.filter(function(c) { return top.indexOf(c) < 0; }).sort();
  sel.textContent = '';
  [['Popular', top], ['All currencies', rest]].forEach(function(g) {
    var og = document.createElement('optgroup'); og.label = g[0];
    g[1].forEach(function(c) { var o = document.createElement('option'); o.value = c; var nm = curName(c); o.textContent = c + (nm ? ' - ' + nm : ''); og.appendChild(o); });
    sel.appendChild(og);
  });
  if (val && rates[val]) sel.value = val;
}
function defaultCur() {
  var tz = ''; try { tz = Intl.DateTimeFormat().resolvedOptions().timeZone || ''; } catch (e) {}
  var map = { 'Asia/Dubai': 'AED', 'Asia/Kolkata': 'INR', 'Asia/Calcutta': 'INR', 'Asia/Riyadh': 'SAR', 'Asia/Karachi': 'PKR', 'Asia/Qatar': 'QAR', 'Asia/Kuwait': 'KWD', 'Asia/Muscat': 'OMR', 'Asia/Bahrain': 'BHD', 'Asia/Dhaka': 'BDT', 'Asia/Kathmandu': 'NPR', 'Europe/London': 'GBP', 'Asia/Manila': 'PHP', 'Asia/Colombo': 'LKR', 'Asia/Singapore': 'SGD', 'Australia/Sydney': 'AUD', 'Asia/Tokyo': 'JPY' };
  if (map[tz]) return map[tz];
  if (/^Europe\/(Berlin|Paris|Rome|Madrid|Amsterdam|Brussels|Vienna|Lisbon|Dublin|Athens|Helsinki)/.test(tz)) return 'EUR';
  if (/^America\/(Toronto|Vancouver)/.test(tz)) return 'CAD';
  return 'USD';
}

/* ---------- 1. currency converter ---------- */
function fxInit(first) {
  if (first) {
    ['fxAmt', 'fxFrom', 'fxTo'].forEach(function(id) { tEl(id).addEventListener('input', fxCalc); tEl(id).addEventListener('change', fxCalc); });
    tEl('fxSwap').onclick = function() { var a = tEl('fxFrom').value; tEl('fxFrom').value = tEl('fxTo').value; tEl('fxTo').value = a; fxCalc(); };
  }
  fxLoad(first);
  toolTimers.push(setInterval(function() { fxLoad(false, true); }, 60000));
  toolTimers.push(setInterval(fxMeta, 60000));
}
function fxLoad(first, force) {
  loadFX(force).then(function(d) {
    if (!d) { rzOff(tEl('fxPop').closest('.rz-fx')); tEl('fxMeta').innerHTML = 'Could not load rates right now. Please check your internet and try again.'; tEl('fxOut').textContent = '-'; return; }
    if (first || !tEl('fxFrom').options.length) {
      var dc = defaultCur(), from = tStore.get('gc97_fxf') || (dc === 'INR' ? 'USD' : dc), to = tStore.get('gc97_fxt') || (from === 'INR' ? 'USD' : 'INR');
      fillCurSelect(tEl('fxFrom'), d.r, from); fillCurSelect(tEl('fxTo'), d.r, to);
    }
    fxCalc();
  });
}
function fxMeta() {
  var d = FX, m = tEl('fxMeta');
  if (!d) return;
  m.innerHTML = '<span class="live' + (d.cached ? ' old' : '') + '"></span>' + (d.cached ? 'Offline: showing the last saved rates from ' : 'Rates updated ') + whenText(d.t) + ' (' + ago(d.t) + '). They refresh automatically.';
}
function fxCalc() {
  var d = FX; if (!d) return;
  var f = tEl('fxFrom').value, t = tEl('fxTo').value, a = parseFloat(tEl('fxAmt').value);
  if (!d.r[f] || !d.r[t]) return;
  tStore.set('gc97_fxf', f); tStore.set('gc97_fxt', t);
  if (!isFinite(a)) a = 0;
  var rate = d.r[t] / d.r[f], out = a * rate;
  tEl('fxOut').textContent = nf(a, 6) + ' ' + f + ' = ' + nf(out, smartDp(out)) + ' ' + t;
  tEl('fxRate').textContent = '1 ' + f + ' = ' + nf(rate, smartDp(rate)) + ' ' + t + '   ·   1 ' + t + ' = ' + nf(1 / rate, smartDp(1 / rate)) + ' ' + f;
  fxMeta();
  tEl('fxPopTitle').textContent = nf(a, 6) + ' ' + f + ' in popular currencies';
  var rows = CUR_TOP.filter(function(c) { return c !== f && d.r[c]; }).slice(0, 14);
  var tb = tEl('fxPop'); tb.textContent = '';
  rows.forEach(function(c) {
    var v = a * d.r[c] / d.r[f], tr = document.createElement('tr');
    var td1 = document.createElement('td'); td1.textContent = c + (curName(c) ? ' · ' + curName(c) : '');
    var td2 = document.createElement('td'); td2.className = 'n'; td2.textContent = nf(v, smartDp(v));
    tr.appendChild(td1); tr.appendChild(td2); tb.appendChild(tr);
  });
}

/* ---------- 2. gold & silver ---------- */
var METAL = null;
var OZ = 31.1034768;
function loadMetal(force) {
  if (METAL && !METAL.cached && !force && Date.now() - (METAL.got || 0) < 50000) return Promise.resolve(METAL);
  function goldApi() {
    return Promise.all([getJSON('https://api.gold-api.com/price/XAU'), getJSON('https://api.gold-api.com/price/XAG')]).then(function(a) {
      if (!(a[0].price > 0 && a[1].price > 0)) throw new Error('bad');
      return { au: a[0].price, ag: a[1].price, t: Date.parse(a[0].updatedAt) || Date.now(), live: true };
    });
  }
  function faw(url) {
    return function() { return getJSON(url).then(function(j) {
      var au = j.usd && j.usd.xau, ag = j.usd && j.usd.xag;
      if (!(au > 0 && ag > 0)) throw new Error('bad');
      return { au: 1 / au, ag: 1 / ag, t: Date.parse(j.date + 'T00:00:00Z'), live: false };
    }); };
  }
  var src = [goldApi, faw('https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/usd.json'), faw('https://latest.currency-api.pages.dev/v1/currencies/usd.json')], i = 0;
  return new Promise(function(res) {
    (function next() {
      if (i >= src.length) {
        var c = null; try { c = JSON.parse(tStore.get('gc97_metal') || 'null'); } catch (e) {}
        if (c && c.au) { c.cached = true; METAL = c; } res(METAL); return;
      }
      src[i++]().then(function(d) { d.got = Date.now(); METAL = d; tStore.set('gc97_metal', JSON.stringify(d)); res(d); }).catch(next);
    })();
  });
}
function auCurNow() { return tStore.get('gc97_auc') || (tEl('auCur') && tEl('auCur').value) || defaultCur(); }
function auUnitNow() { return parseFloat(tStore.get('gc97_auu') || (tEl('auUnit') && tEl('auUnit').value) || '1') || 1; }
var AU_UNIT_SHORT = { '1': 'gram', '10': '10 g', '11.6638': 'tola', '31.1035': 'oz', '1000': 'kg' };
// today's change = live price now vs yesterday's closing price, in the chosen currency (only when the price is live)
function metalChg(sym, usd, cur) {
  var c = TKR.chg && TKR.chg.close, fx = FX && FX.r, l = cur.toLowerCase();
  if (!(METAL && METAL.live) || !c || !(c[sym] > 0) || !fx || !(fx[cur] > 0) || !(c[l] > 0)) return null;
  return ((usd * fx[cur]) / ((1 / c[sym]) * c[l]) - 1) * 100;
}
function auInit(first) {
  if (first) {
    tEl('auCur').addEventListener('change', function() { tStore.set('gc97_auc', tEl('auCur').value); auDraw(); });
    tEl('auUnit').addEventListener('change', function() { tStore.set('gc97_auu', tEl('auUnit').value); auDraw(); });
    var u = tStore.get('gc97_auu'); if (u) tEl('auUnit').value = u;
  }
  Promise.all([loadFX(), loadMetal()]).then(function(r) {
    var fx = r[0];
    if (fx && (first || !tEl('auCur').options.length)) fillCurSelect(tEl('auCur'), fx.r, tStore.get('gc97_auc') || defaultCur());
    auDraw();
  });
  tkrChange().then(function() { if (METAL && FX) auDraw(); });
  toolTimers.push(setInterval(function() { loadMetal(true).then(auDraw); }, 60000));
  toolTimers.push(setInterval(function() { loadFX(true).then(auDraw); }, 60000));
}
function auDraw() {
  var m = METAL, fx = FX, meta = tEl('auMeta');
  if (!m || !fx) { document.querySelectorAll('.rz-au, .rz-ag').forEach(function(x) { x.classList.add('rz0'); }); meta.textContent = 'Could not load prices right now. Please check your internet and try again.'; return; }
  var cur = tEl('auCur').value || 'USD', k = fx.r[cur] || 1, g = parseFloat(tEl('auUnit').value) || 1;
  var lbl = tEl('auUnit').options[tEl('auUnit').selectedIndex].text;
  tEl('auHead1').textContent = tEl('auHead2').textContent = lbl + ' (' + cur + ')';
  var auG = m.au / OZ * k * g, agG = m.ag / OZ * k * g;
  function rows(id, list) {
    var tb = tEl(id); tb.textContent = '';
    list.forEach(function(r) {
      var tr = document.createElement('tr'), a = document.createElement('td'), b = document.createElement('td');
      a.textContent = r[0]; b.className = 'n'; b.textContent = money(r[1], cur);
      tr.appendChild(a); tr.appendChild(b); tb.appendChild(tr);
    });
  }
  rows('auGold', [['24K (99.9%)', auG], ['22K (91.6%)', auG * 22 / 24], ['21K (87.5%)', auG * 21 / 24], ['18K (75%)', auG * 18 / 24]]);
  rows('auSilver', [['Fine silver (99.9%)', agG], ['Sterling silver (92.5%)', agG * 0.925]]);
  // the same "today" change as the live price line at the top
  [['auGold', metalChg('xau', m.au, cur)], ['auSilver', metalChg('xag', m.ag, cur)]].forEach(function(x) {
    var td = tEl(x[0]).querySelector('tr td.n'); if (td && x[1] != null) td.innerHTML = td.textContent + ' ' + crPct(x[1]);
  });
  if (typeof tkrBuild === 'function') tkrBuild();
  meta.innerHTML = '<span class="live' + (m.cached || !m.live ? ' old' : '') + '"></span>' +
    (m.cached ? 'Offline: showing the last saved price from ' : m.live ? 'Live price, updated ' : 'Daily price, updated ') + whenText(m.t) + ' (' + ago(m.t) + ').' +
    ' Gold ' + money(m.au, 'USD') + ' / Silver ' + money(m.ag, 'USD') + ' per ounce.';
}

/* ---------- 3. stocks (TradingView free widgets) ---------- */
function tvWidget(box, name, cfg) {
  box.textContent = '';
  var c = document.createElement('div'); c.className = 'tradingview-widget-container'; c.style.height = '100%'; c.style.width = '100%';
  var w = document.createElement('div'); w.className = 'tradingview-widget-container__widget'; w.style.height = '100%'; w.style.width = '100%';
  c.appendChild(w);
  var s = document.createElement('script'); s.type = 'text/javascript'; s.async = true;
  s.src = 'https://s3.tradingview.com/external-embedding/embed-widget-' + name + '.js';
  s.text = JSON.stringify(cfg);
  c.appendChild(s); box.appendChild(c);
}
/* real-time prices for shares and indices: our server asks Yahoo Finance (cached 30 s) */
var MKT_URL = 'https://us-central1-glass-marble-balls.cloudfunctions.net/marketQuotes';
var ST_GROUPS = [
  ['India indices', [['^BSESN', 'Sensex'], ['^NSEI', 'Nifty 50'], ['^NSEBANK', 'Bank Nifty']]],
  ['India shares', [['RELIANCE.NS', 'Reliance'], ['TCS.NS', 'TCS'], ['HDFCBANK.NS', 'HDFC Bank'], ['INFY.NS', 'Infosys'], ['SBIN.NS', 'SBI'], ['ICICIBANK.NS', 'ICICI Bank'], ['BHARTIARTL.NS', 'Bharti Airtel'], ['ITC.NS', 'ITC']]],
  ['USA indices', [['^GSPC', 'S&P 500'], ['^IXIC', 'Nasdaq'], ['^DJI', 'Dow Jones']]],
  ['USA shares', [['AAPL', 'Apple'], ['NVDA', 'Nvidia'], ['MSFT', 'Microsoft'], ['AMZN', 'Amazon'], ['GOOGL', 'Alphabet'], ['TSLA', 'Tesla'], ['META', 'Meta']]],
  ['World', [['^N225', 'Nikkei 225 (Japan)'], ['^GDAXI', 'DAX (Germany)'], ['^FTSE', 'FTSE 100 (UK)']]]
];
var ST_CHIPS = [['^BSESN', 'Sensex'], ['^NSEI', 'Nifty 50'], ['RELIANCE.NS', 'Reliance'], ['TCS.NS', 'TCS'], ['^GSPC', 'S&P 500'], ['AAPL', 'Apple'], ['NVDA', 'Nvidia'], ['TSLA', 'Tesla']];
var ST_RANGES = [['1d', '1 day'], ['5d', '5 days'], ['1mo', '1 month'], ['6mo', '6 months'], ['1y', '1 year'], ['5y', '5 years']];
var MKT = null, mktLoading = null, stSel = '^BSESN', stRange = '1d', stData = null, stDay = {}, stN = 0;
function stName(sym) { for (var g = 0; g < ST_GROUPS.length; g++) for (var i = 0; i < ST_GROUPS[g][1].length; i++) if (ST_GROUPS[g][1][i][0] === sym) return ST_GROUPS[g][1][i][1]; return ''; }
function stCurSign(sym, cur) {
  if (sym.charAt(0) === '^') return '';
  if (cur) return cur === 'INR' ? '₹' : cur === 'USD' ? '$' : cur + ' ';
  return /\.(NS|BO)$/.test(sym) ? '₹' : '$';
}
function stLive(t) { return t && Date.now() / 1000 - t < 300; }   // a new price in the last 5 minutes = market open now
function stTime(t) { var d = new Date(t * 1000), today = new Date().toDateString() === d.toDateString(); return d.toLocaleString(undefined, today ? { hour: '2-digit', minute: '2-digit' } : { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' }); }
function stChg(p, prev) {
  if (!(p > 0) || !(prev > 0)) return '<span class="peq">&ndash;</span>';
  var d = p - prev, pc = d / prev * 100, cls = pc > 0.005 ? 'pup' : pc < -0.005 ? 'pdn' : 'peq';
  return '<span class="' + cls + '">' + (pc > 0.005 ? '&#9650; +' : pc < -0.005 ? '&#9660; ' : '') + nf(pc, 2, 2) + '%</span>';
}
function loadMkt(force) {
  if (MKT && !MKT.cached && !force && Date.now() - MKT.got < 45000) return Promise.resolve(MKT);
  if (mktLoading) return mktLoading;
  mktLoading = getJSON(MKT_URL, 12000).then(function(j) {
    if (!j || !j.q || !Object.keys(j.q).length) throw new Error('bad');
    MKT = { q: j.q, at: j.at * 1000, got: Date.now() }; tStore.set('gc97_mkt', JSON.stringify(MKT)); return MKT;
  }).catch(function() {
    if (!MKT) { try { var c = JSON.parse(tStore.get('gc97_mkt') || 'null'); if (c && c.q) { c.cached = true; MKT = c; } } catch (e) {} }
    else MKT.cached = true;
    return MKT;
  }).then(function(v) { mktLoading = null; return v; });
  return mktLoading;
}
function stInit(first) {
  if (first) {
    var box = tEl('stChips');
    ST_CHIPS.forEach(function(c) { var b = document.createElement('button'); b.type = 'button'; b.className = 'tchip'; b.textContent = c[1]; b.setAttribute('data-s', c[0]); b.onclick = function() { stOpen(c[0], '1d', true); }; box.appendChild(b); });
    var inp = tEl('stFind'), sug = tEl('stSug'), tm = 0;
    inp.addEventListener('input', function() { clearTimeout(tm); var q = inp.value.trim(); if (q.length < 2) { sug.style.display = 'none'; return; } tm = setTimeout(function() { stSearch(q, false); }, 400); });
    inp.addEventListener('keydown', function(e) { if (e.key === 'Enter') { e.preventDefault(); stSearch(inp.value.trim(), true); } });
    tEl('stGo').onclick = function() { stSearch(inp.value.trim(), true); };
    document.addEventListener('click', function(e) { if (!e.target.closest('#stSug') && e.target !== inp) sug.style.display = 'none'; });
    tEl('stList').addEventListener('click', function(e) { var tr = e.target.closest('tr[data-s]'); if (tr) stOpen(tr.getAttribute('data-s'), '1d', true); });
    tEl('stBig').addEventListener('click', function(e) { var b = e.target.closest('[data-r]'); if (b) stOpen(stSel, b.getAttribute('data-r'), false); });
    tvWidget(tEl('tvQuotes'), 'market-quotes', { width: '100%', height: '100%', symbolsGroups: [
      { name: 'Commodities', symbols: [{ name: 'OANDA:XAUUSD', displayName: 'Gold (per ounce)' }, { name: 'OANDA:XAGUSD', displayName: 'Silver (per ounce)' }, { name: 'TVC:USOIL', displayName: 'Crude oil (WTI)' }, { name: 'TVC:UKOIL', displayName: 'Brent oil' }] }],
      showSymbolLogo: true, isTransparent: false, colorTheme: 'dark', locale: 'en' });
  }
  stOpen(stSel, '1d', false);
  loadMkt().then(stList);
  toolTimers.push(setInterval(function() { loadMkt(true).then(function() { stList(); tkrBuild(); }); if (stRange === '1d') stOpen(stSel, '1d', false, true); }, 60000));
  toolTimers.push(setInterval(stMeta, 20000));
}
function stSearch(q, pickFirst) {
  var sug = tEl('stSug'); if (!q) return;
  getJSON(MKT_URL + '?q=' + encodeURIComponent(q.slice(0, 40)), 10000).then(function(j) {
    var r = (j && j.results) || [];
    if (!r.length) { sug.innerHTML = '<button type="button" disabled>Nothing found. Try another name.</button>'; sug.style.display = 'block'; return; }
    if (pickFirst) { sug.style.display = 'none'; stOpen(r[0].s, '1d', true); return; }
    sug.textContent = '';
    r.forEach(function(x) {
      var b = document.createElement('button'); b.type = 'button';
      b.innerHTML = tkrEsc(x.n) + ' <small>' + tkrEsc(x.s) + ' &middot; ' + tkrEsc(x.ex) + '</small>';
      b.onclick = function() { sug.style.display = 'none'; tEl('stFind').value = ''; stOpen(x.s, '1d', true); };
      sug.appendChild(b);
    });
    sug.style.display = 'block';
  }).catch(function() { sug.innerHTML = '<button type="button" disabled>Search is not working right now. Try again.</button>'; sug.style.display = 'block'; });
}
function stOpen(sym, range, scroll, quiet) {
  var changed = sym !== stSel || range !== stRange;
  stSel = sym; stRange = range || '1d';
  var my = ++stN;
  if (changed && !quiet && stData) tEl('stBig').style.opacity = '0.55';
  document.querySelectorAll('#stChips .tchip').forEach(function(b) { b.classList.toggle('on', b.getAttribute('data-s') === sym); });
  document.querySelectorAll('#stList tr[data-s]').forEach(function(tr) { tr.classList.toggle('on', tr.getAttribute('data-s') === sym); });
  if (scroll) tEl('stBig').scrollIntoView({ behavior: 'smooth', block: 'start' });
  getJSON(MKT_URL + '?sym=' + encodeURIComponent(sym) + '&range=' + stRange, 12000).then(function(d) {
    if (my !== stN) return;
    if (!d || !(d.p > 0)) throw new Error('bad');
    if (stRange === '1d' && d.prev > 0) stDay[sym] = { prev: d.prev, hi: d.hi, lo: d.lo };
    stData = d; stBig();
  }).catch(function() {
    if (my !== stN) return;
    tEl('stBig').style.opacity = '';
    if (!stData || stData.s !== sym) { tEl('stBig').classList.add('rz0'); tEl('stBig').innerHTML = '<div style="text-align:center;color:#9a96c2">Could not load this price right now. Please try again in a minute.</div>'; }
  });
}
function stBig() {
  var d = stData, box = tEl('stBig'); box.style.opacity = '';
  var day = stDay[d.s] || (MKT && MKT.q[d.s] ? { prev: MKT.q[d.s].prev } : null), cs = stCurSign(d.s, d.cur), live = stLive(d.t);
  var nm = stName(d.s) || d.n, h = '<div class="cr-name">' + tkrEsc(nm) + ' <small>' + tkrEsc(d.s.replace(/\.NS$/, '')) + (d.ex ? ' &middot; ' + tkrEsc(d.ex) : '') + '</small></div>' +
    '<div class="tbig">' + cs + nf(d.p, 2, 2) + '</div>' +
    '<div>' + (day && day.prev ? stChg(d.p, day.prev) + ' <span class="cr-mute">today' + (day.prev ? ' (' + (d.p - day.prev >= 0 ? '+' : '') + nf(d.p - day.prev, 2, 2) + ')' : '') + '</span>' : '') + '</div>' +
    '<div class="tmeta" style="margin-top:6px"><span class="st-dot' + (live ? ' on' : '') + '"></span>' + (live ? 'Market open &middot; live price at ' + stTime(d.t) : 'Market closed &middot; last price at ' + stTime(d.t)) + ' (your time)</div>';
  h += '<div class="st-rng">' + ST_RANGES.map(function(r) { return '<button type="button" class="tchip' + (r[0] === stRange ? ' on' : '') + '" data-r="' + r[0] + '">' + r[1] + '</button>'; }).join('') + '</div>';
  var v = (d.pts || []).map(function(x) { return x[1]; });
  if (v.length > 2) {
    var mn = Math.min.apply(null, v), mx = Math.max.apply(null, v), up = v[v.length - 1] >= (stRange === '1d' && day && day.prev ? day.prev : v[0]), col = up ? '#4ade80' : '#ff7a7a', pth = crPath(v, 600, 190, 10);
    var t0 = d.pts[0][0], t1 = d.pts[d.pts.length - 1][0], fmt = function(t) { return new Date(t * 1000).toLocaleString(undefined, stRange === '1d' ? { hour: '2-digit', minute: '2-digit' } : stRange === '5d' || stRange === '1mo' ? { day: 'numeric', month: 'short' } : { month: 'short', year: 'numeric' }); };
    h += '<div class="cr-chart"><svg viewBox="0 0 600 190" preserveAspectRatio="none" role="img" aria-label="Price chart"><defs><linearGradient id="stG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="' + col + '" stop-opacity=".35"/><stop offset="1" stop-color="' + col + '" stop-opacity="0"/></linearGradient></defs>' +
      '<path d="' + pth + 'L600 190L0 190Z" fill="url(#stG)"/><path d="' + pth + '" fill="none" stroke="' + col + '" stroke-width="2.5" vector-effect="non-scaling-stroke"/></svg>' +
      '<div class="cr-ax"><span>' + fmt(t0) + '</span><span>High ' + cs + nf(mx, 2, 2) + ' &middot; Low ' + cs + nf(mn, 2, 2) + '</span><span>' + fmt(t1) + '</span></div></div>';
    if (stRange !== '1d') h += '<div class="tmeta">Change in ' + ST_RANGES.filter(function(r) { return r[0] === stRange; })[0][1] + ': ' + stChg(v[v.length - 1], v[0]) + '</div>';
  } else h += '<div class="tmeta">No chart for this time yet.</div>';
  var st = [];
  if (day && day.hi > 0) st.push(['Day high', cs + nf(day.hi, 2, 2)]);
  if (day && day.lo > 0) st.push(['Day low', cs + nf(day.lo, 2, 2)]);
  if (day && day.prev > 0) st.push(['Previous close', cs + nf(day.prev, 2, 2)]);
  if (st.length) h += '<div class="cr-stats">' + st.map(function(x) { return '<div><span>' + x[0] + '</span><b>' + x[1] + '</b></div>'; }).join('') + '</div>';
  box.classList.toggle('rz0', v.length <= 2); box.innerHTML = h;
}
function stMeta() {
  var m = MKT, el = tEl('stMeta'); if (!el) return;
  if (!m) { tEl('stList').classList.add('rz0'); el.textContent = 'Could not load prices right now. Please check your internet and try again.'; return; }
  el.innerHTML = '<span class="live' + (m.cached ? ' old' : '') + '"></span>' + (m.cached ? 'Offline: showing the last saved prices from ' : 'Prices updated ') + whenText(m.at) + ' (' + ago(m.at) + '). Green dot = market open now. Tap a row for its chart.';
}
function stList() {
  var m = MKT, el = tEl('stList'); stMeta(); if (!m) return;
  el.innerHTML = ST_GROUPS.map(function(g) {
    return '<div class="st-grp">' + g[0] + '</div><table class="ttable"><tbody>' + g[1].map(function(x) {
      var q = m.q[x[0]]; if (!q) return '';
      return '<tr data-s="' + x[0] + '" tabindex="0"' + (x[0] === stSel ? ' class="on"' : '') + '><td><span class="st-dot' + (stLive(q.t) ? ' on' : '') + '"></span>' + x[1] + '</td><td class="n">' + stCurSign(x[0]) + nf(q.p, 2, 2) + '</td><td class="n" style="width:92px">' + stChg(q.p, q.prev) + '</td></tr>';
    }).join('') + '</tbody></table>';
  }).join('');
}

/* ---------- 4. image compressor ---------- */
var IM = { img: null, name: '', size: 0, blob: null, url: '', t: 0 };
function fmtBytes(b) { return b < 1024 ? b + ' B' : b < 1048576 ? nf(b / 1024, 1) + ' KB' : nf(b / 1048576, 2) + ' MB'; }
function imInit(first) {
  if (!first) return;
  tEl('imFile').addEventListener('change', function() {
    var f = this.files && this.files[0]; if (!f) return;
    IM.name = f.name.replace(/\.[^.]+$/, ''); IM.size = f.size;
    var url = URL.createObjectURL(f), im = new Image();
    im.onload = function() {
      IM.img = im; tEl('imA').src = url; tEl('imAc').textContent = 'Original: ' + im.naturalWidth + ' x ' + im.naturalHeight + ', ' + fmtBytes(f.size);
      tEl('imW').value = Math.min(im.naturalWidth, 1920); tEl('imCtl').style.display = 'block';
      if (f.type === 'image/png' && f.size < 300000) tEl('imFmt').value = 'image/png';
      imRun();
    };
    im.onerror = function() { tEl('imSave').textContent = 'This file could not be opened as an image.'; };
    im.src = url;
  });
  tEl('imQ').addEventListener('input', function() { tEl('imQv').textContent = this.value; imLater(); });
  tEl('imW').addEventListener('input', imLater);
  tEl('imFmt').addEventListener('change', imRun);
  tEl('imDl').onclick = function() {
    if (!IM.blob) return;
    var ext = { 'image/jpeg': 'jpg', 'image/webp': 'webp', 'image/png': 'png' }[IM.blob.type] || 'jpg';
    var a = document.createElement('a'); a.href = IM.url; a.download = (IM.name || 'image') + '-compressed.' + ext;
    document.body.appendChild(a); a.click(); setTimeout(function() { a.remove(); }, 500);
  };
}
function imLater() { clearTimeout(IM.t); IM.t = setTimeout(imRun, 250); }
function imRun() {
  var im = IM.img; if (!im) return;
  var w = Math.max(16, Math.min(parseInt(tEl('imW').value, 10) || im.naturalWidth, im.naturalWidth));
  var h = Math.max(1, Math.round(im.naturalHeight * w / im.naturalWidth));
  var c = document.createElement('canvas'); c.width = w; c.height = h;
  var x = c.getContext('2d'), fmt = tEl('imFmt').value;
  if (fmt === 'image/jpeg') { x.fillStyle = '#ffffff'; x.fillRect(0, 0, w, h); }
  x.imageSmoothingQuality = 'high'; x.drawImage(im, 0, 0, w, h);
  c.toBlob(function(b) {
    if (!b) { tEl('imSave').textContent = 'Your browser cannot make this format. Please choose JPG.'; return; }
    if (IM.url) URL.revokeObjectURL(IM.url);
    IM.blob = b; IM.url = URL.createObjectURL(b); tEl('imB').src = IM.url;
    tEl('imBc').textContent = 'New: ' + w + ' x ' + h + ', ' + fmtBytes(b.size);
    var p = Math.round((1 - b.size / IM.size) * 100);
    tEl('imSave').textContent = p > 0 ? 'Saved ' + p + '% (' + fmtBytes(IM.size - b.size) + ' smaller)' : 'The new file is not smaller. Try a lower quality, a smaller width or JPG/WebP.';
  }, fmt, parseInt(tEl('imQ').value, 10) / 100);
}

/* ---------- 5. QR code: own encoder (byte mode, error correction level M) ---------- */
var QR = (function() {
  var EXP = new Array(512), LOG = new Array(256);
  (function() { var x = 1; for (var i = 0; i < 255; i++) { EXP[i] = x; LOG[x] = i; x <<= 1; if (x & 256) x ^= 0x11d; } for (i = 255; i < 512; i++) EXP[i] = EXP[i - 255]; })();
  function mul(a, b) { return a && b ? EXP[LOG[a] + LOG[b]] : 0; }
  var EC_M = [0, 10, 16, 26, 18, 24, 16, 18, 22, 22, 26, 30, 22, 22, 24, 24, 28, 28, 26, 26, 26, 26, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28];
  var BL_M = [0, 1, 1, 1, 2, 2, 4, 4, 4, 5, 5, 5, 8, 9, 9, 10, 10, 11, 13, 14, 16, 17, 17, 18, 20, 21, 23, 25, 26, 28, 29, 31, 33, 35, 37, 38, 40, 43, 45, 47, 49];
  function rawModules(v) { var r = (16 * v + 128) * v + 64; if (v >= 2) { var n = Math.floor(v / 7) + 2; r -= (25 * n - 10) * n - 55; if (v >= 7) r -= 36; } return r; }
  function dataCw(v) { return Math.floor(rawModules(v) / 8) - EC_M[v] * BL_M[v]; }
  function alignPos(v) {
    if (v === 1) return [];
    var n = Math.floor(v / 7) + 2, size = v * 4 + 17, step = v === 32 ? 26 : Math.ceil((v * 4 + 4) / (n * 2 - 2)) * 2, out = [6];
    for (var p = size - 7; out.length < n; p -= step) out.splice(1, 0, p);
    return out;
  }
  function utf8(s) { var u = unescape(encodeURIComponent(s)), a = []; for (var i = 0; i < u.length; i++) a.push(u.charCodeAt(i)); return a; }
  function rsRem(data, n) {
    var g = [1], a = 1, i, j;
    for (i = 0; i < n; i++) { var ng = new Array(g.length + 1).fill(0); for (j = 0; j < g.length; j++) { ng[j] ^= g[j]; ng[j + 1] ^= mul(g[j], a); } g = ng; a = mul(a, 2); }
    var rem = new Array(n).fill(0);
    data.forEach(function(b) { var f = b ^ rem.shift(); rem.push(0); for (var k = 0; k < n; k++) rem[k] ^= mul(g[k + 1], f); });
    return rem;
  }
  function make(text) {
    var bytes = utf8(text), v, n = bytes.length;
    for (v = 1; v <= 40; v++) if (4 + (v < 10 ? 8 : 16) + 8 * n <= dataCw(v) * 8) break;
    if (v > 40) return null;
    var bits = [];
    function put(val, len) { for (var i = len - 1; i >= 0; i--) bits.push((val >>> i) & 1); }
    put(4, 4); put(n, v < 10 ? 8 : 16); bytes.forEach(function(b) { put(b, 8); });
    var cap = dataCw(v) * 8;
    put(0, Math.min(4, cap - bits.length));
    while (bits.length % 8) bits.push(0);
    for (var pad = 0xEC; bits.length < cap; pad ^= 0xEC ^ 0x11) put(pad, 8);
    var data = []; for (var i = 0; i < bits.length; i += 8) { var b = 0; for (var j = 0; j < 8; j++) b = (b << 1) | bits[i + j]; data.push(b); }
    var nb = BL_M[v], ec = EC_M[v], raw = Math.floor(rawModules(v) / 8), shortN = nb - raw % nb, shortLen = Math.floor(raw / nb) - ec;
    var blocks = [], ecs = [], k = 0;
    for (i = 0; i < nb; i++) { var len = shortLen + (i < shortN ? 0 : 1), blk = data.slice(k, k + len); k += len; blocks.push(blk); ecs.push(rsRem(blk, ec)); }
    var out = [];
    for (i = 0; i <= shortLen; i++) blocks.forEach(function(bk) { if (i < bk.length) out.push(bk[i]); });
    for (i = 0; i < ec; i++) ecs.forEach(function(e) { out.push(e[i]); });
    var size = v * 4 + 17, M = [], F = [];
    for (i = 0; i < size; i++) { M.push(new Array(size).fill(false)); F.push(new Array(size).fill(false)); }
    function set(x, y, d) { M[y][x] = d; F[y][x] = true; }
    for (i = 0; i < size; i++) { set(6, i, i % 2 === 0); set(i, 6, i % 2 === 0); }
    [[3, 3], [size - 4, 3], [3, size - 4]].forEach(function(c) {
      for (var dy = -4; dy <= 4; dy++) for (var dx = -4; dx <= 4; dx++) {
        var x = c[0] + dx, y = c[1] + dy, d = Math.max(Math.abs(dx), Math.abs(dy));
        if (x >= 0 && x < size && y >= 0 && y < size) set(x, y, d !== 2 && d !== 4);
      }
    });
    var ap = alignPos(v);
    ap.forEach(function(ay, ii) { ap.forEach(function(ax, jj) {
      if ((ii === 0 && jj === 0) || (ii === 0 && jj === ap.length - 1) || (ii === ap.length - 1 && jj === 0)) return;
      for (var dy = -2; dy <= 2; dy++) for (var dx = -2; dx <= 2; dx++) set(ax + dx, ay + dy, Math.max(Math.abs(dx), Math.abs(dy)) !== 1);
    }); });
    function drawFormat(mask) {
      var d = (0 << 3) | mask, r = d; for (var q = 0; q < 10; q++) r = (r << 1) ^ ((r >>> 9) * 0x537);
      var fb = ((d << 10) | r) ^ 0x5412, bit = function(q) { return ((fb >>> q) & 1) === 1; };
      for (q = 0; q <= 5; q++) set(8, q, bit(q));
      set(8, 7, bit(6)); set(8, 8, bit(7)); set(7, 8, bit(8));
      for (q = 9; q < 15; q++) set(14 - q, 8, bit(q));
      for (q = 0; q < 8; q++) set(size - 1 - q, 8, bit(q));
      for (q = 8; q < 15; q++) set(8, size - 15 + q, bit(q));
      set(8, size - 8, true);
    }
    drawFormat(0);
    if (v >= 7) {
      var r = v; for (i = 0; i < 12; i++) r = (r << 1) ^ ((r >>> 11) * 0x1F25);
      var vb = (v << 12) | r;
      for (i = 0; i < 18; i++) { var bt = ((vb >>> i) & 1) === 1, a = size - 11 + i % 3, bb = Math.floor(i / 3); set(a, bb, bt); set(bb, a, bt); }
    }
    var bi = 0;
    for (var right = size - 1; right >= 1; right -= 2) {
      if (right === 6) right = 5;
      for (var vert = 0; vert < size; vert++) for (j = 0; j < 2; j++) {
        var x = right - j, up = ((right + 1) & 2) === 0, y = up ? size - 1 - vert : vert;
        if (!F[y][x] && bi < out.length * 8) { M[y][x] = ((out[bi >>> 3] >>> (7 - (bi & 7))) & 1) === 1; bi++; }
      }
    }
    var MF = [
      function(x, y) { return (x + y) % 2 === 0; }, function(x, y) { return y % 2 === 0; }, function(x) { return x % 3 === 0; }, function(x, y) { return (x + y) % 3 === 0; },
      function(x, y) { return (Math.floor(x / 3) + Math.floor(y / 2)) % 2 === 0; }, function(x, y) { return x * y % 2 + x * y % 3 === 0; },
      function(x, y) { return (x * y % 2 + x * y % 3) % 2 === 0; }, function(x, y) { return ((x + y) % 2 + x * y % 3) % 2 === 0; }];
    function applyMask(m) { for (var y = 0; y < size; y++) for (var x = 0; x < size; x++) if (!F[y][x] && MF[m](x, y)) M[y][x] = !M[y][x]; }
    function penalty() {
      var p = 0, x, y, run, dark = 0;
      for (var dir = 0; dir < 2; dir++) for (var a = 0; a < size; a++) {
        run = 1; var line = [];
        for (var b = 0; b < size; b++) line.push(dir ? M[b][a] : M[a][b]);
        for (b = 1; b <= size; b++) { if (b < size && line[b] === line[b - 1]) run++; else { if (run >= 5) p += run - 2; run = 1; } }
        var s = line.map(function(q) { return q ? '1' : '0'; }).join('');
        var re = /(?=(10111010000|00001011101))/g; while (re.exec(s)) { p += 40; re.lastIndex++; }
      }
      for (y = 0; y < size - 1; y++) for (x = 0; x < size - 1; x++) { var c = M[y][x]; if (c === M[y][x + 1] && c === M[y + 1][x] && c === M[y + 1][x + 1]) p += 3; }
      for (y = 0; y < size; y++) for (x = 0; x < size; x++) if (M[y][x]) dark++;
      p += Math.floor(Math.abs(dark * 20 - size * size * 10) / (size * size)) * 10;
      return p;
    }
    var best = 0, bestP = Infinity;
    for (var m = 0; m < 8; m++) { applyMask(m); drawFormat(m); var pp = penalty(); if (pp < bestP) { bestP = pp; best = m; } applyMask(m); }
    applyMask(best); drawFormat(best);
    return { size: size, m: M, version: v };
  }
  return { make: make };
})();
/* ---------- 6. age ---------- */
function isoToday() { var d = new Date(); return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); }
function pDate(s) { var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(s || ''); return m ? new Date(+m[1], +m[2] - 1, +m[3]) : null; }
function agInit(first) {
  if (first) {
    tEl('agOn').value = isoToday();
    var s = tStore.get('gc97_dob'); if (s) tEl('agDob').value = s;
    ['agDob', 'agOn'].forEach(function(id) { tEl(id).addEventListener('input', agCalc); tEl(id).addEventListener('change', agCalc); });
  }
  agCalc();
}
function agCalc() {
  var a = pDate(tEl('agDob').value), b = pDate(tEl('agOn').value), out = tEl('agOut');
  if (!a || !b) { out.textContent = 'Please choose both dates.'; return; }
  if (a > b) { out.textContent = 'The date of birth is after the second date.'; tEl('agStats').textContent = ''; tEl('agBorn').textContent = ''; tEl('agNext').textContent = ''; return; }
  tStore.set('gc97_dob', tEl('agDob').value);
  var y = b.getFullYear() - a.getFullYear(), m = b.getMonth() - a.getMonth(), d = b.getDate() - a.getDate();
  if (d < 0) { m--; d += new Date(b.getFullYear(), b.getMonth(), 0).getDate(); }
  if (m < 0) { y--; m += 12; }
  out.textContent = y + ' years, ' + m + ' months, ' + d + ' days';
  tEl('agBorn').textContent = 'Born on a ' + a.toLocaleDateString('en', { weekday: 'long' }) + ', ' + a.toLocaleDateString('en', { day: 'numeric', month: 'long', year: 'numeric' });
  var days = Math.round((Date.UTC(b.getFullYear(), b.getMonth(), b.getDate()) - Date.UTC(a.getFullYear(), a.getMonth(), a.getDate())) / 864e5);
  var st = [[nf(y * 12 + m, 0), 'Total months'], [nf(Math.floor(days / 7), 0), 'Total weeks'], [nf(days, 0), 'Total days'], [nf(days * 24, 0), 'Total hours']];
  tEl('agStats').innerHTML = st.map(function(s) { return '<div class="tstat"><b>' + s[0] + '</b><small>' + s[1] + '</small></div>'; }).join('');
  var nb = new Date(b.getFullYear(), a.getMonth(), a.getDate());
  if (a.getMonth() === 1 && a.getDate() === 29 && nb.getMonth() !== 1) nb = new Date(b.getFullYear(), 2, 1);
  if (nb < b) { nb = new Date(b.getFullYear() + 1, a.getMonth(), a.getDate()); if (a.getMonth() === 1 && a.getDate() === 29 && nb.getMonth() !== 1) nb = new Date(b.getFullYear() + 1, 2, 1); }
  var left = Math.round((Date.UTC(nb.getFullYear(), nb.getMonth(), nb.getDate()) - Date.UTC(b.getFullYear(), b.getMonth(), b.getDate())) / 864e5);
  tEl('agNext').textContent = left === 0 ? 'Today! Happy Birthday! 🎉' : left + ' days to go (' + nb.toLocaleDateString('en', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }) + ')';
}

/* ---------- 7. unit converter ---------- */
var UNITS = {
  Length: [['m', 'Metre', 1], ['km', 'Kilometre', 1000], ['cm', 'Centimetre', 0.01], ['mm', 'Millimetre', 0.001], ['mi', 'Mile', 1609.344], ['yd', 'Yard', 0.9144], ['ft', 'Foot', 0.3048], ['in', 'Inch', 0.0254], ['nmi', 'Nautical mile', 1852]],
  Weight: [['kg', 'Kilogram', 1], ['g', 'Gram', 0.001], ['mg', 'Milligram', 1e-6], ['t', 'Tonne', 1000], ['lb', 'Pound', 0.45359237], ['oz', 'Ounce', 0.028349523125], ['tola', 'Tola', 0.0116638038], ['st', 'Stone', 6.35029318]],
  Temperature: [['C', 'Celsius'], ['F', 'Fahrenheit'], ['K', 'Kelvin']],
  Area: [['m2', 'Square metre', 1], ['km2', 'Square kilometre', 1e6], ['ft2', 'Square foot', 0.09290304], ['yd2', 'Square yard (gaj)', 0.83612736], ['ac', 'Acre', 4046.8564224], ['ha', 'Hectare', 10000], ['in2', 'Square inch', 0.00064516], ['mi2', 'Square mile', 2589988.110336]],
  Volume: [['L', 'Litre', 1], ['mL', 'Millilitre', 0.001], ['m3', 'Cubic metre', 1000], ['galUS', 'Gallon (US)', 3.785411784], ['galUK', 'Gallon (UK)', 4.54609], ['cup', 'Cup (US)', 0.2365882365], ['floz', 'Fluid ounce (US)', 0.0295735295625]],
  Speed: [['kmh', 'Km per hour', 1 / 3.6], ['ms', 'Metre per second', 1], ['mph', 'Miles per hour', 0.44704], ['kn', 'Knot', 1852 / 3600]],
  Time: [['s', 'Second', 1], ['min', 'Minute', 60], ['h', 'Hour', 3600], ['d', 'Day', 86400], ['wk', 'Week', 604800], ['mo', 'Month (avg)', 2629746], ['yr', 'Year (avg)', 31556952]],
  Data: [['B', 'Byte', 1], ['KB', 'Kilobyte', 1024], ['MB', 'Megabyte', 1048576], ['GB', 'Gigabyte', 1073741824], ['TB', 'Terabyte', 1099511627776], ['bit', 'Bit', 0.125]]
};
var unCat = 'Length';
function unInit(first) {
  if (!first) return;
  var box = tEl('unCats');
  Object.keys(UNITS).forEach(function(c) {
    var b = document.createElement('button'); b.type = 'button'; b.className = 'tchip'; b.textContent = c;
    b.onclick = function() { unSetCat(c); }; box.appendChild(b);
  });
  ['unVal', 'unFrom', 'unTo'].forEach(function(id) { tEl(id).addEventListener('input', unCalc); tEl(id).addEventListener('change', unCalc); });
  tEl('unSwap').onclick = function() { var a = tEl('unFrom').value; tEl('unFrom').value = tEl('unTo').value; tEl('unTo').value = a; unCalc(); };
  unSetCat('Length');
}
function unSetCat(c) {
  unCat = c;
  document.querySelectorAll('#unCats .tchip').forEach(function(b) { b.classList.toggle('on', b.textContent === c); });
  ['unFrom', 'unTo'].forEach(function(id, i) {
    var s = tEl(id); s.textContent = '';
    UNITS[c].forEach(function(u) { var o = document.createElement('option'); o.value = u[0]; o.textContent = u[1] + ' (' + u[0].replace('2', '²').replace('3', '³') + ')'; s.appendChild(o); });
    s.selectedIndex = i === 0 ? 0 : 1;
  });
  if (c === 'Length') tEl('unTo').value = 'ft';
  if (c === 'Weight') tEl('unTo').value = 'lb';
  if (c === 'Temperature') tEl('unTo').value = 'F';
  unCalc();
}
function unConv(v, f, t) {
  if (unCat === 'Temperature') {
    var c = f === 'C' ? v : f === 'F' ? (v - 32) * 5 / 9 : v - 273.15;
    return t === 'C' ? c : t === 'F' ? c * 9 / 5 + 32 : c + 273.15;
  }
  var L = UNITS[unCat], ff = 1, tt = 1;
  L.forEach(function(u) { if (u[0] === f) ff = u[2]; if (u[0] === t) tt = u[2]; });
  return v * ff / tt;
}
function unFmt(x) { if (!isFinite(x)) return '-'; var a = Math.abs(x); if (a !== 0 && (a < 1e-6 || a >= 1e15)) return x.toExponential(6); return nf(x, a >= 1000 ? 3 : a >= 1 ? 6 : 9); }
function unCalc() {
  var v = parseFloat(tEl('unVal').value); if (!isFinite(v)) v = 0;
  var f = tEl('unFrom').value, t = tEl('unTo').value, L = UNITS[unCat];
  var nm = function(k) { for (var i = 0; i < L.length; i++) if (L[i][0] === k) return L[i][1]; return k; };
  tEl('unOut').textContent = unFmt(v) + ' ' + nm(f) + ' = ' + unFmt(unConv(v, f, t)) + ' ' + nm(t);
  var tb = tEl('unAll'); tb.textContent = '';
  L.forEach(function(u) {
    if (u[0] === f) return;
    var tr = document.createElement('tr'), a = document.createElement('td'), b = document.createElement('td');
    a.textContent = u[1]; b.className = 'n'; b.textContent = unFmt(unConv(v, f, u[0]));
    tr.appendChild(a); tr.appendChild(b); tb.appendChild(tr);
  });
}

/* ---------- 8. password ---------- */
function pwInit(first) {
  if (first) {
    tEl('pwLen').addEventListener('input', function() { tEl('pwLv').textContent = this.value; pwMake(); });
    ['pwU', 'pwL', 'pwD', 'pwS', 'pwX'].forEach(function(id) { tEl(id).addEventListener('change', pwMake); });
    tEl('pwNew').onclick = pwMake;
    tEl('pwCopy').onclick = function() {
      var t = tEl('pwOut').textContent, b = this;
      var ok = function() { b.textContent = 'Copied!'; setTimeout(function() { b.textContent = 'Copy'; }, 1500); };
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(t).then(ok, function() { pwSelect(); });
      else pwSelect();
    };
  }
  pwMake();
}
function pwSelect() { var r = document.createRange(); r.selectNodeContents(tEl('pwOut')); var s = window.getSelection(); s.removeAllRanges(); s.addRange(r); }
function pwRand(n) { var a = new Uint32Array(1), lim = Math.floor(4294967296 / n) * n; do { crypto.getRandomValues(a); } while (a[0] >= lim); return a[0] % n; }
function pwMake() {
  var X = tEl('pwX').checked, sets = [];
  var strip = function(s) { return X ? s.replace(/[0O1lIo|]/g, '') : s; };
  if (tEl('pwU').checked) sets.push(strip('ABCDEFGHIJKLMNOPQRSTUVWXYZ'));
  if (tEl('pwL').checked) sets.push(strip('abcdefghijklmnopqrstuvwxyz'));
  if (tEl('pwD').checked) sets.push(strip('0123456789'));
  if (tEl('pwS').checked) sets.push(strip('!@#$%^&*()-_=+[]{};:,.?/~'));
  if (!sets.length) { tEl('pwOut').textContent = 'Tick at least one box below.'; tEl('pwBar').style.width = '0'; tEl('pwStr').textContent = ''; return; }
  var len = parseInt(tEl('pwLen').value, 10), all = sets.join(''), p = [];
  sets.forEach(function(s) { p.push(s[pwRand(s.length)]); });
  while (p.length < len) p.push(all[pwRand(all.length)]);
  for (var i = p.length - 1; i > 0; i--) { var j = pwRand(i + 1), t = p[i]; p[i] = p[j]; p[j] = t; }
  tEl('pwOut').textContent = p.slice(0, len).join('');
  var bits = len * Math.log2(all.length), lv = bits < 40 ? ['Weak', '#ff5f5f', 25] : bits < 64 ? ['Fair', '#f5a623', 50] : bits < 90 ? ['Strong', '#7acb4f', 78] : ['Very strong', '#34d27b', 100];
  tEl('pwBar').style.width = lv[2] + '%'; tEl('pwBar').style.background = lv[1];
  tEl('pwStr').textContent = lv[0] + ' (about ' + Math.round(bits) + ' bits of randomness)';
}

/* ---------- 9. word counter ---------- */
function wcInit(first) {
  if (first) {
    var s = tStore.get('gc97_wc'); if (s) tEl('wcText').value = s;
    tEl('wcText').addEventListener('input', wcCalc);
    tEl('wcClear').onclick = function() { tEl('wcText').value = ''; wcCalc(); tEl('wcText').focus(); };
    tEl('wcCopy').onclick = function() { var b = this; if (navigator.clipboard) navigator.clipboard.writeText(tEl('wcText').value).then(function() { b.textContent = 'Copied!'; setTimeout(function() { b.textContent = 'Copy text'; }, 1500); }); };
  }
  wcCalc();
}
function wcCalc() {
  var t = tEl('wcText').value; tStore.set('gc97_wc', t.slice(0, 20000));
  var words = (t.match(/\S+/g) || []).filter(function(w) { return /[\p{L}\p{N}]/u.test(w); }).length;
  var chars = Array.from(t).length, noSp = Array.from(t.replace(/\s/g, '')).length;
  var sent = (t.match(/[^.!?।۔؟\n]*[\p{L}\p{N}][^.!?।۔؟\n]*([.!?।۔؟]+|$)/gmu) || []).filter(function(s) { return s.trim(); }).length;
  var paras = t.split(/\n\s*\n/).filter(function(p) { return p.trim(); }).length;
  var mins = function(n, wpm) { var s = Math.round(n / wpm * 60); return s < 60 ? s + ' sec' : Math.floor(s / 60) + ' min ' + (s % 60) + ' sec'; };
  var st = [[nf(words, 0), 'Words'], [nf(chars, 0), 'Characters'], [nf(noSp, 0), 'Without spaces'], [nf(sent, 0), 'Sentences'], [nf(paras, 0), 'Paragraphs'], [mins(words, 200), 'Reading time'], [mins(words, 130), 'Speaking time']];
  tEl('wcStats').innerHTML = st.map(function(s) { return '<div class="tstat"><b>' + s[0] + '</b><small>' + s[1] + '</small></div>'; }).join('');
}

/* ---------- 10. percentage ---------- */
function pcInit(first) {
  if (first) document.querySelectorAll('[data-calc="percent"] input').forEach(function(i) { i.addEventListener('input', pcCalc); });
  pcCalc();
}
function pcCalc() {
  var g = function(id) { var v = parseFloat(tEl(id).value); return isFinite(v) ? v : NaN; };
  var a = g('pc1a'), b = g('pc1b');
  tEl('pc1').textContent = isNaN(a) || isNaN(b) ? '-' : nf(a, 6) + '% of ' + nf(b, 6) + ' = ' + nf(a * b / 100, 6);
  a = g('pc2a'); b = g('pc2b');
  tEl('pc2').textContent = isNaN(a) || isNaN(b) || b === 0 ? '-' : nf(a, 6) + ' is ' + nf(a / b * 100, 4) + '% of ' + nf(b, 6);
  a = g('pc3a'); b = g('pc3b');
  if (isNaN(a) || isNaN(b) || a === 0) tEl('pc3').textContent = '-';
  else { var ch = (b - a) / Math.abs(a) * 100; tEl('pc3').textContent = (ch > 0 ? '▲ ' + nf(ch, 4) + '% increase' : ch < 0 ? '▼ ' + nf(-ch, 4) + '% decrease' : 'No change') + ' (' + (b - a >= 0 ? '+' : '') + nf(b - a, 6) + ')'; }
  a = g('pc4a'); b = g('pc4b');
  tEl('pc4').textContent = isNaN(a) || isNaN(b) ? '-' : 'Pay ' + nf(a * (1 - b / 100), 2) + ' · You save ' + nf(a * b / 100, 2);
}

/* ---------- 11. EMI ---------- */
function emInit(first) {
  if (first) ['emP', 'emR', 'emN', 'emU'].forEach(function(id) { tEl(id).addEventListener('input', emCalc); tEl(id).addEventListener('change', emCalc); });
  emCalc();
}
function emCalc() {
  var P = parseFloat(tEl('emP').value), R = parseFloat(tEl('emR').value) / 1200, N = Math.round(parseFloat(tEl('emN').value) * parseInt(tEl('emU').value, 10));
  if (!(P > 0) || !(N > 0) || !(R >= 0)) { tEl('emOut').textContent = '-'; tEl('emStats').textContent = ''; tEl('emTab').textContent = ''; return; }
  var emi = R === 0 ? P / N : P * R * Math.pow(1 + R, N) / (Math.pow(1 + R, N) - 1);
  var total = emi * N, int = total - P;
  tEl('emOut').textContent = nf(emi, 2, 2);
  tEl('emS1').style.width = (P / total * 100) + '%'; tEl('emS2').style.width = (int / total * 100) + '%';
  var st = [[nf(P, 0), 'Principal'], [nf(int, 0), 'Total interest'], [nf(total, 0), 'Total payment'], [N + '', 'Monthly payments']];
  tEl('emStats').innerHTML = st.map(function(s) { return '<div class="tstat"><b>' + s[0] + '</b><small>' + s[1] + '</small></div>'; }).join('');
  var bal = P, rows = '', yp = 0, yi = 0;
  for (var m = 1; m <= N; m++) {
    var i = bal * R, p = emi - i; bal -= p; yp += p; yi += i;
    if (m % 12 === 0 || m === N) { rows += '<tr><td>' + Math.ceil(m / 12) + '</td><td class="n">' + nf(yp, 0) + '</td><td class="n">' + nf(yi, 0) + '</td><td class="n">' + nf(Math.max(0, bal), 0) + '</td></tr>'; yp = yi = 0; }
  }
  tEl('emTab').innerHTML = rows;
}

var CL_CC = ["IN","AE","SA","PK","BD","NP","LK","PH","QA","KW","OM","BH","EG","US","GB","CA","AU","NZ","IE","DE","FR","IT","ES","NL","CH","SE","CN","HK","TW","JP","KR","SG","MY","ID","TH","VN","TR","IL","IR","RU","BR","MX","AR","ZA","NG","KE","ET","MA","JO"], CLD = {}, clWait = {}, clBad = {};
/* festivals of one country, loaded when it is chosen */
function clFile(cc) {
  if (clWait[cc]) return clWait[cc];
  clWait[cc] = fetch('/assets/cal/' + cc + '.json').then(function(r) { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); })
    .then(function(j) { CLD[cc] = j; clBad[cc] = false; }).catch(function() { clWait[cc] = null; clBad[cc] = true; });
  return clWait[cc];
}

/* ================= v8: Calculator group ================= */
var calcWant = '', calcDone = {};
function calcInit(first) {
  if (first) {
    tEl('calcMode').addEventListener('change', function() { calcShow(this.value); });
    kcSetup();
  }
  calcShow(calcWant || tEl('calcMode').value || 'basic');
  calcWant = '';
}
function calcShow(m) {
  tEl('calcMode').value = m;
  document.querySelectorAll('.calc-sub').forEach(function(d) { d.classList.toggle('on', d.getAttribute('data-calc') === m); });
  var f = { emi: emInit, age: agInit, percent: pcInit, unit: unInit }[m];
  if (f) { f(!calcDone[m]); calcDone[m] = true; }
  var nm = { basic: 'Calculator', emi: 'EMI Calculator', age: 'Age Calculator', percent: 'Percentage Calculator', unit: 'Unit Converter' }[m];
  tEl('toolTitle').textContent = nm;
}

/* ---- normal + advanced calculator (own expression parser, no eval) ---- */
var KC = { t: [], deg: true, inv: false, done: false, hist: [] };
var KC_FN = ['sin(', 'cos(', 'tan(', 'asin(', 'acos(', 'atan(', 'ln(', 'log(', '√(', 'exp('];
function kcSetup() {
  document.querySelectorAll('.kc button[data-k]').forEach(function(b) {
    b.addEventListener('click', function() { kcKey(b.getAttribute('data-k')); });
  });
  tEl('kcAdv').onclick = function() {
    var on = !tEl('kcSci').classList.contains('on');
    tEl('kcSci').classList.toggle('on', on);
    tEl('kcAngle').style.visibility = on ? 'visible' : 'hidden';
    this.innerHTML = on ? 'Normal &#9652;' : 'Advanced &#9662;';
    tStore.set('gc97_kcadv', on ? '1' : '');
  };
  if (tStore.get('gc97_kcadv')) tEl('kcAdv').onclick.call(tEl('kcAdv'));
  document.addEventListener('keydown', function(e) {
    if (curTool !== 'calc' || tEl('calcMode').value !== 'basic') return;
    var v = document.querySelector('.view.active'); if (!v || v.id !== 'view-tool') return;
    var a = document.activeElement; if (a && /INPUT|TEXTAREA|SELECT/.test(a.tagName)) return;
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    var k = e.key, map = { '*': '×', 'x': '×', '/': '÷', '-': '−', 'Enter': '=', '=': '=', 'Backspace': 'back', 'Escape': 'C', 'Delete': 'C', ',': '.' };
    var key = map[k] || (/^[0-9.+^()%!]$/.test(k) ? k : null);
    if (key) { e.preventDefault(); kcKey(key); }
  });
  kcShow();
}
function kcIsNum(x) { return /^[0-9.]$/.test(x); }
function kcKey(k) {
  var t = KC.t, last = t[t.length - 1];
  if (k === 'C') { KC.t = []; KC.done = false; return kcShow(); }
  if (k === 'back') { if (KC.done) { KC.t = []; KC.done = false; } else t.pop(); return kcShow(); }
  if (k === 'deg') { KC.deg = !KC.deg; document.querySelector('.kc-sci [data-k="deg"]').textContent = KC.deg ? 'DEG' : 'RAD'; tEl('kcAngle').textContent = KC.deg ? 'DEG' : 'RAD'; return kcShow(); }
  if (k === 'inv') {
    KC.inv = !KC.inv;
    var b = document.querySelector('.kc-sci [data-k="inv"]'); b.classList.toggle('on', KC.inv);
    [['sin(', 'asin('], ['cos(', 'acos('], ['tan(', 'atan(']].forEach(function(p) {
      var el = document.querySelector('.kc-sci [data-k="' + (KC.inv ? p[0] : p[1]) + '"]');
      if (el) { el.setAttribute('data-k', KC.inv ? p[1] : p[0]); el.innerHTML = p[0].slice(0, 3) + (KC.inv ? '<sup>-1</sup>' : ''); }
    });
    return;
  }
  if (k === '=') {
    var r = kcEval(t);
    if (r === null || !isFinite(r)) { KC.err = true; return kcShow(); }
    KC.hist.unshift(t.join('') + ' = ' + kcFmt(r)); KC.hist = KC.hist.slice(0, 3);
    KC.t = String(kcRaw(r)).split(''); KC.done = true;
    return kcShow();
  }
  var startsNew = kcIsNum(k) || k === 'π' || k === 'e' || k === '(' || KC_FN.indexOf(k) >= 0;
  if (KC.done && startsNew) KC.t = t = [];
  KC.done = false;
  if (k === 'neg') {
    var i = t.length; while (i > 0 && (kcIsNum(t[i - 1]) || t[i - 1] === 'π' || t[i - 1] === 'e')) i--;
    if (i === t.length) { t.push('−'); return kcShow(); }
    if (i >= 2 && t[i - 1] === '−' && t[i - 2] === '(') { t.splice(i - 2, 2); }
    else { t.splice(i, 0, '(', '−'); }
    return kcShow();
  }
  if (k === '^2') { t.push('^', '2'); return kcShow(); }
  var ops = ['+', '−', '×', '÷', '^'];
  if (ops.indexOf(k) >= 0) {
    if (!t.length && k !== '−') t.push('0');
    else if (ops.indexOf(last) >= 0 && !(k === '−' && last !== '−')) t.pop();
  }
  if (k === '.') {
    var j = t.length; while (j > 0 && kcIsNum(t[j - 1])) j--;
    if (t.slice(j).indexOf('.') >= 0) return;
    if (j === t.length) t.push('0');
  }
  if (k === '0' && last === '0') {
    var z = t.length - 1; while (z > 0 && kcIsNum(t[z - 1])) z--;
    if (z === t.length - 1) return kcShow();
  }
  t.push(k);
  kcShow();
}
function kcEval(tok) {
  var lx = [], i = 0;
  while (i < tok.length) {
    if (kcIsNum(tok[i])) { var s = ''; while (i < tok.length && kcIsNum(tok[i])) s += tok[i++]; if ((s.match(/\./g) || []).length > 1) return null; lx.push({ n: parseFloat(s === '.' ? '0' : s) }); continue; }
    lx.push({ o: tok[i++] });
  }
  var p = 0, pct = false;
  function peek() { return lx[p]; }
  function isO(x, v) { return x && x.o === v; }
  function startsPrimary(x) { return x && (x.n !== undefined || x.o === '(' || x.o === 'π' || x.o === 'e' || KC_FN.indexOf(x.o) >= 0); }
  function expr() {
    var v = term();
    while (isO(peek(), '+') || isO(peek(), '−')) {
      var op = lx[p++].o; pct = false; var r = term();
      if (pct) r = v * r;
      v = op === '+' ? v + r : v - r;
    }
    return v;
  }
  function term() {
    var v = unary(), single = pct;
    while (true) {
      var x = peek();
      if (isO(x, '×') || isO(x, '÷')) { p++; var r = unary(); v = x.o === '×' ? v * r : v / r; single = false; }
      else if (startsPrimary(x)) { v = v * unary(); single = false; }
      else break;
    }
    pct = single;
    return v;
  }
  function unary() {
    if (isO(peek(), '−')) { p++; var u = -unary(); return u; }
    if (isO(peek(), '+')) { p++; return unary(); }
    var b = postfix();
    if (isO(peek(), '^')) { p++; pct = false; return Math.pow(b, unary()); }
    return b;
  }
  function postfix() {
    var v = primary(); pct = false;
    while (isO(peek(), '!') || isO(peek(), '%')) {
      if (lx[p++].o === '!') { if (v < 0 || v > 170 || Math.floor(v) !== v) return NaN; var f = 1; for (var q = 2; q <= v; q++) f *= q; v = f; pct = false; }
      else { v = v / 100; pct = true; }
    }
    return v;
  }
  function primary() {
    var x = lx[p++];
    if (!x) throw 0;
    if (x.n !== undefined) return x.n;
    if (x.o === 'π') return Math.PI;
    if (x.o === 'e') return Math.E;
    if (x.o === '(') { var v = expr(); if (isO(peek(), ')')) p++; return v; }
    if (KC_FN.indexOf(x.o) >= 0) {
      var a = expr(); if (isO(peek(), ')')) p++;
      var R = KC.deg ? Math.PI / 180 : 1;
      switch (x.o) {
        case 'sin(': return kcClean(Math.sin(a * R));
        case 'cos(': return kcClean(Math.cos(a * R));
        case 'tan(': var c = Math.cos(a * R); return Math.abs(c) < 1e-12 ? NaN : kcClean(Math.tan(a * R));
        case 'asin(': return Math.asin(a) / R;
        case 'acos(': return Math.acos(a) / R;
        case 'atan(': return Math.atan(a) / R;
        case 'ln(': return Math.log(a);
        case 'log(': return Math.log10(a);
        case '√(': return Math.sqrt(a);
        case 'exp(': return Math.exp(a);
      }
    }
    throw 0;
  }
  try { if (!lx.length) return null; var v = expr(); if (p < lx.length) return null; return v; } catch (e) { return null; }
}
function kcClean(x) { return Math.abs(x) < 1e-12 ? 0 : x; }
function kcRaw(x) { var s = parseFloat(x.toPrecision(14)); return Math.abs(s) >= 1e21 || (s !== 0 && Math.abs(s) < 1e-7) ? s.toExponential(10).replace(/\.?0+e/, 'e') : String(s); }
function kcFmt(x) {
  if (!isFinite(x)) return 'Error';
  var a = Math.abs(x);
  if (a >= 1e15 || (a !== 0 && a < 1e-7)) return x.toExponential(8).replace(/\.?0+e/, 'e');
  return new Intl.NumberFormat('en-IN', { maximumFractionDigits: 10 }).format(parseFloat(x.toPrecision(14)));
}
function kcShow() {
  var s = KC.t.join(''), res = tEl('kcRes');
  tEl('kcExpr').textContent = KC.done ? '' : s;
  res.classList.remove('err');
  if (KC.err) { KC.err = false; res.textContent = 'Cannot calculate this'; res.classList.add('err'); }
  else if (!KC.t.length) res.textContent = '0';
  else { var r = kcEval(KC.t); res.textContent = r === null ? (KC.done ? s : '') : (isFinite(r) ? (KC.done ? '' : '= ') + kcFmt(r) : 'Error'); }
  var h = tEl('kcHist'); h.textContent = '';
  KC.hist.forEach(function(x) { var d = document.createElement('div'); d.textContent = x; d.title = 'Use this result'; d.onclick = function() { KC.t = x.split(' = ')[1].replace(/,/g, '').split(''); KC.done = true; kcShow(); }; h.appendChild(d); });
}

/* ================= v8: Weather & air quality (Open-Meteo, backup wttr.in) ================= */
var WX = { place: null, t: 0, data: null };
var WMO = { 0: ['☀️', 'Clear sky'], 1: ['🌤️', 'Mainly clear'], 2: ['⛅', 'Partly cloudy'], 3: ['☁️', 'Cloudy'], 45: ['🌫️', 'Fog'], 48: ['🌫️', 'Freezing fog'],
  51: ['🌦️', 'Light drizzle'], 53: ['🌦️', 'Drizzle'], 55: ['🌧️', 'Heavy drizzle'], 56: ['🌧️', 'Freezing drizzle'], 57: ['🌧️', 'Freezing drizzle'],
  61: ['🌦️', 'Light rain'], 63: ['🌧️', 'Rain'], 65: ['🌧️', 'Heavy rain'], 66: ['🌧️', 'Freezing rain'], 67: ['🌧️', 'Freezing rain'],
  71: ['🌨️', 'Light snow'], 73: ['🌨️', 'Snow'], 75: ['❄️', 'Heavy snow'], 77: ['🌨️', 'Snow grains'],
  80: ['🌦️', 'Rain showers'], 81: ['🌧️', 'Rain showers'], 82: ['⛈️', 'Heavy showers'], 85: ['🌨️', 'Snow showers'], 86: ['🌨️', 'Snow showers'],
  95: ['⛈️', 'Thunderstorm'], 96: ['⛈️', 'Thunderstorm, hail'], 99: ['⛈️', 'Thunderstorm, hail'] };
function wmo(c, night) { var w = WMO[c] || ['🌡️', 'Weather']; if (night && (c === 0 || c === 1)) return ['🌙', c === 0 ? 'Clear night' : 'Mostly clear']; return w; }
function aqiCat(a) {
  if (a == null || !isFinite(a)) return ['-', '#888', '#fff'];
  if (a <= 50) return ['Good', '#34d27b', '#10301c']; if (a <= 100) return ['Moderate', '#ffd86f', '#3a2e05'];
  if (a <= 150) return ['Unhealthy for sensitive people', '#f5a623', '#3a2200']; if (a <= 200) return ['Unhealthy', '#ff5f5f', '#fff'];
  if (a <= 300) return ['Very unhealthy', '#b07aff', '#fff']; return ['Hazardous', '#a0283c', '#fff'];
}
function aqiPill(a) { var c = aqiCat(a); return '<span class="aqi-pill" style="background:' + c[1] + ';color:' + c[2] + '">AQI ' + (a == null ? '-' : Math.round(a)) + ' · ' + c[0] + '</span>'; }
function wxEsc(s) { return String(s).replace(/[&<>"]/g, function(c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
function wxInit(first) {
  if (first) {
    var inp = tEl('wxCity'), sug = tEl('wxSug'), tm = 0;
    inp.addEventListener('input', function() { clearTimeout(tm); var q = inp.value.trim(); if (q.length < 2) { sug.style.display = 'none'; return; } tm = setTimeout(function() { wxSearch(q, false); }, 350); });
    inp.addEventListener('keydown', function(e) { if (e.key === 'Enter') { e.preventDefault(); wxSearch(inp.value.trim(), true); } });
    tEl('wxGo').onclick = function() { wxSearch(inp.value.trim(), true); };
    document.addEventListener('click', function(e) { if (!e.target.closest('#wxSug') && e.target !== inp) sug.style.display = 'none'; });
    tEl('wxLoc').onclick = function() {
      if (!navigator.geolocation) { wxMsg('Your browser cannot share location. Please type a city.', true); return; }
      wxMsg('Finding your location&hellip;');
      navigator.geolocation.getCurrentPosition(function(p) { wxSet({ name: 'Your location', sub: '', lat: p.coords.latitude, lon: p.coords.longitude }); },
        function() { wxMsg('Location permission was not given. Please type a city instead.', true); }, { timeout: 15000, maximumAge: 600000 });
    };
    // a city the visitor picked is kept; otherwise the city near them (from their internet connection, no permission needed)
    var saved = null; try { saved = JSON.parse(tStore.get('gc97_wx') || 'null'); } catch (e) {}
    if (saved && saved.pick) wxSet(saved);
    else { wxMsg('Finding the weather near you&hellip;'); ipCity().then(function(p) { if (!WX.place) wxSet(p || { name: 'New Delhi', sub: 'Delhi, India', lat: 28.6139, lon: 77.209 }, true); }); }
  } else if (WX.place) wxLoad();
  toolTimers.push(setInterval(wxLoad, 15 * 60000));
}
function wxMsg(h, end) { rzOff(tEl('wxOut'), !!end); tEl('wxOut').innerHTML = '<div class="tbox" style="text-align:center">' + h + '</div>'; }
function wxSearch(q, pickFirst) {
  var sug = tEl('wxSug');
  if (!q) return;
  getJSON('https://geocoding-api.open-meteo.com/v1/search?count=8&language=en&format=json&name=' + encodeURIComponent(q), 9000).then(function(j) {
    var r = (j.results || []);
    if (!r.length) { sug.innerHTML = '<button type="button" disabled>No place found. Check the spelling.</button>'; sug.style.display = 'block'; return; }
    var pl = r.map(function(x) { return { name: x.name, sub: [x.admin1, x.country].filter(Boolean).join(', '), lat: x.latitude, lon: x.longitude }; });
    if (pickFirst) { sug.style.display = 'none'; wxSet(pl[0]); return; }
    sug.textContent = '';
    pl.forEach(function(p) {
      var b = document.createElement('button'); b.type = 'button';
      b.innerHTML = wxEsc(p.name) + ' <small>' + wxEsc(p.sub) + '</small>';
      b.onclick = function() { sug.style.display = 'none'; wxSet(p); };
      sug.appendChild(b);
    });
    sug.style.display = 'block';
  }).catch(function() { sug.innerHTML = '<button type="button" disabled>Search is not working right now. Try again.</button>'; sug.style.display = 'block'; });
}
function wxSet(p, auto) {
  WX.place = p; tEl('wxCity').value = p.name === 'Your location' ? '' : p.name;
  if (!auto) { p.pick = 1; tStore.set('gc97_wx', JSON.stringify(p)); TKR.wx = null; }
  wxLoad();
}
function wxLoad() {
  var p = WX.place; if (!p) return;
  if (!WX.data || WX.data.key !== p.lat + ',' + p.lon) wxMsg('Loading weather for ' + wxEsc(p.name) + '&hellip;');
  var key = p.lat + ',' + p.lon;
  var fUrl = 'https://api.open-meteo.com/v1/forecast?latitude=' + p.lat + '&longitude=' + p.lon +
    '&current=temperature_2m,relative_humidity_2m,apparent_temperature,precipitation,weather_code,wind_speed_10m,wind_direction_10m,is_day,uv_index' +
    '&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_sum,precipitation_probability_max,wind_speed_10m_max,relative_humidity_2m_mean,uv_index_max,sunrise,sunset' +
    '&past_days=1&forecast_days=2&timezone=auto';
  var aUrl = 'https://air-quality-api.open-meteo.com/v1/air-quality?latitude=' + p.lat + '&longitude=' + p.lon + '&current=us_aqi,pm2_5,pm10&hourly=us_aqi,pm2_5,pm10&past_days=1&forecast_days=2&timezone=auto';
  var weather = getJSON(fUrl, 10000).then(function(j) { if (!j.daily || !j.current) throw 0; return wxFromOM(j); })
    .catch(function() { return getJSON('https://wttr.in/' + p.lat + ',' + p.lon + '?format=j1', 12000).then(wxFromWttr); })
    .catch(function() { return null; });
  var air = getJSON(aUrl, 10000).then(wxAir).catch(function() { return null; });
  Promise.all([weather, air]).then(function(r) {
    if (WX.place !== p) return;
    if (!r[0]) {
      var c = null; try { c = JSON.parse(tStore.get('gc97_wxlast') || 'null'); } catch (e) {}
      if (c && c.key === key) { c.cached = true; wxDraw(c, r[1]); return; }
      wxMsg('Could not load the weather right now. Please check your internet and try again.', true); return;
    }
    r[0].key = key; WX.data = r[0];
    tStore.set('gc97_wxlast', JSON.stringify(r[0]));
    wxDraw(r[0], r[1]);
  });
}
function wxFromOM(j) {
  var d = j.daily, days = [];
  for (var i = 0; i < d.time.length && i < 3; i++) days.push({ date: d.time[i], code: d.weather_code[i], max: d.temperature_2m_max[i], min: d.temperature_2m_min[i], rain: d.precipitation_sum[i], pop: d.precipitation_probability_max ? d.precipitation_probability_max[i] : null, wind: d.wind_speed_10m_max[i], hum: d.relative_humidity_2m_mean ? d.relative_humidity_2m_mean[i] : null, uv: d.uv_index_max ? d.uv_index_max[i] : null, rise: d.sunrise[i], set: d.sunset[i] });
  var c = j.current;
  return { src: 'Open-Meteo', time: c.time, tz: j.timezone, now: { temp: c.temperature_2m, feels: c.apparent_temperature, hum: c.relative_humidity_2m, rain: c.precipitation, code: c.weather_code, wind: c.wind_speed_10m, dir: c.wind_direction_10m, night: c.is_day === 0, uv: c.uv_index }, days: days, hasYesterday: true };
}
function wxFromWttr(j) {
  var cc = j.current_condition[0], W = { 113: 0, 116: 2, 119: 3, 122: 3, 143: 45, 248: 45, 260: 48, 176: 80, 263: 51, 266: 53, 293: 61, 296: 61, 299: 63, 302: 63, 305: 65, 308: 65, 353: 80, 356: 81, 359: 82, 200: 95, 386: 95, 389: 95, 179: 71, 227: 73, 230: 75, 323: 71, 326: 71, 329: 73, 332: 73, 335: 75, 338: 75, 368: 85, 371: 86, 281: 56, 284: 57, 311: 66, 314: 67, 317: 66, 320: 71, 350: 77, 362: 85, 365: 86, 374: 77, 377: 77, 392: 95, 395: 95 };
  var days = [null];
  (j.weather || []).slice(0, 2).forEach(function(w) {
    var h = w.hourly || [], rain = 0, pop = 0, wind = 0, hum = 0, mid = h[Math.floor(h.length / 2)] || {};
    h.forEach(function(x) { rain += +x.precipMM || 0; pop = Math.max(pop, +x.chanceofrain || 0); wind = Math.max(wind, +x.windspeedKmph || 0); hum += +x.humidity || 0; });
    days.push({ date: w.date, code: W[+mid.weatherCode] != null ? W[+mid.weatherCode] : 3, max: +w.maxtempC, min: +w.mintempC, rain: rain, pop: pop, wind: wind, hum: h.length ? hum / h.length : null, uv: +w.uvIndex, rise: null, set: null, astro: w.astronomy && w.astronomy[0] });
  });
  return { src: 'wttr.in', time: null, tz: null, now: { temp: +cc.temp_C, feels: +cc.FeelsLikeC, hum: +cc.humidity, rain: +cc.precipMM, code: W[+cc.weatherCode] != null ? W[+cc.weatherCode] : 3, wind: +cc.windspeedKmph, dir: +cc.winddirDegree, night: false, uv: +cc.uvIndex }, days: days, hasYesterday: false };
}
function wxAir(j) {
  var h = j.hourly, by = {};
  h.time.forEach(function(t, i) {
    var d = t.slice(0, 10); by[d] = by[d] || { a: [], p2: [], p10: [] };
    if (h.us_aqi[i] != null) by[d].a.push(h.us_aqi[i]); if (h.pm2_5[i] != null) by[d].p2.push(h.pm2_5[i]); if (h.pm10[i] != null) by[d].p10.push(h.pm10[i]);
  });
  var avg = function(a) { return a.length ? a.reduce(function(x, y) { return x + y; }, 0) / a.length : null; };
  var days = {}; Object.keys(by).forEach(function(d) { days[d] = { aqi: by[d].a.length ? Math.max.apply(null, by[d].a) : null, pm25: avg(by[d].p2), pm10: avg(by[d].p10) }; });
  return { now: j.current ? { aqi: j.current.us_aqi, pm25: j.current.pm2_5, pm10: j.current.pm10 } : null, days: days };
}
function wxDir(d) { return d == null ? '' : ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'][Math.round(d / 45) % 8]; }
function wxDraw(w, air) {
  rzOff(tEl('wxOut'));
  var p = WX.place, n = w.now, ic = wmo(n.code, n.night), an = air && air.now;
  var r1 = function(x) { return x == null || !isFinite(x) ? '-' : Math.round(x); };
  var r1d = function(x) { return x == null || !isFinite(x) ? '-' : nf(x, 1); };
  var h = '<div class="tbox"><div class="tsub" style="margin:0 0 10px">📍 <b style="color:#fff">' + wxEsc(p.name) + '</b> ' + wxEsc(p.sub || '') + '</div>' +
    '<div class="wx-now"><div class="wx-ico">' + ic[0] + '</div><div><div class="wx-temp">' + r1(n.temp) + '°C</div><div class="tsub" style="margin:2px 0 0">' + ic[1] + ' · feels like ' + r1(n.feels) + '°C · ' + r1(n.temp * 9 / 5 + 32) + '°F</div></div></div>' +
    '<div class="tgrid" style="margin-top:14px">' +
    '<div class="tstat"><b>' + r1(n.hum) + '%</b><small>Humidity</small></div>' +
    '<div class="tstat"><b>' + r1(n.wind) + ' km/h</b><small>Wind ' + wxDir(n.dir) + '</small></div>' +
    '<div class="tstat"><b>' + r1d(n.rain) + ' mm</b><small>Rain now</small></div>' +
    '<div class="tstat"><b>' + r1d(n.uv) + '</b><small>UV index</small></div></div>';
  if (an) h += '<div style="margin-top:14px">' + aqiPill(an.aqi) + '</div><div class="tgrid" style="margin-top:10px"><div class="tstat"><b>' + r1(an.pm25) + '</b><small>PM2.5 (µg/m³)</small></div><div class="tstat"><b>' + r1(an.pm10) + '</b><small>PM10 (µg/m³)</small></div></div>';
  h += '<div class="tmeta">' + (w.cached ? '<span class="live old"></span>Offline: showing the last saved weather. ' : '<span class="live"></span>Updated ' + new Date().toLocaleTimeString(undefined, { hour: '2-digit', minute: '2-digit' }) + '. ') + 'Source: ' + w.src + '.</div></div>';
  h += '<div class="wx-days">';
  ['Yesterday', 'Today', 'Tomorrow'].forEach(function(lbl, i) {
    var d = w.days[i];
    if (!d) { h += '<div class="wx-day"><b>' + lbl + '</b><div class="i">—</div>Not available right now</div>'; return; }
    var di = wmo(d.code, false), aq = air && air.days && air.days[d.date];
    h += '<div class="wx-day' + (i === 1 ? ' today' : '') + '"><b>' + lbl + '</b><small>' + new Date(d.date + 'T12:00:00').toLocaleDateString(undefined, { weekday: 'short', day: 'numeric', month: 'short' }) + '</small>' +
      '<div class="i">' + di[0] + '</div><div>' + di[1] + '</div><div class="t">' + r1(d.max) + '° / ' + r1(d.min) + '°</div>' +
      '<div>🌧️ ' + r1d(d.rain) + ' mm' + (d.pop != null ? ' (' + r1(d.pop) + '%)' : '') + '</div>' +
      '<div>💨 ' + r1(d.wind) + ' km/h</div>' + (d.hum != null ? '<div>💧 ' + r1(d.hum) + '%</div>' : '') +
      (aq && aq.aqi != null ? '<div style="margin-top:4px">' + aqiPill(aq.aqi).replace(' · ' + aqiCat(aq.aqi)[0], '') + '</div><div>PM2.5 ' + r1(aq.pm25) + ' · PM10 ' + r1(aq.pm10) + '</div>' : '') + '</div>';
  });
  h += '</div>';
  var t = w.days[1];
  if (t && t.rise) h += '<div class="tbox" style="margin-top:18px"><div class="tgrid"><div class="tstat"><b>' + t.rise.slice(11, 16) + '</b><small>🌅 Sunrise today</small></div><div class="tstat"><b>' + t.set.slice(11, 16) + '</b><small>🌇 Sunset today</small></div><div class="tstat"><b>' + r1d(t.uv) + '</b><small>Max UV today</small></div></div><div class="tmeta">Daily AQI is the highest hourly value of that day (US AQI scale). Times are local to the city.</div></div>';
  else h += '<p class="tool-note" style="margin-top:14px">Daily AQI is the highest hourly value of that day (US AQI scale).</p>';
  tEl('wxOut').innerHTML = h;
}

/* ================= v8: World calendar with festivals ================= */
var CL_CALS = [['gregory', 'Gregorian (International)'], ['indian', 'Indian National (Saka)'], ['islamic-umalqura', 'Islamic / Hijri (Umm al-Qura)'], ['islamic-civil', 'Islamic / Hijri (Civil)'],
  ['chinese', 'Chinese (Lunar)'], ['hebrew', 'Hebrew (Jewish)'], ['persian', 'Persian (Solar Hijri)'], ['buddhist', 'Buddhist (Thai)'], ['japanese', 'Japanese (Imperial era)'],
  ['dangi', 'Korean (Dangi)'], ['roc', 'Taiwan (Minguo)'], ['ethiopic', 'Ethiopian'], ['coptic', 'Coptic']];
var CL = { anchor: null, sel: null, fmt: {} };
function clToday() { var d = new Date(); return new Date(d.getFullYear(), d.getMonth(), d.getDate()); }
function clAdd(d, n) { return new Date(d.getFullYear(), d.getMonth(), d.getDate() + n); }
function clKey(d) { return d.getFullYear() + ('0' + (d.getMonth() + 1)).slice(-2) + ('0' + d.getDate()).slice(-2); }
function clF(cal, opt) { var k = cal + JSON.stringify(opt); if (!CL.fmt[k]) CL.fmt[k] = new Intl.DateTimeFormat('en-u-ca-' + cal, opt); return CL.fmt[k]; }
function clDay(cal, d) { var p = clF(cal, { day: 'numeric' }).formatToParts(d); for (var i = 0; i < p.length; i++) if (p[i].type === 'day') return parseInt(p[i].value, 10); return d.getDate(); }
function clInit(first) {
  if (first) {
    var cs = tEl('clCal');
    CL_CALS.forEach(function(c) {
      var ok = false; try { ok = new Intl.DateTimeFormat('en-u-ca-' + c[0]).resolvedOptions().calendar === c[0]; } catch (e) {}
      if (!ok) return; var o = document.createElement('option'); o.value = c[0]; o.textContent = c[1]; cs.appendChild(o);
    });
    var cy = tEl('clCty'), rn = null; try { rn = new Intl.DisplayNames(['en'], { type: 'region' }); } catch (e) {}
    var list = CL_CC.map(function(c) { return [c, rn ? rn.of(c) : c]; }).sort(function(a, b) { return a[1].localeCompare(b[1]); });
    var top = ['IN', 'AE'];
    top.concat(list.map(function(x) { return x[0]; }).filter(function(c) { return top.indexOf(c) < 0; })).forEach(function(c) {
      var o = document.createElement('option'); o.value = c; o.textContent = (rn ? rn.of(c) : c); cy.appendChild(o);
    });
    var tz = ''; try { tz = Intl.DateTimeFormat().resolvedOptions().timeZone || ''; } catch (e) {}
    var TZC = { 'Asia/Dubai': 'AE', 'Asia/Kolkata': 'IN', 'Asia/Calcutta': 'IN', 'Asia/Riyadh': 'SA', 'Asia/Karachi': 'PK', 'Asia/Dhaka': 'BD', 'Asia/Kathmandu': 'NP', 'Asia/Colombo': 'LK', 'Asia/Manila': 'PH', 'Asia/Qatar': 'QA', 'Asia/Kuwait': 'KW', 'Asia/Muscat': 'OM', 'Asia/Bahrain': 'BH', 'Africa/Cairo': 'EG', 'Europe/London': 'GB', 'America/New_York': 'US', 'America/Chicago': 'US', 'America/Los_Angeles': 'US', 'America/Toronto': 'CA', 'Australia/Sydney': 'AU', 'Asia/Singapore': 'SG', 'Asia/Tokyo': 'JP', 'Asia/Shanghai': 'CN' };
    cs.value = tStore.get('gc97_clc') || 'gregory'; if (!cs.value) cs.value = 'gregory';
    cy.value = tStore.get('gc97_cly') || TZC[tz] || 'IN'; if (!cy.value) cy.value = 'IN';
    cs.addEventListener('change', function() { tStore.set('gc97_clc', cs.value); clDraw(); });
    cy.addEventListener('change', function() { tStore.set('gc97_cly', cy.value); clDraw(); });
    tEl('clPrev').onclick = function() { CL.anchor = clAdd(CL.start, -1); clDraw(); };
    tEl('clNext').onclick = function() { CL.anchor = clAdd(CL.end, 1); clDraw(); };
    tEl('clToday').onclick = function() { CL.anchor = CL.sel = clToday(); clDraw(); };
  }
  CL.anchor = CL.sel = clToday();
  clDraw();
}
function clEvents(cc, d) {
  var out = [], seen = {};
  function add(n) { var k = n.toLowerCase().replace(/[^a-z0-9]/g, ''); if (!seen[k]) { seen[k] = 1; out.push(n); } }
  var D = CLD[cc]; if (!D) return out;
  var e = D.e[clKey(d)]; if (e) e.split('; ').forEach(add);
  var H = D.h;
  if (H) {
    var md = ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2), y = String(d.getFullYear());
    [(H.F || {})[md], H.Y && H.Y[y] && H.Y[y][md]].forEach(function(l) { (l || []).forEach(function(x) { add(x[0]); }); });
  }
  return out;
}
function clDraw(again) {
  var cal = tEl('clCal').value, cc = tEl('clCty').value, a = CL.anchor, today = clToday();
  if (!CLD[cc] && again !== true) clFile(cc).then(function() { if (tEl('clCty').value === cc) clDraw(true); });
  if (CLD[cc] || clBad[cc]) ['clGrid', 'clDay', 'clEvents'].forEach(function(i) { rzOff(tEl(i)); });
  var none = CLD[cc] ? '' : clBad[cc] ? 'Could not load the festival list. Please check your internet and try again.' : 'Loading festivals…';
  var s = a, guard = 0; while (clDay(cal, s) !== 1 && guard++ < 40) s = clAdd(s, -1);
  var e = a; guard = 0; while (clDay(cal, clAdd(e, 1)) !== 1 && guard++ < 40) e = clAdd(e, 1);
  CL.start = s; CL.end = e;
  var title = clF(cal, { month: 'long', year: 'numeric' }).format(s);
  if (cal !== 'gregory') { var tEnd = clF(cal, { month: 'long', year: 'numeric' }).format(e); if (tEnd !== title) title += ' – ' + tEnd; }
  tEl('clTitle').textContent = title;
  var g = function(d, o) { return d.toLocaleDateString('en-GB', o); };
  tEl('clSub').textContent = cal === 'gregory' ? 'Showing festivals and holidays of ' + tEl('clCty').options[tEl('clCty').selectedIndex].text
    : g(s, { day: 'numeric', month: 'short', year: s.getFullYear() !== e.getFullYear() ? 'numeric' : undefined }) + ' – ' + g(e, { day: 'numeric', month: 'short', year: 'numeric' });
  var grid = tEl('clGrid'); grid.textContent = '';
  ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].forEach(function(w) { var x = document.createElement('div'); x.className = 'wd'; x.textContent = w; grid.appendChild(x); });
  for (var i = 0; i < s.getDay(); i++) grid.appendChild(document.createElement('span'));
  var evList = [];
  for (var d = s; d <= e; d = clAdd(d, 1)) {
    var b = document.createElement('button'), ev = clEvents(cc, d), dd = d;
    b.type = 'button';
    b.className = (d.getDay() === 0 ? 'sun ' : '') + (ev.length ? 'ev ' : '') + (+d === +today ? 'today ' : '') + (CL.sel && +d === +CL.sel ? 'sel' : '');
    b.innerHTML = '<span class="n">' + clDay(cal, d) + '</span>' + (cal !== 'gregory' ? '<span class="g">' + d.getDate() + ' ' + g(d, { month: 'short' }) + '</span>' : '');
    b.title = ev.join(', ');
    (function(x) { b.onclick = function() { CL.sel = x; clDraw(); }; })(dd);
    grid.appendChild(b);
    if (ev.length) evList.push([d, ev]);
  }
  var box = tEl('clEvents'); box.textContent = '';
  tEl('clEvTitle').textContent = 'Festivals & holidays this month (' + tEl('clCty').options[tEl('clCty').selectedIndex].text + ')';
  if (!evList.length) box.innerHTML = '<div class="tsub">' + (none ? none : s.getFullYear() > 2035 ? 'The festival list goes up to the year 2035.' : 'No festivals or holidays in this month.') + '</div>';
  evList.forEach(function(x) {
    var r = document.createElement('div'); r.className = 'cl-ev';
    r.innerHTML = '<div class="d">' + g(x[0], { day: 'numeric', month: 'short' }) + '<small>' + g(x[0], { weekday: 'short' }) + (cal !== 'gregory' ? ' · ' + clDay(cal, x[0]) : '') + '</small></div><div></div>';
    r.lastChild.textContent = x[1].join(' · ');
    box.appendChild(r);
  });
  var sd = CL.sel && CL.sel >= s && CL.sel <= e ? CL.sel : null, db = tEl('clDay');
  if (!sd) { db.style.display = 'none'; return; }
  db.style.display = 'block';
  var sev = clEvents(cc, sd), other = [];
  ['gregory', 'indian', 'islamic-umalqura', 'hebrew', 'chinese'].forEach(function(c) { if (c !== cal && [].some.call(tEl('clCal').options, function(o) { return o.value === c; })) other.push(clF(c, { day: 'numeric', month: 'long', year: 'numeric' }).format(sd)); });
  db.innerHTML = '<h3></h3><div class="tbig" style="font-size:1.25em"></div><div class="tsub"></div><div class="tmeta"></div>';
  db.querySelector('h3').textContent = (+sd === +today ? 'Today · ' : '') + sd.toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
  db.querySelector('.tbig').textContent = cal === 'gregory' ? (sev.length ? sev.join(' · ') : none || 'No festival or holiday on this day') : clF(cal, { day: 'numeric', month: 'long', year: 'numeric' }).format(sd);
  db.querySelector('.tsub').textContent = cal === 'gregory' ? '' : (sev.length ? '🎉 ' + sev.join(' · ') : none || 'No festival or holiday on this day');
  db.querySelector('.tmeta').textContent = 'Same day in other calendars: ' + other.join('  ·  ');
}

/* ================= v8: QR scanner & generator ================= */
var QS = { stream: null, raf: 0, det: null, busy: false, live: false };
function qrInit(first) {
  if (first) {
    tEl('qrTabScan').onclick = function() { qrTab('scan'); };
    tEl('qrTabGen').onclick = function() { qrTab('gen'); };
    tEl('qrMake').onclick = function() { QS.live = true; qrDraw(); };
    ['qrText', 'qrFg', 'qrBg', 'qrSize'].forEach(function(id) { tEl(id).addEventListener('input', function() { if (QS.live) qrDraw(); }); tEl(id).addEventListener('change', function() { if (QS.live) qrDraw(); }); });
    tEl('qrDl').onclick = function() {
      var a = document.createElement('a'); a.href = tEl('qrCanvas').toDataURL('image/png'); a.download = 'qr-code.png';
      document.body.appendChild(a); a.click(); setTimeout(function() { a.remove(); }, 500);
    };
    tEl('qrStart').onclick = function() { if (QS.stream) qrStop(); else qrCam(); };
    tEl('qrPhoto').addEventListener('change', function() { var f = this.files && this.files[0]; if (f) qrFromPhoto(f); this.value = ''; });
    tEl('qrResCopy').onclick = function() { var b = this; if (navigator.clipboard) navigator.clipboard.writeText(tEl('qrRes').textContent).then(function() { b.textContent = 'Copied!'; setTimeout(function() { b.textContent = 'Copy'; }, 1500); }); };
  }
}
function qrTab(t) {
  tEl('qrTabScan').classList.toggle('on', t === 'scan'); tEl('qrTabGen').classList.toggle('on', t === 'gen');
  tEl('qrScanBox').style.display = t === 'scan' ? 'block' : 'none'; tEl('qrGenBox').style.display = t === 'gen' ? 'block' : 'none';
  if (t !== 'scan') qrStop();
}
function qrDraw() {
  var txt = tEl('qrText').value, cv = tEl('qrCanvas'), px = parseInt(tEl('qrSize').value, 10), msg = tEl('qrMsg');
  tEl('qrOutBox').style.display = 'block';
  var x = cv.getContext('2d');
  cv.width = cv.height = px;
  x.fillStyle = tEl('qrBg').value; x.fillRect(0, 0, px, px);
  if (!txt.trim()) { msg.textContent = 'First type the details in Step 1.'; tEl('qrDl').disabled = true; tEl('qrOutBox').style.display = 'none'; tEl('qrText').focus(); QS.live = false; return; }
  var q = QR.make(txt);
  if (!q) { msg.textContent = 'This text is too long for one QR code.'; tEl('qrDl').disabled = true; return; }
  var n = q.size + 8, s = px / n;
  x.fillStyle = tEl('qrFg').value;
  for (var r = 0; r < q.size; r++) for (var c = 0; c < q.size; c++) if (q.m[r][c]) x.fillRect(Math.floor((c + 4) * s), Math.floor((r + 4) * s), Math.ceil(s), Math.ceil(s));
  msg.textContent = 'Point any phone camera at it to test.';
  tEl('qrDl').disabled = false;
}
function qrLib() {
  if (window.jsQR) return Promise.resolve(window.jsQR);
  if (QS.lib) return QS.lib;
  QS.lib = new Promise(function(res, rej) {
    var urls = ['https://cdn.jsdelivr.net/npm/jsqr@1.4.0/dist/jsQR.min.js', 'https://unpkg.com/jsqr@1.4.0/dist/jsQR.js'], i = 0;
    (function next() {
      if (i >= urls.length) { QS.lib = null; rej(new Error('lib')); return; }
      var s = document.createElement('script'); s.src = urls[i++]; s.async = true;
      s.onload = function() { window.jsQR ? res(window.jsQR) : next(); }; s.onerror = next; document.head.appendChild(s);
    })();
  });
  return QS.lib;
}
function qrDetector() {
  if (QS.det !== null) return Promise.resolve(QS.det);
  if (!('BarcodeDetector' in window)) { QS.det = false; return Promise.resolve(false); }
  return BarcodeDetector.getSupportedFormats().then(function(f) { QS.det = f.indexOf('qr_code') >= 0 ? new BarcodeDetector({ formats: ['qr_code'] }) : false; return QS.det; }).catch(function() { QS.det = false; return false; });
}
function qrDecode(src, w, h, more) {
  return qrDetector().then(function(det) {
    if (det) return det.detect(src).then(function(r) { return r.length ? r[0].rawValue : null; }).catch(function() { return null; }).then(function(v) { return v != null || !more ? v : qrDecodeJs(src, w, h); });
    return qrDecodeJs(src, w, h);
  });
}
function qrDecodeJs(src, w, h) {
  return qrLib().then(function(jsQR) {
    var sc = Math.min(1, 900 / Math.max(w, h)), cw = Math.max(1, Math.round(w * sc)), ch = Math.max(1, Math.round(h * sc));
    var c = QS.cv || (QS.cv = document.createElement('canvas')); c.width = cw; c.height = ch;
    var x = c.getContext('2d', { willReadFrequently: true }); x.drawImage(src, 0, 0, cw, ch);
    var r = jsQR(x.getImageData(0, 0, cw, ch).data, cw, ch, { inversionAttempts: 'attemptBoth' });
    return r ? r.data : null;
  });
}
function qrCam() {
  var txt = tEl('qrCamTxt');
  if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) { txt.innerHTML = 'This browser cannot open the camera. Use <b>Scan from photo</b> instead.'; return; }
  txt.textContent = 'Asking for camera permission…';
  navigator.mediaDevices.getUserMedia({ video: { facingMode: { ideal: 'environment' } }, audio: false }).then(function(st) {
    QS.stream = st; var v = tEl('qrVideo'); v.srcObject = st; v.style.display = 'block'; v.play();
    txt.textContent = 'Point the camera at a QR code'; tEl('qrStart').innerHTML = '&#9632; Stop';
    var lastT = 0;
    (function loop(t) {
      if (!QS.stream) return;
      QS.raf = requestAnimationFrame(loop);
      if (QS.busy || t - lastT < 250 || v.readyState < 2) return;
      lastT = t; QS.busy = true;
      qrDecode(v, v.videoWidth, v.videoHeight).then(function(val) { QS.busy = false; if (val != null && QS.stream) { qrStop(); qrShow(val); if (navigator.vibrate) navigator.vibrate(80); } })
        .catch(function() { QS.busy = false; txt.innerHTML = 'Could not load the scanner. Check your internet, or use <b>Scan from photo</b>.'; qrStop(true); });
    })(0);
  }).catch(function(e) {
    txt.innerHTML = e && e.name === 'NotAllowedError' ? 'Camera permission was blocked. Allow the camera for this site in your browser settings, or use <b>Scan from photo</b>.' : 'No camera found. Use <b>Scan from photo</b> instead.';
  });
}
function qrStop(keepMsg) {
  if (QS.stream) QS.stream.getTracks().forEach(function(t) { t.stop(); });
  QS.stream = null; cancelAnimationFrame(QS.raf);
  var v = tEl('qrVideo'); if (v) { v.srcObject = null; v.style.display = 'none'; }
  if (tEl('qrStart')) tEl('qrStart').innerHTML = '&#128247; Start scan';
  if (!keepMsg && tEl('qrCamTxt')) tEl('qrCamTxt').innerHTML = 'Tap <b>Start scan</b>. Your browser will ask to use the camera.';
}
function qrFromPhoto(f) {
  var url = URL.createObjectURL(f), im = new Image();
  tEl('qrCamTxt').textContent = 'Reading the photo…';
  im.onload = function() {
    qrDecode(im, im.naturalWidth, im.naturalHeight, true).then(function(v) {
      URL.revokeObjectURL(url);
      if (v == null) { tEl('qrCamTxt').textContent = 'No QR code found in this photo. Try a clearer, closer photo.'; return; }
      tEl('qrCamTxt').innerHTML = 'Tap <b>Start scan</b>. Your browser will ask to use the camera.'; qrShow(v);
    }).catch(function() { tEl('qrCamTxt').textContent = 'Could not load the scanner. Check your internet and try again.'; });
  };
  im.onerror = function() { tEl('qrCamTxt').textContent = 'This file could not be opened as an image.'; };
  im.src = url;
}
function qrShow(v) {
  tEl('qrResBox').style.display = 'block';
  var open = tEl('qrResOpen'), type = 'Text';
  open.style.display = 'none';
  var w = /^WIFI:/i.test(v) && v.match(/S:((?:\\.|[^;])*);/i);
  if (w) {
    var pw = v.match(/P:((?:\\.|[^;])*);/i), tp = v.match(/T:([^;]*);/i);
    tEl('qrRes').textContent = 'Wi-Fi name: ' + w[1].replace(/\\(.)/g, '$1') + (pw ? '\nPassword: ' + pw[1].replace(/\\(.)/g, '$1') : '') + (tp ? '\nSecurity: ' + tp[1] : '');
    type = 'Wi-Fi network';
  } else {
    tEl('qrRes').textContent = v;
    if (/^https?:\/\/\S+$/i.test(v.trim())) { type = 'Website link: check it before you open it.'; open.href = v.trim(); open.style.display = 'inline-block'; }
    else if (/^tel:/i.test(v)) { type = 'Phone number'; open.href = v; open.textContent = 'Call'; open.style.display = 'inline-block'; }
    else if (/^mailto:/i.test(v)) { type = 'Email address'; open.href = v; open.textContent = 'Send email'; open.style.display = 'inline-block'; }
    else if (/^(smsto|sms):/i.test(v)) type = 'Text message';
    else if (/^BEGIN:VCARD/i.test(v)) type = 'Contact card';
    else if (/^upi:/i.test(v)) type = 'UPI payment request: check the name and amount in your UPI app before paying.';
    if (/^https?:/i.test(v.trim())) open.textContent = 'Open link';
  }
  tEl('qrResType').textContent = type;
  tEl('qrResBox').scrollIntoView({ behavior: 'smooth', block: 'center' });
}

/* ================= v7: Vouchers (codes come from the Glass Marble Balls admin page) ================= */
var VGAMES = [
  { id: 'glass-marble-balls', name: 'Glass Marble Balls', img: 'Glass Marble Balls',
    how: ['Copy a code from this page.', 'Open Glass Marble Balls on your phone.', 'Go to <b>Settings &rarr; Redeem Code</b>.', 'Paste the code and tap Redeem. Your reward is added at once.'],
    play: 'https://play.google.com/store/apps/details?id=com.sahilsheemar.glassmarbleballs' },
  { id: 'm3-player', name: 'M3 Player', img: 'M3 Player', how: null,
    play: 'https://play.google.com/store/apps/details?id=com.sahilsheemar.m3player' }
];
var V_URL = 'https://us-central1-glass-marble-balls.cloudfunctions.net/publicCodes';   // codes made on the Glass Marble Balls admin page
var VCODES = null, vLoading = null;
function vVal(f) {
  if (!f) return null;
  if ('stringValue' in f) return f.stringValue;
  if ('integerValue' in f) return +f.integerValue;
  if ('doubleValue' in f) return +f.doubleValue;
  if ('booleanValue' in f) return f.booleanValue;
  return null;
}
function vLoad(force) {
  if (VCODES && !force) return Promise.resolve(VCODES);
  if (vLoading) return vLoading;
  vLoading = getJSON(V_URL, 12000).then(function(j) {
    var now = Date.now();
    VCODES = (j.codes || []).map(function(o) {
      if (!o.game) o.game = 'glass-marble-balls';
      return o;
    }).filter(function(o) {
      return o.active !== false && !(o.expiresAt && o.expiresAt < now) && !(o.maxUses && o.uses >= o.maxUses) && o.type && o.amount > 0;
    }).sort(function(a, b) { return (b.createdAt || 0) - (a.createdAt || 0); });
    return VCODES;
  }).catch(function() { return null; }).then(function(v) { vLoading = null; return v; });
  return vLoading;
}
function vIconSrc(alt) {
  var im = document.querySelector('#view-apps img[alt="' + alt + '"], #view-games img[alt="' + alt + '"]');
  return im ? im.src : '';
}
function vReward(o) {
  if (o.type === 'balls') return '🔮 ' + nf(o.amount, 0) + ' balls';
  if (o.type === 'monthlyPass') return '🎫 Monthly Pass for ' + nf(o.amount, 0) + (o.amount === 1 ? ' day' : ' days');
  if (o.type === 'jarCapacity') return '🫙 +' + nf(o.amount, 0) + ' jar capacity';
  return '🎁 ' + nf(o.amount, 0) + ' ' + o.type;
}
function vEnds(t) {
  if (!t) return 'No end date';
  var h = (t - Date.now()) / 3600000;
  var left = h < 1 ? 'less than 1 hour left' : h < 48 ? Math.round(h) + ' hours left' : Math.round(h / 24) + ' days left';
  return 'Ends ' + new Date(t).toLocaleString(undefined, { day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' }) + ' (' + left + ')';
}
function openVouchers() {
  showView('vouchers');
  var box = tEl('vGames');
  box.textContent = '';
  VGAMES.forEach(function(g) {
    var c = document.createElement('div'); c.className = 'game-card'; c.style.cursor = 'pointer';
    var src = vIconSrc(g.img);
    c.innerHTML = (src ? '<img class="app-logo-img" alt="">' : '') + '<h3></h3><p class="v-count" style="margin-bottom:16px">Loading codes&hellip;</p><button type="button" class="btn btn-tool">See codes</button>';
    if (src) c.querySelector('img').src = src;
    c.querySelector('h3').textContent = g.name;
    c.onclick = function() { openVGame(g); };
    box.appendChild(c);
    g.countEl = c.querySelector('.v-count');
  });
  vLoad(true).then(function(list) {
    VGAMES.forEach(function(g) {
      if (!list) { g.countEl.textContent = 'Could not load codes right now.'; return; }
      var n = list.filter(function(o) { return o.game === g.id; }).length;
      g.countEl.textContent = n ? n + (n === 1 ? ' code available now' : ' codes available now') : 'No codes yet. Check back soon!';
      g.countEl.style.color = n ? '#6ee7a0' : '';
    });
  });
}
function openVGame(g) {
  showView('vcodes');
  var src = vIconSrc(g.img), ic = tEl('vIcon');
  ic.style.display = src ? 'block' : 'none'; if (src) ic.src = src;
  tEl('vTitle').textContent = g.name;
  tEl('vSub').textContent = 'Free reward codes for ' + g.name + '.';
  var list = tEl('vList'); list.innerHTML = '<div class="tbox" style="text-align:center">Loading codes&hellip;</div>';
  tEl('vHow').style.display = g.how ? 'block' : 'none';
  if (g.how) tEl('vHow').innerHTML = '<h3>How to redeem</h3><ol style="margin-left:20px;line-height:1.9;color:#e8e6f5;font-size:0.92em">' + g.how.map(function(s) { return '<li>' + s + '</li>'; }).join('') + '</ol>';
  tEl('vPlay').innerHTML = '<a class="btn btn-play" target="_blank" rel="noopener"></a>';
  var a = tEl('vPlay').querySelector('a'); a.href = g.play; a.textContent = 'Download ' + g.name + ' on Google Play';
  vLoad(true).then(function(all) {
    list.textContent = '';
    if (!all) { list.innerHTML = '<div class="tbox" style="text-align:center">Could not load codes right now. Please check your internet and try again.</div>'; return; }
    var mine = all.filter(function(o) { return o.game === g.id; });
    if (!mine.length) { list.innerHTML = '<div class="tbox" style="text-align:center"><div style="font-size:2em">🎟️</div><b>No codes yet</b><p class="tsub">New codes will appear here. Check back soon!</p></div>'; return; }
    mine.forEach(function(o) {
      var b = document.createElement('div'); b.className = 'tbox';
      b.innerHTML = '<div class="tsub" style="margin:0 0 6px" data-r></div>' +
        '<div style="display:flex;gap:10px;align-items:center;flex-wrap:wrap"><div class="tout" style="flex:1 1 180px;text-align:center;letter-spacing:2px;font-weight:700" data-c></div>' +
        '<button type="button" class="tbtn">Copy</button></div>' +
        '<div class="tmeta" data-e></div>';
      b.querySelector('[data-r]').textContent = vReward(o);
      b.querySelector('[data-c]').textContent = o.code;
      b.querySelector('[data-e]').textContent = vEnds(o.expiresAt) + (o.maxUses ? '  ·  Only for the first ' + nf(o.maxUses, 0) + ' players' : '');
      var btn = b.querySelector('button');
      btn.onclick = function() {
        var done = function() { btn.textContent = 'Copied!'; setTimeout(function() { btn.textContent = 'Copy'; }, 1500); };
        if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(o.code).then(done, function() {});
        else { var r = document.createRange(); r.selectNodeContents(b.querySelector('[data-c]')); var s = getSelection(); s.removeAllRanges(); s.addRange(r); }
      };
      list.appendChild(b);
    });
    list.insertAdjacentHTML('beforeend', '<p class="tool-note">Each player can use a code once. If the game says a code is used up or ended, it can no longer be redeemed.</p>');
  });
}
/* open a tool straight from a shared link, e.g. gamescrusher97.com/#currency-converter */
(function() {
  var h = (location.hash || '').slice(1);
  if (!h) return;
  var OLD = { 'emi-calculator': 'emi', 'age-calculator': 'age', 'percentage-calculator': 'percent', 'unit-converter': 'unit', 'qr-code-generator': 'qr' };
  if (OLD[h]) { setTimeout(function() { openTool(OLD[h]); }, 0); return; }
  Object.keys(TOOLS).forEach(function(k) { if (tSlug(TOOLS[k]) === h) setTimeout(function() { openTool(k); }, 0); });
})();
Object.assign(SHOTS, {"t_crypto":[["img/shots/t_crypto-1.webp",400,813],["img/shots/t_crypto-2.webp",400,813],["img/shots/t_crypto-3.webp",400,813]],"t_currency":[["img/shots/t_currency-1.webp",400,813],["img/shots/t_currency-2.webp",400,813]],"t_gold":[["img/shots/t_gold-1.webp",400,813],["img/shots/t_gold-2.webp",400,813]],"t_stocks":[["img/shots/t_stocks-1.webp",400,813],["img/shots/t_stocks-2.webp",400,813]],"t_image":[["img/shots/t_image-1.webp",400,813],["img/shots/t_image-2.webp",400,813]],"t_password":[["img/shots/t_password-1.webp",400,813],["img/shots/t_password-2.webp",400,813]],"t_words":[["img/shots/t_words-1.webp",400,813],["img/shots/t_words-2.webp",400,813]],"t_speed":[["img/shots/t_speed-1.webp",400,813],["img/shots/t_speed-2.webp",400,813]],"t_calc":[["img/shots/t_calc-1.webp",400,813],["img/shots/t_calc-2.webp",400,813],["img/shots/t_calc-3.webp",400,813]],"t_weather":[["img/shots/t_weather-1.webp",400,813],["img/shots/t_weather-2.webp",400,813]],"t_calendar":[["img/shots/t_calendar-1.webp",400,813],["img/shots/t_calendar-2.webp",400,813]],"t_bugs":[["img/shots/t_bugs-1.webp",400,813],["img/shots/t_bugs-2.webp",400,813]],"t_qr":[["img/shots/t_qr-1.webp",400,813],["img/shots/t_qr-2.webp",400,813]]});

buildShots();
renderDay();
tickClock();
setInterval(tickClock, 1000);

/* ---------- crypto prices (CoinGecko, backup Binance, then daily rates, then last saved copy) ---------- */
var CR_IDS = [['bitcoin','BTC','Bitcoin'],['ethereum','ETH','Ethereum'],['tether','USDT','Tether'],['binancecoin','BNB','BNB'],['solana','SOL','Solana'],
  ['ripple','XRP','XRP'],['usd-coin','USDC','USD Coin'],['dogecoin','DOGE','Dogecoin'],['cardano','ADA','Cardano'],['tron','TRX','TRON'],
  ['the-open-network','TON','Toncoin'],['avalanche-2','AVAX','Avalanche'],['shiba-inu','SHIB','Shiba Inu'],['chainlink','LINK','Chainlink'],['polkadot','DOT','Polkadot'],
  ['bitcoin-cash','BCH','Bitcoin Cash'],['litecoin','LTC','Litecoin'],['stellar','XLM','Stellar'],['near','NEAR','NEAR Protocol'],['polygon-ecosystem-token','POL','Polygon']];
var CR = null, crLoading = null, crSel = 'bitcoin', crQ = '';
function crInfo(id) { for (var i = 0; i < CR_IDS.length; i++) if (CR_IDS[i][0] === id) return CR_IDS[i]; return null; }
function loadCrypto(force) {
  if (CR && !CR.cached && !force && Date.now() - CR.got < 50000) return Promise.resolve(CR);
  if (crLoading) return crLoading;
  var ids = CR_IDS.map(function(c) { return c[0]; });
  var src = [
    function() { return getJSON('https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&ids=' + ids.join(',') + '&sparkline=true&price_change_percentage=24h,7d', 12000).then(function(a) {
      if (!Array.isArray(a) || a.length < 5) throw new Error('bad');
      var m = {};
      a.forEach(function(c) { if (c && c.current_price > 0 && crInfo(c.id)) m[c.id] = { p: c.current_price, ch: c.price_change_percentage_24h, ch7: c.price_change_percentage_7d_in_currency, cap: c.market_cap, vol: c.total_volume, hi: c.high_24h, lo: c.low_24h, rank: c.market_cap_rank, img: c.image, sp: (c.sparkline_in_7d && c.sparkline_in_7d.price) || null }; });
      return { m: m, src: 'CoinGecko', t: Date.now() };
    }); },
    function() {
      var list = CR_IDS.filter(function(c) { return c[1] !== 'USDT'; });
      return getJSON('https://api.binance.com/api/v3/ticker/24hr?symbols=' + encodeURIComponent(JSON.stringify(list.map(function(c) { return c[1] + 'USDT'; }))), 12000).then(function(a) {
        if (!Array.isArray(a) || a.length < 5) throw new Error('bad');
        var by = {}, m = { tether: { p: 1, ch: 0 } };
        a.forEach(function(x) { by[x.symbol] = x; });
        list.forEach(function(c) { var x = by[c[1] + 'USDT']; if (x && +x.lastPrice > 0) m[c[0]] = { p: +x.lastPrice, ch: +x.priceChangePercent, hi: +x.highPrice, lo: +x.lowPrice, vol: +x.quoteVolume }; });
        return { m: m, src: 'Binance', t: Date.now() };
      });
    },
    function() { return getJSON('https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/usd.json', 12000).then(function(j) {
      var u = j && j.usd; if (!u || !(u.btc > 0)) throw new Error('bad');
      var m = {}; CR_IDS.forEach(function(c) { var v = u[c[1].toLowerCase()]; if (v > 0) m[c[0]] = { p: 1 / v }; });
      return { m: m, src: 'daily rates', t: Date.parse(j.date + 'T00:00:00Z'), daily: true };
    }); }
  ], i = 0;
  crLoading = new Promise(function(res) {
    (function next() {
      if (i >= src.length) {
        if (!CR) { var c = null; try { c = JSON.parse(tStore.get('gc97_cr') || 'null'); } catch (e) {} if (c && c.m) { c.cached = true; CR = c; } }
        else CR.cached = true;
        res(CR); return;
      }
      src[i++]().then(function(d) {
        var old = CR || (function() { try { return JSON.parse(tStore.get('gc97_cr') || 'null'); } catch (e) { return null; } })();
        if (old && old.m) Object.keys(d.m).forEach(function(k) { var o = old.m[k], n = d.m[k]; if (o) { if (!n.img) n.img = o.img; if (!n.rank) n.rank = o.rank; if (!n.cap && o.cap && o.p) n.cap = o.cap * n.p / o.p; } });
        d.got = Date.now(); CR = d; tStore.set('gc97_cr', JSON.stringify(d)); res(CR);
      }).catch(next);
    })();
  }).then(function(v) { crLoading = null; return v; });
  return crLoading;
}
function crCompact(v) { try { return new Intl.NumberFormat('en', { notation: 'compact', maximumFractionDigits: 2 }).format(v); } catch (e) { return nf(v, 0); } }
function crPct(v) {
  if (v == null || !isFinite(v)) return '<span class="peq">&ndash;</span>';
  if (v > 0.005) return '<span class="pup">&#9650; +' + nf(v, 2, 2) + '%</span>';
  if (v < -0.005) return '<span class="pdn">&#9660; ' + nf(v, 2, 2) + '%</span>';
  return '<span class="peq">0.00%</span>';
}
function crIcon(c, m, px) {
  if (m && m.img && /^https:\/\/[a-z0-9.-]+\.coingecko\.com\/[^"'<>\s]+$/.test(m.img)) return '<img class="cr-img" src="' + m.img + '" width="' + px + '" height="' + px + '" alt="" loading="lazy" referrerpolicy="no-referrer">';
  return '<span class="cr-ic" style="width:' + px + 'px;height:' + px + 'px">' + c[1].slice(0, 3) + '</span>';
}
function crK() {
  var cur = (tEl('crCur') && tEl('crCur').value) || tStore.get('gc97_crc') || defaultCur(), k = FX && FX.r[cur];
  if (!k) { cur = 'USD'; k = 1; }
  return { cur: cur, k: k };
}
function crMoney(v, K) { return (K.cur === 'USD' ? '$' : K.cur + ' ') + nf(v, smartDp(v)); }
function crPts(sp, n) { var a = sp.filter(function(v) { return isFinite(v) && v > 0; }); if (a.length <= n) return a; var out = [], st = (a.length - 1) / (n - 1); for (var i = 0; i < n; i++) out.push(a[Math.round(i * st)]); return out; }
function crPath(a, W, H, pad) {
  var mn = Math.min.apply(null, a), mx = Math.max.apply(null, a), r = (mx - mn) || mx || 1;
  return a.map(function(v, i) { return (i ? 'L' : 'M') + (i / (a.length - 1) * W).toFixed(1) + ' ' + (pad + (1 - (v - mn) / r) * (H - 2 * pad)).toFixed(1); }).join('');
}
function crSpark(sp) {
  var a = crPts(sp, 42); if (a.length < 3) return '';
  var col = a[a.length - 1] >= a[0] ? '#4ade80' : '#ff7a7a';
  return '<svg viewBox="0 0 84 28" preserveAspectRatio="none" aria-hidden="true"><path d="' + crPath(a, 84, 28, 3) + '" fill="none" stroke="' + col + '" stroke-width="1.8" vector-effect="non-scaling-stroke"/></svg>';
}
function crChart(sp, K) {
  var a = crPts(sp, 168); if (a.length < 3) return '';
  var mn = Math.min.apply(null, a), mx = Math.max.apply(null, a), col = a[a.length - 1] >= a[0] ? '#4ade80' : '#ff7a7a', d = crPath(a, 600, 190, 10);
  return '<div class="cr-chart"><svg viewBox="0 0 600 190" preserveAspectRatio="none" role="img" aria-label="Price in the last 7 days"><defs><linearGradient id="crG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="' + col + '" stop-opacity=".35"/><stop offset="1" stop-color="' + col + '" stop-opacity="0"/></linearGradient></defs>' +
    '<path d="' + d + 'L600 190L0 190Z" fill="url(#crG)"/><path d="' + d + '" fill="none" stroke="' + col + '" stroke-width="2.5" vector-effect="non-scaling-stroke"/></svg>' +
    '<div class="cr-ax"><span>7 days ago</span><span>High ' + crMoney(mx * K.k, K) + ' &middot; Low ' + crMoney(mn * K.k, K) + '</span><span>Now</span></div></div>';
}
function crInit(first) {
  if (first) {
    var sel = tEl('crCoin');
    [sel, tEl('crPick')].forEach(function(box) { CR_IDS.forEach(function(c) { var o = document.createElement('option'); o.value = c[0]; o.textContent = c[2] + ' (' + c[1] + ')'; box.appendChild(o); }); });
    tEl('crPick').addEventListener('change', function() { crSel = tEl('crPick').value; tEl('crCoin').value = crSel; crDraw(); });
    tEl('crCur').addEventListener('change', function() { tStore.set('gc97_crc', tEl('crCur').value); crDraw(); });
    tEl('crFind').addEventListener('input', function() { crQ = tEl('crFind').value.trim().toLowerCase(); crList(); });
    tEl('crAmt').addEventListener('input', function() { crConv('coin'); });
    tEl('crFiat').addEventListener('input', function() { crConv('fiat'); });
    sel.addEventListener('change', function() { crConv('coin'); });
    function pick(tr) { crSel = tr.getAttribute('data-id'); tEl('crCoin').value = crSel; tEl('crPick').value = crSel; crDraw(); tEl('crBig').scrollIntoView({ behavior: 'smooth', block: 'center' }); }
    tEl('crList').addEventListener('click', function(e) { var tr = e.target.closest('tr[data-id]'); if (tr) pick(tr); });
    tEl('crList').addEventListener('keydown', function(e) { if (e.key !== 'Enter' && e.key !== ' ') return; var tr = e.target.closest('tr[data-id]'); if (tr) { e.preventDefault(); pick(tr); } });
  }
  tEl('crCoin').value = crSel; tEl('crPick').value = crSel;
  Promise.all([loadFX(), loadCrypto()]).then(function(r) {
    var fx = r[0];
    if (fx && (first || !tEl('crCur').options.length)) fillCurSelect(tEl('crCur'), fx.r, tStore.get('gc97_crc') || defaultCur());
    crDraw();
  });
  toolTimers.push(setInterval(function() { loadCrypto(true).then(crDraw); }, 60000));
  toolTimers.push(setInterval(crMeta, 30000));
}
function crMeta() {
  var d = CR, m = tEl('crMeta'); if (!d) return;
  m.innerHTML = '<span class="live' + (d.cached || d.daily ? ' old' : '') + '"></span>' + (d.cached ? 'Offline: showing the last saved prices from ' : d.daily ? 'Daily prices from ' : 'Live prices updated ') +
    whenText(d.t) + ' (' + ago(d.t) + '). Source: ' + d.src + '. They refresh every minute.';
}
function crDraw() {
  if (!CR) { tEl('crBig').classList.add('rz0'); rzOff(tEl('crList').closest('.rz-cr')); tEl('crMeta').textContent = 'Could not load crypto prices right now. Please check your internet and try again.'; tEl('crBig').innerHTML = '<div style="text-align:center;color:#9a96c2">No prices yet.</div>'; tEl('crList').innerHTML = ''; return; }
  crMeta(); crBig(); crList(); crConv('coin');
  if (typeof tkrBuild === 'function') tkrBuild();
}
function crBig() {
  var d = CR, m = d.m[crSel]; if (!m) { crSel = 'bitcoin'; m = d.m[crSel]; } if (!m) return;
  tEl('crPick').value = crSel;
  var c = crInfo(crSel), K = crK(), h = '<div class="cr-head">' + crIcon(c, m, 46) + '<div><div class="cr-name">' + c[2] + ' <small>' + c[1] + (m.rank ? ' &middot; Rank #' + m.rank : '') + '</small></div>' +
    '<div class="tbig">' + crMoney(m.p * K.k, K) + '</div><div>' + crPct(m.ch) + ' <span class="cr-mute">in 24 hours</span></div></div></div>';
  if (m.sp && m.sp.length > 5) h += crChart(m.sp, K);
  var st = [];
  if (m.hi) st.push(['24h high', crMoney(m.hi * K.k, K)]);
  if (m.lo) st.push(['24h low', crMoney(m.lo * K.k, K)]);
  if (m.ch7 != null) st.push(['7 days', crPct(m.ch7)]);
  if (m.cap) st.push(['Market value', (K.cur === 'USD' ? '$' : K.cur + ' ') + crCompact(m.cap * K.k)]);
  if (m.vol) st.push(['24h trading', (K.cur === 'USD' ? '$' : K.cur + ' ') + crCompact(m.vol * K.k)]);
  if (K.cur !== 'USD') st.push(['In US dollars', '$' + nf(m.p, smartDp(m.p))]);
  if (st.length) h += '<div class="cr-stats">' + st.map(function(x) { return '<div><span>' + x[0] + '</span><b>' + x[1] + '</b></div>'; }).join('') + '</div>';
  tEl('crBig').classList.toggle('rz0', !(m.sp && m.sp.length > 5)); tEl('crBig').innerHTML = h;
}
function crList() {
  var d = CR, tb = tEl('crList'); if (!d) return;
  var K = crK(), rows = CR_IDS.filter(function(c) { return d.m[c[0]] && (!crQ || (c[2] + ' ' + c[1]).toLowerCase().indexOf(crQ) > -1); });
  rows.sort(function(a, b) { return (d.m[a[0]].rank || 999) - (d.m[b[0]].rank || 999); });
  tb.innerHTML = rows.map(function(c) {
    var m = d.m[c[0]];
    return '<tr data-id="' + c[0] + '" tabindex="0"' + (c[0] === crSel ? ' class="on"' : '') + '><td class="cr-rk">' + (m.rank || '') + '</td><td><div class="cr-coin">' + crIcon(c, m, 28) + '<div><b>' + c[2] + '</b><small>' + c[1] + '</small></div></div></td>' +
      '<td class="n">' + crMoney(m.p * K.k, K) + '</td><td class="n">' + crPct(m.ch) + '</td><td class="n cr-sp">' + (m.sp ? crSpark(m.sp) : '') + '</td></tr>';
  }).join('') || '<tr><td colspan="5" style="text-align:center;color:#9a96c2">No coin found.</td></tr>';
  rzOff(tb.closest('.rz-cr'), !!crQ);
}
function crConv(from) {
  var d = CR; if (!d) return;
  var m = d.m[tEl('crCoin').value]; if (!m) return;
  var K = crK(), p = m.p * K.k;
  tEl('crFiatLbl').textContent = K.cur;
  if (from === 'fiat') { var f = parseFloat(tEl('crFiat').value); tEl('crAmt').value = isFinite(f) ? String(+(f / p).toPrecision(8)) : ''; }
  else { var a = parseFloat(tEl('crAmt').value), v = a * p; tEl('crFiat').value = isFinite(v) ? String(+v.toFixed(v >= 1 ? 2 : 8)) : ''; }
}

/* ---------- live ticker on the home page: loops right to left for ever, tap an item to open its tool ---------- */
var WX_DEF = { 'Asia/Dubai': ['Dubai', 'United Arab Emirates', 25.0772, 55.3093], 'Asia/Kolkata': ['New Delhi', 'Delhi, India', 28.6139, 77.209], 'Asia/Calcutta': ['New Delhi', 'Delhi, India', 28.6139, 77.209], 'Asia/Karachi': ['Karachi', 'Pakistan', 24.8608, 67.0104], 'Asia/Riyadh': ['Riyadh', 'Saudi Arabia', 24.6877, 46.7219], 'Europe/London': ['London', 'United Kingdom', 51.5085, -0.1257], 'America/New_York': ['New York', 'United States', 40.7143, -74.006] };
var TKR = { chg: null, wx: null, last: '', speed: 55 };
function tkrEsc(t) { return String(t).replace(/[&<>"']/g, function(c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
// yesterday and today from the daily rate files -> % change for gold, silver and currencies
// yesterday's closing prices (the daily rate file made at the end of each day), to show today's change of gold and silver
function tkrChange() {
  if (TKR.chg && Date.now() - TKR.chg.got < 3600000) return Promise.resolve(TKR.chg);
  return getJSON('https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/usd.json', 12000)
    .catch(function() { return getJSON('https://latest.currency-api.pages.dev/v1/currencies/usd.json', 12000); })
    .then(function(a) { if (!a || !a.usd || !(a.usd.xau > 0)) throw new Error('bad'); TKR.chg = { close: a.usd, got: Date.now() }; return TKR.chg; })
    .catch(function() { return TKR.chg; });
}
// the visitor's city from their internet connection (no location permission). Only the city is kept, never the IP address.
function ipCity() {
  var c = null; try { c = JSON.parse(tStore.get('gc97_ipc') || 'null'); } catch (e) {}
  if (c && c.lat != null && Date.now() - (c.at || 0) < 6 * 3600000) return Promise.resolve(c);
  if (TKR.ipP) return TKR.ipP;
  function mk(city, region, country, lat, lon) {
    lat = parseFloat(lat); lon = parseFloat(lon);
    if (!city || !isFinite(lat) || !isFinite(lon)) throw new Error('bad');
    return { name: String(city).slice(0, 60), sub: [region, country].filter(Boolean).join(', ').slice(0, 80), lat: lat, lon: lon, at: Date.now() };
  }
  TKR.ipP = getJSON('https://get.geojs.io/v1/ip/geo.json', 8000).then(function(j) { return mk(j.city, j.region, j.country, j.latitude, j.longitude); })
    .catch(function() { return getJSON('https://ipwho.is/?fields=success,city,region,country,latitude,longitude', 8000).then(function(j) { if (!j.success) throw new Error('bad'); return mk(j.city, j.region, j.country, j.latitude, j.longitude); }); })
    .then(function(p) { tStore.set('gc97_ipc', JSON.stringify(p)); return p; })
    .catch(function() {
      var tz = ''; try { tz = Intl.DateTimeFormat().resolvedOptions().timeZone || ''; } catch (e) {}
      var d = WX_DEF[tz]; return d ? { name: d[0], sub: d[1], lat: d[2], lon: d[3] } : null;
    })
    .then(function(p) { TKR.ipP = null; return p; });
  return TKR.ipP;
}
function tkrWeather() {
  if (TKR.wx && Date.now() - TKR.wx.got < 15 * 60000) return Promise.resolve(TKR.wx);
  var p = null; try { p = JSON.parse(tStore.get('gc97_wx') || 'null'); } catch (e) {}
  return (p && p.pick && isFinite(p.lat) && isFinite(p.lon) ? Promise.resolve(p) : ipCity()).then(function(p) { if (!p) throw new Error('no place'); return getJSON('https://api.open-meteo.com/v1/forecast?latitude=' + (+p.lat) + '&longitude=' + (+p.lon) + '&current=temperature_2m,weather_code,is_day&timezone=auto', 9000).then(function(j) {
    var c = j && j.current; if (!c || c.temperature_2m == null) throw new Error('bad');
    TKR.wx = { name: p.name === 'Your location' ? 'Your area' : p.name, t: c.temperature_2m, w: wmo(c.weather_code, c.is_day === 0), got: Date.now() };
    return TKR.wx;
  }); }).catch(function() { return TKR.wx; });
}
function tkrIt(go, arg, html) { return '<button type="button" class="tkr-it" data-go="' + go + '" data-arg="' + (arg || '') + '">' + html + '</button>'; }
function tkrBuild() {
  var src = [loadFX(), loadMetal(), loadCrypto(), tkrChange(), tkrWeather(), loadMkt()], full = false;
  if (!TKR.built) setTimeout(function() {   // first time: after 2.5 seconds show what is ready, the rest joins when it comes
    if (full || TKR.last) return;
    Promise.all(src.map(function(p) { return Promise.race([p, new Promise(function(r) { setTimeout(r, 0); })]); })).then(function(r) { if (!full && !TKR.last && r[0]) tkrDraw(r, true); });
  }, 2500);
  return Promise.all(src).then(function(r) { full = true; tkrDraw(r); });
}
function tkrDraw(r, part) {
    var fx = r[0], mt = r[1], cr = r[2], wx = r[4], mk = r[5], L = defaultCur(), kL = fx && fx.r[L];
    if (!kL) { L = 'USD'; kL = 1; }
    var coin = function(id) {
      var m = cr && cr.m[id], c = crInfo(id); if (!m) return '';
      var K = crK();   // same currency as the Crypto Prices tool
      return tkrIt('crypto', id, crIcon(c, m, 18) + '<b>' + c[2] + '</b> ' + crMoney(m.p * K.k, K) + ' ' + (m.ch != null ? crPct(m.ch) : ''));
    };
    var metal = function(sym, name, icon, usd) {
      if (!(usd > 0)) return '';
      // same currency, weight and rounding as the Gold & Silver tool
      var cur = auCurNow(), k = fx && fx.r[cur], u = auUnitNow();
      if (!k) { cur = 'USD'; k = 1; }
      var ch = metalChg(sym, usd, cur);
      return tkrIt('gold', '', icon + ' <b>' + name + '</b> ' + money(usd / OZ * k * u, cur) + '/' + (AU_UNIT_SHORT[String(u)] || 'gram') + (ch != null ? ' ' + crPct(ch) : ''));
    };
    var pairs = [];
    if (fx) ['USD', 'EUR', 'GBP'].forEach(function(c) {
      if (c === L || !fx.r[c]) return;
      var strong = fx.r[c] < fx.r[L], a = strong ? c : L, b = strong ? L : c, v = fx.r[b] / fx.r[a];
      pairs.push(tkrIt('currency', a + '-' + b, '&#128177; <b>1 ' + a + '</b> = ' + nf(v, smartDp(v)) + ' ' + b));
    });
    var weather = wx ? tkrIt('weather', '', wx.w[0] + ' <b>' + tkrEsc(wx.name) + '</b> ' + Math.round(wx.t) + '&deg;C') : '';
    var idx = function(sym, name) { var q = mk && mk.q[sym]; return q && q.p > 0 ? tkrIt('stocks', sym, '&#128200; <b>' + name + '</b> ' + nf(q.p, 2, 2) + ' ' + stChg(q.p, q.prev)) : ''; };
    var au = mt && mt.au, ag = mt && mt.ag;
    var list = [coin('bitcoin'), metal('xau', 'Gold 24K', '&#129351;', au), pairs[0], weather, coin('ethereum'), metal('xag', 'Silver', '&#129352;', ag), idx('^BSESN', 'Sensex'), pairs[1], idx('^NSEI', 'Nifty 50'), idx('^GSPC', 'S&P 500'), pairs[2]].filter(Boolean);
    if (part && list.length < 3) return;
    if (list.length < 3) list.push(tkrIt('tools', '', '&#129520; <b>Free tools</b> <small>currency, gold, crypto, weather and more</small>'));
    if (!part) TKR.built = Date.now();
    var html = list.join('');
    if (!part && list.length > 4) tStore.set('gc97_tkr', JSON.stringify({ at: Date.now(), h: html }));
    tkrRender(html);
}
// one "set" of items, copied twice; the track moves left by exactly one set and starts again, so the line never ends
function tkrRender(html) {
  if (html === TKR.last) return;
  TKR.last = html;
  var tr = tEl('tkrTrack'), view = tr.parentNode, off = 0;
  try { var mx = new DOMMatrixReadOnly(getComputedStyle(tr).transform); off = -mx.m41; } catch (e) {}
  tr.classList.remove('run');
  tr.innerHTML = '<div class="tkr-set">' + html + '</div>';
  var one = tr.firstChild.offsetWidth || 0, vw = view.offsetWidth || window.innerWidth, rep = one > 0 ? Math.max(1, Math.ceil(vw / one)) : 1, set = '';
  for (var i = 0; i < rep; i++) set += html;
  tr.innerHTML = '<div class="tkr-set">' + set + '</div><div class="tkr-set" aria-hidden="true">' + set + '</div>';
  tr.lastChild.querySelectorAll('button').forEach(function(b) { b.tabIndex = -1; });
  tkrSpeed(off);
  tr.classList.add('run');
}
function tkrSpeed(off) {
  var tr = tEl('tkrTrack'), w = tr.firstChild && tr.firstChild.offsetWidth;
  if (!w) { TKR.wait = true; return; }   // home page is hidden right now: measured again when it is shown
  TKR.wait = false; TKR.w = w;
  var dur = w / TKR.speed;
  tr.style.setProperty('--dur', dur.toFixed(2) + 's');
  tr.style.animationDelay = (-((off || 0) % w) / TKR.speed).toFixed(2) + 's';
}
(function() {
  var tr = tEl('tkrTrack');
  try { if (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) TKR.speed = 32; } catch (e) {}
  tr.addEventListener('click', function(e) {
    var b = e.target.closest('.tkr-it'); if (!b || !b.getAttribute('data-go')) return;
    var go = b.getAttribute('data-go'), arg = b.getAttribute('data-arg');
    if (go === 'tools') { showView('tools'); return; }
    if (go === 'crypto' && arg) crSel = arg;
    if (go === 'stocks' && arg) stSel = arg;
    if (go === 'currency' && arg) {
      var p = arg.split('-'); tStore.set('gc97_fxf', p[0]); tStore.set('gc97_fxt', p[1]);
      if (tEl('fxFrom').options.length) { tEl('fxFrom').value = p[0]; tEl('fxTo').value = p[1]; }
    }
    b.blur(); openTool(go);
  });
  // when the window size changes or the home page comes back, the speed is measured again (no jump, no stop)
  var rt = 0;
  window.addEventListener('resize', function() { clearTimeout(rt); rt = setTimeout(function() { if (TKR.last) { var h = TKR.last; TKR.last = ''; tkrRender(h); } }, 300); });
  var sv = showView;
  showView = function(name) { sv(name); if (TKR.wait && TKR.last) { var h = TKR.last; TKR.last = ''; tkrRender(h); } };
  function tick() { if (!document.hidden) tkrBuild(); }
  try { var old = JSON.parse(tStore.get('gc97_tkr') || 'null'); if (old && old.h && Date.now() - old.at < 15 * 60000 && old.at <= Date.now()) tkrRender(old.h); } catch (e) {}
  setTimeout(function() { tkrBuild(); }, 400);
  setInterval(tick, 60000);
  document.addEventListener('visibilitychange', function() { if (!document.hidden && TKR.last && Date.now() - (TKR.built || 0) > 60000) tick(); });
})();
setInterval(function() { renderDay(); }, 60000);
