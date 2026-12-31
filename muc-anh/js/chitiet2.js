// Chi tiết vẽ thêm cho quái 51-95 và trùm ải 16-30 (cùng cách làm với chitiet.js).
// Phải nạp sau aimoi3.js vì quái và trùm được khai ở đó.
(() => {
'use strict';
const IK = window.IK;
const { van, nhieu, xich, soLa, toi, sang } = IK.CT;
const G_ = (s) => (s.st === 'gong' ? s.k : 0);
const mau2 = (a, b) => (s) => (s.st === 'danh' ? a : b);
const dai = (B, ds, c) => { for (const [x, y, w, h] of ds) B.diem(x, y, c, w, h); };

const Q = {
  // ải 16: rừng tre
  51(B, m, s) { const y = -G_(s) * 3; for (let i = 0; i < 5; i++) van(B, 'soc', i % 2 ? '#a8c848' : '#c8e070', 0, y - 6 - i * 10, [18 - i * 3, 12, 4], '#78982c'); dai(B, [[-9, y - 6, 3, 2], [8, y - 16, 3, 2], [-4, y - 36, 2, 2]], '#8a6a30'); },
  52(B, m, s) { nhieu(B, 'tho', ['#c8d860', '#a8c048'], 0, -40, [16, 30, 20]); van(B, 'dom', '#8aa838', 0, -12, [16, 12, 10], '#c8d858'); xich(B, -9, -38, 9, -39, 5, '#8a6a38'); },
  53(B) { van(B, 'long', '#d0a068', -2, -15, [12, 10, 8]); van(B, 'soc', '#a87848', -12, -18, [14, 16, 10], '#5a3818'); van(B, 'dom', '#f8e8c8', 4, -10, [8, 5, 5], '#a87848'); },
  // ải 17: vườn thị
  54(B, m, s) { const y = -19 * (1 - G_(s) * 0.3); van(B, 'dom', '#ffc83a', 4, y - 2, [18, 14, 14], '#e89818'); van(B, 'nep', '#f0a820', 0, y, [20, 18, 16]); },
  55(B, m, s) { van(B, 'long', '#5a4490', -2, -18, [14, 12, 12]); van(B, 'vay', '#7a5cc0', -6, -30, [18, 20, 20]); van(B, 'long', '#3c2a64', -18, -22, [16, 24, 16]); B.diem(9, -5, '#e8c547', 3, 3).diem(10, -2, '#c0342c', 1, 4); },
  56(B, m, s) { const g = G_(s), n = s.st === 'danh' ? 8 : -g * 6; van(B, 'nut', '#a85a30', n / 2 + 4, -28, [28, 20, 20]); van(B, 'hoa', '#c87840', n / 2 - 10, -28, [14, 8, 10], '#7a3418'); xich(B, n - 20, -55, n + 20, -55, 9, '#c8b890'); soLa(B, n - 14, -36, '#e8d8a0'); },
  // ải 18: cung trăng
  57(B) { van(B, 'long', '#e8e8f8', -2, -32, [16, 16, 16]); van(B, 'nep', '#ffffff', 3, -26, [8, 9, 9]); B.xuong(-10, -40, 10, -20, 1.2, 1.2, '#c0342c'); B.elip(10, -20, 3, 3.4, '#e8c547'); },
  58(B, m, s) { const b = !m.dat ? 1.1 : 1 - G_(s) * 0.28; van(B, 'dom', '#80c050', -4, -15 * b, [16, 11, 11], '#4a8030'); van(B, 'soc', '#e8f0a8', 3, -6, [12, 8, 6], '#b8c870'); },
  59(B, m, s) { const y = -18 + Math.sin(s.t * 3) * 2; van(B, 'nut', '#d8f4ff', 0, y + 2, [11, 9, 9]); for (let i = 0; i < 4; i++) { const a = -s.t * 1.6 + i * 1.571; B.diem(Math.cos(a) * 22, y + Math.sin(a) * 20, '#e8fbff', 2, 2).diem(Math.cos(a) * 22 - 1, y + Math.sin(a) * 20 + 1, '#78c0f0'); } },
  // ải 19: thiên đình
  60(B) { van(B, 'giap', '#e8b838', 1, -38, [15, 14, 14]); van(B, 'nep', '#3a4a90', 0, -14, [16, 14, 12]); for (const x of [-11, 12]) B.elip(x, -48, 6, 4.5, '#c89a30').elip(x, -49, 3, 2, '#fff0a0'); B.elip(1, -30, 3, 3, '#60c8ff'); },
  61(B, m, s) { const r = s.st === 'danh' ? Math.sin(s.t * 60) * 2 : 0; van(B, 'tho', '#a82c24', r, -34, [28, 24, 24]); van(B, 'nep', '#f0e0b0', r, -34, [21, 17, 18]); for (const [x, y] of [[-15, -30], [15, -31]]) B.diem(r + x, y, '#c0342c', 3, 2).diem(r + x + 1, y + 2, '#c0342c', 2, 3); },
  62(B, m, s) { const y = -20 + Math.sin(s.t * 3) * 2; nhieu(B, 'nep', ['#a8b4e0', '#6870a8'], 0, y + 5, [34, 12, 10]); for (const x of [-24, -12]) B.xuong(x, y + 12, x - 3, y + 17 + Math.sin(s.t * 9 + x) * 2, 1.4, 0.6, '#a8d0ff'); },
  // ải 20: thủy phủ
  63(B) { nhieu(B, 'vay', ['#e86848', '#ff8a6a'], -14, -22, [24, 14, 14]); van(B, 'giap', '#ff8a6a', 5, -46, [13, 14, 8]); B.xuong(-6, -36, 16, -38, 2, 2, '#2a8a88').elip(5, -37, 3, 3, '#e8c547'); },
  64(B, m, s) { van(B, 'nut', '#d84830', 0, -22, [32, 16, 14]); van(B, 'dom', '#f06848', -4, -32, [24, 10, 10], '#b83820'); van(B, 'giap', '#f05838', s.st === 'danh' ? 48 : 34 - G_(s) * 12, s.st === 'danh' ? -20 : -34 - G_(s) * 18, [18, 14, 14]); dai(B, [[-22, -30, 3, 3], [20, -34, 4, 4], [8, -16, 2, 2]], '#e8d8c0'); },
  65(B, m, s) { const y = -28 + Math.sin(s.t * 4) * 2; van(B, 'soc', '#b890f8', 0, y - 6, [22, 16, 14], '#d8c0ff'); van(B, 'dom', '#d8c0ff', -2, y - 2, [13, 8, 8], '#f8f0ff'); for (let i = -2; i <= 2; i++) B.diem(i * 8 - 1, y + 7, i % 2 ? '#80e8e0' : '#fff8a0', 2, 2); },
  // ải 21: núi tản
  66(B, m, s) { for (let i = 0; i < 6; i++) { const x = 14 - i * 7, y = -9 + Math.sin(s.t * 9 + i) * (s.di ? 2.4 : 1) - (i === 0 ? G_(s) * 6 : 0); B.diem(x - 1, y - 5, '#5a1c08', 1, 5).diem(x + 1, y + 1, '#ffd080', 2, 2); } },
  67(B, m, s) { van(B, 'long', '#9a8450', 0, -18, [15, 16, 14]); van(B, 'vay', '#e0cc90', 0, -12, [9, 6, 6]); nhieu(B, 'soc', ['#6a5a38', '#8a7648'], 0, -20, [34, 16, 16], '#4a3c20'); B.da([[0, -34], [-3, -27], [0, -28], [-1, -22], [4, -30], [1, -29]], '#ffe840'); },
  68(B) { van(B, 'nep', '#5a8a6c', 1, -34, [13, 14, 12]); van(B, 'nut', '#44705a', 0, -18, [16, 8, 10]); xich(B, -9, -30, 11, -30, 5, '#8a6a38'); B.diem(-14, -44, '#6a4028', 6, 16).diem(-13, -46, '#8a5c34', 4, 3).diem(-14, -38, '#e8c547', 6, 2); },
  // ải 22: đầm sen
  69(B, m, s) { const y = -13 + G_(s) * 3; van(B, 'vay', '#78a858', -2, y - 2, [18, 12, 12]); van(B, 'soc', '#5a8a48', -10, y - 12, [20, 10, 24], '#c8d868'); },
  70(B, m, s) { const l = Math.sin(s.t * 2) * 2; nhieu(B, 'soc', ['#ff9ac0', '#e87098'], l, -34, [30, 14, 14], '#ffd0e0'); van(B, 'dom', '#88b848', l, -30, [14, 6, 8], '#5a8a30'); van(B, 'tho', '#3a7a40', 0, -14, [4, 12, 12]); },
  71(B, m, s) { van(B, 'soc', '#d8f0ff', -4, -26, [18, 14, 10], '#8ab0d8'); van(B, 'vay', '#e84838', 4, -14, [9, 6, 6]); for (let i = 1; i <= 4; i++) B.diem(-4 - i * 6, -16 + i * 0.6, '#ffd080', 1, 5); },
  // ải 23: đỉnh tuyết
  72(B, m, s) { const c = s.di ? Math.sin(s.buoc * 6) * 2 : 0; van(B, 'dom', '#c8dcf4', c + 4, -12, [18, 12, 12], '#a8c0e4'); for (let i = 0; i < 3; i++) B.elip(c + 1, -24 + i * 7, 1.8, 1.8, '#28304c'); van(B, 'tho', '#8a6a38', -c, -56, [13, 12, 8]); van(B, 'soc', '#c0342c', 0, -32, [18, 4, 14], '#f4e0c0'); },
  73(B, m, s) { const y = -15 + G_(s) * 4; van(B, 'long', '#f0f6ff', 0, y, [17, 9, 9]); van(B, 'soc', '#e8f0ff', -28, y - 6, [16, 14, 12], '#b8c8ec'); B.diem(16, y - 13, '#60a0ff', 3, 2).diem(17, y - 15, '#a8d8ff'); },
  74(B, m, s) { const g = G_(s), d = s.st === 'danh'; van(B, 'nut', '#5890d0', 0, -40, [30, 26, 20]); van(B, 'nut', '#4a7ab8', 0, -12, [26, 12, 10]); van(B, 'soc', '#98d0ff', d ? 36 : 28 - g * 12, d ? -16 : -36 - g * 32, [12, 12, 12], '#e8fbff'); dai(B, [[-18, -34, 3, 8], [-17, -26, 1, 4], [18, -30, 3, 10]], '#d0f0ff'); },
  // ải 24: lò rèn
  75(B, m, s) { const y = -13 + G_(s) * 2; van(B, 'nut', '#4a2420', 0, y, [18, 14, 12]); van(B, 'dom', '#ff5a20', -3, y, [8, 6, 6], '#ffb030'); for (let i = 0; i < 3; i++) { const q = (s.t * 1.3 + i / 3) % 1; B.diem(-10 + i * 10, y - 16 - q * 22, '#ffd040', 2, 2); } },
  76(B, m, s) { van(B, 'nut', '#a86848', 2, -42, [20, 18, 16]); van(B, 'tho', '#5a3a28', 2, -28, [13, 18, 12]); xich(B, -14, -48, 16, -34, 8, '#8a8698'); dai(B, [[-2, -22, 2, 8], [3, -22, 2, 6]], '#787484'); B.elip(9, -63, 4, 2, '#8a8078'); },
  77(B, m, s) { const y = -20 + Math.sin(s.t * 4) * 2; van(B, 'soc', '#ff6a18', 0, y - 8, [15, 20, 18], '#c83808'); van(B, 'dom', '#ffc838', 2, y + 2, [9, 7, 7], '#fff0a0'); for (let i = 0; i < 4; i++) { const a = s.t * 3 + i * 1.571; B.diem(Math.cos(a) * 18, y + Math.sin(a) * 16, '#ffd080', 2, 2); } },
  // ải 25: thư các
  78(B, m, s) { const y = -18, vo = Math.sin(s.t * 12) * 10; van(B, 'hoa', '#7a3448', 0, y + vo * 0.5, [26, 16, 18], '#e8c547'); van(B, 'dom', '#f4ead0', 12, y + vo * 0.6, [8, 8, 8], '#4a3a58'); B.diem(0, y + 8, '#c0342c', 2, 10).diem(-1, y + 17, '#c0342c', 4, 2); },
  79(B) { van(B, 'nut', '#5a4490', 0, -18, [24, 12, 10]); van(B, 'vay', '#8a70c8', -18, -18, [5, 12, 9]); for (const x of [-19, 19]) B.elip(x, -26, 2.4, 2.4, '#e8c547'); van(B, 'hoa', '#5a4490', 0, -10, [20, 3, 3], '#d0b8ff'); },
  80(B, m, s) { const n = s.st === 'danh' ? 14 : -G_(s) * 9; van(B, 'soc', '#a87848', n * 0.3, -32, [8, 22, 16], '#7a5028'); dai(B, [[n * 0.2 - 5, -24, 10, 2], [n * 0.25 - 5, -21, 10, 1]], '#c0342c'); soLa(B, n * 0.5 - 2, -52); },
  // ải 26: thành Cổ Loa
  81(B) { van(B, 'giap', '#8a6830', 0, -34, [12, 12, 12]); van(B, 'nep', '#4a3820', 0, -11, [14, 12, 10]); B.diem(-14, -50, '#6a4428', 5, 20); for (const x of [-14, -11]) B.diem(x, -56, '#f4f0e0', 2, 6).diem(x - 1, -57, '#c0342c', 4, 2); },
  82(B, m, s) { const y = -20 + G_(s) * 3; van(B, 'long', '#f4e8d0', 0, y, [14, 11, 11]); van(B, 'soc', '#3a6a58', -20, y - 6, [12, 14, 12], '#1c3830'); van(B, 'vay', '#d8c8a8', -3, y + 1, [8, 5, 5]); },
  83(B, m, s) { const x = s.st === 'danh' ? 30 : 18 - G_(s) * 8; van(B, 'giap', '#6a5830', -3, -38, [16, 16, 14]); van(B, 'hoa', '#a89040', x, -38, [14, 24, 24], '#5a9a68'); van(B, 'nep', '#3c3018', 0, -12, [18, 12, 10]); B.diem(-14, -52, '#8a7830', 8, 4).diem(-13, -48, '#c0342c', 6, 2); },
  // ải 27: rừng U Minh
  84(B, m, s) { for (let i = 4; i >= 0; i--) { const co = Math.sin(s.t * 7 - i) * (s.di ? 4 : 1.4), y = -7 - Math.max(0, co) - (i === 0 ? G_(s) * 9 : 0); B.diem(10 - i * 8 - 1, y - 4, '#c8e060', 2, 2).diem(10 - i * 8 - 3, y + 1, '#1c2808', 1, 3); } },
  85(B, m, s) { const y = -16 + Math.sin(s.t * 6) * 2; van(B, 'soc', '#382818', 3, y, [7, 6, 6], '#e86820'); for (let i = 0; i < 3; i++) B.diem(-20 - i * 6 + Math.sin(s.t * 9 + i) * 2, y + 6 + i * 3, i % 2 ? '#ffb030' : '#d8ff50', 2, 2); },
  86(B, m, s) { const l = Math.sin(s.t * 1.6) * 2; van(B, 'tho', '#b8a888', l / 2, -26, [12, 24, 18]); van(B, 'long', '#3c6a30', l, -60 - G_(s) * 3, [32, 24, 14]); for (const x of [-18, 16]) B.xuong(l + x, -56, l + x + Math.sin(s.t * 2 + x), -40, 1, 0.5, '#6a9a48'); B.diem(l + 8, -18, '#e8e0c0', 3, 5); },
  // ải 28: tháp gạch
  87(B, m, s) { nhieu(B, 'nut', ['#b85430'], 0, -34, [36, 34, 34]); for (const [x, y] of [[-9, -44], [4, -28], [-14, -26]]) B.elip(x, y, 3, 3, '#7a3018').diem(x - 1, y - 1, '#ffd080', 2, 2); van(B, 'dom', '#b85430', -10, -12, [30, 6, 10], '#6a8a48'); },
  88(B, m, s) { const vo = Math.sin(s.t * 14) * 12; van(B, 'soc', '#5a2c24', 0, -20 + vo * 0.5, [34, 16, 14], '#a85c48'); van(B, 'long', '#8a4c3c', 0, -16, [9, 8, 8]); for (const x of [-7, 7]) B.diem(x - 1, -13, '#e8c547', 2, 3); },
  89(B, m, s) { const q = Math.sin(s.t * (s.st === 'danh' ? 14 : 3)); van(B, 'hoa', '#c04830', 0, -20, [18, 10, 10], '#e8c547'); van(B, 'nut', '#c89078', 0, -38, [9, 11, 10]); xich(B, q * 2 - 7, -46, q * 2 + 8, -46, 6, '#e0b24c'); B.diem(q * 3 - 1, -74, '#c0342c', 3, 3); },
  // ải 29: chợ nổi
  90(B) { van(B, 'dom', '#a85428', 3, -10, [16, 7, 7], '#7a3410'); van(B, 'vay', '#d8783c', -3, -17, [10, 6, 5]); B.diem(-12, -22, '#6a9a48', 7, 2).diem(-9, -24, '#88b858', 3, 2); },
  91(B, m, s) { const n = Math.sin(s.t * 3) * 3; van(B, 'hoa', '#c0342c', n, -16, [13, 8, 9], '#e8c547'); xich(B, n - 8, -31, n + 8, -31, 6, '#e8c547'); B.xuong(-18, -5 + Math.sin(s.t * 5), -26, -6, 1, 1, '#a8e0f0').xuong(18, -5, 27, -6 + Math.sin(s.t * 5), 1, 1, '#a8e0f0'); },
  92(B, m, s) { const y = -22, vo = Math.sin(s.t * 8) * 14; van(B, 'long', '#e8f0f8', 0, y, [13, 8, 8]); nhieu(B, 'soc', ['#f8fcff', '#b8c8d8'], -10, y - 6 - vo * 0.5, [22, 18, 14], '#90a0b8'); B.diem(14 - G_(s) * 6, y - 26, '#c0342c', 3, 3).diem(11 - G_(s) * 6, y - 27, '#283040', 3, 2); },
  // ải 30: cung trăng
  93(B, m, s) { const y = -14 + G_(s) * 4; van(B, 'long', '#9890c8', -4, y, [14, 12, 11]); van(B, 'dom', '#c0b8f0', 4, y - 4, [8, 6, 6], '#e0dcff'); B.elip(-4, y - 2, 3.4, 3.4, '#fff4b0').elip(-2.4, y - 3, 2.8, 2.8, '#9890c8'); },
  94(B, m, s) { const y = -10 + G_(s) * 3; van(B, 'long', '#4c3c78', -2, y, [15, 8, 8]); van(B, 'dom', '#604c90', 16, y - 2, [9, 5, 5], '#2c1c58'); for (const d of [-2, 1]) B.xuong(24, y - 1, 32, y - 1 + d * 3, 0.4, 0.3, '#e8e0ff'); },
  95(B) { van(B, 'nep', '#48786c', 0, -34, [11, 12, 12]); van(B, 'nep', '#2c4c48', 0, -11, [14, 12, 10]); van(B, 'vay', '#5a9a48', -18, -40, [12, 11, 11]); van(B, 'tho', '#705838', 2, -68, [12, 6, 8]); soLa(B, -2, -36, '#c8e8d8'); },
};

for (const [so, f] of Object.entries(Q)) { const d = IK.QUAI[so]; if (!d) continue; const goc = d.ve; d.ve = (B, m, s) => { goc(B, m, s); f(B, m, s); }; }
IK.CHI_TIET.quai += Object.keys(Q).length;
const em = IK.em;
const khong = (s) => { const k = s.st === 'gong' ? em(s.k * 1.4) : 0, vx = 3 + (s.st === 'danh' ? 8 : -k * 6); return { vx, vy: -68, gx: vx / 2, gy: -50 }; };
const vongTay = (B, x, y, c = '#e8b840') => { for (const d of [-9, 9]) B.elip(x + d, y + 9, 3.4, 2.4, c).diem(x + d - 1, y + 8, '#fff0b0'); };
const T = {
  phuOng(B, m, s) { const n = khong(s), gd2 = m.gd === 2; van(B, 'hoa', gd2 ? '#4a6a20' : '#7a3a78', n.gx, n.gy, [24, 26, 20], '#ffd860'); van(B, 'nep', '#e8dcc0', 0, -18, [26, 18, 18]); xich(B, n.vx - 12, n.vy + 2, n.vx + 12, n.vy + 3, 11, '#ffd860'); B.elip(-16, -36, 5, 6, '#c8a040').diem(-18, -44, '#8a5a30', 4, 3); },
  diGhe(B, m, s) { const gd2 = m.gd === 2, g = s.st === 'gong' ? em(s.k * 1.4) : 0, n = s.st === 'danh' ? 9 : -g * 7; van(B, 'hoa', gd2 ? '#2a1024' : '#3a1c3c', 0, -24, [34, 28, 22], '#e8b040'); van(B, 'nep', gd2 ? '#5a1838' : '#8a2a58', n / 2, -64, [22, 22, 20]); van(B, 'tho', '#1c1424', n - 4, -116, [26, 16, 16]); xich(B, n - 2, -86, n + 12, -84, 6, '#c8fff0'); B.elip(n + 20, -100, 1.8, 3, '#60e8b0'); },
  thiemThu(B, m, s) { const gd2 = m.gd === 2, g = s.st === 'gong' ? s.k : 0, tho = Math.sin(s.t * 3) * 2 + g * 8; van(B, 'dom', gd2 ? '#4a9870' : '#5a8a48', 0, -44 - tho / 2, [56, 44, 40], gd2 ? '#2c6850' : '#3c6030'); van(B, 'dom', gd2 ? '#70c090' : '#80b058', -6, -54 - tho, [40, 26, 22], '#5a8a48'); van(B, 'soc', gd2 ? '#f8f8c8' : '#d8e0a0', 8, -28, [44, 20, 24], '#b8c078'); B.elip(-22, -90 - tho, 5, 5, '#e8c547').diem(-24, -92 - tho, '#fff0b0', 2, 2); },
  thienLoi(B, m, s) { const n = khong(s), da = m.gd === 2 ? '#7a90d8' : '#5a70b8'; van(B, 'giap', '#c84028', n.gx, n.gy, [24, 24, 18]); van(B, 'soc', '#e8b838', 0, -18, [28, 18, 18], '#8a4a10'); van(B, 'nut', da, n.vx - 4, -54, [50, 50, 30]); vongTay(B, n.vx, n.vy); },
  giaoLong(B, m, s) { const gd2 = m.gd === 2, c1 = gd2 ? '#30a8a0' : '#2c7878', c2 = gd2 ? '#60e8d0' : '#48b0a0', g = s.st === 'gong' ? s.k : 0; nhieu(B, 'vay', [c1, c2], -30, -36, [100, 40, 36]); van(B, 'soc', '#ff9a50', -40, -54, [90, 30, 30], '#c85820'); van(B, 'tho', '#e8f8c8', -30, -26, [76, 24, 24]); const i = 12, hx = -96 + i * 11 + (s.st === 'danh' ? 8 : -g * 8), hy = -36 + Math.sin(s.t * 4 - i * 0.55) * (13 - i * 0.6) - 3 * 9 - 6; xich(B, hx - 18, hy + 10, hx - 4, hy + 18, 6, '#ffd860'); },
  retChua(B, m, s) { const gd2 = m.gd === 2; for (let i = 0; i <= 10; i++) { const x = 34 - i * 14, y = -26 + Math.sin(s.t * 6 + i * 0.8) * 4, r = 15 - i * 0.55; B.tren(gd2 ? (i % 2 ? '#c82c20' : '#f04428') : (i % 2 ? '#b84420' : '#e06428'), () => B.diem(x - r + 3, y - 1, '#5a1c08', 2, 9).diem(x + r - 5, y + 2, '#5a1c08', 2, 7).elip(x, y + 5, 3, 2.4, '#ffd060')); B.da([[x - 4, y - r + 1], [x, y - r - 7], [x + 4, y - r + 1]], '#7a2c14'); } },
  caTre(B, m, s) { const gd2 = m.gd === 2, da = gd2 ? '#3c6a68' : '#4a7a5c', sang = gd2 ? '#5a9a90' : '#70a878'; van(B, 'dom', da, -30, -32, [70, 34, 34], '#2c4a38'); van(B, 'vay', sang, 8, -44, [34, 26, 14]); van(B, 'tho', '#d8e8b0', 18, -16, [36, 14, 18]); xich(B, 24, -52, 34, -10, 9, '#c8b890'); soLa(B, -6, -44, '#d8e8c0'); },
  gauTuyet(B, m, s) { const gd2 = m.gd === 2, g = s.st === 'gong' ? em(s.k * 1.4) : 0, n = s.st === 'danh' ? 14 : -g * 8, long = gd2 ? '#c8d8f8' : '#e8f0fc'; van(B, 'long', long, n * 0.5, -70, [70, 62, 50]); van(B, 'long', '#a8b8d8', -10 + n * 0.3, -50, [44, 36, 46]); van(B, 'long', '#ffffff', n * 0.4 + 8, -48, [22, 22, 22]); van(B, 'soc', '#c0342c', n, -74, [18, 14, 18], '#f4e0c0'); B.xuong(n - 30, -84, n - 14, -60, 2, 1, '#8aa0c8').xuong(n - 24, -88, n - 8, -64, 2, 1, '#8aa0c8'); },
  hoaLan(B, m, s) { const gd2 = m.gd === 2, than = gd2 ? '#d83820' : '#c8501c', vay = gd2 ? '#ff7a28' : '#e87820'; van(B, 'vay', than, 0, -44, [56, 30, 28]); van(B, 'nut', vay, 0, -40, [60, 30, 30]); const g = s.st === 'gong' ? s.k : 0, hx = 46 + (s.st === 'danh' ? 8 : -g * 9), hy = -76 - g * 8; B.elip(hx + 7, hy - 16, 4, 4, '#ffd040').elip(hx + 7, hy - 16, 2, 2, '#fff8d0'); xich(B, hx - 14, hy + 16, hx + 6, hy + 24, 8, '#ffd040'); B.elip(hx - 4, hy + 25, 4.5, 4.5, '#c0342c').diem(hx - 6, hy + 23, '#ff9a80', 2, 2); },
  thuTac(B, m, s) { const gd2 = m.gd === 2, noi = Math.sin(s.t * 2.2) * 4, ao = gd2 ? '#341858' : '#2c2454'; van(B, 'hoa', ao, 0, -44 + noi, [40, 34, 38], gd2 ? '#a83880' : '#6a5ab0'); van(B, 'nep', gd2 ? '#4a2070' : '#3c3068', 4, -96 + noi, [20, 26, 16]); for (let i = 0; i < 3; i++) soLa(B, -14 + i * 12, -48 + noi + (i % 2) * 3); xich(B, -12, -76 + noi, 14, -77 + noi, 9, '#c8fff0'); },
  tuongNo(B, m, s) { const giap = m.gd === 2 ? '#a8481c' : '#8a7030'; van(B, 'giap', giap, 0, -62, [30, 26, 24]); van(B, 'vay', '#c8a848', 0, -76, [36, 14, 36]); van(B, 'nep', '#801c20', -24, -24, [22, 24, 20]); van(B, 'nut', '#b8d8c8', 2, -100, [14, 14, 12]); B.diem(-30, -120, '#6a4428', 7, 34); for (const x of [-30, -26]) B.diem(x, -130, '#f4f0e0', 2, 10).diem(x - 1, -132, '#c0342c', 4, 3); },
  tranThan(B, m, s) { const gd2 = m.gd === 2, than = gd2 ? '#7a9a30' : '#4a6a28', g = s.st === 'gong' ? s.k : 0; nhieu(B, 'vay', [than, '#5a7c30'], -30, -30, [100, 40, 30]); van(B, 'soc', gd2 ? '#e8d860' : '#c8c870', -40, -8, [80, 10, 10], '#8a8a40'); const hx = 56 + (s.st === 'danh' ? 14 : -g * 14), hy = -52 - g * 12 + Math.sin(s.t * 2.6) * 3; B.da([[hx - 4, hy - 12], [hx + 2, hy - 28], [hx + 8, hy - 13]], '#e8c547').da([[hx + 10, hy - 12], [hx + 18, hy - 24], [hx + 20, hy - 10]], '#e8c547'); B.elip(hx + 2, hy - 10, 2.6, 2.6, '#e83850'); },
  tuongDa(B, m, s) { const gd2 = m.gd === 2, da = gd2 ? '#a85438' : '#b87458'; nhieu(B, 'nut', [da, '#7a4434'], 0, -60, [80, 56, 56]); van(B, 'tho', '#d89070', 0, -70, [20, 18, 18]); for (const [x, y] of [[-26, -92], [20, -46], [-30, -22]]) B.tren(da, () => B.elip(x, y, 8, 4, '#6a8a48')); xich(B, -16, -94, 16, -94, 10, '#e0b24c'); B.elip(0, -126, 3.4, 4, '#60e8c0'); },
  bachTuoc(B, m, s) { const gd2 = m.gd === 2, da = gd2 ? '#7a2890' : '#8a3ca0', g = s.st === 'gong' ? s.k : 0, hy = -68 - g * 6 + Math.sin(s.t * 2) * 3; van(B, 'dom', da, -4, hy - 6, [40, 30, 34], gd2 ? '#c850a0' : '#5a2070'); van(B, 'soc', '#6a2c80', 0, -24, [66, 16, 24], '#3c1450'); van(B, 'vay', '#b060c8', -10, hy - 16, [18, 10, 10]); B.da([[-14, hy - 30], [-10, hy - 44], [-2, hy - 36], [4, hy - 48], [10, hy - 36], [18, hy - 44], [22, hy - 30]], '#e8c547'); },
  chuotChua(B, m, s) { const long = m.gd === 2 ? '#5c3c90' : '#544880', g = s.st === 'gong' ? s.k : 0, hx = 36 + (s.st === 'danh' ? 10 : -g * 8), hy = -52 - g * 6; van(B, 'long', long, 0, -48, [60, 44, 34]); van(B, 'long', '#7868a8', -16, -54, [22, 12, 12]); van(B, 'long', '#b0a0d0', 2, -26, [24, 12, 12]); xich(B, hx - 18, hy + 14, hx + 8, hy + 20, 9, '#e8c547'); B.tren(long, () => B.xuong(-22, -58, -4, -42, 1.6, 0.6, '#c8b8f0').xuong(-14, -62, 4, -46, 1.6, 0.6, '#c8b8f0')); },
};
for (const [id, f] of Object.entries(T)) { const d = IK.TRUM[id]; if (!d) continue; const goc = d.ve; d.ve = (B, m, s) => { goc(B, m, s); f(B, m, s); }; }
IK.CHI_TIET.trum += Object.keys(T).length;
})();
