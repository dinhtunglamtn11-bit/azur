// BỘ 2 · Tiếng Anh (truyền thuyết nước Anh): 13 thẻ theo bộ Maeoni trong file Excel.
import { rnd, px, rect, paint, ell, poly, line, stroke, checker, sprite, trang, mat, maHong, lapLanh, may, the } from '../the-but.js';
import { MAU_BO, DA, VANG, VANG_SANG, hai, beTen, troi, hao, dat, nui, thong, cayTron, lauDai, bien, gach, roi, chamSang, vong, tayVe, kiem, gay, sachMo, lua, quaCau, chibi, thu } from './the-ve-chung.js';

const K = MAU_BO.anh;

/* ---------- 5 sao ---------- */
the('Vua Arthur Thánh Kiếm', () => {
  const base = troi(2101, 'dem', 40);
  hao(32, 22, 5, '#24489c', '#5c9cf0', '#fff0a0'); trang(32, 22, 17, '#f4fbff', '#8cc0f0');
  lauDai(10, 56, '#34447c', '#5c2c6c'); lauDai(54, 56, '#34447c', '#5c2c6c');
  dat('#1c3458', '#6888c0');
  chibi(base, { kieu: 'giap', ao: '#d8e4f8', dai: VANG, choang: '#c42438', mauToc: '#c88830', mauMat: '#1c48a0', y: 29 });
  sprite(base, '#3a1c04', () => poly([[21, 22], [21, 12], [26, 17], [32, 9], [38, 17], [43, 12], [43, 22]], VANG));
  ell(32, 18, 1.8, 1.8, '#e83848'); px(24, 20, '#60d8ff'); px(40, 20, '#60d8ff');
  // rồng đỏ trên áo giáp
  poly([[29, 40], [32, 38], [35, 40], [34, 45], [32, 43], [30, 45]], '#c42438');
  // thánh kiếm giơ cao
  kiem(base, 52, 46, 56, 3, '#ffffff', '#8a2820');
  line(58, 6, 55, 34, '#80e0ff'); line(52, 8, 51, 30, '#80e0ff');
  tayVe(base, [41, 40], [52, 44], [52, 47], '#d8e4f8');
  tayVe(base, [23, 40], [14, 44], [16, 52], '#d8e4f8');
  sprite(base, '#2c1c04', () => poly([[5, 42], [19, 42], [18, 54], [12, 60], [6, 54]], '#2f5fc0'));
  line(12, 44, 12, 57, VANG); line(7, 49, 17, 49, VANG);
  lapLanh([[56, 3], [9, 8], [6, 26], [59, 28], [20, 5], [45, 8], [58, 58], [28, 4]], '#a8e8ff', true); lapLanh([[14, 34], [48, 30]], '#fff0a0');
  beTen(K, 'Vua Arthur', 'Thánh Kiếm');
});

