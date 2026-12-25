// Cây tiến độ vẽ bằng điểm ảnh, nhìn ngang. Bản duyệt ở phac-thao/cay-tien-do.html.

import { W, H, hash, dither, surface, gradient, ridge, cloudSprite, sprite, BIRD, BUTTERFLY } from './canh.js';
import { TROI_BUOI, MAY_BUOI, nhuom, thienThe } from './buoi.js';
const GROUND = 164, CX = 110;
// ---------- thân, cành, rễ: đoạn thuôn dần, sáng bên trái ----------
let BARK = ['#4a2a17', '#5f371d', '#7a4a27', '#976034', '#b47c45'];
const ROOT = ['#8f6a45', '#a98157', '#c29a6c', '#d6b385', '#e8cb9d'];
function limb(s, pts, w0, w1, pal) {
  const len = pts.slice(1).map((p, i) => Math.hypot(p[0] - pts[i][0], p[1] - pts[i][1]));
  const total = len.reduce((a, b) => a + b, 0) || 1;
  let done = 0;
  pts.slice(1).forEach(([x1, y1], i) => {
    const [x0, y0] = pts[i];
    const steps = Math.ceil(len[i] * 2) + 1;
    let nx = -(y1 - y0) / (len[i] || 1), ny = (x1 - x0) / (len[i] || 1);
    if (nx + ny < 0) { nx = -nx; ny = -ny; } // pháp tuyến hướng về phía tối (phải, dưới)
    for (let k = 0; k <= steps; k++) {
      const t = k / steps;
      const along = (done + t * len[i]) / total;
      const r = (w0 + (w1 - w0) * along) / 2;
      const x = x0 + (x1 - x0) * t, y = y0 + (y1 - y0) * t;
      for (let dy = Math.floor(-r); dy <= Math.ceil(r); dy++) for (let dx = Math.floor(-r); dx <= Math.ceil(r); dx++) {
        if (dx * dx + dy * dy > r * r + 0.3) continue;
        const px = Math.round(x + dx), py = Math.round(y + dy);
        const side = r < 0.8 ? 0 : (dx * nx + dy * ny) / r;
        let tone = 2.3 - side * 1.9 + dither(px, py) * 0.9;
        const grain = hash(px, Math.floor(py / 4 + hash(px, 0, 5) * 3), 9); // vân vỏ dọc thân
        if (r > 2 && grain < 0.2) tone -= 1.2; else if (r > 2 && grain > 0.88) tone += 0.9;
        s.set(px, py, pal[Math.max(0, Math.min(4, Math.round(tone)))]);
      }
    }
    done += len[i];
  });
}

// ---------- tán lá: từng chùm, sáng trên trái, tối dưới phải ----------
let LEAF = ['#1d4a2b', '#2b6a30', '#3d8a35', '#59a83b', '#82c546', '#b4dd58'];
const GREEN = LEAF;
function clump(s, cx, cy, r, seed, depth = 0) {
  if (r < 1) return;
  const t = surface(W, H);
  const R = Math.ceil(r) + 3;
  for (let dy = -R; dy <= R; dy++) for (let dx = -R; dx <= R; dx++) {
    const x = Math.round(cx + dx), y = Math.round(cy + dy);
    const a = Math.atan2(dy, dx);
    const edge = r * (1 + 0.1 * Math.sin(a * 5 + seed) + 0.08 * Math.sin(a * 11 + seed * 3)) + (hash(x >> 1, y >> 1, seed) - 0.5) * 2.4;
    if (Math.hypot(dx, dy * 1.14) > edge) continue;
    const light = (-dx * 0.55 - dy * 0.83) / r;
    let tone = 2.4 + light * 1.9 - depth + dither(x, y) * 0.8;
    t.set(x, y, LEAF[Math.max(0, Math.min(5, Math.round(tone)))]);
  }
  // từng chiếc lá nhỏ tạo chất
  // lá chồi ra ngoài mép để viền tán không tròn trịa
  for (let i = 0; i < r * 1.6; i++) {
    const a = hash(i, 4, seed) * 6.283;
    const x = Math.round(cx + Math.cos(a) * r * 1.02), y = Math.round(cy + Math.sin(a) * r * 0.9);
    const tone = Math.max(0, Math.min(5, Math.round(2.2 - Math.cos(a) - Math.sin(a) * 1.6 - depth)));
    const out = Math.cos(a) < 0 ? -1 : 1;
    for (const [px, py] of [[0, 0], [out, 0], [out * 2, Math.sin(a) < 0 ? -1 : 1], [0, 1]]) t.set(x + px, y + py, LEAF[tone]);
  }
  const leaves = Math.round(r * r * 0.34);
  for (let i = 0; i < leaves; i++) {
    const a = hash(i, 1, seed) * 6.283, d = Math.sqrt(hash(i, 2, seed)) * r * 0.92;
    const x = Math.round(cx + Math.cos(a) * d), y = Math.round(cy + Math.sin(a) * d * 0.86);
    const light = (-(x - cx) * 0.55 - (y - cy) * 0.83) / r;
    const tone = Math.max(0, Math.min(5, Math.round(2.6 + light * 2 - depth + (hash(i, 3, seed) - 0.4) * 1.6)));
    for (const [px, py] of [[0, 0], [1, 0], [0, 1], [-1, 1]]) if (t.has(x + px, y + py)) t.set(x + px, y + py, LEAF[tone]);
    if (t.has(x, y + 2)) t.set(x, y + 2, LEAF[Math.max(0, tone - 2)]);
  }
  t.outline(depth > 0.5 ? '#163a24' : '#1d4a2b');
  t.onto(s);
}

