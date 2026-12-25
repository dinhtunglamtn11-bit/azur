// Bộ bút vẽ và khung chung cho 30 cảnh mới. Mỗi cảnh chỉ khai báo phần riêng rồi gọi dung({...}).
import { hash, dither, surface, gradient, sprite, still, GULL, BIRD, BUTTERFLY } from '../js/canh.js';

export { hash, dither, surface, sprite, still, GULL, BIRD, BUTTERFLY };
export const S = 320;
export const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
export const avg = (a) => (a.length ? a.reduce((x, y) => x + y, 0) / a.length : 0);
export const lerp = (a, b, t) => a + (b - a) * t;
export const R = Math.round;
export const pick = (l, t) => l[Math.max(0, Math.min(l.length - 1, Math.round(t)))];
export const doan = (q, a, b) => clamp((q - a) / (b - a)); // q đi từ a tới b thì trả 0..1

// ---------- hình cơ bản ----------
export const oval = (s, cx, cy, rx, ry, c) => {
  for (let y = -Math.ceil(ry); y <= ry; y++) for (let x = -Math.ceil(rx); x <= rx; x++) if ((x / rx) ** 2 + (y / ry) ** 2 <= 1) s.set(R(cx + x), R(cy + y), c);
};
export const line = (s, x0, y0, x1, y1, c, w = 1) => {
  const n = Math.ceil(Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0))) || 1;
  for (let i = 0; i <= n; i++) s.rect(R(x0 + ((x1 - x0) * i) / n), R(y0 + ((y1 - y0) * i) / n), w, w, c);
};
// đoạn thuôn, có sáng tối: pal đi từ tối tới sáng
export const ong = (s, x0, y0, x1, y1, r0, r1, pal) => {
  const n = Math.ceil(Math.hypot(x1 - x0, y1 - y0) * 1.5) || 1;
  for (let i = 0; i <= n; i++) {
    const t = i / n, r = lerp(r0, r1, t), x = lerp(x0, x1, t), y = lerp(y0, y1, t);
    for (let dy = -Math.ceil(r); dy <= r; dy++) for (let dx = -Math.ceil(r); dx <= r; dx++) {
      if (dx * dx + dy * dy > r * r + 0.3) continue;
      const px = R(x + dx), py = R(y + dy);
      s.set(px, py, pick(pal, (pal.length - 1) * (0.55 - ((dx * 0.7 + dy * 0.6) / Math.max(1, r)) * 0.5) + dither(px, py) * 0.7));
    }
  }
};
export const block = (s, x, y, w, h, [edge, light, main, dark]) => {
  s.rect(x, y, w, h, edge);
  s.rect(x + 1, y + 1, w - 2, h - 2, main);
  s.rect(x + 1, y + 1, w - 2, 1, light); s.rect(x + 1, y + 1, 1, h - 2, light);
  if (w > 6) s.rect(x + w - 3, y + 2, 2, h - 3, dark);
};
// khối tròn có sáng tối
export const cau = (s, cx, cy, rx, ry, pal) => {
  for (let y = -Math.ceil(ry); y <= ry; y++) for (let x = -Math.ceil(rx); x <= rx; x++) {
    const u = x / rx, v = y / ry, d = u * u + v * v;
    if (d > 1) continue;
    const px = R(cx + x), py = R(cy + y);
    s.set(px, py, pick(pal, (pal.length - 1) * (0.62 - u * 0.3 - v * 0.42 - d * 0.16) + dither(px, py) * 0.8));
  }
};
// trụ đứng có sáng tối ngang
export const tru = (s, x, y, w, h, pal) => {
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) {
    const u = w > 1 ? i / (w - 1) : 0.3;
    s.set(x + i, y + j, pick(pal, (pal.length - 1) * (1 - Math.abs(u - 0.28) * 1.35) + dither(R(x + i), R(y + j)) * 0.7));
  }
};
// đa giác; mau là một màu hoặc hàm (x, y, u, v)
export const poly = (s, pts, mau) => {
  const ys = pts.map((p) => p[1]), xs = pts.map((p) => p[0]);
  const y0 = R(Math.min(...ys)), y1 = R(Math.max(...ys)), x0 = Math.min(...xs), x1 = Math.max(...xs);
  for (let y = y0; y <= y1; y++) {
    const cat = [], yy = Math.min(y + 0.01, y1 - 0.01);
    pts.forEach(([ax, ay], i) => {
      const [bx, by] = pts[(i + 1) % pts.length];
      if ((ay <= yy) !== (by <= yy)) cat.push(ax + ((yy - ay) / (by - ay)) * (bx - ax));
    });
    cat.sort((a, b) => a - b);
    for (let k = 0; k + 1 < cat.length; k += 2) for (let x = R(cat[k]); x <= R(cat[k + 1]); x++) {
      s.set(x, y, typeof mau === 'function' ? mau(x, y, (x - x0) / (x1 - x0 || 1), (y - y0) / (y1 - y0 || 1)) : mau);
    }
  }
};
// chuyển sắc theo t 0..1, có chấm trộn
export const sac = (pal, t, x, y, k = 1) => pick(pal, t * (pal.length - 1) + dither(x, y) * k);

