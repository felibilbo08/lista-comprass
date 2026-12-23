import { createClient } from 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.45.4/+esm';
import { SUPABASE_URL, SUPABASE_ANON_KEY } from './config.js';

// ───────────── Íconos de línea (toman el color del texto) ─────────────
const ICON_PATHS = {
  cart: '<circle cx="9" cy="20" r="1.4"/><circle cx="18" cy="20" r="1.4"/><path d="M2 3h3l2.6 12.2a1 1 0 0 0 1 .8h9.7a1 1 0 0 0 1-.8L21 7H6"/>',
  map: '<path d="M9 4 3 6v14l6-2 6 2 6-2V4l-6 2-6-2z"/><path d="M9 4v14M15 6v14"/>',
  tag: '<path d="M3 12V4a1 1 0 0 1 1-1h8l9 9-9 9z"/><circle cx="7.5" cy="7.5" r="1.4"/>',
  settings: '<path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"/><circle cx="12" cy="12" r="3"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
  moon: '<path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z"/>',
  phone: '<rect x="7" y="2" width="10" height="20" rx="2"/><path d="M11 18h2"/>',
  send: '<path d="M22 2 11 13"/><path d="M22 2 15 22l-4-9-9-4z"/>',
  note: '<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/>',
  x: '<path d="M18 6 6 18M6 6l12 12"/>',
  check: '<path d="M20 6 9 17l-5-5"/>',
  checkCircle: '<circle cx="12" cy="12" r="9"/><path d="m8 12 3 3 5-6"/>',
  back: '<path d="M19 12H5M12 19l-7-7 7-7"/>',
  pin: '<path d="M12 22s7-6.2 7-12a7 7 0 0 0-14 0c0 5.8 7 12 7 12z"/><circle cx="12" cy="10" r="2.5"/>',
  locate: '<circle cx="12" cy="12" r="7"/><circle cx="12" cy="12" r="2"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3"/>',
  alert: '<path d="M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z"/><path d="M12 9v4M12 17h.01"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  card: '<rect x="2" y="5" width="20" height="14" rx="2"/><path d="M2 10h20"/>',
  star: '<path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1 6.2L12 17.3l-5.5 2.9 1-6.2L3 9.6l6.2-.9z"/>',
  download: '<path d="M12 3v12M7 10l5 5 5-5M5 21h14"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
  eye: '<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
  eyeOff: '<path d="M3 3l18 18"/><path d="M10.6 5.1A10 10 0 0 1 12 5c6.4 0 10 7 10 7a17 17 0 0 1-3 3.9M6.6 6.6C3.9 8.4 2 12 2 12s3.6 7 10 7a9.6 9.6 0 0 0 5.4-1.6"/><path d="M9.9 9.9a3 3 0 0 0 4.2 4.2"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  trash: '<path d="M4 7h16M10 11v6M14 11v6"/><path d="M6 7l1 13h10l1-13M9 7V4h6v3"/>',
  undo: '<path d="M9 14 4 9l5-5"/><path d="M4 9h10.5a5.5 5.5 0 0 1 0 11H11"/>',
  history: '<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/><path d="M12 7v5l3 2"/>',
  cloudOff: '<path d="M3 3l18 18"/><path d="M8.5 8.6A5 5 0 0 0 7 18h10c.6 0 1.2-.1 1.7-.3M11 6.1a5.5 5.5 0 0 1 6.6 4A3.8 3.8 0 0 1 21 14c0 .9-.3 1.7-.8 2.3"/>',
  refresh: '<path d="M20 11a8 8 0 0 0-14.6-4.4L4 8"/><path d="M4 3v5h5"/><path d="M4 13a8 8 0 0 0 14.6 4.4L20 16"/><path d="M20 21v-5h-5"/>',
  users: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0"/><path d="M16 4.5a3.5 3.5 0 0 1 0 7M18 14a6.5 6.5 0 0 1 3.5 6"/>',
  sort: '<path d="M7 4v16M3 8l4-4 4 4M17 20V4M13 16l4 4 4-4"/>',
  grip: '<path d="M4 8h16M4 12h16M4 16h16"/>',
  mic: '<rect x="9" y="2" width="6" height="12" rx="3"/><path d="M5 10a7 7 0 0 0 14 0M12 17v4M8 21h8"/>',
  chevron: '<path d="m9 5 7 7-7 7"/>',
  logout: '<path d="M14 4H6a1 1 0 0 0-1 1v14a1 1 0 0 0 1 1h8"/><path d="M10 12h11M17 8l4 4-4 4"/>',
  lock: '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
  list: '<rect x="4" y="4" width="16" height="17" rx="2"/><path d="M9 2.5h6v3H9zM8 11h8M8 15.5h5"/>',
  text: '<path d="M3 19 8.5 5 14 19M5 14h7"/><path d="M15.5 19 18.5 11.5 21.5 19M16.6 16.5h3.8"/>',
  camera: '<path d="M4 8h3l2-3h6l2 3h3a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1z"/><circle cx="12" cy="13.5" r="3.5"/>',
  bell: '<path d="M6 16v-5a6 6 0 0 1 12 0v5l2 2H4z"/><path d="M10 21a2 2 0 0 0 4 0"/>',
  user: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
  bulb: '<path d="M9 18h6M10 21h4"/><path d="M12 3a6 6 0 0 0-3.5 10.9c.6.4 1 1.1 1 1.8V16h5v-.3c0-.7.4-1.4 1-1.8A6 6 0 0 0 12 3z"/>',
  chat: '<path d="M4 5h16a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H9l-5 4V6a1 1 0 0 1 1-1z"/><path d="M8 10h8M8 13h5"/>',
  inbox: '<path d="M3 13h5l1.5 3h5L16 13h5"/><path d="M5.5 5h13L21 13v6a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1v-6z"/>',
  more: '<circle cx="12" cy="5" r="1.3" fill="currentColor"/><circle cx="12" cy="12" r="1.3" fill="currentColor"/><circle cx="12" cy="19" r="1.3" fill="currentColor"/>',
  // Categorías
  leaf: '<path d="M5 19C5 11 10 5 20 4c-1 10-7 15-15 15z"/><path d="M5 19l8-8"/>',
  meat: '<path d="M15 4c3.5.5 6 3.5 5 8-1 5-6 8-11 8-3 0-5-1.5-5-4 0-3 3-4 4-6.5S9 5 11 4.3 13.5 3.8 15 4z"/><circle cx="14.5" cy="10" r="2.2"/>',
  milk: '<path d="M8 2h8v3l2 4v13H6V9l2-4z"/><path d="M6 9h12M8 5h8"/>',
  bread: '<path d="M5 20v-9a3.5 3.5 0 0 1 0-7h14a3.5 3.5 0 0 1 0 7v9z"/><path d="M9 8v3M12 8v3M15 8v3"/>',
  can: '<path d="M6 5h12v15a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1z"/><path d="M5 3h14M6 10h12M6 16h12"/>',
  bottle: '<path d="M10 2h4v4l2 3v12a1 1 0 0 1-1 1H9a1 1 0 0 1-1-1V9l2-3z"/><path d="M8 13h8"/>',
  snow: '<path d="M12 2v20M3.3 7l17.4 10M3.3 17 20.7 7"/><path d="m9 4 3 2 3-2M9 20l3-2 3 2"/>',
  sparkle: '<path d="M11 3l1.8 4.7 4.7 1.8-4.7 1.8L11 16l-1.8-4.7L4.5 9.5l4.7-1.8z"/><path d="M19 14l.7 1.8 1.8.7-1.8.7L19 19l-.7-1.8-1.8-.7 1.8-.7z"/>',
  soap: '<path d="M7 11h10v9a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2z"/><path d="M10 11V8h4v3M12 8V4h4"/>',
  bag: '<path d="M5 8h14l-1 13H6z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/>',
  // Para las categorías propias
  paw: '<circle cx="5.5" cy="11" r="2"/><circle cx="9" cy="6.5" r="2"/><circle cx="15" cy="6.5" r="2"/><circle cx="18.5" cy="11" r="2"/><path d="M12 12c-3 0-6 4-6 6.5C6 20 7.2 21 8.7 21c1.3 0 2.1-.8 3.3-.8s2 .8 3.3.8c1.5 0 2.7-1 2.7-2.5C18 16 15 12 12 12z"/>',
  pill: '<path d="M10.5 20.5a5 5 0 0 1-7-7l7-7a5 5 0 0 1 7 7z"/><path d="m8.5 8.5 7 7"/>',
  baby: '<circle cx="12" cy="9" r="5"/><path d="M10 8.5h.01M14 8.5h.01M10.5 11a2 2 0 0 0 3 0"/><path d="M6 21a6 6 0 0 1 12 0"/>',
  gift: '<rect x="3" y="8" width="18" height="4" rx="1"/><path d="M5 12v9h14v-9M12 8v13"/><path d="M12 8C10 8 7 7.5 7 5.5S9.5 3 12 8zM12 8c2 0 5-.5 5-2.5S14.5 3 12 8z"/>',
  home: '<path d="M3 11 12 4l9 7"/><path d="M5 10v10h14V10"/><path d="M10 20v-5h4v5"/>',
  coffee: '<path d="M4 9h13v5a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5z"/><path d="M17 11h1.5a2.5 2.5 0 0 1 0 5H17M8 3v3M12 3v3"/>',
  fish: '<path d="M3 12s4-6 10-6c4 0 7 3 8 6-1 3-4 6-8 6-6 0-10-6-10-6z"/><path d="M3 12 1 9v6z"/><circle cx="16" cy="11" r="1"/>',
  cake: '<path d="M4 21h16v-8H4z"/><path d="M4 16c2 0 2-1.5 4-1.5s2 1.5 4 1.5 2-1.5 4-1.5 2 1.5 4 1.5M12 13V9M12 5.5v.01"/>',
  heart: '<path d="M12 20s-8-4.8-8-10.5A4.5 4.5 0 0 1 12 7a4.5 4.5 0 0 1 8 2.5C20 15.2 12 20 12 20z"/>',
  book: '<path d="M4 5a2 2 0 0 1 2-2h14v16H6a2 2 0 0 0-2 2z"/><path d="M4 21a2 2 0 0 1 2-2h14"/>',
  shirt: '<path d="M8 3 3 6l2 4 2-1v12h10V9l2 1 2-4-5-3a4 4 0 0 1-8 0z"/>',
  wine: '<path d="M8 3h8l-.5 6a3.5 3.5 0 0 1-7 0z"/><path d="M12 12.5V20M8.5 21h7"/>',
};
// Íconos que se pueden elegir para una categoría nueva
const CUSTOM_ICONS = ['paw', 'pill', 'baby', 'gift', 'home', 'coffee', 'fish', 'cake', 'wine', 'heart', 'book', 'shirt', 'leaf', 'meat', 'milk', 'bread', 'can', 'bottle', 'snow', 'sparkle', 'soap', 'star', 'tag', 'bag'];
const icon = (name, size = 18) =>
  `<svg class="ic" viewBox="0 0 24 24" width="${size}" height="${size}" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICON_PATHS[name] || ''}</svg>`;

// emoji: solo para el mensaje de WhatsApp; svg: el ícono de la app
const CATEGORIES = [
  { name: 'Verdulería', emoji: '🥬', svg: 'leaf' },
  { name: 'Carnicería', emoji: '🥩', svg: 'meat' },
  { name: 'Lácteos', emoji: '🧀', svg: 'milk' },
  { name: 'Panadería', emoji: '🥖', svg: 'bread' },
  { name: 'Almacén', emoji: '🥫', svg: 'can' },
  { name: 'Bebidas', emoji: '🥤', svg: 'bottle' },
  { name: 'Congelados', emoji: '🧊', svg: 'snow' },
  { name: 'Limpieza', emoji: '🧽', svg: 'sparkle' },
  { name: 'Higiene', emoji: '🧴', svg: 'soap' },
  { name: 'Otros', emoji: '🛒', svg: 'bag' },
];
// Las categorías en el orden en que la familia recorre el súper (las que no están en el orden guardado van al final)
function orderedCategories() {
  const order = state.group?.category_order || [];
  const rank = (name) => {
    const i = order.indexOf(name);
    // Sin orden guardado: las propias van antes de "Otros"
    const base = allCats().findIndex((c) => c.name === name);
    return i === -1 ? 100 + (name === 'Otros' ? 99 : base) : i;
  };
  return allCats().sort((a, b) => rank(a.name) - rank(b.name));
}
// Las de siempre + las que creó la familia en esta lista ("Mascotas")
const allCats = () => [
  ...CATEGORIES,
  ...(state.group?.custom_categories || []).map((c) => ({ name: c.name, svg: c.svg, emoji: '🔹', custom: true })),
];
const isCategory = (name) => allCats().some((c) => c.name === name);
const catIcon = (name, size = 16) => icon(allCats().find((c) => c.name === name)?.svg ?? 'bag', size);
// Subir este número (y el de version.json) en cada publicación
const APP_VERSION = 57;

const categoryOf = (item) => (isCategory(item.category) ? item.category : 'Otros');

const app = document.getElementById('app');
const state = { session: null, profile: null, groups: [], group: null, items: [], members: [], channel: null, authMode: 'login', filter: 'Todas', tab: 'list',
  promos: null, isAdmin: false, promoDay: new Date().getDay(), history: [], shopMode: false };

// Productos borrados que todavía se pueden "Deshacer" (se borran de verdad a los 5 segundos)
const pendingDeletes = new Set();
const visibleItems = () => state.items.filter((i) => !pendingDeletes.has(i.id));

// ───────────── Utilidades ─────────────
const store = {
  get(k) { try { return localStorage.getItem(k); } catch { return null; } },
  set(k, v) { try { v == null ? localStorage.removeItem(k) : localStorage.setItem(k, v); } catch {} },
};

// Preferencias de este celular que se prenden y apagan en Ajustes (prendidas salvo que se apaguen)
const pref = (k) => store.get(`pref:${k}`) !== 'off';
const setPref = (k, on) => store.set(`pref:${k}`, on ? null : 'off');

const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

const uid = () => state.session?.user?.id;

const nameOf = (id) => (id === uid() ? 'vos' : state.members.find((m) => m.id === id)?.name ?? 'alguien');

function debounce(fn, ms) {
  let t;
  return () => { clearTimeout(t); t = setTimeout(fn, ms); };
}

// ───────────── Sin señal ─────────────
// Lo último que se bajó de cada lista queda guardado en el celular (claves "c:..."), y los cambios
// hechos sin conexión esperan en una cola ("outbox") hasta que vuelve la señal.
const cacheGet = (k) => {
  try { return JSON.parse(store.get(`c:${k}`)); } catch { return null; }
};
const cacheSet = (k, v) => store.set(`c:${k}`, JSON.stringify(v));
function clearLocalData() {
  try {
    Object.keys(localStorage).filter((k) => k.startsWith('c:')).forEach((k) => localStorage.removeItem(k));
  } catch {}
  outbox = [];
  saveOutbox();
}

const isNetworkError = (error) => !navigator.onLine || /fetch|network|load failed|timeout/i.test(error?.message || String(error || ''));
const newId = () => crypto.randomUUID?.() ?? 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (c) => {
  const r = (Math.random() * 16) | 0;
  return (c === 'x' ? r : (r & 0x3) | 0x8).toString(16);
});

let outbox = (() => {
  try { return JSON.parse(store.get('outbox')) || []; } catch { return []; }
})();
let netDown = false;
let syncing = false;
function saveOutbox() {
  store.set('outbox', outbox.length ? JSON.stringify(outbox) : null);
}

async function runOp(op) {
  if (op.op === 'insert') {
    const { error } = await sb.from('items').insert(op.row);
    return error?.code === '23505' ? null : error; // ya se había subido
  }
  if (op.op === 'update') return (await sb.from('items').update(op.changes).eq('id', op.id)).error;
  if (op.op === 'delete') return (await sb.from('items').delete().in('id', op.ids)).error;
  if (op.op === 'favorite') return (await sb.rpc('set_favorite', { p_group: op.group, p_name: op.name, p_fav: op.fav })).error;
  return null;
}

// Sube los cambios pendientes en orden. Si no hay señal, frena y reintenta más tarde.
async function sync() {
  if (syncing || !outbox.length || !state.session) return renderNet();
  syncing = true;
  let synced = false;
  try {
    while (outbox.length) {
      let error;
      try {
        error = await runOp(outbox[0]);
      } catch (e) {
        error = e;
      }
      if (error && isNetworkError(error)) {
        netDown = true;
        break;
      }
      if (error) fail(error); // error de verdad (no de señal): se descarta ese cambio
      netDown = false;
      outbox.shift();
      saveOutbox();
      synced = true;
    }
  } finally {
    syncing = false;
  }
  renderNet();
  if (!outbox.length) flushAdds(); // los avisos de "agregó…" salen cuando ya está todo subido
  if (synced && state.group) {
    loadItems();
    loadHistory();
    refreshPurchases();
  }
}

function queue(op) {
  outbox.push(op);
  saveOutbox();
  sync();
}

// Aplica sobre lo que vino del servidor los cambios que todavía no se subieron
function withPending(items, gid) {
  let list = [...items];
  for (const op of outbox) {
    if (op.op === 'insert' && op.row.group_id === gid && !list.some((i) => i.id === op.row.id)) list.push({ ...op.local });
    if (op.op === 'update') list = list.map((i) => (i.id === op.id ? { ...i, ...op.local } : i));
    if (op.op === 'delete') list = list.filter((i) => !op.ids.includes(i.id));
  }
  return list;
}

// Cartelito arriba: "Sin conexión" o "Sincronizando…"
function renderNet() {
  let el = document.getElementById('net');
  if (!el) {
    el = document.createElement('div');
    el.id = 'net';
    el.className = 'net';
    document.body.append(el);
  }
  const offline = !navigator.onLine || netDown;
  const pending = outbox.length;
  el.hidden = !state.session || (!offline && !pending);
  el.innerHTML = offline
    ? `${icon('cloudOff', 15)} Sin conexión${pending ? ` · ${pending} sin subir` : ''}`
    : `${icon('refresh', 15)} Sincronizando…`;
}

window.addEventListener('online', () => {
  netDown = false;
  sync();
  if (state.group) {
    loadItems();
    loadMembers();
  }
});
window.addEventListener('offline', renderNet);
setInterval(() => outbox.length && sync(), 15000);

// ───────────── Avisos al celular ─────────────
// Cada celular que los activa queda anotado en push_subs; la función "avisar" de Supabase los manda.
const VAPID_PUBLIC = 'BFVAyosJC7Bcn1kQBzKhHLs9bMi-6Op7afJ1dFu0uWgIWqZLqZ5FgZGsf0AwhbJQIkGkiWs6w9L29F6cXqoi_o8';
const pushSupported = () => 'serviceWorker' in navigator && 'PushManager' in window && 'Notification' in window;
const pushOn = (k) => store.get(`push:${k}`) === '1' && pushSupported() && Notification.permission === 'granted';
const b64uBytes = (s) => Uint8Array.from(atob(s.replace(/-/g, '+').replace(/_/g, '/') + '='.repeat((4 - (s.length % 4)) % 4)), (c) => c.charCodeAt(0));

async function savePushSub() {
  const shop = pushOn('shop');
  const adds = pushOn('adds');
  const feedback = state.isAdmin && pushOn('fb'); // solo el administrador: "llegó una sugerencia"
  const reg = await navigator.serviceWorker.ready;
  let sub = await reg.pushManager.getSubscription();
  if (!shop && !adds && !feedback) {
    if (sub) await sb.from('push_subs').delete().eq('endpoint', sub.endpoint);
    return;
  }
  if (!sub) sub = await reg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: b64uBytes(VAPID_PUBLIC) });
  const j = sub.toJSON();
  const { error } = await sb.from('push_subs').upsert({ endpoint: j.endpoint, user_id: uid(), p256dh: j.keys.p256dh, auth: j.keys.auth, shop, adds, feedback });
  if (error) throw error;
}

// Al entrar se vuelve a anotar el celular (la suscripción puede cambiar sola)
function refreshPushSub() {
  if (pushOn('shop') || pushOn('adds') || pushOn('fb')) savePushSub().catch(() => {});
}

// Al cerrar sesión, ese celular deja de recibir los avisos de esa cuenta
async function dropPushSub() {
  try {
    const sub = await (await navigator.serviceWorker?.getRegistration())?.pushManager?.getSubscription();
    if (sub) {
      await sb.from('push_subs').delete().eq('endpoint', sub.endpoint);
      await sub.unsubscribe();
    }
  } catch {}
  store.set('push:shop', null);
  store.set('push:adds', null);
  store.set('push:fb', null);
}

async function togglePush(key, on, el) {
  if (on) {
    if (!pushSupported()) {
      el.checked = false;
      return toast(isIOS && !isStandalone ? 'Primero instalá la app: Compartir → "Agregar a inicio"' : 'Este celular no permite avisos');
    }
    if ((await Notification.requestPermission()) !== 'granted') {
      el.checked = false;
      return toast('Los avisos están bloqueados: activalos para esta app en los ajustes del celular');
    }
  }
  store.set(`push:${key}`, on ? '1' : null);
  try {
    await savePushSub();
  } catch (e) {
    store.set(`push:${key}`, on ? null : '1');
    el.checked = !on;
    fail(isNetworkError(e) ? offlineError : e);
  }
}

// keepalive: el aviso sale aunque la app se cierre justo después
function callAvisar(body) {
  const token = state.session?.access_token;
  if (!token) return;
  fetch(`${SUPABASE_URL}/functions/v1/avisar`, {
    method: 'POST',
    keepalive: true,
    headers: { 'Content-Type': 'application/json', apikey: SUPABASE_ANON_KEY, Authorization: `Bearer ${token}` },
    body: JSON.stringify(body),
  }).catch(() => {});
}

// "Mamá está en el súper": como mucho uno cada media hora por lista
function notifyShopping() {
  const gid = state.group?.id;
  if (!gid || state.members.length < 2) return;
  const key = `shopNotified:${gid}`;
  if (Date.now() - Number(store.get(key) || 0) < 30 * 60000) return;
  store.set(key, String(Date.now()));
  callAvisar({ group_id: gid, kind: 'shop' });
}

// "Mamá agregó leche, pan y 2 más": se juntan las cosas y sale un solo aviso a los 20 segundos de la última
let addBuffer = { gid: null, names: [] };
function flushAdds() {
  const { gid, names } = addBuffer;
  if (!gid || !names.length || !navigator.onLine || netDown || outbox.length) return;
  addBuffer = { gid: null, names: [] };
  // Lo que se borró enseguida (un error al escribir) no se avisa
  const still = state.group?.id === gid ? names.filter((n) => isPending(n)) : names;
  if (still.length) callAvisar({ group_id: gid, kind: 'add', names: still });
}
const flushAddsSoon = debounce(flushAdds, 20000);
function noteAdded(name) {
  const gid = state.group?.id;
  if (!gid || state.members.length < 2) return;
  if (addBuffer.gid !== gid) {
    flushAdds();
    addBuffer = { gid, names: [] };
  }
  addBuffer.names.push(name);
  flushAddsSoon();
}

// Número en el ícono de la app: lo que falta comprar sumando todas las listas
function updateBadge() {
  if (!('setAppBadge' in navigator) || !state.session) return;
  const cur = state.group?.id;
  let n = state.groups.reduce((s, g) => s + (g.id === cur ? 0 : g.items?.[0]?.count ?? 0), 0);
  if (cur) n += visibleItems().filter((i) => !i.checked).length;
  (n ? navigator.setAppBadge(n) : navigator.clearAppBadge()).catch(() => {});
}

// Tocar un aviso con la app abierta: el service worker pide abrir esa lista
navigator.serviceWorker?.addEventListener('message', (e) => {
  if (e.data?.openInbox && state.session && state.isAdmin) {
    goToTab('settings');
    return openInbox();
  }
  const gid = e.data?.openGroup;
  if (!gid || !state.session || !state.groups.some((g) => g.id === gid)) return;
  if (state.tab !== 'list') {
    state.group = state.groups.find((g) => g.id === gid);
    goToTab('list');
  } else if (state.group?.id !== gid) openGroup(gid);
});

// action opcional: { label, onClick } — p. ej. "Deshacer"
function toast(msg, action) {
  document.querySelectorAll('.toast').forEach((t) => t.remove());
  const el = document.createElement('div');
  el.className = 'toast';
  el.append(document.createTextNode(msg));
  if (action) {
    const btn = document.createElement('button');
    btn.className = 'toast-action';
    btn.textContent = action.label;
    btn.onclick = () => {
      action.onClick();
      el.remove();
    };
    el.append(btn);
  }
  document.body.append(el);
  setTimeout(() => el.remove(), action ? 5000 : 2800);
}

