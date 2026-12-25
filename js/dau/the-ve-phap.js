// BỘ 5 · Tiếng Pháp (truyện cổ Pháp): 13 thẻ theo bộ Saria trong file Excel.
import { rnd, px, rect, paint, ell, poly, line, stroke, checker, sprite, trang, mat, maHong, lapLanh, may, the } from '../the-but.js';
import { MAU_BO, DA, VANG, VANG_SANG, hai, beTen, troi, hao, dat, nui, thong, cayTron, lauDai, bien, gach, vanGo, roi, chamSang, longDen, vong, tayVe, kiem, gay, sachMo, lua, quaCau, chibi, thu } from './the-ve-chung.js';

const K = MAU_BO.phap;
const hong = (base, x, y, r = 3, c = '#e83860') => { sprite(base, '#3a0418', () => ell(x, y, r, r * .9, c)); vong(x, y, r * .55, r * .5, '#ff98b0', .25); px(x, y, '#8c0c30'); };
const quaDen = (base, x, y, k = 1, c = '#2c2444', mo = '#f0a828') => {
  hai((s) => sprite(base, '#08040c', () => poly([[x + s * 4 * k, y], [x + s * 15 * k, y - 9 * k], [x + s * 14 * k, y - 3 * k], [x + s * 16 * k, y + 1 * k], [x + s * 11 * k, y + 2 * k], [x + s * 12 * k, y + 6 * k], [x + s * 4 * k, y + 5 * k]], c)));
  sprite(base, '#08040c', () => { ell(x, y + 3 * k, 5 * k, 6.4 * k, c); ell(x, y - 3 * k, 4.4 * k, 4 * k, c); });
  hai((s) => { ell(x + s * 2 * k, y - 3.6 * k, 1.2 * k, 1.2 * k, '#fff0a0'); px(x + s * 2 * k, y - 3.6 * k, '#100404'); });
  poly([[x - 1.8 * k, y - 2 * k], [x + 1.8 * k, y - 2 * k], [x, y + 1.6 * k]], mo);
};
const cu = (base, x, y, k = 1, c = '#8c6cb0', bung = '#e8d8f0') => {
  hai((s) => sprite(base, '#180c28', () => poly([[x + s * 3 * k, y - 8 * k], [x + s * 10 * k, y - 15 * k], [x + s * 10 * k, y - 4 * k]], c)));
  sprite(base, '#180c28', () => { ell(x, y + 4 * k, 10 * k, 12 * k, c); ell(x, y - 3 * k, 11 * k, 8.4 * k, c); });
  ell(x, y + 8 * k, 6 * k, 7 * k, bung);
  for (let i = -1; i <= 1; i++) for (let j = 0; j < 2; j++) px(x + i * 3 * k, y + (6 + j * 4) * k, c);
  hai((s) => { ell(x + s * 4.6 * k, y - 2 * k, 4.2 * k, 4.2 * k, '#fff4c0'); ell(x + s * 4.6 * k, y - 2 * k, 2 * k, 2 * k, '#1c0c28'); px(x + s * 4.6 * k - 1, y - 2 * k - 1, '#ffffff'); });
  poly([[x - 1.6 * k, y + .6 * k], [x + 1.6 * k, y + .6 * k], [x, y + 4 * k]], '#f0a828');
  ell(x, y - 8.6 * k, 2.4 * k, 1.8 * k, '#ffffff'); ell(x, y - 8.6 * k, 1.1 * k, 1.1 * k, '#c83898');
};

