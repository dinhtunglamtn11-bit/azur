// Hình của bản mở rộng ngoài bộ 7: 6 lá tiếp viện, 8 quân đặc biệt, 13 chân dung đối thủ chương 8-9, 3 quái khổng lồ.
import { rnd, px, rect, paint, ell, poly, line, stroke, checker, sprite, trang, mat, maHong, lapLanh, may, the } from '../the-but.js';
import { MAU_BO, DA, VANG, VANG_SANG, hai, beTen, troi, hao, dat, nui, thong, cayTron, lauDai, bien, gach, vanGo, roi, chamSang, longDen, vong, tayVe, kiem, gay, sachMo, lua, quaCau, chibi, thu } from './the-ve-chung.js';
import { matTrong } from './the-ve-viet.js';

const D = MAU_BO.dich, TR = { trim: '#ffe8a0', edge: '#c83828', plate: '#4a1420', dark: '#1c060c', text: '#fff6dc' };

/* ==================== lá tiếp viện ==================== */
the('Đại Thánh Cân Đẩu Vân', () => {
  const base = troi(7201, 'hoanghon', 18); hao(32, 24, 5, '#b04048', '#ffc060', '#fff0a0');
  for (const [x, y, r] of [[14, 60, 15], [32, 64, 18], [50, 60, 15], [32, 57, 12]]) may(x, y, r, '#ffd878', '#fff8d8');
  chibi(base, { y: 25, kieu: 'giap', ao: '#d8a030', dai: '#c83828', choang: '#d83020', toc: 'troc', da: '#ffd8a8', kieuMat: 'cuoi', giay: '#241018' });
  // lông khỉ quanh mặt, vòng kim cô, hai lông trĩ
  sprite(base, '#2c1408', () => { for (let a = 0; a < 6.28; a += .2) if (Math.sin(a) > -.99) ell(32 + Math.cos(a) * 11, 25 + Math.sin(a) * 11, 2.2, 2.2, '#b87030'); }); hai((s) => sprite(base, '#2c1408', () => { ell(32 + s * 13, 25, 3.4, 4, '#b87030'); ell(32 + s * 13, 25, 1.6, 2.2, '#ffc898'); }));
  rect(22, 16, 21, 3, VANG); px(32, 15, '#ff4030'); px(32, 16, '#ff4030'); hai((s) => sprite(base, '#5a1408', () => stroke([32 + s * 4, 15], [32 + s * 10, 0], [32 + s * 25, 4], (t) => 1.6 - t, '#e84030')));
  tayVe(base, [41, 37], [50, 36], [51, 30], '#d8a030'); sprite(base, '#3a0c08', () => { line(38, 58, 60, 6, '#d83828'); line(39, 58, 61, 6, '#f05040'); }); for (const [x, y] of [[38, 57], [59, 8]]) ell(x, y, 2.4, 2.4, VANG);
  lapLanh([[8, 14], [10, 44], [57, 20]], '#fff4b0', true); beTen(MAU_BO.anh && TR, 'Đại Thánh', 'Cân Đẩu Vân');
});
the('Robin Hood Rừng Xanh', () => {
  const base = troi(7202, 'rung', 10); hao(32, 24, 4, '#2c6c48', '#d8f088'); cayTron(8, 24, 14, '#1c5c30', '#58a848'); cayTron(57, 22, 14, '#1c5c30', '#58a848'); dat('#2c4c24', '#6ca048', 60);
  chibi(base, { kieu: 'tunic', ao: '#3c8c3c', ao2: '#e8d8a0', dai: '#7c4c20', choang: '#1c5c30', toc: 'ngan', mauToc: '#b86830', kieuMat: 'mo' });
  sprite(base, '#0c2410', () => { poly([[17, 20], [44, 14], [50, 19], [40, 20], [24, 22]], '#3c8c3c'); poly([[23, 18], [34, 8], [43, 16]], '#4ca048'); }); sprite(base, '#5a1408', () => stroke([38, 14], [46, 6], [54, 6], (t) => 1.6 * (1 - t) + .4, '#e84030'));
  sprite(base, '#2c1404', () => { stroke([51, 20], [64, 38], [51, 57], () => 1.4, '#a86830'); }); line(51, 20, 47, 38, '#fff4d8'); line(47, 38, 51, 57, '#fff4d8'); line(38, 39, 60, 38, '#e8d8a0'); poly([[59, 35], [64, 38], [59, 41]], '#d8e8f8'); hai((s) => tayVe(base, [32 + s * 9, 38], [32 + s * 14, 42], [32 + s * 16, 39], '#3c8c3c'));
  sprite(base, '#3c2408', () => { ell(12, 58, 6, 5, '#a87838'); rect(10, 51, 5, 3, '#7c5020'); }); for (const [x, y] of [[8, 63], [15, 64], [19, 62]]) ell(x, y, 1.8, 1.4, VANG); beTen(MAU_BO.anh, 'Robin Hood', 'Rừng Xanh');
});
the('Momotaro Quả Đào', () => {
  const base = troi(7203, 'ngay', 8); hao(32, 28, 4, '#a8d8f0', '#ffffff'); nui(12, 60, 22, 22, '#4c8ca8', '#d8f0f8'); nui(54, 60, 22, 28, '#4c8ca8', '#d8f0f8'); dat('#4c8c40', '#98d068', 60);
  sprite(base, '#7c2440', () => { ell(24, 40, 17, 20, '#ff98a8'); ell(40, 40, 17, 20, '#ffb0b8'); poly([[26, 18], [38, 18], [32, 12]], '#ff98a8'); }); stroke([32, 20], [29, 38], [32, 58], () => .7, '#e06080'); hai((s) => sprite(base, '#143c14', () => ell(32 + s * 9, 14, 8, 3, '#58b848')));
  chibi(base, { y: 30, kieu: 'kimono', ao: '#e85030', ao2: '#ffffff', dai: '#2c4c98', toc: 'bui', mauToc: '#1c1418' }); rect(22, 22, 21, 3, '#ffffff'); ell(32, 23, 2.6, 2.4, '#ff7890');
  // chó, khỉ, trĩ
  thu(base, { x: 11, y: 49, r: 5.4, mau: '#f0e8d8', bung: '#ffffff', mauTai: '#d89870' }); thu(base, { x: 53, y: 49, r: 5.4, mau: '#b07040', bung: '#ffd8a8', tai: 'tron' }); sprite(base, '#1c3c24', () => { ell(52, 27, 4.6, 3, '#38a060'); ell(56, 24, 2.4, 2.4, '#d83838'); stroke([49, 27], [43, 28], [40, 33], () => 1, '#d8a040'); }); px(57, 24, '#fff'); beTen(MAU_BO.nhat, 'Momotaro', 'Quả Đào');
});
the('Hổ Già Hút Tẩu', () => {
  const base = troi(7204, 'dem', 26); trang(48, 14, 9, '#fff0c0', '#48588c'); hao(32, 30, 4, '#24407c', '#c8d8f8'); nui(10, 62, 24, 24, '#1c3448', '#4c7088'); thong(6, 62, 22, '#143028', '#3c7858'); dat('#2c4434', '#588068', 60);
  thu(base, { x: 30, y: 32, r: 14, mau: '#f09830', bung: '#fff0d8', tai: 'tron', mauTai: '#ffd0a0', mauMat: '#3c2408' });
  for (const [a, b, c, d] of [[27, 20, 28, 25], [30, 19, 30, 25], [33, 20, 32, 25], [16, 30, 21, 31], [16, 34, 21, 34], [44, 30, 39, 31], [44, 34, 39, 34], [17, 52, 22, 53], [43, 52, 38, 53], [18, 57, 23, 57], [42, 57, 37, 57]]) { line(a, b, c, d, '#3c1c08'); line(a + 1, b, c + 1, d, '#3c1c08'); }
  hai((s) => { stroke([30 + s * 4, 26], [30 + s * 8, 23], [30 + s * 11, 26], () => 1, '#ffffff'); line(30 + s * 7, 38, 30 + s * 17, 37, '#ffffff'); line(30 + s * 7, 40, 30 + s * 17, 42, '#ffffff'); });
  sprite(base, '#1c0c04', () => { stroke([34, 41], [46, 48], [56, 44], () => 1, '#8c5430'); rect(54, 38, 6, 6, '#d8a838'); }); for (const [x, y, r] of [[57, 33, 3], [54, 27, 4], [58, 20, 5]]) ell(x, y, r, r * .7, '#c8d0e8'); beTen(MAU_BO.han, 'Hổ Già', 'Hút Tẩu');
});
the('Gà Trống Gô-loa', () => {
  const base = troi(7205, 'binhminh', 8); ell(32, 40, 25, 25, '#ffd878'); ell(32, 40, 18, 18, '#fff0b0'); hao(32, 40, 3, '#ffc070', '#fff', '#fff'); lauDai(54, 60, '#c8a8c0', '#8c4c80'); dat('#6c8c40', '#b8d068', 60);
  sprite(base, '#3c0c14', () => { for (let i = 0; i < 5; i++) stroke([20, 46], [6 - i, 36 - i * 3], [6 + i * 4, 20 - i * 2 + (i > 2 ? 4 : 0)], (t) => 3 - t * 2, ['#2c4cb8', '#4870d8', '#e8e8f8', '#e84048', '#b82838'][i]); ell(28, 46, 13, 10, '#e8e8f8'); poly([[30, 46], [30, 24], [40, 20], [42, 46]], '#e8e8f8'); ell(36, 23, 7, 6.4, '#e8e8f8'); });
  sprite(base, '#3c0c14', () => { ell(26, 46, 8, 6, '#3c60c8'); }); line(20, 48, 31, 49, '#88a8f0'); for (let j = 28; j < 44; j += 4) line(32, j, 40, j + 2, '#c0c0dc');
  sprite(base, '#5a0810', () => { for (const [x, y] of [[31, 16], [35, 13], [39, 14], [42, 17]]) ell(x, y, 2.6, 3.4, '#e83038'); ell(41, 30, 2.2, 3.4, '#e83038'); }); sprite(base, '#7c4808', () => { poly([[42, 20], [54, 17], [43, 24]], '#ffb830'); poly([[42, 25], [52, 28], [42, 28]], '#f09820'); }); mat(37, 22, 1.8);
  for (const x of [24, 32]) { line(x, 56, x, 63, '#e89820'); line(x - 3, 64, x + 3, 64, '#e89820'); } for (const r of [6, 10, 14]) for (let a = -.7; a < .8; a += .2) px(48 + Math.cos(a) * r, 22 + Math.sin(a) * r, '#d84060'); beTen(MAU_BO.phap, 'Gà Trống', 'Gô-loa');
});
the('Hải Đăng Dẫn Lối', () => {
  const base = troi(7206, 'dem', 30); poly([[32, 20], [0, 6], [0, 24]], '#fff0a0'); poly([[32, 20], [64, 8], [64, 28]], '#fff0a0'); paint((x, y) => checker(x, y) && y < 34 && Math.abs(y - 20) < Math.abs(x - 32) * .55, '#5468a8', 0, 0, 63, 40); bien(52, '#102c54', '#5c8cc0');
  sprite(base, '#1c1008', () => poly([[14, 66], [20, 54], [44, 54], [52, 66]], '#6c6470')); for (const [x, y] of [[22, 58], [34, 60], [42, 57]]) line(x, y, x + 5, y, '#a09cac');
  sprite(base, '#241018', () => { poly([[25, 56], [28, 26], [36, 26], [39, 56]], '#f8f0e0'); }); for (const y of [30, 40, 50]) poly([[27 - (y - 26) * .1, y], [37 + (y - 26) * .1, y], [38 + (y - 26) * .1, y + 5], [26 - (y - 26) * .1, y + 5]], '#d83838');
  sprite(base, '#241018', () => { rect(25, 23, 15, 3, '#3c3c4c'); rect(28, 14, 9, 9, '#ffe060'); poly([[26, 14], [32, 6], [39, 14]], '#d83838'); }); ell(32, 18, 3, 3, '#ffffff'); rect(31, 50, 4, 6, '#4c2c18');
  sprite(base, '#1c0c04', () => poly([[50, 50], [62, 50], [59, 55], [52, 55]], '#8c5430')); poly([[56, 49], [56, 40], [62, 48]], '#f0e4c8'); lapLanh([[32, 18], [10, 40]], '#fff8c0', true); beTen(MAU_BO.nghe, 'Hải Đăng', 'Dẫn Lối');
});

