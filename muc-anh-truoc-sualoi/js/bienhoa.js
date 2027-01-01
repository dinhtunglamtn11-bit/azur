// Ba loại cảnh: đổi hồn (hình cũ vỡ, hình mới tụ), trùm ra mắt, trùm đổi giai đoạn. Mỗi trùm một cảnh riêng.
// Tọa độ cảnh trùm giống cảnh chết (chet.js): gốc ở chân trùm, +x là phía đang quay mặt, y âm là lên trên.
(() => {
'use strict';
const IK = window.IK;
const G = IK.G;
const S = IK.S;
const PI = Math.PI;
const kep = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const em = (k) => 1 - (1 - k) * (1 - k);
const nhau = (i) => { const s = Math.sin(i * 57.3 + 9.1) * 43758.5453; return s - Math.floor(s); };

// ---------- đổi hồn: 0,34 giây, không khóa điều khiển ----------
const DAI_DOI = 0.34;
IK.DOI = {
  bat(P) {
    const h = P.hinhCuoi;
    if (!h) return;
    const [cv, g] = IK.tam(h.cv.width, h.cv.height);
    g.drawImage(h.cv, 0, 0);
    const [mc, mg] = IK.tam(h.cv.width, h.cv.height);
    mg.drawImage(h.cv, 0, 0); mg.globalCompositeOperation = 'source-in'; mg.fillStyle = '#120a2e'; mg.fillRect(0, 0, mc.width, mc.height);
    P.doiCu = { cv, muc: mc, ox: h.ox, oy: h.oy };
    P.doiLuc = G.t;
  },
  // vẽ thay cho hình người chơi; trả về false khi hết cảnh
  ve(g, P, hinh, x, y, dir) {
    const p = (G.t - (P.doiLuc ?? -9)) / DAI_DOI;
    if (p < 0 || p >= 1 || !P.doiCu) return false;
    const vo = p < 0.45, k = vo ? p / 0.45 : (p - 0.45) / 0.55;
    const a = vo ? P.doiCu : { cv: hinh.cv, ox: hinh.ox, oy: hinh.oy };
    const tan = vo ? em(k) : 1 - em(k); // độ tản của các mảnh
    const C = 12, w = a.cv.width, h = a.cv.height;
    g.save();
    g.translate(x, y); g.scale(dir, 1);
    for (let yy = 0, j = 0; yy < h; yy += C, j++) for (let xx = 0, i = 0; xx < w; xx += C, i++) {
      const n = j * 31 + i, goc = nhau(n) * PI * 2, xa = (8 + 22 * nhau(n + 3)) * tan;
      const dx = (xx - a.ox) / S + Math.cos(goc) * xa, dy = (yy - a.oy) / S + Math.sin(goc) * xa * 0.7 + (vo ? 10 * k * k : 0);
      const sw = Math.min(C, w - xx), sh = Math.min(C, h - yy);
      g.globalAlpha = vo ? 1 - k * 0.75 : 0.25 + 0.75 * k;
      g.drawImage(a.cv, xx, yy, sw, sh, dx, dy, sw / S, sh / S);
      if (vo) { g.globalAlpha = k; g.drawImage(P.doiCu.muc, xx, yy, sw, sh, dx, dy, sw / S, sh / S); }
    }
    g.restore(); g.globalAlpha = 1;
    // giọt mực xoáy giữa hai hình
    const q = Math.sin(p * PI);
    for (let i = 0; i < 14; i++) { const goc = i * 0.45 + p * 9, r = 6 + 20 * tan + (i % 3) * 3; g.fillStyle = i % 3 ? '#0b0618' : P.hon.mau; g.globalAlpha = q; g.beginPath(); g.arc(x + Math.cos(goc) * r, y - 18 + Math.sin(goc) * r * 0.8, 1 + (i % 2) * 1.2, 0, 7); g.fill(); }
    g.globalAlpha = 1;
    return true;
  },
};

// ---------- khung cảnh trùm ----------
const canh = (g, m, anh, p, ve) => {
  g.save();
  g.translate(Math.round(m.x * 2) / 2, Math.round(m.y * 2) / 2);
  g.scale(m.dir, 1);
  const c = IK.taoCanh(g, anh, kep(p), Math.max(0, m.A.san - m.y));
  ve(c);
  g.restore();
};
// phần hình nằm trên mặt đất (để trồi từ dưới lên)
const tren = (c, fn) => c.xen([[-600, -600], [600, -600], [600, c.san + 1], [-600, c.san + 1]], fn);
const gon = (c, mau, n = 3, nhanh = 1.6) => { for (let i = 0; i < n; i++) { const q = (c.p * nhanh + i / n) % 1; c.vong(mau, 0, c.san - 1, c.W * (0.2 + q * 0.8), 2 + q * 5, 1.2, (1 - q) * (1 - c.k(0.85, 1))); } };

// ---------- 15 cảnh ra mắt (2,4 giây) ----------
const RA = {
  mocTinh: (c) => { // mọc lên từ đất
    const k = em(c.k(0.1, 0.8));
    for (let i = -3; i <= 3; i++) if (i) { const q = c.k(0.03 * Math.abs(i), 0.35); c.net('#5a3c24', 3 - Math.abs(i) * 0.5, [[0, c.san], [i * 9 * q, c.san - 3 * q], [i * 15 * q, c.san]]); }
    tren(c, () => c.ve({ y: c.H * (1 - k), x: Math.sin(c.p * 80) * (1 - k) * 2 }));
    c.ban(26, ['#4a8a3c', '#c8b040'], 0.55, 0, c.T + c.H * 0.2, { v: 60, nang: 70, den: 1 });
    c.bui(0.15, 0, c.W * 1.4);
  },
  chanTinh: (c) => { // nhảy từ trên trời xuống, đất nứt
    const k = c.k(0.15, 0.4), bep = Math.sin(c.k(0.4, 0.62) * PI);
    c.tron('#000000', 0, c.san - 1, c.W * 0.5 * (0.2 + k), 0.5 * (1 - c.k(0.45, 0.6)), 3);
    c.ep(1 + bep * 0.25, 1 - bep * 0.25, { y: -220 * (1 - k * k) });
    const s = c.k(0.4, 0.75);
    if (s > 0 && s < 1) c.vong('#ffc890', 0, c.san - 2, 20 + 110 * s, 4 + 12 * s, 3 * (1 - s), 1 - s);
    for (let i = -3; i <= 3; i++) if (i && c.p > 0.4) c.net('#0b0816', 1.5, [[i * 6, c.san], [i * 14, c.san + 2], [i * 20 + (i % 2) * 5, c.san]], c.mo(0.8));
    c.bui(0.4, 0, c.W * 1.6);
  },
  hoTinh: (c) => { // hai mắt sáng trong tối rồi vồ ra
    const toi = 1 - c.k(0.45, 0.6), mat = c.k(0.05, 0.2) * (c.p > 0.28 && c.p < 0.32 ? 0 : 1) * toi;
    c.tron('#05030c', 0, c.cy, c.W * 0.9, 0.75 * toi, c.H * 0.9);
    for (const dx of [0.62, 0.8]) c.tron('#ffd040', c.L + c.W * dx, c.T + c.H * 0.3, 2.2, mat);
    const k = c.k(0.45, 0.75);
    if (k > 0) c.ep(1 + Math.sin(k * PI) * 0.2, 1 - Math.sin(k * PI) * 0.12, { x: -90 * (1 - em(k)), y: -34 * Math.sin(k * PI), a: kep(k * 3) });
    c.bui(0.75);
    for (let i = 0; i < 3; i++) { const q = c.k(0.76 + i * 0.05, 1); if (q > 0 && q < 1) c.vong('#ffe0a0', c.L + c.W, c.cy - 6, 6 + q * 40, 5 + q * 26, 2 * (1 - q), 1 - q); }
  },
  daiBang: (c) => { // bóng lượn dưới đất rồi sà xuống
    const bong = c.k(0, 0.35), k = c.k(0.3, 0.75);
    c.tron('#000000', Math.sin(c.p * 14) * 60 * (1 - bong), c.san - 1, c.W * 0.45 * (0.3 + bong), 0.45 * (1 - k), 3);
    if (k > 0) c.ve({ x: 130 * (1 - em(k)), y: -150 * (1 - em(k)), r: 0.5 * (1 - k) });
    for (let i = 0; i < 22; i++) { const q = c.k(0.55 + nhau(i) * 0.2, 1); if (q > 0 && q < 1) c.tron(i % 2 ? '#8a5c28' : '#e8c878', (nhau(i + 4) - 0.5) * c.W * 2 + Math.sin(q * 7 + i) * 8, c.T + q * (c.san - c.T), 3, 1 - q, 1.2); }
    c.bui(0.75);
  },
  hoTinhChin: (c) => { // chín đốm lửa hồng quây lại thành cáo
    const k = c.k(0.05, 0.6);
    for (let i = 0; i < 9; i++) { const g0 = i * PI * 2 / 9 + c.p * 7, r = 70 * (1 - em(k)) + 6, x = c.cx + Math.cos(g0) * r, y = c.cy + Math.sin(g0) * r * 0.55; c.tron('#ff6a9a', x, y, 4.5, c.k(i * 0.025, i * 0.025 + 0.08) * (1 - c.k(0.62, 0.7))); c.tron('#ffe0ee', x, y, 2, 1 - c.k(0.6, 0.66)); }
    const lo = c.k(0.6, 0.85);
    if (c.p > 0.6) c.ve({ a: lo, mau: '#ffd0e4', pha: 1 - c.k(0.7, 0.95), sx: 0.7 + 0.3 * em(lo), sy: 1.25 - 0.25 * em(lo) });
    c.ban(30, ['#ff8ab8', '#ffffff'], 0.6, c.cx, c.cy, { v: 70, nang: 0, den: 1 });
  },
  maDa: (c) => { // trồi lên từ vũng nước, rũ tóc
    const k = em(c.k(0.25, 0.8));
    c.tron('#123a40', 0, c.san - 1, c.W * 0.85 * c.k(0, 0.2), 0.85 * c.mo(0.85), 3.5);
    gon(c, '#7fe8e0');
    tren(c, () => c.ve({ y: c.H * (1 - k), x: Math.sin(c.p * 24) * 3 * (1 - k), mau: '#0c3438', pha: 1 - c.k(0.6, 0.9) }));
    for (let i = 0; i < 16; i++) { const q = c.k(0.4 + nhau(i) * 0.35, 0.65 + nhau(i) * 0.35); if (q > 0 && q < 1) c.tron('#8fd8e0', (nhau(i + 2) - 0.5) * c.W, c.cy + q * (c.san - c.cy), 1.3, 1, 2.4); }
  },
  nguTinh: (c) => { // vọt khỏi mặt nước theo vòng cung rồi đập xuống
    const k = c.k(0.2, 0.72);
    gon(c, '#80c8ff');
    if (k > 0) tren(c, () => c.ve({ x: -80 * (1 - k), y: c.H * (1 - kep(k * 3)) - Math.sin(k * PI) * 70, r: (k - 0.5) * 1.4 * (1 - c.k(0.72, 0.75)) }));
    for (const [tu, x] of [[0.2, -60], [0.7, 0]]) c.ban(26, ['#a8e0ff', '#3a8ad0'], tu, x, c.san - 2, { v: 65, nang: 80, rong: 2.2 });
    const s = c.k(0.72, 1); if (s > 0 && s < 1) c.vong('#d0f0ff', 0, c.san - 2, 30 + 90 * s, 5 + 8 * s, 3 * (1 - s), 1 - s);
  },
  thuyTinh: (c) => { // cột nước dâng cao rồi đổ xuống, lộ thần
    const len = em(c.k(0.05, 0.45)), ha = c.k(0.55, 0.85);
    gon(c, '#80c8ff', 2);
    if (c.p > 0.45) c.ve({ a: c.k(0.45, 0.6), mau: '#80d8ff', pha: 1 - c.k(0.6, 0.9) });
    for (let i = -3; i <= 3; i++) { const h = (c.H + 30) * len * (1 - ha) * (1 - Math.abs(i) * 0.12), x = i * c.W * 0.16 + Math.sin(c.p * 30 + i) * 2; c.o('#2a6ac0', x - 4, c.san - h, 8, h, 0.6); c.o('#c8f0ff', x - 1.5, c.san - h, 2, h, 0.7); c.tron('#e8faff', x, c.san - h, 4.5, h > 2 ? 0.8 : 0); }
    c.ban(24, ['#c8f0ff', '#3a8ad0'], 0.6, 0, c.T + 6, { v: 55, nang: 90 });
  },
  tuongAn: (c) => { // cắm cờ, tướng xông vào giữa bụi
    for (const [x, tu] of [[-c.W * 0.8, 0.05], [c.W * 0.8, 0.18]]) { const k = c.k(tu, tu + 0.08), y = c.san - 70 - 120 * (1 - k * k); if (k > 0) { c.o('#3a2414', x, y, 2, 70, c.mo(0.85)); c.da('#c02830', [[x + 2, y + 2], [x + 24 + Math.sin(c.p * 30 + x) * 3, y + 10], [x + 2, y + 20]], c.mo(0.85)); } c.bui(tu + 0.08, x, 14); }
    const k = c.k(0.35, 0.8), buoc = Math.abs(Math.sin(k * PI * 4));
    if (k > 0) c.ve({ x: -150 * (1 - k), y: -6 * buoc * (1 - c.k(0.8, 0.82)), a: kep(k * 4) });
    for (let i = 0; i < 4; i++) c.bui(0.4 + i * 0.11, -150 * (1 - kep((0.4 + i * 0.11 - 0.35) / 0.45)), 20);
    const s = c.k(0.8, 1); if (s > 0 && s < 1) c.vong('#ff9060', 0, c.san - 2, 20 + 80 * s, 4 + 8 * s, 3 * (1 - s), 1 - s);
  },
  bachKe: (c) => { // mặt trời mọc sau lưng, gà hiện từ bóng đen rồi gáy
    const k = em(c.k(0, 0.55)), y = c.san + 24 - (c.san + 24 - c.cy) * k;
    tren(c, () => { for (let i = 0; i < 12; i++) { const g0 = i * PI / 6 + c.p; c.da('#ffd060', [[0, y], [Math.cos(g0 - 0.09) * 130, y + Math.sin(g0 - 0.09) * 130], [Math.cos(g0 + 0.09) * 130, y + Math.sin(g0 + 0.09) * 130]], 0.22 * k * c.mo(0.8)); } c.tron('#ffd860', 0, y, 26, 0.85 * c.mo(0.8)); });
    c.ve({ a: c.k(0.15, 0.35), mau: '#1a0c10', pha: 1 - c.k(0.55, 0.72) });
    for (let i = 0; i < 4; i++) { const q = c.k(0.68 + i * 0.06, 0.9 + i * 0.03); if (q > 0 && q < 1) c.vong('#ffffff', c.L + c.W * 0.9, c.T + c.H * 0.12, 4 + q * 50, 3 + q * 34, 2 * (1 - q), 1 - q); }
  },
  cuThach: (c) => { // đá bay về ghép thành người khổng lồ
    c.luoi(6, 6, (i, j, n) => { const q = em(c.k(0.05 + (5 - j) * 0.08 + nhau(n) * 0.08, 0.35 + (5 - j) * 0.08 + nhau(n) * 0.08)), g0 = nhau(n + 8) * PI * 2, r = 110 * (1 - q); return q > 0 ? { x: Math.cos(g0) * r, y: -Math.abs(Math.sin(g0)) * r, r: (1 - q) * (nhau(n + 5) - 0.5) * 7, mau: '#2a2830', pha: 1 - c.k(0.75, 0.9) } : null; });
    const mat = c.k(0.8, 0.9); c.tron('#60ffd0', c.cx, c.T + c.H * 0.4, 5 + 18 * Math.sin(mat * PI), mat * (1 - c.k(0.9, 1)));
    for (let i = 0; i < 3; i++) c.bui(0.3 + i * 0.18, 0, c.W);
  },
  quyNhapTrang: (c) => { // nắp quan bật tung, xác bật dậy thẳng đơ
    const nap = c.k(0.15, 0.4), day = c.k(0.45, 0.6), qt = 1 - c.k(0.75, 0.9);
    c.o('#2a140c', -c.W * 0.8, c.san - 10, c.W * 1.6, 10, qt); c.o('#6a3420', -c.W * 0.75, c.san - 9, c.W * 1.5, 3, qt);
    c.net('#8a4830', 5, [[-c.W * 0.75 + 120 * nap, c.san - 13 - 90 * Math.sin(nap * PI * 0.8)], [c.W * 0.75 + 120 * nap, c.san - 13 - 130 * Math.sin(nap * PI * 0.8)]], 1 - c.k(0.35, 0.45));
    const rung = c.p < 0.15 ? Math.sin(c.p * 200) * 1.5 : 0;
    c.net('#0b0816', 1, [[-c.W * 0.8 + rung, c.san - 10], [c.W * 0.8 + rung, c.san - 10]], qt);
    if (day > 0) c.nga(-PI / 2 * (1 - em(day)), { y: -8 * (1 - day), x: c.p > 0.62 && c.p < 0.8 ? Math.sin(c.p * 150) * 1.2 : 0 });
    for (let i = 0; i < 6; i++) { const q = c.k(0.55 + i * 0.05, 1); if (q > 0 && q < 1) c.tron('#60ff90', (i - 2.5) * c.W * 0.28 + Math.sin(q * 8 + i) * 3, c.san - 6 - q * 34, 2.5 * (1 - q) + 0.6, 1 - q); }
  },
  thanTrung: (c) => { // trang sổ xoáy tụ thành hình
    const k = c.k(0.1, 0.75);
    c.luoi(5, 6, (i, j, n, u, v) => { const q = em(kep(k * 1.35 - nhau(n) * 0.35)), g0 = nhau(n) * 6.28 + c.p * 9 * (1 - q), r = 75 * (1 - q); return { x: Math.cos(g0) * r, y: Math.sin(g0) * r * 0.5, r: (1 - q) * 6, sx: q < 1 ? 0.3 + 0.7 * Math.abs(Math.cos(g0 * 2)) : 1, mau: '#efe6cc', pha: 1 - c.k(0.65, 0.85), a: kep(c.p * 6) }; });
    for (let i = 0; i < 3; i++) { const q = c.k(0.75 + i * 0.05, 1); if (q > 0 && q < 1) c.net('#c02830', 2, [[-30 + i * 24, c.T - 8], [-10 + i * 24, c.T + 8 + q * 4]], 1 - q); }
  },
  khongDau: (c) => { // chuông đổ, cột lửa phụt lên, quỷ bước ra
    for (let i = 0; i < 3; i++) { const q = c.k(i * 0.12, i * 0.12 + 0.3); if (q > 0 && q < 1) c.vong('#e8c060', 0, c.T - 20, 8 + q * 70, 6 + q * 46, 2.5 * (1 - q), 1 - q); }
    const lua = c.k(0.3, 0.55) * (1 - c.k(0.65, 0.9));
    if (c.p > 0.55) c.ve({ mau: '#ff7a2a', pha: 1 - c.k(0.6, 0.95), a: c.k(0.55, 0.65) });
    for (let i = -4; i <= 4; i++) { const h = (c.H + 26) * lua * (1 - Math.abs(i) * 0.1) * (0.85 + 0.15 * Math.sin(c.p * 60 + i)); c.da(i % 2 ? '#ff5a1a' : '#ffb030', [[i * c.W * 0.14 - 6, c.san], [i * c.W * 0.14, c.san - h], [i * c.W * 0.14 + 6, c.san]], 0.8); }
    c.ban(22, ['#ffd040', '#ff6a2a'], 0.4, 0, c.cy, { v: 50, nang: -40, den: 1 });
  },
  hacMuc: (c) => { // mực tụ thành vũng, dựng lên thành bóng rồi hiện hình
    const vung = c.k(0, 0.3), k = c.k(0.3, 0.7);
    for (let i = 0; i < 20; i++) { const q = c.k(nhau(i) * 0.2, nhau(i) * 0.2 + 0.2); if (q > 0 && q < 1) c.tron('#05030c', (nhau(i + 3) - 0.5) * c.W * 2 * (1 - q), -130 + (c.san + 130) * q * q, 2.5, 1, 6); }
    c.tron('#05030c', 0, c.san - 1, c.W * 0.85 * vung, c.mo(0.85), 4);
    if (k > 0) tren(c, () => c.luoi(10, 1, (i) => ({ y: c.H * (1 - em(kep(k * 1.4 - nhau(i) * 0.4))), mau: '#05030c', pha: 1 - c.k(0.75, 0.95) })));
    const s = c.k(0.75, 1); if (s > 0 && s < 1) { c.vong('#c8b8ff', 0, c.cy, 20 + 110 * s, 14 + 70 * s, 3 * (1 - s), 1 - s); c.tron('#ffffff', 0, c.T + c.H * 0.22, 2.5, 1 - s); }
  },
};

// ---------- 15 cảnh đổi giai đoạn (1,4 giây); hình đã là dáng giai đoạn 2 ----------
const hao = (c, mau) => { const q = Math.sin(c.p * PI); c.tron(mau, c.cx, c.cy, c.W * 0.75 * q, 0.32 * q, c.H * 0.65 * q); };
const phong = (c, k = 0.22, o = {}) => { const q = Math.sin(c.p * PI); c.ep(1 + k * q, 1 + k * q, o); };
const vanh = (c, mau, n = 3, x = c.cx, y = c.cy) => { for (let i = 0; i < n; i++) { const q = c.k(0.2 + i * 0.18, 0.55 + i * 0.18); if (q > 0 && q < 1) c.vong(mau, x, y, 8 + q * 90, 6 + q * 60, 3 * (1 - q), 1 - q); } };

const DOI_GD = {
  mocTinh: (c) => { // vỏ nứt rỉ độc, lá trút ào ào
    hao(c, '#60ff80'); phong(c, 0.14, { x: Math.sin(c.p * 90) * 2 * (1 - c.p), mau: '#1c5a2c', pha: Math.sin(c.p * PI) * 0.6 });
    for (let i = 0; i < 7; i++) { const q = c.k(0.05 * i, 0.3 + 0.05 * i), x = c.cx + (nhau(i) - 0.5) * c.W * 0.5; c.net('#aaff60', 1.6, [[x, c.day], [x + 6, c.day - c.H * 0.3 * q], [x - 4, c.day - c.H * 0.62 * q]], c.mo(0.7)); }
    c.ban(34, ['#c8b040', '#6a8a2c'], 0.25, 0, c.T + c.H * 0.2, { v: 90, nang: 90, den: 1 });
  },
  chanTinh: (c) => { // lột da đỏ, lòi da xanh
    const k = c.k(0.15, 0.8);
    phong(c, 0.25);
    c.luoi(4, 5, (i, j, n, u) => ({ x: (u - 0.5) * 70 * em(k), y: 40 * k * k - 10 * k, r: (nhau(n) - 0.5) * 4 * k, mau: '#b06848', pha: 1, a: 1 - k }));
    vanh(c, '#80e060', 2);
  },
  hoTinh: (c) => { // chùng mình rồi chồm lên gầm, vằn bốc lửa
    const chung = Math.sin(c.k(0, 0.35) * PI), chom = Math.sin(c.k(0.35, 0.7) * PI);
    hao(c, '#ff6a2a');
    c.ep(1 + chung * 0.2 - chom * 0.1, 1 - chung * 0.28 + chom * 0.2, { y: -26 * chom, r: -0.25 * chom });
    for (let i = 0; i < 12; i++) { const q = (c.p * 3 + nhau(i)) % 1; c.tron(i % 2 ? '#ff8a2a' : '#ffd040', c.L + nhau(i + 2) * c.W, c.cy - q * 30, 2.5 * (1 - q) + 0.5, Math.sin(c.p * PI), 4 * (1 - q) + 0.5); }
    vanh(c, '#ffe0a0', 3, c.L + c.W, c.cy);
  },
  daiBang: (c) => { // lốc lông vũ cuốn kín thân
    const q = Math.sin(c.p * PI);
    const loc = (truoc) => { for (let i = 0; i < 40; i++) { const g0 = i * 0.7 + c.p * 22; if ((Math.sin(g0) > 0) !== truoc) continue; const h = i / 40, r = c.W * (0.25 + h * 0.5); c.tron(i % 3 ? '#8a5c28' : '#e8c878', c.cx + Math.cos(g0) * r, c.day - h * (c.H + 24) + Math.sin(g0) * 5, 4, q, 1.4); } };
    loc(false); c.ve({ y: -22 * q, sx: 1 + 0.2 * q }); loc(true);
    vanh(c, '#f8e8b0', 2);
  },
  hoTinhChin: (c) => { // chín đuôi lửa xoè dần sau lưng
    for (let i = 0; i < 9; i++) { const k = c.k(i * 0.06, i * 0.06 + 0.2), g0 = PI + (i - 4) * 0.34 - 0.35, l = (c.W * 0.95) * em(k), la = Math.sin(c.p * 14 + i) * 5, pts = (w) => [[c.cx, c.cy + w], [c.cx + Math.cos(g0) * l * 0.6, c.cy + Math.sin(g0) * l * 0.6 + la - w], [c.cx + Math.cos(g0) * l, c.cy + Math.sin(g0) * l + la]]; c.net('#ff5a8a', 7, pts(0), c.mo(0.8)); c.net('#ffd8ea', 2.5, pts(0), c.mo(0.8)); c.tron('#ffffff', c.cx + Math.cos(g0) * l, c.cy + Math.sin(g0) * l + la, 3, k * c.mo(0.8)); }
    phong(c, 0.16);
  },
  maDa: (c) => { // tan thành nước rồi dâng lên to hơn
    const tan = c.k(0, 0.35), lai = c.k(0.45, 0.8), h = c.p < 0.45 ? 1 - tan : em(lai) * (1 + 0.25 * Math.sin(lai * PI));
    c.tron('#123a40', 0, c.san - 1, c.W * (0.5 + 0.5 * Math.sin(c.p * PI)), 0.9 * c.mo(0.85), 4);
    gon(c, '#7fe8e0', 4, 2.2);
    if (h > 0.02) c.ep(1 + (1 - kep(h)) * 0.6, h, { mau: '#2a9aa0', pha: Math.sin(c.p * PI) });
    c.ban(24, ['#8fd8e0', '#2a7a80'], 0.45, 0, c.san - 3, { v: 70, nang: 80, rong: 2.4 });
  },
  nguTinh: (c) => { // quẫy mình dữ dội, sét đánh quanh
    const q = Math.sin(c.p * PI);
    hao(c, '#60a0ff');
    for (let i = 0; i < 10; i++) c.cat(i / 10, 0, (i + 1.1) / 10, 1, { y: Math.sin(c.p * 34 - i * 0.8) * 9 * q });
    for (let i = 0; i < 4; i++) { const t = c.k(0.12 + i * 0.18, 0.24 + i * 0.18); if (t > 0 && t < 1) { const x = (nhau(i) - 0.5) * c.W * 1.6; c.net('#ffe95a', 3, [[x + 10, c.T - 60], [x - 6, c.T - 24], [x + 6, c.cy - 8], [x, c.san]], 1 - t); c.net('#ffffff', 1, [[x + 10, c.T - 60], [x - 6, c.T - 24], [x + 6, c.cy - 8], [x, c.san]], 1 - t); } }
    c.ban(20, '#a8e0ff', 0.2, 0, c.san - 3, { v: 60, nang: 70, rong: 2.4 });
  },
  thuyTinh: (c) => { // sóng lớn quét ngang, thần hiện ra dữ hơn
    const k = c.k(0.1, 0.8), x = -c.W * 1.8 + c.W * 3.6 * k;
    hao(c, '#3a8ad0'); phong(c, 0.18);
    if (k > 0 && k < 1) { c.da('#2a6ac0', [[x - 55, c.san], [x - 20, c.T - 4], [x + 6, c.T + 4], [x - 2, c.T + 20], [x + 16, c.san]], 0.7); c.net('#e8faff', 3, [[x - 24, c.T - 2], [x + 2, c.T - 6], [x + 14, c.T + 8], [x + 4, c.T + 16]]); }
    c.ban(22, '#e8faff', 0.5, c.cx, c.T, { v: 55, nang: 90 });
    vanh(c, '#80c8ff', 2);
  },
  tuongAn: (c) => { // giáp vỡ văng, sát khí đỏ bốc lên
    hao(c, '#ff2a2a');
    phong(c, 0.2, { mau: '#c02830', pha: Math.sin(c.p * PI) * 0.45, x: Math.sin(c.p * 100) * 2 * (1 - c.p) });
    for (let i = 0; i < 9; i++) { const k = c.k(0.2, 0.9), g0 = -PI * (i + 0.5) / 9, x = c.cx + Math.cos(g0) * 90 * k, y = c.cy + Math.sin(g0) * 60 * k + 70 * k * k; if (k > 0 && k < 1) c.da('#8a8a98', [[x + Math.cos(k * 14 + i) * 6, y + Math.sin(k * 14 + i) * 6], [x - Math.sin(k * 14 + i) * 4, y + Math.cos(k * 14 + i) * 4], [x - Math.cos(k * 14 + i) * 5, y - Math.sin(k * 14 + i) * 5]], 1 - k); }
    for (let i = 0; i < 8; i++) { const q = (c.p * 2 + nhau(i)) % 1; c.net('#ff4030', 2, [[c.L + nhau(i + 5) * c.W, c.day - q * c.H], [c.L + nhau(i + 5) * c.W, c.day - q * c.H - 12]], (1 - q) * Math.sin(c.p * PI)); }
  },
  bachKe: (c) => { // mặt trời máu sau lưng, lông trắng bung ra
    const q = Math.sin(c.p * PI);
    c.tron('#c01828', c.cx, c.cy - 8, c.H * 0.85 * q, 0.75 * q); c.vong('#ff8060', c.cx, c.cy - 8, c.H * 1.05 * q, c.H * 1.05 * q, 2, q);
    phong(c, 0.24, { r: -0.2 * Math.sin(c.k(0.3, 0.8) * PI) });
    c.ban(40, ['#ffffff', '#e8e8f0'], 0.3, c.cx, c.cy, { v: 90, nang: 60, s: 3, den: 1 });
    vanh(c, '#ff6040', 3, c.L + c.W * 0.9, c.T + c.H * 0.12);
  },
  cuThach: (c) => { // đá bung ra để lộ lõi rồi hút về
    const q = Math.sin(c.k(0.1, 0.85) * PI);
    c.tron('#ffd040', c.cx, c.cy, c.W * 0.3 * q + 2, q); c.tron('#ffffff', c.cx, c.cy, 7 * q, q);
    c.luoi(5, 5, (i, j, n, u, v) => ({ x: (u - 0.5) * 80 * q + Math.sin(c.p * 40 + n) * 2 * q, y: (v - 0.6) * 70 * q, r: (nhau(n) - 0.5) * 2 * q }));
    vanh(c, '#ffd040', 2);
  },
  quyNhapTrang: (c) => { // bùa cháy rụi, xác bay lên giật bần bật
    const q = Math.sin(c.p * PI), giat = Math.sin(c.p * 130) * 2 * q;
    hao(c, '#40ff70');
    c.ve({ x: giat, y: -30 * q, r: giat * 0.04, mau: '#103018', pha: q * 0.4 });
    const chay = c.k(0.05, 0.6); c.o('#e8c840', c.cx - 3 + 14 * chay, c.T + 6 - 20 * chay, 7, 14 * (1 - chay), 1 - chay); c.tron('#ff7a20', c.cx + 14 * chay, c.T + 6 - 20 * chay, 4, (1 - chay) * kep(c.p * 8));
    for (let i = 0; i < 8; i++) { const g0 = i * PI / 4 + c.p * 10; c.tron('#60ff90', c.cx + Math.cos(g0) * c.W * 0.75, c.cy - 30 * q + Math.sin(g0) * c.H * 0.32, 3, q, 4.5); }
  },
  thanTrung: (c) => { // phân ra ba bóng rồi nhập một, sổ lật
    const q = Math.sin(c.p * PI);
    for (const h of [-1, 1]) c.ve({ x: h * 55 * q, a: 0.55 * q, mau: '#c02830', pha: 0.8, sx: h < 0 ? -1 : 1 });
    phong(c, 0.18);
    for (let i = 0; i < 18; i++) { const g0 = i * 0.9 + c.p * 12, r = c.W * (0.5 + (i % 3) * 0.2), w = 5 * Math.abs(Math.cos(g0 * 2)) + 1; c.o('#efe6cc', c.cx + Math.cos(g0) * r - w / 2, c.cy + Math.sin(g0) * r * 0.45 - (i % 5) * 4, w, 7, q); }
  },
  khongDau: (c) => { // cổ phụt lửa, đầu lìa khỏi thân
    const q = Math.sin(c.p * PI), giat = c.p < 0.6 ? Math.sin(c.p * 110) * 3 * (1 - c.p) : 0;
    hao(c, '#ff5a1a');
    c.ve({ x: giat, sy: 1 - 0.12 * Math.sin(c.k(0, 0.3) * PI) });
    for (let i = 0; i < 22; i++) { const t = (c.p * 3.5 + nhau(i)) % 1; c.tron(i % 2 ? '#ff5a1a' : '#ffd040', c.cx + (nhau(i + 3) - 0.5) * 16 * t, c.T + 10 - t * 55 * q, 4 * (1 - t) + 0.5, q); }
    const k = c.k(0.3, 0.85); if (k > 0 && k < 1) { const x = c.cx + 46 * k, y = c.T + 6 - 50 * Math.sin(k * PI), a = 1 - c.k(0.75, 0.85); for (const h of [-1, 1]) c.da('#f0e0c0', [[x + h * 4, y - 6], [x + h * 11, y - 15], [x + h * 8, y - 3]], a); c.tron('#c86040', x, y, 9, a); for (const h of [-3, 4]) c.tron('#ffe040', x + h, y - 2, 1.8, a); c.o('#3a1410', x - 4, y + 3, 9, 2, a); }
    vanh(c, '#ff8a40', 2);
  },
  hacMuc: (c) => { // ba cái bóng của những hồn khác nhập vào, mực bùng
    const k = em(c.k(0.05, 0.6)), q = Math.sin(c.p * PI);
    hao(c, '#8a60ff');
    [['#8a84f0', -1, 0], ['#e8843c', 1, 0], ['#3fbf8f', 0, -1]].forEach(([mau, x, y]) => { if (k < 1) c.ve({ x: x * 90 * (1 - k), y: y * 80 * (1 - k), a: 0.8 * kep(c.p * 8), mau, pha: 1 }); });
    phong(c, 0.22, { mau: '#05030c', pha: c.k(0.55, 0.65) * (1 - c.k(0.75, 1)) });
    c.ban(46, ['#05030c', '#4a38c0', '#c8b8ff'], 0.6, c.cx, c.cy, { v: 110, nang: 30, s: 4, den: 1 });
    for (let i = 0; i < 10; i++) { const g0 = i * PI / 5, r = c.W * (0.4 + q * 0.6); c.net('#05030c', 4 * q, [[c.cx, c.cy], [c.cx + Math.cos(g0) * r, c.cy + Math.sin(g0) * r * 0.8]], q * 0.55); }
  },
};

IK.CANH_TRUM = { ra: RA, gd: DOI_GD };
IK.DAI_RA = 2.4;
IK.RA_TRUM = RA; IK.GD_TRUM = DOI_GD;
IK.DAI_GD = 1.4;
// loại: 'ra' hoặc 'gd'; p: 0 → 1. Trả về false nếu không có cảnh.
IK.veCanhTrum = (g, m, B, loai, p) => {
  const ma = Object.keys(IK.TRUM).find((k) => IK.TRUM[k] === m.def), fn = (loai === 'ra' ? RA : DOI_GD)[ma];
  if (!fn) return false;
  const khoa = loai === 'ra' ? 'anhRa' : 'anhGd';
  if (!m[khoa] || p < (m.pCu ?? 0) - 0.3) m[khoa] = IK.chupHinh(B);
  m.pCu = p;
  canh(g, m, m[khoa], p, fn);
  return true;
};
})();
