// Chấm cả chữ sau khi viết xong: đúng nét, đúng thứ tự, đúng chiều, ra phần trăm.
// Dữ liệu: data/netchu (hanzi-writer-data, giấy phép Arphic). Khung gốc 1024, trục y hướng lên.

let loading;
export function loadStrokes() {
  loading ||= fetch('data/netchu/netchu.json').then((r) => (r.ok ? r.json() : {})).catch(() => { loading = null; return {}; });
  return loading;
}

// Đường giữa của từng nét, đổi sang khung 0..100 trục y hướng xuống.
export const medians = (data) => data.medians.map((m) => m.map(([x, y]) => [(x / 1024) * 100, ((900 - y) / 1024) * 100]));

const dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);
const length = (pts) => pts.slice(1).reduce((n, p, i) => n + dist(pts[i], p), 0);
const centre = (pts) => [0, 1].map((k) => pts.reduce((n, p) => n + p[k], 0) / pts.length);
const clamp = (v, max) => Math.max(-max, Math.min(max, v));

// n điểm cách đều nhau dọc theo nét
function resample(pts, n = 24) {
  const total = length(pts);
  const out = [];
  let i = 0;
  let done = 0;
  for (let k = 0; k < n; k++) {
    const want = (total * k) / (n - 1);
    while (i < pts.length - 2 && done + dist(pts[i], pts[i + 1]) < want) { done += dist(pts[i], pts[i + 1]); i++; }
    const next = pts[i + 1] || pts[i];
    const t = Math.min(1, Math.max(0, (want - done) / (dist(pts[i], next) || 1)));
    out.push([pts[i][0] + (next[0] - pts[i][0]) * t, pts[i][1] + (next[1] - pts[i][1]) * t]);
  }
  return out;
}

const away = (user, target, shift) => {
  const a = resample(user);
  const b = resample(target);
  return a.reduce((n, p, i) => n + dist([p[0] + shift[0], p[1] + shift[1]], b[i]), 0) / a.length;
};

// shift: độ lệch cả chữ đã biết, để viết hơi lệch khung vẫn được
export function fits(user, target, shift = [0, 0]) {
  if (!user.length) return false;
  const a = resample(user).map((p) => [p[0] + shift[0], p[1] + shift[1]]);
  const b = resample(target);
  const long = length(target);
  const ratio = length(user) / (long || 1);
  if (long < 18 ? ratio < 0.25 || ratio > 2.6 : ratio < 0.55 || ratio > 1.7) return false;
  const mean = a.reduce((n, p, i) => n + dist(p, b[i]), 0) / a.length;
  if (mean > 10 || dist(a[0], b[0]) > 16 || dist(a[a.length - 1], b[b.length - 1]) > 16) return false;
  // nét đủ dài thì phải cùng hướng
  if (long >= 10) {
    const va = [a[a.length - 1][0] - a[0][0], a[a.length - 1][1] - a[0][1]];
    const vb = [b[b.length - 1][0] - b[0][0], b[b.length - 1][1] - b[0][1]];
    const cos = (va[0] * vb[0] + va[1] * vb[1]) / ((Math.hypot(...va) || 1) * (Math.hypot(...vb) || 1));
    if (cos < 0.64) return false;
  }
  return true;
}

// Ghép nét đã viết với nét mẫu theo đúng thứ tự (chuỗi khớp dài nhất), thiếu hay thừa nét không làm hỏng các nét còn lại.
function inOrder(strokes, target, shift) {
  const hit = strokes.map((s) => target.map((t) => fits(s, t, shift)));
  const best = Array.from({ length: strokes.length + 1 }, () => Array(target.length + 1).fill(0));
  for (let i = strokes.length - 1; i >= 0; i--) {
    for (let j = target.length - 1; j >= 0; j--) best[i][j] = Math.max(best[i + 1][j], best[i][j + 1], hit[i][j] ? best[i + 1][j + 1] + 1 : 0);
  }
  const pairs = new Map(); // nét đã viết → nét mẫu
  for (let i = 0, j = 0; i < strokes.length && j < target.length;) {
    if (hit[i][j] && best[i][j] === best[i + 1][j + 1] + 1) { pairs.set(i, j); i++; j++; } else if (best[i + 1][j] >= best[i][j + 1]) i++; else j++;
  }
  return pairs;
}

// marks: mỗi nét đã viết là 'ok' | 'thutu' (sai thứ tự) | 'nguoc' (ngược chiều) | 'sai'. pct tính trên số nét nhiều hơn.
export function gradeStrokes(strokes, target) {
  if (!strokes.length) return { pct: 0, right: 0, total: target.length, marks: [] };
  // cả chữ viết lệch khung một chút vẫn được
  const middle = (list) => centre(list.flatMap((s) => resample(s)));
  const a = middle(strokes); const b = middle(target);
  const moved = [clamp(b[0] - a[0], 10), clamp(b[1] - a[1], 10)];
  const [shift, pairs] = [[0, 0], moved].map((s) => [s, inOrder(strokes, target, s)]).sort((p, q) => q[1].size - p[1].size)[0];
  const used = new Set(pairs.values());
  const free = (test) => target.findIndex((t, j) => !used.has(j) && test(t));
  const marks = strokes.map((s, i) => {
    if (pairs.has(i)) return 'ok';
    const j = free((t) => fits(s, t, shift));
    if (j >= 0) { used.add(j); return 'thutu'; }
    return free((t) => fits([...s].reverse(), t, shift)) >= 0 ? 'nguoc' : 'sai';
  });
  const total = Math.max(strokes.length, target.length);
  return { pct: Math.round((pairs.size / total) * 100), right: pairs.size, total: target.length, marks };
}
