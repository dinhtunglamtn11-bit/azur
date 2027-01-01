// IELTS Listening và Reading, mỗi bài ngắn, vừa hoặc dài. Đợt 1-10 mỗi kỹ năng 10 bài;
// đợt 11-30 là chủ đề 21-40 (mỗi đợt một chủ đề), mỗi kỹ năng 3 bài;
// đợt 31-40 là chủ đề 61-70, bài nghe 16 bài, bài đọc 13 bài.
// Làm xong mới hiện đáp án. Bài nghe do giọng máy đọc, mỗi lượt làm chỉ nghe một lần.
import { road } from './duong.js';
import { esc, inline, markdown } from './md.js';
import { glyph } from './icons.js';
import { grade, rightAnswer } from './cham.js';
import { record, all } from './kho.js';
import { fnv1a } from './docfile.js';
import { saveButton } from './so.js';
import { beep } from './am.js';
import { noVoice } from './doc.js';
import { get } from './caidat.js';

export const DOT = 40;
export const soBai = (dot, ky) => (dot <= 10 ? 10 : dot <= 30 ? 3 : KY[ky].nhieu);
export const KY = { Listening: { chu: 'L', nguon: 'Scripts', nhieu: 16 }, Reading: { chu: 'R', nguon: 'Passages', nhieu: 13 } };
const CO = { S: 'Ngắn', M: 'Vừa', L: 'Dài' };
const two = (n) => String(n).padStart(2, '0');

export const fileOf = (ky, dot, loai) => `noidung/ielts/${ky}_B${two(dot)}_${loai}.md`;
export const planFile = (dot) => `noidung/ielts/Plans${dot === 1 ? '' : `_B${two(dot)}`}.md`;
export const CO_SO_DO = [1, 3, 4, 7, 9, 10, 23, 27, 31, 32, 33];
export const GHI_CHU = 'noidung/ielts/Techniques_Listening_Reading.md';

export const lrDeck = (ky, dot) => `tienganh-${KY[ky].chu}${two(dot)}`;
export const lrOf = (deck) => {
  const m = /^tienganh-([LR])(\d\d)$/.exec(deck);
  return m ? { ky: m[1] === 'L' ? 'Listening' : 'Reading', dot: +m[2] } : null;
};

const clean = (md) => md.replace(/\r/g, '');

// ----- đọc file -----
// Lời thoại / bài đọc: mỗi "## LS01 · Short · Tên" là một bài.
export const parseTexts = (md) => clean(md).split(/^## (?=[LR][SML]\d+ )/m).slice(1).map((block) => {
  const [head, ...rest] = block.split('\n');
  const [id, , ...title] = head.split(' · ');
  return { id, co: id[1], title: title.join(' · ').trim(), body: rest.join('\n').trim() };
});

export const parseQuestions = (md) => clean(md).split(/\n(?=Câu \d+:)/).map((block) => {
  const m = block.match(/^Câu \d+: \[(\w+)\]\s*(.*)/);
  if (!m) return null;
  const field = (name) => block.match(new RegExp(`^${name}: *(.+)`, 'm'))?.[1].trim() || '';
  return {
    id: m[1],
    text: m[2].trim(),
    options: [...block.matchAll(/^([A-J]|[ivx]+)\. (.+)$/gm)].map((o) => ({ key: o[1], text: o[2].trim() })),
    keys: field('Đáp án').split(/\s*,\s*/),
    explain: field('Giải thích'),
    dang: field('Dạng'),
  };
}).filter(Boolean);

// "thirty-eight" và "38" đều đúng
const UNITS = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen'];
const TENS = ['twenty', 'thirty', 'forty', 'fifty', 'sixty', 'seventy', 'eighty', 'ninety'];
export function asNumber(word) {
  const [a, b] = word.toLowerCase().split('-');
  const t = TENS.indexOf(a);
  if (t >= 0) return !b ? String((t + 2) * 10) : UNITS.indexOf(b) > 0 && UNITS.indexOf(b) < 10 ? String((t + 2) * 10 + UNITS.indexOf(b)) : '';
  return !b && UNITS.includes(a) ? String(UNITS.indexOf(a)) : '';
}

