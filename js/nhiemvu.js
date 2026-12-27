// Mục "Coin, Gem và Xu AVION" trong Cài đặt. Việc nào xong trong hôm nay thì có dấu ✓, qua ngày mới tính lại.
import { GEM, XU , DE_KHOA } from './cauhinh.js';
import { all } from './kho.js';
import { day, gemBalance, balance, avBalance } from './xu.js';
import { NHIEM_VU, theoNgay, thuongGem } from './gem.js';
import { heSale, dongNgay } from './sale.js';

const dong = (xong, ten, gem, tien = '') => `<li class="${xong ? 'xong' : ''}">
  <span class="nv-o" role="img" aria-label="${xong ? 'Đã xong' : 'Chưa xong'}">${xong ? '✓' : ''}</span>
  <span class="nv-ten">${ten}${tien ? `<small>${tien}</small>` : ''}</span>
  <b><i class="gem" role="img" aria-label="Gem"></i> +${gem * heSale(Date.now())}</b></li>`;

export const theNhiemVu = () => '<section class="card nv" data-nv><h2>Coin, Gem và Xu AVION</h2></section>';

export async function veNhiemVu(box) {
  const the = box.querySelector('[data-nv]');
  if (!the) return;
  await thuongGem().catch(() => 0);
  const rows = await all('luot');
  const so = await all('xu');
  const nay = day(Date.now());
  const ngay = theoNgay(rows);
  const hom = ngay.get(nay);
  const gemNay = so.filter((r) => r.type === 'gem' && day(r.at) === nay);
  const coinNay = so.filter((r) => r.type === 'thuong' && day(r.at) === nay).reduce((n, r) => n + r.xu, 0);
  // số ngày học liền tính tới hôm nay (chưa học hôm nay thì tính tới hôm qua)
  let lien = 0;
  for (let i = hom ? 0 : 1; ngay.has(day(Date.now() - i * 864e5)); i++) lien++;
  const daCo = (dau) => gemNay.some((r) => r.ly.startsWith(dau));
  the.innerHTML = `<h2>Coin, Gem và Xu AVION</h2>
    <p class="nv-vi"><span><i class="coin" role="img" aria-label="Coin"></i> <b>${balance(so)}</b></span><span><i class="gem" role="img" aria-label="Gem"></i> <b>${gemBalance(so)}</b></span><span><i class="av" role="img" aria-label="Xu AVION"></i> <b>${avBalance(so)}</b></span></p>
    ${dongNgay()}
    <h3>Ngày SALE và X2</h3>
    <p class="hint"><span class="sale">SALE</span> Coin, Gem, xu và ngọc tộc bài nhận được ×2, giá quay còn một nửa. Vào 1/1, 2/1, mùng 1-3 Tết và ngày 1 các tháng khác (tháng có Tết, trừ tháng 1, không sale ngày 1).</p>
    <p class="hint"><span class="sale x2">X2</span> Ngày 15 hằng tháng, mỗi câu đúng tính là 2 câu: Coin gấp đôi, nhiệm vụ chỉ cần làm một nửa. Trùng ngày SALE thì chỉ tính SALE.</p>
    <h3><i class="coin" aria-hidden="true"></i> Coin</h3>
    <p class="hint">Câu đúng nào cũng được 1-5 Coin, làm lại vẫn tính; câu khó, đề thi và bài ở sảnh được nhân lên. Hôm nay bạn được <b>+${coinNay}</b>.</p>
    <h3><i class="gem" aria-hidden="true"></i> Nhiệm vụ mỗi ngày</h3>
    <ul>${NHIEM_VU.map((v) => {
      const lam = hom ? v.dem(hom) : 0;
      if (v.lap) return dong(lam >= v.can, v.ten, v.gem, `${lam % v.can}/${v.can}${lam >= v.can ? ` · đã nhận ${Math.floor(lam / v.can)} lần` : ''}`);
      const co = Math.min(v.can, lam);
      return dong(co >= v.can, v.ten, v.gem, v.tienDo ? v.tienDo(hom) : `${co}/${v.can}`);
    }).join('')}</ul>
    <h3><i class="gem" aria-hidden="true"></i> Thưởng lớn</h3>
    <ul>${dong(daCo(`chuoi:${nay}`), 'Học liền 7 ngày', GEM.chuoi, `${daCo(`chuoi:${nay}`) ? 7 : lien % 7}/7 ngày`)}${dong(daCo('chang:'), 'Đỗ một bài kiểm tra chặng', GEM.chang, 'mỗi bài thưởng một lần')}${dong(daCo('de-lan:'), `Đỗ một đề kết khóa (kèm ${DE_KHOA.ngoc * heSale(Date.now())} ngọc tộc bài)`, DE_KHOA.gem, 'lần đỗ nào cũng được; đúng hết thì gấp đôi')}${dong(daCo('hsk:') || daCo('de:'), 'Đỗ hết đề cuối một cấp hoặc giai đoạn', GEM.cap, 'mỗi cấp, giai đoạn thưởng một lần')}</ul>
    <h3><i class="av" aria-hidden="true"></i> Xu AVION</h3>
    <p class="hint">Bán thẻ đã ghép đủ, gom đủ cả một châu, hoặc mở được thẻ 6 sao. Chuyển sang AVION ở <a href="#/xu">Ngân Khố</a>.</p>`;
}
