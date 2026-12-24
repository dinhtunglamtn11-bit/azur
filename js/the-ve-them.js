// 10 thẻ thêm đợt sau: mỗi châu một thẻ 4 sao và một thẻ 5 sao.
import { rnd, px, rect, ell, poly, line, stroke, checker, sprite, nen, trang, doi, mat, maHong, lapLanh, xong, may, toaSang, dauNguoi, matNguoi, GLYPH, the } from './the-but.js';

GLYPH.Z = ['1111', '0001', '0110', '1000', '1111'];

const DA = '#fcd4ac', DA_NAU = '#c8885c', VANG = '#ffcc38';
const hai = (ve) => { ve(-1); ve(1); };
// thân người đứng giữa: áo choàng, hai chân, áo trong, thắt lưng, hai tay
function than(base, { choang, ao, dai = VANG, da = DA, tay = true }) {
  if (choang) sprite(base, '#1c0c20', () => poly([[22, 35], [42, 35], [54, 64], [10, 64]], choang));
  hai((s) => sprite(base, '#1c0c10', () => { rect(29 + s * 6, 54, 6, 9, da); ell(32 + s * 6, 63, 4.6, 2.4, '#8a5424'); }));
  sprite(base, '#241430', () => poly([[23, 35], [41, 35], [40, 47], [45, 57], [19, 57], [24, 47]], ao));
  rect(23, 46, 19, 3, dai); ell(32, 47, 2.6, 2.6, '#60d8ff');
  if (tay) hai((s) => sprite(base, '#3a1c10', () => { stroke([32 + s * 9, 38], [32 + s * 15, 42], [32 + s * 16, 49], () => 2.2, da); ell(32 + s * 16, 50, 2.6, 2.6, da); }));
}
const dau = (base, da = DA, mau = '#1c4c6c') => { dauNguoi(base, 32, 26, da, { rx: 10, ry: 10 }); matNguoi(32, 27, mau, 4.4); };
const toc = (base, c, duoi = 40) => sprite(base, '#1c0c08', () => poly([[19, 22], [24, 14], [40, 14], [45, 22], [48, duoi], [42, duoi - 3], [41, 24], [23, 24], [22, duoi - 3], [16, duoi]], c));
const mai = (base, c) => sprite(base, '#1c0c08', () => poly([[22, 23], [25, 16], [34, 17], [42, 23], [42, 15], [22, 15]], c));
const den = (x, y, c, vien) => sprite(vien.base, vien.mau, () => ell(x, y, 3.4, 3.4, c));
const nui = (x, y, w, h, c, hi) => { poly([[x - w, y], [x, y - h], [x + w, y]], c); line(x - w, y, x, y - h, hi); };
const song = (y, c, hi) => { rect(0, y, 64, 80 - y, c); for (let j = y; j < 68; j += 4) for (let i = (j % 8 ? 2 : 7); i < 62; i += 11) line(i, j, i + 4, j, hi); };

/* ---------- Châu Á ---------- */
the('Thánh Gióng', () => {
  const base = nen(301, [[0, '#4c1438'], [18, '#8c2c38'], [34, '#d8602c'], [50, '#f8b050']], '#ffe8b0', 16);
  toaSang(32, 24, '#a83c34', 16, 18); trang(32, 22, 15, '#ffd870', '#e88038');
  // bụi tre
  for (const [x, ng] of [[5, 2], [11, -1], [55, 1], [60, -2]]) { stroke([x, 66], [x + ng, 34], [x + ng * 3, 6], () => 1.4, '#4c8c34'); for (let y = 14; y < 62; y += 9) line(x + ng - 2, y, x + ng + 2, y, '#1c4c1c'); for (const [a, b] of [[10, 12], [20, 26]]) poly([[x + ng, a], [x + ng + 8, a + 3], [x + ng + 1, a + 4]], '#78b848'); }
  // ngựa sắt phun lửa
  sprite(base, '#14141c', () => { ell(32, 54, 19, 10, '#6c7488'); for (const x of [18, 25, 39, 46]) rect(x, 56, 4, 10, '#545c70'); stroke([44, 52], [52, 44], [52, 36], (t) => 6 - 2 * t, '#6c7488'); ell(55, 36, 6, 5, '#7c849c'); poly([[50, 31], [52, 24], [55, 31]], '#7c849c'); });
  stroke([46, 36], [48, 44], [42, 50], () => 2, '#d83c2c'); mat(55, 34, 1.6, '#ff5020');
  sprite(base, '#8a1c04', () => poly([[59, 37], [63, 33], [61, 39], [63, 43], [58, 40]], '#ffb020'));
  stroke([14, 50], [4, 48], [5, 62], (t) => 3 - 2 * t, '#d83c2c');
  // cậu Gióng cưỡi trên lưng
  sprite(base, '#241430', () => { poly([[20, 34], [38, 34], [40, 50], [18, 50]], '#c8a030'); });
  sprite(base, '#1c0c10', () => { stroke([23, 48], [18, 54], [20, 60], () => 2.6, '#c83c2c'); });
  rect(20, 45, 19, 3, '#8a2418');
  dauNguoi(base, 29, 25, DA, { rx: 9.6, ry: 9.6 }); matNguoi(29, 26, '#2c1c1c', 4.2);
  sprite(base, '#140804', () => { poly([[19, 21], [22, 14], [29, 11], [36, 14], [39, 21], [33, 18], [29, 20], [25, 18]], '#2c2028'); ell(29, 9, 4, 4, '#2c2028'); });
  rect(21, 16, 17, 2, '#e83838');
  // roi sắt giơ cao
  sprite(base, '#08080c', () => stroke([42, 34], [50, 22], [50, 4], (t) => 2.2 - t * .6, '#c8d0e0'));
  sprite(base, '#3a1c10', () => { stroke([35, 38], [42, 40], [43, 32], () => 2.2, DA); ell(43, 32, 2.8, 2.8, DA); });
  lapLanh([[9, 6], [54, 10], [24, 6], [6, 42]], '#ffe870', true);
  xong({ dark: '#2c0810', trim: '#ffe070', edge: '#e87028', plate: '#8c2418', text: '#fff4c8' }, 'Thánh', 'Gióng');
});

