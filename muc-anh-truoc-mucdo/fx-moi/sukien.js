// 6 hiệu ứng sự kiện trong trận
import { hieuUng, pal, k01, ra, trong, song, tia, chop, la, net, burst, fly, clamp, TAU, WHITE } from './_lib.js';

export const hoiPhuc = hieuUng('Hồi Phục', 'Cột sáng xanh, dấu cộng và lá thuốc bay lên', 1.0, (p, t) => {
  const C = pal('#106838', '#48e080', '#d8ffe0'), a = k01(t, 0, 0.1) * (1 - k01(t, 0.6, 0.4));
  for (let x = -13; x <= 13; x++) p.line(x, 0, x, -56 + Math.abs(x) * 1.6, C[x % 4 ? 0 : 1], a * 0.28 * (1 - Math.abs(x) / 16));
  song(p, t, 0, 0.5, 0, -1, 6, 28, C, { sy: 0.3, th: 4 });
  burst(9, 83, (R) => {
    const s = t - R.range(0, 0.35);
    if (s < 0 || s > 0.65) return;
    const x = R.range(-16, 16), y = -4 - s * R.range(40, 80), al = 1 - s / 0.65;
    if (R.chance(0.6)) { p.rect(x - 1, y - 4, 3, 9, C[2], al); p.rect(x - 4, y - 1, 9, 3, C[2], al); p.glow(x, y, 8, C[1], 0.6 * al); }
    else la(p, x, y, 4, 2.2, s * 7, C[1], C[0], al);
  });
});

export const neDep = hieuUng('Né Đẹp', 'Thời gian chững lại: vòng đồng hồ và vệt xé gió', 0.7, (p, t) => {
  const C = pal('#14607a', '#50d8f0', '#e0fcff'), a = 1 - k01(t, 0.35, 0.35), r = 14 + ra(k01(t, 0, 0.3)) * 22;
  for (let i = 0; i < 12; i++) { const g = (i / 12) * TAU; p.line(Math.cos(g) * r, -20 + Math.sin(g) * r, Math.cos(g) * (r + (i % 3 ? 3 : 7)), -20 + Math.sin(g) * (r + (i % 3 ? 3 : 7)), C[2], a); }
  p.line(0, -20, Math.sin(t * 4) * r * 0.8, -20 - Math.cos(t * 4) * r * 0.8, C[2], a); p.line(0, -20, Math.sin(t) * r * 0.5, -20 - Math.cos(t) * r * 0.5, C[1], a);
  song(p, t, 0, 0.45, 0, -20, 8, 48, C, { th: 3 });
  burst(10, 89, (R) => { const y = -20 + R.range(-28, 24), x = R.range(-46, 30) + t * 30; p.line(x, y, x + R.range(10, 26), y, C[1], a * 0.8); });
});

export const haTrum = hieuUng('Hạ Trùm', 'Mực nổ tung, tia sáng xé màn, chữ ấn đỏ rơi xuống', 1.8, (p, t) => {
  const M = pal('#08040f', '#2a1860', '#8a70e0'), V = pal('#a86a10', '#ffc840', '#fff6c0'), a = 1 - k01(t, 1.3, 0.5);
  if (t < 0.9) for (let i = 0; i < 12; i++) {
    const g = (i / 12) * TAU + t * 0.6, L = 118 * ra(k01(t, 0.15, 0.35)), w = 0.07 * (1 - k01(t, 0.5, 0.4));
    p.tri(0, -30, Math.cos(g - w) * L, -30 + Math.sin(g - w) * L, Math.cos(g + w) * L, -30 + Math.sin(g + w) * L, V[i % 2 ? 1 : 2], 0.75);
  }
  burst(30, 97, (R) => {
    const g = R.range(0, TAU), d = ra(k01(t, 0, 0.45)) * R.range(20, 78), r = R.range(3, 11) * (1 - k01(t, 0.4, R.range(0.5, 1.1)));
    if (r < 0.5) return;
    const x = Math.cos(g) * d, y = -30 + Math.sin(g) * d * 0.7 + t * t * 18;
    p.disc(x, y, r + 1, M[1]); p.disc(x, y, r, M[0]); p.dot(x - r * 0.4, y - r * 0.4, M[2]);
  });
  chop(p, t, 0, 0, -30, 42, V, 0.3);
  for (let i = 0; i < 3; i++) song(p, t, 0.12 + i * 0.16, 0.6, 0, -30, 14, 116 - i * 18, V, { th: 7 - i * 2 });
  tia(p, t, 0.1, 0, -30, V, { n: 44, v: [90, 300], g: 150, song: 1.1 });
  burst(18, 101, (R) => { const s = t - 0.5 - R.range(0, 0.5); if (s < 0) return; const x = R.range(-90, 90) + Math.sin(s * 5 + R.range(0, 6)) * 8, y = R.range(-110, -50) + s * R.range(30, 60); la(p, x, y, 3.5, 2, s * 9, V[1], V[2], a); });
}, { size: [288, 224], origin: [144, 150] });

