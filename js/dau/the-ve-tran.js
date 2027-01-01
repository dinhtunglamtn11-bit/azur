// Hình dùng trong trận: chân dung tướng, biểu tượng từ khóa, hiệu ứng kĩ năng (6 khung), màn kết quả.
// Lấy hàm vẽ từ './the-but.js'. Nạp các file the-ve-<bộ>.js trước để cắt được chân dung tướng.
import { layer, gieo, rnd, px, rect, ell, poly, line, sprite, chuViet, veThe } from '../the-but.js';
import { vong } from './the-ve-chung.js';

export const HINH_TRAN = [];
const them = (nhom, ma, ten, w, h, ve, khung = 1) => HINH_TRAN.push({ nhom, ma, ten, w, h, ve, khung });

const xuat = (base, w, h) => {
  const cv = document.createElement('canvas'); cv.width = w; cv.height = h;
  const g = cv.getContext('2d');
  base.forEach((c, i) => { const x = i % 64, y = Math.floor(i / 64); if (c && x < w && y < h) { g.fillStyle = c; g.fillRect(x, y, 1, 1); } });
  return cv;
};
export function veTran(ma, t = 0) {
  const p = HINH_TRAN.find((x) => x.ma === ma);
  if (!p) return null;
  const base = layer();
  sprite(base, null, () => {}); // đặt lớp vẽ về nền này
  gieo(77);
  const lop = p.ve(base, t % p.khung);
  return lop || xuat(base, p.w, p.h);
}

const toi = '#14101c';
const sao = (x, y, r, c, tam = '#ffffff') => { line(x - r, y, x + r, y, c); line(x, y - r, x, y + r, c); px(x, y, tam); };
const tim = (x, y, r, c) => { ell(x - r * .55, y, r * .65, r * .65, c); ell(x + r * .55, y, r * .65, r * .65, c); poly([[x - r * 1.15, y + r * .2], [x + r * 1.15, y + r * .2], [x, y + r * 1.4]], c); };
const sao5 = (x, y, r, c) => poly(Array.from({ length: 10 }, (_, i) => { const a = -Math.PI / 2 + i * Math.PI / 5, b = i % 2 ? r * .45 : r; return [x + Math.cos(a) * b, y + Math.sin(a) * b]; }), c);

/* ---------- chân dung tướng 40x40, cắt từ lá tướng ---------- */
export const TUONG = [
  ['trung', 'Chiến Thần Nhị Lang', 12, 12, '#ffd978'], ['anh', 'Vua Arthur Thánh Kiếm', 12, 9, '#e8eefc'], ['nhat', 'Công Chúa Otohime', 12, 8, '#ffe0ea'],
  ['han', 'Công Chúa Bari', 12, 8, '#d8fff0'], ['phap', 'Tiên Nữ Mélusine', 12, 8, '#eee0ff'], ['nghe', 'Thuyền Chủ Trăng Đỏ', 12, 8, '#ffe9a8'], ['viet', 'Lạc Long Quân', 12, 8, '#ffe0a0'],
];
for (const [bo, ten, x0, y0, vien] of TUONG) them('Chân dung tướng', `cd-${bo}`, ten, 40, 40, () => {
  const la = veThe(ten);
  const cv = document.createElement('canvas'); cv.width = 40; cv.height = 40;
  const g = cv.getContext('2d');
  const o = (c, x, y, w, h) => { g.fillStyle = c; g.fillRect(x, y, w, h); };
  o(toi, 1, 0, 38, 40); o(toi, 0, 1, 40, 38); o(vien, 1, 1, 38, 38); o(toi, 2, 2, 36, 36);
  if (la) g.drawImage(la, x0, y0, 34, 34, 3, 3, 34, 34);
  return cv;
});

