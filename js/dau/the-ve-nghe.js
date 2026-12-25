// BỘ 6 · BC + HSKK + TOEIC (công việc, thương cảng, hàng hải): 14 thẻ theo bộ Noah trong file Excel.
import { rnd, px, rect, paint, ell, poly, line, stroke, checker, sprite, trang, mat, maHong, lapLanh, may, the } from '../the-but.js';
import { MAU_BO, DA, VANG, VANG_SANG, hai, beTen, troi, hao, dat, nui, thong, cayTron, lauDai, bien, gach, vanGo, roi, chamSang, longDen, vong, tayVe, kiem, gay, sachMo, lua, quaCau, chibi, thu } from './the-ve-chung.js';

const K = MAU_BO.nghe;
const GO = '#8c5430', GO_DAM = '#4c2810', BUOM = '#f0e4c8';
// thuyền buồm: (x, y) là giữa mạn thuyền
const thuyen = (base, x, y, k = 1, buom = BUOM, than = GO, co = '#d82c34') => {
  sprite(base, '#1c0c08', () => { line(x, y, x, y - 30 * k, GO_DAM); line(x - 10 * k, y, x - 10 * k, y - 20 * k, GO_DAM); });
  sprite(base, '#3c2c20', () => { poly([[x - 6 * k, y - 27 * k], [x + 9 * k, y - 25 * k], [x + 12 * k, y - 15 * k], [x + 9 * k, y - 6 * k], [x - 6 * k, y - 8 * k], [x - 2 * k, y - 17 * k]], buom); poly([[x - 16 * k, y - 18 * k], [x - 8 * k, y - 17 * k], [x - 5 * k, y - 11 * k], [x - 8 * k, y - 5 * k], [x - 16 * k, y - 6 * k]], buom); });
  sprite(base, '#1c0c04', () => poly([[x - 20 * k, y - 3 * k], [x - 12 * k, y], [x + 12 * k, y], [x + 22 * k, y - 6 * k], [x + 15 * k, y + 8 * k], [x - 14 * k, y + 8 * k]], than));
  line(x - 15 * k, y + 3 * k, x + 17 * k, y + 2 * k, '#d8a860'); for (let i = -2; i <= 2; i++) px(x + i * 6 * k, y + 5 * k, '#ffe870');
  poly([[x, y - 30 * k], [x + 8 * k, y - 28 * k], [x, y - 25 * k]], co);
};
const nhen = (base, x, y, k = 1, c = '#282434') => {
  hai((s) => { for (let i = 0; i < 4; i++) sprite(base, '#08040c', () => stroke([x + s * 5 * k, y + (i - 1.5) * 2 * k], [x + s * 14 * k, y + (i - 2.6) * 7 * k], [x + s * (16 - i % 2 * 3) * k, y + (i - 1) * 7 * k], () => 1 * k, '#4c4460')); });
  sprite(base, '#08040c', () => { ell(x, y + 5 * k, 8 * k, 8.4 * k, c); ell(x, y - 4 * k, 5.6 * k, 5 * k, c); });
  poly([[x - 3 * k, y + 2 * k], [x + 3 * k, y + 2 * k], [x - 3 * k, y + 10 * k], [x + 3 * k, y + 10 * k]], '#e82c40');
  hai((s) => { ell(x + s * 2.4 * k, y - 4 * k, 1.5 * k, 1.5 * k, '#ff5860'); px(x + s * 4 * k, y - 6 * k, '#ff5860'); });
};
const thung = (base, x, y, w = 14, h = 12) => { sprite(base, '#1c0c04', () => rect(x, y, w, h, '#b87c40')); line(x, y + 2, x + w - 1, y + 2, GO_DAM); line(x, y + h - 3, x + w - 1, y + h - 3, GO_DAM); line(x + 1, y + 3, x + w - 2, y + h - 4, '#e0a860'); };
const trangDo = (x, y, r) => { trang(x, y, r, '#ff8c78', '#98303c'); ell(x - r * .35, y - r * .25, r * .24, r * .2, '#d85858'); ell(x + r * .3, y + r * .35, r * .18, r * .16, '#d85858'); };

