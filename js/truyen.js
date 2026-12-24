// Truyện đọc theo cấp HSK: đọc file Markdown, dựng màn đọc và câu hỏi đọc hiểu.
import { esc, cells, markdown } from './md.js';
import { glyph } from './icons.js';
import { speak, hush, chiChu, noVoice } from './doc.js';
import { get } from './caidat.js';
import { saveButton } from './so.js';
import { record } from './kho.js';
import { beep } from './am.js';
import { burst } from './fx.js';
import { fnv1a } from './docfile.js';

export const CAP = [1, 2, 3, 4, 5, 6];
export const storyFile = (cap) => `noidung/truyen/HSK${cap}.md`;
export const storyDeck = (cap) => `hsk-Truyen${cap}`;
export const storyCap = (deck) => Number(/^hsk-Truyen(\d)$/.exec(deck)?.[1]) || 0;

// phần "### tên" của một truyện
const part = (block, name) => block.split(/^### /m).find((p) => p.startsWith(name))?.replace(/^.*\n/, '').replace(/^---\s*$/m, '').trim() || '';
const paras = (text) => text.split(/\n\s*\n/).map((p) => p.trim()).filter(Boolean);

export function parseStories(md) {
  return md.replace(/\r/g, '').split(/^## (?=Truyện \d+:)/m).slice(1).map((block) => {
    const [, num, name] = block.match(/^Truyện (\d+):\s*(.+)/);
    const [zh, ...viet] = name.split(' – ');
    const words = part(block, 'Từ mới').split('\n').filter((l) => l.startsWith('|')).slice(2).map(cells)
      .map(([word, pinyin, pos, meaning]) => ({ word, pinyin, pos, meaning }));
    const questions = part(block, 'Câu hỏi').split(/^Câu \d+:\s*/m).slice(1).map((q) => {
      const lines = q.split('\n');
      return {
        text: lines[0].trim(),
        options: lines.map((l) => l.match(/^([A-D])\. (.+)/)).filter(Boolean).map((m) => ({ key: m[1], text: m[2].trim() })),
        key: q.match(/^Đáp án:\s*([A-D])/m)?.[1] || '',
        explain: q.match(/^Giải thích:\s*(.+)/m)?.[1] || '',
      };
    });
    return {
      num: +num, zh: zh.trim(), viet: viet.join(' – ').trim(),
      topic: block.match(/Chủ đề:\s*([^*\n]+)/)?.[1].trim() || '',
      text: paras(part(block, 'Bài đọc')), pinyin: paras(part(block, 'Phiên âm')), dich: paras(part(block, 'Dịch')),
      words, notes: part(block, 'Điểm ngữ pháp'), questions,
    };
  });
}

// mỗi truyện là một "bài" để làm câu hỏi, lưu sổ và ôn lại như các bài khác
export const storySections = (cap, stories) => stories.map((s) => {
  const section = { key: `t${s.num}`, kind: 'Truyện', num: s.num, title: s.zh, qs: [] };
  section.qs = s.questions.map((q, n) => ({
    item: { id: `truyen-${cap}-${s.num}-${fnv1a(q.text).toString(36)}-${n}` },
    section,
    q: { kind: 'mc', text: q.text, options: q.options, keys: [q.key], note: '', explain: q.explain },
  }));
  return section;
});

export const storyRead = (section, ok) => section.qs.filter((x) => ok.has(x.item.id)).length >= section.qs.length * 0.8;

const loa = (say) => `<button class="chip ico-btn" data-read="${esc(say)}" aria-label="Nghe" title="Nghe">${glyph('loa')}</button>`;

// ba nút dưới truyện: bấm đâu hiện đó, bấm lại thì ẩn
const PHAN = [
  ['tu', 'Từ vựng', '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M8 16l4-8 4 8M9.5 13h5"/>'],
  ['np', 'Ngữ pháp', '<path d="M4 7h4a2.5 2.5 0 1 1 5 0h4v4a2.5 2.5 0 1 1 0 5v4H4v-4.5a2.5 2.5 0 1 0 0-5z"/>'],
  ['hoi', 'Câu hỏi', '<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.7.3-1 .9-1 1.7M12 17h.01"/>'],
];
const nutPhan = ([id, ten, d]) => `<button type="button" class="chip" data-phan="${id}" aria-pressed="false" aria-label="${ten}" title="${ten}"><svg viewBox="0 0 24 24" aria-hidden="true">${d}</svg></button>`;

