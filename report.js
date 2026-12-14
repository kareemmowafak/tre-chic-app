/* TRE CHIC INTERIORS — بناء التقارير (بيانات منظّمة + HTML للطباعة/PDF) */
(function (root) {
  'use strict';
  const T = (typeof module === 'object' && module.exports) ? require('./calc.js') : root.TC;

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  }

  const bySeq = (a, b) => (a.seq || 0) - (b.seq || 0);
  const byDate = (a, b) => String(a.date || '').localeCompare(String(b.date || ''));

  function header(p, title) {
    return { title, subtitle: 'المسئول عن العهدة: ' + (p.custodian || ''), date: T.fmtDate(T.todayISO()) };
  }

  function summaryLines(p, c) {
    const lines = [
      { label: 'إجمالي أعمال التنفيذ', value: c.execBase },
      { label: 'نسبة الإشراف على التنفيذ (' + T.fmtPct(p.supE) + ')', value: c.supE },
      { label: 'إجمالي أعمال المشتريات', value: c.purBase },
      { label: 'نسبة الإشراف على المشتريات (' + T.fmtPct(p.supP) + ')', value: c.supP }
    ];
    if (c.exempt) lines.push({ label: 'مصروفات أخرى', value: c.exempt });
    lines.push({ label: 'إجمالي المنصرف', value: c.total, bold: true });
    if (c.prev) lines.push({ label: 'رصيد سابق', value: c.prev });
    lines.push({ label: 'إجمالي الدفعات', value: c.paymentsSum });
    return lines;
  }

  function balanceBlock(c) {
    return { type: 'balance', label: c.state.label, value: c.balance, words: T.tafqeet(c.balance), kind: c.state.kind };
  }

  function hasDates(list) { return list.some((x) => x.date); }

  function expenseTable(title, list, startNo, extra) {
    const showCat = !!(extra && extra.cat), showType = !!(extra && extra.type);
    const dated = false; // التاريخ يظهر في جدول الدفعات وأعلى الكشف فقط
    const cols = [{ label: 'م', w: 6 }];
    if (dated) cols.push({ label: 'التاريخ', w: 12 });
    cols.push({ label: 'البيان', w: 50 });
    if (showCat) cols.push({ label: 'البند', w: 16 });
    if (showType) cols.push({ label: 'النوع', w: 14 });
    cols.push({ label: 'المبلغ', w: 16, money: true });
    let n = startNo;
    const rows = list.map((e) => {
      const r = [n++];
      if (dated) r.push(T.fmtDate(e.date));
      r.push(e.desc || '');
      if (showCat) r.push(e.category || '');
      if (showType) r.push(e.type || '');
      r.push(e.amount);
      return r;
    });
    const total = list.reduce((s, e) => s + (e.amount || 0), 0);
    const inv = list.map((e) => ({ no: 0, desc: e.desc || '', files: e.invoices || (e.invoice ? [e.invoice] : []) }));
    inv.forEach((x, i) => { x.no = startNo + i; });
    return { type: 'table', title, columns: cols, rows, inv, totalLabel: title === 'المصروفات' ? 'الإجمالي' : title === 'مصروفات أخرى' ? 'إجمالي المصروفات الأخرى' : 'إجمالي ' + title, total };
  }

  // 1) كشف التسوية الكامل (المستخلص)
  function settlement(p) {
    const c = T.computeProject(p);
    const exps = (p.expenses || []).slice().sort(bySeq);
    const exec = exps.filter((e) => e.kind !== 'pur' && e.applies !== false);
    const pur = exps.filter((e) => e.kind === 'pur' && e.applies !== false);
    const oth = exps.filter((e) => e.applies === false);
    const blocks = [];
    let n = 1;
    const pays = paymentsTable(p);
    if (pays) blocks.push(pays);   // الدفعات أولاً، ثم أعمال التنفيذ، ثم أعمال المشتريات
    if (exec.length) { blocks.push(expenseTable('أعمال التنفيذ', exec, n)); n += exec.length; }
    if (pur.length) { blocks.push(expenseTable('أعمال المشتريات', pur, n)); n += pur.length; }
    if (oth.length) { blocks.push(expenseTable('مصروفات أخرى', oth, n)); n += oth.length; }
    blocks.push({ type: 'summary', lines: summaryLines(p, c) });
    blocks.push(balanceBlock(c));
    return Object.assign(header(p, 'تسوية عهدة مصروفات ' + p.name), { blocks, signature: p.custodian || '', fileTitle: 'كشف التسوية' });
  }

  // 2) ملخص حسب البنود (التوجيه المحاسبي)
  function categorySummary(p) {
    const c = T.computeProject(p);
    const map = new Map();
    for (const e of p.expenses || []) {
      const cat = e.category || 'بدون بند';
      if (!map.has(cat)) map.set(cat, new Map());
      const m = map.get(cat);
      const t = e.type || 'بدون نوع';
      m.set(t, (m.get(t) || 0) + (e.amount || 0));
    }
    const order = (p.categories || []).slice();
    for (const k of map.keys()) if (!order.includes(k)) order.push(k);
    const rows = [];
    const groups = [];
    let grand = 0;
    for (const cat of order) {
      const m = map.get(cat);
      if (!m) continue;
      let sub = 0;
      const items = [];
      for (const [t, v] of m) { items.push([t, v]); sub += v; }
      items.sort((a, b) => b[1] - a[1]);
      groups.push({ cat, items, sub });
      grand += sub;
    }
    for (const g of groups) {
      g.items.forEach((it, i) => rows.push([i === 0 ? g.cat : '', it[0], it[1]]));
      rows.push({ subtotal: true, cells: ['', 'إجمالي ' + g.cat, g.sub] });
    }
    const blocks = [
      { type: 'table', title: 'المصروفات حسب البنود', columns: [{ label: 'البند', w: 30 }, { label: 'النوع', w: 44 }, { label: 'المبلغ', w: 26, money: true }], rows, totalLabel: 'إجمالي المصروفات', total: grand },
      { type: 'summary', lines: summaryLines(p, c) },
      balanceBlock(c)
    ];
    return Object.assign(header(p, 'ملخص المصروفات حسب البنود — ' + p.name), { blocks, signature: p.custodian || '', fileTitle: 'ملخص البنود' });
  }

  // 3) كشف فني / مورد (أو بند)
  // توحيد الكتابة للبحث: بدون تشكيل، والألف والتاء المربوطة والياء بشكل واحد
  function norm(s) { return String(s || '').replace(/[\u064B-\u0652\u0640]/g, '').replace(/[أإآ]/g, 'ا').replace(/ة/g, 'ه').replace(/ى/g, 'ي').replace(/\s+/g, ' ').trim(); }
  function searchMatches(p, q) {
    const n = norm(q);
    if (!n) return [];
    return (p.expenses || []).filter((e) => norm(e.supplier).includes(n) || norm(e.desc).includes(n) || norm(e.category).includes(n));
  }
  function partyStatement(p, field, value) {
    if (field === 'search') field = 'supplier';
    const list = (field === 'supplier' ? searchMatches(p, value) : (p.expenses || []).filter((e) => (e[field] || '') === value)).sort(bySeq);
    const label = field === 'supplier' ? 'كشف حساب ' + value : 'كشف بند ' + value;
    const t = expenseTable('المصروفات', list, 1, { cat: field !== 'category', type: true });
    const total = t.total;
    const blocks = [t, { type: 'balance', label: 'إجمالي ما تم صرفه', value: total, words: T.tafqeet(total), kind: 'neutral' }];
    return Object.assign(header(p, label + ' — ' + p.name), { blocks, signature: p.custodian || '', fileTitle: label });
  }

  function paymentsTable(p) {
    const pays = (p.payments || []).slice().sort(byDate);
    if (!pays.length && !p.prevBalance) return null;
    const rows = [];
    let n = 1;
    if (p.prevBalance) rows.push(['—', T.fmtDate(p.prevBalanceDate), 'رصيد سابق' + (p.prevBalanceNote ? ' — ' + p.prevBalanceNote : ''), '', p.prevBalance]);
    for (const x of pays) rows.push([n++, T.fmtDate(x.date), 'دفعة' + (x.note ? ' — ' + x.note : ''), x.method === 'cash' ? 'كاش' : x.method === 'transfer' ? 'تحويل' : '', x.amount]);
    const total = pays.reduce((s, x) => s + (x.amount || 0), 0) + (p.prevBalance || 0);
    return { type: 'table', title: 'الدفعات', columns: [{ label: 'م', w: 6 }, { label: 'التاريخ', w: 14 }, { label: 'البيان', w: 46 }, { label: 'طريقة الدفع', w: 14 }, { label: 'المبلغ', w: 20, money: true }], rows, totalLabel: 'إجمالي الدفعات', total };
  }

  // 4) كشف الدفعات
  function paymentsStatement(p) {
    const t = paymentsTable(p) || { type: 'table', title: 'الدفعات', columns: [{ label: 'م', w: 6 }, { label: 'التاريخ', w: 14 }, { label: 'البيان', w: 46 }, { label: 'طريقة الدفع', w: 14 }, { label: 'المبلغ', w: 20, money: true }], rows: [], totalLabel: 'إجمالي الدفعات', total: 0 };
    const blocks = [t, { type: 'balance', label: 'إجمالي الدفعات', value: t.total, words: T.tafqeet(t.total), kind: 'neutral' }];
    return Object.assign(header(p, 'كشف الدفعات — ' + p.name), { blocks, signature: p.custodian || '', fileTitle: 'كشف الدفعات' });
  }

  // ---------- HTML ----------
  function toHTML(rep, opts) {
    const base = (opts && opts.assetBase) || '';
    const showInv = !!(opts && opts.showInvoices && opts.invoiceBase);
    const atts = [];
    const showLogo = !(opts && opts.showLogo === false);
    const css = `
@font-face{font-family:'Plex';font-weight:400;src:url('${base}fonts/plex-arabic-400.woff2') format('woff2');unicode-range:U+0600-06FF,U+0750-077F,U+FB50-FDFF,U+FE70-FEFF,U+200C-200F}
@font-face{font-family:'Plex';font-weight:700;src:url('${base}fonts/plex-arabic-700.woff2') format('woff2');unicode-range:U+0600-06FF,U+0750-077F,U+FB50-FDFF,U+FE70-FEFF,U+200C-200F}
@font-face{font-family:'Plex';font-weight:400;src:url('${base}fonts/plex-latin-400.woff2') format('woff2')}
@font-face{font-family:'Plex';font-weight:700;src:url('${base}fonts/plex-latin-700.woff2') format('woff2')}
@page{size:A4;margin:14mm 12mm}
*{box-sizing:border-box}
html,body{margin:0;background:#fff;color:#1d1d1f;font-family:'Plex',Tahoma,Arial,sans-serif;font-size:10.5pt}
body{padding:0}
.page{max-width:186mm;margin:0 auto}
.top{display:flex;justify-content:space-between;align-items:center;margin-bottom:10px}
.top img{height:34px}
.date{font-size:9pt;color:#555;direction:ltr}
h1{font-size:15pt;text-align:center;margin:6px 0 2px}
.sub{text-align:center;font-size:10pt;color:#444;margin-bottom:12px}
h2{font-size:11pt;margin:14px 0 6px;padding-right:8px;border-right:3px solid #FDB913}
table{width:100%;border-collapse:collapse;page-break-inside:auto}
thead{display:table-header-group}
tr{page-break-inside:avoid}
th{background:#f2f2f2;font-weight:700;border:1px solid #bdbdbd;padding:5px 6px;font-size:9.5pt;text-align:right}
td{border:1px solid #cfcfcf;padding:4px 6px;font-size:9.5pt;vertical-align:top}
td.m,th.m{text-align:left;direction:ltr;white-space:nowrap;font-variant-numeric:tabular-nums}
td.c{text-align:center}
tr.tot td{background:#fafafa;font-weight:700}
tr.sub td{background:#f7f7f7;font-weight:700}
.sum{margin-top:14px;width:60%;margin-right:0;margin-left:auto}
.sum div{display:flex;justify-content:space-between;padding:4px 2px;border-bottom:1px dotted #ccc}
.sum div.b{font-weight:700;border-top:1.5px solid #222;border-bottom:1px solid #222}
.sum span.v{direction:ltr;unicode-bidi:isolate;font-variant-numeric:tabular-nums}
.bal{margin-top:12px;border:1.5px solid #E8C55A;background:#FFF8E1;border-radius:4px;padding:9px 12px;page-break-inside:avoid}
.bal.debt{border-color:#E7A46B;background:#FFF1E6}
.bal .l{display:flex;justify-content:space-between;font-weight:700;font-size:11.5pt}
.bal .l span.v{direction:ltr;unicode-bidi:isolate;white-space:nowrap}
.bal .w{font-size:10pt;margin-top:4px;color:#333}
.sig{margin-top:34px;display:flex;justify-content:space-between;page-break-inside:avoid}
.sig div{text-align:center;min-width:200px;font-size:10pt}
.sig .n{margin-top:6px}
.sig .line{margin-top:26px;color:#888}
.stampimg{margin-top:6px;text-align:center}.stampimg img{max-width:42mm;max-height:32mm;object-fit:contain}
a.invl{color:#1a5fb4;text-decoration:none;font-size:8.5pt;white-space:nowrap;margin-right:6px;border:1px solid #9cc0ea;border-radius:3px;padding:0 4px}
.atts{page-break-before:always}
.att{page-break-inside:avoid;margin:0 0 16px}
.att + .att{page-break-before:always}
.att h3{font-size:11pt;margin:0 0 8px;padding-right:8px;border-right:3px solid #FDB913}
.att img{display:block;max-width:100%;max-height:235mm;margin:0 auto;border:1px solid #ddd}
.att .back{font-size:9pt;margin-top:6px}
.att .back a{color:#1a5fb4;text-decoration:none}
@media screen{body{padding:22px 18px}.page{max-width:100%}}
`;
    let h = `<!doctype html><html lang="ar" dir="rtl"><head><meta charset="utf-8"><title>${esc(rep.title)}</title><style>${css}</style></head><body><div class="page">`;
    h += `<div class="top">${showLogo ? `<img src="${base}logo-report.png" alt="">` : '<span></span>'}<span class="date">${esc(rep.date)}</span></div>`;
    h += `<h1>${esc(rep.title)}</h1><div class="sub">${esc(rep.subtitle)}</div>`;
    for (const b of rep.blocks) {
      if (b.type === 'table') {
        h += `<h2>${esc(b.title)}</h2><table><thead><tr>`;
        for (const c of b.columns) h += `<th class="${c.money ? 'm' : ''}" style="width:${c.w}%">${esc(c.label)}</th>`;
        h += '</tr></thead><tbody>';
        if (!b.rows.length) h += `<tr><td colspan="${b.columns.length}" class="c">لا توجد بيانات</td></tr>`;
        b.rows.forEach((r, ri) => {
          const cells = Array.isArray(r) ? r : r.cells;
          const iv = showInv && b.inv && b.inv[ri] && b.inv[ri].files.length ? b.inv[ri] : null;
          if (iv) iv.files.forEach((fn, k) => atts.push({ id: 'inv-' + iv.no + '-' + (k + 1), row: 'row-' + iv.no, no: iv.no, desc: iv.desc, fn, k: k + 1, n: iv.files.length }));
          h += `<tr class="${r.subtotal ? 'sub' : ''}"${iv ? ` id="row-${iv.no}"` : ''}>`;
          cells.forEach((v, i) => {
            const c = b.columns[i];
            let extra = '';
            if (iv && c.label === 'البيان') extra = `<a class="invl" href="#inv-${iv.no}-1">${iv.files.length > 1 ? 'الفواتير (' + iv.files.length + ')' : 'الفاتورة'}</a>`;
            h += c.money ? `<td class="m">${esc(T.fmt(v))}</td>` : `<td class="${c.label === 'م' ? 'c' : ''}">${esc(v)}${extra}</td>`;
          });
          h += '</tr>';
        });
        h += `<tr class="tot"><td colspan="${b.columns.length - 1}">${esc(b.totalLabel)}</td><td class="m">${esc(T.fmt(b.total))}</td></tr>`;
        h += '</tbody></table>';
      } else if (b.type === 'summary') {
        h += '<div class="sum">';
        for (const l of b.lines) h += `<div class="${l.bold ? 'b' : ''}"><span>${esc(l.label)}</span><span class="v">${esc(T.fmt(l.value))}</span></div>`;
        h += '</div>';
      } else if (b.type === 'balance') {
        h += `<div class="bal ${b.kind === 'debt' ? 'debt' : ''}"><div class="l"><span>${esc(b.label)}</span><span class="v"><bdi>ج.م</bdi> <bdi dir="ltr">${esc(T.fmt(b.value))}</bdi></span></div><div class="w">${esc(b.words)}</div></div>`;
      }
    }
    if (showLogo && rep.signature != null) h += `<div class="sig"><div>توقيع المسئول عن العهدة<div class="n">${esc(rep.signature)}</div><div class="line">........................................</div></div><div>ختم الشركة${opts && opts.stampSrc ? `<div class="stampimg"><img src="${opts.stampSrc}" alt="ختم الشركة"></div>` : `<div class="n">&nbsp;</div><div class="line">........................................</div>`}</div></div>`;
    if (atts.length) {
      h += '<div class="atts">';
      for (const a of atts) {
        h += `<div class="att" id="${a.id}"><h3>فاتورة المصروف رقم ${a.no}${a.n > 1 ? ' (' + a.k + ' من ' + a.n + ')' : ''} — ${esc(a.desc)}</h3><img data-inv="${encodeURIComponent(a.fn)}" src="${opts.invoiceBase + encodeURIComponent(a.fn)}" alt=""><div class="back"><a href="#${a.row}">↩ رجوع إلى الجدول</a></div></div>`;
      }
      h += '</div>';
    }
    h += '</div></body></html>';
    return h;
  }

  const api = { settlement, categorySummary, partyStatement, searchMatches, paymentsStatement, toHTML, esc };
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.TCR = api;
})(typeof globalThis !== 'undefined' ? globalThis : this);
