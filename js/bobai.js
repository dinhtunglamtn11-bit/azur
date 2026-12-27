// Luật quay thẻ của game đấu thẻ. Không đụng màn hình.
// Một lần quay ghi một dòng sổ 'quaybo'. Không dùng các trường xu, gem, manh để khỏi lẫn với Coin, Gem và Bảo Các.
import { LA } from './bobai-ds.js';
import { laCan } from './bodau.js';
import { all, add } from './kho.js';
import { inTurn, day } from './xu.js';
import { xuBo, ngocCon } from './xubo.js';
import { giaSale } from './sale.js';

export const QUAY_BO = {
  xu: { gia: 30, tile: [42, 34, 24, 0, 0] }, // tỉ lệ ra 1..5 sao (%)
  ngoc: { gia: 10, tile: [0, 0, 0, 70, 30] },
  phong: 9, chon: 6,
  manh: [4, 6, 8, 10, 12], // số mảnh để được lá 1..5 sao
  ban: [60, 150, 360, 900, 2400], // Xu AVION khi bán một bản thừa của lá 1..5 sao
  thue: 30, // xu bộ để thuê mọi lá còn thiếu của một bộ trong một ngày
};

export const canManhBo = (la) => QUAY_BO.manh[la.sao - 1];

// mảnh đang giữ của từng lá: quay được cộng vào, bán đi trừ ra
export function tuiBo(so) {
  const tui = {};
  for (const r of so) {
    if (r.type === 'quaybo') for (const id of r.manhBo) tui[id] = (tui[id] || 0) + 1;
    else if (r.type === 'banbo') tui[r.la] = (tui[r.la] || 0) - r.manhBan;
  }
  return tui;
}

// Đủ mảnh một lần là một bản. Lá trong bộ 30 lá cần giữ 3 bản; thủ lĩnh và linh thú chỉ cần 1. Bản thừa mới được bán.
export const giuBan = (la) => (/Tướng|triệu hồi/.test(la.loai) ? 1 : 3);
export const soBan = (la, tui) => Math.floor(Math.max(0, tui[la.id] || 0) / canManhBo(la));
export const banThua = (la, tui) => Math.max(0, soBan(la, tui) - giuBan(la));
export const thieuLa = (bo, tui) => LA.filter((la) => la.bo === bo && soBan(la, tui) < giuBan(la)).length;

// bán một bản thừa; trả số Xu AVION nhận được, 0 khi không còn bản thừa
export const banLa = (id) => inTurn(async () => {
  const la = LA.find((x) => x.id === id);
  if (!la || !banThua(la, tuiBo(await all('xu')))) return 0;
  const av = QUAY_BO.ban[la.sao - 1];
  await add('xu', { type: 'banbo', xu: 0, bo: la.bo, la: id, manhBan: canManhBo(la), av, at: Date.now() });
  return av;
});

// Thưởng Xu AVION khi thắng máy, chỉ khi có đủ lá thật của bộ đang dùng. Mỗi phần thưởng có mã riêng nên chỉ nhận một lần.
export const THUONG_DAU = { sao: 250, trum: 1500, ngay: 250, capNgay: 2 }; // capNgay 2 = bot cấp Khó

// man [chương, màn] và sao [3 cờ đạt] khi đánh chiến dịch; cap là cấp bot khi đấu tự do
export function phanThuong(so, { man, sao, trum, cap }, at = Date.now()) {
  const co = new Set(so.filter((r) => r.type === 'thuongdau').map((r) => r.ly));
  const ds = man
    ? [...sao.map((dat, i) => dat && { ly: `sao:${man[0]}-${man[1]}:${i}`, av: THUONG_DAU.sao }), trum && { ly: `trum:${man[0]}`, av: THUONG_DAU.trum }]
    : [cap >= THUONG_DAU.capNgay && { ly: `ngay:${day(at)}`, av: THUONG_DAU.ngay }];
  return ds.filter((p) => p && !co.has(p.ly));
}

