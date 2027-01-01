// Các màn hình ngoài trận: Thư Phòng, Bản đồ, Tủ Đồ, Hồn Đài, Tàng Thư, Xếp Chuỗi, hàng quán Đình Làng, kết quả, cài đặt.
(() => {
'use strict';
const IK = window.IK;
const G = IK.G;
const D = () => IK.Save.d;
const Sv = IK.Save;

const lop = document.getElementById('bang');
const UI = IK.UI = { dangMo: false, man: null, thamSo: null, lichSu: [] };

const el = (the, lop2, ...con) => { const e = document.createElement(the); if (lop2) e.className = lop2; for (const c of con) if (c != null && c !== false) e.append(c); return e; };
const chu = (s, c = '') => el('span', c, s);
const p = (s, c = '') => el('p', c, s);
const nut = (s, fn, o = {}) => {
  const b = el('button', o.lop || '', IK.iconNut?.(s), s === '‹' || s === '›' ? null : s.replace(/^‹ /, ''));
  b.type = 'button';
  if (s === '‹' || s === '›') b.setAttribute('aria-label', s === '‹' ? 'Chuyển sang trái' : 'Chuyển sang phải');
  if (o.tat) b.disabled = true;
  b.addEventListener('click', () => { if (b.disabled) return; IK.Am.mo(); IK.Am.phat('nut'); fn(); });
  return b;
};
const hang = (...c) => el('div', 'hang', ...c);
const luoi = (...c) => el('div', 'luoi', ...c);
const the = (o, ...c) => { const t = el(o.fn ? 'button' : 'div', `the ${o.lop || ''}`, ...c); if (o.fn) { t.type = 'button'; t.addEventListener('click', () => { IK.Am.mo(); IK.Am.phat('nut'); o.fn(); }); } if (o.mau) t.style.setProperty('--mau', o.mau); return t; };
const vi = () => el('div', 'vi', chu(`Xu ${D().xu}`, 'xu'), chu(`Nguyền hồn ${D().hon}`, 'hon'), chu(`Năng lượng ${Sv.nangLuong()}/5`, 'nl'));

// hình vẽ nhỏ: bìa sách, hồn, vũ khí, đồ
function hinh(w, h, ve) { const c = document.createElement('canvas'); c.width = w * 2; c.height = h * 2; c.className = 'hinh'; c.style.width = `${w}px`; c.style.height = `${h}px`; const g = c.getContext('2d'); g.scale(2, 2); ve(g, w, h); return c; }
const o = (g, c, x, y, w, h) => { g.fillStyle = c; g.fillRect(x, y, w, h); };
const tron = (g, c, x, y, r) => { g.fillStyle = c; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); };
const tg = (g, c, pts) => { g.fillStyle = c; g.beginPath(); pts.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.fill(); };
const net = (g, c, w, pts) => { g.strokeStyle = c; g.lineWidth = w; g.lineCap = 'round'; g.beginPath(); pts.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.stroke(); };

// 15 bìa riêng, mỗi bìa 48 x 60
const BIA = IK.BIA = {
  giot(g) { tg(g, '#8a60e8', [[24, 11], [37, 34], [24, 47], [11, 34]]); tron(g, '#8a60e8', 24, 35, 13); tg(g, '#0b0816', [[24, 16], [34, 34], [14, 34]]); tron(g, '#0b0816', 24, 35, 10.5); tron(g, '#c8b0ff', 20, 32, 2.5); },
  giay(g) { for (let i = 2; i >= 0; i--) { g.save(); g.translate(24, 30); g.rotate((i - 1) * 0.18); o(g, '#8a6a40', -14, -18, 28, 36); o(g, ['#f4e8c8', '#e0d0a8', '#c8b890'][i], -13, -17, 26, 34); g.restore(); } for (let i = 0; i < 4; i++) o(g, '#8a7a5c', 15, 20 + i * 6, 18, 1.2); },
  hai(g) { tg(g, '#d8354a', [[10, 34], [24, 30], [34, 36], [40, 33], [38, 42], [12, 42]]); o(g, '#f0d890', 12, 40, 26, 3); tg(g, '#b02838', [[16, 22], [28, 20], [32, 27], [38, 25], [36, 31], [18, 31]]); for (let i = 0; i < 3; i++) net(g, '#a0e0ff', 1.6, [[4, 18 + i * 9], [15 - i * 2, 16 + i * 9]]); },
  nghien(g) { g.fillStyle = '#6a6470'; g.beginPath(); g.ellipse(24, 34, 18, 13, 0, 0, 7); g.fill(); g.fillStyle = '#4a4450'; g.beginPath(); g.ellipse(24, 33, 15, 10, 0, 0, 7); g.fill(); g.fillStyle = '#1a1040'; g.beginPath(); g.ellipse(24, 33, 12, 8, 0, 0, 7); g.fill(); o(g, '#8a84f0', 16, 29, 8, 1.6); tron(g, '#8a84f0', 33, 17, 3); tron(g, '#8a84f0', 27, 11, 2); },
  net(g) { tg(g, '#8a8078', [[6, 48], [10, 22], [22, 30], [18, 48]]); tg(g, '#8a8078', [[28, 48], [30, 24], [42, 20], [42, 48]]); net(g, '#0b0816', 6, [[40, 10], [22, 30], [14, 50]]); net(g, '#b8a8ff', 2, [[40, 10], [22, 30], [14, 50]]); },
  an(g) { o(g, '#d8354a', 12, 18, 24, 24); o(g, '#f4e8c8', 15, 21, 18, 18); for (const [x, y, w, h] of [[18, 23, 12, 2.5], [18, 23, 2.5, 14], [18, 29, 10, 2.5], [27.5, 29, 2.5, 8], [18, 34.5, 12, 2.5]]) o(g, '#d8354a', x, y, w, h); },
  xoay(g) { for (let i = 0; i < 3; i++) { g.strokeStyle = ['#bcb8ff', '#8a84f0', '#5a52d0'][i]; g.lineWidth = 4 - i; g.beginPath(); g.arc(24, 30, 6 + i * 6, i * 2.1, i * 2.1 + 4.4); g.stroke(); } tron(g, '#ffffff', 24, 30, 2.5); },
  butHut(g) { net(g, '#c29a6a', 4, [[38, 10], [22, 34]]); tg(g, '#1a1040', [[24, 32], [18, 30], [14, 46], [28, 38]]); for (const [x, y, r] of [[13, 50, 3.5], [22, 49, 2], [8, 42, 1.8]]) tron(g, '#e8304c', x, y, r); },
  mai(g) { g.fillStyle = '#e8b430'; g.beginPath(); g.ellipse(24, 34, 18, 14, 0, Math.PI, 0); g.fill(); o(g, '#8a6420', 6, 33, 36, 4); for (const [x, y] of [[24, 25], [15, 30], [33, 30]]) { tg(g, '#fff0a0', [[x, y - 4], [x + 4, y - 1], [x + 3, y + 3], [x - 3, y + 3], [x - 4, y - 1]]); } tron(g, '#8a6420', 43, 34, 4); },
  chimLac(g) { g.strokeStyle = '#c8983c'; g.lineWidth = 1.5; for (const r of [20, 15]) { g.beginPath(); g.arc(24, 30, r, 0, 7); g.stroke(); } for (let i = 0; i < 8; i++) { const a = i * 0.785; net(g, '#c8983c', 1, [[24, 30], [24 + Math.cos(a) * 6, 30 + Math.sin(a) * 6]]); } tg(g, '#f4e8c8', [[8, 26], [20, 28], [26, 18], [28, 29], [42, 26], [30, 33], [22, 34]]); net(g, '#f4e8c8', 1.5, [[30, 30], [40, 40]]); },
  bonGiot(g) { [['#ff6a2a', 24, 16], ['#3aa0ff', 38, 31], ['#ffe95a', 24, 45], ['#a860e0', 10, 31]].forEach(([c, x, y]) => { tg(g, c, [[x, y - 9], [x + 5.5, y + 1], [x - 5.5, y + 1]]); tron(g, c, x, y + 1, 5.5); }); },
  chuong(g) { tg(g, '#c8983c', [[17, 18], [31, 18], [35, 40], [13, 40]]); o(g, '#e8c060', 11, 39, 26, 4); o(g, '#8a6420', 21, 12, 6, 7); for (const s of [-1, 1]) for (let i = 1; i <= 2; i++) { g.strokeStyle = '#fff0b0'; g.lineWidth = 1.3; g.beginPath(); g.arc(24 + s * 13, 30, i * 4.5, s > 0 ? -0.8 : 2.34, s > 0 ? 0.8 : 3.94); g.stroke(); } },
  set(g) { for (let i = 0; i < 3; i++) { g.strokeStyle = '#3aa0ff'; g.lineWidth = 2; g.beginPath(); for (let x = 6; x <= 42; x += 2) g.lineTo(x, 40 + i * 6 + Math.sin(x * 0.45 + i) * 2.5); g.stroke(); } tg(g, '#ffe95a', [[28, 6], [15, 28], [23, 28], [18, 42], [34, 21], [26, 21]]); },
  chi(g) { net(g, '#e8304c', 2.5, [[6, 14], [18, 24], [14, 34]]); net(g, '#e8304c', 2.5, [[42, 46], [30, 36], [34, 26]]); g.strokeStyle = '#e8304c'; g.lineWidth = 3; g.beginPath(); g.arc(20, 32, 7, 0, 7); g.stroke(); g.beginPath(); g.arc(28, 30, 7, 0, 7); g.stroke(); tron(g, '#ff8a98', 24, 31, 3); },
  rong(g) { for (const [c, pha] of [['#4ad8a0', 0], ['#e8884a', Math.PI]]) { g.strokeStyle = c; g.lineWidth = 4; g.beginPath(); for (let y = 10; y <= 48; y += 2) g.lineTo(24 + Math.sin(y * 0.22 + pha) * 13, y); g.stroke(); const x = 24 + Math.sin(10 * 0.22 + pha) * 13; tron(g, c, x, 11, 4.5); o(g, '#ffffff', x - 1, 9, 2, 2); } },
};
UI.biaSach = (id, cap = 0) => hinh(48, 60, (g) => {
  const b = IK.buff(id);
  o(g, '#0b0816', 0, 0, 48, 60); o(g, b.an ? '#4a1c3c' : '#24305a', 2, 2, 44, 56); o(g, b.an ? '#e8b450' : '#c8c0a0', 4, 4, 40, 1); o(g, b.an ? '#e8b450' : '#c8c0a0', 4, 55, 40, 1); o(g, '#f4e8c8', 2, 8, 2, 44);
  BIA[b.bia]?.(g);
  for (let i = 0; i < cap; i++) tron(g, '#ffd877', 16 + i * 8, 52, 2.4);
});
const hinhHon = (h) => {
  const vk = IK.vk(D().bo.vk[h.id]) || IK.vk(IK.HE[h.he].coBan);
  const B = IK.Hero.nguoi({ hon: h, vk, st: 'dung', gio: 0.3, chay: 0, di: false, dat: true, dap: 0 });
  return hinh(64, 56, (g) => { g.imageSmoothingEnabled = false; g.drawImage(B.cv, B.ox - 36, B.oy - 68, 80, 72, -2, -2, 64, 58); });
};
const hinhVk = (v) => hinh(48, 40, (g) => {
  const B = IK.pix(128, 112, 64, 56);
  IK.Hero.veVuKhi(B, v.cam, -14, 12, -0.72, 0, { vk: v, hon: IK.HON[0], gio: 0, st: 'dung' });
  B.xong('#0b0816', '#e8e0ff');
  // cắt sát hình rồi phóng cho vừa ô
  const w = B.cv.width, h = B.cv.height, d = B.cv.getContext('2d').getImageData(0, 0, w, h).data;
  let x0 = w, y0 = h, x1 = 0, y1 = 0;
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) if (d[(y * w + x) * 4 + 3] > 20) { x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); }
  if (x1 < x0) return;
  const rw = x1 - x0 + 1, rh = y1 - y0 + 1, k = Math.min(46 / rw, 38 / rh, 2);
  g.imageSmoothingEnabled = false; g.drawImage(B.cv, x0, y0, rw, rh, 24 - rw * k / 2, 20 - rh * k / 2, rw * k, rh * k);
});

