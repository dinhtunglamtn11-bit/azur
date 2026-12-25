// BỘ 3 · Tiếng Nhật (yêu quái, thần thoại Nhật): 14 thẻ theo bộ Aradel trong file Excel.
import { rnd, px, rect, paint, ell, poly, line, stroke, checker, sprite, trang, mat, maHong, lapLanh, may, toaSang, the } from '../the-but.js';
import { MAU_BO, DA, VANG, VANG_SANG, hai, beTen, troi, hao, dat, nui, thong, cayTron, bien, gach, vanGo, roi, chamSang, longDen, vong, tayVe, kiem, gay, sachMo, lua, quaCau, chibi, thu } from './the-ve-chung.js';

const K = MAU_BO.nhat;
const torii = (base, x, y, w, c = '#d8382c') => sprite(base, '#3a0808', () => { rect(x - w, y, w * 2 + 1, 3, c); rect(x - w - 2, y - 3, w * 2 + 5, 2, '#2c1418'); rect(x - w + 3, y + 7, w * 2 - 5, 2, c); for (const s of [-1, 1]) rect(x + s * (w - 4) - 1, y, 3, 62 - y, c); });
const anhDao = (x, y) => { for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) px(x + a, y + b, '#ffc0d8'); px(x, y, '#fff0a0'); };
const canhDao = (base, s) => { const X = (v) => (s < 0 ? v : 63 - v); sprite(base, '#2c1008', () => stroke([X(2), 14], [X(12), 8], [X(22), 10], (t) => 2 - t * 1.4, '#6c3c2c')); for (const [a, b, r] of [[6, 10, 5], [13, 7, 4], [21, 10, 3.4], [4, 19, 3.6]]) ell(X(a), b, r, r * .8, '#ff9cc0'); for (const [a, b] of [[6, 9], [13, 6], [21, 10], [4, 19], [10, 13], [17, 12]]) anhDao(X(a), b); };

/* ---------- 5 sao ---------- */
the('Công Chúa Otohime', () => {
  const base = troi(3101, 'bien', 10);
  hao(32, 22, 5, '#1c6c9c', '#88e0e8', '#fff0c0'); trang(32, 22, 17, '#fff8e8', '#90d8e0');
  // long cung dưới đáy biển
  for (const s of [-1, 1]) { const x = 32 + s * 24; rect(x - 6, 40, 13, 22, '#c8485c'); sprite(base, '#3a0c1c', () => poly([[x - 10, 41], [x - 6, 34], [x + 7, 34], [x + 11, 41]], '#2c9c8c')); for (const y of [46, 54]) rect(x - 2, y, 4, 4, VANG_SANG); }
  dat('#c8a070', '#fff0c0', 62);
  for (const [x, c] of [[6, '#ff7078'], [58, '#ff9860'], [14, '#f060a0']]) { sprite(base, '#3a0818', () => { stroke([x, 66], [x, 58], [x - 4, 52], () => 1.4, c); stroke([x, 60], [x + 2, 56], [x + 5, 54], () => 1, c); }); }
  chibi(base, { kieu: 'kimono', ao: '#f870a0', ao2: '#fff0f4', dai: '#38b8c0', toc: 'dai', mauToc: '#1c2448', mauMat: '#105878' });
  hai((s) => { sprite(base, '#100818', () => ell(32 + s * 7, 13, 4, 3.6, '#1c2448')); stroke([32 + s * 10, 12], [32 + s * 16, 14], [32 + s * 14, 24], () => .4, VANG); px(32 + s * 14, 25, '#ff5070'); });
  sprite(base, '#3a1c04', () => poly([[25, 17], [28, 11], [30, 15], [32, 8], [34, 15], [36, 11], [39, 17]], VANG)); ell(32, 14, 1.6, 1.6, '#40e0ff');
  // khăn lụa bay
  hai((s) => sprite(base, '#286878', () => stroke([32 + s * 8, 36], [32 + s * 32, 20], [32 + s * 27, 48], (t) => 2.2 - t, '#b8f8f0')));
  hai((s) => tayVe(base, [32 + s * 9, 39], [32 + s * 16, 44], [32 + s * 6, 45], '#f870a0'));
  quaCau(base, 32, 43, 4.4, '#70e8ff', '#d8fcff', '#105878');
  // bọt biển và cá
  for (const [x, y, r] of [[9, 12, 2.4], [55, 16, 2], [13, 30, 1.6], [52, 7, 1.4], [58, 30, 1.6]]) { vong(x, y, r, r, '#e8fcff', .3); px(x - 1, y - 1, '#ffffff'); }
  for (const [x, y, s, c] of [[9, 22, 1, '#ffb030'], [55, 25, -1, '#ff6890']]) { sprite(base, '#3a1004', () => { ell(x, y, 3.4, 2.2, c); poly([[x - s * 3, y], [x - s * 6, y - 3], [x - s * 6, y + 3]], c); }); px(x + s * 2, y - 1, '#201008'); }
  lapLanh([[32, 4], [20, 7], [45, 6], [6, 44], [58, 46], [20, 62], [46, 63]], '#e8ffff', true);
  beTen(K, 'Công Chúa', 'Otohime');
});

