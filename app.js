'use strict';
var DATA = window.mergeData(null), PH = Object.assign({}, window.LOCAL_PHOTOS), FILTER = '';
window.DATA = DATA; window.PH = PH;
function $(s) { return document.querySelector(s) }
function $$(s) { return Array.prototype.slice.call(document.querySelectorAll(s)) }
function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c] }) }

/* ---------- language ---------- */
var LANG = 'en';
try {
  var q = new URLSearchParams(location.search).get('lang'), saved = localStorage.getItem('hm-lang');
  LANG = q === 'ar' || q === 'en' ? q : saved === 'ar' ? 'ar' : 'en';
} catch (e) {}
var U = {
  en: { about: 'About', exp: 'Experience', proj: 'Projects', skills: 'Skills', tools: 'Tools', contact: 'Contact', sw: 'العربية', menu: 'Menu', skip: 'Skip to content', eb: 'MEP Engineer', rot: ['Electrical Power', 'Light Current Systems', 'Lighting Design', 'Site Supervision'], view: 'View projects', touch: 'Get in touch', cv: 'Download CV', cvw: 'Preparing…', cverr: 'The CV could not be created. Check your connection and try again.', what: 'What I do', whatk: 'Core areas of my work across healthcare, laboratory and governmental projects.', yrs: 'Years of experience', mp: 'Major projects', beds: 'Hospital beds across projects', major: 'Major Projects', majork: 'Selected work with Massoud Consulting Group (MCG).', none: 'No projects yet.', all: 'All', role: 'My role', bedsU: 'beds', gal: 'View all photos', expk: 'Career path so far.', edu: 'Education', certs: 'Certifications', langs: 'Languages', info: 'Additional Information', tech: 'Technical Skills', lets: 'Let’s work together', letsk: 'Write a short message and send it by WhatsApp or email.', fn: 'Your name', fm: 'Your message', wa: 'Send on WhatsApp', em: 'Send by email', hello: 'Hello Hosam,', links: 'Links', photos: 'photos', close: 'Close', prev: 'Previous photo', next: 'Next photo', summary: 'Professional Summary', work: 'Work Experience', toolsT: 'Electrical calculators', toolsD: 'Load current, voltage drop and transformer sizing, free to use.', toolsB: 'Open the calculators', subj: 'Message from your website' },
  ar: { about: 'نبذة', exp: 'الخبرة', proj: 'المشاريع', skills: 'المهارات', tools: 'الحاسبات', contact: 'تواصل', sw: 'English', menu: 'القائمة', skip: 'انتقل إلى المحتوى', eb: 'مهندس MEP', rot: ['توزيع القوى', 'التيار الخفيف', 'تصميم الإنارة', 'الإشراف على التنفيذ'], view: 'شوف المشاريع', touch: 'تواصل معايا', cv: 'تحميل السيرة الذاتية', cvw: 'جاري التجهيز…', cverr: 'تعذّر تجهيز السيرة الذاتية. راجع الاتصال وجرّب تاني.', what: 'مجالات عملي', whatk: 'المجالات الأساسية لشغلي في المشاريع الصحية والمعملية والحكومية.', yrs: 'سنين خبرة', mp: 'مشاريع كبرى', beds: 'سرير مستشفى في المشاريع', major: 'أهم المشاريع', majork: 'مشاريع مختارة مع مجموعة مسعود الاستشارية (MCG).', none: 'لا توجد مشاريع بعد.', all: 'الكل', role: 'دوري', bedsU: 'سرير', gal: 'شوف كل الصور', expk: 'المسار المهني.', edu: 'التعليم', certs: 'الشهادات', langs: 'اللغات', info: 'معلومات إضافية', tech: 'المهارات الفنية', lets: 'خلّينا نشتغل سوا', letsk: 'اكتب رسالة قصيرة وابعتها على واتساب أو بالإيميل.', fn: 'اسمك', fm: 'رسالتك', wa: 'ابعت على واتساب', em: 'ابعت بالإيميل', hello: 'أهلًا بشمهندس حسام،', links: 'روابط', photos: 'صورة', close: 'إغلاق', prev: 'الصورة السابقة', next: 'الصورة التالية', summary: 'نبذة مهنية', work: 'الخبرة العملية', toolsT: 'حاسبات كهربائية', toolsD: 'تيار الحمل وهبوط الجهد واختيار قدرة المحول، مجانًا.', toolsB: 'افتح الحاسبات', subj: 'رسالة من موقعك' }
};
function u(k) { return U[LANG][k] }
function A(k) { if (LANG === 'ar') { var v = window.DATA[k + '_ar']; if (v && v.length) return v } return window.DATA[k] || '' }
function PA(p, k) { if (LANG === 'ar') { var v = p[k + '_ar']; if (v && v.length) return v } return p[k] }
function applyLang() {
  var h = document.documentElement; h.lang = LANG; h.dir = LANG === 'ar' ? 'rtl' : 'ltr';
  document.title = A('name') + ' — ' + u('eb');
  var c = $('link[rel=canonical]'); if (c) c.href = 'https://hosamcondor.github.io/hosammaher/' + (LANG === 'ar' ? '?lang=ar' : '');
}
function setLang(l) {
  LANG = l; try { localStorage.setItem('hm-lang', l) } catch (e) {}
  try { history.replaceState(null, '', location.pathname + (l === 'ar' ? '?lang=ar' : '') + location.hash) } catch (e) {}
  FILTER = ''; render();
}

