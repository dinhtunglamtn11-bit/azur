import { APP_NAME } from './cauhinh.js';
import { SETTINGS, get, set, apply, dangToi, langMenu } from './caidat.js';
import { parseDeck } from './docfile.js';
import { buildDecks } from './thuvien.js';
import { markdown, esc } from './md.js';
import { beep } from './am.js';
import { questionsOf } from './cham.js';
import { startQuiz, stopQuiz } from './lam.js';
import { parseVocab, makeDict, isCJK } from './tudien.js';
import { fromSection, fromVocab } from './nghe.js';
import { startWriting, writable } from './viet.js';
import { initLookup, setLookupVisible } from './tra.js';
import { treeScene } from './cay.js';
import { harborScene, lightScene } from './ben.js';
import { live } from './canh.js';
import { buildExam, startExam, stopExam, examRunning, askLeave } from './thi.js';
import { bookScreen, vocabStore, coinScreen, statsScreen } from './man.js';
import { loungeScreen } from './sanh.js';
import { sky } from './troi.js';
import { loadSaved, saveButton } from './so.js';
import { reward } from './xu.js';
import { THI } from './cauhinh.js';
import { NEED, sectionProgress, topicProgress, rootProgress, pickExam } from './tiendo.js';
import { answeredRight, onRecord } from './kho.js';
import { icon, plane } from './icons.js';

const main = document.getElementById('man');
const TYPES = {
  tracnghiem: ['ABC', 'Trắc nghiệm'], dien: ['_ _', 'Điền từ'], noi: ['o-o', 'Nối'], sapxep: ['123', 'Sắp xếp'],
  viet: ['ABc', 'Viết'], doc: ['≡', 'Đọc hiểu'], mau: ['★', 'Xem đáp án mẫu'], phanloai: ['▦', 'Phân loại'], khac: ['?', 'Tổng hợp'],
};

const cache = new Map();
async function text(path) {
  if (!cache.has(path)) {
    const res = await fetch(path);
    if (!res.ok) throw new Error(path);
    cache.set(path, await res.text());
  }
  return cache.get(path);
}

let mucs = [];
let decks = [];
let chon = {};
try { chon = JSON.parse(sessionStorage.getItem('azur.chon')) || {}; } catch { /* dùng mặc định */ }

const parsed = new Map();
async function deckData(deck) {
  // giữ cả lời hứa đang chạy để hai nơi cùng hỏi thì chỉ đọc file một lần
  if (!parsed.has(deck.id)) {
    const job = (async () => {
      const files = await Promise.all(deck.files.filter((f) => !f.laTaiLieu).map(async (f) => ({ name: f.name, text: await text(f.path) })));
      const data = parseDeck(files);
      for (const s of data.sections) s.qs = questionsOf(s);
      return data;
    })();
    job.catch(() => parsed.delete(deck.id));
    parsed.set(deck.id, job);
  }
  return parsed.get(deck.id);
}

const words = new Map();
async function deckVocab(deck) {
  if (!words.has(deck.id)) {
    const all = await Promise.all(deck.files.map(async (f) => parseVocab(await text(f.path))));
    words.set(deck.id, [...new Map(all.flat().map((e) => [e.word, e])).values()]);
  }
  return words.get(deck.id);
}

let daily;
const dailyWords = () => (daily ||= text('noidung/tungay.md').then(parseVocab).catch(() => []));
let store;
const allWords = () => (store ||= (async () => {
  const lists = await Promise.all(decks.map((d) => deckVocab(d).catch(() => [])));
  return [...new Map([...lists.flat(), ...(await dailyWords())].map((e) => [e.word, e])).values()];
})());

// Từ điển chung: gom bảng từ vựng của mọi bộ, tách chữ Hán/Nhật và tiếng Anh.
let dicts;
async function getDict(lang) {
  dicts ||= (async () => {
    const all = await allWords();
    return { cjk: makeDict(all.filter((e) => isCJK(e.word))), en: makeDict(all.filter((e) => !isCJK(e.word))) };
  })();
  return (await dicts)[lang === 'en' ? 'en' : 'cjk'];
}

const head = (title, back) => `<header class="top"><a class="key" href="${back}" aria-label="Quay lại">◀</a><h1>${esc(title)}</h1><a class="key" href="#/caidat" aria-label="Cài đặt">⚙</a></header>`;
const deckName = (d) => (!d.so ? d.ten : d.nhom === 'Chủ đề' ? `Chủ đề ${d.so}` : `${d.nhom} · Chủ đề ${d.so}`);