/* ---------- 4 sao ---------- */
the('Miêu Yêu Lửa Xanh', () => {
  const base = troi(3102, 'khuya', 36);
  hao(32, 28, 4, '#242478', '#60c0f8'); trang(32, 24, 18, '#e8f0ff', '#6888d0');
  torii(base, 32, 12, 24, '#8c2438');
  dat('#201830', '#60509c');
  // hai đuôi chẻ đôi
  hai((s) => sprite(base, '#0c1438', () => { stroke([32 + s * 8, 58], [32 + s * 32, 56], [32 + s * 24, 26], (t) => 4 - t * 1.4, '#383058'); }));
  hai((s) => lua(base, 32 + s * 24, 27, 4.4, '#2890ff', '#c8f8ff'));
  thu(base, { x: 32, y: 36, r: 12, mau: '#403864', bung: '#c8c0e0', mauTai: '#80e8ff', mauMat: '#04101c', vien: '#100820' });
  hai((s) => { ell(32 + s * 6, 35, 3.4, 3.4, '#70f8ff'); line(32 + s * 6, 33, 32 + s * 6, 37, '#04101c'); px(32 + s * 6 - 1, 34, '#ffffff'); });
  hai((s) => { line(32 + s * 8, 41, 32 + s * 17, 39, '#e8f8ff'); line(32 + s * 8, 43, 32 + s * 17, 44, '#e8f8ff'); });
  poly([[32, 26], [34, 29], [32, 32], [30, 29]], '#c8f8ff');
  for (let x = 23; x < 42; x++) { px(x, 45, x % 4 < 2 ? '#f8f0d8' : '#c89848'); px(x, 46, x % 4 < 2 ? '#c89848' : '#f8f0d8'); }
  for (const x of [27, 37]) poly([[x, 47], [x + 3, 50], [x, 51], [x + 3, 54], [x - 1, 52]], '#ffffff');
  lua(base, 8, 40, 4, '#2890ff', '#c8f8ff'); lua(base, 56, 44, 3.4, '#2890ff', '#c8f8ff'); lua(base, 10, 58, 3, '#2890ff', '#c8f8ff');
  chamSang(30, '#80e8ff', '#ffffff', 4, 58); lapLanh([[9, 8], [55, 9], [32, 5], [57, 28], [7, 24]], '#a8f0ff', true);
  beTen(K, 'Miêu Yêu', 'Lửa Xanh');
});