/* ---------- helpers ---------- */
function okId(i) { return /^[A-Za-z0-9]{10,40}$/.test(i) }
function isFile(i) { return /^images\/[\w\/-]+\.(webp|jpe?g|png)$/.test(i) }
function ph(i) { return window.PH[i] || (isFile(i) ? i : '') }
function imgs(p) { return (p.images || []).filter(function (i) { return okId(i) && ph(i) }).concat((p.gallery || []).filter(isFile)) }
function capt(i) { var c = (window.PHOTO_CAPTIONS || {})[i]; return c ? c[LANG] || c.en : '' }
function lk(t) { return (window.DATA.links || []).filter(function (x) { return x.url.indexOf(t) === 0 })[0] || { label: '', url: '' } }
function waNum() { var w = lk('https://wa.me/').url.replace(/\D/g, ''); return w || lk('tel:').url.replace(/\D/g, '') }
function safeUrl(x) { return /^(https?:|mailto:|tel:)/i.test(x) ? x : '#' }
function chips(l) { return '<div class="chips">' + (l || []).map(function (s) { return '<span class="chip"><bdi>' + esc(s) + '</bdi></span>' }).join('') + '</div>' }
function tl(list) {
  return '<div class="tl">' + (list || []).map(function (x) {
    return '<div class="tli"><div class="meta">' + esc(x.period) + '</div><h3>' + esc(x.role) + '</h3><div class="org">' + esc(x.org) + '</div>' + (x.desc ? '<p>' + esc(x.desc) + '</p>' : '') + (x.points && x.points.length ? '<ul>' + x.points.map(function (p) { return '<li>' + esc(p) + '</li>' }).join('') + '</ul>' : '') + '</div>'
  }).join('') + '</div>'
}
function initials() { return window.DATA.name.split(' ').slice(0, 2).map(function (w) { return w.charAt(0) }).join('') }
function years() { return Math.max(8, Math.floor((Date.now() - Date.UTC(2018, 2, 1)) / 31557600000)) }
var WA = '<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2c-1.5 0-3-.4-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.200Zm4.500-6.100c-.2-.1-1.500-.7-1.700-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.700 6.700 0 0 1-3.300-2.900c-.2-.4.2-.4.7-1.300.1-.2 0-.3 0-.4l-.8-1.900c-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.4.1-.7.3-.8.9-1 1.800-.8 2.800.3 1.300 1.200 2.500 2.300 3.600 1.600 1.500 3 2 4 2.300 1 .2 1.900 0 2.500-.4.6-.4.9-1 1-1.600 0-.2-.1-.3-.2-.5Z"/></svg>';
var BLD = '<svg class="bld" viewBox="0 0 200 110" aria-hidden="true"><g fill="none" stroke="#f2a900" stroke-width="1.2"><path d="M4 104H196"/><rect x="18" y="38" width="62" height="66"/><rect x="86" y="18" width="44" height="86"/><rect x="136" y="56" width="50" height="48"/><path d="M18 60H80M18 82H80M86 40H130M86 62H130M86 84H130M136 76H186"/><path d="M40 104V92H58V104M100 104V94H116V104"/></g></svg>';

