import { APP_NAME } from './cauhinh.js';
import { SETTINGS, get, set, apply, dangToi, langMenu, rungMay } from './caidat.js';
import * as nhac from './nhac.js';
import { parseDeck } from './docfile.js';
import { buildDecks } from './thuvien.js';
import { markdown, esc } from './md.js';
import { beep } from './am.js';
import { questionsOf } from './cham.js';
import { startQuiz, stopQuiz } from './lam.js';
import { parseVocab, makeDict, isCJK } from './tudien.js';
import { fromSection, fromVocab } from './nghe.js';
import { buildRound, wordStates, statusOf } from './tuvung.js';
import { speak, voiceFor, noVoice, chiChu } from './doc.js';
import { all as dbAll } from './kho.js';
import { startWriting, writable } from './viet.js';
import { initLookup, setLookupVisible } from './tra.js';
import * as tr from './truyen.js';
import * as hk from './hskk.js';
import * as ck from './cuoikhoa.js';
import * as lr from './lr.js';
import { live } from './canh.js';
import { buildExam, startExam, stopExam, examRunning, askLeave } from './thi.js';
import { bookScreen, vocabStore, coinScreen, statsScreen, dataCard, bindData } from './man.js';
import { loungeScreen } from './sanh.js';
import { sky } from './troi.js';
import { loadSaved, saveButton } from './so.js';
import { reward, day } from './xu.js';
import { thuongGem } from './gem.js';
import { BO, ngocBo } from './xubo.js';
import { theNhiemVu, veNhiemVu } from './nhiemvu.js';
// Bảo Các và Thiên Cơ kéo theo nhiều hình vẽ: vào màn mới nạp
const theScreen = async (ctx) => (await import('./the-man.js')).theScreen(ctx);
const boScreen = async (ctx, id) => (await import('./bobai-man.js')).boScreen(ctx, id);
import * as np from './nguphap.js';
import { THI } from './cauhinh.js';
import { studyDays, noiTiep } from './lich.js';
import { splitLong, buildPath, isTopicOpen, seenSet, markSeen } from './lotrinh.js';
import { NEED, topicProgress, rootProgress, pickExam, gradable } from './tiendo.js';
import { all, answeredRight, onRecord } from './kho.js';
import { canTai, khoCua } from './tai.js';
import { lamNutSang } from './nutsang.js';
import { coCanhMoi, canhMoi, kieuTheoGio } from './canhmoi.js';
import { buoiTheoGio } from './buoi.js';
import { startSync } from './dongbo.js';
import { icon, plane, glyph } from './icons.js';
import { road } from './duong.js';
import { toeicIntro, chonNhom } from './toeic.js';

