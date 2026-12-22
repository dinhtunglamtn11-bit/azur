// Đổi câu "xem đáp án mẫu" thành dạng làm và chấm được: chọn nghĩa, xếp thẻ, gõ lại.
// Đáp án vẫn lấy từ file, không tự nghĩ thêm. Câu đáp án tự do thì giữ nguyên.
import TU_GHEP from './tughep.js';

const HAN = /\p{Script=Han}/u;
const VIET = /[ăâđêôơưà-ỹ]/i;
const FREE = /đáp án mẫu|tham khảo|câu trả lời tự do|trả lời tự do|đáp án của bạn/i;
const bare = (s) => s.normalize('NFKC').toLowerCase().replace(/[\s\p{P}\p{S}]/gu, '');

// cùng một câu thì lần nào cũng xáo giống nhau, để mở lại sổ không đổi đáp án A B C D
function mix(list, seed) {
  let h = 2166136261;
  for (const c of seed) h = Math.imul(h ^ c.charCodeAt(0), 16777619) >>> 0;
  const out = [...list];
  for (let i = out.length - 1; i > 0; i--) {
    h = (Math.imul(h, 1103515245) + 12345) >>> 0;
    const j = (h >>> 8) % (i + 1);
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

const wantsMeaning = ({ item, section }) => /nghĩa (tiếng )?việt/i.test(`${section.title} ${item.guide || ''} ${item.text}`);
const meaningOf = (sample) => sample.replace(/^[^→—]*?(→|\s—\s)\s*/, '').trim();

// "câu đúng — giải thích (hoặc câu khác)" → các câu được chấp nhận và phần giải thích
export function answers(sample) {
  const [head, ...after] = sample.replace(/^\s*→\s*/, '').split(/\s[—–]\s/);
  const notes = [];
  const others = [];
  const main = head.replace(/[(（]([^()（）]*)[)）]/g, (all, inside) => {
    const alt = inside.match(/^\s*(?:hoặc|hay)[:：]?\s+(.+)$/i);
    if (alt) others.push(alt[1]);
    else notes.push(inside.trim());
    return '';
  });
  const list = [...main.split(/\s+(?:\/|hoặc)\s+/), ...others].map((s) => s.trim()).filter((s) => bare(s));
  // "五块（钱）": phần trong ngoặc rất ngắn là chữ có cũng được, không có cũng được
  const optional = [...head.matchAll(/[(（]([^()（）]{1,2})[)）]/g)].length;
  if (optional && list.length) list.push(head.replace(/[()（）]/g, '').trim());
  return { list, explain: [...notes, ...after].join(' · ').trim() };
}

// cắt câu thành thẻ: chữ Hán cắt theo từ, tiếng Việt giữ từ ghép, tiếng Anh theo từ
export function tiles(text) {
  if (HAN.test(text) && !VIET.test(text)) {
    return [...new Intl.Segmenter('zh', { granularity: 'word' }).segment(text)].filter((s) => s.isWordLike).map((s) => s.segment);
  }
  const words = text.split(/\s+/).map((w) => w.replace(/^[^\p{L}\p{N}¥$]+|[^\p{L}\p{N}%°]+$/gu, '')).filter(Boolean);
  const out = [];
  for (let i = 0; i < words.length; i++) {
    const pair = words[i + 1] && `${words[i]} ${words[i + 1]}`;
    if (pair && TU_GHEP.has(pair.toLowerCase())) { out.push(pair); i += 1; } else out.push(words[i]);
  }
  // chữ hoa đầu câu làm lộ thẻ đầu tiên (trừ tên riêng đi liền chữ hoa)
  if (out.length > 1 && VIET.test(text) && !/^\p{Lu}/u.test(out[1])) out[0] = out[0].toLowerCase();
  return out;
}

// câu quá dài thì ghép hai thẻ liền nhau cho đỡ phải bấm nhiều
function shorten(list, gap) {
  let out = list;
  while (out.length > 20) out = out.reduce((a, t, i) => (i % 2 ? a : [...a, out[i + 1] ? `${t}${gap}${out[i + 1]}` : t]), []);
  return out;
}

const script = (s) => (HAN.test(s) && !VIET.test(s) ? 'han' : VIET.test(s) ? 'viet' : 'anh');

// kho gây nhiễu của cả bài, tính một lần
function poolOf(open) {
  const out = { meaning: [], han: [], viet: [], anh: [] };
  for (const o of open) {
    if (FREE.test(o.q.sample)) continue;
    if (wantsMeaning(o)) { out.meaning.push(meaningOf(o.q.sample)); continue; }
    const a = answers(o.q.sample).list[0];
    if (a) out[script(a)].push(a);
  }
  return out;
}

// lấy vài món khác nhau từ kho, bắt đầu ở chỗ tùy theo câu; make chỉ chạy cho món được xét tới
function take(list, seed, seen, make = (x) => [x]) {
  const out = [];
  const at = mix([...list.keys()].slice(0, 997), seed);
  for (const i of at) {
    for (const piece of make(list[i])) {
      if (out.length < 3 && piece && !seen.has(bare(piece))) { seen.add(bare(piece)); out.push(piece); }
    }
    if (out.length === 3) break;
  }
  return out;
}

function convert(entry, pool) {
  const { item, section, q } = entry;
  if (FREE.test(q.sample)) return q;
  const base = { text: q.text, note: q.note || '' };

  if (wantsMeaning(entry)) {
    const right = meaningOf(q.sample);
    const wrong = take(pool.meaning, item.id, new Set([bare(right)]));
    if (wrong.length === 3) {
      const options = mix([right, ...wrong], `${item.id}x`).map((text, i) => ({ key: 'ABCD'[i], text }));
      return { ...base, kind: 'mc', options, keys: [options.find((o) => o.text === right).key], explain: '' };
    }
  }

  const { list, explain } = answers(q.sample);
  if (!list.length) return q;
  const typed = () => ({ ...base, kind: 'fill', blanks: [list], labels: ['Gõ câu đúng'], pinyin: [false], explain });
  const context = `${section.title} ${item.guide || ''}`;
  // sửa lỗi sai: gõ lại câu đã sửa
  if (/lỗi|sửa/i.test(context)) return typed();

  const kind = script(list[0]);
  const gap = kind === 'han' ? '' : ' ';
  const tokens = shorten(tiles(list[0]), gap);
  if (tokens.length < 2) return { ...typed(), labels: ['Gõ đáp án'] };
  // thẻ gây nhiễu lấy từ đáp án của câu khác trong cùng bài
  const extra = take(pool[kind], item.id, new Set(tokens.map(bare)), tiles);
  return { ...base, kind: 'order', tokens, extra, accept: list, explain };
}

export function upgrade(entries) {
  const open = entries.filter((e) => e.q.kind === 'mau');
  const pool = poolOf(open);
  return entries.map((e) => (e.q.kind === 'mau' ? { ...e, q: convert(e, pool) } : e));
}
