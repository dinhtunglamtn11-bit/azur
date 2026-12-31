// 12 hiệu ứng chiêu: Bút Thần, Phù Đổng, Thuận Thiên, Nỏ Thần, Thạch Sanh, Trương Chi
import { hieuUng, pal, k01, ra, trong, song, tia, chop, la, net, burst, fly, clamp, TAU, WHITE } from './_lib.js';

export const longXa = hieuUng('Long Xà Bút', 'Rồng mực uốn lượn phóng tới, vảy sáng và giọt mực bắn theo', 0.8, (p, t) => {
  const C = pal('#1a1060', '#4a40c0', '#b8b0ff'), dau = ra(k01(t, 0, 0.42)), a = 1 - k01(t, 0.5, 0.3);
  const f = (u) => [-10 + u * 100, -18 + Math.sin(u * 11 - t * 9) * 11 * (0.4 + u * 0.6)];
  net(p, f, Math.max(0, dau - 0.75), dau, 13, C, a);
  for (let u = Math.max(0.05, dau - 0.6); u < dau - 0.05; u += 0.07) { const [x, y] = f(u); la(p, x, y - 7, 3, 1.5, -2.2, C[2], C[1], a); }
  const [x, y] = f(dau);
  p.disc(x, y, 7, C[0]); p.disc(x + 2, y, 5, C[1]); p.tri(x + 4, y - 5, x + 15, y - 1, x + 4, y + 1, C[2], a); p.tri(x + 4, y + 3, x + 13, y + 3, x + 4, y + 6, C[1], a);
  for (const s of [-1, 1]) p.line(x - 2, y + s * 4, x - 14, y + s * 12, C[2], a);
  p.disc(x + 3, y - 2, 1.4, WHITE); p.glow(x, y, 18, C[1], 0.6 * a);
  tia(p, t, 0.3, 80, -18, C, { n: 18, a: 0, mo: 2.2, v: [50, 150] });
});

export const macHai = hieuUng('Mặc Hải', 'Sóng mực dâng hai phía, cá chép bóng nhảy qua', 1.2, (p, t) => {
  const C = pal('#0c0838', '#2c2490', '#8a84f0'), k = ra(k01(t, 0, 0.4)), a = 1 - k01(t, 0.8, 0.4);
  for (const [cao, c, pha, ria] of [[44, 0, 0, 1], [28, 1, 2, 2]]) for (let x = -78 * k; x <= 78 * k; x += 1) {
    const h = cao * k * a * (1 - (x / 80) ** 2) * (0.7 + 0.3 * Math.sin(x * 0.16 + t * 12 + pha));
    p.line(x, 0, x, -h, C[c], 0.9); p.dot(x, -h, C[ria]); p.dot(x, -h - 1, WHITE, Math.sin(x * 0.5 + t * 20) > 0.6 ? a : 0);
  }
  for (const [d, t0] of [[-1, 0.12], [1, 0.34]]) {
    const u = k01(t, t0, 0.6);
    if (u <= 0 || u >= 1) continue;
    const x = d * (u * 120 - 60), y = -14 - Math.sin(u * Math.PI) * 52, g = Math.atan2(-Math.cos(u * Math.PI) * 52 * Math.PI, d * 120);
    la(p, x, y, 11, 5, g, C[0], C[1]); la(p, x - Math.cos(g) * 13, y - Math.sin(g) * 13, 5, 6, g + Math.PI, C[2], C[2]);
    p.disc(x + Math.cos(g) * 6, y + Math.sin(g) * 6, 1.3, WHITE); p.glow(x, y, 16, C[2], 0.5);
  }
  song(p, t, 0, 0.55, 0, -2, 8, 90, C, { sy: 0.22, th: 8 });
});

export const roiSat = hieuUng('Roi Sắt Quật', 'Roi sắt nung đỏ quật tròn, đập nứt đất và tóe lửa', 0.75, (p, t) => {
  const C = pal('#7a1808', '#ff5a1c', '#ffd877'), q = ra(k01(t, 0, 0.35)) * TAU * 1.4 - 2.4, a = 1 - k01(t, 0.35, 0.35);
  const f = (u) => [Math.cos(q - 3.4 * (1 - u)) * (20 + 34 * u), -18 + Math.sin(q - 3.4 * (1 - u)) * (20 + 34 * u) * 0.5];
  net(p, f, 0, 1, 9, C, a);
  for (let u = 0.15; u < 1; u += 0.14) { const [x, y] = f(u); p.ring(x, y, 3, 1, C[2], a); }
  const [x, y] = f(1);
  p.disc(x, y, 4 * a, WHITE); p.glow(x, y, 22, C[1], 0.8 * a);
  tia(p, t, 0.2, 30, -4, C, { n: 24, seed: 3, v: [80, 190], mo: 2.8 });
  song(p, t, 0.25, 0.4, 0, -1, 10, 66, C, { sy: 0.2, th: 6 });
  if (t > 0.25) burst(9, 7, (R) => { const d = R.sign() * R.range(8, 52), al = 1 - k01(t, 0.4, 0.35); p.line(d * 0.5, 0, d, R.range(1, 5), C[0], al); p.line(d * 0.5, 0, d * 0.8, 1, C[1], al); });
});

