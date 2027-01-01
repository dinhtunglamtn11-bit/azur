// Đồ vẽ dùng chung cho 5 bộ Anh, Nhật, Hàn, Pháp, Nghề: nhân vật, phong cảnh, bệ tên, mặt sau.
// Chỉ lấy hàm vẽ từ './the-but.js', không sửa file cũ.
import { W, H, layer, gieo, rnd, px, rect, paint, ell, poly, line, stroke, checker, bands, sprite, nen, mat, maHong, xong, may, toaSang, trang, GLYPH, lapLanh, L } from '../the-but.js';

GLYPH.Q = GLYPH.Q || ['0110', '1001', '1001', '1010', '0101'];
GLYPH['-'] = GLYPH['-'] || ['000', '000', '111', '000', '000'];

export const MAU_BO = {
  anh: { trim: '#e8eefc', edge: '#2f5fc0', plate: '#14244e', dark: '#060c24', text: '#f4f8ff' },
  nhat: { trim: '#ffe0ea', edge: '#e0709a', plate: '#52203a', dark: '#22081a', text: '#fff4f6' },
  han: { trim: '#d8fff0', edge: '#2aa884', plate: '#0f3c34', dark: '#031a16', text: '#f0fff8' },
  phap: { trim: '#eee0ff', edge: '#8a5cd0', plate: '#2c1a52', dark: '#110828', text: '#faf4ff' },
  nghe: { trim: '#ffe9a8', edge: '#b8902c', plate: '#1c1c22', dark: '#08080c', text: '#fff6d8' },
  viet: { trim: '#ffe0a0', edge: '#c8502c', plate: '#5a2010', dark: '#200a04', text: '#fff4d8' },
  dich: { trim: '#d0c8e8', edge: '#6c5c9c', plate: '#28203c', dark: '#0c0816', text: '#f4f0ff' },
};

export const DA = '#fcd4ac', VANG = '#ffcc38', VANG_SANG = '#fff0a0';
export const hai = (ve) => { ve(-1); ve(1); };

/* ---------- bệ tên ---------- */
export function beTen(k, a, b) {
  xong(k, a, b);
  // dấu thanh chồng mũ chạm viền bệ tên thì khoét viền quanh dấu
  for (let y = 66; y <= 75; y++) for (let x = 3; x <= 60; x++) {
    if (L[y * W + x] !== k.text) continue;
    for (let j = -1; j <= 1; j++) for (let i = -1; i <= 1; i++) if (L[(y + j) * W + x + i] === k.trim) L[(y + j) * W + x + i] = k.dark;
  }
}

/* ---------- trời ---------- */
const TROI = {
  dem: ['#0a0c2c', '#18205c', '#2c3c84', '#5468a8'], khuya: ['#040418', '#101040', '#241c60', '#48307c'],
  hoanghon: ['#2c1450', '#803070', '#e06858', '#f8b060'], binhminh: ['#3c4c8c', '#8878ac', '#f0a0a0', '#ffd8a8'],
  ngay: ['#3878c8', '#60a0dc', '#98ccf0', '#e0f4ff'], rung: ['#062420', '#0c4838', '#2c7850', '#90c878'],
  bien: ['#082850', '#105080', '#2888ac', '#90d8d8'], tim: ['#180838', '#3c1868', '#743898', '#c070b0'],
  do: ['#24040c', '#681018', '#b83020', '#f08030'], xam: ['#20242c', '#3c4450', '#687480', '#a8b4bc'],
  hong: ['#6c2c60', '#b85088', '#f088a0', '#ffd0c8'], vang: ['#6c3408', '#b86c14', '#e8a830', '#ffe488'],
  ngoc: ['#06343c', '#0c6464', '#30a088', '#a8e8c0'], suong: ['#2c4054', '#54707c', '#90aca8', '#d8e4d8'],
};
export const troi = (hat, ten, so = 24) => { const c = TROI[ten]; return nen(hat, [[0, c[0]], [17, c[1]], [33, c[2]], [48, c[3]]], '#e8f0ff', so); };
export const hao = (x, y, sao, c1, c2, c3) => { toaSang(x, y, c1, 24, 12); if (sao >= 4) toaSang(x, y, c2, 12, 20); if (sao >= 5) toaSang(x, y, c3, 8, 26); };

