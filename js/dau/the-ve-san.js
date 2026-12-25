// Mười nền bàn đấu pixel cho màn ngang. Vẽ ở cao 270, rộng tùy tỉ lệ màn hình (360 → 640).
// Không dùng ảnh hay thư viện: chỉ fillRect. veSan(g, ma, W) vẽ nền; veHat(g, ma, W, t) vẽ hạt bay.
export const CAO = 270;
export const SAN = [
  ['thiendinh', 'Thiên Đình', 'trung'], ['bantron', 'Đại Sảnh Bàn Tròn', 'anh'], ['anhdao', 'Đền Anh Đào', 'nhat'],
  ['hanok', 'Cung Đình Hàn', 'han'], ['vuonhong', 'Lâu Đài Hoa Hồng', 'phap'], ['bencang', 'Bến Cảng Đêm', 'nghe'],
  ['nuilua', 'Miệng Núi Lửa', null], ['longcung', 'Long Cung', null], ['nuituyet', 'Đỉnh Tuyết', null], ['rungtrang', 'Rừng Trăng', null],
].map(([ma, ten, bo]) => ({ ma, ten, bo }));

const CHAN = 84; // đường chân trời
let g;
const R = (c, x, y, w, h) => { g.fillStyle = c; g.fillRect(Math.round(x), Math.round(y), Math.max(1, Math.round(w)), Math.max(1, Math.round(h))); };
const E = (c, cx, cy, rx, ry) => { for (let y = Math.floor(cy - ry); y <= cy + ry; y++) { const d = 1 - ((y - cy) / ry) ** 2; if (d >= 0) { const w = rx * Math.sqrt(d); R(c, cx - w, y, 2 * w, 1); } } };
const P = (c, ds) => { const ys = ds.map((d) => d[1]); for (let y = Math.floor(Math.min(...ys)); y <= Math.max(...ys); y++) { const xs = []; ds.forEach(([x0, y0], i) => { const [x1, y1] = ds[(i + 1) % ds.length]; if ((y0 <= y && y1 > y) || (y1 <= y && y0 > y)) xs.push(x0 + (y - y0) / (y1 - y0) * (x1 - x0)); }); xs.sort((a, b) => a - b); for (let i = 0; i + 1 < xs.length; i += 2) R(c, xs[i], y, xs[i + 1] - xs[i], 1); } };
const L = (c, x0, y0, x1, y1) => { const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0), 1); for (let i = 0; i <= n; i++) R(c, x0 + (x1 - x0) * i / n, y0 + (y1 - y0) * i / n, 1, 1); };
let hatGiong = 1;
const rnd = () => (hatGiong = (hatGiong * 16807) % 2147483647) / 2147483647;
// dải màu từ trên xuống, chỗ giáp nhau chấm xen kẽ
const dai = (W, y0, y1, mau) => { const h = (y1 - y0) / mau.length; mau.forEach((c, i) => R(c, 0, y0 + i * h, W, h + 1)); for (let i = 1; i < mau.length; i++) for (let k = 0; k < 4; k++) for (let x = (k % 2); x < W; x += 2) R(k < 2 ? mau[i] : mau[i - 1], x, y0 + i * h - 2 + k, 1, 1); };
const sao = (W, n, c, duoi = CHAN - 10) => { for (let i = 0; i < n; i++) { const x = rnd() * W, y = rnd() * duoi; R(c, x, y, 1, 1); if (i % 9 === 0) { R(c, x - 1, y, 3, 1); R(c, x, y - 1, 1, 3); } } };
const nui = (W, y, cao, rong, c, dinh) => { for (let x = -rong / 2; x < W + rong; x += rong * .72) { const h = cao * (.6 + rnd() * .4); P(c, [[x - rong / 2, y], [x, y - h], [x + rong / 2, y]]); if (dinh) P(dinh, [[x - rong * .12, y - h * .76], [x, y - h], [x + rong * .12, y - h * .76], [x + rong * .04, y - h * .8], [x - rong * .03, y - h * .7]]); } };
const may = (x, y, s, c) => { E(c, x, y, 18 * s, 6 * s); E(c, x - 13 * s, y + 2 * s, 11 * s, 4 * s); E(c, x + 14 * s, y + 2 * s, 12 * s, 4.5 * s); E(c, x + 3 * s, y - 4 * s, 10 * s, 5 * s); };
const trang = (x, y, r, c, quang) => { E(quang, x, y, r + 5, r + 5); E(c, x, y, r, r); E(quang, x - r * .3, y - r * .2, r * .2, r * .18); E(quang, x + r * .35, y + r * .3, r * .14, r * .12); };
// sàn nhìn phối cảnh: nền, mạch ngang dày dần và mạch dọc tụ về giữa chân trời
const san = (W, mau, mach, dungDoc = true) => {
  dai(W, CHAN, CAO, mau);
  for (let i = 1, y = CHAN; y < CAO; i++) { y += 3 + i * 2.2; if (y < CAO) R(mach, 0, y, W, 1); }
  if (dungDoc) for (let k = -14; k <= 14; k++) L(mach, W / 2 + k * 14, CHAN, W / 2 + k * 62, CAO);
};
// vòng trận giữa bàn
const vongTran = (W, c1, c2) => { const x = W / 2, y = 176; for (const [rx, ry, c] of [[118, 58, c1], [112, 55, c1], [84, 41, c2], [38, 19, c1]]) for (let a = 0; a < 6.29; a += .008) R(c, x + Math.cos(a) * rx, y + Math.sin(a) * ry, 1, 1); for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4; P(c2, [[x + Math.cos(a) * 98, y + Math.sin(a) * 48 - 3], [x + Math.cos(a) * 98 + 4, y + Math.sin(a) * 48], [x + Math.cos(a) * 98, y + Math.sin(a) * 48 + 3], [x + Math.cos(a) * 98 - 4, y + Math.sin(a) * 48]]); } };
const haiBen = (W, f) => { f(22, 1); f(W - 22, -1); };
const longDen = (x, y, c, v) => { R(v, x, y - 12, 1, 6); R(v, x - 4, y - 7, 9, 2); E(c, x, y + 1, 8, 7); R(v, x - 4, y + 7, 9, 2); R(v, x, y + 9, 1, 6); R(v, x - 3, y - 4, 1, 10); R(v, x + 3, y - 4, 1, 10); };
const cot = (x, c, sang, toi, vien) => { R(toi, x - 10, 26, 21, CAO - 26); R(c, x - 8, 26, 17, CAO - 26); R(sang, x - 5, 26, 3, CAO - 26); for (const y of [30, 46, 232, 248]) { R(vien, x - 11, y, 23, 5); R(toi, x - 11, y + 5, 23, 1); } };