/* ---------- 5 sao ---------- */
the('Tiên Nữ Mélusine', () => {
  const base = troi(5101, 'bien', 16);
  hao(30, 20, 5, '#3c3c98', '#b890f0', '#f0e8ff'); trang(30, 20, 16, '#fdf4ff', '#b8a0e8');
  lauDai(52, 44, '#7c74b8', '#584890', '#ffe890');
  bien(50, '#24447c', '#90b8f0');
  // một đuôi rắn dài cuộn sang bên
  sprite(base, '#082c30', () => stroke([30, 48], [34, 66], [50, 56], (t) => 7 - t * 1.6, '#38b098'));
  sprite(base, '#082c30', () => stroke([50, 56], [66, 46], [52, 32], (t) => 5.4 - t * 4.2, '#38b098'));
  sprite(base, '#3c2870', () => poly([[52, 33], [46, 26], [52, 28], [55, 22], [56, 31]], '#c890f0'));
  for (const [x, y] of [[33, 55], [37, 58], [42, 59], [46, 58], [51, 54], [55, 50], [57, 45], [56, 40]]) { px(x, y, '#b8f8e0'); px(x + 1, y + 1, '#1c7868'); }
  chibi(base, { x: 27, kieu: 'tunic', ao: '#8c58c8', ao2: '#f0e0ff', dai: VANG, toc: 'dai', mauToc: '#e8b850', mauMat: '#186868' });
  sprite(base, '#3a1c04', () => poly([[20, 17], [22, 9], [25, 14], [27, 6], [29, 14], [32, 9], [34, 17]], VANG)); ell(27, 13, 1.6, 1.6, '#60e8ff');
  tayVe(base, [18, 40], [9, 44], [11, 33], '#8c58c8'); tayVe(base, [36, 40], [44, 42], [45, 34], '#8c58c8');
  quaCau(base, 11, 28, 4, '#90f0ff', '#e0fcff', '#104858');
  for (const [x, y, r] of [[45, 29, 2.4], [8, 16, 1.6], [57, 14, 1.4], [16, 56, 2], [8, 62, 1.4]]) { vong(x, y, r, r, '#e8fcff', .3); px(x - 1, y - 1, '#ffffff'); }
  lapLanh([[11, 28], [30, 3], [18, 7], [44, 8], [58, 24], [6, 46], [57, 62], [45, 34]], '#f4e8ff', true);
  beTen(K, 'Tiên Nữ', 'Mélusine');
});

/* ---------- 4 sao ---------- */
the('Lông Quạ Gọi Bầy', () => {
  const base = troi(5102, 'tim', 20);
  hao(32, 30, 4, '#3c1c6c', '#9858d8'); trang(32, 26, 20, '#f8e0ff', '#9860c0');
  bien(52, '#1c2450', '#6878c0');
  quaDen(base, 12, 14, .55); quaDen(base, 52, 11, .5); quaDen(base, 54, 38, .45); quaDen(base, 10, 40, .4);
  vong(32, 62, 22, 5, '#d898ff', .06); vong(32, 62, 15, 3.4, '#a868e0', .09);
  // lông quạ thần
  sprite(base, '#08040c', () => poly([[44, 6], [46, 20], [42, 36], [34, 48], [24, 54], [22, 42], [27, 28], [35, 15]], '#342c58'));
  line(44, 8, 21, 58, '#c8c0f0');
  for (let i = 0; i < 7; i++) { const t = i / 7, x = 41 - t * 18, y = 13 + t * 37; line(x, y, x - 9 + t * 3, y - 1, '#7868b8'); line(x, y, x + 4 - t, y - 7, '#7868b8'); }
  poly([[25, 33], [30, 35], [24, 38]], '#181030');
  sprite(base, '#3a1c04', () => stroke([22, 56], [20, 60], [17, 63], () => 1.4, VANG)); ell(23, 53, 3, 2.4, '#e83860');
  stroke([10, 60], [2, 30], [20, 22], () => .4, '#e8c8ff'); stroke([56, 24], [62, 50], [42, 60], () => .4, '#e8c8ff');
  chamSang(30, '#d8a0ff', '#ffffff', 4, 58);
  lapLanh([[44, 5], [6, 24], [58, 22], [32, 6], [50, 56], [8, 54]], '#f0d8ff', true);
  beTen(K, 'Lông Quạ', 'Gọi Bầy');
});

