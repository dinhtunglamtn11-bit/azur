// Đồ nghề chung cho các thẻ 6 sao: khung giống thẻ thường nhưng nét gấp 3 (192x288), thêm chuyển động.
import { hash, dither, surface, gradient } from './canh.js';

export const W = 192, H = 288;
export const tron = Math.round;

// ---------- công cụ ----------
export const o = (s, x, y, r, c) => { for (let j = -r; j <= r; j++) for (let i = -r; i <= r; i++) if (i * i + j * j <= r * r + r * 0.6) s.set(x + i, y + j, typeof c === 'function' ? c(x + i, y + j) : c); };
export const doan = (s, x0, y0, x1, y1, c) => { const n = Math.ceil(Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0))) || 1; for (let i = 0; i <= n; i++) s.set(tron(x0 + (x1 - x0) * i / n), tron(y0 + (y1 - y0) * i / n), c); };
export const lopVe = (ve, vien) => { const s = surface(W, H); ve(s); if (vien) s.outline(vien); return s; };

// gạch xây: mạch vữa ngang, mạch dọc so le
export const gach = (x, y, [vua, toi, giua, sang]) => {
  const hang = Math.floor(y / 4), lech = x + (hang & 1) * 4;
  if ((y & 3) === 0 || (lech & 7) === 0) return vua;
  const n = hash(Math.floor(lech / 8), hang, 5) + dither(x, y) * 0.2;
  return n > 0.68 ? sang : n < 0.26 ? toi : giua;
};
export const GACH_SANG = ['#a87a58', '#d2a070', '#e2b282', '#f4cc9a'];
export const GACH_TOI = ['#4e2e22', '#70462f', '#80543a', '#946648'];
export const GACH_THAN = ['#86583c', '#a8744e', '#b88258', '#cc9a6c'];

// ---------- cây ----------
export function thong(s, x, y, c, [toi, giua, sang]) {
  for (let j = 0; j < c; j++) {
    const r = Math.floor((j % 4) / 2 + j / 3.2);
    for (let i = -r; i <= r; i++) s.set(x + i, y - c + j, i < -r / 3 ? sang : i > r / 3 ? toi : giua);
  }
  s.set(x, y, toi);
}
export function tanLa(s, x, y, r, [toi, giua, sang]) {
  o(s, x, y, r, (i, j) => (hash(i, j, 7) > 0.72 || (i - x) + (j - y) < -r * 0.7 ? sang : (i - x) + (j - y) > r * 0.6 ? toi : giua));
}

// ---------- núi: sườn theo các điểm gãy, vân đá, rừng ----------
export function nui(s, diem, [vien, toi, giua, sang], { rung = 0, co = 6, laThu = [], hat = 1, suong } = {}) {
  const dinh = [];
  for (let x = 0; x < W; x++) {
    let k = 1;
    while (k < diem.length - 1 && x > diem[k][0]) k++;
    const [x0, y0] = diem[k - 1], [x1, y1] = diem[k];
    const t = Math.max(0, Math.min(1, (x - x0) / (x1 - x0 || 1)));
    dinh[x] = tron(y0 + (y1 - y0) * t + (hash(x >> 2, hat) - 0.5) * 3);
    for (let y = dinh[x]; y < H; y++) {
      const sau = y - dinh[x], van = hash((x + tron(y * 0.7)) >> 2, (y - tron(x * 0.3)) >> 4, hat);
      let c = y1 < y0 ? sang : giua; // sườn quay về phía mặt trời thì sáng
      if (van > 0.74) c = toi; else if (van < 0.14) c = sang;
      if (sau < 2) c = sang; else if (sau > 26 + dither(x, y) * 14) c = toi;
      if (sau === 0) c = vien;
      s.set(x, y, c);
    }
  }
  for (let i = 0; i < rung; i++) {
    const x = Math.floor(hash(i, 1, hat) * W), y = dinh[x] + 4 + Math.floor(hash(i, 2, hat) ** 1.3 * 44);
    if (laThu.length && hash(i, 3, hat) > 0.62) tanLa(s, x, y, 1 + tron(hash(i, 4, hat) * co / 4), laThu[i % laThu.length]);
    else thong(s, x, y, tron(co * (0.6 + hash(i, 5, hat) * 0.7)), [vien, toi, giua]);
  }
  if (suong) for (let x = 0; x < W; x++) for (let y = dinh[x] + 12; y < dinh[x] + 46; y++) {
    if (dither(x, y) + 0.5 < ((y - dinh[x] - 12) / 34) * 0.7) s.set(x, y, suong);
  }
}

