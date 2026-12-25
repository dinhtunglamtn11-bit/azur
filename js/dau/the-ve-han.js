// BỘ 4 · Tiếng Hàn (dân gian Hàn): 12 thẻ theo bộ Jessa trong file Excel.
import { rnd, px, rect, paint, ell, poly, line, stroke, checker, sprite, trang, mat, maHong, lapLanh, may, the } from '../the-but.js';
import { MAU_BO, DA, VANG, VANG_SANG, hai, beTen, troi, hao, dat, nui, thong, cayTron, bien, gach, vanGo, roi, chamSang, longDen, vong, tayVe, kiem, gay, sachMo, lua, quaCau, chibi, thu } from './the-ve-chung.js';

const K = MAU_BO.han;
// mái ngói cong kiểu nhà hanok
const hanok = (base, x, y, w) => { rect(x - w + 3, y, w * 2 - 5, 62 - y, '#e8d8b8'); for (let i = x - w + 4; i < x + w - 3; i += 7) rect(i, y, 2, 62 - y, '#7c3c28'); sprite(base, '#08141c', () => poly([[x - w - 4, y - 4], [x - w + 1, y + 1], [x + w - 1, y + 1], [x + w + 4, y - 4], [x + w - 4, y - 7], [x - w + 4, y - 7]], '#3c5864')); for (let i = x - w + 3; i < x + w - 2; i += 3) line(i, y - 6, i, y, '#24404c'); };
const hoaDo = (x, y, c = '#ff6070') => { for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) px(x + a, y + b, c); px(x, y, '#fff0a0'); };

/* ---------- 5 sao ---------- */
the('Công Chúa Bari', () => {
  const base = troi(4101, 'tim', 34);
  hao(32, 22, 5, '#5c2c8c', '#d878b8', '#ffe890'); trang(32, 22, 17, '#fff4d0', '#d890b8');
  hanok(base, 6, 50, 9); hanok(base, 58, 50, 9);
  dat('#241c38', '#806ca8');
  may(8, 60, 12, '#e8d8f8', '#ffffff'); may(56, 62, 13, '#e8d8f8', '#ffffff');
  chibi(base, { kieu: 'hanbok', ao: '#d82c50', ao2: '#fff0c8', dai: '#2aa884', toc: 'dai', mauToc: '#181018', mauMat: '#481038' });
  // vương miện hoa và trâm ngọc
  sprite(base, '#3a1c04', () => poly([[20, 19], [23, 10], [28, 15], [32, 6], [36, 15], [41, 10], [44, 19]], VANG));
  for (const [x, y] of [[23, 11], [32, 7], [41, 11]]) { ell(x, y, 2, 2, '#ff5878'); px(x, y, '#fff0a0'); }
  ell(32, 15, 1.8, 1.8, '#40e0c0');
  hai((s) => { line(32 + s * 11, 18, 32 + s * 12, 34, '#2aa884'); for (const y of [23, 28, 33]) { px(32 + s * 12, y, '#ff5878'); } });
  // đoá hoa sinh mệnh
  sprite(base, '#3a0828', () => { for (let k = 0; k < 6; k++) { const a = k * Math.PI / 3 - Math.PI / 2; ell(32 + Math.cos(a) * 5.4, 47 + Math.sin(a) * 4.6, 3.4, 3, '#ff90c0'); } }); ell(32, 47, 3, 2.8, VANG_SANG); px(31, 46, '#ffffff');
  hai((s) => tayVe(base, [32 + s * 9, 38], [32 + s * 17, 44], [32 + s * 8, 51], '#d82c50'));
  // linh hồn dẫn đường
  for (const [x, y] of [[9, 30], [55, 34], [13, 8], [52, 9]]) { stroke([x, y + 10], [x - 4, y + 6], [x, y], (t) => t * 2.4, '#a8fff0'); ell(x, y, 2.8, 2.6, '#f0fffc'); px(x - 1, y, '#186858'); px(x + 1, y, '#186858'); }
  lapLanh([[32, 3], [21, 4], [44, 4], [6, 46], [58, 48], [20, 36], [45, 32]], '#ffe870', true);
  beTen(K, 'Công Chúa', 'Bari');
});

