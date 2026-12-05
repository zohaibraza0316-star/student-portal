// ==========================================
// RAZA TUTORS — 100% OFFLINE-FIRST SERVICE WORKER
// Zero external CDN dependencies • Cloudflare Pages & Clean-URL safe
// ==========================================
const CACHE_NAME = 'raza-tutors-offline-pwa-v5.3';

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

async function cleanResponse(response) {
  if (!response || !response.redirected) return response;
  const body = await response.blob();
  return new Response(body, {
    status: response.status,
    statusText: response.statusText,
    headers: response.headers
  });
}

async function fetchWithTimeout(url, options = {}, timeoutMs = 2500) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const res = await fetch(url, { ...options, signal: controller.signal });
    clearTimeout(timer);
    return res;
  } catch (err) {
    clearTimeout(timer);
    throw err;
  }
}

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(async (cache) => {
        await Promise.all(
          PRECACHE_ASSETS.map(async (asset) => {
            try {
              const res = await fetch(asset, { redirect: 'follow', cache: 'reload' });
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

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(
        keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k))
      ))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;

  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  // A) Page Navigations (Network-first with fast offline cache fallback)
  if (req.mode === 'navigate') {
    const isLogin = url.pathname.includes('login');
    const cacheKey = isLogin ? './login' : './';

    event.respondWith(
      fetchWithTimeout(cacheKey, { redirect: 'follow', cache: 'no-cache' }, 2500)
        .then(async (fresh) => {
          if (fresh && fresh.ok) {
            const cleaned = await cleanResponse(fresh);
            const cache = await caches.open(CACHE_NAME);
            cache.put(cacheKey, cleaned.clone());
            return cleaned;
          }
          throw new Error('Bad nav status');
        })
        .catch(() => caches.match(cacheKey, { ignoreSearch: true }))
    );
    return;
  }

  // B) Code & Style Assets (JS, CSS, JSON): Network-first with 2.5s timeout -> instant cache fallback
  if (/\.(js|css|json)$/i.test(url.pathname)) {
    event.respondWith(
      fetchWithTimeout(req.url, { redirect: 'follow', cache: 'no-cache' }, 2500)
        .then(async (fresh) => {
          if (fresh && fresh.ok) {
            const cleaned = await cleanResponse(fresh);
            const cache = await caches.open(CACHE_NAME);
            cache.put(req, cleaned.clone());
            return cleaned;
          }
          throw new Error('Bad asset status');
        })
        .catch(async () => {
          const cached = await caches.match(req, { ignoreSearch: true });
          return cached || new Response('', { status: 503, statusText: 'Offline' });
        })
    );
    return;
  }

  // C) Icons & Static Media: Cache-first (never fallback to HTML)
  event.respondWith(
    caches.match(req, { ignoreSearch: true }).then((cached) => {
      if (cached) return cached;
      return fetch(req, { redirect: 'follow' })
        .then(async (fresh) => {
          if (fresh && fresh.ok) {
            const cleaned = await cleanResponse(fresh);
            const cache = await caches.open(CACHE_NAME);
            cache.put(req, cleaned.clone());
            return cleaned;
          }
          return fresh;
        })
        .catch(() => new Response('', { status: 503, statusText: 'Offline' }));
    })
  );
});