let BLOOM = ['#ffd6e4', '#ffc0d6', '#ef8fb4'];
function blossom(s, x, y, seed) {
  const petal = hash(seed, 1) > 0.5 ? BLOOM[0] : BLOOM[1];
  for (const [dx, dy] of [[0, -2], [-2, 0], [2, 0], [-1, 2], [1, 2]]) {
    for (const [ax, ay] of [[0, 0], [1, 0], [0, 1], [1, 1]]) s.set(x + dx + ax, y + dy + ay, ay ? BLOOM[2] : petal);
  }
  for (const [ax, ay] of [[0, 0], [1, 0], [0, 1], [1, 1]]) s.set(x + ax, y + ay, ay ? '#e8a11f' : '#ffe066');
}

// ---------- cây: 5 cành chính = 5 chủ đề ----------
const clamp = (v) => Math.max(0, Math.min(1, v));
const BRANCHES = [ // hướng, độ cao gắn trên thân, độ vươn
  { from: 0.56, end: [-62, -26], bend: [-26, -24], seed: 11 },
  { from: 0.62, end: [60, -30], bend: [26, -28], seed: 23 },
  { from: 0.8, end: [-42, -52], bend: [-14, -32], seed: 37 },
  { from: 0.84, end: [40, -54], bend: [16, -34], seed: 41 },
  { from: 1.0, end: [-2, -48], bend: [7, -24], seed: 53 },
];

function tree(s, topics, roots, bloom) {
  const total = topics.reduce((a, b) => a + b, 0) / topics.length;
  if (total < 0.015) return seedOnly(s, roots);
  if (total < 0.12) { const keep = LEAF; LEAF = GREEN; sprout(s, total, roots); LEAF = keep; return; }
  const grow = Math.pow(total, 0.7);
  const height = 7 + 74 * grow;
  const girth = 2 + 15 * Math.pow(total, 1.1);
  const base = GROUND + 1;
  const trunkAt = (t) => [CX + Math.sin(t * 2.6) * 3 * grow, base - height * t];

  rootSystem(s, Math.max(roots, 0.05), girth, total);

  // bóng cây trên cỏ
  const sw = Math.round(8 + 50 * grow);
  for (let x = -sw; x <= sw; x++) for (let y = 0; y < 4; y++) if ((x / sw) ** 2 + ((y - 1) / 3) ** 2 < 1 && (x + y) % 2 === 0) s.set(CX + x + 5, GROUND + y, '#3b7a2a');

  const wood = surface(W, H);
  const crowns = [];
  const flowers = [];
  const tips = [];
  BRANCHES.forEach((b, i) => {
    const p = clamp(topics[i]);
    const [sx, sy] = trunkAt(b.from * 0.86);
    const reach = grow * (0.35 + 0.65 * p);
    if (p <= 0 || total < 0.12) return;
    const mid = [sx + b.bend[0] * reach, sy + b.bend[1] * reach];
    const tip = [sx + b.end[0] * reach, sy + b.end[1] * reach];
    tips.push({ i, x: tip[0], y: tip[1], r: (7 + 17 * p) * grow });
    limb(wood, [[sx, sy], mid, tip], Math.max(2, girth * 0.55 * (0.5 + p / 2)), 1.4, BARK);
    const twig = [mid[0] + b.end[0] * 0.3 * reach, mid[1] - 14 * reach];
    limb(wood, [mid, twig], Math.max(1.4, girth * 0.24), 1, BARK);
    const size = (7 + 17 * p) * grow;
    crowns.push({ x: tip[0], y: tip[1], r: size, seed: b.seed, d: 0, p, y0: tip[1] });
    crowns.push({ x: twig[0], y: twig[1], r: size * 0.72, seed: b.seed + 1, d: 0.3, p });
    crowns.push({ x: mid[0] - b.end[0] * 0.08, y: mid[1] - 6 * reach, r: size * 0.8, seed: b.seed + 2, d: 0.9, p });
    // chùm phụ hai bên đầu cành để tán dày và có lớp lang
    const out = Math.sign(b.end[0]) || 1;
    crowns.push({ x: tip[0] + out * size * 0.62, y: tip[1] + size * 0.5, r: size * 0.58, seed: b.seed + 3, d: 0.5, p });
    crowns.push({ x: tip[0] - out * size * 0.55, y: tip[1] - size * 0.55, r: size * 0.66, seed: b.seed + 4, d: 0, p });
    if (i < 4) crowns.push({ x: (tip[0] + sx) / 2, y: tip[1] - size * 0.2, r: size * 0.7, seed: b.seed + 5, d: 0.6, p });
    if (bloom[i]) for (let k = 0; k < 7; k++) {
      const a = hash(k, i, 17) * 6.283, d = Math.sqrt(hash(k, i, 19)) * size * 0.8;
      flowers.push([Math.round(tip[0] + Math.cos(a) * d), Math.round(tip[1] + Math.sin(a) * d * 0.8), k + i * 7]);
    }
  });
  const trunk = [0, 0.25, 0.5, 0.75, 1].map((t) => trunkAt(t * 0.86));
  limb(wood, trunk, girth, Math.max(1.5, girth * 0.42), BARK);
  if (total > 0.3) for (const side of [-1, 1]) limb(wood, [[CX, base - girth * 0.8], [CX + side * girth * 0.55, base - 2], [CX + side * girth * 0.95, base]], girth * 0.5, 2, BARK); // gốc xòe
  wood.outline('#33190d');

  // lớp tán phía sau, rồi thân cành, rồi lớp tán phía trước
  const back = crowns.filter((c) => c.d >= 0.9);
  if (total > 0.55) back.push({ x: CX, y: base - height * 0.98, r: 24 * grow, seed: 71, d: 1.1 });
  back.forEach((c) => clump(s, c.x, c.y, c.r, c.seed, c.d));
  wood.onto(s);
  crowns.filter((c) => c.d < 0.9).sort((a, b) => a.y - b.y).forEach((c) => clump(s, c.x, c.y, c.r, c.seed, c.d));

  if (total < 0.12) { // cây mầm: thân xanh và hai lá
    const top = trunkAt(0.86);
    for (const side of [-1, 1]) leafShape(s, top[0], top[1], side, 5 + total * 50);
  } else if (total < 0.3) {
    const top = trunkAt(0.86);
    clump(s, top[0], top[1] - 4, 5 + total * 22, 91);
    for (const side of [-1, 1]) leafShape(s, top[0] + side * 2, top[1] + height * 0.25, side, 8);
  }
  flowers.forEach(([x, y, k]) => blossom(s, x, y, k));
  return { tips, crowns };
}