the('Phù Chú Gọi Miêu', () => {
  const base = troi(3103, 'tim', 24);
  hao(32, 30, 4, '#5c2888', '#f090d0');
  torii(base, 32, 36, 26);
  dat('#341c34', '#90588c');
  vong(32, 62, 27, 6, '#70d0ff', .05); vong(32, 62, 20, 4, '#3890d8', .07);
  // mèo lam hiện trong khói
  may(32, 18, 17, '#4c58b8', '#a8c0ff');
  hai((s) => sprite(base, '#101848', () => poly([[32 + s * 4, 12], [32 + s * 13, 4], [32 + s * 12, 17]], '#584878')));
  sprite(base, '#101848', () => ell(32, 16, 11, 8.6, '#584878'));
  hai((s) => { ell(32 + s * 5, 15, 2.8, 2.4, '#a8ffff'); line(32 + s * 5, 14, 32 + s * 5, 17, '#04101c'); }); px(32, 20, '#1c1030'); line(30, 22, 32, 21, '#1c1030'); line(34, 22, 32, 21, '#1c1030');
  chibi(base, { y: 37, kieu: 'kimono', ao: '#f4f0f8', ao2: '#c83848', dai: '#c83848', toc: 'duoi', mauToc: '#241830', mauMat: '#401858', kieuMat: 'gian', mieng: 'mo' });
  // lá bùa
  sprite(base, '#6c3c04', () => rect(45, 30, 8, 17, '#fff0a0'));
  line(49, 32, 49, 44, '#c82c20'); for (const y of [34, 38, 41]) line(47, y, 51, y + 1, '#c82c20');
  tayVe(base, [41, 51], [50, 54], [48, 47], '#f4f0f8'); tayVe(base, [23, 51], [15, 52], [18, 44], '#f4f0f8');
  for (const [x, y, g] of [[10, 34, -1], [13, 24, 1], [53, 22, -1]]) { sprite(base, '#6c3c04', () => poly([[x, y], [x + 4, y + g], [x + 3, y + 8 + g], [x - 1, y + 8]], '#fff0a0')); line(x + 1, y + 2, x + 1, y + 6, '#c82c20'); }
  lapLanh([[18, 44], [49, 28], [8, 14], [56, 12], [6, 52], [58, 55]], '#a8f0ff', true);
  beTen(K, 'Phù Chú', 'Gọi Miêu');
});

/* ---------- 3 sao ---------- */
the('Bách Quỷ Dạ Hành', () => {
  const base = troi(3104, 'khuya', 20);
  hao(32, 18, 3, '#34105c'); trang(32, 18, 14, '#ffd8a0', '#a85888');
  nui(8, 56, 18, 20, '#1c1038', '#584888'); nui(56, 56, 18, 24, '#1c1038', '#584888');
  dat('#241830', '#6c548c');
  // đèn lồng yêu quái
  sprite(base, '#3a0808', () => { ell(14, 26, 8, 10, '#f08828'); rect(10, 14, 9, 3, '#3c2418'); rect(10, 35, 9, 3, '#3c2418'); });
  mat(14, 23, 2.6, '#200808'); line(9, 30, 19, 30, '#5c0c0c'); ell(14, 33, 2.4, 3, '#e83858');
  // dù một chân
  sprite(base, '#1c0828', () => poly([[38, 30], [50, 9], [62, 30], [56, 27], [50, 31], [44, 27]], '#8c4cb8'));
  for (const x of [44, 50, 56]) line(50, 10, x, 28, '#c890e8');
  mat(46, 22, 2); mat(54, 22, 2); ell(50, 27, 2, 1.4, '#e83858');
  sprite(base, '#1c0c04', () => { line(50, 31, 50, 41, '#c89860'); rect(47, 41, 8, 3, '#8c5c30'); });
  // tiểu quỷ sừng dẫn đầu
  chibi(base, { x: 32, y: 39, da: '#f08878', kieu: 'tunic', ao: '#e8a828', ao2: '#3c2418', dai: '#3c2418', toc: 'bob', mauToc: '#f8e8c8', mauMat: '#3c0808', mieng: 'mo' });
  hai((s) => sprite(base, '#3a1c04', () => poly([[32 + s * 4, 30], [32 + s * 8, 20], [32 + s * 10, 31]], '#fff4d0')));
  for (const [x, y] of [[26, 62], [33, 59], [38, 63]]) line(x, y, x + 2, y + 1, '#3c2418');
  tayVe(base, [41, 53], [50, 54], [52, 47], '#e8a828', '#f08878'); sprite(base, '#1c0c04', () => stroke([52, 49], [56, 40], [57, 34], (t) => 1 + t * 2.4, '#7c4c24'));
  lua(base, 8, 48, 3.4, '#38c878', '#e0ffd0'); lua(base, 24, 12, 2.6, '#38c878', '#e0ffd0'); lua(base, 58, 46, 2.6, '#2890ff', '#c8f8ff');
  chamSang(20, '#ffb060', '#fff0c0', 4, 40); lapLanh([[30, 6], [44, 5], [6, 8]], '#ffe870');
  beTen(K, 'Bách Quỷ', 'Dạ Hành');
});

