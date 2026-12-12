// Registriert den Service Worker der Web-Demo (coi-sw.js) und lädt die Seite einmal neu, sobald er
// aktiv ist – erst ab dann ist sie crossOriginIsolated. Läuft vor dem App-Code (klassisches
// <script> im <head>, von build/demo-plugin.ts eingefügt). Ohne Service Worker (privates Fenster,
// http, alter Browser) läuft die Demo trotzdem; Strg+C greift dann über die 2-s-Rechengrenze.
(function () {
  var KEY = 'bash-dojo-demo:coi-reload';
  var storage;
  try {
    storage = window.sessionStorage;
  } catch (e) {
    storage = null;
  }
  if (window.crossOriginIsolated) {
    if (storage) storage.removeItem(KEY);
    return;
  }
  if (!window.isSecureContext || !('serviceWorker' in navigator)) return;
  navigator.serviceWorker
    .register('./coi-sw.js')
    .then(function () {
      return navigator.serviceWorker.ready;
    })
    .then(function () {
      // Nur einmal pro Tab neu laden – falls der Browser die Header trotzdem nicht übernimmt,
      // entsteht so keine Endlosschleife.
      if (!storage || storage.getItem(KEY)) return;
      storage.setItem(KEY, '1');
      window.location.reload();
    })
    .catch(function (e) {
      console.warn('bash-dojo: Service Worker nicht verfügbar', e);
    });
})();
