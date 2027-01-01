// 12 hiệu ứng chiêu: Dạ Trạch, Yết Kiêu, Bà Triệu, Chử Đạo, An Tiêm, Chú Cuội
import { hieuUng, pal, k01, ra, trong, song, tia, chop, la, net, burst, fly, clamp, TAU, WHITE } from './_lib.js';

export const daHanh = hieuUng('Dạ Hành Bộ', 'Người tan thành đàn đom đóm, màn đêm khép lại', 0.9, (p, t) => {
  const C = pal('#14503a', '#6ae088', '#e8ffc8'), a = 1 - k01(t, 0.5, 0.4);
  burst(26, 31, (R) => {
    const g = R.range(0, TAU) + t * R.range(-5, 5), r = 4 + ra(k01(t, 0, 0.5)) * R.range(12, 44), x = Math.cos(g) * r, y = -20 + Math.sin(g) * r * 0.8 - t * 14;
    const nhap = a * (0.5 + 0.5 * Math.sin(t * 22 + R.range(0, 6)));
    p.disc(x, y, 1.3, C[2], nhap); p.glow(x, y, 7, C[1], 0.7 * nhap);
  });
  if (t < 0.35) for (let g = 0; g < TAU; g += 0.02) { const r = 34 * (1 - t / 0.35); p.line(Math.cos(g) * r, -20 + Math.sin(g) * r, Math.cos(g + 0.5) * r * 0.6, -20 + Math.sin(g + 0.5) * r * 0.6, C[0], 0.25); }
  chop(p, t, 0, 0, -20, 12, C);
});

export const tanAnh = hieuUng('Tàn Ảnh', 'Ba bóng đêm tách ra chém chéo', 0.8, (p, t) => {
  const C = pal('#101a48', '#3a58c8', '#c8d8ff');
  [-26, 0, 28].forEach((x, i) => {
    const s = t - i * 0.09;
    if (s < 0) return;
    const a = 1 - k01(s, 0.25, 0.35), dx = x * ra(clamp(s * 5));
    p.ellipse(dx, -16, 6, 12, C[0], 0.75 * a); p.disc(dx, -33, 5.5, C[0], 0.75 * a); p.tri(dx - 8, -35, dx, -43, dx + 8, -35, C[1], 0.75 * a);
    p.line(dx - 5, -6, dx - 9, 0, C[0], a); p.line(dx + 5, -6, dx + 9, 0, C[0], a); p.disc(dx + 2, -33, 1, C[2], a);
    const k = ra(k01(s, 0.08, 0.14)), x0 = dx - 22, y0 = -44 + i * 4, x1 = x0 + 46 * k, y1 = y0 + 40 * k;
    if (k > 0) { p.tri(x0, y0, x1, y1, x0 + 46 * k * 0.6, y0 + 40 * k * 0.4, C[2], a); p.line(x0, y0, x1, y1, WHITE, a); p.glow(x1, y1, 14, C[1], 0.7 * a); }
  });
});

export const luotSong = hieuUng('Lướt Sóng', 'Lưỡi sóng cuộn theo đường lướt, bọt trắng tung cao', 0.9, (p, t) => {
  const C = pal('#105078', '#30a8d8', '#c8f4ff'), dau = ra(k01(t, 0, 0.4)) * 96, a = 1 - k01(t, 0.45, 0.4);
  for (let x = -14; x <= dau; x++) {
    const q = clamp((dau - x) / 60), h = (30 * (1 - q) + 4) * a * (0.8 + 0.2 * Math.sin(x * 0.2 - t * 18));
    p.line(x, 0, x, -h, C[0]); p.line(x, -h * 0.35, x, -h, C[1]); p.dot(x, -h, C[2]); p.dot(x, -h - 1, WHITE, q < 0.3 ? a : 0);
  }
  net(p, (u) => [dau - 6 + Math.cos(-2.6 + u * 3.8) * 16, -24 + Math.sin(-2.6 + u * 3.8) * 15], 0, 1, 7, [C[1], C[2], WHITE], a);
  for (let i = 0; i < 4; i++) tia(p, t, i * 0.08, 8 + i * 26, -18, C, { n: 9, seed: 41 + i, v: [40, 130], a: -2, mo: 1.4, g: 420 });
});