// 40 món, mỗi món một hình riêng (khung 32 x 32)
const cung = (g, c, w, x, y, r, a, b) => { g.strokeStyle = c; g.lineWidth = w; g.beginPath(); g.arc(x, y, r, a, b); g.stroke(); };
const ao = (g, c, chi, o2 = {}) => {
  const tay = o2.tayDai ? 22 : 16;
  tg(g, '#0b0816', [[9, 3], [23, 3], [31, 11], [27, tay + 2], [24, 14], [27, 30], [5, 30], [8, 14], [5, tay + 2], [1, 11]]);
  tg(g, c, [[10, 4], [22, 4], [29, 11], [26.5, tay], [23, 13], [25.5, 29], [6.5, 29], [9, 13], [5.5, tay], [3, 11]]);
  net(g, chi, 1.4, [[11, 4], [16, 12], [21, 4]]);
};
const buaNen = (g, giay, vien) => { o(g, '#0b0816', 7, 1, 18, 30); o(g, giay, 8, 2, 16, 28); o(g, vien, 8, 2, 16, 3); o(g, vien, 8, 27, 16, 3); };
const gay = (g, c, x0, y0, x1, y1, w = 3) => { net(g, '#0b0816', w + 2, [[x0, y0], [x1, y1]]); net(g, c, w, [[x0, y0], [x1, y1]]); };
const DO = {
  quatMo(g) { tg(g, '#0b0816', [[16, 24], [3, 14], [6, 5], [16, 1], [27, 6], [29, 15]]); tg(g, '#d8c070', [[16, 22], [5, 13], [8, 6], [16, 3], [25, 7], [27, 14]]); for (const x of [7, 11, 16, 21, 25]) net(g, '#8a7030', 0.9, [[16, 22], [x, 7]]); gay(g, '#8a5c34', 16, 21, 18, 30); },
  trongDong(g) { tron(g, '#0b0816', 16, 16, 14.5); tron(g, '#b8862c', 16, 16, 13); cung(g, '#f4d078', 1, 16, 16, 9.5, 0, 7); cung(g, '#6a4a18', 1, 16, 16, 6, 0, 7); for (let i = 0; i < 8; i++) net(g, '#fff0b0', 1.6, [[16, 16], [16 + Math.cos(i * 0.785) * 5, 16 + Math.sin(i * 0.785) * 5]]); },
  danBau(g) { o(g, '#0b0816', 2, 21, 28, 8); o(g, '#8a5434', 3, 22, 26, 6); gay(g, '#3a2414', 7, 22, 5, 5, 2); tron(g, '#d8a030', 6, 12, 4); net(g, '#f0f0ff', 0.8, [[6, 8], [28, 23]]); tron(g, '#d8354a', 24, 24, 1.6); },
  saoGoi(g) { gay(g, '#c2a860', 4, 27, 28, 5, 4.5); for (let i = 0; i < 4; i++) tron(g, '#3a2c18', 10 + i * 4, 21.5 - i * 3.7, 1.2); net(g, '#8fe0ff', 1.6, [[5, 27], [8, 31], [4, 31]]); },
  moLang(g) { g.fillStyle = '#0b0816'; g.beginPath(); g.ellipse(14, 19, 13, 10, -0.2, 0, 7); g.fill(); g.fillStyle = '#a85a2c'; g.beginPath(); g.ellipse(14, 19, 11.5, 8.5, -0.2, 0, 7); g.fill(); net(g, '#2a1408', 2.5, [[6, 21], [22, 17]]); gay(g, '#d8a060', 20, 13, 29, 3); tron(g, '#d8a060', 20, 13, 3); },
  congChieng(g) { for (const [x, y, r] of [[10, 12, 8], [22, 12, 8], [16, 23, 8]]) { tron(g, '#0b0816', x, y, r + 1); tron(g, '#c89a30', x, y, r); tron(g, '#f4d878', x, y, 3); } },
  danTranh(g) { tg(g, '#0b0816', [[1, 12], [31, 8], [31, 24], [1, 22]]); tg(g, '#8a3c28', [[2, 13], [30, 9.5], [30, 22.5], [2, 21]]); for (let i = 0; i < 4; i++) net(g, '#f4e8c8', 0.7, [[3, 15 + i * 1.8], [29, 12 + i * 2.8]]); for (let i = 0; i < 5; i++) o(g, '#ffd877', 9 + i * 4, 13 + (i % 3) * 3, 1.5, 3); },
  kenBau(g) { gay(g, '#6a4028', 5, 6, 19, 20, 3.5); tg(g, '#0b0816', [[14, 22], [22, 13], [31, 23], [24, 31]]); tg(g, '#d8a030', [[16, 22], [22, 15.5], [29.5, 23], [24, 29.5]]); tron(g, '#a86a28', 6, 7, 2.6); for (let i = 0; i < 3; i++) tron(g, '#f4d878', 9 + i * 3.5, 10 + i * 3.5, 0.9); },
  khen(g) { for (let i = 0; i < 5; i++) gay(g, '#c2a860', 7 + i * 4.5, 3 + i * 1.6, 7 + i * 4.5, 24, 2.6); g.fillStyle = '#6a4028'; o(g, '#6a4028', 4, 17, 26, 7); gay(g, '#8a5434', 9, 22, 3, 30); },
  trongCom(g) { tg(g, '#0b0816', [[3, 9], [29, 9], [29, 25], [3, 25]]); o(g, '#c0342c', 4, 10, 24, 14); for (let i = 0; i < 5; i++) net(g, '#f4e0a8', 0.9, [[5 + i * 5, 10], [8 + i * 5, 24]]); for (const x of [4, 28]) { g.fillStyle = '#f4e8c8'; g.beginPath(); g.ellipse(x, 17, 3, 7.5, 0, 0, 7); g.fill(); tron(g, '#3a2414', x, 17, 2); } },
  lucLac(g) { cung(g, '#8a5434', 3, 16, 14, 10, 2.6, 0.55 + 6.28); for (const [x, y] of [[5, 21], [11, 26], [21, 26], [27, 21]]) { tron(g, '#0b0816', x, y, 4); tron(g, '#e8c060', x, y, 3); o(g, '#3a2414', x - 2.4, y, 4.8, 1); } },
  tuVa(g) { tg(g, '#0b0816', [[3, 14], [9, 7], [18, 14], [28, 6], [31, 14], [20, 27], [8, 25]]); tg(g, '#e8dcc0', [[4.5, 14.5], [9, 9], [18, 16], [28, 8], [29.5, 14], [20, 25.5], [9, 23.5]]); net(g, '#b8a078', 1.2, [[10, 13], [17, 22], [27, 12]]); tron(g, '#8a2c24', 5, 18, 3); },
  senhTien(g) { gay(g, '#a86a40', 6, 29, 22, 4, 4); gay(g, '#8a5434', 14, 30, 28, 8, 3); for (const [x, y] of [[21, 7], [16, 15], [11, 22]]) { tron(g, '#e8c060', x, y, 3.2); o(g, '#3a2414', x - 1, y - 1, 2, 2); } },
  chiengDong(g) { net(g, '#c0342c', 1.6, [[9, 10], [16, 2], [23, 10]]); tron(g, '#0b0816', 16, 19, 12.5); tron(g, '#a87830', 16, 19, 11); cung(g, '#e8c060', 2, 16, 19, 7.5, 0, 7); tron(g, '#f4d878', 16, 19, 3.6); },
  aoToi(g) { ao(g, '#b89850', '#6a5428'); for (let y = 12; y < 30; y += 6) for (let x = 7; x < 26; x += 3) net(g, '#e8d088', 1, [[x, y], [x - 1, y + 5]]); },
  giapMay(g) { ao(g, '#a87a40', '#f4e0a8'); for (let y = 13; y < 29; y += 4) net(g, '#6a4820', 1, [[8, y], [24, y]]); for (let x = 10; x < 24; x += 4) net(g, '#6a4820', 1, [[x, 12], [x, 28]]); },
  giapDong(g) { ao(g, '#8a7a50', '#f4d878'); for (let y = 14; y < 27; y += 4) for (let x = 10; x < 23; x += 4) { o(g, '#e8c060', x, y, 3, 3); o(g, '#6a4a18', x, y + 2, 3, 1); } tron(g, '#c0342c', 16, 13, 2.5); },
  aoTuThan(g) { ao(g, '#8a4a2c', '#f4e0a8', { tayDai: 1 }); tg(g, '#e8a030', [[12, 8], [20, 8], [16, 20]]); o(g, '#3a8a48', 9, 19, 14, 3); net(g, '#d8354a', 2, [[13, 21], [11, 29]]); net(g, '#d8354a', 2, [[19, 21], [21, 29]]); },
  aoBaBa(g) { ao(g, '#4a3428', '#c8a878', { tayDai: 1 }); net(g, '#c8a878', 1, [[16, 12], [16, 29]]); for (let y = 14; y < 28; y += 4) tron(g, '#f4e8c8', 16, y, 1.1); o(g, '#6a5040', 9, 21, 5, 5); o(g, '#6a5040', 18, 21, 5, 5); },
  aoThe(g) { ao(g, '#1c2c5a', '#e8e0ff', { tayDai: 1 }); net(g, '#e8e0ff', 1, [[18, 8], [22, 14], [22, 29]]); for (const y of [15, 19, 23]) tron(g, '#ffd877', 22, y, 1.2); },
  yemDao(g) { net(g, '#f4a0b0', 1.4, [[9, 9], [16, 2], [23, 9]]); tg(g, '#0b0816', [[16, 5], [29, 16], [16, 31], [3, 16]]); tg(g, '#e8607a', [[16, 7], [27, 16], [16, 29], [5, 16]]); net(g, '#f4a0b0', 1.4, [[5, 16], [1, 23]]); net(g, '#f4a0b0', 1.4, [[27, 16], [31, 23]]); tron(g, '#ffd877', 16, 16, 2.6); },
  khoGai(g) { o(g, '#0b0816', 3, 8, 26, 8); o(g, '#8a6a40', 4, 9, 24, 6); tg(g, '#0b0816', [[9, 14], [23, 14], [20, 31], [12, 31]]); tg(g, '#a88450', [[10.5, 14], [21.5, 14], [19, 29.5], [13, 29.5]]); for (let x = 5; x < 29; x += 5) tg(g, '#e8d8a0', [[x, 9], [x + 2, 3], [x + 4, 9]]); },
  aoCaSa(g) { ao(g, '#e88828', '#8a4410'); tg(g, '#b85a18', [[9, 4], [13, 4], [25, 29], [15, 29]]); for (let y = 8; y < 28; y += 5) o(g, '#ffd877', 10 + (y - 4) * 0.45, y, 4, 1.2); for (let i = 0; i < 7; i++) tron(g, '#6a3018', 9 + i * 2.4, 6 + Math.sin(i / 6 * 3.14) * 9, 1.5); },
  giapDaVoi(g) { ao(g, '#7a7884', '#e8e4f0'); for (const [x, y] of [[10, 17], [19, 15], [13, 23], [21, 24]]) cung(g, '#a8a4b4', 1.2, x, y, 3, 3.4, 6); for (const d of [-1, 1]) { tron(g, '#e8e4f0', 16 + d * 11, 9, 3); net(g, '#f4ecd8', 2, [[16 + d * 11, 9], [16 + d * 14, 2]]); } },
  aoLongNgong(g) { ao(g, '#e8ecf8', '#a0a8c0'); for (let y = 10; y < 29; y += 5) for (let x = 9; x < 24; x += 5) tg(g, '#ffffff', [[x - 2, y], [x + 2, y], [x, y + 6]]); for (let y = 12; y < 28; y += 6) net(g, '#b0b8d0', 0.8, [[8, y], [24, y + 1]]); },
  aoVoCay(g) { ao(g, '#6a4a2c', '#4aa858'); for (const x of [10, 14, 19, 23]) net(g, '#3a2414', 1.4, [[x, 11], [x - 1, 19], [x + 1, 28]]); for (const [x, y] of [[7, 8], [24, 7], [12, 22]]) { g.fillStyle = '#6ac060'; g.beginPath(); g.ellipse(x, y, 3.5, 2, 0.6, 0, 7); g.fill(); } },
  longBao(g) { ao(g, '#e8b820', '#c0342c', { tayDai: 1 }); g.strokeStyle = '#c0342c'; g.lineWidth = 2; g.beginPath(); g.moveTo(11, 26); g.bezierCurveTo(26, 25, 6, 17, 20, 14); g.stroke(); tron(g, '#c0342c', 21, 14, 2.6); for (let x = 7; x < 26; x += 4) cung(g, '#3a8ad8', 1.4, x + 1, 29, 2.2, 3.14, 6.28); },
  buaThienLoi(g) { buaNen(g, '#e8d8a0', '#3a3a8a'); tg(g, '#c0342c', [[19, 6], [11, 18], [15.5, 18], [12, 26], [22, 13], [17, 13]]); },
  buaNgai(g) { buaNen(g, '#d8e0b0', '#4a6a24'); for (const [x, y, a] of [[13, 12, -0.7], [19, 14, 0.7], [13, 19, -0.7], [19, 21, 0.7]]) { g.fillStyle = '#3a8a34'; g.beginPath(); g.ellipse(x, y, 4, 2, a, 0, 7); g.fill(); } net(g, '#2a5a20', 1.2, [[16, 8], [16, 26]]); },
  anRong(g) { o(g, '#0b0816', 5, 13, 22, 18); o(g, '#3fbf8f', 6, 14, 20, 11); o(g, '#c0342c', 8, 25, 16, 5); g.strokeStyle = '#0b0816'; g.lineWidth = 5; g.beginPath(); g.moveTo(9, 13); g.bezierCurveTo(8, 2, 22, 14, 21, 4); g.stroke(); g.strokeStyle = '#3fbf8f'; g.lineWidth = 3; g.stroke(); tron(g, '#8fe8c4', 22, 5, 3); tron(g, '#c0342c', 23, 4, 1); },
  buaBinhAn(g) { net(g, '#ffd877', 1.2, [[16, 1], [16, 7]]); tg(g, '#0b0816', [[8, 7], [24, 7], [26, 29], [6, 29]]); tg(g, '#d8354a', [[9, 8], [23, 8], [24.5, 27.5], [7.5, 27.5]]); IK.chuVien(g, '安', 16, 22, 11, '#ffd877'); },
  buaTranTrach(g) { buaNen(g, '#e8d8a0', '#8a1c20'); cung(g, '#2a1c10', 1, 16, 16, 7, 0, 7); tron(g, '#2a1c10', 16, 16, 2); for (let i = 0; i < 8; i++) { const a = i * 0.785; net(g, '#c0342c', 2, [[16 + Math.cos(a) * 4, 16 + Math.sin(a) * 4], [16 + Math.cos(a) * 7, 16 + Math.sin(a) * 7]]); } },
  buaHoMenh(g) { cung(g, '#c0342c', 1.6, 16, 6, 8, 0.3, 2.84); tron(g, '#0b0816', 16, 20, 11); tron(g, '#d8d4e4', 16, 20, 9.5); tg(g, '#8a2430', [[16, 26], [9, 19], [11, 14], [16, 17], [21, 14], [23, 19]]); },
  buaNguSac(g) { ['#3a8ad8', '#4aa858', '#d8354a', '#e8c030', '#e8e4f0'].forEach((c, i) => { g.strokeStyle = c; g.lineWidth = 2.6; g.beginPath(); g.moveTo(6 + i * 5, 3); g.bezierCurveTo(2 + i * 5, 14, 24 - i * 2, 18, 8 + i * 4, 30); g.stroke(); }); tron(g, '#c0342c', 16, 6, 3); },
  buaHoaLong(g) { buaNen(g, '#f4c080', '#a82818'); tg(g, '#d8341c', [[16, 6], [22, 16], [20, 25], [12, 25], [10, 17], [13, 19], [13, 11]]); tg(g, '#ffd040', [[16, 14], [19, 21], [16, 25], [13, 21]]); },
  buaThuyPhu(g) { buaNen(g, '#b8d8e8', '#1c4a8a'); for (const y of [10, 16, 22]) { cung(g, '#1c5aa8', 2, 13, y, 3, 3.14, 6.28); cung(g, '#1c5aa8', 2, 19, y, 3, 0, 3.14); } },
  buaNgocRet(g) { buaNen(g, '#d8c8e8', '#4a2470'); for (let i = 0; i < 6; i++) { const y = 8 + i * 3.4, x = 16 + Math.sin(i * 1.2) * 3; net(g, '#4a2470', 1, [[x - 6, y - 1], [x + 6, y + 1]]); tron(g, '#7a3aa8', x, y, 2.4); } tron(g, '#60ffb0', 16, 7, 2); },
  buaNguyetQuang(g) { buaNen(g, '#1c2444', '#8a90c0'); tron(g, '#f4ecc0', 16, 15, 6.5); tron(g, '#1c2444', 19, 13, 5.5); for (const [x, y] of [[11, 8], [21, 22], [12, 24]]) o(g, '#ffffff', x, y, 1.6, 1.6); },
  buaToNghe(g) { buaNen(g, '#e8d8a0', '#6a4028'); gay(g, '#8a5434', 21, 7, 13, 19, 2.4); tg(g, '#1a1040', [[14, 18], [9, 26], [16, 22]]); o(g, '#c0342c', 17, 20, 5, 5); },
  buaChieuHon(g) { buaNen(g, '#2a2038', '#60e0b0'); tg(g, '#80ffd0', [[16, 6], [21, 15], [20, 21], [12, 21], [11, 15]]); tron(g, '#80ffd0', 16, 20, 4.5); tron(g, '#0c3a30', 14, 18, 1.2); tron(g, '#0c3a30', 18, 18, 1.2); cung(g, '#80ffd0', 1.4, 14, 25, 3, 0, 2.6); },
};
const hinhDo = (it) => hinh(32, 32, (g) => DO[it.id]?.(g));
IK.veDo = (g, id) => DO[id]?.(g);

