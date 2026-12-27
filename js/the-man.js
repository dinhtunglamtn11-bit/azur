// Màn Thẻ: ví Coin và Gem, khung quay, album theo châu, xem từng thẻ (truyện, bán).
import { glyph } from './icons.js';
import { all } from './kho.js';
import { beep } from './am.js';
import { balance, gemBalance, vi, quayThe, banThe, nhanBo } from './xu.js';
import { giaSale, giaHtml, dongSale } from './sale.js';
import { CHAU, THE_GIA, theTheo, theCuaChau, daVe, canManh, giaBan, tuiManh, tongNhan, chiTiet, boChau, phanTruyen, KY_QUAN, kyQuanDaCo } from './the.js';
import { veKyQuan, theDong } from './the-sao6.js';
import { live } from './canh.js';
import { thuongGem } from './gem.js';
import { khungQuay } from './khungquay.js';
import { still } from './mothu.js';
import { veThe } from './the-ve.js';
import { moThu } from './mothu.js';

// chạy 've' một lần khi phần tử tới gần khung nhìn
const CHO_VE = new WeakMap();
const mat = globalThis.IntersectionObserver && new IntersectionObserver((ds) => {
  for (const d of ds) {
    if (!d.isIntersecting) continue;
    mat.unobserve(d.target);
    CHO_VE.get(d.target)?.();
  }
}, { rootMargin: '200px' });
function khiThay(el, ve) {
  if (!mat) { ve(); return; }
  CHO_VE.set(el, ve);
  mat.observe(el);
}

const LUOI = { 4: [2, 2], 6: [2, 3], 8: [2, 4], 10: [2, 5], 12: [3, 4] };
const nho = {
  doc: (k) => { try { return localStorage.getItem(k); } catch { return null; } },
  ghi: (k, v) => { try { if (v) localStorage.setItem(k, v); else localStorage.removeItem(k); } catch { /* dùng tạm */ } },
};
const chauDangXem = () => CHAU.find((c) => c.id === nho.doc('azur.chau')) || CHAU[0];

// quay một lần: ghi sổ trước rồi mới diễn, thoát giữa chừng cũng không mất mảnh
async function quayMoi(loai) {
  const truoc = tuiManh(await all('xu'));
  const ids = await quayThe(loai);
  if (!ids) return null;
  const thu = chiTiet(truoc, ids).map((m) => ({ ...m, cv: veThe(m.ten) }));
  if (ids.kyQuan) { // thẻ 6 sao chiếm thư cuối, màn mở thư lo phần phá ấn
    const kyQuan = KY_QUAN.find((k) => k.id === ids.kyQuan);
    const { cv, ve } = theDong(kyQuan.id);
    thu.push({ ...kyQuan, kyQuan, sao: 6, can: 1, manh: 0, tong: 1, du: true, cv, song: ve });
  }
  return thu;
}

// vẽ thẻ: mảnh chưa có để tối
function veO(canvas, the, co) {
  const g = canvas.getContext('2d');
  const can = canManh(the);
  const [cot, hang] = LUOI[can];
  const w = 64 / cot;
  const h = 96 / hang;
  g.drawImage(veThe(the.ten), 0, 0);
  if (co >= can) return;
  for (let i = 0; i < can; i++) {
    const x = (i % cot) * w;
    const y = (i / cot | 0) * h;
    if (i >= co) { g.fillStyle = '#100a18ee'; g.fillRect(x, y, w, h); }
    g.strokeStyle = '#f3d9a455'; g.lineWidth = 0.5; g.strokeRect(x, y, w, h);
  }
}

// thẻ đã có mảnh thì sao lâu lâu lật như đồng xu, giống màn mở thư
// thừa mảnh thì dòng dưới đếm cho thẻ kế tiếp; đủ hai thẻ tròn thì vẫn ghi đủ
const demManh = (co, can) => `${co > can ? (co - can) % can || can : co}/${can} mảnh`;
const sao = (n, lat) => `<span class="the-sao${lat ? ' lat' : ''}${n === 6 ? ' dasac' : ''}" role="img" aria-label="${n} sao">${Array.from({ length: n }, (_, i) => `<i style="--i:${i}">★</i>`).join('')}</span>`;

function oThe(t, co, nhan) {
  const lan = Math.floor(nhan / canManh(t)); // đã ghép đủ mấy lần, kể cả thẻ đã bán
  const can = canManh(t);
  const du = daVe(t) && co >= can;
  return `<button type="button" class="the-o sao${t.sao}${du ? ' du' : ''}${daVe(t) ? '' : ' chua'}" data-xem="${t.id}">
    <span class="the-khung">${daVe(t) ? `<canvas width="64" height="96" data-the="${t.id}" aria-hidden="true"></canvas>` : '<i aria-hidden="true">?</i>'}</span>
    <b${du ? ' class="ban-duoc"' : ''}>${t.ten}</b>${sao(t.sao, daVe(t) && co > 0)}
    <small>${daVe(t) ? demManh(co, can) : 'Sắp có'}</small>${lan ? `<span class="the-lan" aria-label="Đã thu thập ${lan} lần">${lan}</span>` : ''}</button>`;
}

