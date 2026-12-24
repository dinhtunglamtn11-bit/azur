// Đổi bất kỳ file nào (kể cả bài học) thì tăng số phiên bản.
const VERSION = 'azur-v190';
const SHELL = ['./', 'index.html', 'style.css', 'manifest.webmanifest', 'fonts/pacifico-ocaso.ttf', 'icon-192.png', 'icon-512.png',
  'js/app.js', 'js/am.js', 'js/hskk.js', 'js/vuon.js', 'js/ghep.js', 'js/toeic.js', 'js/the-sao6.js', 'js/the-sao6-but.js', 'js/the-sao6-a.js', 'js/the-sao6-u.js', 'js/the-sao6-p.js', 'js/the-sao6-m.js', 'js/the-sao6-d.js', 'js/nuoc.js', 'js/ontap.js', 'js/gem.js', 'js/nhiemvu.js', 'js/denphale.js', 'js/khungquay.js', 'js/nhacgacha.js', 'js/caidat.js', 'js/cauhinh.js', 'js/docfile.js', 'js/cham.js', 'js/luyen.js', 'js/tughep.js', 'js/kho.js', 'js/lam.js', 'js/md.js', 'js/thuvien.js', 'js/tudien.js', 'js/doc.js', 'js/tra.js', 'js/nghe.js', 'js/viet.js', 'js/fx.js', 'js/cay.js', 'js/tiendo.js', 'js/lotrinh.js', 'js/icons.js', 'js/netchu.js', 'js/canh.js', 'js/ben.js', 'js/thi.js', 'js/onlai.js', 'js/xu.js', 'js/the.js', 'js/the-man.js', 'js/the-ve.js', 'js/the-but.js', 'js/the-ve-a.js', 'js/the-ve-u.js', 'js/the-ve-p.js', 'js/the-ve-m.js', 'js/the-ve-d.js', 'js/the-ve-them.js', 'js/the-canh.js', 'js/mothu.js', 'js/thongke.js', 'js/man.js', 'js/lich.js', 'js/so.js', 'js/sanh.js', 'js/troi.js', 'js/tuvung.js', 'js/mo.js', 'js/nguphap.js', 'js/truyen.js', 'js/cuoikhoa.js', 'js/lr.js', 'js/nhac.js', 'js/duong.js', 'js/nhacbai.js', ...[['Listening', 'Scripts'], ['Reading', 'Passages']].flatMap(([ky, nguon]) => Array.from({ length: 10 }, (_, i) => [nguon, 'Questions', 'Completion'].map((loai) => `noidung/ielts/${ky}_B${String(i + 1).padStart(2, '0')}_${loai}.md`)).flat()), 'noidung/ielts/Plans.md', ...[3, 4, 7, 9, 10].map((n) => `noidung/ielts/Plans_B${String(n).padStart(2, '0')}.md`), 'noidung/ielts/Techniques_Listening_Reading.md', ...[5, 6, 7, 8, 9, 10].flatMap((n, i) => Array.from({ length: n }, (_, k) => `noidung/thicuoi/HSK${i + 1}_De${k + 1}.md`)), 'noidung/truyen/HSK1.md', 'noidung/truyen/HSK2.md', 'noidung/truyen/HSK3.md', 'noidung/truyen/HSK4.md', 'noidung/truyen/HSK5.md', 'noidung/truyen/HSK6.md', 'js/gop.js', 'js/dongbo.js', 'js/dongbo-cauhinh.js', 'noidung/nguphap/HSK1_ChuDe1.txt', 'noidung/nguphap/HSK1_ChuDe2.txt', 'noidung/nguphap/HSK1_ChuDe3.txt', 'noidung/nguphap/HSK1_ChuDe4.txt', 'noidung/nguphap/HSK1_ChuDe5.txt', 'noidung/nguphap/HSK2_ChuDe1.txt', 'noidung/nguphap/HSK2_ChuDe2.txt', 'noidung/nguphap/HSK2_ChuDe3.txt', 'noidung/nguphap/HSK2_ChuDe4.txt', 'noidung/nguphap/HSK2_ChuDe5.txt', 'noidung/nguphap/HSK3_ChuDe1.txt', 'noidung/nguphap/HSK3_ChuDe2.txt', 'noidung/nguphap/HSK3_ChuDe3.txt', 'noidung/nguphap/HSK3_ChuDe4.txt', 'noidung/nguphap/HSK3_ChuDe5.txt', 'noidung/nguphap/HSK4_ChuDe1.txt', 'noidung/nguphap/HSK4_ChuDe2.txt', 'noidung/nguphap/HSK4_ChuDe3.txt', 'noidung/nguphap/HSK4_ChuDe4.txt', 'noidung/nguphap/HSK4_ChuDe5.txt', 'noidung/nguphap/HSK5_ChuDe1.txt', 'noidung/nguphap/HSK5_ChuDe2.txt', 'noidung/nguphap/HSK5_ChuDe3.txt', 'noidung/nguphap/HSK5_ChuDe4.txt', 'noidung/nguphap/HSK5_ChuDe5.txt', 'noidung/nguphap/HSK6_ChuDe1.txt', 'noidung/nguphap/HSK6_ChuDe2.txt', 'noidung/nguphap/HSK6_ChuDe3.txt', 'noidung/nguphap/HSK6_ChuDe4.txt', 'noidung/nguphap/HSK6_ChuDe5.txt', 'noidung/tungay.md', 'data/netchu/netchu.json', 'data/netchu/ARPHICPL.TXT',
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
