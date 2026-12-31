// Ba mức Dễ, Vừa, Khó. Thắng ải cuối ở mức nào thì mở mức kế.
// Mức cao: quái trâu và đau hơn, mang thêm "tật" khó chịu, trùm có thêm đòn, người chơi hồi máu kém hơn.
(() => {
'use strict';
const IK = window.IK, G = IK.G, Sv = IK.Save, UI = IK.UI;
const D = () => Sv.d;

IK.MUC = [
  { ten: 'Dễ', mau: 1, st: 1, tat: 0, hai: 0, hon: 1, hoi: 1, mauChu: '#9ddc5a', mo: 'Quái bình thường. Hợp để làm quen.' },
  { ten: 'Vừa', mau: 1.7, st: 1.5, tat: 0.35, hai: 0, hon: 1.5, hoi: 0.75, mauChu: '#ffb347', mo: 'Quái trâu hơn, đau hơn, một phần mang tật. Trùm gọi mực rơi. Hồi máu còn 3/4. Nguyền hồn x1,5.' },
  { ten: 'Khó', mau: 2.8, st: 2.1, tat: 0.65, hai: 0.3, hon: 2.2, hoi: 0.5, mauChu: '#ff5a6e', mo: 'Đa số quái mang tật, có con mang hai. Trùm nhanh hơn, gọi đệ, phun đạn. Hồi máu còn một nửa. Nguyền hồn x2,2.' },
];
IK.mucDo = () => IK.MUC[D().muc] || IK.MUC[0];

// ---------- mở và đổi mức ----------
Sv.moMuc = (i) => i === 0 || (i === D().muc + 1 ? D().daQua : D().theoMuc[i - 1] || []).some((s) => IK.CUOI.includes(s)) || (i <= D().muc);
Sv.doiMuc = (i) => {
  const d = D();
  if (i === d.muc) return true;
  if (!IK.MUC[i] || !Sv.moMuc(i)) return false;
  d.theoMuc[d.muc] = [...d.daQua];
  d.muc = i;
  d.daQua = [...(d.theoMuc[i] || [])];
  if (d.luot || d.dangChoi) Sv.ketLuot(false); // đang đi dở thì bỏ lượt (màn hình đã hỏi trước)
  else { d.moDau = 0; d.tram = null; Sv.ghi(); } // chưa đi lượt nào: giữ nguyên cấp, sao, đá đã mua
  return true;
};

// ---------- máu, sát thương ----------
const doKho = IK.doKho;
IK.doKho = (n) => { const k = doKho(n), m = IK.mucDo(); return { n: k.n, mau: k.mau * m.mau, st: k.st * m.st, trum: Math.round(k.trum * m.mau) }; };
IK.hoiMauHeSo = () => (IK.Game?.canh === 'dinh' ? 1 : IK.mucDo().hoi);

// ---------- tật của quái ----------
const TAT = IK.TAT = {
  no: { ten: 'Nổ xác', mau: '#ff7a3a', muc: 1 },
  khien: { ten: 'Khiên mực', mau: '#7ff0ff', muc: 1 },
  nhanh: { ten: 'Cuồng', mau: '#ffe95a', muc: 1 },
  hoi: { ten: 'Liền da', mau: '#7dffa0', muc: 1 },
  doc: { ten: 'Vũng độc', mau: '#b070e8', muc: 1 },
  an: { ten: 'Lẩn bóng', mau: '#8a84f0', muc: 2 },
  gai: { ten: 'Gai mực', mau: '#ff5a9a', muc: 2 },
  hut: { ten: 'Hút máu', mau: '#ff3a5a', muc: 2 },
};
function chonTat() {
  const m = IK.mucDo();
  if (Math.random() >= m.tat) return null;
  const ds = IK.xao(Object.keys(TAT).filter((k) => TAT[k].muc <= D().muc));
  return ds.slice(0, Math.random() < m.hai ? 2 : 1);
}
const co = (m, k) => !!m.tat2?.includes(k);

function vungDoc(x, y, sat) {
  IK.vfx({ dur: 4, x, y, t2: 0.5, up(dt, a) {
    a.t2 -= dt;
    if (a.t2 <= 0 && G.P && Math.abs(G.P.x - x) < 22 && Math.abs(G.P.y - y) < 8) { a.t2 = 0.6; IK.dau({ sat, tuX: x, loai: 'doc' }); }
  }, ve(g, a) {
    g.save(); g.globalAlpha = Math.min(1, (a.dur - a.t) * 1.5) * 0.75; g.fillStyle = '#5a2a8a'; g.beginPath(); g.ellipse(x, y - 1, 22 * Math.min(1, a.t * 4), 4, 0, 0, 7); g.fill();
    g.fillStyle = '#c890ff'; for (let i = 0; i < 3; i++) { const k = (a.t * 1.6 + i / 3) % 1; g.beginPath(); g.arc(x - 12 + i * 12, y - 2 - k * 9, 1.6 * (1 - k), 0, 7); g.fill(); } g.restore();
  } });
}
function noXac(x, y, sat) {
  IK.bao({ kieu: 'tron', x, y, r: 40, t: 0.7 });
  IK.vfx({ dur: 0.7, ve() {}, het() {
    IK.hu('thienThach', x, y + 12, 1); IK.vong(x, y, '#ff7a3a', 46, 5, 0.35); IK.hat('lua', x, y, '#ff7a3a', 22, 160, 0.6); IK.Am.phat('noXac'); IK.rungMan(3);
    if (G.P && Math.hypot(G.P.x - x, G.P.y - 14 - y) < 44) IK.dau({ sat, tuX: x, loai: 'moi' });
  } });
}

const taoQuai = IK.taoQuai;
IK.taoQuai = (so, x, y, o = {}) => {
  const m = taoQuai(so, x, y, o);
  if (o.trieu || o.co || o.khongTat) return m;
  const tat = chonTat();
  if (!tat) return m;
  m.tat2 = tat;
  if (co(m, 'nhanh')) m.nhip = 1.5;
  if (co(m, 'khien')) m.lopKhien = 2;
  const chet = m.khiChet;
  if (co(m, 'no') || co(m, 'doc')) m.khiChet = (q, don) => {
    chet?.(q, don);
    if (co(q, 'no')) noXac(q.x, q.y - q.h / 2, q.dmg * 1.2);
    if (co(q, 'doc')) vungDoc(q.x, q.y, q.dmg * 0.4);
  };
  return m;
};

// khiên mực: nuốt trọn một đòn tay hay chiêu, đợi 4 giây không bị đánh thì đầy lại
IK.khienQuai = (m, o) => {
  if (!(m.lopKhien > 0) || (o.src !== 'don' && o.src !== 'chieu')) return false;
  m.lopKhien--; m.biDanhLuc = G.t;
  IK.Am.phat('khienMuc'); IK.vong(m.x, m.y - m.h / 2, '#7ff0ff', m.h * 0.8, 3, 0.25); IK.chu(m.x, m.y - m.h - 6, 'Khiên!', '#7ff0ff', 9);
  return true;
};
IK.khiQuaiBiDanh = (m, o) => {
  m.biDanhLuc = G.t;
  if (co(m, 'gai') && o.src === 'don' && G.t - (m.gaiLuc ?? -9) > 2.5) {
    m.gaiLuc = G.t; IK.Am.phat('gaiMuc');
    for (let i = 0; i < 6; i++) { const a = i * Math.PI / 3 + 0.5; IK.danQuai({ x: m.x, y: m.y - m.h / 2, vx: Math.cos(a) * 95, vy: Math.sin(a) * 95, sat: m.dmg * 0.55, mau: '#ff5a9a', r: 3.5, t: 1.1, nguon: m }); }
  }
};
IK.khiTrungNguoi = (nguon, sat) => {
  const m = nguon?.nguon || nguon;
  if (m && co(m, 'hut') && m.hp > 0) { m.hp = Math.min(m.hpMax, m.hp + Math.max(sat * 3, m.hpMax * 0.2)); IK.hat('sao', m.x, m.y - m.h / 2, '#ff3a5a', 10, 50, 0.6); }
};

const buocQuai = IK.buocQuai;
IK.buocQuai = (dt) => {
  buocQuai(dt);
  const P = G.P;
  for (const m of G.mobs) {
    if (!m.tat2 || m.boss || m.hp <= 0 || !m.thuc || m.xuatHien > 0) continue;
    if (co(m, 'hoi') && m.hp < m.hpMax && G.t - (m.biDanhLuc ?? -9) > 2.5) { m.hp = Math.min(m.hpMax, m.hp + m.hpMax * 0.07 * dt); if (Math.random() < dt * 5) IK.hat('sao', m.x, m.y - m.h / 2, '#7dffa0', 1, 20, 0.5); }
    if (co(m, 'khien') && m.lopKhien < 2 && G.t - (m.biDanhLuc ?? -9) > 4) { m.lopKhien = 2; IK.vong(m.x, m.y - m.h / 2, '#7ff0ff', m.h * 0.8, 2, 0.35); }
    if (co(m, 'doc') && m.dat && (m.docT = (m.docT ?? 2) - dt) <= 0) { m.docT = 3.2; vungDoc(m.x, m.y, m.dmg * 0.35); }
    // lẩn bóng: bốc khói rồi hiện ra sau lưng người chơi
    if (co(m, 'an') && !(m.st_choang > 0)) {
      m.anT = (m.anT ?? 3 + Math.random() * 3) - dt;
      if (m.anT <= 0) {
        m.anT = 5 + Math.random() * 2;
        const x = P.x - P.dir * 46;
        if (Math.abs(m.x - P.x) < 260 && P.dat && !IK.dac(x, P.y - m.h / 2) && (m.bay || IK.dungDuoc(x, P.y + 1))) {
          IK.hu('tan', m.x, m.y); IK.Am.phat('lanBong');
          m.x = x; m.y = m.bay ? P.y - 20 : P.y; m.vx = m.vy = 0; m.dir = P.dir; IK.QC.vao(m, 'cho', 0.55);
          IK.hu('tan', m.x, m.y); IK.vong(m.x, m.y - m.h / 2, '#8a84f0', 30, 3, 0.4);
        }
      }
    }
  }
};

const veQuai = IK.veQuai;
IK.veQuai = (g, m) => {
  if (m.tat2 && m.hp > 0 && !m.boss && !(m.xuatHien > 0)) {
    g.save(); g.globalAlpha = 0.55 + 0.25 * Math.sin(G.t * 5 + m.lech); g.lineWidth = 1.2;
    m.tat2.forEach((k, i) => { g.strokeStyle = TAT[k].mau; g.beginPath(); g.ellipse(m.x, m.y - 1 - i * 3, m.w / 2 + 4 + i * 3, 3.5 + i, 0, 0, 7); g.stroke(); });
    if (m.lopKhien > 0) { g.strokeStyle = '#7ff0ff'; g.beginPath(); g.ellipse(m.x, m.y - m.h / 2, m.w / 2 + 5, m.h / 2 + 5, 0, 0, 7); g.stroke(); }
    g.restore();
  }
  veQuai(g, m);
  if (m.tat2 && m.hp > 0 && !m.boss && G.P && Math.abs(m.x - G.P.x) < 130) m.tat2.forEach((k, i) => IK.chuVien(g, TAT[k].ten, m.x, m.y - m.h - 12 - i * 8, 6, TAT[k].mau));
};

// ---------- trùm ở mức Vừa và Khó ----------
function mucRoi(m, x) { // giọt mực lớn rơi xuống chỗ đã báo
  const san = m.A.san;
  IK.bao({ kieu: 'o', x: x - 18, y: san - 14, w: 36, h: 14, t: 0.9 });
  IK.vfx({ dur: 0.9, ve(g, a) {
    const k = a.t / a.dur, y = san - 190 + 190 * k * k;
    g.fillStyle = '#0b0816'; g.beginPath(); g.ellipse(x, y - 8, 7, 11, 0, 0, 7); g.fill(); g.fillStyle = m.mau || '#8a84f0'; g.beginPath(); g.arc(x - 2, y - 10, 2.5, 0, 7); g.fill();
  }, het() {
    if (m.hp <= 0 || G.boss !== m) return;
    IK.hat('muc', x, san - 4, '#0a0618', 16, 130, 0.6); IK.vong(x, san - 6, m.mau || '#8a84f0', 30, 4, 0.3); IK.Am.phat('mucRoi'); IK.rungMan(3);
    if (G.P && Math.abs(G.P.x - x) < 24 && G.P.y > san - 40) IK.dau({ sat: m.dmg, tuX: x, loai: 'moi' });
  } });
}
const buocTrum = IK.buocTrum;
IK.buocTrum = (dt) => {
  const m = G.boss, muc = D().muc;
  if (m && muc > 0) m.nhip = muc === 2 ? (m.hp < m.hpMax * 0.3 ? 1.35 : 1.15) : 1;
  buocTrum(dt);
  if (!m || G.boss !== m || muc === 0 || m.hp <= 0 || m.st === 'ngu' || m.bienHinh > 0 || !G.P || G.P.hp <= 0) return;
  const P = G.P, A = m.A, trong = (x) => IK.kep(x, A.x0 + 20, A.x1 - 20);
  if ((m.roiT = (m.roiT ?? 5) - dt) <= 0) {
    m.roiT = muc === 2 ? 4.5 : 7.5;
    for (const lech of muc === 2 ? [0, -74, 74] : [0]) mucRoi(m, trong(P.x + lech));
  }
  if (muc < 2) return;
  if (m.gd === 2 && (m.vongT = (m.vongT ?? 6) - dt) <= 0) {
    m.vongT = 8; IK.Am.phat('gaiMuc');
    for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6; IK.danQuai({ x: m.x, y: m.y - m.h / 2, vx: Math.cos(a) * 100, vy: Math.sin(a) * 100, sat: m.dmg * 0.6, mau: m.mau, r: 4, t: 2.4, xuyenTuong: true, nguon: m }); }
  }
  if ((m.deT = (m.deT ?? 9) - dt) <= 0) {
    m.deT = 15;
    const ds = IK.AI[G.run.ai.so - 1].quai;
    if (G.mobs.filter((q) => !q.boss && q.hp > 0).length < 2) for (const x of [A.x0 + 50, A.x1 - 50]) IK.themMob(IK.chon(ds), x, A.san, { thuc: true, trieu: true });
  }
};
const haQuai = IK.Game.haQuai;
IK.Game.haQuai = (m, o) => {
  if (m.boss && G.run && !m.roiHet) { m.roiHet = true; G.bao.length = 0; }
  haQuai(m, o);
};

// ---------- giao diện: chọn mức ở bản đồ ----------
const { el, p, nut, hang } = UI.cong;
document.head.append(el('style', '', '.mucdo button.dang{outline:2px solid #ffd877;outline-offset:1px}.mucdo button:disabled{opacity:.45}'));
function thanhMuc() {
  const d = D();
  const doi = (i) => {
    const lam = () => { Sv.doiMuc(i); UI.man = null; UI.mo('banDo'); };
    if (d.luot || d.dangChoi) UI.hoi('Đổi mức độ?', 'Lượt đang đi sẽ kết thúc, vũ khí và sách về đầu.', 'Đổi mức', 'Thôi', lam, () => { UI.man = null; UI.mo('banDo'); });
    else lam();
  };
  const nuts = IK.MUC.map((m, i) => {
    const mo = Sv.moMuc(i), b = nut(mo ? m.ten : `${m.ten} (khóa)`, () => { if (i !== d.muc) doi(i); }, { tat: !mo });
    if (i === d.muc) b.classList.add('dang');
    return b;
  });
  const khoa = [1, 2].find((i) => !Sv.moMuc(i));
  return el('div', 'mucdo', hang(...nuts),
    p(`Mức ${IK.mucDo().ten}: ${IK.mucDo().mo}`, 'giua'),
    khoa ? p(`Hạ trùm cuối (${IK.CUOI.map((s) => IK.AI[s - 1].tenTrum).join(' hoặc ')}) ở mức ${IK.MUC[khoa - 1].ten} để mở mức ${IK.MUC[khoa].ten}.`, 'nho mo giua') : null);
}
const banDo = UI.MAN.banDo;
UI.MAN.banDo = (ts) => {
  banDo(ts);
  const cho = document.querySelector('#bang .nhanh') || document.querySelector('#bang .duong');
  cho?.parentElement.prepend(thanhMuc());
  const than = document.querySelector('#bang .than');
  if (than && !D().luot) than.scrollTop = 0;
};
})();