export const parseGaps = (md) => clean(md).split('\n').map((line) => {
  const m = line.match(/^\[(\w+) · ([^\]]+)\]\s*(.+?)\s*::\s*(.+)$/);
  if (!m) return null;
  const answers = m[4].split(' / ').map((x) => x.trim());
  return { id: m[1], limit: m[2].trim(), text: m[3], answers: [...answers, ...answers.map(asNumber).filter(Boolean)] };
}).filter(Boolean);

export const parsePlans = (md) => new Map(clean(md).split(/^## /m).slice(1).map((block) => [
  block.match(/^\w+/)[0], block.match(/```\n([\s\S]*?)```/)?.[1].replace(/\s+$/, '') || '',
]));

const plain = (dang) => !dang || /^(multiple choice|choose TWO)$/i.test(dang);

// Ghép bài, câu hỏi, câu điền của một đợt. Mỗi bài là một "section" để ôn lại và lưu sổ được.
export function build(ky, dot, { texts, questions, gaps, plans }) {
  return parseTexts(texts).map((t) => {
    const section = { key: t.id, kind: ky, num: t.id, title: t.title, qs: [] };
    const passage = `**${ky === 'Listening' ? 'Lời thoại' : 'Bài đọc'}: ${t.title}**\n\n${t.body}`;
    const make = (kind, raw, q) => {
      const hinh = plans.get(t.id) && /label/i.test(raw.dang || raw.limit) ? plans.get(t.id) : '';
      section.qs.push({ item: { id: `lr-${KY[ky].chu}${two(dot)}-${t.id}-${fnv1a(`${kind}|${raw.dang || raw.limit}|${raw.text}`).toString(36)}`, passage }, section, raw, hinh, q: { kind, note: '', ...q } });
    };
    for (const x of parseQuestions(questions).filter((q) => q.id === t.id)) {
      make('mc', x, { text: plain(x.dang) ? x.text : `${x.dang}: ${x.text}`, options: x.options, keys: x.keys, explain: x.explain });
    }
    for (const x of parseGaps(gaps).filter((g) => g.id === t.id)) {
      make('fill', x, { text: `(${x.limit}) ${x.text}`, blanks: [x.answers], labels: ['Gõ đáp án'], explain: '' });
    }
    return { ...t, section };
  });
}

// câu phải nhìn sơ đồ thì không đưa vào ôn lại: ở màn ôn không có sơ đồ
export const reviewable = (e) => !e.hinh;