/* ---------- từ khóa 20x20 ---------- */
const NEN = { cong: '#b83434', thu: '#2c5cb0', ha: '#6c3ca0', che: '#1c7870', khac: '#9c701c' };
const T = '#ffffff', V = '#ffe060', D = '#ff6070';
const guom = () => { line(5, 14, 14, 5, T); line(6, 14, 14, 6, T); line(5, 11, 9, 15, V); px(4, 15, V); };
const khien = (c, v) => { poly([[4, 4], [15, 4], [15, 10], [9.5, 16], [4, 10]], c); poly([[6, 6], [13, 6], [13, 10], [9.5, 13], [6, 10]], v); };
const nguoi = (x, y, c) => { ell(x, y, 2, 2, c); poly([[x - 3, y + 8], [x - 2, y + 3], [x + 2, y + 3], [x + 3, y + 8]], c); };
const mat = () => { poly([[3, 10], [6, 6], [13, 6], [16, 10], [13, 14], [6, 14]], T); ell(9.5, 10, 2.6, 2.6, '#2c3c80'); px(9, 9, T); };
const giot = (x, y, c) => { poly([[x, y - 5], [x + 3, y + 1], [x - 3, y + 1]], c); ell(x, y + 1, 3, 3, c); px(x - 1, y, '#ffd0d8'); };
const muiTen = (x0, y0, x1, y1, c) => { line(x0, y0, x1, y1, c); const a = Math.atan2(y1 - y0, x1 - x0); for (const s of [-1, 1]) line(x1, y1, x1 - Math.cos(a + s * .7) * 4, y1 - Math.sin(a + s * .7) * 4, c); };
const luoi = (x, y, c) => { rect(x, y, 9, 11, c); line(x + 2, y + 3, x + 6, y + 3, '#8890a8'); line(x + 2, y + 6, x + 6, y + 6, '#8890a8'); };
export const TU_KHOA = [
  ['unit-guard', 'Hộ Vệ', 'Unit Guard', 'thu', () => { khien(T, '#7ca8f0'); nguoi(9.5, 7, T); }],
  ['spell-guard', 'Kháng Phép', 'Spell Guard', 'thu', () => { khien(T, '#2c3c80'); sao(9, 9, 3, V); }],
  ['armored', 'Giáp Cứng', 'Armored', 'thu', () => { khien('#c8d0e0', '#8890a8'); for (const [x, y] of [[7, 7], [12, 7], [9, 11]]) px(x, y, T); }],
  ['alert', 'Cảnh Giác', 'Alert', 'thu', () => { poly([[8, 3], [11, 3], [10, 12], [9, 12]], V); rect(8, 14, 4, 3, V); line(4, 5, 6, 7, T); line(15, 5, 13, 7, T); }],
  ['concealed', 'Ẩn Mình', 'Concealed', 'thu', () => { mat(); line(4, 16, 15, 3, toi); line(5, 16, 16, 3, D); }],
  ['inheritance', 'Di Sản', 'Inheritance', 'ha', () => { rect(4, 9, 12, 7, V); rect(3, 7, 14, 3, T); rect(9, 7, 2, 9, D); ell(7, 5, 2, 1.5, D); ell(12, 5, 2, 1.5, D); }],
  ['mend', 'Chữa Lành', 'Mend', 'ha', () => { rect(8, 4, 4, 12, T); rect(4, 8, 12, 4, T); rect(9, 5, 2, 10, '#60e080'); rect(5, 9, 10, 2, '#60e080'); }],
  ['blood-ritual', 'Huyết Tế', 'Blood Ritual', 'ha', () => { giot(9.5, 8, D); line(4, 15, 15, 15, V); px(3, 13, V); px(16, 13, V); line(6, 17, 13, 17, V); }],
  ['undying', 'Bất Tử', 'Undying', 'ha', () => { tim(9.5, 8, 4.5, D); vong(9.5, 3, 5, 1.5, V, .15); muiTen(16, 16, 12, 14, T); }],
  ['gaze', 'Ánh Nhìn', 'Gaze', 'che', () => { mat(); for (const x of [6, 9.5, 13]) line(x, 3, x, 4, V); }],
  ['distract', 'Đánh Lạc', 'Distract', 'che', () => { vong(9.5, 10, 6, 6, T, .1); vong(9.5, 10, 3, 3, V, .2); px(9, 10, T); px(10, 10, T); }],
  ['peer', 'Dòm Ngó', 'Peer', 'che', () => { vong(8, 8, 4.5, 4.5, T, .1); ell(8, 8, 2.5, 2.5, '#90d8f0'); line(11, 11, 16, 16, V); line(12, 11, 16, 15, V); }],
  ['memory-drain', 'Rút Trí Nhớ', 'Memory Drain', 'che', () => { luoi(4, 6, T); muiTen(11, 9, 16, 3, V); }],
  ['prey', 'Săn Mồi', 'Prey', 'che', () => { for (const x of [5, 9, 13]) poly([[x - 1, 4], [x + 2, 4], [x, 12]], T); for (const x of [7, 11]) poly([[x - 1, 16], [x + 2, 16], [x + 1, 10]], V); }],
  ['throw', 'Ném', 'Throw', 'cong', () => { ell(12, 8, 3.5, 3.5, T); px(11, 7, '#c8c8d8'); for (const [a, b, c, d] of [[3, 14, 8, 11], [3, 10, 6, 9], [7, 16, 10, 13]]) line(a, b, c, d, V); }],
  ['aftershock', 'Dư Chấn', 'Aftershock', 'cong', () => { rect(8, 3, 4, 7, T); rect(5, 9, 10, 3, V); for (const r of [5, 7]) for (const s of [-1, 1]) line(9.5 + s * (r - 2), 15, 9.5 + s * r, 17, T); line(4, 14, 15, 14, T); }],
  ['gigantic', 'Khổng Lồ', 'Gigantic', 'cong', () => { nguoi(8, 6, T); ell(8, 6, 3, 3, T); poly([[3, 16], [5, 9], [11, 9], [13, 16]], T); nguoi(15, 10, V); }],
  ['overkill', 'Sát Thế', 'Overkill', 'cong', () => { guom(); line(5, 4, 14, 13, V); line(5, 5, 13, 13, V); sao(15, 15, 2, T); }],
  ['bypass', 'Xuyên Phá', 'Bypass', 'cong', () => { rect(9, 3, 2, 5, '#c8d0e0'); rect(9, 13, 2, 4, '#c8d0e0'); muiTen(3, 10, 16, 10, V); muiTen(3, 11, 15, 11, T); }],
  ['quick-strike', 'Đánh Trước', 'Quick Strike', 'cong', () => poly([[11, 2], [5, 11], [9, 11], [7, 17], [15, 8], [11, 8], [14, 2]], V)],
  ['nightmare', 'Ác Mộng', 'Nightmare', 'cong', () => { ell(9.5, 9, 6, 5.5, T); rect(6, 13, 8, 3, T); for (const x of [7, 12]) ell(x, 9, 1.6, 1.8, toi); px(9, 12, toi); px(10, 12, toi); line(8, 14, 8, 15, toi); line(11, 14, 11, 15, toi); }],
  ['ambush', 'Phục Kích', 'Ambush', 'cong', () => { guom(); for (const [x, y] of [[4, 4], [6, 3], [8, 4], [3, 6], [5, 6]]) ell(x, y, 2, 1.8, '#58a848'); }],
  ['blood-shot', 'Huyết Tiễn', 'Blood Shot', 'cong', () => { muiTen(3, 16, 13, 6, T); giot(14, 8, D); line(3, 13, 6, 16, V); }],
  ['song-of-sorrow', 'Khúc Bi Ai', 'Song of Sorrow', 'cong', () => { ell(6, 14, 2.5, 2, T); ell(13, 12, 2.5, 2, T); line(8, 14, 8, 5, T); line(15, 12, 15, 3, T); line(8, 5, 15, 3, T); line(8, 6, 15, 4, T); }],
  ['focus', 'Tụ Lực', 'Focus', 'khac', () => { for (const [y, x] of [[13, 4], [8, 6], [3, 8]]) { rect(x, y, 20 - 2 * x, 3, y === 3 ? V : T); } }],
  ['fleeting', 'Thoáng Qua', 'Fleeting', 'khac', () => { rect(5, 3, 10, 2, V); rect(5, 15, 10, 2, V); poly([[6, 5], [13, 5], [10, 10], [13, 15], [6, 15], [9, 10]], T); line(8, 13, 11, 13, V); }],
  ['overtime', 'Rút Thêm', 'Overtime', 'khac', () => { luoi(3, 7, '#c8c8d8'); luoi(6, 4, T); rect(13, 12, 5, 1, V); rect(15, 10, 1, 5, V); }],
  ['consume', 'Nuốt Chửng', 'Consume', 'khac', () => { ell(9.5, 10, 6.5, 6.5, T); poly([[9, 10], [17, 4], [17, 16]], NEN.khac); px(8, 6, toi); px(9, 6, toi); ell(15, 10, 1.3, 1.3, V); }],
  ['pain-link', 'Nối Đau', 'Pain Link', 'khac', () => { vong(7, 8, 3.5, 3.5, T, .12); vong(12, 12, 3.5, 3.5, V, .12); giot(15, 6, D); }],
  ['cursed', 'Lời Nguyền', 'Cursed', 'khac', () => { sao5(9.5, 10, 7.5, '#d8a0ff'); ell(9.5, 10, 2.2, 1.8, toi); px(9, 10, D); px(10, 10, D); }],
  ['self-inflict', 'Tự Tổn', 'Self Inflict', 'khac', () => { tim(9.5, 7, 5, D); line(10, 3, 8, 8, toi); line(8, 8, 11, 10, toi); line(11, 10, 9, 15, toi); }],
  // bản mở rộng
  ['lon-dan', 'Lớn Dần', 'mở rộng', 'khac', () => { for (const [x, h, c] of [[4, 4, T], [8, 8, T], [12, 12, V]]) rect(x, 16 - h, 3, h, c); line(4, 8, 11, 2, V); }],
  ['khi-the', 'Khí Thế', 'mở rộng', 'cong', () => { poly([[5, 16], [4, 9], [7, 11], [9, 3], [12, 9], [15, 7], [15, 16]], D); poly([[7, 16], [9, 10], [12, 16]], V); }],
  ['no', 'Nở', 'mở rộng', 'khac', () => { ell(9.5, 10, 5, 6.5, T); line(5, 10, 8, 8, toi); line(8, 8, 10, 11, toi); line(10, 11, 14, 8, toi); sao(15, 4, 2, V); }],
  ['bat-dong', 'Bất Động', 'mở rộng', 'thu', () => { rect(5, 9, 10, 7, V); vong(9.5, 8, 3.5, 4, T, .08); rect(9, 11, 2, 3, toi); }],
  ['theo-dan', 'Theo Đàn', 'mở rộng', 'cong', () => { for (const [x, y, c] of [[9, 5, V], [4, 11, T], [14, 11, T]]) { line(x - 3, y - 2, x, y, c); line(x, y, x + 3, y - 2, c); line(x - 3, y - 1, x, y + 1, c); line(x, y + 1, x + 3, y - 1, c); } }],
  ['dong-long', 'Đồng Lòng', 'mở rộng', 'cong', () => { nguoi(5, 8, T); nguoi(14, 8, T); nguoi(9.5, 6, V); }],
  ['can-dau-van', 'Cân Đẩu Vân', 'mở rộng', 'cong', () => { ell(7, 12, 4, 3, T); ell(12, 11, 4.5, 3.5, T); ell(9, 9, 3, 3, T); muiTen(4, 5, 15, 5, V); }],
  ['lay-cua', 'Lấy Của Người Giàu', 'mở rộng', 'khac', () => { ell(9.5, 12, 5.5, 5, V); rect(7, 5, 6, 3, '#c88820'); rect(9, 9, 2, 6, toi); }],
  ['gay-sang', 'Gáy Sáng', 'mở rộng', 'khac', () => { ell(9.5, 14, 5, 5, V); rect(2, 14, 16, 4, NEN.khac); for (const [a, b, c, d] of [[9, 3, 9, 6], [3, 6, 5, 8], [16, 6, 14, 8]]) line(a, b, c, d, T); line(3, 14, 16, 14, T); }],
  ['la-da', 'Lá Đa Cứu Người', 'mở rộng', 'ha', () => { poly([[9.5, 3], [15, 9], [9.5, 16], [4, 9]], '#60e080'); line(9, 4, 9, 17, T); rect(13, 13, 5, 1, T); rect(15, 11, 1, 5, T); }],
];
for (const [ma, ten, goc, nhom, ve] of TU_KHOA) them('Từ khóa', `tk-${ma}`, `${ten} (${goc})`, 20, 20, (base) => {
  sprite(base, toi, () => { rect(2, 1, 16, 18, NEN[nhom]); rect(1, 2, 18, 16, NEN[nhom]); });
  line(3, 2, 16, 2, '#ffffff'); 
  sprite(base, toi, ve);
});

