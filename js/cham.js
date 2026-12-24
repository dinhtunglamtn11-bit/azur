// Xếp dạng từng câu và chấm. Chỉ so với đáp án trong file, không đoán.
import { upgrade } from './luyen.js';

export const norm = (s) => String(s).normalize('NFKC').toLowerCase().replace(/[\s\p{P}\p{S}]/gu, '');

// Pinyin: nhận cả cách gõ số thanh "ni3 hao3"; "ă" gõ nhầm coi như "ǎ".
const TONES = { a: 'āáǎà', e: 'ēéěè', i: 'īíǐì', o: 'ōóǒò', u: 'ūúǔù', ü: 'ǖǘǚǜ' };
export function toneMarks(s) {
  return String(s).normalize('NFC').toLowerCase().replace(/u:|v/g, 'ü')
    .replace(/([a-zü]+)([1-5])/g, (_, syl, n) => {
      const m = syl.match(/[aeiouü]+(?=[^aeiouü]*$)/);
      if (!m || n === '5') return syl;
      const group = m[0];
      const at = /[ae]/.test(group) ? group.search(/[ae]/) : group.startsWith('ou') ? 0 : group.length - 1;
      const i = m.index + at;
      return syl.slice(0, i) + TONES[syl[i]][n - 1] + syl.slice(i + 1);
    });
}
export const pinyinNorm = (s) => norm(toneMarks(s).replace(/ă/g, 'ǎ').replace(/ĕ/g, 'ě').replace(/ĭ/g, 'ǐ').replace(/ŏ/g, 'ǒ').replace(/ŭ/g, 'ǔ'));

const trimExplain = (s) => s.replace(/^[\s.\-–—:]+/, '').replace(/^[(（](.*)[)）]$/s, '$1').trim();
const PARENS = /\s*[(（][^()（）]*[)）]/g;
const split = (s) => s.split(/\s*(?:\/|\||\shoặc\s)\s*/).filter(Boolean);

// Lựa chọn nằm ngay trong câu: "A. 父母   B. 老板", hoặc "甲方 / 乙方 / 法院" (tìm từ khác loại).
export function optionsOf(item, title = '') {
  if (item.options.length > 1) return { text: item.text, options: item.options };
  const parts = item.text.split(/(?:^|\s)([A-H])\.\s+/);
  if (parts.length >= 5 && parts[1] === 'A' && parts[3] === 'B') {
    const options = [];
    for (let i = 1; i < parts.length; i += 2) options.push({ key: parts[i], text: parts[i + 1].trim() });
    return { text: parts[0].trim() || 'Chọn một đáp án', options };
  }
  // "(A) ... (B) ..."
  const marked = item.text.split(/\s*\(([A-H])\)\s+/);
  if (marked.length >= 5 && marked[1] === 'A' && marked[3] === 'B') {
    const options = [];
    for (let i = 1; i < marked.length; i += 2) options.push({ key: marked[i], text: marked[i + 1].trim() });
    return { text: marked[0].trim() || 'Chọn một đáp án', options };
  }
  if (/khác loại/i.test(title)) {
    const words = item.text.split(/\s*\/\s*/);
    if (words.length >= 3) return { text: 'Chọn từ khác loại', options: words.map((w, i) => ({ key: 'ABCDEFGH'[i], text: w })) };
  }
  return { text: item.text, options: [] };
}

// Sắp xếp các mảnh thành câu. Mảnh phải khớp đúng đáp án, không thì chỉ xem mẫu.
function order(item, answer, base) {
  const tokens = item.text.replace(/^sắp xếp[^:]*:\s*/i, '').replace(/^\s*\[[^\]]*\]\s*/, '').split(/\s*\/\s*/).map((t) => t.trim()).filter(Boolean);
  if (tokens.length < 2) return null;
  const [main, ...rest] = answer.split(/\s[–—]\s/);
  const others = [...main.matchAll(/[(（]hoặc\s+([^()（）]+)[)）]/g)].map((m) => m[1]);
  const letters = (s) => [...norm(s)].sort().join('');
  const want = letters(tokens.join(''));
  const accept = [main.replace(PARENS, ''), ...others].map((s) => s.trim()).filter((s) => letters(s) === want);
  if (!accept.length) return null;
  const notes = (main.match(PARENS) || []).map((s) => s.trim());
  return { ...base, kind: 'order', text: 'Sắp xếp thành câu', tokens, accept, explain: trimExplain([...notes, ...rest].join(' ')) };
}