// dán hình này lên hình kia
export function dan(src, dst, ox, oy) {
  for (let y = 0; y < src.h; y++) {
    const ty = y + oy;
    if (ty < 0 || ty >= dst.h) continue;
    for (let x = 0; x < src.w; x++) {
      const tx = x + ox, i = (y * src.w + x) * 4;
      if (!src.data[i + 3] || tx < 0 || tx >= dst.w) continue;
      const j = (ty * dst.w + tx) * 4;
      dst.data[j] = src.data[i]; dst.data[j + 1] = src.data[i + 1]; dst.data[j + 2] = src.data[i + 2]; dst.data[j + 3] = 255;
    }
  }
}
// vẽ một vật có viền tối, đặt chân ở giữa đáy (x, y). ve(t, cx, day)
export function vat(s, x, y, w, h, ve, vien = '#2a1f33') {
  w = Math.ceil(w); h = Math.ceil(h);
  const t = surface(w + 6, h + 6), cx = (w + 6) >> 1, day = h + 2;
  ve(t, cx, day);
  if (vien) t.outline(vien);
  dan(t, s, R(x) - cx, R(y) - day);
}

// ---------- cảnh vật dùng chung ----------
export function hills(s, base, amp, len, seed, tones, bottom) {
  for (let x = 0; x < s.w; x++) {
    const top = R(base - amp * (0.55 * Math.sin(x / len + seed) + 0.3 * Math.sin(x / (len * 0.45) + seed * 2.7) + 0.15 * Math.sin(x / (len * 0.17) + seed * 5)));
    for (let y = top; y < bottom; y++) {
      const t = ((y - top) / Math.max(1, bottom - top)) * (tones.length - 1) + dither(x, y);
      s.set(x, y, y === top ? tones[0] : pick(tones.slice(1), t - 0.3));
    }
  }
}
// núi nhọn có mặt sáng mặt tối, đỉnh tuyết nếu cho màu tuyet
export function nui(s, cx, top, base, half, pal, tuyet, seed = 1) {
  const mep = (y, ben) => { const t = (y - top) / (base - top); return half * t * (1 + 0.16 * Math.sin(t * 9 + seed + ben * 2)) + (hash(y >> 1, ben, seed) - 0.5) * 4 * t; };
  for (let y = top; y < base; y++) {
    const l = R(cx - mep(y, 0)), r = R(cx + mep(y, 1)), t = (y - top) / (base - top);
    const song = cx + Math.sin(y / 7 + seed) * 5 * t + (hash(y >> 2, 3, seed) - 0.5) * 9 * t;
    for (let x = l; x <= r; x++) {
      const sang = x < song;
      const vet = hash(Math.floor((x + (sang ? y : -y) * 0.8) / 6), Math.floor(y / 9), seed) - 0.5;
      const tuyetToi = 0.3 + 0.12 * Math.sin(x / 4 + seed) + (hash(x >> 2, 8, seed) - 0.5) * 0.14;
      const bang = tuyet && t < tuyetToi ? tuyet : pal;
      s.set(x, y, pick(bang, (sang ? 0.78 : 0.28) * (bang.length - 1) + vet * 1.1 + dither(x, y) * 0.7));
    }
  }
}
export function dongCo(s, y0, y1, pal, seed = 2) { // pal tối tới sáng
  for (let y = y0; y < y1; y++) for (let x = 0; x < s.w; x++) {
    const n = hash(x, y, seed), t = (y - y0) / (y1 - y0);
    s.set(x, y, y === y0 ? pal[pal.length - 1] : pick(pal, (pal.length - 1) * (0.72 - t * 0.4) + dither(x, y) * 0.9 + (n > 0.93 ? 1.3 : n < 0.07 ? -1.2 : 0)));
  }
}
export function nuoc(s, y0, y1, pal) { // pal xa tới gần
  for (let y = y0; y < y1; y++) for (let x = 0; x < s.w; x++) {
    const t = (y - y0) / (y1 - y0), song = Math.sin(x * 0.09 + y * 0.7) * 0.25 + (hash(x >> 3, y, 4) > 0.9 ? -0.8 : 0);
    s.set(x, y, pick(pal, t * (pal.length - 1) + song + dither(x, y) * 0.9));
  }
}
export function tan(s, cx, cy, rx, ry, pal, seed = 1) { // tán lá, bụi cây; pal tối tới sáng
  for (let dy = -Math.ceil(ry * 1.25); dy <= ry * 1.25; dy++) for (let dx = -Math.ceil(rx * 1.25); dx <= rx * 1.25; dx++) {
    const x = R(cx + dx), y = R(cy + dy), a = Math.atan2(dy, dx), d = Math.hypot(dx / rx, dy / ry);
    if (d > 1 + 0.1 * Math.sin(a * 5 + seed) + 0.07 * Math.sin(a * 11 + seed * 3) + (hash(x >> 1, y >> 1, seed) - 0.5) * 0.22) continue;
    const l = -(dx / rx) * 0.45 - (dy / ry) * 0.75 + (hash(x >> 1, y >> 1, seed + 5) - 0.5) * 0.75;
    s.set(x, y, pick(pal, (pal.length - 1) * (0.47 + l * 0.46) + dither(x, y) * 0.7));
  }
}
export const LA = ['#1d4a2b', '#2b6a30', '#3d8a35', '#59a83b', '#82c546', '#b4dd58'];
export const THONG = ['#12352e', '#1c4d3b', '#2a6b46', '#3f8a50', '#63a95c'];
export const DA = ['#3c3850', '#57516a', '#756e84', '#978f9f', '#bdb4b8'];
export const GO = ['#3f2415', '#5f371d', '#85532c', '#ab7441', '#cf9a5e'];
export function cay(s, x, y, r, pal = LA, seed = 1) {
  ong(s, x, y, x, y - r * 1.1, Math.max(1, r * 0.16), Math.max(1, r * 0.1), GO);
  tan(s, x, y - r * 1.7, r, r * 0.86, pal, seed);
}
export function thong(s, x, y, h, pal = THONG, tuyet) {
  s.rect(R(x) - 1, R(y - h * 0.16), 3, R(h * 0.16) + 1, '#4a2c1c');
  for (let j = 0; j < h * 0.9; j++) {
    const t = j / (h * 0.9), tang = (t * 4.2) % 1, w = h * 0.3 * (0.16 + t * 0.62 + tang * 0.24), yy = R(y - h + j);
    for (let i = -R(w); i <= R(w); i++) {
      const px = R(x) + i, u = i / (w || 1);
      if (Math.abs(u) > 0.8 && hash(px, yy, 3) > 0.6) continue;
      s.set(px, yy, tuyet && tang < 0.34 && u < 0.6 + hash(px, 3) * 0.4 ? (u > 0.1 ? tuyet[0] : tuyet[1]) : pick(pal, (pal.length - 1) * (0.62 - u * 0.35 - tang * 0.42) + dither(px, yy)));
    }
  }
}
export function coDua(s, x, y, h, lech = 8, seed = 1) { // cây cọ, cây dừa
  let px = x, py = y;
  for (let i = 1; i <= 12; i++) {
    const t = i / 12, nx = x + lech * t * t, ny = y - h * t;
    ong(s, px, py, nx, ny, Math.max(1.4, h * 0.045 * (1.3 - t * 0.5)), Math.max(1.2, h * 0.04 * (1.3 - t * 0.5)), ['#5a3a24', '#7d5533', '#a67a4a', '#cfa66e']);
    if (i % 2) s.rect(R(nx) - 2, R(ny), 4, 1, '#5a3a24');
    px = nx; py = ny;
  }
  const L = h * 0.5;
  for (let k = 0; k < 9; k++) {
    const a = -Math.PI + (k / 8) * Math.PI + (hash(k, seed) - 0.5) * 0.25;
    let lx = px, ly = py, ax = Math.cos(a), ay = Math.sin(a) * 0.75;
    for (let i = 0; i < L; i++) {
      lx += ax; ly += ay; ay += 0.034;
      const w = Math.sin((i / L) * Math.PI) * L * 0.17 + 0.8;
      for (let j = 0; j < w * 2; j++) if ((R(lx) + j) % 3 || j < w) s.set(R(lx), R(ly) + j - 1, j < 1 ? '#a6d860' : j < w ? '#5fae44' : '#2f7a3a');
    }
  }
  for (const [dx, dy] of [[-3, 2], [2, 3], [0, 4]]) cau(s, px + dx, py + dy, 2.4, 2.4, ['#4a2c14', '#7d4d24', '#b07a3e']);
}
export function da(s, cx, cy, rx, ry, pal = DA, seed = 1) { // tảng đá nhiều mặt
  for (let y = -Math.ceil(ry * 1.15); y <= ry * 0.9; y++) for (let x = -Math.ceil(rx * 1.15); x <= rx * 1.15; x++) {
    const a = Math.atan2(y / ry, x / rx), d = Math.hypot(x / rx, y / ry);
    if (d > 1 + 0.1 * Math.sin(a * 3 + seed * 2) + 0.06 * Math.sin(a * 7 + seed)) continue;
    const px = R(cx + x), py = R(cy + y), c = Math.max(4, rx * 0.34);
    const mat = hash(Math.floor((px + py * 0.6) / c), Math.floor((py - px * 0.35) / (c * 0.8)), seed) - 0.5;
    s.set(px, py, pick(pal, (pal.length - 1) * (0.52 - (x / rx) * 0.24 - (y / ry) * 0.42) + mat * 1.5 + dither(px, py) * 0.6));
  }
}
// bóng mờ dưới chân vật
export function bong(s, x, y, rx, ry = 3, a = 80) {
  for (let j = -ry; j <= ry; j++) for (let i = -R(rx); i <= rx; i++) {
    const px = R(x) + i, py = R(y) + j;
    if ((i / rx) ** 2 + (j / ry) ** 2 > 1 || px < 0 || py < 0 || px >= s.w || py >= s.h) continue;
    const k = (py * s.w + px) * 4, d = s.data;
    if (d[k + 3]) { d[k] *= 0.72; d[k + 1] *= 0.72; d[k + 2] *= 0.78; } else { d[k] = 24; d[k + 1] = 18; d[k + 2] = 44; d[k + 3] = a; }
  }
}
// người đứng nhìn nghiêng, chân ở y
export function nguoi(s, x, y, ao = '#d9483b', o = {}) {
  x = R(x); y = R(y);
  const { non, toc = '#3a2418', quan = '#2f3f5c' } = o;
  s.rect(x - 2, y - 3, 2, 4, quan); s.rect(x + 1, y - 3, 2, 4, quan);
  s.rect(x - 3, y - 9, 6, 6, ao);
  s.rect(x - 4, y - 8, 1, 4, '#f2c49a'); s.rect(x + 3, y - 8, 1, 4, '#f2c49a');
  s.rect(x - 2, y - 13, 4, 4, '#f2c49a'); s.rect(x - 2, y - 14, 4, 2, toc); s.set(x + 1, y - 11, '#2a1a20');
  if (non) { s.rect(x - 5, y - 13, 10, 1, '#c99a4a'); s.rect(x - 4, y - 14, 8, 1, '#ecc878'); s.rect(x - 2, y - 15, 4, 1, '#f8e0a0'); s.rect(x - 1, y - 16, 2, 1, '#f8e0a0'); }
}
export function coDuoi(s, x, y, h, mau = '#ff5a48', ben = 1) { // cờ đuôi nheo
  s.rect(R(x), R(y - h), 1, R(h), '#4a3a4a');
  for (let i = 0; i < 9; i++) s.rect(R(x) + (ben > 0 ? 1 + i : -1 - i), R(y - h) + (i >> 1), 1, 7 - (i >> 1) * 1.6, i % 3 === 2 ? '#ffd447' : mau);
}
export function saoVang(s, x, y, r = 3) { // sao năm cánh
  const q = []; for (let j = 0; j < 10; j++) { const g = -Math.PI / 2 + (j * Math.PI) / 5, l = r * (j % 2 ? 0.52 : 1.25); q.push([x + Math.cos(g) * l, y + Math.sin(g) * l]); }
  poly(s, q, (px, py, u, v) => (u + v < 0.85 ? '#fff3b8' : '#ffc83a'));
}