const main = document.getElementById('man');
const TYPES = {
  tracnghiem: ['ABC', 'Trắc nghiệm'], dien: ['_ _', 'Điền từ'], noi: ['o-o', 'Nối'], sapxep: ['123', 'Sắp xếp'],
  demo: ['✍', 'Đề mở'], viet: ['ABc', 'Viết'], doc: ['≡', 'Đọc hiểu'], nghe: ['♪', 'Nghe'], mau: ['★', 'Tự luyện'], phanloai: ['▦', 'Phân loại'], khac: ['?', 'Tổng hợp'],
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
let danhSach = [];

const parsed = new Map();
async function deckData(deck) {
  // giữ cả lời hứa đang chạy để hai nơi cùng hỏi thì chỉ đọc file một lần
  if (!parsed.has(deck.id)) {
    const job = (async () => {
      const files = await Promise.all(deck.files.filter((f) => !f.laTaiLieu).map(async (f) => ({ name: f.name, text: await text(f.path) })));
      const data = parseDeck(files);
      for (const s of data.sections) s.qs ||= questionsOf(s);
      data.sections = splitLong(data.sections);
      return data;
    })();
    job.catch(() => parsed.delete(deck.id));
    parsed.set(deck.id, job);
  }
  return parsed.get(deck.id);
}

// Chỉ bộ đã từng học mới có tiến độ: tính tiến độ và khóa mở khỏi phải đọc (và tải) bài còn khóa.
async function daHoc() {
  const co = new Set((await all('luot')).map((r) => r.deck));
  for (const id of seenSet()) co.add(id.split('|')[0]);
  return (d) => co.has(d.id);
}
const RONG = { sections: [] };
// Tính tiến độ chỉ cần mã câu chấm được của từng bài: đọc bài một lần rồi ghi lại, lần sau khỏi đọc cả bộ.
// Đổi nội dung (mã file) hoặc lên bản app mới (tên kho) thì đọc lại.
let banKho;
let maFile;
const ban = () => (banKho ||= (async () => (await globalThis.caches?.keys())?.find((n) => n.startsWith('azur-v')) || '')().catch(() => ''));
const tienDoGon = new Map();
async function duLieuHoc(d, co) {
  if (!co(d)) return RONG;
  maFile ||= new Map(danhSach.map((x) => [`noidung/${x.muc}/${x.file}`, x.ma]));
  const dau = `${await ban()}|${d.files.map((f) => maFile.get(f.path)).join()}`;
  const key = `ocaso-td:${d.id}`;
  let gon = tienDoGon.get(d.id);
  if (!gon) { try { gon = JSON.parse(localStorage.getItem(key)); } catch { /* bỏ qua */ } }
  if (gon?.dau !== dau) {
    let data;
    try { data = await deckData(d); } catch { return RONG; }
    gon = { dau, bai: data.sections.map((s) => gradable(s).join(' ')) };
    try { localStorage.setItem(key, JSON.stringify(gon)); } catch { /* máy không cho lưu */ }
  }
  tienDoGon.set(d.id, gon);
  return { sections: gon.bai.map((ids) => ({ qs: (ids ? ids.split(' ') : []).map((id) => ({ item: { id }, q: {} })) })) };
}

const storyCache = new Map();
function stories(cap) {
  if (!storyCache.has(cap)) storyCache.set(cap, text(tr.storyFile(cap)).then(tr.parseStories));
  return storyCache.get(cap);
}

// Bảng từ gộp sẵn theo môn (HSK theo cấp) (tools/tao-danh-sach.ps1 tạo), khỏi phải đọc từng bài.
const khoTu = new Map();
async function tuCuaFile(path) {
  const ten = khoCua(path);
  if (!khoTu.has(ten)) khoTu.set(ten, text(ten).then(JSON.parse));
  let kho;
  try { kho = await khoTu.get(ten); } catch { khoTu.delete(ten); return parseVocab(await text(path)); }
  return (kho[path] || []).map(([word, pinyin, pos, meaning]) => ({ word, pinyin, pos, meaning }));
}

const words = new Map();
async function deckVocab(deck) {
  if (!words.has(deck.id)) {
    const all = await Promise.all(deck.files.filter((f) => f.name.endsWith('.md')).map((f) => tuCuaFile(f.path)));
    words.set(deck.id, [...new Map(all.flat().map((e) => [e.word, e])).values()]);
  }
  return words.get(deck.id);
}

let daily;
const tuThem = () => (daily ||= text('noidung/tungay.md').then(parseVocab).then((l) => l.map((e) => ({ ...e, ng: isCJK(e.word) ? 'Trung' : 'Anh' }))).catch(() => []));
// Từ mỗi ngày của từng tiếng: noidung/tungay/<tiếng>.json, mỗi phần tử là các từ của một ngày.
const TEP_TU = { Trung: 'trung', Anh: 'anh', Hàn: 'han', Nhật: 'nhat', Pháp: 'phap' };
const tuDay = new Map();
function tuNgay(ng) {
  if (!tuDay.has(ng)) {
    tuDay.set(ng, text(`noidung/tungay/${TEP_TU[ng]}.json`).then((t) => note(JSON.parse(t).flatMap((g, i) => g.map((e) => (
      { word: e.w, pinyin: e.p, pos: e.t || '', meaning: e.m, vd: e.vd, dich: e.d, ghi: e.g, ng, nhom: i + 1 }
    ))))).catch(() => { tuDay.delete(ng); return []; }));
  }
  return tuDay.get(ng);
}
// Hết file thì phát tiếp: Hàn, Nhật, Pháp lấy thẻ từ của bài; Trung, Anh lấy tungay.md.
async function dailyWords(ng) {
  const file = await tuNgay(ng);
  if (!file.length) return [];
  // chưa dùng gần hết file thì chưa cần đọc tới thẻ từ
  if (studyDays(await all('luot'), day()).length + 3 < file.at(-1).nhom) return file;
  return noiTiep(file, CO_THE.includes(ng) ? await cardsOf(ng) : (await tuThem()).filter((w) => w.ng === ng));
}

// Tiếng mới có thẻ từ riêng theo bài.
const CO_THE = ['Hàn', 'Nhật', 'Pháp'];
const wordLangs = new Map(); // từ → các tiếng có từ này
const note = (list) => { for (const e of list) wordLangs.set(e.word, (wordLangs.get(e.word) || new Set()).add(e.ng)); return list; };
const langOfMuc = (id) => mucs.find((m) => m.id === id)?.ngonNgu;
const cards = new Map();
function cardsOf(ng) {
  if (!cards.has(ng)) {
    const files = decks.filter((d) => langOfMuc(d.muc) === ng).flatMap((d) => d.files.filter((f) => f.name.startsWith('TheTu_')));
    // mất mạng mà thiếu file thì dùng phần đang có, lần sau đọc lại
    let thieu = false;
    cards.set(ng, Promise.all(files.map((f) => tuCuaFile(f.path).catch(() => { thieu = true; return []; }))).then((l) => {
      if (thieu) cards.delete(ng);
      return note(l.flat().map((e) => ({ ...e, ng })));
    }));
  }
  return cards.get(ng);
}
// Sổ từ ghi chung cho mọi tiếng: chữ La-tinh hay chữ Hán thuần thì phải dò thẻ từ mới biết của tiếng nào.
// Chỉ đọc bộ thẻ cần cho tiếng đang học (tiếng Trung, Hàn khỏi đọc), đừng đọc cả ba tiếng lúc mở app.
// Chỉ cần khi có từ đã ôn hay đã lưu mà nhìn chữ không biết là tiếng nào.
const sanTu = async () => {
  const can = { 'Pháp': 'Pháp', Anh: 'Pháp', 'Nhật': 'Nhật' }[get('tieng')];
  if (!can) return;
  const mo = (r) => r.deck === 'kho' && !/[\p{Script=Hangul}\p{Script=Hiragana}\p{Script=Katakana}]/u.test(r.qid);
  if (!(await all('luot')).some(mo) && !(await loadSaved()).some(mo)) return;
  await Promise.all([tuNgay(get('tieng')), tuNgay(can), cardsOf(can)]).catch(() => {});
};
// Bảng từ của tiếng đang học (chỉ đọc bộ của tiếng ấy, khỏi tải tiếng khác).
const stores = new Map();
const allWords = () => {
  const ng = get('tieng');
  if (!stores.has(ng)) {
    stores.set(ng, (async () => {
      let thieu = false;
      const hut = () => { thieu = true; return []; };
      const lists = await Promise.all(decks.filter((d) => langOfMuc(d.muc) === ng).map((d) => deckVocab(d).then((l) => l.map((e) => ({ ...e, ng }))).catch(hut)));
      const fromStories = ng === 'Trung' ? (await Promise.all(tr.CAP.map((c) => stories(c).catch(hut)))).flat().flatMap((s) => s.words.map((w) => ({ ...w, ng }))) : [];
      const them = (await tuThem()).filter((w) => w.ng === ng);
      const theoNgay = await tuNgay(ng);
      if (!theoNgay.length) thieu = true;
      // mất mạng thì còn thiếu bài chưa tải: đừng nhớ bảng này, lần sau gom lại
      if (thieu) { stores.delete(ng); dicts.delete(ng); }
      return note([...new Map([...fromStories, ...lists.flat(), ...them, ...theoNgay].map((e) => [`${e.ng}|${e.word}`, e])).values()]);
    })());
  }
  return stores.get(ng);
};

// Từ điển chung: gom bảng từ vựng của mọi bộ, tách chữ Hán/Nhật và tiếng Anh.
const dicts = new Map();
async function getDict(lang) {
  const ng = get('tieng');
  if (!dicts.has(ng)) {
    dicts.set(ng, allWords().then((all) => {
      const mine = all.filter((e) => e.ng === ng);
      return { cjk: makeDict(mine.filter((e) => isCJK(e.word))), en: makeDict(mine.filter((e) => !isCJK(e.word))) };
    }));
  }
  // chữ Hán, kana tra theo từng ký tự; chữ La-tinh và Hangul tra theo từ
  return (await dicts.get(ng))[['en', 'fr', 'ko'].includes(lang) ? 'en' : 'cjk'];
}

const head = (title, back) => `<header class="top"><a class="key" href="${back}" aria-label="Quay lại">${glyph('lui')}</a><h1>${esc(title)}</h1><a class="key" href="#/caidat" aria-label="Cài đặt">${glyph('cai')}</a></header>`;
const deckName = (d) => (!d.so ? d.ten : d.on ? `${d.nhom} · ${d.ten}` : d.nhom === 'Chủ đề' ? `Chủ đề ${d.so}` : `${d.nhom} · Chủ đề ${d.so}`);

// Chọn bài theo từng bước: mục → cấp (hoặc giai đoạn) → chủ đề. Mỗi bước một địa chỉ riêng nên nút quay lại dùng được.
// nhóm chỉ toàn tài liệu (không có chủ đề) thì không tính là một cấp, tài liệu nằm cuối danh sách bài
const groupsOf = (muc) => [...new Set(decks.filter((d) => d.muc === muc && d.so).map((d) => d.nhom))];
const groupUrl = (muc, nhom) => `#/hoc/${muc}/${encodeURIComponent(nhom)}`;
// IELTS chia như một bài thi; chủ đề từ vựng cũ nằm ở mục riêng
const KY_NANG = [['Listening', 'Listening'], ['Reading', 'Reading'], ['Writing', 'Writing'], ['Speaking', 'Speaking'], ['Chủ đề', 'Từ vựng và ngữ pháp'], ['', 'Kiểm tra']];
const laKyNang = (deck) => (deck.muc === 'tienganh' && deck.nhom !== 'Chủ đề') || (deck.muc === 'toeic' && deck.nhom !== 'Từ vựng');
const TOEIC_NHOM = ['Ngữ pháp', 'Từ vựng', 'Đọc', 'Nghe'];
const groupName = (muc, nhom) => (muc.id === 'tienganh' ? KY_NANG.find(([g]) => g === nhom)?.[1] || muc.ten : muc.id === 'hsk' ? nhom : muc.id === 'toeic' ? `TOEIC · ${nhom}` :
 groupsOf(muc.id).length > 1 ? `${muc.ten} · ${nhom}` : muc.ten);

// ô chọn mục, cấp: ở giao diện Hoàng hôn là "cổng" ra máy bay, mỗi mục một màu
// lit: thẻ quan trọng có viền sáng chạy quanh và họa tiết ở góc
const pick = (muc, href, i, name, pct = '', lit = false) => `<a class="card deck gate" data-gate="${muc}" style="--i:${i}" href="${href}">${lit ? '<i class="ring" aria-hidden="true"></i><i class="goc a" aria-hidden="true"></i><i class="goc b" aria-hidden="true"></i>' : ''}<span class="name"><small class="gate-no">Cổng 0${i + 1}</small><b>${esc(name)}</b>${pct}</span><span class="go">▶</span></a>`;

async function library(mucId, nhomRaw) {
  const mine = mucs.filter((m) => m.ngonNgu === get('tieng'));
  const muc = mine.find((m) => m.id === mucId);
  if (!muc) {
    return `<header class="top"><a class="key" href="#/" aria-label="Quay lại">${glyph('lui')}</a><h1 class="sach" aria-label="Vào học" title="Vào học">${icon('tu')}</h1>${langMenu()}<a class="key" href="#/caidat" aria-label="Cài đặt">${glyph('cai')}</a></header>
    <div class="scene"><div class="cloud c1"></div><div class="cloud c2"></div><div class="cloud c3"></div><div class="plane">${plane()}</div><p class="logo"><span class="hieu">${APP_NAME}</span></p></div>
    <div class="list decks">${mine.map((m, i) => pick(m.id, `#/hoc/${m.id}`, i, m.ten, '', true)).join('') || '<p class="card">Sắp có.</p>'}${get('tieng') === 'Trung' ? pick('hsk', '#/bk', mine.length, 'Bắc Kinh', '', true) : ''}</div>`;
  }
  if (muc.id === 'hskk') return hk.homeScreen();
  const groups = groupsOf(muc.id);
  const wanted = decodeURIComponent(nhomRaw || '');
  // mục chỉ có một nhóm thì vào thẳng danh sách bài
  const nhom = groups.includes(wanted) ? wanted : groups.length === 1 ? groups[0] : '';
  if (!nhom && muc.id === 'tienganh') {
    return `${head(muc.ten, '#/hoc').replace('<h1>', '<h1 class="muc">')}
    <div class="list decks">${KY_NANG.map(([g, ten], i) => (lr.KY[g] ? pick(muc.id, `#/lr/${g}`, i, ten) : groups.includes(g) ? pick(muc.id, groupUrl(muc.id, g), i, ten, `<small class="pct" data-group="${muc.id}/${esc(g)}"></small>`)
      : `<div class="card deck gate locked" data-gate="${muc.id}" style="--i:${i}" aria-disabled="true"><span class="name"><b>${esc(ten)}</b><small>Sắp có</small></span></div>`)).join('')}</div>`;
  }
  if (!nhom && muc.id === 'toeic') {
    return `${head(muc.ten, '#/hoc').replace('<h1>', '<h1 class="muc">')}
    <div class="list decks">${TOEIC_NHOM.map((g, i) => pick(muc.id, groupUrl(muc.id, g), i, g, `<small class="pct" data-group="${muc.id}/${esc(g)}"></small>`)).join('')}</div>
    <a class="big plain" href="#/thi/toeic/all">⏱ Thi thử TOEIC</a>`;
  }
  return roadScreen(muc, groups, nhom);
}

// Một mục là một con đường dài: mỗi cấp một chặng, mỗi chủ đề một nút. nhom: cấp cần cuộn tới.
// Bắc Kinh: mục học tạm trong HSK (thư mục backinh/), mở tới mới nạp
const bacKinh = () => import('../backinh/man.js');

async function roadScreen(muc, groups, nhom) {
  const ielts = muc.id === 'tienganh';
  const rieng = ielts || muc.id === 'toeic'; // chia theo kỹ năng: mỗi đường chỉ có một nhóm
  const show = rieng || !groups.length ? [nhom] : groups;
  const extra = decks.filter((d) => d.muc === muc.id && !d.so && (!ielts || nhom === 'Chủ đề'));
  const ok = await answeredRight();
  const seen = seenSet();
  const co = await daHoc();
  let current = false;
  let here = ''; // cấp đang học: nơi đặt hình tiến độ
  const parts = [];
  for (const g of show) {
    const list = decks.filter((d) => d.muc === muc.id && d.nhom === g && d.so);
    const level = muc.id === 'hsk' ? await levelState(g) : null;
    const locked = Boolean(level && !level.open);
    const datas = await Promise.all(list.map((d) => duLieuHoc(d, co)));
    let sum = 0;
    const stops = list.map((d, i) => {
      const ratio = topicProgress(datas[i], ok);
      sum += ratio;
      const done = ok.has(`kt:${d.id}`);
      const open = !locked && isTopicOpen({ deck: d.id, prev: list[i - 1]?.id, data: datas[i], ok, seen });
      const now = open && !done && !current;
      if (now) current = true;
      return {
        href: open ? `#/bo/${encodeURIComponent(d.id)}` : '', glyph: d.on ? '↻' : d.so, name: d.ten || `Chủ đề ${d.so}`,
        note: open ? `${d.on ? 'Bài ôn' : `Chủ đề ${d.so}`} · ${Math.round(ratio * 100)}%` : 'còn khóa', cls: [done ? 'done' : '', now ? 'current' : ''].join(' '),
      };
    });
    // ưu tiên cấp được chọn, sau đó tới cấp có ô đang học
    if (!locked && list.length && (g === nhom || (!here && stops.some((s) => s.cls.includes('current'))))) here = g;
    if (muc.id === 'hsk') {
      const cap = levelOf(g);
      // truyện đọc là trạm ghé bên cạnh đường, không chặn chủ đề nào
      stops.splice(Math.min(2, stops.length), 0, { href: locked ? '' : `#/truyen/${cap}`, glyph: '📖', name: 'Truyện đọc', note: locked ? 'còn khóa' : `truyện HSK ${cap}`, cls: 'story', x: 74 });
      if (ck.SO_DE[cap]) stops.push({ href: '', glyph: '★', name: 'Kết thúc khóa', note: '…', cls: 'goal', x: 28, attrs: ` data-cuoi="${cap}"` });
    }
    const de = ck.capOf(`${muc.id}-${g.match(/\d+/)?.[0]}`); // giai đoạn 2, 3 của Hàn, Nhật, Pháp có đề cuối
    if (de && list.length) stops.push({ href: '', glyph: '★', name: 'Kết thúc khóa', note: '…', cls: 'goal', x: 28, attrs: ` data-cuoi="${de}"` });
    const pct = list.length ? Math.round((sum / list.length) * 100) : 0;
    parts.push({ g, list, stops, locked, note: locked ? lockNote(level) : `Tiến độ ${pct}%` });
  }
  if (extra.length) parts.push({ g: '', list: [], stops: extra.map((d) => ({ href: `#/bo/${encodeURIComponent(d.id)}`, glyph: '📜', name: d.ten || d.nhom, note: 'tài liệu' })), note: '' });
  const topics = parts.some((p) => p.list.length);
  here ||= parts.find((p) => p.list.length && !p.locked)?.g || '';
  const tree = (g) => `<section class="card tree" data-muc="${muc.id}" data-nhom="${esc(g)}"><div class="tree-khung"><canvas width="220" height="220" role="img" aria-label="Hình tiến độ"></canvas>
    <p class="stage">…</p></div></section>`;
  const banner = (p) => (show.length > 1 && p.g ? `<section class="card chang${p.locked ? ' locked' : ''}" data-chang="${esc(p.g)}"${p.g === nhom ? ' data-den' : ''}><b>${esc(p.g)}</b><small>${esc(p.note)}</small>${muc.id === 'hsk' ? `<small class="good" data-final="${levelOf(p.g)}"></small>` : ''}</section>` : '');
  return `${head(muc.id === 'hsk' || show.length > 1 ? muc.ten : groupName(muc, nhom), rieng && groups.length > 1 ? `#/hoc/${muc.id}` : '#/hoc').replace('<h1>', '<h1 class="muc">')}
  ${parts.map((p) => `${banner(p)}${topics && p.g === here ? tree(p.g) : ''}${road(p.stops)}
  ${!p.locked && p.list.length && muc.id !== 'toeic' && (!ielts || nhom === 'Chủ đề') ? `<a class="big plain" href="#/thi/${muc.id}/${encodeURIComponent(p.g)}">⏱ Thi thử${show.length > 1 ? ` ${esc(p.g)}` : ''}</a>` : ''}`).join('') || '<p class="card">Mục này chưa có bài.</p>'}`;
}

const action = (href, icon, name, note) => `<a class="card action" href="${href}"><span class="ico">${icon}</span><b>${name}</b><small>${note}</small></a>`;

const levelOf = (nhom) => Number(nhom.match(/\d+/)?.[0]) || 1;

// Hình tiến độ: cây cho mỗi cấp HSK, bến cảng cho Thương mại, còn lại xem js/canhmoi.js.
async function paintScene(card, ok, mine) {
  const muc = card.dataset.muc;
  // cây tính theo cấp đang chọn; cảng và hải đăng tính cả mục
  const list = decks.filter((d) => d.muc === muc && d.so && !d.on && (muc === 'thuongmai' || d.nhom === card.dataset.nhom)); // cảnh chỉ tính bài học
  const topics = [];
  const vocab = new Map();
  const co = await daHoc();
  const khoa = `${muc}/${card.dataset.nhom}`;
  const moi = coCanhMoi(khoa) ? await canhMoi(khoa) : null;
  for (const deck of list) {
    topics.push(topicProgress(await duLieuHoc(deck, co), ok));
    if (!moi && co(deck) && !['thuongmai', 'tienganh'].includes(muc)) for (const w of await deckVocab(deck).catch(() => [])) vocab.set(w.word, w);
    if (mine !== turn) return;
  }
  const passed = list.map((d) => ok.has(`kt:${d.id}`));
  const names = list.map((d) => `${muc === 'thuongmai' ? d.nhom + ' · ' : ''}Chủ đề ${d.so}`);
  const total = topics.reduce((a, b) => a + b, 0) / topics.length;
  const pct = `${Math.round(total * 100)}%`;
  const full = passed.every(Boolean);
  let def; let stage = pct; // số hiện ở góc trên bên phải của khung cảnh
  // mã vẽ cảnh chỉ nạp khi mở đúng mục đó
  const ve = moi ? null : await import(['thuongmai', 'tienganh'].includes(muc) ? './ben.js' : './cay.js');
  if (mine !== turn) return;
  if (moi) def = moi(kieuTheoGio(moi), topics, passed, names);
  else if (muc === 'thuongmai') def = ve.harborScene(topics, passed, names, buoiTheoGio());
  else if (muc === 'tienganh') def = ve.lightScene(topics, passed, names, buoiTheoGio());
  else {
    // rễ tính trên cả cấp: bài chưa học coi như chưa thuộc từ nào
    const roots = rootProgress([...vocab.values()], ok) * (list.filter(co).length / list.length);
    def = ve.treeScene(levelOf(card.dataset.nhom), topics, roots, passed, names, buoiTheoGio());
  }
  card.querySelector('.stage').textContent = stage;
  live(card.querySelector('canvas'), def, () => {});
}

// Nghe, Đọc IELTS: mỗi đợt là một phần của cảnh, lớn theo số bài đã làm.
async function veCanhLR(box, ky, best) {
  const scene = await canhMoi(`tienganh/${ky}`);
  const card = box.querySelector('.tree');
  if (!card?.isConnected) return;
  const tienDo = Array.from({ length: lr.DOT }, (_, i) => {
    const dau = `${lr.KY[ky].chu}${String(i + 1).padStart(2, '0')}-`;
    return Math.min(1, [...best.keys()].filter((k) => k.startsWith(dau)).length / lr.soBai(i + 1, ky));
  });
  card.querySelector('.stage').textContent = `${Math.round((tienDo.reduce((a, b) => a + b, 0) / tienDo.length) * 100)}%`;
  live(card.querySelector('canvas'), scene(kieuTheoGio(scene), tienDo, tienDo.map((t) => t === 1), tienDo.map((_, i) => `Đợt ${i + 1}`)), () => {});
}

// Vẽ cây và phần trăm sau khi màn đã hiện, để mở màn không bị chờ.
async function paintProgress(mine) {
  const slots = [...main.querySelectorAll('.pct')];
  const card = main.querySelector('.tree:not(.vuon):not([data-lr])'); // vườn HSKK tự vẽ trong hskk.js, Nghe Đọc ở veCanhLR
  if (!slots.length && !card) return;
  const ok = await answeredRight();
  const co = await daHoc();
  for (const slot of slots) {
    const list = decks.filter((d) => `${d.muc}/${d.nhom}` === slot.dataset.group);
    let sum = 0;
    for (const deck of list) {
      sum += topicProgress(await duLieuHoc(deck, co), ok);
      if (mine !== turn) return;
    }
    slot.textContent = `Tiến độ ${Math.round((sum / list.length) * 100)}%`;
  }
  if (card) await paintScene(card, ok, mine);
}

const topicsOf = (deck) => decks.filter((d) => d.muc === deck.muc && d.nhom === deck.nhom && d.so);
const prevTopic = (deck) => { const list = topicsOf(deck); return list[list.indexOf(deck) - 1]; };

// Cấp HSK sau mở khi tiến độ cả cấp trước đạt NEED; cấp đã học dở thì vẫn mở.
async function levelState(nhom) {
  const n = levelOf(nhom);
  if (n <= 1) return { open: true, pct: 100, prev: '' };
  const of = (level) => decks.filter((d) => d.muc === 'hsk' && d.so && levelOf(d.nhom) === level);
  const ok = await answeredRight();
  const seen = seenSet();
  const co = await daHoc();
  let started = false;
  for (const d of of(n)) {
    if ([...seen].some((id) => id.startsWith(`${d.id}|`)) || (await duLieuHoc(d, co)).sections.some((s) => s.qs.some((x) => ok.has(x.item.id)))) { started = true; break; }
  }
  const before = of(n - 1);
  let sum = 0;
  for (const d of before) sum += topicProgress(await duLieuHoc(d, co), ok);
  const ratio = before.length ? sum / before.length : 1;
  return { open: started || ratio >= NEED, pct: Math.floor(ratio * 100), prev: `HSK ${n - 1}` };
}
// Tiến độ trung bình các chủ đề của một cấp HSK (0..1).
async function levelRatio(cap) {
  const list = decks.filter((d) => d.muc === ck.mucOf(cap) && d.so && d.nhom === ck.nhomOf(cap));
  const ok = await answeredRight();
  const co = await daHoc();
  let sum = 0;
  for (const d of list) sum += topicProgress(await duLieuHoc(d, co), ok);
  return list.length ? sum / list.length : 0;
}

// đề kết thúc khóa: đọc một lần rồi giữ lại
const finals = new Map();
async function finalSectionOf(cap, de) {
  const id = `${cap}-${de}`;
  if (!finals.has(id)) {
    const file = ck.examFile(cap, de);
    const raw = await text(file);
    const data = file.endsWith('.json') ? JSON.parse(raw) : null;
    finals.set(id, Object.assign(ck.finalSection(cap, de, data ? data.qs : ck.parseFinal(raw)), { tuLuan: data?.open || [] }));
  }
  return finals.get(id);
}

// Ô "Bài kết thúc khóa" mở khi cả cấp đạt NEED; đã từng thi thì vẫn mở.
async function finalGate(cap) {
  const state = await ck.finalState(cap);
  const ratio = await levelRatio(cap);
  return { state, pct: Math.floor(ratio * 100), open: ratio >= NEED || state.list.some((x) => x.tried) || Boolean(ck.pending(cap)) };
}

async function paintFinal(mine) {
  for (const slot of main.querySelectorAll('[data-final]')) {
    const state = await ck.finalState(+slot.dataset.final);
    if (mine !== turn) return;
    slot.textContent = state.done ? '✔ Hoàn thành' : '';
  }
  for (const card of main.querySelectorAll('[data-cuoi]')) {
    const cap = ck.capOf(card.dataset.cuoi);
    const gate = await finalGate(cap);
    if (mine !== turn) return;
    card.querySelector('small').textContent = gate.state.done ? '✔ Đã hoàn thành khóa' : gate.open ? `Đã đỗ ${gate.state.passed}/${gate.state.total} đề` : `Còn khóa · ${gate.pct}/${NEED * 100}%`;
    if (!gate.open) continue;
    const li = card.closest('li');
    li.classList.remove('locked');
    li.classList.toggle('done', gate.state.done);
    // nút khóa là span, mở rồi thì đổi thành đường dẫn
    const a = document.createElement('a');
    a.className = 'node';
    a.href = `#/cuoi/${cap}`;
    a.append(...card.childNodes);
    card.replaceWith(a);
  }
}