/* ---------- 5 sao ---------- */
the('Thuyền Chủ Trăng Đỏ', () => {
  const base = troi(6101, 'do', 30);
  hao(32, 22, 5, '#98202c', '#f8703c', '#ffd878'); trangDo(32, 21, 19);
  thuyen(base, 9, 48, .5, '#4c2430', '#2c1418'); thuyen(base, 56, 46, .45, '#4c2430', '#2c1418');
  bien(52, '#2c1c38', '#d86860');
  chibi(base, { kieu: 'coat', ao: '#a81c2c', ao2: '#f8e8c8', dai: VANG, choang: '#1c1c2c', toc: 'dai', mauToc: '#c8303c', mauMat: '#481018', kieuMat: 'gian' });
  // mũ thuyền trưởng ba góc, lông trắng
  sprite(base, '#0c0408', () => { poly([[14, 21], [20, 12], [32, 7], [44, 12], [50, 21], [40, 18], [24, 18]], '#241c2c'); });
  line(17, 19, 32, 15, VANG); line(32, 15, 47, 19, VANG); ell(32, 13, 2.2, 2.2, '#e8e8f8'); px(33, 12, '#98303c');
  sprite(base, '#584858', () => stroke([40, 12], [52, 2], [58, 12], (t) => .8 + Math.sin(t * 3) * 2.4, '#fff4f0'));
  hai((s) => { rect(32 + s * 9 - 3, 36, 7, 3, VANG); px(32 + s * 11, 39, VANG); });
  // bánh lái
  sprite(base, '#1c0c04', () => { for (let a = 0; a < 6.28; a += .12) ell(32 + Math.cos(a) * 11, 56 + Math.sin(a) * 11, 1.7, 1.7, '#a86830'); for (let k = 0; k < 8; k++) { const a = k * Math.PI / 4; line(32, 56, 32 + Math.cos(a) * 15, 56 + Math.sin(a) * 15, '#c88840'); } ell(32, 56, 3, 3, VANG); });
  hai((s) => tayVe(base, [32 + s * 9, 40], [32 + s * 19, 46], [32 + s * 11, 49], '#a81c2c'));
  chamSang(20, '#ffd878', '#ffffff', 4, 48); lapLanh([[8, 8], [57, 24], [6, 28], [32, 3], [48, 5], [9, 60], [56, 62]], '#ffe890', true);
  beTen(K, 'Thuyền Chủ', 'Trăng Đỏ');
});

/* ---------- 4 sao ---------- */
the('Còi Sương Gọi Sói', () => {
  const base = troi(6102, 'khuya', 16);
  hao(32, 20, 4, '#2c3c68', '#8ca8d0'); trangDo(46, 16, 10);
  nui(8, 58, 20, 30, '#1c2444', '#485888'); nui(58, 60, 20, 24, '#182040', '#404c7c');
  dat('#20243c', '#606c98');
  may(8, 56, 12, '#8894b8', '#c8d4f0'); may(58, 50, 13, '#8894b8', '#c8d4f0');
  // sói đeo mặt nạ hiện ra trong sương
  thu(base, { x: 20, y: 27, r: 11, mau: '#7884a8', bung: '#c8d0e4', mauTai: '#343c5c', mauMat: '#f8c830' });
  sprite(base, '#3c1008', () => poly([[10, 22], [20, 19], [30, 22], [27, 30], [20, 27], [13, 30]], '#f8f0e0'));
  hai((e) => { ell(20 + e * 5, 25, 2.4, 1.8, '#1c1420'); px(20 + e * 5, 25, '#f8c830'); line(20 + e * 8, 22, 20 + e * 9, 27, '#c82c34'); });
  // tù và đồng
  sprite(base, '#3a1c04', () => { stroke([18, 60], [28, 68], [40, 56], (t) => 1.4 + t * 3, '#d89c30'); stroke([40, 56], [46, 46], [50, 38], (t) => 4.4 + t * 4, '#e8ac38'); });
  sprite(base, '#3a1c04', () => ell(51, 36, 10, 6, VANG)); ell(51, 36, 6.4, 3.4, '#6c3c08');
  for (const [x, y] of [[26, 63], [38, 58]]) vong(x, y, 3, 4, '#fff0a0', .3);
  ell(17, 59, 2.4, 2.4, VANG);
  for (const r of [13, 18, 23]) for (let a = -2.5; a <= -.6; a += .09) px(51 + Math.cos(a) * r, 36 + Math.sin(a) * r, r === 18 ? '#ffd878' : '#ffffff');
  chamSang(18, '#c8d8ff', '#ffffff', 4, 44); lapLanh([[30, 8], [6, 6], [58, 6], [36, 26]], '#fff0c0', true);
  beTen(K, 'Còi Sương', 'Gọi Sói');
});

