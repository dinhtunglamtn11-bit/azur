// Ngày sale: Coin, Gem, xu bộ, ngọc bộ kiếm trong ngày được gấp đôi, giá quay còn một nửa. Xu AVION không đổi.
// Mỗi năm: 1/1, 2/1, ba ngày Tết (mùng 1-3 âm lịch), và ngày 1 các tháng còn lại.
// Tháng có Tết (trừ tháng 1) thì không sale ngày 1.
import { day } from './xu.js';

export const BAT_DAU = '20270101';
// mùng 1 Tết theo lịch Việt Nam (tháng, ngày); năm chưa ghi thì chỉ sale theo ngày dương
export const TET = { 2027: '0206', 2028: '0126', 2029: '0213', 2030: '0202', 2031: '0123', 2032: '0211', 2033: '0131', 2034: '0219', 2035: '0208', 2036: '0128' };

// d: 'YYYYMMDD'
export function ngaySale(d) {
  if (!(d >= BAT_DAU)) return false;
  const nam = +d.slice(0, 4);
  const md = d.slice(4);
  if (md === '0101' || md === '0102') return true;
  const tet = TET[nam];
  if (tet) {
    for (let i = 0; i < 3; i++) {
      const x = new Date(nam, +tet.slice(0, 2) - 1, +tet.slice(2) + i, 12);
      if (x.getMonth() + 1 === +md.slice(0, 2) && x.getDate() === +md.slice(2)) return true;
    }
    if (md === `${tet.slice(0, 2)}01` && tet.slice(0, 2) !== '01') return false;
  }
  return md.slice(2) === '01';
}

export const dangSale = (at = Date.now()) => ngaySale(day(at));
// hệ số thưởng của một lượt ghi lúc 'at'; không ghi giờ thì không nhân
export const heSale = (at) => (at && dangSale(at) ? 2 : 1);
export const giaSale = (gia, at = Date.now()) => (dangSale(at) ? Math.ceil(gia / 2) : gia);
// Ngày X2: ngày 15 hằng tháng, mỗi câu đúng tính là 2 câu (Coin gấp đôi, nhiệm vụ chỉ cần một nửa). Giá quay giữ nguyên.
// Trùng ngày sale (15/2/2029 là mùng 3 Tết) thì chỉ tính sale.
export const ngayX2 = (d) => d >= '20270115' && d.slice(6) === '15' && !ngaySale(d);
export const heX2 = (at) => (at && ngayX2(day(at)) ? 2 : 1);
export const dongNgay = () => dongSale() || (ngayX2(day(Date.now())) ? '<p class="sale-dong"><span class="sale x2">X2</span> Mỗi câu đúng tính là 2 câu</p>' : '');

// giá để hiện: ngày sale thì gạch giá cũ
export const giaHtml = (gia) => (dangSale() ? `<s>${gia}</s> ${giaSale(gia)}` : `${gia}`);
export const dongSale = () => (dangSale() ? '<p class="sale-dong"><span class="sale">SALE</span> Thưởng ×2 · giá quay còn một nửa</p>' : '');