export const docTho = hieuUng('Độn Thổ', 'Đất nứt toác, cột nước và đá tảng phun trào', 1.1, (p, t) => {
  const C = pal('#4a3018', '#8a6438', '#d8b078'), N = pal('#105078', '#38b0e0', '#d0f6ff'), h = 62 * ra(k01(t, 0, 0.18)) * (1 - k01(t, 0.3, 0.45));
  if (h > 1) {
    p.poly([[-20, 0], [-9, -h * 0.6], [-4, -h], [2, -h * 0.75], [8, -h * 0.95], [12, -h * 0.5], [20, 0]], N[1]);
    p.poly([[-9, 0], [-3, -h * 0.8], [4, -h * 0.55], [9, 0]], N[2]);
    p.glow(0, -h * 0.5, 34, N[1], 0.6);
  }
  burst(16, 43, (R) => {
    const s = t - R.range(0, 0.06), life = R.range(0.6, 1);
    if (s < 0 || s > life) return;
    const [x, y] = fly(R.range(-14, 14), -3, R.range(-95, 95), R.range(-260, -90), s, 520, 0.5), r = R.range(2, 4.5), g = s * R.range(-12, 12);
    if (y > 0) return;
    la(p, x, y, r + 1, r, g, C[1], C[0]); p.dot(x - 1, y - 1, C[2]);
  });
  tia(p, t, 0.02, 0, -10, N, { n: 26, v: [70, 210], mo: 1.9, g: 420 });
  song(p, t, 0, 0.45, 0, -1, 8, 64, C, { sy: 0.2, th: 8 });
});

export const songKiemPhong = hieuUng('Song Kiếm Phong', 'Hai dải lụa đỏ xoáy thành cơn lốc quanh người', 0.95, (p, t) => {
  const C = pal('#70101c', '#e03848', '#ffb0a0'), V = pal('#8a6210', '#e8c547', '#fff2b0'), k = ra(k01(t, 0, 0.3)), a = 1 - k01(t, 0.6, 0.35);
  for (const [pha, cao, M] of [[0, -8, C], [Math.PI, -26, C], [1.6, -42, V]]) {
    const R = (M === V ? 26 : 38) * k;
    net(p, (u) => { const g = t * 17 + pha - (1 - u) * 4.2; return [Math.cos(g) * R * (0.7 + 0.3 * u), cao + Math.sin(g) * R * 0.3 - u * 6]; }, 0, 1, M === V ? 4 : 7, M, a);
  }
  burst(16, 47, (R) => { const g = R.range(0, TAU) + t * 9, r = R.range(20, 52) * k, y = -((R.range(0, 60) + t * 60) % 60); la(p, Math.cos(g) * r, y + Math.sin(g) * r * 0.25, 3, 1.6, g * 2, C[2], C[1], a); });
  p.glow(0, -22, 40, C[1], 0.35 * a);
});

export const voiTran = hieuUng('Voi Trận', 'Vòi voi nện đất, sóng bụi và đá dăm tràn tới', 1.0, (p, t) => {
  const C = pal('#5a4a3a', '#a08868', '#e8d8b8'), N = pal('#8a1c24', '#e04850', '#ffd877');
  for (let i = 0; i < 3; i++) {
    const t0 = i * 0.16, s = t - t0, x = 14 + i * 34;
    if (s < 0 || s > 0.55) continue;
    const k = s / 0.55;
    for (let j = -3; j <= 3; j++) p.disc(x + j * 7 * (0.5 + ra(k)), -3 - (3 - Math.abs(j)) * 5 * ra(k), (6 - Math.abs(j)) * (1 - k * 0.5), C[j % 2 ? 1 : 0], 0.8 * (1 - k));
    p.ellipse(x, 0, 12 * (1 - k), 3, N[2], 1 - k);
    tia(p, t, t0, x, -3, C, { n: 11, seed: 53 + i, v: [70, 170], mo: 2.2, g: 380 });
    song(p, t, t0, 0.35, x, -2, 6, 34, N, { sy: 0.28, th: 4 });
  }
});

export const nonThan = hieuUng('Nón Thần', 'Nón lá ngọc úp xuống, hào quang và phù văn tỏa ra', 1.0, (p, t) => {
  const C = pal('#10684a', '#3fdc9c', '#d8fff0'), V = pal('#8a7a34', '#e8d890', '#fff8d0'), k = ra(k01(t, 0, 0.22)), a = 1 - k01(t, 0.65, 0.35), y = -76 + k * 56;
  p.tri(2, y + 8, 46, y - 22, 90, y + 8, V[1], a); p.tri(2, y + 8, 46, y - 22, 30, y + 8, V[2], a);
  for (let i = -3; i <= 3; i++) p.line(46, y - 22, 46 + i * 13, y + 8, V[0], a);
  p.line(2, y + 8, 90, y + 8, C[1], a); p.ellipse(46, y + 10, 44, 3, C[0], a);
  p.glow(46, y - 4, 52, C[1], 0.55 * a);
  for (let i = 0; i < 9; i++) { const x = 6 + i * 10; p.line(x, y + 12, x + (i - 4) * 4, y + 12 + 26 * k01(t, 0.2, 0.3), C[2], 0.45 * a); }
  song(p, t, 0.2, 0.55, 46, y + 8, 20, 76, C, { sy: 0.4 });
  tia(p, t, 0.22, 46, -16, C, { n: 22, v: [60, 160], g: 40 });
});

