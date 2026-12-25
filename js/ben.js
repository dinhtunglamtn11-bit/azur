// Hình tiến độ của Thương mại (bến cảng) và IELTS (hải đăng). Khung 320 điểm cho nét mịn.
import { hash, dither, surface, gradient, sprite, GULL } from './canh.js';
import { TROI_BUOI, MAY_BUOI, nhuom, thienThe } from './buoi.js';

const S = 320;
const clamp = (v) => Math.max(0, Math.min(1, v));
const avg = (a) => (a.length ? a.reduce((x, y) => x + y, 0) / a.length : 0);
const pick = (list, t) => list[Math.max(0, Math.min(list.length - 1, Math.round(t)))];

// ---------- công cụ ----------
const oval = (s, cx, cy, rx, ry, c) => {
  for (let y = -ry; y <= ry; y++) for (let x = -rx; x <= rx; x++) if ((x / rx) ** 2 + (y / ry) ** 2 <= 1) s.set(cx + x, cy + y, c);
};
const line = (s, x0, y0, x1, y1, c, w = 1) => {
  const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0)) || 1;
  for (let i = 0; i <= n; i++) s.rect(Math.round(x0 + ((x1 - x0) * i) / n), Math.round(y0 + ((y1 - y0) * i) / n), w, w, c);
};
// hộp có viền, cạnh trên sáng, cạnh phải tối
const block = (s, x, y, w, h, [edge, light, main, dark]) => {
  s.rect(x, y, w, h, edge);
  s.rect(x + 1, y + 1, w - 2, h - 2, main);
  s.rect(x + 1, y + 1, w - 2, 1, light);
  s.rect(x + 1, y + 1, 1, h - 2, light);
  s.rect(x + w - 3, y + 2, 2, h - 3, dark);
};
// dãy núi chuyển sắc, chân núi mờ dần vào sương
function hills(s, base, amp, len, seed, tones, bottom) {
  for (let x = 0; x < s.w; x++) {
    const top = Math.round(base - amp * (0.55 * Math.sin(x / len + seed) + 0.3 * Math.sin(x / (len * 0.45) + seed * 2.7) + 0.15 * Math.sin(x / (len * 0.17) + seed * 5)));
    for (let y = top; y < bottom; y++) {
      const t = ((y - top) / Math.max(1, bottom - top)) * (tones.length - 1) + dither(x, y);
      s.set(x, y, y === top ? tones[0] : pick(tones.slice(1), t - 0.3));
    }
  }
}
// đám mây dài nhiều tầng, đáy phẳng
function cloud(seed, w, tones) {
  const s = surface(w, 40);
  for (let i = 0; i < 9; i++) {
    const r = 5 + hash(i, seed, 3) * 9;
    const cx = 12 + (i / 8) * (w - 24), cy = 30 - r * 0.6 - hash(i, seed, 5) * 6 * Math.sin((i / 8) * Math.PI);
    for (let y = -16; y <= 16; y++) for (let x = -18; x <= 18; x++) {
      const px = Math.round(cx + x), py = Math.round(cy + y);
      if (x * x + y * y * 1.7 < r * r && py <= 30) s.set(px, py, pick(tones, ((y / r) + 0.7) * 1.6 + dither(px, py)));
    }
  }
  return s.canvas();
}
// bóng dưới nước: lật ảnh theo dải ngang, gợn theo sóng
function mirror(g, image, waterY, t, alpha = 0.34, rows = 60) {
  g.globalAlpha = alpha;
  for (let i = 0; i < rows && waterY + i < S; i++) {
    const src = waterY - 1 - Math.round(i * 1.25);
    if (src < 0) break;
    g.drawImage(image, 0, src, image.width, 1, Math.round(Math.sin(t * 2.2 + i * 0.55) * (0.6 + i * 0.07)), waterY + i, image.width, 1);
  }
  g.globalAlpha = 1;
}
function glints(g, t, top, color, n, x0 = 0, x1 = S) {
  g.fillStyle = color;
  for (let i = 0; i < n; i++) {
    if (Math.sin(t * 2 + i * 1.7) < 0) continue;
    const y = top + 3 + Math.floor(hash(i, 1, 91) * (S - top - 6));
    g.fillRect(Math.round(x0 + ((hash(i, 2, 91) * (x1 - x0) + t * (3 + (i % 4) * 2)) % (x1 - x0))), y, 2 + (i % 4) * 2, 1);
  }
}
function gulls(g, t, n) {
  for (let i = 0; i < n; i++) sprite(g, GULL[Math.floor(t * 4 + i) % 2], { w: '#ffffff' }, ((t * (11 + i * 3) + i * 96) % 380) - 30, 48 + ((i * 29) % 70) + Math.sin(t * 1.5 + i) * 7);
}

// ======================= BẾN CẢNG =======================
export const HARBOR = ['Bến trống', 'Sạp hàng', 'Cửa hiệu', 'Công ty', 'Thương cảng'];
export const harborStage = (t) => (t < 0.015 ? 0 : t < 0.25 ? 1 : t < 0.5 ? 2 : t < 0.8 ? 3 : 4);
export const harborHint = (stage) => ['Chạm biển để thấy sóng', 'Chạm sạp để rao hàng, chạm thùng hàng để xem chủ đề', 'Chạm phố để bật đèn, chạm thùng hàng để xem chủ đề', 'Chạm thuyền để kéo còi, chạm phố để bật đèn', 'Chạm tàu để kéo còi, chạm trời để bắn pháo hoa'][stage];

const QUAY = 232; // mặt bến
const WATER = 252;

// mái ngói cong kiểu Á Đông
function roof(s, x, y, w, h, tile = ['#1f4a52', '#2f6d72', '#48918f']) {
  for (let r = 0; r < h; r++) {
    const ext = Math.round((r / h) ** 1.6 * 9) + 1;
    const left = x + Math.round((h - r) * 0.7) - ext, right = x + w - Math.round((h - r) * 0.7) + ext;
    for (let px = left; px <= right; px++) s.set(px, y + r, (px - x) % 4 === 0 ? tile[0] : (px - x) % 4 === 1 ? tile[2] : tile[1]);
  }
  s.rect(x + Math.round(h * 0.7) - 2, y - 2, w - Math.round(h * 1.4) + 4, 2, '#d9a441');
  s.rect(x - 10, y + h, w + 20, 2, '#3b2416');
  s.rect(x - 8, y + h - 1, w + 16, 1, '#d9a441');
  for (const [cx, d] of [[x - 10, -1], [x + w + 9, 1]]) { s.rect(cx, y + h - 3, 2, 3, '#d9a441'); s.set(cx + d, y + h - 4, '#ffd766'); }
}
// cửa sổ chấn song gỗ
function lattice(s, lit, x, y, w = 13, h = 15) {
  block(s, x - 2, y - 2, w + 4, h + 4, ['#3b2416', '#a5663a', '#7a4526', '#5a3018']);
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) s.set(x + i, y + j, i + j < w * 0.7 ? '#cdefff' : '#7fc0e0');
  for (let i = 3; i < w; i += 4) s.rect(x + i, y, 1, h, '#5a3018');
  for (let j = 4; j < h; j += 5) s.rect(x, y + j, w, 1, '#5a3018');
  s.rect(x - 3, y + h + 2, w + 6, 2, '#d9b27a');
  lit.push([x, y, w, h]);
}

