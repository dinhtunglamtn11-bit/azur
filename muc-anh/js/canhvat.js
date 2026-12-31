// Hình vẽ tay cho Đình Làng, khuôn mặt hồn và người làng, cảnh 15 ải trên bản đồ.
(() => {
'use strict';
const IK = window.IK, G = IK.G, p = IK.pha;
const toi = (c, k = 0.35) => p(c, '#000000', k);
const sang = (c, k = 0.3) => p(c, '#ffffff', k);
const VIEN = '#0b0816';
const o = (g, c, x, y, w, h) => { g.fillStyle = c; g.fillRect(x, y, w, h); };
const bau = (g, c, x, y, rx, ry, a = 0) => { g.fillStyle = c; g.beginPath(); g.ellipse(x, y, rx, ry, a, 0, 7); g.fill(); };
const tron = (g, c, x, y, r) => bau(g, c, x, y, r, r);
const tg = (g, c, pts) => { g.fillStyle = c; g.beginPath(); pts.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.closePath(); g.fill(); };
const net = (g, c, w, pts) => { g.strokeStyle = c; g.lineWidth = w; g.lineCap = g.lineJoin = 'round'; g.beginPath(); pts.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.stroke(); };
const hop = (g, c, x, y, w, h) => { o(g, VIEN, x - 1, y - 1, w + 2, h + 2); o(g, c, x, y, w, h); o(g, sang(c, 0.22), x, y, w, Math.min(1, h)); o(g, toi(c, 0.3), x, y + h - Math.min(1.2, h), w, Math.min(1.2, h)); };
// mái ngói đình: cong lên ở hai đầu
const mai = (g, x, y, r, cao, mau) => {
  const ve = (c, a, b) => { g.fillStyle = c; g.beginPath(); g.moveTo(x - r - a, y - b - 3); g.quadraticCurveTo(x - r * 0.5, y - 1, x - r * 0.4, y - cao - a); g.lineTo(x + r * 0.4, y - cao - a); g.quadraticCurveTo(x + r * 0.5, y - 1, x + r + a, y - b - 3); g.lineTo(x + r - 2, y + a); g.lineTo(x - r + 2, y + a); g.closePath(); g.fill(); };
  ve(VIEN, 1.2, 2); ve(mau, 0, 2);
  for (let i = -r * 0.7; i <= r * 0.7; i += 4) net(g, toi(mau, 0.3), 0.7, [[x + i * 0.55, y - cao + 2], [x + i, y - 1]]);
  o(g, sang(mau, 0.25), x - r + 3, y - 1.6, r * 2 - 6, 1.4);
  o(g, '#e8c060', x - r * 0.4, y - cao - 1.5, r * 0.8, 2); for (const d of [-1, 1]) tron(g, '#e8c060', x + d * r * 0.4, y - cao - 1.5, 1.8);
};

// ---------- Đình Làng ----------
const D_ = IK.DINH = {
  gieng(g, x, y, gan) {
    bau(g, VIEN, x, y - 1, 18, 3.5);
    hop(g, '#7a7480', x - 13, y - 13, 26, 12);
    for (let j = 0; j < 3; j++) for (let i = 0; i < 5; i++) { const xx = x - 13 + i * 6 - (j % 2) * 3, a = Math.max(xx, x - 13), b = Math.min(xx + 5.4, x + 13); o(g, ['#8a8490', '#6a6470', '#76707c'][(i + j) % 3], a, y - 13 + j * 4, b - a, 3.4); }
    hop(g, '#9a94a0', x - 15, y - 16, 30, 3); bau(g, '#04020a', x, y - 15, 11, 1.6);
    for (const [a, b, r] of [[-10, -4, 2], [8, -2, 2.4], [11, -11, 1.4]]) bau(g, '#4a8a4a', x + a, y + b, r * 1.5, r * 0.8);
    for (const d of [-13, 11]) { hop(g, '#5a3a24', x + d, y - 35, 2.6, 19); net(g, '#8a6038', 0.7, [[x + d + 0.8, y - 34], [x + d + 0.8, y - 18]]); }
    hop(g, '#4a2c1c', x - 15, y - 34, 30, 2.4);
    tron(g, VIEN, x, y - 30, 3.4); tron(g, '#a8783c', x, y - 30, 2.4); net(g, '#3a2414', 0.7, [[x - 2, y - 30], [x + 2, y - 30]]);
    const gau = y - 22 + (gan ? Math.sin(G.t * 3) * 2 : 0);
    net(g, '#d8c090', 0.8, [[x + 2, y - 30], [x + 2, gau]]); tg(g, VIEN, [[x - 3, gau - 1], [x + 7, gau - 1], [x + 5.5, gau + 7], [x - 1.5, gau + 7]]); tg(g, '#8a5a30', [[x - 2, gau], [x + 6, gau], [x + 4.6, gau + 6], [x - 0.6, gau + 6]]); o(g, '#c8a060', x - 1.6, gau + 2, 7.2, 1);
    mai(g, x, y - 35, 21, 10, '#8a3c2c');
    if (gan) for (let i = 0; i < 3; i++) { g.globalAlpha = 1 - ((G.t * 1.4 + i / 3) % 1); tron(g, '#bfe8ff', x - 6 + i * 6, y - 17 - ((G.t * 1.4 + i / 3) % 1) * 9, 1); g.globalAlpha = 1; }
  },
  mieu(g, x, y) {
    hop(g, '#6a6470', x - 22, y - 5, 44, 5); o(g, '#8a8490', x - 18, y - 7, 36, 2);
    hop(g, '#8a4a44', x - 17, y - 34, 34, 27);
    for (let j = 0; j < 6; j++) for (let i = 0; i < 6; i++) o(g, 'rgba(0,0,0,.22)', x - 17 + i * 6 + (j % 2) * 3, y - 34 + j * 4.5, 0.7, 4.5);
    for (const d of [-17, 12]) hop(g, '#b8342c', x + d, y - 34, 5, 27);
    for (const d of [-14.5, 14.5]) for (let i = 0; i < 4; i++) o(g, '#ffd877', x + d - 1.2, y - 30 + i * 5.5, 2.4, 2.8);
    g.fillStyle = VIEN; g.beginPath(); g.moveTo(x - 10, y - 7); g.lineTo(x - 10, y - 19); g.arc(x, y - 19, 10, Math.PI, 0); g.lineTo(x + 10, y - 7); g.fill();
    IK.quang(g, x, y - 16, 20, '120,220,255', 0.7 + Math.sin(G.t * 3) * 0.2);
    const q = y - 18 + Math.sin(G.t * 2) * 2; tg(g, '#80e8ff', [[x, q - 8], [x + 4, q], [x + 3, q + 4], [x - 3, q + 4], [x - 4, q]]); tron(g, '#eaffff', x, q + 1.5, 2.2);
    hop(g, '#b8862c', x - 4, y - 10, 8, 3); for (const d of [-2, 0, 2]) { net(g, '#c84838', 0.6, [[x + d, y - 10], [x + d, y - 15]]); tron(g, '#ffb040', x + d, y - 15, 0.7); }
    mai(g, x, y - 34, 30, 17, '#8a2430');
    hop(g, '#2a1c14', x - 7, y - 39, 14, 6); IK.chuVien(g, '魂', x, y - 34.4, 5.5, '#ffd877');
  },
  trong(g, x, y, lac) {
    for (const d of [-14, 11]) hop(g, '#5a3a24', x + d, y - 33, 3, 33);
    hop(g, '#8a2c24', x - 16, y - 36, 32, 4); for (const d of [-16, 16]) tron(g, '#e8c060', x + d, y - 34, 2.2);
    for (const d of [-7, 7]) net(g, '#d8c090', 0.8, [[x + d, y - 32], [x + d * 0.7 + lac, y - 28]]);
    const cy = y - 17 + lac;
    tron(g, VIEN, x, cy, 13.5); tron(g, '#a82c24', x, cy, 12.4); tron(g, '#e8d8b0', x, cy, 9); tron(g, '#f4e8c8', x - 2, cy - 2, 6);
    for (let i = 0; i < 12; i++) { const a = i * 0.524; tron(g, '#ffd877', x + Math.cos(a) * 10.7, cy + Math.sin(a) * 10.7, 0.9); }
    g.strokeStyle = '#8a2c24'; g.lineWidth = 0.8; g.beginPath(); g.arc(x, cy, 4.5, 0, 7); g.stroke();
    for (let i = 0; i < 8; i++) { const a = i * 0.785; tg(g, '#c0342c', [[x + Math.cos(a - 0.25) * 1.5, cy + Math.sin(a - 0.25) * 1.5], [x + Math.cos(a) * 4, cy + Math.sin(a) * 4], [x + Math.cos(a + 0.25) * 1.5, cy + Math.sin(a + 0.25) * 1.5]]); }
    hop(g, '#4a2c1c', x - 17, y - 3, 34, 3);
    net(g, '#d8a060', 1.6, [[x + 13, y - 4], [x + 21, y - 13]]); tron(g, '#c0342c', x + 21, y - 13, 2.4);
  },
  meo(g, x, y, vuot) {
    const q = Math.sin(G.t * (vuot ? 9 : 2)) * 3, long_ = '#d89850', soc = '#8a5424';
    net(g, VIEN, 4.4, [[x + 8, y - 5], [x + 15, y - 8], [x + 13 + q, y - 19]]); net(g, long_, 2.8, [[x + 8, y - 5], [x + 15, y - 8], [x + 13 + q, y - 19]]); tron(g, '#f4e0c0', x + 13 + q, y - 19, 1.6);
    bau(g, VIEN, x + 1, y - 6, 10, 7); bau(g, long_, x + 1, y - 6, 9, 6); bau(g, '#f4e0c0', x - 1, y - 3.5, 5, 3);
    for (const d of [0, 4, 8]) net(g, soc, 1.3, [[x + d, y - 11.5], [x + d - 1, y - 8]]);
    for (const d of [-5, 3, 7]) bau(g, '#f4e0c0', x + d, y - 1, 2.2, 1.2);
    for (const d of [-10.5, -3.5]) { tg(g, VIEN, [[x + d - 3.2, y - 15], [x + d, y - 23], [x + d + 3.2, y - 15]]); tg(g, long_, [[x + d - 2.2, y - 15], [x + d, y - 21.5], [x + d + 2.2, y - 15]]); tg(g, '#f0a0a8', [[x + d - 1, y - 16], [x + d, y - 19], [x + d + 1, y - 16]]); }
    tron(g, VIEN, x - 7, y - 13, 6.4); tron(g, long_, x - 7, y - 13, 5.4); bau(g, '#f4e0c0', x - 7.6, y - 10.6, 3.4, 2.4);
    for (const d of [-9, -7, -5]) net(g, soc, 0.7, [[x + d, y - 18], [x + d, y - 16]]);
    for (const d of [-9.4, -5]) { if (vuot) net(g, VIEN, 0.8, [[x + d - 1.2, y - 13], [x + d, y - 14], [x + d + 1.2, y - 13]]); else { bau(g, '#d8f060', x + d, y - 13.4, 1.3, 1.5); o(g, VIEN, x + d - 0.3, y - 14.4, 0.6, 2.2); } }
    tg(g, '#d86070', [[x - 8.4, y - 11.4], [x - 6.8, y - 11.4], [x - 7.6, y - 10.4]]);
    for (const d of [-1, 1]) for (const k of [-0.6, 0.8]) net(g, '#fff4e0', 0.35, [[x - 7.6 + d * 2.5, y - 10.6], [x - 7.6 + d * 8, y - 10.6 + k * 2]]);
    o(g, '#c0342c', x - 10, y - 8.6, 6, 1.4); tron(g, '#e8c547', x - 7, y - 6.8, 1.4);
  },
  cong(g, x, y) {
    for (const d of [-25, 15]) { hop(g, '#8a7868', x + d, y - 6, 10, 6); hop(g, '#8a4a30', x + d + 2, y - 54, 6, 48); net(g, '#b8704c', 0.8, [[x + d + 3.4, y - 52], [x + d + 3.4, y - 8]]); hop(g, '#b8342c', x + d + 1, y - 44, 8, 26); for (let i = 0; i < 4; i++) IK.chuVien(g, '福祿壽安'[i], x + d + 5, y - 37.5 + i * 6, 5, '#ffd877'); }
    hop(g, '#6a3424', x - 22, y - 53, 44, 7); for (let i = -18; i <= 14; i += 8) o(g, '#e8c060', x + i, y - 51, 4, 3);
    mai(g, x, y - 53, 34, 17, '#8a2430');
    hop(g, '#2a1c14', x - 9, y - 49, 18, 11); o(g, '#e8c060', x - 8, y - 48, 16, 0.8); IK.chuVien(g, '亭', x, y - 40, 9, '#ffd877');
    for (const d of [-13, 13]) { const l = Math.sin(G.t * 2 + d) * 1.2; net(g, VIEN, 0.6, [[x + d, y - 46], [x + d + l, y - 37]]); IK.quang(g, x + d + l, y - 33, 14, '255,130,60', 0.55); bau(g, VIEN, x + d + l, y - 33, 4.4, 5); bau(g, '#d8453a', x + d + l, y - 33, 3.4, 4); o(g, '#e8c060', x + d + l - 2, y - 38, 4, 1.4); o(g, '#e8c060', x + d + l - 2, y - 29, 4, 1.4); o(g, '#ffd877', x + d + l - 0.5, y - 27.6, 1, 3.6); }
  },
  ghe(g, x, y) {
    for (const d of [-13, 9]) { hop(g, '#6a6670', x + d, y - 7, 5, 7); o(g, '#4a4650', x + d + 2, y - 6, 1, 5); }
    hop(g, '#9a96a0', x - 17, y - 10, 34, 3.4);
    for (let i = -14; i < 16; i += 6) net(g, '#6a6670', 0.5, [[x + i, y - 9], [x + i + 2, y - 7.4]]);
    bau(g, '#5a9a58', x - 12, y - 10, 4, 1.2); bau(g, '#c8963c', x + 8, y - 10.6, 2.6, 1.2, -0.3);
  },
  ga(g, c, yy, mo) {
    const h = c.h, x = c.x, m = c.mau;
    for (const d of [-2.2, 2.2]) { net(g, '#e8a030', 1, [[x + d, yy - 3], [x + d, yy]]); net(g, '#e8a030', 0.8, [[x + d - 1.6, yy], [x + d + 1.6, yy]]); }
    for (const [a, b, col] of [[-13, -15, toi(m, 0.3)], [-12, -10, m], [-9, -17, sang(m, 0.2)]]) tg(g, col, [[x - h * 3, yy - 9], [x + h * a, yy + b], [x - h * 5, yy - 4]]);
    bau(g, VIEN, x, yy - 6.5, 7.6, 5.8); bau(g, m, x, yy - 6.5, 6.6, 4.8); bau(g, toi(m, 0.25), x - h, yy - 6, 4, 2.6, h * 0.3); bau(g, sang(m, 0.25), x + h * 2, yy - 8.6, 2.6, 1.6);
    for (let i = 0; i < 3; i++) net(g, toi(m, 0.45), 0.5, [[x - h * (i * 2 - 1), yy - 7], [x - h * (i * 2 + 1), yy - 4.6]]);
    const hx = x + h * 6.4, hy = yy - (mo ? 4 : 11.5);
    net(g, VIEN, 4.6, [[x + h * 4, yy - 8], [hx, hy]]); net(g, m, 3.2, [[x + h * 4, yy - 8], [hx, hy]]);
    tron(g, VIEN, hx, hy, 3.8); tron(g, m, hx, hy, 2.9);
    for (const [a, b] of [[-1.4, -3.2], [0.2, -3.9], [1.7, -3]]) tron(g, '#d8354a', hx + h * a, hy + b, 1.2);
    tg(g, '#e8a030', [[hx + h * 2.2, hy - 1.2], [hx + h * 5.6, hy + 0.4], [hx + h * 2.2, hy + 1.6]]); bau(g, '#d8354a', hx + h * 1.8, hy + 2.8, 0.9, 1.6); tron(g, VIEN, hx + h * 0.9, hy - 0.6, 0.8);
  },
};
IK.DECO.gieng.ve = (g, d) => D_.gieng(g, d.x, d.y, d.k > 0.3);

// ---------- đồ riêng của người làng, vẽ đè lên dáng ----------
IK.NGUOI_LANG = {
  hangNuoc: { to: 1.08 }, laiBuon: { to: 1.15 }, thoRen: { to: 1.25 }, ongDo: { to: 1.12 },
};
IK.doLang = (g, id, x, y, huong) => {
  g.save(); g.translate(x, y); g.scale(huong * IK.NGUOI_LANG[id].to, IK.NGUOI_LANG[id].to);
  if (id === 'hangNuoc') { tg(g, '#e9e2cf', [[-1, -15], [6, -15], [7.5, -4], [-2, -4]]); for (const a of [1, 4]) net(g, '#c8bfa8', 0.6, [[a, -14], [a + 0.4, -5]]); o(g, '#8a3458', -3, -16, 10, 1.6); tg(g, '#4a1c34', [[-5, -29], [-11, -25], [-7, -23]]); tron(g, '#ffd877', 3, -22.5, 0.9); }
  if (id === 'laiBuon') { bau(g, VIEN, -9, -18, 6.4, 8); bau(g, '#a8844c', -9, -18, 5.4, 7); for (let i = -23; i < -11; i += 3) net(g, '#7a5c30', 0.7, [[-13.5, i], [-4.5, i + 1.4]]); tron(g, '#d8453a', -10, -27, 2.4); tron(g, '#3fbf8f', -6.5, -26.5, 2); net(g, '#3a2414', 1.2, [[0, -23], [3, -21.6], [6.5, -23]]); bau(g, '#e8c547', 4, -13, 2, 2.4); }
  if (id === 'thoRen') { tg(g, VIEN, [[-2.5, -20], [6, -20], [8, -3], [-4, -3]]); tg(g, '#8a5a30', [[-1.5, -19], [5, -19], [7, -4], [-3, -4]]); net(g, '#5a3818', 0.8, [[-1, -19], [-3, -23]]); o(g, '#5a3818', 0, -12, 4, 4); for (const a of [0, 4]) tron(g, '#c8c4d8', a, -17, 0.7); net(g, '#e8c0a0', 1, [[1, -23.5], [4, -23.5]]); bau(g, '#2a1a10', 3.4, -21, 3, 1.8); }
  if (id === 'ongDo') { tg(g, VIEN, [[0, -23], [7, -23], [5.5, -12], [2.5, -9]]); tg(g, '#f0f0f8', [[1, -22.5], [6, -22.5], [4.8, -13], [3, -10.5]]); net(g, '#c8c8d8', 0.5, [[3, -21], [3.4, -13]]); net(g, '#f0f0f8', 1, [[1, -23.5], [-1, -20]]); net(g, '#f0f0f8', 1, [[6, -23.5], [8, -20.5]]); hop(g, '#e9e2cf', -10, -17, 7, 3); o(g, '#c0342c', -7.5, -17, 1.6, 3); }
  g.restore();
};

// ---------- khuôn mặt (khung 40 x 40) ----------
const mat = (g, s) => {
  const da = s.da, toc = s.toc, khan = s.khan, ao = s.ao, nu = s.mu === 'nu' || s.nu;
  // tóc sau, vai áo
  if (nu) { bau(g, toc, 20, 23, 12.5, 15); }
  if (s.mu === 'trumDau') bau(g, toi(ao, 0.2), 20, 20, 15, 17);
  tg(g, VIEN, [[2, 41], [7, 32], [15, 29], [25, 29], [33, 32], [38, 41]]); tg(g, s.tran ? da : ao, [[4, 40], [8, 33], [15, 30], [25, 30], [32, 33], [36, 40]]);
  if (s.tran) { tg(g, ao, [[4, 40], [8, 33], [12, 32], [18, 40]]); net(g, toi(da, 0.3), 0.8, [[21, 34], [21, 40]]); }
  else { net(g, s.vien, 1.6, [[14, 30], [21, 38], [26, 30]]); net(g, toi(ao, 0.3), 1, [[21, 38], [21, 41]]); }
  // cổ, mặt, tai
  o(g, toi(da, 0.22), 16.5, 25, 7, 7);
  for (const x of [10.6, 29.4]) { tron(g, VIEN, x, 19, 3.2); tron(g, da, x, 19, 2.3); }
  bau(g, VIEN, 20, 18.5, 10.6, 11.6); bau(g, da, 20, 18.5, 9.6, 10.6); bau(g, sang(da, 0.16), 17, 15, 5, 5); bau(g, toi(da, 0.14), 20, 26, 6.5, 2.4);
  // tóc trước
  g.fillStyle = toc; g.beginPath(); g.moveTo(10.4, 18); g.bezierCurveTo(9, 3, 31, 3, 29.6, 18); g.quadraticCurveTo(27, 11, 22, 11.5); g.quadraticCurveTo(15, 12, 10.4, 18); g.fill();
  // mắt, mày, mũi, miệng
  const nhan = s.gia ? '#c8c8d4' : toc;
  for (const x of [16, 24]) { net(g, nhan, nu ? 1 : 1.7, [[x - 2.6, nu ? 15.6 : 16], [x + 2.6, nu ? 15 : x < 20 ? 15.4 : 14.8]]); bau(g, '#f4f0e8', x, 19, 2.3, 1.6); tron(g, '#1a1020', x + 0.4, 19, 1.3); tron(g, '#ffffff', x + 0.9, 18.5, 0.45); if (nu) net(g, '#1a1020', 0.7, [[x - 2.4, 18], [x, 17.2], [x + 2.4, 18]]); }
  net(g, toi(da, 0.3), 1, [[20.5, 19], [21.4, 23], [19.6, 23.4]]);
  net(g, nu ? '#c0303c' : toi(da, 0.5), nu ? 1.8 : 1.2, [[17.2, 26], [20, 26.6], [22.8, 26]]);
  if (nu) for (const x of [13.5, 26.5]) bau(g, 'rgba(232,96,112,.35)', x, 22.5, 2.4, 1.6);
  if (s.rau) { tg(g, s.gia ? '#eeeef6' : toc, [[14.5, 25], [20, 24.2], [25.5, 25], [23, 32], [20, 36], [17, 32]]); net(g, s.gia ? '#c8c8d8' : toi(toc, 0.2), 0.7, [[20, 27], [20, 34]]); net(g, toi(da, 0.55), 1, [[18, 26], [22, 26]]); }
  if (s.ria) net(g, toc, 1.6, [[15, 26], [20, 24.6], [25, 26]]);
  if (s.sot) net(g, toi(da, 0.35), 0.8, [[26, 12], [28, 17]]);
  // mũ, khăn
  const M = {
    bui() { tron(g, VIEN, 20, 4.5, 4.8); tron(g, toc, 20, 4.5, 3.8); o(g, khan, 15.5, 6.4, 9, 2.4); net(g, khan, 1.8, [[24, 8], [31, 12], [32, 17]]); },
    giap() { tg(g, VIEN, [[8, 16], [10, 6], [20, 1], [30, 6], [32, 16], [20, 11]]); tg(g, ao, [[9.5, 14], [11, 7], [20, 2.5], [29, 7], [30.5, 14], [20, 10]]); net(g, s.vien, 1.6, [[9.5, 14], [20, 10], [30.5, 14]]); tg(g, khan, [[18, 3], [20, -1], [23, 3]]); tron(g, '#ffd877', 20, 7, 2); },
    nonSat() { tg(g, VIEN, [[6, 15], [12, 4], [20, 2], [28, 4], [34, 15]]); tg(g, '#8a8698', [[8, 14], [13, 5], [20, 3], [27, 5], [32, 14]]); o(g, '#c8c4d8', 8, 12.4, 24, 2); o(g, khan, 18.5, -1, 3, 5); for (const x of [12, 20, 28]) tron(g, '#e8e4f0', x, 9.5, 1); },
    mien() { tg(g, VIEN, [[9, 13], [8, 2], [15, 7], [20, 0], [25, 7], [32, 2], [31, 13]]); tg(g, '#e8c030', [[10, 12], [9.6, 4.5], [15, 9], [20, 2], [25, 9], [30.4, 4.5], [30, 12]]); o(g, '#b8862c', 10, 10, 20, 2.6); tron(g, khan, 20, 8.4, 2); for (const x of [13, 27]) tron(g, '#3aa0ff', x, 10, 1.1); for (const x of [11, 29]) for (let i = 0; i < 3; i++) tron(g, '#ffd877', x, 15 + i * 3, 0.9); },
    khanQuan() { tg(g, VIEN, [[9, 15], [10, 7], [20, 4], [30, 7], [31, 15], [20, 11.6]]); tg(g, khan, [[10, 13.6], [11, 8], [20, 5], [29, 8], [30, 13.6], [20, 10.6]]); net(g, sang(khan, 0.3), 0.8, [[12, 10], [20, 7.6], [28, 10]]); net(g, khan, 2.6, [[29.5, 12], [34, 15], [33, 21]]); net(g, toi(khan, 0.3), 1.4, [[29.5, 12], [35, 12], [37, 16]]); },
    nonLa() { tg(g, VIEN, [[2, 15.4], [20, -0.6], [38, 15.4], [20, 12.4]]); tg(g, '#e0c884', [[4, 14.4], [20, 0.8], [36, 14.4], [20, 11.4]]); for (const x of [8, 14, 20, 26, 32]) net(g, '#a88c50', 0.5, [[20, 1], [x, 13]]); net(g, '#a88c50', 0.6, [[10, 10], [20, 8], [30, 10]]); for (const d of [-1, 1]) net(g, khan, 1, [[20 + d * 10, 13], [20 + d * 7, 24], [20, 30]]); },
    trumDau() { g.fillStyle = ao; g.beginPath(); g.moveTo(7, 24); g.bezierCurveTo(3, -4, 37, -4, 33, 24); g.quadraticCurveTo(31, 9, 20, 9); g.quadraticCurveTo(9, 9, 7, 24); g.fill(); net(g, s.vien, 1, [[9.5, 19], [13, 10.5], [20, 9], [27, 10.5], [30.5, 19]]); tg(g, toi(ao, 0.1), [[11, 22], [29, 22], [27, 30], [20, 32], [13, 30]]); net(g, s.vien, 0.7, [[11, 22], [29, 22]]); },
    nu() { bau(g, VIEN, 20, 4.5, 7.5, 4.6); bau(g, toc, 20, 4.5, 6.5, 3.6); o(g, khan, 12, 8.4, 16, 2.2); tron(g, '#e8403a', 20, 9.4, 1.8); net(g, khan, 1.4, [[14, 6], [9, 2]]); for (const x of [9, 31]) { tron(g, khan, x, 22.5, 1.4); net(g, khan, 0.8, [[x, 23.5], [x, 27]]); } },
    khanVan() { tg(g, VIEN, [[8.6, 14], [10, 5.5], [20, 2.6], [30, 5.5], [31.4, 14], [20, 10.4]]); tg(g, khan, [[9.6, 12.6], [11, 6.4], [20, 3.6], [29, 6.4], [30.4, 12.6], [20, 9.4]]); for (const y of [6.4, 8.8]) net(g, toi(khan, 0.35), 0.7, [[10.6, y + 2], [20, y - 1], [29.4, y + 2]]); },
  };
  M[s.mu]?.();
};
// nét riêng của từng hồn và từng người làng, thêm vào màu có sẵn
const RIENG = { phuDong: { sot: true }, thachSanh: { ria: true }, truongChi: {}, chuDao: { rau: true }, anTiem: { rau: true }, baTrieu: { nu: true }, chuCuoi: { ria: true }, but: {} };
const LANG = {
  hangNuoc: { ao: '#7a3a58', khan: '#b86a8a', toc: '#4a4048', da: '#dcaa84', vien: '#e9e2cf', mu: 'khanVan', nu: true },
  laiBuon: { ao: '#8a6a28', khan: '#d8a040', toc: '#1c1410', da: '#d09868', vien: '#e9e2cf', mu: 'nonLa', ria: true },
  thoRen: { ao: '#5a3428', khan: '#c8603c', toc: '#140c0c', da: '#b87c58', vien: '#e0b080', mu: 'khanQuan', ria: true, sot: true, tran: true },
  ongDo: { ao: '#26305a', khan: '#2a2a44', toc: '#c8c4d0', da: '#e0b898', vien: '#e9e2cf', mu: 'khanVan', rau: true, gia: true },
};
IK.matHon = (h) => ({ ...h.skin, ...RIENG[h.id] });
IK.MAT_LANG = LANG;
const nho = new Map(); // vẽ một lần rồi dùng lại
IK.anhMat = (khoa, s) => {
  let c = nho.get(khoa);
  if (!c) { c = document.createElement('canvas'); c.width = c.height = 160; const g = c.getContext('2d'); g.scale(4, 4); mat(g, s); nho.set(khoa, c); }
  return c;
};
// vẽ mặt gọn trong ô tròn trên màn chơi
IK.veMatTron = (g, h, x, y, r) => {
  g.save(); g.beginPath(); g.arc(x, y, r, 0, 7); g.clip();
  g.fillStyle = p(h.mau, '#000000', 0.55); g.fillRect(x - r, y - r, r * 2, r * 2);
  g.imageSmoothingEnabled = true; g.drawImage(IK.anhMat(h.id, IK.matHon(h)), x - r * 1.28, y - r * 1.2, r * 2.56, r * 2.56);
  g.restore();
};
// chân dung để gắn vào bảng
const the = (nguon, cls, ten) => { const c = document.createElement('canvas'); c.width = c.height = 160; c.className = cls; c.getContext('2d').drawImage(nguon, 0, 0); c.setAttribute('role', 'img'); c.setAttribute('aria-label', ten); return c; };
IK.chanDungLang = (id, ten) => the(IK.anhMat('lang_' + id, LANG[id]), 'chanDung', ten);
IK.chanDungHon = (h) => the(IK.anhMat(h.id, IK.matHon(h)), 'chanDung nho', h.ten);

// ---------- cảnh 15 ải (khung 120 x 40) ----------
const troi = (g, a, b) => { const gr = g.createLinearGradient(0, 0, 0, 40); gr.addColorStop(0, a); gr.addColorStop(1, b); g.fillStyle = gr; g.fillRect(0, 0, 120, 40); };
const trang = (g, x, y, r, c = '#fff0cc') => { g.globalAlpha = 0.25; tron(g, c, x, y, r * 1.8); g.globalAlpha = 1; tron(g, c, x, y, r); };
const doi = (g, c, y, pts) => { // đồi có viền sáng, rặng cây xa và vân sườn núi
  const d = [[0, y], ...pts, [120, y]];
  tg(g, c, [[0, 40], ...d, [120, 40]]); net(g, sang(c, 0.22), 0.5, d);
  for (let i = 0; i < d.length - 1; i++) { const [x0, y0] = d[i], [x1, y1] = d[i + 1]; for (let k = 0.15; k < 1; k += 0.17) { const x = x0 + (x1 - x0) * k, yy = y0 + (y1 - y0) * k; tg(g, toi(c, 0.18), [[x - 1.4, yy + 2.6], [x, yy - 1.2 - (x % 3) * 0.3], [x + 1.4, yy + 2.6]]); } net(g, toi(c, 0.2), 0.6, [[x1, y1 + 1], [x1 - 3, y1 + 9]]); }
};
const cay = (g, x, y, h, than, la) => { // thân thuôn, cành, tán nhiều lớp lá
  tg(g, than, [[x - 2.4, y], [x - 0.8, y - 3], [x - 0.6, y - h], [x + 0.6, y - h], [x + 0.9, y - 3], [x + 2.6, y]]);
  for (const d of [-1, 1]) net(g, than, 0.7, [[x, y - h * 0.55], [x + d * 4, y - h * 0.8 - (d > 0 ? 1 : 0)]]);
  net(g, sang(than, 0.25), 0.35, [[x - 0.3, y - 2], [x - 0.2, y - h * 0.8]]);
  const k = Math.min(1, h / 18), tan = [[-5.5, 3.5, 4.2], [5.5, 2.5, 4.4], [-2, -0.5, 5], [2.5, -2, 4.6], [0, 3, 4.4]];
  for (const [a, b, r] of tan) tron(g, toi(la, 0.35), x + a * k, y - h + b * k + 0.7, r * k + 0.5);
  for (const [a, b, r] of tan) tron(g, la, x + a * k, y - h + b * k, r * k);
  for (let i = 0; i < 26; i++) { const a = i * 2.4 + x, r = ((i * 7) % 11) * 0.72 * k; bau(g, i % 3 ? sang(la, 0.18) : toi(la, 0.2), x + Math.cos(a) * r, y - h + Math.sin(a) * r * 0.65 + 0.5, 1.1 * k, 0.55 * k, a); }
};
const nha = (g, x, y, w, c, m) => { // nhà tranh: vách, cột, cửa, cửa sổ, mái lợp
  o(g, c, x - w / 2, y - 9, w, 9); o(g, toi(c, 0.3), x - w / 2, y - 9, w, 2);
  for (const d of [-w / 2, w / 2 - 1, -4, 3]) o(g, toi(c, 0.45), x + d, y - 8, 1, 8);
  o(g, '#0b0816', x - 2.5, y - 6, 5, 6); o(g, '#ffc060', x - 1.6, y - 5, 1.4, 5);
  for (const d of [-w / 2 + 2.5, w / 2 - 5.5]) { o(g, '#0b0816', x + d, y - 6, 3, 3); o(g, '#ffd080', x + d + 0.4, y - 5.6, 2.2, 2.2); net(g, '#0b0816', 0.35, [[x + d + 1.5, y - 6], [x + d + 1.5, y - 3]]); }
  tg(g, m, [[x - w / 2 - 3.5, y - 8], [x - w / 4, y - 16.5], [x + w / 4, y - 16.5], [x + w / 2 + 3.5, y - 8]]);
  for (let i = 0; i <= 12; i++) { const t = i / 12; net(g, i % 2 ? toi(m, 0.3) : sang(m, 0.18), 0.45, [[x - w / 4 + t * w / 2, y - 16], [x - w / 2 - 2.5 + t * (w + 5), y - 8.4]]); }
  net(g, sang(m, 0.35), 1, [[x - w / 4, y - 16.5], [x + w / 4, y - 16.5]]); net(g, toi(m, 0.4), 0.7, [[x - w / 2 - 3.5, y - 8], [x + w / 2 + 3.5, y - 8]]);
};
const song = (g, c, c2, y) => { // nước đậm dần, sóng cong và ánh lấp lánh
  const gr = g.createLinearGradient(0, y, 0, 40); gr.addColorStop(0, sang(c, 0.2)); gr.addColorStop(1, toi(c, 0.3)); o(g, gr, 0, y, 120, 40 - y); o(g, c2, 0, y, 120, 0.5);
  for (let j = y + 2.5; j < 40; j += 3) for (let i = (j * 5) % 13; i < 120; i += 14) { g.strokeStyle = c2; g.lineWidth = 0.55; g.beginPath(); g.moveTo(i, j); g.quadraticCurveTo(i + 3, j - 1.3, i + 6, j); g.stroke(); o(g, 'rgba(255,255,255,.4)', i + 9, j + 1, 1.2, 0.35); }
};
const dat = (g, c, c2) => { // đất có cỏ, sỏi
  o(g, c, 0, 34, 120, 6); o(g, c2, 0, 34, 120, 1.4);
  for (let i = 0; i < 60; i++) { const x = (i * 37) % 120; net(g, i % 2 ? sang(c2, 0.2) : c2, 0.45, [[x, 34.6], [x + (i % 3) - 1, 32.4 + (i % 4) * 0.4]]); }
  for (let i = 0; i < 24; i++) bau(g, i % 2 ? sang(c, 0.2) : toi(c, 0.3), (i * 53) % 118 + 1, 36.5 + (i * 7) % 3, 1.1, 0.6);
};
const sao = (g, n) => { for (let i = 0; i < n; i++) o(g, 'rgba(255,255,255,.7)', (i * 47) % 118, (i * 13) % 17, 0.9, 0.9); };
const CANH = IK.CANH_VE = [
  (g) => { troi(g, '#16304a', '#2f6a5a'); trang(g, 98, 9, 5); doi(g, '#1c4038', 26, [[30, 16], [60, 25], [90, 17]]); for (const [x, h] of [[12, 20], [34, 26], [70, 22], [108, 24]]) cay(g, x, 36, h, '#3a2414', '#2a7a44'); for (const x of [52, 88]) cay(g, x, 36, 12, '#3a2414', '#4a9a50'); dat(g, '#3a2c1c', '#4a8a3c'); },
  (g) => { troi(g, '#2a1c3c', '#8a5a54'); trang(g, 20, 10, 5, '#ffd8a0'); doi(g, '#3a2838', 28, [[40, 20], [80, 27]]); nha(g, 30, 34, 20, '#6a4a34', '#8a7038'); nha(g, 66, 34, 24, '#5a3a2c', '#7a5c30'); net(g, '#3a2414', 1.4, [[94, 34], [96, 18]]); for (const d of [-1, 1]) net(g, '#3a2414', 1, [[96, 22], [96 + d * 8, 16]]); nha(g, 108, 34, 14, '#4a3028', '#6a4c28'); dat(g, '#4a3424', '#8a6a3c'); },
  (g) => { troi(g, '#3c2c48', '#d88a50'); trang(g, 60, 22, 7, '#ffcf80'); doi(g, '#5a3c4c', 30, [[22, 8], [44, 28], [78, 24], [98, 6]]); doi(g, '#3a2834', 32, [[30, 24], [62, 34], [92, 22]]); net(g, '#d8b070', 1.4, [[0, 37], [40, 35], [60, 38], [120, 34]]); for (const x of [14, 104]) cay(g, x, 37, 9, '#2a1810', '#6a4a2c'); },
  (g) => { troi(g, '#2c4a7c', '#a8c8e0'); tg(g, '#4a4660', [[0, 0], [20, 4], [26, 16], [18, 26], [24, 40], [0, 40]]); tg(g, '#5a5674', [[120, 6], [96, 10], [88, 22], [98, 30], [92, 40], [120, 40]]); for (const [x, y] of [[8, 10], [12, 24], [108, 18], [100, 34]]) net(g, '#2c2a44', 0.8, [[x, y], [x + 8, y + 3]]); for (const [x, y, k] of [[58, 12, 1.6], [74, 22, 0.8]]) net(g, '#2a1810', 1.4 * k, [[x - 9 * k, y - 3 * k], [x, y + k], [x + 9 * k, y - 3 * k]]); for (const [x, y] of [[34, 34], [66, 31]]) bau(g, '#e8f0f8', x, y, 17, 4); },
  (g) => { troi(g, '#10242c', '#3c6a50'); trang(g, 92, 10, 5, '#d8ffc8'); song(g, '#1c3c30', '#4a8a64', 28); for (const x of [8, 14, 20, 98, 106, 112]) { net(g, '#5a7a3c', 1, [[x, 34], [x + 1, 19]]); bau(g, '#6a4028', x + 1, 19, 1.3, 3.4); } for (const x of [42, 66, 80]) bau(g, '#3a8a48', x, 33, 7, 2); tg(g, '#ff9ac0', [[40, 32], [42, 27], [45, 32]]); for (const [x, y] of [[36, 16], [58, 21], [74, 13]]) { g.globalAlpha = 0.4; tron(g, '#a0ffc0', x, y, 3); g.globalAlpha = 1; tron(g, '#e0ffe8', x, y, 1.2); } },
  (g) => { troi(g, '#0c1030', '#243a68'); sao(g, 18); trang(g, 26, 10, 6); doi(g, '#141c38', 24, [[40, 18], [70, 25], [100, 19]]); song(g, '#14305c', '#4a70b0', 26); for (let i = 0; i < 4; i++) o(g, 'rgba(255,240,200,.6)', 22 + i, 28 + i * 3, 9 - i * 2, 1); tg(g, '#5a3a24', [[60, 29], [92, 29], [86, 34], [66, 34]]); net(g, '#8a6038', 1, [[72, 29], [72, 17]]); tg(g, '#d8c090', [[73, 17], [84, 26], [73, 26]]); },
  (g) => { troi(g, '#24486c', '#88c0d0'); trang(g, 100, 11, 6, '#fff4d0'); for (const [x, y] of [[18, 8], [52, 12]]) { bau(g, '#e8f4f8', x, y, 12, 3); bau(g, '#e8f4f8', x + 6, y - 2, 7, 3); } song(g, '#1c6080', '#a0e0e8', 22); for (const [x, y] of [[10, 30], [44, 33], [78, 29], [106, 34]]) { g.strokeStyle = '#e8ffff'; g.lineWidth = 1.4; g.beginPath(); g.arc(x, y, 7, 3.6, 5.8); g.stroke(); } tg(g, '#4a4660', [[62, 24], [70, 14], [76, 19], [82, 24]]); },
  (g) => { troi(g, '#141028', '#4a4478'); doi(g, '#2a2850', 34, [[30, 22], [58, 4], [70, 9], [96, 26]]); doi(g, '#1c1c38', 34, [[18, 28], [44, 22], [88, 34]]); for (let i = 0; i < 34; i++) { const x = (i * 29) % 124, y = (i * 11) % 34; net(g, 'rgba(180,220,255,.55)', 0.6, [[x, y], [x - 2, y + 6]]); } net(g, '#fff8a0', 1.6, [[94, 0], [88, 10], [96, 12], [86, 24]]); dat(g, '#1c1c2c', '#4a5a7a'); },
  (g) => { troi(g, '#3c1420', '#c86438'); trang(g, 34, 14, 7, '#ff9a60'); doi(g, '#5a2828', 30, [[36, 22], [76, 29]]); for (const [x, y] of [[14, 36], [46, 34], [100, 35]]) { net(g, '#2a1810', 1.2, [[x, y], [x + 5, y - 22]]); tg(g, '#e8e0f0', [[x + 4, y - 20], [x + 6, y - 26], [x + 7, y - 19]]); } for (const [x, c] of [[68, '#c0342c'], [86, '#e8a030']]) { net(g, '#2a1810', 1.2, [[x, 36], [x, 10]]); tg(g, c, [[x, 10], [x + 14, 13], [x + 9, 16], [x + 14, 20], [x, 18]]); } dat(g, '#3a1c18', '#8a4a2c'); },
  (g) => { troi(g, '#1c2450', '#c89060'); trang(g, 100, 10, 5); for (let i = 0; i < 3; i++) { const y = 36 - i * 7, x = 14 + i * 14; o(g, ['#8a6a48', '#7a5c40', '#6a5038'][i], x, y - 7, 120 - x * 2, 7); for (let k = x; k < 118 - x; k += 7) o(g, '#8a6a48', k, y - 9.4, 4, 2.6); } nha(g, 60, 15, 22, '#8a2c24', '#3a4a5c'); o(g, '#1a1020', 54, 28, 12, 8); dat(g, '#3a2c1c', '#8a7038'); },
  (g) => { troi(g, '#0c0814', '#241c34'); for (let x = 2; x < 120; x += 11) tg(g, '#3a3450', [[x, 0], [x + 8, 0], [x + 4, 6 + (x % 13)]]); for (let x = 8; x < 120; x += 17) tg(g, '#2c2844', [[x - 6, 40], [x, 30 - (x % 7)], [x + 6, 40]]); for (const [x, y, k] of [[30, 30, 1], [78, 28, 1.4], [102, 32, 0.8]]) { g.globalAlpha = 0.3; tron(g, '#60e8c0', x, y - 4 * k, 8 * k); g.globalAlpha = 1; tg(g, '#80ffd8', [[x - 3 * k, y], [x, y - 10 * k], [x + 3 * k, y]]); } dat(g, '#1c1828', '#4a4464'); },
  (g) => { troi(g, '#141a2c', '#3c5448'); trang(g, 88, 11, 6, '#e8ffd8'); doi(g, '#1c2c28', 30, [[50, 23], [90, 30]]); for (const [x, h] of [[18, 12], [36, 9], [58, 13], [106, 10]]) { o(g, '#7a7884', x - 5, 34 - h, 10, h); tron(g, '#7a7884', x, 34 - h, 5); net(g, '#3a3844', 0.8, [[x, 32 - h], [x, 37 - h]]); } net(g, '#1a1810', 2, [[74, 34], [76, 16], [70, 9]]); net(g, '#1a1810', 1.2, [[76, 19], [84, 12]]); for (const x of [28, 48, 96]) { g.globalAlpha = 0.6; tron(g, '#90ffc0', x, 22, 1.6); g.globalAlpha = 1; } dat(g, '#24201c', '#4a5a34'); },
  (g) => { troi(g, '#1c0c24', '#6a2838'); sao(g, 6); song(g, '#4a1020', '#c84850', 28); g.strokeStyle = '#8a8490'; g.lineWidth = 4; g.beginPath(); g.moveTo(4, 30); g.quadraticCurveTo(60, 8, 116, 30); g.stroke(); for (let x = 14; x < 112; x += 10) { const y = 30 - 22 * (1 - ((x - 60) / 56) ** 2) / 2; net(g, '#c8c4d0', 0.9, [[x, y - 2], [x, y - 8]]); } for (const x of [30, 90]) o(g, '#5a5460', x - 3, 24, 6, 14); for (const x of [10, 20, 102, 112]) { net(g, '#3a8a3c', 0.7, [[x, 34], [x, 27]]); for (const d of [-3, 0, 3]) net(g, '#ff4a48', 0.9, [[x, 27], [x + d, 23]]); } },
  (g) => { troi(g, '#24081c', '#a83424'); trang(g, 60, 8, 6, '#ff8a50'); o(g, '#3a1c24', 24, 20, 72, 16); tg(g, '#5a1420', [[14, 21], [32, 11], [88, 11], [106, 21]]); tg(g, '#8a2430', [[34, 12], [46, 4], [74, 4], [86, 12]]); for (let x = 30; x < 92; x += 14) o(g, '#c0342c', x, 21, 4, 15); o(g, '#0b0816', 53, 24, 14, 12); o(g, '#ffb040', 56, 30, 8, 6); for (const x of [10, 110]) { o(g, '#3a2414', x - 2, 26, 4, 10); tg(g, '#ff7a28', [[x - 4, 26], [x, 15], [x + 4, 26]]); tg(g, '#ffd040', [[x - 2, 26], [x, 20], [x + 2, 26]]); } dat(g, '#2a0c14', '#8a3428'); },
  (g) => { troi(g, '#0c0824', '#342a70'); sao(g, 14); bau(g, '#0b0816', 60, 33, 56, 8); bau(g, '#4a4464', 60, 31, 52, 7); bau(g, '#140a30', 60, 30, 40, 4.6); for (const [x, y, r] of [[34, 14, 5], [60, 8, 7], [86, 16, 4]]) { tg(g, '#140a30', [[x, y - r * 1.8], [x + r, y], [x, y + r], [x - r, y]]); tron(g, '#8a70f0', x, y - 1, r * 0.3); } for (const [x, y, a] of [[14, 12, -0.4], [106, 9, 0.5], [100, 24, -0.2]]) { g.save(); g.translate(x, y); g.rotate(a); o(g, '#f4eeda', -5, -4, 10, 8); o(g, '#3a2c70', -3, -1.6, 6, 0.8); o(g, '#3a2c70', -3, 0.8, 5, 0.8); g.restore(); } },
];
IK.CV = { troi, trang, doi, cay, nha, song, dat, sao, tg, net, o, tron, bau, sang, toi };
IK.anhCanh = (so, mo = true) => {
  const c = document.createElement('canvas'); c.width = 720; c.height = 240; c.className = 'canhAi' + (mo ? '' : ' khoa'); c.setAttribute('aria-hidden', 'true');
  const g = c.getContext('2d'); g.scale(6, 6); CANH[so - 1](g); IK.themCanh?.(g, so);
  return c;
};

const css = document.createElement('style');
css.textContent = '.chanDung{width:72px;height:72px;display:block;margin:0 auto 6px;border-radius:50%;border:2px solid #d8ac5c;background:#2c2448}'
  + '.chanDung.nho{width:44px;height:44px;margin:2px auto}.oChuoi canvas.hinh{display:block;margin:2px auto}'
  + '.canhAi{display:block;width:100%;height:auto;border-radius:6px;margin-bottom:4px}.canhAi.khoa{filter:grayscale(1) brightness(.45)}';
document.head.append(css);
})();
