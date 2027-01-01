// Phụ kiện ngoài 78 lá: mặt úp, xúc xắc, dấu, biểu tượng, xu, rương, hiệu ứng mở thẻ, bàn đấu, lá tham chiếu.
// Chỉ lấy hàm vẽ từ './the-but.js'. Chỗ không vẽ là trong suốt.
import { W, H, layer, gieo, rnd, px, rect, paint, ell, poly, line, stroke, checker, bands, sprite, chuViet, toaSang } from '../the-but.js';
import { MAU_BO, beTen, troi, hao, dat, vong, lua } from './the-ve-chung.js';

export const PHU_KIEN = [];
const them = (nhom, ma, ten, w, h, ve) => PHU_KIEN.push({ nhom, ma, ten, w, h, ve });
const DA_VE = new Map();
export function vePhuKien(ma) {
  const p = PHU_KIEN.find((x) => x.ma === ma);
  if (!p) return null;
  let diem = DA_VE.get(ma);
  if (!diem) {
    const base = layer();
    sprite(base, null, () => {}); // đặt lớp vẽ về nền này
    p.ve(base);
    DA_VE.set(ma, diem = base);
  }
  const cv = document.createElement('canvas');
  cv.width = p.w; cv.height = p.h; cv.setAttribute('role', 'img'); cv.setAttribute('aria-label', p.ten);
  const g = cv.getContext('2d');
  diem.forEach((c, i) => { const x = i % W, y = Math.floor(i / W); if (c && x < p.w && y < p.h) { g.fillStyle = c; g.fillRect(x, y, 1, 1); } });
  return cv;
}

const BO = [
  ['trung', 'Tiếng Trung', 'Trung', { trim: '#ffd978', edge: '#c0342c', plate: '#5a1418', dark: '#220406', text: '#fff4c8' }],
  ['anh', 'Tiếng Anh', 'Anh', MAU_BO.anh], ['nhat', 'Tiếng Nhật', 'Nhật', MAU_BO.nhat], ['han', 'Tiếng Hàn', 'Hàn', MAU_BO.han],
  ['phap', 'Tiếng Pháp', 'Pháp', MAU_BO.phap], ['nghe', 'BC + HSKK + TOEIC', 'Nghề', MAU_BO.nghe],
  ['viet', 'Lạc Hồng', 'Lạc Hồng', MAU_BO.viet], ['dich', 'Quái', 'Quái', MAU_BO.dich],
];

