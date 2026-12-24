// Bài kết thúc khóa HSK: mỗi cấp nhiều đề, đỗ hết các đề mới hoàn thành cấp.
// Làm như thi thật: đồng hồ 120 phút chạy theo giờ thật, không hiện đáp án cho tới khi nộp.
// Thoát giữa chừng thì bài đang làm được giữ lại trong máy.
import { esc, inline, markdown } from './md.js';
import { glyph } from './icons.js';
import { record, all } from './kho.js';
import { fnv1a } from './docfile.js';
import { beep } from './am.js';
import { burst } from './fx.js';
import { saveButton } from './so.js';
import { day } from './xu.js';

export const SO_DE = { 1: 5, 2: 6, 3: 7, 4: 8, 5: 9, 6: 10 };
export const DAT = 0.8;
export const PHUT = 120;

export const examFile = (cap, de) => `noidung/thicuoi/HSK${cap}_De${de}.md`;
export const finalDeck = (cap) => `hsk-Cuoi${cap}`;
export const finalCap = (deck) => Number(/^hsk-Cuoi(\d)$/.exec(deck)?.[1]) || 0;
// dòng kết quả của một đề; 'hsk/…' để Thống kê hiện được tên và lọc đúng tiếng
export const resultDeck = (cap, de) => `hsk/HSK ${cap} · đề ${de}`;

export function parseFinal(md) {
  const out = [];
  let passage = '';
  for (const block of md.replace(/\r/g, '').split(/\n(?=Câu \d+:|\*\*Bài đọc)/)) {
    if (block.startsWith('**Bài đọc')) { passage = block.replace(/^---\s*$/gm, '').trim(); continue; }
    const m = block.match(/^Câu (\d+):\s*([\s\S]*?)\nA\. /);
    if (!m) continue;
    const field = (name) => block.match(new RegExp(`^${name}: *(.+)`, 'm'))?.[1].trim() || '';
    const tag = field('Tag').split(',').pop().trim();
    out.push({
      num: +m[1],
      text: m[2].trim(),
      options: [...block.matchAll(/^([A-D])\. (.+)/gm)].map((o) => ({ key: o[1], text: o[2].trim() })),
      key: field('Đáp án'),
      explain: field('Giải thích'),
      tag,
      passage: tag === 'Đọc hiểu' ? passage : '',
    });
  }
  return out;
}

export const finalSection = (cap, de, qs) => {
  const section = { key: `d${de}`, kind: 'Đề', num: de, title: `Đề ${de}`, qs: [] };
  section.qs = qs.map((x) => ({
    item: { id: `cuoi-${cap}-${de}-${x.num}-${fnv1a(x.text).toString(36)}`, passage: x.passage },
    section,
    q: { kind: 'mc', text: x.text, options: x.options, keys: [x.key], note: '', explain: x.explain },
  }));
  return section;
};

// Mỗi đề: đã làm chưa, điểm cao nhất, đỗ chưa, hôm nay đã nộp chưa (nộp rồi thì mai mới làm lại).
export function standing(rows, cap, now = Date.now()) {
  return Array.from({ length: SO_DE[cap] }, (_, i) => {
    const mine = rows.filter((r) => r.kind === 'thi' && r.deck === resultDeck(cap, i + 1));
    const best = Math.max(0, ...mine.map((r) => { const [got, max] = String(r.given).split('/').map(Number); return max ? got / max : 0; }));
    return { de: i + 1, tried: mine.length > 0, best, passed: mine.some((r) => r.ok), today: mine.some((r) => r.at && day(r.at) === day(now)) };
  });
}
export const finalState = async (cap) => {
  const list = standing(await all('luot'), cap);
  const passed = list.filter((x) => x.passed).length;
  return { list, passed, total: list.length, done: passed === list.length };
};

// Ưu tiên đề chưa làm, rồi tới đề chưa đỗ; đỗ hết thì đề nào cũng được. 0: hôm nay không còn đề.
export function pickFinal(list, rand = Math.random) {
  const open = list.filter((x) => !x.today);
  const from = [open.filter((x) => !x.tried), open.filter((x) => !x.passed), open].find((a) => a.length);
  return from ? from[Math.floor(rand() * from.length)].de : 0;
}

