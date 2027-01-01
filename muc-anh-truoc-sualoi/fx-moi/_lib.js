// Đồ dùng chung cho 30 hiệu ứng mới. Vẽ bằng pixelfx core; mọi hạt tính thẳng từ thời gian t (không giữ trạng thái).
// Gốc (0,0) là dưới chân người dùng chiêu, y âm là lên trên, x dương là phía đang quay mặt.
import { hex, burst, fly, clamp, TAU, WHITE } from '../pixelfx/core/index.js';

export { clamp, TAU, WHITE, burst, fly };
export const pal = (...c) => c.map(hex);
/** 0..1 trong đoạn [a, a + d] */
export const k01 = (t, a, d) => clamp((t - a) / d);
export const ra = (k) => 1 - (1 - k) ** 3;
export const trong = (t, a, d) => t >= a && t < a + d;

/** Vòng sóng lan ra, mảnh dần. C: [tối, giữa, sáng] */
export function song(p, t, t0, dur, x, y, r0, r1, C, { sy = 1, th = 5 } = {}) {
  if (!trong(t, t0, dur)) return;
  const k = (t - t0) / dur, r = r0 + (r1 - r0) * ra(k), w = Math.max(1, th * (1 - k)), a = 1 - k * k;
  for (let i = 0, n = Math.ceil(r * TAU * 1.3); i < n; i++) {
    const g = (i / n) * TAU, ca = Math.cos(g), sa = Math.sin(g);
    for (let o = -w / 2; o <= w / 2; o += 0.7) p.dot(x + ca * (r + o), y + sa * (r + o) * sy, o > w * 0.1 ? C[2] : o > -w * 0.2 ? C[1] : C[0], a);
  }
  p.glow(x, y, r * 0.9, C[1], 0.25 * a);
}

/** Tia lửa văng ra có đuôi. */
export function tia(p, t, t0, x, y, C, { n = 20, seed = 1, v = [60, 160], a = -Math.PI / 2, mo = TAU, g = 220, song: L = 0.55, duoi = 0.035, drag = 2 } = {}) {
  const s = t - t0;
  if (s < 0) return;
  burst(n, seed, (R) => {
    const life = L * R.range(0.55, 1.2);
    if (s >= life) return;
    const goc = a + R.range(-mo / 2, mo / 2), sp = R.range(v[0], v[1]), vx = Math.cos(goc) * sp, vy = Math.sin(goc) * sp;
    const [x1, y1] = fly(x, y, vx, vy, s, g, drag), [x0, y0] = fly(x, y, vx, vy, Math.max(0, s - duoi), g, drag), k = 1 - s / life;
    p.line(x0, y0, x1, y1, k > 0.55 ? C[2] : k > 0.25 ? C[1] : C[0], Math.min(1, k * 2));
    p.glow(x1, y1, 3, C[1], 0.35 * k);
  });
}

/** Chớp sáng tâm nổ */
export function chop(p, t, t0, x, y, r, C, d = 0.16) {
  if (!trong(t, t0, d)) return;
  const k = 1 - (t - t0) / d;
  p.glow(x, y, r * 2, C[1], 0.8 * k);
  p.disc(x, y, r * 0.5 * k + 1, C[2]);
  p.disc(x, y, r * 0.28 * k, WHITE);
  for (let i = 0; i < 4; i++) {
    const g = i * (TAU / 4) + 0.4, L = r * (0.8 + k);
    p.line(x, y, x + Math.cos(g) * L, y + Math.sin(g) * L, C[2], k);
  }
}

/** Lá, cánh hoa, mảnh: hình thoi xoay theo góc g */
export function la(p, x, y, L, w, g, c, c2 = c, a = 1) {
  const ca = Math.cos(g), sa = Math.sin(g), dinh = [x + ca * L, y + sa * L], duoi = [x - ca * L, y - sa * L];
  p.poly([duoi, [x - sa * w, y + ca * w], dinh], c, a);
  p.poly([duoi, [x + sa * w, y - ca * w], dinh], c2, a);
}

/** Đường có độ dày thon hai đầu, đi qua hàm f(u) -> [x, y], u 0..1 */
export function net(p, f, u0, u1, w, C, a = 1) {
  if (u1 <= u0) return;
  let [px, py] = f(u0);
  const n = Math.max(4, Math.ceil((u1 - u0) * 90));
  for (let i = 1; i <= n; i++) {
    const u = u0 + ((u1 - u0) * i) / n, [x, y] = f(u), q = i / n, r = (w * Math.sin(Math.PI * (0.08 + q * 0.84))) / 2;
    if (r > 0.3) {
      p.line(px, py, x, y, C[0], a);
      for (let o = 1; o <= r; o++) { p.line(px, py - o, x, y - o, C[o > r * 0.5 ? 0 : 1], a); p.line(px, py + o, x, y + o, C[o > r * 0.5 ? 0 : 1], a); }
      if (r > 1) p.line(px, py, x, y, C[2], a);
    }
    px = x; py = y;
  }
}

export const hieuUng = (name, desc, duration, draw, { size = [224, 176], origin = [112, 136] } = {}) => ({ meta: { name, desc, duration, size, origin, loop: false }, draw });
