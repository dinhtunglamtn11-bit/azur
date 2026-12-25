// Banner 200x128 cho hai mục quay của mỗi bộ: tiêu đề, ba lá trưng bày của bộ, hàng sao.
// Nạp các file the-ve-<bộ>.js trước để có hình lá bài.
import { W, H, layer, sprite, rect, chuViet, veThe } from '../the-but.js';
import { MAU_BO } from './the-ve-chung.js';

const MAU = { trung: { trim: '#ffd978', edge: '#c0342c', plate: '#5a1418', dark: '#220406', text: '#fff4c8' }, ...MAU_BO };

function veTieuDe(chu, k) {
  const base = layer();
  sprite(base, null, () => {});
  chuViet(chu, 6, k.text, k.dark);
  const cv = document.createElement('canvas');
  cv.width = W; cv.height = 14;
  const g = cv.getContext('2d');
  base.forEach((c, i) => { const x = i % W, y = Math.floor(i / W); if (c && y < 14) { g.fillStyle = c; g.fillRect(x, y, 1, 1); } });
  return cv;
}

// la: tên 3 lá (trái, giữa, phải)
export function veBanner(bo, loai, chu, la) {
  const k = MAU[bo], ngoc = loai === 'ngoc';
  const cv = document.createElement('canvas');
  cv.width = 200; cv.height = 128; cv.setAttribute('role', 'img'); cv.setAttribute('aria-label', `${chu} · ${bo}`);
  const g = cv.getContext('2d');
  const o = (c, x, y, w, h) => { g.fillStyle = c; g.fillRect(x, y, w, h); };
  o(k.plate, 0, 0, 200, 128);
  // tia sáng và hạt lấp lánh; quay Ngọc thì dày hơn
  for (let y = 0; y < 128; y++) for (let x = 0; x < 200; x++) {
    const goc = Math.atan2(y - 70, x - 100), tia = Math.floor((goc + Math.PI) / (Math.PI / (ngoc ? 16 : 10))) % 2;
    if (tia && (ngoc || (x + y) % 2 === 0)) o(k.edge, x, y, 1, 1);
  }
  o(k.dark, 0, 0, 200, 18); o(k.trim, 0, 18, 200, 1);
  g.drawImage(veTieuDe(chu, k), 68, 0);
  for (const [i, x] of [[0, 3], [2, 133], [1, 68]]) {
    const the = veThe(la[i]);
    if (!the) continue;
    const y = i === 1 ? 20 : 24;
    o(k.dark, x - 1, y - 1, 66, 98);
    if (i === 1) o('#ffe048', x - 1, y - 1, 66, 98);
    g.drawImage(the, x, y);
  }
  // hàng sao: 1-3 hoặc 4-5
  o(k.dark, 0, 118, 200, 10); o(k.trim, 0, 117, 200, 1);
  const so = ngoc ? 5 : 3;
  for (let s = 0; s < so; s++) {
    const x = 100 - so * 5 + s * 10 + 2;
    for (const [a, b, w] of [[2, 0, 1], [1, 1, 3], [-1, 2, 7], [0, 3, 5], [0, 4, 5], [0, 5, 2], [3, 5, 2]]) o('#ffe048', x + a, 119 + b, w, 1);
  }
  for (const [x, y] of ngoc ? [[14, 9], [40, 6], [160, 7], [186, 10]] : [[20, 9], [180, 9]]) { o('#ffffff', x, y, 1, 1); o(k.trim, x - 2, y, 2, 1); o(k.trim, x + 1, y, 2, 1); o(k.trim, x, y - 2, 1, 2); o(k.trim, x, y + 1, 1, 2); }
  o(k.edge, 0, 0, 200, 2); o(k.edge, 0, 126, 200, 2); o(k.edge, 0, 0, 2, 128); o(k.edge, 198, 0, 2, 128);
  return cv;
}