export function readerHtml(cap, s) {
  return `<div class="truyen-man"><div class="truyen-trai"><div class="chips"><button class="chip" data-show="py" aria-pressed="false">Pinyin</button><button class="chip" data-show="vi" aria-pressed="false">Dịch</button>${loa(s.text.join(' '))}</div>
  <article class="card passage truyen">${s.text.map((p, i) => `<div class="doan"><p class="han" lang="zh">${esc(p)}</p>${s.pinyin[i] ? `<p class="sound" data-py hidden>${esc(s.pinyin[i])}</p>` : ''}${s.dich[i] ? `<p data-vi hidden>${esc(s.dich[i])}</p>` : ''}${loa(p)}</div>`).join('')}</article>
  <p class="need say-note" aria-live="polite"></p>
  </div><div class="truyen-phai"><div class="truyen-nut">${PHAN.filter(([id]) => id !== 'np' || s.notes).map(nutPhan).join('')}</div>
  <div class="list vocab" data-o="tu" hidden>${s.words.map((w) => `<article class="card"><p><b class="word">${esc(w.word)}</b> <span class="sound">${esc(w.pinyin)}</span> <small>${esc(w.pos)}</small></p><p>${esc(w.meaning)}</p><div class="tools">${loa(w.word)}${saveButton('kho', `tu-${w.word}`)}</div></article>`).join('')}</div>
  ${s.notes ? `<article class="card md" data-o="np" hidden>${markdown(s.notes)}</article>` : ''}
  <div class="truyen-hoi" data-o="hoi" hidden></div></div></div>`;
}

// làm câu hỏi ngay dưới truyện, từng câu một; kết quả ghi như mọi bài khác
function hoiDap(o, cap, section) {
  let at = 0; let dung = 0;
  const cauHoi = () => {
    const { item, q } = section.qs[at];
    o.innerHTML = `<section class="card ask"><p class="hint">Câu ${at + 1}/${section.qs.length}</p><p class="stem">${esc(q.text)}</p>${saveButton(storyDeck(cap), item.id)}
      <div class="answers">${q.options.map((x) => `<button type="button" class="pick" data-v="${x.key}"><b>${x.key}</b><span>${esc(x.text)}</span></button>`).join('')}</div><div class="feedback" aria-live="polite"></div></section>`;
    o.querySelectorAll('.pick').forEach((b) => b.addEventListener('click', () => {
      const ok = q.keys.includes(b.dataset.v);
      if (ok) dung += 1;
      record({ qid: item.id, deck: storyDeck(cap), sec: section.key, kind: q.kind, given: [b.dataset.v], ok });
      o.querySelectorAll('.pick').forEach((x) => { x.disabled = true; if (q.keys.includes(x.dataset.v)) x.classList.add('right'); else if (x === b) x.classList.add('wrong'); });
      const het = at + 1 >= section.qs.length;
      o.querySelector('.feedback').innerHTML = `<div class="verdict ${ok ? 'right' : 'wrong'}">${ok ? '★ Chính xác!' : '✖ Chưa đúng'}</div>${q.explain ? `<p class="explain">${esc(q.explain)}</p>` : ''}<button type="button" class="big">${het ? 'Xem kết quả' : 'Câu tiếp'}</button>`;
      beep(ok ? [523, 659, 784, 1047] : [196, 147]);
      if (ok) burst(o.querySelector('.verdict'), 18);
      o.querySelector('.feedback .big').addEventListener('click', () => { at += 1; if (het) ketQua(); else cauHoi(); });
      o.querySelector('.feedback .big').scrollIntoView({ block: 'nearest' });
    }));
  };
  const ketQua = () => {
    o.innerHTML = `<section class="card score"><b>${dung}/${section.qs.length}</b>câu đúng</section><button type="button" class="big">Làm lại</button>`;
    o.querySelector('button').addEventListener('click', () => { at = 0; dung = 0; cauHoi(); });
  };
  cauHoi();
}

export function bindReader(main, cap, section) {
  // gắn vào khung của màn đọc: #man còn mãi nên gắn thẳng vào đó sẽ bị chồng lên nhau
  const box = main.querySelector('.truyen-man');
  if (!box) return;
  let playing = '';
  box.addEventListener('click', (e) => {
    const nut = e.target.closest('[data-phan]');
    if (nut) {
      const mo = nut.getAttribute('aria-pressed') !== 'true';
      box.querySelectorAll('[data-phan]').forEach((x) => { const on = mo && x === nut; x.setAttribute('aria-pressed', String(on)); x.classList.toggle('on', on); });
      box.querySelectorAll('[data-o]').forEach((o) => { o.hidden = !(mo && o.dataset.o === nut.dataset.phan); });
      const hoi = box.querySelector('[data-o="hoi"]');
      if (mo && nut.dataset.phan === 'hoi' && !hoi.firstChild) hoiDap(hoi, cap, section); // giữ nguyên chỗ đang làm khi đổi qua lại
      return;
    }
    const show = e.target.closest('[data-show]');
    if (show) {
      const on = show.getAttribute('aria-pressed') !== 'true';
      show.setAttribute('aria-pressed', String(on));
      show.classList.toggle('on', on);
      box.querySelectorAll(`[data-${show.dataset.show}]`).forEach((p) => { p.hidden = !on; });
      return;
    }
    const b = e.target.closest('[data-read]');
    if (!b) return;
    // bấm lại nút đang đọc thì dừng
    if (playing === b.dataset.read) { playing = ''; hush(); return; }
    playing = b.dataset.read;
    const mine = playing;
    // câu dài giữ dấu câu để giọng đọc biết ngắt
    const say = b.closest('.vocab') ? chiChu(playing) : playing;
    speak(say, 'zh', Number(get('tocdo')) || 0.85, (st) => {
      if (st === 'end' && playing === mine) playing = '';
      if (st === 'none') { playing = ''; const note = box.querySelector('.say-note'); if (note) note.textContent = noVoice('zh'); }
    });
  });
}
