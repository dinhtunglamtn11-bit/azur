// Gộp việc học của hai máy. Mỗi dòng dữ liệu là một "việc đã xảy ra" có mã riêng;
// đồng bộ chỉ là gộp hai tập mã: không máy nào ghi đè máy nào.
import { day } from './xu.js';
import { QUA_MOI, HAN_TANG_BU, XU } from './cauhinh.js';
import { totHon } from './santien.js';

export function keyOf(type, row) {
  if (type === 'luot') return `l:${row.at}:${row.qid}:${row.kind}`;
  if (type === 'so') return `s:${row.key}:${row.at}`;
  if (type === 'xoa') return `x:${row.key}:${row.at}`;
  if (type === 'xem') return `v:${row}`;
  if (type === 'sao') return `st:${row.k}:${row.m}`; // sao chiến dịch: gộp bằng cách cộng các sao
  if (type === 'bodau') return `bd:${row.i}:${row.at}:${JSON.stringify(row.d)}`; // bộ tự xây: bản sửa sau cùng thắng
  if (type === 'tt') return `tt:${row.k}:${row.v}`; // thành tích Thử thách: giữ số tốt hơn
  if (row.type === 'thuong') return `t:${lanThuong(row)}:${row.qid}:${row.xu}`;
  if (row.type === 'chuyen') return `c:${row.code}:${row.refunded ? 1 : 0}`;
  if (row.type === 'thuongbo') return `b:${row.chau}:${row.lan}`; // mỗi mốc chỉ thưởng một lần dù nhận trên hai máy
  if (row.type === 'gem') return `g:${row.ly}`;
  if (row.type === 'qua') return `q:${row.ly}`;
  if (row.type === 'thuongdau') return `d:${row.ly}`; // thưởng đấu bài: mỗi mã một lần
  return `${row.type === 'hoan' ? 'h' : row.type}:${row.at}`;
}

const lanThuong = (r) => (r.at >= XU.moc ? r.at : day(r.at));

// local: { luot, xu, so, xoa: { mã: lúc bỏ lưu }, xem: [ô đã mở], sao: {màn: bit}, bodau: [{ i, d, at }] } -> Map mã -> [loại, dòng]
export function facts({ luot, xu, so, xoa, xem, sao = {}, bodau = [], tt = {} }) {
  const out = new Map();
  const add = (type, row) => out.set(keyOf(type, row), [type, row]);
  for (const r of luot) add('luot', r);
  for (const { id, ...r } of xu) add('xu', r);
  for (const r of so) add('so', r);
  for (const [key, at] of Object.entries(xoa)) add('xoa', { key, at });
  for (const id of xem) add('xem', id);
  for (const [k, m] of Object.entries(sao)) add('sao', { k, m });
  for (const r of bodau) add('bodau', r);
  for (const [k, v] of Object.entries(tt)) add('tt', { k, v });
  return out;
}

// Mỗi lần trả lời đúng là một dòng thưởng riêng, nhận ra theo giờ ghi. Dòng cũ (trước XU.moc) mỗi câu một lần một ngày.
const coinKey = (r) => (r.type === 'thuong' ? `t:${lanThuong(r)}:${r.qid}` : r.type === 'chuyen' ? `c:${r.code}` : r.type === 'thuongbo' ? `b:${r.chau}:${r.lan}` : r.type === 'gem' ? `g:${r.ly}` : r.type === 'qua' ? `q:${r.ly}` : r.type === 'thuongdau' ? `d:${r.ly}` : `${r.type === 'hoan' ? 'h' : r.type}:${r.at}`);

// Máy này phải ghi thêm gì khi nhận các dòng từ máy khác.
export function plan(local, incoming) {
  const out = { luot: [], xuThem: [], xuSua: [], so: new Map(), soBo: new Set(), xoa: { ...local.xoa }, xem: [], sao: {}, bodau: new Map(), tt: {} };
  const tt = { ...local.tt };
  const sao = { ...local.sao };
  const bodau = new Map((local.bodau ?? []).map((r) => [r.i, r]));
  const moiHon = (a, b) => !b || a.at > b.at || (a.at === b.at && JSON.stringify(a.d) > JSON.stringify(b.d));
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
    else if (type === 'sao') {
      const m = (sao[row.k] || 0) | row.m;
      if (m !== (sao[row.k] || 0)) { sao[row.k] = m; out.sao[row.k] = m; }
    } else if (type === 'bodau' && moiHon(row, bodau.get(row.i))) { bodau.set(row.i, row); out.bodau.set(row.i, row); }
    else if (type === 'tt' && totHon(row.k, row.v, tt[row.k])) { tt[row.k] = row.v; out.tt[row.k] = row.v; }
  }
  return out;
}

// Quà người mới: chỉ khi tài khoản chưa từng có gì trên mạng và máy này chưa nhận.
export const quaMoi = (chuaCoGi, so, at = Date.now()) => (chuaCoGi && !so.some((r) => r.type === 'qua') ? { type: 'qua', ...QUA_MOI, ly: 'chaomung', at } : null);

// Tặng bù cho tài khoản đã học từ trước: phần còn thiếu so với quà người mới, mỗi tài khoản một lần.
export function quaBu(luot, so, at = Date.now()) {
  if (!luot.some((r) => r.at < HAN_TANG_BU) || so.some((r) => r.type === 'qua' && r.ly === 'chaomung-bu')) return null;
  const thieu = Object.fromEntries(Object.entries(QUA_MOI).map(([k, v]) => [k, Math.max(0, v - so.reduce((n, r) => n + (r.type === 'qua' ? r[k] || 0 : 0), 0))]));
  return Object.values(thieu).some(Boolean) ? { type: 'qua', ...thieu, ly: 'chaomung-bu', at } : null;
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
