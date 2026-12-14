/* واجهة البرنامج على الموبايل (أندرويد + آيفون عبر Safari) — تحل محل واجهة الكمبيوتر */
(function () {
  'use strict';
  const Cap = window.Capacitor;
  const native = !!(Cap && Cap.isNativePlatform && Cap.isNativePlatform());
  const P = (Cap && Cap.Plugins) || {};
  const FS = P.Filesystem, Share = P.Share, TC = P.TCPrint;
  const DIR = 'DATA', CACHE = 'CACHE';
  const VERSION = '1.0.1';
  const DEFAULT_CATEGORIES = ['الدهانات', 'الكهرباء', 'السباكة', 'التكييفات', 'الجيبسوم بورد', 'الرخام', 'الأرضيات والسيراميك', 'الأبواب', 'المحارة والمباني', 'الألوميتال والزجاج', 'النجارة والمطابخ', 'النقل والونش', 'إكراميات وانتقالات', 'أخرى'];
  const DEFAULT_TYPES = ['بضاعة', 'مصنعيات', 'يوميات عمالة', 'نقل وونش', 'تصميم'];
  const assetBase = new URL('assets/', location.href).href;
  let invoiceBase = '';
  const web = !native;
  const scope = new URL('./', location.href).href;
  const ios = /iP(hone|ad|od)/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);

  // ---------- قاعدة بيانات المتصفح (نسخة Safari) ----------
  let dbp = null;
  function db() {
    if (!dbp) dbp = new Promise((res, rej) => { const r = indexedDB.open('tre-chic', 1); r.onupgradeneeded = () => r.result.createObjectStore('kv'); r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error); });
    return dbp;
  }
  async function kv(mode, fn) {
    const d = await db();
    return new Promise((res, rej) => { const t = d.transaction('kv', mode); const st = t.objectStore('kv'); const rq = fn(st); t.oncomplete = () => res(rq && rq.result); t.onerror = () => rej(t.error); t.onabort = () => rej(t.error || new Error('تعذّر الحفظ: مساحة التخزين ممتلئة')); });
  }
  const kvGet = (k) => kv('readonly', (st) => st.get(k)).then((v) => (v === undefined ? null : v));
  const kvSet = (k, v) => kv('readwrite', (st) => st.put(v, k));
  const kvDel = (k) => kv('readwrite', (st) => st.delete(k));
  const kvHas = (k) => kv('readonly', (st) => st.getKey(k)).then((v) => v !== undefined);
  let swReady = Promise.resolve();
  if (web && 'serviceWorker' in navigator && location.protocol !== 'file:') {
    swReady = navigator.serviceWorker.register('sw.js').then(() => new Promise((res) => {
      if (navigator.serviceWorker.controller) return res();
      navigator.serviceWorker.addEventListener('controllerchange', () => res(), { once: true });
      setTimeout(res, 4000);
    })).catch(() => { });
    if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => { });
  }

  // ---------- تخزين ----------
  async function readText(path) {
    if (native) { try { return (await FS.readFile({ path, directory: DIR, encoding: 'utf8' })).data; } catch (e) { return null; } }
    try { const v = await kvGet(path); if (v != null) return v; } catch (e) { }
    try { return localStorage.getItem('tc:' + path); } catch (e) { return null; }
  }
  async function writeText(path, t) {
    if (native) { await FS.writeFile({ path, data: t, directory: DIR, encoding: 'utf8', recursive: true }); return; }
    await kvSet(path, t);
  }
  async function writeB64(path, b64, dir) { if (web) return kvSet(path, b64); await FS.writeFile({ path, data: b64, directory: dir || DIR, recursive: true }); }
  async function readB64(path) { if (web) { try { return await kvGet(path); } catch (e) { return null; } } try { return (await FS.readFile({ path, directory: DIR })).data; } catch (e) { return null; } }
  async function exists(path) { if (web) { try { return await kvHas(path); } catch (e) { return false; } } try { await FS.stat({ path, directory: DIR }); return true; } catch (e) { return false; } }
  async function del(path) { if (web) { try { await kvDel(path); } catch (e) { } return; } try { await FS.deleteFile({ path, directory: DIR }); } catch (e) { } }
  const rnd = () => Date.now() + '-' + Math.random().toString(16).slice(2, 8);
  const nativeOnly = () => { if (!native) throw new Error('هذه الميزة تعمل على الموبايل فقط'); };

  // ---------- ملفات من الموبايل ----------
  function pickFiles(accept, multiple, capture) {
    return new Promise((resolve) => {
      const inp = document.createElement('input');
      inp.type = 'file'; inp.accept = accept; if (multiple) inp.multiple = true; if (capture) inp.setAttribute('capture', 'environment');
      inp.style.display = 'none'; document.body.appendChild(inp);
      inp.onchange = () => { const f = [...(inp.files || [])]; inp.remove(); resolve(f); };
      window.addEventListener('focus', () => setTimeout(() => { if (document.body.contains(inp) && !inp.files.length) { inp.remove(); resolve([]); } }, 1500), { once: true });
      inp.click();
    });
  }
  const fileToDataURL = (file) => new Promise((res, rej) => { const r = new FileReader(); r.onload = () => res(r.result); r.onerror = rej; r.readAsDataURL(file); });
  // تصغير الصورة قبل الحفظ (أقصى 1800 بكسل) حتى لا تمتلئ ذاكرة الموبايل
  async function shrinkImage(file) {
    const url = await fileToDataURL(file);
    const img = await new Promise((res, rej) => { const i = new Image(); i.onload = () => res(i); i.onerror = rej; i.src = url; });
    const max = 1800, sc = Math.min(1, max / Math.max(img.width, img.height));
    const c = document.createElement('canvas'); c.width = Math.round(img.width * sc); c.height = Math.round(img.height * sc);
    const g = c.getContext('2d'); g.fillStyle = '#fff'; g.fillRect(0, 0, c.width, c.height); g.drawImage(img, 0, 0, c.width, c.height);
    return c.toDataURL('image/jpeg', 0.85).split(',')[1];
  }
  async function storeImageFile(file) {
    if (!/^image\//.test(file.type || '') && !/\.(jpe?g|png|webp|bmp|gif|heic)$/i.test(file.name || '')) throw new Error('الملف ليس صورة');
    const name = 'inv-' + rnd() + '.jpg';
    await writeB64('invoices/' + name, await shrinkImage(file));
    return name;
  }

  // ---------- مشاركة ملف ----------
  const MIME = { pdf: 'application/pdf', xlsx: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet', jpg: 'image/jpeg', jpeg: 'image/jpeg', png: 'image/png' };
  // نسخة Safari: نافذة صغيرة فيها زر المشاركة (أبل تطلب أن تبدأ المشاركة بلمسة من المستخدم)
  function readySheet(file, title, hint) {
    return new Promise((resolve) => {
      const ov = document.createElement('div');
      ov.style.cssText = 'position:fixed;inset:0;z-index:9999;background:rgba(0,0,0,.6);display:flex;align-items:flex-end;justify-content:center;font-family:inherit';
      ov.innerHTML = '<div style="width:100%;max-width:520px;background:#24272C;border:1px solid #33373D;border-radius:18px 18px 0 0;padding:20px 18px calc(18px + env(safe-area-inset-bottom));direction:rtl;color:#F2F2F2">'
        + '<div style="font-weight:700;font-size:17px;margin-bottom:6px">' + (title || 'الملف جاهز') + '</div>'
        + '<div style="color:#A9ADB4;font-size:13px;margin-bottom:16px;word-break:break-all">' + file.name.replace(/[<>&]/g, '') + (hint ? '<br>' + hint : '') + '</div>'
        + '<button data-k="share" style="width:100%;height:50px;border:0;border-radius:12px;background:#FDB913;color:#1E2024;font:700 16px inherit;margin-bottom:10px">مشاركة / حفظ في «الملفات»</button>'
        + '<button data-k="open" style="width:100%;height:46px;border:1px solid #3A3E45;border-radius:12px;background:transparent;color:#F2F2F2;font:600 15px inherit;margin-bottom:10px">فتح الملف</button>'
        + '<button data-k="close" style="width:100%;height:42px;border:0;background:transparent;color:#A9ADB4;font:500 14px inherit">إغلاق</button></div>';
      const url = URL.createObjectURL(file);
      const done = () => { ov.remove(); setTimeout(() => URL.revokeObjectURL(url), 60000); resolve(file.name); };
      ov.addEventListener('click', async (e) => {
        const k = e.target.closest('button') && e.target.closest('button').dataset.k;
        if (e.target === ov || k === 'close') return done();
        if (k === 'share') {
          try { if (navigator.canShare && navigator.canShare({ files: [file] })) { await navigator.share({ files: [file], title: file.name }); return done(); } } catch (err) { if (err && err.name === 'AbortError') return; }
          const a = document.createElement('a'); a.href = url; a.download = file.name; document.body.appendChild(a); a.click(); a.remove(); return done();
        }
        if (k === 'open') { const a = document.createElement('a'); a.href = url; a.target = '_blank'; a.rel = 'noopener'; document.body.appendChild(a); a.click(); a.remove(); }
      });
      document.body.appendChild(ov);
    });
  }
  async function shareB64(fileName, b64, title, hint) {
    const safe = String(fileName).replace(/[\\/:*?"<>|]+/g, '-').slice(0, 120);
    if (web) { const ext = (safe.split('.').pop() || '').toLowerCase(); return readySheet(new File([b64ToBytes(b64)], safe, { type: MIME[ext] || 'application/octet-stream' }), title, hint); }
    const w = await FS.writeFile({ path: 'share/' + safe, data: b64, directory: CACHE, recursive: true });
    await Share.share({ title: title || safe, files: [w.uri], dialogTitle: title || 'مشاركة الملف' });
    return safe;
  }
  const bytesToB64 = (u8) => { let s = ''; for (let i = 0; i < u8.length; i += 0x8000) s += String.fromCharCode.apply(null, u8.subarray(i, i + 0x8000)); return btoa(s); };
  const b64ToBytes = (b64) => { const s = atob(b64); const u = new Uint8Array(s.length); for (let i = 0; i < s.length; i++) u[i] = s.charCodeAt(i); return u; };
  async function gzip(text) { const cs = new Blob([text]).stream().pipeThrough(new CompressionStream('gzip')); return new Uint8Array(await new Response(cs).arrayBuffer()); }
  async function gunzipMaybe(u8) {
    if (u8[0] === 0x1f && u8[1] === 0x8b) { const ds = new Blob([u8]).stream().pipeThrough(new DecompressionStream('gzip')); return await new Response(ds).text(); }
    return new TextDecoder().decode(u8);
  }
  // تحويل روابط صور الفواتير في التقرير إلى صور مضمّنة (حتى تظهر داخل ملف PDF)
  async function inlineImages(html) {
    const re = /data-inv="([^"]+)" src="[^"]*"/g; const m = [...html.matchAll(re)];
    for (const x of m) { const b = await readB64('invoices/' + decodeURIComponent(x[1])); if (b) html = html.replace(x[0], 'src="data:image/jpeg;base64,' + b + '"'); }
    if (stampUrlCache) { const st = await readB64('stamp.png'); if (st) { const esc = stampUrlCache.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); html = html.replace(new RegExp(esc + '(\\?t=\\d+)?', 'g'), 'data:image/png;base64,' + st); } }
    // الخطوط واللوجو تُضمَّن داخل التقرير لأن صفحة الطباعة لا تصل لملفات التطبيق
    const esc = assetBase.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const found = [...new Set([...html.matchAll(new RegExp(esc + '([\\w./-]+)', 'g'))].map((x) => x[1]))];
    for (const f of found) {
      try {
        const r = await fetch(assetBase + f); const b = bytesToB64(new Uint8Array(await r.arrayBuffer()));
        const mime = /\.woff2$/.test(f) ? 'font/woff2' : /\.png$/.test(f) ? 'image/png' : /\.jpe?g$/.test(f) ? 'image/jpeg' : 'application/octet-stream';
        html = html.split(assetBase + f).join('data:' + mime + ';base64,' + b);
      } catch (e) { }
    }
    return html;
  }
  let stampUrlCache = null;

  // ---------- ملف PDF في نسخة Safari (بدون إضافات أندرويد) ----------
  function loadScript(src) { return new Promise((res, rej) => { const s = document.createElement('script'); s.src = src; s.onload = res; s.onerror = () => rej(new Error('تعذّر تحميل أداة PDF — افتح البرنامج مرة وأنت متصل بالإنترنت')); document.head.appendChild(s); }); }
  async function webPdf(html) {
    if (!window.html2canvas) await loadScript('vendor/html2canvas.min.js');
    if (!window.jspdf) await loadScript('vendor/jspdf.umd.min.js');
    const W = 703, PH = 1017; // عرض وارتفاع محتوى الصفحة A4 بعد الهوامش (بالبكسل)
    const fr = document.createElement('iframe');
    fr.style.cssText = 'position:fixed;left:-12000px;top:0;width:' + W + 'px;height:1200px;border:0;background:#fff';
    document.body.appendChild(fr);
    try {
      await new Promise((res) => { fr.onload = res; fr.srcdoc = html; });
      const d = fr.contentDocument;
      d.documentElement.style.background = '#fff';
      try { await d.fonts.ready; } catch (e) { }
      await Promise.all([...d.images].map((im) => (im.complete ? 0 : new Promise((r) => { im.onload = im.onerror = r; }))));
      const H = Math.ceil(d.documentElement.scrollHeight); fr.style.height = H + 'px';
      await new Promise((r) => setTimeout(r, 120));
      const top = (el) => el.getBoundingClientRect().top + d.defaultView.scrollY;
      const bot = (el) => el.getBoundingClientRect().bottom + d.defaultView.scrollY;
      const cuts = new Set([H]);
      d.querySelectorAll('tr, .page > *, .att, .att > *, h1, h2, h3, .bal, .sig').forEach((el) => { const b = Math.round(bot(el)); if (b > 0) cuts.add(b); const t = Math.round(top(el)); if (t > 0) cuts.add(t); });
      const forced = []; d.querySelectorAll('.atts, .att + .att').forEach((el) => forced.push(Math.round(top(el))));
      const list = [...cuts].sort((a, b) => a - b);
      const pages = []; let y = 0;
      while (y < H - 2) {
        let lim = y + PH; const f = forced.find((v) => v > y + 4 && v <= lim); if (f) lim = f;
        let c = f || 0; if (!f) for (const v of list) { if (v > y + 40 && v <= lim) c = v; }
        if (!c || lim >= H) c = Math.min(lim, H);
        pages.push([y, c]); y = c;
      }
      const { jsPDF } = window.jspdf; const pdf = new jsPDF({ unit: 'mm', format: 'a4', compress: true });
      const k = 186 / W;
      for (let i = 0; i < pages.length; i++) {
        const [a, b] = pages[i];
        const cv = await window.html2canvas(d.documentElement, { scale: 2, backgroundColor: '#ffffff', x: 0, y: a, width: W, height: b - a, windowWidth: W, windowHeight: H, scrollX: 0, scrollY: 0, logging: false, useCORS: true });
        if (i) pdf.addPage();
        pdf.addImage(cv.toDataURL('image/jpeg', 0.9), 'JPEG', 12, 14, 186, (b - a) * k);
      }
      return bytesToB64(new Uint8Array(pdf.output('arraybuffer')));
    } finally { fr.remove(); }
  }

  // ---------- كلمة المرور ----------
  const hex = (b) => [...new Uint8Array(b)].map((x) => x.toString(16).padStart(2, '0')).join('');
  async function pbkdf2(pw, saltHex) {
    const key = await crypto.subtle.importKey('raw', new TextEncoder().encode(pw), 'PBKDF2', false, ['deriveBits']);
    const salt = new Uint8Array(saltHex.match(/../g).map((h) => parseInt(h, 16)));
    return hex(await crypto.subtle.deriveBits({ name: 'PBKDF2', salt, iterations: 150000, hash: 'SHA-256' }, key, 256));
  }

  async function projectPayload(project) {
    const invoices = {};
    for (const ex of project.expenses || []) for (const n of ex.invoices || []) { if (!invoices[n]) { const b = await readB64('invoices/' + n); if (b) invoices[n] = b; } }
    return { format: 'tre-chic-project', version: 1, app: VERSION, exportedAt: new Date().toISOString(), project, invoices };
  }
  async function readPickedJSON(accept) {
    const files = await pickFiles(accept || '*/*', false);
    if (!files.length) return null;
    const u8 = new Uint8Array(await files[0].arrayBuffer());
    try { return JSON.parse(await gunzipMaybe(u8)); } catch (e) { throw new Error('الملف تالف أو ليس من ملفات البرنامج'); }
  }
  async function writeInvoices(map) {
    const out = {};
    for (const [n, b64] of Object.entries(map || {})) {
      let name = String(n).split('/').pop();
      if (await exists('invoices/' + name)) name = 'inv-' + rnd() + '.jpg';
      await writeB64('invoices/' + name, b64); out[n] = name;
    }
    return out;
  }

  window.api = {
    info: async () => {
      if (native) { try { invoiceBase = Cap.convertFileSrc((await FS.getUri({ path: 'invoices', directory: DIR })).uri) + '/'; } catch (e) { } }
      else { await swReady; invoiceBase = scope + 'files/invoices/'; }
      return { version: VERSION, portable: false, mobile: true, native, web, dataDir: native ? 'ذاكرة الهاتف (داخل التطبيق)' : 'ذاكرة Safari على هذا الجهاز', assetBase, invoiceBase, defaultCategories: DEFAULT_CATEGORIES.slice(), defaultTypes: DEFAULT_TYPES.slice(), defaultBackupDir: '', platform: native ? 'android' : (ios ? 'ios' : 'web') };
    },
    load: async () => {
      const t = await readText('data.json');
      if (t) { try { return JSON.parse(t); } catch (e) { const b = await readText('data.json.bak'); if (b) return JSON.parse(b); } }
      return { version: 1, settings: {}, projects: [] };
    },
    save: async (d) => { const t = JSON.stringify(d); const old = await readText('data.json'); if (old) await writeText('data.json.bak', old); await writeText('data.json', t); return true; },
    hash: async (pw) => { const salt = hex(crypto.getRandomValues(new Uint8Array(16))); return { salt, hash: 'p2:' + await pbkdf2(pw, salt) }; },
    verify: async (pw, salt, hash) => { if (!salt || !hash || !String(hash).startsWith('p2:')) return false; return ('p2:' + await pbkdf2(pw, salt)) === hash; },
    win: () => { }, isMaximized: async () => false, onMaximized: () => { }, onBeforeClose: () => { }, closeOk: () => { }, closeCancel: () => { },
    invoicePick: async () => { const fs = await pickFiles('image/*', true); const out = []; for (const f of fs) out.push(await storeImageFile(f)); return out; },
    invoiceCamera: async () => { const fs = await pickFiles('image/*', false, true); const out = []; for (const f of fs) out.push(await storeImageFile(f)); return out; },
    invoiceFromFile: (file) => storeImageFile(file),
    invoiceDelete: async (n) => { await del('invoices/' + n); return true; },
    invoiceExists: async (n) => exists('invoices/' + n),
    invoiceOpen: async (n) => { const b = await readB64('invoices/' + n); if (b) await shareB64(n, b, 'فاتورة'); },
    invoiceSaveAs: async (n, s) => { const b = await readB64('invoices/' + n); if (b) await shareB64((s || 'فاتورة') + '.jpg', b, 'حفظ الفاتورة'); return true; },
    pdf: async (html, name) => {
      if (web) { const b = await webPdf(await inlineImages(html)); return shareB64(String(name || 'تقرير') + '.pdf', b, 'ملف PDF جاهز'); }
      const r = await TC.pdf({ html: await inlineImages(html), name: String(name || 'تقرير').replace(/[\\/:*?"<>|]+/g, '-') + '.pdf' }); await Share.share({ title: name, files: [r.uri], dialogTitle: 'مشاركة ملف PDF' }); return name + '.pdf'; },
    print: async (html) => {
      if (web) { const b = await webPdf(await inlineImages(html)); await shareB64('TRE CHIC تقرير.pdf', b, 'جاهز للطباعة', 'اضغط «مشاركة» ثم اختر «طباعة»'); return true; }
      await TC.print({ html: await inlineImages(html), name: 'TRE CHIC INTERIORS' }); return true; },
    excel: async (rep, name, showLogo, showStamp) => {
      const opts = { showLogo: showLogo !== false, buffer: true };
      if (showLogo !== false) { try { const r = await fetch(assetBase + 'logo-report.png'); opts.logoB64 = bytesToB64(new Uint8Array(await r.arrayBuffer())); } catch (e) { } }
      if (showStamp) { const st = await readB64('stamp.png'); if (st) opts.stampB64 = st; }
      const buf = await window.TCExcel.write(rep, null, opts);
      return shareB64(name + '.xlsx', bytesToB64(new Uint8Array(buf)), 'مشاركة ملف Excel');
    },
    projectExport: async (project, name) => { const gz = await gzip(JSON.stringify(await projectPayload(project))); return shareB64(name + '.tci', bytesToB64(gz), 'مشاركة ملف المشروع'); },
    projectImport: async () => {
      const data = await readPickedJSON('*/*');
      if (!data) return null;
      if (data.format !== 'tre-chic-project' || !data.project || !Array.isArray(data.project.expenses)) throw new Error('هذا الملف ليس ملف مشروع من البرنامج');
      const map = await writeInvoices(data.invoices);
      for (const ex of data.project.expenses) { const l = ex.invoices || (ex.invoice ? [ex.invoice] : []); ex.invoices = l.map((n) => map[n]).filter(Boolean); delete ex.invoice; }
      return data.project;
    },
    showFile: async () => true, openFolder: async () => true,
    // النسخة الاحتياطية على الموبايل: ملف كامل يُشارك (واتساب / درايف / الملفات)
    backupNow: async () => {
      const d = JSON.parse((await readText('data.json')) || '{"projects":[]}');
      const invoices = {};
      for (const p of d.projects || []) for (const ex of p.expenses || []) for (const n of ex.invoices || []) if (!invoices[n]) { const b = await readB64('invoices/' + n); if (b) invoices[n] = b; }
      const st = new Date(); const stamp = st.toISOString().slice(0, 16).replace(/[:T]/g, '-');
      const gz = await gzip(JSON.stringify({ format: 'tre-chic-backup', version: 1, data: d, invoices }));
      const f = await shareB64('TRE CHIC نسخة احتياطية ' + stamp + '.tcb', bytesToB64(gz), 'حفظ النسخة الاحتياطية');
      return { dir: f, root: '', at: st.toISOString() };
    },
    backupResolve: async () => '', backupPickDir: async () => null,
    backupRestore: async () => {
      const data = await readPickedJSON('*/*');
      if (!data) return null;
      if (data.format !== 'tre-chic-backup' || !data.data) throw new Error('هذا الملف ليس نسخة احتياطية من البرنامج');
      const map = await writeInvoices(data.invoices);
      for (const p of data.data.projects || []) for (const ex of p.expenses || []) { const l = ex.invoices || []; ex.invoices = l.map((n) => map[n] || n); }
      await window.api.save(data.data);
      return true;
    },
    stampGet: async () => { if (!(await exists('stamp.png'))) return null; if (web) { stampUrlCache = scope + 'files/stamp.png'; return stampUrlCache + '?t=' + Date.now(); } stampUrlCache = Cap.convertFileSrc((await FS.getUri({ path: 'stamp.png', directory: DIR })).uri); return stampUrlCache + '?t=' + Date.now(); },
    stampPick: async () => { const fs = await pickFiles('image/*', false); if (!fs.length) return null; const b = bytesToB64(new Uint8Array(await fs[0].arrayBuffer())); await writeB64('stamp.png', b); return window.api.stampGet(); },
    stampRemove: async () => { await del('stamp.png'); stampUrlCache = null; return true; },
    _webPdf: (h) => webPdf(h)
  };

  // تصغير معاينة التقرير على قد عرض الشاشة
  const setPz = () => document.documentElement.style.setProperty('--pz', String(Math.max(0.3, (window.innerWidth - 46) / 794)));
  setPz(); window.addEventListener('resize', setPz);

  // زر الرجوع في أندرويد
  if (native && P.App) P.App.addListener('backButton', () => { if (!(window.__tcBack && window.__tcBack())) P.App.minimizeApp(); });
})();