const lockNote = (st) => `Còn khóa · ${st.prev}: ${st.pct}/${NEED * 100}%`;
const lockedCard = (st, back, title) => `${head(title, back)}<p class="card">Cấp này còn khóa. Học ${st.prev} đạt ${NEED * 100}% để mở (đang ${st.pct}%).</p><a class="big" href="#/hoc/hsk/${encodeURIComponent(st.prev)}">Tới ${st.prev}</a>`;

// Truyện đọc: chọn cấp → chọn truyện → đọc → làm câu hỏi.
async function storyScreen(capRaw, numRaw) {
  const cap = tr.CAP.includes(+capRaw) ? +capRaw : 0;
  if (!cap) return library('hsk');
  const st = await levelState(`HSK ${cap}`);
  if (!st.open) return lockedCard(st, '#/hoc/hsk', `Truyện HSK ${cap}`);
  const list = await stories(cap);
  const sections = tr.storySections(cap, list);
  const ok = await answeredRight();
  const at = list.findIndex((s) => s.num === +numRaw);
  if (at >= 0) return `${head(list[at].zh, `#/truyen/${cap}`)}<p class="sub center">${esc(list[at].viet)}</p>${tr.readerHtml(cap, list[at])}`;
  return `${head(`Truyện HSK ${cap}`, `#/hoc/hsk/HSK%20${cap}`)}<div class="list decks">${list.map((s, i) => `<a class="card deck" style="--i:${Math.min(i, 8)}" href="#/truyen/${cap}/${s.num}"><span class="code">${String(s.num).padStart(2, '0')}</span><span class="name"><b lang="zh">${esc(s.zh)}</b><small>${esc(s.viet)}</small><small>${tr.storyRead(sections[i], ok) ? '✔ Đã đọc' : esc(s.topic)}</small></span><span class="go">▶</span></a>`).join('')}</div>`;
}

