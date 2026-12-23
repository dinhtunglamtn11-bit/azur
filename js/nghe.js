// Tạo bài nghe từ bài đang có. Đáp án vẫn lấy từ file.
import { questionsOf } from './cham.js';
import { isCJK, langOf } from './tudien.js';

const VIET = /[ăâđêôơưàảãáạằẳẵắặầẩẫấậèẻẽéẹềểễếệìỉĩíịòỏõóọồổỗốộờởỡớợùủũúụừửữứựỳỷỹýỵ]/i;
const BLANK = /_{2,}|[(（]\s*\d*\s*[)）]/g;

// Bỏ ghi chú trong ngoặc viết bằng tiếng Việt và các nhãn "[NP 03]".
const tidy = (s) => s.replace(/\[[^\]]*\]/g, '').replace(/[(（][^()（）]*[)）]/g, (m) => (VIET.test(m) || /gợi ý|^.[a-z\s]+.$/i.test(m) ? '' : m))
  .replace(/\*\*|\*|^>\s?/gm, '').replace(/\s+/g, ' ').trim();

// Đoạn văn chỉ giữ dòng đúng ngôn ngữ đang học, bỏ tiêu đề và hướng dẫn tiếng Việt.
export function spokenPassage(passage) {
  return passage.split('\n').filter((l) => l.trim() && !/^\s*(\||#|```)/.test(l))
    .map(tidy)
    .filter((l) => l && !VIET.test(l) && (isCJK(l) || /^[\x20-\x7e‘’“”–—…]+$/.test(l) && l.split(' ').length > 3))
    .join(' ');
}

export function fromSection(section) {
  const out = [];
  for (const entry of section.qs || questionsOf(section)) {
    const { item, q } = entry;
    if (item.listen) {
      if (q.kind !== 'mau') out.push({ ...entry, q: { ...q, listen: { text: item.listen, lang: langOf(item.listen), type: 'doan' } } });
      continue;
    }
    if ((q.kind === 'mc' || q.kind === 'tf') && item.passage) {
      const text = spokenPassage(item.passage);
      if (text.length >= 20) out.push({ ...entry, q: { ...q, listen: { text, lang: langOf(text), type: 'doan' } } });
    }
    if (q.kind === 'fill' && !q.pinyin?.some(Boolean) && q.blanks.length === 1) {
      const line = tidy(q.text);
      if ((line.match(BLANK) || []).length !== 1) continue;
      const full = line.replace(BLANK, q.blanks[0][0]);
      const rest = line.replace(BLANK, '');
      // cần là một câu thật, cùng ngôn ngữ với đáp án
      if (VIET.test(full) || rest.replace(/[\p{P}\s]/gu, '').length < 3 || isCJK(rest) !== isCJK(q.blanks[0][0])) continue;
      out.push({ ...entry, q: { ...q, text: line, listen: { text: full, lang: langOf(full), type: 'dien' } } });
    }
  }
  return out;
}

const shuffle = (a, rand) => a.map((x) => [rand(), x]).sort((p, q) => p[0] - q[0]).map((p) => p[1]);

// Nghe một từ, chọn nghĩa. Lựa chọn sai lấy từ nghĩa của các từ khác trong cùng chủ đề.
// Cách đọc để so đồng âm; không có phiên âm thì coi như không trùng ai.
export const soundOf = (e) => (e.pinyin ? e.pinyin.toLowerCase().replace(/\s+/g, '') : e.word);

export function fromVocab(entries, rand = Math.random) {
  const list = [...new Map(entries.map((e) => [e.word, e])).values()];
  const meanings = [...new Set(list.map((e) => e.meaning))];
  if (meanings.length < 4) return [];
  const section = { kind: 'Từ vựng', num: '', title: 'Nghe từ, chọn nghĩa', key: 'tuvung' };
  return list.map((e) => {
    const same = new Set(list.filter((o) => soundOf(o) === soundOf(e)).map((o) => o.meaning));
    const wrong = shuffle(meanings.filter((m) => !same.has(m)), rand).slice(0, 3);
    const options = shuffle([e.meaning, ...wrong], rand).map((text, i) => ({ key: 'ABCD'[i], text }));
    const id = `nghe-${e.word}`;
    return {
      section,
      item: { id, passage: '', guide: '', bank: [] },
      q: { kind: 'mc', text: 'Bạn nghe thấy từ có nghĩa là gì?', options, keys: [options.find((o) => o.text === e.meaning).key], note: '', explain: `${e.word} ${e.pinyin}`.trim(), listen: { text: e.word, lang: langOf(e.word), type: 'tu' } },
    };
  });
}
