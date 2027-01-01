// Màn làm bài và kết quả.
import { glyph } from './icons.js';
import { get } from './caidat.js';
import { grade, rightAnswer, toneMarks, norm } from './cham.js';
import { markdown, esc, inline } from './md.js';
import { record, all } from './kho.js';
import { inTurn } from './xu.js';
import { beep } from './am.js';
import { speak, hush, noVoice, chiChu } from './doc.js';
import { play as docThoai, stopLR } from './lr.js';
import { burst, banner } from './fx.js';
import { writeIn, openPad, closePad, answerPad, writable } from './viet.js';
import { chenLai, LAI } from './ontap.js';
import { saveButton } from './so.js';

let state = null;

const shuffle = (a) => {
  const r = [...a];
  for (let i = r.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [r[i], r[j]] = [r[j], r[i]];
  }
  return r;
};

export function startQuiz(box, { deck, list, back, mix, exam, he, full, retry, onDone, on }) {
  // câu cùng một đoạn nghe phải đi liền nhau nên không trộn
  let qs = (mix || get('tron') === 'bat') && !list.some((e) => e.item.doan) ? shuffle(list) : list;
  const max = exam || full ? 0 : Number(get('socau'));
  if (max) qs = qs.slice(0, max);
  const minutes = exam || full ? 0 : Number(get('dongho'));
  clearInterval(state?.timer);
  state = { heard: new Set(), box, deck, back, exam, he, on: on ? 1 : undefined, batDau: Date.now(), qs, at: 0, done: [], combo: 0, retry, onDone, instant: retry || get('cham') === 'ngay', end: minutes ? Date.now() + minutes * 60000 : 0 };
  if (state.end) state.timer = setInterval(tick, 500);
  question();
}

export function stopQuiz() { clearInterval(state?.timer); state = null; stopLR(); hush(); closePad(); }

const left = () => Math.max(0, state.end - Date.now());
const clockText = () => `${Math.floor(left() / 60000)}:${String(Math.floor(left() / 1000) % 60).padStart(2, '0')}`;
function tick() {
  if (!state?.end) return;
  const el = state.box.querySelector('.clock');
  if (el) { el.textContent = clockText(); el.classList.toggle('hurry', left() < 60000); }
  if (!left()) { closePad(); beep([392, 330, 262]); state.timeUp = state.qs.length - state.at - (state.answered ? 1 : 0); result(); }
}

// Khối nghe: nút phát, ba tốc độ.
const RATES = [['0.6', 'Chậm'], ['0.85', 'Vừa'], ['1.1', 'Nhanh']];
const listenBox = () => `<div class="listen"><button class="play" aria-label="Nghe"><span></span><span></span><span></span><b>${glyph('phat')}</b></button>
  <div class="chips rates">${RATES.map(([v, t]) => `<button class="chip ${get('tocdo') === v ? 'on' : ''}" data-rate="${v}">${t}</button>`).join('')}</div><p class="hint say-note"></p></div>`;

// bài nghe một lần: phát được tiếng rồi thì khóa nút cho mọi câu của đoạn đó
const daNghe = (q) => Boolean(q.listen.once && !state.retry && state.heard.has(q.listen.text));
function khoaNghe(box) {
  box.querySelector('.play').disabled = true;
  box.querySelector('.say-note').textContent = 'Đã nghe (chỉ một lần).';
}

function play(q) {
  const box = state?.box.querySelector('.listen');
  if (!box || daNghe(q)) return;
  const rate = Number(box.querySelector('.rates .on')?.dataset.rate || get('tocdo'));
  if (q.listen.hoiThoai) {
    const button = box.querySelector('.play');
    const luot = state;
    button.disabled = Boolean(q.listen.once);
    docThoai(q.listen.text, () => {
      luot.heard.add(q.listen.text);
      button.classList.add('playing');
    }, () => {
      button.classList.remove('playing');
      if (state === luot && daNghe(q) && box.isConnected) khoaNghe(box);
      else button.disabled = false;
    }, rate).then((ok) => { if (!ok) { button.disabled = false; box.querySelector('.say-note').textContent = noVoice('en'); } });
    return;
  }
  speak(q.listen.type === 'tu' ? chiChu(q.listen.text) : q.listen.text, q.listen.lang, rate, (s) => {
    box.querySelector('.play').classList.toggle('playing', s === 'start');
    if (s === 'none') box.querySelector('.say-note').textContent = noVoice(q.listen.lang);
  });
}