// ---------- cây mầm: thân non uốn cong, lá lệch nhau, còn dính vỏ hạt ----------
const STEM = ['#3f6b25', '#558a2e', '#6fa838', '#92c64a', '#b5dd66'];
const bezier = (a, b, c, d, n = 14) => Array.from({ length: n + 1 }, (_, i) => {
  const t = i / n, u = 1 - t;
  return [0, 1].map((k) => u * u * u * a[k] + 3 * u * u * t * b[k] + 3 * u * t * t * c[k] + t * t * t * d[k]);
});

// lá mọc theo một gân cong: hướng angle, rũ dần về phía ngọn
function blade(s, x, y, angle, len, width, droop) {
  const t = surface(W, H);
  const vein = [];
  let px = x, py = y;
  const steps = Math.ceil(len * 2);
  for (let i = 0; i <= steps; i++) {
    const k = i / steps;
    const a = angle + droop * k * k;
    const nx = -Math.sin(a), ny = Math.cos(a);
    const wide = width * Math.pow(Math.sin(Math.PI * Math.min(1, k * 0.92 + 0.04)), 0.8) * (1 - k * 0.25);
    for (let d = -wide; d <= wide; d += 0.5) {
      const qx = Math.round(px + nx * d), qy = Math.round(py + ny * d);
      const upper = ny * d < 0; // nửa phía trên hứng sáng
      t.set(qx, qy, LEAF[upper ? (Math.abs(d) > wide * 0.55 ? 5 : 4) : (Math.abs(d) > wide * 0.55 ? 2 : 3)]);
    }
    if (k > 0.05 && k < 0.8) vein.push([Math.round(px), Math.round(py)]);
    px += Math.cos(a) * 0.5; py += Math.sin(a) * 0.5;
  }
  for (const [vx, vy] of vein) t.set(vx, vy, LEAF[2]);
  t.outline(LEAF[0]);
  t.onto(s);
}

function sprout(s, total, roots) {
  const k = clamp(total / 0.12);
  const h = 11 + 11 * k;
  const base = GROUND;
  const root = surface(W, H);
  const deep = 12 + 16 * Math.max(roots, 0.12);
  limb(root, bezier([CX, base + 2], [CX - 3, base + deep * 0.35], [CX + 5, base + deep * 0.6], [CX + 1, base + deep]), 2.6, 1, ROOT);
  limb(root, bezier([CX, base + 5], [CX - 4, base + 6], [CX - 7, base + 11], [CX - 12, base + 11]), 1.6, 1, ROOT);
  limb(root, bezier([CX + 2, base + deep * 0.55], [CX + 7, base + deep * 0.55], [CX + 8, base + deep * 0.8], [CX + 12, base + deep * 0.8]), 1.4, 1, ROOT);
  root.outline("#4a2a17");
  root.onto(s);
  for (let x = -9; x <= 11; x++) if ((x + GROUND) % 2 === 0) s.set(CX + x + 3, GROUND + 1, '#3b7a2a');
  // thân chui lên từ đất, cong chữ S và ngả nhẹ về phía sáng
  const top = [CX - 2, base - h];
  const stem = surface(W, H);
  limb(stem, bezier([CX, base + 3], [CX + 6, base - h * 0.3], [CX - 1, base - h * 0.62], top), 3.4, 1.8, STEM);
  stem.outline(LEAF[0]);
  stem.onto(s);
  blade(s, top[0] - 1, top[1], Math.PI + 0.5, 11 + 5 * k, 3.2 + k, -0.95);
  blade(s, top[0] + 1, top[1] + 1, -0.75, 8 + 4 * k, 2.6 + k, 1.35);
  blade(s, top[0], top[1], -1.75, 3 + 4 * k, 1.2 + k * 0.6, 0.5); // lá non đang hé
  // vỏ hạt nứt nằm lại trên mặt đất
  for (const [dx, dy, c] of [[-8, 0, '#9a6b33'], [-7, -1, '#cf9f55'], [-6, -1, '#f0cf8a'], [-5, -1, '#cf9f55'], [-7, 0, '#cf9f55'], [-6, 0, '#9a6b33'], [-4, 0, '#9a6b33']]) s.set(CX + dx, GROUND + dy, c);
  // ít đất bị đội lên quanh gốc
  for (const [dx, dy] of [[-3, 0], [-2, 0], [-2, -1], [3, 0], [4, 0], [2, 0]]) s.set(CX + dx, GROUND + dy, dy ? '#b07a48' : '#8a5a34');
}

function leafShape(s, x, y, side, len) {
  const t = surface(W, H);
  for (let i = 0; i <= len; i++) {
    const wide = Math.sin((i / len) * Math.PI) * len * 0.3;
    const cy = y - i * 0.45;
    for (let d = -wide; d <= wide; d++) t.set(Math.round(x + side * i), Math.round(cy + d), d < 0 ? LEAF[4] : LEAF[3]);
    t.set(Math.round(x + side * i), Math.round(cy), LEAF[5]);
  }
  t.outline(LEAF[1]);
  t.onto(s);
}