// đa giác tô màu; c là màu hoặc hàm (x, y)
export function da(s, p, c) {
  const ys = p.map((q) => q[1]);
  for (let y = Math.floor(Math.min(...ys)); y <= Math.max(...ys); y++) {
    const cat = [];
    for (let i = 0, j = p.length - 1; i < p.length; j = i++) if ((p[i][1] > y) !== (p[j][1] > y)) cat.push(((p[j][0] - p[i][0]) * (y - p[i][1])) / (p[j][1] - p[i][1]) + p[i][0]);
    cat.sort((a, b) => a - b);
    for (let k = 0; k < cat.length; k += 2) for (let x = tron(cat[k]); x <= tron(cat[k + 1]); x++) s.set(x, y, typeof c === 'function' ? c(x, y) : c);
  }
}

// trời chuyển màu, thêm mặt trời (hoặc trăng) và tia sáng
export function bauTroi(mau, { cao = 180, chan, troi: mt, vet = [] } = {}) {
  const s = surface(W, H);
  gradient(s, mau, cao);
  s.rect(0, cao, W, H - cao, chan || mau[mau.length - 1]);
  if (mt) {
    const [sx, sy, r, [quang, ria, giua, loi], tia] = mt;
    for (let y = 8; y < 170; y++) for (let x = 6; x < W - 6; x++) {
      const d = Math.hypot(x - sx, y - sy), a = Math.atan2(y - sy, x - sx);
      if (tia && d > r + 8 && d < r * 5 && Math.sin(a * 14) > 0.72 && dither(x, y) + 0.5 > (d - r) / (r * 4) + 0.35) s.set(x, y, tia);
      if (d < r + 12 && dither(x, y) + 0.5 > (d - r) / 12) s.set(x, y, quang);
    }
    o(s, sx, sy, r, ria); o(s, sx - 1, sy - 1, r - 4, giua); o(s, sx - 4, sy - 4, tron(r / 2), loi);
  }
  for (const [x, y, w, c] of vet) for (let i = 0; i < w; i++) { const d = tron(Math.sin((i / w) * Math.PI) * 2); for (let j = -d; j <= d; j++) s.set(x + i, y + j + tron(Math.sin(i / 7)), c); }
  return s;
}

// đám mây bồng ba tầng màu, đáy phẳng
export function damMay(w, hat, [sang, giua, toi] = ['#fff0d8', '#ffc4b4', '#d8849c']) {
  const s = surface(w, 24);
  for (let i = 0; i < 10; i++) {
    const x = tron(8 + hash(i, hat) * (w - 16)), r = 3 + tron(hash(i, hat, 2) * 5 * Math.sin((x / w) * Math.PI));
    for (let j = -r; j <= r; j++) for (let k = -r; k <= r; k++) {
      const y = 15 - (r >> 1) + j;
      if (j * j + k * k <= r * r + r && y < 18) s.set(x + k, y, j < -r / 3 ? sang : y < 15 ? giua : toi);
    }
  }
  return s.canvas();
}

// ---------- chữ: viết bằng phông hệ thống rồi cắt thành điểm vuông, dài quá thì thu nhỏ ----------
function chu(s, text, y, co, phong, mau, bong) {
  const c = document.createElement('canvas'); c.width = W; c.height = co + 24;
  const g = c.getContext('2d', { willReadFrequently: true });
  const dat = () => { g.font = `bold ${co}px ${phong}`; };
  for (dat(); g.measureText(text).width > 160; dat()) co -= 1;
  g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#000';
  g.fillText(text, W / 2, c.height / 2);
  const d = g.getImageData(0, 0, W, c.height).data;
  const diem = [];
  for (let j = 0; j < c.height; j++) for (let i = 0; i < W; i++) if (d[(j * W + i) * 4 + 3] > 105) diem.push([i, y + j - (c.height >> 1)]);
  for (const [i, j] of diem) for (const [a, b] of [[-1, 0], [1, 0], [0, -1], [0, 1], [2, 2], [1, 2], [2, 1]]) s.set(i + a, j + b, bong);
  for (const [i, j] of diem) s.set(i, j, j - y < -5 ? mau[0] : j - y < 6 ? mau[1] : mau[2]);
}