the('Bão Sương Lốc Xoáy', () => {
  const base = troi(3105, 'suong', 8);
  hao(32, 28, 3, '#6c8c94');
  nui(10, 60, 20, 30, '#34545c', '#88b0b0'); nui(55, 60, 20, 36, '#2c4c54', '#80a8a8');
  dat('#2c4440', '#80a898');
  // lốc xoáy sương
  for (let i = 0; i < 9; i++) { const y = 60 - i * 6, r = 6 + i * 2.6, x = 32 + Math.sin(i * 1.2) * 4; sprite(base, '#3c6470', () => ell(x, y, r, 3.4, i % 2 ? '#e8f8f4' : '#b8dcdc')); stroke([x - r * .7, y], [x, y + 2.4], [x + r * .7, y - 1], () => .4, '#70a0a8'); }
  // mắt thần gió trong tâm bão
  hai((s) => { sprite(base, '#082830', () => poly([[32 + s * 3, 17], [32 + s * 13, 12], [32 + s * 10, 19], [32 + s * 4, 20]], '#38e8d0')); mat(32 + s * 7, 16, 1.4, '#04303c'); });
  for (const [x, y, c] of [[9, 20, '#e84830'], [55, 36, '#f8a030'], [12, 48, '#68b848'], [53, 12, '#e84830'], [46, 56, '#68b848'], [18, 9, '#f8a030']]) { sprite(base, '#2c1408', () => poly([[x, y - 2.4], [x + 3, y], [x, y + 2.4], [x - 3, y]], c)); line(x + 3, y, x + 5, y + 1, '#5c3418'); }
  for (const [a, b, c] of [[[3, 34], [14, 26], [26, 30]], [[61, 22], [50, 28], [40, 24]], [[4, 56], [16, 50], [28, 56]]]) stroke(a, b, c, () => .5, '#ffffff');
  lapLanh([[32, 8], [8, 36], [57, 50]], '#d8ffff', true);
  beTen(K, 'Bão Sương', 'Lốc Xoáy');
});

the('Tanuki Khổng Lồ', () => {
  const base = troi(3106, 'hoanghon', 12);
  hao(32, 24, 3, '#c85860'); trang(32, 22, 18, '#fff0c0', '#f8a868');
  // làng nhỏ xíu phía dưới
  dat('#3c3428', '#a89060', 60);
  sprite(base, '#2c1408', () => stroke([50, 56], [66, 48], [56, 34], (t) => 5 - t * 1.4, '#7c5434')); line(56, 44, 61, 45, '#3c2414'); line(55, 51, 60, 54, '#3c2414');
  thu(base, { x: 32, y: 24, r: 15, mau: '#9c7048', bung: '#f4e0b8', tai: 'tron', mauTai: '#4c2c1c', mauMat: '#1c0c04' });
  hai((s) => sprite(base, '#2c1408', () => ell(32 + s * 7, 23, 5, 4.4, '#3c2418'))); hai((s) => mat(32 + s * 7, 23, 2.4, '#100804'));
  ell(32, 28, 2.4, 1.8, '#1c0c08'); line(28, 32, 36, 32, '#3c1c10');
  // lá thần trên đầu
  sprite(base, '#0c280c', () => poly([[26, 10], [32, 2], [40, 7], [34, 13]], '#58b848')); line(28, 11, 37, 5, '#2c6c24');
  for (const [x, h, c] of [[7, 8, '#c84838'], [18, 6, '#4868a8'], [46, 7, '#c89838'], [57, 9, '#c84838']]) { rect(x - 4, 66 - h, 8, h, '#f4e8d0'); sprite(base, '#1c0c08', () => poly([[x - 6, 66 - h], [x, 60 - h], [x + 6, 66 - h]], c)); px(x - 1, 64 - h + 2, '#3c2414'); px(x + 1, 64 - h + 2, '#3c2414'); }
  may(8, 44, 8, '#ffe0d0', '#ffffff'); may(57, 24, 7, '#ffe0d0', '#ffffff');
  lapLanh([[9, 10], [55, 10], [6, 30], [46, 5]], '#e8ff90', true);
  beTen(K, 'Tanuki', 'Khổng Lồ');
});

