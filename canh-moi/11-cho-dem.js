// Chợ đêm: mỗi chủ đề là một gian hàng, từ xe đẩy phủ bạt tới lúc lên đèn, đông khách.
import { dung, hash, dither, R, S, doan, pick, hang, vat, bong, khoi, quang, oval, cau, line, nguoi, block } from './bo-ve.js';

const BAT = [['#d8403c', '#fff4e0'], ['#2f7fc4', '#fff4e0'], ['#f0a02c', '#fff4e0'], ['#3f9e5c', '#fff0a8'], ['#a04cc0', '#ffd8f0'], ['#e85a94', '#fff4e0'], ['#1c9c9c', '#d8fff0']];
const DEN = ['#ffd766', '#ff6a58', '#8fd8ff', '#ff9ad0', '#8ff0d0'];

function hangHoa(t, cx, y, k, loai, q) { // bày trên mặt quầy
  const so = 1 + R(q * 4), X = (i) => cx + (i - (so - 1) / 2) * 6 * k;
  for (let i = 0; i < so; i++) {
    const x = X(i);
    if (loai === 0) { oval(t, x, y - 2 * k, 2.8 * k, 1.6 * k, '#e8ecf4'); oval(t, x, y - 3 * k, 2.2 * k, 1 * k, '#e8b04c'); t.set(R(x), R(y - 3 * k), '#4c9438'); } // tô mì
    else if (loai === 1) { const m = ['#e8402c', '#ffb02c', '#7cc04c', '#c04c9c'][i % 4]; for (const [a, b] of [[-1.6, 1], [1.6, 1], [0, 3]]) cau(t, x + a * k, y - (b + 1) * k, 1.8 * k, 1.8 * k, [m, m, '#fff3b8']); } // trái cây
    else if (loai === 2) { line(t, x, y, x + 1.5 * k, y - 8 * k, '#d8b070'); for (const b of [2, 4.4, 6.8]) oval(t, x + b * 0.18 * k, y - b * k, 1.4 * k, 1.2 * k, ['#a84c24', '#d8743c', '#7a3418'][i % 3]); } // xiên nướng
    else if (loai === 3) { const m = ['#ff9ad0', '#8fd8ff', '#b8f07a'][i % 3]; t.rect(R(x - 1.4 * k), R(y - 6 * k), R(3 * k), R(6 * k), m); t.rect(R(x - 1.8 * k), R(y - 7 * k), R(3.8 * k), 1, '#ffffff'); t.rect(R(x), R(y - 9 * k), 1, R(3 * k), '#e8402c'); } // nước
    else if (loai === 4) { cau(t, x, y - 3 * k, 2 * k, 2.4 * k, ['#8a5a34', '#c08a54', '#e8bc88']); cau(t, x, y - 6.4 * k, 1.7 * k, 1.6 * k, ['#8a5a34', '#c08a54', '#e8bc88']); t.set(R(x - 1.4 * k), R(y - 8 * k), '#8a5a34'); t.set(R(x + 1.4 * k), R(y - 8 * k), '#8a5a34'); } // gấu bông
    else { oval(t, x, y - 1.4 * k, 2.6 * k, 1.4 * k, ['#f4d8a0', '#e8a4b8', '#a8d890'][i % 3]); t.rect(R(x - k), R(y - 2.6 * k), R(2 * k), 1, '#fff8e8'); } // bánh
  }
}