// Ventana propia que sube desde abajo, en lugar de prompt()/confirm() del navegador.
// Devuelve el texto escrito (si hay input), true (si no hay input) o null si se cancela.
// extra: botón adicional { label, value } — p. ej. "Quitar nota" que devuelve ''.
function sheet({ title, message, input, confirmText = 'Aceptar', cancelText = 'Cancelar', danger = false, extra }) {
  return new Promise((resolve) => {
    const wrap = document.createElement('div');
    wrap.className = 'sheet-backdrop';
    wrap.innerHTML = `
      <form class="sheet" role="dialog" aria-modal="true" aria-label="${esc(title)}">
        <h2>${esc(title)}</h2>
        ${message ? `<p class="muted">${esc(message)}</p>` : ''}
        ${input ? `<input name="field" type="${input.type || 'text'}" ${input.minlength ? `minlength="${input.minlength}" required` : ''} maxlength="${input.maxlength || 200}" ${input.inputmode ? `inputmode="${input.inputmode}"` : ''} placeholder="${esc(input.placeholder || '')}" value="${esc(input.value || '')}" ${input.readonly ? 'readonly' : ''} autocomplete="off">` : ''}
        <div class="sheet-actions">
          ${extra ? `<button type="button" class="btn" data-extra>${esc(extra.label)}</button>` : ''}
          <button type="button" class="btn" data-cancel>${esc(cancelText)}</button>
          <button class="btn ${danger ? 'danger' : 'primary'}">${esc(confirmText)}</button>
        </div>
      </form>`;

    const onKey = (e) => {
      if (e.key === 'Escape') close(null);
    };
    function close(value) {
      document.removeEventListener('keydown', onKey);
      wrap.classList.add('closing');
      setTimeout(() => wrap.remove(), 150);
      resolve(value);
    }
    document.addEventListener('keydown', onKey);
    wrap.addEventListener('click', (e) => {
      if (e.target === wrap) close(null);
    });
    wrap.querySelector('[data-cancel]').onclick = () => close(null);
    wrap.querySelector('[data-extra]')?.addEventListener('click', () => close(extra.value));

    const form = wrap.querySelector('form');
    form.onsubmit = (e) => {
      e.preventDefault();
      close(input ? form.elements.field.value : true);
    };
    document.body.append(wrap);
    const field = form.elements.field;
    if (field) {
      field.focus();
      if (input.readonly) field.select();
      else field.setSelectionRange(field.value.length, field.value.length);
    }
  });
}

// ───────────── Tema claro / oscuro ─────────────
const THEMES = [
  { key: 'light', icon: icon('sun'), label: 'Claro' },
  { key: 'dark', icon: icon('moon'), label: 'Oscuro' },
  { key: 'auto', icon: icon('phone'), label: 'Automático' },
];
const darkQuery = matchMedia('(prefers-color-scheme: dark)');

function applyTheme(theme) {
  if (theme === 'light' || theme === 'dark') document.documentElement.dataset.theme = theme;
  else delete document.documentElement.dataset.theme;
  const dark = theme === 'dark' || (theme !== 'light' && darkQuery.matches);
  // Barra del celular: verde en claro, oscura en oscuro
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', dark ? '#0d1310' : '#16a34a');
}
const currentTheme = () => store.get('theme') || 'auto';
applyTheme(currentTheme());
darkQuery.addEventListener?.('change', () => applyTheme(currentTheme()));

function setTheme(theme) {
  store.set('theme', theme === 'auto' ? null : theme);
  applyTheme(theme);
  document.querySelectorAll('[data-theme-opt]').forEach((b) => b.classList.toggle('active', b.dataset.themeOpt === theme));
}

// ───────────── Tamaño de letra ─────────────
const FONT_SIZES = [['small', 'Chica', 13], ['normal', 'Normal', 16], ['large', 'Grande', 20]];
const currentFont = () => store.get('fontSize') || 'normal';
function applyFont(size) {
  if (size === 'normal') delete document.documentElement.dataset.font;
  else document.documentElement.dataset.font = size;
}
applyFont(currentFont());

const ERRORS = {
  'Invalid login credentials': 'Email o contraseña incorrectos',
  'Email not confirmed': 'Todavía no confirmaste tu email. Revisá tu casilla.',
  'User already registered': 'Ya existe una cuenta con ese email',
  'New password should be different from the old password.': 'Tiene que ser distinta a la anterior',
  'Password should be at least 6 characters.': 'Tiene que tener al menos 6 caracteres',
  'Auth session missing!': 'Se cerró tu sesión. Salí y volvé a entrar.',
};
function fail(error) {
  console.error(error);
  toast(ERRORS[error?.message] || error?.message || 'Algo salió mal');
}

// ───────────── Arranque ─────────────
if (SUPABASE_URL.includes('TU-PROYECTO') || SUPABASE_ANON_KEY.includes('TU-ANON-KEY')) {
  app.innerHTML = `
    <div class="card center">
      <h2>Falta configurar</h2>
      <p>Completá <code>config.js</code> con la URL y la clave <em>anon</em> de tu proyecto de Supabase (ver README.md).</p>
    </div>`;
  throw new Error('config.js sin completar');
}

const sb = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

// Link de invitación: ?join=CODIGO (se guarda por si primero hay que iniciar sesión)
const urlParams = new URLSearchParams(location.search);
const joinParam = urlParams.get('join');
if (joinParam) store.set('pendingJoin', joinParam.toUpperCase());
// Texto compartido desde otra app (WhatsApp → Compartir → Súper) y atajos del ícono ("Agregar", "Modo súper")
const sharedText = ['title', 'text', 'url'].map((k) => urlParams.get(k)).filter(Boolean).join('\n');
const isShare = ['share', 'title', 'text', 'url'].some((k) => urlParams.has(k));
if (sharedText) store.set('pendingShare', sharedText);
if (urlParams.get('action')) store.set('pendingAction', urlParams.get('action'));
// Tocar un aviso abre esa lista
if (urlParams.get('group')) store.set('lastGroup', urlParams.get('group'));
let openInboxAtStart = urlParams.has('buzon'); // aviso de sugerencia nueva (administrador)
// Llegó desde el link viejo (felibilbo08.github.io): se avisa una sola vez que hay que reinstalar
if (urlParams.has('mudanza') && !store.get('movedSeen')) store.set('movedNotice', '1');
if (joinParam || isShare || urlParams.has('action') || urlParams.has('group') || openInboxAtStart || urlParams.has('mudanza')) history.replaceState(null, '', location.pathname.replace(/index\.html$/, ''));

let currentUid; // undefined hasta el primer evento, así siempre se renderiza algo
sb.auth.onAuthStateChange((_event, session) => {
  state.session = session;
  const id = session?.user?.id ?? null;
  if (id === currentUid) return;
  currentUid = id;
  setTimeout(afterAuth, 0); // fuera del callback para no bloquear el cliente de auth
});

document.addEventListener('visibilitychange', () => {
  if (document.visibilityState !== 'visible') return flushAdds(); // al salir de la app se avisa lo agregado
  checkForUpdate();
  sync();
  if (state.group) {
    loadItems();
    loadMembers();
  }
});

// Android deja la app dormida en segundo plano: al volver, si hay versión nueva se recarga
async function checkForUpdate() {
  try {
    const res = await fetch(`version.json?t=${Date.now()}`, { cache: 'no-store' });
    const { version } = await res.json();
    // Recarga una sola vez por versión, para que nunca quede recargando en bucle
    if (version > APP_VERSION && sessionStorage.getItem('reloadedFor') !== String(version)) {
      sessionStorage.setItem('reloadedFor', String(version));
      location.reload();
    }
  } catch {}
}
checkForUpdate();

if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost')) {
  navigator.serviceWorker.register('sw.js').catch(() => {});
}

// ───────────── Instalación en el celular ─────────────
const installBar = document.getElementById('install');
const ua = navigator.userAgent;
const isAndroid = /Android/i.test(ua);
const isIOS = /iPhone|iPad|iPod/i.test(ua);
const isStandalone = matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
// Navegadores internos (WhatsApp, Instagram, etc.) y de marca no permiten instalar
const isRealChrome = /Chrome\//.test(ua) && !/; wv\)|SamsungBrowser|MiuiBrowser|HeyTapBrowser|EdgA|OPR|FBAN|FBAV|Instagram|WhatsApp|Line\//i.test(ua);
const isRealSafari = /Safari\//.test(ua) && !/CriOS|FxiOS|EdgiOS|FBAN|FBAV|Instagram|WhatsApp/i.test(ua);
let installPrompt = null;

window.addEventListener('beforeinstallprompt', (e) => {
  e.preventDefault();
  installPrompt = e;
  renderInstall();
});
window.addEventListener('appinstalled', () => {
  installPrompt = null;
  store.set('installDismissed', '1');
  renderInstall();
});

function appLink() {
  const code = store.get('pendingJoin');
  return `${location.origin}${location.pathname}${code ? `?join=${code}` : ''}`;
}

function renderInstall() {
  if (isStandalone || store.get('installDismissed') || !(installPrompt || isAndroid || isIOS)) {
    installBar.hidden = true;
    return;
  }
  let text;
  let action = '';
  if (installPrompt) {
    text = 'Instalá la app en tu celular';
    action = `<button class="btn primary small" id="install-btn">Instalar</button>`;
  } else if (isAndroid && !isRealChrome) {
    text = 'Para instalar la app, abrila en Chrome';
    const url = new URL(appLink());
    action = `<a class="btn primary small" href="intent://${url.host}${url.pathname}${url.search}#Intent;scheme=https;package=com.android.chrome;end">Abrir en Chrome</a>`;
  } else if (isAndroid) {
    text = 'Para instalarla: tocá ⋮ arriba a la derecha → "Agregar a pantalla principal"';
  } else if (!isRealSafari) {
    text = 'Para instalarla, abrí este link en Safari';
    action = `<button class="btn primary small" id="copy-link">Copiar link</button>`;
  } else {
    text = 'Para instalarla: tocá Compartir → "Agregar a inicio"';
  }
  installBar.innerHTML = `${icon('download', 20)}<span class="grow">${text}</span>${action}<button class="del" id="install-close" aria-label="Cerrar">${icon('x', 16)}</button>`;
  installBar.hidden = false;

  document.getElementById('install-close').onclick = () => {
    store.set('installDismissed', '1');
    renderInstall();
  };
  const installBtn = document.getElementById('install-btn');
  if (installBtn) installBtn.onclick = async () => {
    installPrompt.prompt();
    await installPrompt.userChoice;
    installPrompt = null;
    renderInstall();
  };
  const copyBtn = document.getElementById('copy-link');
  if (copyBtn) copyBtn.onclick = async () => {
    try {
      await navigator.clipboard.writeText(appLink());
      toast('Link copiado. Pegalo en Safari.');
    } catch {
      sheet({ title: 'Abrila en Safari', message: 'Copiá este link y pegalo en Safari para instalar la app.', input: { value: appLink(), readonly: true }, confirmText: 'Listo', cancelText: 'Cerrar' });
    }
  };
}
renderInstall();

// Cartel de una sola vez para quien llegó desde el link viejo: reinstalar y borrar el ícono viejo
function showMovedNotice() {
  if (!store.get('movedNotice') || isStandalone) return;
  // Se muestra una sola vez, se cierre como se cierre
  store.set('movedNotice', null);
  store.set('movedSeen', '1');
  const { form, close } = openDialog('La app se mudó', `
    <h2>La app se mudó</h2>
    <p class="muted">Ahora está en <strong>listadelsuper.pages.dev</strong>. Tus listas siguen todas como estaban.</p>
    <ol class="moved-steps">
      <li>Instalala de nuevo desde acá.</li>
      <li>Borrá el ícono viejo de la app.</li>
      <li>Si te lo pide, entrá con tu cuenta de siempre.</li>
    </ol>
    <div class="sheet-actions">
      <button type="button" class="btn" data-cancel>Entendido</button>
      ${installPrompt ? '<button class="btn primary">Instalar</button>' : ''}
    </div>`);
  form.onsubmit = async (e) => {
    e.preventDefault();
    close();
    if (!installPrompt) return;
    installPrompt.prompt();
    await installPrompt.userChoice;
    installPrompt = null;
    renderInstall();
  };
}
// Se espera un poco: así el celular alcanza a ofrecer el botón "Instalar"
setTimeout(showMovedNotice, 1500);

async function afterAuth() {
  unsubscribe();
  destroyMap();
  setShopMode(false);
  state.tab = 'list';
  renderTabs();
  if (!state.session) {
    state.group = null;
    return renderAuth();
  }
  app.innerHTML = '<p class="loading">Cargando…</p>';

  // Sin señal se usa lo último guardado en el celular
  const { data: profile, error: profileError } = await sb.from('profiles').select('*').eq('id', uid()).single();
  state.profile = profileError ? cacheGet('profile') : profile;
  if (!profileError) cacheSet('profile', profile);
  const { data: admin, error: adminError } = await sb.rpc('is_promo_admin');
  state.isAdmin = adminError ? cacheGet('isAdmin') === true : admin === true;
  if (!adminError) cacheSet('isAdmin', state.isAdmin);
  sync();
  refreshPushSub();
  state.promos = null;
  // Al administrador se le marca la pestaña de promos si hay que actualizar alguna
  if (state.isAdmin) loadPromos().then(renderTabs);
  state.fbUnread = 0;
  if (state.isAdmin) loadFbUnread();

  let target = store.get('lastGroup');
  const code = store.get('pendingJoin');
  if (code) {
    store.set('pendingJoin', null);
    const { data, error } = await sb.rpc('join_group', { p_code: code });
    if (error) fail(error);
    else { target = data; toast('¡Te uniste a la lista!'); }
  }

  await loadGroups();
  // Si llegó algo compartido o un atajo y hay una sola lista, se abre directo esa
  if (!target && state.groups.length === 1 && (store.get('pendingShare') || store.get('pendingAction'))) target = state.groups[0].id;
  if (openInboxAtStart && state.isAdmin) {
    openInboxAtStart = false;
    goToTab('settings');
    return openInbox();
  }
  if (target && state.groups.some((g) => g.id === target)) openGroup(target);
  else renderGroups();
}

// ───────────── Login / registro ─────────────
const GOOGLE_LOGO = `<svg width="18" height="18" viewBox="0 0 48 48" aria-hidden="true"><path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z"/><path fill="#FF3D00" d="m6.3 14.7 6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z"/><path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-7.9l-6.5 5C9.5 39.6 16.2 44 24 44z"/><path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z"/></svg>`;
function renderAuth() {
  const reg = state.authMode === 'register';
  app.innerHTML = `
    <div class="auth">
      <div class="brand">
        <img src="icon.svg" alt="" class="logo">
        <h1>Lista del súper</h1>
        <p class="muted">Compartí la lista de compras con tu familia.</p>
      </div>
      ${store.get('pendingJoin') ? `<div class="notice">Te invitaron a una lista. Entrá o creá una cuenta para unirte.</div>` : ''}
      <form id="auth-form" class="card stack">
        <div id="google-box" class="stack" ${store.get('googleOn') ? '' : 'hidden'}>
          <button type="button" class="btn google-btn" id="google">${GOOGLE_LOGO} Entrar con Google</button>
          <div class="or"><span>o con tu email</span></div>
        </div>
        ${reg ? `<label>Tu nombre<input name="display_name" required maxlength="40" autocomplete="name" placeholder="Así te van a ver los demás"></label>` : ''}
        <label>Email<input name="email" type="email" required autocomplete="email"></label>
        <label>Contraseña${passInput('password', reg ? 'new-password' : 'current-password')}</label>
        <button class="btn primary" type="submit">${reg ? 'Crear cuenta' : 'Entrar'}</button>
        ${reg ? '' : `<button class="link" type="button" id="forgot">¿Olvidaste tu contraseña?</button>`}
        <button class="link" type="button" id="toggle-auth">${reg ? '¿Ya tenés cuenta? Entrá' : '¿No tenés cuenta? Registrate'}</button>
      </form>
    </div>`;

  bindPassToggles(app);
  // "Entrar con Google" aparece solo si está activado en Supabase
  fetch(`${SUPABASE_URL}/auth/v1/settings`, { headers: { apikey: SUPABASE_ANON_KEY } })
    .then((r) => r.json())
    .then((s) => {
      store.set('googleOn', s.external?.google ? '1' : null);
      const box = document.getElementById('google-box');
      if (box) box.hidden = !s.external?.google;
    })
    .catch(() => {});
  document.getElementById('google').onclick = async () => {
    const { error } = await sb.auth.signInWithOAuth({ provider: 'google', options: { redirectTo: location.origin + location.pathname } });
    if (error) fail(error);
  };
  document.getElementById('forgot')?.addEventListener('click', () => openForgot(document.querySelector('#auth-form [name=email]').value.trim()));
  document.getElementById('toggle-auth').onclick = () => {
    state.authMode = reg ? 'login' : 'register';
    renderAuth();
  };

  const form = document.getElementById('auth-form');
  form.onsubmit = async (e) => {
    e.preventDefault();
    const f = Object.fromEntries(new FormData(form));
    const btn = form.querySelector('[type=submit]');
    btn.disabled = true;
    if (reg) {
      const { data, error } = await sb.auth.signUp({
        email: f.email,
        password: f.password,
        options: { data: { display_name: f.display_name.trim() }, emailRedirectTo: location.origin + location.pathname },
      });
      if (error) fail(error);
      else if (!data.session) {
        form.outerHTML = `<div class="card center"><h2>${icon('mail', 20)} Revisá tu email</h2><p>Te mandamos un link para confirmar la cuenta. Después volvé y entrá.</p></div>`;
        return;
      }
    } else {
      const { error } = await sb.auth.signInWithPassword({ email: f.email, password: f.password });
      if (error) fail(error);
    }
    btn.disabled = false;
  };
}

// ───────────── Mis listas ─────────────
async function loadGroups() {
  const { data, error } = await sb
    .from('groups')
    .select('*, items(count)')
    .eq('items.checked', false)
    .order('created_at');
  if (error) {
    if (!isNetworkError(error)) return fail(error);
    netDown = true;
    renderNet();
    state.groups = cacheGet('groups') || state.groups;
    return;
  }
  state.groups = data;
  cacheSet('groups', data);
}

function renderGroups() {
  setShopMode(false);
  unsubscribe();
  state.group = null;
  store.set('lastGroup', null);
  updateBadge();

  const has = state.groups.length > 0;
  // Primera vez: lo principal es unirse a la lista de la familia (así nadie queda solo en una lista propia)
  app.innerHTML = has ? `
    <header class="top">
      <div class="grow">
        <h1>Mis listas</h1>
        <p class="muted">Hola, ${esc(state.profile?.display_name)}</p>
      </div>
    </header>
    <section class="stack">
      ${state.groups.map((g) => {
        const pending = g.items?.[0]?.count ?? 0;
        return `
          <button class="card group-card" data-id="${g.id}">
            <span class="group-name">${esc(g.name)}</span>
            <span class="badge ${pending ? '' : 'zero'}">${pending ? `${pending} pendiente${pending === 1 ? '' : 's'}` : 'al día'}</span>
          </button>`;
      }).join('')}
    </section>
    <div class="groups-actions">
      <button class="btn" id="new-group">${icon('plus', 18)} Nueva lista</button>
      <button class="btn" id="join-group">${icon('users', 18)} Unirme</button>
    </div>` : `
    <header class="top">
      <div class="grow">
        <h1>Hola, ${esc(state.profile?.display_name)}</h1>
      </div>
    </header>
    <form id="join-form" class="card stack join-first">
      <span class="join-icon">${icon('users', 28)}</span>
      <h2>¿Te invitaron a una lista?</h2>
      <p class="muted">Poné el código que te pasaron</p>
      <div class="row">
        <input name="code" placeholder="ABC123" required minlength="6" maxlength="6" autocomplete="off" autocapitalize="characters" class="code-input" aria-label="Código">
        <button class="btn primary">Unirme</button>
      </div>
    </form>
    <button class="link create-own" id="new-group">${icon('plus', 16)} Crear mi propia lista</button>`;

  app.querySelectorAll('.group-card').forEach((el) => (el.onclick = () => openGroup(el.dataset.id)));

  const join = async (code) => {
    const { data, error } = await sb.rpc('join_group', { p_code: String(code).trim().toUpperCase() });
    if (error) return fail(error);
    toast('¡Te uniste a la lista!');
    await loadGroups();
    openGroup(data);
  };
  const joinForm = document.getElementById('join-form');
  if (joinForm) joinForm.onsubmit = (e) => {
    e.preventDefault();
    join(new FormData(joinForm).get('code'));
  };
  document.getElementById('join-group')?.addEventListener('click', async () => {
    const code = await sheet({ title: 'Unirme a una lista', message: 'Poné el código que te pasaron', input: { placeholder: 'ABC123', minlength: 6, maxlength: 6 }, confirmText: 'Unirme' });
    if (code?.trim()) join(code);
  });

  document.getElementById('new-group').onclick = async () => {
    const name = (await sheet({ title: 'Nueva lista', input: { placeholder: 'Ej: Familia, Casa', minlength: 1, maxlength: 60 }, confirmText: 'Crear' }))?.trim();
    if (!name) return;
    const { data, error } = await sb.rpc('create_group', { p_name: name });
    if (error) return fail(error);
    await loadGroups();
    await openGroup(data.id);
    // Recién creada: se ofrece sumar gente enseguida
    if (await sheet({ title: '¡Lista creada!', message: '¿Sumás a alguien?', confirmText: 'Invitar', cancelText: 'Más tarde' })) invite();
  };
}

// ───────────── Una lista ─────────────
async function openGroup(id) {
  state.group = state.groups.find((g) => g.id === id);
  if (!state.group) return renderGroups();
  store.set('lastGroup', id);
  state.filter = 'Todas';
  // Se muestra al instante lo guardado en el celular y después se actualiza con el servidor
  const cachedItems = cacheGet(`items:${id}`);
  state.items = cachedItems ? withPending(cachedItems, id) : [];
  state.members = cacheGet(`members:${id}`) || [];
  state.history = cacheGet(`history:${id}`) || [];
  setShopMode(false);
  renderGroup();
  if (cachedItems) {
    renderMembers();
    renderList();
  }
  subscribe(id);
  handlePending();
  state.purchases = cacheGet(`purchases:${id}`) || [];
  await Promise.all([loadItems(), loadMembers(), loadHistory(), refreshPurchases()]);
}

async function loadHistory() {
  const gid = state.group?.id;
  if (!gid) return;
  const { data, error } = await sb.from('item_history').select('*').eq('group_id', gid).order('times', { ascending: false });
  if (error) return console.error(error);
  if (state.group?.id !== gid) return;
  // Los favoritos marcados sin señal se mantienen hasta que se suben
  for (const op of outbox) {
    if (op.op !== 'favorite' || op.group !== gid) continue;
    const h = data.find((x) => x.name_key === op.name.trim().toLowerCase());
    if (h) h.favorite = op.fav;
  }
  state.history = data;
  cacheSet(`history:${gid}`, data);
}

async function loadItems() {
  const gid = state.group?.id;
  if (!gid) return;
  const { data, error } = await sb.from('items').select('*').eq('group_id', gid).order('created_at');
  if (state.group?.id !== gid) return;
  if (error) {
    if (!isNetworkError(error)) return fail(error);
    netDown = true;
    renderNet();
    return; // se queda con lo que ya se ve en pantalla
  }
  netDown = false;
  renderNet();
  cacheSet(`items:${gid}`, data);
  state.items = withPending(data, gid);
  renderList();
  // Alguien creó una categoría nueva: se traen las categorías de la lista
  if (data.some((i) => i.category && !isCategory(i.category))) {
    const { data: g } = await sb.from('groups').select('custom_categories, category_order').eq('id', gid).single();
    if (g && state.group?.id === gid) {
      Object.assign(state.group, g);
      renderList();
    }
  }
}

async function loadMembers() {
  const gid = state.group?.id;
  if (!gid) return;
  const labelsReq = sb.from('member_labels').select('member, label');
  const { data, error } = await sb
    .from('group_members')
    .select('user_id, role, nickname, profiles(display_name)')
    .eq('group_id', gid)
    .order('joined_at');
  if (error) return isNetworkError(error) ? null : fail(error);
  if (state.group?.id !== gid) return;
  if (!data.some((m) => m.user_id === uid())) {
    toast('Ya no formás parte de esta lista');
    await loadGroups();
    return renderGroups();
  }
  // Etiquetas que puse yo ("Mamá"): le ganan al nombre que eligió cada uno
  const { data: labels, error: labelsError } = await labelsReq;
  if (state.group?.id !== gid) return;
  if (!labelsError) cacheSet('labels', Object.fromEntries(labels.map((l) => [l.member, l.label])));
  const mine = cacheGet('labels') || {};
  state.members = data.map((m) => {
    const own = m.nickname || m.profiles?.display_name || '?';
    return { id: m.user_id, role: m.role, own, name: (m.user_id !== uid() && mine[m.user_id]) || own };
  });
  cacheSet(`members:${gid}`, state.members);
  renderMembers();
  renderList();
}

function subscribe(gid) {
  unsubscribe();
  state.channel = sb
    .channel(`group-${gid}`, { config: { presence: { key: uid() } } })
    .on('postgres_changes', { event: '*', schema: 'public', table: 'items', filter: `group_id=eq.${gid}` }, debounce(loadItems, 150))
    .on('postgres_changes', { event: '*', schema: 'public', table: 'group_members', filter: `group_id=eq.${gid}` }, debounce(loadMembers, 150))
    // Nota, nombre, orden o categorías que cambió otro miembro
    .on('postgres_changes', { event: 'UPDATE', schema: 'public', table: 'groups', filter: `id=eq.${gid}` }, ({ new: row }) => {
      if (state.group?.id !== gid || !row) return;
      for (const k of ['name', 'note', 'category_order', 'custom_categories']) if (k in row) state.group[k] = row[k];
      const title = document.getElementById('group-title');
      if (title) title.textContent = state.group.name;
      renderNote();
      renderList();
    })
    .on('presence', { event: 'sync' }, renderShoppers)
    .subscribe((status) => {
      if (status === 'SUBSCRIBED') trackPresence();
    });
}

function unsubscribe() {
  if (state.channel) {
    sb.removeChannel(state.channel);
    state.channel = null;
  }
}

