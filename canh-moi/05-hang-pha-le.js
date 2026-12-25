// Hang pha lê: mỗi chủ đề là một cụm pha lê, học tới đâu cao tới đó, qua bài kiểm tra thì phát sáng.
import { dung, hash, dither, R, S, da, pick, hang, vat, poly, bong, quang, mirror, glints, line, block, oval, cau } from './bo-ve.js';

const VACH = [['#120e2a', '#1c1640', '#2a2258', '#3c3274', '#544894', '#7868b8'], ['#0a1c24', '#0f2c34', '#174048', '#24585c', '#387872', '#5aa08c'], ['#24101c', '#381a2a', '#54283a', '#743c4a', '#985a5c', '#c08474']];
const PL = [['#5a2aa8', '#8c50e0', '#bc8cff', '#ecd8ff', '#c89aff'], ['#1464a0', '#2c98d8', '#74d0f8', '#d8f8ff', '#8fd8ff'], ['#a82470', '#e04c9c', '#ff94cc', '#ffdcf0', '#ff9ad0'], ['#0f7a68', '#24b490', '#74ecc4', '#dcfff0', '#8ff0d0'], ['#a8620c', '#e89c20', '#ffd060', '#fff4c4', '#ffd766']];

function tinhThe(t, x, y, g, h, w, m) { // một thanh lục giác nghiêng góc g
  const ux = Math.sin(g), uy = -Math.cos(g), nx = -uy, ny = ux, P = (d, e) => [x + ux * d + nx * e, y + uy * d + ny * e], v = h - w * 1.5;
  poly(t, [P(0, -w), P(v, -w), P(v + w * 0.35, -w * 0.2), P(0, -w * 0.2)], m[2]);
  poly(t, [P(0, -w * 0.2), P(v + w * 0.35, -w * 0.2), P(v, w * 0.5), P(0, w * 0.5)], (a, b) => (dither(a, b) > 0.3 ? m[2] : m[1]));
  poly(t, [P(0, w * 0.5), P(v, w * 0.5), P(v - w * 0.2, w), P(0, w)], m[0]);
  poly(t, [P(v, -w), P(h, 0), P(v + w * 0.35, -w * 0.2)], m[3]); poly(t, [P(v + w * 0.35, -w * 0.2), P(h, 0), P(v, w * 0.5)], m[2]); poly(t, [P(v, w * 0.5), P(h, 0), P(v - w * 0.2, w)], m[1]);
  const a = P(h * 0.12, -w * 0.62), b = P(v * 0.8, -w * 0.62); line(t, ...a, ...b, m[3]);
}

