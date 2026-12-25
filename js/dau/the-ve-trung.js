// BỘ 1 · Tiếng Trung (thần thoại, dân gian Trung Hoa): mặt trước 12 thẻ và mặt sau.
// Đặt cạnh the-but.js. Không sửa file cũ, không dùng ảnh hay thư viện ngoài.
// Mặt trước: đăng ký bằng the(...), lấy canvas bằng veThe(tên).
// Mặt sau: veMatSau(sao, coSo) trả canvas 64x96 chỉ có nền; chữ do trang web đè lên từ the-trung-thongtin.js.
import { W, H, layer, gieo, rnd, px, rect, paint, ell, poly, line, stroke, checker, bands, sprite, nen, trang, doi, mat, maHong, lapLanh, xong, may, toaSang, dauNguoi, matNguoi, the, L } from '../the-but.js';

export const MAU_TRUNG = { trim: '#ffd978', edge: '#c0342c', plate: '#5a1418', dark: '#24060a', text: '#fff4c8' };

const DA = '#fcd4ac', VANG = '#ffcc38', VANG_SANG = '#fff0a0', DO = '#c0342c', DO_TOI = '#7c1c20';
const hai = (ve) => { ve(-1); ve(1); };
// dấu thanh chồng lên mũ (ế, ầ, ố...) chạm viền vàng của bệ tên: khoét viền quanh dấu cho dễ đọc
const tachDau = () => {
  for (let y = 66; y <= 75; y++) for (let x = 3; x <= 60; x++) {
    if (L[y * W + x] !== MAU_TRUNG.text) continue;
    for (let j = -1; j <= 1; j++) for (let i = -1; i <= 1; i++) if (L[(y + j) * W + x + i] === MAU_TRUNG.trim) L[(y + j) * W + x + i] = MAU_TRUNG.dark;
  }
};

/* ---------- đồ vật dùng lại ---------- */
const nui = (x, y, w, h, c, hi) => { poly([[x - w, y], [x - w * .45, y - h * .6], [x, y - h], [x + w * .35, y - h * .65], [x + w, y]], c); line(x - w * .45, y - h * .6, x, y - h, hi); line(x, y - h, x + w * .35, y - h * .65, hi); };
// mái đao cong kiểu đền
const maiDen = (base, cx, y, w, c, hi) => sprite(base, '#1c0808', () => { poly([[cx - w - 4, y - 3], [cx - w, y + 1], [cx - w * .6, y - 3], [cx - w * .3, y - 7], [cx + w * .3, y - 7], [cx + w * .6, y - 3], [cx + w, y + 1], [cx + w + 4, y - 3], [cx + w, y + 4], [cx - w, y + 4]], c); line(cx - w * .3, y - 7, cx + w * .3, y - 7, hi); });
const longDen = (base, x, y) => { line(x, 2, x, y - 5, '#3a1408'); sprite(base, '#3a0808', () => { ell(x, y, 4, 4.4, '#e83828'); rect(x - 2, y - 5, 5, 2, VANG); rect(x - 2, y + 4, 5, 2, VANG); }); line(x, y - 3, x, y + 3, '#ffb040'); px(x - 2, y - 1, '#ffd0a0'); line(x, y + 6, x, y + 9, VANG); };
const truc = (x, dinh, c, t) => { line(x, dinh, x, 70, c); line(x + 1, dinh, x + 1, 70, t); for (let y = dinh + 6; y < 66; y += 10) line(x - 1, y, x + 2, y, t); for (const [a, s] of [[dinh + 3, 1], [dinh + 16, -1]]) { poly([[x + 1, a], [x + 1 + s * 9, a + 1], [x + 1 + s * 2, a + 4]], c); } };
const song = (y, c, hi) => { rect(0, y, 64, 80 - y, c); for (let j = y; j < 70; j += 4) for (let i = (j % 8 === y % 8 ? 2 : 7); i < 60; i += 11) { line(i, j + 1, i + 2, j, hi); line(i + 2, j, i + 4, j + 1, hi); } };
const kiem = (base, x0, y0, x1, y1, luoi = '#e8f4ff', vien = '#203058') => { const dx = x1 - x0, dy = y1 - y0, d = Math.hypot(dx, dy) || 1, ux = dx / d, uy = dy / d; sprite(base, vien, () => { line(x0 + ux * 4, y0 + uy * 4, x1, y1, luoi); line(x0 + ux * 4 - uy, y0 + uy * 4 + ux, x1 - ux * 2 - uy, y1 - uy * 2 + ux, '#90b8e0'); line(x0, y0, x0 + ux * 3, y0 + uy * 3, '#c83828'); line(x0 + ux * 4 - uy * 2.4, y0 + uy * 4 + ux * 2.4, x0 + ux * 4 + uy * 2.4, y0 + uy * 4 - ux * 2.4, VANG); }); };
const tanLua = (so, c1, c2, y0 = 6, y1 = 62) => { for (let i = 0; i < so; i++) { const x = 4 + rnd() * 56, y = y0 + rnd() * (y1 - y0); px(x, y, c1); if (i % 3 === 0) px(x, y - 1, c2); } };

/* ---------- thân và đầu người ---------- */
// áo dài chéo vạt, chân, thắt lưng
function than(base, { ao, co = '#fff4e0', dai = VANG, giay = '#3a2014', vien = '#241018', tay = null }) {
  hai((s) => sprite(base, vien, () => { rect(29 + s * 6, 55, 6, 8, '#4c2c30'); ell(32 + s * 6, 63, 4.6, 2.4, giay); }));
  sprite(base, vien, () => poly([[23, 35], [41, 35], [40, 46], [46, 59], [18, 59], [24, 46]], ao));
  line(27, 35, 36, 45, co); line(28, 35, 37, 45, co); line(37, 35, 34, 40, co);
  rect(23, 46, 19, 3, dai); rect(29, 49, 2, 7, dai);
  if (tay) hai((s) => sprite(base, vien, () => { stroke([32 + s * 9, 38], [32 + s * 15, 41], [32 + s * 15, 49], (t) => 2.2 + t * 1.4, tay); ell(32 + s * 15, 51, 2.4, 2.4, DA); }));
}
const dauTron = (base, cx = 32, cy = 25, mau = '#2c1c1c') => { dauNguoi(base, cx, cy, DA, { rx: 10, ry: 10 }); matNguoi(cx, cy + 1, mau, 4.4); };
const tocSau = (base, c, duoi = 38, cx = 32) => sprite(base, '#100808', () => poly([[cx - 12, 22], [cx - 8, 14], [cx + 8, 14], [cx + 12, 22], [cx + 14, duoi], [cx + 9, duoi - 3], [cx + 9, 26], [cx - 9, 26], [cx - 9, duoi - 3], [cx - 14, duoi]], c));
const mai = (base, c, cx = 32, y = 0) => sprite(base, '#100808', () => poly([[cx - 10, 23 + y], [cx - 8, 16 + y], [cx + 2, 15 + y], [cx + 10, 20 + y], [cx + 11, 23 + y], [cx + 7, 19 + y], [cx + 2, 21 + y], [cx - 3, 18 + y], [cx - 7, 21 + y]], c));