/* ---------- 4 sao ---------- */
the('Mãng Xà Lambton', () => {
  const base = troi(2102, 'ngoc', 14);
  hao(32, 26, 4, '#1c6c68', '#b8f0d8'); trang(46, 16, 9, '#f4fff0', '#90d8c0');
  nui(8, 62, 16, 26, '#1c4c44', '#68b098'); nui(58, 62, 18, 30, '#14403c', '#58a088');
  bien(56, '#145c70', '#88d8d8');
  // thân rắn bạc cuộn khúc
  const than = (t) => (Math.floor(t * 14) % 2 ? '#c8d4e8' : '#eef4ff');
  sprite(base, '#182848', () => { stroke([8, 62], [32, 70], [52, 58], (t) => 3 + t * 3, than); stroke([52, 58], [62, 44], [42, 46], () => 6, than); stroke([42, 46], [6, 48], [14, 34], () => 6, than); stroke([14, 34], [24, 18], [34, 28], (t) => 6 - t, than); });
  stroke([12, 62], [32, 68], [48, 60], () => .5, '#7c90b8'); stroke([44, 49], [20, 50], [16, 41], () => .5, '#7c90b8');
  // đầu
  sprite(base, '#182848', () => { ell(35, 27, 12, 10, '#eef4ff'); ell(40, 32, 9, 6, '#eef4ff'); });
  hai((s) => sprite(base, '#3a2804', () => poly([[34 + s * 6, 20], [34 + s * 13, 7], [34 + s * 10, 22]], VANG)));
  for (const x of [29, 41]) { sprite(base, '#182848', () => ell(x, 26, 3.4, 3.4, '#ffe040')); line(x, 24, x, 28, '#401800'); px(x - 1, 25, '#ffffff'); }
  line(34, 35, 46, 34, '#182848'); poly([[37, 35], [39, 35], [38, 38]], '#ffffff'); poly([[43, 34], [45, 34], [44, 37]], '#ffffff');
  stroke([45, 36], [52, 40], [56, 36], () => .5, '#e83850'); line(56, 36, 58, 34, '#e83850'); line(56, 36, 58, 38, '#e83850');
  for (const [x, y] of [[20, 24], [15, 29], [11, 36]]) poly([[x, y + 3], [x - 4, y - 3], [x + 4, y]], '#50c8b0');
  lapLanh([[8, 10], [56, 12], [20, 8], [6, 52], [58, 26], [33, 16]], '#d8fff0', true); chamSang(16, '#c8fff0', '#ffffff', 6, 54);
  beTen(K, 'Mãng Xà', 'Lambton');
});

the('Tù Và Gọi Rồng', () => {
  const base = troi(2103, 'hoanghon', 20);
  hao(32, 24, 4, '#a03c64', '#f8c060'); trang(32, 20, 13, '#fff0c0', '#f09058');
  // bóng rồng bạc hiện trên trời
  sprite(base, '#e8f0ff', () => { stroke([4, 30], [14, 4], [32, 8], (t) => 1 + t * 3, '#4c5c98'); stroke([32, 8], [52, 10], [52, 24], () => 4, '#4c5c98'); ell(52, 26, 7, 5.4, '#4c5c98'); poly([[20, 12], [14, 24], [26, 16], [30, 26], [34, 13]], '#38447c'); });
  mat(54, 25, 1.6, '#ffe040'); px(58, 28, '#ffffff');
  nui(6, 64, 18, 22, '#4c2448', '#b06878'); nui(60, 64, 20, 24, '#3c1c40', '#985868');
  dat('#3c2430', '#a87060');
  chibi(base, { x: 27, y: 37, kieu: 'tunic', ao: '#2c6c48', dai: '#8a5424', toc: 'ngan', mauToc: '#8c4420', kieuMat: 'nham', mieng: 'thang' });
  sprite(base, '#08240c', () => poly([[16, 34], [19, 26], [32, 24], [38, 34]], '#3c8c4c')); stroke([33, 28], [42, 18], [46, 24], (t) => 1.4 - t, '#e8e0d0');
  // tù và sừng
  sprite(base, '#2c1404', () => { stroke([30, 44], [46, 52], [56, 32], (t) => .8 + t * 5, '#e8d0a0'); });
  ell(56, 31, 5.4, 3.4, '#8c5c30'); ell(56, 31, 3, 1.8, '#2c1404');
  for (const t of [.35, .62]) { const u = 1 - t, x = u * u * 30 + 2 * u * t * 46 + t * t * 56, y = u * u * 44 + 2 * u * t * 52 + t * t * 32; ell(x, y, 2 + t * 3, 1, VANG); }
  tayVe(base, [20, 50], [24, 58], [36, 49], '#2c6c48'); tayVe(base, [34, 50], [46, 56], [45, 46], '#2c6c48');
  for (const r of [7, 11, 15]) for (let a = -2.2; a < -.7; a += .1) px(56 + Math.cos(a) * r, 31 + Math.sin(a) * r, r % 2 ? '#fff0b0' : '#a8e8ff');
  lapLanh([[8, 8], [58, 9], [9, 38], [40, 36], [59, 46]], '#ffe880', true);
  beTen(K, 'Tù Và', 'Gọi Rồng');
});

