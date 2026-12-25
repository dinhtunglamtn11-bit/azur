// Lễ hội khinh khí cầu: mỗi chủ đề là một quả khí cầu, càng học càng to và bay càng cao.
import { dung, hash, dither, R, S, lerp, hills, nui, da, cau, oval, line, pick, rai, vat, nguoi, thong, tan, dongCo, quang, poly, bong, chimBay } from './bo-ve.js';

const MAU = [['#e2463e', '#ffd766'], ['#2f7fd0', '#ffffff'], ['#f09a2c', '#d43f5e'], ['#7a4cc0', '#ffc8e8'], ['#2f9e6a', '#fff0a8'], ['#e85a94', '#fff6e0'], ['#18a0b0', '#ffb648']];
const toi = (h, f) => '#' + [1, 3, 5].map((i) => Math.max(0, Math.min(255, R(parseInt(h.slice(i, i + 2), 16) * f + (f > 1 ? 26 : 0)))).toString(16).padStart(2, '0')).join('');

function khiCau(t, cx, r, i, qua) { // r: bán kính bóng
  const [a, b] = MAU[i % 7], top = 2, tam = top + r, kieu = i % 4;
  for (let y = 0; y <= r * 2.45; y++) {
    const v = y / r, w = v < 1.05 ? Math.sqrt(Math.max(0, 1 - (1 - v) ** 2)) * r : Math.max(r * 0.26, r * (1 - ((v - 1.05) / 1.4) ** 1.5 * 0.86));
    for (let x = -w; x <= w; x++) {
      const u = Math.asin(Math.max(-1, Math.min(1, x / (w || 1)))) / 1.571, soc = Math.floor((u + 1) * 4.99);
      let c = kieu === 0 ? (soc % 2 ? a : b) : kieu === 1 ? (v > 0.8 && v < 1.25 ? (Math.floor(u * 6 + 20 + (v > 1.02 ? 0.5 : 0)) % 2 ? b : a) : soc % 5 === 2 ? b : a) : kieu === 2 ? ((Math.floor(v * 3.4 + Math.abs(((u * 3 + 9) % 1) - 0.5)) % 2) ? a : b) : (v < 0.42 || v > 1.7 ? b : (soc === 4 || soc === 5) && v > 0.7 && v < 1.2 ? b : a);
      const px = R(cx + x), py = R(top + y), l = 0.62 - u * 0.42 - (v - 0.7) * 0.22 + dither(px, py) * 0.22;
      t.set(px, py, l > 0.86 ? toi(c, 1.18) : l > 0.44 ? c : l > 0.2 ? toi(c, 0.8) : toi(c, 0.62));
    }
  }
  const y0 = top + R(r * 2.45), kh = Math.max(4, R(r * 0.5)), g = Math.max(3, R(r * 0.32));
  t.rect(R(cx - g), y0, g * 2, 1, '#4a2c1c');
  t.rect(R(cx - g), y0, 1, kh, '#4a3a3a'); t.rect(R(cx + g - 1), y0, 1, kh, '#4a3a3a');
  t.rect(R(cx - g), y0 + kh, g * 2, g + 2, '#a86a38'); t.rect(R(cx - g), y0 + kh, g * 2, 1, '#e0a868');
  for (let j = 0; j < g * 2; j += 2) t.rect(R(cx - g) + j, y0 + kh + 2, 1, g, '#7d4a24');
  if (g > 3) { t.rect(R(cx) - 2, y0 + kh - 4, 3, 3, '#f2c49a'); t.rect(R(cx) - 2, y0 + kh - 5, 3, 1, '#3a2418'); }
  if (qua) for (let x = -r; x <= r; x += 1) { const y = tam + r * 0.34 + Math.sqrt(1 - (x / (r + 1)) ** 2) * r * 0.22, k = ((x + 60) % 6) | 0; t.set(R(cx + x), R(y), '#ffffff'); if (k < 4) t.rect(R(cx + x), R(y) + 1, 1, 4 - Math.abs(k - 2) * 1.6, ['#ffe27a', '#ff6a58', '#8fd8ff'][Math.abs(Math.floor(x / 6)) % 3]); }
  return y0 + kh + g + 2;
}

