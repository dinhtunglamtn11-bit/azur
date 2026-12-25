// Luyện từ: mỗi lượt 20–30 từ, độ khó tăng theo số lần đúng liên tiếp của từng từ.
// Mọi dạng đều ghi mã 'tu-<từ>' nên từ sai tự vào sổ và các bài kiểm tra ở sảnh.
import { NHO } from './cauhinh.js';
import { day } from './xu.js';
import { soundOf } from './nghe.js';

const shuffle = (a, rand) => a.map((x) => [rand(), x]).sort((p, q) => p[0] - q[0]).map((p) => p[1]);

// Lịch sử từng từ: run = đúng liên tiếp, days = số ngày khác nhau trong chuỗi đúng đó, wrong = đã từng sai.
export function wordStates(rows) {
  const map = new Map();
  for (const r of rows) {
    if (!r.qid.startsWith('tu-') || r.kind === 'kiemtra' || r.kind === 'thi') continue;
    const word = r.qid.slice(3);
    const s = map.get(word) || { run: 0, days: 0, right: '', wrong: false, last: 0 };
    if (!r.ok) Object.assign(s, { run: 0, days: 0, right: '', wrong: true });
    else {
      s.run += 1;
      if (s.right !== day(r.at)) { s.days += 1; s.right = day(r.at); }
    }
    s.last = r.at;
    map.set(word, s);
  }
  return map;
}

// 'moi' chưa luyện, 'dang' đang học, 'thuoc' đúng liên tiếp qua đủ số ngày.
export const statusOf = (s) => (!s ? 'moi' : s.days >= NHO ? 'thuoc' : 'dang');

// Chọn từ cho một lượt: từ đang sai trước, rồi từ đang học, từ mới, cuối cùng ôn lại từ đã thuộc (lâu nhất trước).
export function pickWords(vocab, states, size) {
  const list = [...new Map(vocab.map((e) => [e.word, e])).values()];
  const rank = (e) => {
    const s = states.get(e.word);
    if (!s) return 2;
    if (statusOf(s) === 'thuoc') return 3;
    return s.wrong && !s.run ? 0 : 1;
  };
  return list.map((e, i) => ({ e, i, r: rank(e), at: states.get(e.word)?.last || 0 }))
    .sort((a, b) => a.r - b.r || a.at - b.at || a.i - b.i)
    .slice(0, size).map((x) => x.e);
}

const section = (title) => ({ kind: 'Từ vựng', num: '', title, key: 'tuvung' });
const full = (w) => `${w.word} ${w.pinyin || ''}`.trim();
const note = (w) => `${full(w)} · ${w.meaning}`;

function choose(w, pool, field, rand, title, text, listen) {
  const wrong = [...new Set(shuffle(pool.filter((e) => e.word !== w.word && e.meaning !== w.meaning), rand).map((e) => e[field]))]
    .filter((v) => v !== w[field]).slice(0, 3);
  const options = shuffle([w[field], ...wrong], rand).map((v, i) => ({ key: 'ABCD'[i], text: v }));
  return {
    section: section(title),
    item: { id: `tu-${w.word}`, passage: '', guide: '', bank: [] },
    q: { kind: 'mc', text, options, keys: [options.find((o) => o.text === w[field]).key], note: '', explain: note(w), ...(listen ? { listen } : {}) },
  };
}

// Tự gõ: tiếng Trung gõ pinyin, tiếng khác gõ lại từ.
function type(w, ng, vocab) {
  const bySound = ng === 'Trung' && Boolean(w.pinyin);
  // chỉ nhìn nghĩa mà gõ từ thì từ cùng nghĩa nào cũng đúng
  const same = bySound ? [w] : vocab.filter((e) => e.meaning === w.meaning);
  // gõ cả cụm hay một trong các cách viết đều được ('premier entré, premier sorti')
  const forms = same.flatMap((e) => { const s = bySound ? e.pinyin : e.word; return [s, ...s.split(/\s*[/;,]\s*/)]; }).filter(Boolean);
  if (ng === 'Nhật') forms.push(...same.map((e) => e.pinyin).filter(Boolean));
  const accept = [...new Set(forms.flatMap((f) => [f, f.replace(/\s+/g, '')]))];
  return {
    section: section(bySound ? 'Gõ pinyin' : 'Gõ từ'),
    item: { id: `tu-${w.word}`, passage: '', guide: '', bank: [] },
    q: { kind: 'fill', text: bySound ? `${w.word}\n${w.meaning}` : w.meaning, blanks: [accept], labels: [bySound ? 'Gõ pinyin' : 'Gõ từ'], pinyin: [bySound], note: '', explain: note(w) },
  };
}

// ng: tiếng đang học; hear: máy có giọng đọc tiếng đó không.
export function buildRound({ vocab, rows, size, ng, lang, hear, rand = Math.random }) {
  const states = wordStates(rows);
  const words = pickWords(vocab, states, size);
  const out = [];
  const pairs = [];
  const one = (w, level) => {
    if (level === 0) return choose(w, vocab, 'meaning', rand, 'Chọn nghĩa', `${w.word}`);
    if (level === 2 && hear) return choose(w, vocab.filter((e) => e === w || soundOf(e) !== soundOf(w)), 'word', rand, 'Nghe, chọn từ', 'Bạn nghe thấy từ nào?', { text: w.word, lang, type: 'tu' });
    if (level >= 4) return type(w, ng, vocab);
    return choose(w, vocab, 'word', rand, 'Chọn từ', w.meaning);
  };
  for (const w of words) {
    const level = Math.min(states.get(w.word)?.run || 0, 4);
    if (level === 3) pairs.push(w);
    else out.push(one(w, level));
  }
  // ghép cặp: gom thành bảng 3–6 từ, lẻ quá ít thì hỏi từng từ
  while (pairs.length >= 3) {
    const group = pairs.splice(0, pairs.length > 6 && pairs.length < 9 ? Math.ceil(pairs.length / 2) : 6);
    out.push({
      section: section('Ghép cặp'),
      item: { id: `tu-noi-${group[0].word}`, passage: '', guide: '', bank: [] },
      q: {
        kind: 'match', text: 'Nối từ với nghĩa',
        left: group.map((w, i) => ({ id: `tu-${w.word}`, key: `k${i}`, text: w.word, explain: full(w) })),
        right: group.map((w, i) => ({ key: `k${i}`, text: w.meaning })),
      },
    });
  }
  out.push(...pairs.map((w) => one(w, 1)));
  return shuffle(out, rand);
}