const bar = () => `<header class="top"><a class="key" href="${state.back}" aria-label="Thoát">${glyph('dong')}</a>
  <div class="prog" role="progressbar" aria-valuemin="0" aria-valuemax="${state.qs.length}" aria-valuenow="${state.at}"><b style="width:${(state.at / state.qs.length) * 100}%"></b></div>
  <span class="count">${state.at + 1}/${state.qs.length}</span>${state.end ? `<span class="clock" role="timer">${clockText()}</span>` : ''}</header>`;

function question() {
  const { item, section, q } = state.qs[state.at];
  const multi = q.kind === 'mc' && q.keys.length > 1;
  const choice = (value, label) => `<button class="pick" data-v="${value}" aria-pressed="false">${label}</button>`;
  let body = '';
  if (q.kind === 'mc') body = q.options.map((o) => choice(o.key, `<b>${o.key}</b><span>${esc(o.text)}</span>`)).join('');
  if (q.kind === 'tf') body = choice('Đ', '<b>√</b><span>Đúng</span>') + choice('S', '<b>×</b><span>Sai</span>');
  if (q.kind === 'order') {
    const list = q.options ? q.options.map((o) => `<p><b>${o.key}.</b> ${esc(o.text)}</p>`).join('') : '';
    body = `${list}<div class="built" aria-label="Câu bạn xếp"></div><div class="chips tiles">${shuffle([...q.tokens, ...(q.extra || [])]).map((t) => `<button class="chip" data-t="${esc(t)}">${esc(t)}</button>`).join('')}</div>`;
  }
  if (q.kind === 'match') {
    body = `<div class="board"><div>${shuffle(q.left).map((l) => `<button class="chip from" data-id="${l.id}">${esc(l.text)}</button>`).join('')}</div>
      <div>${shuffle(q.right).map((r) => `<button class="chip to" data-key="${r.key}">${esc(r.text)}</button>`).join('')}</div></div>`;
  }
  if (q.kind === 'fill') {
    body = q.blanks.map((_, i) => `<input class="blank" aria-label="${q.labels?.[i] || `Ô trống ${i + 1}`}" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="${q.labels?.[i] || `Gõ đáp án${q.blanks.length > 1 ? ` ô ${i + 1}` : ''}`}">${q.pinyin?.[i] ? '<p class="tone hint">Gõ số thanh sau âm tiết cũng được: ni3 hao3</p>' : ''}`).join('')
      + (item.bank?.length ? `<div class="chips bank">${item.bank.map((w) => `<button class="chip" data-w="${esc(w)}">${esc(w)}</button>`).join('')}</div>` : '');
  }
  // câu không chấm được vẫn có chỗ viết, để tự đối chiếu với đáp án mẫu
  if (q.kind === 'mau') body = '<textarea class="blank write" rows="3" aria-label="Câu trả lời của bạn" placeholder="Viết câu trả lời của bạn" autocomplete="off" autocapitalize="off" spellcheck="false"></textarea>';
  // bảng đề của bài nối đã thành hai cột bên dưới, không cần hiện lại
  const tableOnly = q.kind === 'match' && item.passage.split('\n').every((l) => !l.trim() || l.trim().startsWith('|'));
  const context = item.passage && !tableOnly && !q.listen
    ? `<article class="card md passage">${markdown(item.passage)}</article>` : '';
  const lai = state.qs[state.at].lai; // lượt viết lại chữ đã sai hay quên
  if (q.kind === 'viet') {
    body = `${lai ? `<p class="hint viet-lai">${lai.hong ? 'Lượt đó chưa tính · ' : ''}Viết lại lần ${lai.lan}/${lai.tong}</p>` : ''}${lai?.mau ? `<p class="word" lang="zh">${esc(q.word)}</p>` : ''}<div class="slot"></div>`;
  }
  state.box.innerHTML = `${bar()}
    <p class="hint">${state.combo > 1 ? `<span class="combo">Liên tiếp ×${state.combo}</span> ` : ''}${[section.kind, section.num].filter(Boolean).join(' ')}. ${esc(section.title)}</p>
    <div class="quiz ${context ? 'two' : ''}">${context}
    <section class="card ask">
      ${item.guide ? `<p class="hint">${esc(item.guide)}</p>` : ''}
      ${item.bang ? `<p class="bang">${esc(item.bang)}</p>` : ''}
      ${item.truoc ? `<p class="hint doan">${esc(item.truoc)}</p>` : ''}
      <p class="stem">${esc(q.text).replace(/\*\*(.+?)\*\*/g, '<u>$1</u>').replace(/\n/g, '<br>')}</p>
      ${['match', 'mau', 'viet'].includes(q.kind) ? '' : saveButton(state.qs[state.at].deck || state.deck, item.id)}
      ${multi ? '<p class="hint">Chọn nhiều đáp án</p>' : ''}
      ${q.listen ? listenBox() : ''}
      <div class="answers">${body}</div>
      <div class="foot"><div class="feedback" aria-live="polite"></div>
      <button class="big" id="main">${q.kind === 'mau' ? 'Xem đáp án mẫu' : q.kind === 'viet' ? 'Quên' : 'Trả lời'}</button></div>
    </section></div>`;

  const $ = (s) => [...state.box.querySelectorAll(s)];
  $('.pick').forEach((b) => b.addEventListener('click', () => {
    if (!multi) $('.pick').forEach((x) => x.setAttribute('aria-pressed', 'false'));
    b.setAttribute('aria-pressed', String(!multi || b.getAttribute('aria-pressed') !== 'true'));
  }));
  $('.bank button').forEach((b) => b.addEventListener('click', () => {
    const inputs = $('.blank');
    const target = inputs.find((x) => !x.value && !x.disabled && !x.readOnly) || inputs[inputs.length - 1];
    if (!target.disabled && !target.readOnly) target.value = b.dataset.w;
  }));
  // xếp câu: bấm mảnh để đưa lên, bấm lại để trả xuống
  $('.tiles button').forEach((b) => b.addEventListener('click', () => {
    const built = state.box.querySelector('.built');
    const home = state.box.querySelector('.tiles');
    (b.parentElement === built ? home : built).append(b);
  }));
  $('.blank').forEach((input, i) => input.addEventListener('input', () => {
    if (!q.pinyin?.[i]) return;
    const tip = input.nextElementSibling;
    tip.textContent = /[1-5]/.test(input.value) ? `Sẽ chấm là: ${toneMarks(input.value)}` : 'Gõ số thanh sau âm tiết cũng được: ni3 hao3';
  }));
  if (q.kind === 'fill') handwriting(q);
  if (q.kind === 'match') playBoard(q);
  if (q.kind === 'viet') {
    const luot = state;
    const slot = state.box.querySelector('.slot');
    // đã bỏ qua hoặc đã rời màn thì nét viết muộn không tính nữa
    writeIn(slot, writable(q.word), (muc) => { if (state === luot && !state.answered && slot.isConnected) xongViet(muc); }, { mau: lai?.mau });
  }
  if (q.listen) {
    if (daNghe(q)) khoaNghe(state.box.querySelector('.listen'));
    $('.play')[0].addEventListener('click', () => play(q));
    $('.rates button').forEach((b) => b.addEventListener('click', () => {
      $('.rates button').forEach((x) => x.classList.toggle('on', x === b));
      play(q);
    }));
  }
  $('#main')[0].addEventListener('click', submit);
  scrollTo(0, 0);
}

