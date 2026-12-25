// HSKK (thi nói tiếng Trung): từ vựng, luyện nhắc lại, bài tập, 12 đề nói mỗi cấp và cẩm nang.
// App không chấm giọng nói: ghi âm để nghe lại, xem bài mẫu rồi tự đối chiếu. Bản ghi không lưu, không gửi đi.
import { esc, markdown } from './md.js';
import { fnv1a } from './docfile.js';
import { speak, noVoice, chiChu } from './doc.js';
import { saveButton } from './so.js';
import { glyph } from './icons.js';
import { record, answeredRight } from './kho.js';
import { live, vuonName } from './canh.js';
import { buoiTheoGio } from './buoi.js';
import { sectionProgress } from './tiendo.js';

export const CAP = [
  { id: 'so', ten: 'Sơ cấp', file: 'SoCap', deck: 'hskk-So', chuanBi: 7 },
  { id: 'trung', ten: 'Trung cấp', file: 'TrungCap', deck: 'hskk-Trung', chuanBi: 10 },
  { id: 'cao', ten: 'Cao cấp', file: 'CaoCap', deck: 'hskk-Cao', chuanBi: 10 },
];
export const capOf = (id) => CAP.find((c) => c.id === id);
export const capOfDeck = (deck) => CAP.find((c) => c.deck === deck);
const MOI_BAI_TAP = 25;
const MOI_BAI_NHAC = 20;

const file = (name) => `noidung/hskk/${name}.md`;
const clean = (md) => md.replace(/\r/g, '');
const HAN = /\p{Script=Han}/u;

// ----- đọc file -----
export function parseBaiTap(md, cap) {
  const bai = [];
  for (const block of clean(md).split(/^## (?=[A-H]\. )/m).slice(1)) {
    const [dau, ...rest] = block.split('\n');
    const [, chu, ten] = dau.match(/^([A-H])\. (.+?)(?:\s*\(\d+ câu\))?$/) || ['', '', dau];
    const nhom = ten.replace(/\s*\((?:Phần \d[^)]*|chọn tất cả[^)]*)\)\s*/g, ' ').replace(/\s*–\s*chọn.*$/, '').trim();
    const qs = rest.join('\n').split(/\n(?=Câu \d+:)/).map((q) => {
      const lines = q.trim().split('\n');
      const first = lines[0]?.match(/^Câu \d+:\s*(.*)/);
      if (!first) return null;
      const at = lines.findIndex((l) => /^[A-H]\. /.test(l));
      const text = [first[1], ...lines.slice(1, at)].join(' ').trim();
      const options = lines.map((l) => l.match(/^([A-H])\. (.+)/)).filter(Boolean).map((m) => ({ key: m[1], text: m[2].trim() }));
      const keys = q.match(/^Đáp án:\s*(.+)/m)?.[1].split(/\s*,\s*/).map((k) => k.trim()) || [];
      if (at < 0 || !keys.length || !keys.every((k) => options.some((o) => o.key === k))) return null;
      return { text, options, keys, explain: q.match(/^Giải thích:\s*(.+)/m)?.[1].trim() || '' };
    }).filter(Boolean);
    for (let i = 0; i * MOI_BAI_TAP < qs.length; i++) {
      const phan = qs.slice(i * MOI_BAI_TAP, (i + 1) * MOI_BAI_TAP);
      const section = { key: `${chu}${i + 1}`, kind: 'Bài', num: i + 1, title: nhom, qs: [] };
      section.qs = phan.map((q) => ({
        item: { id: `hskk-${cap}-${fnv1a(`${q.text}|${q.options.map((o) => o.text).join('|')}`).toString(36)}` },
        section,
        q: { kind: 'mc', note: '', ...q },
      }));
      bai.push(section);
    }
  }
  return bai;
}

const rows = (block) => block.split('\n').filter((l) => /^\|/.test(l) && !/^\|[\s:|-]+$/.test(l)).slice(1)
  .map((l) => l.replace(/^\||\|$/g, '').split('|').map((c) => c.trim()));