/* ---------- phong cảnh ---------- */
export const dat = (c, hi, y = 62, vien = '#140c14') => { rect(0, y, W, H - y, c); line(0, y - 1, 63, y - 1, vien); line(0, y, 63, y, hi); for (let i = 0; i < 26; i++) px(3 + rnd() * 58, y + 2 + rnd() * 9, hi); };
export const nui = (x, y, w, h, c, hi) => { poly([[x - w, y], [x - w * .45, y - h * .6], [x, y - h], [x + w * .35, y - h * .65], [x + w, y]], c); line(x - w * .45, y - h * .6, x, y - h, hi); line(x, y - h, x + w * .35, y - h * .65, hi); };
export const thong = (x, y, h, c, hi) => { rect(x - 1, y - 4, 2, 5, '#3c2414'); for (let i = 0; i < 3; i++) { const b = y - 3 - i * h * .24, r = h * (.34 - i * .07); poly([[x - r, b], [x, b - h * .44], [x + r, b]], c); line(x - r, b, x, b - h * .44, hi); } };
export const cayTron = (x, y, r, c, hi, than = '#4c2c18') => { rect(x - 1, y, 3, 62 - y, than); ell(x, y, r, r * .85, c); ell(x - r * .35, y - r * .35, r * .5, r * .35, hi); ell(x + r * .5, y + r * .2, r * .55, r * .5, c); };
export const lauDai = (x, y, c, mai, cua = '#ffd860') => {
  rect(x - 9, y - 12, 19, 12, c); for (let i = -9; i <= 7; i += 4) rect(x + i, y - 15, 3, 3, c);
  for (const s of [-12, 8]) { rect(x + s, y - 21, 6, 21, c); poly([[x + s - 1, y - 21], [x + s + 3, y - 29], [x + s + 7, y - 21]], mai); px(x + s + 2, y - 16, cua); px(x + s + 2, y - 10, cua); }
  rect(x - 2, y - 6, 4, 6, '#24140c'); px(x - 5, y - 8, cua); px(x + 4, y - 8, cua);
};
export const bien = (y, c, hi) => { rect(0, y, W, 80 - y, c); line(0, y, 63, y, hi); for (let j = y + 3; j < 70; j += 4) for (let i = (j % 8 === y % 8 ? 2 : 7); i < 60; i += 11) { line(i, j + 1, i + 2, j, hi); line(i + 2, j, i + 4, j + 1, hi); } };
export const vanGo = (y, c, ke) => { rect(0, y, W, H - y, c); line(0, y, 63, y, ke); for (let j = y + 4; j < 74; j += 4) line(0, j, 63, j, ke); for (let j = y; j < 74; j += 4) px(((j * 7) % 50) + 7, j + 2, ke); };
export const gach = (y0, y1, c, ke) => { rect(0, y0, W, y1 - y0, c); for (let y = y0; y < y1; y += 6) { line(0, y, 63, y, ke); for (let x = (((y - y0) / 6) % 2 ? 4 : 10); x < 62; x += 12) line(x, y, x, Math.min(y1 - 1, y + 5), ke); } };
export const roi = (so, c1, c2, y0 = 4, y1 = 62) => { for (let i = 0; i < so; i++) { const x = 4 + rnd() * 55, y = y0 + rnd() * (y1 - y0); px(x, y, c1); px(x + 1, y, i % 2 ? c2 : c1); if (i % 3 === 0) px(x + 1, y + 1, c2); } };
export const chamSang = (so, c1, c2, y0 = 6, y1 = 62) => { for (let i = 0; i < so; i++) { const x = 4 + rnd() * 56, y = y0 + rnd() * (y1 - y0); px(x, y, c1); if (i % 3 === 0) px(x, y - 1, c2); } };
export const longDen = (base, x, y, c = '#e83828') => { line(x, 2, x, y - 5, '#3a1408'); sprite(base, '#3a0808', () => { ell(x, y, 4, 4.4, c); rect(x - 2, y - 5, 5, 2, VANG); rect(x - 2, y + 4, 5, 2, VANG); }); line(x, y - 3, x, y + 3, '#ffd880'); line(x, y + 6, x, y + 9, VANG); };
export const vong = (cx, cy, rx, ry, c, buoc = .07) => { for (let a = 0; a < 6.283; a += buoc) px(cx + Math.cos(a) * rx, cy + Math.sin(a) * ry, c); };

