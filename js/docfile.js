// Đọc file Markdown: tách đề, lời giải và ghép theo số bài, số câu.
import { cells as split } from './md.js';

export function fnv1a(text) {
  let h = 0x811c9dc5;
  for (const byte of new TextEncoder().encode(text)) {
    h ^= byte;
    h = Math.imul(h, 0x01000193) >>> 0;
  }
  return h >>> 0;
}

const clean = (s) => s.replace(/\*\*/g, '').trim();

// Tách file thành các mục "## Bài N" / "## Ngữ pháp N".
export function splitSections(text, file) {
  const sections = [];
  let current = null;
  let answerPart = /LoiGiai/i.test(file);
  text.replace(/^\uFEFF/, '').split(/\r?\n/).forEach((line, i) => {
    if (/^# /.test(line)) {
      if (/LỜI GIẢI/i.test(line)) answerPart = true;
      else if (/ĐỀ BÀI/i.test(line)) answerPart = /LoiGiai/i.test(file);
      current = null;
      return;
    }
    const head = line.match(/^## (Bài|Ngữ pháp) (\d+)\.?\s*(.*)$/);
    if (head) {
      current = {
        key: (head[1] === 'Bài' ? 'B' : 'NP') + head[2],
        kind: head[1], num: +head[2], title: clean(head[3]),
        file, line: i + 1, answer: answerPart, lines: [],
      };
      sections.push(current);
    } else if (/^## /.test(line)) {
      current = null;
    } else if (current) {
      current.lines.push({ text: line, no: i + 1 });
    }
  });
  return sections;
}

// Một dòng có thể chứa nhiều câu: "1. a 2. b", "Câu 1: A · Câu 2: B", "1-a · 2-h".
function splitInline(line) {
  const s = clean(line).replace(/^[-*] /, '- ');
  if (s.startsWith('- ')) return [];
  if (/^(Nhóm|Bảng|Khung)[^:]*:\s*\d/.test(s)) return splitInline(s.replace(/^[^:]*:\s*/, ''));
  const ds = /(Đ\/S|Đúng\s*\/\s*sai)\s*:\s*(?=\d)/i;
  if (ds.test(s)) return splitInline(s.slice(s.search(ds)).replace(ds, ''));
  if (/^Câu \d+\s*:/.test(s)) return s.split(/\s*·\s*(?=Câu \d+\s*:)/);
  if (/^\d+\s*(→|-|[ĐS√×](?![\p{L}]))/u.test(s)) return s.split(/\s*·\s*(?=\d+)|\s+(?=\d+\s+[ĐS√×](?![\p{L}]))/u);
  if (/^\d+\.\s/.test(s)) {
    const parts = [s];
    // chỉ tách khi số tiếp theo đúng thứ tự
    let n = parseInt(s, 10);
    for (;;) {
      const last = parts[parts.length - 1];
      const at = last.search(new RegExp(`\\s${n + 1}\\.\\s`));
      if (at < 0) return parts;
      parts.splice(parts.length - 1, 1, last.slice(0, at), last.slice(at + 1));
      n += 1;
    }
  }
  return [s];
}

const ITEM = /^(?:Câu (\d+)\s*[:.]|(\d+)\s*(?:\.(?!\d)|→|-(?=\s*[a-hA-H](?![\p{L}]))|(?=\s+[ĐS√×](?![\p{L}]))))\s*(.*)$/u;

const BANK = /^(?:Khung từ|Khung idiom|Từ cho sẵn)[^:]*:\s*(.+)$/;

export function readBank(line) {
  const m = clean(line).match(BANK);
  return m ? m[1].split(/\s*[\/·]\s*/).filter(Boolean) : null;
}

// Các câu trong một mục; số quay lại từ đầu nghĩa là sang nhóm mới.
// Mỗi câu giữ kèm đoạn văn, lời dặn và khung từ đứng trước nó.
export function readItems(section) {
  const groups = [[]];
  let last = 0;
  let item = null;
  let open = false; // dòng ngay sau câu hỏi vẫn thuộc câu đó
  let fence = false;
  let passage = [];
  let guide = '';
  let bank = [];
  let pairs = []; // cột bên phải của bài nối
  const pair = (key, value) => {
    if (key.toLowerCase() === 'a') pairs = [];
    pairs.push({ key, text: value });
  };
  const add = (num, body, no) => {
    if (num <= last) groups.push([]);
    last = num;
    item = { num, text: body.replace(/\s*·\s*$/, '').trim(), options: [], line: no, passage: passage.join('\n').trim(), guide, bank, pairs };
    groups[groups.length - 1].push(item);
    open = true;
  };
  // bảng "# | Câu sai | Câu đúng | Lỗi": đáp án là cột câu đúng, không phải cột câu sai
  let fixing = false;
  for (const { text, no } of section.lines) {
    if (!text.startsWith('|')) fixing = false;
    if (text.startsWith('```')) { fence = !fence; passage.push(text); open = false; continue; }
    if (fence) { passage.push(text); continue; }
    if (!text.trim()) { open = false; if (passage.length) passage.push(''); continue; }
    if (text.startsWith('|')) {
      const cells = split(text).map(clean);
      if (cells[1] === 'Câu sai' && cells[2] === 'Câu đúng') fixing = true;
      if (fixing) {
        if (/^\d+$/.test(cells[0])) add(+cells[0], cells[3] ? `${cells[2]} — ${cells[3]}` : cells[2], no);
        open = false;
        continue;
      }
      // bảng nối: "| 1. từ | A. nghĩa |" hoặc "| 1 | từ | a | nghĩa |"
      const two = cells[0]?.match(/^(\d+)\.\s*(.*)$/);
      const right = two && cells[1]?.match(/^([A-La-l])\.\s*(.*)$/);
      if (right) pair(right[1], right[2]);
      else if (cells.length === 4 && /^\d+$/.test(cells[0]) && /^[A-La-l]$/.test(cells[2])) pair(cells[2], cells[3]);
      if (two) add(+two[1], two[2], no);
      else if (cells.length === 4 && /^\d+$/.test(cells[0])) add(+cells[0], cells[1], no);
      else passage.push(text);
      open = false;
      continue;
    }
    if (/^### /.test(text)) { passage = [text]; guide = ''; open = false; continue; }
    const words = readBank(text);
    if (words) { bank = words; open = false; continue; }
    // "Nghe: ..." dưới câu hỏi: máy đọc dòng này và không hiện ra
    const heard = text.match(/^\s*Nghe\s*:\s*(.+)$/);
    if (heard && item) { item.listen = clean(heard[1]); continue; }
    const note = text.match(/^[-*] Câu (\d+)\s*:\s*(.*)$/);
    if (note) {
      const target = groups[groups.length - 1].find((x) => x.num === +note[1]);
      if (target) target.note = clean(note[2]);
      continue;
    }
    const listed = clean(text).replace(/^[^:]*:\s*(?=a\.\s)/, '');
    if (/^[a-h]\.\s/.test(listed)) {
      for (const part of listed.split(/;\s*(?=[b-h]\.\s)/)) pair(part[0], part.slice(2).trim());
      open = false;
      continue;
    }
    const opt = clean(text).match(/^([A-H])\.\s+(.*)$/);
    if (opt && item) { item.options.push({ key: opt[1], text: opt[2] }); continue; }
    let found = false;
    for (const piece of splitInline(text)) {
      const m = piece.match(ITEM);
      if (m) { add(+(m[1] || m[2]), m[3], no); found = true; }
    }
    if (found) continue;
    if (/^\*\*.*\*\*:?\s*$/.test(text) || /^\*Hướng dẫn/.test(text)) { guide = clean(text).replace(/^\*|\*$/g, '').replace('Hướng dẫn:*', 'Hướng dẫn:'); open = false; continue; }
    if (open && item && !item.options.length) item.text += `\n${clean(text)}`;
    else passage.push(text);
  }
  return groups.filter((g) => g.length);
}

const SAMPLE = /^(Dịch|Viết lại|Đặt câu|Chuyển|Sửa lỗi|Mỗi câu sau có một lỗi|Chèn|Dùng|Đọc bảng)|biến đổi|nâng cấp|paraphrase|sửa lỗi|speaking/i;

export function sectionType(title, items) {
  const t = title.toLowerCase();
  if (/^bài mẫu:/.test(t)) return 'demo'; // đề viết, nói: chỉ có bài mẫu, không chấm
  if (/nối hai câu|câu thành một câu/.test(t)) return 'mau';
  if (/^chọn/.test(t) && !t.includes('(a') && items.length && items.every((i) => i.options.length > 1)) return 'tracnghiem';
  if (/nối|ghép|chọn câu trả lời \(a/.test(t)) return 'noi';
  if (/sắp xếp/.test(t)) return 'sapxep';
  if (/đọc hiểu|bài đọc|đọc bài|đọc .*trả lời|đọc .*viết/.test(t)) return 'doc';
  if (SAMPLE.test(title)) return 'mau';
  if (items.some((i) => i.options.length > 1 || /(^|\s)A\.\s.*\sB\.\s/.test(i.text))) return 'tracnghiem';
  if (/điền|cloze/.test(t)) return 'dien';
  if (/phân loại|xếp các từ/.test(t)) return 'phanloai';
  if (/^(viết|thêm dấu|đánh dấu)/.test(t)) return 'viet';
  return 'khac';
}

// Ghép đề với lời giải của cùng một bộ. files: [{name, text}]
export function parseDeck(files) {
  // file .json đã ghi sẵn từng câu kèm cách chấm, khỏi phải đoán từ chữ
  const ready = files.filter((f) => f.name.endsWith('.json')).flatMap((f) => JSON.parse(f.text).sections.map((s) => ({
    ...s, file: f.name, line: 1, qs: s.items.map(({ q, ...item }) => ({ item, q })),
  })));
  for (const s of ready) { for (const x of s.qs) x.section = s; s.items = s.qs.map((x) => x.item); }
  if (ready.length) return { sections: ready, errors: [] };
  const all = files.flatMap((f) => splitSections(f.text, f.name));
  const answers = new Map(all.filter((s) => s.answer).map((s) => [s.key, s]));
  const errors = [];
  const sections = [];
  for (const q of all.filter((s) => !s.answer)) {
    const groups = readItems(q);
    const a = answers.get(q.key);
    const found = a ? readItems(a) : [];
    const items = [];
    const type = sectionType(q.title, groups.flat());
    groups.forEach((group, g) => {
      for (const item of group) {
        const hit = found[g]?.find((x) => x.num === item.num);
        const answer = hit ? hit.text : '';
        const id = fnv1a(`${q.title}|${item.text}|${item.options.map((o) => o.text).join('|')}`).toString(36);
        items.push({ ...item, group: g, id, answer });
      }
    });
    const raw = q.lines.map((l) => l.text).join('\n').trim();
    let kind = type;
    if (!items.length && found.length && /\(\s*\d+\s*\)/.test(raw)) {
      const bank = q.lines.map((l) => readBank(l.text)).find(Boolean) || [];
      const passage = raw.split('\n').filter((l) => !readBank(l) && !l.startsWith('```')).join('\n').trim();
      for (const hit of found[0]) {
        const text = `Chỗ trống (${hit.num})`;
        items.push({ num: hit.num, text, options: [], line: q.line, group: 0, guide: '', bank, passage, answer: hit.text, id: fnv1a(`${passage}|${text}`).toString(36) });
      }
      kind = 'dien';
    }

    if (type === 'phanloai' && a) {
      if (!items.length) {
        for (const { text } of a.lines) {
          const m = text.match(/^\*\*(.+?):\*\*\s*(.+)$/);
          if (!m) continue;
          for (const word of m[2].split(/\s*[、,，]\s*/)) {
            const bare = word.replace(/\s*[(（].*?[)）]/g, '').trim();
            if (bare) items.push({ num: items.length + 1, text: bare, options: [], line: q.line, group: 0, answer: m[1], id: fnv1a(`${q.title}|${bare}`).toString(36) });
          }
        }
      }
      const cats = [...new Set(items.map((i) => i.answer).filter(Boolean))];
      if (cats.length > 1 && cats.length <= 8) items.forEach((i) => { i.cats = cats; });
    }

    // Bảng phân loại và đọc bảng: lời giải không đánh số từng câu.
    const whole = a && (!found.length || !items.length) ? a.lines.map((l) => l.text).join('\n').trim() : '';
    if (!items.length && type !== 'phanloai' && type !== 'demo') errors.push({ file: q.file, line: q.line, text: `${q.kind} ${q.num}: chưa tách được câu, xem trong đề` });
    if (!a) errors.push({ file: q.file, line: q.line, text: `${q.kind} ${q.num}: không thấy lời giải` });
    else if (!whole && type !== 'phanloai') {
      const missing = items.filter((i) => !i.answer);
      if (missing.length) {
        errors.push({
          file: q.file, line: missing[0].line,
          text: `${q.kind} ${q.num}: ${missing.length}/${items.length} câu không ghép được đáp án`,
        });
      }
    }
    sections.push({ raw, key: q.key, kind: q.kind, num: q.num, title: q.title, type: kind, items, whole, file: q.file, line: q.line });
  }
  return { sections, errors };
}