// ---------- khung chung ----------
function dat(tieuDe, noiDung, o2 = {}) {
  lop.textContent = '';
  const dau = el('div', 'dau', o2.quayLai === false ? null : nut('‹ Quay lại', () => UI.quayLai(), { lop: 'phu' }), el('h2', '', tieuDe), o2.vi === false ? null : vi());
  const than = el('div', `than ${o2.lop || ''}`, ...noiDung);
  lop.append(el('div', `hop ${o2.hop || ''}`, dau, than));
  lop.hidden = false;
  UI.dangMo = true;
  UI.khiLui = null; // chỉ bảng hỏi mới đặt (UI.hoi)
}
UI.dong = () => { UI.batBuoc = false; lop.hidden = true; lop.textContent = ''; UI.dangMo = false; UI.man = null; UI.lichSu = []; document.body.classList.toggle('trongTran', ['tran', 'dinh', 'phong'].includes(IK.Game.canh)); };
UI.mo = (man, ts, thay) => {
  if (!thay && UI.man && UI.man !== man) UI.lichSu.push([UI.man, UI.thamSo]);
  UI.man = man; UI.thamSo = ts;
  document.body.classList.remove('trongTran');
  MAN[man](ts || {});
};
UI.veLai = () => { if (UI.man) { const t = lop.querySelector('.than')?.scrollTop || 0; MAN[UI.man](UI.thamSo || {}); const th = lop.querySelector('.than'); if (th) th.scrollTop = t; } };
UI.quayLai = () => {
  if (UI.batBuoc) return; // bảng phải chọn xong mới đóng (chọn sách giữa lượt)
  if (UI.khiLui) return UI.khiLui(); // bảng hỏi: quay lại = bấm "Thôi" / "Ở lại"
  if (UI.man === 'xepChuoi' && UI.thamSo?.xong) return; // xếp chuỗi trước trùm: chỉ nút "Vào đấu trùm" mới vào, quay lại không được đẩy người chơi vào trận
  const truoc = UI.lichSu.pop();
  if (truoc) { UI.man = truoc[0]; UI.thamSo = truoc[1]; return MAN[UI.man](UI.thamSo || {}); }
  if (['tran', 'dinh', 'phong'].includes(IK.Game.canh)) return UI.dong();
  if (UI.man !== 'nha') { UI.man = null; return UI.mo('nha'); }
};
UI.thongBao = (s) => { const t = el('div', 'thongBao', s); document.body.append(t); setTimeout(() => t.remove(), 2200); };
UI.hoi = (tieu, mo, co, khong, fnCo, fnKhong) => { UI.man = null; dat(tieu, [p(mo, 'giua'), hang(nut(co, fnCo, { lop: 'chinh' }), nut(khong, fnKhong))], { quayLai: false, vi: false, hop: 'nho' }); UI.khiLui = fnKhong; };
UI.chonSach = (ds, sach, chon, { daDoi = false, khiDoi } = {}) => {
  UI.man = null;
  let doi = daDoi;
  const ve = (ds2) => dat('Chọn một cuốn sách', [
    luoi(...ds2.map((b) => { const cap = (sach[b.id] || 0) + 1; return the({ fn: () => { UI.dong(); chon(b); }, lop: 'sach', mau: b.an ? '#e8b450' : '#8a84f0' }, UI.biaSach(b.id, cap), el('b', '', `${b.ten} · cấp ${cap}`), p(b.mo(b.gia[cap - 1]))); })),
    hang(nut(`Đổi 3 cuốn (${IK.GIA.doi3} nguyền hồn)`, () => { if (Sv.traHon(IK.GIA.doi3)) { doi = true; const moi = IK.Game.cacSach(); khiDoi?.(moi); ve(moi); } }, { tat: doi || D().hon < IK.GIA.doi3 })),
  ], { quayLai: false });
  ve(ds);
  UI.batBuoc = true;
};

