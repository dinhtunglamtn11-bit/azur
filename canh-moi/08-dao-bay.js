// Đảo bay: mỗi chủ đề là một hòn đảo lơ lửng, từ đá trọc tới cỏ cây, nhà cửa, thác nước.
import { dung, hash, dither, R, S, pick, rai, cay, tan, da, poly, surface, coDuoi, quang, chimBay, line, cau, oval } from './bo-ve.js';

const DAT = ['#4a3448', '#6c4c58', '#926c6c', '#bc9484', '#e0c0a0'];
const CO = ['#3c7c44', '#58a048', '#80c454', '#b4e470'];
const MAI = [['#a83c38', '#d8604c', '#f49070'], ['#3a5c9c', '#5884c4', '#88b4e8'], ['#7a489c', '#a470c4', '#d0a4e8'], ['#c0782c', '#e8a444', '#ffd080']];

function bienMay(s, y0, pal, seed, cao) { // biển mây cuồn cuộn
  for (let i = 0; i < 24; i++) { const x = i * 14.5 + hash(i, seed) * 8, r = 11 + hash(i, seed, 2) * cao, cy = y0 + 8 - hash(i, seed, 3) * 7; for (let y = -r; y < S - cy; y++) for (let a = -r; a <= r; a++) { if (y < 0 && a * a + y * y > r * r) continue; const px = R(x + a), py = R(cy + y); s.set(px, py, pick(pal, (y / r + 0.9) * 1.5 + (a / r) * 0.4 + dither(px, py) * 0.8)); } }
}
function dao(t, cx, y, w, q, i, qua) { // y: mặt cỏ, w: nửa bề rộng
  const sau = w * 1.15;
  for (let j = 0; j < sau; j++) { const u = j / sau, r = w * (1 - u ** 1.5) * (0.94 + 0.1 * Math.sin(j / 3 + i)); for (let x = -r; x <= r; x++) { const px = R(cx + x + u * u * Math.sin(i * 2) * 5), py = R(y + j), nut = hash(Math.floor((px + py * 0.5) / Math.max(3, w * 0.16)), Math.floor((py - px * 0.2) / Math.max(3, w * 0.2)), i) - 0.5; t.set(px, py, pick(DAT, 2.7 - (x / w) * 1.5 - u * 1.1 + nut * 1.7 + dither(px, py) * 0.6)); } }
  const xanh = Math.min(1, q * 3);
  if (q > 0.01) {
    for (let x = -w; x <= w; x++) { if (Math.abs(x) > w * (0.3 + 0.7 * xanh)) continue; const px = R(cx + x), h = 2 + w * 0.09 + hash(px >> 1, i) * w * 0.14; for (let j = -2; j < h; j++) t.set(px, R(y + j), pick(CO, 2.8 - (j / h) * 2 - (x / w) * 0.5 + dither(px, R(y + j)) * 0.6)); }
    for (let x = -w * 0.8; x < w * 0.8; x += 3) if (Math.abs(x) < w * xanh && hash(R(x), i, 2) > 0.4) t.rect(R(cx + x), R(y - 4), 1, 2, CO[3]);
  } else for (const x of [-0.4, 0.2]) t.rect(R(cx + x * w), R(y - 2), 3, 2, DAT[3]);
  const kieu = i % 4, [m0, m1, m2] = MAI[(i * 3 + 1) % 4], z = Math.min(1, q / 0.85);
  if (q > 0.12) { const r = w * 0.34 * z; cay(t, cx - w * 0.52, y, Math.max(3, r), kieu === 2 ? ['#8a2f5c', '#c4548c', '#f08cb8', '#ffc4dc', '#ffe4f0'] : kieu === 1 ? ['#8a4414', '#c4701c', '#eca034', '#ffd06c'] : undefined, i + 1); if (q > 0.4) cay(t, cx + w * 0.62, y, Math.max(3, r * 0.7), undefined, i + 6); }
  if (q > 0.5) { // nhà, tháp hay vòm đá
    const n = Math.min(1, (q - 0.5) / 0.4), hw = w * 0.26, hh = w * (kieu === 3 ? 0.9 : 0.42) * n, x0 = cx + w * 0.12;
    for (let j = 0; j < hh; j++) for (let x = -hw; x <= hw; x++) t.set(R(x0 + x), R(y - 1 - j), pick(['#b09c94', '#d8c8b4', '#f4e8d0', '#fffaf0'], 2.2 - (x / hw) * 1.2 + dither(R(x0 + x), j) * 0.5));
    for (let j = 0; j < w * 0.42 * n; j++) { const r = (hw * 1.4) * (1 - j / (w * 0.42)); for (let x = -r; x <= r; x++) t.set(R(x0 + x), R(y - 1 - hh - j), pick([m0, m1, m2], 1.4 - (x / r) * 1.1 + (j % 3 ? 0 : -0.5))); }
    const c1 = Math.max(2, R(w * 0.13)); t.rect(R(x0 - c1 / 2), R(y - hh * 0.4) , c1, R(hh * 0.4), '#6a4438'); if (hh > 9) t.rect(R(x0 - c1 / 2), R(y - hh * 0.8), c1, c1, q > 0.9 ? '#ffe27a' : '#5c84a8');
  }
  if (qua) { coDuoi(t, cx - w * 0.14, y, Math.max(12, w * 0.7), '#ff6a58'); for (let k = 0; k < 6; k++) { const x = R(cx + (k / 5 - 0.5) * w * 1.6); t.rect(x, R(y - 3), 2, 2, ['#ff9ad0', '#ffe27a', '#ffffff'][k % 3]); } poly(t, [[cx - 3, y + sau * 0.9], [cx + 1, y + sau * 0.86], [cx + 4, y + sau * 0.92], [cx + 1, y + sau * 1.2]], '#8ff0d0'); t.rect(R(cx), R(y + sau * 0.93), 1, 4, '#ffffff'); }
}