// Ô nào đáp án toàn chữ Hán, chữ Nhật thì cho viết tay thay vì gõ.
function handwriting(q) {
  state.box.querySelectorAll('.blank').forEach((input, i) => {
    const answer = q.blanks[i][0];
    const chars = writable(answer);
    if (!chars.length || q.pinyin?.[i] || norm(chars.join('')) !== norm(answer)) return;
    const got = [];
    const button = document.createElement('button');
    button.className = 'chip pen';
    button.textContent = '✍ Viết tay';
    input.after(button);
    button.addEventListener('click', () => answerPad(chars, got, () => {
      // chữ bạn chốt ✗ để thành ✗ nên câu sẽ bị chấm sai
      input.value = chars.map((c, k) => (got[k] ? c : '✗')).join('');
      input.readOnly = true;
      input.dataset.tay = '1';
      button.disabled = true;
    }));
  });
}

// Nối đúng thì khóa cặp; câu nào từng nối sai thì tính là sai.
function playBoard(q) {
  const entry = state.qs[state.at];
  const missed = new Map();
  let picked = null;
  let left = q.left.length;
  const main = state.box.querySelector('#main');
  main.hidden = true;
  state.box.querySelectorAll('.from').forEach((b) => b.addEventListener('click', () => {
    picked?.setAttribute('aria-pressed', 'false');
    picked = b;
    b.setAttribute('aria-pressed', 'true');
  }));
  state.box.querySelectorAll('.to').forEach((b) => b.addEventListener('click', () => {
    if (!picked) return;
    const pair = q.left.find((l) => l.id === picked.dataset.id);
    // hai ô phải trùng chữ thì ô nào cũng đúng
    const want = q.right.find((r) => r.key === pair.key).text;
    if (q.right.find((r) => r.key === b.dataset.key).text !== want) {
      missed.set(pair.id, b.textContent);
      beep([196, 147]);
      b.classList.remove('miss'); void b.offsetWidth; b.classList.add('miss');
      return;
    }
    b.classList.remove('miss');
    picked.classList.remove('miss');
    picked.classList.add('linked');
    picked.disabled = true;
    // nhiều ô trái có thể chung một đáp án: ô phải chỉ khóa khi không còn ô nào cần nó
    const text = (key) => q.right.find((r) => r.key === key).text;
    const need = [...state.box.querySelectorAll('.from:not(:disabled)')].filter((x) => text(q.left.find((l) => l.id === x.dataset.id).key) === want).length;
    const cells = [...state.box.querySelectorAll('.to:not(:disabled)')].filter((x) => text(x.dataset.key) === want).length;
    if (need < cells) { b.classList.add('linked'); b.disabled = true; }
    picked.setAttribute('aria-pressed', 'false');
    picked = null;
    beep([523, 784]);
    left -= 1;
    if (left) return;
    for (const l of q.left) {
      const ok = !missed.has(l.id);
      const one = { kind: 'match', text: l.text, sample: q.right.find((r) => r.key === l.key).text, explain: l.explain, note: '' };
      state.done.push({ ...entry, q: one, given: missed.get(l.id) || '', ok });
      record({ qid: l.id, deck: entry.deck || state.deck, sec: entry.section.key, kind: 'match', given: missed.get(l.id) || '', ok, he: state.he, on: state.on });
      state.combo = ok ? state.combo + 1 : 0;
    }
    state.answered = true;
    state.box.querySelector('.feedback').innerHTML = `<div class="verdict ${missed.size ? 'wrong' : 'right'}">${missed.size ? `Xong, nối nhầm ${missed.size} cặp` : '★ Hoàn hảo!'}</div>`;
    main.hidden = false;
    main.textContent = state.at + 1 < state.qs.length ? 'Câu tiếp' : 'Xem kết quả';
    if (!missed.size) burst(state.box.querySelector('.board'), 40);
    state.box.querySelector('.feedback').insertAdjacentHTML('beforeend', q.left.map((l) => `<p class="row"><span>${esc(l.text)}</span>${saveButton(entry.deck || state.deck, l.id)}</p>`).join(''));
    main.focus({ preventScroll: true });
    main.scrollIntoView({ block: 'nearest', behavior: get('motion') === 'bat' ? 'smooth' : 'auto' });
  }));
}

