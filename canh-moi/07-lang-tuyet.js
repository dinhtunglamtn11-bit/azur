// Làng tuyết: mỗi chủ đề là một căn nhà gỗ, dựng từ đống gỗ tới lúc lên đèn, có khói bếp.
import { dung, hash, dither, R, S, doan, nui, hills, pick, hang, vat, thong, bong, khoi, oval, cau, line, nguoi, tan, saoVang, poly } from './bo-ve.js';

const TUYET = ['#8ca4d0', '#b0c4e4', '#d4e2f4', '#eef6fc', '#ffffff'];
const GOX = [['#4a2a1c', '#74452a', '#9c653c', '#c48a58'], ['#5c2424', '#8c3a34', '#b85a4a', '#dc8468'], ['#2c3c50', '#48607c', '#6c88a4', '#98b4c8'], ['#54402c', '#806444', '#ac8a60', '#d4b488']];
const DEN = ['#ff6a58', '#ffd766', '#8ff0d0', '#8fd8ff', '#ff9ad0'];

export const scene = dung({
  ten: 'Làng tuyết', gio: [2, 1, 0], mat: [52, 54, 15], phao: [60, 280, 24, 90],
  bang: { 2: { troi: ['#081028', '#0c1c3c', '#103050', '#184a64', '#2c6c78', '#589490'] }, 0: { troi: ['#6aa8dc', '#88bce4', '#a8d0ec', '#c8e2f0', '#e2eef4', '#f8ecdc'] } },
  moc: ['Đồng tuyết yên ắng', 'Dựng nhà đầu tiên', 'Khói bếp bay lên', 'Làng lên đèn', 'Đêm hội tuyết'],
  cho: (n) => hang(n, { y0: 206, y1: 292, rong: 46, cao: 46, kMax: 1.7, chong: 0.5, xa: 0.74 }),
  nen(s, c) {
    const da1 = ['#46587c', '#5c7094', '#7c90b0', '#a0b2cc'];
    nui(s, 40, 92, 210, 90, da1, TUYET, 3); nui(s, 292, 80, 210, 100, da1, TUYET, 6); nui(s, 168, 104, 210, 104, da1, TUYET, 9);
    for (let i = 0; i < 34; i++) thong(s, i * 10 + hash(i, 1) * 6, 194 + hash(i, 2) * 5, 20 + hash(i, 3) * 15, ['#1c3c48', '#28505a', '#38686a', '#508478'], ['#b0c4e4', '#e4eef8']);
    for (let x = 0; x < S; x++) { const top = R(190 + 5 * Math.sin(x / 37) + 3 * Math.sin(x / 13)); for (let y = top; y < S; y++) { const g = Math.sin(y / 13 + Math.sin(x / 41) * 2 + x / 60); s.set(x, y, y - top < 2 ? '#ffffff' : pick(TUYET, 2.7 + g * 0.8 - (y - top) / 190 + dither(x, y) * 0.9 + (hash(x, y, 4) > 0.985 ? 1 : 0))); } }
    for (let y = 300; y < S; y++) for (let x = 0; x < S; x++) { const e = 306 + 5 * Math.sin(x / 31 + 1) + 2 * Math.sin(x / 9); if (y > e) s.set(x, y, y < e + 1.5 ? '#ffffff' : pick(['#7cb4d8', '#98cce4', '#bce4f0'], 1 + Math.sin((x + y * 3) / 13) + dither(x, y))); }
  },
  ve(s, c) {
    for (const i of c.lop) {
      const o = c.cho[i], k = o.k, q = c.topics[i], m = GOX[(i * 7 + (i >> 2)) % 4], qua = c.passed[i];
      bong(s, o.x + 2 * k, o.y, 19 * k, 2 + k, 60);
      if (qua) { // cây thông Giáng sinh cạnh nhà
        const x = o.x + 19 * k, h = 26 * k; vat(s, x, o.y + 2, 20 * k, h, (t, cx, b) => thong(t, cx, b, h, undefined, ['#b0c4e4', '#ffffff']), '#142430');
        for (let j = 0; j < 7; j++) s.rect(R(x + (hash(i, j) - 0.5) * (4 + j) * k), R(o.y - h + (6 + j * 2.6) * k), 2, 2, DEN[j % 5]); saoVang(s, x, o.y - h, 3); c.den(x, o.y - h, 8 * k);
      }
      vat(s, o.x - 2 * k, o.y, 44 * k, 44 * k, (t, cx, b) => {
        const W = 15 * k, H = 15 * k;
        if (q <= 0.01) { for (const [x, y] of [[-7, 0], [0, 0], [7, 0], [-3.5, 1], [3.5, 1], [0, 2]]) { cau(t, cx + x * k, b - 3 * k - y * 5.4 * k, 3.3 * k, 3 * k, m); t.set(R(cx + x * k), R(b - 3 * k - y * 5.4 * k), m[0]); } oval(t, cx, b - 16.4 * k, 4 * k, 1.6 * k, '#ffffff'); for (const x of [-7, 7]) oval(t, cx + x * k, b - 6 * k, 3 * k, 1.2 * k, '#ffffff'); return; }
        const tuong = R(H * doan(q, 0, 0.45));
        for (let y = 0; y < tuong; y++) for (let x = -W; x <= W; x++) { const e = y / k % 4; t.set(R(cx + x), b - y, pick(m, (e < 1 ? 0.2 : e < 3 ? 2 : 2.8) - (x > W * 0.55 ? 0.8 : 0) + dither(R(cx + x), y) * 0.5)); }
        if (q > 0.3) { t.rect(R(cx - 4 * k), R(b - 11 * k), R(7 * k), R(11 * k) + 1, m[0]); t.rect(R(cx - 3 * k), R(b - 10 * k), R(5 * k), R(10 * k) + 1, qua ? '#c8403c' : '#6a4a34'); }
        const lua = q >= 0.85 ? '#ffe27a' : '#3c4c6c';
        if (q > 0.4) for (const x of [-11.5, 6]) { t.rect(R(cx + x * k) - 1, R(b - 11 * k) - 1, R(5 * k) + 2, R(6 * k) + 2, '#f4ecdc'); t.rect(R(cx + x * k), R(b - 11 * k), R(5 * k), R(6 * k), lua); t.rect(R(cx + (x + 2.5) * k), R(b - 11 * k), 1, R(6 * k), '#f4ecdc'); }
        const mai = doan(q, 0.45, 0.8);
        if (q > 0.72) { t.rect(R(cx + 7 * k), R(b - 35 * k), R(5 * k), R(14 * k), '#7c6470'); t.rect(R(cx + 7 * k), R(b - 35 * k), R(5 * k), 2, '#ffffff'); }
        for (let y = 0; y < 17 * k * mai; y++) { const w = (19.5 - (y / k) * 1.04) * k; for (let x = -w; x <= w; x++) { const px = R(cx + x), py = R(b - H - y), d = y / k; t.set(px, py, d < 1.4 && Math.sin(px * 1.1) > -0.2 ? '#ffffff' : pick(TUYET, 3.7 - (x / w) * 1.1 - (d < 3 ? 1.3 : 0) + dither(px, py) * 0.8)); } }
        if (q > 0.75) for (let x = -17; x < 18; x += 3) t.rect(R(cx + x * k), R(b - H + 1), 1, 1 + R(hash(x + 20, i) * 4 * k), '#d8f0fc');
        if (mai > 0.5) { const y = b - 21 * k; oval(t, cx - 1 * k, y, 2.6 * k, 2.6 * k, '#4a3440'); oval(t, cx - 1 * k, y, 1.6 * k, 1.6 * k, lua); }
      }, '#241c38');
      if (q >= 0.85) { c.den(o.x - 11 * k, o.y - 8 * k, 11 * k); c.den(o.x + 6 * k, o.y - 8 * k, 11 * k); }
      if (qua) for (let j = 0; j < 9; j++) { const u = j / 8, x = o.x + (-2 + (u - 0.5) * 38) * k, y = o.y - (14 + (1 - Math.abs(u - 0.5) * 2) * 17) * k; s.rect(R(x), R(y), 2, 2, DEN[(j + i) % 5]); }
      c.o(i, o.x - 1, o.y - 16 * k, 38 * k, 36 * k);
    }
    for (const [x, y, h] of [[-2, 316, 64], [324, 318, 70], [16, 320, 40], [304, 322, 42]]) thong(s, x, y, h, undefined, ['#b0c4e4', '#ffffff']);
    // người tuyết
    vat(s, 46, 306, 22, 28, (t, cx, b) => { cau(t, cx, b - 6, 7, 7, TUYET); cau(t, cx, b - 16, 5, 5, TUYET); t.rect(cx - 4, b - 25, 8, 5, '#2c2a40'); t.rect(cx - 6, b - 21, 12, 1, '#2c2a40'); t.rect(cx - 2, b - 17, 1, 1, '#20202c'); t.rect(cx + 1, b - 17, 1, 1, '#20202c'); t.rect(cx, b - 15, 4, 1, '#f0862c'); t.rect(cx - 5, b - 12, 10, 2, '#d8403c'); t.rect(cx + 2, b - 11, 2, 5, '#d8403c'); }, '#4c5c88');
  },
  duoi(g, t, c) { // cực quang uốn lượn
    if (c.v === 0) return;
    const a = (c.v === 2 ? 0.2 : 0.08) + c.p * 0.12;
    for (let d = 0; d < 3; d++) for (let x = 0; x < S; x += 4) {
      const y = 44 + d * 17 + Math.sin(x / 46 + t * 0.25 + d * 1.7) * 18 + Math.sin(x / 19 - t * 0.4 + d) * 5, h = 26 + Math.sin(x / 13 + t * 0.8 + d * 2) * 12, m = ['120,255,190', '110,220,255', '220,140,255'][d];
      g.fillStyle = `rgba(${m},${a})`; g.fillRect(x, R(y), 4, R(h * 0.4)); g.fillStyle = `rgba(${m},${a * 0.6})`; g.fillRect(x, R(y - h * 0.5), 4, R(h * 1.5)); g.fillStyle = `rgba(${m},${a * 0.35})`; g.fillRect(x, R(y - h), 4, R(h * 2));
    }
  },
  tren(g, t, c) {
    c.cho.forEach((o, i) => { if (c.topics[i] >= 0.95 && (c.n < 14 || i % 2 === 0)) khoi(g, t + i, o.x + 7 * o.k, o.y - 36 * o.k, 0.5, 26, 8); });
    for (let i = 0; i < 1 + R(c.p * 4); i++) { // người trượt băng
      const w = 60 + i * 9, x = R(170 + Math.sin(t * (0.5 + i * 0.07) + i * 2) * w), y = 313 + (i % 3) * 2; g.fillStyle = c.m('#2f3f5c'); g.fillRect(x - 2, y - 3, 2, 3); g.fillRect(x + 1, y - 2, 2, 3); g.fillStyle = c.m(['#d9483b', '#3f7fc4', '#f0b030', '#8a5ac8', '#3f9e6a'][i]); g.fillRect(x - 3, y - 9, 6, 6); g.fillStyle = c.m('#f2c49a'); g.fillRect(x - 2, y - 13, 4, 4); g.fillStyle = c.m('#fff0e0'); g.fillRect(x - 2, y - 14, 4, 2);
    }
    g.fillStyle = '#ffffff';
    for (let i = 0; i < 46; i++) { const v = 10 + (i % 4) * 6, y = (hash(i, 1, 14) * S + t * v) % S, x = (hash(i, 2, 14) * S + Math.sin(t * 0.7 + i) * 10 + S) % S; g.fillRect(R(x), R(y), i % 4 === 3 ? 2 : 1, i % 4 === 3 ? 2 : 1); }
  },
});