// Lộ trình của một chủ đề theo những gì đã học.
async function pathOf(deck) {
  const data = await deckData(deck);
  const vocab = await deckVocab(deck);
  const ok = await answeredRight();
  const seen = seenSet();
  const docs = deck.files.map((f, i) => ({ ...f, i })).filter((f) => f.laTaiLieu && !f.name.startsWith('TheTu_'));
  const level = deck.muc === 'hsk' && deck.so ? await levelState(deck.nhom) : null;
  const topicOpen = level && !level.open ? false : !deck.so || isTopicOpen({ deck: deck.id, prev: prevTopic(deck)?.id, data, ok, seen });
  const nodes = buildPath({ deck: deck.id, data, vocab: vocab.length, docs, ok, seen, topicOpen });
  // các bài đang mở: ôn tổng hợp và luyện nghe chỉ lấy trong số này
  const sections = deck.so ? nodes.filter((n) => n.section && n.open).map((n) => n.section) : data.sections;
  return { data, vocab, ok, level, topicOpen, nodes, sections };
}

const NODE = { nguphap: ['✎', 'Ngữ pháp'], tu: ['▤', 'Từ vựng'], lythuyet: ['📜', 'Lý thuyết'], kiemtra: ['★', 'Kiểm tra chủ đề'] };
// đường đi lượn: giữa, trái, giữa, phải
const LANE = [50, 24, 50, 76];

// Các điểm ngữ pháp của một chủ đề, kèm tiến độ; trống nếu chủ đề không có bài tập ngữ pháp.
async function nguPhap(deck) {
  const doc = deck.files.find((f) => f.laTaiLieu && np.baiPath(f.name));
  if (!doc) return { points: [], bai: new Map() };
  const bai = np.parseBai(await text(np.baiPath(doc.name)).catch(() => ''));
  const points = np.tienDo(np.parseLyThuyet(await text(doc.path)), deck.id, seenSet());
  return { points: bai.size ? points : [], bai };
}

function pathHtml(nodes, url, vocabCount) {
  const count = {}; const at = {};
  for (const n of nodes) count[n.type] = (count[n.type] || 0) + 1;
  return `<ol class="path">${nodes.map((n, i) => {
    at[n.type] = (at[n.type] || 0) + 1;
    const [glyph, label] = NODE[n.type] || TYPES[n.type];
    const name = `${label}${count[n.type] > 1 ? ` ${at[n.type]}` : ''}`;
    const s = n.section;
    const note = n.type === 'tu' ? `${vocabCount} từ`
      : n.type === 'nguphap' ? `${n.npDone}/${n.npTotal} điểm`
      // chủ đề TOEIC có khi ít hơn 30 câu thì ghi đúng số câu
      : n.type === 'kiemtra' ? `${url.startsWith('#/bo/toeic-') ? Math.min(30, nodes.reduce((t, x) => t + (x.section?.items.length || 0), 0)) : 30} câu, đúng ${NEED * 100}% là qua`
        : s ? `${s.items.length ? `${s.items.length} câu` : 'chỉ xem'}${n.right ? ` · đúng ${n.right}/${n.total}` : ''}${n.optional ? ' · không bắt buộc' : ''}` : 'đọc trước khi làm';
    const x = LANE[i % 4]; const to = LANE[(i + 1) % 4];
    const state = [n.done ? 'done' : '', n.current ? 'current' : '', n.open ? '' : 'locked', n.optional && n.type !== 'nguphap' ? 'side' : '', n.type === 'kiemtra' ? 'goal' : '', x > 50 ? 'flip' : ''].filter(Boolean).join(' ');
    const tag = n.open ? `a href="${url}/${n.key}"` : 'span aria-disabled="true"';
    return `<li class="${state}" style="--x:${x}%">
      ${i < nodes.length - 1 ? `<svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path d="M${x} 0 C${x} 55 ${to} 45 ${to} 100"/></svg>` : ''}
      <${tag} class="node"><span class="dot" aria-hidden="true">${glyph}</span><span class="label"><b>${esc(name)}</b><small>${n.open ? esc(note) : ''}</small></span></${n.open ? 'a' : 'span'}></li>`;
  }).join('')}</ol>`;
}

async function deckScreen(deck) {
  const { data, vocab, ok, level, topicOpen, nodes, sections } = await pathOf(deck);
  const url = `#/bo/${encodeURIComponent(deck.id)}`;
  const back = groupUrl(deck.muc, deck.nhom);
  if (level && !level.open) return lockedCard(level, back, deckName(deck));
  if (!topicOpen) return `${head(deckName(deck), back)}<p class="card">Chủ đề này còn khóa. Qua bài kiểm tra ${esc(deckName(prevTopic(deck)))} để mở.</p><a class="big" href="#/bo/${encodeURIComponent(prevTopic(deck).id)}">Tới ${esc(deckName(prevTopic(deck)))}</a>`;
  const total = data.sections.reduce((n, s) => n + s.items.length, 0);
  const { points } = await nguPhap(deck);
  if (points.length) {
    const done = points.filter((p) => p.xong).length;
    // ô ngữ pháp đứng ngay sau từ vựng, không chặn các bài phía sau
    nodes.splice(nodes.findIndex((n) => n.type === 'tu') + 1, 0, { key: 'np', type: 'nguphap', optional: true, open: true, done: done === points.length, npDone: done, npTotal: points.length });
  }
  const doable = sections.flatMap((s) => s.qs).some((x) => x.q.kind !== 'mau');
  const percent = Math.round(topicProgress(data, ok) * 100);
  // bộ chỉ có tài liệu (không phải chủ đề) thì không có lộ trình
  if (!deck.so) {
    return `${head(deckName(deck), back)}<div class="actions">
    ${vocab.length ? action(`${url}/tu`, icon('tu'), 'Từ vựng', `${vocab.length} từ`) : ''}</div>
    <div class="list">${deck.files.map((f, i) => ({ ...f, i })).filter((f) => f.laTaiLieu).map((f) => `<a class="card doc" href="${url}/tl/${f.i}">📜 Đọc tài liệu</a>`).join('')}</div>`;
  }
  return `${head(deckName(deck), back)}
  <p class="sub center">${esc(deck.ten || '')} · ${new Set(data.sections.map((s) => s.kind + s.num)).size} bài · ${total} câu</p>
  <div class="prog topic" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${percent}"><b style="width:${percent}%"></b><span>${percent}%</span></div>
  <div class="actions">
    ${doable ? action(`${url}/all/lam`, icon('lam'), 'Ôn tổng hợp', 'ô đã mở') : ''}
    ${laKyNang(deck) ? '' : action(`${url}/nghe`, icon('nghe'), 'Luyện nghe', '3 kiểu')}
    ${vocab.some((e) => writable(e.word).length) ? action(`${url}/viet`, icon('viet'), 'Tập viết', 'chữ Hán') : ''}
  </div>
  ${pathHtml(nodes, url, vocab.length)}
  ${data.errors.length ? `<details class="card warn"><summary>${data.errors.length} chỗ app chưa đọc được trọn vẹn</summary><ul>${data.errors.map((e) => `<li>${esc(e.file)}, dòng ${e.line}: ${esc(e.text)}</li>`).join('')}</ul></details>` : ''}`;
}

