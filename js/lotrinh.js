// Lộ trình từng ô của một chủ đề, khóa tuần tự: xong ô này mới mở ô kế.
import { sectionProgress } from './tiendo.js';

// ô chỉ để xem (từ vựng, lý thuyết) thì mở một lần là xong
const KEY = 'azur.xem';
export const seenSet = () => {
  try { return new Set(JSON.parse(localStorage.getItem(KEY)) || []); } catch { return new Set(); }
};
export function markSeen(id) {
  const all = seenSet();
  if (all.has(id)) return;
  try { localStorage.setItem(KEY, JSON.stringify([...all, id])); } catch { /* máy không cho lưu */ }
}

// Bài dài chia thành nhiều ô khoảng SIZE câu (bài tới LIMIT câu thì để nguyên).
const SIZE = 20;
const LIMIT = 25;
const weight = (x) => (x.q.kind === 'match' ? x.q.left.length : 1);
const idsOf = (x) => (x.q.kind === 'match' ? x.q.left.map((l) => l.id) : [x.item.id]);

// một bảng nối quá nhiều cặp thì tách thành vài bảng nhỏ
function cutBoard(x) {
  if (x.q.kind !== 'match' || x.q.left.length <= LIMIT) return [x];
  const step = Math.ceil(x.q.left.length / Math.ceil(x.q.left.length / 10));
  const out = [];
  for (let i = 0; i < x.q.left.length; i += step) {
    const left = x.q.left.slice(i, i + step);
    out.push({ ...x, q: { ...x.q, left, right: x.q.right.filter((r) => left.some((l) => l.key === r.key)) } });
  }
  return out;
}

export function splitLong(sections) {
  return sections.flatMap((s) => {
    const qs = s.qs.flatMap(cutBoard);
    const total = qs.reduce((n, x) => n + weight(x), 0);
    if (total <= LIMIT) return [s];
    const target = total / Math.ceil(total / SIZE);
    const groups = [[]];
    let done = 0;
    for (const x of qs) {
      if (groups[groups.length - 1].length && done >= target * groups.length) groups.push([]);
      groups[groups.length - 1].push(x);
      done += weight(x);
    }
    const all = new Set(qs.flatMap(idsOf));
    return groups.map((group, i) => {
      const ids = new Set(group.flatMap(idsOf));
      // câu chỉ xem (không chấm được) gom vào phần cuối
      const items = s.items.filter((it) => ids.has(it.id) || (i === groups.length - 1 && !all.has(it.id)));
      const part = { ...s, key: `${s.key}-${i + 1}`, part: i + 1, parts: groups.length, items, raw: '', whole: '' };
      part.qs = group.map((x) => ({ ...x, section: part }));
      return part;
    });
  });
}

// Trả về các ô theo thứ tự đi, kèm done (đã qua) và open (được vào).
// docs: [{ i }] là các file lý thuyết; topicOpen: cả chủ đề đã mở chưa.
export function buildPath({ deck, data, vocab, docs, ok, seen, topicOpen }) {
  const nodes = [];
  const view = (key, type) => nodes.push({ key, type, done: seen.has(`${deck}|${key}`) });
  if (vocab) view('tu', 'tu');
  for (const d of docs) view(`tl/${d.i}`, 'lythuyet');
  for (const s of data.sections) {
    const p = sectionProgress(s, ok);
    // bài tự luyện không chấm được: là ô phụ, không chặn đường
    const optional = !p.total && (s.qs.length > 0 || s.type === 'demo');
    nodes.push({ key: s.key, type: s.type, section: s, optional, done: p.total ? p.passed : seen.has(`${deck}|${s.key}`), started: p.done > 0, right: p.done, total: p.total });
  }
  const passed = ok.has(`kt:${deck}`);
  if (nodes.some((n) => n.total)) nodes.push({ key: 'kiemtra', type: 'kiemtra', done: passed });
  let clear = true; // mọi ô bắt buộc phía trước đã qua
  for (const n of nodes) {
    // ô kiểm tra luôn vào được để học vượt
    n.open = topicOpen && (passed || n.key === 'kiemtra' || n.done || Boolean(n.started) || clear);
    if (!n.optional && !n.done) clear = false;
  }
  const next = nodes.find((n) => n.open && !n.done && !n.optional);
  if (next) next.current = true;
  return nodes;
}

// Chủ đề đầu nhóm luôn mở; chủ đề sau mở khi qua kiểm tra chủ đề trước, hoặc đã học dở từ trước.
export function isTopicOpen({ deck, prev, data, ok, seen }) {
  if (!prev || ok.has(`kt:${prev}`) || ok.has(`kt:${deck}`)) return true;
  if ([...seen].some((id) => id.startsWith(`${deck}|`))) return true;
  return data.sections.some((s) => sectionProgress(s, ok).done > 0);
}