// ---------- mua: khóa ngắn để bấm đúp chỉ trừ một lần ----------
let khoaMua = 0;
const mua = (fn) => () => { if (performance.now() < khoaMua) return; khoaMua = performance.now() + 350; if (fn() === false) { UI.thongBao('Không đủ'); IK.Am.phat('sai'); } else IK.Am.phat('mua'); Sv.ghi(); UI.veLai(); };
const nutMua = (s, gia, fn, o2 = {}) => nut(`${s} · ${gia} ${o2.hon ? 'nguyền hồn' : 'xu'}`, mua(fn), { tat: o2.tat || (o2.hon ? D().hon : D().xu) < gia });

const tenHiem = (h) => (h ? ` (${IK.HIEM[h]})` : '');
const kyHieu = (r) => (r === '+' ? '×1,5' : r === 'x' ? 'đứt' : r === '=' ? 'qua' : r[0] === '!' ? IK.TEN_HIEU_UNG[r.slice(1)] : `→${IK.TEN_TIN[r]}`);
const bangNhan = (luat) => el('div', 'nhan', ...['H', 'T', 'L', 'D'].map((t) => { const s = chu(`${IK.TEN_TIN[t]}: ${kyHieu(luat[t])}`, luat[t] === 'x' ? 'dut' : luat[t][0] === '!' ? 'no' : ''); s.style.setProperty('--mau', IK.MAU_TIN[t]); return s; }));
const SU = { trung: 'đòn trúng', haLien: 'hạ 2 quái liền', do: 'đỡ đúng lúc', diemYeu: 'trúng điểm yếu', dungNhip: 'đúng nhịp', danhLung: 'đánh lưng', troiLen: 'trồi lên đánh trúng', khong3: 'đòn trên không', du3An: 'đủ 3 ấn', hatNo: 'hạt nổ', nhatLa: 'nhặt lá' };
const moPhat = (x) => (x.he ? `Phát ${IK.TEN_TIN[x.phat.ra]} khi: ${x.phat.can > 1 ? `${x.phat.can} ` : ''}${SU[x.phat.su] || x.phat.su}` : `${x.mo} thì phát ${IK.TEN_TIN[x.phat.ra]}`);

const MAN = {};

MAN.nha = () => {
  const d = D();
  dat('InkSoul', [
    IK.anhBia?.(),
    p('Trang sách rách, chuyện xưa bị mực đen nuốt mất. Nhập hồn người xưa mà lấy lại.', 'giua mo'),
    hang(
      d.dangChoi ? nut(`Chơi tiếp: ${IK.AI[d.dangChoi.so - 1].ten} · map ${d.dangChoi.mapSo}`, () => IK.Game.tiepTuc(), { lop: 'chinh' }) : null,
      nut('Lên đường', () => UI.mo('banDo'), { lop: d.dangChoi ? '' : 'chinh' }),
      d.tram && !d.dangChoi ? nut('Về Đình Làng', () => { IK.Game.vaoDinh(); }) : null, // đang giữa ải thì chưa được ghé trạm
    ),
    hang(nut('Tủ Đồ', () => UI.mo('tuDo')), nut('Hồn Đài', () => UI.mo('honDai')), nut('Tàng Thư', () => UI.mo('tangThu')), nut('Xếp Chuỗi', () => UI.mo('xepChuoi')), nut('Cửa hàng', () => UI.mo('cuaHang')), nut('Cài đặt', () => UI.mo('caiDat'))),
    p('Xu kiếm từ việc học: được 1 Coin ở OCASO là game thêm 1 xu.', 'mo nho giua'),
  ], { quayLai: false });
};

