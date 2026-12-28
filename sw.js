// permette di usare l'app anche senza internet
const CACHE = "conti-v1";
const FILE = ["./index.html", "./manifest.json", "./icon-192.png", "./icon-512.png",
  "https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js"];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILE)));
  self.skipWaiting();
});

// prima prova internet (così arrivano gli aggiornamenti), altrimenti usa la copia salvata
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET") return;
  e.respondWith(
    fetch(e.request).then(risposta => {
      if (risposta.ok) {
        const copia = risposta.clone();
        caches.open(CACHE).then(c => c.put(e.request, copia));
      }
      return risposta;
    }).catch(() => caches.match(e.request, { ignoreSearch: true })
      .then(r => r || caches.match("./index.html")))
  );
});