// công ty: tháp kính văn phòng mái ngói
function tower(s, lit, x, base) {
  const w = 62, h = 128, top = base - h;
  block(s, x, top, w, h, ['#22303f', '#e6f0f6', '#b9cbd8', '#8499ab']);
  for (let row = 0; row < 8; row++) {
    const y = top + 7 + row * 13;
    for (let col = 0; col < 5; col++) {
      const wx = x + 5 + col * 11;
      s.rect(wx - 1, y - 1, 10, 11, '#33475c');
      for (let j = 0; j < 9; j++) for (let i = 0; i < 8; i++) s.set(wx + i, y + j, pick(['#e3f8ff', '#a9dcf2', '#72b4dc', '#4f8fc0'], (i + j) / 4.5 + dither(wx + i, y + j)));
      lit.push([wx, y, 8, 9]);
    }
    s.rect(x + 1, y + 11, w - 2, 1, '#f4f9fc');
  }
  roof(s, x + 2, top - 13, w - 4, 11, ['#7a1f1a', '#a8332a', '#c94a3a']);
  s.rect(x + w / 2, top - 30, 2, 17, '#55606c');
  s.rect(x + w / 2 + 2, top - 30, 13, 8, '#d9483b'); s.rect(x + w / 2 + 6, top - 28, 3, 4, '#ffd447');
  block(s, x + 18, base - 22, 26, 22, ['#3b2416', '#ffd766', '#c9962c', '#8a6416']);
  s.rect(x + 22, base - 18, 8, 18, '#5a8fb8'); s.rect(x + 32, base - 18, 8, 18, '#5a8fb8'); s.rect(x + 23, base - 17, 2, 14, '#cdefff');
}

// cửa hiệu hai tầng mái ngói, biển hiệu và đèn lồng
function shop(s, lit, x, base) {
  const w = 76;
  block(s, x, base - 76, w, 76, ['#3b2416', '#fff4d8', '#efd6a4', '#c9a870']);
  for (const px of [x + 2, x + w - 7]) block(s, px, base - 76, 6, 76, ['#4a1c14', '#d9574a', '#a8332a', '#7a1f1a']);
  roof(s, x, base - 92, w, 16);
  for (const wx of [x + 13, x + 32, x + 51]) lattice(s, lit, wx, base - 68);
  roof(s, x, base - 49, w, 8);
  block(s, x + 16, base - 39, 44, 12, ['#3b2416', '#ffd766', '#8a1f1a', '#6a140f']);
  for (let i = 0; i < 4; i++) { const gx = x + 20 + i * 10; s.rect(gx, base - 36, 6, 1, '#ffd766'); s.rect(gx + 2, base - 37, 1, 7, '#ffd766'); s.rect(gx, base - 33, 6, 1, '#ffd766'); s.set(gx + 1, base - 31, '#ffd766'); s.set(gx + 4, base - 31, '#ffd766'); }
  block(s, x + 27, base - 25, 22, 25, ['#3b2416', '#a5663a', '#7a4526', '#5a3018']);
  s.rect(x + 37, base - 23, 1, 23, '#3b2416'); s.rect(x + 34, base - 13, 2, 3, '#ffd766'); s.rect(x + 39, base - 13, 2, 3, '#ffd766');
  lattice(s, lit, x + 9, base - 21, 12, 13); lattice(s, lit, x + 55, base - 21, 12, 13);
}

// sạp hàng: mái vải sọc, rổ quả, người bán
function stall(s, x, base) {
  for (const px of [x + 2, x + 45]) block(s, px, base - 44, 4, 44, ['#3b2416', '#b98552', '#8a5a32', '#6a4224']);
  for (let i = -5; i < 56; i++) {
    const red = Math.floor((i + 5) / 8) % 2 === 0, drop = 3 - Math.abs(((i + 5) % 8) - 3.5) | 0;
    for (let j = 0; j < 14 + drop; j++) s.set(x + i, base - 56 + j + Math.round(Math.max(0, 6 - j) * Math.abs(i - 25) / 40), j === 0 ? '#3b2416' : red ? (j < 4 ? '#e8695a' : j > 12 ? '#93302c' : '#c8463a') : j < 4 ? '#ffffff' : j > 12 ? '#d8c8a0' : '#fdf0cc');
  }
  // người bán
  oval(s, x + 25, base - 33, 5, 5, '#f2c49a'); s.rect(x + 20, base - 40, 11, 4, '#3b2416'); s.set(x + 23, base - 33, '#3b2416'); s.set(x + 27, base - 33, '#3b2416');
  block(s, x + 18, base - 28, 15, 12, ['#1c3050', '#6a9ad0', '#3f6aa0', '#2f507c']);
  block(s, x, base - 18, 52, 18, ['#3b2416', '#e3b878', '#b98552', '#8a5a32']);
  for (let i = 1; i < 52; i += 10) s.rect(x + i, base - 16, 1, 15, '#8a5a32');
  for (let b = 0; b < 3; b++) {
    const bx = x + 3 + b * 17, col = [['#c8463a', '#ff8a7a'], ['#e8982f', '#ffd766'], ['#3f8a35', '#9ad85c']][b];
    for (const [fx, fy] of [[2, 0], [6, 0], [10, 0], [4, -3], [8, -3], [6, -6]]) { oval(s, bx + fx, base - 22 + fy, 2, 2, col[0]); s.set(bx + fx - 1, base - 23 + fy, col[1]); }
    block(s, bx - 1, base - 22, 15, 6, ['#3b2416', '#d9b27a', '#a97540', '#7a5028']);
  }
}

function stoneQuay(s) {
  s.rect(0, QUAY - 1, 236, 1, '#3b3440');
  s.rect(0, QUAY, 236, 3, '#e4d6c0');
  s.rect(0, QUAY + 3, 236, WATER - QUAY - 3, '#8d8088');
  for (let row = 0; row < 3; row++) {
    const y = QUAY + 4 + row * 6;
    for (let x = -(row % 2) * 8; x < 236; x += 16) {
      s.rect(x, y, 15, 5, hash(x, row, 13) > 0.5 ? '#a2949a' : '#948690');
      s.rect(x, y, 15, 1, '#bdb0b4');
      s.rect(x, y + 5, 16, 1, '#5e5260'); s.rect(x + 15, y, 1, 5, '#5e5260');
    }
  }
  for (let x = 0; x < 236; x++) if (hash(x >> 1, 2, 17) > 0.55) s.rect(x, WATER - 2, 1, 2, '#4f7a55');
  s.rect(236, QUAY, 3, WATER - QUAY, '#3b3440');
  for (const x of [10, 70, 160, 226]) { block(s, x, QUAY - 6, 7, 6, ['#1c1a24', '#8a8a98', '#55556a', '#3a3a4c']); s.rect(x - 1, QUAY - 7, 9, 2, '#1c1a24'); }
}