the('Mẹ Âu Cơ', () => {
  const base = nen(302, [[0, '#14285c'], [18, '#2c5c94'], [34, '#60a0b8'], [50, '#f8d0a0']], '#f0fcff', 30);
  toaSang(32, 24, '#3c74a0', 24, 14); trang(32, 24, 19, '#fff4d0', '#a8d0c8');
  nui(9, 66, 16, 34, '#2c6c58', '#78c890'); nui(56, 66, 18, 40, '#245848', '#68b880'); may(8, 46, 10, '#e8f8ff', '#ffffff'); may(56, 50, 11, '#e8f8ff', '#ffffff');
  // đôi cánh tiên
  hai((s) => sprite(base, '#2c4c7c', () => { for (let i = 0; i < 4; i++) stroke([32 + s * 8, 38], [32 + s * (22 + i * 2), 20 + i * 8], [32 + s * (29 - i), 18 + i * 10], (t) => 3.4 * (1 - t) + .6, i % 2 ? '#c8ecff' : '#ffffff'); }));
  than(base, { ao: '#e85c70', tay: false });
  sprite(base, '#54102c', () => poly([[25, 48], [39, 48], [45, 63], [19, 63]], '#fbe4ec'));
  toc(base, '#241824', 46); dau(base); mai(base, '#342030');
  // khăn vấn và hoa
  sprite(base, '#3a1c04', () => poly([[21, 18], [24, 11], [40, 11], [43, 18], [32, 15]], VANG)); ell(32, 13, 2.4, 2.4, '#e83848');
  for (const [x, y] of [[22, 15], [42, 15]]) { ell(x, y, 2.6, 2.6, '#ff90a8'); px(x, y, '#fff0a0'); }
  // bọc trứng trên tay
  sprite(base, '#5a3408', () => ell(32, 47, 9, 8, '#fff0c8'));
  for (const [x, y] of [[28, 45], [34, 43], [36, 49], [30, 50], [32, 47]]) { ell(x, y, 2, 2.4, '#ffd880'); px(x - 1, y - 1, '#ffffff'); }
  hai((s) => sprite(base, '#3a1c10', () => { stroke([32 + s * 9, 38], [32 + s * 15, 46], [32 + s * 8, 53], () => 2.2, DA); }));
  lapLanh([[8, 8], [56, 8], [20, 5], [46, 6], [10, 28], [54, 30]], '#fff8c0', true);
  xong({ dark: '#081834', trim: '#fff0a0', edge: '#f8b8c8', plate: '#1c4474', text: '#fff8e8' }, 'Mẹ', 'Âu Cơ');
});