/* ---------- 4 sao ---------- */
the('Mặt Nạ Kinh Hoàng', () => {
  const base = troi(4102, 'do', 14);
  hao(32, 30, 4, '#8c1c18', '#e86828'); trang(32, 30, 23, '#ffb040', '#d84820');
  dat('#2c100c', '#8c4028');
  for (const x of [5, 59]) { rect(x - 2, 30, 5, 34, '#6c3c20'); ell(x, 28, 5, 5, '#8c5430'); mat(x - 2, 27, 1.2); mat(x + 2, 27, 1.2); line(x - 2, 31, x + 2, 31, '#2c1008'); }
  // mặt nạ gỗ
  sprite(base, '#1c0604', () => { ell(32, 32, 19, 22, '#b83c24'); });
  ell(32, 28, 15, 15, '#c84c2c'); stroke([16, 30], [18, 50], [32, 54], () => .5, '#7c2010');
  hai((s) => { stroke([32 + s * 2, 24], [32 + s * 9, 14], [32 + s * 17, 24], (t) => 2.6 - t * 1.4, '#1c0c08'); sprite(base, '#1c0604', () => poly([[32 + s * 3, 29], [32 + s * 14, 24], [32 + s * 12, 34], [32 + s * 5, 33]], '#fff4c8')); mat(32 + s * 8, 29, 2.4, '#100400'); ell(32 + s * 13, 38, 3.4, 3, '#e86848'); });
  sprite(base, '#5c1808', () => poly([[32, 27], [28, 40], [36, 40]], '#d86040')); px(30, 39, '#3c0c04'); px(34, 39, '#3c0c04');
  sprite(base, '#1c0604', () => poly([[19, 43], [45, 43], [39, 51], [25, 51]], '#2c0c08'));
  for (const x of [23, 28, 33, 38]) { rect(x, 43, 3, 3, '#fff8e0'); rect(x + 1, 48, 3, 3, '#fff8e0'); }
  ell(32, 14, 3.4, 3.4, VANG); ell(32, 14, 1.4, 1.4, '#c82c20');
  hai((s) => { stroke([32 + s * 17, 24], [32 + s * 28, 30], [32 + s * 22, 50], (t) => 2 - t * 1.4, '#2aa884'); stroke([32 + s * 16, 16], [32 + s * 24, 4], [32 + s * 28, 12], (t) => 2 - t * 1.4, VANG); });
  lua(base, 12, 62, 4, '#8c38d8', '#e8c0ff'); lua(base, 52, 62, 4, '#8c38d8', '#e8c0ff');
  lapLanh([[9, 8], [55, 8], [32, 5], [8, 42], [56, 42]], '#ffe870', true); chamSang(20, '#ffd050', '#ffffff', 4, 56);
  beTen(K, 'Mặt Nạ', 'Kinh Hoàng');
});