async function listenScreen(deck) {
  const data = await deckData(deck);
  const url = `#/bo/${encodeURIComponent(deck.id)}`;
  const found = (await pathOf(deck)).sections.flatMap(fromSection);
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

const MA = { Trung: 'zh', Anh: 'en', Hàn: 'ko', Nhật: 'ja', Pháp: 'fr' };
const MUC_THUOC = { moi: 'Mới', dang: 'Đang học', thuoc: 'Đã thuộc' };

async function vocabScreen(deck) {
  const list = await deckVocab(deck);
  await loadSaved();
  const states = wordStates(await dbAll('luot'));
  const url = `#/bo/${encodeURIComponent(deck.id)}`;
  const docs = deck.files.map((f, i) => ({ ...f, i })).filter((f) => f.laTaiLieu);
  const known = list.filter((e) => statusOf(states.get(e.word)) === 'thuoc').length;
  const sizes = [...new Set([20, 30].map((n) => Math.min(n, list.length)))].filter(Boolean);
  return `${head('Từ vựng', url)}
    <div class="luyen">${sizes.map((n) => `<a class="big" href="${url}/luyentu/${n}">▶ Luyện ${n} từ</a>`).join('')}</div>
    <p class="hint center">Đã thuộc ${known}/${list.length} từ</p>
    ${docs.map((f) => `<a class="card doc" href="${url}/tl/${f.i}">${f.name.startsWith('TheTu_') ? '▤ Thẻ từ của bài' : '📜 Đọc tài liệu đầy đủ (có ngữ pháp)'}</a>`).join('')}
    <p class="need say-note" aria-live="polite"></p>
    <div class="list vocab">${list.map((e) => { const st = statusOf(states.get(e.word)); return `<article class="card"><p><b class="word">${esc(e.word)}</b> <span class="sound">${esc(e.pinyin)}</span></p><p>${esc(e.meaning)}</p><div class="tools"><button class="chip ico-btn" data-doc="${esc(e.word)}" aria-label="Nghe" title="Nghe">${glyph('loa')}</button>${saveButton('kho', `tu-${e.word}`)}<span class="muc ${st}">${MUC_THUOC[st]}</span></div></article>`; }).join('')}</div>`;
}

// Một lượt luyện từ.
async function wordRound(deck, size) {
  const vocab = await deckVocab(deck);
  const ng = get('tieng');
  const lang = MA[ng];
  return buildRound({ vocab, rows: await dbAll('luot'), size: Number(size) || 20, ng, lang, hear: Boolean(await voiceFor(lang)) });
}

async function sectionScreen(deck, key) {
  const s = (await deckData(deck)).sections.find((x) => x.key === key);
  const back = `#/bo/${encodeURIComponent(deck.id)}`;
  if (!s) return `${head('Không thấy bài', back)}`;
  if (s.type === 'demo') return openTask(deck, s, back);
  const asText = !s.items.length || (s.raw && (['doc', 'phanloai', 'noi'].includes(s.type) || /^\|/m.test(s.raw)));
  const answer = (a) => `<details><summary>Xem đáp án</summary><div class="ans">${markdown(a)}</div></details>`;
  const items = asText
    ? `<article class="card md">${markdown(s.raw)}</article>${s.items.some((i) => i.answer) || s.whole ? `<article class="card">${answer(s.whole || s.items.map((i) => `${i.num}. ${i.answer}`).join('\n'))}</article>` : ''}`
    : s.items.map((it, n) => `${n && it.group !== s.items[n - 1].group ? '<hr>' : ''}<article class="card q"><p><span class="no">${it.num}</span>${esc(it.text)}</p>
        ${it.options.map((o) => `<div class="opt">${o.key}. ${esc(o.text)}</div>`).join('')}${it.answer ? answer(it.answer) : ''}</article>`).join('');
  const quiz = s.qs;
  return `${head(`${s.kind} ${s.num}${s.parts ? ` · ${s.part}/${s.parts}` : ''}`, back)}<p class="sub">${esc(s.title)}</p>
  ${quiz.length ? `<a class="big" href="${back}/${s.key}/lam">▶ Làm bài (${quiz.length} câu)</a>` : ''}
  <p class="hint">${quiz.length ? 'Xem trước đề' : 'Bài này chưa làm được, chỉ xem đề.'}</p><div class="list">${items}</div>`;
}

// Đề viết, nói: tự làm rồi mới xem bài mẫu. Không chấm điểm.
function openTask(deck, s, back) {
  const noi = deck.nhom === 'Speaking';
  return `${head(`Bài ${s.num}`, back)}<article class="card md">${markdown(s.raw)}</article>
  ${noi ? `<section class="card center"><p class="timer" data-clock aria-live="off">1:00</p><button class="big" data-timer>⏱ Chuẩn bị 1 phút</button></section>`
    : `<section class="card"><textarea data-draft="azur.bai.${esc(deck.id)}.${esc(s.key)}" rows="12" spellcheck="false" aria-label="Bài viết của bạn" placeholder="Viết bài ở đây"></textarea><p class="hint"><span data-count>0</span> từ</p></section>`}
  <button class="big plain" data-sample="${esc(deck.id)}|${esc(s.key)}">Xem bài mẫu</button>
  <article class="card md" data-answer hidden>${markdown(s.whole)}</article>`;
}

function bindOpenTask() {
  const reveal = main.querySelector('[data-sample]');
  if (!reveal) return;
  reveal.addEventListener('click', () => {
    main.querySelector('[data-answer]').hidden = false;
    reveal.hidden = true;
    markSeen(reveal.dataset.sample);
  });
  const box = main.querySelector('[data-draft]');
  if (box) {
    const count = () => { main.querySelector('[data-count]').textContent = box.value.split(/\s+/).filter(Boolean).length; };
    try { box.value = localStorage.getItem(box.dataset.draft) || ''; } catch { /* máy không cho lưu */ }
    count();
    box.addEventListener('input', () => {
      count();
      try { localStorage.setItem(box.dataset.draft, box.value); } catch { /* máy không cho lưu */ }
    });
  }
  const start = main.querySelector('[data-timer]');
  if (!start) return;
  const clock = main.querySelector('[data-clock]');
  const show = (n) => { clock.textContent = `${Math.floor(n / 60)}:${String(n % 60).padStart(2, '0')}`; };
  let id = 0;
  let phase = 0; // 0 chờ, 1 chuẩn bị, 2 nói
  const run = (seconds, done) => {
    const end = Date.now() + seconds * 1000;
    clearInterval(id);
    show(seconds);
    id = setInterval(() => {
      if (!clock.isConnected) { clearInterval(id); return; }
      const left = Math.max(0, Math.ceil((end - Date.now()) / 1000));
      show(left);
      if (!left) { clearInterval(id); beep([784, 988]); done(); }
    }, 250);
  };
  const speakNow = () => { phase = 2; start.textContent = '■ Dừng'; run(120, () => { phase = 0; start.textContent = '↻ Làm lại'; }); };
  start.addEventListener('click', () => {
    if (phase === 1) speakNow();
    else if (phase === 2) { clearInterval(id); phase = 0; start.textContent = '↻ Làm lại'; }
    else { phase = 1; start.textContent = '▶ Nói luôn'; run(60, speakNow); }
  });
}

async function docScreen(deck, i) {
  const f = deck.files[+i];
  const url = `#/bo/${encodeURIComponent(deck.id)}`;
  const hoc = np.baiPath(f.name) && (await nguPhap(deck)).points.length;
  const md = await text(f.path);
  return `${head(hoc ? 'Từ vựng' : 'Từ vựng và ngữ pháp', url)}${hoc ? `<a class="big" href="${url}/np">✎ Học ngữ pháp từng điểm</a>` : ''}<article class="card md">${markdown(hoc ? np.boNguPhap(md) : md)}</article>`;
}

// Bố cục màn Cài đặt: mỗi mục một dòng. Mục mới chưa xếp vào đâu thì tự rơi vào nhóm cuối.
const NHOM_CD = [
  ['Học', ['tieng', 'socau', 'cham', 'dongho', 'tron']],
  ['Giao diện', ['phongcach', 'sang', 'size', 'font']],
  ['Âm thanh và hiệu ứng', ['sound', 'tobam', 'todap', 'tothe', 'nhacthe', 'nhac', 'nhacbai', 'tonhac', 'todoc', 'tocdo', 'rung', 'motion']],
  ['Chữ viết', ['netmo', 'sonet']],
];
const NHAN_GON = { cham: { ngay: 'Từng câu', nop: 'Cuối bài' }, dongho: { 5: '5′', 10: '10′', 20: '20′' }, sang: { sang: glyph('sang'), toi: glyph('toi'), may: 'Tự' }, size: { nho: 'A', vua: 'A', lon: 'A' }, font: { auto: 'Tự động' } };
const XO = ['tieng', 'dongho', 'font', 'nhacbai'];
const MAU_TONG = { e1: '#f6c39a', e2: '#a483a8', e3: '#f2cf86', e4: '#76a6a4', e5: '#d08aa6', e6: '#4a74b0' };

const dong = (ten, control) => `<div class="cd-dong"><span>${ten}</span>${control}</div>`;
const xo = (id, label, options, now) => `<select class="cd-xo" data-chon="${id}" aria-label="${label}">${options.map(([v, l]) => `<option value="${v}" ${v === now ? 'selected' : ''}>${l}</option>`).join('')}</select>`;

function control(s) {
  const now = get(s.id);
  const label = (v, l) => NHAN_GON[s.id]?.[v] || l;
  if (s.chon?.map(([v]) => v).join() === 'bat,tat') return `<button type="button" class="cd-gat" role="switch" aria-checked="${now === 'bat'}" aria-label="${s.ten}" data-set="${s.id}" data-value="${now === 'bat' ? 'tat' : 'bat'}"></button>`;
  if (s.keo) return `<span class="cd-keo"><input type="range" min="0" max="100" step="5" value="${now}" data-keo="${s.id}" aria-label="${s.ten}"><output>${now}%</output></span>`;
  if (XO.includes(s.id)) return xo(s.id, s.ten, s.chon.map(([v, l]) => [v, label(v, l)]), now);
  return `<div class="cd-seg ${s.id}" role="group" aria-label="${s.ten}">${s.chon.map(([v, l]) => `<button type="button" aria-pressed="${now === v}" aria-label="${l}" title="${l}" data-set="${s.id}" data-value="${v}">${label(v, l)}</button>`).join('')}</div>`;
}

// Phong cách của tiếng đang học: sáu chấm màu, các kiểu cũ gom vào một ô xổ.
function phongCach() {
  const id = `theme_${get('tieng').toLowerCase()}`;
  const { chon } = SETTINGS.find((s) => s.id === id);
  const now = get(id);
  const cham = chon.filter(([v]) => MAU_TONG[v]).map(([v, l]) => `<button type="button" class="cd-cham" style="--mau:${MAU_TONG[v]}" aria-pressed="${now === v}" aria-label="${l}" title="${l}" data-set="${id}" data-value="${v}"></button>`).join('');
  return dong(`Màu tiếng ${get('tieng')}`, `<div class="cd-mau">${cham}</div>`)
    + dong('Kiểu khác', xo(id, 'Kiểu khác', [['e1', 'Không'], ...chon.filter(([v]) => !MAU_TONG[v])], MAU_TONG[now] ? 'e1' : now));
}

const CHAO = { zh: '你好', en: 'Hello', ko: '안녕하세요', ja: 'こんにちは', fr: 'Bonjour' };
function ngheThu(id) {
  if (id === 'tonhac') nhac.sync();
  else if (id === 'todoc') speak(CHAO[MA[get('tieng')]], MA[get('tieng')], Number(get('tocdo')));
  else beep(id === 'tobam' ? undefined : [523, 659, 784, 1047], id);
}

// Cài đặt: mỗi nhóm thu gọn, bấm tên mới mở; nhớ nhóm đang mở khi vẽ lại màn.
const cdMo = new Set();
function thuGon(box, chon) {
  box.querySelectorAll(chon).forEach((the) => {
    const ten = the.querySelector('h2');
    if (!ten) return;
    const nut = document.createElement('button');
    nut.type = 'button';
    nut.textContent = ten.textContent;
    ten.replaceChildren(nut);
    const dat = (mo) => { the.classList.toggle('gap', !mo); nut.setAttribute('aria-expanded', String(mo)); };
    dat(cdMo.has(nut.textContent));
    nut.addEventListener('click', () => {
      if (!cdMo.delete(nut.textContent)) cdMo.add(nut.textContent);
      dat(cdMo.has(nut.textContent));
    });
  });
}

function settingsScreen() {
  const placed = new Set(NHOM_CD.flatMap(([, ids]) => ids));
  const rest = SETTINGS.filter((s) => !placed.has(s.id) && !s.id.startsWith('theme_')).map((s) => s.id);
  const row = (id) => {
    if (id === 'phongcach') return phongCach();
    const s = SETTINGS.find((x) => x.id === id);
    return s ? dong(s.ten, control(s)) : '';
  };
  const cards = NHOM_CD.map(([ten, ids], i) => `<section class="card"><h2>${ten}</h2>${[...ids, ...(i === NHOM_CD.length - 1 ? rest : [])].map(row).join('')}</section>`).join('');
  return {
    html: `${head('Cài đặt', '#/').replace('<h1>', '<h1 class="muc">')}<div class="cd">${theNhiemVu()}${cards}${dataCard()}</div>`,
    bind(box) {
      box.querySelectorAll('[data-chon]').forEach((el) => el.addEventListener('change', () => { set(el.dataset.chon, el.value); render(true); }));
      box.querySelectorAll('[data-keo]').forEach((el) => {
        el.addEventListener('input', () => { el.nextElementSibling.textContent = `${el.value}%`; });
        // thả tay thì lưu và phát thử đúng loại tiếng đó
        el.addEventListener('change', () => { set(el.dataset.keo, el.value); ngheThu(el.dataset.keo); });
      });
      bindData(box, context);
      thuGon(box, '.cd>.card:not([data-nv])');
      // thẻ cách lấy thưởng nạp nội dung sau, xong mới gắn nút
      veNhiemVu(box).then(() => thuGon(box, '.cd>[data-nv]'));
    },
  };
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
    // trùng chữ giữa hai tiếng thì lấy nghĩa của tiếng đang học trước
    if (id === 'kho') return { data: { sections: [] }, vocab: [...await allWords()].sort((a, b) => (b.ng === get('tieng')) - (a.ng === get('tieng'))) };
    const cap = tr.storyCap(id);
    if (cap) return { data: { sections: tr.storySections(cap, await stories(cap)) }, vocab: [] };
    if (id === 'hsk-bk') return { data: { sections: await (await bacKinh()).sections(text) }, vocab: [] }; // Bắc Kinh
    const noi = hk.capOfDeck(id);
    if (noi) return { data: { sections: await hk.baiTap(text, noi) }, vocab: [] };
    const bai = lr.lrOf(id);
    // câu gắn nhãn sơ đồ không đem ôn lại vì màn ôn không có sơ đồ
    if (bai) return { data: { sections: (await lrTexts(bai.ky, bai.dot)).map((t) => ({ ...t.section, qs: t.section.qs.filter(lr.reviewable) })) }, vocab: [] };
    const last = ck.finalCap(id);
    if (last) return { data: { sections: await Promise.all(Array.from({ length: ck.SO_DE[last] }, (_, i) => finalSectionOf(last, i + 1))) }, vocab: [] };
    const deck = decks.find((d) => d.id === id);
    if (!deck) return deck;
    const np_ = async () => {
      const { points, bai } = await nguPhap(deck);
      return points.filter((p) => bai.has(p.so)).flatMap((p) => np.makeQuiz(p, bai.get(p.so)));
    };
    return { data: await deckData(deck), vocab: await deckVocab(deck), np: np_ };
  },
  // mọi số liệu, bài và từ đều lọc theo tiếng đang học
  inLang(deck, qid) {
    if (deck === 'kho') {
      const word = qid.replace(/^\w+-/, '');
      const now = get('tieng');
      if (/\p{Script=Hangul}/u.test(word)) return now === 'Hàn';
      if (/[\p{Script=Hiragana}\p{Script=Katakana}]/u.test(word)) return now === 'Nhật';
      if (wordLangs.get(word)?.has(now)) return true;
      if (/\p{Script=Han}/u.test(word)) return now === 'Trung';
      return now === 'Anh' && !wordLangs.has(word);
    }
    // 'muc-…' là bộ bài, 'muc/nhóm' là đề thi
    const lang = mucs.find((m) => m.id === deck.split(/[-/]/)[0])?.ngonNgu;
    return !lang || lang === get('tieng');
  },
  dailyWords: () => dailyWords(get('tieng')),
  allWords: async () => (await allWords()).filter((w) => w.ng === get('tieng')),
  name: (id) => { if (id === 'kho') return 'Kho từ vựng'; if (id === 'hsk-bk') return 'Bắc Kinh'; if (tr.storyCap(id)) return `Truyện HSK ${tr.storyCap(id)}`; if (ck.finalCap(id)) return `Kết thúc ${ck.ten(ck.finalCap(id))}`; if (hk.capOfDeck(id)) return `HSKK ${hk.capOfDeck(id).ten}`; const bai = lr.lrOf(id); if (bai) return `IELTS ${bai.ky} đợt ${bai.dot}`; const d = decks.find((x) => x.id === id); return d && `${d.muc === 'hsk' ? '' : `${mucs.find((m) => m.id === d.muc)?.ten} · `}${deckName(d)}`; },
  lang: (id) => mucs.find((m) => m.id === (id === 'hsk-bk' ? 'hsk' /* Bắc Kinh */ : ck.finalCap(id) ? ck.mucOf(ck.finalCap(id)) : hk.capOfDeck(id) ? 'hskk' : lr.lrOf(id) ? 'tienganh' : decks.find((d) => d.id === id)?.muc))?.ngonNgu,
  group: (key) => key.split('/')[1] || key,
  redraw: () => render(true),
  quiz(list, back, more) { sky(false); stopQuiz(); main.className = 'enter'; setLookupVisible(true); startQuiz(main, { deck: list[0].deck, list, back, mix: true, ...more }); },
  write(words, back) { sky(false); main.className = 'enter'; startWriting(main, { deck: words[0].deck, words, back, guide: false }); },
};

