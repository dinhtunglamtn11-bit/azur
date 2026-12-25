// Chợ nổi miền Tây: mỗi chủ đề là một chiếc ghe, từ xuồng trống tới ghe đầy trái cây, có cây bẹo.
import { dung, hash, dither, R, S, doan, hills, nuoc, pick, hang, coDua, oval, cau, line, tan, vat, poly, glints, chimBay, mirror } from './bo-ve.js';

const VO = [['#4a2a18', '#7a4a28', '#a8703c', '#d49c5c'], ['#1c4458', '#2c6c84', '#4c98ac', '#8ccccc'], ['#5c2420', '#944030', '#c86444', '#f09870'], ['#2c4c34', '#447450', '#68a070', '#a4d09c']];
const QUA = [['#e07c24', '#ffb04c'], ['#3c8c34', '#8ccc50'], ['#e8b820', '#ffe880'], ['#d83c34', '#ff8c78'], ['#7c3c8c', '#b878c4'], ['#c8a840', '#f0dc88'], ['#e85c80', '#ffb0c0']];

function ghe(s, cx, b, k, q, i, qua) { // b: mép nước
  const m = VO[(i * 3 + (i >> 1)) % 4], L = 23 * k, [d, l] = QUA[i % 7];
  const mai = doan(q, 0.12, 0.45), hg = doan(q, 0.4, 0.95);
  if (qua) { const x = R(cx - 12 * k); s.rect(x, R(b - 42 * k), Math.max(1, R(1.2 * k)), R(36 * k), '#c89c5c'); for (let j = 0; j < 4; j++) { const y = b - (39 - j * 6) * k, a = j % 2 ? 1 : -1; line(s, x, y, x + a * 3 * k, y + 1, '#7a4a28'); cau(s, x + a * 3 * k, y + 3 * k, 2 * k, 2 * k, QUA[(i + j) % 7]); } s.rect(x + 1, R(b - 42 * k), R(8 * k), R(5 * k), '#e0382c'); s.rect(x + R(3 * k), R(b - 41 * k), Math.max(2, R(2.4 * k)), Math.max(2, R(2.4 * k)), '#ffe27a'); }
  if (mai > 0) { // mái vòm lá
    const w = 9.5 * k, h = 13 * k * mai, x0 = cx + 7 * k; for (let y = 0; y < h; y++) { const r = w * (1 - (y / (13.6 * k)) ** 3); for (let x = -r; x <= r; x++) { const px = R(x0 + x), py = R(b - 5 * k - y), cua = Math.abs(x + 3 * k) < 4 * k && y < 8.6 * k; s.set(px, py, cua ? (q > 0.9 ? '#4a2c1c' : '#342018') : pick(['#6c4c28', '#94702f', '#bc9448', '#e4c47c'], 2.2 - (x / w) * 0.9 + (R(x + y) % 4 === 0 ? -0.8 : 0) + dither(px, py) * 0.6)); } }
  }
  if (q > 0.55) { const x = cx + 3 * k, y = b - 6 * k; s.rect(R(x - 2.4 * k), R(y - 6 * k), R(5 * k), R(6 * k), ['#8a4a9c', '#3f7fc4', '#d8486c', '#3f9e6a'][i % 4]); s.rect(R(x - 1.6 * k), R(y - 9.4 * k), R(3.4 * k), R(3.6 * k), '#f2c49a'); for (let j = 0; j < 4 * k; j++) { const r = 1 * k + j * 1.1; s.rect(R(x - r), R(y - 13 * k + j), R(r * 2), 1, j > 3 * k ? '#c49448' : '#f4dc98'); } line(s, x + 3 * k, y - 4 * k, x + 15 * k, y - 11 * k, '#a8703c'); }
  const so = R(hg * 13); for (let j = 0; j < so; j++) { const h = j < 6 ? 0 : j < 11 ? 1 : 2, a = h === 0 ? j : h === 1 ? j - 5.5 : j - 9.5; cau(s, cx + (-17 + a * 3.1) * k, b - (5.6 + h * 2.9) * k, 2 * k, 2 * k, [d, l, '#fff3b8']); }
  for (let y = 0; y < 9 * k; y++) { const u = y / (9 * k), w = L * (1 - u * 0.34 - u * u * 0.12), cong = (1 - u) ** 2; for (let x = -w; x <= w; x++) { const px = R(cx + x), nang = Math.max(0, Math.abs(x / L) - 0.66) ** 1.5 * 22 * k * cong, py = R(b - 5 * k + y - nang); s.set(px, py, y < 1.2 * k ? m[3] : pick(m, 2.1 - u * 1.8 - (x / L) * 0.3 + (R(y / k) % 3 === 0 ? -0.5 : 0) + dither(px, py) * 0.5)); } }
  for (const a of [-1, 1]) { const x = cx + a * 17.5 * k, y = b - 3 * k; oval(s, x, y, 1.8 * k, 1.5 * k, '#ffffff'); s.rect(R(x), R(y - 0.5 * k), Math.max(1, R(k)), Math.max(1, R(k)), '#1c1420'); } // mắt ghe
  if (q <= 0.01) line(s, cx - 8 * k, b - 6 * k, cx + 10 * k, b - 9 * k, '#cf9a5e', 1);
}