function rootSystem(s, amount, girth, total) {
  const t = surface(W, H);
  const depth = 8 + 44 * amount, spread = 10 + 62 * amount;
  const paths = [[0, 1, 1], [-0.75, 0.6, 0.85], [0.8, 0.55, 0.85], [-1, 0.22, 0.6], [1, 0.25, 0.6], [-0.3, 0.85, 0.6], [0.38, 0.8, 0.55]];
  const count = 1 + Math.round(amount * 6);
  paths.slice(0, count).forEach(([dx, dy, w], i) => {
    const pts = [[CX + dx * girth * 0.3, GROUND + 3]];
    for (let k = 1; k <= 4; k++) pts.push([CX + dx * spread * (k / 4) + (hash(i, k, 29) - 0.5) * 9, GROUND + 3 + dy * depth * (k / 4) + (hash(i, k, 31) - 0.5) * 5]);
    limb(t, pts, Math.max(1.6, girth * 0.42 * w), 1, ROOT);
    if (amount > 0.35) for (const k of [2, 3]) {
      const [x, y] = pts[k];
      limb(t, [[x, y], [x + (dx >= 0 ? 7 : -7), y + 6], [x + (dx >= 0 ? 10 : -10), y + 13 * amount]], 1.6, 1, ROOT);
    }
  });
  t.outline('#4a2a17');
  t.onto(s);
}

function seedOnly(s, roots) {
  for (let y = -5; y <= 5; y++) for (let x = -4; x <= 4; x++) {
    if ((x / 4) ** 2 + (y / 5.4) ** 2 <= 1) s.set(CX + x, GROUND + 9 + y, x + y < -2 ? '#f0cf8a' : x + y < 3 ? '#cf9f55' : '#9a6b33');
  }
  for (let x = -13; x <= 13; x++) { // ụ đất mới lấp
    const h = Math.round(4 * Math.cos((x / 13) * 1.5708));
    for (let y = 0; y < h; y++) s.set(CX + x, GROUND - y, y === h - 1 ? '#b07a48' : '#8a5a34');
  }
  if (roots > 0.1) rootSystem(s, roots * 0.3, 3, 0);
}

// ---------- sáu loài, sáu khung cảnh ----------
const DARK_BARK = ['#2a1a14', '#3a261c', '#4e3426', '#684732', '#82603f'];
const WARM_BARK = ['#4a2a17', '#5f371d', '#7a4a27', '#976034', '#b47c45'];
export const SPECIES = [
  { id: 'dao', ten: 'Đào', canh: 'Sáng xuân', sky: ['#6cb4e8', '#8cc8ef', '#aeddf5', '#d6eef8', '#fbe4ec'], far: ['#c9c4e0', '#b7b1d4', '#a79fc6'], mid: ['#a9d79a', '#93c685', '#83b777'], near: ['#8fd05a', '#76bb47', '#66a93e'],
    soil: ['#8a5a34', '#774a2b', '#633c23'], grass: ['#8ed04f', '#63ab3b', '#417f2c'], leaf: GREEN, bark: WARM_BARK, bloom: ['#ffd6e4', '#ffc0d6', '#ef8fb4'], fall: ['#ffd6e4', '#ffc0d6', '#ef8fb4'] },
  { id: 'lieu', ten: 'Liễu bên hồ', canh: 'Trưa hè', sky: ['#2f9fe0', '#4db4ea', '#74c9f0', '#a5ddf3', '#d5f1f4'], far: ['#8fd0cf', '#7ac0c2', '#69b0b6'], mid: ['#6fc09a', '#57ad88', '#4a9d7b'], near: ['#62bd6c', '#4aa858', '#3c944c'],
    soil: ['#7d5a3c', '#6b4a31', '#583c28'], grass: ['#9ad85c', '#68b445', '#43862f'], leaf: ['#1f5a3a', '#2f7a44', '#4c9a48', '#74b84c', '#a2d457', '#d2ec73'], bark: WARM_BARK, bloom: ['#fffbe0', '#fff0a0', '#e8c84a'], fall: ['#a2d457', '#d2ec73', '#74b84c'] },
  { id: 'phong', ten: 'Phong', canh: 'Chiều thu', sky: ['#6a6fb0', '#a67fae', '#de8f8c', '#f6ae6c', '#fdd68a'], far: ['#b98590', '#a87283', '#976377'], mid: ['#c07a52', '#ab6644', '#9a593c'], near: ['#c79a3e', '#b08431', '#9b7229'],
    soil: ['#7a4a2c', '#683c24', '#54301d'], grass: ['#e0b348', '#bd8c33', '#936a27'], leaf: ['#6e1f18', '#9c2f1c', '#c4481f', '#e56a22', '#f7942c', '#ffc247'], bark: DARK_BARK, bloom: ['#fff2a8', '#ffd84a', '#d9a01c'], fall: ['#e56a22', '#c4481f', '#ffc247'] },
  { id: 'tung', ten: 'Tùng trên núi', canh: 'Mùa đông', sky: ['#5b7fae', '#7b9cc4', '#a0bbd8', '#c7d9e9', '#e8f0f6'], far: ['#ffffff', '#dbe6f1', '#a9bcd4'], mid: ['#f4f8fc', '#c3d3e6', '#8fa6c3'], near: ['#ffffff', '#e1ebf5', '#c2d2e4'],
    soil: ['#6d5a52', '#5b4a44', '#493b37'], grass: ['#ffffff', '#e6eff8', '#c5d6e8'], leaf: ['#0f2f2c', '#17433a', '#215a46', '#2f7354', '#458c62', '#6aa877'], bark: DARK_BARK, bloom: ['#ff8a7a', '#e8433a', '#a8221f'], fall: ['#ffffff', '#e6eff8', '#d0dfee'] },
  { id: 'da', ten: 'Đa cổ thụ', canh: 'Đêm trăng', night: true, sky: ['#0d1236', '#161d4a', '#222c62', '#34407a', '#4d5890'], far: ['#3a4478', '#2f3866', '#272f58'], mid: ['#263e5c', '#1f334d', '#1a2b42'], near: ['#23483f', '#1d3b35', '#18312d'],
    soil: ['#4a3430', '#3d2b29', '#312221'], grass: ['#4f8a55', '#386842', '#264a32'], leaf: ['#0c2a22', '#143c2c', '#1e5236', '#2c6a40', '#40844a', '#62a258'], bark: ['#33231f', '#48322a', '#614536', '#7c5b45', '#997558'], bloom: ['#ffe9a0', '#ffc24a', '#e07a24'], fall: ['#fff3a0', '#d8ff8a', '#ffe066'] },
  { id: 'hanh', ten: 'Ngân hạnh', canh: 'Hoàng hôn', sky: ['#4b4a8a', '#8a679c', '#d57f8c', '#f4a873', '#ffd99a'], far: ['#a87f9e', '#946d90', '#825d82'], mid: ['#8f6a72', '#7d5a63', '#6d4d57'], near: ['#a98a3c', '#937530', '#7f6327'],
    soil: ['#73482e', '#623b25', '#502f1d'], grass: ['#f2cd4a', '#cfa52e', '#a27f22'], leaf: ['#7a5a0c', '#a47d10', '#cfa214', '#ecc31f', '#ffdc3d', '#fff08a'], bark: DARK_BARK, bloom: ['#ffffff', '#ffe9f0', '#f3b9cc'], fall: ['#ffdc3d', '#ecc31f', '#fff08a'] },
];
export const speciesOf = (level) => SPECIES[Math.max(0, Math.min(5, level - 1))];

