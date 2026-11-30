// ==========================================
// RAZA TUTORS — 100% OFFLINE-FIRST SERVICE WORKER
// Zero external CDN dependencies • Cloudflare Pages & Clean-URL safe
// ==========================================
const CACHE_NAME = 'raza-tutors-offline-pwa-v5.2';

const PRECACHE_ASSETS = [
  "./",
  "./login",
  "./auth.js",
  "./manifest.json",
  "./style.css",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./icons/icon.svg",
  "./vendor/tailwind-offline.css",
  "./js/admin.js",
  "./js/attendance.js",
  "./js/backup.js",
  "./js/config.js",
  "./js/dashboard.js",
  "./js/db.js",
  "./js/demos.js",
  "./js/expenses.js",
  "./js/fees.js",
  "./js/main.js",
  "./js/marks.js",
  "./js/offline-charts.js",
  "./js/parent-portal.js",
  "./js/pwa.js",
  "./js/reports.js",
  "./js/sabaq.js",
  "./js/salaries.js",
  "./js/students.js",
  "./js/utils.js",
  "./views/admin.view.js",
  "./views/attendance.view.js",
  "./views/demos.view.js",
  "./views/expenses.view.js",
  "./views/fees.view.js",
  "./views/marks.view.js",
  "./views/modals.view.js",
  "./views/mount.js",
  "./views/parent-portal.view.js",
  "./views/reports.view.js",
  "./views/sabaq.view.js",
  "./views/salaries.view.js",
  "./views/students.view.js"
];

// Redirect flag hatane ke liye helper (Cloudflare Pages ERR_FAILED fix)
async function cleanResponse(response) {
  if (!response || !response.redirected) return response;
  const body = await response.blob();
  return new Response(body, {
    status: response.status,
    statusText: response.statusText,
    headers: response.headers
  });
}

// 1. INSTALL: Pre-cache every single app file cleanly
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(async (cache) => {
        await Promise.all(
          PRECACHE_ASSETS.map(async (asset) => {
            try {
              const res = await fetch(asset, { redirect: 'follow' });
              if (res && res.ok) {
                const cleaned = await cleanResponse(res);
                await cache.put(asset, cleaned);
              }
            } catch (e) {}
          })
        );
      })
      .then(() => self.skipWaiting())
  );
});

// 2. ACTIVATE: Clean old broken caches & take control immediately
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(
        keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k))
      ))
      .then(() => self.clients.claim())
  );
});

// 3. FETCH: Bulletproof Offline-First Strategy (Cloudflare Redirect Safe)
self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;

  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  // A) Page Navigations (/, /index.html, /login, /login.html)
  if (req.mode === 'navigate') {
    const isLogin = url.pathname.includes('login');
    const cacheKey = isLogin ? './login' : './';

    event.respondWith(
      caches.match(cacheKey, { ignoreSearch: true }).then((cached) => {
        if (cached) {
          // Background update when online
          fetch(cacheKey, { redirect: 'follow' })
            .then((fresh) => fresh && fresh.ok ? cleanResponse(fresh) : null)
            .then((cleaned) => {
              if (cleaned) caches.open(CACHE_NAME).then((c) => c.put(cacheKey, cleaned));
            })
            .catch(() => {});
          return cached;
        }
        return fetch(cacheKey, { redirect: 'follow' })
          .then((fresh) => fresh && fresh.ok ? cleanResponse(fresh) : fresh)
          .then((cleaned) => {
            if (cleaned && cleaned.ok) {
              const clone = cleaned.clone();
              caches.open(CACHE_NAME).then((c) => c.put(cacheKey, clone));
            }
            return cleaned;
          })
          .catch(() => caches.match(cacheKey, { ignoreSearch: true }));
      })
    );
    return;
  }

  // B) Static Assets (CSS, JS, Views, Icons, Manifest)
  event.respondWith(
    caches.match(req, { ignoreSearch: true }).then((cached) => {
      const networkFetch = fetch(req).then((fresh) => {
        if (fresh && fresh.ok) {
          const clone = fresh.clone();
          caches.open(CACHE_NAME).then((c) => c.put(req, clone));
        }
        return fresh;
      }).catch(() => null);

      return cached || networkFetch.then((res) => res || caches.match('./'));
    })
  );
});