/* ---------- 3 sao ---------- */
the('Merlin Sách Phép', () => {
  const base = troi(2104, 'khuya', 46);
  hao(32, 30, 3, '#2c2068'); trang(50, 14, 7, '#fff4c8', '#9c88c8');
  nui(8, 62, 16, 24, '#241c4c', '#6858a0'); thong(56, 62, 30, '#14283c', '#3c6c78');
  dat('#201838', '#68549c');
  chibi(base, { kieu: 'robe', ao: '#2c6c5c', ao2: '#c8a850', dai: '#8a4c24', toc: 'dai', mauToc: '#d8dce8', y: 29 });
  // râu dài và mũ rộng vành màu rêu
  sprite(base, '#54546c', () => poly([[23, 32], [28, 34], [32, 33], [36, 34], [41, 32], [39, 42], [35, 41], [32, 50], [29, 41], [25, 42]], '#eef0f8'));
  line(30, 35, 34, 35, '#8a4850');
  sprite(base, '#08201c', () => { poly([[22, 20], [30, 4], [38, 6], [34, 10], [42, 20]], '#245448'); ell(32, 20, 16, 3.4, '#2c6456'); });
  rect(25, 16, 15, 2, VANG); px(33, 17, '#60d8ff');
  sachMo(base, 30, 52, '#8a2c24');
  tayVe(base, [23, 40], [14, 44], [19, 54], '#2c6c5c'); tayVe(base, [41, 40], [52, 44], [49, 40], '#2c6c5c');
  gay(base, 51, 62, 53, 22, '#60e0ff');
  // chữ phép bay lên từ sách
  for (const [x, y] of [[14, 36], [18, 27], [13, 17], [44, 32], [20, 10], [47, 24]]) { line(x, y, x + 2, y, '#a8f8ff'); line(x + 1, y - 1, x + 1, y + 2, '#a8f8ff'); px(x + 3, y + 2, '#60c8f8'); }
  lapLanh([[53, 22], [9, 8], [8, 46]], '#a8f0ff', true);
  beTen(K, 'Merlin', 'Sách Phép');
});

the('Chén Thánh Ban Lực', () => {
  const base = troi(2105, 'vang', 10);
  hao(32, 30, 3, '#f8c848');
  gach(46, 62, '#8c7458', '#544030');
  for (const x of [3, 55]) { rect(x, 4, 6, 60, '#d8ccb0'); rect(x + 4, 4, 2, 60, '#a89878'); rect(x - 1, 8, 8, 3, '#f4ecd8'); rect(x - 1, 58, 8, 3, '#f4ecd8'); }
  dat('#6c4c34', '#c8a878');
  trang(32, 25, 17, '#fffbe0', '#ffe070');
  sprite(base, '#4c2804', () => { poly([[18, 22], [46, 22], [43, 34], [36, 40], [28, 40], [21, 34]], '#ffc828'); rect(29, 40, 7, 13, '#ffc828'); ell(32.5, 46, 5, 3, '#ffc828'); poly([[20, 57], [28, 52], [37, 52], [45, 57]], '#ffc828'); });
  ell(32, 22, 14, 3.6, '#fff0a0'); ell(32, 22, 11, 2.4, '#a8f0ff');
  line(21, 26, 25, 36, '#fff8c0'); line(43, 27, 39, 36, '#c87808');
  for (const [x, y, c] of [[26, 30, '#e83848'], [32, 32, '#40c8ff'], [39, 30, '#40d870']]) { ell(x, y, 2, 2.4, c); px(x - 1, y - 1, '#ffffff'); }
  hai((s) => stroke([32 + s * 4, 18], [32 + s * 14, 10], [32 + s * 7, 4], (t) => 1.2 - t, '#d8fcff'));
  stroke([32, 18], [28, 11], [33, 4], (t) => 1.4 - t, '#ffffff');
  lapLanh([[14, 16], [50, 14], [23, 7], [43, 8], [13, 44], [51, 46], [47, 34]], '#fff0a0', true); chamSang(18, '#fff8d0', '#ffffff', 4, 56);
  beTen(K, 'Chén Thánh', 'Ban Lực');
});

