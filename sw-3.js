// ════════════════════════════════════════════════════════
//  CALIS PWA — Service Worker v1.0
//  Estratégia: Cache First + Network Fallback
// ════════════════════════════════════════════════════════

const CACHE_NAME = 'calis-v1';

const ASSETS_CORE = [
  './',
  './index.html',
  './manifest.json',
  './icon-192.png',
  './icon-512.png',
  './icon-maskable.png',
];

const ASSETS_FONTS = [
  'https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Rajdhani:wght@400;500;600;700&family=JetBrains+Mono:wght@300;400;700&display=swap',
  'https://fonts.gstatic.com/s/bebasneuche/v21/JTUSjIg69CK48gW7PXoo9Wdhyzbi.woff2',
  'https://fonts.gstatic.com/s/rajdhani/v17/LDIxapCSOBg7S-QT7pa.woff2',
];

// ── INSTALL ──────────────────────────────────────────────
self.addEventListener('install', event => {
  console.log('[CALIS SW] A instalar…');
  event.waitUntil(
    caches.open(CACHE_NAME).then(async cache => {
      // Core assets — obrigatórios
      await cache.addAll(ASSETS_CORE);
      // Fontes — tenta, falha silenciosamente se offline
      try { await cache.addAll(ASSETS_FONTS); } catch(e) {
        console.warn('[CALIS SW] Fontes não cacheadas (sem internet):', e.message);
      }
      console.log('[CALIS SW] Cache completo ✓');
    })
  );
  self.skipWaiting();
});

// ── ACTIVATE ─────────────────────────────────────────────
self.addEventListener('activate', event => {
  console.log('[CALIS SW] Activado ✓');
  event.waitUntil(
    caches.keys().then(keys =>
      Promise.all(
        keys.filter(k => k !== CACHE_NAME)
            .map(k => { console.log('[CALIS SW] Cache antigo apagado:', k); return caches.delete(k); })
      )
    )
  );
  self.clients.claim();
});

// ── FETCH — Cache First ───────────────────────────────────
self.addEventListener('fetch', event => {
  const url = event.request.url;

  // Ignora requests não-GET e extensões do browser
  if (event.request.method !== 'GET') return;
  if (url.startsWith('chrome-extension')) return;
  if (!url.startsWith('http')) return;

  event.respondWith(
    caches.match(event.request).then(cached => {
      if (cached) {
        // Serve do cache — actualiza em background (stale-while-revalidate)
        fetch(event.request).then(res => {
          if (res && res.ok) {
            caches.open(CACHE_NAME).then(c => c.put(event.request, res));
          }
        }).catch(() => {});
        return cached;
      }

      // Não está em cache — vai à rede
      return fetch(event.request).then(res => {
        if (!res || !res.ok) return res;
        const clone = res.clone();
        caches.open(CACHE_NAME).then(c => c.put(event.request, clone));
        return res;
      }).catch(() => {
        // Offline e não em cache — devolve index.html como fallback
        if (event.request.destination === 'document') {
          return caches.match('./index.html');
        }
        return new Response('', { status: 408, statusText: 'Offline' });
      });
    })
  );
});

// ── MENSAGEM do cliente ───────────────────────────────────
self.addEventListener('message', event => {
  if (event.data === 'SKIP_WAITING') self.skipWaiting();
});
