'use strict';
/* Calculations (also used by the checks): SI units, balanced load. */
var SIZES = [1.5, 2.5, 4, 6, 10, 16, 25, 35, 50, 70, 95, 120, 150, 185, 240, 300, 400, 500, 630];
var KVA = [50, 100, 160, 200, 250, 315, 400, 500, 630, 800, 1000, 1250, 1600, 2000, 2500, 3150];
function loadCurrent(kw, v, pf, ph) { return kw * 1000 / ((ph === 3 ? Math.sqrt(3) : 1) * v * pf) }
/* IEC 60364-5-52 Annex G: u = b (rho L/S cosphi + lambda L sinphi) I. Result is in volts on the supply voltage (line-to-line for three-phase). */
function voltDrop(i, len, s, pf, ph, mat) {
  var rho = mat === 'al' ? 0.036 : 0.0225, x = 0.08e-3, k = ph === 3 ? Math.sqrt(3) : 2;
  return k * i * len * (rho / s * pf + x * Math.sqrt(1 - pf * pf));
}
function minSize(i, len, pf, ph, mat, v, lim) { return SIZES.filter(function (s) { return voltDrop(i, len, s, pf, ph, mat) / v * 100 <= lim })[0] || null }
function transformer(kw, df, pf, spare) { var s = kw * df / pf * (1 + spare / 100); return { kva: s, std: KVA.filter(function (k) { return k >= s })[0] || null } }