function readGiven(q) {
  if (q.kind === 'order') {
    const used = [...state.box.querySelectorAll('.built button')].map((b) => b.dataset.t);
    // có thẻ gây nhiễu thì không biết trước phải dùng mấy thẻ
    return (q.extra ? used.length : used.length === q.tokens.length) ? used : null;
  }
  const picked = [...state.box.querySelectorAll('.pick[aria-pressed="true"]')].map((b) => b.dataset.v);
  if (q.kind === 'mc') return picked.length ? picked : null;
  if (q.kind === 'tf') return picked[0] || null;
  if (q.kind === 'fill') {
    const v = [...state.box.querySelectorAll('.blank')].map((x) => x.value.trim());
    return v.every(Boolean) ? v : null;
  }
  if (q.kind === 'mau') return state.box.querySelector('.write').value.trim();
  return '';
}

// chữ viết được chấm theo nét, không có nút trả lời
function xongViet(muc) {
  const entry = state.qs[state.at];
  const { item, section, q, lai } = entry;
  const ok = muc === 'dung';
  if (!lai) {
    state.done.push({ ...entry, given: [], ok });
    record({ qid: item.id, deck: entry.deck || state.deck, sec: section.key, kind: 'viet', given: '', ok, he: state.he, on: state.on });
    state.combo = ok ? state.combo + 1 : 0;
    // viết lại ngay trong đợt này; lượt viết lại không ghi điểm, không coin
    if (!ok) state.qs = [...state.qs.slice(0, state.at + 1), ...chenLai(state.qs.slice(state.at + 1), (lan, tong, mau) => ({ ...entry, lai: { lan, tong, mau } }), muc)];
  } else if (!ok) {
    state.qs.splice(state.at + 1, 0, { ...entry, lai: { ...lai, mau: lai.mau || muc === 'quen', hong: true } });
  }
  // lượt viết lại thì đi tiếp luôn, khỏi bấm
  if (!state.instant || lai) { next(); return; }
  state.answered = true;
  state.box.querySelector('.slot').innerHTML = `<p class="word" lang="zh">${esc(q.word)}</p>`;
  state.box.querySelector('.feedback').innerHTML = `<div class="verdict ${ok ? 'right' : 'wrong'}">${ok ? '★ Chính xác!' : `✖ ${muc === 'quen' ? 'Quên' : 'Sai'}: viết lại ${LAI[muc]} lần`}</div>`;
  beep(ok ? [523, 659, 784, 1047] : [196, 147]);
  const button = state.box.querySelector('#main');
  button.textContent = state.at + 1 < state.qs.length ? 'Câu tiếp' : 'Xem kết quả';
  button.focus({ preventScroll: true });
}