function renderGroup() {
  const g = state.group;
  const isOwner = g.created_by === uid();
  const lastCat = store.get('lastCategory') || 'Almacén';

  app.innerHTML = `
    <header class="top">
      <button class="btn ghost icon" id="back" aria-label="Volver">${icon('back', 22)}</button>
      <div class="grow">
        <h1 class="title-row"><span id="group-title">${esc(g.name)}</span>${isOwner ? `<button class="link title-edit" id="rename" aria-label="Cambiar nombre">${icon('note', 16)}</button>` : ''}</h1>
      </div>
      <button class="btn ghost head-btn" id="members-btn" aria-label="Miembros">${icon('users', 22)}<span id="members-count">${state.members.length || ''}</span></button>
      <button class="btn ghost head-btn" id="more" aria-label="Más opciones" aria-haspopup="menu">${icon('more', 22)}</button>
    </header>

    <div id="shoppers" class="shoppers" hidden></div>

    <button type="button" class="group-note" id="group-note" ${g.note ? '' : 'hidden'}>${icon('pin', 15)}<span>${esc(g.note || '')}</span></button>

    <form id="add-form" class="card add">
      <div class="name-row">
        <div class="suggest-wrap">
          <input name="name" placeholder="¿Qué hay que comprar?" required maxlength="100" autocomplete="off">
          <div id="suggest" class="suggest" hidden></div>
        </div>
        ${SpeechRec ? '<button type="button" class="btn mic" id="mic" aria-label="Dictar con la voz">' + icon('mic', 20) + '</button>' : ''}
        <button class="btn primary add-btn" aria-label="Agregar">${icon('plus', 22)}</button>
      </div>
      <div class="row">
        ${qtyFields({ unit: defaultUnit(lastCat) })}
        <select name="category" aria-label="Categoría">${categoryOptions(lastCat)}</select>
      </div>
    </form>

    <div class="add-extras">
      <button type="button" class="pill" id="favs">${icon('star', 16)} Favoritos</button>
      <button type="button" class="pill" id="templates">${icon('list', 16)} Listas</button>
    </div>

    <button class="btn shop-btn" id="shop-mode">${icon('cart', 18)} Modo súper</button>

    <div id="predict" class="predict" hidden></div>

    <div id="list"><p class="loading">Cargando…</p></div>

    <footer class="group-foot">
      <span class="muted">Código de invitación: <strong class="code">${esc(g.invite_code)}</strong></span>
      <button class="link danger" id="leave">${isOwner ? 'Eliminar lista' : 'Salir de la lista'}</button>
    </footer>`;

  document.getElementById('back').onclick = async () => {
    await loadGroups();
    renderGroups();
  };
  document.getElementById('members-btn').onclick = openMembers;
  document.getElementById('leave').onclick = leaveGroup;
  document.getElementById('shop-mode').onclick = () => {
    const leaving = state.shopMode;
    setShopMode(!state.shopMode);
    if (leaving) suggestOrder();
  };
  document.getElementById('more').onclick = (e) => openMenu(e.currentTarget, [
    ['history', 'Historial', renderPurchases],
    ['sort', 'Ordenar', openSortDialog],
    ['pin', 'Nota', editGroupNote],
    ['send', 'WhatsApp', shareWhatsApp],
  ]);
  document.getElementById('group-note').onclick = editGroupNote;
  document.getElementById('favs').onclick = openFavorites;
  document.getElementById('templates').onclick = openTemplates;
  document.getElementById('predict').onclick = onPredictClick;
  document.getElementById('rename')?.addEventListener('click', renameGroup);
  document.getElementById('mic')?.addEventListener('click', toggleVoice);

  const form = document.getElementById('add-form');
  form.onsubmit = (e) => {
    e.preventDefault();
    addItem(form);
  };

  // Unidad sugerida: la que se usó la última vez para ese producto, o la típica de la categoría.
  // Si la persona elige la unidad a mano, se respeta.
  form.elements.unit.onchange = () => (form.dataset.unitTouched = '1');
  form.elements.category.onchange = () => suggestUnit(form);

  // Sugerencias mientras se escribe, sacadas del historial de la lista
  const nameInput = form.elements.name;
  const suggest = document.getElementById('suggest');
  nameInput.addEventListener('input', () => {
    renderSuggestions(nameInput.value);
    suggestUnit(form);
  });
  nameInput.addEventListener('focus', () => renderSuggestions(nameInput.value));
  nameInput.addEventListener('blur', () => setTimeout(() => (suggest.hidden = true), 150));
  // Si se pega un texto con varios productos ("leche, pan y 2 kg de papa"), se abre el cartel para confirmarlos
  nameInput.addEventListener('paste', (e) => {
    const items = parseListText(e.clipboardData?.getData('text') || '');
    if (items.length < 2) return;
    e.preventDefault();
    openPasteDialog(items);
  });
  suggest.onclick = (e) => {
    const h = state.history.find((x) => x.name_key === e.target.closest('[data-key]')?.dataset.key);
    if (!h) return;
    suggest.hidden = true;
    fillFromHistory(form, h);
  };

  enableSwipe(document.getElementById('list'));
  document.getElementById('list').onclick = (e) => {
    if (Date.now() < swipeClickBlock) return; // el toque que termina un deslizamiento no cuenta
    if (e.target.closest('#clear-done')) return clearDone();
    const filter = e.target.closest('[data-filter]')?.dataset.filter;
    if (filter) {
      state.filter = filter;
      return renderList();
    }
    const action = e.target.closest('[data-action]')?.dataset.action;
    const id = e.target.closest('.item')?.dataset.id;
    if (action === 'toggle') toggleItem(id);
    if (action === 'delete') deleteItem(id);
    if (action === 'edit') editItem(id);
    if (action === 'price') askPrice(id);
    if (action === 'na') markMissing(id);
    if (action === 'photo') showPhoto(state.items.find((i) => i.id === id)?.photo);
  };
}

// ───────────── Cantidad con unidad ─────────────
const UNIT_OPTS = [
  { key: 'u', label: 'unid.' },
  { key: 'kg', label: 'kg' },
  { key: 'g', label: 'g' },
  { key: 'l', label: 'l' },
  { key: 'ml', label: 'ml' },
  { key: 'paq', label: 'paq.' },
  { key: 'docena', label: 'doc.' },
];
// Cómo se dice/escribe cada unidad → su clave
const UNIT_ALIASES = [
  [/^(kg|kilos?|kgs?)$/i, 'kg'],
  [/^(g|gr|grs|gramos?)$/i, 'g'],
  [/^(l|lt|lts|litros?)$/i, 'l'],
  [/^(ml|cc|mililitros?)$/i, 'ml'],
  [/^(paq\.?|paquetes?)$/i, 'paq'],
  [/^(docenas?|maples?)$/i, 'docena'],
  [/^(u|unid\.?|unidades?)$/i, 'u'],
];
const unitKey = (word) => UNIT_ALIASES.find(([re]) => re.test((word || '').trim()))?.[1] ?? null;
const defaultUnit = (category) => (['Verdulería', 'Carnicería'].includes(category) ? 'kg' : category === 'Bebidas' ? 'l' : 'u');

// "2" + "kg" → "2 kg"; las unidades sueltas van sin texto ("3")
function formatQty(num, unit) {
  const n = String(num ?? '').trim();
  if (!n) return null;
  if (!unit || unit === 'u') return n;
  if (unit === 'paq') return `${n} paq.`;
  if (unit === 'docena') return `${n} ${n === '1' ? 'docena' : 'docenas'}`;
  return `${n} ${unit}`;
}

// "2 kg" → { num: '2', unit: 'kg' }; lo que no se entiende queda como texto en el número
function parseQty(text) {
  const t = String(text ?? '').trim();
  const m = t.match(/^(\d+(?:[.,]\d+)?)\s*(.*)$/);
  if (m) {
    const unit = m[2] ? unitKey(m[2]) : 'u';
    if (unit) return { num: m[1], unit };
  }
  return { num: t, unit: 'u' };
}

const categoryOptions = (selected) =>
  orderedCategories().map((c) => `<option value="${c.name}" ${c.name === selected ? 'selected' : ''}>${c.name}</option>`).join('');

const qtyFields = ({ num = '', unit = 'u' } = {}) => `
  <input name="qty_num" class="qty-num" inputmode="decimal" placeholder="Cant." maxlength="10" autocomplete="off" value="${esc(num)}" aria-label="Cantidad">
  <select name="unit" class="unit" aria-label="Unidad">
    ${UNIT_OPTS.map((u) => `<option value="${u.key}" ${u.key === unit ? 'selected' : ''}>${u.label}</option>`).join('')}
  </select>`;

function suggestUnit(form) {
  if (form.dataset.unitTouched) return;
  const h = state.history.find((x) => normalize(x.name) === normalize(form.elements.name.value.trim()));
  const fromHistory = h?.quantity ? parseQty(h.quantity).unit : null;
  form.elements.unit.value = fromHistory || defaultUnit(form.elements.category.value);
}

// ───────────── Sugerencias ─────────────
const isPending = (name) => visibleItems().some((i) => !i.checked && normalize(i.name) === normalize(name));

// Lo del historial que coincide con lo escrito, primero lo que empieza igual y lo que más se compra
function renderSuggestions(text) {
  const el = document.getElementById('suggest');
  if (!el) return;
  const q = normalize(text.trim());
  // Recién con 2 letras, para no llenar la pantalla
  if (q.length < 2) return (el.hidden = true);
  const matches = state.history
    .filter((h) => !isPending(h.name) && normalize(h.name).includes(q))
    .sort((a, b) => (normalize(b.name).startsWith(q) - normalize(a.name).startsWith(q)) || (b.times - a.times))
    .slice(0, 5);
  el.hidden = !matches.length;
  el.innerHTML = matches.map((h) => {
    const ic = catIcon(h.category);
    return `<button type="button" data-key="${esc(h.name_key)}">${ic} ${esc(h.name)}${h.quantity ? ` <span class="muted">· ${esc(h.quantity)}</span>` : ''}</button>`;
  }).join('');
}

// Tocar una sugerencia no agrega nada: completa el formulario con lo de la última vez
// (categoría y unidad preseleccionadas) para revisarlo, poner la cantidad y confirmar con +
function fillFromHistory(form, h) {
  form.elements.name.value = h.name;
  if (isCategory(h.category)) form.elements.category.value = h.category;
  form.elements.qty_num.value = '';
  delete form.dataset.unitTouched;
  suggestUnit(form);
  form.elements.qty_num.focus();
}

// ───────────── Dictar con la voz ─────────────
// "dos kilos de papa" → Papa · 2 kilos (en los campos, sin agregar)
const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
let recognition = null;

function toggleVoice() {
  if (recognition) return recognition.stop();
  const r = new SpeechRec();
  r.lang = 'es-AR';
  r.interimResults = false;
  r.maxAlternatives = 1;
  recognition = r;
  document.getElementById('mic')?.classList.add('listening');
  r.onresult = (e) => fillFromVoice(e.results[0][0].transcript);
  r.onerror = (e) => {
    if (e.error === 'not-allowed' || e.error === 'service-not-allowed') toast('Dale permiso al micrófono para usar la voz');
    else if (e.error === 'no-speech') toast('No te escuché, probá de nuevo');
    else if (e.error !== 'aborted') toast('No se pudo usar el micrófono');
  };
  r.onend = () => {
    recognition = null;
    document.getElementById('mic')?.classList.remove('listening');
  };
  try {
    r.start();
  } catch {
    r.onend();
  }
}

const UNITS = 'kilos?|kg|gramos?|gr|litros?|lts?|paquetes?|cajas?|docenas?|latas?|botellas?|unidades?|sachets?|bolsas?|potes?|frascos?|atados?|planchas?|maples?';
const NUMBER_WORDS = { un: '1', una: '1', uno: '1', medio: '0,5', media: '0,5', dos: '2', tres: '3', cuatro: '4', cinco: '5', seis: '6', siete: '7', ocho: '8', nueve: '9', diez: '10', doce: '12' };
const SPOKEN = new RegExp(`^(\\d+(?:[.,]\\d+)?|${Object.keys(NUMBER_WORDS).join('|')})\\s+(?:(${UNITS})\\s+)?(?:de\\s+)?(.+)$`, 'i');

function parseSpoken(text) {
  const t = text.trim().replace(/[.¿?¡!]/g, '');
  const m = t.match(SPOKEN);
  let name = t;
  let num = null;
  let unit = null;
  if (m) {
    const n = NUMBER_WORDS[m[1].toLowerCase()] ?? m[1];
    name = m[3];
    // "una lechuga" no lleva cantidad; "un kilo de pan" sí
    if (n !== '1' || m[2]) {
      num = n;
      unit = m[2] ? unitKey(m[2]) || 'u' : 'u';
    }
  }
  name = name.trim();
  return { name: name.charAt(0).toUpperCase() + name.slice(1), num, unit };
}

// Solo completa los campos: la categoría la elige la persona y después toca Agregar
function fillFromVoice(text) {
  const form = document.getElementById('add-form');
  if (!form) return;
  const { name, num, unit } = parseSpoken(text);
  if (!name) return toast('No te entendí, probá de nuevo');
  form.elements.name.value = name;
  if (num) {
    form.elements.qty_num.value = num;
    form.elements.unit.value = unit;
    form.dataset.unitTouched = '1';
  } else suggestUnit(form);
  form.elements.name.focus();
  renderSuggestions(name);
}

// ───────────── Modo súper ─────────────
let wakeLock = null;

async function keepScreenOn(on) {
  try {
    if (on && pref('screenOn') && 'wakeLock' in navigator) wakeLock = await navigator.wakeLock.request('screen');
    else if (!on && wakeLock) {
      await wakeLock.release();
      wakeLock = null;
    }
  } catch {}
}

// El celular suelta el bloqueo de pantalla al cambiar de app: se pide de nuevo al volver
document.addEventListener('visibilitychange', () => {
  if (document.visibilityState === 'visible' && state.shopMode) keepScreenOn(true);
});

function setShopMode(on) {
  const changed = state.shopMode !== on;
  state.shopMode = on;
  app.classList.toggle('shop-mode', on);
  keepScreenOn(on);
  if (changed) trackPresence(); // avisa a la familia que está (o ya no está) en el súper
  if (changed && on) notifyShopping(); // y les manda un aviso al celular
  if (changed) finishWalk(); // guarda el recorrido de la compra anterior / de esta
  if (changed) renderList(); // en modo súper aparece el "+ $" de lo tachado
  const btn = document.getElementById('shop-mode');
  if (btn) {
    btn.innerHTML = on ? `${icon('check', 18)} Salir del modo súper` : `${icon('cart', 18)} Modo súper`;
    btn.classList.toggle('primary', on);
  }
  if (on && changed) toast(pref('screenOn') ? 'Modo súper: la pantalla no se va a apagar' : 'Modo súper');
}

// ───────────── Orden del súper (arrastrar como en una playlist) ─────────────
function openSortDialog() {
  const g = state.group;
  if (!g) return;
  const rows = (cats) => cats.map((c) => `
    <li data-cat="${esc(c.name)}">
      ${catIcon(c.name, 18)}
      <span class="grow">${esc(c.name)}</span>
      ${c.custom ? `<button type="button" class="del" data-del-cat="${esc(c.name)}" aria-label="Borrar ${esc(c.name)}">${icon('trash', 18)}</button>` : ''}
      <span class="grip" aria-label="Mover ${esc(c.name)}">${icon('grip', 20)}</span>
    </li>`).join('');

  const wrap = document.createElement('div');
  wrap.className = 'sheet-backdrop';
  wrap.innerHTML = `
    <form class="sheet sort-sheet" role="dialog" aria-modal="true" aria-label="Orden del súper">
      <h2>Orden del súper</h2>
      <ul class="sort-list">${rows(orderedCategories())}</ul>
      <div class="sheet-actions">
        <button type="button" class="btn" data-reset>Restablecer</button>
        <button type="button" class="btn" data-cancel>Cancelar</button>
        <button class="btn primary">Guardar</button>
      </div>
    </form>`;
  const list = wrap.querySelector('.sort-list');
  const close = () => {
    document.removeEventListener('keydown', onKey);
    wrap.classList.add('closing');
    setTimeout(() => wrap.remove(), 150);
  };
  const onKey = (e) => {
    if (e.key === 'Escape') close();
  };
  document.addEventListener('keydown', onKey);
  wrap.addEventListener('click', (e) => {
    if (e.target === wrap) close();
  });
  wrap.querySelector('[data-cancel]').onclick = close;
  // Orden de fábrica: las de siempre, las propias y "Otros" al final
  wrap.querySelector('[data-reset]').onclick = () => (list.innerHTML = rows(allCats().sort((a, b) => (a.name === 'Otros') - (b.name === 'Otros'))));
  // Borrar una categoría propia: lo que tenía pasa a "Otros"
  list.addEventListener('click', async (e) => {
    const name = e.target.closest('[data-del-cat]')?.dataset.delCat;
    if (!name) return;
    const count = visibleItems().filter((i) => i.category === name).length;
    const ok = await sheet({ title: `¿Borrar "${name}"?`, message: count ? `Lo que tiene (${count}) pasa a "Otros".` : '', confirmText: 'Borrar', danger: true });
    if (!ok) return;
    const { data, error } = await sb.rpc('remove_category', { p_group: g.id, p_name: name });
    if (error) return fail(isNetworkError(error) ? offlineError : error);
    g.custom_categories = data;
    state.items.forEach((i) => i.category === name && (i.category = 'Otros'));
    list.querySelector(`[data-cat="${CSS.escape(name)}"]`)?.remove();
    renderList();
  });

  // Se agarra de las rayitas. La fila agarrada no se mueve en la página: se mueven las vecinas
  // (así el dedo no pierde la fila).
  list.addEventListener('pointerdown', (e) => {
    const grip = e.target.closest('.grip');
    if (!grip) return;
    e.preventDefault();
    const row = grip.closest('li');
    row.classList.add('dragging');
    navigator.vibrate?.(10);
    try {
      grip.setPointerCapture(e.pointerId);
    } catch {}
    const move = (ev) => {
      const prev = row.previousElementSibling;
      const next = row.nextElementSibling;
      if (prev) {
        const r = prev.getBoundingClientRect();
        if (ev.clientY < r.top + r.height / 2) return row.after(prev);
      }
      if (next) {
        const r = next.getBoundingClientRect();
        if (ev.clientY > r.top + r.height / 2) row.before(next);
      }
    };
    const up = () => {
      row.classList.remove('dragging');
      grip.removeEventListener('pointermove', move);
      grip.removeEventListener('pointerup', up);
      grip.removeEventListener('pointercancel', up);
    };
    grip.addEventListener('pointermove', move);
    grip.addEventListener('pointerup', up);
    grip.addEventListener('pointercancel', up);
  });

  wrap.querySelector('form').onsubmit = async (e) => {
    e.preventDefault();
    const order = [...list.children].map((li) => li.dataset.cat);
    const { error } = await sb.rpc('set_category_order', { p_group: g.id, p_order: order });
    if (error) return fail(error);
    g.category_order = order;
    close();
    renderList();
    toast('Orden guardado');
  };
  document.body.append(wrap);
}

// ───────────── Menú desplegable (botón ⋯) ─────────────
// opciones: [ícono, texto, función]
function openMenu(anchor, options) {
  // Si ya estaba abierto, tocar ⋯ de nuevo solo lo cierra (el toque ya lo cerró en "outside")
  if (anchor.dataset.justClosed) return delete anchor.dataset.justClosed;
  document.querySelector('.menu-pop')?.remove();
  const menu = document.createElement('div');
  menu.className = 'menu-pop';
  menu.setAttribute('role', 'menu');
  menu.innerHTML = options.map(([ic, label], i) => `<button type="button" role="menuitem" data-opt="${i}">${icon(ic, 18)}<span>${label}</span></button>`).join('');
  document.body.append(menu);
  const r = anchor.getBoundingClientRect();
  menu.style.top = `${r.bottom + 6}px`;
  menu.style.right = `${Math.max(8, innerWidth - r.right)}px`;
  const close = () => {
    menu.remove();
    document.removeEventListener('pointerdown', outside, true);
    document.removeEventListener('keydown', onKey);
    removeEventListener('scroll', close);
  };
  const outside = (e) => {
    if (!menu.contains(e.target)) {
      if (anchor.contains(e.target)) {
        anchor.dataset.justClosed = '1';
        setTimeout(() => delete anchor.dataset.justClosed, 600);
      }
      close();
    }
  };
  const onKey = (e) => e.key === 'Escape' && close();
  setTimeout(() => {
    document.addEventListener('pointerdown', outside, true);
    document.addEventListener('keydown', onKey);
    addEventListener('scroll', close, { once: true });
  });
  menu.onclick = (e) => {
    const i = e.target.closest('[data-opt]')?.dataset.opt;
    if (i == null) return;
    close();
    options[i][2]();
  };
  menu.querySelector('button')?.focus({ preventScroll: true });
}

// ───────────── Compartir por WhatsApp ─────────────
// Si hay más de una categoría, primero se eligen cuáles mandar (ej: solo Almacén)
function shareWhatsApp() {
  const pending = visibleItems().filter((i) => !i.checked);
  if (!pending.length) return toast('No hay nada pendiente para mandar');
  const cats = orderedCategories()
    .map((c) => ({ ...c, n: pending.filter((i) => categoryOf(i) === c.name).length }))
    .filter((c) => c.n);
  if (cats.length === 1) return sendWhatsApp(pending, cats);
  const { form, close } = openDialog('Mandar por WhatsApp', `
    <h2>Mandar por WhatsApp</h2>
    <ul class="fav-list">${cats.map((c, i) => `
      <li><label class="fav-row">
        <input type="checkbox" name="pick" value="${i}" checked>
        ${catIcon(c.name, 18)}
        <span class="grow">${esc(c.name)}</span>
        <span class="muted">${c.n}</span>
      </label></li>`).join('')}
    </ul>
    <div class="sheet-actions">
      <button type="button" class="btn" data-cancel>Cancelar</button>
      <button class="btn primary">Mandar</button>
    </div>`);
  form.classList.add('fav-sheet');
  const btn = form.querySelector('.btn.primary');
  const picked = () => [...form.querySelectorAll('input[name=pick]:checked')].map((x) => cats[x.value]);
  const update = () => {
    const n = picked().reduce((s, c) => s + c.n, 0);
    btn.disabled = !n;
    btn.textContent = n ? `Mandar ${n}` : 'Mandar';
  };
  form.onchange = update;
  update();
  form.onsubmit = (e) => {
    e.preventDefault();
    const chosen = picked();
    close();
    sendWhatsApp(pending, chosen);
  };
}

function sendWhatsApp(pending, cats) {
  const lines = [`🛒 *${state.group.name}*`];
  for (const c of cats) {
    const items = pending.filter((i) => categoryOf(i) === c.name);
    if (!items.length) continue;
    lines.push('', `${c.emoji} *${c.name}*`);
    for (const i of items) lines.push(`• ${i.name}${i.quantity ? ` (${i.quantity})` : ''}${i.note ? ` — ${i.note}` : ''}`);
  }
  window.open(`https://wa.me/?text=${encodeURIComponent(lines.join('\n'))}`, '_blank');
}

// El botón de arriba muestra cuántos son; los nombres están en el cartel "Miembros"
function renderMembers() {
  const count = document.getElementById('members-count');
  if (count) count.textContent = state.members.length || '';
  renderShoppers();
}

function openMembers() {
  const g = state.group;
  if (!g) return;
  const isOwner = g.created_by === uid();
  const rows = state.members.map((m) => `
    <li class="member-row">
      <span class="avatar">${esc((m.name || '?').trim().charAt(0).toUpperCase())}</span>
      <span class="grow">
        <span class="name">${esc(m.id === uid() ? `${m.name} (vos)` : m.name)}</span>
        ${m.own && m.own !== m.name ? `<span class="meta">${esc(m.own)}</span>` : ''}
        ${m.role === 'owner' ? `<span class="meta">${icon('star', 12)} Creó la lista</span>` : ''}
      </span>
      <button type="button" class="del note-btn" data-label="${m.id}" aria-label="Cambiar nombre de ${esc(m.name)}">${icon('note', 18)}</button>
      ${isOwner && m.id !== uid() ? `<button type="button" class="link danger" data-member="${m.id}">Sacar</button>` : ''}
    </li>`).join('');
  const { form, close } = openDialog('Miembros', `
    <h2>Miembros</h2>
    <ul class="member-list">${rows}</ul>
    <p class="muted center">Código de invitación: <strong class="code">${esc(g.invite_code)}</strong></p>
    <div class="sheet-actions">
      <button type="button" class="btn" data-cancel>Cerrar</button>
      <button class="btn primary">${icon('plus', 16)} Invitar</button>
    </div>`);
  form.classList.add('members-sheet');
  form.onclick = async (e) => {
    const who = e.target.closest('[data-label]')?.dataset.label;
    if (who) {
      close();
      if (who === uid() ? await editNickname(g) : await editLabel(who)) await loadMembers();
      if (state.group === g) openMembers();
      return;
    }
    const id = e.target.closest('[data-member]')?.dataset.member;
    if (!id) return;
    close();
    removeMember(id);
  };
  form.onsubmit = (e) => {
    e.preventDefault();
    close();
    invite();
  };
}

