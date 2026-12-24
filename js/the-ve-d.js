// 30 thẻ châu Đại Dương.
import { W, L, rnd, px, rect, paint, ell, poly, line, stroke, checker, sprite, sparkle, nen, trang, doi, coDai, hoa, mat, maHong, lapLanh, xong, may, toaSang, dauNguoi, matNguoi, frame, chuViet, GLYPH, the } from './the-but.js';

GLYPH.W = ['10001','10001','10101','11011','10001'];

// cảnh châu Đại Dương: biển, đáy san hô, bạch đàn, đá đỏ, đảo dừa, núi lửa
const day = (hat, c) => nen(hat, [[0,c[0]],[18,c[1]],[34,c[2]],[50,c[3]]], '#d8ffff', 8);
const tiaNuoc = (c) => { for (const x of [10, 24, 44, 56]) poly([[x - 2, 0],[x + 3, 0],[x - 6, 52],[x - 13, 52]], (i, j) => checker(i, j) && (i + j) % 4 === 0 ? c : null); };
const bot = (ds) => { for (const [x, y, r = 1.6] of ds) { ell(x, y, r, r, '#c8f4ff'); px(x - 1, y - 1, '#ffffff'); } };
const rong = (x, h, c = '#2c9868') => { for (let y = 0; y < h; y++) { const d = Math.sin(y / 3 + x) * 2; rect(x + d, 66 - y, 2, 1, c); if (y % 5 === 2) rect(x + d + (y % 2 ? 2 : -2), 66 - y, 2, 2, c); } };
const sanHo = (x, y, c) => sprite(L, '#4a1028', () => { line(x, y, x, y - 9, c); line(x + 1, y, x + 1, y - 9, c); line(x, y - 3, x - 4, y - 7, c); line(x + 1, y - 5, x + 5, y - 9, c); rect(x - 5, y - 9, 2, 3, c); rect(x + 4, y - 11, 2, 3, c); rect(x, y - 11, 2, 2, c); });
const dua = (x, y, h, s = 1) => { stroke([x, y], [x + s * 3, y - h / 2], [x + s * 6, y - h], (t) => 2.2 - t, '#7c5030'); for (const [dx, dy] of [[-11,3],[-8,-5],[1,-7],[9,-4],[11,4]]) sprite(L, '#0c2c14', () => stroke([x + s * 6, y - h], [x + s * 6 + dx * .5, y - h + dy - 4], [x + s * 6 + dx, y - h + dy], (t) => 2.4 * (1 - t) + .4, '#2c9448')); ell(x + s * 6, y - h + 2, 2, 2, '#8c5c24'); };
const bachDan = (x, y, h) => { rect(x - 2, y - h, 4, h, '#c8b898'); rect(x - 2, y - h, 1, h, '#f0e4cc'); for (let j = 3; j < h; j += 7) rect(x, y - h + j, 2, 2, '#8c7860'); for (const [dx, dy] of [[-6,0],[5,-2],[0,-6],[-3,5],[7,6]]) { ell(x + dx, y - h + dy, 6, 3.4, '#4c8c6c'); line(x + dx - 3, y - h + dy - 1, x + dx + 2, y - h + dy - 2, '#90c8a0'); } };
const daDo = (y) => { poly([[0,y],[8,y - 12],[14,y - 15],[34,y - 16],[44,y - 12],[52,y]], '#b84828'); line(8, y - 12, 14, y - 15, '#f89058'); line(14, y - 15, 34, y - 16, '#f89058'); for (const x of [14,20,27,33,40]) line(x, y - 13, x - 1, y - 2, '#8c2c20'); };
const chuGiua = (k, ten) => { frame(k, [], []); chuViet(ten, 79, k.text, k.dark); };

/* ---------- 1 sao ---------- */
the('Chuột Túi', () => {
  const base = nen(563, [[0,'#4c90e0'],[18,'#80b8ec'],[34,'#c0dcf0'],[46,'#ffd8a0']], '#ffffff', 6);
  may(48, 11, 9, '#ffffff', '#ffffff'); trang(11, 17, 6, '#fff098', '#b8d8f0');
  daDo(56);
  doi(base, '#d07838', '#f8b060', 59, '#4a1c08');
  sprite(base, '#3a1808', () => stroke([38,58], [58,66], [61,46], (t) => 4.6 - 3 * t, '#c87840'));
  for (const s of [-1, 1]) sprite(base, '#3a1808', () => { ell(32+s*10, 54, 7, 9, '#d88c48'); ell(32+s*13, 63, 8, 3, '#d88c48'); });
  sprite(base, '#3a1808', () => ell(31, 46, 11, 15, '#e09850'));
  ell(31, 51, 7.4, 9, '#f8d8a8'); line(24, 49, 38, 49, '#a8602c'); line(25, 50, 37, 50, '#a8602c');
  // con nhỏ trong túi
  for (const s of [-1, 1]) sprite(base, '#3a1808', () => poly([[31+s*1,45],[31+s*5,37],[31+s*6,47]], '#e8a860'));
  sprite(base, '#3a1808', () => ell(31, 48, 5.4, 4.4, '#e8a860')); mat(29, 47, 1.4); mat(33, 47, 1.4); px(31, 50, '#3a1808');
  line(25, 52, 37, 52, '#a8602c');
  for (const s of [-1, 1]) sprite(base, '#3a1808', () => stroke([31+s*9,37], [31+s*13,45], [31+s*7,49], () => 1.8, '#e09850'));
  for (const s of [-1, 1]) sprite(base, '#3a1808', () => { poly([[31+s*3,16],[31+s*9,1],[31+s*13,5],[31+s*10,22]], '#e09850'); poly([[31+s*6,16],[31+s*9,6],[31+s*10,7],[31+s*9,18]], '#f0a8a0'); });
  sprite(base, '#3a1808', () => { ell(31, 24, 10.4, 10, '#e8a058'); });
  ell(31, 30, 6, 4.4, '#f8d8a8');
  for (const s of [-1, 1]) { mat(31+s*5, 23, 2.3); maHong(31+s*8, 28); }
  ell(31, 28, 2.4, 1.6, '#3a1808'); line(31, 30, 31, 31, '#3a1808'); line(29, 32, 31, 31, '#3a1808'); line(31, 31, 33, 32, '#3a1808');
  coDai('#a89838', [[7,63],[12,66],[52,65],[58,63]]);
  lapLanh([[22,8],[55,30]], '#ffffff', true);
  xong({ dark: '#3c1808', trim: '#ffe0a8', edge: '#e88848', plate: '#8c3c24', text: '#fff4e0' }, 'Chuột', 'Túi');
});

the('Gấu Koala', () => {
  const base = nen(569, [[0,'#90d8e8'],[18,'#b8e8e0'],[34,'#d8f0d0'],[48,'#f8f0c0']], '#ffffff', 10);
  trang(50, 16, 8, '#fffbd0', '#e0f0d0'); may(14, 11, 8, '#ffffff', '#ffffff');
  doi(base, '#58a068', '#a8d880', 62, '#1c4424');
  sprite(base, '#3a2414', () => { rect(37, 0, 13, 70, '#d0b890'); rect(37, 0, 3, 70, '#f0dcb8'); rect(46, 0, 4, 70, '#a88c68'); });
  for (const y of [6, 24, 52, 62]) rect(43, y, 4, 3, '#8c7050');
  for (const [x, y, s] of [[50,10,1],[56,18,1],[37,6,-1],[52,34,1]]) sprite(base, '#143c28', () => { poly([[x, y],[x + s * 9, y - 3],[x + s * 13, y + 3],[x + s * 6, y + 4]], '#48986c'); });
  sprite(base, '#2c2c38', () => { ell(28, 50, 14, 13, '#a0a4b4'); });
  ell(29, 52, 8, 9, '#e8e8f0');
  sprite(base, '#2c2c38', () => stroke([20,43], [32,38], [44,45], () => 4, '#b0b4c4')); for (const d of [-2,1,4]) line(44, 44 + d, 47, 44 + d, '#3c3c48');
  sprite(base, '#2c2c38', () => stroke([20,57], [30,64], [43,58], () => 4.4, '#b0b4c4')); for (const d of [-2,1,4]) line(43, 57 + d, 46, 57 + d, '#3c3c48');
  for (const s of [-1, 1]) sprite(base, '#2c2c38', () => { ell(27+s*15, 19, 8.4, 8.4, '#a8acbc'); ell(27+s*15, 20, 5, 5, '#f8e0e8'); });
  for (let i = 0; i < 10; i++) { const s = i % 2 ? 1 : -1; px(27 + s * (17 + i % 4), 18 + i % 5, '#ffffff'); }
  sprite(base, '#2c2c38', () => ell(27, 28, 14, 12, '#b8bccc'));
  for (const s of [-1, 1]) { mat(27+s*7, 26, 2.3); maHong(27+s*9, 32); }
  ell(27, 30, 4, 5.4, '#34303c'); ell(26, 28, 1.4, 1.6, '#8c889c'); line(24, 37, 27, 38, '#4c4858'); line(27, 38, 30, 37, '#4c4858');
  sprite(base, '#143c14', () => { poly([[14,40],[6,34],[5,40],[11,44]], '#58b858'); line(8, 37, 16, 43, '#2c7c38'); });
  hoa([[9,62],[16,66],[56,61]], '#ffffff', '#ffc020');
  lapLanh([[9,26],[57,44]], '#ffffff', true);
  xong({ dark: '#0c3834', trim: '#f8f4c0', edge: '#68b090', plate: '#2c6860', text: '#f8fff4' }, 'Gấu', 'Koala');
});

the('Chim Kiwi', () => {
  const base = nen(571, [[0,'#0c1c38'],[18,'#143454'],[34,'#205460'],[50,'#347860']], '#e8fff0', 34);
  trang(47, 17, 9, '#f8f8c8', '#2c6064');
  for (const [x, y] of [[0,14],[0,34],[64,42]]) { const s = x ? -1 : 1; line(x, y + 26, x + s * 8, y, '#2c7448'); line(x, y + 26, x + s * 9, y + 1, '#2c7448'); for (let k = 2; k < 14; k += 3) { const px0 = x + s * (8 - k * .4), py = y + k; line(px0, py, px0 + s * 7, py - 2, '#48a060'); line(px0, py, px0 - s * 6, py - 3, '#48a060'); } }
  doi(base, '#3c5430', '#78a050', 60, '#0c1808');
  for (const x of [26, 38]) sprite(base, '#3a1c08', () => { rect(x - 2, 52, 3, 10, '#e8a860'); for (const d of [-4,0,3]) line(x, 62, x + d, 65, '#e8a860'); });
  sprite(base, '#1c0c04', () => { ell(35, 42, 17, 15, '#8c5c34'); });
  for (let i = 0; i < 110; i++) { const x = 20 + rnd() * 31, y = 29 + rnd() * 27; if (((x - 35) / 16) ** 2 + ((y - 42) / 14) ** 2 < 1) line(x, y, x - 1, y + 2, i % 2 ? '#c89058' : '#5c3418'); }
  sprite(base, '#1c0c04', () => ell(24, 29, 10, 9, '#a87040'));
  ell(23, 31, 6, 5, '#d8a870');
  sprite(base, '#3a2408', () => stroke([17,31], [8,38], [7,55], (t) => 2.2 - 1.1 * t, '#f8d8a0'));
  mat(22, 26, 2.2); maHong(27, 32); line(13, 29, 18, 30, '#f8e8c8'); line(14, 34, 18, 32, '#f8e8c8');
  for (const [x, y, c] of [[11,62,'#ff7858'],[55,60,'#ffd048']]) { sprite(base, '#5a1c08', () => { ell(x, y, 3, 2.4, c); }); rect(x - 1, y + 2, 2, 3, '#f8e8c8'); }
  coDai('#68a048', [[17,66],[46,65],[59,66]]);
  lapLanh([[10,9],[28,6],[56,34]], '#e8ffd0', true);
  xong({ dark: '#06101c', trim: '#f8e8b0', edge: '#78a860', plate: '#2c4430', text: '#f8ffe8' }, 'Chim', 'Kiwi');
});