// số loại lá còn thiếu để đấu bằng một bộ tự xây
export const thieuBoDau = (d, tui) => laCan(d).filter(({ la, can }) => soBan(la, tui) < can).length;

// bộ tự xây thiếu lá của tộc nào thì thuê tộc đó: [{ bo, n }], n là số loại lá thiếu của tộc ấy
export function tocThieu(d, tui) {
  const n = {};
  for (const { la, can } of laCan(d)) if (soBan(la, tui) < can) n[la.bo] = (n[la.bo] || 0) + 1;
  return Object.entries(n).map(([bo, so]) => ({ bo, n: so }));
}

// gọi khi thắng máy bằng bộ ta; trả { av, thieu }: thieu là số loại lá còn thiếu (thiếu thì không thưởng)
export const nhanThuong = (ta, tran) => inTurn(async () => {
  const so = await all('xu');
  const ds = phanThuong(so, tran);
  const thieu = !ds.length ? 0 : tran.rieng ? thieuBoDau(tran.rieng, tuiBo(so)) : thieuLa(ta, tuiBo(so));
  if (thieu) return { av: 0, thieu };
  for (const p of ds) await add('xu', { type: 'thuongdau', xu: 0, ...p, at: Date.now() });
  return { av: ds.reduce((n, p) => n + p.av, 0), thieu: 0 };
});

export const daThue = (so, bo, at = Date.now()) => so.some((r) => r.type === 'thuebo' && r.bo === bo && r.ngay === day(at));

// thuê lá thiếu cho hôm nay; đã thuê rồi thì không trừ lần nữa; không đủ xu trả false
export const thueBo = (bo, at = Date.now()) => inTurn(async () => {
  const so = await all('xu');
  if (daThue(so, bo, at)) return true;
  if (xuBo(so)[bo] < QUAY_BO.thue) return false;
  await add('xu', { type: 'thuebo', xu: 0, bo, tienXu: QUAY_BO.thue, ngay: day(at), at });
  return true;
});

export function rutLa(bo, loai, rand = Math.random) {
  const { tile } = QUAY_BO[loai];
  let x = rand() * tile.reduce((a, b) => a + b);
  const sao = tile.findIndex((t) => (x -= t) < 0) + 1;
  const ds = LA.filter((la) => la.bo === bo && la.sao === sao);
  return ds[Math.floor(rand() * ds.length)];
}

// Sáu mảnh vừa rút, cộng vào túi 'truoc': mỗi mảnh ghi đang có mấy, có vừa được lá mới hay đổi ra Xu AVION không
export function tinhManh(ds, truoc = {}) {
  const tui = { ...truoc };
  return ds.map((la) => {
    const co = (tui[la.id] = (tui[la.id] || 0) + 1);
    const du = co % canManhBo(la) === 0;
    return { la, co, moi: co === canManhBo(la), ban: du ? co / canManhBo(la) : 0 };
  });
}

export const viBo = (so, luot, bo) => ({ xu: xuBo(so)[bo], ngoc: ngocCon(so, luot)[bo] });

// loai: 'xu' hoặc 'ngoc'. Trả 6 mảnh vừa quay, hoặc null khi không đủ.
export const quayBo = (bo, loai, rand = Math.random) => inTurn(async () => {
  const gia = giaSale(QUAY_BO[loai].gia);
  const so = await all('xu');
  if (viBo(so, await all('luot'), bo)[loai] < gia) return null;
  const kq = tinhManh(Array.from({ length: QUAY_BO.chon }, () => rutLa(bo, loai, rand)), tuiBo(so));
  await add('xu', { type: 'quaybo', xu: 0, bo, ...(loai === 'xu' ? { tienXu: gia } : { tienNgoc: gia }), manhBo: kq.map((m) => m.la.id), at: Date.now() });
  return kq;
});