export const gayTran = hieuUng('Gậy Trấn Địa', 'Gậy thần cắm xuống, trận bát quái xoay trên đất', 1.6, (p, t) => {
  const C = pal('#0e5c44', '#38d898', '#d0ffec'), k = ra(k01(t, 0, 0.3)), a = 1 - k01(t, 1.2, 0.4), R = 46 * k;
  const d = (g, r) => [30 + Math.cos(g) * r, -2 + Math.sin(g) * r * 0.26];
  for (const r of [R, R * 0.72]) { let q = d(0, r); for (let g = 0.08; g <= TAU + 0.1; g += 0.08) { const n = d(g, r); p.line(q[0], q[1], n[0], n[1], C[1], a); q = n; } }
  for (let i = 0; i < 8; i++) {
    const g = (i / 8) * TAU + t * 1.5, [x, y] = d(g, R * 0.86);
    for (let v = 0; v < 3; v++) { const gap = (i >> v) & 1; p.line(x - 4, y - 2 + v * 2, x - (gap ? 1 : 0), y - 2 + v * 2, C[2], a); p.line(x + (gap ? 1 : 0), y - 2 + v * 2, x + 4, y - 2 + v * 2, C[2], a); }
  }
  const gy = -110 + ra(k01(t, 0, 0.16)) * 108;
  p.rect(28, gy - 52, 4, 52, C[0], a); p.rect(29, gy - 52, 2, 52, C[2], a); p.disc(30, gy - 56, 5, C[1], a); p.glow(30, gy - 56, 16, C[2], 0.8 * a);
  chop(p, t, 0.15, 30, -4, 22, C);
  burst(12, 59, (r) => { const s = (t + r.range(0, 0.7)) % 0.7, x = 30 + r.range(-R, R); p.line(x, -s * 50, x, -s * 50 - 7, C[2], a * (1 - s / 0.7) * k); });
});

export const muaHat = hieuUng('Mưa Hạt', 'Hạt dưa rải theo cầu vồng, mầm non bật lên', 1.4, (p, t) => {
  const C = pal('#1c5a24', '#58b83c', '#c8f888'), H = pal('#4a1810', '#e04858', '#ffb0a8');
  for (let i = 0; i < 6; i++) {
    const t0 = i * 0.05, s = t - t0, dich = 22 + i * 15, u = s / 0.42;
    if (s < 0) continue;
    if (u < 1) { const x = 8 + (dich - 8) * u, y = -28 * (1 - u) - Math.sin(u * Math.PI) * 42; la(p, x, y, 4, 2.6, u * 14, H[0], H[1]); p.glow(x, y, 8, H[1], 0.45); continue; }
    const k = ra(clamp((s - 0.42) / 0.25)), a = 1 - k01(t, 1.05, 0.35), h = 13 * k;
    p.line(dich, 0, dich + Math.sin(i * 2) * 2, -h, C[1], a); p.line(dich + 1, 0, dich + 1 + Math.sin(i * 2) * 2, -h, C[0], a);
    for (const d of [-1, 1]) la(p, dich + d * 4 * k, -h - 1, 4.5 * k, 2.4 * k, d > 0 ? -0.5 : Math.PI + 0.5, C[2], C[1], a);
    p.glow(dich, -h, 10, C[2], 0.4 * a);
    tia(p, t, t0 + 0.42, dich, -3, C, { n: 5, seed: 61 + i, v: [30, 80], mo: 2, song: 0.35 });
  }
});

export const duaLan = hieuUng('Dưa Lăn', 'Dưa hấu nổ tung, múi đỏ hạt đen văng khắp nơi', 1.1, (p, t) => {
  const V = pal('#1c5a22', '#38963c', '#a8e870'), D = pal('#8a1424', '#f04058', '#ffb0b0');
  chop(p, t, 0, 0, -18, 24, D);
  burst(9, 67, (R) => {
    const s = t, life = R.range(0.75, 1.05);
    if (s > life) return;
    const [x, y] = fly(0, -18, R.range(-150, 150), R.range(-230, -40), s, 430, 0.9), g = s * R.range(-10, 10), r = R.range(6, 10), al = 1 - k01(s, life - 0.25, 0.25);
    if (y > 0) return;
    for (let q = 0; q <= Math.PI; q += 0.07) { const ca = Math.cos(q + g), sa = Math.sin(q + g); p.line(x, y, x + ca * r, y + sa * r, D[1], al); p.line(x + ca * r, y + sa * r, x + ca * (r + 2), y + sa * (r + 2), V[1], al); p.dot(x + ca * (r - 0.5), y + sa * (r - 0.5), V[2], al); }
    p.dot(x + Math.cos(g + 1) * r * 0.5, y + Math.sin(g + 1) * r * 0.5, V[0], al); p.dot(x + Math.cos(g + 2.2) * r * 0.5, y + Math.sin(g + 2.2) * r * 0.5, V[0], al);
  });
  tia(p, t, 0, 0, -18, D, { n: 34, v: [70, 200], g: 320 });
  song(p, t, 0, 0.4, 0, -18, 10, 54, D);
});

