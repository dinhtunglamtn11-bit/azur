// BỘ 7 · LẠC HỒNG (truyền thuyết Việt Nam): 14 thẻ của bản mở rộng.
import { rnd, px, rect, paint, ell, poly, line, stroke, checker, sprite, trang, mat, maHong, lapLanh, may, the } from '../the-but.js';
import { MAU_BO, DA, VANG, VANG_SANG, hai, beTen, troi, hao, dat, nui, thong, cayTron, bien, roi, chamSang, vong, tayVe, kiem, gay, lua, quaCau, chibi } from './the-ve-chung.js';

const K = MAU_BO.viet, DONG = '#c88838', DONG_SANG = '#f0c868', DONG_TOI = '#7c4c18';
// mặt trống đồng: ngôi sao giữa, các vành và chim bay quanh
export const matTrong = (base, x, y, rx, ry, chim = true) => {
  sprite(base, '#2c1404', () => ell(x, y, rx, ry, DONG));
  for (const [k, c] of [[.92, DONG_SANG], [.74, DONG_TOI], [.56, DONG_SANG], [.34, DONG_TOI]]) vong(x, y, rx * k, ry * k, c, .03);
  if (chim) for (let a = 0; a < 6.2; a += .785) { const cx = x + Math.cos(a) * rx * .65, cy = y + Math.sin(a) * ry * .65; px(cx, cy, '#fff0b8'); px(cx + 1, cy, '#fff0b8'); px(cx - 1, cy - 1, '#fff0b8'); }
  for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4; line(x, y, x + Math.cos(a) * rx * .3, y + Math.sin(a) * ry * .3, '#fff0b8'); } ell(x, y, 1.6, 1.4, '#ffffff');
};
// chim Lạc: mỏ dài, đuôi dài, cánh giương
export const chimLac = (base, x, y, k = 1, c = '#e8b048', s = 1, toi = '#5a2c08') => {
  sprite(base, toi, () => {
    stroke([x - s * 7 * k, y + 1 * k], [x, y - 1 * k], [x + s * 7 * k, y - 4 * k], (t) => (2.4 - Math.abs(t - .45) * 3) * k + .5, c);
    line(x + s * 8 * k, y - 5 * k, x + s * 15 * k, y - 6 * k, c); line(x + s * 8 * k, y - 4 * k, x + s * 14 * k, y - 5 * k, '#fff0b8');
    stroke([x + s * 6 * k, y - 5 * k], [x + s * 2 * k, y - 10 * k], [x - s * 2 * k, y - 9 * k], (t) => 1.2 * k * (1 - t) + .4, c);
    poly([[x - s * 2 * k, y - 1 * k], [x + s * 3 * k, y - 1 * k], [x - s * 3 * k, y - 13 * k], [x - s * 9 * k, y - 14 * k]], c);
    for (const d of [0, 2, 4]) line(x - s * 6 * k, y + (d / 2) * k, x - s * 17 * k, y + (d + 1) * k, c);
  });
  px(x + s * 7 * k, y - 5 * k, '#ffffff'); for (let i = 0; i < 3; i++) line(x - s * (1 + i * 2) * k, y - 3 * k, x - s * (5 + i * 1.6) * k, y - 12 * k, '#fff0b8');
};
// mũ lông chim của người Lạc Việt
const muLong = (base, x, y, c = ['#ffffff', '#e8483c', '#f0c050']) => { for (let i = -4; i <= 4; i++) sprite(base, '#3a1808', () => stroke([x + i * 2, y], [x + i * 3.4, y - 7], [x + i * 4.2, y - 12 + Math.abs(i) * .9], (t) => 1.5 * (1 - t * .5), c[Math.abs(i) % 3])); sprite(base, '#3a1808', () => rect(x - 9, y - 1, 19, 3, VANG)); };
const vay = (x, y, r, c, hi) => { for (let a = -2.6; a < -.5; a += .5) { ell(x + Math.cos(a) * r, y + Math.sin(a) * r, 2.2, 2, c); px(x + Math.cos(a) * r, y + Math.sin(a) * r - 1, hi); } };
// rồng con ngộ nghĩnh
const rongCon = (base, x, y, k = 1, c = '#3cb878', bung = '#ffe8a0', sung = '#ffd040') => {
  sprite(base, '#0c3420', () => stroke([x - 4 * k, y + 14 * k], [x - 22 * k, y + 18 * k], [x - 16 * k, y - 2 * k], (t) => (6 - t * 5) * k, c));
  sprite(base, '#0c3420', () => { ell(x, y + 10 * k, 10 * k, 11 * k, c); }); ell(x + 1 * k, y + 12 * k, 6 * k, 8 * k, bung); for (let j = 6; j < 19; j += 3) line(x - 3 * k, y + j * k, x + 5 * k, y + j * k, '#e0b860');
  hai((s) => sprite(base, '#0c3420', () => ell(x + s * 7 * k, y + 20 * k, 4 * k, 2.6 * k, c)));
  hai((s) => sprite(base, '#5a3408', () => { stroke([x + s * 5 * k, y - 11 * k], [x + s * 8 * k, y - 17 * k], [x + s * 13 * k, y - 19 * k], (t) => 1.6 * k * (1 - t) + .5, sung); line(x + s * 8 * k, y - 16 * k, x + s * 7 * k, y - 21 * k, sung); }));
  sprite(base, '#0c3420', () => { ell(x, y - 3 * k, 12 * k, 10 * k, c); ell(x, y + 2 * k, 8 * k, 5.4 * k, '#68d89c'); });
  hai((s) => { mat(x + s * 5.4 * k, y - 5 * k, 2.6 * k, '#1c1014'); px(x + s * 2.4 * k, y + 1 * k, '#0c3420'); maHong(x + s * 9 * k, y); sprite(base, '#0c3420', () => stroke([x + s * 7 * k, y + 1 * k], [x + s * 15 * k, y + 2 * k], [x + s * 17 * k, y - 4 * k], () => .7, VANG)); });
  line(x - 4 * k, y + 5 * k, x, y + 6 * k, '#0c3420'); line(x, y + 6 * k, x + 4 * k, y + 5 * k, '#0c3420');
  for (const i of [-1, 0, 1]) sprite(base, '#8c2010', () => poly([[x + i * 4 * k - 2, y - 12 * k], [x + i * 4 * k + 2, y - 12 * k], [x + i * 4 * k, y - 17 * k]], '#ff7038'));
};