// Chọn bài theo từng bước: mục → cấp (hoặc giai đoạn) → chủ đề. Mỗi bước một địa chỉ riêng nên nút quay lại dùng được.
// nhóm chỉ toàn tài liệu (không có chủ đề) thì không tính là một cấp, tài liệu nằm cuối danh sách bài
const groupsOf = (muc) => [...new Set(decks.filter((d) => d.muc === muc && d.so).map((d) => d.nhom))];
const groupUrl = (muc, nhom) => `#/hoc/${muc}/${encodeURIComponent(nhom)}`;
const groupName = (muc, nhom) => (muc.id === 'hsk' ? nhom : groupsOf(muc.id).length > 1 ? `${muc.ten} · ${nhom}` : muc.ten);

// ô chọn mục, cấp: ở giao diện Hoàng hôn là "cổng" ra máy bay, mỗi mục một màu
// lit: thẻ quan trọng có viền sáng chạy quanh và họa tiết ở góc
const pick = (muc, href, i, name, pct = '', lit = false) => `<a class="card deck gate" data-gate="${muc}" style="--i:${i}" href="${href}">${lit ? '<i class="ring" aria-hidden="true"></i><i class="goc a" aria-hidden="true"></i><i class="goc b" aria-hidden="true"></i>' : ''}<span class="name"><small class="gate-no">Cổng 0${i + 1}</small><b>${esc(name)}</b>${pct}</span><span class="go">▶</span></a>`;