// Vào một ô: còn khóa thì chặn; ô chỉ để xem thì đánh dấu đã xong.
async function locked(deck, sub, extra) {
  const { nodes, topicOpen } = await pathOf(deck);
  if (!topicOpen) return true;
  const key = sub === 'tl' ? `tl/${extra}` : sub;
  const node = nodes.find((n) => n.key === key);
  if (node && !node.open) return true;
  if (node && extra !== 'lam' && (!node.total || key === 'tu')) markSeen(`${deck.id}|${key}`);
  return false;
}

// Thanh dưới đáy của giao diện Hoàng hôn trên biển; lúc làm bài thì CSS giấu đi.
const TABS = [
  ['#/', 'Sảnh', 'M3 11l9-8 9 8v10H3z'],
  ['#/hoc', 'Vào học', 'M4 5c3-1 6-1 8 1 2-2 5-2 8-1v14c-3-1-6-1-8 1-2-2-5-2-8-1zM12 6v14'],
  ['#/the', 'Bảo Các', 'M3 6h18v13H3zM3 6l9 8 9-8'],
  ['#/bobai', 'Thiên Cơ', 'M4 4h3l10 10M20 4h-3L7 14M5 12l7 7M19 12l-7 7M8.500 15.500L4 20M15.500 15.500L20 20'],
  ['#/thongke', 'Thống kê', 'M5 20V11M12 20V4M19 20v-6'],
  ['#/caidat', 'Cài đặt', 'M4 7h10M18 7h2M4 17h2M10 17h10M16 5v4M8 15v4'],
];
function tabBar(page) {
  const at = { hoc: 1, bk: 1 /* Bắc Kinh */, bo: 1, truyen: 1, thi: 1, cuoi: 1, lr: 1, hskk: 1, the: 2, bobai: 3, thongke: 4, caidat: 5 }[page] || 0;
  document.getElementById('duoi').innerHTML = TABS.map(([href, name, d], i) => `<a href="${href}" aria-label="${name}" title="${name}"${i === at ? ' aria-current="page"' : ''}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg></a>`).join('');
}