/* ========== 1 sao ========== */
the('Tinh Vệ Ngậm Đá', () => {
  const base = nen(1101, [[0, '#3c3470'], [16, '#74548c'], [32, '#d07c80'], [44, '#f8b488']], '#ffe8d0', 14);
  trang(46, 42, 9, '#fff0b8', '#f8c890');
  may(12, 14, 9, '#a888b0', '#e8c8d8');
  song(50, '#24588c', '#8cd0e0');
  // chim nhỏ đầu vằn, mỏ trắng, chân đỏ
  sprite(base, '#100c20', () => { poly([[38, 34], [54, 22], [52, 30], [57, 30], [42, 42]], '#28305c'); ell(30, 36, 11, 9, '#34407c'); ell(23, 27, 9, 8.4, '#34407c'); });
  ell(29, 41, 6, 3.6, '#8894c8');
  sprite(base, '#100c20', () => poly([[30, 33], [40, 20], [39, 27], [45, 24], [40, 31], [44, 32], [34, 39]], '#48589c'));
  for (const [x, y] of [[20, 21], [23, 20], [26, 21]]) line(x, y, x + 1, y + 2, '#f8e8b0'); line(19, 19, 17, 15, '#f8d070'); line(22, 18, 22, 13, '#f8d070');
  mat(21, 27, 2.2); maHong(24, 31);
  sprite(base, '#4c4450', () => poly([[15, 27], [7, 31], [16, 32]], '#ffffff'));
  sprite(base, '#181418', () => ell(10, 34, 3.4, 3, '#8c8490')); px(9, 33, '#d8d0d8');
  for (const x of [27, 33]) { line(x, 45, x - 1, 49, '#e83828'); line(x - 1, 49, x - 3, 50, '#e83828'); line(x - 1, 49, x + 1, 50, '#e83828'); }
  // đá rơi xuống biển
  sprite(base, '#181418', () => ell(10, 47, 2, 1.8, '#8c8490'));
  for (const x of [10, 49]) { line(x - 4, 58, x - 2, 55, '#e8f8ff'); line(x, 57, x, 53, '#e8f8ff'); line(x + 4, 58, x + 2, 55, '#e8f8ff'); }
  xong(MAU_TRUNG, 'Tinh Vệ', 'Ngậm Đá'); tachDau();
});

the('Thổ Nạp Dưỡng Khí', () => {
  const base = nen(1102, [[0, '#2c5c70'], [18, '#4c8c90'], [34, '#8cbcac'], [48, '#d8e8c8']], '#f0fff0', 10);
  nui(12, 56, 18, 30, '#3c6c68', '#a8d8c0'); nui(52, 56, 20, 38, '#305c60', '#98c8b8');
  may(14, 46, 11, '#d8f0e8', '#ffffff'); may(52, 50, 11, '#d8f0e8', '#ffffff');
  truc(5, 10, '#58a048', '#2c6c30'); truc(58, 16, '#58a048', '#2c6c30');
  sprite(base, '#202424', () => poly([[10, 68], [14, 56], [24, 53], [40, 53], [51, 57], [56, 68]], '#707c78'));
  line(15, 57, 24, 54, '#a8b4ac'); line(24, 54, 39, 54, '#a8b4ac');
  // tiểu đạo sĩ ngồi xếp bằng
  sprite(base, '#14281c', () => poly([[24, 34], [40, 34], [43, 50], [21, 50]], '#e8f4dc'));
  sprite(base, '#14281c', () => { ell(32, 52, 17, 5.4, '#78a870'); });
  line(20, 52, 32, 55, '#48784c'); line(44, 52, 32, 55, '#48784c');
  line(28, 35, 34, 44, '#48784c'); line(36, 35, 33, 40, '#48784c'); rect(24, 45, 17, 3, '#48784c');
  hai((s) => sprite(base, '#14281c', () => { stroke([32 + s * 9, 37], [32 + s * 17, 44], [32 + s * 6, 50], () => 2.6, '#c8e0b8'); }));
  sprite(base, '#5c2c14', () => ell(32, 50, 4, 2.4, DA));
  dauNguoi(base, 32, 25, DA, { rx: 10, ry: 10 });
  hai((s) => { line(32 + s * 2, 26, 32 + s * 4, 27, '#2c1c1c'); line(32 + s * 4, 27, 32 + s * 6, 26, '#2c1c1c'); maHong(32 + s * 7, 30); });
  line(31, 31, 33, 31, '#8a3830');
  mai(base, '#2c2028');
  sprite(base, '#100808', () => ell(32, 12, 5, 4, '#2c2028')); line(25, 12, 39, 12, '#c89848'); px(32, 9, '#88e0c0');
  // hơi thở cuộn quanh
  hai((s) => { stroke([32 + s * 15, 47], [32 + s * 26, 34], [32 + s * 17, 24], (t) => 1.2 * (1 - t) + .2, '#e8fff8'); stroke([32 + s * 17, 24], [32 + s * 12, 20], [32 + s * 15, 17], () => .5, '#e8fff8'); });
  lapLanh([[14, 30], [50, 33], [45, 14]], '#c8fff0');
  xong(MAU_TRUNG, 'Thổ Nạp', 'Dưỡng Khí'); tachDau();
});

/* ========== 2 sao ========== */
the('Đào Tiên Trợ Lực', () => {
  const base = nen(1103, [[0, '#48205c'], [16, '#8c3c74'], [32, '#e07488'], [46, '#f8c0a0']], '#ffe8f0', 22);
  toaSang(32, 27, '#a84874', 16, 18); trang(32, 27, 18, '#ffe8d0', '#f8a0a0');
  may(8, 52, 11, '#f8e0e8', '#ffffff'); may(56, 52, 11, '#f8e0e8', '#ffffff');
  // cành đào
  sprite(base, '#2c1008', () => { stroke([2, 8], [18, 6], [28, 12], (t) => 2 - t, '#7c4828'); stroke([62, 14], [52, 12], [46, 16], (t) => 1.6 - t, '#7c4828'); });
  for (const [x, y] of [[8, 9], [16, 5], [53, 10], [58, 18]]) { for (const [a, b] of [[2, 0], [-2, 0], [0, 2], [0, -2]]) ell(x + a, y + b, 1.6, 1.6, '#ffb0c8'); px(x, y, '#fff0a0'); }
  // quả đào tiên
  sprite(base, '#7c1c28', () => { ell(32, 29, 15, 13.6, '#ff8890'); poly([[20, 22], [32, 11], [44, 22]], '#ff8890'); });
  ell(27, 27, 8, 8, '#ffa8a0'); ell(24, 23, 3, 3.4, '#ffe0d8'); ell(32, 37, 11, 5, '#ffd098');
  stroke([32, 13], [38, 26], [33, 41], () => .5, '#c84058');
  hai((s) => sprite(base, '#0c3818', () => poly([[32 + s * 2, 40], [32 + s * 13, 35], [32 + s * 20, 39], [32 + s * 11, 44]], '#58b848')));
  hai((s) => line(32 + s * 4, 40, 32 + s * 16, 39, '#2c7c34'));
  // tiểu đồng đỡ quả đào
  sprite(base, '#241018', () => poly([[24, 55], [40, 55], [44, 66], [20, 66]], '#e8483c'));
  line(28, 55, 32, 60, VANG); line(36, 55, 32, 60, VANG); px(32, 61, VANG_SANG);
  dauNguoi(base, 32, 50, DA, { rx: 8.4, ry: 7.4 });
  hai((s) => { mat(32 + s * 3.6, 50, 1.6); maHong(32 + s * 6, 53); }); line(31, 54, 33, 54, '#8a3830');
  sprite(base, '#100808', () => { poly([[24, 49], [25, 43], [32, 42], [39, 43], [40, 49], [35, 45], [32, 47], [29, 45]], '#2c2028'); ell(23, 43, 3.2, 3.2, '#2c2028'); ell(41, 43, 3.2, 3.2, '#2c2028'); });
  rect(22, 45, 3, 1, '#e83838'); rect(40, 45, 3, 1, '#e83838');
  hai((s) => sprite(base, '#3a1c10', () => { stroke([32 + s * 9, 58], [32 + s * 18, 52], [32 + s * 12, 41], () => 2, DA); ell(32 + s * 12, 41, 2.4, 2.4, DA); }));
  lapLanh([[10, 24], [54, 28], [46, 6], [18, 17]], '#fff0a0', true);
  xong(MAU_TRUNG, 'Đào Tiên', 'Trợ Lực'); tachDau();
});