// thùng container: mỗi chủ đề một thùng, màu dâng theo tiến độ
const CARGO = [['#5a140f', '#f0776a', '#d9483b', '#a33227'], ['#10324f', '#6fb0e8', '#3f7fc4', '#2d5d94'], ['#173c14', '#8fd070', '#57a83c', '#3f7e2c'], ['#5a3608', '#ffc45c', '#e8982f', '#b07020'], ['#2f1c48', '#b890e0', '#8a5cb8', '#66428c']];
function cargo(s, topics, passed) {
  const slots = [];
  const wide = topics.length > 10 ? 5 : 4; // 5+4+3+2 = đủ 14 chủ đề
  for (let row = 0; slots.length < topics.length && row < 4; row++) for (let col = 0; col < wide - row && slots.length < topics.length; col++) slots.push([158 + col * 19 + row * 9, QUAY - 13 - row * 12]);
  return slots.map(([x, y], i) => {
    const p = clamp(topics[i]);
    s.rect(x, y, 18, 12, '#2a2230');
    s.rect(x + 1, y + 1, 16, 10, '#6e6678');
    for (let k = 3; k < 16; k += 3) s.rect(x + k, y + 2, 1, 8, '#5a5264');
    const fill = p > 0 ? Math.max(2, Math.round(p * 10)) : 0;
    const c = CARGO[i % 5];
    for (let j = 0; j < fill; j++) for (let k = 0; k < 16; k++) s.set(x + 1 + k, y + 10 - j, k % 3 === 2 ? c[3] : k % 3 === 0 ? c[1] : c[2]);
    if (p >= 1) s.rect(x + 1, y + 1, 16, 1, c[1]);
    if (passed[i]) { s.rect(x + 8, y - 8, 1, 8, '#3b2416'); s.rect(x + 9, y - 8, 6, 4, '#ffd447'); s.set(x + 11, y - 7, '#d9483b'); }
    return { i, x: x + 9, y: y + 6 };
  });
}

function gantry(s) {
  const y = 74;
  for (const x of [240, 296]) {
    block(s, x, y + 16, 7, WATER - y - 16, ['#6a4a08', '#ffe07a', '#f2b51d', '#c08a10']);
    for (let k = y + 26; k < WATER - 16; k += 16) { line(s, x, k, x + 6, k + 14, '#9a6c08'); line(s, x + 6, k, x, k + 14, '#9a6c08'); }
    block(s, x - 4, WATER - 6, 15, 7, ['#1c1a24', '#8a8a98', '#55556a', '#3a3a4c']);
  }
  block(s, 190, y + 8, 128, 10, ['#6a4a08', '#ffe07a', '#f2b51d', '#c08a10']);
  for (let x = 194; x < 314; x += 12) { line(s, x, y + 10, x + 6, y + 16, '#9a6c08'); line(s, x + 6, y + 16, x + 12, y + 10, '#9a6c08'); }
  block(s, 262, y - 12, 26, 20, ['#22303f', '#ffffff', '#e2e8ee', '#aab8c4']);
  for (let i = 0; i < 3; i++) s.rect(265 + i * 7, y - 8, 5, 8, '#72b4dc');
  s.rect(274, y - 26, 2, 14, '#55606c'); s.rect(273, y - 29, 4, 3, '#ff5a48');
  line(s, 274, y - 24, 194, y + 8, '#4a4a58'); line(s, 276, y - 24, 314, y + 8, '#4a4a58');
}

function cargoShip() {
  const s = surface(150, 74);
  for (let y = 0; y < 26; y++) {
    const left = Math.round(y * 0.75), right = 149 - Math.round(y * 0.2);
    for (let x = left; x <= right; x++) s.set(x, 42 + y, y === 0 ? '#e8e0d0' : y < 4 ? '#3a4a60' : y < 15 ? (dither(x, y) > 0.2 ? '#2c3a4e' : '#26323f') : y < 17 ? '#f4f1e8' : y < 23 ? '#c8463a' : '#93302c');
  }
  for (let x = 14; x < 100; x += 11) { oval(s, x, 50, 2, 2, '#f2d27a'); s.set(x - 1, 49, '#fff6c8'); }
  [[14, 0], [34, 1], [54, 2], [74, 3], [24, 4], [44, 0], [64, 1]].forEach(([x, c], i) => block(s, x, i < 4 ? 30 : 19, 20, 12, CARGO[c]));
  for (let i = 0; i < 7; i++) for (let k = 4; k < 18; k += 4) s.rect([14, 34, 54, 74, 24, 44, 64][i] + k, (i < 4 ? 32 : 21), 1, 8, CARGO[[0, 1, 2, 3, 4, 0, 1][i]][3]);
  block(s, 106, 12, 34, 31, ['#22303f', '#ffffff', '#eef1f4', '#b8c4d0']);
  for (let row = 0; row < 2; row++) for (let i = 0; i < 4; i++) block(s, 109 + i * 7, 16 + row * 11, 7, 7, ['#33475c', '#cdefff', '#72b4dc', '#4f8fc0']);
  s.rect(102, 11, 42, 2, '#8a96a4');
  block(s, 118, 0, 12, 12, ['#3b1410', '#f0776a', '#d9483b', '#a33227']); s.rect(118, 3, 12, 3, '#f4f1e8');
  s.rect(4, 26, 1, 17, '#55606c'); s.rect(5, 26, 8, 5, '#ffd447');
  for (let x = 2; x < 106; x += 6) s.rect(x, 39, 1, 3, '#c8d0d8');
  s.rect(2, 39, 104, 1, '#c8d0d8');
  return s.canvas();
}

// thuyền buồm đỏ kiểu thuyền mành
function junk() {
  const s = surface(72, 78);
  for (let y = 0; y < 14; y++) for (let x = 2 + Math.round(y * 0.9); x <= 68 - Math.round(y * 0.6) - (y < 3 ? 0 : 1); x++) s.set(x, 60 + y, y === 0 ? '#e3b878' : y % 4 === 0 ? '#4a2a17' : y < 7 ? '#9a6434' : '#6f4422');
  block(s, 52, 52, 16, 9, ['#3b2416', '#d9b27a', '#a97540', '#7a5028']);
  for (const [mx, top, w, h] of [[22, 6, 24, 44], [46, 18, 19, 32]]) {
    s.rect(mx, top - 4, 2, 66 - top, '#4a2a17');
    for (let j = 0; j < h; j++) {
      const wide = Math.round(w * (0.55 + 0.45 * Math.sin((j / h) * 2.4 + 0.35)));
      for (let i = 0; i < wide; i++) s.set(mx + 3 + i, top + j, j % 8 === 0 ? '#6a140f' : i > wide - 4 ? '#93302c' : i < 4 ? '#e8695a' : '#c8463a');
    }
  }
  s.rect(23, 0, 9, 4, '#ffd447');
  return s.canvas();
}

