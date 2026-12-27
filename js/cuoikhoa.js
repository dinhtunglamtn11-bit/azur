// Bài kết thúc khóa: mỗi cấp HSK (và giai đoạn 2, 3 của tiếng Hàn, Nhật, Pháp) có đề riêng, đỗ hết các đề mới hoàn thành.
// Làm như thi thật: đồng hồ (120 đến 210 phút tùy cấp) chạy theo giờ thật, không hiện đáp án cho tới khi nộp.
// Thoát giữa chừng thì bài đang làm được giữ lại trong máy.
import { esc, inline, markdown } from './md.js';
import { glyph } from './icons.js';
import { record, all } from './kho.js';
import { fnv1a } from './docfile.js';
import { beep } from './am.js';
import { burst } from './fx.js';
import { saveButton } from './so.js';
import { day } from './xu.js';
import { heSale } from './sale.js';
import { DE_KHOA, laDeKhoa, heSoDe } from './cauhinh.js';
import { BO, boCua } from './xubo.js';
import { grade, rightAnswer } from './cham.js';
import { speak, noVoice } from './doc.js';

// 'cap' là số cấp HSK (1..6), hoặc 'topik-2', 'jlpt-3'… là đề cuối giai đoạn của tiếng Hàn, Nhật, Pháp.
// 'topik-3t'… là bài luyện thêm của giai đoạn 3 (có nghe, tự luận): không bắt buộc, không tính hoàn thành.
const NGOAI = ['topik', 'jlpt', 'delf'];
export const SO_DE = { 1: 5, 2: 6, 3: 7, 4: 8, 5: 9, 6: 10, ...Object.fromEntries(NGOAI.flatMap((m) => [[`${m}-2`, 5], [`${m}-3`, 5], [`${m}-3t`, 1]])) };
export const DAT = 0.8;
export const PHUT = { 1: 120, 2: 120, 3: 120, 4: 150, 5: 180, 6: 210, ...Object.fromEntries(NGOAI.flatMap((m) => [[`${m}-2`, 150], [`${m}-3`, 150], [`${m}-3t`, 150]])) };

export const capOf = (s) => (!(s in SO_DE) ? 0 : /^\d$/.test(s) ? +s : s);
export const laHsk = (cap) => typeof cap === 'number';
const tach = (cap) => String(cap).split('-'); // ['topik', '2']
const gdOf = (cap) => parseInt(tach(cap)[1], 10);
export const laThem = (cap) => String(cap).endsWith('t');
export const mucOf = (cap) => (laHsk(cap) ? 'hsk' : tach(cap)[0]);
export const nhomOf = (cap) => (laHsk(cap) ? `HSK ${cap}` : `Giai đoạn ${gdOf(cap)}`);
export const ten = (cap) => (laHsk(cap) ? `HSK ${cap}` : `${tach(cap)[0].toUpperCase()} giai đoạn ${gdOf(cap)}${laThem(cap) ? ' luyện thêm' : ''}`);
export const datCua = () => DAT;
const veDuong = (cap) => `#/hoc/${mucOf(cap)}/${encodeURIComponent(nhomOf(cap))}`;

export const examFile = (cap, de) => {
  if (laHsk(cap)) return `noidung/thicuoi/HSK${cap}_De${de}.md`;
  const ten = `${mucOf(cap).toUpperCase()}_GD${gdOf(cap)}_De${de}`;
  return laThem(cap) ? `noidung/thicuoi/BaiTap_${ten}.json` : `noidung/thicuoi/${ten}.md`;
};
export const finalDeck = (cap) => (laHsk(cap) ? `hsk-Cuoi${cap}` : `${tach(cap)[0]}-Cuoi${tach(cap)[1]}`);
export const finalCap = (deck) => {
  const m = /^(hsk|topik|jlpt|delf)-Cuoi(\dt?)$/.exec(deck);
  return !m ? 0 : m[1] === 'hsk' ? +m[2] : `${m[1]}-${m[2]}`;
};
// dòng kết quả của một đề; 'muc/…' để Thống kê hiện được tên và lọc đúng tiếng
export const resultDeck = (cap, de) => `${mucOf(cap)}/${ten(cap)} · đề ${de}`;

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
  section.qs = qs.map((x) => (x.q
    // bài cuối giai đoạn 3 đã ghi sẵn dạng câu hỏi
    ? { item: { id: `cuoi-${cap}-${de}-${x.id}`, passage: x.passage }, section, q: x.q.kind === 'match' ? { ...x.q, left: x.q.left.map((l) => ({ ...l, id: `cuoi-${l.id}` })) } : x.q }
    : { item: { id: `cuoi-${cap}-${de}-${x.num}-${fnv1a(x.text).toString(36)}`, passage: x.passage }, section, q: { kind: 'mc', text: x.text, options: x.options, keys: [x.key], note: '', explain: x.explain } }));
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
export const begin = (cap, de) => keep(cap, { de, end: Date.now() + PHUT[cap] * 60000, given: {} });
const drop = (cap) => { try { localStorage.removeItem(key(cap)); } catch { /* bỏ qua */ } };