/* ---------- Châu Âu ---------- */
the('Lực Sĩ Hercules', () => {
  const base = nen(303, [[0, '#203060'], [18, '#4c5c94'], [34, '#b87c70'], [50, '#f8c070']], '#fff0d0', 18);
  trang(48, 16, 9, '#fff4c0', '#f0b860'); may(10, 14, 10, '#8c80a8', '#c8b8d8');
  for (const x of [3, 55]) { rect(x, 30, 6, 38, '#e8dcc0'); rect(x + 4, 30, 2, 38, '#b8a880'); rect(x - 1, 27, 8, 3, '#fff4dc'); }
  doi(base, '#98885c', '#d8c890', 62, '#3a2c14');
  // áo da sư tử
  sprite(base, '#3a1c04', () => poly([[18, 20], [46, 20], [52, 44], [56, 64], [44, 58], [32, 62], [20, 58], [8, 64], [12, 44]], '#d89840'));
  than(base, { ao: '#f0b890', dai: '#8a2418', da: '#e8a878', tay: false });
  sprite(base, '#3a1c10', () => poly([[24, 46], [40, 46], [43, 57], [21, 57]], '#a83c24'));
  line(32, 37, 32, 44, '#b87050'); hai((s) => line(32 + s * 2, 40, 32 + s * 7, 39, '#b87050'));
  dauNguoi(base, 32, 26, '#e8a878', { rx: 10, ry: 10 }); matNguoi(32, 27, '#2c1c1c', 4.4);
  sprite(base, '#1c0c04', () => poly([[22, 30], [27, 33], [32, 31], [37, 33], [42, 30], [39, 38], [32, 40], [25, 38]], '#6c3c1c'));
  line(29, 34, 35, 34, '#8a3830');
  // đầu sư tử đội trên trán
  sprite(base, '#3a1c04', () => { for (let a = 3.14; a <= 6.3; a += .35) ell(32 + Math.cos(a) * 12, 19 + Math.sin(a) * 9, 4, 4, '#a8601c'); ell(32, 14, 10, 7, '#e8b050'); hai((s) => poly([[32 + s * 6, 9], [32 + s * 11, 4], [32 + s * 11, 13]], '#e8b050')); });
  hai((s) => { mat(32 + s * 4, 13, 1.4, '#3a1c04'); poly([[32 + s * 5, 18], [32 + s * 7, 24], [32 + s * 3, 19]], '#fff8e8'); }); ell(32, 16, 2, 1.4, '#3a1c04');
  // chuỳ gỗ và tay khoẻ
  sprite(base, '#1c0c04', () => { stroke([50, 52], [54, 34], [53, 18], (t) => 1.6 + 4.2 * t, '#9c6830'); });
  for (const [x, y] of [[50, 20], [56, 24], [52, 29], [55, 15]]) ell(x, y, 1.4, 1.4, '#5c3814');
  sprite(base, '#3a1c10', () => { stroke([41, 39], [50, 40], [51, 48], () => 3.4, '#e8a878'); ell(51, 49, 3.6, 3.6, '#e8a878'); });
  sprite(base, '#3a1c10', () => { stroke([23, 39], [13, 40], [14, 50], () => 3.4, '#e8a878'); ell(14, 51, 3.6, 3.6, '#e8a878'); });
  hai((s) => rect(32 + s * 18 - 3, 46, 6, 2, VANG));
  lapLanh([[12, 24], [57, 10], [18, 6]], '#ffe870', true);
  xong({ dark: '#14142c', trim: '#ffd880', edge: '#c87830', plate: '#5c3448', text: '#fff0d0' }, 'Lực Sĩ', 'Hercules');
});