// ───────────── Listas armadas ─────────────
// "Asado", "Limpieza del mes": se arman una vez y se cargan todas juntas. Las comparte todo el grupo.
async function loadTemplates(gid) {
  const { data, error } = await sb.from('list_templates').select('*').eq('group_id', gid).order('name');
  if (error) {
    if (!isNetworkError(error)) fail(error);
    return cacheGet(`templates:${gid}`) || [];
  }
  cacheSet(`templates:${gid}`, data);
  return data;
}

const knownCategory = (c) => (isCategory(c) ? c : 'Otros');

async function openTemplates() {
  const gid = state.group?.id;
  if (!gid) return;
  const list = await loadTemplates(gid);
  if (state.group?.id !== gid) return;
  const rows = list.map((t) => `
    <li><button type="button" class="set-row" data-template="${t.id}">
      ${icon('list', 20)}<span class="set-label">${esc(t.name)}</span><span class="set-value">${t.items.length}</span>${icon('chevron', 16)}
    </button></li>`).join('');
  const { form, close } = openDialog('Listas armadas', `
    <h2>Listas armadas</h2>
    ${list.length ? `<ul class="fav-list">${rows}</ul>` : '<p class="muted">Armá una vez lo que siempre comprás junto, como "Asado", y cargalo con un toque.</p>'}
    <div class="sheet-actions">
      <button type="button" class="btn" data-cancel>Cerrar</button>
      <button class="btn primary">${icon('plus', 16)} Nueva</button>
    </div>`);
  form.classList.add('fav-sheet');
  form.onclick = (e) => {
    const t = list.find((x) => x.id === e.target.closest('[data-template]')?.dataset.template);
    if (!t) return;
    close();
    openTemplate(t);
  };
  form.onsubmit = (e) => {
    e.preventDefault();
    close();
    editTemplate(null);
  };
}

// Ver una lista armada: viene todo tildado, se destilda lo que no hace falta
function openTemplate(t) {
  const rows = t.items.map((it, i) => {
    const inList = isPending(it.name);
    return `
      <li><label class="fav-row ${inList ? 'disabled' : ''}">
        <input type="checkbox" name="pick" value="${i}" ${inList ? 'disabled' : 'checked'}>
        ${catIcon(knownCategory(it.category), 18)}
        <span class="grow">${esc(it.name)}${inList ? ' <span class="muted">· ya está</span>' : ''}</span>
        ${it.quantity ? `<span class="muted">${esc(it.quantity)}</span>` : ''}
      </label></li>`;
  }).join('');
  const { form, close } = openDialog(t.name, `
    <div class="edit-head"><h2>${esc(t.name)}</h2><button type="button" class="del note-btn" data-edit aria-label="Editar">${icon('note', 18)}</button></div>
    <ul class="fav-list">${rows}</ul>
    <div class="sheet-actions">
      <button type="button" class="btn" data-cancel>Cancelar</button>
      <button class="btn primary">Agregar</button>
    </div>`);
  form.classList.add('fav-sheet');
  const btn = form.querySelector('.btn.primary');
  const picked = () => [...form.querySelectorAll('input[name=pick]:checked')].map((x) => t.items[x.value]);
  const update = () => {
    const n = picked().length;
    btn.disabled = !n;
    btn.textContent = n ? `Agregar ${n}` : 'Agregar';
  };
  form.onchange = update;
  update();
  form.querySelector('[data-edit]').onclick = () => {
    close();
    editTemplate(t);
  };
  form.onsubmit = (e) => {
    e.preventDefault();
    const list = picked();
    close();
    list.forEach((it) => insertItem({ name: it.name, quantity: it.quantity, category: knownCategory(it.category) }));
    if (list.length) toast(`Agregaste ${list.length} producto${list.length === 1 ? '' : 's'}`);
  };
}

// Crear o editar una lista armada
function editTemplate(t) {
  const gid = state.group.id;
  const draft = t ? t.items.map((it) => ({ ...it })) : [];
  const pending = visibleItems().filter((i) => !i.checked);
  const { form, close } = openDialog(t ? 'Editar lista armada' : 'Nueva lista armada', `
    <div class="edit-head"><h2>${t ? 'Editar lista armada' : 'Nueva lista armada'}</h2>${t ? `<button type="button" class="del" data-remove aria-label="Borrar lista armada">${icon('trash', 18)}</button>` : ''}</div>
    <input name="title" maxlength="40" autocomplete="off" placeholder="Nombre. Ej: Asado" value="${esc(t?.name || '')}" aria-label="Nombre">
    <div class="row">
      <input name="product" maxlength="300" autocomplete="off" placeholder="Producto. Ej: chorizo 1 kg" aria-label="Producto" enterkeyhint="done">
      <button type="button" class="btn" data-add aria-label="Agregar producto">${icon('plus', 20)}</button>
    </div>
    ${!t && pending.length ? `<button type="button" class="link" data-copy>Copiar lo que hay en la lista (${pending.length})</button>` : ''}
    <ul class="fav-list" id="draft"></ul>
    <div class="sheet-actions">
      <button type="button" class="btn" data-cancel>Cancelar</button>
      <button class="btn primary">Guardar</button>
    </div>`);
  form.classList.add('fav-sheet');
  const els = form.elements;
  const ul = form.querySelector('#draft');
  const has = (name) => draft.some((x) => normalize(x.name) === normalize(name));
  const draw = () => {
    ul.hidden = !draft.length;
    ul.innerHTML = draft.map((it, i) => `
      <li class="draft-row">
        <span class="grow">${esc(it.name)}${it.quantity ? ` <span class="muted">${esc(it.quantity)}</span>` : ''}</span>
        <select data-cat="${i}" aria-label="Categoría">${categoryOptions(knownCategory(it.category))}</select>
        <button type="button" class="del" data-del="${i}" aria-label="Quitar ${esc(it.name)}">${icon('x', 16)}</button>
      </li>`).join('');
  };
  const addTyped = () => {
    for (const it of parseListText(els.product.value)) {
      if (has(it.name) || draft.length >= 100) continue;
      const h = state.history.find((x) => normalize(x.name) === normalize(it.name));
      draft.push({ name: h?.name ?? it.name, quantity: it.quantity || null, category: h?.category || it.cat || store.get('lastCategory') || 'Almacén' });
    }
    els.product.value = '';
    draw();
    ul.lastElementChild?.scrollIntoView({ block: 'nearest' });
  };
  draw();

  form.querySelector('[data-add]').onclick = () => {
    addTyped();
    els.product.focus();
  };
  els.product.onkeydown = (e) => {
    if (e.key !== 'Enter') return;
    e.preventDefault();
    addTyped();
  };
  form.addEventListener('change', (e) => {
    const i = e.target.dataset?.cat;
    if (i != null) draft[i].category = e.target.value;
  });
  ul.onclick = (e) => {
    const i = e.target.closest('[data-del]')?.dataset.del;
    if (i == null) return;
    draft.splice(Number(i), 1);
    draw();
  };
  form.querySelector('[data-copy]')?.addEventListener('click', (e) => {
    for (const p of pending) if (!has(p.name) && draft.length < 100) draft.push({ name: p.name, quantity: p.quantity || null, category: categoryOf(p) });
    e.currentTarget.remove();
    draw();
  });
  form.querySelector('[data-remove]')?.addEventListener('click', async () => {
    if (!(await sheet({ title: `¿Borrar "${t.name}"?`, confirmText: 'Borrar', danger: true }))) return;
    const { error } = await sb.from('list_templates').delete().eq('id', t.id);
    if (error) return fail(isNetworkError(error) ? offlineError : error);
    close();
    openTemplates();
  });
  form.onsubmit = async (e) => {
    e.preventDefault();
    if (els.product.value.trim()) addTyped(); // lo que quedó escrito sin tocar el +
    const name = els.title.value.trim();
    if (!name) {
      toast('Ponele un nombre');
      return els.title.focus();
    }
    if (!draft.length) {
      toast('Agregá al menos un producto');
      return els.product.focus();
    }
    const btn = form.querySelector('.btn.primary');
    btn.disabled = true;
    const { error } = t
      ? await sb.from('list_templates').update({ name, items: draft }).eq('id', t.id)
      : await sb.from('list_templates').insert({ group_id: gid, name, items: draft });
    btn.disabled = false;
    if (error) return fail(isNetworkError(error) ? offlineError : error);
    close();
    toast('Lista guardada');
    if (state.group?.id === gid) openTemplates();
  };
}

// ───────────── Favoritos ─────────────
// Cartel con los favoritos de la lista: se tilda lo que falta y recién ahí se agrega
function openFavorites() {
  const rank = new Map(orderedCategories().map((c, i) => [c.name, i]));
  const favs = state.history
    .filter((h) => h.favorite)
    .sort((a, b) => (rank.get(a.category) ?? 99) - (rank.get(b.category) ?? 99) || a.name.localeCompare(b.name));
  const rows = favs.map((h) => {
    const inList = isPending(h.name);
    return `
      <li>
        <label class="fav-row ${inList ? 'disabled' : ''}">
          <input type="checkbox" name="fav" value="${esc(h.name_key)}" ${inList ? 'disabled' : ''}>
          ${catIcon(h.category, 18)}
          <span class="grow">${esc(h.name)}${inList ? ' <span class="muted">· ya está</span>' : ''}</span>
          ${h.quantity ? `<span class="muted">${esc(h.quantity)}</span>` : ''}
        </label>
      </li>`;
  }).join('');

  const { form, close } = openDialog('Favoritos', `
    <h2>Favoritos</h2>
    ${favs.length
      ? `<ul class="fav-list">${rows}</ul>`
      : `<p class="muted">Tocá la ${icon('star', 14)} al editar un producto para sumarlo acá.</p>`}
    <div class="sheet-actions">
      <button type="button" class="btn" data-cancel>${favs.length ? 'Cancelar' : 'Cerrar'}</button>
      ${favs.length ? '<button class="btn primary" disabled>Agregar</button>' : ''}
    </div>`);
  form.classList.add('fav-sheet');
  const btn = form.querySelector('.btn.primary');
  const checked = () => [...form.querySelectorAll('input[name=fav]:checked')];
  form.onchange = () => {
    const n = checked().length;
    btn.disabled = !n;
    btn.textContent = n ? `Agregar ${n}` : 'Agregar';
  };
  form.onsubmit = (e) => {
    e.preventDefault();
    const picked = checked().map((i) => state.history.find((h) => h.name_key === i.value)).filter(Boolean);
    close();
    picked.forEach((h) => insertItem({ name: h.name, quantity: h.quantity, category: h.category }));
    if (picked.length) toast(`Agregaste ${picked.length} favorito${picked.length === 1 ? '' : 's'}`);
  };
}

// ───────────── Pegar o compartir una lista ─────────────
// Entiende mensajes como "leche, pan y 2 kg de papa", una lista con un producto por renglón,
// o el mensaje que manda esta misma app por WhatsApp (con categorías y cantidades entre paréntesis).
// Saca saludos y pedidos: "hola me traés tomate porfa" → "tomate"
function cleanAsk(text) {
  let t = text.trim();
  let prev;
  do {
    prev = t;
    t = t
      // (?=[\s,:]|$) en vez de \b: con acentos y ñ el \b corta mal ("pañales" no es "pa" + "ñales")
      .replace(/^(hola+|buenas|buen d[ií]a|che|ma|pa|mami|papi|amor|porfa|por favor)(?=[\s,:]|$)[\s,:]*/i, '')
      .replace(/^(me\s+|nos\s+)?(tra[eé]s|tra[eé]|traeme|compr[aá]s|compr[aá]|comprame|pod[eé]s comprar|necesito|necesitamos|falta|faltan|hay que comprar|anot[aá])(?=[\s,:]|$)[\s,:]*/i, '')
      .replace(/[\s,]+(porfa|por favor|gracias)$/i, '')
      .trim();
  } while (t !== prev);
  return t;
}

function parseListText(text) {
  const out = [];
  let cat = null;
  for (const raw of String(text).replace(/\r/g, '').split('\n')) {
    const plain = raw.replace(/[*_~]/g, '').replace(/\p{Extended_Pictographic}|️|‍/gu, '').trim();
    if (!plain) continue;
    // Renglones que son una categoría ("Verdulería") o el título del mensaje ("*Familia*")
    const hint = allCats().find((c) => normalize(c.name) === normalize(plain.replace(/:$/, '')));
    if (hint) {
      cat = hint.name;
      continue;
    }
    if (/^\s*\*[^*]+\*\s*$/.test(raw.replace(/\p{Extended_Pictographic}|️/gu, ''))) continue;
    if (/^https?:\/\//i.test(plain)) continue;

    const line = plain.replace(/^([-•·+>]|\d+[.)])\s*/, '');
    for (let part of line.split(/\s*[,;]\s*|\s+y\s+|\s+e\s+/i)) {
      part = cleanAsk(part.replace(/\s+[—–-]\s+.*$/, '').replace(/[¿?¡!.]/g, '')); // " — nota" se descarta
      if (!part) continue;
      let num = null;
      let unit = null;
      const paren = part.match(/^(.*?)\s*\(([^)]+)\)$/); // "Leche (2 l)"
      if (paren) {
        part = paren[1];
        ({ num, unit } = parseQty(paren[2]));
      }
      const times = part.match(/^(.*?)\s*[x×]\s*(\d+)$/i); // "Huevos x12"
      if (!num && times) {
        part = times[1];
        num = times[2];
        unit = 'u';
      }
      const trail = part.match(/^(.*?)\s+(\d+(?:[.,]\d+)?)\s*(kg|kilos?|g|gr|gramos?|l|lts?|litros?|ml|cc)$/i); // "Papa 2kg"
      if (!num && trail) {
        part = trail[1];
        num = trail[2];
        unit = unitKey(trail[3]);
      }
      const spoken = parseSpoken(part); // "2 kilos de papa"
      if (!num && spoken.num) {
        num = spoken.num;
        unit = spoken.unit;
      }
      const name = spoken.name.trim();
      if (!name || name.length > 100 || out.some((o) => normalize(o.name) === normalize(name))) continue;
      out.push({ name, quantity: formatQty(num, unit), cat });
    }
  }
  return out.slice(0, 60);
}

function openPasteDialog(items) {
  const fallback = store.get('lastCategory') || 'Almacén';
  const rows = items.map((it, i) => {
    // Categoría preseleccionada: la de la última vez, la del mensaje o la última usada. Se puede cambiar acá.
    const h = state.history.find((x) => normalize(x.name) === normalize(it.name));
    const inList = isPending(it.name);
    return `
      <li class="paste-row">
        <label class="fav-row ${inList ? 'disabled' : ''}">
          <input type="checkbox" name="pick" value="${i}" ${inList ? 'disabled' : 'checked'}>
          <span class="grow">${esc(h?.name ?? it.name)}${inList ? ' <span class="muted">· ya está</span>' : ''}</span>
          ${it.quantity ? `<span class="muted">${esc(it.quantity)}</span>` : ''}
        </label>
        ${inList ? '' : `<select name="cat-${i}" class="paste-cat" aria-label="Categoría">${categoryOptions(h?.category || it.cat || fallback)}</select>`}
      </li>`;
  }).join('');

  const { form, close } = openDialog('Agregar productos', `
    <h2>Agregar productos</h2>
    <ul class="fav-list">${rows}</ul>
    <div class="sheet-actions">
      <button type="button" class="btn" data-cancel>Cancelar</button>
      <button class="btn primary">Agregar</button>
    </div>`);
  form.classList.add('fav-sheet');
  const btn = form.querySelector('.btn.primary');
  const picked = () => [...form.querySelectorAll('input[name=pick]:checked')].map((i) => Number(i.value));
  const update = () => {
    const n = picked().length;
    btn.disabled = !n;
    btn.textContent = n ? `Agregar ${n}` : 'Agregar';
  };
  form.onchange = update;
  update();
  form.onsubmit = (e) => {
    e.preventDefault();
    const list = picked();
    const cats = list.map((i) => form.elements[`cat-${i}`]?.value);
    close();
    list.forEach((i, k) => {
      const it = items[i];
      const h = state.history.find((x) => normalize(x.name) === normalize(it.name));
      insertItem({ name: h?.name ?? it.name, quantity: it.quantity, category: cats[k] || fallback });
    });
    if (list.length) toast(`Agregaste ${list.length} producto${list.length === 1 ? '' : 's'}`);
  };
}

// Lo que llegó compartido desde otra app o desde un atajo del ícono, una vez abierta la lista
function handlePending() {
  const shared = store.get('pendingShare');
  if (shared) {
    store.set('pendingShare', null);
    const items = parseListText(shared);
    if (items.length) openPasteDialog(items);
    else toast('No encontré productos en lo que compartiste');
  }
  const action = store.get('pendingAction');
  if (action) {
    store.set('pendingAction', null);
    if (action === 'shop') setShopMode(true);
    if (action === 'add') document.querySelector('#add-form input[name=name]')?.focus();
  }
}

// ───────────── Historial de compras ─────────────
const DAY_MS = 86400000;
const startOfDay = (d) => new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime();
function daysAgoText(iso) {
  const days = Math.round((startOfDay(new Date()) - startOfDay(new Date(iso))) / DAY_MS);
  if (days <= 0) return 'hoy';
  if (days === 1) return 'ayer';
  if (days < 30) return `hace ${days} días`;
  const months = Math.round(days / 30);
  return months === 1 ? 'hace un mes' : `hace ${months} meses`;
}
function dayTitle(iso) {
  const d = new Date(iso);
  const days = Math.round((startOfDay(new Date()) - startOfDay(d)) / DAY_MS);
  if (days === 0) return 'Hoy';
  if (days === 1) return 'Ayer';
  const text = d.toLocaleDateString('es-AR', { weekday: 'long', day: 'numeric', month: 'long' });
  return text.charAt(0).toUpperCase() + text.slice(1);
}

async function loadPurchases(gid) {
  const since = new Date(Date.now() - 90 * DAY_MS).toISOString();
  const { data, error } = await sb
    .from('purchases')
    .select('*')
    .eq('group_id', gid)
    .gte('bought_at', since)
    .order('bought_at', { ascending: false })
    .limit(500);
  if (!error) {
    cacheSet(`purchases:${gid}`, data);
    return data;
  }
  if (!isNetworkError(error)) fail(error);
  return cacheGet(`purchases:${gid}`);
}

// Pantalla con lo comprado en los últimos 3 meses, agrupado por día. Se puede buscar un producto.
async function renderPurchases() {
  const g = state.group;
  if (!g) return;
  setShopMode(false);
  window.scrollTo(0, 0);
  app.innerHTML = `
    <header class="top">
      <button class="btn ghost icon" id="back" aria-label="Volver">${icon('back', 22)}</button>
      <div class="grow">
        <h1>Historial</h1>
        <p class="muted">${esc(g.name)}</p>
      </div>
    </header>
    <input id="purchase-search" placeholder="Buscar un producto" autocomplete="off" class="search">
    <div id="purchases"><p class="loading">Cargando…</p></div>`;
  document.getElementById('back').onclick = () => {
    renderGroup();
    renderMembers();
    renderList();
  };

  const data = await loadPurchases(g.id);
  if (state.group?.id !== g.id || !document.getElementById('purchases')) return;
  const draw = () => {
    const el = document.getElementById('purchases');
    if (!el) return;
    if (!data) {
      el.innerHTML = `<div class="empty">${icon('cloudOff', 18)} Sin conexión</div>`;
      return;
    }
    const q = normalize(document.getElementById('purchase-search').value.trim());
    const rows = q ? data.filter((p) => normalize(p.name).includes(q)) : data;
    if (!rows.length) {
      el.innerHTML = `<div class="empty">${q ? 'No se compró en los últimos 3 meses' : 'Todavía no hay compras. Aparecen acá cuando se tacha algo de la lista.'}</div>`;
      return;
    }
    // Al buscar, arriba: cuándo fue la última vez y cuántas veces se compró
    const lastPrice = rows.find((p) => p.price != null);
    // Sin buscar, arriba: cuánto se gastó este mes (de lo que tiene precio anotado)
    const now = new Date();
    const month = rows.filter((p) => { const d = new Date(p.bought_at); return d.getMonth() === now.getMonth() && d.getFullYear() === now.getFullYear(); });
    const monthSpent = sumPrices(month);
    const summary = q ? `
      <div class="card purchase-summary">
        <strong>${esc(rows[0].name)}</strong>
        <span class="muted">Última vez ${daysAgoText(rows[0].bought_at)} · ${rows.length} ${rows.length === 1 ? 'vez' : 'veces'} en 3 meses</span>
        ${lastPrice ? `<span class="muted">Último precio: ${fmtMoney(lastPrice.price)} (${daysAgoText(lastPrice.bought_at)})</span>` : ''}
      </div>` : monthSpent ? `
      <div class="card purchase-summary">
        <span class="muted">Gastado en ${now.toLocaleDateString('es-AR', { month: 'long' })}</span>
        <strong class="big-money">${fmtMoney(monthSpent)}</strong>
      </div>` : '';
    const days = [];
    for (const p of rows) {
      const title = dayTitle(p.bought_at);
      if (days.at(-1)?.title !== title) days.push({ title, items: [] });
      days.at(-1).items.push(p);
    }
    el.innerHTML = summary + days.map((d) => `
      <section class="cat">
        <h3>${esc(d.title)} <span class="count">${d.items.length}</span>${sumPrices(d.items) ? `<span class="spent">${fmtMoney(sumPrices(d.items))}</span>` : ''}</h3>
        <ul>${d.items.map((p) => `
          <li class="purchase">
            ${catIcon(p.category, 16)}
            <span class="grow">${esc(p.name)}${p.quantity ? ` <span class="qty-tag">${esc(p.quantity)}</span>` : ''}</span>
            ${p.price != null ? `<span class="purchase-price">${fmtMoney(p.price)}</span>` : ''}
            <span class="meta">${esc(nameOf(p.bought_by))}</span>
          </li>`).join('')}
        </ul>
      </section>`).join('');
  };
  document.getElementById('purchase-search').oninput = draw;
  draw();
}

// ───────────── "¿Falta algo?": lo que se está por terminar ─────────────
// Con el historial de compras calcula cada cuántos días se compra cada cosa (hacen falta 3 compras
// en días distintos). Si ya pasó ese tiempo y no está en la lista, lo sugiere. Tocar solo completa el formulario.
async function refreshPurchases() {
  const gid = state.group?.id;
  if (!gid) return;
  const data = await loadPurchases(gid);
  if (state.group?.id !== gid || !data) return;
  state.purchases = data;
  renderPredict();
}

function predictions() {
  const byName = new Map();
  for (const p of state.purchases || []) {
    const key = normalize(p.name);
    if (!byName.has(key)) byName.set(key, { p, days: new Set() }); // la primera es la más reciente
    byName.get(key).days.add(startOfDay(new Date(p.bought_at)));
  }
  const today = startOfDay(new Date());
  const out = [];
  for (const { p, days } of byName.values()) {
    const d = [...days].sort((a, b) => a - b);
    if (d.length < 3) continue;
    const gaps = d.slice(1).map((x, i) => (x - d[i]) / DAY_MS).sort((a, b) => a - b);
    const every = gaps[Math.floor(gaps.length / 2)]; // la mediana: no se deja llevar por una compra rara
    const since = (today - d.at(-1)) / DAY_MS;
    if (every >= 2 && since >= every * 0.9 && since <= every * 4 && !isPending(p.name)) out.push({ p, ratio: since / every });
  }
  return out.sort((a, b) => b.ratio - a.ratio).slice(0, 4).map((x) => x.p);
}

function renderPredict() {
  const el = document.getElementById('predict');
  if (!el) return;
  const gid = state.group?.id;
  const list = store.get(`predictHidden:${gid}`) === todayISO() || !pref('predict') ? [] : predictions();
  el.hidden = !list.length;
  if (!list.length) return (el.innerHTML = '');
  el.innerHTML = `
    <span class="predict-title">¿Falta algo?</span>
    <div class="predict-chips">
      ${list.map((p) => `<button type="button" class="chip-btn" data-predict="${esc(p.name)}">${icon('plus', 14)} ${esc(p.name)}</button>`).join('')}
      <button type="button" class="predict-close" data-predict-hide aria-label="Ocultar por hoy">${icon('x', 16)}</button>
    </div>`;
}

function onPredictClick(e) {
  if (e.target.closest('[data-predict-hide]')) {
    store.set(`predictHidden:${state.group.id}`, todayISO());
    return renderPredict();
  }
  const name = e.target.closest('[data-predict]')?.dataset.predict;
  if (!name) return;
  const p = state.purchases.find((x) => x.name === name);
  const h = state.history.find((x) => normalize(x.name) === normalize(name)) || { name, category: p?.category, quantity: p?.quantity };
  const form = document.getElementById('add-form');
  if (!form) return;
  fillFromHistory(form, h);
  form.scrollIntoView({ behavior: 'smooth', block: 'center' });
}

// ───────────── "Mamá está comprando ahora" ─────────────
// Cada uno avisa por el canal en vivo de la lista si tiene el modo súper prendido. No es una notificación:
// solo lo ve quien tiene la app abierta en esa lista.
function trackPresence() {
  state.channel?.track({ shopping: !!state.shopMode, name: state.members.find((m) => m.id === uid())?.name || state.profile?.display_name || '' }).catch?.(() => {});
}

function renderShoppers() {
  const el = document.getElementById('shoppers');
  if (!el || !state.channel) return;
  const ps = state.channel.presenceState();
  const names = Object.entries(ps)
    .filter(([key, metas]) => key !== uid() && metas.some((m) => m.shopping))
    .map(([key, metas]) => state.members.find((m) => m.id === key)?.name || metas[0]?.name || 'Alguien');
  el.hidden = !names.length;
  el.innerHTML = names.length
    ? `<span class="live-dot"></span>${icon('cart', 16)} <span>${esc(names.join(' y '))} ${names.length > 1 ? 'están' : 'está'} comprando ahora</span>`
    : '';
}