/* ---------- đồ vật ---------- */
export const tayVe = (base, a, b, d, ao, da = DA, r = 2.3) => sprite(base, '#241018', () => { stroke(a, b, d, (t) => r + t * .7, ao); ell(d[0], d[1], 2.5, 2.5, da); });
export const kiem = (base, x0, y0, x1, y1, luoi = '#e8f4ff', chuoi = '#8a2820') => { const dx = x1 - x0, dy = y1 - y0, d = Math.hypot(dx, dy) || 1, ux = dx / d, uy = dy / d; sprite(base, '#182040', () => { stroke([x0 + ux * 5, y0 + uy * 5], [(x0 + x1) / 2 + ux * 2, (y0 + y1) / 2 + uy * 2], [x1, y1], (t) => 1.3 - t * .7, luoi); line(x0, y0, x0 + ux * 4, y0 + uy * 4, chuoi); line(x0 + ux * 5 - uy * 3.4, y0 + uy * 5 + ux * 3.4, x0 + ux * 5 + uy * 3.4, y0 + uy * 5 - ux * 3.4, VANG); }); };
export const gay = (base, x0, y0, x1, y1, ngoc, c = '#8c5c30') => { sprite(base, '#1c0c04', () => line(x0, y0, x1, y1, c)); sprite(base, '#241438', () => ell(x1, y1, 3, 3, ngoc)); px(x1 - 1, y1 - 1, '#ffffff'); };
export const sachMo = (base, x, y, bia, chu = '#8c6c48') => { sprite(base, '#2c1408', () => { poly([[x - 12, y - 4], [x, y - 1], [x + 12, y - 4], [x + 12, y + 6], [x, y + 9], [x - 12, y + 6]], bia); }); poly([[x - 10, y - 4], [x - 1, y - 1], [x - 1, y + 6], [x - 10, y + 3]], '#fff4d8'); poly([[x + 10, y - 4], [x + 1, y - 1], [x + 1, y + 6], [x + 10, y + 3]], '#fff4d8'); for (let j = 0; j < 4; j += 2) { line(x - 8, y - 1 + j, x - 3, y + 1 + j, chu); line(x + 8, y - 1 + j, x + 3, y + 1 + j, chu); } };
export const lua = (base, x, y, r, ngoai = '#ff6818', trong = '#ffe060') => { sprite(base, '#8c1c08', () => poly([[x - r, y], [x - r * .7, y - r], [x - r * .2, y - r * .7], [x, y - r * 2.2], [x + r * .4, y - r], [x + r * .9, y - r * 1.4], [x + r, y], [x, y + r * .7]], ngoai)); ell(x, y - r * .1, r * .45, r * .55, trong); };
export const quaCau = (base, x, y, r, c, sang, vien = '#241438') => { paint((i, j) => checker(i, j) && (i - x) ** 2 + (j - y) ** 2 <= (r + 2.4) ** 2, sang, x - r - 3, y - r - 3, x + r + 3, y + r + 3); sprite(base, vien, () => ell(x, y, r, r, c)); ell(x - r * .35, y - r * .35, r * .3, r * .25, '#ffffff'); };

/* ---------- nhân vật chibi ---------- */
export function mat2(x, y, kieu, mauMat) {
  if (kieu === 'nham') hai((s) => { line(x + s * 2, y + 1, x + s * 4, y + 2, '#2c1c1c'); line(x + s * 4, y + 2, x + s * 6, y + 1, '#2c1c1c'); });
  else if (kieu === 'cuoi') hai((s) => { line(x + s * 2, y + 2, x + s * 4, y, '#2c1c1c'); line(x + s * 4, y, x + s * 6, y + 2, '#2c1c1c'); });
  else hai((s) => mat(x + s * 4.4, y + 1, 2, mauMat));
  if (kieu === 'gian') hai((s) => line(x + s * 1.6, y - 2, x + s * 7, y - 4, '#2c1008'));
  hai((s) => maHong(x + s * 7.4, y + 5));
}