/* ---------- huy hiệu từng bộ, tâm (x, y), cỡ k (1 ≈ 14x14) ---------- */
function huy(base, bo, x, y, k, c, vien) {
  const P = (ds) => ds.map(([a, b]) => [x + a * k, y + b * k]);
  sprite(base, vien, () => {
    if (bo === 'trung') { // đèn lồng
      ell(x, y, 6 * k, 5 * k, c); rect(x - 3 * k, y - 7 * k, 6 * k + 1, 2 * k, c); rect(x - 3 * k, y + 5 * k, 6 * k + 1, 2 * k, c); line(x, y + 7 * k, x, y + 9 * k, c);
    } else if (bo === 'anh') { // vương miện
      poly(P([[-7, 5], [-7, -4], [-3.5, 0], [0, -7], [3.5, 0], [7.5, -4], [7.5, 5]]), c); rect(x - 7 * k, y + 6 * k, 14 * k + 1, 2 * k, c);
    } else if (bo === 'nhat') { // cổng torii
      rect(x - 8 * k, y - 6 * k, 16 * k + 1, 2 * k, c); rect(x - 6 * k, y - 2 * k, 12 * k + 1, 1.5 * k, c); rect(x - 5 * k, y - 4 * k, 2 * k, 12 * k, c); rect(x + 3 * k + 1, y - 4 * k, 2 * k, 12 * k, c);
    } else if (bo === 'han') { // hoa sen
      poly(P([[0, -7], [3, -1], [0, 4], [-3, -1]]), c); for (const s of [-1, 1]) { poly(P([[s * 7, -3], [s * 5, 4], [s * 1, 5], [s * 3, 0]]), c); poly(P([[s * 9, 2], [s * 5, 6], [s * 1, 6]]), c); } rect(x - 5 * k, y + 7 * k, 10 * k + 1, k, c);
    } else if (bo === 'phap') { // bông hồng
      ell(x, y - 2 * k, 5.4 * k, 5 * k, c); line(x, y + 3 * k, x, y + 8 * k, c); line(x + k, y + 3 * k, x + k, y + 8 * k, c); poly(P([[1, 6], [6, 3], [5, 7]]), c); poly(P([[0, 7], [-5, 4], [-4, 8]]), c);
    } else if (bo === 'viet') { // mặt trống đồng: sao nhiều cánh trong vành
      vong(x, y, 7 * k, 7 * k, c, .04); vong(x, y, 6.2 * k, 6.2 * k, c, .04); poly(P(Array.from({ length: 16 }, (_, i) => { const a = i * Math.PI / 8, r = i % 2 ? 2 : 5; return [Math.cos(a) * r, Math.sin(a) * r]; })), c);
    } else if (bo === 'dich') { // sọ có sừng
      ell(x, y, 5.4 * k, 5 * k, c); rect(x - 3 * k, y + 3 * k, 6 * k + 1, 4 * k, c); for (const s of [-1, 1]) poly(P([[s * 3, -4], [s * 8, -8], [s * 6, -1]]), c);
    } else { // mỏ neo
      rect(x - k / 2, y - 5 * k, k + 1, 12 * k, c); rect(x - 4 * k, y - 3 * k, 8 * k + 1, k + 1, c); vong(x, y - 7 * k, 2 * k, 2 * k, c, .2);
      for (let a = .25; a < 2.9; a += .06) ell(x + Math.cos(a) * 6 * k, y + 1 * k + Math.sin(a) * 6 * k, k * .8, k * .8, c);
      for (const s of [-1, 1]) poly(P([[s * 8, 1], [s * 3.5, 1], [s * 6, 5]]), c);
    }
  });
  if (bo === 'trung') { for (const d of [-3, 0, 3]) line(x + d * k, y - 4 * k, x + d * k, y + 4 * k, vien); }
  if (bo === 'dich') for (const s of [-1, 1]) ell(x + s * 2.2 * k, y, 1.3 * k, 1.5 * k, vien);
  if (bo === 'phap') { vong(x, y - 2 * k, 3 * k, 2.6 * k, vien, .25); px(x, y - 2 * k, vien); }
}

/* ---------- mặt úp ---------- */
// tên tộc bài in trên mặt úp, dịch từ tên bộ gốc trong file Excel
export const TOC = { trung: 'Thiết Nhân', anh: 'Ngân Xà', nhat: 'Sương Vệ', han: 'Huyết Lâm', phap: 'Vân Hải', nghe: 'Bóng Viros', viet: 'Lạc Hồng', dich: 'Quái Thú' };
for (const [bo, tenBo, chu, k] of BO) them('Mặt úp', `up-${bo}`, `Mặt úp · ${tenBo}`, 64, 96, (base) => {
  rect(0, 0, W, H, k.plate);
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if ((x + y) % 10 === 0 || (x - y + 100) % 10 === 0) px(x, y, k.dark);
  for (let y = 5; y < 92; y += 10) for (let x = (y % 20 === 5 ? 5 : 10); x < 62; x += 10) px(x, y, k.edge);
  toaSang(32, 42, k.edge, 16, 20);
  sprite(base, k.dark, () => ell(32, 42, 21, 21, k.trim));
  ell(32, 42, 19, 19, k.edge); ell(32, 42, 17, 17, k.plate);
  huy(base, bo, 32, 42, 1.6, k.trim, k.dark);
  sprite(base, k.dark, () => rect(5, 69, 54, 15, k.trim)); rect(6, 70, 52, 13, k.plate);
  chuViet(TOC[bo], 74, k.text, k.dark);
  paint((x, y) => x < 2 || x > 61 || y < 2 || y > 93, k.dark);
  paint((x, y) => (x === 2 || x === 61) && y >= 2 && y <= 93 || (y === 2 || y === 93) && x >= 2 && x <= 61, k.trim);
  paint((x, y) => x === 0 || x === 63 || y === 0 || y === 95, k.edge);
  for (const [x, y] of [[6, 6], [57, 6], [6, 89], [57, 89]]) { poly([[x - 3, y], [x, y - 3], [x + 3, y], [x, y + 3]], k.trim); px(x, y, k.edge); }
});