/* ==================== quân đặc biệt ==================== */
the('Người Cầm Đèn', () => {
  const base = troi(7301, 'khuya', 26); for (const x of [5, 14, 52, 60]) { rect(x, 6, 3, 58, '#0c0c24'); ell(x, 8, 9, 10, '#141438'); } dat('#1c2034', '#3c4468', 60); ell(32, 40, 25, 24, '#3c2c4c'); ell(32, 40, 18, 18, '#7c5038');
  chibi(base, { x: 27, kieu: 'robe', ao: '#8c4c6c', ao2: '#ffe0c0', dai: '#e8b848', toc: 'haibui', mauToc: '#241420', mieng: 'cuoi' }); sprite(base, '#2c1404', () => line(38, 44, 50, 26, '#a86c34')); tayVe(base, [36, 38], [41, 42], [42, 39], '#8c4c6c');
  line(50, 26, 50, 32, '#d8a848'); sprite(base, '#5a1408', () => { ell(50, 40, 7, 8, '#ff9030'); rect(47, 31, 7, 3, VANG); rect(47, 47, 7, 3, VANG); }); ell(50, 40, 4, 5, '#ffe880'); ell(50, 41, 1.8, 2.6, '#ffffff'); chamSang(16, '#ffd060', '#fff4b0', 20, 58); beTen(D, 'Người', 'Cầm Đèn');
});
for (const [ten, a, b, c, dau] of [['Ấn Đỏ', '#e83c38', '#ffb0a0', 'do', 0], ['Ấn Xanh', '#30b878', '#b8ffd8', 'ngoc', 1], ['Ấn Vàng', '#f0b020', '#fff4a8', 'vang', 2]]) the(ten, () => {
  const base = troi(7310 + dau, c, 12); hao(32, 34, 4, a, b); dat('#28242c', '#585060', 60); vong(32, 60, 24, 5, a, .05);
  // bia đá dán bùa
  sprite(base, '#100c14', () => { poly([[14, 62], [16, 18], [24, 10], [40, 10], [48, 18], [50, 62]], '#6c6878'); rect(10, 59, 44, 6, '#545060'); }); line(17, 20, 24, 12, '#a8a4b8'); line(24, 11, 39, 11, '#a8a4b8'); for (const [x, y] of [[20, 50], [42, 44], [18, 34]]) line(x, y, x + 4, y + 4, '#3c3848');
  sprite(base, '#2c1804', () => rect(23, 15, 19, 40, '#fff0c0')); rect(25, 17, 15, 2, a); rect(25, 51, 15, 2, a);
  if (dau === 0) { poly([[32, 21], [38, 34], [26, 34]], a); ell(32, 40, 6, 6, a); ell(32, 40, 3, 3, '#fff0c0'); } else if (dau === 1) { vong(32, 30, 6, 6, a, .05); vong(32, 30, 5, 5, a, .05); line(32, 36, 32, 48, a); line(33, 36, 33, 48, a); line(27, 42, 38, 42, a); } else { line(32, 21, 27, 33, a); line(33, 21, 28, 33, a); line(27, 33, 38, 32, a); line(38, 32, 31, 48, a); line(37, 32, 30, 48, a); }
  quaCau(base, 32, 8, 3.6, a, b); for (const s of [-1, 1]) for (let j = 24; j < 58; j += 8) quaCau(base, 32 + s * 24, j, 1.6, a, b); lapLanh([[8, 14], [56, 14]], b, true); beTen(D, 'Ấn', ten.slice(3));
});
const cao = (base, x, y, r, c = '#f8f0f8', bung = '#ffffff', duoi = 1, mauDuoi = '#ffb0c8') => {
  for (let i = 0; i < duoi; i++) { const g = duoi === 1 ? -.7 : -2.75 + i * 2.35 / (duoi - 1), l = r * (duoi > 1 ? 2.35 : 1.8), ex = x + Math.cos(g) * l, ey = y + r * .7 + Math.sin(g) * l; sprite(base, '#3c1c34', () => stroke([x + Math.cos(g) * 3, y + r * 1.6], [x + Math.cos(g) * l * .9 + (Math.cos(g) > 0 ? 3 : -3), y + r * 1.3 + Math.sin(g) * l * .3], [ex, ey], (t) => r * (.16 + Math.sin(t * 2.7) * .22), (t) => (t > .78 ? mauDuoi : c))); }
  thu(base, { x, y, r, mau: c, bung, mauTai: '#f890a8', vien: '#3c1c34', mauMat: '#a81838' }); const k = r / 11;
  hai((s) => { line(x + s * 3 * k, y - 5 * k, x + s * 8 * k, y - 6 * k, '#d82848'); px(x + s * 9 * k, y + 2, '#d82848'); }); ell(x, y - 5 * k, 1.5 * k, 2 * k, '#d82848');
};
the('Phân Thân Hồ Ly', () => { const base = troi(7304, 'tim', 20); hao(32, 34, 2, '#6c3890', '#f0b8f0'); dat('#2c1c44', '#6c4c90', 60); cao(base, 32, 33, 11, '#c8a8e8', '#e8d8ff', 3, '#ff90d0'); paint((x, y) => checker(x, y) && y > 44, '#5c3c80', 8, 44, 56, 66); lua(base, 9, 26, 3, '#a858f0', '#f0d0ff'); lua(base, 55, 24, 3, '#a858f0', '#f0d0ff'); beTen(D, 'Phân Thân', 'Hồ Ly'); });
the('Mảnh Thời Gian', () => {
  const base = troi(7305, 'xam', 20); hao(32, 34, 2, '#58708c', '#ffe8a8'); dat('#303844', '#687888', 60);
  sprite(base, '#241808', () => { poly([[14, 28], [26, 12], [46, 14], [54, 30], [44, 40], [46, 54], [28, 58], [20, 46]], '#e8d8a8'); }); poly([[17, 28], [27, 15], [44, 17], [50, 30], [41, 38], [42, 51], [30, 54], [23, 44]], '#fff8e0'); for (const [x, y] of [[28, 19], [44, 22], [21, 30], [47, 31], [32, 51]]) rect(x, y, 2, 3, '#7c5c28');
  line(34, 36, 28, 22, '#3c2410'); line(35, 36, 29, 22, '#3c2410'); line(34, 36, 45, 30, '#3c2410'); ell(34, 36, 2.6, 2.6, VANG); hai((s) => { ell(34 + s * 6, 41, 1.8, 2, '#3c2410'); px(34 + s * 6, 40, '#fff'); }); line(31, 46, 37, 46, '#3c2410'); line(20, 46, 27, 39, '#a89868'); line(46, 40, 40, 34, '#a89868');
  for (const [x, y] of [[8, 18], [57, 46], [9, 48], [56, 14]]) poly([[x, y - 4], [x + 4, y], [x, y + 3], [x - 3, y]], '#e8d8a8'); beTen(D, 'Mảnh', 'Thời Gian');
});
const caDu = (base, x, y, k, c, hi, s = 1) => { sprite(base, '#081c2c', () => { ell(x, y, 13 * k, 9 * k, c); poly([[x - s * 11 * k, y], [x - s * 21 * k, y - 9 * k], [x - s * 18 * k, y], [x - s * 21 * k, y + 9 * k]], c); poly([[x - 4 * k, y - 7 * k], [x + 1 * k, y - 16 * k], [x + 6 * k, y - 7 * k]], c); }); ell(x + s * 1 * k, y + 4 * k, 9 * k, 4 * k, hi); sprite(base, '#3c0810', () => poly([[x + s * 13 * k, y - 1 * k], [x + s * 4 * k, y + 1 * k], [x + s * 11 * k, y + 6 * k]], '#a81c30')); for (let i = 0; i < 3; i++) { const a = x + s * (6 + i * 2.6) * k; poly([[a - 1.2 * k, y + .4 * k], [a + 1.2 * k, y], [a, y + 3 * k]], '#ffffff'); } ell(x + s * 6 * k, y - 4 * k, 2.4 * k, 2.4 * k, '#ffe040'); px(x + s * 6 * k, y - 4 * k, '#1c0808'); line(x + s * 3 * k, y - 8 * k, x + s * 9 * k, y - 6 * k, '#081c2c'); };
the('Cá Con Răng Nhọn', () => { const base = troi(7306, 'bien', 8); for (let i = 0; i < 22; i++) vong(4 + rnd() * 56, 4 + rnd() * 58, 1.4, 1.4, '#a8e8f0', .8); for (const x of [6, 14, 52, 59]) stroke([x, 66], [x + 4, 52], [x - 2, 40], () => 1.2, '#2c8c68'); caDu(base, 18, 18, .55, '#4878a8', '#a8d8e8', 1); caDu(base, 48, 52, .55, '#4878a8', '#a8d8e8', -1); caDu(base, 31, 35, 1.25, '#3c98b8', '#c8f0f0', 1); beTen(D, 'Cá Con', 'Răng Nhọn'); });
the('Rễ Quái', () => { const base = troi(7307, 'rung', 6); dat('#2c1c10', '#6c4c2c', 58); for (const [a, b, c, w] of [[[10, 64], [4, 34], [16, 14], 4], [[54, 64], [62, 36], [48, 12], 4], [[32, 66], [24, 40], [34, 18], 7], [[22, 66], [18, 48], [8, 42], 3], [[44, 66], [48, 50], [58, 46], 3]]) sprite(base, '#140c04', () => stroke(a, b, c, (t) => w * (1 - t * .75), '#7c5430')); for (let i = 0; i < 9; i++) line(29 + (i % 3) * 2, 60 - i * 4, 32 + (i % 3) * 2, 56 - i * 4, '#b88450'); hai((s) => { ell(31 + s * 4, 44, 2.6, 2, '#ffb020'); px(31 + s * 4, 44, '#1c0808'); line(31 + s * 7, 40, 31 + s * 2, 42, '#140c04'); }); poly([[26, 50], [36, 50], [31, 54]], '#1c0804'); for (const [x, y] of [[16, 13], [48, 11], [34, 17], [8, 41]]) { sprite(base, '#0c2c10', () => ell(x, y, 4, 2.4, '#58b040')); } beTen(D, 'Rễ', 'Quái'); });