// buổi vẽ sẵn của từng loài: 0 ngày, 1 chiều, 2 đêm
const BUOI_GOC = { dao: 0, lieu: 0, phong: 1, tung: 0, da: 2, hanh: 1 };

function backdrop(sp, buoi) {
  const goc = BUOI_GOC[sp.id];
  const doi = buoi !== goc;
  const s = surface();
  gradient(s, doi ? TROI_BUOI[buoi] : sp.sky, GROUND);
  if (doi) thienThe(s, buoi, buoi === 1 ? 38 : 180, buoi === 1 ? 92 : 34, 100);
  else if (sp.night) {
    for (let i = 0; i < 70; i++) s.set(Math.floor(hash(i, 1, 61) * W), Math.floor(hash(i, 2, 61) * 100), hash(i, 3, 61) > 0.8 ? '#ffffff' : '#a9b4e8');
    for (let y = -14; y <= 14; y++) for (let x = -14; x <= 14; x++) if (x * x + y * y <= 190) s.set(180 + x, 34 + y, (x + 4) ** 2 + (y + 3) ** 2 < 14 || (x - 5) ** 2 + (y - 5) ** 2 < 9 ? '#e6d9a0' : '#fdf3c4');
  }
  if (!doi && sp.id === 'phong') for (let y = -13; y <= 13; y++) for (let x = -13; x <= 13; x++) if (x * x + y * y <= 165) s.set(38 + x, 92 + y, y < -5 ? '#fff0b0' : '#ffd766');
  const troi = doi ? s.data.slice() : null;
  if (sp.id === 'tung') { // núi tuyết nhọn
    for (const [cx, top, half] of [[46, 52, 62], [172, 66, 58], [112, 92, 50]]) for (let y = top; y < GROUND; y++) {
      const half2 = ((y - top) / (GROUND - top)) * half * 1.5;
      for (let x = Math.floor(cx - half2); x <= cx + half2; x++) s.set(x, y, y - top < 16 + hash(x, 1, 67) * 9 ? (x < cx ? '#ffffff' : '#d5e2f0') : x < cx ? '#8fa6c3' : '#6f87a8');
    }
  } else ridge(s, 116, 16, 27, 1.2, sp.far, GROUND);
  ridge(s, 137, 9, 33, 4.1, sp.mid, GROUND);
  ridge(s, 152, 5, 19, 2.3, sp.near, GROUND);
  for (let y = GROUND; y < H; y++) for (let x = 0; x < W; x++) {
    const d = y - GROUND;
    let c = sp.soil[d < 14 + dither(x, y) * 5 ? 0 : d < 32 + dither(x, y) * 7 ? 1 : 2];
    const n = hash(x, y, 7);
    if (n < 0.035) c = sp.soil[2]; else if (n > 0.975) c = sp.soil[0];
    s.set(x, y, c);
  }
  for (let i = 0; i < 24; i++) {
    const x = Math.floor(hash(i, 1, 3) * W), y = GROUND + 10 + Math.floor(hash(i, 2, 3) * (H - GROUND - 14)), r = 1 + Math.floor(hash(i, 3, 3) * 3);
    for (let dy = -r; dy <= r; dy++) for (let dx = -r - 1; dx <= r + 1; dx++) if ((dx / (r + 1)) ** 2 + (dy / r) ** 2 <= 1) s.set(x + dx, y + dy, dy < 0 ? '#9d8b7c' : dy > 0 ? '#5f4f44' : '#7f6e60');
  }
  for (let x = 0; x < W; x++) {
    const depth = 3 + Math.floor(hash(x, 0, 11) * 3);
    for (let d = -1; d < depth; d++) s.set(x, GROUND + d, sp.grass[d < 1 ? 0 : d < 3 ? 1 : 2]);
    if (hash(x, 5, 11) > 0.72 && sp.id !== 'tung') for (let d = 2; d < 3 + hash(x, 6, 11) * 3; d++) s.set(x, GROUND - d + 1, sp.grass[d > 3 ? 0 : 1]);
  }
  if (sp.id === 'lieu') { // hồ nước ở bên phải
    for (let y = GROUND - 1; y < GROUND + 20; y++) for (let x = 150; x < W; x++) {
      const edge = 150 + ((y - GROUND) / 20) ** 2 * 26;
      if (x > edge) s.set(x, y, y < GROUND + 2 ? '#bfeaf2' : y < GROUND + 9 + dither(x, y) * 4 ? '#4fb3cf' : '#2f8cb0');
    }
  }
  nhuom(s, goc, buoi, troi);
  return s.canvas();
}