the('Thú Mỏ Vịt', () => {
  const base = nen(577, [[0,'#ffb890'],[14,'#ffd0a0'],[28,'#f0e8c0'],[40,'#c0e8d8']], '#ffffff', 8);
  trang(46, 20, 9, '#fff4b0', '#ffd898');
  for (const [x, y] of [[4,38],[9,32],[14,42],[57,36],[61,30]]) { line(x, 46, x, y, '#588c3c'); ell(x, y - 2, 2, 4, '#88b848'); }
  rect(2, 42, 60, 26, '#38909c'); for (let y = 44; y < 68; y += 3) for (let x = 3; x < 58; x += 9) rect(x + (y % 2) * 4, y, 4, 1, '#80c8c0');
  sprite(base, '#1c0c04', () => { ell(50, 52, 10, 5.4, '#6c4024'); }); for (let x = 46; x < 58; x += 3) line(x, 49, x + 2, 55, '#8c5c38');
  sprite(base, '#1c0c04', () => ell(32, 46, 17, 14, '#8c5830'));
  ell(32, 50, 10, 10, '#d8a870');
  sprite(base, '#1c0c04', () => ell(32, 27, 13, 11, '#9c6438'));
  for (const s of [-1, 1]) { ell(32+s*7, 24, 3.4, 3.4, '#d8a870'); mat(32+s*7, 24, 2.3); maHong(32+s*10, 30); }
  sprite(base, '#0c141c', () => { ell(32, 34, 11, 5.4, '#54607c'); });
  ell(32, 32, 8, 2.4, '#7c8cac'); px(29, 31, '#14182c'); px(35, 31, '#14182c'); line(24, 36, 32, 37, '#2c3448'); line(32, 37, 40, 36, '#2c3448');
  for (const s of [-1, 1]) sprite(base, '#2c1408', () => { poly([[32+s*13,47],[32+s*25,48],[32+s*27,55],[32+s*23,53],[32+s*22,58],[32+s*18,54],[32+s*13,56]], '#d88848'); });
  sprite(base, '#145058', () => { for (const [x, y, r] of [[10,62,8],[25,65,10],[44,63,12],[57,66,7]]) ell(x, y, r, r * .3, '#a8e0d8'); });
  sprite(base, '#5a1c3c', () => { for (let k = 0; k < 5; k++) { const a = k * 1.256; ell(10 + Math.cos(a) * 3, 54 + Math.sin(a) * 2.4, 2.4, 2, '#ff90b8'); } }); ell(10, 54, 1.6, 1.4, '#ffe060');
  bot([[20,58],[46,57,1.2],[53,44,1.2]]);
  lapLanh([[9,12],[30,8],[57,10]], '#ffffff', true);
  xong({ dark: '#2c1408', trim: '#ffe8b8', edge: '#d88858', plate: '#2c646c', text: '#fff8ec' }, 'Thú', 'Mỏ Vịt');
});

the('Chó Dingo', () => {
  const base = nen(587, [[0,'#541c6c'],[16,'#a83878'],[32,'#f86858'],[46,'#ffc060']], '#ffe8d0', 16);
  trang(32, 34, 17, '#ffe468', '#ff9858');
  daDo(56); bachDan(58, 58, 24);
  doi(base, '#a84428', '#e87840', 59, '#2c0c04');
  sprite(base, '#3a1404', () => stroke([40,56], [60,54], [53,36], (t) => 2.4 + 3 * Math.sin(Math.PI * Math.min(1, t * .9)), (t) => t > .78 ? '#fff4dc' : '#f0a040'));
  sprite(base, '#3a1404', () => ell(31, 47, 11, 13, '#f8a848'));
  poly([[25,38],[37,38],[35,50],[31,55],[27,50]], '#fff0d0');
  for (const x of [25, 37]) sprite(base, '#3a1404', () => { rect(x - 3, 49, 6, 12, '#f8a848'); ell(x, 61, 4, 2.6, '#fff4dc'); });
  for (const s of [-1, 1]) sprite(base, '#3a1404', () => { poly([[31+s*3,19],[31+s*13,5],[31+s*15,26]], '#f8a848'); poly([[31+s*7,19],[31+s*12,11],[31+s*12,21]], '#ffe0c0'); });
  sprite(base, '#3a1404', () => { ell(31, 27, 13, 11, '#ffb050'); for (const s of [-1, 1]) poly([[31+s*11,26],[31+s*17,33],[31+s*8,36]], '#ffb050'); });
  ell(31, 33, 8, 6, '#fff0d0');
  for (const s of [-1, 1]) { ell(31+s*6, 22, 2, 1.4, '#ffe0b0'); mat(31+s*6, 26, 2.3); maHong(31+s*9, 32); }
  ell(31, 31, 2.8, 2, '#2a0c04'); px(30, 30, '#a88880'); line(31, 33, 31, 34, '#3a1404'); line(27, 36, 31, 34, '#3a1404'); line(31, 34, 35, 36, '#3a1404'); sprite(base, '#5a0c1c', () => ell(31, 38, 2.4, 2.4, '#f06880'));
  coDai('#d8a838', [[7,63],[13,66],[50,64],[57,66]]);
  lapLanh([[10,9],[54,10],[9,26]], '#fff0c0', true);
  xong({ dark: '#2c0c30', trim: '#ffd890', edge: '#f07848', plate: '#6c2450', text: '#fff0dc' }, 'Chó', 'Dingo');
});

the('Gấu Túi', () => {
  const base = nen(593, [[0,'#100838'],[18,'#241458'],[34,'#44287c'],[50,'#7c4c90']], '#f8e8ff', 46);
  trang(16, 17, 9, '#fff4c8', '#543484');
  bachDan(57, 62, 34);
  doi(base, '#54386c', '#a878b0', 61, '#180830');
  // hang đất
  sprite(base, '#1c0c04', () => { ell(32, 64, 27, 18, (x, y) => y < 66 ? '#8c5838' : null); });
  ell(32, 63, 17, 12, (x, y) => y < 66 ? '#3c2014' : null);
  for (const x of [23, 41]) sprite(base, '#1c0c04', () => ell(x, 58, 5, 5, '#b08460'));
  sprite(base, '#1c0c04', () => ell(32, 48, 14, 13, '#a87850'));
  ell(32, 52, 8, 8, '#e0c0a0');
  for (const s of [-1, 1]) sprite(base, '#1c0c04', () => { ell(32+s*12, 25, 5, 5.4, '#a87850'); ell(32+s*12, 25, 2.4, 2.8, '#e8a8a0'); });
  sprite(base, '#1c0c04', () => ell(32, 35, 16, 13, '#b88a60'));
  for (const s of [-1, 1]) { mat(32+s*8, 33, 2.3); maHong(32+s*11, 39); }
  ell(32, 39, 6, 4.4, '#4c2c24'); ell(30, 37, 1.6, 1.2, '#a87868'); line(32, 43, 32, 44, '#3c1c10'); line(29, 45, 32, 44, '#3c1c10'); line(32, 44, 35, 45, '#3c1c10');
  for (const x of [20, 44]) sprite(base, '#1c0c04', () => { ell(x, 60, 5.4, 3.4, '#c89870'); for (const d of [-3,0,3]) line(x + d, 60, x + d, 63, '#5c3420'); });
  coDai('#8c68a8', [[7,64],[57,66],[11,67]]);
  lapLanh([[34,9],[48,13],[9,36],[54,28]], '#fff0c0', true);
  xong({ dark: '#0c0428', trim: '#ffd8b0', edge: '#a870b0', plate: '#38205c', text: '#fff4ec' }, 'Gấu', 'Túi');
});

the('Nhím Gai', () => {
  const base = nen(599, [[0,'#f8c070'],[16,'#f8d888'],[32,'#f0e8a8'],[46,'#d0e8a0']], '#ffffff', 10);
  toaSang(32, 30, '#ffe4a0', 14, 20);
  for (const [x, y, c] of [[9,14,'#e8803c'],[54,20,'#d8583c'],[12,32,'#e8a830'],[55,42,'#e8803c']]) { poly([[x - 4, y],[x, y - 3],[x + 4, y],[x, y + 3]], c); line(x - 3, y, x + 3, y, '#8c4414'); }
  doi(base, '#98a040', '#e0d868', 61, '#3c3404');
  for (let k = 0; k < 17; k++) { const a = Math.PI * (.86 + k * .08), r = 25 + (k % 2) * 3; sprite(base, '#2a1404', () => poly([[32+Math.cos(a-.13)*14, 46+Math.sin(a-.13)*14],[32+Math.cos(a)*r, 46+Math.sin(a)*r],[32+Math.cos(a+.13)*14, 46+Math.sin(a+.13)*14]], k % 2 ? '#f0d090' : '#8c5c30')); }
  sprite(base, '#2a1404', () => ell(32, 48, 18, 15, '#6c4424'));
  for (let i = 0; i < 40; i++) { const x = 17 + rnd() * 30, y = 35 + rnd() * 22; line(x, y, x + (x - 32) * .1, y - 3, i % 2 ? '#f0d090' : '#a87c48'); }
  sprite(base, '#2a1404', () => ell(32, 46, 11, 11, '#d8a870'));
  for (const s of [-1, 1]) { mat(32+s*5, 43, 2.3); maHong(32+s*8, 49); }
  sprite(base, '#2a1404', () => stroke([32,46], [32,52], [32,60], (t) => 2.8 - 1.4 * t, '#8c5c3c')); ell(32, 59, 1.8, 1.6, '#1c0c04');
  for (const x of [21, 43]) sprite(base, '#2a1404', () => { ell(x, 61, 5, 3.4, '#a87848'); for (const d of [-3,0,3]) line(x + d, 62, x + d, 65, '#fff0d0'); });
  for (const [x, y] of [[8,62],[12,64],[55,63]]) { px(x, y, '#3c1c0c'); px(x + 1, y, '#3c1c0c'); px(x + 2, y - 1, '#3c1c0c'); }
  lapLanh([[30,9],[10,48],[56,8]], '#ffffff', true);
  xong({ dark: '#3c2004', trim: '#fff0b0', edge: '#c89038', plate: '#7c5424', text: '#fff8e0' }, 'Nhím', 'Gai');
});

the('Cá Hề', () => {
  const base = day(601, ['#48c0e0','#28a0d0','#187cb8','#105c98']);
  tiaNuoc('#90e0f0');
  doi(base, '#d8b870', '#fff0b0', 63, '#4a3408');
  // hải quỳ
  for (let k = 0; k < 13; k++) { const x = 8 + k * 4, h = 14 + (k % 3) * 5; sprite(base, '#3a0c3c', () => stroke([x, 66], [x + (k % 2 ? 6 : -6), 66 - h * .6], [x + (k % 2 ? -1 : 2), 66 - h], () => 1.8, k % 2 ? '#c860d0' : '#e888e8')); }
  sprite(base, '#2a0c04', () => { poly([[46,34],[58,22],[61,34],[58,46]], '#ff7820'); });
  sprite(base, '#2a0c04', () => { poly([[24,23],[34,12],[46,25]], '#ff7820'); poly([[30,44],[36,54],[44,43]], '#ff7820'); });
  sprite(base, '#2a0c04', () => ell(31, 34, 19, 13, '#ff8c28'));
  const than = L.slice();
  for (const [x, w] of [[24,3],[39,3.4],[49,1.6]]) paint((i, j) => than[j * W + i] === '#ff8c28' && Math.abs(i - x - Math.sin((j - 34) / 9) * 2) < w, '#ffffff', 0, 18, 63, 50);
  for (const [x, w] of [[24,3],[39,3.4]]) for (let y = 22; y < 47; y++) for (const s of [-1, 1]) { const i = Math.round(x + Math.sin((y - 34) / 9) * 2 + s * w); if (than[y * W + i] === '#ff8c28') px(i, y, '#2a0c04'); }
  ell(16, 31, 4.4, 4.4, '#ffffff'); mat(16, 31, 2.8); maHong(20, 38); line(12, 40, 15, 41, '#8a2c04'); line(15, 41, 18, 40, '#8a2c04');
  sprite(base, '#2a0c04', () => ell(31, 40, 5, 3.4, '#ffb050'));
  sanHo(7, 62, '#ff6868'); sanHo(56, 64, '#ffa848');
  bot([[8,22],[11,15,1.2],[7,10],[52,12],[55,6,1.2]]);
  lapLanh([[18,8],[56,54]], '#ffffff', true);
  xong({ dark: '#06284c', trim: '#ffe0b0', edge: '#ff9850', plate: '#0c4878', text: '#fff8ee' }, 'Cá', 'Hề');
});