/* ---------- xúc xắc 24x24 ---------- */
const XX = [
  ['tunhien', 'Tự Nhiên', '#3c9c48', '#1c5428', '#90e080'], ['mehoac', 'Mê Hoặc', '#d8508c', '#7c2050', '#ffa8cc'],
  ['lenghi', 'Lễ Nghi', '#c83c30', '#701810', '#ff9878'], ['aoanh', 'Ảo Ảnh', '#7850c8', '#3c2474', '#c0a0ff'],
  ['dongcam', 'Đồng Cảm', '#2c80c0', '#10446c', '#90d0ff'], ['thoigian', 'Thời Gian', '#a87c3c', '#5c3c14', '#e8c888'],
  ['thanthanh', 'Thần Thánh', '#f0982c', '#8c4808', '#ffe0a0'],
];
function kiHieu(loai, c, vien, base) {
  sprite(base, vien, () => {
    if (loai === 'tunhien') { poly([[6, 17], [7, 10], [12, 7], [18, 6], [17, 12], [14, 16], [9, 17]], c); line(5, 19, 8, 16, c); }
    else if (loai === 'mehoac') { ell(9, 10, 3.4, 3.2, c); ell(15, 10, 3.4, 3.2, c); poly([[6, 11], [19, 11], [12.5, 18.5]], c); }
    else if (loai === 'lenghi') { rect(9, 14, 7, 5, c); poly([[12, 4], [16, 10], [12, 13], [8, 10]], c); ell(12, 10, 3.4, 3, c); }
    else if (loai === 'aoanh') { poly([[4, 12], [8, 8], [12, 7], [16, 8], [20, 12], [16, 16], [12, 17], [8, 16]], c); }
    else if (loai === 'dongcam') { paint((x, y) => [[9.5, 9.5], [14.5, 14.5]].some(([a, b]) => { const d = Math.hypot(x - a, y - b); return d <= 5 && d >= 3.2; }), c, 0, 0, 23, 23); }
    else if (loai === 'thanthanh') { poly([[12, 3], [14, 9], [20, 12], [14, 14], [12, 20], [10, 14], [4, 12], [10, 9]], c); for (const [x, y] of [[6, 6], [18, 6], [6, 18], [18, 18]]) px(x, y, c); }
    else { poly([[7, 5], [18, 5], [18, 7], [13.5, 12], [18, 17], [18, 19], [7, 19], [7, 17], [11.5, 12], [7, 7]], c); }
  });
  if (loai === 'tunhien') line(8, 15, 15, 9, vien);
  if (loai === 'aoanh') { ell(12, 12, 3, 3, vien); px(11, 11, '#ffffff'); }
  if (loai === 'lenghi') { ell(12, 10, 1.4, 1.8, vien); line(9, 14, 15, 14, vien); }
  if (loai === 'thoigian') { line(10, 8, 15, 8, vien); line(12, 12, 13, 12, vien); line(10, 17, 15, 17, vien); }
}
for (const [loai, ten, c, dam, sang] of XX) for (const [mat, tenMat] of [['coban', 'cơ bản'], ['lop', 'mặt lớp'], ['manh', 'mặt mạnh']]) {
  them('Xúc xắc', `xx-${loai}-${mat}`, `${ten} · ${tenMat}`, 24, 24, (base) => {
    const manh = mat === 'manh';
    sprite(base, '#100810', () => { rect(3, 2, 18, 20, manh ? '#ffd838' : c); rect(2, 3, 20, 18, manh ? '#ffd838' : c); });
    if (manh) rect(4, 4, 16, 16, dam); else { rect(4, 3, 16, 1, sang); rect(3, 4, 1, 15, sang); rect(4, 20, 16, 1, dam); rect(20, 4, 1, 16, dam); }
    if (mat === 'coban') { sprite(base, dam, () => ell(12, 12, 3.6, 3.6, sang)); px(11, 10, '#ffffff'); return; }
    kiHieu(loai, manh ? '#fff6c0' : '#ffffff', manh ? '#100810' : dam, base);
    if (manh) for (const [x, y] of [[5, 5], [18, 5], [5, 18], [18, 18]]) { px(x, y, '#ffffff'); px(x + 1, y, '#ffd838'); px(x - 1, y, '#ffd838'); px(x, y + 1, '#ffd838'); px(x, y - 1, '#ffd838'); }
  });
}