// ───────────── Festejo al terminar la compra ─────────────
function celebrate() {
  const done = visibleItems().filter((i) => i.checked);
  const firstCheck = Math.min(...done.map((i) => new Date(i.checked_at).getTime()).filter(Boolean));
  const mins = Math.round((Date.now() - firstCheck) / 60000);
  const summary = [`${done.length} productos`];
  if (mins >= 2 && mins <= 180) summary.push(`${mins} minutos`);

  const wrap = document.createElement('div');
  wrap.className = 'celebrate';
  wrap.innerHTML = `
    <canvas></canvas>
    <div class="celebrate-card">
      <span class="celebrate-icon">${icon('checkCircle', 40)}</span>
      <strong>¡Compra terminada!</strong>
      <span class="muted">${summary.join(' · ')}</span>
    </div>`;
  document.body.append(wrap);
  navigator.vibrate?.([30, 60, 30]);
  const close = () => {
    wrap.classList.add('closing');
    setTimeout(() => wrap.remove(), 250);
  };
  wrap.onclick = close;
  setTimeout(close, 3200);

  // Papelitos (si el celular no tiene pedido "reducir movimiento")
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const canvas = wrap.querySelector('canvas');
  const ctx = canvas.getContext('2d');
  const dpr = devicePixelRatio || 1;
  canvas.width = innerWidth * dpr;
  canvas.height = innerHeight * dpr;
  ctx.scale(dpr, dpr);
  const colors = ['#16a34a', '#22c55e', '#86efac', '#15803d', '#15291d', '#bbf7d0']; // verdes y negro de la app
  const bits = Array.from({ length: 140 }, () => ({
    x: innerWidth / 2 + (Math.random() - 0.5) * 80,
    y: innerHeight * 0.45,
    vx: (Math.random() - 0.5) * 14,
    vy: -Math.random() * 16 - 6,
    w: 6 + Math.random() * 6,
    h: 4 + Math.random() * 4,
    r: Math.random() * Math.PI,
    vr: (Math.random() - 0.5) * 0.3,
    c: colors[(Math.random() * colors.length) | 0],
  }));
  const start = performance.now();
  (function frame(now) {
    if (!wrap.isConnected || now - start > 3000) return;
    ctx.clearRect(0, 0, innerWidth, innerHeight);
    for (const b of bits) {
      b.vy += 0.45;
      b.vx *= 0.99;
      b.x += b.vx;
      b.y += b.vy;
      b.r += b.vr;
      ctx.save();
      ctx.translate(b.x, b.y);
      ctx.rotate(b.r);
      ctx.fillStyle = b.c;
      ctx.fillRect(-b.w / 2, -b.h / 2, b.w, b.h);
      ctx.restore();
    }
    requestAnimationFrame(frame);
  })(start);
}

// ───────────── Nombre de la lista y miembros (solo quien la creó) ─────────────
async function renameGroup() {
  const g = state.group;
  const name = (await sheet({ title: 'Nombre de la lista', input: { value: g.name, maxlength: 60 }, confirmText: 'Guardar' }))?.trim();
  if (!name || name === g.name) return;
  const { error } = await sb.from('groups').update({ name }).eq('id', g.id);
  if (error) return fail(isNetworkError(error) ? { message: 'Sin conexión: probá de nuevo cuando vuelva la señal' } : error);
  g.name = name;
  const title = document.getElementById('group-title');
  if (title) title.textContent = name;
  toast('Nombre cambiado');
}

// Cómo le digo yo a otra persona. Solo lo ve quien lo pone. Devuelve true si cambió.
async function editLabel(memberId) {
  const m = state.members.find((x) => x.id === memberId);
  if (!m) return false;
  const old = cacheGet('labels')?.[memberId] || '';
  const value = await sheet({
    title: `¿Cómo le decís a ${m.own || m.name}?`,
    input: { value: old, placeholder: 'Ej: Mamá', maxlength: 40 },
    confirmText: 'Guardar',
    extra: old ? { label: 'Quitar', value: '' } : undefined,
  });
  if (value == null) return false;
  const label = value.trim();
  if (label === old) return false;
  const { error } = label
    ? await sb.from('member_labels').upsert({ owner: uid(), member: memberId, label })
    : await sb.from('member_labels').delete().eq('owner', uid()).eq('member', memberId);
  if (error) {
    fail(isNetworkError(error) ? offlineError : error);
    return false;
  }
  return true;
}

async function removeMember(memberId) {
  const m = state.members.find((x) => x.id === memberId);
  if (!m) return;
  const ok = await sheet({ title: `¿Sacar a ${m.name} de la lista?`, confirmText: 'Sacar', danger: true });
  if (!ok) return;
  const { error } = await sb.rpc('remove_member', { p_group: state.group.id, p_user: memberId });
  if (error) return fail(isNetworkError(error) ? { message: 'Sin conexión: probá de nuevo cuando vuelva la señal' } : error);
  toast(`${m.name} ya no está en la lista`);
  loadMembers();
}

function renderList() {
  const el = document.getElementById('list');
  if (!el) return;
  renderPredict(); // lo que ya está en la lista no se sugiere
  const items = visibleItems();
  updateBadge();
  if (!items.length) {
    el.innerHTML = `<div class="empty">La lista está vacía.<br>¡Agregá lo primero que falte en casa!</div>`;
    return;
  }

  // En modo súper, lo que recién no había baja a su propia sección para no estorbar
  const missing = state.shopMode ? items.filter((i) => !i.checked && naFresh(i)) : [];
  const pending = items.filter((i) => !i.checked && !missing.includes(i));
  const done = items
    .filter((i) => i.checked)
    .sort((a, b) => (b.checked_at || '').localeCompare(a.checked_at || ''));
  const allSections = orderedCategories()
    .map((c) => ({ ...c, items: pending.filter((i) => categoryOf(i) === c.name) }))
    .filter((c) => c.items.length);
  // "Para mí": lo que alguien marcó como "lo compro yo"
  const mine = pending.filter((i) => i.assigned_to === uid());
  const showMine = state.members.length > 1 && mine.length > 0 && mine.length < pending.length;
  if (state.filter === MINE ? !showMine : !allSections.some((c) => c.name === state.filter)) state.filter = 'Todas';
  const showAll = state.filter === 'Todas';
  const sections = showAll
    ? allSections
    : state.filter === MINE
      ? allSections.map((c) => ({ ...c, items: c.items.filter((i) => i.assigned_to === uid()) })).filter((c) => c.items.length)
      : allSections.filter((c) => c.name === state.filter);
  const chips = [{ name: 'Todas', items: pending }, ...(showMine ? [{ name: MINE, items: mine, user: true }] : []), ...allSections];
  const spent = sumPrices(done);

  el.innerHTML = `
    ${allSections.length > 1 || showMine ? `
      <div class="chips">
        ${chips.map((c) => `
          <button class="chip-btn ${c.name === state.filter ? 'active' : ''}" data-filter="${c.name}">
            ${c.svg ? catIcon(c.name, 14) : c.user ? icon('user', 14) : ''} ${c.name} <span>${c.items.length}</span>
          </button>`).join('')}
      </div>` : ''}
    ${sections.map((c) => `
      <section class="cat">
        <h3>${catIcon(c.name, 15)} ${c.name} <span class="count">${c.items.length}</span></h3>
        <ul>${c.items.map(itemRow).join('')}</ul>
      </section>`).join('')}
    ${pending.length ? '' : `<div class="empty">${icon('checkCircle', 18)} ¡Está todo comprado!</div>`}
    ${missing.length && showAll ? `
      <section class="cat missing">
        <h3>${icon('x', 15)} No había <span class="count">${missing.length}</span></h3>
        <ul>${missing.map(itemRow).join('')}</ul>
      </section>` : ''}
    ${done.length && showAll ? `
      <section class="cat bought">
        <h3>Comprados <span class="count">${done.length}</span>${spent ? `<span class="spent">${fmtMoney(spent)}</span>` : ''}<button class="link" id="clear-done">Borrar comprados</button></h3>
        <ul>${done.map(itemRow).join('')}</ul>
      </section>` : ''}`;
  fillPhotos(el);
}
const MINE = 'Para mí';

// ───────────── Nota fija de la lista ─────────────
// "Miércoles 25% con Galicia": un renglón chiquito debajo del nombre. Solo se ve si hay algo escrito.
function renderNote() {
  const el = document.getElementById('group-note');
  if (!el) return;
  el.hidden = !state.group?.note;
  el.querySelector('span').textContent = state.group?.note || '';
}
async function editGroupNote() {
  const g = state.group;
  if (!g) return;
  const value = await sheet({
    title: 'Nota de la lista',
    input: { value: g.note || '', placeholder: 'Ej: Miércoles 25% con Galicia', maxlength: 140 },
    confirmText: 'Guardar',
    extra: g.note ? { label: 'Quitar', value: '' } : undefined,
  });
  if (value == null) return;
  const { data, error } = await sb.rpc('set_group_note', { p_group: g.id, p_note: value });
  if (error) return fail(isNetworkError(error) ? offlineError : error);
  g.note = data;
  renderNote();
}

// ───────────── "No había" ─────────────
// Se marca en el súper y queda en la lista para la próxima. "Recién" = en las últimas 12 horas.
const naFresh = (i) => !!i.unavailable_at && Date.now() - new Date(i.unavailable_at).getTime() < 12 * 3600000;
function markMissing(id) {
  const item = state.items.find((i) => i.id === id);
  if (!item) return;
  const unavailable_at = naFresh(item) ? null : new Date().toISOString();
  item.unavailable_at = unavailable_at;
  renderList();
  queue({ op: 'update', id, changes: { unavailable_at }, local: { unavailable_at } });
  navigator.vibrate?.(8);
}

// ───────────── El orden del súper se aprende solo ─────────────
// En modo súper se anota en qué orden se van tachando las categorías. Con 2 compras o más, si el
// recorrido no coincide con el orden de la lista, se ofrece acomodarla. Queda guardado en este celular.
// Se va guardando mientras se compra: si cierran la app en el súper, cuenta igual la próxima vez
let walk = cacheGet('walkCur'); // { gid, cats: [...] }
function recordWalk(cat) {
  const gid = state.group?.id;
  if (!walk || walk.gid !== gid) {
    finishWalk();
    walk = { gid, cats: [] };
  }
  if (!walk.cats.includes(cat)) walk.cats.push(cat);
  cacheSet('walkCur', walk);
}
function finishWalk() {
  const w = walk;
  walk = null;
  store.set('c:walkCur', null);
  if (!w || w.cats.length < 3) return;
  const sessions = [...(cacheGet(`walks:${w.gid}`) || []), w.cats].slice(-6);
  cacheSet(`walks:${w.gid}`, sessions);
}
// Las categorías recorridas se ordenan por su posición promedio; las demás quedan donde estaban
function learnedOrder(sessions, current) {
  const sum = {};
  const n = {};
  for (const s of sessions) s.forEach((c, i) => {
    sum[c] = (sum[c] || 0) + i / Math.max(1, s.length - 1);
    n[c] = (n[c] || 0) + 1;
  });
  const seen = current.filter((c) => n[c]).sort((a, b) => sum[a] / n[a] - sum[b] / n[b]);
  let k = 0;
  return current.map((c) => (n[c] ? seen[k++] : c));
}
async function suggestOrder() {
  const g = state.group;
  if (!g) return;
  const sessions = cacheGet(`walks:${g.id}`) || [];
  if (sessions.length < 2) return;
  const current = orderedCategories().map((c) => c.name);
  const learned = learnedOrder(sessions, current);
  const sig = learned.join('|');
  if (sig === current.join('|') || store.get(`walkAsked:${g.id}`) === sig) return;
  store.set(`walkAsked:${g.id}`, sig);
  const walked = learned.filter((c) => sessions.some((s) => s.includes(c)));
  const ok = await sheet({
    title: '¿Ordeno la lista como recorrés el súper?',
    message: walked.join(' → '),
    confirmText: 'Ordenar',
    cancelText: 'No, gracias',
  });
  if (!ok) return;
  const { error } = await sb.rpc('set_category_order', { p_group: g.id, p_order: learned });
  if (error) return fail(isNetworkError(error) ? offlineError : error);
  g.category_order = learned;
  renderList();
  toast('Listo: la lista sigue tu recorrido');
}

// ───────────── Precio ─────────────
const fmtMoney = (n) => `$ ${Number(n).toLocaleString('es-AR', { minimumFractionDigits: n % 1 ? 2 : 0, maximumFractionDigits: 2 })}`;
// "1.200", "1200,50", "$ 1.200,5" → número; vacío → null; si no se entiende → NaN
function parseMoney(s) {
  let t = String(s ?? '').replace(/[$\s]/g, '');
  if (!t) return null;
  if (t.includes(',')) t = t.replace(/\./g, '').replace(',', '.');
  else if (/^\d{1,3}(\.\d{3})+$/.test(t)) t = t.replace(/\./g, '');
  const n = Number(t);
  return Number.isFinite(n) && n >= 0 && n < 1e8 ? Math.round(n * 100) / 100 : NaN;
}
const sumPrices = (list) => list.reduce((s, x) => s + (Number(x.price) || 0), 0);

async function askPrice(id) {
  const item = state.items.find((i) => i.id === id);
  if (!item) return;
  const has = item.price != null;
  const value = await sheet({
    title: item.name,
    input: { value: has ? String(item.price).replace('.', ',') : '', placeholder: 'Precio $', inputmode: 'decimal', maxlength: 14 },
    confirmText: 'Guardar',
    extra: has ? { label: 'Quitar', value: '' } : undefined,
  });
  if (value == null) return;
  const price = parseMoney(value);
  if (Number.isNaN(price)) return toast('Ese precio no se entiende');
  item.price = price;
  renderList();
  queue({ op: 'update', id, changes: { price }, local: { price } });
}

// ───────────── Fotos ─────────────
// Son privadas (solo las ve la familia de esa lista): se piden links que duran una semana y quedan guardados.
const PHOTO_TTL = 7 * 86400;
let photoUrls = cacheGet('photoUrls') || {}; // carpeta/archivo → { url, exp }
const photoUrl = (path) => {
  const p = photoUrls[path];
  return p && p.exp > Date.now() + 3600000 ? p.url : null;
};

async function loadPhotoUrls(paths) {
  const missing = [...new Set(paths)].filter((p) => p && !photoUrl(p));
  if (!missing.length || !navigator.onLine) return false;
  const { data, error } = await sb.storage.from('fotos').createSignedUrls(missing, PHOTO_TTL);
  if (error || !data) return false;
  const exp = Date.now() + PHOTO_TTL * 1000;
  for (const d of data) if (d.signedUrl) photoUrls[d.path] = { url: d.signedUrl, exp };
  for (const [k, v] of Object.entries(photoUrls)) if (v.exp < Date.now()) delete photoUrls[k];
  cacheSet('photoUrls', photoUrls);
  return true;
}

function fillPhotos(root) {
  const imgs = [...root.querySelectorAll('img[data-photo]')];
  const put = () => imgs.forEach((img) => {
    const url = photoUrl(img.dataset.photo);
    if (url && img.getAttribute('src') !== url) img.src = url;
  });
  put();
  if (imgs.some((img) => !photoUrl(img.dataset.photo))) loadPhotoUrls(imgs.map((img) => img.dataset.photo)).then((ok) => ok && put());
}

// Se achica en el celular (1024 px, JPG) para que suba rápido y no gaste datos
async function shrinkPhoto(file) {
  let src = await createImageBitmap(file, { imageOrientation: 'from-image' }).catch(() => null);
  if (!src) {
    src = await new Promise((resolve, reject) => {
      const img = new Image();
      img.onload = () => resolve(img);
      img.onerror = () => reject(new Error('No se pudo abrir la foto'));
      img.src = URL.createObjectURL(file);
    });
  }
  const k = Math.min(1, 1024 / Math.max(src.width, src.height));
  const canvas = document.createElement('canvas');
  canvas.width = Math.round(src.width * k);
  canvas.height = Math.round(src.height * k);
  canvas.getContext('2d').drawImage(src, 0, 0, canvas.width, canvas.height);
  return new Promise((resolve) => canvas.toBlob(resolve, 'image/jpeg', 0.72));
}

async function uploadPhoto(file) {
  if (!navigator.onLine) throw offlineError;
  const blob = await shrinkPhoto(file);
  const path = `${state.group.id}/${newId()}.jpg`;
  const { error } = await sb.storage.from('fotos').upload(path, blob, { contentType: 'image/jpeg', cacheControl: '604800' });
  if (error) throw error;
  return path;
}

function showPhoto(path) {
  const url = path && photoUrl(path);
  if (!url) return toast(navigator.onLine ? 'Cargando la foto…' : 'Sin conexión: la foto no se puede ver');
  const wrap = document.createElement('div');
  wrap.className = 'photo-view';
  wrap.innerHTML = `<img src="${esc(url)}" alt="Foto del producto">`;
  const close = () => {
    wrap.remove();
    document.removeEventListener('keydown', onKey);
  };
  const onKey = (e) => e.key === 'Escape' && close();
  wrap.onclick = close;
  document.addEventListener('keydown', onKey);
  document.body.append(wrap);
}

function itemRow(i) {
  // Quién lo agregó (o quién lo compró, si está tachado). Si la lista es de una sola persona, no hace falta.
  const who = nameOf(i.checked ? i.checked_by : i.added_by);
  // Si alguien dijo "lo compro yo", eso le gana a quién lo agregó
  const buyer = !i.checked && i.assigned_to ? i.assigned_to : null;
  const na = !i.checked && i.unavailable_at;
  const meta = na
    ? `<span class="meta na">No había ${esc(daysAgoText(i.unavailable_at))}</span>`
    : state.members.length < 2
    ? ''
    : buyer
      ? `<span class="meta who assigned ${buyer === uid() ? 'mine' : ''}">${icon('user', 12)} ${esc(buyer === uid() ? 'Lo comprás vos' : `Lo compra ${nameOf(buyer)}`)}</span>`
      : `<span class="meta who" aria-label="${i.checked ? 'Comprado' : 'Agregado'} por ${esc(who)}">${esc(who.charAt(0).toUpperCase() + who.slice(1))}</span>`;
  const photo = i.photo ? `<button class="thumb" data-action="photo" aria-label="Ver foto"><img data-photo="${esc(i.photo)}" alt=""></button>` : '';
  // Precio: en modo súper, lo tachado muestra "+ $" para anotarlo
  const price = i.price != null || (i.checked && state.shopMode)
    ? `<button class="price-btn ${i.price != null ? 'set' : ''}" data-action="price" aria-label="Precio">${i.price != null ? fmtMoney(i.price) : '+ $'}</button>`
    : '';
  // Detrás de cada producto: verde con tilde (deslizar a la derecha) y rojo con tacho (a la izquierda)
  return `
    <li class="swipe-row">
      <span class="swipe-bg swipe-bg-right">${icon(i.checked ? 'undo' : 'check', 22)}</span>
      <span class="swipe-bg swipe-bg-left">${icon('trash', 22)}</span>
      <div class="item ${i.checked ? 'checked' : ''}" data-id="${i.id}">
        <button class="check" data-action="toggle" aria-label="${i.checked ? 'Desmarcar' : 'Marcar como comprado'}">${i.checked ? icon('check', 16) : ''}</button>
        <div class="info" data-action="toggle">
          <span class="name">${esc(i.name)}${i.quantity ? ` <span class="qty-tag">${esc(i.quantity)}</span>` : ''}</span>
          ${i.note ? `<span class="note">${icon('note', 13)} ${esc(i.note)}</span>` : ''}
          ${meta}
        </div>
        ${photo}${price}
        ${state.shopMode && !i.checked ? `<button class="na-btn" data-action="na">${naFresh(i) ? 'Deshacer' : 'No hay'}</button>` : ''}
        <button class="del note-btn" data-action="edit" aria-label="Editar">${icon('note', 18)}</button>
        <button class="del" data-action="delete" aria-label="Borrar">${icon('x', 18)}</button>
      </div>
    </li>`;
}

// ───────────── Deslizar: derecha = comprado, izquierda = borrar ─────────────
const SWIPE_AT = 90; // píxeles que hay que deslizar para que cuente
let swipeClickBlock = 0;

function enableSwipe(listEl) {
  let s = null;
  const reset = (row) => {
    row.style.transform = '';
    row.parentElement.removeAttribute('data-swipe');
    row.classList.remove('swiping', 'swipe-ready');
  };
  listEl.addEventListener('pointerdown', (e) => {
    if (e.pointerType === 'mouse' || e.button > 0) return;
    const row = e.target.closest('.item');
    if (!row) return;
    s = { row, id: e.pointerId, x: e.clientX, y: e.clientY, dx: 0, active: false };
  });
  listEl.addEventListener('pointermove', (e) => {
    if (!s || e.pointerId !== s.id) return;
    const dx = e.clientX - s.x;
    const dy = e.clientY - s.y;
    if (!s.active) {
      // Si el dedo va más para arriba/abajo que para el costado, es scroll: no se toca
      if (Math.abs(dy) > 10 && Math.abs(dy) > Math.abs(dx)) return (s = null);
      if (Math.abs(dx) < 12) return;
      s.active = true;
      s.row.classList.add('swiping');
      try { s.row.setPointerCapture(e.pointerId); } catch {}
    }
    // En modo súper no se borra deslizando
    const x = state.shopMode ? Math.max(0, dx) : dx;
    s.dx = x;
    s.row.style.transform = `translateX(${x}px)`;
    s.row.parentElement.dataset.swipe = x > 0 ? 'right' : x < 0 ? 'left' : '';
    const ready = Math.abs(x) >= SWIPE_AT;
    if (ready && !s.row.classList.contains('swipe-ready')) navigator.vibrate?.(8);
    s.row.classList.toggle('swipe-ready', ready);
  });
  const end = () => {
    if (!s) return;
    const { row, dx, active } = s;
    s = null;
    if (!active) return;
    swipeClickBlock = Date.now() + 400;
    const id = row.dataset.id;
    if (dx >= SWIPE_AT) {
      reset(row);
      toggleItem(id);
    } else if (dx <= -SWIPE_AT) {
      row.classList.remove('swiping');
      row.style.transform = 'translateX(-110%)';
      setTimeout(() => deleteItem(id), 160);
    } else {
      reset(row);
    }
  };
  listEl.addEventListener('pointerup', end);
  listEl.addEventListener('pointercancel', () => {
    if (s?.active) reset(s.row);
    s = null;
  });
}

// ───────────── Acciones sobre productos ─────────────
async function addItem(form) {
  const f = Object.fromEntries(new FormData(form));
  const name = f.name.trim();
  if (!name) return;
  if (isPending(name)) return toast(`"${name}" ya está en la lista`);
  store.set('lastCategory', f.category);
  form.elements.name.value = '';
  form.elements.qty_num.value = '';
  delete form.dataset.unitTouched;
  form.elements.unit.value = defaultUnit(f.category);
  form.elements.name.focus();
  document.getElementById('suggest').hidden = true;
  insertItem({ name, quantity: formatQty(f.qty_num, f.unit), category: f.category });
}

async function insertItem({ name, quantity, category }) {
  if (isPending(name)) return toast(`"${name}" ya está en la lista`);
  if (state.filter !== 'Todas' && state.filter !== category) state.filter = 'Todas';
  // El id se crea acá, así el producto aparece al instante aunque no haya señal
  const row = { id: newId(), group_id: state.group.id, name, quantity: quantity || null, category, added_by: uid() };
  // La foto que tenía ese producto la otra vez vuelve sola (la base hace lo mismo al guardarlo)
  const photo = state.history.find((h) => h.name_key === name.trim().toLowerCase())?.photo || null;
  const local = { ...row, checked: false, checked_by: null, checked_at: null, note: null, price: null, assigned_to: null, photo, created_at: new Date().toISOString() };
  state.items.push(local);
  renderList();
  queue({ op: 'insert', row, local }); // al subirse se vuelve a traer el historial
  noteAdded(name);
}

// Ventana centrada propia (la usan los editores que tienen más de un campo)
function openDialog(label, inner) {
  const wrap = document.createElement('div');
  wrap.className = 'sheet-backdrop';
  wrap.innerHTML = `<form class="sheet" role="dialog" aria-modal="true" aria-label="${esc(label)}">${inner}</form>`;
  const onKey = (e) => {
    if (e.key === 'Escape' && [...document.querySelectorAll('.sheet-backdrop')].at(-1) === wrap) close();
  };
  function close() {
    document.removeEventListener('keydown', onKey);
    wrap.classList.add('closing');
    setTimeout(() => wrap.remove(), 150);
  }
  document.addEventListener('keydown', onKey);
  wrap.addEventListener('click', (e) => {
    if (e.target === wrap) close();
  });
  wrap.querySelector('[data-cancel]')?.addEventListener('click', close);
  document.body.append(wrap);
  return { wrap, form: wrap.querySelector('form'), close };
}

