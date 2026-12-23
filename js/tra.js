// Tra từ khi làm bài: ấn giữ vào chữ, hoặc bật nút 📖 rồi chạm vào chữ.
import { lookupAt, langOf, isCJK } from './tudien.js';
import { get } from './caidat.js';
import { speak, noVoice, chiChu } from './doc.js';
import { openPad } from './viet.js';
import { esc } from './md.js';
import { beep } from './am.js';
import { icon, glyph } from './icons.js';
import { saveButton } from './so.js';

const AREA = '.stem, .passage, .answers, .md, .q, .transcript, .feedback, .vocab';
let getDict = null;
let mode = false;
let timer = 0;
let swallow = false;

export function initLookup(provider) {
  getDict = provider;
  const fab = document.createElement('button');
  fab.id = 'tra';
  fab.className = 'key';
  fab.setAttribute('aria-pressed', 'false');
  fab.setAttribute('aria-label', 'Tra từ');
  fab.innerHTML = icon('tu');
  fab.addEventListener('click', () => setMode(!mode));
  document.body.append(fab);

  let from = null;
  document.addEventListener('pointerdown', (e) => {
    swallow = false;
    clearTimeout(timer);
    if (mode || !e.target.closest(AREA) || e.target.closest('input, textarea, #sheet, .exam-list, .save')) return; // đang thi thì không tra
    from = [e.clientX, e.clientY];
    timer = setTimeout(() => { swallow = true; show(e.clientX, e.clientY, e.target); }, 450);
  }, true);
  document.addEventListener('pointermove', (e) => {
    if (from && Math.hypot(e.clientX - from[0], e.clientY - from[1]) > 10) clearTimeout(timer);
  }, true);
  for (const type of ['pointerup', 'pointercancel']) document.addEventListener(type, () => clearTimeout(timer), true);
  document.addEventListener('contextmenu', (e) => { if (swallow) e.preventDefault(); }, true);
  // đang tra thì cú chạm không được chọn đáp án
  window.addEventListener('click', (e) => {
    const inArea = e.target.closest(AREA) && !e.target.closest('#sheet, .save');
    if (!swallow && !(mode && inArea)) return;
    e.preventDefault();
    e.stopPropagation();
    if (mode && !swallow) show(e.clientX, e.clientY, e.target);
    swallow = false;
  }, true);
}

export function setLookupVisible(on) {
  const fab = document.getElementById('tra');
  if (fab) fab.hidden = !on;
  if (!on) setMode(false);
  closeSheet();
}

function setMode(on) {
  mode = on;
  document.documentElement.classList.toggle('looking', on);
  document.getElementById('tra')?.setAttribute('aria-pressed', String(on));
}

// Vị trí ký tự nằm dưới ngón tay.
function charAt(x, y, target) {
  const hit = (node) => {
    const range = document.createRange();
    for (let i = 0; i < node.length; i++) {
      range.setStart(node, i);
      range.setEnd(node, i + 1);
      for (const r of range.getClientRects()) if (x >= r.left - 1 && x <= r.right + 1 && y >= r.top && y <= r.bottom) return i;
    }
    return -1;
  };
  const walk = document.createTreeWalker(target, NodeFilter.SHOW_TEXT);
  for (let node = walk.nextNode(); node; node = walk.nextNode()) {
    const at = hit(node);
    if (at >= 0) return { text: node.data, at };
  }
  return null;
}

export function closeSheet() { document.getElementById('sheet')?.remove(); }

async function show(x, y, target) {
  const spot = charAt(x, y, target);
  if (!spot || !/\p{L}/u.test(spot.text[spot.at])) return;
  const dict = await getDict(langOf(spot.text));
  const { term, hits } = lookupAt(dict, spot.text, spot.at);
  if (!term) return;
  closeSheet();
  beep([784, 988]);
  const sheet = document.createElement('div');
  sheet.id = 'sheet';
  sheet.setAttribute('role', 'dialog');
  sheet.setAttribute('aria-label', 'Tra từ');
  const row = (e) => `<div class="entry"><p><b class="word">${esc(e.word)}</b> <span class="sound">${esc(e.pinyin)}</span> <small>${esc(e.pos)}</small></p><p>${esc(e.meaning)}</p>
    <div class="chips"><button class="chip ico-btn" data-say="${esc(e.word)}" aria-label="Nghe" title="Nghe">${glyph('loa')}</button>${isCJK(e.word) && get('tieng') === 'Trung' ? `<button class="chip" data-write="${esc(e.word)}">✍ Tập viết</button>` : ''}${saveButton('kho', `tu-${e.word}`)}</div></div>`;
  sheet.innerHTML = `<div class="card sheet"><button class="key close" aria-label="Đóng">${glyph('dong')}</button>${hits.length ? hits.map(row).join('')
    : `<div class="entry"><p><b class="word">${esc(term)}</b></p><p>Từ này chưa có trong bảng từ vựng của bạn.</p><div class="chips"><button class="chip ico-btn" data-say="${esc(term)}" aria-label="Nghe" title="Nghe">${glyph('loa')}</button></div></div>`}<p class="say-note hint"></p></div>`;
  sheet.addEventListener('click', (e) => {
    const b = e.target.closest('button');
    if (e.target === sheet || b?.classList.contains('close')) { closeSheet(); return; }
    if (b?.dataset.say) {
      speak(chiChu(b.dataset.say), langOf(b.dataset.say), 0.85, (s) => { if (s === 'none') sheet.querySelector('.say-note').textContent = noVoice(langOf(b.dataset.say)); });
    }
    if (b?.dataset.write) { closeSheet(); openPad(b.dataset.write, hits.find((h) => h.word === b.dataset.write)); }
  });
  document.body.append(sheet);
}

addEventListener('keydown', (e) => { if (e.key === 'Escape') closeSheet(); });
