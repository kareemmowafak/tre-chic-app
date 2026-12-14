/* TRE CHIC INTERIORS — يجعل البرنامج يعمل بدون إنترنت، ويعرض صور الفواتير المحفوظة على الجهاز */
const VERSION = '202612140421-ed33cb3a5e';
const CACHE = 'tre-chic-' + VERSION;
const SHELL = ["./", "app.js", "assets/fonts/plex-arabic-400.woff2", "assets/fonts/plex-arabic-500.woff2", "assets/fonts/plex-arabic-600.woff2", "assets/fonts/plex-arabic-700.woff2", "assets/fonts/plex-latin-400.woff2", "assets/fonts/plex-latin-500.woff2", "assets/fonts/plex-latin-600.woff2", "assets/fonts/plex-latin-700.woff2", "assets/logo-app.png", "assets/logo-report.png", "calc.js", "excel.js", "exceljs.min.js", "icons/apple-touch-icon.png", "icons/icon-192.png", "icons/icon-512.png", "index.html", "manifest.webmanifest", "mobile-api.js", "mobile.css", "report.js", "styles.css", "vendor/html2canvas.min.js", "vendor/jspdf.umd.min.js"];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(SHELL)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k.startsWith('tre-chic-') && k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});

function kvGet(key) {
  return new Promise((res) => {
    const r = indexedDB.open('tre-chic', 1);
    r.onupgradeneeded = () => r.result.createObjectStore('kv');
    r.onerror = () => res(null);
    r.onsuccess = () => {
      try {
        const q = r.result.transaction('kv', 'readonly').objectStore('kv').get(key);
        q.onsuccess = () => res(q.result == null ? null : q.result);
        q.onerror = () => res(null);
      } catch (e) { res(null); }
    };
  });
}
function b64ToBytes(b64) { const s = atob(b64); const u = new Uint8Array(s.length); for (let i = 0; i < s.length; i++) u[i] = s.charCodeAt(i); return u; }

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== location.origin) return;
  const scope = new URL(self.registration.scope);
  const files = scope.pathname + 'files/';
  if (url.pathname.startsWith(files)) {
    const key = decodeURIComponent(url.pathname.slice(files.length));
    e.respondWith(kvGet(key).then((b64) => b64
      ? new Response(b64ToBytes(b64), { headers: { 'Content-Type': /\.png$/i.test(key) ? 'image/png' : 'image/jpeg', 'Cache-Control': 'no-store' } })
      : new Response('', { status: 404 })));
    return;
  }
  // الملفات الأساسية من الذاكرة أولًا (يعمل بدون إنترنت) مع تحديثها في الخلفية
  e.respondWith(caches.open(CACHE).then(async (c) => {
    const hit = await c.match(req, { ignoreSearch: true });
    const net = fetch(req).then((r) => { if (r && r.ok && r.type === 'basic') c.put(req, r.clone()); return r; }).catch(() => null);
    if (hit) { e.waitUntil(net); return hit; }
    const r = await net; return r || (req.mode === 'navigate' ? c.match('./index.html') : new Response('', { status: 504 }));
  }));
});
