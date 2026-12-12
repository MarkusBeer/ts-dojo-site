// Service Worker der Web-Demo: macht die Seite crossOriginIsolated, auch wenn der Webspace
// (z. B. GitHub Pages) keine eigenen Header erlaubt. Er setzt auf jede Antwort vom eigenen Ursprung
// COOP/COEP/CORP – dieselben Header wie vite.config.ts und electron/security.ts. Dann gibt es
// SharedArrayBuffer, und Strg+C stoppt auch Rechenschleifen sofort (src/engine/limits.ts).
// Idee wie coi-serviceworker (MIT, github.com/gzuidhof/coi-serviceworker), hier bewusst klein.
// Wird von build/demo-plugin.ts nur in die Web-Demo kopiert. Registrierung: coi-register.js.

self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (event) => event.waitUntil(self.clients.claim()));

self.addEventListener('fetch', (event) => {
  const req = event.request;
  // Fremde Ursprünge nicht anfassen (die Demo lädt keine; Links öffnen sich ohnehin extern).
  if (new URL(req.url).origin !== self.location.origin) return;
  // Bekannter Chrome-Fehler: solche Anfragen lassen sich nicht weiterreichen.
  if (req.cache === 'only-if-cached' && req.mode !== 'same-origin') return;
  event.respondWith(
    fetch(req).then((res) => {
      if (res.status === 0) return res;
      const headers = new Headers(res.headers);
      headers.set('Cross-Origin-Opener-Policy', 'same-origin');
      headers.set('Cross-Origin-Embedder-Policy', 'require-corp');
      headers.set('Cross-Origin-Resource-Policy', 'same-origin');
      return new Response(res.body, { status: res.status, statusText: res.statusText, headers });
    }),
  );
});
