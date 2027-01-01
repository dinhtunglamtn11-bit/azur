// Hình cho chiến dịch và hiệu ứng đợt 2: chân dung đối thủ, huy hiệu cấp độ, khóa, trùm, đạn phép, 10 hiệu ứng mới (48x48, 6 khung).
import { layer, gieo, rnd, px, rect, ell, poly, line, sprite, veThe } from '../the-but.js';
import { vong } from './the-ve-chung.js';

export const HINH_MAN = [];
const them = (nhom, ma, ten, w, h, ve, khung = 1) => HINH_MAN.push({ nhom, ma, ten, w, h, ve, khung });
const xuat = (base, w, h) => {
  const cv = document.createElement('canvas'); cv.width = w; cv.height = h;
  const g = cv.getContext('2d');
  base.forEach((c, i) => { const x = i % 64, y = Math.floor(i / 64); if (c && x < w && y < h) { g.fillStyle = c; g.fillRect(x, y, 1, 1); } });
  return cv;
};
export function veMan(ma, t = 0) {
  const p = HINH_MAN.find((x) => x.ma === ma);
  if (!p) return null;
  const base = layer(); sprite(base, null, () => {}); gieo(91);
  p.ve(base, t % p.khung);
  return xuat(base, p.w, p.h);
}
const toi = '#14101c';
const sao = (x, y, r, c, tam = '#ffffff') => { line(x - r, y, x + r, y, c); line(x, y - r, x, y + r, c); px(x, y, tam); };
const quanh = (n, r, pha, f, cx = 24, cy = 24) => { for (let i = 0; i < n; i++) { const a = pha + i * Math.PI * 2 / n; f(cx + Math.cos(a) * r, cy + Math.sin(a) * r, a, i); } };

// chân dung đối thủ 34x34: cắt phần hình của một lá bất kì
export function veChanDung(tenLa, vien = '#ffd978') {
  const cv = document.createElement('canvas'); cv.width = 34; cv.height = 34; const g = cv.getContext('2d'), la = veThe(tenLa);
  g.fillStyle = toi; g.fillRect(0, 0, 34, 34); g.fillStyle = vien; g.fillRect(1, 1, 32, 32); g.fillStyle = toi; g.fillRect(2, 2, 30, 30);
  if (la) g.drawImage(la, 18, 18, 28, 28, 3, 3, 28, 28);
  return cv;
}