// thẻ một cánh cửa: ải nằm sau, trùm và phần thưởng
const theCua = (so, i, tuLang) => {
  const a = IK.AI[so - 1], n = Sv.tenCua(so), nhieu = Sv.cua().length > 1, cong = Sv.congKhoa(so);
  return the({ lop: 'ai', mau: a.mau[8], fn: () => { if (tuLang) { UI.lichSu = [['cong', {}]]; UI.man = null; } UI.mo(cong ? 'muaCong' : 'chuanBi', cong ? { id: cong.id, so } : { so }); } },
    IK.anhCanh(so, !cong), el('b', '', nhieu ? [`Cửa ${'AB'[i]}`, n.ten].filter(Boolean).join(' · ') : n.ten), chu(`Ải ${so}: ${a.ten}`, 'nho'),
    chu(`Trùm: ${a.tenTrum}${n.thuong ? ` · thưởng ${n.thuong}` : ''}`, 'nho mo'),
    cong ? chu(`Còn khóa · mở cổng ${cong.gia} xu`, 'nho vang') : null);
};
// cổng còn đóng phía sau chặng i (còn ải chưa vào được), để bản đồ cho thấy giá từ sớm
const congChang = (i) => { const c = IK.CONG.find((x) => IK.TANG[i].flat().includes(x.ai[0])); return c && c.ai.some((s) => !D().cong[c.id] && !Sv.daTungQua().includes(s)) ? c : null; };
const nutCong = (c) => (c ? nut(`Cổng ${c.ten} còn khóa · ${c.gia} xu`, () => UI.mo('muaCong', { id: c.id }), { lop: 'phu' }) : null);
// những Linh Thể phải mở cổng này mới có (Thuận Thiên cần ải cuối của cả bốn nhánh)
const honSauCong = (c) => IK.HON.filter((h) => !Sv.honMo(h.id) && (h.moAi === 15 ? [8, 14] : [h.moAi]).some((s) => c.ai.includes(s)));
const moKhi = (h) => {
  if (h.moAi === 15) { const can = [8, 14].map((s) => IK.congCua(s)).filter((c) => !D().cong[c.id]); return `Mở khi xong cả 4 nhánh${can.length ? ` · cần cổng ${can.map((c) => c.ten).join(' và ')}` : ''}`; }
  return `Mở khi qua ải ${h.moAi}${Sv.congKhoa(h.moAi) ? ` · sau cổng ${IK.congCua(h.moAi).ten}` : ''}`;
};

// bảng mua cổng: mở từ một cánh cửa còn khóa (có so) hoặc từ bản đồ
MAN.muaCong = ({ id, so }) => {
  const c = IK.CONG.find((x) => x.id === id), thieu = c.gia - D().xu, hon = honSauCong(c);
  dat(`Cổng ${c.ten}`, [
    el('div', 'duong', the({ lop: 'ai', mau: IK.AI[(so || c.ai[0]) - 1].mau[8] }, IK.anhCanh(so || c.ai[0], false))),
    p('Mua một lần, mở mãi, dùng cho cả ba mức.', 'giua'),
    p(`Phía sau: ${c.ai.map((s) => `ải ${s} ${IK.AI[s - 1].ten}`).join(', ')}.`, 'nho mo giua'),
    hon.length ? p(`Linh Thể phải qua cổng này mới có: ${hon.map((h) => h.ten).join(', ')}.`, 'nho vang giua') : null,
    thieu > 0 ? p(`Còn thiếu ${thieu} xu. Học ở OCASO: 1 Coin = 1 xu.`, 'nho do giua') : null,
    hang(nutMua('Mở cổng', c.gia, () => {
      if (!Sv.muaCong(c.id)) return false;
      UI.thongBao(`Đã mở cổng ${c.ten}`);
      if (so) UI.mo('chuanBi', { so }, true); else UI.quayLai();
    })),
  ]);
};
const cacCua = (tuLang) => el('div', 'duong', ...Sv.cua().map((so, i) => theCua(so, i, tuLang)));

MAN.banDo = () => {
  const d = D(), qua = d.luot?.qua || [];
  const chang = (tang, i) => {
    const ben = i < qua.length ? p(`Đã hạ ${IK.AI[qua[i] - 1].tenTrum} (${IK.AI[qua[i] - 1].ten})`, 'nho vang')
      : i === qua.length ? cacCua(false)
        : el('div', '', p(i === IK.TANG.length - 1 ? `Trùm cuối: ${IK.CUOI.map((s) => IK.AI[s - 1].tenTrum).join(' hoặc ')}` : 'Chưa tới', 'nho mo'), nutCong(congChang(i)));
    return el('div', 'nhanh', el('h3', '', `Chặng ${i + 1}`), ben);
  };
  dat('Đường đi', [
    ...IK.TANG.map(chang),
    p(d.luot ? `Đang đi: đã hạ ${qua.length}/${IK.TANG.length} trùm. Chết là hết lượt.` : 'Mỗi lượt đi 5 chặng, hạ 5 trùm. Chết là về lại chặng 1.', 'mo giua'),
    d.luot ? hang(nut('Bỏ lượt này', () => UI.hoi('Bỏ lượt đang đi?', 'Mất sách, cấp và sao vũ khí, đá, nguyên liệu, bình máu.', 'Bỏ lượt', 'Đi tiếp', () => { Sv.ketLuot(true); UI.man = null; UI.mo('banDo'); }, () => { UI.man = null; UI.mo('banDo'); }))) : null,
  ]);
};

MAN.chuanBi = ({ so }) => {
  const d = D(), a = IK.AI[so - 1], b = Sv.chuanBo();
  const trongLuot = !!d.luot && d.luot.cua.includes(so), mienPhi = !trongLuot && Sv.nangLuong() < 1 && Sv.boCoBan();
  const dangDo = d.dangChoi?.so === so;
  const oHon = (i) => {
    const h = IK.hon(b.hon[i]), v = IK.vk(b.vk[h.id]), vd = d.vk[v.id];
    return el('div', 'oHon', the({ fn: () => UI.mo('chonHon', { i }), mau: h.mau }, hinhHon(h), el('b', '', h.ten), IK.nhanBac(h), chu('đổi hồn', 'nho mo')), the({ fn: () => UI.mo('chonVk', { hon: h.id }) }, hinhVk(v), el('b', '', v.ten), IK.nhanBac(v), chu(`cấp ${vd.cap} · ${'★'.repeat(vd.sao)}`, 'nho mo')));
  };
  const oDo = (n, ten) => { const it = IK.item(b[n]), h = b.hiem[n]; return the({ fn: () => UI.mo('chonDo', { nhom: n }) }, hinhDo(it), chu(ten, 'nho mo'), el('b', '', it.ten + tenHiem(h))); };
  dat(`${so}. ${a.ten}`, [
    el('div', 'truyen', ...a.truyen.map((s) => p(s))),
    p(`Cơ chế: ${a.moCoChe}. Trùm: ${a.tenTrum}.`, 'giua mo'),
    el('div', 'bo', oHon(0), oHon(1), oDo('phu', 'Đồ phụ'), oDo('ao', 'Áo'), oDo('bua', 'Bùa')),
    hang(nut('Xếp chuỗi', () => UI.mo('xepChuoi')), nut(dangDo ? 'Chơi tiếp' : trongLuot ? 'Vào ải' : mienPhi ? 'Bắt đầu lượt (miễn phí)' : 'Bắt đầu lượt (1 năng lượng)', () => {
      const r = IK.Game.batDau(so);
      if (!r.duoc) UI.thongBao(r.ly);
    }, { lop: 'chinh' }), !trongLuot && d.nl < 5 ? nutMua('1 năng lượng', IK.GIA.nangLuong, () => { if (!Sv.tra(IK.GIA.nangLuong)) return false; d.nl = Math.min(5, d.nl + 1); }) : null),
    p('Chết là hết lượt: mất sách, cấp và sao vũ khí, đá, nguyên liệu, bình máu.', 'nho mo giua'),
    d.dangChoi && !dangDo ? p('Đang có một ải dở: vào ải mới sẽ bỏ cả lượt đó.', 'nho do giua') : null,
  ]);
};

MAN.chonHon = ({ i }) => {
  const b = D().bo;
  dat('Chọn Linh Thể', [luoi(...IK.HON.map((h) => {
    const mo = Sv.honMo(h.id), dang = b.hon[i] === h.id, kia = b.hon[1 - i] === h.id;
    return the({ lop: `${mo ? '' : 'khoa'} ${dang ? 'chon' : ''}`, mau: h.mau, fn: mo ? () => { if (kia) b.hon[1 - i] = b.hon[i]; b.hon[i] = h.id; Sv.chuanBo(); Sv.ghi(); UI.quayLai(); } : null },
      hinhHon(h), el('b', '', h.ten), IK.nhanBac(h), chu(IK.HE[h.he].ten, 'nho mo'), p(mo ? h.coChe : moKhi(h), 'nho'));
  }))]);
};

MAN.chonVk = ({ hon }) => {
  const d = D(), h = IK.hon(hon), ds = IK.VK.filter((v) => v.he === h.he);
  dat(`Vũ khí cho ${h.ten}`, [luoi(...ds.map((v) => {
    const vd = d.vk[v.id], co = !!vd, dung = Sv.vkDungDuoc(v.id);
    return the({ lop: `${co && dung ? '' : 'khoa'} ${d.bo.vk[hon] === v.id ? 'chon' : ''}`, fn: co && dung ? () => { d.bo.vk[hon] = v.id; Sv.ghi(); UI.quayLai(); } : null },
      hinhVk(v), el('b', '', v.ten), IK.nhanBac(v), chu(co ? `cấp ${vd.cap} · ${'★'.repeat(vd.sao)}${dung ? '' : ' · hỏng'}` : 'chưa có', 'nho mo'), p(v.mo, 'nho'));
  }))]);
};

MAN.chonDo = ({ nhom }) => {
  const d = D(), ds = IK.ITEM.filter((i) => i.nhom === nhom);
  const the1 = [];
  for (const it of ds) for (let h = 0; h < 3; h++) {
    if (!Sv.coDo(it.id, h) && !(h === 0 && !Sv.coDo(it.id, 1) && !Sv.coDo(it.id, 2))) continue;
    const co = Sv.coDo(it.id, h), dung = co && Sv.doDungDuoc(it.id, h);
    the1.push(the({ lop: `${dung ? '' : 'khoa'} ${d.bo[nhom] === it.id && d.bo.hiem[nhom] === h ? 'chon' : ''}`, fn: dung ? () => { d.bo[nhom] = it.id; d.bo.hiem[nhom] = h; Sv.ghi(); UI.quayLai(); } : null },
      hinhDo(it), el('b', '', it.ten + tenHiem(h)), chu(co ? `có ${Sv.doCua(it.id).q[h] || 1}` : 'chưa có', 'nho mo'), p(moPhat(it), 'nho'), bangNhan(it.luat)));
  }
  dat({ phu: 'Đồ phụ', ao: 'Áo', bua: 'Bùa' }[nhom], [luoi(...the1)]);
};

