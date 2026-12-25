// Ngày, chiều, đêm cho các cảnh tiến độ cũ (cây, bến cảng, hải đăng, vườn).
// Buổi: 0 ngày, 1 chiều, 2 đêm. Mỗi cảnh có một buổi gốc vẽ sẵn; hai buổi kia vẽ bằng cách
// thay trời, đổi mặt trời hay trăng và nhuộm màu phần còn lại.
import { hash, dither } from './canh.js';

export const buoiTheoGio = (gio = new Date().getHours()) => (gio >= 6 && gio < 17 ? 0 : gio >= 17 && gio < 19 ? 1 : 2);

export const TROI_BUOI = [
  ['#3f8fd8', '#5aa5e4', '#7fc0ee', '#a9d9f3', '#d3ecf3', '#fbf0d6'],
  ['#34367e', '#5f4896', '#9c5a9c', '#d97088', '#f7986c', '#ffc880'],
  ['#070a24', '#0d1338', '#151f50', '#213069', '#334780', '#4d6496'],
];
export const MAY_BUOI = [
  ['#ffffff', '#f4fbfd', '#dcedf6', '#c4dcec'],
  ['#ffd6c0', '#f8b0a8', '#d8889c', '#a86c94'],
  ['#66739f', '#525e8e', '#404a7a', '#323a68'],
];

// nhân và cộng cho từng kênh, theo cặp "buổi gốc > buổi muốn có"
const SAC = {
  '1>0': [[0.94, 0], [1.03, 2], [1.08, 4]],
  '2>0': [[1.5, 22], [1.45, 24], [1.25, 14]],
  '0>1': [[1.04, 12], [0.86, 4], [0.8, 16]],
  '2>1': [[1.4, 34], [1.18, 14], [0.96, 10]],
  '0>2': [[0.5, 10], [0.56, 14], [0.72, 34]],
  '1>2': [[0.52, 8], [0.6, 14], [0.78, 30]],
};

// nhuộm mọi điểm có màu; 'giu' là ảnh chụp trời, mặt trời, trăng: điểm nào còn y nguyên thì để
export function nhuom(s, goc, buoi, giu) {
  const k = SAC[`${goc}>${buoi}`];
  if (!k) return;
  const d = s.data;
  for (let i = 0; i < d.length; i += 4) {
    if (!d[i + 3] || (giu && giu[i + 3] && d[i] === giu[i] && d[i + 1] === giu[i + 1] && d[i + 2] === giu[i + 2])) continue;
    for (let c = 0; c < 3; c++) d[i + c] = d[i + c] * k[c][0] + k[c][1];
  }
}

// mặt trời (ngày, chiều) hoặc trăng khuyết và sao (đêm); saoToi: sao chỉ rải phía trên mức này
export function thienThe(s, buoi, cx, cy, saoToi, r = 14) {
  if (buoi === 2) {
    for (let i = 0; i < (s.w * saoToi) / 420; i++) s.set(Math.floor(hash(i, 1, 61) * s.w), Math.floor(hash(i, 2, 61) * saoToi), hash(i, 3, 61) > 0.8 ? '#ffffff' : '#a9b4e8');
  }
  const [loi, vien, quang] = [['#fffbe0', '#ffe27a', '#fff2c4'], ['#ffe9b0', '#ffb347', '#ffd9a0'], ['#fff6cc', '#e8dca4', '#3c4a80']][buoi];
  for (let y = -r * 2; y <= r * 2; y++) for (let x = -r * 2; x <= r * 2; x++) {
    const d = Math.hypot(x, y);
    const khuyet = buoi === 2 && (x - r * 0.45) ** 2 + (y + r * 0.25) ** 2 <= r * r * 0.7;
    if (d <= r && !khuyet) s.set(cx + x, cy + y, d < r * 0.75 ? loi : vien);
    else if (d > r + 1 && d < r * 2 && dither(x, y) > (d - r - 1) / r) s.set(cx + x, cy + y, quang);
  }
}
