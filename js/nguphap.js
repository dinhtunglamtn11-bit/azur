// Học ngữ pháp theo từng điểm: lý thuyết lấy từ tài liệu, bài tập lấy từ noidung/nguphap/.
import { esc, markdown } from './md.js';
import { glyph } from './icons.js';

export const LUOT = 3;
export const MOI_LUOT = 10;

// Tài liệu nào có bài tập ngữ pháp: chỉ HSK.
export const baiPath = (docName) => {
  const m = docName.match(/^TuVung_NguPhap_(HSK\d_ChuDe\d+)\.md$/);
  return m && `noidung/nguphap/${m[1]}.txt`;
};

// Bỏ phần ngữ pháp khỏi trang đọc: phần đó học theo từng điểm.
export const boNguPhap = (md) => md.replace(/^# PHẦN \d+\. NGỮ PHÁP[\s\S]*?(?=^# |(?![\s\S]))/m, '');

export function parseLyThuyet(md) {
  const out = [];
  let point = null;
  let cau = null;
  let part = 'dau';
  for (const line of md.split(/\r?\n/)) {
    // HSK 1 ghi "5. Tên", HSK 2–3 ghi "5 (Mục 31). Tên"
    const head = line.match(/^## Điểm ngữ pháp (\d+)(?: \(.*?\)\)?)?\. (.*)$/);
    if (head) { point = { so: head[1], ten: head[2].trim(), dau: [], cau: [], luuY: [], congThuc: [], viDu: [] }; out.push(point); part = 'dau'; continue; }
    // HSK 4–5 ghi "Ngữ pháp 1 (Mục 1.1)  Tên", các dòng là gạch đầu dòng
    const moi = line.match(/^## Ngữ pháp (\d+) \(Mục [^)]*\)\s+(.*)$/);
    if (moi) { point = { so: moi[1], ten: moi[2].trim(), moi: true, dau: [], cau: [], luuY: [], congThuc: [], viDu: [] }; out.push(point); part = 'dau'; continue; }
    if (/^#{1,2} /.test(line)) { point = null; continue; }
    if (point?.moi) {
      if (/^### /.test(line)) continue;
      const c = line.match(/^- \*\*Cấu trúc:\*\*\s*(.*)$/);
      if (c) { point.congThuc.push(c[1]); continue; }
      // Gạch đầu dòng "Nhãn: …" thành đoạn có nhãn đậm; dấu * trước câu sai thành ✗
      const nhan = line.match(/^- (Cách dùng|Lưu ý[^:]*|Gợi ý[^:]*):\s*(.*)$/);
      if (nhan) {
        const doan = `**${nhan[1]}:** ${nhan[2].replace(/(^|[\s：:(])\*(?=[\u4e00-\u9fff])/g, '$1✗ ')}`;
        (nhan[1] === 'Cách dùng' ? point.dau : point.luuY).push(doan, '');
        continue;
      }
    }
    if (!point) continue;
    const ct = line.match(/^### Cấu trúc \d+: (.*)$/);
    if (ct) { cau = { ct: ct[1].trim(), cach: '', dungCho: '', viDu: [], them: [] }; point.cau.push(cau); part = 'cau'; continue; }
    // HSK 2–3: ba khối Giải thích, Cấu trúc, Ví dụ viết liền, không chia từng cấu trúc
    const khoi = line.match(/^\*\*(Giải thích|Cấu trúc|Ví dụ)[^*]*\*\*\s*$/);
    if (khoi) { part = { 'Giải thích': 'dau', 'Cấu trúc': 'ct', 'Ví dụ': 'vd' }[khoi[1]]; continue; }
    if (/^\*\*(Lưu ý|Lỗi|Phân biệt|So sánh)/.test(line) || /^### /.test(line)) { part = 'luuY'; }
    if (part === 'ct') { const m = line.match(/^- (.*)$/); if (m) point.congThuc.push(m[1]); else if (line.trim() && !/^---+$/.test(line.trim())) point.dau.push(line); continue; }
    if (part === 'vd') {
      const m = line.match(/^\s*- (.+?)\s*\*(.+?)\*\s*—\s*(.+)$/);
      if (m) point.viDu.push({ zh: m[1].trim(), py: m[2].trim(), vi: m[3].trim() });
      else if (line.trim() && !/^---+$/.test(line.trim())) point.luuY.push(line);
      continue;
    }
    if (part === 'dau') { point.dau.push(line); continue; }
    if (part === 'luuY') { point.luuY.push(line); continue; }
    const field = line.match(/^- \*\*(Cách dùng|Dùng cho việc|Ví dụ):\*\*\s*(.*)$/);
    if (field) { if (field[1] === 'Cách dùng') cau.cach = field[2]; else if (field[1] === 'Dùng cho việc') cau.dungCho = field[2]; continue; }
    const vd = line.match(/^\s+- (.+?)\s*\*(.+?)\*\s*—\s*(.+)$/);
    if (vd) cau.viDu.push({ zh: vd[1].trim(), py: vd[2].trim(), vi: vd[3].trim() });
    else if (line.trim() && !/^---+$/.test(line.trim())) cau.them.push(line);
  }
  return out;
}

const DAU = /[，。？！、：；“”‘’"'….,?!:;()（）—]/g;
export const sach = (s) => s.replace(DAU, '').replace(/\s+/g, '');
const manh = (s) => s.split(/[\s，。？！、：；]+/).map((t) => t.replace(DAU, '')).filter(Boolean);

// Định dạng file bài tập:
//   ## 05
//   S 我 是 学生。|Tôi là học sinh.|thứ tự khác cũng đúng (nếu có)
//   G 我___学生。|Tôi là học sinh.|是|很 在 有
//   X 我很是学生。|我是学生。|Vì sao sai.
export function parseBai(text) {
  const out = new Map();
  let bai = null;
  for (const line of text.split(/\r?\n/)) {
    const head = line.match(/^## (\d+)/);
    if (head) { bai = { S: [], G: [], X: [] }; out.set(head[1], bai); continue; }
    if (!bai || !/^[SGX] /.test(line)) continue;
    const f = line.slice(2).split('|').map((x) => x.trim());
    if (line[0] === 'S') bai.S.push({ zh: f[0].replace(/\s+/g, ''), tokens: manh(f[0]), vi: f[1], alts: f.slice(2).map(sach) });
    else if (line[0] === 'G') bai.G.push({ cau: f[0], vi: f[1], dung: f[2], sai: (f[3] || '').split(/\s+/).filter(Boolean) });
    else bai.X.push({ sai: f[0], dung: f[1], vi: f[2] });
  }
  return out;
}

const shuffle = (a, rand) => a.map((x) => [rand(), x]).sort((p, q) => p[0] - q[0]).map((p) => p[1]);
const chon = (dung, sai, rand) => {
  const options = shuffle([dung, ...sai], rand).map((text, i) => ({ key: 'ABCD'[i], text }));
  return { kind: 'mc', options, keys: [options.find((o) => o.text === dung).key] };
};

// 30 câu của một điểm, xếp xen kẽ các dạng rồi cắt thành 3 lượt.
export function makeQuiz(point, bai, rand = Math.random) {
  const section = { kind: 'Ngữ pháp', num: point.so, title: point.ten, key: `np-${point.so}` };
  const entry = (id, q) => ({ section, item: { id: `np-${point.so}-${id}`, passage: '', guide: '', bank: [] }, q: { note: '', explain: '', ...q } });
  const { S, G, X } = bai;
  const khac = (of, field) => shuffle(S.filter((s) => s !== of && s[field] !== of[field]), rand).slice(0, 3).map((s) => s[field]);

  const nghia = S.slice(0, 4).map((s, i) => entry(`n${i}`, { ...chon(s.vi, khac(s, 'vi'), rand), text: `${s.zh}\nCâu này nghĩa là gì?` }));
  const dien = G.slice(0, 8).map((g, i) => entry(`g${i}`, { ...chon(g.dung, g.sai.slice(0, 3), rand), text: `${g.cau}\n${g.vi}`, explain: g.cau.replace('___', g.dung) }));
  const xep = S.slice(0, 7).map((s, i) => entry(`x${i}`, { kind: 'order', tokens: s.tokens, accept: [sach(s.zh), ...s.alts], text: `Xếp thành câu: ${s.vi}`, explain: s.zh }));
  const dungSai = [
    ...X.slice(0, 3).map((x, i) => entry(`s${i}`, { kind: 'tf', value: 'S', text: `${x.sai}\nCâu này viết đúng hay sai?`, explain: `Đúng là: ${x.dung} ${x.vi}` })),
    ...S.slice(4, 7).map((s, i) => entry(`d${i}`, { kind: 'tf', value: 'Đ', text: `${s.zh}\nCâu này viết đúng hay sai?`, explain: s.vi })),
  ];
  const cauZh = S.slice(7, 12).map((s, i) => entry(`c${i}`, { ...chon(s.zh, khac(s, 'zh'), rand), text: `Câu nào có nghĩa: “${s.vi}”` }));

  const kinds = [nghia, dien, xep, shuffle(dungSai, rand), cauZh].map((k) => [...k]);
  const all = [];
  while (kinds.some((k) => k.length)) for (const k of kinds) if (k.length) all.push(k.shift());
  return all;
}

export const lanLuot = (quiz, k) => quiz.slice((k - 1) * MOI_LUOT, k * MOI_LUOT);

// done: tập mã đã xong (lưu chung với các ô đã mở trong lộ trình).
export function tienDo(points, deckId, done) {
  let open = true;
  return points.map((p) => {
    const luot = Array.from({ length: LUOT }, (_, i) => done.has(`${deckId}|np-${p.so}-${i + 1}`));
    const xong = luot.every(Boolean);
    // điểm đã học dở thì vẫn mở dù điểm trước chưa xong
    const mo = open || luot.some(Boolean);
    open = xong;
    return { ...p, luot, xong, mo };
  });
}

export function danhSach(points, url) {
  const xong = points.filter((p) => p.xong).length;
  const nay = points.find((p) => p.mo && !p.xong);
  return `<p class="sub center">Đã xong ${xong}/${points.length} điểm</p>
    <div class="prog topic" role="progressbar" aria-valuemin="0" aria-valuemax="${points.length}" aria-valuenow="${xong}"><b style="width:${(xong / points.length) * 100}%"></b></div>
    <ol class="np-ds">${points.map((p, i) => {
      const trang = p.xong ? '✔' : p === nay ? '▶' : p.mo ? '' : '🔒';
      const tag = p.mo ? `a href="${url}/${p.so}"` : 'span aria-disabled="true"';
      return `<li><${tag} class="card ${p === nay ? 'nay' : ''} ${p.mo ? '' : 'khoa'}"><b>${i + 1}</b><span>${esc(p.ten)}</span><i aria-hidden="true">${trang}</i></${p.mo ? 'a' : 'span'}></li>`;
    }).join('')}</ol>`;
}

const BUOC = [['hieu', 'Hiểu'], ['vidu', 'Ví dụ'], ['luuy', 'Lưu ý'], ['lam', 'Làm']];
const viDu = (v) => `<div class="np-vd"><details><summary>${esc(v.zh)}</summary><p>${esc(v.py)}</p><p>${markdown(v.vi)}</p></details><button type="button" class="chip ico-btn" data-doc="${esc(v.zh)}" aria-label="Nghe" title="Nghe">${glyph('loa')}</button></div>`;

export function baiHoc(p, url, coBai) {
  const hieu = `${markdown(p.dau.filter((l) => !l.startsWith('*Tên trong bảng')).join('\n').split(/^\*\*Từ và mẫu/m)[0])}
    ${p.congThuc.map((c) => `<div class="np-ct">${markdown(c)}</div>`).join('')}
    ${p.cau.map((c, i) => `<details class="np-ct" ${i === 0 ? 'open' : ''}><summary>${esc(c.ct)}</summary>${markdown(c.cach)}${c.dungCho ? markdown(`**Dùng khi:** ${c.dungCho}`) : ''}${markdown(c.them.join('\n'))}</details>`).join('')}`;
  const vd = p.viDu.map(viDu).join('') + p.cau.map((c) => (c.viDu.length ? `<h3>${esc(c.ct)}</h3>${c.viDu.map(viDu).join('')}` : '')).join('') || '<p class="hint">Điểm này không có ví dụ riêng.</p>';
  const tu = p.dau.join('\n').split(/^\*\*Từ và mẫu[^\n]*$/m)[1];
  const luuY = `${markdown(p.luuY.join('\n'))}${tu ? `<details class="np-ct"><summary>Từ và mẫu liên quan</summary>${markdown(tu)}</details>` : ''}` || '<p class="hint">Không có lưu ý thêm.</p>';
  const lam = coBai
    ? p.luot.map((xong, i) => {
      const mo = i === 0 || p.luot[i - 1] || xong;
      return mo ? `<a class="big ${xong ? 'plain' : ''}" href="${url}/${p.so}/${i + 1}">${xong ? '✔' : '▶'} Lượt ${i + 1} · ${MOI_LUOT} câu</a>` : `<span class="big plain khoa" aria-disabled="true">🔒 Lượt ${i + 1}</span>`;
    }).join('') + '<p class="hint">Câu sai quay lại cuối lượt tới khi đúng. Xong cả 3 lượt thì mở điểm sau.</p>'
    : '<p class="hint">Điểm này chưa có bài tập.</p>';
  const than = { hieu, vidu: vd, luuy: luuY, lam };
  return `<div class="np-buoc" role="tablist">${BUOC.map(([k, l], i) => `<button type="button" role="tab" aria-selected="${i === 0}" data-buoc="${k}">${l}</button>`).join('')}</div>
    ${BUOC.map(([k], i) => `<section class="card md np-than" data-than="${k}" ${i ? 'hidden' : ''}>${than[k]}${i < BUOC.length - 1 ? `<button type="button" class="big" data-buoc="${BUOC[i + 1][0]}">Tiếp: ${BUOC[i + 1][1]}</button>` : ''}</section>`).join('')}`;
}

export function bindBaiHoc(box) {
  box.querySelectorAll('[data-buoc]').forEach((b) => b.addEventListener('click', () => {
    const buoc = b.dataset.buoc;
    box.querySelectorAll('[data-than]').forEach((s) => { s.hidden = s.dataset.than !== buoc; });
    box.querySelectorAll('[role="tab"]').forEach((t) => t.setAttribute('aria-selected', String(t.dataset.buoc === buoc)));
    scrollTo(0, 0);
  }));
}