/* ---------- 2 sao ---------- */
the('Gương Thần Soi Nước', () => {
  const base = troi(3107, 'dem', 24);
  hao(32, 28, 2, '#284080');
  canhDao(base, -1); canhDao(base, 1);
  bien(50, '#1c4874', '#88c8f0');
  sprite(base, '#3a1c04', () => { ell(32, 28, 19, 19, '#c89838'); for (let k = 0; k < 8; k++) { const a = k * Math.PI / 4; ell(32 + Math.cos(a) * 19, 28 + Math.sin(a) * 19, 3.4, 3.4, VANG); } });
  ell(32, 28, 15, 15, '#80d0f0'); ell(32, 28, 13, 13, '#c8f0ff');
  // bóng cô bé trong gương bị mờ kĩ năng
  chibi(base, { x: 32, y: 27, da: '#e8f8ff', kieu: 'none', toc: 'bob', mauToc: '#5888b8', mauMat: '#285888', mieng: 'thang' });
  stroke([21, 24], [24, 17], [31, 15], () => .5, '#ffffff'); line(20, 27, 20, 33, '#ffffff');
  for (const rx of [8, 14, 21]) vong(32, 57, rx, rx * .22, '#d8f4ff', .1);
  sprite(base, '#3a1004', () => poly([[28, 47], [36, 47], [39, 55], [25, 55]], '#a84830'));
  for (const [x, y] of [[9, 36], [55, 40], [13, 54], [50, 62]]) anhDao(x, y);
  lapLanh([[14, 14], [50, 16], [53, 52]], '#e8fcff', true);
  beTen(K, 'Gương Thần', 'Soi Nước');
});

the('Giáp Rễ Cổ Thụ', () => {
  const base = troi(3108, 'rung', 10);
  hao(32, 32, 2, '#20644c');
  rect(20, 2, 25, 62, '#5c3c20'); for (const x of [23, 29, 37, 42]) stroke([x, 2], [x + 3, 30], [x - 1, 62], () => .6, '#3c2410');
  for (let i = 0; i < 40; i++) { const x = 3 + rnd() * 58, y = 2 + rnd() * 12; ell(x, y, 4.4, 2.8, i % 2 ? '#2c8448' : '#1c6438'); }
  dat('#2c5030', '#88b860');
  chibi(base, { kieu: 'giap', ao: '#8c5c30', ao2: '#d8b070', dai: '#4c8c38', toc: 'ngan', mauToc: '#241c14', mauMat: '#184828' });
  // giáp bằng rễ cây quấn quanh
  hai((s) => { sprite(base, '#2c1404', () => { stroke([32 + s * 18, 64], [32 + s * 24, 46], [32 + s * 8, 37], (t) => 3 - t * 1.8, '#a87040'); stroke([32 + s * 14, 66], [32 + s * 4, 52], [32 + s * 15, 46], (t) => 2.4 - t * 1.4, '#8c5828'); }); });
  for (const [x, y] of [[14, 50], [50, 48], [22, 38], [43, 37], [32, 52]]) { sprite(base, '#0c280c', () => poly([[x, y - 3], [x + 4, y], [x, y + 2], [x - 3, y - 1]], '#68c850')); }
  sprite(base, '#2c1404', () => { poly([[20, 22], [22, 14], [32, 11], [42, 14], [44, 22], [38, 18], [32, 19], [26, 18]], '#8c5828'); });
  for (const [x, y] of [[23, 12], [32, 9], [41, 12]]) { ell(x, y, 3.4, 2, '#68c850'); px(x, y, '#d8ffa0'); }
  vong(32, 44, 26, 24, '#a8ffc0', .18);
  lapLanh([[9, 28], [55, 26], [12, 16]], '#d8ffa0');
  beTen(K, 'Giáp Rễ', 'Cổ Thụ');
});