the('Quạ Biển Hung Hãn', () => {
  const base = troi(5103, 'rung', 6);
  hao(32, 24, 4, '#24586c', '#60a0b0'); trang(32, 20, 16, '#f0fcff', '#70b0c0');
  bien(46, '#143c58', '#78c0d8');
  // sóng dữ và ghềnh đá
  for (const [a, b, c] of [[[0, 46], [10, 34], [18, 48]], [[46, 48], [56, 32], [66, 46]]]) sprite(base, '#08283c', () => stroke(a, b, c, () => 3, '#d8f4ff'));
  sprite(base, '#0c0c14', () => poly([[8, 66], [16, 52], [26, 56], [34, 50], [48, 55], [56, 66]], '#3c3c54'));
  quaDen(base, 32, 30, 1.7, '#283060', '#f89828');
  hai((s) => { stroke([32 + s * 2, 20], [32 + s * 5, 22], [32 + s * 9, 19], () => .6, '#ff3848'); });
  for (const x of [27, 37]) { line(x, 48, x, 53, '#f89828'); line(x - 2, 54, x + 2, 54, '#f89828'); px(x - 3, 55, '#f89828'); px(x + 3, 55, '#f89828'); }
  stroke([22, 4], [28, 0], [32, 8], () => .8, '#c8d0ff'); stroke([42, 4], [36, 0], [32, 8], () => .8, '#c8d0ff');
  for (const [x, y] of [[7, 8], [56, 12], [4, 26], [60, 28], [12, 44], [52, 44]]) { line(x, y, x - 2, y + 4, '#a8e8ff'); }
  lapLanh([[10, 14], [54, 6], [32, 62], [58, 52]], '#ffffff', true);
  beTen(K, 'Quạ Biển', 'Hung Hãn');
});

/* ---------- 3 sao ---------- */
the('Chú Mèo Đi Hia', () => {
  const base = troi(5104, 'ngay', 6);
  hao(32, 24, 3, '#6898d8'); may(10, 12, 9, '#e8f0ff', '#ffffff'); may(55, 20, 8, '#e8f0ff', '#ffffff');
  lauDai(10, 46, '#c8b8e0', '#7858b0', '#ffe890');
  dat('#4c6c40', '#a8d880', 56);
  // đuôi và áo choàng
  sprite(base, '#2c1c10', () => stroke([42, 52], [60, 50], [54, 32], (t) => 3 - t, '#d8d0c8'));
  sprite(base, '#3a0c18', () => poly([[24, 36], [42, 36], [52, 60], [40, 56], [20, 60]], '#3c58c0'));
  thu(base, { x: 31, y: 28, r: 11, mau: '#d8d0c8', bung: '#ffffff', mauTai: '#f0a8b0', mauMat: '#186838' });
  // mũ lông, thắt lưng, đôi ủng cao
  sprite(base, '#1c0c04', () => { ell(31, 17, 16, 3.2, '#8c3454'); ell(32, 13, 9, 5, '#a84468'); });
  sprite(base, '#08341c', () => stroke([37, 13], [52, 2], [58, 14], (t) => .6 + Math.sin(t * 3) * 2.6, '#60d890'));
  rect(23, 45, 17, 3, '#6c3c20'); rect(29, 44, 5, 5, VANG); rect(30, 45, 3, 3, '#6c3c20');
  hai((s) => sprite(base, '#1c0c04', () => { rect(31 + s * 7 - 4, 52, 9, 11, '#a86430'); rect(31 + s * 7 - 5, 50, 11, 3, '#d89450'); ell(31 + s * 9, 63, 6, 3, '#a86430'); }));
  kiem(base, 14, 52, 9, 24, '#e8f0ff', VANG); tayVe(base, [24, 40], [16, 44], [13, 47], '#d8d0c8', '#d8d0c8');
  lapLanh([[9, 22], [56, 40], [46, 6]], '#fff0a0', true);
  beTen(K, 'Chú Mèo', 'Đi Hia');
});

