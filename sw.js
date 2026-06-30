/* =====================================================================
   sw.js – Service Worker (PWA çevrimdışı önbellek)
   Uygulama kabuğunu (HTML/CSS/JS/veri) önbelleğe alır; internet
   olmadan da çalışmasını sağlar. Sürüm değişince eski önbellek silinir.
   NOT: Service Worker yalnızca http(s) üzerinde çalışır (file:// değil).
   ===================================================================== */
const CACHE = "fahrschule-tr-v1";
const ASSETS = [
  "./",
  "./index.html",
  "./arbeitsblatt.html",
  "./manifest.json",
  "./icon.svg",
  "./css/styles.css",
  "./js/storage.js",
  "./js/app.js",
  "./data/signs.js",
  "./data/vocab.js",
  "./data/questions.js"
];

self.addEventListener("install", (e) => {
  e.waitUntil(
    caches.open(CACHE).then((c) => c.addAll(ASSETS)).then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET") return;
  e.respondWith(
    caches.match(req).then((hit) => {
      if (hit) return hit;
      return fetch(req).then((res) => {
        // aynı kaynaktan gelen başarılı yanıtları önbelleğe ekle
        try {
          const url = new URL(req.url);
          if (url.origin === location.origin && res && res.status === 200) {
            const copy = res.clone();
            caches.open(CACHE).then((c) => c.put(req, copy));
          }
        } catch (_) {}
        return res;
      }).catch(() => caches.match("./index.html"));
    })
  );
});