export const scene = dung({
  ten: 'Chợ đêm', gio: [2, 1, 0], tenBienThe: ['Đêm', 'Chập tối', 'Buổi sáng'], mat: [268, 44, 16], phao: [40, 280, 20, 80],
  moc: ['Phố mới dọn hàng', 'Gian hàng đầu tiên', 'Phố đã lên đèn', 'Khách kéo tới đông', 'Chợ đêm náo nhiệt'],
  cho: (n) => hang(n, { y0: 212, y1: 298, rong: 48, cao: 50, kMax: 1.7, chong: 0.5, xa: 0.76 }),
  nen(s, c) {
    for (let l = 0; l < 2; l++) for (let i = 0; i < 12; i++) { // nhà phố hai lớp
      const x = i * 29 - 6 + l * 13, w = 27, h = (l ? 44 : 76) + hash(i, l, 3) * (l ? 38 : 48), y0 = 184 - h, m = l ? ['#40405c', '#54506c', '#6c647c'] : ['#5c6488', '#6c7498', '#7c84a4'];
      for (let y = R(y0); y < 200; y++) for (let a = 0; a < w; a++) s.set(R(x + a), y, a === 0 ? m[2] : a > w - 4 ? m[0] : m[1]);
      s.rect(R(x - 1), R(y0), w + 2, 2, m[2]);
      for (let y = y0 + 7; y < 178; y += 10) for (let a = 4; a < w - 5; a += 7) { const g = hash(i * 7 + a, R(y), l + 4); s.rect(R(x + a), R(y), 4, 6, c.v === 0 ? (g > 0.5 ? '#a8c4d8' : '#4c5c80') : g > 0.72 - c.p * 0.25 ? (g > 0.9 ? '#8fd8ff' : '#ffd766') : '#2f3350'); if (l) s.rect(R(x + a) - 1, R(y) + 6, 6, 1, m[2]); }
      if (l && hash(i, 9) > 0.35) { const bx = R(x + 5 + hash(i, 6) * 10), by = R(y0 + 14 + hash(i, 5) * 16), d = c.p > hash(i, 8) * 0.8, cc = DEN[i % 5]; s.rect(bx, by, 8, 24, '#241c38'); s.rect(bx + 1, by + 1, 6, 22, d ? cc : '#5c5878'); for (let j = 0; j < 4; j++) s.rect(bx + 2, by + 3 + j * 5, 4, 3, d ? '#ffffff' : '#7c7894'); }
      if (!l && i % 3 === 0) { s.rect(R(x + 8), R(y0 - 9), 9, 9, m[0]); s.rect(R(x + 12), R(y0 - 18), 1, 9, m[0]); }
    }
    for (let y = 194; y < S; y++) for (let x = 0; x < S; x++) { // mặt đường lát gạch ướt
      const d = (y - 176) / 60, u = Math.floor(((x - 160) / d) / 11 + 50), h = Math.floor(Math.log(d) * 11), le = Math.abs((((x - 160) / d) / 11 + 50) - u) < 0.09;
      const am = Math.sin(x / 13 + Math.sin(y / 9) * 2) + Math.sin(y / 5) * 0.4;
      s.set(x, y, le ? '#4c4860' : pick(['#5c5870', '#6c6880', '#807c92', '#9c98a8'], 1.1 + (hash(u, h, 2) - 0.5) * 1.6 + (am > 0.9 ? 1.1 : 0) + dither(x, y) * 0.7));
    }
  },
  ve(s, c) {
    for (const x of [6, 108, 212, 314]) { s.rect(x - 1, 112, 3, 90, '#2a2438'); s.rect(x - 3, 200, 7, 3, '#2a2438'); }
    for (const [a, b] of [[6, 108], [108, 212], [212, 314]]) for (let x = a; x <= b; x++) { const u = (x - a) / (b - a), y = R(114 + Math.sin(u * Math.PI) * 17); s.set(x, y, '#2a2438'); const j = x - a; if (j % 9 === 4) { const on = c.p * 36 > ((a * 0.35) + j) / 9; s.rect(x - 1, y + 1, 3, 4, on ? DEN[(j / 9 | 0) % 5] : '#6a667c'); if (on && j % 18 === 4) c.den(x, y + 3, 9, DEN[(j / 9 | 0) % 5]); } }
    for (const i of c.lop) {
      const o = c.cho[i], k = o.k, q = c.topics[i], [m, m2] = BAT[i % 7], qua = c.passed[i];
      bong(s, o.x, o.y, 21 * k, 3);
      vat(s, o.x, o.y, 46 * k, 54 * k, (t, cx, b) => {
        const W = 17 * k;
        if (q <= 0.01) { // xe đẩy còn phủ bạt, chằng dây
          t.rect(R(cx - 13 * k), R(b - 8 * k), R(26 * k), R(3 * k), '#a8703c'); t.rect(R(cx - 13 * k), R(b - 8 * k), R(26 * k), 1, '#e0a868');
          for (let y = 0; y < 14 * k; y++) { const w = Math.min(13, 9 + y / k * 0.6 + Math.sin(y / 2 / k) * 0.5) * k; for (let x = -w; x <= w; x++) { const px = R(cx + x), py = R(b - 21 * k + y); t.set(px, py, Math.abs(Math.abs(x) - y * 0.75) < 0.8 ? '#f4e4b8' : pick(['#8c7458', '#b09470', '#d0b48c', '#ecd4ac'], 2 - (x / w) * 1.1 + Math.sin(x / 2.2 / k) * 0.6 - y / 30 + dither(px, py) * 0.6)); } }
          for (const x of [-8, 8]) { oval(t, cx + x * k, b - 3.4 * k, 3.6 * k, 3.6 * k, '#4a2c1c'); oval(t, cx + x * k, b - 3.4 * k, 2.4 * k, 2.4 * k, '#c48a50'); line(t, cx + (x - 2) * k, b - 3.4 * k, cx + (x + 2) * k, b - 3.4 * k, '#4a2c1c'); line(t, cx + x * k, b - 5.4 * k, cx + x * k, b - 1.4 * k, '#4a2c1c'); }
          line(t, cx + 13 * k, b - 7 * k, cx + 20 * k, b - 12 * k, '#a8703c', Math.max(1, R(1.4 * k))); return; }
        const cot = doan(q, 0, 0.3), quay = doan(q, 0.1, 0.4), mai = doan(q, 0.35, 0.65), do1 = doan(q, 0.6, 1);
        for (const x of [-W, W - 1]) t.rect(R(cx + x), R(b - 34 * k * cot), Math.max(1, R(1.6 * k)), R(34 * k * cot) + 1, '#8a5a34');
        if (mai > 0.2) for (let y = 0; y < 18 * k; y++) for (let x = -W + 1; x < W - 1; x++) t.set(R(cx + x), R(b - 30 * k + y), pick(['#3a2838', '#54384a', '#6c4a54'], 1.4 - Math.abs(x / W) + dither(R(cx + x), y) * 0.6)); // hậu cảnh trong quầy
        if (q > 0.55) { const y = b - 13 * k; oval(t, cx - 2 * k, y - 11 * k, 3 * k, 3.2 * k, '#f2c49a'); t.rect(R(cx - 5.4 * k), R(y - 15 * k), R(6.6 * k), R(2.6 * k), i % 2 ? '#fff8ec' : '#3a2418'); t.rect(R(cx - 6 * k), R(y - 8 * k), R(8 * k), R(8 * k), i % 3 ? m : '#fff4e0'); t.set(R(cx - 3 * k), R(y - 11 * k), '#20141c'); t.set(R(cx - 0.6 * k), R(y - 11 * k), '#20141c'); }
        if (quay > 0) { const h = 13 * k * quay; t.rect(R(cx - W - k), R(b - h), R(2 * W + 2 * k), R(h) + 1, '#a8703c'); for (let x = -W; x < W; x += 4) t.rect(R(cx + x), R(b - h + 2), 1, R(h) - 1, '#7d4a28'); t.rect(R(cx - W - 2 * k), R(b - h), R(2 * W + 4 * k), Math.max(1, R(1.8 * k)), '#e8bc80'); if (quay >= 1) { const w = R(12 * k); t.rect(R(cx - w / 2), R(b - 9 * k), w, R(5 * k), m); t.rect(R(cx - w / 2) + 1, R(b - 9 * k) + 1, w - 2, 1, m2); t.rect(R(cx - w / 2) + 2, R(b - 7 * k) + 1, w - 4, 1, m2); } }
        if (do1 > 0) hangHoa(t, cx, R(b - 13 * k), k, i % 6, do1);
        if (mai > 0) { const w0 = W * mai; for (let y = 0; y < 11 * k; y++) { const w = w0 * (0.84 + (y / (11 * k)) * 0.36); for (let x = -w; x <= w; x++) { const so = Math.floor((x / w + 1) * 3.99); t.set(R(cx + x), R(b - 42 * k + y), y < 1.2 ? '#fff8ec' : so % 2 ? m2 : m); } } for (let a = 0; a < 8; a++) { const w = w0 * 1.2, x = cx - w + ((a + 0.5) / 8) * 2 * w; oval(t, x, b - 31 * k, w / 8, 2 * k, a % 2 ? m2 : m); } }
        if (qua) { t.rect(R(cx - 9 * k), R(b - 51 * k), R(18 * k), R(7 * k), '#2a1c38'); t.rect(R(cx - 8 * k), R(b - 50 * k), R(16 * k), R(5 * k), '#ffd766'); for (let a = -6; a < 7; a += 4) t.rect(R(cx + a * k), R(b - 49 * k), Math.max(1, R(2 * k)), R(3 * k), '#d8403c'); }
      }, '#1c1430');
      if (q > 0.65) { for (const x of qua ? [-13, -4.5, 4.5, 13] : [-8, 8]) { const X = R(o.x + x * k), Y = R(o.y - 28 * k); s.rect(X, Y - 2, 1, 2, '#2a1c38'); s.rect(X - 1, Y, 3, 3, qua ? DEN[(i + R(x + 13)) % 5] : '#ffe27a'); } c.den(o.x, o.y - 24 * k, 24 * k, '#ffb648'); }
      c.o(i, o.x, o.y - 21 * k, 38 * k, 44 * k);
    }
  },
  sau(c) { c.ng = ['#d9483b', '#3f7fc4', '#f0b030', '#8a5ac8', '#3f9e6a', '#e87ca8', '#f4f0e8'].map((a, i) => [0, 1].map((f) => c.hinh(14, 20, (s) => { nguoi(s, 7, 17 - f, a, { toc: ['#3a2418', '#1c1820', '#6a4424'][i % 3], quan: ['#7088b8', '#a08470', '#8484ac'][i % 3] }); if (i % 3 === 0) { s.rect(11, 10 - f, 1, 6, '#e8c890'); s.rect(10, 9 - f, 3, 3, ['#ff9ad0', '#8fd8ff'][i % 2]); } }, null, true))); },
  tren(g, t, c) {
    const dam = 1 + R(c.p * 13);
    for (let i = 0; i < dam; i++) { const d = i % 2 ? 1 : -1, x = ((t * (6 + (i % 4) * 3) * d + i * 61) % 350 + 350) % 350 - 15, y = [206, 250, 300, 306, 208, 303][i % 6]; g.drawImage(c.ng[i % 7][Math.floor(t * 5 + i) % 2], R(x), y); }
    c.cho.forEach((o, i) => { if (c.topics[i] >= 0.9 && (i % 6 === 0 || i % 6 === 2)) khoi(g, t + i, o.x + 5 * o.k, o.y - 20 * o.k, 0.4, 22 * o.k, 6); });
  },
});