the('Thuyền Ma Sương Mù', () => {
  const base = troi(6103, 'ngoc', 24);
  hao(32, 24, 4, '#1c6c68', '#88f0d0'); trang(32, 20, 16, '#e8fff4', '#60b8a0');
  bien(52, '#0c3438', '#68d8b8');
  thuyen(base, 30, 48, 1.15, '#b8f0dc', '#2c5c60', '#1c3438');
  // buồm rách và đầu lâu nhỏ
  for (const [x, y] of [[38, 37], [43, 25], [16, 36]]) { poly([[x, y - 4], [x + 2, y], [x, y + 4], [x - 1, y]], '#3c8c84'); }
  for (const [x, y] of [[27, 42], [33, 41], [40, 43], [16, 44]]) poly([[x - 2, y], [x + 2, y], [x, y + 4]], '#68a8a0');
  ell(34, 27, 4, 3.6, '#2c5c60'); rect(32, 30, 5, 3, '#2c5c60'); px(32, 27, '#e8fff4'); px(36, 27, '#e8fff4');
  // lửa ma và sương phủ thân tàu
  lua(base, 7, 28, 4, '#38e8b0', '#e8fff8'); lua(base, 57, 20, 3.4, '#38e8b0', '#e8fff8'); lua(base, 55, 44, 2.8, '#38e8b0', '#e8fff8');
  may(7, 60, 14, '#a8d8cc', '#e8fff8'); may(36, 64, 14, '#a8d8cc', '#e8fff8'); may(60, 58, 13, '#a8d8cc', '#e8fff8');
  for (const [a, b, c] of [[[2, 50], [18, 40], [32, 52]], [[34, 46], [48, 36], [62, 48]]]) stroke(a, b, c, () => .6, '#d8fff0');
  chamSang(20, '#b8ffe0', '#ffffff', 4, 44); lapLanh([[10, 8], [54, 8], [32, 4], [8, 40]], '#d8fff0', true);
  beTen(K, 'Thuyền Ma', 'Sương Mù');
});