the('Thần Zeus', () => {
  const base = nen(304, [[0, '#0c1448'], [18, '#28388c'], [34, '#6c70c0'], [50, '#f0c0a0']], '#e8f0ff', 34);
  toaSang(32, 24, '#3c4ca8', 24, 12); toaSang(32, 24, '#f8e090', 12, 21); trang(32, 24, 18, '#fff8d8', '#d8b868');
  may(6, 52, 13, '#f4f4ff', '#ffffff'); may(58, 54, 13, '#f4f4ff', '#ffffff'); may(32, 64, 26, '#dcdcf8', '#ffffff');
  than(base, { choang: '#5c2c94', ao: '#fbf8ff', tay: false });
  sprite(base, '#54486c', () => poly([[24, 47], [40, 47], [46, 62], [18, 62]], '#fbf8ff')); for (const x of [27, 32, 37]) line(x, 50, x + (x - 32), 61, '#c8c0e0');
  stroke([24, 36], [34, 40], [40, 47], () => 1.6, VANG);
  toc(base, '#e8e8f4', 38); dau(base, DA, '#1c5ca0');
  sprite(base, '#3c3c64', () => poly([[21, 30], [27, 32], [32, 31], [37, 32], [43, 30], [44, 40], [39, 39], [37, 46], [33, 42], [32, 48], [28, 42], [25, 45], [24, 38], [20, 40]], '#f4f4ff'));
  line(29, 33, 32, 34, '#8a3830'); line(32, 34, 35, 33, '#8a3830'); hai((s) => line(32 + s * 2, 23, 32 + s * 8, 21, '#8884a8'));
  // vòng nguyệt quế
  for (let a = 3.4; a <= 6.05; a += .24) { const x = 32 + Math.cos(a) * 11.5, y = 24 + Math.sin(a) * 10.5; ell(x, y, 2.2, 1.4, '#ffd840'); px(x, y - 1, '#fff8c0'); }
  // tia sét trong tay
  sprite(base, '#3a1c10', () => { stroke([41, 39], [49, 38], [50, 30], () => 2.4, DA); ell(50, 29, 3, 3, DA); });
  sprite(base, '#1c2870', () => poly([[57, 2], [46, 24], [52, 24], [45, 44], [61, 18], [54, 18], [62, 2]], '#fff060'));
  line(58, 4, 49, 22, '#ffffff'); line(52, 26, 48, 38, '#ffffff');
  sprite(base, '#3a1c10', () => ell(50, 29, 3, 3, DA));
  sprite(base, '#3a1c10', () => { stroke([23, 39], [15, 42], [13, 48], () => 2.4, DA); });
  // đại bàng
  sprite(base, '#2a1404', () => { ell(12, 46, 5, 6, '#8c5820'); poly([[9, 44], [2, 34], [10, 39], [14, 42]], '#a86c28'); ell(13, 39, 3.4, 3.2, '#fff4dc'); });
  mat(14, 38, 1.2); poly([[16, 39], [20, 40], [16, 42]], VANG);
  lapLanh([[8, 8], [20, 4], [40, 4], [6, 22], [58, 40], [24, 8]], '#fff8b0', true);
  xong({ dark: '#040834', trim: '#ffe878', edge: '#e8b030', plate: '#24308c', text: '#fff8d0' }, 'Thần', 'Zeus');
});

/* ---------- Châu Phi ---------- */
const thap = (x, y, r) => { poly([[x - r, y], [x, y - r], [x, y]], '#f0c468'); poly([[x, y - r], [x + r, y], [x, y]], '#b88038'); };
const khanSoc = (base, a, b) => sprite(base, '#1c0c08', () => { const p = [[20, 24], [23, 13], [41, 13], [44, 24], [50, 42], [42, 42], [40, 26], [24, 26], [22, 42], [14, 42]]; poly(p, a); for (let y = 16; y < 42; y += 4) hai((s) => line(32 + s * 9, y, 32 + s * 17, y + 2, b)); });

the('Nữ Thần Isis', () => {
  const base = nen(305, [[0, '#082c48'], [18, '#146474'], [34, '#48a090'], [50, '#f8c878']], '#e0fff0', 24);
  trang(32, 20, 13, '#fff0b0', '#c8b060');
  thap(9, 54, 14); thap(58, 54, 11); song(54, '#1c6488', '#80d0e0');
  // đôi cánh chim cắt xoè rộng
  hai((s) => sprite(base, '#04202c', () => { for (let i = 0; i < 6; i++) stroke([32 + s * 8, 39], [32 + s * 22, 30 + i * 4], [32 + s * (30 - i * 1.5), 24 + i * 7], (t) => 2.8 * (1 - t * .6), ['#28c8b0', '#2870c8', VANG][i % 3]); }));
  than(base, { ao: '#fbf4e4', da: DA_NAU, tay: false });
  sprite(base, '#3a2c14', () => poly([[24, 48], [40, 48], [42, 63], [22, 63]], '#fbf4e4')); for (const x of [28, 32, 36]) line(x, 50, x, 61, '#d8c8a0');
  sprite(base, '#2a1404', () => poly([[23, 35], [41, 35], [37, 42], [32, 44], [27, 42]], VANG)); for (const x of [27, 30, 33, 36]) px(x, 40, '#2870c8');
  khanSoc(base, '#182048', '#3c58a8'); dau(base, DA_NAU, '#2c1c0c'); hai((s) => line(32 + s * 6, 27, 32 + s * 10, 26, '#181018'));
  sprite(base, '#3a1c04', () => rect(22, 16, 21, 3, VANG));
  // sừng bò ôm đĩa mặt trời
  sprite(base, '#3a1c04', () => hai((s) => stroke([32 + s * 3, 15], [32 + s * 13, 13], [32 + s * 9, 2], (t) => 2.4 - 1.6 * t, VANG)));
  sprite(base, '#4a0808', () => ell(32, 8, 5.4, 5.4, '#e85030')); px(30, 6, '#ffd0a0');
  hai((s) => sprite(base, '#3a1c10', () => { stroke([32 + s * 9, 39], [32 + s * 14, 46], [32 + s * 6, 50], () => 2.2, DA_NAU); }));
  // chìa khoá sự sống
  sprite(base, '#3a1c04', () => { ell(32, 47, 3.4, 3.8, VANG); rect(31, 50, 3, 10, VANG); rect(27, 51, 11, 3, VANG); }); ell(32, 47, 1.4, 1.8, '#146474');
  lapLanh([[10, 10], [54, 10], [18, 4], [48, 4], [6, 60]], '#b8fff0', true);
  xong({ dark: '#041c24', trim: '#ffe080', edge: '#30b8a0', plate: '#14505c', text: '#f8fff0' }, 'Nữ Thần', 'Isis');
});

