// Service worker: permite instalar la app y abrirla sin conexión (muestra la última versión cargada)
const CACHE = 'lista-super-v40';
// Librerías de otros sitios (Supabase, mapa). Tienen la versión en el link, así que no cambian: se guardan aparte
const CDN_CACHE = 'lista-super-cdn';
const CDN_HOSTS = ['cdn.jsdelivr.net', 'cdnjs.cloudflare.com'];
const SHELL = ['./', './index.html', './styles.css', './app.js', './config.js', './manifest.webmanifest', './icon.svg', './icon-192.png', './icon-512.png'];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(SHELL.map((u) => new Request(u, { cache: 'reload' })))));
  self.skipWaiting();
});

self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== CACHE && k !== CDN_CACHE).map((k) => caches.delete(k)))));
  self.clients.claim();
});

self.addEventListener('fetch', (e) => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET') return;

  // Librerías: primero lo guardado, si no está se baja y se guarda
  if (CDN_HOSTS.includes(url.host)) {
    e.respondWith(
      caches.match(e.request).then((hit) => hit || fetch(e.request).then((res) => {
        if (res.ok) {
          const copy = res.clone();
          caches.open(CDN_CACHE).then((c) => c.put(e.request, copy));
        }
        return res;
      }))
    );
    return;
  }

  // Archivos de la app: primero red (para tener siempre la última versión); si no hay señal
  // o tarda más de 4 segundos (señal débil en el súper), lo guardado. Las llamadas a Supabase no pasan por acá.
  if (url.origin !== location.origin || url.pathname.endsWith('version.json')) return;
  // no-cache: siempre pregunta al servidor si hay versión nueva (GitHub Pages guarda 10 min si no)
  const req = e.request.mode === 'navigate' ? new Request(url.href, { cache: 'no-cache' }) : new Request(e.request, { cache: 'no-cache' });
  const cached = () => caches.match(e.request, { ignoreSearch: true });
  const fromNet = fetch(req).then((res) => {
    const copy = res.clone();
    caches.open(CACHE).then((c) => c.put(e.request, copy));
    return res;
  });
  const slow = new Promise((r) => setTimeout(r, 4000)).then(cached).then((hit) => hit || fromNet);
  e.respondWith(Promise.race([fromNet, slow]).catch(() => cached()));
});
