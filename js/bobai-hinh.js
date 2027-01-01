// Tranh lá bài của game đấu thẻ: mặt trước, mặt sau có chữ kĩ năng, banner mục quay.
// Nạp riêng khi mở màn một bộ để app khởi động không phải đọc cả đống nét vẽ.
import { veThe } from './the-but.js';
import { veMatSau as sauTrung, O_CHU } from './dau/the-ve-trung.js';
import { veMatSau as sauKhac, MAU_BO as MAU_KHUNG } from './dau/the-ve-chung.js';
import './dau/the-ve-anh.js';
import './dau/the-ve-nhat.js';
import './dau/the-ve-han.js';
import './dau/the-ve-phap.js';
import './dau/the-ve-nghe.js';
import './dau/the-ve-viet.js';
import { veBanner } from './dau/the-ve-banner.js';
import { TRUNG_BAY } from './dau/quay-thongtin.js';
import { vePhuKien } from './dau/the-ve-phukien.js';

// icon xu, ngọc, phong bì... của gói game, đổi thành ảnh để chèn vào chữ
const ANH = new Map();
export function icon(ma, ten = '') {
  if (!ANH.has(ma)) ANH.set(ma, vePhuKien(ma).toDataURL());
  return `<img class="bm-ic" src="${ANH.get(ma)}" alt="${ten}">`;
}

export const veTruoc = (la) => veThe(la.ten);
export const banner = (bo, loai) => veBanner(bo, loai, loai === 'xu' ? 'Khai Phong' : 'Khai Ấn', TRUNG_BAY[bo][loai]);

const the = (tag, cls, chu) => { const e = document.createElement(tag); if (cls) e.className = cls; if (chu !== undefined) e.textContent = chu; return e; };
// ô chữ đặt đè lên hình mặt sau, toạ độ tính theo lá 64x96
function o(ten, cls) {
  const { x, y, w, h } = O_CHU[ten];
  const e = the('div', `bm-o ${cls}`);
  e.style.cssText = `left:${x / 0.64}%;top:${y / 0.96}%;width:${w / 0.64}%;height:${h / 0.96}%`;
  return e;
}

export function matSau(la) {
  const coSo = la.cong !== null || la.mau !== null;
  const hop = the('div', `bm-sau bm-${la.bo}`);
  hop.style.setProperty('--vien', MAU_KHUNG[la.bo]?.trim || '#ffd978');
  hop.style.setProperty('--nen', MAU_KHUNG[la.bo]?.plate || '#5a1418');
  hop.append(la.bo === 'trung' ? sauTrung(la.sao, coSo) : sauKhac(la.bo, la.sao, coSo));
  const ten = o('ten', 'bm-ten');
  ten.append(the('b', '', la.ten), the('small', '', la.loai));
  const than = o('than', 'bm-than');
  than.append(the('b', '', la.kiNang), the('i', '', la.gia), the('span', '', la.moTa));
  const phu = [la.oSanDau && `Ô sân đấu ${la.oSanDau}`, la.oPhep && `Ô phép ${la.oPhep}`, la.hoiPhuc !== null && `Hồi phục ${la.hoiPhuc}`, `Tên gốc: ${la.goc}`].filter(Boolean);
  than.append(the('small', '', phu.join(' · ')));
  hop.append(ten, than);
  if (coSo) {
    for (const [khoa, so] of [['cong', la.cong], ['mau', la.mau]]) {
      const e = o(khoa, 'bm-so');
      e.textContent = so ?? '–';
      hop.append(e);
    }
  }
  return hop;
}
