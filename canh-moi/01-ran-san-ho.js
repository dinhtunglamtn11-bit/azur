// Rạn san hô: mỗi chủ đề là một cụm san hô lớn dần, qua bài kiểm tra thì có trai ngọc.
import { dung, surface, hash, dither, R, S, lerp, clamp, doan, hills, da, cau, ong, oval, line, pick, sac, vat, hang, sprite, quang, bong } from './bo-ve.js';

const NEN = [
  ['#a8f0ec', '#66d4e2', '#38b0d4', '#2488bc', '#1d649c', '#1a4a80'],
  ['#f6c0ac', '#c184bc', '#7c66b6', '#4c54a2', '#344286', '#26346c'],
  ['#2a5688', '#1d4072', '#16315e', '#11264e', '#0d1d40', '#0a1634'],
];
const XA = [['#3f9cc4', '#2f86b4', '#2874a4', '#235f90'], ['#6a5eac', '#57519e', '#48488e', '#3a3f7c'], ['#173462', '#132c56', '#10254a', '#0d1e40']];
const MAU = [
  ['#8e2150', '#c93a6c', '#f0648c', '#ff9cb4', '#ffd0d8'], ['#8a4310', '#c96d1c', '#f09a34', '#ffc466', '#ffe8a8'],
  ['#4a2a86', '#6e46b8', '#9a70dc', '#c4a0f4', '#e6d0ff'], ['#146450', '#1f9070', '#3cbc8c', '#7ce0ac', '#c4f8d0'],
  ['#8a1f22', '#c43a34', '#ee6450', '#ff9a80', '#ffd0b8'], ['#8a7410', '#bfa422', '#e8d048', '#f8ec88', '#fffcc8'],
];
const CA = ['...ooo....', 'o.ooowoo..', 'oooowwooko', 'oooowwoooo', 'o.ooowoo..', '...oo.....'];
const CA2 = ['....bb....', 'b.bbbbbb..', 'bbyybbbbkb', 'bbyybbbbbb', 'b.bbbbbb..', '....bb....'];

