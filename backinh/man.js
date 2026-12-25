// Mục Bắc Kinh (học trước chuyến đi, học xong sẽ xóa).
// Muốn xóa: bỏ thư mục backinh/ và các dòng có chữ "Bắc Kinh" trong js/app.js.
import { esc, markdown, cells } from '../js/md.js';
import { fnv1a } from '../js/docfile.js';
import { speak, noVoice, chiChu } from '../js/doc.js';
import { glyph } from '../js/icons.js';
import { answeredRight } from '../js/kho.js';

export const DECK = 'hsk-bk';
const MOI_BAI = 20;
const HOME = '#/bk';

const FILE = {
  tongQuan: 'BacKinh_00_TongQuan_KeHoach',
  tu: ['BacKinh_01_TuVung_SanBay', 'BacKinh_02_TuVung_DiChuyen_KhachSan', 'BacKinh_03_TuVung_DiaDiem_AmThuc_MuaSam'],
  hoiThoai: 'BacKinh_04_HoiThoai',
  baiDoc: 'BacKinh_05_BaiDoc',
  tap: [['tv', 'Từ vựng', 'BacKinh_06A_BaiTap_TuVung'], ['pa', 'Pinyin, mẫu câu, điền từ', 'BacKinh_06B_BaiTap_Pinyin_MauCau_DienTu'], ['th', 'Tình huống', 'BacKinh_07_BaiTap_TinhHuong']],
  noi: 'BacKinh_08_LuyenDich_Noi',
};
const doc = async (text, ten) => (await text(`backinh/${ten}.md`)).replace(/\r/g, '');
const rows = (block) => block.split('\n').filter((l) => /^\|/.test(l) && !/^\|[\s:|-]+$/.test(l)).slice(1).map(cells);
const khuc = (md) => md.split(/^## /m).slice(1).map((b) => ({ ten: b.split('\n')[0].trim(), than: b }));

// ----- đọc file -----
// bảng "# | Tiếng Trung | Pinyin | Cấp | Nghĩa": mục đánh chữ-số (A1…, B1…) là từ vựng, còn lại là câu và biển báo
export function parseBang(md) {
  return khuc(md).map(({ ten, than }) => ({
    ten: ten.replace(/^[AB]\d\.\s*/, ''),
    tu: /^[AB]\d\./.test(ten),
    muc: rows(than).filter((r) => r.length >= 5).map(([, zh, py, cap, vi]) => ({ zh, py, cap, vi })),
  })).filter((n) => n.muc.length);
}

export function parseHoiThoai(md) {
  return khuc(md).filter((k) => /^Bài \d+\./.test(k.ten)).map(({ ten, than }) => ({
    ten: ten.replace(/^Bài \d+\.\s*/, ''),
    nhom: than.match(/^\*Nhóm:\s*(.+?)\*/m)?.[1] || '',
    cau: rows(than).map(([ai, zh, py, vi]) => ({ ai, zh, py, vi })),
  }));
}

export function parseCau(md, dau) {
  return md.split(/\n(?=Câu \d+:)/).map((khoi) => {
    const lines = khoi.split(/\n(?=## )/)[0].trim().split('\n');
    const first = lines[0]?.match(/^Câu \d+:\s*(.*)/);
    if (!first) return null;
    const at = lines.findIndex((l) => /^[A-H]\. /.test(l));
    if (at < 0) return null;
    const hoi = [first[1], ...lines.slice(1, at)].join(' ').trim();
    const options = lines.map((l) => l.match(/^([A-H])\. (.+)/)).filter(Boolean).map((m) => ({ key: m[1], text: m[2].trim() }));
    const keys = lines.find((l) => l.startsWith('Đáp án:'))?.slice(7).split(',').map((k) => k.trim()) || [];
    if (!keys.length || !keys.every((k) => options.some((o) => o.key === k))) return null;
    const explain = lines.find((l) => l.startsWith('Giải thích:'))?.slice(11).trim() || '';
    return { id: `${DECK}-${dau}-${fnv1a(`${hoi}|${options.map((o) => o.text).join('|')}`).toString(36)}`, q: { kind: 'mc', note: '', text: hoi, options, keys, explain } };
  }).filter(Boolean);
}

export function parseBaiDoc(md) {
  return md.split(/^## (?=Bài đọc \d+\.)/m).slice(1).map((than) => {
    const phan = Object.fromEntries(than.split(/^### /m).slice(1).map((p) => [p.split('\n')[0].trim(), p.slice(p.indexOf('\n') + 1).trim()]));
    const doan = (s = '') => s.split(/\n\s*\n/).map((x) => x.trim()).filter((x) => x && x !== '---');
    const vanBan = doan(phan['Văn bản']);
    return {
      ten: than.split('\n')[0].replace(/^Bài đọc \d+\.\s*/, '').trim(),
      zh: vanBan.filter((x) => !x.startsWith('*')),
      py: vanBan.filter((x) => x.startsWith('*')).map((x) => x.replace(/^\*|\*$/g, '')),
      vi: doan(phan['Bản dịch']),
      tu: rows(phan['Từ trong bài'] || '').map(([zh, py, vi]) => ({ zh, py, vi })),
      cau: parseCau(phan['Câu hỏi'] || '', 'doc'),
    };
  });
}

export function parseNoi(md) {
  const [dich = '', vai = ''] = md.split(/^## (?=Phần \d)/m).slice(1);
  return { dich: rows(dich).map(([, vi, zh, py]) => ({ vi, zh, py })), vai: rows(vai).map(([, noi, viec]) => ({ noi, viec })) };
}

const chia = (list, n) => Array.from({ length: Math.ceil(list.length / n) }, (_, i) => list.slice(i * n, (i + 1) * n));

// mọi bài trắc nghiệm, theo dạng mà màn làm bài của app dùng
let nhoBai;
export function sections(text) {
  nhoBai ||= (async () => {
    const out = [];
    const them = (key, nhom, num, title, qs) => {
      const section = { key, kind: 'Bài', num, title, nhom, qs: [] };
      section.qs = qs.map(({ id, q }) => ({ item: { id }, section, q }));
      out.push(section);
    };
    for (const [dau, nhom, ten] of FILE.tap) {
      chia(parseCau(await doc(text, ten), dau), MOI_BAI).forEach((qs, i) => them(`${dau}${i + 1}`, nhom, i + 1, nhom, qs));
    }
    parseBaiDoc(await doc(text, FILE.baiDoc)).forEach((b, i) => them(`doc${i + 1}`, 'Đọc hiểu', i + 1, b.ten, b.cau));
    return out;
  })();
  nhoBai.catch(() => { nhoBai = null; });
  return nhoBai;
}

// ----- màn hình -----
const head = (title, back) => `<header class="top"><a class="key" href="${back}" aria-label="Quay lại">${glyph('lui')}</a><h1>${esc(title)}</h1><a class="key" href="#/caidat" aria-label="Cài đặt">${glyph('cai')}</a></header>`;
const o = (href, ten, nho = '') => `<a class="card deck" href="${href}"><span class="name"><b>${esc(ten)}</b>${nho ? `<small>${esc(nho)}</small>` : ''}</span><span class="go">▶</span></a>`;
const danhSach = (title, back, items) => `${head(title, back)}<div class="list decks">${items.join('')}</div>`;
const loa = (say, ten = 'Nghe') => `<button type="button" class="chip" data-read="${esc(say)}">🔊 ${ten}</button>`;
const trang = (title, back, than) => ({
  html: `${head(title, back)}<p class="need say-note" aria-live="polite"></p><div class="list vocab">${than}</div>`,
  bind: (main) => main.querySelector('.list').addEventListener('click', async (e) => {
    const b = e.target.closest('[data-read]');
    if (b && !(await speak(b.dataset.read, 'zh', 0.85))) main.querySelector('.say-note').textContent = noVoice('zh');
  }),
});
const theTu = (w) => `<article class="card"><p><b class="word" lang="zh">${esc(w.zh)}</b> <span class="sound">${esc(w.py)}</span></p><p>${esc(w.vi)}</p>${w.cap ? `<p><small>${esc(w.cap)}</small></p>` : ''}<div class="tools">${loa(chiChu(w.zh))}</div></article>`;

const home = () => ({
  html: danhSach('Bắc Kinh', '#/hoc/hsk', [
    o(`${HOME}/tu`, 'Từ vựng', 'Sân bay, đi lại, khách sạn, ăn uống…'),
    o(`${HOME}/cau`, 'Câu hữu ích và biển báo', 'Xem nhanh khi đang ở bên đó'),
    o(`${HOME}/hoithoai`, 'Hội thoại', '24 tình huống'),
    o(`${HOME}/doc`, 'Bài đọc', '12 bài, mỗi bài 6 câu hỏi'),
    o(`${HOME}/tap`, 'Bài tập', 'Từ vựng, pinyin, điền từ, tình huống'),
    o(`${HOME}/noi`, 'Luyện nói', 'Dịch Việt → Trung và đóng vai'),
    o(`${HOME}/camnang`, 'Cẩm nang', 'Lịch trình, thông tin thực dụng, đồ cần mang'),
  ]),
});

// Trả { html, bind }; bài trắc nghiệm trả { quiz } để app mở màn làm bài.
export async function screen(text, [muc, n, lam]) {
  const url = `${HOME}/${muc}`;
  if (muc === 'tu' || muc === 'cau') {
    const tu = muc === 'tu';
    const list = (await Promise.all(FILE.tu.map(async (f) => parseBang(await doc(text, f))))).flat().filter((x) => x.tu === tu);
    const g = list[n - 1];
    if (g) return trang(g.ten, url, g.muc.map(theTu).join(''));
    return { html: danhSach(tu ? 'Từ vựng' : 'Câu hữu ích và biển báo', HOME, list.map((x, i) => o(`${url}/${i + 1}`, x.ten, `${x.muc.length} mục`))) };
  }
  if (muc === 'hoithoai') {
    const list = parseHoiThoai(await doc(text, FILE.hoiThoai));
    const g = list[n - 1];
    if (g) return trang(g.ten, url, g.cau.map((c) => `<article class="card"><p><small>${esc(c.ai)}</small></p><p class="han" lang="zh">${esc(c.zh)}</p><p class="sound">${esc(c.py)}</p><p><small>${esc(c.vi)}</small></p><div class="tools">${loa(c.zh)}</div></article>`).join(''));
    return { html: danhSach('Hội thoại', HOME, list.map((x, i) => o(`${url}/${i + 1}`, `${i + 1}. ${x.ten}`, x.nhom))) };
  }
  if (muc === 'doc') {
    const list = parseBaiDoc(await doc(text, FILE.baiDoc));
    const b = list[n - 1];
    if (b && lam) {
      const bai = (await sections(text)).find((s) => s.key === `doc${n}`);
      return { quiz: { deck: DECK, list: bai.qs, back: `${url}/${n}`, full: true } };
    }
    if (b) {
      const than = b.zh.map((z, i) => `<article class="card"><p class="han" lang="zh">${esc(z)}</p><p class="sound">${esc(b.py[i] || '')}</p><details><summary>Bản dịch</summary><p>${esc(b.vi[i] || '')}</p></details><div class="tools">${loa(z, 'Nghe đoạn')}</div></article>`).join('');
      const tu = `<article class="card"><p><b>Từ trong bài</b></p>${b.tu.map((w) => `<p><b lang="zh">${esc(w.zh)}</b> <span class="sound">${esc(w.py)}</span> · ${esc(w.vi)}</p>`).join('')}</article>`;
      const man = trang(b.ten, url, than + tu);
      man.html += `<a class="big plain" href="${url}/${n}/lam">Làm ${b.cau.length} câu hỏi</a>`;
      return man;
    }
    return { html: danhSach('Bài đọc', HOME, list.map((x, i) => o(`${url}/${i + 1}`, `${i + 1}. ${x.ten}`, `${x.cau.length} câu hỏi`))) };
  }
  if (muc === 'tap') {
    const list = (await sections(text)).filter((s) => !s.key.startsWith('doc'));
    const bai = list.find((s) => s.key === n);
    if (bai) return { quiz: { deck: DECK, list: bai.qs, back: `${url}/${bai.key.slice(0, 2)}`, full: true } };
    const ok = await answeredRight();
    const dung = (qs) => qs.filter((x) => ok.has(x.item.id)).length;
    const cung = list.filter((s) => s.key.slice(0, 2) === n);
    if (cung.length) return { html: danhSach(cung[0].nhom, url, cung.map((s) => o(`${url}/${s.key}`, `Bài ${s.num}`, `đúng ${dung(s.qs)}/${s.qs.length}${dung(s.qs) === s.qs.length ? ' ✓' : ''}`))) };
    return { html: danhSach('Bài tập', HOME, FILE.tap.map(([dau, ten]) => {
      const qs = list.filter((s) => s.key.startsWith(dau)).flatMap((s) => s.qs);
      return o(`${url}/${dau}`, ten, `đúng ${dung(qs)}/${qs.length} câu`);
    })) };
  }
  if (muc === 'noi') {
    const { dich, vai } = parseNoi(await doc(text, FILE.noi));
    const bai = chia(dich, MOI_BAI);
    if (n === 'vai') return trang('Đóng vai', url, vai.map((v, i) => `<article class="card"><p><small>${i + 1}. ${esc(v.noi)}</small></p><p>${esc(v.viec)}</p></article>`).join(''));
    if (bai[n - 1]) return trang(`Dịch và nói · Bài ${n}`, url, bai[n - 1].map((c) => `<article class="card"><p>${esc(c.vi)}</p><details><summary>Nói xong thì xem đáp án</summary><p class="han" lang="zh">${esc(c.zh)}</p><p class="sound">${esc(c.py)}</p><div class="tools">${loa(c.zh)}</div></details></article>`).join(''));
    return { html: danhSach('Luyện nói', HOME, [o(`${url}/vai`, 'Đóng vai', `${vai.length} tình huống`), ...bai.map((b, i) => o(`${url}/${i + 1}`, `Dịch và nói · Bài ${i + 1}`, `${b.length} câu`))]) };
  }
  if (muc === 'camnang') return { html: `${head('Cẩm nang', HOME)}<article class="card md">${markdown(await doc(text, FILE.tongQuan))}</article>` };
  return home();
}
