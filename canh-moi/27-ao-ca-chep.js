// Ao cá chép nhìn từ trên xuống: mỗi chủ đề là một chú cá, từ cá con tới cá chép rực rỡ.
import { dung, hash, dither, R, S, pick, rai, da, oval, cau, line, tan, quang, vat, bong } from './bo-ve.js';

const CA = [['#ffffff', '#f0502c', '#ff9468'], ['#ffc040', '#f08820', '#ffe898'], ['#ffffff', '#30303c', '#f0502c'], ['#f8783c', '#d84420', '#ffb880'], ['#e8ecf4', '#8cb0d4', '#ffffff'], ['#3c4454', '#f0a030', '#6c7890'], ['#fff0d0', '#e8a0a8', '#ffffff']];
const bo = (x, y) => { const dx = (x - 160) / 166, dy = (y - 158) / 166, a = Math.atan2(dy, dx); return Math.max(Math.abs(dx), Math.abs(dy)) * 0.45 + Math.hypot(dx, dy) * 0.62 + 0.03 * Math.sin(a * 5 + 1) + 0.02 * Math.sin(a * 11); }; // < 1 là trong ao

function caChep(t, m, L, g, cha, i, q, qua) { // L: nửa chiều dài, g: hướng, cha: nhịp quẫy
  const [a, b, d] = m, C = t.w / 2, ux = Math.cos(g), uy = Math.sin(g);
  const D = (dai, e, c) => { t.set(R(C + ux * dai - uy * e), R(C + uy * dai + ux * e), c); };
  for (let s = -L; s <= L; s += 0.5) { // thân: đầu ở +L
    const u = (s + L) / (2 * L), w = L * 0.36 * Math.pow(Math.sin(Math.min(1, u * 0.86 + 0.1) * Math.PI), 0.72), cong = Math.sin(u * 3.2 + cha) * (1 - u) * L * 0.24;
    for (let e = -w; e <= w; e += 0.5) { const dom = Math.sin(u * 11 + i * 2.1) * Math.cos((e / w) * 1.7 + i) > 0.18 - q * 0.12; D(s, e + cong, q < 0.35 ? (Math.abs(e) > w * 0.6 ? '#4c6464' : '#7c9490') : dom ? b : Math.abs(e) > w * 0.72 ? d : a); }
    if (u > 0.3 && u < 0.72) D(s, cong, q < 0.35 ? '#a4b8b0' : b);
  }
  const duoi = Math.sin(cha) * L * 0.24; for (let s = 0; s < L * 0.62; s += 0.5) for (let e = -s * 0.6; e <= s * 0.6; e += 0.5) if (Math.abs(e) > s * 0.14 || s < L * 0.3) D(-L - s + 1, e + duoi + Math.sin(cha + s * 0.2) * s * 0.3, q < 0.35 ? '#5c7474' : Math.floor(e + 20) % 2 ? d : b);
  for (const h of [-1, 1]) for (let s = 0; s < L * 0.36; s += 0.5) for (let e = 0; e < L * 0.3 - s * 0.5; e += 0.5) D(L * 0.34 - s - e * 0.4, h * (L * 0.32 + e), q < 0.35 ? '#5c7474' : d);
  if (L > 7) for (const h of [-1, 1]) { D(L * 0.74, h * L * 0.2, '#1c1420'); if (L > 11) { D(L * 0.74, h * L * 0.2 + h * 0.7, '#1c1420'); D(L * 1.04, h * L * 0.12, '#c88c50'); D(L * 1.12, h * L * 0.17, '#c88c50'); } }
  if (qua) for (let s = -L * 0.3; s < L * 0.6; s += 2.6) D(s, 0, '#ffe27a');
}