/* ---------- projects ---------- */
function headline(p) {
  var b = /(\d[\d,]*)\s*beds/i.exec(p.desc || ''), m = /(\d[\d,]*)\s*m²/.exec(p.desc || '');
  return b ? '<b>' + b[1] + '</b><small>' + u('bedsU') + '</small>' : m ? '<b>' + m[1] + '</b><small>' + (LANG === 'ar' ? 'م²' : 'm²') + '</small>' : '';
}
function body(p) {
  return '<div class="cb">' + chips(PA(p, 'tags')) + '<h3>' + esc(PA(p, 'title')) + '</h3><p>' + esc(PA(p, 'desc')) + '</p>' + (PA(p, 'role') ? '<p class="role"><b>' + u('role') + '</b>' + esc(PA(p, 'role')) + '</p>' : '');
}
function card(p, i) {
  var im = imgs(p);
  if (!im.length) return '<article class="card"><div class="pimg ph">' + BLD + '<div class="hl">' + headline(p) + '</div></div>' + body(p) + '</div></article>';
  var alt = function (k) { return esc(capt(im[k]) || PA(p, 'title') + ' ' + (k + 1)) };
  var th = im.slice(1, 5).map(function (x, k) {
    var more = k === 3 && im.length > 5 ? '<span class="more" aria-hidden="true">+' + (im.length - 5) + '</span>' : '';
    return '<button type="button" data-open="' + i + '" data-k="' + (k + 1) + '"><img loading="lazy" decoding="async" src="' + esc(ph(x)) + '" alt="' + alt(k + 1) + '">' + more + '</button>'
  }).join('');
  return '<article class="card feat"><button type="button" class="pimg" data-open="' + i + '" data-k="0"><img loading="lazy" decoding="async" src="' + esc(ph(im[0])) + '" alt="' + alt(0) + '"><span class="count">' + im.length + ' ' + u('photos') + '</span></button>'
    + body(p) + (th ? '<div class="thumbs">' + th + '</div>' : '') + '<button type="button" class="tlink" data-open="' + i + '" data-k="0">' + u('gal') + ' (' + im.length + ')</button></div></article>';
}
function projectTags() {
  var all = window.DATA.projects.map(function (p) { return PA(p, 'tags') || [] }), seen = [];
  all.forEach(function (t) { t.forEach(function (x) { if (seen.indexOf(x) < 0) seen.push(x) }) });
  return seen.filter(function (x) { return !all.every(function (t) { return t.indexOf(x) >= 0 }) });
}
function grid() {
  var l = window.DATA.projects.map(function (p, i) { return { p: p, i: i } }).filter(function (o) { return !FILTER || (PA(o.p, 'tags') || []).indexOf(FILTER) >= 0 });
  l.sort(function (a, b) { return (imgs(b.p).length > 0) - (imgs(a.p).length > 0) || a.i - b.i });
  return l.length ? l.map(function (o) { return card(o.p, o.i) }).join('') : '<p class="empty">' + u('none') + '</p>';
}
function filters() {
  var t = projectTags(); if (t.length < 2) return '';
  return '<div class="filters">' + [''].concat(t).map(function (x) { return '<button type="button" data-f="' + esc(x) + '" aria-pressed="' + (x === FILTER) + '">' + esc(x || u('all')) + '</button>' }).join('') + '</div>';
}