/* ---------- dấu (token) 24x24 ---------- */
const dia = (base, c, dam, sang) => { sprite(base, '#100810', () => ell(11.5, 11.5, 10.5, 10.5, dam)); ell(11.5, 11.5, 8.5, 8.5, c); vong(11.5, 11.5, 7, 7, sang, .5); };
them('Dấu', 'dau-bithuong', 'Dấu bị thương', 24, 24, (base) => { dia(base, '#a81c28', '#5c0810', '#e85860'); sprite(base, '#3c0408', () => { poly([[12, 4], [16, 12], [8, 12]], '#ff5860'); ell(12, 13.5, 4.4, 4.4, '#ff5860'); }); px(10, 12, '#ffd0d0'); px(10, 13, '#ffd0d0'); });
them('Dấu', 'dau-kietsuc', 'Dấu kiệt sức', 24, 24, (base) => { dia(base, '#4c4478', '#242040', '#8880b8'); const z = (x, y, n, c) => { line(x, y, x + n, y, c); line(x + n, y, x, y + n, c); line(x, y + n, x + n, y + n, c); }; sprite(base, '#141028', () => { z(6, 11, 6, '#e8f0ff'); z(14, 5, 4, '#a8d8ff'); }); });
them('Dấu', 'dau-trangthai', 'Dấu trạng thái', 24, 24, (base) => { dia(base, '#186c78', '#083840', '#48b0b8'); sprite(base, '#042c30', () => poly([[12, 4], [18, 10], [12, 19], [6, 10]], '#60f0e8')); line(9, 10, 12, 6, '#ffffff'); line(6, 10, 18, 10, '#20a8b0'); });
them('Dấu', 'dau-ditruoc', 'Dấu người đi trước', 24, 24, (base) => { dia(base, '#c88818', '#6c4004', '#ffe070'); sprite(base, '#3c2004', () => { rect(7, 5, 2, 14, '#fff8e0'); poly([[9, 5], [19, 8], [9, 12]], '#e83838'); }); });

/* ---------- biểu tượng 24x24 ---------- */
them('Biểu tượng', 'bt-cong', 'Công', 24, 24, (base) => { sprite(base, '#101828', () => { poly([[17, 2], [22, 2], [22, 7], [11, 17], [7, 13]], '#d8e8f8'); poly([[4, 12], [6, 10], [14, 18], [12, 20]], '#ffc838'); poly([[6, 16], [8, 18], [4, 22], [2, 20]], '#a84828'); }); line(10, 13, 20, 3, '#ffffff'); });
them('Biểu tượng', 'bt-mau', 'Máu', 24, 24, (base) => { sprite(base, '#300810', () => { ell(8, 9, 6, 5.4, '#ff4860'); ell(16, 9, 6, 5.4, '#ff4860'); poly([[2.4, 11], [21.6, 11], [12, 21]], '#ff4860'); }); ell(7, 7.5, 1.6, 1.4, '#ffd0d8'); });
them('Biểu tượng', 'bt-hoiphuc', 'Hồi phục', 24, 24, (base) => { sprite(base, '#08280c', () => { rect(9, 3, 6, 18, '#58d868'); rect(3, 9, 18, 6, '#58d868'); }); line(10, 4, 10, 9, '#d0ffd0'); line(4, 10, 9, 10, '#d0ffd0'); });
them('Biểu tượng', 'bt-chinh', 'Hành động chính', 24, 24, (base) => { sprite(base, '#3c1c04', () => poly([[13, 1], [4, 13], [10, 13], [8, 22], [20, 9], [13, 9], [18, 1]], '#ffcc28')); line(13, 3, 7, 11, '#fff8b0'); });
them('Biểu tượng', 'bt-phu', 'Hành động phụ', 24, 24, (base) => { for (const x of [4, 12]) sprite(base, '#082440', () => poly([[x, 4], [x + 8, 12], [x, 20], [x, 15], [x + 3, 12], [x, 9]], '#70c8ff')); });
them('Biểu tượng', 'bt-phanung', 'Phản ứng', 24, 24, (base) => { sprite(base, '#181028', () => poly([[3, 4], [12, 1], [21, 4], [20, 14], [12, 22], [4, 14]], '#a878e8')); poly([[5, 6], [12, 3], [12, 20], [6, 13]], '#c8a0ff'); sprite(base, '#2c1850', () => { rect(11, 6, 3, 8, '#fff8a0'); rect(11, 16, 3, 3, '#fff8a0'); }); });
them('Biểu tượng', 'bt-xoay', 'Xoay lá', 24, 24, (base) => { sprite(base, '#181018', () => rect(3, 8, 9, 13, '#f4e8c8')); rect(5, 10, 5, 9, '#c8a868'); sprite(base, '#101828', () => { for (let a = -1.6; a < .1; a += .05) ell(11 + Math.cos(a) * 9, 13 + Math.sin(a) * 9, 1.2, 1.2, '#70f0c0'); poly([[16, 11], [23, 11], [20, 17]], '#70f0c0'); }); });