export const nguaSat = hieuUng('Ngựa Sắt', 'Vó sắt nện đất thành chuỗi cột lửa nối nhau', 1.1, (p, t) => {
  const C = pal('#8a1c08', '#ff6a1c', '#ffd060');
  for (let i = 0; i < 6; i++) {
    const t0 = i * 0.09, s = t - t0, x = -10 + i * 17;
    if (s < 0 || s > 0.6) continue;
    const h = 30 * Math.sin(Math.PI * clamp(s / 0.6)) * (0.8 + 0.2 * Math.sin(i * 3));
    for (const [w, c, c2] of [[7, 0, 1], [4, 1, 2]]) p.poly([[x - w, 0], [x - w * 0.6, -h * 0.5], [x - 1 + Math.sin(t * 30 + i) * 3, -h * (c ? 0.75 : 1)], [x + w * 0.7, -h * 0.4], [x + w, 0]], C[c2 - c ? c : 1]);
    p.tri(x - 2, 0, x, -h * 0.45, x + 2, 0, C[2]);
    p.glow(x, -8, 20, C[1], 0.45 * (1 - s / 0.6));
    p.arc(x, 0, 6, 2, Math.PI, TAU, C[2], 1 - s / 0.6);
    tia(p, t, t0, x, -2, C, { n: 7, seed: 20 + i, v: [40, 110], mo: 2, song: 0.4 });
  }
});

export const kiemKhi = hieuUng('Kiếm Khí Lam Sơn', 'Lưỡi kiếm khí hình trăng khuyết vàng lao đi, rạch không khí', 0.65, (p, t) => {
  const C = pal('#9a6c10', '#ffc830', '#fff0a8'), x = 6 + ra(k01(t, 0, 0.45)) * 76, a = 1 - k01(t, 0.4, 0.25);
  for (const [lui, al, ti] of [[0, 1, 1], [12, 0.55, 0.85], [24, 0.3, 0.7]]) for (let g = -1.35; g <= 1.35; g += 0.025) {
    const day = 9 * Math.cos(g * 1.15) * ti, r = 30 * ti;
    for (let o = 0; o <= day; o += 0.8) p.dot(x - lui + Math.cos(g) * r - o, -20 + Math.sin(g) * r, o < 2 ? WHITE : o < day * 0.45 ? C[2] : o < day * 0.75 ? C[1] : C[0], a * al);
  }
  p.glow(x + 22, -20, 34, C[1], 0.7 * a);
  burst(12, 5, (R) => { const y = -20 + R.range(-28, 28), x0 = R.range(-6, x), L = R.range(8, 24); p.line(x0 - L, y, x0, y, R.chance(0.5) ? C[2] : C[1], a * 0.7); });
  chop(p, t, 0, 8, -20, 12, C);
});

export const hoanKiem = hieuUng('Hoàn Kiếm', 'Vòng sáng hồ Gươm, rùa vàng nổi lên đỡ kiếm thần', 1.3, (p, t) => {
  const C = pal('#0c6a58', '#30c8a0', '#c8ffe8'), V = pal('#8a6210', '#e8c547', '#fff2b0'), len = ra(k01(t, 0.1, 0.5)), a = 1 - k01(t, 0.95, 0.35);
  for (let i = 0; i < 3; i++) song(p, t, i * 0.2, 0.7, 0, -2, 6, 62, C, { sy: 0.24, th: 3 });
  const y = 4 - len * 12;
  p.ellipse(0, y, 24, 11 * len, V[0], a); p.ellipse(0, y - 2, 20, 9 * len, V[1], a);
  for (const r of [5, 11, 17]) p.ring(0, y - 2, r, 1, V[0], a * len * 0.7);
  p.disc(28, y - 4, 6, V[1], a * len); p.disc(31, y - 6, 1.2, C[0], a);
  for (const d of [-18, 14]) p.rect(d, y + 3, 7, 5, V[0], a * len);
  const ky = -20 - ra(k01(t, 0.25, 0.5)) * 34;
  p.poly([[-3, ky + 16], [-3, ky - 14], [0, ky - 24], [3, ky - 14], [3, ky + 16]], C[2], a * len); p.line(0, ky - 20, 0, ky + 14, WHITE, a * len);
  p.rect(-8, ky + 16, 17, 3, V[1], a * len); p.rect(-2, ky + 19, 5, 9, V[0], a * len);
  p.glow(0, ky, 30, V[1], 0.55 * a * len);
  tia(p, t, 0.6, 0, -40, V, { n: 18, v: [30, 90], g: 60, song: 0.6 });
});