function harborBack(buoi) {
  const s = surface(S, S);
  const doi = buoi !== 0;
  gradient(s, doi ? TROI_BUOI[buoi] : ['#3f86cc', '#57a0da', '#7cbce6', '#a9d8ee', '#d6ecee', '#fbe8c4', '#fdd7a0'], 210);
  if (doi) thienThe(s, buoi, 262, buoi === 1 ? 132 : 70, 150, 17);
  else   for (let y = -34; y <= 34; y++) for (let x = -34; x <= 34; x++) { // mặt trời và quầng
    const d = Math.hypot(x, y);
    if (d < 17) s.set(262 + x, 132 + y, d < 13 ? '#fffbe0' : '#ffe9a0');
    else if (d < 34 && dither(x, y) > (d - 25) / 18) s.set(262 + x, 132 + y, '#ffeebc');
  }
  const troi = doi ? s.data.slice() : null;
  hills(s, 158, 30, 46, 1.4, ['#b4cbe0', '#a2bcd6', '#b0c8dc', '#c9dbe4'], 214);
  hills(s, 186, 16, 34, 4.2, ['#8db8b4', '#76a6a4', '#88b4ae', '#a8c8bc'], 224);
  // thành phố xa
  for (let i = 0; i < 17; i++) {
    const x = i * 19 + Math.floor(hash(i, 1, 23) * 6), w = 10 + Math.floor(hash(i, 2, 23) * 8), h = 16 + Math.floor(hash(i, 3, 23) * 36);
    const c = hash(i, 4, 23) > 0.5 ? ['#7f95b4', '#94a9c4'] : ['#8ea2bc', '#a2b5cc'];
    s.rect(x, 214 - h, w, h + 10, c[0]); s.rect(x, 214 - h, 2, h + 10, c[1]);
    if (i % 4 === 1) { s.rect(x + w / 2 - 1, 214 - h - 12, 2, 12, c[0]); oval(s, x + Math.floor(w / 2), 214 - h - 6, 3, 3, c[1]); }
    else if (i % 3 === 0) for (let r = 0; r < 4; r++) s.rect(x + r, 214 - h - 4 + r, w - r * 2, 1, '#6a7f9e');
    for (let y = 218 - h; y < 210; y += 6) for (let dx = 3; dx < w - 2; dx += 4) s.rect(x + dx, y, 2, 3, hash(x + dx, y, 29) > 0.72 ? '#fdf0b0' : '#c4d6e8');
  }
  hills(s, 220, 5, 14, 2, ['#6fa463', '#5a8f55', '#4e8050'], 234);
  for (let y = 214; y < S; y++) for (let x = 0; x < S; x++) s.set(x, y < 228 ? -1 : y, y === 228 ? '#d6f2f4' : pick(['#6cc0d8', '#46a2c4', '#2f85ae', '#226a94', '#1a5478'], ((y - 228) / (S - 228)) * 4.4 + dither(x, y) * 0.9));
  nhuom(s, 0, buoi, troi);
  return s.canvas();
}