function library(mucId, nhomRaw) {
  const mine = mucs.filter((m) => m.ngonNgu === get('tieng'));
  const muc = mine.find((m) => m.id === mucId);
  if (!muc) {
    return `<header class="top"><a class="key" href="#/" aria-label="Quay lại">◀</a><h1 class="sach" aria-label="Vào học" title="Vào học">${icon('tu')}</h1>${langMenu()}<a class="key" href="#/caidat" aria-label="Cài đặt">⚙</a></header>
    <div class="scene"><div class="cloud c1"></div><div class="cloud c2"></div><div class="cloud c3"></div><div class="plane">${plane()}</div><p class="logo">${APP_NAME}</p></div>
    <div class="list decks">${mine.map((m, i) => pick(m.id, `#/hoc/${m.id}`, i, m.ten, '', true)).join('') || '<p class="card">Sắp có.</p>'}</div>`;
  }
  const groups = groupsOf(muc.id);
  const wanted = decodeURIComponent(nhomRaw || '');
  // mục chỉ có một nhóm thì vào thẳng danh sách bài
  const nhom = groups.includes(wanted) ? wanted : groups.length === 1 ? groups[0] : '';
  if (!nhom) {
    return `${head(muc.ten, '#/hoc')}
    <div class="list decks">${groups.map((g, i) => pick(muc.id, groupUrl(muc.id, g), i, g, `<small class="pct" data-group="${muc.id}/${esc(g)}"></small>`)).join('') || '<p class="card">Mục này chưa có bài.</p>'}</div>`;
  }
  const list = decks.filter((d) => d.muc === muc.id && (d.nhom === nhom || !d.so));
  const topics = list.some((d) => d.so);
  return `${head(groupName(muc, nhom), groups.length > 1 ? `#/hoc/${muc.id}` : '#/hoc')}
  ${topics ? `<section class="card tree" data-muc="${muc.id}" data-nhom="${esc(nhom)}"><canvas width="220" height="220" role="img" aria-label="Hình tiến độ"></canvas>
    <div class="tree-info"><p class="stage">…</p></div></section>` : ''}
  <div class="list decks">${list.map((d, i) => `<a class="card deck" style="--i:${i}" href="#/bo/${encodeURIComponent(d.id)}">
      <span class="code">${String(d.so || i + 1).padStart(2, '0')}</span>
      <span class="name"><b>${d.so ? `Chủ đề ${d.so}` : esc(d.ten || d.nhom)}</b><small>${d.so ? esc(d.ten || '') : ''}</small><small class="pct" data-deck="${esc(d.id)}"></small></span>
      <span class="go">▶</span></a>`).join('')}</div>
  ${topics ? `<a class="big plain" href="#/thi/${muc.id}/${encodeURIComponent(nhom)}">⏱ Thi thử</a>` : ''}`;
}

const action = (href, icon, name, note) => `<a class="card action" href="${href}"><span class="ico">${icon}</span><b>${name}</b><small>${note}</small></a>`;

const levelOf = (nhom) => Number(nhom.match(/\d+/)?.[0]) || 1;

// Hình tiến độ: cây cho mỗi cấp HSK, bến cảng cho Thương mại, hải đăng cho IELTS.
async function paintScene(card, ok, mine) {
  const muc = card.dataset.muc;
  // cây tính theo cấp đang chọn; cảng và hải đăng tính cả mục
  const list = decks.filter((d) => d.muc === muc && d.so && (muc !== 'hsk' || d.nhom === card.dataset.nhom));
  const topics = [];
  const vocab = new Map();
  for (const deck of list) {
    topics.push(topicProgress(await deckData(deck), ok));
    if (muc === 'hsk') for (const w of await deckVocab(deck)) vocab.set(w.word, w);
    if (mine !== turn) return;
  }
  const passed = list.map((d) => ok.has(`kt:${d.id}`));
  const names = list.map((d) => `${muc === 'thuongmai' ? d.nhom + ' · ' : ''}Chủ đề ${d.so}`);
  const total = topics.reduce((a, b) => a + b, 0) / topics.length;
  const pct = `${Math.round(total * 100)}%`;
  const full = passed.every(Boolean);
  let def; let stage = `Tiến độ ${pct}`;
  if (muc === 'thuongmai') def = harborScene(topics, passed, names);
  else if (muc === 'tienganh') def = lightScene(topics, passed, names);
  else {
    const roots = rootProgress([...vocab.values()], ok);
    def = treeScene(levelOf(card.dataset.nhom), topics, roots, passed, names);
    stage += ` · Từ vựng ${Math.round(roots * 100)}%`;
  }
  card.querySelector('.stage').textContent = stage;
  live(card.querySelector('canvas'), def, () => {});
}

// Vẽ cây và phần trăm sau khi màn đã hiện, để mở màn không bị chờ.
async function paintProgress(mine) {
  const slots = [...main.querySelectorAll('.pct')];
  if (!slots.length) return;
  const ok = await answeredRight();
  // tải trước mọi bài cần tính, song song
  const wanted = new Set(slots.map((el) => el.dataset.deck || el.dataset.group));
  await Promise.all(decks.filter((d) => wanted.has(d.id) || wanted.has(`${d.muc}/${d.nhom}`)).map((d) => deckData(d)));
  if (mine !== turn) return;
  for (const slot of slots) {
    const { deck: id, group } = slot.dataset;
    // ô của một chủ đề, hoặc trung bình cả cấp
    const list = decks.filter((d) => (id ? d.id === id : `${d.muc}/${d.nhom}` === group));
    let sum = 0;
    for (const deck of list) {
      sum += topicProgress(await deckData(deck), ok);
      if (mine !== turn) return;
    }
    const percent = `${Math.round((sum / list.length) * 100)}%`;
    slot.textContent = id && ok.has(`kt:${id}`) ? `✔ Đã qua kiểm tra · ${percent}` : `Tiến độ ${percent}`;
  }
  const card = main.querySelector('.tree');
  if (card) await paintScene(card, ok, mine);
}

async function deckScreen(deck) {
  const data = await deckData(deck);
  const vocab = await deckVocab(deck);
  const url = `#/bo/${encodeURIComponent(deck.id)}`;
  const total = data.sections.reduce((n, s) => n + s.items.length, 0);
  const doable = data.sections.flatMap((s) => s.qs).filter((x) => x.q.kind !== 'mau').length;
  const types = [...new Set(data.sections.map((s) => s.type))];
  const type = types.includes(chon.loai) ? chon.loai : '';
  const shown = data.sections.filter((s) => !type || s.type === type);
  const hasDoc = deck.files.some((f) => f.laTaiLieu);
  const ok = await answeredRight();
  const percent = Math.round(topicProgress(data, ok) * 100);
  const passed = ok.has(`kt:${deck.id}`);
  return `${head(deckName(deck), groupUrl(deck.muc, deck.nhom))}
  <p class="sub center">${esc(deck.ten || '')} · ${data.sections.length} bài · ${total} câu</p>
  <div class="prog topic" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${percent}"><b style="width:${percent}%"></b><span>${percent}%</span></div>
  <div class="actions">
    ${doable ? action(`${url}/all/lam`, icon('lam'), 'Làm bài', 'tổng hợp') : ''}
    ${action(`${url}/nghe`, icon('nghe'), 'Luyện nghe', '3 kiểu')}
    ${vocab.some((e) => writable(e.word).length) ? action(`${url}/viet`, icon('viet'), 'Tập viết', 'chữ Hán') : ''}
    ${vocab.length ? action(`${url}/tu`, icon('tu'), 'Từ vựng', `${vocab.length} từ${hasDoc ? ' · ngữ pháp' : ''}`) : ''}
  </div>
  ${doable ? `<a class="big plain exam" href="${url}/kiemtra">${passed ? '✔ Đã qua · kiểm tra lại' : '✿ Kiểm tra chủ đề'}<small>30 câu, đúng ${NEED * 100}% là qua</small></a>` : ''}
  ${types.length > 1 ? `<nav class="chips filter"><button class="chip ${type ? '' : 'on'}" data-loai="">Tất cả</button>${types.map((t) => `<button class="chip ${t === type ? 'on' : ''}" data-loai="${t}">${TYPES[t][1]}</button>`).join('')}</nav>` : ''}
  <div class="list parts">${shown.map((s, i) => `<a class="card part" style="--i:${Math.min(i, 8)}" href="${url}/${s.key}">
      <span class="icon">${sectionProgress(s, ok).passed ? '✔' : TYPES[s.type][0]}</span>
      <span class="name"><b>${s.kind} ${s.num}</b><small class="clamp">${esc(s.title)}</small><small>${TYPES[s.type][1]}${s.items.length ? ` · ${s.items.length} câu` : ''}${sectionProgress(s, ok).done ? ` · đúng ${sectionProgress(s, ok).done}/${sectionProgress(s, ok).total}` : ''}</small></span>
      <span class="go">▶</span></a>`).join('')}</div>
  ${data.errors.length ? `<details class="card warn"><summary>${data.errors.length} chỗ app chưa đọc được trọn vẹn</summary><ul>${data.errors.map((e) => `<li>${esc(e.file)}, dòng ${e.line}: ${esc(e.text)}</li>`).join('')}</ul></details>` : ''}`;
}