/* ---------- 5 sao ---------- */
the('Lạc Long Quân', () => {
  const base = troi(7101, 'bien', 26);
  hao(32, 24, 5, '#186c90', '#58c8d0', '#ffe890'); matTrong(base, 32, 23, 24, 21);
  // rồng lớn cuộn phía sau
  sprite(base, '#0c3420', () => { stroke([4, 60], [-4, 20], [22, 7], (t) => 5.4 - t * 1.4, '#2c9868'); stroke([60, 60], [70, 24], [46, 8], (t) => 5 - t * 1.6, '#2c9868'); });
  for (let i = 0; i < 9; i++) { px(4 + i * .7, 52 - i * 5, '#a8f0c8'); px(60 - i * .4, 52 - i * 5, '#a8f0c8'); }
  bien(54, '#0c3c60', '#58b8d0');
  chibi(base, { kieu: 'robe', ao: '#1c7868', ao2: '#ffe8b0', dai: VANG, choang: '#c83c24', toc: 'dai', mauToc: '#241c24', mauMat: '#0c3c34', kieuMat: 'gian', mieng: 'thang' });
  muLong(base, 32, 15); hai((s) => { vay(32 + s * 9, 40, 4, DONG, VANG_SANG); });
  hai((s) => tayVe(base, [32 + s * 9, 39], [32 + s * 18, 42], [32 + s * 16, 49], '#1c7868'));
  quaCau(base, 48, 50, 4.4, '#ffe068', '#fff8c0'); gay(base, 14, 62, 16, 34, '#58e0c0', DONG);
  chamSang(18, '#fff0a0', '#ffffff', 4, 46); lapLanh([[8, 8], [56, 10], [32, 3], [5, 34], [59, 40]], '#ffe890', true);
  beTen(K, 'Lạc Long', 'Quân');
});
the('Gióng Phù Đổng', () => {
  const base = troi(7102, 'hoanghon', 18);
  hao(32, 24, 5, '#a03c40', '#ffb060', '#fff0a0'); nui(8, 60, 22, 30, '#4c2848', '#a85c70'); nui(58, 60, 22, 26, '#4c2848', '#a85c70'); dat('#5c3c24', '#a87040', 60);
  for (const x of [5, 11, 54, 60]) { sprite(base, '#143c14', () => stroke([x, 62], [x + 1, 34], [x + (x < 32 ? 5 : -5), 14], () => 1.3, '#58a838')); for (let y = 24; y < 58; y += 8) px(x, y, '#143c14'); sprite(base, '#143c14', () => poly([[x, 20], [x + (x < 32 ? 9 : -9), 15], [x + (x < 32 ? 4 : -4), 23]], '#78c848')); }
  // ngựa sắt phun lửa
  sprite(base, '#181c28', () => { ell(30, 52, 17, 8.4, '#7c88a0'); for (const x of [17, 24, 36, 43]) rect(x, 56, 4, 9, '#68748c'); poly([[41, 50], [46, 34], [53, 33], [52, 44], [47, 54]], '#7c88a0'); poly([[48, 32], [60, 36], [59, 42], [49, 42]], '#8c98b0'); poly([[47, 34], [48, 27], [52, 33]], '#8c98b0'); });
  line(20, 47, 38, 46, '#c0ccdc'); mat(53, 37, 1.5, '#ff5020'); stroke([13, 48], [6, 50], [7, 60], (t) => 2 - t, '#3c4458'); lua(base, 60, 50, 3.4); lua(base, 57, 45, 2.6);
  sprite(base, '#5a1c10', () => { rect(22, 45, 15, 5, '#c83828'); }); line(22, 47, 36, 47, VANG);
  chibi(base, { x: 28, y: 22, kieu: 'giap', ao: '#8c98b0', dai: VANG, toc: 'bui', mauToc: '#1c1418', kieuMat: 'gian', mieng: 'mo' });
  rect(19, 15, 19, 3, '#e03c28'); px(28, 16, VANG);
  // roi sắt giơ cao
  tayVe(base, [37, 35], [46, 30], [48, 20], '#8c98b0'); sprite(base, '#181c28', () => { stroke([46, 26], [51, 14], [57, 3], () => 1.7, '#b8c4d8'); }); for (let i = 0; i < 4; i++) line(49 + i * 2, 18 - i * 4, 52 + i * 2, 17 - i * 4, '#4c5870');
  chamSang(16, '#ffd060', '#ff8030', 4, 50); lapLanh([[57, 4], [8, 8], [32, 4]], '#fff0a0', true); beTen(K, 'Gióng', 'Phù Đổng');
});