/* ---------- 3 sao ---------- */
the('Xạ Thủ Cột Buồm', () => {
  const base = troi(6104, 'bien', 8);
  hao(32, 22, 3, '#2c6498'); may(10, 50, 11, '#90b8d8', '#e8f4ff'); may(56, 54, 12, '#90b8d8', '#e8f4ff');
  rect(29, 2, 6, 62, GO); line(30, 2, 30, 63, '#b87848'); rect(6, 7, 52, 3, GO_DAM);
  sprite(base, '#3c2c20', () => poly([[8, 10], [27, 10], [23, 30], [10, 26]], BUOM));
  for (const [a, b] of [[[6, 8], [28, 50]], [[58, 8], [36, 50]]]) line(a[0], a[1], b[0], b[1], '#3c2418');
  chibi(base, { y: 27, kieu: 'tunic', ao: '#3c7c6c', ao2: '#e8d8b0', dai: '#6c3c20', toc: 'duoi', mauToc: '#3c241c', mauMat: '#14382c', kieuMat: 'gian' });
  rect(22, 16, 21, 3, '#c82c34'); poly([[41, 17], [49, 14], [46, 20]], '#c82c34');
  sprite(base, '#08080c', () => { stroke([26, 42], [40, 36], [58, 24], () => 1.4, '#4c4858'); line(30, 43, 36, 49, '#6c3c20'); line(29, 42, 35, 48, '#6c3c20'); rect(41, 30, 9, 3, '#8c8498'); });
  lua(base, 59, 23, 3, '#ffb030', '#ffffff');
  tayVe(base, [41, 40], [48, 44], [44, 35], '#3c7c6c'); tayVe(base, [23, 40], [22, 50], [32, 44], '#3c7c6c');
  // đài quan sát
  sprite(base, '#1c0c04', () => { poly([[10, 51], [54, 51], [50, 64], [14, 64]], GO); });
  rect(9, 50, 47, 3, '#c89050'); for (let x = 17; x < 50; x += 7) line(x, 54, x - (x - 32) * .1, 63, GO_DAM);
  lapLanh([[56, 14], [8, 38], [48, 6]], '#fff0a0', true);
  beTen(K, 'Xạ Thủ', 'Cột Buồm');
});

the('Lái Buôn Nhanh Tay', () => {
  const base = troi(6105, 'hoanghon', 8);
  hao(32, 30, 3, '#b86050'); trang(32, 24, 13, '#fff0c0', '#f8a868');
  thuyen(base, 9, 44, .5); gach(52, 62, '#6c4434', '#3c2018');
  chibi(base, { y: 27, kieu: 'coat', ao: '#2c5c48', ao2: '#f0e0b8', dai: VANG, toc: 'ngan', mauToc: '#1c1410', mauMat: '#3c2408', kieuMat: 'nham' });
  sprite(base, '#1c0c04', () => { ell(32, 16, 15, 3, '#6c3c20'); rect(24, 8, 17, 8, '#7c482c'); }); rect(24, 13, 17, 2, '#c82c34');
  thung(base, 4, 52, 15, 12); thung(base, 46, 54, 14, 11);
  tayVe(base, [23, 39], [11, 40], [13, 30], '#2c5c48'); tayVe(base, [41, 39], [54, 44], [50, 47], '#2c5c48');
  // đồng xu tung hứng, phép "đổi hàng"
  for (const [x, y, r] of [[12, 23, 4], [19, 8, 3], [34, 3, 2.6], [50, 10, 3.4], [56, 26, 3], [51, 40, 2.6]]) { sprite(base, '#6c3c04', () => ell(x, y, r, r, VANG)); vong(x, y, r * .55, r * .55, '#c88818', .3); px(x - 1, y - 1, '#ffffff'); }
  sprite(base, '#3a1c04', () => { ell(32, 56, 9, 8, '#c89858'); poly([[27, 49], [37, 49], [35, 45], [29, 45]], '#c89858'); }); rect(28, 48, 9, 2, '#c82c34'); ell(32, 57, 3, 3, VANG);
  lapLanh([[7, 14], [44, 5], [58, 16], [22, 45]], '#fff8c0', true);
  beTen(K, 'Lái Buôn', 'Nhanh Tay');
});