the('Cua Đỏ', () => {
  const base = nen(607, [[0,'#58b0f0'],[14,'#90ccf4'],[28,'#c8e8f8'],[40,'#fff0d0']], '#ffffff', 6);
  may(16, 10, 9, '#ffffff', '#ffffff'); trang(50, 13, 6, '#fff098', '#c8e0f0');
  rect(2, 34, 60, 12, '#28a0c0'); for (let y = 35; y < 45; y += 3) for (let x = 3; x < 58; x += 9) rect(x + (y % 2) * 4, y, 4, 1, '#a0e8e8');
  dua(52, 44, 20, 1);
  doi(base, '#f0c878', '#fff0b0', 45, '#8c5418');
  for (let i = 0; i < 40; i++) px(4 + rnd() * 56, 52 + rnd() * 14, '#d8a050');
  for (const s of [-1, 1]) for (const [a, b, c, d] of [[21,-2,25,8],[23,5,27,15],[18,10,19,19]]) sprite(base, '#3a0404', () => stroke([32+s*10,50], [32+s*a,48+b], [32+s*c,48+d], (t) => 2.4 - 1.2 * t, '#e83c30'));
  for (const s of [-1, 1]) { sprite(base, '#3a0404', () => stroke([32+s*13,46], [32+s*24,44], [32+s*20,30], () => 2.6, '#e83c30')); sprite(base, '#3a0404', () => { ell(32+s*20, 25, 8, 8, (x, y) => y < 25 && Math.abs(x - 32 - s * 21) < (25 - y) * .5 ? null : '#f84838'); }); ell(32+s*17, 27, 2, 2, '#ff9078'); }
  for (const s of [-1, 1]) sprite(base, '#3a0404', () => rect(32+s*5 - 1, 34, 3, 10, '#e83c30'));
  sprite(base, '#3a0404', () => ell(32, 50, 17, 11, '#f84838'));
  ell(32, 45, 11, 3.4, '#ff8870'); for (const [x, y] of [[21,50],[24,54],[42,52],[40,56]]) ell(x, y, 1.4, 1.2, '#c02820');
  for (const s of [-1, 1]) { sprite(base, '#3a0404', () => ell(32+s*5, 33, 4.6, 4.8, '#ffffff')); mat(32+s*5, 34, 2.6); maHong(32+s*11, 52); }
  line(27, 54, 30, 56, '#6a0c08'); line(30, 56, 34, 56, '#6a0c08'); line(34, 56, 37, 54, '#6a0c08');
  sprite(base, '#5a2c18', () => { for (let k = 0; k < 5; k++) { const a = k * 1.256 - 1.57; stroke([10,62], [10+Math.cos(a)*3, 62+Math.sin(a)*3], [10+Math.cos(a)*5, 62+Math.sin(a)*5], (t) => 1.8 - 1.2 * t, '#ffa0c0'); } });
  lapLanh([[30,8],[56,36]], '#ffffff', true);
  xong({ dark: '#4c0c08', trim: '#ffe8b0', edge: '#f06850', plate: '#a42c28', text: '#fff6ec' }, 'Cua', 'Đỏ');
});

the('Sao Biển', () => {
  const base = day(613, ['#80e0d8','#48c8c8','#24a4b0','#147c90']);
  tiaNuoc('#c0f8e8');
  for (const [x, h] of [[6,28],[11,18],[55,34],[60,22]]) rong(x, h);
  doi(base, '#e8c888', '#fff4c0', 60, '#5a4410');
  sanHo(14, 64, '#e86898'); sanHo(51, 62, '#a868d8');
  const sao = (r1, r2, c) => { const ds = []; for (let k = 0; k < 10; k++) { const a = k * Math.PI / 5 - Math.PI / 2, r = k % 2 ? r2 : r1; ds.push([32 + Math.cos(a) * r, 38 + Math.sin(a) * r]); } poly(ds, c); };
  sprite(base, '#4a1404', () => { sao(27, 13, '#ff8838'); for (let k = 0; k < 5; k++) { const a = k * Math.PI * 2 / 5 - Math.PI / 2; ell(32 + Math.cos(a) * 24, 38 + Math.sin(a) * 24, 3, 3, '#ff8838'); } });
  for (let k = 0; k < 5; k++) { const a = k * Math.PI * 2 / 5 - Math.PI / 2; for (const r of [13, 17, 21, 24]) { const x = 32 + Math.cos(a) * r, y = 38 + Math.sin(a) * r; ell(x, y, 1.3, 1.3, '#ffd088'); } }
  ell(32, 39, 11, 10, '#ff9c48');
  for (const s of [-1, 1]) { mat(32+s*5, 37, 2.6); maHong(32+s*8, 43); }
  line(28, 44, 30, 46, '#8a2004'); line(30, 46, 34, 46, '#8a2004'); line(34, 46, 36, 44, '#8a2004');
  bot([[10,12],[14,6,1.2],[52,10],[50,18,1.2],[57,48]]);
  lapLanh([[20,10],[46,6]], '#ffffff', true);
  xong({ dark: '#08343c', trim: '#fff0b8', edge: '#f89850', plate: '#10606c', text: '#fffbe8' }, 'Sao', 'Biển');
});

the('Cá Ngựa', () => {
  const base = day(617, ['#2c3c9c','#3458b0','#3c80b8','#48a8b0']);
  tiaNuoc('#80a0e8');
  for (const [x, h] of [[7,40],[13,24],[52,30],[58,44]]) rong(x, h, '#38a878');
  doi(base, '#6c5890', '#c0a0d8', 63, '#1c0c30');
  sprite(base, '#5a2c04', () => stroke([33,48], [46,62], [34,64], (t) => 5.4 - 3 * t, '#ffc030'));
  sprite(base, '#5a2c04', () => { stroke([34,64], [23,64], [27,56], () => 2.6, '#ffc030'); ell(29, 56, 2.6, 2.6, '#ffc030'); });
  sprite(base, '#5a2c04', () => { poly([[39,32],[52,30],[50,36],[54,39],[50,43],[52,48],[40,46]], '#ff8850'); }); for (const y of [34,39,44]) line(41, y, 50, y - 1, '#ffd0a0');
  sprite(base, '#5a2c04', () => { stroke([31,24], [46,38], [33,50], (t) => 6 + 3 * Math.sin(Math.PI * t), '#ffc838'); });
  for (let y = 31; y < 52; y += 4) { const x = 33 + 5 * Math.sin((y - 24) / 28 * Math.PI); line(x - 5, y, x, y + 1, '#d88c10'); line(x, y + 1, x + 5, y - 1, '#d88c10'); }
  sprite(base, '#5a2c04', () => stroke([27,22], [16,24], [8,31], (t) => 3.6 - 1.2 * t, '#ffc838'));
  sprite(base, '#5a2c04', () => ell(30, 20, 11, 10, '#ffd048'));
  for (const [a, b] of [[28,5],[34,4],[40,8],[43,15]]) sprite(base, '#5a2c04', () => stroke([34,16], [(34+a)/2, b+2], [a, b], () => 1.4, '#ff8850'));
  ell(28, 19, 4.4, 4.4, '#ffffff'); mat(28, 19, 2.8); maHong(31, 26); ell(8, 31, 1.6, 1.8, '#8a4c04');
  sanHo(48, 66, '#ff70a0');
  bot([[10,18],[13,11,1.2],[9,6],[55,14],[52,62,1.2]]);
  lapLanh([[18,44],[53,8]], '#fff8c0', true);
  xong({ dark: '#101848', trim: '#ffe070', edge: '#f8a838', plate: '#28407c', text: '#fff8dc' }, 'Cá', 'Ngựa');
});

the('Bạch Tuộc Nhỏ', () => {
  const base = day(619, ['#383080','#4c4098','#5c60a8','#5c88b0']);
  tiaNuoc('#9c90e0');
  for (const [x, h] of [[6,26],[58,30]]) rong(x, h, '#48b890');
  doi(base, '#8c7c9c', '#d8c8e0', 62, '#241c38');
  for (const s of [-1, 1]) for (const [a, b, c, d] of [[20,4,28,-8],[24,18,27,8],[14,26,22,23],[4,20,8,26]]) sprite(base, '#4a0c2c', () => stroke([32+s*6,42], [32+s*a,42+b], [32+s*c,42+d], (t) => 4 - 2.4 * t, '#f870a0'));
  for (const s of [-1, 1]) for (const [x, y] of [[20,55],[24,61],[14,62],[9,65],[26,41]]) px(32 + s * (32 - x), y, '#ffd0e0');
  sprite(base, '#4a0c2c', () => { ell(32, 29, 17, 17, '#ff80ac'); ell(32, 39, 14, 9, '#ff80ac'); });
  ell(25, 19, 5, 3.4, '#ffc0d8'); for (const [x, y] of [[39,17],[43,23],[35,15]]) ell(x, y, 1.6, 1.4, '#e05888');
  for (const s of [-1, 1]) { ell(32+s*7, 33, 5, 5.4, '#ffffff'); mat(32+s*7, 33, 3.4); maHong(32+s*12, 40); }
  ell(32, 41, 2.6, 2.4, '#8a1c44'); ell(32, 40, 1.4, 1, '#f8a0b8');
  sprite(base, '#5a2c14', () => { ell(11, 59, 5, 4.4, '#ffd8a0'); }); line(8, 57, 14, 61, '#d89858'); line(8, 61, 14, 57, '#d89858');
  sanHo(52, 65, '#ff9848');
  bot([[9,14],[12,8,1.2],[54,16],[56,8,1.4],[50,42,1.2]]);
  lapLanh([[16,8],[47,7]], '#ffffff', true);
  xong({ dark: '#181040', trim: '#ffd0e8', edge: '#f870a8', plate: '#40307c', text: '#fff2fa' }, 'Bạch', 'Tuộc Nhỏ');
});

/* ---------- 2 sao ---------- */
the('Rùa Biển', () => {
  const base = day(631, ['#70e0e8','#30b8d0','#1888b8','#105c90']);
  toaSang(32, 8, '#88e8e8', 14, 10); tiaNuoc('#d0fff0');
  doi(base, '#d8c080', '#fff8c0', 63, '#4a3808');
  sanHo(9, 66, '#ff6888'); sanHo(55, 65, '#ffa848'); for (const [x, h] of [[4,22],[60,26]]) rong(x, h);
  for (const s of [-1, 1]) sprite(base, '#06281c', () => { poly([[32+s*11,34],[32+s*24,24],[32+s*31,26],[32+s*27,34],[32+s*14,45]], '#58b868'); poly([[32+s*10,48],[32+s*22,56],[32+s*19,61],[32+s*7,55]], '#58b868'); });
  for (const s of [-1, 1]) for (const [a, b] of [[20,31],[25,28],[22,36],[16,52]]) { ell(32+s*a, b, 1.6, 1.4, '#c8f0a0'); }
  sprite(base, '#1c1404', () => ell(32, 43, 17, 15, '#8c7428'));
  for (const [x, y, r] of [[32,42,6],[22,38,4.4],[42,38,4.4],[23,50,4.4],[41,50,4.4],[32,32,4],[32,54,4]]) { ell(x, y, r + 1, r + 1, '#4c3c10'); ell(x, y, r, r, '#c8a840'); ell(x - 1, y - 1, r * .45, r * .4, '#f0d870'); }
  sprite(base, '#06281c', () => ell(32, 21, 11, 10, '#68c878'));
  for (const s of [-1, 1]) { mat(32+s*5, 20, 2.4); maHong(32+s*8, 25); px(32+s*3, 14, '#c8f0a0'); px(32+s*5, 15, '#c8f0a0'); }
  px(31, 23, '#1c4c2c'); px(33, 23, '#1c4c2c'); line(28, 26, 32, 28, '#1c4c2c'); line(32, 28, 36, 26, '#1c4c2c');
  bot([[9,14],[12,8,1.2],[53,12],[56,42],[9,44,1.2]]);
  lapLanh([[18,6],[48,8],[56,22]], '#ffffff', true);
  xong({ dark: '#063438', trim: '#f8f0a0', edge: '#58c890', plate: '#106468', text: '#fbffe8' }, 'Rùa', 'Biển');
});

