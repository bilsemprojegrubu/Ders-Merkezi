// Önce internet (güncellemeler hemen gelsin), internet yoksa son kaydedilen kopya.
const AD = "dersmerkezi-3";
self.addEventListener("install", e => {
  e.waitUntil(fetch("index.html", { cache: "no-cache" }).then(r => r.text()).then(html => {
    const dosyalar = [...html.matchAll(/(?:src|href)="([\w\-./]+\.(?:js|css|png|webmanifest))"/g)].map(m => m[1]);
    return caches.open(AD).then(c => c.addAll(["./", "index.html", "ikon/elmas.svg", ...new Set(dosyalar)]));
  }).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x !== AD).map(x => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET" || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(fetch(e.request.url, { cache: "no-cache" }).then(r => { // tarayıcının 10 dakikalık kopyasını atla
    if (r.ok) { const kopya = r.clone(); caches.open(AD).then(c => c.put(e.request, kopya)); }
    return r;
  }).catch(() => caches.match(e.request, { ignoreSearch: true })));
});
