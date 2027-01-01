// Khung trùm: bảng IK.TRUM[id]. Trùm chung một vòng: xuất hiện, chọn đòn theo giai đoạn, lấy đà có dấu báo, đánh, nghỉ.
(() => {
'use strict';
const IK = window.IK;
const G = IK.G;
const { kep } = IK;

IK.TRUM = {};
// def: {ten, w, h, khung:[w,h,ox,oy], ve(B, m, s), don: [{ten, gd (giai đoạn tối thiểu 1|2), bao (giây), dai, nghi, khoiDong(m,c), buoc(m,dt,c,s), xong(m)}],
//       tren(g, m) vẽ thêm, sau(g, m) vẽ sau lưng, khiGD2(m), ai(m, dt, c) di chuyển khi rảnh, bay, khoiTao(m)}
IK.themTrum = (id, def) => { IK.TRUM[id] = { id, ...def }; };

IK.taoTrum = (id) => {
  const def = IK.TRUM[id], A = G.M.trum, dk = IK.doKho(G.run.n);
  const m = {
    boss: true, def, ten: def.ten, lop: 'trum', w: def.w, h: def.h, x: A.x1 - 150, y: A.san, x0: A.x1 - 150, y0: A.san, vx: 0, vy: 0, dir: -1, bay: !!def.bay,
    hp: dk.trum, hpMax: dk.trum, tre: 1, st: 'ngu', tt: 0, t0: 1, gd: 1, don: null, lanDon: 0, trang: 0, lech: 0, buoc: 0, mau: def.mau,
    dmg: 14 * dk.st, dmgNang: 24 * dk.st, A, khangKhung: 0, cuoi: -1,
  };
  def.khoiTao?.(m);
  G.mobs.push(m);
  G.boss = m;
  return m;
};

const chonDon = (m) => {
  const ds = m.def.don.filter((d) => d.gd <= m.gd && (!d.duoc || d.duoc(m)));
  let i = Math.random() * ds.length | 0;
  if (ds.length > 1 && ds[i] === m.donTruoc) i = (i + 1) % ds.length;
  return ds[i];
};

IK.buocTrum = (dt) => {
  const m = G.boss;
  if (!m) return;
  if (m.hp <= 0) { m.chet -= dt * 0.23; return; }
  const P = G.P, A = m.A;
  m.trang -= dt;
  m.netT -= dt; if (m.netT <= 0) m.net = 0;
  if (m.st === 'ngu') { // cảnh xuất hiện, bấm đánh để bỏ qua
    if (P.x > A.x0 + 120 && !m.hien) { m.hien = 2.4; IK.Am.phat('ra_' + Object.keys(IK.TRUM).find((q) => IK.TRUM[q] === m.def)); IK.rungMan(4); G.tenTrum = { ten: m.ten, t: 2.4 }; }
    if (m.hien) { m.hien -= dt; if (G.bam.danh > 0 && m.hien < 2) { G.bam.danh = 0; m.hien = 0; G.tenTrum = null; } if (m.hien <= 0) { m.st = 'nghi'; m.tt = 0.6; m.hien = 0.001; } }
    m.batTu = m.st === 'ngu';
    return;
  }
  m.batTu = m.bienHinh > 0 || !!m.anThan;
  IK.buocTrangThai(m, dt);
  if (m.hp <= 0) return;
  m.tre += (m.hp / m.hpMax - m.tre) * Math.min(1, dt * 4);
  let k = (m.st_cham > 0 ? 1 - (m.chamK || 0.4) * 0.5 : 1) * (m.nhip || 1);
  const ddt = dt * k;
  m.buoc += ddt;
  if (m.bienHinh > 0) { m.bienHinh -= dt; if (Math.random() < 0.7) IK.hat('lua', m.x + (Math.random() - 0.5) * m.w, m.y - Math.random() * m.h, m.mau, 1, 60, 0.6); return; }
  if (m.gd === 1 && m.hp <= m.hpMax / 2) { // đổi giai đoạn
    m.gd = 2; m.bienHinh = 1.4; m.don?.xong?.(m); m.don = null; m.st = 'nghi'; m.tt = 0.5; G.shots.length = 0;
    IK.Am.phat('gd_' + Object.keys(IK.TRUM).find((q) => IK.TRUM[q] === m.def)); IK.rungMan(6); IK.loe(m.mau, 0.12); IK.vong(m.x, m.y - m.h / 2, m.mau, 120, 6, 0.8); IK.chu(m.x, m.y - m.h - 10, 'Nổi giận!', '#ff8a4a', 14);
    m.def.khiGD2?.(m);
    return;
  }
  m.def.luon?.(m, ddt);
  if (m.st_choang > 0) return;
  const c = { P, dx: P.x - m.x, xa: Math.abs(P.x - m.x), A };
  m.tt -= ddt;
  if (m.st === 'nghi') {
    m.dir = Math.sign(c.dx) || m.dir;
    m.def.ai?.(m, ddt, c);
    if (m.tt <= 0) {
      const d = chonDon(m);
      m.don = m.donTruoc = d; m.st = 'gong'; m.tt = m.t0 = Math.max(0.6, d.bao ?? 0.7); m.trung = false; m.tam = {};
      IK.Am.phat('canhNang');
      d.khoiDong?.(m, c);
    }
  } else if (m.st === 'gong') {
    m.don.gong?.(m, ddt, c);
    if (m.tt <= 0) { m.st = 'danh'; m.tt = m.t0 = m.don.dai ?? 0.5; m.don.danh?.(m, c); }
  } else if (m.st === 'danh') {
    m.don.buoc?.(m, ddt, c, 1 - m.tt / m.t0);
    if (m.tt <= 0) { m.don.xong?.(m); m.st = 'nghi'; m.tt = (m.don.nghi ?? 1.1) * (m.gd === 2 ? 0.75 : 1); m.don = null; }
  }
  if (!m.bay) m.x = kep(m.x, A.x0 + m.w / 2, A.x1 - m.w / 2);
};

// công cụ cho trùm
IK.TC = {
  cham(m, x, y, w, h, sat) { // hộp giữa đáy (x, y)
    if (m.trung) return false;
    if (IK.chamNguoi(x, y, w, h)) m.trung = IK.dau({ sat: sat ?? m.dmg, tuX: x, nguon: m, loai: 'cham' });
    return m.trung;
  },
  // cột nguy hiểm: báo t giây rồi nổ
  cot(m, x, w, h, t, sat, hieu) {
    const y = m.A.san;
    IK.bao({ x: x - w / 2, y: y - h, w, h, t, no: () => { if (IK.chamNguoi(x, y, w, h)) IK.dau({ sat: sat ?? m.dmgNang, tuX: x, loai: 'cham' }); hieu?.(x, y); IK.rungMan(2); } });
  },
  vung(x, y, w, h, t, sat, hieu) { // vùng bất kỳ: (x, y) góc trái trên
    IK.bao({ x, y, w, h, t, no: () => { const P = G.P; if (P.x + 6 > x && P.x - 6 < x + w && P.y > y && P.y - 28 < y + h) IK.dau({ sat, tuX: x + w / 2, loai: 'cham' }); hieu?.(); } });
  },
  song(m, x, v, sat) { // sóng chạy trên sàn: nhảy qua hoặc né
    const s = { x, t: 2.4, trung: false };
    IK.vfx({ dur: 2.4, up(dt, a) { s.x += v * dt; if (s.x < m.A.x0 || s.x > m.A.x1) a.t = a.dur; if (!s.trung && Math.abs(G.P.x - s.x) < 9 && G.P.y > m.A.san - 14) s.trung = IK.dau({ sat: sat ?? m.dmg, tuX: s.x - v * 0.1, loai: 'moi' }); if (Math.random() < dt * 30) IK.bui(s.x, m.A.san, 1); }, ve(g) { IK.quang(g, s.x, m.A.san - 5, 18, '255,100,40', 0.7); for (let i = 0; i < 4; i++) { g.fillStyle = i ? m.mau : '#fff0e0'; g.fillRect(s.x - Math.sign(v) * i * 5 - 2, m.A.san - (13 - i * 3), 4, 13 - i * 3); } } });
  },
  roiDa(m, x, t = 0.8, sat, mau = '#8a7a70') { // vật rơi từ trên
    const san = m.A.san;
    IK.bao({ kieu: 'tron', x, y: san - 3, r: 14, t });
    IK.vfx({ dur: t, ve(g, a) { const k = a.t / a.dur, y = san - 190 + k * k * 184; g.fillStyle = '#0b0816'; g.beginPath(); g.arc(x, y, 9, 0, 7); g.fill(); g.fillStyle = mau; g.beginPath(); g.arc(x, y, 7.5, 0, 7); g.fill(); g.fillStyle = 'rgba(255,255,255,.3)'; g.fillRect(x - 4, y - 5, 4, 3); }, het() { if (IK.chamNguoi(x, san, 26, 26)) IK.dau({ sat: sat ?? m.dmg, tuX: x, loai: 'cham' }); IK.hat('manh', x, san - 4, mau, 10, 120, 0.5, -Math.PI / 2, 2.4); IK.bui(x, san, 8); IK.rungMan(2); IK.Am.phat('voGo'); } });
  },
  // gọi phụ trợ
  goi(m, so, x, y) { if (G.mobs.filter((q) => !q.boss && q.hp > 0).length >= 5) return null; const q = IK.themMob(so, x, y, { thuc: true, trieu: true }); return q; },
};

IK.veTrum = (g) => {
  const m = G.boss;
  if (!m) return;
  const def = m.def;
  if (!m.B) { const [w, h, ox, oy] = def.khung; m.B = IK.pix(w, h, ox, oy); }
  const B = m.B, s = { t: G.t, st: m.hp <= 0 ? 'chet' : m.st, k: m.t0 ? kep(1 - m.tt / m.t0, 0, 1) : 0, don: m.don?.ten, gd: m.gd, buoc: m.buoc };
  def.sau?.(g, m, s);
  if (m.anThan) { def.tren?.(g, m, s); return; }
  B.xoa();
  def.ve(B, m, s);
  B.xong('#0b0816', def.sang || '#ffd0a0', null, m.trang > 0);
  g.fillStyle = 'rgba(2,1,8,.45)'; g.beginPath(); g.ellipse(m.x, m.A.san + 1.5, m.w / 2, 3.5, 0, 0, 7); g.fill();
  if (m.st === 'gong') IK.quang(g, m.x, m.y - m.h / 2, m.h, '255,70,20', 0.3 + 0.2 * s.k);
  if (m.gd === 2) IK.quang(g, m.x, m.y - m.h / 2, m.h * 0.8, IK.rgb(def.mau), 0.22);
  const run = m.st === 'gong' ? Math.sin(G.t * 60) * 0.8 : m.bienHinh > 0 ? Math.sin(G.t * 90) * 2 : 0;
  if (m.hp <= 0) { IK.veChet(g, m, B, 1 - m.chet / 0.55, m.A.san); return; }
  if (m.st === 'ngu' && m.hien > 0.01 && IK.veCanhTrum(g, m, B, 'ra', 1 - m.hien / IK.DAI_RA)) return;
  if (m.bienHinh > 0 && IK.veCanhTrum(g, m, B, 'gd', 1 - m.bienHinh / IK.DAI_GD)) return;
  if (m.st === 'ngu') { g.globalAlpha = m.hien ? kep(1 - (m.hien - 1.4), 0.25, 1) : 0.25; }
  if (m.mo !== undefined) g.globalAlpha = m.mo;
  IK.dan(g, B, m.x + run, m.y, m.dir);
  g.globalAlpha = 1;
  def.tren?.(g, m, s);
  if (m.st_cham > 0) { g.fillStyle = 'rgba(80,160,255,.5)'; g.fillRect(m.x - m.w / 2, m.A.san - 1, m.w, 2); }
  if (m.st_chay > 0 && Math.random() < 0.6) IK.hat('lua', m.x + (Math.random() - 0.5) * m.w, m.y - Math.random() * m.h, '#ff6a2a', 1, 14, 0.5);
  if (m.st_doc > 0 && Math.random() < 0.25) IK.hat('bong', m.x + (Math.random() - 0.5) * m.w, m.y - Math.random() * m.h, '#b070e8', 1, 8, 0.6);
  for (let i = 0; i < (m.net || 0); i++) { g.fillStyle = '#0b0816'; g.fillRect(m.x - (m.net * 6) / 2 + i * 6 - 0.5, m.y - m.h - 14, 5, 8); g.fillStyle = '#9a90ff'; g.fillRect(m.x - (m.net * 6) / 2 + i * 6 + 0.5, m.y - m.h - 13, 3, 6); }
};

// ---------- Mộc Tinh ----------
const reDam = (x, y) => { // rễ đâm lên
  IK.vfx({ dur: 0.55, ve(g, a) { const k = a.t < 0.1 ? a.t / 0.1 : a.t > 0.35 ? 1 - (a.t - 0.35) / 0.2 : 1, c = 52 * k; for (const [dx, h, w] of [[0, 1, 6], [-7, 0.6, 4], [7, 0.7, 4]]) { g.fillStyle = '#0b0816'; g.beginPath(); g.moveTo(x + dx - w - 1, y); g.lineTo(x + dx + dx * 0.4, y - c * h - 2); g.lineTo(x + dx + w + 1, y); g.fill(); g.fillStyle = '#6a4626'; g.beginPath(); g.moveTo(x + dx - w, y); g.lineTo(x + dx + dx * 0.4, y - c * h); g.lineTo(x + dx + w, y); g.fill(); g.fillStyle = '#a87a4c'; g.fillRect(x + dx - w * 0.4, y - c * h * 0.5, 1.5, c * h * 0.5); } } });
  IK.hat('manh', x, y - 2, '#8a6a48', 6, 110, 0.5, -Math.PI / 2, 1.6); IK.Am.phat('voGo');
};
IK.themTrum('mocTinh', {
  ten: 'Mộc Tinh', w: 58, h: 92, khung: [240, 210, 120, 200], mau: '#6ac070', sang: '#c8f0a0',
  ai(m, dt, c) { if (c.xa > 90) m.x += m.dir * 18 * dt; },
  don: [
    { ten: 're', gd: 1, bao: 0.75, dai: 0.5, nghi: 1, khoiDong(m, c) { const xs = [c.P.x, c.P.x - 42, c.P.x + 42]; if (m.gd === 2) xs.push(c.P.x - 84, c.P.x + 84); for (const x of xs) IK.TC.cot(m, kep(x, m.A.x0 + 8, m.A.x1 - 8), 22, 52, 0.75, m.dmg, reDam); } },
    { ten: 'quat', gd: 1, bao: 0.7, dai: 0.35, nghi: 1.2,
      khoiDong(m) { IK.bao({ x: m.dir > 0 ? m.x : m.x - 100, y: m.A.san - 30, w: 100, h: 30, t: 0.7 }); },
      danh(m) { IK.Am.phat('vungNang'); IK.rungMan(3); },
      buoc(m) { IK.TC.cham(m, m.x + m.dir * 52, m.A.san, 96, 30, m.dmgNang); IK.bui(m.x + m.dir * (30 + Math.random() * 60), m.A.san, 2); } },
    { ten: 'la', gd: 1, bao: 0.65, dai: 0.4, nghi: 0.9, danh(m, c) { IK.Am.phat('thoi'); for (let i = -2; i <= 2; i++) { const x = m.x + m.dir * 14, y = m.y - 70, a = Math.atan2(c.P.y - 16 - y, c.P.x - x) + i * 0.22; IK.danQuai({ x, y, vx: Math.cos(a) * 120, vy: Math.sin(a) * 120, sat: m.dmg * 0.7, mau: '#7ad080', nguon: null }); } } },
    { ten: 'qua', gd: 1, bao: 0.8, dai: 0.3, nghi: 1.3, duoc: (m) => m.lanDon++ % 2 === 0, danh(m, c) { for (const d of [-60, 0, 60]) IK.TC.roiDa(m, kep(c.P.x + d + (Math.random() - 0.5) * 30, m.A.x0 + 16, m.A.x1 - 16), 0.9, m.dmg, '#7a5434'); } },
  ],
  khiGD2(m) { // ba rễ con hồi máu cho trùm, phải chặt
    m.reCon = [];
    for (const x of [m.A.x0 + 90, (m.A.x0 + m.A.x1) / 2, m.A.x1 - 70]) m.reCon.push(IK.themVat({ x, y: m.A.san, w: 16, h: 30, hp: 70 * IK.doKho(G.run.n).mau, trum: true, ve(g, v) { const t = G.t * 3 + v.x; g.strokeStyle = '#0b0816'; g.lineWidth = 8; g.lineCap = 'round'; const ve = () => { g.beginPath(); g.moveTo(v.x, v.y); g.quadraticCurveTo(v.x + Math.sin(t) * 8, v.y - 16, v.x + Math.sin(t * 1.3) * 5, v.y - 30); g.stroke(); }; ve(); g.strokeStyle = v.trang > 0 ? '#ffffff' : '#7a5434'; g.lineWidth = 5; ve(); g.lineCap = 'butt'; g.fillStyle = '#8aff9a'; g.beginPath(); g.arc(v.x + Math.sin(t * 1.3) * 5, v.y - 30, 3.5, 0, 7); g.fill(); IK.quang(g, v.x, v.y - 28, 14, '120,255,140', 0.6); } }));
  },
  luon(m, dt) {
    if (!m.reCon) return;
    const song = m.reCon.filter((v) => v.hp > 0);
    if (song.length) m.hp = Math.min(m.hpMax / 2, m.hp + m.hpMax * 0.006 * song.length * dt);
    m.tHoi = (m.tHoi || 0) + dt;
    if (m.tHoi > 0.25) { m.tHoi = 0; for (const v of song) IK.vfx({ dur: 0.5, ve(g, a) { const k = a.t / a.dur; IK.quang(g, v.x + (m.x - v.x) * k, v.y - 28 + (m.y - 50 - v.y + 28) * k - Math.sin(k * Math.PI) * 24, 6, '130,255,150', 1 - k * 0.5); } }); }
  },
  ve(B, m, s) {
    const t = s.t, gong = s.st === 'gong', danh = s.st === 'danh', k = gong ? IK.em(s.k * 1.4) : 0;
    const vo = '#5a3c24', toi = '#3a2414', sang = '#8a6238', la = m.gd === 2 ? '#2c5a44' : '#2a6a3c', la2 = m.gd === 2 ? '#4a8a58' : '#4a9a50';
    for (const [x0, x1, y1, r] of [[-22, -52, -2, 9], [-8, -30, -1, 7], [14, 34, -2, 8], [24, 54, -1, 8]]) B.xuong(x0, -30, (x0 + x1) / 2, -12 + Math.sin(t * 2 + x1) * 2, r, r * 0.7, toi).xuong((x0 + x1) / 2, -12 + Math.sin(t * 2 + x1) * 2, x1, y1, r * 0.7, 2.5, toi);
    // tán lá
    for (const [x, y, r] of [[-46, -148, 26], [-10, -172, 32], [32, -156, 28], [50, -128, 20], [-58, -118, 19]]) { const d = Math.sin(t * 1.6 + x) * 2; B.elip(x + d, y, r, r * 0.8, la).elip(x + d - 6, y - 7, r * 0.6, r * 0.45, la2); }
    // cành tay
    const canh = (goc, a, col, r) => { const gx = goc[0] + Math.cos(a) * 38, gy = goc[1] + Math.sin(a) * 38, ex = gx + Math.cos(a + 0.5) * 36, ey = gy + Math.sin(a + 0.5) * 36; B.xuong(goc[0], goc[1], gx, gy, r, r * 0.75, col).xuong(gx, gy, ex, ey, r * 0.75, 3, col); for (const d of [-0.6, 0, 0.6]) B.xuong(ex, ey, ex + Math.cos(a + 0.5 + d) * 13, ey + Math.sin(a + 0.5 + d) * 13, 2.5, 0.8, col); B.elip(gx, gy - 7, 8, 5, la2); };
    let a1 = 2.5 + Math.sin(t * 1.4) * 0.08;
    let a2 = 0.5 + Math.sin(t * 1.4 + 2) * 0.08;
    if (s.don === 'quat') { if (gong) a2 = 0.5 - k * 2.5; else if (danh) a2 = -2 + IK.em(s.k * 2.4) * 2.7; }
    if (s.don === 're') { a1 = 2.5 - k * 0.7; a2 = 0.5 + k * 0.6; }
    if (s.don === 'la' || s.don === 'qua') { a1 = 3.6; a2 = -0.5; }
    canh([-20, -100], a1, toi, 11);
    // thân
    B.da([[-30, -22], [30, -22], [24, -70], [28, -122], [6, -140], [-22, -128], [-26, -76]], vo);
    B.da([[-22, -28], [-8, -28], [-12, -80], [-8, -126], [-20, -116], [-19, -70]], sang);
    for (let i = 0; i < 6; i++) B.xuong(-18 + i * 8, -26 - (i % 3) * 9, -14 + i * 7, -66 - (i % 2) * 20, 1.2, 0.6, toi);
    // mặt
    const my = -100 + (gong ? Math.sin(t * 30) : 0);
    B.elip(8, my + 4, 17, 17, toi);
    const mat = gong || danh ? '#ff6a28' : m.gd === 2 ? '#aaff60' : '#ffe070';
    for (const x of [0, 15]) { B.elip(x, my - 2, 4.5, 3.5, mat).diem(x, my - 4, '#ffffff', 2, 2); B.xuong(x - 6, my - 10 - (x ? 0 : k * 2), x + 6, my - 7 - k * 2, 2, 1.4, sang); }
    const ha = gong ? 4 + k * 8 : danh ? 10 : 4 + Math.sin(t * 2);
    B.elip(9, my + 13, 10, ha / 2 + 1, '#0c0604');
    for (let i = 0; i < 4; i++) B.da([[1 + i * 4.6, my + 12 - ha / 2], [4 + i * 4.6, my + 12 - ha / 2], [2.5 + i * 4.6, my + 16 - ha / 2]], '#d8c8a0');
    B.da([[-2, my + 18], [20, my + 18], [14, my + 34 + Math.sin(t * 2) * 2], [6, my + 26], [1, my + 36]], '#6a8a4a'); // râu rêu
    if (m.gd === 2) for (const [x, y] of [[-14, -60], [12, -46], [-4, -84]]) B.xuong(x, y, x + 8, y - 16, 2, 0.6, '#8aff70');
    canh([22, -96], a2, vo, 12);
    for (const [x, y] of [[-24, -140], [24, -168]]) B.elip(x + Math.sin(t * 2 + x), y + 26, 3, 4, '#e8c060');
  },
});
})();
