// Nạp sàn đấu (san.html): gom các mô-đun thành biến chung rồi chạy giaodien.js. Địa chỉ san.html#nhat chọn sẵn bộ Nhật.
import * as BUT from '../the-but.js';
import * as VE from './the-ve-trung.js';
import * as CH from './the-ve-chung.js';
import './the-ve-anh.js';
import './the-ve-nhat.js';
import './the-ve-han.js';
import './the-ve-phap.js';
import './the-ve-nghe.js';
import './the-ve-viet.js';
import './the-ve-them.js';
import * as TT_trung from './the-trung-thongtin.js';
import * as TT_anh from './the-anh-thongtin.js';
import * as TT_nhat from './the-nhat-thongtin.js';
import * as TT_han from './the-han-thongtin.js';
import * as TT_phap from './the-phap-thongtin.js';
import * as TT_nghe from './the-nghe-thongtin.js';
import * as TT_viet from './the-viet-thongtin.js';
import * as TT_them from './the-them-thongtin.js';
import * as THAP from './thap.js';
import * as CO from './theco-thongtin.js';
import * as PK from './the-ve-phukien.js';
import * as TR from './the-ve-tran.js';
import * as HU from './hieuung-thongtin.js';
import * as SAN from './the-ve-san.js';
import * as NUT from './the-ve-nut.js';
import * as HM from './the-ve-man.js';
import * as LU from './luat.js';
import * as MY from './may.js';
import * as MAN from './man-thongtin.js';
import * as TK from './tukhoa-thongtin.js';
import * as NTT from './nhac-thongtin.js';
import * as NH from './nhac.js';
import * as XU from './dongxu.js';
import { QUAY_BO, tuiBo, thieuLa, tocThieu, thieuBoDau, daThue, thueBo, nhanThuong } from '../bobai.js';
import { docBo, hopLe } from '../bodau.js';
import { BO, xuBo } from '../xubo.js';
import { all } from '../kho.js';
import { get, set } from '../caidat.js';

// Trước mỗi trận: thiếu lá của tộc nào thì phải thuê tộc đó (một lần một ngày). Chương 1 của chiến dịch miễn phí,
// thế cờ cũng vậy vì bàn đã bày sẵn, không dùng bài của mình.
// 2 người chung máy thì xét cả hai bộ.
let dangHoi = false;
async function cua(c, vao) {
  if (dangHoi) return;
  if (c.man?.[0] === 0 || c.co !== undefined || (c.man && MAN.CHUONG[c.man[0]].man[c.man[1]].theCo !== undefined)) { vao(); return; }
  dangHoi = true;
  try {
    const so = await all('xu');
    const tui = tuiBo(so);
    const mau = (bo) => [{ bo, n: thieuLa(bo, tui) }];
    const can = new Map();
    for (const { bo, n } of [...(c.rieng ? tocThieu(c.rieng, tui) : mau(c.ta)), ...(c.cheDo === 'hai' ? mau(c.dich) : [])]) {
      if (n && !daThue(so, bo)) can.set(bo, Math.max(n, can.get(bo) ?? 0));
    }
    if (can.size) hoiThue([...can], xuBo(so), () => cua(c, vao));
    dangHoi = false;
    if (!can.size) vao();
  } finally { dangHoi = false; }
}
// một hộp cho mọi tộc còn phải thuê: đủ xu cho tất cả mới bấm được, để không trả dở dang rồi vẫn không vào được trận
function hoiThue(can, xu, tiep) {
  const lop = document.getElementById('tam');
  const tao = (tag, cls, chu) => { const e = document.createElement(tag); e.className = cls; e.textContent = chu; return e; };
  const icon = (bo) => { const x = PK.vePhuKien(`xu-${bo}`); x.style.cssText = 'width:24px;height:24px;image-rendering:pixelated;vertical-align:middle;margin-right:6px'; return x; };
  const ten = (bo) => BO.find((b) => b.id === bo).ten;
  const du = can.every(([bo]) => xu[bo] >= QUAY_BO.thue);
  const ds = can.map(([bo, n]) => {
    const d = tao('p', 'chu', `${ten(bo)}: thiếu ${n} loại lá · ${QUAY_BO.thue} xu (bạn có ${xu[bo]})${xu[bo] < QUAY_BO.thue ? ' — chưa đủ' : ''}`);
    d.style.cssText = 'display:flex;flex-direction:row;align-items:center;gap:2px;justify-content:center';
    d.prepend(icon(bo));
    return d;
  });
  const thue = tao('button', 'nutchon chinh', can.length > 1 ? `Thuê cả ${can.length} tộc hôm nay` : `Thuê hôm nay · ${QUAY_BO.thue} xu`);
  const thoi = tao('button', 'nutchon', 'Để sau');
  thue.type = thoi.type = 'button';
  thue.disabled = !du;
  thoi.addEventListener('click', () => { lop.hidden = true; });
  thue.addEventListener('click', async () => {
    thue.disabled = true;
    for (const [bo] of can) if (!await thueBo(bo)) return;
    lop.hidden = true; tiep();
  });
  const nut = tao('div', 'hangchon', '');
  nut.append(thue, thoi);
  document.getElementById('tamHop').replaceChildren(
    tao('h2', '', 'Bộ bài còn thiếu lá'),
    ...ds,
    tao('p', 'chu', du ? 'Thuê đủ lá để đấu cả ngày hôm nay.' : 'Chưa đủ xu: học thêm để kiếm xu, hoặc chơi chương 1 miễn phí.'),
    nut);
  lop.hidden = false;
}
window.CUA = cua;