the('Vàng Nung Chảy', () => {
  const base = troi(2106, 'do', 8);
  hao(32, 20, 3, '#8c2018');
  gach(34, 62, '#48241c', '#1c0c08');
  dat('#2c1410', '#8c4830');
  // vạc vàng nghiêng rót
  sprite(base, '#0c0808', () => { ell(24, 24, 17, 13, '#3c404c'); rect(7, 17, 34, 6, '#585c6c'); });
  ell(24, 18, 15, 4, '#ffb820'); ell(22, 17, 9, 2, '#fff080'); line(9, 28, 16, 34, '#7c8094');
  hai((s) => stroke([24 + s * 14, 20], [24 + s * 20, 14], [24 + s * 10, 11], () => .8, '#8c90a4'));
  sprite(base, '#8c3c04', () => { stroke([39, 20], [52, 24], [48, 42], (t) => 2 + t * 1.6, '#ffc020'); stroke([48, 42], [46, 52], [46, 60], () => 3.4, '#ffc020'); ell(42, 62, 18, 4.4, '#ffc020'); });
  stroke([42, 21], [50, 27], [47, 44], () => .6, '#fff8a0'); ell(42, 61, 10, 2, '#fff080');
  for (const [x, y] of [[54, 52], [33, 55], [58, 57], [28, 60], [52, 40]]) { ell(x, y, 1.8, 2.2, '#ffd030'); px(x - 1, y - 1, '#ffffff'); }
  lua(base, 12, 58, 5); lua(base, 23, 60, 6); lua(base, 7, 48, 3);
  chamSang(24, '#ffb030', '#fff0a0', 4, 50); lapLanh([[46, 12], [56, 30], [14, 8]], '#ffe870', true);
  beTen(K, 'Vàng Nung', 'Chảy');
});

/* ---------- 2 sao ---------- */
the('Áo Choàng Hoàng Kim', () => {
  const base = troi(2107, 'dem', 26);
  hao(32, 34, 2, '#3048a0');
  thong(7, 62, 34, '#142c48', '#3c6888'); thong(58, 62, 28, '#142c48', '#3c6888');
  dat('#1c3048', '#587898');
  chibi(base, { kieu: 'vay', ao: '#4858b8', ao2: '#a8b8f0', toc: 'dai', mauToc: '#8c5420', mauMat: '#185848', kieuMat: 'nham' });
  // tấm khăn vàng che thân
  sprite(base, '#6c3c04', () => poly([[10, 40], [24, 33], [32, 38], [40, 33], [54, 40], [52, 58], [44, 54], [32, 62], [20, 54], [12, 58]], '#ffc830'));
  for (const [a, b, c, d] of [[14, 42, 20, 54], [24, 37, 32, 58], [40, 37, 34, 56], [50, 42, 44, 52]]) line(a, b, c, d, '#d89010');
  for (const x of [13, 21, 32, 43, 51]) px(x, 44, '#fff8c0');
  hai((s) => tayVe(base, [32 + s * 9, 38], [32 + s * 20, 36], [32 + s * 19, 42], '#ffc830'));
  // mũi tên phép bị chặn lại
  for (const [x, y, s] of [[4, 24, 1], [60, 30, -1]]) { line(x, y, x + s * 8, y + 4, '#c080ff'); ell(x + s * 9, y + 5, 2.4, 2.4, '#e8c8ff'); lapLanh([[x + s * 11, y + 6]], '#ffe870', true); }
  vong(32, 40, 27, 26, '#ffe890', .12);
  lapLanh([[10, 12], [54, 12], [32, 8]], '#fff0a0', true);
  beTen(K, 'Áo Choàng', 'Hoàng Kim');
});

