/**
 * Service Worker для DAF International Fund
 * — кэширует статические ресурсы для офлайн-доступа
 * — стратегия: cache-first для статики, network-first для страниц
 */

const CACHE_VERSION = "daf-fund-v1.8.0";
const STATIC_CACHE = `${CACHE_VERSION}-static`;
const PAGE_CACHE = `${CACHE_VERSION}-pages`;

// Ресурсы для пред-кэширования (статика)
const PRECACHE_URLS = [
  "/",
  "/login",
  "/manifest.json",
  "/icon.svg",
  "/icon-192.png",
  "/icon-512.png",
  "/apple-touch-icon.png",
  "/favicon.ico",
  "/robots.txt",
];

// === INSTALL: пред-кэширование критичных ресурсов ===
self.addEventListener("install", (event) => {
  event.waitUntil(
    caches
      .open(STATIC_CACHE)
      .then((cache) => cache.addAll(PRECACHE_URLS).catch(() => {}))
      .then(() => self.skipWaiting()),
  );
});

// === ACTIVATE: очистка старых кэшей ===
self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys
            .filter((key) => !key.startsWith(CACHE_VERSION))
            .map((key) => caches.delete(key)),
        ),
      )
      .then(() => self.clients.claim()),
  );
});

// === FETCH: стратегия кэширования ===
self.addEventListener("fetch", (event) => {
  const { request } = event;

  // Игнорируем не-GET запросы
  if (request.method !== "GET") return;

  // Игнорируем запросы к API авторизации и скачивания — они должны быть живыми
  if (request.url.includes("/api/auth/") || request.url.includes("/api/download")) {
    return;
  }

  // Игнорируем Next.js HMR и dev-запросы
  if (request.url.includes("/_next/webpack-hmr") || request.url.includes("hot-update")) {
    return;
  }

  const url = new URL(request.url);

  // Статика Next.js — cache-first (долго живёт)
  if (url.pathname.startsWith("/_next/static/")) {
    event.respondWith(
      caches.match(request).then(
        (cached) =>
          cached ||
          fetch(request).then((response) => {
            const clone = response.clone();
            caches.open(STATIC_CACHE).then((cache) => cache.put(request, clone));
            return response;
          }),
      ),
    );
    return;
  }

  // HTML-страницы — network-first, fallback на кэш
  if (request.mode === "navigate" || request.headers.get("accept")?.includes("text/html")) {
    event.respondWith(
      fetch(request)
        .then((response) => {
          const clone = response.clone();
          caches.open(PAGE_CACHE).then((cache) => cache.put(request, clone));
          return response;
        })
        .catch(() => caches.match(request).then((cached) => cached || caches.match("/login"))),
    );
    return;
  }

  // Остальное — stale-while-revalidate
  event.respondWith(
    caches.match(request).then((cached) => {
      const fetchPromise = fetch(request)
        .then((response) => {
          const clone = response.clone();
          caches.open(STATIC_CACHE).then((cache) => cache.put(request, clone));
          return response;
        })
        .catch(() => cached);
      return cached || fetchPromise;
    }),
  );
});

// === MESSAGE: управление обновлениями ===
self.addEventListener("message", (event) => {
  if (event.data === "SKIP_WAITING") {
    self.skipWaiting();
  }
});
