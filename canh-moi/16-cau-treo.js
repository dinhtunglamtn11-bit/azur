// Cầu treo qua vịnh: mỗi chủ đề là một nhịp cầu, từ trụ dưới nước tới mặt cầu có dây văng.
import { dung, hash, dither, R, S, doan, hills, nuoc, pick, line, oval, thong, da, mirror, glints, chimBay, coDuoi, nguoi, vat, tan } from './bo-ve.js';

const MAT = 192, NUOC = 222, T1 = 84, T2 = 236, DINH = 62;
const SON = [['#7c2018', '#b8382c', '#e05c44', '#ff9478'], ['#174a5c', '#2c7c8c', '#54b0b4', '#a0e0d8'], ['#6c6c8c', '#a4a4c0', '#d8d8e8', '#fbfbff']];
const cap = (x) => { const v = (a, b, day) => { const u = (x - a) / (b - a); return DINH + (day - DINH) * 4 * u * (1 - u); }; return x < T1 ? DINH + 2 + ((T1 - x) / T1) ** 0.86 * (MAT - DINH - 14) : x > T2 ? DINH + 2 + ((x - T2) / (S - T2)) ** 0.86 * (MAT - DINH - 14) : v(T1, T2, MAT - 14); };
const XE = [['#e0503c', '#ffa890'], ['#f0b030', '#ffe8a0'], ['#3c88d0', '#a0d0f8'], ['#f4f4f8', '#ffffff'], ['#3cac78', '#a0e4c0'], ['#8a5ac8', '#d0b0f4']];

