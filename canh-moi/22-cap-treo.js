// Cáp treo núi tuyết: mỗi chủ đề là một cabin trên đường cáp lên đỉnh.
import { dung, hash, dither, R, S, lerp, doan, nui, hills, pick, thong, vat, line, oval, block, poly, da, bong, coDuoi, quang, khoi } from './bo-ve.js';

const TUYET = ['#8ca8d4', '#b0c8e8', '#d4e4f6', '#eef6fc', '#fdfeff'];
const MAU = [['#8c2420', '#d8443c', '#ff8c78'], ['#8c6414', '#e8ac2c', '#ffe08c'], ['#1c508c', '#3488d0', '#8cc8f4'], ['#1c6c48', '#34ac70', '#8ce0ac'], ['#64308c', '#a060cc', '#d4acf0'], ['#a84c18', '#f08438', '#ffc490'], ['#94285c', '#e0589c', '#ffb0d0']];
const Y = (l, u) => lerp(276, 138, u) - l * 40 + Math.sin(u * Math.PI) * 13;

export const scene = dung({
  ten: 'Cáp treo núi tuyết', mat: [58, 48, 18], phao: [20, 200, 20, 80], chan: 220,
  moc: ['Đường cáp mới căng', 'Cabin đầu tiên', 'Cáp treo hoạt động', 'Du khách lên núi', 'Mùa trượt tuyết'],
  cho(n) { const L = Math.min(4, Math.ceil(n / 8.8)), ra = []; let con = n; for (let l = 0; l < L; l++) { const m = Math.ceil(con / (L - l)); con -= m; for (let i = 0; i < m; i++) { const u = 0.035 + ((i + 0.5) / m) * 0.9; ra.push({ l, u, x: u * S, y: Y(l, u), k: Math.min(1.7, 290 / m / 25, L > 1 ? 1.12 : 2) }); } } return ra; },
  nen(s, c) {
    const D = ['#4c608c', '#647ca4', '#8498bc', '#a8bcd4'];
    nui(s, 40, 84, 230, 108, D, TUYET, 3); nui(s, 150, 70, 240, 120, D, TUYET, 11); nui(s, 264, 24, 260, 170, ['#3c5080', '#546c98', '#7890b4', '#a0b4d0'], TUYET, 6);
    for (let x = 0; x < S; x++) { const top = R(214 - (x / S) ** 1.6 * 74 + 5 * Math.sin(x / 23) + 2 * Math.sin(x / 9)); for (let y = top; y < S; y++) { const g = Math.sin((x * 0.7 + y) / 17 + Math.sin(y / 19) * 1.4); s.set(x, y, y - top < 2 ? '#fdfeff' : pick(TUYET, 2.8 + g * 0.8 - (y - top) / 230 + dither(x, y) * 0.8)); } }
    for (let l = 0; l < 3; l++) for (let y = 176; y < S; y++) { const x = 286 - (y - 176) * (0.9 + l * 0.42) + Math.sin((y + l * 23) / 11) * 7; s.rect(R(x), y, 1, 1, '#a4bce0'); s.rect(R(x) + 3, y, 1, 1, '#a4bce0'); } // vệt trượt
  },
  ve(s, c) {
    const T = [['#143038', '#1c4448', '#2c5c58', '#447c68'], ['#a8c0e4', '#f4f8fc']];
    for (let i = 0; i < 34; i++) { const x = hash(i, 1) * S, y = 224 - (x / S) ** 1.6 * 74 + hash(i, 2) * 40; if (Math.abs(x - 268) > 24) thong(s, x, y, 15 + hash(i, 3) * 13, ...T); }
    const L = c.cho.at(-1).l;
    for (let l = L; l >= 0; l--) { for (const u of [0.3, 0.68]) { const x = R(u * S), y = R(Y(l, u)); if (l === 0) { s.rect(x - 3, y - L * 40 - 4, 6, 110 + L * 40, '#2c3450'); for (let j = y - L * 40 - 3; j < y + 105; j++) { s.rect(x - 2, j, 2, 1, '#a8b4cc'); s.rect(x, j, 2, 1, '#6c7894'); } } s.rect(x - 9, y - 3, 18, 4, '#2c3450'); s.rect(x - 8, y - 2, 16, 2, '#c4cce0'); s.rect(x - 9, y + 1, 3, 3, '#e0ac2c'); s.rect(x + 6, y + 1, 3, 3, '#e0ac2c'); }
      for (let x = 0; x < S; x++) { const y = R(Y(l, x / S)); s.set(x, y, '#2c3450'); if ((x & 1) === 0) s.set(x, y - 5, '#7c88a8'); } }
    // nhà ga dưới và nhà nghỉ trên đỉnh
    vat(s, 8, 312, 60, 62, (t, cx, b) => { t.rect(cx - 26, b - 32, 52, 33, '#a8703c'); for (let y = 0; y < 33; y += 4) t.rect(cx - 26, b - y, 52, 1, '#7a4a28'); for (const x of [2, 13]) { t.rect(cx + x, b - 25, 8, 9, '#fff4dc'); t.rect(cx + x + 1, b - 24, 6, 7, '#ffe27a'); } for (let y = 0; y < 16; y++) { const w = 31 - y * 1.5; for (let x = -w; x <= w; x++) t.set(R(cx + x), b - 32 - y, pick(TUYET, 3.5 - x / 20 + (y < 2 ? -1.6 : 0) + dither(R(x), y))); } });
    vat(s, 296, 158, 56, 48, (t, cx, b) => { t.rect(cx - 20, b - 18, 40, 19, '#c8604c'); for (let x = -20; x < 20; x += 4) t.rect(cx + x, b - 18, 1, 19, '#943c34'); for (const x of [-15, -4, 8]) { t.rect(cx + x, b - 14, 7, 7, '#fff4dc'); t.rect(cx + x + 1, b - 13, 5, 5, c.p > 0.1 ? '#ffe27a' : '#5c6c8c'); } for (let y = 0; y < 14; y++) { const w = 24 - y * 1.6; for (let x = -w; x <= w; x++) t.set(R(cx + x), b - 18 - y, pick(TUYET, 3.6 - x / 16 + (y < 2 ? -1.6 : 0) + dither(R(x), y))); } t.rect(cx + 8, b - 36, 5, 9, '#7c6470'); t.rect(cx + 8, b - 37, 5, 2, '#fdfeff'); });
    if (c.p > 0.35) coDuoi(s, 262, 30, 15, '#ff5a48');
    c.cho.forEach((o, i) => { if (c.topics[i] <= 0.01) { const x = R(o.x), y = R(o.y); s.rect(x - 1, y - 1, 3, 3, '#2c3450'); line(s, x, y, x, y + 7 * o.k, '#2c3450'); s.rect(x - 3, R(y + 7 * o.k), 7, 2, '#7c88a8'); c.o(i, o.x, o.y + 8 * o.k, 20 * o.k, 20 * o.k); } });
    for (const [x, y, h] of [[312, 322, 66], [292, 324, 44], [52, 324, 38], [70, 322, 26]]) thong(s, x, y, h, ...T);
    if (c.p > 0.5) vat(s, 246, 312, 60, 40, (t, cx, b) => { for (const [x, m] of [[-20, '#3488d0'], [-8, '#e8ac2c'], [4, '#d8443c'], [16, '#34ac70']]) { t.rect(cx + x, b - 20, 3, 21, m); t.rect(cx + x + 4, b - 18, 3, 19, m); t.rect(cx + x, b - 14, 7, 1, '#fdfeff'); } t.rect(cx - 24, b - 9, 50, 3, '#a8703c'); });
  },
  sau(c) {
    c.cb = c.cho.map((o, i) => { const k = o.k, q = c.topics[i]; if (q <= 0.01) return null; const w = R(18 * k), h = R(17 * k), t0 = R(8 * k), m = MAU[i % 7], qua = c.passed[i]; return c.hinh(w + 6, h + t0 + 10, (t) => {
      const x = 3, y = t0 + 2; t.rect(x + (w >> 1) - 1, 1, 3, 2, '#c4cce0'); line(t, x + w / 2, 2, x + w / 2, y, '#4c5878', k > 1.2 ? 2 : 1);
      const len = R(h * Math.min(1, 0.35 + q * 0.75)); for (let b = h - len; b < h; b++) { const e = b < 1 || b > h - 2 ? 2 : b < 2 || b > h - 3 ? 1 : 0; for (let a = e; a < w - e; a++) t.set(x + a, y + b, pick(m, 1.9 - (a / w) * 1.4 + dither(a, b) * 0.5)); }
      if (q > 0.45) { const a = R(3 * k), b = R(8 * k); t.rect(x + 2, y + a, w - 4, b, qua || c.v === 2 ? '#fff3b8' : '#c4e8f8'); t.rect(x + (w >> 1), y + a, 1, b, m[0]); t.rect(x + 2, y + a, w - 4, 1, '#ffffff'); if (q > 0.8) for (const [d, e] of [[0.28, '#d8443c'], [0.7, '#3488d0']]) { t.rect(R(x + w * d) - 1, y + a + b - R(5 * k), Math.max(2, R(3 * k)), R(2.4 * k), '#f2c49a'); t.rect(R(x + w * d) - 1, y + a + b - R(2.6 * k), Math.max(2, R(3 * k)), R(2.6 * k), e); } }
      if (q > 0.7) { t.rect(x, y + h - R(4 * k), w, Math.max(1, R(1.4 * k)), '#fdfeff'); for (let a = 1; a < w - 1; a++) t.rect(x + a, y - 1, 1, hash(a, i) > 0.4 ? 2 : 1, '#fdfeff'); }
      if (qua) { for (let a = 0; a < w; a += 4) { t.rect(x + a, y + h, 3, 2, ['#ffe27a', '#ff6a58', '#8fd8ff'][(a >> 2) % 3]); t.rect(x + a + 1, y + h + 2, 1, 1, '#ffe27a'); } }
    }, '#1c2444', true); });
  },
  tren(g, t, c) {
    khoi(g, t, 306, 118, 0.6, 26, 10);
    for (let i = 0; i < 1 + R(c.p * 6); i++) { // người trượt tuyết
      const u = (t * (0.05 + (i % 3) * 0.012) + i * 0.19) % 1, y = 178 + u * 136, x = 286 - (y - 176) * (0.9 + (i % 3) * 0.42) + Math.sin((y + (i % 3) * 23) / 11) * 7, z = u > 0.4; g.fillStyle = c.m('#2c3450'); g.fillRect(R(x - 4), R(y), z ? 9 : 6, 1); g.fillStyle = c.m(MAU[i % 7][1]); g.fillRect(R(x - 1), R(y - (z ? 7 : 5)), z ? 4 : 3, z ? 5 : 4); g.fillStyle = c.m('#f2c49a'); g.fillRect(R(x), R(y - (z ? 10 : 7)), z ? 3 : 2, z ? 3 : 2); g.fillStyle = 'rgba(255,255,255,.8)'; g.fillRect(R(x + 4), R(y - 1), 3, 2);
    }
    c.cho.forEach((o, i) => { const im = c.cb[i]; if (!im) return; const u = o.u + Math.sin(t * 0.16 + o.l * 2) * 0.014, x = u * S, y = Y(o.l, u); if (c.passed[i]) quang(g, x, y + 16 * o.k, R(17 * o.k), '#ffd766', c.v === 0 ? 0.6 : 1); g.drawImage(im, R(x - im.width / 2 + Math.sin(t * 1.2 + i) * 0.8), R(y - 1)); c.o(i, x, y + 16 * o.k, 20 * o.k, 22 * o.k); });
    g.fillStyle = '#ffffff'; for (let i = 0; i < 30; i++) { const y = (hash(i, 1, 14) * S + t * (9 + (i % 4) * 5)) % S, x = (hash(i, 2, 14) * S + Math.sin(t * 0.7 + i) * 9 + S) % S; g.fillRect(R(x), R(y), i % 5 === 4 ? 2 : 1, i % 5 === 4 ? 2 : 1); }
  },
});