the('Kim Chung Hộ Thể', () => {
  const base = nen(1104, [[0, '#14204c'], [18, '#28407c'], [34, '#5c6098'], [48, '#c08878']], '#e8f0ff', 26);
  toaSang(32, 34, '#34508c', 20, 20);
  maiDen(base, 10, 50, 9, '#284854', '#68a098'); maiDen(base, 55, 46, 9, '#284854', '#68a098');
  rect(3, 54, 15, 14, '#7c2c28'); rect(48, 50, 15, 18, '#7c2c28');
  doi(base, '#7c6c58', '#c8b888', 62, '#2c2014');
  // chuông vàng trong suốt
  const trongChuong = (x, y) => (y >= 24 ? Math.abs(x - 32) <= 18 + Math.max(0, y - 52) * .5 : ((x - 32) / 18) ** 2 + ((y - 24) / 16) ** 2 <= 1) && y <= 62;
  paint(trongChuong, (x, y) => (checker(x, y) ? '#ffd858' : null));
  // tiểu sư chắp tay
  than(base, { ao: '#f08828', co: '#fff0c0', dai: '#8a3418' });
  line(24, 36, 41, 52, '#c83c24'); line(23, 37, 40, 53, '#c83c24');
  dauNguoi(base, 32, 25, DA, { rx: 10.4, ry: 10.4 });
  hai((s) => { line(32 + s * 2, 27, 32 + s * 4, 25, '#2c1c1c'); line(32 + s * 4, 25, 32 + s * 6, 27, '#2c1c1c'); line(32 + s * 2, 22, 32 + s * 7, 21, '#8c5434'); maHong(32 + s * 7, 30); });
  line(31, 31, 33, 31, '#8a3830');
  for (const [x, y] of [[29, 17], [32, 17], [35, 17], [30, 19], [34, 19]]) px(x, y, '#c8785c');
  hai((s) => sprite(base, '#3a1c10', () => { stroke([32 + s * 9, 38], [32 + s * 13, 48], [32 + s * 3, 45], () => 2.6, '#f8a040'); }));
  sprite(base, '#3a1c10', () => poly([[32, 37], [35, 41], [35, 46], [29, 46], [29, 41]], DA)); line(32, 38, 32, 45, '#c8885c');
  for (const [x, y] of [[27, 38], [25, 41], [26, 45], [37, 38], [39, 41], [38, 45]]) px(x, y, '#5c2408');
  // viền chuông, quai và đai
  sprite(base, '#8c5008', () => { stroke([14, 24], [15, 8], [32, 8], () => .8, VANG); stroke([32, 8], [49, 8], [50, 24], () => .8, VANG); line(14, 24, 14, 52, VANG); line(50, 24, 50, 52, VANG); line(14, 52, 9, 62, VANG); line(50, 52, 55, 62, VANG); line(9, 62, 55, 62, VANG); stroke([28, 8], [32, 2], [36, 8], () => .8, VANG); });
  line(9, 63, 55, 63, VANG_SANG); for (let x = 16; x < 50; x += 5) { px(x, 57, VANG_SANG); px(x + 1, 58, VANG); px(x, 59, VANG); }
  stroke([18, 22], [19, 13], [26, 11], () => .5, '#ffffff'); line(17, 26, 17, 40, '#fff8d0');
  // mũi tên bật ra
  for (const [x0, y0, x1, y1] of [[3, 24, 12, 29], [61, 34, 53, 37], [6, 44, 12, 42]]) { line(x0, y0, x1, y1, '#e8e0d0'); px(x0, y0 - 1, '#e83828'); px(x0, y0 + 1, '#e83828'); }
  lapLanh([[13, 30], [52, 37], [13, 42]], '#ffe870', true); lapLanh([[9, 8], [55, 10], [50, 17]], '#fff0a0');
  xong(MAU_TRUNG, 'Kim Chung', 'Hộ Thể'); tachDau();
});

the('Thiết Chưởng', () => {
  const base = nen(1105, [[0, '#380c1c'], [16, '#7c1c24'], [32, '#d04828'], [46, '#f89840']], '#ffd890', 10);
  toaSang(42, 36, '#f8b050', 18, 10); toaSang(42, 36, '#a82c24', 9, 24);
  doi(base, '#5c2c20', '#c87848', 62, '#1c0804');
  // võ sĩ
  sprite(base, '#100808', () => stroke([22, 20], [6, 22], [5, 38], (t) => 3 * (1 - t) + .6, '#1c1420'));
  sprite(base, '#241018', () => poly([[14, 35], [34, 35], [32, 46], [38, 62], [30, 62], [24, 52], [16, 63], [8, 62], [17, 45]], '#384c84'));
  line(17, 36, 27, 45, '#fff0d8'); rect(16, 45, 18, 3, DO); stroke([17, 47], [10, 52], [4, 49], (t) => 1.6 - t, DO);
  hai((s) => sprite(base, '#100808', () => ell(23 + s * 12, 63, 5, 2.4, '#241c24')));
  sprite(base, '#3a1c10', () => { stroke([16, 38], [8, 44], [14, 49], () => 2.4, '#384c84'); ell(15, 49, 2.8, 2.8, DA); });
  dauNguoi(base, 23, 25, DA, { rx: 9.6, ry: 9.6 });
  hai((s) => { mat(24 + s * 4, 27, 1.8); line(24 + s * 1.6, 22, 24 + s * 7, 24 - 1, '#2c1008'); });
  sprite(base, '#3a0808', () => ell(24, 32, 2, 1.4, '#8a2420'));
  sprite(base, '#100808', () => { poly([[13, 25], [14, 17], [23, 14], [32, 17], [34, 24], [29, 19], [26, 22], [22, 18], [17, 21]], '#1c1420'); ell(19, 13, 4, 3.4, '#1c1420'); });
  rect(14, 18, 19, 2, DO); stroke([14, 19], [8, 15], [3, 18], (t) => 1.4 - t, DO);
  // bàn tay sắt đẩy tới
  sprite(base, '#3a1c10', () => stroke([30, 39], [36, 40], [41, 38], (t) => 2.4 + t, '#384c84'));
  sprite(base, '#1c1c2c', () => { ell(46, 39, 9, 9.4, '#8c98b0'); for (const [x, h] of [[39.5, 24], [44, 21], [48.5, 21], [53, 24]]) { rect(Math.round(x) - 1, h, 4, 37 - h, '#8c98b0'); ell(x + .5, h, 2, 2, '#8c98b0'); } stroke([39, 42], [34, 36], [37, 31], () => 2.2, '#8c98b0'); });
  for (const x of [42, 47, 51]) line(x, 23, x, 32, '#4c5470'); ell(46, 40, 5, 5, '#b8c4dc'); ell(44, 38, 2, 2, '#f0f8ff');
  rect(38, 46, 15, 3, VANG);
  for (const [a, b, c, d] of [[56, 24, 61, 20], [58, 36, 61, 36], [56, 48, 61, 53], [44, 52, 46, 58], [36, 20, 32, 14], [50, 16, 52, 10]]) line(a, b, c, d, '#fff0b0');
  lapLanh([[57, 30], [34, 27], [55, 44]], '#ffd850', true); tanLua(14, '#ffd060', '#fff4c0', 8, 58);
  xong(MAU_TRUNG, 'Thiết', 'Chưởng'); tachDau();
});