/* ---------- bản đồ màn 16x16 ---------- */
them('Bản đồ', 'khoa', 'Màn chưa mở', 16, 16, (b) => { sprite(b, toi, () => { vong(7.5, 5.5, 3.5, 4, '#a8a0c0', .02); rect(3, 7, 10, 7, '#786c98'); }); rect(4, 8, 8, 1, '#a8a0c0'); rect(7, 9, 2, 3, toi); });
them('Bản đồ', 'trum', 'Màn trùm', 16, 16, (b) => { sprite(b, toi, () => { poly([[2, 4], [5, 7], [7.5, 2], [10, 7], [13, 4], [12, 11], [3, 11]], '#ffc828'); rect(3, 11, 10, 3, '#d88818'); }); px(7, 5, '#fff4b0'); rect(4, 12, 8, 1, '#ffe890'); for (const x of [5, 7, 10]) px(x, 12, '#e03048'); });
them('Bản đồ', 'kiem', 'Vào trận', 16, 16, (b) => { sprite(b, toi, () => { line(3, 12, 12, 3, '#e8f0ff'); line(4, 12, 12, 4, '#a8b8d8'); line(12, 12, 3, 3, '#e8f0ff'); line(11, 12, 3, 4, '#a8b8d8'); line(2, 10, 5, 13, '#ffc828'); line(13, 10, 10, 13, '#ffc828'); }); });
them('Bản đồ', 'goiy', 'Gợi ý', 16, 16, (b) => { sprite(b, toi, () => { ell(7.5, 6, 4.5, 4.5, '#ffe060'); rect(6, 10, 4, 2, '#ffe060'); rect(6, 12, 4, 2, '#a8a0c0'); }); px(6, 4, '#ffffff'); px(5, 5, '#ffffff'); line(6, 7, 9, 7, '#d89020'); });
them('Bản đồ', 'loa', 'Bật tiếng', 16, 16, (b) => { sprite(b, toi, () => { rect(2, 6, 3, 4, '#c8d0e8'); poly([[5, 6], [9, 2], [9, 13], [5, 10]], '#ffffff'); line(11, 6, 11, 9, '#80d8ff'); line(13, 4, 13, 11, '#80d8ff'); }); });
them('Bản đồ', 'cam', 'Tắt tiếng', 16, 16, (b) => { sprite(b, toi, () => { rect(2, 6, 3, 4, '#787090'); poly([[5, 6], [9, 2], [9, 13], [5, 10]], '#a098b8'); line(11, 6, 14, 9, '#ff5066'); line(14, 6, 11, 9, '#ff5066'); }); });
them('Bản đồ', 'nhanh', 'Tốc độ', 16, 16, (b) => { sprite(b, toi, () => { poly([[2, 3], [8, 7.5], [2, 12]], '#70f0a0'); poly([[8, 3], [14, 7.5], [8, 12]], '#70f0a0'); }); });
them('Bản đồ', 'menu', 'Menu', 16, 16, (b) => { sprite(b, toi, () => { for (const y of [3, 7, 11]) rect(2, y, 12, 2, '#f4f0ff'); }); });
them('Bản đồ', 'nhacnen', 'Nhạc nền', 16, 16, (b) => { sprite(b, toi, () => { ell(4.5, 12, 2.5, 2, '#ff90c0'); ell(11.5, 10, 2.5, 2, '#ff90c0'); line(6, 12, 6, 3, '#ff90c0'); line(13, 10, 13, 2, '#ff90c0'); rect(6, 2, 8, 2, '#ffd0e4'); }); });
them('Bản đồ', 'thuvien', 'Thư viện thẻ', 16, 16, (b) => { sprite(b, toi, () => { rect(2, 4, 7, 10, '#5a3898'); rect(4, 3, 7, 10, '#2f8fc0'); rect(7, 2, 7, 10, '#f4e8c8'); }); rect(8, 3, 5, 5, '#e87038'); rect(8, 9, 5, 1, '#8c6c48'); rect(8, 11, 3, 1, '#8c6c48'); });
them('Bản đồ', 'lui', 'Hoàn tác', 16, 16, (b) => { sprite(b, toi, () => { rect(5, 4, 6, 2, '#ffd978'); rect(11, 5, 2, 7, '#ffd978'); rect(5, 11, 7, 2, '#ffd978'); poly([[6, 1], [6, 9], [1, 5]], '#ffd978'); }); });
them('Bản đồ', 'lat', 'Lật mặt sau', 16, 16, (b) => { sprite(b, toi, () => { vong(7.5, 7.5, 5.5, 5.5, '#80d8ff', .05); rect(9, 0, 6, 5, toi); poly([[9, 1], [14, 4], [9, 6]], '#80d8ff'); }); rect(6, 5, 4, 6, '#f4e8c8'); });
them('Bản đồ', 'phep', 'Phép đặt sẵn', 16, 16, (b) => { sprite(b, toi, () => { poly([[7.5, 1], [9.5, 5.5], [14, 7.5], [9.5, 9.5], [7.5, 14], [5.5, 9.5], [1, 7.5], [5.5, 5.5]], '#b088ff'); }); ell(7.5, 7.5, 1.6, 1.6, '#ffffff'); });
them('Bản đồ', 'quan', 'Đơn vị', 16, 16, (b) => { sprite(b, toi, () => { ell(7.5, 5, 3, 3, '#ffd8a8'); poly([[2, 14], [3.5, 9], [11.5, 9], [13, 14]], '#d85040'); }); });
them('Bản đồ', 'rut', 'Chồng rút', 16, 16, (b) => { sprite(b, toi, () => { rect(2, 2, 8, 11, '#2c6c90'); rect(5, 3, 8, 11, '#48b0d8'); }); rect(7, 5, 4, 7, '#a8e4f8'); });
them('Bản đồ', 'bo', 'Chồng bỏ', 16, 16, (b) => { sprite(b, toi, () => { rect(3, 5, 10, 9, '#8890a8'); rect(2, 3, 12, 2, '#c8d0e0'); rect(6, 1, 4, 2, '#c8d0e0'); }); for (const x of [5, 8, 11]) line(x, 7, x, 12, '#586078'); });
them('Bản đồ', 'goi', 'Quân triệu hồi', 16, 16, (b) => { sprite(b, toi, () => { vong(7.5, 11, 6, 2.6, '#c080ff', .05); poly([[7.5, 1], [11, 9], [4, 9]], '#80f0c0'); }); });
// huy hiệu cấp độ: khiên với 1-5 vạch, màu nóng dần
['#58a868', '#4888d8', '#d8a020', '#d85028', '#a030c0'].forEach((c, i) => them('Bản đồ', `cap-${i}`, `Cấp ${i + 1}`, 16, 16, (b) => {
  sprite(b, toi, () => poly([[2, 2], [13, 2], [13, 8], [7.5, 14], [2, 8]], c)); line(3, 3, 12, 3, '#ffffff');
  if (i === 4) { rect(5, 5, 6, 4, '#ffffff'); rect(6, 9, 4, 2, '#ffffff'); px(6, 7, toi); px(9, 7, toi); px(7, 10, toi); px(8, 10, toi); }
  else for (let k = 0; k <= i; k++) { const x = 7.5 - i * 1.5 + k * 3; line(x, 6, x, 9, '#ffffff'); }
}));

