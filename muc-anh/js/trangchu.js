// Màn đầu mới: lời chào lúc mở game, trang chủ biết gợi ý việc nên làm, bản đồ chỉ ải nên đi.
(() => {
'use strict';
const IK = window.IK, UI = IK.UI, MAN = UI.MAN, Sv = IK.Save;
const { dat, el, p, chu, nut, hang, the } = UI.cong;
const D = () => Sv.d;
const homNay = () => new Date().toLocaleDateString('sv');

document.head.append(el('style', '', `
.tc{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(0,1fr);gap:12px;align-items:start}
@media (max-width:620px){.tc{grid-template-columns:1fr}}
.tc .cot{display:flex;flex-direction:column;gap:8px;min-width:0}
.tc canvas.bia{width:100%;height:auto;border-radius:12px}
.tc h3{margin:2px 0 0;font-size:11px;letter-spacing:.08em;text-transform:uppercase;color:#9a90d0}
.hanhTrinh{background:#1c1738;border:1px solid #3c3070;border-radius:10px;padding:8px}
.hanhTrinh b{font-size:12px;color:#ffe9c0}
.chang{display:flex;gap:5px;margin:6px 0 4px}
.chang span{flex:1;text-align:center;font-size:12px;padding:5px 0;border-radius:6px;background:#120e26;border:1px solid #3c3070}
.chang span.qua{background:#24603c;border-color:#5ad88a}
.chang span.toi{background:#a8481c;border-color:#ffd58a}
.hanhTrinh i{font-style:normal;font-size:11px}
@media (max-height:430px){.tc canvas.bia{max-height:105px;width:auto;margin:0 auto}.tc > .cot:first-child p{display:none}.nhom button{min-height:30px;padding:4px}}
@keyframes nhip{50%{box-shadow:0 0 10px #ffb060}}
#bang button.tiep{display:flex;gap:10px;align-items:center;text-align:left;width:100%;padding:8px;background:linear-gradient(100deg,#7a3014,#a8481c);border-color:#ffb060;border-radius:12px}
.tiep canvas{width:96px;height:auto;border-radius:8px;flex:none}
.tiep span{display:flex;flex-direction:column;gap:2px;min-width:0}
.tiep b{font-size:15px}.tiep i{font-style:normal;font-size:11px;opacity:.85}
.goiY{display:flex;flex-direction:column;gap:5px}
.goiY button{display:flex;justify-content:space-between;gap:8px;text-align:left;font-weight:500;font-size:12px;background:#1c1738;border-color:#4a3c80;padding:6px 10px;min-height:34px}
.goiY button::after{content:'›';color:#ffd877;font-weight:700}
.nhom{display:grid;grid-template-columns:repeat(auto-fit,minmax(104px,1fr));gap:6px}
.nhom button{position:relative;display:flex;align-items:center;justify-content:center;gap:4px;padding:7px 6px;font-size:12px}
.nhom button.moi::before{content:'';position:absolute;top:-4px;right:-4px;width:10px;height:10px;border-radius:50%;background:#ff5a5a;box-shadow:0 0 8px #ff5a5a}
.hop.chu{width:min(900px,100%)}
.the.nen{border-color:#ffd877;box-shadow:0 0 0 2px #ffd87766,0 0 18px #ffb06088}
.the.nen::after{content:'Nên đi';font-size:10px;color:#1a1020;background:#ffd877;border-radius:6px;padding:1px 6px}
#chao{position:fixed;inset:0;z-index:40;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;background:radial-gradient(ellipse at 50% 40%,#3a2468,#07060f 70%);cursor:pointer;transition:opacity .45s}
#chao.tat{opacity:0;pointer-events:none}
#chao h1{margin:0;font:700 clamp(40px,11vw,86px) Georgia,serif;color:#ffe2a0;text-shadow:0 4px 0 #0b0816,0 0 30px #ffb06066;animation:hienChu 1.1s ease-out both}
#chao p{font-size:14px;opacity:.85;text-align:center;padding:0 20px;animation:hienChu 1.1s .35s ease-out both}
#chao em{font-style:normal;color:#ffd877;animation:mo 1.4s ease-in-out infinite}
#chao s{position:absolute;bottom:-20px;width:7px;height:7px;border-radius:50%;background:#8a84f0;box-shadow:0 0 10px #8a84f0;animation:bay linear infinite}
@keyframes hienChu{from{opacity:0;transform:translateY(16px)}}
@keyframes mo{50%{opacity:.35}}
@keyframes bay{to{transform:translate(30px,-110vh);opacity:0}}
`));

// ---------- những việc đang làm được, xếp theo độ gấp ----------
const nangDuoc = () => IK.HON.find((h) => {
  if (!Sv.honMo(h.id)) return false;
  const c = Sv.honCua(h.id);
  return (c.cap < 5 && D().hon >= IK.NANG_HON[c.cap - 1]) || ['c1', 'c2'].some((k) => c[k] < 2 && D().hon >= IK.NANG_CHIEU[c[k]]);
});
const moRuong = () => {
  const d = D();
  if (d.ruongNgay === homNay() || !IK.OCASO?.dat()) return; // chỉ mở khi đạt mục tiêu học trong ngày
  d.ruongNgay = homNay(); d.mat.giayDo += 2; d.mat.dongDo += 2; d.hon += 30; Sv.themXu(50); IK.Am.phat('ruong');
  UI.thongBao('+50 xu, +2 Giấy Dó, +2 Đồng Đỏ, +30 nguyền hồn'); UI.veLai();
};
const nutRuong = () => {
  const d = D(), da = d.ruongNgay === homNay(), O = IK.OCASO, duoc = !da && !!O?.dat();
  return moi(nut(da ? 'Rương ngày: mai quay lại' : duoc ? 'Mở rương ngày' : `Rương: học đúng ${Math.min(O?.dung || 0, O?.can || 40)}/${O?.can || 40} câu`, moRuong, { tat: !duoc }), duoc);
};
function goiY() {
  const d = D(), ds = [], b = Sv.chuanBo(), them = (s, fn) => ds.push([s, fn]);
  if (d.ruongNgay !== homNay() && IK.OCASO?.dat()) them('Rương ngày chưa mở', moRuong);
  const h = nangDuoc();
  if (h) them(`Đủ nguyền hồn để nâng ${h.ten}`, () => UI.mo('hon', { id: h.id }));
  if (Sv.nangLuong() < 1) them('Hết năng lượng: lượt mới vẫn đi được với bộ cơ bản (nửa hồn)', () => UI.mo('banDo'));
  if (d.daQua.length && !d.tram && !d.dangChoi) them('Đường về Đình Làng đã mở sau khi nghỉ ở trạm', () => IK.Game.vaoDinh());
  if (!d.daQua.length && !d.dangChoi) them('Lần đầu chơi: vào ải 1, game sẽ chỉ từng nút', () => UI.mo('chuanBi', { so: 1 }));
  return ds.slice(0, 3);
}

function nutTiep() {
  const d = D(), dang = d.dangChoi, cua = Sv.cua(), so = dang ? dang.so : cua[0], a = IK.AI[so - 1];
  const chonCua = !dang && !!d.luot && cua.length > 1, chang = (d.luot?.qua.length || 0) + 1;
  const b = el('button', 'tiep', IK.anhCanh(so, true), el('span', '',
    el('b', '', dang ? 'Chơi tiếp' : chonCua ? 'Chọn cửa' : d.luot ? 'Đi tiếp' : d.daQua.length ? 'Lượt mới' : 'Bắt đầu hành trình'),
    el('i', '', chonCua ? `Chặng ${chang}: ${cua.map((s) => IK.AI[s - 1].ten).join(' hoặc ')}` : `Ải ${so}: ${a.ten}${dang ? ` · map ${dang.mapSo}` : ''}`),
    el('i', '', chonCua ? 'Mỗi cửa một đường' : `Trùm: ${a.tenTrum}`)));
  b.type = 'button';
  b.addEventListener('click', () => { IK.Am.mo(); IK.Am.phat('nut'); if (dang) IK.Game.tiepTuc(); else if (chonCua) UI.mo('cong'); else UI.mo('chuanBi', { so }); });
  return b;
}

// 5 chặng của lượt đang đi
function hanhTrinh() {
  const d = D(), qua = d.luot?.qua.length || 0;
  return el('div', 'hanhTrinh', el('b', '', `Lượt này: hạ ${qua}/${IK.TANG.length} trùm · mức ${IK.mucDo().ten}`),
    el('div', 'chang', ...IK.TANG.map((t, i) => el('span', i < qua ? 'qua' : i === qua ? 'toi' : '', i === IK.TANG.length - 1 ? 'Cuối' : String(i + 1)))),
    el('i', 'mo', `Đã qua ${d.daQua.length}/${IK.AI.length} ải`));
}

const moi = (b, co) => { if (co) b.classList.add('moi'); return b; };
MAN.nha = () => {
  const d = D();
  const ds = goiY();
  dat('InkSoul', [el('div', 'tc',
    el('div', 'cot', IK.anhBia?.(), p('Trang sách rách, chuyện xưa bị mực đen nuốt mất. Nhập hồn người xưa mà lấy lại.', 'giua mo'), hanhTrinh()),
    el('div', 'cot',
      nutTiep(),
      ds.length ? el('h3', '', 'Gợi ý cho bạn') : null,
      ds.length ? el('div', 'goiY', ...ds.map(([s, fn]) => { const b = el('button', '', s); b.type = 'button'; b.addEventListener('click', () => { IK.Am.mo(); IK.Am.phat('nut'); fn(); }); return b; })) : null,
      el('h3', '', 'Đi đâu'),
      el('div', 'nhom', nut('Lên đường', () => UI.mo('banDo')), d.tram && !d.dangChoi ? nut('Về Đình Làng', () => IK.Game.vaoDinh()) : null, nut('Vào Thư Phòng', () => IK.Them.vaoPhong())),
      el('h3', '', 'Chuẩn bị'),
      el('div', 'nhom', nut('Tủ Đồ', () => UI.mo('tuDo')), moi(nut('Hồn Đài', () => UI.mo('honDai')), !!nangDuoc()), nut('Xếp Chuỗi', () => UI.mo('xepChuoi')), nut('Cửa hàng', () => UI.mo('cuaHang'))),
      el('h3', '', 'Kho chuyện'),
      el('div', 'nhom', nut('Tàng Thư', () => UI.mo('tangThu')), nut('Tranh truyện', () => UI.mo('tranhTruyen')), nutRuong(), nut('Cài đặt', () => UI.mo('caiDat')), nut('Về OCASO', () => { location.href = '../'; })),
      p('Xu kiếm từ việc học: được 1 Coin ở OCASO là game thêm 1 xu.', 'mo nho giua'),
    ),
  )], { quayLai: false, hop: 'chu' });
};

// ---------- bản đồ: tô ải nên đi và cuộn tới đó ----------
const banDoCu = MAN.banDo;
MAN.banDo = (ts) => {
  banDoCu(ts);
  const so = D().dangChoi?.so || Sv.cua()[0];
  const o = so && [...document.querySelectorAll('#bang .the.ai')].find((e) => e.querySelector('b')?.textContent.startsWith(`${so}. `));
  if (o) { o.classList.add('nen'); o.scrollIntoView({ block: 'nearest' }); }
};

// ---------- phím Esc lùi một bảng ----------
addEventListener('keydown', (e) => { if (e.key === 'Escape' && UI.dangMo && UI.man && UI.man !== 'nha' && UI.man !== 'tamDung') UI.quayLai(); });

// ---------- lời chào lúc mở game (cũng là cú chạm đầu tiên để bật được tiếng) ----------
const chao = el('div', '', el('h1', '', 'InkSoul'), el('p', '', 'Mực đen đang nuốt từng trang chuyện cũ.'), el('p', '', el('em', '', 'Chạm hoặc bấm phím bất kỳ để mở sách')));
chao.id = 'chao';
for (let i = 0; i < 22; i++) { const s = el('s'); s.style.cssText = `left:${(i * 47) % 100}%;animation-duration:${5 + (i % 7)}s;animation-delay:${-(i % 9)}s;opacity:${0.25 + (i % 4) * 0.18}`; chao.append(s); }
const vao = (e) => {
  if (chao.classList.contains('tat')) return;
  e.stopPropagation();
  chao.classList.add('tat'); setTimeout(() => chao.remove(), 500);
  removeEventListener('keydown', vao, true);
  IK.Am.mo(); IK.Am.phat('nut');
};
chao.addEventListener('click', vao);
addEventListener('keydown', vao, true);
document.body.append(chao);
})();

// ---------- nút mờ đi khi che người chơi hoặc trùm ----------
(() => {
'use strict';
const IK = window.IK, G = IK.G;
IK.moNutChe = () => {
  const can = document.getElementById('man'), P = G.P;
  if (!can || !P || !G.M) return;
  const c = can.getBoundingClientRect(), k = c.width / IK.W;
  // khung trên màn hình của người chơi và trùm
  const ai = [P, G.boss].filter((m) => m && m.hp > 0).map((m) => { const w = Math.max(m.w || 16, 16), h = Math.max(m.h || 32, 32); return [c.left + (m.x - w / 2 - G.cam) * k, c.top + (m.y - h - G.camY) * k, c.left + (m.x + w / 2 - G.cam) * k, c.top + (m.y - G.camY) * k]; });
  for (const nut of document.querySelectorAll('.nut')) {
    const r = nut.getBoundingClientRect();
    nut.classList.toggle('che', r.width > 0 && ai.some(([x0, y0, x1, y1]) => x1 > r.left && x0 < r.right && y1 > r.top && y0 < r.bottom));
  }
};
setInterval(IK.moNutChe, 150);
})();
