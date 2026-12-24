// Đề thi thử: chia phần, mỗi phần có giờ riêng. Không hiện đáp án cho tới khi nộp hết.
import { glyph } from './icons.js';
import { THI } from './cauhinh.js';
import { grade, rightAnswer } from './cham.js';
import { markdown, esc, inline } from './md.js';
import { record } from './kho.js';
import { beep } from './am.js';
import { speak, hush, chiChu } from './doc.js';
import { play as docThoai, stopLR } from './lr.js';
import { burst } from './fx.js';
import { pickExam } from './tiendo.js';
import { saveButton } from './so.js';

const shuffle = (a, rand = Math.random) => a.map((x) => [rand(), x]).sort((p, q) => p[0] - q[0]).map((p) => p[1]);

// pool: câu làm được; heard: câu nghe. Phần nào không có câu thì bỏ.
export function buildExam(pool, heard, rand = Math.random) {
  const used = new Set();
  return THI.phan.map((p) => {
    const from = p.dang[0] === 'nghe' ? heard : pool.filter((e) => p.dang.includes(e.q.kind));
    const list = pickExam(shuffle(from.filter((e) => !used.has(e.item.id)), rand), p.cau);
    list.forEach((e) => used.add(e.item.id));
    return { ...p, list };
  }).filter((p) => p.list.length);
}

// Chấm một câu thành các lượt: bảng nối mỗi cặp một lượt.
export function gradeEntry(entry, given) {
  const { q, item } = entry;
  if (q.kind === 'match') {
    return q.left.map((l, i) => {
      const want = q.right.find((r) => r.key === l.key).text;
      const got = q.right.find((r) => r.key === given?.[i])?.text || '';
      return { id: l.id, ok: got === want, text: l.text, given: got, answer: want, explain: l.explain };
    });
  }
  const has = Array.isArray(given) ? given.some(Boolean) : Boolean(given);
  const shown = !has ? '' : q.kind === 'tf' ? (given === 'Đ' ? 'Đúng' : 'Sai') : given.join(q.kind === 'fill' ? ' · ' : q.kind === 'order' ? ' ' : ', ');
  return [{ id: item.id, ok: has && grade(q, given), text: q.text, given: shown, answer: rightAnswer(q), explain: [q.explain, q.note].filter(Boolean).join(' · ') }];
}

let timer = null;
export function stopExam() {
  clearInterval(timer); timer = null; stopLR(); hush();
  document.getElementById('hoi')?.remove();
  document.documentElement.classList.remove('dangthi');
}

export const examRunning = () => timer !== null;

// Hỏi trước khi bỏ bài đang thi. Đồng hồ vẫn chạy trong lúc hỏi.
export function askLeave(leave) {
  if (document.getElementById('hoi')) return;
  const el = document.createElement('div');
  el.id = 'hoi';
  el.setAttribute('role', 'alertdialog');
  el.setAttribute('aria-label', 'Thoát bài thi?');
  el.innerHTML = '<div class="card sheet"><h2>Thoát bài thi?</h2><p>Bài đang làm sẽ mất, không được chấm. Đồng hồ vẫn đang chạy.</p><button class="big" data-o="lai">▶ Thi tiếp</button><button class="big plain" data-o="bo">Thoát, bỏ bài</button></div>';
  el.addEventListener('click', (e) => {
    const o = e.target.closest('button')?.dataset.o;
    if (!o) return;
    el.remove();
    if (o === 'bo') { stopExam(); leave(); }
  });
  document.body.append(el);
  el.querySelector('button').focus();
}

// tải lại hoặc đóng trang giữa chừng: trình duyệt tự hỏi lại
addEventListener?.('beforeunload', (e) => {
  if (!examRunning()) return;
  e.preventDefault();
  e.returnValue = '';
});

const clock = (ms) => `${Math.floor(ms / 60000)}:${String(Math.floor(ms / 1000) % 60).padStart(2, '0')}`;

