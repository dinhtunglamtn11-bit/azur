// Hình vẽ chi tiết cho phòng đặc biệt, Thư Phòng, đồ trong ải, rương, bìa game và biểu tượng tab.
(() => {
'use strict';
const IK = window.IK, G = IK.G, p = IK.pha;
const toi = (c, k = 0.35) => p(c, '#000000', k);
const sang = (c, k = 0.3) => p(c, '#ffffff', k);
const VIEN = '#0b0816', GO = '#7a4c30', VANG = '#e8b450', DO = '#a82c34';
const o = (g, c, x, y, w, h) => { g.fillStyle = c; g.fillRect(x, y, w, h); };
const bau = (g, c, x, y, rx, ry, a = 0) => { g.fillStyle = c; g.beginPath(); g.ellipse(x, y, rx, ry, a, 0, 7); g.fill(); };
const tron = (g, c, x, y, r) => bau(g, c, x, y, r, r);
const tg = (g, c, pts) => { g.fillStyle = c; g.beginPath(); pts.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.closePath(); g.fill(); };
const net = (g, c, w, pts) => { g.strokeStyle = c; g.lineWidth = w; g.lineCap = g.lineJoin = 'round'; g.beginPath(); pts.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.stroke(); };
const vong = (g, c, w, x, y, rx, ry = rx, a0 = 0, a1 = 7) => { g.strokeStyle = c; g.lineWidth = w; g.beginPath(); g.ellipse(x, y, rx, ry, 0, a0, a1); g.stroke(); };
// khối gỗ có viền, cạnh sáng và cạnh tối
const hop = (g, c, x, y, w, h) => { o(g, VIEN, x - 1, y - 1, w + 2, h + 2); o(g, c, x, y, w, h); o(g, sang(c, 0.22), x, y, w, Math.min(1, h)); o(g, toi(c, 0.3), x, y + h - Math.min(1.2, h), w, Math.min(1.2, h)); };
const dinh = (g, x, y) => { tron(g, VIEN, x, y, 1.4); tron(g, VANG, x, y, 0.9); };

// ---------- 12 phòng đặc biệt ----------
const PV = IK.PV = {
  trong(g, x, y, mau, k, dang) { // trống cái trên giá, y là chân giá
    const cy = y - 18, r = 13 * k;
    net(g, VIEN, 4.5, [[x - 13, y], [x - 6, cy]]); net(g, VIEN, 4.5, [[x + 13, y], [x + 6, cy]]);
    net(g, GO, 2.5, [[x - 13, y], [x - 6, cy]]); net(g, GO, 2.5, [[x + 13, y], [x + 6, cy]]);
    hop(g, toi(GO, 0.2), x - 12, y - 4, 24, 2);
    tron(g, VIEN, x, cy, r + 1.2); tron(g, mau, x, cy, r); vong(g, sang(mau, 0.35), 0.8, x, cy, r - 1, r - 1, 3.3, 5.4);
    tron(g, VIEN, x, cy, r * 0.7); tron(g, dang ? '#ffffff' : '#ecd8a8', x, cy, r * 0.63);
    for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6; dinh(g, x + Math.cos(a) * r * 0.85, cy + Math.sin(a) * r * 0.85); }
    vong(g, toi(mau, 0.1), 0.7, x, cy, r * 0.46);
  },
  chieng(g, x, y) {
    for (const d of [-1, 1]) hop(g, GO, x + d * 10 - 1.2, y - 24, 2.4, 24);
    hop(g, DO, x - 13, y - 26, 26, 3); for (const d of [-1, 1]) tron(g, VANG, x + d * 13, y - 24.5, 2);
    net(g, VIEN, 0.8, [[x - 5, y - 23], [x - 5, y - 15]]); net(g, VIEN, 0.8, [[x + 5, y - 23], [x + 5, y - 15]]);
    tron(g, VIEN, x, y - 10, 9); tron(g, '#b8862c', x, y - 10, 8); vong(g, '#e8c060', 1, x, y - 10, 5.5); tron(g, '#e8c060', x, y - 10, 2.8); tron(g, '#fff0b0', x - 0.8, y - 11, 1);
  },
  den(g, x, y, bat) { // đèn kéo quân trên chân đồng
    hop(g, '#8a6428', x - 1.5, y - 13, 3, 11); hop(g, '#8a6428', x - 6, y - 2.5, 12, 2.5);
    const thit = bat ? '#ffab48' : '#4a3240';
    tg(g, VIEN, [[x - 7, y - 33], [x + 7, y - 33], [x + 10.5, y - 23], [x + 7, y - 13], [x - 7, y - 13], [x - 10.5, y - 23]]);
    tg(g, thit, [[x - 6, y - 32], [x + 6, y - 32], [x + 9, y - 23], [x + 6, y - 14], [x - 6, y - 14], [x - 9, y - 23]]);
    if (bat) { bau(g, '#ffe8a0', x, y - 23, 4, 7); tg(g, '#fff8d8', [[x - 1.5, y - 21], [x, y - 28], [x + 1.5, y - 21]]); }
    for (const d of [-4, 4]) net(g, bat ? '#b8501c' : '#2a1c28', 0.8, [[x + d * 0.8, y - 32], [x + d * 1.4, y - 23], [x + d * 0.8, y - 14]]);
    hop(g, VANG, x - 8, y - 35, 16, 2); hop(g, VANG, x - 8, y - 13.5, 16, 2); tron(g, VANG, x, y - 36.5, 1.8);
    if (bat) IK.quang(g, x, y - 23, 36, '255,160,60', 0.65);
  },
  denMau(g, x, y, bat) { // đèn nhỏ trên bảng mẫu
    net(g, VIEN, 0.7, [[x, y - 11], [x, y - 8]]); bau(g, VIEN, x, y, 7.5, 8.5); bau(g, bat ? '#e8602c' : '#5a4a54', x, y, 6.3, 7.3);
    if (bat) bau(g, '#ffd877', x, y, 3, 4.5);
    o(g, '#8a5c20', x - 3.5, y - 9, 7, 2); o(g, '#8a5c20', x - 3.5, y + 7, 7, 2);
  },
  da(g, x, y, w) {
    const s = 7 + w, mat = [[x - s, y - 0.5], [x - s * 0.95, y - s * 0.8], [x - s * 0.45, y - s * 1.5], [x + s * 0.35, y - s * 1.62], [x + s * 0.9, y - s * 1.05], [x + s, y - 0.5]];
    bau(g, 'rgba(0,0,0,.4)', x, y, s + 2, 2);
    tg(g, VIEN, mat.map(([a, b]) => [a + Math.sign(a - x), b - 1])); tg(g, '#877d76', mat);
    tg(g, '#a89e94', [mat[1], mat[2], mat[3], [x - s * 0.15, y - s]]); tg(g, '#625a58', [mat[3], mat[4], mat[5], [x + s * 0.3, y - s * 0.6]]);
    net(g, '#4a4442', 0.6, [[x - s * 0.15, y - s], [x + s * 0.05, y - s * 0.45], [x - s * 0.2, y - 2]]);
    bau(g, '#5a7a3a', x - s * 0.45, y - s * 1.42, s * 0.35, 1.2, -0.6); bau(g, '#5a7a3a', x + s * 0.6, y - 1.5, s * 0.3, 1.2);
    IK.chuVien(g, String(w), x, y - s * 0.45, 10, '#fff4d0');
  },
  can(g, x, san, k) {
    hop(g, '#8a6420', x - 14, san - 4, 28, 4); hop(g, '#b8862c', x - 3, san - 70, 6, 66); o(g, '#e8c060', x - 2, san - 68, 1.2, 62);
    for (const yy of [san - 60, san - 30, san - 10]) hop(g, VANG, x - 4.5, yy, 9, 2);
    hop(g, '#c8983c', x - 34, san - 73, 68, 3); tron(g, VIEN, x, san - 72, 5); tron(g, '#e8c060', x, san - 72, 4); tron(g, DO, x, san - 72, 1.8);
    for (const s of [-1, 1]) {
      const cx = x + s * 32, cy = san - 46 + k * 10;
      tron(g, VANG, cx, san - 71, 2);
      for (const d of [-7, 0, 7]) net(g, '#a89870', 0.8, [[cx, san - 70], [cx + d, cy]]);
      g.fillStyle = VIEN; g.beginPath(); g.ellipse(cx, cy, 10, 6, 0, 0, Math.PI); g.fill(); g.fillStyle = '#c8983c'; g.beginPath(); g.ellipse(cx, cy, 9, 5, 0, 0, Math.PI); g.fill(); o(g, '#f0d080', cx - 9, cy - 0.5, 18, 1.2);
    }
  },
  giaManh(g, x, y, chon) { // cuộn tranh treo mảnh ghép
    hop(g, GO, x - 1.5, y - 12, 3, 10); hop(g, GO, x - 7, y - 2, 14, 2);
    o(g, VIEN, x - 12, y - 45, 24, 34); o(g, chon ? '#ffd877' : '#e9dfc0', x - 11, y - 44, 22, 32);
    for (const yy of [y - 47, y - 11]) { hop(g, '#8a2430', x - 13, yy, 26, 2.5); for (const d of [-1, 1]) tron(g, VANG, x + d * 14, yy + 1.2, 1.8); }
    if (chon) IK.quang(g, x, y - 28, 26, '255,216,119', 0.45);
  },
  manh(g, x, y) { // mảnh giấy rách
    tg(g, VIEN, [[x - 7, y - 7], [x + 6, y - 8], [x + 4, y - 3], [x + 7, y + 1], [x + 5, y + 8], [x - 1, y + 5], [x - 6, y + 8]]);
    tg(g, '#e8d8a8', [[x - 6, y - 6], [x + 4.5, y - 7], [x + 3, y - 3], [x + 6, y + 1], [x + 4, y + 6.5], [x - 1, y + 4], [x - 5, y + 6.5]]);
    tron(g, '#c87830', x - 1, y - 1, 3); net(g, '#2a6a48', 1.2, [[x - 4, y + 3], [x - 2, y]]); o(g, '#c0342c', x - 1, y - 5, 3, 1.5);
  },
  an(g, x, y) { // ấn son
    hop(g, '#d8354a', x - 6, y - 1, 12, 8); hop(g, VANG, x - 7, y - 3, 14, 2.5); hop(g, '#b8862c', x - 3, y - 7, 6, 4); tron(g, VIEN, x, y - 9, 4); tron(g, '#e8c060', x, y - 9, 3); tron(g, '#fff0b0', x - 1, y - 10, 1);
    IK.chuVien(g, '印', x, y + 5, 6, '#ffd877');
  },
  thu(g, x, y, ph, mo, i) { // nghê đá nằm ngủ
    const da = ['#4a3a6c', '#3e3a68', '#503a64', '#40406e'][i % 4];
    bau(g, 'rgba(0,0,0,.4)', x, y, 17, 2.5);
    net(g, VIEN, 5, [[x + 10, y - 5], [x + 18, y - 8], [x + 16, y - 16 - ph]]); net(g, da, 3, [[x + 10, y - 5], [x + 18, y - 8], [x + 16, y - 16 - ph]]); tron(g, sang(da), x + 16, y - 17 - ph, 2.8);
    bau(g, VIEN, x + 2, y - 8 - ph * 0.5, 14, 9 + ph * 0.4); bau(g, da, x + 2, y - 8 - ph * 0.5, 12.8, 7.8 + ph * 0.4);
    for (const d of [2, 7]) vong(g, sang(da, 0.18), 0.8, x + d, y - 8, 3, 3, 3.6, 5.8);
    const hx = x - 6, hy = y - 12 - ph;
    for (let a = 0; a < 7; a++) { const t = 2.4 + a * 0.75; tron(g, toi(da, 0.25), hx + Math.cos(t) * 8, hy + Math.sin(t) * 7, 3.2); }
    for (const d of [-1, 1]) tg(g, da, [[hx + d * 3, hy - 6], [hx + d * 7, hy - 13], [hx + d * 8, hy - 3]]);
    tron(g, VIEN, hx, hy, 8.5); tron(g, da, hx, hy, 7.5); bau(g, sang(da, 0.16), hx, hy + 3, 5, 3);
    bau(g, VIEN, hx, hy + 1.5, 1.8, 1.2); net(g, VIEN, 0.7, [[hx - 3, hy + 4], [hx, hy + 5], [hx + 3, hy + 4]]);
    for (const d of [-3.5, 3.5]) { if (mo) { tron(g, '#ff6a28', hx + d, hy - 1.5, 2.2); o(g, VIEN, hx + d - 0.4, hy - 3, 0.8, 3); } else vong(g, '#d8c8f8', 0.8, hx + d, hy - 2.5, 2, 2, 0.4, 2.7); }
    for (const d of [-9, 1]) { bau(g, VIEN, x + d, y - 2, 4.5, 2.8); bau(g, sang(da, 0.1), x + d, y - 2, 3.5, 2); }
    if (mo) IK.quang(g, hx, hy, 26, '255,90,30', 0.45);
  },
  chuong(g, x, y) {
    for (const d of [-1, 1]) hop(g, GO, x + d * 9 - 1, y - 27, 2, 23);
    hop(g, DO, x - 13, y - 30, 26, 3); for (const d of [-1, 1]) tg(g, VANG, [[x + d * 13, y - 30], [x + d * 16, y - 33], [x + d * 13, y - 27]]);
    net(g, VIEN, 1.2, [[x, y - 27], [x, y - 22]]); vong(g, VIEN, 1.4, x, y - 22, 2.5);
    g.fillStyle = VIEN; g.beginPath(); g.moveTo(x - 8.5, y - 3); g.quadraticCurveTo(x - 7, y - 23, x, y - 22); g.quadraticCurveTo(x + 7, y - 23, x + 8.5, y - 3); g.fill();
    g.fillStyle = '#c8983c'; g.beginPath(); g.moveTo(x - 7, y - 4); g.quadraticCurveTo(x - 6, y - 21, x, y - 20.5); g.quadraticCurveTo(x + 6, y - 21, x + 7, y - 4); g.fill();
    hop(g, '#e8c060', x - 7.5, y - 6, 15, 2); o(g, '#8a6420', x - 5, y - 13, 10, 1.2); o(g, '#f4dc90', x - 3.5, y - 18, 1.5, 9); tron(g, '#8a6420', x, y - 2, 1.8);
  },
  cocVan(g, x, y, ha) { // cọc kéo ván, đèn báo trên đầu
    hop(g, GO, x - 3, y - 25, 6, 25); for (const yy of [y - 18, y - 8]) hop(g, '#c8a868', x - 3.5, yy, 7, 2);
    bau(g, toi(GO), x, y, 7, 2);
    net(g, '#c8a868', 0.9, [[x + 3, y - 22], [x + 9, ha ? y - 6 : y - 16]]);
    tron(g, VIEN, x, y - 28, 5); tron(g, ha ? '#7dffa0' : '#d8354a', x, y - 28, 3.8); tron(g, '#ffffff', x - 1.2, y - 29.2, 1.1);
    if (ha) IK.quang(g, x, y - 28, 16, '125,255,160', 0.55);
  },
  vanCau(g, x, san, rung) {
    for (const d of [-1, 1]) net(g, '#c8a868', 0.9, [[x + d * 16, san - 4 + rung], [x + d * 19, san - 13]]);
    hop(g, '#a87a4c', x - 16, san - 4 + rung, 32, 4); for (let i = -12; i <= 12; i += 6) o(g, '#6a4428', x + i, san - 4 + rung, 0.7, 4); dinh(g, x - 13, san - 2 + rung); dinh(g, x + 13, san - 2 + rung);
  },
  em(g, x, y, di) {
    const b = di ? Math.sin(G.t * 9) * 2 : 0;
    net(g, '#3a2414', 2.4, [[x - 2, y - 4], [x - 2 - b, y]]); net(g, '#3a2414', 2.4, [[x + 2, y - 4], [x + 2 + b, y]]);
    tg(g, VIEN, [[x - 6, y - 3], [x - 4, y - 13], [x + 4, y - 13], [x + 6, y - 3]]); tg(g, '#d8354a', [[x - 5, y - 4], [x - 3.5, y - 12], [x + 3.5, y - 12], [x + 5, y - 4]]);
    tg(g, '#ffd877', [[x - 2.5, y - 11], [x + 2.5, y - 11], [x, y - 6]]); net(g, '#f2c9a0', 1.8, [[x - 4, y - 11], [x - 6, y - 7 + b * 0.5]]); net(g, '#f2c9a0', 1.8, [[x + 4, y - 11], [x + 6, y - 7 - b * 0.5]]);
    tron(g, VIEN, x, y - 17, 6.5); tron(g, '#f2c9a0', x, y - 17, 5.5);
    for (const d of [-1, 1]) { tron(g, '#181226', x + d * 4, y - 21.5, 2.6); o(g, '#d8354a', x + d * 4 - 1, y - 20, 2, 1); }
    bau(g, '#181226', x, y - 21.5, 2.5, 1.5); o(g, VIEN, x - 1, y - 18, 1.2, 1.8); o(g, VIEN, x + 2.4, y - 18, 1.2, 1.8); bau(g, 'rgba(232,96,96,.6)', x + 3.5, y - 15, 1.4, 1); net(g, '#a83c3c', 0.7, [[x, y - 14.5], [x + 2, y - 14]]);
  },
  nhaRieng(g, x, y) { // cổng nhà ở cuối đường
    for (const d of [0, 17]) hop(g, '#8a3430', x + d + 1, y - 30, 3, 30);
    hop(g, '#c89a60', x + 4, y - 27, 14, 27); o(g, VIEN, x + 10.7, y - 27, 0.7, 27); dinh(g, x + 9, y - 13); dinh(g, x + 13, y - 13);
    tg(g, VIEN, [[x - 8, y - 29], [x + 3, y - 43], [x + 19, y - 43], [x + 30, y - 29]]); tg(g, '#a84430', [[x - 5, y - 30], [x + 4, y - 42], [x + 18, y - 42], [x + 27, y - 30]]);
    for (let i = 0; i < 6; i++) net(g, '#6a2418', 0.7, [[x + 4 + i * 2.8, y - 41], [x - 2 + i * 5.2, y - 30]]);
    IK.chuVien(g, '家', x + 11, y - 30.5, 9, '#ffd877'); IK.quang(g, x + 11, y - 14, 22, '255,190,100', 0.4);
  },
  guong(g, x, y) {
    hop(g, GO, x - 1.5, y - 2, 3, 6); hop(g, GO, x - 8, y + 3, 16, 2.5);
    bau(g, VIEN, x, y - 11, 10, 13); bau(g, '#c8983c', x, y - 11, 9, 12); bau(g, '#6a8ac8', x, y - 11, 6.5, 9.5); bau(g, '#a0c8ff', x - 0.5, y - 12, 5.5, 8);
    net(g, '#ffffff', 1.2, [[x - 3, y - 13], [x + 1, y - 18]]); net(g, '#e0f0ff', 0.8, [[x - 2, y - 9], [x + 3, y - 15]]);
    for (const a of [0, 1.57, 3.14, 4.71]) dinh(g, x + Math.cos(a) * 8, y - 11 + Math.sin(a) * 11);
    tron(g, VANG, x, y - 25, 2.2);
  },
  anSan(g, x, san, mau) { // ấn khắc trên sàn
    bau(g, VIEN, x, san - 1, 14, 3.8); bau(g, toi(mau, 0.35), x, san - 1.5, 12.5, 3); vong(g, mau, 0.9, x, san - 1.8, 9, 2.1); vong(g, sang(mau, 0.4), 0.6, x, san - 1.8, 4.5, 1.1);
    for (let i = 0; i < 6; i++) { const a = i * Math.PI / 3 + G.t * 0.8; tron(g, sang(mau, 0.4), x + Math.cos(a) * 9, san - 1.8 + Math.sin(a) * 2.1, 0.8); }
  },
  canGat(g, x, y, goc) {
    hop(g, '#6a6470', x - 9, y - 6, 18, 6); o(g, '#4a4450', x - 6, y - 4, 12, 1.2);
    g.save(); g.translate(x, y - 6); g.rotate(goc);
    hop(g, '#b8862c', -1.5, -17, 3, 17); hop(g, VANG, -2.5, -8, 5, 2); tron(g, VIEN, 0, -19, 5); tron(g, '#d8354a', 0, -19, 4); tron(g, '#ff9a9a', -1.2, -20.2, 1.2);
    g.restore(); tron(g, VIEN, x, y - 6, 3); tron(g, '#c8983c', x, y - 6, 2);
  },
  tuong(g, x, y, sai) { // phiến tường đá xoay
    hop(g, '#5a5266', x - 17, y - 17, 34, 34);
    for (let j = 0; j < 4; j++) for (let i = 0; i < 3; i++) o(g, (i + j) % 2 ? '#655c74' : '#524a60', x - 17 + i * 12 - (j % 2) * 4 + (j % 2 && !i ? 4 : 0), y - 17 + j * 8.5, 11, 7.5);
    tron(g, VIEN, x, y, 14.5); tron(g, sai ? '#6a5a7a' : '#e8c060', x, y, 13.5); vong(g, sai ? '#8a7a9a' : '#fff0b0', 0.8, x, y, 12);
    for (const [a, b] of [[-14, -14], [14, -14], [-14, 14], [14, 14]]) dinh(g, x + a, y + b);
    if (!sai) IK.quang(g, x, y, 24, '255,216,119', 0.35);
  },
  thuyenRong(g, x, san, nhip) {
    const y = san - 6 + Math.sin(G.t * 3) * 1;
    for (const d of [-26, -8, 10]) { const q = Math.sin(nhip * 5 + d * 0.05) * 6; net(g, VIEN, 2.6, [[x + d, y - 4], [x + d + q, y + 9]]); net(g, '#c8a070', 1.4, [[x + d, y - 4], [x + d + q, y + 9]]); bau(g, '#c8a070', x + d + q, y + 9, 2, 3.5, -q * 0.08); }
    for (const d of [-22, -4, 14]) { tron(g, VIEN, x + d, y - 12, 4); tron(g, '#f2c9a0', x + d, y - 12, 3); o(g, '#d8354a', x + d - 3, y - 15, 6, 2); o(g, '#2a6a8a', x + d - 3, y - 9, 6, 6); }
    g.fillStyle = VIEN; g.beginPath(); g.moveTo(x - 46, y - 14); g.quadraticCurveTo(x - 36, y + 1, x - 24, y + 7); g.lineTo(x + 28, y + 7); g.quadraticCurveTo(x + 40, y + 2, x + 44, y - 10); g.lineTo(x + 34, y - 4); g.lineTo(x - 34, y - 4); g.fill();
    g.fillStyle = '#a8382c'; g.beginPath(); g.moveTo(x - 43, y - 11); g.quadraticCurveTo(x - 34, y + 1, x - 23, y + 5.5); g.lineTo(x + 27, y + 5.5); g.quadraticCurveTo(x + 38, y + 1, x + 41, y - 7); g.lineTo(x + 33, y - 2.5); g.lineTo(x - 33, y - 2.5); g.fill();
    net(g, VANG, 1.2, [[x - 33, y - 2], [x + 33, y - 2]]); for (let i = -24; i <= 24; i += 8) vong(g, VANG, 0.8, x + i, y + 2, 3.2, 2.6, 0, Math.PI);
    const hx = x + 45, hy = y - 14; bau(g, VIEN, hx, hy, 9, 7); bau(g, '#3a9a5a', hx, hy, 8, 6); tg(g, '#3a9a5a', [[hx + 3, hy - 3], [hx + 14, hy], [hx + 3, hy + 3]]); net(g, '#d8354a', 1.2, [[hx + 6, hy + 3], [hx + 13, hy + 4]]);
    for (const d of [-4, 1]) net(g, VANG, 1.4, [[hx + d, hy - 5], [hx + d - 3, hy - 12]]); tron(g, '#fff0b0', hx + 2, hy - 2, 2); tron(g, VIEN, hx + 2.6, hy - 2, 1);
    tg(g, '#3a9a5a', [[x - 46, y - 14], [x - 54, y - 22], [x - 46, y - 18], [x - 49, y - 27], [x - 41, y - 12]]);
  },
  dieu(g, x, y, goc, trong) { // diều sáo
    g.save(); g.translate(x, y); g.rotate(goc);
    const ve = (c, k) => { g.fillStyle = c; g.beginPath(); g.moveTo(-18 - k, 0); g.quadraticCurveTo(0, -15 - k, 18 + k, 0); g.quadraticCurveTo(0, 6 + k, -18 - k, 0); g.fill(); };
    ve(VIEN, 1.3); ve(trong ? '#e8c060' : '#d8453a', 0);
    bau(g, '#f4eeda', 0, -4, 7, 3.5); tron(g, '#d8453a', 0, -4, 1.8);
    for (const d of [-12, -6, 6, 12]) net(g, toi('#d8453a'), 0.6, [[d * 0.5, -8], [d, 1]]);
    net(g, GO, 1.2, [[-18, 0], [18, 0]]); net(g, GO, 1, [[0, -7.5], [0, 3]]);
    hop(g, '#c8a070', -6, -11, 12, 2.5); tron(g, VIEN, -6, -9.8, 1.2);
    g.restore();
    for (const d of [-1, 1]) { const pts = []; for (let i = 0; i < 6; i++) pts.push([x + d * 14 + Math.sin(G.t * 5 + i + d) * i * 0.7, y + 2 + i * 4.5]); net(g, '#f4eeda', 1, pts); tron(g, '#d8453a', ...pts[5], 1.8); }
  },
};

// ---------- rương ----------
IK.DINH.ruong = (g, mo, t) => { // vẽ quanh gốc (0,0) ở giữa đáy rương
  bau(g, 'rgba(0,0,0,.4)', 0, 0, 13, 2);
  hop(g, '#8a4a30', -10, -9, 20, 9); for (const x of [-5, 0, 5]) o(g, '#6a3420', x, -9, 0.5, 9);
  for (const x of [-10, 8]) { o(g, '#c8983c', x, -9, 2, 9); tron(g, '#fff0b0', x + 1, -2, 0.6); tron(g, '#fff0b0', x + 1, -7, 0.6); }
  if (mo) {
    hop(g, '#6a3420', -10, -21, 20, 6); o(g, '#c8983c', -10, -21, 20, 1.2);
    o(g, VIEN, -10, -15, 20, 6); o(g, '#1a0c18', -9, -14, 18, 5);
    for (const [x, y] of [[-5, -10], [-1, -11], [3, -10], [6, -10.5], [1, -9.5]]) { tron(g, '#b8862c', x, y, 2); tron(g, '#ffd877', x - 0.3, y - 0.3, 1.3); }
  } else {
    g.fillStyle = VIEN; g.beginPath(); g.moveTo(-11, -9); g.quadraticCurveTo(-11, -17, 0, -17); g.quadraticCurveTo(11, -17, 11, -9); g.fill();
    g.fillStyle = '#a86a40'; g.beginPath(); g.moveTo(-10, -9.5); g.quadraticCurveTo(-10, -16, 0, -16); g.quadraticCurveTo(10, -16, 10, -9.5); g.fill();
    for (const x of [-8, 7]) o(g, '#c8983c', x, -14.5, 1.8, 5.5);
    net(g, '#d8a060', 1, [[-6, -14.5], [6, -14.5]]); o(g, '#e8b450', -10.5, -10, 21, 1.8);
  }
  tron(g, VIEN, 0, -7, 3.2); tron(g, '#e8b450', 0, -7, 2.4); o(g, VIEN, -0.5, -7.5, 1, 2.6);
  if (!mo && Math.sin(t) > 0.7) { o(g, '#fff0c0', -5, -15, 1, 4); o(g, '#fff0c0', -6.5, -13.5, 4, 1); }
};

// ---------- Thư Phòng ----------
const T = IK.Them;
const sachDong = (g, x, y, w, cao, mau) => { // sách đóng chỉ đứng trên giá
  hop(g, mau, x, y - cao, w, cao); o(g, '#f4eeda', x + 1.5, y - cao + 2.5, w - 3, 6); o(g, toi(mau, 0.4), x + w / 2 - 0.4, y - cao + 3.5, 0.8, 4);
  for (let i = 0; i < 3; i++) o(g, '#e8d8a8', x, y - cao + 11 + i * 3, 2.2, 0.6);
};
T.veNen = (g) => {
  const y = 12 * 16, d = IK.Save.d, t = G.t;
  // tường gỗ, ván ốp chân tường, xà và cột
  o(g, '#1d1428', 0, 0, 640, y);
  for (let x = 0; x < 640; x += 26) { o(g, '#231935', x, 0, 13, y); o(g, '#160f22', x, 0, 0.8, y); }
  o(g, '#2e1c22', 0, y - 30, 640, 30); for (let x = 4; x < 640; x += 30) { o(g, '#221418', x, y - 26, 24, 22); o(g, '#3c2628', x, y - 26, 24, 1); }
  o(g, '#5a3824', 0, y - 31, 640, 2);
  hop(g, '#4a2c1c', 0, y - 119, 640, 7);
  for (let x = 6; x < 640; x += 22) { vong(g, '#6a4428', 1, x + 8, y - 112, 7, 5, 0, Math.PI); }
  for (const x of [16, 110, 196, 276, 366, 456, 532, 620]) { hop(g, '#4a2c1c', x - 4, y - 118, 8, 116); o(g, '#7a4c30', x - 3, y - 118, 1.5, 116); hop(g, '#6a6470', x - 6, y - 4, 12, 4); hop(g, '#6a4028', x - 8, y - 112, 16, 3); }
  // cửa sổ tròn chấn song chữ thọ
  tron(g, VIEN, 320, y - 78, 30); tron(g, '#7a4c30', 320, y - 78, 28); tron(g, '#243462', 320, y - 78, 24);
  for (const [a, b] of [[-14, -10], [-6, -17], [-17, 4], [12, 12], [4, -19]]) o(g, '#e8f0ff', 320 + a, y - 78 + b, 1, 1);
  tron(g, '#fff0cc', 330, y - 87, 7.5); tron(g, '#e8d4a0', 328, y - 89, 1.6);
  net(g, '#2a5a44', 1.6, [[298, y - 68], [310, y - 80], [322, y - 82]]); for (const [a, b] of [[306, -76], [314, -82], [320, -84]]) bau(g, '#2a5a44', a, y + b, 4, 1.4, -0.5);
  net(g, '#4a2c1c', 1.8, [[320, y - 102], [320, y - 54]]); net(g, '#4a2c1c', 1.8, [[296, y - 78], [344, y - 78]]); vong(g, '#4a2c1c', 1.8, 320, y - 78, 12);
  // cửa ra
  hop(g, '#5a3824', 34, y - 66, 52, 66); o(g, '#2a4470', 40, y - 60, 40, 60); o(g, '#4a6a9a', 40, y - 26, 40, 26); tron(g, '#e8f0ff', 68, y - 46, 5); tg(g, '#1c3458', [[40, y - 20], [56, y - 34], [70, y - 22], [80, y - 28], [80, y - 8], [40, y - 8]]);
  IK.quang(g, 60, y - 30, 46, '150,180,255', 0.45);
  hop(g, '#7a4c30', 40, y - 60, 12, 60); for (const b of [-52, -30]) hop(g, '#8a5c38', 42, y + b, 8, 16); tron(g, VANG, 49, y - 32, 1.8);
  hop(g, DO, 38, y - 74, 44, 8); IK.chuVien(g, '書 房', 60, y - 67.5, 7, '#ffd877');
  // tủ đồ chạm
  hop(g, '#6a4428', 128, y - 70, 44, 66); hop(g, '#8a5c38', 126, y - 73, 48, 4); for (const x of [129, 167]) hop(g, '#4a2c1c', x, y - 4, 4, 4);
  for (const x of [131, 151]) { hop(g, '#7a5030', x, y - 66, 18, 28); hop(g, '#7a5030', x, y - 34, 18, 26); vong(g, '#b8862c', 0.8, x + 9, y - 52, 6, 9); vong(g, '#b8862c', 0.8, x + 9, y - 52, 2.5); for (const b of [-28, -20, -14]) net(g, '#5a3420', 0.7, [[x + 3, y + b], [x + 15, y + b]]); }
  for (const x of [147, 153]) { tron(g, VANG, x, y - 38, 2.2); net(g, VANG, 0.8, [[x, y - 36], [x, y - 32]]); }
  // giá sách: mỗi ải thắng thêm một cuốn
  hop(g, '#5a3a24', 205, y - 84, 56, 82);
  for (let h = 0; h < 3; h++) { o(g, '#24160e', 208, y - 80 + h * 26, 50, 24); hop(g, '#8a5c38', 207, y - 56 + h * 26, 52, 2.5); }
  hop(g, '#8a5c38', 201, y - 89, 64, 4); for (const s of [-1, 1]) tg(g, '#8a5c38', [[233 + s * 30, y - 89], [233 + s * 36, y - 94], [233 + s * 32, y - 85]]);
  d.daQua.forEach((so, i) => { const h = i / 5 | 0; sachDong(g, 210 + (i % 5) * 9.6, y - 56 + h * 26, 8, 17 + (so % 4), IK.AI[so - 1].mau[2]); });
  for (let h = Math.ceil(d.daQua.length / 5); h < 3; h++) { const yy = y - 56 + h * 26; for (let i = 0; i < 3; i++) { bau(g, VIEN, 222, yy - 3 - i * 4.5, 11, 2.8); bau(g, '#d8c8a0', 222, yy - 3 - i * 4.5, 10, 2); tron(g, DO, 232, yy - 3 - i * 4.5, 1.6); } }
  // án thư chân quỳ, giấy, giá bút, nghiên, nến
  for (const [x, s] of [[295, 1], [345, -1]]) { net(g, VIEN, 5.5, [[x, y - 20], [x - s * 3, y - 10], [x + s, y - 1]]); net(g, '#6a4028', 3.6, [[x, y - 20], [x - s * 3, y - 10], [x + s, y - 1]]); }
  hop(g, '#6a4028', 298, y - 19, 44, 4); vong(g, '#b8862c', 0.8, 320, y - 17, 8, 1.6); hop(g, '#9a6440', 288, y - 24, 64, 4);
  hop(g, '#f4eeda', 301, y - 26.5, 24, 2.5); for (let i = 0; i < 5; i++) o(g, '#2a1810', 304 + i * 4, y - 26, 2, 1);
  hop(g, '#2e2a3c', 328, y - 29, 12, 5); bau(g, VIEN, 334, y - 28.5, 4, 1.4);
  for (const x of [340, 350]) hop(g, GO, x, y - 34, 1.5, 10); net(g, GO, 1.2, [[340, y - 33], [351, y - 33]]);
  for (const [x, c] of [[343, '#d8354a'], [347, '#3a8a5a']]) { net(g, '#c8a070', 1, [[x, y - 33], [x, y - 27]]); tg(g, VIEN, [[x - 1.4, y - 27], [x, y - 23.5], [x + 1.4, y - 27]]); o(g, c, x - 1, y - 34.5, 2, 1.5); }
  hop(g, '#c8983c', 292, y - 26, 7, 2); hop(g, '#e8dcc0', 294, y - 34, 3, 8);
  const lua = Math.sin(t * 9); tg(g, '#ff8a2a', [[293.5, y - 34], [295.5 + lua, y - 42], [297.5, y - 34]]); tg(g, '#ffe080', [[294.5, y - 34], [295.5 + lua * 0.5, y - 38], [296.5, y - 34]]);
  IK.quang(g, 296, y - 36, 34, '255,190,90', 0.55);
  // bàn thờ hồn: khăn đỏ, bài vị, lư hương, đôi nến
  hop(g, '#5a1c24', 382, y - 30, 56, 28); hop(g, '#8a5c38', 378, y - 34, 64, 4); for (const x of [383, 433]) hop(g, '#4a2c1c', x, y - 4, 4, 4);
  hop(g, DO, 392, y - 30, 36, 24); net(g, VANG, 1, [[394, y - 28], [426, y - 28]]); for (let x = 394; x < 428; x += 4) net(g, VANG, 0.8, [[x, y - 6], [x, y - 2]]);
  IK.chuVien(g, '魂', 410, y - 12, 13, '#ffd877');
  hop(g, '#2a1410', 404, y - 54, 12, 20); hop(g, VANG, 402, y - 56, 16, 2.5); IK.chuVien(g, '靈', 410, y - 41, 8, '#ffd877');
  for (const x of [386, 434]) { hop(g, '#c8983c', x - 3, y - 36, 6, 2); hop(g, DO, x - 1.2, y - 45, 2.4, 9); tg(g, '#ffb040', [[x - 2, y - 45], [x + Math.sin(t * 8 + x) * 0.8, y - 51], [x + 2, y - 45]]); IK.quang(g, x, y - 47, 14, '255,170,70', 0.5); }
  for (const x of [398, 422]) { bau(g, VIEN, x, y - 38, 5.5, 5); bau(g, '#b8862c', x, y - 38, 4.5, 4); o(g, '#e8c060', x - 5, y - 43, 10, 2); }
  IK.quang(g, 410, y - 44, 28, '120,220,255', 0.55);
  // tranh Đông Hồ treo dần
  const soTranh = Math.min(5, Math.floor(d.daQua.length / 3) + (d.daQua.length ? 1 : 0));
  [[84, 100], [160, 104], [378, 108], [452, 100], [548, 96]].forEach(([x, cao], i) => {
    if (i >= soTranh) return;
    const yy = y - cao;
    net(g, '#c8a868', 0.7, [[x + 4, yy - 3], [x + 18, yy - 11], [x + 32, yy - 3]]); dinh(g, x + 18, yy - 11);
    o(g, VIEN, x, yy - 2, 36, 42); o(g, '#8a2430', x + 1, yy - 1, 34, 40); o(g, '#e8d8a8', x + 3, yy + 2, 30, 34);
    g.save(); g.beginPath(); g.rect(x + 3, yy + 2, 30, 34); g.clip(); g.translate(x + 2, yy + 3); o(g, '#8aa860', 1, 29, 30, 4); T.TRANH_HO[i](g); g.restore();
    o(g, DO, x + 27, yy + 4, 4, 4); for (const b of [yy - 4, yy + 39]) { hop(g, GO, x - 1, b, 38, 2.2); for (const s of [-1, 1]) tron(g, VANG, x + 18 + s * 20, b + 1.1, 1.7); }
  });
  // giá tranh truyện
  net(g, VIEN, 4, [[486, y - 32], [478, y - 1]]); net(g, VIEN, 4, [[516, y - 32], [524, y - 1]]); net(g, GO, 2.4, [[486, y - 32], [478, y - 1]]); net(g, GO, 2.4, [[516, y - 32], [524, y - 1]]);
  hop(g, '#c8a860', 478, y - 64, 46, 34); o(g, '#f0d8a0', 481, y - 61, 40, 28); o(g, '#e89858', 481, y - 50, 40, 8);
  tron(g, '#e8602c', 512, y - 52, 5); tg(g, '#3a5a8a', [[481, y - 33], [494, y - 54], [505, y - 39], [511, y - 47], [521, y - 33]]); tg(g, '#2a6a48', [[481, y - 33], [490, y - 42], [500, y - 33]]);
  tron(g, VIEN, 499, y - 41, 2); net(g, VIEN, 1.6, [[499, y - 39], [499, y - 34]]);
  hop(g, GO, 476, y - 31, 50, 2.5);
  // đôn gỗ bày đồ
  for (const x of [549, 571]) net(g, '#6a4028', 2.6, [[x, y - 22], [x + (x < 560 ? -2 : 2), y - 12], [x, y - 1]]);
  hop(g, '#8a5434', 545, y - 26, 30, 4); net(g, '#6a4028', 1.6, [[549, y - 10], [571, y - 10]]);
  bau(g, VIEN, 555, y - 32, 6, 7); bau(g, '#3fbf8f', 555, y - 32, 5, 6); hop(g, '#3fbf8f', 553, y - 41, 4, 3); net(g, '#a8f0d0', 0.8, [[552, y - 35], [552, y - 30]]);
  hop(g, '#e8c547', 563, y - 32, 8, 6); tron(g, '#e8c547', 567, y - 36, 3.5); net(g, '#8a6420', 0.7, [[564, y - 29], [570, y - 29]]);
};

// ---------- đồ trang trải trong ải ----------
const DC = IK.DECO;
DC.thuyen.ve = (g, d) => {
  const b = Math.sin(G.t * 1.6 + d.x) * 2, l = (d.k || 0) * 2;
  g.save(); g.translate(d.x, d.y + b * 0.5 + l); g.rotate(b * 0.03 + d.goc * 0.2);
  net(g, VIEN, 3, [[6, -10], [26, -24]]); net(g, '#a87a4c', 1.6, [[6, -10], [26, -24]]); bau(g, '#a87a4c', 27, -25, 2, 5, 0.9);
  hop(g, GO, -1, -19, 1.6, 11); tg(g, VIEN, [[-12, -17], [-3, -24], [8, -17]]); tg(g, '#b89a58', [[-10, -17.5], [-3, -22.5], [6, -17.5]]); for (const x of [-7, -3, 1]) net(g, '#7a6434', 0.6, [[-3, -22], [x, -17.5]]);
  g.fillStyle = VIEN; g.beginPath(); g.moveTo(-28, -11); g.quadraticCurveTo(-18, 3, 0, 2); g.quadraticCurveTo(18, 3, 28, -11); g.quadraticCurveTo(0, -5, -28, -11); g.fill();
  g.fillStyle = '#7a4c30'; g.beginPath(); g.moveTo(-25, -9.5); g.quadraticCurveTo(-16, 1, 0, 0.5); g.quadraticCurveTo(16, 1, 25, -9.5); g.quadraticCurveTo(0, -4.5, -25, -9.5); g.fill();
  net(g, '#b07a50', 0.9, [[-22, -8], [-10, -6], [10, -6], [22, -8]]); net(g, '#4a2c1c', 0.6, [[-17, -3], [0, -2.5], [17, -3]]);
  for (const x of [-14, -2, 10]) dinh(g, x, -4.5);
  g.restore();
};
DC.sach.ve = (g, d) => {
  if (d.do_) { for (let i = 0; i < 4; i++) { g.save(); g.translate(d.x - 12 + i * 8, d.y - 2); g.rotate(i * 0.35 - 0.5); hop(g, i % 2 ? '#c0342c' : '#3a5a8a', -4, -1.5, 9, 3); o(g, '#e9e2cf', -3, -0.4, 7, 1); g.restore(); } bau(g, '#f4eeda', d.x + 6, d.y - 1, 4, 1); return; }
  for (const s of [-1, 1]) { net(g, VIEN, 3.6, [[d.x + s * 8, d.y - 9], [d.x + s * 6, d.y - 4], [d.x + s * 10, d.y]]); net(g, '#6a4028', 2, [[d.x + s * 8, d.y - 9], [d.x + s * 6, d.y - 4], [d.x + s * 10, d.y]]); }
  hop(g, '#8a5434', d.x - 12, d.y - 11, 24, 2.5);
  for (let i = 0; i < 4; i++) { const x = d.x - 7 + (i % 2) * 1.5, y = d.y - 15 - i * 3.6; hop(g, ['#3a5a8a', '#c0342c', '#3a6a48', '#c0342c'][i], x, y, 13, 2.8); o(g, '#f4eeda', x + 9, y + 0.4, 4, 2); for (let k = 0; k < 3; k++) o(g, '#e8d8a8', x + 1 + k * 2, y, 0.6, 2.8); }
};
DC.cua.ve = (g, d) => {
  const mo = d.goc, x = d.x;
  for (const a of [-8.5, 6.5]) { hop(g, '#4a2c1c', x + a, d.y - 34, 2.5, 34); hop(g, '#6a6470', x + a - 0.5, d.y - 3, 3.5, 3); }
  hop(g, '#6a4428', x - 9, d.y - 38, 19, 3.5); IK.chuVien(g, '福', x + 0.5, d.y - 34, 5, '#ffd877');
  if (d.bung) { tg(g, '#6a4428', [[x - 6, d.y - 1], [x - 2, d.y - 9], [x + 1, d.y - 1]]); tg(g, '#8a5c38', [[x + 1, d.y - 1], [x + 5, d.y - 5], [x + 7, d.y - 1]]); return; }
  const w = 13 * Math.max(0.15, Math.cos(mo)), vx = mo >= 0 ? x - 6 : x + 7 - w;
  hop(g, '#7a4c30', vx, d.y - 33, w, 33);
  for (let i = 1; i < 4; i++) o(g, '#4a2c1c', vx + w * i / 4, d.y - 32, 0.5, 31);
  for (const b of [-30, -10]) { o(g, '#3a2414', vx, d.y + b, w, 3); for (let i = 0; i < 3; i++) o(g, '#c8983c', vx + w * (0.18 + i * 0.3), d.y + b + 0.8, 1.2, 1.2); }
  vong(g, VANG, 0.9, vx + w * 0.72, d.y - 17, 1.8 * w / 13, 2.2); tron(g, VANG, vx + w * 0.72, d.y - 19.5, 0.9);
};
DC.noBo.ve = (g, d) => {
  const a = Math.atan2(G.P.y - 20 - (d.y - 18), G.P.x - d.x); d.a = IK.tron(d.a || 0, a, 0.03);
  for (const s of [-1, 1]) { net(g, VIEN, 4, [[d.x, d.y - 15], [d.x + s * 10, d.y]]); net(g, GO, 2.4, [[d.x, d.y - 15], [d.x + s * 10, d.y]]); }
  net(g, GO, 1.6, [[d.x - 6, d.y - 6], [d.x + 6, d.y - 6]]);
  g.save(); g.translate(d.x, d.y - 18); g.rotate(d.a);
  hop(g, '#6a4428', -12, -2.5, 24, 5); o(g, '#c8983c', -8, -2.5, 2, 5);
  net(g, VIEN, 4, [[5, -12], [10, -7], [12, 0], [10, 7], [5, 12]]); net(g, '#c8983c', 2.2, [[5, -12], [10, -7], [12, 0], [10, 7], [5, 12]]);
  net(g, '#e8e0d0', 0.6, [[5, -12], [-4, 0], [5, 12]]); net(g, '#c8a070', 1.4, [[-4, 0], [15, 0]]); tg(g, '#d8d4e8', [[14, -2.2], [20, 0], [14, 2.2]]); tg(g, '#d8354a', [[-4, 0], [-8, -3], [-6, 0], [-8, 3]]);
  g.restore(); tron(g, VIEN, d.x, d.y - 18, 2.6); tron(g, VANG, d.x, d.y - 18, 1.6);
};
DC.bia.ve = (g, d) => { // bia đá đội trên lưng rùa
  const k = d.k || 0;
  bau(g, VIEN, d.x, d.y - 4, 15, 6); bau(g, '#5a6a62', d.x, d.y - 4, 14, 5);
  for (const a of [-7, 0, 7]) vong(g, '#3a4a44', 0.7, d.x + a, d.y - 4, 3.2, 3);
  tron(g, VIEN, d.x + 16, d.y - 6, 4.2); tron(g, '#6a7a70', d.x + 16, d.y - 6, 3.2); o(g, VIEN, d.x + 17, d.y - 7, 1, 1);
  for (const a of [-11, 9]) bau(g, '#4a5a52', d.x + a, d.y - 0.5, 3.5, 1.5);
  g.fillStyle = VIEN; g.beginPath(); g.moveTo(d.x - 10.5, d.y - 8); g.lineTo(d.x - 10.5, d.y - 29); g.quadraticCurveTo(d.x, d.y - 42, d.x + 10.5, d.y - 29); g.lineTo(d.x + 10.5, d.y - 8); g.fill();
  g.fillStyle = '#767c86'; g.beginPath(); g.moveTo(d.x - 9, d.y - 9); g.lineTo(d.x - 9, d.y - 28.5); g.quadraticCurveTo(d.x, d.y - 40, d.x + 9, d.y - 28.5); g.lineTo(d.x + 9, d.y - 9); g.fill();
  vong(g, '#9aa0aa', 0.8, d.x, d.y - 29, 3); hop(g, '#646a74', d.x - 7, d.y - 25, 14, 15);
  const c = k > 0.2 ? `rgba(160,230,255,${k})` : '#3a3e48';
  for (let j = 0; j < 4; j++) for (let i = 0; i < 3; i++) { o(g, c, d.x - 5 + i * 4, d.y - 23 + j * 3.4, 2.4, 0.8); o(g, c, d.x - 4.2 + i * 4, d.y - 23.6 + j * 3.4, 0.8, 2.2); }
  if (k > 0.3) IK.quang(g, d.x, d.y - 20, 26, '120,200,255', k * 0.4);
};
DC.vetCao.ve = (g, d) => { // thân cây có vết hổ cào
  const k = d.k || 0;
  tg(g, VIEN, [[d.x - 11, d.y], [d.x - 7, d.y - 6], [d.x - 8, d.y - 44], [d.x - 3, d.y - 49], [d.x + 1, d.y - 44], [d.x + 5, d.y - 50], [d.x + 8, d.y - 44], [d.x + 7, d.y - 6], [d.x + 11, d.y]]);
  tg(g, '#5a3a28', [[d.x - 9, d.y], [d.x - 6, d.y - 7], [d.x - 6.5, d.y - 43], [d.x - 3, d.y - 47], [d.x + 1, d.y - 42], [d.x + 5, d.y - 47], [d.x + 6.5, d.y - 43], [d.x + 6, d.y - 7], [d.x + 9, d.y]]);
  for (const [a, b, h] of [[-4, -40, 14], [3, -30, 18], [-2, -18, 12]]) net(g, '#3a2418', 0.9, [[d.x + a, d.y + b], [d.x + a + 1, d.y + b + h]]);
  net(g, '#7a5438', 1.2, [[d.x - 5, d.y - 42], [d.x - 5, d.y - 8]]);
  for (let i = -1; i <= 1; i++) { net(g, '#c89060', 2.2, [[d.x - 3 + i * 3.6, d.y - 34], [d.x + 1 + i * 3.6, d.y - 18]]); net(g, k > 0.2 ? `rgba(255,190,90,${k})` : '#2a1810', 1, [[d.x - 3 + i * 3.6, d.y - 34], [d.x + 1 + i * 3.6, d.y - 18]]); }
  if (k > 0.3) IK.quang(g, d.x, d.y - 26, 20, '255,160,70', k * 0.5);
};

// ---------- bìa game và biểu tượng tab ----------
const tam = (w, h, he = 2) => { const c = document.createElement('canvas'); c.width = w * he; c.height = h * he; const g = c.getContext('2d'); g.scale(he, he); return [c, g]; };
const butMuc = (g) => { // bút lông và giọt mực, khung 64×64
  net(g, VIEN, 9, [[50, 10], [28, 36]]); net(g, '#c8862c', 5.5, [[50, 10], [28, 36]]); net(g, '#f0c060', 1.5, [[48, 10], [28, 34]]);
  net(g, DO, 7, [[32, 31], [28, 36]]);
  g.fillStyle = VIEN; g.beginPath(); g.moveTo(32, 33); g.quadraticCurveTo(32, 52, 9, 58); g.quadraticCurveTo(16, 46, 23, 32); g.fill();
  g.fillStyle = '#8a84f0'; g.beginPath(); g.moveTo(29, 35); g.quadraticCurveTo(28, 48, 14, 54); g.quadraticCurveTo(19, 45, 24, 35); g.fill();
  tron(g, VIEN, 46, 47, 9); tg(g, VIEN, [[38, 43], [46, 27], [54, 43]]); tron(g, '#8a84f0', 46, 47, 6.5); tg(g, '#8a84f0', [[40, 44], [46, 32], [52, 44]]); tron(g, '#ffffff', 43.5, 45, 2);
};
IK.anhBia = () => {
  const w = 360, h = 150, [c, g] = tam(w, h), nn = IK.hatGiong(97);
  const troi = g.createLinearGradient(0, 0, 0, h); troi.addColorStop(0, '#0e0a26'); troi.addColorStop(0.6, '#3a2460'); troi.addColorStop(1, '#8a3c58');
  g.fillStyle = troi; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 50; i++) o(g, 'rgba(255,240,210,.7)', nn() * w, nn() * 80, 1, 1);
  tron(g, 'rgba(255,240,204,.18)', 180, 58, 50); tron(g, '#fff0cc', 180, 58, 36); tron(g, '#ecd8a8', 168, 50, 7); tron(g, '#ecd8a8', 192, 68, 5);
  for (const [c2, yy, b] of [['#2a1c4a', 108, 20], ['#1c1438', 122, 13], ['#120c28', 134, 7]]) { g.fillStyle = c2; g.beginPath(); g.moveTo(0, h); for (let x = 0; x <= w; x += 6) g.lineTo(x, yy - Math.sin(x / 41 + yy) * b - Math.sin(x / 17) * b * 0.3); g.lineTo(w, h); g.fill(); }
  // trang sách rách bay quanh
  for (let i = 0; i < 9; i++) { const x = 20 + nn() * 320, y = 14 + nn() * 90; if (x > 130 && x < 230) continue; g.save(); g.translate(x, y); g.rotate(nn() * 2 - 1); tg(g, '#e8dcb8', [[-6, -7], [6, -6], [4, 0], [6, 7], [-5, 6]]); for (let k = 0; k < 3; k++) o(g, '#6a5a8a', -4, -4 + k * 3, 7, 0.8); g.restore(); }
  // rồng mực uốn quanh trăng
  g.lineCap = 'round';
  for (let i = 0; i < 46; i++) { const a = -2.9 + i * 0.1, r = 46 + Math.sin(i * 0.5) * 6; tron(g, '#07040f', 180 + Math.cos(a) * r * 1.25, 62 + Math.sin(a) * r * 0.85, 1.5 + i * 0.13); }
  const hx = 180 + Math.cos(1.6) * 52, hy = 62 + Math.sin(1.6) * 40;
  bau(g, '#07040f', hx - 6, hy, 11, 8); for (const d of [-1, 1]) net(g, '#07040f', 2.5, [[hx - 6 + d * 4, hy - 5], [hx - 6 + d * 11, hy - 14]]); for (const d of [-9, -2]) tron(g, '#ff6a5a', hx + d, hy - 2, 1.8);
  // người cầm bút và hai hồn đồng hành
  const ve = (i, x, y, to, huong) => { try { const hon = IK.HON[i], B = IK.Hero.nguoi({ hon, vk: IK.vk(IK.HE[hon.he].coBan), st: 'dung', gio: 0.3, chay: 0, di: false, dat: true, dap: 0 }); g.imageSmoothingEnabled = false; IK.quang(g, x, y - 26 * to, 36 * to, IK.rgb(hon.mau), 0.45); IK.dan(g, B, x, y, huong, to); } catch { /* thiếu hình thì bỏ */ } };
  ve(1, 66, 136, 1.5, 1); ve(2, 296, 136, 1.5, -1); ve(0, 180, 146, 2.1, 1);
  g.textAlign = 'center'; g.font = 'bold 30px Georgia, serif'; g.lineWidth = 5; g.strokeStyle = VIEN; g.lineJoin = 'round'; g.strokeText('InkSoul', 180, 36); g.fillStyle = '#ffe2a0'; g.fillText('InkSoul', 180, 36);
  g.save(); g.translate(236, 14); g.scale(0.4, 0.4); butMuc(g); g.restore();
  hop(g, DO, 320, 8, 30, 30); IK.chuVien(g, '墨', 335, 30, 18, '#ffd877');
  c.className = 'canhAi bia';
  return c;
};
const [bieu, bg] = tam(64, 64, 1);
tron(bg, '#241a44', 32, 32, 31); butMuc(bg);
const the = document.querySelector('link[rel=icon]');
if (the) the.href = bieu.toDataURL();
})();