// Viết pinyin / chữ Hán. task là câu lệnh của bài hoặc của chính câu đó.
function write(item, answer, task, base) {
  const [head, ...after] = answer.replace(/^.*?→\s*/, '').split(/\s[—–]\s/);
  const meaning = trimExplain(after.join(' — '));
  const fill = (blanks, labels, pinyin, extra = '') => (blanks.every((b) => b.length)
    ? { ...base, text: item.text.replace(/^[^:]*(pinyin|chữ hán)[^:]*:\s*/i, ''), kind: 'fill', blanks, labels, pinyin, explain: [extra, meaning].filter(Boolean).join(' · ') }
    : null);
  const han = head.match(/[\p{Script=Han}][\p{Script=Han}，,、…\s]*/u)?.[0].trim() || '';
  if (/chữ hán\s*(và|\+)\s*pinyin/i.test(task)) {
    const sound = head.replace(han, '').replace(/[()（）]/g, '').trim();
    if (!han || !sound) return null;
    return fill([[han], split(sound)], ['Chữ Hán', 'Pinyin'], [false, true]);
  }
  if (/pinyin|thanh/i.test(task) && !/chữ hán\s*(giản thể\s*)?từ|viết chữ hán/i.test(task)) {
    const sound = head.replace(/[(（][^()（）]*\p{Script=Han}[^()（）]*[)）]/gu, '').replace(PARENS, '').trim();
    return fill([split(sound)], ['Pinyin'], [true]);
  }
  const notes = (head.match(PARENS) || []).map((s) => s.trim()).join(' ');
  return fill([split(head.replace(PARENS, '').replace(/[.。]\s*$/, '').trim())], ['Đáp án'], [false], notes);
}

const WRITE = /(viết (pinyin|chữ hán|các số)|thêm dấu|đánh dấu)/i;