function card(e, n, lastPassage) {
  const { q, item } = e;
  const passage = !q.listen && item.passage && item.passage !== lastPassage && q.kind !== 'match' ? `<article class="card md passage">${markdown(item.passage)}</article>` : '';
  const choice = (v, label) => `<button class="pick" data-v="${v}" aria-pressed="false">${label}</button>`;
  let body = '';
  if (q.kind === 'mc') body = q.options.map((o) => choice(o.key, `<b>${o.key}</b><span>${esc(o.text)}</span>`)).join('');
  if (q.kind === 'tf') body = choice('Đ', '<b>√</b><span>Đúng</span>') + choice('S', '<b>×</b><span>Sai</span>');
  if (q.kind === 'fill') body = q.blanks.map((_, i) => `<input class="blank" aria-label="Ô trống ${i + 1}" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="${q.labels?.[i] || 'Gõ đáp án'}">`).join('') + (item.bank?.length ? `<p class="hint">Khung từ: ${item.bank.map(esc).join(' · ')}</p>` : '');
  if (q.kind === 'order') body = `${q.options ? q.options.map((o) => `<p><b>${o.key}.</b> ${esc(o.text)}</p>`).join('') : ''}<div class="built" aria-label="Câu bạn xếp"></div><div class="chips tiles">${shuffle([...q.tokens, ...(q.extra || [])]).map((t) => `<button class="chip" data-t="${esc(t)}">${esc(t)}</button>`).join('')}</div>`;
  if (q.kind === 'match') {
    const right = shuffle(q.right);
    body = q.left.map((l) => `<label class="pair"><span>${esc(l.text)}</span><select class="blank"><option value="">Chọn…</option>${right.map((r) => `<option value="${esc(r.key)}">${esc(r.text)}</option>`).join('')}</select></label>`).join('');
  }
  return `${passage}<section class="card ask exq" data-n="${n}">${item.bang ? `<p class="bang">${esc(item.bang)}</p>` : ''}<p class="stem"><b class="no">${n + 1}</b> ${esc(q.text).replace(/\*\*(.+?)\*\*/g, '<u>$1</u>').replace(/\n/g, '<br>')}</p>
    ${q.listen ? `<button class="play" aria-label="Nghe"><b>${glyph('phat')}</b></button>` : ''}<div class="answers">${body}</div></section>`;
}

function read(el, q) {
  if (q.kind === 'mc') return [...el.querySelectorAll('.pick[aria-pressed="true"]')].map((b) => b.dataset.v);
  if (q.kind === 'tf') return el.querySelector('.pick[aria-pressed="true"]')?.dataset.v || '';
  if (q.kind === 'order') { const used = [...el.querySelectorAll('.built button')].map((b) => b.dataset.t); return (q.extra ? used.length : used.length === q.tokens.length) ? used : []; }
  return [...el.querySelectorAll('.blank')].map((x) => x.value.trim());
}

