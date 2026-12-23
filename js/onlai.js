// Tìm lại câu hỏi từ mã đã ghi (cho sảnh, sổ ghi chú, thống kê).
import { fromVocab } from './nghe.js';
import { langOf } from './tudien.js';
import { mastery } from './lich.js';

export { mastery as schedule };

const shuffle = (a) => a.map((x) => [Math.random(), x]).sort((p, q) => p[0] - q[0]).map((p) => p[1]);

// Hỏi nghĩa một từ (đọc chữ, chọn nghĩa). extra: nghĩa dự phòng khi bảng từ quá ngắn.
export function wordQuestion(w, meanings) {
  // bốc ngẫu nhiên, khỏi phải xáo cả nghìn nghĩa
  const wrong = [];
  const others = meanings.length - (meanings.includes(w.meaning) ? 1 : 0);
  while (wrong.length < Math.min(3, others)) {
    const m = meanings[Math.floor(Math.random() * meanings.length)];
    if (m !== w.meaning && !wrong.includes(m)) wrong.push(m);
  }
  const options = shuffle([w.meaning, ...wrong]).map((text, i) => ({ key: 'ABCD'[i], text }));
  return {
    section: { kind: 'Từ vựng', num: '', title: 'Chọn nghĩa của từ', key: 'tuvung' },
    item: { id: `tu-${w.word}`, passage: '', guide: '', bank: [] },
    q: { kind: 'mc', text: `“${w.word}” nghĩa là gì?`, options, keys: [options.find((o) => o.text === w.meaning).key], note: '', explain: `${w.word} ${w.pinyin}`.trim() },
  };
}

// load(deckId) trả { data, vocab }.
export async function resolve(items, load) {
  // tải song song mọi bộ cần tới, khỏi chờ lần lượt
  await Promise.all([...new Set(items.map((i) => i.deck))].map((d) => load(d)));
  const found = [];
  const words = [];
  const cache = new Map();
  for (const item of items) {
    let c = cache.get(item.deck);
    if (!c) {
      const got = await load(item.deck);
      if (!got) continue;
      const ids = new Map();
      for (const entry of got.data.sections.flatMap((s) => s.qs)) {
        if (entry.q.kind === 'match') for (const l of entry.q.left) ids.set(l.id, { entry, left: l });
        else ids.set(entry.item.id, { entry });
      }
      cache.set(item.deck, (c = { ids, grammar: got.np, vocab: got.vocab, byWord: new Map(got.vocab.map((w) => [w.word, w])), meanings: new Map(), boards: new Map(), heard: false }));
    }
    if (item.qid.startsWith('viet-')) {
      const word = c.byWord.get(item.qid.slice(5));
      if (word) words.push({ ...item, word });
      continue;
    }
    if (item.qid.startsWith('tu-')) {
      const word = c.byWord.get(item.qid.slice(3));
      if (!word) continue;
      // nghĩa sai lấy từ các từ cùng ngôn ngữ
      const lang = langOf(word.word);
      if (!c.meanings.has(lang)) c.meanings.set(lang, [...new Set(c.vocab.filter((w) => langOf(w.word) === lang).map((w) => w.meaning))]);
      const meanings = c.meanings.get(lang);
      found.push({ ...item, entry: { ...wordQuestion(word, meanings), deck: item.deck } });
      continue;
    }
    // câu nghe từ chỉ dựng khi thật sự cần: với kho vài nghìn từ việc này rất chậm
    if (item.qid.startsWith('nghe-') && !c.heard) {
      for (const entry of fromVocab(c.vocab)) c.ids.set(entry.item.id, { entry });
      c.heard = true;
    }
    // câu nghe từ chỉ dựng khi thật sự cần: với kho vài nghìn từ việc này rất chậm
    if (item.qid.startsWith('nghe-') && !c.heard) {
      for (const entry of fromVocab(c.vocab)) c.ids.set(entry.item.id, { entry });
      c.heard = true;
    }
    if (item.qid.startsWith('np-') && !c.np) {
      c.np = true;
      for (const entry of (await c.grammar?.()) || []) c.ids.set(entry.item.id, { entry });
    }
    const hit = c.ids.get(item.qid);
    if (!hit) continue;
    if (!hit.left) { found.push({ ...item, entry: { ...hit.entry, deck: item.deck } }); continue; }
    // các cặp cùng bảng nối gộp lại, chỉ hỏi những cặp cần
    let board = c.boards.get(hit.entry);
    if (!board) {
      board = { ...hit.entry, deck: item.deck, q: { ...hit.entry.q, left: [] } };
      c.boards.set(hit.entry, board);
      found.push({ ...item, entry: board });
    } else found.push({ ...item, entry: board, same: true });
    board.q.left.push(hit.left);
  }
  return { found, words };
}
