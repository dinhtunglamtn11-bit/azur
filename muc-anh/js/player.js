// Người chơi: di chuyển, leo trèo, đánh, đổi hồn, cơ chế riêng của 12 Linh Thể.
(() => {
'use strict';
const IK = window.IK;
const G = IK.G;
const O = IK.O;
const { kep, em } = IK;

// ---------- buff và cấp hồn ----------
IK.buffLv = (id) => (G.run ? G.run.sach[id] || 0 : 0);
IK.buffV = (id) => { const l = IK.buffLv(id); return l ? IK.buff(id).gia[l - 1] : 0; };
IK.nangHon = (id) => IK.Save.honCua(id).cap;
const cap = (n) => IK.nangHon(G.P.hon.id) >= n;
const cr = () => 1 + IK.buffV('netSau') / 100; // cơ chế riêng mạnh hơn

// bảng màu theo bậc sức mạnh, đậm dần cùng tông
IK.bangMau = (mau, bac) => {
  const day = IK.pha(mau, IK.pha(mau, '#1a0030', 0.75), bac * 0.24);
  return [IK.pha(day, '#000000', 0.55), IK.pha(day, '#000000', 0.3), day, IK.pha(day, '#ffffff', 0.25), IK.pha(day, '#ffffff', 0.52 - bac * 0.04), IK.pha(day, '#ffffff', 0.82 - bac * 0.05), '#ffffff'];
};
const MOC = [1, 1.5, 2, 2.5];
IK.bacMuc = () => {
  const P = G.P;
  if (P.bacThu !== null) return P.bacThu;
  const he = IK.Save.heSoVk(P.vk.id) * (1 + IK.buffV('mucDam') / 100);
  return MOC.filter((m) => he >= m).length - 1;
};
IK.mauMuc = () => IK.bangMau(IK.mauHon(G.P.hon), IK.bacMuc());

IK.Player = {};
IK.Player.tao = (x, y) => {
  const run = G.run;
  const honDS = run.bo.hon.map((id) => IK.hon(id));
  const toiDa = Math.round(100 * (1 + IK.buffV('giayBen') / 100));
  const P = {
    x, y, vx: 0, vy: 0, dir: 1, cao: 30, tl: 1,
    hp: toiDa, toiDa, tre: toiDa, muc: 50, mucToiDa: 100 + IK.buffV('nghienDay'),
    honDS, honI: 0, hon: honDS[0], vk: null,
    don: null, chuoi: 0, cho: 0, ne: 0, neCho: 0, neKhong: 0, dau: 0, bat: 0, dat: true, roi: 0, nhay2: true, tha: 0, dap: 0, chay: 0, buoc: 0,
    leo: false, treo: null, len: null, truot: 0, bamT: 0, bamD: 0, khoa: 0, nhaDay: 0, nhaMep: 0, treoT: 0, quayT: 0, phanh: false, dayRoi: 0,
    hoi: {}, tich: {}, tichT: 0, doiHoi: 0, chieuDang: null, chieuFree: 0, chieuTruoc: -9, anNup: 0, batTu: 0, khien: 0, khienT: 0, doc: 0, docT: 0, hoiDan: 0, hoiDanV: 0, hoiSinhNho: 0,
    neDepCho: 0, cuaSoDo: 0.15, doDay: 0, doVe: 0, dacDo: false, manDem: 0, chamT: 0, nhip: 0, nhipCho: 0, dongNuoc: null, khongDon: 0, lanNe: 0, lanNeT: 0, chiu: 0, dungYen: 0, chayLien: 0, lien: 0, loai: new Set(), bacThu: null, bacCu: 0, da: [], nghi: 0, chet: 0, hatDay: 0,
  };
  for (const h of honDS) { P.hoi[h.id] = [0, 0]; P.tich[h.id] = 0; }
  G.P = P;
  doiVk(P);
  diemSan();
  return P;
};
const diemSan = () => { // Dấu Cũ: vào map có sẵn điểm tích
  const n = IK.buffV('dauCu');
  if (n) for (const h of G.P.honDS) G.P.tich[h.id] = n;
};
function doiVk(P) {
  P.vk = IK.vk(IK.vkThu || G.run.bo.vk[P.hon.id]);
  const co = IK.Save.d.vk[P.vk.id], v = IK.vkThu ? co || { da: [] } : IK.Save.coVk(P.vk.id); // món đang thử thì không thêm vào kho
  P.da = v.da.slice(0, IK.vkThu && !co ? 0 : IK.Save.oKham(P.vk.id));
  P.diemToiDa = diemToiDa(P.hon);
}
function diemToiDa(h) {
  const c = IK.nangHon(h.id);
  return { but: c >= 3 ? 4 : 3, no: c >= 2 ? 6 : 5, phuDong: c >= 3 ? 7 : 5, thachSanh: c >= 2 ? 5 : 4, chuDao: c >= 2 ? 4 : 3 }[h.id] || 0;
}

IK.Player.apVk = () => { const P = G.P; if (!P) return; P.don = null; P.chuoi = 0; doiVk(P); };

// ---------- đổi hồn: tức thì, không khóa điều khiển ----------
IK.Player.doiHon = () => {
  const P = G.P;
  if (P.hp <= 0 || P.honDS.length < 2 || P.doiHoi > 0 || P.bat > 0 || P.treo || P.len || P.anNup > 0 || G.chon) return false;
  IK.vfx({ dur: 0.18, x: P.x, y: P.y, ve(g, a) { g.globalAlpha = 1 - a.t / a.dur; const s = P.hinhCuoi; if (s) IK.dan(g, s, this.x - P.dir * a.t * 60, this.y, P.dir, 1 + a.t); g.globalAlpha = 1; } });
  IK.DOI.bat(P);
  P.honI = 1 - P.honI; P.hon = P.honDS[P.honI]; doiVk(P);
  P.don = null; P.chuoi = 0; P.chieuDang = null; P.giang = false; P.anNup = 0;
  P.doiHoi = 2.5;
  IK.hat('lua', P.x, P.y - 18, P.hon.mau, 16, 60, 0.6);
  IK.vong(P.x, P.y - 16, P.hon.mau, 30, 3);
  IK.chu(P.x, P.y - 48, P.hon.ten, P.hon.mau, 11);
  IK.Am.phat('doiHon');
  IK.suKien('doiHon');
  IK.Game?.nhacHD('doiHon');
  return true;
};

// ---------- sát thương đòn thường ----------
function satDon(P, i) {
  const vk = P.vk, toc = IK.TOC[vk.toc];
  let goc;
  if (vk.id === 'but') goc = [12, 12, 14, 18, 34][i];
  else goc = IK.HE[vk.he].goc * vk.mult * (IK.MOVES[vk.don[i]]?.nhip ?? toc.nhip[i] ?? toc.nhip[toc.nhip.length - 1]);
  return goc * IK.Save.heSoVk(vk.id) * (1 + IK.buffV('mucDam') / 100) * (P.bacThu !== null ? [1, 1.5, 2, 2.5][P.bacThu] : 1);
}
IK.satCo = () => IK.Save.heSoVk(G.P.vk.id) * (1 + IK.buffV('mucDam') / 100) * (G.P.bacThu !== null ? [1, 1.5, 2, 2.5][G.P.bacThu] : 1); // hệ số cho chiêu

// ---------- khi đòn của người chơi trúng quái: cơ chế riêng, đá khảm, sự kiện chuỗi ----------
IK.Player.trung = (m, o) => { // o: {sat, ket, khong (trên không), lan (đòn thứ mấy), laDan, dir}
  const P = G.P, h = P.hon.id, vk = P.vk;
  let sat = o.sat, chiMang = Math.random() < 0.05 + (vk.chiMang || 0), xuyen = !!vk.phaKhien || P.da.includes('pha');
  const sauLung = IK.sauLung(m, o.dir), yeu = IK.diemYeu(m, o.dir);
  if (yeu && !sauLung) sat *= 1.1;
  if (h === 'phuDong') sat *= 1 + 0.04 * P.tich.phuDong * cr();
  if (h === 'thuanThien' && P.dacDo) { sat *= 1 + 0.6 * cr(); xuyen = true; P.dacDo = false; IK.hat('tia', m.x, m.y - m.h / 2, '#ffe9a0', 12, 180, 0.25); }
  if (h === 'thachSanh') {
    if (yeu) { sat *= 1 + 0.15 * P.tich.thachSanh * cr(); P.tich.thachSanh = Math.min(P.diemToiDa, P.tich.thachSanh + 1); IK.suKien('diemYeu'); if (cap(4) && P.tich.thachSanh >= P.diemToiDa) xuyen = true; }
    else P.tich.thachSanh = cap(3) ? Math.max(0, P.tich.thachSanh - 1) : 0;
  }
  if (h === 'daTrach' && P.manDem > 0 && sauLung) { chiMang = true; sat *= cr(); P.manDem = 0; if (cap(4)) IK.themMuc(3); if (cap(5)) IK.bongChem(m, sat * 0.6); }
  if (P.chiMangKe && sauLung) { chiMang = true; P.chiMangKe = false; }
  if (h === 'yetKieu' && m.st_uot > 0) { sat *= 1 + (cap(3) ? 0.35 : 0.25) * cr(); if (cap(4)) IK.themMuc(1); }
  if (h === 'baTrieu' && o.khong) sat *= cr(); // Cưỡi Gió
  if (vk.khongKhi && o.khong) sat *= 1.25;
  if (sauLung && h === 'daTrach') IK.suKien('danhLung');

  const chamTruoc = m.st_cham > 0, docTruoc = m.st_doc > 0, chayTruoc = m.st_chay > 0;
  const nen = vk.id === 'nghien' || vk.id === 'anNgoc';
  const kb = vk.keo && o.keoLai ? -170 : o.kb ?? 70;
  IK.danh(m, { sat, src: 'don', dir: o.dir, kb, kbY: vk.hatLen && m.lop !== 'nang' ? -170 : 0, chiMang, xuyen, ket: o.ket, nang: o.ket && !o.nhe, choang: (vk.choang || nen) && !m.boss ? 0.7 : 0, khongKhung: o.nhe });
  if (vk.troi) IK.trangThai(m, 'troi', 0.5);
  if (vk.doc) IK.trangThai(m, 'doc', 3, 3 * IK.satCo());
  if (vk.hut && Math.random() < 0.3) IK.hoiMau(2, true);
  P.chiMangVua = chiMang;

  // đá khảm
  const da = P.da, co = (a, b) => da.includes(a) && da.includes(b), k = IK.Save.heSoVk(vk.id);
  if (da.includes('H')) { m.st_chay = Math.max(m.st_chay || 0, 2); m.chayDps = Math.max(m.chayDps || 0, 3 * k); }
  if (da.includes('T')) IK.trangThai(m, 'cham', 1.2, 0.3);
  if (da.includes('L') && Math.random() < 0.15) { IK.trangThai(m, 'choang', 0.4); IK.setDanhXuong(m.x, m.y - 4, '#ffe95a'); }
  if (da.includes('D') && Math.random() < 0.35) IK.trangThai(m, 'doc', 3, 2 * k);
  if (da.includes('huyet') && Math.random() < 0.15) IK.hoiMau(2, true);
  if (Math.random() < 0.18) {
    if (co('T', 'L')) { const q = IK.gan(m.x, m.y - m.h / 2, 90, (q) => q !== m); if (q) { IK.setNoi(m.x, m.y - m.h / 2, q.x, q.y - q.h / 2, '#a0e8ff'); IK.danh(q, { sat: sat * 0.5, src: 'moi', dir: o.dir }); } }
    else if (co('H', 'D')) { IK.noVung(m.x, m.y - m.h / 2, 36, { sat: sat * 0.5, src: 'moi' }); IK.hat('bong', m.x, m.y - m.h / 2, '#a0a060', 14, 60, 0.8); }
    else if (co('H', 'T')) { IK.trangThai(m, 'cham', 2, 0.6); IK.hat('bui', m.x, m.y - m.h / 2, '#e0e8f0', 14, 40, 1); }
    else if (co('L', 'D')) IK.trangThai(m, 'choang', 1);
  }

  // cơ chế riêng tích điểm
  P.tichT = 0;
  if (h === 'but') {
    if (o.ket && m.net > 0) {
      const n = m.net; m.net = 0;
      IK.danh(m, { sat: 8 * n * cr() * IK.satCo(), src: 'chieu', dir: o.dir, khongKhung: true, mau: '#b8a8ff', xuyen: true });
      IK.hat('muc', m.x, m.y - m.h / 2, '#4a38c0', 8 + n * 5, 150, 0.6); IK.vong(m.x, m.y - m.h / 2, '#b8a8ff', 14 + n * 7, 3);
      if (cap(5) && n >= P.diemToiDa) IK.themMuc(6);
    } else if (!o.ket) { m.net = Math.min(P.diemToiDa, (m.net || 0) + 1); m.netT = 6; }
  } else if (h === 'no' && o.laDan) {
    P.tich.no = Math.min(P.diemToiDa, P.tich.no + (Math.abs(m.x - P.x) > G.V / 2 ? 2 : 1));
  } else if (h === 'phuDong') P.tich.phuDong = Math.min(P.diemToiDa, P.tich.phuDong + 1);
  else if (h === 'chuDao') {
    P.hatDay++;
    if (P.hatDay >= (cap(3) ? 2 : 3)) { P.hatDay = 0; if (P.tich.chuDao < P.diemToiDa) { P.tich.chuDao++; IK.Am.keu(880, 0.1, 'triangle', 0.05, 1.4); if (P.tich.chuDao >= P.diemToiDa) { if (cap(4)) IK.hoiMau(6); IK.suKien('du3An'); } else if (P.tich.chuDao === 3) IK.suKien('du3An'); } }
  } else if (h === 'anTiem') {
    P.hatDay++;
    if (P.hatDay >= (cap(2) ? 3 : 4)) { P.hatDay = 0; IK.gieoHat(m.x, m.y - 2); }
  } else if (h === 'yetKieu' && cap(5)) IK.trangThai(m, 'uot', 3);

  // sự kiện cho chuỗi Mực Dẫn
  IK.suKien('trung');
  P.lien++; P.lienT = 2; if (P.lien % 5 === 0) IK.suKien('lien');
  if (o.khong) { IK.suKien('trungKhong'); if (h === 'baTrieu') IK.suKien('khong3'); }
  if (P.nhay2 === false && o.khong) IK.suKien('nhayDupDanh');
  if (chiMang) IK.suKien('chiMang');
  if (chamTruoc) IK.suKien('trungCham');
  if (docTruoc) IK.suKien('trungDoc');
  if (chayTruoc && m.hp <= 0) IK.suKien('haChay');
  if (m.boss || m.lop === 'nang') IK.suKien('gapLon');
  P.loai.add(o.khong ? 'khong' : o.ket ? 'ket' : 'thuong'); bonLoai(P);
  IK.themMuc(2);
  if (m.boss && G.run) G.run.trungTrum = true;
};
function bonLoai(P) { if (P.loai.size >= 4) { P.loai.clear(); IK.suKien('bonLoai'); } }
IK.diemKhiDau = () => { const P = G.P; if (P.hon.id === 'phuDong' && !(IK.nangHon('phuDong') >= 4 && P.tich.phuDong >= P.diemToiDa)) P.tich.phuDong = Math.max(0, P.tich.phuDong - 1); };
IK.khiDo = () => {
  const P = G.P;
  if (P.hon.id === 'thuanThien') {
    P.dacDo = true;
    if (cap(3)) IK.themMuc(5);
    if (cap(5)) IK.banNguoi({ x: P.x + P.dir * 14, y: P.y - 18, vx: P.dir * 300, vy: 0, sat: 18 * IK.satCo(), kieu: 'kiem', mau: '#ffe9a0', xuyen: 9, t: 0.6, src: 'don', xuyenTuong: false });
  }
};

// ---------- ra đòn ----------
function raDon(P) {
  const vk = P.vk, toc = IK.TOC[vk.toc], n = vk.don.length;
  let i = P.chuoi % n;
  const move = IK.MOVES[vk.don[i]];
  const dai = vk.id === 'but' ? [0.26, 0.26, 0.3, 0.36, 0.52][i] : toc.dai * (move.lau || 1) * (move.manh && i === n - 1 ? (move.phong ? 1.2 : 1.35) : 1);
  const khong = !P.dat;
  if (khong && P.hon.id === 'baTrieu') { if (P.khongDon >= (cap(2) ? 5 : 4)) return; P.khongDon++; }
  P.don = { i, t: 0, dai, move, ket: i === n - 1, trung: new Set(), ban: false, so: 0, khong };
  // Nhịp Sáo: bấm đúng lúc vòng nhịp khép
  if (P.hon.id === 'truongChi') {
    if (P.nhipCho !== 0 && Math.abs(G.t - P.nhipCho) <= (cap(2) ? 0.16 : 0.1)) {
      P.nhip++; IK.Am.keu(880 + P.nhip * 220, 0.15, 'sine', 0.06, 1.2); IK.chu(P.x, P.y - 40, 'Đúng nhịp', '#c8eaf8', 8);
      if (P.nhip >= (cap(3) ? 2 : 3)) { P.nhip = 0; songAm(P, 2); IK.suKien('dungNhip'); IK.suKien('dungNhip'); IK.suKien('dungNhip'); }
    } else P.nhip = 0;
  }
}
function songAm(P, k) {
  IK.banNguoi({ x: P.x + P.dir * 14, y: P.y - 20, vx: P.dir * 230, vy: 0, sat: 11 * k * IK.satCo() * cr(), kieu: 'songToa', mau: IK.mauHon(P.hon), t: 0.8, xuyen: 9, r: 14, xuyenTuong: cap(5), sauTrung: (m) => { if (cap(4)) IK.trangThai(m, 'choang', 0.5); } });
}

// bắn đạn theo loại vũ khí
function ban(P, don) {
  const vk = P.vk, mau = IK.mauMuc(), manh = don.ket, sat = satDon(P, don.i);
  const x = P.x + P.dir * 14, y = P.y - 19 * P.tl;
  const chung = (o) => IK.banNguoi({ x, y, vy: 0, sat, mau: mau[3], mauSang: mau[5], nang: manh, src: 'don', ket: manh, khiTrung: (m, v) => IK.Player.trung(m, { sat: v.sat, ket: v.ket, dir: Math.sign(v.vx) || P.dir, laDan: true, khong: don.khong, kb: v.kb ?? 60, nhe: v.nhe }), ...o });
  const chuThem = P.hon.id === 'no' ? (IK.nangHon('no') >= 3 ? 2 : 1) : 1;
  const no = P.hon.id === 'no' && IK.nangHon('no') >= 4 && P.tich.no >= P.diemToiDa;
  const phatNo = no ? (v) => { IK.noHieu(v.x, v.y, 30, '#ffb347', 'lua'); IK.noVung(v.x, v.y, 30, { sat: v.sat * 0.5 * cr(), src: 'moi' }); } : undefined;
  switch (vk.dan) {
    case 'ten': {
      const so = vk.soDan || 1;
      for (let k = 0; k < so; k++) IK.vfx({ dur: k * 0.07 + 0.001, het: () => { chung({ y: y + (k - (so - 1) / 2) * 3, vx: P.dir * 400, kieu: 'ten', t: 0.45, xuyen: Math.max(chuThem, manh ? 2 : 1), sauTrung: phatNo }); IK.Am.phat('cungBan'); } });
      break;
    }
    case 'tenNang': chung({ vx: P.dir * 430, kieu: 'tenNang', t: 0.5, xuyen: manh ? 6 : 3, kb: 180, sauTrung: phatNo }); IK.Am.phat('cungBan'); IK.rungMan(manh ? 2 : 1); break;
    case 'da': chung({ vx: P.dir * 300, vy: manh ? -40 : -20, g: 260, kieu: 'da', t: 1.1, nay: manh ? 3 : 2, xuyen: chuThem + (manh ? 1 : 0) }); IK.Am.phat('vung'); break;
    case 'kim': for (const v of manh ? [-30, 0, 30] : [0]) chung({ vx: P.dir * 380, vy: v, kieu: 'kim', t: 0.45, xuyen: chuThem }); IK.Am.phat('thoi'); break;
    case 'song': chung({ vx: P.dir * 250, kieu: 'song', t: 0.65, xuyen: 3 + (manh ? 3 : 0), xuyenTuong: true, r: manh ? 12 : 7 }); IK.Am.phat('saoThoi'); break;
    case 'songToa': chung({ vx: P.dir * 190, kieu: 'songToa', t: manh ? 0.8 : 0.6, xuyen: 9, r: manh ? 22 : 14, xuyenTuong: true }); IK.Am.phat('dayDan'); break;
    case 'lao': chung({ vx: P.dir * 320, vy: manh ? -170 : -130, g: 520, kieu: 'lao', t: 1.3, xuyen: manh ? 4 : 2, kb: 200 }); IK.Am.phat('vungNang'); break;
    case 'phu': chung({ vx: P.dir * 270, vy: -20, kieu: 'phu', t: 0.55, xuyen: 1, khiTrung: undefined, khiHet: (v) => { IK.noHieu(v.x, v.y, manh ? 36 : 24, mau[3], 'lua'); for (const m of IK.trongVung(v.x, v.y, manh ? 36 : 24)) IK.Player.trung(m, { sat: v.sat, ket: manh, dir: P.dir, laDan: true, khong: don.khong }); }, sauTrung: (m, v) => { v.t = 0; v.khiHet(v); v.khiHet = null; } }); IK.Am.phat('vung'); break;
    case 'non': chung({ vx: P.dir * 330, kieu: 'non', t: 1.3, ve: manh ? 0.34 : 0.25, xuyen: 9, r: manh ? 14 : 9, xuyenTuong: true }); IK.Am.phat('vung'); break;
    case 'gio': for (const goc of manh ? [-0.2, 0, 0.2] : [0]) chung({ vx: Math.cos(goc) * 290 * P.dir, vy: Math.sin(goc) * 290, kieu: 'gio', t: 0.55, xuyen: 2, r: 9 }); IK.Am.phat('vung'); if (P.dat) IK.bui(P.x - P.dir * 3, P.y, manh ? 8 : 4, P.dir > 0 ? Math.PI : 0); break;
    case 'lua': for (let k = 0; k < (manh ? 4 : 2); k++) chung({ vx: P.dir * (140 + k * 20), vy: -90 + k * 50, kieu: 'lua', t: 1.3, xuyen: 1, duoi: 6, sat: sat / (manh ? 2.2 : 1.6) }); IK.Am.phat('H'); break;
    case 'vong': {
      const r = manh ? 74 : 52;
      IK.vong(P.x, P.y - 16, mau[3], r, 6, 0.4); IK.vong(P.x, P.y - 16, mau[5], r * 0.7, 3, 0.3); IK.Am.phat('chuong'); IK.rungMan(manh ? 3 : 1);
      for (const m of IK.trongVung(P.x, P.y - 16, r)) IK.Player.trung(m, { sat, ket: manh, dir: Math.sign(m.x - P.x) || 1, laDan: true, khong: don.khong, kb: 160 });
      for (const q of G.vat) if (q.hp > 0 && Math.abs(q.x - P.x) < r && Math.abs(q.y - P.y) < r) q.pha(q, sat);
      IK.chemDan(P.x - r, P.y - 16 - r, P.x + r, P.y - 16 + r);
      break;
    }
    case 'an': {
      const m = IK.gan(P.x + P.dir * 60, P.y - 16, 90), ax = m ? m.x : P.x + P.dir * 56, ay = IK.sanDuoi(ax, (m ? m.y : P.y) - 3) ?? P.y, r = manh ? 40 : 28;
      IK.vfx({ dur: 0.45, ve(g, a) { const roi = Math.min(1, a.t / 0.13), yy = ay - 14 - (1 - roi) * 70, k = a.t < 0.13 ? 1 : 1 - (a.t - 0.13) / 0.32, s = manh ? 1.5 : 1; g.globalAlpha = k; g.fillStyle = '#0b0816'; g.fillRect(ax - 13 * s, yy - 14 * s, 26 * s, 28 * s); g.fillStyle = mau[2]; g.fillRect(ax - 12 * s, yy - 6 * s, 24 * s, 19 * s); g.fillStyle = mau[4]; g.fillRect(ax - 7 * s, yy - 13 * s, 14 * s, 8 * s); g.fillStyle = '#e8403a'; g.fillRect(ax - 9 * s, yy + 7 * s, 18 * s, 4 * s); g.globalAlpha = 1; } , up(dt, a) { if (!a.roi && a.t >= 0.13) { a.roi = true; IK.rungMan(manh ? 3 : 2); IK.Am.phat('trong'); IK.bui(ax, ay, 14); IK.vong(ax, ay - 4, mau[3], r * 1.3, 4); for (const q of IK.trongVung(ax, ay - 14, r)) IK.Player.trung(q, { sat, ket: manh, dir: Math.sign(q.x - P.x) || 1, laDan: true, khong: don.khong }); for (const q of G.vat) if (q.hp > 0 && Math.abs(q.x - ax) < r) q.pha(q, sat); } } });
      break;
    }
  }
}

// vùng đánh của đòn cận chiến
function quet(P, don, ti) {
  const m = don.move, vk = P.vk;
  let tam = vk.tam * m.r + (don.ket && P.hon.id === 'but' && cap(2) ? 12 : 0) + (P.hon.id === 'phuDong' ? P.tich.phuDong * 1.6 : 0);
  const sau = m.sau || vk.sau;
  const cao = don.ket || vk.rong ? 40 : 32, duoi = P.dat ? (vk.rong ? 40 : 34) : 52;
  const cx = P.x, cy = P.y - 16 * P.tl;
  const sat = satDon(P, don.i);
  const x0 = P.dir > 0 ? cx - (sau ? tam : 12) : cx - tam - 8, x1 = P.dir > 0 ? cx + tam + 8 : cx + (sau ? tam : 12);
  for (const q of G.mobs) {
    if (q.hp <= 0 || don.trung.has(q) || q.anNup) continue;
    if (q.x + q.w / 2 < x0 || q.x - q.w / 2 > x1 || q.y < cy - cao || q.y - q.h > cy + duoi) continue;
    if (IK.dac((cx + q.x) / 2, cy) && !q.boss) continue;
    don.trung.add(q);
    const d = m === IK.MOVES.haiPhia || sau ? Math.sign(q.x - P.x) || P.dir : P.dir;
    IK.Player.trung(q, { sat, ket: don.ket, dir: d, khong: don.khong, kb: m.day, keoLai: m === IK.MOVES.keo });
  }
  if (don.trung.size >= 3 && !don.ba) { don.ba = true; IK.suKien('trung3'); }
  for (const q of G.vat) if (q.hp > 0 && !don.trung.has(q) && q.x > x0 - q.w / 2 && q.x < x1 + q.w / 2 && Math.abs(q.y - q.h / 2 - cy) < cao + q.h / 2) { don.trung.add(q); q.pha(q, sat, P.dir); }
  IK.chemDan(x0, cy - cao, x1, cy + duoi);
}

// ---------- tuyệt chiêu ----------
IK.Player.chieu = (i) => {
  const P = G.P;
  if (P.hp <= 0 || G.chon || P.bat > 0 || P.treo || P.len || P.anNup > 0 || P.chieuDang) return false;
  const id = P.hon.chieu[i], sk = IK.SKILL[id], cho = P.hoi[P.hon.id][i];
  const gia = i ? 35 : 20;
  if (cho > 0) return false;
  if (!P.chieuFree && P.muc < gia) { IK.thieuMuc = G.t; IK.Am.phat('sai'); return false; }
  if (sk.duoc && !sk.duoc(P)) { IK.Am.phat('sai'); return false; }
  if (P.chieuFree) P.chieuFree = 0; else P.muc -= gia;
  const bac = IK.Save.honCua(P.hon.id)[i ? 'c2' : 'c1'];
  P.hoi[P.hon.id][i] = (i ? 12 : 6) * (1 - IK.buffV('machChieu') / 100) * (bac >= 2 ? 0.8 : 1);
  P.don = null; P.leo = false; P.chuoi = 0;
  const giu = IK.G.giu;
  if (giu.trai !== giu.phai) P.dir = giu.phai ? 1 : -1;
  const s = { id, i, t: 0, dur: sk.dur, k: IK.satCo() * (bac >= 1 ? 1.3 : 1) * (IK.heChieu?.(P) || 1), dang: sk.dang, mau: IK.mauMuc() };
  P.chieuDang = s;
  sk.bat?.(P, s);
  IK.Am.phat('c_' + id);
  IK.CC.mo(P, sk.ten, i);
  if (!G.cc) IK.chu(P.x, P.y - 48, sk.ten, IK.mauHon(P.hon), 11);
  IK.vong(P.x, P.y - 16, IK.mauHon(P.hon), 24, 2, 0.2);
  IK.suKien('chieu'); IK.suKien(i ? 'chieu2' : 'chieu1');
  if (G.t - P.chieuTruoc < 4 && P.chieuSo !== i) IK.suKien('haiChieu');
  P.chieuTruoc = G.t; P.chieuSo = i;
  P.loai.add('chieu'); bonLoai(P);
  IK.Game?.nhacHD('chieu');
  return true;
};

// ---------- va chạm ----------
const than = (x, y, cao = 28) => { const P = G.P; if (P.ne > 0 && P.tl > 0 && IK.trongKhe(x, y)) cao = 14; return [1, cao / 2, cao - 1].some((h) => IK.dac(x - 6, y - h * P.tl) || IK.dac(x + 6, y - h * P.tl)); };
IK.than = than;
const coXich = (x, y) => {
  const M = G.M;
  for (const dx of [0, -8, 8]) { const tx = Math.floor((x + dx) / O), ty = Math.floor(y / O); if (tx >= 0 && ty >= 0 && tx < M.cot && ty < M.hang && M.xich[ty * M.cot + tx]) return tx * O + 8; }
  return null;
};
// dời người theo trục ngang, có chặn tường
IK.Player.doiX = (dx) => {
  const P = G.P, d = Math.sign(dx);
  if (!than(P.x + dx, P.y)) { P.x += dx; return true; }
  let n = Math.ceil(Math.abs(dx));
  while (n-- > 0 && !than(P.x + d, P.y)) P.x += d;
  if (P.ne <= 0 && P.tl > 0 && IK.trongKhe(P.x + dx + d, P.y) && !(G.t - P.nhacKhe < 3)) { P.nhacKhe = G.t; IK.chu(P.x, P.y - 42, 'Bấm né để lăn qua', '#ffe9c0', 9); }
  return false;
};

function dapTuong(P, d) {
  P.vy = -300; P.vx = -d * 165; P.dir = -d; P.khoa = 0.17; P.bamT = 0; P.nhay2 = true; P.dat = false;
  IK.bui(P.x + d * 6, P.y - 10, 7, d > 0 ? Math.PI : 0); IK.Am.phat('nhay');
}
function timMep(P, d) {
  if (P.tl < 0) return;
  const tx = Math.floor((P.x + d * 9) / O), mat = d > 0 ? tx * O : (tx + 1) * O, x = mat - d * 6.5;
  if (Math.abs(P.x - x) > 5) return;
  for (let ty = Math.ceil((P.y - 38) / O); ty * O <= P.y - 18; ty++) {
    const top = ty * O, mx = tx * O + 8;
    if (!IK.dac(mx, top + 2) || IK.dac(mx, top - 2) || IK.dac(mx, top - 18) || IK.dac(P.x, top - 2) || than(x, top + 28)) continue;
    P.treo = { d, mat, top }; P.treoT = 0; P.x = x; P.y = top + 28; P.vx = P.vy = 0; P.dir = d; P.nhay2 = true; P.truot = 0; P.don = null;
    IK.bui(mat, top, 5); IK.Am.phat('bamDay');
    return;
  }
}
function treoMep(P, dt, di) {
  const bam = G.bam, giu = G.giu;
  if (P.len) {
    const L = P.len;
    L.t += dt;
    const k = Math.min(1, L.t / 0.28);
    P.y = L.y0 + (L.y1 - L.y0) * Math.min(1, k / 0.65);
    P.x = L.x0 + (L.x1 - L.x0) * Math.max(0, (k - 0.55) / 0.45);
    if (k >= 1) { P.len = null; P.dat = true; IK.bui(P.x, P.y, 6); }
    return true;
  }
  const T = P.treo;
  if (!T) return false;
  P.treoT += dt; P.vx = P.vy = 0; P.dat = false; P.chay = 0;
  if (bam.nhay > 0 && di === -T.d) { bam.nhay = 0; P.treo = null; P.nhaMep = 0.25; dapTuong(P, T.d); return true; }
  if (bam.nhay > 0 || (giu.len && P.treoT > 0.12) || (di === T.d && P.treoT > 0.28)) {
    bam.nhay = 0; P.treo = null; P.nhaMep = 0.3;
    const x1 = T.mat + T.d * 8;
    if (!than(x1, T.top)) P.len = { t: 0, x0: P.x, y0: P.y, x1, y1: T.top };
    else P.vy = -300;
    return true;
  }
  if (giu.xuong) { P.treo = null; P.nhaMep = 0.3; P.nhaDay = 0.2; return false; }
  return true;
}

// đòn đã chạm xong thì cho đòn kế cắt vào, không chờ thu tay; đòn kết giữ nguyên độ nặng
function noiDuoc(P) {
  const d = P.don, m = d.move;
  if (d.ket || P.hon.id === 'truongChi' || (P.hon.id === 'baTrieu' && d.khong && P.khongDon === 4)) return false;
  return d.t / d.dai >= Math.min(0.92, m.ban ? m.tu + 0.2 : m.den + 0.06);
}
function neDuoc(P) {
  if (P.neCho > 0 || P.bat > 0) return false;
  if (!P.dat && !P.leo && P.neKhong >= (P.hon.id === 'baTrieu' && cap(3) ? 2 : 1)) return false;
  return true;
}

// ---------- cập nhật mỗi khung ----------
IK.Player.buoc = (dt) => {
  const P = G.P, giu = G.giu, bam = G.bam;
  for (const k of ['ne', 'neCho', 'dau', 'bat', 'cho', 'roi', 'dap', 'tha', 'khoa', 'nhaDay', 'nhaMep', 'bamT', 'quayT', 'doiHoi', 'neDepCho', 'doDay', 'doVe', 'manDem', 'anNup', 'batTu', 'khienT', 'chamT']) P[k] -= dt;
  for (const h in P.hoi) { P.hoi[h][0] -= dt; P.hoi[h][1] -= dt; }
  if (P.khienT <= 0) P.khien = 0;
  P.cuaSoDo = P.hon.id === 'thuanThien' && cap(2) ? 0.2 : 0.15;
  P.tichT += dt;
  if (P.tichT > (cap(2) ? 3 : 2) && P.hon.id === 'phuDong') P.tich.phuDong = 0;
  P.lienT -= dt; if (P.lienT <= 0) P.lien = 0;
  P.tre += (P.hp - P.tre) * Math.min(1, dt * 3);
  if (P.hp <= 0) { P.chet += dt; P.vx *= 0.9; vatLy(P, dt, 0); return; }
  if (P.doc > 0) { P.docT += dt; if (P.docT >= 1) { P.docT -= 1; P.doc -= 1; IK.dau({ sat: 3, loai: 'doc' }); IK.hat('bong', P.x, P.y - 20, '#c080f0', 5, 20, 0.6); IK.suKien('biDoc'); } }
  if (P.hoiDan > 0) { const t = Math.min(dt, P.hoiDan); P.hoiDan -= t; P.hoiDanTich = (P.hoiDanTich || 0) + P.hoiDanV * t; if (P.hoiDanTich >= 1) { const v = Math.floor(P.hoiDanTich); P.hoiDanTich -= v; P.hp = Math.min(P.toiDa, P.hp + v); IK.hat('sao', P.x, P.y - 18, '#9dffb0', 2, 20, 0.5); } }
  if (P.hp < P.toiDa * 0.5 && !P.duoiNua) { P.duoiNua = true; IK.suKien('nuaMau'); } else if (P.hp >= P.toiDa * 0.5) P.duoiNua = false;
  if (P.hp < P.toiDa * 0.3 && !P.duoi30) { P.duoi30 = true; IK.suKien('duoi30'); } else if (P.hp >= P.toiDa * 0.3) P.duoi30 = false;

  const bac = IK.bacMuc();
  if (bac !== P.bacCu) { P.bacCu = bac; const c = IK.mauMuc()[4]; IK.chu(P.x, P.y - 52, `Mực bậc ${bac + 1}`, c, 11); IK.vong(P.x, P.y - 16, c, 34, 3); }
  if (P.cho <= 0 && !P.don) P.chuoi = 0;
  const di = G.xong ? 0 : (giu.phai ? 1 : 0) - (giu.trai ? 1 : 0);
  const doc = (giu.xuong ? 1 : 0) - (giu.len ? 1 : 0);
  if (treoMep(P, dt, di)) return;

  // chiêu đang tung
  const cd = P.chieuDang;
  if (cd) {
    const sk = IK.SKILL[cd.id], truoc = cd.t;
    cd.t += dt;
    sk.buoc?.(P, cd, dt, truoc);
    if (cd.t >= cd.dur && P.chieuDang === cd) { P.chieuDang = null; sk.xong?.(P, cd); }
  }
  const sk = P.chieuDang ? IK.SKILL[P.chieuDang.id] : null;

  // bám dây: tự bám khi chạm lúc đang rơi, hoặc bấm lên xuống
  if (P.tl > 0 && !P.leo && !P.giang && !sk && P.nhaDay <= 0 && P.bat <= 0 && !P.don && P.ne <= 0 && (doc || (!P.dat && P.vy > -150 && (!di || P.vy > 0)))) {
    const x = doc > 0 ? coXich(P.x, P.y + 2) ?? (P.dat ? null : coXich(P.x, P.y - 14)) : coXich(P.x, P.y - 14);
    if (x !== null && !than(x, P.y)) { P.leo = true; P.x = x; P.vx = P.vy = 0; P.neKhong = 0; IK.bui(x, P.y - 24, 3); IK.Am.phat('bamDay'); }
  }
  if (P.leo && di && !doc && IK.dungDuoc(P.x, P.y + 1)) P.leo = false;

  // đang ở trong khe thấp: lăn tiếp cho tới khi ra ngoài, không nhảy hay đánh được
  P.chui = P.tl > 0 && P.hp > 0 && IK.trongKhe(P.x, P.y);
  if (P.chui) { P.ne = Math.max(P.ne, 0.1); P.don = null; P.chieuDang = null; P.leo = false; bam.nhay = 0; }

  // né
  if (bam.ne > 0 && neDuoc(P)) {
    bam.ne = 0; P.ne = 0.3; P.neCho = 0.3 + 0.35 * (1 - IK.buffV('chanNhanh') / 100); P.don = null; P.leo = false; P.chieuDang = null;
    if (!P.dat) P.neKhong++;
    P.cho = 0.75;
    if (di) P.dir = di;
    IK.bui(P.x, P.y, 8, P.dir > 0 ? Math.PI : 0); IK.Am.phat('ne');
    if (P.hon.id === 'daTrach') P.manDem = (cap(3) ? 2.5 : 1.5) + 0.3;
    IK.suKien('ne');
    IK.Game?.nhacHD('ne');
  }
  // đánh
  P.giuDanhT = giu.danh ? (P.giuDanhT || 0) + dt : 0;
  // giữ đủ lâu mới tính là giữ, để một cú chạm không ra hai đòn
  const muonDanh = bam.danh > 0 || (P.giuDanhT > 0.22 && P.hon.id !== 'truongChi');
  if (muonDanh && (!P.don || noiDuoc(P)) && P.ne <= 0 && P.bat <= 0 && !sk) {
    if (P.don) { P.chuoi = P.don.i + 1; P.don = null; P.cho = 0.45; }
    bam.danh = 0; P.leo = false;
    if (di) P.dir = di;
    if (P.vk.id === 'nghien' && !P.dat) { P.giang = true; P.vy = 380; P.vx = 0; P.chuoi = 0; }
    else if (!IK.danhThe?.(P)) raDon(P);
  }
  IK.tuLuc?.(P, dt);
  if (bam.danh > 0 && P.ne > 0 && P.vk.the?.ne && !P.don && !sk) {
    bam.danh = 0; if (IK.raThe(P, 'ne')) P.ne = 0;
  }
  // nhảy
  if (bam.nhay > 0 && P.bat <= 0) {
    const tuDat = P.dat || P.roi > 0 || P.leo;
    if (P.dat && doc > 0 && P.tl > 0 && IK.oTai(P.x, P.y + 1) === 2) { bam.nhay = 0; P.tha = 0.22; P.dat = false; }
    else if (!tuDat && P.bamT > 0) { bam.nhay = 0; dapTuong(P, P.bamD); }
    else if (tuDat || P.nhay2) {
      if (P.leo) { P.nhaDay = 0.25; if (di) { P.vx = di * 160; P.dir = di; P.khoa = 0.2; } }
      bam.nhay = 0; P.ne = 0; P.leo = false; P.chieuDang = null;
      if (!tuDat) { P.nhay2 = false; P.lonT = G.t; IK.vong(P.x, P.y, '#d8e0ff', 16, 2); }
      P.vy = tuDat ? -318 : -285; P.dat = false; P.roi = 0;
      if (G.run.mech?.nuocSau && G.run.mech.trongNuoc) P.vy = -250;
      IK.bui(P.x, P.y, 7); IK.Am.phat(tuDat ? 'nhay' : 'nhay2');
      IK.Game?.nhacHD('nhay');
    }
  }
  if (!giu.nhay && P.vy < -120 && P.bat <= 0 && !(P.bayT > G.t)) P.vy = -120;
  if (P.dat && doc > 0 && P.tl > 0 && IK.oTai(P.x, P.y + 1) === 2 && !P.leo) { P.tha = 0.22; P.dat = false; }

  const chamNuoc = G.run.mech?.trongNuoc ? 0.55 : 1;
  const nhanh = (P.hon.id === 'daTrach' && cap(2) && P.manDem > 0 ? 1.25 : 1) * chamNuoc * (P.tich.phuDong >= 5 ? 0.95 : 1) * (P.chamT > 0 ? 0.5 : 1);
  if (P.leo) { P.vx = 0; P.vy = doc > 0 ? 200 : doc * 118; P.nhay2 = true; }
  else if (P.ne > 0) {
    P.vx = P.dir * 250 * (chamNuoc < 1 ? 0.75 : 1); P.vy = 0;
    for (const v of G.vat) if (v.neVo && v.hp > 0 && Math.abs(v.x - P.x) < v.w / 2 + 9 && P.y > v.y - v.h - 4 && P.y - 24 < v.y) v.pha(v, 999); // né xuyên cửa, vại là vỡ
  }
  else if (P.bat > 0) { /* đang bị hất */ }
  else if (P.giang) { P.vx = 0; P.vy = Math.max(P.vy, 380); }
  else if (sk?.khoa) { if (sk.van !== undefined) P.vx = sk.van * P.dir; else P.vx = di * 50 * nhanh; }
  else if (P.don && !(P.donLui > G.t)) {
    const d = P.don, m = d.move, ti = d.t / d.dai;
    const luot = ti < m.den ? m.luot[ti < m.tu ? 0 : 1] : 0;
    if (m.ban) { const v = P.hon.id === 'no' && cap(5) ? 132 : 105; P.vx = di * v * nhanh; if (di && ti < m.tu) P.dir = di; }
    else if (P.dat) { P.vx = di === P.dir ? di * Math.max(luot, 95 * nhanh) : di ? di * 70 * nhanh : P.dir * luot; }
    else P.vx = P.hon.id === 'baTrieu' ? (di ? di * 132 : P.vx * 0.98) : di * 95 + (luot > 100 ? P.dir * luot * 0.5 : 0);
    if (!P.dat && ti < m.den && P.vy > 0) P.vy *= Math.pow(P.hon.id === 'baTrieu' ? 0.0001 : 0.002, dt);
  } else if (P.khoa <= 0) {
    const dich = di * 132 * nhanh, gia = (di ? (Math.sign(P.vx) === -di ? 2200 : 1100) : 1400) * dt;
    P.vx += Math.max(-gia, Math.min(gia, dich - P.vx));
    if (di) { if (di !== P.dir && P.dat) { P.quayT = 0.09; IK.bui(P.x, P.y, 4, di > 0 ? Math.PI : 0); } P.dir = di; }
  }
  P.phanh = P.dat && !P.don && P.ne <= 0 && (P.quayT > 0 || (Math.abs(P.vx) > 45 && di !== Math.sign(P.vx)));

  if (P.don) {
    const d = P.don, m = d.move;
    d.t += dt;
    const ti = d.t / d.dai;
    if (!d.raTieng && ti >= m.tu) {
      d.raTieng = true;
      IK.Am.phat(m.am || 'vk_' + P.vk.cam, !!(m.manh || m.day > 150), P.don?.i || 0);
      if (m.phong) { d.sat = satDon(P, d.i); m.ra?.(P, d); } else if (m.ban) ban(P, d);
      if (m.dat && P.dat) { const x = P.x + P.dir * 34; IK.vfx({ dur: 0.02, het: () => { for (const q of IK.trongVung(x, P.y - 10, d.ket ? 56 : 40)) if (!d.trung.has(q)) { d.trung.add(q); IK.Player.trung(q, { sat: satDon(P, d.i) * 0.6, ket: d.ket, dir: P.dir }); } } }); IK.bui(x, P.y, 16); IK.vong(x, P.y - 3, IK.mauMuc()[3], d.ket ? 46 : 34, 3); IK.rungMan(d.ket ? 3 : 2); IK.Am.phat('trong'); IK.World_vetMuc(x, P.y); IK.World_vetMuc(x + 8, P.y); }
      else if (d.ket && !m.ban && P.dat) { const x = P.x + P.dir * 30; IK.bui(x, P.y, 10); IK.hat('lua', x, P.y - 4, IK.mauMuc()[3], 14, 90, 0.7, -Math.PI / 2, 2.2); IK.rungMan(2); }
      if (!m.ban && !m.phong && !m.netRieng && IK.hieuUng() && window.HieuUng && P.vk.he !== 'xa' && (m.vet === 'dam' || d.ket)) window.HieuUng.them(m.vet === 'dam' ? 'dam' : d.ket && (m.manh || m.day > 150) ? 'bo' : 'chem', P.x, P.y, P.dir, undefined, P, IK.mauMuc());
    }
    if (ti >= m.tu && ti <= m.den + 0.04) { if (m.hinh && m.phong) { d.sat ??= satDon(P, d.i); IK.phongQuet(P, d, ti); } else if (!m.ban && !m.phong) quet(P, d, ti); }
    if (ti >= 1) {
      P.chuoi = d.ket ? 0 : d.i + 1; P.don = null; P.cho = 0.45;
      if (P.hon.id === 'truongChi') P.nhipCho = G.t;
      if (P.hon.id === 'baTrieu' && cap(4) && d.khong && P.khongDon === 4) { P.giang = true; P.vy = 380; }
    }
  }
  vatLy(P, dt, di);

  if (!di && !doc && P.dat && !P.don && !P.chieuDang && Math.abs(P.vx) < 5) { P.dungYen += dt; P.nghi += dt; } else { P.dungYen = 0; P.nghi = 0; }
  if (P.dungYen >= 1 && !P.da1) { P.da1 = true; IK.suKien('dung1s'); if (P.lien >= 3) IK.suKien('dungSauDon'); }
  if (P.dungYen >= 2 && !P.da2) { P.da2 = true; IK.suKien('dung2s'); }
  if (P.dungYen === 0) P.da1 = P.da2 = false;
  if (P.dat && Math.abs(P.vx) > 80) { P.chayLien += dt; if (P.chayLien >= 3) { P.chayLien = 0; IK.suKien('chay3s'); } } else if (!di) P.chayLien = 0;
};

function vatLy(P, dt, di) {
  const giu = G.giu, mech = G.run.mech || {};
  const vyTruoc = P.vy, dang = P.dat;
  if (P.ne <= 0 && !P.leo) P.vy = Math.min(mech.trongNuoc ? 150 : 420, P.vy + 900 * dt * (mech.trongNuoc ? 0.55 : 1));
  P.truot = 0;
  if (P.hp > 0 && di && P.vy > 0 && !dang && !P.leo && !P.giang && !P.don && !P.chieuDang && P.ne <= 0 && P.bat <= 0 && P.khoa <= 0 && P.tl > 0 && IK.dac(P.x + di * 8, P.y - 8) && IK.dac(P.x + di * 8, P.y - 22)) {
    P.truot = P.bamD = di; P.dir = di; P.bamT = 0.12; P.vy = Math.min(P.vy, 55);
    if (Math.random() < dt * 22) IK.hat('manh', P.x + di * 6, P.y - 30, '#a89880', 1, 16, 0.4);
  }
  const gio = P.ne <= 0 && !P.leo ? (mech.gio || 0) * (P.dat ? 0.35 : 1) : 0;
  const dx = (P.vx + gio + (mech.keo || 0)) * dt;
  if (dx && !IK.Player.doiX(dx)) { P.vx = 0; if (P.chui) P.dir = -P.dir; } // đụng tường trong khe thì lăn ngược ra
  if (P.hp > 0 && di && !dang && !P.leo && !P.giang && !P.don && !P.chieuDang && P.ne <= 0 && P.bat <= 0 && P.nhaMep <= 0 && P.vy >= -60) timMep(P, di);
  if (P.anNup > 0) return;
  const truoc = P.y, tl = P.tl;
  P.y += P.vy * dt * tl;
  P.dat = false;
  if (P.vy < 0) {
    const dinh = P.y - 28 * tl;
    if (IK.dac(P.x - 5, dinh) || IK.dac(P.x + 5, dinh)) { P.y = tl > 0 ? (Math.floor(dinh / O) + 1) * O + 28 : Math.floor(dinh / O) * O - 28; P.vy = 0; }
    if (P.leo && coXich(P.x, P.y - 2) === null) { P.y = Math.ceil((P.y - 1) / O) * O; P.vy = 0; P.leo = false; P.dat = true; }
  } else if (tl > 0) {
    const t = Math.floor(P.y / O) * O;
    if (truoc <= t + 0.5) for (const d of [-5, 5]) {
      const v = IK.oTai(P.x + d, P.y);
      if (v === 1 || (v === 2 && P.tha <= 0 && !P.leo)) { P.y = t; P.vy = 0; P.dat = true; P.leo = false; }
    }
    // lỡ lún nhẹ vào mặt sàn (chiêu dịch chuyển) thì nhấc lên, không để rơi tiếp rồi kẹt hẳn trong đất
    if (!P.dat && !P.leo && P.y - t < 12 && !than(P.x, t) && [-5, 5].some((d) => IK.oTai(P.x + d, P.y) === 1 && IK.oTai(P.x + d, t - 1) !== 1)) { P.y = t; P.vy = 0; P.dat = true; }
    if (P.leo && coXich(P.x, P.y - 2) === null && coXich(P.x, P.y - 20) === null) P.leo = false;
  } else if (IK.dac(P.x - 5, P.y - 0.5) || IK.dac(P.x + 5, P.y - 0.5)) { P.y = (Math.floor((P.y - 0.5) / O) + 1) * O; P.vy = 0; P.dat = true; }
  if (P.dat) { P.nhay2 = true; P.khongDon = 0; P.neKhong = 0; if (IK.oTai(P.x - 7, P.y + tl) === 1 || IK.oTai(P.x + 7, P.y + tl) === 1) { if (Math.abs(P.vx) < 200) P.anToan = { x: P.x, y: P.y }; } }
  if (P.giang && (P.dat || P.leo)) { if (P.dat) giangXuong(P); P.giang = false; }
  if (P.dat && !dang && vyTruoc > 200) {
    P.dap = vyTruoc > 390 ? 0.2 : 0.14; IK.bui(P.x, P.y, vyTruoc > 390 ? 18 : 10); IK.Am.phat('dap'); if (vyTruoc > 390) IK.rungMan(2);
    if (vyTruoc > 390) IK.suKien('roiCao');
    const q = IK.gan(P.x, P.y - 8, 24);
    if (q) { IK.suKien('dapDich'); IK.danh(q, { sat: 8 * IK.satCo(), src: 'moi', kb: 120, dir: Math.sign(q.x - P.x) || 1 }); }
  }
  if (dang && !P.dat && P.vy >= 0 && P.tha <= 0) P.roi = 0.1;
  if (P.dat && Math.abs(P.vx) > 20 && P.ne <= 0) {
    P.chay += dt * 12;
    const nhip = Math.floor(P.chay / Math.PI);
    if (nhip !== P.buoc) { P.buoc = nhip; IK.bui(P.x - P.dir * 4, P.y, 2, P.dir > 0 ? Math.PI : 0); IK.Am.phat(mech.trongNuoc ? 'chanNuoc' : ({ rung: 'chanCo', deo: 'chanDa', hang: 'chanDa', thanh: 'chanDa', dam: 'chanNuoc', song: 'chanGo', naiHa: 'chanGo', lang: 'chanCo' }[G.M.ai.canh] || 'chanDat')); }
  }
  if (P.leo && P.vy) P.chay += dt * 9;
  if (P.hp > 0 && IK.oTai(P.x, P.y - 3 * tl) === 3 && P.dau <= 0) { const ne = P.ne; P.ne = 0; if (IK.dau({ sat: 10, loai: 'moi', tuX: P.x + P.dir })) { P.vy = -300; P.nhay2 = true; } else P.ne = ne; }
  if (P.hp > 0 && (P.y > G.M.cao + 30 || P.y < -40) && P.anToan) { IK.dau({ sat: 10, loai: 'moi' }); P.x = P.anToan.x; P.y = P.anToan.y; P.vx = P.vy = 0; }
}
function giangXuong(P) { // Nghiên Đá bổ từ trên không
  const sat = IK.HE.can.goc * 1.6 * 2.2 * IK.satCo();
  if (IK.hieuUng() && window.HieuUng) window.HieuUng.them('bua', P.x, P.y, P.dir, undefined, null, ['#0c0806', ...IK.mauMuc()]);
  IK.vong(P.x, P.y - 3, IK.mauMuc()[3], 58, 3);
  for (const q of IK.trongVung(P.x, P.y - 12, 64)) IK.Player.trung(q, { sat, ket: true, dir: Math.sign(q.x - P.x) || 1, khong: true });
  IK.rungMan(5); IK.bui(P.x, P.y, 24); IK.World_vetMuc(P.x, P.y); IK.Am.phat('trong'); P.cho = 0.3;
}

// ---------- vẽ ----------
function trangThai(P) {
  if (P.hp <= 0) return 'chet';
  if (G.t - (P.dayT ?? -9) < 0.45) return 'dungDay';
  if (P.len) return 'leomep';
  if (P.treo) return 'treo';
  if (P.ne > 0) return 'ne';
  if (P.chieuDang && IK.SKILL[P.chieuDang.id].dang) return 'chieu';
  if (P.don || P.giang) return 'danh';
  if (P.doVe > 0) return 'do';
  if (P.bat > 0) return 'dau';
  if (P.leo) return 'leo';
  if (P.truot) return 'truot';
  if (!P.dat) return P.vy < -60 ? 'nhay' : P.vy < 60 ? 'dinh' : 'roi';
  if (G.ngoi) return 'ngoi';
  if (P.phanh) return 'quay';
  if (Math.abs(P.vx) > 20) return 'chay';
  if (P.dap > 0) return 'dap';
  return P.nghi > 5 ? 'nghi' : 'dung';
}
IK.Player.bong = [];
IK.Player.ve = (g) => {
  const P = G.P, t = G.t;
  if (P.anNup > 0) return;
  const st = trangThai(P);
  const s = { hon: P.hon, vk: P.vk, st, gio: t, chay: P.chay, di: Math.abs(P.vx) > 25, dat: P.dat, dap: Math.max(0, P.dap), trang: P.dau > 0.66, len: P.len ? Math.min(1, P.len.t / 0.28) : 0, sangLuoi: P.da.length ? IK.DA[P.da[Math.floor(t * 4) % P.da.length]].mau : null };
  if (P.don) { s.move = P.don.move; s.ti = kep(P.don.t / P.don.dai, 0, 1); }
  else if (P.giang) { s.move = IK.MOVES.boCao; s.ti = IK.MOVES.boCao.den; }
  if (st === 'chieu') { s.dang = IK.SKILL[P.chieuDang.id].dang; s.ti = P.chieuDang.t / P.chieuDang.dur; }
  if (st === 'chet') s.ti = P.chet / 0.6;
  else if (st === 'dungDay') s.ti = (t - P.dayT) / 0.45;
  else if (st === 'do') s.ti = 1 - P.doVe / 0.18;
  else if (st === 'dau') s.ti = 1 - Math.min(1, P.bat / 0.22);
  const san = IK.sanDuoi(P.x, P.y);
  if (san !== null && P.tl > 0) { g.fillStyle = 'rgba(2,1,8,.5)'; g.beginPath(); g.ellipse(P.x, san + 1.5, Math.max(4, 11 - (san - P.y) / 10), 2.4, 0, 0, 7); g.fill(); }
  IK.quang(g, P.x, P.y - 18 * P.tl, 44, IK.rgb(P.hon.mau), 0.2);
  if (st === 'chet' && P.chet > 0.6) { if (P.chet < 1.3 && Math.random() < 0.6) IK.hat('muc', P.x, P.y - 8, '#0a0618', 2, 60, 0.6); g.globalAlpha = Math.max(0, 1 - (P.chet - 0.6) * 1.6); }
  const hinh = IK.Hero.nguoi(s);
  P.hinhCuoi = hinh; P.sHinh = s;
  let nhac = 0;
  if (P.don && P.don.move.bat && P.dat) nhac = Math.sin(Math.min(1, P.don.t / P.don.dai / P.don.move.tu) * Math.PI) * P.don.move.bat;
  const to = (P.hon.skin.to || 1) * (P.hon.id === 'phuDong' ? 1 + 0.04 * P.tich.phuDong : 1);
  let xoay = 0, ngang = P.dir;
  if (P.don && P.don.move.xoay) { const ti = P.don.t / P.don.dai; if (ti < P.don.move.den) { const c = Math.cos(ti * Math.PI * 2 * P.don.move.xoay * 1.5); ngang = P.dir * (c < 0 ? -1 : 1) * Math.max(0.35, Math.abs(c)); } }
  if (!P.dat && !P.nhay2 && P.lonT && G.t - P.lonT < 0.3 && !P.don && !P.leo) xoay = (G.t - P.lonT) / 0.3 * Math.PI * 2;
  if (P.chieuDang?.dang === 'xoay') { const c = Math.cos(P.chieuDang.t * 30); ngang = P.dir * (c < 0 ? -1 : 1) * Math.max(0.3, Math.abs(c)); }
  const lat = P.tl < 0 ? -1 : 1;
  const bong = IK.Player.bong;
  if (P.ne > 0 && (!bong.length || t - bong[bong.length - 1].t > 0.06)) bong.push({ x: P.x, y: P.y, dir: P.dir, t });
  while (bong.length && (t - bong[0].t > 0.2 || bong.length > 3)) bong.shift();
  const thap = (x, y, ve) => { if (!IK.trongKhe(x, y, 12)) return ve(); g.save(); g.translate(x, y); g.scale(1, 0.6); g.translate(-x, -y); ve(); g.restore(); }; // trong khe thì người bẹp xuống cho vừa
  for (const b of bong) { g.globalAlpha = 0.42 - (t - b.t) * 1.8; thap(b.x, b.y, () => IK.dan(g, hinh, b.x, b.y, b.dir, to, 0, 0, lat)); }
  g.globalAlpha = P.dau > 0 && P.ne <= 0 && Math.floor(t * 20) % 2 ? 0.45 : st === 'chet' && P.chet > 0.6 ? Math.max(0, 1 - (P.chet - 0.6) * 1.6) : 1;
  const xx = P.x - (P.leo ? P.dir * 4 : 0), yy = P.y - nhac * P.tl;
  if (P.ne > 0) thap(xx, yy, () => IK.dan(g, hinh, xx, yy, P.dir, to, P.chui ? P.x * P.dir / 7 : (1 - P.ne / 0.3) * Math.PI * 2, 12, lat));
  else if (lat < 0 || !IK.DOI.ve(g, P, hinh, xx, yy, ngang)) IK.dan(g, hinh, xx, yy, ngang, to, xoay, 16, lat);
  g.globalAlpha = 1;
  if (P.don && P.ne <= 0) {
    const d = P.don;
    IK.Hero.veVet(g, s, xx, yy, P.dir, IK.mauMuc(), P.vk.tam * d.move.r * to);
    if (d.t / d.dai < d.move.tu && Math.random() < 0.5 && s.tayVk) { // gom mực về đầu vũ khí
      const hx = xx + P.dir * (hinhX(s) * to), hy = yy + s.dauVk[1] / 2 * to;
      const a = Math.random() * 7; IK.hat('lua', hx + Math.cos(a) * 9, hy + Math.sin(a) * 9, IK.mauMuc()[4], 1, 6, 0.12);
    }
  }
  IK.Them.hieuUngNguoi(g, P, s, xx, yy, to);
  if (P.khien > 0) { g.strokeStyle = P.khienMau; g.globalAlpha = 0.6 + Math.sin(t * 8) * 0.2; g.lineWidth = 1.5; g.beginPath(); g.ellipse(P.x, P.y - 16, 15, 21, 0, 0, 7); g.stroke(); g.globalAlpha = 1; }
  if (P.doc > 0 && Math.random() < 0.2) IK.hat('bong', P.x + (Math.random() - 0.5) * 12, P.y - 24, '#a860e0', 1, 10, 0.6);
  if (P.dacDo && Math.random() < 0.4) IK.hat('sao', P.x + P.dir * 14, P.y - 24, '#ffe9a0', 1, 10, 0.3);
  if (P.hon.id === 'truongChi' && P.nhipCho && P.don) { // vòng nhịp khép lại lúc hết đòn
    const con = Math.max(0, 1 - P.don.t / P.don.dai);
    g.strokeStyle = con < 0.3 ? '#ffffff' : '#8fb8c9'; g.lineWidth = 1.2; g.globalAlpha = 0.8; g.beginPath(); g.arc(P.x, P.y - 16, 13 + con * 16, 0, 7); g.stroke(); g.beginPath(); g.globalAlpha = 0.35; g.arc(P.x, P.y - 16, 13, 0, 7); g.stroke(); g.globalAlpha = 1;
  } else if (P.hon.id === 'truongChi' && !P.nhipCho) P.nhipCho = -9;
};
const hinhX = (s) => (s.dauVk ? s.dauVk[0] / 2 : 0);
})();