the('Thần Cung Chu Mông', () => {
  const base = troi(4103, 'binhminh', 16);
  hao(32, 24, 4, '#e89078', '#ffe8a0'); trang(32, 22, 17, '#fff8d0', '#f8c080');
  nui(9, 62, 20, 30, '#2c5c58', '#68b0a0'); nui(56, 62, 22, 36, '#1c4c4c', '#589c90');
  dat('#3c4c34', '#b0c878');
  // ống tên
  sprite(base, '#1c0c04', () => stroke([17, 50], [15, 38], [13, 30], () => 2.8, '#8c4c24'));
  for (const [x, y] of [[9, 24], [13, 22], [16, 25]]) { line(x, y, x + 3, y + 7, '#d8c8a0'); poly([[x - 2, y - 1], [x + 1, y - 2], [x + 1, y + 2]], '#e83848'); }
  chibi(base, { x: 28, kieu: 'giap', ao: '#2c6c78', ao2: '#f0e0b0', dai: VANG, choang: '#a82438', toc: 'bui', mauToc: '#181418', mauMat: '#103848', kieuMat: 'gian' });
  rect(19, 18, 19, 2, VANG); ell(28, 18, 1.8, 1.8, '#e83848');
  stroke([31, 9], [38, 0], [44, 8], (t) => 2 - 1.4 * t, '#ffffff');
  // cung lớn và mũi tên sáng
  sprite(base, '#1c0c04', () => { stroke([46, 14], [62, 40], [46, 66], () => 1.8, '#c8782c'); });
  line(46, 14, 34, 41, '#f8f0d8'); line(34, 41, 46, 66, '#f8f0d8');
  sprite(base, '#3a1c04', () => line(31, 41, 58, 40, '#fff0a0')); poly([[56, 37], [62, 40], [56, 43]], '#ffffff');
  poly([[31, 41], [27, 38], [29, 41], [27, 44]], '#e83848');
  tayVe(base, [37, 40], [46, 46], [52, 41], '#2c6c78'); tayVe(base, [19, 40], [22, 50], [33, 42], '#2c6c78');
  lapLanh([[60, 40], [8, 8], [56, 10], [20, 6], [58, 24], [40, 58]], '#fff0a0', true); chamSang(16, '#fff8c0', '#ffffff', 6, 50);
  beTen(K, 'Thần Cung', 'Chu Mông');
});

/* ---------- 3 sao ---------- */
the('Ngọc Cáo Bất Tử', () => {
  const base = troi(4104, 'khuya', 36);
  hao(32, 20, 3, '#1c5c68'); trang(32, 20, 12, '#d8fff4', '#50a898');
  thong(7, 62, 32, '#103c40', '#2c7468'); thong(58, 62, 38, '#103c40', '#2c7468');
  dat('#142c34', '#489080');
  // cáo đỏ cam ngậm ngọc
  sprite(base, '#3c1404', () => stroke([42, 56], [66, 52], [54, 28], (t) => 3 + Math.sin(t * 3) * 3.4, (t) => (t > .78 ? '#fff4e0' : '#e87830')));
  thu(base, { x: 30, y: 36, r: 11, mau: '#e87830', bung: '#fff4e0', mauTai: '#5c2008', mauMat: '#1c4038' });
  quaCau(base, 30, 15, 5.4, '#78ffd8', '#c8fff0', '#0c4838');
  stroke([22, 22], [20, 14], [25, 9], () => .5, '#c8fff0'); stroke([38, 22], [40, 14], [35, 9], () => .5, '#c8fff0');
  vong(30, 46, 24, 20, '#78ffd8', .2);
  lapLanh([[18, 10], [44, 14], [10, 44], [52, 20]], '#c8fff0', true); chamSang(14, '#a8ffe0', '#ffffff', 8, 54);
  beTen(K, 'Ngọc Cáo', 'Bất Tử');
});

