// Vòng chơi: vào ải, qua map, trùm, thắng thua, lưu giữa ải, điều khiển, camera, vẽ và bảng trên màn.
(() => {
'use strict';
const IK = window.IK;
const G = IK.G;
const O = IK.O;
const { kep } = IK;
const S = IK.S, H = IK.H, Z = IK.Z;
const D = () => IK.Save.d;

const cv = document.getElementById('man'), g = cv.getContext('2d');
let cvGach = null;
G.giu = { trai: false, phai: false, len: false, xuong: false, nhay: false, danh: false };
G.bam = { nhay: 0, danh: 0, ne: 0, c1: 0, c2: 0, doi: 0 };
G.cam = 0; G.camY = 0; G.V = 320; G.combo = 0; G.comboT = 0; G.nutTT = []; G.boss = null; G.tenTrum = null;

function coMan() {
  const w = window.innerWidth, h = window.innerHeight;
  IK.W = Math.round(kep(H * w / Math.max(1, h), 320, 468));
  G.V = IK.V = IK.W / Z;
  cv.width = IK.W * S; cv.height = H * S;
  const k = Math.min(w / cv.width, h / cv.height);
  cv.style.width = `${cv.width * k}px`; cv.style.height = `${cv.height * k}px`;
  g.imageSmoothingEnabled = false;
  document.documentElement.style.setProperty('--k', String(kep(Math.min(h / 400, w / 800), 0.72, 1.15)));
}
addEventListener('resize', coMan);
coMan();

// ---------- điều khiển ----------
const PHIM = { ArrowLeft: 'trai', KeyA: 'trai', ArrowRight: 'phai', KeyD: 'phai', ArrowUp: 'len', KeyW: 'len', ArrowDown: 'xuong', KeyS: 'xuong', Space: 'nhay', KeyK: 'nhay', KeyJ: 'danh', KeyL: 'ne', ShiftLeft: 'ne', KeyU: 'c1', KeyI: 'c2', KeyO: 'doi', KeyQ: 'doi', KeyE: 'tt', KeyR: 'binh', KeyM: 'manh', Escape: 'dung' };
const bamNut = (ten) => {
  if (IK.UI?.dangMo) { if (ten === 'dung') IK.UI.quayLai(); return; }
  if (!G.M || !G.P) return;
  if (ten in G.giu) G.giu[ten] = true;
  if (ten === 'nhay') G.bam.nhay = 0.14;
  else if (ten === 'len') G.bam.len = 0.14;
  else if (ten === 'danh') G.bam.danh = G.P.hon.id === 'truongChi' ? 0.16 : 0.3;
  else if (ten === 'ne') G.bam.ne = 0.14;
  else if (ten === 'c1' || ten === 'c2' || ten === 'doi') { if (ban()) G.bam[ten] = 0.25; else lamNgay(ten); }
  else if (ten === 'tt') { const n = G.nutTT[0]; if (n) { thaPhim(); n.fn(); } }
  else if (ten === 'binh') uongBinh();
  else if (ten === 'manh' && IK.THU) thuManh();
  else if (ten === 'dung') { thaPhim(); IK.UI?.mo('tamDung'); }
};
// đang tung chiêu, bị hất hoặc vừa đổi hồn thì nhớ lại, rảnh là làm ngay
const ban = () => !!(G.P.chieuDang || G.P.bat > 0);
const lamNgay = (ten) => { if (ten === 'doi') IK.Player.doiHon(); else IK.Player.chieu(ten === 'c1' ? 0 : 1); };
const thaNut = (ten) => { if (ten in G.giu) G.giu[ten] = false; };
const thaPhim = () => { for (const k in G.giu) G.giu[k] = false; for (const k in G.bam) G.bam[k] = 0; datCan(0, 0); };
addEventListener('keydown', (e) => { const t = PHIM[e.code]; if (!t) return; e.preventDefault(); if (!e.repeat) bamNut(t); });
addEventListener('keyup', (e) => { const t = PHIM[e.code]; if (t) thaNut(t); });
addEventListener('blur', () => thaPhim());

const can = document.getElementById('di'), num = can?.querySelector('i');
let ngonCan = null;
function datCan(x, y) { if (num) { can.style.setProperty('--x', `${x}px`); can.style.setProperty('--y', `${y}px`); } }
const keoCan = (e) => {
  const r = can.getBoundingClientRect();
  let x = e.clientX - (r.left + r.width / 2), y = e.clientY - (r.top + r.height / 2);
  const d = Math.hypot(x, y), m = r.width * 0.32;
  if (d > m) { x *= m / d; y *= m / d; }
  datCan(x, y);
  const nguong = r.width * 0.1;
  G.giu.trai = x < -nguong; G.giu.phai = x > nguong;
  G.giu.len = y < -r.width * 0.2; G.giu.xuong = y > r.width * 0.2;
};
if (can) {
  can.addEventListener('pointerdown', (e) => { e.preventDefault(); ngonCan = e.pointerId; try { can.setPointerCapture(e.pointerId); } catch { /* giả lập */ } keoCan(e); });
  can.addEventListener('pointermove', (e) => { if (e.pointerId === ngonCan) keoCan(e); });
  for (const s of ['pointerup', 'pointercancel', 'lostpointercapture']) can.addEventListener(s, (e) => { if (e.pointerId !== ngonCan) return; ngonCan = null; G.giu.trai = G.giu.phai = G.giu.len = G.giu.xuong = false; datCan(0, 0); });
}
if (can) {
  document.addEventListener('pointerdown', (e) => {
    if (e.pointerType === 'mouse' || ngonCan !== null || IK.UI?.dangMo || !document.body.classList.contains('trongTran')) return;
    if ((e.target !== cv && e.target !== document.body) || e.clientX > innerWidth * 0.45 || e.clientY < 56) return;
    e.preventDefault();
    const n = can.offsetWidth / 2;
    can.style.left = `${Math.max(4, e.clientX - n)}px`; can.style.top = `${Math.min(innerHeight - 2 * n - 4, e.clientY - n)}px`; can.style.bottom = 'auto';
    ngonCan = e.pointerId; try { can.setPointerCapture(e.pointerId); } catch { /* giả lập */ } keoCan(e);
  });
  for (const s of ['pointerup', 'pointercancel', 'lostpointercapture']) can.addEventListener(s, () => { if (ngonCan === null) can.style.left = can.style.top = can.style.bottom = ''; });
}
for (const el of document.querySelectorAll('[data-nut]')) {
  const ten = el.dataset.nut;
  el.addEventListener('pointerdown', (e) => { e.preventDefault(); el.classList.add('an'); try { el.setPointerCapture(e.pointerId); } catch { /* giả lập */ } bamNut(ten); });
  for (const s of ['pointerup', 'pointercancel', 'lostpointercapture']) el.addEventListener(s, () => { el.classList.remove('an'); thaNut(ten); });
}

function thuManh() { // nút thử bậc mực
  const P = G.P;
  P.bacThu = P.bacThu === null ? (IK.bacMuc() + 1) % 4 : (P.bacThu + 1) % 4;
  IK.chu(P.x, P.y - 58, `Thử mạnh ${P.bacThu + 1}/4`, '#ffd877', 10);
}
function uongBinh() {
  const P = G.P;
  if (!G.run || P.hp <= 0 || D().binh <= 0 || P.hp >= P.toiDa) return;
  D().binh--; IK.Save.ghi();
  IK.hoiMau(P.toiDa * 0.45);
}

// ---------- vào ải ----------
const Game = IK.Game = { canh: 'nha', ketThuc: 0, chuyen: 0, huongDanBuoc: 0 };

Game.batDau = (so, boCong) => { // boCong: chỉ bản thử dùng, để nhảy thẳng tới ải bất kỳ
  const d = D();
  // chọn lại đúng cửa đang dở là chơi tiếp, không phải bỏ lượt rồi mở lượt mới ngay giữa đường
  if (d.dangChoi?.so === so) { Game.tiepTuc(); return { duoc: true }; }
  const cong = !boCong && IK.Save.congKhoa(so); // xét trước khi bỏ ải đang dở
  if (cong) return { duoc: false, ly: `Cổng ${cong.ten} chưa mở (${cong.gia} xu).` };
  if (d.dangChoi) boDo();
  const daQua = d.daQua.includes(so);
  // chưa có lượt, hoặc vào ải không nằm sau cửa nào: bắt đầu lượt mới
  const trongLuot = !!d.luot && d.luot.cua.includes(so);
  const v = IK.Save.vaoAi(so, trongLuot);
  if (!v.duoc) return { duoc: false, ly: 'Hết năng lượng. Đợi hồi, hoặc dùng bộ cơ bản để đi lượt mới.' };
  if (!trongLuot) {
    if (d.luot) IK.Save.ketLuot(true);
    d.luot = { qua: [], cua: [so], mienPhi: v.mienPhi };
  }
  d.luot.cua = [so]; // đã bước qua cửa thì không đổi nữa
  const n = IK.Save.soAiDangDi(so);
  // phòng đặc biệt: cứ 2 ải chắc chắn gặp ít nhất một lần, không lặp loại vừa gặp
  let phongDo = null;
  if (so >= 16 || (d.khongPhong || 0) >= 1 || Math.random() < 0.5) {
    const ds = IK.PHONGDB.filter((p) => p.id !== d.phongTruoc && (so < 16 || !IK.PHONG_MOI || IK.PHONG_MOI.includes(p.id)));
    phongDo = { map: 2 + (Math.random() * 3 | 0), id: IK.chon(ds).id };
    d.khongPhong = 0; d.phongTruoc = phongDo.id;
  } else d.khongPhong = (d.khongPhong || 0) + 1;
  d.dangChoi = { so, mapSo: 1, n, daQua, mienPhi: !!d.luot.mienPhi, sach: { ...d.sach }, mat: { giayDo: 0, dongDo: 0, mucTau: 0 }, hat: 1 + (Math.random() * 1e6 | 0), phongDo, hp: null, muc: 50, honI: 0, daHoiSinh: false, daTraXu: false, daNieu: false, honNhan: 0, ha: 0 };
  IK.Save.ghi();
  taiRun();
  return { duoc: true };
};
Game.tiepTuc = () => { if (D().dangChoi) taiRun(); };

function taiRun() {
  const d = D(), c = d.dangChoi, ai = IK.AI[c.so - 1];
  IK.Save.chuanBo();
  G.run = { ...c, sach: { ...c.sach }, mat: { ...c.mat }, ai, bo: d.bo, mech: {}, vongAm: 0, noiDut: 0, daHoiSinhNho: false, ha5: 0, lienHa: -9, tich10: 0, honLe: 0, trungTrum: false };
  G.P = null;
  Game.canh = 'tran';
  IK.UI?.dong();
  vaoMap(c.mapSo);
}

function donDep() {
  G.mobs = []; G.shots = []; G.dan = []; G.vung = []; G.bao = []; G.hat = []; G.vfx = []; G.chu = []; G.vat = [];
  G.ngoi = false; G.boss = null; G.tenTrum = null; G.rung = G.dung = G.cham = G.loe = G.phong = 0; G.cc = null; G.xong = false; G.nutTT = [];
  Game.gucT = Game.ketThuc = 0; // đang ngã mà bỏ lượt thì không được lây sang lượt sau
  window.HieuUng?.xoa();
  IK.Player.bong.length = 0;
  IK.Chuoi.reset();
  thaPhim();
}

function dungMap(M) { // phần chung khi mở một bản đồ
  G.M = M;
  cvGach ||= document.createElement('canvas');
  IK.World.veGach(M, cvGach);
  IK.World.taoCanh(M);
}

function vaoMap(mapSo) {
  const r = G.run, ai = r.ai;
  donDep();
  r.mapSo = mapSo;
  const phongDo = r.phongDo && r.phongDo.map === mapSo ? r.phongDo.id : null;
  const M = IK.World.tao(ai, mapSo, r.hat + mapSo * 7919, phongDo);
  dungMap(M);
  const co = IK.cheCoChe(M);
  r.mech = co.m; r.coChe = co.def;
  r.vongAm = IK.buffV('vongAm'); r.noiDut = IK.buffV('noiDut'); r.daHoiSinhNho = false;
  IK.raiTrangTri(M);
  const cu = G.P;
  IK.Player.tao(M.vao.x, M.vao.y);
  const P = G.P;
  if (cu) { P.hp = Math.min(P.toiDa, cu.hp); P.muc = Math.max(50, cu.muc); if (cu.honI) doiNhanh(P); P.hoiSinhNho = cu.hoiSinhNho; }
  else { if (r.hp != null) P.hp = kep(r.hp, 1, P.toiDa); P.muc = Math.max(50, r.muc || 50); if (r.honI) doiNhanh(P); }
  if (mapSo === 5 && !r.daHoiTrum) { r.daHoiTrum = true; P.hp = Math.min(P.toiDa, P.hp + Math.round(P.toiDa * 0.3)); } // tải lại trang không hồi thêm
  P.tre = P.hp;
  r.phongDB = null;
  if (M.phongDo) r.phongDB = IK.taoPhongDB(M, phongDo);
  if (mapSo === 5) { M.cong.khoa = true; IK.taoTrum(ai.trum); }
  else raiQuai(M);
  r.ruong = M.ruong.map((p, i) => ({ ...p, mo: !!r.ruongMo?.includes(`${mapSo}:${i}`) })); // rương đã mở thì tải lại trang vẫn mở
  if (r.phongDB && r.phongDo.xong) { r.phongDB.xong = true; M.cong.khoa = false; }
  IK.Them.mapMoi(M);
  G.cam = kep(P.x - G.V / 2, 0, Math.max(0, M.rong - G.V)); G.camY = kep(P.y - IK.VH * 0.6, 0, Math.max(0, M.cao - IK.VH));
  Game.ketThuc = 0; Game.chuyen = 0.5;
  G.tenTrum = { ten: mapSo === 1 ? ai.ten : mapSo === 5 ? ai.tenTrum : `${ai.ten} · ${mapSo}/5`, t: 2.4, phu: mapSo === 1 ? ai.moCoChe : '' };
  luuGiua();
  IK.Am.choiNhac(ai.nhac, ai.so, mapSo);
  // phòng giải xong mà chưa kịp chọn sách đã đóng trang: mời lại đúng ba cuốn đó
  if (phongDo && D().dangChoi?.sachMoi?.khoa === 'phong') chonSach('phong');
}
function doiNhanh(P) { P.honI = 1; P.hon = P.honDS[1] || P.honDS[0]; P.doiHoi = 0; const id = IK.vkThu || G.run.bo.vk[P.hon.id]; P.vk = IK.vk(id); const co = IK.Save.d.vk[id], v = IK.vkThu ? co || { da: [] } : IK.Save.coVk(id); P.da = v.da.slice(0, IK.vkThu && !co ? 0 : IK.Save.oKham(id)); P.diemToiDa = ({ but: 3, no: 5, phuDong: 5, thachSanh: 4, chuDao: 3 })[P.hon.id] || 0; if (P.hon.id === 'but' && IK.nangHon('but') >= 3) P.diemToiDa = 4; if (P.hon.id === 'no' && IK.nangHon('no') >= 2) P.diemToiDa = 6; if (P.hon.id === 'phuDong' && IK.nangHon('phuDong') >= 3) P.diemToiDa = 7; if (P.hon.id === 'thachSanh' && IK.nangHon('thachSanh') >= 2) P.diemToiDa = 5; if (P.hon.id === 'chuDao' && IK.nangHon('chuDao') >= 2) P.diemToiDa = 4; }

function raiQuai(M) {
  const r = G.run, so = r.ai.quai.filter((q) => IK.QUAI[q]);
  if (!so.length) so.push(1);
  const bay = so.filter((q) => IK.QUAI[q].lop === 'bay'), dat = so.filter((q) => IK.QUAI[q].lop !== 'bay');
  const phongAn = M.phong.filter((p) => p.loai === 'dau' || p.loai === 'do');
  // xáo theo hạt của lượt (không ngẫu nhiên thật) để tải lại trang vẫn biết con nào đã hạ
  const nn = IK.hatGiong(r.hat + r.mapSo * 131);
  const cho = M.quai.filter((q) => !phongAn.some((p) => q.x >= p.x0 && q.x < p.x1 && q.y > p.y0 && q.y <= p.y1))
    .map((q) => [nn(), q]).sort((a, b) => a[0] - b[0]).map((x) => x[1]).slice(0, 22);
  const daHa = D().dangChoi?.quaiDaHa?.[r.mapSo] || [];
  let nang = 0, i = 0;
  cho.forEach((c, k) => {
    const ds = c.bay && bay.length ? bay : dat.length ? dat : so;
    let q = ds[i++ % ds.length];
    if (IK.QUAI[q].lop === 'nang' && ++nang > 4) q = ds.find((x) => IK.QUAI[x].lop !== 'nang') || q;
    if (daHa.includes(k)) return; // con này hạ rồi: không mọc lại để cày thêm nguyền hồn
    const m = IK.taoQuai(q, c.x, c.bay ? c.y - 24 : c.y);
    m.choDat = k;
    G.mobs.push(m);
  });
}

function luuGiua() {
  const c = D().dangChoi, r = G.run, P = G.P;
  if (!c || !r || Game.gucT > 0) return; // đã ngã thì số phận chốt rồi (xem Game.guc), không ghi đè
  Object.assign(c, { mapSo: r.mapSo, sach: { ...r.sach }, mat: { ...r.mat }, hp: P.hp, muc: P.muc, honI: P.honI, daHoiSinh: r.daHoiSinh, daTraXu: r.daTraXu, daNieu: r.daNieu, sachNhan: r.sachNhan, honNhan: r.honNhan, ha: r.ha, phongDo: r.phongDo, ruongMo: r.ruongMo, daHoiTrum: r.daHoiTrum });
  IK.Save.ghi();
}

// ---------- phần thưởng ----------
function themHon(v) {
  const r = G.run;
  r.honLe += v * (r.mienPhi ? 0.5 : 1) * (IK.mucDo?.().hon || 1);
  const n = Math.floor(r.honLe);
  if (n > 0) { r.honLe -= n; D().hon += n; r.honNhan += n; }
}
Game.haQuai = (m, o) => {
  const r = G.run, P = G.P;
  if (!r || Game.canh !== 'tran') return;
  r.ha++;
  const c = D().dangChoi;
  if (c && m.choDat !== undefined) ((c.quaiDaHa ||= {})[r.mapSo] ||= []).push(m.choDat); // ghi cùng chỗ với ví để luôn khớp nhau
  if (!m.trieu) {
    themHon(m.boss ? 60 + 10 * (r.n - 1) : m.lop === 'nang' ? 5 : 1);
    if (IK.Save.themXp(P.vk.id, m.boss ? 40 : IK.LOP[m.lop].xp)) { IK.chu(P.x, P.y - 74, 'Vũ khí lên cấp!', '#ffd877', 11); }
  }
  if (IK.buffLv('hutMuc')) IK.hoiMau(IK.buffV('hutMuc'), true);
  // luật: chuỗi không được kích chuỗi khác, nên quái chết vì chuỗi thì không phát sự kiện
  const doChuoi = o?.src === 'chain';
  if (!doChuoi) {
    IK.suKien('haQuai'); if (m.boss) IK.hu('haTrum', m.x, m.y);
    if (++r.ha5 >= 5) { r.ha5 = 0; IK.suKien('ha5'); }
    if (G.t - r.lienHa < 3) IK.suKien('haLien');
    r.lienHa = G.t;
    if (m.lop === 'nang' || m.boss) IK.suKien('haLon');
  }
  if (P.hon.id === 'thachSanh' && IK.nangHon('thachSanh') >= 5 && IK.diemYeu(m, o.dir)) IK.hoiMau(4, true);
  if (P.hon.id === 'baTrieu' && IK.nangHon('baTrieu') >= 5 && !P.dat) { P.vy = -280; P.nhay2 = true; }
  if (P.hon.id === 'chuCuoi' && !m.boss && Math.random() < (IK.nangHon('chuCuoi') >= 2 ? 0.45 : 0.3)) roiLa(m.x, m.y - m.h / 2, doChuoi);
  if (m.boss) { Game.ketThuc = 3.2; G.shots.length = 0; G.bao.length = 0; for (const q of G.mobs) if (q !== m && q.hp > 0) IK.ha(q, { src: 'moi', dir: 1 }); G.cham = 1.2; IK.loe('#ffffff', 0.15); IK.rungMan(8); IK.Am.phat('gam'); IK.Am.choiNhac(null); }
};
function roiLa(x, y, doChuoi) {
  IK.vfx({ dur: 9, x, y, vy: -90, up(dt, a) {
    a.vy = Math.min(60, a.vy + 260 * dt);
    if (!IK.dungDuoc(a.x, a.y + a.vy * dt)) a.y += a.vy * dt;
    const P = G.P;
    if (a.t > 0.4 && Math.abs(P.x - a.x) < 14 && Math.abs(P.y - 14 - a.y) < 22) {
      a.t = a.dur;
      const c = IK.nangHon('chuCuoi');
      if (P.hp >= P.toiDa && c >= 5) { P.khien = 20; P.khienT = 5; P.khienMau = '#9dff70'; } else IK.hoiMau((c >= 3 ? 6 : 4) * (1 + IK.buffV('netSau') / 100));
      if (c >= 4) IK.themMuc(8);
      if (!doChuoi) IK.suKien('nhatLa'); IK.Am.phat('nhat');
    }
  }, ve(g, a) { if (a.t > 7 && Math.sin(a.t * 20) > 0) return; g.save(); g.translate(a.x, a.y - 3 + Math.sin(a.t * 4)); g.rotate(Math.sin(a.t * 3) * 0.6); IK.quang(g, 0, 0, 12, '150,255,100', 0.7); g.fillStyle = '#0b0816'; g.beginPath(); g.ellipse(0, 0, 6, 3.5, 0, 0, 7); g.fill(); g.fillStyle = '#9ddc5a'; g.beginPath(); g.ellipse(0, 0, 5, 2.6, 0, 0, 7); g.fill(); g.fillStyle = '#3a6a24'; g.fillRect(-5, -0.4, 10, 0.8); g.restore(); } });
}

// rương: nguyên liệu, đá, đồ theo nhánh (không cho xu vì xu chỉ từ việc học)
function moRuong(c) {
  IK.hu('moRuong', c.x, c.y);
  const r = G.run, d = D();
  (r.ruongMo ||= []).push(`${r.mapSo}:${r.ruong.indexOf(c)}`);
  c.mo = true; IK.Am.phat('ruong'); IK.hat('sao', c.x, c.y - 10, '#ffd877', 24, 110, 0.8); IK.vong(c.x, c.y - 8, '#ffd877', 36, 3);
  let y = c.y - 24;
  const bao = (s, mau) => { IK.chu(c.x, y, s, mau, 9); y -= 11; };

  const nl = Math.random() < 0.5 ? 'giayDo' : 'dongDo';
  r.mat[nl]++; bao(nl === 'giayDo' ? '+1 Giấy Dó' : '+1 Đồng Đỏ', '#e8d8a0');
  if (Math.random() < 0.1) { r.mat.mucTau++; bao('+1 Mực Tàu', '#b0a8ff'); }
  const nhanh = r.ai.nhanh, x = Math.random();
  if (nhanh === 'A' && x < 0.12) { const ds = IK.VK.filter((v) => !d.vk[v.id]); if (ds.length) { const v = IK.chonVk(ds); IK.Save.coVk(v.id); bao(`Vũ khí: ${v.ten}`, '#ffb347'); } }
  else if (nhanh === 'B' && x < 0.18) themDoNgau(['phu', 'bua'], bao);
  else if (nhanh === 'C' && x < 0.18) { themDoNgau(['ao'], bao); }
  else if (nhanh === 'D' && x < 0.2) { const k = IK.chon(['H', 'T', 'L', 'D', 'phong', 'tho', 'kim', 'moc']); d.da[k] = (d.da[k] || 0) + 1; bao(IK.DA[k].ten, IK.DA[k].mau); }
  else if (x < (nhanh >= 'E' ? 0.22 : 0.05)) themDoNgau(['phu', 'ao', 'bua'], bao);
  luuGiua(); IK.Save.ghi();
}
function themDoNgau(nhom, bao) { const it = IK.chon(IK.ITEM.filter((i) => nhom.includes(i.nhom) && !IK.Save.laDoCoBan(i.id))); IK.Save.themDo(it.id, 0); bao(it.ten, '#ffb347'); }

Game.cacSach = () => { // 3 cuốn để chọn
  const r = G.run, d = D();
  const mo = Math.max(r.n, IK.Save.daTungQua().length + 1); // qua càng nhiều ải thì càng nhiều loại sách xuất hiện
  const ds = IK.BUFF.filter((b) => (r.sach[b.id] || 0) < 3 && b.tuAi <= mo && (!b.an || d.moSach[b.id]));
  return IK.xao(ds).slice(0, 3);
};
// khoa: chỗ phát sách trong ải ('cong2', 'cong4', 'phong'). Mỗi chỗ một cuốn: tải lại trang không bốc lại, không nhận thêm, không mất
function chonSach(khoa, xong) {
  const r = G.run, c = D().dangChoi;
  if (r.sachNhan?.includes(khoa)) { xong?.(); return; }
  const cu = c?.sachMoi?.khoa === khoa ? c.sachMoi.ds.map((id) => IK.BUFF.find((b) => b.id === id)).filter(Boolean) : [];
  const ds = cu.length ? cu : Game.cacSach();
  const daNhan = () => { (r.sachNhan ||= []).push(khoa); if (c) delete c.sachMoi; };
  if (!ds.length) { daNhan(); themHon(20); luuGiua(); IK.chu(G.P.x, G.P.y - 50, '+20 nguyền hồn', '#8fe0ff', 10); xong?.(); return; }
  const daDoi = cu.length > 0 && !!c.sachMoi.daDoi; // đã đổi 3 cuốn trước khi tải lại thì không cho đổi nữa
  if (c) { c.sachMoi = { khoa, ds: ds.map((b) => b.id), daDoi }; IK.Save.ghi(); }
  thaPhim();
  IK.UI.chonSach(ds, r.sach, (b) => {
    daNhan();
    r.sach[b.id] = (r.sach[b.id] || 0) + 1;
    const P = G.P;
    if (b.id === 'giayBen') { const cu = P.toiDa; P.toiDa = Math.round(100 * (1 + IK.buffV('giayBen') / 100)); P.hp += P.toiDa - cu; }
    if (b.id === 'nghienDay') P.mucToiDa = 100 + IK.buffV('nghienDay');
    if (b.id === 'vongAm') r.vongAm = IK.buffV('vongAm');
    if (b.id === 'noiDut') r.noiDut = IK.buffV('noiDut');
    IK.Am.phat('cap'); IK.chu(P.x, P.y - 48, `${b.ten} cấp ${r.sach[b.id]}`, '#ffd877', 11);
    luuGiua();
    xong?.();
  }, { daDoi, khiDoi: (moi) => { if (c) { c.sachMoi = { khoa, ds: moi.map((b) => b.id), daDoi: true }; IK.Save.ghi(); } } });
}
Game.thuongPhong = () => {
  const r = G.run, d = D();
  if (r.phongDo) r.phongDo.xong = true;
  themHon(30);
  const x = Math.random() * 3 | 0;
  if (x === 0) { r.mat.mucTau++; IK.chu(G.P.x, G.P.y - 50, '+30 nguyền hồn, +1 Mực Tàu', '#ffd877', 10); }
  else if (x === 1) chonSach('phong');
  else { d.da.pha++; IK.chu(G.P.x, G.P.y - 50, '+30 nguyền hồn, +1 Đá Phá', '#ffd877', 10); }
  luuGiua(); IK.Save.ghi();
};

// ---------- qua cổng ----------
function quaCong() {
  const r = G.run;
  if (r.mapSo >= 5) return;
  Game.chuyen = 99;
  IK.Am.phat('cong');
  IK.Save.themXp(G.P.vk.id, 4);
  const sang = () => vaoMap(r.mapSo + 1);
  const xep = () => { if (r.mapSo === 4) { thaPhim(); IK.UI.mo('xepChuoi', { trongAi: true, xong: () => { IK.UI.dong(); sang(); } }); } else sang(); };
  if (r.mapSo === 2 || r.mapSo === 4) chonSach('cong' + r.mapSo, xep); else xep();
}

// ---------- thắng, thua ----------
function thang() {
  const r = G.run, d = D(), so = r.ai.so, lanDau = !d.daQua.includes(so), daTung = IK.Save.daTungQua().includes(so);
  Game.canh = 'ket';
  const thuong = [];
  if (lanDau) {
    d.daQua.push(so); r.mat.mucTau++; thuong.push('+1 Mực Tàu (lần đầu)');
    const nhanh = r.ai.nhanh;
    if (nhanh === 'D' || Math.random() < 0.35) { d.da.huyet++; thuong.push('Đá Huyết'); }
    if (nhanh === 'A') { const ds = IK.VK.filter((v) => !d.vk[v.id]); if (ds.length) { const v = IK.chonVk(ds); IK.Save.coVk(v.id); thuong.push(`Vũ khí: ${v.ten}`); } }
    if (nhanh === 'B' || nhanh === 'C') themDoNgau(nhanh === 'B' ? ['phu', 'bua'] : ['ao'], (s) => thuong.push(s));
    if (nhanh >= 'E') themDoNgau(['phu', 'ao', 'bua'], (s) => thuong.push(s));
    if (!daTung) for (const h of IK.HON) if (h.moAi === so) { IK.Save.honCua(h.id); thuong.push(`Linh Thể mới: ${h.ten}`); }
    if (!daTung && [5, 8, 11, 14].every((s) => d.daQua.includes(s)) && [5, 8, 11, 14].includes(so)) thuong.push('Linh Thể mới: Thuận Thiên');
    if (IK.CUOI.includes(so)) thuong.push(d.muc < 2 ? `Bạn đã xong mức ${IK.MUC[d.muc].ten}. Mức ${IK.MUC[d.muc + 1].ten} đã mở ở Bản đồ!` : 'Bạn đã xong mức Khó. Trang sách cuối đã trọn vẹn!');
  }
  for (const k in r.mat) d.mat[k] += r.mat[k];
  d.sach = { ...r.sach };
  d.luot?.qua.push(so);
  const xongLuot = !d.luot || d.luot.qua.length >= IK.TANG.length;
  if (!xongLuot) d.luot.cua = IK.Save.rutCua(d.luot.qua.length);
  const info = { thang: true, ai: r.ai, thuong, hon: r.honNhan, ha: r.ha, mat: { ...r.mat }, lanDau, xongLuot };
  d.dangChoi = null; d.tram = { so };
  if (xongLuot) IK.Save.ketLuot(false);
  IK.Save.ghi();
  IK.Am.phat('chieng');
  IK.UI.mo('ketQua', info);
}
function boDo() { // bỏ dở hoặc chết: hết lượt
  if (D().dangChoi) IK.Save.ketLuot(true);
}
function thua() {
  const r = G.run;
  Game.canh = 'ket';
  const info = { thang: false, ai: r.ai, hon: r.honNhan, ha: r.ha, mat: { ...r.mat }, map: r.mapSo };
  boDo();
  IK.Am.choiNhac(null);
  IK.UI.mo('ketQua', info);
}
Game.guc = () => {
  if (Game.canh !== 'tran' || Game.gucT > 0) return;
  // chốt vào bản lưu ngay lúc ngã: tắt app giữa cảnh ngã không được sống lại
  const c = D().dangChoi, r = G.run;
  if (c && IK.buffLv('hoiSinh') && !r.daHoiSinh) { c.daHoiSinh = true; c.hp = Math.max(1, Math.round(G.P.toiDa * IK.buffV('hoiSinh') / 100)); IK.Save.ghi(); }
  else boDo();
  Game.gucT = 1.4; G.cham = 0.8; IK.Am.phat('dau'); IK.rungMan(6);
};
function song(tl) {
  const P = G.P;
  IK.hu('hoiSinh', P.x, P.y); P.hp = Math.max(1, Math.round(P.toiDa * tl)); P.tre = P.hp; P.dau = 2; P.batTu = 2; P.chet = 0; P.dayT = G.t; P.hoiSinhT = G.t; P.vx = P.vy = 0; P.don = null; P.chieuDang = null;
  if (P.y > G.M.cao || IK.oTai(P.x, P.y - 3) === 3) { const a = P.anToan || G.M.vao; P.x = a.x; P.y = a.y; }
  G.shots.length = 0;
  for (const m of G.mobs) if (!m.boss && Math.abs(m.x - P.x) < 80) { m.vx = Math.sign(m.x - P.x) * 250; IK.trangThai(m, 'choang', 1); }
  IK.vong(P.x, P.y - 16, '#ffd877', 90, 6, 0.6); IK.hat('lua', P.x, P.y - 18, '#ffd877', 40, 120, 1); IK.Am.phat('chieng');
  Game.canh = 'tran';
}
function quyetDinhChet() {
  const r = G.run;
  if (IK.buffLv('hoiSinh') && !r.daHoiSinh) { r.daHoiSinh = true; luuGiua(); D().dangChoi.daHoiSinh = true; IK.Save.ghi(); song(IK.buffV('hoiSinh') / 100); IK.chu(G.P.x, G.P.y - 50, 'Hồi Sinh!', '#ffd877', 14); return; }
  thua();
}

Game.veNha = () => { // rời trận giữa chừng tính như bỏ cuộc
  if (Game.canh === 'tran' || Game.canh === 'hoi') boDo();
  Game.canh = 'nha'; G.run = null; donDep(); G.M = null; G.P = null;
  IK.Am.choiNhac('danBau', 1);
  IK.UI.mo('nha');
};

// ---------- Đình Làng ----------
const NPC = [
  { id: 'gieng', ten: 'Giếng làng', x: 90 },
  { id: 'hangNuoc', ten: 'Bà Hàng Nước', x: 160, mau: '#b86a8a', mu: 'khanVan', ao: '#7a3a58', vk: 'quat' },
  { id: 'laiBuon', ten: 'Lái Buôn', x: 235, mau: '#d8a040', mu: 'nonLa', ao: '#8a6a28', vk: 'donGanh' },
  { id: 'thoRen', ten: 'Thợ Rèn', x: 310, mau: '#c8603c', mu: 'khanQuan', ao: '#5a3428', vk: 'nghien' },
  { id: 'ongDo', ten: 'Ông Đồ', x: 385, mau: '#6a78d8', mu: 'khanVan', ao: '#26305a', vk: 'but' },
  { id: 'mieuHon', ten: 'Miếu Hồn', x: 455 },
  { id: 'ruong', ten: 'Rương đồ', x: 515 },
  { id: 'trong', ten: 'Trống đình', x: 125 },
  { id: 'meo', ten: 'Mèo mướp', x: 548 },
  { id: 'cong', ten: 'Cổng làng', x: 580 },
];
Game.vaoDinh = () => {
  const d = D();
  donDep();
  Game.canh = 'dinh';
  G.run = { ai: IK.AI[1], n: IK.Save.soAi() + 1, mapSo: 1, sach: d.sach, bo: IK.Save.chuanBo(), mech: {}, mat: {}, ha5: 0, lienHa: -9, honLe: 0, ha: 0 };
  const M = IK.World.tao(IK.AI[1], 5, 4321);
  for (let y = 0; y < 12; y++) for (let x = 1; x < M.cot - 1; x++) M.o[y * M.cot + x] = 0;
  M.xich.fill(0); M.tam = new Map(); M.vet = []; M.trangTri = []; M.phong[0].loai = 'sach'; M.cong = null;
  dungMap(M);
  G.P = null;
  IK.Player.tao(40, 12 * O);
  const them = (kieu, x, y, o) => M.trangTri.push({ kieu, x, y, goc: 0, vg: 0, ...o });
  for (const x of [60, 200, 345, 480, 600]) them('den', x, 7 * O);
  for (const x of [125, 275, 420, 550]) { them('co', x, 12 * O); them('co_phuon', x, 6 * O); }
  them('chim', 200, 12 * O, { loai: 'chim' }); them('dayPhoi', 120, 8 * O);
  d.tram ||= { so: d.daQua[d.daQua.length - 1] || 1 };
  d.tram.hang ||= taoHang();
  IK.Save.ghi();
  G.tenTrum = { ten: 'Đình Làng', t: 2, phu: 'Nghỉ chân, sắm sửa rồi đi tiếp' };
  IK.Am.choiNhac('sao', 2);
  IK.Them.dinhVao();
  IK.UI.dong();
};
function taoHang() { // hàng của Lái Buôn đổi mỗi trạm
  const d = D();
  const vk = IK.xao(IK.VK.filter((v) => !d.vk[v.id])).slice(0, 3).map((v) => v.id);
  const it = IK.xao(IK.ITEM.filter((i) => !IK.Save.laDoCoBan(i.id))).slice(0, 5).map((i, k) => ({ id: i.id, hiem: k === 4 ? 1 : 0, het: false }));
  return { vk, do: it, sachHet: false };
}
function veDinh() {
  const san = 12 * O, P = G.P;
  for (const n of NPC) {
    const x = n.x;
    g.fillStyle = 'rgba(2,1,8,.45)'; g.beginPath(); g.ellipse(x, san + 1.5, 12, 2.5, 0, 0, 7); g.fill();
    if (n.id === 'gieng') IK.DECO.gieng.ve(g, { x, y: san, k: Math.abs(P.x - x) < 30 ? 1 : 0 });
    else if (n.id === 'mieuHon') IK.DINH.mieu(g, x, san);
    else if (n.id === 'trong') IK.DINH.trong(g, x, san, G.t - (Game.goT || -9) < 0.4 ? Math.sin(G.t * 60) * 1.5 : 0);
    else if (n.id === 'meo') IK.DINH.meo(g, x, san, G.t - (Game.vuotT || -9) < 1.5);
    else if (n.id === 'ruong') veRuong(g, { x, y: san, mo: false }, 1.6);
    else if (n.id === 'cong') IK.DINH.cong(g, x, san);
    else {
      const sn = { hon: { id: 'npc', mau: n.mau, skin: { ao: n.ao, ao2: IK.pha(n.ao, '#000000', 0.4), quan: '#2e2420', vien: '#e9e2cf', khan: n.mau, toc: '#c8c4d0', da: '#e0b088', mu: n.mu, deo: 'khan' } }, vk: IK.vk(n.vk), st: 'dung', gio: G.t + x, chay: 0, di: false, dat: true, dap: 0 };
      IK.Them.npc(n, sn);
      const hinh = IK.Hero.nguoi(sn);
      IK.dan(g, hinh, x, san, P.x < x ? -1 : 1, IK.NGUOI_LANG[n.id].to);
      IK.doLang(g, n.id, x, san, P.x < x ? -1 : 1);
      IK.Them.npcSau(g, n);
    }
    if (n.id !== 'meo' && n.id !== 'trong') IK.chuVien(g, n.ten, x, san - (n.id === 'cong' ? 76 : n.id === 'mieuHon' ? 60 : n.id === 'gieng' ? 51 : 50), 7, '#ffe9c0');
    if (Math.abs(P.x - x) < 24) {
      G.nutTT.push({ ten: ({ gieng: 'Uống nước', cong: 'Rời làng', trong: 'Gõ trống', meo: 'Vuốt mèo' })[n.id] || n.ten, fn: () => dungNPC(n.id) });
    }
  }
  IK.Them.veDinh(g);
}
function dungNPC(id) {
  thaPhim();
  const P = G.P;
  if (id === 'gieng') { IK.hoiMau(P.toiDa); IK.chu(P.x, P.y - 48, 'Mát quá!', '#a0d0ff', 10); IK.hat('giot', P.x, P.y - 20, '#90c8ff', 20, 80, 0.7); IK.Am.phat('nuoc'); return; }
  if (id === 'trong') { Game.goT = G.t; IK.Am.phat('trong'); IK.rungMan(3); IK.vong(125, 12 * O - 18, '#ffd877', 46, 3, 0.4); return; }
  if (id === 'meo') { Game.vuotT = G.t; IK.Am.keu(620, 0.35, 'sine', 0.07, 1.5); IK.chu(548, 12 * O - 30, 'Meo~', '#ffc890', 10); IK.hat('sao', 548, 12 * O - 14, '#ff9ab0', 8, 30, 0.7); return; }
  IK.UI.mo(id);
}

// ---------- hướng dẫn người mới ----------
const HD = [
  { id: 'di', s: 'Kéo cần trái (hoặc A, D) để chạy' },
  { id: 'nhay', s: 'Bấm NHẢY (Space). Bấm lần nữa trên không để nhảy đúp' },
  { id: 'danh', s: 'Bấm ĐÁNH (J) liên tục để tung chuỗi đòn. Đánh được cả khi đang chạy' },
  { id: 'ne', s: 'Bấm NÉ (L) để lướt qua đòn đỏ' },
  { id: 'chieu', s: 'Đủ mực thì bấm CHIÊU (U hoặc I)' },
  { id: 'doiHon', s: 'Bấm ĐỔI (O) để đổi Linh Thể ngay giữa trận' },
  { id: 'cong', s: 'Đi tới cổng sáng để qua map. Thanh trên cùng là chuỗi Mực Dẫn' },
];
Game.nhacHD = (viec) => { if (!D().huongDan && G.run && HD[Game.huongDanBuoc]?.id === viec) sangHD(); };
function sangHD() { Game.huongDanBuoc++; IK.Am.phat('nhat'); if (Game.huongDanBuoc >= HD.length) { D().huongDan = true; IK.Save.ghi(); } }

Object.assign(Game, { donDep, dungMap });

// ---------- cập nhật ----------
let thoiGian = 0;
function buoc(dt) {
  G.t += dt;
  const P = G.P, M = G.M, r = G.run;
  G.nutTT = [];
  Game.chuyen -= dt;
  G.comboT -= dt; if (G.comboT <= 0) G.combo = 0;
  if (G.tenTrum) { G.tenTrum.t -= dt; if (G.tenTrum.t <= 0) G.tenTrum = null; }
  const xemTrum = G.boss && G.boss.st === 'ngu' && G.boss.hien > 0.01;
  if (xemTrum) { G.boss && IK.buocTrum(dt); for (const k of ['trai', 'phai', 'len', 'xuong', 'nhay', 'danh']) G.giu[k] = false; G.bam.nhay = G.bam.ne = G.bam.c1 = G.bam.c2 = G.bam.doi = 0; }
  IK.Player.buoc(dt);
  if (Game.canh === 'tran') {
    IK.buocQuai(dt);
    if (!xemTrum) IK.buocTrum(dt);
    IK.buocDanQuai(dt);
    // sự kiện theo giờ cho chuỗi
    if (P.hp > 0 && P.hp < P.toiDa * 0.3) { r.timT = (r.timT || 0) - dt; if (r.timT <= 0) { r.timT = 1; IK.Am.phat('tim'); } }
    r.tich10 += dt; if (r.tich10 >= 10) { r.tich10 = 0; IK.suKien('muoiGiay'); }
  }
  IK.buocDanNguoi(dt);
  IK.buocVung(dt);
  IK.Chuoi.buoc(dt);
  IK.buocHat(dt);
  for (const v of G.vat) v.trang -= dt;
  r.coChe?.buoc?.(r.mech, dt);
  IK.buocTrangTri(dt);
  IK.Them.buoc(dt);
  if (r.phongDB) IK.buocPhongDB(r.phongDB, dt);
  if (M.vet) { for (const v of M.vet) v.t -= dt; if (M.vet.length && M.vet[0].t <= 0) M.vet.shift(); }
  window.HieuUng?.buoc(dt);
  for (const k in G.bam) G.bam[k] -= dt;
  for (const k of ['c1', 'c2', 'doi']) if (G.bam[k] > 0 && G.P && !ban()) { G.bam[k] = 0; lamNgay(k); }

  if (Game.canh === 'tran') {
    if (Game.gucT > 0) { Game.gucT -= dt; if (Game.gucT <= 0) quyetDinhChet(); }
    else if (P.hp > 0) {
      for (const c of r.ruong) if (!c.mo && Math.abs(P.x - c.x) < 14 && Math.abs(P.y - c.y) < 18) moRuong(c);
      const c = M.cong;
      if (c && !c.khoa && Game.chuyen <= 0 && r.mapSo < 5 && Math.abs(P.x - c.x) < 12 && Math.abs(P.y - c.y) < 8) { Game.nhacHD('cong'); quaCong(); }
    }
    if (Game.ketThuc > 0 && P.hp > 0) { Game.ketThuc -= dt; if (Game.ketThuc <= 0) thang(); }
    if (!D().huongDan) {
      const h = HD[Game.huongDanBuoc];
      if (h?.id === 'di' && Math.abs(P.vx) > 60) { Game.hdT = (Game.hdT || 0) + dt; if (Game.hdT > 0.8) sangHD(); }
      if (h?.id === 'danh' && P.don) { Game.hdD = (Game.hdD || 0) + dt; if (Game.hdD > 0.7) sangHD(); }
    }
  }
  // camera
  const dichX = kep(P.x - G.V / 2 + P.dir * 28, 0, Math.max(0, M.rong - G.V));
  const dichY = kep(P.y - IK.VH * 0.62 + (G.giu.xuong && P.dat ? 46 : 0), 0, Math.max(0, M.cao - IK.VH));
  const boss = G.boss && G.boss.st === 'ngu' && G.boss.hien > 0.01;
  // đang đấu trùm: ngắm giữa hai bên, người chơi không bao giờ ra khỏi khung
  const giua = G.boss && G.boss.st !== 'ngu' && G.boss.hp > 0 ? kep(kep((P.x + G.boss.x) / 2 - G.V / 2, P.x - G.V + 60, P.x - 60), 0, Math.max(0, M.rong - G.V)) : null;
  G.cam += ((boss || (G.boss && G.boss.hp <= 0 && G.boss.chet > 0) ? kep(G.boss.x - G.V / 2, 0, M.rong - G.V) : giua ?? dichX) - G.cam) * Math.min(1, dt * 7);
  G.camY += (dichY - G.camY) * Math.min(1, dt * (Math.abs(dichY - G.camY) > 60 ? 9 : 5));
  G.rung *= Math.pow(0.002, dt); if (G.rung < 0.2) G.rung = 0;
  G.loe -= dt; G.phong -= dt * 0.25; if (G.phong < 0) G.phong = 0;
}

// ---------- vẽ ----------
function veRuong(g, c, to = 1) {
  g.save(); g.translate(c.x, c.y); g.scale(to, to);
  IK.DINH.ruong(g, c.mo, G.t * 3 + c.x);
  g.restore();
  if (!c.mo) IK.quang(g, c.x, c.y - 7, 18 * to, '255,200,90', 0.35);
}
function veCong(c) {
  const x = c.x, y = c.y, mo = !c.khoa;
  g.fillStyle = '#0b0816'; g.beginPath(); g.moveTo(x - 17, y); g.lineTo(x - 17, y - 28); g.arc(x, y - 28, 17, Math.PI, 0); g.lineTo(x + 17, y); g.fill();
  g.fillStyle = mo ? '#4a38c0' : '#2a2030'; g.beginPath(); g.moveTo(x - 13, y); g.lineTo(x - 13, y - 28); g.arc(x, y - 28, 13, Math.PI, 0); g.lineTo(x + 13, y); g.fill();
  g.strokeStyle = '#e8b450'; g.lineWidth = 1.5; g.beginPath(); g.arc(x, y - 28, 15, Math.PI, 0); g.stroke(); g.fillStyle = '#8a5434'; g.fillRect(x - 20, y - 30, 5, 30); g.fillRect(x + 15, y - 30, 5, 30);
  if (mo) {
    g.save(); g.beginPath(); g.moveTo(x - 13, y); g.lineTo(x - 13, y - 28); g.arc(x, y - 28, 13, Math.PI, 0); g.lineTo(x + 13, y); g.clip();
    for (let i = 0; i < 4; i++) { g.strokeStyle = i % 2 ? '#bcb8ff' : '#8a84f0'; g.lineWidth = 1.5; g.beginPath(); g.arc(x, y - 20, 4 + ((G.t * 9 + i * 5) % 20), G.t * 2 + i, G.t * 2 + i + 4); g.stroke(); }
    g.restore();
    IK.quang(g, x, y - 22, 34, '150,140,255', 0.7);
    if (Math.random() < 0.15) IK.hat('sao', x + (Math.random() - 0.5) * 24, y - Math.random() * 36, '#d8d4ff', 1, 12, 0.6);
  } else { g.fillStyle = '#e8b450'; g.fillRect(x - 4, y - 22, 8, 7); g.strokeStyle = '#e8b450'; g.beginPath(); g.arc(x, y - 22, 3, Math.PI, 0); g.stroke(); }
}

function ve() {
  const M = G.M, P = G.P, r = G.run, camT = G.cam, camYT = G.camY;
  g.setTransform(S, 0, 0, S, 0, 0);
  IK.World.veSau(g, G.cam, G.camY, G.t, IK.W);
  const rx = G.rung ? (Math.random() - 0.5) * G.rung : 0, ry = G.rung ? (Math.random() - 0.5) * G.rung : 0;
  G.cam = Math.round((camT + rx) * S * Z) / (S * Z); G.camY = Math.round((camYT + ry) * S * Z) / (S * Z);
  const zz = Z * (1 + G.phong);
  g.setTransform(S * zz, 0, 0, S * zz, S * (IK.W / 2) * (1 - zz / Z), S * (H / 2) * (1 - zz / Z));
  g.translate(-G.cam, -G.camY);
  IK.CC.may(g);
  g.drawImage(cvGach, 0, 0, M.rong, M.cao);
  if (Game.canh === 'phong') IK.Them.veNen(g);
  r.coChe?.ve?.(g, r.mech);
  IK.veTrangTri(g);
  if (M.vet) for (const v of M.vet) { g.globalAlpha = Math.min(0.75, v.t / 2); g.fillStyle = '#080414'; g.beginPath(); g.ellipse(v.x, v.y + 0.5, v.r, 1.6, 0, 0, 7); g.fill(); g.globalAlpha = 1; }
  for (const v of G.vat) if (v.hp > 0 && v.ve && Math.abs(v.x - G.cam - G.V / 2) < G.V) v.ve(g, v);
  if (r.phongDB) IK.vePhongDB(g, r.phongDB);
  if (M.cong) veCong(M.cong);
  if (r.ruong) for (const c of r.ruong) veRuong(g, c);
  if (Game.canh === 'dinh') veDinh();
  if (Game.canh === 'phong') IK.Them.vePhong(g);
  for (const a of G.vfx) if (a.duoi) a.ve?.(g, a);
  IK.CC.sau(g);
  for (const m of G.mobs) IK.veQuai(g, m);
  IK.veTrum(g);
  for (const v of G.vung) v.ve?.(g, v);
  IK.Player.ve(g);
  if (P.chieuDang) IK.SKILL[P.chieuDang.id].ve?.(g, P);
  IK.veDanNguoi(g);
  IK.veDanQuai(g);
  for (const a of G.vfx) if (!a.duoi) a.ve?.(g, a);
  window.HieuUng?.ve(g);
  IK.veHat(g);
  IK.CC.truoc(g);
  r.coChe?.veTren?.(g, r.mech);
  if (r.phongDB) IK.veTrenPhongDB(g, r.phongDB);
  IK.veBao(g);
  for (const c of G.chu) { g.globalAlpha = Math.min(1, c.t * 3); IK.chuVien(g, c.s, c.x, c.y, c.co, c.mau); g.globalAlpha = 1; }
  g.setTransform(S, 0, 0, S, 0, 0);
  IK.World.veTruoc(g, G.cam, G.t, IK.W);
  G.cam = camT; G.camY = camYT;
  if (G.loe > 0) { g.globalAlpha = Math.min(0.35, G.loe * 3); g.fillStyle = G.mauLoe; g.fillRect(0, 0, IK.W, H); g.globalAlpha = 1; }
  if (Game.canh === 'tran' && P.hp > 0 && P.hp < P.toiDa * 0.3) {
    const a = 0.3 + 0.18 * Math.max(0, Math.sin(G.t * 6.3)), v = g.createRadialGradient(IK.W / 2, H / 2, H * 0.4, IK.W / 2, H / 2, IK.W * 0.6);
    v.addColorStop(0, 'rgba(190,20,40,0)'); v.addColorStop(1, `rgba(190,20,40,${a})`); g.fillStyle = v; g.fillRect(0, 0, IK.W, H);
  }
  veBang();
  IK.CC.man(g, IK.W, H);
}

const oBo = (c, x, y, w, h, r) => { g.fillStyle = c; g.beginPath(); g.roundRect(x, y, w, h, r); g.fill(); };
const thanh = (x, y, w, h, k, mau, tre, nen = '#1a1430') => {
  if (h >= 4) { oBo('#05030c', x - 2, y - 2, w + 4, h + 4, 3); oBo('#b8904c', x - 1.4, y - 1.4, w + 2.8, h + 2.8, 2.4); oBo('#05030c', x - 0.7, y - 0.7, w + 1.4, h + 1.4, 1.8); }
  else { g.fillStyle = '#05030c'; g.fillRect(x - 1, y - 1, w + 2, h + 2); }
  g.fillStyle = nen; g.fillRect(x, y, w, h);
  if (tre !== undefined) { g.fillStyle = '#ffe0c0'; g.fillRect(x, y, w * kep(tre, 0, 1), h); }
  g.fillStyle = mau; g.fillRect(x, y, w * kep(k, 0, 1), h);
  g.fillStyle = 'rgba(255,255,255,.34)'; g.fillRect(x, y, w * kep(k, 0, 1), h * 0.3);
  g.fillStyle = 'rgba(0,0,0,.28)'; g.fillRect(x, y + h * 0.68, w * kep(k, 0, 1), h * 0.32);
  if (h >= 6) { g.fillStyle = 'rgba(5,3,12,.45)'; for (let i = 1; i < 4; i++) g.fillRect(x + w * i / 4, y, 0.6, h); }
};
function veBang() {
  const P = G.P, r = G.run, W = IK.W, d = D();
  if (Game.canh === 'phong') { IK.chuVien(g, `Xu ${d.xu} · Nguyền hồn ${d.hon}`, W - 8, 30, 7, '#ffd877', 'right'); capNhatNut(); return; }
  // máu, mực, hai hồn
  for (let i = 0; i < P.honDS.length; i++) {
    const h = P.honDS[i], on = i === P.honI, x = on ? 14 : 32, y = on ? 15 : 27, rr = on ? 10 : 6;
    g.fillStyle = '#05030c'; g.beginPath(); g.arc(x, y, rr + 3, 0, 7); g.fill();
    g.fillStyle = on ? '#d8ac5c' : '#7a6444'; g.beginPath(); g.arc(x, y, rr + 2.2, 0, 7); g.fill();
    g.fillStyle = '#05030c'; for (let k = 0; k < 12; k++) g.fillRect(x + Math.cos(k * 0.5236) * (rr + 1.5) - 0.4, y + Math.sin(k * 0.5236) * (rr + 1.5) - 0.4, 0.8, 0.8);
    g.fillStyle = h.mau; g.beginPath(); g.arc(x, y, rr, 0, 7); g.fill();
    g.fillStyle = IK.pha(h.mau, '#000000', 0.6); g.beginPath(); g.arc(x, y, rr - 2, 0, 7); g.fill();
    IK.veMatTron(g, h, x, y, rr - 1);
    if (!on && P.doiHoi > 0) { g.fillStyle = 'rgba(0,0,0,.6)'; g.beginPath(); g.moveTo(x, y); g.arc(x, y, rr, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * P.doiHoi / 2.5); g.fill(); }
  }
  thanh(42, 6, 96, 7, P.hp / P.toiDa, P.hp < P.toiDa * 0.3 && Math.sin(G.t * 8) > 0 ? '#ff8a8a' : '#e8405a', P.tre / P.toiDa);
  IK.chuVien(g, `${Math.ceil(P.hp)}/${P.toiDa}`, 90, 12, 6, '#ffffff');
  thanh(42, 16, 72, 4, P.muc / P.mucToiDa, G.t - (IK.thieuMuc || -9) < 0.4 ? '#ff6a6a' : '#7a70f0');
  if (P.khien > 0) thanh(42, 4, 96 * Math.min(1, P.khien / P.toiDa), 1.5, 1, '#8fe4ff');
  // điểm cơ chế riêng
  const diem = P.tich[P.hon.id] || 0, toiDa = P.diemToiDa || 0;
  for (let i = 0; i < toiDa; i++) { g.fillStyle = '#05030c'; g.fillRect(41 + i * 7, 22, 6, 5); g.fillStyle = i < diem ? P.hon.mau : '#2a2440'; g.fillRect(42 + i * 7, 23, 4, 3); }
  IK.chuVien(g, `${P.hon.ten} · ${P.vk.ten}`, 42, 36, 6.5, P.hon.mau, 'left');
  if (Game.canh === 'tran' && d.binh) IK.chuVien(g, `Bình máu ×${d.binh} (R)`, 42, 45, 6, '#ff9aa8', 'left');
  // chuỗi Mực Dẫn
  if (Game.canh === 'tran') {
    const o = IK.Chuoi.o(), hien = IK.Chuoi.hien, x0 = Math.max(W / 2 - 58, 150);
    for (let i = 0; i < 4; i++) {
      const x = x0 + i * 30, v = hien?.tc.vet[i], it = o[i];
      g.globalAlpha = hien ? 1 : 0.6;
      oBo('#05030c', x - 2, 3, 28, 17, 4); oBo(v?.ok ? '#ffffff' : '#9a7c48', x - 1.2, 3.8, 26.4, 15.4, 3.4); oBo('#05030c', x - 0.5, 4.5, 25, 14, 2.6);
      g.fillStyle = v ? (v.ok ? IK.MAU_TIN[v.tin] || '#ffffff' : '#4a3a44') : it.he ? IK.pha(it.mau, '#000000', 0.5) : '#2c2446';
      g.fillRect(x, 5, 24, 13);
      g.fillStyle = 'rgba(255,255,255,.14)'; g.fillRect(x, 5, 24, 4);
      const ten = it.he ? 'Hồn' : it.ten.split(' ').slice(-1)[0];
      if (v?.ok && !v.bung) IK.veTin(g, v.tin, x + 12, 11.5);
      else if (v) IK.chuVien(g, v.ok ? '!' : '✕', x + 12, 14, 6, '#ffffff');
      else if (it.he) IK.veMatTron(g, P.hon, x + 12, 11.5, 6.5); // mặt hồn đang nhập
      else { g.save(); g.translate(x + 12, 11.5); g.scale(0.4, 0.4); g.translate(-16, -16); IK.veDo(g, it.id); g.restore(); }
      if (i < 3) { g.fillStyle = v?.ok ? '#ffffff' : '#5a5078'; g.fillRect(x + 25, 11, 4, 1); }
      g.globalAlpha = 1;
    }
    IK.veTiaChuoi(g, hien, x0);
    if (IK.Chuoi.hoi > 0) thanh(x0, 21, 114, 1.5, 1 - IK.Chuoi.hoi / 1.5, '#8a84f0');
    IK.chuVien(g, `${r.ai.ten} · ${r.mapSo}/5`, W - 8, 30, 6.5, '#d8d0f0', 'right');
    IK.chuVien(g, `Nguyền hồn ${d.hon}`, W - 8, 39, 6, '#8fe0ff', 'right');
    if (G.combo > 2) IK.chuVien(g, `${G.combo} đòn`, W - 8, IK.miniMap?.duoi || 62, 10 + Math.min(5, G.combo / 6), '#ffb347', 'right');
  }
  if (Game.canh === 'dinh' || Game.canh === 'phong') IK.chuVien(g, `Xu ${d.xu} · Nguyền hồn ${d.hon}`, W - 8, 30, 7, '#ffd877', 'right');
  if (Game.canh === 'tran') IK.veMiniMap?.(g, G); else IK.miniMap?.dong(); // vẽ sau cùng để bản phóng to nằm trên
  const boss = G.boss;
  if (boss && boss.st !== 'ngu' && boss.hp > 0) {
    const w = Math.min(220, W - 180), x = (W - w) / 2;
    thanh(x, H - 14, w, 6, boss.hp / boss.hpMax, boss.gd === 2 ? '#ff7a30' : '#d8405a', boss.tre / boss.hpMax);
    g.fillStyle = '#05030c'; g.fillRect(x + w / 2 - 0.5, H - 14, 1, 6);
    IK.chuVien(g, boss.ten, W / 2, H - 18, 8, '#ffe9c0');
  }
  if (G.tenTrum) {
    const a = Math.min(1, G.tenTrum.t * 2);
    g.globalAlpha = a;
    g.fillStyle = 'rgba(5,3,12,.55)'; g.fillRect(0, 58, W, G.tenTrum.phu ? 34 : 24);
    IK.chuVien(g, G.tenTrum.ten, W / 2, 75, 15, '#ffe9c0');
    if (G.tenTrum.phu) IK.chuVien(g, G.tenTrum.phu, W / 2, 87, 7, '#c8c0e8');
    g.globalAlpha = 1;
  }
  if (!d.huongDan && Game.canh === 'tran' && HD[Game.huongDanBuoc]) { const s = HD[Game.huongDanBuoc].s; g.font = '800 7.5px system-ui'; const w = g.measureText(s).width + 16; g.fillStyle = 'rgba(5,3,12,.75)'; const y = boss && boss.hp > 0 ? 24 : H - 34; g.fillRect((W - w) / 2, y, w, 13); IK.chuVien(g, s, W / 2, y + 9, 7.5, '#ffe9a0'); }
  if (Game.chuyen > 0 && Game.chuyen < 0.5) { g.fillStyle = `rgba(3,2,8,${Game.chuyen * 2})`; g.fillRect(0, 0, W, H); }
  capNhatNut();
}

// nhãn và hồi chiêu trên nút chạm
const elC1 = document.querySelector('[data-nut=c1]'), elC2 = document.querySelector('[data-nut=c2]'), elTT = document.querySelector('[data-nut=tt]'), elBinh = document.querySelector('[data-nut=binh]');
const nhan = new Map();
const datNhan = (el, s, mo) => { if (!el) return; const k = `${s}|${mo}`; if (nhan.get(el) === k) return; nhan.set(el, k); el.textContent = s; el.classList.toggle('mo', !!mo); };
// nút chiêu: hình của chiêu, số giây hồi chồng lên trên
const datHinh = (el, id, cho, mo) => {
  if (!el) return;
  const k = `${id}|${cho}|${mo}`;
  if (nhan.get(el) === k) return;
  nhan.set(el, k);
  if (el._id !== id || !el._anh) { el._id = id; el._anh = IK.anhChieu(id); }
  const so = cho > 0 ? Object.assign(document.createElement('span'), { className: 'cho', textContent: Math.ceil(cho) }) : null;
  el.replaceChildren(...[el._anh, so].filter(Boolean));
  el.setAttribute('aria-label', IK.SKILL[id].ten);
  el.classList.toggle('mo', !!mo);
};
function capNhatNut() {
  const P = G.P;
  [elC1, elC2].forEach((el, i) => {
    const sk = IK.SKILL[P.hon.chieu[i]], cho = P.hoi[P.hon.id][i];
    datHinh(el, P.hon.chieu[i], Math.ceil(Math.max(0, cho)), cho > 0 || (!P.chieuFree && P.muc < (i ? 35 : 20)));
    if (el) {
      const goc = cho > 0 ? Math.min(360, Math.round(cho / (i ? 12 : 6) * 72) * 5) : 0;
      if (el._goc !== goc) { el._goc = goc; el.style.backgroundImage = goc ? `conic-gradient(#000a ${goc}deg, transparent 0)` : ''; }
      el.classList.toggle('thieu', G.t - (IK.thieuMuc || -9) < 0.4);
    }
  });
  if (elTT) { const n = G.nutTT[0]; elTT.style.display = n ? '' : 'none'; if (n && nhan.get(elTT) !== n.ten) { nhan.set(elTT, n.ten); elTT.replaceChildren(IK.anhNut(IK.kieuNut(n.ten)), n.ten); } }
  if (elBinh) { elBinh.style.display = Game.canh === 'tran' && D().binh > 0 ? '' : 'none'; if (elBinh.dataset.so !== String(D().binh)) elBinh.dataset.so = D().binh; }
}

// ---------- vòng lặp ----------
let truoc = performance.now();
function khung(t) {
  requestAnimationFrame(khung); // gọi trước, lỗi một khung không làm đứng game
  // Máy chậm (dưới 30 khung/giây): chạy bù thành vài bước nhỏ rồi mới vẽ một lần, để trận không bị chậm như quay chậm.
  // Chỉ bù tối đa 0,1 giây một khung: rời máy một lúc rồi quay lại thì trận không nhảy cóc.
  const dt = Math.min(0.1, Math.max(0, (t - truoc) / 1000));
  truoc = t;
  const n = Math.max(1, Math.ceil(dt / 0.034));
  for (let i = 0; i < n; i++) chay(dt / n, i === n - 1);
}
const xoayDoc = matchMedia('(orientation:portrait) and (pointer:coarse)'); // cùng điều kiện hiện bảng #xoay
// Máy đang khóa xoay thì quay điện thoại cũng không đổi gì: cho nút để game tự xoay. Android đòi bật toàn màn hình trước.
document.getElementById('xoayNgang').addEventListener('click', async () => {
  const loi = document.getElementById('xoayLoi');
  loi.hidden = true;
  try { if (!document.fullscreenElement) await document.documentElement.requestFullscreen(); } catch { /* app đã cài vốn toàn màn hình thì vẫn khóa xoay được */ }
  try { await screen.orientation.lock('landscape'); } catch { loi.hidden = false; }
});
document.getElementById('xoayVe').addEventListener('click', () => { location.href = '../'; });
function chay(dt, coVe = true) {
  if (!G.M || !G.P) return;
  thoiGian += dt;
  // bảng "Xoay ngang" che hết màn thì phải dừng trận, không để quái đánh người đang không thấy gì
  if (xoayDoc.matches && Game.canh === 'tran' && G.run && !IK.UI?.dangMo) { thaPhim(); luuGiua(); IK.UI?.mo('tamDung'); }
  if (!IK.UI?.dangMo) {
    const hc = IK.CC.nhip(dt); // hoạt cảnh tuyệt chiêu làm chậm thời gian
    if (G.dung > 0) G.dung -= dt;
    else { let k = 1; if (G.cham > 0) { G.cham -= dt; k = 0.4; } buoc(dt * Math.min(k, hc)); }
  }
  if (coVe && G.M && G.P) ve();
}

// móc thử nghiệm: điều khiển game bằng lệnh
window.thu = {
  IK, G, Game,
  bam: (ten) => bamNut(ten), tha: (ten) => thaNut(ten), thaHet: () => thaPhim(),
  buoc: (n = 1, dt = 1 / 60) => { for (let i = 0; i < n; i++) { if (!G.M || !G.P || IK.UI?.dangMo) break; if (G.dung > 0) G.dung -= dt; else buoc(dt); } if (G.M && G.P) ve(); },
  vaoAi: (so, mapSo = 1, o = {}) => {
    const d = D();
    d.nl = 5; d.dangChoi = null;
    if (o.bo) Object.assign(d.bo, o.bo);
    const r = Game.batDau(so, true);
    if (!r.duoc) return r;
    if (o.phong) { G.run.phongDo = { map: mapSo, id: o.phong }; vaoMap(mapSo); }
    else if (mapSo > 1) { G.run.phongDo = null; vaoMap(mapSo); }
    return { duoc: true, mobs: G.mobs.length };
  },
  vaoMap,
  moHet: () => { const d = D(); d.daQua = [...new Set([...d.daQua, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 16, 17, 21, 22, 24, 26, 27, 28])]; for (const h of IK.HON) IK.Save.honCua(h.id); for (const v of IK.VK) IK.Save.coVk(v.id); IK.Save.ghi(); },
};

// trùm đã ngã mà rời app trong mấy giây chờ: chốt thắng luôn, kẻo máy đóng trang là mất
function chotThang() {
  if (Game.canh !== 'tran' || !G.run || !(G.P?.hp > 0) || !(Game.ketThuc > 0)) return false;
  Game.ketThuc = 0; thang(); return true;
}
addEventListener('pagehide', () => { if (!chotThang() && Game.canh === 'tran' && G.run && G.P) luuGiua(); }); // tải lại trang không được đầy máu lại
addEventListener('visibilitychange', () => { if (document.hidden && !chotThang() && Game.canh === 'tran' && G.run) { if (G.P) luuGiua(); thaPhim(); if (!IK.UI?.dangMo && !navigator.webdriver) IK.UI?.mo('tamDung'); } });
// Nút quay lại của Android (hay vuốt từ mép màn hình) không thoát game giữa chừng: trong màn chơi thì làm như nút ⏸
// (mở bảng tạm dừng, bấm lần nữa thì chơi tiếp), ở một bảng ngoài trận (Tủ Đồ, Cửa hàng…) thì làm như nút ‹ Quay lại.
// Chỉ ở màn nhà và bảng kết quả, quay lại mới thoát game như cũ. Vừa thắng trùm (canh 'ket') mà đã đi tiếp sang bảng khác thì vẫn lùi trong game.
const luiTrongGame = () => ['tran', 'dinh', 'phong'].includes(Game.canh) || (['nha', 'ket'].includes(Game.canh) && !!IK.UI?.dangMo && !['nha', 'ketQua'].includes(IK.UI.man));
let coMocLui = false;
// chỉ thêm mốc lịch sử sau khi người chơi đã chạm vào màn: Chrome bỏ qua mốc được thêm lúc chưa ai chạm
const datMocLui = () => { if (coMocLui || !luiTrongGame()) return; history.pushState({ inksoul: 'mocLui' }, ''); coMocLui = true; };
addEventListener('pointerup', datMocLui, true);
addEventListener('click', datMocLui); // sau khi nút vừa bấm đã mở màn chơi hay mở bảng
addEventListener('popstate', () => {
  coMocLui = false;
  if (!luiTrongGame()) return history.back(); // đã về màn nhà mà mốc cũ còn: lùi tiếp luôn, khỏi phải bấm hai lần
  bamNut('dung'); datMocLui();
});
requestAnimationFrame(khung);
})();