export function chibi(base, o = {}) {
  const { x = 32, y = 26, da = DA, mauMat = '#2c1c1c', kieuMat = 'mo', ao = '#4c6cb0', ao2 = '#f4ecd8', dai = VANG, vien = '#241018',
    kieu = 'tunic', toc = 'ngan', mauToc = '#2c2028', choang = null, giay = '#3a2014', mieng = 'cuoi' } = o;
  const X = (v) => x + v - 32, Y = (v) => y + v - 26;
  const P = (ds) => ds.map(([a, b]) => [X(a), Y(b)]);
  if (choang) { sprite(base, vien, () => poly(P([[23, 34], [41, 34], [52, 50], [56, 63], [44, 60], [32, 64], [20, 60], [8, 63], [12, 50]]), choang)); }
  // tóc phía sau
  if (toc === 'dai' || toc === 'duoi') sprite(base, '#100808', () => poly(P([[20, 22], [24, 14], [40, 14], [44, 22], [47, 46], [41, 43], [41, 27], [23, 27], [23, 43], [17, 46]]), mauToc));
  if (toc === 'xoan') sprite(base, '#100808', () => { for (const [a, b, r] of [[21, 24, 6], [43, 24, 6], [20, 33, 5.4], [44, 33, 5.4], [22, 41, 4.4], [42, 41, 4.4], [32, 18, 9]]) ell(X(a), Y(b), r, r, mauToc); });
  if (toc === 'bob') sprite(base, '#100808', () => poly(P([[20, 22], [24, 14], [40, 14], [44, 22], [45, 36], [39, 34], [39, 26], [25, 26], [25, 34], [19, 36]]), mauToc));
  // chân
  if (kieu === 'tunic' || kieu === 'giap' || kieu === 'coat') hai((s) => sprite(base, vien, () => { rect(X(29 + s * 6), Y(55), 6, 8, kieu === 'giap' ? '#8890a8' : '#4c3438'); ell(X(32 + s * 6), Y(63), 4.6, 2.4, giay); }));
  // thân
  if (kieu === 'tunic' || kieu === 'giap') {
    sprite(base, vien, () => poly(P([[23, 35], [41, 35], [40, 46], [45, 57], [19, 57], [24, 46]]), ao));
    line(X(28), Y(35), X(32), Y(40), ao2); line(X(36), Y(35), X(32), Y(40), ao2);
    rect(X(23), Y(46), 19, 3, dai);
    if (kieu === 'giap') { for (let j = 38; j < 45; j += 3) for (let i = 25 + (j % 2) * 2; i < 39; i += 4) { px(X(i), Y(j), '#687088'); px(X(i + 1), Y(j + 1), '#687088'); px(X(i + 2), Y(j), '#687088'); } hai((s) => sprite(base, vien, () => ell(X(32 + s * 10), Y(37), 4.6, 3.8, dai))); }
  } else if (kieu === 'robe' || kieu === 'kimono') {
    sprite(base, vien, () => poly(P([[23, 35], [41, 35], [40, 46], [47, 64], [17, 64], [24, 46]]), ao));
    line(X(27), Y(35), X(36), Y(45), ao2); line(X(28), Y(35), X(37), Y(45), ao2); line(X(37), Y(35), X(33), Y(40), ao2);
    if (kieu === 'kimono') { rect(X(23), Y(44), 19, 7, dai); line(X(23), Y(47), X(41), Y(47), ao2); line(X(32), Y(51), X(32), Y(63), ao2); }
    else { rect(X(23), Y(46), 19, 3, dai); rect(X(30), Y(49), 4, 12, dai); }
  } else if (kieu === 'vay') {
    sprite(base, vien, () => poly(P([[25, 35], [39, 35], [37, 46], [50, 64], [14, 64], [27, 46]]), ao));
    rect(X(27), Y(45), 11, 2, dai); line(X(28), Y(35), X(32), Y(39), ao2); line(X(36), Y(35), X(32), Y(39), ao2);
    for (const i of [-8, 0, 8]) line(X(32 + i * .3), Y(48), X(32 + i), Y(62), ao2);
  } else if (kieu === 'hanbok') {
    sprite(base, vien, () => poly(P([[25, 40], [39, 40], [46, 50], [50, 64], [14, 64], [18, 50]]), ao));
    for (const i of [-10, -3, 4, 11]) line(X(32 + i * .5), Y(45), X(32 + i), Y(62), '#ffffff30'.slice(0, 7));
    sprite(base, vien, () => poly(P([[23, 34], [41, 34], [40, 43], [24, 43]]), ao2));
    line(X(28), Y(34), X(35), Y(42), dai); line(X(29), Y(34), X(36), Y(42), dai); line(X(35), Y(42), X(33), Y(52), dai); line(X(36), Y(42), X(37), Y(50), dai);
  } else if (kieu === 'coat') {
    sprite(base, vien, () => poly(P([[22, 35], [42, 35], [42, 47], [46, 60], [18, 60], [22, 47]]), ao));
    poly(P([[28, 35], [36, 35], [32, 46]]), ao2); line(X(27), Y(35), X(31), Y(46), dai); line(X(37), Y(35), X(33), Y(46), dai);
    for (let j = 49; j < 59; j += 4) { px(X(29), Y(j), dai); px(X(35), Y(j), dai); } line(X(32), Y(47), X(32), Y(59), vien);
  }
  // đầu
  sprite(base, vien, () => ell(x, y, 10, 10, da));
  mat2(x, y, kieuMat, mauMat);
  if (mieng === 'cuoi') { line(x - 2, y + 7, x, y + 8, '#8a3830'); line(x, y + 8, x + 2, y + 7, '#8a3830'); }
  else if (mieng === 'mo') ell(x, y + 7.4, 2, 1.6, '#8a2830');
  else line(x - 1, y + 7, x + 1, y + 7, '#8a3830');
  // tóc phía trước
  if (toc !== 'troc') {
    sprite(base, '#100808', () => poly(P([[22, 24], [23, 17], [28, 14], [36, 14], [41, 17], [42, 24], [38, 20], [35, 22], [31, 18], [27, 22], [25, 20]]), mauToc));
    if (toc === 'bui') sprite(base, '#100808', () => ell(x, Y(12), 4.6, 4, mauToc));
    if (toc === 'haibui') hai((s) => sprite(base, '#100808', () => ell(x + s * 9, Y(15), 4, 4, mauToc)));
    if (toc === 'duoi') sprite(base, '#100808', () => stroke([X(40), Y(16)], [X(52), Y(18)], [X(50), Y(34)], (t) => 3 * (1 - t) + .6, mauToc));
  }
}

