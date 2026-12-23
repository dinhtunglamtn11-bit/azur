// Đổi bất kỳ file nào (kể cả bài học) thì tăng số phiên bản.
const VERSION = 'azur-v69';
const SHELL = ['./', 'index.html', 'style.css', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png',
  'js/app.js', 'js/am.js', 'js/caidat.js', 'js/cauhinh.js', 'js/docfile.js', 'js/cham.js', 'js/luyen.js', 'js/tughep.js', 'js/kho.js', 'js/lam.js', 'js/md.js', 'js/thuvien.js', 'js/tudien.js', 'js/doc.js', 'js/tra.js', 'js/nghe.js', 'js/viet.js', 'js/fx.js', 'js/cay.js', 'js/tiendo.js', 'js/lotrinh.js', 'js/icons.js', 'js/netchu.js', 'js/canh.js', 'js/ben.js', 'js/thi.js', 'js/onlai.js', 'js/xu.js', 'js/thongke.js', 'js/man.js', 'js/lich.js', 'js/so.js', 'js/sanh.js', 'js/troi.js', 'js/tuvung.js', 'js/mo.js', 'js/nguphap.js', 'js/gop.js', 'js/dongbo.js', 'js/dongbo-cauhinh.js', 'noidung/nguphap/HSK1_ChuDe1.txt', 'noidung/nguphap/HSK1_ChuDe2.txt', 'noidung/nguphap/HSK1_ChuDe3.txt', 'noidung/nguphap/HSK1_ChuDe4.txt', 'noidung/nguphap/HSK1_ChuDe5.txt', 'noidung/nguphap/HSK2_ChuDe1.txt', 'noidung/nguphap/HSK2_ChuDe2.txt', 'noidung/nguphap/HSK2_ChuDe3.txt', 'noidung/nguphap/HSK2_ChuDe4.txt', 'noidung/nguphap/HSK2_ChuDe5.txt', 'noidung/nguphap/HSK3_ChuDe1.txt', 'noidung/nguphap/HSK3_ChuDe2.txt', 'noidung/nguphap/HSK3_ChuDe3.txt', 'noidung/nguphap/HSK3_ChuDe4.txt', 'noidung/nguphap/HSK3_ChuDe5.txt', 'noidung/nguphap/HSK4_ChuDe1.txt', 'noidung/nguphap/HSK4_ChuDe2.txt', 'noidung/nguphap/HSK4_ChuDe3.txt', 'noidung/nguphap/HSK4_ChuDe4.txt', 'noidung/nguphap/HSK4_ChuDe5.txt', 'noidung/nguphap/HSK5_ChuDe1.txt', 'noidung/nguphap/HSK5_ChuDe2.txt', 'noidung/nguphap/HSK5_ChuDe3.txt', 'noidung/nguphap/HSK5_ChuDe4.txt', 'noidung/nguphap/HSK5_ChuDe5.txt', 'noidung/tungay.md', 'data/netchu/netchu.json', 'data/netchu/ARPHICPL.TXT',
  'noidung/muc.json', 'noidung/danhsach.json'];

self.addEventListener('install', (e) => {
  e.waitUntil((async () => {
    const cache = await caches.open(VERSION);
    const fresh = (url) => new Request(url, { cache: 'reload' });
    await cache.addAll(SHELL.map(fresh));
    const list = await (await cache.match('noidung/danhsach.json')).json();
    await cache.addAll(list.map((x) => fresh(`noidung/${x.muc}/${encodeURIComponent(x.file)}`)));
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', (e) => {
  e.waitUntil((async () => {
    for (const name of await caches.keys()) if (name.startsWith('azur-v') && name !== VERSION) await caches.delete(name);
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', (e) => {
  const url = new URL(e.request.url);
  const font = url.hostname === 'fonts.googleapis.com' || url.hostname === 'fonts.gstatic.com';
  if (e.request.method !== 'GET' || (url.origin !== location.origin && !font) || url.pathname.endsWith('test.html')) return;
  e.respondWith((async () => {
    // phông chữ giữ ở kho riêng để không mất khi đổi phiên bản
    const cache = await caches.open(font ? 'azur-font' : VERSION);
    const hit = await cache.match(e.request);
    if (hit) return hit;
    const res = await fetch(e.request);
    if (res.ok) cache.put(e.request, res.clone());
    return res;
  })());
});