// ---- bản mở rộng: chế độ, mục tiêu, luật sàn, bùa Leo tháp ----
them('Mở rộng', 'muctieu', 'Mục tiêu', 16, 16, (b) => { sprite(b, toi, () => { ell(7.5, 7.5, 6.5, 6.5, '#ffffff'); }); ell(7.5, 7.5, 5, 5, '#e03848'); ell(7.5, 7.5, 3, 3, '#ffffff'); ell(7.5, 7.5, 1.3, 1.3, '#e03848'); });
them('Mở rộng', 'thap', 'Leo tháp', 16, 16, (b) => { sprite(b, toi, () => { for (const [x, y, w] of [[2, 11, 12], [3, 7, 10], [5, 3, 6]]) { poly([[x - 1, y + 1], [x + 1, y - 1], [x + w - 1, y - 1], [x + w + 1, y + 1]], '#e04838'); rect(x + 1, y + 1, w - 2, 3, '#f4e0b0'); } line(7, 0, 7, 2, '#ffd040'); }); for (const y of [5, 9, 13]) px(7, y, toi); });
them('Mở rộng', 'quai', 'Săn quái', 16, 16, (b) => { sprite(b, toi, () => { ell(7.5, 6.5, 6, 5.5, '#68b058'); rect(4, 10, 8, 4, '#68b058'); poly([[2, 4], [1, 0], [5, 2]], '#f0d080'); poly([[13, 4], [14, 0], [10, 2]], '#f0d080'); }); for (const x of [5, 10]) { ell(x, 6, 1.5, 1.5, '#ffe040'); px(x, 6, '#c01010'); } for (const x of [5, 7, 9]) px(x, 12, '#ffffff'); });
them('Mở rộng', 'co', 'Thế cờ', 16, 16, (b) => { sprite(b, toi, () => { ell(7.5, 4, 2.8, 2.8, '#f4f0ff'); poly([[6, 6], [9, 6], [11, 12], [4, 12]], '#f4f0ff'); rect(3, 12, 10, 2, '#c8b8e8'); }); px(6, 3, '#ffffff'); });
them('Mở rộng', 'nghi', 'Nghỉ ngơi', 16, 16, (b) => { sprite(b, toi, () => { poly([[7.5, 14], [1, 6], [4, 2], [7.5, 5], [11, 2], [14, 6]], '#f05070'); }); rect(7, 5, 2, 6, '#ffffff'); rect(5, 7, 6, 2, '#ffffff'); });
them('Mở rộng', 'pha', 'Đổi pha', 16, 16, (b) => { sprite(b, toi, () => { poly([[9, 0], [2, 9], [7, 9], [5, 15], [13, 6], [8, 6], [12, 0]], '#ffd040'); }); });
const LS = { nuiLua: ['Dung nham', () => { poly([[1, 14], [6, 5], [9, 5], [14, 14]], '#5c3438'); poly([[6, 5], [9, 5], [10, 10], [7, 12], [5, 9]], '#ff7020'); ell(7.5, 3, 1.6, 1.6, '#ffd040'); }], suongMu: ['Sương mù', () => { for (const [x, y, w] of [[2, 4, 10], [4, 7, 10], [1, 10, 11]]) rect(x, y, w, 2, '#c8d8e8'); }], thieng: ['Suối thiêng', () => { poly([[7.5, 1], [12, 9], [3, 9]], '#58d8f0'); ell(7.5, 9.5, 4.6, 4.4, '#58d8f0'); rect(7, 7, 2, 5, '#ffffff'); rect(5, 9, 6, 1, '#ffffff'); }],
  thuyTrieu: ['Thủy triều', () => { for (const y of [5, 9, 13]) for (let x = 1; x < 15; x++) px(x, y + Math.round(Math.sin(x * .9)), '#58b8f8'); poly([[4, 3], [7.5, 0], [11, 3]], '#ffffff'); }], trangTron: ['Trăng tròn', () => { ell(7.5, 7.5, 6, 6, '#fff0a8'); ell(5.5, 6, 1.4, 1.2, '#e0c870'); ell(10, 9.5, 1.6, 1.4, '#e0c870'); }], sanHep: ['Đấu trường hẹp', () => { rect(2, 2, 2, 12, '#c89058'); rect(12, 2, 2, 12, '#c89058'); poly([[5, 7.5], [7, 5], [7, 10]], '#ffd040'); poly([[11, 7.5], [9, 5], [9, 10]], '#ffd040'); }] };