the('Cá Đuối', () => {
  const base = day(641, ['#1c2870','#183c88','#145898','#1878a0']);
  trang(44, 10, 7, '#d8f8ff', '#3868b0'); tiaNuoc('#5890d8');
  doi(base, '#5c6c94', '#a8c0d8', 62, '#10182c');
  sanHo(10, 66, '#c878e0'); sanHo(52, 67, '#48c8c8');
  sprite(base, '#06102c', () => stroke([32,46], [42,56], [34,66], (t) => 2.2 - 1.6 * t, '#3c5490'));
  sprite(base, '#06102c', () => { poly([[32,18],[40,21],[50,27],[62,26],[58,34],[48,40],[38,50],[32,52],[26,50],[16,40],[6,34],[2,26],[14,27],[24,21]], '#4868a8'); });
  poly([[32,26],[40,29],[50,32],[42,38],[36,47],[32,49],[28,47],[22,38],[14,32],[24,29]], '#88a8d8');
  for (const [x, y] of [[14,30],[20,34],[50,30],[45,35],[10,29],[55,29]]) { ell(x, y, 1.4, 1.2, '#e8f4ff'); }
  for (const s of [-1, 1]) sprite(base, '#06102c', () => stroke([32+s*6,22], [32+s*11,14], [32+s*5,10], (t) => 2.8 - 1.8 * t, '#4868a8'));
  for (const s of [-1, 1]) { ell(32+s*7, 27, 3.4, 3.4, '#ffffff'); mat(32+s*7, 27, 2.3); maHong(32+s*11, 33); }
  line(28, 33, 30, 35, '#1c2c5c'); line(30, 35, 34, 35, '#1c2c5c'); line(34, 35, 36, 33, '#1c2c5c');
  for (const s of [-1, 1]) for (const y of [39,42,45]) line(32+s*3, y, 32+s*6, y - 1, '#5c80b8');
  bot([[9,46],[12,52,1.2],[54,46],[57,54,1.4],[20,10,1.2]]);
  lapLanh([[10,12],[54,15],[18,58],[48,58]], '#d0f0ff', true);
  xong({ dark: '#040c28', trim: '#c8f0ff', edge: '#5898d8', plate: '#183068', text: '#f0f8ff' }, 'Cá', 'Đuối');
});

the('Cá Mập Trắng', () => {
  const base = day(643, ['#58c0e8','#2890c8','#1868a8','#0c4480']);
  tiaNuoc('#a8e8f8');
  for (const [x, y] of [[8,44],[13,49],[7,52],[55,40],[59,46]]) { ell(x, y, 2.6, 1.4, '#ffd048'); poly([[x+2,y],[x+5,y-2],[x+5,y+2]], '#ffa828'); px(x-1, y-1, '#3a1c04'); }
  doi(base, '#48789c', '#90c8d8', 62, '#0c2438');
  for (const [x, h] of [[5,20],[10,13],[56,24]]) rong(x, h, '#287c68');
  sprite(base, '#0c1c2c', () => { poly([[36,46],[52,58],[62,52],[55,61],[58,68],[44,60],[34,56]], '#7090b0'); });
  sprite(base, '#0c1c2c', () => { poly([[30,8],[42,0],[41,18]], '#7090b0'); for (const s of [-1, 1]) poly([[32+s*14,36],[32+s*29,48],[32+s*24,51],[32+s*12,46]], '#7090b0'); });
  sprite(base, '#0c1c2c', () => { ell(32, 32, 19, 20, '#80a0c0'); ell(32, 46, 13, 12, '#80a0c0'); });
  ell(32, 42, 14, 14, '#f4f8fc'); ell(32, 50, 10, 8, '#f4f8fc');
  for (const s of [-1, 1]) { mat(32+s*10, 27, 2.6); line(32+s*6, 21, 32+s*14, 23, '#2c4460'); maHong(32+s*15, 33); for (const d of [0,3,6]) line(32+s*(15+d/3), 38+d, 32+s*(18+d/3), 36+d, '#54708c'); px(32+s*3, 30, '#2c4460'); }
  // miệng cười rộng đầy răng
  sprite(base, '#0c1c2c', () => { poly([[19,36],[45,36],[41,45],[32,48],[23,45]], '#8c2c44'); });
  ell(32, 45, 6, 2.4, '#e86878');
  for (let x = 21; x < 44; x += 4) poly([[x, 36],[x + 4, 36],[x + 2, 40]], '#ffffff');
  for (let x = 25; x < 40; x += 4) poly([[x, 46],[x + 4, 46],[x + 2, 42]], '#ffffff');
  bot([[9,14],[13,7,1.2],[52,10],[56,18,1.4],[50,26,1.2]]);
  lapLanh([[18,8],[55,30]], '#ffffff', true);
  xong({ dark: '#04203c', trim: '#e0f8ff', edge: '#68b0d8', plate: '#14486c', text: '#f4fcff' }, 'Cá Mập', 'Trắng');
});

the('Cá Voi Lưng Gù', () => {
  const base = nen(647, [[0,'#2c1c68'],[14,'#6c3c90'],[28,'#e06888'],[40,'#ffc080']], '#fff0e0', 22);
  trang(14, 28, 11, '#ffe478', '#ff9870');
  may(52, 12, 10, '#8c4c94', '#f0a0c0');
  rect(2, 44, 60, 24, '#245c94'); for (let y = 46; y < 68; y += 3) for (let x = 3; x < 58; x += 9) rect(x + (y % 2) * 4, y, 4, 1, '#60a0c8');
  for (let y = 46; y < 60; y += 3) rect(8 + (y % 2) * 3, y, 9, 1, '#ffd088');
  // nằm ngang trên mặt nước, đuôi vểnh, phun nước
  sprite(base, '#08142c', () => stroke([42,50], [55,52], [53,32], (t) => 7 - 4.6 * t, '#34548c'));
  sprite(base, '#08142c', () => poly([[53,33],[42,24],[46,21],[53,26],[58,17],[62,20],[57,31]], '#34548c'));
  sprite(base, '#08142c', () => ell(27, 47, 22, 15, '#34548c'));
  ell(25, 54, 18, 8, '#d8e8f4'); for (let y = 52; y < 62; y += 3) line(11 + (y - 52), y, 39 - (y - 52), y, '#90a8c8');
  for (const [x, y] of [[9,41],[13,37],[18,35],[24,34]]) { ell(x, y, 1.5, 1.3, '#7c9cc0'); }
  mat(16, 45, 2.8); maHong(20, 50); line(7, 50, 11, 52, '#08142c'); line(11, 52, 16, 51, '#08142c');
  sprite(base, '#08142c', () => stroke([29,50], [42,56], [40,66], (t) => 4.4 - 2.4 * t, '#e8f4ff'));
  for (const [dx, dy] of [[-9,-8],[-5,-13],[0,-16],[5,-13],[9,-8]]) { stroke([24,31], [24+dx*.3,31+dy], [24+dx,31+dy+5], () => .8, '#c8f0ff'); ell(24+dx, 31+dy+7, 1.2, 1.4, '#ffffff'); }
  sprite(base, '#143c6c', () => { for (const [x, y, r] of [[30,61,9],[46,59,13],[56,65,8],[18,66,9]]) ell(x, y, r, r * .36, '#b8e8f8'); for (const [x, y, r] of [[46,56,8],[34,59,4]]) ell(x, y, r, r * .36, '#ffffff'); });
  for (const [x, y] of [[57,50],[60,44],[33,52],[28,55],[56,56],[52,46],[12,62],[8,64]]) { px(x, y, '#ffffff'); px(x, y - 1, '#c8f0ff'); }
  lapLanh([[30,7],[56,28],[10,9]], '#fff0c0', true);
  xong({ dark: '#0c0c34', trim: '#ffd8a0', edge: '#e87888', plate: '#342c68', text: '#fff4ec' }, 'Cá Voi', 'Lưng Gù');
});

the('Hải Âu', () => {
  const base = nen(653, [[0,'#2468d0'],[16,'#4c94e8'],[32,'#8cc0f4'],[46,'#d8f0f8']], '#ffffff', 6);
  toaSang(32, 24, '#60a0ec', 16, 18); may(10, 14, 11, '#ffffff', '#ffffff'); may(56, 40, 10, '#ffffff', '#ffffff'); may(6, 46, 8, '#e8f4ff', '#ffffff');
  rect(2, 52, 60, 16, '#1c70a8'); for (let y = 54; y < 68; y += 3) for (let x = 3; x < 58; x += 9) rect(x + (y % 2) * 4, y, 4, 1, '#80c8e0');
  // cột hải đăng
  sprite(base, '#3a1c10', () => { rect(51, 38, 8, 22, '#f8f0e4'); rect(51, 42, 8, 4, '#e83c38'); rect(51, 51, 8, 4, '#e83c38'); rect(52, 34, 6, 4, '#ffe060'); poly([[50,34],[55,29],[60,34]], '#c02c28'); ell(55, 62, 9, 4, '#8c7864'); });
  for (const s of [-1, 1]) sprite(base, '#1c2438', () => { poly([[32+s*6,30],[32+s*16,16],[32+s*31,12],[32+s*27,18],[32+s*30,20],[32+s*24,24],[32+s*26,27],[32+s*18,30],[32+s*8,40]], '#f8fbff'); poly([[32+s*20,15],[32+s*31,12],[32+s*27,18],[32+s*30,20],[32+s*24,24]], '#4c5874'); line(32+s*9, 33, 32+s*20, 24, '#c0cce0'); });
  sprite(base, '#1c2438', () => poly([[27,46],[37,46],[40,56],[32,53],[24,56]], '#f8fbff'));
  sprite(base, '#1c2438', () => ell(32, 37, 9, 12, '#ffffff'));
  for (const x of [28, 36]) sprite(base, '#5a2c04', () => { rect(x - 1, 49, 3, 4, '#ff9828'); for (const d of [-2,0,2]) px(x + d, 53, '#ff9828'); });
  sprite(base, '#1c2438', () => ell(32, 23, 9.4, 9, '#ffffff'));
  for (const s of [-1, 1]) { mat(32+s*4.4, 21, 2.2); line(32+s*2, 17, 32+s*8, 18, '#54607c'); maHong(32+s*7, 26); }
  sprite(base, '#5a2c04', () => poly([[28,25],[36,25],[34,31],[32,34],[30,31]], '#ffc028')); px(32, 32, '#e8382c');
  sprite(base, '#143048', () => poly([[24,33],[40,33],[32,40]], '#e83c48')); px(32, 36, '#ffd040');
  lapLanh([[9,30],[52,9],[14,60]], '#ffffff', true);
  xong({ dark: '#0c2858', trim: '#ffffff', edge: '#60a0e8', plate: '#1c4c94', text: '#f4faff' }, 'Hải', 'Âu');
});

