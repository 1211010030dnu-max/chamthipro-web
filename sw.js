// ChamThi Pro service worker (tự tạo bởi scripts/build-sw.mjs, không sửa tay).
const VERSION = "4fded7e60c20";
const PRECACHE = 'ctp-precache-' + VERSION;
const RUNTIME = 'ctp-runtime';
const FILES = ["./","./assets/index-C7KxULng.css","./assets/index-KY6JvWoo.js","./assets/worker-CiBZIK41.js","./icons/apple-touch-icon.png","./icons/icon-192.png","./icons/icon-512.png","./icons/icon-maskable-512.png","./icons/logo.svg","./index.html","./manifest.webmanifest","./opencv/opencv.js","./templates/bundle.json"];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches
      .open(PRECACHE)
      .then((cache) => cache.addAll(FILES.map((f) => new Request(f, { cache: 'reload' }))))
      .then(() => self.skipWaiting()),
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith('ctp-precache-') && k !== PRECACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  );
});

self.addEventListener('fetch', (event) => {
  const request = event.request;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;
  if (request.mode === 'navigate') {
    // Mở app: dùng trang đã lưu (chạy cả khi không có mạng).
    event.respondWith(
      caches.match('./', { cacheName: PRECACHE }).then((cached) => cached || fetch(request)),
    );
    return;
  }
  event.respondWith(
    caches.match(request, { ignoreSearch: true }).then((cached) => {
      if (cached) return cached;
      return fetch(request).then((response) => {
        if (response.ok && url.pathname.endsWith('.pdf')) {
          const copy = response.clone();
          caches.open(RUNTIME).then((cache) => cache.put(request, copy));
        }
        return response;
      });
    }),
  );
});
