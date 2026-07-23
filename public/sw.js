/* FiscChat — service worker minimaliste (cache-first, same-origin uniquement).
   L'application est 100 % locale : ce cache ne fait que la rendre disponible
   hors-ligne après le premier chargement. Aucune requête tierce n'est
   interceptée. */

const CACHE_NAME = "fiscchat-v1";

// Précache de la coquille applicative à l'installation.
self.addEventListener("install", (event) => {
  event.waitUntil(
    caches
      .open(CACHE_NAME)
      .then((cache) => cache.addAll(["./"]))
      .then(() => self.skipWaiting()),
  );
});

// Nettoyage des anciennes versions du cache à l'activation.
self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys
            .filter((key) => key !== CACHE_NAME)
            .map((key) => caches.delete(key)),
        ),
      )
      .then(() => self.clients.claim()),
  );
});

// Stratégie cache-first : on sert le cache s'il existe, sinon le réseau,
// puis on met en cache les réponses valides (GET same-origin uniquement).
self.addEventListener("fetch", (event) => {
  const { request } = event;

  if (request.method !== "GET") {
    return;
  }

  const url = new URL(request.url);
  if (url.origin !== self.location.origin) {
    return;
  }

  event.respondWith(
    caches.match(request, { ignoreSearch: true }).then((cached) => {
      if (cached) {
        return cached;
      }
      return fetch(request)
        .then((response) => {
          if (response.ok) {
            const copy = response.clone();
            caches
              .open(CACHE_NAME)
              .then((cache) => cache.put(request, copy));
          }
          return response;
        })
        .catch(() => {
          // Hors-ligne et non mis en cache : repli sur la coquille pour les
          // navigations (SPA monopage).
          if (request.mode === "navigate") {
            return caches.match("./");
          }
          return Response.error();
        });
    }),
  );
});