/* ---------- hiệu ứng kĩ năng 48x48, mỗi cái 6 khung ---------- */
const quanh = (n, r, pha, f) => { for (let i = 0; i < n; i++) { const a = pha + i * Math.PI * 2 / n; f(24 + Math.cos(a) * r, 24 + Math.sin(a) * r, a, i); } };
export const HIEU_UNG_TEN = [
  ['chem', 'Chém', (t) => {
    for (const [d, c1, c2] of [[0, '#ffffff', '#80d8ff'], [1, '#ffe060', '#ff8030']]) {
      const k = t - d * 2; if (k < 0 || k > 3) continue;
      const dai = [14, 36, 36, 36][k], day = [1, 3, 2, 0][k];
      for (let i = 0; i < dai; i++) { const x = d ? 41 - i : 6 + i, y = 6 + i, w = Math.round(day * Math.sin((i / dai) * Math.PI)); for (let j = -w; j <= w; j++) px(x + (d ? j : -j), y + j, j ? c2 : c1); }
      if (k === 1) sao(24, 24, 6, c1);
    }
    if (t >= 4) quanh(8, 6 + (t - 3) * 6, .3, (x, y) => sao(x, y, 5 - t + 1, '#ffe060'));
  }],
  ['no', 'Nổ phép', (t) => {
    const r = [4, 10, 15, 18, 19, 20][t];
    if (t < 4) { quanh(12, r, t, (x, y) => ell(x, y, r / 3.2, r / 3.2, '#ff6030')); ell(24, 24, r * .8, r * .8, '#ff9030'); ell(24, 24, r * .55, r * .55, '#ffe060'); ell(24, 24, r * .25, r * .25, '#ffffff'); }
    else quanh(12, r, t, (x, y, a, i) => ell(x, y, 6 - t + (i % 2), 6 - t + (i % 2), '#a8a0b0'));
    if (t > 0 && t < 5) quanh(8, r + 4, .4, (x, y) => px(x, y, '#ffe060'));
  }],
  ['khien', 'Khiên', (t) => {
    const s = [.4, .8, 1.05, 1, 1, 1][t];
    const P = (ds) => ds.map(([x, y]) => [24 + x * s, 23 + y * s]);
    poly(P([[-14, -15], [14, -15], [14, 2], [0, 18], [-14, 2]]), '#e8f4ff'); poly(P([[-11, -12], [11, -12], [11, 1], [0, 14], [-11, 1]]), '#3c80e0'); poly(P([[-11, -12], [0, -12], [0, 14], [-11, 1]]), '#60a8f0');
    sao5(24, 21, 6 * s, '#ffe060');
    if (t >= 3) for (let y = 8; y < 34; y++) { const x = 10 + (t - 3) * 12 + (34 - y) / 3; px(x, y, '#ffffff'); px(x + 1, y, '#ffffff'); }
    if (t >= 2) { sao(8, 10 + t, 2, '#80d8ff'); sao(40, 32 - t, 2, '#80d8ff'); }
  }],
  ['hoimau', 'Hồi phục', (t) => {
    for (let i = 0; i < 6; i++) { const y = 40 - ((i * 7 + t * 6) % 36), x = 8 + i * 6 + (i % 2) * 2, r = 2 + (i % 3 === 0); rect(x - r, y - 1, 2 * r + 1, 3, '#40c860'); rect(x - 1, y - r, 3, 2 * r + 1, '#40c860'); px(x, y, '#e0ffe0'); }
    vong(24, 40, 8 + t * 2, 3 + t * .5, '#80f0a0', .08);
    if (t > 1) tim(24, 20, 4 + (t % 2), '#ff6080');
  }],
  ['cuonghoa', 'Cường hóa', (t) => {
    for (let i = 0; i < 3; i++) { const y = 34 - ((i * 12 + t * 4) % 34); for (let k = 0; k < 3; k++) { line(15, y + 8 + k, 24, y + k, k ? '#ffb030' : '#ffe060'); line(33, y + 8 + k, 24, y + k, k ? '#ffb030' : '#ffe060'); } }
    for (const x of [8, 40]) line(x, 44 - t * 5, x, 36 - t * 5 + 4, '#ffe060');
    vong(24, 43, 14, 3, '#ffb030', .06); sao(12, 12 + t * 2, 2, '#fff4a0'); sao(37, 30 - t * 2, 2, '#fff4a0');
  }],
  ['trieuhoi', 'Triệu hồi', (t) => {
    const r = [8, 14, 19, 19, 19, 19][t];
    vong(24, 36, r, r * .4, '#c080ff', .04); vong(24, 36, r * .65, r * .26, '#80e0ff', .06);
    quanh(6, r * .82, t * .35, (x, y) => px(x, 36 + (y - 24) * .4, '#ffffff'));
    if (t >= 2) { const h = [0, 0, 16, 28, 24, 12][t], w = [0, 0, 5, 8, 6, 3][t]; poly([[24 - w, 36], [24 - w * .5, 36 - h], [24 + w * .5, 36 - h], [24 + w, 36]], '#d8b0ff'); rect(24 - w * .35, 36 - h, w * .7 + 1, h, '#ffffff'); }
    for (let i = 0; i < 10; i++) { const y = 34 - ((i * 5 + t * 5) % 30); if (t) px(8 + (i * 13) % 32, y, i % 2 ? '#c080ff' : '#80e0ff'); }
  }],
  ['rutbai', 'Rút bài', (t) => {
    const la = (x, y) => { rect(x - 1, y - 1, 14, 20, toi); rect(x, y, 12, 18, '#f4e8c8'); rect(x + 1, y + 1, 10, 16, '#5a3898'); sao5(x + 6, y + 9, 4, '#ffe060'); };
    for (let i = 2; i >= 0; i--) la(6 + i, 24 - i);
    const x = [8, 14, 22, 28, 30, 30][t], y = [22, 14, 6, 5, 8, 8][t]; la(x, y);
    if (t < 4) for (let i = 0; i < t; i++) line(x - 4 - i * 3, y + 14 + i * 3, x - 2 - i * 3, y + 12 + i * 3, '#ffffff'); else { sao(x + 14, y, 2, '#ffffff'); sao(x - 3, y + 4, t - 3, '#ffe060'); }
  }],
  ['kietsuc', 'Kiệt sức / khóa', (t) => {
    for (let i = 0; i < 48; i++) { const a = i / 48 * Math.PI * 2; if (i <= (t + 1) * 8) { const c = i % 2 ? '#c8c0d8' : '#887c98'; ell(24 + Math.cos(a) * 17, 24 + Math.sin(a) * 17, 1.6, 1.6, c); } }
    const d = t < 2 ? -4 : 0; vong(24, 19 + d, 6, 6, '#e8d080', .08); vong(24, 19 + d, 5, 5, '#e8d080', .08);
    rect(15, 21, 19, 14, '#c89828'); rect(17, 23, 15, 10, '#f0c848'); ell(24, 27, 2.4, 2.4, toi); rect(23, 28, 3, 4, toi);
    if (t >= 3) { sao(9, 9, t - 2, '#ffffff'); sao(40, 38, 5 - t + 1, '#ffffff'); }
  }],
  ['mehoac', 'Mê hoặc', (t) => {
    for (let i = 0; i < 40; i++) { const a = i * .45 + t * 1.05, r = 3 + i * .45; px(24 + Math.cos(a) * r, 24 + Math.sin(a) * r, i % 2 ? '#ff80c0' : '#c060e0'); px(25 + Math.cos(a) * r, 24 + Math.sin(a) * r, '#ff80c0'); }
    quanh(3, 16, t * .5, (x, y, a, i) => tim(x, y, 2.5 + ((t + i) % 3 === 0), '#ff5098'));
    tim(24, 22, 4 + (t % 2) * 1.5, '#ff80c0');
  }],
  ['suongmu', 'Sương mù', (t) => {
    for (let i = 0; i < 9; i++) { const x = ((i * 17 + t * 5) % 56) - 4, y = 14 + (i * 11) % 24, r = 5 + (i % 3) * 2; ell(x, y, r, r * .7, ['#a8c8d8', '#c8e0e8', '#e8f4f8'][i % 3]); }
    for (let i = 0; i < 3; i++) { const y = 12 + i * 12, x = (t * 8 + i * 14) % 40; line(x, y, x + 8, y, '#ffffff'); }
  }],
  ['huyet', 'Huyết thuật', (t) => {
    vong(24, 24, 6 + t * 3, 6 + t * 3, '#a01830', .03);
    if (t < 3) { ell(24, 26, 4 + t * 2, 4 + t * 2, '#d82840'); poly([[24, 12 - t * 2], [20 - t, 24], [28 + t, 24]], '#d82840'); ell(22, 24, 1.5, 2, '#ff90a0'); }
    else quanh(7, (t - 2) * 7, .2, (x, y) => { ell(x, y, 3.5 - (t - 3), 3.5 - (t - 3), '#d82840'); px(x - 1, y - 1, '#ff90a0'); });
  }],
  ['xucxac', 'Đổi xúc xắc', (t) => {
    const vien = (x, y, c, n) => { rect(x - 1, y - 1, 16, 16, toi); rect(x, y, 14, 14, c); rect(x, y, 14, 2, '#ffffff'); for (const [a, b] of [[[7, 7]], [[4, 4], [10, 10]], [[3, 3], [7, 7], [11, 11]], [[4, 4], [10, 4], [4, 10], [10, 10]]][n]) rect(x + a - 1, y + b - 1, 3, 3, toi); };
    const d = [0, -6, -9, -6, 0, 0][t];
    vien(7, 24 + d, '#ffd048', t % 4); vien(27, 24 + (t < 5 ? [0, -3, -7, -9, -5][t] : 0), '#60c8f0', (t + 2) % 4);
    if (t >= 4) { sao(10, 16, 2, '#ffffff'); sao(38, 14, 2, '#ffffff'); sao(24, 42, 3, '#ffe060'); } else quanh(4, 18, t * .8, (x, y) => px(x, y, '#ffe060'));
  }],
];
for (const [ma, ten, ve] of HIEU_UNG_TEN) them('Hiệu ứng kĩ năng', `hu-${ma}`, ten, 48, 48, (base, t) => { sprite(base, toi, () => ve(t)); }, 6);

