// Service worker: permite instalar la app y abrirla sin conexión (muestra la última versión cargada)
const CACHE = 'lista-super-v53';
// Librerías de otros sitios (Supabase, mapa). Tienen la versión en el link, así que no cambian: se guardan aparte
const CDN_CACHE = 'lista-super-cdn';
const CDN_HOSTS = ['cdn.jsdelivr.net', 'cdnjs.cloudflare.com'];
const SHELL = ['./', './index.html', './styles.css', './app.js', './config.js', './manifest.webmanifest', './icon.svg', './icon-192.png', './icon-512.png', './badge.png'];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(SHELL.map((u) => new Request(u, { cache: 'reload' })))));
  self.skipWaiting();
});

self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== CACHE && k !== CDN_CACHE).map((k) => caches.delete(k)))));
  self.clients.claim();
});

// Avisos ("Mamá está en el súper"): llegan aunque la app esté cerrada
self.addEventListener('push', (e) => {
  let d = {};
  try { d = e.data.json(); } catch { d = { body: e.data?.text() }; }
  e.waitUntil(Promise.all([
    self.registration.showNotification(d.title || 'Lista del súper', {
      body: d.body || '',
      tag: d.tag,
      renotify: !!d.tag,
      icon: 'icon-192.png',
      badge: 'badge.png',
      data: { group: d.group, open: d.open },
    }),
    // Número en el ícono (en los celulares que lo permiten)
    d.badge != null && self.navigator.setAppBadge ? self.navigator.setAppBadge(d.badge).catch(() => {}) : null,
  ]));
});

// Tocar el aviso abre la app en esa lista (si ya estaba abierta, la trae adelante)
self.addEventListener('notificationclick', (e) => {
  e.notification.close();
  const group = e.notification.data?.group;
  const inbox = e.notification.data?.open === 'buzon'; // sugerencia nueva: abre el buzón
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then((list) => {
    const open = list[0];
    if (open) {
      if (inbox) open.postMessage({ openInbox: true });
      else if (group) open.postMessage({ openGroup: group });
      return open.focus();
    }
    return self.clients.openWindow(inbox ? './?buzon=1' : group ? `./?group=${group}` : './');
  }));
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