// Tùng: thân hơi nghiêng, mỗi chủ đề một tầng tán dẹt.
const TIERS = [[0.34, -1, 46], [0.46, 1, 44], [0.62, -1, 36], [0.74, 1, 32], [0.93, 0, 22]];
function pine(s, topics, roots, bloom) {
  const total = topics.reduce((a, b) => a + b, 0) / topics.length;
  const grow = Math.pow(total, 0.7);
  const height = 16 + 86 * grow, girth = 3 + 11 * total;
  const at = (t) => [CX + Math.sin(t * 3.2) * 7 * grow, GROUND + 1 - height * t];
  rootSystem(s, Math.max(roots, 0.05), girth, total);
  const wood = surface();
  limb(wood, [0, 0.25, 0.5, 0.75, 1].map(at), girth, 1.5, BARK);
  const tips = [];
  const pads = [];
  TIERS.forEach(([high, side, reach], i) => {
    const p = clamp(topics[i] || 0);
    if (p <= 0) return;
    const [x, y] = at(high);
    const len = reach * grow * (0.35 + 0.65 * p) * Math.abs(side);
    const tip = [x + side * len, y - 3];
    if (side) limb(wood, [[x, y + 4], [x + side * len * 0.5, y - 1], tip], Math.max(1.6, girth * 0.4), 1, BARK);
    const size = (6 + 13 * p) * grow + 3;
    pads.push([tip[0], tip[1] - 2, size, i], [x + side * len * 0.5, y - 5, size * 0.7, i + 9]);
    if (!side) pads.push([x, y - 2, size, i + 5], [x - 7 * grow, y + 5, size * 0.8, i + 6], [x + 7 * grow, y + 5, size * 0.8, i + 7]);
    tips.push({ i, x: tip[0], y: tip[1] - 2, r: size });
  });
  wood.outline('#1c100c');
  wood.onto(s);
  for (const [x, y, r, seed] of pads) {
    const t = surface();
    for (let dy = -Math.ceil(r * 0.55); dy <= 3; dy++) for (let dx = -Math.ceil(r * 1.35); dx <= r * 1.35; dx++) {
      const e = (dx / (r * 1.3)) ** 2 + (dy / (dy < 0 ? r * 0.55 : 3)) ** 2;
      const px = Math.round(x + dx), py = Math.round(y + dy);
      if (e > 1 + (hash(px, py, seed) - 0.5) * 0.5) continue;
      let tone = 2.4 - dx / r - (dy / r) * 2.6 + (hash(px, py >> 1, seed) - 0.5) * 2.4;
      t.set(px, py, dy < -r * 0.34 + hash(px, 2, seed) * 2.5 ? (dx < 0 ? '#ffffff' : '#d5e2f0') : LEAF[Math.max(0, Math.min(5, Math.round(tone)))]);
    }
    t.outline(LEAF[0]);
    t.onto(s);
  }
  tips.forEach(({ i, x, y, r }) => { if (bloom[i]) for (let k = 0; k < 6; k++) blossom(s, Math.round(x + (hash(k, i, 71) - 0.5) * r * 1.6), Math.round(y - hash(k, i, 73) * r * 0.3), k + i * 7); });
  return { tips, crowns: tips };
}

function plant(sp, topics, roots, bloom, buoi) {
  const s = surface();
  const total = topics.reduce((a, b) => a + b, 0) / topics.length;
  LEAF = sp.leaf; BARK = sp.bark; BLOOM = sp.bloom;
  const lanterns = [];
  let parts;
  if (sp.id === 'tung' && total >= 0.12) parts = pine(s, topics, roots, bloom);
  else if (sp.id === 'lieu' && total >= 0.12) {
    parts = tree(s, topics, roots, []);
    for (const c of parts.crowns) { // cành rủ
      for (let k = -2; k <= 2; k++) {
        let x = Math.round(c.x + k * c.r * 0.42);
        const top = Math.round(c.y + c.r * 0.4), len = Math.min(GROUND - 8 - top, c.r * (1.1 + hash(k + 3, c.x | 0, 83)) * 1.4);
        for (let j = 0; j < len; j++) {
          if (j % 9 === 8) x += k < 0 ? -1 : k > 0 ? 1 : 0;
          s.set(x, top + j, LEAF[2]);
          if (j % 4 < 2) s.set(x + (j % 8 < 4 ? 1 : -1), top + j, LEAF[j > len * 0.6 ? 4 : 3]);
        }
      }
    }
    parts.tips.forEach(({ i, x, y, r }) => { if (bloom[i]) for (let k = 0; k < 5; k++) blossom(s, Math.round(x + (hash(k, i, 17) - 0.5) * r * 1.8), Math.round(y + hash(k, i, 19) * r), k + i * 7); });
  } else {
    parts = tree(s, topics, roots, sp.night ? [] : bloom);
    if (sp.night && parts) {
      for (const c of parts.crowns.filter((_, n) => n % 3 === 0)) { // rễ phụ buông xuống
        const x = Math.round(c.x + (hash(c.x | 0, 1, 89) - 0.5) * c.r);
        const end = total > 0.75 && Math.abs(x - CX) > 24 && hash(x, 2, 89) > 0.5 ? GROUND : Math.min(GROUND - 6, c.y + c.r * 2.4);
        for (let y = Math.round(c.y + c.r * 0.6); y < end; y++) { s.set(x + Math.round(Math.sin(y / 7) * 0.8), y, BARK[y % 3 === 0 ? 3 : 2]); if (end === GROUND) s.set(x + 1 + Math.round(Math.sin(y / 7) * 0.8), y, BARK[1]); }
      }
      parts.tips.forEach(({ i, x, y, r }) => { if (bloom[i]) lanterns.push([Math.round(x), Math.round(Math.min(GROUND - 16, y + r * 0.8))]); });
    }
  }
  if (sp.id === 'phong' && total >= 0.45) for (let i = 0; i < 40; i++) s.set(CX - 60 + Math.floor(hash(i, 8, 97) * 120), GROUND - 1 + (i % 3), sp.fall[i % 3]);
  LEAF = GREEN;
  nhuom(s, BUOI_GOC[sp.id], buoi);
  return { image: s.canvas(), tips: parts?.tips || [], lanterns, total };
}

