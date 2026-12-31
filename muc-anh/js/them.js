// Phần làm thêm: màu chiêu, Thư Phòng đi lại được, tranh truyện và nhạc, rương ngày, đồ chơi ở Đình Làng,
// vật treo chém dây, lửa lan, điện qua vũng nước, nước dập lửa, tiếng cảnh nền từng ải.
(() => {
'use strict';
const IK = window.IK;
const G = IK.G;
const O = IK.O;
const { kep } = IK;
const D = () => IK.Save.d;
const Them = IK.Them = {};

const o = (g, c, x, y, w, h) => { g.fillStyle = c; g.fillRect(x, y, w, h); };
const tron = (g, c, x, y, r) => { g.fillStyle = c; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); };
const bau = (g, c, x, y, rx, ry, a = 0) => { g.fillStyle = c; g.beginPath(); g.ellipse(x, y, rx, ry, a, 0, 7); g.fill(); };
const tg = (g, c, pts) => { g.fillStyle = c; g.beginPath(); pts.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.fill(); };
const net = (g, c, w, pts) => { g.strokeStyle = c; g.lineWidth = w; g.lineCap = 'round'; g.beginPath(); pts.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.stroke(); };
const gan = (x, r) => Math.abs(G.P.x - x) < r && G.P.dat;
const themNut = (ten, fn) => G.nutTT.push({ ten, fn });

// ========== 1. Màu chiêu ==========
IK.MAU_CHIEU = [
  { ten: 'Đúng màu hồn', mau: null, gia: 0 },
  { ten: 'Mực Bạc', mau: '#b8c6e8', gia: 200 },
  { ten: 'Son Đỏ', mau: '#e8484a', gia: 200 },
  { ten: 'Lục Bảo', mau: '#35c98a', gia: 200 },
  { ten: 'Hoàng Kim', mau: '#f0bc3c', gia: 200 },
];
IK.mauHon = (h) => IK.MAU_CHIEU[D().mauChieu?.[h.id] || 0]?.mau || h.mau;
Them.coMau = (hon, i) => !IK.MAU_CHIEU[i].gia || (D().coMau?.[hon] || []).includes(i);

// ========== 2. Đình Làng ==========
let ga = [], cau = null;
Them.dinhVao = () => {
  G.ngoi = false; cau = null;
  ga = [215, 345, 500].map((x, i) => ({ x, x0: x, vx: 0, h: i % 2 ? 1 : -1, t: Math.random() * 3, mau: ['#e8d8b0', '#b8642c', '#3a2c34'][i] }));
};
const GHE = 272, AO = 34;
const CHAO = {
  hangNuoc: ['Ngồi uống bát chè đã cháu.', 'Nghe nói cây đa trong rừng đổ rồi à?', 'Cháu đi được nửa đường rồi đấy.', 'Cả làng đang đợi trang cuối.'],
  laiBuon: ['Hàng mới, giá làng!', 'Đi xa thì mang đồ cho chắc.', 'Đồ quý chỉ bán người giỏi.', 'Bác bán cả gánh cũng tiếc gì cháu.'],
  thoRen: ['Sắt nguội thì không rèn được.', 'Đưa đây, tôi gõ vài nhát.', 'Vũ khí của cậu dạn trận rồi.', 'Lửa lò này đợi cậu mãi.'],
  ongDo: ['Chữ rách thì vá bằng việc làm.', 'Mực đen chưa chịu lui đâu.', 'Trang sách đã dày lại nhiều.', 'Còn một nét nữa thôi, trò ạ.'],
};
const CHAO_HON = IK.CHAO_HON = {
  but: 'Ngòi bút ấy... quan Lý Công đấy ư?', no: 'Cái nỏ rùa! Xin chào ngài.', phuDong: 'Cao lớn thế này, ăn mấy nong cơm?', thuanThien: 'Gươm sáng cả góc đình.',
  thachSanh: 'Chàng tiều phu lại về làng.', truongChi: 'Thổi lại khúc sáo cho nghe nào.', daTrach: 'Đi không tiếng, làm già giật mình.', yetKieu: 'Người còn ướt nước sông kìa.',
  baTrieu: 'Kính chào Bà.', chuDao: 'Cây gậy với chiếc nón, quen lắm.', anTiem: 'Còn hạt dưa nào không đấy?', chuCuoi: 'Cuội ơi, lại nói dối gì nữa đây?',
};
const loiChao = (id) => {
  const n = IK.Save.daTungQua().length, bac = n >= 12 ? 3 : n >= 7 ? 2 : n >= 2 ? 1 : 0;
  return Math.floor(G.t / 4) % 2 ? CHAO_HON[G.P.hon.id] : CHAO[id]?.[bac];
};
const boiNoi = (g, s, x, y) => {
  g.font = '800 6px system-ui,sans-serif';
  const w = g.measureText(s).width + 10, xx = kep(x - w / 2, G.cam + 2, G.cam + G.V - w - 2);
  o(g, '#0b0816', xx - 1, y - 10, w + 2, 13); o(g, '#f4eeda', xx, y - 9, w, 11);
  tg(g, '#f4eeda', [[x - 3, y + 2], [x + 3, y + 2], [x, y + 6]]);
  g.fillStyle = '#2a1c2e'; g.textAlign = 'center'; g.fillText(s, xx + w / 2, y - 1);
};
// việc đang làm của từng người trong làng
Them.npc = (n, s) => {
  const gap = Math.abs(G.P.x - n.x) < 40;
  if (n.id === 'thoRen' && !gap) { s.st = 'danh'; s.move = IK.MOVES.nen; s.ti = (G.t % 1.1) / 1.1; if (s.ti > 0.6 && s.ti < 0.66 && Math.abs(n.x - G.P.x) < 200) { IK.hat('tia', n.x + 26, 12 * O - 10, '#ffc860', 3, 90, 0.25, -Math.PI / 2, 2); if (!Them.go) { Them.go = true; IK.Am.phat('bua'); } } else Them.go = false; }
  if (n.id === 'ongDo' && !gap) { s.st = 'nghi'; s.hon = { ...s.hon, idle: 'but' }; }
};
Them.npcSau = (g, n) => {
  const x = n.x, y = 12 * O;
  if (n.id === 'thoRen') { o(g, '#0b0816', x + 18, y - 11, 18, 11); o(g, '#6a6878', x + 19, y - 10, 16, 3); o(g, '#4a4858', x + 23, y - 7, 8, 7); }
  if (n.id === 'hangNuoc') { bau(g, '#0b0816', x + 19, y - 8, 7, 6); bau(g, '#8a5a3c', x + 19, y - 8, 6, 5); net(g, '#8a5a3c', 1.6, [[x + 24, y - 9], [x + 28, y - 12]]); o(g, '#e8e4d8', x + 30, y - 4, 5, 4); if ((G.t % 5) < 1.4) net(g, '#c8a060', 0.8, [[x + 28, y - 12], [x + 32, y - 4]]); for (let i = 0; i < 2; i++) { g.globalAlpha = 0.4; tron(g, '#ffffff', x + 32 + Math.sin(G.t * 3 + i) * 2, y - 8 - ((G.t * 9 + i * 7) % 12), 1.4); g.globalAlpha = 1; } }
  if (n.id === 'laiBuon') { o(g, '#8a7038', x + 12, y - 2, 30, 2); for (let i = 0; i < 4; i++) { tron(g, ['#d8453a', '#3fbf8f', '#e8c547', '#8a84f0'][i], x + 16 + i * 7, y - 5, 3); } }
  if (CHAO[n.id] && Math.abs(G.P.x - x) < 34) boiNoi(g, loiChao(n.id), x, y - 60);
};
Them.veDinh = (g) => {
  const y = 12 * O, P = G.P;
  // ao làng và cần câu
  bau(g, '#0b0816', AO, y + 1, 30, 5); bau(g, '#2a5a7a', AO, y + 1, 28, 4);
  g.strokeStyle = 'rgba(200,235,255,.6)'; g.lineWidth = 0.6;
  for (let i = 0; i < 2; i++) { const k = (G.t * 0.5 + i * 0.5) % 1; g.globalAlpha = 1 - k; g.beginPath(); g.ellipse(AO - 8 + i * 18, y + 1, 2 + k * 9, 0.5 + k * 1.5, 0, 0, 7); g.stroke(); g.globalAlpha = 1; }
  IK.DINH.aoBo(g, AO, y); bau(g, '#4aa858', AO - 16, y, 6, 1.8); tron(g, '#ff9ac0', AO - 16, y - 2, 2);
  if (cau) {
    const phao = y - 1 + (cau.can > 0 ? 3 : Math.sin(G.t * 3));
    net(g, '#8a5a30', 1.4, [[P.x - P.dir * 0 - 2, P.y - 18], [P.x - 24, P.y - 36]]); net(g, 'rgba(240,240,250,.7)', 0.5, [[P.x - 24, P.y - 36], [AO + 6, phao]]);
    IK.DINH.phao(g, AO + 6, phao);
    if (cau.can > 0) IK.chuVien(g, '!', AO + 6, phao - 10, 14, '#ff6a28');
    themNut(cau.can > 0 ? 'Giật cần!' : 'Thu cần', () => {
      if (cau.can > 0) { const ca = IK.chon(['cá rô', 'cá diếc', 'cá chép', 'con ốc', 'chiếc guốc cũ', 'cá trê']); IK.chu(P.x, P.y - 52, `Được ${ca}!`, '#8fe0ff', 11); IK.hat('giot', AO + 6, y - 2, '#90c8ff', 12, 100, 0.5, -Math.PI / 2, 1.6); IK.Am.phat('nhat'); D().ca = (D().ca || 0) + 1; IK.Save.ghi(); }
      cau = null;
    });
  } else if (Math.abs(P.x - (AO + 26)) < 22 && P.dat) themNut('Câu cá', () => { P.dir = -1; P.vx = 0; cau = { x: P.x, t: IK.rnd(1.5, 4), can: 0 }; IK.Am.phat('nuoc'); });
  // ghế đá
  IK.DINH.ghe(g, GHE, y);
  if (!G.ngoi && gan(GHE, 14)) themNut('Ngồi nghỉ', () => { G.ngoi = true; P.x = GHE; P.vx = 0; IK.chu(P.x, P.y - 48, 'Gió mát quá...', '#c8ecff', 9); });
  // gà
  for (const c of ga) {
    const xa = G.P.x - c.x;
    if (Math.abs(xa) < 24 && Math.abs(G.P.vx) > 30) { c.h = xa > 0 ? -1 : 1; c.vx = c.h * 110; c.chay = 0.7; if (Math.random() < 0.05) IK.Am.keu(900 + Math.random() * 200, 0.08, 'square', 0.03, 0.7); }
    const yy = y - (c.chay > 0 ? Math.abs(Math.sin(G.t * 20)) * 4 : 0), mo = c.chay <= 0 && Math.sin(G.t * 3 + c.x0) > 0.5;
    IK.DINH.ga(g, c, yy, mo);
  }
};
const buocDinh = (dt) => {
  for (const c of ga) {
    c.t -= dt; c.chay -= dt;
    if (c.t <= 0) { c.t = IK.rnd(1, 4); if (!(c.chay > 0)) { c.vx = IK.rnd(-18, 18); c.h = Math.sign(c.vx) || c.h; } }
    c.x = kep(c.x + c.vx * dt, 70, 600); c.vx *= Math.pow(c.chay > 0 ? 0.3 : 0.15, dt);
  }
  if (cau) {
    if (Math.abs(G.P.x - cau.x) > 3 || !G.P.dat) cau = null;
    else if (cau.can > 0) { cau.can -= dt; if (cau.can <= 0) { IK.chu(G.P.x, G.P.y - 48, 'Cá chạy mất', '#c8c0e0', 9); cau.t = IK.rnd(1.5, 4); } }
    else { cau.t -= dt; if (cau.t <= 0) { cau.can = 1; IK.Am.phat('T'); } }
  }
};

// ========== 3. Thư Phòng ==========
const DO_PHONG = [
  { id: 'den', ten: 'Đèn lồng đỏ', gia: 80 }, { id: 'sen', ten: 'Bình sen', gia: 100 }, { id: 'truc', ten: 'Chậu trúc', gia: 120 },
  { id: 'chieu', ten: 'Chiếu hoa', gia: 120 }, { id: 'lu', ten: 'Lư hương', gia: 150 }, { id: 'nonbo', ten: 'Hòn non bộ', gia: 250 },
  { id: 'trong', ten: 'Trống đồng', gia: 300 }, { id: 'meo', ten: 'Mèo mướp', gia: 300 },
];
Them.DO_PHONG = DO_PHONG;
const VE_DO = Them.VE_DO = {
  den(g, y) { for (const x of [190, 420]) { net(g, '#0b0816', 1, [[x, y - 160], [x, y - 110]]); IK.quang(g, x, y - 100, 44, '255,125,55', 0.6); bau(g, '#d8453a', x, y - 100, 10, 12); o(g, '#e8b450', x - 6, y - 113, 12, 3); o(g, '#e8b450', x - 6, y - 90, 12, 3); o(g, '#ffd877', x - 1, y - 87, 2, 8); } },
  sen(g, y) { const x = 160; tg(g, '#2a6a8a', [[x - 6, y], [x - 10, y - 12], [x - 3, y - 20], [x + 3, y - 20], [x + 10, y - 12], [x + 6, y]]); for (const [dx, h] of [[-6, 34], [2, 42], [8, 30]]) { net(g, '#4a8a4c', 1.2, [[x, y - 19], [x + dx, y - h]]); tg(g, '#ff9ac0', [[x + dx - 5, y - h - 2], [x + dx, y - h - 10], [x + dx + 5, y - h - 2], [x + dx, y - h + 1]]); } bau(g, '#4aa858', x - 11, y - 24, 7, 3, -0.4); },
  truc(g, y) { const x = 585; o(g, '#8a5434', x - 9, y - 12, 18, 12); o(g, '#a86a44', x - 11, y - 14, 22, 3); for (const [dx, h] of [[-4, 52], [3, 66], [7, 40]]) { net(g, '#7a9a40', 2, [[x + dx * 0.4, y - 13], [x + dx, y - h]]); for (let i = 1; i < 4; i++) tg(g, '#5a8a34', [[x + dx, y - h + i * 8], [x + dx + (i % 2 ? 13 : -13), y - h + i * 8 - 4], [x + dx, y - h + i * 8 + 3]]); } },
  chieu(g, y) { const x = 300; o(g, '#c8a860', x - 42, y - 2.5, 84, 2.5); for (let i = -40; i < 40; i += 8) o(g, i % 16 ? '#a8382c' : '#3a6a8a', x + i, y - 2.5, 4, 2.5); },
  lu(g, y) { const x = 300; o(g, '#3a2414', x - 10, y - 8, 20, 2); o(g, '#3a2414', x - 8, y - 6, 2, 4); o(g, '#3a2414', x + 6, y - 6, 2, 4); bau(g, '#b8862c', x, y - 13, 8, 6); o(g, '#e8c060', x - 9, y - 18, 18, 2); g.strokeStyle = 'rgba(230,230,240,.45)'; g.lineWidth = 0.8; g.beginPath(); g.moveTo(x, y - 18); g.bezierCurveTo(x + Math.sin(G.t * 2) * 7, y - 28, x - Math.sin(G.t * 2.3) * 8, y - 40, x + Math.sin(G.t) * 9, y - 54); g.stroke(); },
  nonbo(g, y) { const x = 468; bau(g, '#3a5a7a', x, y - 3, 24, 4); tg(g, '#6a7078', [[x - 18, y - 4], [x - 9, y - 30], [x - 2, y - 16], [x + 5, y - 40], [x + 17, y - 4]]); tron(g, '#4a8a4c', x - 9, y - 30, 5); tron(g, '#4a8a4c', x + 5, y - 40, 6); o(g, '#a8382c', x + 9, y - 16, 6, 5); tg(g, '#e8b450', [[x + 7, y - 16], [x + 12, y - 21], [x + 17, y - 16]]); },
  trong(g, y) { const x = 125; o(g, '#3a2414', x - 17, y - 6, 34, 6); tg(g, '#8a6a28', [[x - 15, y - 6], [x - 10, y - 18], [x - 17, y - 30], [x + 17, y - 30], [x + 10, y - 18], [x + 15, y - 6]]); bau(g, '#c8a040', x, y - 30, 17, 4); for (const r of [4, 9, 14]) { g.strokeStyle = '#6a4a14'; g.lineWidth = 0.7; g.beginPath(); g.ellipse(x, y - 30, r, r * 0.23, 0, 0, 7); g.stroke(); } },
  meo(g, y) { const x = 352, q = Math.sin(G.t * 2) * 3; bau(g, '#c88a48', x, y - 6, 9, 6); tron(g, '#c88a48', x - 7, y - 12, 5); for (const d of [-10, -4]) tg(g, '#c88a48', [[x + d - 2, y - 15], [x + d, y - 21], [x + d + 2, y - 15]]); net(g, '#c88a48', 2.5, [[x + 8, y - 6], [x + 14 + q, y - 12], [x + 12 + q, y - 18]]); o(g, '#1a1020', x - 10, y - 13, 5, 1); },
};
const TRAM = [
  { x: 60, ten: 'Cửa ra', nut: 'Lên đường', fn: () => IK.UI.mo('banDo') },
  { x: 150, ten: 'Tủ đồ', nut: 'Tủ Đồ', fn: () => IK.UI.mo('tuDo') },
  { x: 232, ten: 'Giá sách', nut: 'Tàng Thư', fn: () => IK.UI.mo('tangThu') },
  { x: 320, ten: 'Án thư', nut: 'Án thư', fn: () => IK.UI.mo('anThu') },
  { x: 410, ten: 'Bàn thờ hồn', nut: 'Hồn Đài', fn: () => IK.UI.mo('honDai') },
  { x: 500, ten: 'Tranh truyện', nut: 'Xem tranh', fn: () => IK.UI.mo('tranhTruyen') },
  { x: 560, ten: 'Trang trí', nut: 'Trang trí', fn: () => IK.UI.mo('trangTri') },
];
Them.vaoPhong = () => {
  const d = D();
  IK.Game.donDep();
  IK.Game.canh = 'phong';
  G.run = { ai: IK.AI[0], n: IK.Save.soAi() + 1, mapSo: 1, sach: d.sach, bo: IK.Save.chuanBo(), mech: {}, mat: {}, ha5: 0, lienHa: -9, honLe: 0, ha: 0 };
  const M = IK.World.tao(IK.AI[9], 5, 1234);
  for (let y = 0; y < 12; y++) for (let x = 1; x < M.cot - 1; x++) M.o[y * M.cot + x] = 0;
  M.xich.fill(0); M.tam = new Map(); M.vet = []; M.trangTri = []; M.phong[0].loai = 'sach'; M.cong = null;
  IK.Game.dungMap(M);
  G.P = null;
  IK.Player.tao(320, 12 * O);
  G.cam = kep(320 - G.V / 2, 0, M.rong - G.V); G.camY = kep(12 * O - IK.VH * 0.62, 0, M.cao - IK.VH);
  G.ngoi = false;
  G.tenTrum = { ten: 'Thư Phòng', t: 2, phu: 'Đi tới từng góc để xem' };
  IK.Am.choiNhac('tranh', 3);
  IK.UI.dong();
};
// năm bức tranh Đông Hồ treo dần theo số ải đã thắng
const TRANH_HO = Them.TRANH_HO = [
  (g) => { tron(g, '#e8602c', 22, 8, 5); bau(g, '#c87830', 14, 20, 9, 6); tron(g, '#d8a030', 21, 13, 4); tg(g, '#c0342c', [[19, 10], [21, 6], [23, 10]]); net(g, '#2a6a48', 3, [[8, 18], [3, 10], [4, 24]]); },
  (g) => { bau(g, '#e8a890', 16, 19, 11, 8); tron(g, '#e8a890', 25, 15, 6); tron(g, '#2a1810', 27, 14, 1); for (const x of [9, 14, 19, 24]) o(g, '#c87a68', x, 25, 2.5, 5); for (const [x, y] of [[13, 17], [19, 21]]) { g.strokeStyle = '#8a4a3c'; g.lineWidth = 0.8; g.beginPath(); g.arc(x, y, 3, 0, 5); g.stroke(); } },
  (g) => { bau(g, '#e8602c', 16, 17, 11, 6, -0.3); tg(g, '#ffd877', [[6, 20], [2, 14], [3, 27]]); tron(g, '#181018', 23, 14, 1.2); for (let i = 0; i < 3; i++) net(g, '#1c4a8a', 1, [[2, 26 + i * 2], [10, 24 + i * 2], [18, 27 + i * 2], [30, 24 + i * 2]]); },
  (g) => { bau(g, '#6a6470', 15, 19, 11, 7); tron(g, '#6a6470', 24, 14, 5); net(g, '#e8d8b0', 1.6, [[21, 11], [18, 7]]); net(g, '#e8d8b0', 1.6, [[27, 11], [30, 7]]); tron(g, '#d8453a', 14, 9, 3); o(g, '#3a2414', 13, 11, 3, 4); net(g, '#3a2414', 0.8, [[14, 13], [23, 14]]); },
  (g) => { tron(g, '#f4ecc0', 16, 11, 8); net(g, '#3a2414', 2, [[16, 30], [14, 18]]); for (const [x, y] of [[10, 17], [18, 15], [14, 12]]) tron(g, '#3a8a48', x, y, 5); tron(g, '#d8453a', 21, 25, 3); },
];
Them.veNen = (g) => {
  const y = 12 * O, d = D();
  o(g, '#1a1224', 0, 0, 640, y); // tường
  for (let x = 0; x < 640; x += 26) o(g, '#201830', x, 0, 13, y);
  o(g, '#3a2414', 0, y - 118, 640, 5);
  for (const x of [16, 110, 196, 276, 366, 456, 532, 620]) { o(g, '#4a2c1c', x - 4, y - 118, 8, 118); o(g, '#7a4c30', x - 4, y - 118, 2, 118); }
  // cửa sổ trăng
  tron(g, '#0b0816', 320, y - 78, 28); tron(g, '#2a3c6a', 320, y - 78, 25); tron(g, '#fff0cc', 330, y - 86, 8); net(g, '#4a2c1c', 2, [[320, y - 103], [320, y - 53]]); net(g, '#4a2c1c', 2, [[295, y - 78], [345, y - 78]]);
  // cửa ra
  o(g, '#0b0816', 36, y - 64, 48, 64); o(g, '#3a5a88', 40, y - 60, 40, 60); IK.quang(g, 60, y - 30, 44, '150,180,255', 0.5); o(g, '#7a4c30', 40, y - 60, 12, 60); o(g, '#e8b450', 48, y - 32, 2, 4);
  // tủ đồ
  o(g, '#0b0816', 128, y - 68, 44, 68); o(g, '#6a4428', 130, y - 66, 40, 64); net(g, '#3a2414', 1, [[150, y - 66], [150, y - 2]]); for (const x of [146, 152]) o(g, '#e8b450', x, y - 36, 2, 7);
  // giá sách: mỗi ải thắng thêm một cuốn
  o(g, '#0b0816', 204, y - 84, 58, 84); o(g, '#5a3a24', 206, y - 82, 54, 80);
  for (let h = 0; h < 3; h++) o(g, '#2a1a10', 208, y - 78 + h * 26, 50, 22);
  d.daQua.forEach((so, i) => { const h = i / 9 | 0, x = 209 + (i % 9) * 5.4, mau = IK.AI[so - 1].mau[2], cao = 17 + (so % 4); o(g, mau, x, y - 56 + h * 26 - cao, 4.6, cao); o(g, "#f4eeda", x + 0.3, y - 56 + h * 26 - cao + 3, 5, 2); });
  // án thư
  o(g, '#0b0816', 290, y - 24, 60, 6); o(g, '#8a5434', 291, y - 23, 58, 4); for (const x of [296, 340]) o(g, '#6a4028', x, y - 19, 4, 19);
  o(g, '#f4eeda', 302, y - 27, 20, 4); o(g, '#4a3f69', 328, y - 28, 10, 5); net(g, '#7a4a2c', 1.6, [[338, y - 30], [346, y - 38]]); IK.quang(g, 296, y - 34, 30, '255,190,90', 0.6); o(g, '#e8dcc0', 294, y - 32, 3, 9); tg(g, '#ffb040', [[294, y - 32], [295.5 + Math.sin(G.t * 9), y - 38], [297, y - 32]]);
  // bàn thờ hồn
  o(g, '#0b0816', 384, y - 36, 52, 36); o(g, '#8a2430', 386, y - 34, 48, 32); o(g, '#e8b450', 386, y - 34, 48, 3); IK.chuVien(g, '魂', 410, y - 14, 14, '#ffd877'); IK.quang(g, 410, y - 42, 24, '120,220,255', 0.7);
  // tranh Đông Hồ
  const soTranh = Math.min(5, Math.floor(IK.Save.daTungQua().length / 3) + (IK.Save.daTungQua().length ? 1 : 0));
  [[84, 100], [160, 104], [378, 104], [452, 100], [548, 96]].forEach(([x, cao], i) => {
    if (i >= soTranh) return;
    o(g, '#0b0816', x, y - cao, 36, 38); o(g, '#e8d8a8', x + 2, y - cao + 2, 32, 34);
    g.save(); g.translate(x + 2, y - cao + 3); TRANH_HO[i](g); g.restore();
  });
  // khung tranh truyện và chỗ bày đồ
  o(g, '#0b0816', 478, y - 62, 46, 34); o(g, '#c8a860', 480, y - 60, 42, 30); tg(g, '#3a5a8a', [[482, y - 32], [494, y - 52], [504, y - 40], [510, y - 48], [520, y - 32]]); tron(g, '#e8602c', 512, y - 53, 4);
  o(g, '#6a4028', 546, y - 26, 28, 4); o(g, '#6a4028', 549, y - 22, 3, 22); o(g, '#6a4028', 568, y - 22, 3, 22); tron(g, '#3fbf8f', 555, y - 31, 5); o(g, '#e8c547', 563, y - 34, 6, 8);
};
const honDung = () => IK.HON.filter((h) => IK.Save.honMo(h.id) && !G.P.honDS.includes(h));
Them.vePhong = (g) => {
  const y = 12 * O;
  for (const id of D().trangTri || []) VE_DO[id]?.(g, y);
  // hồn đã mở đứng quanh phòng
  honDung().forEach((h, i) => {
    const x = 100 + i * 50 + (i % 2) * 8;
    bau(g, 'rgba(2,1,8,.4)', x, y + 1, 10, 2.2);
    const s = { hon: h, vk: IK.vk(IK.HE[h.he].coBan), st: (G.t + i * 2.3) % 14 > 7 ? 'nghi' : 'dung', gio: G.t + i * 1.7, chay: 0, di: false, dat: true, dap: 0 };
    g.globalAlpha = 0.8; IK.dan(g, IK.Hero.nguoi(s), x, y, i % 2 ? -1 : 1, 0.9); g.globalAlpha = 1;
    IK.quang(g, x, y - 16, 22, IK.rgb(h.mau), 0.3);
    if (Math.abs(G.P.x - x) < 14) IK.chuVien(g, h.ten, x, y - 48, 7, h.mau);
  });
  let tot = null;
  for (const t of TRAM) { const k = Math.abs(G.P.x - t.x); IK.chuVien(g, t.ten, t.x, y + 14, 7, '#ffe9c0'); if (k < 30 && (!tot || k < Math.abs(G.P.x - tot.x))) tot = t; }
  if (tot) themNut(tot.nut, () => tot.fn());
};

// ========== 4. Vật treo chém dây ==========
const themVatTreo = (M) => {
  const ds = IK.xao(M.quai.filter((q) => !q.bay && Math.abs(q.x - M.vao.x) > 120));
  let so = 0;
  for (const c of ds) {
    if (so >= 2) break;
    const san = c.y;
    let tran = san - 56;
    while (tran > san - 180 && !IK.dac(c.x, tran - 4)) tran -= 8;
    if (!IK.dac(c.x, tran - 4) || IK.dac(c.x, san - 50) || IK.dac(c.x, san - 34)) continue;
    if (M.phongDo && c.x > M.phongDo.x0 - 24 && c.x < M.phongDo.x1 + 24 && c.y > M.phongDo.y0 && c.y <= M.phongDo.y1) continue;
    const go = so % 2 === 1, x = c.x + 14;
    IK.themVat({ x, y: san - 42, w: go ? 30 : 14, h: 16, hp: 1, batTu: true, roi: false, vy: 0, tran, san, go,
      ve(g, v) {
        if (v.xong) return;
        if (!v.roi) { net(g, '#c8a868', 1, [[v.x, v.tran], [v.x, v.y - v.h]]); g.strokeStyle = `rgba(255,224,120,${0.55 + Math.sin(G.t * 5) * 0.3})`; g.lineWidth = 1.2; g.strokeRect(v.x - v.w / 2 - 2, v.y - v.h - 2, v.w + 4, v.h + 4); }
        if (v.go) { o(g, '#0b0816', v.x - 16, v.y - 13, 32, 13); o(g, '#7a5030', v.x - 15, v.y - 12, 30, 11); for (const dx of [-15, 13]) bau(g, '#c8a070', v.x + dx + 1, v.y - 6.5, 2.5, 5.5); o(g, '#4a2c1c', v.x - 10, v.y - 7, 20, 1); }
        else { IK.quang(g, v.x, v.y - 8, 34, '255,140,60', 0.6); bau(g, '#0b0816', v.x, v.y - 8, 8, 8.5); bau(g, '#e8472c', v.x, v.y - 8, 7, 7.5); o(g, '#e8b450', v.x - 5, v.y - 17, 10, 3); o(g, '#e8b450', v.x - 5, v.y - 2, 10, 2.5); o(g, '#ffd27a', v.x - 2, v.y - 12, 4, 8); }
      },
      khiTrung(v) {
        if (v.roi || v.xong) return;
        v.roi = true; IK.Am.phat('vo');
        IK.vfx({ dur: 2, up(dt, a) {
          if (v.xong) return;
          v.vy += 620 * dt; v.y += v.vy * dt;
          for (const m of G.mobs) if (!m.boss && m.hp > 0 && Math.abs(m.x - v.x) < v.w / 2 + m.w / 2 && v.y > m.y - m.h && v.y - v.h < m.y && !(m.biDe > G.t)) { m.biDe = G.t + 1; IK.danh(m, { sat: 40 * IK.satCo(), src: 'moi', dir: Math.sign(m.x - v.x) || 1, choang: 1 }); }
          if (v.y >= v.san) { v.y = v.san; v.xong = true; v.hp = 0; IK.rungMan(3); IK.Am.phat('voGo'); IK.bui(v.x, v.y, 12); IK.hat('manh', v.x, v.y - 6, v.go ? '#8a5c38' : '#e8472c', 14, 140, 0.6); if (!v.go) { IK.noHieu(v.x, v.y - 6, 30, '#ff8a2a', 'lua'); for (const m of IK.trongVung(v.x, v.y - 8, 30)) if (!m.boss) IK.trangThai(m, 'chay', 3, 4 * IK.satCo()); } }
        } });
      },
    });
    so++;
  }
};

// ========== 5. Lửa, điện, nước ==========
const coGan = (x, y, r) => G.M.trangTri.filter((d) => d.kieu === 'co' && Math.abs(d.x - x) < r && Math.abs(d.y - y) < r * 0.9);
const chay1 = (d) => { if (d.lua > 0 || d.dut > 0 || d.uot > 0) return; d.lua = 2.4; d.lan = 0.35; IK.Am.phat('H'); };
const dap = (x, y, r) => { // nước dập cỏ cháy, nến, đèn
  for (const d of G.M.trangTri) {
    if (Math.abs(d.x - x) > r || Math.abs(d.y - y) > r + 20) continue;
    if (d.kieu === 'co') { if (d.lua > 0) IK.hat('bui', d.x, d.y - 8, '#c8d0e0', 6, 30, 0.6); d.lua = 0; d.uot = 4; }
    if (d.kieu === 'nen') d.tat = 3;
    if (d.kieu === 'den' && !d.tat) { d.tat = true; d.lai = 4; }
  }
};
const dienVung = (x, y) => { // sét xuống gần vũng nước thì truyền cả vũng
  for (const d of G.M.trangTri) {
    if (d.kieu !== 'vung' || Math.abs(d.x - x) > 46 || Math.abs(d.y - y) > 30 || d.dien > G.t) continue;
    d.dien = G.t + 1;
    for (let i = -1; i <= 1; i++) IK.setNoi(d.x + i * 12, d.y - 1, d.x + i * 12 + 9, d.y - 8, '#ffe95a');
    for (const m of G.mobs) if (!m.boss && !m.bay && m.hp > 0 && Math.abs(m.x - d.x) < 24 && Math.abs(m.y - d.y) < 8) IK.danh(m, { sat: 14 * IK.satCo(), src: 'moi', dir: Math.sign(m.x - d.x) || 1, choang: 0.6 });
  }
};
const setCu = IK.setDanhXuong;
IK.setDanhXuong = (x, y, mau) => { setCu(x, y, mau); if (G.M) dienVung(x, y); };
const noCu = IK.noHieu;
IK.noHieu = (x, y, r, mau, kieu) => {
  noCu(x, y, r, mau, kieu);
  if (!G.M) return;
  if (kieu === 'lua' || kieu === 'rong' || kieu === 'cot') for (const d of coGan(x, y, r + 8)) chay1(d);
  else if (kieu === 'bang') dap(x, y, r);
  else if (kieu === 'set') dienVung(x, y);
};
const themCo = (M) => { // thêm cỏ mọc thành đám để lửa có chỗ lan
  const them = [];
  for (const d of M.trangTri) if (d.kieu === 'co') for (const dx of [-18, 18]) if (IK.dungDuoc(d.x + dx, d.y + 1) && !IK.dac(d.x + dx, d.y - 4)) them.push({ kieu: 'co', x: d.x + dx, y: d.y, goc: 0, vg: 0 });
  M.trangTri.push(...them);
};
const veCoCu = IK.DECO.co.ve;
IK.DECO.co.ve = (g, d) => {
  veCoCu(g, d);
  if (!(d.lua > 0)) return;
  IK.quang(g, d.x, d.y - 6, 22, '255,130,40', 0.6);
  for (let i = -1; i <= 1; i++) { const h = 9 + Math.sin(G.t * 15 + i * 2 + d.x) * 3; tg(g, '#ff6a2a', [[d.x + i * 5 - 3, d.y], [d.x + i * 5 + Math.sin(G.t * 11 + i) * 2, d.y - h], [d.x + i * 5 + 3, d.y]]); tg(g, '#ffd040', [[d.x + i * 5 - 1.5, d.y], [d.x + i * 5, d.y - h * 0.55], [d.x + i * 5 + 1.5, d.y]]); }
};
const buocMoiTruong = (dt) => {
  const M = G.M, P = G.P;
  for (const v of G.dan) if (v.kieu === 'lua' || v.kieu === 'phu') for (const d of coGan(v.x, v.y, 12)) chay1(d);
  const nuoc = P.chieuDang && (P.chieuDang.id === 'macHai' || P.chieuDang.id === 'luotSong');
  if (nuoc) dap(P.x, P.y, 60);
  for (const m of G.mobs) if (m.hp > 0 && !m.bay) { if (m.st_chay > 0) for (const d of coGan(m.x, m.y, 10)) chay1(d); else if (m.st_uot > 0) for (const d of coGan(m.x, m.y, 12)) if (d.lua > 0) dap(d.x, d.y, 4); }
  for (const d of M.trangTri) {
    if (d.kieu === 'den' && d.lai > 0) { d.lai -= dt; if (d.lai <= 0) d.tat = false; }
    if (d.kieu !== 'co') continue;
    if (d.uot > 0) d.uot -= dt;
    if (!(d.lua > 0)) continue;
    d.lua -= dt; d.lan -= dt; d.dot = (d.dot || 0) - dt;
    if (Math.random() < dt * 8) IK.hat('lua', d.x, d.y - 8, '#ff8a2a', 1, 20, 0.5);
    if (d.lan <= 0) { d.lan = 9; for (const q of coGan(d.x, d.y, 24)) if (q !== d) chay1(q); }
    if (d.dot <= 0) { d.dot = 0.6; for (const m of G.mobs) if (!m.boss && !m.bay && m.hp > 0 && Math.abs(m.x - d.x) < 10 && Math.abs(m.y - d.y) < 8) IK.trangThai(m, 'chay', 1.5, 3 * IK.satCo()); }
    if (d.lua <= 0) d.dut = 8;
  }
};
Them.mapMoi = (M) => { themCo(M); if (M.so < 5) themVatTreo(M); };

// ========== 6. Tiếng cảnh nền từng ải ==========
const keu = (...a) => IK.Am.keu(...a), xao = (...a) => IK.Am.xao(...a), r = (a, b) => IK.rnd(a, b);
const CANH_AM = IK.CANH_AM = [
  () => { if (Math.random() < 0.5) for (let i = 0; i < 3; i++) keu(r(2200, 2800), 0.07, 'sine', 0.014, 1.3, i * 0.11); else xao(1.4, 1200, 0.02, 0, 0.5); }, // rừng: chim, lá
  () => { if (Math.random() < 0.6) for (let i = 0; i < 4; i++) keu(3900, 0.04, 'sine', 0.01, 1, i * 0.06); else keu(520, 0.4, 'triangle', 0.012, 0.6); }, // làng: dế, chó xa
  () => { if (Math.random() < 0.3) keu(85, 0.9, 'sawtooth', 0.025, 0.7); else xao(1.6, 600, 0.035, 0, 1.2); }, // đèo: gầm xa, gió
  () => { xao(2, r(500, 1100), 0.06, 0, 2); if (Math.random() < 0.25) keu(1700, 0.5, 'triangle', 0.02, 0.6); }, // vách: gió, đại bàng
  () => { if (Math.random() < 0.6) { keu(170, 0.09, 'square', 0.018, 1.5); keu(160, 0.1, 'square', 0.015, 1.5, 0.18); } else keu(r(300, 600), 0.1, 'sine', 0.02, 2); }, // đầm: cóc, bọt
  () => { xao(1.6, 450, 0.035, 0, 1); if (Math.random() < 0.3) keu(700, 0.6, 'sine', 0.014, 0.8); }, // sông: nước, cú
  () => { xao(2.4, 700, 0.07, 0, 0.4); if (Math.random() < 0.25) for (let i = 0; i < 2; i++) keu(1500, 0.18, 'sawtooth', 0.008, 0.7, i * 0.25); }, // biển: sóng, chim
  () => { for (let i = 0; i < 9; i++) xao(0.08, r(2500, 4500), 0.02, i * 0.09, 3); if (Math.random() < 0.15) { xao(1.2, 160, 0.14, 0, 0.6); keu(45, 1, 'sine', 0.08, 0.6); } }, // núi Tản: mưa, sấm
  () => { if (Math.random() < 0.6) for (let i = 0; i < 3; i++) keu(75, 0.2, 'sine', 0.05, 0.6, i * 0.3); else xao(0.3, 3000, 0.018, 0, 5); }, // chiến trường: trống xa, giáo
  () => { if (Math.random() < 0.4) keu(330, 0.09, 'triangle', 0.02, 0.9); else xao(1.3, 800, 0.025, 0, 1); }, // thành: mõ canh
  () => { const f = r(900, 1600); keu(f, 0.12, 'sine', 0.035, 0.5); keu(f, 0.1, 'sine', 0.012, 0.5, 0.28); if (Math.random() < 0.3) xao(0.9, 200, 0.06); }, // hang: giọt nước vang
  () => { if (Math.random() < 0.5) keu(r(380, 460), 0.8, 'sine', 0.016, 0.82); else for (let i = 0; i < 5; i++) keu(4100, 0.03, 'sine', 0.008, 1, i * 0.05); }, // nghĩa địa: cú, dế
  () => { keu(r(180, 260), 1.4, 'sine', 0.022, r(0.85, 1.1)); if (Math.random() < 0.3) keu(440, 0.1, 'triangle', 0.02, 0.9, 0.4); }, // Nại Hà: tiếng than, mõ
  () => { if (Math.random() < 0.35) for (const [f, v] of [[98, 0.05], [147, 0.025]]) keu(f, 2, 'sine', v, 0.98); else { xao(1, 900, 0.04, 0, 0.8); keu(60, 0.7, 'sawtooth', 0.02, 1.2); } }, // điện: chuông, lửa
  () => { xao(0.5, r(2500, 4000), 0.022, 0, 1); if (Math.random() < 0.4) keu(r(500, 900), 0.6, 'sine', 0.012, 1.5); }, // nghiên mực: giấy, mực
];
let amT = 2;
const buocAm = (dt) => {
  amT -= dt;
  if (amT > 0) return;
  amT = IK.rnd(1.4, 3.4);
  const so = IK.Game.canh === 'tran' ? G.run?.ai.so - 1 : IK.Game.canh === 'dinh' ? 1 : -1;
  if (so >= 0) CANH_AM[so]();
};
Them.CANH_AM = CANH_AM;

Them.buoc = (dt) => {
  buocAm(dt);
  if (IK.Game.canh === 'dinh') buocDinh(dt);
  if (IK.Game.canh === 'tran') buocMoiTruong(dt);
  if (G.ngoi) { const g = G.giu; if (g.trai || g.phai || g.len || g.xuong || G.bam.nhay > 0 || G.bam.danh > 0 || G.bam.ne > 0 || IK.Game.canh !== 'dinh') G.ngoi = false; else if (G.P.hp < G.P.toiDa) G.P.hp = Math.min(G.P.toiDa, G.P.hp + dt * 8); }
};

// ========== 7. Các bảng ==========
const UI = IK.UI, { dat, el, p, chu, nut, hang, luoi, the, hinh, nutMua } = UI.cong, MAN = UI.MAN;
const homNay = () => new Date().toLocaleDateString('sv');
const nhaCu = MAN.nha;
MAN.nha = () => {
  nhaCu();
  const d = D(), da = d.ruongNgay === homNay();
  lop().append(hang(
    nut('Vào Thư Phòng', () => Them.vaoPhong(), { lop: 'chinh' }),
    nut('Tranh truyện', () => UI.mo('tranhTruyen')),
    nut(da ? 'Rương ngày: mai quay lại' : 'Mở rương ngày', () => {
      if (d.ruongNgay === homNay()) return;
      d.ruongNgay = homNay(); d.mat.giayDo += 2; d.mat.dongDo += 2; d.hon += 30; IK.Save.ghi(); IK.Am.phat('ruong');
      UI.thongBao('+2 Giấy Dó, +2 Đồng Đỏ, +30 nguyền hồn'); UI.veLai();
    }, { tat: da }),
  ));
};
const lop = () => document.querySelector('#bang .than');
MAN.anThu = () => dat('Án thư', [
  hang(nut('Xếp Chuỗi', () => UI.mo('xepChuoi')), nut('Đồ mang theo', () => UI.mo('mangTheo')), nut('Cửa hàng', () => UI.mo('cuaHang')), nut('Cài đặt', () => UI.mo('caiDat'))),
  hang(D().tram && !D().dangChoi ? nut('Về Đình Làng', () => IK.Game.vaoDinh()) : null, nut('Ra màn chính', () => IK.Game.veNha())),
], { hop: 'nho' });
MAN.trangTri = () => {
  const d = D(), co = d.trangTri || [], so = d.coTT || [];
  dat('Trang trí Thư Phòng', [luoi(...DO_PHONG.map((m) => {
    const mua = so.includes(m.id), bay = co.includes(m.id);
    return the({ lop: bay ? 'chon' : '' }, hinh(64, 48, (g) => { g.save(); const [cx, cao] = ({ den: [190, 116], sen: [158, 54], truc: [585, 70], chieu: [300, 16], lu: [300, 56], nonbo: [468, 48], trong: [125, 38], meo: [352, 26] })[m.id]; const k = m.id === 'chieu' ? 0.7 : Math.min(1, 44 / cao); g.translate(32, 46); g.scale(k, k); g.translate(-cx, -192); VE_DO[m.id](g, 192); g.restore(); }), el('b', '', m.ten),
      mua ? nut(bay ? 'Cất đi' : 'Bày ra', () => { d.trangTri = bay ? co.filter((x) => x !== m.id) : [...co, m.id]; IK.Save.ghi(); UI.veLai(); })
        : nutMua('Mua', m.gia, () => { if ((d.coTT || []).includes(m.id) || !IK.Save.tra(m.gia)) return false; (d.coTT ||= []).push(m.id); (d.trangTri ||= []).push(m.id); IK.Save.ghi(); }));
  }))]);
};
// hình trùm để vẽ ngoài trận
IK.hinhTrum = (id, st = 'nghi', t = 0.3, don, gd = 1) => {
  const cu = { M: G.M, run: G.run, mobs: G.mobs, boss: G.boss };
  G.M = { trum: { x0: 16, x1: 624, san: 192 }, trangTri: [] }; G.run = { n: 1, mech: {} }; G.mobs = []; G.boss = null;
  try {
    const m = IK.taoTrum(id), [w, h, ox, oy] = m.def.khung, B = IK.pix(w, h, ox, oy);
    B.xoa(); m.gd = gd; m.st = st; m.def.ve(B, m, { t, st, k: 0.5, don, gd, buoc: t * 6 }); B.xong('#0b0816', m.def.sang || '#ffd0a0', null, false);
    return { B, m };
  } finally { Object.assign(G, cu); }
};
const veTranhTruyen = (so, canh = 1) => (g, w, h) => {
  if (canh !== 1) return veBucPhu(so, canh, g, w, h);
  const a = IK.AI[so - 1], mau = a.mau, nn = IK.hatGiong(so * 733);
  const s = g.createLinearGradient(0, 0, 0, h); s.addColorStop(0, mau[0]); s.addColorStop(0.55, mau[1]); s.addColorStop(1, mau[2]);
  g.fillStyle = s; g.fillRect(0, 0, w, h);
  tron(g, '#fff0cc', w * (0.2 + nn() * 0.6), h * 0.22, h * 0.09);
  [[mau[3], 0.62, 0.18], [mau[4], 0.72, 0.12], [mau[5], 0.84, 0.07]].forEach(([c, y, bien]) => { const pha = nn() * 9; g.fillStyle = c; g.beginPath(); g.moveTo(0, h); for (let x = 0; x <= w; x += 4) g.lineTo(x, h * (y - Math.sin(x / (w * 0.13) + pha) * bien - Math.sin(x / (w * 0.05) + pha * 2) * bien * 0.3)); g.lineTo(w, h); g.fill(); });
  o(g, mau[6], 0, h * 0.86, w, h * 0.14); o(g, mau[8], 0, h * 0.86, w, 2);
  g.imageSmoothingEnabled = false;
  try { const { B, m } = IK.hinhTrum(a.trum); const k = Math.min(1, (h * 0.78) / m.h) * 0.5; g.save(); g.translate(w * 0.72, h * 0.87); g.scale(-1 * (m.dir < 0 ? -1 : 1), 1); g.drawImage(B.cv, -B.ox * k, -B.oy * k, B.cv.width * k, B.cv.height * k); g.restore(); } catch { /* không vẽ được thì bỏ */ }
  const honAi = IK.HON.find((x) => x.moAi === so) || IK.HON[so % 2];
  const B = IK.Hero.nguoi({ hon: honAi, vk: IK.vk(IK.HE[honAi.he].coBan), st: 'dung', gio: 0.3, chay: 0, di: false, dat: true, dap: 0 });
  g.drawImage(B.cv, w * 0.2 - B.ox / 2, h * 0.87 - B.oy / 2, B.cv.width / 2, B.cv.height / 2);
  g.strokeStyle = '#e8d8a8'; g.lineWidth = 3; g.strokeRect(1.5, 1.5, w - 3, h - 3); g.strokeStyle = '#8a2430'; g.lineWidth = 1; g.strokeRect(5, 5, w - 10, h - 10);
};
const vienTranh = (g, w, h) => { g.strokeStyle = '#e8d8a8'; g.lineWidth = 3; g.strokeRect(1.5, 1.5, w - 3, h - 3); g.strokeStyle = '#8a2430'; g.lineWidth = 1; g.strokeRect(5, 5, w - 10, h - 10); };
const honTranh = (so) => IK.HON.find((x) => x.moAi === so) || IK.HON[so % 2];
const nguoiTranh = (g, hon, x, y, to, huong = 1) => { const B = IK.Hero.nguoi({ hon, vk: IK.vk(IK.HE[hon.he].coBan), st: 'dung', gio: 0.3, chay: 0, di: false, dat: true, dap: 0 }); g.imageSmoothingEnabled = false; IK.dan(g, B, x, y, huong, to); };
function veBucPhu(so, canh, g, w, h) {
  const nn = IK.hatGiong(so * 191 + canh);
  g.imageSmoothingEnabled = true; const nguon = IK.anhCanh(so, true), sw = nguon.height * w / h; g.drawImage(nguon, (nguon.width - sw) / 2, 0, sw, nguon.height, 0, 0, w, h);
  if (canh === 0) { // mực đen loang vào trang sách
    for (let i = 0; i < 26; i++) { const a = nn(), x = w - a * a * w * 0.45, y = nn() * h * 0.7; tron(g, 'rgba(8,4,18,.82)', x, y, 3 + (1 - a) * 17 * nn()); }
    for (let i = 0; i < 7; i++) { const x = w * (0.62 + nn() * 0.36), y = h * nn() * 0.45; o(g, 'rgba(8,4,18,.8)', x, y, 2.5, 8 + nn() * 30); tron(g, 'rgba(8,4,18,.8)', x + 1.2, y + 8 + nn() * 30, 2.4); }
    nguoiTranh(g, honTranh(so), w * 0.22, h * 0.92, h / 130);
  } else { // sáng lại sau trận đánh
    const x = w * 0.5, y = h * 0.62;
    for (let i = 0; i < 16; i++) { const a = i * Math.PI / 8; tg(g, 'rgba(255,224,140,.22)', [[x, y], [x + Math.cos(a - 0.08) * w, y + Math.sin(a - 0.08) * w], [x + Math.cos(a + 0.08) * w, y + Math.sin(a + 0.08) * w]]); }
    IK.quang(g, x, y, h * 0.6, '255,220,130', 0.7);
    nguoiTranh(g, honTranh(so), x, h * 0.92, h / 105);
    for (let i = 0; i < 34; i++) bau(g, ['#ffd877', '#ff9ac0', '#f4eeda'][i % 3], nn() * w, nn() * h * 0.9, 2.4, 1.3, nn() * 3);
  }
  vienTranh(g, w, h);
}
MAN.tranhTruyen = () => {
  const d = D();
  dat('Tranh truyện và nhạc', [
    p(`Thắng ải nào thì mở tranh và nhạc của ải đó. Đã mở ${IK.Save.daTungQua().length}/${IK.AI.length}.`, 'mo giua'),
    luoi(...IK.AI.map((a) => {
      const mo = IK.Save.daTungQua().includes(a.so);
      return the({ lop: mo ? '' : 'khoa', fn: mo ? () => UI.mo('buc', { so: a.so }) : null }, mo ? hinh(128, 72, veTranhTruyen(a.so)) : el('div', '', p('?', 'giua')), el('b', '', `${a.so}. ${a.ten}`), chu(mo ? 'xem' : 'chưa mở', 'nho mo'));
    })),
  ]);
};
MAN.buc = ({ so }) => {
  const a = IK.AI[so - 1];
  dat(a.ten, [
    el('div', 'giua', hinh(320, 180, veTranhTruyen(so, 0))), el('div', 'truyen', p(a.truyen[0])),
    el('div', 'giua', hinh(320, 180, veTranhTruyen(so, 1))), el('div', 'truyen', ...a.truyen.slice(1).map((s) => p(s))),
    el('div', 'giua', hinh(320, 180, veTranhTruyen(so, 2))), el('div', 'truyen', p(a.thang)),
    p(`Chủ đề: ${IK.Am.NHAC.AI[a.so - 1][0]}`, 'nho mo'), hang(...IK.Am.NHAC.BAN.map((ten, i) => nut(`Nhạc: ${ten}`, () => IK.Am.choiNhac(a.nhac, a.so, i + 1))), nut('Tắt', () => IK.Am.choiNhac(null))),
  ], { vi: false });
};
})();