the('Đà Điểu Emu', () => {
  const base = nen(659, [[0,'#e8904c'],[16,'#f8b860'],[32,'#ffd880'],[46,'#fff0b8']], '#ffffff', 6);
  toaSang(32, 22, '#f8c468', 20, 13); trang(32, 20, 13, '#fff8d0', '#ffe098');
  daDo(54); bachDan(8, 58, 26);
  doi(base, '#c06030', '#f89850', 58, '#3a1404');
  for (const s of [-1, 1]) sprite(base, '#1c0c04', () => { stroke([32+s*5,50], [32+s*9,56], [32+s*6,62], () => 1.8, '#8c7460'); for (const d of [-4,0,4]) line(32+s*6, 62, 32+s*6+d, 66, '#8c7460'); });
  sprite(base, '#1c0c04', () => ell(32, 43, 18, 13, '#6c4c38'));
  for (let i = 0; i < 100; i++) { const x = 15 + rnd() * 34, y = 31 + rnd() * 24; if (((x - 32) / 17) ** 2 + ((y - 43) / 12) ** 2 < 1) line(x, y, x + (x < 32 ? -1 : 1), y + 3, i % 2 ? '#a88468' : '#48301c'); }
  for (const s of [-1, 1]) for (const d of [0,3,6]) sprite(base, '#1c0c04', () => line(32+s*(15+d/3), 44+d, 32+s*(21+d/3), 48+d, '#8c6c50'));
  sprite(base, '#1c0c04', () => stroke([32,40], [28,30], [32,20], () => 3.4, '#5c8cb0'));
  sprite(base, '#1c0c04', () => ell(32, 19, 9, 8, '#7c5c44'));
  for (const [a, b] of [[27,7],[30,5],[33,5],[36,7],[39,10]]) line(32, 13, a, b, '#48301c');
  for (const s of [-1, 1]) { ell(32+s*5, 18, 3.6, 3.6, '#ffb828'); mat(32+s*5, 18, 2.2); maHong(32+s*7, 24); }
  sprite(base, '#14080c', () => poly([[28,21],[36,21],[34,28],[32,29],[30,28]], '#48405c')); line(30, 25, 34, 25, '#14080c'); px(31, 22, '#8c84a0');
  coDai('#d8b848', [[14,64],[50,62],[56,66],[9,66]]);
  lapLanh([[50,9],[56,30],[12,12]], '#ffffff', true);
  xong({ dark: '#3c1404', trim: '#fff0b0', edge: '#e88838', plate: '#8c4420', text: '#fff8e0' }, 'Đà Điểu', 'Emu');
});

the('Quỷ Tasmania', () => {
  const base = nen(661, [[0,'#14082c'],[18,'#3c1448'],[34,'#7c2450'],[50,'#c85048']], '#ffd8c8', 30);
  trang(32, 24, 18, '#ffd868', '#b84850'); ell(32, 24, 13, 13, '#fff0a8');
  for (const [x, s] of [[5,1],[59,-1]]) { rect(x - 3, 14, 6, 54, '#1c0c18'); stroke([x, 26], [x + s * 8, 20], [x + s * 12, 8], (t) => 2.4 - 1.8 * t, '#1c0c18'); stroke([x, 38], [x + s * 10, 36], [x + s * 14, 28], (t) => 2 - 1.5 * t, '#1c0c18'); }
  doi(base, '#4c2c3c', '#a85860', 60, '#10040c');
  // gió xoáy
  for (let k = 0; k < 4; k++) ell(32, 60 - k * 2, 27 - k * 3, 6, (i, j) => Math.abs(((i - 32) / (27 - k * 3)) ** 2 + ((j - 60 + k * 2) / 6) ** 2 - .9) < .12 && (i + k * 3) % 9 < 6 ? '#f0d8e0' : null);
  sprite(base, '#06020a', () => stroke([42,54], [58,54], [56,42], (t) => 3.4 - 2 * t, '#2c2434'));
  sprite(base, '#06020a', () => ell(32, 49, 13, 12, '#2c2434'));
  poly([[22,44],[42,44],[38,49],[32,50],[26,49]], '#fff4e8');
  for (const x of [24, 40]) sprite(base, '#06020a', () => { rect(x - 3, 52, 7, 9, '#2c2434'); ell(x, 61, 4.4, 2.6, '#54445c'); for (const d of [-2,1]) px(x + d, 63, '#f8e8e0'); });
  for (const s of [-1, 1]) sprite(base, '#06020a', () => { ell(32+s*13, 20, 6, 7, '#3c3044'); ell(32+s*13, 20, 3.4, 4.4, '#f06878'); });
  sprite(base, '#06020a', () => { ell(32, 31, 15, 13, '#342a3c'); for (const s of [-1, 1]) poly([[32+s*12,28],[32+s*21,34],[32+s*11,39]], '#342a3c'); });
  for (const s of [-1, 1]) { ell(32+s*6, 26, 3.6, 3, '#ffffff'); mat(32+s*6, 27, 2.2); line(32+s*2, 21, 32+s*10, 23, '#f06878'); }
  ell(32, 31, 3, 2, '#e87888'); px(31, 30, '#ffb8c0');
  sprite(base, '#06020a', () => poly([[24,35],[40,35],[37,41],[32,43],[27,41]], '#8c1c34')); for (const x of [26, 36]) poly([[x, 35],[x + 3, 35],[x + 1.5, 39]], '#ffffff'); ell(32, 40, 3, 1.6, '#f06880');
  for (const s of [-1, 1]) for (const d of [32, 35]) line(32+s*9, d, 32+s*19, d - 1 + (d - 32), '#c8b8d0');
  lapLanh([[14,8],[50,8],[10,46],[55,30]], '#fff0a0', true);
  xong({ dark: '#0c0418', trim: '#ffc870', edge: '#d85860', plate: '#48142c', text: '#fff0d8' }, 'Quỷ', 'Tasmania');
});

the('Cá Sấu Nước Mặn', () => {
  const base = nen(673, [[0,'#0c3440'],[16,'#1c5c58'],[32,'#4c906c'],[42,'#a8c878']], '#e8ffd0', 18);
  trang(48, 17, 9, '#f8f8b0', '#4c906c');
  for (const [x, s] of [[5,1],[59,-1]]) { rect(x - 2, 16, 4, 30, '#2c2418'); for (const d of [-8,-3,3,8]) stroke([x, 38], [x + d, 40], [x + d * 1.3, 50], () => .8, '#2c2418'); for (const [dx, dy] of [[0,14],[6*s,18],[10*s,13]]) { ell(x + dx, dy, 8, 5, '#14543c'); line(x + dx - 4, dy - 2, x + dx + 3, dy - 3, '#48a068'); } }
  rect(2, 44, 60, 24, '#2c6c60'); for (let y = 46; y < 68; y += 3) for (let x = 3; x < 58; x += 9) rect(x + (y % 2) * 4, y, 4, 1, '#70b090');
  for (let x = 8; x < 58; x += 8) sprite(base, '#0c200c', () => poly([[x - 4, 48],[x, 39 - (x % 3)],[x + 4, 48]], '#486c28'));
  sprite(base, '#0c200c', () => ell(32, 52, 26, 9, '#5c8c34'));
  sprite(base, '#0c200c', () => { ell(32, 40, 15, 12, '#68983c'); rect(22, 40, 21, 14, '#68983c'); ell(32, 55, 14, 9, '#68983c'); });
  for (const s of [-1, 1]) { sprite(base, '#0c200c', () => ell(32+s*11, 29, 7, 7, '#68983c')); ell(32+s*11, 29, 4.6, 4.6, '#ffd838'); ell(32+s*11, 29, 1.4, 3.6, '#14100c'); px(32+s*11-2, 27, '#ffffff'); px(32+s*11-2, 28, '#ffffff'); maHong(32+s*13, 40); }
  for (const [x, y] of [[27,36],[37,36],[32,34],[29,41],[35,41]]) { ell(x, y, 1.8, 1.4, '#486c28'); px(x, y - 1, '#98c058'); }
  for (const s of [-1, 1]) { ell(32+s*5, 52, 2.6, 2.2, '#8cbc50'); px(32+s*5, 52, '#1c300c'); }
  line(19, 56, 25, 59, '#14240c'); line(25, 59, 39, 59, '#14240c'); line(39, 59, 45, 56, '#14240c');
  for (const x of [21, 26, 37, 42]) poly([[x - 1, 57 + (x > 24 && x < 40 ? 2 : 0)],[x + 2, 57 + (x > 24 && x < 40 ? 2 : 0)],[x + .5, 62 + (x > 24 && x < 40 ? 2 : 0)]], '#ffffff');
  sprite(base, '#0c3830', () => { for (const [x, y, r] of [[9,63,8],[55,62,9],[32,68,14]]) ell(x, y, r, r * .28, '#98d0b8'); });
  sprite(base, '#3a1c04', () => { for (let k = 0; k < 2; k++) ell(30 + k * 3, 26, 2.6, 1.8, '#ff90c0'); }); px(31, 26, '#ffe060');
  lapLanh([[18,10],[32,16],[56,34]], '#f0ffb0', true);
  xong({ dark: '#041c20', trim: '#f0f080', edge: '#88b048', plate: '#1c4c3c', text: '#fbffe0' }, 'Cá Sấu', 'Nước Mặn');
});

/* ---------- 3 sao ---------- */
the('Sứa Trăng', () => {
  const base = day(677, ['#06042c','#10104c','#1c2470','#2c4890']);
  toaSang(32, 26, '#141860', 16, 20); trang(32, 24, 20, '#e8f8ff', '#4858a8'); ell(32, 24, 16, 16, (i, j) => checker(i, j) ? '#c8d8ff' : null);
  for (let i = 0; i < 46; i++) px(3 + rnd() * 58, 3 + rnd() * 60, i % 3 ? '#8ce8ff' : '#f0c0ff');
  doi(base, '#2c2c60', '#6c78c0', 63, '#04041c');
  sanHo(9, 66, '#58e0d8'); sanHo(55, 66, '#d880f0');
  for (const [x, c, p] of [[20,'#90f0ff',0],[26,'#e8b0ff',2],[32,'#ffffff',4],[38,'#e8b0ff',1],[44,'#90f0ff',3]]) { let tx = x; for (let y = 38; y < 63 - Math.abs(x - 32) / 3; y++) { tx = x + Math.sin(y / 3.4 + p) * 2.6; rect(tx, y, 2, 1, c); if (y % 6 === 0) px(tx + 2, y, '#ffffff'); } ell(tx, 63 - Math.abs(x - 32) / 3, 1.8, 1.8, c); }
  sprite(base, '#2c1c6c', () => { ell(32, 28, 19, 19, (x, y) => y < 37 ? '#b8a0f8' : null); for (let x = 16; x <= 48; x += 8) ell(x, 37, 4.4, 3.4, '#b8a0f8'); });
  ell(32, 25, 15, 13, (x, y) => y < 34 ? '#d8c8ff' : null); ell(24, 16, 5, 3, '#ffffff');
  for (const [x, y] of [[32,13],[40,17],[44,25],[20,25]]) { ell(x, y, 2, 2, '#f8f0ff'); px(x, y, '#90f0ff'); }
  for (const s of [-1, 1]) { line(32+s*4, 27, 32+s*6, 29, '#2c1c6c'); line(32+s*6, 29, 32+s*8, 29, '#2c1c6c'); line(32+s*8, 29, 32+s*10, 27, '#2c1c6c'); maHong(32+s*11, 32); }
  line(30, 32, 32, 33, '#2c1c6c'); line(32, 33, 34, 32, '#2c1c6c');
  sprite(base, '#3a2c6c', () => paint((x, y) => Math.hypot(x - 32, y - 6) <= 5.4 && Math.hypot(x - 35, y - 4) > 5, '#fff098'));
  lapLanh([[9,9],[54,10],[10,34],[55,38],[47,54]], '#d8ffff', true);
  xong({ dark: '#020220', trim: '#d8f8ff', edge: '#9880e8', plate: '#181860', text: '#f4f0ff' }, 'Sứa', 'Trăng');
});