the('Thợ Rèn Can Tương', () => {
  const base = nen(1106, [[0, '#14080c'], [18, '#2c1014'], [34, '#54181c'], [48, '#8c2c18']], '#ffb060', 6);
  // tường gạch và miệng lò
  for (let y = 4; y < 62; y += 6) { line(2, y, 61, y, '#100408'); for (let x = (y % 12 === 4 ? 4 : 10); x < 62; x += 12) line(x, y, x, y + 5, '#100408'); }
  toaSang(52, 44, '#7c2414', 14, 12);
  sprite(base, '#100404', () => { ell(53, 42, 12, 12, '#6c3428'); rect(41, 42, 25, 24, '#6c3428'); });
  ell(53, 44, 8, 8, '#e84818'); rect(45, 44, 17, 12, '#e84818'); ell(53, 51, 6, 6, '#ffa020'); ell(53, 54, 4, 4, '#fff080');
  for (const [x, h] of [[47, 41], [52, 36], [57, 42]]) poly([[x - 3, 50], [x, h], [x + 3, 50]], '#ff8818');
  rect(0, 62, 64, 8, '#2c1810');
  // thợ rèn
  than(base, { ao: '#c89868', co: '#5c3418', dai: '#5c3418' });
  sprite(base, '#2c1408', () => poly([[25, 42], [39, 42], [42, 60], [22, 60]], '#7c4c28')); line(25, 42, 28, 36, '#5c3418'); line(39, 42, 36, 36, '#5c3418');
  dauTron(base, 29, 25);
  sprite(base, '#100808', () => { poly([[18, 25], [19, 17], [29, 13], [39, 17], [40, 25], [35, 19], [30, 21], [24, 19]], '#2c2028'); ell(29, 11, 4.4, 4, '#2c2028'); });
  rect(20, 17, 19, 3, '#2c7c74'); stroke([20, 18], [13, 16], [11, 23], (t) => 1.4 - t, '#2c7c74');
  sprite(base, '#2c1408', () => poly([[24, 32], [29, 34], [34, 32], [32, 37], [29, 35], [26, 37]], '#3c2820'));
  // búa giơ cao
  sprite(base, '#3a1c10', () => { stroke([22, 39], [8, 40], [9, 27], () => 2.8, DA); ell(9, 26, 3, 3, DA); });
  sprite(base, '#100808', () => line(9, 25, 11, 13, '#8c5c30'));
  sprite(base, '#10101c', () => poly([[4, 8], [18, 6], [19, 14], [5, 16]], '#8c94a8')); line(6, 9, 16, 8, '#d8e0f0');
  // đe và thanh kiếm đỏ lửa
  sprite(base, '#08080c', () => { poly([[30, 52], [58, 52], [52, 57], [48, 57], [50, 65], [34, 65], [38, 57], [34, 57]], '#585c70'); });
  line(31, 53, 57, 53, '#a8b0c8');
  sprite(base, '#6c1c04', () => { poly([[30, 49], [52, 48], [57, 50], [52, 52], [30, 52]], '#ffb030'); rect(26, 49, 4, 3, '#8a2418'); });
  line(31, 50, 53, 50, '#fff4a0');
  sprite(base, '#3a1c10', () => { stroke([39, 39], [45, 45], [30, 50], () => 2.4, DA); ell(29, 50, 2.6, 2.6, DA); });
  for (const [x, y] of [[36, 44], [41, 40], [47, 43], [53, 46], [33, 39], [45, 36], [56, 40]]) { px(x, y, '#fff080'); px(x - 1, y + 1, '#ff9020'); }
  lapLanh([[41, 47], [55, 49]], '#ffe060', true); tanLua(18, '#ffa030', '#fff0a0', 6, 40);
  xong(MAU_TRUNG, 'Thợ Rèn', 'Can Tương'); tachDau();
});

/* ========== 3 sao ========== */
the('Trống Trận Báo Thù', () => {
  const base = nen(1107, [[0, '#14041c'], [18, '#48102c'], [34, '#a42828'], [48, '#e86830']], '#ffc890', 24);
  toaSang(32, 28, '#8c1c28', 24, 14); toaSang(32, 28, '#f89830', 12, 24);
  // cờ trận
  for (const s of [-1, 1]) { const x = 32 + s * 27; line(x, 6, x, 66, '#c8a060'); sprite(base, '#2c0408', () => poly([[x - s, 8], [x - s * 11, 11], [x - s * 8, 17], [x - s * 12, 23], [x - s, 26]], '#d82c28')); ell(x - s * 5, 16, 2.4, 2.4, VANG); sprite(base, '#5c3404', () => poly([[x - 2, 6], [x, 2], [x + 2, 6]], VANG)); }
  doi(base, '#48181c', '#a84830', 62, '#100404');
  // trống lớn
  sprite(base, '#1c0404', () => { ell(32, 26, 20, 20, '#a82420'); });
  ell(32, 26, 17, 17, VANG); ell(32, 26, 15, 15, '#f4e0b8'); ell(32, 26, 12.4, 12.4, '#fff0d0');
  for (let k = 0; k < 16; k++) { const a = k * Math.PI / 8; px(32 + Math.cos(a) * 18.4, 26 + Math.sin(a) * 18.4, VANG_SANG); }
  // xoáy âm dương đỏ
  ell(32, 23, 8, 8, DO);
  paint((x, y) => ((x - 32) / 8) ** 2 + ((y - 23) / 8) ** 2 <= 1 && (x > 32 ? !(((x - 32) ** 2 + (y - 27) ** 2) <= 16) : ((x - 32) ** 2 + (y - 19) ** 2) <= 16), VANG);
  ell(32, 19, 1.4, 1.4, DO); ell(32, 27, 1.4, 1.4, VANG);
  hai((s) => sprite(base, '#1c0404', () => line(32 + s * 8, 48, 32 + s * 18, 64, '#8c5428')));
  // nữ tướng đánh trống, quay lưng về phía trống
  than(base, { ao: '#3c1c3c', co: VANG_SANG, dai: DO, giay: '#1c0c14' });
  dauNguoi(base, 32, 44, DA, { rx: 8.6, ry: 8 });
  hai((s) => { mat(32 + s * 3.8, 45, 1.8, '#5c1008'); line(32 + s * 1.6, 41, 32 + s * 6.4, 39.6, '#2c1008'); maHong(32 + s * 6, 48); });
  line(31, 49, 33, 49, '#8a2420');
  sprite(base, '#08040c', () => { poly([[22, 45], [23, 37], [32, 34], [41, 37], [42, 45], [38, 39], [34, 41], [30, 38], [26, 41]], '#1c1428'); ell(32, 33, 4, 3, '#1c1428'); });
  rect(24, 38, 17, 1, VANG); px(32, 37, '#60e0ff');
  // hai dùi trống vung cao
  hai((s) => { sprite(base, '#1c0c18', () => stroke([32 + s * 9, 55], [32 + s * 22, 54], [32 + s * 18, 41], () => 2.2, '#3c1c3c')); sprite(base, '#3a1c04', () => { line(32 + s * 18, 41, 32 + s * 13, 31, '#c88c48'); ell(32 + s * 13, 30, 2.4, 2.4, '#e83828'); }); sprite(base, '#3a1c10', () => ell(32 + s * 18, 41, 2.4, 2.4, DA)); });
  // sóng âm và linh hồn đồng đội
  hai((s) => { for (const r of [23, 27]) for (let a = -.55; a <= .55; a += .07) px(32 + s * Math.cos(a) * r, 26 + Math.sin(a) * r, '#fff0b0'); });
  for (const [x, y] of [[9, 40], [55, 38], [13, 10], [50, 8]]) { stroke([x, y + 8], [x - 3, y + 4], [x, y], (t) => t * 1.8, '#a8f0ff'); ell(x, y, 2.2, 2.2, '#e8ffff'); px(x - 1, y, '#285078'); px(x + 1, y, '#285078'); }
  lapLanh([[20, 6], [43, 7], [6, 56], [58, 56]], '#ffd860', true); tanLua(16, '#ffb040', '#fff0a0', 4, 60);
  xong(MAU_TRUNG, 'Trống Trận', 'Báo Thù'); tachDau();
});