// ───────────── Menú propio en lugar del menú del celular ─────────────
// Los <select> siguen existiendo (guardan el valor), pero no reciben el toque (pointer-events: none en el CSS):
// el toque le llega al elemento que los contiene y acá se abre una ventana de la app con las opciones.
function openPicker(select) {
  document.activeElement?.blur?.();
  const title = select.getAttribute('aria-label') || select.closest('label')?.firstChild?.textContent?.trim() || 'Elegir';
  let isCatSelect = false;
  const options = [...select.options].map((o, i) => {
    const cat = isCategory(o.value);
    isCatSelect ||= cat;
    return `<button type="button" class="pick ${o.selected ? 'active' : ''}" data-pick="${i}">${cat ? catIcon(o.value, 20) : ''}<span>${esc(cat ? o.value : o.textContent.trim())}</span></button>`;
  }).join('');
  // En las categorías, al final: "+ Nueva" para crear una propia
  const add = isCatSelect && state.group ? `<button type="button" class="pick pick-new" data-new-cat>${icon('plus', 20)}<span>Nueva</span></button>` : '';
  const { wrap, form, close } = openDialog(title, `<h2>${esc(title)}</h2><div class="pick-grid">${options}${add}</div>`);
  form.classList.add('pick-sheet');
  wrap.querySelector('.pick.active')?.scrollIntoView({ block: 'nearest' });
  const choose = (i) => {
    if (select.selectedIndex === i) return;
    select.selectedIndex = i;
    select.dispatchEvent(new Event('change', { bubbles: true }));
  };
  form.onclick = async (e) => {
    if (e.target.closest('[data-new-cat]')) {
      close();
      const name = await newCategory();
      if (!name) return;
      // Se agrega a este menú y queda elegida; los demás menús ya la traen al dibujarse
      if (![...select.options].some((o) => o.value === name)) select.add(new Option(name, name), [...select.options].findIndex((o) => o.value === 'Otros'));
      return choose([...select.options].findIndex((o) => o.value === name));
    }
    const i = e.target.closest('[data-pick]')?.dataset.pick;
    if (i == null) return;
    close();
    choose(Number(i));
  };
  form.onsubmit = (e) => e.preventDefault();
}
// Crear una categoría propia: nombre + ícono. Devuelve el nombre (o null si se cancela)
function newCategory() {
  const g = state.group;
  return new Promise((resolve) => {
    let svg = 'tag';
    const { form, close } = openDialog('Nueva categoría', `
      <h2>Nueva categoría</h2>
      <input name="name" required maxlength="24" autocomplete="off" placeholder="Ej: Mascotas, Farmacia" aria-label="Nombre">
      <div class="icon-grid">${CUSTOM_ICONS.map((ic) => `<button type="button" class="icon-opt ${ic === svg ? 'active' : ''}" data-icon="${ic}" aria-label="${ic}">${icon(ic, 22)}</button>`).join('')}</div>
      <div class="sheet-actions">
        <button type="button" class="btn" data-cancel>Cancelar</button>
        <button class="btn primary">Crear</button>
      </div>`);
    form.querySelector('[data-cancel]').addEventListener('click', () => resolve(null));
    form.closest('.sheet-backdrop').addEventListener('click', (e) => e.target === e.currentTarget && resolve(null));
    form.querySelector('.icon-grid').onclick = (e) => {
      const b = e.target.closest('[data-icon]');
      if (!b) return;
      svg = b.dataset.icon;
      form.querySelectorAll('.icon-opt').forEach((x) => x.classList.toggle('active', x === b));
    };
    form.onsubmit = async (e) => {
      e.preventDefault();
      const name = form.elements.name.value.trim();
      if (!name) return;
      const btn = form.querySelector('.btn.primary');
      btn.disabled = true;
      const { data, error } = await sb.rpc('add_category', { p_group: g.id, p_name: name, p_icon: svg });
      btn.disabled = false;
      if (error) return fail(isNetworkError(error) ? offlineError : error);
      g.custom_categories = data;
      close();
      resolve(data.at(-1).name);
    };
    form.elements.name.focus();
  });
}

document.addEventListener('click', (e) => {
  if (!(e.target instanceof Element) || !e.detail) return; // solo toques de verdad
  for (const select of (e.target.closest('form') || e.target).querySelectorAll('select')) {
    if (select.disabled || !e.target.contains(select)) continue;
    const r = select.getBoundingClientRect();
    if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) continue;
    e.preventDefault();
    e.stopPropagation();
    return openPicker(select);
  }
}, true);
document.addEventListener('keydown', (e) => {
  if (!(e.target instanceof HTMLSelectElement) || !['Enter', ' ', 'ArrowDown', 'ArrowUp'].includes(e.key)) return;
  e.preventDefault();
  openPicker(e.target);
});

// Editar un producto ya agregado: nombre, cantidad, categoría y nota
function editItem(id) {
  const item = state.items.find((i) => i.id === id);
  if (!item) return;
  const q = parseQty(item.quantity);
  const oldName = item.name;
  const wasFav = isFavorite(item.name);
  let fav = wasFav;
  const { form, close } = openDialog('Editar producto', `
    <div class="edit-head">
      <h2>Editar</h2>
      <button type="button" class="star-btn ${wasFav ? 'on' : ''}" aria-pressed="${wasFav}" aria-label="Favorito">${icon('star', 24)}</button>
    </div>
    <p class="muted last-buy" id="last-buy" hidden></p>
    <input name="name" required maxlength="100" autocomplete="off" value="${esc(item.name)}" aria-label="Nombre">
    <div class="row">${qtyFields(item.quantity ? q : { unit: defaultUnit(categoryOf(item)) })}</div>
    <select name="category" aria-label="Categoría">${categoryOptions(categoryOf(item))}</select>
    <input name="note" maxlength="120" autocomplete="off" placeholder="Nota" value="${esc(item.note || '')}" aria-label="Nota">
    ${state.members.length > 1 ? `
    <select name="assigned" aria-label="¿Quién lo compra?">
      <option value="">Lo compra cualquiera</option>
      ${state.members.map((m) => `<option value="${m.id}" ${m.id === item.assigned_to ? 'selected' : ''}>${m.id === uid() ? 'Lo compro yo' : `Lo compra ${esc(m.name)}`}</option>`).join('')}
    </select>` : ''}
    <div class="row price-row">
      <input name="price" inputmode="decimal" maxlength="14" autocomplete="off" placeholder="Precio $" value="${item.price != null ? esc(String(item.price).replace('.', ',')) : ''}" aria-label="Precio">
      <div class="photo-field" id="photo-field"></div>
    </div>
    <input type="file" accept="image/*" id="photo-input" hidden>
    <div class="sheet-actions">
      <button type="button" class="btn" data-cancel>Cancelar</button>
      <button class="btn primary">Guardar</button>
    </div>`);

  // Foto: se sube apenas se elige, y se guarda en el producto al tocar "Guardar"
  let photo = item.photo || null;
  const photoField = form.querySelector('#photo-field');
  const photoInput = form.querySelector('#photo-input');
  const drawPhoto = (busy) => {
    photoField.innerHTML = busy
      ? `<span class="muted">${icon('camera', 18)} Subiendo…</span>`
      : photo
        ? `<button type="button" class="thumb" data-view aria-label="Ver foto"><img data-photo="${esc(photo)}" alt=""></button>
           <button type="button" class="link" data-pick>Cambiar</button>
           <button type="button" class="del" data-unset aria-label="Quitar foto">${icon('x', 18)}</button>`
        : `<button type="button" class="pill photo-add" data-pick>${icon('camera', 18)} Foto</button>`;
    fillPhotos(photoField);
  };
  drawPhoto();
  photoField.onclick = (e) => {
    if (e.target.closest('[data-pick]')) photoInput.click();
    if (e.target.closest('[data-unset]')) { photo = null; drawPhoto(); }
    if (e.target.closest('[data-view]')) showPhoto(photo);
  };
  photoInput.onchange = async () => {
    const file = photoInput.files[0];
    photoInput.value = '';
    if (!file) return;
    drawPhoto(true);
    try {
      photo = await uploadPhoto(file);
      await loadPhotoUrls([photo]);
    } catch (err) {
      fail(isNetworkError(err) ? offlineError : err);
    }
    drawPhoto();
  };

  // "Última compra: hace 12 días" (si hay señal)
  sb.from('purchases')
    .select('bought_at')
    .eq('group_id', state.group.id)
    .ilike('name', oldName.replace(/[%_\\]/g, '\\$&'))
    .order('bought_at', { ascending: false })
    .limit(1)
    .then(({ data }) => {
      const el = form.querySelector('#last-buy');
      if (!el || !data?.length) return;
      el.textContent = `Última compra: ${daysAgoText(data[0].bought_at)}`;
      el.hidden = false;
    });

  const star = form.querySelector('.star-btn');
  star.onclick = () => {
    fav = !fav;
    star.classList.toggle('on', fav);
    star.setAttribute('aria-pressed', fav);
  };

  form.onsubmit = async (e) => {
    e.preventDefault();
    const f = Object.fromEntries(new FormData(form));
    const name = f.name.trim();
    if (!name) return;
    const dup = visibleItems().some((i) => i.id !== id && !i.checked && normalize(i.name) === normalize(name));
    if (dup) return toast(`"${name}" ya está en la lista`);
    const price = parseMoney(f.price);
    if (Number.isNaN(price)) return toast('Ese precio no se entiende');
    if (photoField.querySelector('.muted')) return toast('Esperá que termine de subir la foto');
    const changes = {
      name,
      quantity: formatQty(f.qty_num, f.unit),
      category: f.category,
      note: f.note.trim().slice(0, 120) || null,
      price,
      photo,
      ...(f.assigned !== undefined ? { assigned_to: f.assigned || null } : {}),
    };
    close();
    Object.assign(item, changes);
    renderList();
    queue({ op: 'update', id, changes, local: changes });
    if (fav !== wasFav || (fav && normalize(name) !== normalize(oldName))) setFavorite(name, fav, changes);
  };
}

// Marca o desmarca un favorito de la lista (queda guardado en el historial con su categoría y cantidad)
function setFavorite(name, fav, { quantity, category } = {}) {
  const gid = state.group.id;
  const key = name.trim().toLowerCase();
  let h = state.history.find((x) => x.name_key === key);
  if (!h) {
    h = { group_id: gid, name_key: key, name: name.trim(), quantity, category, times: 1 };
    state.history.push(h);
  }
  h.favorite = fav;
  if (category) Object.assign(h, { category, quantity });
  queue({ op: 'favorite', group: gid, name, fav });
  toast(fav ? `${name} está en favoritos` : `${name} ya no está en favoritos`);
}

const isFavorite = (name) => state.history.some((h) => h.favorite && normalize(h.name) === normalize(name));

async function toggleItem(id) {
  const item = state.items.find((i) => i.id === id);
  if (!item) return;
  const checked = !item.checked;
  // Al comprarlo se borra el "No había" (la base hace lo mismo)
  const local = { checked, checked_by: checked ? uid() : null, checked_at: checked ? new Date().toISOString() : null, ...(checked ? { unavailable_at: null } : {}) };
  Object.assign(item, local);
  if (checked && state.shopMode) recordWalk(categoryOf(item));
  renderList();
  queue({ op: 'update', id, changes: { checked }, local });
  // Si con esto se tachó lo último de la lista (y eran 2 o más cosas): festejo. Lo que no había no cuenta.
  const items = visibleItems();
  if (checked && items.length >= 2 && items.every((i) => i.checked || (state.shopMode && naFresh(i))) && pref('celebrate')) celebrate();
}

// Se oculta enseguida y se borra a los 5 segundos, salvo que toquen "Deshacer"
function deleteWithUndo(ids, message) {
  if (!ids.length) return;
  ids.forEach((id) => pendingDeletes.add(id));
  renderList();
  const timer = setTimeout(() => {
    queue({ op: 'delete', ids });
    state.items = state.items.filter((i) => !ids.includes(i.id));
    ids.forEach((id) => pendingDeletes.delete(id));
    renderList();
  }, 5000);
  toast(message, {
    label: 'Deshacer',
    onClick: () => {
      clearTimeout(timer);
      ids.forEach((id) => pendingDeletes.delete(id));
      renderList();
    },
  });
}

function deleteItem(id) {
  const item = state.items.find((i) => i.id === id);
  if (item) deleteWithUndo([id], `Borraste "${item.name}"`);
}

function clearDone() {
  const ids = visibleItems().filter((i) => i.checked).map((i) => i.id);
  deleteWithUndo(ids, `Borraste ${ids.length} comprado${ids.length === 1 ? '' : 's'}`);
}

// ───────────── Invitar / salir ─────────────
async function invite() {
  const g = state.group;
  const url = `${location.origin}${location.pathname}?join=${g.invite_code}`;
  const text = `Sumate a la lista "${g.name}" en Lista del súper. Código: ${g.invite_code}`;
  if (navigator.share) {
    try { await navigator.share({ title: 'Lista del súper', text, url }); } catch {}
    return;
  }
  try {
    await navigator.clipboard.writeText(`${text}\n${url}`);
    toast('Link de invitación copiado');
  } catch {
    sheet({ title: 'Link de invitación', message: 'Copialo y mandáselo a quien quieras sumar.', input: { value: url, readonly: true }, confirmText: 'Listo', cancelText: 'Cerrar' });
  }
}

async function leaveGroup() {
  const g = state.group;
  const isOwner = g.created_by === uid();
  const ok = await sheet(isOwner
    ? { title: `¿Eliminar "${g.name}"?`, message: 'Se borra la lista para todos los miembros. No se puede deshacer.', confirmText: 'Eliminar', danger: true }
    : { title: `¿Salir de "${g.name}"?`, message: 'Para volver a entrar vas a necesitar el código de invitación.', confirmText: 'Salir', danger: true });
  if (!ok) return;
  unsubscribe();
  const { error } = isOwner
    ? await sb.from('groups').delete().eq('id', g.id)
    : await sb.from('group_members').delete().eq('group_id', g.id).eq('user_id', uid());
  if (error) return fail(error);
  await loadGroups();
  renderGroups();
}

// ───────────── Pestañas de abajo ─────────────
const tabs = document.getElementById('tabs');

function renderTabs() {
  tabs.hidden = !state.session;
  document.body.dataset.tab = state.tab; // en la compu el mapa usa más ancho
  // Los textos (<em>) y el logo solo se ven en la compu, donde las pestañas van en una barra a la izquierda
  tabs.innerHTML = `
    <div class="tabs-brand"><img src="icon.svg" alt=""> Lista del súper</div>
    <button class="${state.tab === 'list' ? 'active' : ''}" data-tab="list" aria-label="Lista de compras"><span>${icon('cart', 24)}</span><em>Listas</em></button>
    <button class="${state.tab === 'map' ? 'active' : ''}" data-tab="map" aria-label="Mapa de comercios"><span>${icon('map', 24)}</span><em>Mapa</em></button>
    <button class="${state.tab === 'promos' ? 'active' : ''}" data-tab="promos" aria-label="Promos y descuentos"><span>${icon('tag', 24)}</span><em>Promos</em>${expiringPromos().length ? '<i class="dot"></i>' : ''}</button>
    <button class="${state.tab === 'settings' ? 'active' : ''}" data-tab="settings" aria-label="Ajustes"><span>${icon('settings', 24)}</span><em>Ajustes</em>${state.fbUnread ? '<i class="dot"></i>' : ''}</button>`;
}

// ───────────── Ajustes ─────────────
const initial = (name) => esc((name || '?').trim().charAt(0).toUpperCase());
const offlineError = { message: 'Sin conexión: probá de nuevo cuando vuelva la señal' };

// Fila que se toca: ícono, texto, valor actual y flechita
const settingLink = (id, ic, label, value = '', attrs = '') => `
  <button type="button" class="set-row" ${id ? `id="${id}"` : ''} ${attrs}>
    ${ic ? icon(ic, 20) : ''}<span class="set-label">${label}</span>
    <span class="set-value">${value}</span>${icon('chevron', 16)}
  </button>`;
const settingToggle = (key, ic, label) => `
  <label class="set-row">
    ${icon(ic, 20)}<span class="set-label">${label}</span>
    <input type="checkbox" class="switch" role="switch" data-pref="${key}" ${pref(key) ? 'checked' : ''}>
  </label>`;
const pushToggle = (key, ic, label) => `
  <label class="set-row">
    ${icon(ic, 20)}<span class="set-label">${label}</span>
    <input type="checkbox" class="switch" role="switch" data-push="${key}" ${pushOn(key) ? 'checked' : ''}>
  </label>`;

function renderSettings() {
  const name = state.profile?.display_name || '';
  const radiusText = () => (knowsNetwork() ? `${fmtKm(radiusFor('wifi'))} / ${fmtKm(radiusFor('data'))}` : fmtKm(defaultRadius()));
  app.innerHTML = `
    <header class="top"><h1>Ajustes</h1></header>

    <button type="button" class="card profile-card" id="edit-name">
      <span class="avatar big">${initial(name)}</span>
      <span class="info">
        <span class="profile-name">${esc(name)}</span>
        <span class="muted">${esc(state.session?.user?.email)}</span>
      </span>
      <span class="profile-edit">Editar</span>
    </button>

    ${state.groups.length ? `
    <section>
      <h3 class="set-title">Tu nombre en cada lista</h3>
      <div class="set-group" id="nick-rows">${nickRows()}</div>
    </section>` : ''}

    <section>
      <h3 class="set-title">Preferencias</h3>
      <div class="set-group">
        <div class="set-row">
          ${icon('sun', 20)}<span class="set-label">Apariencia</span>
          <div class="segmented compact" id="theme-picker">
            ${THEMES.map((t) => `
              <button class="${t.key === currentTheme() ? 'active' : ''}" data-theme-opt="${t.key}" aria-label="${t.label}" title="${t.label}">${t.icon}</button>`).join('')}
          </div>
        </div>
        <div class="set-row">
          ${icon('text', 20)}<span class="set-label">Tamaño de letra</span>
          <div class="segmented compact" id="font-picker">
            ${FONT_SIZES.map(([key, label, px]) => `<button class="${key === currentFont() ? 'active' : ''}" data-font-opt="${key}" aria-label="${label}" style="font-size:${px}px">A</button>`).join('')}
          </div>
        </div>
        ${settingLink('radius-pref', 'pin', 'Distancia del mapa', radiusText())}
        ${settingToggle('screenOn', 'phone', 'Pantalla prendida en modo súper')}
        ${settingToggle('predict', 'history', 'Recordarme qué falta')}
        ${settingToggle('celebrate', 'sparkle', 'Festejo al terminar')}
      </div>
    </section>

    <section>
      <h3 class="set-title">Avisos</h3>
      <div class="set-group">
        ${pushToggle('shop', 'cart', 'Alguien va al súper')}
        ${pushToggle('adds', 'plus', 'Agregan cosas')}
      </div>
    </section>

    <section>
      <h3 class="set-title">Aplicación</h3>
      <div class="set-group">
        ${settingLink('share-app', 'send', 'Compartir la app')}
        ${settingLink('send-feedback', 'chat', 'Dar tu opinión')}
        ${settingLink('check-update', 'refresh', 'Buscar actualización', `Versión ${APP_VERSION}`)}
      </div>
    </section>

    ${state.isAdmin ? `
    <section>
      <h3 class="set-title">Administrador</h3>
      <div class="set-group">
        ${settingLink('open-inbox', 'inbox', 'Buzón de opiniones', fbUnreadText())}
        ${pushToggle('fb', 'bell', 'Avisarme cuando llega una')}
      </div>
    </section>` : ''}

    <section>
      <h3 class="set-title">Cuenta</h3>
      <div class="set-group">
        ${settingLink('change-pass', 'lock', 'Cambiar contraseña')}
        <button type="button" class="set-row danger" id="logout">${icon('logout', 20)}<span class="set-label">Cerrar sesión</span></button>
      </div>
    </section>`;

  document.getElementById('theme-picker').onclick = (e) => {
    const t = e.target.closest('[data-theme-opt]')?.dataset.themeOpt;
    if (t) setTheme(t);
  };
  document.getElementById('font-picker').onclick = (e) => {
    const size = e.target.closest('[data-font-opt]')?.dataset.fontOpt;
    if (!size) return;
    store.set('fontSize', size === 'normal' ? null : size);
    applyFont(size);
    document.querySelectorAll('[data-font-opt]').forEach((b) => b.classList.toggle('active', b.dataset.fontOpt === size));
  };
  const radiusRow = document.getElementById('radius-pref');
  radiusRow.onclick = () => openRadiusDialog(() => {
    radiusRow.querySelector('.set-value').textContent = radiusText();
  });
  app.querySelectorAll('[data-pref]').forEach((el) => (el.onchange = () => setPref(el.dataset.pref, el.checked)));
  app.querySelectorAll('[data-push]').forEach((el) => (el.onchange = () => togglePush(el.dataset.push, el.checked, el)));
  document.getElementById('edit-name').onclick = editDisplayName;
  document.getElementById('nick-rows')?.addEventListener('click', async (e) => {
    const g = state.groups.find((x) => x.id === e.target.closest('[data-nick-group]')?.dataset.nickGroup);
    if (g && (await editNickname(g))) refreshNickRows();
  });
  document.getElementById('share-app').onclick = shareApp;
  document.getElementById('send-feedback').onclick = openFeedback;
  const inboxRow = document.getElementById('open-inbox');
  if (inboxRow) {
    inboxRow.onclick = openInbox;
    loadFbUnread();
  }
  document.getElementById('check-update').onclick = async () => {
    try {
      const res = await fetch(`version.json?t=${Date.now()}`, { cache: 'no-store' });
      const { version } = await res.json();
      if (version > APP_VERSION) location.reload();
      else toast('Ya tenés la última versión');
    } catch {
      fail(offlineError);
    }
  };
  document.getElementById('change-pass').onclick = openChangePassword;
  document.getElementById('logout').onclick = async () => {
    const ok = await sheet(outbox.length
      ? { title: 'Hay cambios sin subir', message: 'Se hicieron sin conexión y se van a perder si cerrás sesión ahora.', confirmText: 'Cerrar igual', danger: true }
      : { title: '¿Cerrar sesión?', confirmText: 'Cerrar sesión', danger: true });
    if (!ok) return;
    store.set('lastGroup', null);
    await dropPushSub();
    navigator.clearAppBadge?.().catch(() => {});
    clearLocalData();
    sb.auth.signOut();
  };
  loadNicks().then(refreshNickRows);
}

// ───────────── Sugerencias ─────────────
// Se mandan anónimas (la base no guarda quién). Solo el administrador las lee, en Ajustes → Buzón.
// [tipo, ícono, nombre]: íconos de línea como el resto de la app (nada de emojis de colores)
const FB_KINDS = [['idea', 'bulb', 'Idea'], ['bug', 'alert', 'Problema'], ['otra', 'chat', 'Otra cosa']];
const fbKind = (k) => FB_KINDS.find((x) => x[0] === k) || FB_KINDS[2];
const deviceText = () => {
  const ua = navigator.userAgent;
  const os = /iPhone|iPad/.test(ua) ? 'iPhone' : /Android/.test(ua) ? 'Android' : /Windows/.test(ua) ? 'Windows' : /Mac/.test(ua) ? 'Mac' : 'Otro';
  return `${matchMedia('(hover: hover) and (pointer: fine)').matches ? 'Compu' : 'Celular'} · ${os}${isStandalone ? ' · instalada' : ''}`;
};

function openFeedback() {
  let kind = 'idea';
  const { form, close } = openDialog('Tu opinión', `
    <h2>Tu opinión</h2>
    <div class="segmented fb-kinds">${FB_KINDS.map(([k, ic, l]) => `
      <button type="button" class="${k === kind ? 'active' : ''}" data-kind="${k}"><span>${icon(ic, 20)}</span>${l}</button>`).join('')}
    </div>
    <textarea name="msg" rows="5" maxlength="1000" required placeholder="¿Qué agregarías o cambiarías? ¿Algo no funciona bien?" aria-label="Tu opinión"></textarea>
    <p class="muted fb-anon">${icon('lock', 14)} Es anónima: no se guarda quién la mandó.</p>
    <div class="sheet-actions">
      <button type="button" class="btn" data-cancel>Cancelar</button>
      <button class="btn primary">Mandar</button>
    </div>`);
  form.querySelector('.fb-kinds').onclick = (e) => {
    const b = e.target.closest('[data-kind]');
    if (!b) return;
    kind = b.dataset.kind;
    form.querySelectorAll('[data-kind]').forEach((x) => x.classList.toggle('active', x === b));
  };
  form.onsubmit = async (e) => {
    e.preventDefault();
    const msg = form.elements.msg.value.trim();
    if (!msg) return;
    const btn = form.querySelector('.btn.primary');
    btn.disabled = true;
    const { data: id, error } = await sb.rpc('send_feedback', { p_kind: kind, p_message: msg, p_version: APP_VERSION, p_device: deviceText() });
    btn.disabled = false;
    if (error) return fail(isNetworkError(error) ? offlineError : error);
    close();
    toast('¡Gracias! Ya llegó');
    callAvisar({ kind: 'feedback', feedback_id: id });
  };
  form.elements.msg.focus();
}

const fbUnreadText = () => (state.fbUnread ? `<strong>${state.fbUnread} ${state.fbUnread === 1 ? 'nueva' : 'nuevas'}</strong>` : '');
async function loadFbUnread() {
  const { count, error } = await sb.from('feedback').select('id', { count: 'exact', head: true }).eq('read', false);
  if (error) return;
  state.fbUnread = count || 0;
  renderTabs();
  const v = document.querySelector('#open-inbox .set-value');
  if (v) v.innerHTML = fbUnreadText();
}

