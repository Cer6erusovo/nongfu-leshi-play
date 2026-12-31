const CACHE_NAME = 'nongfu-leshi-pwa-v10';
const HTML_CACHE_KEY = './index.html';
const PRECACHE_URLS = [HTML_CACHE_KEY];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches
      .open(CACHE_NAME)
      .then((cache) =>
        cache.addAll(PRECACHE_URLS).catch(() => {
          // 忽略单个预缓存失败，避免 SW 安装卡死
        }),
      )
      .then(() => self.skipWaiting()),
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key)),
        ),
      )
      .then(() => self.clients.claim()),
  );
});

function isBypassedEndpoint(pathname) {
  return (
    pathname === '/ws' ||
    pathname.endsWith('/ws') ||
    pathname === '/healthz' ||
    pathname.endsWith('/healthz')
  );
}

function isStaticAsset(pathname) {
  return (
    pathname.includes('/assets/') ||
    pathname.includes('/icons/') ||
    pathname.endsWith('/favicon.svg') ||
    pathname === '/favicon.svg'
  );
}

function isHtmlEntry(request, pathname) {
  return (
    request.mode === 'navigate' ||
    pathname.endsWith('.html') ||
    pathname === '/' ||
    pathname.endsWith('/')
  );
}

function shouldCache(response) {
  return Boolean(response && response.ok && response.type === 'basic' && !response.redirected);
}

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return;

  let url;
  try {
    url = new URL(request.url);
  } catch {
    return;
  }

  if (url.protocol !== 'http:' && url.protocol !== 'https:') return;
  if (url.origin !== self.location.origin) return;
  if (isBypassedEndpoint(url.pathname)) return;

  if (isStaticAsset(url.pathname)) {
    event.respondWith(
      caches.match(request).then((cached) => {
        if (cached) {
          // Cache-First 命中时后台顺手刷新一次缓存
          event.waitUntil(
            fetch(request)
              .then((networkRes) => {
                if (!shouldCache(networkRes)) return;
                const copy = networkRes.clone();
                return caches.open(CACHE_NAME).then((cache) => cache.put(request, copy));
              })
              .catch(() => {}),
          );
          return cached;
        }
        return fetch(request).then((networkRes) => {
          if (shouldCache(networkRes)) {
            const copy = networkRes.clone();
            event.waitUntil(
              caches
                .open(CACHE_NAME)
                .then((cache) => cache.put(request, copy))
                .catch(() => {}),
            );
          }
          return networkRes;
        });
      }),
    );
    return;
  }

  if (isHtmlEntry(request, url.pathname)) {
    // HTML 入口统一使用剥离查询参数的 ./index.html 作为 cache key，避免缓存 ?ws=...&invite=...
    event.respondWith(
      fetch(request)
        .then((networkRes) => {
          if (shouldCache(networkRes)) {
            const copy = networkRes.clone();
            event.waitUntil(
              caches
                .open(CACHE_NAME)
                .then((cache) => cache.put(HTML_CACHE_KEY, copy))
                .catch(() => {}),
            );
          }
          return networkRes;
        })
        .catch(() =>
          caches
            .match(HTML_CACHE_KEY)
            .then((fallback) => fallback || Response.error()),
        ),
    );
  }
});
