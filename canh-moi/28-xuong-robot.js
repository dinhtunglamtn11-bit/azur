// Xưởng robot: mỗi chủ đề là một chú robot, lắp từ đôi chân tới lúc bật mắt sáng.
import { dung, hash, dither, R, S, doan, pick, hang, vat, block, oval, cau, line, tru, quang, poly, coDuoi, LOC_NHA, cuaSo, bong } from './bo-ve.js';

const SON = [['#1c4c74', '#3484b8', '#74bce4', '#c4e8fc'], ['#8c3420', '#d8603c', '#ff9870', '#ffd4bc'], ['#1c6450', '#34a07c', '#74d4ac', '#c8f8e0'], ['#8c6c10', '#d8ac24', '#ffdc64', '#fff4bc'], ['#5c3484', '#9060c0', '#c09ce8', '#e8d8fc'], ['#6c7084', '#a4a8bc', '#d4d8e4', '#fcfcff'], ['#8c2c58', '#d05c8c', '#f49cbc', '#ffdce8']];
const THEP = ['#3c4054', '#686e84', '#9ca2b8', '#d4d8e4'];

function robot(t, cx, b, k, q, i, qua) {
  const m = SON[(i * 3 + (i >> 2)) % 7], B = (x, y, w, h, c) => { for (let a = 0; a < Math.max(1, R(w * k)); a++) for (let e = 0; e < Math.max(1, R(h * k)); e++) { const px = R(cx + x * k) + a, py = R(b + y * k) + e; t.set(px, py, typeof c === 'string' ? c : pick(c, (c.length - 1) * (0.8 - (a / (w * k)) * 0.5 - (e / (h * k)) * 0.25) + dither(px, py) * 0.6)); } }, loai = i % 4, sang = q >= 0.9;
  if (q <= 0.01) { B(-8, -8, 16, 8, ['#7a4a28', '#a8703c', '#cf9a5e']); B(-8, -8, 16, 1, '#f0c088'); B(-1, -8, 2, 8, '#f4e4b8'); B(-5, -12, 4, 4, THEP); B(2, -11, 5, 3, m); return; }
  if (loai === 1) { B(-8, -6, 16, 6, '#2c2c3c'); for (const x of [-6, -1.4, 3.4]) { oval(t, cx + (x + 1.4) * k, b - 3 * k, 2 * k, 2 * k, THEP[2]); } } else if (loai === 2) { oval(t, cx, b - 4 * k, 5 * k, 4.4 * k, '#2c2c3c'); oval(t, cx, b - 4 * k, 2.4 * k, 2.2 * k, THEP[2]); } else for (const x of [-6, 2]) { B(x, -7, 4, 6, THEP); B(x - 1, -2.4, 6, 2.6, m); }
  const than = doan(q, 0.12, 0.42); if (than > 0) { const h = 14 * than; B(-8, -7 - h, 16, h, m); if (than >= 1) { B(-8, -21, 16, 1, m[3]); B(-5, -18, 10, 7, '#2c3044'); if (qua) { B(-3, -17, 2.4, 2, '#ff6a58'); B(0.8, -17, 2.4, 2, '#ff6a58'); B(-3, -16, 6.2, 2, '#ff6a58'); B(-1.6, -14, 3.4, 1.4, '#ff6a58'); } else { B(-4, -17, 3, 2, sang ? '#8ff0d0' : THEP[1]); B(1, -17, 3, 2, sang ? '#ffd766' : THEP[1]); B(-4, -14, 8, 1.4, sang ? '#8fd8ff' : THEP[1]); } } }
  const tay = doan(q, 0.62, 0.85); if (tay > 0) { const v = qua; B(-11.4, -20, 3, 4, m); B(8.4, -20, 3, 4, m); B(-11, -16, 2.2, 8 * tay, THEP); if (tay >= 1) B(-12, -9, 4, 3, m); if (v) { B(9, -29, 2.2, 10, THEP); B(8, -32, 4, 3.4, m); } else { B(9, -16, 2.2, 8 * tay, THEP); if (tay >= 1) B(8, -9, 4, 3, m); } }
  const dau = doan(q, 0.4, 0.66); if (dau > 0) { B(-2, -23, 4, 2.4, THEP); const H = 11 * dau; if (loai === 3) { cau(t, cx, b - (23 + 6 * dau) * k, 8 * k * dau, 6.4 * k * dau, m); } else B(loai === 2 ? -6 : -7, -23 - H, loai === 2 ? 12 : 14, H, m); if (dau >= 1) { B(-5.4, -31, 10.8, 5, '#20243a'); const mt = sang ? (i % 2 ? '#8ff0d0' : '#ffe27a') : '#4c5268'; if (loai === 1) { B(-3.8, -30, 7.6, 2.6, mt); } else { B(-3.8, -30.2, 2.8, 3, mt); B(1, -30.2, 2.8, 3, mt); } if (sang) B(-1.6, -26, 3.4, 0.9, '#ffffff'); for (const x of [-8.4, 7]) B(x, -30, 1.6, 4, THEP); B(-0.5, -38, 1.2, 4.4, THEP); oval(t, cx, b - 39 * k, 1.7 * k, 1.7 * k, sang ? '#ff6a58' : THEP[1]); } }
}