// ---------- trời theo giờ ----------
export const TROI = [
  { ten: 'Ban ngày', troi: ['#3f8fd8', '#5aa5e4', '#7fc0ee', '#a9d9f3', '#d3ecf3', '#fbf0d6'], quang: '#fff4cc', mat: ['#ffe27a', '#fffbe2'], may: ['#ffffff', '#f4fbfd', '#dcedf6', '#c4dcec'] },
  { ten: 'Hoàng hôn', troi: ['#34367e', '#5f4896', '#9c5a9c', '#d97088', '#f7986c', '#ffc880'], quang: '#ffcf90', mat: ['#ffb648', '#fff0c0'], may: ['#ffd6c0', '#f8b0a8', '#d8889c', '#a86c94'] },
  { ten: 'Đêm', troi: ['#070a24', '#0d1338', '#151f50', '#213069', '#334780', '#4d6496'], quang: '#8f9ccc', mat: ['#f4f0d4', '#fffbe8'], may: ['#66739f', '#525e8e', '#404a7a', '#323a68'] },
];
const LOC = [null, (r, g, b) => [r * 0.98 + 12, g * 0.82 + 4, b * 0.82 + 18], (r, g, b) => [r * 0.5 + 6, g * 0.57 + 9, b * 0.7 + 30]];
// các màu tự phát sáng: ban đêm không bị tối đi
const SANG = ['#ffe27a', '#fff3b8', '#ffb648', '#ffd766', '#ff6a58', '#8ff0d0', '#8fd8ff', '#ff9ad0', '#b8f07a', '#ffc83a', '#ffffff'];
const so = (h) => parseInt(h.slice(1), 16);
const LA_SANG = new Set(SANG.map(so));

