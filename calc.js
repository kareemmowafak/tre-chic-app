/* TRE CHIC INTERIORS — الحسابات والتفقيط
   كل المبالغ مخزّنة بالقروش (أعداد صحيحة) لتجنّب أخطاء الكسور العشرية. */
(function (root) {
  'use strict';

  // ---------- تحويل المبالغ ----------
  const AR_DIGITS = { '٠': '0', '١': '1', '٢': '2', '٣': '3', '٤': '4', '٥': '5', '٦': '6', '٧': '7', '٨': '8', '٩': '9', '٫': '.', '٬': ',' };

  function normalizeDigits(s) {
    return String(s == null ? '' : s).replace(/[٠-٩٫٬]/g, (c) => AR_DIGITS[c]);
  }

  // نص → قروش. يرجّع null لو النص مش رقم صالح.
  function parseMoney(input) {
    let s = normalizeDigits(input).replace(/[,\s]/g, '').replace(/ج\.?م\.?/g, '');
    if (s === '') return null;
    let neg = false;
    if (s[0] === '-') { neg = true; s = s.slice(1); }
    if (!/^\d+(\.\d{0,2})?$/.test(s) && !/^\.\d{1,2}$/.test(s)) return null;
    const parts = s.split('.');
    const pounds = parts[0] === '' ? 0 : parseInt(parts[0], 10);
    const pi = parts[1] ? parseInt((parts[1] + '0').slice(0, 2), 10) : 0;
    const v = pounds * 100 + pi;
    if (!Number.isSafeInteger(v)) return null;
    return neg ? -v : v;
  }

  // قروش → "1,234.50"
  function fmt(p) {
    p = Math.round(Number(p) || 0);
    const neg = p < 0;
    const a = Math.abs(p);
    const pounds = Math.floor(a / 100);
    const pi = a % 100;
    const s = pounds.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',') + '.' + String(pi).padStart(2, '0');
    return (neg ? '-' : '') + s;
  }

  // نسبة (مثل 20 أو 12.5) → نقاط أساس صحيحة (2000 / 1250)
  function pctToBp(pct) {
    const n = Number(normalizeDigits(pct));
    if (!isFinite(n) || n < 0) return 0;
    return Math.round(n * 100);
  }

  // نسبة الإشراف: (المبلغ × النسبة) مع تطيير الكسور للجنيه الصحيح. الناتج بالقروش.
  function supervision(baseP, pct) {
    const bp = pctToBp(pct);
    if (baseP <= 0 || bp <= 0) return 0;
    const pounds = (BigInt(Math.round(baseP)) * BigInt(bp)) / 1000000n; // قروش×(نسبة×100)/(100×100×100)
    return Number(pounds) * 100;
  }

  // ---------- حساب المشروع ----------
  function computeProject(p) {
    const r = {
      execAll: 0, purAll: 0,
      execBase: 0, purBase: 0, exempt: 0,
      execCount: 0, purCount: 0, exemptCount: 0,
      execBaseCount: 0, purBaseCount: 0,
      supE: 0, supP: 0, total: 0,
      prev: Math.round(p.prevBalance || 0),
      paymentsSum: 0, paymentsCount: 0, paymentsTotal: 0,
      balance: 0
    };
    for (const e of p.expenses || []) {
      const a = Math.round(e.amount || 0);
      if (e.kind === 'pur') { r.purAll += a; r.purCount++; } else { r.execAll += a; r.execCount++; }
      if (e.applies === false) { r.exempt += a; r.exemptCount++; }
      else if (e.kind === 'pur') { r.purBase += a; r.purBaseCount++; }
      else { r.execBase += a; r.execBaseCount++; }
    }
    // مبلغ إشراف يدوي (إجمالي للمشروع) — لو مكتوب يُستخدم بدل حساب النسبة
    r.manE = p.supEManual != null && p.supEManual !== '';
    r.manP = p.supPManual != null && p.supPManual !== '';
    for (const pay of p.payments || []) { r.paymentsSum += Math.round(pay.amount || 0); r.paymentsCount++; }
    r.paymentsTotal = r.paymentsSum + r.prev;
    r.supE = r.manE ? Math.round(p.supEManual) : supervision(r.execBase, p.supE);
    r.supP = r.manP ? Math.round(p.supPManual) : supervision(r.purBase, p.supP);
    // لو المبلغ يدوي: المتاح للصرف = الدفعات (شامل الرصيد السابق) − المبلغ اليدوي.
    // أي مصروف يتخطى المتاح (بترتيب التسجيل) تُحسب عليه النسبة تلقائياً لأنه مدفوع من جيب المسئول.
    r.ovE = 0; r.ovP = 0; r.ovSupE = 0; r.ovSupP = 0; r.available = null;
    if (r.manE || r.manP) {
      const manual = (r.manE ? Math.round(p.supEManual) : 0) + (r.manP ? Math.round(p.supPManual) : 0);
      r.available = r.paymentsTotal - manual;
      const list = (p.expenses || []).map((e, i) => ({ e, i })).sort((a, b) => ((a.e.seq || 0) - (b.e.seq || 0)) || (a.i - b.i));
      let cum = 0;
      for (const { e } of list) {
        const a = Math.round(e.amount || 0);
        const over = Math.max(0, Math.min(a, cum + a - r.available));
        cum += a;
        if (!over || e.applies === false) continue;
        if (e.kind === 'pur') { if (r.manP) r.ovP += over; } else if (r.manE) r.ovE += over;
      }
      if (r.ovE) { r.ovSupE = supervision(r.ovE, p.supE); r.supE += r.ovSupE; }
      if (r.ovP) { r.ovSupP = supervision(r.ovP, p.supP); r.supP += r.ovSupP; }
    }
    r.total = r.execBase + r.supE + r.purBase + r.supP + r.exempt;
    r.balance = r.paymentsTotal - r.total;
    r.state = balanceState(r.balance, p.status === 'closed');
    return r;
  }

  function balanceState(bal, closed) {
    if (bal < 0) return { kind: 'debt', label: 'المديونية: مستحق للمسئول عن العهدة', short: 'المديونية', color: 'orange' };
    if (bal > 0) return closed
      ? { kind: 'refund', label: 'الرصيد: مستحق للعميل', short: 'الرصيد', color: 'green' }
      : { kind: 'credit', label: 'الرصيد: متبقي طرف المسئول عن العهدة', short: 'الرصيد', color: 'green' };
    return { kind: 'zero', label: 'الرصيد: صفر — تمت التسوية', short: 'الرصيد', color: 'gray' };
  }

  // ---------- التفقيط ----------
  const ONES = ['', 'واحد', 'اثنان', 'ثلاثة', 'أربعة', 'خمسة', 'ستة', 'سبعة', 'ثمانية', 'تسعة'];
  const TEENS = ['عشرة', 'أحد عشر', 'اثنا عشر', 'ثلاثة عشر', 'أربعة عشر', 'خمسة عشر', 'ستة عشر', 'سبعة عشر', 'ثمانية عشر', 'تسعة عشر'];
  const TENS = ['', '', 'عشرون', 'ثلاثون', 'أربعون', 'خمسون', 'ستون', 'سبعون', 'ثمانون', 'تسعون'];
  const HUNDREDS = ['', 'مائة', 'مائتان', 'ثلاثمائة', 'أربعمائة', 'خمسمائة', 'ستمائة', 'سبعمائة', 'ثمانمائة', 'تسعمائة'];

  function below100(n) {
    if (n === 0) return '';
    if (n < 10) return ONES[n];
    if (n < 20) return TEENS[n - 10];
    const t = Math.floor(n / 10), o = n % 10;
    return o ? ONES[o] + ' و' + TENS[t] : TENS[t];
  }

  function below1000(n) {
    const h = Math.floor(n / 100), r = n % 100;
    const parts = [];
    if (h) parts.push(HUNDREDS[h]);
    if (r) parts.push(below100(r));
    return parts.join(' و');
  }

  // كلمة المعدود حسب العدد: [مفرد, مثنى, جمع 3-10, تمييز 11-99]
  function scaleWords(n, forms, isLast) {
    const [one, two, plural, acc0] = forms;
    const acc = isLast ? one : acc0;
    if (n === 1) return one;
    if (n === 2) return two;
    const r = n % 100;
    const h = n - r;
    if (r === 1 && h > 0) return below1000(h) + ' و' + one;
    if (r === 2 && h > 0) return below1000(h) + ' و' + two;
    const w = below1000(n);
    if (r >= 3 && r <= 10) return w + ' ' + plural;
    if (r === 0) return w + ' ' + one;
    return w + ' ' + acc;
  }

  const SCALES = [
    { v: 1e9, forms: ['مليار', 'ملياران', 'مليارات', 'ملياراً'] },
    { v: 1e6, forms: ['مليون', 'مليونان', 'ملايين', 'مليوناً'] },
    { v: 1e3, forms: ['ألف', 'ألفان', 'آلاف', 'ألفاً'] }
  ];

  function numberWords(n) {
    n = Math.floor(n);
    if (n === 0) return 'صفر';
    const parts = [];
    for (const s of SCALES) {
      const c = Math.floor(n / s.v);
      if (c) { n -= c * s.v; parts.push(scaleWords(c, s.forms, n === 0)); }
    }
    if (n) parts.push(below1000(n));
    return parts.join(' و');
  }

  function unitPhrase(n, forms) {
    // forms: [مفرد, مثنى, جمع, تمييز]
    const [one, two, plural, acc] = forms;
    if (n === 1) return one + ' واحد';
    if (n === 2) return two;
    const r = n % 100;
    const w = numberWords(n);
    if (r >= 3 && r <= 10) return w + ' ' + plural;
    if (r === 0) return w + ' ' + one;
    return w + ' ' + acc;
  }

  // قروش → "فقط ... لا غير"
  function tafqeet(p) {
    const a = Math.abs(Math.round(p || 0));
    const pounds = Math.floor(a / 100);
    const pi = a % 100;
    const P = ['جنيه', 'جنيهان', 'جنيهات', 'جنيهاً'];
    const Q = ['قرش', 'قرشان', 'قروش', 'قرشاً'];
    let s;
    if (pounds === 0 && pi === 0) s = 'صفر جنيه';
    else if (pounds === 0) s = unitPhrase(pi, Q);
    else if (pi === 0) s = unitPhrase(pounds, P);
    else s = unitPhrase(pounds, P) + ' و' + unitPhrase(pi, Q);
    return 'فقط ' + s + ' لا غير';
  }

  // ---------- مساعدات ----------
  function fmtDate(d) {
    if (!d) return '';
    const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(d);
    return m ? `${m[3]}/${m[2]}/${m[1]}` : String(d);
  }

  function todayISO() {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  }

  function fmtPct(pct) {
    const n = pctToBp(pct) / 100;
    return (Number.isInteger(n) ? String(n) : String(n)) + '%';
  }

  const api = { normalizeDigits, parseMoney, fmt, pctToBp, supervision, computeProject, balanceState, numberWords, tafqeet, fmtDate, todayISO, fmtPct };
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.TC = api;
})(typeof globalThis !== 'undefined' ? globalThis : this);