function submit() {
  const entry = state.qs[state.at];
  const { item, section, q } = entry;
  if (state.answered) { state.answered = false; next(); return; }
  if (q.kind === 'viet') { xongViet('quen'); return; }
  const given = readGiven(q);
  const feedback = state.box.querySelector('.feedback');
  if (given === null) { feedback.innerHTML = '<p class="need">Bạn chưa trả lời.</p>'; return; }
  const scored = q.kind !== 'mau';
  const ok = scored && grade(q, given);
  state.done.push({ ...entry, given, ok });
  if (scored) {
    record({ qid: item.id, deck: entry.deck || state.deck, sec: section.key, kind: q.listen ? 'nghe' : q.kind, given, ok, he: state.he, on: state.on, self: Boolean(state.box.querySelector('.blank[data-tay]')) });
    state.combo = ok ? state.combo + 1 : 0;
  }
  // luyện từ: trả lời sai thì câu đó quay lại cuối lượt
  if (state.retry && scored && !ok) state.qs.push(entry);
  if (!state.instant && scored) { next(); return; }

  state.answered = true;
  state.box.querySelectorAll('.pick, .blank, .bank button, .tiles button, .built button').forEach((x) => { x.disabled = true; });
  state.box.querySelectorAll('.pick').forEach((b) => {
    const right = q.kind === 'mc' ? q.keys.includes(b.dataset.v) : q.value === b.dataset.v;
    if (right) b.classList.add('right');
    else if (b.getAttribute('aria-pressed') === 'true') b.classList.add('wrong');
  });
  const explain = [q.explain, q.note].filter(Boolean).join(' · ');
  const show = !ok || q.kind === 'fill' || q.kind === 'order';
  feedback.innerHTML = scored
    ? `<div class="verdict ${ok ? 'right' : 'wrong'}">${ok ? '★ Chính xác!' : '✖ Chưa đúng'}</div>
       ${show ? `<p>Đáp án: <b>${esc(rightAnswer(q))}</b></p>` : ''}${explain ? `<p class="explain">${inline(explain)}</p>` : ''}`
    : `${given ? `<p><small>Bạn viết:</small> ${esc(given).replace(/\n/g, '<br>')}</p>` : ''}<p class="hint">Đáp án mẫu:</p><div class="ans">${markdown(q.sample)}</div>${q.note ? `<p class="explain">${inline(q.note)}</p>` : ''}<p class="hint">Câu này chỉ xem mẫu, không chấm.</p>`;
  if (scored) {
    if (ok) burst(state.box.querySelector('.verdict'), Math.min(14 + state.combo * 4, 40));
    if (ok && state.combo && state.combo % 5 === 0) banner(`${state.combo} câu liên tiếp!`);
    beep(ok ? [523, 659, 784, 1047] : [196, 147]);
    state.box.querySelector('.ask').classList.add(ok ? 'win' : 'miss');
  }
  // đoạn còn câu phía sau thì chưa lộ lời thoại
  if (q.listen && item.cuoi !== false) feedback.insertAdjacentHTML('beforeend', `<p class="transcript"><small>Bạn vừa nghe:</small> ${esc(q.listen.text)}</p>`);
  // chữ Hán trong đáp án thì mời viết lại cho nhớ
  const han = get('tieng') === 'Trung' && scored && q.kind === 'fill' && q.blanks.map((b) => b[0]).join('').match(/[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}]+/u)?.[0];
  if (han) {
    feedback.insertAdjacentHTML('beforeend', '<button class="chip pen">✍ Tập viết chữ này</button>');
    feedback.querySelector('.pen').addEventListener('click', () => openPad(han));
  }
  const button = state.box.querySelector('#main');
  button.textContent = state.at + 1 < state.qs.length ? 'Câu tiếp' : 'Xem kết quả';
  button.focus({ preventScroll: true });
  button.scrollIntoView({ block: 'nearest', behavior: get('motion') === 'bat' ? 'smooth' : 'auto' });
}