function toMau(s, loc) {
  if (!loc) return s;
  const nho = new Map(), d = s.data;
  for (let i = 0; i < d.length; i += 4) {
    if (!d[i + 3]) continue;
    const k = (d[i] << 16) | (d[i + 1] << 8) | d[i + 2];
    if (LA_SANG.has(k)) continue;
    let v = nho.get(k);
    if (!v) nho.set(k, (v = loc(d[i], d[i + 1], d[i + 2])));
    d[i] = v[0]; d[i + 1] = v[1]; d[i + 2] = v[2];
  }
  return s;
}
export function mayDai(seed, w, tones) {
  const s = surface(w, 40);
  for (let i = 0; i < 9; i++) {
    const r = 5 + hash(i, seed, 3) * 9, cx = 12 + (i / 8) * (w - 24), cy = 30 - r * 0.6 - hash(i, seed, 5) * 6 * Math.sin((i / 8) * Math.PI);
    for (let y = -16; y <= 16; y++) for (let x = -18; x <= 18; x++) {
      const px = R(cx + x), py = R(cy + y);
      if (x * x + y * y * 1.7 < r * r && py <= 30) s.set(px, py, pick(tones, ((y / r) + 0.7) * 1.6 + dither(px, py)));
    }
  }
  return s.canvas();
}
function veTroi(s, v, mat, bang, chan) {
  const m = { ...TROI[v], ...bang };
  gradient(s, m.troi, chan);
  if (v === 2) for (let i = 0; i < 130; i++) s.set(hash(i, 1, 7) * S, hash(i, 2, 7) * 200, i % 6 ? '#9aa6dc' : '#ffffff');
  if (!mat) return;
  const [cx, cy, r] = mat;
  for (let y = -r * 2; y <= r * 2; y++) for (let x = -r * 2; x <= r * 2; x++) {
    const d = Math.hypot(x, y) / r, px = R(cx + x), py = R(cy + y);
    if (d <= 1) {
      if (v === 2 && Math.hypot(x - r * 0.45, y + r * 0.2) < r * 0.86) continue; // trăng khuyết
      s.set(px, py, d < 0.8 ? m.mat[1] : m.mat[0]);
    } else if (d < 2 && (2 - d) * 0.75 + dither(px, py) > 0.52) s.set(px, py, d < 1.3 && v < 2 ? m.mat[0] : m.quang);
  }
}