/* ---------- page ---------- */
function render() {
  applyLang();
  var d = window.DATA, mail = lk('mailto:'), tel = lk('tel:'), nm = A('name'), src = okId(d.photo) && ph(d.photo) || d.photoUrl || '', wa = waNum();
  var beds = d.projects.reduce(function (n, p) { var m = /(\d+)\s*beds/i.exec(p.desc); return n + (m ? +m[1] : 0) }, 0);
  var nav = [['about', 'about'], ['projects', 'proj'], ['experience', 'exp'], ['skills', 'skills']].map(function (x) { return '<a href="#' + x[0] + '">' + u(x[1]) + '</a>' }).join('') + '<a href="tools.html' + (LANG === 'ar' ? '?lang=ar' : '') + '">' + u('tools') + '</a>';
  var stat = function (n, l, s) { return '<div><b data-n="' + n + '" data-s="' + (s || '') + '">' + n + (s || '') + '</b><span>' + l + '</span></div>' };
  var links = function (cls) { return (d.links || []).map(function (l) { var ext = /^https?:/.test(l.url); return '<a class="' + cls + '" href="' + esc(safeUrl(l.url)) + '"' + (ext ? ' target="_blank" rel="noopener"' : '') + '><bdi class="ltr">' + esc(l.label) + '</bdi></a>' }).join('') };
  $('#app').innerHTML =
    '<a class="skip" href="#main">' + u('skip') + '</a>'
    + '<div class="top"><div class="wrap"><span>' + esc(A('title')) + '</span><span class="ltr"><a href="' + esc(safeUrl(mail.url)) + '">' + esc(mail.label) + '</a><a href="' + esc(safeUrl(tel.url)) + '">' + esc(tel.label) + '</a></span></div></div>'
    + '<header><div id="prog"></div><div class="wrap"><a class="logo" href="#home">' + (okId(d.logo) && ph(d.logo) ? '<img class="lg" src="' + esc(ph(d.logo)) + '" alt="">' : '<b>' + esc(initials()) + '</b>') + '<span>' + esc(nm.split(' ').slice(0, 2).join(' ')) + '</span></a>'
    + '<nav id="nav" aria-label="' + u('menu') + '">' + nav + '<a class="btn sm" href="#contact">' + u('contact') + '</a></nav><button class="lng" id="lng" type="button" lang="' + (LANG === 'ar' ? 'en' : 'ar') + '">' + u('sw') + '</button><button class="burger" id="burger" type="button" aria-expanded="false" aria-controls="nav" aria-label="' + u('menu') + '"><i></i><i></i><i></i></button></div></header>'
    + '<main id="main"><div class="hero" id="home"><div class="wrap hg"><div class="ht"><div class="eyebrow">' + u('eb') + ' · <span id="rot">' + esc(u('rot')[0]) + '</span></div><h1>' + esc(nm) + '</h1><p>' + esc(A('tagline') || A('bio')) + '</p><div class="acts"><a class="btn" href="#projects">' + u('view') + '</a><a class="btn ghost" href="#contact">' + u('touch') + '</a><button type="button" class="btn ghost" data-cv>' + u('cv') + '</button></div></div>'
    + (src ? '<div class="pf"><img src="' + esc(src) + '" alt="' + esc(nm) + '" width="747" height="1000" fetchpriority="high"></div>' : '') + '</div></div>'
    + '<div class="stats"><div class="wrap">' + stat(years(), u('yrs'), '+') + stat(d.projects.length, u('mp')) + (beds ? stat(beds, u('beds')) : '') + '</div></div>'
    + '<section id="about"><div class="wrap"><h2>' + u('what') + '</h2><p class="kick">' + u('whatk') + '</p>' + (A('tagline') ? '<p class="about">' + esc(A('bio')) + '</p>' : '') + '<div class="sgrid">'
    + (A('services') || []).map(function (s, i) { return '<div class="sv"><i>0' + (i + 1) + '</i><h3>' + esc(s.t) + '</h3><p>' + esc(s.d) + '</p></div>' }).join('') + '</div></div></section>'
    + '<section id="projects" class="alt"><div class="wrap"><h2>' + u('major') + '</h2><p class="kick">' + u('majork') + '</p>' + filters() + '<div class="grid" id="grid">' + grid() + '</div></div></section>'
    + '<section id="experience"><div class="wrap"><h2>' + u('exp') + '</h2><p class="kick">' + u('expk') + '</p>' + tl(A('experience')) + '</div></section>'
    + '<section id="skills" class="alt"><div class="wrap two"><div><h2>' + u('tech') + '</h2>' + chips(d.skills) + '<h3 class="sub">' + u('certs') + '</h3>' + chips(A('certs')) + '</div><div><h2>' + u('edu') + '</h2>' + tl(A('education')) + '<h3 class="sub">' + u('langs') + '</h3>' + chips(A('languages')) + '<h3 class="sub">' + u('info') + '</h3>' + chips(A('info')) + '</div></div></section>'
    + '<section class="tcta"><div class="wrap"><div><h2>' + u('toolsT') + '</h2><p>' + u('toolsD') + '</p></div><a class="btn" href="tools.html' + (LANG === 'ar' ? '?lang=ar' : '') + '">' + u('toolsB') + '</a></div></section>'
    + '<section class="contact" id="contact"><div class="wrap"><h2>' + u('lets') + '</h2><p>' + u('letsk') + '</p><form id="cf"><label>' + u('fn') + '<input name="n" autocomplete="name" required maxlength="80"></label><label>' + u('fm') + '<textarea name="m" rows="4" required maxlength="1200"></textarea></label><div class="acts">' + (wa ? '<button class="btn navy" value="wa">' + WA + u('wa') + '</button>' : '') + '<button class="btn line" value="em">' + u('em') + '</button></div></form><div class="acts direct">' + links('') + '</div></div></section></main>'
    + '<footer><div class="wrap"><div><h4>' + esc(nm) + '</h4><div>' + esc(A('title')) + '</div></div><div><h4>' + u('contact') + '</h4>' + links('') + '</div><div><h4>' + u('links') + '</h4>' + nav + '</div><div class="cp">© ' + new Date().getFullYear() + ' ' + esc(nm) + '</div></div></footer>'
    + (wa ? '<a class="fab" href="https://wa.me/' + wa + '" target="_blank" rel="noopener" aria-label="WhatsApp">' + WA + '</a>' : '');
  bind(); initAnim();
}
window.render = render;
function openers() { $$('[data-open]').forEach(function (e) { e.onclick = function () { lb(+e.dataset.open, +e.dataset.k, e) } }) }
function menu(open) { $('header').classList.toggle('open', open); $('#burger').setAttribute('aria-expanded', open) }
function bind() {
  $('#lng').onclick = function () { setLang(LANG === 'ar' ? 'en' : 'ar') };
  $('#burger').onclick = function () { menu(!$('header').classList.contains('open')) };
  $$('#nav a').forEach(function (a) { a.addEventListener('click', function () { menu(false) }) });
  $$('[data-cv]').forEach(function (b) { b.onclick = function () { dlCV(b) } });
  $$('[data-f]').forEach(function (b) { b.onclick = function () {
    FILTER = b.dataset.f; $$('[data-f]').forEach(function (x) { x.setAttribute('aria-pressed', x === b) });
    $('#grid').innerHTML = grid(); openers();
  } });
  openers();
  $('#cf').onsubmit = function (e) {
    e.preventDefault(); var f = e.target, by = e.submitter && e.submitter.value;
    var t = u('hello') + '\n' + f.m.value.trim() + '\n\n' + f.n.value.trim();
    if (by === 'em' || !waNum()) location.href = 'mailto:' + lk('mailto:').url.slice(7) + '?subject=' + encodeURIComponent(u('subj')) + '&body=' + encodeURIComponent(t.replace(/\n/g, '\r\n'));
    else window.open('https://wa.me/' + waNum() + '?text=' + encodeURIComponent(t), '_blank', 'noopener');
  };
}

