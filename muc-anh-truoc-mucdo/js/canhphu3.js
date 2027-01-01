// Đợt vẽ nốt: tranh Đông Hồ, bảng câu đố, đồ trang trí nhỏ, cơ chế ải, vại và ao cá.
(() => {
'use strict';
const IK = window.IK, G = IK.G, T = IK.Them, p = IK.pha;
const toi = (c, k = 0.35) => p(c, '#000000', k);
const sang = (c, k = 0.3) => p(c, '#ffffff', k);
const VIEN = '#0b0816', GO = '#7a4c30', VANG = '#e8b450', DO = '#a82c34';
const o = (g, c, x, y, w, h) => { g.fillStyle = c; g.fillRect(x, y, w, h); };
const bau = (g, c, x, y, rx, ry, a = 0) => { g.fillStyle = c; g.beginPath(); g.ellipse(x, y, rx, ry, a, 0, 7); g.fill(); };
const tron = (g, c, x, y, r) => bau(g, c, x, y, r, r);
const tg = (g, c, pts) => { g.fillStyle = c; g.beginPath(); pts.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.closePath(); g.fill(); };
const net = (g, c, w, pts) => { g.strokeStyle = c; g.lineWidth = w; g.lineCap = g.lineJoin = 'round'; g.beginPath(); pts.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.stroke(); };
const vong = (g, c, w, x, y, rx, ry = rx, a0 = 0, a1 = 7) => { g.strokeStyle = c; g.lineWidth = w; g.beginPath(); g.ellipse(x, y, rx, ry, 0, a0, a1); g.stroke(); };
const vien = (g, c, x, y, rx, ry, a = 0) => { bau(g, VIEN, x, y, rx + 1, ry + 1, a); bau(g, c, x, y, rx, ry, a); };
const day = (g, c, w, pts) => { net(g, VIEN, w + 1.6, pts); net(g, c, w, pts); };
const hop = (g, c, x, y, w, h) => { o(g, VIEN, x - 1, y - 1, w + 2, h + 2); o(g, c, x, y, w, h); o(g, sang(c, 0.22), x, y, w, Math.min(1, h)); o(g, toi(c, 0.3), x, y + h - Math.min(1.2, h), w, Math.min(1.2, h)); };
const la = (g, c, x, y, r, a) => { bau(g, c, x, y, r, r * 0.45, a); net(g, toi(c, 0.3), 0.4, [[x - Math.cos(a) * r * 0.7, y - Math.sin(a) * r * 0.7], [x + Math.cos(a) * r * 0.7, y + Math.sin(a) * r * 0.7]]); };

// ---------- năm tranh Đông Hồ (khung nhìn thấy: x 1..31, y -1..33) ----------
const nen = (g) => { o(g, '#efe0b4', 0, -2, 33, 36); o(g, '#b8a468', 0, 29, 33, 5); for (let x = 2; x < 32; x += 5) net(g, '#6a8a40', 0.8, [[x, 30], [x + 1, 28]]); };
const trH = T.TRANH_HO;
trH[0] = (g) => { // gà trống
  nen(g); tron(g, '#e8602c', 25, 5, 3.6);
  for (const [c, x, y] of [['#2a6a48', 3, 6], ['#1c4a8a', 2, 13], [DO, 6, 19]]) { g.strokeStyle = c; g.lineWidth = 2.6; g.beginPath(); g.moveTo(12, 18); g.quadraticCurveTo(x, y - 6, x, y + 7); g.stroke(); }
  vien(g, '#c87830', 15, 19, 8, 6); tg(g, '#d8a030', [[17, 18], [19, 9], [24, 10], [22, 21]]); vien(g, '#d8a030', 21.5, 9.5, 3.4, 3.4);
  tg(g, DO, [[19, 7], [19.5, 3], [21.5, 5.5], [23, 2.5], [24, 6], [25.5, 4.5], [24.5, 8]]); tg(g, '#8a5418', [[24.5, 9], [29, 10.5], [24.5, 12]]); tg(g, DO, [[23, 12], [25, 16], [22, 14]]); tron(g, VIEN, 22.5, 8.6, 0.8);
  bau(g, '#f0c890', 14, 20, 4.5, 2.8, 0.3); for (const d of [0, 2.5]) net(g, '#8a4a20', 0.6, [[11 + d, 19], [14 + d, 21.5]]);
  for (const x of [13, 18]) { net(g, '#8a5418', 1.2, [[x, 24], [x, 29]]); net(g, '#8a5418', 0.8, [[x - 2, 29.5], [x, 28], [x + 2, 29.5]]); }
};
trH[1] = (g) => { // lợn âm dương
  nen(g);
  vien(g, '#eaa890', 15, 19, 12, 9); vien(g, '#eaa890', 25, 14.5, 5.5, 5.5);
  tg(g, VIEN, [[21, 11], [22, 5], [25.5, 9.5]]); tg(g, '#d87868', [[22, 10], [22.6, 7], [24.6, 9.5]]);
  vien(g, '#d88070', 29, 16.5, 2.4, 2); for (const d of [-0.8, 0.9]) tron(g, VIEN, 29 + d, 16.5, 0.5);
  net(g, VIEN, 0.8, [[25, 13], [27, 12.4]]); net(g, VIEN, 0.5, [[24.5, 18], [27, 19]]);
  for (const x of [8, 13, 19, 23]) { hop(g, '#d88878', x, 26, 2.6, 3); o(g, '#4a2a20', x, 28, 2.6, 1); }
  for (const [x, y] of [[10, 17], [18, 21]]) { tron(g, '#2a1810', x, y, 3.8); g.fillStyle = '#f4e8d0'; g.beginPath(); g.arc(x, y, 3.8, -Math.PI / 2, Math.PI / 2); g.fill(); tron(g, '#f4e8d0', x, y - 1.9, 1.9); tron(g, '#2a1810', x, y + 1.9, 1.9); tron(g, '#2a1810', x, y - 1.9, 0.6); tron(g, '#f4e8d0', x, y + 1.9, 0.6); }
  net(g, VIEN, 1, [[3.5, 16], [1.5, 13], [3.5, 12], [2.5, 15]]);
};
trH[2] = (g) => { // cá chép trông trăng
  o(g, '#d8e0c8', 0, -2, 33, 36); tron(g, '#fff4c0', 8, 6, 5); tron(g, '#f0d890', 9, 5, 1.2);
  o(g, '#7aa8b8', 0, 22, 33, 12); for (let j = 0; j < 3; j++) for (let x = -2 + j * 3; x < 33; x += 8) vong(g, '#1c4a8a', 0.8, x + 4, 25 + j * 3.6, 4, 2.6, Math.PI, 7);
  g.save(); g.translate(17, 17); g.rotate(-0.45);
  tg(g, VIEN, [[-8, 0], [-16, -7], [-13, 0], [-16, 7]]); tg(g, '#e8a030', [[-8.5, 0], [-14.8, -5.6], [-12, 0], [-14.8, 5.6]]);
  vien(g, '#e8602c', 0, 0, 10, 6); tg(g, '#c83c20', [[-4, -5], [2, -10], [4, -5]]); tg(g, '#c83c20', [[-1, 5], [1, 9], [5, 4]]);
  for (let i = -6; i <= 2; i += 3.4) for (const j of [-2.4, 0.8]) vong(g, '#ffd877', 0.6, i, j, 1.9, 1.9, -1.2, 1.2);
  vong(g, '#8a2010', 0.7, 4, 0, 2, 5, -1.2, 1.2); tron(g, '#fff4d0', 6.5, -1.5, 1.7); tron(g, VIEN, 6.9, -1.5, 0.9); net(g, VIEN, 0.6, [[10, 1], [8, 2]]); net(g, DO, 0.5, [[9.5, 2.5], [11.5, 6]]);
  g.restore();
};
trH[3] = (g) => { // mục đồng thổi sáo trên lưng trâu
  nen(g);
  vien(g, '#6a6470', 14, 21, 11, 6.5); for (const x of [7, 11, 18, 22]) { hop(g, '#5a5460', x, 25, 2.4, 4); o(g, VIEN, x, 28.2, 2.4, 1); }
  vien(g, '#6a6470', 25, 16.5, 5, 4.4); bau(g, '#8a848c', 27.5, 18.5, 2.4, 1.8); tron(g, VIEN, 25.5, 15, 0.8);
  for (const d of [-1, 1]) { net(g, VIEN, 2.4, [[25 + d * 2, 13], [25 + d * 6, 11], [25 + d * 5.4, 8]]); net(g, '#e8d8b0', 1.2, [[25 + d * 2, 13], [25 + d * 6, 11], [25 + d * 5.4, 8]]); }
  net(g, VIEN, 0.8, [[3.5, 19], [1.5, 24], [3, 26]]);
  day(g, '#2a6a8a', 1.6, [[13, 15], [10, 19]]); tg(g, VIEN, [[9, 16], [11, 8.5], [15.5, 8.5], [17, 16]]); tg(g, DO, [[10, 15], [11.8, 9.5], [14.8, 9.5], [16, 15]]);
  vien(g, '#f2c9a0', 14, 5.5, 3.2, 3.2); bau(g, '#181226', 13, 3, 3, 1.8); tron(g, '#181226', 11.5, 2, 1.2); tron(g, VIEN, 15, 5.4, 0.6);
  net(g, '#8a5a20', 1.1, [[13, 9], [23, 7]]); for (const x of [17, 19.5]) tron(g, VIEN, x, 8.3, 0.4); net(g, '#f2c9a0', 1.1, [[12, 11], [16, 8.6], [19, 8]]);
};
trH[4] = (g) => { // cành đào và chim
  o(g, '#f0d8c0', 0, -2, 33, 36); tron(g, '#fff4d8', 22, 8, 7);
  day(g, '#5a3a24', 2.2, [[2, 33], [10, 22], [15, 15], [25, 12]]); day(g, '#5a3a24', 1, [[12, 19], [7, 11], [9, 4]]); day(g, '#5a3a24', 0.8, [[18, 14], [22, 22], [29, 23]]);
  for (const [x, y] of [[9, 5], [7, 12], [25, 11], [29, 23], [20, 19], [13, 26]]) { for (let i = 0; i < 5; i++) { const a = i * 1.256 - 1.57; tron(g, '#e86888', x + Math.cos(a) * 2.2, y + Math.sin(a) * 2.2, 1.7); } tron(g, '#ffd877', x, y, 1); }
  for (const [x, y, a] of [[13, 13, -0.7], [18, 10, 0.5], [4, 25, 0.9], [24, 26, -0.4]]) la(g, '#4a8a48', x, y, 3.4, a);
  vien(g, '#3a7aa8', 18, 8, 4, 2.8, -0.2); vien(g, '#3a7aa8', 21.5, 5.5, 2.3, 2.3); tg(g, '#e8a030', [[23.5, 5], [26, 6], [23.5, 7]]); tron(g, VIEN, 22, 5, 0.6); tg(g, '#1c4a7a', [[15, 8], [9, 9], [15, 10.5]]); tg(g, '#8ac8e8', [[16, 7], [19, 6], [17, 10]]);
};

// ---------- bảng gỗ cho câu đố ----------
IK.PV.bang = (g, x, y, w, h, mat = '#e9dfc0') => {
  for (const d of [8, w - 8]) net(g, '#c8a868', 0.8, [[x + d, y - 8], [x + d, y]]);
  o(g, VIEN, x - 4, y - 4, w + 8, h + 8); o(g, GO, x - 3, y - 3, w + 6, h + 6); o(g, sang(GO, 0.25), x - 3, y - 3, w + 6, 1); o(g, toi(GO), x - 3, y + h + 1.5, w + 6, 1.5);
  o(g, VIEN, x - 0.8, y - 0.8, w + 1.6, h + 1.6); o(g, mat, x, y, w, h); vong(g, toi(mat, 0.18), 0.5, x + w / 2, y + h / 2, w / 2 - 3, h / 2 - 2);
  hop(g, DO, x - 6, y - 7, w + 12, 2.6); for (const d of [-7, w + 7]) tron(g, VANG, x + d, y - 6, 2);
  for (const [a, b] of [[-1.5, -1.5], [w + 1.5, -1.5], [-1.5, h + 1.5], [w + 1.5, h + 1.5]]) { tron(g, VIEN, x + a, y + b, 1.6); tron(g, VANG, x + a, y + b, 1); }
};

// ---------- đồ trang trí nhỏ trong ải ----------
const DC = IK.DECO;
const bayRa = (d, coc) => { const b = d.bay || 0, h = d.huong || 1; return { x: d.x + (b ? h * b * 90 : 0), y: d.y - (b ? (coc ? Math.abs(Math.sin(b * 9)) * 14 : b * b * 60 + b * 30) : 0), h, v: b ? Math.sin(G.t * 30) : 0 }; };
DC.chim.ve = (g, d) => {
  if (d.bay > 1.6) return;
  const { x, y, h, v } = bayRa(d, d.loai === 'coc');
  if (d.loai === 'coc') {
    for (const s of [-1, 1]) day(g, '#4a7a30', 1.4, [[x + s * 2, y - 3], [x + s * 6, y - 3], [x + s * 4, y - 0.5]]);
    vien(g, '#5a9a3c', x, y - 4, 5, 3.6); bau(g, '#c8e088', x + h, y - 2.8, 3, 1.8);
    for (const s of [-2, 2]) { vien(g, '#5a9a3c', x + s + h, y - 7.5, 1.8, 1.8); tron(g, '#ffe070', x + s + h, y - 7.5, 1.2); tron(g, VIEN, x + s + h * 1.4, y - 7.5, 0.6); }
    net(g, VIEN, 0.6, [[x - 1, y - 3.5], [x + h * 4, y - 4.5]]);
  } else if (d.loai === 'soc') DC.soc.hinh(g, x, y, h);
  else if (d.loai === 'buom') {
    const yy = y - 12 + Math.sin(G.t * 3 + d.x) * 3, w = 0.25 + Math.abs(Math.sin(G.t * 14)) * 0.75, mau = d.mau || '#ffb0d0';
    for (const s of [-1, 1]) { vien(g, mau, x + s * 3 * w, yy - 2.5, 3 * w, 3.2, s * 0.6); vien(g, sang(mau, 0.3), x + s * 2.2 * w, yy + 2, 2 * w, 2.2, -s * 0.5); tron(g, VIEN, x + s * 3.4 * w, yy - 3, 0.8 * w); net(g, VIEN, 0.5, [[x, yy - 3], [x + s * 2, yy - 7]]); }
    bau(g, VIEN, x, yy, 0.9, 4);
  } else {
    day(g, '#5a4a5a', 1.6, [[x - h * 3, y - 4], [x - h * 8, y - 6]]); vien(g, '#8a7a8a', x, y - 4.5, 4.5, 3.4); bau(g, '#e8dcc8', x + h, y - 3, 2.6, 1.6);
    vien(g, '#8a7a8a', x + h * 3, y - 8, 2.6, 2.6); tg(g, '#e8a040', [[x + h * 5, y - 8.8], [x + h * 8, y - 7.6], [x + h * 5, y - 7]]); tron(g, VIEN, x + h * 3.8, y - 8.6, 0.7);
    vien(g, '#5a4a5a', x - h, y - 5 - v * 2.5, 3.4, 1.7, -h * (0.4 + v * 0.8));
    for (const a of [-1, 1.5]) net(g, '#e8a040', 0.7, [[x + a, y - 1.5], [x + a, y]]);
  }
};
DC.soc.ve = (g, d) => { if (d.bay > 1.6) return; const { x, y, h } = bayRa(d); DC.soc.hinh(g, x, y, h); };
DC.soc.hinh = (g, x, y, h) => {
  day(g, '#c87838', 4.5, [[x - h * 4, y - 3], [x - h * 9, y - 6], [x - h * 8, y - 12], [x - h * 4, y - 13]]); net(g, '#f0c090', 1.2, [[x - h * 8, y - 7], [x - h * 7.5, y - 11], [x - h * 5, y - 12.5]]);
  vien(g, '#a85a2c', x, y - 4.5, 4.2, 3.8); bau(g, '#f0d0a0', x + h * 1.5, y - 3.5, 2, 2.4);
  tg(g, VIEN, [[x + h * 1, y - 10], [x + h * 2, y - 15], [x + h * 4, y - 10]]); vien(g, '#a85a2c', x + h * 3, y - 9, 3.2, 3); tron(g, VIEN, x + h * 4, y - 9.6, 0.8); tron(g, VIEN, x + h * 6.2, y - 8.4, 0.7);
  vien(g, '#8a5a20', x + h * 5.5, y - 4.5, 1.6, 2); o(g, '#5a3a18', x + h * 5.5 - 1.6, y - 6.8, 3.2, 1.2);
};
DC.canh.ve = (g, d) => {
  const s = d.goc;
  day(g, '#5a3a24', 3, [[d.x - 18, d.y + 1], [d.x + s * 8, d.y + 9], [d.x + 19, d.y + 8 + s * 14]]); day(g, '#5a3a24', 1.4, [[d.x - 4, d.y + 7], [d.x + 3 + s * 8, d.y + 17]]);
  net(g, '#7a5438', 0.8, [[d.x - 15, d.y + 2], [d.x - 2, d.y + 7]]);
  for (let i = 0; i < 16; i++) { const k = i / 15, x = d.x - 14 + k * 33 + s * i * 1.3 + Math.sin(G.t * 1.5 + i) * 0.5, y = d.y + 5 + k * 5 + [0, 8, 3, 11][i % 4] + s * i * 0.9; la(g, ['#3a8a48', '#2a6a38', '#5aaa50'][i % 3], x, y, 4.2, (i % 5) * 0.55 - 1.1); }
};
DC.reCo.ve = (g, d) => {
  const c = 1 - (d.k || 0) * 0.6;
  for (const s of [-1, 1]) {
    const q = Math.sin(G.t * 2 + s) * 1.5;
    day(g, '#6a4626', 3.4, [[d.x, d.y], [d.x + s * 5 * c, d.y - 7 * c], [d.x + s * 10 * c, d.y - 8 * c], [d.x + s * 15 * c + q, d.y - 2]]);
    day(g, '#6a4626', 1.2, [[d.x + s * 9 * c, d.y - 8 * c], [d.x + s * 12 * c, d.y - 13 * c], [d.x + s * 15 * c, d.y - 11 * c]]);
    net(g, '#a87a4c', 0.8, [[d.x + s * 2, d.y - 4 * c], [d.x + s * 9 * c, d.y - 9 * c]]); la(g, '#5aaa50', d.x + s * 16 * c, d.y - 11 * c, 2.6, s * 0.5);
  }
  vien(g, '#7a5430', d.x, d.y - 1, 4, 2);
};
DC.coiGao.ve = (g, d) => {
  const k = d.k || 0;
  tg(g, VIEN, [[d.x - 13, d.y], [d.x - 10, d.y - 13], [d.x + 6, d.y - 13], [d.x + 9, d.y]]); tg(g, '#8a8090', [[d.x - 11.5, d.y - 0.8], [d.x - 9, d.y - 12], [d.x + 5, d.y - 12], [d.x + 7.5, d.y - 0.8]]);
  tg(g, '#a8a0b0', [[d.x - 11.5, d.y - 0.8], [d.x - 9, d.y - 12], [d.x - 5, d.y - 12], [d.x - 6, d.y - 0.8]]); for (const y of [-9, -3]) net(g, '#5a5464', 0.8, [[d.x - 10.5, d.y + y], [d.x + 6.5, d.y + y]]);
  vien(g, '#4a4450', d.x - 2, d.y - 13, 7, 1.8); for (const [a, b] of [[-4, -13.4], [-1, -13], [1, -13.6]]) tron(g, '#f4e8c0', d.x + a, d.y + b, 1.1);
  hop(g, GO, d.x + 14, d.y - 13, 3.5, 13); hop(g, GO, d.x + 11, d.y - 2, 10, 2);
  day(g, '#a87a4c', 2.6, [[d.x + 19, d.y - 12], [d.x - 2, d.y - 21 + k * 9]]); hop(g, '#6a4028', d.x - 5, d.y - 21 + k * 9, 5.5, 8); tron(g, VANG, d.x + 15.7, d.y - 12, 1.4);
};
DC.bui.ve = (g, d) => {
  const s = Math.sin(G.t * 16) * (d.k || 0) * 2 + d.goc * 6, cum = [[-11, -7, 9], [0, -11, 11], [11, -7, 9], [-5, -5, 8], [6, -4, 8]];
  for (const [dx, dy, r] of cum) tron(g, VIEN, d.x + dx + s * (dy / -11), d.y + dy, r + 0.6);
  cum.forEach(([dx, dy, r], i) => tron(g, i % 2 ? '#4a5a24' : '#56682a', d.x + dx + s * (dy / -11), d.y + dy, r - 0.6));
  for (let i = 0; i < 26; i++) { const x = d.x - 16 + (i * 13) % 33, y = d.y - 3 - (i * 7) % 15; la(g, ['#7a9a3c', '#8ab04a', '#657e30'][i % 3], x + s * ((d.y - y) / 11), y, 3, (i % 7) * 0.45 - 1.4); }
  for (const [a, b] of [[-8, -9], [3, -15], [10, -6]]) { tron(g, '#d8354a', d.x + a + s, d.y + b, 1.3); tron(g, '#ff9a9a', d.x + a + s - 0.4, d.y + b - 0.4, 0.4); }
};
DC.daLan.ve = (g, d) => {
  d.x2 ??= d.x; g.save(); g.translate(d.x2, d.y - 6); g.rotate((d.x2 - d.x) / 5);
  tg(g, VIEN, [[-7.5, -1], [-5, -6], [1, -7.5], [6, -4.5], [7.5, 2], [3, 7], [-4, 6.5]]); tg(g, '#8a8078', [[-6.5, -1], [-4.3, -5], [1, -6.5], [5.2, -3.8], [6.5, 1.8], [2.6, 6], [-3.4, 5.5]]);
  tg(g, '#b0a89c', [[-6.5, -1], [-4.3, -5], [1, -6.5], [-1, -1.5]]); net(g, '#4a4440', 0.6, [[1, -6.5], [-1, -1.5], [2.6, 2], [2, 6]]); bau(g, '#6a8a3a', -3, 3, 2.6, 1.2, 0.5);
  g.restore();
};
DC.toChim.ve = (g, d) => {
  const s = d.goc * 3;
  vien(g, '#6a4a24', d.x, d.y - 4, 14, 4);
  for (const [dx, dy] of [[-5, -8], [4, -8], [0, -10]]) { vien(g, '#f4efe0', d.x + dx + s, d.y + dy, 3.2, 4.2, s * 0.1); tron(g, '#ffffff', d.x + dx + s - 1, d.y + dy - 1.6, 0.9); for (const [a, b] of [[1, 0], [-1, 1.5]]) tron(g, '#a88a5a', d.x + dx + s + a, d.y + dy + b, 0.5); }
  g.fillStyle = '#8a6a34'; g.beginPath(); g.ellipse(d.x, d.y - 5.5, 14, 5, 0, 0, Math.PI); g.fill();
  for (let i = -3; i <= 3; i++) { net(g, i % 2 ? '#c8a050' : '#5a3c1c', 0.9, [[d.x + i * 4 - 5, d.y - 1.5], [d.x - i * 1.4 + 5, d.y - 5.5]]); net(g, '#a8843c', 0.7, [[d.x + i * 4.4, d.y - 5], [d.x + i * 5.2, d.y - 8]]); }
};
DC.longXoay.ve = (g, d) => {
  for (let i = 0; i < 5; i++) {
    const a = G.t * 1.6 + i * 1.3; g.save(); g.translate(d.x + Math.cos(a) * (10 + i * 4) + d.goc * 20, d.y + ((G.t * 12 + i * 17) % 60)); g.rotate(a);
    bau(g, VIEN, 0, 0, 7.5, 2.8); bau(g, '#f4eee0', 0, 0, 6.6, 2); tg(g, '#8a6a48', [[2, -1.8], [6.6, 0], [2, 1.8]]); net(g, '#6a4a30', 0.6, [[-9, 0], [6, 0]]); for (const x of [-3, 0]) net(g, '#b8a890', 0.4, [[x, 0], [x + 2, -1.8]]);
    g.restore();
  }
};
DC.tuongCao.ve = (g, d) => {
  const h = G.P.x > d.x ? 1 : -1;
  hop(g, '#6a6470', d.x - 10, d.y - 5, 20, 5); hop(g, '#7a7480', d.x - 7, d.y - 7, 14, 2);
  tg(g, VIEN, [[d.x - 7.5, d.y - 7], [d.x - 5, d.y - 20], [d.x + 5, d.y - 20], [d.x + 7.5, d.y - 7]]); tg(g, '#8a848c', [[d.x - 6.2, d.y - 7.5], [d.x - 4, d.y - 19], [d.x + 4, d.y - 19], [d.x + 6.2, d.y - 7.5]]);
  for (const s of [-2.6, 2.6]) { vien(g, '#9a949c', d.x + s + h, d.y - 8.5, 2, 2); net(g, '#6a646c', 0.6, [[d.x + s, d.y - 15], [d.x + s + h * 0.6, d.y - 10]]); }
  for (const s of [-1, 1]) tg(g, VIEN, [[d.x + h + s * 1.5, d.y - 25], [d.x + h * 2 + s * 6, d.y - 31], [d.x + h + s * 6, d.y - 22]]);
  vien(g, '#9a949c', d.x + h * 1.5, d.y - 22.5, 5.6, 5); vien(g, '#aaa4ac', d.x + h * 5, d.y - 20.5, 3, 2.2); tron(g, VIEN, d.x + h * 7.4, d.y - 21, 0.9);
  tron(g, '#ff5a40', d.x + h * 3.5, d.y - 24, 1.1); net(g, VIEN, 0.6, [[d.x + h * 3, d.y - 19], [d.x + h * 7, d.y - 19.4]]); hop(g, DO, d.x - 4, d.y - 18, 8, 2); tron(g, VANG, d.x + h, d.y - 15.4, 1.4);
};
DC.hoaDang.ve = (g, d) => {
  d.x2 ??= d.x; const y = d.y - 3 + Math.sin(G.t * 2.2 + d.x) * 1.5, x = d.x2;
  vien(g, '#3a8a58', x, y + 2.5, 10, 2);
  for (const [dx, a, c] of [[-7, -1.1, '#c85878'], [7, 1.1, '#c85878'], [-4.5, -0.6, '#e8708a'], [4.5, 0.6, '#e8708a'], [0, 0, '#ff9ab0']]) vien(g, c, x + dx, y - 1.5 - (1 - Math.abs(a)) * 1.5, 2.2, 5, a);
  hop(g, '#e8dcc0', x - 1, y - 7, 2, 4); tg(g, '#ff9a30', [[x - 2, y - 7], [x + Math.sin(G.t * 11 + d.x) * 0.8, y - 13], [x + 2, y - 7]]); tg(g, '#ffe890', [[x - 0.8, y - 7], [x, y - 10], [x + 0.8, y - 7]]);
  IK.quang(g, x, y - 8, 22, '255,170,90', 0.55);
};
DC.caQuay.ve = (g, d) => {
  const pha = (G.t * 0.7 + d.x * 0.01) % 3;
  for (let i = 0; i < 2; i++) { const k = (G.t * 0.6 + i * 0.5) % 1; g.globalAlpha = 0.6 * (1 - k); vong(g, '#c8e8ff', 0.6, d.x - 6 + i * 12, d.y - 1, 2 + k * 9, 0.6 + k * 1.6); g.globalAlpha = 1; }
  if (!(pha < 0.6 || d.nhay > 0)) return;
  const k = d.nhay > 0 ? 1 - d.nhay : pha / 0.6;
  g.save(); g.translate(d.x - 14 + k * 28, d.y - Math.sin(k * Math.PI) * 18); g.rotate((k - 0.5) * 2);
  tg(g, VIEN, [[-5, 0], [-12, -5], [-10, 0], [-12, 5]]); tg(g, '#6a98b8', [[-6, 0], [-11, -3.8], [-9.4, 0], [-11, 3.8]]);
  vien(g, '#90b8d8', 0.5, 0, 7.5, 3.6); bau(g, '#e0f0ff', 1, 1.4, 5, 1.6); tg(g, '#6a98b8', [[-2, -3], [2, -6], [3, -3]]);
  for (const x of [-3, 0]) vong(g, '#5a80a0', 0.5, x, -0.5, 1.4, 1.4, -1.2, 1.2); tron(g, '#ffffff', 5, -1, 1.3); tron(g, VIEN, 5.3, -1, 0.7);
  g.restore();
};
DC.oc.ve = (g, d) => {
  const k = d.k || 0;
  if (k < 0.5) { day(g, '#e8b8a0', 2.6, [[d.x + 1, d.y - 1.5], [d.x + 10, d.y - 1.5]]); for (const x of [7, 10]) { net(g, '#e8b8a0', 0.9, [[d.x + x, d.y - 2], [d.x + x + 1, d.y - 8]]); tron(g, VIEN, d.x + x + 1, d.y - 8, 1); } }
  vien(g, '#c88a5a', d.x, d.y - 6.5, 7, 6.5);
  const pts = []; for (let i = 0; i < 26; i++) { const a = i * 0.45, r = 5.8 - i * 0.21; pts.push([d.x - 0.5 + Math.cos(a) * r, d.y - 6.5 + Math.sin(a) * r]); }
  net(g, '#8a4a30', 1, pts); vong(g, '#f0c090', 0.9, d.x - 1, d.y - 7.5, 5, 4.6, 3.4, 4.8);
};
DC.xacThuyen.ve = (g, d) => {
  g.save(); g.translate(d.x, d.y); g.rotate(Math.sin(G.t + d.x) * 0.02 + d.goc * 0.08);
  for (const [dx, h] of [[-22, 20], [-12, 30], [0, 34], [13, 26], [24, 14]]) { day(g, '#4a3830', 3.2, [[dx - 4, 0], [dx, -h * 0.6], [dx + 6, -h]]); net(g, '#7a6050', 0.7, [[dx - 4.5, -2], [dx - 1, -h * 0.6], [dx + 5, -h]]); dinhNho(g, dx - 1, -h * 0.45); }
  day(g, '#6a5040', 5, [[-31, -5], [33, -3]]); net(g, '#8a6a54', 0.8, [[-30, -6.5], [31, -4.6]]); for (let x = -26; x < 30; x += 11) net(g, '#3a2820', 0.7, [[x, -7], [x + 2, -2]]);
  for (const [x, r] of [[-18, 3], [8, 2.4], [22, 2]]) { bau(g, '#4a7a5a', x, -1, r * 2, r * 0.7); net(g, '#4a7a5a', 0.8, [[x, -3], [x + Math.sin(G.t * 1.5 + x), -10]]); }
  g.restore();
};
const dinhNho = (g, x, y) => { tron(g, VIEN, x, y, 1.2); tron(g, '#a8a0a8', x, y, 0.7); };
DC.giao.ve = (g, d) => {
  for (const [dx, a, h] of [[-9, -0.25, 34], [2, 0.12, 40], [11, 0.35, 28]]) {
    const q = a + d.goc * 0.5, x = d.x + dx + Math.sin(q) * h, y = d.y - Math.cos(q) * h, ux = Math.sin(q), uy = -Math.cos(q);
    day(g, '#7a5434', 1.8, [[d.x + dx, d.y], [x, y]]);
    tg(g, VIEN, [[x - uy * 4, y + ux * 4], [x + ux * 11, y + uy * 11], [x + uy * 4, y - ux * 4], [x - ux * 2, y - uy * 2]]); tg(g, '#d0cce0', [[x - uy * 2.8, y + ux * 2.8], [x + ux * 9.4, y + uy * 9.4], [x + uy * 2.8, y - ux * 2.8]]); net(g, '#8a86a0', 0.7, [[x, y], [x + ux * 8, y + uy * 8]]);
    for (const s of [-2.6, 0, 2.6]) net(g, DO, 1.1, [[x, y], [x - ux * 5 - uy * s + Math.sin(G.t * 3 + dx) * 0.8, y - uy * 5 + ux * s]]); tron(g, VANG, x, y, 1.6);
  }
  vien(g, '#4a3428', d.x + 1, d.y - 0.5, 16, 1.6);
};
DC.gachRoi.ve = (g, d) => {
  for (let i = -2; i <= 2; i++) { const x = d.x + i * 8.5, y = d.y + (i % 2 ? 1 : 0); hop(g, i % 2 ? '#7a5a80' : '#6a5070', x - 3.5, y, 7, 6); vong(g, '#4a3450', 0.5, x, y + 3, 1.8, 1.8); }
  net(g, VIEN, 0.8, [[d.x - 10, d.y], [d.x - 7, d.y + 3], [d.x - 8, d.y + 6]]); net(g, VIEN, 0.8, [[d.x + 7, d.y + 1], [d.x + 10, d.y + 4], [d.x + 9, d.y + 7]]);
};
DC.mon.ve = (g, d) => {
  const l = d.lun || 0;
  for (let i = -2; i <= 2; i++) { const x = d.x + i * 7, y = d.y - 1 + l * (2 - Math.abs(i)) * 0.6; hop(g, i % 2 ? '#6a4a30' : '#7a5838', x - 3, y, 6, 3); net(g, '#3a2418', 0.5, [[x - 2, y + 1.4], [x + 1.5, y + 1.8]]); tron(g, '#c8c0b0', x + (i > 0 ? 1.8 : -1.8), y + 1, 0.5); }
  net(g, VIEN, 0.6, [[d.x - 3, d.y - 1 + l], [d.x, d.y + 1 + l], [d.x + 1, d.y + 2 + l]]);
};
DC.laSung.ve = (g, d) => {
  const l = (d.k || 0) * 2;
  for (const [dx, r] of [[-11, 8], [7, 10]]) {
    const x = d.x + dx, y = d.y - 1.5 + l;
    g.fillStyle = VIEN; g.beginPath(); g.ellipse(x, y, r + 1, 3.6, 0, 0, 7); g.fill(); g.fillStyle = '#3a8a58'; g.beginPath(); g.ellipse(x, y, r, 2.8, 0, 0.3, 6); g.lineTo(x, y); g.fill();
    for (const a of [1.2, 2.3, 3.4, 4.5]) net(g, '#6aba80', 0.5, [[x, y], [x + Math.cos(a) * r * 0.85, y + Math.sin(a) * 2.3]]); tron(g, '#d8f4ff', x - r * 0.4, y - 0.6, 0.8);
  }
  for (const [dx, a, c] of [[-4.5, -0.9, '#e8709a'], [4.5, 0.9, '#e8709a'], [-2.2, -0.45, '#ff9ac0'], [2.2, 0.45, '#ff9ac0'], [0, 0, '#ffc8dc']]) vien(g, c, d.x + 7 + dx, d.y - 6 + l - (1 - Math.abs(a)) * 2, 1.6, 4.4, a);
  tron(g, '#ffd877', d.x + 7, d.y - 4 + l, 1.5);
};
DC.tienGiay.ve = (g, d) => {
  d.ds ||= [0, 1, 2, 3, 4, 5].map((i) => ({ x: d.x - 14 + i * 6, y: d.y - 1, vy: 0, vx: 0 }));
  d.ds.forEach((s, i) => { g.save(); g.translate(s.x, s.y - 2); g.rotate((i % 3 - 1) * 0.25 + (s.x - d.x) * 0.02 * (s.vy ? 1 : 0.2)); hop(g, '#e8e0c0', -3.5, -2.2, 7, 4.4); o(g, '#c89a40', -1.8, -1.6, 3.6, 3.2); o(g, '#e8e0c0', -0.7, -0.6, 1.4, 1.2); g.restore(); });
};
DC.soSinhTu.ve = (g, d) => {
  for (const s of [-1, 1]) day(g, '#4a1810', 2.6, [[d.x + s * 11, d.y - 13], [d.x + s * 9, d.y - 6], [d.x + s * 13, d.y - 1]]);
  hop(g, '#6a2418', d.x - 15, d.y - 17, 30, 4.5); hop(g, DO, d.x - 6, d.y - 12.5, 12, 8); net(g, VANG, 0.7, [[d.x - 5, d.y - 6], [d.x + 5, d.y - 6]]); IK.chuVien(g, '冥', d.x, d.y - 6.6, 5, '#ffd877');
  hop(g, '#e9e2cf', d.x - 13, d.y - 22, 12.5, 4.5); hop(g, '#e9e2cf', d.x + 0.5, d.y - 22, 12.5, 4.5);
  for (let i = 0; i < 4; i++) { o(g, '#2a1810', d.x - 11 + i * 2.6, d.y - 21.4, 1, 3.2); o(g, '#a8241c', d.x + 2.4 + i * 2.6, d.y - 21.4, 1, 3.2); }
  const k = (G.t * (1 + (d.k || 0) * 5)) % 2; if (k < 1) tg(g, '#f8f4e8', [[d.x, d.y - 19], [d.x + Math.cos(k * Math.PI) * 12, d.y - 23 - Math.sin(k * Math.PI) * 9], [d.x + Math.cos(k * Math.PI) * 12, d.y - 18 - Math.sin(k * Math.PI) * 9]]);
  day(g, '#c8a070', 0.9, [[d.x + 14, d.y - 18], [d.x + 18, d.y - 29]]); tg(g, VIEN, [[d.x + 12.6, d.y - 18], [d.x + 13.6, d.y - 14], [d.x + 15.4, d.y - 18]]);
};

// ---------- cơ chế riêng của ải ----------
IK.MV = {
  da(g, x, y, r = 8) { // tảng đá lở
    const m = [[-1.1, -0.2], [-0.7, -0.85], [0.15, -1.1], [0.9, -0.7], [1.1, 0.2], [0.5, 1], [-0.6, 0.9]], diem = (k) => m.map(([a, b]) => [x + a * r * k, y + b * r * k]);
    tg(g, VIEN, diem(1.14)); tg(g, '#8a808c', diem(1)); const q = diem(1);
    tg(g, '#b8b0bc', [q[0], q[1], q[2], [x - r * 0.1, y - r * 0.15]]); tg(g, '#625a68', [q[3], q[4], q[5], [x + r * 0.2, y]]); net(g, '#4a4450', 0.7, [[x - r * 0.1, y - r * 0.15], [x + r * 0.2, y], [x, y + r * 0.6]]);
  },
  vai(g, v) {
    const { x, y } = v, gio = v.kieu === 1, c = v.trang > 0 ? '#ffffff' : gio ? '#b89050' : '#8a5438';
    bau(g, 'rgba(0,0,0,.35)', x, y, 9, 2);
    if (gio) { // giỏ tre đan
      tg(g, VIEN, [[x - 9, y - 11], [x + 9, y - 11], [x + 6, y], [x - 6, y]]); tg(g, c, [[x - 8, y - 10.5], [x + 8, y - 10.5], [x + 5.2, y - 0.8], [x - 5.2, y - 0.8]]);
      for (let j = 0; j < 4; j++) for (let i = -3; i <= 2; i++) if ((i + j) % 2 === 0) o(g, '#8a6430', x + i * 2.2, y - 10 + j * 2.4, 2.2, 2.2);
      hop(g, '#d8b070', x - 8.5, y - 13, 17, 2); vong(g, VIEN, 2.2, x, y - 13, 6.5, 6, Math.PI, 7); vong(g, '#d8b070', 1, x, y - 13, 6.5, 6, Math.PI, 7);
    } else { // chum gốm
      g.fillStyle = VIEN; g.beginPath(); g.moveTo(x - 4.5, y); g.bezierCurveTo(x - 11, y - 4, x - 9, y - 12, x - 4.5, y - 14); g.lineTo(x + 4.5, y - 14); g.bezierCurveTo(x + 9, y - 12, x + 11, y - 4, x + 4.5, y); g.fill();
      g.fillStyle = c; g.beginPath(); g.moveTo(x - 3.8, y - 1); g.bezierCurveTo(x - 9.6, y - 4, x - 8, y - 11.4, x - 3.8, y - 13); g.lineTo(x + 3.8, y - 13); g.bezierCurveTo(x + 8, y - 11.4, x + 9.6, y - 4, x + 3.8, y - 1); g.fill();
      net(g, sang(c, 0.4), 1, [[x - 5.6, y - 8], [x - 4, y - 11]]); net(g, '#e8b878', 0.8, [[x - 7, y - 7], [x - 3.5, y - 5.4], [x, y - 7], [x + 3.5, y - 5.4], [x + 7, y - 7]]);
      hop(g, '#a86a48', x - 5, y - 16.5, 10, 2.5); hop(g, DO, x - 4, y - 14.5, 8, 1.4); IK.chuVien(g, '福', x, y - 1.8, 4.2, '#ffd877');
    }
  },
  den(g, x, y, tat) { // đèn dầu làng
    hop(g, '#4a2c1c', x - 1.5, y - 17, 3, 15); hop(g, '#4a2c1c', x - 6, y - 2.5, 12, 2.5); hop(g, '#4a2c1c', x - 4, y - 5, 8, 2);
    vien(g, '#8a6a40', x, y - 20, 6, 3.2); hop(g, VANG, x - 3, y - 24, 6, 1.6);
    g.globalAlpha = 0.45; bau(g, tat ? '#6a7080' : '#ffd890', x, y - 29, 4.6, 6.4); g.globalAlpha = 1; vong(g, '#c8d0e0', 0.6, x, y - 29, 4.6, 6.4); net(g, '#ffffff', 0.7, [[x - 3, y - 31], [x - 2.4, y - 27]]);
    hop(g, '#6a6470', x - 3, y - 36.5, 6, 1.6); vong(g, VIEN, 0.8, x, y - 37, 3, 3, Math.PI, 7);
  },
  no(g, x, y, d) { // bẫy nỏ gắn cọc
    hop(g, GO, x - 3, y, 6, 13); for (const b of [3, 8]) hop(g, '#c8a868', x - 3.5, y + b, 7, 1.6);
    hop(g, '#8a5c34', x - 7, y - 3, 14, 5); o(g, '#c8983c', x - 3, y - 3, 1.6, 5); o(g, '#c8983c', x + 2, y - 3, 1.6, 5);
    day(g, '#c8983c', 1.6, [[x + d * 3, y - 10], [x + d * 7, y - 6], [x + d * 9, y], [x + d * 7, y + 6], [x + d * 3, y + 9]]); net(g, '#e8e0d0', 0.6, [[x + d * 3, y - 10], [x - d * 5, y - 0.5], [x + d * 3, y + 9]]);
    net(g, '#c8a070', 1.2, [[x - d * 5, y - 0.5], [x + d * 11, y - 0.5]]); tg(g, '#d8d4e8', [[x + d * 10, y - 3], [x + d * 15, y - 0.5], [x + d * 10, y + 2]]);
  },
  tuong(g, x, y, w) { // tường xoay: gạch chạm
    if (w < 2) return;
    o(g, VIEN, x - w / 2 - 1, y - 1, w + 2, 10); o(g, '#8a6a9a', x - w / 2, y, w, 8); o(g, '#d8c0e8', x - w / 2, y, w, 1.4); o(g, '#5a4068', x - w / 2, y + 6.4, w, 1.6);
    for (let i = 1; i < 4; i++) o(g, '#4a3456', x - w / 2 + w * i / 4, y + 1.4, 0.8, 5);
    for (let i = 0; i < 4; i++) vong(g, '#c0a0d0', 0.6, x - w / 2 + w * (i + 0.5) / 4, y + 3.8, w / 14, 1.8);
    tron(g, VIEN, x, y + 4, 3.6); tron(g, VANG, x, y + 4, 2.8); tron(g, '#8a6420', x, y + 4, 1);
  },
  sanMo(g, x, y, sap) { // sàn gỗ treo theo nhịp mõ
    o(g, VIEN, x - 1, y - 1, 50, 8.5); o(g, sap ? '#c04858' : '#8a3a50', x, y, 48, 6.5); o(g, '#e8b0b8', x, y, 48, 1.3); o(g, '#4a1828', x, y + 5, 48, 1.5);
    for (let i = 12; i < 48; i += 12) o(g, '#3a1420', x + i - 0.4, y + 1.3, 0.8, 4);
    for (let i = 6; i < 48; i += 12) { bau(g, '#e8b450', x + i, y + 3.4, 2.6, 1.7); o(g, '#4a1828', x + i - 1.8, y + 3.1, 3.6, 0.6); }
    for (const d of [3, 45]) { net(g, '#c8a868', 0.7, [[x + d, y], [x + d, y - 9]]); tron(g, VANG, x + d, y - 9, 1.1); }
  },
  sanDa(g, x, y) { // phiến đá lơ lửng trong sương
    tg(g, VIEN, [[x - 1, y - 1], [x + 49, y - 1], [x + 45, y + 8], [x + 33, y + 6], [x + 24, y + 11], [x + 14, y + 6], [x + 3, y + 8]]);
    tg(g, '#5a8078', [[x + 0.5, y], [x + 47.5, y], [x + 44, y + 6.5], [x + 33, y + 5], [x + 24, y + 9.5], [x + 14, y + 5], [x + 4, y + 6.5]]);
    o(g, '#9ac8bc', x, y, 48, 3); o(g, '#d8f4ec', x, y, 48, 1.1);
    for (let i = 6; i < 46; i += 11) net(g, '#3a5a58', 0.6, [[x + i, y + 1.4], [x + i + 3, y + 3], [x + i + 2, y + 5]]);
    for (const d of [8, 27, 41]) net(g, '#4a7a58', 0.8, [[x + d, y + 6], [x + d + Math.sin(G.t * 2 + d), y + 13]]);
  },
  trang(g, x, y, w) { // dải trang sách làm cầu
    if (w < 2) return;
    const l = x + 24 - w / 2;
    tg(g, VIEN, [[l - 1, y - 1], [l + w + 1, y - 1], [l + w - 1, y + 3], [l + w + 1.5, y + 7.5], [l - 1.5, y + 7.5], [l + 1, y + 3]]);
    tg(g, '#e8e0c8', [[l, y], [l + w, y], [l + w - 2.2, y + 3], [l + w, y + 6.4], [l, y + 6.4], [l + 2.2, y + 3]]); o(g, '#fff8e4', l, y, w, 1); o(g, '#a89c80', l, y + 5.2, w, 1.2);
    for (let i = 4; i < w - 4; i += 7) { o(g, '#4a3a70', l + i, y + 1.8, 3.6, 0.7); o(g, '#4a3a70', l + i + 1.4, y + 1.6, 0.7, 2.8); o(g, '#4a3a70', l + i + 0.4, y + 3.8, 2.6, 0.6); }
    if (w > 30) { o(g, DO, l + w - 9, y + 1.4, 4, 4); o(g, '#f4eeda', l + w - 8, y + 2.4, 2, 2); }
  },
};

// ---------- ao cá ở Đình Làng ----------
IK.DINH.aoBo = (g, x, y) => { // đá quanh ao, lau và cá lội
  for (const [dx, r] of [[-29, 4], [-24, 2.6], [23, 2.8], [28, 4.4]]) { vien(g, '#7a7480', x + dx, y + 1, r, r * 0.65); bau(g, '#a8a2b0', x + dx - r * 0.3, y + 0.4, r * 0.45, r * 0.25); }
  for (const [dx, h] of [[-31, 17], [-27, 12], [30, 14]]) { const q = Math.sin(G.t * 1.6 + dx) * 1.2; net(g, '#5a7a3c', 1, [[x + dx, y], [x + dx + q, y - h]]); bau(g, '#8a5430', x + dx + q, y - h, 1.4, 3.6); net(g, '#6a9a44', 0.9, [[x + dx, y], [x + dx - 4 + q * 0.5, y - h * 0.6]]); }
  const cx = x + Math.sin(G.t * 0.5) * 17, h = Math.cos(G.t * 0.5) >= 0 ? 1 : -1;
  g.globalAlpha = 0.75; bau(g, '#e8823c', cx, y + 2, 4, 1.5); tg(g, '#e8823c', [[cx - h * 3, y + 2], [cx - h * 7, y], [cx - h * 7, y + 4]]); g.globalAlpha = 1;
};
IK.DINH.phao = (g, x, y) => { net(g, VIEN, 0.8, [[x, y - 7], [x, y - 3]]); vien(g, '#f4eeda', x, y - 0.5, 2.4, 3); g.fillStyle = '#d8453a'; g.beginPath(); g.ellipse(x, y - 0.5, 2.4, 3, 0, Math.PI, 7); g.fill(); tron(g, VANG, x, y - 7.4, 1); };

// ---------- thêm chi tiết cho cảnh ải (khung 120 x 40) ----------
const soi = (g, x, y, w, h, c) => { o(g, c, x, y, w, h); for (let j = 0; j * 2.4 < h; j++) { o(g, toi(c, 0.3), x, y + j * 2.4, w, 0.3); for (let i = (j % 2) * 2.5 + 2.5; i < w; i += 5) o(g, toi(c, 0.3), x + i, y + j * 2.4, 0.3, Math.min(2.4, h - j * 2.4)); o(g, sang(c, 0.18), x, y + j * 2.4 + 0.3, w, 0.3); } };
const VACH = {
  4(g) { // vách đá có thớ, tổ đại bàng, cây bám
    for (const [a, b, c, d] of [[2, 3, 14, 8], [4, 14, 18, 17], [2, 22, 15, 27], [6, 30, 20, 34], [118, 9, 102, 14], [116, 19, 94, 24], [118, 28, 100, 33]]) { net(g, '#6c688c', 0.5, [[a, b], [(a + c) / 2, b + 0.6], [c, d]]); net(g, '#2c2a44', 0.5, [[a, b + 1.2], [c, d + 1.2]]); }
    net(g, '#8a6a34', 1.2, [[16, 16], [26, 16]]); for (const x of [19, 22]) bau(g, '#f4efe0', x, 15, 1.2, 1.6);
    for (const [x, y] of [[22, 6], [97, 12], [24, 28]]) { net(g, '#3a2414', 0.7, [[x - 2, y + 2], [x + 1, y - 1]]); for (const [a, b] of [[1, -2], [3, -1], [0, 0]]) tron(g, '#3a7a4a', x + a, y + b, 1.6); }
  },
  10(g) { // thành đắp nhiều vòng, cửa thành và đuốc
    soi(g, 14, 29, 92, 7, '#8a6a48'); soi(g, 28, 22, 64, 7, '#7a5c40'); soi(g, 42, 17, 36, 5, '#6a5038');
    g.fillStyle = '#1a1020'; g.beginPath(); g.moveTo(54, 36); g.lineTo(54, 31); g.quadraticCurveTo(60, 25.5, 66, 31); g.lineTo(66, 36); g.fill(); vong(g, '#a88a60', 0.9, 60, 31, 6.4, 4.6, Math.PI, 7);
    for (const x of [49, 71]) { net(g, '#3a2414', 0.8, [[x, 34], [x, 29]]); tg(g, '#ff9a30', [[x - 1.3, 29], [x, 25.5], [x + 1.3, 29]]); IK.quang(g, x, 27, 6, '255,160,60', 0.6); }
  },
  11(g) { // nhũ đá có khối, vũng nước phản quang
    for (let x = 2; x < 120; x += 11) { net(g, '#5a5474', 0.6, [[x + 1.5, 0], [x + 4, 5 + (x % 13)]]); tron(g, '#a8d8e8', x + 4, 7.5 + (x % 13), 0.45); }
    for (let x = 8; x < 120; x += 17) net(g, '#4a446a', 0.6, [[x - 3.5, 38], [x, 31 - (x % 7)]]);
    bau(g, '#14283c', 54, 37.2, 17, 1.8); net(g, '#80ffd8', 0.4, [[46, 37], [56, 37]]); net(g, '#80ffd8', 0.4, [[58, 38], [64, 38]]);
  },
  12(g) { // bia mộ khắc chữ, nấm mộ, rêu
    for (const [x, h] of [[18, 12], [36, 9], [58, 13], [106, 10]]) { bau(g, '#1c2418', x, 35, 9, 2.6); net(g, '#a8a6b4', 0.5, [[x - 4, 34], [x - 4, 34 - h]]); vong(g, '#4a4854', 0.5, x, 34 - h, 3.2, 3.2, Math.PI, 7); for (let j = 0; j < 3; j++) o(g, '#3a3844', x - 1.5, 35 - h + j * 2.4, 3, 0.7); for (const [a, b] of [[-4, 33], [3.5, 34 - h]]) bau(g, '#5a7a48', x + a, b, 1.8, 0.9); }
  },
  13(g) { // cầu đá vòm có nhịp và trụ
    for (let x = 10; x < 114; x += 7) { const t = (x - 4) / 112, y = (1 - t) * (1 - t) * 30 + 2 * t * (1 - t) * 8 + t * t * 30; net(g, '#4a4450', 0.4, [[x, y - 2], [x, y + 2]]); }
    for (const x of [30, 90]) { soi(g, x - 3, 24, 6, 14, '#5a5460'); o(g, '#8a8490', x - 4, 23, 8, 1.6); }
    for (const x of [46, 74]) { bau(g, '#ffb040', x, 16, 1.5, 2); IK.quang(g, x, 16, 7, '255,170,60', 0.7); }
  },
  14(g) { // điện: ngói, đầu đao, bậc thềm
    for (let x = 18; x < 104; x += 4) net(g, '#38080e', 0.5, [[60 + (x - 60) * 0.82, 12], [x, 20.5]]);
    for (let x = 38; x < 84; x += 4) net(g, '#5a1018', 0.5, [[60 + (x - 60) * 0.85, 4.5], [x, 11.5]]);
    for (const d of [-1, 1]) { net(g, '#e8b450', 1, [[60 + d * 40, 20.5], [60 + d * 48, 20], [60 + d * 50, 16.5]]); net(g, '#e8b450', 0.8, [[60 + d * 22, 11.5], [60 + d * 29, 10], [60 + d * 30, 7.5]]); }
    o(g, '#5a3038', 20, 34, 80, 1.4); o(g, '#e8b450', 24, 20.6, 72, 0.6);
  },
  15(g) { // nghiên mực: vân đá, giọt mực bốc lên
    vong(g, '#8a84a4', 0.5, 60, 31, 49, 6.2); vong(g, '#6a58c0', 0.5, 60, 30, 30, 3); vong(g, '#8a70f0', 0.4, 60, 30, 17, 1.6);
    for (const [x, y, r] of [[44, 24, 1.4], [50, 18, 0.9], [72, 22, 1.6], [68, 15, 0.8], [58, 25, 1]]) { tron(g, '#0b0816', x, y, r + 0.4); tron(g, '#5a48b0', x, y, r); tron(g, '#c8b8ff', x - r * 0.3, y - r * 0.3, r * 0.3); }
  },
};
IK.themCanh = (g, so) => VACH[so]?.(g);

// ---------- vài món còn phẳng ----------
DC.biaNghieng.ve = (g, d) => {
  d.ng = Math.min(0.35, (d.ng || 0.04) + (d.k || 0) * 0.002);
  bau(g, '#3a3428', d.x, d.y - 0.5, 12, 2.6);
  g.save(); g.translate(d.x, d.y); g.rotate(d.ng * (d.x % 2 ? 1 : -1));
  g.fillStyle = VIEN; g.beginPath(); g.moveTo(-9, 0); g.lineTo(-9, -21); g.quadraticCurveTo(0, -34, 9, -21); g.lineTo(9, 0); g.fill();
  g.fillStyle = '#767880'; g.beginPath(); g.moveTo(-7.8, -0.5); g.lineTo(-7.8, -20.6); g.quadraticCurveTo(0, -31.6, 7.8, -20.6); g.lineTo(7.8, -0.5); g.fill();
  net(g, '#9a9ca4', 0.8, [[-6.4, -2], [-6.4, -20]]); vong(g, '#4a4c54', 0.7, 0, -22, 3, 3); for (let j = 0; j < 3; j++) { o(g, '#3a3c44', -3.5, -16 + j * 4, 7, 0.8); o(g, '#3a3c44', -0.4, -17 + j * 4, 0.8, 2.6); }
  net(g, VIEN, 0.6, [[4, -27], [2, -22], [5, -18]]); bau(g, '#4a6a3c', -5, -1.5, 3.5, 1.8); bau(g, '#4a6a3c', 6, -19, 1.8, 1);
  g.restore();
};
DC.chuongLon.ve = (g, d) => {
  g.save(); g.translate(d.x, d.y); g.rotate(d.goc * 0.4);
  hop(g, '#3a2414', -2, 0, 4, 6); vong(g, VIEN, 2.4, 0, 8, 3.5); vong(g, '#c8983c', 1, 0, 8, 3.5);
  g.fillStyle = VIEN; g.beginPath(); g.moveTo(-17, 37); g.bezierCurveTo(-11, 28, -14, 9, 0, 9); g.bezierCurveTo(14, 9, 11, 28, 17, 37); g.fill();
  g.fillStyle = '#b8862c'; g.beginPath(); g.moveTo(-15, 35.8); g.bezierCurveTo(-10, 27, -12.5, 10.4, 0, 10.4); g.bezierCurveTo(12.5, 10.4, 10, 27, 15, 35.8); g.fill();
  net(g, '#f0d080', 1.6, [[-6, 15], [-8, 30]]); for (const y of [17, 29]) { o(g, '#7a5418', -10.6, y, 21.2, 1.4); o(g, '#e8c060', -10.6, y + 1.4, 21.2, 0.6); }
  for (const x of [-6, -2, 2, 6]) tron(g, '#e8c060', x, 14.5, 0.9); vong(g, '#7a5418', 0.8, 0, 23, 4.4); IK.chuVien(g, '鐘', 0, 25.4, 6, '#ffd877'); tron(g, '#7a5418', 0, 38.5, 2);
  g.restore();
};
DC.vongTieng.ve = (g, d) => {
  if (d.gon > 0) { const r = (1 - d.gon) * 34; for (const k of [1, 0.6]) vong(g, `rgba(190,190,220,${d.gon * 0.5})`, 0.8, d.x, d.y, r * k, r * k, Math.PI, 7); }
  for (const [dx, h, w] of [[-8, 8, 5], [1, 13, 5.5], [9, 6, 4]]) { tg(g, VIEN, [[d.x + dx - w, d.y], [d.x + dx, d.y - h - 1.4], [d.x + dx + w, d.y]]); tg(g, '#6a6480', [[d.x + dx - w + 1, d.y], [d.x + dx, d.y - h], [d.x + dx + w - 1, d.y]]); net(g, '#a8a2c0', 0.8, [[d.x + dx - 1, d.y - h + 3], [d.x + dx - w + 2.2, d.y - 1]]); }
};
DC.day_leo.ve = (g, d) => {
  const rung = G.M.ai.canh === 'rung', pts = [];
  for (let i = 0; i <= 6; i++) { const k = i / 6; pts.push([d.x + Math.sin(d.goc) * i * 6 * k + Math.sin(G.t * 1.3 + i + d.x) * k, d.y + i * 6]); }
  day(g, rung ? '#4a7a3c' : '#7a6a74', 1.8, pts);
  pts.slice(1).forEach(([x, y], i) => { const s = i % 2 ? 1 : -1; if (rung) la(g, i % 2 ? '#6aa04c' : '#4a8a3c', x + s * 3.6, y - 1, 3.8, s * 0.5); else { vong(g, VIEN, 2, x, y - 3, 1.8, 3); vong(g, '#a898a0', 0.9, x, y - 3, 1.8, 3); } });
};
})();