the('Mực Khổng Lồ', () => {
  const base = day(683, ['#04101c','#082438','#0c3c54','#105870']);
  toaSang(32, 24, '#0c3048', 18, 16); tiaNuoc('#2c7890');
  // xác tàu đắm
  for (const [x, y, w] of [[2,48,14],[50,46,14]]) { poly([[x, y + 8],[x + w, y + 8],[x + w - 3, y + 16],[x + 3, y + 16]], '#3c2c24'); line(x + w / 2, y + 8, x + w / 2 + 3, y - 14, '#5c4434'); line(x + w / 2 + 1, y - 9, x + w / 2 - 6, y - 7, '#5c4434'); for (let k = 3; k < w - 3; k += 4) px(x + k, y + 11, '#ffd858'); }
  doi(base, '#24405c', '#4c80a0', 63, '#020c14');
  for (const s of [-1, 1]) for (const [a, b, c, d] of [[24,0,29,-18],[29,16,28,4],[16,28,27,20],[5,22,11,26]]) { sprite(base, '#2a0408', () => stroke([32+s*6,42], [32+s*a,42+b], [32+s*c,42+d], (t) => 4.4 - 3 * t, '#d84848')); for (let t = .3; t < .9; t += .17) { const u = 1 - t, x = u*u*(32+s*6) + 2*u*t*(32+s*a) + t*t*(32+s*c), y = u*u*42 + 2*u*t*(42+b) + t*t*(42+d); px(x, y + 1, '#ffc0b0'); } }
  sprite(base, '#2a0408', () => { poly([[32,0],[46,13],[40,16],[24,16],[18,13]], '#e85850'); ell(32, 27, 14, 19, '#e85850'); ell(32, 40, 12, 9, '#e85850'); });
  poly([[32,3],[42,13],[32,11],[22,13]], '#ff8c78'); for (const [x, y] of [[24,21],[40,19],[28,16],[37,24],[23,29]]) ell(x, y, 1.6, 1.4, '#a82c34');
  for (const s of [-1, 1]) { sprite(base, '#2a0408', () => ell(32+s*7.4, 34, 6.4, 6.4, '#ffd848')); ell(32+s*7.4, 34, 4, 4.4, '#14040c'); ell(32+s*7.4-1.6, 32, 1.6, 1.6, '#ffffff'); px(32+s*7.4+1, 36, '#88e8ff'); line(32+s*2, 27, 32+s*13, 24, '#8c1c24'); }
  sprite(base, '#2a0408', () => poly([[29,42],[35,42],[32,47]], '#5c1c28'));
  bot([[8,30],[11,23,1.2],[56,24],[53,32,1.2],[20,62],[44,61]]);
  for (let i = 0; i < 24; i++) px(3 + rnd() * 58, 3 + rnd() * 50, '#60f0d8');
  lapLanh([[10,9],[54,9],[15,46],[50,54]], '#a8ffe8', true);
  xong({ dark: '#02080c', trim: '#ffd848', edge: '#d85850', plate: '#0c2c44', text: '#fff0e0' }, 'Mực', 'Khổng Lồ');
});

the('Chim Moa', () => {
  const base = nen(691, [[0,'#1c2c64'],[16,'#38609c'],[32,'#70a0b8'],[46,'#f0c898']], '#ffffff', 22);
  toaSang(32, 18, '#4874a8', 18, 16); trang(32, 18, 14, '#fff4c0', '#78a8c0');
  poly([[0,52],[12,26],[20,36],[30,22],[42,40],[52,28],[64,46],[64,56],[0,56]], '#48608c'); for (const [x, y] of [[12,26],[30,22],[52,28]]) poly([[x - 5, y + 8],[x, y],[x + 5, y + 8],[x, y + 6]], '#ffffff');
  for (const [x, s] of [[4,1],[60,-1]]) for (let k = 0; k < 3; k++) stroke([x, 66], [x + s * 2, 48 - k * 4], [x + s * (10 - k * 3), 40 - k * 6], (t) => 1.6 - t, '#2c7458');
  doi(base, '#587c48', '#a8c870', 59, '#14280c');
  for (const s of [-1, 1]) sprite(base, '#1c1004', () => { rect(32+s*9 - 3, 49, 6, 13, '#d8a058'); for (const d of [-5,0,5]) stroke([32+s*9,61], [32+s*9+d*.6,63], [32+s*9+d,66], () => 1, '#d8a058'); });
  sprite(base, '#1c0c04', () => ell(32, 43, 17, 14, '#8c5430'));
  for (let i = 0; i < 90; i++) { const x = 16 + rnd() * 32, y = 31 + rnd() * 26; if (((x - 32) / 16) ** 2 + ((y - 43) / 13) ** 2 < 1) line(x, y, x, y + 3, i % 2 ? '#c8884c' : '#5c3418'); }
  sprite(base, '#1c0c04', () => stroke([32,38], [38,26], [32,16], () => 4, '#a86c3c'));
  for (let y = 22; y < 38; y += 4) line(32, y, 36, y + 2, '#d8a060');
  sprite(base, '#1c0c04', () => ell(31, 15, 10, 9, '#b87844'));
  for (const s of [-1, 1]) { ell(31+s*5, 14, 3.4, 3.4, '#ffffff'); mat(31+s*5, 14, 2.4); maHong(31+s*8, 19); line(31+s*2, 9, 31+s*8, 10, '#5c3418'); }
  sprite(base, '#3a1c04', () => poly([[27,18],[35,18],[34,24],[31,27],[28,23]], '#f0c060')); px(31, 24, '#8a5414');
  // vòng lá và hoa tuyết
  for (let k = 0; k < 7; k++) { const x = 24 + k * 2.6, y = 31 + Math.sin(k / 6 * Math.PI) * 3; ell(x, y, 2.2, 1.6, k % 2 ? '#58c060' : '#388c48'); } hoa([[31,34]], '#ffffff', '#ffd040');
  hoa([[9,63],[18,66],[48,65],[56,62]], '#ffffff', '#ffc020'); coDai('#78a850', [[13,62],[52,67]]);
  lapLanh([[9,9],[55,9],[12,44],[54,40]], '#fff8d0', true);
  xong({ dark: '#0c1438', trim: '#f8e8a8', edge: '#c89858', plate: '#2c4470', text: '#fff8e8' }, 'Chim', 'Moa');
});

the('Người Gác Đá', () => {
  const base = nen(701, [[0,'#08143c'],[16,'#182c68'],[32,'#4c4c8c'],[46,'#d87c78']], '#ffffff', 46);
  toaSang(32, 24, '#142460', 20, 18); trang(32, 22, 17, '#fff0b0', '#54589c');
  rect(2, 46, 60, 10, '#2c5c94'); for (let y = 48; y < 56; y += 3) for (let x = 3; x < 58; x += 9) rect(x + (y % 2) * 4, y, 4, 1, '#f0a888');
  const tuong = (x, y, h) => sprite(base, '#14101c', () => { rect(x - 4, y - h, 9, h, '#6c687c'); rect(x - 5, y - h, 11, 3, '#8c889c'); line(x - 3, y - h + 5, x + 3, y - h + 5, '#3c384c'); rect(x, y - h + 5, 2, 6, '#8c889c'); line(x - 2, y - h + 13, x + 2, y - h + 13, '#3c384c'); });
  tuong(8, 62, 24); tuong(56, 62, 28);
  doi(base, '#48784c', '#98c068', 59, '#0c200c');
  sprite(base, '#14101c', () => { poly([[14,66],[18,44],[46,44],[50,66]], '#7c7890'); });
  for (const s of [-1, 1]) { line(32+s*13, 46, 32+s*9, 64, '#54506c'); for (const d of [0,2,4]) line(32+s*3, 58+d, 32+s*(9-d), 58+d, '#54506c'); }
  sprite(base, '#14101c', () => { poly([[18,8],[46,8],[47,40],[40,49],[24,49],[17,40]], '#8c889c'); });
  poly([[18,8],[46,8],[45,13],[19,13]], '#b0acc0'); poly([[19,13],[23,13],[22,44],[18,39]], '#a8a4b8');
  for (const s of [-1, 1]) { sprite(base, '#14101c', () => rect(32+s*16 - 2, 18, 4, 16, '#8c889c')); poly([[32+s*2,17],[32+s*13,18],[32+s*12,22],[32+s*3,21]], '#54506c'); ell(32+s*7, 25, 4, 2.6, '#14101c'); ell(32+s*7, 25, 2, 1.6, '#60f8d8'); px(32+s*7-1, 24, '#ffffff'); }
  poly([[29,19],[35,19],[37,34],[32,36],[27,34]], '#a8a4b8'); line(28, 34, 36, 34, '#54506c'); px(29, 33, '#2c283c'); px(35, 33, '#2c283c');
  line(25, 40, 39, 40, '#3c384c'); line(26, 41, 38, 41, '#c0bcd0'); line(25, 43, 39, 43, '#3c384c');
  // rêu, hoa và chim nhỏ trên đầu
  for (const [x, y, r] of [[21,8,4],[27,7,3],[18,30,2],[44,42,3],[22,47,2.4]]) ell(x, y, r, r * .7, '#58a850');
  hoa([[22,7],[18,30]], '#ff90c0', '#ffe060');
  sprite(base, '#3a1c04', () => { ell(39, 5, 4, 3, '#ffd048'); ell(42, 3, 2.4, 2.4, '#ffd048'); poly([[44,2],[47,4],[44,5]], '#f87830'); }); px(42, 2, '#14101c');
  hoa([[9,66],[54,65]], '#ffffff', '#ffc020'); coDai('#78b058', [[5,63],[12,67],[52,67],[60,65]]);
  lapLanh([[9,9],[55,11],[10,26],[52,24]], '#c8fff0', true);
  xong({ dark: '#08081c', trim: '#f8e8b0', edge: '#8890c0', plate: '#282c54', text: '#f4f4ff' }, 'Người', 'Gác Đá');
});

the('Rắn Đảo', () => {
  const base = nen(709, [[0,'#c83c58'],[16,'#f06850'],[32,'#ffa458'],[44,'#ffd880']], '#fff0d0', 12);
  toaSang(32, 24, '#f07850', 20, 16); trang(32, 24, 15, '#fff4a8', '#ffac60');
  rect(2, 46, 60, 22, '#1c8490'); for (let y = 48; y < 68; y += 3) for (let x = 3; x < 58; x += 9) rect(x + (y % 2) * 4, y, 4, 1, '#70d0c0');
  dua(5, 56, 34, 1); dua(59, 56, 28, -1);
  sprite(base, '#3a2004', () => ell(32, 66, 27, 11, (x, y) => y < 66 ? '#f0c878' : null));
  const vay = (a, b, d, w) => { sprite(base, '#062c20', () => stroke(a, b, d, () => w, '#20a878')); for (let i = 1; i < 10; i++) { const t = i / 10, u = 1 - t, x = u*u*a[0] + 2*u*t*b[0] + t*t*d[0], y = u*u*a[1] + 2*u*t*b[1] + t*t*d[1]; poly([[x - 2, y],[x, y - 2.6],[x + 2, y],[x, y + 2.6]], i % 2 ? '#f8e060' : '#106c58'); } };
  vay([54,56], [36,68], [12,56], 5.6); vay([12,56], [16,42], [42,48], 5); vay([42,48], [56,40], [34,34], 4.6); vay([34,34], [22,30], [32,22], 4.4);
  sprite(base, '#062c20', () => stroke([54,56], [62,52], [57,42], (t) => 3 - 2.4 * t, '#20a878'));
  sprite(base, '#062c20', () => { ell(32, 20, 13, 10, '#30c088'); ell(32, 26, 9, 5, '#f8f0a0'); });
  for (const s of [-1, 1]) { ell(32+s*6.4, 17, 4.4, 4.4, '#ffffff'); ell(32+s*6.4, 17, 3, 3.2, '#e85018'); ell(32+s*6.4, 17, 1, 2.6, '#14080c'); px(32+s*6.4-1, 15, '#ffffff'); maHong(32+s*9, 24); }
  px(30, 23, '#106c58'); px(34, 23, '#106c58'); line(27, 27, 32, 29, '#106c58'); line(32, 29, 37, 27, '#106c58'); line(32, 30, 32, 34, '#e82c58'); line(32, 34, 30, 37, '#e82c58'); line(32, 34, 34, 37, '#e82c58');
  // vòng hoa đội đầu
  for (let k = 0; k < 5; k++) hoa([[22 + k * 5, 11 - Math.sin(k / 4 * Math.PI) * 3]], k % 2 ? '#ffffff' : '#ff60a0', '#ffe060'); for (let k = 0; k < 5; k++) { ell(22 + k * 5, 11 - Math.sin(k / 4 * Math.PI) * 3, 2.2, 2.2, k % 2 ? '#ffffff' : '#ff60a0'); px(22 + k * 5, 11 - Math.sin(k / 4 * Math.PI) * 3, '#ffe060'); }
  sprite(base, '#3a2414', () => ell(10, 62, 3.4, 3, '#fff0e0')); sprite(base, '#5a1c2c', () => ell(55, 62, 3, 2.4, '#ff90a8'));
  lapLanh([[18,6],[48,7],[10,38],[54,36]], '#fff8c0', true);
  xong({ dark: '#3c0c20', trim: '#ffe878', edge: '#28b888', plate: '#8c2844', text: '#fff4e0' }, 'Rắn', 'Đảo');
});