// ---------- chuyển động dùng chung ----------
export function mirror(g, image, waterY, t, alpha = 0.34, rows = 60) {
  g.globalAlpha = alpha;
  for (let i = 0; i < rows && waterY + i < S; i++) {
    const src = waterY - 1 - R(i * 1.25);
    if (src < 0) break;
    g.drawImage(image, 0, src, image.width, 1, R(Math.sin(t * 2.2 + i * 0.55) * (0.6 + i * 0.07)), waterY + i, image.width, 1);
  }
  g.globalAlpha = 1;
}
export function glints(g, t, top, color, n, x0 = 0, x1 = S, bot = S) {
  g.fillStyle = color;
  for (let i = 0; i < n; i++) {
    if (Math.sin(t * 1.6 + i * 2.1) < 0.1) continue;
    const y = top + 3 + hash(i, 2, 9) * (bot - top - 5);
    g.fillRect(R(x0 + hash(i, 1, 9) * (x1 - x0) + Math.sin(t + i) * 3), R(y), 3 + R(hash(i, 3, 9) * 7), 1);
  }
}
export function khoi(g, t, x, y, a = 0.7, cao = 34, lech = 14) {
  for (let i = 0; i < 5; i++) {
    const p = (t * 0.26 + i / 5) % 1, r = R(1 + p * 4);
    g.fillStyle = `rgba(246,246,250,${a * (1 - p)})`;
    g.fillRect(R(x + p * lech - r), R(y - p * cao - r), r * 2, r * 2);
  }
}
export function chimBay(g, t, n, y0 = 50) {
  for (let i = 0; i < n; i++) sprite(g, GULL[Math.floor(t * 4 + i) % 2], { w: '#ffffff' }, ((t * (9 + i * 2) + i * 83) % 360) - 20, y0 + i * 15 + Math.sin(t + i * 2) * 5);
}
export function domDom(g, t, n, y0, y1, mau = '255,240,130') {
  for (let i = 0; i < n; i++) {
    if (Math.sin(t * 2 + i * 1.7) < -0.2) continue;
    const x = R(hash(i, 1, 30) * S + Math.sin(t * 0.5 + i) * 14), y = R(lerp(y0, y1, hash(i, 2, 30)) + Math.cos(t * 0.6 + i) * 8);
    g.fillStyle = `rgba(${mau},.28)`; g.fillRect(x - 2, y - 2, 6, 6);
    g.fillStyle = `rgb(${mau})`; g.fillRect(x, y, 2, 2);
  }
}
const QUANG = new Map();
export function quang(g, x, y, r, mau, a = 1) { // quầng sáng pixel
  const k = `${r}${mau}`;
  let c = QUANG.get(k);
  if (!c) {
    c = document.createElement('canvas'); c.width = c.height = r * 2 + 1;
    const q = c.getContext('2d'); q.fillStyle = mau;
    for (let j = -r; j <= r; j++) for (let i = -r; i <= r; i++) {
      const d = Math.hypot(i, j) / r;
      if (d < 1) { q.globalAlpha = (Math.floor((1 - d) * 4 + dither(i + r, j + r) * 0.9 + 0.5) / 4) * 0.42; q.fillRect(i + r, j + r, 1, 1); }
    }
    QUANG.set(k, c);
  }
  g.globalAlpha = a; g.drawImage(c, R(x) - r, R(y) - r); g.globalAlpha = 1;
}
const MAU_HOI = ['#ffd447', '#ff6a58', '#7ae06a', '#6fc4ff', '#ff9ad0', '#c89aff'];
function phaoHoa(g, t, [x0, x1, y0, y1]) {
  for (let k = 0; k < 3; k++) {
    const T = t / 2.7 + k / 3, lan = Math.floor(T), u = T - lan;
    const x = lerp(x0, x1, hash(lan, k, 51)), y = lerp(y0, y1, hash(lan, k, 52)), r = (18 + hash(lan, k, 53) * 16) * (1 - (1 - u) ** 3);
    if (u > 0.82) continue;
    g.fillStyle = MAU_HOI[Math.floor(hash(lan, k, 54) * 6)];
    g.globalAlpha = u > 0.5 ? 1 - (u - 0.5) * 2.6 : 1;
    for (let i = 0; i < 42; i++) { const a = i * 2.4, q = 0.12 + 0.88 * hash(i, lan, 55); if (i === 30) g.fillStyle = '#ffffff'; const s = i % 3 ? 2 : 1; g.fillRect(R(x + Math.cos(a) * r * q), R(y + Math.sin(a) * r * q + u * u * 12), s, s); }
    g.globalAlpha = 1;
  }
}