async function listenScreen(deck) {
  const data = await deckData(deck);
  const url = `#/bo/${encodeURIComponent(deck.id)}`;
  const found = data.sections.flatMap(fromSection);
  const counts = { tu: fromVocab(await deckVocab(deck)).length, dien: found.filter((x) => x.q.listen.type === 'dien').length, doan: found.filter((x) => x.q.listen.type === 'doan').length };
  const row = (type, icon, name, note) => (counts[type] ? action(`${url}/nghe/${type}`, icon, name, `${note} · ${counts[type]} câu`) : '');
  return `${head('Luyện nghe', url)}<div class="actions wide">${row('tu', icon('tu'), 'Nghe từ', 'chọn nghĩa')}${row('dien', icon('viet'), 'Nghe và điền', 'gõ từ còn thiếu')}${row('doan', icon('lam'), 'Nghe đoạn', 'trả lời câu hỏi')}</div>
    ${Object.values(counts).some(Boolean) ? '' : '<p class="card">Chủ đề này chưa tạo được bài nghe.</p>'}`;
}

async function writeScreen(deck) {
  const url = `#/bo/${encodeURIComponent(deck.id)}`;
  const list = (await deckVocab(deck)).filter((e) => writable(e.word).length);
  return `${head('Tập viết', url)}<div class="actions wide">${action(`${url}/viet/do`, icon('viet'), 'Đồ theo', 'thấy chữ mờ')}${action(`${url}/viet/nho`, icon('tu'), 'Nhớ và viết', 'chỉ có nghĩa, pinyin')}</div>
    <p class="hint center">${list.length} từ</p>`;
}

