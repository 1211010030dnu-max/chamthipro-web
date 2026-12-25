// ChamThi Pro service worker (tự tạo bởi scripts/build-sw.mjs, không sửa tay).
const VERSION = "876aa3ea8e32";
const PRECACHE = 'ctp-precache-' + VERSION;
const RUNTIME = 'ctp-runtime';
const FILES = ["./","./assets/index-CMzfD8KA.css","./assets/index-DsWL1WNW.js","./assets/readerWorker-CpJmDYyl.js","./assets/worker-Bn8dTxcN.js","./icons/apple-touch-icon.png","./icons/icon-192.png","./icons/icon-512.png","./icons/icon-maskable-512.png","./icons/logo.svg","./index.html","./manifest.webmanifest","./mix/de-mau-tron-de.docx","./opencv/opencv.js","./previews/a3-2025-30-4.thumb.webp","./previews/bgd2025-12-4-6-toan.thumb.webp","./previews/bgd2025-12-4-6-toan__word1.thumb.webp","./previews/bgd2025-12-4.thumb.webp","./previews/bgd2025-12-4__duplex1.thumb.webp","./previews/bgd2025-15-2-4.thumb.webp","./previews/bgd2025-16-2-4.thumb.webp","./previews/bgd2025-18-4-6-khtn.thumb.webp","./previews/bgd2025-18-4-6-khtn__word1.thumb.webp","./previews/bgd2025-20-2.thumb.webp","./previews/bgd2025-20-2__a51.thumb.webp","./previews/bgd2025-20-4-4.thumb.webp","./previews/bgd2025-20-4-6.thumb.webp","./previews/bgd2025-20-4-6__word1.thumb.webp","./previews/bgd2025-22-3-6.thumb.webp","./previews/bgd2025-24-4-xahoi.thumb.webp","./previews/bgd2025-24-4-xahoi__a53.thumb.webp","./previews/bgd2025-24-4-xahoi__essay1.thumb.webp","./previews/bgd2025-24-4-xahoi__essay2.thumb.webp","./previews/bgd2025-24-4-xahoi__word4.thumb.webp","./previews/bgd2025-24-6.thumb.webp","./previews/bgd2025-24-6__a52.thumb.webp","./previews/bgd2025-24-6__essay1.thumb.webp","./previews/bgd2025-26-5-6.thumb.webp","./previews/bgd2025-28-2.thumb.webp","./previews/bgd2025-28-4.thumb.webp","./previews/bgd2025-28-4__essay1.thumb.webp","./previews/bgd2025-40-8-6-cv1239.thumb.webp","./previews/bgd2025-40-8-6-ma-de.thumb.webp","./previews/bgd2025-40-8-6-sbd6.thumb.webp","./previews/bgd2025-40-8-6-sbd6__guide1.thumb.webp","./previews/bgd2025-40-8-6.thumb.webp","./previews/bgd2025-40-8.thumb.webp","./previews/bgd2025-40-8__essay1.thumb.webp","./previews/index.json","./previews/phach2025-12-2.thumb.webp","./previews/phach2025-12-2__duplex1.thumb.webp","./previews/phach2025-12-4-6.thumb.webp","./previews/phach2025-12-4-6__alt1.thumb.webp","./previews/phach2025-12-4-6__alt2.thumb.webp","./previews/phach2025-16-3-sbd.thumb.webp","./previews/phach2025-16-3.thumb.webp","./previews/phach2025-18-4-6.thumb.webp","./previews/phach2025-20-4-4.thumb.webp","./previews/phach2025-20-4-4__duplex1.thumb.webp","./previews/phach2025-24-6-sbd.thumb.webp","./previews/phach2025-40-8-6-ma-de-4.thumb.webp","./previews/phach2025-40-8-6-sbd.thumb.webp","./previews/phach2025-40-8-6-sbd__a31.thumb.webp","./previews/phach2025-40-8-6.thumb.webp","./previews/phach2025-40-8-6__a32.thumb.webp","./previews/phach2025-40-8-6__duplex1.thumb.webp","./previews/word2025-24-4-6.thumb.webp","./previews/word2025-30-4-6.thumb.webp","./previews/word2025-40-4-6.thumb.webp","./previews/word2025-40.thumb.webp","./previews/word2025-phach-24-4.thumb.webp","./previews/word2025-phach-40.thumb.webp","./templates/bundle.json"];
// File nặng chỉ lưu khi dùng tới lần đầu.
const LAZY = new Set(["./essay/v1/decoder.onnx","./essay/v1/encoder.onnx","./essay/v1/vocab.txt","./ort/1.22.0/ort-wasm-simd-threaded.mjs","./ort/1.22.0/ort-wasm-simd-threaded.wasm","./ort/1.22.0/ort.wasm.min.js","./previews/a3-2025-30-4.p1.webp","./previews/a3-2025-30-4.p2.webp","./previews/bgd2025-12-4-6-toan.p1.webp","./previews/bgd2025-12-4-6-toan__word1.p1.webp","./previews/bgd2025-12-4.p1.webp","./previews/bgd2025-12-4__duplex1.p1.webp","./previews/bgd2025-12-4__duplex1.p2.webp","./previews/bgd2025-15-2-4.p1.webp","./previews/bgd2025-16-2-4.p1.webp","./previews/bgd2025-18-4-6-khtn.p1.webp","./previews/bgd2025-18-4-6-khtn__word1.p1.webp","./previews/bgd2025-20-2.p1.webp","./previews/bgd2025-20-2__a51.p1.webp","./previews/bgd2025-20-4-4.p1.webp","./previews/bgd2025-20-4-6.p1.webp","./previews/bgd2025-20-4-6__word1.p1.webp","./previews/bgd2025-22-3-6.p1.webp","./previews/bgd2025-24-4-xahoi.p1.webp","./previews/bgd2025-24-4-xahoi__a53.p1.webp","./previews/bgd2025-24-4-xahoi__essay1.p1.webp","./previews/bgd2025-24-4-xahoi__essay2.p1.webp","./previews/bgd2025-24-4-xahoi__word4.p1.webp","./previews/bgd2025-24-6.p1.webp","./previews/bgd2025-24-6__a52.p1.webp","./previews/bgd2025-24-6__essay1.p1.webp","./previews/bgd2025-26-5-6.p1.webp","./previews/bgd2025-28-2.p1.webp","./previews/bgd2025-28-4.p1.webp","./previews/bgd2025-28-4__essay1.p1.webp","./previews/bgd2025-40-8-6-cv1239.p1.webp","./previews/bgd2025-40-8-6-cv1239.p2.webp","./previews/bgd2025-40-8-6-ma-de.p1.webp","./previews/bgd2025-40-8-6-sbd6.p1.webp","./previews/bgd2025-40-8-6-sbd6__guide1.p1.webp","./previews/bgd2025-40-8-6-sbd6__guide1.p2.webp","./previews/bgd2025-40-8-6.p1.webp","./previews/bgd2025-40-8-6.p2.webp","./previews/bgd2025-40-8.p1.webp","./previews/bgd2025-40-8__essay1.p1.webp","./previews/phach2025-12-2.p1.webp","./previews/phach2025-12-2__duplex1.p1.webp","./previews/phach2025-12-2__duplex1.p2.webp","./previews/phach2025-12-4-6.p1.webp","./previews/phach2025-12-4-6__alt1.p1.webp","./previews/phach2025-12-4-6__alt2.p1.webp","./previews/phach2025-16-3-sbd.p1.webp","./previews/phach2025-16-3.p1.webp","./previews/phach2025-18-4-6.p1.webp","./previews/phach2025-20-4-4.p1.webp","./previews/phach2025-20-4-4__duplex1.p1.webp","./previews/phach2025-20-4-4__duplex1.p2.webp","./previews/phach2025-24-6-sbd.p1.webp","./previews/phach2025-40-8-6-ma-de-4.p1.webp","./previews/phach2025-40-8-6-ma-de-4.p2.webp","./previews/phach2025-40-8-6-sbd.p1.webp","./previews/phach2025-40-8-6-sbd__a31.p1.webp","./previews/phach2025-40-8-6-sbd__a31.p2.webp","./previews/phach2025-40-8-6.p1.webp","./previews/phach2025-40-8-6__a32.p1.webp","./previews/phach2025-40-8-6__a32.p2.webp","./previews/phach2025-40-8-6__duplex1.p1.webp","./previews/phach2025-40-8-6__duplex1.p2.webp","./previews/word2025-24-4-6.p1.webp","./previews/word2025-30-4-6.p1.webp","./previews/word2025-40-4-6.p1.webp","./previews/word2025-40.p1.webp","./previews/word2025-phach-24-4.p1.webp","./previews/word2025-phach-40.p1.webp","./templates/a3-2025-30-4.pdf","./templates/bgd2025-12-4-6-toan.pdf","./templates/bgd2025-12-4-6-toan__word1.pdf","./templates/bgd2025-12-4.pdf","./templates/bgd2025-12-4__duplex1.pdf","./templates/bgd2025-15-2-4.pdf","./templates/bgd2025-16-2-4.pdf","./templates/bgd2025-18-4-6-khtn.pdf","./templates/bgd2025-18-4-6-khtn__word1.pdf","./templates/bgd2025-20-2.pdf","./templates/bgd2025-20-2__a51.pdf","./templates/bgd2025-20-4-4.pdf","./templates/bgd2025-20-4-6.pdf","./templates/bgd2025-20-4-6__word1.pdf","./templates/bgd2025-22-3-6.pdf","./templates/bgd2025-24-4-xahoi.pdf","./templates/bgd2025-24-4-xahoi__a53.pdf","./templates/bgd2025-24-4-xahoi__essay1.pdf","./templates/bgd2025-24-4-xahoi__essay2.pdf","./templates/bgd2025-24-4-xahoi__word4.pdf","./templates/bgd2025-24-6.pdf","./templates/bgd2025-24-6__a52.pdf","./templates/bgd2025-24-6__essay1.pdf","./templates/bgd2025-26-5-6.pdf","./templates/bgd2025-28-2.pdf","./templates/bgd2025-28-4.pdf","./templates/bgd2025-28-4__essay1.pdf","./templates/bgd2025-40-8-6-cv1239.pdf","./templates/bgd2025-40-8-6-ma-de.pdf","./templates/bgd2025-40-8-6-sbd6.pdf","./templates/bgd2025-40-8-6-sbd6__guide1.pdf","./templates/bgd2025-40-8-6.pdf","./templates/bgd2025-40-8.pdf","./templates/bgd2025-40-8__essay1.pdf","./templates/phach2025-12-2.pdf","./templates/phach2025-12-2__duplex1.pdf","./templates/phach2025-12-4-6.pdf","./templates/phach2025-12-4-6__alt1.pdf","./templates/phach2025-12-4-6__alt2.pdf","./templates/phach2025-16-3-sbd.pdf","./templates/phach2025-16-3.pdf","./templates/phach2025-18-4-6.pdf","./templates/phach2025-20-4-4.pdf","./templates/phach2025-20-4-4__duplex1.pdf","./templates/phach2025-24-6-sbd.pdf","./templates/phach2025-40-8-6-ma-de-4.pdf","./templates/phach2025-40-8-6-sbd.pdf","./templates/phach2025-40-8-6-sbd__a31.pdf","./templates/phach2025-40-8-6.pdf","./templates/phach2025-40-8-6__a32.pdf","./templates/phach2025-40-8-6__duplex1.pdf","./templates/word2025-24-4-6.pdf","./templates/word2025-30-4-6.pdf","./templates/word2025-40-4-6.pdf","./templates/word2025-40.pdf","./templates/word2025-phach-24-4.pdf","./templates/word2025-phach-40.pdf"].map((f) => new URL(f, self.location).pathname));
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
      // Bỏ các file nặng của bản cũ (bộ đọc chữ, phiếu đã gỡ) để không chiếm chỗ.
      .then(() => caches.open(RUNTIME))
      .then((cache) => cache.keys().then((keys) => Promise.all(keys.filter((r) => !LAZY.has(new URL(r.url).pathname)).map((r) => cache.delete(r)))))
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
  // Mọi file khác, kể cả PDF phiếu in mở ở thẻ mới và ảnh lớn của phiếu: trả đúng file đó (đã lưu thì dùng luôn, chưa có thì tải).
  event.respondWith(
    caches.match(request, { ignoreSearch: true }).then((cached) => {
      if (cached) return cached;
      return fetch(request)
        .then((response) => {
          if (response.ok && LAZY.has(url.pathname)) {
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