/* ---------- motion ---------- */
var rm = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches, rotT, io;
function count(b) { var n = +b.dataset.n, s = b.dataset.s || '', t0 = performance.now(); (function f(t) { var p = Math.min(1, Math.max(0, (t - t0) / 1200)); b.textContent = Math.round(n * (1 - Math.pow(1 - p, 3))) + s; if (p < 1) requestAnimationFrame(f) })(t0) }
function initAnim() {
  clearInterval(rotT); if (io) io.disconnect();
  if (rm || !('IntersectionObserver' in window)) return;
  var els = $$('main section h2,.kick,.sv,.card,.tli,#skills .chips,.sub,.stats .wrap>div').filter(function (e) { return e.getBoundingClientRect().top > innerHeight });
  els.forEach(function (e, i) { e.classList.add('rv'); e.style.setProperty('--d', (i % 4) * 80 + 'ms') });
  io = new IntersectionObserver(function (en) {
    en.forEach(function (x) {
      if (!x.isIntersecting) return; var e = x.target; io.unobserve(e); e.classList.add('in');
      var b = e.querySelector('[data-n]'); if (b) count(b);
      setTimeout(function () { e.classList.remove('rv', 'in') }, 1100);
    })
  }, { rootMargin: '0px 0px -8% 0px' });
  els.forEach(function (e) { io.observe(e) });
  var r = u('rot'), k = 0, el = $('#rot');
  rotT = setInterval(function () { el.style.opacity = 0; setTimeout(function () { k = (k + 1) % r.length; el.textContent = r[k]; el.style.opacity = 1 }, 350) }, 2800);
}
addEventListener('scroll', function () {
  var p = $('#prog'), h = document.documentElement, m = h.scrollHeight - innerHeight;
  if (p) p.style.width = (m > 0 ? scrollY / m * 100 : 0) + '%';
  var hd = $('header'); if (hd) hd.classList.toggle('sc', scrollY > 20);
}, { passive: true });