/* ---------- 4 sao ---------- */
the('Trống Đồng Gọi Chim', () => {
  const base = troi(7103, 'vang', 14); hao(32, 28, 4, '#c87818', '#ffe890'); nui(10, 62, 20, 18, '#8c4c14', '#e0a040'); nui(56, 62, 22, 22, '#8c4c14', '#e0a040'); dat('#6c3410', '#c87c30', 60);
  chimLac(base, 16, 20, .8, '#c84c28', 1); chimLac(base, 47, 14, .75, '#c84c28', -1);
  sprite(base, '#2c1404', () => { poly([[14, 40], [50, 40], [45, 50], [47, 56], [52, 64], [12, 64], [17, 56], [19, 50]], '#a86c24'); });
  for (const y of [51, 55, 60]) line(18, y, 46, y, DONG_SANG); for (let x = 16; x < 50; x += 5) { px(x, 58, '#fff0b8'); px(x + 2, 62, DONG_TOI); }
  hai((s) => sprite(base, '#2c1404', () => stroke([32 + s * 15, 44], [32 + s * 24, 46], [32 + s * 15, 53], () => 1.2, DONG)));
  matTrong(base, 32, 39, 20, 9); for (const r of [24, 29]) for (let a = -2.6; a <= -.5; a += .1) px(32 + Math.cos(a) * r, 40 + Math.sin(a) * r * .7, '#fff4c0');
  hai((s) => { sprite(base, '#3a1808', () => { line(32 + s * 8, 36, 32 + s * 17, 22, '#8c4818'); line(32 + s * 8 + 1, 36, 32 + s * 17 + 1, 22, '#b86828'); ell(32 + s * 8, 36, 2.6, 2.4, '#e83828'); }); });
  lapLanh([[32, 8], [6, 40], [58, 42]], '#ffffff', true); beTen(K, 'Trống Đồng', 'Gọi Chim');
});
the('Bọc Trăm Trứng', () => {
  const base = troi(7104, 'hong', 18); hao(32, 34, 4, '#d86888', '#ffe8c0'); may(8, 50, 12, '#f8c0c8', '#fff0ec'); may(56, 46, 13, '#f8c0c8', '#fff0ec'); may(32, 62, 18, '#f0a8b8', '#ffe8e4');
  // bọc lụa mở ra, trứng xếp đầy
  sprite(base, '#5a1420', () => { poly([[6, 44], [16, 34], [48, 34], [58, 44], [54, 60], [40, 66], [24, 66], [10, 60]], '#d83c48'); poly([[6, 44], [2, 32], [14, 36]], '#f06068'); poly([[58, 44], [62, 32], [50, 36]], '#f06068'); });
  for (const [x, y, c] of [[20, 40, '#fff4d8'], [31, 38, '#d8f8e8'], [43, 40, '#fff4d8'], [14, 47, '#ffe0c0'], [26, 47, '#fff4d8'], [38, 47, '#ffe8b0'], [49, 47, '#d8f8e8'], [32, 29, '#ffe8b0'], [23, 32, '#d8ecff'], [41, 32, '#ffe0e8']]) { sprite(base, '#8c5030', () => ell(x, y, 5.4, 6.6, c)); ell(x - 1.6, y - 2.4, 1.6, 2, '#ffffff'); px(x + 2, y + 2, '#e0a870'); px(x - 1, y + 3, '#e0a870'); }
  sprite(base, '#5a1420', () => poly([[9, 52], [22, 49], [32, 54], [42, 49], [55, 52], [52, 61], [40, 66], [24, 66], [12, 61]], '#e85058')); for (let i = 0; i < 5; i++) { line(14 + i * 9, 55, 16 + i * 8, 62, '#ff8c88'); } for (const [x, y] of [[20, 58], [32, 60], [44, 58]]) { px(x, y, VANG); px(x + 1, y, VANG); px(x, y + 1, VANG); }
  chimLac(base, 15, 15, .6, '#fff0c0', 1, '#a85868'); chimLac(base, 50, 11, .5, '#fff0c0', -1, '#a85868');
  lapLanh([[32, 18], [8, 24], [56, 24], [31, 8]], '#ffffff', true); beTen(K, 'Bọc Trăm', 'Trứng');
});
the('Nỏ Thần Liên Châu', () => {
  const base = troi(7105, 'ngoc', 16); hao(32, 34, 4, '#0c8478', '#a8f8d8');
  // thành Cổ Loa xoáy ốc phía xa
  for (const [w, y, c] of [[30, 60, '#5c4c34'], [22, 53, '#6c5c40'], [14, 46, '#7c6c4c']]) { sprite(base, '#241c10', () => rect(32 - w, y, w * 2, 8, c)); for (let x = 32 - w; x < 32 + w; x += 5) rect(x, y - 2, 3, 2, c); line(32 - w, y + 1, 32 + w, y + 1, '#b0a070'); }
  // nỏ lớn, móng rùa phát sáng
  sprite(base, '#2c1404', () => { stroke([5, 30], [32, 8], [59, 30], (t) => 2.6 - Math.abs(t - .5) * 2, '#a85c28'); rect(29, 14, 7, 42, '#8c4818'); });
  line(5, 30, 32, 40, '#fff4d8'); line(59, 30, 32, 40, '#fff4d8'); line(30, 16, 30, 54, '#c88040');
  for (const dx of [-8, -4, 0, 4, 8]) { sprite(base, '#24140c', () => line(32 + dx * .4, 40, 32 + dx * 1.6, 5 + Math.abs(dx) * .5, '#f0e0b0')); poly([[32 + dx * 1.6 - 2, 7 + Math.abs(dx) * .5], [32 + dx * 1.6, 1 + Math.abs(dx) * .5], [32 + dx * 1.6 + 2, 7 + Math.abs(dx) * .5]], '#d8e8f8'); }
  quaCau(base, 32, 44, 4.6, '#48f0b0', '#d8fff0', '#0c4c3c'); sprite(base, '#2c1404', () => { ell(32, 58, 4, 3, VANG); });
  // rùa vàng nhỏ ở chân nỏ
  sprite(base, '#5a3408', () => { ell(12, 58, 8, 5, '#d8a830'); ell(21, 56, 3, 2.6, '#f0d060'); rect(6, 61, 3, 3, '#f0d060'); rect(15, 61, 3, 3, '#f0d060'); }); px(22, 55, '#24140c'); line(8, 56, 16, 56, '#8c6010'); line(12, 54, 12, 61, '#8c6010');
  chamSang(18, '#a8ffe0', '#ffffff', 4, 44); lapLanh([[8, 12], [56, 12], [54, 44]], '#e8fff4', true); beTen(K, 'Nỏ Thần', 'Liên Châu');
});

