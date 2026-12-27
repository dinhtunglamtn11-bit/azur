// Gem: tính từ các lượt trả lời đã lưu, mốc nào đạt mà chưa ghi sổ thì ghi. Gọi lại bao nhiêu lần cũng không cộng trùng.
import { GEM, NGAY_DAU , DE_KHOA, laDeKhoa, heSoDe } from './cauhinh.js';
import { all, add } from './kho.js';
import { day, inTurn } from './xu.js';
import { ngaySale, ngayX2 } from './sale.js';
import { SO_DE, resultDeck, capOf, laHsk, laThem } from './cuoikhoa.js';

// Mỗi ngày có học đã làm được gì: số câu đúng, chuỗi đúng liên tiếp dài nhất, câu sai hôm trước nay làm lại đúng, học những môn nào
export function theoNgay(rows) {
  const ngay = new Map();
  const saiTruoc = new Set(); // câu từng sai ở một ngày trước
  let saiNay = [];
  let hom = null;
  for (const r of [...rows].sort((a, b) => a.at - b.at)) {
    if (r.kind === 'thi' || r.kind === 'kiemtra') continue;
    const d = day(r.at);
    if (!hom || hom.d !== d) {
      for (const q of saiNay) saiTruoc.add(q);
      saiNay = [];
      hom = { d, he: ngayX2(d) ? 2 : 1, dung: new Set(), chuoi: new Set(), lien: 0, sua: new Set(), mon: { HSK: new Set(), BC: new Set(), IELTS: new Set() } };
      ngay.set(d, hom);
    }
    // tập viết tự chốt đúng sai nên không tính (như Coin)
    if (r.self || r.kind === 'viet') continue;
    if (!r.ok) { saiNay.push(r.qid); hom.chuoi.clear(); continue; }
    hom.dung.add(r.qid);
    hom.chuoi.add(r.qid);
    hom.lien = Math.max(hom.lien, hom.chuoi.size);
    if (saiTruoc.has(r.qid)) hom.sua.add(r.qid);
    const mon = monCua(r.deck);
    if (mon) hom.mon[mon].add(r.qid);
  }
  return ngay;
}
const monCua = (deck = '') => (/^hsk[-/]/.test(deck) ? 'HSK' : /^thuongmai-/.test(deck) ? 'BC' : /^(tienganh|ielts)/i.test(deck) ? 'IELTS' : '');

// Nhiệm vụ mỗi ngày; 'xong' là hôm đó đã làm được bao nhiêu
export const NHIEM_VU = [
  // 'lap': đủ bao nhiêu lần thì thưởng bấy nhiêu lần
  { id: 'cau', ten: `Cứ đúng ${GEM.cau} câu`, can: GEM.cau, gem: GEM.phu, dem: (n) => n.dung.size * n.he, lap: true },
  { id: 'lien', ten: `Đúng ${GEM.lien} câu liên tiếp`, can: GEM.lien, gem: GEM.phu, dem: (n) => n.lien * n.he },
  { id: 'sua', ten: `Làm đúng lại ${GEM.sua} câu từng sai từ hôm trước`, can: GEM.sua, gem: GEM.phu, dem: (n) => n.sua.size * n.he },
  // đếm số môn đã đủ câu; 'tienDo' ghi rõ từng môn được bao nhiêu
  { id: 'mon', ten: `Đúng ${GEM.mon} câu mỗi môn: HSK, BC, IELTS`, can: 3, gem: GEM.phu, dem: (n) => Object.values(n.mon).filter((s) => s.size * n.he >= GEM.mon).length, tienDo: (n) => ['HSK', 'BC', 'IELTS'].map((m) => `${m} ${Math.min(GEM.mon, n ? n.mon[m].size * n.he : 0)}/${GEM.mon}`).join(' · ') },
];

// Mọi mốc đã đạt kể từ ngày 'tu': [{ ly, gem }], 'ly' là mã riêng của mốc
export function gemDat(rows, tu = NGAY_DAU) {
  const out = [];
  // mốc đạt vào ngày sale thì Gem gấp đôi
  const them = (ly, gem, d) => out.push({ ly, gem: gem * (ngaySale(d) ? 2 : 1) });
  const chang = new Map(); // bài chặng đã đỗ -> ngày đỗ đầu tiên
  const de = new Map(); // đề cuối cấp đã đỗ -> ngày đỗ đầu tiên
  for (const r of rows) {
    const d = day(r.at);
    if (r.kind === 'thi') {
      if (r.ok && r.deck && !(de.get(r.deck) <= d)) de.set(r.deck, d);
    } else if (r.kind === 'kiemtra' && r.ok && r.sec === 'kt' && d >= tu) { if (!(chang.get(r.deck) <= d)) chang.set(r.deck, d); }
  }
  let lien = 0;
  let truoc = '';
  for (const [d, n] of theoNgay(rows)) {
    if (d < tu) continue;
    const homTruoc = day(new Date(+d.slice(0, 4), +d.slice(4, 6) - 1, +d.slice(6) - 1, 12).getTime());
    lien = truoc === homTruoc ? lien + 1 : 1;
    truoc = d;
    for (const v of NHIEM_VU) {
      if (v.lap) for (let k = 1; k <= Math.floor(v.dem(n) / v.can); k++) them(`${v.id}:${d}:${k}`, v.gem, d);
      else if (v.dem(n) >= v.can) them(`${v.id}:${d}`, v.gem, d);
    }
    if (lien % 7 === 0) them(`chuoi:${d}`, GEM.chuoi, d);
  }
  for (const r of rows) if (laDeKhoa(r)) them(`de-lan:${r.deck}:${r.at}`, DE_KHOA.gem * heSoDe(r), day(r.at));
  for (const [deck, d] of chang) them(`chang:${deck}`, GEM.chang, d);
  for (const [ma, so] of Object.entries(SO_DE)) {
    const cap = capOf(ma);
    if (laThem(cap)) continue; // bài luyện thêm không có thưởng hoàn thành
    const ngayDo = Array.from({ length: so }, (_, i) => de.get(resultDeck(cap, i + 1)));
    // đỗ hết đề, và đề cuối cùng đỗ từ ngày bắt đầu trở đi
    if (ngayDo.every(Boolean) && ngayDo.sort()[so - 1] >= tu) them(`${laHsk(cap) ? 'hsk' : 'de'}:${cap}`, GEM.cap, ngayDo[so - 1]);
  }
  return out;
}

// ghi các mốc mới vào sổ, trả số Gem vừa được thêm
export const thuongGem = () => inTurn(async () => {
  const daCo = new Set((await all('xu')).filter((r) => r.type === 'gem').map((r) => r.ly));
  let them = 0;
  for (const m of gemDat(await all('luot'))) {
    if (daCo.has(m.ly)) continue;
    await add('xu', { type: 'gem', xu: 0, gem: m.gem, ly: m.ly, at: Date.now() });
    them += m.gem;
  }
  return them;
});