// thắng máy: trả về dòng chữ báo thưởng cho bảng kết quả
window.THUONG = async ({ ta, ...tran }) => {
  const { av, thieu } = await nhanThuong(ta, tran);
  if (thieu) return `Còn thiếu ${thieu} loại lá thật nên chưa được thưởng Xu AVION.`;
  return av ? `Thưởng +${av.toLocaleString('vi-VN')} Xu AVION` : '';
};

Object.assign(window, { BUT, VE, CH, TT_trung, TT_anh, TT_nhat, TT_han, TT_phap, TT_nghe, TT_viet, TT_them, THAP, CO, PK, TR, HU, SAN, NUT, HM, LU, MY, MAN, TK, NTT, NH, XU });
// các bộ tự xây đã đủ 30 lá và 10 xúc xắc: sàn đấu cho chọn cạnh bảy bộ mẫu
// Sàn đấu dùng chung phần âm thanh trong Cài đặt của app: một số 0–100 cho mỗi loại, 0 là tắt.
// 'nhac' là Nhạc nền + Độ to của nhạc; 'tieng' là Tiếng hiệu ứng + Mở thẻ, quay thẻ.
window.AMTHANH = {
  doc: (loai) => (loai === 'nhac' ? (get('nhac') === 'bat' ? +get('tonhac') : 0) : (get('sound') === 'bat' ? +get('tothe') : 0)),
  ghi(loai, v) {
    if (loai === 'nhac') { set('nhac', v > 0 ? 'bat' : 'tat'); if (v > 0) set('tonhac', String(v)); return; }
    set('tothe', String(v));
    if (v > 0) set('sound', 'bat');
  },
};
// tắt "Chuyển động" trong Cài đặt của app thì sàn đấu cũng bớt hiệu ứng, như chế độ giảm chuyển động của máy
document.documentElement.dataset.motion = get('motion');
window.BODAU = () => docBo().map((d, i) => (hopLe(d) ? { ma: `rieng${i}`, ten: `Bộ tự xây ${i + 1}`, d } : null)).filter(Boolean);
const bo = location.hash.slice(1);
if (['trung', 'anh', 'nhat', 'han', 'phap', 'nghe', 'viet', 'rieng0', 'rieng1', 'rieng2'].includes(bo)) {
  try { localStorage.setItem('san.ta', bo); } catch { /* dùng bộ mặc định */ }
}
const s = document.createElement('script');
s.src = 'js/dau/giaodien.js';
document.body.append(s);