const VE = {
  thiendinh(W) {
    dai(W, 0, CHAN, ['#2c1848', '#5a2458', '#a83c50', '#e07848', '#f8b860']); sao(W, 50, '#ffe8b0', 40); trang(W * .5, 46, 20, '#ffe8a0', '#f8c870');
    for (let x = 30; x < W; x += 92) { const y = 56 + (x % 3) * 5; R('#5a1418', x - 17, y, 35, 14); for (let i = -12; i <= 12; i += 8) R('#ffd978', x + i, y + 4, 3, 8); P('#c0342c', [[x - 30, y + 1], [x - 16, y - 9], [x + 16, y - 9], [x + 30, y + 1]]); P('#ffd978', [[x - 9, y - 9], [x, y - 17], [x + 9, y - 9]]); }
    for (let x = 0; x < W + 30; x += 34) may(x, CHAN - 2 + rnd() * 5, 1 + rnd() * .5, '#f8e0c8'); for (let x = 16; x < W + 30; x += 44) may(x, CHAN + 8, .9, '#f0c8b8');
    san(W, ['#3c7868', '#306458', '#285448', '#20443c', '#18362f'], '#4c8c78'); R('#ffd978', 0, CHAN + 12, W, 2); R('#c0342c', 0, CHAN + 14, W, 4);
    P('#6c1c20', [[W / 2 - 26, CHAN + 18], [W / 2 + 26, CHAN + 18], [W / 2 + 70, CAO], [W / 2 - 70, CAO]]); for (const s of [-1, 1]) L('#ffd978', W / 2 + s * 26, CHAN + 18, W / 2 + s * 70, CAO);
    vongTran(W, '#ffd978', '#f8a850'); haiBen(W, (x) => { cot(x, '#a82820', '#e05038', '#601014', '#ffd978'); longDen(x + (x < W / 2 ? 24 : -24), 52, '#e83828', '#ffd978'); });
  },
  bantron(W) {
    R('#2a2c40', 0, 0, W, CHAN); for (let y = 0; y < CHAN; y += 11) { R('#1c1e30', 0, y, W, 1); for (let x = (y / 11 % 2) * 12; x < W; x += 24) R('#1c1e30', x, y, 1, 11); }
    for (let x = W / 2 % 96; x < W; x += 96) { E('#101830', x, 30, 16, 16); R('#101830', x - 16, 30, 33, 34); for (let i = 0; i < 9; i++) R('#e8eefc', x - 12 + rnd() * 24, 20 + rnd() * 34, 1, 1); R('#4c5070', x, 14, 1, 50); R('#4c5070', x - 16, 40, 33, 1); R('#5c6080', x - 19, 64, 39, 4); }
    for (let x = W / 2 % 96 - 48; x < W + 20; x += 96) { R('#ffd978', x - 12, 8, 25, 3); P('#2f5fc0', [[x - 10, 11], [x + 11, 11], [x + 11, 62], [x, 54], [x - 10, 62]]); P('#ffd978', [[x - 6, 30], [x - 6, 22], [x - 3, 27], [x, 20], [x + 3, 27], [x + 7, 22], [x + 7, 30]]); R('#e8eefc', x - 10, 40, 21, 2); }
    san(W, ['#6c6878', '#5c5868', '#4c4858', '#403c4c', '#343040'], '#2c2838'); R('#8c8898', 0, CHAN, W, 3); R('#1c1e30', 0, CHAN + 3, W, 3);
    E('#7c5430', W / 2, 176, 124, 62); E('#946838', W / 2, 174, 118, 58); vongTran(W, '#e8c068', '#2f5fc0');
    haiBen(W, (x) => { cot(x, '#585468', '#8c8898', '#302c40', '#7c7888'); R('#3c2814', x + (x < W / 2 ? 18 : -22), 56, 4, 22); E('#ff8020', x + (x < W / 2 ? 20 : -20), 50, 6, 8); E('#ffe060', x + (x < W / 2 ? 20 : -20), 52, 3, 5); });
  },
  anhdao(W) {
    dai(W, 0, CHAN, ['#1c1440', '#34205c', '#603878', '#a85890', '#e890a8']); sao(W, 70, '#ffe0ea'); trang(W * .5, 40, 24, '#fff0f4', '#c888b8');
    nui(W, CHAN, 40, 150, '#46306c', '#f0d8f0'); nui(W, CHAN, 20, 90, '#302050');
    const x = W / 2; R('#c02838', x - 40, 36, 7, 50); R('#c02838', x + 34, 36, 7, 50); R('#e04050', x - 46, 44, 93, 5); P('#801828', [[x - 58, 30], [x + 59, 30], [x + 52, 39], [x - 51, 39]]); R('#20102c', x - 58, 28, 117, 3);
    san(W, ['#6c5470', '#5c4664', '#4c3a58', '#40304c', '#342840'], '#7c6080', false);
    P('#8c7488', [[W / 2 - 18, CHAN], [W / 2 + 18, CHAN], [W / 2 + 96, CAO], [W / 2 - 96, CAO]]); for (let i = 1, y = CHAN; y < CAO; i++) { y += 3 + i * 2; R('#6c5470', W / 2 - 18 - (y - CHAN) * .42, y, 36 + (y - CHAN) * .84, 1); }
    for (let i = 0; i < 260; i++) R(i % 2 ? '#ffb0c8' : '#e87898', rnd() * W, CHAN + 4 + rnd() * (CAO - CHAN), 2, 1);
    vongTran(W, '#ffd0e0', '#e0709a');
    haiBen(W, (x, s) => { P('#3c2030', [[x - 8, CAO], [x - 3, 120], [x - 9 * s, 40], [x + 5 * s, 40], [x + 6, 120], [x + 10, CAO]]); for (let i = 0; i < 34; i++) E(['#f8a8c4', '#e87ca4', '#ffd0e0'][i % 3], x + s * (rnd() * 66 - 24), 8 + rnd() * 62, 7 + rnd() * 9, 6 + rnd() * 6); longDen(x + 26 * s, 92, '#ffe0a0', '#80283c'); });
  },
  hanok(W) {
    dai(W, 0, CHAN, ['#2c7890', '#4ca0a8', '#80c8b8', '#b8e8c8', '#f0f8d8']); may(W * .2, 22, .9, '#f8fff0'); may(W * .76, 32, 1.1, '#f8fff0');
    nui(W, CHAN, 48, 170, '#4c8c78'); nui(W, CHAN, 30, 110, '#356c60');
    for (let x = W / 2 % 130; x < W + 60; x += 130) { R('#8c3830', x - 40, 62, 81, 22); for (let i = -36; i <= 30; i += 16) R('#f0e8c8', x + i, 66, 10, 18); R('#2aa884', x - 42, 58, 85, 5); P('#283838', [[x - 62, 58], [x - 38, 40], [x + 39, 40], [x + 63, 58], [x + 48, 55], [x - 47, 55]]); R('#d8fff0', x - 38, 39, 77, 2); for (let i = -40; i <= 40; i += 7) L('#4c6060', x + i, 42, x + i * 1.2, 54); }
    san(W, ['#b8884c', '#a47840', '#906834', '#7c582c', '#684824'], '#5c3c1c'); R('#2aa884', 0, CHAN, W, 4); for (let x = 0; x < W; x += 12) { R('#c84838', x, CHAN + 4, 6, 4); R('#f0c850', x + 6, CHAN + 4, 6, 4); }
    vongTran(W, '#d8fff0', '#1c8468');
    haiBen(W, (x, s) => { R('#5c3820', x - 4, 40, 9, CAO - 40); for (let i = 0; i < 6; i++) { const y = 26 + i * 17, dx = s * (i % 2 ? 14 : -2); E('#14483c', x + dx, y + 3, 24, 8); E('#2c705c', x + dx, y, 22, 7); } });
  },
  vuonhong(W) {
    dai(W, 0, CHAN, ['#140c30', '#241650', '#3c2470', '#5c3890', '#8c5cb0']); sao(W, 100, '#eee0ff'); trang(W * .26, 30, 14, '#fff8e0', '#6c50a0');
    const x = W / 2; R('#2c1a52', x - 70, 52, 141, 32); for (const [dx, h] of [[-70, 52], [-36, 66], [0, 80], [36, 66], [70, 52]]) { R('#342060', x + dx - 9, CHAN - h, 19, h); P('#8a5cd0', [[x + dx - 13, CHAN - h], [x + dx, CHAN - h - 20], [x + dx + 13, CHAN - h]]); R('#ffe080', x + dx - 2, CHAN - h + 9, 4, 6); R('#ffe080', x + dx - 2, CHAN - h + 24, 4, 6); }
    for (let i = 0; i < W; i += 15) E('#1c3c30', i, CHAN + 1, 11, 7);
    san(W, ['#346048', '#2c5240', '#244438', '#1c3830', '#162c28'], '#3c6c50', false);
    for (let i = 0; i < 420; i++) R('#4c7c58', rnd() * W, CHAN + 8 + rnd() * (CAO - CHAN), 1, 2);
    E('#54486c', W / 2, 176, 124, 62); E('#685a84', W / 2, 174, 118, 58); vongTran(W, '#eee0ff', '#d84870');
    haiBen(W, (x, s) => { for (let i = 0; i < 40; i++) E(i % 2 ? '#1c4434' : '#245440', x + s * (rnd() * 42 - 20), 110 + rnd() * 160, 10, 9); for (let i = 0; i < 22; i++) { const rx = x + s * (rnd() * 40 - 16), ry = 108 + rnd() * 150; E('#c82c50', rx, ry, 4, 4); E('#f06080', rx, ry, 2, 2); R('#801830', rx, ry, 1, 1); } R('#181020', x - 2, 46, 4, 66); E('#ffe890', x, 42, 7, 8); R('#181020', x - 7, 32, 15, 3); });
  },
  bencang(W) {
    dai(W, 0, CHAN, ['#080c24', '#101838', '#1c2850', '#2c4068', '#486088']); sao(W, 90, '#ffe9a8'); trang(W * .68, 26, 13, '#fff4d0', '#38507c');
    R('#14284c', 0, 66, W, CHAN - 66); for (let i = 0; i < 70; i++) R('#486088', rnd() * W, 68 + rnd() * 16, 6, 1);
    for (let x = W / 2 % 150 - 20; x < W + 40; x += 150) { P('#0c0c18', [[x - 30, 62], [x + 34, 62], [x + 22, 76], [x - 20, 76]]); R('#0c0c18', x - 8, 14, 2, 50); R('#0c0c18', x + 14, 24, 2, 40); P('#c8c0a8', [[x - 6, 18], [x + 11, 46], [x - 6, 46]]); P('#a8a090', [[x + 16, 28], [x + 29, 52], [x + 16, 52]]); R('#ffd060', x - 12, 66, 3, 3); R('#ffd060', x + 10, 66, 3, 3); }
    P('#e8e0c8', [[W * .14 - 7, 66], [W * .14 - 4, 24], [W * .14 + 4, 24], [W * .14 + 7, 66]]); R('#c04030', W * .14 - 6, 40, 13, 8); R('#ffe060', W * .14 - 4, 17, 9, 7); P('#384878', [[W * .14 - 6, 18], [W * .14 + 1, 9], [W * .14 + 8, 18]]);
    san(W, ['#7c5838', '#6c4c30', '#5c4028', '#4c3420', '#3c2818'], '#2c1c10', false); for (let k = -16; k <= 16; k++) L('#2c1c10', W / 2 + k * 18, CHAN, W / 2 + k * 40, CAO); R('#b8902c', 0, CHAN, W, 3); for (let x = 8; x < W; x += 34) { R('#2c1c10', x, CHAN - 7, 6, 12); R('#8c6c44', x, CHAN - 7, 6, 2); }
    vongTran(W, '#ffe9a8', '#b8902c'); for (let a = 0; a < 6.28; a += Math.PI / 4) L('#b8902c', W / 2, 176, W / 2 + Math.cos(a) * 36, 176 + Math.sin(a) * 18);
    haiBen(W, (x, s) => { for (const [dx, y] of [[0, 224], [18, 244], [-4, 254]]) { E('#3c2414', x + s * dx, y + 16, 13, 5); R('#8c5c30', x + s * dx - 13, y, 27, 17); E('#a87444', x + s * dx, y, 13, 5); for (const d of [3, 13]) R('#3c3c48', x + s * dx - 13, y + d, 27, 2); } R('#241810', x - 3, 60, 7, 160); longDen(x + 14 * s, 76, '#ffc850', '#241810'); });
  },
  nuilua(W) {
    dai(W, 0, CHAN, ['#1c0810', '#3c1014', '#6c1c14', '#b84018', '#f08020']); nui(W, CHAN, 56, 160, '#2c1014'); const x = W / 2; P('#3c181c', [[x - 110, CHAN], [x - 26, 18], [x + 26, 18], [x + 110, CHAN]]); E('#ff9020', x, 19, 26, 5); E('#ffe060', x, 19, 16, 3); for (const d of [-14, 4, 18]) P('#ff6010', [[x + d, 20], [x + d + 6, 20], [x + d * 2.4 + 4, CHAN], [x + d * 2.4 - 2, CHAN]]);
    for (let i = 0; i < 26; i++) E(i % 2 ? '#4c2c30' : '#342024', x + rnd() * 90 - 45, rnd() * 16, 9 + rnd() * 9, 5 + rnd() * 4);
    san(W, ['#4c3438', '#40282c', '#342024', '#2a181c', '#201014'], '#201014', false);
    for (let i = 0; i < 46; i++) { let px = rnd() * W, py = CHAN + 8 + rnd() * (CAO - CHAN - 10); for (let k = 0; k < 4; k++) { const nx = px + rnd() * 22 - 11, ny = py + rnd() * 9 - 2; L(k % 2 ? '#ff7018' : '#c83810', px, py, nx, ny); px = nx; py = ny; } }
    E('#201014', W / 2, 176, 124, 62); E('#342428', W / 2, 174, 118, 58); vongTran(W, '#ff8020', '#ffd040');
    haiBen(W, (x) => { for (const [dx, y, h] of [[-10, CAO, 190], [12, CAO, 120], [0, CAO, 90]]) { P('#140a0c', [[x + dx - 16, y], [x + dx, y - h], [x + dx + 16, y]]); L('#ff6010', x + dx, y - h + 8, x + dx - 6, y - h * .4); } });
  },
  longcung(W) {
    dai(W, 0, CHAN, ['#04203c', '#083458', '#104c74', '#1c6c90', '#30909c']); for (let i = 0; i < 7; i++) { const x = rnd() * W; for (let k = 0; k < CHAN; k += 2) R('#30909c', x + k * .35, k, 3, 1); }
    const x = W / 2; R('#0c4058', x - 50, 54, 101, 30); for (const [dx, y, w] of [[0, 34, 52], [-48, 54, 30], [48, 54, 30]]) { P('#1c8c84', [[x + dx - w, y + 12], [x + dx - w * .5, y - 4], [x + dx + w * .5, y - 4], [x + dx + w, y + 12]]); R('#ffd978', x + dx - w * .5, y - 5, w, 2); } for (let i = -40; i <= 36; i += 19) R('#c84858', x + i, 56, 5, 28);
    san(W, ['#5c90a0', '#487c90', '#386880', '#2a546c', '#204058'], '#6ca0ac', false); for (let i = 0; i < 300; i++) R(i % 2 ? '#e8d8a8' : '#2a546c', rnd() * W, CHAN + 6 + rnd() * (CAO - CHAN), 2, 1);
    for (let i = 0; i < W; i += 46) { E('#f0b0c0', i + rnd() * 30, 240 + rnd() * 24, 4, 3); }
    vongTran(W, '#a0f0e0', '#ffd978');
    haiBen(W, (x, s) => { for (const [dx, c] of [[-12, '#e85878'], [6, '#f89048'], [18, '#a868d0']]) { const bx = x + s * dx; for (let i = 0; i < 7; i++) { const h = 30 + rnd() * 70, ex = bx + rnd() * 30 - 15; L(c, bx, CAO, ex, CAO - h); L(c, bx + 1, CAO, ex + 1, CAO - h); E(c, ex, CAO - h, 3, 3); } } for (let y = 40; y < 200; y += 3) { R('#2c8c58', x - 8 * s + Math.sin(y / 11) * 6, y, 4, 3); } });
  },
  nuituyet(W) {
    dai(W, 0, CHAN, ['#102048', '#1c3870', '#3c68a0', '#78a8cc', '#c8e4f0']); sao(W, 60, '#ffffff', 40);
    for (let k = 0; k < 3; k++) for (let x = 0; x < W; x++) { const y = 14 + k * 9 + Math.sin(x / 37 + k) * 7; if ((x + k) % 2 === 0) R(['#60f0c0', '#70d0f0', '#a890f0'][k], x, y, 1, 7); }
    nui(W, CHAN, 62, 150, '#54749c', '#f0f8ff'); nui(W, CHAN, 34, 100, '#7898bc', '#ffffff');
    san(W, ['#e8f4fc', '#d0e4f4', '#b8d0e8', '#a0bcd8', '#8ca8cc'], '#a8c4e0', false); for (let i = 0; i < 240; i++) R('#ffffff', rnd() * W, CHAN + 4 + rnd() * (CAO - CHAN), 2, 1);
    E('#6c94c0', W / 2, 176, 124, 62); E('#98c0e0', W / 2, 174, 118, 58); for (let i = 0; i < 22; i++) { const x = W / 2 + rnd() * 170 - 85, y = 144 + rnd() * 62; L('#d0ecfc', x, y, x + 6 + rnd() * 9, y - 3 - rnd() * 3); } vongTran(W, '#ffffff', '#3c68a0');
    haiBen(W, (x, s) => { for (const [dx, y, h] of [[-4, 250, 150], [20, 268, 100]]) { const bx = x + s * dx; R('#4c3428', bx - 3, y - 14, 7, 18); for (let i = 0; i < 4; i++) { const ty = y - 12 - i * h / 5, w = 24 - i * 4; P('#1c5058', [[bx - w, ty], [bx, ty - h / 3], [bx + w, ty]]); P('#f0f8ff', [[bx - w * .5, ty - h / 6], [bx, ty - h / 3], [bx + w * .5, ty - h / 6]]); } } });
  },
  rungtrang(W) {
    dai(W, 0, CHAN, ['#061420', '#0a2430', '#103840', '#1c5050', '#2c6c60']); sao(W, 70, '#d8fff0', 50); trang(W * .5, 34, 22, '#f0ffe8', '#3c7868');
    for (let x = 4; x < W; x += 17) { const h = 26 + rnd() * 30; R('#0a2028', x - 1, CHAN - h, 3, h); E('#0c2c30', x, CHAN - h, 11, 15); }
    san(W, ['#2c5440', '#244838', '#1c3c30', '#16302a', '#102624'], '#346048', false); for (let i = 0; i < 520; i++) R(i % 7 ? '#44785c' : '#a0e8c0', rnd() * W, CHAN + 4 + rnd() * (CAO - CHAN), 1, 2);
    E('#2c4440', W / 2, 176, 124, 62); E('#3c5850', W / 2, 174, 118, 58); vongTran(W, '#a0ffd0', '#f0e890');
    haiBen(W, (x, s) => { P('#1c140c', [[x - 22, CAO], [x - 9, 180], [x - 10, 0], [x + 10, 0], [x + 9, 180], [x + 24, CAO]]); R('#342414', x - 3, 0, 3, 230); for (let i = 0; i < 16; i++) E(i % 2 ? '#0c302c' : '#144038', x + s * (rnd() * 54 - 18), rnd() * 48, 12, 9); for (let i = 0; i < 4; i++) { const mx = x + s * (8 + rnd() * 20), my = 220 + rnd() * 44; R('#e8e0c8', mx - 1, my, 3, 6); E(i % 2 ? '#e85848' : '#60d8e8', mx, my, 6, 3); R('#ffffff', mx - 2, my - 1, 2, 1); } });
  },
};