the('Đòn Lén Móc Neo', () => {
  const base = troi(6106, 'khuya', 14);
  hao(32, 30, 3, '#241c50'); trang(48, 12, 8, '#e8e8ff', '#7068a0');
  thung(base, 0, 46, 20, 18); thung(base, 46, 40, 20, 24); thung(base, 50, 26, 14, 14);
  dat('#1c1828', '#584c70');
  // bóng người trùm khăn
  chibi(base, { x: 27, y: 31, kieu: 'tunic', ao: '#2c2448', ao2: '#584c80', dai: '#8c2438', toc: 'none', mauMat: '#ff3848', kieuMat: 'gian' });
  sprite(base, '#08040c', () => { poly([[13, 36], [15, 20], [27, 12], [39, 20], [41, 36], [36, 26], [27, 22], [18, 26]], '#38305c'); poly([[17, 37], [37, 37], [34, 43], [27, 45], [20, 43]], '#1c1830'); });
  // móc neo vung tới
  sprite(base, '#080810', () => { stroke([38, 46], [58, 40], [52, 18], () => .8, '#c8a868'); line(52, 18, 52, 6, '#b8c0d0'); line(53, 18, 53, 6, '#8890a8'); stroke([42, 12], [44, 24], [52, 22], (t) => .6 + t * 1.6, '#d8e0f0'); stroke([62, 12], [61, 24], [53, 22], (t) => .6 + t * 1.6, '#a8b0c8'); vong(52, 5, 3, 3, '#d8e0f0', .1); });
  tayVe(base, [36, 44], [42, 52], [40, 46], '#2c2448'); tayVe(base, [18, 44], [10, 48], [13, 40], '#2c2448');
  stroke([34, 8], [58, -2], [63, 30], () => .6, '#ffffff'); stroke([30, 12], [36, 2], [46, 2], () => .4, '#a8a0d8');
  lapLanh([[42, 13], [61, 13], [8, 14], [22, 6]], '#ffffff', true);
  beTen(K, 'Đòn Lén', 'Móc Neo');
});

/* ---------- 2 sao ---------- */
the('Bỏ Hàng Cứu Tàu', () => {
  const base = troi(6107, 'xam', 4);
  may(14, 10, 13, '#585c74', '#8890a8'); may(48, 7, 15, '#50546c', '#8088a0');
  stroke([40, 10], [34, 22], [42, 22], () => .8, '#fff8a0'); line(42, 22, 36, 34, '#fff8a0');
  thuyen(base, 24, 36, .85);
  bien(46, '#1c3c5c', '#88b8d8');
  for (const [a, b, c] of [[[0, 50], [12, 36], [24, 52]], [[20, 54], [34, 42], [44, 56]], [[42, 52], [56, 34], [66, 48]]]) sprite(base, '#0c2844', () => stroke(a, b, c, () => 3.4, '#b8e0f0'));
  // kiện hàng ném xuống biển
  sprite(base, '#1c0c04', () => poly([[45, 17], [57, 21], [53, 33], [41, 29]], '#b87c40')); line(45, 18, 53, 32, '#e0a860'); line(56, 22, 42, 28, GO_DAM);
  for (const [x, y] of [[36, 16], [40, 13], [38, 21]]) line(x, y, x + 4, y + 2, '#ffffff');
  thung(base, 10, 54, 13, 10);
  sprite(base, '#1c0c04', () => ell(47, 56, 6, 7, '#a86830')); line(41, 53, 52, 53, GO_DAM); line(41, 59, 52, 59, GO_DAM);
  for (const [x, y] of [[7, 52], [27, 57], [37, 59], [55, 55]]) { line(x, y, x - 2, y - 4, '#e8f8ff'); line(x + 3, y, x + 4, y - 3, '#e8f8ff'); }
  for (let i = 0; i < 24; i++) { const x = rnd() * 62, y = rnd() * 40; line(x, y, x - 1, y + 3, '#c8d8f0'); }
  lapLanh([[8, 30], [58, 8]], '#ffffff', true);
  beTen(K, 'Bỏ Hàng', 'Cứu Tàu');
});