export const scene = dung({
  ten: 'Lễ hội khinh khí cầu', phao: [30, 290, 20, 80], mat: [60, 168, 17],
  bang: { 0: { troi: ['#5a9ee0', '#7db8ea', '#a9d2ee', '#d8e2ea', '#fbdcc8', '#ffd49c'] } },
  moc: ['Bãi thả lúc sáng sớm', 'Những quả đầu tiên', 'Bay lên rồi', 'Rợp trời khí cầu', 'Lễ hội tưng bừng'],
  cho(n) {
    const r = rai(n, 12, 308, 8, 222, { lech: 0.34, seed: 5, ti: 0.72 });
    return r.map((o, i) => ({ ...o, r: Math.min(26, o.o * 0.34 + 1) * (0.86 + hash(i, 7) * 0.24), dx: R(14 + ((i * 0.618) % 1) * 292), dy: 270 + R(hash(i, 9) * 36) }));
  },
  nen(s, c) {
    hills(s, 208, 18, 44, 1.2, ['#c8b8d0', '#b8a6c6', '#a898bc', '#c0a8bc'], S);
    for (const [x, h, w] of [[14, 38, 18], [34, 54, 15], [58, 34, 13], [232, 46, 16], [254, 66, 20], [281, 50, 15], [304, 60, 19], [120, 24, 12], [140, 30, 13]]) { // tháp đá nấm
      for (let y = 0; y < h; y++) { const u = y / h, r = w * (0.18 + 0.82 * u ** 1.4) * 0.6; for (let i = -r; i <= r; i++) { const px = R(x + i), py = R(238 - h + y); s.set(px, py, pick(['#8a5a4e', '#b07a62', '#d09c7a', '#e8c09a', '#f8dcb8'], 2.4 - (i / r) * 1.7 + Math.sin(y * 0.6) * 0.4 + dither(px, py))); } }
      for (let j = -3; j < 3; j++) s.rect(R(x - 5 + Math.abs(j)), 238 - h + j - 1, 10 - Math.abs(j) * 2, 1, j < 0 ? '#9a6a58' : '#6e4640');
      if (h > 44) { s.rect(x - 2, 238 - R(h * 0.42), 3, 5, '#5a3636'); s.rect(x + 3, 238 - R(h * 0.26), 3, 4, '#5a3636'); }
    }
    hills(s, 236, 8, 36, 3.1, ['#d8c478', '#b8b460', '#98a454', '#7c9448'], S);
    dongCo(s, 252, S, ['#4a7a34', '#619440', '#7cb04c', '#9ccc5c', '#c0e078']);
    for (let i = 0; i < 9; i++) { const x = i * 38 + hash(i, 2) * 14; tan(s, x, 250 + hash(i, 4) * 3, 9, 6, ['#2f5c30', '#437a38', '#5e9a42', '#86bc54'], i); }
    for (let y = 256; y < S; y++) { const m = 168 + Math.sin(y / 15) * 22, w = 3 + (y - 256) * 0.22; for (let x = -w; x <= w; x++) s.set(R(m + x), y, pick(['#b89a68', '#d8bc88', '#ecd8a8'], 1.2 - x / w + dither(R(m + x), y))); }
  },
  ve(s, c) {
    for (const i of c.cho.map((o, i) => [o.dy, i]).sort((a, b) => a[0] - b[0]).map((a) => a[1])) {
      const o = c.cho[i], [a, b] = MAU[i % 7];
      if (c.topics[i] > 0.01) continue;
      bong(s, o.dx + 4, o.dy, 13, 2);
      vat(s, o.dx, o.dy, 34, 14, (t, cx, d) => { // vải khí cầu còn trải trên cỏ
        for (let x = 0; x < 20; x++) { const h = 3 + Math.sin((x / 20) * 3.1) * 3 + Math.sin(x * 1.3) * 0.8; t.rect(cx - 5 + x, R(d - h), 1, R(h), (x >> 2) % 2 ? a : b); t.set(cx - 5 + x, R(d - h), '#ffffff'); }
        t.rect(cx - 15, d - 7, 9, 7, '#a86a38'); t.rect(cx - 15, d - 7, 9, 1, '#e0a868'); for (let j = 1; j < 9; j += 2) t.rect(cx - 15 + j, d - 5, 1, 4, '#7d4a24');
      });
      c.o(i, o.dx, o.dy - 5, 30, 14);
    }
    const dam = 3 + R(c.p * 13);
    for (let i = 0; i < dam; i++) nguoi(s, 20 + hash(i, 3, 6) * 284, 272 + hash(i, 4, 6) * 42, ['#d9483b', '#3f7fc4', '#f0b030', '#8a5ac8', '#3f9e6a'][i % 5]);
    if (c.p > 0.4) for (const x of [44, 250]) vat(s, x, 292, 40, 34, (t, cx, d) => { for (let i = -16; i < 16; i++) { t.rect(cx + i, d - 26 - R((16 - Math.abs(i)) * 0.45), 1, 8 + R((16 - Math.abs(i)) * 0.45), (i + 16 >> 2) % 2 ? '#e2463e' : '#fff6e0'); } t.rect(cx - 15, d - 18, 2, 18, '#7d5533'); t.rect(cx + 13, d - 18, 2, 18, '#7d5533'); t.rect(cx - 15, d - 9, 30, 9, '#b98552'); t.rect(cx - 15, d - 9, 30, 1, '#e3b878'); });
  },
  sau(c) { c.bong = c.cho.map((o, i) => { if (c.topics[i] <= 0.01) return null; const r = Math.max(5, o.r * (0.42 + 0.58 * c.topics[i])); let h = 0; const img = c.hinh(r * 2 + 6, r * 3.9 + 8, (t) => { h = khiCau(t, r + 3, r, i, c.passed[i]); }, '#3a2438', true); return { img, r, h }; }); },
  tren(g, t, c) {
    chimBay(g, t, 2, 40);
    const thu = c.cho.map((o, i) => i).sort((a, b) => c.cho[a].r - c.cho[b].r);
    for (const i of thu) {
      const b = c.bong[i]; if (!b) continue;
      const o = c.cho[i], q = c.topics[i], e = q * q * (3 - 2 * q), sx = lerp(o.dx, o.x, e), sy = lerp(o.dy - b.h / 2, o.y, e);
      const x = sx + Math.sin(t * 0.35 + i * 1.9) * 5 * q, y = sy + Math.sin(t * 0.8 + i * 1.3) * 3 * q;
      if (q < 0.5) { g.fillStyle = 'rgba(60,40,40,.6)'; for (let j = 0; j < 12; j++) g.fillRect(R(lerp(x, o.dx + 6, j / 12)), R(lerp(y + b.h / 2, o.dy, j / 12)), 1, 1); }
      const lua = Math.sin(t * 1.1 + i * 2.7) > (c.passed[i] ? -0.2 : 0.7);
      g.drawImage(b.img, R(x - b.img.width / 2), R(y - b.h / 2));
      if (lua || c.v === 2) { const ly = y - b.h / 2 + b.r * 2.45 + 4; quang(g, x, ly, R(b.r * 0.9), '#ffb648', c.v === 2 ? 1 : 0.7); g.fillStyle = '#fff3b8'; g.fillRect(R(x) - 1, R(ly) - 2, 2, 4); }
      c.o(i, x, y - 2, b.r * 2, b.h);
    }
  },
});
