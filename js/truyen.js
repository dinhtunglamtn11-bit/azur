// Truyện đọc theo cấp HSK: đọc file Markdown, dựng màn đọc và câu hỏi đọc hiểu.
import { esc, cells, markdown } from './md.js';
import { glyph } from './icons.js';
import { speak, hush, chiChu, noVoice } from './doc.js';
import { get } from './caidat.js';
import { saveButton } from './so.js';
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

export function readerHtml(cap, s, section, ok) {
  const url = `#/truyen/${cap}/${s.num}`;
  return `<div class="truyen-man"><div class="chips"><button class="chip" data-show="py" aria-pressed="false">Pinyin</button><button class="chip" data-show="vi" aria-pressed="false">Dịch</button>${loa(s.text.join(' '))}</div>
  <article class="card passage truyen">${s.text.map((p, i) => `<div class="doan"><p class="han" lang="zh">${esc(p)}</p>${s.pinyin[i] ? `<p class="sound" data-py hidden>${esc(s.pinyin[i])}</p>` : ''}${s.dich[i] ? `<p data-vi hidden>${esc(s.dich[i])}</p>` : ''}${loa(p)}</div>`).join('')}</article>
  <p class="need say-note" aria-live="polite"></p>
  <h2 class="sub center">Từ mới</h2>
  <div class="list vocab">${s.words.map((w) => `<article class="card"><p><b class="word">${esc(w.word)}</b> <span class="sound">${esc(w.pinyin)}</span> <small>${esc(w.pos)}</small></p><p>${esc(w.meaning)}</p><div class="tools">${loa(w.word)}${saveButton('kho', `tu-${w.word}`)}</div></article>`).join('')}</div>
  ${s.notes ? `<h2 class="sub center">Ngữ pháp đáng chú ý</h2><article class="card md">${markdown(s.notes)}</article>` : ''}
  <a class="big" href="${url}/lam">${storyRead(section, ok) ? '✔ Làm lại' : '▶ Làm'} câu hỏi (${section.qs.length} câu)</a></div>`;
}

export function bindReader(main) {
  // gắn vào khung của màn đọc: #man còn mãi nên gắn thẳng vào đó sẽ bị chồng lên nhau
  const box = main.querySelector('.truyen-man');
  if (!box) return;
  let playing = '';
  box.addEventListener('click', (e) => {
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
