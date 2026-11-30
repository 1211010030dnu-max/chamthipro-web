// ChamThi Pro service worker (tự tạo bởi scripts/build-sw.mjs, không sửa tay).
const VERSION = "added7951bc1";
const PRECACHE = 'ctp-precache-' + VERSION;
const RUNTIME = 'ctp-runtime';
const FILES = ["./","./assets/index-B4SjmWSZ.css","./assets/index-C9Bw_Cn9.js","./assets/worker-CiBZIK41.js","./icons/apple-touch-icon.png","./icons/icon-192.png","./icons/icon-512.png","./icons/icon-maskable-512.png","./icons/logo.svg","./index.html","./manifest.webmanifest","./opencv/opencv.js","./templates/bundle.json"];
// Đường dẫn trang app (VD /chamthipro-web/). Chỉ trang này mới trả về bản đã lưu khi mở.
const APP_PATH = new URL('./', self.location).pathname;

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
  const navigate = request.mode === 'navigate';
  if (navigate && (url.pathname === APP_PATH || url.pathname === APP_PATH + 'index.html')) {
    // Mở app: dùng trang đã lưu (chạy cả khi không có mạng).
    event.respondWith(
      caches.match('./', { cacheName: PRECACHE }).then((cached) => cached || fetch(request)),
    );
    return;
  }
  // Mọi file khác, kể cả PDF phiếu in mở ở thẻ mới: trả đúng file đó (đã lưu thì dùng luôn, chưa có thì tải).
  event.respondWith(
    caches.match(request, { ignoreSearch: true }).then((cached) => {
      if (cached) return cached;
      return fetch(request)
        .then((response) => {
          if (response.ok && url.pathname.endsWith('.pdf')) {
            const copy = response.clone();
            caches.open(RUNTIME).then((cache) => cache.put(request, copy));
          }
          return response;
        })
        .catch((error) => {
          if (!navigate) throw error;
          return new Response(
            '<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">' +
              '<body style="font-family:-apple-system,sans-serif;padding:24px;line-height:1.5">' +
              '<h3>Chưa mở được file</h3><p>Máy đang không có mạng và file này chưa được lưu. Bật mạng rồi thử lại.</p></body>',
            { status: 503, headers: { 'Content-Type': 'text/html; charset=utf-8' } },
          );
        });
    }),
  );
});