/* ---------- thú ngồi: mèo, cáo, chồn, sói ---------- */
export function thu(base, o = {}) {
  const { x = 32, y = 34, mau = '#c8885c', bung = '#f8e8c8', vien = '#241008', tai = 'nhon', mauTai = '#f090a0', mauMat = '#1c1014', r = 11 } = o;
  const k = r / 11;
  sprite(base, vien, () => poly([[x - 9 * k, y + 8 * k], [x + 9 * k, y + 8 * k], [x + 13 * k, y + 29 * k], [x - 13 * k, y + 29 * k]], mau));
  ell(x, y + 21 * k, 7 * k, 8 * k, bung);
  hai((s) => sprite(base, vien, () => ell(x + s * 6 * k, y + 29 * k, 4.4 * k, 2.6 * k, bung)));
  hai((s) => {
    sprite(base, vien, () => { if (tai === 'nhon') poly([[x + s * 3 * k, y - 8 * k], [x + s * 12 * k, y - 17 * k], [x + s * 12 * k, y - 2 * k]], mau); else if (tai === 'dai') ell(x + s * 6 * k, y - 15 * k, 3.4 * k, 9 * k, mau); else ell(x + s * 9 * k, y - 8 * k, 4.6 * k, 4.6 * k, mau); });
    if (tai === 'nhon') poly([[x + s * 6 * k, y - 8 * k], [x + s * 10.5 * k, y - 13 * k], [x + s * 10.5 * k, y - 5 * k]], mauTai); else if (tai === 'dai') ell(x + s * 6 * k, y - 15 * k, 1.4 * k, 6 * k, mauTai); else ell(x + s * 9 * k, y - 8 * k, 2 * k, 2 * k, mauTai);
  });
  sprite(base, vien, () => ell(x, y, 12 * k, 10 * k, mau));
  ell(x, y + 4.4 * k, 7 * k, 4.6 * k, bung);
  hai((s) => { mat(x + s * 5.4 * k, y - 1, 2.2 * k, mauMat); maHong(x + s * 8 * k, y + 3); });
  ell(x, y + 2.6 * k, 1.6, 1.1, '#2c1418'); line(x, y + 4 * k, x - 2, y + 6 * k, '#2c1418'); line(x, y + 4 * k, x + 2, y + 6 * k, '#2c1418');
}

/* ---------- mặt sau ---------- */
const pha = (a, b, t) => '#' + [1, 3, 5].map((i) => Math.round(parseInt(a.slice(i, i + 2), 16) * (1 - t) + parseInt(b.slice(i, i + 2), 16) * t).toString(16).padStart(2, '0')).join('');
const SAO_HINH = ['..1..', '..1..', '11111', '.111.', '.1.1.'];
const veSao = (x, y, c, bong) => { for (const [d, mau] of [[1, bong], [0, c]]) SAO_HINH.forEach((r, j) => [...r].forEach((v, i) => { if (v === '1') px(x + i + d, y + j + d, mau); })); };
export const O_CHU = { ten: { x: 6, y: 7, w: 52, h: 14 }, than: { x: 7, y: 31, w: 50, h: 46 }, cong: { x: 17, y: 81, w: 11, h: 10 }, mau: { x: 47, y: 81, w: 11, h: 10 } };