export const riuCui = hieuUng('Rìu Đốn Củi', 'Rìu xoáy chém, dăm gỗ và lá đa bay tứ tung', 0.85, (p, t) => {
  const G = pal('#5a3410', '#b07830', '#f0d090'), L = pal('#1c5424', '#4c9a3c', '#a8e068'), q = t * 26, a = 1 - k01(t, 0.35, 0.3);
  for (let i = 0; i < 3; i++) for (let g = 0; g < 1.5; g += 0.03) { const x = q + i * 2.09 - g, r = 27; p.dot(8 + Math.cos(x) * r, -24 + Math.sin(x) * r, G[2], a * (1 - g / 1.5)); p.dot(8 + Math.cos(x) * (r - 3), -24 + Math.sin(x) * (r - 3), L[1], a * (1 - g / 1.5)); }
  const cx = 8 + Math.cos(q) * 18, cy = -24 + Math.sin(q) * 18;
  p.line(8, -24, cx, cy, G[1], a); p.poly([[cx, cy], [cx + Math.cos(q + 1) * 11, cy + Math.sin(q + 1) * 11], [cx + Math.cos(q) * 10, cy + Math.sin(q) * 10], [cx + Math.cos(q - 0.5) * 7, cy + Math.sin(q - 0.5) * 7]], G[2], a);
  chop(p, t, 0, 14, -24, 14, G);
  burst(20, 71, (R) => {
    const s = t - R.range(0, 0.2), life = R.range(0.4, 0.65);
    if (s < 0 || s > life) return;
    const go = R.chance(0.45), [x, y] = fly(8, -24, R.range(-160, 160), R.range(-170, 60), s, go ? 320 : 120, 2.2), al = 1 - s / life;
    la(p, x, y, go ? 3.5 : 4.5, go ? 1.2 : 2.4, s * R.range(-16, 16), go ? G[1] : L[1], go ? G[0] : L[2], Math.min(1, al * 2));
  });
});

export const gocDa = hieuUng('Gốc Đa', 'Rễ đa trồi lên quấn chặt, tán lá và trăng non hiện ra', 1.8, (p, t) => {
  const G = pal('#2c1c0c', '#6a4a28', '#b08850'), L = pal('#14401c', '#38843a', '#98d860'), k = ra(k01(t, 0, 0.4)), a = 1 - k01(t, 1.35, 0.45);
  p.poly([[-10, 0], [-4, -58 * k], [5, -58 * k], [11, 0]], G[1], a); p.line(-3, 0, -1, -54 * k, G[2], a); p.line(4, 0, 2, -50 * k, G[0], a);
  for (const d of [-72, -46, -24, 24, 46, 72]) net(p, (u) => [d * u, -Math.sin(u * Math.PI) * 14 - (u > 0.8 ? (u - 0.8) * 60 : 0)], 0, k01(t, 0.08, 0.35), 6, G, a);
  burst(26, 73, (R) => { const x = R.range(-34, 34), y = -70 + R.range(-18, 16) + Math.abs(x) * 0.25, r = R.range(5, 10) * ra(k01(t, 0.15 + R.range(0, 0.2), 0.3)); if (r > 0.5) { p.disc(x, y, r, L[0], a); p.disc(x - 1.5, y - 2, r * 0.7, L[1], a); p.disc(x - 3, y - 3.5, r * 0.3, L[2], a); } });
  for (const d of [-22, 16, 28]) p.line(d, -62, d + Math.sin(t * 3 + d), -36, G[1], a * k);
  p.disc(42, -96, 8, pal('#fff0b0')[0], a * k); p.disc(46, -99, 7, L[0], a * k); p.glow(40, -95, 24, pal('#ffe880')[0], 0.5 * a * k);
  burst(14, 79, (R) => { const y = -60 + ((R.range(0, 60) + t * R.range(18, 40)) % 60), x = R.range(-48, 48) + Math.sin(t * 3 + R.range(0, 6)) * 7; la(p, x, y, 3.2, 1.8, t * 4 + R.range(0, 6), L[2], L[1], a * k); });
  song(p, t, 0.1, 0.6, 0, -1, 10, 82, L, { sy: 0.18, th: 5 });
});