for (const [ma, [ten, ve]] of Object.entries(LS)) them('Mở rộng', 'luat-' + ma, ten, 16, 16, (b) => sprite(b, toi, ve));
const VE_BUA = {
  binhmau: () => { rect(6, 1, 4, 3, '#c89058'); poly([[6, 4], [10, 4], [13, 9], [12, 14], [3, 14], [2, 9]], '#f04868'); line(5, 8, 5, 11, '#ffc0d0'); }, tuithu: () => { rect(2, 4, 12, 9, '#d8a860'); poly([[2, 4], [13, 4], [7.5, 9]], '#f0d090'); rect(5, 1, 5, 4, '#ffffff'); },
  xxthieng: () => { rect(3, 3, 10, 10, '#ffd838'); rect(5, 5, 6, 6, '#a86808'); ell(7.5, 7.5, 1.6, 1.6, '#fff4b0'); }, khiendong: () => { poly([[2, 2], [13, 2], [13, 8], [7.5, 14], [2, 8]], '#c88838'); ell(7.5, 6.5, 3, 3, '#f0c868'); },
  canhsen: () => { for (const [x, y] of [[4, 8], [11, 8]]) ell(x, y, 2.4, 4, '#f890b8'); ell(7.5, 6.5, 2.6, 5, '#ffc0d8'); rect(3, 12, 10, 2, '#48b068'); }, hoton: () => { poly([[1, 14], [6, 3], [9, 7], [11, 5], [14, 14]], '#5c8c68'); poly([[6, 3], [4.6, 6], [7.6, 6]], '#ffffff'); },
  anthanh: () => { poly([[7.5, 0], [9, 6], [15, 7.5], [9, 9], [7.5, 15], [6, 9], [0, 7.5], [6, 6]], '#ffc040'); ell(7.5, 7.5, 1.8, 1.8, '#ffffff'); }, donghocat: () => { rect(3, 1, 10, 2, '#c89058'); rect(3, 13, 10, 2, '#c89058'); poly([[4, 3], [12, 3], [8, 8], [12, 13], [4, 13], [7.4, 8]], '#d8f0f8'); poly([[5, 12], [11, 12], [8, 9]], '#f0b040'); },
  cobinh: () => { rect(3, 1, 2, 14, '#c89058'); poly([[5, 2], [14, 4], [11, 6], [14, 9], [5, 9]], '#e03848'); px(8, 5, '#ffd040'); px(9, 6, '#ffd040'); },
};
for (const [ma, ve] of Object.entries(VE_BUA)) them('Mở rộng', 'bua-' + ma, ma, 16, 16, (b) => sprite(b, toi, ve));

/* ---------- đạn phép 16x16, 4 khung: bay từ lá đánh tới mục tiêu ---------- */
const DAN = { N: ['#40c860', '#c0ffb0'], H: ['#f060a0', '#ffd8ec'], E: ['#e03848', '#ffb0a0'], I: ['#8068f0', '#d8d0ff'], S: ['#3890d8', '#c0e8ff'], T: ['#d8a040', '#fff0c0'], D: ['#ffc040', '#ffffff'], K: ['#c8d8f0', '#ffffff'], Q: ['#ffb830', '#fff4b0'] };
for (const [l, [c, s]] of Object.entries(DAN)) them('Đạn phép', `dan-${l}`, `Đạn ${l}`, 16, 16, (b, t) => {
  const r = 4 + (t % 2);
  if (l === 'K') { sprite(b, toi, () => { line(2, 13, 12, 3, c); line(3, 13, 13, 3, s); line(3, 10, 6, 13, '#ffc828'); }); return; }
  sprite(b, null, () => { ell(7.5, 7.5, r + 1.5, r + 1.5, c); });
  if (l === 'H') { ell(5.5, 6, 2.4, 2.4, s); ell(9.5, 6, 2.4, 2.4, s); poly([[3, 7], [12, 7], [7.5, 12]], s); }
  else if (l === 'N') { poly([[7.5, 2], [12, 7.5], [7.5, 13], [3, 7.5]], s); line(7, 3, 7, 12, c); }
  else ell(7.5, 7.5, r - 1.5, r - 1.5, s);
  for (let i = 0; i < 4; i++) { const a = t * .8 + i * 1.57; px(7.5 + Math.cos(a) * 7, 7.5 + Math.sin(a) * 7, s); }
}, 4);

