// Cối xay gió bên kênh: mỗi chủ đề là một cối xay, xây từ móng lên tới cánh quạt.
import { dung, hash, dither, R, S, doan, hills, dongCo, nuoc, pick, hang, vat, line, tru, oval, tan, cay, bong, coDuoi, mirror, glints, nguoi, block, poly } from './bo-ve.js';

const THAN = [['#8a4a38', '#b0644a', '#d08464', '#e8a884'], ['#a89c8c', '#cfc4b2', '#ece4d4', '#fffaf0'], ['#3c5a48', '#527a5e', '#74a07c', '#a0c4a0'], ['#6a5444', '#8c7058', '#b09070', '#d4b890']];
const TULIP = [['#d8343c', '#ff7a6a'], ['#f0b020', '#ffe27a'], ['#e85a94', '#ffb0cc'], ['#8a4cc0', '#c89aec'], ['#f07a2c', '#ffb878'], ['#f4f0ec', '#ffffff']];
const nua = (u) => 11.5 - u * 4.6; // nửa bề rộng thân theo độ cao

export const scene = dung({
  ten: 'Cối xay gió bên kênh', mat: [262, 60, 19],
  moc: ['Cánh đồng chờ gió', 'Dựng móng', 'Thân cối vươn cao', 'Cánh quạt quay đều', 'Làng cối xay gió'],
  cho: (n) => hang(n, { y0: 190, y1: 276, rong: 45, cao: 62, kMax: 1.75, chong: 0.42, xa: 0.72 }),
  nen(s, c) {
    hills(s, 168, 8, 60, 1, ['#a8d0c4', '#98c4b4', '#88b8a4', '#9cc8a4'], S);
    for (let i = 0; i < 26; i++) { const x = hash(i, 1) * S; tan(s, x, 172 - hash(i, 2) * 5, 8 + hash(i, 3) * 6, 6 + hash(i, 4) * 4, ['#4a8068', '#5c9674', '#74ac80', '#94c494'], i); }
    // tháp chuông làng xa
    s.rect(70, 140, 9, 32, '#b89c94'); s.rect(76, 140, 3, 32, '#9c8080'); poly(s, [[69, 140], [74, 120], [79, 140]], '#6e7c94'); for (const x of [48, 58, 84, 96, 108]) { s.rect(x, 162, 10, 10, '#d8c4b0'); poly(s, [[x - 1, 163], [x + 5, 154], [x + 11, 163]], '#c4705c'); }
    dongCo(s, 174, S, ['#4c8a3a', '#62a344', '#7dba4e', '#9ed060', '#c4e67c']);
    for (let y = 182; y < 292; y++) for (let x = 0; x < S; x++) { // luống hoa chụm về chân trời
      const d = (y - 166) / 126, u = (x - 160) / d / 30 + 40, dai = Math.floor(u), f = u - dai;
      if (f > 0.76 || (y > 222 && y < 226)) continue;
      const m = TULIP[(dai * 5 + 60) % 6], no = c.p * 1.25 > hash(dai, 7) * 0.9 + 0.08, nh = hash(x, y >> 1, 5);
      if (nh < 0.2) s.set(x, y, '#3c7a34'); else if (no && nh > 0.34) s.set(x, y, nh > 0.8 ? m[1] : m[0]); else if (nh > 0.7) s.set(x, y, '#8cc850');
    }
    nuoc(s, 290, S, ['#7cc4dc', '#58a8cc', '#3f8cb8', '#2f719e']);
    for (let x = 0; x < S; x++) { s.rect(x, 287, 1, 3, pick(['#5a3a24', '#7d5533', '#a67a4a'], hash(x >> 2, 3) * 2)); s.set(x, 286, '#c4e67c'); s.set(x, 290, '#2a6488'); }
  },
  ve(s, c) {
    for (const i of c.lop) {
      const o = c.cho[i], k = o.k, q = c.topics[i], m = THAN[i % 4], H = 42 * k * doan(q, 0, 0.62), [hoa] = TULIP[i % 6];
      bong(s, o.x + 3 * k, o.y, 16 * k, 2 + k);
      vat(s, o.x, o.y, 50 * k, 64 * k, (t, cx, b) => {
        t.rect(R(cx - 13 * k), R(b - 3 * k), R(26 * k), R(3 * k) + 1, '#8c8494'); t.rect(R(cx - 13 * k), R(b - 3 * k), R(26 * k), 1, '#c4bcc0');
        if (q <= 0.01) { for (const [x, y] of [[-6, 0], [1, 0], [-3, 1]]) { t.rect(R(cx + x * k), R(b - 7 * k - y * 4 * k), R(6 * k), R(4 * k), '#b0644a'); t.rect(R(cx + x * k), R(b - 7 * k - y * 4 * k), R(6 * k), 1, '#e8a884'); } return; }
        for (let y = 0; y < H; y++) { const u = y / (42 * k), w = nua(u) * k; for (let x = -w; x <= w; x++) { const px = R(cx + x), py = R(b - 3 * k - y); let l = 1.9 - (x / w) * 1.5 + dither(px, py) * 0.6; if (py % 4 === 0 || (px + (py >> 2) * 3) % 7 === 0) l -= 0.45; t.set(px, py, pick(m, l)); } }
        const cua = (u, w, h) => { const y = b - 3 * k - 42 * k * u; if (42 * k * u + h < H) { t.rect(R(cx - w / 2) - 1, R(y - h) - 1, R(w) + 2, R(h) + 2, '#fff6e4'); t.rect(R(cx - w / 2), R(y - h), R(w), R(h), c.passed[i] || c.v === 2 ? '#ffe27a' : '#3c5a78'); t.rect(R(cx), R(y - h), 1, R(h), '#fff6e4'); } };
        if (H > 14 * k) { t.rect(R(cx - 3.5 * k), R(b - 14 * k), R(7 * k), R(11 * k), '#fff6e4'); t.rect(R(cx - 2.5 * k), R(b - 13 * k), R(5 * k), R(10 * k), ['#2f6a94', '#b03a34', '#c48a2c', '#3f7a4c'][i % 4]); }
        cua(0.62, 4 * k, 5 * k);
        if (H > 20 * k) { const y = R(b - 3 * k - 19 * k), w = 15 * k; t.rect(R(cx - w), y, R(w * 2), Math.max(1, R(1.6 * k)), '#5f371d'); t.rect(R(cx - w), y - R(4 * k), R(w * 2), 1, '#85532c'); for (let x = -w; x <= w; x += 4 * k) t.rect(R(cx + x), y - R(4 * k), 1, R(4 * k), '#85532c'); }
        const mu = doan(q, 0.62, 0.8);
        if (mu > 0) for (let y = 0; y < 11 * k * mu; y++) { const w = Math.sqrt(1 - (y / (11.5 * k)) ** 2) * 9 * k; for (let x = -w; x <= w; x++) { const px = R(cx + x), py = R(b - 45 * k - y); t.set(px, py, pick(['#3c2c30', '#5a4240', '#7c5c50', '#a07c68'], 1.8 - (x / w) * 1.3 + (py % 3 ? 0.3 : -0.4) + dither(px, py) * 0.5)); } }
      }, '#30202c');
      if (c.passed[i]) { coDuoi(s, o.x + 1, o.y - 55 * k, 9, '#ff5a48'); for (let j = 0; j < 9; j++) { const x = R(o.x + (j - 4) * 4 * k), y = R(o.y + 1 + (j % 2) * 2); s.rect(x, y - 1, 1, 4, '#3f7e2c'); s.rect(x - 1, y - 4, 3, 3, hoa); s.set(x, y - 4, '#fff3b8'); } c.den(o.x, o.y - 32 * k, 10 * k); }
      c.o(i, o.x, o.y - 26 * k, 32 * k, 54 * k);
    }
    if (c.p > 0.2) for (const [x, y] of [[36, 283], [230, 284], [286, 282]].slice(0, 1 + R(c.p * 2))) nguoi(s, x, y, '#3f7fc4', { non: true });
  },
  sau(c) { // 8 khung quay cho mỗi cỡ cánh
    c.canh = c.cho.map((o, i) => {
      const q = doan(c.topics[i], 0.8, 1); if (q <= 0) return null;
      const L = R((25 * o.k) * (0.5 + 0.5 * q)), key = `${L}-${c.passed[i] ? i % 6 : 'x'}`;
      return (c.nho[key] ||= { L, k: Array.from({ length: 8 }, (_, f) => c.hinh(L * 2 + 5, L * 2 + 5, (t) => {
        const m = L + 2;
        for (let a = 0; a < 4; a++) {
          const g = (a + f / 8) * Math.PI / 2 + 0.3, ux = Math.cos(g), uy = Math.sin(g), wx = -uy, wy = ux, W = Math.max(3, L * 0.24);
          for (let d = L * 0.2; d <= L; d += 0.5) for (let e = 0; e <= W; e += 0.5) { const luoi = Math.floor(d) % 4 === 0 || e < 1 || e > W - 0.8; t.set(R(m + ux * d + wx * e), R(m + uy * d + wy * e), luoi ? '#6e4a30' : c.passed[i] && d > L * 0.72 ? TULIP[i % 6][0] : '#fdf4e0'); }
          line(t, m, m, m + ux * L, m + uy * L, '#4a2c1c', o.k > 1 ? 2 : 1);
        }
        oval(t, m, m, 2, 2, '#4a2c1c');
      })) });
    });
  },
  duoi(g, t, c) { mirror(g, c.layer, 291, t, 0.3, 29); },
  tren(g, t, c) {
    for (const i of c.lop) { const m = c.canh[i]; if (!m) continue; const o = c.cho[i], q = c.topics[i], f = Math.floor(t * (q >= 1 ? 5 + (i % 3) : 2) + i * 3) % 8; g.drawImage(m.k[f], R(o.x - m.L - 2), R(o.y - 47 * o.k - m.L - 2)); }
    glints(g, t, 291, '#d6f2f4', 16);
    c.nho.thuyen ||= c.hinh(46, 26, (s) => { for (let y = 0; y < 7; y++) s.rect(4 + y, 17 + y, 38 - y * 2, 1, ['#d09a5c', '#a8703c', '#8a5630', '#7a4a28', '#6a3e22', '#5a341c', '#4a2a16'][y]); s.rect(13, 9, 17, 8, '#f4e8d0'); s.rect(12, 7, 19, 3, '#b03a34'); s.rect(15, 11, 4, 4, '#5a9ac0'); s.rect(23, 11, 4, 4, '#5a9ac0'); }, '#2a1a20');
    if (c.p > 0.3) g.drawImage(c.nho.thuyen, R(((t * 7 + 60) % 380) - 50), 284 + R(Math.sin(t * 1.6)));
    for (let i = 0; i < 1 + R(c.p * 3); i++) { const x = R(((i * 71 + 120 - t * 4) % 340 + 340) % 340 - 10), y = 304 + (i % 2) * 7; g.fillStyle = '#ffffff'; g.fillRect(x, y, 7, 3); g.fillRect(x - 1, y - 3, 3, 4); g.fillStyle = '#f0982c'; g.fillRect(x - 3, y - 2, 2, 1); }
  },
});