// ----- đọc bài nghe -----
// Mỗi dòng "TÊN: câu" là một người nói; chia tiếp theo câu vì giọng máy hay tự tắt khi đoạn quá dài.
export function lines(body) {
  return body.split('\n').map((l) => l.trim()).filter(Boolean).flatMap((l) => {
    const m = l.match(/^([A-Z][A-Z .']+):\s*(.+)$/);
    const who = m ? m[1] : '';
    // chỉ ngắt ở dấu câu có khoảng trắng theo sau, để "3.5" hay "p.m." không bị cắt đôi
    return (m ? m[2] : l).replace(/[*_]/g, '').match(/[\s\S]+?(?:(?<!\b[ap]\.m)[.!?]+["”’)]*(?=\s|$)|$)\s*/g).map((s) => ({ who, say: s.trim() })).filter((x) => x.say);
  });
}

const synth = globalThis.speechSynthesis;
let run = 0;
export function stopLR() { run += 1; synth?.cancel(); }

async function englishVoices() {
  if (!synth) return [];
  if (!synth.getVoices().length) await new Promise((done) => { synth.addEventListener('voiceschanged', done, { once: true }); setTimeout(done, 1500); });
  const en = synth.getVoices().filter((v) => /^en/i.test(v.lang));
  const rank = (v) => (/en[-_]gb/i.test(v.lang) ? 0 : 2) + (v.localService ? 0 : 1);
  return en.sort((a, b) => rank(a) - rank(b));
}

// đoán giọng nam hay nữ qua tên giọng; không đoán được (thường gặp trên Android) thì chỉ đổi cao độ
const NU = /female|zira|hazel|susan|heera|libby|sonia|jenny|aria|samantha|karen|moira|tessa|fiona|victoria|catherine|linda/i;
const NAM = /\bmale|david|mark\b|george|ryan|guy\b|daniel|alex\b|fred|james|richard/i;
export function giong(who, voices, speakers) {
  const n = speakers.indexOf(who);
  if (!/^(WO)?MAN\b/.test(who)) return { voice: voices[n % voices.length], pitch: [1, 1.3, 0.75, 1.15][n % 4] };
  const nu = who.startsWith('W');
  const hai = who.endsWith('TWO') ? 1 : 0;
  const hop = voices.filter((v) => (nu ? NU.test(v.name) : NAM.test(v.name) && !NU.test(v.name)));
  if (hop.length) return { voice: hop[hai % hop.length], pitch: hai && hop.length === 1 ? (nu ? 1.2 : 0.85) : 1 };
  return { voice: voices[0], pitch: (nu ? 1.3 : 0.75) + hai * 0.15 };
}

export async function play(body, onStart, onEnd, rate = 0.95) {
  const voices = await englishVoices();
  if (!voices.length) return false;
  const list = lines(body);
  const speakers = [...new Set(list.map((x) => x.who))];
  stopLR();
  const mine = run;
  const say = (i) => {
    if (mine !== run) return;
    if (i >= list.length) { onEnd(); return; }
    const u = new SpeechSynthesisUtterance(list[i].say);
    const g = giong(list[i].who, voices, speakers);
    u.voice = g.voice;
    u.lang = u.voice.lang;
    // máy chỉ có một giọng thì đổi cao độ để phân biệt người nói
    u.pitch = g.pitch;
    u.rate = rate;
    u.volume = Number(get('todoc')) / 100;
    if (i === 0) u.onstart = onStart;
    u.onend = () => say(i + 1);
    u.onerror = () => { if (mine === run) onEnd(); };
    synth.speak(u);
  };
  say(0);
  return true;
}

// ----- màn hình -----
const top = (title, back) => `<header class="top"><a class="key" href="${back}" aria-label="Quay lại">${glyph('lui')}</a><h1>${esc(title)}</h1><a class="key" href="#/caidat" aria-label="Cài đặt">${glyph('cai')}</a></header>`;

// điểm cao nhất mỗi bài: khóa "L01-LS01" -> 0..1
export async function scores() {
  const best = new Map();
  for (const r of await all('luot')) {
    if (r.sec !== 'lr-diem') continue;
    const [got, max] = String(r.given).split('/').map(Number);
    const k = r.qid.slice(8);
    if (max) best.set(k, Math.max(best.get(k) || 0, got / max));
  }
  return best;
}

export function dotHtml(ky, best, notes) {
  const c = KY[ky].chu;
  return `${top(ky, '#/hoc/tienganh')}
  <details class="card md"><summary>Lưu ý khi làm bài</summary>${markdown(notes.replace(/^# .*$/m, ''))}</details>
  <section class="card tree" data-lr><div class="tree-khung"><canvas width="320" height="320" role="img" aria-label="Hình tiến độ"></canvas><p class="stage">…</p></div></section>
  ${road(Array.from({ length: DOT }, (_, i) => {
    const done = [...best.keys()].filter((k) => k.startsWith(`${c}${two(i + 1)}-`)).length;
    const can = soBai(i + 1, ky);
    return { href: `#/lr/${ky}/${i + 1}`, glyph: i + 1, name: `Đợt ${i + 1}`, note: `Đã làm ${done}/${can} bài`, cls: done >= can ? 'done' : '' };
  }))}`;
}

export function listHtml(ky, dot, texts, best) {
  const c = `${KY[ky].chu}${two(dot)}`;
  return `${top(`${ky} · đợt ${dot}`, `#/lr/${ky}`)}<div class="list decks">${texts.map((t, i) => {
    const got = best.get(`${c}-${t.id}`);
    return `<a class="card deck" style="--i:${i}" href="#/lr/${ky}/${dot}/${t.id}"><span class="code">${t.id.slice(2)}</span><span class="name"><b>${esc(t.title)}</b><small>${CO[t.co]} · ${t.section.qs.length} câu${got === undefined ? '' : ` · cao nhất ${Math.round(got * 100)}%`}</small></span><span class="go">▶</span></a>`;
  }).join('')}</div>`;
}

const draftKey = (ky, dot, id) => `ocaso-lr-${KY[ky].chu}${two(dot)}-${id}`;
const loadDraft = (k) => { try { return JSON.parse(localStorage.getItem(k)) || { given: {} }; } catch { return { given: {} }; } };
const saveDraft = (k, d) => { try { localStorage.setItem(k, JSON.stringify(d)); } catch { /* máy không cho lưu */ } };

export function runText(box, { ky, dot, text }) {
  const back = `#/lr/${ky}/${dot}`;
  const qs = text.section.qs;
  const nghe = ky === 'Listening';
  const k = draftKey(ky, dot, text.id);
  const draft = loadDraft(k);
  let done = false;
  let head = '';
  let pic = '';
  const card = (e, n) => {
    const x = e.raw;
    const group = e.q.kind === 'fill' ? `Điền từ: ${x.limit}` : x.dang;
    const title = group !== head ? `<h2 class="sub">${esc(group)}</h2>` : '';
    head = group;
    const plan = e.hinh && e.hinh !== pic ? `<div class="card plan"><pre>${esc(e.hinh)}</pre></div>` : '';
    if (e.hinh) pic = e.hinh;
    const body = e.q.kind === 'fill'
      ? `<input class="blank" aria-label="Câu ${n + 1}" value="${esc(draft.given[n] || '')}" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Gõ đáp án">`
      : x.options.map((o) => `<button class="pick" data-v="${o.key}" aria-pressed="${Boolean(draft.given[n]?.includes(o.key))}"><b>${o.key}</b><span>${esc(o.text)}</span></button>`).join('');
    return `${title}${plan}<section class="card ask exq" data-n="${n}"><p class="stem"><b class="no">${n + 1}</b> ${esc(x.text)}</p><div class="answers">${body}</div></section>`;
  };
  const source = nghe
    ? `<section class="card center"><button class="big play-all">▶ Nghe (một lần)</button><p class="hint play-note" aria-live="polite">Đọc câu hỏi trước rồi hãy bấm nghe.</p></section>`
    : `<article class="card md passage">${markdown(text.body)}</article>`;
  box.innerHTML = `${top(text.title, back)}${source}<div class="exam-list lr">${qs.map(card).join('')}</div>
    <p class="need center" aria-live="polite"></p><button class="big submit">Nộp bài</button>`;

  const button = box.querySelector('.play-all');
  const note = box.querySelector('.play-note');
  if (button) {
    const spent = () => { button.disabled = true; button.textContent = 'Đã nghe'; note.textContent = 'Nộp bài xong thì nghe lại được.'; };
    if (draft.played) spent();
    button.addEventListener('click', async () => {
      button.disabled = true;
      button.textContent = 'Đang đọc…';
      const free = done;
      let heard = false;
      const label = () => (done ? '▶ Nghe lại' : '▶ Nghe (một lần)');
      const ok = await play(text.body, () => {
        heard = true;
        if (!free) { draft.played = true; saveDraft(k, draft); note.textContent = ''; }
      }, () => {
        if (done) { button.disabled = false; button.textContent = label(); return; }
        // chưa phát được tiếng nào thì không tính là đã nghe
        if (heard) { spent(); return; }
        button.disabled = false;
        button.textContent = label();
        note.textContent = 'Máy không phát được tiếng. Bấm thử lại.';
      });
      if (!ok) { button.disabled = false; button.textContent = done ? '▶ Nghe lại' : '▶ Nghe (một lần)'; note.textContent = noVoice('en'); }
    });
  }

  const list = box.querySelector('.exam-list');
  list.addEventListener('click', (ev) => {
    const b = ev.target.closest('.pick');
    if (!b || done) return;
    const el = b.closest('.exq');
    const e = qs[el.dataset.n];
    const many = e.q.keys.length;
    let picked = [...el.querySelectorAll('.pick[aria-pressed="true"]')];
    if (picked.includes(b)) picked = picked.filter((x) => x !== b);
    else picked = [...picked, b].slice(-many);
    el.querySelectorAll('.pick').forEach((x) => x.setAttribute('aria-pressed', String(picked.includes(x))));
    draft.given[el.dataset.n] = picked.map((x) => x.dataset.v);
    saveDraft(k, draft);
  });
  list.addEventListener('input', (ev) => {
    const el = ev.target.closest('.exq');
    draft.given[el.dataset.n] = ev.target.value;
    saveDraft(k, draft);
  });

  let warned = false;
  box.querySelector('.submit').addEventListener('click', async (ev) => {
    const given = qs.map((e, n) => (e.q.kind === 'fill' ? [String(draft.given[n] || '').trim()] : draft.given[n] || []));
    const blank = given.filter((g) => !g.some(Boolean)).length;
    if (blank && !warned) { warned = true; box.querySelector('.need').textContent = `Còn ${blank} câu chưa trả lời. Bấm lần nữa để nộp.`; return; }
    done = true;
    stopLR();
    try { localStorage.removeItem(k); } catch { /* bỏ qua */ }
    const rows = qs.map((e, n) => ({ e, given: given[n], ok: given[n].some(Boolean) && grade(e.q, given[n]) }));
    const got = rows.filter((r) => r.ok).length;
    ev.target.remove();
    box.querySelector('.need').textContent = '';
    for (const r of rows) {
      const el = list.querySelector(`.exq[data-n="${rows.indexOf(r)}"]`);
      el.querySelectorAll('.pick').forEach((b) => {
        b.disabled = true;
        if (r.e.q.keys.includes(b.dataset.v)) b.classList.add('right');
        else if (r.given.includes(b.dataset.v)) b.classList.add('wrong');
      });
      el.querySelectorAll('input').forEach((i) => { i.disabled = true; });
      el.insertAdjacentHTML('beforeend', `<p class="${r.ok ? 'good' : 'bad'}">${r.ok ? '✔ Đúng' : `✘ Đáp án: ${esc(r.e.q.kind === 'fill' ? r.e.raw.answers[0] : rightAnswer(r.e.q))}`}</p>${r.e.q.explain ? `<p class="explain">${inline(r.e.q.explain)}</p>` : ''}${reviewable(r.e) ? saveButton(lrDeck(ky, dot), r.e.item.id) : ''}`);
    }
    list.insertAdjacentHTML('beforebegin', `<section class="card score"><b>${got}/${qs.length}</b>câu đúng</section>${nghe ? `<article class="card md passage">${markdown(text.body)}</article>` : ''}`);
    list.insertAdjacentHTML('afterend', `<a class="big" href="${back}">Xong</a>`);
    if (button) { button.disabled = false; button.textContent = '▶ Nghe lại'; note.textContent = ''; }
    beep(got >= qs.length * 0.8 ? [523, 659, 784, 1047] : [330, 262]);
    scrollTo(0, 0);
    const deck = lrDeck(ky, dot);
    await record({ qid: `lrdiem--${KY[ky].chu}${two(dot)}-${text.id}`, deck, sec: 'lr-diem', kind: 'kiemtra', given: `${got}/${qs.length}`, ok: got >= qs.length * 0.8 });
    // câu bỏ trống không đưa vào mục ôn
    for (const r of rows) if (reviewable(r.e) && r.given.some(Boolean)) await record({ qid: r.e.item.id, deck, sec: text.id, kind: r.e.q.kind, given: r.given.join(', '), ok: r.ok });
  });
  scrollTo(0, 0);
}