/* ---------- màn kết quả, nhãn, lá chưa có ---------- */
for (const [ma, chu, nen, vien, chuMau] of [['thang', 'Thắng', '#c89018', '#fff0a0', '#ffffff'], ['thua', 'Thua', '#504860', '#a8a0b8', '#e8e0f0'], ['hoa', 'Hòa', '#2c6c90', '#a0e0f0', '#ffffff']]) them('Màn kết quả', `kq-${ma}`, chu, 64, 48, (base) => {
  if (ma === 'thang') { for (const x of [18, 32, 46]) sao5(x, x === 32 ? 8 : 12, x === 32 ? 8 : 6, '#ffe060'); }
  else if (ma === 'thua') sprite(base, toi, () => { tim(32, 8, 8, '#9890b0'); line(33, 1, 29, 8, toi); line(34, 1, 30, 8, toi); line(29, 8, 35, 12, toi); line(30, 8, 36, 12, toi); line(35, 12, 31, 20, toi); line(36, 12, 32, 20, toi); });
  else sprite(base, toi, () => { rect(31, 3, 3, 17, '#ffffff'); rect(27, 19, 11, 2, '#ffffff'); rect(20, 5, 25, 2, '#ffe060'); for (const x of [21, 43]) { line(x, 7, x - 5, 15, '#ffffff'); line(x, 7, x + 5, 15, '#ffffff'); poly([[x - 6, 15], [x + 6, 15], [x + 3, 18], [x - 3, 18]], '#a0e0f0'); } });
  sprite(base, toi, () => { poly([[2, 26], [11, 26], [11, 40], [2, 40], [7, 33]], nen); poly([[62, 26], [53, 26], [53, 40], [62, 40], [57, 33]], nen); });
  sprite(base, toi, () => rect(9, 22, 46, 18, nen)); line(10, 23, 53, 23, vien); line(10, 38, 53, 38, vien);
  chuViet(chu, 30, chuMau, toi);
});
them('Màn kết quả', 'nhan-moi', 'Nhãn lá mới', 64, 20, (base) => {
  sprite(base, toi, () => poly([[14, 3], [50, 3], [46, 10], [50, 17], [14, 17], [18, 10]], '#e02850'));
  chuViet('Mới', 8, '#ffffff', toi); sao(10, 5, 3, '#ffe060'); sao(54, 15, 2, '#ffe060');
});
them('Màn kết quả', 'sao-co', 'Sao sáng', 16, 16, (base) => sprite(base, toi, () => { sao5(7.5, 8, 7, '#ffc828'); sao5(7.5, 8, 4, '#fff090'); }));
them('Màn kết quả', 'sao-trong', 'Sao mờ', 16, 16, (base) => sprite(base, toi, () => { sao5(7.5, 8, 7, '#585068'); sao5(7.5, 8, 4, '#38304c'); }));
them('Màn kết quả', 'doi-xu', 'Lá trùng đổi Xu AVION', 64, 32, (base) => {
  sprite(base, toi, () => { rect(3, 5, 14, 22, '#f4e8c8'); rect(5, 7, 10, 18, '#5a3898'); }); sao5(10, 16, 4, '#ffe060');
  sprite(base, toi, () => { rect(22, 14, 10, 5, '#ffffff'); poly([[31, 9], [39, 16], [31, 24]], '#ffffff'); });
  sprite(base, toi, () => ell(51, 16, 11, 11, '#d89820')); ell(51, 16, 8.5, 8.5, '#ffd048'); poly([[51, 10], [56, 21], [53, 21], [51, 17], [49, 21], [46, 21]], '#8c5c10'); line(48, 19, 54, 19, '#8c5c10');
});
them('Màn kết quả', 'chua-co', 'Lá chưa sở hữu', 64, 96, (base) => {
  rect(0, 0, 64, 96, '#201c2c'); rect(2, 2, 60, 92, '#48405c'); rect(4, 4, 56, 88, '#2c2840');
  for (let i = 0; i < 70; i++) px(5 + rnd() * 54, 5 + rnd() * 86, '#3c3654');
  sprite(base, toi, () => { ell(32, 34, 13, 13, '#14101c'); poly([[14, 72], [18, 54], [26, 48], [38, 48], [46, 54], [50, 72]], '#14101c'); });
  line(28, 29, 31, 26, '#a8a0c0'); line(31, 26, 35, 27, '#a8a0c0'); line(35, 27, 37, 31, '#a8a0c0'); line(37, 31, 32, 37, '#a8a0c0'); line(32, 37, 32, 40, '#a8a0c0'); rect(31, 43, 3, 3, '#a8a0c0');
  chuViet('Chưa có', 80, '#c8c0e0', toi);
});
