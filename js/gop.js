// Gộp việc học của hai máy. Mỗi dòng dữ liệu là một "việc đã xảy ra" có mã riêng;
// đồng bộ chỉ là gộp hai tập mã: không máy nào ghi đè máy nào.
import { day } from './xu.js';

export function keyOf(type, row) {
  if (type === 'luot') return `l:${row.at}:${row.qid}:${row.kind}`;
  if (type === 'so') return `s:${row.key}:${row.at}`;
  if (type === 'xoa') return `x:${row.key}:${row.at}`;
  if (type === 'xem') return `v:${row}`;
  if (row.type === 'thuong') return `t:${day(row.at)}:${row.qid}:${row.xu}`;
  if (row.type === 'chuyen') return `c:${row.code}:${row.refunded ? 1 : 0}`;
  if (row.type === 'thuongbo') return `b:${row.chau}:${row.lan}`; // mỗi mốc chỉ thưởng một lần dù nhận trên hai máy
  if (row.type === 'gem') return `g:${row.ly}`;
  return `${row.type === 'hoan' ? 'h' : row.type}:${row.at}`;
}

// local: { luot, xu, so, xoa: { mã: lúc bỏ lưu }, xem: [ô đã mở] } -> Map mã -> [loại, dòng]
export function facts({ luot, xu, so, xoa, xem }) {
  const out = new Map();
  const add = (type, row) => out.set(keyOf(type, row), [type, row]);
  for (const r of luot) add('luot', r);
  for (const { id, ...r } of xu) add('xu', r);
  for (const r of so) add('so', r);
  for (const [key, at] of Object.entries(xoa)) add('xoa', { key, at });
  for (const id of xem) add('xem', id);
  return out;
}

// Một câu chỉ được thưởng một lần mỗi ngày, kể cả khi làm trên hai máy.
const coinKey = (r) => (r.type === 'thuong' ? `t:${day(r.at)}:${r.qid}` : r.type === 'chuyen' ? `c:${r.code}` : r.type === 'thuongbo' ? `b:${r.chau}:${r.lan}` : r.type === 'gem' ? `g:${r.ly}` : `${r.type === 'hoan' ? 'h' : r.type}:${r.at}`);

// Máy này phải ghi thêm gì khi nhận các dòng từ máy khác.
export function plan(local, incoming) {
  const out = { luot: [], xuThem: [], xuSua: [], so: new Map(), soBo: new Set(), xoa: { ...local.xoa }, xem: [] };
  const luot = new Set(local.luot.map((r) => keyOf('luot', r)));
  const coins = new Map(local.xu.map((r) => [coinKey(r), r]));
  const saved = new Map(local.so.map((r) => [r.key, r]));
  const seen = new Set(local.xem);
  for (const [type, row] of incoming) {
    if (type === 'luot') {
      const k = keyOf(type, row);
      if (!luot.has(k)) { luot.add(k); out.luot.push(row); }
    } else if (type === 'xu') {
      const k = coinKey(row);
      const mine = coins.get(k);
      if (!mine) { const fresh = { ...row }; coins.set(k, fresh); out.xuThem.push(fresh); }
      else if ((row.type === 'thuong' && row.xu > mine.xu) || (row.refunded && !mine.refunded)) {
        // dòng chưa ghi vào máy thì sửa thẳng, dòng đã có id thì ghi đè
        Object.assign(mine, row.type === 'thuong' ? { xu: row.xu } : { refunded: true });
        if (mine.id !== undefined && !out.xuSua.includes(mine)) out.xuSua.push(mine);
      }
    } else if (type === 'so') {
      if (row.at > (out.xoa[row.key] || 0) && !(saved.get(row.key)?.at >= row.at)) { saved.set(row.key, row); out.so.set(row.key, row); out.soBo.delete(row.key); }
    } else if (type === 'xoa') {
      if (row.at > (out.xoa[row.key] || 0)) out.xoa[row.key] = row.at;
      if (saved.has(row.key) && saved.get(row.key).at <= row.at) { saved.delete(row.key); out.so.delete(row.key); out.soBo.add(row.key); }
    } else if (type === 'xem' && !seen.has(row)) { seen.add(row); out.xem.push(row); }
  }
  return out;
}

// Cắt thành gói vừa một bản ghi trên mạng (giới hạn 1 MB).
export function packets(entries, limit = 200000) {
  const out = [];
  let part = [];
  let size = 0;
  for (const e of entries) {
    const n = JSON.stringify(e[1]).length;
    if (part.length && size + n > limit) { out.push(part); part = []; size = 0; }
    part.push(e);
    size += n;
  }
  if (part.length) out.push(part);
  return out;
}