const pct = (x) => Math.floor(x * 100);
const top = (title, back) => `<header class="top"><a class="key" href="${back}" aria-label="Quay lại">${glyph('lui')}</a><h1>${esc(title)}</h1><a class="key" href="#/caidat" aria-label="Cài đặt">${glyph('cai')}</a></header>`;

export function introHtml(cap, state, draft, tuLuan = []) {
  const wait = !draft && state.list.every((x) => x.today);
  const next = draft ? `▶ Làm tiếp đề ${draft.de}` : wait ? 'Mai mới làm lại được' : state.done ? '▶ Thi lại một đề' : '▶ Bắt đầu thi';
  const them = `${cap}t`;
  return `${top(laThem(cap) ? ten(cap) : `Kết thúc ${ten(cap)}`, laThem(cap) ? `#/cuoi/${String(cap).slice(0, -1)}` : veDuong(cap))}
  <section class="card center"><p><b>${state.done ? `✔ Đã hoàn thành ${ten(cap)}` : `Đã đỗ ${state.passed}/${state.total} đề`}</b></p>
  <p class="hint">${laThem(cap) ? `Bài không bắt buộc, có phần nghe và tự luận · đúng từ ${datCua(cap) * 100}% là đạt` : `Đỗ hết ${state.total} đề (mỗi đề đúng từ ${datCua(cap) * 100}%) thì hoàn thành ${laHsk(cap) ? 'cấp' : 'giai đoạn'}`} · ${PHUT[cap]} phút một đề<br>Đề đã nộp thì sang ngày mới mới làm lại được</p></section>
  <button class="big" data-act="cuoi"${wait ? ' disabled' : ''}>${next}</button>
  <section class="card">${state.list.map((x) => `<p class="row"><span>Đề ${x.de}${x.today ? ' <small>· mai làm lại</small>' : ''}</span><b class="${x.passed ? 'good' : x.tried ? 'bad' : ''}">${x.passed ? `✔ ${pct(x.best)}%` : x.tried ? `${pct(x.best)}%` : 'Chưa làm'}</b></p>`).join('')}</section>${them in SO_DE ? `<a class="big plain" href="#/cuoi/${them}">📘 Bài luyện thêm (nghe, tự luận)</a>` : ''}${tuLuanHtml(tuLuan)}`;
}

// phần tự luận của bài cuối giai đoạn 3: tự làm rồi xem mẫu, không chấm
export const tuLuanHtml = (list) => (list.length ? `<details class="card"><summary>✍ Phần tự luận (${list.length} đề, không chấm)</summary>${list.map((x, i) => `<article class="tl"><p><b>${i + 1}.</b> ${esc(x.text)}</p><details><summary>Xem mẫu</summary>${markdown(x.sample)}</details></article>`).join('')}</details>` : '');

let timer = null;
export function stopFinal() {
  if (timer === null) return;
  clearInterval(timer); timer = null;
  document.documentElement.classList.remove('dangthi');
}

const clock = (ms) => `${Math.floor(ms / 60000)}:${String(Math.floor(ms / 1000) % 60).padStart(2, '0')}`;

// ----- từng dạng câu trong đề: vẽ ô trả lời, biết đã làm chưa, chấm -----
// xáo cố định theo chữ để vẽ lại vẫn y nguyên, mà thứ tự không lộ đáp án
const xao = (list, chu) => [...list].sort((a, b) => fnv1a(chu(a)) - fnv1a(chu(b)));
const nut = (o, chon) => `<button class="pick" data-v="${o.key}" aria-pressed="${chon === o.key}">${o.nhan ? '' : `<b>${o.key}</b>`}<span>${esc(o.text)}</span></button>`;
const DS = [{ key: 'Đ', text: 'Đúng', nhan: true }, { key: 'S', text: 'Sai', nhan: true }];
const manh = (q, given) => {
  const da = given || [];
  return `<div class="built tiles">${da.map((k) => `<button class="chip" data-bo="${k}">${esc(q.tokens[k])}</button>`).join('')}</div>
    <div class="bank tiles">${xao(q.tokens.map((_, k) => k), (k) => `${q.tokens[k]}${k}`).filter((k) => !da.includes(k)).map((k) => `<button class="chip" data-lay="${k}">${esc(q.tokens[k])}</button>`).join('')}</div>`;
};
function oTraLoi(q, given) {
  if (q.kind === 'fill') return q.blanks.map((_, i) => `<input class="blank" data-i="${i}" value="${esc(given?.[i] || '')}" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Đáp án ${i + 1}" placeholder="Gõ đáp án">`).join('');
  if (q.kind === 'order') return `<div class="order">${manh(q, given)}</div>`;
  if (q.kind === 'match') {
    const phai = xao(q.right, (r) => r.text);
    return q.left.map((l, i) => `<label class="row"><span>${esc(l.text)}</span><select class="blank" data-i="${i}"><option value="">chọn…</option>${phai.map((r) => `<option value="${r.key}"${given?.[i] === r.key ? ' selected' : ''}>${esc(r.text)}</option>`).join('')}</select></label>`).join('');
  }
  return `<div class="answers">${(q.kind === 'tf' ? DS : q.options).map((o) => nut(o, given)).join('')}</div>`;
}
export const daLam = (q, given) => {
  if (q.kind === 'fill') return q.blanks.every((_, i) => given?.[i]?.trim());
  if (q.kind === 'order') return given?.length === q.tokens.length;
  if (q.kind === 'match') return q.left.every((_, i) => given?.[i]);
  return Boolean(given);
};
export const dung = (q, given) => {
  if (!given) return false;
  if (q.kind === 'mc') return given === q.keys[0];
  if (q.kind === 'match') return q.left.every((l, i) => given[i] === l.key);
  if (q.kind === 'order') return grade(q, given.map((k) => q.tokens[k]));
  if (q.kind === 'fill') return grade(q, q.blanks.map((_, i) => given[i] || ''));
  return grade(q, given);
};
const daTraLoi = (q, given) => {
  if (!given || !Object.values(given).some(Boolean)) return '';
  if (q.kind === 'mc') { const o = q.options.find((x) => x.key === given); return o ? `${given}. ${o.text}` : ''; }
  if (q.kind === 'tf') return given === 'Đ' ? 'Đúng' : 'Sai';
  if (q.kind === 'order') return given.map((k) => q.tokens[k]).join(' ');
  if (q.kind === 'match') return q.left.map((l, i) => `${l.text} → ${q.right.find((r) => r.key === given[i])?.text || '?'}`).join('; ');
  return Object.values(given).join(' · ');
};

