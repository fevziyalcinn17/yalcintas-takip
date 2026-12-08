// Uygulama dosyalarını telefonda saklar; internet yokken de açılır.
const CACHE = "yalcintas-v4";
const FILES = ["./", "index.html", "config.js", "manifest.webmanifest", "icon-192.png", "icon-512.png", "apple-touch-icon.png"];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});

self.addEventListener("fetch", e => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  // Firebase veritabanı trafiğine karışma
  if (url.hostname.includes("googleapis.com") || url.hostname.includes("firebaseio.com")) return;
  const isApp = url.origin === location.origin;
  if (isApp) {
    // Önce internetten en güncelini al, olmazsa kayıtlı kopyayı kullan
    e.respondWith(fetch(req).then(r => { const c = r.clone(); caches.open(CACHE).then(x => x.put(req, c)); return r; }).catch(() => caches.match(req).then(r => r || caches.match("index.html"))));
  } else if (url.hostname === "www.gstatic.com" || url.hostname.includes("fonts.g")) {
    // Firebase ve yazı tipi dosyaları: kayıtlı kopya varsa onu kullan
    e.respondWith(caches.match(req).then(r => r || fetch(req).then(res => { const c = res.clone(); caches.open(CACHE).then(x => x.put(req, c)); return res; })));
  }
});