the('Sừng Dê Sung Túc', () => {
  const base = troi(5105, 'vang', 12);
  hao(30, 28, 3, '#c89038'); trang(30, 24, 15, '#fff8d8', '#f0c868');
  vanGo(54, '#8c5c30', '#54341c');
  // sừng dê cuộn
  sprite(base, '#3c2008', () => stroke([56, 10], [66, 50], [30, 46], (t) => 2 + t * 11, '#d89848'));
  for (const t of [.25, .42, .58, .74, .88]) { const u = 1 - t, x = u * u * 56 + 2 * u * t * 66 + t * t * 30, y = u * u * 10 + 2 * u * t * 50 + t * t * 46; vong(x, y, 1 + t * 9, 2 + t * 11, '#8c5c20', .22); }
  sprite(base, '#3c2008', () => ell(27, 46, 8, 12, '#8c5424')); ell(27, 46, 5.4, 9, '#54300c');
  // hoa quả và tiền vàng tuôn ra
  for (const [x, y, c, r] of [[20, 44, '#e83848', 6], [14, 55, '#f89828', 5.4], [27, 56, '#8c48c8', 3], [31, 58, '#8c48c8', 3], [29, 53, '#8c48c8', 3], [42, 58, '#78c848', 5], [53, 60, '#e83848', 4]]) { sprite(base, '#2c0c08', () => ell(x, y, r, r, c)); px(x - 2, y - 2, '#ffffff'); }
  sprite(base, '#0c280c', () => { poly([[20, 36], [28, 34], [24, 40]], '#58b040'); poly([[8, 48], [14, 44], [13, 51]], '#58b040'); });
  for (const [x, y] of [[8, 62], [20, 63], [36, 63], [10, 32], [16, 22], [36, 16], [24, 12]]) { sprite(base, '#6c3c04', () => ell(x, y, 2.8, 2.8, VANG)); px(x, y, '#fff8c0'); }
  lapLanh([[8, 12], [46, 6], [6, 40], [58, 30], [32, 27]], '#ffffff', true);
  beTen(K, 'Sừng Dê', 'Sung Túc');
});

the('Vũ Nữ Lửa Hồng', () => {
  const base = troi(5106, 'do', 14);
  hao(32, 30, 3, '#a8204c'); trang(32, 22, 14, '#ffe0b0', '#f07068');
  gach(52, 62, '#5c2434', '#30101c');
  // vòng lửa hồng quanh người
  for (const s of [-1, 1]) { sprite(base, '#5c0c20', () => stroke([32 + s * 6, 62], [32 + s * 34, 52], [32 + s * 24, 18], (t) => 3.4 - t * 2.6, '#ff5878')); stroke([32 + s * 8, 60], [32 + s * 30, 50], [32 + s * 23, 22], (t) => 1.4 - t, '#ffd070'); }
  chibi(base, { kieu: 'vay', ao: '#e82c58', ao2: '#ff98a8', dai: VANG, toc: 'bui', mauToc: '#5c1c14', mauMat: '#3c0820', kieuMat: 'nham' });
  sprite(base, '#3a0418', () => poly([[18, 52], [46, 52], [54, 66], [10, 66]], '#e82c58')); for (let x = 13; x < 54; x += 6) ell(x, 63, 3, 2, '#ff98a8');
  hong(base, 41, 16, 4);
  tayVe(base, [23, 39], [8, 34], [16, 14], '#e82c58'); tayVe(base, [41, 39], [55, 44], [50, 30], '#e82c58');
  lua(base, 16, 10, 4, '#ff6838', '#fff0a0'); lua(base, 50, 26, 3.4, '#ff6838', '#fff0a0');
  for (const [x, y] of [[7, 22], [57, 12], [56, 52], [8, 46], [28, 5]]) hong(base, x, y, 2);
  chamSang(18, '#ffb060', '#fff0c0', 4, 48); lapLanh([[10, 8], [54, 6], [58, 36]], '#ffe870', true);
  beTen(K, 'Vũ Nữ', 'Lửa Hồng');
});