the('Bà Đồng Múa Quạt', () => {
  const base = troi(4105, 'hoanghon', 14);
  hao(32, 30, 3, '#b84868');
  hanok(base, 32, 40, 24);
  dat('#4c2c24', '#c88860');
  // dải lụa ngũ sắc
  for (const [s, c, d] of [[-1, '#e83848', 0], [1, '#3868d8', 0], [-1, '#ffd838', 7], [1, '#f8f4ec', 7]]) stroke([32 + s * 10, 4 + d], [32 + s * 32, 14 + d], [32 + s * 24, 34 + d], () => 1.2, c);
  chibi(base, { y: 29, kieu: 'hanbok', ao: '#2850a8', ao2: '#f8f4ec', dai: '#e83848', toc: 'bui', mauToc: '#181018', mauMat: '#301050', kieuMat: 'nham', mieng: 'mo' });
  sprite(base, '#0c0810', () => { ell(32, 17, 16, 3.4, '#282030'); poly([[25, 17], [27, 7], [37, 7], [39, 17]], '#282030'); }); rect(26, 14, 13, 2, '#e83848'); ell(32, 9, 2, 2, VANG);
  // quạt và chuông
  for (let i = 0; i < 7; i++) { const a = Math.PI + i * Math.PI / 6; sprite(base, '#3a0818', () => poly([[13, 40], [13 + Math.cos(a - .24) * 12, 40 + Math.sin(a - .24) * 12], [13 + Math.cos(a + .24) * 12, 40 + Math.sin(a + .24) * 12]], ['#e83848', '#ffd838', '#2aa884'][i % 3])); }
  tayVe(base, [41, 42], [52, 46], [52, 36], '#2850a8'); tayVe(base, [23, 42], [14, 48], [13, 42], '#2850a8');
  sprite(base, '#3a1c04', () => { line(52, 36, 52, 28, VANG); for (const [x, y] of [[49, 30], [55, 30], [52, 26], [48, 25], [56, 25]]) ell(x, y, 2, 2.2, VANG); });
  for (const [x, y] of [[57, 20], [45, 22], [59, 32]]) { line(x, y, x + 2, y - 2, '#ffffff'); }
  lapLanh([[10, 16], [54, 12], [32, 4], [8, 54], [57, 52]], '#fff0a0', true);
  beTen(K, 'Bà Đồng', 'Múa Quạt');
});

the('Đồng Tử Nhân Sâm', () => {
  const base = troi(4106, 'rung', 12);
  hao(32, 30, 3, '#2c7850'); trang(32, 18, 12, '#fbffd8', '#88d088');
  nui(8, 58, 18, 26, '#1c5040', '#58a878'); nui(58, 58, 18, 22, '#1c5040', '#58a878');
  dat('#5c3c24', '#c89860', 56);
  // lá sâm và chùm quả đỏ trên đầu
  stroke([32, 20], [31, 13], [32, 8], () => .8, '#48903c');
  for (const s of [-1, 1]) { sprite(base, '#0c2c10', () => { poly([[32, 14], [32 + s * 10, 5], [32 + s * 18, 11], [32 + s * 9, 16]], '#58b048'); poly([[32, 17], [32 + s * 13, 15], [32 + s * 17, 22], [32 + s * 7, 21]], '#78c858'); }); line(32, 14, 32 + s * 13, 10, '#2c6c24'); }
  for (const [x, y] of [[32, 6], [29, 8], [35, 8], [32, 10]]) { ell(x, y, 2, 2, '#e83838'); px(x - 1, y - 1, '#ffc0b0'); }
  chibi(base, { y: 30, da: '#f8e0b0', kieu: 'none', toc: 'troc', mauMat: '#3c2408', kieuMat: 'cuoi' });
  // thân củ sâm có rễ
  sprite(base, '#6c4414', () => { poly([[24, 39], [40, 39], [43, 52], [37, 58], [27, 58], [21, 52]], '#f0d090'); stroke([27, 56], [20, 60], [13, 66], (t) => 2.8 - t * 2, '#f0d090'); stroke([37, 56], [44, 60], [50, 66], (t) => 2.8 - t * 2, '#f0d090'); stroke([32, 56], [30, 62], [33, 68], (t) => 2.6 - t * 2, '#f0d090'); });
  for (const [x, y] of [[27, 44], [35, 47], [29, 52], [36, 54]]) line(x, y, x + 4, y, '#b88838');
  hai((s) => sprite(base, '#6c4414', () => { stroke([32 + s * 8, 43], [32 + s * 18, 44], [32 + s * 18, 32], (t) => 2.6 - t, '#f0d090'); line(32 + s * 18, 33, 32 + s * 22, 30, '#f0d090'); line(32 + s * 18, 33, 32 + s * 15, 29, '#f0d090'); }));
  rect(25, 40, 15, 3, '#e83838'); poly([[30, 43], [34, 43], [35, 49], [32, 46], [29, 49]], '#e83838');
  for (const [x, y] of [[10, 40], [54, 36], [49, 48], [14, 26]]) { line(x - 2, y, x + 2, y, '#d8ffa0'); line(x, y - 2, x, y + 2, '#d8ffa0'); }
  lapLanh([[12, 12], [52, 14], [8, 52], [56, 52]], '#f0ffc0', true);
  beTen(K, 'Đồng Tử', 'Nhân Sâm');
});