function sanHo(t, cx, b, q, k, loai, mau, hat) {
  const [toi, , chinh, sang] = mau, H = (12 + 26 * q) * k;
  if (loai === 0) { // san hô cành
    const nhanh = (x, y, g, d, w, sau) => {
      const x1 = x + Math.sin(g) * d, y1 = y - Math.cos(g) * d;
      ong(t, x, y, x1, y1, w, w * 0.72, mau);
      if (sau < 1 + Math.round(q * 2)) for (const l of [-0.6, 0.5]) nhanh(x1, y1, g * 0.75 + l + (hash(sau, l * 10, hat) - 0.5) * 0.3, d * 0.72, w * 0.7, sau + 1);
      else cau(t, x1, y1, w * 0.9, w * 0.9, [chinh, sang, mau[4]]);
    };
    for (const g of [-0.5, 0.05, 0.55]) nhanh(cx + g * 8 * k, b, g, H * 0.4, 2.6 * k, 0);
  } else if (loai === 1) { // san hô não
    const r = H * 0.66;
    for (let y = -r; y <= 0; y++) for (let x = -r; x <= r; x++) {
      const d = Math.hypot(x, y) / r; if (d > 1) continue;
      const px = R(cx + x), py = R(b + y), van = Math.sin(x * 0.75 / k + Math.sin(y * 0.8 / k + hat) * 2.2) > 0.25;
      t.set(px, py, pick(mau, 2.6 - (x / r) * 1.1 - (y / r + 0.5) * 1.6 - (van ? 1.1 : 0) + dither(px, py) * 0.6));
    }
  } else if (loai === 2) { // quạt biển
    for (let y = 0; y <= H; y++) for (let x = -H * 0.8; x <= H * 0.8; x++) {
      const a = Math.atan2(x, y + 2), d = Math.hypot(x, y); if (d > H * (0.86 + 0.1 * Math.sin(a * 9 + hat)) || Math.abs(a) > 1.15) continue;
      const gan = Math.abs(((a * 7 + 40) % 1) - 0.5) < 0.2 || Math.abs(((d / (4 * k) + Math.sin(a * 6) * 0.3) % 1) - 0.5) < 0.16;
      if (gan || d < 5) t.set(R(cx + x), R(b - y), pick(mau, 1.2 + (d / H) * 2.4 + dither(R(cx + x), R(b - y))));
    }
  } else if (loai === 3) { // ống bọt biển
    const so = 2 + Math.round(q * 3);
    for (let i = 0; i < so; i++) {
      const x = cx + (i - (so - 1) / 2) * 7 * k, h = H * (0.55 + hash(i, hat) * 0.45), w = 3.4 * k;
      ong(t, x, b, x + (i - so / 2) * 1.2, b - h, w * 0.8, w, mau); oval(t, x + (i - so / 2) * 1.2, b - h - w * 0.4, w * 0.95, w * 0.55, sang); oval(t, x + (i - so / 2) * 1.2, b - h - w * 0.4, w * 0.55, w * 0.3, toi);
    }
  } else if (loai === 4) { // hải quỳ
    const so = 5 + Math.round(q * 8);
    oval(t, cx, b - 2 * k, 9 * k, 4 * k, mau[1]);
    for (let i = 0; i < so; i++) {
      const u = i / (so - 1) - 0.5, L = H * (0.42 + 0.4 * hash(i, hat, 2) + 0.25 * (0.5 - Math.abs(u))); let x = cx + u * 16 * k, y = b - 3 * k;
      for (let j = 0; j < L; j++) { x += u * 0.85 + Math.sin(j / 4 + i) * 0.35; y -= 1; t.rect(R(x), R(y), Math.max(2, R(1.8 * k)), 1, j > L - 4 ? mau[4] : pick(mau, (i % 2) * 0.9 + (j / L) * 2.6)); }
    }
  } else { // san hô bàn nhiều tầng
    const so = 1 + Math.round(q * 2);
    tru3(t, cx, b, H, k, mau);
    for (let i = 0; i < so; i++) { const y = b - (H * 0.8 * (i + 1)) / so, w = (15 - i * 3) * k * (0.6 + 0.4 * q), l = (i % 2 ? 4 : -3) * k; oval(t, cx + l, y + 2, w, 3.2 * k, toi); oval(t, cx + l, y, w, 3 * k, chinh); oval(t, cx + l - 1, y - 1, w * 0.86, 1.8 * k, sang); for (let j = 0; j < w; j += 3) t.set(R(cx + l - w * 0.7 + j * 1.4), R(y - 1), mau[4]); }
  }
}
const tru3 = (t, cx, b, H, k, mau) => ong(t, cx, b, cx, b - H * 0.75, 3.4 * k, 2.4 * k, mau);