// topics: tiến độ từng chủ đề; passed: chủ đề đã qua kiểm tra (mỗi cái một lá cờ)
export function harborScene(topics, passed = [], names = [], buoi = 0) {
  const total = avg(topics);
  const stage = harborStage(total);
  const s = surface(S, S);
  const lit = [];
  if (stage >= 3) tower(s, lit, 6, QUAY - 1);
  if (stage >= 2) shop(s, lit, 78, QUAY - 1);
  stoneQuay(s);
  if (stage === 1 || stage === 2) stall(s, stage === 2 ? 14 : 56, QUAY - 1); // lên công ty thì sạp dẹp
  if (stage === 0) { // bến mới có vài thùng gỗ và cây đèn
    for (const [x, y] of [[40, 18], [60, 18], [50, 36]]) { block(s, x, QUAY - y - 1, 20, 18, ['#3b2416', '#e3b878', '#b98552', '#8a5a32']); line(s, x + 3, QUAY - y + 2, x + 16, QUAY - y + 13, '#8a5a32'); }
    for (const x of [108, 122]) { oval(s, x, QUAY - 10, 6, 9, '#8a5a32'); s.rect(x - 6, QUAY - 14, 13, 2, '#55606c'); s.rect(x - 6, QUAY - 6, 13, 2, '#55606c'); }
  }
  for (const x of stage >= 2 ? [72, 154] : [24, 150]) { s.rect(x, QUAY - 40, 2, 40, '#2a2230'); s.rect(x - 2, QUAY - 3, 6, 3, '#2a2230'); block(s, x - 3, QUAY - 48, 8, 9, ['#2a2230', '#fff6c8', '#ffd766', '#d9a441']); s.rect(x - 4, QUAY - 50, 10, 2, '#2a2230'); }
  if (stage >= 4) gantry(s);
  const boxes = cargo(s, topics, passed);
  nhuom(s, 0, buoi);
  const image = s.canvas();
  const ship = cargoShip(), boat = junk();
  const scratch = document.createElement('canvas');
  scratch.width = scratch.height = S;
  const sg = scratch.getContext('2d');
  const lamps = stage >= 2 ? [88, 100, 134, 146] : [];
  const walkers = Array.from({ length: Math.min(3, stage) }, (_, i) => ({ speed: 7 + i * 4, offset: i * 61, color: ['#d9483b', '#3f7fc4', '#57a83c'][i] }));
  let horn = 0, night = buoi === 2;
  return {
    w: S, h: S,
    back: harborBack(buoi),
    layer: image,
    ground: WATER,
    sway: 0,
    clouds: [
      { image: cloud(2, 96, buoi ? MAY_BUOI[buoi] : ['#ffffff', '#f4fbfd', '#dcedf6', '#c4dcec']), x: 20, y: 10, speed: 2.4 },
      { image: cloud(7, 72, buoi ? MAY_BUOI[buoi] : ['#ffffff', '#f4fbfd', '#dcedf6', '#c4dcec']), x: 190, y: 38, speed: 1.6 },
      { image: cloud(11, 56, buoi ? MAY_BUOI[buoi] : ['#fff6e4', '#fdeed0', '#f4dcc0', '#e4c8b8']), x: 330, y: 70, speed: 3.2 },
    ],
    under(g, t) {
      mirror(g, image, WATER, t, 0.36);
      g.fillStyle = buoi === 2 ? 'rgba(190,210,255,.4)' : 'rgba(255,240,180,.55)'; // vệt nắng trên nước
      for (let i = 0; i < 18; i++) { const w = 4 + ((i * 7) % 14); g.fillRect(Math.round(262 - w / 2 + Math.sin(t * 2 + i) * 6), WATER + i * 4, w, 1); }
    },
    over(g, t) {
      glints(g, t, WATER, '#bfeaf2', 46);
      const bob = Math.round(Math.sin(t * 1.8));
      sg.clearRect(0, 0, S, S);
      if (stage >= 4) sg.drawImage(ship, Math.round(166 + Math.sin(t * 0.16) * 6), 222 + bob);
      if (stage >= 2) sg.drawImage(boat, stage >= 4 ? Math.round(40 + Math.sin(t * 0.12) * 30) : Math.round(214 + Math.sin(t * 0.22) * 16), (stage >= 4 ? 224 : 204) - bob);
      mirror(g, scratch, 296 + bob, t, 0.28, 24);
      g.drawImage(scratch, 0, 0);
      for (const x of [166, 186, 214, 236]) if (stage >= 4) { g.fillStyle = '#d6f2f4'; g.fillRect(x + Math.round(Math.sin(t * 3 + x) * 3), 290 + bob, 12, 1); }
      for (const w of walkers) { // người đi lại trên bến
        const span = 150, p = (t * w.speed + w.offset) % (span * 2), x = Math.round(6 + (p < span ? p : span * 2 - p)), step = Math.floor(t * 6 + w.offset) % 2;
        g.fillStyle = '#f2c49a'; g.fillRect(x + 1, QUAY - 13, 4, 4); g.fillStyle = '#2a1a10'; g.fillRect(x + 1, QUAY - 14, 4, 2);
        g.fillStyle = w.color; g.fillRect(x, QUAY - 9, 6, 6);
        g.fillStyle = '#26323f'; g.fillRect(x + step, QUAY - 3, 2, 3); g.fillRect(x + 4 - step, QUAY - 3, 2, 3);
        g.fillStyle = '#b98552'; g.fillRect(x + (p < span ? 6 : -4), QUAY - 8, 4, 4);
      }
      for (const [i, x] of lamps.entries()) { // đèn lồng trước cửa hiệu
        const dx = Math.round(Math.sin(t * 1.8 + i) * 1.3), y = QUAY - 45;
        if (night) { g.fillStyle = 'rgba(255,170,60,.3)'; g.fillRect(x + dx - 7, y - 3, 15, 17); }
        g.fillStyle = '#3b2416'; g.fillRect(x, y - 4, 1, 5); g.fillRect(x + dx - 2, y, 5, 2); g.fillRect(x + dx - 2, y + 10, 5, 2);
        g.fillStyle = '#d9342a'; g.fillRect(x + dx - 3, y + 2, 7, 8); g.fillStyle = night ? '#ffd766' : '#ff6a58'; g.fillRect(x + dx - 1, y + 3, 3, 6);
        g.fillStyle = '#ffd447'; g.fillRect(x + dx, y + 12, 1, 4);
      }
      if (night) {
        if (buoi !== 2) { g.fillStyle = 'rgba(14,20,60,.42)'; g.fillRect(0, 0, S, S); } // đêm thật thì cảnh đã tối sẵn
        for (const [x, y, w, h] of lit) { g.fillStyle = hash(x, y, 3) > 0.2 ? '#ffdf7a' : '#c9963c'; g.fillRect(x, y, w, h); g.fillStyle = '#5a3018'; g.fillRect(x + (w >> 1), y, 1, h); }
      }
      if (stage >= 4) { // móc cẩu kéo thùng
        const y = 120 + Math.round((Math.sin(t * 0.7) + 1) * 34), x = 210 + Math.round(Math.sin(t * 0.23) * 14);
        g.fillStyle = '#26262f'; g.fillRect(x - 5, 90, 12, 5); g.fillRect(x - 3, 95, 1, y - 95); g.fillRect(x + 4, 95, 1, y - 95);
        g.fillRect(x - 10, y, 22, 2); g.fillStyle = '#d9483b'; g.fillRect(x - 10, y + 2, 22, 12); g.fillStyle = '#a33227'; for (let k = -7; k < 12; k += 4) g.fillRect(x + k, y + 3, 1, 10); g.fillStyle = '#f0776a'; g.fillRect(x - 10, y + 2, 22, 1);
        if (Math.floor(t * 2) % 2) { g.fillStyle = '#ff5a48'; g.fillRect(273, 45, 4, 3); }
      }
      if (stage >= 3) for (let i = 0; i < 6; i++) { // khói
        const p = (t * 0.28 + i / 6) % 1, sx = stage >= 4 ? 290 + Math.sin(t * 0.16) * 6 : 36, sy = stage >= 4 ? 218 : 66, r = Math.round(2 + p * 6);
        g.fillStyle = `rgba(246,246,250,${0.75 - p * 0.75})`;
        g.fillRect(Math.round(sx + p * 24 - r), Math.round(sy - p * 34 - r + 2), r * 2, r * 2 - 2); g.fillRect(Math.round(sx + p * 24 - r + 2), Math.round(sy - p * 34 - r), r * 2 - 4, r * 2 + 2);
      }
      gulls(g, t, horn > 0 ? 6 : Math.max(1, stage));
      horn = Math.max(0, horn - 0.02);
    },
    tap(x, y, fx) {
      const box = boxes.find((b) => Math.abs(b.x - x) < 10 && Math.abs(b.y - y) < 7);
      if (box) return `${names[box.i] || `Chủ đề ${box.i + 1}`}: ${Math.round(topics[box.i] * 100)}%${passed[box.i] ? ' · đã qua kiểm tra' : ''}`;
      const splash = () => fx.emit(18, () => ({ x: x + (Math.random() - 0.5) * 18, y: Math.max(WATER + 6, y), vx: (Math.random() - 0.5) * 60, vy: -55 - Math.random() * 30, g: 150, life: 0.9, color: '#d6f2f4' }));
      if (stage >= 4 && y < 110) {
        const colors = ['#ffd447', '#ff6a58', '#7ae06a', '#6fc4ff', '#ff9ad0'];
        for (let k = 0; k < 2; k++) {
          const c = colors[Math.floor(Math.random() * colors.length)];
          fx.emit(44, (i) => ({ x: x + k * 40 - 20, y: y + k * 18, vx: Math.cos(i * 0.3) * (24 + (i % 4) * 13), vy: Math.sin(i * 0.3) * (24 + (i % 4) * 13), g: 22, life: 1.4, color: i % 5 ? c : '#ffffff' }));
        }
        return 'Pháo hoa mừng thương cảng.';
      }
      if (stage >= 2 && y > QUAY - 20 && x > 150) { horn = 1; splash(); return 'Tu… tu… tàu rời bến.'; }
      if (stage === 1 && y > 150 && y < QUAY) { fx.emit(10, () => ({ x: 82 + (Math.random() - 0.5) * 30, y: 190, vx: (Math.random() - 0.5) * 30, vy: -30, life: 0.9, color: '#ffd447' })); return 'Mời mua, mời mua! 欢迎光临'; }
      if (stage >= 2 && y > 90 && y < QUAY) { night = !night; return night ? 'Phố cảng lên đèn.' : 'Trời sáng rồi.'; }
      splash();
      return `${HARBOR[stage]} · ${Math.round(total * 100)}%`;
    },
  };
}