export const xuyenVan = hieuUng('Xuyên Vân Tiễn', 'Mũi tên xé mây, ba vòng nén không khí phía sau', 0.6, (p, t) => {
  const C = pal('#4a6a90', '#a0d0f0', '#f0fbff'), x = ra(k01(t, 0, 0.3)) * 98, a = 1 - k01(t, 0.3, 0.3);
  net(p, (u) => [u * x, -19], 0, 1, 6, C, a);
  p.tri(x, -25, x + 14, -19, x, -13, C[2], a); p.glow(x + 6, -19, 18, C[1], 0.8 * a);
  [20, 46, 72].forEach((vx, i) => {
    const s = t - i * 0.06;
    if (s < 0 || s > 0.35) return;
    const r = 8 + ra(s / 0.35) * (26 - i * 4);
    for (let g = 0; g < TAU; g += 0.05) p.dot(vx + Math.cos(g) * r * 0.28, -19 + Math.sin(g) * r, Math.cos(g) > 0 ? C[2] : C[1], 1 - s / 0.35);
  });
  burst(14, 9, (R) => { const s = k01(t, R.range(0, 0.15), 0.4); if (s <= 0 || s >= 1) return; const px = R.range(10, 90), py = -19 + R.sign() * (6 + s * R.range(8, 24)); p.disc(px - s * 10, py, 3.5 * (1 - s), C[1], 0.5 * (1 - s)); });
});

export const lienChau = hieuUng('Liên Châu Nỏ', 'Mai rùa thần hiện lên rồi bung loạt tên sáng', 0.9, (p, t) => {
  const C = pal('#7a5408', '#e8b030', '#fff0a0'), k = ra(k01(t, 0, 0.25)), a = 1 - k01(t, 0.4, 0.3);
  const o = (cx, cy, r) => { const d = []; for (let i = 0; i <= 6; i++) d.push([cx + Math.cos((i / 6) * TAU) * r, cy + Math.sin((i / 6) * TAU) * r]); p.polyline(d, C[2], a); };
  o(-4, -20, 9 * k);
  for (let i = 0; i < 6; i++) { const g = (i / 6) * TAU + TAU / 12; o(-4 + Math.cos(g) * 16 * k, -20 + Math.sin(g) * 16 * k, 8.5 * k); }
  p.glow(-4, -20, 30, C[1], 0.6 * a);
  for (let i = 0; i < 9; i++) {
    const t0 = 0.22 + i * 0.022, s = t - t0, g = (i - 4) * 0.1;
    if (s < 0 || s > 0.35) continue;
    const d = s * 330, x = 6 + Math.cos(g) * d, y = -20 + Math.sin(g) * d;
    p.line(x - Math.cos(g) * 20, y - Math.sin(g) * 20, x, y, C[1]); p.line(x - Math.cos(g) * 8, y - Math.sin(g) * 8, x, y, WHITE); p.glow(x, y, 8, C[2], 0.6);
  }
  chop(p, t, 0.22, 10, -20, 16, C);
});

export const banDaiBang = hieuUng('Tên Bắn Đại Bàng', 'Tên vút chéo lên trời, lông đại bàng rơi lả tả', 1.3, (p, t) => {
  const C = pal('#6a3a14', '#d88a30', '#ffe0a0'), x = 6 + ra(k01(t, 0, 0.35)) * 66, y = -20 - ra(k01(t, 0, 0.35)) * 76, a = 1 - k01(t, 0.35, 0.25);
  net(p, (u) => [6 + (x - 6) * u, -20 + (y + 20) * u], 0, 1, 7, C, a);
  p.glow(x, y, 20, C[2], 0.8 * a);
  chop(p, t, 0.32, 72, -96, 18, C);
  tia(p, t, 0.32, 72, -96, C, { n: 20, v: [50, 140], g: 90 });
  burst(11, 13, (R) => {
    const s = t - 0.34 - R.range(0, 0.1);
    if (s < 0) return;
    const px = 72 + R.range(-30, 30) * ra(clamp(s * 3)) + Math.sin(s * 6 + R.range(0, 6)) * 8, py = -96 + R.range(-10, 14) + s * R.range(30, 70), g = 1.3 + Math.sin(s * 6) * 0.7, al = 1 - k01(s, 0.55, 0.35);
    la(p, px, py, 7, 2.6, g, C[0], C[1], al); p.line(px - Math.cos(g) * 7, py - Math.sin(g) * 7, px + Math.cos(g) * 7, py + Math.sin(g) * 7, C[2], al);
  });
});