export const scene = dung({
  ten: 'Chợ nổi', gio: [1, 0, 2], mat: [76, 118, 20], chan: 176, phao: [40, 280, 20, 84],
  bang: { 1: { troi: ['#5c78b8', '#8c8cc0', '#c49cb8', '#f0b0a0', '#fcc88c', '#ffe4a4'] } }, tenBienThe: ['Bình minh', 'Ban ngày', 'Đêm trăng'],
  moc: ['Khúc sông sớm mai', 'Ghe đầu tiên cập bến', 'Bến sông tấp nập', 'Trái cây đầy khoang', 'Chợ nổi đông vui'],
  cho: (n) => hang(n, { x0: 4, x1: 316, y0: 206, y1: 300, rong: 52, cao: 42, kMax: 1.7, chong: 0.5, xa: 0.74 }),
  nen(s, c) {
    hills(s, 156, 6, 48, 2, ['#9cb8a8', '#8cac9c', '#7ca08c', '#84a888'], 176);
    for (let i = 0; i < 30; i++) tan(s, i * 11 + hash(i, 1) * 6, 162 + hash(i, 2) * 5, 10 + hash(i, 3) * 5, 8 + hash(i, 4) * 4, ['#3c6c4c', '#50845a', '#6ca068', '#94c07c'], i);
    nuoc(s, 172, S, ['#d0b8a0', '#b8a08c', '#94907c', '#748470', '#5c7464', '#48645a']);
  },
  ve(s, c) {
    for (const [x, h, l, k] of [[18, 66, -10, 1], [104, 48, 8, 2], [188, 58, -9, 3], [300, 72, 12, 4], [262, 46, -7, 5], [144, 38, 5, 6]]) coDua(s, x, 174, h, l, k);
    for (const [x, k, m] of [[52, 1, 0], [226, 1.1, 1], [154, 0.8, 2], [286, 0.75, 0]]) vat(s, x, 184, 48 * k, 42 * k, (t, cx, b) => { // nhà sàn ven sông
      for (const d of [-16, -6, 4, 14]) t.rect(R(cx + d * k), R(b - 12 * k), Math.max(2, R(2 * k)), R(12 * k) + 1, '#4a3424'); t.rect(R(cx - 20 * k), R(b - 13 * k), R(40 * k), R(2 * k), '#a8703c');
      for (let y = 0; y < 14 * k; y++) for (let a = -16 * k; a < 16 * k; a++) t.set(R(cx + a), R(b - 13 * k - y), pick([['#5c8c94', '#7cacb0', '#a4ccc8'], ['#b4784c', '#d09c68', '#ecc490'], ['#7c8c5c', '#a0ac74', '#c8cc98']][m], 1.3 - a / (18 * k) + (R(a) % 4 === 0 ? -0.6 : 0) + dither(R(cx + a), R(y)) * 0.4));
      t.rect(R(cx - 4 * k), R(b - 23 * k), R(7 * k), R(10 * k), '#4a2c20'); for (const a of [-12, 7]) t.rect(R(cx + a * k), R(b - 23 * k), R(5 * k), R(5 * k), c.v !== 0 ? '#ffe27a' : '#3c5864'); poly(t, [[cx - 21 * k, b - 26 * k], [cx - 13 * k, b - 38 * k], [cx + 13 * k, b - 38 * k], [cx + 21 * k, b - 26 * k]], (px, py) => pick([['#a84c34', '#c86c48'], ['#7c6440', '#a08858'], ['#5c6c84', '#8094a8']][m], (py % 3 ? 1 : 0)));
      t.rect(R(cx + 15 * k), R(b - 12 * k), Math.max(1, R(k)), R(12 * k), '#7a5434'); for (let j = 0; j < 4; j++) t.rect(R(cx + 13 * k), R(b - (2 + j * 3) * k), R(6 * k), 1, '#7a5434');
    });
    for (let i = 0; i < 26; i++) { const x = hash(i, 8) * S, y = 182 + hash(i, 9) * 5; oval(s, x, y, 4, 1.6, i % 3 ? '#4c8c4c' : '#74b05c'); if (i % 5 === 0) s.rect(R(x), R(y - 3), 2, 3, '#b48cd8'); }
  },
  sau(c) { c.ghe = c.cho.map((o, i) => { const k = o.k, w = R(56 * k) + 6, b = R(45 * k) + 4; return { b, w, img: c.hinh(w, b + 6 * k + 3, (s) => ghe(s, w / 2, b, k, c.topics[i], i, c.passed[i]), '#2a1c20') }; }); },
  duoi(g, t, c) { mirror(g, c.layer, 184, t, 0.36, 40); g.fillStyle = c.v === 2 ? 'rgba(244,240,212,.45)' : 'rgba(255,232,170,.6)'; for (let i = 0; i < 20; i++) { const w = 5 + ((i * 7) % 15); g.fillRect(R(76 - w / 2 + Math.sin(t * 2 + i) * 5), 178 + i * 4, w, 1); } },
  tren(g, t, c) {
    glints(g, t, 190, c.v === 2 ? '#a8b8dc' : '#ffecc8', 22);
    for (const i of c.lop) {
      const o = c.cho[i], a = c.ghe[i], y = o.y + Math.sin(t * 1.3 + i * 1.9) * 1.2, x = o.x + Math.sin(t * 0.3 + i * 2.3) * 2, k = o.k;
      g.save(); g.globalAlpha = 0.26; g.translate(0, R(y + 7 * k) * 2 - 0); g.scale(1, -1); g.drawImage(a.img, 0, a.b - R(17 * k), a.w, R(17 * k) + R(5 * k), R(x - a.w / 2), R(y + 7 * k) - R(17 * k) + R(3 * k), a.w, R(17 * k) + R(5 * k)); g.restore();
      g.drawImage(a.img, R(x - a.w / 2), R(y - a.b));
      g.fillStyle = 'rgba(255,248,230,.7)'; g.fillRect(R(x - 19 * k + Math.sin(t * 2 + i) * 2), R(y + 4 * k), R(36 * k), 1); g.fillRect(R(x - 12 * k - Math.sin(t * 2 + i) * 2), R(y + 6 * k), R(22 * k), 1);
      c.o(i, x, y - 10 * k, 46 * k, 32 * k);
    }
    chimBay(g, t, 2 + R(c.p * 2), 54);
  },
});