// ======================= HẢI ĐĂNG =======================
export const FLOORS = 8;
export const lightName = (t, lit) => (lit ? 'Đèn đã thắp' : t < 0.015 ? 'Bãi đá trống' : `Đã xây ${Math.max(1, Math.floor(t * FLOORS))}/${FLOORS} tầng`);
export const lightHint = (t) => (t < 0.015 ? 'Chạm biển để thấy sóng' : t < 0.5 ? 'Chạm tháp để xem tiến độ' : 'Chạm tháp xem tiến độ, chạm biển gọi thuyền, chạm trời xem sao băng');

const SEA = 228; // đường chân trời
const CX = 184, FOOT = 232, STOREY = 19; // tâm tháp, chân tháp, cao một tầng
const half = (y) => 30 - ((FOOT - y) / (FLOORS * STOREY)) * 13;

function lightBack(buoi) {
  const s = surface(S, S);
  const doi = buoi !== 1;
  gradient(s, doi ? TROI_BUOI[buoi] : ['#0f1440', '#1c2260', '#352f78', '#5c3f88', '#96508c', '#d46c84', '#f59a78', '#ffc98a'], SEA);
  if (doi) thienThe(s, buoi, 52, 52, 150, 16);
  const troi = doi ? s.data.slice() : null;
  if (!doi) {
  for (let i = 0; i < 130; i++) {
    const x = Math.floor(hash(i, 1, 31) * S), y = Math.floor(hash(i, 2, 31) * 120);
    s.set(x, y, hash(i, 3, 31) > 0.7 ? '#ffffff' : '#a8b0e8');
  }
  for (let y = -30; y <= 30; y++) for (let x = -30; x <= 30; x++) { // trăng khuyết và quầng
    const d = Math.hypot(x, y), inner = d <= 15, cut = (x - 7) ** 2 + (y + 4) ** 2 <= 150;
    if (inner && !cut) s.set(52 + x, 48 + y, (x + 6) ** 2 + (y - 4) ** 2 < 10 ? '#e8dca4' : '#fff6cc');
    else if (d > 17 && d < 30 && dither(x, y) > (d - 17) / 18) s.set(52 + x, 48 + y, '#3c3c7c');
  }
  }
  if (buoi === 1) // dải mây chiều
  for (const [cy, len, x0, c] of [[132, 130, -10, ['#c4688c', '#8c4c84']], [160, 110, 190, ['#f08c80', '#b45c84']], [186, 150, 20, ['#ffb084', '#d67484']], [108, 70, 232, ['#7c4c90', '#5c3c7c']]]) {
    for (let x = 0; x < len; x++) {
      const thick = Math.round(Math.sin((x / len) * Math.PI) * 5 + Math.sin(x / 9) * 1.5);
      for (let y = -thick; y <= 1; y++) s.set(x0 + x, cy + y, y < -thick * 0.4 ? c[0] : c[1]);
    }
  }
  hills(s, 218, 12, 30, 0.6, ['#8a5c8c', '#6c4a80', '#5c4074'], SEA);
  for (let y = SEA; y < S; y++) for (let x = 0; x < S; x++) s.set(x, y, y === SEA ? '#ffd9a0' : pick(['#c4748c', '#6c5490', '#3c4880', '#263668', '#182650'], ((y - SEA) / (S - SEA)) * 4.6 + dither(x, y) * 0.9));
  nhuom(s, 1, buoi, troi);
  return s.canvas();
}

// khối đá nhiều mặt: sáng bên trái trên, tối bên phải dưới
function boulder(s, cx, cy, rx, ry, seed) {
  for (let y = -ry - 2; y <= ry; y++) for (let x = -rx - 2; x <= rx + 2; x++) {
    const a = Math.atan2(y, x), edge = 1 + 0.16 * Math.sin(a * 5 + seed) + 0.1 * Math.sin(a * 9 + seed * 2);
    if ((x / rx) ** 2 + (y / ry) ** 2 > edge) continue;
    const px = cx + x, py = cy + y;
    const facet = hash((px + py) >> 3, (px - py) >> 3, seed) - 0.5;
    const t = 2.2 - (x / rx) * 1.3 - (y / ry) * 1.5 + facet * 1.7 + dither(px, py) * 0.6;
    s.set(px, py, pick(['#2a2038', '#40324e', '#5a4864', '#786078', '#9c7c8c', '#c49c98'], t));
  }
}

function cottage(s, lit, x, base) {
  block(s, x, base - 26, 40, 26, ['#2a1a20', '#fff0d0', '#e8ccA0', '#b8987c']);
  for (let r = 0; r < 18; r++) for (let px = x - 5 + Math.round((18 - r) * 1.2); px <= x + 45 - Math.round((18 - r) * 1.2); px++) s.set(px, base - 44 + r, (px + (r >> 2) * 2) % 5 === 0 || r % 4 === 3 ? '#7a241c' : px < x + 20 ? '#c8463a' : '#a8332a');
  block(s, x + 28, base - 46, 7, 13, ['#2a1a20', '#a88878', '#806860', '#604c4a']);
  block(s, x + 6, base - 18, 11, 18, ['#2a1a20', '#a5663a', '#7a4526', '#5a3018']); s.set(x + 14, base - 9, '#ffd766');
  block(s, x + 22, base - 20, 13, 12, ['#2a1a20', '#fff6c8', '#ffd766', '#e8982f']); s.rect(x + 28, base - 19, 1, 10, '#5a3018'); s.rect(x + 23, base - 14, 11, 1, '#5a3018');
  lit.push([x + 28, base - 14]);
}

function island(s, floors, lit) {
  const top = (x) => FOOT + Math.round(((x - CX) / 120) ** 2 * 44 + Math.sin(x / 11) * 2);
  for (const [x, y, rx, ry, seed] of [[92, 268, 30, 18, 3], [284, 266, 34, 20, 5], [120, 258, 38, 24, 7], [254, 256, 40, 26, 9], [152, 256, 44, 28, 11], [216, 258, 46, 28, 13], [184, 262, 48, 30, 15], [64, 280, 18, 10, 17], [306, 282, 20, 11, 19], [140, 278, 26, 14, 21], [232, 280, 28, 14, 23]]) boulder(s, x, y, rx, ry, seed);
  for (let x = 88; x < 286; x++) { // thảm cỏ trên đỉnh đá
    const y = top(x);
    for (let j = 0; j < 6 + Math.floor(hash(x, 1, 47) * 4); j++) s.set(x, y + j, pick(['#8cc070', '#5c9858', '#3c7048', '#2c5440'], j / 2 + dither(x, j)));
    if (hash(x, 2, 47) > 0.7) s.rect(x, y - 2, 1, 2, '#8cc070');
    if (hash(x, 3, 47) > 0.95) s.set(x, y - 2, ['#ffd447', '#ff9ad0', '#ffffff'][x % 3]);
  }
  for (let i = 0; i < 16; i++) { const x = 190 + i * 4, y = FOOT + 3 + i * 3; s.rect(x, y, 9, 2, '#d8b8a0'); s.rect(x, y + 2, 9, 1, '#6c5060'); } // bậc đá
  // cây thông nhỏ bên phải
  for (let r = 0; r < 4; r++) for (let j = 0; j < 9; j++) for (let x = -j - (3 - r) * 0 ; x <= j; x++) s.set(268 + x, top(268) - 40 + r * 8 + j, x < -j / 3 ? '#4c8860' : x < j / 2 ? '#2c6448' : '#1c4838');
  s.rect(267, top(268) - 7, 3, 8, '#4a2a17');
  if (floors >= 2) cottage(s, lit, 106, top(126) + 3);
  if (floors >= 4) { // cầu gỗ cho thuyền
    for (let x = 14; x < 74; x += 13) s.rect(x, 280, 4, 22, '#4a2a17');
    s.rect(8, 276, 68, 5, '#b98552'); s.rect(8, 281, 68, 2, '#6a4224');
    for (let x = 16; x < 76; x += 8) s.rect(x, 276, 1, 5, '#6a4224');
    block(s, 20, 266, 10, 10, ['#3b2416', '#e3b878', '#b98552', '#8a5a32']);
  }
}