/* ---------- 2 sao ---------- */
the('Cú Thần Ba Mắt', () => {
  const base = troi(5107, 'khuya', 30);
  hao(32, 28, 2, '#2c2068'); trang(32, 22, 18, '#fff4c8', '#8870b0');
  thong(6, 64, 34, '#141438', '#383868'); thong(59, 64, 40, '#141438', '#383868');
  sprite(base, '#1c0c04', () => stroke([0, 54], [32, 50], [63, 57], () => 3, '#6c4428'));
  for (const [x, y] of [[10, 49], [53, 51], [46, 58]]) sprite(base, '#08200c', () => poly([[x - 4, y], [x, y - 3], [x + 4, y], [x, y + 3]], '#4c9858'));
  cu(base, 32, 30, 1.25);
  for (const x of [27, 37]) { for (const d of [-2, 0, 2]) line(x, 50, x + d, 53, '#f0a828'); }
  lapLanh([[32, 8], [10, 16], [54, 14]], '#fff0a0', true);
  beTen(K, 'Cú Thần', 'Ba Mắt');
});

the('Đũa Tiên Phép Màu', () => {
  const base = troi(5108, 'hong', 20);
  hao(40, 20, 2, '#b868b8'); trang(40, 18, 11, '#fff8ff', '#e8a0e0');
  may(8, 52, 11, '#f0d0f0', '#ffffff'); may(56, 56, 12, '#f0d0f0', '#ffffff');
  dat('#4c2c60', '#c090d8');
  // bí đỏ hoá xe
  sprite(base, '#4c1c04', () => { ell(17, 53, 12, 9, '#f08828'); });
  for (const r of [3, 8]) vong(17, 53, r, 9, '#c05c10', .18);
  stroke([17, 44], [16, 39], [21, 38], () => 1, '#48903c');
  hai((s) => { sprite(base, '#3a1c04', () => ell(17 + s * 8, 62, 4, 4, VANG)); ell(17 + s * 8, 62, 1.6, 1.6, '#4c2c60'); });
  // đũa thần và bàn tay
  sprite(base, '#3a1c04', () => stroke([55, 58], [48, 40], [40, 20], () => 1.6, '#f8f0ff'));
  tayVe(base, [66, 62], [56, 60], [50, 46], '#8c58c8');
  sprite(base, '#6c3c04', () => poly([[40, 8], [43, 15], [50, 16], [45, 21], [47, 28], [40, 24], [33, 28], [35, 21], [30, 16], [37, 15]], VANG));
  ell(40, 19, 3, 3, VANG_SANG);
  stroke([36, 28], [18, 20], [20, 40], () => .6, '#fff0a0'); stroke([46, 30], [62, 36], [54, 46], () => .6, '#fff0a0');
  for (const [x, y] of [[24, 24], [18, 33], [12, 12], [56, 8], [28, 8], [54, 34], [30, 46]]) { line(x - 2, y, x + 2, y, '#ffffff'); line(x, y - 2, x, y + 2, '#ffffff'); }
  lapLanh([[40, 4], [8, 26], [58, 22], [34, 36]], '#fff0a0', true);
  beTen(K, 'Đũa Tiên', 'Phép Màu');
});

the('Lửa Thiêng Thanh Tẩy', () => {
  const base = troi(5109, 'dem', 12);
  hao(32, 30, 2, '#3858a8');
  gach(48, 62, '#404068', '#20203c');
  dat('#282844', '#7878b0');
  sprite(base, '#2c1c04', () => { poly([[14, 46], [50, 46], [44, 55], [20, 55]], '#c89838'); rect(29, 55, 7, 6, '#c89838'); ell(32, 63, 12, 3, '#c89838'); });
  rect(14, 46, 37, 2, VANG_SANG); for (const x of [23, 32, 41]) ell(x, 51, 1.6, 1.6, '#60c8ff');
  lua(base, 32, 32, 13, '#4890ff', '#e8fcff'); lua(base, 21, 39, 6, '#4890ff', '#e8fcff'); lua(base, 43, 39, 6, '#4890ff', '#e8fcff');
  ell(32, 38, 4.4, 5, '#ffffff');
  // bóng tối tan biến
  for (const [x, y, r] of [[8, 14, 4], [55, 10, 4.4], [58, 34, 3]]) { paint((a, b) => (a + b) % 2 === 0 && (a - x) ** 2 + (b - y) ** 2 < (r + 1.8) ** 2, '#8858a8'); ell(x, y, r, r * .8, '#3c1c4c'); px(x - 2, y - 1, '#ff98d0'); px(x + 2, y - 1, '#ff98d0'); }
  vong(32, 32, 24, 24, '#a8e0ff', .14);
  chamSang(26, '#a8e0ff', '#ffffff', 2, 40); lapLanh([[32, 6], [14, 28], [48, 24], [8, 40]], '#e8fcff', true);
  beTen(K, 'Lửa Thiêng', 'Thanh Tẩy');
});

