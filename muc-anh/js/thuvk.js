// Bản thử: đổi sang bất kỳ vũ khí nào ngay giữa trận (Tạm dừng → Thử vũ khí).
// Chỉ nhớ trong lúc mở trang, không ghi vào tiến trình. Bỏ file này khỏi index.html là hết.
(() => {
'use strict';
const IK = window.IK, UI = IK.UI, { el, p, nut, hang } = UI.cong;
const MAU = { can: 'Đánh gần', xa: 'Đánh xa', dong: 'Cơ động', phap: 'Pháp thuật' };
document.head.append(el('style', '', '.thuVk{display:grid;grid-template-columns:repeat(4,1fr);gap:5px;margin:4px 0 8px}#bang .thuVk button{font-size:11px;padding:6px 3px;min-height:34px}#bang .thuVk button.dang{outline:2px solid #ffd877}'));

const chon = (id) => {
  IK.vkThu = id;
  IK.Player.apVk();
  UI.dong();
  const P = IK.G?.P || window.thu.G.P;
  if (P) IK.chu(P.x, P.y - 46, id ? IK.vk(id).ten : 'Về vũ khí của bạn', '#ffd877', 11);
};

UI.MAN.thuVk = () => {
  const dang = window.thu.G.P?.vk.id;
  const cac = [...new Set(IK.VK.map((v) => v.he))];
  UI.MAN.thuVk.dat(cac.flatMap((he) => [
    el('h3', '', MAU[he] || he),
    el('div', 'thuVk', ...IK.VK.filter((v) => v.he === he).map((v) => { const b = nut(v.ten, () => chon(v.id)); b.title = v.mo; if (v.id === dang) b.classList.add('dang'); return b; })),
  ]));
};
UI.MAN.thuVk.dat = (noiDung) => UI.cong.dat('Thử vũ khí', [p('Chỉ để thử, không lưu. Chạm một món là đổi ngay.', 'nho mo giua'), ...noiDung, hang(nut('Về vũ khí của tôi', () => chon(null)))]);

const tamDung = UI.MAN.tamDung;
UI.MAN.tamDung = (ts) => {
  tamDung(ts);
  if (!IK.THU || IK.Game.canh !== 'tran') return;
  document.querySelector('#bang .than')?.prepend(hang(nut('Thử vũ khí', () => UI.mo('thuVk'))));
};
})();