the('Lệnh Bài Gọi Thú', () => {
  const base = nen(1108, [[0, '#08081c'], [18, '#181448'], [34, '#3c2468'], [48, '#6c3470']], '#d8c8ff', 36);
  toaSang(32, 18, '#2c2060', 20, 10);
  // bóng tê giác khổng lồ hiện trong khói
  may(10, 34, 13, '#543c84', '#8c70c0'); may(55, 34, 13, '#543c84', '#8c70c0');
  sprite(base, '#a878e8', () => { ell(32, 24, 23, 17, '#241840'); hai((s) => poly([[32 + s * 13, 12], [32 + s * 26, 3], [32 + s * 22, 19]], '#241840')); });
  sprite(base, '#3c2060', () => poly([[27, 20], [30, 9], [34, 3], [34, 10], [37, 20]], '#e8d0ff'));
  hai((s) => { sprite(base, '#0c0418', () => ell(32 + s * 14, 18, 4.4, 2.8, '#ff4830')); ell(32 + s * 14, 18, 1.4, 2, '#fff0a0'); stroke([32 + s * 7, 12], [32 + s * 13, 13], [32 + s * 21, 15], () => .7, '#a878e8'); });
  doi(base, '#2c1c3c', '#7c58a0', 62, '#0c0414');
  // vòng phép dưới chân
  for (let a = 0; a < 6.283; a += .05) { px(32 + Math.cos(a) * 27, 62 + Math.sin(a) * 6, '#60f0e0'); px(32 + Math.cos(a) * 21, 62 + Math.sin(a) * 4, '#38b8b0'); }
  for (let k = 0; k < 10; k++) { const a = k * Math.PI / 5; rect(Math.round(32 + Math.cos(a) * 24), Math.round(62 + Math.sin(a) * 5), 2, 1, '#e8ffff'); }
  // người giữ lệnh
  than(base, { ao: '#2c6c74', co: VANG_SANG, dai: VANG });
  tocSau(base, '#241c30', 42); dauNguoi(base, 32, 30, DA, { rx: 9, ry: 8.6 });
  hai((s) => { mat(32 + s * 4, 31, 1.8, '#10585c'); maHong(32 + s * 6, 34); }); line(31, 35, 33, 35, '#8a3830');
  sprite(base, '#100818', () => poly([[22, 30], [23, 23], [32, 20], [41, 23], [42, 30], [38, 25], [33, 27], [29, 24], [26, 27]], '#241c30'));
  rect(26, 23, 13, 1, VANG); px(32, 22, '#60e0ff');
  // lệnh bài đồng khắc hình thú
  sprite(base, '#3a1c04', () => { poly([[24, 40], [28, 37], [36, 37], [40, 40], [40, 53], [32, 58], [24, 53]], VANG); });
  rect(26, 41, 13, 11, '#a86c18'); poly([[28, 52], [32, 55], [36, 52]], '#a86c18');
  ell(32, 48, 4.6, 3.4, VANG_SANG); poly([[31, 45], [32, 41], [34, 45]], VANG_SANG); px(30, 47, '#5c2804'); px(34, 47, '#5c2804'); line(31, 50, 33, 50, '#5c2804');
  hai((s) => sprite(base, '#0c2428', () => { stroke([32 + s * 9, 38], [32 + s * 19, 46], [32 + s * 10, 48], () => 2.4, '#2c6c74'); ell(32 + s * 9, 48, 2.4, 2.4, DA); }));
  hai((s) => stroke([32 + s * 9, 39], [32 + s * 20, 34], [32 + s * 17, 23], (t) => 1.2 - t, '#80fff0'));
  lapLanh([[14, 48], [50, 48], [32, 34]], '#a8fff0', true); lapLanh([[8, 8], [56, 10], [18, 5], [47, 5], [6, 52], [58, 54]], '#d8c0ff');
  xong(MAU_TRUNG, 'Lệnh Bài', 'Gọi Thú'); tachDau();
});

the('Cự Linh Thần Chùy', () => {
  const base = nen(1109, [[0, '#0c1c48'], [18, '#1c4484'], [34, '#4c88b8'], [48, '#c0d8e0']], '#e8f8ff', 24);
  toaSang(32, 24, '#2c5c9c', 22, 14); trang(32, 24, 17, '#e8f4ff', '#78a8d0');
  nui(6, 62, 16, 34, '#284060', '#88b0c8'); nui(59, 62, 18, 30, '#203858', '#78a0b8');
  may(8, 56, 13, '#e8f0ff', '#ffffff'); may(56, 56, 13, '#e8f0ff', '#ffffff');
  // tia chớp
  for (const p of [[[12, 3], [9, 12], [13, 12], [7, 24]], [[53, 4], [56, 11], [52, 12], [57, 20]]]) for (let i = 0; i < 3; i++) { line(p[i][0], p[i][1], p[i + 1][0], p[i + 1][1], '#fff880'); line(p[i][0] + 1, p[i][1], p[i + 1][0] + 1, p[i + 1][1], '#ffffff'); }
  // thân hộ pháp to lớn mặc giáp vàng
  sprite(base, '#2c0810', () => poly([[18, 33], [46, 33], [52, 62], [38, 54], [26, 54], [12, 62]], '#c02c34'));
  hai((s) => sprite(base, '#1c0c10', () => { rect(28 + s * 7, 54, 8, 10, '#8c6428'); ell(32 + s * 8, 64, 6, 2.8, '#4c2c18'); }));
  sprite(base, '#3a1c04', () => poly([[18, 35], [46, 35], [41, 48], [45, 57], [19, 57], [23, 48]], '#e8a830'));
  for (let y = 38; y < 46; y += 3) for (let x = 23 + (y % 2) * 2; x < 43; x += 4) { px(x, y, '#8c5408'); px(x + 1, y + 1, '#8c5408'); px(x + 2, y, '#8c5408'); }
  for (let x = 23; x < 42; x += 5) { rect(x, 51, 3, 5, VANG); line(x, 56, x + 2, 56, '#8c5408'); }
  rect(22, 46, 21, 4, DO_TOI); sprite(base, '#3a1c04', () => ell(32, 48, 3.4, 3.2, VANG)); px(31, 47, '#60e0ff');
  // đầu
  dauNguoi(base, 32, 25, '#f0b888', { rx: 10, ry: 9.6 });
  hai((s) => { mat(32 + s * 4.4, 25, 2, '#2c1008'); line(32 + s * 1.6, 21, 32 + s * 8, 19, '#1c0804'); line(32 + s * 1.6, 22, 32 + s * 7, 20, '#1c0804'); });
  sprite(base, '#100404', () => poly([[22, 27], [27, 31], [32, 30], [37, 31], [42, 27], [43, 35], [39, 34], [37, 40], [33, 37], [32, 42], [31, 37], [27, 40], [25, 34], [21, 35]], '#342018'));
  line(29, 32, 35, 32, '#e86858');
  // mũ giáp chóp đỏ
  sprite(base, '#3a1c04', () => { poly([[21, 20], [23, 13], [32, 10], [41, 13], [43, 20], [36, 17], [28, 17]], VANG); rect(31, 7, 3, 4, VANG); });
  sprite(base, '#3a0408', () => stroke([32, 7], [38, 0], [42, 7], (t) => 2.4 - 1.6 * t, '#e82c30')); px(32, 14, '#e83848');
  hai((s) => sprite(base, '#3a1c04', () => { ell(32 + s * 14, 36, 6, 5, VANG); poly([[32 + s * 18, 33], [32 + s * 23, 28], [32 + s * 19, 37]], VANG); }));
  hai((s) => { ell(32 + s * 14, 36, 2, 2, DO); });
  // hai cánh tay nâng đôi chuỳ
  hai((s) => sprite(base, '#3a1c10', () => { stroke([32 + s * 15, 39], [32 + s * 24, 44], [32 + s * 19, 50], () => 3, '#f0b888'); }));
  hai((s) => { sprite(base, '#1c0c04', () => line(32 + s * 19, 50, 32 + s * 22, 24, '#8c5c30')); sprite(base, '#141428', () => { ell(32 + s * 22, 20, 7, 8, '#98a0b8'); rect(Math.round(32 + s * 22) - 2, 9, 5, 4, VANG); }); for (const d of [-3, 0, 3]) line(32 + s * 22 + d, 13, 32 + s * 22 + d * 1.2, 27, '#585c78'); ell(32 + s * 22 - 3, 17, 1.4, 2.4, '#f0f8ff'); rect(Math.round(32 + s * 22) - 6, 20, 13, 2, VANG); });
  hai((s) => sprite(base, '#3a1c10', () => { ell(32 + s * 19, 49, 3.4, 3.4, '#f0b888'); rect(Math.round(32 + s * 19) - 3, 44, 7, 2, VANG); }));
  lapLanh([[10, 30], [54, 29], [20, 6], [46, 8], [6, 46], [58, 46]], '#fff8a0', true);
  xong(MAU_TRUNG, 'Cự Linh', 'Thần Chùy'); tachDau();
});