the('Đàn Tiên Mê Hoặc', () => {
  const base = troi(2108, 'rung', 10);
  hao(32, 30, 2, '#1c6448'); trang(32, 18, 11, '#f0ffd0', '#68c890');
  cayTron(6, 22, 11, '#14503c', '#2c8058'); cayTron(58, 26, 11, '#14503c', '#2c8058');
  dat('#24482c', '#80b860');
  // nấm đỏ
  for (const [x, y, r] of [[10, 60, 5], [54, 61, 4], [17, 64, 3]]) { rect(x - 1, y, 3, 4, '#f4ecd8'); sprite(base, '#3a0808', () => poly([[x - r, y], [x - r * .5, y - r], [x + r * .5, y - r], [x + r, y]], '#d83c30')); px(x - 2, y - 2, '#ffffff'); px(x + 2, y - 3, '#ffffff'); }
  chibi(base, { x: 29, kieu: 'vay', ao: '#9868c8', ao2: '#e8d0f8', dai: VANG, toc: 'dai', mauToc: '#d8e4f0', mauMat: '#482868', kieuMat: 'cuoi' });
  hai((s) => sprite(base, '#2c1c08', () => poly([[29 + s * 9, 25], [29 + s * 17, 19], [29 + s * 10, 30]], DA)));
  for (const [a, c] of [[21, '#ff90b0'], [25, '#fff0a0'], [29, '#ff90b0'], [33, '#fff0a0'], [37, '#ff90b0']]) { sprite(base, '#2c1c38', () => ell(a, a === 29 ? 15 : a === 25 || a === 33 ? 16 : 18, 2.2, 2.2, c)); }
  // đàn hạc
  sprite(base, '#3a1c04', () => { stroke([37, 58], [37, 34], [40, 33], () => 1.6, VANG); stroke([40, 33], [50, 30], [55, 40], () => 1.6, VANG); stroke([55, 40], [50, 54], [37, 58], () => 1.6, VANG); });
  for (let x = 41; x < 54; x += 3) line(x, 34, x, 56 - (x - 41) * .9, '#fff8d0');
  tayVe(base, [20, 40], [24, 54], [42, 46], '#9868c8'); tayVe(base, [38, 40], [46, 36], [47, 43], '#9868c8');
  for (const [x, y, c] of [[46, 20, '#a8f0ff'], [53, 12, '#ffd0f0'], [13, 30, '#fff0a0'], [10, 42, '#a8f0ff'], [56, 26, '#fff0a0']]) { ell(x, y + 4, 1.8, 1.4, c); line(x + 1, y + 4, x + 1, y - 1, c); line(x + 1, y - 1, x + 4, y + 1, c); }
  lapLanh([[20, 6], [42, 7]], '#e8ff90', true);
  beTen(K, 'Đàn Tiên', 'Mê Hoặc');
});

the('Đá Thiêng Đổi Chỗ', () => {
  const base = troi(2109, 'binhminh', 14);
  hao(32, 30, 2, '#c890a8'); trang(32, 36, 12, '#fff4c8', '#f8b890');
  dat('#48683c', '#a8c870', 54);
  const tru = (x, y, w, h) => { sprite(base, '#181c28', () => rect(x, y, w, h, '#8c94a4')); line(x + 1, y + 1, x + 1, y + h - 2, '#c0c8d4'); line(x + w - 2, y + 2, x + w - 2, y + h - 2, '#5c6478'); };
  tru(5, 30, 9, 34); tru(50, 30, 9, 34); tru(3, 23, 24, 7); tru(37, 23, 24, 7); tru(18, 40, 8, 22); tru(38, 40, 8, 22);
  // dấu khắc phát sáng và hai viên đá đổi chỗ
  for (const [x, y] of [[9, 40], [54, 40], [21, 48], [42, 48]]) { line(x, y, x, y + 6, '#70f0ff'); line(x - 2, y + 2, x + 2, y + 4, '#70f0ff'); }
  quaCau(base, 20, 13, 5, '#48d8f0', '#c8f8ff'); quaCau(base, 45, 13, 5, '#f8a830', '#ffe8a0');
  stroke([23, 7], [33, 0], [43, 7], () => .5, '#ffffff'); line(43, 7, 39, 6, '#ffffff'); line(43, 7, 42, 3, '#ffffff');
  stroke([43, 19], [33, 27], [23, 19], () => .5, '#ffffff'); line(23, 19, 27, 20, '#ffffff'); line(23, 19, 24, 23, '#ffffff');
  thu(base, { x: 32, y: 50, r: 6, mau: '#f0ece0', bung: '#ffffff', tai: 'dai' });
  lapLanh([[8, 10], [56, 10], [32, 36]], '#c8f8ff', true);
  beTen(K, 'Đá Thiêng', 'Đổi Chỗ');
});