// ---------- xếp chỗ cho n chủ đề ----------
// n vật xếp thành nhiều hàng trước sau; rong, cao là cỡ vật lúc k = 1
export function hang(n, { x0 = 6, x1 = 314, y0 = 200, y1 = 300, rong = 40, cao = 40, kMax = 1.5, chong = 0.62, xa = 0.8, toi = 6, rung = 0.12 }) {
  let tot = { k: 0 };
  for (let r = 1; r <= toi; r++) {
    const moi = Math.ceil(n / r), k = Math.min(kMax, (x1 - x0) / (moi + (r > 1 ? 0.5 : 0)) / rong, r > 1 ? (y1 - y0) / (r - 1) / (cao * chong) : 9);
    if (k > tot.k + 0.02) tot = { k, r, moi };
  }
  const { r, k } = tot, ra = [];
  const canh = r === 1 ? 0.5 : 0;
  let con = n;
  for (let h = 0; h < r; h++) { // hàng trước mặt xếp đầu tiên
    const so1 = Math.ceil(con / (r - h)); con -= so1;
    const f = r > 1 ? 1 - h / (r - 1) : 1, o = (x1 - x0) / (so1 + (r > 1 ? 0.5 : 0));
    for (let i = 0; i < so1; i++) ra.push({ x: R(x0 + o * (i + 0.5 + (r > 1 && h % 2 ? 0.5 : 0) + (hash(i, h, 61) - 0.5) * rung * 1.6)), y: R(clamp(lerp(y0, y1, canh ? 0.72 : f) + (hash(i, h, 62) - 0.5) * rung * cao * k, y0 - 4, y1 + 2)), k: k * lerp(xa, 1, f), h });
  }
  return ra;
}
// n vật rải trên một khoảng trời
export function rai(n, x0, x1, y0, y1, { lech = 0.25, seed = 1, ti = 1 } = {}) {
  let cot = 1, tot = 0;
  for (let c = 1; c <= n; c++) { const d = Math.ceil(n / c), o = Math.min((x1 - x0) / c, ((y1 - y0) / d) * ti); if (o > tot) { tot = o; cot = c; } }
  const dong = Math.ceil(n / cot), ra = [];
  for (let i = 0; i < n; i++) {
    const d = Math.floor(i / cot), hangNay = Math.min(cot, n - d * cot), c = i % cot, w = (x1 - x0) / hangNay, h = (y1 - y0) / dong;
    ra.push({ x: R(x0 + w * (c + 0.5) + (hash(i, 1, seed) - 0.5) * lech * w), y: R(y1 - h * (d + 0.5) + ((c % 2) - 0.5) * h * lech + (hash(i, 2, seed) - 0.5) * lech * h), o: tot, d });
  }
  return ra;
}

