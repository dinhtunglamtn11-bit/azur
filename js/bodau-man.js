// '#/bobai/xay': xây bộ bài trộn tộc. Luật và chỗ lưu ở bodau.js.
import { BO } from './xubo.js';
import { QUAY_BO, tuiBo, soBan, canManhBo, thieuBoDau, tocThieu } from './bobai.js';
import { LOAI_XX, SO_LA, TOI_DA, SO_XX, SO_BO, LA_CHON, goc, tuongCua, dungDuoc, demLa, demXX, hopLe, boMau, boTrong, doiTuong, thieuXX, docBo, luuBo } from './bodau.js';
import { veO, hienTranh, moLa } from './bobai-man.js';
import { vePhuKien, TOC } from './dau/the-ve-phukien.js';
import { all } from './kho.js';
import { glyph } from './icons.js';
import { esc } from './md.js';

const MA_XX = { N: 'tunhien', H: 'mehoac', E: 'lenghi', I: 'aoanh', S: 'dongcam', T: 'thoigian' };
let oBo = 0; // bộ đang sửa (nhớ khi vẽ lại)
let loc = 'trung'; // tộc đang xem lá

const tao = (tag, cls, chu) => { const e = document.createElement(tag); if (cls) e.className = cls; if (chu !== undefined) e.textContent = chu; return e; };
const nut = (cls, chu, f) => { const b = tao('button', cls, chu); b.type = 'button'; b.addEventListener('click', f); return b; };

export async function xayScreen(ctx) {
  const tui = tuiBo(await all('xu'));
  const H = await import('./bobai-hinh.js');
  const html = `<header class="top"><a class="key" href="#/bobai" aria-label="Quay lại">${glyph('lui')}</a><h1>Xây bộ bài</h1><span class="key" style="visibility:hidden"></span></header>
    <div class="xay"></div>`;
  return { html, bind(box) { ve(box.querySelector('.xay'), H, tui, ctx); } };
}

