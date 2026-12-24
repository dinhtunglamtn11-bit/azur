// Từ điển lấy đúng từ các bảng từ vựng trong file. Không tự thêm nghĩa.
import { get } from './caidat.js';
import { cells as split } from './md.js';

const cells = (line) => split(line).map((c) => c.replace(/\*/g, '').trim());

export function parseVocab(text) {
  const out = [];
  let cols = null;
  let prevTable = false;
  for (const line of text.split(/\r?\n/)) {
    if (!line.startsWith('|')) { prevTable = false; cols = null; continue; }
    const row = cells(line);
    if (!prevTable) {
      prevTable = true;
      const find = (re) => row.findIndex((c) => re.test(c));
      const word = find(/^(từ|mục từ|chữ hán|thuật ngữ|từ vựng|idiom|thành ngữ|cụm từ|word \/ phrase|word|phrase)$/i);
      const meaning = find(/^nghĩa/i);
      // cột trống ngay trước nghĩa là cột chữ cái a, b, c của bài nối
      cols = word >= 0 && meaning >= 0 && row[meaning - 1] !== '' ? { word, meaning, pinyin: find(/^(pinyin|phiên âm|cách đọc|kana)/i), pos: find(/^từ loại/i) } : null;
      continue;
    }
    if (!cols || /^[\s|:-]+$/.test(line)) continue;
    const words = (row[cols.word] || '').split(/\s*[｜|]\s*/);
    const sounds = (row[cols.pinyin] || '').split(/\s*[｜|]\s*/);
    const meaning = row[cols.meaning] || '';
    // bảng bài nối '1. từ | A. nghĩa' đã xáo cột nghĩa: không phải bảng từ
    if (/^\d+\.\s/.test(row[cols.word] || '') && /^[A-La-l]\.\s/.test(meaning)) continue;
    words.forEach((w, i) => {
      const word = w.replace(/^[★◆\s]+/, '').replace(/\s*[(（][^()（）]*[)）]\s*$/, '').trim();
      if (!word || !meaning || meaning === '—') return;
      out.push({ word, pinyin: sounds[i] || sounds[0] || '', pos: row[cols.pos] || '', meaning });
    });
  }
  return out;
}

export const isCJK = (s) => /[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}]/u.test(s);
// chữ Hán trơn và chữ La-tinh không tự nói được là tiếng nào: theo tiếng đang học
export const langOf = (s) => (/[\p{Script=Hiragana}\p{Script=Katakana}]/u.test(s) ? 'ja'
  : /\p{Script=Hangul}/u.test(s) ? 'ko'
    : /\p{Script=Han}/u.test(s) ? (get('tieng') === 'Nhật' ? 'ja' : 'zh')
      : get('tieng') === 'Pháp' ? 'fr' : 'en');

export function makeDict(entries) {
  const map = new Map();
  let max = 1;
  for (const e of entries) {
    const key = e.word.toLowerCase();
    if (!map.has(key)) map.set(key, e);
    if (isCJK(key)) max = Math.max(max, [...key].length);
  }
  return { map, max, size: map.size };
}

// Tìm các từ chứa ký tự ở vị trí "at", từ dài nhất trước.
export function lookupAt(dict, text, at) {
  if (at >= text.length) at = text.length - 1;
  if (at < 0) return { term: '', hits: [] };
  const hits = [];
  if (isCJK(text[at])) {
    for (let len = Math.min(dict.max, text.length); len > 0; len--) {
      for (let start = Math.max(0, at - len + 1); start <= at && start + len <= text.length; start++) {
        const e = dict.map.get(text.slice(start, start + len));
        if (e && !hits.includes(e)) hits.push(e);
      }
    }
    return { term: text[at], hits: hits.slice(0, 3) };
  }
  const words = [...text.matchAll(/[\p{L}'’-]+/gu)];
  const i = words.findIndex((m) => at >= m.index && at < m.index + m[0].length);
  if (i < 0) return { term: '', hits: [] };
  const term = words[i][0];
  const forms = (w) => [w, w.replace(/ies$/, 'y'), w.replace(/es$/, ''), w.replace(/s$/, ''), w.replace(/ed$/, ''), w.replace(/d$/, ''), w.replace(/ing$/, ''), w.replace(/ing$/, 'e')];
  for (let len = 4; len > 0; len--) {
    for (let start = Math.max(0, i - len + 1); start <= i && start + len <= words.length; start++) {
      const part = words.slice(start, start + len).map((m) => m[0].toLowerCase());
      for (const last of forms(part[len - 1])) {
        const e = dict.map.get([...part.slice(0, -1), last].join(' '));
        if (e && !hits.includes(e)) hits.push(e);
      }
    }
  }
  return { term, hits: hits.slice(0, 3) };
}
