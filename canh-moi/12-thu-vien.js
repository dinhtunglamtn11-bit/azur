// Thư viện cổ: mỗi chủ đề là một ngăn sách, xếp đầy dần theo tiến độ.
import { dung, hash, dither, R, S, doan, pick, vat, oval, cau, line, tru, LOC_NHA, cuaSo, sanGo, block, quang, nguoi, bong, poly, GO } from './bo-ve.js';

const SACH = [['#7c2430', '#b03c44', '#e07068'], ['#1f4468', '#34709c', '#6ca8cc'], ['#2c5c3c', '#48905c', '#84c48c'], ['#8c5a18', '#c88c2c', '#f0c464'], ['#54306c', '#80509c', '#b48cc8'], ['#6c4c38', '#9c7454', '#ccac84'], ['#245c5c', '#3c9088', '#80c8b8'], ['#a04420', '#d86c34', '#f8a870']];

export const scene = dung({
  ten: 'Thư viện cổ', troi: false, loc: LOC_NHA, phao: false, tenBienThe: ['Sáng sớm', 'Chiều tà', 'Đêm khuya'],
  moc: ['Kệ sách còn trống', 'Những cuốn đầu tiên', 'Kệ đầy dần', 'Kho sách phong phú', 'Thư viện tri thức'],
  cho(n) {
    let tot = null;
    for (let h = 1; h <= 6; h++) { const cot = Math.ceil(n / h), w = 296 / cot, cao = 162 / h, d = Math.abs(Math.log(w / cao / 1.15)); if (!tot || d < tot.d) tot = { d, h, cot }; }
    const ra = []; let con = n;
    for (let j = 0; j < tot.h; j++) { const m = Math.ceil(con / (tot.h - j)); con -= m; for (let i = 0; i < m; i++) ra.push({ x0: R(12 + (296 / m) * i), x1: R(12 + (296 / m) * (i + 1)), y0: R(252 - (162 / tot.h) * (j + 1)), y1: R(252 - (162 / tot.h) * j), x: 12 + (296 / m) * (i + 0.5), y: 252 - (162 / tot.h) * (j + 0.5), j }); }
    return ra;
  },
  nen(s, c) {
    for (let y = 0; y < 264; y++) for (let x = 0; x < S; x++) s.set(x, y, pick(['#4c3040', '#64404c', '#7c5458', '#94685e'], 1 + Math.min(y, 90) / 60 + ((x % 24 === 0 || (x + 12) % 24 === 0 && y % 8 < 4) ? -0.8 : 0) + dither(x, y) * 0.7));
    s.rect(0, 0, S, 5, '#3a2030'); s.rect(0, 5, S, 2, '#c49a5c'); s.rect(0, 78, S, 3, '#c49a5c'); s.rect(0, 81, S, 9, '#4a2a24');
    for (const x of [34, 136, 238]) cuaSo(s, x, 14, 48, 62, c.v, { vom: true, khung: '#c49a5c', bong: '#7a5434', o: [3, 4] });
    for (const x of [28, 82, 130, 184, 232, 286]) { for (let y = 10; y < 78; y++) { const w = 6 + Math.sin(y / 9) + (y > 48 ? -2 : 0); for (let i = 0; i < w; i++) s.set(x + i - 1, y, pick(['#6c1c2c', '#a03040', '#d05c60'], 1 + Math.sin(i * 1.4) * 0.9)); } s.rect(x - 2, 48, 9, 2, '#ffd766'); }
    sanGo(s, 262, ['#4a2a1c', '#6a4028', '#8a5838', '#a8744c']);
    // thảm
    for (let y = 280; y < 316; y++) for (let x = 58; x < 262; x++) { const l = (y - 280) * 0.5, a = x - 58 + l, b = 262 + l - x; if (a < 18 || b < 18) continue; const e = Math.min(a - 18, b - 18, (y - 280) * 1.2, (315 - y) * 1.2); s.set(x, y, e < 2 ? '#e8c070' : e < 5 ? '#6c1c2c' : e < 7 ? '#e8c070' : (Math.abs(((x + 400) % 26) - 13) + Math.abs(((y - 280) % 18) - 9) * 1.4 < 6 ? '#e8c070' : pick(['#8c2838', '#a83c48'], dither(x, y) + 0.5))); }
  },
  ve(s, c) {
    s.rect(4, 84, 312, 180, '#2c1812'); s.rect(5, 85, 310, 178, '#7a4a2a'); s.rect(2, 80, 316, 6, '#a8703c'); s.rect(2, 80, 316, 1, '#e0a868'); s.rect(2, 86, 316, 1, '#3f2415'); s.rect(2, 256, 316, 9, '#6a3e22'); s.rect(2, 256, 316, 1, '#c48a50');
    c.cho.forEach((o, i) => {
      const q = c.topics[i], qua = c.passed[i], w = o.x1 - o.x0, h = o.y1 - o.y0;
      for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const m = Math.min(x, w - 1 - x, y, h - 1 - y); s.set(o.x0 + x, o.y0 + y, m === 0 ? '#2c1812' : m === 1 ? (qua ? '#ffd766' : x === 1 || y === 1 ? '#cf9a5e' : '#8a5630') : m === 2 ? (qua ? '#c4862c' : '#a8703c') : m === 3 ? '#4a2a1a' : pick(['#24120e', '#341c14', '#442818'], 0.5 + (y / h) + dither(x, y) * 0.8)); }
      const tang = Math.max(1, R((h - 8) / 25)), th = (h - 8) / tang;
      for (let k = 0; k < tang; k++) {
        const day = R(o.y0 + 4 + th * (k + 1)), x0 = o.x0 + 4, x1 = o.x1 - 4, cq = Math.max(0, Math.min(1, q * tang - (tang - 1 - k))), cuoi = x0 + (x1 - x0) * cq;
        s.rect(x0, day - 2, x1 - x0, 2, '#b07a44'); s.rect(x0, day - 2, x1 - x0, 1, '#dca468'); if (k < tang - 1) s.rect(x0, day, x1 - x0, 2, '#1c0e0a');
        let x = x0 + 1, j = 0;
        while (x < cuoi - 2) {
          const bw = 3 + R(hash(i * 31 + k, j) * 3), bh = R((th - 6) * (0.66 + hash(i * 17 + k, j, 2) * 0.34)), m = SACH[Math.floor(hash(i * 7 + k, j, 3) * 8)];
          if (hash(i + k, j, 5) > 0.93 && x + 9 < cuoi) { for (let e = 0; e < 3; e++) { const mm = SACH[(j + e) % 8]; s.rect(x, day - 5 - e * 3, 9, 3, mm[1]); s.rect(x, day - 5 - e * 3, 9, 1, mm[2]); s.rect(x + 8, day - 5 - e * 3, 1, 3, '#f8ecd0'); } x += 10; j++; continue; } // chồng sách nằm
          if (x + bw > x1) break;
          s.rect(x, day - 2 - bh, bw, bh, m[1]); s.rect(x, day - 2 - bh, 1, bh, m[2]); s.rect(x + bw - 1, day - 2 - bh, 1, bh, m[0]);
          if (bh > 8) { s.rect(x, day - bh, bw, 1, '#ffd98c'); if (hash(i, j, 6) > 0.4) s.rect(x, day - 6, bw, 1, '#ffd98c'); }
          x += bw + (hash(i, j, 7) > 0.9 ? 1 : 0); j++;
        }
        if (q <= 0.01 && k === tang - 1 && hash(i, 8) > 0.4) { s.rect(x0 + 3, day - 5, 8, 3, '#8a6a54'); s.rect(x0 + 3, day - 5, 8, 1, '#c0a084'); }
      }
      if (qua) { const x = R(o.x), y = o.y0 + 1; oval(s, x, y + 2, 5, 4, '#c4862c'); oval(s, x, y + 1, 4, 3, '#ffd766'); s.rect(x - 1, y - 1, 2, 4, '#fff3b8'); c.den(o.x, o.y, Math.min(w, h) * 0.62, '#ffb648'); }
      c.o(i, o.x, o.y, w, h);
    });
    // thang gỗ dựa kệ
    line(s, 250, 270, 272, 96, '#3f2415', 4); line(s, 251, 270, 273, 96, '#c48a50', 2); line(s, 264, 272, 286, 98, '#3f2415', 4); line(s, 265, 272, 287, 98, '#c48a50', 2);
    for (let i = 0; i < 12; i++) { const y = 262 - i * 14, x = 252 + i * 1.77; s.rect(R(x), y, 15, 3, '#3f2415'); s.rect(R(x), y, 15, 2, '#dca468'); }
    // bàn đọc, đèn xanh, quả địa cầu, ghế bành
    vat(s, 134, 308, 96, 44, (t, cx, b) => { t.rect(cx - 44, b - 22, 88, 4, '#a8703c'); t.rect(cx - 44, b - 22, 88, 1, '#e8b478'); for (const x of [-40, 35]) t.rect(cx + x, b - 18, 5, 19, '#7a4a2a'); t.rect(cx - 35, b - 18, 70, 6, '#8a5630'); t.rect(cx - 4, b - 16, 8, 2, '#ffd98c');
      t.rect(cx - 28, b - 24, 10, 2, '#c4862c'); t.rect(cx - 24, b - 34, 2, 10, '#c4862c'); for (let y = 0; y < 6; y++) t.rect(cx - 29 - (y >> 1) + 2, b - 40 + y, 10 + (y >> 1) * 2 - 2, 1, y < 2 ? '#7cd4a0' : '#2f8a5c'); t.rect(cx - 29, b - 34, 12, 1, '#fff3b8');
      for (let y = 0; y < 5; y++) t.rect(cx - 8, b - 23 - y, 20, 1, y % 2 ? '#fff8e8' : '#d8c8a8'); t.rect(cx + 2, b - 27, 1, 5, '#a89878'); for (let i = 0; i < 1 + R(c.p * 5); i++) { t.rect(cx + 20 + (i % 2), b - 25 - i * 3, 15, 3, SACH[i][1]); t.rect(cx + 20 + (i % 2), b - 25 - i * 3, 15, 1, SACH[i][2]); } });
    c.den(110, 278, 26, '#ffd766');
    vat(s, 34, 306, 40, 46, (t, cx, b) => { for (let y = -11; y <= 11; y++) for (let x = -11; x <= 11; x++) if (x * x + y * y < 126) t.set(cx + x, b - 27 + y, Math.sin(x * 0.5 + 1) + Math.sin(y * 0.6 + x * 0.3) > 0.5 ? pick(['#4c8a44', '#84c06c'], 0.6 - x / 14) : pick(['#245c94', '#3c88c4', '#80c0ec'], 1.2 - (x + y) / 13)); line(t, cx - 11, b - 38, cx + 13, b - 18, '#c4862c', 1); t.rect(cx - 1, b - 15, 3, 10, '#a8703c'); t.rect(cx - 9, b - 5, 19, 3, '#a8703c'); for (const x of [-9, 7]) t.rect(cx + x, b - 3, 3, 4, '#7a4a2a'); });
    vat(s, 224, 312, 44, 46, (t, cx, b) => { cau(t, cx, b - 28, 16, 17, ['#6c1c2c', '#983444', '#c45460', '#e88880']); t.rect(cx - 16, b - 28, 32, 16, '#a83c4c'); cau(t, cx, b - 14, 13, 6, ['#983444', '#d06470', '#f09890']); for (const x of [-19, 12]) { cau(t, cx + x + 3, b - 18, 5, 5, ['#983444', '#c45460', '#e88880']); t.rect(cx + x, b - 16, 7, 13, '#983444'); } for (const x of [-15, 12]) t.rect(cx + x, b - 3, 4, 4, '#4a2a1c'); for (const [x, y] of [[-6, -36], [0, -33], [6, -36], [-3, -28], [3, -28]]) t.set(cx + x, b + y, '#6c1c2c'); });
    if (c.p > 0.25) nguoi(s, 170, 311, '#3f7fc4'); if (c.p > 0.6) nguoi(s, 262, 206, '#3f9e6a', { quan: '#5c4a40' });
  },
  tren(g, t, c) {
    if (c.v < 2) { g.fillStyle = c.v ? 'rgba(255,180,100,.07)' : 'rgba(255,248,210,.09)'; for (const x of [34, 136, 238]) for (let j = 0; j < 210; j += 3) g.fillRect(R(x - j * 0.3), 76 + j, 48, 3); }
    g.fillStyle = 'rgba(255,240,190,.75)'; for (let i = 0; i < 18; i++) { const x = hash(i, 1, 3) * S + Math.sin(t * 0.3 + i) * 12, y = ((hash(i, 2, 3) * 250 - t * 3) % 250 + 250) % 250 + 20; if (Math.sin(t + i * 2) > 0) g.fillRect(R(x), R(y), 1, 1); }
    // đèn chùm
    g.fillStyle = c.m('#c4862c'); g.fillRect(109, 0, 1, 26); g.fillRect(210, 0, 1, 26);
    for (const x of [109, 210]) { g.fillStyle = c.m('#c4862c'); g.fillRect(x - 13, 34, 27, 2); g.fillRect(x - 1, 24, 3, 12); for (const d of [-13, -5, 4, 12]) { g.fillStyle = '#fff3b8'; g.fillRect(x + d, 29, 2, 5); g.fillStyle = '#ffb648'; g.fillRect(x + d, 26 + (Math.sin(t * 7 + d) > 0 ? 0 : 1), 2, 3); } quang(g, x, 30, 24, '#ffb648', 0.8); }
    // mèo ngủ trên thảm
    const th = Math.sin(t * 1.6) > 0 ? 1 : 0; g.fillStyle = c.m('#c87c3c'); g.fillRect(172, 298 - th, 16, 7 + th); g.fillRect(174, 296 - th, 12, 2); g.fillRect(185, 295, 8, 7); g.fillRect(185, 293, 2, 2); g.fillRect(191, 293, 2, 2); g.fillStyle = c.m('#f0b070'); g.fillRect(174, 298 - th, 3, 2); g.fillRect(180, 298 - th, 3, 2); g.fillStyle = c.m('#4a2a1c'); g.fillRect(187, 298, 2, 1); g.fillRect(190, 298, 2, 1); g.fillStyle = c.m('#c87c3c'); g.fillRect(169, 303, 12, 2);
    if (c.het) for (let i = 0; i < 5; i++) { const x = R(60 + i * 50 + Math.sin(t * 0.6 + i) * 12), y = R(130 + Math.sin(t * 0.9 + i * 1.7) * 30), f = Math.sin(t * 6 + i) > 0 ? 1 : 3; g.fillStyle = '#fff8e8'; g.fillRect(x - 7, y - f, 7, 5); g.fillRect(x + 1, y - f, 7, 5); g.fillStyle = SACH[i][1]; g.fillRect(x - 7, y + 5 - f, 15, 1); g.fillRect(x, y - f + 1, 1, 5); }
  },
});