export const scene = dung({
  ten: 'Xưởng robot', troi: false, loc: LOC_NHA, phao: false, tenBienThe: ['Ca sáng', 'Ca chiều', 'Ca đêm'],
  moc: ['Hộp linh kiện chờ lắp', 'Robot đầu tiên', 'Dây chuyền chạy đều', 'Đội robot đông dần', 'Đội robot sẵn sàng'],
  cho: (n) => hang(n, { x0: 8, x1: 312, y0: 176, y1: 296, rong: 34, cao: 46, kMax: 1.9, chong: 0.66, xa: 0.84, rung: 0 }),
  nen(s, c) {
    for (let y = 0; y < 146; y++) for (let x = 0; x < S; x++) { const o = x % 64 < 1 || y % 48 === 0; s.set(x, y, o ? '#5c6484' : (x % 64 === 4 || x % 64 === 60) && y % 12 === 6 ? '#c0c8dc' : pick(['#6c7698', '#7e88a8', '#929cb8'], 1 + (60 - Math.abs(y - 60)) / 90 + dither(x, y) * 0.6)); }
    for (const x of [22, 112, 202]) cuaSo(s, x, 26, 74, 52, c.v, { khung: '#454c68', bong: '#2c3048', o: [4, 2] });
    for (let x = 0; x < S; x++) { for (const [y, h, a] of [[4, 9, 0], [92, 7, 1]]) for (let j = 0; j < h; j++) s.set(x, y + j, x % 46 < 4 ? ['#5c3a20', '#a8703c', '#e0a868'][Math.max(0, Math.min(2, 2 - Math.floor(j / h * 3)))] : pick([['#8c4c24', '#c47838', '#f0a860'], ['#2c6464', '#48908c', '#8cc8bc']][a], 2 - (j / h) * 2 + dither(x, y + j) * 0.5)); }
    for (const x of [100, 300]) for (let y = 13; y < 146; y++) for (let j = 0; j < 7; j++) s.set(x + j, y, y % 40 < 4 ? '#a8703c' : pick(['#f0a860', '#c47838', '#8c4c24'], j / 3));
    s.rect(290, 30, 24, 44, '#2c3048'); s.rect(291, 31, 22, 42, '#5c6484'); // bảng điều khiển
    for (let j = 0; j < 12; j++) s.rect(294 + (j % 3) * 6, 36 + Math.floor(j / 3) * 8, 4, 4, c.p * 12 > j ? ['#8ff0d0', '#ffd766', '#ff6a58'][j % 3] : '#3c4260');
    for (let y = 146; y < S; y++) for (let x = 0; x < S; x++) { const d = 1 + (y - 146) / 100, u = (x - 160) / d / 24 + 40, v = Math.log(d) * 9; s.set(x, y, u % 1 < 0.05 || v % 1 < 0.06 ? '#4c5068' : pick(['#7c8094', '#9094a8', '#a8acbc'], 1 + (hash(Math.floor(u), Math.floor(v)) - 0.5) + dither(x, y) * 0.6)); } s.rect(0, 144, S, 3, '#2c3048');
    for (let x = 0; x < S; x++) for (let y = 147; y < 152; y++) s.set(x, y, Math.floor((x + y) / 6) % 2 ? '#ffd040' : '#2c3048');
  },
  ve(s, c) {
    const H = [...new Set(c.cho.map((o) => o.h))].reverse(); c.bang = [];
    for (const h of H) {
      const o0 = c.cho.find((o) => o.h === h), y = o0.y, k = o0.k; c.bang.push([y, k]); s.rect(0, y - 1, S, R(8 * k), '#20243a'); s.rect(0, y, S, 2, '#8c92a8'); s.rect(0, y + 2, S, R(4 * k), '#4c5268'); for (let x = 6; x < S; x += R(22 * k)) { oval(s, x, y + 2 + 2 * k, 2.2 * k, 2.2 * k, '#9ca2b8'); } for (const x of [30, 158, 286]) { s.rect(x, y + R(7 * k), 5, R(13 * k), '#3c4054'); s.rect(x, y + R(7 * k), 2, R(13 * k), '#9ca2b8'); }
      for (const i of c.lop) { const o = c.cho[i]; if (o.h !== h) continue; vat(s, o.x, o.y, 30 * o.k, 42 * o.k, (t, cx, b) => robot(t, cx, b, o.k, c.topics[i], i, c.passed[i]), '#1c1c30'); if (c.passed[i]) c.den(o.x, o.y - 26 * o.k, 17 * o.k, i % 2 ? '#8ff0d0' : '#ffd766'); c.o(i, o.x, o.y - 19 * o.k, 26 * o.k, 40 * o.k); }
    }
  },
  sau(c) { const rang = (r, n, m) => Array.from({ length: 6 }, (_, f) => c.hinh(r * 2 + 11, r * 2 + 11, (t) => { const C = r + 5; for (let y = -r - 4; y <= r + 4; y++) for (let x = -r - 4; x <= r + 4; x++) { const d = Math.hypot(x, y), a = (Math.atan2(y, x) / 6.283) * n + f / 6 + 20, R1 = a % 1 < 0.5 ? r + 3 : r; if (d > R1 || (d < r * 0.72 && d > r * 0.36 && ((Math.atan2(y, x) / 6.283) * 5 + (f / 6) * (5 / n) + 20) % 1 > 0.22) || d < r * 0.13) continue; t.set(C + x, C + y, pick(m, 1.6 - (x + y) / r * 0.7 + dither(x + 50, y + 50) * 0.5)); } }, '#1c1c30')); c.r1 = rang(24, 14, ['#8c5a18', '#c8882c', '#f0bc54', '#ffe4a0']); c.r2 = rang(15, 9, THEP); },
  tren(g, t, c) {
    const f = Math.floor(t * 6 * (0.3 + c.p)) % 6; for (const [r, x, y, d] of [['r1', 104, 118, 1], ['r2', 142, 130, -1], ['r1', 262, 124, -1], ['r2', 224, 128, 1]]) { const im = c[r][d > 0 ? 5 - f : f]; g.drawImage(im, R(x - im.width / 2), R(y - im.height / 2)); }
    for (const [y, k] of c.bang) { g.fillStyle = c.m('#d4d8e4'); const v = (t * 9) % 16; for (let x = -16; x < S; x += 16) g.fillRect(R(x + v), y, 5, 1); }
    // cánh tay hàn trên cao
    const dang = c.topics.findIndex((q) => q < 1), n = dang < 0 ? 0 : dang, o = c.cho[n], tx = o.x + Math.sin(t * 1.3) * 5, ty = o.y - 44 * o.k + Math.sin(t * 2.1) * 2, bx = R(lerpX(tx)); g.fillStyle = c.m('#2c3048'); g.fillRect(bx - 12, 12, 25, 7); g.fillStyle = c.m('#f0a030'); g.fillRect(bx - 11, 13, 23, 5);
    const jx = bx + (tx > 160 ? -26 : 26), jy = Math.min(70, ty * 0.55); for (const [x0, y0, x1, y1] of [[bx, 18, jx, jy], [jx, jy, tx, ty - 6]]) { const L = R(Math.hypot(x1 - x0, y1 - y0)); for (let j = 0; j < L; j += 1) { g.fillStyle = c.m(j % 9 < 2 ? '#8c5410' : '#f0a030'); g.fillRect(R(x0 + ((x1 - x0) * j) / L) - 2, R(y0 + ((y1 - y0) * j) / L) - 1, 5, 3); } } g.fillStyle = c.m('#3c4054'); g.fillRect(R(jx) - 4, R(jy) - 4, 9, 9); g.fillRect(R(tx) - 3, R(ty) - 8, 7, 5); g.fillRect(R(tx) - 4, R(ty) - 4, 2, 4); g.fillRect(R(tx) + 3, R(ty) - 4, 2, 4);
    if (dang >= 0) { quang(g, tx, ty + 2, 13, '#8fd8ff', 0.6 + Math.sin(t * 31) * 0.3); for (let i = 0; i < 8; i++) { const u = (t * 2.2 + i / 8) % 1; g.fillStyle = i % 2 ? '#fff3b8' : '#ffb648'; g.fillRect(R(tx + (hash(i, 3) - 0.5) * 40 * u), R(ty + 2 + u * u * 26 - u * 8), 1, 1); } }
    c.cho.forEach((o, i) => { if (c.topics[i] >= 0.9 && Math.sin(t * 0.8 + i * 1.7) > 0.95) { g.fillStyle = '#20243a'; g.fillRect(R(o.x - 5 * o.k), R(o.y - 31 * o.k), R(10 * o.k), R(3.4 * o.k)); } });
  },
});
const lerpX = (x) => 160 + (x - 160) * 0.7;