export const scene = dung({
  ten: 'Rạn san hô', troi: false, phao: false,
  tenBienThe: ['Biển trong', 'Biển chiều', 'Biển đêm'],
  loc: [null, (r, g, b) => [r * 0.9 + 14, g * 0.8 + 6, b * 0.9 + 22], (r, g, b) => [r * 0.62 + 4, g * 0.66 + 14, b * 0.76 + 36]],
  moc: ['Đáy biển yên tĩnh', 'San hô mới bám', 'Rạn đang lớn', 'Cá kéo về', 'Rạn san hô rực rỡ'],
  cho: (n) => hang(n, { y0: 214, y1: 296, rong: 38, cao: 40, kMax: 1.7, chong: 0.55, xa: 0.78 }),
  nen(s, c) {
    const m = NEN[c.bt];
    for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) {
      const tia = Math.max(0, Math.sin((x + y * 0.42) * 0.05 + 1) * 0.6 + Math.sin((x + y * 0.42) * 0.023) * 0.6) * Math.max(0, 1 - y / 230);
      s.set(x, y, pick(m, (y / 270) * 5 - tia * 0.95 + dither(x, y)));
    }
    for (let x = 0; x < S; x += 1) if (Math.sin(x * 0.21) + Math.sin(x * 0.083) > 0.2) s.rect(x, R(3 + Math.sin(x * 0.11) * 2), 1, 1, '#ffffff');
    const xa = XA[c.bt];
    hills(s, 172, 34, 27, 2.2, [xa[0], xa[0], xa[1], xa[1]], S); // vách đá xa
    hills(s, 204, 24, 19, 5.1, [xa[1], xa[2], xa[2], xa[3]], S);
    // xác tàu đắm mờ xa
    const t = xa[3];
    for (let i = 0; i < 62; i++) s.rect(214 + i, R(190 - i * 0.14 - (i > 50 ? (i - 50) * 0.9 : 0)), 1, R(20 - Math.abs(i - 30) * 0.16), t);
    for (const [x, h] of [[230, 44], [252, 34]]) { line(s, x, 190, x + 8, 190 - h, t, 2); line(s, x - 4, 190 - h * 0.6, x + 18, 190 - h * 0.68, t, 1); }
    for (const x of [226, 238, 250, 262]) s.rect(x, 194, 4, 4, xa[1]);
    const cat = ['#9c8560', '#c4a878', '#dfc694', '#f2e0b4', '#fbf0cc'];
    for (let x = 0; x < S; x++) { const top = R(228 - 7 * Math.sin(x / 41 + 1) - 3 * Math.sin(x / 13)); for (let y = top; y < S; y++) { const g = Math.sin(y * 0.55 + Math.sin(x / 17) * 2.4 + x * 0.04); s.set(x, y, y - top < 2 ? xa[1] : pick(cat, 1.6 + g * 0.9 + (y - top) / 60 + dither(x, y) * 1.1 + (hash(x, y, 3) > 0.985 ? 2 : 0))); } }
  },
  ve(s, c) {
    // đá nền hai bên khung
    da(s, -4, 300, 34, 40, ['#22344e', '#2f4a68', '#40627e', '#5a8094', '#84a6a8'], 3);
    da(s, 326, 296, 36, 48, ['#22344e', '#2f4a68', '#40627e', '#5a8094', '#84a6a8'], 8);
    for (const i of c.lop) {
      const o = c.cho[i], q = c.topics[i], k = o.k, m = MAU[(i * 5 + (i >> 2)) % 6];
      bong(s, o.x, o.y + 1, 15 * k, 3);
      vat(s, o.x, o.y + 3 * k, 30 * k, 16 * k, (t, cx, b) => da(t, cx, b - 5 * k, 12 * k, 7 * k, ['#4a4458', '#6a6278', '#8c8494', '#b0a8ac', '#d4ccc4'], i), '#2c2840');
      if (q > 0.01) vat(s, o.x, o.y - 5 * k, 60 * k, 52 * k, (t, cx, b) => sanHo(t, cx, b, q, k, i % 6, m, i + 3), '#2c1c3c');
      else for (const [dx, dy] of [[-4, 0], [2, -1], [5, 1]]) s.rect(R(o.x + dx * k), R(o.y - 9 * k + dy), 2, 2, m[2]);
      if (c.passed[i]) {
        const x = o.x + 11 * k, y = o.y + 3;
        oval(s, x, y, 6, 2.6, '#7a3f78'); oval(s, x, y - 1, 5, 2, '#e8a8d8'); oval(s, x + 1, y - 6, 6, 3.4, '#b868a8'); oval(s, x, y - 5, 5, 2.4, '#f4c4e4');
        cau(s, x, y - 3, 2.4, 2.4, ['#fff3b8', '#ffffff']); c.den(x, y - 3, 11, '#fff3b8');
      }
      c.o(i, o.x, o.y - 14 * k, 34 * k, 38 * k);
    }
  },
  duoi(g, t, c) { // rong biển đung đưa
    for (let i = 0; i < 9; i++) {
      const x0 = [14, 26, 38, 118, 128, 198, 286, 298, 308][i], h = 34 + hash(i, 3) * 46, y0 = 236 + hash(i, 4) * 12;
      for (let j = 0; j < h; j += 2) { g.fillStyle = c.m(j % 8 < 4 ? '#2f8a5c' : '#46a868'); const x = x0 + Math.sin(t * 1.2 + j / 13 + i) * (j / h) * 7; g.fillRect(R(x), R(y0 - j), j > h - 8 ? 2 : 3, 2); if (j % 8 === 0) g.fillRect(R(x) + (j % 16 ? 3 : -3), R(y0 - j) - 1, 3, 2); }
    }
  },
  tren(g, t, c) {
    const dan = R(3 + c.p * 17);
    for (let i = 0; i < dan; i++) { // đàn cá nhỏ
      const nh = i % 3, x = ((t * (12 + nh * 5) + i * 13 + nh * 120) % 380) - 30, y = 62 + nh * 42 + Math.sin(i * 2.4) * 15 + Math.sin(t * 1.4 + i) * 3;
      sprite(g, i % 2 ? CA2 : CA, nh === 1 ? { o: '#ffd447', w: '#ffffff', k: '#20202c', b: '#ffd447', y: '#f09a34' } : { o: '#ff7a3a', w: '#ffffff', k: '#20202c', b: '#4f7af0', y: '#ffd447' }, x, y, false);
    }
    if (c.p > 0.45) { // rùa biển
      const x = 330 - ((t * 9 + 90) % 400), y = 118 + Math.sin(t * 0.7) * 10, v = Math.sin(t * 2.4) * 4;
      c.nho.rua ||= c.hinh(42, 28, (s) => { cau(s, 21, 13, 13, 9, ['#2c5a34', '#4a8a44', '#7ab858', '#b4dc80']); for (const [x, y] of [[15, 10], [22, 8], [28, 12], [19, 15], [26, 16]]) oval(s, x, y, 2.6, 2, '#3a6e3a'); cau(s, 5, 12, 4.5, 3.6, ['#5a8a4a', '#8cc070', '#bce49c']); s.rect(3, 11, 1, 2, '#1c2420'); }, '#1c3030');
      g.fillStyle = c.m('#7ab060'); g.fillRect(R(x + 10), R(y + 18 + v), 9, 4); g.fillRect(R(x + 8), R(y + 21 + v), 6, 3); g.fillRect(R(x + 28), R(y + 18 - v * 0.6), 7, 4);
      g.drawImage(c.nho.rua, R(x), R(y));
    }
    if (c.p > 0.75) for (let i = 0; i < 2; i++) { // sứa phát sáng
      const x = R(76 + i * 160 + Math.sin(t * 0.4 + i) * 16), y = R(66 + i * 26 + Math.sin(t * 0.8 + i * 2) * 14), n = Math.sin(t * 2.4 + i) > 0 ? 1 : 0;
      quang(g, x, y, 18, '#ff9ad0', 0.8); g.fillStyle = '#ffd0ea'; g.fillRect(x - 7 + n, y - 4, 14 - n * 2, 6); g.fillRect(x - 5, y - 7 - n, 10, 4); g.fillStyle = '#ff9ad0'; g.fillRect(x - 7 + n, y + 1, 14 - n * 2, 2);
      for (let j = 0; j < 4; j++) for (let k = 0; k < 12; k += 2) g.fillRect(R(x - 5 + j * 3 + Math.sin(t * 2 + k / 3 + j) * 1.5), y + 3 + k, 1, 2);
    }
    g.fillStyle = 'rgba(230,252,255,.75)'; // bọt khí
    for (let i = 0; i < 14; i++) { const u = (t * 0.09 + hash(i, 1, 8)) % 1, x = R(hash(i, 2, 8) * S + Math.sin(t * 2 + i) * 3), y = R(300 - u * 300), r = 2 + (i % 3); g.fillRect(x, y - 1, r, 1); g.fillRect(x, y + r, r, 1); g.fillRect(x - 1, y, 1, r); g.fillRect(x + r, y, 1, r); }
  },
  cham(x, y, fx, c) { fx.emit(16, () => ({ x: x + (Math.random() - 0.5) * 20, y, vx: (Math.random() - 0.5) * 16, vy: -30 - Math.random() * 40, wave: 14, life: 2, color: '#e6fcff' })); return y < 200 ? `${c.p > 0.3 ? 'Đàn cá lượn quanh' : 'Bọt nước nổi lên'} · ${R(c.p * 100)}%` : null; },
});
