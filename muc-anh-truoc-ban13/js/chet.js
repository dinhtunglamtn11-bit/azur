// Cảnh chết riêng cho 50 quái và 15 trùm. Mọi chuyển động tính thẳng từ p (0 → 1) nên xem chậm ở trang xem hoạt ảnh được.
// Hệ tọa độ: gốc ở chân con vật, +x là phía nó đang quay mặt, y âm là lên trên.
(() => {
'use strict';
const IK = window.IK;
const S = IK.S;
const PI = Math.PI;
const kep = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const nhau = (i) => { const s = Math.sin(i * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };

// chụp hình con vật lúc vừa chết và đo khung chứa phần có nét
const chup = (B) => {
  const [cv, g] = IK.tam(B.w, B.h);
  g.drawImage(B.cv, 0, 0);
  const d = g.getImageData(0, 0, B.w, B.h).data;
  let x0 = B.w, y0 = B.h, x1 = 0, y1 = 0;
  for (let y = 0; y < B.h; y++) for (let x = 0; x < B.w; x++) if (d[(y * B.w + x) * 4 + 3] > 20) { if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; }
  if (x1 < x0) { x0 = 0; y0 = 0; x1 = B.w - 1; y1 = B.h - 1; }
  return { cv, x0, y0, w: x1 - x0 + 1, h: y1 - y0 + 1, ox: B.ox, oy: B.oy, mau: {} };
};
const toMau = (a, mau) => a.mau[mau] ||= (() => { const [cv, g] = IK.tam(a.cv.width, a.cv.height); g.drawImage(a.cv, 0, 0); g.globalCompositeOperation = 'source-in'; g.fillStyle = mau; g.fillRect(0, 0, cv.width, cv.height); return cv; })();

const taoCanh = (g, a, p, san) => {
  const L = (a.x0 - a.ox) / S, T = (a.y0 - a.oy) / S, W = a.w / S, H = a.h / S;
  const goc = g.globalAlpha;
  const c = { g, p, L, T, W, H, san, cx: L + W / 2, cy: T + H / 2, day: T + H, r: nhau };
  c.k = (u, v) => kep((p - u) / (v - u)); // tiến trình của đoạn [u, v]
  c.mo = (u = 0.75) => 1 - c.k(u, 1);
  // vẽ một mảng chữ nhật của hình (u, v tính theo tỉ lệ 0..1), o: {x, y, r, sx, sy, a, px, py, mau, pha}
  const manh = (u0, v0, u1, v1, o) => {
    const sx = a.x0 + u0 * a.w, sy = a.y0 + v0 * a.h, sw = (u1 - u0) * a.w, sh = (v1 - v0) * a.h;
    if (sw <= 0 || sh <= 0) return;
    const al = goc * kep(o.a ?? 1);
    if (al <= 0.01) return;
    const dx = (sx - a.ox) / S, dy = (sy - a.oy) / S, dw = sw / S, dh = sh / S;
    const px = o.px ?? dx + dw / 2, py = o.py ?? dy + dh / 2;
    g.save();
    g.translate(px + (o.x || 0), py + (o.y || 0));
    if (o.r) g.rotate(o.r);
    g.scale(o.sx ?? 1, o.sy ?? 1);
    g.globalAlpha = al;
    g.drawImage(a.cv, sx, sy, sw, sh, dx - px, dy - py, dw, dh);
    if (o.mau && o.pha > 0) { g.globalAlpha = al * kep(o.pha); g.drawImage(toMau(a, o.mau), sx, sy, sw, sh, dx - px, dy - py, dw, dh); }
    g.restore();
  };
  c.cat = (u0, v0, u1, v1, o = {}) => manh(u0, v0, u1, v1, o);
  c.ve = (o = {}) => manh(0, 0, 1, 1, o);
  // xoay quanh chân
  c.nga = (r, o = {}) => manh(0, 0, 1, 1, { px: 0, py: 0, r, ...o });
  // bẹp/kéo quanh chân
  c.ep = (sx, sy, o = {}) => manh(0, 0, 1, 1, { px: 0, py: 0, sx, sy, ...o });
  c.luoi = (cot, hang, fn) => { for (let j = 0; j < hang; j++) for (let i = 0; i < cot; i++) { const o = fn(i, j, j * cot + i, (i + 0.5) / cot, (j + 0.5) / hang); if (o) manh(i / cot, j / hang, (i + 1) / cot, (j + 1) / hang, o); } };
  c.xen = (pts, fn) => { g.save(); g.beginPath(); pts.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.closePath(); g.clip(); fn(); g.restore(); };
  const al = (x) => { g.globalAlpha = goc * kep(x); };
  c.o = (mau, x, y, w, h, x_ = 1) => { if (x_ <= 0) return; al(x_); g.fillStyle = mau; g.fillRect(x, y, w, h); al(1); };
  c.tron = (mau, x, y, r, x_ = 1, ry = r) => { if (x_ <= 0 || r <= 0 || ry <= 0) return; al(x_); g.fillStyle = mau; g.beginPath(); g.ellipse(x, y, r, ry, 0, 0, 7); g.fill(); al(1); };
  c.net = (mau, w, pts, x_ = 1) => { if (x_ <= 0) return; al(x_); g.strokeStyle = mau; g.lineWidth = w; g.lineCap = 'round'; g.beginPath(); pts.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.stroke(); al(1); };
  c.da = (mau, pts, x_ = 1) => { if (x_ <= 0) return; al(x_); g.fillStyle = mau; g.beginPath(); pts.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.fill(); al(1); };
  c.vong = (mau, x, y, rx, ry, w, x_ = 1) => { if (x_ <= 0 || rx <= 0) return; al(x_); g.strokeStyle = mau; g.lineWidth = w; g.beginPath(); g.ellipse(x, y, rx, ry, 0, 0, 7); g.stroke(); al(1); };
  // hạt bắn ra từ một điểm, bắt đầu khi p = tu
  c.ban = (n, mau, tu, x, y, o = {}) => {
    const k = c.k(tu, o.den ?? Math.min(1, tu + 0.45));
    if (k <= 0 || k >= 1) return;
    const v = o.v ?? 26, nang = o.nang ?? 30, goc0 = o.goc ?? -PI / 2, rong = o.rong ?? 6.3, s = o.s ?? 2;
    for (let i = 0; i < n; i++) {
      const g0 = goc0 + (nhau(i + tu * 97) - 0.5) * rong, l = v * (0.4 + nhau(i * 3 + 7)) * k;
      const hx = x + Math.cos(g0) * l, hy = Math.min(c.san, y + Math.sin(g0) * l + nang * k * k);
      c.o(Array.isArray(mau) ? mau[i % mau.length] : mau, hx - s / 2, hy - s / 2, s, s, 1 - k);
    }
  };
  c.bui = (tu, x = 0, rong = c.W) => { const k = c.k(tu, tu + 0.25); if (k <= 0 || k >= 1) return; for (let i = 0; i < 8; i++) { const h = i % 2 ? 1 : -1; c.tron('#b8b0c8', x + h * (rong * 0.2 + rong * 0.5 * k * nhau(i)), c.san - 2 - 5 * k * nhau(i + 9), 2 + 3 * nhau(i + 3) * (1 - k * 0.5), 0.55 * (1 - k)); } };
  // lên trời rồi rơi xuống đất: trả về độ lệch y cho một điểm đang ở cao độ y0
  c.roi = (k, y0, vy = 0) => Math.min(c.san - y0, vy * k + (c.san - y0 - vy) * k * k);
  return c;
};

// ====================================================================
// 50 QUÁI
// ====================================================================
const Q = {};
Q[1] = (c) => { // Bọ Mực: bẹp dí thành vũng, hai càng giật
  const k = c.k(0, 0.3);
  c.tron('#141030', 0, c.san - 1, c.W * (0.3 + 0.6 * k), c.mo(), 1 + 2 * k);
  c.ep(1 + k * 0.9, 1 - k * 0.85, { y: c.san, a: c.mo(0.5), mau: '#141030', pha: k });
  for (const h of [-1, 1]) { const q = Math.sin(c.p * 45 + h) * 2 * (1 - c.k(0.3, 0.7)); c.net('#4a38c0', 1.2, [[h * 4, c.san - 2], [h * 7 + q, c.san - 7 - q], [h * 9, c.san - 4]], c.mo(0.55)); }
  c.ban(14, ['#2a2068', '#141030'], 0.12, 0, c.san - 3, { v: 30 });
};
Q[2] = (c) => { // Quạ Giấy: gấp làm đôi, chao như tờ giấy rơi
  const k = c.k(0.05, 0.85), lac = Math.sin(k * PI * 3) * 12 * (1 - k * 0.5);
  c.ve({ x: lac, y: (c.san - c.day) * k, r: Math.cos(k * PI * 3) * 0.5, sx: 0.25 + Math.abs(Math.cos(k * PI * 4)) * 0.75, mau: '#efe6cc', pha: c.k(0, 0.2), a: c.mo(0.85) });
  c.ban(8, '#efe6cc', 0, 0, c.cy, { v: 22, nang: 18 });
};
Q[3] = (c) => { // Mộc Nhân: rã thành từng khúc gỗ lăn chồng lên nhau
  for (let i = 3; i >= 0; i--) {
    const v0 = i / 4, y0 = c.T + c.H * (v0 + 0.125), k = c.k(0.06 * (3 - i), 0.45 + 0.08 * (3 - i)), h = i % 2 ? 1 : -1;
    c.cat(0, v0, 1, v0 + 0.25, { x: h * (4 + i * 3) * k, y: (c.san - y0 - c.H / 8 - (3 - i) * 2.5) * k * k, r: h * k * (0.2 + i * 0.12), a: c.mo(0.8) });
  }
  c.bui(0.45); c.ban(10, ['#8a5c38', '#c8a070'], 0.1, 0, c.cy, { v: 30 });
};
Q[4] = (c) => { // Chó Đá: hoá đá xám, nứt rồi vỡ vụn
  const nut = c.k(0, 0.25), k = c.k(0.28, 0.7);
  c.luoi(5, 3, (i, j, n, u) => ({ x: (u - 0.5) * 16 * k + (c.p < 0.28 ? Math.sin(c.p * 120) * 0.6 : 0), y: c.roi(k, c.T + c.H * (j + 0.5) / 3, -8 * c.r(n)) * (k > 0 ? 1 : 0), r: (c.r(n + 4) - 0.5) * 5 * k, mau: '#8a8690', pha: nut, a: c.mo(0.8) }));
  if (k === 0) for (let i = 0; i < 5; i++) c.net('#f4f0ff', 0.7, [[c.cx, c.cy], [c.cx + (c.r(i) - 0.5) * c.W * nut, c.cy + (c.r(i + 5) - 0.5) * c.H * nut]], nut);
  c.bui(0.55);
};
Q[5] = (c) => { // Bù Nhìn: gãy cọc, đổ sấp, rơm bay tung
  const k = c.k(0.15, 0.6);
  c.cat(0, 0.8, 1, 1, { a: c.mo(0.8) });
  c.cat(0, 0, 1, 0.8, { px: 0, py: c.T + c.H * 0.8, r: k * k * 1.55, y: c.H * 0.16 * k * k, a: c.mo(0.8) });
  for (let i = 0; i < 18; i++) { const q = c.k(0.1 + 0.015 * i, 0.9), x = (c.r(i) - 0.5) * c.W * 2 * q, y = c.cy - 14 * Math.sin(q * PI) + q * q * (c.san - c.cy); if (q > 0) c.net('#e8c860', 0.8, [[x, y], [x + Math.cos(i + q * 6) * 4, y + Math.sin(i + q * 6) * 4]], c.mo(0.7)); }
};
Q[6] = (c) => { // Ma Trơi: chập chờn, co lại thành đốm rồi còn làn khói
  const k = c.k(0, 0.55), nhay = Math.sin(c.p * 70) > -0.3 ? 1 : 0.25;
  c.ve({ sx: 1 - k, sy: 1 - k, a: nhay, mau: '#e8fff8', pha: k });
  c.tron('#a0ffd8', c.cx, c.cy, 3 * (1 - c.k(0.5, 0.65)), c.k(0.35, 0.5));
  for (let i = 0; i < 7; i++) { const q = c.k(0.5 + i * 0.04, 0.95); if (q > 0 && q < 1) c.tron('#8a92a8', c.cx + Math.sin(q * 6 + i) * 4, c.cy - q * 24, 1.5 + q * 2.5, 0.5 * (1 - q)); }
};
Q[7] = (c) => { // Sói Xám: ngửa cổ hú rồi đổ nghiêng, chân chổng
  const hu = Math.sin(c.k(0, 0.35) * PI), do_ = c.k(0.35, 0.65);
  c.ve({ px: c.L, py: c.day, r: -hu * 0.55, sy: do_ > 0.5 ? -Math.max(0.3, (do_ - 0.5) * 2) * 0.8 : 1 - do_ * 1.4, y: do_ > 0.5 ? -c.H * 0.3 * (do_ - 0.5) * 2 : 0, a: c.mo(0.8) });
  for (let i = 0; i < 3; i++) { const q = c.k(0.08 + i * 0.08, 0.4 + i * 0.08); if (q > 0 && q < 1) c.vong('#e8ecff', c.L + c.W, c.T - 4, 3 + q * 12, 2 + q * 8, 0.9, 1 - q); }
  c.bui(0.62);
};
Q[8] = (c) => { // Ma Trành: hồn được giải bay lên, xác đổ sụm
  const k = c.k(0.1, 0.9);
  c.ep(1 + c.k(0, 0.4) * 0.4, 1 - c.k(0, 0.4) * 0.8, { a: c.mo(0.55), mau: '#2a3430', pha: c.k(0, 0.4) });
  c.ve({ y: -38 * k, x: Math.sin(k * 8) * 3, a: 0.7 * (1 - k) * c.k(0.05, 0.2), mau: '#eafff6', pha: 1, sx: 1 - k * 0.4 });
  c.net('#8a8890', 1.2, [[-8, c.san - 2], [-2, c.san - 5 + c.k(0.2, 0.4) * 4], [3, c.san - 1]], c.mo(0.7));
  c.net('#8a8890', 1.2, [[6 + c.k(0.2, 0.5) * 6, c.san - 3], [12 + c.k(0.2, 0.5) * 6, c.san - 1]], c.mo(0.7));
};
Q[9] = (c) => { // Trăn Rừng: quằn quại như sóng rồi cuộn xuống đất
  const k = c.k(0, 0.85);
  for (let i = 0; i < 10; i++) c.cat(0, i / 10, 1, (i + 1.15) / 10, { x: Math.sin(i * 1.1 + c.p * 26) * 7 * Math.sin(k * PI), y: (c.san - c.T - c.H * (i + 0.5) / 10) * c.k(0.25 + (9 - i) * 0.02, 0.6 + (9 - i) * 0.02), a: c.mo(0.8) });
  c.vong('#4a8a3c', 0, c.san - 2, 10 * c.k(0.55, 0.75), 3 * c.k(0.55, 0.75), 2.5, c.mo(0.8));
};
Q[10] = (c) => { // Kền Kền: xoáy tít rơi xuống, cắm mỏ, lông bay
  const k = c.k(0, 0.6);
  c.ve({ x: Math.sin(k * 10) * 9 * (1 - k), y: (c.san - c.day + 3) * k * k, r: k < 1 ? k * k * 4 * PI + 2.4 * k : 2.4, a: c.mo(0.8) });
  for (let i = 0; i < 9; i++) { const q = c.k(i * 0.05, 1); if (q > 0) c.tron('#6a5058', (c.r(i) - 0.5) * 36 + Math.sin(q * 9 + i) * 4, c.cy + q * q * (c.san - c.cy) * c.r(i + 2), 2.6, c.mo(0.8), 1); }
  c.bui(0.6);
};
Q[11] = (c) => { // Khỉ Đá: cuộn tròn lăn lùi, nảy hai cái rồi nằm im
  const co = c.k(0, 0.2), k = c.k(0.15, 0.75), nay = Math.abs(Math.sin(k * PI * 2.5)) * 14 * (1 - k);
  c.ve({ x: -44 * k * (2 - k), y: -nay, r: -k * PI * 5, sx: 1 - co * 0.25, sy: 1 - co * 0.25, mau: '#77726c', pha: c.k(0.7, 0.85), a: c.mo(0.85) });
  c.bui(0.35, -20, 10); c.bui(0.6, -36, 10);
};
Q[12] = (c) => { // Ong Vò Vẽ: bay loạn vòng tròn, rơi, kim rụng
  const k = c.k(0, 0.7), R = 10 * (1 - k);
  const x = Math.sin(k * 22) * R, y = Math.cos(k * 22) * R - R + (c.san - c.day) * k * k;
  c.ve({ x, y, r: k * 12, a: c.mo(0.8) });
  for (let i = 1; i < 9; i++) { const q = kep(k - i * 0.03); c.o('#ffe060', Math.sin(q * 22) * 10 * (1 - q) - 1, c.cy + Math.cos(q * 22) * 10 * (1 - q) - 10 * (1 - q) + (c.san - c.day) * q * q, 1.4, 1.4, (1 - i / 9) * (1 - c.k(0.6, 0.75))); }
  const q = c.k(0.4, 0.75); c.net('#f4f0e0', 0.9, [[5, c.cy + q * (c.san - c.cy) - 1], [10, c.cy + q * (c.san - c.cy) + 1]], c.mo(0.8) * c.k(0.4, 0.45));
};
Q[13] = (c) => { // Cáo Con: "bụp" thành làn khói, còn lại chiếc lá
  const k = c.k(0, 0.18);
  c.ep(1 + k * 0.3, 1 - k * 0.3, { a: 1 - c.k(0.15, 0.25) });
  for (let i = 0; i < 9; i++) { const q = c.k(0.14, 0.55), g0 = i * 0.7; if (q > 0 && q < 1) c.tron('#f4e8d8', c.cx + Math.cos(g0) * 14 * q, c.cy + Math.sin(g0) * 9 * q, 6 * (1 - q) + 2, 0.85 * (1 - q)); }
  const q = c.k(0.3, 0.9), x = Math.sin(q * 9) * 9 * (1 - q), y = c.cy - 8 + q * (c.san - c.cy + 6);
  if (c.p > 0.25) { c.g.save(); c.g.translate(x, y); c.g.rotate(Math.sin(q * 9) * 0.9 * (1 - q)); c.tron('#d87830', 0, 0, 6, c.mo(0.85), 2.6); c.net('#7a4018', 0.7, [[-7, 0], [5, 0]], c.mo(0.85)); c.g.restore(); }
};
Q[14] = (c) => { // Yêu Nữ Áo Trắng: tan thành dải lụa bay đi từ đầu xuống chân
  for (let i = 0; i < 14; i++) { const q = c.k(i * 0.04, 0.4 + i * 0.04); c.cat(0, i / 14, 1, (i + 1) / 14, { x: -q * q * 40 + Math.sin(q * 7 + i) * 5 * q, y: -q * 12, sx: 1 + q * 1.6, sy: 1 - q * 0.6, a: 1 - q, mau: '#ffffff', pha: q }); }
  c.o('#d8354a', -6 - c.k(0.3, 1) * 16, c.san - 2, 12, 2, c.k(0.5, 0.6) * c.mo(0.85));
};
Q[15] = (c) => { // Nhện Đầm: lật ngửa, chân co quắp lại
  const lat = c.k(0.05, 0.35), co = c.k(0.45, 0.85);
  c.ve({ y: -Math.sin(lat * PI) * 16 + (c.san - c.day) * lat, r: PI * lat, sx: 1 - co * 0.45, a: c.mo(0.82), mau: '#201828', pha: co * 0.7 });
  if (lat >= 1) for (let i = -2; i <= 2; i++) { if (!i) continue; const q = Math.sin(c.p * 40 + i) * 3 * (1 - co); c.net('#3a2040', 1.1, [[i * 3, c.san - c.H * 0.7], [i * 6 * (1 - co * 0.6) + q, c.san - c.H - 7 * (1 - co)], [i * 2.5, c.san - c.H - 2]], c.mo(0.82)); }
};
Q[16] = (c) => { // Đom Đóm Ma: loé sáng rồi vỡ thành bầy đốm bay lên
  c.ve({ sx: 1 + c.k(0, 0.15), sy: 1 + c.k(0, 0.15), a: 1 - c.k(0.1, 0.22), mau: '#f4ffb0', pha: c.k(0, 0.1) });
  for (let i = 0; i < 26; i++) { const q = c.k(0.12, 1), g0 = c.r(i) * 6.28, l = 6 + 26 * c.r(i + 40); if (q > 0) { const x = c.cx + Math.cos(g0) * l * Math.sqrt(q) + Math.sin(q * 12 + i) * 2, y = c.cy + Math.sin(g0) * l * Math.sqrt(q) * 0.6 - q * q * 26 * c.r(i + 80); c.tron('#d8ff70', x, y, 1.3, (Math.sin(c.p * 30 + i * 2) > -0.6 ? 1 : 0.15) * c.mo(0.6)); c.tron('#d8ff70', x, y, 3.2, 0.2 * c.mo(0.6)); } }
};
Q[17] = (c) => { // Đỉa: quắt lại như gặp vôi, sủi bọt
  const k = c.k(0, 0.75);
  c.ep(1 - k * 0.75 + Math.sin(c.p * 50) * 0.12 * (1 - k), 1 + Math.sin(k * PI) * 0.8 - k * 0.6, { mau: '#3a2420', pha: k, a: c.mo(0.8) });
  for (let i = 0; i < 12; i++) { const q = c.k(i * 0.06, i * 0.06 + 0.3); if (q > 0 && q < 1) c.vong('#f4f0e8', (c.r(i) - 0.5) * c.W * (1 - k * 0.6), c.san - 3 - q * 10, 1 + q * 2, 1 + q * 2, 0.7, 1 - q); }
};
Q[18] = (c) => { // Cóc Tía: phình căng rồi nổ tung
  const k = c.k(0, 0.35);
  if (c.p < 0.36) c.ep(1 + k * 0.6 + Math.sin(c.p * 90) * 0.04, 1 + k * 0.9, { mau: '#ff70c0', pha: k * 0.45 });
  c.vong('#ffd8f0', c.cx, c.cy, c.W * c.k(0.36, 0.55) * 1.3, c.H * c.k(0.36, 0.55) * 1.3, 2 * (1 - c.k(0.36, 0.55)), c.k(0.35, 0.37) * (1 - c.k(0.36, 0.55)));
  c.ban(30, ['#c050c8', '#8a2a90', '#f0a0d8'], 0.36, c.cx, c.cy, { v: 44, nang: 40, s: 3, den: 0.95 });
};
Q[19] = (c) => { // Xác Trôi: chảy nhão thành vũng nước
  const k = c.k(0, 0.75);
  c.tron('#2a6a70', 0, c.san - 1, c.W * 0.8 * k, c.mo(0.85) * 0.85, 3 * k);
  for (let i = 0; i < 9; i++) { const q = c.k(c.r(i) * 0.25, 0.45 + c.r(i) * 0.35); c.cat(i / 9, 0, (i + 1) / 9, 1, { px: c.L + c.W * (i + 0.5) / 9, py: c.day, y: (c.san - c.day) * q, sy: 1 - q * q * 0.96, mau: '#2a6a70', pha: q, a: c.mo(0.75) }); }
  c.ban(9, '#80d0d8', 0.3, 0, c.san - 4, { v: 16 });
};
Q[20] = (c) => { // Cua Đá: mai bật tung lên, thân chìm xuống
  const k = c.k(0.08, 0.6), y0 = c.T + c.H * 0.3;
  c.cat(0, 0.6, 1, 1, { y: c.H * 0.4 * c.k(0.4, 0.9) + c.san - c.day, sy: 1 - c.k(0.4, 0.9) * 0.8, a: c.mo(0.75) });
  c.cat(0, 0, 1, 0.6, { x: -20 * k, y: k < 1 ? -34 * Math.sin(k * PI) + (c.san - y0 - c.H * 0.3) * k : c.san - y0 - c.H * 0.3, r: -k * PI * 3, a: c.mo(0.85) });
  c.ban(8, '#e8a080', 0.08, 0, c.cy, { v: 24 });
};
Q[21] = (c) => { // Cá Bay: rơi xuống đất giãy đành đạch ba cái
  const k = c.k(0, 0.3);
  const q = c.k(0.3, 0.8), nay = Math.abs(Math.sin(q * PI * 3)) * 11 * (1 - q);
  c.ve({ y: (c.san - c.day) * k * k - nay, r: q > 0 ? Math.sin(q * PI * 6) * 0.7 * (1 - q) + 0.15 : k * 0.6, sx: 1 - Math.abs(Math.sin(q * PI * 6)) * 0.12, mau: '#8a90a0', pha: c.k(0.75, 0.9), a: c.mo(0.85) });
  c.ban(8, '#90d0ff', 0.3, 0, c.san - 2, { v: 18 }); c.ban(6, '#90d0ff', 0.47, 0, c.san - 2, { v: 14 });
};
Q[22] = (c) => { // Sứa Lửa: phập phồng xẹp dần, lửa thoát lên, nhão ra
  const k = c.k(0, 0.7), tho = Math.sin(c.p * 30) * 0.22 * (1 - k);
  c.ve({ px: 0, py: c.day, y: (c.san - c.day) * k, sx: 1 + k * 0.6 + tho, sy: 1 - k * 0.85 - tho, a: c.mo(0.7) * (1 - k * 0.35) });
  for (let i = 0; i < 8; i++) { const q = c.k(i * 0.08, i * 0.08 + 0.35); if (q > 0 && q < 1) { const x = (c.r(i) - 0.5) * c.W, y = c.cy - q * 26; c.da('#ff6a2a', [[x - 3 * (1 - q), y], [x, y - 8 * (1 - q)], [x + 3 * (1 - q), y]], 1 - q); c.tron('#ffd060', x, y, 1.8 * (1 - q)); } }
};
Q[23] = (c) => { // Lính Sóng: đổ ập thành con sóng rồi loang ra
  const k = c.k(0, 0.55);
  for (let i = 0; i < 12; i++) { const v = i / 12, q = c.k(v * 0.1, 0.45 + v * 0.1); c.cat(0, v, 1, v + 1 / 12, { x: (1 - v) * (1 - v) * 30 * Math.sin(q * PI * 0.8), y: (c.san - c.T - c.H * (v + 0.04)) * q * q, sx: 1 + q * 0.8, mau: '#80d8ff', pha: q, a: c.mo(0.45) * (1 - q * 0.3) }); }
  for (let i = 0; i < 3; i++) { const q = c.k(0.4 + i * 0.1, 0.9 + i * 0.033); if (q > 0 && q < 1) c.vong('#b0f0ff', 4, c.san - 1, 6 + q * 26, 1 + q * 3, 1.2, 1 - q); }
  c.ban(14, ['#b0f0ff', '#ffffff'], k * 0.5 + 0.2, 8, c.san - 4, { v: 22 });
};
Q[24] = (c) => { // Rắn Nước: đứt ba khúc, khúc nào cũng còn ngoe nguẩy
  for (let i = 0; i < 3; i++) { const q = c.k(0.08, 0.5), y0 = c.T + c.H * (i + 0.5) / 3, y = c.roi(q, y0 + c.H / 6, -6); c.cat(0, i / 3, 1, (i + 1) / 3, { x: (i - 1) * 16 * q + Math.sin(c.p * 34 + i * 2) * 3 * q * (1 - c.k(0.5, 0.85)), y, r: (i - 1) * 0.9 * q + Math.sin(c.p * 30 + i) * 0.35 * (1 - c.k(0.4, 0.85)), a: c.mo(0.82) }); }
  c.net('#ffffff', 1, [[c.L - 4, c.T + c.H / 3], [c.L + c.W + 4, c.T + c.H / 3]], 1 - c.k(0, 0.15));
  c.net('#ffffff', 1, [[c.L - 4, c.T + c.H * 2 / 3], [c.L + c.W + 4, c.T + c.H * 2 / 3]], 1 - c.k(0, 0.15));
};
Q[25] = (c) => { // Ba Ba Gai: rụt đầu, mai quay tít như con vụ rồi đổ
  const rut = c.k(0, 0.15), quay = c.k(0.15, 0.7);
  c.ve({ sx: (1 - rut * 0.2) * (quay > 0 && quay < 1 ? Math.cos(quay * quay * 46) : 1), sy: 1 - rut * 0.25, x: Math.sin(quay * 14) * 6 * quay, r: c.k(0.7, 0.82) * PI, y: -Math.sin(c.k(0.7, 0.82) * PI) * 10, a: c.mo(0.86) });
  if (quay > 0 && quay < 1) for (let i = 0; i < 2; i++) c.vong('#d8e8a0', Math.sin(quay * 14) * 6 * quay, c.san - 2, c.W * (0.5 + i * 0.2), 2 + i, 0.7, 0.6 * (1 - quay));
};
Q[26] = (c) => { // Ếch Sét: tự giật điện, cháy đen rồi tan thành tro
  const giat = 1 - c.k(0.4, 0.45), tro = c.k(0.55, 0.95);
  c.luoi(1, 8, (i, j) => { const q = kep(tro * 1.8 - j * 0.11); return { x: (Math.sin(c.p * 150 + j) * 1.5) * giat + q * q * (8 + j * 2), y: q * (c.san - c.T - c.H * (j + 0.5) / 8), sx: 1 - q * 0.6, mau: c.p < 0.45 && Math.sin(c.p * 80) > 0 ? '#fff880' : '#100c10', pha: c.p < 0.45 ? 0.85 : 1, a: 1 - q }; });
  if (giat > 0) for (let i = 0; i < 4; i++) { const g0 = i * 1.6 + Math.floor(c.p * 40), x = c.cx + Math.cos(g0) * c.W * 0.8, y = c.cy + Math.sin(g0) * c.H * 0.8; c.net('#fff060', 0.9, [[c.cx, c.cy], [(c.cx + x) / 2 + 3, (c.cy + y) / 2 - 3], [x, y]], giat); }
  c.ban(10, '#8a8080', 0.6, c.cx, c.san - 4, { v: 20, nang: 4 });
};
Q[27] = (c) => { // Lính Ân: khuỵu gối, giáo cắm đứng lại, người đổ sấp
  const quy = c.k(0, 0.25), do_ = c.k(0.35, 0.65);
  c.net('#8a5c34', 1.6, [[10, c.san], [10, c.san - c.H - 8]], c.mo(0.85));
  c.da('#c8d0e0', [[7, c.san - c.H - 8], [10, c.san - c.H - 17], [13, c.san - c.H - 8]], c.mo(0.85));
  c.cat(0, 0, 1, 0.75, { px: c.cx, py: c.T + c.H * 0.75, y: c.H * 0.2 * quy, r: do_ * do_ * 1.5, x: do_ * 4, a: c.mo(0.8) });
  c.cat(0, 0.75, 1, 1, { px: c.cx, py: c.day, sy: 1 - quy * 0.7, a: c.mo(0.8) });
  c.bui(0.65, 14);
};
Q[28] = (c) => { // Kỵ Binh: người văng ra sau, ngựa lồng chạy mất
  const k = c.k(0, 0.6);
  c.cat(0, 0, 1, 0.45, { x: -30 * k, y: -26 * Math.sin(k * PI) + c.H * 0.5 * k * k, r: -k * PI * 1.5, a: c.mo(0.75) });
  const n = c.k(0.12, 1);
  c.cat(0, 0.45, 1, 1, { x: n * n * 80, y: -Math.abs(Math.sin(n * PI * 6)) * 6, r: -Math.sin(c.k(0, 0.2) * PI) * 0.35, a: c.mo(0.6) });
  c.bui(0.3, 8); c.bui(0.5, 24); c.bui(0.7, 46);
};
Q[29] = (c) => { // Cung Thủ Giặc: dây cung đứt bật cung bay, người ngã ngửa cứng đơ
  const k = c.k(0.15, 0.6), q = c.k(0, 0.75);
  c.nga(-k * k * 1.57, { a: c.mo(0.8) });
  c.g.save(); c.g.translate(8 + q * 22, c.cy - 34 * Math.sin(q * PI) + q * (c.san - c.cy - 2)); c.g.rotate(q * PI * 5);
  c.vong('#a0703c', 0, 0, 4, 9, 1.6, c.mo(0.8)); c.net('#f0f0f0', 0.6, [[0, -9], [3 * Math.sin(c.p * 50), 0]], c.mo(0.8)); c.net('#f0f0f0', 0.6, [[0, 9], [-3 * Math.sin(c.p * 50), 2]], c.mo(0.8)); c.g.restore();
  c.bui(0.62, -12);
};
Q[30] = (c) => { // Âm Binh: đất nuốt từ chân lên, lửa ma cháy quanh
  const k = c.k(0.1, 0.8);
  c.xen([[c.L - 30, c.T - 30], [c.L + c.W + 30, c.T - 30], [c.L + c.W + 30, c.san], [c.L - 30, c.san]], () => c.ve({ y: c.H * k + Math.max(0, c.san - c.day) * c.k(0, 0.1), x: Math.sin(c.p * 60) * 0.8, mau: '#60e0c0', pha: k * 0.6 }));
  c.tron('#061810', 0, c.san, c.W * 0.7 * Math.sin(c.k(0, 1) * PI), 0.85, 3);
  for (let i = 0; i < 6; i++) { const x = (i - 2.5) * c.W / 5, h = (6 + 5 * c.r(i)) * Math.sin(c.k(0.05 + i * 0.03, 0.95) * PI) * (1 + 0.25 * Math.sin(c.p * 40 + i)); c.da('#60e8c0', [[x - 2.5, c.san], [x, c.san - h], [x + 2.5, c.san]], 0.8); }
};
Q[31] = (c) => { // Thạch Nỏ: lẫy bật, nỏ nổ tung, tên bắn tứ phía
  const k = c.k(0.18, 0.75);
  if (c.p < 0.18) c.ve({ x: Math.sin(c.p * 160) * 1.5, mau: '#ffffff', pha: c.k(0.08, 0.18) });
  else c.luoi(4, 4, (i, j, n, u, v) => ({ x: (u - 0.5) * 44 * k, y: c.roi(k, c.T + c.H * v, -22 * c.r(n)), r: (c.r(n + 2) - 0.5) * 9 * k, a: c.mo(0.75) }));
  for (let i = 0; i < 6; i++) { const q = c.k(0.18, 0.6), g0 = -PI + i * PI / 5, x = c.cx + Math.cos(g0) * 46 * q, y = c.cy + Math.sin(g0) * 40 * q; if (q > 0 && q < 1) c.net('#e8d8a0', 1.3, [[x, y], [x - Math.cos(g0) * 9, y - Math.sin(g0) * 9]], 1 - q); }
};
Q[32] = (c) => { // Lính Khiên: khiên bửa đôi văng ra trước, lính bật ngửa
  const k = c.k(0.05, 0.5), do_ = c.k(0.35, 0.7);
  c.cat(0, 0, 0.62, 1, { px: c.L + c.W * 0.3, py: c.san, r: -do_ * do_ * 1.5, x: -6 * k, a: c.mo(0.82) });
  for (const h of [0, 1]) c.cat(0.62, h * 0.5, 1, h * 0.5 + 0.5, { x: 24 * k + h * 6 * k, y: c.roi(k, c.T + c.H * (h * 0.5 + 0.25) + c.H / 4, h ? -4 : -18), r: (h ? 1.6 : 2.6) * k, a: c.mo(0.82) });
  c.net('#ffffff', 1.4, [[c.L + c.W * 0.62 - 3, c.T - 2], [c.L + c.W * 0.62 + 4, c.day + 2]], 1 - c.k(0, 0.18));
};
Q[33] = (c) => { // Gà Trắng: nhảy dựng lên một cái, rụng sạch lông
  const k = c.k(0, 0.45);
  c.ve({ y: -18 * Math.sin(k * PI), r: k * 0.3 + c.k(0.45, 0.6) * 1.3, mau: '#f0c0a0', pha: c.k(0.2, 0.4), a: c.mo(0.75) });
  for (let i = 0; i < 24; i++) { const q = c.k(0.18, 1), g0 = c.r(i) * 6.28, l = 8 + c.r(i + 30) * 26, x = c.cx + Math.cos(g0) * l * Math.sqrt(q) + Math.sin(q * 10 + i) * 4 * q, y = Math.min(c.san, c.cy + Math.sin(g0) * l * Math.sqrt(q) * 0.8 + q * q * 30); if (q > 0) c.tron('#ffffff', x, y, 2.6, c.mo(0.75), 1); }
};
Q[34] = (c) => { // Người Đá: mắt tắt, các tảng rụng từ đầu xuống
  for (let j = 0; j < 4; j++) for (let i = 0; i < 2; i++) {
    const n = j * 2 + i, q = c.k(0.08 + j * 0.11 + i * 0.03, 0.42 + j * 0.11 + i * 0.03), y0 = c.T + c.H * (j + 1) / 4;
    c.cat(i / 2, j / 4, (i + 1) / 2, (j + 1) / 4, { x: (i ? 1 : -1) * (6 + 12 * c.r(n)) * q, y: (c.san - y0 + 2) * q * q, r: (i ? 1 : -1) * q * (0.4 + c.r(n + 3)), mau: '#2a2830', pha: c.k(0, 0.1) * 0.5, a: c.mo(0.85) });
  }
  c.bui(0.45); c.bui(0.62, 0, c.W * 1.4);
};
Q[35] = (c) => { // Dơi Hang: cụp cánh, lộn đầu rơi thẳng
  const cup = c.k(0, 0.2), k = c.k(0.15, 0.6);
  c.ve({ y: (c.san - c.day) * k * k, r: PI * c.k(0.1, 0.35), sx: 1 - cup * 0.65, sy: 1 + cup * 0.25 - c.k(0.6, 0.75) * 0.7, a: c.mo(0.8) });
  for (let i = 0; i < 3; i++) { const q = c.k(i * 0.07, 0.35 + i * 0.07); if (q > 0 && q < 1) c.vong('#c890ff', c.cx, c.cy, 4 + q * 18, 3 + q * 12, 0.8, 1 - q); }
  c.bui(0.6);
};
Q[36] = (c) => { // Rết Đá: nổ từng đốt một từ đuôi lên đầu
  for (let i = 0; i < 8; i++) {
    const tu = 0.05 + i * 0.08, q = c.k(tu, tu + 0.3), x = c.L + c.W * (i + 0.5) / 8;
    if (q <= 0) c.cat(i / 8, 0, (i + 1) / 8, 1, { y: Math.sin(c.p * 60 + i) * 0.8 });
    else { c.cat(i / 8, 0, (i + 1) / 8, 1, { x: (c.r(i) - 0.5) * 14 * q, y: -20 * Math.sin(q * PI), r: q * 6, a: 1 - q }); c.tron('#ffc060', x, c.cy, 7 * (1 - q), 1 - q * 2); c.ban(6, ['#c8a060', '#6a5030'], tu, x, c.cy, { v: 20 }); }
  }
};
Q[37] = (c) => { // Mắt Đá: mi mắt khép lại, nứt đôi, hai nửa rời ra
  const mi = c.k(0, 0.3), tach = c.k(0.45, 0.75);
  for (const h of [0, 1]) c.cat(h * 0.5, 0, h * 0.5 + 0.5, 1, { x: (h ? 1 : -1) * 14 * tach, y: (c.san - c.day) * tach * tach, r: (h ? 1 : -1) * tach * 1.4, a: c.mo(0.82) });
  if (tach === 0) { const R = Math.min(c.W, c.H) * 0.3; for (const h of [-1, 1]) c.tron('#5a5860', c.cx, c.cy + h * R * (1.6 - mi), R, mi, R * 0.65 * mi); c.net('#141018', 1, [[c.cx - R, c.cy], [c.cx + R, c.cy]], c.k(0.25, 0.3)); }
  c.net('#f8f0ff', 1, [[c.cx + 1, c.T], [c.cx - 3, c.cy - 3], [c.cx + 3, c.cy + 3], [c.cx - 1, c.day]], c.k(0.3, 0.42) * (1 - tach));
  c.bui(0.7);
};
Q[38] = (c) => { // Ma Đói: tự hút mình vào cái miệng, teo thành một chấm
  const k = c.k(0.05, 0.75), mx = c.cx + 3, my = c.T + c.H * 0.25;
  c.ve({ px: mx, py: my, r: k * k * 9, sx: 1 - k, sy: 1 - k, mau: '#10180c', pha: k });
  c.tron('#05080a', mx, my, 4 * Math.sin(c.k(0, 0.85) * PI));
  for (let i = 0; i < 8; i++) { const q = c.k(i * 0.05, i * 0.05 + 0.3), g0 = i * 0.8, l = 18 * (1 - q); if (q > 0 && q < 1) c.net('#a0c878', 0.8, [[mx + Math.cos(g0) * l, my + Math.sin(g0) * l], [mx + Math.cos(g0) * l * 0.6, my + Math.sin(g0) * l * 0.6]], q); }
  c.ban(8, '#c8e8a0', 0.8, mx, my, { v: 14, nang: 0 });
};
Q[39] = (c) => { // Xương Khô: xương đổ thành đống, sọ lăn đi
  const k = c.k(0.05, 0.45);
  c.luoi(3, 5, (i, j, n) => (j === 0 ? null : { x: (c.r(n) - 0.5) * 20 * k, y: (c.san - c.T - c.H * (j + 0.5) / 5 - c.r(n + 7) * 4) * k * k, r: (c.r(n + 2) - 0.5) * 4 * k, a: c.mo(0.82) }));
  const q = c.k(0.08, 0.75), R = c.H * 0.1;
  c.cat(0, 0, 1, 0.22, { x: 34 * q * (2 - q) * 0.8, y: c.roi(c.k(0.08, 0.35), c.T + c.H * 0.11 + R, -10) - Math.abs(Math.sin(c.k(0.35, 0.65) * PI * 2)) * 4, r: q * PI * 4, a: c.mo(0.82) });
};
Q[40] = (c) => { // Đèn Ma: lửa tắt, giấy cháy từ dưới lên còn tàn đỏ
  const k = c.k(0.08, 0.85), mep = c.day - (c.H + 2) * k;
  const rang = []; for (let i = 0; i <= 8; i++) rang.push([c.L + c.W * i / 8, mep + (i % 2 ? 2.5 : -1) * c.r(i + Math.floor(c.p * 12))]);
  c.xen([[c.L - 4, c.T - 4], [c.L + c.W + 4, c.T - 4], ...rang.slice().reverse()], () => c.ve({ x: Math.sin(c.p * 20) * 1.5, mau: '#1a1418', pha: c.k(0, 0.15) * 0.6 }));
  if (k > 0 && k < 1) c.net('#ff8a30', 1.3, rang);
  for (let i = 0; i < 14; i++) { const q = c.k(0.1 + i * 0.05, 0.45 + i * 0.05); if (q > 0 && q < 1) c.o(i % 2 ? '#ffb040' : '#4a4048', c.L + c.r(i) * c.W + Math.sin(q * 8 + i) * 3, c.day - (c.H + 2) * kep((i * 0.05) / 0.77) - q * 14, 1.6, 1.6, 1 - q); }
};
Q[41] = (c) => { // Quỷ Một Giò: nhảy lò cò ba cái thấp dần rồi đổ kềnh
  const k = c.k(0, 0.6), nay = Math.abs(Math.sin(k * PI * 3)) * 18 * (1 - k * 0.8), do_ = c.k(0.6, 0.78);
  c.nga(do_ * do_ * 1.57 + Math.sin(k * 14) * 0.18 * (1 - do_), { x: 18 * k, y: -nay, sy: 1 - (k > 0 && k < 1 && nay < 3 ? 0.18 : 0), a: c.mo(0.85) });
  c.bui(0.2, 6, 10); c.bui(0.4, 12, 10); c.bui(0.78, 30, 16);
};
Q[42] = (c) => { // Ma Cà Rồng: vỡ thành bầy dơi bay tứ tán
  c.ve({ sx: 1 - c.k(0, 0.2) * 0.3, a: 1 - c.k(0.15, 0.3), mau: '#140818', pha: c.k(0, 0.15) });
  for (let i = 0; i < 14; i++) {
    const q = c.k(0.15 + c.r(i) * 0.15, 1); if (q <= 0) continue;
    const x = c.cx + (c.r(i + 20) - 0.5) * c.W + (c.r(i + 5) - 0.5) * 80 * q * q, y = c.T + c.r(i + 9) * c.H - 46 * q * c.r(i + 11) + Math.sin(q * 20 + i) * 3, v = Math.sin(c.p * 60 + i * 2) * 3;
    c.da('#2a1038', [[x, y], [x - 6, y - v - 1], [x - 3, y + 1], [x, y + 2.5], [x + 3, y + 1], [x + 6, y - v - 1]], c.mo(0.7));
    c.o('#ff5070', x - 1, y - 0.5, 0.8, 0.8, c.mo(0.7)); c.o('#ff5070', x + 0.6, y - 0.5, 0.8, 0.8, c.mo(0.7));
  }
};
Q[43] = (c) => { // Lính Cai Ngục: chính xiềng của hắn quấn lại và lôi xuống đất
  const quan = c.k(0, 0.35), keo = c.k(0.45, 0.85);
  c.xen([[c.L - 30, c.T - 30], [c.L + c.W + 30, c.T - 30], [c.L + c.W + 30, c.san], [c.L - 30, c.san]], () => {
    c.ve({ y: c.H * 1.05 * keo * keo, x: Math.sin(c.p * 70) * (quan < 1 ? 0.4 : 1.2), mau: '#2a2430', pha: quan * 0.3 });
    for (let i = 0; i < 5; i++) { const q = kep(quan * 5 - i); if (q <= 0) continue; const y = c.day - c.H * (i + 0.6) / 5.5 + c.H * 1.05 * keo * keo, rx = c.W * 0.55 * (1.5 - q * 0.5); c.g.setLineDash([3, 2]); c.vong('#c8ccd8', c.cx, y, rx, 2.6, 1.8, q); c.g.setLineDash([]); }
  });
  c.tron('#000000', 0, c.san, c.W * 0.8 * c.k(0.35, 0.5) * c.mo(0.85), 0.9, 3);
  c.bui(0.8);
};
Q[44] = (c) => { // Quỷ Đầu Trâu: lao thêm mấy bước rồi cắm sừng trượt dài
  const lao = c.k(0, 0.3), cam = c.k(0.3, 0.5), truot = c.k(0.45, 0.75);
  c.nga(lao * 0.35 + cam * cam * 1.15, { x: 16 * lao + 12 * truot * (2 - truot), y: -Math.abs(Math.sin(lao * PI * 3)) * 4 * (1 - cam), a: c.mo(0.82) });
  for (let i = 0; i < 3; i++) c.net('#f4f0ff', 1, [[-14 - i * 4, c.cy - 8 + i * 8], [-2 - i * 2, c.cy - 8 + i * 8]], (1 - cam) * lao);
  c.bui(0.48, c.H * 0.7); c.bui(0.62, c.H * 0.9);
  c.ban(12, ['#8a6a50', '#c8b090'], 0.48, c.H * 0.7, c.san - 3, { v: 30, goc: -1, rong: 2 });
};
Q[45] = (c) => { // Quỷ Mặt Ngựa: chồm dựng hai vó rồi đổ rầm ra sau
  const chom = c.k(0, 0.35), do_ = c.k(0.45, 0.7);
  c.ve({ px: c.L + c.W * 0.2, py: c.day, r: -0.45 * Math.sin(chom * PI / 2) - do_ * do_ * 1.15, y: -12 * Math.sin(chom * PI / 2) * (1 - do_), a: c.mo(0.82) });
  if (chom > 0 && c.p < 0.45) for (let i = 0; i < 3; i++) c.vong('#e8e0ff', c.cx + 8, c.T - 6 - 12 * chom, 2 + i * 3 + chom * 4, 1 + i * 2, 0.7, (1 - chom) * 0.9);
  c.bui(0.7, -c.H * 0.5, c.W * 1.5);
};
Q[46] = (c) => { // Phán Quan: bị chính ấn son đóng xuống, dẹp như chữ trên giấy
  const ha = c.k(0.1, 0.35), nhac = c.k(0.5, 0.75);
  const ep = c.k(0.3, 0.37);
  c.ep(1 + ep * 0.6, 1 - ep * 0.94, { a: c.mo(0.8), mau: '#c0242c', pha: ep });
  const y = c.san - c.H - 34 + (c.H + 34 - 3) * ha * ha - 40 * nhac;
  c.o('#0b0816', c.cx - 13, y - 15, 26, 16, 1 - nhac); c.o('#c0242c', c.cx - 12, y - 14, 24, 14, 1 - nhac); c.o('#e8b450', c.cx - 5, y - 24, 10, 10, 1 - nhac);
  if (ep >= 1) c.vong('#e8484a', c.cx, c.san - 1, c.W * 0.7, 3, 1.4, c.mo(0.85));
  c.bui(0.35, c.cx, c.W * 1.6);
};
Q[47] = (c) => { // Bóng Mực: đổ xuống thành cái bóng loang rộng rồi rút vào một điểm
  const do_ = c.k(0, 0.4), rut = c.k(0.55, 0.95);
  c.ep(1 + do_ * 1.3 - rut * 2.2, 1 - do_ * 0.93, { mau: '#05030c', pha: do_, a: 1 - c.k(0.9, 1) });
  c.tron('#05030c', 0, c.san - 1, c.W * 1.2 * do_ * (1 - rut), 0.95, 2.6 * do_);
  for (const h of [-1, 1]) c.tron('#c0a8ff', h * 3 * (1 - rut) + 2, c.san - 2, 1.1, do_ * (Math.sin(c.p * 24) > -0.8 ? 1 : 0) * (1 - c.k(0.85, 0.95)));
};
Q[48] = (c) => { // Trang Rách: xé toạc làm đôi, hai mảnh chao xuống
  const k = c.k(0.12, 0.9);
  const rang = []; for (let i = 0; i <= 8; i++) rang.push([c.cx + (i % 2 ? 3 : -3), c.T - 2 + (c.H + 4) * i / 8]);
  for (const h of [-1, 1]) {
    c.g.save(); c.g.translate(h * (4 * c.k(0, 0.12) + 16 * k) + Math.sin(k * 9 + h) * 6 * k, (c.san - c.day) * k); c.g.translate(c.cx, c.cy); c.g.rotate(h * (0.3 * c.k(0, 0.2) + Math.sin(k * 8) * 0.5)); c.g.translate(-c.cx, -c.cy);
    c.xen([[c.cx + h * (c.W + 8), c.T - 6], ...rang, [c.cx + h * (c.W + 8), c.day + 6]], () => c.ve({ a: c.mo(0.8) }));
    c.g.restore();
  }
  c.ban(10, '#efe6cc', 0.05, c.cx, c.cy, { v: 20, nang: 24 });
};
Q[49] = (c) => { // Chữ Sống: các nét rời ra, xếp thành hàng rồi bị xoá từng nét
  const k = c.k(0.05, 0.45);
  c.luoi(3, 3, (i, j, n, u, v) => {
    const dich = (n - 4) * 9, x = dich - (c.L + c.W * u), y = c.san - 7 - (c.T + c.H * v), xoa = c.k(0.55 + n * 0.04, 0.63 + n * 0.04);
    return { x: x * k, y: y * k - Math.sin(k * PI) * 16, r: Math.sin(k * PI) * (n % 2 ? 4 : -4), a: 1 - xoa, sx: 1 - xoa * 0.8 };
  });
  const q = c.k(0.55, 0.92); if (q > 0 && q < 1) c.net('#f4eeda', 2.4, [[-44 + q * 88, c.san - 16], [-48 + q * 88, c.san + 1]], 0.8);
};
Q[50] = (c) => { // Mực Khổng Lồ: rung rồi tách làm ba cục, cục nào cũng nổ bép
  const k = c.k(0.18, 0.55), no = c.k(0.55, 0.85);
  if (k === 0) c.ep(1 + Math.sin(c.p * 80) * 0.15, 1 - Math.sin(c.p * 80) * 0.15);
  else for (let i = -1; i <= 1; i++) { c.ve({ px: 0, py: c.day, x: i * 30 * k, y: -Math.sin(k * PI) * (i ? 18 : 30) + (c.san - c.day), sx: 0.5 * (1 + no), sy: 0.5 * (1 - no * 0.85), a: c.mo(0.75) }); c.ban(10, ['#4a38c0', '#201860'], 0.55 + (i + 1) * 0.04, i * 30, c.san - 5, { v: 22 }); c.tron('#181048', i * 30, c.san - 1, 14 * no, c.mo(0.85), 2.5 * no); }
};

// ====================================================================
// 15 TRÙM (dài hơn, có nhiều nhịp)
// ====================================================================
const R = {};
R.mocTinh = (c) => { // Mộc Tinh: rụng hết lá, thân chẻ đôi đổ hai bên
  const che = c.k(0.45, 0.75);
  for (const h of [0, 1]) c.cat(h * 0.5, 0, h * 0.5 + 0.5, 1, { px: h ? c.W * 0.2 : -c.W * 0.2, py: c.san, r: (h ? 1 : -1) * che * che * 1.45, x: Math.sin(c.p * 90) * 2 * c.k(0.3, 0.45) * (1 - che), mau: '#4a2c14', pha: c.k(0.05, 0.4) * 0.75, a: c.mo(0.85) });
  for (let i = 0; i < 46; i++) { const q = c.k(c.r(i) * 0.4, c.r(i) * 0.4 + 0.45); if (q > 0) c.tron(i % 3 ? '#c8a030' : '#6a8a30', c.L + c.r(i + 50) * c.W + Math.sin(q * 9 + i) * 8, Math.min(c.san - 1, c.T + c.r(i + 70) * c.H * 0.4 + q * q * c.H), 3.2, c.mo(0.85), 1.6); }
  c.net('#ffe0a0', 2, [[c.cx + 2, c.T + c.H * 0.3], [c.cx - 4, c.T + c.H * 0.6], [c.cx + 3, c.day]], c.k(0.3, 0.45) * (1 - c.k(0.5, 0.6)));
  c.bui(0.75, -c.W * 0.5, 30); c.bui(0.75, c.W * 0.5, 30);
};
R.chanTinh = (c) => { // Chằn Tinh: một nhát rìu chéo, nửa trên trượt khỏi nửa dưới
  const chem = c.k(0.1, 0.18), tr = c.k(0.3, 0.7), do_ = c.k(0.55, 0.8);
  const y0 = c.T + c.H * 0.2, y1 = c.T + c.H * 0.65, a = [c.L - 40, y0 - (y1 - y0) * 40 / c.W], b = [c.L + c.W + 40, y1 + (y1 - y0) * 40 / c.W];
  c.xen([a, b, [c.L + c.W + 40, c.san + 4], [c.L - 40, c.san + 4]], () => c.nga(-do_ * do_ * 0.9, { a: c.mo(0.82) }));
  c.g.save(); c.g.translate(34 * tr * tr, 22 * tr * tr); c.g.translate(c.cx, c.cy); c.g.rotate(tr * tr * 0.7); c.g.translate(-c.cx, -c.cy);
  c.xen([a, b, [c.L + c.W + 40, c.T - 60], [c.L - 40, c.T - 60]], () => c.ve({ a: c.mo(0.75) }));
  c.g.restore();
  c.net('#ffffff', 3 * (1 - c.k(0.18, 0.4)), [a, [a[0] + (b[0] - a[0]) * chem, a[1] + (b[1] - a[1]) * chem]], c.k(0.1, 0.11) * (1 - c.k(0.3, 0.4)));
  c.ban(30, ['#7a1c2c', '#ff5050'], 0.3, c.cx, c.cy, { v: 40, nang: 50, s: 3 });
  c.bui(0.75);
};
R.hoTinh = (c) => { // Hổ Thành Tinh: gầm lần cuối, rồi còn lại tấm da hổ trải trên đất
  const gam = c.k(0, 0.35), bep = c.k(0.45, 0.6);
  c.ep(1 + bep * 0.35, 1 - bep * 0.84, { x: Math.sin(c.p * 110) * 2 * (gam < 1 ? gam : 0) * (1 - bep), a: c.mo(0.9) });
  for (let i = 0; i < 5; i++) { const q = c.k(i * 0.07, 0.25 + i * 0.07); if (q > 0 && q < 1) c.vong('#ffb060', c.L + c.W, c.cy, 6 + q * 44, 5 + q * 34, 2 * (1 - q), 1 - q); }
  const hon = c.k(0.55, 0.95); if (hon > 0) for (let i = 0; i < 6; i++) c.tron('#e8f4ff', c.cx + Math.sin(i * 2 + hon * 7) * 14, c.san - 8 - hon * 56 - i * 3, 3 * (1 - hon), 0.8 * (1 - hon));
  c.bui(0.6, 0, c.W * 1.4);
};
R.daiBang = (c) => { // Đại Bàng Tinh: xoay tít rơi khỏi trời, nện xuống hố, lông mưa
  const k = c.k(0.05, 0.5), cham = c.k(0.5, 0.75);
  c.ve({ y: (c.san - c.day + 6) * k * k - Math.sin(c.k(0, 0.12) * PI) * 16, r: k < 1 ? k * k * PI * 7 : PI, sy: 1 - cham * 0.35, sx: 1 + cham * 0.15, a: c.mo(0.85) });
  for (let i = 0; i < 40; i++) { const q = c.k(c.r(i) * 0.45, 1); if (q > 0) c.tron(i % 3 ? '#8a6438' : '#f0e0b0', (c.r(i + 3) - 0.5) * c.W * 2.4 + Math.sin(q * 8 + i) * 9, Math.min(c.san, c.T - 20 + q * (c.H + 30) * (0.5 + c.r(i + 8))), 4, c.mo(0.85), 1.4); }
  for (let i = 0; i < 3; i++) { const q = c.k(0.5 + i * 0.06, 0.8 + i * 0.06); if (q > 0 && q < 1) c.vong('#d8c8a8', 0, c.san - 1, 10 + q * 70, 2 + q * 9, 2.5 * (1 - q), 1 - q); }
  c.ban(26, ['#6a5030', '#a89060'], 0.5, 0, c.san - 4, { v: 50, rong: 2.6, s: 3 });
};
R.hoTinhChin = (c) => { // Hồ Tinh Chín Đuôi: chín ngọn hồ hoả tắt từng ngọn, thân hoá cánh hoa
  for (let i = 0; i < 9; i++) { const g0 = -PI + i * PI / 8, x = c.cx + Math.cos(g0) * c.W * 0.65, y = c.cy + Math.sin(g0) * c.H * 0.95, tat = c.k(0.1 + i * 0.055, 0.14 + i * 0.055); c.tron('#ff70a0', x, y, 4.5 + Math.sin(c.p * 40 + i), 1 - tat); c.tron('#fff0f6', x, y, 1.8, 1 - tat); c.ban(5, '#c8c0d8', 0.12 + i * 0.055, x, y, { v: 10, nang: -14 }); }
  const k = c.k(0.6, 0.85);
  c.ve({ a: 1 - k, mau: '#ffb0d0', pha: c.k(0.45, 0.6), y: -8 * c.k(0.3, 0.6) });
  for (let i = 0; i < 70; i++) { const q = c.k(0.6 + c.r(i) * 0.12, 1); if (q > 0) c.tron(i % 2 ? '#ff90c0' : '#ffd8e8', c.L + c.r(i + 100) * c.W + Math.sin(q * 7 + i) * 10 - q * 24, c.T + c.r(i + 200) * c.H - 8 + q * q * 30, 2.4, 1 - q, 1.3); }
};
R.maDa = (c) => { // Ma Da: xoáy nước kéo tuột xuống đáy, còn bàn tay chới với
  const xoay = c.k(0.1, 0.75), tay = c.k(0.7, 0.95);
  for (let i = 0; i < 4; i++) c.vong(i % 2 ? '#70e0d0' : '#2a8a90', 0, c.san - 1 + i, c.W * (0.45 + i * 0.22) * Math.sin(c.k(0, 1) * PI) * (1 + 0.1 * Math.sin(c.p * 40 + i)), 3 + i, 1.6, 0.9);
  c.xen([[c.L - 60, c.T - 40], [c.L + c.W + 60, c.T - 40], [c.L + c.W + 60, c.san + 2], [c.L - 60, c.san + 2]], () => {
    c.ve({ px: 0, py: c.cy, y: c.H * 1.1 * xoay * xoay, r: xoay * 1.2 * Math.sin(xoay * 9), sx: (1 - xoay * 0.6) * Math.max(0.15, Math.abs(Math.cos(xoay * xoay * 14))), mau: '#1c6a70', pha: xoay * 0.8 });
  });
  if (tay > 0) { const h = 22 * Math.sin(tay * PI), x = Math.sin(c.p * 40) * 2; c.net('#70b8a8', 3, [[0, c.san], [x, c.san - h]]); for (let i = -2; i <= 2; i++) c.net('#70b8a8', 1.1, [[x, c.san - h], [x + i * 2.5, c.san - h - 6 * Math.min(1, h / 12)]]); }
  c.ban(20, ['#b0fff0', '#50d0c0'], 0.72, 0, c.san - 4, { v: 34, rong: 2.4 });
};
R.nguTinh = (c) => { // Ngư Tinh: bị chém làm ba khúc như trong tích, ba khúc rơi ba nơi
  const k = c.k(0.3, 0.75);
  for (let i = 0; i < 3; i++) { const y0 = c.cy + c.H / 2; c.cat(i / 3, 0, (i + 1) / 3, 1, { x: (i - 1) * 40 * k + (c.p < 0.3 ? Math.sin(c.p * 80 + i) : 0), y: c.roi(k, y0, -26 - (i === 1 ? 18 : 0)), r: (i - 1) * 1.3 * k + (i === 1 ? -0.5 * k : 0), mau: '#3a5a6a', pha: c.k(0.75, 0.9), a: c.mo(0.85) }); }
  for (const [u, tu] of [[1 / 3, 0.08], [2 / 3, 0.18]]) { const x = c.L + c.W * u; c.net('#ffffff', 2.5, [[x + 6, c.T - 10], [x - 6, c.T - 10 + (c.H + 20) * c.k(tu, tu + 0.07)]], c.k(tu, tu + 0.01) * (1 - c.k(0.3, 0.4))); c.ban(18, ['#80d8ff', '#ffffff'], 0.3, x, c.cy, { v: 36, nang: 46, s: 3 }); }
  c.bui(0.75, -40, 20); c.bui(0.75, 40, 20);
};
R.thuyTinh = (c) => { // Thủy Tinh: nước rút từ đầu xuống, sóng tràn hai phía, vương miện rơi
  const k = c.k(0.1, 0.7), muc = c.T + (c.day - c.T) * k;
  c.xen([[c.L - 30, muc], [c.L + c.W + 30, muc], [c.L + c.W + 30, c.san + 4], [c.L - 30, c.san + 4]], () => c.ve({ x: Math.sin(c.p * 30) * 2 * k, mau: '#60b0ff', pha: c.k(0, 0.3) }));
  if (k > 0 && k < 1) { const pts = []; for (let i = 0; i <= 12; i++) pts.push([c.L + c.W * i / 12, muc + Math.sin(i * 1.4 + c.p * 40) * 2]); c.net('#e0f4ff', 2, pts); }
  for (const h of [-1, 1]) for (let i = 0; i < 3; i++) { const q = c.k(0.2 + i * 0.16, 0.6 + i * 0.16); if (q > 0 && q < 1) { const x = h * (c.W * 0.3 + q * 80), y = c.san; c.da('#3a8ad8', [[x - h * 16, y], [x - h * 2, y - 18 * (1 - q)], [x + h * 6, y - 12 * (1 - q)], [x + h * 4, y]], 0.85 * (1 - q * 0.6)); c.tron('#ffffff', x + h * 3, y - 14 * (1 - q), 2.5 * (1 - q)); } }
  const v = c.k(0.15, 0.6), vx = 10 + 14 * v, vy = c.T + (c.san - c.T - 3) * v * v;
  c.da('#e8c050', [[vx - 8, vy + 2], [vx - 8, vy - 6], [vx - 4, vy - 1], [vx, vy - 9], [vx + 4, vy - 1], [vx + 8, vy - 6], [vx + 8, vy + 2]], c.k(0.12, 0.15) * c.mo(0.9));
};
R.tuongAn = (c) => { // Tướng Giặc Ân: mũ trụ văng, quỳ xuống, đổ như tháp; cờ lệnh gãy theo
  const mu = c.k(0.05, 0.6), quy = c.k(0.2, 0.4), do_ = c.k(0.55, 0.78);
  c.cat(0, 0.2, 1, 0.72, { px: 0, py: c.T + c.H * 0.72, r: do_ * do_ * 1.45, y: c.H * 0.18 * quy + c.H * 0.08 * do_, a: c.mo(0.86) });
  c.cat(0, 0.72, 1, 1, { px: 0, py: c.day, sy: 1 - quy * 0.65, a: c.mo(0.86) });
  c.cat(0, 0, 1, 0.2, { x: -34 * mu, y: c.roi(mu, c.T + c.H * 0.2, -30), r: -mu * PI * 3.5, a: c.mo(0.86) });
  const co = c.k(0.45, 0.8), bx = -c.W * 0.55, a = -co * co * 1.5;
  const dx = bx + Math.sin(a) * c.H, dy = c.san - Math.cos(a) * c.H;
  c.net('#7a4a2c', 2.2, [[bx, c.san], [dx, dy]], c.mo(0.86)); c.da('#c0242c', [[dx, dy], [dx + 18, dy + 5 + Math.sin(c.p * 30) * 2], [dx, dy + 14]], c.mo(0.86));
  c.bui(0.8, c.H * 0.55, 34);
};
R.bachKe = (c) => { // Bạch Kê Tinh: trời hửng, gáy một tiếng cuối rồi tan thành lông và nắng
  const troi = c.k(0, 0.4), tan = c.k(0.55, 0.7);
  for (let i = 0; i < 11; i++) { const g0 = -PI + i * PI / 10; c.da('#ffd870', [[0, c.san], [Math.cos(g0 - 0.06) * 120 * troi, c.san + Math.sin(g0 - 0.06) * 120 * troi], [Math.cos(g0 + 0.06) * 120 * troi, c.san + Math.sin(g0 + 0.06) * 120 * troi]], 0.3 * c.mo(0.8)); }
  c.tron('#fff0a0', 0, c.san, 22 * troi, c.mo(0.8), 16 * troi);
  c.ep(1 - c.k(0.3, 0.5) * 0.12, 1 + Math.sin(c.k(0.25, 0.55) * PI) * 0.28, { a: 1 - tan, mau: '#ffffe0', pha: c.k(0.45, 0.6) });
  for (let i = 0; i < 3; i++) { const q = c.k(0.28 + i * 0.07, 0.55 + i * 0.07); if (q > 0 && q < 1) c.vong('#ffffff', c.L + c.W, c.T + 6, 4 + q * 36, 3 + q * 26, 1.4, 1 - q); }
  for (let i = 0; i < 60; i++) { const q = c.k(0.56, 1), g0 = c.r(i) * 6.28, l = 20 + c.r(i + 60) * 50; if (q > 0) c.tron('#ffffff', c.cx + Math.cos(g0) * l * Math.sqrt(q) + Math.sin(q * 9 + i) * 5, Math.min(c.san, c.cy + Math.sin(g0) * l * Math.sqrt(q) * 0.7 + q * q * 36), 4.2, c.mo(0.8), 1.5); }
};
R.cuThach = (c) => { // Cự Thạch Tinh: đèn trong người tắt, sụp từ chân, chất thành núi đá
  c.luoi(4, 6, (i, j, n, u, v) => {
    const q = c.k(0.2 + (5 - j) * 0.09, 0.45 + (5 - j) * 0.09), dich = c.san - 5 - (5 - j) * 3.2 - (c.T + c.H * v);
    return { x: (u - 0.5) * (5 - j) * -3 * q + (u - 0.5) * 22 * q + (q === 0 ? Math.sin(c.p * 70) * 1.2 * c.k(0.1, 0.2) : 0), y: Math.max(0, dich) * q * q, r: (c.r(n) - 0.5) * 1.6 * q, mau: '#1c1a24', pha: c.k(0, 0.18) * 0.55, a: c.mo(0.88) };
  });
  c.tron('#70ffd0', c.cx + 4, c.T + c.H * 0.38, 7 * (1 - c.k(0.05, 0.25)), Math.sin(c.p * 90) > -0.4 ? 0.9 : 0.2);
  c.bui(0.35); c.bui(0.55, 0, c.W * 1.3); c.bui(0.75, 0, c.W * 1.7);
  const co = c.k(0.72, 0.9); if (co > 0) for (let i = -3; i <= 3; i++) c.net('#6aa850', 1.2, [[i * 7, c.san - 14 + Math.abs(i) * 3], [i * 7 + 2, c.san - 14 + Math.abs(i) * 3 - 6 * co]], c.mo(0.9));
};
R.quyNhapTrang = (c) => { // Quỷ Nhập Tràng: bùa dán lên trán, người cứng đơ, đổ như tấm ván rồi rữa thành tro
  const dan = c.k(0.02, 0.14), do_ = c.k(0.35, 0.55), tro = c.k(0.62, 0.95);
  const goc = -do_ * do_ * 1.55;
  c.g.save(); c.g.rotate(goc);
  c.luoi(1, 12, (i, j) => { const q = kep(tro * 2 - (11 - j) * 0.08); return { x: q * (j % 2 ? 9 : -9), y: q * 6, sx: 1 - q * 0.5, a: 1 - q, mau: '#8a8478', pha: c.k(0.55, 0.65) }; });
  const bx = c.cx + 4 + (1 - dan) * 40, by = c.T + c.H * 0.14 - (1 - dan) * 26;
  c.o('#f0d860', bx - 3.5, by - 6, 7, 16, c.k(0.02, 0.04) * (1 - tro)); c.net('#c0242c', 1.1, [[bx - 1.5, by - 3], [bx + 2, by], [bx - 2, by + 3], [bx + 1.5, by + 7]], c.k(0.02, 0.04) * (1 - tro));
  c.g.restore();
  c.vong('#ffe070', c.cx + 4, c.T + c.H * 0.2, 5 + c.k(0.14, 0.35) * 26, 5 + c.k(0.14, 0.35) * 26, 2, c.k(0.14, 0.15) * (1 - c.k(0.14, 0.35)));
  c.bui(0.57, -c.H * 0.55, 30);
  c.ban(30, ['#a8a090', '#6a6458'], 0.7, -c.H * 0.5, c.san - 4, { v: 34, nang: -6, den: 1 });
};
R.thanTrung = (c) => { // Thần Trùng: cuốn sổ sinh tử bung ra, trang giấy cuốn hắn đi
  const tan = c.k(0.2, 0.65);
  c.luoi(3, 5, (i, j, n) => { const q = kep(tan * 1.6 - c.r(n) * 0.6), g0 = q * 7 + n, l = q * 34; return { x: Math.cos(g0) * l, y: Math.sin(g0) * l * 0.5 - q * 26, r: q * 6, sx: 1 - q * 0.8, sy: 1 - q * 0.8, a: 1 - q, mau: '#efe6cc', pha: q * 1.5 }; });
  for (let i = 0; i < 36; i++) {
    const q = c.k(0.15 + c.r(i) * 0.3, 1); if (q <= 0) continue;
    const g0 = i * 0.9 + q * 6, l = 8 + q * (30 + c.r(i + 9) * 40), x = c.cx + Math.cos(g0) * l, y = c.cy + Math.sin(g0) * l * 0.45 - q * 34 + c.k(0.7, 1) * 46 * c.r(i + 2);
    c.g.save(); c.g.translate(x, Math.min(c.san - 2, y)); c.g.rotate(g0); c.o('#efe6cc', -3.5, -4.5, 7, 9, c.mo(0.82)); c.o('#3a2a30', -2, -2.5, 4, 0.8, c.mo(0.82)); c.o('#3a2a30', -2, 0, 3, 0.8, c.mo(0.82)); c.g.restore();
  }
  c.net('#c0242c', 2.5, [[c.cx - 14, c.cy - 14], [c.cx + 14, c.cy + 14]], c.k(0.05, 0.1) * (1 - c.k(0.2, 0.3))); c.net('#c0242c', 2.5, [[c.cx + 14, c.cy - 14], [c.cx - 14, c.cy + 14]], c.k(0.1, 0.15) * (1 - c.k(0.2, 0.3)));
};
R.khongDau = (c) => { // Quỷ Không Đầu: quờ quạng tìm đầu, quỳ xuống, mộ đất trồi lên chôn
  const quo = c.k(0, 0.45), quy = c.k(0.45, 0.6), mo = c.k(0.6, 0.85);
  c.nga(Math.sin(quo * PI * 4) * 0.22 * (1 - quy), { x: Math.sin(quo * PI * 3) * 10 * (1 - quy), y: c.H * 0.2 * quy, sy: 1 - quy * 0.12, mau: '#3a2a20', pha: mo * 0.8, a: 1 - c.k(0.78, 0.86) });
  for (let i = 0; i < 2; i++) { const q = c.k(0.05 + i * 0.18, 0.3 + i * 0.18); if (q > 0 && q < 1) IK.chuVien(c.g, '?', (i ? -8 : 10), c.T - 6 - q * 10, 10, '#e8e0ff'); }
  c.xen([[-c.W * 2, c.san - c.H * 2], [c.W * 2, c.san - c.H * 2], [c.W * 2, c.san + 2], [-c.W * 2, c.san + 2]], () => {
  c.tron('#5a3c28', 0, c.san, c.W * 0.75 * mo, 1, c.H * 0.45 * mo);
  c.tron('#7a5436', -4, c.san - 3, c.W * 0.5 * mo, 1, c.H * 0.34 * mo);
  });
  const bia = c.k(0.82, 0.92); if (bia > 0) { c.o('#0b0816', -6, c.san - c.H * 0.45 - 16 * bia, 12, 18 * bia); c.o('#a8a4b0', -5, c.san - c.H * 0.45 - 15 * bia, 10, 16 * bia); if (bia >= 1) c.net('#3a3848', 1.2, [[0, c.san - c.H * 0.45 - 12], [0, c.san - c.H * 0.45 - 3]]); }
  for (let i = 0; i < 3; i++) { const q = c.k(0.86 + i * 0.02, 1); c.net('#c8c0e0', 0.8, [[-10 + i * 10, c.san - c.H * 0.3], [-10 + i * 10 + Math.sin(q * 8) * 3, c.san - c.H * 0.3 - 20 * q]], (1 - q) * c.k(0.86, 0.88)); }
  c.bui(0.62, 0, c.W * 1.5);
};
R.hacMuc = (c) => { // Hắc Mực: bị hút ngược vào nghiên, loé trắng, còn một giọt mực trong
  const hut = c.k(0.15, 0.65), ny = c.san - 8;
  const nghien = c.k(0.05, 0.15) * c.mo(0.92);
  c.o('#0b0816', -17, c.san - 10, 34, 10, nghien); c.o('#4a3f69', -16, c.san - 9, 32, 8, nghien); c.tron('#05030c', 0, c.san - 8, 11, nghien, 2.6);
  for (let i = 0; i < 10; i++) c.cat(0, i / 10, 1, (i + 1) / 10, { x: Math.sin(i * 0.8 + hut * 16) * 26 * Math.sin(hut * PI) - c.cx * hut, y: (ny - c.T - c.H * (i + 0.5) / 10) * kep(hut * 1.7 - (9 - i) * 0.075), sx: Math.max(0, 1 - kep(hut * 1.6 - (9 - i) * 0.06)), mau: '#05030c', pha: hut, a: 1 - c.k(0.62, 0.66) });
  for (let i = 0; i < 24; i++) { const q = c.k(c.r(i) * 0.4 + 0.1, c.r(i) * 0.4 + 0.35), g0 = c.r(i + 7) * 6.28 + q * 3, l = 70 * (1 - q); if (q > 0 && q < 1) c.tron('#8a70f0', Math.cos(g0) * l, ny + Math.sin(g0) * l * 0.7, 2.2, q); }
  const loe = c.k(0.66, 0.82); if (loe > 0 && loe < 1) { c.tron('#ffffff', 0, ny, 90 * loe, (1 - loe) * 0.85, 60 * loe); c.vong('#c8b8ff', 0, ny, 130 * loe, 90 * loe, 3 * (1 - loe), 1 - loe); }
  const giot = c.k(0.8, 0.92); if (giot > 0) { const y = ny - 30 * (1 - giot * giot); c.da('#8a84f0', [[-3, y], [0, y - 8], [3, y]], c.mo(0.95)); c.tron('#8a84f0', 0, y, 3, c.mo(0.95)); c.vong('#d8d0ff', 0, ny, c.k(0.92, 1) * 14, c.k(0.92, 1) * 4, 1, 1 - c.k(0.92, 1)); }
};

IK.CHET = { quai: Q, trum: R };
IK.taoCanh = taoCanh; IK.chupHinh = chup; // bienhoa.js dùng lại
IK.CHET_Q = Q; IK.CHET_R = R;
IK.DAI_CHET = 0.9; // giây, quái; trùm 2,4 giây
// p: 0 lúc vừa hạ, 1 lúc biến mất
IK.veChet = (g, m, B, p, san) => {
  if (!m.anhChet) m.anhChet = chup(B);
  // tra theo đúng định nghĩa: trường "so" của vài con quái là số viên đạn, không phải số thứ tự
  const bang = m.boss ? IK.TRUM : IK.QUAI, ma = Object.keys(bang).find((k) => bang[k] === m.def);
  const fn = (m.boss ? R : Q)[ma];
  g.save();
  g.translate(Math.round(m.x * 2) / 2, Math.round(m.y * 2) / 2);
  g.scale(m.dir, 1);
  const c = taoCanh(g, m.anhChet, kep(p), Math.max(0, san - m.y));
  if (fn) fn(c); else c.ve({ a: 1 - p });
  g.restore();
};
})();
