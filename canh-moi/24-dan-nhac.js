// Dàn nhạc giao hưởng: mỗi chủ đề là một nhạc công, từ chiếc ghế trống tới lúc cất tiếng đàn.
import { dung, hash, dither, R, S, doan, pick, hang, vat, bong, ong, oval, cau, line, tru, poly, quang, lerp } from './bo-ve.js';

const P = [
  { t: ['#3c1420', '#5c1c2c', '#7c2c38', '#9c4048'], r: ['#5c0c1c', '#8c1828', '#bc2c38', '#e85c58'], v: '#ffc83a' },
  { t: ['#101c44', '#1c2c60', '#2c4480', '#4464a0'], r: ['#14205c', '#20348c', '#3454bc', '#6488e4'], v: '#e8dca0' },
  { t: ['#0c2c2c', '#144440', '#205c54', '#347c6c'], r: ['#0c3c34', '#14604c', '#208c6c', '#48bc90'], v: '#ffc83a' },
];
const GOX = ['#5c2c14', '#94481c', '#c87434', '#f0ac68'], VANG = ['#8c5a14', '#d09428', '#ffd040', '#fff0a0'];

function nhacCong(t, cx, b, k, q, i, qua) {
  const X = (x) => cx + x * k, Y = (y) => b + y * k, B = (x, y, w, h, c) => t.rect(R(X(x)), R(Y(y)), Math.max(1, R(w * k)), Math.max(1, R(h * k)), c), loai = i % 7, choi = q > 0.62;
  B(-5, -22, 10, 13, '#7c2030'); B(-4, -21, 8, 11, '#b03c48'); B(-6, -10, 12, 2.4, '#94303c'); for (const x of [-5.4, 4]) B(x, -8, 1.4, 8.4, '#4a2418');
  if (q > 0.18) { // người ngồi
    const da = ['#f4cca4', '#d8a07c', '#f8d8b8', '#a87050'][i % 4], toc = ['#2c1c1c', '#6c4020', '#d8a048', '#a4a0a8', '#1c1820'][i % 5], nu = i % 2;
    B(-4.4, -9, 3.6, 9, '#1c1828'); B(1, -9, 3.6, 9, '#1c1828'); B(-5, -18.6, 10, 10, nu ? ['#6c3084', '#1c6474', '#8c2444'][i % 3] : '#242034'); B(-5, -18.6, 1.4, 9, '#54486c'); if (!nu) { B(-1.4, -18.6, 2.8, 5.6, '#ffffff'); B(-1.4, -18.4, 2.8, 1.2, '#e03c44'); }
    cau(t, X(0), Y(-23.4), 4.2 * k, 4.6 * k, [da, da, '#fff0dc']); oval(t, X(0), Y(-26.4), 4.4 * k, 2.2 * k, toc); if (nu) { B(-4.6, -27, 1.8, 7, toc); B(2.8, -27, 1.8, 7, toc); } B(-2.2, -23.6, 1, 1.2, '#1c1420'); B(1.2, -23.6, 1, 1.2, '#1c1420'); B(-0.8, -21, 1.8, 0.8, '#b4504c');
    if (choi) {
      if (loai === 0 || loai === 1) { ong(t, X(2), Y(-18.6), X(9), Y(-16), 2.4 * k, 2 * k, GOX); line(t, X(9), Y(-16), X(14), Y(-14.4), '#3c1c10', Math.max(1, R(k))); line(t, X(-6), Y(-15), X(10), Y(-22), '#fff4dc', 1); B(5, -17, 1.6, 1.6, '#3c1c10'); }
      else if (loai === 2) { cau(t, X(0), Y(-6), 5 * k, 6.4 * k, GOX); cau(t, X(0), Y(-13), 3.6 * k, 3.4 * k, GOX); B(-0.6, -26, 1.4, 12, '#3c1c10'); B(-0.2, -14, 0.6, 12, '#fff0d0'); line(t, X(-10), Y(-7), X(9), Y(-9.6), '#fff4dc', 1); }
      else if (loai === 3) { ong(t, X(1), Y(-20.6), X(14), Y(-19), 1 * k, 1 * k, ['#9ca4b8', '#d8e0ec', '#ffffff']); for (const x of [5, 8, 11]) B(x, -21, 0.8, 0.8, '#5c6478'); }
      else if (loai === 4) { ong(t, X(1), Y(-20), X(11), Y(-19), 1 * k, 1.1 * k, VANG); poly(t, [[X(10), Y(-20.4)], [X(15), Y(-23)], [X(15), Y(-15)], [X(10), Y(-17.6)]], '#ffd040'); oval(t, X(6), Y(-17), 2.4 * k, 1.6 * k, '#d09428'); }
      else if (loai === 5) { tru(t, R(X(-8)), R(Y(-11)), R(16 * k), R(9 * k), ['#7c1c24', '#c03840', '#f07068']); oval(t, X(0), Y(-11), 8 * k, 2.2 * k, '#fff4e0'); B(-8, -3.4, 16, 1.2, '#ffd040'); line(t, X(-6), Y(-15), X(-2), Y(-11.6), '#f0ac68', Math.max(1, R(k))); line(t, X(6), Y(-17), X(3), Y(-11.6), '#f0ac68', Math.max(1, R(k))); }
      else { poly(t, [[X(4), Y(-1)], [X(6), Y(-30)], [X(8), Y(-30)], [X(7), Y(-1)]], '#d09428'); for (let j = 0; j < 14; j++) t.rect(R(X(7 + j * 0.7)), R(Y(-30 + Math.sin(j / 5) * 5)), Math.max(1, R(k)), Math.max(1, R(2 * k)), '#ffd040'); line(t, X(7), Y(-1), X(17), Y(-26), '#ffd040', Math.max(1, R(1.2 * k))); for (let j = 1; j < 6; j++) line(t, X(7 + j * 1.6), Y(-28 + j), X(7 + j * 1.4), Y(-2 - j * 3.4), '#fff0c0', 1); }
      B(-6, -16, 1.8, 5, da); B(4.4, -16, 1.8, 3, da);
    }
  }
  if (qua) { B(-4, -30, 8, 1.6, '#ffc83a'); for (const x of [-3.4, -0.6, 2.2]) B(x, -32, 1.4, 2.4, '#ffc83a'); }
  if (!choi || loai < 2) { B(-0.4 + 10, -9, 0.9, 9, '#8c8494'); B(6.6, -13, 7, 5, q > 0.4 ? '#fff8e8' : '#54486c'); if (q > 0.4) for (const y of [-12, -10.4]) B(7.4, y, 5, 0.5, '#8c8494'); }
}

