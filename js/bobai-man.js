// Màn chọn tộc (bấm tộc là mở màn quay) và màn một bộ bài: lối vào sàn đấu, các lá đã gom. Màn quay ở bobai-quay.js, tranh ở bobai-hinh.js.
import { LAC_HONG } from './cauhinh.js';
import { LA } from './bobai-ds.js';
import { giaSale, dongSale } from './sale.js';
import { QUAY_BO, canManhBo, tuiBo, viBo, quayBo, giuBan, soBan, banThua, thieuLa, banLa, daThue } from './bobai.js';
import { BO } from './xubo.js';

import { all } from './kho.js';
import { glyph } from './icons.js';
import { beep } from './am.js';

import { esc } from './md.js';

const LUOI = { 4: [2, 2], 6: [2, 3], 8: [2, 4], 10: [2, 5], 12: [3, 4] };

// mặt trước: chưa đủ mảnh thì cả lá mờ xám có đường chia, mảnh đã có hiện màu; đủ mảnh mới hiện nguyên vẹn
// vẽ to gấp 4 để đường chia mảnh thật mảnh, không dày như một điểm ảnh của tranh
export function veO(canvas, hinh, can, co) {
  canvas.width = 256;
  canvas.height = 384;
  const g = canvas.getContext('2d');
  g.imageSmoothingEnabled = false;
  g.drawImage(hinh, 0, 0, 256, 384);
  if (co >= can) return;
  const anh = g.getImageData(0, 0, 256, 384);
  const d = anh.data;
  for (let i = 0; i < d.length; i += 4) d[i] = d[i + 1] = d[i + 2] = d[i] * 0.3 + d[i + 1] * 0.59 + d[i + 2] * 0.11;
  g.putImageData(anh, 0, 0);
  g.fillStyle = '#100a1873';
  g.fillRect(0, 0, 256, 384);
  const [cot, hang] = LUOI[can];
  const w = 64 / cot;
  const h = 96 / hang;
  g.strokeStyle = '#f3d9a488';
  g.lineWidth = 1.5;
  for (let i = 0; i < can; i++) {
    const x = (i % cot) * w;
    const y = (i / cot | 0) * h;
    if (i < co) g.drawImage(hinh, x, y, w, h, x * 4, y * 4, w * 4, h * 4);
    g.strokeRect(x * 4, y * 4, w * 4, h * 4);
  }
}

// đang có mấy bản, và bản kế tiếp đã gom được mấy mảnh
const dem = (la, tui) => {
  const ban = soBan(la, tui);
  const du = Math.max(0, tui[la.id] || 0) % canManhBo(la);
  const phan = ban >= giuBan(la) ? `✔ ${ban} bản` : `${ban}/${giuBan(la)} bản`;
  return du || !ban ? `${phan} · ${du}/${canManhBo(la)} mảnh` : phan;
};
// có ít nhất một bản thì hiện đủ tranh
export const hienTranh = (la, tui) => (soBan(la, tui) ? canManhBo(la) : Math.max(0, tui[la.id] || 0));