// thẻ phóng to, đóng bằng nút, phím Esc hoặc bấm ra ngoài
function moXem(id, ctx) {
  const t = theTheo(id);
  const box = document.createElement('div');
  box.className = 'the-xem';
  box.setAttribute('role', 'dialog');
  box.setAttribute('aria-label', t.ten);
  document.body.append(box);
  let ledger = [];
  let doiGi = false;
  const dong = () => {
    box.remove();
    removeEventListener('hashchange', dong);
    removeEventListener('keydown', phim);
    if (doiGi && location.hash === '#/the') ctx.redraw();
  };
  const phim = (e) => { if (e.key === 'Escape') dong(); };
  const ve = async () => {
    ledger = await all('xu');
    const tui = tuiManh(ledger);
    const co = Math.max(0, tui[id] || 0);
    const can = canManh(t);
    const mo = daVe(t) ? phanTruyen(t, co) : 0;
    box.innerHTML = `<div class="card the-to sao${t.sao}">
      <button type="button" class="chip the-dong" data-act="dong" aria-label="Đóng">✕</button>
      <div class="the-hinh${daVe(t) && co >= can ? ' du' : ''}">${daVe(t) ? '<canvas width="64" height="96"></canvas>' : '<i>?</i>'}</div>
      <h2${daVe(t) && co >= can ? ' class="ban-duoc"' : ''}>${t.ten}</h2>${sao(t.sao, daVe(t) && co > 0)}
      ${daVe(t) ? `<p class="hint">${demManh(co, can)}</p>
      <ol class="the-truyen">${t.truyen.map((p, i) => `<li${i < mo ? '' : ' class="khoa"'}>${i < mo ? p : ['Mở khi có mảnh đầu tiên', 'Mở khi được một nửa số mảnh', 'Mở khi đủ mảnh'][i]}</li>`).join('')}</ol>
      <button type="button" class="the-ban${co >= can ? ' sang' : ''}" data-act="ban" ${co >= can ? '' : 'disabled'}>Bán +${giaBan(t)} <i class="av" role="img" aria-label="Xu AVION"></i></button>` : '<p class="hint">Thẻ này chưa vẽ xong, chưa quay ra được.</p>'}</div>`;
    const cv = box.querySelector('canvas');
    if (cv) veO(cv, t, co);
  };
  box.addEventListener('click', async (e) => {
    if (e.target === box) { dong(); return; }
    const b = e.target.closest('[data-act]');
    if (!b) return;
    const viec = b.dataset.act;
    if (viec === 'dong') { dong(); return; }
    // bán là mất mảnh, hỏi lại một lần
    if (!b.dataset.sure) { b.dataset.sure = '1'; b.textContent = 'Đồng ý'; return; }
    b.disabled = true;
    const ok = await banThe(id);
    if (ok) { doiGi = true; beep([988, 1319, 1568]); }
    await ve();
  });
  addEventListener('hashchange', dong);
  addEventListener('keydown', phim);
  ve().then(() => box.querySelector('.the-dong')?.focus());
}

// ô thẻ 6 sao đầu mỗi châu: chưa có thì để kín
function oKyQuan(k, co) {
  return co
    ? `<button type="button" class="card kyquan co"><canvas aria-hidden="true"></canvas><span><b>${k.ten}</b><small>${k.viet}</small>${sao(6, true)}</span></button>`
    : `<div class="card kyquan"><i aria-hidden="true">?</i><span><b>Kỳ quan sống</b><small>Thẻ 6 sao, chỉ ra ở Khai Ấn, cực hiếm</small>${sao(6, false)}</span></div>`;
}

function moKyQuan(k) {
  const box = document.createElement('div');
  box.className = 'the-xem kyquan-xem';
  box.setAttribute('role', 'dialog');
  box.setAttribute('aria-label', k.viet);
  box.innerHTML = `<div class="card the-to sao6"><button type="button" class="chip the-dong" aria-label="Đóng">✕</button>
    <canvas></canvas><h2>${k.ten}</h2><p><b>${k.viet}</b></p><p class="kyquan-truyen">${k.truyen}</p></div>`;
  document.body.append(box);
  live(box.querySelector('canvas'), veKyQuan(k.id));
  const dong = () => { box.remove(); removeEventListener('hashchange', dong); removeEventListener('keydown', phim); };
  const phim = (e) => { if (e.key === 'Escape') dong(); };
  box.addEventListener('click', (e) => { if (e.target === box || e.target.closest('.the-dong')) dong(); });
  addEventListener('hashchange', dong);
  addEventListener('keydown', phim);
  box.querySelector('.the-dong').focus();
}

const TEN = { coin: 'Coin', gem: 'Gem' };
const bieu = (loai) => `<i class="${loai}" role="img" aria-label="${TEN[loai]}"></i>`; // hiện icon thay chữ