async function vocabScreen(deck) {
  const list = await deckVocab(deck);
  await loadSaved();
  const url = `#/bo/${encodeURIComponent(deck.id)}`;
  const docs = deck.files.map((f, i) => ({ ...f, i })).filter((f) => f.laTaiLieu);
  return `${head('Từ vựng', url)}${docs.map((f) => `<a class="card doc" href="${url}/tl/${f.i}">📜 Đọc tài liệu đầy đủ (có ngữ pháp)</a>`).join('')}
    <div class="list vocab">${list.map((e) => `<article class="card"><p><b class="word">${esc(e.word)}</b> <span class="sound">${esc(e.pinyin)}</span></p><p>${esc(e.meaning)}</p>${saveButton('kho', `tu-${e.word}`)}</article>`).join('')}</div>`;
}

async function sectionScreen(deck, key) {
  const s = (await deckData(deck)).sections.find((x) => x.key === key);
  const back = `#/bo/${encodeURIComponent(deck.id)}`;
  if (!s) return `${head('Không thấy bài', back)}`;
  const asText = !s.items.length || ['doc', 'phanloai', 'noi'].includes(s.type) || /^\|/m.test(s.raw);
  const answer = (a) => `<details><summary>Xem đáp án</summary><div class="ans">${markdown(a)}</div></details>`;
  const items = asText
    ? `<article class="card md">${markdown(s.raw)}</article>${s.items.some((i) => i.answer) || s.whole ? `<article class="card">${answer(s.whole || s.items.map((i) => `${i.num}. ${i.answer}`).join('\n'))}</article>` : ''}`
    : s.items.map((it, n) => `${n && it.group !== s.items[n - 1].group ? '<hr>' : ''}<article class="card q"><p><span class="no">${it.num}</span>${esc(it.text)}</p>
        ${it.options.map((o) => `<div class="opt">${o.key}. ${esc(o.text)}</div>`).join('')}${it.answer ? answer(it.answer) : ''}</article>`).join('');
  const quiz = s.qs;
  return `${head(`${s.kind} ${s.num}`, back)}<p class="sub">${esc(s.title)}</p>
  ${quiz.length ? `<a class="big" href="${back}/${s.key}/lam">▶ Làm bài (${quiz.length} câu)</a>` : ''}
  <p class="hint">${quiz.length ? 'Xem trước đề' : 'Bài này chưa làm được, chỉ xem đề.'}</p><div class="list">${items}</div>`;
}

async function docScreen(deck, i) {
  const f = deck.files[+i];
  return `${head('Từ vựng và ngữ pháp', `#/bo/${encodeURIComponent(deck.id)}`)}<article class="card md">${markdown(await text(f.path))}</article>`;
}

function settingsScreen() {
  const groups = [...new Set(SETTINGS.map((s) => s.nhom))];
  return `${head('Cài đặt', '#/')}${groups.map((g) => `<section class="card"><h2>${g}</h2>${SETTINGS.filter((s) => s.nhom === g).map((s) => `
    <div class="setting"><h3>${s.ten}</h3><div class="chips" role="group" aria-label="${s.ten}">${s.chon.map(([v, label]) => `<button class="chip ${get(s.id) === v ? 'on' : ''}" aria-pressed="${get(s.id) === v}" data-set="${s.id}" data-value="${v}">${label}</button>`).join('')}</div></div>`).join('')}</section>`).join('')}`;
}

// Gom câu của cả nhóm chủ đề để ra đề.
function examIntro(group, key, title) {
  const [muc, nhom] = key.split('/');
  const back = groupUrl(muc, nhom);
  if (!group.length) return { html: `${head('Thi thử', back)}<p class="card">Chưa có bài để ra đề.</p>` };
  const html = `${head(title, back)}<section class="card">${THI.phan.map((p, i) => `<p class="row"><span>Phần ${i + 1}: ${p.ten}</span><b>${p.cau} câu · ${p.phut} phút</b></p>`).join('')}
    <p class="hint">Hết giờ tự nộp · Đạt từ ${THI.dat * 100}%</p></section><button class="big" data-act="thi">▶ Bắt đầu thi</button>`;
  return {
    html,
    bind(box) {
      box.querySelector('[data-act="thi"]').addEventListener('click', async (e) => {
        e.currentTarget.disabled = true;
        e.currentTarget.textContent = 'Đang ra đề…';
        const mine = turn;
        const pool = []; const heard = [];
        for (const deck of group) {
          const data = await deckData(deck);
          const tag = (x) => ({ ...x, deck: deck.id });
          pool.push(...data.sections.flatMap((s) => s.qs).filter((x) => x.q.kind !== 'mau' && !x.item.listen).map(tag));
          heard.push(...data.sections.flatMap(fromSection).filter((x) => x.q.kind !== 'match').map(tag), ...fromVocab(await deckVocab(deck)).map(tag));
        }
        if (mine !== turn) return;
        setLookupVisible(false);
        startExam(box, { key, title, parts: buildExam(pool, heard), back });
      });
    },
  };
}

