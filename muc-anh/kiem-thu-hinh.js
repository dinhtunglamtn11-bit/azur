// Nghiệm thu hình: độ sáng nhân vật, quái so với nền từng ải; bóng đen có trùng nhau không; thời gian vẽ.
// Chạy trong game: (await import('./kiem-thu-hinh.js')).chay()
export function chay() {
  const T = window.thu, IK = T.IK, S = IK.Save, G = T.G;
  const cu = localStorage.getItem('inksoul.v1');
  const man = document.querySelector('canvas'), mg = man.getContext('2d');
  const sang = (d, i) => 0.299 * d[i] + 0.587 * d[i + 1] + 0.114 * d[i + 2];

  // hình của một con (chỉ phần có nét), trên nền trong suốt
  const hinhQuai = (so) => {
    const def = IK.QUAI[so], [w, h, ox, oy] = def.khung, B = IK.pix(w, h, ox, oy);
    const m = IK.taoQuai(+so, 0, 0, {});
    def.ve(B, m, { t: 0.4, st: 'cho', k: 0, buoc: 0, di: false });
    B.xong('#0b0816', def.sang || '#c8d0ff', null, false);
    return B;
  };
  const hinhHon = (h) => IK.Hero.nguoi({ hon: h, vk: IK.vk(IK.HE[h.he].coBan), st: 'dung', gio: 0.3, chay: 0, di: false, dat: true, dap: 0 });
  const doc = (B) => B.cv.getContext('2d').getImageData(0, 0, B.cv.width, B.cv.height).data;
  // độ sáng nhóm điểm sáng hơn (nửa trên), là phần mắt người bắt được
  const doSang = (B) => { const d = doc(B), ds = []; for (let i = 0; i < d.length; i += 4) if (d[i + 3] > 200) ds.push(sang(d, i)); ds.sort((a, b) => a - b); const n = ds.slice(ds.length >> 1); return n.reduce((s, v) => s + v, 0) / (n.length || 1); };
  // bóng đen co về ô 24x24 để so dáng
  const bong = (B) => {
    const d = doc(B), W = B.cv.width, H = B.cv.height;
    let x0 = W, y0 = H, x1 = 0, y1 = 0;
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if (d[(y * W + x) * 4 + 3] > 100) { x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); }
    const c = Math.max(x1 - x0, y1 - y0) + 1, a = [];
    for (let j = 0; j < 24; j++) for (let i = 0; i < 24; i++) { const x = Math.round((x0 + x1) / 2 - c / 2 + (i + 0.5) * c / 24), y = Math.round(y1 - c + (j + 0.5) * c / 24); a.push(x >= 0 && y >= 0 && x < W && y < H && d[(y * W + x) * 4 + 3] > 100 ? 1 : 0); }
    return a;
  };
  const giong = (a, b) => { let g = 0, u = 0; for (let i = 0; i < a.length; i++) { g += a[i] & b[i]; u += a[i] | b[i]; } return g / (u || 1); };

  S.xoa(); S.d.huongDan = true; T.moHet();
  // nền từng ải: chụp màn hình không có người và quái, lấy độ sáng ngang tầm nhân vật
  const nen = [];
  for (const ai of IK.AI) {
    S.d.nl = 5; S.d.dangChoi = null; T.thaHet();
    T.vaoAi(ai.so, 2); G.mobs.length = 0; G.vat.length = 0; T.buoc(60); G.tenTrum = null; G.chu.length = 0;
    const px = G.P.x, py = G.P.y; G.P.anNup = 99; T.buoc(1);
    const sx = man.width / IK.W, x = (px - G.cam) * sx, y = (py - G.camY) * sx;
    const d = mg.getImageData(Math.max(0, x - 60 * sx), Math.max(0, y - 40 * sx), 120 * sx, 36 * sx).data, ds = [];
    for (let i = 0; i < d.length; i += 16) ds.push(sang(d, i));
    ds.sort((a, b) => a - b);
    nen.push({ ai: ai.so, sang: ds[ds.length >> 1], quai: ai.quai });
    G.P.anNup = 0; IK.Game.veNha();
  }
  const chimNen = [];
  for (const n of nen) {
    for (const so of n.quai) { const q = doSang(hinhQuai(so)); if (q - n.sang < 35) chimNen.push(`ải ${n.ai}: quái ${so} ${IK.QUAI[so].ten} (${q.toFixed(0)} / nền ${n.sang.toFixed(0)})`); }
    for (const h of IK.HON) { const q = doSang(hinhHon(h)); if (q - n.sang < 35) chimNen.push(`ải ${n.ai}: hồn ${h.id} (${q.toFixed(0)} / nền ${n.sang.toFixed(0)})`); }
  }

  const trung = [];
  const q = Object.keys(IK.QUAI).map((so) => ({ ten: so + ' ' + IK.QUAI[so].ten, b: bong(hinhQuai(so)) }));
  for (let i = 0; i < q.length; i++) for (let j = i + 1; j < q.length; j++) { const k = giong(q[i].b, q[j].b); if (k > 0.82) trung.push(`${q[i].ten} ~ ${q[j].ten}: ${(k * 100).toFixed(0)}%`); }
  const h = IK.HON.map((x) => ({ ten: x.id, b: bong(hinhHon(x)) }));
  const trungHon = [];
  for (let i = 0; i < h.length; i++) for (let j = i + 1; j < h.length; j++) { const k = giong(h[i].b, h[j].b); if (k > 0.82) trungHon.push(`${h[i].ten} ~ ${h[j].ten}: ${(k * 100).toFixed(0)}%`); }

  // 6 quái và 2 chiêu lớn cùng lúc: thời gian một khung (cả tính lẫn vẽ)
  S.d.nl = 5; S.d.dangChoi = null; T.thaHet(); T.vaoAi(8, 2); G.P.hp = G.P.toiDa = 1e6;
  for (let i = 0; i < 6; i++) { const m = IK.themMob(1 + i * 7, G.P.x + 30 + i * 14, G.P.y, {}); m.xuatHien = 0; m.hp = m.hpMax = 1e9; }
  const lau = [];
  for (let f = 0; f < 240; f++) {
    if (f % 80 === 0) { G.P.muc = 100; G.P.hoi[G.P.hon.id] = [0, 0]; G.P.chieuDang = null; IK.Player.chieu(1); }
    if (f % 80 === 30) { G.P.chieuDang = null; G.P.muc = 100; IK.Player.chieu(0); }
    G.P.hp = 1e6; IK.CC.nhip(1 / 60);
    const t0 = performance.now(); T.buoc(1); mg.getImageData(0, 0, 1, 1); lau.push(performance.now() - t0);
  }
  lau.sort((a, b) => a - b);
  G.cc = null; IK.Game.veNha();

  if (cu === null) localStorage.removeItem('inksoul.v1'); else localStorage.setItem('inksoul.v1', cu);
  S.doc(); IK.Game.veNha();
  return { nen: nen.map((n) => Math.round(n.sang)), chimNen, trung, trungHon, khung: { giua: +lau[120].toFixed(1), cham95: +lau[228].toFixed(1), te: +lau[239].toFixed(1) } };
}