/* ========== 4 sao ========== */
the('Thiết Tê Độc Giác', () => {
  const base = nen(1110, [[0, '#14040c'], [18, '#4c0c18'], [34, '#a02818'], [48, '#f08028']], '#ffc070', 16);
  toaSang(32, 28, '#8c1810', 24, 10); toaSang(32, 28, '#f86820', 12, 20); toaSang(32, 28, '#ffd048', 6, 28);
  trang(32, 25, 22, '#ffa830', '#e85020');
  // vành lửa
  for (let k = 0; k < 11; k++) { const x = 4 + k * 5.6, h = 26 + Math.abs(5 - k) * -2 + (k % 2) * 8; sprite(base, '#8c1c08', () => stroke([x, 58], [x - 4, 44], [x + (k < 5 ? -3 : 3), h], (t) => 3.6 * (1 - t) + .3, (t) => (t > .65 ? '#ffd040' : '#ff6818'))); }
  // thân sắt
  sprite(base, '#08080e', () => { ell(32, 37, 25, 19, '#4c5268'); hai((s) => { rect(Math.round(32 + s * 17) - 5, 46, 11, 17, '#3c4054'); ell(32 + s * 17, 62, 6.4, 3, '#3c4054'); }); });
  hai((s) => { stroke([32 + s * 9, 20], [32 + s * 21, 22], [32 + s * 22, 40], () => .8, '#8890ac'); for (const [x, y] of [[14, 26], [19, 31], [21, 38], [20, 45]]) { px(32 + s * x, y, VANG_SANG); px(32 + s * x, y + 1, '#8c5c08'); } });
  hai((s) => { rect(Math.round(32 + s * 17) - 5, 54, 11, 3, VANG); line(32 + s * 17 - 4, 57, 32 + s * 17 + 4, 57, '#8c5c08'); for (const d of [-3, 0, 3]) line(32 + s * 17 + d, 62, 32 + s * 17 + d, 64, '#e8e0d0'); });
  // tai
  hai((s) => sprite(base, '#08080e', () => { poly([[32 + s * 10, 22], [32 + s * 21, 10], [32 + s * 19, 29]], '#5c6480'); }));
  hai((s) => poly([[32 + s * 13, 22], [32 + s * 19, 15], [32 + s * 17, 26]], '#c04830'));
  // đầu
  sprite(base, '#08080e', () => { ell(32, 34, 15, 13, '#727a98'); poly([[20, 36], [44, 36], [42, 52], [37, 57], [27, 57], [22, 52]], '#727a98'); });
  ell(32, 50, 9, 6.4, '#8c94b0'); line(22, 27, 28, 23, '#a8b0cc');
  // giáp trán vàng
  sprite(base, '#3a1c04', () => poly([[24, 25], [32, 21], [40, 25], [37, 31], [32, 38], [27, 31]], VANG));
  ell(32, 29, 2.6, 2.8, DO); px(31, 28, '#ffffff'); line(26, 26, 32, 23, VANG_SANG);
  // mắt rực
  hai((s) => { sprite(base, '#08080e', () => poly([[32 + s * 5, 37], [32 + s * 14, 34], [32 + s * 12, 41], [32 + s * 6, 41]], '#ffe060')); mat(32 + s * 9, 38, 1.8, '#c81808'); stroke([32 + s * 4, 36], [32 + s * 9, 32], [32 + s * 16, 31], () => 1.2, '#3c4054'); });
  // độc giác
  sprite(base, '#3a1404', () => { poly([[26, 49], [29, 39], [31, 26], [34, 12], [36, 24], [37, 40], [38, 49], [32, 52]], '#fff0c0'); });
  line(33, 16, 31, 40, '#ffffff'); line(35, 26, 35, 48, '#d8a860');
  for (const y of [32, 39, 45]) line(29, y + 1, 36, y - 1, VANG);
  // mũi, khói, miệng
  hai((s) => { ell(32 + s * 6, 52, 1.8, 1.4, '#1c1c28'); may(32 + s * 17, 53, 6, '#f8d8c0', '#ffffff'); });
  line(27, 56, 37, 56, '#2c2c3c');
  // đất nứt
  rect(0, 64, 64, 6, '#3c180c');
  for (const [a, b, c, d] of [[2, 66, 10, 64], [10, 64, 13, 68], [61, 65, 52, 67], [52, 67, 49, 64], [28, 65, 32, 68], [32, 68, 38, 65]]) line(a, b, c, d, '#ffb030');
  for (const [x, y] of [[5, 60], [59, 59], [9, 55], [55, 63]]) sprite(base, '#100804', () => ell(x, y, 2, 1.6, '#8c5c40'));
  lapLanh([[34, 11], [9, 8], [55, 9], [5, 34], [59, 36], [18, 7], [47, 6]], '#ffe870', true); tanLua(30, '#ffd050', '#fff8c0', 4, 50);
  xong(MAU_TRUNG, 'Thiết Tê', 'Độc Giác'); tachDau();
});