/* ---------- hiệu ứng đợt 2 48x48 ---------- */
export const HIEU_UNG_2 = [
  ['lua', 'Lửa', (t) => {
    const cao = [10, 22, 34, 36, 26, 12][t];
    for (let i = 0; i < 7; i++) { const x = 8 + i * 5.3, h = cao * (.55 + .45 * Math.sin(i * 2.1 + t * 1.7) ** 2); poly([[x - 5, 44], [x + 5, 44], [x + (i + t) % 3 - 1, 44 - h]], '#e84018'); }
    for (let i = 0; i < 5; i++) { const x = 12 + i * 6, h = cao * (.35 + .35 * Math.sin(i * 1.7 + t * 2.3) ** 2); poly([[x - 4, 44], [x + 4, 44], [x, 44 - h]], '#ffa020'); }
    ell(24, 43, 13, cao * .16, '#fff090'); for (let i = 0; i < 8; i++) px(8 + rnd() * 32, 40 - ((i * 6 + t * 7) % 36), i % 2 ? '#ffd040' : '#ff7020');
  }],
  ['bang', 'Băng', (t) => {
    const r = [5, 12, 18, 19, 19, 20][t];
    quanh(6, r, .5, (x, y, a) => { const k = t < 4 ? 1 : .6; poly([[x, y], [24 + Math.cos(a - .22) * r * .35, 24 + Math.sin(a - .22) * r * .35], [24 + Math.cos(a + .22) * r * .35, 24 + Math.sin(a + .22) * r * .35]], k === 1 ? '#b0ecff' : '#78b8d8'); line(24, 24, x, y, '#ffffff'); });
    if (t < 4) { ell(24, 24, 5, 5, '#e8fbff'); quanh(6, r * .7, 0, (x, y) => sao(x, y, 1, '#80d8ff')); } else quanh(12, r, .2, (x, y) => px(x, y + t, '#ffffff'));
  }],
  ['set', 'Sét', (t) => {
    if (t > 4) { quanh(8, 14, .3, (x, y) => px(x, 30 + (y - 24) * .5, '#ffe060')); return; }
    const day = [2, 4, 3, 1, 1][t], P = [[26, 0], [17 + t, 16], [27, 18], [19, 32], [28, 33], [21, 44]];
    for (let i = 0; i < 5; i++) for (let w = -day; w <= day; w++) line(P[i][0] + w, P[i][1], P[i + 1][0] + w, P[i + 1][1], Math.abs(w) > day / 2 ? '#ffc020' : '#ffffff');
    vong(23, 43, 6 + t * 3, 2 + t * .7, '#ffe060', .08); if (t === 1) quanh(6, 19, .5, (x, y) => sao(x, y, 2, '#fff4a0'));
  }],
  ['gio', 'Lốc lá', (t) => {
    for (let v = 0; v < 9; v++) { const y = 42 - v * 4.4, r = 4 + v * 1.9, a = v * .9 + t * 1.3; vong(24 + Math.sin(a) * 2, y, r, 2.2, v % 2 ? '#c8f0e0' : '#78c8b0', .12); }
    for (let i = 0; i < 9; i++) { const a = i * 1.4 + t * 1.1, y = 42 - ((i * 5 + t * 6) % 40), r = 5 + (42 - y) * .4; const x = 24 + Math.cos(a) * r; ell(x, y, 2, 1, i % 3 ? '#58b848' : '#ff90b8'); }
  }],
  ['hon', 'Hồn bay lên', (t) => {
    const y = 34 - t * 5, m = t < 4 ? '#d8e8ff' : '#90a0c8'; ell(24, y, 8 - t * .6, 8 - t * .6, m); poly([[16 + t, y], [32 - t, y], [27 + (t % 2) * 3, y + 15], [24, y + 10], [20 - (t % 2) * 2, y + 15]], m);
    ell(21, y - 1, 1.5, 2, toi); ell(27, y - 1, 1.5, 2, toi); quanh(5, 14, t * .7, (x, yy) => px(x, yy, '#a8c8ff'), 24, y + 4);
  }],
  ['giang', 'Trùm giáng lâm', (t) => {
    const w = [2, 7, 13, 14, 9, 3][t]; rect(24 - w, 0, w * 2, 44, '#ffd040'); rect(24 - w * .6, 0, w * 1.2, 44, '#fff4b0'); rect(24 - w * .25, 0, Math.max(1, w * .5), 44, '#ffffff');
    vong(24, 43, 6 + t * 3, 2 + t * .8, '#ffb020', .05); for (let i = 0; i < 12; i++) px(6 + (i * 11) % 38, 42 - ((i * 7 + t * 8) % 42), i % 2 ? '#ffffff' : '#ffd040');
    if (t >= 2 && t < 5) { poly([[15, 12], [19, 17], [24, 9], [29, 17], [33, 12], [31, 23], [17, 23]], '#e08818'); rect(17, 22, 14, 2, '#ffffff'); }
  }],
  ['long', 'Rồng cuộn', (t) => {
    const n = [6, 14, 24, 30, 30, 18][t]; let hx = 24, hy = 24;
    for (let i = 0; i < n; i++) { const a = i * .33 + t * .5, r = 5 + i * .5; const x = 24 + Math.cos(a) * r, y = 24 + Math.sin(a) * r * .85; ell(x, y, 3.2 - i * .03, 3.2 - i * .03, i % 3 ? '#30a878' : '#88f0c0'); hx = x; hy = y; }
    if (t < 5) { ell(hx, hy, 4.5, 4, '#50d098'); px(hx - 1, hy - 1, '#ffffff'); px(hx + 2, hy - 1, '#ffffff'); line(hx - 3, hy - 4, hx - 5, hy - 8, '#ffe060'); line(hx + 3, hy - 4, hx + 5, hy - 8, '#ffe060'); }
  }],
  ['kiemvu', 'Mưa kiếm', (t) => {
    for (let i = 0; i < 7; i++) { const x = 6 + i * 6, y = Math.min(38 - (i % 3) * 5, -10 + t * 13 + (i * 5) % 11); line(x, y - 11, x, y, '#ffffff'); line(x + 1, y - 11, x + 1, y, '#a8c0e8'); line(x - 2, y - 11, x + 3, y - 11, '#ffc828'); if (t >= 4) sao(x, y + 1, 2, '#ffe060'); }
  }],
  ['bongma', 'Bóng ma', (t) => {
    const r = [6, 13, 18, 19, 16, 9][t]; quanh(9, r, t * .5, (x, y, a, i) => ell(x, y, 5 - (i % 2), 5 - (i % 2), i % 2 ? '#38205c' : '#503080')); ell(24, 24, r * .7, r * .7, '#241440');
    if (t > 0 && t < 5) { poly([[15, 20], [22, 23], [16, 25]], '#ff4060'); poly([[33, 20], [26, 23], [32, 25]], '#ff4060'); for (let x = 17; x < 32; x += 3) line(x, 30, x + 1, 33, '#ffffff'); }
  }],
  ['hoahong', 'Hoa hồng nở', (t) => {
    const r = [3, 7, 11, 13, 14, 15][t]; quanh(8, r, t * .15, (x, y, a, i) => ell(x, y, r * .42, r * .42, i % 2 ? '#e03868' : '#ff6890')); quanh(5, r * .5, .4, (x, y) => ell(x, y, r * .3, r * .3, '#c02050')); ell(24, 24, r * .22, r * .22, '#ffd0a0');
    if (t > 2) for (let i = 0; i < 8; i++) ell(6 + (i * 13) % 38, (i * 9 + t * 7) % 46, 1.5, 1, '#ff90b0');
  }],
  // ---- bản mở rộng ----
  ['nuoc', 'Sóng nước', (t) => {
    const h = [8, 20, 32, 30, 18, 8][t], x0 = -14 + t * 9; for (let x = 0; x < 48; x++) { const y = 46 - h * Math.max(.18, 1 - Math.abs(x - x0 - 14) / 24); line(x, y, x, 46, x % 5 ? '#2878c8' : '#3c98e0'); px(x, y, '#ffffff'); px(x, y + 1, '#a8e0ff'); }
    if (t > 0 && t < 5) { stroke2([x0 + 4, 46 - h], [x0 + 20, 40 - h], [x0 + 28, 52 - h], '#e8f8ff'); for (let i = 0; i < 8; i++) px(x0 + 10 + (i * 7) % 26, 40 - h + (i * 5) % 12, '#ffffff'); }
  }],
  ['donghoquay', 'Thời gian quay ngược', (t) => {
    const r = [8, 15, 19, 19, 17, 10][t]; ell(24, 24, r, r, '#fff0c8'); vong(24, 24, r, r, '#d89828', .03); vong(24, 24, r - 1, r - 1, '#a86c18', .03); for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6; ell(24 + Math.cos(a) * r * .78, 24 + Math.sin(a) * r * .78, i % 3 ? .5 : 1.2, i % 3 ? .5 : 1.2, '#5c3c14'); }
    const a = -1.57 - t * 1.1, c = -1.57 - t * .4; for (const d of [0, 1]) { line(24 + d, 24, 24 + d + Math.cos(a) * r * .7, 24 + Math.sin(a) * r * .7, '#3c2410'); line(24, 24 + d, 24 + Math.cos(c) * r * .45, 24 + d + Math.sin(c) * r * .45, '#c83828'); } quanh(8, r + 4, -t * .6, (x, y) => px(x, y, '#ffe080'));
  }],
  ['notrung', 'Trứng nở', (t) => {
    if (t < 3) { const l = t === 1 ? 2 : t === 2 ? -2 : 0; ell(24 + l, 27, 12, 16, '#e8fff0'); ell(20 + l, 20, 3, 5, '#ffffff'); for (const [x, y] of [[19, 32], [29, 25], [27, 36]]) ell(x + l, y, 2, 1.8, '#58c890'); if (t) { line(13 + l, 25, 19 + l, 22, '#2c5c40'); line(19 + l, 22, 24 + l, 27, '#2c5c40'); line(24 + l, 27, 34 + l, 20, '#2c5c40'); } return; }
    const g = (t - 2) * 6; poly([[12 - g, 30], [17 - g, 26], [22 - g, 31], [24 - g, 42], [15 - g, 42]], '#e8fff0'); poly([[36 + g, 30], [31 + g, 26], [26 + g, 31], [24 + g, 42], [33 + g, 42]], '#e8fff0'); poly([[14, 20 - g], [24, 8 - g], [34, 20 - g], [28, 23 - g], [23, 19 - g], [19, 24 - g]], '#e8fff0'); quanh(10, 8 + t * 3, t * .4, (x, y, a, i) => sao(x, y, 2, i % 2 ? '#ffe060' : '#70f0b0')); if (t < 5) ell(24, 26, 7, 7, '#fff8c0');
  }],
  ['danchim', 'Đàn chim Lạc', (t) => {
    for (let i = 0; i < 5; i++) { const x = -8 + t * 11 + (i % 3) * 7, y = 8 + i * 8, k = (t + i) % 2 ? -5 : 4, c = i % 2 ? '#e8b048' : '#ffd878'; line(x - 7, y + 1, x + 6, y - 1, c); line(x - 7, y + 2, x + 4, y, c); line(x + 6, y - 1, x + 11, y - 2, '#fff0b8'); for (const d of [0, 1, 2]) line(x + d - 1, y, x + d - 5, y + k * 1.4, c); line(x - 7, y + 1, x - 13, y + 3, c); }
  }],
  ['anhsang', 'Ánh sáng thần thánh', (t) => {
    const r = [4, 12, 20, 22, 18, 8][t]; for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6 + t * .1; poly([[24 + Math.cos(a - .12) * 5, 24 + Math.sin(a - .12) * 5], [24 + Math.cos(a) * r, 24 + Math.sin(a) * r], [24 + Math.cos(a + .12) * 5, 24 + Math.sin(a + .12) * 5]], i % 2 ? '#ffc040' : '#fff0a0'); } ell(24, 24, r * .4, r * .4, '#ffffff'); if (t > 2) quanh(8, r, .2, (x, y) => sao(x, y, 1, '#ffffff'));
  }],
  ['luaholy', 'Lửa hồ ly', (t) => {
    quanh(9, 6 + t * 3, t * .55, (x, y, a, i) => { const k = 4 - t * .4; poly([[x - k, y + 2], [x, y - k * 2], [x + k, y + 2], [x, y + k]], i % 2 ? '#a848f0' : '#ff60c0'); ell(x, y, k * .4, k * .5, '#ffe0ff'); }); if (t < 4) { poly([[14, 20], [21, 23], [16, 26]], '#ff3060'); poly([[34, 20], [27, 23], [32, 26]], '#ff3060'); }
  }],
  ['quatduoi', 'Quật đuôi', (t) => {
    const a = -2.6 + t * .85; for (let i = 0; i < 26; i++) { const r = 4 + i * .8, g = a - i * .045; ell(24 + Math.cos(g) * r, 26 + Math.sin(g) * r * .8, 4.4 - i * .13, 4.4 - i * .13, i % 4 ? '#4c9044' : '#98d078'); } for (let k = 1; k < 4; k++) for (let i = 0; i < 9; i++) { const g = a - k * .3 - i * .05; px(24 + Math.cos(g) * 24, 26 + Math.sin(g) * 19, '#ffffff'); } if (t > 2) quanh(7, 16, t, (x, y) => sao(x, y, 2, '#ffe060'));
  }],
];
function stroke2(a, b, d, c) { for (let i = 0; i <= 40; i++) { const t = i / 40, u = 1 - t; ell(u * u * a[0] + 2 * u * t * b[0] + t * t * d[0], u * u * a[1] + 2 * u * t * b[1] + t * t * d[1], 1.4, 1.4, c); } }
for (const [ma, ten, ve] of HIEU_UNG_2) them('Hiệu ứng đợt 2', `hu-${ma}`, ten, 48, 48, (b, t) => sprite(b, toi, () => ve(t)), 6);