// ========== 8. Hiệu ứng trên người và lúc đập sao ==========
(() => {
'use strict';
const IK = window.IK, G = IK.G, Them = IK.Them;
const o = (g, c, x, y, w, h) => { g.fillStyle = c; g.fillRect(x, y, w, h); };
const saoNho = (g, c, x, y, r) => { g.fillStyle = c; g.beginPath(); for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4, k = i % 2 ? r * 0.35 : r; g.lineTo(x + Math.cos(a) * k, y + Math.sin(a) * k); } g.fill(); };
Them.hieuUngNguoi = (g, P, s, xx, yy, to) => {
  const t = G.t, sao = IK.Save.d.vk[P.vk.id]?.sao || 0;
  // vũ khí nhiều sao: từ 3 sao phát sáng lưỡi, 5 sao rơi hạt
  if (sao >= 3 && s.dauVk && P.hp > 0 && P.ne <= 0) {
    const x = xx + P.dir * s.dauVk[0] / 2 * to, y = yy + s.dauVk[1] / 2 * to;
    IK.quang(g, x, y, sao >= 5 ? 14 : 10, sao >= 5 ? '255,215,110' : '190,215,255', 0.45 + Math.sin(t * 5) * 0.15);
    if ((t % 1.6) < 0.18) saoNho(g, '#ffffff', x, y, 3.5);
    if (sao >= 5 && Math.random() < 0.18) IK.hat('sao', x, y, '#ffd877', 1, 14, 0.5);
  }
  if (s.sangLuoi && s.tayVk && (t % 2.2) < 0.2) saoNho(g, s.sangLuoi, xx + P.dir * s.tayVk[0] / 2 * to, yy + s.tayVk[1] / 2 * to, 3.5); // đá khảm loé ở cán
  // trạng thái xấu trên người chơi
  if (P.chamT > 0) { o(g, 'rgba(80,160,255,.55)', P.x - 9, P.y - 1, 18, 1.6); if (Math.random() < 0.2) IK.hat('giot', P.x + (Math.random() - 0.5) * 14, P.y - 4, '#80c0ff', 1, 10, 0.4); }
  if (P.doc > 0) IK.quang(g, P.x, P.y - 16, 24, '150,60,220', 0.35);
  if (P.hoiDan > 0 && Math.random() < 0.15) IK.hat('sao', P.x + (Math.random() - 0.5) * 16, P.y - Math.random() * 28, '#9dffb0', 1, 14, 0.6);
  if (P.hp > 0 && P.hp < P.toiDa * 0.3 && Math.random() < 0.05) IK.hat('giot', P.x, P.y - 26, '#ff6a7a', 1, 8, 0.5);
  // đỡ đúng lúc: vòng chớp trước mặt
  if (P.doVe > 0) { const k = 1 - P.doVe / 0.18; g.strokeStyle = '#fff2b0'; g.lineWidth = 2.2 * (1 - k); g.beginPath(); g.arc(P.x + P.dir * 13, P.y - 21, 5 + k * 13, 0, 7); g.stroke(); saoNho(g, '#ffffff', P.x + P.dir * 13, P.y - 21, 7 * (1 - k)); }
  // hồi sinh: cột sáng và mực tụ lại
  const hs = t - (P.hoiSinhT ?? -9);
  if (hs < 0.9) { const k = hs / 0.9; g.globalAlpha = 0.55 * (1 - k); o(g, '#ffe9a0', P.x - 12 * (1 - k), P.y - 130, 24 * (1 - k), 130); g.globalAlpha = 1; for (let i = 0; i < 6; i++) { const a = t * 6 + i, r = 26 * (1 - k); saoNho(g, '#ffd877', P.x + Math.cos(a) * r, P.y - 16 + Math.sin(a) * r * 0.5, 2.5); } }
};
// ba nhịp búa rồi sao hiện từng ngôi
Them.damSao = (id, kq) => {
  const sao = IK.Save.d.vk[id]?.sao || 1;
  const nen = document.createElement('div');
  nen.style.cssText = 'position:fixed;inset:0;z-index:50;display:flex;align-items:center;justify-content:center;background:rgba(5,3,12,.7)';
  const cv = document.createElement('canvas');
  cv.width = 480; cv.height = 300;
  cv.style.cssText = 'width:min(90vw,480px)';
  nen.append(cv); document.body.append(nen);
  const g = cv.getContext('2d');
  let t0 = null, nhip = -1, hien = 0;
  const veMot = (ms) => {
    t0 ??= ms;
    const t = (ms - t0) / 1000;
    g.clearRect(0, 0, 480, 300);
    const n = Math.min(2, Math.floor(t / 0.34)), k = t < 1.02 ? (t % 0.34) / 0.34 : 1;
    if (t < 1.02 && k > 0.6 && n !== nhip) { nhip = n; IK.Am.phat('bua'); IK.rungMay(20); }
    o(g, '#0b0816', 160, 190, 160, 40); o(g, '#6a6878', 164, 194, 152, 14); o(g, '#4a4858', 200, 208, 80, 40);
    o(g, '#c8d0e0', 190, 180, 100, 14); o(g, '#7a4a2c', 290, 182, 40, 10);
    const goc = t < 1.02 ? (k < 0.6 ? -1.3 * (k / 0.6) : -1.3 + 1.3 * (k - 0.6) / 0.4) : -0.5;
    g.save(); g.translate(350, 185); g.rotate(-goc); o(g, '#7a4a2c', -110, -7, 110, 14); o(g, '#0b0816', -138, -34, 36, 68); o(g, '#9aa0b0', -134, -30, 28, 60); g.restore();
    if (t < 1.02 && k > 0.6) for (let i = 0; i < 10; i++) { const a = -Math.PI * (0.15 + 0.7 * i / 9), r = 20 + (k - 0.6) * 220; saoNho(g, '#ffd060', 240 + Math.cos(a) * r, 182 + Math.sin(a) * r * 0.7, 6); }
    if (t >= 1.02) {
      const so = Math.min(sao, Math.floor((t - 1.02) / 0.16) + 1);
      if (so > hien) { hien = so; IK.Am.keu(600 + so * 140, 0.18, 'triangle', 0.1, 1.2); }
      for (let i = 0; i < 5; i++) saoNho(g, i < hien ? '#ffd877' : '#3a3458', 120 + i * 60, 90, i === hien - 1 && (t - 1.02) % 0.16 < 0.08 ? 34 : 26);
      g.fillStyle = kq.len ? '#ffd877' : '#c8c0e0'; g.font = '800 22px system-ui,sans-serif'; g.textAlign = 'center';
      g.fillText(kq.len ? `Lên ${sao} sao!` : `Ra ${kq.ra} sao, giữ sao cũ`, 240, 145);
    }
    if (t < 2.4) requestAnimationFrame(veMot); else dong();
  };
  let xong = false;
  const dong = () => { if (xong) return; xong = true; nen.remove(); if (kq.len) IK.Am.phat('sao'); IK.UI.thongBao(kq.len ? `Lên ${sao} sao!` : `Ra ${kq.ra} sao, giữ sao cũ`); };
  nen.onclick = dong; // chạm để bỏ qua
  requestAnimationFrame(veMot);
};
})();