the('Cá Voi Trắng', () => {
  const base = day(719, ['#04102c','#0c2858','#144884','#2070a8']);
  toaSang(32, 26, '#10386c', 18, 16); trang(32, 24, 20, '#b8f0ff', '#2868a8'); ell(32, 24, 15, 15, '#e0fbff');
  for (const [a, c] of [[0,'#48f0d0'],[6,'#a890ff']]) for (let x = 2; x < 62; x++) { const y = 5 + a + Math.sin(x / 8 + a) * 3; for (let k = 0; k < 5; k += 2) px(x, y + k + (x % 2), c); }
  for (let i = 0; i < 40; i++) px(3 + rnd() * 58, 14 + rnd() * 48, i % 2 ? '#c8fff8' : '#ffffff');
  doi(base, '#1c3c6c', '#5890c0', 63, '#02081c');
  for (const [x, h, c] of [[7,14,'#a8e8ff'],[13,9,'#d8c0ff'],[52,11,'#d8c0ff'],[58,17,'#a8e8ff']]) sprite(base, '#143c6c', () => { poly([[x - 3, 66],[x - 2, 66 - h + 4],[x, 66 - h],[x + 2, 66 - h + 4],[x + 3, 66]], c); line(x, 66 - h, x, 66, '#ffffff'); });
  sprite(base, '#1c3c78', () => { stroke([32,46], [40,56], [32,58], (t) => 7 - 4 * t, '#c8e4f8'); poly([[32,57],[14,54],[10,60],[22,64],[32,61],[42,64],[54,60],[50,54]], '#e8f6ff'); });
  for (const s of [-1, 1]) sprite(base, '#1c3c78', () => poly([[32+s*14,37],[32+s*29,44],[32+s*30,50],[32+s*20,50],[32+s*11,46]], '#c8e4f8'));
  sprite(base, '#1c3c78', () => { ell(32, 31, 19, 18, '#e8f6ff'); });
  ell(32, 45, 10, 3.4, '#c8e4f8');
  ell(24, 19, 6, 3.4, '#ffffff');
  for (const s of [-1, 1]) { ell(32+s*9, 30, 3.8, 3.8, '#ffffff'); mat(32+s*9, 30, 2.8, '#14307c'); line(32+s*5, 24, 32+s*13, 25, '#5c80b8'); maHong(32+s*13, 36); }
  line(26, 35, 29, 37, '#2c4c8c'); line(29, 37, 35, 37, '#2c4c8c'); line(35, 37, 38, 35, '#2c4c8c');
  sprite(base, '#3a4c9c', () => poly([[32,16],[35,20],[32,25],[29,20]], '#78f8e0')); px(31, 19, '#ffffff');
  // tia nước phun
  for (const [dx, dy] of [[-9,-3],[-5,-7],[0,-9],[5,-7],[9,-3]]) { stroke([32,13], [32+dx*.3,13+dy], [32+dx,13+dy+3], () => .6, '#a8ecff'); px(32+dx, 13+dy+4, '#ffffff'); }
  bot([[9,22],[12,30,1.2],[55,24],[52,33,1.2]]);
  lapLanh([[10,14],[54,14],[18,50],[47,50],[9,40],[56,40]], '#e8ffff', true);
  xong({ dark: '#020820', trim: '#c8ffff', edge: '#68c0e8', plate: '#103468', text: '#f4ffff' }, 'Cá Voi', 'Trắng');
});

/* ---------- 4 sao ---------- */
the('Nữ Thần Hina', () => {
  const base = nen(727, [[0,'#0c0c38'],[18,'#20206c'],[34,'#4c48a0'],[48,'#b888c0']], '#fff8e8', 56);
  toaSang(32, 24, '#1c1c64', 24, 14); ell(32, 24, 24, 24, (i, j) => checker(i, j) ? '#8c84c8' : null); trang(32, 22, 20, '#fff4c8', '#c8b8e0');
  ell(26, 16, 3.4, 3, '#f0e0b0'); ell(40, 28, 4, 3.4, '#f0e0b0'); ell(42, 14, 2, 1.8, '#f0e0b0');
  rect(2, 52, 60, 16, '#283c84'); for (let y = 54; y < 68; y += 3) for (let x = 3; x < 58; x += 9) rect(x + (y % 2) * 4, y, 4, 1, '#8890d0');
  for (let y = 53; y < 64; y += 2) rect(26 + (y % 4), y, 12 - (y % 4) * 2, 1, '#fff4c8');
  dua(5, 58, 30, 1); dua(59, 58, 24, -1);
  may(11, 54, 9, '#c8b8e8', '#ffffff'); may(53, 54, 9, '#c8b8e8', '#ffffff');
  sprite(base, '#1c0c38', () => poly([[24,36],[40,36],[47,62],[17,62]], '#f8ecd0'));
  for (const [y, c] of [[47,'#8c4c24'],[57,'#8c4c24']]) { const w = 8 + (y - 36) * .3; for (let x = 32 - w; x < 32 + w - 2; x += 5) poly([[x, y],[x + 2.5, y - 3],[x + 5, y],[x + 2.5, y + 3]], c); }
  line(18, 61, 46, 61, '#c87830');
  sprite(base, '#08040c', () => poly([[20,18],[24,10],[40,10],[44,18],[50,48],[43,45],[40,25],[24,25],[21,45],[14,48]], '#241830'));
  line(19, 28, 16, 44, '#54386c'); line(45, 28, 48, 44, '#54386c');
  dauNguoi(base, 32, 24, '#d0905c', { rx: 10, ry: 10.4, mau: '#2a1408' });
  sprite(base, '#08040c', () => poly([[22,21],[25,15],[32,18],[39,15],[42,21],[42,13],[22,13]], '#241830'));
  matNguoi(32, 25, '#1c0c24', 4.6); for (const s of [-1, 1]) line(32+s*2, 22, 32+s*8, 21, '#4c2414');
  for (let k = 0; k < 7; k++) { const x = 20 + k * 4, y = 13 - Math.sin(k / 6 * Math.PI) * 4; ell(x, y, 2.6, 2.6, k % 2 ? '#ffffff' : '#ff78a8'); px(x, y, '#ffd040'); }
  for (let k = 0; k < 9; k++) { const x = 24 + k * 2, y = 35 + Math.sin(k / 8 * Math.PI) * 6; ell(x, y, 1.8, 1.8, k % 2 ? '#ffd040' : '#ff78a8'); }
  for (const s of [-1, 1]) sprite(base, '#2a1408', () => stroke([32+s*9,37], [32+s*16,46], [32+s*6,50], () => 1.9, '#d0905c'));
  // tấm vải vỏ cây đang đập
  sprite(base, '#3a1c04', () => { rect(20, 50, 25, 5, '#fff4dc'); ell(20, 52.5, 2.4, 3, '#e8d0a8'); }); for (let x = 25; x < 43; x += 5) poly([[x, 52.5],[x + 2, 50.5],[x + 4, 52.5],[x + 2, 54.5]], '#c87830');
  sprite(base, '#2a1404', () => stroke([42,49], [48,42], [53,36], () => 1.8, '#a86c34'));
  hoa([[11,63],[52,64]], '#ffffff', '#ffd040');
  lapLanh([[9,9],[55,9],[8,28],[56,28],[14,44],[50,44]], '#fff8c8', true);
  xong({ dark: '#06062c', trim: '#ffe898', edge: '#a888e0', plate: '#242470', text: '#fff8e8' }, 'Nữ Thần', 'Hina');
});

the('Thần Biển Tangaroa', () => {
  const base = day(733, ['#042c3c','#08485c','#0c6c7c','#149098']);
  toaSang(32, 24, '#0c5868', 22, 14); trang(32, 22, 20, '#98f8e0', '#1c8890'); tiaNuoc('#48c8c8');
  doi(base, '#1c4c5c', '#58b0a8', 63, '#02141c');
  for (const [x, h] of [[5,30],[10,18],[55,22],[60,36]]) rong(x, h, '#38a870');
  sanHo(14, 66, '#ff6878'); sanHo(50, 66, '#ffa848');
  // sóng quanh người
  for (const s of [-1, 1]) for (const [y, c] of [[50,'#38b8c8'],[57,'#78e0d8']]) sprite(base, '#043448', () => { stroke([32+s*31,y+6], [32+s*30,y-10], [32+s*19,y], (t) => 3.4 - 2.6 * t, c); });
  for (const x of [26, 38]) sprite(base, '#1c0c04', () => { rect(x - 3, 54, 6, 9, '#a86c40'); ell(x, 63, 4.4, 2.4, '#a86c40'); });
  sprite(base, '#1c0c04', () => poly([[22,36],[42,36],[44,56],[20,56]], '#b87848'));
  line(32, 38, 32, 46, '#8c5430'); for (const s of [-1, 1]) line(32+s*2, 43, 32+s*8, 41, '#8c5430');
  sprite(base, '#04241c', () => poly([[20,49],[44,49],[47,59],[39,56],[32,61],[25,56],[17,59]], '#288c58'));
  for (let x = 23; x < 43; x += 5) line(x, 50, x - 1, 57, '#68d088'); rect(20, 48, 25, 3, '#ffc830');
  // tóc và râu như sóng
  for (const s of [-1, 1]) for (const [dx, dy, c] of [[20,8,'#38b8d0'],[23,18,'#78e0e0'],[17,26,'#38b8d0']]) sprite(base, '#043448', () => stroke([32+s*6,18], [32+s*(dx-2),12+dy*.3], [32+s*dx,14+dy], (t) => 4 - 2.8 * t, c));
  sprite(base, '#1c0c04', () => ell(32, 23, 11, 12, '#c88450'));
  for (const s of [-1, 1]) { ell(32+s*5, 21, 3.2, 2.4, '#ffffff'); mat(32+s*5, 21, 1.8); line(32+s*1, 18, 32+s*10, 16, '#f0fcff'); line(32+s*1, 17, 32+s*10, 15, '#f0fcff'); line(32+s*7, 26, 32+s*9, 29, '#2c6c74'); }
  ell(32, 26, 2.4, 1.8, '#a0602c');
  sprite(base, '#043448', () => { poly([[22,28],[42,28],[40,36],[36,34],[34,42],[32,38],[30,42],[28,34],[24,36]], '#e8fcff'); });
  line(27, 31, 32, 33, '#78c0d0'); line(32, 33, 37, 31, '#78c0d0'); line(29, 29, 35, 29, '#8c3c2c');
  sprite(base, '#043448', () => { for (const [x, y, r] of [[25,11,4],[32,8,5],[39,11,4]]) ell(x, y, r, r, '#58d0d8'); }); sprite(base, '#3a2404', () => rect(23, 13, 19, 3, '#ffc830')); ell(32, 8, 2.6, 2.6, '#ffffff'); px(31, 7, '#a8fff0');
  for (const s of [-1, 1]) sprite(base, '#1c0c04', () => stroke([32+s*9,38], [32+s*18,40], [32+s*18,49], () => 2.8, '#c88450'));
  // đinh ba và cá
  sprite(base, '#3a2404', () => { rect(49, 24, 3, 42, '#ffc830'); rect(44, 22, 13, 3, '#ffd848'); for (const x of [44, 49, 54]) { rect(x, 14, 3, 9, '#ffd848'); poly([[x - 1, 15],[x + 1.5, 9],[x + 4, 15]], '#ffd848'); } });
  ell(50, 49, 3, 3, '#c88450');
  for (const [x, y, c, s] of [[9,28,'#ffa838',1],[12,42,'#ff70a0',-1],[8,12,'#ffe048',1]]) { sprite(base, '#043448', () => { ell(x, y, 4, 2.6, c); poly([[x - s * 3, y],[x - s * 7, y - 3],[x - s * 7, y + 3]], c); }); px(x + s * 2, y - 1, '#14080c'); }
  bot([[17,10,1.2],[56,44],[15,20,1.2]]);
  lapLanh([[10,6],[57,8],[18,31],[58,32],[44,44]], '#e8ffff', true);
  xong({ dark: '#021820', trim: '#ffe070', edge: '#38c0b8', plate: '#0c4854', text: '#f4fff8' }, 'Thần Biển', 'Tangaroa');
});