MAN.xepChuoi = (ts) => {
  const d = D(), b = d.bo;
  const mon = (k) => (k === 'soul' ? IK.hon(b.hon[G.run && ts.trongAi ? G.P.honI : 0]) : IK.item(b[k]));
  const doi = (i, j) => { [b.thuTu[i], b.thuTu[j]] = [b.thuTu[j], b.thuTu[i]]; Sv.ghi(); UI.veLai(); };
  dat('Xếp chuỗi Mực Dẫn', [
    p('Ô 1 phát tín hiệu, ba ô sau nhận lần lượt. Bùa gặp hiệu ứng thì nổ và dừng chuỗi.', 'giua mo'),
    el('div', 'chuoi', ...b.thuTu.map((k, i) => {
      const x = mon(k);
      return el('div', 'the oChuoi', chu(`Ô ${i + 1}${k === 'soul' ? ' · hồn' : ''}`, 'nho mo'), k === 'soul' ? IK.chanDungHon(x) : hinhDo(x), el('b', '', x.ten), i === 0 ? p(moPhat(x), 'nho') : bangNhan(x.luat),
        hang(nut('‹', () => doi(i, i - 1), { tat: i === 0 }), nut('›', () => doi(i, i + 1), { tat: i === 3 })));
    })),
    ts.xong ? hang(nut('Vào đấu trùm', () => ts.xong(), { lop: 'chinh' })) : null,
  ], { quayLai: !ts.xong, vi: false });
};

// ô lưu bộ đồ: một ô có sẵn, mua thêm tới bốn ô
const oLuu = () => {
  const d = D(), so = d.soO || 1, trongTran = !!d.dangChoi;
  return [el('h3', '', 'Bộ đã lưu'), ...Array.from({ length: so }, (_, i) => {
    const b = d.boLuu[i];
    return hang(chu(`Ô ${i + 1}: ${b ? [...b.hon.map((h) => IK.hon(h).ten), ...['phu', 'ao', 'bua'].map((n) => IK.item(b[n]).ten)].join(', ') : 'trống'}`, 'nho'),
      nut('Lưu bộ đang mặc', () => { d.boLuu[i] = JSON.parse(JSON.stringify(d.bo)); Sv.ghi(); UI.veLai(); }),
      b ? nut('Mặc bộ này', () => { d.bo = JSON.parse(JSON.stringify(b)); Sv.chuanBo(); Sv.ghi(); UI.thongBao('Đã thay đồ'); UI.veLai(); }, { tat: trongTran }) : null);
  }), so < 4 ? hang(nutMua('Thêm một ô', IK.GIA.oLuu, () => { if ((d.soO || 1) >= 4 || !Sv.tra(IK.GIA.oLuu)) return false; d.soO = (d.soO || 1) + 1; Sv.ghi(); })) : null];
};
MAN.tuDo = () => {
  const d = D();
  dat('Tủ Đồ', [
    ...oLuu(),
    p(`Giấy Dó ${d.mat.giayDo} · Đồng Đỏ ${d.mat.dongDo} · Mực Tàu ${d.mat.mucTau} · Đá: ${Object.entries(d.da).filter(([, n]) => n).map(([k, n]) => `${IK.DA[k].ten} ×${n}`).join(', ') || 'chưa có'}`, 'giua'),
    el('h3', '', 'Vũ khí'),
    luoi(...IK.VK.filter((v) => d.vk[v.id]).map((v) => { const vd = d.vk[v.id]; return the({ fn: () => UI.mo('vuKhi', { id: v.id }) }, hinhVk(v), el('b', '', v.ten), IK.nhanBac(v), chu(`cấp ${vd.cap} · ${'★'.repeat(vd.sao)}`, 'nho mo')); })),
    el('h3', '', 'Đồ phụ, áo, bùa'),
    luoi(...IK.ITEM.filter((i) => [0, 1, 2].some((h) => Sv.coDo(i.id, h))).map((it) => the({ fn: () => UI.mo('monDo', { id: it.id }) }, hinhDo(it), el('b', '', it.ten), chu([0, 1, 2].filter((h) => Sv.coDo(it.id, h)).map((h) => `${IK.HIEM[h]} ×${Sv.doCua(it.id).q[h] || 1}`).join(' · '), 'nho mo')))),
  ]);
};

MAN.vuKhi = ({ id }) => {
  const d = D(), v = IK.vk(id), vd = d.vk[id];
  if (!vd) return UI.quayLai();
  const sat = Math.round(IK.HE[v.he].goc * v.mult * Sv.heSoVk(id));
  dat(v.ten, [
    hang(hinhVk(v), el('div', '', IK.nhanBac(v), p(v.mo), IK.moTaThe(v), p(`${IK.HE[v.he].ten} · sát thương khoảng ${sat} · cấp ${vd.cap}/${Sv.tranCap()} · ${'★'.repeat(vd.sao)}${'☆'.repeat(5 - vd.sao)}`))),
    ...(IK.THEM_VK?.(v, { el, p, hang, nutMua, D, Sv }) || []),
    el('h3', '', 'Cấp'),
    hang(vd.cap >= Sv.tranCap() ? p(`Đã chạm trần cấp ${Sv.tranCap()}. Qua thêm ải để nâng trần.`, 'mo') : nutMua('Nâng 1 cấp', Sv.giaNang(id), () => Sv.nangVk(id), { hon: true })),
    el('h3', '', 'Đập sao'),
    p(`Tỉ lệ ra: 1★ 40% · 2★ 30% · 3★ 18% · 4★ 9% · 5★ 3%. Ra thấp hơn thì giữ sao cũ. ${vd.sao < 5 ? `Trượt ${vd.truot}/8, lần thứ 9 chắc chắn lên.` : 'Đã đủ 5 sao.'}`, 'nho'),
    hang(nutMua('Đập sao', IK.GIA.dap, () => { const r = Sv.dapSao(id); if (!r) return false; IK.Them.damSao(id, r); }, { hon: true, tat: vd.sao >= 5 })),
    el('h3', '', `Khảm đá (${Sv.oKham(id)} ô${vd.sao < 3 ? ', đủ 3 sao mở thêm ô' : ''})`),
    hang(...vd.da.map((k, i) => nut(`Gỡ ${IK.DA[k].ten} · ${IK.GIA.go} nguyền hồn`, mua(() => { if (!Sv.traHon(IK.GIA.go)) return false; d.da[k]++; vd.da.splice(i, 1); }), { tat: d.hon < IK.GIA.go })),
      vd.da.length ? null : chu('Chưa khảm viên nào.', 'mo')),
    vd.da.length < Sv.oKham(id) ? hang(...Object.keys(IK.DA).filter((k) => d.da[k] > 0).map((k) => nut(`Khảm ${IK.DA[k].ten} · ${IK.GIA.kham} nguyền hồn + 1 Mực Tàu`, mua(() => { if (d.mat.mucTau < 1 || !Sv.traHon(IK.GIA.kham)) return false; d.mat.mucTau--; d.da[k]--; vd.da.push(k); }), { tat: d.hon < IK.GIA.kham || d.mat.mucTau < 1 }))) : null,
    p('Cặp đá: Thủy+Lôi điện lan · Hỏa+Độc nổ khói · Hỏa+Thủy hơi nước · Lôi+Độc tê liệt.', 'nho mo'),
    p(IK.DA_MO_TA, 'nho mo'),
  ]);
};

MAN.monDo = ({ id }) => {
  const d = D(), it = IK.item(id), dd = Sv.doCua(id);
  dat(it.ten, [
    hang(hinhDo(it), el('div', '', p(moPhat(it)), bangNhan(it.luat))),
    p('Quý: tín hiệu mạnh +15%. Báu: +30% và được đổi một ô đứt thành qua.', 'nho mo'),
    ...[0, 1, 2].filter((h) => Sv.coDo(id, h)).map((h) => {
      const c = h < 2 ? Sv.congThuc(id, h) : null;
      return hang(el('b', '', `${IK.HIEM[h]} ×${dd.q[h] || 1}`), null,
        c ? nut(`Ghép 2 món + ${c.so} ${c.nl === 'dongDo' ? 'Đồng Đỏ' : 'Giấy Dó'}${c.mucTau ? ' + 1 Mực Tàu' : ''}`, mua(() => Sv.ghep(id, h)), { tat: dd.q[h] < 2 || d.mat[c.nl] < c.so || d.mat.mucTau < c.mucTau }) : null);
    }),
    dd.q[2] ? el('div', '', el('h3', '', 'Dấu ấn món Báu: đổi một ô đứt thành qua'), hang(...['H', 'T', 'L', 'D'].filter((t) => it.luat[t] === 'x').map((t) => nut(`${IK.TEN_TIN[t]}${d.dauAn[id] === t ? ' ✓' : ''}`, () => { d.dauAn[id] = t; Sv.ghi(); UI.veLai(); })))) : null,
  ]);
};