export async function theScreen(ctx) {
  await thuongGem().catch(() => 0);
  const ledger = await all('xu');
  const coin = balance(ledger);
  const gem = gemBalance(ledger);
  const nutQuay = (loai, ten) => {
    const { gia } = THE_GIA.quay[loai];
    return `<button type="button" class="kq kq-${loai}${loai === 'gem' && !still() ? ' loe' : ''}" data-quay="${loai}" ${vi[loai](ledger) >= giaSale(gia) ? '' : 'disabled'}><b>${ten}</b><small>${bieu(loai)} ${giaHtml(gia)}</small></button>`;
  };
  const tui = tuiManh(ledger);
  const tong = tongNhan(ledger);
  const chau = chauDangXem();
  const ds = theCuaChau(chau.id);
  const du = ds.filter((t) => (tui[t.id] || 0) >= canManh(t)).length;
  const bo = boChau(ledger, chau.id);
  const kyQuan = KY_QUAN.find((k) => k.chau === chau.id);
  const html = `<header class="top"><a class="key" href="#/" aria-label="Quay lại">${glyph('lui')}</a><h1 class="muc">Bảo Các</h1><a class="key" href="#/caidat" aria-label="Cài đặt">${glyph('cai')}</a></header>${dongSale()}
    <section class="card khung-quay">
      <div class="kq-vi"><span>${bieu('coin')}<b>${coin}</b></span><span>${bieu('gem')}<b>${gem}</b></span></div>
      <canvas width="200" height="124" aria-hidden="true"></canvas>
      <div class="kq-nut">${nutQuay('coin', 'Khai Phong')}${nutQuay('gem', 'Khai Ấn')}</div></section>
    <nav class="the-chau">${CHAU.map((c) => `<button type="button" class="chip${c.id === chau.id ? ' on' : ''}" aria-pressed="${c.id === chau.id}" data-chau="${c.id}">${c.ten.replace('Châu ', '')}</button>`).join('')}</nav>
    <section class="card the-bo"><p><b>${du}/${ds.length}</b> thẻ đủ mảnh</p>
      <div class="prog"><b style="width:${(du / ds.length) * 100}%"></b></div>
      ${bo.lan ? `<button type="button" class="big" data-act="bo">Nhận thưởng đủ bộ lần ${bo.lan}: +${THE_GIA.boChau[bo.lan - 1]} <i class="av" role="img" aria-label="Xu AVION"></i></button>` : ''}</section>
    ${oKyQuan(kyQuan, kyQuanDaCo(ledger).has(kyQuan.id))}
    <div class="the-luoi">${[...ds].sort((a, b) => daVe(b) - daVe(a) || a.sao - b.sao).map((t) => oThe(t, Math.max(0, tui[t.id] || 0), tong[t.id] || 0)).join('')}</div>`;
  return {
    html,
    bind(box) {
      mat?.disconnect(); // bỏ theo dõi các ô của lần vẽ trước
      const o6 = box.querySelector('.kyquan.co');
      // tranh chỉ vẽ khi ô sắp hiện lên màn hình, để mở Bảo Các không phải chờ vẽ cả mấy chục thẻ
      if (o6) { const c = o6.querySelector('canvas'); khiThay(c, () => live(c, veKyQuan(kyQuan.id))); o6.addEventListener('click', () => moKyQuan(kyQuan)); }
      box.querySelectorAll('canvas[data-the]').forEach((c) => khiThay(c, () => veO(c, theTheo(c.dataset.the), Math.max(0, tui[c.dataset.the] || 0))));
      box.querySelectorAll('[data-chau]').forEach((b) => b.addEventListener('click', () => { nho.ghi('azur.chau', b.dataset.chau); ctx.redraw(); }));
      box.querySelectorAll('[data-xem]').forEach((b) => b.addEventListener('click', () => moXem(b.dataset.xem, ctx)));
      box.querySelector('[data-act="bo"]')?.addEventListener('click', async (e) => {
        e.currentTarget.disabled = true;
        if (await nhanBo(chau.id)) beep([988, 1319, 1568]);
        ctx.redraw();
      });
      khungQuay(box.querySelector('.khung-quay canvas'));
      box.querySelectorAll('[data-quay]').forEach((nut) => nut.addEventListener('click', async () => {
        const loai = nut.dataset.quay;
        box.querySelectorAll('[data-quay]').forEach((b) => { b.disabled = true; });
        const thu = await quayMoi(loai);
        if (!thu) { ctx.redraw(); return; }
        beep([659, 988]);
        moThu(thu, {
          nhanTiep: `${bieu(loai)} ${giaSale(THE_GIA.quay[loai].gia)}`,
          quy: loai === 'gem',
          tiep: () => quayMoi(loai),
          conXu: async () => vi[loai](await all('xu')) >= giaSale(THE_GIA.quay[loai].gia),
          xong: () => { if (location.hash === '#/the') ctx.redraw(); },
        });
      }));
    },
  };
}