function next() {
  state.at += 1;
  if (state.at < state.qs.length) question();
  else result();
}

// bài ôn: cho biết đã được bao nhiêu xu Lạc Hồng từ lúc vào bài. inTurn: đợi ghi xong xu của câu cuối rồi mới cộng
async function baoLacHong(bai) {
  const so = await inTurn(() => all('xu'));
  const n = so.reduce((a, r) => a + ((r.at >= bai.batDau && r.lh) || 0), 0);
  if (n && state === bai) bai.box.querySelector('.score')?.insertAdjacentHTML('beforeend', `<p class="good">+${n} xu Lạc Hồng</p>`);
}

function result() {
  clearInterval(state.timer);
  state.end = 0;
  if (!state.timeUp) state.onDone?.();
  const scored = state.done.filter((d) => d.q.kind !== 'mau');
  const right = scored.filter((d) => d.ok).length;
  const ratio = scored.length ? right / scored.length : 0;
  const stars = !scored.length ? 0 : ratio >= 0.9 ? 3 : ratio >= 0.7 ? 2 : ratio >= 0.4 ? 1 : 0;
  // câu sai nhiều lần trong một lượt chỉ liệt kê một lần
  const wrong = [...new Map(scored.filter((d) => !d.ok).map((d) => [d.q, d])).values()];
  const given = (d) => (d.q.kind === 'viet' ? 'chưa viết được' : d.q.kind === 'match' ? d.given : d.q.kind === 'tf' ? (d.given === 'Đ' ? 'Đúng' : 'Sai') : d.given.join(d.q.kind === 'mc' ? ', ' : d.q.kind === 'order' ? (d.q.options ? ' – ' : ' ') : ' · '));
  state.box.innerHTML = `<header class="top"><a class="key" href="${state.back}" aria-label="Thoát">${glyph('dong')}</a><h1>Kết quả</h1><span class="key ghost"></span></header>
    <section class="card score">
      ${state.timeUp ? `<p class="bad">Hết giờ, còn ${state.timeUp} câu chưa làm.</p>` : ''}
      ${scored.length ? `<div class="stars" aria-label="${stars} trên 3 sao">${[1, 2, 3].map((n) => `<span class="${n <= stars ? 'lit' : ''}" style="--i:${n}">★</span>`).join('')}</div>
      <b>${right}/${scored.length}</b>câu đúng` : 'Đã xem hết đáp án mẫu'}
    </section>
    ${wrong.length ? '<button class="big" id="again">Làm lại câu sai</button>' : ''}
    <a class="big plain" href="${state.back}">Xong</a>
    ${wrong.map((d) => `<article class="card q"><p>${esc(d.q.text)}</p>${d.q.listen ? `<p class="transcript">🎧 ${esc(d.q.listen.text)}</p>` : ''}<p class="bad">Bạn trả lời: ${esc(given(d))}</p><p class="good">Đáp án: ${esc(rightAnswer(d.q.kind === 'match' ? { ...d.q, kind: 'mau' } : d.q))}</p>${d.q.explain || d.q.note ? `<p class="explain">${inline([d.q.explain, d.q.note].filter(Boolean).join(' · '))}</p>` : ''}${d.q.kind === 'match' ? '' : saveButton(d.deck || state.deck, d.item.id)}</article>`).join('')}`;
  if (state.exam) {
    const passed = ratio >= state.exam;
    if (passed) record({ qid: `kt:${state.deck}`, deck: state.deck, sec: 'kt', kind: 'kiemtra', given: '', ok: true });
    state.box.querySelector('.score').insertAdjacentHTML('beforeend', `<p class="${passed ? 'good' : 'bad'}">${passed ? '✿ Qua bài kiểm tra! Cành cây đã nở hoa.' : `Cần đúng ${state.exam * 100}% để qua. Ôn thêm rồi thử lại nhé.`}</p>`);
  }
  if (state.on) baoLacHong(state);
  state.box.querySelector('#again')?.addEventListener('click', () => {
    const again = [...new Set(wrong.map((d) => state.qs.find((e) => e.item === d.item)))];
    state.heard.clear();
    Object.assign(state, { qs: again, at: 0, done: [], combo: 0, exam: 0, timeUp: 0, answered: false });
    question();
  });
  if (stars) beep([523, 659, 784, 1047, 1319]);
  if (stars) burst(state.box.querySelector('.score'), stars * 18);
  scrollTo(0, 0);
}

// Bàn phím trên máy tính: 1–8 chọn đáp án, Enter để trả lời / sang câu.
addEventListener('keydown', (e) => {
  if (!state || !state.box.querySelector('#main') || e.ctrlKey || e.altKey || e.metaKey || e.isComposing || e.repeat) return;
  // đang viết chữ thì phím Enter không được tính là bấm 'Quên'
  if (e.key === 'Enter' && !(state.qs[state.at]?.q.kind === 'viet' && !state.answered) && !['BUTTON', 'A', 'TEXTAREA'].includes(e.target.tagName)) {
    e.preventDefault();
    const main = state.box.querySelector('#main');
    if (!main.hidden) main.click();
  } else if (/^[1-8]$/.test(e.key) && !['INPUT', 'TEXTAREA'].includes(e.target.tagName)) {
    state.box.querySelectorAll('.pick')[e.key - 1]?.click();
  }
});