MAN.honDai = () => {
  dat('Hồn Đài', [luoi(...IK.HON.map((h) => {
    const mo = Sv.honMo(h.id);
    return the({ lop: mo ? '' : 'khoa', mau: h.mau, fn: mo ? () => UI.mo('hon', { id: h.id }) : null }, hinhHon(h), el('b', '', h.ten), IK.nhanBac(h), chu(mo ? `cấp ${Sv.honCua(h.id).cap}` : h.moAi === 15 ? `xong 4 nhánh${[8, 14].some((s) => Sv.congKhoa(s)) ? ' · sau cổng' : ''}` : `qua ải ${h.moAi}${Sv.congKhoa(h.moAi) ? ' · sau cổng' : ''}`, 'nho mo'));
  }))]);
};

MAN.hon = ({ id }) => {
  const h = IK.hon(id), d = Sv.honCua(id);
  dat(h.ten, [
    hang(hinhHon(h), el('div', '', p(`${IK.HE[h.he].ten} · tích: ${h.cat}`, 'mo'), p(h.coChe))),
    el('h3', '', 'Cơ chế riêng'),
    ...h.nang.map((s, i) => p(`Cấp ${i + 2}: ${s}${d.cap >= i + 2 ? ' ✓' : ''}`, d.cap >= i + 2 ? '' : 'mo')),
    d.cap < 5 ? hang(nutMua(`Lên cấp ${d.cap + 1}`, IK.NANG_HON[d.cap - 1], () => { if (!Sv.traHon(IK.NANG_HON[d.cap - 1])) return false; d.cap++; }, { hon: true })) : p('Đã đạt cấp 5.', 'mo'),
    ...(IK.THEM_HON?.(h, { el, p, hang, nutMua, D, Sv }) || []),
    el('h3', '', 'Tuyệt chiêu (bậc 1: mạnh +30%, bậc 2: hồi nhanh 20%)'),
    ...h.chieu.map((c, i) => { const k = i ? 'c2' : 'c1'; return hang(el('b', '', IK.anhChieu(c), `${IK.SKILL[c].ten}· bậc ${d[k]}/2 · ${i ? 35 : 20} mực`), d[k] < 2 ? nutMua('Nâng', IK.NANG_CHIEU[d[k]], () => { if (!Sv.traHon(IK.NANG_CHIEU[d[k]])) return false; d[k]++; }, { hon: true }) : null); }),
    el('h3', '', 'Màu chiêu (chỉ đổi màu; mạnh lên thì đậm dần cùng tông)'),
    hang(...IK.MAU_CHIEU.map((m, i) => {
      const mau = m.mau || h.mau, dung = (D().mauChieu?.[id] || 0) === i;
      const b = IK.Them.coMau(id, i)
        ? nut(dung ? `${m.ten} ✓` : m.ten, () => { (D().mauChieu ||= {})[id] = i; Sv.ghi(); UI.veLai(); })
        : nutMua(m.ten, m.gia, () => { if (IK.Them.coMau(id, i) || !Sv.tra(m.gia)) return false; (((D().coMau ||= {})[id]) ||= []).push(i); (D().mauChieu ||= {})[id] = i; Sv.ghi(); });
      b.style.borderColor = mau; b.style.borderBottomWidth = '6px';
      return b;
    })),
    el('h3', '', 'Mực Dẫn'),
    p(moPhat(h)), bangNhan(h.luat),
  ]);
};

MAN.tangThu = () => {
  const d = D();
  dat('Tàng Thư', [
    p('Sách nhặt được theo bạn suốt lượt, chết thì mất. Tối đa cấp 3.', 'giua mo'),
    luoi(...IK.BUFF.map((b) => {
      const c = d.sach[b.id] || 0, khoa = b.an && !d.moSach[b.id];
      return el('div', `the sach ${c ? '' : 'mo'}`, UI.biaSach(b.id, c), el('b', '', b.ten), p(b.mo(b.gia[Math.max(0, c - 1)]), 'nho'), chu(c ? `cấp ${c}/3` : `từ ải thứ ${b.tuAi}`, 'nho mo'),
        khoa ? nutMua('Mở', 150, () => { if (!Sv.traHon(150)) return false; d.moSach[b.id] = 1; }, { hon: true }) : null);
    })),
  ]);
};

MAN.cuaHang = () => {
  const d = D();
  dat('Cửa hàng', [
    el('h3', '', 'Vũ khí (250 xu, cấp bằng nửa trần hiện tại)'),
    luoi(...IK.VK.filter((v) => !d.vk[v.id]).map((v) => the({}, hinhVk(v), el('b', '', v.ten), IK.nhanBac(v), p(v.mo, 'nho'), nutMua('Mua', IK.giaVk(v), () => { if (d.vk[v.id] || !Sv.tra(IK.giaVk(v))) return false; Sv.coVk(v.id); })))),
    el('h3', '', 'Trang phục thư sinh (chỉ để đẹp)'),
    luoi(...IK.TRANG_PHUC.map((tp, i) => {
      const co = !tp.gia || (d.coTP || []).includes(i), mac = d.trangPhuc === i;
      return the({ lop: mac ? 'chon' : '' }, el('b', '', tp.ten), tp.mau ? el('div', '', ...[tp.mau.ao, tp.mau.ao2, tp.mau.khan].map((c) => { const o = el('span'); o.style.cssText = `display:inline-block;width:18px;height:18px;margin:2px;border-radius:4px;background:${c}`; return o; })) : null,
        co ? nut(mac ? 'Đang mặc' : 'Mặc', () => { d.trangPhuc = i; Sv.ghi(); UI.veLai(); }, { tat: mac }) : nutMua('Mua', tp.gia, () => { if ((d.coTP || []).includes(i) || !Sv.tra(tp.gia)) return false; (d.coTP ||= []).push(i); d.trangPhuc = i; Sv.ghi(); }));
    })),
    el('h3', '', 'Đồ phụ, áo, bùa'),
    luoi(...IK.ITEM.filter((i) => !Sv.laDoCoBan(i.id)).map((it) => the({}, hinhDo(it), el('b', '', it.ten), p(moPhat(it), 'nho'), hang(nutMua('Thường', IK.GIA.doThuong, () => { if (!Sv.tra(IK.GIA.doThuong)) return false; Sv.themDo(it.id, 0); }), nutMua('Quý', IK.GIA.doQuy, () => { if (!Sv.tra(IK.GIA.doQuy)) return false; Sv.themDo(it.id, 1); }))))),
  ]);
};