export const nieuCom = hieuUng('Niêu Cơm', 'Hơi cơm nghi ngút, hạt gạo vàng bay quanh niêu thần', 1.5, (p, t) => {
  const C = pal('#a87818', '#ffd860', '#fffbe0'), a = k01(t, 0, 0.15) * (1 - k01(t, 1.1, 0.4));
  p.glow(22, -12, 44, C[1], 0.45 * a);
  song(p, t, 0.05, 0.7, 22, -2, 6, 52, C, { sy: 0.25 });
  burst(16, 17, (R) => {
    const s = (t + R.range(0, 0.9)) % 0.9, k = s / 0.9;
    p.disc(22 + R.range(-9, 9) + Math.sin(s * 7 + R.range(0, 6)) * 6, -14 - k * 46, 1.5 + k * 4, C[2], a * 0.35 * (1 - k));
  });
  for (let i = 0; i < 14; i++) {
    const g = (i / 14) * TAU + t * 3, r = 24 + 6 * Math.sin(t * 4 + i), x = 22 + Math.cos(g) * r, y = -20 + Math.sin(g) * r * 0.42 - t * 8;
    la(p, x, y, 2.6, 1.4, g + 1.57, C[2], C[1], a); p.glow(x, y, 4, C[1], 0.4 * a);
  }
  chop(p, t, 0, 22, -14, 14, C);
});

export const saoVong = hieuUng('Tiếng Sáo Vọng', 'Vòng âm thanh đẩy tới, nốt nhạc bay theo làn sóng', 1.0, (p, t) => {
  const C = pal('#1c6a8a', '#50c8e0', '#d8fbff');
  for (let i = 0; i < 4; i++) {
    const s = t - i * 0.11;
    if (s < 0 || s > 0.55) continue;
    const x = 8 + s * 150, r = 8 + s * 46, a = 1 - s / 0.55;
    for (let g = -1.15; g <= 1.15; g += 0.03) { p.dot(x + Math.cos(g) * r * 0.55, -22 + Math.sin(g) * r, C[2], a); p.dot(x + Math.cos(g) * r * 0.55 - 2, -22 + Math.sin(g) * r, C[1], a); p.dot(x + Math.cos(g) * r * 0.55 - 4, -22 + Math.sin(g) * r, C[0], a * 0.6); }
  }
  for (let i = 0; i < 6; i++) {
    const s = t - 0.05 - i * 0.09;
    if (s < 0 || s > 0.55) continue;
    const x = 10 + s * 140, y = -26 + Math.sin(s * 14 + i * 2) * 14 - i * 2, a = 1 - k01(s, 0.35, 0.2);
    p.ellipse(x, y, 3.4, 2.6, C[2], a); p.line(x + 3, y, x + 3, y - 11, C[2], a); p.line(x + 3, y - 11, x + 8, y - 7, C[1], a); p.glow(x, y, 9, C[1], 0.5 * a);
  }
});

export const khucSau = hieuUng('Khúc Sầu', 'Mưa thu lất phất, lá vàng xoay rơi quanh tiếng sáo', 1.8, (p, t) => {
  const C = pal('#4a5a78', '#90a8c8', '#e0ecff'), L = pal('#7a4a14', '#c88a28', '#f0c860'), a = k01(t, 0, 0.2) * (1 - k01(t, 1.4, 0.4));
  burst(46, 23, (R) => { const y = -110 + ((R.range(0, 120) + t * 210) % 116), x = R.range(-90, 90) - y * 0.15; p.line(x + 2, y - 8, x, y, C[1], a * 0.7); if (y > -6) p.arc(x, 0, 3, 1, Math.PI, TAU, C[2], a * 0.5); });
  burst(13, 29, (R) => { const y = -100 + ((R.range(0, 100) + t * R.range(30, 55)) % 100), x = R.range(-70, 70) + Math.sin(t * 2.5 + R.range(0, 6)) * 16; la(p, x, y, 4.5, 2.6, t * R.range(2, 5), L[1], L[R.chance(0.5) ? 0 : 2], a); });
  song(p, t, 0, 0.9, 0, -20, 10, 80, C, { sy: 0.55, th: 4 });
  song(p, t, 0.35, 0.9, 0, -20, 10, 66, C, { sy: 0.55, th: 3 });
});