the('Nhẫn Vàng Gọi Tinh', () => {
  const base = troi(2110, 'tim', 22);
  hao(32, 28, 2, '#54288c');
  dat('#2c1c48', '#8064b0');
  vong(32, 62, 26, 5, '#ffd860', .06); vong(32, 62, 19, 3.4, '#c89828', .08);
  // chiếc nhẫn lớn
  sprite(base, '#4c2804', () => ell(32, 34, 20, 20, '#ffc828'));
  ell(32, 34, 14, 14, '#4c2484'); ell(32, 34, 13, 13, '#341468');
  vong(32, 34, 17, 17, '#fff4a0', .2); stroke([17, 28], [20, 18], [30, 15], () => .6, '#ffffff');
  sprite(base, '#04283c', () => poly([[25, 12], [39, 12], [43, 17], [32, 26], [21, 17]], '#40c8f0'));
  poly([[27, 14], [33, 14], [29, 19]], '#c8f8ff');
  // tiểu yêu hiện ra trong lòng nhẫn
  chibi(base, { x: 32, y: 36, da: '#b8e888', kieu: 'none', toc: 'troc', mauMat: '#2c3c08' });
  hai((s) => sprite(base, '#1c3408', () => poly([[32 + s * 9, 34], [32 + s * 18, 29], [32 + s * 10, 40]], '#b8e888')));
  sprite(base, '#3a1c04', () => poly([[24, 30], [32, 21], [40, 30]], '#d85828')); rect(24, 30, 17, 2, VANG);
  stroke([32, 46], [24, 52], [30, 58], (t) => 3 - 2.6 * t, '#b8e888');
  lapLanh([[9, 12], [55, 14], [8, 48], [56, 46], [44, 6]], '#ffe870', true);
  beTen(K, 'Nhẫn Vàng', 'Gọi Tinh');
});

/* ---------- 1 sao ---------- */
the('Bàn Tròn Triệu Tập', () => {
  const base = troi(2111, 'dem', 18);
  gach(20, 62, '#5c5464', '#38303c');
  for (const x of [8, 48]) { sprite(base, '#1c0808', () => poly([[x, 8], [x + 9, 8], [x + 9, 28], [x + 4.5, 24], [x, 28]], x < 30 ? '#c42438' : '#2f5fc0')); ell(x + 4.5, 16, 2.4, 2.4, VANG); }
  dat('#4c3424', '#a87c54');
  sprite(base, '#1c0c04', () => { ell(32, 46, 27, 11, '#a86c34'); poly([[24, 54], [40, 54], [38, 66], [26, 66]], '#7c4c24'); });
  ell(32, 44, 24, 8.4, '#c8904c'); vong(32, 44, 16, 5.6, '#7c4c24', .09);
  for (let i = 0; i < 6; i++) { const a = i * Math.PI / 3; line(32, 44, 32 + Math.cos(a) * 23, 44 + Math.sin(a) * 8, '#8c5828'); }
  // ba viên xúc xắc đổi mặt
  for (const [x, y, c, n] of [[18, 32, '#e84848', 2], [32, 22, '#f8f4e8', 3], [46, 32, '#48a0e8', 1]]) { sprite(base, '#180c14', () => rect(x - 5, y - 5, 11, 11, c)); for (const [a, b] of [[[0, 0]], [[-2, -2], [2, 2]], [[-3, -3], [0, 0], [3, 3]]][n - 1]) rect(x + a, y + b, 2, 2, n === 3 ? '#24203c' : '#ffffff'); }
  for (const [x, y] of [[18, 40], [32, 31], [46, 40]]) line(x, y, x, y + 2, '#fff0a0');
  lapLanh([[25, 14], [40, 14], [10, 38], [54, 40]], '#fff0a0');
  beTen(K, 'Bàn Tròn', 'Triệu Tập');
});