export const scene = dung({
  ten: 'Đảo bay', mat: [66, 60, 22], chan: 300, phao: [30, 290, 20, 120],
  bang: { 0: { troi: ['#3f7fd0', '#5c9ce0', '#84bcec', '#b0d8f4', '#d8ecf4', '#fff0dc'] } },
  moc: ['Những tảng đá trôi', 'Cỏ mọc trên đảo', 'Đảo có rừng cây', 'Có người đến ở', 'Vương quốc trên mây'],
  cho(n) { return rai(n, 8, 312, 34, 268, { lech: 0.22, seed: 3, ti: 0.86 }).map((o, i) => ({ ...o, w: Math.min(38, o.o * 0.4) * (0.9 + hash(i, 8) * 0.18) })); },
  nen(s, c) {
    for (const [x, y, w] of [[250, 92, 15], [118, 70, 9], [292, 170, 10], [30, 150, 11], [180, 130, 7]]) { for (let j = 0; j < w; j++) { const r = w * (1 - (j / w) ** 1.4); s.rect(R(x - r), y + j, R(r * 2), 1, j < 2 ? '#a4ccd0' : '#90aed0'); } s.rect(x - 3, y - 5, 5, 5, '#90aed0'); poly(s, [[x - 5, y - 5], [x, y - 11], [x + 4, y - 5]], '#809cc4'); }
    bienMay(s, 262, ['#f4faff', '#dcecf8', '#c4dcf0', '#acc8e6'], 1, 9); bienMay(s, 286, ['#fcfeff', '#eef6fc', '#d8e8f6', '#bcd4ec'], 2, 11); bienMay(s, 308, ['#fdfefe', '#f8fcff', '#e8f2fa', '#d0e2f2'], 3, 10);
  },
  sau(c) {
    c.hd = c.cho.map((o, i) => { const w = o.w * (0.74 + 0.26 * c.topics[i]), cx = R(w * 1.4 + 3), y = R(w * 1.75 + 14); return { w, cx, y, img: c.hinh(cx * 2 + 1, y + w * 1.5 + 5, (t) => dao(t, cx, y, w, c.topics[i], i, c.passed[i]), '#2c2040', true) }; });
  },
  tren(g, t, c) {
    const vt = c.cho.map((o, i) => [o.x + Math.sin(t * 0.3 + i * 1.7) * 2, o.y + Math.sin(t * 0.9 + i * 2.1) * 3]);
    c.cho.forEach((o, i) => { // cầu treo nối hai đảo xong
      const k = c.cho[i + 1]; if (!k || k.d !== o.d || c.topics[i] < 1 || c.topics[i + 1] < 1) return;
      const A = [vt[i][0] + c.hd[i].w * 0.9, vt[i][1] + 1], B = [vt[i + 1][0] - c.hd[i + 1].w * 0.9, vt[i + 1][1] + 1], L = B[0] - A[0]; if (L < 6) return;
      for (let a = 0; a <= L; a += 1) { const u = a / L, y = A[1] + (B[1] - A[1]) * u + Math.sin(u * Math.PI) * L * 0.16, x = R(A[0] + a); g.fillStyle = c.m('#6a4438'); g.fillRect(x, R(y - 5), 1, 1); if (a % 2 < 1) { g.fillStyle = c.m('#c49a6c'); g.fillRect(x, R(y), 1, 2); } if (R(a) % 5 === 0) { g.fillStyle = c.m('#6a4438'); g.fillRect(x, R(y - 5), 1, 5); } }
    });
    for (const i of c.lop) {
      const o = c.cho[i], h = c.hd[i], [x, y] = vt[i];
      g.drawImage(h.img, R(x - h.cx), R(y - h.y));
      if (c.topics[i] > 0.7) { const tx = R(x + h.w * 0.78), L = R(h.w * 1.5); for (let j = 0; j < L; j += 2) { g.fillStyle = `rgba(${(Math.floor(j / 2 - t * 9) % 4 + 4) % 4 < 2 ? '255,255,255' : '150,214,250'},${0.9 - (j / L) * 0.85})`; g.fillRect(tx + (j > L * 0.6 ? -1 : 0), R(y + 1 + j), j > L * 0.6 ? 5 : 3, 2); } }
      if (c.passed[i]) quang(g, x, y + h.w * 1.2, R(h.w * 0.6), '#8ff0d0', 0.9);
      c.o(i, x, y + h.w * 0.1, h.w * 2, h.w * 2);
    }
    chimBay(g, t, 2 + R(c.p * 3), 60);
    if (c.p > 0.5) { // phi thuyền
      c.nho.pt ||= c.hinh(54, 36, (s) => { cau(s, 27, 12, 24, 10, ['#8a4a2c', '#c87a3c', '#f0b45c', '#ffe0a0']); for (let x = 8; x < 48; x += 8) line(s, x, 5, x, 20, '#a85c34'); poly(s, [[2, 5], [9, 12], [2, 19]], '#d8503c'); s.rect(18, 24, 20, 7, '#7d5533'); s.rect(18, 24, 20, 1, '#cf9a5e'); for (const x of [20, 26, 32]) s.rect(x, 26, 3, 3, '#ffe27a'); line(s, 20, 20, 20, 24, '#4a2c1c'); line(s, 36, 20, 36, 24, '#4a2c1c'); }, '#3a2438');
      g.drawImage(c.nho.pt, R(((t * 8 + 200) % 440) - 60), 14 + R(Math.sin(t * 0.8) * 3));
    }
  },
});
