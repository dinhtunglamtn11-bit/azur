// Thống kê và sao lưu.
import { day } from './xu.js';

const tally = (rows, key) => {
  const map = new Map();
  for (const r of rows) {
    const k = key(r);
    if (k === undefined) continue;
    const t = map.get(k) || { n: 0, ok: 0 };
    t.n += 1;
    if (r.ok) t.ok += 1;
    map.set(k, t);
  }
  return map;
};

export function stats(all, now = Date.now(), tu = '') {
  const rows = all.filter((r) => r.kind !== 'kiemtra' && r.kind !== 'thi');
  const byDay = tally(rows, (r) => day(r.at));
  const back = (i) => { const d = new Date(now); d.setDate(d.getDate() - i); return day(d.getTime()); };
  let streak = 0;
  const co = (d) => d >= tu && byDay.has(d);
  // hôm nay chưa học thì chuỗi tính tới hôm qua
  for (let i = co(back(0)) ? 0 : 1; co(back(i)); i++) streak += 1;
  return {
    n: rows.length,
    ok: rows.filter((r) => r.ok).length,
    days: [...byDay.keys()].filter((d) => d >= tu).length,
    streak,
    recent: Array.from({ length: 14 }, (_, i) => ({ date: back(13 - i), ...(byDay.get(back(13 - i)) || { n: 0, ok: 0 }) })),
    byKind: tally(rows, (r) => r.kind),
    byDeck: tally(rows, (r) => r.deck),
    exams: all.filter((r) => r.kind === 'thi'),
  };
}

export const backup = (luot, xu, caidat, now = Date.now(), so = []) => ({ app: 'OCASO', ban: 1, luc: now, luot, xu, caidat, so });

// Đọc file sao lưu; sai dạng thì trả null, không nạp nửa vời.
export function readBackup(text) {
  try {
    const d = JSON.parse(text);
    const rows = (list, check) => Array.isArray(list) && list.every((r) => r && typeof r === 'object' && check(r));
    if (!['OCASO', 'AZUR'].includes(d.app) || d.ban !== 1) return null;
    if (!rows(d.luot, (r) => typeof r.qid === 'string' && Number.isFinite(r.at))) return null;
    if (!rows(d.xu, (r) => Number.isInteger(r.xu) && ['thuong', 'chuyen', 'hoan', 'quay', 'ban', 'doi', 'thuongbo', 'gem'].includes(r.type))) return null;
    if (d.so && !rows(d.so, (r) => typeof r.key === 'string')) return null;
    return d;
  } catch { return null; }
}