/* ---------- 2 sao ---------- */
the('Chỉ Đỏ Tiếp Sinh', () => {
  const base = troi(4107, 'hong', 14);
  hao(32, 28, 2, '#c85888'); trang(32, 20, 13, '#fff4e0', '#f8a8b8');
  cayTron(5, 18, 11, '#e878a0', '#ffc0d8'); cayTron(59, 22, 11, '#e878a0', '#ffc0d8');
  dat('#4c2c3c', '#d890a8');
  thu(base, { x: 15, y: 46, r: 7, mau: '#f0f0f8', bung: '#ffffff', tai: 'dai', vien: '#3c2840' });
  thu(base, { x: 49, y: 46, r: 7, mau: '#c89060', bung: '#f8e0c0', tai: 'tron', mauTai: '#f0a8a0' });
  // sợi chỉ đỏ nối hai bên, thắt hình tim
  stroke([20, 46], [28, 62], [32, 40], () => .7, '#e81830'); stroke([44, 46], [36, 62], [32, 40], () => .7, '#e81830');
  stroke([32, 40], [14, 24], [32, 18], () => .9, '#e81830'); stroke([32, 40], [50, 24], [32, 18], () => .9, '#e81830');
  sprite(base, '#5c0818', () => { ell(28.5, 27, 4.4, 4, '#ff4860'); ell(35.5, 27, 4.4, 4, '#ff4860'); poly([[24, 28], [40, 28], [32, 37]], '#ff4860'); });
  px(27, 25, '#ffd0d8'); px(28, 25, '#ffd0d8');
  for (const [x, y] of [[20, 14], [44, 12], [10, 28], [54, 34], [24, 54], [42, 56]]) hoaDo(x, y, '#ffe0ec');
  lapLanh([[32, 8], [12, 8], [52, 7], [32, 50]], '#fff0a0', true);
  beTen(K, 'Chỉ Đỏ', 'Tiếp Sinh');
});

the('Búp Rơm Kết Hình', () => {
  const base = troi(4108, 'khuya', 18);
  hao(32, 30, 2, '#2c2468'); trang(48, 14, 8, '#fff0b8', '#8878a8');
  hanok(base, 10, 46, 12);
  dat('#241c28', '#786070');
  vong(34, 62, 24, 5.4, '#b868f0', .06); vong(34, 62, 17, 3.6, '#7838b0', .09);
  // bàn tay phép kết rơm
  const rom = '#e8c060';
  sprite(base, '#5c3c08', () => { ell(34, 27, 8, 8, rom); poly([[29, 33], [39, 33], [43, 52], [25, 52]], rom); stroke([29, 37], [20, 38], [17, 46], (t) => 2.6 - t * .6, rom); stroke([39, 37], [48, 38], [51, 46], (t) => 2.6 - t * .6, rom); stroke([30, 50], [28, 56], [27, 62], () => 2.6, rom); stroke([38, 50], [40, 56], [41, 62], () => 2.6, rom); });
  for (const x of [28, 31, 34, 37, 40]) line(x, 38, x + (x - 34) * .5, 51, '#a87c20');
  for (const y of [34, 44]) { rect(28, y, 13, 2, '#e81830'); }
  for (const [x, y] of [[18, 46], [50, 46], [27, 62], [41, 62]]) { line(x - 2, y + 2, x - 3, y + 4, rom); line(x, y + 2, x, y + 4, rom); line(x + 2, y + 2, x + 3, y + 4, rom); }
  hai((s) => { line(34 + s * 2, 24, 34 + s * 5, 27, '#2c1404'); line(34 + s * 5, 24, 34 + s * 2, 27, '#2c1404'); }); line(31, 31, 37, 31, '#2c1404'); px(32, 30, '#2c1404'); px(35, 32, '#2c1404');
  stroke([34, 19], [28, 8], [18, 12], () => .4, '#e81830'); stroke([34, 19], [42, 6], [52, 24], () => .4, '#e81830');
  chamSang(20, '#d898ff', '#ffffff', 10, 58); lapLanh([[12, 24], [56, 34], [22, 6]], '#e8c8ff', true);
  beTen(K, 'Búp Rơm', 'Kết Hình');
});