// một đợt Listening hoặc Reading, đọc xong thì giữ lại
const lrDone = new Map();
async function lrTexts(ky, dot) {
  const key = `${ky}${dot}`;
  if (!lrDone.has(key)) {
    const [texts, questions, gaps, plans] = await Promise.all([
      text(lr.fileOf(ky, dot, lr.KY[ky].nguon)), text(lr.fileOf(ky, dot, 'Questions')), text(lr.fileOf(ky, dot, 'Completion')),
      ky === 'Listening' && lr.CO_SO_DO.includes(dot) ? text(lr.planFile(dot)) : '']);
    lrDone.set(key, lr.build(ky, dot, { texts, questions, gaps, plans: lr.parsePlans(plans) }));
  }
  return lrDone.get(key);
}

let turn = 0;
// Đang mở khóa những bộ nào của tiếng này (để biết cần giữ sẵn file gì).
async function dangMo(tieng) {
  const co = await daHoc();
  const ok = await answeredRight();
  const seen = seenSet();
  const capMo = [];
  if (tieng === 'Trung') for (const g of groupsOf('hsk')) if ((await levelState(g)).open) capMo.push(levelOf(g));
  const mo = new Set();
  for (const d of decks) {
    if (!d.so || langOfMuc(d.muc) !== tieng || (d.muc === 'hsk' && !capMo.includes(levelOf(d.nhom)))) continue;
    if (isTopicOpen({ deck: d.id, prev: prevTopic(d)?.id, data: await duLieuHoc(d, co), ok, seen })) mo.add(d.id);
  }
  return { mo, capMo };
}

// Đợt Nghe, Đọc đang học: đợt đầu tiên còn bài chưa làm.
async function dotDangHoc() {
  const best = await lr.scores();
  return Object.fromEntries(Object.entries(lr.KY).map(([ky, { chu }]) => {
    let dot = 1;
    while (dot < lr.DOT && [...best.keys()].filter((k) => k.startsWith(`${chu}${String(dot).padStart(2, '0')}-`)).length >= lr.soBai(dot, ky)) dot += 1;
    return [ky, dot];
  }));
}

// Lúc rảnh: nhờ service worker tải bài đã mở và vài bài kế, rồi đọc sẵn vào bộ nhớ, mỗi lần một bộ cho khỏi giật.
const nghi = () => new Promise((xong) => (globalThis.requestIdleCallback ? requestIdleCallback(xong, { timeout: 500 }) : setTimeout(xong, 60)));
let daChuanBi = '';
let henChuanBi = 0;
async function chuanBi() {
  const tieng = get('tieng');
  const dot = tieng === 'Anh' ? await dotDangHoc() : undefined;
  const can = canTai({ decks, danhSach, mucs, tieng, dot, ...(await dangMo(tieng)) });
  const khoa = can.join();
  if (khoa === daChuanBi) return;
  daChuanBi = khoa;
  navigator.serviceWorker?.ready.then((reg) => reg.active?.postMessage({ tai: can }));
  const chon = new Set(can);
  // chỉ bộ nằm trọn trong danh sách cần tải: bộ còn khóa chỉ có thẻ từ trong đó, đọc sẵn là tải cả bộ
  for (const d of decks.filter((x) => langOfMuc(x.muc) === tieng && x.files.every((f) => chon.has(f.path)))) {
    await nghi();
    if (daChuanBi !== khoa) return;
    await deckData(d).catch(() => {});
    await deckVocab(d).catch(() => {});
  }
}
const chuanBiSau = (ms = 3000) => { clearTimeout(henChuanBi); henChuanBi = setTimeout(() => chuanBi().catch((e) => console.warn(e)), ms); };

