// Xu và ngọc của 6 bộ bài (game đấu thẻ). Cả hai đều tính lại từ sổ, không ghi thêm dòng nào.
// Xu bộ: mỗi dòng Coin được thưởng có ghi bộ ('bo'), xu bộ bằng đúng số Coin đó.
// Ngọc bộ: tính từ các lượt trả lời, như Gem.
import { NGOC, NGAY_BO, DE_KHOA, laDeKhoa, heSoDe } from './cauhinh.js';
import { day } from './xu.js';

export const BO = [
  { id: 'trung', ten: 'Trung', mau: '#c0342c' },
  { id: 'anh', ten: 'Anh', mau: '#2f5fc0' },
  { id: 'nhat', ten: 'Nhật', mau: '#e0709a' },
  { id: 'han', ten: 'Hàn', mau: '#2aa884' },
  { id: 'phap', ten: 'Pháp', mau: '#8a5cd0' },
  { id: 'nghe', ten: 'BC · HSKK · TOEIC', mau: '#b8902c' },
];
// phần đầu của tên bộ bài ('hsk-…', 'muc/nhóm') -> bộ
const THEO_MUC = { hsk: 'trung', thuongmai: 'nghe', hskk: 'nghe', toeic: 'nghe', tienganh: 'anh', ielts: 'anh', jlpt: 'nhat', topik: 'han', delf: 'phap' };
const THEO_TIENG = { Trung: 'trung', Anh: 'anh', Nhật: 'nhat', Hàn: 'han', Pháp: 'phap' };
// 'ng' là tiếng đang học lúc trả lời, chỉ cần cho kho từ chung ('kho')
export const boCua = (deck = '', ng = '') => (deck === 'kho' ? THEO_TIENG[ng] : THEO_MUC[deck.split(/[-/]/)[0]]) || '';

const rong = () => Object.fromEntries(BO.map((b) => [b.id, 0]));

export function xuBo(so) {
  const out = rong();
  for (const r of so) {
    if (r.type === 'thuong' && r.bo in out) out[r.bo] += r.xu;
    else if (r.type === 'qua') for (const b of BO) out[b.id] += r.boXu || 0;
    else if ((r.type === 'quaybo' || r.type === 'thuebo') && r.bo in out) out[r.bo] -= r.tienXu || 0;
  }
  return out;
}

// ngọc còn trong ví từng tộc: ngọc kiếm được từ bài học, cộng quà người mới, trừ ngọc đã quay
export function ngocCon(so, rows) {
  const out = ngocBo(rows);
  for (const r of so) {
    if (r.type === 'qua') for (const b of BO) out[b.id] += r.boNgoc || 0;
    else if (r.type === 'quaybo' && r.bo in out) out[r.bo] -= r.tienNgoc || 0;
  }
  return out;
}

export function ngocBo(rows, tu = NGAY_BO) {
  const out = rong();
  const b = Object.fromEntries(BO.map((x) => [x.id, { ngay: new Map(), saiTruoc: new Set(), saiNay: [], hom: null, bai: new Set(), de: new Set(), khoa: 0 }]));
  for (const r of [...rows].sort((a, c) => a.at - c.at)) {
    const id = boCua(r.deck, r.ng);
    const d = day(r.at);
    if (!id || d < tu) continue;
    const x = b[id];
    // đỗ bài chặng, đề thi: mỗi cái một lần. Bài nghe, đọc IELTS đạt từ 80% tính là xong một bài
    if (r.kind === 'thi' || r.kind === 'kiemtra') {
      if (!r.ok) continue;
      if (laDeKhoa(r)) x.khoa += heSoDe(r); // đề kết khóa: lần đỗ nào cũng tính, đúng hết tính đôi
      else if (r.kind === 'thi' || r.sec === 'kt') x.de.add(`${r.kind}:${r.deck}`);
      else if (r.sec === 'lr-diem') x.bai.add(r.qid);
      continue;
    }
    if (r.self || r.kind === 'viet') continue;
    if (x.hom?.d !== d) {
      for (const q of x.saiNay) x.saiTruoc.add(q);
      x.saiNay = [];
      x.hom = { d, dung: new Set(), chuoi: new Set(), lien: 0, sua: new Set(), muc: new Map() };
      x.ngay.set(d, x.hom);
    }
    const h = x.hom;
    // tỉ lệ đúng của một bài tính theo lần trả lời đầu của từng câu
    if (r.deck !== 'kho' && r.sec) {
      const khoa = `${r.deck}|${r.sec}`;
      if (!h.muc.has(khoa)) h.muc.set(khoa, new Map());
      const cau = h.muc.get(khoa);
      if (!cau.has(r.qid)) cau.set(r.qid, r.ok);
    }
    if (!r.ok) { x.saiNay.push(r.qid); h.chuoi.clear(); continue; }
    h.dung.add(r.qid);
    h.chuoi.add(r.qid);
    h.lien = Math.max(h.lien, h.chuoi.size);
    if (x.saiTruoc.has(r.qid)) h.sua.add(r.qid);
  }
  for (const { id } of BO) {
    const x = b[id];
    let n = 0;
    for (const h of x.ngay.values()) {
      n += Math.floor(h.dung.size / NGOC.cau);
      if (h.lien >= NGOC.lien) n += 1;
      if (h.sua.size >= NGOC.sua) n += 1;
      const du = id === 'nghe' ? h.dung.size >= NGOC.cauNghe : [...h.dung].filter((q) => q.startsWith('tu-')).length >= NGOC.tu;
      if (du) n += NGOC.tuThuong;
      for (const [khoa, cau] of h.muc) {
        if (cau.size >= NGOC.baiCau && [...cau.values()].filter(Boolean).length >= cau.size * 0.8) x.bai.add(khoa);
      }
    }
    n += x.bai.size * NGOC.bai + x.de.size * NGOC.de + x.khoa * DE_KHOA.ngoc + Math.floor(x.ngay.size / NGOC.soNgay) * NGOC.ngayThuong;
    if (x.ngay.size) n += NGOC.dau;
    out[id] = n;
  }
  return out;
}