export const moRuong = hieuUng('Mở Rương', 'Ánh vàng bật nắp, đồng xu và ngọc phun thành vòi', 1.3, (p, t) => {
  const V = pal('#8a5a10', '#f0b830', '#fff2a8'), N = pal('#106a80', '#40d8e8', '#e0ffff'), a = 1 - k01(t, 0.8, 0.5);
  for (let i = -3; i <= 3; i++) { const g = -Math.PI / 2 + i * 0.3, L = 64 * ra(k01(t, 0, 0.25)); p.tri(0, -8, Math.cos(g - 0.06) * L, -8 + Math.sin(g - 0.06) * L, Math.cos(g + 0.06) * L, -8 + Math.sin(g + 0.06) * L, V[2], 0.4 * a); }
  p.glow(0, -12, 46, V[1], 0.7 * a);
  burst(20, 103, (R) => {
    const s = t - R.range(0, 0.25), life = R.range(0.7, 1);
    if (s < 0 || s > life) return;
    let [x, y] = fly(0, -10, R.range(-85, 85), R.range(-250, -110), s, 420, 0.8);
    y = Math.min(y, -2);
    const ngoc = R.chance(0.3), al = 1 - k01(s, life - 0.2, 0.2), lat = Math.abs(Math.cos(s * 12 + R.range(0, 6)));
    if (ngoc) { la(p, x, y, 4, 3, Math.PI / 2, N[1], N[2], al); p.glow(x, y, 9, N[1], 0.6 * al); }
    else { p.ellipse(x, y, 1 + 2.6 * lat, 3.6, V[1], al); p.ellipse(x, y, lat, 1.4, V[2], al); p.glow(x, y, 6, V[1], 0.35 * al); }
  });
  song(p, t, 0, 0.45, 0, -6, 6, 44, V, { sy: 0.5 });
});

export const hoiSinh = hieuUng('Hồi Sinh', 'Đài sen nở dưới chân, hồn sáng bay lên trở lại', 1.8, (p, t) => {
  const H = pal('#a02860', '#f070a0', '#ffd8e8'), V = pal('#a87818', '#ffd860', '#fffbe0'), a = 1 - k01(t, 1.3, 0.5), k = ra(k01(t, 0, 0.6));
  for (let x = -16; x <= 16; x++) p.line(x, 0, x, -110 * k, V[1], a * 0.22 * (1 - Math.abs(x) / 18));
  for (const [n, L, w, M] of [[7, 30, 8, 0], [5, 23, 7, 1], [3, 16, 5, 2]]) for (let i = 0; i < n; i++) {
    const g = -Math.PI / 2 + (i - (n - 1) / 2) * (2.6 / (n - 1)) * k;
    la(p, Math.cos(g) * L * 0.5 * k, -2 + Math.sin(g) * L * 0.42 * k, L * 0.55 * k, w * k, Math.atan2(Math.sin(g) * 0.8, Math.cos(g)), H[M], H[Math.min(2, M + 1)], a);
  }
  for (let i = 0; i < 5; i++) { const s = t - 0.3 - i * 0.12; if (s < 0 || s > 0.9) continue; const g = s * 8 + i * 1.3, x = Math.cos(g) * 20, y = -8 - s * 90; p.disc(x, y, 2.2, V[2], 1 - s / 0.9); p.glow(x, y, 12, V[1], 0.7 * (1 - s / 0.9)); }
  song(p, t, 0.2, 0.7, 0, -20, 8, 62, V, { th: 4 });
  chop(p, t, 0.55, 0, -28, 20, V, 0.25);
});

export const trungDon = hieuUng('Trúng Đòn', 'Vệt cào đỏ và mảnh giáp mực văng ra', 0.45, (p, t) => {
  const C = pal('#60060c', '#e02830', '#ffb0a0'), a = 1 - k01(t, 0.18, 0.27), k = ra(k01(t, 0, 0.1));
  for (const d of [-8, 0, 8]) { const x0 = -14 + d, y0 = -34, x1 = x0 + 26 * k, y1 = y0 + 28 * k; p.tri(x0, y0, x1, y1, x0 + 15 * k, y0 + 12 * k, C[1], a); p.line(x0, y0, x1, y1, C[2], a); }
  p.glow(0, -20, 24, C[1], 0.55 * a);
  tia(p, t, 0, 0, -20, C, { n: 14, v: [70, 170], g: 260, song: 0.4 });
});
