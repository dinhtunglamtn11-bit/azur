// Bộ máy cảnh pixel: công cụ vẽ từng điểm, hoạt ảnh, hạt bay, chạm vào.
import { get } from './caidat.js';
import { beep } from './am.js';

export const W = 220, H = 220;

export const hash = (x, y, s = 0) => {
  let h = (x * 374761393 + y * 668265263 + s * 1442695041) | 0;
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
};
const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
export const dither = (x, y) => (BAYER[((y & 3) << 2) | (x & 3)] + 0.5) / 16 - 0.5;
// tranh gọi set() hàng triệu lần: mỗi mã màu chỉ đọc một lần rồi nhớ lại
const DA_DOC = new Map();
const rgb = (c) => {
  let v = DA_DOC.get(c);
  if (!v) DA_DOC.set(c, (v = [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16))));
  return v;
};

export function surface(w = W, h = H) {
  const data = new Uint8ClampedArray(w * h * 4);
  return {
    w, h, data,
    set(x, y, c) {
      x |= 0; y |= 0;
      if (x < 0 || y < 0 || x >= w || y >= h) return;
      const i = (y * w + x) * 4;
      const v = typeof c === 'string' ? rgb(c) : c;
      data[i] = v[0]; data[i + 1] = v[1]; data[i + 2] = v[2]; data[i + 3] = 255;
    },
    rect(x, y, rw, rh, c) { for (let j = 0; j < rh; j++) for (let i = 0; i < rw; i++) this.set(x + i, y + j, c); },
    has: (x, y) => x >= 0 && y >= 0 && x < w && y < h && data[(y * w + x) * 4 + 3] > 0,
    onto(target) {
      for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
        const i = (y * w + x) * 4;
        if (data[i + 3] && x < target.w && y < target.h) {
          const j = (y * target.w + x) * 4, d = target.data;
          d[j] = data[i]; d[j + 1] = data[i + 1]; d[j + 2] = data[i + 2]; d[j + 3] = 255;
        }
      }
    },
    // viền tối 1 điểm quanh hình để tách khỏi nền
    outline(color) {
      const edge = [];
      for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
        if (!this.has(x, y) && (this.has(x - 1, y) || this.has(x + 1, y) || this.has(x, y - 1) || this.has(x, y + 1))) edge.push([x, y]);
      }
      for (const [x, y] of edge) this.set(x, y, color);
    },
    canvas() {
      const c = document.createElement('canvas');
      c.width = w; c.height = h;
      c.getContext('2d').putImageData(new ImageData(data, w, h), 0, 0);
      return c;
    },
  };
}

// trời chuyển màu từ trên xuống
export function gradient(s, colors, bottom) {
  for (let y = 0; y < bottom; y++) for (let x = 0; x < s.w; x++) {
    const t = (y / bottom) * (colors.length - 1) + dither(x, y);
    s.set(x, y, colors[Math.max(0, Math.min(colors.length - 1, Math.round(t)))]);
  }
}

export function ridge(s, base, amp, len, seed, colors, bottom) {
  for (let x = 0; x < s.w; x++) {
    const top = Math.round(base - amp * (0.6 * Math.sin(x / len + seed) + 0.4 * Math.sin(x / (len * 0.43) + seed * 2.7)));
    for (let y = top; y < bottom; y++) s.set(x, y, y === top ? colors[0] : y - top < 3 + dither(x, y) * 4 ? colors[1] : colors[2]);
  }
}

export function cloudSprite(k, tones = ['#ffffff', '#eef8fc', '#d5ecf7']) {
  const s = surface(60, 26);
  const puffs = [[0, 0, 11], [-12, 3, 8], [13, 2, 9], [3, -6, 8], [-4, -3, 7]];
  for (let y = -20; y <= 14; y++) for (let x = -26; x <= 28; x++) {
    if (y < 6 * k && puffs.some(([px, py, r]) => (x - px * k) ** 2 + (y - py * k) ** 2 < (r * k) ** 2)) s.set(30 + x, 18 + y, y > 2 * k ? tones[2] : y > -4 * k ? tones[1] : tones[0]);
  }
  return s.canvas();
}

// hình nhỏ vẽ bằng chữ: mỗi ký tự là một màu trong bảng pal, dấu chấm là trong suốt
export function sprite(g, rows, pal, x, y, flip) {
  rows.forEach((row, j) => [...row].forEach((c, i) => {
    if (!pal[c]) return;
    g.fillStyle = pal[c];
    g.fillRect(Math.round(x) + (flip ? row.length - 1 - i : i), Math.round(y) + j, 1, 1);
  }));
}