// ---------- khung cảnh ----------
/*
  cfg: ten, moc (5 tên giai đoạn), gio [trời của biến thể 0, 1, 2], troi:false nếu tự vẽ nền,
  mat [x, y, r] mặt trời, bang (màu trời riêng), loc:false nếu không đổi màu theo giờ,
  may:false, phao:false hoặc [x0, x1, y0, y1], cho(n, c), nen(s, c), ve(s, c), sau(c),
  duoi(g, t, c, fx), tren(g, t, c, fx), hat(t, dt, fx, c), cham(x, y, fx, c)
  c: n, p, v, bt, het, topics, passed, cho, m(màu), hinh(w, h, ve, viền), o(i, x, y, w, h), den(x, y, r, màu)
*/
export function dung(cfg) {
  const scene = (bienThe = 0, topics = [0], passed = [], names = []) => {
    if (!topics.length) topics = [0];
    topics = topics.map((x) => clamp(x || 0));
    const n = topics.length, bt = ((bienThe % 3) + 3) % 3, v = (cfg.gio || [0, 1, 2])[bt];
    const loc = cfg.loc === false ? null : (cfg.loc || LOC)[v];
    const vung = [], den = [], nhoMau = new Map();
    const c = {
      n, v, bt, topics, passed, p: avg(topics), het: topics.every((_, i) => passed[i]), nho: {},
      m(h) { if (!loc || LA_SANG.has(so(h))) return h; let k = nhoMau.get(h); if (!k) { const q = so(h); nhoMau.set(h, (k = `rgb(${loc(q >> 16, (q >> 8) & 255, q & 255).map(R).join()})`)); } return k; },
      hinh(w, h, ve, vien, tuSang) { const t = surface(Math.ceil(w), Math.ceil(h)); ve(t); if (vien) t.outline(vien); return toMau(t, loc && tuSang && v === 2 ? (r, g, b) => loc(r, g, b).map((x, i) => x * 0.35 + [r, g, b][i] * 0.65) : loc).canvas(); },
      o(i, x, y, w, h) { vung[i] = { x, y, w: Math.max(w, 13), h: Math.max(h, 13) }; },
      den(x, y, r = 10, mau = '#ffd766') { den.push([R(x), R(y), R(r), mau]); },
    };
    c.cho = cfg.cho ? cfg.cho(n, c) : [];
    c.lop = c.cho.map((o, i) => [o.y, i]).sort((a, b) => a[0] - b[0]).map((a) => a[1]);
    const back = surface(S, S), dat = surface(S, S), lop = surface(S, S);
    if (cfg.troi !== false) veTroi(back, v, cfg.mat === undefined ? [250, 70, 20] : cfg.mat, cfg.bang?.[v], cfg.chan || 236);
    cfg.nen?.(dat, c); toMau(dat, loc); dat.onto(back);
    cfg.ve?.(lop, c); toMau(lop, loc);
    const layer = lop.canvas();
    c.layer = layer;
    cfg.sau?.(c);
    const T = TROI[v];
    let sang = null, phut = 0;
    return {
      w: S, h: S, back: back.canvas(), layer, ground: S, sway: 0,
      ten: cfg.ten, gio: T.ten,
      clouds: cfg.troi === false || cfg.may === false ? [] : [
        { image: mayDai(2, 96, T.may), x: 20, y: 6, speed: 2.2 }, { image: mayDai(7, 70, T.may), x: 190, y: 30, speed: 1.5 }],
      under(g, t, fx) {
        if (v === 2 && cfg.troi !== false) { g.fillStyle = '#ffffff'; for (let i = 0; i < 9; i++) if (Math.sin(t * 1.4 + i * 2.3) > 0.3) { const x = R(hash(i, 5, 7) * S), y = R(hash(i, 6, 7) * 110); g.fillRect(x - 1, y, 3, 1); g.fillRect(x, y - 1, 1, 3); } }
        cfg.duoi?.(g, t, c, fx);
      },
      over(g, t, fx) {
        cfg.tren?.(g, t, c, fx);
        const manh = v === 0 && cfg.troi !== false ? 0.55 : 1;
        for (const [i, [x, y, r, mau]] of den.entries()) quang(g, x, y, r, mau, manh * (0.8 + 0.2 * Math.sin(t * 2.4 + i * 1.3)));
        if (c.het && cfg.phao !== false) phaoHoa(g, t, cfg.phao || [40, 280, 34, 104]);
        if (sang && t - phut < 0.9) { // khung sáng quanh phần vừa chạm
          const a = vung[sang.i] || sang, w = R(a.w / 2) + 2, h = R(a.h / 2) + 2, x = R(a.x), y = R(a.y);
          g.fillStyle = Math.floor((t - phut) * 8) % 2 ? '#ffffff' : '#ffd447';
          for (const [sx, sy] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) { g.fillRect(x + sx * w - (sx > 0 ? 4 : 0), y + sy * h, 5, 1); g.fillRect(x + sx * w, y + sy * h - (sy > 0 ? 4 : 0), 1, 5); }
        }
      },
      ambient(t, dt, fx) {
        cfg.hat?.(t, dt, fx, c);
        if (c.het && Math.random() < dt * 5) fx.emit(1, () => ({ x: Math.random() * S, y: -4, vx: -4 + Math.random() * 8, vy: 20 + Math.random() * 14, wave: 12, life: 14, color: MAU_HOI[Math.floor(Math.random() * 6)], w: 2, h: 3 }));
      },
      vung,
      tap(x, y, fx) {
        let tot = -1, gan = 1e9;
        vung.forEach((o, i) => {
          if (Math.abs(o.x - x) > o.w / 2 + 2 || Math.abs(o.y - y) > o.h / 2 + 2) return;
          const d = Math.hypot((o.x - x) / o.w, (o.y - y) / o.h);
          if (d < gan) { gan = d; tot = i; }
        });
        if (tot >= 0) {
          const o = vung[tot];
          sang = { i: tot }; phut = fx.t;
          fx.emit(12, (i) => ({ x: o.x, y: o.y, vx: Math.cos(i * 0.52) * 34, vy: Math.sin(i * 0.52) * 34, g: 30, life: 0.7, color: passed[tot] ? '#ffd447' : '#ffffff' }));
          return `${names[tot] || `Chủ đề ${tot + 1}`}: ${R(topics[tot] * 100)}%${passed[tot] ? ' · đã qua kiểm tra' : ''}`;
        }
        const loi = cfg.cham?.(x, y, fx, c);
        if (loi) return loi;
        fx.emit(9, (i) => ({ x, y, vx: Math.cos(i * 0.7) * 24, vy: Math.sin(i * 0.7) * 24 - 10, g: 40, life: 0.7, color: '#fff3b8' }));
        const g = c.p < 0.015 ? 0 : c.p < 0.3 ? 1 : c.p < 0.6 ? 2 : c.p < 0.98 ? 3 : 4;
        return `${cfg.moc[g]} · ${R(c.p * 100)}%`;
      },
    };
  };
  scene.ten = cfg.ten;
  scene.gio = cfg.gio || [0, 1, 2]; // mỗi biến thể là giờ nào: 0 ngày, 1 chiều, 2 đêm
  scene.bienThe = cfg.tenBienThe || (cfg.gio || [0, 1, 2]).map((i) => TROI[i].ten);
  return scene;
}

