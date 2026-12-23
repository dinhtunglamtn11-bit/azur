// Tiến độ học, tính từ những câu đã từng trả lời đúng. Chỉ cộng thêm, không bị trừ.
export const NEED = 0.8;

export const gradable = (section) => section.qs.flatMap(({ item, q }) => (q.kind === 'mau' ? [] : q.kind === 'match' ? q.left.map((l) => l.id) : [item.id]));

export function sectionProgress(section, ok) {
  const ids = gradable(section);
  const done = ids.filter((id) => ok.has(id)).length;
  const ratio = ids.length ? done / ids.length : 0;
  return { done, total: ids.length, ratio, passed: ids.length > 0 && ratio >= NEED };
}

// Một chủ đề: trung bình các bài chấm được, bài đạt 80% coi như đầy.
export function topicProgress(data, ok) {
  const list = data.sections.map((s) => sectionProgress(s, ok)).filter((p) => p.total);
  if (!list.length) return 0;
  return list.reduce((n, p) => n + Math.min(1, p.ratio / NEED), 0) / list.length;
}

// Rễ: tỉ lệ từ vựng đã nghe đúng nghĩa hoặc viết đạt.
export function rootProgress(words, ok) {
  if (!words.length) return 0;
  return words.filter((w) => ok.has(`nghe-${w.word}`) || ok.has(`tu-${w.word}`) || ok.has(`viet-${w.word}`)).length / words.length;
}

// Chọn câu cho bài kiểm tra: một bảng nối tính bằng số cặp của nó, không vượt quá "max" lượt chấm.
export function pickExam(list, max) {
  const out = [];
  let count = 0;
  for (const entry of list) {
    const size = entry.q.kind === 'match' ? entry.q.left.length : 1;
    if (count + size > max) continue;
    out.push(entry);
    count += size;
    if (count === max) break;
  }
  return out;
}