export const stageName = (t, full) => (full ? 'Ra hoa' : t < 0.015 ? 'Hạt giống' : t < 0.12 ? 'Mầm' : t < 0.45 ? 'Cây non' : t < 0.9 ? 'Đang lớn' : 'Trưởng thành');
export const stageIndex = (t, full) => (full ? 5 : t < 0.015 ? 0 : t < 0.12 ? 1 : t < 0.45 ? 2 : t < 0.9 ? 3 : 4);

const SQUIRREL = [['......oo.', '.....oooo', '.oo..oo..', 'okoo.oo..', 'oooooo...', '.ooooo...', '..o..o...'], ['......oo.', '.....oooo', '.oo..oo..', 'okoo.oo..', 'oooooo...', '.ooooo...', '.o....o..']];
const CRANE = [['....w.......', '...ww.......', 'r.wwwww.....', '.wwwwwwwwkk.', '....www.....', '............'], ['............', '............', 'r.wwwww.....', '.wwwwwwwwkk.', '...wwww.....', '....ww......']];
const HINT = ['Chạm cho hạt nảy lên', 'Chạm để tưới nước', 'Chạm để rung cây', 'Chạm cành để xem chủ đề, chạm cỏ để gọi chim'];
const SPECIAL = { dao: 'Chạm trời để tung hoa đào', lieu: 'Chạm mặt hồ để cho cá ăn', phong: 'Chạm cỏ để gọi sóc', tung: 'Chạm trời để gọi hạc', da: 'Chạm thân cây để thắp, tắt đèn', hanh: 'Chạm trời để trút lá vàng' };

export const hintFor = (level, stage) => (stage >= 4 ? `${SPECIAL[speciesOf(level).id]} · chạm cành để xem chủ đề` : HINT[stage]);