export function veMatSau(bo, sao = 1, coSo = true) {
  const k = MAU_BO[bo], base = layer();
  sprite(base, null, () => {}); // đặt lớp vẽ về nền này
  gieo(2000 + sao);
  bands([[0, pha(k.plate, k.edge, .22)], [24, pha(k.plate, k.edge, .12)], [52, k.plate], [76, pha(k.plate, k.dark, .45)]]);
  const chim = pha(k.plate, k.edge, .45);
  // hoa văn chìm, mỗi bộ một kiểu
  const HOA = {
    anh: [[0, -2], [0, -1], [-2, 0], [-1, 0], [0, 0], [1, 0], [2, 0], [0, 1], [0, 2]],
    nhat: [[0, -2], [-2, -1], [2, -1], [0, 0], [-1, 2], [1, 2]],
    han: [[-1, -2], [0, -2], [1, -2], [-2, -1], [2, 0], [-2, 1], [-1, 2], [0, 2], [1, 2], [0, 0]],
    phap: [[0, -3], [0, -2], [0, -1], [0, 0], [-2, -1], [-1, 0], [2, -1], [1, 0], [0, 1], [-1, 2], [1, 2]],
    nghe: [[0, -3], [0, -2], [0, -1], [0, 0], [0, 1], [-1, -2], [1, -2], [-2, 0], [2, 0], [-1, 1], [1, 1]],
    viet: [[0, -3], [0, -2], [0, 2], [0, 3], [-3, 0], [-2, 0], [2, 0], [3, 0], [0, 0], [-2, -2], [2, -2], [-2, 2], [2, 2]],
    dich: [[0, -2], [-1, -1], [1, -1], [-2, 0], [2, 0], [-1, 1], [1, 1], [0, 2]],
  }[bo];
  for (let y = 10; y < 94; y += 12) for (let x = ((y - 10) % 24 === 0 ? 8 : 16); x < 60; x += 16) for (const [a, b] of HOA) px(x + a, y + b, chim);
  sprite(base, k.dark, () => rect(5, 6, 54, 16, k.trim));
  rect(6, 7, 52, 14, k.plate); line(7, 8, 56, 8, pha(k.plate, k.edge, .4));
  const rong = sao * 7 - 2;
  for (let i = 0; i < sao; i++) veSao(32 - Math.floor(rong / 2) + i * 7, 24, '#ffe060', k.dark);
  sprite(base, k.dark, () => { rect(5, 31, 54, 46, '#f4e8c8'); rect(6, 30, 52, 48, '#f4e8c8'); });
  for (let i = 0; i < 90; i++) px(7 + rnd() * 50, 32 + rnd() * 44, '#e8d8ac');
  for (const [x, y, dx, dy] of [[6, 31, 1, 1], [57, 31, -1, 1], [6, 76, 1, -1], [57, 76, -1, -1]]) for (const [a, b] of [[0, 0], [1, 0], [2, 0], [3, 0], [0, 1], [0, 2], [0, 3], [2, 2]]) px(x + a * dx, y + b * dy, k.edge);
  if (coSo) {
    kiem(base, 7, 91, 15, 81, '#f0f8ff', '#c83828');
    sprite(base, k.dark, () => rect(17, 81, 11, 10, k.dark));
    sprite(base, k.dark, () => { ell(38.5, 84, 2.8, 2.6, '#ff5060'); ell(42.5, 84, 2.8, 2.6, '#ff5060'); poly([[35.6, 85], [45.4, 85], [40.5, 91]], '#ff5060'); });
    px(37, 83, '#ffd0d4');
    sprite(base, k.dark, () => rect(47, 81, 11, 10, k.dark));
  } else {
    for (let x = 14; x <= 50; x++) px(x, 86, k.trim);
    sprite(base, k.dark, () => ell(32, 86, 6, 5.4, k.edge));
    ell(32, 86, 3.6, 3.2, k.trim); ell(32, 86, 1.6, 1.4, k.edge);
  }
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