export function veSan(ngu, ma, W) {
  g = ngu; hatGiong = 7 + SAN.findIndex((s) => s.ma === ma) * 97;
  (VE[ma] || VE.thiendinh)(W);
  // phủ tối nhẹ vùng đặt bài cho quân dễ nhìn
  g.fillStyle = 'rgba(8,6,16,0.22)'; g.fillRect(0, CHAN, W, CAO - CHAN);
}

// hạt bay: [màu 1, màu 2, hướng rơi (+) hay bay lên (-), tốc độ]
const HAT = {
  thiendinh: ['#ffe8a0', '#ffffff', -1, 2], bantron: ['#ffb840', '#ffe890', -1, 2], anhdao: ['#ffb8d0', '#f088b0', 1, 3],
  hanok: ['#ffffff', '#f8d8e0', 1, 2], vuonhong: ['#f06890', '#eee0ff', 1, 2], bencang: ['#ffd060', '#a8c8f0', -1, 1],
  nuilua: ['#ff8020', '#ffd040', -1, 4], longcung: ['#d8fcff', '#80d8e8', -1, 3], nuituyet: ['#ffffff', '#e0f0ff', 1, 3], rungtrang: ['#e8ff90', '#a0ffd0', -1, 1],
};
export function veHat(ngu, ma, W, t) {
  ngu.clearRect(0, 0, W, CAO);
  const [c1, c2, huong, nhanh] = HAT[ma] || HAT.thiendinh;
  for (let i = 0; i < 34; i++) {
    const x = ((i * 97.3 + Math.sin((t + i * 7) / 9) * 7) % W + W) % W;
    const y = ((i * 61.7 + huong * t * nhanh * (0.6 + (i % 4) * .2)) % CAO + CAO) % CAO;
    ngu.fillStyle = i % 2 ? c1 : c2;
    ngu.fillRect(Math.round(x), Math.round(y), i % 5 ? 1 : 2, i % 5 ? 1 : 2);
  }
}