/* ---------- xu 32x32 ---------- */
const xu = (base, mep, mat, sang) => { sprite(base, '#140c08', () => ell(15.5, 15.5, 14.5, 14.5, mep)); ell(15.5, 15.5, 12, 12, mat); for (let a = 0; a < 6.28; a += .52) px(15.5 + Math.cos(a) * 13.3, 15.5 + Math.sin(a) * 13.3, sang); vong(15.5, 15.5, 11, 11, sang, .12); };
for (const [bo, tenBo, , k] of BO.slice(0, 7)) them('Xu', `xu-${bo}`, `Xu ${tenBo}`, 32, 32, (base) => {
  xu(base, k.trim, k.edge, '#ffffff');
  huy(base, bo, 16, 16, 1, k.trim, k.dark);
});
them('Xu', 'xu-avion', 'Xu AVION', 32, 32, (base) => {
  xu(base, '#c8e0f0', '#2c6c9c', '#ffffff');
  sprite(base, '#082038', () => { poly([[5, 17], [27, 7], [20, 25], [15, 20]], '#ffffff'); poly([[15, 20], [27, 7], [13, 25]], '#90c8e8'); });
  line(15, 20, 27, 7, '#2c6c9c'); for (const [x, y] of [[7, 22], [9, 25]]) line(x, y, x + 3, y - 2, '#e8f8ff');
});

/* ---------- rương Bảo Các 48x44 ---------- */
for (const [bo, tenBo, , k] of BO.slice(0, 7)) for (const mo of [false, true]) them('Rương Bảo Các', `ruong-${bo}-${mo ? 'mo' : 'dong'}`, `Rương ${tenBo} · ${mo ? 'mở' : 'đóng'}`, 48, 44, (base) => {
  if (mo) {
    for (const s of [-1, 1]) { line(24 + s * 17, 19, 24 + s * 22, 14, '#fff8c0'); line(24 + s * 19, 21, 24 + s * 23, 20, k.trim); line(24 + s * 15, 17, 24 + s * 18, 15, k.trim); }
    sprite(base, '#100808', () => poly([[5, 3], [43, 3], [40, 13], [8, 13]], k.plate)); line(8, 12, 39, 12, k.trim); rect(8, 4, 32, 2, k.edge);
    sprite(base, '#100808', () => rect(5, 22, 38, 19, k.plate));
    rect(8, 19, 32, 5, '#fff8c0'); ell(24, 21, 13, 3.4, '#ffffff');
    for (const [x, y] of [[13, 16], [33, 14], [22, 9], [39, 18], [8, 17]]) { sprite(base, '#6c3c04', () => ell(x, y, 2, 2, '#ffd838')); px(x, y, '#ffffff'); }
  } else {
    sprite(base, '#100808', () => { ell(24, 20, 19, 10, k.plate); rect(5, 20, 38, 21, k.plate); });
    paint((x, y) => y > 21 && y < 23 && x > 5 && x < 43, k.dark);
    rect(7, 15, 34, 2, k.edge); line(10, 13, 37, 13, k.edge);
  }
  rect(5, 23, 38, 2, k.trim); rect(5, 39, 38, 2, k.trim);
  for (const x of [8, 37]) { rect(x, mo ? 23 : 14, 3, mo ? 18 : 27, k.trim); for (const y of [28, 35]) px(x + 1, y, k.dark); }
  sprite(base, k.dark, () => ell(24, 31, 8, 8, k.edge));
  huy(base, bo, 24, 31, .65, k.trim, k.dark);
  rect(8, 42, 5, 2, '#100808'); rect(35, 42, 5, 2, '#100808');
});

