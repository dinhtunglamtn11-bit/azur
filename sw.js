// Đổi bất kỳ file nào thì tăng số phiên bản. Sửa file bài học thì chạy thêm tools/tao-danh-sach.ps1,
// không thì máy đã cài vẫn giữ bản cũ của bài đó.
const VERSION = 'azur-v272';
const SHELL = ['./', 'index.html', 'style.css', 'manifest.webmanifest', 'fonts/pacifico-ocaso.ttf', 'icon-192.png', 'icon-512.png',
  'js/app.js', 'js/tai.js', 'js/nutsang.js', 'js/canhmoi.js', 'js/buoi.js', 'js/am.js', 'js/hskk.js', 'js/vuon.js', 'js/ghep.js', 'js/toeic.js', 'js/the-sao6.js', 'js/the-sao6-but.js', 'js/the-sao6-a.js', 'js/the-sao6-u.js', 'js/the-sao6-p.js', 'js/the-sao6-m.js', 'js/the-sao6-d.js', 'js/nuoc.js', 'js/ontap.js', 'js/gem.js', 'js/xubo.js', 'js/sale.js', 'js/huongdan.js', 'js/bobai-ds.js', 'js/bobai.js', 'js/bodau.js', 'js/santien.js', 'js/bodau-man.js', 'js/bobai-man.js', 'js/bobai-mo.js', 'js/bobai-quay.js', 'js/bobai-hinh.js', 'san.html', 'js/dau/giaodien.js', 'js/dau/hieuung-thongtin.js', 'js/dau/luat.js', 'js/dau/man-thongtin.js', 'js/dau/may.js', 'js/dau/nap.js', 'js/dau/dongxu.js', 'js/dau/nhac.js', 'js/dau/nhac-thongtin.js', 'js/dau/tukhoa-thongtin.js', 'js/dau/phukien-thongtin.js', 'js/dau/quay-thongtin.js', 'js/dau/the-anh-thongtin.js', 'js/dau/the-han-thongtin.js', 'js/dau/the-nghe-thongtin.js', 'js/dau/the-nhat-thongtin.js', 'js/dau/the-phap-thongtin.js', 'js/dau/the-trung-thongtin.js', 'js/dau/the-ve-anh.js', 'js/dau/the-ve-banner.js', 'js/dau/the-ve-chung.js', 'js/dau/the-ve-han.js', 'js/dau/the-ve-man.js', 'js/dau/the-ve-nghe.js', 'js/dau/the-ve-nhat.js', 'js/dau/the-ve-nut.js', 'js/dau/the-ve-phap.js', 'js/dau/the-ve-phukien.js', 'js/dau/the-ve-san.js', 'js/dau/the-ve-tran.js', 'js/dau/the-ve-trung.js', 'js/dau/the-ve-viet.js', 'js/dau/the-ve-them.js', 'js/dau/the-viet-thongtin.js', 'js/dau/the-them-thongtin.js', 'js/dau/thap.js', 'js/dau/theco-thongtin.js', 'js/nhiemvu.js', 'js/denphale.js', 'js/khungquay.js', 'js/nhacgacha.js', 'js/caidat.js', 'js/cauhinh.js', 'js/docfile.js', 'js/cham.js', 'js/luyen.js', 'js/tughep.js', 'js/kho.js', 'js/lam.js', 'js/md.js', 'js/thuvien.js', 'js/tudien.js', 'js/doc.js', 'js/tra.js', 'js/nghe.js', 'js/viet.js', 'js/fx.js', 'js/tiendo.js', 'js/lotrinh.js', 'js/icons.js', 'js/netchu.js', 'js/canh.js', 'js/thi.js', 'js/onlai.js', 'js/xu.js', 'js/the.js', 'js/the-man.js', 'js/the-ve.js', 'js/the-but.js', 'js/the-ve-a.js', 'js/the-ve-u.js', 'js/the-ve-p.js', 'js/the-ve-m.js', 'js/the-ve-d.js', 'js/the-ve-them.js', 'js/the-canh.js', 'js/mothu.js', 'js/thongke.js', 'js/man.js', 'js/lich.js', 'js/so.js', 'js/sanh.js', 'js/troi.js', 'js/tuvung.js', 'js/mo.js', 'js/nguphap.js', 'js/truyen.js', 'js/cuoikhoa.js', 'js/lr.js', 'js/nhac.js', 'js/duong.js', 'js/nhacbai.js', 'js/gop.js', 'js/dongbo.js', 'js/dongbo-cauhinh.js', 'noidung/tungay.md', 'noidung/tungay/anh.json', 'noidung/tungay/trung.json', 'noidung/tungay/han.json', 'noidung/tungay/nhat.json', 'noidung/tungay/phap.json', 'data/netchu/netchu.json', 'data/netchu/ARPHICPL.TXT',
  'noidung/muc.json', 'noidung/danhsach.json'];