// xem một lá: bấm vào lá để lật sang mặt sau đọc kĩ năng; có bản thừa thì bán được
export function moLa(H, la, tui, veLai) {
  const can = canManhBo(la);
  let daBan = false;
  const box = document.createElement('div');
  box.className = 'the-xem bm-xem';
  box.setAttribute('role', 'dialog');
  box.setAttribute('aria-label', la.ten);
  box.innerHTML = `<div><button type="button" class="chip the-dong" aria-label="Đóng">✕</button>
    <button type="button" class="bm-the" aria-pressed="false" aria-label="Lật lá ${esc(la.ten)}"><span class="bm-lat"><span class="bm-truoc"><canvas width="64" height="96"></canvas></span></span></button>
    <p></p><button type="button" class="the-ban sang" data-ban></button></div>`;
  const veSo = (t) => {
    box.querySelector('p').textContent = `${dem(la, t)} · bấm vào lá để lật`;
    const nut = box.querySelector('[data-ban]');
    nut.hidden = !banThua(la, t);
    delete nut.dataset.sure;
    nut.innerHTML = `Bán 1 bản thừa +${QUAY_BO.ban[la.sao - 1]} ${H.icon('xu-avion', 'Xu AVION')}`;
    veO(box.querySelector('canvas'), H.veTruoc(la), can, hienTranh(la, t));
  };
  veSo(tui);
  box.querySelector('.bm-lat').append(H.matSau(la));
  document.body.append(box);
  const dong = () => { box.remove(); removeEventListener('hashchange', dong); removeEventListener('keydown', phim); if (daBan && location.hash.startsWith('#/bobai/')) veLai(); };
  const phim = (e) => { if (e.key === 'Escape') dong(); };
  const lat = box.querySelector('.bm-the');
  lat.addEventListener('click', () => lat.setAttribute('aria-pressed', String(lat.getAttribute('aria-pressed') !== 'true')));
  box.addEventListener('click', async (e) => {
    if (e.target === box || e.target.closest('.the-dong')) { dong(); return; }
    const nut = e.target.closest('[data-ban]');
    if (!nut) return;
    // bán là mất mảnh, hỏi lại một lần
    if (!nut.dataset.sure) { nut.dataset.sure = '1'; nut.textContent = 'Đồng ý'; return; }
    nut.disabled = true;
    if (await banLa(la.id)) { daBan = true; beep([988, 1319, 1568]); }
    veSo(tuiBo(await all('xu')));
    nut.disabled = false;
  });
  addEventListener('hashchange', dong);
  addEventListener('keydown', phim);
  lat.focus();
}

const sao = (n) => `<span class="la-sao" aria-label="${n} sao">${'★'.repeat(n)}</span>`;

// '#/bobai': tranh đài triệu hồi và 7 ô chọn tộc (nút Thiên Cơ ở sảnh)
async function chonBo(ctx) {
  const H = await import('./bobai-hinh.js');
  const { TONG, veCanh } = await import('./bobai-quay.js');
  const { vePhuKien, TOC } = await import('./dau/the-ve-phukien.js');
  const so = await all('xu');
  const luot = await all('luot');
  const o = (b) => {
    const vi = viBo(so, luot, b.id);
    const m = TONG[b.id];
    return `<button type="button" class="arcana-o" data-bo="${b.id}" style="--c:${m.edge};--n:${m.plate}"><span><b>${esc(TOC[b.id])}</b><small>Bộ ${esc(b.ten)}</small><small class="arcana-vi">${H.icon(`xu-${b.id}`, 'Xu bộ')} ${vi.xu} ${H.icon(`ngoc-${b.id}`, 'Ngọc bộ')} ${vi.ngoc}</small></span></button>`;
  };
  const html = `<header class="top"><a class="key" href="#/" aria-label="Quay lại">${glyph('lui')}</a><h1>Thiên Cơ</h1><a class="key" href="#/caidat" aria-label="Cài đặt">${glyph('cai')}</a></header>${dongSale()}
    <div class="arcana-canh"><canvas width="220" height="148" role="img" aria-label="Đài triệu hồi các tộc bài"></canvas></div>
    <div class="arcana-luoi">${BO.map(o).join('')}</div>
    <a class="big bm-dau xay-nut" href="#/bobai/xay">Xây bộ bài</a>
    <a class="big bm-dau hd-nut" href="#/bobai/huongdan">▶ Hướng dẫn</a>`;
  return {
    html,
    bind(box) {
      veCanh(box.querySelector('.arcana-canh canvas'));
      box.querySelectorAll('.arcana-o').forEach((n) => {
        n.prepend(vePhuKien(`up-${n.dataset.bo}`));
        n.addEventListener('click', () => quayTheBo(ctx, H, n.dataset.bo));
      });
    },
  };
}

// chọn tộc là vào thẳng màn quay; xu, ngọc chỉ trừ khi đã giữ đủ lâu
async function quayTheBo(ctx, H, id) {
  const { moQuay } = await import('./bobai-quay.js');
  const soHuu = async () => viBo(await all('xu'), await all('luot'), id);
  const vi = await soHuu();
  if (document.querySelector('.quay-bo')) return;
  moQuay({
    bo: id, ve: H.veTruoc,
    // không đủ xu mà đủ ngọc thì mở sẵn Khai Ấn
    loai: vi.xu < giaSale(QUAY_BO.xu.gia) && vi.ngoc >= giaSale(QUAY_BO.ngoc.gia) ? 'ngoc' : 'xu',
    quay: (loai) => quayBo(id, loai),
    vi: soHuu,
    // thay mục lịch sử của màn quay, bấm Back ở trang bộ bài sẽ về màn chọn tộc
    moBai: () => { location.replace(`#/bobai/${id}`); },
    xong: () => { if (location.hash === '#/bobai') ctx.redraw(); },
  });
}

