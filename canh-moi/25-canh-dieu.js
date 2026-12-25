// Cánh đồng diều: mỗi chủ đề là một con diều, từ nằm trên cỏ tới no gió giữa trời.
import { dung, hash, dither, R, S, lerp, hills, dongCo, pick, rai, tan, line, poly, oval, cay, vat, bong, chimBay, glints, cau } from './bo-ve.js';

const MAU = [['#e0403c', '#ffd766', '#ffffff'], ['#2c84d0', '#8fd8ff', '#fff3b8'], ['#8a4cc8', '#ff9ad0', '#ffe27a'], ['#2c9c60', '#b8f07a', '#ff6a58'], ['#f08428', '#fff3b8', '#d83c58'], ['#e0508c', '#ffd0e0', '#8fd8ff']];

function dieu(t, cx, cy, r, i) {
  const [a, b, d] = MAU[i % 6], kieu = i % 5, P = (x, y) => [cx + x * r, cy + y * r];
  if (kieu === 0) { poly(t, [P(0, -1), P(0.72, -0.2), P(0, 1)], b); poly(t, [P(0, -1), P(-0.72, -0.2), P(0, 1)], a); poly(t, [P(0, -0.2), P(0.72, -0.2), P(0, 1)], a); poly(t, [P(0, -0.2), P(-0.72, -0.2), P(0, 1)], d); line(t, ...P(0, -1), ...P(0, 1), '#7a4a28'); line(t, ...P(-0.72, -0.2), ...P(0.72, -0.2), '#7a4a28'); }
  else if (kieu === 1) { // diều sáo trăng khuyết
    for (let y = -r; y <= r * 0.6; y++) for (let x = -r * 1.25; x <= r * 1.25; x++) { const u = x / (r * 1.25), v = y / r; if ((u * u) + ((v + 0.15) / 0.75) ** 2 < 1 && (u / 0.8) ** 2 + ((v - 0.36) / 0.68) ** 2 > 1) t.set(R(cx + x), R(cy + y), Math.abs(u) < 0.13 ? d : Math.abs(u) > 0.7 ? b : a); }
    line(t, ...P(0, -0.8), ...P(0, 0.72), '#7a4a28'); poly(t, [P(0, 0.3), P(0.32, 0.86), P(-0.32, 0.86)], b); t.rect(R(cx - r * 0.3), R(cy - r * 0.9), R(r * 0.6), 2, '#c89c54'); }
  else if (kieu === 2) { // bướm
    for (const s of [-1, 1]) { poly(t, [P(0, -0.2), P(s * 0.5, -0.95), P(s * 1.1, -0.75), P(s * 0.9, 0), P(0, 0.2)], a); poly(t, [P(0, 0.1), P(s * 0.8, 0.12), P(s * 0.8, 0.7), P(s * 0.35, 0.85)], b); oval(t, cx + s * r * 0.68, cy - r * 0.5, r * 0.18, r * 0.2, d); oval(t, cx + s * r * 0.52, cy + r * 0.42, r * 0.13, r * 0.14, a); } line(t, ...P(0, -0.55), ...P(0, 0.7), '#4a2c30', 2); }
  else if (kieu === 3) { // cá
    poly(t, [P(-0.42, 0), P(-1.1, -0.6), P(-0.95, 0), P(-1.1, 0.6)], b); for (let y = -0.56 * r; y <= 0.56 * r; y++) { const w = Math.sqrt(1 - (y / (0.57 * r)) ** 2) * r * 0.86; for (let x = -w; x <= w; x++) t.set(R(cx + x + r * 0.14), R(cy + y), (R(x + 90) >> 1) % 4 === 0 && x < r * 0.3 ? b : x > r * 0.42 ? d : a); } oval(t, cx + r * 0.68, cy - r * 0.12, Math.max(1.2, r * 0.13), Math.max(1.2, r * 0.13), '#20141c'); poly(t, [P(0, -0.5), P(0.4, -0.52), P(0, -0.9)], b); }
  else { // sao năm cánh
    const q = []; for (let j = 0; j < 10; j++) { const g = -Math.PI / 2 + (j * Math.PI) / 5, l = j % 2 ? 0.42 : 1; q.push(P(Math.cos(g) * l, Math.sin(g) * l)); } poly(t, q, a); oval(t, cx, cy, r * 0.36, r * 0.36, b); oval(t, cx, cy, r * 0.16, r * 0.16, d); }
}