// File lớn không bao giờ sửa: có trong bản cũ thì giữ. Nếu có ngày đổi nội dung thì phải đổi tên file.
const GIU = ['data/netchu/netchu.json', 'fonts/pacifico-ocaso.ttf'];
const duongBai = (x) => `noidung/${x.muc}/${encodeURIComponent(x.file)}`;

// Bài học không tải hết lúc cài: app nhờ tải bài đã mở khóa và vài bài kế (js/tai.js), bài đã mở thì tự lưu.
// Lên bản mới: bài đang có trên máy mà không đổi thì chép sang, đã đổi thì tải lại, không rõ thì bỏ (app sẽ nhờ tải nếu cần).
async function giuBaiCu(cache, list, fresh) {
  const goc = new URL('./', self.location).href;
  const moi = new Map(list.map((x) => [duongBai(x), x.ma]));
  const can = new Set();
  const xong = new Set();
  for (const name of await caches.keys()) {
    if (!name.startsWith('azur-v')) continue;
    const kho = await caches.open(name);
    let cu;
    try {
      const ds = await (await kho.match('noidung/danhsach.json')).json();
      cu = new Map(ds.map((x) => [duongBai(x), x.ma]));
    } catch { continue; /* bản dở dang, chưa có danh sách */ }
    for (const req of await kho.keys()) {
      const url = (typeof req === 'string' ? req : req.url).replace(goc, '');
      // bài tập ngữ pháp không nằm trong danh sách: đang có thì tải lại
      if (url.startsWith('noidung/nguphap/')) { can.add(url); continue; }
      const ma = moi.get(url);
      if (!ma || !cu.get(url) || xong.has(url)) continue;
      if (cu.get(url) === ma) { await cache.put(url, await kho.match(url)); xong.add(url); }
      else can.add(url);
    }
  }
  await taiDot(cache, [...can].filter((url) => !xong.has(url)).map(fresh));
}

// tải từng đợt nhỏ: gọi vài trăm file một lúc thì app đang mở bị nghẽn mạng, bấm gì cũng chờ
async function taiDot(cache, list) {
  for (let i = 0; i < list.length; i += 6) await cache.addAll(list.slice(i, i + 6));
}

self.addEventListener('install', (e) => {
  e.waitUntil((async () => {
    const fresh = (url) => new Request(url, { cache: 'reload' });
    const cache = await caches.open(VERSION);
    const giu = new Set(['noidung/danhsach.json']);
    for (const url of GIU) {
      const co = await caches.match(url);
      if (co) { await cache.put(url, co); giu.add(url); }
    }
    // tải danh sách riêng, ghi vào kho sau cùng: kho của bản đang cài dở còn danh sách cũ để so
    const ds = await fetch(fresh('noidung/danhsach.json'));
    if (!ds.ok) throw new Error('danhsach');
    const list = await ds.clone().json();
    await cache.addAll(SHELL.filter((url) => !giu.has(url)).map(fresh));
    await giuBaiCu(cache, list, fresh);
    await cache.put('noidung/danhsach.json', ds);
    await self.skipWaiting();
  })());
});

// app nhờ tải sẵn các file bài cần dùng; file đã có thì bỏ qua, file lỗi thì lần sau nhờ lại
self.addEventListener('message', (e) => {
  if (!Array.isArray(e.data?.tai)) return;
  e.waitUntil((async () => {
    const cache = await caches.open(VERSION);
    const can = [];
    for (const url of e.data.tai) if (!(await cache.match(url))) can.push(url);
    for (let i = 0; i < can.length; i += 6) await Promise.all(can.slice(i, i + 6).map((url) => cache.add(new Request(url, { cache: 'reload' })).catch(() => {})));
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
  // muc-anh (game InkSoul) luôn lấy bản mới nhất
  if (e.request.method !== 'GET' || (url.origin !== location.origin && !font) || url.pathname.endsWith('test.html') || url.pathname.includes('/muc-anh/')) return;
  e.respondWith((async () => {
    // phông chữ giữ ở kho riêng để không mất khi đổi phiên bản
    const cache = await caches.open(font ? 'azur-font' : VERSION);
    const hit = await cache.match(e.request);
    if (hit) return hit;
    // file không tải sẵn thì hỏi lại máy chủ, để lên bản mới không dính bản cũ trong bộ nhớ trình duyệt
    const res = await fetch(e.request, font ? undefined : { cache: 'no-cache' });
    if (res.ok) cache.put(e.request, res.clone());
    return res;
  })());
});