// một câu trong đề: phần đề (hỏi) và phần bài mẫu (mau)
function cauOf(block) {
  const lines = block.split('\n');
  const out = { ten: '', hoi: { zh: [], py: [], vi: [] }, mau: { zh: [], py: [], vi: [] }, ghi: [], rubric: '' };
  let o = out.hoi;
  const push = (s) => {
    const t = s.trim();
    if (!t || t === '---') return;
    if (/^\*(?!\*)/.test(t)) o.vi.push(t.replace(/^\*|\*$/g, ''));
    else (HAN.test(t) ? o.zh : o.py).push(t);
  };
  const head = lines[0].match(/^\*\*Câu (\d+)(?::\*\*\s*(.*)| – (.+?)\*\*)\s*$/);
  if (!head) return null;
  out.so = +head[1];
  if (head[3]) out.ten = head[3];
  else push(head[2]);
  for (const line of lines.slice(1)) {
    const t = line.trim();
    let m;
    if ((m = t.match(/^(?:Trả lời mẫu|Bài mẫu|Bài kể lại mẫu)\s*:\s*(.*)/))) { o = out.mau; push(m[1]); }
    else if (/^Văn bản bài nghe/.test(t)) o = out.hoi;
    else if (/^Rubric/.test(t)) out.rubric = t.replace(/^Rubric[^:]*:\s*/, '');
    else if (/^(Gợi ý ý chính|Từ khóa gợi nhớ|Từ gợi ý|Mô tả cảnh|\*\*Ghi chú cảnh)/.test(t)) out.ghi.push(t.replace(/\*\*/g, ''));
    else push(t);
  }
  return out;
}

const loaiPhan = (ten) => (/nhắc lại/i.test(ten) ? 'lap' : /kể lại/i.test(ten) ? 'ke' : /đọc to/i.test(ten) ? 'doc'
  : /nhìn tranh/i.test(ten) ? 'tranh' : /nghe và trả lời/i.test(ten) ? 'hoi' : 'noi');

