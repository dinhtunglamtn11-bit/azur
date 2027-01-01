// Khung quái: bảng IK.QUAI[số] = {ten, lop, ...}; hành vi dùng chung ở IK.AI_QUAI. Thêm quái không cần sửa file này.
(() => {
'use strict';
const IK = window.IK;
const G = IK.G;
const { kep } = IK;

IK.QUAI = {};
// def: {ten, lop: 'nhe'|'vua'|'nang'|'bay'|'xa', w, h (cỡ đơn vị màn), khung: [rộng, cao, gốc x, gốc y] (điểm ảnh, 2 điểm = 1 đơn vị),
//       ve(B, m, s) vẽ vào B (s: {t, st, k (tiến độ lấy đà/đánh 0..1), buoc}), ai: tên hoặc hàm(m, dt, c), ...tham số ai, mau, khoiTao(m), khiChet(m,o)}
IK.themQuai = (so, def) => { IK.QUAI[so] = { ...def, soDan: def.so, so }; }; // "so" khai trong def là số viên đạn

// tạo một con quái tại (x, y) chân
IK.taoQuai = (so, x, y, o = {}) => {
  const def = IK.QUAI[so] || IK.QUAI[1];
  const lop = IK.LOP[def.lop], dk = IK.doKho(G.run?.n || 1), them = 1 + 0.08 * Math.max(0, (G.run?.mapSo || 1) - 1);
  const m = {
    def, so: def.so, ten: def.ten, lop: def.lop, x, y, x0: x, y0: y, vx: 0, vy: 0, dir: Math.random() < 0.5 ? -1 : 1,
    w: def.w, h: def.h, bay: def.lop === 'bay' || !!def.bay, mau: def.mau,
    hp: Math.round(lop.mau * (def.heMau || 1) * dk.mau * them), st: 'cho', tt: Math.random(), trang: 0, lech: Math.random() * 9, tre: 1, dmg: (def.st || lop.st) * dk.st * them,
    cd: 0.5 + Math.random(), trung: false, k: 0, buoc: 0, xuatHien: o.xuatHien ?? 0, khien: !!def.khien, giap: def.giap || 0, ...o,
  };
  m.hpMax = m.hp;
  def.khoiTao?.(m);
  return m;
};
IK.themMob = (so, x, y, o) => { const m = IK.taoQuai(so, x, y, { xuatHien: 0.4, ...o }); G.mobs.push(m); IK.hu('tan', x, y); IK.hat('muc', x, y - m.h / 2, '#0a0618', 12, 70, 0.5); return m; };

// ---------- công cụ cho hành vi ----------
const C = IK.QC = {
  // vào trạng thái mới, t giây
  vao(m, st, t) { m.st = st; m.tt = t; m.t0 = t || 1; m.trung = false; },
  // lấy đà (luôn >= 0,35 giây) có tiếng
  gong(m, t = 0.55) { C.vao(m, 'gong', Math.max(0.35, t)); IK.Am.phat('canh'); },
  // đi ngang, không đâm tường, không rơi mép (trừ khi roi = true)
  di(m, v, dt, roi) {
    if (!v) return true;
    const nx = m.x + v * dt, d = Math.sign(v);
    if (IK.trongKhe(nx, m.y - 1, m.w / 2) || IK.dac(nx + d * m.w / 2, m.y - 3) || IK.dac(nx + d * m.w / 2, m.y - m.h + 3)) return false;
    if (!m.bay && !roi && m.dat && !IK.dungDuoc(nx + d * m.w / 2, m.y + 1)) return false;
    m.x = nx;
    return true;
  },
  // đánh trúng người nếu người ở trong hộp trước mặt
  cham(m, xa, cao, sat, hat = true) {
    const P = G.P, cx = m.x + m.dir * xa / 2;
    if (m.trung || Math.abs(P.x - cx) > xa / 2 + 6 || P.y < m.y - cao || P.y - 28 > m.y + 6) return false;
    m.trung = IK.dau({ sat: sat ?? m.dmg, tuX: m.x, nguon: m, loai: 'cham', hat });
    return m.trung;
  },
  cham2(m, r, sat) { // chạm quanh thân
    const P = G.P;
    if (m.trung || Math.abs(P.x - m.x) > r + 6 || Math.abs((P.y - 14) - (m.y - m.h / 2)) > r + 12) return false;
    m.trung = IK.dau({ sat: sat ?? m.dmg, tuX: m.x, nguon: m, loai: 'cham' });
    return m.trung;
  },
  ban(m, o) { // bắn về phía người
    const P = G.P, x = m.x + (o.dx ?? m.dir * m.w / 2), y = m.y - (o.dy ?? m.h * 0.6), a = o.goc ?? Math.atan2(P.y - 16 - y, P.x - x), v = o.v ?? 130;
    return IK.danQuai({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, sat: o.sat ?? m.dmg, nguon: m, mau: m.mau, duoiHat: true, ...o, goc: undefined, v: undefined, dx: undefined, dy: undefined });
  },
  nem(m, o) { // ném vòng cung rơi đúng chỗ người
    const P = G.P, x = m.x, y = m.y - m.h, t = o.bay ?? 0.85, g = 420;
    return IK.danQuai({ x, y, vx: (P.x - x) / t, vy: (P.y - 10 - y - 0.5 * g * t * t) / t, g, sat: o.sat ?? m.dmg, nguon: m, mau: m.mau, t: t + 1, ...o });
  },
  roi(m, dt) { // trọng lực cho quái đất
    m.vy = Math.min(400, m.vy + 900 * dt);
    const y = m.y + m.vy * dt;
    m.dat = false;
    if (m.vy >= 0 && IK.dungDuoc(m.x, y + 0.5) && m.y <= Math.floor((y + 0.5) / IK.O) * IK.O + 1) { m.y = Math.floor((y + 0.5) / IK.O) * IK.O; m.vy = 0; m.dat = true; }
    else if (m.vy < 0 && IK.dac(m.x, y - m.h)) m.vy = 0;
    else m.y = y;
  },
  bayToi(m, x, y, v, dt) { // bay tới một điểm, né tường
    const dx = x - m.x, dy = y - m.y, d = Math.hypot(dx, dy) || 1, s = Math.min(d, v * dt);
    const nx = m.x + dx / d * s, ny = m.y + dy / d * s;
    if (!m.def.xuyenTuong && IK.trongKhe(nx, ny, m.w / 2)) { /* khe thấp: không vào */ } else if (m.def.xuyenTuong || !IK.dac(nx, ny - m.h / 2)) { m.x = nx; m.y = ny; } else if (!IK.dac(m.x, ny - m.h / 2)) m.y = ny; else if (!IK.dac(nx, m.y - m.h / 2)) m.x = nx;
  },
};

// ---------- hành vi dùng chung ----------
// c: {P, dx, dy (tới người), xa (khoảng cách ngang), thay (nhìn thấy)}
const AI = IK.AI_QUAI = {
  // đi tuần, thấy thì lấy đà rồi đánh tại chỗ hoặc lao. tham số: tocDo, duoi, tam, gong, lao (tốc độ), dai, sau
  can(m, dt, c) {
    const d = m.def;
    if (m.st === 'cho') {
      if (c.thay && c.xa < 190 && Math.abs(c.dy) < 60) {
        m.dir = Math.sign(c.dx) || 1;
        if (c.xa <= (d.tam ?? 40) && m.cd <= 0 && Math.abs(c.dy) < 36) return C.gong(m, d.gong ?? 0.55);
        if (c.xa > (d.tam ?? 40) - 8) { m.di = true; C.di(m, m.dir * (d.duoi ?? 45) * (m.nhanh || 1), dt); }
      } else { m.di = true; if (!C.di(m, m.dir * (d.tocDo ?? 20), dt) || Math.abs(m.x - m.x0) > 90) { m.dir = Math.sign(m.x0 - m.x) || -m.dir; } }
    } else if (m.st === 'gong') { if (m.tt <= 0) { C.vao(m, 'danh', d.dai ?? 0.3); d.khiDanh?.(m, c); IK.Am.phat('vung'); } }
    else if (m.st === 'danh') {
      if (d.lao) { m.di = true; C.di(m, m.dir * d.lao, dt); }
      if (m.tt > (d.dai ?? 0.3) * 0.25) C.cham(m, d.taoDon ?? (d.lao ? m.w / 2 + 6 : (d.tam ?? 40) + 4), m.h + 6);
      if (m.tt <= 0) C.vao(m, 'nghi', d.sau ?? 0.8);
    } else if (m.tt <= 0) { C.vao(m, 'cho', 0); m.cd = d.cd ?? 0.6; }
  },
  // bay lượn quanh chỗ cũ rồi bổ xuống. tham số: gong, v (tốc độ bổ)
  bayBo(m, dt, c) {
    const d = m.def;
    if (m.st === 'cho') {
      m.dir = Math.sign(c.dx) || 1;
      const gan = c.xa < 170 && Math.abs(c.dy) < 130;
      C.bayToi(m, gan ? c.P.x - m.dir * 62 : m.x0 + Math.sin(G.t + m.lech) * 30, (gan ? c.P.y - 58 : m.y0) + Math.sin(G.t * 3 + m.lech) * 6, gan ? (d.tocDo ?? 60) : 30, dt);
      if (gan && m.cd <= 0 && c.thay && c.xa < 110) C.gong(m, d.gong ?? 0.6);
    } else if (m.st === 'gong') {
      m.dir = Math.sign(c.dx) || 1;
      if (m.tt <= 0) { const a = Math.atan2(c.P.y - 14 - m.y, c.dx), v = d.v ?? 210; C.vao(m, 'danh', 0.55); m.vx = Math.cos(a) * v; m.vy = Math.sin(a) * v; IK.Am.phat('vung'); }
    } else if (m.st === 'danh') {
      const ny = m.y + m.vy * dt, nx = m.x + m.vx * dt;
      if (!IK.dac(nx, ny - 4) && !IK.trongKhe(nx, ny, m.w / 2)) { m.x = nx; m.y = ny; }
      C.cham2(m, m.w / 2 + 2);
      if (m.tt <= 0) { C.vao(m, 'cho', 0); m.cd = d.cd ?? 1.2; m.vx = m.vy = 0; }
    }
  },
  // giữ khoảng cách và bắn. tham số: gong, nhip, v, so (số viên), toe (góc tỏa), kieuDan, nem (ném vòng cung)
  banXa(m, dt, c) {
    const d = m.def;
    m.dir = Math.sign(c.dx) || m.dir;
    if (m.bay) C.bayToi(m, m.x0 + Math.sin(G.t * 0.8 + m.lech) * 34, m.y0 + Math.sin(G.t * 2 + m.lech) * 8, 40, dt);
    if (m.st === 'cho') {
      if (!m.bay && !d.dungYen) { if (c.xa < 60) { m.di = true; C.di(m, -m.dir * 34, dt); } else if (c.xa > 170 && c.xa < 240 && Math.abs(c.dy) < 50) { m.di = true; C.di(m, m.dir * 34, dt); } }
      if (c.xa < (d.tam ?? 210) && Math.abs(c.dy) < 120 && m.cd <= 0 && (c.thay || d.xuyenTuong || d.nem)) C.gong(m, d.gong ?? 0.6);
    } else if (m.st === 'gong') {
      if (m.tt <= 0) {
        C.vao(m, 'danh', 0.25);
        const so = d.soDan || 1;
        if (d.banRa) d.banRa(m, c);
        else if (d.nem) C.nem(m, { kieu: d.kieuDan, ...d.dan });
        else { const a0 = Math.atan2(c.P.y - 16 - (m.y - m.h * 0.6), c.dx); for (let i = 0; i < so; i++) C.ban(m, { goc: a0 + (i - (so - 1) / 2) * (d.toe ?? 0.18), v: d.v ?? 130, kieu: d.kieuDan, ...d.dan }); }
        IK.Am.phat('thoi');
      }
    } else if (m.tt <= 0) { C.vao(m, 'cho', 0); m.cd = d.nhip ?? 1.8; }
  },
  // ngồi im rồi vồ theo đường cung. tham số: gong, nhay (lực nhảy)
  vo(m, dt, c) {
    const d = m.def;
    if (m.st === 'cho') {
      m.dir = Math.sign(c.dx) || m.dir;
      if (c.thay && c.xa < (d.tam ?? 110) && Math.abs(c.dy) < 70 && m.cd <= 0 && m.dat) C.gong(m, d.gong ?? 0.5);
    } else if (m.st === 'gong') {
      if (m.tt <= 0) { C.vao(m, 'danh', 1.2); m.vy = -(d.nhay ?? 250); m.vx = kep(c.dx / 0.56, -230, 230); m.dat = false; IK.Am.phat('nhay'); }
    } else if (m.st === 'danh') {
      C.di(m, m.vx, dt, true); C.cham2(m, m.w / 2);
      if (m.dat && m.tt < 1.1) { C.vao(m, 'nghi', d.sau ?? 0.7); m.vx = 0; IK.bui(m.x, m.y, 8); d.khiDap?.(m); }
    } else if (m.tt <= 0) { C.vao(m, 'cho', 0); m.cd = d.cd ?? 0.8; }
  },
};

// ---------- cập nhật ----------
const trenMan = (m, le) => m.x > G.cam - le && m.x < G.cam + G.V + le && m.y > G.camY - le && m.y < G.camY + IK.VH + le + 40;
IK.buocQuai = (dt) => {
  const P = G.P;
  for (const m of G.mobs) {
    if (m.boss) continue;
    if (m.hp <= 0) { m.chet -= dt; continue; }
    m.trang -= dt; m.netT -= dt; if (m.netT <= 0) m.net = 0;
    if (m.xuatHien > 0) { m.xuatHien -= dt; continue; }
    if (!m.thuc && !trenMan(m, 40)) continue;
    m.thuc = true;
    IK.buocTrangThai(m, dt);
    if (m.hp <= 0) continue;
    m.tre += (m.hp / m.hpMax - m.tre) * Math.min(1, dt * 6);
    let k = m.nhip || 1;
    if (m.st_cham > 0) k *= 1 - (m.chamK || 0.4);
    if (G.run.mech?.toiDen) k *= 1.2;
    const ddt = dt * k;
    m.tt -= ddt; m.cd -= ddt; m.buoc += ddt;
    m.di = false;
    if (m.ghim > 0) { m.ghim -= dt; continue; }
    if (m.nham) { m.nham.t -= dt; if (m.nham.t <= 0) m.nham = null; }
    const muc = m.nham || P;
    const c = { P: muc, dx: muc.x - m.x, dy: (muc.y - 14) - (m.y - m.h / 2), xa: Math.abs(muc.x - m.x), thay: IK.thayNhau(m.x, m.y - m.h / 2, muc.x, muc.y - 16) && !(G.run.mech?.an?.(muc) && Math.abs(muc.x - m.x) > 45) };
    if (m.st === 'choang') { m.tt -= dt - ddt; m.vx *= Math.pow(0.02, dt); if (m.tt <= 0 && !(m.st_choang > 0)) C.vao(m, 'cho', 0.3); }
    else if (!(m.st_troi > 0 && m.st === 'cho')) {
      const x0 = m.x;
      const ai = typeof m.def.ai === 'function' ? m.def.ai : AI[m.def.ai] || AI.can;
      ai(m, ddt, c);
      if (m.st_troi > 0 && !m.bay) m.x = x0;
    }
    if (m.tung > 0) { m.tung -= dt; m.y += m.vy * dt; m.vy += 900 * dt; if (IK.dac(m.x, m.y)) { m.y = Math.floor(m.y / IK.O) * IK.O; m.vy = 0; m.tung = 0; } }
    else if (!m.bay && !m.def.tuRoi) C.roi(m, dt);
    // bị đẩy
    if (m.st === 'choang' || Math.abs(m.vx) > 250 || (m.st !== 'danh' && m.vx)) {
      const v = m.vx;
      if (Math.abs(v) > 4) {
        if (!C.di(m, v, dt, true)) { if (Math.abs(v) > 150) { IK.danh(m, { sat: 8 * IK.satCo(), src: 'moi', dir: -Math.sign(v) }); IK.bui(m.x, m.y, 6); } m.vx = 0; }
        else if (Math.abs(v) > 150) for (const q of G.mobs) if (q !== m && q.hp > 0 && !q.boss && Math.abs(q.x - m.x) < (q.w + m.w) / 2 && Math.abs(q.y - m.y) < 20) { q.vx = v * 0.6; IK.danh(q, { sat: 6 * IK.satCo(), src: 'moi', dir: Math.sign(v) }); m.vx *= 0.3; break; }
        m.vx *= Math.pow(0.03, dt);
      } else m.vx = 0;
    }
    if (m.y > G.M.cao + 20) { m.hp = 1; IK.danh(m, { sat: 999, src: 'moi', dir: 1 }); m.hp = 0; m.chet = 0; if (!m.daHa) IK.ha(m, { src: 'moi' }); }
  }
  G.mobs = G.mobs.filter((m) => m.hp > 0 || m.chet > 0);
};

IK.veQuai = (g, m) => {
  if (m.boss) return;
  if (!trenMan(m, 60) || m.anNup) return;
  const def = m.def;
  const gong = m.st === 'gong';
  // Dựng hình điểm ảnh là phần nặng nhất. Mỗi con giữ tấm hình riêng: đổi dáng hay chớp trúng đòn thì dựng ngay,
  // còn lại cách nhau ít nhất 2 khung và 50 ms. Vị trí, nhún, lật trái phải vẫn vẽ lại ở mọi khung.
  const st = m.hp <= 0 ? 'chet' : m.st, trang = m.trang > 0;
  let h = m.hinh;
  if (!h || h.def !== def) { const [rong, cao, ox, oy] = def.khung; h = m.hinh = { def, B: IK.pix(rong, cao, ox, oy), so: 0 }; }
  const B = h.B;
  if (h.st !== st || h.trang !== trang || (++h.so >= 2 && Math.abs(G.t - h.t) >= 0.05)) {
    B.xoa();
    def.ve(B, m, { t: G.t + m.lech, st, k: m.t0 ? kep(1 - m.tt / m.t0, 0, 1) : 0, buoc: m.buoc, di: m.di });
    B.xong('#0b0816', def.sang || '#c8d0ff', null, trang);
    h.t = h.st === undefined ? G.t - Math.random() * 0.05 : G.t; // lệch nhau để cả đàn không dựng lại cùng một khung
    h.st = st; h.trang = trang; h.so = 0;
  }
  const san = IK.sanDuoi(m.x, m.y - 4);
  if (san !== null && m.hp > 0) { g.fillStyle = 'rgba(2,1,8,.45)'; g.beginPath(); g.ellipse(m.x, san + 1, m.bay ? Math.max(3, m.w / 2 - (san - m.y) / 14) : m.w / 2 + 1, 2.2, 0, 0, 7); g.fill(); }
  if (gong) IK.quang(g, m.x, m.y - m.h / 2, m.h + 8, '255,70,20', 0.45);
  const run = gong ? Math.sin(G.t * 70) * 0.8 : 0;
  if (m.hp <= 0) { IK.veChet(g, m, B, 1 - m.chet / IK.DAI_CHET, san ?? m.y); return; }
  if (m.xuatHien > 0) g.globalAlpha = 1 - m.xuatHien / 0.4;
  if (m.mo !== undefined) g.globalAlpha = m.mo;
  // nhún chung quanh gót chân, để con nào cũng có nhịp thở, nhịp bước, cú chồm khi ra đòn
  let ngang = 1, doc = 1, toi = 0, nay = 0;
  if (m.st === 'danh') { const k = Math.sin(Math.PI * (m.t0 ? kep(1 - m.tt / m.t0, 0, 1) : (G.t * 2) % 1)); ngang = 1 + 0.16 * k; doc = 1 - 0.11 * k; toi = 3 * k * m.dir; }
  else if (m.st !== 'choang' && m.di) { const k = Math.abs(Math.sin((m.buoc || 0) * 6)); doc = 0.95 + 0.09 * k; ngang = 1.04 - 0.07 * k; nay = m.bay ? 0 : -1.6 * k; }
  else if (m.st !== 'choang') { const k = Math.sin((G.t + m.lech) * 3.2); doc = 1 + 0.055 * k; ngang = 1 - 0.035 * k; }
  g.save(); g.translate(m.x + run + toi, m.y + nay); g.scale(ngang, doc);
  IK.dan(g, B, 0, 0, m.dir, 1, m.st === 'choang' ? -0.14 : m.st === 'danh' && m.bay && def.ai === 'bayBo' ? Math.atan2(m.vy, Math.abs(m.vx)) * 0.6 : 0, m.h / 2);
  g.restore();
  g.globalAlpha = 1;
  // dấu trạng thái
  const top = m.y - m.h - 5;
  if (m.st_chay > 0) { if (Math.random() < 0.5) IK.hat('lua', m.x + (Math.random() - 0.5) * m.w, m.y - Math.random() * m.h, '#ff6a2a', 1, 12, 0.4); IK.quang(g, m.x, m.y - m.h / 2, m.h * 0.8, '255,100,30', 0.3); }
  if (m.st_doc > 0) { IK.quang(g, m.x, m.y - m.h / 2, m.h * 0.8, '150,60,220', 0.35); if (Math.random() < 0.12) IK.hat('bong', m.x + (Math.random() - 0.5) * m.w, m.y - m.h / 2, '#b070e8', 1, 8, 0.6); }
  if (m.st_cham > 0) { g.fillStyle = 'rgba(80,160,255,.5)'; g.fillRect(m.x - m.w / 2, m.y - 1, m.w, 1.5); }
  if (m.st_choang > 0) for (let i = 0; i < 3; i++) { const a = G.t * 6 + i * 2.1; g.fillStyle = '#ffe95a'; g.fillRect(m.x + Math.cos(a) * 8 - 1, top + Math.sin(a) * 2.5 - 1, 2, 2); }
  if (m.st_troi > 0) { g.strokeStyle = '#6a4a2c'; g.lineWidth = 1.5; g.beginPath(); for (let i = 0; i < 3; i++) { g.moveTo(m.x - m.w / 2, m.y - 2 - i * 4); g.quadraticCurveTo(m.x, m.y - 6 - i * 4, m.x + m.w / 2, m.y - 1 - i * 4); } g.stroke(); }
  for (let i = 0; i < (m.net || 0); i++) { g.fillStyle = '#0b0816'; g.fillRect(m.x - (m.net * 5) / 2 + i * 5 - 0.5, top - 8, 4, 7); g.fillStyle = '#9a90ff'; g.fillRect(m.x - (m.net * 5) / 2 + i * 5 + 0.5, top - 7, 2, 5); }
  if (gong) IK.chuVien(g, '!', m.x, top - (m.net ? 10 : 1), 12, '#ff6a28');
  if (m.hp < m.hpMax) {
    const w = Math.max(14, m.w + 4), x = m.x - w / 2;
    g.fillStyle = '#05030c'; g.fillRect(x - 0.5, top - 0.5, w + 1, 3); g.fillStyle = '#ffd0a0'; g.fillRect(x, top, w * kep(m.tre, 0, 1), 2); g.fillStyle = '#ff4d66'; g.fillRect(x, top, Math.max(1, w * m.hp / m.hpMax), 2);
  }
};

// ---------- đạn quái ----------
IK.veDanQuai = (g) => {
  for (const s of G.shots) {
    if (s.ve) { s.ve(g, s); continue; }
    const a = Math.atan2(s.vy, s.vx), r = s.r;
    IK.quang(g, s.x, s.y, r * 3, '255,90,30', 0.55); // viền đỏ cam để dễ thấy
    g.save(); g.translate(s.x, s.y);
    g.fillStyle = '#0b0816'; g.beginPath(); g.arc(0, 0, r + 1.2, 0, 7); g.fill();
    g.strokeStyle = '#ff6a28'; g.lineWidth = 1; g.stroke();
    if (s.kieu === 'ten' || s.kieu === 'giao') { g.rotate(a); g.fillStyle = '#d8c8a0'; g.fillRect(-r * 3, -1, r * 3, 2); g.fillStyle = '#ffffff'; g.beginPath(); g.moveTo(0, -3); g.lineTo(5, 0); g.lineTo(0, 3); g.fill(); }
    else if (s.kieu === 'da') { g.rotate(G.t * 9); g.fillStyle = '#a89c90'; g.fillRect(-r + 0.5, -r + 0.5, r * 2 - 1, r * 2 - 1); g.fillStyle = '#d8ccc0'; g.fillRect(-r + 1, -r + 1, r - 1, 2); }
    else { g.fillStyle = s.mau || '#c8a0ff'; g.beginPath(); g.arc(0, 0, r - 0.4, 0, 7); g.fill(); g.fillStyle = '#ffffff'; g.beginPath(); g.arc(-r * 0.25, -r * 0.25, r * 0.35, 0, 7); g.fill(); }
    g.restore();
  }
};

// ---------- ba quái ải 1 (chuẩn hình cho các file quái khác) ----------
IK.themQuai(1, {
  ten: 'Bọ Mực', lop: 'nhe', w: 26, h: 17, khung: [72, 48, 36, 44], mau: '#a98bff', sang: '#a58cf0',
  ai: 'can', tam: 80, duoi: 46, gong: 0.55, lao: 170, dai: 0.4, sau: 0.8, taoDon: 22,
  ve(B, m, s) {
    const gong = s.st === 'gong', lao = s.st === 'danh', k = gong ? s.k : 0, t = s.t;
    const nen = lao ? 0.8 : 1 - k * 0.22 + Math.sin(t * 6) * 0.03, dai = lao ? 1.25 : 1 + k * 0.08, cy = -14 * nen - 2;
    const chan = (x, pha, toi) => { const buoc = lao ? 6 : Math.sin(t * 11 + pha) * (s.di ? 4 : 1), nhac = gong ? 0 : Math.max(0, Math.cos(t * 11 + pha)) * (s.di ? 3 : 1); B.xuong(x * dai, cy + 5, x * 1.4 + buoc * 0.4, cy - 1 - nhac, 2.4, 1.7, toi ? '#342564' : '#4c3690').xuong(x * 1.4 + buoc * 0.4, cy - 1 - nhac, x * 1.8 + buoc, -1 - nhac, 1.7, 0.8, toi ? '#342564' : '#4c3690'); };
    chan(-8, 0, true); chan(1, 2.1, true); chan(10, 4.2, true);
    B.elip(-4 * dai, cy, 14 * dai, 11 * nen, '#3c2a74').elip(-5 * dai, cy - 2, 11 * dai, 8 * nen, '#573aa0').elip(-7 * dai, cy - 5, 5.5 * dai, 3.2 * nen, '#8468cc').diem(-10 * dai, cy - 7 * nen, '#8d74d6', 3, 1);
    B.xuong(-4 * dai, cy - 10 * nen, -2 * dai, cy + 7 * nen, 0.6, 0.6, '#100a22');
    for (let i = 0; i < 4; i++) { const x = (-13 + i * 6) * dai, y = cy - 9 * nen + Math.abs(i - 1.5) * 2; B.da([[x - 2.5, y + 2], [x - 1 - i, y - 6 - Math.sin(t * 5 + i) * 1.5 - k * 3], [x + 2.5, y + 2]], '#573aa0'); }
    const hx = 10 * dai, hy = cy + 3 + k * 2, ham = lao ? 4 : 1.5 + Math.sin(t * 9) + k * 3;
    B.elip(hx, hy, 7.5, 7 * nen, '#382866');
    for (const d of [-1, 1]) B.da([[hx + 5, hy + d * 2], [hx + 13, hy + d * ham + 2], [hx + 10, hy + d * ham * 0.4 + 1], [hx + 4, hy + d * 4 + 1]], '#e6dcc8');
    const mat = gong || lao ? '#ff6a28' : '#c9a8ff';
    B.diem(hx + 1, hy - 4, mat, 3, 3).diem(hx + 5, hy - 3, mat, 2, 2).diem(hx + 2, hy - 4, '#ffffff');
    chan(-11, 3.1, false); chan(-1, 5.2, false); chan(8, 1, false);
  },
});
IK.themQuai(2, {
  ten: 'Quạ Giấy', lop: 'bay', w: 20, h: 18, khung: [96, 80, 48, 52], mau: '#f4efe0', sang: '#ffffff', ai: 'bayBo',
  ve(B, m, s) {
    const t = s.t, gong = s.st === 'gong', lao = s.st === 'danh', vo = lao ? 0.85 : Math.sin(t * (gong ? 24 : 10)), y = -16;
    const canh = (lech, c1, c2) => { const goc = [lech, y - 2], giua = lao ? [-12 + lech, y - 12] : [-5 + lech, y - 6 - vo * 13], mut = lao ? [-27 + lech, y - 13] : [-16 + lech, y - 3 - vo * 22]; B.da([goc, giua, mut, [mut[0] + 6, mut[1] + 8], [giua[0] + 1, giua[1] + 8], [lech - 6, y + 4]], c1).da([goc, giua, mut, [giua[0] + 2, giua[1] + 4]], c2).xuong(goc[0], goc[1], mut[0], mut[1], 0.6, 0.4, '#6f6678'); };
    canh(7, '#6f6880', '#948da4');
    B.da([[-7, y - 1], [-21, y - 5 + Math.sin(t * 6) * 2], [-16, y + 1], [-22, y + 7], [-6, y + 6]], '#a8a0b2');
    B.da([[-10, y], [0, y - 7], [10, y - 3], [7, y + 7], [-3, y + 8]], '#e8e0cc').da([[-10, y], [2, y + 2], [7, y + 7], [-3, y + 8]], '#bdb3a8');
    B.da([[6, y - 5], [11, y - 12], [18, y - 8], [12, y - 1]], '#f6efdc').da([[11, y - 12], [9, y - 18], [15, y - 10]], '#d8354a');
    B.da([[16, y - 9], [lao ? 29 : 25, y - 5], [15, y - 4]], '#d8472f');
    B.diem(12, y - 9, gong || lao ? '#ff2244' : '#1c1430', 3, 3).diem(13, y - 9, '#ffffff').diem(-1, y - 3, '#b02a3a', 4, 4);
    for (const x of [-2, 3]) B.xuong(x, y + 7, x + (lao ? -5 : 1), y + 13, 0.7, 0.6, '#3a2830');
    canh(-2, '#b4adc2', '#ece6f2');
  },
});
IK.themQuai(3, {
  ten: 'Mộc Nhân', lop: 'nang', w: 24, h: 34, khung: [112, 96, 48, 88], mau: '#c89a5a', sang: '#e8d0a0',
  ai: 'can', tam: 40, duoi: 26, tocDo: 12, gong: 0.8, dai: 0.35, sau: 1.1, taoDon: 44,
  khiDanh(m) { IK.Am.phat('trong'); IK.rungMan(2); IK.bui(m.x + m.dir * 30, m.y, 12); },
  ve(B, m, s) {
    const c = s.di ? Math.sin(s.buoc * 5) : 0, k = s.st === 'gong' ? IK.em(s.k * 1.6) : 0, d = s.st === 'danh' ? IK.em(s.k * 3) : s.st === 'nghi' ? 1 - s.k : 0;
    const go = '#7a5434', toi = '#54381f', sang = '#a87a4c';
    for (const [x, p, col] of [[-8, -c, toi], [8, c, go]]) { B.xuong(x, -28, x + p * 5, -14, 5, 4.5, col).xuong(x + p * 5, -14, x + p * 8, -2, 4.5, 4, col).elip(x + p * 8 + 2, -2, 7, 3, toi); }
    const nga = -k * 7 + d * 12, y = -30 + k * -2 + d * 5;
    const tay = (vai, goc, col) => { const gx = vai + Math.sin(goc) * 17, gy = y - 24 + Math.cos(goc) * 17, ex = gx + Math.sin(goc + 0.4) * 17, ey = gy + Math.cos(goc + 0.4) * 17; B.xuong(vai, y - 24, gx, gy, 5, 4.5, col).xuong(gx, gy, ex, ey, 4.5, 5.5, col).elip(ex, ey, 7, 7, col).xuong(ex - 4, ey, ex + 4, ey, 1, 1, toi); };
    tay(nga - 9, k ? -k * 2.7 : d ? 1.5 * d : -0.3 + c * 0.2, toi);
    B.da([[-14, y], [14, y], [17 + nga, y - 32], [-15 + nga, y - 32]], go);
    B.da([[-10, y - 2], [-3, y - 2], [-4 + nga, y - 30], [-12 + nga, y - 30]], sang);
    for (let i = 0; i < 3; i++) B.xuong(-12 + nga * i / 3, y - 7 - i * 8, 13 + nga * i / 3, y - 8 - i * 8, 0.8, 0.8, toi);
    B.elip(3 + nga * 0.5, y - 16, 6, 6, toi).elip(3 + nga * 0.5, y - 16, 3, 3, s.st === 'gong' ? '#ff6a28' : '#d8b060'); // ấn gỗ
    const hx = nga + 4, hy = y - 41;
    B.elip(hx, hy, 11, 10, go).elip(hx - 3, hy - 3, 6, 5, sang);
    B.diem(hx + 2, hy - 3, s.st === 'gong' ? '#ff6a28' : '#ffe070', 3, 3).diem(hx + 8, hy - 3, s.st === 'gong' ? '#ff6a28' : '#ffe070', 2, 3).diem(hx + 1, hy + 4, toi, 9, 2);
    B.xuong(hx - 4, hy - 9, hx - 11, hy - 18 + Math.sin(s.t * 2), 1.6, 0.6, toi).elip(hx - 12, hy - 19, 4, 2.6, '#4aa858').elip(hx - 7, hy - 17, 3, 2, '#6ac070');
    tay(nga + 11, k ? -k * 2.9 : d ? 1.35 * d : 0.3 - c * 0.2, go);
  },
});
})();