the('Thần Mặt Trời Ra', () => {
  const base = nen(306, [[0, '#380828'], [18, '#8c1c24'], [34, '#e06820'], [50, '#ffc050']], '#fff0c0', 20);
  toaSang(32, 20, '#b83820', 24, 14); toaSang(32, 20, '#ffd050', 12, 20);
  sprite(base, '#6a1c04', () => ell(32, 20, 21, 20, '#ffb828')); ell(32, 20, 17, 16, '#ffe060'); ell(32, 20, 13, 12, '#fff4a8');
  thap(7, 58, 15); thap(60, 58, 13);
  than(base, { ao: '#fbf4e4', da: DA_NAU, tay: false });
  sprite(base, '#2a1404', () => poly([[22, 35], [42, 35], [38, 43], [32, 45], [26, 43]], VANG)); for (const x of [26, 29, 32, 35, 38]) px(x, 40, x % 2 ? '#2870c8' : '#e83838');
  sprite(base, '#3a2c14', () => poly([[25, 49], [39, 49], [41, 57], [23, 57]], VANG)); line(32, 50, 32, 56, '#a86818');
  khanSoc(base, VANG, '#2860a8');
  // đầu chim ưng
  sprite(base, '#1c0c04', () => { ell(32, 27, 10, 10, '#e8a860'); });
  ell(32, 32, 7, 5, '#fff0d8');
  hai((s) => { ell(32 + s * 4.6, 25, 3, 2.8, '#ffffff'); mat(32 + s * 4.6, 25, 2, '#c83808'); line(32 + s * 2, 21, 32 + s * 9, 22, '#241008'); line(32 + s * 6, 28, 32 + s * 7, 34, '#241008'); });
  sprite(base, '#1c0c04', () => poly([[28, 28], [36, 28], [34, 33], [32, 37], [30, 33]], '#ffd048')); line(32, 33, 32, 36, '#3a2408');
  // đĩa mặt trời có rắn thiêng
  sprite(base, '#4a0808', () => ell(32, 9, 7, 6.4, '#e83820')); ell(30, 7, 2.6, 2, '#ff9860');
  sprite(base, '#082c14', () => stroke([25, 15], [24, 5], [32, 15], () => 1.4, '#38c870'));
  hai((s) => sprite(base, '#3a1c10', () => { stroke([32 + s * 9, 38], [32 + s * 16, 42], [32 + s * 17, 48], () => 2.2, DA_NAU); ell(32 + s * 17, 49, 2.8, 2.8, DA_NAU); rect(32 + s * 15 - 2, 43, 5, 2, VANG); }));
  sprite(base, '#2a1404', () => { rect(48, 24, 2, 40, VANG); poly([[45, 21], [50, 18], [50, 26]], VANG); });
  sprite(base, '#2a1404', () => { ell(15, 46, 3, 3.4, '#40e0d0'); rect(14, 49, 3, 10, '#40e0d0'); rect(11, 50, 9, 2, '#40e0d0'); }); ell(15, 46, 1, 1.4, '#c85028');
  sprite(base, '#3a1c10', () => ell(49, 49, 2.8, 2.8, DA_NAU));
  lapLanh([[6, 6], [57, 6], [8, 30], [56, 32], [20, 64], [46, 64]], '#ffffff', true);
  xong({ dark: '#1c0414', trim: '#fff0a0', edge: '#ffb030', plate: '#8c2014', text: '#fff8d0' }, 'Thần', 'Ra');
});