export function parseDe(md) {
  return clean(md).split(/^## Đề /m).slice(1).map((block) => {
    const so = parseInt(block, 10);
    const cau = [];
    for (const part of block.split(/^### /m).slice(1)) {
      const [dau, ...rest] = part.split('\n');
      const phan = dau.replace(/\s*[（(].*$/, '').trim();
      const loai = loaiPhan(dau);
      const body = rest.join('\n');
      if (loai === 'lap') {
        for (const r of rows(body)) cau.push({ so: +r[0], phan, loai, ten: '', hoi: { zh: [r[1]], py: [r[2]], vi: [r[3]] }, mau: null, ghi: [], rubric: '' });
      } else {
        for (const b of body.split(/^(?=\*\*Câu \d+)/m)) {
          const c = cauOf(b.trim());
          if (c) cau.push({ ...c, phan, loai });
        }
      }
    }
    return { so, cau };
  });
}

// 200 câu nhắc lại mỗi cấp, chia bài 20 câu
export function parseNhac(md, ten) {
  const block = clean(md).split(/^# (?=Sơ cấp|Trung cấp|Cao cấp)/m).find((b) => b.startsWith(ten)) || '';
  const cau = rows(block).map((r, i) => ({ so: i + 1, phan: 'Nghe và nhắc lại', loai: 'lap', ten: '', hoi: { zh: [r[1]], py: [r[2]], vi: [r[3]] }, mau: null, ghi: [], rubric: '' }));
  const bai = [];
  for (let i = 0; i < cau.length; i += MOI_BAI_NHAC) bai.push(cau.slice(i, i + MOI_BAI_NHAC).map((c, n) => ({ ...c, so: n + 1 })));
  return bai;
}

export function parseTu(md, ten) {
  const out = [];
  for (const level of clean(md).split(/^# (?=Sơ cấp|Trung cấp|Cao cấp)/m).slice(1)) {
    if (!level.startsWith(ten)) continue;
    const hsk = level.split('\n')[0].match(/\((HSK \d)\)/)?.[1];
    for (const block of level.split(/^## /m).slice(1)) {
      const name = block.split('\n')[0].replace(/\s*\(\d+ từ\)\s*$/, '');
      out.push({
        ten: ten === 'Cao cấp' && hsk ? `${hsk} · ${name}` : name,
        tu: rows(block).map(([w, py, vi, cau, pyCau, viCau]) => ({ w, py, vi, cau, pyCau, viCau })),
      });
    }
  }
  return out;
}

export const CAM_NANG = [
  ['tongquan', 'Cách thi và chiến lược', 'HSKK_00_TongQuan_ChienLuoc'],
  ['phatam', 'Phát âm và giọng điệu', 'HSKK_02_PhatAm_LuyenGiong'],
  ['khung', 'Khung câu để nói', 'HSKK_03_KhungCauNoi'],
  ['cauhoi', 'Ngân hàng câu hỏi', 'HSKK_04_NganHangCauHoi'],
];

const cache = new Map();
function doc(text, name, parse, key = name) {
  if (!cache.has(key)) {
    const job = text(file(name)).then(parse);
    job.catch(() => cache.delete(key));
    cache.set(key, job);
  }
  return cache.get(key);
}
export const baiTap = (text, cap) => doc(text, `HSKK_${cap.file}_BaiTap_DapAn`, (md) => parseBaiTap(md, cap.id));
const deNoi = (text, cap) => doc(text, `HSKK_${cap.file}_12De`, parseDe);
const nhacLai = (text, cap) => doc(text, 'HSKK_05_LuyenNhacLai_BoSung', (md) => parseNhac(md, cap.ten), `nhac-${cap.id}`);
const tuVung = (text, cap) => doc(text, 'HSKK_01_TuVung_CauMau', (md) => parseTu(md, cap.ten), `tu-${cap.id}`);

// ----- màn hình -----
const head = (title, back) => `<header class="top"><a class="key" href="${back}" aria-label="Quay lại">${glyph('lui')}</a><h1>${esc(title)}</h1><a class="key" href="#/caidat" aria-label="Cài đặt">${glyph('cai')}</a></header>`;
const o = (href, ten, nho = '') => `<a class="card deck" href="${href}"><span class="name"><b>${esc(ten)}</b>${nho ? `<small>${esc(nho)}</small>` : ''}</span><span class="go">▶</span></a>`;
const danhSach = (title, back, items) => `${head(title, back)}<div class="list decks">${items.join('')}</div>`;

export const homeScreen = () => danhSach('HSKK', '#/hoc', [
  ...CAP.map((c) => o(`#/hskk/${c.id}`, c.ten, 'Từ vựng · Nhắc lại · Bài tập · Đề nói')),
  o('#/hskk/camnang', 'Cẩm nang', 'Cách thi, phát âm, khung câu'),
]).replace('<h1>', '<h1 class="muc">');

// Bài nói (nhắc lại, đề nói) app không chấm: đi hết câu rồi bấm "Xong" là ghi đã làm.
// Ghi kiểu 'kiemtra' để không tính xu, gem hay đưa vào ôn tập.
const maNoi = (cap, loai, n) => `noi-${cap.id}-${loai}-${n}`;

// Tiến độ một cấp: trung bình ba phần bài tập, nhắc lại, đề nói.
export async function tienDo(text, cap, ok) {
  const [tap, nhac, de] = await Promise.all([baiTap(text, cap), nhacLai(text, cap), deNoi(text, cap)]);
  const diem = tap.map((s) => Math.min(1, sectionProgress(s, ok).ratio / 0.8));
  const xongNhac = nhac.filter((_, i) => ok.has(maNoi(cap, 'nhac', i + 1))).length;
  const xongDe = de.filter((d) => ok.has(maNoi(cap, 'de', d.so))).length;
  const phan = [diem.reduce((a, b) => a + b, 0) / (diem.length || 1), xongNhac / (nhac.length || 1), xongDe / (de.length || 1)];
  return { p: (phan[0] + phan[1] + phan[2]) / 3, nhac: [xongNhac, nhac.length], de: [xongDe, de.length] };
}

// Trả { html, bind }. Riêng bài tập trắc nghiệm trả { quiz } để app mở màn làm bài.
export async function screen(text, [id, muc, n]) {
  if (id === 'camnang') {
    const item = CAM_NANG.find(([k]) => k === muc);
    if (!item) return { html: danhSach('Cẩm nang', '#/hoc/hskk', CAM_NANG.map(([k, ten]) => o(`#/hskk/camnang/${k}`, ten))) };
    return { html: `${head(item[1], '#/hskk/camnang')}<article class="card md">${markdown(await text(file(item[2])))}</article>` };
  }
  const cap = capOf(id);
  if (!cap) return { html: homeScreen() };
  const home = `#/hskk/${cap.id}`;
  const url = `${home}/${muc}`;
  if (muc === 'tu') {
    const list = await tuVung(text, cap);
    const chu = list[n - 1];
    if (!chu) return { html: danhSach(`Từ vựng ${cap.ten}`, home, list.map((c, i) => o(`${url}/${i + 1}`, c.ten, `${c.tu.length} từ`))) };
    return { html: `${head(chu.ten, url)}<p class="need say-note" aria-live="polite"></p><div class="list vocab">${chu.tu.map((w) => `<article class="card"><p><b class="word" lang="zh">${esc(w.w)}</b> <span class="sound">${esc(w.py)}</span></p><p>${esc(w.vi)}</p>
      <p class="han" lang="zh">${esc(w.cau)}</p><p class="sound">${esc(w.pyCau)}</p><p><small>${esc(w.viCau)}</small></p>
      <div class="tools">${loa(chiChu(w.w))}${loa(w.cau, 'Nghe câu')}${saveButton('kho', `tu-${w.w}`)}</div></article>`).join('')}</div>`, bind: bindLoa };
  }
  if (muc === 'tap') {
    const list = await baiTap(text, cap);
    const bai = list.find((s) => s.key === n);
    if (bai) return { quiz: { deck: cap.deck, list: bai.qs, back: url, full: true } };
    return { html: danhSach(`Bài tập ${cap.ten}`, home, list.map((s) => o(`${url}/${s.key}`, s.title, `Bài ${s.num} · ${s.qs.length} câu`))) };
  }
  if (muc === 'nhac') {
    const list = await nhacLai(text, cap);
    const cau = list[n - 1];
    if (!cau) return { html: danhSach(`Nhắc lại ${cap.ten}`, home, list.map((c, i) => o(`${url}/${i + 1}`, `Bài ${i + 1}`, `${c.length} câu`))) };
    return chay(`Nhắc lại · Bài ${n}`, url, cau, cap, 0, maNoi(cap, 'nhac', +n));
  }
  if (muc === 'de') {
    const list = await deNoi(text, cap);
    const de = list[n - 1];
    if (!de) return { html: danhSach(`Đề nói ${cap.ten}`, home, list.map((d) => o(`${url}/${d.so}`, `Đề ${d.so}`, `${d.cau.length} câu`))) };
    return chay(`Đề ${de.so} · ${cap.ten}`, url, de.cau, cap, cap.chuanBi, maNoi(cap, 'de', de.so));
  }
  const td = await tienDo(text, cap, await answeredRight());
  const phanTram = `${Math.round(td.p * 100)}%`;
  const tranh = `<section class="card tree vuon"><div class="tree-khung"><canvas width="340" height="340" role="img" aria-label="Vườn tiến độ: ${vuonName(td.p)}, ${phanTram}"></canvas><p class="stage">${phanTram}</p></div></section>`;
  const html = danhSach(`HSKK ${cap.ten}`, '#/hoc/hskk', [
    o(`${home}/tu`, 'Từ vựng', 'Kèm câu mẫu theo chủ đề'),
    o(`${home}/nhac`, 'Nhắc lại', `200 câu nghe rồi nói theo · xong ${td.nhac[0]}/${td.nhac[1]} bài`),
    o(`${home}/tap`, 'Bài tập', 'Trắc nghiệm có đáp án'),
    o(`${home}/de`, 'Đề nói', `Ghi âm và bài mẫu · xong ${td.de[0]}/${td.de[1]} đề`),
  ]).replace('<div class="list decks">', `${tranh}<div class="list decks">`);
  return { html, bind: async (main) => {
    const canvas = main.querySelector('.vuon canvas');
    const { vuonScene } = await import('./vuon.js'); // chỉ nạp khi mở HSKK
    if (canvas.isConnected) live(canvas, vuonScene(cap.id, td.p, buoiTheoGio()));
  } };
}

const loa = (say, ten = 'Nghe') => `<button type="button" class="chip" data-read="${esc(say)}">🔊 ${ten}</button>`;

// ----- đọc, ghi âm, đồng hồ -----
let may = null; // { rec, stream }
let dong = 0; // đồng hồ trả lời của từng câu
let dongChuanBi = 0; // đồng hồ chuẩn bị chạy suốt đề, đổi câu không tắt
let urls = [];
let luot = 0;

function hush() { luot += 1; globalThis.speechSynthesis?.cancel(); }
function tatMay() {
  if (!may) return;
  const { rec, stream } = may;
  may = null;
  if (rec.state !== 'inactive') rec.stop();
  stream.getTracks().forEach((t) => t.stop());
}
// đổi câu thì tắt giọng đọc, micro, đồng hồ trả lời, bản ghi
function dungCau() {
  hush();
  tatMay();
  clearInterval(dong);
  for (const u of urls) URL.revokeObjectURL(u);
  urls = [];
}
// rời màn thì tắt hết
export function stopHSKK() {
  dungCau();
  clearInterval(dongChuanBi);
}

// đoạn dài đọc từng câu một, giọng máy không bị đứt giữa chừng
async function docTo(say, box) {
  const phan = say.match(/[^。！？；]+[。！？；]?/g) || [say];
  hush();
  const mine = luot;
  for (const p of phan) {
    if (mine !== luot) return;
    const ok = await new Promise((done) => {
      speak(p, 'zh', 0.85, (st) => { if (st === 'end') done(true); if (st === 'none') done(false); });
    });
    if (!ok) { const note = box.querySelector('.say-note'); if (note) note.textContent = noVoice('zh'); return; }
  }
}

function bindLoa(box) {
  const khung = box.querySelector('.list') || box;
  khung.addEventListener('click', (e) => { const b = e.target.closest('[data-read]'); if (b) docTo(b.dataset.read, box); });
}

const phut = (s) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
function demNguoc(el, giay, het) {
  const end = Date.now() + giay * 1000;
  const ve = () => {
    const con = Math.max(0, Math.ceil((end - Date.now()) / 1000));
    el.textContent = phut(con);
    if (!con) { clearInterval(id); het?.(); }
  };
  const id = setInterval(ve, 250);
  ve();
  return id;
}

const NOI = { so: 90, trung: 120, cao: 150 };
const giayOf = (loai, cap) => ({ tranh: 120, ke: 150, doc: 120, noi: NOI[cap.id] })[loai] || 0;
const doan = (x, an) => (x && x.zh.length ? `<div${an ? ` data-an="${an}" hidden` : ''}>${x.zh.map((t) => `<p class="han" lang="zh">${esc(t)}</p>`).join('')}${x.py.map((t) => `<p class="sound">${esc(t)}</p>`).join('')}${x.vi.map((t) => `<p><small>${esc(t)}</small></p>`).join('')}</div>` : '');
const hien = (id, ten) => `<button type="button" class="chip" data-hien="${id}" aria-pressed="false">${ten}</button>`;

export function cauHtml(c, cap) {
  const nghe = ['lap', 'hoi', 'ke'].includes(c.loai);
  const zh = c.hoi.zh.join('');
  const de = nghe ? doan(c.hoi, 'de')
    : c.loai === 'tranh' ? '' : doan(c.hoi);
  const giay = giayOf(c.loai, cap);
  return `<section class="card ask"><p class="hint">${esc(c.phan)}</p>${c.ten ? `<h2>${esc(c.ten)}</h2>` : ''}
    ${c.ghi.filter((g) => !/^(Gợi ý ý chính|Từ khóa)/.test(g)).map((g) => `<p>${esc(g)}</p>`).join('')}${de}
    <div class="chips">${nghe ? `${loa(zh)}${hien('de', 'Xem chữ')}` : ''}${c.ghi.some((g) => /^(Gợi ý ý chính|Từ khóa)/.test(g)) ? hien('goiy', 'Gợi ý') : ''}${c.mau ? hien('mau', 'Bài mẫu') : ''}</div>
    <div data-an="goiy" hidden>${c.ghi.filter((g) => /^(Gợi ý ý chính|Từ khóa)/.test(g)).map((g) => `<p>${esc(g)}</p>`).join('')}</div>
    ${c.mau ? `<div data-an="mau" hidden>${doan(c.mau)}${c.mau.zh.length ? loa(c.mau.zh.join(''), 'Nghe bài mẫu') : ''}${c.rubric ? `<p class="explain">Tự chấm: ${esc(c.rubric)}</p>` : ''}</div>` : ''}
    <div class="chips"><button type="button" class="chip" data-ghi aria-pressed="false">🎙 Ghi âm</button>${giay ? `<span class="chip" data-gio>${phut(giay)}</span>` : ''}</div>
    <audio controls hidden></audio>
    <p class="need say-note" aria-live="polite"></p></section>`;
}

function chay(title, back, cau, cap, chuanBi, ma) {
  const html = `${head(title, back)}<div class="hskk-man">
    ${chuanBi ? `<button type="button" class="chip" data-chuanbi>⏱ Chuẩn bị ${chuanBi} phút</button>` : ''}
    <p class="hint" data-so></p><div data-cau></div>
    <div class="hskk-nav"><button type="button" class="big plain" data-truoc>Câu trước</button><button type="button" class="big" data-sau>Câu sau</button></div></div>`;
  const bind = (main) => {
    const box = main.querySelector('.hskk-man');
    const khung = box.querySelector('[data-cau]');
    let at = 0;
    const ve = () => {
      dungCau();
      const c = cau[at];
      box.querySelector('[data-so]').textContent = `Câu ${at + 1}/${cau.length}`;
      khung.innerHTML = cauHtml(c, cap);
      box.querySelector('[data-truoc]').disabled = !at;
      box.querySelector('[data-sau]').textContent = at + 1 < cau.length ? 'Câu sau' : 'Xong';
    };
    const note = (s) => { const p = khung.querySelector('.say-note'); if (p) p.textContent = s; };
    const dung = () => {
      clearInterval(dong);
      tatMay();
      const nut = khung.querySelector('[data-ghi]');
      if (nut) { nut.textContent = '🎙 Ghi lại'; nut.classList.remove('on'); nut.setAttribute('aria-pressed', 'false'); }
    };
    const ghi = async (nut) => {
      if (may) { dung(); return; }
      hush();
      if (!navigator.mediaDevices?.getUserMedia || !globalThis.MediaRecorder) { note('Máy này không ghi âm được. Bạn cứ nói to rồi đối chiếu bài mẫu.'); return; }
      nut.disabled = true;
      let stream;
      try { stream = await navigator.mediaDevices.getUserMedia({ audio: true }); } catch { note('Chưa được phép dùng micro. Bật quyền micro cho trang này rồi bấm lại.'); nut.disabled = false; return; }
      nut.disabled = false;
      if (!nut.isConnected) { stream.getTracks().forEach((t) => t.stop()); return; }
      const rec = new MediaRecorder(stream);
      const manh = [];
      const audio = khung.querySelector('audio');
      rec.ondataavailable = (e) => manh.push(e.data);
      rec.onstop = () => {
        if (!audio.isConnected) return;
        const url = URL.createObjectURL(new Blob(manh, { type: rec.mimeType }));
        urls.push(url);
        audio.src = url;
        audio.hidden = false;
      };
      rec.start();
      may = { rec, stream };
      note('');
      nut.textContent = '⏹ Dừng';
      nut.classList.add('on');
      nut.setAttribute('aria-pressed', 'true');
      const gio = khung.querySelector('[data-gio]');
      if (gio) { clearInterval(dong); dong = demNguoc(gio, giayOf(cau[at].loai, cap), dung); }
    };
    box.addEventListener('click', (e) => {
      const b = e.target.closest('button');
      if (!b) return;
      if (b.dataset.read !== undefined) docTo(b.dataset.read, khung);
      else if (b.dataset.ghi !== undefined) ghi(b);
      else if (b.dataset.chuanbi !== undefined) { clearInterval(dongChuanBi); dongChuanBi = demNguoc(b, chuanBi * 60, () => { b.textContent = 'Hết giờ chuẩn bị'; }); }
      else if (b.dataset.hien) {
        const on = b.getAttribute('aria-pressed') !== 'true';
        b.setAttribute('aria-pressed', String(on));
        b.classList.toggle('on', on);
        khung.querySelectorAll(`[data-an="${b.dataset.hien}"]`).forEach((x) => { x.hidden = !on; });
      } else if (b.dataset.truoc !== undefined && at) { at -= 1; ve(); } else if (b.dataset.sau !== undefined) {
        if (at + 1 < cau.length) { at += 1; ve(); } else {
          record({ qid: ma, deck: cap.deck, sec: 'noi', kind: 'kiemtra', given: '', ok: true }).then(() => { location.hash = back; });
        }
      }
    });
    ve();
  };
  return { html, bind };
}
