// Chi tiết vẽ thêm cho từng quái và trùm: vảy, lông, nứt đá, vân gỗ, nếp áo, giáp, vòng, sẹo...
// Hoạ tiết chỉ tô lên đúng màu của bộ phận (B.tren), nên không đè lên tay, vũ khí hay mắt.
(() => {
'use strict';
const IK = window.IK;
const { em } = IK;
const p = IK.pha;
const toi = (c, k = 0.3) => p(c, '#000000', k);
const sang = (c, k = 0.3) => p(c, '#ffffff', k);
const bam = (i, j) => { const x = Math.sin(i * 127.1 + j * 311.7) * 43758.5453; return x - Math.floor(x); };

// ---------- hoạ tiết, neo theo (x, y) của bộ phận; o = [rộng trái-phải, cao lên, cao xuống] ----------
const luoi = (x, y, o, bx, by, fn) => {
  const [r, len, xuong] = o;
  for (let j = 0, yy = y - len; yy <= y + xuong; yy += by, j++) for (let i = 0, xx = x - r + (j % 2) * bx / 2; xx <= x + r; xx += bx, i++) fn(Math.round(xx), Math.round(yy), i, j);
};
const MAU = {
  vay: (B, x, y, o, c) => luoi(x, y, o, 6, 4, (a, b) => B.diem(a, b, toi(c)).diem(a + 1, b + 1, toi(c), 2, 1).diem(a + 3, b, toi(c)).diem(a + 1, b - 1, sang(c, 0.2), 2, 1)),
  long: (B, x, y, o, c) => luoi(x, y, o, 5, 5, (a, b, i, j) => { const k = bam(i, j); if (k < 0.75) { const d = k < 0.4 ? toi(c) : sang(c, 0.22); B.diem(a, b, d).diem(a - 1, b + 1, d).diem(a - 2, b + 2, d); } }),
  nut: (B, x, y, o, c) => luoi(x, y, o, 15, 13, (a, b, i, j) => { let px = a + (bam(i, j) * 8 | 0), py = b; if (bam(j, i) < 0.25) return; for (let n = 0; n < 6; n++) { B.diem(px, py, toi(c, 0.45)).diem(px + 1, py, sang(c, 0.25)); px += bam(i + n, j) < 0.5 ? -1 : 1; py++; } }),
  dom: (B, x, y, o, c, c2) => luoi(x, y, o, 9, 8, (a, b, i, j) => { const k = bam(i, j); if (k < 0.7) B.elip(a + k * 3, b, 1 + k * 2, 1 + k * 1.6, c2 || toi(c)); }),
  soc: (B, x, y, o, c, c2) => luoi(x, y, o, 7, 99, (a) => B.xuong(a, y - o[1], a - 4, y + o[2], 1.4, 0.8, c2 || toi(c, 0.4))),
  nep: (B, x, y, o, c) => luoi(x, y, o, 7, 99, (a, b, i) => { for (let yy = y - o[1]; yy <= y + o[2]; yy++) { const xx = a + Math.round(Math.sin(yy / 5 + i * 2)); B.diem(xx, yy, toi(c, 0.28)); B.diem(xx + 1, yy, sang(c, 0.14)); } }),
  tho: (B, x, y, o, c) => luoi(x, y, o, 99, 5, (a, b, i, j) => { for (let xx = x - o[0]; xx <= x + o[0]; xx++) if (bam(xx >> 3, j) < 0.7) B.diem(xx, b + Math.round(Math.sin(xx / 6 + j) * 1.2), toi(c, 0.3)); }),
  giap: (B, x, y, o, c) => luoi(x, y, o, 5, 5, (a, b) => B.diem(a, b + 3, toi(c, 0.4), 4, 1).diem(a + 4, b, toi(c, 0.3), 1, 3).diem(a + 1, b, sang(c, 0.4), 1, 1)),
  hoa: (B, x, y, o, c, c2) => luoi(x, y, o, 10, 9, (a, b) => B.diem(a, b - 1, c2).diem(a - 1, b, c2, 3, 1).diem(a, b + 1, c2).diem(a, b, sang(c2, 0.5))),
};
// vẽ hoạ tiết lên đúng màu c
const van = (B, kieu, c, x, y, o, c2) => B.tren(c, () => MAU[kieu](B, x, y, o, c, c2));
const nhieu = (B, kieu, ds, x, y, o, c2) => { for (const c of ds) van(B, kieu, c, x, y, o, c2); };
const xich = (B, x0, y0, x1, y1, n = 6, c = '#c8c0d8') => { for (let i = 0; i <= n; i++) { const k = i / n; B.elip(x0 + (x1 - x0) * k, y0 + (y1 - y0) * k + Math.sin(k * Math.PI) * 2, 1.4, 1.4, i % 2 ? c : toi(c)); } };
const soLa = (B, x, y, mau = '#e9e2cf') => { B.diem(x, y, mau, 4, 8).diem(x + 1, y + 1, '#c0342c', 2, 2).diem(x + 1, y + 4, '#3a2c20', 2, 1).diem(x + 1, y + 6, '#3a2c20', 2, 1); }; // lá bùa

// ---------- các mốc của hai khung dáng dùng chung (giống mobs2.js) ----------
const nguoi = (s, cao = 1, gu = 0) => {
  const c = s.di ? Math.sin(s.buoc * 9) : 0, hong = -20 * cao - Math.abs(c) * 1.5, vx = gu * 8 + (s.st === 'gong' ? -3 : s.st === 'danh' ? 4 : 0), vy = hong - 18 * cao + gu * 4;
  return { hong, vx, vy, dx: vx + 3 + gu * 3, dy: vy - 9 * cao + gu * 3, gx: vx / 2, gy: (vy + hong) / 2 };
};
const thu = (s, cao = 12, l = 14) => { const y = -cao - (s.st === 'gong' ? -3 * s.k : 0); return { y, hx: l + 3 + (s.st === 'danh' ? 3 : 0), hy: y - 5 + (s.st === 'gong' ? 6 * s.k : 0) }; };
const than = (B, n, kieu, c, o = [11, 16, 12], c2) => van(B, kieu, c, n.gx, n.gy, o, c2);
const chanQuan = (B, n, c) => { van(B, 'nep', c, 0, n.hong / 2, [16, -n.hong / 2 + 2, -n.hong / 2]); };

// ---------- từng con quái ----------
const Q = {
  1(B, m, s) { nhieu(B, 'vay', ['#3c2a74', '#573aa0'], 0, -16, [22, 14, 14]); },
  2(B) { van(B, 'tho', '#e8e0cc', 0, -15, [12, 9, 9]); nhieu(B, 'soc', ['#b4adc2'], -6, -28, [18, 14, 12], '#8a82a0'); B.diem(-6, -14, '#c0342c', 1, 5).diem(-7, -12, '#c0342c', 3, 1); },
  3(B, m, s) { nhieu(B, 'tho', ['#7a5434', '#a87a4c'], 0, -45, [28, 38, 46]); B.tren('#7a5434', () => { B.elip(-6, -36, 2.4, 3, '#3a2414').elip(9, -52, 2, 2.4, '#3a2414'); }); for (const x of [-12, 12]) B.diem(x - 1, -34, '#c8b890', 3, 3).diem(x, -33, '#3a2414'); },
  4(B, m, s) { const t = thu(s, 14, 15); nhieu(B, 'nut', ['#6a7078', '#747a82', '#848a92'], 0, t.y, [32, 26, 16]); },
  5(B, m, s) { van(B, 'nep', '#8a6a3c', 0, -32, [15, 14, 14]); van(B, 'soc', '#c89a48', 0, -66, [18, 9, 9]); van(B, 'long', '#d8b878', 0, -55, [10, 8, 8]); xich(B, -9, -46, 9, -46, 6, '#5a3a20'); soLa(B, -2, -45); },
  6(B, m, s) { const y = -20 + Math.sin(s.t * 4) * 2; for (let i = 0; i < 6; i++) { const a = s.t * 2.4 + i * 1.047; B.diem(Math.cos(a) * 17 - 4, y + Math.sin(a) * 13, i % 2 ? '#c8fff0' : '#3ac8a0', 2, 2); } },
  7(B, m, s) { const t = thu(s, 13, 17); nhieu(B, 'long', ['#6a6478', '#76708a', '#b8b0c0', '#8a84a0'], 0, t.y, [36, 18, 14]); B.diem(t.hx - 3, t.hy - 7, '#c8c0d0', 1, 5).diem(t.hx - 1, t.hy - 6, '#c8c0d0', 1, 4); },
  8(B, m, s) { const n = nguoi(s, 1, 0.4); than(B, n, 'nep', '#5a7a70'); chanQuan(B, n, '#38504c'); B.diem(n.gx - 3, n.gy, '#38504c', 5, 5).diem(n.gx - 2, n.gy + 1, '#c8e8d8', 1, 1); xich(B, n.vx - 5, n.vy + 3, n.vx + 6, n.vy + 3, 5, '#e8e0c8'); },
  9(B, m, s) { nhieu(B, 'vay', ['#4a8a3c', '#7ab050'], 0, m.treo ? -45 : -12, m.treo ? [16, 45, 50] : [48, 20, 14]); },
  10(B, m, s) { nhieu(B, 'soc', ['#5a404c', '#2c2028'], -14, -26, [26, 20, 30], '#342430'); van(B, 'long', '#4a3440', 0, -18, [16, 10, 12]); B.xuong(9, -21, 14, -23, 2, 2, '#f4f0e8'); },
  11(B, m, s) { const n = nguoi(s, 0.85, 0.8); than(B, n, 'nut', '#7a7068'); than(B, n, 'long', '#8a8078', [18, 24, 6]); B.diem(n.gx - 6, n.gy - 2, '#6a9a58', 4, 3); },
  12(B, m, s) { van(B, 'long', '#e8b020', -8, -10, [10, 8, 8]); van(B, 'long', '#f0c030', 9, -13, [7, 6, 6]); for (const x of [-3, 2, 6]) B.diem(x, -7, '#2a1c10', 1, 3); },
  13(B, m, s) { const t = thu(s, 11, 12); nhieu(B, 'long', ['#d8682c', '#e8782c', '#f4e0c0'], 0, t.y, [32, 20, 12]); B.diem(t.hx - 6, t.hy - 11, '#3a1808', 2, 4); },
  14(B, m, s) { const y = -6 + Math.sin(s.t * 2.5) * 2; van(B, 'nep', '#e8ecf8', 0, -20 + y, [18, 22, 22]); van(B, 'hoa', '#e8ecf8', 0, -10 + y, [14, 8, 8], '#e8a0b0'); B.diem(-2, -58 + y, '#c0342c', 6, 2).diem(5, -59 + y, '#f0d890', 2, 2); },
  15(B, m, s) { const nhac = s.st === 'gong' ? s.k * 5 : 0; van(B, 'long', '#3a2048', -10, -16 - nhac, [16, 14, 14]); van(B, 'soc', '#5a3870', -12, -19 - nhac, [9, 7, 7], '#c070a0'); van(B, 'dom', '#4a2c58', 8, -12, [10, 8, 8]); },
  16(B, m, s) { for (const x of [-12, -7]) B.diem(x, -13, '#7a9a20', 1, 9); van(B, 'soc', '#a0c8b8', -2, -20, [9, 5, 5], '#508878'); },
  17(B, m, s) { nhieu(B, 'dom', ['#4a2038', '#6a2c4c'], 0, -10, [38, 12, 10], '#c86090'); },
  18(B, m, s) { van(B, 'dom', '#6a2878', -2, -18, [20, 12, 10], '#48185a'); van(B, 'dom', '#7a3088', 10, -20, [10, 8, 8], '#c060d0'); van(B, 'tho', '#d8a0c0', 0, -9, [16, 6, 10]); },
  19(B, m, s) { const n = nguoi(s, 1, 0.6); than(B, n, 'dom', '#4a7680', [12, 18, 14], '#3a8a50'); chanQuan(B, n, '#3a5c68'); xich(B, n.vx - 6, n.vy + 4, n.vx + 3, n.hong, 7, '#5aaa60'); },
  20(B, m, s) { nhieu(B, 'nut', ['#7a6a64', '#9a8a80'], -6, -24, [24, 18, 14]); const g = s.st === 'gong' ? s.k : 0, d = s.st === 'danh'; nhieu(B, 'dom', ['#c86848'], d ? 36 : 22 - g * 8, d ? -12 : -20 - g * 14, [11, 12, 10], '#f0a880'); },
  21(B, m, s) { const y = -12 + (s.st === 'danh' ? (s.k - 0.5) * 6 : 0); nhieu(B, 'vay', ['#5a9cc8', '#6aacd8'], 0, y, [20, 9, 9]); B.diem(7, y - 4, '#1c3a58', 1, 9); },
  22(B, m, s) { van(B, 'soc', '#d84a48', 0, -30, [15, 12, 8], '#a82838'); for (let i = -12; i <= 12; i += 6) B.elip(i, -18, 2, 1.6, '#ffb060'); },
  23(B, m, s) { const n = nguoi(s); than(B, n, 'giap', '#2a6ab0'); chanQuan(B, n, '#1c4a80'); B.elip(n.gx, n.gy, 2.6, 3, '#e8f8ff').elip(n.gx, n.gy, 1.2, 1.4, '#2a6ab0'); },
  24(B) { nhieu(B, 'vay', ['#2aa890', '#38c0a0', '#1c8a78'], 0, -30, [20, 40, 30]); },
  25(B, m, s) { if (s.st === 'danh') { van(B, 'giap', '#6a7a3c', 0, -20, [15, 14, 14]); return; } nhieu(B, 'giap', ['#4a5a2c', '#6a7a3c'], -3, -20, [24, 18, 12]); van(B, 'dom', '#b8b878', 27, -15, [8, 7, 7]); },
  26(B, m, s) { const y = -14 + (s.st === 'gong' ? s.k * 4 : 0); van(B, 'dom', '#38906c', -2, y - 2, [17, 10, 9], '#1c5a40'); van(B, 'dom', '#2a7a5c', -16, y + 6, [12, 7, 8], '#ffe95a'); },
  27(B, m, s) { const n = nguoi(s); than(B, n, 'giap', '#4a3048'); chanQuan(B, n, '#2c2030'); B.elip(n.gx + 1, n.gy - 2, 3, 3.4, '#c89a40').elip(n.gx + 1, n.gy - 2, 1.4, 1.6, '#5a1a20'); },
  28(B, m, s) { nhieu(B, 'long', ['#6a3c28', '#8a5434'], 4, -26, [44, 40, 20]); van(B, 'giap', '#4a3048', 0, -50, [10, 12, 10]); van(B, 'hoa', '#8a2430', -3, -32, [13, 8, 8], '#e8c547'); xich(B, 20, -38, 36, -34, 6, '#e8c547'); },
  29(B, m, s) { const n = nguoi(s); than(B, n, 'nep', '#3c4a2c'); chanQuan(B, n, '#2c2030'); B.xuong(n.vx - 6, n.vy + 1, n.vx + 6, n.hong - 2, 1.2, 1.2, '#8a5c34').diem(n.gx, n.gy, '#e8c547', 2, 2); },
  30(B, m, s) { const n = nguoi(s, 0.85); than(B, n, 'nut', '#2a5a50'); chanQuan(B, n, '#1c3c38'); for (let i = 0; i < 3; i++) B.diem(n.gx - 4, n.gy - 4 + i * 4, '#b0f0d0', 8, 1); soLa(B, n.gx - 2, n.hong - 2, '#c8e8d0'); },
  31(B, m, s) { nhieu(B, 'nut', ['#6a6470', '#7a7480'], 0, -18, [18, 14, 18]); van(B, 'tho', '#6a4028', 0, -34, [24, 16, 16]); B.diem(-10, -14, '#6a9a58', 6, 3); },
  32(B, m, s) { const n = nguoi(s, 1.05); than(B, n, 'giap', '#5a3a28', [13, 17, 12]); chanQuan(B, n, '#2c2030'); const x = 14 + (s.st === 'danh' ? 8 : s.st === 'gong' ? -4 * s.k : 0); van(B, 'tho', '#8a5c34', x + 2, -30, [10, 24, 26]); for (const [a, b] of [[-2, -48], [6, -46], [-2, -12], [7, -18]]) B.diem(x + a, b, '#e8e0d0', 2, 2); },
  33(B) { van(B, 'long', '#f4f4f8', -2, -18, [16, 11, 10]); van(B, 'long', '#d8d8e4', -2, -17, [10, 7, 7]); van(B, 'soc', '#ffffff', -20, -30, [12, 12, 14], '#c0c0d4'); },
  34(B, m, s) { nhieu(B, 'nut', ['#5a5668', '#76728a', '#4a4658'], 0, -40, [44, 36, 40]); const dap = s.st === 'danh', gio = s.st === 'gong' ? em(s.k * 1.4) : 0; van(B, 'nut', '#86829a', dap ? 34 : 24 - gio * 8, dap ? -8 : -30 - gio * 52, [12, 10, 10]); for (const [x, y] of [[-14, -66], [8, -54], [-8, -30]]) B.diem(x, y, '#5a9a68', 6, 3).diem(x + 2, y + 3, '#5a9a68', 2, 4); for (let i = 0; i < 3; i++) B.diem(-6 + i * 6, -42 + (i % 2) * 3, '#90e8d0', 2, 2); },
  35(B, m, s) { van(B, 'long', '#aa6cae', 0, -8, [9, 12, 16]); van(B, 'soc', '#94529e', 0, -12, [28, 14, 14], '#6a3274'); },
  36(B) { nhieu(B, 'giap', ['#6a5048', '#86685c'], -6, -14, [40, 44, 12]); van(B, 'nut', '#9a7868', 28, -14, [9, 44, 12]); },
  37(B, m, s) { nhieu(B, 'nut', ['#5a5064', '#76687e'], 0, -28, [19, 19, 19]); B.tren('#f0e8f0', () => { for (let i = 0; i < 5; i++) { const a = 2 + i * 0.9; B.xuong(3 + Math.cos(a) * 12, -28 + Math.sin(a) * 11, 3 + Math.cos(a) * 6, -28 + Math.sin(a) * 5, 0.7, 0.3, '#d8506a'); } }); },
  38(B, m, s) { const n = nguoi(s, 1, 0.9); than(B, n, 'nep', '#5a5438'); for (let i = 0; i < 3; i++) B.tren('#b8c888', () => B.diem(-2, n.hong - 8 + i * 3, '#7a8a50', 9, 1)); chanQuan(B, n, '#38342a'); xich(B, n.dx - 6, n.dy + 8, n.dx + 4, n.dy + 9, 5, '#8a7a5c'); },
  39(B, m, s) { if (s.st === 'dong') return; B.diem(-1, -52, '#8a7a5c', 1, 4).diem(0, -49, '#8a7a5c', 3, 1); B.diem(-6, -20, '#5a3a28', 12, 3).diem(-5, -17, '#5a3a28', 3, 8).diem(2, -17, '#7a5038', 3, 6); xich(B, -5, -34, 6, -26, 5, '#a8a0b8'); },
  40(B, m, s) { const y = -24 + Math.sin(s.t * 3) * 2; van(B, 'tho', '#c8e8d0', 0, y, [14, 14, 14]); soLa(B, -2, y - 16, '#e8f0c8'); },
  41(B, m, s) { const n = nguoi(s, 1.1); than(B, n, 'soc', '#7a2c2c', [12, 18, 14], '#2a0c0c'); van(B, 'hoa', '#3a1c1c', 0, n.hong / 2, [14, 12, 10], '#c87838'); xich(B, n.vx - 7, n.vy + 4, n.vx + 7, n.vy + 4, 7, '#e8e0c8'); B.diem(n.hong * 0 - 2, -8, '#e8c547', 6, 2); },
  42(B) { van(B, 'long', '#181020', 0, -20, [14, 8, 8]); B.tren('#d8d0e8', () => { B.xuong(-5, -10, -1, -4, 0.6, 0.6, '#8a5a90').xuong(2, -18, 5, -14, 0.6, 0.6, '#8a5a90'); }); },
  43(B, m, s) { const n = nguoi(s, 1.08); than(B, n, 'giap', '#2c2438', [13, 19, 13]); chanQuan(B, n, '#1c1826'); xich(B, n.vx - 8, n.vy + 2, n.vx + 8, n.hong - 2, 8); B.diem(n.vx - 7, n.hong, '#e8c547', 3, 5).diem(n.vx - 3, n.hong + 1, '#e8c547', 2, 4); },
  44(B, m, s) { const huc = s.st === 'danh' || s.st === 'gong', n = nguoi(s, 1.15, huc ? 1 : 0.2); than(B, n, 'long', '#4a2418', [15, 22, 14]); van(B, 'long', '#6a3020', n.dx, n.dy, [12, 10, 10]); xich(B, n.vx - 9, n.vy + 3, n.vx + 9, n.vy + 5, 7, '#e8e0c8'); van(B, 'nep', '#3a2418', 0, n.hong / 2, [18, 14, 14]); },
  45(B, m, s) { const n = nguoi(s, 1.15); than(B, n, 'giap', '#282048', [14, 21, 14]); chanQuan(B, n, '#3a2418'); van(B, 'long', '#4a3468', n.dx, n.dy, [10, 10, 10]); B.elip(n.gx, n.gy - 3, 3.4, 4, '#e8c547').elip(n.gx, n.gy - 3, 1.4, 2, '#3a1a50'); },
  46(B, m, s) { const n = nguoi(s, 1.1); than(B, n, 'hoa', '#6a1c24', [13, 19, 14], '#e8c547'); chanQuan(B, n, '#2a1018'); B.diem(n.vx - 7, n.hong - 2, '#e8c547', 14, 2); xich(B, n.dx - 6, n.dy + 6, n.dx - 4, n.dy + 20, 5, '#c0342c'); },
  47(B, m, s) { const n = nguoi(s); than(B, n, 'soc', '#181040', [11, 17, 13], '#5a52d0'); chanQuan(B, n, '#100a2c'); for (let i = 0; i < 3; i++) B.diem(n.gx - 4 + i * 4, n.gy - 2 + (i % 2) * 4, '#bcb8ff', 2, 2); },
  48(B, m, s) { van(B, 'tho', '#f4eeda', 0, -12, [13, 12, 12]); B.tren('#f4eeda', () => B.diem(2, -18, '#c0342c', 5, 5).diem(3, -17, '#f4eeda', 3, 3).diem(4, -16, '#c0342c')); },
  49(B, m, s) { for (let i = 0; i < 5; i++) { const a = s.t * 1.8 + i * 1.256; B.diem(Math.cos(a) * 21, -22 + Math.sin(a) * 19, i % 2 ? '#bcb8ff' : '#5a52d0', 2, 2); } },
  50(B, m, s) { const co = m.co || 1, nen = s.st === 'gong' ? 1 - s.k * 0.3 : s.st === 'danh' ? 1.15 : 1, h = 48 * nen * co, w = 32 * co; van(B, 'dom', '#1c1048', 0, -h * 0.4, [w + 4, h * 0.5, h * 0.4], '#3a2888'); if (s.st === 'danh') for (let i = -2; i <= 2; i++) B.da([[w * 0.3 + i * 4 - 2, -h * 0.34 - 8 * co], [w * 0.3 + i * 4 + 2, -h * 0.34 - 8 * co], [w * 0.3 + i * 4, -h * 0.34 - 2]], '#d8d0f8'); },
};

// ---------- trùm ----------
const khong = (s) => { const k = s.st === 'gong' ? em(s.k * 1.4) : 0, vx = 3 + (s.st === 'danh' ? 8 : -k * 6); return { hong: -34, vx, vy: -68, gx: vx / 2, gy: -50 }; };
const chanKL = (B, s, c, kieu = 'nep') => van(B, kieu, c, 0, -18, [26, 18, 18]);
const vongTay = (B, vx, vy, c = '#e8b840') => { for (const d of [-8, 8]) B.elip(vx + d, vy + 8, 3, 2, c).diem(vx + d - 1, vy + 7, '#fff0b0'); };
const T = {
  mocTinh(B, m, s) { nhieu(B, 'tho', ['#5a3c24', '#8a6238'], 0, -80, [34, 64, 60]); van(B, 'tho', '#3a2414', 0, -60, [110, 90, 62]); for (const c of ['#2a6a3c', '#4a9a50', '#2c5a44', '#4a8a58']) van(B, 'dom', c, -4, -145, [92, 52, 46], sang(c, 0.25)); soLa(B, -16, -92); soLa(B, 16, -100); for (const [x, y] of [[-20, -44], [18, -30]]) B.elip(x, y, 5, 3, '#c85a3a').elip(x, y - 1, 3, 1.4, '#f0a070').diem(x - 1, y + 3, '#e8dcc0', 2, 4); },
  chanTinh(B, m, s) { const n = khong(s), rn = m.gd === 2; van(B, 'vay', rn ? '#4a7a38' : '#b06848', n.gx, -54, [48, 60, 20]); van(B, 'nep', rn ? '#2c4a24' : '#5a2c24', n.gx, n.gy, [22, 24, 18]); chanKL(B, s, rn ? '#1c3418' : '#2c1c1c'); },
  hoTinh(B, m, s) { const y = -34 + (s.st === 'gong' ? s.k * 9 : 0); nhieu(B, 'long', ['#e07820', '#f4e0c0'], 4, y, [90, 46, 36]); B.diem(20, y - 14, '#f4ecd8', 2, 9).diem(24, y - 12, '#f4ecd8', 2, 7); },
  daiBang(B, m, s) { for (const c of ['#7a5030', '#5a3c24']) van(B, 'vay', c, 0, -20, [70, 46, 40]); van(B, 'vay', '#d8b880', 5, -9, [17, 10, 11]); van(B, 'long', '#f4ecd8', 22, -36, [22, 14, 18]); },
  hoTinhChin(B, m, s) { const y = -30 + (s.st === 'gong' ? s.k * 6 : 0); for (const c of ['#f4f0f8', '#f4d8c8', '#c8c0d8']) van(B, 'long', c, -10, y - 10, [110, 70, 40]); xich(B, 20, y - 6, 36, y + 4, 8, '#e8c547'); B.elip(29, y + 3, 4, 4, '#c0204a').diem(28, y + 1, '#ff90b0', 2, 2); },
  maDa(B, m, s) { const n = khong(s); van(B, 'vay', '#70b8a8', n.gx, -55, [46, 56, 20]); van(B, 'nep', '#1c4a4c', n.gx, n.gy, [22, 24, 18]); chanKL(B, s, '#102c34'); for (let i = -2; i <= 2; i++) B.xuong(n.vx + i * 7, n.vy + 2, n.vx + i * 9 + Math.sin(s.t * 3 + i) * 3, n.vy + 30 + (i & 1) * 8, 1.6, 0.5, '#3a8a50'); for (const [x, y] of [[-8, -52], [10, -42], [2, -62]]) B.elip(x, y, 2.6, 2.6, '#d8e8d0').diem(x, y, '#38584c'); },
  nguTinh(B, m, s) { const y = -38; nhieu(B, 'vay', ['#3a7ab8', '#4a90c8'], 0, y, [58, 34, 30]); van(B, 'tho', '#c8e0e8', 0, y + 14, [38, 16, 18]); van(B, 'soc', '#2a6aa8', 0, y - 40, [50, 28, 20], '#a8d8f8'); van(B, 'soc', '#1c4a80', -64, y, [22, 38, 34], '#60b0e8'); },
  thuyTinh(B, m, s) { const n = khong(s); than(B, n, 'giap', '#1c5a9a', [22, 24, 18]); chanKL(B, s, '#123a6a'); van(B, 'tho', '#2a7ac0', n.vx - 24, -30, [32, 42, 32]); vongTay(B, n.vx, n.vy); B.elip(n.gx, n.gy - 4, 6, 7, '#e8c547').elip(n.gx, n.gy - 4, 3.4, 4.4, '#4ac0ff').diem(n.gx - 2, n.gy - 7, '#ffffff', 2, 2); },
  tuongAn(B, m, s) { const n = khong(s); than(B, n, 'giap', '#8a2430', [22, 24, 18]); chanKL(B, s, '#2c1820', 'giap'); van(B, 'hoa', '#5a1018', n.vx - 24, -30, [30, 40, 30], '#e8c547'); for (const d of [-1, 1]) B.elip(n.vx + d * 16, n.vy + 3, 9, 7, '#8a8698').elip(n.vx + d * 16, n.vy + 1, 5, 3, '#c8c4d8').elip(n.vx + d * 16, n.vy + 4, 2.4, 2.4, '#e8c547'); },
  bachKe(B) { for (const c of ['#f4f4f8', '#d0d0e0']) van(B, 'long', c, -4, -46, [34, 26, 24]); van(B, 'vay', '#ffffff', 8, -40, [22, 16, 16]); van(B, 'soc', '#e0e0f0', -44, -78, [36, 34, 34], '#b0b0cc'); van(B, 'giap', '#e8a030', 0, -16, [22, 16, 14]); },
  cuThach(B, m, s) { nhieu(B, 'nut', ['#5a5668', '#76728a', '#4a4658', '#6a6678'], 0, -70, [80, 80, 70]); for (const [x, y] of [[-24, -100], [14, -80], [-6, -62]]) B.diem(x, y, '#5a9a68', 11, 4).diem(x + 2, y + 4, '#5a9a68', 3, 9).diem(x + 8, y + 4, '#7aba78', 2, 5); const lo = m.gd === 2 ? '#ff8a40' : '#60e8c0'; for (const [x, y] of [[0, -90], [8, -74], [-2, -58]]) B.diem(x, y, lo, 3, 6).diem(x + 2, y + 6, lo, 2, 5); },
  quyNhapTrang(B, m, s) { const n = khong(s); if (s.st === 'nghi' && s.k > 2) return; van(B, 'nep', '#c8c0a8', n.gx, n.gy, [24, 26, 18]); van(B, 'nut', '#8aa878', n.gx, -60, [46, 60, 30]); chanKL(B, s, '#4a4438'); xich(B, n.vx - 14, n.vy + 4, n.vx + 12, n.hong - 2, 10, '#8a7a5c'); soLa(B, n.gx - 8, n.gy - 8); },
  thanTrung(B, m, s) { for (const c of ['#2a0c24', '#3c1230']) van(B, 'soc', c, 0, -20, [70, 56, 30], '#5a1c40'); van(B, 'nep', '#28102c', 0, -6, [20, 24, 36]); xich(B, -12, -18, 14, -16, 10, '#e8e0c8'); for (let i = 0; i < 3; i++) B.elip(-8 + i * 8, -10 + (i % 2) * 3, 3, 3.2, '#e8dcd0').diem(-9 + i * 8, -11 + (i % 2) * 3, '#160818').diem(-7 + i * 8, -11 + (i % 2) * 3, '#160818'); },
  khongDau(B, m, s) { const n = khong(s); van(B, 'nut', '#b85040', n.gx, -55, [46, 56, 20]); van(B, 'giap', '#4a1c1c', n.gx, n.gy, [22, 24, 18]); chanKL(B, s, '#241010', 'giap'); vongTay(B, n.vx, n.vy); },
  hacMuc(B, m, s) { const n = khong(s); van(B, 'soc', '#140a30', n.gx, n.gy, [30, 34, 30], '#4a34a8'); for (const c of ['#1c1048', '#2c1c6c']) van(B, 'dom', c, n.vx - 6, n.vy + 10, [66, 66, 30], '#5a48c0'); chanKL(B, s, '#0c0620', 'tho'); },
};

for (const [so, f] of Object.entries(Q)) { const d = IK.QUAI[so]; if (!d) continue; const goc = d.ve; d.ve = (B, m, s) => { goc(B, m, s); f(B, m, s); }; }
for (const [id, f] of Object.entries(T)) { const d = IK.TRUM[id]; if (!d) continue; const goc = d.ve; d.ve = (B, m, s) => { goc(B, m, s); f(B, m, s); }; }
IK.CT = { van, nhieu, xich, soLa, toi, sang };
IK.CHI_TIET = { quai: Object.keys(Q).length, trum: Object.keys(T).length };
})();
