/* ============================================================
   TEMPLATE service worker — salin ke folder aplikasi, ubah HANYA blok KONFIGURASI.
   Aturan: PREFIX harus unik di domain ini dan tercatat di PREFIXES.md.
   Service worker ini hanya membuat/membaca/menghapus cache berawalan PREFIX,
   jadi tidak menyentuh cache aplikasi lain di domain yang sama.
   ============================================================ */

/* ===== KONFIGURASI ===== */
const PREFIX = 'e-globe-';
const VERSION_NUM = 5;               // naikkan jika menambah/mengganti berkas selain index.html
const IMG_NUM = 2;                   // naikkan HANYA jika gambar (tiles, relief, air) diganti
const PAGE = './index.html';
const ASSETS = [
  "./data/c04.js",
  "./data/dxdy.js",
  "./data/eam.js",
  "./data/eop.js",
  "./data/nama.js",
  "./data/pantai.js",
  "./data/zona.js",
  "./icons/apple-touch-icon.png",
  "./icons/favicon-32.png",
  "./icons/favicon.svg",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./icons/icon-maskable-512.png",
  "./js/01.js",
  "./js/02.js",
  "./js/03.js",
  "./js/04.js",
  "./js/05.js",
  "./js/06.js",
  "./js/07.js",
  "./js/08.js",
  "./js/09.js",
  "./js/10.js",
  "./js/11.js",
  "./js/12.js",
  "./js/13.js",
  "./js/14.js",
  "./js/15.js",
  "./js/16.js",
  "./js/17_kilau.js",
  "./js/18_relief.js",
  "./js/19_cipjs.js",
  "./js/20_pmjs.js",
  "./js/21_dxjs.js",
  "./js/22_bulan.js",
  "./manifest.webmanifest"
];
const IMG_ASSETS = [
  "./data/air.png",
  "./data/relief.png",
  "./tiles/day01/00.jpg",
  "./tiles/day01/01.jpg",
  "./tiles/day01/02.jpg",
  "./tiles/day01/03.jpg",
  "./tiles/day01/04.jpg",
  "./tiles/day01/05.jpg",
  "./tiles/day01/06.jpg",
  "./tiles/day01/07.jpg",
  "./tiles/day01/08.jpg",
  "./tiles/day01/09.jpg",
  "./tiles/day01/10.jpg",
  "./tiles/day01/11.jpg",
  "./tiles/day01/12.jpg",
  "./tiles/day01/13.jpg",
  "./tiles/day01/14.jpg",
  "./tiles/day01/15.jpg",
  "./tiles/day01/16.jpg",
  "./tiles/day01/17.jpg",
  "./tiles/day01/18.jpg",
  "./tiles/day01/19.jpg",
  "./tiles/day01/20.jpg",
  "./tiles/day01/21.jpg",
  "./tiles/day01/22.jpg",
  "./tiles/day01/23.jpg",
  "./tiles/day01/24.jpg",
  "./tiles/day01/25.jpg",
  "./tiles/day01/26.jpg",
  "./tiles/day01/27.jpg",
  "./tiles/day01/28.jpg",
  "./tiles/day01/29.jpg",
  "./tiles/day01/30.jpg",
  "./tiles/day01/31.jpg",
  "./tiles/day01/32.jpg",
  "./tiles/day01/33.jpg",
  "./tiles/day01/34.jpg",
  "./tiles/day01/35.jpg",
  "./tiles/day01/36.jpg",
  "./tiles/day01/37.jpg",
  "./tiles/day01/38.jpg",
  "./tiles/day01/39.jpg",
  "./tiles/day01/40.jpg",
  "./tiles/day01/41.jpg",
  "./tiles/day01/42.jpg",
  "./tiles/day01/43.jpg",
  "./tiles/day01/44.jpg",
  "./tiles/day01/45.jpg",
  "./tiles/day01/46.jpg",
  "./tiles/day01/47.jpg",
  "./tiles/day01/48.jpg",
  "./tiles/day01/49.jpg",
  "./tiles/day01/50.jpg",
  "./tiles/day01/51.jpg",
  "./tiles/day01/52.jpg",
  "./tiles/day01/53.jpg",
  "./tiles/day01/54.jpg",
  "./tiles/day01/55.jpg",
  "./tiles/day01/56.jpg",
  "./tiles/day01/57.jpg",
  "./tiles/day01/58.jpg",
  "./tiles/day01/59.jpg",
  "./tiles/day01/60.jpg",
  "./tiles/day01/61.jpg",
  "./tiles/day01/62.jpg",
  "./tiles/day01/63.jpg",
  "./tiles/day01/64.jpg",
  "./tiles/day01/65.jpg",
  "./tiles/day01/66.jpg",
  "./tiles/day01/67.jpg",
  "./tiles/day01/68.jpg",
  "./tiles/day01/69.jpg",
  "./tiles/day01/70.jpg",
  "./tiles/day01/71.jpg",
  "./tiles/night/00.jpg",
  "./tiles/night/01.jpg",
  "./tiles/night/02.jpg",
  "./tiles/night/03.jpg",
  "./tiles/night/04.jpg",
  "./tiles/night/05.jpg",
  "./tiles/night/06.jpg",
  "./tiles/night/07.jpg",
  "./tiles/night/08.jpg",
  "./tiles/night/09.jpg",
  "./tiles/night/10.jpg",
  "./tiles/night/11.jpg",
  "./tiles/night/12.jpg",
  "./tiles/night/13.jpg",
  "./tiles/night/14.jpg",
  "./tiles/night/15.jpg",
  "./tiles/night/16.jpg",
  "./tiles/night/17.jpg",
  "./tiles/night/18.jpg",
  "./tiles/night/19.jpg",
  "./tiles/night/20.jpg",
  "./tiles/night/21.jpg",
  "./tiles/night/22.jpg",
  "./tiles/night/23.jpg",
  "./tiles/night/24.jpg",
  "./tiles/night/25.jpg",
  "./tiles/night/26.jpg",
  "./tiles/night/27.jpg",
  "./tiles/night/28.jpg",
  "./tiles/night/29.jpg",
  "./tiles/night/30.jpg",
  "./tiles/night/31.jpg",
  "./tiles/night/32.jpg",
  "./tiles/night/33.jpg",
  "./tiles/night/34.jpg",
  "./tiles/night/35.jpg",
  "./tiles/night/36.jpg",
  "./tiles/night/37.jpg",
  "./tiles/night/38.jpg",
  "./tiles/night/39.jpg",
  "./tiles/night/40.jpg",
  "./tiles/night/41.jpg",
  "./tiles/night/42.jpg",
  "./tiles/night/43.jpg",
  "./tiles/night/44.jpg",
  "./tiles/night/45.jpg",
  "./tiles/night/46.jpg",
  "./tiles/night/47.jpg",
  "./tiles/night/48.jpg",
  "./tiles/night/49.jpg",
  "./tiles/night/50.jpg",
  "./tiles/night/51.jpg",
  "./tiles/night/52.jpg",
  "./tiles/night/53.jpg",
  "./tiles/night/54.jpg",
  "./tiles/night/55.jpg",
  "./tiles/night/56.jpg",
  "./tiles/night/57.jpg",
  "./tiles/night/58.jpg",
  "./tiles/night/59.jpg",
  "./tiles/night/60.jpg",
  "./tiles/night/61.jpg",
  "./tiles/night/62.jpg",
  "./tiles/night/63.jpg",
  "./tiles/night/64.jpg",
  "./tiles/night/65.jpg",
  "./tiles/night/66.jpg",
  "./tiles/night/67.jpg",
  "./tiles/night/68.jpg",
  "./tiles/night/69.jpg",
  "./tiles/night/70.jpg",
  "./tiles/night/71.jpg"
];
const EXTRA_HOSTS = ['fonts.googleapis.com', 'fonts.gstatic.com'];
/* ===== AKHIR KONFIGURASI ===== */