the('Nữ Thần Lửa Pele', () => {
  const base = nen(739, [[0,'#14040c'],[18,'#440c18'],[34,'#98241c'],[50,'#f06820']], '#ffc070', 30);
  toaSang(32, 24, '#64101c', 22, 14); ell(32, 24, 22, 22, (i, j) => checker(i, j) ? '#e8501c' : null);
  // núi lửa phun
  poly([[0,58],[14,32],[22,34],[30,56]], '#3c1820'); poly([[36,56],[46,28],[54,30],[64,54],[64,58]], '#2c1018');
  for (const [x, y] of [[18,33],[50,29]]) { poly([[x - 4, y],[x, y - 3],[x + 4, y]], '#ffd040'); for (const [dx, dy] of [[-6,-10],[-2,-15],[3,-13],[7,-8]]) { line(x, y - 2, x + dx, y + dy, '#ff8020'); ell(x + dx, y + dy, 1.4, 1.4, '#ffe060'); } line(x, y, x - 3, y + 14, '#ff6818'); line(x + 1, y, x + 4, y + 20, '#ff9828'); }
  doi(base, '#3c1418', '#f86820', 61, '#0c0204');
  sprite(base, '#1c0404', () => poly([[24,36],[40,36],[52,64],[12,64]], '#d82c18'));
  for (const s of [-1, 1]) { poly([[32+s*3,40],[32+s*10,63],[32+s*4,57],[32+s*1,63]], '#ff7820'); poly([[32+s*11,48],[32+s*17,63],[32+s*13,61]], '#ffc030'); } poly([[32,44],[36,58],[32,54],[28,58]], '#ffd848');
  line(13, 64, 51, 64, '#ffd848');
  // tóc lửa
  for (const [dx, dy, c] of [[-22,30,'#d82c18'],[-25,14,'#f85818'],[-23,-2,'#ff8820'],[-15,-12,'#ffb828'],[-6,-19,'#f85818'],[3,-21,'#ffd040'],[12,-16,'#ff8820'],[21,-6,'#ffb828'],[25,10,'#f85818'],[22,28,'#d82c18']]) sprite(base, '#3a0804', () => stroke([32,20], [32 + dx * .9, 18 + dy * .2], [32 + dx, 18 + dy], (t) => 6 - 5 * t, c));
  for (const [dx, dy] of [[-18,20],[-17,2],[-8,-11],[6,-12],[17,4],[18,20]]) stroke([32,20], [32 + dx * .8, 19 + dy * .3], [32 + dx, 19 + dy], () => .6, '#ffe878');
  dauNguoi(base, 32, 25, '#b86c44', { rx: 10, ry: 10.4, mau: '#2a0804' });
  sprite(base, '#3a0804', () => poly([[22,22],[24,16],[32,20],[40,16],[42,22],[42,13],[22,13]], '#e83c18'));
  for (const s of [-1, 1]) { ell(32+s*4.6, 25, 2.8, 2.2, '#ffffff'); ell(32+s*4.6, 25, 1.7, 2, '#c82c08'); px(32+s*4.6-1, 24, '#ffffff'); line(32+s*2, 22, 32+s*8, 20, '#2a0804'); maHong(32+s*7, 29); }
  line(29, 31, 32, 32, '#7c1010'); line(32, 32, 35, 31, '#7c1010'); line(30, 30, 34, 30, '#c83830');
  sprite(base, '#3a0804', () => { for (const [x, y, r] of [[27,13,3],[32,10,3.6],[37,13,3]]) ell(x, y, r, r, '#ff4860'); }); for (const x of [27, 32, 37]) px(x, x === 32 ? 10 : 13, '#ffe060');
  for (let k = 0; k < 9; k++) { const x = 23 + k * 2.3, y = 35 + Math.sin(k / 8 * Math.PI) * 6; ell(x, y, 1.9, 1.9, k % 2 ? '#ffd040' : '#ffffff'); }
  for (const s of [-1, 1]) sprite(base, '#2a0804', () => stroke([32+s*9,38], [32+s*18,44], [32+s*20,35], () => 1.9, '#b86c44'));
  for (const s of [-1, 1]) { ell(32+s*20, 30, 4.4, 5, '#ff7820'); poly([[32+s*20-3, 28],[32+s*20, 21],[32+s*20+3, 28]], '#ff7820'); ell(32+s*20, 31, 2.4, 3, '#ffd848'); px(32+s*20, 31, '#ffffff'); }
  for (let i = 0; i < 40; i++) { const x = 4 + rnd() * 56, y = 4 + rnd() * 58; px(x, y, '#ffb030'); px(x, y - 1, '#ffe890'); }
  sprite(base, '#3a1004', () => { for (let k = 0; k < 5; k++) { const a = k * 1.256 - 1.57; ell(9 + Math.cos(a) * 3, 60 + Math.sin(a) * 3, 2.2, 2.2, '#ff5878'); } }); ell(9, 60, 1.4, 1.4, '#ffe060');
  lapLanh([[9,8],[55,8],[10,44],[54,46]], '#ffe878', true);
  xong({ dark: '#0c0204', trim: '#ffd040', edge: '#f85820', plate: '#4c0c10', text: '#fff0c8' }, 'Nữ Thần', 'Lửa Pele');
});

/* ---------- 5 sao ---------- */
the('Māui', () => {
  const base = nen(743, [[0,'#1c1458'],[16,'#54308c'],[32,'#e06070'],[46,'#ffc860']], '#fff0e0', 34);
  toaSang(32, 24, '#3c2478', 28, 12); toaSang(32, 24, '#ffb860', 14, 18);
  ell(32, 24, 24, 24, (i, j) => checker(i, j) ? '#f89858' : null); trang(32, 22, 19, '#fff098', '#ffc060'); ell(32, 22, 14, 14, '#fffbd8');
  rect(2, 48, 60, 20, '#1c6c94'); for (let y = 50; y < 68; y += 3) for (let x = 3; x < 58; x += 9) rect(x + (y % 2) * 4, y, 4, 1, '#70d0d0');
  // đảo được kéo lên khỏi biển
  for (const [x, h] of [[9,1],[55,-1]]) { sprite(base, '#0c200c', () => { poly([[x - 9, 52],[x - 3, 40],[x + 3, 44],[x + 9, 52]], '#48904c'); }); dua(x - h * 2, 44, 11, h); ell(x, 53, 11, 2.4, '#d8f8ff'); }
  for (const s of [-1, 1]) sprite(base, '#043448', () => stroke([32+s*31,64], [32+s*27,50], [32+s*17,58], (t) => 3.6 - 2.8 * t, '#58d0d8'));
  doi(base, '#5c4434', '#c89860', 62, '#1c0c04');
  // móc câu thần và dây
  sprite(base, '#3a2404', () => { paint((x, y) => { const d = Math.hypot(x - 50, y - 25); return d <= 10 && d > 5.6 && !(x < 50 && y < 25); }, '#f8ecc8'); rect(56, 14, 4, 12, '#f8ecc8'); poly([[40,27],[45,22],[46,29]], '#f8ecc8'); });
  for (const [x, y] of [[56,27],[52,33],[47,33]]) px(x, y, '#c89850'); rect(55, 14, 6, 3, '#c83820');
  for (let t = 0; t <= 1; t += .02) { const x = 58 + (44 - 58) * t + Math.sin(t * 3.1) * 5, y = 13 + (-9) * t + Math.sin(t * 3.1) * -4; px(x, y, '#ffe8a0'); }
  for (const x of [25, 39]) sprite(base, '#1c0c04', () => { rect(x - 3, 52, 7, 11, '#b87444'); ell(x, 63, 5, 2.6, '#b87444'); });
  sprite(base, '#1c0c04', () => poly([[21,35],[43,35],[41,52],[23,52]], '#c88450'));
  line(32, 37, 32, 45, '#9c5c30'); for (const s of [-1, 1]) line(32+s*2, 42, 32+s*9, 40, '#9c5c30');
  for (const s of [-1, 1]) for (const [a, b] of [[8,37],[6,39],[4,37]]) px(32+s*a, b, '#2c3c54'); for (let x = 24; x < 30; x += 2) line(x, 36, x + 2, 40, '#2c3c54');
  sprite(base, '#04241c', () => poly([[22,48],[42,48],[45,58],[38,55],[32,60],[26,55],[19,58]], '#38a050'));
  for (let x = 25; x < 41; x += 4) line(x, 49, x - 1, 56, '#88e080'); rect(22, 47, 21, 3, '#c83820'); for (let x = 24; x < 42; x += 4) px(x, 48, '#ffd848');
  // tóc xoăn đen
  sprite(base, '#08040c', () => { for (const [x, y, r] of [[21,21,7],[43,21,7],[23,13,7],[41,13,7],[32,9,9],[19,30,5.4],[45,30,5.4]]) ell(x, y, r, r, '#241420'); });
  for (const [x, y] of [[22,11],[30,4],[39,9],[18,23],[44,25],[35,8]]) line(x, y, x + 3, y + 1, '#54344c');
  dauNguoi(base, 32, 23, '#c88450', { rx: 10.4, ry: 10.4, mau: '#2a1408' });
  sprite(base, '#08040c', () => poly([[22,19],[27,14],[32,17],[37,14],[42,19],[42,12],[22,12]], '#241420'));
  for (const s of [-1, 1]) { mat(32+s*4.6, 23, 2.2); line(32+s*2, 19, 32+s*8, 18, '#1c0c04'); line(32+s*2, 20, 32+s*8, 19, '#1c0c04'); maHong(32+s*7, 27); }
  line(27, 28, 30, 31, '#6c1c14'); line(30, 31, 34, 31, '#6c1c14'); line(34, 31, 37, 28, '#6c1c14'); line(29, 29, 35, 29, '#ffffff'); line(30, 30, 34, 30, '#ffffff');
  sprite(base, '#3a2404', () => { rect(22, 13, 21, 3, '#c83820'); }); for (let x = 24; x < 42; x += 4) px(x, 14, '#ffd848'); sprite(base, '#062c14', () => stroke([39,13], [46,6], [44,0], (t) => 2.4 - 1.8 * t, '#48d070'));
  sprite(base, '#3a2404', () => poly([[29,36],[35,36],[36,41],[32,44],[28,41]], '#f8ecc8')); px(32, 40, '#c89850'); line(27, 34, 31, 37, '#c83820'); line(37, 34, 33, 37, '#c83820');
  sprite(base, '#1c0c04', () => stroke([22,37], [10,38], [10,26], () => 3, '#c88450'));
  sprite(base, '#1c0c04', () => ell(10, 24, 3.6, 3.6, '#c88450'));
  sprite(base, '#1c0c04', () => stroke([42,37], [52,44], [56,31], () => 3, '#c88450'));
  sprite(base, '#1c0c04', () => ell(57, 28, 3.6, 3.6, '#c88450'));
  // mặt trời buộc dây trên tay
  sprite(base, '#8a3c04', () => ell(10, 14, 6, 6, '#ffc828')); ell(9, 13, 3, 3, '#fff098'); for (let k = 0; k < 8; k++) { const a = k * Math.PI / 4; px(10 + Math.cos(a) * 8.4, 14 + Math.sin(a) * 8.4, '#ffe878'); px(10 + Math.cos(a) * 9.6, 14 + Math.sin(a) * 9.6, '#ffc828'); } line(10, 20, 10, 24, '#ffe8a0'); line(5, 12, 15, 17, '#c87820');
  for (const [x, y] of [[19,62],[45,61],[14,58],[50,58],[32,66]]) { px(x, y, '#ffffff'); px(x, y - 1, '#c8f8ff'); }
  lapLanh([[24,5],[52,6],[5,34],[59,40],[16,46],[48,46]], '#fff8c0', true);
  chuGiua({ dark: '#14083c', trim: '#ffe070', edge: '#f8a040', plate: '#342070', text: '#fff6d0' }, 'Māui');
});