async function openInbox() {
  const { data, error } = await sb.from('feedback').select('*').order('created_at', { ascending: false }).limit(200);
  if (error) return fail(isNetworkError(error) ? offlineError : error);
  const row = (f) => `
    <li class="fb-item ${f.read ? '' : 'unread'}" data-fb="${f.id}">
      <div class="fb-head">
        <span class="fb-kind">${icon(fbKind(f.kind)[1], 16)} ${fbKind(f.kind)[2]}</span>
        <span class="muted">${fmtDate(f.created_at.slice(0, 10))}</span>
        <button type="button" class="link danger" data-del-fb aria-label="Borrar">${icon('trash', 16)}</button>
      </div>
      <p>${esc(f.message)}</p>
      <span class="muted fb-meta">${[f.device, f.app_version && `v${f.app_version}`].filter(Boolean).map(esc).join(' · ')}</span>
    </li>`;
  const { form } = openDialog('Buzón de opiniones', `
    <h2>Buzón de opiniones</h2>
    <ul class="fb-list">${data.length ? data.map(row).join('') : '<li class="muted fb-empty">Todavía no llegó ninguna</li>'}</ul>
    <div class="sheet-actions"><button type="button" class="btn primary" data-cancel>Listo</button></div>`);
  form.classList.add('fb-sheet');
  form.onsubmit = (e) => e.preventDefault();
  form.querySelector('.fb-list').onclick = async (e) => {
    const li = e.target.closest('[data-del-fb]') && e.target.closest('[data-fb]');
    if (!li) return;
    if (!(await sheet({ title: '¿Borrar esta opinión?', confirmText: 'Borrar', danger: true }))) return;
    const { error: delError } = await sb.from('feedback').delete().eq('id', li.dataset.fb);
    if (delError) return fail(isNetworkError(delError) ? offlineError : delError);
    li.remove();
    if (!form.querySelector('[data-fb]')) form.querySelector('.fb-list').innerHTML = '<li class="muted fb-empty">Todavía no llegó ninguna</li>';
  };
  // Al abrir el buzón, lo nuevo queda leído (se sigue viendo resaltado hasta cerrarlo)
  if (data.some((f) => !f.read)) {
    const { error: readError } = await sb.from('feedback').update({ read: true }).eq('read', false);
    if (!readError) {
      state.fbUnread = 0;
      renderTabs();
      const v = document.querySelector('#open-inbox .set-value');
      if (v) v.innerHTML = '';
    }
  }
}

// Apodo de cada lista { id de la lista: apodo }. Sin apodo se usa el nombre general.
async function loadNicks() {
  const { data, error } = await sb.from('group_members').select('group_id, nickname').eq('user_id', uid());
  if (error) return;
  cacheSet('nicks', Object.fromEntries(data.filter((m) => m.nickname).map((m) => [m.group_id, m.nickname])));
}
const nickRows = () => state.groups.map((g) => {
  const nick = cacheGet('nicks')?.[g.id];
  return settingLink('', 'users', esc(g.name), nick ? `<strong>${esc(nick)}</strong>` : esc(state.profile?.display_name), `data-nick-group="${g.id}"`);
}).join('');
function refreshNickRows() {
  const el = document.getElementById('nick-rows');
  if (el) el.innerHTML = nickRows();
}

async function editDisplayName() {
  const old = state.profile?.display_name || '';
  const name = (await sheet({ title: 'Tu nombre', input: { value: old, minlength: 1, maxlength: 40 }, confirmText: 'Guardar' }))?.trim();
  if (!name || name === old) return;
  const { error } = await sb.from('profiles').update({ display_name: name }).eq('id', uid());
  if (error) return fail(isNetworkError(error) ? offlineError : error);
  state.profile = { ...state.profile, display_name: name };
  cacheSet('profile', state.profile);
  toast('Nombre cambiado');
  if (state.tab === 'settings') renderSettings();
}

// Nombre propio dentro de una lista. Devuelve true si cambió.
async function editNickname(g) {
  const general = state.profile?.display_name || '';
  await loadNicks();
  const old = cacheGet('nicks')?.[g.id] || '';
  const value = await sheet({
    title: `Tu nombre en ${g.name}`,
    input: { value: old, placeholder: general, maxlength: 40 },
    confirmText: 'Guardar',
    extra: old ? { label: 'Quitar', value: '' } : undefined,
  });
  if (value == null) return false;
  const nick = value.trim();
  if (nick === old) return false;
  const { error } = await sb.rpc('set_nickname', { p_group: g.id, p_nickname: nick });
  if (error) {
    fail(isNetworkError(error) ? offlineError : error);
    return false;
  }
  const nicks = { ...cacheGet('nicks') };
  if (nick) nicks[g.id] = nick;
  else delete nicks[g.id];
  cacheSet('nicks', nicks);
  toast(nick ? `En ${g.name} ahora sos ${nick}` : `En ${g.name} volvés a ser ${general}`);
  return true;
}

async function shareApp() {
  const url = `${location.origin}${location.pathname}`;
  if (navigator.share) {
    try { await navigator.share({ title: 'Lista del súper', text: 'Mirá esta app para armar la lista del súper entre todos:', url }); } catch {}
    return;
  }
  try {
    await navigator.clipboard.writeText(url);
    toast('Link copiado');
  } catch {
    sheet({ title: 'Link de la app', input: { value: url, readonly: true }, confirmText: 'Listo', cancelText: 'Cerrar' });
  }
}
// Campo de contraseña con botón para ver lo que se escribe
function passInput(name, autocomplete, placeholder = '') {
  return `<span class="pass-wrap"><input name="${name}" type="password" required minlength="6" maxlength="72" autocomplete="${autocomplete}" placeholder="${esc(placeholder)}" autocapitalize="off" spellcheck="false"><button type="button" class="pass-eye" aria-label="Ver contraseña">${icon('eye', 18)}</button></span>`;
}
function bindPassToggles(root) {
  root.querySelectorAll('.pass-eye').forEach((b) => {
    b.onclick = () => {
      const inp = b.previousElementSibling;
      const show = inp.type === 'password';
      inp.type = show ? 'text' : 'password';
      b.innerHTML = icon(show ? 'eyeOff' : 'eye', 18);
      b.setAttribute('aria-label', show ? 'Ocultar contraseña' : 'Ver contraseña');
    };
  });
}

// Olvidé mi contraseña: 1) se manda un código por mail  2) con el código se elige una nueva.
// Se usa código (no link) porque el link del mail abriría el navegador en vez de la app instalada.
function openForgot(prefill = '') {
  const { wrap, form, close } = openDialog('Recuperar contraseña', `
    <h2>Recuperar contraseña</h2>
    <div data-step="1" class="stack">
      <p class="muted">Te mandamos un código a tu email para que elijas una contraseña nueva.</p>
      <input type="email" name="email" autocomplete="username" placeholder="Tu email" value="${esc(prefill)}">
    </div>
    <div data-step="2" class="stack" hidden>
      <p class="muted" id="forgot-sent"></p>
      <input name="code" inputmode="numeric" autocomplete="one-time-code" maxlength="10" placeholder="Código del mail" class="code-input">
      <label>Nueva contraseña${passInput('pass1', 'new-password', 'Mínimo 6 caracteres')}</label>
      <label>Repetila${passInput('pass2', 'new-password')}</label>
      <button type="button" class="link" id="forgot-resend">No me llegó, mandar de nuevo</button>
    </div>
    <p class="muted small" id="pass-msg" role="alert"></p>
    <div class="sheet-actions">
      <button type="button" class="btn" data-cancel>Cancelar</button>
      <button class="btn primary" id="forgot-ok">Mandar código</button>
    </div>`);
  bindPassToggles(wrap);
  const msg = wrap.querySelector('#pass-msg');
  const okBtn = wrap.querySelector('#forgot-ok');
  const step2 = wrap.querySelector('[data-step="2"]');
  const els = form.elements;
  let step = 1;
  setTimeout(() => (prefill ? okBtn : els.email).focus(), 50);
  // Los pass1/pass2 ocultos tienen "required": en el paso 1 se desactivan para que el form se pueda mandar
  const setStep2Enabled = (on) => step2.querySelectorAll('input').forEach((i) => (i.disabled = !on));
  setStep2Enabled(false);

  async function sendCode() {
    const email = els.email.value.trim().toLowerCase();
    if (!/^\S+@\S+\.\S+$/.test(email)) {
      msg.textContent = 'Escribí tu email.';
      els.email.focus();
      return false;
    }
    if (!navigator.onLine) {
      msg.textContent = 'Necesitás conexión.';
      return false;
    }
    okBtn.disabled = true;
    msg.textContent = '';
    const { error } = await sb.auth.resetPasswordForEmail(email);
    okBtn.disabled = false;
    if (error) {
      msg.textContent = /rate|seconds|security purposes/i.test(error.message)
        ? 'Ya te mandamos un código hace poco. Esperá un minuto y probá de nuevo.'
        : ERRORS[error.message] || error.message;
      return false;
    }
    wrap.querySelector('#forgot-sent').textContent = `Si ${email} tiene cuenta, te llegó un mail con un código. Fijate también en Spam.`;
    return true;
  }

  wrap.querySelector('#forgot-resend').onclick = async () => {
    if (await sendCode()) toast('Código enviado de nuevo');
  };

  form.onsubmit = async (e) => {
    e.preventDefault();
    if (step === 1) {
      if (!(await sendCode())) return;
      step = 2;
      wrap.querySelector('[data-step="1"]').hidden = true;
      step2.hidden = false;
      setStep2Enabled(true);
      okBtn.textContent = 'Guardar';
      els.code.focus();
      return;
    }
    const email = els.email.value.trim().toLowerCase();
    const token = els.code.value.replace(/\D/g, '');
    if (token.length < 6) {
      msg.textContent = 'Escribí el código que te llegó por mail.';
      els.code.focus();
      return;
    }
    if (els.pass1.value !== els.pass2.value) {
      msg.textContent = 'Las dos contraseñas no coinciden.';
      els.pass2.focus();
      return;
    }
    okBtn.disabled = true;
    msg.textContent = '';
    const { error: vErr } = await sb.auth.verifyOtp({ email, token, type: 'recovery' });
    if (vErr) {
      okBtn.disabled = false;
      msg.textContent = /expired|invalid/i.test(vErr.message) ? 'El código no es correcto o ya venció. Pedí uno nuevo.' : vErr.message;
      return;
    }
    const { error } = await sb.auth.updateUser({ password: els.pass1.value });
    okBtn.disabled = false;
    if (error && !/different from the old/i.test(error.message)) {
      msg.textContent = ERRORS[error.message] || error.message;
      return;
    }
    try {
      if (window.PasswordCredential) await navigator.credentials.store(new PasswordCredential({ id: email, password: els.pass1.value }));
    } catch {}
    close();
    toast('Listo, ya entraste con tu contraseña nueva');
  };
}

// Cambiar contraseña: se escribe dos veces, se puede ver, y el gestor de contraseñas
// del celu (Chrome/Google) se entera de la nueva para no autocompletar la vieja.
function openChangePassword() {
  const email = state.session?.user?.email || '';
  const { wrap, form, close } = openDialog('Cambiar contraseña', `
    <h2>Cambiar contraseña</h2>
    <input type="email" name="username" autocomplete="username" value="${esc(email)}" readonly hidden>
    <label>Nueva contraseña${passInput('pass1', 'new-password', 'Mínimo 6 caracteres')}</label>
    <label>Repetila${passInput('pass2', 'new-password')}</label>
    <p class="muted small" id="pass-msg" role="alert"></p>
    <div class="sheet-actions">
      <button type="button" class="btn" data-cancel>Cancelar</button>
      <button class="btn primary">Guardar</button>
    </div>`);
  bindPassToggles(wrap);
  const msg = wrap.querySelector('#pass-msg');
  setTimeout(() => form.elements.pass1.focus(), 50);
  form.onsubmit = async (e) => {
    e.preventDefault();
    const p1 = form.elements.pass1.value;
    const p2 = form.elements.pass2.value;
    if (p1 !== p2) {
      msg.textContent = 'Las dos contraseñas no coinciden.';
      form.elements.pass2.focus();
      return;
    }
    if (!navigator.onLine) {
      msg.textContent = 'Necesitás conexión para cambiar la contraseña.';
      return;
    }
    const btn = form.querySelector('.btn.primary');
    btn.disabled = true;
    msg.textContent = '';
    const { error } = await sb.auth.updateUser({ password: p1 });
    btn.disabled = false;
    if (error) {
      msg.textContent = ERRORS[error.message] || error.message || 'No se pudo cambiar.';
      return;
    }
    // Actualiza la contraseña guardada en Chrome/Google (si el navegador lo permite)
    try {
      if (window.PasswordCredential && email) {
        await navigator.credentials.store(new PasswordCredential({ id: email, password: p1, name: state.profile?.display_name || email }));
      }
    } catch {}
    close();
    sheet({ title: 'Contraseña cambiada', message: 'Desde ahora entrás con la nueva. Si el celu te ofrece actualizar la contraseña guardada, tocá "Actualizar".', confirmText: 'Listo', cancelText: 'Cerrar' });
  };
}

function goToTab(tab) {
  if (tab !== 'list') setShopMode(false);
  state.tab = tab;
  renderTabs();
  window.scrollTo(0, 0);
  if (tab === 'map') return renderMap();
  destroyMap();
  if (tab === 'promos') return renderPromos();
  if (tab === 'settings') return renderSettings();
  if (state.group) openGroup(state.group.id);
  else renderGroups();
}

// Con teclado: si en la lista se empieza a escribir sin estar en ningún casillero, va directo a "¿Qué hay que comprar?"
document.addEventListener('keydown', (e) => {
  if (e.key.length !== 1 || e.ctrlKey || e.metaKey || e.altKey || e.isComposing) return;
  if (e.target.closest?.('input, textarea, select, [contenteditable]') || document.querySelector('.sheet-backdrop, .photo-view, .menu-pop')) return;
  const input = document.querySelector('#add-form [name=name]');
  if (!input || state.shopMode || state.tab !== 'list') return;
  input.focus(); // la letra cae en el casillero
});

tabs.onclick = (e) => {
  const tab = e.target.closest('[data-tab]')?.dataset.tab;
  if (tab && tab !== state.tab) goToTab(tab);
};

// ───────────── Mapa de comercios cercanos ─────────────
// Changuito del logo de la app para los supermercados (toma el color del texto)
const CART_SVG = `<svg viewBox="100 130 330 290" width="26" height="26" aria-hidden="true">
  <path d="M120 150h46l38 176h170l34-122H182" fill="none" stroke="currentColor" stroke-width="34" stroke-linecap="round" stroke-linejoin="round"/>
  <circle cx="226" cy="376" r="28" fill="currentColor"/><circle cx="352" cy="376" r="28" fill="currentColor"/></svg>`;

// Todos los pines en el verde de la app; cada tipo se distingue por su ícono de línea
const PLACE_TYPES = {
  supermarket: { label: 'Supermercado', plural: 'Súper', svg: 'cart', pin: CART_SVG },
  greengrocer: { label: 'Verdulería', plural: 'Verdulerías', svg: 'leaf' },
  convenience: { label: 'Almacén', plural: 'Almacenes', svg: 'can' },
  butcher: { label: 'Carnicería', plural: 'Carnicerías', svg: 'meat' },
  bakery: { label: 'Panadería', plural: 'Panaderías', svg: 'bread' },
};
const pinHtml = (type, hasPromo) => {
  const t = PLACE_TYPES[type];
  const badge = hasPromo ? '<span class="balloon-badge">%</span>' : '';
  return `<div class="balloon"><div class="balloon-head">${t.pin || icon(t.svg, 23)}${badge}</div><div class="balloon-tip"></div></div>`;
};
const RADII = [1500, 3000, 5000]; // metros
const SCAN_ZOOM = 14; // los comercios vienen completos recién en los tiles de zoom 14
// Los comercios salen de la capa "poi" de los mismos tiles del mapa (no hace falta otro servidor)
const SHOP_FILTER = ['in', ['get', 'subclass'], ['literal', Object.keys(PLACE_TYPES)]];
// Mapa vectorial limpio (OpenFreeMap "positron"): solo calles, nombres y agua, sin negocios ni números de casa
const MAP_STYLE = 'https://tiles.openfreemap.org/styles/positron';
const MAPLIBRE = 'https://cdnjs.cloudflare.com/ajax/libs/maplibre-gl/4.7.1/maplibre-gl.min';
const mapState = { map: null, source: null, markers: {}, overlays: [], pos: null, places: null, filter: 'all',
  radius: RADII[0],
  picked: false, // eligió la distancia a mano en el mapa (vale hasta cerrar la app)
  scanMap: null, // mapa invisible que carga toda la zona
  scanned: 0, // radio ya revisado entero
  moved: false, // la persona movió el mapa: no reencuadrar
};

function loadMapLib() {
  if (window.maplibregl) return Promise.resolve();
  if (!document.getElementById('maplibre-css')) {
    const css = document.createElement('link');
    css.id = 'maplibre-css';
    css.rel = 'stylesheet';
    css.href = `${MAPLIBRE}.css`;
    document.head.append(css);
  }
  return new Promise((resolve, reject) => {
    const s = document.createElement('script');
    s.src = `${MAPLIBRE}.js`;
    s.onload = resolve;
    s.onerror = reject;
    document.head.append(s);
  });
}

function clearMarkers() {
  for (const m of [...Object.values(mapState.markers), ...mapState.overlays]) m.remove();
  mapState.markers = {};
  mapState.overlays = [];
}

// Distancia con la que arranca el mapa: una para wifi y otra para datos móviles.
// iPhone y computadora no informan la conexión: ahí hay una sola (la de "data" en iPhone, la de "wifi" en compu).
const knowsNetwork = () => !!navigator.connection?.type;
const radiusFor = (net) => {
  const saved = +store.get(`mapRadius:${net}`);
  return RADII.includes(saved) ? saved : net === 'wifi' ? RADII.at(-1) : RADII[0];
};
function currentNet() {
  if (knowsNetwork()) return ['wifi', 'ethernet'].includes(navigator.connection.type) ? 'wifi' : 'data';
  return isAndroid || isIOS ? 'data' : 'wifi';
}
const defaultRadius = () => radiusFor(currentNet());

function openRadiusDialog(onChange) {
  const picker = (net, label) => `
    <div class="radius-opt">
      ${label ? `<span>${label}</span>` : ''}
      <div class="segmented" data-net="${net}">
        ${RADII.map((r) => `<button type="button" data-km="${r}" class="${r === radiusFor(net) ? 'active' : ''}">${fmtKm(r)}</button>`).join('')}
      </div>
    </div>`;
  const { form, close } = openDialog('Distancia del mapa', `
    <h2>Distancia del mapa</h2>
    ${knowsNetwork() ? picker('wifi', 'Con wifi') + picker('data', 'Con datos móviles') : picker(currentNet(), '')}
    <div class="sheet-actions"><button class="btn primary">Listo</button></div>`);
  form.onclick = (e) => {
    const b = e.target.closest('[data-km]');
    if (!b) return;
    const box = b.closest('[data-net]');
    store.set(`mapRadius:${box.dataset.net}`, b.dataset.km);
    box.querySelectorAll('button').forEach((x) => x.classList.toggle('active', x === b));
    mapState.picked = false;
    onChange();
  };
  form.onsubmit = (e) => {
    e.preventDefault();
    close();
  };
}
function stopScan() {
  mapState.scanMap?.getContainer().remove();
  mapState.scanMap?.remove();
  mapState.scanMap = null;
}

function destroyMap() {
  stopScan();
  if (mapState.map) {
    clearMarkers();
    mapState.map.remove();
    mapState.map = null;
  }
}

function setMapStatus(text) {
  const el = document.getElementById('map-status');
  if (el) el.textContent = text;
}

const fmtKm = (m) => `${String(m / 1000).replace('.', ',')} km`;
const fmtDist = (m) => (m < 1000 ? `${Math.round(m / 10) * 10} m` : `${(m / 1000).toFixed(1).replace('.', ',')} km`);

