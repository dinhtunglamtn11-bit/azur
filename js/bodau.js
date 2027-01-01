// Bộ bài tự xây cho sàn đấu Thiên Cơ: 1 tướng, 30 lá trộn từ 7 tộc (mỗi loại tối đa 3), 10 xúc xắc. Lưu trên máy, tối đa 3 bộ.
import { LA } from './bobai-ds.js';
import { LA as LUAT, GOI, XX_BO } from './dau/luat.js';
import { ghiBo } from './santien.js';

export const SO_LA = 30;
export const TOI_DA = 3;
export const SO_XX = 10;
export const SO_BO = 3;
export const LOAI_XX = { N: 'Tự Nhiên', H: 'Mê Hoặc', E: 'Lễ Nghi', I: 'Ảo Ảnh', S: 'Đồng Cảm', T: 'Thời Gian' };
export const goc = (la) => la.id.slice(la.bo.length + 1);
const theoTen = new Map(LA.map((la) => [goc(la), la]));
export const timLa = (ten) => theoTen.get(ten);
// lá bỏ vào bộ được: trừ tướng và linh thú (linh thú tự đi theo lá gọi nó)
export const LA_CHON = LA.filter((la) => LUAT[goc(la)]);
export const tuongCua = (bo) => LA.find((la) => la.bo === bo && la.loai === 'Tướng');
export const riengCua = (la) => (/lá riêng/.test(la.loai) ? la.bo : null);
export const dungDuoc = (la, tuong) => !riengCua(la) || riengCua(la) === tuong;
// giá năng lực của bảy tướng (khớp bảng TUONG trong dau/luat.js)
const GIA_TUONG = { trung: '', anh: '2b', nhat: 'Nc', han: '', phap: 'Hc', nghe: '1b', viet: 'Sc' };

export const demLa = (d) => Object.values(d.la).reduce((a, b) => a + b, 0);
export const demXX = (d) => Object.values(d.xx).reduce((a, b) => a + b, 0);
export const hopLe = (d) => !!d && demLa(d) === SO_LA && demXX(d) === SO_XX
  && Object.entries(d.la).every(([k, n]) => timLa(k) && LUAT[k] && n <= TOI_DA && dungDuoc(timLa(k), d.tuong));

export function boMau(tuong) {
  const la = Object.fromEntries(LA_CHON.filter((x) => x.bo === tuong).map((x) => [goc(x), TOI_DA]));
  const [a, b] = XX_BO[tuong];
  return { tuong, la, xx: { N: 0, H: 0, E: 0, I: 0, S: 0, T: 0, [a]: 5, [b]: 5 } };
}
export const boTrong = (tuong = 'trung') => ({ tuong, la: {}, xx: { N: 0, H: 0, E: 0, I: 0, S: 0, T: 0 } });

// đổi tướng thì lá riêng của tướng cũ ra khỏi bộ
export function doiTuong(d, tuong) {
  return { ...d, tuong, la: Object.fromEntries(Object.entries(d.la).filter(([k]) => dungDuoc(timLa(k), tuong))) };
}

export const xauXX = (d) => Object.keys(LOAI_XX).map((k) => k.repeat(d.xx[k] || 0)).join('');

// các giá có đòi màu mà trong 10 xúc xắc không có: [{ ten, mau }]
export function thieuXX(d) {
  const co = (nhom) => !/^[NHEIST]/.test(nhom) || nhom.split('|').some((o) => d.xx[o[0]] > 0);
  const hong = (gia) => String(gia || '').split(' ').filter((n) => n && !co(n));
  const ra = [];
  const xet = (ten, ...gia) => {
    const mau = [...new Set(gia.flatMap(hong).map((n) => n.split('|').map((o) => LOAI_XX[o[0]] ?? o[0]).join(' hoặc ')))];
    if (mau.length) ra.push({ ten, mau: mau.join(', ') });
  };
  for (const k of Object.keys(d.la)) xet(timLa(k).ten, LUAT[k].g, LUAT[k].kg);
  xet(tuongCua(d.tuong).ten, GIA_TUONG[d.tuong]);
  return ra;
}

// các lá cần sở hữu để đấu bằng bộ này: [{ la, can }] (tướng 1, mỗi lá theo số bản, linh thú đi kèm 1)
export function laCan(d) {
  const ra = [{ la: tuongCua(d.tuong), can: 1 }];
  for (const [k, n] of Object.entries(d.la)) ra.push({ la: timLa(k), can: n });
  for (const k of new Set(Object.keys(d.la).map((x) => GOI[x]).filter(Boolean))) ra.push({ la: timLa(k), can: 1 });
  return ra.filter((x) => x.la && x.can > 0);
}

const KHOA = 'san.bodau';
export function docBo() {
  let ds;
  try { ds = JSON.parse(localStorage.getItem(KHOA)); } catch { ds = null; }
  return Array.from({ length: SO_BO }, (_, i) => (ds?.[i]?.la && ds[i].xx && tuongCua(ds[i].tuong) ? ds[i] : null));
}
export function luuBo(i, d) {
  const ds = docBo();
  if (JSON.stringify(ds[i]) === JSON.stringify(d)) return;
  ghiBo(i, d);
  globalThis.dispatchEvent?.(new Event('ocaso-doi')); // báo đồng bộ
}