the('Daruma Trừng Mắt', () => {
  const base = troi(3109, 'do', 8);
  hao(32, 28, 2, '#a82c20');
  gach(48, 62, '#5c2c20', '#2c100c');
  vanGo(62, '#8c5828', '#4c2c14');
  sprite(base, '#2c0404', () => { ell(32, 40, 22, 22, '#d82c24'); ell(32, 26, 18, 16, '#d82c24'); });
  ell(23, 22, 4, 6, '#f06050');
  sprite(base, '#8c3c10', () => ell(32, 30, 15, 13, '#fce4c8'));
  hai((s) => { stroke([32 + s * 2, 25], [32 + s * 9, 16], [32 + s * 15, 27], (t) => 1.8 - t, '#1c0c08'); sprite(base, '#1c0c08', () => ell(32 + s * 7, 29, 5.4, 5.4, '#ffffff')); ell(32 + s * 7, 29, 2.8, 2.8, '#100804'); px(32 + s * 7 - 1, 28, '#ffffff'); stroke([32 + s * 2, 36], [32 + s * 10, 34], [32 + s * 14, 43], (t) => 2 - t * 1.6, '#3c2418'); });
  line(29, 39, 35, 39, '#8a2820');
  stroke([15, 46], [32, 58], [49, 46], () => .8, VANG); stroke([19, 54], [32, 64], [45, 54], () => .8, VANG);
  poly([[32, 47], [36, 52], [32, 57], [28, 52]], VANG);
  for (const [x, y] of [[8, 20], [56, 20]]) { toaSang(x, y, '#ffb030', 1, 99); }
  for (const s of [-1, 1]) for (const d of [0, 4, 8]) line(32 + s * (22 + d / 2), 14 + d * 2, 32 + s * (29), 10 + d * 3, '#fff0a0');
  lapLanh([[10, 9], [54, 9], [7, 40], [57, 40]], '#ffe870', true);
  beTen(K, 'Daruma', 'Trừng Mắt');
});

the('Sư Thầy Bướm Mộng', () => {
  const base = troi(3110, 'ngoc', 12);
  hao(32, 26, 2, '#30887c'); trang(32, 24, 14, '#f0fff0', '#80d0b8');
  canhDao(base, -1);
  nui(56, 62, 18, 30, '#1c5050', '#68a898');
  dat('#2c5448', '#88c8a0');
  const buom = (x, y, k, c) => { hai((s) => sprite(base, '#1c0828', () => { ell(x + s * 3.4 * k, y - 1.6 * k, 3.4 * k, 2.8 * k, c); ell(x + s * 2.4 * k, y + 2 * k, 2.4 * k, 2 * k, c); })); line(x, y - 3 * k, x, y + 3 * k, '#1c0828'); hai((s) => px(x + s * 3 * k, y - 2 * k, '#ffffff')); };
  chibi(base, { kieu: 'robe', ao: '#e89838', ao2: '#fff0c8', dai: '#8a3420', toc: 'troc', kieuMat: 'nham' });
  line(23, 36, 41, 52, '#a8501c'); line(22, 37, 40, 53, '#a8501c');
  for (let a = .3; a < 2.9; a += .32) sprite(base, '#2c1008', () => ell(32 + Math.cos(a) * 8, 38 + Math.sin(a) * 8, 1.4, 1.4, '#8c3c2c'));
  hai((s) => tayVe(base, [32 + s * 9, 39], [32 + s * 15, 50], [32 + s * 3, 47], '#e89838'));
  buom(12, 34, 1.2, '#c878f0'); buom(52, 30, 1.4, '#60c8ff'); buom(48, 12, 1, '#ff90c0'); buom(16, 20, .8, '#80f0d0'); buom(52, 50, .9, '#ffd050');
  lapLanh([[32, 8], [8, 48], [58, 42]], '#d8fff0', true); chamSang(14, '#c8ffe0', '#ffffff', 6, 54);
  beTen(K, 'Sư Thầy', 'Bướm Mộng');
});