async function render(keepScroll) {

  const mine = ++turn;
  stopQuiz();
  stopExam();
  ck.stopFinal();
  lr.stopLR();
  hk.stopHSKK();
  nhac.sync();
  const [, page, id, sub, extra] = location.hash.split('/');
  let bind = null;
  const deck = page === 'bo' && decks.find((d) => d.id === decodeURIComponent(id));
  setLookupVisible(Boolean(deck) || page === 'truyen');
  tabBar(page);
  await loadSaved();
  await sanTu();
  if (mine !== turn) return;
  let html;
  try {
    if (page === 'caidat') ({ html, bind } = settingsScreen());
    else if (!page || ['on', 'so', 'kho', 'xu', 'the', 'thongke'].includes(page)) {
      // địa chỉ trống là sảnh; '#/on' cũ cũng về sảnh
      const screen = await ({ so: bookScreen, kho: vocabStore, xu: coinScreen, the: theScreen, thongke: statsScreen }[page] || loungeScreen)(context);
      ({ html, bind } = screen);
    }
    else if (page === 'bobai') ({ html, bind } = await boScreen(context, id));
    else if (page === 'truyen') {
      const list = sub && extra === 'lam' && (await levelState(`HSK ${id}`)).open ? tr.storySections(+id, await stories(+id)).find((s) => s.key === `t${sub}`)?.qs : null;
      if (mine !== turn) return;
      if (list) {
        main.className = 'enter';
        startQuiz(main, { deck: tr.storyDeck(+id), list, back: `#/truyen/${id}/${sub}`, full: true });
        return;
      }
      html = await storyScreen(id, sub);
      const cap = +id;
      const bai = sub ? tr.storySections(cap, await stories(cap).catch(() => [])).find((s) => s.key === `t${sub}`) : null;
      if (bai) bind = (box) => tr.bindReader(box, cap, bai);
    }
    else if (page === 'hskk') {
      const man = await hk.screen(text, [id, sub, extra]);
      if (mine !== turn) return;
      if (man.quiz) {
        main.className = 'enter';
        startQuiz(main, man.quiz);
        return;
      }
      ({ html, bind } = man);
    }
    else if (page === 'bk') { // Bắc Kinh
      const man = await (await bacKinh()).screen(text, [id, sub, extra]);
      if (mine !== turn) return;
      if (man.quiz) {
        main.className = 'enter';
        startQuiz(main, man.quiz);
        return;
      }
      ({ html, bind } = man);
    }
    else if (page === 'lr' && lr.KY[id]) {
      const dot = +sub >= 1 && +sub <= lr.DOT ? +sub : 0;
      const texts = dot ? await lrTexts(id, dot) : null;
      const best = await lr.scores();
      const notes = dot ? '' : await text(lr.GHI_CHU);
      if (mine !== turn) return;
      const bai = texts?.find((t) => t.id === extra);
      if (bai) {
        main.className = '';
        lr.runText(main, { ky: id, dot, text: bai });
        return;
      }
      html = dot ? lr.listHtml(id, dot, texts, best) : lr.dotHtml(id, best, notes);
      if (!dot) bind = (box) => veCanhLR(box, id, best).catch((e) => console.warn(e));
    }
    else if (page === 'cuoi') {
      const cap = ck.capOf(id);
      const gate = cap ? await finalGate(cap) : null;
      if (mine !== turn) return;
      const home = `#/cuoi/${cap}`;
      const draft = gate?.open && ck.pending(cap);
      if (!gate?.open) html = `${head('Còn khóa', cap ? `#/hoc/${ck.mucOf(cap)}` : '#/hoc')}<p class="card">Học cả ${cap && !ck.laHsk(cap) ? 'giai đoạn' : 'cấp'} đạt ${NEED * 100}% thì mở bài kết thúc khóa${gate ? ` (đang ${gate.pct}%)` : ''}.</p>`;
      else if (sub === 'lam' && draft) {
        const section = await finalSectionOf(cap, draft.de);
        if (mine !== turn) return;
        main.className = '';
        ck.runFinal(main, { cap, section, draft, back: home });
        return;
      }
      else {
        const tuLuan = ck.laThem(cap) ? (await finalSectionOf(cap, 1)).tuLuan : [];
        if (mine !== turn) return;
        html = ck.introHtml(cap, gate.state, draft, tuLuan);
        bind = (box) => box.querySelector('[data-act="cuoi"]').addEventListener('click', () => {
          if (!ck.pending(cap)) ck.begin(cap, ck.pickFinal(gate.state.list));
          location.hash = `${home}/lam`;
        });
      }
    }
    else if (page === 'thi' && id === 'toeic') {
      const lists = await Promise.all(decks.filter((d) => d.muc === 'toeic' && d.so && d.nhom !== 'Từ vựng').map(async (d) => (await deckData(d)).sections.flatMap((s) => s.qs.map((x) => ({ ...x, deck: d.id, nhom: d.nhom, so: d.so })))));
      if (mine !== turn) return;
      ({ html, bind } = toeicIntro(lists.flat()));
    }
    else if (page === 'thi') {
      const nhom = decodeURIComponent(sub || '');
      const level = id === 'hsk' ? await levelState(nhom) : null;
      const group = decks.filter((d) => d.muc === id && d.nhom === nhom && d.so);
      const title = `Thi thử ${id === 'hsk' ? nhom : id === 'tienganh' ? 'IELTS' : `${mucs.find((m) => m.id === id)?.ten}, ${nhom}`}`;
      if (level && !level.open) html = lockedCard(level, '#/hoc/hsk', title);
      else ({ html, bind } = examIntro(group, `${id}/${nhom}`, title));
    }
    else if (!deck) {
      const level = page === 'hoc' && id === 'hsk' && sub ? await levelState(decodeURIComponent(sub)) : null;
      html = level && !level.open ? lockedCard(level, '#/hoc/hsk', decodeURIComponent(sub)) : await library(id, sub);
    }
    else if (sub && await locked(deck, sub, extra)) html = `${head('Còn khóa', `#/bo/${encodeURIComponent(deck.id)}`)}<p class="card">Ô này còn khóa. Học xong các ô phía trước đã nhé.</p>`;
    else if (sub === 'tl') html = await docScreen(deck, extra);
    else if (sub === 'kiemtra') {
      const data = await deckData(deck);
      if (mine !== turn) return;
      const all = data.sections.flatMap((s) => s.qs).filter((x) => x.q.kind !== 'mau');
      const list = deck.muc === 'toeic' ? chonNhom(all, 30) : pickExam(all.sort(() => Math.random() - 0.5), 30);
      const back = `#/bo/${encodeURIComponent(deck.id)}`;
      if (list.length) {
        main.className = 'enter';
        startQuiz(main, { deck: deck.id, list, back, exam: NEED });
        return;
      }
      html = `${head('Chưa có câu để làm', back)}`;
    }
    else if (sub === 'np') {
      const { points, bai } = await nguPhap(deck);
      if (mine !== turn) return;
      const home = `#/bo/${encodeURIComponent(deck.id)}`;
      const url = `${home}/np`;
      const point = points.find((p) => p.so === extra);
      const k = Number(location.hash.split('/')[5]);
      if (!point) html = `${head('Ngữ pháp', home)}${points.length ? np.danhSach(points, url) : '<p class="card">Chủ đề này chưa có bài ngữ pháp.</p>'}`;
      else if (!point.mo) html = `${head('Còn khóa', url)}<p class="card">Làm xong điểm trước thì điểm này mở.</p>`;
      else if (k >= 1 && k <= np.LUOT && bai.has(point.so) && (k === 1 || point.luot[k - 2])) {
        const list = np.lanLuot(np.makeQuiz(point, bai.get(point.so)), k);
        setLookupVisible(false);
        sky(false);
        main.className = 'enter';
        startQuiz(main, { deck: deck.id, list, back: `${url}/${point.so}`, full: true, retry: true, onDone: () => markSeen(`${deck.id}|np-${point.so}-${k}`) });
        return;
      } else {
        html = `${head(point.ten, url).replace('<h1>', '<h1 class="dai">')}${np.baiHoc(point, url, bai.has(point.so))}`;
        bind = np.bindBaiHoc;
      }
    }
    else if (sub === 'tu') html = await vocabScreen(deck);
    else if (sub === 'luyentu') {
      const list = await wordRound(deck, extra);
      if (mine !== turn) return;
      const back = `#/bo/${encodeURIComponent(deck.id)}/tu`;
      if (list.length) {
        setLookupVisible(false);
        sky(false);
        main.className = 'enter';
        startQuiz(main, { deck: deck.id, list, back, full: true, retry: true });
        return;
      }
      html = `${head('Chưa có từ để luyện', back)}`;
    }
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
      const list = extra === 'tu' ? fromVocab(await deckVocab(deck)) : (await pathOf(deck)).sections.flatMap(fromSection).filter((x) => x.q.listen.type === extra);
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
        ? (await pathOf(deck)).sections.flatMap((s) => s.qs).filter((x) => x.q.kind !== 'mau')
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
  bindOpenTask();
  lamNutSang(main, location.hash, get('tieng'));
  // lộ trình dài: cuộn tới ô đang học
  if (!keepScroll) {
    const now = main.querySelector('.path li.current');
    const den = main.querySelector('.chang[data-den]');
    // vào từ một cấp cụ thể: tới ô đang học nếu nó thuộc cấp đó, không thì tới đầu cấp
    if (den && !(now && den.compareDocumentPosition(now) & Node.DOCUMENT_POSITION_FOLLOWING && now.closest('ol') === [...main.querySelectorAll('ol')].find((o) => den.compareDocumentPosition(o) & Node.DOCUMENT_POSITION_FOLLOWING))) den.scrollIntoView({ block: 'start' });
    else if (now && now.getBoundingClientRect().top > innerHeight * 0.6) now.scrollIntoView({ block: 'center' });
  }
  // cảnh nền chỉ có ở sảnh và hai bước chọn mục
  sky(!page || page === 'on' || (page === 'hoc' && !main.querySelector('.tree')));
  chuanBiSau(); // vừa mở thêm bài hay đổi tiếng thì tải bù
  paintProgress(mine).catch((e) => console.warn(e));
  paintFinal(mine).catch((e) => console.warn(e));
}

// Tiếng bấm chỉ ở chỗ đổi màn, mở bài, nút chính. Im ở: nút quay lại/đóng, loa nghe, chọn đáp án, ô nối, ô xếp,
// nút chấm (đã có tiếng đúng/sai), lưu, viết chữ, mở/thu gọn. Nút đổi tùy chỉnh ([data-set]) có tiếng riêng.
const IM = '.key, [data-doc], [data-say], [data-read], .play, .listen button, .pick, .tiles button, .board button, #main, .big.submit, .big.skip, .mark, [data-luu], [data-nuoc], .slot button, #viet-pop button, summary, .tk-them, .cd h2 button, [data-set]';
// bắt ở lượt đầu, lúc nút còn nguyên trong trang
document.addEventListener('click', (e) => {
  const el = e.target.closest('button, a, summary');
  if (el && !el.matches(IM)) beep(undefined, 'tobam');
}, true);

document.addEventListener('click', (e) => {
  const el = e.target.closest('button, a, summary');
  if (!el) return;
  // link trỏ về đúng địa chỉ đang đứng (thoát bài ôn) thì không có hashchange: tự vẽ lại
  if (el.tagName === 'A' && el.getAttribute('href') === location.hash) render(false);
  const { set: id, value, doc } = el.dataset;
  // nút loa trên thẻ từ: chỉ đọc khi bấm
  if (doc) {
    const lang = MA[get('tieng')];
    speak(chiChu(doc), lang, Number(get('tocdo'))).then((ok) => { const note = main.querySelector('.say-note'); if (!ok && note) note.textContent = noVoice(lang); });
  }
  if (id) { set(id, value); beep([523, 784], 'tobam'); if (id === 'rung') rungMay(60); render(true); }

});

async function start() {
  document.title = APP_NAME;
  apply();
  try {
    mucs = JSON.parse(await text('noidung/muc.json'));
    danhSach = JSON.parse(await text('noidung/danhsach.json'));
    decks = buildDecks(danhSach);
    // cần biết từ nào thuộc tiếng nào trước khi lọc sổ từ
    await sanTu();
  } catch {
    main.innerHTML = '<p class="card">Không tải được danh sách bài.</p>';
    window.daTai?.();
    return;
  }
  // coin cộng lặng lẽ; chỉ báo một dòng nhỏ khi được thêm Gem hoặc ngọc tộc.
  // đợi ngừng ghi một chút rồi mới dò, khỏi đọc cả sổ sau từng câu
  let doThuong = 0; let vuaLam = new Set();
  // ngọc và số lượt ở lần tính trước, để khỏi tính lại phần 'trước khi làm'
  let ngocCu = null; let soCu = -1;
  const baoThuong = async () => {
    const vua = vuaLam; vuaLam = new Set();
    const gem = await thuongGem().catch(() => 0);
    const rows = await all('luot').catch(() => []);
    // ngọc vừa được = ngọc tính đủ sổ trừ ngọc khi chưa có các câu vừa làm
    const sau = ngocBo(rows);
    // 'vua' giữ giờ ghi của các câu vừa làm
    const truoc = ngocCu && rows.length - vua.size === soCu ? ngocCu : ngocBo(rows.filter((r) => !vua.has(r.at)));
    ngocCu = sau; soCu = rows.length;
    const phan = [
      ...(gem ? [`<span class="gem"></span>+${gem} Gem`] : []),
      ...BO.filter((b) => sau[b.id] > truoc[b.id]).map((b) => `<i style="background:${b.mau}"></i>+${sau[b.id] - truoc[b.id]} ngọc ${b.ten}`),
    ];
    if (!phan.length) return;
    document.querySelector('.gain')?.remove();
    const t = document.createElement('div');
    t.className = 'gain';
    t.setAttribute('role', 'status');
    t.innerHTML = phan.map((p) => `<span>${p}</span>`).join('');
    document.body.append(t);
    beep([784, 1175, 1568]);
    setTimeout(() => t.remove(), 2200);
  };
  onRecord((row) => {
    vuaLam.add(row.at);
    clearTimeout(doThuong);
    doThuong = setTimeout(baoThuong, 1500);
    reward(row).catch(() => 0);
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
  window.daTai?.();
  // có dữ liệu mới từ máy khác thì vẽ lại các màn thống kê, không đụng bài đang làm
  startSync(() => { if (['', '#/', '#/kho', '#/so', '#/xu', '#/the', '#/thongke', '#/bobai'].includes(location.hash)) render(true); });
  // bản mới vừa nhận việc, hay có mạng lại: nhờ tải bù
  const taiBu = () => { daChuanBi = ''; chuanBiSau(500); };
  navigator.serviceWorker?.addEventListener('controllerchange', taiBu);
  addEventListener('online', taiBu);
  if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(() => {});
}
start();