// Vẽ lại bảy món từng đặt vô lý: cổng ngõ, ao nhỏ cho đồ dưới nước, thác đổ từ mỏm đá, cầu treo đứt.
(() => {
'use strict';
const IK = window.IK, G = IK.G, DC = IK.DECO;
const VIEN = '#0b0816', GO = '#7a4c30', VANG = '#e8b450';
const o = (g, c, x, y, w, h) => { g.fillStyle = c; g.fillRect(x, y, w, h); };
const hop = (g, c, x, y, w, h) => { o(g, VIEN, x - 1, y - 1, w + 2, h + 2); o(g, c, x, y, w, h); };
const bau = (g, c, x, y, rx, ry) => { g.fillStyle = c; g.beginPath(); g.ellipse(x, y, rx, ry, 0, 0, 7); g.fill(); };
const tg = (g, c, pts) => { g.fillStyle = c; g.beginPath(); pts.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.fill(); };
const net = (g, c, w, pts) => { g.strokeStyle = c; g.lineWidth = w; g.lineCap = g.lineJoin = 'round'; g.beginPath(); pts.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.stroke(); };

// ao con xây đá trên nền, mặt nước cao hơn sàn 3 điểm
function ao(g, x, y, r) {
  hop(g, '#2c5478', x - r, y - 4, r * 2, 4);
  o(g, '#5a90b8', x - r, y - 4, r * 2, 1);
  for (let i = 0; i < 3; i++) o(g, 'rgba(200,232,255,.55)', x - r + 6 + ((G.t * 6 + i * r * 0.7) % (r * 2 - 14)), y - 2.5 + (i % 2), 5, 0.6);
  for (const s of [-1, 1]) { bau(g, VIEN, x + s * (r + 1), y - 2.5, 6, 4); bau(g, '#6a7480', x + s * (r + 1), y - 2.5, 5, 3); bau(g, '#8a94a0', x + s * (r + 1) - 1, y - 3.6, 2.6, 1.2); }
}
for (const [ten, r] of [['thuyen', 33], ['hoaDang', 22], ['caQuay', 22], ['laSung', 23]]) {
  const cu = DC[ten].ve;
  DC[ten].ve = (g, d) => {
    if (!d.ao) return cu(g, d); // nổi thẳng trên mặt nước sâu
    ao(g, d.x, d.y, r);
    g.save(); g.translate(0, -3); cu(g, d); g.restore();
  };
}

// cổng ngõ: hai trụ gạch, mái ngói, cánh cửa gỗ ở giữa
const cuaCu = DC.cua.ve;
DC.cua.ve = (g, d) => {
  const x = d.x, y = d.y;
  o(g, 'rgba(6,4,14,.55)', x - 9, y - 34, 18, 34);
  cuaCu(g, d);
  for (const s of [-1, 1]) {
    const a = s < 0 ? x - 17 : x + 9;
    hop(g, '#8a4a38', a, y - 38, 8, 38);
    for (let i = 0; i < 9; i++) { o(g, '#5a2c24', a, y - 4 - i * 4, 8, 0.7); o(g, '#5a2c24', a + (i % 2 ? 2.5 : 5.5), y - 8 - i * 4, 0.7, 4); }
    hop(g, '#6a6470', a - 1, y - 3, 10, 3);
  }
  tg(g, VIEN, [[x - 26, y - 37], [x - 15, y - 51], [x + 15, y - 51], [x + 26, y - 37]]);
  tg(g, '#4a3a58', [[x - 23, y - 39], [x - 14, y - 49.5], [x + 14, y - 49.5], [x + 23, y - 39]]);
  for (let i = -18; i <= 18; i += 6) net(g, '#6a5878', 1.2, [[x + i * 0.65, y - 49], [x + i, y - 40]]);
  hop(g, '#6a5878', x - 13, y - 53, 26, 2.5);
};

// thác nhỏ đổ từ mỏm đá xuống vũng, cá chép vượt ngược lên
DC.caChep.ve = (g, d) => {
  const x = d.x, y = d.y;
  tg(g, VIEN, [[x - 36, y], [x - 30, y - 30], [x - 19, y - 49], [x - 3, y - 50], [x - 2, y - 40], [x - 9, y - 26], [x - 7, y]]);
  tg(g, '#56606c', [[x - 33, y], [x - 28, y - 30], [x - 18, y - 47], [x - 5, y - 48], [x - 4, y - 41], [x - 11, y - 27], [x - 9, y]]);
  net(g, '#7a8694', 1.2, [[x - 20, y - 28], [x - 14, y - 43], [x - 7, y - 46]]); net(g, '#3a424c', 1, [[x - 21, y - 14], [x - 13, y - 20]]);
  g.globalAlpha = 0.75; tg(g, '#78b0e0', [[x - 6, y - 47], [x + 1, y - 45], [x + 6, y - 24], [x + 8, y - 3], [x - 5, y - 3], [x - 4, y - 26]]); g.globalAlpha = 1;
  for (let i = 0; i < 5; i++) { const k = (G.t * 1.4 + i * 0.2) % 1; o(g, '#e0f4ff', x - 3 + (i % 3) * 3 + k * 2, y - 44 + k * 38, 0.9, 4); }
  ao(g, x + 4, y, 17);
  for (let i = 0; i < 4; i++) { const k = (G.t * 1.8 + i * 0.25) % 1; o(g, '#e0f4ff', x - 6 + i * 5, y - 5 - Math.sin(k * Math.PI) * 5, 1.3, 1.3); }
  const p = (G.t * 0.5 + x * 0.013) % 1;
  if (p < 0.8) {
    g.save(); g.translate(x + 7 - p * 9, y - 6 - p * 46); g.rotate(-1.75 + Math.sin(p * 18) * 0.3);
    tg(g, VIEN, [[-7, 0], [-1, -4.6], [8.5, 0], [-1, 4.6]]); tg(g, '#e8602c', [[-5.5, 0], [-1, -3.4], [7, 0], [-1, 3.4]]); tg(g, '#ffd877', [[-5, 0], [-11, -4.5], [-9, 0], [-11, 4.5]]); o(g, VIEN, 4, -1.4, 1.2, 1.2);
    g.restore();
  }
};

// cầu treo đứt: còn một cọc ở mép sàn, nhịp cầu rủ xuống phía trống, đung đưa khi đi qua
DC.cauTreo.ve = (g, d) => {
  const h = d.h || 1, x = d.x, y = d.y, lac = (d.goc || 0) * 26 + Math.sin(G.t * 1.3 + x) * 1.2;
  const diem = (k) => [x + h * (3 + 5 * Math.sin(k * 1.4)) + lac * k * k, y + 2 + k * 40];
  hop(g, GO, x - h * 6 - 2, y - 17, 4, 17); hop(g, VANG, x - h * 6 - 2, y - 17, 4, 2);
  for (const lech of [-3.5, 3.5]) net(g, '#a8865a', 0.9, [[x - h * 6, y - 14], ...[0, 0.25, 0.5, 0.75, 1].map((k) => { const [a, b] = diem(k); return [a + lech, b]; })]);
  for (let i = 0; i < 6; i++) { const [a, b] = diem(i / 6 + 0.04); g.save(); g.translate(a, b); g.rotate(h * 0.12 + lac * 0.02 * (i % 2 ? 1 : -1)); hop(g, i % 2 ? '#6a4428' : GO, -5, -1.5, 10, 3.4); g.restore(); }
};
})();