/* ---------- 1 sao ---------- */
the('Mộc Linh Gốc Cây', () => {
  const base = troi(3111, 'suong', 8);
  thong(9, 60, 40, '#2c5450', '#68908c'); thong(55, 60, 46, '#24484c', '#60848c'); thong(20, 58, 24, '#3c6860', '#80a8a0');
  may(14, 50, 12, '#c8e0d8', '#ffffff'); may(50, 48, 12, '#c8e0d8', '#ffffff');
  dat('#34543c', '#90b878');
  // chú tinh linh gốc cây, đội mầm non
  sprite(base, '#1c1004', () => { poly([[20, 36], [44, 36], [46, 60], [50, 65], [39, 62], [32, 65], [25, 62], [14, 65], [18, 60]], '#a8784c'); });
  ell(32, 36, 12, 4, '#e8c898'); vong(32, 36, 7, 2.4, '#a8784c', .2); vong(32, 36, 3, 1, '#a8784c', .3);
  for (const x of [23, 41]) stroke([x, 42], [x + 1, 50], [x, 58], () => .4, '#7c5430');
  hai((s) => { mat(32 + s * 6, 47, 2.6, '#100804'); maHong(32 + s * 10, 51); }); ell(32, 53, 2, 1.6, '#4c2414');
  stroke([32, 34], [31, 27], [34, 24], () => .8, '#3c8c38');
  sprite(base, '#0c280c', () => { ell(27, 24, 6, 3.6, '#78d058'); ell(40, 22, 6, 4, '#98e070'); }); line(24, 24, 31, 25, '#3c8c38'); line(36, 24, 44, 20, '#3c8c38');
  hai((s) => sprite(base, '#1c1004', () => stroke([32 + s * 13, 48], [32 + s * 19, 46], [32 + s * 20, 41], () => 1.6, '#a8784c')));
  lapLanh([[11, 28], [52, 34], [44, 12]], '#d8ffd0');
  beTen(K, 'Mộc Linh', 'Gốc Cây');
});

the('Chuông Gió Gọi Linh', () => {
  const base = troi(3112, 'binhminh', 8);
  nui(12, 62, 22, 24, '#4c5478', '#a0a0c0'); nui(54, 62, 20, 30, '#444c70', '#9898b8');
  // mái hiên gỗ
  rect(0, 2, 64, 8, '#5c3420'); line(0, 10, 63, 10, '#2c1408'); for (let x = 6; x < 64; x += 12) rect(x, 2, 3, 8, '#7c4c2c');
  vanGo(58, '#8c5c38', '#54341c');
  line(32, 10, 32, 18, '#1c0c08');
  sprite(base, '#28486c', () => { ell(32, 27, 11, 10, '#b8e8f8'); rect(21, 27, 23, 6, '#b8e8f8'); });
  ell(27, 23, 3, 4, '#ffffff'); ell(36, 28, 3, 2.4, '#ff6878'); poly([[39, 28], [43, 25], [43, 31]], '#ff6878'); px(35, 27, '#200808');
  line(32, 33, 32, 43, '#1c0c08'); ell(32, 36, 1.6, 1.6, VANG);
  sprite(base, '#3a0818', () => rect(28, 43, 9, 14, '#ffc0d0')); anhDao(32, 47); anhDao(31, 53);
  // linh sương hiện ra
  for (const [x, y] of [[13, 36], [51, 32]]) { stroke([x, y + 13], [x - 5, y + 8], [x, y], (t) => .4 + t * 3.4, '#e0f8ff'); sprite(base, '#5888a8', () => ell(x, y, 5, 4.6, '#f4fcff')); mat(x - 2, y, 1.2, '#184868'); mat(x + 2, y, 1.2, '#184868'); }
  for (const s of [-1, 1]) for (const r of [15, 19]) for (let a = -.5; a <= .5; a += .12) px(32 + s * Math.cos(a) * r, 27 + Math.sin(a) * r, '#ffffff');
  lapLanh([[9, 18], [55, 17], [46, 52], [15, 56]], '#ffffff');
  beTen(K, 'Chuông Gió', 'Gọi Linh');
});