// những gì các màn Ôn lại, Xu, Thống kê cần từ đây
const context = {
  async load(id) {
    // 'kho': từ vựng chung, không thuộc bộ nào
    if (id === 'kho') return { data: { sections: [] }, vocab: await allWords() };
    const deck = decks.find((d) => d.id === id);
    return deck && { data: await deckData(deck), vocab: await deckVocab(deck) };
  },
  // mọi số liệu, bài và từ đều lọc theo tiếng đang học
  inLang(deck, qid) {
    if (deck === 'kho') return (isCJK(qid.replace(/^\w+-/, '')) ? 'Trung' : 'Anh') === get('tieng');
    // 'muc-…' là bộ bài, 'muc/nhóm' là đề thi
    const lang = mucs.find((m) => m.id === deck.split(/[-/]/)[0])?.ngonNgu;
    return !lang || lang === get('tieng');
  },
  dailyWords: async () => (await dailyWords()).filter((w) => context.inLang('kho', `tu-${w.word}`)),
  allWords: async () => (await allWords()).filter((w) => context.inLang('kho', `tu-${w.word}`)),
  name: (id) => { if (id === 'kho') return 'Kho từ vựng'; const d = decks.find((x) => x.id === id); return d && `${d.muc === 'hsk' ? '' : `${mucs.find((m) => m.id === d.muc)?.ten} · `}${deckName(d)}`; },
  lang: (id) => mucs.find((m) => m.id === decks.find((d) => d.id === id)?.muc)?.ngonNgu,
  group: (key) => key.split('/')[1] || key,
  redraw: () => render(true),
  quiz(list, back, more) { sky(false); stopQuiz(); main.className = 'enter'; setLookupVisible(true); startQuiz(main, { deck: list[0].deck, list, back, mix: true, ...more }); },
  write(words, back) { sky(false); main.className = 'enter'; startWriting(main, { deck: words[0].deck, words, back, guide: false }); },
};

