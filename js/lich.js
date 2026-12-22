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

// Các ngày có học trước hôm nay, cũ trước.
export const studyDays = (rows, today) => [...new Set(rows.filter(study).map((r) => day(r.at)))].filter((d) => d < today).sort();

// Vị trí trong vòng 30 ngày: ngày 32 quay lại như ngày 2.
export const position = (n) => (n < 2 ? 1 : ((n - 2) % 30) + 2);

// 3 từ của ngày học thứ n.
export const wordsOfDay = (words, n) => words.slice((n - 1) * TU_MOI_NGAY, n * TU_MOI_NGAY);

const shuffle = (a, rand) => a.map((x) => [rand(), x]).sort((p, q) => p[0] - q[0]).map((p) => p[1]);

// saved: câu đã lưu; words: toàn bộ từ của ngày theo thứ tự. Trả { n, p, tests }.
export function planDay({ rows, saved = [], words = [], wordDays, today = day(), rand = Math.random }) {
  const days = studyDays(rows, today);
  // ngày nào đã phát 3 từ nào
  const given = (wordDays || days).filter((d) => d < today);
  const n = days.length + 1;
  const p = position(n);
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
  words.slice(0, given.length * TU_MOI_NGAY).forEach((w, i) => touch('kho', `tu-${w.word}`, given[Math.floor(i / TU_MOI_NGAY)], 0));
  const wrong = mastery(past);
  const weak = new Set([...wrong.filter((e) => !e.done), ...saved.filter((s) => !s.qid.startsWith('viet-'))].map((e) => keyOf(e.deck, e.qid)));
  for (const s of saved) if (weak.has(keyOf(s.deck, s.qid))) touch(s.deck, s.qid, '', 0);

  const used = new Set();
  const tests = [];
  for (const level of BAI) {
    if (n < 2 || !level.khi.includes(p)) continue;
    const inWindow = new Set(days.slice(-level.ngay));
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
    // từ vòng thứ hai: kèm vài câu sai nhiều nhất của trước đây
    if (n > 31 && level.ngay > 1) take([...wrong].sort((a, b) => b.wrong - a.wrong).map((e) => keyOf(e.deck, e.qid)), items.length + Math.ceil(level.cau / 10));
    take(shuffle([...seen.keys()].filter((k) => !weak.has(k) && recent(k)), rand), level.cau);
    take(weakList, level.cau);
    if (items.length) tests.push({ id: level.id, items });
  }
  return { n, p, tests };
}