/* ---------- Châu Mỹ ---------- */
the('Thần Mặt Trời Inti', () => {
  const base = nen(307, [[0, '#1c2474'], [18, '#4854b0'], [34, '#e8905c'], [50, '#ffd878']], '#fff0d0', 16);
  nui(8, 62, 18, 30, '#5c4870', '#9888b0'); nui(58, 62, 20, 36, '#4c3c64', '#8878a0');
  // mặt trời vàng có tia ngay và tia lượn
  for (let k = 0; k < 16; k++) { const a = k * Math.PI / 8, x = 32 + Math.cos(a) * 29, y = 30 + Math.sin(a) * 27; sprite(base, '#8a3c04', () => { if (k % 2) stroke([32 + Math.cos(a) * 17, 30 + Math.sin(a) * 17], [32 + Math.cos(a + .25) * 23, 30 + Math.sin(a + .25) * 22], [x, y], (t) => 2.4 * (1 - t) + .4, '#ff8820'); else poly([[32 + Math.cos(a - .18) * 17, 30 + Math.sin(a - .18) * 17], [x, y], [32 + Math.cos(a + .18) * 17, 30 + Math.sin(a + .18) * 17]], '#ffc828'); }); }
  sprite(base, '#8a3c04', () => ell(32, 30, 19, 19, '#ffc828'));
  for (let a = 0; a < 6.28; a += .39) px(32 + Math.cos(a) * 17, 30 + Math.sin(a) * 17, '#c87808');
  ell(32, 30, 15, 15, '#ffe060'); ell(27, 23, 4, 2.6, '#fff8c0');
  // gương mặt cười
  hai((s) => { ell(32 + s * 6, 28, 3.6, 2.8, '#ffffff'); mat(32 + s * 6, 28, 2, '#5c2808'); line(32 + s * 3, 23, 32 + s * 10, 22, '#a85808'); ell(32 + s * 10, 34, 2.4, 1.8, '#ff9860'); });
  line(32, 28, 31, 34, '#c87808'); line(31, 34, 33, 34, '#c87808');
  sprite(base, '#6a1c04', () => poly([[25, 37], [39, 37], [36, 41], [28, 41]], '#c83818')); line(27, 38, 37, 38, '#ffffff');
  // mũ lông đỏ lam
  for (let i = -3; i <= 3; i++) sprite(base, '#2a0810', () => stroke([32 + i * 3, 15], [32 + i * 5.5, 9], [32 + i * 7, 4 + Math.abs(i) * 1.5], (t) => 2.2 - t, ['#e83848', '#28b8a0'][Math.abs(i) % 2]));
  sprite(base, '#3a1c04', () => rect(20, 13, 25, 4, VANG)); for (let x = 22; x < 44; x += 4) px(x, 15, '#e83848');
  // ruộng bậc thang trồng ngô
  for (let i = 0; i < 4; i++) { const y = 52 + i * 4; rect(0, y, 64, 4, i % 2 ? '#48843c' : '#60a048'); line(0, y, 63, y, '#c8b068'); }
  for (const x of [7, 16, 48, 57]) { line(x, 64, x, 52, '#2c6c28'); ell(x, 54, 2, 3.4, '#ffd840'); line(x, 58, x - 4, 54, '#78b848'); line(x, 60, x + 4, 56, '#78b848'); }
  lapLanh([[6, 8], [57, 8], [8, 42], [56, 44]], '#ffffff', true);
  xong({ dark: '#140c3c', trim: '#ffe870', edge: '#f89828', plate: '#8c3c18', text: '#fff8c8' }, 'Thần', 'Inti');
});

the('Thần Viracocha', () => {
  const base = nen(308, [[0, '#080828'], [18, '#1c1860'], [34, '#48388c'], [50, '#a870b0']], '#e8e0ff', 46);
  toaSang(32, 24, '#2c2474', 24, 14); toaSang(32, 24, '#f8d070', 8, 22); trang(32, 24, 19, '#ffe8a0', '#a878a8');
  nui(7, 58, 15, 22, '#342c60', '#8078b8'); nui(58, 58, 16, 26, '#2c2454', '#7068a8');
  song(56, '#1c3c84', '#88c8f0');
  than(base, { choang: '#187868', ao: '#c83c48', da: DA_NAU, tay: false });
  for (let x = 14; x < 52; x += 6) poly([[x, 61], [x + 3, 57], [x + 6, 61]], VANG);
  sprite(base, '#3a1c04', () => poly([[24, 48], [40, 48], [43, 58], [21, 58]], '#e8a830')); for (let x = 25; x < 40; x += 4) rect(x, 52, 2, 2, '#187868');
  toc(base, '#181420', 40); dau(base, DA_NAU, '#2c1c0c'); mai(base, '#282030');
  // vương miện bậc thang và đĩa vàng hai tai
  sprite(base, '#3a1c04', () => { rect(21, 15, 23, 5, VANG); rect(24, 10, 17, 5, VANG); rect(28, 5, 9, 5, VANG); });
  for (const [x, y] of [[24, 17], [31, 17], [38, 17], [28, 12], [35, 12]]) rect(x, y, 3, 2, '#e83848');
  ell(32, 7, 2.2, 2.2, '#60d8ff'); hai((s) => { sprite(base, '#3a1c04', () => ell(32 + s * 13, 28, 3.6, 3.6, VANG)); ell(32 + s * 13, 28, 1.4, 1.4, '#187868'); });
  // nước mắt thành mưa, hai cây gậy sét
  hai((s) => { line(32 + s * 5, 31, 32 + s * 5, 34, '#80d8ff'); });
  hai((s) => { sprite(base, '#3a1c04', () => { line(32 + s * 19, 22, 32 + s * 19, 60, VANG); line(32 + s * 19 + 1, 22, 32 + s * 19 + 1, 60, '#c88818'); poly([[32 + s * 19, 12], [32 + s * 24, 18], [32 + s * 19, 24], [32 + s * 14, 18]], '#ffe060'); }); ell(32 + s * 19, 18, 2, 2, '#60d8ff'); });
  hai((s) => sprite(base, '#3a1c10', () => { stroke([32 + s * 9, 38], [32 + s * 14, 44], [32 + s * 19, 42], () => 2.2, DA_NAU); ell(32 + s * 19, 42, 3, 3, DA_NAU); }));
  lapLanh([[9, 6], [55, 6], [18, 3], [46, 3], [4, 34], [60, 36], [16, 62], [48, 64]], '#fff0a0', true);
  xong({ dark: '#040418', trim: '#ffe070', edge: '#c890e8', plate: '#2c2068', text: '#fff6d0' }, 'Thần', 'Viracocha');
});