export const scene = dung({
  ten: 'Cầu treo qua vịnh', gio: [1, 0, 2], mat: [160, 172, 24], chan: 226, phao: [30, 290, 20, 90],
  moc: ['Vịnh còn cách trở', 'Trụ cầu mọc lên', 'Nhịp cầu nối dài', 'Sắp chạm bờ bên kia', 'Cầu thông xe'],
  cho: (n) => Array.from({ length: n }, (_, i) => ({ x0: (S * i) / n, x1: (S * (i + 1)) / n, x: (S * (i + 0.5)) / n, y: MAT })),
  nen(s, c) {
    hills(s, 196, 26, 46, 3.4, ['#a498c0', '#988cb8', '#8c84b0', '#a090b4'], NUOC);
    for (let i = 0; i < 30; i++) { const x = 96 + i * 4.6 + hash(i, 1) * 3, h = 8 + hash(i, 2) * 30 * Math.sin((i / 30) * 3.1); s.rect(R(x), R(NUOC - 4 - h), 5, R(h) + 4, i % 3 ? '#7c78a4' : '#6c6898'); for (let y = NUOC - 2 - h; y < NUOC - 3; y += 3) if (hash(i, R(y), 4) > 0.45) s.rect(R(x) + 1 + (R(y) % 2) * 2, R(y), 1, 1, '#ffd766'); }
    hills(s, 212, 14, 28, 0.6, ['#74809c', '#646f8e', '#566282', '#606888'], NUOC);
    nuoc(s, NUOC, S, ['#a8a4cc', '#7c94c0', '#5c80b0', '#44699c', '#345888', '#284874']);
    for (let y = NUOC; y < 300; y++) { const w = 7 + (y - NUOC) * 0.32; for (let x = -w; x <= w; x++) if (hash(R(x / 3), y, 3) > 0.44 + Math.abs(x / w) * 0.4) s.set(R(160 + x), y, c.v === 2 ? '#fff3b8' : '#ffd8a0'); }
  },
  ve(s, c) {
    const [d0, d1, d2, d3] = SON[c.bt], cao = doan(c.p, 0, 0.32), tt = R(MAT + 22 - (MAT + 22 - DINH) * (0.32 + 0.68 * cao));
    // cáp chính: đã nối thì đậm, chưa thì dây dẫn mờ
    c.cho.forEach((o, i) => { const q = c.topics[i]; for (let x = Math.floor(o.x0); x < o.x1; x++) { const y = R(cap(x)); if (cao < 1) continue; if (q > 0.45) { s.rect(x, y - 1, 1, 4, d0); s.rect(x, y, 1, 2, d2); s.set(x, y, d3); } else if (x % 3) s.set(x, y, '#6c6484'); } });
    for (const x of [T1, T2]) { // tháp cầu
      s.rect(x - 15, MAT + 24, 31, 12, '#4c465c'); s.rect(x - 14, MAT + 24, 29, 3, '#a49cac'); s.rect(x - 14, MAT + 27, 29, 8, '#7c7488');
      for (const [a, w] of [[-9, 6], [4, 6]]) { s.rect(x + a - 1, tt - 1, w + 2, MAT + 26 - tt, d0); for (let y = tt; y < MAT + 24; y++) for (let i = 0; i < w; i++) s.set(x + a + i, y, pick([d1, d2, d3], 1.8 - i * 0.42 + dither(i, y) * 0.6)); }
      for (let y = MAT + 6; y > tt; y -= 30) { s.rect(x - 4, y - 7, 9, 8, d0); s.rect(x - 4, y - 6, 9, 5, d2); s.rect(x - 4, y - 6, 9, 1, d3); line(s, x - 4, y - 9, x + 4, y - 27, d1); if (y - 27 > tt) line(s, x + 4, y - 9, x - 4, y - 27, d1); }
      if (cao >= 1) { s.rect(x - 11, tt - 4, 23, 5, d0); s.rect(x - 10, tt - 3, 21, 3, d3); s.rect(x - 1, tt - 12, 2, 9, d0); s.rect(x - 1, tt - 14, 2, 2, '#ff6a58'); c.den(x, tt - 13, 11, '#ff6a58'); }
      else { line(s, x - 8, tt - 1, x - 8, tt - 18, '#c48a2c', 2); line(s, x - 22, tt - 17, x + 18, tt - 17, '#f0b030', 2); line(s, x + 14, tt - 16, x + 14, tt - 7, '#3a3448'); s.rect(x + 12, tt - 7, 5, 4, d2); }
    }
    c.cho.forEach((o, i) => {
      const q = c.topics[i], x0 = R(o.x0), w = R(o.x1) - x0, cx = R(o.x), qua = c.passed[i];
      if (q <= 0.01) { const y = NUOC + 7 + (i % 3) * 5; s.rect(cx - 3, y, 7, 4, '#4c465c'); s.rect(cx - 2, y, 5, 2, '#a49cac'); s.rect(cx, y - 7, 1, 7, '#e05c44'); s.rect(cx - 1, y - 9, 3, 2, '#ffd766'); }
      else {
        const y = R(MAT + (1 - doan(q, 0, 0.45)) * 30);
        s.rect(x0, y - 1, w, 10, d0); s.rect(x0, y, w, 2, '#d8d0d8'); s.rect(x0, y + 2, w, 1, '#8c8494'); s.rect(x0, y + 3, w, 1, d3); s.rect(x0, y + 7, w, 1, d2); for (let x = 0; x < w; x++) { const k = (x0 + x) % 8; s.set(x0 + x, y + 3 + (k < 4 ? k : 8 - k), d2); }
        if (q < 0.45) { s.rect(cx - Math.min(12, w), NUOC + 14, Math.min(24, w * 2), 5, '#5c4438'); s.rect(cx - Math.min(12, w), NUOC + 14, Math.min(24, w * 2), 1, '#a8805c'); line(s, cx, y + 9, cx, NUOC + 14, '#6c6484'); }
        if (q > 0.45 && cao >= 1) { const b = Math.max(1, R(w / 8)), h = doan(q, 0.45, 0.95); for (let j = 0; j < b; j++) { const x = R(x0 + ((j + 0.5) / b) * w), yt = cap(x); for (let yy = y - 1; yy > y - (y - yt) * h; yy--) s.set(x, yy, d2); } }
        if (q > 0.9) for (let x = 0; x < w; x++) { if ((x0 + x) % 4 === 0) s.rect(x0 + x, y - 5, 1, 4, d1); s.set(x0 + x, y - 5, d2); }
      }
      if (qua) { const y = R(cap(cx)); s.rect(cx - 1, y - 4, 3, 3, '#ffe27a'); c.den(cx, y - 3, 9, '#ffd766'); s.rect(cx, MAT - 14, 1, 13, '#3a3448'); s.rect(cx - 1, MAT - 16, 3, 3, '#fff3b8'); c.den(cx, MAT - 14, 10, '#ffb648'); if (w > 20) coDuoi(s, x0 + 5, MAT - 1, 16, '#ff5a48'); }
      c.o(i, o.x, MAT - 14, Math.max(9, w), 70);
    });
    // mỏm đá gần, chỗ ngắm cảnh
    for (const [x, y, rx, ry, k] of [[4, 318, 62, 40, 1], [58, 326, 34, 24, 2], [326, 320, 48, 34, 3]]) da(s, x, y, rx, ry, ['#2c2840', '#443c56', '#60566e', '#80748a', '#a898a4'], k);
    for (let x = 0; x < 74; x++) { const y = R(286 + (x / 74) ** 2 * 26 + Math.sin(x / 5)); for (let j = 0; j < 5; j++) if (j < 3 || hash(x, j) > 0.5) s.set(x, y + j, pick(['#2c5c44', '#4c8450', '#80ac5c'], 2 - j * 0.5 + dither(x, y + j))); }
    thong(s, 10, 292, 46, ['#142c34', '#1c4040', '#28584c', '#40745a']); thong(s, 28, 292, 32, ['#142c34', '#1c4040', '#28584c', '#40745a']); thong(s, 312, 298, 40, ['#142c34', '#1c4040', '#28584c', '#40745a']);
    for (let i = 0; i < 1 + R(c.p * 2); i++) nguoi(s, 44 + i * 9, 298 + i * 2, ['#e0503c', '#f0b030', '#5c94d8'][i], { quan: '#5c6c98' });
  },
  duoi(g, t, c) { mirror(g, c.layer, NUOC + 16, t, 0.3, 74); },
  tren(g, t, c) {
    glints(g, t, NUOC, '#fff0d8', 34);
    let dau = 0; while (dau < c.n && c.topics[dau] >= 1) dau++; // xe chỉ chạy trên đoạn đã thông
    const L = (S * dau) / c.n;
    if (L > 24) for (let i = 0; i < Math.min(9, R(L / 34)); i++) { const di = i % 2, v = 13 + (i % 3) * 4, u = (t * v + i * 47) % (L + 20), x = R(di ? L - u : u - 10), [m, k] = XE[i % 6], bus = i % 4 === 3 ? 6 : 0; if (x < -14 || x > L - 10 - bus) continue; g.fillStyle = c.m('#2a2438'); g.fillRect(x, MAT - 2, 2, 2); g.fillRect(x + 6 + bus, MAT - 2, 2, 2); g.fillStyle = c.m(m); g.fillRect(x - 1, MAT - 5, 10 + bus, 3); g.fillRect(x + 1, MAT - 7 - (bus ? 1 : 0), 6 + bus, 3); g.fillStyle = c.m(k); g.fillRect(x + 2, MAT - 7, 4 + bus, 1); g.fillStyle = di ? '#ff6a58' : '#fff3b8'; g.fillRect(x + 8 + bus, MAT - 4, 1, 1); g.fillStyle = di ? '#fff3b8' : '#ff6a58'; g.fillRect(x - 1, MAT - 4, 1, 1); }
    c.nho.b1 ||= c.hinh(48, 26, (s) => { for (let y = 0; y < 7; y++) s.rect(3 + y, 17 + y, 41 - y * 1.7, 1, y < 2 ? '#fbfbff' : y < 4 ? '#e05c44' : '#4c465c'); s.rect(10, 11, 26, 6, '#fbfbff'); s.rect(14, 6, 18, 5, '#e8e8f4'); for (let x = 12; x < 34; x += 4) s.rect(x, 13, 2, 2, '#ffe27a'); for (let x = 16; x < 30; x += 4) s.rect(x, 8, 2, 2, '#ffe27a'); s.rect(26, 1, 4, 5, '#e05c44'); }, '#241c38');
    c.nho.b2 ||= c.hinh(22, 28, (s) => { for (let y = 0; y < 17; y++) { s.rect(11, 3 + y, R(y * 0.5) + 1, 1, '#fbfbff'); s.rect(R(9 - y * 0.34), 5 + y * 0.9, R(y * 0.34), 1, '#ffd0a0'); } s.rect(10, 2, 1, 20, '#5c4438'); for (let y = 0; y < 4; y++) s.rect(3 + y, 22 + y, 16 - y * 2, 1, '#a8584c'); }, '#241c38');
    const b = Math.sin(t * 1.4); g.drawImage(c.nho.b2, R(((t * 5 + 220) % 380) - 40), R(238 + b)); if (c.p > 0.3) g.drawImage(c.nho.b1, R(340 - ((t * 7 + 100) % 420)), R(262 - b)); if (c.p > 0.6) g.drawImage(c.nho.b2, R(((t * 4 + 90) % 380) - 40), R(280 + b));
    chimBay(g, t, 2 + R(c.p * 3), 88);
    for (let i = 0; i < 4; i++) { const x = ((t * (3 + i) + i * 110) % 460) - 120; g.fillStyle = 'rgba(255,244,240,.16)'; g.fillRect(R(x), 206 + i * 5, 110, 6); g.fillRect(R(x + 18), 203 + i * 5, 64, 12); }
  },
});