// section: đề đã đọc (finalSection); draft: bài đang làm
export function runFinal(box, { cap, section, draft, back }) {
  const qs = section.qs;
  let last = '';
  const cards = qs.map((e, n) => {
    const passage = e.item.passage && e.item.passage !== last ? `<article class="card md passage">${markdown(e.item.passage)}</article>` : '';
    last = e.item.passage;
    const nghe = e.q.listen ? `<button class="chip nghe" data-nghe="${n}">🔊 Nghe</button>` : '';
    return `${passage}<section class="card ask exq" data-n="${n}"><p class="stem"><b class="no">${n + 1}</b> ${esc(e.q.text).replace(/\n/g, '<br>')}</p>
      ${nghe}${oTraLoi(e.q, draft.given[n])}</section>`;
  }).join('');
  box.innerHTML = `<header class="top sticky"><a class="key" href="${back}" aria-label="Thoát, giữ bài" title="Thoát, giữ bài">${glyph('dong')}</a><h1>${ten(cap)} · đề ${draft.de}</h1><span class="key time" role="timer"></span></header>
    <p class="card center">${qs.length} câu · đúng từ ${Math.ceil(qs.length * datCua(cap))} câu là đỗ<br><small>Thoát ra bài vẫn được giữ, đồng hồ vẫn chạy.</small></p>
    <button class="big plain skip"></button>
    <div class="exam-list final">${cards}</div>
    <p class="need center" aria-live="polite"></p><button class="big submit">Nộp bài</button>`;
  document.documentElement.classList.add('dangthi');
  const blanks = () => qs.map((_, n) => n).filter((n) => !daLam(qs[n].q, draft.given[n]));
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
  const luu = (n, v) => { draft.given[n] = v; keep(cap, draft); warned = false; count(); };
  const list = box.querySelector('.exam-list');
  list.addEventListener('click', (ev) => {
    const b = ev.target.closest('button');
    if (!b) return;
    const el = b.closest('.exq');
    if (!el) return;
    const n = +el.dataset.n;
    const q = qs[n].q;
    if (b.dataset.nghe) {
      speak(q.listen.text, q.listen.lang, 0.9, (st) => { if (st === 'none') b.textContent = noVoice(q.listen.lang); });
      return;
    }
    if (q.kind === 'order') {
      const da = draft.given[n] || [];
      luu(n, b.dataset.lay ? [...da, +b.dataset.lay] : da.filter((k) => k !== +b.dataset.bo));
      el.querySelector('.order').innerHTML = manh(q, draft.given[n]);
    } else if (b.classList.contains('pick')) {
      el.querySelectorAll('.pick').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
      luu(n, b.dataset.v);
    }
  });
  list.addEventListener('input', (ev) => {
    const o = ev.target.closest('.blank');
    if (!o) return;
    const n = +o.closest('.exq').dataset.n;
    luu(n, { ...(draft.given[n] || {}), [o.dataset.i]: o.value });
  });

  const submit = async (timeUp) => {
    const left = blanks().length;
    if (!timeUp && left && !warned) { warned = true; box.querySelector('.need').textContent = `Còn ${left} câu chưa trả lời. Bấm lần nữa để nộp.`; return; }
    stopFinal();
    drop(cap);
    const rows = qs.map((e, n) => ({ e, given: draft.given[n], ok: dung(e.q, draft.given[n]) }));
    const got = rows.filter((r) => r.ok).length;
    const need = Math.ceil(qs.length * datCua(cap));
    const passed = got >= need;
    const wrong = rows.filter((r) => !r.ok);
    box.innerHTML = `<header class="top"><a class="key" href="${back}" aria-label="Thoát">${glyph('dong')}</a><h1>${ten(cap)} · đề ${draft.de}</h1><span class="key ghost"></span></header>
      <section class="card score"><b>${got}/${qs.length}</b>câu đúng · <span class="${passed ? 'good' : 'bad'}">${passed ? 'Đỗ' : `Chưa đỗ (cần ${need})`}</span>${timeUp ? '<p>Hết giờ.</p>' : ''}<p class="done-level"></p></section>
      <a class="big" href="${back}">Xong</a>
      ${wrong.length ? `<h2 class="sub">Xem lại ${wrong.length} câu sai</h2>` : ''}
      ${wrong.map((w) => `<article class="card q"><p>${esc(w.e.q.text).replace(/\n/g, '<br>')}</p>${w.e.q.listen ? `<p class="transcript"><small>Bạn vừa nghe:</small> ${esc(w.e.q.listen.text)}</p>` : ''}<p class="bad">Bạn trả lời: ${esc(daTraLoi(w.e.q, w.given) || '(bỏ trống)')}</p><p class="good">Đáp án: ${esc(rightAnswer(w.e.q))}</p>${w.e.q.explain ? `<p class="explain">${inline(w.e.q.explain)}</p>` : ''}${saveButton(finalDeck(cap), w.e.item.id)}</article>`).join('')}`;
    if (laDeKhoa({ kind: 'thi', ok: passed, at: Date.now(), deck: resultDeck(cap, draft.de) })) {
      const toc = BO.find((b) => b.id === boCua(resultDeck(cap, draft.de)));
      const lan = heSoDe({ given: `${got}/${qs.length}` });
      const sale = heSale(Date.now());
      box.querySelector('.score').insertAdjacentHTML('beforeend', `<p class="good">${lan > 1 ? 'Đúng hết, gấp đôi: ' : ''}+${DE_KHOA.gem * lan * sale} Gem · +${DE_KHOA.ngoc * lan * sale} ngọc ${toc.ten}${sale > 1 ? ' · SALE' : ''}</p>`);
    }
    if (passed) burst(box.querySelector('.score'), 50);
    beep(passed ? [523, 659, 784, 1047, 1319] : [330, 262]);
    scrollTo(0, 0);
    // kết quả đề ghi trước: lỡ đóng app khi đang ghi từng câu thì điểm vẫn còn
    await record({ qid: `cuoi-${cap}-${draft.de}`, deck: resultDeck(cap, draft.de), sec: 'thi', kind: 'thi', given: `${got}/${qs.length}`, ok: passed });
    const state = await finalState(cap);
    const note = box.querySelector('.done-level');
    if (note) note.textContent = state.done && passed ? `✿ Bạn đã hoàn thành ${ten(cap)}!` : `Đã đỗ ${state.passed}/${state.total} đề của ${ten(cap)}`;
    // câu bỏ trống không tính là sai, kẻo một đề bỏ dở đổ hơn trăm câu vào mục ôn
    for (const r of rows.filter((x) => daTraLoi(x.e.q, x.given))) {
      const chung = { deck: finalDeck(cap), sec: section.key, kind: r.e.q.kind, exam: true };
      // bảng nối ghi từng cặp, như khi làm bài thường
      if (r.e.q.kind === 'match') for (const [i, l] of r.e.q.left.entries()) await record({ ...chung, qid: l.id, given: r.given[i] || '', ok: r.given[i] === l.key });
      else await record({ ...chung, qid: r.e.item.id, given: daTraLoi(r.e.q, r.given), ok: r.ok });
    }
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
