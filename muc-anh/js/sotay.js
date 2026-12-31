// Sổ Yêu Quái (dùng lại toàn bộ hình 50 quái và trùm) và Chiến Tích có thưởng nguyền hồn.
(() => {
'use strict';
const IK = window.IK, G = IK.G, Sv = IK.Save, UI = IK.UI, MAN = UI.MAN;
const D = () => Sv.d;
const { dat, el, p, chu, nut, hang, the } = UI.cong;
const THUONG_MOI = 15, THUONG_TRUM = 60; // lần đầu hạ được

const tk = () => { const t = (D().tk ||= {}); t.giet ||= {}; t.trum ||= {}; t.nhan ||= {}; t.lienCao ||= 0; return t; };
const maTrum = (def) => Object.keys(IK.TRUM).find((q) => IK.TRUM[q] === def);

const haQuai = IK.Game.haQuai;
IK.Game.haQuai = (m, o) => {
  if (G.run && IK.Game.canh === 'tran' && !m.daGhiSo) {
    m.daGhiSo = true;
    const t = tk(), bang = m.boss ? t.trum : t.giet, ma = m.boss ? maTrum(m.def) : m.so;
    if (ma !== undefined) {
      if (!bang[ma]) {
        const v = m.boss ? THUONG_TRUM : THUONG_MOI;
        D().hon += v;
        IK.chu(m.x, m.y - (m.h || 30) - 16, `Ghi vào sổ: ${m.ten} +${v}`, '#ffd877', 9);
      }
      bang[ma] = (bang[ma] || 0) + 1;
      if (m.boss) Sv.ghi();
    }
    t.lienCao = Math.max(t.lienCao, G.combo || 0);
  }
  haQuai(m, o);
};

// ---------- hình ----------
function hinh(w, h, ve) { const c = document.createElement('canvas'); c.width = w * 2; c.height = h * 2; c.className = 'hinh'; c.style.width = `${w}px`; c.style.height = `${h}px`; const g = c.getContext('2d'); g.scale(2, 2); g.imageSmoothingEnabled = false; ve(g); return c; }
function veCon(def, m, biet) {
  return hinh(72, 60, (g) => {
    try {
      const [w, h, ox, oy] = def.khung, B = IK.pix(w, h, ox, oy);
      def.ve(B, m, { t: 0.4, st: 'cho', k: 0, buoc: 0, di: false, gd: 1 });
      B.xong('#0b0816', def.sang || '#c8d0ff');
      // cắt sát hình rồi phóng vừa ô
      const cw = B.cv.width, ch = B.cv.height, d = B.cv.getContext('2d').getImageData(0, 0, cw, ch).data;
      let x0 = cw, y0 = ch, x1 = 0, y1 = 0;
      for (let y = 0; y < ch; y++) for (let x = 0; x < cw; x++) if (d[(y * cw + x) * 4 + 3] > 20) { if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; }
      if (x1 < x0) return;
      const rw = x1 - x0 + 1, rh = y1 - y0 + 1, k = Math.min(68 / rw, 56 / rh, 1.6);
      g.drawImage(B.cv, x0, y0, rw, rh, 36 - rw * k / 2, 58 - rh * k, rw * k, rh * k);
      if (!biet) { g.globalCompositeOperation = 'source-in'; g.fillStyle = '#2c2450'; g.fillRect(0, 0, 72, 60); }
    } catch { /* con nào không vẽ được ngoài trận thì để trống */ }
  });
}
const gia = (def, them) => ({ def, so: def.so, w: def.w, h: def.h, x: 0, y: 0, vx: 0, vy: 0, dir: 1, st: 'cho', tt: 0, t0: 1, k: 0, buoc: 0, lech: 0, trang: 0, mau: def.mau, hp: 1, hpMax: 1, ...them });
const LOP = { nhe: 'nhỏ, nhanh', vua: 'thường', nang: 'to, trâu', bay: 'biết bay', xa: 'đánh xa' };

function theQuai(so) {
  const def = IK.QUAI[so], n = tk().giet[so] || 0;
  return el('div', `the soQuai ${n ? '' : 'khoa'}`, veCon(def, gia(def), n > 0), el('b', '', n ? def.ten : '???'), chu(n ? `${LOP[def.lop] || ''} · đã hạ ${n}` : 'chưa gặp', 'nho mo'));
}
function theTrum(ma) {
  const def = IK.TRUM[ma], n = tk().trum[ma] || 0;
  return el('div', `the soQuai ${n ? '' : 'khoa'}`, veCon(def, gia(def, { boss: true, gd: 1, A: { x0: -300, x1: 300, san: 0 } }), n > 0), el('b', '', n ? def.ten : '???'), chu(n ? `trùm · đã hạ ${n}` : 'trùm chưa hạ', 'nho mo'));
}
MAN.soQuai = () => {
  const t = tk(), q = Object.keys(IK.QUAI), tr = Object.keys(IK.TRUM);
  dat('Sổ Yêu Quái', [
    p(`Đã ghi ${Object.keys(t.giet).length}/${q.length} quái, ${Object.keys(t.trum).length}/${tr.length} trùm. Lần đầu hạ được thưởng nguyền hồn: quái ${THUONG_MOI}, trùm ${THUONG_TRUM}.`, 'mo giua'),
    el('h3', '', 'Trùm'), el('div', 'luoi', ...tr.map(theTrum)),
    el('h3', '', 'Quái'), el('div', 'luoi', ...q.map((so) => theQuai(+so))),
  ]);
};

// ---------- chiến tích ----------
const soKhoa = (o) => Object.keys(o).length;
const tongGiet = () => Object.values(tk().giet).reduce((a, b) => a + b, 0);
const xongMuc = (i) => ((i === D().muc ? D().daQua : D().theoMuc[i] || []).some((s) => IK.CUOI.includes(s)) ? 1 : 0);
const ct = (id, ten, mo, can, co, hon) => ({ id, ten, mo, can, co, hon });
const CT = [
  ct('dau', 'Nét mực đầu tiên', 'Hạ một con quái', 1, tongGiet, 20),
  ct('tram', 'Quét mực', 'Hạ 100 quái', 100, tongGiet, 60),
  ct('nghin', 'Nghìn yêu phục mực', 'Hạ 1000 quái', 1000, tongGiet, 250),
  ct('so25', 'Người chép sổ', 'Ghi 25 loại quái vào sổ', 25, () => soKhoa(tk().giet), 80),
  ct('so50', 'Trọn bộ yêu phả', 'Ghi đủ mọi loại quái', Object.keys(IK.QUAI).length, () => soKhoa(tk().giet), 250),
  ct('trum1', 'Diệt trùm', 'Hạ một con trùm', 1, () => soKhoa(tk().trum), 50),
  ct('trum8', 'Danh chấn bốn phương', 'Hạ 8 trùm khác nhau', 8, () => soKhoa(tk().trum), 150),
  ct('trumHet', 'Không còn đối thủ', 'Hạ đủ mọi trùm', Object.keys(IK.TRUM).length, () => soKhoa(tk().trum), 400),
  ct('lien25', 'Liền tay', 'Đánh liên tiếp 25 đòn', 25, () => tk().lienCao, 60),
  ct('lien60', 'Bút đi như gió', 'Đánh liên tiếp 60 đòn', 60, () => tk().lienCao, 150),
  ct('vk10', 'Kho binh khí', 'Có 10 vũ khí', 10, () => soKhoa(D().vk), 80),
  ct('vk30', 'Mười tám ban võ nghệ', `Có đủ ${IK.VK.length} vũ khí`, IK.VK.length, () => soKhoa(D().vk), 300),
  ct('hon12', 'Chư vị nhập hồn', `Mở đủ ${IK.HON.length} Linh Thể`, IK.HON.length, () => IK.HON.filter((h) => Sv.honMo(h.id)).length, 300),
  ct('de', 'Trang sách liền lại', 'Xong mức Dễ', 1, () => xongMuc(0), 300),
  ct('vua', 'Mực không làm nhòe', 'Xong mức Vừa', 1, () => xongMuc(1), 600),
  ct('kho', 'Người giữ chuyện xưa', 'Xong mức Khó', 1, () => xongMuc(2), 1200),
];
const chuaNhan = () => CT.filter((c) => !tk().nhan[c.id] && c.co() >= c.can);
MAN.chienTich = () => {
  const t = tk(), xong = CT.filter((c) => c.co() >= c.can).length, cho = chuaNhan();
  const nhan = (ds) => { let tong = 0; for (const c of ds) if (!t.nhan[c.id]) { t.nhan[c.id] = 1; tong += c.hon; } D().hon += tong; Sv.ghi(); IK.Am.phat('cap'); UI.veLai(); };
  dat('Chiến Tích', [
    p(`Đã đạt ${xong}/${CT.length}.`, 'mo giua'),
    cho.length > 1 ? hang(nut(`Nhận hết (${cho.length})`, () => nhan(cho), { lop: 'chinh' })) : null,
    el('div', 'luoi', ...CT.map((c) => {
      const co = Math.min(c.can, c.co()), dat_ = co >= c.can;
      return el('div', `the ${dat_ ? '' : 'khoa'}`, el('b', '', c.ten), p(c.mo, 'nho'), chu(`${co}/${c.can} · thưởng ${c.hon} nguyền hồn`, 'nho mo'),
        t.nhan[c.id] ? chu('đã nhận', 'nho mo') : dat_ ? nut('Nhận', () => nhan([c])) : null);
    })),
  ]);
};

// ---------- chỗ vào: màn chính ----------
document.head.append(el('style', '', '.soQuai{align-items:center;text-align:center}.soQuai canvas{display:block;margin:0 auto}'));
const nha = MAN.nha;
MAN.nha = () => {
  nha();
  const n = chuaNhan().length;
  const nhom = [...document.querySelectorAll('#bang .tc .nhom')].pop();
  nhom?.append(nut('Sổ Yêu Quái', () => UI.mo('soQuai')), nut(n ? `Chiến Tích (${n})` : 'Chiến Tích', () => UI.mo('chienTich')));
};
if (UI.dangMo && UI.man === 'nha') { UI.man = null; UI.mo('nha'); }
})();