// hiệu ứng riêng cho các lá đặc trưng (lá không có ở đây dùng bảng HIEU_UNG cũ)
export const HIEU_UNG_RIENG = {
  'Coal Roarkwin': 'set', 'One Hundred Blades': 'kiemvu', 'Iron Rhino': 'giang', 'Summon Iron Rhino': 'giang', 'Iron Worker': 'lua', 'Hammer Knight': 'set', 'Chant of Revenge': 'lua',
  'Maeoni Viper': 'kiemvu', 'Silver Snake': 'long', 'Summon Silver Snake': 'long', 'Molten Gold': 'lua',
  'Aradel Summergaard': 'bang', 'Mist Typhoon': 'gio', 'Out of the Mist': 'bongma', 'Shifting Mist': 'gio', 'Blue Jaguar': 'bongma', 'Steady Gaze': 'bang', 'Mist Spirit': 'gio', 'Massive Growth': 'giang',
  'Jessa Na Ni': 'hon', 'Fear': 'bongma', 'Final Cry': 'hon', 'Blood Puppet': 'bongma', 'Undying Heart': 'hon', 'Bound Soul': 'hon',
  'Saria Guideman': 'hoahong', 'Rose Fire Dancer': 'lua', 'Sympathy Pain': 'hoahong', 'Seaside Raven': 'gio', 'Summon Seaside Raven': 'gio', 'Purge': 'lua', 'Seal': 'bang',
  'Noah Redmoon': 'bongma', 'Shadow Strike': 'bongma', 'Fade Away': 'hon', 'False Demon': 'bongma', 'Masked Wolf': 'gio', 'Summon Masked Wolf': 'gio', 'Stormwind Sniper': 'set', 'Sleeping Widow': 'bongma',
  'Lac Long Quan': 'long', 'Trong Dong': 'danchim', 'Chim Lac': 'danchim', 'Thanh Giong': 'lua', 'Boc Trung': 'notrung', 'Rong Con': 'long', 'Trung Rong': 'notrung', 'Son Tinh': 'giang', 'Chu Cuoi': 'gio', 'No Than': 'kiemvu', 'Thuy Tinh': 'nuoc', 'Tu Thuc': 'donghoquay', 'Khanh Da': 'donghoquay', 'Banh Chung': 'anhsang',
  'Dai Thanh': 'gio', 'Robin Hood': 'chem', 'Momotaro': 'hoahong', 'Ho Gia': 'gio', 'Ga Trong': 'anhsang', 'Hai Dang': 'anhsang', 'Phan Than': 'luaholy', 'Manh Gio': 'donghoquay', 'Ca Con': 'nuoc', 'Re Quai': 'gio', 'An Do': 'lua', 'An Xanh': 'gio', 'An Vang': 'set', 'Nguoi Cam Den': 'anhsang',
};
// hiệu ứng của chiêu quái và chiêu tự ra của trùm
export const HU_CHIEU = { quay: 'quatduoi', song: 'nuoc', nuot: 'bongma', cacon: 'nuoc', bay: 'nuoc', resiet: 'gio', mocre: 'gio', hutnhua: 'hoahong', baola: 'gio', quatcanh: 'quatduoi', phunlua: 'lua', quatduoi: 'quatduoi', gam: 'giang', laodau: 'no', lua: 'luaholy', me: 'luaholy', ngung: 'donghoquay', goi: 'luaholy', an: 'set', lui: 'donghoquay' };