the('Kéo Vàng Cắt Dây', () => {
  const base = troi(4109, 'xam', 8);
  hao(32, 30, 2, '#687488');
  gach(50, 62, '#4c4850', '#2c2830');
  dat('#34303c', '#8c84a0');
  // dây phép bị cắt đứt
  stroke([2, 10], [16, 30], [27, 29], () => 1.2, '#b848d8'); stroke([38, 29], [48, 30], [62, 10], () => 1.2, '#b848d8');
  for (const [x, y, s] of [[27, 29, 1], [38, 29, -1]]) for (const d of [-3, 0, 3]) line(x, y, x + s * 4, y + d, '#e8a8ff');
  // kéo vàng
  sprite(base, '#3a1c04', () => { poly([[18, 12], [22, 11], [36, 37], [32, 39]], VANG); poly([[46, 12], [42, 11], [28, 37], [32, 39]], '#e8a820'); stroke([31, 38], [22, 40], [22, 49], () => 1.8, VANG); stroke([33, 38], [42, 40], [42, 49], () => 1.8, '#e8a820'); });
  hai((s) => { sprite(base, '#3a1c04', () => ell(32 + s * 11, 53, 7, 7, VANG)); ell(32 + s * 11, 53, 3.4, 3.4, '#34303c'); });
  line(20, 13, 32, 36, '#fff8c0'); ell(32, 37, 2.4, 2.4, '#e81830');
  hai((s) => stroke([32 + s * 3, 40], [32 + s * 12, 62], [32 + s * 26, 46], () => .6, '#e81830'));
  lapLanh([[32, 26], [32, 20], [12, 40], [52, 40], [10, 6], [54, 6]], '#ffe870', true);
  beTen(K, 'Kéo Vàng', 'Cắt Dây');
});

the('Tiếng Khóc Cuối Cùng', () => {
  const base = troi(4110, 'dem', 20);
  hao(32, 28, 2, '#2c4c90'); trang(32, 16, 12, '#f0f4ff', '#6888c0');
  nui(10, 62, 20, 24, '#1c3458', '#5878a8'); nui(56, 62, 20, 28, '#14284c', '#486898');
  dat('#1c2c34', '#58887c');
  chibi(base, { y: 32, kieu: 'hanbok', ao: '#e8eef8', ao2: '#c8d4e8', dai: '#2aa884', toc: 'dai', mauToc: '#181828', mauMat: '#28486c', kieuMat: 'nham', mieng: 'mo' });
  rect(23, 22, 19, 2, '#f8f8ff'); poly([[21, 23], [17, 30], [21, 27]], '#f8f8ff');
  hai((s) => { line(32 + s * 5, 36, 32 + s * 6, 41, '#70d0ff'); ell(32 + s * 6, 42, 1.2, 1.6, '#a8e8ff'); });
  hai((s) => tayVe(base, [32 + s * 9, 44], [32 + s * 16, 52], [32 + s * 4, 52], '#e8eef8'));
  for (const r of [15, 20, 25]) for (const s of [-1, 1]) for (let a = -.7; a <= .3; a += .08) px(32 + s * Math.cos(a) * r, 34 + Math.sin(a) * r, r === 20 ? '#a8e8ff' : '#ffffff');
  for (const [x, y] of [[9, 12], [55, 14], [15, 24], [49, 8], [8, 50], [57, 46]]) { ell(x, y + 1, 1.4, 1.6, '#90d8ff'); px(x, y - 1, '#90d8ff'); }
  lapLanh([[20, 6], [46, 24]], '#e8ffff', true);
  beTen(K, 'Tiếng Khóc', 'Cuối Cùng');
});