// ---------- Đình Làng ----------
MAN.ruong = () => dat('Rương đồ', [hang(nut('Tủ Đồ', () => UI.mo('tuDo')), nut('Hồn và vũ khí mang theo', () => UI.mo('mangTheo')), nut('Xếp chuỗi', () => UI.mo('xepChuoi')))], { hop: 'nho' });
MAN.mangTheo = () => {
  const b = Sv.chuanBo();
  dat('Mang theo ải sau', [el('div', 'bo', ...[0, 1].map((i) => { const h = IK.hon(b.hon[i]), v = IK.vk(b.vk[h.id]); return el('div', 'oHon', the({ fn: () => UI.mo('chonHon', { i }), mau: h.mau }, hinhHon(h), el('b', '', h.ten)), the({ fn: () => UI.mo('chonVk', { hon: h.id }) }, hinhVk(v), el('b', '', v.ten), IK.nhanBac(v))); }),
    ...['phu', 'ao', 'bua'].map((n) => { const it = IK.item(b[n]); return the({ fn: () => UI.mo('chonDo', { nhom: n }) }, hinhDo(it), el('b', '', it.ten + tenHiem(b.hiem[n]))); }))]);
};
MAN.hangNuoc = () => {
  const d = D(), t = d.tram;
  dat('Bà Hàng Nước', [
    IK.chanDungLang('hangNuoc', 'Bà Hàng Nước'),
    p(`"Uống bát chè xanh rồi hãy đi, cháu." Bình máu đang mang: ${d.binh}/2.`, 'giua'),
    hang(nutMua('Bình máu (hồi 45%)', IK.GIA.binh, () => { if (d.binh >= 2 || !Sv.traHon(IK.GIA.binh)) return false; d.binh++; }, { hon: true, tat: d.binh >= 2 }),
      nutMua('Một cuốn sách ngẫu nhiên', IK.GIA.cuon, () => {
        const ds = IK.BUFF.filter((b) => (d.sach[b.id] || 0) < 3 && b.tuAi <= Sv.soAi() + 1 && (!b.an || d.moSach[b.id]));
        if (t.hang.sachHet || !ds.length || !Sv.traHon(IK.GIA.cuon)) return false;
        const b = IK.chon(ds); d.sach[b.id] = (d.sach[b.id] || 0) + 1; t.hang.sachHet = true; UI.thongBao(`${b.ten} cấp ${d.sach[b.id]}`);
      }, { hon: true, tat: t.hang.sachHet })),
  ], { hop: 'nho' });
};
MAN.laiBuon = () => {
  const d = D(), h = d.tram.hang;
  dat('Lái Buôn', [
    IK.chanDungLang('laiBuon', 'Lái Buôn'),
    p('"Hàng mới về, mỗi làng một khác."', 'giua'),
    luoi(...h.vk.map((id) => { const v = IK.vk(id); return the({}, hinhVk(v), el('b', '', v.ten), IK.nhanBac(v), p(v.mo, 'nho'), d.vk[id] ? chu('đã có', 'mo') : nutMua('Mua', IK.GIA.vuKhi, () => { if (d.vk[id] || !Sv.tra(IK.GIA.vuKhi)) return false; Sv.coVk(id); })); }),
      ...h.do.map((m) => { const it = IK.item(m.id), gia = m.hiem ? IK.GIA.doQuy : IK.GIA.doThuong; return the({}, hinhDo(it), el('b', '', it.ten + tenHiem(m.hiem)), p(moPhat(it), 'nho'), m.het ? chu('đã mua', 'mo') : nutMua('Mua', gia, () => { if (m.het || !Sv.tra(gia)) return false; m.het = true; Sv.themDo(m.id, m.hiem); })); })),
  ]);
};
MAN.thoRen = () => {
  const d = D();
  dat('Thợ Rèn', [
    IK.chanDungLang('thoRen', 'Thợ Rèn'),
    p('Chọn vũ khí để nâng cấp hoặc đập sao.', 'giua mo'),
    luoi(...IK.VK.filter((v) => d.vk[v.id]).map((v) => the({ fn: () => UI.mo('vuKhi', { id: v.id }) }, hinhVk(v), el('b', '', v.ten), IK.nhanBac(v), chu(`cấp ${d.vk[v.id].cap} · ${'★'.repeat(d.vk[v.id].sao)}`, 'nho mo')))),
    hang(nut('Thay đồ mặc', () => UI.mo('tuDo'))),
  ]);
};
MAN.ongDo = () => {
  const d = D();
  dat('Ông Đồ', [
    IK.chanDungLang('ongDo', 'Ông Đồ'),
    p('"Đá khảm cho nét chữ thêm sức. Muốn khảm, chọn vũ khí bên dưới."', 'giua'),
    hang(...['H', 'T', 'L', 'D', 'phong', 'tho', 'kim', 'moc'].map((k) => nutMua(`Mua ${IK.DA[k].ten} (có ${d.da[k] || 0})`, IK.GIA.da, () => { if (!Sv.traHon(IK.GIA.da)) return false; d.da[k] = (d.da[k] || 0) + 1; }, { hon: true }))),
    luoi(...IK.VK.filter((v) => d.vk[v.id]).map((v) => the({ fn: () => UI.mo('vuKhi', { id: v.id }) }, hinhVk(v), el('b', '', v.ten), IK.nhanBac(v), chu(d.vk[v.id].da.map((k) => IK.DA[k].ten).join(', ') || 'chưa khảm', 'nho mo')))),
    hang(nut('Ghép đồ cùng loại', () => UI.mo('tuDo'))),
  ]);
};
MAN.mieuHon = () => MAN.honDai();
MAN.cong = () => {
  const d = D();
  dat('Chọn cửa đi tiếp', [
    d.luot ? cacCua(true) : p('Lượt đã hết.', 'giua mo'),
    hang(nut('Xem đường đi', () => UI.mo('banDo')), nut('Về nhà', () => IK.Game.veNha())),
  ]);
};
// ---------- kết quả, tạm dừng, cài đặt ----------
MAN.ketQua = (r) => {
  dat(r.thang ? 'Trang sách liền lại' : 'Mực đã nuốt mất bạn', [
    p(r.thang ? r.ai.thang : `Ngã ở ${r.ai.ten}, map ${r.map}. Lượt này kết thúc.`, 'giua'),
    r.thang && r.xongLuot ? p('Hạ đủ 5 trùm! Lượt này kết thúc, lượt sau đi lại từ chặng 1.', 'giua vang') : null,
    r.thang ? null : p('Đã mất: sách, cấp và sao vũ khí, đá, nguyên liệu, bình máu. Còn lại: linh thể, đồ đã mở, nguyền hồn và xu.', 'nho mo giua'),
    p(`Hạ ${r.ha} quái · ${r.hon} nguyền hồn · Giấy Dó ${r.mat.giayDo} · Đồng Đỏ ${r.mat.dongDo} · Mực Tàu ${r.mat.mucTau}${r.thang ? '' : ' (đã mất)'}`, 'giua'),
    r.thuong?.length ? el('div', 'giua', ...r.thuong.map((s) => p(s, 'vang'))) : null,
    r.thang && !r.xongLuot ? p('Chọn cửa đi tiếp', 'giua') : null,
    r.thang && !r.xongLuot ? cacCua(true) : null,
    hang(r.thang && !r.xongLuot ? nut('Ghé Đình Làng', () => IK.Game.vaoDinh()) : nut('Lượt mới', () => { IK.Game.veNha(); UI.mo('banDo'); }, { lop: 'chinh' }), nut('Về nhà', () => IK.Game.veNha())),
  ], { quayLai: false });
};
MAN.tamDung = () => {
  const tran = IK.Game.canh === 'tran';
  dat('Tạm dừng', [
    hang(nut('Chơi tiếp', () => UI.dong(), { lop: 'chinh' }), nut('Cài đặt', () => UI.mo('caiDat')), tran ? nut('Xem chuỗi', () => UI.mo('xemChuoi')) : null),
    hang(nut(tran ? 'Bỏ lượt, về nhà' : 'Về nhà', () => { if (!tran) return IK.Game.veNha(); UI.hoi('Bỏ lượt này?', 'Mất sách, cấp và sao vũ khí, đá, nguyên liệu, bình máu. Năng lượng không được hoàn.', 'Bỏ lượt', 'Ở lại', () => IK.Game.veNha(), () => { UI.man = null; UI.mo('tamDung'); }); })),
    matchMedia('(pointer:coarse)').matches ? null : p(`Phím: A D chạy · W S leo · Space nhảy · J đánh · L né · U I chiêu · O đổi hồn · E tương tác · R bình máu${IK.THU ? ' · M thử mực mạnh' : ''}`, 'nho mo giua'), // điện thoại không có bàn phím
    p('Vũ khí có thế: chạy + đánh · lên + đánh · xuống + đánh · giữ đánh rồi thả · né rồi đánh · nhảy rồi đánh (xem ở trang vũ khí)', 'nho mo giua'),
  ], { hop: 'nho', vi: false });
};
MAN.xemChuoi = () => dat('Chuỗi đang mang', [el('div', 'chuoi', ...IK.Chuoi.o().map((x, i) => el('div', 'the oChuoi', chu(`Ô ${i + 1}`, 'nho mo'), el('b', '', x.ten), i === 0 ? p(moPhat(x), 'nho') : bangNhan(x.luat))))], { vi: false });
MAN.caiDat = () => {
  const d = D(), c = d.cai;
  const bat = (ten, k) => nut(`${ten}: ${c[k] ? 'bật' : 'tắt'}`, () => { c[k] = !c[k]; Sv.ghi(); UI.veLai(); });
  const muc = (ten, k, ds) => nut(`${ten}: ${ds.find((x) => x[0] === c[k])?.[1] ?? c[k]}`, () => { const i = ds.findIndex((x) => x[0] === c[k]); c[k] = ds[(i + 1) % ds.length][0]; Sv.ghi(); IK.Am.mo(); UI.veLai(); });
  // điện thoại: bật toàn màn hình thì giấu được thanh địa chỉ, khóa luôn ngang (iPhone không cho, dùng "Thêm vào màn hình chính")
  const toanMan = () => (document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen().then(() => screen.orientation?.lock?.('landscape'))).catch(() => {}).then(() => { if (UI.man === 'caiDat') UI.veLai(); });
  dat('Cài đặt', [
    hang(bat('Hiệu ứng', 'hieuUng'), bat('Rung', 'rung'), bat('Hoạt cảnh chiêu', 'hoatCanh'), muc('Số sát thương', 'coSo', [[0, 'tắt'], [1, 'vừa'], [1.35, 'to']]), muc('Nhạc', 'nhac', [[0, 'tắt'], [0.25, 'nhỏ'], [0.5, 'vừa'], [1, 'to']]), muc('Tiếng', 'tieng', [[0, 'tắt'], [0.4, 'nhỏ'], [0.8, 'vừa'], [1, 'to']]),
      document.fullscreenEnabled ? nut(`Toàn màn hình: ${document.fullscreenElement ? 'bật' : 'tắt'}`, toanMan) : null),
    IK.THU ? el('h3', '', 'Thử nghiệm') : null,
    IK.THU && hang(nut('+500 xu (thử)', () => { Sv.themXu(500); UI.veLai(); }), nut('+500 nguyền hồn (thử)', () => { d.hon += 500; Sv.ghi(); UI.veLai(); }), nut('Mở mọi hồn và vũ khí (thử)', () => { window.thu.moHet(); UI.veLai(); }), nut('Mở cả 3 mức (thử)', () => { d.theoMuc[0] = [...new Set([...(d.theoMuc[0] || []), IK.CUOI[0]])]; d.theoMuc[1] = [...new Set([...(d.theoMuc[1] || []), IK.CUOI[0]])]; if (d.muc < 2) d.daQua = [...new Set([...d.daQua, IK.CUOI[0]])]; Sv.ghi(); UI.thongBao('Đã mở mức Vừa và Khó'); })),
    hang(nut('Xem lại hướng dẫn', () => { d.huongDan = false; IK.Game.huongDanBuoc = 0; Sv.ghi(); UI.thongBao('Sẽ hiện lại khi vào ải'); }),
      nut('Xóa tiến trình', () => UI.hoi('Xóa toàn bộ tiến trình?', 'Không lấy lại được.', 'Xóa hết', 'Thôi', () => { Sv.xoa(); IK.Game.veNha(); IK.OCASO?.dongBo(); },() => { UI.man = null; UI.mo('caiDat'); }))),
    p('Hiệu ứng pixel dùng bộ pixelfx (giấy phép MIT, xem pixelfx/LICENSE). Hình, bản đồ, âm thanh và nhạc còn lại tự tạo bằng mã.', 'nho mo giua'),
  ], { vi: false });
};

// cho js/them.js dùng chung khung bảng
UI.cong = { dat, el, p, chu, nut, hang, luoi, the, hinh, nutMua };
UI.MAN = MAN;

// mở đầu
addEventListener('load', () => { UI.mo('nha'); IK.Am.choiNhac('danBau', 1); });
})();