/* ---------- hiệu ứng mở thẻ theo sao 64x96 ---------- */
const SAO = [['#2c3038', '#9098a8', '#e8ecf4'], ['#0c3420', '#38a860', '#b8ffc8'], ['#0c1c4c', '#3878e0', '#b8e0ff'], ['#240c48', '#9848e0', '#e8c0ff'], ['#4c2004', '#f0a018', '#fff4a8']];
SAO.forEach(([nen, giua, sang], i) => them('Hiệu ứng mở thẻ', `mo-${i + 1}`, `${i + 1} sao`, 64, 96, (base) => {
  gieo(900 + i); rect(0, 0, W, H, nen);
  toaSang(32, 44, giua, 8 + i * 4, 6);
  if (i >= 3) toaSang(32, 44, sang, 6 + i * 2, 10);
  for (let r = 8 + i * 5; r > 0; r -= 1) paint((x, y) => { const d = Math.hypot(x - 32, y - 44); return d <= r && d > r - 1 && (r < 5 + i * 2 || checker(x, y)); }, r < 4 + i * 2 ? '#ffffff' : sang);
  for (let n = 0; n < 6 + i * 14; n++) { const x = 3 + rnd() * 58, y = 3 + rnd() * 90; px(x, y, sang); if (n % 4 === 0) { px(x - 1, y, sang); px(x + 1, y, sang); px(x, y - 1, sang); px(x, y + 1, sang); px(x, y, '#ffffff'); } }
  const rong = (i + 1) * 11 - 2;
  for (let s = 0; s <= i; s++) { const x = 32 - Math.floor(rong / 2) + s * 11 + 4; sprite(base, '#100808', () => poly([[x, 77], [x + 2, 82], [x + 5, 83], [x + 2, 86], [x + 3, 91], [x, 88], [x - 3, 91], [x - 2, 86], [x - 5, 83], [x - 2, 82]], '#ffe048')); px(x - 1, 82, '#ffffff'); }
}));

