// Ví xu và mã chuyển xu sang AVION.
import { XU, LAC_HONG } from './cauhinh.js';
import { boCua } from './xubo.js';
import { heSale, heX2, giaSale } from './sale.js';
import { fnv1a } from './docfile.js';
import { all, add, put } from './kho.js';
import { THE_GIA, rutThe, theTheo, canManh, giaBan, tuiManh, boChau, daVe, rutKyQuan, kyQuanDaCo } from './the.js';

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
  // dòng 'kiemtra', 'thi' chỉ ghi kết quả cả bài; từng câu trong bài đã được thưởng riêng
  if (!row.ok || ['kiemtra', 'thi'].includes(row.kind)) return 0;
  let du = rand() * 100;
  let base = 1;
  while (base < XU.tile.length && du >= XU.tile[base - 1]) du -= XU.tile[base++ - 1];
  // bài ở sảnh mang sẵn hệ số theo số sao
  const times = row.he || (row.exam ? XU.heSoThi : ['fill', 'order', 'match'].includes(row.kind) ? XU.heSoKho : 1);
  return base * times * heSale(row.at) * heX2(row.at);
}

// ba ví trong một sổ: 'xu' là Coin, 'gem' là Gem (cả hai chỉ để quay), 'av' bán thẻ mà có (chuyển sang AVION được)
export const balance = (ledger) => ledger.reduce((n, r) => n + r.xu, 0);
// mỗi mốc ('ly') chỉ tính một lần, phòng khi hai máy cùng ghi rồi đồng bộ
export const gemBalance = (ledger) => {
  const daTinh = new Set();
  return ledger.reduce((n, r) => {
    if (r.type === 'gem') { if (daTinh.has(r.ly)) return n; daTinh.add(r.ly); }
    return n + (r.gem || 0);
  }, 0);
};
export const vi = { coin: balance, gem: gemBalance };
export const avBalance = (ledger) => ledger.reduce((n, r) => n + (r.av || 0), 0);

// các thao tác ghi sổ xếp hàng, không chạy chồng lên nhau
let queue = Promise.resolve();
export const inTurn = (work) => {
  const next = queue.then(work);
  queue = next.catch(() => {});
  return next;
};

export const reward = (row) => inTurn(async () => {
  const xu = rewardFor(row);
  const bo = boCua(row.deck, row.ng);
  // câu ôn đúng được thêm xu Lạc Hồng ('lh'), mỗi câu một lần trong ngày để làm đi làm lại không cày được
  const lh = xu && row.on && !(await all('xu')).some((r) => r.lh && r.qid === row.qid && day(r.at) === day(row.at))
    ? Math.round(xu / (row.he || 1)) * LAC_HONG.xu : 0;
  if (xu) await add('xu', { type: 'thuong', xu, qid: row.qid, at: row.at, ...(bo ? { bo } : {}), ...(lh ? { lh } : {}) });
  return xu;
});

export const transfer = (amount) => inTurn(async () => {
  const ledger = await all('xu');
  if (!Number.isInteger(amount) || amount < 1 || amount > avBalance(ledger)) return null;
  const nonce = newNonce(new Set(ledger.filter((r) => r.code).map((r) => readCode(r.code)?.nonce)));
  const code = makeCode(amount, day(), nonce);
  await add('xu', { type: 'chuyen', xu: 0, av: -amount, code, at: Date.now() });
  return code;
});

export const refund = (id) => inTurn(async () => {
  const row = (await all('xu')).find((r) => r.id === id);
  if (!row || row.type !== 'chuyen' || row.refunded) return false;
  await put('xu', { ...row, refunded: true });
  // mã tạo từ trước khi có thẻ đã trừ vào 'xu' nên hoàn đúng vào ví đó
  await add('xu', { type: 'hoan', xu: -row.xu, ...(row.av ? { av: -row.av } : {}), at: Date.now() });
  return true;
});

// loai: 'coin' hoặc 'gem'. Trả 3 mã thẻ vừa quay, hoặc null khi không đủ tiền.
// Khai Ấn trúng thẻ 6 sao thì thẻ chiếm một thư: còn 2 mảnh và có .kyQuan; thẻ và Xu AVION ghi chung một dòng sổ.
export const quayThe = (loai, rand = Math.random) => inTurn(async () => {
  const gia = giaSale(THE_GIA.quay[loai].gia);
  const so = await all('xu');
  if (vi[loai](so) < gia) return null;
  const manh = [];
  for (let i = 0; i < 3; i++) {
    const the = rutThe(loai, rand);
    if (!the) return null;
    manh.push(the.id);
  }
  const trung = loai === 'gem' ? rutKyQuan(kyQuanDaCo(so), rand) : null;
  const them = trung ? { kyQuan: trung.id, av: THE_GIA.kyQuan.av } : {};
  if (trung) manh.pop();
  await add('xu', { type: 'quay', ...(loai === 'gem' ? { xu: 0, gem: -gia } : { xu: -gia }), manh, ...them, at: Date.now() });
  if (trung) manh.kyQuan = trung.id;
  return manh;
});

export const banThe = (id) => inTurn(async () => {
  const the = theTheo(id);
  if (!the || (tuiManh(await all('xu'))[id] || 0) < canManh(the)) return false;
  await add('xu', { type: 'ban', xu: 0, av: giaBan(the), the: id, at: Date.now() });
  return true;
});

// 3 mảnh dư đổi lấy 1 mảnh của thẻ tự chọn
export const nhanBo = (chau) => inTurn(async () => {
  const { lan } = boChau(await all('xu'), chau);
  if (!lan) return 0;
  const av = THE_GIA.boChau[lan - 1];
  await add('xu', { type: 'thuongbo', xu: 0, av, chau, lan, at: Date.now() });
  return av;
});
