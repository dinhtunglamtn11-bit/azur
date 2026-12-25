// Tổ ong: mỗi chủ đề là một ô lục giác, mật dâng đầy dần rồi vít nắp vàng.
import { dung, hash, dither, R, S, pick, oval, cau, line, tan, ong, hills, dongCo, vat, clamp, avg } from './bo-ve.js';

const SAP = ['#8a5414', '#b87820', '#e0a034', '#f8c85c', '#ffe89c'], MAT = ['#a8500c', '#d8780c', '#f8a01c', '#ffc93b', '#fff2b7'];
const trongO = (x, y, r) => { x = Math.abs(x); y = Math.abs(y); return y <= r * 0.866 && x <= r && x * 0.866 + y * 0.5 <= r * 0.866; }; // lục giác nằm
const NHI = ['#ff9ad0', '#ffffff', '#c89aff', '#ff8a6a', '#8fd8ff'];

export const scene = dung({
  ten: 'Tổ ong', mat: [270, 50, 18], chan: 250, phao: false,
  bang: { 0: { troi: ['#6cc0e8', '#8cd0ec', '#acdff0', '#ccebe8', '#e8f4d0', '#fcf8c4'] } },
  moc: ['Tổ vừa đắp sáp', 'Giọt mật đầu tiên', 'Mật dâng nửa tổ', 'Ong về rộn ràng', 'Tổ đầy mật ngọt'],
  cho(n) {
    const o = []; for (let q = -6; q <= 6; q++) for (let r = -6; r <= 6; r++) { const x = q * 1.5, y = (r + q / 2) * 1.732; o.push({ x, y, d: Math.hypot(x * 0.98, y * 1.1) + (x + y * 0.3) * 0.0001 }); }
    o.sort((a, b) => a.d - b.d); const l = o.slice(0, n), X = Math.max(...l.map((a) => Math.abs(a.x))) + 1.5, Y0 = Math.min(...l.map((a) => a.y)) - 1.2, Y1 = Math.max(...l.map((a) => a.y)) + 1.2, r = Math.min(38, 134 / X, 210 / (Y1 - Y0)), my = 162 - ((Y0 + Y1) / 2) * r;
    return l.map((a) => ({ x: R(160 + a.x * r), y: R(my + a.y * r), r })).sort((a, b) => b.y - a.y || a.x - b.x);
  },
  nen(s, c) {
    hills(s, 226, 18, 44, 2, ['#b8d8b0', '#a4cc9c', '#90bc88', '#98c48c'], S); hills(s, 250, 10, 30, 5, ['#98cc7c', '#84bc68', '#70a858', '#7cb060'], S); dongCo(s, 274, S, ['#4c8c3c', '#64a444', '#84c050', '#a8dc60', '#d0f080']);
    for (let i = 0; i < 70; i++) { const x = R(hash(i, 1) * S), y = R(278 + hash(i, 2) * 40), no = c.p * 1.1 + 0.25 > hash(i, 5), h = 5 + R(hash(i, 3) * 6); s.rect(x, y - h, 1, h, '#4c8c3c'); if (no) { const m = NHI[i % 5]; s.rect(x - 2, y - h - 1, 5, 3, m); s.rect(x - 1, y - h - 2, 3, 5, m); s.rect(x, y - h, 1, 1, '#f0a020'); } }
    for (const [x, y, r] of [[-6, 90, 40], [326, 150, 40], [-4, 178, 28], [322, 232, 26]]) tan(s, x, y, r, r * 0.9, ['#5c9c5c', '#78b46c', '#98cc80', '#bce498'], x + 9);
  },
  ve(s, c) {
    // cành cây đỡ tổ
    const B = ['#4a2c1a', '#6c4426', '#946238', '#bc8850']; ong(s, -6, 46, 96, 28, 9, 7, B); ong(s, 96, 28, 230, 24, 7, 5, B); ong(s, 230, 24, 330, 6, 5, 3, B); ong(s, 214, 24, 262, 48, 3, 1.4, B); ong(s, 60, 34, 88, 8, 3.4, 1.6, B);
    const L = ['#2c6c34', '#48903c', '#70b448', '#a0d85c', '#d0f088']; for (const [x, y, r] of [[18, 22, 26], [92, 4, 20], [270, 48, 15], [306, 10, 24], [206, 6, 15], [52, 54, 12]]) tan(s, x, y, r, r * 0.76, L, x);
    const r = c.cho[0].r, giot = []; const trong = (x, y, e) => c.cho.some((o) => trongO(x - o.x, y - o.y, r + e));
    for (let y = 20; y < 292; y++) for (let x = 6; x < 314; x++) { // lớp sáp bao ngoài
      const e = 5 + r * 0.12 + Math.sin(x / 9 + y / 13) * 1.8; if (!trong(x, y, e)) continue; const mep = !trong(x - 1, y, e) || !trong(x + 1, y, e) || !trong(x, y - 1, e) || !trong(x, y + 1, e);
      s.set(x, y, mep ? '#5c3410' : pick(SAP, 2.4 - (x - 160) / 170 - (y - 160) / 190 + Math.sin(y / 4 + Math.sin(x / 17) * 2) * 0.4 + dither(x, y) * 0.8));
    }
    const tr = Math.min(...c.cho.map((o) => o.y)) - r * 0.9; for (let y = 26; y < tr; y++) { const w = 15 + ((y - 26) / Math.max(1, tr - 26)) ** 2 * r * 0.8; for (let x = -w; x <= w; x++) s.set(R(160 + x), y, Math.abs(x) > w - 1.2 ? '#5c3410' : pick(SAP, 2.5 - x / w + dither(R(x), y) * 0.8)); }
    c.cho.forEach((o, i) => {
      const q = c.topics[i], qua = c.passed[i], h = r * 0.866 - 2, muc = o.y + h - q * h * 2;
      for (let y = -r; y <= r; y++) for (let x = -r; x <= r; x++) {
        if (!trongO(x, y, r - 0.6)) continue; const px = R(o.x + x), py = R(o.y + y);
        if (!trongO(x, y, r - 2.6)) { s.set(px, py, qua ? '#ffe27a' : y + x * 0.5 < 0 ? SAP[4] : SAP[1]); continue; }
        if (!trongO(x, y, r - 3.8)) { s.set(px, py, y < 0 ? '#5c3410' : '#8a5414'); continue; }
        const song = Math.sin(px / 3.4 + i) * 1, trongMat = q > 0.01 && py > muc + song;
        if (qua) { const d = Math.hypot(x, y) / r; s.set(px, py, pick(MAT, 3.2 - d * 1.3 - (x + y) / r * 0.7 + dither(px, py) * 0.7)); }
        else if (trongMat) s.set(px, py, py - muc - song < 1.4 ? '#fff2b7' : pick(MAT, 2.6 - ((py - muc) / (h * 2)) * 1.6 - (x / r) * 0.7 + dither(px, py) * 0.7 + (hash(px >> 1, py >> 1, i) > 0.97 ? 1.5 : 0)));
        else s.set(px, py, pick(['#4c2808', '#683a10', '#8a5414'], 0.5 + (y + r) / r * 0.8 + dither(px, py) * 0.8));
      }
      if (q > 0.3 || qua) line(s, o.x - r * 0.56, o.y - r * 0.12 + (qua ? -r * 0.2 : r * 0.3), o.x - r * 0.4, o.y + (qua ? -r * 0.46 : r * 0.02), '#ffffff', r > 20 ? 2 : 1);
      if (q <= 0.01) oval(s, o.x, o.y + r * 0.42, r * 0.17, r * 0.1, '#f4e4c0');
      if (qua) { const z = r * 0.36, m = NHI[i % 5]; for (let j = 0; j < 6; j++) oval(s, o.x + Math.cos(j * 1.047) * z * 0.72, o.y + Math.sin(j * 1.047) * z * 0.72, z * 0.5, z * 0.5, '#5c3410'); for (let j = 0; j < 6; j++) oval(s, o.x + Math.cos(j * 1.047) * z * 0.72, o.y + Math.sin(j * 1.047) * z * 0.72, z * 0.4, z * 0.4, m); oval(s, o.x, o.y, z * 0.36, z * 0.36, '#ffb648'); c.den(o.x, o.y, r * 0.95, '#ffd766'); }
      c.o(i, o.x, o.y, r * 1.6, r * 1.6);
    });
    const day = [...c.cho].sort((a, b) => b.y - a.y).slice(0, 4); c.giot = day.map((o) => [o.x, R(o.y + r * 0.866 + 8)]);
    c.giot.forEach(([x, y], j) => { const L = R(c.p * (12 + j * 5)); if (L > 2) { for (let k = 0; k < L; k++) s.rect(x - 1, y + k - 3, 3, 1, k < 2 ? '#d8780c' : '#f8a01c'); oval(s, x, y + L - 3, 2.6, 3, '#f8a01c'); s.rect(x - 1, y + L - 5, 1, 2, '#fff3b8'); } });
    if (c.p > 0.15) vat(s, 44, 314, 44, 46, (t, cx, b) => { const h = 27; for (let y = 0; y < h; y++) { const w = 15 - (y < 3 ? 2 - y * 0.6 : 0) - (y > h - 5 ? (y - h + 5) * 1 : 0), co = y < h * c.p * 0.95; for (let x = -w; x <= w; x++) t.set(R(cx + x), b - y, Math.abs(x) > w - 1.4 ? '#d8f0f4' : co ? pick(MAT, 2.6 - x / 12 + dither(R(cx + x), y) * 0.6) : pick(['#b4d8dc', '#d4ecec'], 0.6 - x / 20)); } t.rect(cx - 12, b - h - 5, 25, 6, '#c8503c'); t.rect(cx - 12, b - h - 5, 25, 1, '#f08c70'); t.rect(cx - 9, b - 18, 19, 9, '#fff8e4'); oval(t, cx, b - 14, 4, 3, '#f8a01c'); t.rect(cx - 1, b - 17, 1, 6, '#3c2010'); t.rect(cx + 2, b - 17, 1, 6, '#3c2010'); });
  },
  tren(g, t, c) {
    for (const [j, [x, y]] of c.giot.entries()) if (c.p > 0.25) { const u = (t * 0.28 + j * 0.27) % 1, L = c.p * (12 + j * 5); if (u > 0.4) { const v = (u - 0.4) / 0.6; g.fillStyle = '#ffb648'; g.fillRect(x - 1, R(y + L + v * v * 60), 3, 4); } }
    const so = 2 + R(c.p * 13);
    for (let i = 0; i < so; i++) {
      const o = c.cho[(i * 5) % c.n], a = t * (0.5 + (i % 4) * 0.13) + i * 1.9, x = o.x + Math.cos(a) * (34 + (i % 5) * 22) , y = o.y + Math.sin(a * 1.4) * (24 + (i % 3) * 20), d = -Math.sin(a) > 0 ? 1 : -1, X = R(x), Yy = R(y), v = Math.floor(t * 16 + i) % 2;
      g.fillStyle = 'rgba(232,248,255,.88)'; g.fillRect(X - 1, Yy - 7 + v, 4, 4); g.fillRect(X + 3, Yy - 6 + v, 3, 3); g.fillStyle = '#3c2010'; g.fillRect(X - 5, Yy - 3, 11, 7); g.fillStyle = '#ffc83a'; g.fillRect(X - 4, Yy - 2, 9, 5); g.fillStyle = '#3c2010'; g.fillRect(X - 2, Yy - 2, 2, 5); g.fillRect(X + 1, Yy - 2, 2, 5); g.fillRect(d > 0 ? X + 5 : X - 7, Yy - 2, 3, 5); g.fillStyle = '#ffffff'; g.fillRect(d > 0 ? X + 6 : X - 6, Yy - 1, 1, 1); g.fillStyle = '#3c2010'; g.fillRect(d > 0 ? X - 6 : X + 6, Yy, 1, 1);
    }
  },
  cham: (x, y, fx, c) => { fx.emit(8, (i) => ({ x, y, vx: Math.cos(i * 0.8) * 30, vy: Math.sin(i * 0.8) * 30, wave: 12, life: 1.4, color: i % 2 ? '#ffc83a' : '#3c2010', w: 3, h: 2 })); return `Vo ve vo ve~ · ${R(c.p * 100)}%`; },
});
