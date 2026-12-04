const SHELL_CACHE = "casa-cotas-shell-v4";
const DATA_CACHE = "casa-cotas-data-v4";
const DATA_CACHE_KEY = "./dados.enc.json";
const SHELL_FILES = [
  "./",
  "./index.html",
  "./style.css",
  "./app.js",
  "./manifest.webmanifest",
  "./icon-192.png",
  "./icon-512.png"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(SHELL_CACHE).then((cache) => cache.addAll(SHELL_FILES))
  );
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys
          .filter((k) => k !== SHELL_CACHE && k !== DATA_CACHE)
          .map((k) => caches.delete(k))
      )
    )
  );
  self.clients.claim();
});

self.addEventListener("fetch", (event) => {
  const url = new URL(event.request.url);
  if (event.request.method !== "GET" || url.origin !== self.location.origin) {
    return;
  }

  // Dados criptografados: sempre busca versão mais nova da rede e grava sob chave única
  // para funcionar offline sem acumular cópias antigas por causa de ?t=...
  if (url.pathname.endsWith("/dados.enc.json") || url.pathname.endsWith("dados.enc.json")) {
    event.respondWith(
      fetch(event.request, { cache: "no-store" })
        .then((resp) => {
          if (resp.ok) {
            const clone = resp.clone();
            caches.open(DATA_CACHE).then((c) => c.put(DATA_CACHE_KEY, clone));
          }
          return resp;
        })
        .catch(() => caches.match(DATA_CACHE_KEY))
    );
    return;
  }

  // Arquivos do app: rede primeiro com fallback em cache
  event.respondWith(
    fetch(event.request)
      .then((resp) => {
        if (resp.ok) {
          const clone = resp.clone();
          caches.open(SHELL_CACHE).then((c) => c.put(event.request, clone));
        }
        return resp;
      })
      .catch(() => caches.match(event.request))
  );
});