the('Nghệ Sĩ Vĩ Cầm', () => {
  const base = troi(5110, 'tim', 10);
  hao(32, 26, 2, '#6838a0');
  // rèm sân khấu
  hai((s) => { for (let i = 0; i < 4; i++) { const x = 32 + s * (31 - i * 3); sprite(base, '#3a0418', () => stroke([x, 0], [x + s * 2, 30 - i * 5], [x + s * (i - 2), 54 - i * 9], () => 2, i % 2 ? '#c82c58' : '#98183c')); } });
  vanGo(56, '#8c5c38', '#54341c');
  chibi(base, { kieu: 'coat', ao: '#2c2c4c', ao2: '#f4f0ff', dai: '#8c58c8', toc: 'xoan', mauToc: '#3c241c', mauMat: '#34185c', kieuMat: 'nham' });
  // đàn vĩ cầm và cây vĩ
  sprite(base, '#2c0c04', () => { ell(39, 42, 6, 5.4, '#c86428'); ell(45, 37, 4.4, 4, '#c86428'); stroke([47, 35], [51, 31], [54, 28], () => 1, '#5c2c10'); ell(55, 27, 2, 2, '#c86428'); });
  line(36, 45, 52, 30, '#f8e8c8'); px(40, 44, '#2c0c04'); px(43, 36, '#2c0c04');
  sprite(base, '#1c0c04', () => line(27, 34, 52, 52, '#e8c890'));
  tayVe(base, [23, 39], [18, 48], [29, 36], '#2c2c4c'); tayVe(base, [41, 39], [52, 40], [50, 33], '#2c2c4c');
  for (const [x, y, c] of [[9, 24, '#ffe870'], [15, 10, '#80e8ff'], [50, 14, '#ff98d0'], [56, 44, '#a8ffb0'], [11, 44, '#ff98d0']]) { ell(x, y + 5, 2.2, 1.8, c); line(x + 2, y - 2, x + 2, y + 4, c); line(x + 2, y - 2, x + 5, y, c); }
  lapLanh([[32, 6], [24, 12], [44, 24]], '#ffffff', true);
  beTen(K, 'Nghệ Sĩ', 'Vĩ Cầm');
});

/* ---------- 1 sao ---------- */
the('Đèn Đêm Gọi Cú', () => {
  const base = troi(5111, 'khuya', 22);
  trang(12, 13, 7, '#fff4c8', '#7868a0');
  nui(12, 66, 22, 22, '#1c1c44', '#484880'); nui(56, 66, 20, 26, '#181840', '#404078');
  dat('#20203c', '#585890');
  sprite(base, '#0c0810', () => { rect(16, 18, 3, 46, '#4c4460'); rect(16, 16, 20, 3, '#4c4460'); rect(12, 61, 11, 3, '#4c4460'); });
  line(33, 19, 33, 25, '#c8b890');
  paint((a, b) => (a + b) % 2 === 0 && ((a - 33) / 15) ** 2 + ((b - 35) / 14) ** 2 < 1, '#ffc050');
  sprite(base, '#2c1c08', () => { poly([[26, 30], [30, 25], [36, 25], [40, 30]], '#c89838'); rect(27, 30, 13, 14, '#ffe880'); rect(25, 44, 17, 3, '#c89838'); });
  for (const x of [27, 33, 39]) line(x, 30, x, 43, '#a87820');
  lua(base, 33, 39, 3, '#ff8828', '#ffffff');
  cu(base, 50, 46, .62, '#6c74b8');
  for (const [x, y] of [[23, 52], [45, 20], [56, 28]]) { px(x, y, '#fff0a0'); px(x + 1, y, '#fff0a0'); }
  lapLanh([[46, 10], [6, 34], [56, 18]], '#fff0a0');
  beTen(K, 'Đèn Đêm', 'Gọi Cú');
});