// topics: tiến độ 0..1 mỗi cành; bloom: cành đã qua kiểm tra; names: tên để hiện khi chạm
export function treeScene(level, topics, roots, bloom = [], names = [], muon) {
  const sp = speciesOf(level);
  const buoi = muon ?? BUOI_GOC[sp.id];
  const dem = buoi === 2;
  const made = plant(sp, topics, roots, bloom, buoi);
  const total = made.total;
  const stage = stageIndex(total, topics.length > 0 && topics.every((_, i) => bloom[i]));
  const fall = (x, y, extra = {}) => ({ x, y, vx: (Math.random() - 0.5) * 16, vy: 8 + Math.random() * 12, wave: 9, life: 9, floor: GROUND + 2, color: sp.fall[Math.floor(Math.random() * 3)], ...extra });
  const crown = () => made.tips[Math.floor(Math.random() * made.tips.length)] || { x: CX, y: 90, r: 20 };
  let squirrel = -40, crane = -40, fish = 0, fishX = 185, lit = true;
  const flutter = ['#ffb7d0', '#fff27a', '#9fd8ff'];
  return {
    back: backdrop(sp, buoi),
    layer: made.image,
    ground: GROUND,
    sway: stage === 0 ? 0 : sp.id === 'lieu' ? 2.4 : 1.2,
    clouds: dem ? [] : [0, 1, 2].map((i) => ({ image: cloudSprite([1, 0.75, 0.55][i], buoi !== BUOI_GOC[sp.id] ? MAY_BUOI[buoi].slice(0, 3) : undefined), x: i * 96, y: [6, 0, 46][i], speed: [3, 2, 4.5][i] })),
    ambient(t, dt, fx) {
      // mùa nào rơi thứ nấy; cây càng lớn càng nhiều
      if (sp.id === 'tung') { if (Math.random() < dt * 9) fx.emit(1, () => ({ x: Math.random() * W, y: -2, vx: 2, vy: 14 + Math.random() * 10, wave: 7, life: 14, floor: GROUND + 1, color: '#ffffff', w: 1, h: 1 })); }
      else if (stage >= 2 && !sp.night && Math.random() < dt * (stage - 1) * 0.55) { const c = crown(); fx.emit(1, () => fall(c.x + (Math.random() - 0.5) * c.r * 2, c.y)); }
    },
    under(g, t) {
      if (dem) for (let i = 0; i < 9; i++) { // sao nhấp nháy
        if (Math.sin(t * 2 + i * 2.1) > 0.6) { g.fillStyle = '#ffffff'; const x = Math.floor(hash(i, 5, 61) * W), y = Math.floor(hash(i, 6, 61) * 90); g.fillRect(x - 1, y, 3, 1); g.fillRect(x, y - 1, 1, 3); }
      }
      if (sp.id === 'lieu') { // gợn nước
        g.fillStyle = '#bfeaf2';
        for (let i = 0; i < 6; i++) g.fillRect(178 + ((i * 17 + t * 6) % 40), GROUND + 4 + i * 2.4, 5, 1);
      }
    },
    over(g, t) {
      for (const [x, y] of made.lanterns) { // đèn lồng đung đưa
        const dx = Math.round(Math.sin(t * 1.7 + x) * 1.4);
        if (lit) { g.fillStyle = 'rgba(255,190,70,.22)'; g.fillRect(x + dx - 6, y - 2, 13, 14); g.fillRect(x + dx - 4, y - 4, 9, 18); }
        g.fillStyle = '#5a2a16'; g.fillRect(x + dx, y - 5, 1, 6); g.fillRect(x + dx - 2, y + 1, 5, 1); g.fillRect(x + dx - 2, y + 9, 5, 1);
        g.fillStyle = lit ? '#ffb13c' : '#8a4a32'; g.fillRect(x + dx - 3, y + 2, 7, 7);
        g.fillStyle = lit ? '#fff0a8' : '#a96a4a'; g.fillRect(x + dx - 1, y + 3, 2, 4);
      }
      if (stage >= 2 && sp.id !== 'tung' && !dem) for (let i = 0; i < stage - 1 && i < 3; i++) {
        const x = 110 + Math.sin(t * (0.4 + i * 0.13) + i * 2) * (60 + i * 12), y = 120 + Math.sin(t * 1.3 + i * 3) * 22 - i * 10;
        sprite(g, BUTTERFLY[Math.floor(t * 7 + i) % 2], { a: flutter[i], k: '#3b2416' }, x, y);
      }
      if (dem && stage >= 2) for (let i = 0; i < stage * 4; i++) { // đom đóm
        if (Math.sin(t * 2.4 + i * 1.7) < -0.2) continue;
        const x = 110 + Math.sin(t * 0.3 + i * 2.4) * (30 + i * 4), y = 130 + Math.sin(t * 0.55 + i) * 30;
        g.fillStyle = 'rgba(220,255,130,.35)'; g.fillRect(x - 1, y - 1, 3, 3); g.fillStyle = '#f4ffb0'; g.fillRect(x, y, 1, 1);
      }
      if (stage >= 3) { // một đôi chim bay ngang
        const x = ((t * 16) % 340) - 40;
        for (let i = 0; i < (stage >= 4 ? 2 : 1); i++) sprite(g, BIRD[Math.floor(t * 6 + i) % 2], { b: ['#4a90d9', '#e8573f'][i], w: '#2c5f96', k: '#1c2a3a', y: '#ffb02e' }, x - i * 18, 38 + i * 12 + Math.sin(t * 2 + i) * 4);
      }
      if (squirrel > -30) {
        squirrel += 2.4;
        sprite(g, SQUIRREL[Math.floor(t * 9) % 2], { o: '#b4622c', k: '#2a170c' }, squirrel, GROUND - 7, true);
        if (squirrel > W) squirrel = -40;
      }
      if (crane > -30) {
        crane += 1.8;
        sprite(g, CRANE[Math.floor(t * 4) % 2], { w: '#ffffff', k: '#26323f', r: '#e8433a' }, crane, 44 + Math.sin(t * 2) * 5, true);
        if (crane > W) crane = -40;
      }
      if (fish > 0) {
        fish = Math.max(0, fish - 0.035);
        const up = Math.sin(fish * Math.PI) * 22;
        sprite(g, ['..ooo...o', 'okooooooo', '..ooo...o'], { o: '#f2902c', k: '#2a170c' }, fishX - 4, GROUND + 4 - up);
      }
    },
    tap(x, y, fx) {
      if (stage === 0) { fx.hop(); return 'Hạt đang chờ được học. Làm đúng vài câu là nảy mầm.'; }
      if (stage === 1) { fx.emit(16, () => ({ x: CX - 14 + Math.random() * 28, y: 108 + Math.random() * 16, vx: 0, vy: 40, g: 90, life: 1.4, floor: GROUND, color: '#5ab4f0', w: 1, h: 3 })); fx.hop(); return 'Tưới một ít nước cho mầm.'; }
      if (sp.night && stage >= 4 && Math.abs(x - CX) < 22 && y > 90 && y < GROUND) { lit = !lit; return made.lanterns.length ? (lit ? 'Đèn đã sáng.' : 'Đèn đã tắt.') : 'Qua bài kiểm tra chủ đề để có đèn lồng.'; }
      const hit = stage >= 3 && made.tips.find((c) => Math.hypot(c.x - x, c.y - y) < c.r + 9);
      if (hit) { fx.shake(); fx.emit(10, () => fall(hit.x + (Math.random() - 0.5) * hit.r, hit.y)); return `${names[hit.i] || `Cành ${hit.i + 1}`}: ${Math.round(topics[hit.i] * 100)}%${bloom[hit.i] ? ' · đã nở hoa' : ''}`; }
      if (stage >= 4 && sp.id === 'lieu' && x > 148 && y > GROUND - 10) { fish = 1; fishX = Math.max(165, Math.min(205, x)); fx.emit(8, () => ({ x: fishX + (Math.random() - 0.5) * 8, y: GROUND + 2, vx: (Math.random() - 0.5) * 30, vy: -30, g: 80, life: 0.8, color: '#bfeaf2' })); return 'Cá quẫy lên đớp mồi.'; }
      if (stage >= 4 && sp.id === 'phong' && y > 130) { squirrel = -10; return 'Sóc chạy đi nhặt hạt.'; }
      if (stage >= 4 && sp.id === 'tung' && y < 90) { crane = -12; return 'Hạc bay qua đỉnh núi.'; }
      if (stage >= 4 && sp.id === 'dao' && y < 90) { fx.emit(50, () => fall(Math.random() * W, Math.random() * 50)); return 'Mưa hoa đào.'; }
      if (stage >= 4 && sp.id === 'hanh' && y < 90) { fx.emit(60, () => fall(Math.random() * W, Math.random() * 50)); return 'Mưa lá vàng.'; }
      fx.shake();
      if (!sp.night && sp.id !== 'tung') fx.emit(6 + stage * 3, () => { const c = crown(); return fall(c.x + (Math.random() - 0.5) * c.r * 2, c.y); });
      return `${sp.ten} rung rinh.`;
    },
  };
}