// ---------- trong nhà ----------
export const LOC_NHA = [null, (r, g, b) => [r * 1.0 + 4, g * 0.9, b * 0.84 + 6], (r, g, b) => [r * 0.74 + 4, g * 0.7 + 4, b * 0.82 + 22]];
// ô cửa sổ nhìn ra trời theo giờ, phia(s, x, y) vẽ thêm bên ngoài
export function cuaSo(s, x, y, w, h, v, { vom = false, khung = '#f4e8d4', bong: b = '#a8896e', o = [2, 3] } = {}) {
  const m = TROI[v].troi, r = w / 2, trong = (i, j) => !vom || j >= r || Math.hypot(i - r + 0.5, j - r) < r;
  for (let j = -3; j < h + 3; j++) for (let i = -3; i < w + 3; i++) {
    const ngoai = !vom || j >= r ? true : Math.hypot(i - r + 0.5, j - r) < r + 3;
    if (!ngoai) continue;
    const px = x + i, py = y + j;
    if (i < 0 || j < 0 || i >= w || j >= h || !trong(i, j)) { s.set(px, py, i >= w || j >= h ? b : khung); continue; }
    const nha = h - 8 - Math.floor(hash(Math.floor((x + i) / 9), 5, 21) * h * 0.26);
    let c = sac(m, 0.25 + (j / h) * 0.8, px, py);
    if (v === 2 && hash(px, py, 8) > 0.985) c = '#ffffff';
    if (j > nha) c = v === 2 ? (hash(px >> 1, py >> 1, 6) > 0.86 ? '#ffd766' : '#1c2450') : v === 1 ? (hash(px >> 1, py >> 1, 6) > 0.9 ? '#ffd766' : '#7a4a78') : hash(px >> 1, py >> 1, 6) > 0.82 ? '#d8ecf4' : '#94b4cc';
    s.set(px, py, c);
  }
  for (let k = 1; k < o[0]; k++) for (let j = 0; j < h; j++) { const i = R((w * k) / o[0]); if (trong(i, j)) { s.set(x + i, y + j, khung); s.set(x + i + 1, y + j, b); } }
  for (let k = 1; k < o[1]; k++) for (let i = 0; i < w; i++) { const j = R((h * k) / o[1]); if (trong(i, j)) { s.set(x + i, y + j, khung); s.set(x + i, y + j + 1, b); } }
}
export function sanGo(s, y0, pal, y1 = S) { // sàn gỗ chụm về xa
  for (let y = y0; y < y1; y++) for (let x = 0; x < S; x++) {
    const d = 1 + ((y - y0) / (S - y0)) * 0.9, u = (x - 160) / d / 17 + 40, k = Math.floor(u), doc = Math.floor((y + k * 23) / 26);
    s.set(x, y, u - k < 0.06 || (y + k * 23) % 26 === 0 ? pal[0] : pick(pal, 1.5 + (hash(k, doc, 3) - 0.5) * 1.5 + dither(x, y) * 0.6 + (hash(x >> 3, y, 4) > 0.86 ? -0.7 : 0)));
  }
}
