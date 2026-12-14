/* TRE CHIC INTERIORS — واجهة البرنامج */
(function () {
  'use strict';
  const T = window.TC, R = window.TCR, api = window.api;
  const esc = R.esc;
  const $ = (s, el) => (el || document).querySelector(s);
  const $$ = (s, el) => Array.from((el || document).querySelectorAll(s));

  // ---------- أيقونات ----------
  const IC = {
    plus: '<path d="M12 5v14M5 12h14"/>', search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
    folder: '<path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',
    receipt: '<path d="M6 3h12v18l-3-2-3 2-3-2-3 2z"/><path d="M9 8h6M9 12h6M9 16h4"/>',
    wallet: '<rect x="3" y="6" width="18" height="13" rx="2"/><path d="M16 12.5h2M3 9h18"/>',
    tags: '<path d="M3 12V4h8l10 10-8 8z"/><circle cx="7.5" cy="8.5" r="1.5"/>',
    report: '<path d="M7 3h7l5 5v13H7z"/><path d="M14 3v5h5M10 13h6M10 17h6"/>',
    gear: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>',
    lock: '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
    download: '<path d="M12 3v12M7 10l5 5 5-5M5 21h14"/>', upload: '<path d="M12 15V3M7 8l5-5 5 5M5 21h14"/>', share: '<path d="M4 12v7h16v-7"/><path d="M12 3v12M7 8l5-5 5 5"/>', save: '<path d="M5 3h11l3 3v15H5z"/><path d="M8 3v5h7V3"/><path d="M8 14h8v7H8z"/>', edit: '<path d="M4 20h4L19 9l-4-4L4 16z"/>',
    trash: '<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/>',
    image: '<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="2"/><path d="m21 17-5-5-9 8"/>',
    chevR: '<path d="m9 6 6 6-6 6"/>', chevL: '<path d="m15 6-6 6 6 6"/>',
    clip: '<path d="M21 11.5 12.5 20a5 5 0 0 1-7-7L14 4.5a3.5 3.5 0 0 1 5 5L10.5 18a2 2 0 0 1-3-3L15 7.5"/>',
    eyeoff: '<path d="M3 3l18 18M10.6 6.1A9.7 9.7 0 0 1 12 6c5 0 9 6 9 6a17 17 0 0 1-3 3.5M6.5 7.5C4.4 9 3 12 3 12s4 6 9 6a9 9 0 0 0 4-.9"/><path d="M9.9 10a3 3 0 0 0 4.1 4.1"/>',
    check: '<path d="m5 12 5 5 9-10"/>', x: '<path d="M6 6l12 12M18 6 6 18"/>',
    print: '<path d="M7 9V3h10v6M7 17H4v-7h16v7h-3"/><rect x="7" y="14" width="10" height="7"/>',
    excel: '<rect x="4" y="3" width="16" height="18" rx="2"/><path d="m9 8 6 8M15 8l-6 8"/>',
    pdf: '<path d="M7 3h7l5 5v13H7z"/><path d="M14 3v5h5"/>', user: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
    cloud: '<path d="M7 18a5 5 0 1 1 1-9.9A6 6 0 0 1 19 10a4 4 0 0 1 0 8z"/>', fwd: '<path d="m15 14 5-5-5-5"/><path d="M20 9H9a5 5 0 0 0 0 10h1"/>', back: '<path d="M9 14 4 9l5-5"/><path d="M4 9h11a5 5 0 0 1 0 10h-1"/>',
    merge: '<path d="M6 3v6a6 6 0 0 0 6 6h6M18 15l-3-3M18 15l-3 3M6 21v-6"/>', open: '<path d="M14 4h6v6M20 4l-9 9M19 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1h5"/>'
  };
  const ic = (n, s, extra) => `<svg width="${s || 18}" height="${s || 18}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" ${extra || ''}>${IC[n]}</svg>`;

  // ---------- الحالة ----------
  const S = {
    info: null, data: null, screen: 'boot', pid: null, tab: 'expenses',
    f: { q: '', cat: '', type: '', sup: '', kind: '' },
    projQ: '', projFilter: 'all',
    catView: 'category', catSel: null, catQ: '',
    rep: { kind: 'settlement', party: '', showLogo: true },
    dirty: false // نموذج مفتوح فيه تعديلات
  };
  const proj = () => S.data.projects.find((p) => p.id === S.pid);
  const uid = (p) => (p || 'x') + Date.now().toString(36) + Math.random().toString(36).slice(2, 7);

  let saving = Promise.resolve();
  // الفواتير: أكثر من صورة لكل مصروف
  const invs = (e) => (e && (e.invoices || (e.invoice ? [e.invoice] : []))) || [];
  // ترقيم المصروفات: التنفيذ من 1، ثم المشتريات تكمل بعد آخر رقم في التنفيذ
  function normalizeSeq(p) {
    const ex = p.expenses || [];
    const ord = (a, b) => (a.seq || 0) - (b.seq || 0);
    const exec = ex.filter((e) => e.kind !== 'pur').sort(ord), pur = ex.filter((e) => e.kind === 'pur').sort(ord);
    let n = 1; for (const e of exec) e.seq = n++; for (const e of pur) e.seq = n++;
    p.nextSeq = n;
  }
  function migrateInvoices(data) {
    for (const p of (data && data.projects) || []) normalizeSeq(p);
    for (const p of (data && data.projects) || []) for (const e of p.expenses || []) {
      if (!Array.isArray(e.invoices)) e.invoices = e.invoice ? [e.invoice] : [];
      delete e.invoice;
    }
  }
  function editSupModal(p, k) {
    const isE = k === 'E';
    const pct = isE ? p.supE : p.supP, man = isE ? p.supEManual : p.supPManual;
    const title = isE ? 'إشراف التنفيذ' : 'إشراف المشتريات';
    const ov = openModal(`<div class="mh"><h3>${title}</h3><button class="ib" data-k="x" aria-label="إغلاق">${ic('x')}</button></div>
      <form class="mb" autocomplete="off">
        <div class="field"><label class="lbl" for="s-pct">نسبة ${title} %</label><input id="s-pct" class="inp money" value="${esc(String(pct))}"></div>
        <div class="field"><label class="lbl" for="s-man">مبلغ ${title} (يدوي)</label><input id="s-man" class="inp money" value="${T.fmt(man || 0)}">
          <span class="hint">اتركه 0.00 ليُحسب تلقائياً بالنسبة. إذا تخطّت المصروفات المتاح للصرف تُحسب النسبة على الزيادة.</span></div>
        <span class="err-msg" id="s-err"></span>
      </form>
      <div class="mf"><button class="btn gold" data-k="ok">حفظ</button><button class="btn ghost" data-k="no">إلغاء</button></div>`);
    const mi = $('#s-man', ov);
    mi.addEventListener('blur', () => { const v = mi.value.trim() ? T.parseMoney(mi.value) : 0; if (v !== null) mi.value = T.fmt(v); });
    $('[data-k=x]', ov).onclick = () => closeModal(ov);
    $('[data-k=no]', ov).onclick = () => closeModal(ov);
    const ok = async () => {
      const pv = Number(String($('#s-pct', ov).value).replace(/[٠-٩]/g, (d) => '٠١٢٣٤٥٦٧٨٩'.indexOf(d)).replace('%', '').trim());
      if (!isFinite(pv) || pv < 0 || pv > 100) { $('#s-err', ov).textContent = 'يجب أن تكون النسبة رقماً من 0 إلى 100'; return; }
      const mv = mi.value.trim() ? T.parseMoney(mi.value) : 0;
      if (mv === null || mv < 0) { $('#s-err', ov).textContent = 'أدخل مبلغاً صحيحاً'; return; }
      if (isE) { p.supE = pv; p.supEManual = mv > 0 ? mv : null; } else { p.supP = pv; p.supPManual = mv > 0 ? mv : null; }
      await save(); closeModal(ov, true); render(); toast('تم حفظ ' + title);
    };
    $('[data-k=ok]', ov).onclick = ok;
    $('form', ov).addEventListener('submit', (ev) => { ev.preventDefault(); ok(); });
  }
  // ---------- التراجع ----------
  let undoStack = [], redoStack = [], lastProj = null;
  function undoReset() { undoStack = []; redoStack = []; lastProj = JSON.stringify((S.data && S.data.projects) || []); updateUndoBtn(); }
  function updateUndoBtn() { $$('[data-act=undo]').forEach((b) => b.classList.toggle('dis', !undoStack.length)); $$('[data-act=redo]').forEach((b) => b.classList.toggle('dis', !redoStack.length)); }
  function saveBtn() { return `<button class="btn" data-act="saveNow" title="حفظ (Ctrl+S)">${ic('save')}<span>حفظ</span></button>`; }
  function undoBtn() { return `<button class="btn redo ${redoStack.length ? '' : 'dis'}" data-act="redo" title="إعادة (Ctrl+Y)">${ic('fwd')}<span>إعادة</span></button><button class="btn undo ${undoStack.length ? '' : 'dis'}" data-act="undo" title="تراجع (Ctrl+Z)">${ic('back')}<span>تراجع</span></button>`; }
  async function undo() {
    if (!undoStack.length) { toast('لا توجد خطوات للتراجع'); return; }
    if (modalStack.length) return;
    $$('.toast.has-undo').forEach((x) => x.remove());
    const snap = undoStack.pop();
    redoStack.push(lastProj);
    S.data.projects = JSON.parse(snap);
    lastProj = snap;
    if (S.pid && !proj()) { S.pid = null; S.screen = 'projects'; }
    await save(); render(); toast('تم التراجع');
  }
  async function redo() {
    if (!redoStack.length) { toast('لا توجد خطوات للإعادة'); return; }
    if (modalStack.length) return;
    const snap = redoStack.pop();
    undoStack.push(lastProj);
    S.data.projects = JSON.parse(snap);
    lastProj = snap;
    if (S.pid && !proj()) { S.pid = null; S.screen = 'projects'; }
    await save(); render(); toast('تمت الإعادة');
  }
  function save() {
    for (const p of S.data.projects || []) normalizeSeq(p);
    const cur = JSON.stringify(S.data.projects || []);
    if (lastProj !== null && cur !== lastProj) { undoStack.push(lastProj); if (undoStack.length > 20) undoStack.shift(); redoStack = []; }
    lastProj = cur;
    setTimeout(updateUndoBtn, 0);
    const snapshot = JSON.parse(JSON.stringify(S.data));
    saving = saving.then(() => api.save(snapshot)).catch((e) => toast('تعذّر حفظ البيانات: ' + (e && e.message ? e.message : e), true));
    return saving;
  }

  // ---------- رسائل ----------
  function toast(msg, err) {
    const el = document.createElement('div');
    el.className = 'toast' + (err ? ' err' : '');
    const withUndo = !err && undoStack.length && /^تم (حذف|الدمج|تغيير الاسم)/.test(msg);
    if (withUndo) {
      el.classList.add('has-undo');
      el.innerHTML = `<span>${esc(msg)}</span><button class="toast-undo">${ic('back', 16)}<span>تراجع</span></button>`;
      el.querySelector('.toast-undo').onclick = () => { el.remove(); undo(); };
    } else el.textContent = msg;
    $('#toasts').appendChild(el);
    setTimeout(() => el.remove(), err || withUndo ? 7000 : 3200);
  }

  // ---------- النوافذ المنبثقة ----------
  const modalStack = [];
  function openModal(html, opts) {
    opts = opts || {};
    const ov = document.createElement('div');
    ov.className = 'overlay';
    ov.innerHTML = `<div class="modal ${opts.wide ? 'wide' : ''}" role="dialog" aria-modal="true">${html}</div>`;
    $('#modals').appendChild(ov);
    const m = { el: ov, onClose: opts.onClose, isDirty: opts.isDirty };
    modalStack.push(m);
    ov.addEventListener('mousedown', (e) => { if (e.target === ov) ov._downOnOverlay = true; });
    ov.addEventListener('mouseup', (e) => { if (e.target === ov && ov._downOnOverlay) tryCloseTop(); ov._downOnOverlay = false; });
    makeDraggable(ov.querySelector('.modal'));
    setTimeout(() => { const f = ov.querySelector('[autofocus]') || ov.querySelector('input:not([type=checkbox]),select,textarea'); if (f) f.focus(); }, 30);
    return ov;
  }
  // تحريك النوافذ بالماوس من شريط العنوان
  function makeDraggable(md) {
    const h = md && md.querySelector('.mh');
    if (!h) return;
    h.classList.add('drag');
    let sx, sy, ox = 0, oy = 0, on = false;
    h.addEventListener('mousedown', (e) => {
      if (e.button !== 0 || e.target.closest('button,input,select,textarea,a')) return;
      on = true; sx = e.clientX - ox; sy = e.clientY - oy; md.classList.add('dragging'); e.preventDefault();
    });
    window.addEventListener('mousemove', (e) => {
      if (!on) return;
      const r = md.getBoundingClientRect();
      let nx = e.clientX - sx, ny = e.clientY - sy;
      const lim = (v, a, b) => Math.max(a, Math.min(b, v));
      nx = lim(nx, ox - r.left - r.width + 120, ox + (window.innerWidth - r.left) - 120);
      ny = lim(ny, oy - r.top + 40, oy + (window.innerHeight - r.top) - 60);
      ox = nx; oy = ny; md.style.transform = `translate(${ox}px, ${oy}px)`;
    });
    window.addEventListener('mouseup', () => { if (on) { on = false; md.classList.remove('dragging'); } });
  }
  function closeModal(ov, silent) {
    const i = modalStack.findIndex((m) => m.el === ov);
    if (i < 0) return;
    const m = modalStack.splice(i, 1)[0];
    m.el.remove();
    if (!silent && m.onClose) m.onClose();
  }
  async function tryCloseTop() {
    const m = modalStack[modalStack.length - 1];
    if (!m) return;
    if (m.isDirty && m.isDirty()) {
      const ok = await confirmBox('إغلاق بدون حفظ؟', 'توجد بيانات لم تُحفظ في هذه النافذة. هل تريد الإغلاق بدون حفظ؟', 'إغلاق بدون حفظ', true);
      if (!ok) return;
    }
    closeModal(m.el);
  }
  function anyDirty() { return modalStack.some((m) => m.isDirty && m.isDirty()); }

  function confirmBox(title, msg, okLabel, danger, noLabel) {
    return new Promise((resolve) => {
      let done = false;
      const ov = openModal(`<div class="mh"><h3>${esc(title)}</h3></div><div class="mb"><p>${esc(msg)}</p></div>
        <div class="mf"><button class="btn ${danger ? 'danger' : 'gold'}${noLabel ? ' eqw' : ''}" data-k="ok" autofocus>${esc(okLabel || 'تأكيد')}</button><button class="btn ${noLabel ? 'nogreen eqw' : 'ghost'}" data-k="no">${esc(noLabel || 'إلغاء')}</button></div>`,
      { onClose: () => { if (!done) { done = true; resolve(false); } } });
      ov.querySelector('[data-k=ok]').onclick = () => { done = true; closeModal(ov, true); resolve(true); };
      ov.querySelector('[data-k=no]').onclick = () => { done = true; closeModal(ov, true); resolve(false); };
    });
  }
  function promptBox(title, label, value, okLabel, validate) {
    return new Promise((resolve) => {
      let done = false;
      const ov = openModal(`<div class="mh"><h3>${esc(title)}</h3></div><form class="mb"><div class="field"><label class="lbl" for="pv">${esc(label)}</label><input id="pv" class="inp" value="${esc(value || '')}" autofocus><span class="err-msg" id="pe"></span></div></form>
        <div class="mf"><button class="btn gold" data-k="ok">${esc(okLabel || 'حفظ')}</button><button class="btn ghost" data-k="no">إلغاء</button></div>`,
      { onClose: () => { if (!done) { done = true; resolve(null); } } });
      const inp = ov.querySelector('#pv');
      setTimeout(() => inp.select(), 40);
      const ok = () => {
        const v = inp.value.trim();
        const err = validate ? validate(v) : (v ? '' : 'أدخل قيمة');
        if (err) { ov.querySelector('#pe').textContent = err; inp.classList.add('err'); return; }
        done = true; closeModal(ov, true); resolve(v);
      };
      ov.querySelector('form').onsubmit = (e) => { e.preventDefault(); ok(); };
      ov.querySelector('[data-k=ok]').onclick = ok;
      ov.querySelector('[data-k=no]').onclick = () => { done = true; closeModal(ov, true); resolve(null); };
    });
  }
  function selectBox(title, msg, options, okLabel) {
    return new Promise((resolve) => {
      let done = false;
      const ov = openModal(`<div class="mh"><h3>${esc(title)}</h3></div><div class="mb"><p>${esc(msg)}</p>
        <select class="inp" id="sv">${options.map((o) => `<option value="${esc(o)}">${esc(o)}</option>`).join('')}</select></div>
        <div class="mf"><button class="btn gold" data-k="ok">${esc(okLabel || 'تأكيد')}</button><button class="btn ghost" data-k="no">إلغاء</button></div>`,
      { onClose: () => { if (!done) { done = true; resolve(null); } } });
      ov.querySelector('[data-k=ok]').onclick = () => { done = true; const v = ov.querySelector('#sv').value; closeModal(ov, true); resolve(v); };
      ov.querySelector('[data-k=no]').onclick = () => { done = true; closeModal(ov, true); resolve(null); };
    });
  }

  // ---------- الرسم العام ----------
  function render() {
    const app = $('#app');
    const prevMain = $('.main', app);
    const keepScroll = prevMain && prevMain.dataset.key === screenKey() ? prevMain.scrollTop : 0;
    if (S.screen === 'login' || S.screen === 'setpw') { app.innerHTML = loginHTML(); bindLogin(); $('#tb-sub').textContent = 'تسجيل الدخول'; return; }
    let body = '';
    if (S.screen === 'projects') body = projectsHTML();
    else if (S.screen === 'global') body = globalSettingsHTML();
    else if (S.screen === 'project') {
      const p = proj();
      if (!p) { S.screen = 'projects'; return render(); }
      body = ({ expenses: expensesHTML, payments: paymentsHTML, categories: categoriesHTML, reports: reportsHTML, settings: settingsHTML })[S.tab](p);
    }
    app.innerHTML = sidebarHTML() + `<main class="main" data-key="${esc(screenKey())}">${body}</main>`;
    $('#tb-sub').textContent = S.screen === 'project' ? 'تسوية عهدة' : S.screen === 'global' ? 'إعدادات البرنامج' : 'المشاريع';
    const main = $('.main', app);
    main.scrollTop = keepScroll;
    enableDragScroll(main);
    if (!window.__rowReorder) { window.__rowReorder = true; enableRowReorder(); }
    afterRender();
  }
  function screenKey() { return S.screen + '/' + (S.pid || '') + '/' + S.tab; }

  function afterRender() {
    if (S.screen === 'project' && S.tab === 'reports') { updatePreview(); bindRepSearch(); }
  }

  // ترتيب المصروفات بالسحب (داخل نفس التصنيف: تنفيذ / مشتريات)
  function moveExpense(p, id, targetId, after) {
    const e = p.expenses.find((x) => x.id === id); const t = p.expenses.find((x) => x.id === targetId);
    if (!e || !t || id === targetId) return false;
    const kind = e.kind === 'pur' ? 'pur' : 'exec';
    if ((t.kind === 'pur' ? 'pur' : 'exec') !== kind) return false;
    const grp = p.expenses.filter((x) => (x.kind === 'pur' ? 'pur' : 'exec') === kind).sort((a, b) => (a.seq || 0) - (b.seq || 0));
    const seqs = grp.map((x) => x.seq || 0);
    const order = grp.filter((x) => x.id !== id);
    let i = order.findIndex((x) => x.id === targetId); if (after) i++;
    order.splice(i, 0, e);
    if (order.every((x, k) => x === grp[k])) return false;
    order.forEach((x, k) => { x.seq = seqs[k]; });
    return true;
  }
  function enableRowReorder() {
    let drag = null;
    const clear = () => document.querySelectorAll('#expTable tr.er.drop-b,#expTable tr.er.drop-a').forEach((r) => r.classList.remove('drop-b', 'drop-a'));
    document.addEventListener('pointerdown', (ev) => {
      const g = ev.target.closest && ev.target.closest('#expTable .grip');
      if (!g || (ev.pointerType === 'mouse' && ev.button !== 0)) return;
      const row = g.closest('tr.er'); if (!row) return;
      ev.preventDefault(); ev.stopPropagation();
      drag = { id: row.dataset.eid, kind: row.dataset.kind, row, target: null, after: false, y: ev.clientY, pid: ev.pointerId, g };
      try { g.setPointerCapture(ev.pointerId); } catch (x) { /* ignore */ }
      row.classList.add('dragging'); document.body.classList.add('row-dragging');
      drag.timer = setInterval(() => {
        if (!drag) return; const m = $('.main'); if (!m) return; const r = m.getBoundingClientRect(); const edge = 70;
        if (drag.y < r.top + edge) m.scrollTop -= 14; else if (drag.y > r.bottom - edge) m.scrollTop += 14;
        pick();
      }, 30);
    }, true);
    const pick = () => {
      if (!drag) return; clear(); drag.target = null;
      const rows = [...document.querySelectorAll('#expTable tr.er[data-kind="' + drag.kind + '"]')];
      for (const r of rows) {
        const b = r.getBoundingClientRect();
        if (drag.y >= b.top && drag.y <= b.bottom) {
          if (r === drag.row) return;
          drag.target = r.dataset.eid; drag.after = drag.y > b.top + b.height / 2; r.classList.add(drag.after ? 'drop-a' : 'drop-b'); return;
        }
      }
      if (rows.length) { const f = rows[0].getBoundingClientRect(), l = rows[rows.length - 1].getBoundingClientRect();
        if (drag.y < f.top && rows[0] !== drag.row) { drag.target = rows[0].dataset.eid; drag.after = false; rows[0].classList.add('drop-b'); }
        else if (drag.y > l.bottom && rows[rows.length - 1] !== drag.row) { drag.target = rows[rows.length - 1].dataset.eid; drag.after = true; rows[rows.length - 1].classList.add('drop-a'); } }
    };
    document.addEventListener('pointermove', (ev) => { if (!drag) return; ev.preventDefault(); drag.y = ev.clientY; pick(); }, { passive: false });
    const end = async (ok) => {
      if (!drag) return; const d = drag; drag = null; clearInterval(d.timer); clear();
      d.row.classList.remove('dragging'); document.body.classList.remove('row-dragging');
      try { d.g.releasePointerCapture(d.pid); } catch (x) { /* ignore */ }
      const p = proj();
      if (ok && p && d.target && moveExpense(p, d.id, d.target, d.after)) { await save(); render(); toast('تم تغيير ترتيب المصروف'); }
    };
    document.addEventListener('pointerup', () => end(true));
    document.addEventListener('pointercancel', () => end(false));
  }

  // سحب الصفحة بالماوس
  function enableDragScroll(el) {
    let down = false, sy = 0, st = 0, moved = false, pid = null;
    const skip = (t) => t.closest && t.closest('input,textarea,select,button,a,label,iframe,.ac-list,[data-nodrag]');
    el.addEventListener('pointerdown', (e) => {
      if (e.button !== 0 || e.pointerType === 'touch' || skip(e.target)) return;
      down = true; moved = false; sy = e.clientY; st = el.scrollTop; pid = e.pointerId;
    });
    el.addEventListener('pointermove', (e) => {
      if (!down) return;
      const dy = e.clientY - sy;
      if (!moved && Math.abs(dy) > 5) { moved = true; el.classList.add('grabbing'); try { el.setPointerCapture(pid); } catch (x) { /* ignore */ } }
      if (moved) { el.scrollTop = st - dy; e.preventDefault(); }
    });
    const up = () => { if (!down) return; down = false; el.classList.remove('grabbing'); try { el.releasePointerCapture(pid); } catch (x) { /* ignore */ } };
    el.addEventListener('pointerup', up);
    el.addEventListener('pointercancel', up);
    el.addEventListener('click', (e) => { if (moved) { e.stopPropagation(); e.preventDefault(); moved = false; } }, true);
  }

  // ---------- الدخول ----------
  function loginHTML() {
    const setpw = S.screen === 'setpw';
    return `<div class="login"><form class="card" id="loginForm" autocomplete="off">
      <img src="assets/logo-app.png" alt="TRE CHIC INTERIORS">
      <div style="display:flex;flex-direction:column;gap:6px"><h1>${setpw ? 'إنشاء كلمة مرور' : 'أهلاً بك'}</h1>
      <p>${setpw ? 'اختر كلمة مرور لفتح البرنامج. احفظها جيداً، فلا يمكن فتح البرنامج بدونها.' : 'أدخل كلمة المرور لفتح البرنامج'}</p></div>
      <div class="field"><label class="lbl" for="pw">كلمة المرور</label><input id="pw" class="inp" type="password" autofocus></div>
      ${setpw ? '<div class="field"><label class="lbl" for="pw2">تأكيد كلمة المرور</label><input id="pw2" class="inp" type="password"></div>' : ''}
      <span class="err-msg" id="lerr"></span>
      <button class="btn gold" type="submit" style="height:46px">${setpw ? 'حفظ والدخول' : 'دخول'}</button>
      ${setpw ? '' : '<p style="font-size:12px;color:var(--dim)">يمكن تغيير كلمة المرور من الإعدادات</p>'}
    </form></div>`;
  }
  function bindLogin() {
    const f = $('#loginForm');
    setTimeout(() => { const p = $('#pw'); if (p) p.focus(); }, 50);
    f.onsubmit = async (e) => {
      e.preventDefault();
      const pw = $('#pw').value;
      const err = $('#lerr');
      if (S.screen === 'setpw') {
        const pw2 = $('#pw2').value;
        if (pw.length < 4) { err.textContent = 'يجب ألا تقل كلمة المرور عن 4 حروف أو أرقام'; return; }
        if (pw !== pw2) { err.textContent = 'كلمتا المرور غير متطابقتين'; return; }
        const h = await api.hash(pw);
        S.data.settings.passwordSalt = h.salt; S.data.settings.passwordHash = h.hash;
        await save();
        S.screen = 'projects'; render();
        toast('تم حفظ كلمة المرور');
      } else {
        const ok = await api.verify(pw, S.data.settings.passwordSalt, S.data.settings.passwordHash);
        if (!ok) { err.textContent = 'كلمة المرور غير صحيحة'; f.classList.remove('shake'); void f.offsetWidth; f.classList.add('shake'); $('#pw').select(); return; }
        S.screen = S.pid && proj() ? 'project' : 'projects'; render();
      }
    };
  }

  // ---------- الشريط الجانبي ----------
  function sidebarHTML() {
    const p = S.screen === 'project' ? proj() : null;
    const nav = (key, icon, label) => `<button class="nav ${S.screen === 'project' && S.tab === key ? 'on' : ''}" data-act="tab" data-tab="${key}">${ic(icon)}<span>${label}</span></button>`;
    const lb = S.data.settings.lastBackup ? new Date(S.data.settings.lastBackup) : null;
    const lbs = lb ? `${T.fmtDate(lb.toISOString().slice(0, 10))} ${String(lb.getHours()).padStart(2, '0')}:${String(lb.getMinutes()).padStart(2, '0')}` : 'لم تُنشأ بعد';
    return `<aside class="side">
      <img class="logo" src="assets/logo-app.png" alt="TRE CHIC INTERIORS">
      <button class="nav ${S.screen === 'projects' ? 'on' : ''}" data-act="projects">${ic('folder')}<span>المشاريع</span></button>
      ${p ? `<div class="cap">المشروع الحالي</div><div class="pname">${esc(p.name)}</div>
        ${nav('expenses', 'receipt', 'المصروفات')}${nav('payments', 'wallet', 'الدفعات')}${nav('categories', 'tags', 'البنود والفنيون')}${nav('reports', 'report', 'التقارير')}${nav('settings', 'gear', 'الإعدادات')}` : ''}
      <div class="sp"></div>
      <div class="bk">${ic('cloud', 16)}<span>آخر نسخة احتياطية: <span class="num">${esc(lbs)}</span></span></div>
      ${!p ? `<button class="nav ${S.screen === 'global' ? 'on' : ''}" data-act="globalSettings">${ic('gear')}<span>إعدادات البرنامج</span></button>` : ''}
      <button class="nav" data-act="lock">${ic('lock')}<span>قفل البرنامج</span></button>
    </aside>`;
  }

  function pageHead(icon, title, sub, acts) {
    acts = acts || '';
    if ((S.screen === 'project' || S.screen === 'projects') && !acts.includes('data-act="undo"')) acts += undoBtn() + saveBtn();
    return `<div class="ph"><div><div class="ti"><span class="ico">${ic(icon, 22)}</span><h1>${esc(title)}</h1></div><div class="sub">${sub || ''}</div></div><div class="acts">${acts || ''}</div></div>`;
  }
  function projSub(p) {
    return `<span>المسئول عن العهدة: ${esc(p.custodian || '—')}</span><span class="chip gray">إشراف التنفيذ ${esc(T.fmtPct(p.supE))}</span><span class="chip gray">إشراف المشتريات ${esc(T.fmtPct(p.supP))}</span>${p.status === 'closed' ? '<span class="chip gray">منتهي</span>' : '<span class="chip green">مفتوح</span>'}`;
  }
  const kpiEdit = (k, l, v, n) => kpi(l, v, n).replace('<div class="card kpi">', `<div class="card kpi kpi-ed" data-act="editSup" data-k="${k}" title="تعديل النسبة أو مبلغ الإشراف"><span class="kpi-pen">${ic('edit', 14)}</span>`);
  const kpi = (l, v, n, gold) => `<div class="card kpi"><div class="l">${esc(l)}</div><div class="v num ${gold ? 'gold' : ''}" title="${esc(v)}">${esc(v)}</div><div class="n">${esc(n || '')}</div></div>`;
  function balHTML(c) {
    return `<div class="bal ${c.state.kind}"><div><div class="l">${esc(c.state.label)}</div><div class="w">${esc(T.tafqeet(c.balance))}</div></div><div class="v"><span>ج.م</span><span class="num">${esc(T.fmt(c.balance))}</span></div></div>`;
  }

  // ---------- المشاريع ----------
  function projectsHTML() {
    const q = S.projQ.trim();
    const list = S.data.projects.filter((p) => (S.projFilter === 'all' || (S.projFilter === 'open' ? p.status !== 'closed' : p.status === 'closed')) && (!q || p.name.includes(q) || (p.custodian || '').includes(q)));
    let cards = list.map((p) => {
      const c = T.computeProject(p);
      return `<button class="card pcard" data-act="openProject" data-id="${esc(p.id)}">
        <div class="row" style="align-items:flex-start;justify-content:space-between"><div style="display:flex;flex-direction:column;gap:6px;min-width:0"><div class="nm">${esc(p.name)}</div><div class="sm">${esc(p.custodian || '')}</div></div>
        <div class="row" style="gap:6px">${p.sample ? '<span class="chip gold">مثال</span>' : ''}${p.status === 'closed' ? '<span class="chip gray">منتهي</span>' : '<span class="chip green">مفتوح</span>'}</div></div>
        <div class="grid2" style="gap:12px"><div style="display:flex;flex-direction:column;gap:4px"><span class="sm">إجمالي المنصرف</span><span class="num" style="font-size:15px;font-weight:600;text-align:right">${T.fmt(c.total)}</span></div>
        <div style="display:flex;flex-direction:column;gap:4px"><span class="sm">إجمالي الدفعات</span><span class="num" style="font-size:15px;font-weight:600;text-align:right">${T.fmt(c.paymentsTotal)}</span></div></div>
        <div class="bl"><span style="font-size:12px;color:var(--text2)">${esc(c.state.label)}</span><span class="num" style="font-size:18px;font-weight:700;color:${c.state.kind === 'debt' ? 'var(--orange)' : c.state.kind === 'zero' ? 'var(--text)' : 'var(--green)'}">${T.fmt(c.balance)}</span></div>
        <div class="sm">${(p.expenses || []).length} مصروف · ${(p.payments || []).length} دفعة · إشراف التنفيذ ${esc(T.fmtPct(p.supE))}</div>
      </button>`;
    }).join('');
    cards += `<button class="card pcard pnew" data-act="newProject"><span class="pl">${ic('plus', 22)}</span><span style="font-size:15px;font-weight:600;color:var(--text)">مشروع جديد</span><span style="font-size:12px">يبدأ فارغاً: الاسم والمسئول ونسب الإشراف</span></button>`;
    return pageHead('folder', 'المشاريع', '<span>كل مشروع عهدة مستقلة بتسويتها الخاصة</span>', `<button class="btn gold" data-act="newProject">${ic('plus')}<span>مشروع جديد</span></button><button class="btn projfile sm" data-act="projImport">${ic('upload')}<span>استيراد مشروع</span></button>`) +
      `<div class="filters"><div class="search"><input class="inp" id="projQ" placeholder="ابحث باسم المشروع أو المسئول" value="${esc(S.projQ)}">${ic('search')}</div>
      <div class="seg">${[['all', 'الكل'], ['open', 'مفتوحة'], ['closed', 'منتهية']].map(([k, l]) => `<button class="${S.projFilter === k ? 'on' : ''}" data-act="projFilter" data-v="${k}">${l}</button>`).join('')}</div></div>
      <div class="pgrid">${cards}</div>`;
  }

  function projectForm(p) {
    const isNew = !p;
    p = p || { name: '', custodian: '', supE: 20, supP: 10, prevBalance: 0, prevBalanceNote: '', prevBalanceDate: '', status: 'open' };
    return `<div class="grid2">
      <div class="field"><label class="lbl" for="f-name">اسم المشروع</label><input id="f-name" class="inp" value="${esc(p.name)}" ${isNew ? 'autofocus' : ''}><span class="hint" id="f-name-h">يظهر في العناوين والتقارير هكذا: تسوية عهدة مصروفات ${esc(p.name || '...')}</span></div>
      <div class="field"><label class="lbl" for="f-cust">المسئول عن العهدة</label><input id="f-cust" class="inp" value="${esc(p.custodian)}"></div>
      <div class="field"><label class="lbl" for="f-supE">نسبة الإشراف على التنفيذ %</label><input id="f-supE" class="inp money" value="${esc(String(p.supE))}"></div>
      <div class="field"><label class="lbl" for="f-supP">نسبة الإشراف على المشتريات %</label><input id="f-supP" class="inp money" value="${esc(String(p.supP))}"></div>
      <div class="field"><label class="lbl" for="f-manE">مبلغ الإشراف على التنفيذ (يدوي)</label><input id="f-manE" class="inp money" value="${T.fmt(p.supEManual || 0)}"><span class="hint">اتركه 0.00 ليُحسب تلقائياً بالنسبة</span></div>
      <div class="field"><label class="lbl" for="f-manP">مبلغ الإشراف على المشتريات (يدوي)</label><input id="f-manP" class="inp money" value="${T.fmt(p.supPManual || 0)}"><span class="hint">اتركه 0.00 ليُحسب تلقائياً بالنسبة</span></div>
      <div class="field"><label class="lbl" for="f-prev">رصيد سابق مُرحّل (يُضاف للدفعات)</label><input id="f-prev" class="inp money" value="${p.prevBalance ? T.fmt(p.prevBalance) : '0.00'}"></div>
      <div class="field"><label class="lbl" for="f-prevd">تاريخ الرصيد السابق</label><input id="f-prevd" class="inp" type="date" value="${esc(p.prevBalanceDate || '')}"></div>
      <div class="field" style="grid-column:1/-1"><label class="lbl" for="f-prevn">ملاحظة على الرصيد السابق (اختياري)</label><input id="f-prevn" class="inp" value="${esc(p.prevBalanceNote || '')}"></div>
      ${isNew ? '' : `<div class="field"><span class="lbl">حالة المشروع</span><div class="seg input"><button type="button" class="${p.status !== 'closed' ? 'on green' : ''}" data-st="open">مفتوح</button><button type="button" class="${p.status === 'closed' ? 'on' : ''}" data-st="closed">منتهي</button></div></div>`}
    </div><span class="err-msg" id="f-err"></span>`;
  }
  function readProjectForm(root, p) {
    const name = $('#f-name', root).value.trim();
    const custodian = $('#f-cust', root).value.trim();
    const supE = Number(T.normalizeDigits($('#f-supE', root).value.trim() || '0'));
    const supP = Number(T.normalizeDigits($('#f-supP', root).value.trim() || '0'));
    const prev = T.parseMoney($('#f-prev', root).value || '0');
    const err = (m, id) => { $('#f-err', root).textContent = m; if (id) $(id, root).classList.add('err'); return null; };
    $$('.inp.err', root).forEach((x) => x.classList.remove('err'));
    if (!name) return err('أدخل اسم المشروع', '#f-name');
    if (!isFinite(supE) || supE < 0 || supE > 100) return err('يجب أن تكون نسبة الإشراف على التنفيذ رقماً من 0 إلى 100', '#f-supE');
    if (!isFinite(supP) || supP < 0 || supP > 100) return err('يجب أن تكون نسبة الإشراف على المشتريات رقماً من 0 إلى 100', '#f-supP');
    if (prev === null || prev < 0) return err('أدخل رقماً صحيحاً للرصيد السابق', '#f-prev');
    const man = (id, label) => { const v = $(id, root).value.trim(); if (!v) return { v: null }; const x = T.parseMoney(v); return x === null || x < 0 ? { e: 'أدخل مبلغاً صحيحاً في ' + label } : { v: x > 0 ? x : null }; };
    const mE = man('#f-manE', 'مبلغ الإشراف على التنفيذ'); if (mE.e) return err(mE.e, '#f-manE');
    const mP = man('#f-manP', 'مبلغ الإشراف على المشتريات'); if (mP.e) return err(mP.e, '#f-manP');
    const out = { name, custodian, supE, supP, supEManual: mE.v, supPManual: mP.v, prevBalance: prev, prevBalanceDate: $('#f-prevd', root).value || '', prevBalanceNote: $('#f-prevn', root).value.trim() };
    const st = $('[data-st].on', root);
    if (st) out.status = st.dataset.st; else if (p) out.status = p.status;
    return out;
  }
  function bindProjectForm(root) {
    $$('[data-st]', root).forEach((b) => b.onclick = () => { $$('[data-st]', root).forEach((x) => x.classList.remove('on', 'green')); b.classList.add('on'); if (b.dataset.st === 'open') b.classList.add('green'); });
    const nm = $('#f-name', root);
    nm.addEventListener('input', () => { $('#f-name-h', root).textContent = 'يظهر في العناوين والتقارير هكذا: تسوية عهدة مصروفات ' + (nm.value.trim() || '...'); });
    for (const id of ['#f-prev', '#f-manE', '#f-manP']) { const el = $(id, root); el.addEventListener('blur', () => { const v = el.value.trim() ? T.parseMoney(el.value) : 0; if (v !== null) el.value = T.fmt(v); }); }
  }

  function newProject() {
    let dirty = false;
    const ov = openModal(`<div class="mh"><h3>مشروع جديد</h3><button class="ib" data-k="x" aria-label="إغلاق">${ic('x')}</button></div><form class="mb">${projectForm(null)}</form>
      <div class="mf"><button class="btn gold" data-k="ok">إنشاء المشروع</button><button class="btn ghost" data-k="no">إلغاء</button></div>`, { wide: true, isDirty: () => dirty });
    bindProjectForm(ov);
    ov.addEventListener('input', () => { dirty = true; });
    const ok = async () => {
      const v = readProjectForm(ov, null);
      if (!v) return;
      const p = Object.assign({ id: uid('p'), status: 'open', createdAt: new Date().toISOString(), categories: S.data.settings.defaultCategories.slice(), types: S.data.settings.defaultTypes.slice(), expenses: [], payments: [], nextSeq: 1 }, v);
      S.data.projects.unshift(p);
      await save();
      closeModal(ov, true);
      S.pid = p.id; S.screen = 'project'; S.tab = 'expenses'; resetFilters(); render();
      toast('تم إنشاء المشروع');
    };
    $('form', ov).onsubmit = (e) => { e.preventDefault(); ok(); };
    $('[data-k=ok]', ov).onclick = ok;
    $('[data-k=no]', ov).onclick = () => tryCloseTop();
    $('[data-k=x]', ov).onclick = () => tryCloseTop();
  }
  function resetFilters() { S.f = { q: '', cat: '', type: '', sup: '', kind: '' }; S.catSel = null; S.catQ = ''; S.rep.party = ''; }

  // ---------- المصروفات ----------
  function filteredExpenses(p) {
    const f = S.f, q = f.q.trim();
    return (p.expenses || []).filter((e) =>
      (!q || (e.desc || '').includes(q) || (e.category || '').includes(q) || (e.supplier || '').includes(q) || (e.type || '').includes(q)) &&
      (!f.cat || e.category === f.cat) && (!f.type || e.type === f.type) && (!f.sup || (e.supplier || '') === f.sup) && (!f.kind || (f.kind === 'pur' ? e.kind === 'pur' : e.kind !== 'pur')));
  }
  function suppliersOf(p) { return Array.from(new Set((p.expenses || []).map((e) => e.supplier).filter(Boolean))).sort((a, b) => a.localeCompare(b, 'ar')); }
  function typesOf(p) { const t = (p.types || []).slice(); for (const e of p.expenses || []) if (e.type && !t.includes(e.type)) t.push(e.type); return t; }
  function catsOf(p) { const t = (p.categories || []).slice(); for (const e of p.expenses || []) if (e.category && !t.includes(e.category)) t.push(e.category); return t; }

  function expensesHTML(p) {
    const c = T.computeProject(p);
    const acts = `<button class="btn gold" data-act="newExpense">${ic('plus')}<span>مصروف جديد</span></button><button class="btn blue" data-act="goPayments">${ic('wallet')}<span>دفعة جديدة</span></button>${undoBtn()}${saveBtn()}<button class="btn" data-act="goReports">${ic('download')}<span>تصدير</span></button>`;
    const opt = (list, cur, all) => `<option value="">${all}</option>` + list.map((x) => `<option value="${esc(x)}" ${x === cur ? 'selected' : ''}>${esc(x)}</option>`).join('');
    return pageHead('receipt', 'تسوية عهدة مصروفات ' + p.name, projSub(p), acts) +
      `<div class="kpis">
        ${kpi('إجمالي التنفيذ', T.fmt(c.execBase), 'عدد المصروفات: ' + c.execBaseCount)}
        ${kpiEdit('E', 'إشراف التنفيذ ' + T.fmtPct(p.supE), T.fmt(c.supE), c.manE ? (c.ovE ? 'يدوي + نسبة على ' + T.fmt(c.ovE) : 'مبلغ يدوي') : 'على ' + T.fmt(c.execBase))}
        ${kpi('إجمالي المشتريات', T.fmt(c.purBase), 'عدد المصروفات: ' + c.purBaseCount)}
        ${kpiEdit('P', 'إشراف المشتريات ' + T.fmtPct(p.supP), T.fmt(c.supP), c.manP ? (c.ovP ? 'يدوي + نسبة على ' + T.fmt(c.ovP) : 'مبلغ يدوي') : 'على ' + T.fmt(c.purBase))}
        ${kpi('مصروفات بدون نسبة', T.fmt(c.exempt), 'عدد المصروفات: ' + c.exemptCount)}
        ${kpi('إجمالي المنصرف', T.fmt(c.total), '')}
        ${kpi('إجمالي الدفعات', T.fmt(c.paymentsTotal), c.prev ? 'شامل رصيد سابق ' + T.fmt(c.prev) : '')}
      </div>
      ${balHTML(c)}
      <div class="filters">
        <div class="search"><input class="inp" id="expQ" placeholder="ابحث في البيان أو البند أو المورد" value="${esc(S.f.q)}">${ic('search')}</div>
        <select class="inp" data-filter="cat">${opt(catsOf(p), S.f.cat, 'البند: الكل')}</select>
        <select class="inp" data-filter="type">${opt(typesOf(p), S.f.type, 'النوع: الكل')}</select>
        <select class="inp" data-filter="sup">${opt(suppliersOf(p), S.f.sup, 'الفني / المورد: الكل')}</select>
        <div class="seg">${[['', 'الكل'], ['exec', 'تنفيذ'], ['pur', 'مشتريات']].map(([k, l]) => `<button class="${S.f.kind === k ? 'on' : ''}" data-act="kindFilter" data-v="${k}">${l}</button>`).join('')}</div>
        <div class="sp"></div><span id="expCount" style="font-size:12px;color:var(--dim)"></span>
      </div>
      <div class="card" style="overflow-x:auto" id="expTable">${expenseTableHTML(p)}</div>`;
  }

  // رقم العرض: التنفيذ من 1، ثم المشتريات تكمل بعد آخر رقم في التنفيذ
  function expNumbers(p) {
    const all = (p.expenses || []).slice().sort((a, b) => (a.seq || 0) - (b.seq || 0));
    const m = new Map(); let n = 1;
    all.filter((e) => e.kind !== 'pur').forEach((e) => m.set(e.id, n++));
    all.filter((e) => e.kind === 'pur').forEach((e) => m.set(e.id, n++));
    return m;
  }

  function expenseTableHTML(p) {
    const nos = expNumbers(p);
    const list = filteredExpenses(p).slice().sort((a, b) => (a.seq || 0) - (b.seq || 0));
    const exec = list.filter((e) => e.kind !== 'pur');
    const pur = list.filter((e) => e.kind === 'pur');
    setTimeout(() => { const el = $('#expCount'); if (el) el.textContent = list.length + ' من ' + (p.expenses || []).length + ' مصروف'; }, 0);
    if (!(p.expenses || []).length) return `<div class="empty">لا توجد مصروفات بعد. اضغط «مصروف جديد» لإضافة أول مصروف.</div>`;
    if (!list.length) return `<div class="empty">لا توجد نتائج مطابقة للبحث أو الفلاتر.</div>`;
    const sum = (a) => a.reduce((s, e) => s + (e.amount || 0), 0);
    const grp = (t, a, col) => `<tr class="grp"><td colspan="12"><div class="row" style="justify-content:space-between"><span class="gl" style="color:${col}">${t} <span class="gc">· ${a.length} مصروف</span></span><span class="num gl" style="color:${col}">${T.fmt(sum(a))}</span></div></td></tr>`;
    const grip = '<svg width="14" height="18" viewBox="0 0 14 18" aria-hidden="true"><g fill="currentColor"><circle cx="4" cy="3" r="1.6"/><circle cx="10" cy="3" r="1.6"/><circle cx="4" cy="9" r="1.6"/><circle cx="10" cy="9" r="1.6"/><circle cx="4" cy="15" r="1.6"/><circle cx="10" cy="15" r="1.6"/></g></svg>';
    const row = (e) => `<tr class="er" data-eid="${e.id}" data-kind="${e.kind === 'pur' ? 'pur' : 'exec'}">
      <td class="c e-grip" data-nodrag><span class="grip" data-id="${e.id}" title="اسحب لتغيير الترتيب">${grip}</span></td>
      <td class="num c e-seq" style="color:var(--dim)">${nos.get(e.id) || ''}</td>
      <td class="num e-date${e.date ? '' : ' nil'}" style="color:var(--dim);white-space:nowrap">${e.date ? T.fmtDate(e.date) : '—'}</td>
      <td class="desc">${esc(e.desc)}</td>
      <td class="e-cat${e.category ? '' : ' nil'}">${esc(e.category || '—')}</td><td class="e-type${e.type ? '' : ' nil'}">${esc(e.type || '—')}</td><td class="e-sup${e.supplier ? '' : ' nil'}" style="color:var(--text2)">${esc(e.supplier || '—')}</td>
      <td class="e-kind"><span class="chip ${e.kind === 'pur' ? 'pur' : 'exec'}">${e.kind === 'pur' ? 'مشتريات' : 'تنفيذ'}</span></td>
      <td class="c e-app">${e.applies === false ? `<button class="ib apx" data-act="toggleApplies" data-id="${e.id}" title="معفي من النسبة — اضغط للتغيير">${ic('x', 16)}</button>` : `<button class="ib on apv" data-act="toggleApplies" data-id="${e.id}" title="تُحسب عليه النسبة — اضغط للتغيير">${ic('check', 16)}</button>`}</td>
      <td class="m e-amt">${T.fmt(e.amount)}</td>
      <td class="c e-inv">${invs(e).length ? `<button class="ib on invc" data-act="viewInvoice" data-id="${e.id}" title="عرض الفواتير">${ic('image', 16)}${invs(e).length > 1 ? `<span class="num">${invs(e).length}</span>` : ''}</button>` : `<button class="ib dim" data-act="attachInvoice" data-id="${e.id}" title="إرفاق فاتورة">${ic('clip', 16)}</button>`}</td>
      <td class="acts-cell"><button class="ib" data-act="editExpense" data-id="${e.id}" title="تعديل">${ic('edit', 16)}</button><button class="ib" data-act="deleteExpense" data-id="${e.id}" title="حذف">${ic('trash', 16)}</button></td></tr>`;
    let h = `<table class="t"><thead><tr><th class="e-grip"></th><th class="c">م</th><th>التاريخ</th><th>البيان</th><th>البند</th><th>النوع</th><th>الفني / المورد</th><th>التصنيف</th><th class="c"><span class="row" style="gap:4px;justify-content:center" title="تظهر لك فقط ولا تُطبع في المستخلص">تُحسب عليه النسبة ${ic('eyeoff', 14)}</span></th><th class="m">المبلغ</th><th class="c">فاتورة</th><th></th></tr></thead><tbody>`;
    if (exec.length) h += grp('أعمال التنفيذ', exec, 'var(--blue)') + exec.map(row).join('');
    if (pur.length) h += grp('أعمال المشتريات', pur, '#F2B98A') + pur.map(row).join('');
    return h + '</tbody></table>';
  }

  // نموذج المصروف
  function expenseModal(p, e) {
    const isNew = !e;
    const f = e ? JSON.parse(JSON.stringify(e)) : { date: T.todayISO(), desc: '', amount: null, category: '', type: '', supplier: '', kind: 'exec', applies: true, invoices: [] };
    f.invoices = invs(f).slice(); delete f.invoice;
    const origInv = isNew ? [] : invs(e).slice();
    let dirty = false;
    const html = `<div class="mh"><h3>${isNew ? 'مصروف جديد' : 'تعديل مصروف'}</h3><button class="ib" data-k="x" aria-label="إغلاق">${ic('x')}</button></div>
      <form class="mb" autocomplete="off">
        <div class="grid2">
          <div class="field"><label class="lbl" for="e-date">التاريخ</label><input id="e-date" class="inp" type="date" value="${esc(f.date || '')}"></div>
          <div class="field"><label class="lbl" for="e-amt">المبلغ (جنيه وقروش)</label><input id="e-amt" class="inp money" value="${f.amount != null ? T.fmt(f.amount) : ''}" placeholder="0.00" ${isNew ? '' : ''}></div>
        </div>
        <div class="field"><label class="lbl" for="e-desc">البيان</label><input id="e-desc" class="inp" value="${esc(f.desc)}" autofocus></div>
        <div class="grid2" style="align-items:start">
          <div class="field ac"><label class="lbl" for="e-cat">البند</label><input id="e-cat" class="inp" value="${esc(f.category)}" placeholder="أدخل بنداً أو اختره من القائمة"></div>
          <div class="field ac"><label class="lbl" for="e-sup">الفني / المورد (اختياري)</label><input id="e-sup" class="inp" value="${esc(f.supplier)}"></div>
        </div>
        <div class="field"><span class="lbl">نوع المصروف</span><div class="tchips" id="e-types"></div></div>
        <div class="grid2">
          <div class="field"><span class="lbl">التصنيف</span><div class="seg input" id="e-kind"><button type="button" data-k2="exec">تنفيذ</button><button type="button" data-k2="pur">مشتريات</button></div></div>
          <div class="field"><span class="lbl">النسبة</span><label class="chk"><input type="checkbox" id="e-app" ${f.applies !== false ? 'checked' : ''}><span>تُحسب عليه النسبة</span><span class="num" id="e-sup-v" style="margin-right:auto;color:var(--gold)"></span></label>
            <span class="hint row" style="gap:5px">${ic('eyeoff', 13)} تظهر لك فقط ولا تُطبع في المستخلص</span></div>
        </div>
        <div class="drop" id="e-drop"></div>
        <span class="err-msg" id="e-err"></span>
      </form>
      <div class="mf"><button class="btn gold" data-k="ok">حفظ</button>${isNew ? '<button class="btn" data-k="ok2">حفظ وإضافة مصروف آخر</button>' : ''}<button class="btn ghost" data-k="no">إلغاء</button></div>`;
    const ov = openModal(html, {
      wide: true, isDirty: () => dirty,
      onClose: () => { for (const n of f.invoices) if (!origInv.includes(n)) api.invoiceDelete(n); }
    });
    ov.addEventListener('input', () => { dirty = true; });

    const amt = $('#e-amt', ov);
    const supV = () => {
      const a = T.parseMoney(amt.value);
      const pct = f.kind === 'pur' ? p.supP : p.supE;
      const box = $('#e-sup-v', ov);
      if (!$('#e-app', ov).checked) { box.textContent = 'معفي'; return; }
      if (f.kind === 'pur' ? p.supPManual != null : p.supEManual != null) { box.textContent = 'مبلغ الإشراف يدوي'; return; }
      box.textContent = T.fmtPct(pct) + ' = ' + (a && a > 0 ? T.fmt(T.supervision(a, pct)) : '0.00');
    };
    amt.addEventListener('input', supV);
    amt.addEventListener('blur', () => { const v = T.parseMoney(amt.value); if (v !== null) amt.value = T.fmt(v); });
    $('#e-app', ov).addEventListener('change', () => { f.applies = $('#e-app', ov).checked; dirty = true; supV(); });

    const kindBtns = $$('[data-k2]', ov);
    const paintKind = () => kindBtns.forEach((b) => { b.className = b.dataset.k2 === f.kind ? 'on ' + f.kind : ''; });
    kindBtns.forEach((b) => b.onclick = () => { f.kind = b.dataset.k2; dirty = true; paintKind(); supV(); });
    paintKind();

    const typesBox = $('#e-types', ov);
    const paintTypes = () => {
      typesBox.innerHTML = typesOf(p).map((t) => `<button type="button" class="tchip ${t === f.type ? 'on' : ''}" data-t="${esc(t)}">${esc(t)}</button>`).join('') + `<button type="button" class="tchip add" data-tadd="1">+ نوع جديد</button>`;
      $$('[data-t]', typesBox).forEach((b) => b.onclick = () => { f.type = f.type === b.dataset.t ? '' : b.dataset.t; dirty = true; paintTypes(); });
      $('[data-tadd]', typesBox).onclick = async () => {
        const v = await promptBox('نوع مصروف جديد', 'اسم النوع', '', 'إضافة');
        if (!v) return;
        if (!p.types) p.types = [];
        if (!p.types.includes(v)) { p.types.push(v); await save(); }
        f.type = v; dirty = true; paintTypes();
      };
    };
    paintTypes();

    autocomplete($('#e-cat', ov), () => catsOf(p), 'بند');
    autocomplete($('#e-sup', ov), () => suppliersOf(p), 'فني / مورد');

    // الفاتورة
    const drop = $('#e-drop', ov);
    const paintDrop = () => {
      const thumbs = f.invoices.map((n, k) => `<div class="ithumb"><img src="${esc(S.info.invoiceBase + encodeURIComponent(n))}" alt="فاتورة ${k + 1}"><button type="button" class="ix" data-del="${k}" title="حذف هذه الفاتورة" aria-label="حذف">${ic('x', 13)}</button></div>`).join('');
      drop.innerHTML = f.invoices.length
        ? `<div class="igrid">${thumbs}<button type="button" class="iadd" data-inv="pick">${ic('plus', 18)}<span>إضافة فاتورة</span></button></div><span class="hint">عدد الفواتير: ${f.invoices.length} — يمكنك سحب أكثر من صورة وإفلاتها هنا</span>`
        : `<span class="di">${ic('image')}</span><span>صور الفواتير أو الإيصالات (اختياري): اسحبها هنا (صورة أو أكثر) أو <button type="button" class="linkbtn" data-inv="pick">اختر الصور</button></span>`;
      $$('[data-inv=pick]', drop).forEach((b) => b.onclick = async () => {
        try { const ns = await api.invoicePick(); if (ns && ns.length) addInv(ns); } catch (err) { toast(String(err.message || err), true); }
      });
      $$('[data-del]', drop).forEach((b) => b.onclick = () => {
        const n = f.invoices.splice(+b.dataset.del, 1)[0];
        if (n && !origInv.includes(n)) api.invoiceDelete(n);
        dirty = true; paintDrop();
      });
    };
    const addInv = (ns) => { f.invoices.push(...ns); dirty = true; paintDrop(); };
    drop.addEventListener('dragover', (ev) => { ev.preventDefault(); drop.classList.add('over'); });
    drop.addEventListener('dragleave', () => drop.classList.remove('over'));
    drop.addEventListener('drop', async (ev) => {
      ev.preventDefault(); drop.classList.remove('over');
      const files = [...((ev.dataTransfer && ev.dataTransfer.files) || [])];
      const ns = []; let bad = 0;
      for (const file of files) { try { const n = await api.invoiceFromFile(file); if (n) ns.push(n); } catch (err) { bad++; } }
      if (ns.length) addInv(ns);
      if (bad) toast(bad === 1 ? 'تم تجاهل ملف ليس صورة' : 'تم تجاهل ' + bad + ' ملفات ليست صوراً', true);
    });
    paintDrop();
    supV();

    const doSave = async (again) => {
      const err = (m, id) => { $('#e-err', ov).textContent = m; if (id) { $(id, ov).classList.add('err'); $(id, ov).focus(); } };
      $$('.inp.err', ov).forEach((x) => x.classList.remove('err'));
      const a = T.parseMoney(amt.value);
      const desc = $('#e-desc', ov).value.trim();
      const cat = $('#e-cat', ov).value.trim();
      const sup = $('#e-sup', ov).value.trim();
      if (!desc) return err('أدخل البيان', '#e-desc');
      if (a === null || a <= 0) return err('أدخل مبلغاً صحيحاً أكبر من صفر', '#e-amt');
      if (!cat) return err('أدخل البند أو اختره من القائمة', '#e-cat');
      const rec = { date: $('#e-date', ov).value || '', desc, amount: a, category: cat, type: f.type || '', supplier: sup, kind: f.kind, applies: $('#e-app', ov).checked, invoices: f.invoices.slice() };
      if (!p.categories) p.categories = [];
      if (!p.categories.includes(cat)) p.categories.push(cat);
      if (isNew) {
        p.nextSeq = Math.max(p.nextSeq || 1, ...(p.expenses || []).map((x) => (x.seq || 0) + 1), 1);
        p.expenses.push(Object.assign({ id: uid('e'), seq: p.nextSeq++ }, rec));
      } else {
        const tgt = p.expenses.find((x) => x.id === e.id);
        if (!tgt) return err('المصروف غير موجود');
        Object.assign(tgt, rec); delete tgt.invoice;
      }
      await save();
      closeModal(ov, true);
      render();
      toast(isNew ? 'تم حفظ المصروف' : 'تم تعديل المصروف');
      if (again) setTimeout(() => { expenseModal(p, null); const m = modalStack[modalStack.length - 1]; if (m) { $('#e-date', m.el).value = rec.date; } }, 0);
    };
    $('form', ov).onsubmit = (ev) => { ev.preventDefault(); doSave(false); };
    $('[data-k=ok]', ov).onclick = () => doSave(false);
    const ok2 = $('[data-k=ok2]', ov); if (ok2) ok2.onclick = () => doSave(true);
    $('[data-k=no]', ov).onclick = () => tryCloseTop();
    $('[data-k=x]', ov).onclick = () => tryCloseTop();
    return ov;
  }

  // اقتراحات الكتابة
  function autocomplete(input, source, noun, noAdd) {
    let box = null, idx = -1, items = [];
    const close = () => { if (box) { box.remove(); box = null; } idx = -1; };
    const pick = (v) => { input.value = v; input.dispatchEvent(new Event('input', { bubbles: true })); close(); };
    const open = () => {
      const q = input.value.trim();
      const all = source();
      items = all.filter((x) => !q || x.includes(q)).slice(0, 30);
      const exact = all.includes(q);
      close();
      if (!items.length && !q) return;
      box = document.createElement('div');
      box.className = 'ac-list';
      box.innerHTML = items.map((x, i) => `<div class="ac-item" data-i="${i}">${esc(x)}</div>`).join('') + (q && !exact && !noAdd ? `<div class="ac-item add" data-add="1">${ic('plus', 14)} إضافة «${esc(q)}» ك${esc(noun)} جديد</div>` : '');
      input.parentElement.appendChild(box);
      $$('.ac-item', box).forEach((el) => el.addEventListener('mousedown', (ev) => { ev.preventDefault(); if (el.dataset.add) close(); else pick(items[+el.dataset.i]); }));
    };
    input.addEventListener('focus', open);
    input.addEventListener('input', () => { if (document.activeElement === input) open(); });
    input.addEventListener('blur', () => setTimeout(close, 120));
    input.addEventListener('keydown', (ev) => {
      if (!box) return;
      const els = $$('.ac-item:not(.add)', box);
      if (ev.key === 'ArrowDown') { ev.preventDefault(); idx = Math.min(els.length - 1, idx + 1); }
      else if (ev.key === 'ArrowUp') { ev.preventDefault(); idx = Math.max(0, idx - 1); }
      else if (ev.key === 'Enter' && idx >= 0 && els[idx]) { ev.preventDefault(); pick(items[idx]); return; }
      else if (ev.key === 'Escape') { ev.stopPropagation(); close(); return; }
      else return;
      els.forEach((el, i) => el.classList.toggle('on', i === idx));
      if (els[idx]) els[idx].scrollIntoView({ block: 'nearest' });
    });
  }

  async function deleteExpense(p, id) {
    const e = p.expenses.find((x) => x.id === id);
    if (!e) return;
    const ok = await confirmBox('حذف المصروف', `هل تريد حذف المصروف «${e.desc}» بمبلغ ${T.fmt(e.amount)}؟${invs(e).length ? ' ستُحذف معه صور الفواتير المرفقة (' + invs(e).length + ').' : ''}`, 'حذف', true);
    if (!ok) return;
    p.expenses = p.expenses.filter((x) => x.id !== id);
    await save(); render(); toast('تم حذف المصروف «' + (e.desc.length > 40 ? e.desc.slice(0, 40) + '…' : e.desc) + '»');
  }

  function choiceBox(title, msg, buttons) {
    return new Promise((resolve) => {
      let done = false;
      const ov = openModal(`<div class="mh"><h3>${esc(title)}</h3></div><div class="mb"><p>${esc(msg)}</p></div>
        <div class="mf">${buttons.map((b, i) => `<button class="btn ${b.cls || ''}" data-i="${i}">${esc(b.label)}</button>`).join('')}</div>`,
      { onClose: () => { if (!done) { done = true; resolve(null); } } });
      $$('[data-i]', ov).forEach((btn) => btn.onclick = () => { done = true; closeModal(ov, true); resolve(buttons[+btn.dataset.i].value); });
    });
  }
  async function importProject() {
    let pr;
    try { pr = await api.projectImport(); } catch (err) { toast(String(err.message || err).replace(/^Error invoking remote method '[^']+': (Error: )?/, ''), true); return; }
    if (!pr) return;
    migrateInvoices({ projects: [pr] });
    const list = S.data.projects;
    const idx = list.findIndex((x) => x.id === pr.id);
    let mode = 'add';
    if (idx >= 0) {
      mode = await choiceBox('المشروع موجود بالفعل', `المشروع «${list[idx].name}» موجود في البرنامج. هل تريد استبداله بالنسخة الموجودة في الملف، أم إضافة الملف كمشروع جديد بجانبه؟`, [
        { label: 'استبدال المشروع الحالي', value: 'replace', cls: 'gold' },
        { label: 'إضافة كنسخة جديدة', value: 'copy', cls: 'projfile sm' },
        { label: 'إلغاء', value: null, cls: 'ghost' }]);
      if (!mode) return;
    }
    if (mode === 'replace') list[idx] = pr;
    else {
      if (idx >= 0 || mode === 'copy') { pr.id = uid('p'); pr.name = pr.name + ' (نسخة)'; }
      list.unshift(pr);
    }
    await save();
    S.pid = pr.id; S.screen = 'project'; S.tab = 'expenses'; resetFilters(); render();
    toast(mode === 'replace' ? 'تم استبدال المشروع' : 'تم استيراد المشروع');
  }
  async function viewInvoice(p, id, start) {
    const e = p.expenses.find((x) => x.id === id);
    if (!e || !invs(e).length) return;
    let k = Math.min(start || 0, invs(e).length - 1);
    const ov = openModal(`<div class="mh"><h3 id="iv-t"></h3><button class="ib" data-k="x" aria-label="إغلاق">${ic('x')}</button></div>
      <div class="mb viewer"><div class="ivnav"><button class="ib" data-k="prev" title="السابقة">${ic('chevR', 22)}</button><div id="iv-img" class="ivimg"></div><button class="ib" data-k="next" title="التالية">${ic('chevL', 22)}</button></div><div class="ivcount num" id="iv-c"></div></div>
      <div class="mf"><button class="btn gold" data-k="add">${ic('plus', 16)}إضافة فاتورة</button><button class="btn" data-k="saveas">${ic('download', 16)}حفظ نسخة على الكمبيوتر</button><button class="btn" data-k="open">${ic('open', 16)}فتح</button><span class="sp"></span><button class="btn danger" data-k="del">${ic('trash', 16)}حذف هذه الفاتورة</button></div>`, { wide: true });
    const paint = async () => {
      const list = invs(e);
      if (!list.length) { closeModal(ov, true); render(); return; }
      if (k >= list.length) k = list.length - 1;
      const n = list[k];
      $('#iv-t', ov).textContent = 'فاتورة: ' + e.desc;
      const exists = await api.invoiceExists(n);
      $('#iv-img', ov).innerHTML = exists ? `<img src="${esc(S.info.invoiceBase + encodeURIComponent(n))}" alt="الفاتورة">` : '<p>ملف الصورة غير موجود في مجلد البيانات.</p>';
      $('#iv-c', ov).textContent = list.length > 1 ? (k + 1) + ' / ' + list.length : '';
      $('[data-k=prev]', ov).style.visibility = list.length > 1 ? '' : 'hidden';
      $('[data-k=next]', ov).style.visibility = list.length > 1 ? '' : 'hidden';
    };
    $('[data-k=x]', ov).onclick = () => { closeModal(ov); render(); };
    $('[data-k=prev]', ov).onclick = () => { const L = invs(e).length; k = (k - 1 + L) % L; paint(); };
    $('[data-k=next]', ov).onclick = () => { const L = invs(e).length; k = (k + 1) % L; paint(); };
    ov.addEventListener('keydown', (ev) => { if (ev.key === 'ArrowLeft') $('[data-k=next]', ov).click(); else if (ev.key === 'ArrowRight') $('[data-k=prev]', ov).click(); });
    $('[data-k=open]', ov).onclick = () => api.invoiceOpen(invs(e)[k]);
    $('[data-k=saveas]', ov).onclick = async () => { const r = await api.invoiceSaveAs(invs(e)[k], 'فاتورة - ' + e.desc.slice(0, 40) + (invs(e).length > 1 ? ' (' + (k + 1) + ')' : '')); if (r) toast('تم حفظ نسخة من الفاتورة'); };
    $('[data-k=add]', ov).onclick = async () => {
      try {
        const ns = await api.invoicePick(); if (!ns || !ns.length) return;
        e.invoices = invs(e).concat(ns); delete e.invoice; await save();
        k = e.invoices.length - ns.length; paint(); toast(ns.length > 1 ? 'تم إرفاق ' + ns.length + ' فواتير' : 'تم إرفاق الفاتورة');
      } catch (err) { toast(String(err.message || err), true); }
    };
    $('[data-k=del]', ov).onclick = async () => {
      const ok = await confirmBox('حذف الفاتورة', 'هل تريد حذف هذه الفاتورة؟ لن يُحذف المصروف نفسه.', 'حذف الفاتورة', true);
      if (!ok) return;
      e.invoices = invs(e).filter((_, i) => i !== k); delete e.invoice; await save();
      toast('تم حذف الفاتورة'); paint();
    };
    paint();
  }
  async function attachInvoice(p, id) {
    const e = p.expenses.find((x) => x.id === id);
    if (!e) return;
    try {
      const ns = await api.invoicePick(); if (!ns || !ns.length) return;
      e.invoices = invs(e).concat(ns); delete e.invoice; await save(); render();
      toast(ns.length > 1 ? 'تم إرفاق ' + ns.length + ' فواتير' : 'تم إرفاق الفاتورة');
    } catch (err) { toast(String(err.message || err), true); }
  }

  // ---------- الدفعات ----------
  function paymentsHTML(p) {
    const c = T.computeProject(p);
    const pays = (p.payments || []).slice().sort((a, b) => String(a.date || '').localeCompare(String(b.date || '')));
    let rows = '';
    const hasPrev = !!(p.prevBalance || p.prevBalanceNote);
    if (hasPrev) rows += `<tr class="pr prev" style="background:#2A2720"><td class="c p-seq" style="color:var(--dim)">—</td><td class="num p-date">${p.prevBalanceDate ? T.fmtDate(p.prevBalanceDate) : '—'}</td><td class="p-desc" style="color:var(--gold);font-weight:600">رصيد سابق مُرحّل</td><td class="p-meth nil">—</td><td class="p-note${p.prevBalanceNote ? '' : ' nil'}" style="color:var(--text2)">${esc(p.prevBalanceNote || '')}</td><td class="m p-amt">${T.fmt(p.prevBalance || 0)}</td><td class="acts-cell"><button class="ib" data-act="editPrev" title="تعديل">${ic('edit', 16)}</button><button class="ib" data-act="deletePrev" title="حذف">${ic('trash', 16)}</button></td></tr>`;
    pays.forEach((x, i) => {
      rows += `<tr class="pr"><td class="num c p-seq" style="color:var(--dim)">${i + 1}</td><td class="num p-date">${x.date ? T.fmtDate(x.date) : '—'}</td><td class="p-desc">دفعة</td><td class="p-meth${x.method === 'cash' || x.method === 'transfer' ? '' : ' nil'}">${x.method === 'cash' ? '<span class="chip gray">كاش</span>' : x.method === 'transfer' ? '<span class="chip exec">تحويل</span>' : '<span style="color:var(--dim)">—</span>'}</td><td class="p-note${x.note ? '' : ' nil'}" style="color:var(--text2)">${esc(x.note || '')}</td><td class="m p-amt">${T.fmt(x.amount)}</td>
      <td class="acts-cell"><button class="ib" data-act="editPayment" data-id="${x.id}" title="تعديل">${ic('edit', 16)}</button><button class="ib" data-act="deletePayment" data-id="${x.id}" title="حذف">${ic('trash', 16)}</button></td></tr>`;
    });
    return pageHead('wallet', 'الدفعات', projSub(p), hasPrev ? '' : `<button class="btn" data-act="editPrev">${ic('plus')}<span>إضافة رصيد سابق</span></button>`) +
      `<div class="kpis">${kpi('رصيد سابق مُرحّل', T.fmt(c.prev), p.prevBalanceNote || '')}${kpi('عدد الدفعات', String(c.paymentsCount), '')}${kpi('مجموع الدفعات', T.fmt(c.paymentsSum), '')}${kpi('إجمالي الدفعات شامل الرصيد السابق', T.fmt(c.paymentsTotal), '', true)}</div>
      ${balHTML(c)}
      <form class="card" id="payForm" style="padding:16px 18px;display:flex;gap:12px;align-items:flex-end;flex-wrap:wrap" autocomplete="off">
        <div class="field" style="width:180px"><label class="lbl" for="pd">التاريخ</label><input id="pd" class="inp" type="date" value="${T.todayISO()}"></div>
        <div class="field" style="width:200px"><label class="lbl" for="pa">المبلغ</label><input id="pa" class="inp money" placeholder="0.00"></div>
        <div class="field"><span class="lbl">طريقة الدفع</span><div class="seg input" id="pm"><button type="button" class="on" data-m="cash">كاش</button><button type="button" data-m="transfer">تحويل</button></div></div>
        <div class="field" style="flex:1;min-width:200px"><label class="lbl" for="pn">ملاحظة (اختياري)</label><input id="pn" class="inp"></div>
        <button class="btn gold" type="submit" style="height:42px">${ic('plus')}<span>إضافة الدفعة</span></button>
      </form>
      <div class="card" id="payTable" style="overflow-x:auto"><table class="t"><thead><tr><th class="c">م</th><th>التاريخ</th><th>البيان</th><th>طريقة الدفع</th><th>ملاحظة</th><th class="m">المبلغ</th><th></th></tr></thead><tbody>${rows}</tbody></table></div>`;
  }
  function bindPayForm(p) {
    const f = $('#payForm');
    if (!f) return;
    $$('[data-m]', f).forEach((b) => b.onclick = () => { $$('[data-m]', f).forEach((x) => x.classList.remove('on')); b.classList.add('on'); });
    const pa = $('#pa', f);
    pa.addEventListener('blur', () => { const v = T.parseMoney(pa.value); if (v !== null) pa.value = T.fmt(v); });
    f.onsubmit = async (e) => {
      e.preventDefault();
      const a = T.parseMoney(pa.value);
      if (a === null || a <= 0) { pa.classList.add('err'); pa.focus(); toast('أدخل مبلغ الدفعة', true); return; }
      p.payments.push({ id: uid('p'), date: $('#pd', f).value || '', amount: a, method: ($('[data-m].on', f) || {}).dataset ? $('[data-m].on', f).dataset.m : 'cash', note: $('#pn', f).value.trim() });
      await save(); render(); toast('تمت إضافة الدفعة');
      setTimeout(() => { const x = $('#pa'); if (x) x.focus(); }, 30);
    };
  }
  function editPayment(p, id) {
    const x = p.payments.find((y) => y.id === id);
    if (!x) return;
    let dirty = false, method = x.method || 'cash';
    const ov = openModal(`<div class="mh"><h3>تعديل دفعة</h3><button class="ib" data-k="x">${ic('x')}</button></div><form class="mb"><div class="grid2">
      <div class="field"><label class="lbl" for="ed">التاريخ</label><input id="ed" class="inp" type="date" value="${esc(x.date || '')}"></div>
      <div class="field"><label class="lbl" for="ea">المبلغ</label><input id="ea" class="inp money" value="${T.fmt(x.amount)}" autofocus></div></div>
      <div class="field"><span class="lbl">طريقة الدفع</span><div class="seg input"><button type="button" data-m="cash">كاش</button><button type="button" data-m="transfer">تحويل</button></div></div>
      <div class="field"><label class="lbl" for="en">ملاحظة</label><input id="en" class="inp" value="${esc(x.note || '')}"></div><span class="err-msg" id="eerr"></span></form>
      <div class="mf"><button class="btn gold" data-k="ok">حفظ</button><button class="btn ghost" data-k="no">إلغاء</button></div>`, { isDirty: () => dirty });
    ov.addEventListener('input', () => { dirty = true; });
    const paint = () => $$('[data-m]', ov).forEach((b) => b.classList.toggle('on', b.dataset.m === method));
    $$('[data-m]', ov).forEach((b) => b.onclick = () => { method = b.dataset.m; dirty = true; paint(); });
    paint();
    const ea = $('#ea', ov);
    ea.addEventListener('blur', () => { const v = T.parseMoney(ea.value); if (v !== null) ea.value = T.fmt(v); });
    const ok = async () => {
      const a = T.parseMoney(ea.value);
      if (a === null || a <= 0) { ea.classList.add('err'); $('#eerr', ov).textContent = 'أدخل مبلغاً صحيحاً'; return; }
      Object.assign(x, { date: $('#ed', ov).value || '', amount: a, method, note: $('#en', ov).value.trim() });
      await save(); closeModal(ov, true); render(); toast('تم تعديل الدفعة');
    };
    $('form', ov).onsubmit = (e) => { e.preventDefault(); ok(); };
    $('[data-k=ok]', ov).onclick = ok;
    $('[data-k=no]', ov).onclick = () => tryCloseTop();
    $('[data-k=x]', ov).onclick = () => tryCloseTop();
  }
  function editPrev(p) {
    let dirty = false;
    const ov = openModal(`<div class="mh"><h3>الرصيد السابق المُرحّل</h3><button class="ib" data-k="x">${ic('x')}</button></div><form class="mb">
      <p style="font-size:13px">إذا لم يوجد رصيد سابق فاتركه صفراً. يُضاف الرصيد السابق إلى الدفعات.</p>
      <div class="grid2"><div class="field"><label class="lbl" for="rv">المبلغ</label><input id="rv" class="inp money" value="${T.fmt(p.prevBalance || 0)}" autofocus></div>
      <div class="field"><label class="lbl" for="rd">التاريخ</label><input id="rd" class="inp" type="date" value="${esc(p.prevBalanceDate || '')}"></div></div>
      <div class="field"><label class="lbl" for="rn">ملاحظة</label><input id="rn" class="inp" value="${esc(p.prevBalanceNote || '')}"></div><span class="err-msg" id="rerr"></span></form>
      <div class="mf"><button class="btn gold" data-k="ok">حفظ</button><button class="btn ghost" data-k="no">إلغاء</button></div>`, { isDirty: () => dirty });
    ov.addEventListener('input', () => { dirty = true; });
    const ok = async () => {
      const v = T.parseMoney($('#rv', ov).value || '0');
      if (v === null || v < 0) { $('#rerr', ov).textContent = 'أدخل مبلغاً صحيحاً'; return; }
      p.prevBalance = v; p.prevBalanceDate = $('#rd', ov).value || ''; p.prevBalanceNote = $('#rn', ov).value.trim();
      await save(); closeModal(ov, true); render(); toast('تم حفظ الرصيد السابق');
    };
    $('form', ov).onsubmit = (e) => { e.preventDefault(); ok(); };
    $('[data-k=ok]', ov).onclick = ok;
    $('[data-k=no]', ov).onclick = () => tryCloseTop();
    $('[data-k=x]', ov).onclick = () => tryCloseTop();
  }
  async function deletePayment(p, id) {
    const x = p.payments.find((y) => y.id === id);
    if (!x) return;
    const ok = await confirmBox('حذف الدفعة', `هل تريد حذف دفعة بمبلغ ${T.fmt(x.amount)}${x.date ? ' بتاريخ ' + T.fmtDate(x.date) : ''}؟`, 'حذف', true);
    if (!ok) return;
    p.payments = p.payments.filter((y) => y.id !== id);
    await save(); render(); toast('تم حذف الدفعة');
  }

  // ---------- البنود والفنيون ----------
  function groupItems(p) {
    const v = S.catView;
    const key = v === 'category' ? 'category' : v === 'supplier' ? 'supplier' : 'type';
    const names = v === 'category' ? catsOf(p) : v === 'supplier' ? suppliersOf(p) : typesOf(p);
    const totals = new Map(names.map((n) => [n, 0]));
    for (const e of p.expenses || []) { const k = e[key] || ''; if (!k) continue; totals.set(k, (totals.get(k) || 0) + (e.amount || 0)); }
    return { key, list: Array.from(totals.entries()) };
  }
  function categoriesHTML(p) {
    const g = groupItems(p);
    const q = S.catQ.trim();
    let list = g.list.filter(([n]) => !q || n.includes(q));
    const sorted = list.slice().sort((a, b) => b[1] - a[1]);
    if (!S.catSel || !g.list.some(([n]) => n === S.catSel)) S.catSel = sorted.length ? sorted[0][0] : null;
    const noun = S.catView === 'category' ? 'بند' : S.catView === 'supplier' ? 'فني / مورد' : 'نوع';
    const items = sorted.map(([n, v]) => `<button class="citem ${n === S.catSel ? 'on' : ''}" data-act="catSel" data-v="${esc(n)}"><span class="tt">${esc(n)}</span><span class="vv num">${T.fmt(v)}</span></button>`).join('') || `<div class="empty" style="padding:20px">لا يوجد</div>`;
    const addBtn = S.catView === 'supplier' ? '' : `<button class="btn gold sm" data-act="catAdd">${ic('plus', 16)}<span>إضافة ${S.catView === 'category' ? 'بند' : 'نوع'}</span></button>`;
    let detail = `<div class="empty">اختر ${noun} من القائمة</div>`;
    if (S.catSel) {
      const sel = S.catSel;
      const exps = (p.expenses || []).filter((e) => (e[g.key] || '') === sel).sort((a, b) => (a.seq || 0) - (b.seq || 0));
      const subKey = S.catView === 'type' ? 'category' : 'type';
      const sub = new Map();
      for (const e of exps) { const k = e[subKey] || (subKey === 'type' ? 'بدون نوع' : 'بدون بند'); sub.set(k, (sub.get(k) || 0) + (e.amount || 0)); }
      const subs = Array.from(sub.entries()).sort((a, b) => b[1] - a[1]);
      const total = exps.reduce((s, e) => s + (e.amount || 0), 0);
      const colors = ['#FDB913', '#D5D8DC', '#9CC8F0', '#F2B98A', '#9BD8AE', '#C9A2F0', '#F0A3A3'];
      const subLabel = (k) => S.catView === 'type' ? k : (k === 'بضاعة' ? 'تكلفة البضاعة' : k === 'مصنعيات' ? 'أجور المصنعيات' : k);
      const kp = subs.slice(0, 3).map(([k, v]) => kpi(subLabel(k), T.fmt(v), (total ? Math.round(v / total * 100) : 0) + '% من الإجمالي')).join('') + kpi('الإجمالي', T.fmt(total), exps.length + ' مصروف', true);
      const bar = total ? `<div class="card" style="padding:16px 18px;display:flex;flex-direction:column;gap:10px"><span style="font-size:13px;color:var(--text2)">التوزيع حسب ${S.catView === 'type' ? 'البند' : 'النوع'}</span>
        <div class="dist">${subs.map(([k, v], i) => `<div style="width:${(v / total * 100).toFixed(2)}%;background:${colors[i % colors.length]}" title="${esc(k)}"></div>`).join('')}</div>
        <div class="legend">${subs.map(([k, v], i) => `<span><i style="background:${colors[i % colors.length]}"></i>${esc(k)} <span class="num">${T.fmt(v)}</span></span>`).join('')}</div></div>` : '';
      const actions = S.catView === 'category'
        ? `<button class="btn sm" data-act="catRename">${ic('edit', 16)}<span>إعادة تسمية البند</span></button><button class="btn sm" data-act="catMerge">${ic('merge', 16)}<span>دمج مع بند آخر</span></button><button class="btn sm danger" data-act="catDelete">${ic('trash', 16)}<span>حذف البند</span></button><button class="btn sm" data-act="catExport">${ic('download', 16)}<span>تصدير كشف البند</span></button>`
        : S.catView === 'supplier'
          ? `<button class="btn sm" data-act="catRename">${ic('edit', 16)}<span>تعديل الاسم</span></button><button class="btn sm" data-act="catExport">${ic('download', 16)}<span>تصدير كشف الحساب</span></button>`
          : `<button class="btn sm" data-act="catRename">${ic('edit', 16)}<span>إعادة تسمية النوع</span></button><button class="btn sm danger" data-act="catDelete">${ic('trash', 16)}<span>حذف النوع</span></button>`;
      const nos = expNumbers(p);
      const rows = exps.map((e) => `<tr><td class="num c" style="color:var(--dim)">${nos.get(e.id) || ''}</td><td class="desc">${esc(e.desc)}</td><td>${esc(S.catView === 'type' ? (e.category || '—') : (e.type || '—'))}</td><td style="color:var(--text2)">${esc(S.catView === 'supplier' ? (e.category || '—') : (e.supplier || '—'))}</td><td><span class="chip ${e.kind === 'pur' ? 'pur' : 'exec'}">${e.kind === 'pur' ? 'مشتريات' : 'تنفيذ'}</span></td><td class="m">${T.fmt(e.amount)}</td></tr>`).join('');
      detail = `<div class="row" style="flex-wrap:wrap;gap:10px"><h2 style="margin:0;font-size:22px;font-weight:700">${esc(sel)}</h2><span style="font-size:13px;color:var(--muted)">${exps.length} مصروف</span><span style="width:8px"></span>${actions}</div>
        <div class="kpis">${kp}</div>${bar}
        <div class="card" style="overflow-x:auto">${exps.length ? `<table class="t"><thead><tr><th class="c">م</th><th>البيان</th><th>${S.catView === 'type' ? 'البند' : 'النوع'}</th><th>${S.catView === 'supplier' ? 'البند' : 'الفني / المورد'}</th><th>التصنيف</th><th class="m">المبلغ</th></tr></thead><tbody>${rows}</tbody></table>` : '<div class="empty">لا توجد مصروفات على هذا البند بعد</div>'}</div>`;
    }
    return pageHead('tags', 'البنود والفنيون', '<span>اختر بنداً أو فنياً أو مورداً لعرض إجمالي ما صُرف عليه وتفاصيله</span>', '') +
      `<div><div class="seg">${[['category', 'حسب البند'], ['supplier', 'حسب الفني / المورد'], ['type', 'حسب النوع']].map(([k, l]) => `<button class="${S.catView === k ? 'on' : ''}" data-act="catView" data-v="${k}">${l}</button>`).join('')}</div></div>
      <div class="split"><div class="card clist"><div class="row" style="margin-bottom:8px"><div class="search" style="flex:1;width:auto"><input class="inp" id="catQ" placeholder="ابحث" value="${esc(S.catQ)}">${ic('search')}</div>${addBtn}</div><div id="catItems">${items}</div></div>
      <div style="flex:1;min-width:0;display:flex;flex-direction:column;gap:16px">${detail}</div></div>`;
  }

  async function catAction(p, act) {
    const view = S.catView, sel = S.catSel;
    const key = view === 'category' ? 'category' : view === 'supplier' ? 'supplier' : 'type';
    const listKey = view === 'category' ? 'categories' : view === 'type' ? 'types' : null;
    const names = view === 'category' ? catsOf(p) : view === 'supplier' ? suppliersOf(p) : typesOf(p);
    if (act === 'catAdd') {
      const v = await promptBox(view === 'category' ? 'إضافة بند' : 'إضافة نوع', view === 'category' ? 'اسم البند الجديد' : 'اسم النوع الجديد', '', 'إضافة', (x) => !x ? 'أدخل الاسم' : names.includes(x) ? 'الاسم موجود بالفعل' : '');
      if (!v) return;
      p[listKey] = p[listKey] || []; p[listKey].push(v); S.catSel = v; await save(); render(); toast('تمت الإضافة'); return;
    }
    if (!sel) return;
    if (act === 'catRename') {
      const v = await promptBox('إعادة تسمية', 'الاسم الجديد', sel, 'حفظ', (x) => !x ? 'أدخل الاسم' : (x !== sel && names.includes(x)) ? 'الاسم موجود بالفعل — استخدم «دمج» إذا أردت جمعهما' : '');
      if (!v || v === sel) return;
      for (const e of p.expenses) if ((e[key] || '') === sel) e[key] = v;
      if (listKey) p[listKey] = (p[listKey] || []).map((x) => x === sel ? v : x);
      S.catSel = v; await save(); render(); toast('تم تغيير الاسم في كل المصروفات');
    } else if (act === 'catMerge') {
      const others = names.filter((x) => x !== sel);
      if (!others.length) { toast('لا يوجد بند آخر للدمج معه', true); return; }
      const t = await selectBox('دمج البند', `ستُنقل جميع مصروفات «${sel}» إلى البند الذي تختاره، ثم يُحذف «${sel}» من القائمة.`, others, 'دمج');
      if (!t) return;
      for (const e of p.expenses) if ((e[key] || '') === sel) e[key] = t;
      p[listKey] = (p[listKey] || []).filter((x) => x !== sel);
      S.catSel = t; await save(); render(); toast('تم الدمج');
    } else if (act === 'catDelete') {
      const used = p.expenses.filter((e) => (e[key] || '') === sel);
      if (used.length) {
        const others = names.filter((x) => x !== sel);
        if (!others.length) { toast('يجب وجود ' + (view === 'category' ? 'بند' : 'نوع') + ' آخر تُنقل إليه المصروفات أولاً', true); return; }
        const t = await selectBox('حذف ' + (view === 'category' ? 'البند' : 'النوع'), `«${sel}» عليه ${used.length} مصروف. اختر ${view === 'category' ? 'البند' : 'النوع'} الذي ستُنقل إليه المصروفات قبل الحذف:`, others, 'نقل وحذف');
        if (!t) return;
        for (const e of used) e[key] = t;
        S.catSel = t;
      } else {
        const ok = await confirmBox('حذف', `هل تريد حذف «${sel}»؟`, 'حذف', true);
        if (!ok) return;
        S.catSel = null;
      }
      p[listKey] = (p[listKey] || []).filter((x) => x !== sel);
      await save(); render(); toast('تم الحذف');
    } else if (act === 'catExport') {
      S.tab = 'reports';
      S.rep.kind = view === 'supplier' ? 'supplier' : 'category';
      S.rep.party = sel;
      render();
    }
  }

  // ---------- التقارير ----------
  const REPORTS = [
    ['settlement', 'report', 'كشف التسوية الكامل', 'المستخلص المقدَّم للعميل'],
    ['summary', 'tags', 'ملخص حسب البنود', 'التوجيه المحاسبي'],
    ['supplier', 'user', 'كشف فني أو مورد', 'ابحث باسم الفني أو المورد أو أي كلمة في البيان'],
    ['category', 'tags', 'كشف بند', 'جميع مصروفات بند واحد'],
    ['payments', 'wallet', 'كشف الدفعات', 'الدفعات والرصيد السابق']
  ];
  function buildReport(p) {
    const k = S.rep.kind;
    if (k === 'summary') return R.categorySummary(p);
    if (k === 'payments') return R.paymentsStatement(p);
    if (k === 'supplier') { const q = (S.rep.party || '').trim(); return q && R.searchMatches(p, q).length ? R.partyStatement(p, 'search', q) : null; }
    if (k === 'category') { const list = catsOf(p).filter((c) => p.expenses.some((e) => e.category === c)); if (!list.includes(S.rep.party)) S.rep.party = list[0] || ''; return S.rep.party ? R.partyStatement(p, 'category', S.rep.party) : null; }
    return R.settlement(p);
  }
  function reportsHTML(p) {
    const cards = REPORTS.map(([k, icn, t, s]) => `<button class="card rcard ${S.rep.kind === k ? 'on' : ''}" data-act="repKind" data-v="${k}"><span class="ri">${ic(icn)}</span><span style="display:flex;flex-direction:column;gap:3px"><span style="font-size:14px;font-weight:600">${t}</span><span style="font-size:12px;color:var(--muted)">${s}</span></span></button>`).join('');
    let party = '';
    if (S.rep.kind === 'supplier') {
      const n = S.rep.party.trim() ? R.searchMatches(p, S.rep.party).length : 0;
      party = `<div class="field ac"><label class="lbl" for="repSearch">ابحث عن فني أو مورد</label><div class="search" style="width:auto"><input class="inp" id="repSearch" value="${esc(S.rep.party)}" autocomplete="off">${ic('search')}</div>
        <span class="hint" id="repSearchH">${S.rep.party.trim() ? (n ? 'عدد المصروفات المطابقة: ' + n : 'لا توجد مصروفات مطابقة') : 'اكتب الاسم أو اختره من القائمة، ويُبحث في خانة الفني/المورد والبيان والبند'}</span></div>`;
    } else if (S.rep.kind === 'category') {
      const list = S.rep.kind === 'supplier' ? suppliersOf(p) : catsOf(p).filter((c) => p.expenses.some((e) => e.category === c));
      party = list.length
        ? `<div class="field"><label class="lbl" for="repParty">${S.rep.kind === 'supplier' ? 'اختر الفني / المورد' : 'اختر البند'}</label><select class="inp" id="repParty">${list.map((x) => `<option value="${esc(x)}" ${x === S.rep.party ? 'selected' : ''}>${esc(x)}</option>`).join('')}</select></div>`
        : `<p style="font-size:13px;color:var(--muted);margin:0">${S.rep.kind === 'supplier' ? 'لا يوجد فنيين أو موردين مسجّلين على المصروفات بعد.' : 'لا توجد مصروفات بعد.'}</p>`;
    }
    return pageHead('report', 'التقارير', '<span>اختر التقرير وعاينه قبل التصدير</span>', '') +
      `<div class="split"><div class="repside" style="width:360px;flex:none;display:flex;flex-direction:column;gap:10px">${cards}
        <div class="card" style="padding:16px;display:flex;flex-direction:column;gap:12px;margin-top:6px">${party}
          <label class="row" style="font-size:13px;color:var(--text2)"><input type="checkbox" id="repLogo" ${S.rep.showLogo ? 'checked' : ''}>إظهار اللوجو وخانة التوقيع</label>
          ${S.stamp ? `<label class="row" style="font-size:13px;color:var(--text2)"><input type="checkbox" id="repStamp" ${repStampOn() ? 'checked' : ''}>إظهار ختم الشركة</label>` : ''}
          <label class="row" style="font-size:13px;color:var(--text2)"><input type="checkbox" id="repInv" ${repInv() ? 'checked' : ''}>إظهار الفواتير في الـ PDF والطباعة</label></div>
        <div class="grid3"><button class="btn gold" data-act="repPDF">${ic('pdf', 16)}PDF</button><button class="btn" data-act="repExcel">${ic('excel', 16)}Excel</button><button class="btn" data-act="repPrint">${ic('print', 16)}طباعة</button></div>
        <button class="btn projfile" data-act="projExport">${ic('share', 18)}<span>ملف المشروع</span></button>
      </div>
      <div class="preview" data-nodrag><iframe id="repFrame" title="معاينة التقرير"></iframe></div></div>`;
  }
  function repStampOn() { return !(S.data && S.data.settings && S.data.settings.repShowStamp === false); }
  function repStamp() { return S.stamp && repStampOn() ? S.stamp : null; }
  function repInv() { return !!(S.data && S.data.settings && S.data.settings.repShowInvoices); }
  function bindRepSearch() {
    const inp = $('#repSearch');
    if (!inp) return;
    const p = proj();
    autocomplete(inp, () => { const s = suppliersOf(p); return s.concat(catsOf(p).filter((c) => !s.includes(c) && p.expenses.some((e) => e.category === c))); }, 'فني', true);
    let tm = null;
    inp.addEventListener('input', () => {
      S.rep.party = inp.value;
      clearTimeout(tm);
      tm = setTimeout(() => {
        const q = inp.value.trim(); const n = q ? R.searchMatches(p, q).length : 0;
        const h = $('#repSearchH'); if (h) h.textContent = q ? (n ? 'عدد المصروفات المطابقة: ' + n : 'لا توجد مصروفات مطابقة') : 'اكتب الاسم أو اختره من القائمة، ويُبحث في خانة الفني/المورد والبيان والبند';
        updatePreview();
      }, 250);
    });
  }
  function updatePreview() {
    const fr = $('#repFrame');
    if (!fr) return;
    const rep = buildReport(proj());
    fr.srcdoc = rep ? R.toHTML(rep, { assetBase: S.info.assetBase, showLogo: S.rep.showLogo, showInvoices: repInv(), invoiceBase: S.info.invoiceBase, stampSrc: repStamp() }) : '<html dir="rtl"><body style="font-family:Tahoma;padding:40px;color:#666">لا توجد بيانات لهذا التقرير</body></html>';
  }
  function reportName(p, rep) { return rep.fileTitle + ' - ' + p.name + ' - ' + T.fmtDate(T.todayISO()).replace(/\//g, '-'); }
  async function repExport(kind) {
    const p = proj();
    const rep = buildReport(p);
    if (!rep) { toast('لا توجد بيانات لهذا التقرير', true); return; }
    try {
      if (kind === 'pdf') { const f = await api.pdf(R.toHTML(rep, { assetBase: S.info.assetBase, showLogo: S.rep.showLogo, showInvoices: repInv(), invoiceBase: S.info.invoiceBase, stampSrc: repStamp() }), reportName(p, rep)); if (f) toastFile('تم حفظ ملف PDF', f); }
      else if (kind === 'excel') { const f = await api.excel(rep, reportName(p, rep), S.rep.showLogo, !!repStamp()); if (f) toastFile('تم حفظ ملف Excel', f); }
      else { const r = await api.print(R.toHTML(rep, { assetBase: S.info.assetBase, showLogo: S.rep.showLogo, showInvoices: repInv(), invoiceBase: S.info.invoiceBase, stampSrc: repStamp() })); if (r && r !== true) toast('تعذّرت الطباعة: ' + r, true); }
    } catch (e) { toast('حدث خطأ أثناء التصدير: ' + (e.message || e), true); }
  }
  function toastFile(msg, f) {
    const el = document.createElement('div');
    el.className = 'toast';
    el.innerHTML = `${esc(msg)} — <button class="linkbtn">فتح مكان الملف</button>`;
    el.querySelector('button').onclick = () => api.showFile(f);
    $('#toasts').appendChild(el);
    setTimeout(() => el.remove(), 7000);
  }

  // ---------- الإعدادات ----------
  function settingsHTML(p) {
    return pageHead('gear', 'الإعدادات', '<span>إعدادات المشروع وإعدادات البرنامج</span>', '') +
      `<div class="grid2" style="align-items:start;gap:18px">
        <div style="display:flex;flex-direction:column;gap:18px">
          <section class="card sec" id="projSec"><div><h2>بيانات المشروع</h2><div class="d">تُطبَّق على هذا المشروع فقط. يُطبَّق أي تغيير في النسب على جميع مصروفات المشروع.</div></div>
            <form id="projForm">${projectForm(p)}</form>
            <div class="row"><button class="btn gold" data-act="saveProject">حفظ التغييرات</button><span class="sp"></span><button class="btn danger solid" data-act="deleteProject">${ic('trash', 16)}حذف المشروع</button></div></section>
          ${defaultsSection()}
        </div>
        <div style="display:flex;flex-direction:column;gap:18px">${backupSection()}${stampSection()}${securitySection()}${aboutSection()}</div>
      </div>`;
  }
  function globalSettingsHTML() {
    return pageHead('gear', 'إعدادات البرنامج', '<span>النسخ الاحتياطي وكلمة المرور والقائمة الجاهزة للبنود</span>', '') +
      `<div class="grid2" style="align-items:start;gap:18px"><div style="display:flex;flex-direction:column;gap:18px">${defaultsSection()}${securitySection()}</div><div style="display:flex;flex-direction:column;gap:18px">${backupSection()}${stampSection()}${aboutSection()}</div></div>`;
  }
  function defaultsSection() {
    const cats = S.data.settings.defaultCategories || [];
    return `<section class="card sec"><div><h2>القائمة الجاهزة للبنود</h2><div class="d">تبدأ المشاريع الجديدة بهذه البنود. يمكنك الإضافة والحذف كما تشاء، وتُعدَّل بنود كل مشروع من صفحة «البنود والفنيون».</div></div>
      <form class="row" id="defCatForm"><input class="inp" id="defCat" placeholder="اسم البند الجديد" style="flex:1"><button class="btn gold" type="submit">${ic('plus', 16)}إضافة بند</button></form>
      <div class="row" style="flex-wrap:wrap;gap:8px">${cats.map((c, i) => `<span class="tagx">${esc(c)}<button class="ib" style="width:22px;height:22px" data-act="defCatDel" data-i="${i}" aria-label="حذف ${esc(c)}">${ic('x', 12)}</button></span>`).join('') || '<span class="hint">القائمة فارغة</span>'}</div>
      <div><button class="btn sm ghost" data-act="defCatReset">استعادة القائمة الافتراضية</button></div></section>`;
  }
  function backupSection() {
    const s = S.data.settings;
    return `<section class="card sec"><div><h2>الحفظ والنسخ الاحتياطي</h2><div class="d">تُحفظ البيانات تلقائياً مع كل تعديل، وتُنشأ نسخة احتياطية كاملة (البيانات وصور الفواتير) عند كل إغلاق للبرنامج.</div></div>
      <div class="field"><span class="lbl">مكان حفظ البيانات</span><div class="pathbox">${esc(S.info.dataDir)}</div></div>
      <div class="field desktop-only"><span class="lbl">مجلد النسخ الاحتياطي</span><div class="row"><div class="pathbox" style="flex:1" id="bkDir">${esc(s.backupDir || S.info.defaultBackupDir)}</div><button class="btn" data-act="bkPick">اختيار مجلد</button></div>
        ${s.backupDirEffective && s.backupDirEffective !== s.backupDir ? `<span class="hint" style="color:#F2B98A">المجلد المختار غير متاح على هذا الجهاز، فحُفظت آخر نسخة في: <span class="num">${esc(s.backupDirEffective)}</span></span>` : ''}</div>
      <label class="row desktop-only" style="font-size:13px;color:var(--text2)"><input type="checkbox" id="bkAuto" ${s.autoBackup !== false ? 'checked' : ''}>إنشاء نسخة احتياطية تلقائياً عند إغلاق البرنامج</label>
      <div class="row" style="flex-wrap:wrap"><button class="btn" data-act="bkNow">${ic('cloud', 16)}نسخة احتياطية الآن</button><button class="btn" data-act="bkRestore">${ic('back', 16)}استرجاع من نسخة</button><button class="btn ghost" data-act="bkOpen">${ic('folder', 16)}فتح المجلد</button></div></section>`;
  }
  function stampSection() {
    return `<section class="card sec"><div><h2>ختم الشركة</h2><div class="d">يظهر في آخر التقارير مكان «ختم الشركة»، بجوار توقيع المسئول عن العهدة. يُفضّل صورة PNG بخلفية شفافة.</div></div>
      <div class="row" style="gap:16px;align-items:center">${S.stamp ? `<div class="stampbox"><img src="${esc(S.stamp)}" alt="ختم الشركة"></div>` : `<div class="stampbox empty">لا يوجد ختم</div>`}
      <div class="row" style="flex-wrap:wrap"><button class="btn" data-act="stampPick">${ic('image', 16)}${S.stamp ? 'تغيير صورة الختم' : 'اختيار صورة الختم'}</button>${S.stamp ? `<button class="btn" data-act="stampRemove">${ic('trash', 16)}إزالة الختم</button>` : ''}</div></div></section>`;
  }
  function securitySection() {
    return `<section class="card sec"><div><h2>كلمة المرور</h2><div class="d">كلمة المرور المطلوبة لفتح البرنامج</div></div>
      <form id="pwForm" class="grid3" autocomplete="off"><div class="field"><label class="lbl" for="p1">الحالية</label><input id="p1" class="inp" type="password"></div><div class="field"><label class="lbl" for="p2">الجديدة</label><input id="p2" class="inp" type="password"></div><div class="field"><label class="lbl" for="p3">تأكيد الجديدة</label><input id="p3" class="inp" type="password"></div></form>
      <span class="err-msg" id="pwErr"></span><div><button class="btn" data-act="pwChange">${ic('lock', 16)}تغيير كلمة المرور</button></div></section>`;
  }
  function aboutSection() {
    return `<div class="about"><div class="row" dir="ltr" style="font-size:12px;color:var(--dim);gap:8px;justify-content:flex-start;align-self:stretch"><img src="assets/logo-app.png" alt="" style="height:12px"><span class="num">TRE CHIC INTERIORS V ${esc(S.info.version)}${S.info.portable ? ' · Portable' : ''}</span></div>
      <div class="copyr"><div dir="ltr">© 2026 TRE CHIC INTERIORS</div><div>فكرة وتصميم وتطوير: م. معماري/ كريم موفق</div><div>جميع الحقوق محفوظة. يُحظر نسخ البرنامج أو توزيعه دون إذن.</div></div></div>`;
  }
  function bindSettings() {
    const pf = $('#projForm');
    if (pf) { bindProjectForm(pf); pf.onsubmit = (e) => { e.preventDefault(); handle('saveProject'); }; }
    const dcf = $('#defCatForm');
    if (dcf) dcf.onsubmit = async (e) => {
      e.preventDefault();
      const v = $('#defCat').value.trim();
      if (!v) return;
      const l = S.data.settings.defaultCategories;
      if (l.includes(v)) { toast('البند موجود بالفعل', true); return; }
      l.push(v); await save(); render(); toast('تمت إضافة البند للقائمة الجاهزة');
    };
    const ba = $('#bkAuto');
    if (ba) ba.onchange = async () => { S.data.settings.autoBackup = ba.checked; await save(); };
    const pw = $('#pwForm');
    if (pw) pw.onsubmit = (e) => { e.preventDefault(); handle('pwChange'); };
  }

  // ---------- الأحداث ----------
  async function handle(act, el) {
    const p = proj();
    const id = el && el.dataset.id;
    switch (act) {
      case 'projects': S.screen = 'projects'; S.pid = null; render(); break;
      case 'globalSettings': S.screen = 'global'; S.pid = null; render(); break;
      case 'lock': if (anyDirty() && !(await confirmBox('قفل البرنامج', 'توجد بيانات لم تُحفظ. هل تريد القفل بدون حفظ؟', 'قفل', true))) return; while (modalStack.length) closeModal(modalStack[modalStack.length - 1].el); S.screen = 'login'; render(); break;
      case 'tab': S.tab = el.dataset.tab; render(); break;
      case 'openProject': S.pid = id; S.screen = 'project'; S.tab = 'expenses'; resetFilters(); render(); break;
      case 'newProject': newProject(); break;
      case 'projFilter': S.projFilter = el.dataset.v; render(); break;
      case 'newExpense': if (p) expenseModal(p, null); break;
      case 'editExpense': expenseModal(p, p.expenses.find((x) => x.id === id)); break;
      case 'deleteExpense': deleteExpense(p, id); break;
      case 'toggleApplies': { const e = p.expenses.find((x) => x.id === id); if (e) { e.applies = e.applies === false; await save(); render(); toast(e.applies ? 'أصبحت النسبة تُحسب على المصروف' : 'أصبح المصروف معفياً من النسبة'); } break; }
      case 'viewInvoice': viewInvoice(p, id); break;
      case 'attachInvoice': attachInvoice(p, id); break;
      case 'kindFilter': S.f.kind = el.dataset.v; render(); break;
      case 'goPayments': S.tab = 'payments'; render(); setTimeout(() => { const x = $('#pa'); if (x) { x.focus(); x.scrollIntoView({ block: 'center' }); } }, 40); break;
      case 'goReports': S.tab = 'reports'; S.rep.kind = 'settlement'; render(); break;
      case 'editPayment': editPayment(p, id); break;
      case 'deletePayment': deletePayment(p, id); break;
      case 'deletePrev': {
        if (!(await confirmBox('حذف الرصيد السابق', `هل تريد حذف الرصيد السابق المُرحّل بمبلغ ${T.fmt(p.prevBalance || 0)}؟`, 'حذف', true))) return;
        p.prevBalance = 0; p.prevBalanceDate = ''; p.prevBalanceNote = ''; await save(); render(); toast('تم حذف الرصيد السابق'); break;
      }
      case 'editPrev': editPrev(p); break;
      case 'projImport': importProject(); break;
      case 'undo': undo(); break;
      case 'stampPick': { try { const s = await api.stampPick(); if (s) { S.stamp = s; render(); toast('تم حفظ صورة الختم'); } } catch (err) { toast(String(err.message || err), true); } break; }
      case 'stampRemove': { if (!(await confirmBox('إزالة الختم', 'هل تريد إزالة صورة ختم الشركة؟', 'إزالة', true))) return; await api.stampRemove(); S.stamp = null; render(); toast('تمت إزالة الختم'); break; }
      case 'redo': redo(); break;
      case 'editSup': editSupModal(p, el.dataset.k); break;
      case 'saveNow': { if (anyDirty()) { toast('توجد نافذة مفتوحة لم تُحفظ بعد', true); break; } await save(); toast('تم حفظ البيانات'); break; }
      case 'catView': S.catView = el.dataset.v; S.catSel = null; S.catQ = ''; render(); break;
      case 'catSel': S.catSel = el.dataset.v; render(); break;
      case 'catAdd': case 'catRename': case 'catMerge': case 'catDelete': case 'catExport': catAction(p, act); break;
      case 'repKind': S.rep.kind = el.dataset.v; S.rep.party = ''; render(); break;
      case 'projExport': {
        try { const f = await api.projectExport(JSON.parse(JSON.stringify(p)), p.name); if (f) toastFile('تم حفظ ملف المشروع', f); } catch (err) { toast('تعذّر حفظ ملف المشروع: ' + (err.message || err), true); }
        break;
      }
      case 'repPDF': repExport('pdf'); break;
      case 'repExcel': repExport('excel'); break;
      case 'repPrint': repExport('print'); break;
      case 'saveProject': {
        const v = readProjectForm($('#projForm'), p);
        if (!v) return;
        Object.assign(p, v); await save(); render(); toast('تم حفظ بيانات المشروع'); break;
      }
      case 'deleteProject': {
        const ok = await confirmBox('حذف المشروع', `هل تريد حذف مشروع «${p.name}» بجميع مصروفاته ودفعاته وصور فواتيره؟ يمكنك التراجع عن الحذف قبل إغلاق البرنامج.`, 'حذف المشروع نهائياً', true);
        if (!ok) return;
        S.data.projects = S.data.projects.filter((x) => x.id !== p.id);
        S.pid = null; S.screen = 'projects'; await save(); render(); toast('تم حذف المشروع'); break;
      }
      case 'defCatDel': { S.data.settings.defaultCategories.splice(+el.dataset.i, 1); await save(); rerenderSettings(); break; }
      case 'defCatReset': { if (!(await confirmBox('استعادة القائمة الافتراضية', 'ستعود القائمة الجاهزة للبنود إلى حالتها الأصلية. لن تتأثر المشاريع الحالية.', 'استعادة'))) return; S.data.settings.defaultCategories = S.info.defaultCategories.slice(); await save(); rerenderSettings(); break; }
      case 'bkPick': { const d = await api.backupPickDir(S.data.settings.backupDir); if (!d) return; S.data.settings.backupDir = d; await save(); rerenderSettings(); toast('تم تغيير مجلد النسخ الاحتياطي'); break; }
      case 'bkNow': {
        try { await saving; const r = await api.backupNow(); S.data.settings.lastBackup = r.at; S.data.settings.backupDirEffective = r.root; await save(); rerenderSettings(); toastFile('تم إنشاء نسخة احتياطية', r.dir); }
        catch (e) { toast('تعذّر إنشاء النسخة الاحتياطية: ' + (e.message || e), true); } break;
      }
      case 'bkOpen': { const d = await api.backupResolve(S.data.settings.backupDir); if (d) api.openFolder(d); else toast('المجلد غير متاح', true); break; }
      case 'bkRestore': {
        if (!(await confirmBox('استرجاع من نسخة احتياطية', 'اختر مجلد النسخة الاحتياطية (اسمه التاريخ والوقت). ستُحفظ نسخة من البيانات الحالية أولاً، ثم تُسترجع البيانات من النسخة المختارة.', 'اختيار النسخة'))) return;
        try { await saving; const ok = await api.backupRestore(S.data.settings.backupDir); if (!ok) return; S.data = await api.load(); migrateInvoices(S.data); undoReset(); S.pid = null; S.screen = 'projects'; render(); toast('تم استرجاع البيانات من النسخة الاحتياطية'); }
        catch (e) { toast(String(e.message || e).replace(/^Error invoking remote method '[^']+': (Error: )?/, ''), true); } break;
      }
      case 'pwChange': {
        const e = $('#pwErr');
        const p1 = $('#p1').value, p2 = $('#p2').value, p3 = $('#p3').value;
        if (!(await api.verify(p1, S.data.settings.passwordSalt, S.data.settings.passwordHash))) { e.textContent = 'كلمة المرور الحالية غير صحيحة'; return; }
        if (p2.length < 4) { e.textContent = 'يجب ألا تقل كلمة المرور الجديدة عن 4 حروف أو أرقام'; return; }
        if (p2 !== p3) { e.textContent = 'كلمتا المرور الجديدتان غير متطابقتين'; return; }
        const h = await api.hash(p2); S.data.settings.passwordSalt = h.salt; S.data.settings.passwordHash = h.hash; await save();
        $('#p1').value = $('#p2').value = $('#p3').value = ''; e.textContent = ''; toast('تم تغيير كلمة المرور'); break;
      }
      default: break;
    }
  }
  function rerenderSettings() { render(); }

  // ربط الأحداث العامة (تفويض)
  document.addEventListener('click', (e) => {
    const w = e.target.closest('[data-win]');
    if (w) { winCmd(w.dataset.win); return; }
    if (e.target.closest('#modals')) return;
    const el = e.target.closest('[data-act]');
    if (el && $('#app').contains(el)) { e.preventDefault(); handle(el.dataset.act, el); }
  });
  document.addEventListener('input', (e) => {
    const t = e.target;
    if (t.id === 'expQ') { S.f.q = t.value; const p = proj(); if (p) $('#expTable').innerHTML = expenseTableHTML(p); }
    else if (t.id === 'projQ') { S.projQ = t.value; const pos = t.selectionStart; render(); const n = $('#projQ'); if (n) { n.focus(); n.setSelectionRange(pos, pos); } }
    else if (t.id === 'catQ') { S.catQ = t.value; const pos = t.selectionStart; render(); const n = $('#catQ'); if (n) { n.focus(); n.setSelectionRange(pos, pos); } }
    else if (t.classList && t.classList.contains('inp') && t.classList.contains('err')) t.classList.remove('err');
  });
  document.addEventListener('change', (e) => {
    const t = e.target;
    if (t.dataset && t.dataset.filter) { S.f[t.dataset.filter] = t.value; const p = proj(); if (p) $('#expTable').innerHTML = expenseTableHTML(p); }
    else if (t.id === 'repParty') { S.rep.party = t.value; updatePreview(); }
    else if (t.id === 'repLogo') { S.rep.showLogo = t.checked; updatePreview(); }
    else if (t.id === 'repStamp') { S.data.settings.repShowStamp = t.checked; save(); updatePreview(); }
    else if (t.id === 'repInv') { S.data.settings.repShowInvoices = t.checked; save(); updatePreview(); }
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modalStack.length) { e.preventDefault(); tryCloseTop(); return; }
    if ((e.ctrlKey || e.metaKey) && (e.key === 's' || e.key === 'S' || e.key === 'س') && !modalStack.length && (S.screen === 'project' || S.screen === 'projects')) { e.preventDefault(); handle('saveNow'); return; }
    if ((e.ctrlKey || e.metaKey) && ((!e.shiftKey && (e.key === 'y' || e.key === 'Y' || e.key === 'غ')) || (e.shiftKey && (e.key === 'z' || e.key === 'Z' || e.key === 'ئ'))) && !modalStack.length && (S.screen === 'project' || S.screen === 'projects')) {
      const t = e.target; if (t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' || t.isContentEditable)) return;
      e.preventDefault(); redo(); return;
    }
    if ((e.ctrlKey || e.metaKey) && !e.shiftKey && (e.key === 'z' || e.key === 'Z' || e.key === 'ئ') && !modalStack.length && (S.screen === 'project' || S.screen === 'projects')) {
      const t = e.target; if (t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' || t.isContentEditable)) return;
      e.preventDefault(); undo(); return;
    }
    if ((e.ctrlKey || e.metaKey) && (e.key === 'n' || e.key === 'N' || e.key === 'ى') && S.screen === 'project' && !modalStack.length) { e.preventDefault(); const p = proj(); if (p) expenseModal(p, null); }
  });
  // منع فتح الملفات المسحوبة خارج منطقة الفاتورة
  document.addEventListener('dragover', (e) => e.preventDefault());
  document.addEventListener('drop', (e) => e.preventDefault());

  async function winCmd(cmd) {
    if (cmd === 'close') { requestClose(); return; }
    api.win(cmd);
  }
  let closeAsking = false;
  async function requestClose() {
    if (closeAsking) return;
    closeAsking = true;
    api.closeCancel(); // إيقاف مؤقت الإغلاق الاحتياطي أثناء انتظار الرد
    const msg = anyDirty() ? 'توجد بيانات لم تُحفظ في النافذة المفتوحة. هل تريد إغلاق البرنامج بدون حفظها؟' : 'هل تريد إغلاق البرنامج؟';
    const ok = await confirmBox('إغلاق البرنامج', msg, 'نعم', true, 'لا');
    closeAsking = false;
    if (!ok) { api.closeCancel(); return; }
    try { await saving; } catch (e) { /* ignore */ }
    api.closeOk();
  }
  api.onBeforeClose(() => requestClose());
  // زر الرجوع في الموبايل
  window.__tcBack = () => {
    if (modalStack.length) { tryCloseTop(); return true; }
    if (S.screen === 'project') { S.screen = 'projects'; render(); return true; }
    if (S.screen === 'global') { S.screen = 'projects'; render(); return true; }
    return false;
  };
  function setMaxIcon(m) {
    $('#maxicon').innerHTML = m ? '<rect x="3.5" y="1.5" width="7" height="7" fill="none" stroke="currentColor" stroke-width="1.2"/><path d="M1.5 3.5v7h7" fill="none" stroke="currentColor" stroke-width="1.2"/>' : '<rect x="1.5" y="1.5" width="9" height="9" fill="none" stroke="currentColor" stroke-width="1.2"/>';
  }
  api.onMaximized(setMaxIcon);

  // ربط ما بعد الرسم الخاص بكل شاشة
  const _render = render;
  render = function () {
    _render();
    if (S.screen === 'project') {
      const p = proj();
      if (S.tab === 'payments') bindPayForm(p);
      if (S.tab === 'settings') bindSettings();
    } else if (S.screen === 'global') bindSettings();
  };

  // ---------- البدء ----------
  (async function boot() {
    try {
      S.info = await api.info();
      if (S.info.mobile) document.body.classList.add('mobile');
      S.data = await api.load();
      try { S.stamp = await api.stampGet(); } catch (e) { S.stamp = null; }
      migrateInvoices(S.data);
      undoReset();
      const s = S.data.settings || (S.data.settings = {});
      if (!s.defaultCategories) s.defaultCategories = S.info.defaultCategories.slice();
      if (!s.defaultTypes) s.defaultTypes = S.info.defaultTypes.slice();
      if (!s.backupDir) s.backupDir = S.info.defaultBackupDir;
      for (const p of S.data.projects) { p.expenses = p.expenses || []; p.payments = p.payments || []; p.categories = p.categories || []; p.types = p.types || s.defaultTypes.slice(); }
      S.screen = s.passwordHash ? 'login' : 'setpw';
      render();
      api.isMaximized().then(setMaxIcon).catch(() => {});
    } catch (e) {
      $('#app').innerHTML = `<div class="login"><div class="card" style="padding:30px;max-width:520px"><h2>حدث خطأ أثناء تشغيل البرنامج</h2><p style="color:var(--muted)">${esc(e && e.message ? e.message : e)}</p></div></div>`;
    }
  })();
})();