export const scene = dung({
  ten: 'Ao cá chép', troi: false, phao: false, tenBienThe: ['Buổi sáng', 'Buổi chiều', 'Đêm trăng'],
  moc: ['Mặt ao phẳng lặng', 'Cá con xuất hiện', 'Đàn cá lớn dần', 'Ao đầy sắc màu', 'Ao cá phú quý'],
  cho(n) { return rai(n, 34, 286, 34, 284, { lech: 0.34, seed: 21 }).map((o, i) => ({ ...o, L: Math.min(24, o.o * 0.36), r: Math.min(26, o.o * 0.3), dir: hash(i, 3) > 0.5 ? 1 : -1, pha: hash(i, 4) * 6.28 })); },
  nen(s, c) {
    for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) {
      const e = bo(x, y);
      if (e < 1) { const v = Math.sin(x / 17 + Math.sin(y / 13) * 1.6) + Math.sin(y / 19 - x / 41); s.set(x, y, pick(['#1c5c64', '#24707a', '#34888c', '#50a49c', '#7cc0ac'], 1.5 + v * 0.45 + (e > 0.84 ? (e - 0.84) * 11 : 0) + dither(x, y) * 0.9)); if (e < 0.9 && hash(x >> 2, y >> 2, 5) > 0.985) s.set(x, y, '#8cb8a4'); }
      else s.set(x, y, pick(['#3c6c34', '#54883c', '#70a448', '#98c45c'], 1.5 + (hash(x >> 1, y >> 1, 3) - 0.5) * 1.8 + dither(x, y)));
    }
    for (let i = 0; i < 40; i++) { const x = 50 + hash(i, 1, 6) * 220, y = 40 + hash(i, 2, 6) * 230; if (bo(x, y) < 0.92) { oval(s, x, y, 2 + hash(i, 3) * 4, 1.6 + hash(i, 4) * 2.4, i % 2 ? '#2c6c70' : '#3c8484'); } }
  },
  ve(s, c) {
    const D = ['#4c4c5c', '#6c6c7c', '#9090a0', '#b8b8c0', '#dcdcdc']; let i = 0;
    for (let a = 0; a < 6.283; ) { let r = 60; while (bo(160 + Math.cos(a) * r, 158 + Math.sin(a) * r) < 1.02) r++; const w = 9 + hash(i, 7) * 8, x = 160 + Math.cos(a) * r, y = 158 + Math.sin(a) * r; bong(s, x + 2, y + 5, w, 5, 90); vat(s, x, y + w * 0.6, w * 2.3, w * 1.7, (t, cx, b) => da(t, cx, b - w * 0.62, w, w * 0.66, D, i), '#2c3038'); if (hash(i, 8) > 0.55) tan(s, x + 4, y - w * 0.4, w * 0.5, w * 0.24, ['#4c843c', '#74ac4c', '#a4d068'], i); a += (w * 1.62) / r; i++; }
    for (const [x, y, r] of [[8, 14, 26], [312, 10, 28], [6, 312, 28], [316, 314, 30], [300, 40, 14], [20, 290, 13]]) tan(s, x, y, r, r * 0.86, ['#1c4c30', '#2c6c3c', '#489050', '#78b85c', '#b0dc78'], x + y);
    for (let j = 0; j < 26; j++) { const x = [16, 304, 30, 292][j % 4] + (hash(j, 1) - 0.5) * 44, y = [18, 20, 306, 300][j % 4] + (hash(j, 2) - 0.5) * 30; if (c.p * 1.2 > hash(j, 5)) { s.rect(R(x) - 2, R(y), 5, 1, ['#ff9ad0', '#ffffff', '#ffd447'][j % 3]); s.rect(R(x), R(y) - 2, 1, 5, ['#ff9ad0', '#ffffff', '#ffd447'][j % 3]); s.set(x, y, '#e88420'); } }
    // tre bên góc
    for (const [x, y, l] of [[300, 0, 118], [314, 20, 96], [290, -8, 88]]) { for (let k = 0; k < l; k++) { const px = x - k * 0.42, py = y + k * 0.8; s.rect(R(px) + 5, R(py) + 7, 2, 1, '#1c4c50'); } for (let k = 0; k < l; k++) { const px = x - k * 0.42, py = y + k * 0.8; s.rect(R(px), R(py), 3, 1, k % 14 === 0 ? '#e0e8a0' : '#7cac48'); s.set(px + 2, py, '#4c7c38'); if (k % 14 === 7) for (let e = 0; e < 13; e++) { s.rect(R(px - e), R(py + e * 0.3), 1, 2 - (e > 9 ? 1 : 0), '#5c9c44'); s.rect(R(px + 2 + e), R(py + e * 0.5), 1, 2 - (e > 9 ? 1 : 0), '#8cc45c'); } } }
  },
  sau(c) {
    c.la = Array.from({ length: 4 }, (_, i) => c.hinh(34, 34, (t) => { const r = 9 + i * 2; for (let y = -r; y <= r; y++) for (let x = -r; x <= r; x++) { const d = Math.hypot(x, y), g = Math.atan2(y, x); if (d > r || (Math.abs(g - 0.5 - i) < 0.24 && d > 2)) continue; t.set(17 + x, 17 + y, d > r - 1.2 ? '#a4d878' : Math.abs(((g * 1.6 + 9) % 1) - 0.5) < 0.07 ? '#8cc468' : pick(['#2c7444', '#409454', '#64b464'], 1.2 - (x + y) / r * 0.6 + dither(x + 40, y + 40) * 0.7)); } }, '#143c34'));
    c.sen = [['#e0509c', '#ff94c4', '#ffd8ea'], ['#e8d0e4', '#ffffff', '#ffffff']].map(([a, b, d]) => c.hinh(24, 24, (t) => { for (const [n, r, w, m] of [[8, 8, 3, a], [7, 5.4, 2.8, b], [5, 2.8, 2.2, d]]) for (let j = 0; j < n; j++) { const g = (j / n) * 6.28 + r; for (let k = 0; k < r; k += 0.5) { const z = Math.sin((k / r) * 2.6 + 0.4) * w * 0.7; for (let e = -z; e <= z; e += 0.5) t.set(R(12 + Math.cos(g) * k - Math.sin(g) * e), R(12 + Math.sin(g) * k + Math.cos(g) * e), k > r - 1.4 ? m : e < 0 ? m : m); } } oval(t, 12, 12, 1.8, 1.8, '#ffe27a'); }, '#6c2c4c', true));
    c.hc = c.cho.map((o, i) => { const q = c.topics[i], L = Math.max(4, o.L * (0.34 + 0.66 * q)), W = R(L * 3.6 + 4) | 1, bo1 = {}; return { L, W, lay(g, n) { const k = `${g},${n}`; return (bo1[k] ||= c.hinh(W, W, (t) => caChep(t, CA[i % 7], L, (g / 24) * 6.283, (n / 4) * 6.283, i, q, c.passed[i]), q < 0.35 ? '#24484c' : '#5c2c24')); } }; });
  },
  duoi(g, t, c) {
    if (c.v === 2) { const x = 92 + Math.sin(t * 0.7) * 1.5; g.fillStyle = 'rgba(255,248,216,.8)'; for (let j = -13; j <= 13; j++) { const w = Math.sqrt(169 - j * j); g.fillRect(R(x - w + Math.sin(t * 2 + j * 0.6) * 1.4), 84 + j, R(w * 2), 1); } }
    const D = c.hc; g.globalAlpha = 1;
    c.cho.forEach((o, i) => {
      const q = c.topics[i], v = 0.34 + (i % 3) * 0.07, a = o.pha + t * v * o.dir, x = o.x + Math.cos(a) * o.r, y = o.y + Math.sin(a) * o.r * 0.72, dx = -Math.sin(a) * o.dir, dy = Math.cos(a) * 0.72 * o.dir, h = ((R((Math.atan2(dy, dx) / 6.283) * 24) % 24) + 24) % 24, n = Math.floor(t * 5 + i) % 4, d = D[i]; c.o(i, x, y, d.L * 2.1, d.L * 1.8);
      if (q <= 0.01) { g.fillStyle = '#a4d4c4'; for (let e = 0; e < 3; e++) { const r = 2 + e * 2 + (t * 3 + i) % 2; for (let j = 0; j < 10; j++) if ((j + e) % 2) g.fillRect(R(o.x + Math.cos(j * 0.628) * r * 1.4), R(o.y + Math.sin(j * 0.628) * r), 1, 1); } g.fillStyle = '#f4dca4'; g.fillRect(o.x - 1, o.y - 1, 2, 2); c.o(i, o.x, o.y, 18, 16); return; }
      const im = d.lay(h, n); g.globalAlpha = 0.28; g.fillStyle = '#0c3038'; g.fillRect(R(x - d.L * 0.7 + 4), R(y - d.L * 0.3 + 7), R(d.L * 1.4), R(d.L * 0.6)); g.globalAlpha = 1;
      if (c.passed[i]) quang(g, x, y, R(d.L * 1.2), '#ffd766', 0.7); g.drawImage(im, R(x - d.W / 2), R(y - d.W / 2));
    });
    g.fillStyle = 'rgba(224,255,244,.5)'; for (let i = 0; i < 22; i++) { const x = 40 + hash(i, 5, 2) * 230, y = 40 + hash(i, 6, 2) * 236; if (bo(x, y) < 0.9 && Math.sin(t * 1.5 + i * 2) > 0) g.fillRect(R(x + Math.sin(t + i) * 4), R(y), 5 + (i % 5) * 2, 1); }
    const VT = [[62, 66, 2, 0], [84, 52, 0, 1], [252, 232, 3, 0], [230, 252, 1, -1], [56, 232, 1, 1], [72, 250, 3, -1], [262, 104, 0, 0], [158, 44, 1, -1], [270, 212, 0, 1], [46, 150, 2, -1], [160, 276, 2, 1]], sl = 3 + R(c.p * 8);
    VT.slice(0, sl).forEach(([x, y, k, s], i) => { const dx = Math.sin(t * 0.5 + i) * 1.4; g.globalAlpha = 0.3; g.fillStyle = '#0c3038'; g.fillRect(R(x - 8 + dx), y - 3, 20, 14); g.globalAlpha = 1; g.drawImage(c.la[k], R(x - 17 + dx), y - 17); if (s >= 0 && c.p * 11 > i + 0.4) g.drawImage(c.sen[s], R(x - 12 + dx), y - 14); });
  },
  tren(g, t, c) { for (let i = 0; i < 2; i++) { const u = (t * 0.35 + i * 0.5) % 1, k = Math.floor(t * 0.35 + i * 0.5), x = 70 + hash(k, i, 3) * 180, y = 70 + hash(k, i, 4) * 170, r = u * 17; g.fillStyle = `rgba(230,255,248,${0.6 * (1 - u)})`; for (let j = 0; j < 28; j++) g.fillRect(R(x + Math.cos(j * 0.2244) * r), R(y + Math.sin(j * 0.2244) * r * 0.8), 1, 1); } const x = 160 + Math.sin(t * 0.5) * 100, y = 120 + Math.sin(t * 0.83) * 70, f = Math.floor(t * 14) % 2; if (c.p > 0.2) { g.fillStyle = c.m('#e0503c'); g.fillRect(R(x), R(y), 9, 1); g.fillRect(R(x) + 8, R(y) - 1, 3, 3); g.fillStyle = 'rgba(224,248,255,.85)'; g.fillRect(R(x) + 5, R(y) - 5 + f, 2, 5 - f); g.fillRect(R(x) + 5, R(y) + 1, 2, 5 - f); g.fillRect(R(x) + 2, R(y) - 4 + f, 2, 4 - f); g.fillRect(R(x) + 2, R(y) + 1, 2, 4 - f); } },
  cham(x, y, fx, c) { if (bo(x, y) > 1) return null; fx.emit(14, (i) => ({ x, y, vx: Math.cos(i * 0.45) * 26, vy: Math.sin(i * 0.45) * 20, life: 0.8, color: '#e6fff8', w: 2, h: 1 })); return `Tõm! Mặt nước gợn sóng · ${R(c.p * 100)}%`; },
});