const SAO = ['...x...', '..xxx..', 'xxxxxxx', '.xxxxx.', '.xx.xx.', 'x.....x'];
const dinhBe = (x) => 212 + tron(((x - 95.5) / 87) ** 2 * 14); // mép trên của bệ tên

// bệ tên, viền vàng và hoa văn; be = [nhạt, vừa, đậm, vân gấm]
export function khung({ ten, phong, co = 36, be, bong }) {
  const s = surface(W, H);
  for (let x = 0; x < W; x++) {
    const t = dinhBe(x);
    for (let y = t; y < H; y++) {
      const k = (y - t) / (H - t) + dither(x, y) * 0.16;
      s.set(x, y, (x + y) % 16 === 0 && y % 2 === 0 && y > t + 8 ? be[3] : k < 0.3 ? be[0] : k < 0.65 ? be[1] : be[2]);
    }
    for (const [d, c] of [[-3, '#1a0c08'], [-2, '#fff0a8'], [-1, '#ffd447'], [0, '#c8901c'], [1, '#1a0c08'], [4, '#c8901c']]) s.set(x, t + d, c);
  }
  // viền: vàng ngoài, nền tối, chỉ vàng trong
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const m = Math.min(x, y, W - 1 - x, H - 1 - y);
    if (m < 3) s.set(x, y, m === 0 ? '#8a5c10' : m === 1 ? '#ffe27a' : '#d9a420');
    else if (m < 6) s.set(x, y, '#1a0c08');
    else if (m < 8) s.set(x, y, m === 6 ? '#ffe27a' : '#b8861c');
  }
  // góc mây cuộn và hoa văn đỉnh
  for (const [gx, gy, dx, dy] of [[8, 8, 1, 1], [W - 9, 8, -1, 1], [8, H - 9, 1, -1], [W - 9, H - 9, -1, -1]]) {
    for (const [a, b] of [[0, 0], [1, 0], [2, 0], [3, 0], [4, 0], [5, 0], [7, 0], [9, 0], [0, 1], [0, 2], [0, 3], [0, 4], [0, 5], [0, 7], [0, 9], [1, 1], [2, 2], [3, 3], [4, 3], [5, 2], [3, 4], [2, 5]]) s.set(gx + a * dx, gy + b * dy, '#ffe27a');
  }
  for (const d of [-1, 1]) for (const [a, b] of [[1, 8], [2, 9], [3, 10], [4, 11], [5, 11], [6, 10], [7, 9], [6, 8], [5, 8], [9, 8], [10, 9], [11, 10], [12, 10], [13, 9], [13, 8], [16, 8], [17, 8], [18, 8], [20, 8]]) s.set(95 + (d > 0 ? a + 1 : -a), b, '#ffe27a');
  o(s, 96, 9, 2, '#e8402c'); s.set(95, 8, '#ffd0a0');
  chu(s, ten, 242, co, phong, ['#fffbe0', '#ffe27a', '#f0b030'], bong);
  return s.canvas();
}

// viền đa sắc: hai dải cầu vồng trôi vòng quanh thẻ
function vienCauVong(g, t) {
  const chuVi = 2 * (W + H);
  for (const [m, day, sang] of [[0, 1, 45], [1, 1, 80], [2, 1, 60], [6, 1, 78], [7, 1, 55]]) {
    const w = W - 2 * m, h = H - 2 * m;
    for (let d = 0; d < 2 * (w + h); d += 3) {
      g.fillStyle = `hsl(${((d / chuVi) * 720 + t * 110) % 360} 95% ${sang}%)`;
      if (d < w) g.fillRect(m + d, m, Math.min(3, w - d), day);
      else if (d < w + h) g.fillRect(W - 1 - m, m + d - w, day, 3);
      else if (d < 2 * w + h) g.fillRect(W - m - (d - w - h) - 3, H - 1 - m, 3, day);
      else g.fillRect(m, H - m - (d - 2 * w - h) - 3, day, 3);
    }
  }
}