export const BIRD = [['.........', 'ww.......', '.bbbbkk..', '..bbbbbby', '...bbbb..', '.........'], ['.........', '.........', '.bbbbkk..', 'wwwbbbbby', '.ww.bbb..', '.........']];
export const BUTTERFLY = [['aa.aa', 'aakaa', '.aka.', '..k..'], ['.a.a.', '.aka.', '.aka.', '..k..']];
export const GULL = [['w.....w', '.ww.ww.', '...w...'], ['.......', 'www.www', '...w...']];

export const still = () => get('motion') !== 'bat' || matchMedia('(prefers-reduced-motion:reduce)').matches;

/*
  def: back (canvas nền), layer (canvas vật chính, nền trong), ground (dòng mặt đất),
  sway (độ đung đưa), clouds, under(g,t) vẽ trước vật chính, over(g,t,fx) vẽ sau,
  tap(x,y,fx) trả về câu chú thích.
*/
export function live(canvas, def, say = () => {}) {
  const w = def.w || W, h = def.h || H;
  canvas.width = w; canvas.height = h;
  const g = canvas.getContext('2d');
  g.imageSmoothingEnabled = false;
  const bits = [];
  let shake = 0, hop = 0, visible = true, last = 0, t = 0;
  const fx = {
    emit(n, make) { for (let i = 0; i < n && bits.length < 160; i++) bits.push(make(i)); },
    shake() { shake = 1; },
    hop() { hop = 1; },
    get t() { return t; },
  };
  function paint(dt) {
    g.drawImage(def.back, 0, 0);
    for (const c of def.clouds || []) g.drawImage(c.image, Math.round(((c.x + t * c.speed) % (w + 80)) - 60), c.y);
    def.under?.(g, t, fx);
    const amp = (def.sway || 0) + shake * 3.5;
    const lift = Math.round(Math.abs(Math.sin(hop * 9)) * hop * 8);
    const ground = def.ground;
    if (amp > 0.05 || lift) {
      // đung đưa theo từng dải ngang: càng cao càng lắc nhiều, gốc đứng yên
      for (let y = 0; y < ground; y += 2) {
        const high = (ground - y) / ground;
        const dx = Math.round(Math.sin(t * (shake ? 22 : 1.5) + y / 34) * amp * high);
        g.drawImage(def.layer, 0, y, w, 2, dx, y - lift, w, 2);
      }
      g.drawImage(def.layer, 0, ground, w, h - ground, 0, ground - lift, w, h - ground);
    } else g.drawImage(def.layer, 0, 0);
    def.over?.(g, t, fx);
    for (let i = bits.length - 1; i >= 0; i--) {
      const b = bits[i];
      b.x += (b.vx + (b.wave ? Math.sin(t * 3 + i) * b.wave : 0)) * dt;
      b.y += b.vy * dt;
      b.vy += (b.g || 0) * dt;
      b.life -= dt;
      if (b.life <= 0 || b.y > (b.floor ?? h) || b.x < -6 || b.x > w + 6) { bits.splice(i, 1); continue; }
      g.fillStyle = b.color;
      g.fillRect(Math.round(b.x), Math.round(b.y), b.w || 2, b.h || 2);
    }
    shake = Math.max(0, shake - dt * 1.6);
    hop = Math.max(0, hop - dt * 1.3);
  }
  function loop(now) {
    if (!canvas.isConnected || canvas.live !== loop) return;
    requestAnimationFrame(loop);
    if (!visible || document.hidden || now - last < 50) return;
    const dt = Math.min(0.1, (now - last) / 1000 || 0.05);
    last = now;
    t += dt;
    def.ambient?.(t, dt, fx);
    paint(dt);
  }
  canvas.live = loop;
  canvas.onpointerdown = (e) => {
    const r = canvas.getBoundingClientRect();
    const note = def.tap?.(((e.clientX - r.left) / r.width) * w, ((e.clientY - r.top) / r.height) * h, fx);
    beep([784, 988, 1175]);
    if (note) say(note);
    if (still()) { bits.length = 0; shake = hop = 0; paint(0); }
  };
  paint(0);
  if (!still()) {
    if ('IntersectionObserver' in window) new IntersectionObserver(([e]) => { visible = e.isIntersecting; }).observe(canvas);
    requestAnimationFrame(loop);
  }
}

// tên chặng của vườn HSKK: để ở đây thì màn HSKK hiện được ngay mà chưa cần nạp vuon.js
export const vuonName = (p) => (p < 0.015 ? 'Đất mới' : p < 0.2 ? 'Nảy mầm' : p < 0.45 ? 'Vươn cành' : p < 0.8 ? 'Hé nở' : 'Nở rộ');