export function startExam(box, { key, title, parts, back }) {
  const results = [];
  let at = 0;
  const top = (name) => `<header class="top sticky"><button class="key quit" aria-label="Thoát">${glyph('dong')}</button><h1>${esc(name)}</h1><span class="key time" role="timer"></span></header>`;
  document.documentElement.classList.add('dangthi');
  const part = () => {
    const p = parts[at];
    let last = '';
    box.innerHTML = `${top(`Phần ${at + 1}/${parts.length}`)}<p class="card center">${esc(p.ten)} · ${p.list.length} câu · ${p.phut} phút · ${p.diem} điểm mỗi câu</p>
      <div class="exam-list">${p.list.map((e, n) => { const html = card(e, n, last); last = e.item.passage; return html; }).join('')}</div>
      <p class="need center" aria-live="polite"></p><button class="big submit">${at + 1 < parts.length ? 'Nộp phần này' : 'Nộp bài'}</button>`;
    box.querySelectorAll('.exq').forEach((el) => {
      const e = p.list[el.dataset.n];
      el.querySelectorAll('.pick').forEach((b) => b.addEventListener('click', () => {
        const multi = e.q.kind === 'mc' && e.q.keys.length > 1;
        if (!multi) el.querySelectorAll('.pick').forEach((x) => x.setAttribute('aria-pressed', 'false'));
        b.setAttribute('aria-pressed', String(!multi || b.getAttribute('aria-pressed') !== 'true'));
      }));
      el.querySelectorAll('.tiles button').forEach((b) => b.addEventListener('click', () => {
        const built = el.querySelector('.built');
        (b.parentElement === built ? el.querySelector('.tiles') : built).append(b);
      }));
      el.querySelector('.play')?.addEventListener('click', (ev) => {
        const l = e.q.listen;
        if (!l.hoiThoai) { speak(l.type === 'tu' ? chiChu(l.text) : l.text, l.lang, 0.85); return; }
        // đề thi: mỗi đoạn chỉ nghe một lần, khóa nút của mọi câu cùng đoạn
        const cung = [...box.querySelectorAll('.exq')].filter((x) => p.list[x.dataset.n].q.listen?.text === l.text).map((x) => x.querySelector('.play'));
        cung.forEach((b) => { b.disabled = true; });
        const nut = ev.currentTarget;
        let phat = false;
        const mo = () => cung.forEach((b) => { b.disabled = false; });
        docThoai(l.text, () => { phat = true; nut.classList.add('playing'); }, () => { nut.classList.remove('playing'); if (!phat) mo(); }).then((ok) => { if (!ok) mo(); });
      });
    });
    let warned = false;
    const submit = (timeUp) => {
      const cards = [...box.querySelectorAll('.exq')];
      const given = cards.map((el) => read(el, p.list[el.dataset.n].q));
      const blank = given.filter((g) => (Array.isArray(g) ? !g.some(Boolean) : !g)).length;
      if (!timeUp && blank && !warned) { warned = true; box.querySelector('.need').textContent = `Còn ${blank} câu chưa trả lời. Bấm lần nữa để nộp.`; return; }
      clearInterval(timer);
      hush();
      const rows = p.list.flatMap((e, n) => gradeEntry(e, given[n]).map((r) => ({ ...r, entry: e })));
      results.push({ part: p, rows, timeUp });
      for (const r of rows) record({ qid: r.id, deck: r.entry.deck, sec: r.entry.section.key, kind: r.entry.q.listen ? 'nghe' : r.entry.q.kind, given: r.given, ok: r.ok, exam: true });
      at += 1;
      if (at < parts.length) part(); else done();
    };
    box.querySelector('.submit').addEventListener('click', () => submit(false));
    // đổi địa chỉ thì app.js hỏi lại trước khi cho đi
    box.querySelector('.quit').addEventListener('click', () => { location.hash = back; });
    const end = Date.now() + p.phut * 60000;
    const tick = () => {
      const left = end - Date.now();
      const el = box.querySelector('.time');
      if (!el) return;
      el.textContent = clock(Math.max(0, left));
      el.classList.toggle('hurry', left < 60000);
      if (left <= 0) { beep([392, 330, 262]); submit(true); }
    };
    clearInterval(timer);
    timer = setInterval(tick, 500);
    tick();
    scrollTo(0, 0);
  };
  const done = () => {
    stopExam();
    const scores = results.map((r) => ({ ten: r.part.ten, timeUp: r.timeUp, got: r.rows.filter((x) => x.ok).length * r.part.diem, max: r.rows.length * r.part.diem }));
    const got = scores.reduce((n, s) => n + s.got, 0);
    const max = scores.reduce((n, s) => n + s.max, 0);
    const passed = got >= max * THI.dat;
    record({ qid: `thi:${key}`, deck: key, sec: 'thi', kind: 'thi', given: `${got}/${max}`, ok: passed });
    const wrong = results.flatMap((r) => r.rows.filter((x) => !x.ok));
    box.innerHTML = `<header class="top"><a class="key" href="${back}" aria-label="Thoát">${glyph('dong')}</a><h1>${esc(title)}</h1><span class="key ghost"></span></header>
      <section class="card score"><b>${got}/${max}</b>điểm · <span class="${passed ? 'good' : 'bad'}">${passed ? 'Đạt' : `Chưa đạt (cần ${Math.ceil(max * THI.dat)})`}</span></section>
      <section class="card">${scores.map((s) => `<p class="row"><span>${esc(s.ten)}${s.timeUp ? ' (hết giờ)' : ''}</span><b>${s.got}/${s.max}</b></p>`).join('')}</section>
      <a class="big" href="${back}">Xong</a>
      ${wrong.length ? `<h2 class="sub">Xem lại ${wrong.length} câu sai</h2>` : ''}
      ${wrong.map((w) => `<article class="card q"><p>${esc(w.text)}</p>${w.entry.q.listen ? `<p class="transcript">🎧 ${esc(w.entry.q.listen.text)}</p>` : ''}<p class="bad">Bạn trả lời: ${esc(w.given || '(bỏ trống)')}</p><p class="good">Đáp án: ${esc(w.answer)}</p>${w.explain ? `<p class="explain">${inline(w.explain)}</p>` : ''}${saveButton(w.entry.deck, w.id)}</article>`).join('')}`;
    if (passed) burst(box.querySelector('.score'), 50);
    beep(passed ? [523, 659, 784, 1047, 1319] : [330, 262]);
    scrollTo(0, 0);
  };
  part();
}