export const scene = dung({
  ten: 'Hang pha lê', troi: false, loc: false, phao: false, tenBienThe: ['Hang tím', 'Hang ngọc', 'Hang hồng'],
  moc: ['Hang còn tối', 'Mầm pha lê', 'Hang lấp lánh', 'Rừng pha lê', 'Kho báu trong hang'],
  cho: (n) => hang(n, { x0: 10, x1: 310, y0: 186, y1: 262, rong: 42, cao: 52, kMax: 1.7, chong: 0.44, xa: 0.72 }),
  nen(s, c) {
    const m = VACH[c.bt];
    for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) { // vách hang, sáng dần về cửa hang
      const d = Math.hypot((x - 168) / 1.15, (y - 116) * 1.2), nut = hash(Math.floor((x + y * 0.5) / 13), Math.floor((y - x * 0.3) / 9), 3) - 0.5;
      s.set(x, y, pick(m, 4.7 - d / 34 + nut * 0.9 + dither(x, y) * 0.8 + c.p * 0.4));
    }
    for (let y = -46; y <= 46; y++) for (let x = -40; x <= 40; x++) { // cửa hang nhìn ra trời
      const a = Math.atan2(y, x), r = 34 * (1 + 0.12 * Math.sin(a * 5 + 1) + 0.07 * Math.sin(a * 9)); const d = Math.hypot(x, y * 0.86);
      if (d < r) { const px = 168 + x, py = 112 + y; s.set(px, py, pick([['#3f3f9c', '#6a58b8', '#b07cc4', '#f4b0b8', '#ffe0b0'], ['#2a6a9c', '#4a9cc0', '#8cd0d4', '#d4f0d8', '#fff8d0'], ['#1c2460', '#34408c', '#5464ac', '#8c94cc', '#ccc8e4']][c.bt], ((y + 46) / 92) * 4.4 + dither(px, py))); }
      else if (d < r + 3) s.set(168 + x, 112 + y, m[5]);
    }
    if (c.bt === 2) cau(s, 178, 98, 7, 7, ['#e8dcc0', '#fff8e0']);
    for (let i = 0; i < 30; i++) { // nhũ đá
      const x = i * 11 + hash(i, 1) * 8, h = 16 + hash(i, 2) * 56 * (0.4 + Math.abs(x - 160) / 150), w = 4 + hash(i, 3) * 7;
      for (let y = 0; y < h; y++) { const r = w * (1 - y / h) ** 0.8; for (let k = -r; k <= r; k++) s.set(R(x + k), y, pick(m, 2.3 - (k / r) * 1.4 + (y % 7 ? 0 : -0.6) + dither(R(x + k), y) * 0.6)); }
    }
    for (let y = 172; y < 268; y++) for (let x = 0; x < S; x++) { // nền đá
      if (y < 178 + 5 * Math.sin(x / 23) + 3 * Math.sin(x / 9)) continue;
      const nut = hash(Math.floor((x + y) / 11), Math.floor(y / 6), 8) - 0.5; s.set(x, y, pick(m, 1.7 + (y - 172) / 60 + nut * 1.3 - Math.abs(x - 160) / 190 + dither(x, y) * 0.8));
    }
    const N = [['#2c2a78', '#241f62', '#1a164c', '#120f38'], ['#125060', '#0f3e4e', '#0c2f3e', '#08222e'], ['#5c2a50', '#482042', '#341834', '#241026']][c.bt];
    for (let y = 266; y < S; y++) for (let x = 0; x < S; x++) if (y > 268 + 3 * Math.sin(x / 19) + 2 * Math.sin(x / 7)) s.set(x, y, pick(N, (y - 266) / 16 + dither(x, y)));
  },
  ve(s, c) {
    const D = VACH[c.bt].slice(1);
    // đường ray và xe goòng thợ mỏ
    for (let i = 0; i < 9; i++) line(s, 4 + i * 9, 188 + i * 1.4, 8 + i * 9, 182 + i * 1.4, '#5f371d', 2);
    line(s, 0, 187, 86, 199, '#a8a0b0'); line(s, 0, 182, 86, 194, '#a8a0b0');
    for (const i of c.lop) {
      const o = c.cho[i], k = o.k, q = c.topics[i], m = PL[(i * 3 + c.bt) % 5];
      bong(s, o.x, o.y + 1, 16 * k, 3);
      vat(s, o.x, o.y + 3, 34 * k, 14 * k, (t, cx, b) => da(t, cx, b - 5 * k, 14 * k, 6 * k, D, i + 2), '#0c0a1c');
      if (q <= 0.01) { s.rect(o.x - 1, R(o.y - 9 * k), 3, 3, m[1]); s.set(o.x, R(o.y - 10 * k), m[3]); }
      else vat(s, o.x, o.y - 2 * k, 56 * k, 56 * k, (t, cx, b) => {
        const H = (9 + 41 * q) * k, th = [[-0.62, 0.5, -7], [0.66, 0.46, 7], [-0.32, 0.74, -4], [0.36, 0.68, 4], [0.03, 1, 0]].slice(5 - (2 + R(q * 3)));
        for (const [g, h, dx] of th) tinhThe(t, cx + dx * k, b, g + (hash(i, dx, 4) - 0.5) * 0.16, H * h, (2.4 + 2.6 * q) * k * (h > 0.9 ? 1.2 : 0.95), m);
      }, '#1a0c34');
      if (q > 0.5) c.den(o.x, o.y - 18 * k, (c.passed[i] ? 26 : 15) * k, m[4]);
      if (c.passed[i]) for (const [dx, dy] of [[-15, -34], [16, -28], [10, -48]]) { const x = R(o.x + dx * k), y = R(o.y + dy * k); s.rect(x, y - 2, 1, 5, m[3]); s.rect(x - 2, y, 5, 1, m[3]); s.set(x, y, '#ffffff'); }
      c.o(i, o.x, o.y - 18 * k, 34 * k, 46 * k);
    }
    vat(s, 40, 196, 40, 34, (t, cx, b) => { // xe goòng, đầy dần theo tiến độ
      const so = R(2 + c.p * 12); for (let i = 0; i < so; i++) { const x = cx - 10 + (i % 5) * 5, y = b - 15 - Math.floor(i / 5) * 5, m = PL[i % 5]; poly(t, [[x - 3, y], [x, y - 6], [x + 3, y]], m[2]); t.set(x, y - 4, m[3]); }
      poly(t, [[cx - 15, b - 16], [cx + 15, b - 16], [cx + 11, b - 4], [cx - 11, b - 4]], (x, y, u) => pick(['#4a3a44', '#6c5860', '#94807e'], 2 - u * 2 + dither(x, y))); t.rect(cx - 16, b - 17, 32, 2, '#b09c94'); for (const x of [-7, 7]) { oval(t, cx + x, b - 2, 3.4, 3.4, '#2a2230'); t.set(cx + x, b - 2, '#b09c94'); }
    }, '#0c0a1c');
    s.rect(82, 160, 2, 34, '#5f371d'); s.rect(76, 160, 8, 2, '#85532c'); block(s, 73, 163, 7, 9, ['#2a1f33', '#fff3b8', '#ffd766', '#ffb648']); c.den(76, 167, 26, '#ffb648');
  },
  duoi(g, t, c) { mirror(g, c.layer, 269, t, 0.42, 51); },
  tren(g, t, c) {
    glints(g, t, 270, PL[1 - (c.bt === 1 ? 0 : 1)][3], 12);
    for (let i = 0; i < 6; i++) { const u = (t * 0.5 + hash(i, 4)) % 1.6, x = R(20 + hash(i, 5) * 280); if (u < 1) { g.fillStyle = '#d8f8ff'; g.fillRect(x, R(50 + u * u * 226), 1, 3); } else if (u < 1.35) { g.fillStyle = 'rgba(216,248,255,.6)'; const r = R((u - 1) * 28); g.fillRect(x - r, 280, r * 2, 1); } }
    for (const i of c.lop) if (c.topics[i] > 0.3 && Math.sin(t * 1.7 + i * 2.2) > 0.72) { const o = c.cho[i], x = R(o.x + (hash(i, 6) - 0.5) * 18 * o.k), y = R(o.y - (14 + hash(i, 7) * 24) * o.k * c.topics[i]); g.fillStyle = '#ffffff'; g.fillRect(x - 2, y, 5, 1); g.fillRect(x, y - 2, 1, 5); }
    for (let i = 0; i < 3; i++) { const x = R(168 + Math.sin(t * 0.6 + i * 2) * 70), y = R(66 + Math.sin(t * 1.1 + i) * 20), v = Math.sin(t * 13 + i) > 0 ? -2 : 1; g.fillStyle = '#0c0a1c'; g.fillRect(x - 1, y, 3, 3); g.fillRect(x - 5, y + v, 4, 2); g.fillRect(x + 2, y + v, 4, 2); }
  },
});