/* ---------- ô trên bàn đấu 64x96 ---------- */
const O = [['tuong', 'Tướng', '#e8b838'], ['san', 'Sân', '#e86858'], ['phep', 'Phép', '#8878e8'], ['rut', 'Rút', '#48b8d8'], ['bo', 'Bỏ', '#98a0a8'], ['goi', 'Gọi', '#58c878']];
for (const [ma, chu, c] of O) them('Bàn đấu', `o-${ma}`, `Ô ${chu.toLowerCase()}`, 64, 96, (base) => {
  paint((x, y) => x >= 3 && x <= 60 && y >= 3 && y <= 92 && checker(x, y), '#141c20');
  for (let x = 3; x <= 60; x++) if (x % 6 < 4) { px(x, 1, c); px(x, 2, c); px(x, 93, c); px(x, 94, c); }
  for (let y = 3; y <= 92; y++) if (y % 6 < 4) { px(1, y, c); px(2, y, c); px(61, y, c); px(62, y, c); }
  sprite(base, '#080c10', () => {
    if (ma === 'tuong') poly([[18, 48], [18, 30], [25, 38], [32, 24], [39, 38], [46, 30], [46, 48]], c);
    else if (ma === 'san') { for (const s of [-1, 1]) { const X = (a) => 32 + s * a; poly([[X(15), 20], [X(15), 27], [X(-6), 48], [X(-10), 44], [X(9), 22]], '#e8f0f8'); line(X(13), 23, X(-7), 44, c); poly([[X(-3), 39], [X(-15), 51], [X(-18), 48], [X(-6), 36]], '#ffc838'); poly([[X(-10), 48], [X(-15), 56], [X(-19), 52], [X(-12), 46]], c); ell(X(-17), 55, 3, 3, '#ffc838'); } }
    else if (ma === 'phep') { poly([[32, 22], [36, 33], [47, 34], [38, 41], [42, 53], [32, 46], [22, 53], [26, 41], [17, 34], [28, 33]], c); }
    else if (ma === 'rut') { rect(21, 27, 18, 24, c); rect(25, 23, 18, 2, c); rect(41, 23, 2, 22, c); }
    else if (ma === 'bo') { rect(22, 30, 20, 3, c); rect(28, 26, 8, 3, c); poly([[24, 35], [40, 35], [38, 53], [26, 53]], c); }
    else { vong(32, 40, 15, 15, c, .05); vong(32, 40, 14, 14, c, .05); poly([[32, 28], [42, 46], [22, 46]], c); }
  });
  chuViet(chu, 70, '#f4f4f8', '#080c10');
});
them('Bàn đấu', 'ban-go', 'Nền bàn (lát liền mạch)', 64, 64, () => {
  gieo(77); rect(0, 0, 64, 64, '#1c4438');
  for (let y = 0; y < 64; y++) for (let x = 0; x < 64; x++) { if ((x + y) % 16 === 0 || (x - y + 64) % 16 === 0) px(x, y, '#23524a'); else if (rnd() > .93) px(x, y, '#173a30'); }
  for (let y = 8; y < 64; y += 16) for (let x = (y % 32 === 8 ? 0 : 8); x < 64; x += 16) px(x, y, '#c8a848');
});

/* ---------- lá tham chiếu 64x96 ---------- */
const TC = { trim: '#e8e0d0', edge: '#807058', plate: '#2c241c', dark: '#100c08', text: '#fff8e8' };
const thamChieu = (ma, loai, a, b, hat, troiTen, ve) => them('Lá tham chiếu', ma, `${a} ${b}`, 64, 96, (base) => {
  troi(hat, troiTen, 14); hao(32, 30, 3, '#706858');
  dat('#2c2820', '#8c8068');
  if (loai) {
    const [, , c, dam] = XX.find((x) => x[0] === loai);
    sprite(base, '#100810', () => { rect(16, 16, 32, 34, '#ffd838'); rect(14, 18, 36, 30, '#ffd838'); });
    rect(18, 20, 28, 26, dam); rect(20, 22, 24, 22, c);
    // kí hiệu phóng to gấp đôi
    const nho = layer(), giu = base.slice();
    sprite(nho, null, () => {}); kiHieu(loai, '#fff6c0', '#100810', nho);
    sprite(base, null, () => {}); base.splice(0, base.length, ...giu);
    for (let y = 2; y < 22; y++) for (let x = 2; x < 22; x++) if (nho[y * W + x]) rect(8 + x * 2, 9 + y * 2, 2, 2, nho[y * W + x]);
  }
  ve(base);
  beTen(TC, a, b);
});
thamChieu('tc-tunhien', 'tunhien', 'Sức Mạnh', 'Tự Nhiên', 8101, 'rung', (base) => { sprite(base, '#08200c', () => stroke([4, 62], [8, 30], [16, 14], (t) => 2.4 - t * 2, '#68c850')); sprite(base, '#08200c', () => stroke([60, 62], [58, 34], [48, 12], (t) => 2.4 - t * 2, '#68c850')); for (const [x, y] of [[9, 36], [13, 20], [55, 40], [51, 22]]) sprite(base, '#08200c', () => ell(x, y, 3.4, 2.2, '#a0e870')); });
thamChieu('tc-mehoac', 'mehoac', 'Sức Mạnh', 'Mê Hoặc', 8102, 'hong', (base) => { for (const [x, y] of [[8, 14], [56, 20], [10, 46], [54, 52], [32, 8]]) sprite(base, '#3c0820', () => { ell(x - 1.6, y, 2, 1.8, '#ff80b0'); ell(x + 1.6, y, 2, 1.8, '#ff80b0'); poly([[x - 3.6, y + .5], [x + 3.6, y + .5], [x, y + 4.5]], '#ff80b0'); }); });
thamChieu('tc-aoanh', 'aoanh', 'Sức Mạnh', 'Ảo Ảnh', 8103, 'tim', () => { for (const r of [23, 27]) vong(32, 32, r, r, '#c0a0ff', .16); });
thamChieu('tc-lenghi', 'lenghi', 'Sức Mạnh', 'Lễ Nghi', 8104, 'do', (base) => { for (const x of [8, 56]) { sprite(base, '#180808', () => rect(x - 3, 44, 7, 18, '#f0e4c8')); lua(base, x, 40, 3.4); } });
thamChieu('tc-vong', null, 'Một Vòng', 'Ba Bước', 8105, 'binhminh', (base) => {
  // ba chặng nối vòng tròn: chuẩn bị, hành động, hồi phục
  vong(32, 34, 19, 19, '#fff0c0', .04);
  for (const [x, y, c] of [[32, 15, '#48b8d8'], [48, 44, '#e86858'], [16, 44, '#58c878']]) sprite(base, '#100810', () => ell(x, y, 9, 9, c));
  sprite(base, '#100810', () => { rect(28, 10, 9, 11, '#ffffff'); }); px(32, 15, '#d82c34');
  sprite(base, '#100810', () => poly([[50, 37], [44, 45], [48, 45], [46, 51], [53, 42], [49, 42], [52, 37]], '#fff0a0'));
  sprite(base, '#100810', () => { rect(14, 39, 4, 11, '#ffffff'); rect(10, 42, 12, 4, '#ffffff'); });
});

