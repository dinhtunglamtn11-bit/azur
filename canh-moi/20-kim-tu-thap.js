// Kim tự tháp và ốc đảo: mỗi chủ đề là một khối đá, xếp dần lên tới chóp vàng.
import { dung, hash, dither, R, S, doan, hills, pick, vat, bong, coDua, line, oval, cau, da, nguoi, poly, glints, mirror, quang, tan, tru } from './bo-ve.js';

const CX = 150, DAY = 262, CAO = 172, NUA = 122, HONG = 40; // đáy, chiều cao, nửa mặt trước, bề ngang mặt tối
const DAX = ['#a06c34', '#c48c48', '#dcac60', '#f0c880', '#fce4a8'], TOI = ['#6c4430', '#845838', '#9c6c44'];

export const scene = dung({
  ten: 'Kim tự tháp', gio: [0, 1, 2], mat: [262, 54, 20], phao: [30, 290, 20, 90],
  bang: { 0: { troi: ['#4ca0dc', '#74b8e4', '#a0d0ec', '#cce4ec', '#f0ecd4', '#fce4b0'] } },
  moc: ['Nền móng trên cát', 'Những khối đá đầu tiên', 'Tháp cao dần', 'Gần chạm đỉnh', 'Chóp vàng tỏa sáng'],
  cho(n) {
    let r = 1; while ((r * (r + 1)) / 2 < n) r++;
    const dem = Array.from({ length: r }, (_, j) => r - j); let thua = dem.reduce((a, b) => a + b, 0) - n;
    for (let j = 0; thua > 0; j = (j + 1) % r) if (dem[j] > 1 && (j === r - 1 || dem[j] > dem[j + 1] || true)) { if (dem[j] - 1 >= (dem[j + 1] || 1)) { dem[j]--; thua--; } else if (dem.every((d, a) => a === r - 1 || d - 1 < dem[a + 1] || d <= 1)) { dem.pop(); thua -= 1; r--; j = -1; if (thua < 0) { dem[0]++; thua++; } } }
    const h = CAO / dem.length, ra = [];
    dem.forEach((m, j) => { for (let i = 0; i < m; i++) ra.push({ j, i, m, h, y1: DAY - j * h, y0: DAY - (j + 1) * h, x: 0, y: DAY - (j + 0.5) * h }); });
    const W = (y) => ((y - (DAY - CAO)) / CAO) * NUA; ra.forEach((o) => { o.W = W; o.x = CX - 14 + (o.m > 1 ? ((o.i + 0.5) / o.m - 0.5) * 2 : 0) * W(o.y); }); return ra;
  },
  nen(s, c) {
    for (const [x, h, w] of [[276, 58, 46], [306, 38, 32], [22, 34, 30]]) for (let y = 0; y < h; y++) { const r = (y / h) * w; for (let a = -r; a <= r; a++) { const px = R(x + a), py = 214 - h + y; s.set(px, py, pick(['#b08c70', '#c8a484', '#dcbc98', '#ecd0a8'], (a < r * 0.3 ? 2.5 : 0.8) + (py % 4 ? 0 : -0.5) + dither(px, py) * 0.7)); } }
    hills(s, 212, 8, 52, 1, ['#fce4ac', '#ecca88', '#dcb470', '#cca05c'], S); hills(s, 226, 10, 38, 4, ['#fce8b4', '#f0d090', '#e0ba74', '#d0a660'], S);
    for (let x = 0; x < S; x++) for (let y = R(250 + 4 * Math.sin(x / 41 + 2)); y < S; y++) s.set(x, y, pick(['#c09450', '#d4ac68', '#e8c484', '#f4d8a0', '#fff0c8'], 2.6 + Math.sin(y * 0.4 + Math.sin(x / 27 + y / 40) * 2.4) * 0.7 - (y - 250) / 90 + dither(x, y) * 0.9));
    for (let y = -10; y <= 10; y++) for (let x = -60; x <= 60; x++) { const d = (x / 58) ** 2 + (y / 10) ** 2 + Math.sin(x / 7) * 0.08; if (d < 1) s.set(58 + x, 300 + y, d > 0.86 ? '#8cb860' : d > 0.76 ? '#5c8c4c' : pick(['#6cc4dc', '#48a8cc', '#3488b4', '#2c7098'], (y + 10) / 7 + dither(58 + x, 300 + y))); } // hồ ốc đảo
  },
  ve(s, c) {
    const W = c.cho[0].W;
    bong(s, CX + 60, DAY + 2, 126, 7, 70);
    for (let y = DAY - CAO; y <= DAY; y++) { // bóng dáng mờ của tháp sẽ xây
      const w = W(y), a = CX - 14 - w, b = CX - 14 + w, e = b + (w / NUA) * HONG; for (let x = a; x <= e; x++) { const px = R(x); if (x - a < 1 || e - x < 1 || Math.abs(x - b) < 0.6 ? (y + px) % 4 < 2 : y > DAY - 8 || (px + y * 2) % 7 === 0 && (y & 1)) s.set(px, y, x < b ? '#e8d0a0' : '#c4a070'); }
    }
    c.cho.forEach((o, i) => {
      const q = c.topics[i], qua = c.passed[i], cuoi = o.i === o.m - 1, cao = R((o.y1 - o.y0) * doan(q, 0, 0.6)), hx = hash(i, 3), tho = q < 0.9;
      const X = (u, y) => CX - 14 + (u - 0.5) * 2 * W(y);
      if (q > 0.01) for (let y = R(o.y1) - cao; y < R(o.y1); y++) {
        const x0 = X(o.i / o.m, y), x1 = X((o.i + 1) / o.m, y), hg = Math.floor((o.y1 - y) / 7), le = (o.y1 - y) % 7 < 1 || y - (R(o.y1) - cao) < 1, vien = R(o.y1) - y <= 1 || y - o.y0 < 1.5;
        for (let x = R(x0); x <= R(x1); x++) { const mach = (x - R(x0) + hg * 6) % 13 === 0, me = x - x0 < 1 || x1 - x < 1; s.set(x, y, me || vien ? (qua ? '#ffc83a' : '#9c6c38') : le || mach ? '#c08c4c' : pick(DAX, (qua ? 3 : 2.5) + (hash(Math.floor((x + hg * 6) / 13), hg, i) - 0.5) * 1.3 - ((x - X(0, y)) / (2 * W(y) + 1)) * 0.8 + dither(x, y) * 0.7 + (tho && hash(x, y) > 0.86 ? -1 : 0))); }
        if (cuoi) for (let x = R(x1) + 1; x <= x1 + (W(y) / NUA) * HONG; x++) s.set(x, y, le || (x + hg * 5) % 11 === 0 ? '#5c3828' : pick(TOI, 1.2 + dither(x, y) + (hash(x >> 2, hg, 4) - 0.5)));
      }
      if (q > 0.01 && q < 0.6) { const y = R(o.y1) - cao, x0 = R(X(o.i / o.m, y)), x1 = R(X((o.i + 1) / o.m, y)); for (const x of [x0 + 2, x1 - 3]) s.rect(x, y - 9, 2, 12, '#85532c'); s.rect(x0, y - 6, x1 - x0, 2, '#cf9a5e'); }
      if (q >= 0.9) { // hình khắc: mắt, chim, mặt trời, sóng, chìa khóa
        const g = Math.min(2, Math.max(1, Math.floor(o.h / 15))), m = qua ? '#ffe27a' : '#8c5c2c', K = [['..ooo..', '.o...o.', 'o..o..o', '.o...o.', '..ooo..', '..o.o..'], ['.oo....', 'oooo...', '..ooooo', '..oooo.', '...o.o.', '..oo.oo'], ['...o...', '.o.o.o.', '..ooo..', 'ooooooo', '..ooo..', '.o.o.o.'], ['.......', 'o.o.o.o', '.o.o.o.', '.......', 'o.o.o.o', '.o.o.o.'], ['..ooo..', '..o.o..', '..ooo..', 'ooooooo', '...o...', '...o...']][i % 5];
        const bx = R(o.x - 3.5 * g), by = R(o.y - 3 * g); if (qua) s.rect(bx - 2, by - 2, 7 * g + 4, 6 * g + 4, '#8c5820'); K.forEach((r, y) => [...r].forEach((a, x) => { if (a === 'o') s.rect(bx + x * g, by + y * g, g, g, m); })); if (qua) c.den(o.x, o.y, Math.min(20, o.h * 0.8), '#ffd766');
      }
      const w = (2 * W(o.y)) / o.m; c.o(i, o.x, o.y, w, o.h);
    });
    if (c.p >= 0.98) { for (let y = 0; y < 17; y++) { const w = W(DAY - CAO + y) + 1; for (let x = -w; x <= w + (w / NUA) * HONG; x++) s.set(R(CX - 14 + x), DAY - CAO + y - 1, x < w * 0.5 ? (dither(R(x), y) > 0 ? '#fff3b8' : '#ffe27a') : '#ffb648'); } c.den(CX - 14, DAY - CAO + 6, 34, '#ffe27a'); }
    // tượng nhân sư
    vat(s, 268, 292, 86, 52, (t, cx, b) => {
      const m = ['#84562c', '#ac7c40', '#d0a05c', '#ecc484']; for (let y = 0; y < 19; y++) for (let x = -16; x < 40; x++) { if (y > 15 + Math.sin(x / 9) * 3 || (x > 34 && y > 13)) continue; t.set(cx + x, b - y, pick(m, 1.2 + y / 11 + (y % 5 ? 0 : -0.6) + dither(cx + x, y) * 0.7)); } t.rect(cx - 38, b - 7, 26, 8, m[2]); t.rect(cx - 38, b - 7, 26, 1, m[3]); for (const x of [-36, -33, -30]) t.rect(cx + x, b - 3, 1, 3, m[0]);
      for (let y = 0; y < 24; y++) { const w = y < 6 ? 6 + y * 0.8 : 11 + (y - 6) * 0.14; for (let x = -w; x <= w; x++) t.set(R(cx - 14 + x), b - 42 + y, Math.abs(x) > 6 ? (y % 4 < 2 ? '#2c6c94' : '#f0c040') : pick(m, 2.4 - x / 9 + dither(R(x), y) * 0.5)); } t.rect(cx - 18, b - 34, 2, 2, '#3a2414'); t.rect(cx - 12, b - 34, 2, 2, '#3a2414'); t.rect(cx - 15, b - 31, 2, 2, m[1]); t.rect(cx - 17, b - 27, 6, 1, m[0]); t.rect(cx - 15, b - 45, 2, 4, '#f0c040'); t.rect(cx - 15, b - 23, 3, 6, '#2c6c94');
    }, '#4a2c1c');
    coDua(s, 20, 296, 62, -8, 1); coDua(s, 96, 298, 50, 10, 4); if (c.p > 0.3) coDua(s, 6, 304, 44, -4, 7); for (const [x, y, r] of [[8, 306, 9], [106, 302, 7], [36, 312, 8]]) tan(s, x, y, r, r * 0.7, ['#3c6c34', '#588c3c', '#80ac4c', '#acd068'], x);
    if (c.p > 0.25) vat(s, 122, 306, 34, 26, (t, cx, b) => { poly(t, [[cx - 15, b], [cx - 6, b - 21], [cx + 7, b - 21], [cx + 15, b]], (x, y, u) => (Math.floor(u * 6) % 2 ? '#c8483c' : '#fff0d0')); t.rect(cx - 3, b - 12, 6, 13, '#4a2430'); });
  },
  duoi(g, t) { glints(g, t, 292, '#d8f4f8', 8, 16, 90, 308); },
  tren(g, t, c) {
    c.nho.ld ||= [0, 1].map((f) => c.hinh(30, 28, (s) => { const m = ['#8c5c34', '#b88450', '#dcac74']; for (let y = 0; y < 8; y++) for (let x = 0; x < 16; x++) s.set(6 + x, 11 + y, pick(m, 1.7 - y * 0.2 + dither(x, y) * 0.5)); cau(s, 14, 10, 4, 4, m); for (const [x, d] of [[7, f], [10, -f], [18, -f], [21, f]]) s.rect(x + d, 18, 2, 8, m[0]); s.rect(21, 7, 3, 8, m[1]); s.rect(23, 3, 6, 4, m[2]); s.rect(27, 5, 2, 2, m[1]); s.set(25, 4, '#1c1410'); s.rect(10, 9, 9, 4, ['#c8483c', '#c8483c'][f]); s.rect(10, 12, 9, 1, '#ffd447'); s.rect(12, 2, 5, 6, '#fff4e0'); s.rect(13, -1, 4, 3, '#f0d0a8'); }, '#3c2418'));
    for (let i = 0; i < 1 + R(c.p * 3); i++) { const x = ((t * 6 + 330 - i * 34) % 420) - 40, f = Math.floor(t * 3 + i) % 2; g.drawImage(c.nho.ld[f], R(x), 291); }
    if (c.p < 0.98) for (let i = 0; i < 2 + R(c.p * 3); i++) { const u = (t * 0.05 + i / 5) % 1, x = R(296 - u * 96), y = R(280 - (i % 2) * 6); g.fillStyle = c.m('#dcac60'); g.fillRect(x + 8, y - 8, 11, 8); g.fillStyle = c.m('#fce4a8'); g.fillRect(x + 8, y - 8, 11, 1); g.fillStyle = c.m('#c08860'); g.fillRect(x, y - 11, 4, 4); g.fillStyle = c.m('#fff4e0'); g.fillRect(x - 1, y - 7, 5, 5); g.fillStyle = c.m('#c08860'); g.fillRect(x - 1 + (Math.floor(t * 4) % 2), y - 2, 2, 3); g.fillRect(x + 4, y - 6, 4, 1); }
    else { const m = Math.sin(t * 1.5) * 0.2 + 0.8; g.fillStyle = `rgba(255,243,184,${0.16 * m})`; for (let i = 0; i < 8; i++) { const a = (i / 8) * Math.PI * 2 + t * 0.12; for (let r = 18; r < 74; r += 3) g.fillRect(R(CX - 14 + Math.cos(a) * r) - 2, R(DAY - CAO + 6 + Math.sin(a) * r) - 2, 4 + r / 14, 4 + r / 14); } }
  },
});
