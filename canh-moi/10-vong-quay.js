// Công viên vòng quay: mỗi chủ đề là một cabin trên vòng quay lớn.
import { dung, hash, dither, R, S, doan, hills, nuoc, pick, vat, tan, line, poly, oval, cau, tru, bong, mirror, glints, quang, nguoi, block, thong, coDuoi, cay } from './bo-ve.js';

const CX = 160, CY = 136, BK = 106, DAY = 274;
const MAU = [['#a82c34', '#e04c48', '#ff8c78'], ['#1f5c9c', '#3c88d0', '#80c0f4'], ['#b4701c', '#f0a830', '#ffd880'], ['#5a34a0', '#8c5cd0', '#c4a0f4'], ['#1c7a58', '#34ac78', '#80dcaa'], ['#b03474', '#e85c9c', '#ffa4cc'], ['#187c8c', '#30b0bc', '#88e4e4']];
const DEN = ['#ffd766', '#ff6a58', '#8fd8ff', '#ff9ad0', '#8ff0d0'];

export const scene = dung({
  ten: 'Công viên vòng quay', gio: [1, 2, 0], mat: [52, 196, 18], phao: [20, 300, 24, 90],
  moc: ['Khung vòng quay mới dựng', 'Cabin đầu tiên', 'Công viên mở cửa', 'Đông vui rộn rã', 'Đêm hội công viên'],
  cho: (n) => Array.from({ length: n }, (_, i) => ({ x: CX, y: CY, g: Math.PI / 2 + (i / n) * Math.PI * 2 })),
  nen(s, c) {
    hills(s, 222, 14, 44, 2, ['#8c9cc4', '#7c8cb8', '#7080a8', '#8494b0'], S);
    for (let i = 0; i < 16; i++) { const x = i * 21 + hash(i, 1) * 8, h = 18 + hash(i, 2) * 34; s.rect(R(x), R(244 - h), 14, R(h), '#7484a8'); s.rect(R(x) + 11, R(244 - h), 3, R(h), '#64749a'); for (let y = 248 - h; y < 240; y += 5) for (const d of [2, 6]) if (hash(i, R(y), d) > 0.4) s.rect(R(x) + d, R(y), 2, 2, '#ffd766'); }
    if (c.p > 0.55) { // tàu lượn siêu tốc phía xa
      const Y = (x) => 214 - 30 * Math.sin(x / 26 + 0.8) - 12 * Math.sin(x / 11); for (let x = 196; x < S; x++) { s.rect(x, R(Y(x)), 1, 2, '#e8e4f0'); s.rect(x, R(Y(x)) + 4, 1, 1, '#c44c54'); if (x % 8 === 0) for (let y = R(Y(x)) + 5; y < 262; y++) s.set(x, y, '#a49cbc'); if (x % 8 < 4) s.set(x, R(Y(x)) + 6 + (x % 8) * 3, '#a49cbc'); }
    }
    for (let i = 0; i < 26; i++) tan(s, i * 13 + hash(i, 3) * 6, 258 + hash(i, 4) * 4, 11, 9, ['#2c5a4c', '#3c7454', '#54905c', '#7cb06c'], i);
    for (let y = 262; y < 288; y++) for (let x = 0; x < S; x++) s.set(x, y, y < 264 ? '#f0e0c8' : pick(['#a8908c', '#c0a898', '#d8c0a8'], ((x + y * 2) % 16 < 1 || (y - 264) % 6 === 0 ? 0 : 1.6) + dither(x, y) * 0.7));
    s.rect(0, 288, S, 3, '#7c6870'); nuoc(s, 291, S, ['#6ca4c8', '#4c88b8', '#3870a4', '#285a8c']);
  },
  ve(s, c) {
    // chân đế
    for (const [a, b] of [[-46, 0], [46, 0]]) { line(s, CX, CY, CX + a, DAY, '#5a4a6c', 5); line(s, CX, CY, CX + a, DAY, '#c8bcd4', 3); line(s, CX, CY, CX + a, DAY, '#f4ecf4', 1); }
    line(s, CX - 28, CY + 84, CX + 28, CY + 84, '#8c7ca0', 3);
    vat(s, CX, DAY + 3, 122, 20, (t, cx, b) => { tru(t, cx - 58, b - 11, 116, 11, ['#7c3c54', '#b0506c', '#d87c8c', '#f4b0b0']); t.rect(cx - 60, b - 14, 120, 4, '#fff0dc'); for (let x = -56; x < 58; x += 8) t.rect(cx + x, b - 8, 3, 3, c.p > ((x + 56) / 116) * 0.9 ? DEN[(x + 56 >> 3) % 5] : '#6a4a5c'); });
    const len = (x, y, w) => bong(s, x, y, w, 2);
    if (c.p > 0.12) { len(30, 280, 22); vat(s, 30, 282, 54, 56, (t, cx, b) => { // rạp vải sọc
      for (let y = 0; y < 26; y++) { const w = 20; for (let x = -w; x <= w; x++) t.set(cx + x, b - y, (Math.floor((x + 40) / 5) % 2 ? '#fff4e0' : '#e04c48')); } for (let y = 0; y < 22; y++) { const w = 24 * (1 - y / 23) ** 0.8 + 1; for (let x = -w; x <= w; x++) t.set(R(cx + x), b - 26 - y, Math.floor((x / (w + 0.1) + 1) * 4.99) % 2 ? '#ffd766' : pick(['#a82c34', '#e04c48', '#ff8c78'], 1.4 - x / w)); } t.rect(cx - 5, b - 15, 10, 16, '#4a2438'); poly(t, [[cx - 5, b - 15], [cx, b - 15], [cx - 5, b - 3]], '#ffb8a0'); t.rect(cx, b - 53, 1, 6, '#4a3a4a'); t.rect(cx + 1, b - 53, 6, 3, '#8fd8ff'); }); }
    if (c.p > 0.36) { len(286, 281, 24); vat(s, 284, 283, 60, 56, (t, cx, b) => { // đu quay ngựa gỗ
      t.rect(cx - 24, b - 5, 48, 5, '#c44c7c'); t.rect(cx - 24, b - 5, 48, 1, '#ffb0cc'); t.rect(cx - 3, b - 32, 6, 28, '#f0c860'); for (const x of [-18, -8, 7, 17]) { t.rect(cx + x, b - 32, 1, 28, '#ffe27a'); const y = b - 16 + (x % 3) * 2; t.rect(cx + x - 4, y, 8, 4, ['#ffffff', '#a8d8f0', '#ffc8d8', '#f0dca8'][(x + 18) % 4]); t.rect(cx + x + 3, y - 4, 3, 5, '#ffffff'); t.rect(cx + x - 4, y + 4, 1, 4, '#d8c8c8'); t.rect(cx + x + 2, y + 4, 1, 4, '#d8c8c8'); t.rect(cx + x + 3, y - 5, 1, 3, '#c47c3c'); } for (let y = 0; y < 16; y++) { const w = 27 * (1 - y / 17) + 1; for (let x = -w; x <= w; x++) t.set(R(cx + x), b - 34 - y, Math.floor((x / (w + 0.1) + 1) * 3.99) % 2 ? '#fff4e0' : '#8c5cd0'); } for (let x = -26; x < 27; x += 4) t.rect(cx + x, b - 33, 2, 3, DEN[(x + 26 >> 2) % 5]); t.rect(cx, b - 54, 1, 5, '#4a3a4a'); t.rect(cx + 1, b - 54, 5, 3, '#ff6a58'); }); }
    for (const x of [78, 104, 214, 240]) { s.rect(x, 256, 2, 27, '#3a2c48'); s.rect(x - 3, 254, 8, 2, '#3a2c48'); s.rect(x - 2, 248, 6, 6, '#ffe27a'); s.rect(x - 1, 246, 4, 2, '#3a2c48'); if (c.p > 0.05) c.den(x + 1, 251, 14); }
    const dam = 2 + R(c.p * 16); for (let i = 0; i < dam; i++) nguoi(s, 62 + hash(i, 6) * 196, 278 + hash(i, 7) * 9, ['#d9483b', '#3f7fc4', '#f0b030', '#8a5ac8', '#3f9e6a', '#e87ca8'][i % 6]);
  },
  sau(c) {
    c.k = Math.min(1.5, ((Math.PI * 2 * BK) / c.n / 21)); const k = c.k, m0 = BK + 5;
    c.khung = Array.from({ length: 10 }, (_, f) => c.hinh(m0 * 2 + 1, m0 * 2 + 1, (t) => { // khung vòng, đối xứng 12 nan nên 10 hình là đủ quay
      for (let a = 0; a < 12; a++) { const g = ((a + f / 10) / 12) * Math.PI * 2, x = m0 + Math.cos(g) * BK, y = m0 + Math.sin(g) * BK; line(t, m0, m0, x, y, a % 2 ? '#d8d0e4' : '#b8a8cc'); const g2 = g + Math.PI / 12; line(t, m0 + Math.cos(g) * 64, m0 + Math.sin(g) * 64, m0 + Math.cos(g2) * BK, m0 + Math.sin(g2) * BK, '#9c8cb4'); line(t, m0 + Math.cos(g2 + Math.PI / 12) * 64, m0 + Math.sin(g2 + Math.PI / 12) * 64, m0 + Math.cos(g2) * BK, m0 + Math.sin(g2) * BK, '#9c8cb4'); }
      for (const [r, c1] of [[BK + 3, '#7a6894'], [BK + 2, '#f4ecf4'], [BK + 1, '#d8c8e0'], [BK - 5, '#a898bc'], [64, '#e4dcec'], [63, '#9c8cb4'], [22, '#e4dcec']]) for (let a = 0; a < r * 7; a++) { const g = a / (r * 1.11); t.set(R(m0 + Math.cos(g) * r), R(m0 + Math.sin(g) * r), c1); }
    }));
    c.cabin = c.topics.map((q, i) => { const w = R(17 * k), h = R(19 * k), m = MAU[i % 7]; return c.hinh(w + 6, h + 6, (t) => {
      const x = 3, y = 3 + R(4 * k); line(t, 3 + w / 2, 2, 3 + w / 2, y, '#5a4a6c');
      if (q <= 0.01) { for (let a = 0; a < w; a++) for (const yy of [y, y + R(12 * k)]) t.set(x + a, yy, '#a89cb8'); for (let b = 0; b < 12 * k; b++) { t.set(x, y + b, '#a89cb8'); t.set(x + w - 1, y + b, '#a89cb8'); } return; }
      const H = R(14 * k), len1 = R(H * Math.min(1, 0.4 + q * 0.75));
      for (let b = H - len1; b < H; b++) { const e = b < 2 || b > H - 3 ? 1 : 0; for (let a = e; a < w - e; a++) t.set(x + a, y + b, pick(m, 1.6 - (a / w) * 1.9 + 0.4 + dither(a, b) * 0.5)); }
      if (q > 0.5) { const wh = Math.max(2, R(5 * k)); t.rect(x + 2, y + R(3 * k), w - 4, wh, c.passed[i] || c.v === 2 ? '#fff3b8' : '#bfe4f4'); t.rect(x + (w >> 1), y + R(3 * k), 1, wh, m[0]); if (k > 0.8) { t.rect(x + 4, y + R(3 * k) + wh - 3, 3, 3, '#5a3a3a'); t.rect(x + w - 7, y + R(3 * k) + wh - 3, 3, 3, '#5a3a3a'); } }
      if (q > 0.75) { for (let a = -1; a <= w; a++) t.rect(x + a, y - 1, 1, 2, c.passed[i] ? '#ffc83a' : '#fff4e0'); t.rect(x, y + H - 3, w, 1, m[2]); }
    }, '#2c1c40', true); });
  },
  duoi(g, t, c) { mirror(g, c.layer, 290, t, 0.4, 30); },
  tren(g, t, c) {
    const quay = t * 0.07, f = Math.floor(((quay / (Math.PI / 6)) % 1) * 10), m0 = BK + 5;
    g.drawImage(c.khung[f], CX - m0, CY - m0);
    const bong1 = 48; for (let i = 0; i < bong1; i++) { const a = quay + (i / bong1) * Math.PI * 2, sang = i / bong1 < c.p; g.fillStyle = sang ? ((i + Math.floor(t * 3)) % 3 ? DEN[i % 5] : '#fff3b8') : c.m('#8c7ca0'); g.fillRect(R(CX + Math.cos(a) * (BK - 2)) - 1, R(CY + Math.sin(a) * (BK - 2)) - 1, 2, 2); }
    if (c.p > 0.2 && c.v > 0) quang(g, CX, CY, 44, '#ff9ad0', c.p * 0.8);
    g.fillStyle = c.m('#5a4a6c'); g.fillRect(CX - 8, CY - 8, 17, 17); g.fillStyle = c.m('#e85c9c'); g.fillRect(CX - 7, CY - 7, 15, 15); g.fillStyle = '#ffd766'; g.fillRect(CX - 3, CY - 5, 7, 11); g.fillRect(CX - 5, CY - 3, 11, 7);
    c.cho.forEach((o, i) => {
      const a = o.g + quay, x = CX + Math.cos(a) * BK, y = CY + Math.sin(a) * BK, im = c.cabin[i], lac = Math.sin(t * 1.6 + i) * 0.8;
      if (c.passed[i]) quang(g, x, y + 9 * c.k, R(17 * c.k), '#ffd766', c.v === 0 ? 0.6 : 1);
      g.drawImage(im, R(x - im.width / 2 + lac), R(y - 2)); c.o(i, x, y + 9 * c.k, 18 * c.k, 20 * c.k);
    });
    if (c.p > 0.55) { const x = 200 + ((t * 26) % 150), Y = (v) => 214 - 30 * Math.sin(v / 26 + 0.8) - 12 * Math.sin(v / 11); for (let i = 0; i < 4; i++) { const v = x - i * 8; if (v < 196) continue; g.fillStyle = c.m(['#e04c48', '#f0a830', '#3c88d0', '#34ac78'][i]); g.fillRect(R(v), R(Y(v)) - 5, 7, 5); g.fillStyle = c.m('#f2c49a'); g.fillRect(R(v) + 2, R(Y(v)) - 8, 3, 3); } }
    glints(g, t, 291, '#ffe0b8', 14);
  },
});
