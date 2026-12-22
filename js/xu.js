// Ví xu và mã chuyển xu sang AVION.
import { XU } from './cauhinh.js';
import { fnv1a } from './docfile.js';
import { all, add, put } from './kho.js';

// nhớ ngày vừa tính: duyệt vài vạn dòng liền nhau thì hầu hết cùng ngày
let from = 0;
let to = 0;
let last = '';
export const day = (at = Date.now()) => {
  if (at >= from && at < to) return last;
  const d = new Date(at);
  from = new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime();
  to = new Date(d.getFullYear(), d.getMonth(), d.getDate() + 1).getTime();
  last = `${d.getFullYear()}${String(d.getMonth() + 1).padStart(2, '0')}${String(d.getDate()).padStart(2, '0')}`;
  return last;
};
const checkOf = (xu, date, nonce) => fnv1a(`${xu}.${date}.${nonce}.AVION-bridge`).toString(36);
export const makeCode = (xu, date, nonce) => `CK1.${xu}.${date}.${nonce}.${checkOf(xu, date, nonce)}`;

// Trả { xu, date, nonce } nếu mã đúng định dạng và đúng số kiểm tra, ngược lại null.
export function readCode(code) {
  const m = String(code).trim().match(/^CK1\.([1-9]\d*)\.(\d{8})\.([a-z0-9]{6})\.([a-z0-9]+)$/);
  return m && checkOf(m[1], m[2], m[3]) === m[4] ? { xu: Number(m[1]), date: m[2], nonce: m[3] } : null;
}

export function newNonce(used = new Set()) {
  const chars = 'abcdefghijklmnopqrstuvwxyz0123456789';
  for (;;) {
    const n = [...crypto.getRandomValues(new Uint8Array(6))].map((b) => chars[b % 36]).join('');
    if (!used.has(n)) return n;
  }
}

// Số xu cho một lượt đúng (0 là không được). Không giới hạn theo ngày.
export function rewardFor(row, rand = Math.random) {
  // tập viết tự chốt nên không tính xu
  if (!row.ok || row.self || ['viet', 'kiemtra', 'thi'].includes(row.kind)) return 0;
  if (rand() >= XU.xacSuat) return 0;
  const base = XU.it + Math.floor(rand() * (XU.nhieu - XU.it + 1));
  // bài ở sảnh mang sẵn hệ số theo số sao
  const times = row.he || (row.exam ? XU.heSoThi : ['fill', 'order', 'match'].includes(row.kind) ? XU.heSoKho : 1);
  return base * times;
}

export const balance = (ledger) => ledger.reduce((n, r) => n + r.xu, 0);

// các thao tác ghi sổ xếp hàng, không chạy chồng lên nhau
let queue = Promise.resolve();
const inTurn = (work) => {
  const next = queue.then(work);
  queue = next.catch(() => {});
  return next;
};

export const reward = (row) => inTurn(async () => {
  const today = day(row.at);
  const mine = (await all('xu')).filter((r) => r.type === 'thuong' && day(r.at) === today);
  // mỗi câu chỉ thưởng một lần một ngày
  if (mine.some((r) => r.qid === row.qid)) return 0;
  const xu = rewardFor(row);
  if (xu) await add('xu', { type: 'thuong', xu, qid: row.qid, at: row.at });
  return xu;
});

export const transfer = (amount) => inTurn(async () => {
  const ledger = await all('xu');
  if (!Number.isInteger(amount) || amount < 1 || amount > balance(ledger)) return null;
  const nonce = newNonce(new Set(ledger.filter((r) => r.code).map((r) => readCode(r.code)?.nonce)));
  const code = makeCode(amount, day(), nonce);
  await add('xu', { type: 'chuyen', xu: -amount, code, at: Date.now() });
  return code;
});

export const refund = (id) => inTurn(async () => {
  const row = (await all('xu')).find((r) => r.id === id);
  if (!row || row.type !== 'chuyen' || row.refunded) return false;
  await put('xu', { ...row, refunded: true });
  await add('xu', { type: 'hoan', xu: -row.xu, at: Date.now() });
  return true;
});