the('Lồng Đèn Gọi Bướm', () => {
  const base = troi(3113, 'khuya', 28);
  trang(50, 12, 6, '#fff4c8', '#8878b8');
  torii(base, 14, 30, 11, '#7c2438');
  dat('#241c34', '#5c508c');
  chibi(base, { x: 28, y: 31, kieu: 'kimono', ao: '#5868b8', ao2: '#e8ecff', dai: '#e8a838', toc: 'haibui', mauToc: '#1c1424', mauMat: '#241848' });
  sprite(base, '#1c0c04', () => line(41, 44, 52, 24, '#8c5c30')); line(52, 24, 52, 28, '#1c0c04');
  sprite(base, '#3a0808', () => { ell(52, 36, 7, 8, '#ff8838'); rect(48, 27, 9, 3, '#3c2418'); rect(48, 43, 9, 3, '#3c2418'); });
  ell(52, 36, 4, 5, '#ffe070'); line(52, 29, 52, 43, '#e85820');
  tayVe(base, [37, 44], [44, 50], [42, 43], '#5868b8'); tayVe(base, [19, 44], [12, 52], [17, 55], '#5868b8');
  for (const [x, y, c] of [[44, 18, '#80e8ff'], [57, 22, '#c890ff'], [39, 30, '#80e8ff'], [55, 54, '#c890ff']]) { hai((s) => sprite(base, '#181440', () => { ell(x + s * 2.4, y - 1, 2.2, 2, c); ell(x + s * 1.6, y + 1.4, 1.4, 1.2, c); })); line(x, y - 2, x, y + 2, '#181440'); }
  chamSang(16, '#ffd060', '#fff0c0', 20, 56); lapLanh([[10, 12], [32, 6]], '#fff0a0');
  beTen(K, 'Lồng Đèn', 'Gọi Bướm');
});

the('Quạt Tengu Đổi Gió', () => {
  const base = troi(3114, 'ngay', 4);
  may(12, 14, 10, '#e8f4ff', '#ffffff'); may(52, 22, 11, '#e8f4ff', '#ffffff');
  nui(8, 66, 18, 26, '#38684c', '#80b878'); nui(58, 66, 20, 30, '#2c5c44', '#70a868');
  dat('#4c6c38', '#a8d070');
  // thiên cẩu cánh đen, mũi dài
  hai((s) => sprite(base, '#08060c', () => { for (let i = 0; i < 4; i++) stroke([32 + s * 8, 40], [32 + s * (22 + i), 22 + i * 7], [32 + s * (29 - i * 2), 30 + i * 9], (t) => 3.4 * (1 - t) + .6, i % 2 ? '#2c2840' : '#403858'); }));
  chibi(base, { x: 28, y: 29, da: '#e85848', kieu: 'robe', ao: '#f4f0e0', ao2: '#3c2c28', dai: '#4c3858', toc: 'dai', mauToc: '#e8e8f0', mauMat: '#200404', kieuMat: 'gian', mieng: 'thang' });
  sprite(base, '#3c0c08', () => stroke([28, 34], [34, 37], [42, 35], (t) => 1.2 + t * 1.2, '#f87060'));
  sprite(base, '#08060c', () => poly([[24, 18], [28, 12], [32, 18]], '#241c30')); line(20, 20, 36, 20, VANG);
  // quạt lông bảy tàu
  for (let i = -3; i <= 3; i++) { const a = -Math.PI / 2 + i * .34 + .18; sprite(base, '#0c2414', () => poly([[49, 45], [49 + Math.cos(a - .2) * 12, 45 + Math.sin(a - .2) * 12], [49 + Math.cos(a) * 19, 45 + Math.sin(a) * 19], [49 + Math.cos(a + .2) * 12, 45 + Math.sin(a + .2) * 12]], i % 2 ? '#3c8c48' : '#68c860')); line(49, 45, 49 + Math.cos(a) * 16, 45 + Math.sin(a) * 16, '#d8f8a0'); }
  sprite(base, '#3a1c04', () => { rect(47, 46, 4, 11, '#8c5c30'); ell(49, 45, 3, 2.6, '#d82c24'); });
  tayVe(base, [36, 42], [46, 52], [48, 51], '#f4f0e0'); tayVe(base, [20, 42], [12, 50], [15, 55], '#f4f0e0');
  for (const [a, b, c] of [[[4, 36], [12, 30], [8, 24]], [[60, 44], [50, 40], [58, 34]], [[6, 54], [18, 52], [14, 45]], [[46, 58], [58, 60], [58, 52]]]) stroke(a, b, c, () => .6, '#ffffff');
  for (const [x, y, n] of [[9, 40, 1], [56, 62, 2]]) { sprite(base, '#180c14', () => rect(x - 3, y - 3, 7, 7, '#f8f4e8')); px(x, y, '#d82c24'); if (n > 1) { px(x - 2, y - 2, '#d82c24'); px(x + 2, y + 2, '#d82c24'); } }
  lapLanh([[32, 8], [6, 10], [57, 9]], '#ffffff', true);
  beTen(K, 'Quạt Tengu', 'Đổi Gió');
});