the('Suối Tiên Hồi Sức', () => {
  const base = troi(2112, 'ngoc', 16);
  cayTron(8, 20, 10, '#1c6450', '#40a078'); cayTron(56, 18, 10, '#1c6450', '#40a078');
  nui(32, 46, 24, 22, '#546c74', '#a0c0c0');
  dat('#2c6848', '#90d078', 52);
  sprite(base, '#082c48', () => { poly([[27, 26], [37, 26], [40, 52], [24, 52]], '#68d0f0'); ell(32, 56, 24, 8, '#48b0e0'); });
  for (const x of [29, 33, 36]) line(x, 28, x + (x - 32) * .5, 50, '#e8fcff');
  vong(32, 56, 18, 5, '#c8f4ff', .1); vong(32, 56, 9, 2.4, '#e8fcff', .2);
  hai((s) => sprite(base, '#182830', () => ell(32 + s * 25, 57, 7, 5, '#8c9ca0')));
  // lá sen và chú ếch khoẻ lại
  ell(19, 57, 7, 2.4, '#48a848');
  sprite(base, '#0c280c', () => ell(19, 52, 5, 4, '#78d048')); hai((s) => { ell(19 + s * 3, 48, 2.2, 2.2, '#78d048'); px(19 + s * 3, 48, '#102008'); }); line(17, 53, 21, 53, '#285c18');
  for (const [x, y] of [[42, 24], [47, 36], [20, 30], [15, 40]]) { line(x - 2, y, x + 2, y, '#a8ffb0'); line(x, y - 2, x, y + 2, '#a8ffb0'); }
  lapLanh([[32, 20], [44, 52], [52, 30]], '#e8ffff');
  beTen(K, 'Suối Tiên', 'Hồi Sức');
});

the('Tiểu Yêu Thợ Vàng', () => {
  const base = troi(2113, 'khuya', 8);
  gach(0, 62, '#3c3040', '#201828');
  dat('#2c2028', '#786068');
  for (const [x, y] of [[7, 60], [13, 62], [10, 56], [55, 61], [49, 63], [57, 56]]) { sprite(base, '#4c2804', () => ell(x, y, 4, 2.4, '#ffc828')); px(x - 1, y - 1, '#fff8c0'); }
  chibi(base, { x: 30, y: 30, da: '#c8e890', kieu: 'tunic', ao: '#a85c28', ao2: '#f0d890', dai: '#4c2c14', toc: 'troc', mauMat: '#2c3c08' });
  hai((s) => sprite(base, '#1c3408', () => poly([[30 + s * 9, 28], [30 + s * 19, 22], [30 + s * 10, 34]], '#c8e890')));
  sprite(base, '#1c2c38', () => { poly([[20, 24], [22, 17], [38, 17], [40, 24]], '#4878a0'); ell(30, 24, 11, 1.6, '#38607c'); });
  quaCau(base, 30, 19, 2.4, '#fff080', '#ffd040');
  // cuốc và quặng vàng
  sprite(base, '#1c0c04', () => line(48, 56, 52, 26, '#8c5c30'));
  sprite(base, '#10141c', () => stroke([42, 30], [52, 20], [60, 30], (t) => 1.8 - Math.abs(t - .5) * 2.6, '#c0c8d8'));
  tayVe(base, [39, 42], [48, 46], [50, 42], '#a85c28', '#c8e890');
  sprite(base, '#4c2804', () => poly([[14, 48], [18, 40], [26, 42], [27, 50], [20, 53]], '#ffc828')); line(18, 42, 21, 47, '#fff8a0');
  tayVe(base, [21, 42], [12, 48], [17, 51], '#a85c28', '#c8e890');
  lapLanh([[18, 40], [52, 14], [8, 52], [44, 34]], '#ffe870');
  beTen(K, 'Tiểu Yêu', 'Thợ Vàng');
});