// sáu ngôi sao đa sắc: đổi màu nối đuôi, nhấp nhô, lần lượt loé tia
function saoCauVong(g, t) {
  for (let k = 0; k < 6; k++) {
    const x = 50 + k * 17, y = 266 + tron(Math.sin(t * 3 - k * 0.8) * 1.6), mau = (k * 60 + t * 120) % 360;
    const loe = (((t * 2 - k * 0.35) % 3) + 3) % 3 < 0.45;
    if (loe) {
      g.fillStyle = `hsla(${mau},100%,70%,.35)`; g.fillRect(x - 2, y - 2, 11, 10);
      g.fillStyle = '#ffffff';
      g.fillRect(x + 3, y - 6, 1, 4); g.fillRect(x + 3, y + 8, 1, 4); g.fillRect(x - 6, y + 2, 4, 1); g.fillRect(x + 9, y + 2, 4, 1);
    }
    SAO.forEach((hang, j) => [...hang].forEach((v, i) => {
      if (v !== 'x') return;
      g.fillStyle = 'rgba(20,4,8,.85)'; g.fillRect(x + i + 1, y + j + 1, 1, 1);
      g.fillStyle = `hsl(${(mau + i * 9 + j * 6) % 360} 100% ${loe ? 82 : j < 2 ? 78 : 62}%)`; g.fillRect(x + i, y + j, 1, 1);
    }));
    g.fillStyle = '#ffffff'; g.fillRect(x + 2, y + 2, 2, 1);
    const goc = t * 4 + k; // hạt sáng quay quanh sao
    g.fillStyle = `hsl(${(mau + 180) % 360} 100% 80%)`; g.fillRect(tron(x + 3 + Math.cos(goc) * 7), tron(y + 2 + Math.sin(goc) * 5), 1, 1);
  }
}

// ghép thành cảnh cho live(): trời, chuyển động sau tranh, tranh, chuyển động trước tranh, khung và ánh sáng
export function canhSong({ troi, canh, tren, duoi, giua, lapLanh = [] }) {
  return {
    w: W, h: H, back: troi, layer: canh, ground: H, sway: 0,
    under: duoi,
    over(g, t) {
      giua?.(g, t);
      g.drawImage(tren, 0, 0);
      vienCauVong(g, t);
      saoCauVong(g, t);
      const q = ((t % 5) / 5) * 3; // vệt sáng quét chéo mặt thẻ
      if (q < 1) { g.fillStyle = 'rgba(255,255,255,.13)'; for (let y = 8; y < H - 8; y++) { const x = tron(q * (W + H) - y); if (x > 8 && x < W - 22) g.fillRect(x, y, 14, 1); } }
      const chuVi = 2 * (W + H); // hai vệt cầu vồng chạy quanh viền
      for (const lech of [0, chuVi / 2]) for (let i = 0; i < 44; i++) {
        const d = Math.floor((t * 110 + lech + i) % chuVi);
        const [x, y] = d < W ? [d, 0] : d < W + H ? [W - 3, d - W] : d < 2 * W + H ? [2 * W + H - 3 - d, H - 3] : [0, chuVi - 3 - d];
        g.fillStyle = i > 36 ? '#ffffff' : `hsl(${(d + t * 90) % 360} 92% ${50 + i}%)`; g.fillRect(x, y, 3, 3);
      }
      [...lapLanh, [40, 243], [160, 232]].forEach(([x, y], i) => {
        const p = Math.sin(t * 2.2 + i * 1.7);
        if (p < 0.6) return;
        const r = p > 0.9 ? 4 : 2;
        g.fillStyle = '#fff'; g.fillRect(x - r, y, r * 2 + 1, 1); g.fillRect(x, y - r, 1, r * 2 + 1); g.fillRect(x - 1, y - 1, 3, 3);
      });
    },
  };
}