let turn = 0;
async function render(keepScroll) {
  const mine = ++turn;
  stopQuiz();
  stopExam();
  const [, page, id, sub, extra] = location.hash.split('/');
  let bind = null;
  const deck = page === 'bo' && decks.find((d) => d.id === decodeURIComponent(id));
  setLookupVisible(Boolean(deck));
  await loadSaved();
  if (mine !== turn) return;
  let html;
  try {
    if (page === 'caidat') html = settingsScreen();
    else if (!page || ['on', 'so', 'kho', 'xu', 'thongke'].includes(page)) {
      // địa chỉ trống là sảnh; '#/on' cũ cũng về sảnh
      const screen = await ({ so: bookScreen, kho: vocabStore, xu: coinScreen, thongke: statsScreen }[page] || loungeScreen)(context);
      ({ html, bind } = screen);
    }
    else if (page === 'thi') {
      const nhom = decodeURIComponent(sub || '');
      const group = decks.filter((d) => d.muc === id && d.nhom === nhom && d.so);
      const title = `Thi thử ${id === 'tienganh' ? 'IELTS' : id === 'thuongmai' ? `BC, ${nhom}` : nhom}`;
      ({ html, bind } = examIntro(group, `${id}/${nhom}`, title));
    }
    else if (!deck) html = library(id, sub);
    else if (sub === 'tl') html = await docScreen(deck, extra);
    else if (sub === 'kiemtra') {
      const data = await deckData(deck);
      if (mine !== turn) return;
      const all = data.sections.flatMap((s) => s.qs).filter((x) => x.q.kind !== 'mau');
      const list = pickExam(all.sort(() => Math.random() - 0.5), 30);
      const back = `#/bo/${encodeURIComponent(deck.id)}`;
      if (list.length) {
        main.className = 'enter';
        startQuiz(main, { deck: deck.id, list, back, exam: NEED });
        return;
      }
      html = `${head('Chưa có câu để làm', back)}`;
    }
    else if (sub === 'tu') html = await vocabScreen(deck);
    else if (sub === 'viet' && !extra) html = await writeScreen(deck);
    else if (sub === 'viet') {
      const list = (await deckVocab(deck)).filter((e) => writable(e.word).length);
      if (mine !== turn) return;
      const max = Number(get('socau')) || list.length;
      const pick = [...list].sort(() => Math.random() - 0.5).slice(0, max);
      setLookupVisible(false);
      main.className = 'enter';
      startWriting(main, { deck: deck.id, words: pick, back: `#/bo/${encodeURIComponent(deck.id)}/viet`, guide: extra === 'do' });
      return;
    }
    else if (sub === 'nghe' && !extra) html = await listenScreen(deck);
    else if (sub === 'nghe') {
      const data = await deckData(deck);
      const list = extra === 'tu' ? fromVocab(await deckVocab(deck)) : data.sections.flatMap(fromSection).filter((x) => x.q.listen.type === extra);
      if (mine !== turn) return;
      const back = `#/bo/${encodeURIComponent(deck.id)}/nghe`;
      if (list.length) {
        main.className = 'enter';
        startQuiz(main, { deck: deck.id, list, back, mix: extra === 'tu' });
        return;
      }
      html = `${head('Chưa có câu để làm', back)}`;
    }
    else if (extra === 'lam') {
      const data = await deckData(deck);
      if (mine !== turn) return;
      const list = sub === 'all'
        ? data.sections.flatMap((s) => s.qs).filter((x) => x.q.kind !== 'mau')
        : data.sections.filter((s) => s.key === sub).flatMap((s) => s.qs);
      const back = `#/bo/${encodeURIComponent(deck.id)}${sub === 'all' ? '' : `/${sub}`}`;
      if (list.length) {
        main.className = 'enter';
        startQuiz(main, { deck: deck.id, list, back });
        return;
      }
      html = `${head('Chưa có câu để làm', back)}`;
    }
    else if (sub) html = await sectionScreen(deck, sub);
    else html = await deckScreen(deck);
  } catch {
    html = `${head('Lỗi', '#/')}<p class="card">Không tải được bài. Kiểm tra mạng rồi thử lại.</p>`;
  }
  if (mine !== turn) return;
  const y = scrollY;
  main.innerHTML = html;
  main.className = keepScroll ? 'still' : 'enter';
  scrollTo(0, keepScroll ? y : 0);
  bind?.(main);
  // cảnh nền chỉ có ở sảnh và hai bước chọn mục
  sky(!page || page === 'on' || (page === 'hoc' && !main.querySelector('.tree')));
  paintProgress(mine).catch((e) => console.warn(e));
}

document.addEventListener('click', (e) => {
  const el = e.target.closest('button, a, summary');
  if (!el) return;
  beep();
  // link trỏ về đúng địa chỉ đang đứng (thoát bài ôn) thì không có hashchange: tự vẽ lại
  if (el.tagName === 'A' && el.getAttribute('href') === location.hash) render(false);
  const { set: id, value } = el.dataset;
  if (el.dataset.loai !== undefined) { chon = { ...chon, loai: el.dataset.loai }; render(true); }
  if (id) { set(id, value); beep([523, 784]); render(true); }

});

async function start() {
  document.title = APP_NAME;
  apply();
  try {
    mucs = JSON.parse(await text('noidung/muc.json'));
    decks = buildDecks(JSON.parse(await text('noidung/danhsach.json')));
  } catch {
    main.innerHTML = '<p class="card">Không tải được danh sách bài.</p>';
    return;
  }
  // được xu thì hiện đồng xu bay lên
  onRecord(async (row) => {
    const got = await reward(row).catch(() => 0);
    if (!got) return;
    const el = document.createElement('div');
    el.className = 'gain';
    el.setAttribute('role', 'status');
    el.innerHTML = `<span class="coin"></span> +${got} xu`;
    document.body.append(el);
    beep([988, 1319, 1568]);
    setTimeout(() => el.remove(), 1500);
  });
  initLookup(getDict);
  addEventListener('hashchange', (e) => {
    if (!examRunning()) { render(false); return; }
    // đang thi: giữ nguyên bài, đưa địa chỉ về chỗ cũ rồi mới hỏi
    const to = new URL(e.newURL).hash;
    const from = new URL(e.oldURL).hash;
    if (to === from) return;
    history.pushState(null, '', from);
    askLeave(() => { location.hash = to; });
  });
  await render(false);
  if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(() => {});
}
start();