function distance(lat1, lon1, lat2, lon2) {
  const rad = (d) => (d * Math.PI) / 180;
  const a = Math.sin(rad(lat2 - lat1) / 2) ** 2 + Math.cos(rad(lat1)) * Math.cos(rad(lat2)) * Math.sin(rad(lon2 - lon1) / 2) ** 2;
  return 6371000 * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

async function renderMap() {
  if (!mapState.picked) mapState.radius = defaultRadius();
  app.innerHTML = `
    <header class="top">
      <div class="grow">
        <h1>Comercios cerca</h1>
        <p class="muted" id="map-status">Cargando mapa…</p>
      </div>
      <button class="btn small" id="relocate">${icon('locate', 16)} Actualizar</button>
    </header>
    <div class="radius-row">
      <span class="muted">Distancia</span>
      <div class="segmented compact" id="radius-picker">
        ${RADII.map((r) => `<button data-radius="${r}" class="${r === mapState.radius ? 'active' : ''}">${fmtKm(r)}</button>`).join('')}
      </div>
    </div>
    <div class="chips" id="place-filters"></div>
    <div id="map" class="map"></div>
    <ul id="places" class="places"></ul>`;

  document.getElementById('relocate').onclick = () => locate(true);
  document.getElementById('radius-picker').onclick = (e) => {
    const r = +e.target.closest('[data-radius]')?.dataset.radius;
    if (r && r !== mapState.radius) setRadius(r);
  };
  document.getElementById('place-filters').onclick = (e) => {
    const f = e.target.closest('[data-pf]')?.dataset.pf;
    if (f) {
      mapState.filter = f;
      drawPlaces();
    }
  };
  document.getElementById('places').onclick = (e) => {
    const id = e.target.closest('[data-place]')?.dataset.place;
    if (!id || e.target.closest('a')) return;
    const place = mapState.places.find((p) => p.id === id);
    const marker = place && mapState.map && pinFor(place);
    // "Ver" (o tocar la fila) lleva al comercio en el mapa de la app; desde su tarjetita se puede abrir Google Maps
    if (marker) {
      document.getElementById('map').scrollIntoView({ behavior: 'smooth', block: 'center' });
      mapState.map.flyTo({ center: marker.getLngLat(), zoom: 17 });
      if (!marker.getPopup().isOpen()) marker.togglePopup();
    }
  };

  // Las promos se cargan en paralelo; cuando llegan se redibujan los pines con el "%"
  loadPromos().then(() => {
    if (state.tab === 'map' && mapState.map && mapState.places) drawPlaces();
  });

  try {
    await loadMapLib();
  } catch {
    return setMapStatus('No se pudo cargar el mapa. Revisá tu conexión.');
  }
  if (state.tab !== 'map') return;

  destroyMap();
  const start = mapState.pos || [-34.6037, -58.3816];
  try {
    // minZoom 10: alcanza para ver entero el radio más grande
    mapState.map = new maplibregl.Map({
      container: 'map',
      style: MAP_STYLE,
      center: [start[1], start[0]],
      zoom: mapState.pos ? 15 : 13,
      minZoom: 10,
      maxZoom: 18,
      attributionControl: { compact: true },
    });
  } catch {
    setMapStatus('Tu celular no puede mostrar este mapa.');
    return showMapsFallback();
  }
  mapState.map.addControl(new maplibregl.NavigationControl({ showCompass: false }), 'top-right');
  mapState.map.on('load', () => {
    // Capa invisible sobre los comercios: hace falta para poder leerlos de los tiles
    mapState.source = Object.entries(mapState.map.getStyle().sources).find(([, s]) => (s.url || '').includes('/planet'))?.[0];
    if (!mapState.source) return;
    mapState.map.addLayer({
      id: 'shops-data',
      type: 'circle',
      source: mapState.source,
      'source-layer': 'poi',
      filter: SHOP_FILTER,
      paint: { 'circle-radius': 1, 'circle-opacity': 0 },
    });
  });
  // Cada vez que terminan de cargar tiles nuevos se suman los comercios que traen
  mapState.map.on('idle', () => scanShops(mapState.map));
  mapState.map.on('moveend', drawPins);
  mapState.map.on('dragstart', () => { mapState.moved = true; });
  locate(false);
}

function locate(force) {
  if (!force && mapState.pos) {
    if (mapState.places && mapState.scanned === mapState.radius) return drawPlaces();
    return searchShops();
  }
  if (!navigator.geolocation) return setMapStatus('Tu navegador no permite usar la ubicación.');
  setMapStatus('Buscando tu ubicación…');
  navigator.geolocation.getCurrentPosition(
    (pos) => {
      mapState.pos = [pos.coords.latitude, pos.coords.longitude];
      mapState.places = null;
      searchShops();
    },
    (err) => setMapStatus(err.code === 1
      ? 'Necesito permiso de ubicación. Activalo en la configuración del navegador y tocá Actualizar.'
      : 'No pude obtener tu ubicación. Tocá Actualizar para reintentar.'),
    { enableHighAccuracy: true, timeout: 15000, maximumAge: 60000 }
  );
}

function setRadius(r) {
  mapState.radius = r;
  mapState.picked = true;
  document.querySelectorAll('[data-radius]').forEach((b) => b.classList.toggle('active', +b.dataset.radius === r));
  if (!mapState.map || !mapState.pos) return;
  searchShops();
}

// Límites del cuadrado que contiene todo el radio: [oeste, sur, este, norte]
function radiusBounds() {
  const [lat, lon] = mapState.pos;
  const dLat = mapState.radius / 111320;
  const dLon = dLat / Math.cos((lat * Math.PI) / 180);
  return [lon - dLon, lat - dLat, lon + dLon, lat + dLat];
}

// Busca en todo el radio, aunque no entre en la pantalla: un segundo mapa, invisible y en baja
// resolución, carga de una vez todos los tiles de la zona.
function searchShops() {
  const map = mapState.map;
  if (!map || !mapState.pos) return;
  stopScan();
  mapState.places = mapState.places?.filter((p) => p.dist <= mapState.radius) ?? null;
  mapState.scanned = 0;
  mapState.moved = false;
  const radius = mapState.radius;
  const [w, s, e, n] = radiusBounds();
  map.fitBounds([[w, s], [e, n]], { padding: 10, duration: 0 });
  drawMe();
  if (mapState.places?.length) drawPlaces();
  setMapStatus('Buscando comercios cerca…');

  const side = Math.ceil(((e - w) / 360) * 512 * 2 ** SCAN_ZOOM);
  const box = document.createElement('div');
  box.style.cssText = `position:fixed;left:-99999px;top:0;width:${side}px;height:${side}px;visibility:hidden;pointer-events:none`;
  document.body.append(box);
  let scan;
  try {
    scan = new maplibregl.Map({
      container: box,
      style: {
        version: 8,
        sources: { omt: { type: 'vector', url: 'https://tiles.openfreemap.org/planet' } },
        layers: [{ id: 'shops-data', type: 'circle', source: 'omt', 'source-layer': 'poi', filter: SHOP_FILTER, paint: { 'circle-radius': 1, 'circle-opacity': 0 } }],
      },
      center: [mapState.pos[1], mapState.pos[0]],
      zoom: SCAN_ZOOM,
      pixelRatio: 0.1,
      interactive: false,
      attributionControl: false,
    });
  } catch {
    box.remove();
    return setMapStatus('No pude buscar comercios. Tocá Actualizar para reintentar.');
  }
  mapState.scanMap = scan;
  let failed = false;
  scan.on('error', () => { failed = true; });
  const finish = () => {
    if (mapState.scanMap !== scan) return; // ya empezó otra búsqueda
    clearTimeout(timer);
    scanShops(scan, 'omt');
    stopScan();
    if (failed && !mapState.places?.length) {
      setMapStatus('No pude buscar comercios. Revisá tu conexión y tocá Actualizar.');
      return showMapsFallback();
    }
    if (!failed) mapState.scanned = radius;
    mapState.places ||= [];
    drawPlaces();
    if (!mapState.moved) fitPlaces();
  };
  const timer = setTimeout(() => { failed = true; finish(); }, 40000);
  scan.once('idle', finish);
}

// Suma los comercios de los tiles ya cargados que estén dentro del radio
function scanShops(map, source = mapState.source) {
  if (!map || !mapState.pos || !source || !map.getLayer('shops-data')) return;
  const [lat, lon] = mapState.pos;
  const found = new Map((mapState.places || []).map((p) => [p.id, p]));
  const before = found.size;
  for (const f of map.querySourceFeatures(source, { sourceLayer: 'poi', filter: SHOP_FILTER })) {
    if (f.geometry.type !== 'Point') continue;
    const [plon, plat] = f.geometry.coordinates;
    const type = f.properties.subclass;
    const name = f.properties['name:es'] || f.properties.name || PLACE_TYPES[type].label;
    const dist = distance(lat, lon, plat, plon);
    if (dist > mapState.radius) continue;
    // Un mismo comercio puede venir repetido en tiles vecinos o en otro zoom, corrido unos metros
    const id = `${type}|${name}|${plat.toFixed(4)}|${plon.toFixed(4)}`;
    if (found.has(id)) continue;
    if ([...found.values()].some((p) => p.type === type && p.name === name && distance(p.lat, p.lon, plat, plon) < 25)) continue;
    found.set(id, { id, type, name, lat: plat, lon: plon, dist });
  }
  if (found.size === before) return;
  mapState.places = [...found.values()].sort((a, b) => a.dist - b.dist);
  drawPlaces();
}

// Encuadra el mapa para que entren todos los comercios encontrados
function fitPlaces() {
  if (!mapState.map || !mapState.places?.length) return;
  const bounds = new maplibregl.LngLatBounds();
  bounds.extend([mapState.pos[1], mapState.pos[0]]);
  for (const p of mapState.places) bounds.extend([p.lon, p.lat]);
  mapState.map.fitBounds(bounds, { padding: { top: 70, bottom: 20, left: 30, right: 30 }, maxZoom: 16, duration: 0 });
}

// Pin de un comercio (se crea la primera vez que hace falta)
function pinFor(p) {
  if (mapState.markers[p.id]) return mapState.markers[p.id];
  const el = document.createElement('div');
  el.className = 'pin';
  el.innerHTML = pinHtml(p.type, todayPromosFor(p.name).length > 0);
  el.style.zIndex = Math.max(1, 5000 - Math.round(p.dist)); // los más cercanos quedan arriba
  return (mapState.markers[p.id] = new maplibregl.Marker({ element: el, anchor: 'bottom' })
    .setLngLat([p.lon, p.lat])
    .setPopup(new maplibregl.Popup({ offset: 54, closeButton: true, maxWidth: '260px' }).setHTML(placePopup(p)))
    .addTo(mapState.map));
}

// Dibuja solo los pines de la parte visible (puede haber miles en el radio). Con el mapa alejado
// se taparían entre sí: quedan los más cercanos y el resto va apareciendo al acercar.
function drawPins() {
  const map = mapState.map;
  if (!map || !mapState.places) return;
  const far = map.getZoom() < 14;
  const { clientWidth: w, clientHeight: h } = map.getContainer();
  const kept = [];
  const keep = new Set();
  for (const p of mapState.places) {
    if (mapState.filter !== 'all' && p.type !== mapState.filter) continue;
    const pt = map.project([p.lon, p.lat]);
    const open = mapState.markers[p.id]?.getPopup().isOpen();
    if (!open) {
      if (pt.x < -30 || pt.x > w + 30 || pt.y < -10 || pt.y > h + 60) continue;
      if (far && kept.some((k) => Math.abs(k.x - pt.x) < 34 && Math.abs(k.y - pt.y) < 40)) continue;
    }
    kept.push(pt);
    keep.add(p.id);
    pinFor(p);
  }
  for (const [id, marker] of Object.entries(mapState.markers)) {
    if (keep.has(id)) continue;
    marker.remove();
    delete mapState.markers[id];
  }
}
// Plan B: abrir la búsqueda en Google Maps alrededor de la ubicación
function showMapsFallback() {
  const el = document.getElementById('places');
  if (!el || !mapState.pos) return;
  const [lat, lon] = mapState.pos;
  const searches = [['cart', 'supermercados'], ['leaf', 'verdulerías'], ['can', 'almacenes']];
  el.innerHTML = searches.map(([name, q]) => `
    <li>
      <span class="place-icon" style="--c:var(--accent)">${icon(name, 20)}</span>
      <div class="info"><span class="name">Buscar ${q} en Google Maps</span></div>
      <a class="btn small" href="https://www.google.com/maps/search/${encodeURIComponent(q)}/@${lat},${lon},15z" target="_blank" rel="noopener">Abrir</a>
    </li>`).join('');
}

const mapsInfoUrl = (p) => `https://www.google.com/maps/search/${encodeURIComponent(p.name)}/@${p.lat},${p.lon},18z`;
const mapsRouteUrl = (p) => `https://www.google.com/maps/dir/?api=1&destination=${p.lat},${p.lon}`;

function placePopup(p) {
  const promos = todayPromosFor(p.name);
  const promoBox = promos.length ? `
    <div class="popup-promos">
      <span class="popup-promos-title">${icon('card', 14)} Promos de hoy</span>
      ${promos.slice(0, 3).map((x) => `<span><strong>${x.percent}%</strong> ${esc(x.payment)}${x.cap ? ` · tope ${esc(x.cap)}` : ''}</span>`).join('')}
      ${promos.length > 3 ? `<span>y ${promos.length - 3} más</span>` : ''}
      <button class="link" data-goto-promos>Ver todas las promos →</button>
    </div>` : '';
  return `
    <div class="popup">
      <strong>${esc(p.name)}</strong>
      <span class="meta">${PLACE_TYPES[p.type].label} · ${fmtDist(p.dist)}</span>
      ${promoBox}
      <a class="btn primary small" href="${mapsInfoUrl(p)}" target="_blank" rel="noopener">Ver en Google Maps</a>
      <a class="btn small" href="${mapsRouteUrl(p)}" target="_blank" rel="noopener">Cómo llegar</a>
    </div>`;
}

// Punto azul de "estás acá"
function drawMe() {
  if (!mapState.map || !mapState.pos) return;
  for (const m of mapState.overlays) m.remove();
  const me = document.createElement('div');
  me.className = 'me-dot';
  mapState.overlays = [new maplibregl.Marker({ element: me }).setLngLat([mapState.pos[1], mapState.pos[0]]).addTo(mapState.map)];
}

function drawPlaces() {
  if (!mapState.map || !mapState.places) return;
  const all = mapState.places;
  const shown = all.filter((p) => mapState.filter === 'all' || p.type === mapState.filter);

  const types = Object.entries(PLACE_TYPES).filter(([key]) => all.some((p) => p.type === key));
  document.getElementById('place-filters').innerHTML = [
    `<button class="chip-btn ${mapState.filter === 'all' ? 'active' : ''}" data-pf="all">Todos <span>${all.length}</span></button>`,
    ...types.map(([key, t]) => `
      <button class="chip-btn ${mapState.filter === key ? 'active' : ''}" data-pf="${key}">
        ${icon(t.svg, 14)} ${t.plural} <span>${all.filter((p) => p.type === key).length}</span>
      </button>`),
  ].join('');

  clearMarkers();
  drawMe();
  drawPins();

  const within = fmtKm(mapState.radius);
  if (mapState.scanMap) setMapStatus('Buscando comercios cerca…');
  else setMapStatus(shown.length
    ? `${shown.length} a menos de ${within} · acercá para ver más`
    : `No encontré comercios de este tipo a menos de ${within}`);
  if (!shown.length) return showMapsFallback();

  document.getElementById('places').innerHTML = shown.slice(0, 20).map((p) => `
    <li data-place="${p.id}">
      <span class="place-icon">${icon(PLACE_TYPES[p.type].svg, 20)}</span>
      <div class="info">
        <span class="name">${esc(p.name)}</span>
        <span class="meta">${PLACE_TYPES[p.type].label} · ${fmtDist(p.dist)}</span>
      </div>
      <button class="btn small" type="button">Ver</button>
    </li>`).join('');
}

// ───────────── Promos de descuento ─────────────
// Cadenas reconocidas: la clave se guarda en la base y los alias se buscan en el nombre del comercio del mapa
const CHAINS = {
  coto: { name: 'Coto', aliases: ['coto'] },
  carrefour: { name: 'Carrefour', aliases: ['carrefour'] },
  dia: { name: 'Día', aliases: ['dia'] },
  changomas: { name: 'ChangoMás', aliases: ['changomas', 'chango mas'] },
  masonline: { name: 'MasOnline', aliases: ['masonline', 'mas online'] },
  jumbo: { name: 'Jumbo', aliases: ['jumbo'] },
  disco: { name: 'Disco', aliases: ['disco'] },
  vea: { name: 'Vea', aliases: ['vea'] },
  'la-anonima': { name: 'La Anónima', aliases: ['la anonima'] },
  'cooperativa-obrera': { name: 'Cooperativa Obrera', aliases: ['cooperativa obrera'] },
  'la-reina': { name: 'La Reina', aliases: ['la reina'] },
  'el-nene': { name: 'El Nene', aliases: ['el nene'] },
  kilbel: { name: 'Kilbel', aliases: ['kilbel'] },
  giro: { name: 'Giro', aliases: ['giro'] },
  blowmax: { name: 'Blowmax', aliases: ['blowmax'] },
  cordial: { name: 'Cordial', aliases: ['cordial'] },
  almacor: { name: 'Almacor', aliases: ['almacor'] },
  isis: { name: 'ISIS', aliases: ['isis'] },
  delca: { name: 'Delca', aliases: ['delca'] },
  josimar: { name: 'Josimar', aliases: ['josimar'] },
  todo: { name: 'TODO Supermercados', aliases: ['todo supermercado'] },
  'mayorista-nini': { name: 'Mayorista Nini', aliases: ['nini'] },
};
const DAY_NAMES = ['Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'];
const DAY_SHORT = ['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb'];

const normalize = (s) => String(s ?? '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
const chainName = (key) => CHAINS[key]?.name ?? key;

// "Supermercado DIA" → dia; palabra completa, para que "Mediana" no cuente como Día
function chainOf(placeName) {
  const n = normalize(placeName);
  for (const [key, c] of Object.entries(CHAINS)) {
    if (c.aliases.some((a) => new RegExp(`(^|[^a-z0-9])${a}([^a-z0-9]|$)`).test(n))) return key;
  }
  return null;
}

function todayISO(addDays = 0) {
  const d = new Date();
  d.setDate(d.getDate() + addDays);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}
const isActive = (p) => !p.valid_until || p.valid_until >= todayISO();

// Solo para el administrador: promos vencidas o que vencen en los próximos 5 días
const expiringPromos = () => (state.isAdmin && state.promos ? state.promos : [])
  .filter((p) => p.valid_until && p.valid_until <= todayISO(5))
  .sort((a, b) => a.valid_until.localeCompare(b.valid_until));

function renderExpiry() {
  const el = document.getElementById('promo-expiry');
  if (!el) return;
  const list = expiringPromos();
  el.innerHTML = list.length ? `
    <details class="card reports expiry">
      <summary>${icon('clock', 16)} ${list.length} ${list.length === 1 ? 'promo vence' : 'promos vencen'} pronto</summary>
      ${list.map((p) => `
        <div class="report" data-promo="${p.id}">
          <span class="name">${esc(chainName(p.chain))} · ${p.percent}% ${esc(p.payment)}</span>
          <span class="meta">${p.valid_until < todayISO() ? 'Venció' : 'Vence'} el ${fmtDate(p.valid_until)}</span>
          <div class="promo-actions">
            <button class="link" data-act="edit">Editar</button>
            <button class="link danger" data-act="delete">Borrar</button>
          </div>
        </div>`).join('')}
    </details>` : '';
}
const promosOn = (chain, day) => (state.promos || [])
  .filter((p) => p.chain === chain && isActive(p) && p.days.includes(day))
  .sort((a, b) => b.percent - a.percent);

function todayPromosFor(placeName) {
  const chain = chainOf(placeName);
  return chain ? promosOn(chain, new Date().getDay()) : [];
}

const safeUrl = (u) => (/^https?:\/\//i.test(u || '') ? u : null);
const fmtDate = (iso) => iso.split('-').reverse().slice(0, 2).join('/');
const daysText = (days) => {
  const sorted = [1, 2, 3, 4, 5, 6, 0].filter((d) => days.includes(d));
  return sorted.length === 7 ? 'Todos los días' : sorted.map((d) => DAY_SHORT[d]).join(', ');
};

async function loadPromos() {
  const { data, error } = await sb.from('promos').select('*');
  if (error) {
    console.error(error);
    state.promos = state.promos || [];
    return;
  }
  state.promos = data;
}

// Desde el globito del mapa: "Ver todas las promos"
document.addEventListener('click', (e) => {
  if (e.target.closest('[data-goto-promos]')) goToTab('promos');
});

async function renderPromos() {
  app.innerHTML = `
    <header class="top">
      <div class="grow">
        <h1>Promos</h1>
        <p class="muted">Descuentos en súper según el día</p>
      </div>
      ${state.isAdmin ? '<button class="btn primary small" id="promo-new">+ Nueva</button>' : ''}
    </header>
    <div class="chips" id="promo-days"></div>
    <div id="promo-editor"></div>
    <div id="promo-expiry"></div>
    <div id="promo-reports"></div>
    <div id="promo-list" class="stack"><p class="loading">Cargando…</p></div>
    <p class="muted center">Las promos cambian seguido: confirmalas en la app de tu banco o billetera antes de pagar.</p>`;

  document.getElementById('promo-new')?.addEventListener('click', () => openPromoEditor(null));
  document.getElementById('promo-days').onclick = (e) => {
    const d = e.target.closest('[data-day]')?.dataset.day;
    if (d == null) return;
    state.promoDay = Number(d);
    renderPromoList();
  };
  const onPromoClick = (e) => {
    const act = e.target.closest('[data-act]')?.dataset.act;
    const promo = state.promos?.find((p) => p.id === e.target.closest('[data-promo]')?.dataset.promo);
    if (!act || !promo) return;
    if (act === 'report') reportPromo(promo);
    if (act === 'edit') openPromoEditor(promo);
    if (act === 'delete') deletePromo(promo);
  };
  document.getElementById('promo-list').onclick = onPromoClick;
  document.getElementById('promo-expiry').onclick = onPromoClick;

  await loadPromos();
  if (state.tab !== 'promos') return;
  renderPromoList();
  if (state.isAdmin) loadReports();
}

function renderPromoList() {
  renderExpiry();
  renderTabs();
  const today = new Date().getDay();
  const day = state.promoDay;
  document.getElementById('promo-days').innerHTML = [0, 1, 2, 3, 4, 5, 6].map((i) => {
    const d = (today + i) % 7;
    return `<button class="chip-btn ${d === day ? 'active' : ''}" data-day="${d}">${i === 0 ? 'Hoy' : DAY_NAMES[d]}</button>`;
  }).join('');

  const el = document.getElementById('promo-list');
  if (!el) return;
  // Las cadenas que están cerca (según el último mapa abierto) van primero
  const nearby = new Set((mapState.places || []).map((p) => chainOf(p.name)).filter(Boolean));
  const chains = [...new Set((state.promos || []).map((p) => p.chain))]
    .map((key) => ({ key, promos: promosOn(key, day) }))
    .filter((c) => c.promos.length)
    .sort((a, b) => (nearby.has(b.key) - nearby.has(a.key)) || (b.promos[0].percent - a.promos[0].percent));

  if (!chains.length) {
    el.innerHTML = `<div class="empty">No hay promos cargadas para el ${DAY_NAMES[day].toLowerCase()}.</div>`;
    return;
  }
  el.innerHTML = chains.map((c) => `
    <section class="card promo-chain">
      <h2>${esc(chainName(c.key))} ${nearby.has(c.key) ? `<span class="chip">${icon('pin', 12)} cerca tuyo</span>` : ''}</h2>
      ${c.promos.map(promoRow).join('')}
    </section>`).join('');
}

function promoRow(p) {
  const meta = [
    p.cap && `Tope: ${esc(p.cap)}`,
    p.min_purchase && `Mínimo: ${esc(p.min_purchase)}`,
    daysText(p.days),
    p.valid_until && `Hasta el ${fmtDate(p.valid_until)}`,
  ].filter(Boolean).join(' · ');
  const source = safeUrl(p.source_url);
  return `
    <div class="promo" data-promo="${p.id}">
      <span class="promo-pct">${p.percent}%</span>
      <div class="info">
        <span class="name">${esc(p.payment)}</span>
        <span class="meta">${meta}</span>
        ${p.conditions ? `<span class="meta">${esc(p.conditions)}</span>` : ''}
        <div class="promo-actions">
          ${source ? `<a class="link" href="${esc(source)}" target="_blank" rel="noopener">Fuente</a>` : ''}
          <button class="link" data-act="report">${icon('alert', 14)} Avisar error</button>
          ${state.isAdmin ? '<button class="link" data-act="edit">Editar</button><button class="link danger" data-act="delete">Borrar</button>' : ''}
        </div>
      </div>
    </div>`;
}

async function reportPromo(p) {
  const msg = await sheet({
    title: `Avisar error · ${chainName(p.chain)} ${p.percent}%`,
    input: { placeholder: '¿Qué cambió?', maxlength: 300 },
    confirmText: 'Enviar aviso',
  });
  if (!msg?.trim()) return;
  const { error } = await sb.from('promo_reports').insert({ promo_id: p.id, message: msg.trim().slice(0, 300) });
  if (error) return fail(error);
  toast('¡Gracias! Se lo avisamos al administrador');
}

async function deletePromo(p) {
  const ok = await sheet({
    title: `¿Borrar la promo de ${chainName(p.chain)}?`,
    message: `${p.percent}% · ${p.payment}`,
    confirmText: 'Borrar',
    danger: true,
  });
  if (!ok) return;
  const { error } = await sb.from('promos').delete().eq('id', p.id);
  if (error) return fail(error);
  state.promos = state.promos.filter((x) => x.id !== p.id);
  renderPromoList();
  toast('Promo borrada');
}

// Formulario del administrador para crear o editar (reportId: aviso que se resuelve al guardar)
function openPromoEditor(p, reportId) {
  const el = document.getElementById('promo-editor');
  if (!el) return;
  const isNew = !p;
  const v = p || { days: [state.promoDay], percent: 20 };
  el.innerHTML = `
    <form id="promo-form" class="card stack">
      <h2>${isNew ? 'Nueva promo' : `Editar promo de ${esc(chainName(v.chain))}`}</h2>
      <label>Cadena
        <select name="chain">${Object.entries(CHAINS).map(([k, c]) => `<option value="${k}" ${k === v.chain ? 'selected' : ''}>${c.name}</option>`).join('')}</select>
      </label>
      <div class="days-pick">
        ${[1, 2, 3, 4, 5, 6, 0].map((d) => `<label class="day-check"><input type="checkbox" name="days" value="${d}" ${v.days.includes(d) ? 'checked' : ''}>${DAY_SHORT[d]}</label>`).join('')}
      </div>
      <label>Descuento (%)<input name="percent" type="number" min="1" max="100" required value="${v.percent ?? ''}"></label>
      <label>Cómo se paga<input name="payment" required maxlength="80" placeholder="Ej: Mercado Pago (QR)" value="${esc(v.payment)}"></label>
      <label>Tope<input name="cap" maxlength="60" placeholder="Ej: $20.000 por mes" value="${esc(v.cap)}"></label>
      <label>Compra mínima<input name="min_purchase" maxlength="40" placeholder="Ej: $35.000" value="${esc(v.min_purchase)}"></label>
      <label>Condiciones<input name="conditions" maxlength="300" placeholder="Ej: Solo en sucursal" value="${esc(v.conditions)}"></label>
      <label>Link de la fuente<input name="source_url" type="url" maxlength="500" placeholder="https://..." value="${esc(v.source_url)}"></label>
      <label>Válida hasta<input name="valid_until" type="date" value="${v.valid_until ?? ''}"></label>
      <div class="row">
        <button class="btn primary">Guardar</button>
        <button type="button" class="btn" id="promo-cancel">Cancelar</button>
      </div>
    </form>`;
  el.scrollIntoView({ behavior: 'smooth' });
  document.getElementById('promo-cancel').onclick = () => (el.innerHTML = '');

  const form = document.getElementById('promo-form');
  form.onsubmit = async (e) => {
    e.preventDefault();
    const fd = new FormData(form);
    const days = fd.getAll('days').map(Number);
    if (!days.length) return toast('Elegí al menos un día');
    const text = (k) => String(fd.get(k) || '').trim() || null;
    const row = {
      chain: fd.get('chain'),
      days,
      percent: Number(fd.get('percent')),
      payment: text('payment'),
      cap: text('cap'),
      min_purchase: text('min_purchase'),
      conditions: text('conditions'),
      source_url: text('source_url'),
      valid_until: text('valid_until'),
      updated_by: uid(),
      updated_at: new Date().toISOString(),
    };
    const { error } = isNew
      ? await sb.from('promos').insert(row)
      : await sb.from('promos').update(row).eq('id', p.id);
    if (error) return fail(error);
    if (reportId) await sb.from('promo_reports').delete().eq('id', reportId);
    el.innerHTML = '';
    toast('Promo guardada');
    await loadPromos();
    renderPromoList();
    loadReports();
  };
}

// Avisos de error: solo los ve el administrador
async function loadReports() {
  const el = document.getElementById('promo-reports');
  if (!el || !state.isAdmin) return;
  const { data, error } = await sb
    .from('promo_reports')
    .select('id, message, created_at, promo_id')
    .order('created_at', { ascending: false });
  if (error) return console.error(error);
  if (!data.length) {
    el.innerHTML = '';
    return;
  }
  el.innerHTML = `
    <section class="card stack reports">
      <h2>${icon('alert', 18)} Avisos de error <span class="count">${data.length}</span></h2>
      ${data.map((r) => {
        const p = state.promos?.find((x) => x.id === r.promo_id);
        return `
          <div class="report" data-report="${r.id}" data-promo="${r.promo_id}">
            <span class="name">${p ? `${esc(chainName(p.chain))} · ${p.percent}% ${esc(p.payment)}` : 'Promo borrada'}</span>
            <span class="meta">“${esc(r.message)}” · ${fmtDate(r.created_at.slice(0, 10))}</span>
            <div class="promo-actions">
              ${p ? '<button class="link" data-ract="edit">Corregir promo</button>' : ''}
              <button class="link danger" data-ract="dismiss">Descartar</button>
            </div>
          </div>`;
      }).join('')}
    </section>`;
  el.onclick = async (e) => {
    const act = e.target.closest('[data-ract]')?.dataset.ract;
    const box = e.target.closest('[data-report]');
    if (!act || !box) return;
    if (act === 'edit') {
      const p = state.promos.find((x) => x.id === box.dataset.promo);
      if (p) openPromoEditor(p, box.dataset.report);
    }
    if (act === 'dismiss') {
      const { error } = await sb.from('promo_reports').delete().eq('id', box.dataset.report);
      if (error) return fail(error);
      loadReports();
    }
  };
}