function lighthouse(s, floors, lit) {
  for (let n = 0; n < floors; n++) {
    const red = n % 2 === 1;
    const tones = red ? ['#5a1414', '#7c1e1e', '#a82c28', '#cc4038', '#e86050', '#ff8a70'] : ['#6c6478', '#948a98', '#bcb0b4', '#dcd0c8', '#f4ead8', '#fffaec'];
    for (let k = 0; k < STOREY; k++) {
      const y = FOOT - n * STOREY - k, w = Math.round(half(y));
      for (let x = -w; x <= w; x++) {
        const u = x / w; // thân tròn: sáng lệch trái, tối dần hai mép
        let t = 4.6 - ((u + 0.35) ** 2) * 2.7 + dither(CX + x, y) * 0.9;
        const row = Math.floor(y / 5), joint = y % 5 === 0 || (x + (row % 2) * 4 + 64) % 9 === 0;
        if (joint) t -= 0.8;
        s.set(CX + x, y, Math.abs(x) === w ? '#241a34' : pick(tones, t));
      }
    }
    const y = FOOT - n * STOREY - STOREY + 1, w = Math.round(half(y));
    s.rect(CX - w - 1, y, w * 2 + 3, 2, '#e8dcc8'); s.rect(CX - w - 1, y + 2, w * 2 + 3, 1, '#3a2c48');
    if (n) { // cửa sổ vòm
      const wx = CX - 4 + (n % 2 ? -7 : 7), wy = FOOT - n * STOREY - 14;
      s.rect(wx - 1, wy - 1, 10, 13, '#241a34'); s.rect(wx + 1, wy - 3, 6, 2, '#241a34'); s.rect(wx, wy, 8, 11, '#ffd766'); s.rect(wx + 2, wy - 2, 4, 2, '#ffd766'); s.rect(wx, wy, 3, 8, '#fff0b0'); s.rect(wx + 3, wy - 2, 1, 13, '#8a5a32'); s.rect(wx, wy + 4, 8, 1, '#8a5a32'); s.rect(wx - 2, wy + 11, 12, 2, '#e8dcc8');
    }
  }
  if (floors) { // cửa chính có vòm đá
    oval(s, CX, FOOT - 17, 10, 8, '#e8dcc8'); s.rect(CX - 10, FOOT - 17, 21, 18, '#e8dcc8');
    oval(s, CX, FOOT - 16, 7, 6, '#3b2416'); s.rect(CX - 7, FOOT - 16, 15, 17, '#3b2416'); s.rect(CX - 5, FOOT - 15, 11, 16, '#8a5230'); s.rect(CX, FOOT - 18, 1, 19, '#3b2416'); s.set(CX + 3, FOOT - 7, '#ffd766'); s.rect(CX - 12, FOOT + 1, 25, 3, '#c8b0a0');
  }
  const top = FOOT - floors * STOREY;
  if (floors === FLOORS) {
    block(s, CX - 25, top - 5, 51, 6, ['#241a34', '#f4ead8', '#bcb0b4', '#7c7084']);
    for (let x = -23; x <= 23; x += 5) s.rect(CX + x, top - 14, 1, 9, '#241a34');
    s.rect(CX - 24, top - 14, 49, 2, '#241a34');
    s.rect(CX - 14, top - 30, 29, 25, '#241a34'); s.rect(CX - 12, top - 28, 25, 21, lit ? '#ffe680' : '#54749c');
    for (let j = 0; j < 21; j++) for (let i = 0; i < 25; i++) if (i + j < 16) s.set(CX - 12 + i, top - 28 + j, lit ? '#fffbd8' : '#8cb0d0');
    oval(s, CX, top - 17, 5, 7, lit ? '#ffffff' : '#a8c8e0'); oval(s, CX, top - 17, 2, 4, lit ? '#ffd040' : '#6c8cac');
    for (const x of [-12, -4, 4, 12]) s.rect(CX + x, top - 28, 1, 21, '#241a34');
    for (let r = 0; r < 14; r++) { const w = Math.round(Math.sqrt(r / 13) * 18); s.rect(CX - w, top - 44 + r, w * 2 + 1, 1, '#a82c28'); s.rect(CX - w, top - 44 + r, Math.max(1, w * 0.6), 1, '#e86050'); s.set(CX + w, top - 44 + r, '#5a1414'); }
    s.rect(CX - 19, top - 30, 39, 2, '#241a34');
    oval(s, CX, top - 47, 3, 3, '#ffd766'); s.rect(CX, top - 58, 1, 9, '#241a34');
  } else {
    if (floors) { // giàn giáo tầng đang xây
      const w = Math.round(half(top)) + 5;
      for (const dx of [-w, w - 2, -3]) s.rect(CX + dx, top - 24, 2, 26, '#8a5a32');
      for (const dy of [-6, -20]) { s.rect(CX - w - 3, top + dy, w * 2 + 7, 3, '#d9a870'); s.rect(CX - w - 3, top + dy + 3, w * 2 + 7, 1, '#6a4224'); }
      line(s, CX - w, top - 18, CX - 3, top - 7, '#6a4224'); line(s, CX - 3, top - 18, CX + w - 2, top - 7, '#6a4224');
      s.rect(CX + w + 8, top - 40, 3, 44, '#8a5a32'); s.rect(CX - 6, top - 40, w + 17, 3, '#d9a870'); line(s, CX + w + 9, top - 24, CX + w - 8, top - 39, '#6a4224');
      s.rect(CX, top - 37, 1, 14, '#241a34'); block(s, CX - 5, top - 23, 11, 7, ['#3a2c48', '#e8dcc8', '#bcb0b4', '#8c8094']);
    } else for (const [x, y] of [[164, 224], [178, 224], [192, 224], [171, 217], [185, 217], [178, 210], [214, 226]]) block(s, x, y, 14, 8, ['#3a2c48', '#e8dcc8', '#bcb0b4', '#8c8094']);
  }
}