const VERSION = PREFIX + 'v' + VERSION_NUM;
const IMAGES = PREFIX + 'img-v' + IMG_NUM;   // bertahan saat VERSION_NUM naik
const isImage = path => path.includes('/tiles/') || /\/data\/(air|relief)\.png$/.test(path);

self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(VERSION);
    await cache.add(new Request(PAGE, { cache: 'reload' }));   // wajib; bila gagal, instalasi diulang kunjungan berikutnya
    await Promise.all(ASSETS.map(u => cache.add(new Request(u, { cache: 'reload' })).catch(() => {})));
    const images = await caches.open(IMAGES);
    await Promise.all(IMG_ASSETS.map(async u => {
      if (!(await images.match(u))) await images.add(new Request(u, { cache: 'reload' })).catch(() => {});
    }));
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(
      keys.filter(k => k.startsWith(PREFIX) && k !== VERSION && k !== IMAGES).map(k => caches.delete(k))   // hanya milik sendiri
    );
    await self.clients.claim();
  })());
});

// Ambil versi terbaru halaman tanpa mengunduh ulang bila tidak berubah (permintaan bersyarat ETag).
async function revalidate(cache, cached) {
  const headers = new Headers();
  if (cached) {
    const etag = cached.headers.get('etag');
    const lm = cached.headers.get('last-modified');
    if (etag) headers.set('If-None-Match', etag);
    else if (lm) headers.set('If-Modified-Since', lm);
  }
  const res = await fetch(PAGE, { headers, cache: 'no-store' });
  if (res.status === 304) return;
  if (res.ok) await cache.put(PAGE, res);
}

async function appPage(event) {
  const cache = await caches.open(VERSION);
  const cached = await cache.match(PAGE);
  if (cached) {
    event.waitUntil(revalidate(cache, cached).catch(() => {}));
    return cached;
  }
  try {
    const res = await fetch(PAGE);
    if (res.ok) event.waitUntil(cache.put(PAGE, res.clone()).catch(() => {}));
    return res;
  } catch (_) {
    return new Response('Offline, dan aplikasi belum tersimpan. Buka sekali saat online.',
      { status: 503, headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
  }
}

self.addEventListener('fetch', event => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  const sameOrigin = url.origin === self.location.origin;
  if (!sameOrigin && !EXTRA_HOSTS.includes(url.hostname)) return;

  const isPage = sameOrigin && (req.mode === 'navigate' || url.pathname.endsWith('/') || url.pathname.endsWith('/index.html'));
  if (isPage) { event.respondWith(appPage(event)); return; }

  event.respondWith((async () => {
    const cache = await caches.open(sameOrigin && isImage(url.pathname) ? IMAGES : VERSION);   // hanya cache milik sendiri
    const hit = await cache.match(req);
    if (hit) return hit;
    try {
      const res = await fetch(req);
      if (res.ok || res.type === 'opaque') event.waitUntil(cache.put(req, res.clone()).catch(() => {}));
      return res;
    } catch (_) {
      return Response.error();
    }
  })());
});