/* ---------- Châu Đại Dương ---------- */
const duongXi = (x, y, s, c, g) => { stroke([x, y], [x + s * 4, y - 16], [x + s * 14, y - 18], (t) => 1.4 - t * .6, c); for (let i = 2; i < 12; i += 2) { line(x + s * i, y - 8 - i * .8, x + s * (i + 2), y - 4 - i * .8, g); line(x + s * i, y - 8 - i * .8, x + s * i - s, y - 14 - i * .8, g); } };

the('Thần Rừng Tāne', () => {
  const base = nen(309, [[0, '#062c2c'], [18, '#0c5848'], [34, '#3c9868'], [50, '#d8f0a0']], '#e8ffd0', 14);
  trang(32, 16, 14, '#fffbd0', '#78c878');
  for (const [x, w] of [[3, 6], [55, 6]]) { rect(x, 2, w, 66, '#4c3018'); rect(x, 2, 2, 66, '#7c5430'); }
  for (let i = 0; i < 46; i++) { const x = 2 + rnd() * 60, y = 2 + rnd() * 8; ell(x, y, 4, 2.4, i % 2 ? '#1c7c44' : '#105c34'); }
  duongXi(6, 62, 1, '#105c34', '#48b060'); duongXi(58, 62, -1, '#105c34', '#48b060');
  doi(base, '#2c5c28', '#90c858', 62, '#08200c');
  than(base, { ao: DA_NAU, dai: '#8a2418', da: DA_NAU, tay: false });
  sprite(base, '#14200c', () => poly([[22, 46], [42, 46], [46, 58], [40, 54], [36, 59], [32, 54], [28, 59], [24, 54], [18, 58]], '#48a048'));
  line(32, 37, 32, 44, '#8c5434');
  toc(base, '#181410', 34); dau(base, DA_NAU, '#2c1c0c');
  // hoa văn cằm và vòng ngọc xanh
  line(29, 34, 29, 36, '#2c4c48'); line(35, 34, 35, 36, '#2c4c48'); line(30, 36, 34, 36, '#2c4c48');
  line(27, 35, 32, 41, '#d8c090'); line(37, 35, 32, 41, '#d8c090'); sprite(base, '#082c1c', () => ell(32, 42, 2.6, 3.4, '#48d890'));
  // mũ lá và lông chim
  sprite(base, '#08200c', () => { for (const [a, b] of [[-11, 13], [-7, 7], [0, 4], [7, 7], [11, 13]]) poly([[32 + a * .5, 19], [32 + a * 1.4, b], [32 + a * .5 + 5, 18]], '#58b848'); rect(22, 17, 21, 3, '#8a5424'); });
  for (const s of [-1, 1]) sprite(base, '#181410', () => stroke([32 + s * 6, 17], [32 + s * 12, 6], [32 + s * 17, 8], (t) => 2 - 1.2 * t, (t) => (t > .7 ? '#ffffff' : '#241c2c')));
  // hai tay đẩy trời lên
  hai((s) => sprite(base, '#3a1c10', () => { stroke([32 + s * 9, 38], [32 + s * 21, 34], [32 + s * 18, 16], () => 2.6, DA_NAU); ell(32 + s * 18, 14, 3.4, 2.6, DA_NAU); rect(32 + s * 19 - 2, 28, 5, 2, '#48d890'); }));
  // chim nhỏ đậu trên vai
  sprite(base, '#08142c', () => { ell(45, 36, 3.4, 3, '#38a8d8'); poly([[47, 36], [52, 33], [49, 38]], '#2878b8'); }); mat(44, 35, 1); poly([[42, 36], [39, 37], [42, 38]], '#ffd040');
  lapLanh([[14, 24], [50, 24], [12, 46], [53, 50], [32, 64]], '#e8ff90', true);
  xong({ dark: '#041c14', trim: '#d8f890', edge: '#48b060', plate: '#14482c', text: '#f4ffe0' }, 'Thần Rừng', 'Tāne');
});