/* ---------- 3 sao ---------- */
the('Sơn Tinh', () => {
  const base = troi(7106, 'binhminh', 12); hao(32, 24, 3, '#c89090', '#ffe0b0'); nui(12, 62, 24, 46, '#3c6c50', '#a8d890'); nui(54, 62, 24, 52, '#34604c', '#98d088'); nui(32, 62, 20, 30, '#4c8058', '#b8e098'); thong(8, 62, 16, '#1c4c34', '#58a068'); thong(57, 62, 18, '#1c4c34', '#58a068'); dat('#5c4028', '#98683c', 61);
  chibi(base, { kieu: 'tunic', ao: '#8c5c2c', ao2: '#ffe0a0', dai: '#3c8c48', choang: '#2c6c3c', toc: 'xoan', mauToc: '#4c2c18', mieng: 'thang', kieuMat: 'gian' });
  sprite(base, '#24140c', () => { poly([[22, 27], [42, 27], [40, 36], [32, 41], [24, 36]], '#5c3820'); }); line(29, 31, 35, 31, '#8a3830'); // râu
  rect(22, 14, 21, 3, '#3c8c48'); for (const x of [24, 32, 40]) { ell(x, 13, 2.4, 2, '#78c850'); px(x, 13, '#e83c28'); }
  // tay bê cả ngọn núi
  hai((s) => tayVe(base, [32 + s * 9, 37], [32 + s * 21, 34], [32 + s * 15, 50], '#8c5c2c', DA, 3));
  sprite(base, '#1c2c20', () => { poly([[13, 62], [20, 50], [26, 54], [33, 45], [40, 53], [45, 49], [52, 62]], '#7c8c80'); }); poly([[33, 45], [29, 50], [33, 52], [37, 50]], '#ffffff'); line(20, 51, 16, 58, '#b0c0b0'); line(45, 50, 49, 58, '#b0c0b0'); thong(24, 61, 8, '#1c4c34', '#58a068'); thong(43, 61, 8, '#1c4c34', '#58a068');
  chamSang(8, '#ffffff', '#ffe8b0', 4, 30); beTen(K, 'Sơn', 'Tinh');
});
the('Chú Cuội Cây Đa', () => {
  const base = troi(7107, 'khuya', 30); hao(32, 26, 3, '#4c4888', '#fff0b0'); trang(36, 28, 25, '#fff4c0', '#c8b070'); ell(24, 18, 4, 3, '#f0dc98'); ell(48, 40, 4, 3, '#f0dc98'); ell(50, 20, 2.4, 2, '#f0dc98');
  // cây đa rễ buông
  sprite(base, '#1c1008', () => { stroke([14, 64], [12, 44], [16, 22], (t) => 4.6 - t * 1.6, '#7c5030'); stroke([15, 34], [22, 26], [27, 16], (t) => 2 - t, '#7c5030'); });
  for (const [x, y, r] of [[10, 14, 10], [22, 9, 10], [5, 24, 7], [30, 15, 7]]) { sprite(base, '#0c2c14', () => ell(x, y, r, r * .75, '#3c8c3c')); ell(x - 2, y - 2, r * .5, r * .3, '#78c850'); }
  for (const x of [4, 8, 20, 25]) line(x, 24, x + 1, 38 + (x % 5) * 2, '#a8784c');
  may(50, 62, 15, '#8888c0', '#d8d8ff'); may(14, 65, 14, '#8888c0', '#d8d8ff');
  chibi(base, { x: 40, y: 34, kieu: 'tunic', ao: '#8c4c28', ao2: '#ffe0b0', dai: '#d8a838', toc: 'bui', mauToc: '#1c1418', kieuMat: 'cuoi' });
  sprite(base, '#143c14', () => { ell(56, 50, 5.4, 4, '#58b848'); }); line(52, 50, 60, 50, '#a8f078'); tayVe(base, [49, 46], [53, 50], [54, 53], '#8c4c28');
  lapLanh([[56, 47], [8, 44], [60, 8]], '#e8ffc0', true); beTen(K, 'Chú Cuội', 'Cây Đa');
});
the('Thủy Tinh Dâng Nước', () => {
  const base = troi(7108, 'dem', 10); hao(32, 22, 3, '#284c98', '#80c0f0'); for (let i = 0; i < 26; i++) { const x = rnd() * 62, y = rnd() * 44; line(x, y, x - 2, y + 5, '#88b0e0'); }
  sprite(base, '#ffffff', () => { line(9, 4, 14, 14, '#fff8a0'); line(14, 14, 10, 15, '#fff8a0'); line(10, 15, 16, 26, '#fff8a0'); });
  // sóng lớn cuộn hai bên
  sprite(base, '#082448', () => { poly([[0, 66], [0, 26], [8, 18], [18, 20], [22, 28], [15, 27], [12, 34], [18, 48], [30, 58], [30, 66]], '#2878c0'); poly([[64, 66], [64, 30], [56, 20], [46, 21], [42, 29], [50, 28], [53, 36], [46, 48], [34, 58], [34, 66]], '#2878c0'); });
  hai((s) => { stroke([32 + s * 31, 32], [32 + s * 24, 16], [32 + s * 12, 25], () => 1.3, '#e8f8ff'); stroke([32 + s * 29, 46], [32 + s * 22, 36], [32 + s * 16, 46], () => .8, '#80d0f8'); ell(32 + s * 12, 27, 2, 2, '#ffffff'); ell(32 + s * 17, 29, 1.4, 1.4, '#ffffff'); });
  chibi(base, { y: 25, kieu: 'robe', ao: '#1c4c9c', ao2: '#a8f0ff', dai: '#58d8e8', toc: 'dai', mauToc: '#2c98b8', da: '#c8f0f0', mauMat: '#0c3c78', kieuMat: 'gian', mieng: 'mo' });
  sprite(base, '#082448', () => { poly([[23, 15], [25, 5], [29, 11], [32, 3], [35, 11], [39, 5], [41, 15]], '#58e0e8'); }); px(32, 8, '#ffffff'); hai((s) => sprite(base, '#082448', () => poly([[32 + s * 10, 24], [32 + s * 16, 20], [32 + s * 15, 29]], '#58c8d8')));
  gay(base, 47, 60, 47, 28, '#80f0ff', '#d8a838'); sprite(base, '#5a3408', () => { line(43, 27, 43, 19, VANG); line(51, 27, 51, 19, VANG); line(43, 27, 51, 27, VANG); }); tayVe(base, [41, 37], [46, 40], [47, 44], '#1c4c9c', '#c8f0f0');
  bien(58, '#1858a0', '#a8e8ff'); lapLanh([[16, 12], [56, 10]], '#ffffff', true); beTen(K, 'Thủy Tinh', 'Dâng Nước');
});
the('Từ Thức Lạc Cõi Tiên', () => {
  const base = troi(7109, 'tim', 20); hao(32, 22, 3, '#7c4898', '#ffc8f0');
  // cửa động đá mở ra cõi sáng
  sprite(base, '#140820', () => poly([[0, 66], [0, 4], [12, 0], [52, 0], [64, 6], [64, 66]], '#3c2c54')); sprite(base, '#fff0ff', () => { ell(33, 34, 19, 26, '#ffd8f0'); }); ell(33, 38, 15, 20, '#fff4d0'); trang(33, 24, 8, '#ffffff', '#ffe0a0');
  for (const [x, y] of [[6, 14], [58, 20], [5, 40], [59, 46], [10, 4], [50, 5]]) sprite(base, '#140820', () => poly([[x - 5, y], [x + 5, y], [x, y + 11]], '#5c4878'));
  nui(26, 58, 8, 13, '#d898c0', '#fff0f8'); nui(42, 58, 9, 17, '#c888b8', '#fff0f8'); may(22, 60, 9, '#ffe8f8', '#ffffff'); may(46, 62, 10, '#ffe8f8', '#ffffff');
  chibi(base, { x: 25, y: 35, kieu: 'robe', ao: '#4868a8', ao2: '#f0f4ff', dai: '#8c5c38', toc: 'bui', mauToc: '#1c1418', mieng: 'mo' }); sprite(base, '#0c0814', () => { poly([[15, 28], [19, 21], [31, 21], [35, 28]], '#241c2c'); hai((s) => line(25 + s * 9, 27, 25 + s * 15, 25, '#241c2c')); });
  // cành đào tiên và cánh hoa
  sprite(base, '#3c1c18', () => stroke([64, 18], [52, 20], [44, 30], (t) => 2 - t, '#7c4838')); for (const [x, y] of [[58, 18], [52, 21], [48, 25], [44, 30], [55, 24], [50, 17]]) { ell(x, y, 2.6, 2.4, '#ff98c0'); px(x, y, '#ffe060'); } roi(18, '#ffb0d0', '#ffffff', 8, 60);
  lapLanh([[33, 10], [14, 52], [52, 52]], '#ffffff', true); beTen(K, 'Từ Thức', 'Lạc Tiên');
});
the('Rồng Con', () => {
  const base = troi(7110, 'bien', 16); hao(32, 28, 3, '#1c7c90', '#a8f0d8'); bien(54, '#10486c', '#68d0d8'); may(8, 56, 11, '#d8f4f0', '#ffffff'); may(56, 58, 12, '#d8f4f0', '#ffffff');
  sprite(base, '#8c5030', () => { poly([[10, 64], [12, 53], [18, 57], [24, 51], [32, 57], [40, 51], [46, 57], [52, 53], [54, 64], [44, 68], [20, 68]], '#fff0d0'); }); px(18, 61, '#e0a870'); px(40, 62, '#e0a870'); px(30, 64, '#e0a870');
  rongCon(base, 32, 32, 1.15); sprite(base, '#8c5030', () => poly([[22, 18], [27, 11], [32, 14], [37, 10], [42, 18], [32, 21]], '#fff0d0'));
  chamSang(14, '#d8fff0', '#ffffff', 4, 46); lapLanh([[8, 14], [56, 16], [54, 36]], '#ffffff', true); beTen(K, 'Rồng', 'Con');
});