export async function boScreen(ctx, id) {
  if (id === 'xay') return (await import('./bodau-man.js')).xayScreen(ctx);
  if (id === 'huongdan') return (await import('./huongdan.js')).manHuongDan();
  const b = BO.find((x) => x.id === id);
  if (!b) return chonBo(ctx);
  const so = await all('xu');
  const vi = viBo(so, await all('luot'), b.id);
  const tui = tuiBo(so);
  const ds = LA.filter((la) => la.bo === b.id).sort((x, y) => y.sao - x.sao);
  const H = await import('./bobai-hinh.js');
  const thieu = thieuLa(b.id, tui);
  const tinhTrang = !thieu ? 'Đủ lá, không phải thuê.' : daThue(so, b.id) ? 'Đã thuê lá cho hôm nay.' : `Còn thiếu ${thieu} loại lá: thuê ${QUAY_BO.thue} xu bộ một ngày. Chương 1 miễn phí.`;
  const tien = (loai) => H.icon(`${loai}-${b.id}`, loai === 'xu' ? 'Xu bộ' : 'Ngọc bộ');
  // bộ Lạc Hồng không gắn môn nào nên phải nói rõ cách kiếm
  const cachKiem = b.id !== 'viet' ? '' : `<p class="hint">Xu, ngọc bộ này chỉ kiếm bằng câu ôn đúng, môn nào cũng được: "Ôn tập" ở Sảnh, "Làm lại câu đang sai" trong Sổ. Mỗi câu được xu gấp ${LAC_HONG.xu} Coin gốc; đúng ${LAC_HONG.du} câu trong ngày được ${Math.floor(LAC_HONG.du / LAC_HONG.cau) + LAC_HONG.thuong} ngọc, thêm mỗi ${LAC_HONG.cau} câu được 1 ngọc.</p>`;

  const the = (la) => {
    return `<li class="${soBan(la, tui) ? 'co' : ''}"><button type="button" data-la="${esc(la.id)}"><canvas width="64" height="96" aria-hidden="true"></canvas>${sao(la.sao)}<b>${esc(la.ten)}</b><small>${dem(la, tui)}</small></button></li>`;
  };
  const html = `<header class="top"><a class="key" href="#/bobai" aria-label="Quay lại">${glyph('lui')}</a><h1>Bộ ${esc(b.ten)}</h1><a class="key" href="#/caidat" aria-label="Cài đặt">${glyph('cai')}</a></header>${dongSale()}
    <section class="card bo-man" style="--bo:${b.mau}"><p class="bo-so"><span>${tien('xu')} <b>${vi.xu}</b></span><span>${tien('ngoc')} <b>${vi.ngoc}</b></span></p>${cachKiem}</section>
    <section class="card bo-man" style="--bo:${b.mau}"><a class="big bm-dau" href="san.html#${b.id}">⚔ Vào sàn đấu</a><p class="hint">${tinhTrang} Đủ lá thật, thắng trận mới có Xu AVION. Xoay ngang máy khi đấu.</p></section>

    <section class="card bo-man" style="--bo:${b.mau}"><h2>Bộ sưu tập <small>${ds.length - thieu}/${ds.length} loại đủ bản</small></h2><ul class="la-luoi">${ds.map(the).join('')}</ul></section>`;
  return {
    html,
    bind(box) {
      box.querySelectorAll('[data-la]').forEach((n) => {
        const la = ds.find((x) => x.id === n.dataset.la);
        veO(n.querySelector('canvas'), H.veTruoc(la), canManhBo(la), hienTranh(la, tui));
        n.addEventListener('click', () => moLa(H, la, tui, () => ctx.redraw()));
      });
    },
  };
}