/* ---------- ngọc quay 4-5 sao 24x24 ---------- */
for (const [bo, tenBo, , k] of BO.slice(0, 7)) them('Ngọc', `ngoc-${bo}`, `Ngọc ${tenBo}`, 24, 24, (base) => {
  const c = bo === 'nghe' ? '#e0b038' : k.edge;
  sprite(base, '#100810', () => poly([[7, 3], [17, 3], [22, 9], [12, 22], [2, 9]], c));
  poly([[7, 3], [17, 3], [15, 9], [9, 9]], k.trim);
  poly([[9, 9], [15, 9], [12, 22]], k.trim);
  poly([[10, 10], [14, 10], [12, 18]], c);
  line(2, 9, 22, 9, k.dark); line(7, 3, 9, 9, '#ffffff'); line(17, 3, 15, 9, '#ffffff');
  px(8, 5, '#ffffff'); px(9, 5, '#ffffff'); px(8, 6, '#ffffff');
  for (const [x, y] of [[20, 3], [3, 18]]) { px(x, y, '#ffffff'); px(x - 1, y, k.trim); px(x + 1, y, k.trim); px(x, y - 1, k.trim); px(x, y + 1, k.trim); }
});

/* ---------- phong bì mở thẻ 40x30 ---------- */
for (const [bo, tenBo, , k] of BO.slice(0, 7)) them('Phong bì', `phongbi-${bo}`, `Phong bì ${tenBo}`, 40, 30, (base) => {
  sprite(base, k.dark, () => rect(2, 4, 36, 23, k.plate));
  line(2, 26, 19, 14, k.edge); line(37, 26, 20, 14, k.edge);
  sprite(base, k.dark, () => poly([[2, 4], [38, 4], [20, 18]], k.edge));
  line(2, 4, 19, 17, k.trim); line(37, 4, 20, 17, k.trim); line(2, 4, 37, 4, k.trim);
  sprite(base, k.dark, () => ell(19.5, 16, 9.4, 9.4, k.plate)); vong(19.5, 16, 8.4, 8.4, k.trim, .1);
  huy(base, bo, 20, 16, .72, k.trim, k.dark);
});