/* ---------- 1 và 2 sao ---------- */
the('Khánh Đá Điểm Canh', () => {
  const base = troi(7111, 'dem', 34); trang(50, 12, 7, '#fff0c0', '#50608c'); nui(12, 60, 26, 20, '#1c2850', '#4c6098'); dat('#2c3048', '#606c94', 60);
  sprite(base, '#1c0c04', () => { rect(8, 14, 4, 50, '#a03c20'); rect(52, 14, 4, 50, '#a03c20'); poly([[2, 14], [6, 8], [58, 8], [62, 14], [58, 17], [6, 17]], '#c84c28'); }); line(6, 10, 58, 10, VANG); line(24, 17, 26, 27, '#d8b060'); line(40, 17, 38, 27, '#d8b060');
  sprite(base, '#1c2430', () => { poly([[12, 40], [18, 30], [32, 25], [46, 30], [52, 40], [44, 42], [32, 38], [20, 42]], '#7c98a0'); }); line(18, 31, 32, 26, '#c8e0e0'); line(32, 26, 46, 31, '#c8e0e0'); ell(32, 32, 3, 2.6, '#a8c8c8'); for (const x of [22, 42]) vong(x, 35, 2.6, 2.2, '#a8c8c8', .3);
  sprite(base, '#2c1404', () => { line(38, 58, 46, 44, '#a86c34'); line(39, 58, 47, 44, '#c88848'); ell(47, 43, 3, 3, '#e84c30'); }); for (const r of [12, 17, 22]) for (let a = .5; a <= 2.6; a += .14) px(32 + Math.cos(a) * r * 1.2, 36 + Math.sin(a) * r, r === 17 ? '#ffe890' : '#a8d0f0');
  sprite(base, '#1c1008', () => { rect(14, 54, 8, 9, '#c88848'); }); line(14, 56, 21, 56, '#7c4818'); lapLanh([[20, 48], [44, 50]], '#fff4c0', true); beTen(K, 'Khánh Đá', 'Điểm Canh');
});
the('Bánh Chưng Lang Liêu', () => {
  const base = troi(7112, 'do', 8); ell(32, 30, 27, 25, '#e88030'); ell(32, 30, 22, 20, '#ffc050'); for (const [x, y] of [[8, 10], [54, 8], [5, 30], [58, 32]]) { sprite(base, '#5a1420', () => stroke([x, 0], [x + 2, y * .6], [x, y], () => .8, '#7c3820')); for (const [a, b] of [[0, 0], [3, -4], [-3, -6]]) { ell(x + a, y + b, 2.4, 2.2, '#ff90b0'); px(x + a, y + b, '#ffe860'); } }
  // nồi bánh, mâm
  sprite(base, '#2c1404', () => ell(32, 60, 27, 7, '#a83820')); ell(32, 58, 25, 5.4, '#d85830'); vong(32, 58, 22, 4.4, VANG, .06);
  const banh = (x, y, r) => { sprite(base, '#0c2c10', () => poly([[x - r, y - r * .5], [x, y - r], [x + r, y - r * .5], [x + r, y + r * .6], [x, y + r * 1.1], [x - r, y + r * .6]], '#2c7c38')); poly([[x - r + 1, y - r * .45], [x, y - r + 1], [x + r - 1, y - r * .45], [x, y]], '#58b050'); line(x, y, x, y + r, '#1c5828'); for (const k of [-.45, .45]) { line(x + r * k, y - r * .75, x + r * (k - .5 * Math.sign(k) + .0) , y - r * .22, '#fff0c0'); line(x + r * k, y - r * .24, x + r * k, y + r * .84, '#fff0c0'); } line(x - r + 1, y + 2, x, y + r * .55, '#fff0c0'); line(x, y + r * .55, x + r - 1, y + 2, '#fff0c0'); };
  banh(19, 44, 11); banh(45, 44, 11); banh(32, 30, 12); banh(32, 51, 10);
  for (const x of [26, 32, 38]) stroke([x, 16], [x + 3, 10], [x - 1, 4], () => .8, '#fff4e0'); lapLanh([[14, 24], [50, 24], [32, 14]], '#ffffff', true); beTen(K, 'Bánh Chưng', 'Lang Liêu');
});
the('Trứng Rồng', () => {
  const base = troi(7113, 'ngoc', 16); hao(32, 36, 1, '#0c7468', '#a8f0c8'); dat('#4c3820', '#987040', 58); sprite(base, '#2c1c0c', () => ell(32, 60, 24, 6, '#8c6434')); for (let i = 0; i < 26; i++) { const x = 10 + rnd() * 44, y = 56 + rnd() * 8; line(x, y, x + 6, y - 2, i % 2 ? '#d8a858' : '#b8843c'); }
  sprite(base, '#5a3c1c', () => ell(32, 38, 15, 20, '#e8fff0')); paint((x, y) => ((x - 32) / 15) ** 2 + ((y - 38) / 20) ** 2 <= 1 && x > 38, (x, y) => (checker(x, y) ? '#b8e8cc' : null), 17, 18, 48, 59); ell(26, 30, 4, 6, '#ffffff');
  for (const [x, y] of [[24, 44], [38, 32], [34, 50], [28, 38], [40, 44]]) { ell(x, y, 2.6, 2.2, '#58c890'); px(x, y - 1, '#a8f0c8'); }
  line(20, 36, 25, 32, '#4c8c6c'); line(25, 32, 29, 37, '#4c8c6c'); line(29, 37, 34, 31, '#4c8c6c'); ell(31, 26, 3.4, 2.6, '#1c3c2c'); mat(31, 26, 1.8, '#ffc830');
  chamSang(12, '#e8fff4', '#ffffff', 6, 50); lapLanh([[12, 22], [52, 24]], '#ffffff', true); beTen(K, 'Trứng', 'Rồng');
});
the('Chim Lạc', () => {
  const base = troi(7114, 'hoanghon', 12); trang(32, 26, 19, '#ffe0a0', '#e87850'); nui(10, 62, 20, 16, '#5c2c48', '#b06070'); nui(54, 62, 22, 20, '#5c2c48', '#b06070'); bien(58, '#4c2848', '#e88868');
  chimLac(base, 12, 48, .55, '#d88848', 1); chimLac(base, 53, 50, .5, '#d88848', -1); chimLac(base, 34, 36, 1.6, '#e8b048', 1); mat(45, 28, 1.6, '#24140c');
  roi(10, '#fff0c0', '#ffd080', 8, 56); lapLanh([[10, 12], [54, 10]], '#fff4d0', true); beTen(K, 'Chim', 'Lạc');
});