the('Ấn Sáp Niêm Phong', () => {
  const base = troi(5112, 'xam', 6);
  hao(32, 30, 1, '#706c90');
  vanGo(50, '#7c5030', '#4c2c14');
  // cuộn thư niêm phong
  sprite(base, '#4c3418', () => { poly([[9, 16], [55, 13], [57, 54], [11, 57]], '#f4e8c8'); });
  sprite(base, '#4c3418', () => { stroke([8, 16], [32, 11], [56, 13], () => 3, '#e0cc98'); stroke([10, 57], [34, 53], [58, 54], () => 3, '#e0cc98'); });
  for (const y of [22, 27, 32]) { for (let x = 15; x < 50; x += 2) if (rnd() > .2) px(x, y - (x - 32) * .06, '#8c7450'); }
  stroke([12, 40], [32, 38], [55, 37], () => 1.8, '#6838a0');
  hai((s) => sprite(base, '#2c0c38', () => poly([[32 + s * 2, 45], [32 + s * 9, 58], [32 + s * 5, 57], [32 + s * 3, 61], [32, 48]], '#8c48c8')));
  sprite(base, '#3a0408', () => { ell(32, 42, 11, 10, '#c82c34'); for (const [x, y] of [[22, 40], [42, 44], [30, 52], [36, 32]]) ell(x, y, 3, 2.6, '#c82c34'); });
  ell(32, 42, 7.4, 6.8, '#98141c'); vong(32, 42, 7.4, 6.8, '#e85860', .12);
  poly([[32, 36], [34, 40], [38, 42], [34, 44], [32, 48], [30, 44], [26, 42], [30, 40]], '#f86870');
  lapLanh([[10, 9], [53, 8], [56, 30]], '#ffffff', true);
  beTen(K, 'Ấn Sáp', 'Niêm Phong');
});

the('Hồng Gai Đồng Cảm', () => {
  const base = troi(5113, 'do', 8);
  trang(32, 16, 11, '#ffd8e8', '#b05878');
  gach(44, 62, '#54344c', '#2c1828');
  dat('#2c2434', '#786088');
  // dây gai quấn
  for (const [a, b, c] of [[[0, 60], [30, 40], [14, 14]], [[63, 58], [32, 46], [50, 12]], [[0, 34], [30, 66], [63, 30]]]) {
    sprite(base, '#08200c', () => stroke(a, b, c, () => 1.6, '#3c8c44'));
    for (const t of [.2, .4, .6, .8]) { const u = 1 - t, x = u * u * a[0] + 2 * u * t * b[0] + t * t * c[0], y = u * u * a[1] + 2 * u * t * b[1] + t * t * c[1]; line(x, y, x + 3, y - 3, '#d8f0c0'); }
  }
  hong(base, 15, 14, 7); hong(base, 49, 12, 7);
  // hai trái tim chung nhịp
  for (const [x, c] of [[24, '#ff5070'], [40, '#c858a8']]) sprite(base, '#3a0418', () => { ell(x - 3.4, 32, 4.4, 4, c); ell(x + 3.4, 32, 4.4, 4, c); poly([[x - 8, 33], [x + 8, 33], [x, 43]], c); });
  stroke([28, 33], [32, 26], [36, 33], () => .5, '#ffffff'); line(29, 37, 31, 37, '#ffffff'); line(31, 37, 33, 33, '#ffffff'); line(33, 33, 34, 39, '#ffffff'); line(34, 39, 36, 37, '#ffffff');
  for (const [x, y] of [[13, 24], [52, 24], [32, 50]]) { ell(x, y + 1, 1.2, 1.6, '#ff3858'); px(x, y - 1, '#ff3858'); }
  lapLanh([[32, 6], [8, 48], [56, 44]], '#ffd0e0');
  beTen(K, 'Hồng Gai', 'Đồng Cảm');
});