the('Đổi Ca Trực Đêm', () => {
  const base = troi(6108, 'dem', 24);
  hao(32, 30, 2, '#203868'); trang(10, 12, 6, '#fff4c8', '#6880b0');
  lauDai(54, 44, '#586080', '#2c3458', '#ffe870');
  bien(50, '#142440', '#5878a8'); vanGo(56, '#7c5030', '#4c2c14');
  // chuông ca trực
  sprite(base, '#1c0c04', () => { rect(13, 14, 3, 44, GO); rect(48, 14, 3, 44, GO); rect(11, 11, 42, 4, GO); });
  line(32, 15, 32, 20, VANG);
  sprite(base, '#3a1c04', () => { poly([[25, 24], [28, 20], [36, 20], [39, 24], [42, 38], [45, 42], [19, 42], [22, 38]], '#e8ac38'); ell(32, 45, 3.4, 3, '#b87c18'); });
  line(27, 26, 25, 37, '#fff0a0'); rect(21, 38, 23, 2, '#b87c18');
  for (const s of [-1, 1]) for (const r of [17, 22]) for (let a = -.45; a <= .45; a += .1) px(32 + s * Math.cos(a) * r, 34 + Math.sin(a) * r, '#ffffff');
  // hai mũi tên xoay ca
  for (const [from, to, c] of [[.5, 2.6, '#80e8ff'], [3.65, 5.75, '#ffb060']]) { for (let a = from; a < to; a += .08) px(32 + Math.cos(a) * 14, 54 + Math.sin(a) * 6, c); const x = 32 + Math.cos(to) * 14, y = 54 + Math.sin(to) * 6; poly([[x - 3, y - 2], [x + 3, y], [x - 1, y + 3]], c); }
  longDen(base, 8, 30, '#ff9038'); longDen(base, 56, 26, '#58c8e8');
  lapLanh([[22, 6], [44, 5], [6, 42], [58, 14]], '#fff0a0');
  beTen(K, 'Đổi Ca', 'Trực Đêm');
});

the('Kiện Hàng Có Nhện', () => {
  const base = troi(6109, 'tim', 6);
  hao(32, 30, 2, '#44286c');
  gach(0, 62, '#342848', '#1c1430');
  vanGo(58, '#6c4428', '#3c2010');
  // mạng nhện góc trên
  for (let a = 0; a < 1.6; a += .39) line(0, 1, Math.cos(a) * 30, 1 + Math.sin(a) * 30, '#c8c0e0');
  for (const r of [10, 18, 26]) for (let a = 0; a < 1.56; a += .05) px(Math.cos(a) * r, 1 + Math.sin(a) * r, '#c8c0e0');
  // kiện hàng bung nắp
  sprite(base, '#1c0c04', () => { rect(12, 36, 41, 28, '#b87c40'); poly([[10, 30], [30, 22], [34, 27], [14, 36]], '#d89850'); });
  for (const y of [39, 60]) line(12, y, 52, y, GO_DAM); line(14, 41, 50, 58, '#e0a860'); line(50, 41, 14, 58, '#e0a860'); rect(12, 36, 41, 2, '#1c0c04');
  ell(32, 50, 7, 6, '#f0e0c0'); line(29, 47, 35, 53, '#c82c34'); line(35, 47, 29, 53, '#c82c34');
  nhen(base, 34, 31, .72); nhen(base, 55, 20, .48);
  line(55, 0, 55, 13, '#c8c0e0');
  for (const x of [20, 26, 45]) { px(x, 35, '#ff5860'); px(x + 2, 35, '#ff5860'); }
  lapLanh([[46, 7], [8, 46], [58, 52]], '#e8c8ff');
  beTen(K, 'Kiện Hàng', 'Có Nhện');
});

