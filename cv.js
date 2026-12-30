/* CV as a PDF in English or Arabic. Loaded only when a visitor asks for it. */
(function () {
'use strict';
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
window.makeCV = async function (c) {
  if (!window.jspdf) await script('vendor/jspdf.umd.min.js');
  // Our own shape()/visual() replace jsPDF's Arabic step, which drops letters with this font.
  var api = window.jspdf.jsPDF.API; api.events = api.events.filter(function (e) { return e[0] !== 'preProcessText' });
  api.processArabic = null; // also used when measuring text
  var doc = new window.jspdf.jsPDF({ unit: 'pt', format: 'a4', compress: true });
  if (c.ar) { if (!window.bidi_js) await script('vendor/bidi.min.js'); await font(doc, 'Tajawal-Regular.ttf', 'normal'); await font(doc, 'Tajawal-Bold.ttf', 'bold') }
  build(doc, c); doc.save(c.ar ? 'Hosam_Maher_CV_AR.pdf' : 'Hosam_Maher_CV.pdf');
};
function build(doc, c) {
  var ar = c.ar, A = c.A, PA = c.PA, t = c.t, W = 595.28, H = 841.89, M = 46, y = 0, F = ar ? 'Tajawal' : 'helvetica';
  var NAVY = [11, 42, 69], GREY = [95, 107, 120], INK = [35, 45, 55], GOLD = [242, 169, 0], LH = ar ? 1.5 : 1.38;
  function clean(s) { s = String(s == null ? '' : s); return ar ? s : s.replace(/[–—]/g, '-').replace(/[’‘]/g, "'").replace(/[“”]/g, '"').replace(/[^\x20-\xff]/g, '') }
  function set(z, st, col) { doc.setFont(F, st || 'normal'); doc.setFontSize(z); col = col || INK; doc.setTextColor(col[0], col[1], col[2]) }
  function room(h) { if (y + h > H - 44) { doc.addPage(); y = 52 } }
  function wrap(s, max) {
    if (!ar) return doc.splitTextToSize(s, max);
    var l = [], cur = ''; s.split(' ').forEach(function (w) { var n = cur ? cur + ' ' + w : w; if (cur && doc.getTextWidth(shape(n)) > max) { l.push(cur); cur = w } else cur = n }); return l.concat(cur);
  }
  // Draws one line from the reading edge, or from the far edge when far is set.
  function put(s, yy, ind, far) {
    if (ar) s = visual(s);
    var w = doc.getTextWidth(s), x = ar !== !!far ? W - M - (ind || 0) - w : M + (ind || 0);
    doc.text(s, x, yy, ar ? { isInputVisual: true, isOutputVisual: true, isInputRtl: false, isOutputRtl: false } : {});
  }
  function tx(s, z, st, col, ind, w) { set(z, st, col); wrap(clean(s), (w || W - 2 * M) - (ind || 0)).forEach(function (l) { room(z * LH); set(z, st, col); put(l, y, ind); y += z * LH }) }
  function hd(s) { room(64); y += 12; set(12.5, 'bold', NAVY); put(clean(s), y); doc.setDrawColor(242, 169, 0); doc.setLineWidth(1.6); doc.line(M, y + 6, W - M, y + 6); y += 22 }
  function dots(l) { (l || []).forEach(function (p) { room(14); doc.setFillColor(242, 169, 0); doc.circle(ar ? W - M - 4 : M + 4, y - 3, 1.4, 'F'); tx(p, 9.5, 'normal', null, 12) }) }
  function jobs(l) { (l || []).forEach(function (x) { room(44); set(9, 'normal', GREY); put(clean(x.period), y, 0, true); tx(x.role, 10.5, 'bold', NAVY, 0, W - 2 * M - 130); tx(x.org, 9.5, 'normal', GREY); if (x.desc) tx(x.desc, 9.5); dots(x.points); y += 6 }) }
  var sep = ar ? '، ' : ', ';
  doc.setFillColor(11, 42, 69); doc.rect(0, 0, W, 104, 'F'); doc.setFillColor(242, 169, 0); doc.rect(0, 104, W, 3, 'F');
  set(25, 'bold', [255, 255, 255]); put(clean(A('name')), 44); set(11, 'normal', GOLD); put(clean(A('title')), 64);
  // Contact details are always left to right so numbers and addresses are never reordered.
  doc.setFont('helvetica', 'normal'); doc.setFontSize(8.8); doc.setTextColor(200, 214, 228);
  var items = (c.D.links || []).map(function (l) { return { s: /^https?:/.test(l.url) ? l.url.replace(/^https?:\/\/(www\.)?/, '') : l.label, u: l.url } });
  var tot = items.reduce(function (n, i) { return n + doc.getTextWidth(i.s) + 16 }, -16), cx = ar ? W - M - tot : M;
  items.forEach(function (i) { doc.textWithLink(i.s, cx, 86, { url: i.u }); cx += doc.getTextWidth(i.s) + 16 });
  y = 122; hd(t.summary); tx(A('bio'), 9.8); hd(t.exp); jobs(A('experience'));
  hd(t.proj); c.D.projects.forEach(function (p) { room(38); tx(PA(p, 'title'), 10.5, 'bold', NAVY); tx(PA(p, 'desc'), 9.5); if (PA(p, 'role')) tx(t.role_ + ': ' + PA(p, 'role'), 9.5, 'normal', GREY); y += 4 });
  var fr = (c.D.freelance || []).filter(function (x) { return !x.demo });
  if (fr.length) { hd(t.fr); dots(fr.map(function (x) { return [PA(x, 'title'), PA(x, 'place'), PA(x, 'work'), x.year].filter(Boolean).join(ar ? '، ' : ', ') })); y += 4 }
  hd(t.edu); jobs(A('education')); hd(t.tech); tx(A('skills').join(sep), 9.8); hd(t.certs); dots(A('certs'));
  hd(t.langs); tx(A('languages').join(sep), 9.8); if (A('info').length) { hd(t.info); tx(A('info').join(sep), 9.8) }
}
})();