the('Cha Trời Ranginui', () => {
  const base = nen(310, [[0, '#04041c'], [18, '#0c1448'], [34, '#242c7c'], [50, '#4858a8']], '#c8d8ff', 70);
  // dải ngân hà
  for (let i = 0; i < 130; i++) { const t = rnd(), x = 4 + t * 56, y = 48 - t * 40 + (rnd() - .5) * 10; px(x, y, ['#a880e0', '#60c8f8', '#ffffff'][i % 3]); }
  toaSang(32, 24, '#1c2064', 16, 20); trang(32, 24, 18, '#8c98e0', '#384890');
  may(9, 50, 12, '#5868b0', '#a8b8f0'); may(56, 50, 12, '#5868b0', '#a8b8f0');
  // đất mẹ phía dưới
  sprite(base, '#08200c', () => ell(32, 80, 36, 20, '#3c8c48')); for (const x of [8, 18, 46, 56]) { line(x, 64, x, 60, '#4a2c14'); ell(x, 59, 3, 3, '#68b858'); }
  // áo choàng đầy sao
  sprite(base, '#000018', () => poly([[22, 34], [42, 34], [52, 44], [60, 60], [46, 56], [38, 62], [32, 56], [26, 62], [18, 56], [4, 60], [12, 44]], '#181c5c'));
  for (const [x, y] of [[15, 50], [22, 44], [20, 54], [28, 52], [37, 49], [43, 53], [49, 47], [54, 55], [32, 42]]) { px(x, y, '#ffffff'); px(x - 1, y, '#80a8ff'); px(x + 1, y, '#80a8ff'); px(x, y - 1, '#80a8ff'); px(x, y + 1, '#80a8ff'); }
  line(15, 50, 22, 44, '#6878c8'); line(22, 44, 32, 42, '#6878c8'); line(37, 49, 43, 53, '#6878c8'); line(43, 53, 49, 47, '#6878c8');
  toc(base, '#c8d0f8', 42); dau(base, '#c8a890', '#2838a0');
  sprite(base, '#38407c', () => poly([[22, 30], [28, 32], [32, 31], [36, 32], [42, 30], [42, 38], [38, 37], [36, 43], [32, 39], [28, 43], [26, 37], [22, 38]], '#e8ecff'));
  line(29, 33, 35, 33, '#8a4858');
  // mưa nhớ thương
  hai((s) => { line(32 + s * 5, 31, 32 + s * 5, 34, '#90e0ff'); });
  for (const [x, y] of [[7, 56], [12, 62], [52, 62], [58, 57], [24, 66], [42, 66]]) line(x, y, x - 1, y + 3, '#90d8ff');
  // vành trăng sao trên đầu
  sprite(base, '#3a2c04', () => stroke([20, 17], [32, 7], [44, 17], () => 1.6, VANG));
  for (const [x, y, r] of [[21, 15, 2], [26, 9, 2.4], [32, 6, 3.4], [38, 9, 2.4], [43, 15, 2]]) { den(x, y, '#fff4a0', { base, mau: '#3a2c04' }); px(x, y, '#ffffff'); }
  // hai tay nâng mặt trời và mặt trăng
  hai((s) => sprite(base, '#2a1c30', () => { stroke([32 + s * 9, 38], [32 + s * 18, 42], [32 + s * 21, 32], () => 2.4, '#c8a890'); ell(32 + s * 21, 31, 3, 2.4, '#c8a890'); }));
  sprite(base, '#6a2c04', () => ell(11, 22, 6, 6, '#ffc828')); ell(10, 21, 3, 3, '#fff4a8');
  sprite(base, '#28306c', () => ell(53, 22, 6, 6, '#e8f0ff')); ell(56, 20, 4.4, 4.4, '#242c7c');
  lapLanh([[8, 8], [56, 8], [16, 34], [50, 34], [6, 40], [59, 42], [20, 4], [46, 4]], '#ffffff', true);
  xong({ dark: '#000010', trim: '#c8d8ff', edge: '#8870e0', plate: '#141850', text: '#f4f8ff' }, 'Cha Trời', 'Ranginui');
});