/* ---------- photo viewer ---------- */
function lb(pi, k, from) {
  var p = window.DATA.projects[pi], im = imgs(p), o = document.createElement('div'), x0 = null;
  if (!im.length) return;
  o.className = 'lightbox'; o.setAttribute('role', 'dialog'); o.setAttribute('aria-modal', 'true'); o.setAttribute('aria-label', PA(p, 'title'));
  o.innerHTML = '<button type="button" class="x" aria-label="' + u('close') + '">✕</button><button type="button" class="nv pv" aria-label="' + u('prev') + '">‹</button><img alt=""><button type="button" class="nv nx" aria-label="' + u('next') + '">›</button><div class="cap" aria-live="polite"></div>';
  var img = o.querySelector('img');
  function show(n) {
    k = (n + im.length) % im.length; img.src = ph(im[k]); img.alt = capt(im[k]) || PA(p, 'title');
    o.querySelector('.cap').innerHTML = (capt(im[k]) ? '<b>' + esc(capt(im[k])) + '</b><br>' : '') + esc(PA(p, 'title')) + ' · <bdi>' + (k + 1) + '/' + im.length + '</bdi>';
    new Image().src = ph(im[(k + 1) % im.length]);
  }
  function close() { o.remove(); document.removeEventListener('keydown', key); document.body.style.overflow = ''; if (from && from.isConnected) from.focus() }
  function key(e) {
    var fwd = LANG === 'ar' ? 'ArrowLeft' : 'ArrowRight', back = LANG === 'ar' ? 'ArrowRight' : 'ArrowLeft';
    if (e.key === 'Escape') close(); else if (e.key === fwd) show(k + 1); else if (e.key === back) show(k - 1);
    else if (e.key === 'Tab') { var b = Array.prototype.slice.call(o.querySelectorAll('button')), i = b.indexOf(document.activeElement); e.preventDefault(); b[(i + (e.shiftKey ? -1 : 1) + b.length) % b.length].focus() }
  }
  o.querySelector('.x').onclick = close; o.querySelector('.pv').onclick = function () { show(k - 1) }; o.querySelector('.nx').onclick = function () { show(k + 1) };
  o.onclick = function (e) { if (e.target === o) close() };
  o.addEventListener('touchstart', function (e) { x0 = e.touches.length === 1 ? e.touches[0].clientX : null }, { passive: true });
  o.addEventListener('touchend', function (e) { if (x0 === null) return; var dx = e.changedTouches[0].clientX - x0; x0 = null; if (Math.abs(dx) > 45) show(k + ((dx < 0) !== (LANG === 'ar') ? 1 : -1)) });
  document.addEventListener('keydown', key); document.body.style.overflow = 'hidden'; document.body.appendChild(o); show(k); o.querySelector('.x').focus();
}