/* ==================== chân dung đối thủ ==================== */
the('Hồn Canh Miếu', () => {
  const base = troi(7401, 'khuya', 20); trang(14, 14, 8, '#d8e8ff', '#384880'); sprite(base, '#0c0818', () => { rect(8, 28, 5, 36, '#5c2430'); rect(51, 28, 5, 36, '#5c2430'); poly([[0, 28], [8, 18], [56, 18], [64, 28], [58, 31], [6, 31]], '#4c3454'); }); dat('#181c30', '#3c4868', 60); longDen(base, 12, 42, '#58c8a0'); longDen(base, 52, 42, '#58c8a0');
  sprite(base, '#1c3c4c', () => { ell(32, 28, 13, 13, '#c8f0f0'); poly([[19, 30], [45, 30], [50, 58], [44, 53], [38, 62], [32, 55], [26, 62], [20, 53], [14, 58]], '#a8dce4'); }); hai((s) => { ell(32 + s * 5, 27, 3, 3.6, '#143040'); px(32 + s * 5 - 1, 25, '#80ffe0'); maHong(32 + s * 9, 33); sprite(base, '#1c3c4c', () => stroke([32 + s * 11, 38], [32 + s * 19, 40], [32 + s * 18, 34], (t) => 3 - t * 1.4, '#c8f0f0')); }); ell(32, 35, 2.4, 3, '#143040');
  sprite(base, '#100808', () => { poly([[18, 20], [46, 20], [41, 11], [23, 11]], '#2c2838'); rect(15, 19, 35, 3, '#2c2838'); }); rect(23, 16, 19, 2, '#d83c40'); lua(base, 8, 54, 3, '#38e8b0', '#e8fff8'); lua(base, 57, 12, 3, '#38e8b0', '#e8fff8'); beTen(D, 'Hồn', 'Canh Miếu');
});
the('Quan Rước Đèn', () => {
  const base = troi(7402, 'dem', 18); dat('#1c1c30', '#444c70', 60); longDen(base, 9, 20, '#e83828'); longDen(base, 55, 24, '#e83828'); longDen(base, 8, 44, '#f0a020'); longDen(base, 57, 48, '#f0a020');
  chibi(base, { kieu: 'robe', ao: '#5c2c8c', ao2: '#ffd878', dai: '#e8b030', da: '#b8c8e8', mauMat: '#d82840', kieuMat: 'gian', toc: 'troc', mieng: 'mo' }); sprite(base, '#0c0818', () => { rect(21, 13, 23, 5, '#241c38'); rect(25, 6, 15, 8, '#241c38'); hai((s) => rect(32 + s * 16 - 5, 13, 11, 3, '#241c38')); }); ell(32, 11, 2, 2, '#ff4050'); hai((s) => stroke([32 + s * 3, 32], [32 + s * 9, 34], [32 + s * 9, 44], () => .8, '#e8e8f8'));
  gay(base, 48, 62, 48, 26, '#ff6040', '#8c5c30'); tayVe(base, [41, 38], [46, 42], [48, 46], '#5c2c8c', '#b8c8e8'); beTen(D, 'Quan', 'Rước Đèn');
});
the('Thầy Pháp Ba Ấn', () => {
  const base = troi(7403, 'do', 14); hao(32, 28, 3, '#6c1c28', '#f08040'); vong(32, 30, 27, 26, '#ffb040', .04); vong(32, 30, 24, 23, '#ff7030', .04);
  chibi(base, { kieu: 'robe', ao: '#2c2438', ao2: '#ffcc50', dai: '#d83830', toc: 'dai', mauToc: '#e8e8f0', kieuMat: 'nham', mieng: 'thang' }); sprite(base, '#584858', () => poly([[27, 34], [37, 34], [35, 46], [32, 52], [29, 46]], '#e8e8f0')); rect(22, 14, 21, 3, '#d83830'); ell(32, 14, 2.6, 2.6, VANG);
  for (const [x, y, c] of [[9, 26, '#e83c38'], [55, 26, '#30b878'], [32, 60, '#f0b020']]) { sprite(base, '#2c1804', () => rect(x - 5, y - 8, 11, 16, '#fff0c0')); rect(x - 3, y - 6, 7, 1, c); rect(x - 3, y + 5, 7, 1, c); ell(x, y - 1, 2.4, 3, c); } hai((s) => tayVe(base, [32 + s * 9, 38], [32 + s * 16, 42], [32 + s * 18, 36], '#2c2438')); beTen(D, 'Thầy Pháp', 'Ba Ấn');
});
the('Kiếm Khách Dưới Trăng', () => {
  const base = troi(7404, 'dem', 34); trang(32, 24, 21, '#fff8d8', '#6078a8'); ell(24, 16, 3, 2.4, '#e8dcb0'); ell(42, 32, 4, 3, '#e8dcb0'); dat('#1c2c3c', '#48688c', 60); for (const x of [4, 9, 56, 61]) sprite(base, '#081810', () => stroke([x, 64], [x + 1, 40], [x + (x < 30 ? 5 : -5), 20], () => 1.2, '#2c6848'));
  chibi(base, { y: 28, kieu: 'kimono', ao: '#2c4878', ao2: '#d8e8f8', dai: '#c8c8d8', toc: 'duoi', mauToc: '#1c1824', kieuMat: 'nham', mieng: 'thang' }); sprite(base, '#241804', () => { poly([[10, 25], [32, 9], [54, 25], [44, 24], [20, 24]], '#c8a058'); }); for (const x of [18, 25, 32, 39, 46]) line(32, 10, x, 23, '#8c6828'); kiem(base, 42, 53, 60, 28, '#e8f4ff', '#c83838'); tayVe(base, [41, 40], [44, 46], [43, 51], '#2c4878'); roi(12, '#ffc0d8', '#ffffff', 6, 60); beTen(D, 'Kiếm Khách', 'Dưới Trăng');
});
the('Cửu Vĩ Hồ', () => { const base = troi(7405, 'hoanghon', 14); trang(32, 24, 22, '#ffd8b0', '#a04870'); dat('#4c1c3c', '#a85078', 60); cao(base, 32, 35, 11.5, '#fff0e8', '#ffffff', 9, '#ff8850'); roi(16, '#ffb0c8', '#ffffff', 4, 60); lapLanh([[6, 8], [58, 10]], '#fff0d0', true); beTen(D, 'Cửu Vĩ', 'Hồ'); });
the('Cửu Vĩ Hồ Nổi Lửa', () => { const base = troi(7406, 'do', 10); trang(32, 24, 22, '#ff9858', '#a02828'); dat('#3c1014', '#c04828', 60); cao(base, 32, 35, 11.5, '#ffd0a8', '#fff0d8', 9, '#ff4818'); for (const [x, y, r] of [[6, 62, 5], [58, 62, 5], [6, 24, 4], [58, 22, 4], [20, 8, 3], [45, 7, 3]]) lua(base, x, y, r); chamSang(18, '#ffd040', '#ff8020', 4, 58); beTen(D, 'Hồ Ly', 'Nổi Lửa'); });
the('Cửu Vĩ Hồ Chín Đuôi', () => { const base = troi(7407, 'khuya', 24); trang(32, 24, 23, '#f0a0ff', '#582888'); hao(32, 24, 5, '#703ca0', '#f080f0', '#ffffff'); dat('#1c1038', '#6c40a0', 60); cao(base, 32, 35, 12, '#e0d0ff', '#ffffff', 9, '#c040f0'); hai((s) => { ell(32 + s * 5.8, 34, 1.4, 2.4, '#ff3060'); }); for (const [x, y] of [[6, 30], [58, 30], [10, 10], [54, 10], [32, 5]]) quaCau(base, x, y, 2.6, '#d060ff', '#ffc8ff'); beTen(D, 'Hồ Ly', 'Chín Đuôi'); });
the('Lái Đò Nước Lớn', () => {
  const base = troi(7408, 'suong', 6); nui(10, 48, 22, 26, '#50686c', '#90aca8'); nui(54, 48, 24, 32, '#50686c', '#90aca8'); trang(47, 12, 6, '#f8fff0', '#a8c0b8'); bien(46, '#2c5c6c', '#a8d8d0');
  chibi(base, { y: 24, kieu: 'tunic', ao: '#6c4c34', ao2: '#d8c898', dai: '#3c7c78', toc: 'ngan', mauToc: '#a8a8b0', kieuMat: 'cuoi' }); sprite(base, '#584848', () => poly([[27, 31], [37, 31], [32, 40]], '#d8d8e0')); sprite(base, '#241804', () => poly([[12, 21], [32, 6], [52, 21], [42, 19], [22, 19]], '#d8b060')); for (const x of [20, 28, 36, 44]) line(32, 7, x, 18, '#98702c');
  sprite(base, '#1c0c04', () => { line(50, 2, 44, 62, '#a86c34'); line(51, 2, 45, 62, '#c88848'); poly([[4, 50], [14, 56], [50, 56], [60, 50], [54, 65], [10, 65]], '#8c5430'); }); line(8, 55, 56, 55, '#d89858'); tayVe(base, [41, 36], [47, 38], [48, 32], '#6c4c34'); for (let i = 4; i < 60; i += 9) stroke([i, 66], [i + 4, 62], [i + 8, 66], () => .8, '#d8f8f0'); beTen(D, 'Lái Đò', 'Nước Lớn');
});
the('Người Sói Đêm Rằm', () => {
  const base = troi(7409, 'khuya', 24); trang(32, 22, 22, '#fff4c8', '#5c4c90'); ell(42, 14, 3, 2.4, '#e8d8a0'); for (const [x, h] of [[4, 34], [12, 26], [54, 28], [61, 36]]) thong(x, 62, h, '#0c1428', '#24345c'); dat('#141c34', '#38486c', 60); thu(base, { x: 32, y: 29, r: 13, mau: '#60586c', bung: '#a8a0b0', mauTai: '#8c5068', mauMat: '#ffd020' });
  hai((s) => { ell(32 + s * 6.4, 28, 2.6, 2, '#ffd020'); px(32 + s * 6.4, 28, '#1c0808'); line(32 + s * 3, 24, 32 + s * 10, 22, '#1c1424'); poly([[32 + s * 2, 37], [32 + s * 5, 37], [32 + s * 3.4, 41]], '#ffffff'); sprite(base, '#1c1424', () => stroke([32 + s * 11, 44], [32 + s * 22, 40], [32 + s * 21, 30], (t) => 3.4 - t, '#60586c')); for (const d of [-3, 0, 3]) line(32 + s * 21 + d, 29, 32 + s * 21 + d * 1.3, 25, '#f0f0f8'); }); sprite(base, '#3c0c10', () => poly([[20, 50], [44, 50], [46, 62], [40, 58], [36, 63], [30, 58], [24, 63], [18, 58]], '#b83038')); beTen(D, 'Người Sói', 'Đêm Rằm');
});
the('Lính Gác Cầu', () => {
  const base = troi(7410, 'xam', 12); nui(6, 56, 20, 34, '#3c4450', '#7c8894'); nui(58, 56, 20, 38, '#3c4450', '#7c8894'); sprite(base, '#1c0c04', () => { stroke([0, 52], [32, 64], [64, 52], () => 3, '#8c5c34'); stroke([0, 34], [32, 46], [64, 34], () => .8, '#c89858'); }); for (let x = 4; x < 62; x += 6) line(x, 38 + Math.sin(x / 20) * 6, x, 56 + Math.sin(x / 20) * 6, '#a87840');
  chibi(base, { kieu: 'giap', ao: '#8898b0', dai: '#3c5c9c', toc: 'troc', kieuMat: 'gian', mieng: 'thang', giay: '#3c4458' }); sprite(base, '#1c2430', () => { poly([[20, 26], [21, 14], [32, 8], [43, 14], [44, 26], [40, 20], [24, 20]], '#a8b8cc'); rect(30, 8, 5, 14, '#a8b8cc'); }); sprite(base, '#5a1408', () => stroke([32, 9], [40, 0], [50, 6], (t) => 2.4 - t, '#d83c40')); line(23, 15, 31, 10, '#e8f0f8');
  sprite(base, '#1c2430', () => { ell(18, 48, 9, 11, '#3c5c9c'); }); vong(18, 48, 7, 9, '#d8e4f0', .06); line(18, 40, 18, 56, '#ffd040'); line(12, 48, 24, 48, '#ffd040'); sprite(base, '#1c0c04', () => { line(50, 62, 50, 12, '#a86c34'); line(51, 62, 51, 12, '#c88848'); poly([[47, 14], [51, 2], [55, 14]], '#d8e4f0'); }); tayVe(base, [41, 38], [47, 42], [50, 44], '#8898b0'); beTen(D, 'Lính', 'Gác Cầu');
});
the('Bóng Trong Gương', () => {
  const base = troi(7411, 'tim', 20); hao(32, 34, 4, '#503078', '#c8a0f0'); sprite(base, '#2c1804', () => { ell(32, 32, 24, 31, '#d8a030'); }); vong(32, 32, 22, 29, '#fff0a0', .03); ell(32, 32, 20, 27, '#5c90b8'); paint((x, y) => ((x - 32) / 20) ** 2 + ((y - 32) / 27) ** 2 <= 1 && (x + y) % 22 < 5, '#88b8d8', 12, 5, 52, 59);
  sprite(base, '#0c0818', () => { ell(32, 26, 10, 10, '#241c40'); poly([[23, 35], [41, 35], [47, 57], [17, 57]], '#241c40'); }); hai((s) => { ell(32 + s * 4.4, 26, 2.4, 2.8, '#ff4080'); px(32 + s * 4.4 - 1, 25, '#ffffff'); }); line(28, 32, 32, 34, '#ff4080'); line(32, 34, 36, 32, '#ff4080'); line(38, 8, 34, 20, '#e8f8ff'); line(34, 20, 42, 28, '#e8f8ff'); line(42, 28, 38, 40, '#e8f8ff'); line(34, 20, 24, 24, '#e8f8ff');
  hai((s) => quaCau(base, 32 + s * 24, 32, 3, '#e04080', '#ffc0d8')); quaCau(base, 32, 3, 3, '#e04080', '#ffc0d8'); beTen(D, 'Bóng', 'Trong Gương');
});
const matDongHo = (base, x, y, r, c, vien, gio = [10, 2]) => { sprite(base, '#241404', () => ell(x, y, r, r, vien)); ell(x, y, r * .84, r * .84, c); for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6; ell(x + Math.cos(a) * r * .7, y + Math.sin(a) * r * .7, i % 3 ? .6 : 1.3, i % 3 ? .6 : 1.3, '#5c3c14'); } };
the('Thần Thời Gian', () => {
  const base = troi(7412, 'vang', 14); hao(32, 26, 5, '#a86818', '#ffe080', '#ffffff'); matDongHo(base, 32, 26, 25, '#fff4d0', '#d89828'); line(32, 26, 14, 14, '#5c3c14'); line(32, 26, 47, 11, '#5c3c14'); dat('#4c2c10', '#b07830', 61);
  chibi(base, { y: 29, kieu: 'robe', ao: '#4c3c80', ao2: '#ffe8a0', dai: VANG, choang: '#2c2450', toc: 'dai', mauToc: '#f0f0f8', kieuMat: 'nham', mieng: 'thang' }); sprite(base, '#584858', () => poly([[25, 36], [39, 36], [37, 50], [32, 60], [27, 50]], '#f0f0f8')); sprite(base, '#5a3408', () => { poly([[22, 19], [24, 9], [28, 15], [32, 6], [36, 15], [40, 9], [42, 19]], VANG); }); px(32, 11, '#58c8f0');
  sprite(base, '#3c2408', () => { rect(47, 38, 13, 2, VANG); rect(47, 56, 13, 2, VANG); poly([[48, 40], [59, 40], [54, 48], [59, 56], [48, 56], [53, 48]], '#d8f0f8'); }); poly([[50, 42], [57, 42], [54, 47]], '#e8b040'); poly([[50, 55], [57, 55], [54, 51]], '#e8b040'); line(54, 47, 54, 52, '#e8b040'); tayVe(base, [41, 40], [46, 46], [48, 49], '#4c3c80'); beTen(D, 'Thần', 'Thời Gian');
});
the('Thần Thời Gian Cạn Cát', () => {
  const base = troi(7413, 'khuya', 26); hao(32, 26, 5, '#3c3478', '#70a0f0', '#ffffff'); matDongHo(base, 32, 26, 25, '#a8c0e0', '#485888'); line(32, 26, 32, 6, '#1c2040'); line(32, 26, 48, 34, '#1c2040'); for (const [a, b, c, d] of [[12, 12, 26, 22], [26, 22, 20, 34], [52, 14, 42, 22], [42, 22, 50, 32], [38, 46, 44, 40]]) line(a, b, c, d, '#1c2040');
  chibi(base, { y: 29, kieu: 'robe', ao: '#1c2c60', ao2: '#a8e8ff', dai: '#58b8f0', choang: '#0c1030', toc: 'dai', mauToc: '#c0d8f8', mauMat: '#40c0ff', kieuMat: 'gian', mieng: 'mo', da: '#c8d8f0' }); sprite(base, '#384868', () => poly([[25, 38], [39, 38], [37, 50], [32, 60], [27, 50]], '#c0d8f8')); sprite(base, '#0c1838', () => { poly([[22, 19], [24, 9], [28, 15], [32, 6], [36, 15], [40, 9], [42, 19]], '#58b8f0'); });
  hai((s) => { tayVe(base, [32 + s * 9, 40], [32 + s * 18, 40], [32 + s * 20, 32], '#1c2c60', '#c8d8f0'); quaCau(base, 32 + s * 21, 27, 4, '#58d0ff', '#d8f8ff'); }); for (const [x, y] of [[6, 50], [58, 52], [10, 60], [54, 8], [8, 6]]) poly([[x, y - 4], [x + 3, y], [x, y + 4], [x - 3, y]], '#a8e8ff'); beTen(D, 'Thời Gian', 'Cạn Cát');
});