export const scene = dung({
  ten: 'Cánh đồng diều', gio: [1, 0, 2], mat: [252, 176, 24], phao: [30, 290, 20, 110], chan: 230,
  bang: { 1: { troi: ['#4c80c8', '#80a0d4', '#b8b4d0', '#ecc0b0', '#fcc890', '#ffe0a0'] } },
  moc: ['Cánh đồng đợi gió', 'Cánh diều đầu tiên', 'Diều căng gió', 'Rợp trời cánh diều', 'Hội thả diều'],
  cho(n) { return rai(n, 12, 308, 12, 206, { lech: 0.36, seed: 12, ti: 0.92 }).map((o, i) => ({ ...o, r: Math.min(21, o.o * 0.33) * (0.88 + hash(i, 5) * 0.22), dx: R(12 + ((i * 0.618 + 0.1) % 1) * 296), dy: 262 + R(hash(i, 6) * 44) })); },
  nen(s, c) {
    hills(s, 200, 12, 44, 1, ['#a8b4c0', '#98a8b4', '#889ca4', '#94a898'], S); hills(s, 216, 7, 30, 3.4, ['#98b47c', '#84a46c', '#74945c', '#80a05c'], S);
    for (const x of [84, 98, 200, 214]) { s.rect(x - 6, 214, 13, 9, '#e8d4b4'); poly(s, [[x - 9, 215], [x, 205], [x + 9, 215]], '#b05c40'); s.rect(x - 2, 217, 3, 6, '#6c4430'); }
    for (let k = 0; k < 2; k++) for (let i = 0; i < 26; i++) { const x0 = k ? 288 + i * 2.2 : i * 2.2 - 14, h = 44 + hash(i, k) * 40, l = (hash(i, k, 2) - 0.5) * 24; let px = x0; for (let y = 0; y < h; y++) { const u = y / h, x = x0 + l * u * u; s.set(R(x), R(230 - y), y % 9 === 0 ? '#c8d878' : i % 2 ? '#6c9c44' : '#548440'); if (u > 0.4 && y % 5 === 0) for (let j = 0; j < 6; j++) s.set(R(x + (i % 2 ? j : -j)), R(230 - y + j * 0.5), i % 3 ? '#4c8440' : '#88b454'); px = x; } } // lũy tre
    for (let y = 222; y < 246; y++) for (let x = 0; x < S; x++) { const e = Math.abs(y - (233 + Math.sin(x / 41 + 1) * 4)) - 5; if (e < 0) s.set(x, y, pick(['#f4d8b4', '#c8c4cc', '#94b0cc', '#6c94bc'], 1.4 + Math.sin(x / 9 + y * 2) + dither(x, y))); else if (e < 14 && y > 233) s.set(x, y, pick(['#6c9444', '#88b050', '#a8cc64'], 1.2 + dither(x, y))); }
    dongCo(s, 243, S, ['#4c7c34', '#649840', '#84b44c', '#a8d05c', '#cce87c']);
    for (let i = 0; i < 90; i++) { const x = R(hash(i, 5, 3) * S), y = R(250 + hash(i, 6, 3) * 68); s.rect(x, y, 1, 4, '#cce87c'); if (i % 5 === 0) { s.rect(x - 1, y - 2, 3, 2, ['#ffffff', '#ffd447', '#f08cb0'][i % 3]); } }
  },
  ve(s, c) { cay(s, 24, 262, 19, undefined, 3); vat(s, 60, 268, 44, 26, (t, cx, b) => { for (let y = 0; y < 13; y++) for (let x = -14; x < 12; x++) if (Math.hypot(x / 14, (y - 7) / 7) < 1.05) t.set(cx + x, b - 6 - y, pick(['#3a3440', '#544c58', '#766c78'], 0.8 + y * 0.1 + dither(cx + x, y))); for (const x of [-11, -7, 5, 9]) t.rect(cx + x, b - 7, 3, 8, '#3a3440'); t.rect(cx + 11, b - 18, 8, 9, '#544c58'); t.rect(cx + 17, b - 14, 4, 4, '#8a7e88'); t.rect(cx + 8, b - 21, 5, 2, '#d8ccb8'); t.rect(cx + 15, b - 21, 5, 2, '#d8ccb8'); t.rect(cx + 15, b - 16, 1, 1, '#ffffff'); t.rect(cx - 4, b - 25, 5, 6, '#e0508c'); }, '#1c1820'); },
  sau(c) {
    c.d = c.cho.map((o, i) => { const q = c.topics[i], r = Math.max(5, o.r * (0.5 + 0.5 * q)), w = R(r * 1.35 + 3); return { r, w, img: c.hinh(w * 2 + 1, w * 2 + 1, (t) => dieu(t, w, w, r, i), '#3a2030', true) }; });
    c.be = MAU.map(([a], i) => c.hinh(16, 20, (t) => { t.rect(5, 14, 2, 4, '#4c5c84'); t.rect(8, 14, 2, 4, '#4c5c84'); t.rect(4, 8, 7, 7, a); t.rect(5, 4, 5, 4, '#f2c49a'); t.rect(5, 3, 5, 2, i % 2 ? '#2c1c18' : '#5c3820'); t.rect(10, 5, 2, 5, '#f2c49a'); t.rect(11, 4, 2, 2, '#f2c49a'); }, '#2c1c24'));
  },
  tren(g, t, c) {
    glints(g, t, 230, '#fff4dc', 9, 40, 290, 240); chimBay(g, t, 2, 170);
    for (const i of c.cho.map((o, i) => [o.dy, i]).sort((a, b) => a[0] - b[0]).map((a) => a[1])) g.drawImage(c.be[(i * 5) % 6], c.cho[i].dx - 7, c.cho[i].dy - 18 - (c.topics[i] > 0.05 && Math.sin(t * 3 + i) > 0.7 ? 2 : 0));
    c.cho.forEach((o, i) => {
      const q = c.topics[i], d = c.d[i], [a, b, e] = MAU[i % 6], u = q <= 0.01 ? 0 : 0.12 + 0.88 * q, x = lerp(o.dx + (i % 2 ? 13 : -13), o.x, u) + Math.sin(t * 0.7 + i * 1.9) * 6 * u, y = lerp(o.dy - 3, o.y, u) + Math.sin(t * 1.1 + i * 1.3) * 4 * u;
      if (q > 0.01) {
        g.fillStyle = c.v === 2 ? 'rgba(220,226,255,.4)' : 'rgba(255,255,255,.62)'; const hx = o.dx + 5, hy = o.dy - 14, L = Math.hypot(x - hx, y - hy), n = R(L / 2.4); for (let j = 1; j < n; j++) { const f = j / n; g.fillRect(R(lerp(hx, x, f)), R(lerp(hy, y, f) + Math.sin(f * Math.PI) * L * 0.09), 1, 1); }
        const dai = R(d.r * (c.passed[i] ? 3.2 : 1.7)); for (let j = 0; j < dai; j++) { const f = j / dai, tx = x + Math.sin(t * 3 + j / 5 + i) * (2 + f * 5) - f * dai * 0.28, ty = y + d.r * 0.86 + j; if (c.passed[i]) { g.fillStyle = ['#ff6a58', '#ffb648', '#ffe27a', '#b8f07a', '#8fd8ff', '#ff9ad0'][Math.floor(j / 3) % 6]; g.fillRect(R(tx) - 1, R(ty), j % 6 < 3 ? 4 : 2, 1); } else { g.fillStyle = c.m(j % 7 < 3 ? a : e); g.fillRect(R(tx) - (j % 7 < 3 ? 1 : 0), R(ty), j % 7 < 3 ? 3 : 1, 1); } }
      }
      g.drawImage(d.img, R(x - d.w), R(y - d.w)); c.o(i, x, y, d.r * 2.1, d.r * 2.1);
    });
  },
});