/* ---------- CV (PDF) ---------- */
function script(src) { return new Promise(function (ok, no) { var s = document.createElement('script'); s.src = src; s.onload = ok; s.onerror = function () { s.remove(); no(new Error(src)) }; document.head.appendChild(s) }) }
async function font(doc, file, style) {
  var r = await fetch('vendor/fonts/' + file); if (!r.ok) throw new Error(file);
  var b = new Uint8Array(await r.arrayBuffer()), s = ''; for (var i = 0; i < b.length; i += 8192) s += String.fromCharCode.apply(null, b.subarray(i, i + 8192));
  doc.addFileToVFS(file, btoa(s)); doc.addFont(file, 'Tajawal', style);
}
/* PDF text has no shaping engine: join Arabic letters and put each line in visual order here. */
var FORMS = null;
function shape(s) {
  if (!FORMS) { FORMS = {}; for (var c = 0xFE80; c <= 0xFEF4; c++) { var g = String.fromCharCode(c), base = g.normalize('NFKC'); (FORMS[base] = FORMS[base] || []).push(g) } }
  s = s.replace(/[\u064B-\u0652\u0640]/g, ''); // forms per letter: isolated, final, initial, medial
  var out = '', LA = { '\u0622': '\uFEF5', '\u0623': '\uFEF7', '\u0625': '\uFEF9', '\u0627': '\uFEFB' };
  for (var i = 0; i < s.length; i++) {
    var ch = s[i], f = FORMS[ch]; if (!f) { out += ch; continue }
    var pv = FORMS[s[i - 1]], nx = FORMS[s[i + 1]], a = !!(pv && pv.length === 4 && f.length > 1), b = !!(f.length === 4 && nx && nx.length > 1);
    if (ch === '\u0644' && LA[s[i + 1]]) { out += String.fromCharCode(LA[s[i + 1]].charCodeAt(0) + (a ? 1 : 0)); i++; continue }
    out += a && b ? f[3] : a ? f[1] : b ? f[2] : ch;
  }
  return out;
}
function visual(s) { var B = window.__bidi = window.__bidi || window.bidi_js(), t = shape(s); return B.getReorderedString(t, B.getEmbeddingLevels(t, 'rtl')) }
async function dlCV(btn) {
  var label = btn.textContent; btn.disabled = true; btn.textContent = u('cvw');
  try {
    if (!window.jspdf) await script('vendor/jspdf.umd.min.js');
    // Our own shape()/visual() replace jsPDF's Arabic step, which drops letters with this font.
    var api = window.jspdf.jsPDF.API; api.events = api.events.filter(function (e) { return e[0] !== 'preProcessText' });
    api.processArabic = null; // also used when measuring text
    var doc = new window.jspdf.jsPDF({ unit: 'pt', format: 'a4', compress: true });
    if (LANG === 'ar') { if (!window.bidi_js) await script('vendor/bidi.min.js'); await font(doc, 'Tajawal-Regular.ttf', 'normal'); await font(doc, 'Tajawal-Bold.ttf', 'bold') }
    buildCV(doc, LANG === 'ar'); doc.save(LANG === 'ar' ? 'Hosam_Maher_CV_AR.pdf' : 'Hosam_Maher_CV.pdf');
  } catch (e) { console.error(e); alert(u('cverr')) }
  btn.disabled = false; btn.textContent = label;
}
function buildCV(doc, ar) {
  var d = window.DATA, W = doc.internal.pageSize.getWidth(), H = doc.internal.pageSize.getHeight(), M = 48, y = M + 6, F = ar ? 'Tajawal' : 'helvetica', sep = '   |   ';
  function clean(s) { s = String(s == null ? '' : s); return ar ? s : s.replace(/[–—]/g, '-').replace(/[·•]/g, '|').replace(/[’‘]/g, "'").replace(/[“”]/g, '"') }
  function tx(s, sz, st, col, ind) {
    ind = ind || 0; doc.setFont(F, st || 'normal'); doc.setFontSize(sz); var c = col || [30, 30, 30], lh = sz * (ar ? 1.55 : 1.4); doc.setTextColor(c[0], c[1], c[2]);
    wrap(clean(s), W - 2 * M - ind).forEach(function (l) { if (y + lh > H - M) { doc.addPage(); y = M + 6 } if (ar) { l = visual(l); doc.text(l, W - M - ind - doc.getTextWidth(l), y, { isInputVisual: true, isOutputVisual: true, isInputRtl: false, isOutputRtl: false }) } else doc.text(l, M + ind, y); y += lh });
  }
  function wrap(s, max) {
    if (!ar) return doc.splitTextToSize(s, max);
    var L = [], cur = ''; s.split(' ').forEach(function (w) { var n = cur ? cur + ' ' + w : w; if (cur && doc.getTextWidth(shape(n)) > max) { L.push(cur); cur = w } else cur = n }); return L.concat(cur);
  }
  function hd(s) { y += 10; if (y > H - M - 50) { doc.addPage(); y = M + 6 } tx(ar ? s : s.toUpperCase(), 12, 'bold', [11, 42, 69]); doc.setDrawColor(242, 169, 0); doc.setLineWidth(1.5); var x = ar ? W - M - 44 : M; doc.line(x, y - 10, x + 44, y - 10); y += 5 }
  function blocks(l) { (l || []).forEach(function (x) { y += 4; if (y > H - M - 45) { doc.addPage(); y = M + 6 } tx(x.role + ' - ' + x.org, 10.5, 'bold'); tx(x.period, 9, 'normal', [90, 100, 110]); if (x.desc) tx(x.desc, 10); (x.points || []).forEach(function (p) { tx('- ' + p, 10, 'normal', null, 10) }) }) }
  tx(A('name'), 22, 'bold', [11, 42, 69]); tx(A('title'), 11, 'normal', [90, 100, 110]);
  // Contact details stay in one left-to-right line per item so numbers and addresses are never reordered.
  (d.links || []).forEach(function (l) {
    var s = /^https?:/.test(l.url) ? l.url : l.label, w; doc.setFont('helvetica', 'normal'); doc.setFontSize(9); doc.setTextColor(11, 90, 156); w = doc.getTextWidth(s);
    var x = ar ? W - M - w : M; doc.text(s, x, y); doc.link(x, y - 8, w, 11, { url: l.url }); y += 13;
  });
  hd(u('summary')); tx(A('bio'), 10);
  hd(u('work')); blocks(A('experience'));
  hd(u('major')); d.projects.forEach(function (p) { y += 4; if (y > H - M - 45) { doc.addPage(); y = M + 6 } tx(PA(p, 'title'), 10.5, 'bold'); tx(PA(p, 'desc'), 10); if (PA(p, 'role')) tx(u('role') + ': ' + PA(p, 'role'), 10) });
  hd(u('edu')); blocks(A('education'));
  hd(u('tech')); tx(d.skills.join(ar ? '، ' : ', '), 10);
  hd(u('certs')); (A('certs') || []).forEach(function (c) { tx('- ' + c, 10) });
  hd(u('langs')); tx((A('languages') || []).join(sep), 10);
  hd(u('info')); tx((A('info') || []).join(sep), 10);
}
render();