/* ==================== quái khổng lồ ==================== */
the('Ngư Tinh', () => {
  const base = troi(7501, 'bien', 6); hao(32, 34, 4, '#0c5078', '#58c0d8'); for (let i = 0; i < 18; i++) vong(3 + rnd() * 58, 3 + rnd() * 30, 1.2, 1.2, '#98e0f0', .9);
  sprite(base, '#04142c', () => { ell(30, 38, 27, 21, '#1c5c88'); poly([[12, 24], [22, 4], [34, 18], [46, 6], [48, 26]], '#2c7ca8'); poly([[4, 40], [-8, 22], [2, 60]], '#2c7ca8'); poly([[20, 56], [10, 66], [30, 62]], '#2c7ca8'); }); for (const x of [20, 27, 41, 45]) line(x, 20, x - 1, 10, '#80d0e8'); for (let i = 0; i < 20; i++) { const x = 6 + rnd() * 26, y = 24 + rnd() * 26; stroke([x, y], [x + 2, y + 2], [x + 4, y], () => .5, '#3c90b8'); }
  sprite(base, '#3c0410', () => poly([[60, 34], [30, 36], [26, 44], [32, 54], [56, 56], [48, 45]], '#8c1428')); ell(38, 47, 8, 4, '#e05070'); for (let i = 0; i < 7; i++) { const x = 32 + i * 4; poly([[x - 2, 36 - i * .2], [x + 2, 36 - i * .2], [x, 42]], '#ffffff'); poly([[x - 2, 55], [x + 2, 55], [x, 49]], '#ffffff'); }
  sprite(base, '#04142c', () => ell(37, 26, 6.4, 6, '#ffe860')); ell(39, 26, 2.4, 4, '#c81c1c'); px(36, 23, '#fff'); line(28, 18, 45, 21, '#04142c'); line(28, 19, 45, 22, '#04142c'); sprite(base, '#04142c', () => stroke([46, 16], [56, 8], [58, 18], () => .9, '#80d0e8')); quaCau(base, 58, 20, 2.4, '#a8ffd0', '#ffffff'); bien(60, '#0c3c60', '#58b0d0'); beTen(D, 'Ngư', 'Tinh');
});
the('Mộc Tinh', () => {
  const base = troi(7502, 'rung', 8); hao(32, 28, 4, '#2c6c40', '#a8d860'); dat('#241808', '#5c4420', 60); sprite(base, '#0c0804', () => { poly([[16, 64], [18, 24], [24, 14], [40, 14], [46, 24], [48, 64]], '#6c4828'); for (const [a, b, c] of [[[18, 60], [8, 60], [2, 66]], [[46, 60], [56, 60], [62, 66]], [[20, 34], [6, 36], [3, 18]], [[44, 34], [58, 36], [61, 18]]]) stroke(a, b, c, (t) => 4.6 - t * 3, '#6c4828'); });
  for (let i = 0; i < 12; i++) { const x = 21 + rnd() * 22; line(x, 18 + rnd() * 10, x + 1, 50 + rnd() * 12, i % 2 ? '#8c6438' : '#4c3018'); } for (const [x, y, r] of [[14, 10, 11], [32, 6, 14], [50, 10, 11], [3, 18, 6], [61, 18, 6], [24, 14, 7], [41, 14, 7]]) { sprite(base, '#081c08', () => ell(x, y, r, r * .7, '#2c7c30')); ell(x - 2, y - 2, r * .5, r * .3, '#68b840'); }
  hai((s) => { sprite(base, '#0c0804', () => poly([[32 + s * 3, 31], [32 + s * 12, 25], [32 + s * 11, 33]], '#ffb020')); px(32 + s * 8, 30, '#c81c08'); px(32 + s * 8, 29, '#c81c08'); }); sprite(base, '#0c0804', () => poly([[22, 40], [42, 40], [39, 51], [32, 47], [25, 51]], '#240c04')); for (const x of [25, 30, 35, 39]) poly([[x - 1.5, 40], [x + 1.5, 40], [x, 44]], '#e8d8a0'); ell(32, 45, 2, 2, '#ff6020'); for (const [x, y] of [[7, 30], [57, 32], [12, 54]]) { line(x, y - 8, x, y, '#58a040'); quaCau(base, x, y + 2, 2.2, '#c83858', '#ffa8b8'); } roi(10, '#a8d050', '#e8c040', 14, 60); beTen(D, 'Mộc', 'Tinh');
});
the('Chằn Tinh', () => {
  const base = troi(7503, 'tim', 10); hao(32, 26, 5, '#6c2c60', '#f07848', '#ffe080'); nui(8, 62, 18, 26, '#24102c', '#583060'); nui(58, 62, 18, 30, '#24102c', '#583060'); dat('#1c0c1c', '#54304c', 60);
  sprite(base, '#081408', () => { stroke([14, 62], [-4, 40], [22, 40], (t) => 7 - t, '#3c7c38'); stroke([22, 40], [58, 40], [50, 62], () => 7.4, '#3c7c38'); stroke([46, 60], [22, 64], [28, 50], () => 6, '#4c9044'); }); for (let i = 0; i < 11; i++) { const t = i / 11, u = 1 - t; const x = u * u * 22 + 2 * u * t * 58 + t * t * 50, y = u * u * 40 + 2 * u * t * 40 + t * t * 62; ell(x, y, 2.6, 3, '#d8d070'); }
  hai((s) => sprite(base, '#081408', () => poly([[32 + s * 8, 10], [32 + s * 22, 2], [32 + s * 19, 16], [32 + s * 26, 22], [32 + s * 13, 24]], '#6cb050'))); sprite(base, '#081408', () => { ell(32, 20, 15, 12, '#4c9044'); ell(32, 29, 12, 9, '#68b058'); }); hai((s) => { sprite(base, '#081408', () => ell(32 + s * 7, 16, 4, 4, '#ffe040')); ell(32 + s * 7, 16, 1.2, 3.4, '#c01010'); line(32 + s * 2, 13, 32 + s * 11, 9, '#081408'); line(32 + s * 2, 12, 32 + s * 11, 8, '#081408'); px(32 + s * 2, 24, '#081408'); sprite(base, '#5a3c08', () => stroke([32 + s * 9, 9], [32 + s * 12, 2], [32 + s * 8, -2], (t) => 2 - t * 1.4, '#f0d080')); });
  sprite(base, '#3c0408', () => poly([[22, 28], [42, 28], [38, 38], [26, 38]], '#8c1420')); for (const x of [24, 40]) poly([[x - 2, 28], [x + 2, 28], [x, 36]], '#ffffff'); for (const x of [29, 32, 35]) poly([[x - 1, 28], [x + 1, 28], [x, 31]], '#ffffff'); stroke([32, 36], [30, 44], [34, 49], () => .9, '#ff3040'); line(34, 49, 31, 52, '#ff3040'); line(34, 49, 38, 52, '#ff3040'); lua(base, 10, 34, 3); lua(base, 55, 34, 3); beTen(D, 'Chằn', 'Tinh');
});