the('Quỷ Giả Mũi Tàu', () => {
  const base = troi(6110, 'rung', 8);
  hao(32, 28, 2, '#1c5c50'); trang(32, 22, 17, '#e8fff0', '#58a890');
  bien(48, '#103844', '#68c8c0');
  // mũi tàu gắn đầu quỷ gỗ
  sprite(base, '#1c0c04', () => { poly([[2, 44], [62, 44], [46, 64], [18, 64]], GO); poly([[26, 44], [38, 44], [36, 62], [28, 62]], '#a86838'); });
  for (const y of [49, 55]) line(8 + (y - 44) * .9, y, 56 - (y - 44) * .9, y, GO_DAM);
  hai((s) => sprite(base, '#1c0c04', () => stroke([32 + s * 9, 20], [32 + s * 22, 16], [32 + s * 19, 3], (t) => 3 - t * 2.4, '#e8d8a8')));
  sprite(base, '#1c0404', () => { ell(32, 29, 13, 14, '#b83c2c'); hai((s) => poly([[32 + s * 11, 25], [32 + s * 21, 22], [32 + s * 12, 33]], '#b83c2c')); });
  hai((s) => { stroke([32 + s * 2, 23], [32 + s * 8, 17], [32 + s * 12, 22], () => .8, '#2c0c04'); ell(32 + s * 6, 27, 3.4, 3, '#ffe040'); ell(32 + s * 6, 27, 1, 2.4, '#1c0400'); });
  ell(32, 32, 3, 2, '#d86048');
  sprite(base, '#1c0404', () => poly([[23, 36], [41, 36], [37, 42], [27, 42]], '#38080c'));
  for (const x of [25, 29, 34, 38]) poly([[x - 1, 36], [x + 2, 36], [x, 39]], '#fff8e0');
  ell(32, 41, 3.4, 1.6, '#e86878');
  // vân gỗ lộ ra: chỉ là tượng giả
  for (const [a, b] of [[[21, 33], [24, 41]], [[43, 32], [40, 41]], [[30, 17], [31, 22]]]) line(a[0], a[1], b[0], b[1], '#7c2418');
  for (const [x, y] of [[21, 20], [43, 20]]) { px(x, y, '#e8ac38'); px(x + 1, y, '#e8ac38'); }
  stroke([2, 58], [14, 50], [20, 62], () => 1.2, '#d8fff4'); stroke([62, 56], [50, 50], [44, 63], () => 1.2, '#d8fff4');
  lapLanh([[8, 10], [56, 30], [10, 34]], '#d8fff0', true);
  beTen(K, 'Quỷ Giả', 'Mũi Tàu');
});

/* ---------- 1 sao ---------- */
the('Sói Biển Che Mặt', () => {
  const base = troi(6111, 'bien', 6);
  trang(48, 14, 9, '#f0f8ff', '#6898c0');
  bien(46, '#14385c', '#78b0d8'); vanGo(56, '#7c5030', '#4c2c14');
  sprite(base, '#181c28', () => stroke([42, 58], [66, 52], [54, 32], (t) => 3 + Math.sin(t * 3) * 2.6, '#8894ac'));
  thu(base, { x: 30, y: 30, r: 12, mau: '#8894ac', bung: '#e8ecf4', mauTai: '#3c4458', mauMat: '#f8c830' });
  sprite(base, '#3c1008', () => poly([[19, 24], [30, 21], [41, 24], [38, 33], [30, 29], [22, 33]], '#f8f0e0'));
  hai((s) => { ell(30 + s * 6, 27, 2.8, 2, '#1c1420'); px(30 + s * 6, 27, '#f8c830'); line(30 + s * 8, 23, 30 + s * 10, 30, '#c82c34'); });
  rect(20, 40, 21, 3, '#2c5890'); poly([[24, 43], [36, 43], [30, 50]], '#2c5890'); px(29, 45, '#ffffff'); px(31, 45, '#ffffff');
  lapLanh([[10, 12], [56, 36], [18, 6]], '#e8f8ff');
  beTen(K, 'Sói Biển', 'Che Mặt');
});

the('Nhện Đen Hầm Tàu', () => {
  const base = troi(6112, 'khuya', 0);
  vanGo(2, '#3c241c', '#24140c');
  for (const x of [4, 58]) rect(x - 2, 0, 5, 64, '#54341c');
  // cửa sổ tròn
  sprite(base, '#1c0c04', () => ell(47, 15, 9, 9, '#c89038')); ell(47, 15, 6.4, 6.4, '#203868'); ell(44, 13, 2, 2, '#fff4c8'); line(41, 18, 53, 18, '#5878a8');
  line(24, 0, 24, 24, '#d8d0f0');
  nhen(base, 24, 32, 1.15);
  thung(base, 34, 50, 18, 14); thung(base, 7, 55, 15, 9);
  for (let a = 3.2; a < 4.7; a += .04) for (const r of [8, 14]) px(63 + Math.cos(a) * r, 63 + Math.sin(a) * r, '#b8b0d0');
  lapLanh([[10, 12], [54, 36], [36, 7]], '#e8c8ff');
  beTen(K, 'Nhện Đen', 'Hầm Tàu');
});

