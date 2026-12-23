// Sổ ghi chú: câu và từ bạn bấm lưu. Nút lưu dùng chung cho mọi màn.
import { all, put, del } from './kho.js';
import { keyOf } from './lich.js';
import { esc } from './md.js';
import { glyph } from './icons.js';

const saved = new Set();
export async function loadSaved() {
  // khóa bắt đầu bằng '_' là việc riêng của app (sổ ngày đã phát từ), không phải mục đã lưu
  const rows = (await all('so')).filter((r) => !r.key.startsWith('_'));
  saved.clear();
  for (const r of rows) saved.add(r.key);
  return rows.sort((a, b) => b.at - a.at);
}

const label = (on) => glyph(on ? 'daluu' : 'luu');
const hint = (on) => (on ? 'Đã lưu, bấm để bỏ' : 'Lưu');
export function saveButton(deck, qid) {
  const key = keyOf(deck, qid);
  const on = saved.has(key);
  return `<button type="button" class="chip save" data-luu="${esc(key)}" aria-pressed="${on}" aria-label="${hint(on)}" title="${hint(on)}">${label(on)}</button>`;
}

// Lúc bỏ lưu từng mục: để máy khác biết mà bỏ theo, không thêm lại.
const XOA = 'azur.xoaso';
export const tombs = () => { try { return JSON.parse(localStorage.getItem(XOA)) || {}; } catch { return {}; } };
export const saveTombs = (all) => { try { localStorage.setItem(XOA, JSON.stringify(all)); } catch { /* dùng tạm */ } };

globalThis.document?.addEventListener('click', async (e) => {
  const button = e.target.closest?.('[data-luu]');
  if (!button) return;
  const key = button.dataset.luu;
  const on = !saved.has(key);
  const cut = key.indexOf('|');
  try {
    if (on) await put('so', { key, deck: key.slice(0, cut), qid: key.slice(cut + 1), at: Date.now() });
    else { saveTombs({ ...tombs(), [key]: Date.now() }); await del('so', key); }
  } catch { return; }
  saved[on ? 'add' : 'delete'](key);
  for (const b of document.querySelectorAll('[data-luu]')) {
    if (b.dataset.luu !== key) continue;
    b.setAttribute('aria-pressed', String(on));
    b.innerHTML = label(on);
    b.title = hint(on);
    b.setAttribute('aria-label', hint(on));
  }
});