// ----- bài đang làm, giữ trong máy -----
const key = (cap) => `ocaso-cuoi-${cap}`;
export const pending = (cap) => {
  try { const d = JSON.parse(localStorage.getItem(key(cap))); return d && SO_DE[cap] >= d.de && d.end ? d : null; } catch { return null; }
};
const keep = (cap, draft) => { try { localStorage.setItem(key(cap), JSON.stringify(draft)); } catch { /* máy không cho lưu */ } };
export const begin = (cap, de) => keep(cap, { de, end: Date.now() + PHUT * 60000, given: {} });
const drop = (cap) => { try { localStorage.removeItem(key(cap)); } catch { /* bỏ qua */ } };

const pct = (x) => Math.floor(x * 100);
const top = (title, back) => `<header class="top"><a class="key" href="${back}" aria-label="Quay lại">${glyph('lui')}</a><h1>${esc(title)}</h1><a class="key" href="#/caidat" aria-label="Cài đặt">${glyph('cai')}</a></header>`;

export function introHtml(cap, state, draft) {
  const wait = !draft && state.list.every((x) => x.today);
  const next = draft ? `▶ Làm tiếp đề ${draft.de}` : wait ? 'Mai mới làm lại được' : state.done ? '▶ Thi lại một đề' : '▶ Bắt đầu thi';
  return `${top(`Kết thúc HSK ${cap}`, `#/hoc/hsk/HSK%20${cap}`)}
  <section class="card center"><p><b>${state.done ? `✔ Đã hoàn thành HSK ${cap}` : `Đã đỗ ${state.passed}/${state.total} đề`}</b></p>
  <p class="hint">Đỗ hết ${state.total} đề (mỗi đề đúng từ ${DAT * 100}%) thì hoàn thành cấp · ${PHUT} phút một đề<br>Đề đã nộp thì sang ngày mới mới làm lại được</p></section>
  <button class="big" data-act="cuoi"${wait ? ' disabled' : ''}>${next}</button>
  <section class="card">${state.list.map((x) => `<p class="row"><span>Đề ${x.de}${x.today ? ' <small>· mai làm lại</small>' : ''}</span><b class="${x.passed ? 'good' : x.tried ? 'bad' : ''}">${x.passed ? `✔ ${pct(x.best)}%` : x.tried ? `${pct(x.best)}%` : 'Chưa làm'}</b></p>`).join('')}</section>`;
}

let timer = null;
export function stopFinal() {
  if (timer === null) return;
  clearInterval(timer); timer = null;
  document.documentElement.classList.remove('dangthi');
}

const clock = (ms) => `${Math.floor(ms / 60000)}:${String(Math.floor(ms / 1000) % 60).padStart(2, '0')}`;

// section: đề đã đọc (finalSection); draft: bài đang làm
export function runFinal(box, { cap, section, draft, back }) {
  const qs = section.qs;
  let last = '';
  const cards = qs.map((e, n) => {
    const passage = e.item.passage && e.item.passage !== last ? `<article class="card md passage">${markdown(e.item.passage)}</article>` : '';
    last = e.item.passage;
    return `${passage}<section class="card ask exq" data-n="${n}"><p class="stem"><b class="no">${n + 1}</b> ${esc(e.q.text).replace(/\n/g, '<br>')}</p>
      <div class="answers">${e.q.options.map((o) => `<button class="pick" data-v="${o.key}" aria-pressed="${draft.given[n] === o.key}"><b>${o.key}</b><span>${esc(o.text)}</span></button>`).join('')}</div></section>`;
  }).join('');
  box.innerHTML = `<header class="top sticky"><a class="key" href="${back}" aria-label="Thoát, giữ bài" title="Thoát, giữ bài">${glyph('dong')}</a><h1>HSK ${cap} · đề ${draft.de}</h1><span class="key time" role="timer"></span></header>
    <p class="card center">${qs.length} câu · đúng từ ${Math.ceil(qs.length * DAT)} câu là đỗ<br><small>Thoát ra bài vẫn được giữ, đồng hồ vẫn chạy.</small></p>
    <button class="big plain skip"></button>
    <div class="exam-list final">${cards}</div>
    <p class="need center" aria-live="polite"></p><button class="big submit">Nộp bài</button>`;
  document.documentElement.classList.add('dangthi');
  const blanks = () => qs.map((_, n) => n).filter((n) => !draft.given[n]);
  const skip = box.querySelector('.skip');
  const count = () => {
    const left = blanks().length;
    skip.textContent = left ? `Đã làm ${qs.length - left}/${qs.length} · tới câu chưa làm` : `Đã làm đủ ${qs.length} câu`;
  };
  count();
  skip.addEventListener('click', () => {
    const n = blanks()[0];
    (n === undefined ? box.querySelector('.submit') : box.querySelector(`.exq[data-n="${n}"]`)).scrollIntoView({ block: 'center' });
  });
  let warned = false;
  box.querySelector('.exam-list').addEventListener('click', (ev) => {
    const b = ev.target.closest('.pick');
    if (!b) return;
    const el = b.closest('.exq');
    el.querySelectorAll('.pick').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
    draft.given[el.dataset.n] = b.dataset.v;
    keep(cap, draft);
    warned = false;
    count();
  });

  const submit = async (timeUp) => {
    const left = blanks().length;
    if (!timeUp && left && !warned) { warned = true; box.querySelector('.need').textContent = `Còn ${left} câu chưa trả lời. Bấm lần nữa để nộp.`; return; }
    stopFinal();
    drop(cap);
    const rows = qs.map((e, n) => {
      const given = draft.given[n] || '';
      return { e, given, ok: given === e.q.keys[0] };
    });
    const got = rows.filter((r) => r.ok).length;
    const need = Math.ceil(qs.length * DAT);
    const passed = got >= need;
    const wrong = rows.filter((r) => !r.ok);
    const text = (e, k) => { const o = e.q.options.find((x) => x.key === k); return o ? `${k}. ${o.text}` : ''; };
    box.innerHTML = `<header class="top"><a class="key" href="${back}" aria-label="Thoát">${glyph('dong')}</a><h1>HSK ${cap} · đề ${draft.de}</h1><span class="key ghost"></span></header>
      <section class="card score"><b>${got}/${qs.length}</b>câu đúng · <span class="${passed ? 'good' : 'bad'}">${passed ? 'Đỗ' : `Chưa đỗ (cần ${need})`}</span>${timeUp ? '<p>Hết giờ.</p>' : ''}<p class="done-level"></p></section>
      <a class="big" href="${back}">Xong</a>
      ${wrong.length ? `<h2 class="sub">Xem lại ${wrong.length} câu sai</h2>` : ''}
      ${wrong.map((w) => `<article class="card q"><p>${esc(w.e.q.text).replace(/\n/g, '<br>')}</p><p class="bad">Bạn trả lời: ${esc(text(w.e, w.given) || '(bỏ trống)')}</p><p class="good">Đáp án: ${esc(text(w.e, w.e.q.keys[0]))}</p>${w.e.q.explain ? `<p class="explain">${inline(w.e.q.explain)}</p>` : ''}${saveButton(finalDeck(cap), w.e.item.id)}</article>`).join('')}`;
    if (passed) burst(box.querySelector('.score'), 50);
    beep(passed ? [523, 659, 784, 1047, 1319] : [330, 262]);
    scrollTo(0, 0);
    // kết quả đề ghi trước: lỡ đóng app khi đang ghi từng câu thì điểm vẫn còn
    await record({ qid: `cuoi-${cap}-${draft.de}`, deck: resultDeck(cap, draft.de), sec: 'thi', kind: 'thi', given: `${got}/${qs.length}`, ok: passed });
    const state = await finalState(cap);
    const note = box.querySelector('.done-level');
    if (note) note.textContent = state.done && passed ? `✿ Bạn đã hoàn thành HSK ${cap}!` : `Đã đỗ ${state.passed}/${state.total} đề của HSK ${cap}`;
    // câu bỏ trống không tính là sai, kẻo một đề bỏ dở đổ hơn trăm câu vào mục ôn
    for (const r of rows.filter((x) => x.given)) await record({ qid: r.e.item.id, deck: finalDeck(cap), sec: section.key, kind: 'mc', given: r.given, ok: r.ok, exam: true });
  };
  box.querySelector('.submit').addEventListener('click', () => submit(false));

  const tick = () => {
    const left = draft.end - Date.now();
    const el = box.querySelector('.time');
    if (!el) return;
    el.textContent = clock(Math.max(0, left));
    el.classList.toggle('hurry', left < 60000);
    if (left <= 0) submit(true);
  };
  clearInterval(timer);
  timer = setInterval(tick, 500);
  tick();
  scrollTo(0, 0);
}