// Trả về { kind: 'mc' | 'tf' | 'fill' | 'order' | 'match' | 'mau' } hoặc null.
export function classify(item, section) {
  if (!item.answer) return null;
  const answer = item.answer.replace(/^Đáp án:\s*/i, '').trim();
  const base = { text: item.text, note: item.note || '' };
  const guide = item.guide || '';

  if (item.cats) {
    const options = item.cats.map((c, i) => ({ key: 'ABCDEFGH'[i], text: c }));
    const hit = options.find((o) => o.text === item.answer);
    return hit ? { ...base, kind: 'mc', options, keys: [hit.key], explain: '' } : null;
  }

  const ordering = section.type === 'sapxep' || /sắp xếp/i.test(guide) || /^sắp xếp/i.test(item.text);
  const { text, options } = optionsOf(item, section.title);

  if (options.length) {
    base.text = text;
    // "B – A – C – D": xếp các câu theo đúng thứ tự
    if (/^[A-H](\s*[–\-→>]\s*[A-H](?![\p{L}])){2,}/u.test(answer)) {
      // đúng số chữ cái bằng số câu, phần sau là giải thích
      const run = answer.match(new RegExp(`^[A-H](\\s*[–\\-→>]\\s*[A-H]){${options.length - 1}}`))?.[0] || '';
      const keys = run.match(/[A-H]/g) || [];
      if (keys.length !== options.length || !options.every((o) => keys.includes(o.key))) return null;
      return { ...base, kind: 'order', options, tokens: options.map((o) => o.key), accept: [keys.join('')], explain: trimExplain(answer.slice(run.length)) };
    }
    const m = answer.match(/^([A-H](?:\s*[,、+&]\s*[A-H](?![\p{L}]))*)(?![\p{L}])/u);
    let keys = m ? m[1].match(/[A-H]/g) : [];
    let rest = m ? answer.slice(m[0].length) : '';
    if (!m) {
      const head = norm(answer.split(/[(（]|\s[–—]\s/)[0]);
      const hit = options.find((o) => norm(o.text) === head);
      if (hit) { keys = [hit.key]; rest = answer.slice(answer.search(/[(（]|$/)); }
    }
    if (!keys.length || !keys.every((k) => options.some((o) => o.key === k))) return null;
    return { ...base, kind: 'mc', options, keys, explain: trimExplain(rest) };
  }

  // nối với cột bên phải
  const letter = answer.match(/^([A-La-l])(?![\p{L}])/u)?.[1];
  if (letter && item.pairs?.some((p) => p.key === letter)) {
    return { ...base, kind: 'match', key: letter, pairs: item.pairs, explain: trimExplain(answer.slice(1)) };
  }

  const tf = answer.match(/^(√|×|Đ|S)(?![\p{L}])/u);
  if (tf) return { ...base, kind: 'tf', value: tf[1] === '√' || tf[1] === 'Đ' ? 'Đ' : 'S', explain: trimExplain(answer.slice(1)) };

  if (ordering && item.text.includes('/')) return order(item, answer, base) || { ...base, kind: 'mau', sample: answer };

  const rewrite = /lỗi sai|biến đổi|dịch|đặt câu|viết lại/i.test(guide);
  const task = [item.text.match(/^[^:]*:/)?.[0], guide, section.title].find((s) => s && (WRITE.test(s) || /nghĩa (tiếng )?việt/i.test(s))) || '';
  // nghĩa tiếng Việt có nhiều cách diễn đạt nên chỉ xem mẫu
  if (!rewrite && WRITE.test(task)) return write(item, answer, task, base);

  const blank = /_{2,}|[(（]\s*[)）]/g;
  const gap = item.text.match(/_{2,}/) || (section.type === 'khac' && blank.test(item.text));
  if (!rewrite && !task && (section.type === 'dien' || /^điền/i.test(guide) || (['khac', 'tracnghiem'].includes(section.type) && gap))) {
    const [head, ...after] = answer.split(/\s[—–-]\s/);
    const notes = head.match(PARENS) || [];
    const bare = head.replace(PARENS, '').replace(/[.。]\s*$/, '').trim();
    if (!bare) return null;
    const explain = trimExplain([...notes.map((s) => s.trim()), ...after].join(' '));
    const count = (item.text.match(blank) || []).length;
    const pieces = bare.split(/\s*(?:[,，、;\/]|…+|\.\.\.)\s*/).filter(Boolean);
    const blanks = count > 1 && pieces.length === count ? pieces.map((p) => [p]) : [split(bare)];
    return { ...base, kind: 'fill', blanks, explain };
  }

  return { ...base, kind: 'mau', sample: answer };
}

// Mỗi câu một mục, riêng bài nối gộp cả nhóm thành một bảng nối.
export function questionsOf(section) {
  const out = [];
  const boards = new Map();
  for (const item of section.items) {
    const q = classify(item, section);
    if (!q) continue;
    if (q.kind !== 'match') { out.push({ item, section, q }); continue; }
    let board = boards.get(q.pairs);
    if (!board) {
      board = { item, section, q: { kind: 'match', text: 'Nối hai cột', right: q.pairs, left: [], note: '', explain: '' } };
      boards.set(q.pairs, board);
      out.push(board);
    }
    board.q.left.push({ id: item.id, num: item.num, text: q.text, key: q.key, explain: q.explain });
  }
  return upgrade(out);
}

export const rightAnswer = (q) => ({
  mc: () => q.keys.map((k) => `${k}. ${q.options.find((o) => o.key === k).text}`).join(', '),
  tf: () => (q.value === 'Đ' ? 'Đúng' : 'Sai'),
  fill: () => q.blanks.map((b) => b.join(' hoặc ')).join(' · '),
  order: () => (q.options ? [...q.accept[0]].join(' – ') : q.accept.join(' hoặc ')),
  match: () => q.left.map((l) => `${l.text} → ${q.right.find((r) => r.key === l.key).text}`).join('; '),
  mau: () => q.sample,
  viet: () => q.word,
}[q.kind]());

// given: mảng chữ cái (mc), 'Đ'/'S' (tf), mảng chữ đã gõ (fill), mảng mảnh đã xếp (order)
export function grade(q, given) {
  if (q.kind === 'mc') return given.length === q.keys.length && q.keys.every((k) => given.includes(k));
  if (q.kind === 'tf') return given === q.value;
  if (q.kind === 'fill') {
    return q.blanks.every((ok, i) => {
      const n = q.pinyin?.[i] ? pinyinNorm : norm;
      return ok.some((a) => n(a) !== '' && n(a) === n(given[i] || ''));
    });
  }
  if (q.kind === 'order') return q.accept.some((a) => norm(a) === norm(given.join('')));
  return false;
}