the('Bách Kiếm Phi Thiên', () => {
  const base = nen(1111, [[0, '#04102c'], [18, '#0c2c5c'], [34, '#2c5c94'], [48, '#88a8d0']], '#e0f0ff', 50);
  toaSang(32, 27, '#143c70', 24, 12); toaSang(32, 27, '#6cb0e8', 12, 22);
  trang(32, 24, 19, '#f4fbff', '#5c90c8'); ell(26, 18, 4, 3, '#d8e8f8'); ell(39, 29, 3, 2.4, '#d8e8f8');
  // vòng kiếm trận
  for (let k = 0; k < 16; k++) { const a = k * Math.PI / 8 - Math.PI / 2; kiem(base, 32 + Math.cos(a) * 17, 29 + Math.sin(a) * 17, 32 + Math.cos(a) * (k % 2 ? 27 : 31), 29 + Math.sin(a) * (k % 2 ? 27 : 31), k % 2 ? '#a8d8ff' : '#ffffff'); }
  for (let a = 0; a < 6.283; a += .09) px(32 + Math.cos(a) * 17, 29 + Math.sin(a) * 17, '#80f0ff');
  may(10, 57, 13, '#c8d8f8', '#ffffff'); may(55, 59, 13, '#c8d8f8', '#ffffff'); may(32, 66, 22, '#a8b8e0', '#e8f0ff');
  // dải lụa đỏ
  hai((s) => { sprite(base, '#4c0c14', () => { stroke([32 + s * 8, 37], [32 + s * 30, 30], [32 + s * 24, 50], (t) => 2.4 - t, '#e83c48'); stroke([32 + s * 24, 50], [32 + s * 20, 60], [32 + s * 29, 63], (t) => 1.4 - t * .8, '#ff7078'); }); });
  // nữ kiếm tiên
  tocSau(base, '#181828', 48);
  sprite(base, '#24305c', () => poly([[24, 35], [40, 35], [39, 46], [50, 62], [40, 59], [32, 64], [24, 59], [14, 62], [25, 46]], '#f8fbff'));
  for (const x of [26, 32, 38]) line(x, 50, x + (x - 32) * .8, 60, '#b0c4e8');
  line(27, 35, 36, 45, DO); line(28, 35, 37, 45, DO); line(37, 35, 34, 40, DO); rect(24, 45, 17, 3, DO); rect(31, 48, 2, 11, VANG);
  dauTron(base, 32, 25, '#14385c');
  mai(base, '#202034');
  sprite(base, '#08081c', () => { ell(25, 13, 4, 3.6, '#202034'); ell(39, 13, 4, 3.6, '#202034'); });
  sprite(base, '#3a1c04', () => { poly([[26, 17], [28, 11], [30, 15], [32, 8], [34, 15], [36, 11], [38, 17]], VANG); });
  px(32, 13, '#60e0ff'); px(32, 20, DO); hai((s) => { line(32 + s * 9, 16, 32 + s * 11, 22, VANG); px(32 + s * 11, 23, '#e83848'); });
  // tay bắt quyết
  sprite(base, '#24305c', () => stroke([41, 38], [46, 45], [37, 43], () => 2.6, '#f8fbff'));
  sprite(base, '#3a1c10', () => { ell(36, 42, 2.6, 2.6, DA); rect(35, 37, 2, 4, DA); });
  sprite(base, '#24305c', () => stroke([23, 38], [15, 43], [15, 47], (t) => 2.2 + t, '#f8fbff'));
  kiem(base, 15, 49, 5, 33, '#ffffff', '#1c2c60'); sprite(base, '#3a1c10', () => ell(15, 49, 2.4, 2.4, DA));
  lapLanh([[32, 3], [8, 10], [56, 10], [4, 30], [60, 28], [36, 36], [10, 48], [54, 46], [20, 4], [45, 5]], '#a8f0ff', true);
  xong(MAU_TRUNG, 'Bách Kiếm', 'Phi Thiên'); tachDau();
});

/* ========== 5 sao ========== */
the('Chiến Thần Nhị Lang', () => {
  const base = nen(1112, [[0, '#24043c'], [18, '#6c1448'], [34, '#c83c30'], [48, '#f8a830']], '#fff0c0', 30);
  toaSang(32, 23, '#8c1c38', 32, 12); toaSang(32, 23, '#f89028', 16, 18); toaSang(32, 23, '#ffe070', 8, 24);
  // hào quang hai vòng
  sprite(base, '#8c3c04', () => ell(32, 23, 21, 20, '#ffc830')); ell(32, 23, 18.4, 17.4, '#a82c28'); ell(32, 23, 17, 16, '#ffdc50'); ell(32, 23, 14, 13, '#fff4a8');
  for (let k = 0; k < 20; k++) { const a = k * Math.PI / 10; px(32 + Math.cos(a) * 19.6, 23 + Math.sin(a) * 18.6, '#ffffff'); }
  maiDen(base, 7, 50, 8, '#e8a820', '#fff0a0'); maiDen(base, 58, 50, 8, '#e8a820', '#fff0a0');
  may(8, 58, 13, '#fff0d8', '#ffffff'); may(56, 60, 14, '#fff0d8', '#ffffff'); may(30, 67, 24, '#f8d8c0', '#fff4e8');
  // áo choàng đỏ tung bay
  sprite(base, '#3c0410', () => poly([[22, 33], [42, 33], [56, 44], [61, 58], [52, 54], [46, 62], [36, 55], [22, 58], [12, 63], [14, 52], [4, 50], [13, 40]], '#d02434'));
  line(20, 40, 12, 51, '#8c1424'); line(45, 39, 53, 51, '#8c1424'); line(14, 52, 7, 50, VANG); line(52, 54, 59, 56, VANG);
  // chân và giáp
  hai((s) => sprite(base, '#14141c', () => { rect(29 + s * 5, 54, 6, 9, '#c8d0e8'); ell(32 + s * 6, 64, 5, 2.6, '#383c58'); rect(29 + s * 5, 57, 6, 2, VANG); }));
  sprite(base, '#181c38', () => poly([[22, 35], [42, 35], [39, 46], [44, 57], [20, 57], [25, 46]], '#d8e0f4'));
  for (let y = 38; y < 45; y += 3) for (let x = 25 + (y % 2) * 2; x < 39; x += 4) { px(x, y, '#7884b0'); px(x + 1, y + 1, '#7884b0'); px(x + 2, y, '#7884b0'); }
  poly([[29, 49], [35, 49], [37, 57], [27, 57]], '#2c4c9c'); line(32, 50, 32, 56, VANG); line(21, 56, 28, 56, VANG); line(36, 56, 43, 56, VANG);
  sprite(base, '#3a1c04', () => { rect(23, 45, 19, 4, VANG); ell(32, 47, 3.4, 3.2, VANG); }); ell(32, 47, 1.6, 1.6, '#40d8ff');
  // cổ giáp và vai đầu thú
  sprite(base, '#3a1c04', () => poly([[24, 34], [40, 34], [36, 40], [32, 42], [28, 40]], VANG)); px(32, 38, '#e83848');
  hai((s) => { sprite(base, '#3a1c04', () => { ell(32 + s * 12, 37, 5.4, 4.4, VANG); poly([[32 + s * 15, 34], [32 + s * 21, 29], [32 + s * 17, 38]], VANG); }); px(32 + s * 11, 36, '#8c1c10'); px(32 + s * 14, 36, '#8c1c10'); line(32 + s * 10, 39, 32 + s * 15, 39, '#8c5408'); });
  // đầu và mắt thần thứ ba
  tocSau(base, '#140c20', 40);
  dauNguoi(base, 32, 25, DA, { rx: 10, ry: 9.8 });
  hai((s) => { mat(32 + s * 4.4, 27, 2, '#1c2c6c'); line(32 + s * 1.8, 23, 32 + s * 7.6, 22, '#180c14'); maHong(32 + s * 7, 30); });
  line(30, 32, 32, 33, '#8a3830'); line(32, 33, 34, 32, '#8a3830');
  sprite(base, '#100818', () => poly([[22, 23], [23, 16], [32, 14], [41, 16], [42, 23], [38, 19], [35, 18], [29, 18], [26, 19]], '#140c20'));
  sprite(base, '#8a1c04', () => poly([[32, 17], [34, 20], [32, 23], [30, 20]], '#ffe870')); px(32, 20, '#e81c10'); px(32, 19, '#ffffff');
  // mũ tam sơn và lông chim trĩ
  hai((s) => sprite(base, '#3a0c04', () => { stroke([32 + s * 6, 13], [32 + s * 18, -2], [32 + s * 27, 14], (t) => 1.8 - t * 1.2, (t) => (Math.floor(t * 9) % 2 ? '#ffb030' : '#c83c18')); }));
  sprite(base, '#3a1c04', () => { rect(23, 13, 19, 4, VANG); poly([[23, 13], [23, 8], [28, 13]], VANG); poly([[28, 13], [32, 6], [36, 13]], VANG); poly([[36, 13], [41, 8], [41, 13]], VANG); });
  ell(32, 11, 1.8, 1.8, '#e83848'); px(31, 10, '#ffffff'); for (const x of [26, 29, 35, 38]) px(x, 15, '#2c6cd0');
  hai((s) => { line(32 + s * 10, 16, 32 + s * 11, 27, VANG); px(32 + s * 11, 28, '#e83848'); px(32 + s * 11, 29, '#e83848'); });
  // tam tiêm lưỡng nhận đao
  sprite(base, '#181008', () => { line(52, 18, 52, 66, '#a86c30'); line(53, 18, 53, 66, '#7c4820'); });
  sprite(base, '#18243c', () => { poly([[52, 2], [55, 8], [54, 17], [51, 17], [50, 8]], '#f0f8ff'); stroke([50, 16], [44, 14], [46, 6], (t) => 1.8 * (1 - t) + .3, '#d8e8ff'); stroke([55, 16], [61, 14], [59, 6], (t) => 1.8 * (1 - t) + .3, '#d8e8ff'); });
  line(52, 5, 52, 16, '#90b0e0'); sprite(base, '#3a1c04', () => rect(48, 17, 10, 3, VANG)); stroke([50, 20], [46, 24], [47, 28], (t) => 1.6 - t, '#e83848');
  sprite(base, '#181c38', () => stroke([42, 39], [50, 41], [51, 45], () => 2.6, '#d8e0f4'));
  sprite(base, '#3a1c10', () => ell(52, 45, 3, 3, DA)); rect(48, 42, 3, 3, VANG);
  sprite(base, '#181c38', () => { stroke([22, 39], [16, 42], [18, 47], () => 2.6, '#d8e0f4'); ell(19, 48, 2.6, 2.6, DA); });
  // Hao Thiên Khuyển
  sprite(base, '#141828', () => { ell(13, 60, 8, 6, '#eef2ff'); stroke([6, 58], [1, 52], [6, 48], (t) => 2.4 - t * 1.4, '#eef2ff'); for (const x of [10, 17]) rect(x, 62, 3, 4, '#eef2ff'); ell(17, 53, 6.4, 6, '#eef2ff'); poly([[12, 50], [12, 43], [17, 48]], '#eef2ff'); poly([[18, 48], [23, 44], [23, 52]], '#eef2ff'); });
  poly([[13, 49], [13, 45], [16, 48]], '#383c58'); poly([[20, 48], [22, 46], [22, 50]], '#383c58');
  mat(15, 53, 1.4, '#1c1014'); mat(20, 53, 1.4, '#1c1014'); ell(18, 56, 1.4, 1, '#1c1014'); line(16, 58, 19, 58, '#c84858'); line(13, 59, 21, 59, DO); px(17, 60, VANG_SANG);
  px(17, 49, '#ff9820'); px(17, 50, '#ff9820');
  lapLanh([[10, 12], [57, 26], [5, 26], [41, 3], [22, 3], [60, 42], [6, 40], [40, 64]], '#fff8b0', true); lapLanh([[14, 20], [46, 30], [18, 30]], '#ffffff');
  xong(MAU_TRUNG, 'Chiến Thần', 'Nhị Lang'); tachDau();
});

