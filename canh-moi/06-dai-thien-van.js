// Đài thiên văn: mỗi chủ đề là một ngôi sao, các sao sáng đủ thì nối thành chòm.
import { dung, hash, dither, R, S, hills, pick, rai, vat, thong, cau, line, nguoi, quang, block, tru, oval, poly, dongCo, bong, da } from './bo-ve.js';

const B = [
  ['#060820', '#0c1034', '#151a4c', '#232864', '#3a3c80', '#5c5498'], ['#0a0620', '#180c38', '#2c1450', '#4a2068', '#74347c', '#a8548c'], ['#041018', '#08202c', '#0c3440', '#144c54', '#246a68', '#48907c'],
].map((troi) => ({ troi }));
const SAO = ['#8fd8ff', '#fff3b8', '#ff9ad0', '#8ff0d0', '#ffb648'];

export const scene = dung({
  ten: 'Đài thiên văn', gio: [2, 2, 2], tenBienThe: ['Đêm xanh', 'Đêm tím', 'Đêm cực quang'], mat: null, may: false, phao: [40, 280, 30, 160],
  moc: ['Bầu trời lác đác sao', 'Những ngôi sao đầu tiên', 'Nối thành chòm sao', 'Dải trời rực sáng', 'Bản đồ sao hoàn chỉnh'],
  cho: (n) => rai(n, 14, 306, 14, 196, { lech: 0.5, seed: 9 }),
  nen(s, c) {
    const b = B[c.bt].troi; // tự vẽ trời để có dải Ngân Hà
    for (let y = 0; y < 262; y++) for (let x = 0; x < S; x++) {
      const nga = 1 - Math.abs(y - (222 - x * 0.62) - Math.sin(x / 23) * 9) / (34 + Math.sin(x / 31) * 9), nh = hash(x >> 1, y >> 1, 5);
      let t = (y / 250) * 5 + dither(x, y) + (nga > 0 ? nga * (1.5 + (hash(x >> 3, y >> 2, 6) - 0.5) * 1.5) * (0.45 + c.p * 0.55) : 0);
      if (c.bt === 2) t += Math.max(0, Math.sin(x / 26 + Math.sin(y / 40) * 1.5)) * Math.max(0, 1 - Math.abs(y - 110) / 80) * 1.3;
      s.set(x, y, nh > 0.996 || (nga > 0.1 && nh > 0.975) ? (nh > 0.998 ? '#ffffff' : '#b8c0f0') : pick(b, t));
    }
    hills(s, 226, 20, 38, 2.4, ['#3a4478', '#2c3568', '#242c5a', '#1c234c'], S);
    hills(s, 246, 14, 27, 5, ['#28345c', '#1e2a50', '#182244', '#121a38'], S);
  },
  loc: [null, null, null],
  ve(s, c) {
    // vạch nối chòm sao
    const cot = c.cho.filter((o) => o.d === 0).length;
    c.cho.forEach((o, i) => { for (const j of [i + 1, i + cot]) { const k = c.cho[j]; if (!k || (j === i + 1 && (k.d !== o.d || hash(i, 3, 2) > 0.86)) || (j === i + cot && hash(i, 4, 2) > 0.36)) continue;
      const q = Math.min(c.topics[i], c.topics[j]); if (q <= 0.05) continue;
      const L = Math.hypot(k.x - o.x, k.y - o.y), vang = c.passed[i] && c.passed[j];
      for (let a = 7; a < L - 7; a++) if (a / L < q + 0.05 && (q >= 1 || a % 4 < 2)) s.set(o.x + ((k.x - o.x) * a) / L, o.y + ((k.y - o.y) * a) / L, vang ? '#ffd766' : q >= 1 ? '#a8b8f4' : '#6a78bc'); } });
    c.cho.forEach((o, i) => {
      const q = c.topics[i], m = SAO[i % 5], r = q <= 0.01 ? 0 : 1 + R(q * (c.n > 20 ? 3 : 5));
      if (!r) { for (const [dx, dy] of [[-3, 0], [3, 0], [0, -3], [0, 3], [-2, -2], [2, -2], [-2, 2], [2, 2]]) s.set(o.x + dx, o.y + dy, '#6470a8'); s.set(o.x, o.y, '#a0acdc'); }
      else {
        const v = c.passed[i] ? '#ffc83a' : m, R1 = r + (c.passed[i] ? 2 : 0);
        for (let y = -R1 - 3; y <= R1 + 3; y++) for (let x = -R1 - 3; x <= R1 + 3; x++) { const d = Math.sqrt(Math.abs(x)) + Math.sqrt(Math.abs(y)); if (d * d <= R1 + 2.6) s.set(o.x + x, o.y + y, d * d < R1 * 0.5 + 0.6 ? '#ffffff' : v); }
        if (c.passed[i]) { for (const g of [0.785, 2.356, 3.927, 5.498]) s.rect(R(o.x + Math.cos(g) * (R1 + 1)), R(o.y + Math.sin(g) * (R1 + 1)), 1, 1, '#fff3b8'); }
        if (q > 0.35) c.den(o.x, o.y, R1 * 2 + 5, v);
      }
      c.o(i, o.x, o.y, Math.max(18, r * 4), Math.max(18, r * 4));
    });
    // đồi và đài quan sát
    for (let x = 0; x < S; x++) { const top = R(286 - 34 * Math.exp(-(((x - 214) / 74) ** 2)) + 3 * Math.sin(x / 17)); for (let y = top; y < S; y++) s.set(x, y, y === top ? '#5a9c6c' : pick(['#142c34', '#1c3c3c', '#285044', '#34684e'], 2.6 - (y - top) / 14 + dither(x, y) + (hash(x, y) > 0.94 ? 1 : 0))); }
    for (let y = 262; y < S; y++) { const x = 196 - (y - 262) * 0.9 + Math.sin(y / 7) * 7; s.rect(R(x), y, 6 + (y - 262) * 0.14, 1, y % 5 ? '#8c86a4' : '#6a6488'); }
    vat(s, 222, 258, 84, 92, (t, cx, b) => {
      const da1 = ['#6a6890', '#8c8aac', '#b0aec8', '#d8d6e4'];
      tru(t, cx - 26, b - 34, 52, 34, da1); for (let y = 0; y < 34; y += 6) t.rect(cx - 26, b - y, 52, 1, '#7c7a9e');
      t.rect(cx - 29, b - 37, 58, 4, '#e8e6f0'); t.rect(cx - 29, b - 34, 58, 1, '#6a6890');
      for (let y = 0; y < 30; y++) { const w = Math.sqrt(1 - (y / 30) ** 2) * 27; for (let x = -w; x <= w; x++) { const px = R(cx + x), py = b - 38 - y; const khe = x > 1 + y * 0.12 && x < 9 + y * 0.02; t.set(px, py, khe ? '#141432' : pick(['#3a5a8c', '#5480b0', '#7cacd0', '#b4dcec'], 2.3 - (x / 27) * 1.6 + dither(px, py) * 0.7 - (R(Math.asin(x / (w + 1)) * 6) % 2 ? 0.3 : 0))); } }
      for (let i = 0; i < 26; i++) { const x = cx + 2 + i * 0.72, y = b - 54 - i; for (let j = 0; j < 6; j++) t.set(R(x + j), R(y + j * 0.7), pick(['#8a5a1c', '#d09a34', '#ffe08a'], 2 - j * 0.45)); }
      line(t, cx + 20, b - 82, cx + 27, b - 77, '#fff3b8', 2);
      t.rect(cx - 6, b - 17, 12, 17, '#4a2c30'); t.rect(cx - 5, b - 16, 10, 16, '#8a4c3c'); t.rect(cx + 2, b - 8, 1, 2, '#ffd766');
      for (const x of [-20, 13]) { t.rect(cx + x, b - 25, 8, 10, '#3a3860'); t.rect(cx + x + 1, b - 24, 6, 8, c.p > 0.1 ? '#ffe27a' : '#4c5080'); t.rect(cx + x + 4, b - 24, 1, 8, '#3a3860'); }
    }, '#141230');
    if (c.p > 0.1) { c.den(206, 238, 12); c.den(239, 238, 12); }
    for (const [x, y, h] of [[12, 300, 50], [30, 306, 38], [52, 302, 30], [290, 290, 40], [308, 300, 54], [274, 290, 26]]) thong(s, x, y, h, ['#0c2028', '#143034', '#1e4440', '#2c5c4c']);
    // người ngắm sao đông dần
    const dam = 1 + R(c.p * 7);
    for (let i = 0; i < dam; i++) nguoi(s, 84 + i * 13 + hash(i, 2) * 5, 306 + (i % 3) * 4, ['#d9685b', '#5f8fd4', '#f0c050', '#9a7ad8', '#5fae7a'][i % 5], { quan: '#8c94c4' });
    vat(s, 70, 312, 24, 24, (t, cx, b) => { line(t, cx, b - 11, cx - 6, b, '#a8a0b0'); line(t, cx, b - 11, cx + 6, b, '#a8a0b0'); line(t, cx, b - 11, cx, b, '#a8a0b0'); for (let i = 0; i < 13; i++) t.rect(cx - 7 + i, R(b - 9 - i * 0.8), 2, 4, i > 10 ? '#ffe27a' : '#e8e6f0'); }, '#141230');
  },
  tren(g, t, c) {
    for (let k = 0; k < 2; k++) { const u = (t * 0.16 + k * 0.5) % 1; if (u < 0.16) { const f = u / 0.16, x0 = 60 + hash(Math.floor(t * 0.16 + k * 0.5), k) * 190; for (let i = 0; i < 18; i++) { g.fillStyle = `rgba(255,255,255,${(1 - i / 18) * (1 - f * 0.6)})`; g.fillRect(R(x0 + f * 90 - i * 2), R(20 + k * 30 + f * 46 - i), 2, 1); } } }
    c.cho.forEach((o, i) => { if (c.topics[i] > 0.6 && Math.sin(t * 2 + i * 1.9) > 0.8) { const r = 7 + (c.passed[i] ? 4 : 0); g.fillStyle = 'rgba(255,255,255,.8)'; g.fillRect(o.x - r, o.y, r * 2 + 1, 1); g.fillRect(o.x, o.y - r, 1, r * 2 + 1); } });
  },
});