the('Tượng Gỗ Hóa Quỷ', () => {
  const base = troi(6113, 'xam', 8);
  hao(32, 30, 1, '#6c5c84');
  vanGo(52, '#7c5030', '#4c2c14');
  // tượng gỗ nứt ra ánh tím
  sprite(base, '#1c0c04', () => { rect(19, 50, 27, 9, '#8c5c34'); poly([[24, 22], [40, 22], [43, 50], [21, 50]], '#b87c44'); ell(32, 22, 10, 11, '#b87c44'); });
  rect(17, 57, 31, 4, '#5c3418');
  hai((s) => sprite(base, '#1c0c04', () => poly([[32 + s * 4, 14], [32 + s * 14, 4], [32 + s * 10, 19]], '#98602c')));
  hai((s) => { ell(32 + s * 4.6, 22, 2.6, 2.2, '#f8a0ff'); px(32 + s * 4.6, 22, '#ffffff'); });
  line(27, 29, 37, 29, '#3c1c08'); for (const x of [29, 32, 35]) line(x, 28, x, 30, '#3c1c08');
  for (const [a, b] of [[[32, 33], [28, 39]], [[28, 39], [34, 43]], [[34, 43], [30, 50]], [[34, 43], [39, 46]]]) { line(a[0], a[1], b[0], b[1], '#f8a0ff'); line(a[0] + 1, a[1], b[0] + 1, b[1], '#8828a8'); }
  for (const [a, b, c] of [[[18, 50], [4, 36], [14, 20]], [[46, 50], [60, 34], [50, 18]]]) stroke(a, b, c, (t) => 2.4 - t * 2, '#b048d8');
  chamSang(14, '#f0b0ff', '#ffffff', 4, 46); lapLanh([[9, 10], [55, 46]], '#f8d0ff');
  beTen(K, 'Tượng Gỗ', 'Hóa Quỷ');
});

the('Phao Cứu Đồng Đội', () => {
  const base = troi(6114, 'ngay', 6);
  may(12, 12, 9, '#e8f4ff', '#ffffff'); may(52, 8, 10, '#e8f4ff', '#ffffff');
  bien(36, '#2c70a8', '#a8e0f8');
  // dây thừng từ tay đồng đội
  stroke([0, 16], [10, 44], [22, 40], () => .9, '#e0c080'); tayVe(base, [-4, 8], [4, 14], [6, 25], '#a81c2c');
  sprite(base, '#3c0c08', () => ell(36, 44, 18, 13, '#f4f0e8'));
  paint((x, y) => ((x - 36) / 18) ** 2 + ((y - 44) / 13) ** 2 <= 1 && (Math.abs(x - 36) < 5 || Math.abs(y - 44) < 4), '#e83840');
  ell(36, 44, 8, 5.4, '#2c70a8'); vong(36, 44, 8, 5.4, '#3c0c08', .1);
  thu(base, { x: 36, y: 29, r: 7.4, mau: '#e8a860', bung: '#fff0d8', tai: 'tron', mauTai: '#a86830' });
  hai((s) => sprite(base, '#3c1c08', () => ell(36 + s * 9, 39, 3.4, 2.6, '#e8a860')));
  for (const [a, b, c] of [[[10, 56], [22, 50], [34, 58]], [[38, 58], [50, 50], [62, 56]]]) stroke(a, b, c, () => 1, '#e8f8ff');
  for (const [x, y] of [[18, 30], [56, 32], [54, 24]]) { line(x, y, x - 1, y - 3, '#ffffff'); }
  lapLanh([[24, 16], [50, 20], [8, 50]], '#ffffff', true);
  beTen(K, 'Phao Cứu', 'Đồng Đội');
});