/* ========== MẶT SAU ========== */
const SAO_HINH = ['..1..', '..1..', '11111', '.111.', '.1.1.'];
const veSao = (x, y, c) => SAO_HINH.forEach((r, j) => [...r].forEach((v, i) => { if (v === '1') { px(x + i + 1, y + j + 1, '#3a0808'); } })) || SAO_HINH.forEach((r, j) => [...r].forEach((v, i) => { if (v === '1') px(x + i, y + j, c); }));
// ô chữ trên nền: đơn vị pixel, trang web đặt chữ đè đúng các ô này
export const O_CHU = {
  ten: { x: 6, y: 7, w: 52, h: 14 },
  than: { x: 7, y: 31, w: 50, h: 46 },
  cong: { x: 17, y: 81, w: 11, h: 10 },
  mau: { x: 47, y: 81, w: 11, h: 10 },
};

export function veMatSau(sao = 1, coSo = true) {
  const k = MAU_TRUNG, base = layer();
  sprite(base, null, () => {}); // đặt lớp vẽ về nền này
  gieo(2000 + sao);
  bands([[0, '#7c1c20'], [24, '#68161c'], [52, '#501016'], [76, '#3a0a10']]);
  // hoa văn mây chìm
  for (let y = 8; y < 92; y += 12) for (let x = (y % 24 === 8 ? 7 : 15); x < 60; x += 16) { for (const [a, b] of [[0, 0], [1, -1], [2, -1], [3, 0], [2, 1], [-1, 1], [-2, 1], [4, 1], [5, 1]]) px(x + a, y + b, '#8c2a28'); }
  // ô tên
  sprite(base, '#24060a', () => { rect(5, 6, 54, 16, k.trim); });
  rect(6, 7, 52, 14, k.plate); line(7, 8, 56, 8, '#7c2428');
  // hàng sao
  const rong = sao * 7 - 2;
  for (let i = 0; i < sao; i++) veSao(32 - Math.floor(rong / 2) + i * 7, 24, '#ffe060');
  // ô giấy ghi kĩ năng
  sprite(base, '#24060a', () => { rect(5, 31, 54, 46, '#f4e2b8'); rect(6, 30, 52, 48, '#f4e2b8'); });
  for (let i = 0; i < 90; i++) px(7 + rnd() * 50, 32 + rnd() * 44, '#e8d2a0');
  for (const [x, y, dx, dy] of [[6, 31, 1, 1], [57, 31, -1, 1], [6, 76, 1, -1], [57, 76, -1, -1]]) for (const [a, b] of [[0, 0], [1, 0], [2, 0], [3, 0], [0, 1], [0, 2], [0, 3], [2, 2]]) px(x + a * dx, y + b * dy, '#c0342c');
  if (coSo) {
    // kiếm = công
    kiem(base, 7, 90, 15, 81, '#f0f8ff', '#10182c');
    sprite(base, '#24060a', () => rect(17, 81, 11, 10, '#24060a'));
    // tim = máu
    sprite(base, '#24060a', () => { ell(38.5, 84, 2.8, 2.6, '#ff5060'); ell(42.5, 84, 2.8, 2.6, '#ff5060'); poly([[35.6, 85], [45.4, 85], [40.5, 91]], '#ff5060'); });
    px(37, 83, '#ffd0d4');
    sprite(base, '#24060a', () => rect(47, 81, 11, 10, '#24060a'));
  } else {
    // lá phép: một dải ấn chương
    for (let x = 14; x <= 50; x += 1) px(x, 86, k.trim);
    sprite(base, '#24060a', () => ell(32, 86, 6, 5.4, '#c0342c'));
    ell(32, 86, 3.6, 3.2, '#ffd978'); ell(32, 86, 1.6, 1.4, '#c0342c');
  }
  // khung giống mặt trước
  paint((x, y) => x < 2 || x > 61 || y < 2 || y > 93, k.dark);
  paint((x, y) => (x === 2 || x === 61) && y >= 2 && y <= 93 || (y === 2 || y === 93) && x >= 2 && x <= 61, k.trim);
  paint((x, y) => x === 0 || x === 63 || y === 0 || y === 95, k.edge);
  for (const s of [-1, 1]) { const x = (n) => (s < 0 ? 31 - n : 32 + n); for (const [i, j] of [[0, 3], [0, 4], [1, 5], [2, 5], [3, 4], [3, 3], [2, 3], [5, 3], [6, 3]]) px(x(i), j, k.trim); }
  const cv = document.createElement('canvas');
  cv.width = W; cv.height = H;
  const g = cv.getContext('2d');
  base.forEach((c, i) => { if (c) { g.fillStyle = c; g.fillRect(i % W, Math.floor(i / W), 1, 1); } });
  return cv;
}