function ve(goc0, H, tui, ctx) {
  const d = docBo()[oBo] ?? boTrong();
  const lai = () => ve(goc0, H, tui, ctx);
  const sua = (moi) => { luuBo(oBo, moi); lai(); };

  const tabs = tao('div', 'chips xay-bo');
  for (let i = 0; i < SO_BO; i++) {
    const x = docBo()[i];
    tabs.append(nut(`chip${i === oBo ? ' on' : ''}`, `Bộ ${i + 1}${hopLe(x) ? ' ✓' : ''}`, () => { oBo = i; lai(); }));
  }

  // tướng và xúc xắc
  const dau = tao('section', 'card');
  const tuong = tao('div', 'chips xay-tuong');
  for (const b of BO) {
    const c = nut(`chip${b.id === d.tuong ? ' on' : ''}`, TOC[b.id], () => sua(doiTuong(d, b.id)));
    tuong.append(c);
  }
  dau.append(tao('h2', '', `Tướng: ${tuongCua(d.tuong).ten}`), tuong, tao('h2', '', `Xúc xắc ${demXX(d)}/${SO_XX}`));
  const xx = tao('div', 'xay-xx');
  for (const [k, ten] of Object.entries(LOAI_XX)) {
    const o = tao('div');
    const tru = nut('chip', '−', () => sua({ ...d, xx: { ...d.xx, [k]: d.xx[k] - 1 } }));
    const cong = nut('chip', '+', () => sua({ ...d, xx: { ...d.xx, [k]: (d.xx[k] || 0) + 1 } }));
    tru.disabled = !d.xx[k]; cong.disabled = demXX(d) >= SO_XX;
    tru.setAttribute('aria-label', `Bớt xúc xắc ${ten}`); cong.setAttribute('aria-label', `Thêm xúc xắc ${ten}`);
    const hang = tao('span'); hang.append(tru, tao('b', '', String(d.xx[k] || 0)), cong);
    o.append(vePhuKien(`xx-${MA_XX[k]}-lop`), tao('small', '', ten), hang);
    xx.append(o);
  }
  dau.append(xx);
  const hong = thieuXX(d);
  if (hong.length && demXX(d)) dau.append(tao('p', 'hint xay-bao', `Chưa có xúc xắc phù hợp cho: ${hong.map((x) => `${x.ten} (${x.mau})`).join('; ')}.`));

  // tổng số lá và các nút
  const n = demLa(d);
  const tong = tao('section', 'card');
  const thieu = n ? thieuBoDau(d, tui) : 0;
  tong.append(tao('h2', '', `Bộ bài ${n}/${SO_LA} lá`));
  if (thieu) tong.append(tao('p', 'hint', `Còn thiếu ${thieu} loại lá thật: vào sàn đấu phải thuê từng tộc còn thiếu (${tocThieu(d, tui).map((x) => BO.find((b) => b.id === x.bo).ten).join(', ')}; mỗi tộc ${QUAY_BO.thue} xu của tộc đó), thắng không được thưởng Xu AVION.`));
  const viec = tao('div', 'chips');
  // hai nút ghi đè bộ đang có: chạm lần nữa mới làm
  const chac = (chu, f) => {
    const b = nut('chip', chu, () => {
      if (!n || b.dataset.chac) f(); else { b.dataset.chac = '1'; b.textContent = 'Chạm lần nữa để thay'; }
    });
    return b;
  };
  viec.append(chac(`Dùng bộ mẫu ${TOC[d.tuong]}`, () => sua(boMau(d.tuong))), chac('Xoá hết', () => sua(boTrong(d.tuong))));
  tong.append(viec);
  if (hopLe(d)) {
    const a = tao('a', 'big bm-dau', '⚔ Vào sàn đấu'); a.href = `san.html#rieng${oBo}`;
    tong.append(a);
  } else tong.append(tao('p', 'hint', `Đủ ${SO_LA} lá và ${SO_XX} xúc xắc thì đấu được.`));

  // lá để chọn, lọc theo tộc
  const kho = tao('section', 'card');
  const toc = tao('div', 'chips xay-loc');
  for (const b of BO) {
    const so = Object.entries(d.la).reduce((a, [k, v]) => a + (LA_CHON.find((x) => goc(x) === k)?.bo === b.id ? v : 0), 0);
    toc.append(nut(`chip${b.id === loc ? ' on' : ''}`, so ? `${TOC[b.id]} ${so}` : TOC[b.id], () => { loc = b.id; lai(); }));
  }
  const luoi = tao('ul', 'la-luoi');
  for (const la of LA_CHON.filter((x) => x.bo === loc).sort((a, b) => b.sao - a.sao)) {
    const k = goc(la);
    const co = d.la[k] || 0;
    const li = tao('li', co ? 'co' : '');
    const xem = nut('xay-la', undefined, () => moLa(H, la, tui, () => ctx.redraw()));
    const cv = tao('canvas');
    xem.append(cv, tao('b', '', la.ten));
    veO(cv, H.veTruoc(la), canManhBo(la), hienTranh(la, tui));
    xem.insertAdjacentHTML('beforeend', `<small>${esc('★'.repeat(la.sao))}</small><small>có ${soBan(la, tui)} bản</small>`);
    const hang = tao('span', 'xay-so');
    const tru = nut('chip', '−', () => { const moi = { ...d.la, [k]: co - 1 }; if (!moi[k]) delete moi[k]; sua({ ...d, la: moi }); });
    const cong = nut('chip', '+', () => sua({ ...d, la: { ...d.la, [k]: co + 1 } }));
    tru.disabled = !co; cong.disabled = co >= TOI_DA || n >= SO_LA || !dungDuoc(la, d.tuong);
    tru.setAttribute('aria-label', `Bớt ${la.ten}`); cong.setAttribute('aria-label', `Thêm ${la.ten}`);
    hang.append(tru, tao('b', '', String(co)), cong);
    li.append(xem);
    if (!dungDuoc(la, d.tuong)) li.append(tao('small', 'xay-bao', `Chỉ đi với tướng ${TOC[la.bo]}`));
    else if (co > soBan(la, tui)) li.append(tao('small', 'xay-bao', 'thiếu'));
    li.append(hang); // hàng − số + luôn nằm đáy ô nên các ô thẳng nhau
    luoi.append(li);
  }
  kho.append(toc, luoi);

  goc0.replaceChildren(tabs, dau, tong, kho);
}