export const scene = dung({
  ten: 'Dàn nhạc giao hưởng', troi: false, loc: false, phao: false, tenBienThe: ['Nhà hát đỏ', 'Nhà hát xanh', 'Nhà hát ngọc'],
  moc: ['Sân khấu chờ đêm diễn', 'Nhạc công đầu tiên', 'Lên dây đàn', 'Bản nhạc ngân vang', 'Đêm hòa nhạc'],
  cho: (n) => hang(n, { x0: 38, x1: 282, y0: 158, y1: 258, rong: 32, cao: 36, kMax: 2, chong: 0.62, xa: 0.82, rung: 0.03 }).map((o) => ({ ...o, y: R(o.y + Math.abs((o.x - 160) / 122) ** 2 * 7 - 3) })),
  nen(s, c) {
    const { t, r } = P[c.bt];
    for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) s.set(x, y, pick(t, 1.1 + (1 - Math.hypot(x - 160, (y - 130) * 1.1) / 190) * 2 + (x % 22 < 1 ? -0.7 : 0) + dither(x, y) * 0.7));
    for (let i = -8; i <= 8; i++) { const h = 88 - Math.abs(i) * 5.4 + (i % 2 ? 0 : 7), x = 160 + i * 11, y = 142 - h; tru(s, x - 4, y, 9, h, VANG); s.rect(x - 4, y - 2, 9, 2, '#fff0a0'); poly(s, [[x - 3, 126], [x + 3, 126], [x, 134]], '#5c3a10'); s.rect(x - 4, 118, 9, 1, '#8c5a14'); } // ống đại phong cầm
    s.rect(62, 140, 196, 9, '#5c2c14'); s.rect(62, 140, 196, 2, '#c87434'); s.rect(62, 146, 196, 1, '#ffc83a');
    for (let y = 148; y < 282; y++) { const u = (y - 148) / 134; for (let x = 0; x < S; x++) { const k = Math.floor(((x - 160) / (1 + u * 0.8)) / 12 + 50), f = ((x - 160) / (1 + u * 0.8)) / 12 + 50 - k; s.set(x, y, f < 0.08 ? '#6c3c1c' : pick(['#8c5428', '#b07038', '#d4944c', '#f0bc78'], 1.5 + (hash(k, 3) - 0.5) - Math.abs(x - 160) / 150 + u * 0.6 + dither(x, y) * 0.7)); } }
  },
  ve(s, c) {
    const { r, v } = P[c.bt], H = [...new Set(c.cho.map((o) => o.h))].reverse();
    for (const h of H) { // bậc sân khấu
      const y = Math.min(...c.cho.filter((o) => o.h === h).map((o) => o.y)); if (h > 0) for (let x = 24; x < 296; x++) { const yy = R(y + Math.abs((x - 160) / 122) ** 2 * 7 + 3); s.rect(x, yy, 1, 1, '#fff0c8'); s.rect(x, yy + 1, 1, 6, x % 14 ? '#94481c' : '#5c2c14'); s.rect(x, yy + 7, 1, 1, v); }
      for (const i of c.lop) { const o = c.cho[i]; if (o.h !== h) continue; bong(s, o.x, o.y, 9 * o.k, 2); vat(s, o.x, o.y, 38 * o.k, 36 * o.k, (t, cx, b) => nhacCong(t, cx, b, o.k, c.topics[i], i, c.passed[i]), '#1c1020'); c.o(i, o.x + 1, o.y - 14 * o.k, 24 * o.k, 32 * o.k); if (c.passed[i]) c.den(o.x, o.y - 16 * o.k, 15 * o.k, '#ffd766'); }
    }
    for (let x = 0; x < S; x++) { s.rect(x, 280, 1, 3, '#fff0c8'); s.rect(x, 283, 1, 10, pick(['#5c2c14', '#94481c', '#b86430'], 1 + Math.sin(x / 5) * 0.8)); s.rect(x, 292, 1, 2, v); s.rect(x, 294, 1, 26, '#140c1c'); } for (let x = 10; x < S; x += 20) { cau(s, x, 280, 4, 3, VANG); s.rect(x - 2, 277, 5, 2, '#fff3b8'); }
    // màn nhung kéo dần sang hai bên
    const mo = R(lerp(74, 34, doan(c.p, 0, 0.35))); for (const b of [0, 1]) for (let y = 0; y < 281; y++) { const w = mo + Math.sin(y / 60) * 5 - (y > 170 ? Math.min(13, (y - 170) * 0.4) : 0); for (let i = 0; i < w; i++) { const x = b ? S - 1 - i : i; s.set(x, y, y > 275 ? v : pick(r, 1.6 + Math.sin(i / 3.3 + y / 90) * 1.5 + dither(x, y) * 0.6)); } if (y > 164 && y < 172) for (let i = 0; i < w + 2; i++) s.set(b ? S - 1 - i : i, y, y === 164 || y === 171 ? '#8c5a14' : v); }
    for (let x = 0; x < S; x++) { const h = 24 + Math.abs(Math.sin((x / S) * Math.PI * 5)) * 15; for (let y = 0; y < h; y++) s.set(x, y, y > h - 3 ? v : pick(r, 1.7 + Math.cos((x / S) * Math.PI * 10) * 0.8 - y / 60 + dither(x, y) * 0.6)); }
    oval(s, 160, 14, 15, 11, '#8c5a14'); oval(s, 160, 14, 13, 9, v); for (const a of [-7, -3, 1, 5]) s.rect(160 + a, 8 + Math.abs(a + 1), 2, 11 - Math.abs(a + 1), '#8c5a14'); s.rect(152, 15, 17, 1, '#8c5a14');
    vat(s, 160, 279, 40, 44, (t, cx, b) => { t.rect(cx - 13, b - 8, 26, 9, '#94481c'); t.rect(cx - 13, b - 8, 26, 1, '#f0ac68'); t.rect(cx - 13, b - 3, 26, 1, v); t.rect(cx - 4, b - 18, 3, 11, '#1c1828'); t.rect(cx + 1, b - 18, 3, 11, '#1c1828'); t.rect(cx - 5, b - 30, 10, 13, '#242034'); t.rect(cx - 5, b - 30, 2, 12, '#54486c'); t.rect(cx - 4, b - 18, 3, 3, '#242034'); t.rect(cx + 1, b - 18, 3, 3, '#242034'); oval(t, cx, b - 34, 4, 4, '#c8c4d0'); }, '#0c0814');
    const dam = 5 + R(c.p * 16); for (let i = 0; i < 24; i++) { const x = 8 + i * 13.2 + (i % 2) * 2, y = 320, co = (i * 7) % 24 < dam; s.rect(R(x - 6), 306, 13, 14, '#3c1824'); s.rect(R(x - 6), 306, 13, 1, r[2]); if (co) { oval(s, x, 303, 4.4, 5, '#0c0814'); s.rect(R(x - 5), 308, 11, 12, '#0c0814'); s.rect(R(x - 3), 299, 5, 1, '#3c3454'); } }
  },
  duoi(g, t, c) { const n = 2 + R(c.p * 3); for (let i = 0; i < n; i++) { const x0 = 60 + i * (200 / (n - 1 || 1)), a = Math.sin(t * 0.4 + i * 1.6) * 0.22, m = ['255,240,190', '255,200,220', '190,225,255'][i % 3]; g.fillStyle = `rgba(${m},${0.05 + c.p * 0.05})`; for (let y = 0; y < 230; y += 3) { const w = 10 + y * 0.24; g.fillRect(R(x0 + a * y - w / 2), 30 + y, R(w), 3); } } },
  tren(g, t, c) {
    const d = Math.sin(t * 3.4); g.fillStyle = '#242034'; g.fillRect(147, R(250 + d * 3), 8, 3); g.fillRect(166, R(250 - d * 4), 8, 3); g.fillStyle = '#f4cca4'; g.fillRect(145, R(249 + d * 3), 3, 3); g.fillRect(174, R(249 - d * 4), 3, 3); g.fillStyle = '#ffffff'; for (let i = 0; i < 9; i++) g.fillRect(R(176 + i * 0.7), R(248 - d * 4 - i), 1, 1); // nhạc trưởng
    const so = R(c.topics.filter((q) => q > 0.62).length * 0.8 + 0.4), M = ['#ffd766', '#ff9ad0', '#8fd8ff', '#8ff0d0', '#ffffff'];
    for (let i = 0; i < Math.min(14, so); i++) { const u = (t * 0.13 + i / Math.min(14, so)) % 1, x = R(70 + hash(i, 1, 6) * 180 + Math.sin(u * 9 + i) * 12), y = R(190 - u * 140); g.globalAlpha = Math.min(1, (1 - u) * 3); g.fillStyle = M[i % 5]; g.fillRect(x, y, 4, 3); g.fillRect(x + 3, y - 8, 1, 9); if (i % 2) { g.fillRect(x + 8, y - 1, 4, 3); g.fillRect(x + 11, y - 9, 1, 9); g.fillRect(x + 3, y - 9, 9, 2); } else g.fillRect(x + 4, y - 8, 3, 3); g.globalAlpha = 1; }
  },
});
