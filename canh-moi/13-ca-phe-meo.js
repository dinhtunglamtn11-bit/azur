// Quán cà phê mèo: mỗi chủ đề là một chú mèo, từ chiếc hộp trống tới lúc ngồi chễm chệ.
import { dung, hash, dither, R, S, pick, rai, vat, oval, cau, line, LOC_NHA, cuaSo, sanGo, quang, tan, khoi, nguoi, block, bong } from './bo-ve.js';

const LONG = [ // tối, chính, sáng, ngực, mắt
  ['#a8541c', '#e08a3c', '#ffb870', '#fff0dc', '#4c9438'], ['#1c1a26', '#34323e', '#565464', '#565464', '#ffc83a'], ['#b8b0b8', '#ece6ea', '#ffffff', '#ffffff', '#3c8cd0'],
  ['#54586c', '#848a9c', '#b4bac8', '#f0f0f4', '#b8c83c'], ['#6c4838', '#e4ccac', '#fff0d4', '#fff4e4', '#3c8cd0'], ['#8a4c24', '#f4e4d0', '#fffaf0', '#fffaf0', '#4c9438'], ['#20202c', '#3c3c4a', '#5c5c6c', '#ffffff', '#8cc83c'],
];
const NEM = [['#a83c50', '#d86c78', '#f4a4a4'], ['#34688c', '#5c98bc', '#9cccdc'], ['#6c8c3c', '#98b858', '#c8dc88'], ['#b47c24', '#e0ac48', '#f8d888'], ['#74508c', '#a47cb8', '#d0b0dc']];

function meo(t, cx, b, k, m, i, q, qua) {
  const [toi, chinh, sang, nguc] = m, van = [0, 3].includes(i % 7), dom = i % 7 === 5, xiem = i % 7 === 4;
  const to = (x, y, u, v) => { let c = pick([toi, chinh, chinh, sang], 1.9 - u * 0.7 - v * 1.0 + dither(x, y) * 0.5); if (van && Math.sin(v * 9 + Math.abs(u) * 2) > 0.62) c = toi; if (dom) { const h = hash(Math.floor(x / (4 * k) + 3), Math.floor(y / (4 * k)), i); if (h > 0.7) c = h > 0.85 ? '#3c3034' : '#e08a3c'; } return c; };
  const khoiLong = (x0, y0, rx, ry) => { for (let y = -ry; y <= ry; y++) for (let x = -rx; x <= rx; x++) if ((x / rx) ** 2 + (y / ry) ** 2 <= 1) { const px = R(x0 + x), py = R(y0 + y); t.set(px, py, to(px, py, x / rx, y / ry)); } };
  const tai = (x, y, d) => { for (let j = 0; j < 5 * k; j++) { const w = (j / 5) * 2.2; for (let a = -w; a <= w; a++) t.set(R(x + a + d * j * 0.1), R(y - 5 * k + j), xiem ? toi : j > 2 * k && Math.abs(a) < w * 0.5 ? '#f4a8a8' : chinh); } };
  if (q < 0.35) { // ló tai trong hộp
    khoiLong(cx, b - 10 * k, 6.4 * k, 5 * k); tai(cx - 4.4 * k, b - 12 * k, 0); tai(cx + 4.4 * k, b - 12 * k, 0); for (const d of [-2.6, 2.2]) { t.rect(R(cx + d * k), R(b - 11 * k), Math.max(1, R(1.4 * k)), Math.max(1, R(1.8 * k)), m[4]); }
    return;
  }
  if (q < 0.75) { // cuộn tròn ngủ
    khoiLong(cx + 1 * k, b - 5 * k, 10.5 * k, 5.4 * k); khoiLong(cx - 6 * k, b - 5 * k, 5 * k, 4.2 * k); tai(cx - 9 * k, b - 7.4 * k, 0); tai(cx - 3.4 * k, b - 7.4 * k, 0);
    line(t, cx - 8.4 * k, b - 4.4 * k, cx - 7 * k, b - 4 * k, '#2a1c20'); line(t, cx - 5 * k, b - 4 * k, cx - 3.6 * k, b - 4.4 * k, '#2a1c20'); t.set(R(cx - 6 * k), R(b - 3 * k), '#e87c88'); line(t, cx + 9 * k, b - 1.4 * k, cx - 3 * k, b - 0.6 * k, toi, Math.max(1, R(2 * k))); return;
  }
  // ngồi thẳng
  khoiLong(cx, b - 6.4 * k, 7.6 * k, 7 * k); khoiLong(cx, b - 11 * k, 5.6 * k, 6 * k); oval(t, cx, b - 8.4 * k, 3 * k, 5 * k, nguc);
  for (const d of [-3, 3]) { oval(t, cx + d * k, b - 1.4 * k, 2.4 * k, 1.8 * k, xiem ? toi : i % 7 === 6 ? '#ffffff' : sang); }
  khoiLong(cx, b - 19 * k, 7.6 * k, 6.2 * k); tai(cx - 5.2 * k, b - 21.6 * k, 0); tai(cx + 5.2 * k, b - 21.6 * k, 0);
  if (xiem) oval(t, cx, b - 17.4 * k, 4 * k, 3 * k, toi); else oval(t, cx, b - 16.6 * k, 3 * k, 2 * k, nguc);
  for (const d of [-3.6, 2.4]) { const w = Math.max(2, R(2 * k)), h = Math.max(2, R(2.6 * k)); t.rect(R(cx + d * k), R(b - 20.6 * k), w, h, m[4]); t.rect(R(cx + d * k) + (w >> 1), R(b - 20.6 * k), 1, h, '#141018'); t.set(R(cx + d * k), R(b - 20.6 * k), '#ffffff'); }
  t.rect(R(cx - 0.6 * k), R(b - 17.6 * k), Math.max(1, R(1.4 * k)), 1, '#e87c88'); for (const d of [-1, 1]) line(t, cx + d * 4.4 * k, b - 16.6 * k, cx + d * 8.6 * k, b - 17 * k, '#fff8f0');
  if (qua) { const y = R(b - 12.6 * k); t.rect(R(cx - 4 * k), y, R(3.4 * k), R(3 * k), '#e8344c'); t.rect(R(cx + 0.8 * k), y, R(3.4 * k), R(3 * k), '#e8344c'); t.rect(R(cx - k), y, R(2.2 * k), R(2.6 * k), '#ffc83a'); for (const d of [-3, 0, 3]) { t.rect(R(cx + d * k) - 1, R(b - 27.4 * k), 2, R(2.4 * k), '#ffc83a'); } t.rect(R(cx - 4 * k), R(b - 25.8 * k), R(8 * k), Math.max(1, R(1.6 * k)), '#ffc83a'); t.set(R(cx), R(b - 25.4 * k), '#ff6a58'); }
}

