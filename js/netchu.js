// Chấm từng nét: đúng nét, đúng thứ tự, đúng chiều.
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

// Trạng thái viết một chữ: mỗi lần nhấc bút gọi add().
export function writer(target) {
  let next = 0;
  const offsets = [];
  const shiftFor = (user, median) => {
    if (offsets.length) return [0, 1].map((k) => clamp(offsets.reduce((n, o) => n + o[k], 0) / offsets.length, 14));
    const c = centre(resample(user));
    const t = centre(resample(median));
    return [clamp(t[0] - c[0], 10), clamp(t[1] - c[1], 10)];
  };
  return {
    get next() { return next; },
    get done() { return next >= target.length; },
    // 'ok' | 'nguoc' (ngược chiều) | { sau: n } (nét thứ n, chưa tới lượt) | 'sai'
    add(user) {
      if (next >= target.length) return 'sai';
      const want = target[next];
      const shift = shiftFor(user, want);
      // nét vẽ nằm hẳn về phía một nét sau thì không nhận, dù hai nét trông giống nhau
      const base = offsets.length ? shift : [0, 0];
      const here = away(user, want, base);
      const other = target.findIndex((m, i) => i > next && fits(user, m, base) && away(user, m, base) + 3 < here);
      if (other > 0) return { sau: other + 1 };
      if (fits(user, want, shift)) {
        const c = centre(resample(user));
        const t = centre(resample(want));
        offsets.push([t[0] - c[0], t[1] - c[1]]);
        next += 1;
        return 'ok';
      }
      if (fits([...user].reverse(), want, shift)) return 'nguoc';
      const later = target.findIndex((m, i) => i > next && (fits(user, m, shift) || fits(user, m, [0, 0])));
      return later > 0 ? { sau: later + 1 } : 'sai';
    },
  };
}