var LANG = 'en';
try { var q = new URLSearchParams(location.search).get('lang'), sv = localStorage.getItem('hm-lang'); LANG = q === 'ar' || q === 'en' ? q : sv === 'ar' ? 'ar' : 'en' } catch (e) {}
var T = {
  en: { sw: 'العربية', back: 'Back to the website', name: 'Hosam Maher', h: 'Electrical calculators', p: 'Quick checks for load current, cable voltage drop and transformer size.', c1: 'Load current', c2: 'Voltage drop', c3: 'Transformer sizing', kw: 'Load (kW)', v: 'Voltage (V)', pf: 'Power factor', sys: 'System', p3: 'Three-phase', p1: 'Single-phase', i: 'Current (A)', len: 'Cable length, one way (m)', mat: 'Conductor', cu: 'Copper', al: 'Aluminium', s: 'Cable size (mm²)', lim: 'Allowed drop (%)', tot: 'Total connected load (kW)', df: 'Demand factor', sp: 'Spare capacity (%)', cur: 'Current', app: 'Apparent power', vd: 'Voltage drop', pct: 'Percentage', min: 'Smallest size for this limit', req: 'Required', std: 'Next standard size', ok: 'Within the allowed limit.', bad: 'Above the allowed limit. Use a larger cable or a shorter route.', none: 'Above 630 mm²: use parallel cables', big: 'Above 3150 kVA: use more than one transformer', err: 'Enter valid values: positive numbers, with power factor and demand factor between 0.1 and 1.', f1: 'I = P ÷ (√3 × V × pf) for three-phase, I = P ÷ (V × pf) for single-phase.', f2: 'Based on IEC 60364-5-52 Annex G: resistivity 0.0225 (copper) and 0.036 (aluminium) Ω·mm²/m, reactance 0.08 mΩ/m, one cable per phase.', f3: 'kVA = load × demand factor ÷ pf × (1 + spare).', note: 'These are preliminary results. The cable size here checks voltage drop only: current-carrying capacity, derating and short-circuit must be checked separately before use in a design.' },
  ar: { sw: 'English', back: 'الرجوع للموقع', name: 'حسام ماهر', h: 'حاسبات كهربائية', p: 'حسابات سريعة لتيار الحمل وهبوط الجهد في الكابلات وقدرة المحول.', c1: 'تيار الحمل', c2: 'هبوط الجهد', c3: 'اختيار قدرة المحول', kw: 'الحمل (kW)', v: 'الجهد (V)', pf: 'معامل القدرة', sys: 'النظام', p3: 'ثلاثي الأوجه', p1: 'أحادي الوجه', i: 'التيار (A)', len: 'طول الكابل، اتجاه واحد (م)', mat: 'الموصل', cu: 'نحاس', al: 'ألومنيوم', s: 'مقطع الكابل (مم²)', lim: 'الهبوط المسموح (%)', tot: 'إجمالي الأحمال المركبة (kW)', df: 'معامل الطلب', sp: 'سعة احتياطية (%)', cur: 'التيار', app: 'القدرة الظاهرية', vd: 'هبوط الجهد', pct: 'النسبة', min: 'أصغر مقطع يحقق الحد', req: 'القدرة المطلوبة', std: 'أقرب قدرة قياسية أكبر', ok: 'داخل الحد المسموح.', bad: 'أعلى من الحد المسموح. استخدم مقطع أكبر أو مسار أقصر.', none: 'أكبر من 630 مم²: استخدم كابلات على التوازي', big: 'أكبر من 3150 kVA: استخدم أكثر من محول', err: 'ادخل قيم صحيحة: أرقام موجبة، ومعامل القدرة ومعامل الطلب بين 0.1 و 1.', f1: 'ثلاثي: التيار = القدرة ÷ (√3 × الجهد × معامل القدرة). أحادي: من غير √3.', f2: 'طبقًا لـ IEC 60364-5-52 ملحق G: مقاومة نوعية 0.0225 للنحاس و 0.036 للألومنيوم (Ω·mm²/m)، ومفاعلة 0.08 mΩ/m، وكابل واحد لكل وجه.', f3: 'القدرة = الحمل × معامل الطلب ÷ معامل القدرة × (1 + الاحتياطي).', note: 'النتائج مبدئية. اختيار المقطع هنا على أساس هبوط الجهد فقط، ولازم تراجع سعة تحمل التيار ومعاملات التخفيض وتيار القصر قبل استخدامها في التصميم.' }
};
function t(k) { return T[LANG][k] }
function $(s) { return document.querySelector(s) }
function num(id, l, v, max) { return '<label>' + l + '<input id="' + id + '" type="number" inputmode="decimal" min="0" step="any"' + (max ? ' max="' + max + '"' : '') + ' value="' + v + '" dir="ltr"></label>' }
function sel(id, l, o, d) { return '<label>' + l + '<select id="' + id + '">' + o.map(function (x) { return '<option value="' + x[0] + '"' + (String(x[0]) === String(d) ? ' selected' : '') + '>' + x[1] + '</option>' }).join('') + '</select></label>' }
function fmt(n, d) { return n.toLocaleString('en', { maximumFractionDigits: d }) }
function out(rows, msg) { return rows.map(function (r) { return '<div><span>' + r[0] + '</span><b><bdi>' + r[1] + '</bdi></b></div>' }).join('') + (msg ? '<p class="msg">' + msg + '</p>' : '') }
function val(id) { return parseFloat($('#' + id).value) }
function good() { return Array.prototype.every.call(arguments, function (n) { return isFinite(n) && n > 0 }) }
function unit(p) { return p >= .1 && p <= 1 }
function draw() {
  var h = document.documentElement; h.lang = LANG; h.dir = LANG === 'ar' ? 'rtl' : 'ltr'; document.title = t('h') + ' — ' + t('name');
  var home = './' + (LANG === 'ar' ? '?lang=ar' : ''), ph = [[3, t('p3')], [1, t('p1')]];
  $('#app').innerHTML = '<header><div class="wrap"><a class="logo" href="' + home + '"><b>HM</b><span>' + t('name') + '</span></a><button class="lng" id="lng" type="button">' + t('sw') + '</button></div></header>'
    + '<div class="thead"><div class="wrap"><h1>' + t('h') + '</h1><p>' + t('p') + '</p></div></div><section><main class="wrap">'
    + '<div class="calc"><h2>' + t('c1') + '</h2><div class="f">' + num('a-kw', t('kw'), 100) + sel('a-ph', t('sys'), ph, 3) + num('a-v', t('v'), 400) + num('a-pf', t('pf'), 0.85, 1) + '</div><div class="out" id="a-o" aria-live="polite"></div><p class="formula">' + t('f1') + '</p></div>'
    + '<div class="calc"><h2>' + t('c2') + '</h2><div class="f">' + num('b-i', t('i'), 170) + num('b-l', t('len'), 80) + sel('b-ph', t('sys'), ph, 3) + num('b-v', t('v'), 400) + num('b-pf', t('pf'), 0.85, 1) + sel('b-m', t('mat'), [['cu', t('cu')], ['al', t('al')]], 'cu') + sel('b-s', t('s'), SIZES.map(function (s) { return [s, s] }), 70) + num('b-x', t('lim'), 3) + '</div><div class="out" id="b-o" aria-live="polite"></div><p class="formula">' + t('f2') + '</p></div>'
    + '<div class="calc"><h2>' + t('c3') + '</h2><div class="f">' + num('c-kw', t('tot'), 800) + num('c-df', t('df'), 0.7, 1) + num('c-pf', t('pf'), 0.85, 1) + num('c-sp', t('sp'), 20) + '</div><div class="out" id="c-o" aria-live="polite"></div><p class="formula">' + t('f3') + '</p></div>'
    + '<p class="note">' + t('note') + '</p><p><a class="btn navy" href="' + home + '">' + t('back') + '</a></p></main></section>';
  $('#lng').onclick = function () { LANG = LANG === 'ar' ? 'en' : 'ar'; try { localStorage.setItem('hm-lang', LANG); history.replaceState(null, '', location.pathname + (LANG === 'ar' ? '?lang=ar' : '')) } catch (e) {} draw() };
  ['a', 'b'].forEach(function (k) { $('#' + k + '-ph').addEventListener('change', function (e) { $('#' + k + '-v').value = e.target.value === '3' ? 400 : 230; calc() }) });
  document.querySelectorAll('input,select').forEach(function (e) { e.addEventListener('input', calc) }); calc();
}
function calc() {
  var e = out([], t('err'));
  var kw = val('a-kw'), v = val('a-v'), pf = val('a-pf'), p = +$('#a-ph').value;
  $('#a-o').innerHTML = good(kw, v) && unit(pf) ? out([[t('cur'), fmt(loadCurrent(kw, v, pf, p), 1) + ' A'], [t('app'), fmt(kw / pf, 1) + ' kVA']]) : e;
  var i = val('b-i'), l = val('b-l'), bv = val('b-v'), bp = val('b-pf'), bph = +$('#b-ph').value, m = $('#b-m').value, s = +$('#b-s').value, x = val('b-x');
  if (good(i, l, bv, x) && unit(bp)) { var d = voltDrop(i, l, s, bp, bph, m), pc = d / bv * 100, ms = minSize(i, l, bp, bph, m, bv, x); $('#b-o').innerHTML = out([[t('vd'), fmt(d, 2) + ' V'], [t('pct'), fmt(pc, 2) + ' %'], [t('min'), ms ? ms + ' mm²' : '—']], (pc <= x ? t('ok') : t('bad')) + (ms ? '' : ' ' + t('none'))) } else $('#b-o').innerHTML = e;
  var ck = val('c-kw'), df = val('c-df'), cp = val('c-pf'), sp = val('c-sp');
  if (good(ck) && unit(df) && unit(cp) && sp >= 0) { var r = transformer(ck, df, cp, sp); $('#c-o').innerHTML = out([[t('req'), fmt(r.kva, 0) + ' kVA'], [t('std'), r.std ? r.std + ' kVA' : '—']], r.std ? '' : t('big')) } else $('#c-o').innerHTML = e;
}
draw();