/* ---------- 1 sao ---------- */
the('Bùa Đỏ Thế Mạng', () => {
  const base = troi(4111, 'do', 8);
  vanGo(56, '#6c3c24', '#3c1c10');
  hanok(base, 8, 40, 10);
  // lá bùa lớn chắn đòn
  sprite(base, '#5c3404', () => poly([[20, 8], [44, 8], [42, 54], [22, 54]], '#ffe468'));
  rect(23, 11, 19, 2, '#c81c20');
  for (const y of [18, 26, 34, 42]) { line(26, y, 38, y, '#c81c20'); line(32, y - 3, 32, y + 4, '#c81c20'); px(27, y + 3, '#c81c20'); px(37, y + 3, '#c81c20'); }
  stroke([26, 46], [32, 52], [39, 45], () => .7, '#c81c20'); ell(32, 30, 4.4, 4.4, '#c81c20'); ell(32, 30, 2.4, 2.4, '#ffe468');
  // mũi nhọn bị hút vào bùa
  for (const [x, y, s] of [[3, 20, 1], [61, 36, -1], [4, 44, 1]]) { line(x, y, x + s * 12, y + 2, '#d8d8e8'); poly([[x + s * 12, y], [x + s * 17, y + 3], [x + s * 12, y + 5]], '#ffffff'); }
  thu(base, { x: 50, y: 48, r: 6, mau: '#f0d8a8', bung: '#fff8e8', tai: 'nhon' });
  vong(32, 31, 18, 27, '#fff0a0', .16);
  lapLanh([[17, 6], [47, 6], [17, 56], [48, 24]], '#fff8c0', true);
  beTen(K, 'Bùa Đỏ', 'Thế Mạng');
});

the('Hình Nhân Bị Nguyền', () => {
  const base = troi(4112, 'xam', 10);
  trang(48, 16, 8, '#d8d0f0', '#788098');
  thong(8, 62, 36, '#242c3c', '#48586c');
  dat('#24242c', '#646478');
  // hình nhân vải vá
  const vai = '#c8a888';
  sprite(base, '#2c1c14', () => { ell(32, 26, 12, 11, vai); poly([[25, 36], [39, 36], [42, 54], [22, 54]], '#7c5c94'); stroke([25, 39], [15, 40], [13, 50], () => 2.8, vai); stroke([39, 39], [49, 40], [51, 50], () => 2.8, vai); rect(25, 54, 5, 9, vai); rect(35, 54, 5, 9, vai); });
  ell(27, 25, 3.4, 3.4, '#1c141c'); px(26, 24, '#ffffff'); hai((s) => { line(37 + s * 3, 22, 37 - s * 3, 28, '#1c141c'); });
  line(27, 32, 37, 32, '#3c2418'); for (let x = 28; x < 37; x += 3) line(x, 31, x, 33, '#3c2418');
  line(32, 15, 32, 20, '#5c3c2c'); for (const y of [16, 18]) line(30, y, 34, y, '#5c3c2c');
  for (const [x, y, c] of [[26, 41, '#c85878'], [33, 46, '#58a088']]) { rect(x, y, 6, 6, c); for (let i = 0; i < 6; i += 2) { px(x + i, y - 1, '#2c1c14'); px(x + i, y + 6, '#2c1c14'); } }
  // chỉ nguyền rủa
  stroke([32, 36], [52, 26], [60, 6], () => .5, '#a838d8'); stroke([14, 50], [4, 40], [6, 8], () => .5, '#a838d8');
  for (const [x, y] of [[20, 12], [46, 36], [12, 34], [52, 56]]) { line(x - 2, y - 2, x + 2, y + 2, '#c870f0'); line(x + 2, y - 2, x - 2, y + 2, '#c870f0'); }
  chamSang(12, '#c890ff', '#ffffff', 8, 56);
  beTen(K, 'Hình Nhân', 'Bị Nguyền');
});
