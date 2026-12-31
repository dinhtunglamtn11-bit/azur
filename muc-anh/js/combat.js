// Chiến đấu: sát thương, trạng thái, đạn, vùng, dấu báo, hạt, hiệu ứng và chuỗi Mực Dẫn.
(() => {
'use strict';
const IK = window.IK;
const G = IK.G = { t: 0, mobs: [], shots: [], dan: [], vung: [], bao: [], hat: [], vfx: [], chu: [], vat: [], P: null, M: null, rung: 0, dung: 0, cham: 0, loe: 0, mauLoe: '#fff', phong: 0, run: null };
const cai = () => IK.Save.d.cai;
IK.hieuUng = () => (cai().hieuUng ? 1 : 0);
IK.rungMan = (d) => { if (cai().rung) G.rung = Math.max(G.rung, d * 1.6); };
IK.rungMay = (ms) => { if (cai().rung && navigator.vibrate && navigator.userActivation?.hasBeenActive !== false) try { navigator.vibrate(ms); } catch { /* máy không rung */ } };
let loeLuc = [];
IK.loe = (mau, t = 0.08) => { // không lóe quá 3 lần mỗi giây
  if (!cai().hieuUng) return;
  loeLuc = loeLuc.filter((x) => G.t - x < 1);
  if (loeLuc.length >= 3) return;
  loeLuc.push(G.t); G.loe = t; G.mauLoe = mau;
};

// ---------- địa hình ----------
IK.oTai = (x, y) => {
  const M = G.M, tx = Math.floor(x / IK.O), ty = Math.floor(y / IK.O);
  if (tx < 0 || ty < 0 || tx >= M.cot || ty >= M.hang) return 1;
  const k = ty * M.cot + tx;
  if (M.tam && M.tam.has(k)) return M.tam.get(k); // ô tạm: rễ, sàn nhịp, tường xoay
  return M.o[k];
};
IK.dac = (x, y) => IK.oTai(x, y) === 1;
// (x, y) là chân: có đang ở trong khe lăn không
IK.trongKhe = (x, y, w = 6) => !!G.M?.khe?.some((k) => x + w > k.x0 && x - w < k.x1 && y > k.tran + 2 && y <= k.san + 2);
IK.dungDuoc = (x, y) => { const v = IK.oTai(x, y); return v === 1 || v === 2; };
IK.sanDuoi = (x, y, sau = 14) => { for (let i = 0; i < sau; i++) { const t = (Math.floor(y / IK.O) + i) * IK.O; if (t >= y - 1 && IK.dungDuoc(x, t + 1)) return t; } return null; };
IK.thayNhau = (x0, y0, x1, y1) => { for (let k = 1; k < 5; k++) if (IK.dac(x0 + (x1 - x0) * k / 5, y0 + (y1 - y0) * k / 5)) return false; return true; };

// ---------- hạt (dùng lại đối tượng, tối đa 260) ----------
const TOI_DA = 260;
IK.hat = (kieu, x, y, mau, so = 1, luc = 90, song = 0.45, goc = null, xoe = Math.PI * 2) => {
  if (!cai().hieuUng) so = Math.ceil(so / 3);
  for (let i = 0; i < so; i++) {
    let h = G.hat.length >= TOI_DA ? G.hat.shift() : {};
    const a = goc === null ? Math.random() * Math.PI * 2 : goc + (Math.random() - 0.5) * xoe, v = luc * (0.35 + Math.random());
    const t = song * (0.5 + Math.random());
    h.kieu = kieu; h.x = x; h.y = y; h.vx = Math.cos(a) * v; h.vy = Math.sin(a) * v - (kieu === 'muc' ? 70 : kieu === 'bui' ? 10 : 0);
    h.t = h.t0 = t; h.mau = mau; h.c = Math.random() < 0.3 ? 2 : 1.5;
    G.hat.push(h);
  }
};
IK.bui = (x, y, so, huong = null) => { for (let i = 0; i < so; i++) IK.hat('bui', x + (Math.random() - 0.5) * 10, y - 1, '#a89880', 1, 18, 0.4, huong ?? (Math.random() < 0.5 ? Math.PI : 0), 0.6); };
IK.vong = (x, y, mau, r, day = 3, song = 0.28) => IK.vfx({ dur: song, ve(g, a) { const k = a.t / a.dur; g.globalCompositeOperation = 'lighter'; g.globalAlpha = 1 - k; g.strokeStyle = mau; g.lineWidth = day * (1 - k) + 0.5; g.beginPath(); g.arc(x, y, r * (0.2 + 0.8 * (1 - (1 - k) ** 2)), 0, 7); g.stroke(); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over'; } });
IK.chu = (x, y, s, mau, co = 9) => { G.chu.push({ x, y, s, mau, co, t: 0.75, vx: (Math.random() - 0.5) * 30, vy: -60 }); if (G.chu.length > 30) G.chu.shift(); };
IK.so = (x, y, v, mau, to) => { const k = cai().coSo; if (k > 0) IK.chu(x, y, String(v), mau, (to ? 13 : 9) * k); };
// hiệu ứng tự do: {dur, up(dt, a), ve(g, a), het(a), duoi: vẽ sau lưng nhân vật}
IK.vfx = (o) => { o.t = 0; o.dur ??= 0.4; G.vfx.push(o); if (G.vfx.length > 90) G.vfx.shift(); return o; };
// dấu báo đòn nặng: luôn vẽ trên cùng, màu đỏ cam dành riêng. kieu: 'o' hộp (x,y góc trái trên), 'tron'
IK.bao = (o) => { o.t = o.t ?? 0.6; o.t0 = o.t; G.bao.push(o); return o; };

// ---------- quái nhận đòn ----------
const giam = (m, o) => {
  let k = 1;
  if (m.khien && !o.xuyen && o.src === 'don' && o.dir && o.dir !== m.dir && m.st !== 'choang') { k = 0.15; o.chan = true; }
  if (m.giap) k *= 1 - m.giap;
  if (m.giapTruoc && o.dir && o.dir !== m.dir && m.st !== 'choang' && !o.xuyen) k *= 0.25;
  return k;
};
IK.sauLung = (m, dir) => m.dir === dir; // người đánh cùng hướng quái đang nhìn
IK.diemYeu = (m, dir) => m.st === 'choang' || (m.st_choang > 0) || IK.sauLung(m, dir);
// o: {sat, src: 'don'|'chieu'|'chain'|'moi', nang, kb, kbY, dir, chiMang, xuyen, khongKhung, choang, mau}
IK.danh = (m, o) => {
  if (m.hp <= 0 || m.anNup || m.batTu) return 0;
  if (IK.khienQuai?.(m, o)) return 0;
  const P = G.P;
  o.dir ??= P.dir;
  let sat = o.sat * giam(m, o);
  if (o.chiMang) sat *= 1.8;
  sat = Math.max(1, Math.round(sat));
  m.hp -= sat;
  m.trang = 0.1;
  m.doLuc = G.t;
  IK.khiQuaiBiDanh?.(m, o);
  if (o.chan) { IK.Am.keu(900, 0.08, 'square', 0.06, 0.7); IK.hat('tia', m.x + m.dir * m.w / 2, m.y - m.h / 2, '#ffe9a0', 6, 120, 0.2); IK.chu(m.x, m.y - m.h - 6, 'Chắn!', '#ffe9a0'); }
  const nang = !!(o.nang || o.chiMang);
  if (!m.boss) {
    const k = m.lop === 'nang' ? 0.25 : 1;
    if (o.kb) m.vx = o.dir * o.kb * k;
    if (o.kbY && m.lop !== 'nang') { m.vy = o.kbY; m.tung = 0.25; }
    else if (m.bay && o.kb) m.vy = -50;
    if (o.choang) IK.trangThai(m, 'choang', o.choang);
    else if (nang && m.lop !== 'nang') IK.trangThai(m, 'choang', 0.45);
    else if (m.st === 'gong' && m.lop !== 'nang' && o.src === 'don') IK.trangThai(m, 'choang', 0.28);
  } else if (o.choang) IK.trangThai(m, 'choang', Math.min(0.5, o.choang));
  const x = m.x - o.dir * 4, y = m.y - m.h * 0.55, goc = o.dir > 0 ? 0 : Math.PI;
  if (o.src === 'don' || o.src === 'chieu') {
    if (!o.khongKhung) {
      G.dung = Math.max(G.dung, o.ket ? 0.05 : m.hp <= 0 ? 0.035 : 0.015);
      IK.rungMan(nang || o.ket ? 3 : 1);
      if (nang || o.ket) IK.rungMay(25);
    }
    G.phong = Math.max(G.phong, nang ? 0.04 : 0.012);
    G.combo++; G.comboT = 2.2;
    const HU = cai().hieuUng && window.HieuUng;
    if (HU && !o.khongKhung) HU.them(nang ? 'chiMang' : 'trung', x, y + (nang ? 26 : 20), o.dir);
    else IK.hat('tia', x, y, '#fff2cc', 5, 150, 0.2, goc, 1.8);
    IK.hat('muc', x, y, '#0a0618', nang ? 12 : 5, nang ? 120 : 75, 0.6, goc - 0.5 * o.dir, 1.6);
    IK.Am.phat(nang || o.ket ? 'trungNang' : 'trung', P?.vk?.cam, !!o.ket);
    if (G.combo === 10 || G.combo === 25 || (G.combo && G.combo % 50 === 0)) IK.Am.phat('lienKich', G.combo);
    if (nang) IK.loe('#ffdca8', 0.05);
    if (Math.random() < (nang ? 0.8 : 0.25)) IK.World_vetMuc(x + o.dir * 10, m.y);
  }
  IK.so(m.x + (Math.random() - 0.5) * 8, m.y - m.h - 4, sat, o.mau || (nang ? '#ffb347' : '#ffffff'), nang);
  if (m.khiTrung) m.khiTrung(m, o, sat);
  if (m.hp <= 0) IK.ha(m, o);
  return sat;
};
IK.World_vetMuc = (x, y) => { // vết mực đọng lại trên gạch rồi phai
  const M = G.M, sy = IK.sanDuoi(x, y - 4, 4);
  if (sy === null || !M.vet) return;
  M.vet.push({ x, y: sy, t: 6, r: 3 + Math.random() * 6 });
  if (M.vet.length > 40) M.vet.shift();
};

IK.ha = (m, o) => {
  if (m.daHa) return;
  if (m.khiSapChet && m.khiSapChet(m, o) === false) { return; } // sống lại, chưa chết
  m.daHa = true; m.hp = 0; m.chet = m.boss ? 0.55 : IK.DAI_CHET;
  IK.Am.phat('ha');
  IK.hat('muc', m.x, m.y - m.h / 2, '#0a0618', m.boss ? 20 : 6, 140, 0.7);
  IK.hat('lua', m.x, m.y - m.h / 2, m.mau || '#a98bff', m.boss ? 16 : 4, 70, 0.7);
  if (m.khiChet) m.khiChet(m, o);
  if (IK.Game) IK.Game.haQuai(m, o || { src: 'moi' });
};

// ---------- trạng thái trên quái ----------
IK.trangThai = (m, kieu, t, v) => {
  if (m.hp <= 0) return;
  if (m.boss && (kieu === 'choang' || kieu === 'troi')) { if (m.khangKhung > 0) return; t = Math.min(t, 0.5); m.khangKhung = 2.5; }
  if (kieu === 'choang') { m.st_choang = Math.max(m.st_choang || 0, t); if (!m.boss) { m.st = 'choang'; m.tt = Math.max(m.tt, t); m.huyDon?.(m); } }
  else if (kieu === 'cham') { m.st_cham = Math.max(m.st_cham || 0, t); m.chamK = Math.max(v ?? 0.4, m.st_cham > 0 ? m.chamK || 0 : 0); }
  else if (kieu === 'chay') { m.st_chay = Math.max(m.st_chay || 0, t); m.chayDps = v; m.chaySrc = IK.Chuoi.trongChuoi ? 'chain' : 'moi'; }
  else if (kieu === 'doc') { if (m.docLop === 2) IK.hu('mayDoc', m.x, m.y, 1, 2); m.st_doc = Math.max(m.st_doc || 0, t); m.docLop = Math.min(3, (m.docLop || 0) + 1); m.docDps = v; m.docSrc = IK.Chuoi.trongChuoi ? 'chain' : 'moi'; }
  else if (kieu === 'uot') m.st_uot = Math.max(m.st_uot || 0, t);
  else if (kieu === 'troi') m.st_troi = Math.max(m.st_troi || 0, t);
};
IK.buocTrangThai = (m, dt) => {
  for (const k of ['st_choang', 'st_cham', 'st_uot', 'st_troi', 'st_chay', 'st_doc']) if (m[k] > 0) m[k] -= dt;
  if (!(m.st_cham > 0)) m.chamK = 0;
  if (!(m.st_doc > 0)) m.docLop = 0;
  m.khangKhung = (m.khangKhung || 0) - dt;
  m.tichST = (m.tichST || 0) + dt;
  if (m.tichST >= 0.5) {
    m.tichST -= 0.5;
    const rn = (sat, mau, kieu, src) => { if (sat <= 0 || m.hp <= 0 || m.batTu) return; m.hp -= Math.round(sat); IK.so(m.x, m.y - m.h - 2, Math.round(sat), mau); IK.hat(kieu, m.x, m.y - m.h / 2, mau, 3, 30, 0.5); if (m.hp <= 0) IK.ha(m, { src, dir: 1 }); };
    if (m.st_chay > 0) rn(m.chayDps * 0.5, '#ff8a3a', 'lua', m.chaySrc);
    if (m.st_doc > 0) rn(m.docDps * m.docLop * 0.5, '#b070e8', 'bong', m.docSrc);
  }
  if (m.st_uot > 0 && Math.random() < dt * 6) IK.hat('giot', m.x + (Math.random() - 0.5) * m.w, m.y - m.h * Math.random(), '#60b8ff', 1, 10, 0.4, Math.PI / 2, 0.3);
  if (m.st_cham > 0 && Math.random() < dt * 4) IK.hat('giot', m.x + (Math.random() - 0.5) * m.w, m.y - m.h, '#3aa0ff', 1, 10, 0.5, Math.PI / 2, 0.3);
};

// ---------- người chơi nhận đòn ----------
// o: {sat, tuX, nguon (quái), loai: 'cham'|'dan'|'moi'|'doc', hat: có hất không}
IK.dau = (o) => {
  const P = G.P;
  if (P.hp <= 0 || G.xong || IK.Game?.ketThuc > 0) return false; // trùm đã ngã thì độc, bẫy không giết được nữa
  if (P.ne > 0.05 || P.anNup > 0 || P.batTu > 0) {
    if (P.ne > 0 && P.neDepCho <= 0) {
      P.neDepCho = 0.6; G.cham = 0.3; IK.chu(P.x, P.y - 44, 'Né!', '#7ff0ff', 12); IK.vong(P.x, P.y - 16, '#7ff0ff', 36, 2, 0.4); IK.Am.phat('neDep');
      IK.suKien('neDep', {}); IK.hu('neDep', P.x, P.y, P.dir);
    }
    return false;
  }
  if (o.loai !== 'doc' && o.loai !== 'moi' && o.nguon && G.t - (o.nguon.doLuc ?? -9) < P.cuaSoDo) { IK.doDon(o.nguon); return false; }
  if (P.dau > 0 && o.loai !== 'doc') return false;
  let sat = o.sat * (1 - IK.buffV('voCung') / 100);
  if (P.khien > 0) { const c = Math.min(P.khien, sat); P.khien -= c; sat -= c; IK.hat('tia', P.x, P.y - 18, P.khienMau || '#8fe4ff', 8, 100, 0.25); if (sat <= 0) { P.dau = 0.5; return true; } }
  sat = Math.max(1, Math.round(sat));
  if (sat >= P.hp) { IK.suKien('chiTu', {}); if (P.hoiSinhNho > 0) { P.hoiSinhNho--; P.hp = Math.round(P.toiDa * 0.15); P.dau = 1.5; IK.chu(P.x, P.y - 48, 'Hộ mệnh!', '#ffd877', 12); IK.vong(P.x, P.y - 16, '#ffd877', 50, 4, 0.5); return true; } }
  P.hp -= sat;
  IK.khiTrungNguoi?.(o.nguon, sat);
  P.chiu += sat;
  if (P.chiu >= 30) { P.chiu -= 30; IK.suKien('chiu30', {}); }
  P.dungYen = 0;
  if (o.loai === 'doc') { IK.so(P.x, P.y - 40, sat, '#c080f0'); }
  else {
    P.dau = 0.8; P.doDay = 0; G.combo = 0;
    const khongHat = P.don && P.vk.cam === 'nghien' || (P.hon.id === 'phuDong' && P.diem >= P.diemToiDa && IK.nangHon('phuDong') >= 4);
    if (!khongHat && o.hat !== false) {
      P.bat = 0.22; P.don = null; P.chieuDang = null; P.leo = false; P.treo = P.len = null; P.nhaDay = P.nhaMep = 0.4;
      P.vx = Math.sign(P.x - o.tuX || -P.dir) * 140; P.vy = -150 * P.tl; P.dat = false;
      IK.suKien('biHat', {});
    }
    IK.rungMan(3); G.dung = 0.05; IK.loe('#ff3355', 0.12); IK.rungMay(60);
    IK.hat('tia', P.x, P.y - 18, '#ff5a6e', 12, 170, 0.3);
    IK.chu(P.x, P.y - 44, `-${sat}`, '#ff5a6e', 11);
    IK.Am.phat('dau');
    IK.suKien('biDanh', { nguon: o.nguon }); if (o.loai !== 'doc') IK.hu('trungDon', P.x, P.y, P.dir);
    IK.diemKhiDau();
  }
  if (P.hp <= 0) { P.hp = 0; IK.Game?.guc(); }
  return true;
};
IK.doDon = (nguon) => { // đỡ đúng lúc
  const P = G.P;
  if (P.doDay > 0) return;
  P.doDay = 0.4; P.dau = Math.max(P.dau, 0.25); P.doVe = 0.18;
  G.dung = 0.05; IK.rungMan(2);
  IK.Am.keu(1200, 0.18, 'square', 0.08, 0.6); IK.Am.keu(1800, 0.25, 'sine', 0.05, 0.9);
  IK.hat('tia', P.x + P.dir * 14, P.y - 22, '#ffe9a0', 14, 190, 0.25);
  IK.chu(P.x, P.y - 46, 'Đỡ!', '#ffe9a0', 12);
  if (nguon && !nguon.boss && nguon.hp > 0) IK.trangThai(nguon, 'choang', 0.6);
  IK.suKien('do', { m: nguon });
  IK.khiDo(nguon);
};
IK.hoiMau = (v, tuChuoi) => {
  const P = G.P;
  if (P.hp <= 0 || v <= 0) return;
  v *= IK.hoiMauHeSo?.() ?? 1;
  const truoc = P.hp;
  P.hp = Math.min(P.toiDa, P.hp + Math.round(v));
  if (P.hp > truoc) { IK.chu(P.x, P.y - 40, `+${Math.round(P.hp - truoc)}`, '#7dffa0'); IK.hat('sao', P.x, P.y - 16, '#9dffb0', 6, 30, 0.6); IK.Am.phat('hoiMau'); if (!tuChuoi) IK.suKien('hoiMau', {}); if (P.hp - truoc >= 5) IK.hu('hoiPhuc', P.x, P.y, P.dir); }
};
IK.themMuc = (v) => { const P = G.P; P.muc = IK.kep(P.muc + v, 0, P.mucToiDa); };

// ---------- đạn của quái ----------
// {x,y,vx,vy,r,sat,kieu,mau,g,t,xuyenTuong,duoi,noKhiCham,khongChem,nguon,khiTrung(o)}
IK.danQuai = (o) => { o.t ??= 3.5; o.r ??= 4; o.g ??= 0; o.mau ??= '#c8a0ff'; G.shots.push(o); if (G.shots.length > 60) G.shots.shift(); return o; };
IK.chamNguoi = (x, y, w, h) => { const P = G.P; return Math.abs(P.x - x) < w / 2 + 6 && P.y > y - h && P.y - P.cao < y; }; // hộp: giữa đáy (x,y)
IK.buocDanQuai = (dt) => {
  const P = G.P;
  for (const s of G.shots) {
    s.t -= dt; s.vy += s.g * dt;
    if (s.duoi) { const a = Math.atan2(P.y - 16 - s.y, P.x - s.x), v = Math.hypot(s.vx, s.vy), cu = Math.atan2(s.vy, s.vx); let d = a - cu; d = Math.atan2(Math.sin(d), Math.cos(d)); const moi = cu + IK.kep(d, -s.duoi * dt, s.duoi * dt); s.vx = Math.cos(moi) * v; s.vy = Math.sin(moi) * v; }
    s.x += s.vx * dt; s.y += s.vy * dt;
    if (!s.xuyenTuong && IK.dac(s.x, s.y)) { s.t = 0; IK.hat('tia', s.x, s.y, s.mau, 5, 60, 0.2); s.khiNo?.(s); continue; }
    if (Math.abs(s.x - P.x) < s.r + 6 && s.y > P.y - P.cao - s.r && s.y < P.y + s.r) {
      if (s.khiTrung) { s.khiTrung(s); s.t = 0; }
      else if (IK.dau({ sat: s.sat, tuX: s.x - s.vx, nguon: s, loai: 'dan' }) || P.ne <= 0.05) { s.t = 0; s.khiNo?.(s); }
    }
    if (s.duoiHat && Math.random() < dt * 20) IK.hat('lua', s.x, s.y, s.mau, 1, 15, 0.3);
  }
  G.shots = G.shots.filter((s) => s.t > 0);
};
// đòn của người chơi chạm vào đạn thì phá (hoặc dội lại nếu đỡ đúng lúc)
IK.chemDan = (x0, y0, x1, y1) => {
  const P = G.P;
  for (const s of G.shots) {
    if (s.t <= 0 || s.khongChem || s.x < x0 || s.x > x1 || s.y < y0 || s.y > y1) continue;
    const gan = Math.abs(s.x - P.x) < 34 && Math.abs(s.y - (P.y - 16)) < 30;
    s.t = 0; IK.hat('tia', s.x, s.y, s.mau, 6, 90, 0.2); IK.Am.phat('vo');
    if (gan) { IK.doDon(null); if (P.hon.id === 'thuanThien' && IK.nangHon('thuanThien') >= 4) IK.banNguoi({ x: s.x, y: s.y, vx: -s.vx * 1.6, vy: -s.vy * 1.6, sat: s.sat * 3, kieu: 'kiem', mau: '#ffe9a0', t: 1.2, src: 'don' }); }
  }
};

// ---------- đạn của người chơi ----------
// {x,y,vx,vy,sat,kieu,mau,t,g,xuyen (số con), xuyenTuong, nay, ve (quay về), src, khiTrung(m,v), khiHet(v), r}
IK.banNguoi = (o) => { o.t ??= 0.8; o.g ??= 0; o.r ??= 6; o.xuyen ??= 1; o.trung = new Set(); o.tuoi = 0; G.dan.push(o); if (G.dan.length > 70) G.dan.shift(); return o; };
IK.buocDanNguoi = (dt) => {
  const P = G.P;
  for (const v of G.dan) {
    v.t -= dt; v.tuoi += dt; v.vy += v.g * dt; v.buoc?.(v, dt);
    if (v.ve && v.tuoi > v.ve) { // bay đi rồi về
      if (!v.quayVe) { v.quayVe = true; v.trung.clear(); v.xuyen = 99; }
      const dx = P.x - v.x, dy = P.y - 18 - v.y, d = Math.hypot(dx, dy) || 1;
      v.vx += (dx / d * 380 - v.vx) * Math.min(1, dt * 9); v.vy += (dy / d * 380 - v.vy) * Math.min(1, dt * 9);
      if (d < 12) v.t = 0;
    }
    if (v.duoi) { const m = IK.gan(v.x, v.y, 130, (m) => !v.trung.has(m)); if (m) { const a = Math.atan2(m.y - m.h / 2 - v.y, m.x - v.x), s = Math.hypot(v.vx, v.vy); v.vx += (Math.cos(a) * s - v.vx) * Math.min(1, dt * v.duoi); v.vy += (Math.sin(a) * s - v.vy) * Math.min(1, dt * v.duoi); } }
    v.x += v.vx * dt; v.y += v.vy * dt;
    if (!v.xuyenTuong && !v.quayVe && IK.dac(v.x, v.y)) {
      if (v.nay > 0) { v.nay--; if (IK.dac(v.x, v.y - v.vy * dt)) v.vx *= -1; else v.vy *= -0.9; v.x += v.vx * dt * 2; v.y += v.vy * dt * 2; v.trung.clear(); }
      else { v.t = 0; IK.hat('muc', v.x - v.vx * 0.02, v.y, '#0a0618', 4, 50, 0.4); v.khiHet?.(v); continue; }
    }
    for (const m of G.mobs) {
      if (m.hp <= 0 || v.trung.has(m) || v.xuyen <= 0) continue;
      if (Math.abs(m.x - v.x) < m.w / 2 + v.r && v.y > m.y - m.h - v.r && v.y < m.y + v.r) {
        v.trung.add(m);
        if (v.khiTrung) v.khiTrung(m, v); else IK.danh(m, { sat: v.sat, src: v.src || 'don', dir: Math.sign(v.vx) || P.dir, kb: v.kb, chiMang: v.chiMang, xuyen: v.phaKhien, nang: v.nang, khongKhung: v.nhe });
        v.sauTrung?.(m, v);
        if (--v.xuyen <= 0) { v.t = 0; v.khiHet?.(v); }
      }
    }
    for (const q of G.vat) if (q.hp > 0 && !v.trung.has(q) && Math.abs(q.x - v.x) < q.w / 2 + v.r && v.y > q.y - q.h - v.r && v.y < q.y + v.r) { v.trung.add(q); q.pha(q, v.sat); }
    IK.chemDan(v.x - v.r, v.y - v.r, v.x + v.r, v.y + v.r);
    if (v.t <= 0) v.khiHet?.(v);
  }
  G.dan = G.dan.filter((v) => v.t > 0);
};
IK.gan = (x, y, r, loc) => { // quái gần nhất trong bán kính r
  let tot = null, d = r;
  for (const m of G.mobs) {
    if (m.hp <= 0 || m.anNup || m.batTu || (loc && !loc(m))) continue;
    const k = Math.hypot(m.x - x, (m.y - m.h / 2 - y) * 1.4);
    if (k < d) { d = k; tot = m; }
  }
  return tot;
};
IK.trongVung = (x, y, r) => G.mobs.filter((m) => m.hp > 0 && !m.anNup && Math.abs(m.x - x) < r + m.w / 2 && Math.abs(m.y - m.h / 2 - y) < r * 0.8 + m.h / 2);
IK.noVung = (x, y, r, o) => { const ds = IK.trongVung(x, y, r); for (const m of ds) IK.danh(m, { ...o, dir: Math.sign(m.x - x) || 1 }); for (const q of G.vat) if (q.hp > 0 && Math.abs(q.x - x) < r && Math.abs(q.y - y) < r) q.pha(q, o.sat); return ds; };
// vùng kéo dài của người chơi: {x,y,r,t,nhip, moi(m), ve(g,a)}
IK.vungNguoi = (o) => { o.tich = 0; o.t0 = o.t; G.vung.push(o); if (G.vung.length > 20) G.vung.shift(); return o; };
IK.buocVung = (dt) => {
  for (const v of G.vung) {
    v.t -= dt; v.tich += dt;
    v.up?.(v, dt);
    if (v.tich >= (v.nhip || 0.5)) { v.tich -= v.nhip || 0.5; for (const m of IK.trongVung(v.x, v.y, v.r)) v.moi?.(m, v); v.nhipMoi?.(v); }
  }
  G.vung = G.vung.filter((v) => v.t > 0);
};

// ---------- chuỗi Mực Dẫn ----------
const Chuoi = IK.Chuoi = {
  dem: {}, hoi: 0, dang: [], hien: null, trongChuoi: false,
  reset() { this.dem = {}; this.hoi = 0; this.dang = []; this.hien = null; this.trongChuoi = false; },
  // 4 ô theo thứ tự người chơi xếp; ô 'soul' là hồn đang nhập
  o() { const b = G.run.bo; return b.thuTu.map((k) => (k === 'soul' ? G.P.hon : IK.item(b[k]))); },
  khopDau() { const x = this.o()[0]; return x; },
  suKien(ten) {
    if (this.trongChuoi || !G.run) return;
    const dau = this.o()[0];
    const phat = dau.luat && dau.he ? dau.phat : dau.phat;
    if (phat.su !== ten) return;
    this.dem[ten] = (this.dem[ten] || 0) + 1;
    if (this.dem[ten] < phat.can) return;
    this.dem[ten] = 0;
    const song = IK.buffLv('songChuoi');
    if (this.hoi > 0) return; // đang hồi thì bỏ, không xếp hàng
    if (this.dang.length >= (song ? 2 : 1)) return;
    this.hoi = song ? IK.buffV('songChuoi') : 1.5;
    const tc = { tin: phat.ra, suc: 1, i: 1, t: 0.18, o: this.o(), vet: [{ ok: true, tin: phat.ra }] };
    const hiem = dau.he ? 0 : G.run.bo.hiem[dau.nhom] || 0;
    tc.suc *= [1, 1.15, 1.3][hiem];
    this.dang.push(tc);
    this.hien = { tc, t: 2.2 };
    IK.Am.phat(phat.ra);
    IK.chu(G.P.x, G.P.y - 52, dau.ten, IK.MAU_TIN[phat.ra], 9);
  },
  buoc(dt) {
    this.hoi -= dt;
    if (this.hien) { this.hien.t -= dt; if (this.hien.t <= 0) this.hien = null; }
    for (const c of this.dang) {
      c.t -= dt;
      if (c.t > 0 || c.xong) continue;
      c.t = 0.22;
      if (c.i >= 4) { this.ket(c); continue; }
      const x = c.o[c.i];
      const hon = !!x.he, b = G.run.bo;
      const luat = hon ? G.P.hon.luat : x.luat;
      let r = luat[c.tin];
      const hiem = hon ? 0 : b.hiem[x.nhom] || 0;
      if (r === 'x' && hiem === 2 && G.run.bo.dauAn?.[x.id] === c.tin) r = '=';
      if (r === 'x') {
        if (G.run.noiDut > 0) { G.run.noiDut--; c.vet.push({ ok: true, noi: true, tin: c.tin }); c.i++; continue; }
        c.vet.push({ ok: false }); this.ket(c); continue;
      }
      const lan = c.i === 2 && G.run.vongAm > 0 && r !== '=' ? (G.run.vongAm--, 2) : 1;
      if (r[0] === '!') {
        for (let k = 0; k < lan; k++) this.bung(r.slice(1), c.tin, c.suc * [1, 1.15, 1.3][hiem]);
        c.vet.push({ ok: true, tin: c.tin, bung: r.slice(1) });
        c.xong = 0.3;
        continue;
      }
      for (let k = 0; k < lan; k++) {
        if (r === '+') c.suc = Math.min(2.25, c.suc * 1.5);
        else if (r !== '=') { if (k === 0) c.tin = r; else c.suc = Math.min(2.25, c.suc * 1.2); }
      }
      c.suc *= [1, 1.15, 1.3][hiem] ** (r === '=' ? 0 : 1);
      c.vet.push({ ok: true, tin: c.tin });
      IK.Am.keu(400 + c.i * 180, 0.08, 'triangle', 0.05, 1.3);
      c.i++;
    }
    for (const c of this.dang) if (c.xong) c.xong -= dt;
    this.dang = this.dang.filter((c) => !(c.xong !== undefined && c.xong <= 0));
  },
  mucTieu() {
    const P = G.P;
    return IK.gan(P.x + P.dir * 30, P.y - 16, 220);
  },
  he(tin) { // hệ số sức tín hiệu
    let k = 1 + 0.4 * (G.run.n - 1);
    k *= 1 + IK.buffV('dungHe') / 100;
    if (G.P.da.includes(tin)) k *= 1.2;
    return k;
  },
  tin(m, tin, suc) { // tín hiệu đánh vào quái
    if (!m || m.hp <= 0) return;
    const k = suc * this.he(tin), x = m.x, y = m.y - m.h / 2;
    this.trongChuoi = true;
    if (tin === 'H') { IK.trangThai(m, 'chay', 3, 6 * k); IK.hat('lua', x, y, '#ff6a2a', 18, 60, 0.8); }
    if (tin === 'T') { IK.trangThai(m, 'cham', 2 * Math.min(1.5, suc), 0.4); IK.trangThai(m, 'uot', 3); IK.hat('giot', x, y, '#3aa0ff', 16, 90, 0.6); IK.danh(m, { sat: 3 * k, src: 'chain', mau: '#60c0ff' }); }
    if (tin === 'L') { IK.danh(m, { sat: 10 * k, src: 'chain', choang: 0.5, mau: '#fff080' }); IK.setDanhXuong(m.x, m.y, '#ffe95a'); }
    if (tin === 'D') { IK.trangThai(m, 'doc', 5, 4 * k); IK.hat('bong', x, y, '#a860e0', 12, 40, 0.9); }
    if ((tin === 'T' || tin === 'L') && m.st_uot > 0 && IK.buffLv('nuocDan')) {
      const ds = IK.trongVung(x, y, 90).filter((q) => q !== m).slice(0, IK.buffV('nuocDan'));
      for (const q of ds) { IK.setNoi(x, y, q.x, q.y - q.h / 2, '#a0e8ff'); IK.danh(q, { sat: 10 * k, src: 'chain', choang: 0.4, mau: '#a0e8ff' }); }
    }
    this.trongChuoi = false;
  },
  ket(c) {
    c.xong = 0.3;
    this.tin(this.mucTieu(), c.tin, c.suc);
  },
  bung(ten, tin, suc) {
    const P = G.P, m = this.mucTieu(), k = suc * this.he(tin);
    const x = m ? m.x : P.x + P.dir * 60, y = m ? m.y - m.h / 2 : P.y - 16, san = IK.sanDuoi(x, y) ?? P.y;
    const mau = IK.MAU_TIN[tin];
    this.trongChuoi = true;
    IK.chu(x, y - 30, IK.TEN_HIEU_UNG[ten], mau, 11);
    const no = (nx, ny, r, sat, o = {}) => IK.noVung(nx, ny, r, { sat: sat * k, src: 'chain', mau, ...o });
    const lan = (sat, o) => { const ds = IK.trongVung(x, y, 150).slice(0, 3); let [px, py] = [P.x, P.y - 20]; for (const q of ds) { IK.setNoi(px, py, q.x, q.y - q.h / 2, mau); [px, py] = [q.x, q.y - q.h / 2]; IK.danh(q, { sat: sat * k, src: 'chain', mau, ...o }); this.themTin(q, tin); } };
    const tran = (sat, t, moi, r = 56) => IK.vungNguoi({ x, y: san - 14, r, t, nhip: 0.5, moi: (q) => { if (sat) IK.danh(q, { sat: sat * k, src: 'chain', mau }); moi?.(q); }, ve: (g, v) => IK.veTran(g, v.x, san, v.r, mau, G.t, Math.min(1, v.t * 2)) });
    switch (ten) {
      case 'noDien': case 'noSetLua': case 'trangLua': no(x, y, 48, 35); IK.noHieu(x, y, 48, mau, 'set'); break;
      case 'noLua': case 'rongLua': case 'bienLua': case 'cotLua': case 'noDoc': case 'amBinhLua': no(x, y, 48, 35); IK.noHieu(x, y, 48, mau, ten === 'rongLua' ? 'rong' : ten === 'cotLua' ? 'cot' : 'lua'); if (ten === 'bienLua') for (const d of [-40, 0, 40]) IK.hat('lua', x + d, san, '#ff6a2a', 14, 60, 1); break;
      case 'samVung': no(x, y, 56, 35); for (const d of [-36, 0, 36]) IK.setDanhXuong(x + d, san, mau); break;
      case 'setLan': case 'chumSet': case 'nuocGiat': case 'amBinhSet': case 'docLan': lan(20, ten === 'docLan' ? {} : { choang: 0.3 }); break;
      case 'giatChoang': case 'tranChoang': for (const q of IK.trongVung(x, y, 70)) { IK.trangThai(q, 'choang', 1.5); IK.setDanhXuong(q.x, q.y, mau); } break;
      case 'muaCham': case 'songNuoc': case 'trangLanh': for (const q of IK.trongVung(x, y, 90)) { IK.trangThai(q, 'cham', 1.5, 0.7); IK.trangThai(q, 'uot', 3); } IK.hat('giot', x, y - 40, '#3aa0ff', 30, 90, 0.7, Math.PI / 2, 1.6); IK.vong(x, y, '#3aa0ff', 80, 4, 0.5); break;
      case 'dongBang': for (const q of IK.trongVung(x, y, 60)) IK.trangThai(q, 'choang', 1.5); IK.noHieu(x, y, 50, '#bff0ff', 'bang'); break;
      case 'teLiet': for (const q of IK.trongVung(x, y, 60)) IK.trangThai(q, 'choang', 1.5); IK.noHieu(x, y, 40, '#c8ff80', 'set'); break;
      case 'dayLui': for (const q of IK.trongVung(P.x, P.y - 16, 90)) IK.danh(q, { sat: 6 * k, src: 'chain', kb: 280, choang: 0.6, dir: Math.sign(q.x - P.x) || 1, mau }); IK.vong(P.x, P.y - 16, mau, 90, 5, 0.4); break;
      case 'tranCham': tran(0, 3, (q) => IK.trangThai(q, 'cham', 0.7, 0.7)); break;
      case 'tranDoc': case 'khoiDoc': case 'hoiNuoc': case 'bongDoc': case 'amBinhDoc': tran(8, 3); IK.hat(tin === 'T' ? 'bui' : 'bong', x, y, mau, 20, 40, 1.2); break;
      case 'hoiDan': case 'hutMau': case 'giaiDoc': case 'doiDoc': if (ten === 'giaiDoc' || ten === 'doiDoc') P.doc = 0; P.hoiDan = 3; P.hoiDanV = 4 * suc; IK.vong(P.x, P.y - 16, '#7dffa0', 30, 3, 0.5); if (ten === 'hutMau' && m) IK.setNoi(x, y, P.x, P.y - 16, '#ff5a6e'); break;
      case 'khienLua': case 'khienBang': P.khien = Math.round(25 * suc); P.khienT = 4; P.khienMau = ten === 'khienLua' ? '#ff8a3a' : '#8fe4ff'; IK.vong(P.x, P.y - 16, P.khienMau, 26, 3, 0.5); break;
      case 'hoiMuc': IK.themMuc(15 * suc); IK.hat('sao', P.x, P.y - 20, '#b0a8ff', 10, 40, 0.6); break;
      case 'giamHoi': for (const h in P.hoi) P.hoi[h] = P.hoi[h].map((v) => v - 3); IK.vong(P.x, P.y - 16, '#ffd877', 30, 3, 0.4); break;
      case 'themChieu': P.chieuFree = 1; IK.vong(P.x, P.y - 16, '#ffd877', 30, 3, 0.4); IK.chu(P.x, P.y - 40, 'Chiêu kế miễn mực', '#ffd877'); break;
      case 'hoiSinhNho': if (!G.run.daHoiSinhNho) { G.run.daHoiSinhNho = true; P.hoiSinhNho = 1; IK.chu(P.x, P.y - 40, 'Được hộ mệnh', '#ffd877'); } break;
    }
    if (m && m.hp > 0) this.themTin(m, tin);
    this.trongChuoi = false;
  },
  themTin(m, tin) { // hiệu ứng phụ của cú bộc phát
    if (tin === 'H') IK.trangThai(m, 'chay', 2, 4 * this.he(tin));
    if (tin === 'D') IK.trangThai(m, 'doc', 3, 3 * this.he(tin));
    if (tin === 'T') IK.trangThai(m, 'uot', 2);
  },
};
IK.suKien = (ten) => { if (G.run) Chuoi.suKien(ten); };

// ---------- vài hình hiệu ứng dùng chung ----------
IK.setNoi = (x0, y0, x1, y1, mau) => {
  const pts = [[x0, y0]];
  for (let i = 1; i < 7; i++) pts.push([x0 + (x1 - x0) * i / 7 + (Math.random() - 0.5) * 14, y0 + (y1 - y0) * i / 7 + (Math.random() - 0.5) * 14]);
  pts.push([x1, y1]);
  IK.vfx({ dur: 0.18, ve(g, a) { g.globalCompositeOperation = 'lighter'; g.globalAlpha = 1 - a.t / a.dur; for (const [w, c] of [[5, mau], [1.5, '#ffffff']]) { g.strokeStyle = c; g.lineWidth = w; g.beginPath(); pts.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.stroke(); } g.globalAlpha = 1; g.globalCompositeOperation = 'source-over'; } });
};
IK.setDanhXuong = (x, y, mau) => { IK.setNoi(x + (Math.random() - 0.5) * 20, y - 150, x, y, mau); IK.hat('tia', x, y - 4, mau, 8, 130, 0.2, -Math.PI / 2, 2.4); IK.Am.phat('L'); };
IK.hu = (ten, x, y, dir = 1, song) => { if (IK.hieuUng() && window.HieuUng) window.HieuUng.them(ten, x, y, dir, song); };
IK.noHieu = (x, y, r, mau, kieu) => {
  IK.vong(x, y, mau, r, 5, 0.35); IK.vong(x, y, '#ffffff', r * 0.6, 2, 0.18);
  IK.rungMan(2); IK.Am.xao(0.3, kieu === 'bang' ? 3000 : 600, 0.22);
  if (kieu === 'lua') IK.hat('lua', x, y, mau, 26, 110, 0.7);
  else if (kieu === 'set') { for (let i = 0; i < 6; i++) { const a = i * 1.05; IK.setNoi(x, y, x + Math.cos(a) * r, y + Math.sin(a) * r, mau); } }
  else if (kieu === 'bang') IK.hat('sao', x, y, '#e0ffff', 24, 110, 0.6);
  else if (kieu === 'cot') { IK.vfx({ dur: 0.5, ve(g, a) { const k = 1 - a.t / a.dur; g.globalCompositeOperation = 'lighter'; g.fillStyle = `rgba(255,110,30,${k * 0.6})`; g.fillRect(x - 12 * k, y - 90, 24 * k, 110); g.fillStyle = `rgba(255,230,150,${k})`; g.fillRect(x - 4 * k, y - 90, 8 * k, 110); g.globalCompositeOperation = 'source-over'; } }); IK.hat('lua', x, y, mau, 24, 90, 0.8); }
  else if (kieu === 'rong') { const d = G.P.dir; IK.vfx({ dur: 0.6, ve(g, a) { const k = a.t / a.dur; g.globalCompositeOperation = 'lighter'; for (let i = 12; i >= 0; i--) { const u = k * 1.6 - i * 0.05; if (u < 0 || u > 1.2) continue; IK.quang(g, x + d * (u - 0.6) * 130, y + Math.sin(u * 12) * 14, 12 - i * 0.6, i ? '255,110,30' : '255,230,150', 1 - k); g.globalCompositeOperation = 'lighter'; } g.globalCompositeOperation = 'source-over'; } }); IK.hat('lua', x, y, mau, 20, 80, 0.7); }
  const h = { lua: 'dongDat', bang: 'bangNo', set: 'setDanh' }[kieu];
  if (h) IK.hu(h, x, y + 10);
};
IK.veTran = (g, x, y, r, mau, t, a = 1) => { // trận đồ tròn dưới đất
  g.save(); g.translate(x, y); g.scale(1, 0.28); g.globalAlpha = 0.8 * a; g.strokeStyle = mau; g.lineWidth = 2.5;
  for (const k of [1, 0.72, 0.4]) { g.beginPath(); g.arc(0, 0, r * k, 0, 7); g.stroke(); }
  for (let i = 0; i < 8; i++) { const q = t * 1.2 + i * 0.785; g.beginPath(); g.moveTo(Math.cos(q) * r * 0.4, Math.sin(q) * r * 0.4); g.lineTo(Math.cos(q) * r, Math.sin(q) * r); g.stroke(); }
  g.restore(); g.globalAlpha = 1;
  IK.quang(g, x, y - 6, r * 0.8, IK.rgb(mau), 0.3 * a);
};

// ---------- cập nhật và vẽ hạt, chữ, hiệu ứng ----------
IK.buocHat = (dt) => {
  for (const h of G.hat) {
    h.t -= dt;
    if (h.kieu === 'muc' || h.kieu === 'giot' || h.kieu === 'manh') h.vy += 420 * dt;
    else if (h.kieu === 'lua') { h.vy -= 60 * dt; h.vx *= Math.pow(0.1, dt); h.vy *= Math.pow(0.2, dt); }
    else if (h.kieu === 'bong') { h.vy -= 40 * dt; h.vx *= Math.pow(0.05, dt); }
    else if (h.kieu === 'la') { h.vy += 40 * dt; h.vy *= Math.pow(0.2, dt); h.vx += Math.sin(h.t * 9) * 60 * dt; }
    else { h.vx *= Math.pow(h.kieu === 'tia' ? 0.01 : 0.05, dt); h.vy *= Math.pow(0.02, dt); }
    h.x += h.vx * dt; h.y += h.vy * dt;
    if ((h.kieu === 'muc' || h.kieu === 'manh') && IK.dac(h.x, h.y)) h.t = 0;
  }
  for (let i = G.hat.length - 1; i >= 0; i--) if (G.hat[i].t <= 0) G.hat.splice(i, 1);
  for (const c of G.chu) { c.t -= dt; c.vy += 140 * dt; c.x += c.vx * dt; c.y += c.vy * dt; }
  G.chu = G.chu.filter((c) => c.t > 0);
  for (const a of G.vfx) { a.t += dt; a.up?.(dt, a); if (a.t >= a.dur) a.het?.(a); }
  G.vfx = G.vfx.filter((a) => a.t < a.dur);
  for (const b of G.bao) { b.t -= dt; b.up?.(b, dt); if (b.t <= 0) b.no?.(b); }
  G.bao = G.bao.filter((b) => b.t > 0);
};
IK.veHat = (g) => {
  for (const h of G.hat) {
    const { x, y } = h, k = h.t / h.t0;
    if (h.kieu === 'tia') { g.strokeStyle = h.mau; g.lineWidth = 0.5 + k * 1.5; g.beginPath(); g.moveTo(x, y); g.lineTo(x - h.vx * 0.045, y - h.vy * 0.045); g.stroke(); continue; }
    g.fillStyle = h.mau;
    if (h.kieu === 'muc' || h.kieu === 'manh') g.fillRect(x, y, h.c + 0.5, h.c + 0.5);
    else if (h.kieu === 'lua') { g.globalAlpha = Math.min(1, k * 1.5); g.beginPath(); g.moveTo(x, y - h.c * 2.4 * k - 1); g.lineTo(x + h.c, y); g.lineTo(x, y + h.c * 0.8); g.lineTo(x - h.c, y); g.fill(); if (k > 0.6) { g.fillStyle = '#fff0c0'; g.fillRect(x - 0.5, y - 1, 1, 1.5); } g.globalAlpha = 1; }
    else if (h.kieu === 'giot') { g.beginPath(); g.arc(x, y, h.c * 0.8, 0, 7); g.fill(); g.fillStyle = '#e0f4ff'; g.fillRect(x - 0.5, y - 1, 0.8, 0.8); }
    else if (h.kieu === 'bong') { g.strokeStyle = h.mau; g.lineWidth = 0.8; g.beginPath(); g.arc(x, y, h.c + (1 - k) * 1.5, 0, 7); g.stroke(); g.fillRect(x - 0.6, y - 1.4, 0.8, 0.8); }
    else if (h.kieu === 'la') { g.save(); g.translate(x, y); g.rotate(h.t * 7); g.fillRect(-2.5, -1, 5, 2); g.restore(); }
    else if (h.kieu === 'sao') { g.globalAlpha = k; g.fillRect(x - 2, y, 4.5, 0.8); g.fillRect(x, y - 2, 0.8, 4.5); g.globalAlpha = 1; }
    else { g.globalAlpha = k * 0.55; const r = (1 - k) * 4 + 1.5; g.fillRect(x - r / 2, y - r / 2, r, r * 0.7); g.globalAlpha = 1; }
  }
};
IK.veBao = (g) => {
  for (const b of G.bao) {
    const k = 1 - b.t / b.t0, nhay = 0.55 + 0.45 * Math.abs(Math.sin(k * k * 18));
    g.fillStyle = `rgba(255,70,20,${0.18 + k * 0.2})`; g.strokeStyle = `rgba(255,110,40,${nhay})`; g.lineWidth = 1.5;
    if (b.kieu === 'tron') { g.beginPath(); g.arc(b.x, b.y, b.r, 0, 7); g.fill(); g.stroke(); g.beginPath(); g.arc(b.x, b.y, b.r * k, 0, 7); g.stroke(); }
    else if (b.kieu === 'dau') { g.beginPath(); g.arc(b.x(), b.y(), 9, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * k); g.stroke(); IK.chuVien(g, '!', b.x(), b.y() + 4, 11, '#ff6a28'); }
    else { g.fillRect(b.x, b.y, b.w, b.h); g.strokeRect(b.x, b.y, b.w, b.h); g.fillRect(b.x, b.y + b.h - b.h * k, b.w, b.h * k); }
  }
};
})();