export const scene = dung({
  ten: 'Quán cà phê mèo', troi: false, loc: LOC_NHA, phao: false, tenBienThe: ['Buổi sáng', 'Hoàng hôn', 'Buổi tối'],
  moc: ['Quán mới mở cửa', 'Mèo con đến ở', 'Mèo cuộn tròn ngủ', 'Cả nhà mèo sum họp', 'Vương quốc của mèo'],
  cho(n) { const r = rai(n, 8, 312, 40, 300, { lech: 0.12, seed: 4, ti: 0.92 }); return r.map((o) => ({ ...o, k: Math.min(1.8, o.o / 34), y: R(o.y + o.o * 0.3) })); },
  nen(s, c) {
    for (let y = 0; y < 236; y++) for (let x = 0; x < S; x++) s.set(x, y, y > 188 ? pick(['#6c8c80', '#84a494', '#a0bcaa'], 1 + (x % 20 < 2 ? -1 : x % 20 < 4 ? 1 : 0) + (y < 192 ? 1 : 0) + dither(x, y) * 0.4) : pick(['#e4c8a4', '#f0d8b8', '#f8e6cc'], 1 + ((x + (y >> 4) * 8) % 16 === 4 && y % 16 === 6 ? -1 : 0) + ((x + (y >> 4) * 8) % 16 === 5 && y % 16 === 5 ? -1 : 0) + (120 - Math.abs(x - 160)) / 190 + dither(x, y) * 0.6));
    s.rect(0, 186, S, 3, '#c4a07c'); s.rect(0, 232, S, 5, '#4c6c60');
    cuaSo(s, 86, 34, 148, 118, c.v, { khung: '#8a5630', bong: '#5f371d', o: [4, 3] });
    s.rect(78, 155, 164, 5, '#a8703c'); s.rect(78, 155, 164, 1, '#e0a868');
    for (const x of [74, 230]) for (let y = 26; y < 158; y++) { const w = 15 - (y > 100 ? 4 : 0) + R(Math.sin(y / 14) * 2); for (let i = 0; i < w; i++) s.set(x + (x > 160 ? 14 - i : i), y, pick(['#b8505c', '#d87c7c', '#f0a89c'], 1 + Math.sin(i * 1.2) * 0.9)); } s.rect(70, 25, 180, 3, '#5f371d');
    sanGo(s, 237, ['#8a5a38', '#ac7848', '#c8945c', '#e0b078']);
    // khung tranh, bảng thực đơn
    s.rect(14, 60, 46, 36, '#5f371d'); s.rect(16, 62, 42, 32, '#2c4038'); for (let i = 0; i < 4; i++) { s.rect(20, 67 + i * 6, 14 + (i * 7) % 12, 1, '#f0ece0'); s.rect(46, 67 + i * 6, 7, 1, '#ffd98c'); }
    s.rect(266, 56, 38, 40, '#a8703c'); s.rect(268, 58, 34, 36, '#f8f0dc'); oval(s, 285, 80, 8, 7, '#e08a3c'); oval(s, 285, 71, 6, 5, '#e08a3c'); s.rect(280, 64, 3, 4, '#e08a3c'); s.rect(287, 64, 3, 4, '#e08a3c');
  },
  ve(s, c) {
    // quầy pha chế bên phải, cây cảnh
    vat(s, 292, 262, 66, 60, (t, cx, b) => { t.rect(cx - 30, b - 32, 62, 33, '#8a5630'); for (let x = -28; x < 32; x += 10) { t.rect(cx + x, b - 27, 8, 24, '#a8703c'); t.rect(cx + x, b - 27, 8, 1, '#d89c60'); } t.rect(cx - 32, b - 36, 66, 5, '#e8d4b8'); t.rect(cx - 32, b - 36, 66, 1, '#ffffff'); block(t, cx - 24, b - 54, 26, 18, ['#3c3c4c', '#f0f0f8', '#b4b8c8', '#8088a0']); t.rect(cx - 20, b - 44, 18, 2, '#3c3c4c'); for (const x of [-16, -8]) { t.rect(cx + x, b - 42, 2, 2, '#3c3c4c'); t.rect(cx + x - 1, b - 39, 4, 3, '#fff8f0'); } t.rect(cx - 20, b - 51, 3, 2, '#ff6a58'); for (const [x, y] of [[8, 0], [14, 0], [20, 0], [11, 4], [17, 4]]) { t.rect(cx + x, b - 40 - y, 5, 4, ['#fff8f0', '#f0a8a8', '#a8d0e0'][x % 3]); } });
    vat(s, 20, 258, 38, 66, (t, cx, b) => { t.rect(cx - 8, b - 14, 16, 15, '#c86c44'); t.rect(cx - 9, b - 16, 18, 3, '#e8946c'); for (let i = 0; i < 9; i++) { const g = -1.2 + i * 0.3, L = 26 + (i % 3) * 8; let x = cx, y = b - 16; for (let j = 0; j < L; j++) { x += Math.sin(g + (j / L) * g * 0.7) * 0.9; y -= Math.cos(g + (j / L) * g * 0.7) * 0.9; const w = Math.sin((j / L) * 3.1) * 3 + 0.6; for (let e = -w; e <= w; e++) t.set(R(x + e), R(y), e < 0 ? '#6cb858' : '#3c8a48'); } } });
    for (const i of c.lop) {
      const o = c.cho[i], k = o.k, q = c.topics[i], n = NEM[(i * 2 + 1) % 5], tuong = o.y < 238, W = 13 * k;
      if (tuong) { s.rect(R(o.x - W - 1), o.y, R(W * 2 + 2), Math.max(3, R(3 * k)) + 1, '#5f371d'); s.rect(R(o.x - W), o.y, R(W * 2), Math.max(2, R(2.4 * k)), '#c48a50'); s.rect(R(o.x - W), o.y, R(W * 2), 1, '#f0c088'); for (const d of [-0.7, 0.62]) { s.rect(R(o.x + d * W), o.y + R(3 * k) + 1, Math.max(1, R(1.6 * k)), R(3 * k), '#5f371d'); } } else bong(s, o.x, o.y + 1, W, 2);
      vat(s, o.x, o.y - 1, 30 * k, 34 * k, (t, cx, b) => {
        if (q >= 0.35) { oval(t, cx, b - 1.6 * k, 12 * k, 2.6 * k, n[0]); oval(t, cx, b - 2.4 * k, 11.4 * k, 2 * k, n[1]); for (let a = -9; a < 10; a += 4) t.set(R(cx + a * k), R(b - 3 * k), n[2]); }
        if (q > 0.01) meo(t, cx, b - (q >= 0.35 ? 2 * k : 0), k, LONG[i % 7], i, q, c.passed[i]);
        if (q < 0.35) { for (let y = 0; y < 9 * k; y++) for (let x = -9 * k; x <= 9 * k; x++) t.set(R(cx + x), R(b - y), pick(['#a07444', '#c89c64', '#e4c08c'], 1.5 - (x / (9 * k)) * 0.9 + (y > 8 * k ? 1 : 0) + dither(R(cx + x), R(y)) * 0.4)); t.rect(R(cx - k), R(b - 8.6 * k), Math.max(1, R(2 * k)), R(5 * k), '#f0dcb0'); if (q <= 0.01) for (const d of [-1, 1]) line(t, cx + d * 9 * k, b - 8.6 * k, cx + d * 12 * k, b - 6 * k, '#c89c64', Math.max(1, R(1.4 * k))); }
      }, '#2c1a24');
      if (c.passed[i]) c.den(o.x, o.y - 14 * k, 17 * k, '#ffd766');
      c.o(i, o.x, o.y - 13 * k, 26 * k, 28 * k);
    }
  },
  tren(g, t, c) {
    for (const x of [40, 160, 280]) { const d = Math.sin(t * 0.8 + x) * 1.2; g.fillStyle = c.m('#4a2c1c'); g.fillRect(x, 0, 1, 14); g.fillStyle = c.m('#d8684c'); g.fillRect(R(x - 7 + d), 14, 15, 3); g.fillRect(R(x - 5 + d), 11, 11, 3); g.fillStyle = '#fff3b8'; g.fillRect(R(x - 3 + d), 17, 7, 3); quang(g, x, 20, 26, '#ffd766', c.v === 2 ? 1 : 0.5); }
    c.cho.forEach((o, i) => {
      const q = c.topics[i], k = o.k, m = LONG[i % 7], n = Math.sin(t * 1.3 + i * 2.3);
      if (q >= 0.75) { // ve vẩy đuôi, chớp mắt
        g.fillStyle = c.m(m[0]); const L = 8 * k; for (let j = 0; j < L; j++) g.fillRect(R(o.x + 7 * k + Math.sin(j / L * 2 + n) * 3 * k * (j / L) + j * 0.35), R(o.y - 4 * k - j), Math.max(2, R(2 * k)), 1);
        if (Math.sin(t * 0.9 + i * 1.7) > 0.96) { g.fillStyle = c.m(m[1]); for (const d of [-3.6, 2.4]) g.fillRect(R(o.x + d * k), R(o.y - 23.6 * k), Math.max(2, R(2 * k)), Math.max(2, R(2.6 * k))); }
        if (c.passed[i] && n > 0.7) { const y = o.y - 34 * k - ((t * 6 + i) % 6); g.fillStyle = '#ff6a88'; g.fillRect(R(o.x) - 2, R(y), 2, 2); g.fillRect(R(o.x) + 1, R(y), 2, 2); g.fillRect(R(o.x) - 2, R(y) + 1, 5, 2); g.fillRect(R(o.x) - 1, R(y) + 3, 3, 1); g.fillRect(R(o.x), R(y) + 4, 1, 1); }
      } else if (q >= 0.35 && n > 0.2) { g.fillStyle = c.m('#6c84a8'); const y = R(o.y - 15 * k - n * 5), x = R(o.x - 3 * k); g.fillRect(x, y, 4, 1); g.fillRect(x + 2, y + 1, 1, 1); g.fillRect(x + 1, y + 2, 1, 1); g.fillRect(x, y + 3, 4, 1); }
    });
    khoi(g, t, 284, 222, 0.45, 20, 4);
  },
  cham: (x, y, fx, c) => (c.p > 0.3 ? (fx.emit(5, (i) => ({ x: x - 8 + i * 4, y, vx: (i - 2) * 6, vy: -18 - i * 3, life: 1.2, color: '#ff8aa0', w: 3, h: 3 })), `Meo meo~ · ${R(c.p * 100)}%`) : null),
});