export function lightScene(topics, passed = [], names = [], buoi = 1) {
  const total = avg(topics);
  const lit = topics.length > 0 && topics.every((_, i) => passed[i]);
  const floors = total < 0.015 ? 0 : Math.max(1, Math.floor(total * FLOORS));
  const s = surface(S, S);
  const chimneys = [];
  island(s, floors, chimneys);
  lighthouse(s, floors, lit);
  nhuom(s, 1, buoi);
  const image = s.canvas();
  const top = FOOT - floors * STOREY;
  const WATERLINE = 284;
  let ship = -70, beamOn = true;
  const boat = (g, x, y) => {
    g.fillStyle = '#4a2a17'; g.fillRect(x, y + 14, 34, 3); g.fillRect(x + 3, y + 17, 28, 3); g.fillRect(x + 7, y + 20, 20, 2); g.fillRect(x + 16, y - 14, 2, 29);
    g.fillStyle = '#e3b878'; g.fillRect(x, y + 13, 34, 1);
    for (let i = 0; i < 24; i++) { g.fillStyle = i % 7 === 3 ? '#c8b890' : '#fdf0cc'; g.fillRect(x + 18, y - 13 + i, Math.ceil(i * 0.62) + 1, 1); if (i > 6) g.fillRect(x + 16 - Math.ceil((i - 6) * 0.5), y - 13 + i, Math.ceil((i - 6) * 0.5), 1); }
    g.fillStyle = '#c8463a'; g.fillRect(x + 18, y - 17, 9, 4);
    g.fillStyle = '#ffd766'; g.fillRect(x + 5, y + 8, 4, 5);
  };
  return {
    w: S, h: S,
    back: lightBack(buoi),
    layer: image,
    ground: WATERLINE,
    sway: 0,
    clouds: [
      { image: cloud(3, 88, buoi !== 1 ? MAY_BUOI[buoi] : ['#d8849c', '#a86494', '#7c4c88', '#5c3c78']), x: 40, y: 72, speed: 2 },
      { image: cloud(9, 60, buoi !== 1 ? MAY_BUOI[buoi] : ['#f8a890', '#d07c90', '#9c5c8c', '#74487c']), x: 230, y: 140, speed: 3 },
    ],
    under(g, t) {
      for (let i = 0; i < 9; i++) if (buoi && Math.sin(t * 2 + i * 1.9) > 0.75) { g.fillStyle = '#ffffff'; const x = Math.floor(hash(i, 5, 31) * S), y = Math.floor(hash(i, 6, 31) * 100); g.fillRect(x - 2, y, 5, 1); g.fillRect(x, y - 2, 1, 5); }
      if (lit && beamOn) { // hai luồng sáng quét vòng
        const a = Math.cos(t * 0.7), y = top - 17;
        for (const dir of [1, -1]) {
          const reach = Math.max(0, a * dir) * 230 + 14;
          for (const [spread, alpha] of [[34, 0.12], [20, 0.16], [8, 0.26]]) {
            g.fillStyle = `rgba(255,240,170,${alpha * (0.35 + Math.max(0, a * dir) * 0.65)})`;
            g.beginPath(); g.moveTo(CX, y - 3); g.lineTo(CX + dir * reach, y - spread); g.lineTo(CX + dir * reach, y + spread); g.lineTo(CX, y + 4); g.fill();
          }
        }
      }
    },
    over(g, t) {
      mirror(g, image, WATERLINE, t, 0.3, 36);
      g.fillStyle = 'rgba(255,235,190,.5)'; // trăng soi nước
      for (let i = 0; i < 22; i++) { const w = 3 + ((i * 5) % 16); g.fillRect(Math.round(52 - w / 2 + Math.sin(t * 2 + i * 1.3) * 5), SEA + 4 + i * 4, w, 1); }
      glints(g, t, SEA + 2, '#a8c0f0', 24, 0, 90);
      glints(g, t + 3, WATERLINE, '#a8c0f0', 30);
      for (let i = 0; i < 34; i++) { // bọt sóng vỗ chân đá
        const x = 58 + i * 8, p = (t * 0.8 + hash(i, 1, 71)) % 1;
        if (x > 312) break;
        g.fillStyle = `rgba(232,244,255,${0.9 - p * 0.8})`;
        g.fillRect(x - Math.round(p * 4), WATERLINE - 1 + Math.round(p * 3), 4 + Math.round(p * 7), 1);
        if (i % 4 === 0 && p < 0.35) g.fillRect(x, WATERLINE - 8 + Math.round(p * 14), 2, 2);
      }
      if (floors >= 4) { const bx = 30, by = 286 + Math.round(Math.sin(t * 1.6) * 1.5); boat(g, bx + 40, by); }
      if (ship > -50) {
        ship += 1.1;
        boat(g, Math.round(ship), 244 + Math.round(Math.sin(t * 3)));
        if (ship > S) ship = -70;
      }
      for (const [x, y] of chimneys) for (let i = 0; i < 5; i++) { // khói bếp
        const p = (t * 0.25 + i / 5) % 1, r = 2 + Math.round(p * 4);
        g.fillStyle = `rgba(216,208,228,${0.6 - p * 0.6})`;
        g.fillRect(Math.round(x + 3 + Math.sin(p * 6) * 3 + p * 10 - r / 2), Math.round(y - 36 - p * 34), r, r);
      }
      if (lit) { g.fillStyle = `rgba(255,232,140,${0.18 + Math.sin(t * 3) * 0.05})`; g.fillRect(CX - 20, top - 34, 41, 32); g.fillRect(CX - 28, top - 26, 57, 18); }
      if (floors >= 2) gulls(g, t, Math.min(4, Math.floor(floors / 2)));
    },
    tap(x, y, fx) {
      if (Math.abs(x - CX) < 34 && y > top - 55 && y < FOOT + 6) {
        if (lit && y < top) { beamOn = !beamOn; return beamOn ? 'Đèn quét trở lại.' : 'Đã che đèn.'; }
        fx.emit(20, () => ({ x: CX + (Math.random() - 0.5) * 56, y: top + Math.random() * 30, vx: (Math.random() - 0.5) * 30, vy: -26, life: 1.1, color: '#ffd766' }));
        const i = topics.length > 1 ? Math.floor(Math.random() * topics.length) : 0;
        return `${names[i] || 'IELTS'}: ${Math.round(topics[i] * 100)}% · ${lightName(total, lit)}${!lit && floors === FLOORS ? ' · qua bài kiểm tra chủ đề để thắp đèn' : ''}`;
      }
      if (floors >= 4 && y < 130) { fx.emit(22, (i) => ({ x: x - i * 3, y: y - i * 1.3, vx: 130, vy: 56, life: 0.8, color: i < 4 ? '#ffffff' : '#ffe9a0' })); return 'Sao băng. Ước gì band cao!'; }
      if (floors >= 4 && y > SEA) { ship = -40; return 'Một con thuyền nhìn đèn mà vào bến.'; }
      fx.emit(16, () => ({ x: x + (Math.random() - 0.5) * 16, y: Math.max(SEA + 6, y), vx: (Math.random() - 0.5) * 50, vy: -44, g: 140, life: 0.8, color: '#a8c8f0' }));
      return lightName(total, lit);
    },
  };
}
