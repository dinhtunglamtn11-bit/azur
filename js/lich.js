// Lịch bài kiểm tra ở sảnh và cách chọn câu. Không đụng tới màn hình.
import { BAI, TYLE_YEU, NHO, TU_MOI_NGAY } from './cauhinh.js';
import { day } from './xu.js';

export const keyOf = (deck, qid) => `${deck}|${qid}`;
const study = (r) => r.kind !== 'kiemtra' && r.kind !== 'thi';

// Sổ câu sai: đúng NHO lần liên tiếp ở các ngày khác nhau mới coi là thuộc; sai thì đếm lại.
export function mastery(rows) {
  const map = new Map();
  for (const r of rows) {
    if (!study(r)) continue;
    const key = keyOf(r.deck, r.qid);
    let e = map.get(key);
    if (!r.ok) {
      if (!e) map.set(key, (e = { deck: r.deck, qid: r.qid, wrong: 0 }));
      Object.assign(e, { wrong: e.wrong + 1, streak: 0, right: '', done: false });
    } else if (e && !e.done && e.right !== day(r.at)) {
      e.right = day(r.at);
      e.streak += 1;
      e.done = e.streak >= NHO;
    }
    if (e) e.last = r.at;
  }
  return [...map.values()];
}

// Các ngày có học trước hôm nay, cũ trước; ngày trước mốc `tu` không đếm.
export const studyDays = (rows, today, tu = '') => [...new Set(rows.filter(study).map((r) => day(r.at)))].filter((d) => d >= tu && d < today).sort();

// 'YYYYMMDD' → số năm, tháng, ngày và ngày cuối của tháng đó.
export function monthOf(today) {
  const y = +today.slice(0, 4), m = +today.slice(4, 6), d = +today.slice(6);
  return { y, m, d, last: new Date(y, m, 0).getDate() };
}

// Các bài ra vào ngày d của một tháng có `last` ngày.
export const levelsOn = (d, last) => BAI.filter((b) => (b.cuoi ? d === last : b.khi.includes(d)));

// nhom: từ thuộc ngày học thứ mấy (theo file từ vựng, ngày 2 hoặc 3 từ). Không ghi thì cứ 3 từ một ngày.
export const nhomCua = (w, i) => w.nhom ?? Math.floor(i / TU_MOI_NGAY) + 1;
export const wordsOfDay = (words, n) => words.filter((w, i) => nhomCua(w, i) === n);

// Hết từ trong file thì phát tiếp từ dự phòng (bỏ từ đã có), 3 từ một ngày.
export function noiTiep(dau, them) {
  const co = new Set(dau.map((w) => w.word));
  const cuoi = dau.length ? nhomCua(dau[dau.length - 1], dau.length - 1) : 0;
  return [...dau, ...them.filter((w) => !co.has(w.word)).map((w, i) => ({ ...w, nhom: cuoi + Math.floor(i / TU_MOI_NGAY) + 1 }))];
}

const shuffle = (a, rand) => a.map((x) => [rand(), x]).sort((p, q) => p[0] - q[0]).map((p) => p[1]);

// Bài nào ra hôm nay là theo ngày trên lịch. saved: câu đã lưu; words: toàn bộ từ của ngày theo thứ tự. Trả { n, tests }.
// n là số ngày đã học tính cả hôm nay: chưa học ngày nào thì chưa có bài.
export function planDay({ rows, saved = [], words = [], wordDays, today = day(), rand = Math.random, tu = '' }) {
  const days = studyDays(rows, today, tu);
  // ngày nào đã phát 3 từ nào
  const given = (wordDays || days).filter((d) => d >= tu && d < today);
  const n = days.length + 1;
  const { y, m, d, last } = monthOf(today);
  const past = rows.filter((r) => study(r) && day(r.at) < today && !r.qid.startsWith('viet-'));
  const seen = new Map(); // khóa -> { deck, qid, last, days }
  const touch = (deck, qid, d, at) => {
    const key = keyOf(deck, qid);
    const e = seen.get(key) || { deck, qid, last: 0, days: new Set() };
    if (d) e.days.add(d);
    e.last = Math.max(e.last, at);
    seen.set(key, e);
  };
  for (const r of past) touch(r.deck, r.qid, day(r.at), r.at);
  words.forEach((w, i) => { const g = nhomCua(w, i); if (g <= given.length) touch('kho', `tu-${w.word}`, given[g - 1], 0); });
  const wrong = mastery(past);
  const weak = new Set([...wrong.filter((e) => !e.done), ...saved.filter((s) => !s.qid.startsWith('viet-'))].map((e) => keyOf(e.deck, e.qid)));
  for (const s of saved) if (weak.has(keyOf(s.deck, s.qid))) touch(s.deck, s.qid, '', 0);

  const used = new Set();
  const tests = [];
  for (const level of BAI) {
    if (n < 2 || !levelsOn(d, last).includes(level)) continue;
    // bài cuối tháng gom từ mùng 1; bài khác lùi đúng số ngày trên lịch
    const span = level.cuoi ? d - 1 : level.ngay;
    const inWindow = new Set(Array.from({ length: span }, (_, i) => day(new Date(y, m - 1, d - i - 1, 12).getTime())));
    const memo = new Map();
    const recent = (key) => {
      let hit = memo.get(key);
      if (hit === undefined) {
        hit = false;
        for (const d of seen.get(key).days) if (inWindow.has(d)) { hit = true; break; }
        memo.set(key, hit);
      }
      return hit;
    };
    const items = [];
    const take = (keys, max) => {
      for (const key of keys) {
        if (items.length >= max) break;
        if (used.has(key)) continue;
        used.add(key);
        items.push({ deck: seen.get(key).deck, qid: seen.get(key).qid });
      }
    };
    // câu yếu trong khoảng ngày này trước, rồi tới câu lâu chưa gặp
    const weakList = [...weak].filter((k) => seen.has(k)).sort((a, b) => recent(b) - recent(a) || seen.get(a).last - seen.get(b).last);
    take(weakList, Math.round(level.cau * TYLE_YEU));
    // đã học từ tháng trước: kèm vài câu sai nhiều nhất của trước đây
    if (days[0] < `${today.slice(0, 6)}01` && level.ngay > 1) take([...wrong].sort((a, b) => b.wrong - a.wrong).map((e) => keyOf(e.deck, e.qid)), items.length + Math.ceil(level.cau / 10));
    take(shuffle([...seen.keys()].filter((k) => !weak.has(k) && recent(k)), rand), level.cau);
    take(weakList, level.cau);
    // nghỉ nhiều ngày thì khoảng này ít câu: lấy thêm câu cũ cho đủ
    take(shuffle([...seen.keys()].filter((k) => !weak.has(k)), rand), level.cau);
    if (items.length) tests.push({ id: level.id, items });
  }
  return { n, tests };
}

// Sức học một ngày cho lịch: số câu đã trả lời, tỉ lệ đúng, mức nước 0–4; chấm vàng khi đúng từ 90% (ít nhất 10 câu).
export function dayPower(list) {
  const n = list.length;
  const pct = n ? Math.round((list.filter((r) => r.ok).length / n) * 100) : 0;
  const muc = !n ? 0 : n < 20 ? 1 : n < 50 ? 2 : n < 100 ? 3 : 4;
  return { n, pct, muc, vang: n >= 10 && pct >= 90 };
}
