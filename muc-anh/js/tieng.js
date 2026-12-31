// Đủ tiếng động: 24 tuyệt chiêu, 33 loại vũ khí, 15 trùm, 50 quái, vật trong cảnh và thao tác. Tất cả tự tổng hợp.
(() => {
'use strict';
const IK = window.IK;
const { keu: k, xao: x, TIENG: T } = IK.Am;
const phat = (...a) => IK.Am.phat(...a);
const lap = (n, fn) => { for (let i = 0; i < n; i++) fn(i); };

// ---------- 24 tuyệt chiêu ----------
Object.assign(T, {
  c_longXa: () => { x(0.5, 3200, 0.2, 0, 1.5); k(220, 0.45, 'sawtooth', 0.07, 3); k(660, 0.3, 'sine', 0.06, 1.6, 0.1); },
  c_macHai: () => { x(0.9, 500, 0.3, 0, 0.6); x(0.6, 1400, 0.16, 0.25, 0.8); k(70, 0.8, 'sine', 0.18, 0.6); lap(5, (i) => k(300 + i * 90, 0.1, 'sine', 0.05, 2, 0.2 + i * 0.09)); },
  c_roiSat: () => { lap(3, (i) => x(0.13, 900 + i * 500, 0.22, i * 0.1, 2)); x(0.05, 6000, 0.3, 0.3, 3); k(1500, 0.2, 'square', 0.04, 0.3, 0.3); },
  c_nguaSat: () => { k(520, 0.5, 'sawtooth', 0.07, 1.8); k(880, 0.35, 'sawtooth', 0.05, 0.5, 0.18); lap(8, (i) => k(i % 2 ? 150 : 190, 0.07, 'square', 0.08, 0.5, 0.3 + i * 0.085)); x(0.7, 700, 0.16, 0.3); },
  c_kiemKhi: () => { x(0.3, 5200, 0.22, 0, 2); k(1760, 0.55, 'sine', 0.07, 0.8, 0.05); k(2640, 0.45, 'sine', 0.035, 0.8, 0.05); },
  c_hoanKiem: () => { lap(6, (i) => x(0.09, 2600 + (i % 2) * 900, 0.14, i * 0.08, 3)); [392, 494, 587].forEach((f, i) => k(f, 0.9, 'sine', 0.06, 0.99, 0.5 + i * 0.06)); },
  c_xuyenVan: () => { k(180, 0.5, 'sawtooth', 0.05, 7); x(0.5, 2500, 0.2, 0.08, 4); k(90, 0.3, 'sine', 0.16, 0.4); },
  c_lienChau: () => { lap(9, (i) => { k(420 + (i % 3) * 60, 0.05, 'triangle', 0.08, 0.5, i * 0.055); x(0.04, 3000, 0.12, i * 0.055, 2); }); },
  c_banDaiBang: () => { k(2400, 0.25, 'sawtooth', 0.05, 0.6); k(2000, 0.35, 'sawtooth', 0.05, 0.55, 0.22); x(0.45, 1500, 0.2, 0.1, 1); },
  c_nieuCom: () => { lap(10, (i) => k(160 + Math.random() * 160, 0.08, 'sine', 0.09, 1.9, i * 0.07)); [523, 659, 784].forEach((f, i) => k(f, 0.4, 'triangle', 0.05, 1, 0.5 + i * 0.1)); },
  c_saoVong: () => { [784, 880, 1175, 880, 1319].forEach((f, i) => { k(f, 0.28, 'sine', 0.09, 1.01, i * 0.12); x(0.08, f * 3, 0.03, i * 0.12, 8); }); },
  c_khucSau: () => { [659, 587, 494, 440, 330].forEach((f, i) => k(f, 0.5, 'sine', 0.08, 0.97, i * 0.2)); x(1.4, 4500, 0.05, 0, 0.5); },
  c_daHanh: () => { x(0.6, 800, 0.1, 0, 0.5); lap(12, (i) => k(1800 + Math.random() * 1400, 0.09, 'sine', 0.025, 1.1, i * 0.045)); },
  c_tanAnh: () => { k(300, 0.6, 'sawtooth', 0.05, 0.35); k(309, 0.6, 'sawtooth', 0.05, 0.35); x(0.25, 2000, 0.14, 0.35, 2); },
  c_luotSong: () => { x(0.7, 1800, 0.26, 0, 0.7); lap(4, (i) => k(500 + i * 140, 0.12, 'sine', 0.07, 0.4, i * 0.1)); },
  c_docTho: () => { k(55, 0.9, 'sawtooth', 0.14, 1.6); lap(7, (i) => x(0.12, 300 + Math.random() * 300, 0.22, i * 0.11, 1.5)); x(0.4, 900, 0.3, 0.8); },
  c_songKiemPhong: () => { lap(2, (i) => { x(0.22, 3600, 0.18, i * 0.16, 2.5); k(1400 + i * 300, 0.3, 'sine', 0.05, 0.9, i * 0.16); }); x(0.6, 900, 0.1, 0.3); },
  c_voiTran: () => { k(330, 0.7, 'sawtooth', 0.09, 1.7); k(494, 0.55, 'square', 0.04, 1.5, 0.08); lap(4, (i) => { k(52, 0.2, 'sine', 0.24, 0.6, 0.55 + i * 0.18); x(0.12, 200, 0.2, 0.55 + i * 0.18); }); },
  c_nonThan: () => { [988, 1319, 1976].forEach((f, i) => k(f, 0.8, 'sine', 0.055, 1.002, i * 0.07)); x(0.35, 1200, 0.16, 0.1, 1.5); },
  c_gayTran: () => { k(65, 0.9, 'sine', 0.26, 0.5); [262, 394, 525].forEach((f) => k(f, 1.3, 'sine', 0.05, 0.98, 0.05)); x(0.25, 600, 0.22); },
  c_muaHat: () => { lap(22, (i) => k(700 + Math.random() * 900, 0.04, 'triangle', 0.05, 0.6, i * 0.035)); x(0.8, 3500, 0.05, 0, 0.7); },
  c_duaLan: () => { lap(6, (i) => k(110 - i * 6, 0.12, 'sine', 0.18, 0.6, i * 0.14)); x(0.3, 1100, 0.3, 0.9, 0.8); k(240, 0.25, 'sawtooth', 0.06, 0.3, 0.9); },
  c_riuCui: () => { lap(5, (i) => x(0.12, 700 + (i % 2) * 500, 0.18, i * 0.11, 2)); k(200, 0.12, 'square', 0.1, 0.4, 0.55); x(0.2, 2200, 0.2, 0.55); },
  c_gocDa: () => { k(90, 1.1, 'sawtooth', 0.07, 2.2); lap(8, (i) => x(0.1, 1600 + Math.random() * 1500, 0.09, i * 0.11, 3)); [392, 523, 659].forEach((f, i) => k(f, 0.9, 'triangle', 0.05, 1, 0.6 + i * 0.09)); },
});

// ---------- tiếng vung và bắn theo 33 loại vũ khí: [độ dài, tần số gió, độ to, tiếng kim/gỗ, kiểu sóng] ----------
const VK = {
  but: [0.14, 1700, 0.14, 0, 'sine'], nghien: [0.26, 500, 0.24, 90, 'sine'], guom: [0.11, 3800, 0.13, 1900, 'sine'], roi: [0.2, 1200, 0.2, 140, 'sawtooth'], tre: [0.17, 900, 0.18, 260, 'triangle'],
  donGanh: [0.3, 420, 0.2, 130, 'sawtooth'], riu: [0.22, 650, 0.24, 120, 'square'], mac: [0.2, 2200, 0.17, 700, 'sine'], no: [0.07, 2600, 0.12, 240, 'triangle'], noLien: [0.04, 3200, 0.1, 380, 'triangle'],
  cung: [0.16, 2000, 0.12, 196, 'sawtooth'], na: [0.09, 1500, 0.11, 520, 'triangle'], ong: [0.12, 4200, 0.1, 0, 'sine'], sao: [0.18, 3000, 0.04, 880, 'sine'], dan: [0.3, 1500, 0.03, 294, 'sawtooth'],
  lao: [0.2, 1400, 0.18, 110, 'sine'], dao: [0.07, 4600, 0.11, 2400, 'sine'], gam: [0.08, 5200, 0.11, 3000, 'triangle'], cauLiem: [0.22, 2400, 0.16, 520, 'sawtooth'], duc: [0.1, 1000, 0.18, 660, 'square'],
  kiem: [0.12, 3300, 0.14, 1500, 'sine'], day: [0.26, 1100, 0.17, 80, 'sawtooth'], liem: [0.13, 2900, 0.14, 1200, 'triangle'], phu: [0.1, 800, 0.18, 200, 'sine'], gay: [0.12, 1600, 0.19, 440, 'square'],
  chuy: [0.3, 380, 0.24, 68, 'triangle'], kich: [0.19, 2500, 0.16, 820, 'triangle'], cungDoi: [0.17, 2300, 0.13, 247, 'sawtooth'], tieu: [0.05, 5600, 0.09, 0, 'sine'], nhiKhuc: [0.09, 2000, 0.15, 300, 'square'], denTroi: [0.34, 900, 0.1, 370, 'triangle'],
  thangLong: [0.18, 2000, 0.17, 960, 'triangle'], buaLoi: [0.28, 520, 0.23, 57, 'square'], songQuyen: [0.06, 900, 0.2, 100, 'sine'], mocDay: [0.24, 2700, 0.15, 430, 'sawtooth'], batHuong: [0.15, 2500, 0.12, 330, 'sawtooth'], phaoTre: [0.26, 340, 0.24, 55, 'square'], butTran: [0.2, 1500, 0.13, 190, 'triangle'], daiLua: [0.32, 1900, 0.1, 0, 'sine'],
  daiDao: [0.4, 620, 0.26, 46, 'square'], noThan: [0.12, 2800, 0.14, 380, 'square'], songPhu: [0.16, 1100, 0.19, 90, 'square'], khanRan: [0.1, 3200, 0.12, 0, 'sine'], danBauAm: [0.3, 1800, 0.11, 294, 'sine'], conTamKhuc: [0.14, 2100, 0.16, 210, 'triangle'],
  nonLa: [0.24, 1000, 0.16, 0, 'sine'], quat: [0.28, 600, 0.22, 0, 'sine'], den: [0.2, 1300, 0.12, 440, 'sine'], chuong: [0.12, 500, 0.08, 523, 'sine'], an: [0.16, 400, 0.22, 70, 'sine'],
};
IK.TIENG_VK = VK; // phong.js dựng tiếng riêng cho từng đòn từ bảng này
for (const [cam, [dai, tan, to, am, kieu]] of Object.entries(VK)) {
  T['vk_' + cam] = (nang) => { x(dai * (nang ? 1.6 : 1), tan * (nang ? 0.6 : 1), to * (nang ? 1.4 : 1)); if (am) k(am * (nang ? 0.7 : 1), cam === 'chuong' ? 0.7 : dai * 1.4, kieu, cam === 'chuong' ? 0.09 : 0.035, cam === 'chuong' ? 0.99 : 0.75); };
}

// ---------- 15 trùm: tiếng gầm riêng ----------
const GAM = {
  mocTinh: [70, 1.1, 'sawtooth', 0.7, 300], chanTinh: [95, 0.8, 'square', 0.6, 500], hoTinh: [130, 0.9, 'sawtooth', 0.45, 700], daiBang: [1400, 0.8, 'sawtooth', 0.55, 3000], hoTinhChin: [700, 1, 'triangle', 1.7, 2200],
  maDa: [240, 1.2, 'sine', 0.45, 900], nguTinh: [60, 1.3, 'sine', 1.8, 600], thuyTinh: [110, 1.2, 'triangle', 1.5, 1200], tuongAn: [150, 0.7, 'square', 0.75, 800], bachKe: [880, 0.9, 'square', 1.35, 2600],
  cuThach: [48, 1.2, 'square', 0.8, 220], quyNhapTrang: [190, 1.1, 'sawtooth', 1.6, 1000], thanTrung: [320, 1, 'square', 0.5, 1800], khongDau: [85, 1.2, 'sawtooth', 1.3, 450], hacMuc: [55, 1.6, 'sawtooth', 2, 350],
};
IK.themGam = (ds) => { for (const [ma, [f, dai, kieu, truot, gio]] of Object.entries(ds)) {
  T['ra_' + ma] = () => { k(f, dai, kieu, 0.13, truot); k(f * 1.01, dai, kieu, 0.07, truot * 0.95, 0.04); x(dai * 0.8, gio, 0.14, 0, 0.8); k(f * 0.5, dai * 0.7, 'sine', 0.14, truot, dai * 0.35); };
  T['gd_' + ma] = () => { k(f * 0.7, dai * 0.5, kieu, 0.08, 2.4); x(0.5, gio * 2, 0.12, 0.1, 0.6); k(f, dai * 1.3, kieu, 0.15, truot, 0.42); k(f * 1.5, dai, kieu, 0.07, truot, 0.46); x(dai, gio, 0.2, 0.42, 0.7); k(40, 0.8, 'sine', 0.24, 0.6, 0.42); };
} };
IK.themGam(GAM);

// ---------- 50 quái: mỗi con một giọng khi lấy đà và khi bị hạ ----------
const SONG = ['sine', 'triangle', 'sawtooth', 'square'];
IK.Am.giongQuai = (so, chet) => {
  const lop = IK.QUAI[so]?.lop, nen = lop === 'nang' ? 70 : lop === 'nhe' ? 420 : 180, f = nen * 2 ** (((so * 7) % 12) / 12), kieu = SONG[so % 4], to = kieu === 'sine' || kieu === 'triangle' ? 0.08 : 0.035;
  if (chet) { k(f * 1.4, 0.3 + (so % 3) * 0.08, kieu, to * 1.3, 0.3 + (so % 5) * 0.08); x(0.22, 300 + (so % 9) * 260, 0.18, 0.03); if (lop === 'nang') k(50, 0.35, 'sine', 0.18, 0.6, 0.12); }
  else { k(f, 0.22, kieu, to, so % 2 ? 1.5 : 0.7); if (so % 3 === 0) k(f * 1.5, 0.12, kieu, to * 0.7, 1.2, 0.12); if (lop === 'nang') x(0.3, 250, 0.1); }
};

// ---------- vật trong cảnh ----------
const vai = () => x(0.14, 2200, 0.05, 0, 0.7), go = () => k(160, 0.09, 'triangle', 0.07, 0.6), da = () => { x(0.09, 900, 0.1, 0, 2); k(120, 0.08, 'square', 0.03, 0.5); }, nuocNhe = () => { x(0.2, 1100, 0.09, 0, 1.2); k(520, 0.1, 'sine', 0.05, 0.4); }, la = () => { lap(3, (i) => x(0.07, 3200 + i * 500, 0.06, i * 0.05, 1.5)); };
const VAT = {
  den: () => k(330, 0.12, 'triangle', 0.02, 0.9), co: () => x(0.06, 2800, 0.035), co_phuon: vai, vung: nuocNhe, mang: () => x(0.18, 5000, 0.05, 0, 3), sach: () => lap(4, (i) => x(0.05, 2500, 0.1, i * 0.06)),
  chim: () => lap(5, (i) => x(0.04, 1800, 0.08, i * 0.045)), coc: () => { k(150, 0.1, 'square', 0.05, 1.8); k(170, 0.12, 'square', 0.05, 0.7, 0.14); }, soc: () => lap(3, (i) => k(1500 + i * 200, 0.05, 'square', 0.02, 1.4, i * 0.06)), buom: () => x(0.1, 4000, 0.02),
  canh: la, coiGao: () => { go(); k(90, 0.14, 'sine', 0.14, 0.6, 0.02); }, dayPhoi: vai, gieng: () => lap(3, (i) => k(420, 0.3, 'sine', 0.06 / (i + 1), 0.8, i * 0.24)), bui: la, vetCao: () => k(900, 0.3, 'sine', 0.03, 1.6), daLan: () => lap(4, (i) => x(0.05, 700, 0.09, i * 0.08, 2)),
  toChim: () => k(2600, 0.07, 'sine', 0.035, 1.3), longXoay: vai, cauTreo: () => { k(110, 0.3, 'sawtooth', 0.03, 1.4); go(); }, laSung: nuocNhe, suong: () => x(0.6, 900, 0.03, 0, 0.4), tuongCao: () => da(), thuyen: () => { nuocNhe(); k(95, 0.3, 'sawtooth', 0.03, 1.2); }, hoaDang: nuocNhe,
  caQuay: () => { x(0.14, 1600, 0.12); k(700, 0.12, 'sine', 0.05, 0.3, 0.05); }, luoi: vai, oc: () => k(800, 0.05, 'triangle', 0.05, 0.6), xacThuyen: () => k(75, 0.6, 'sawtooth', 0.045, 1.3), thac: () => x(0.7, 1400, 0.09, 0, 0.5), caChep: nuocNhe, bia: () => { da(); k(1320, 0.5, 'sine', 0.025, 1); },
  coRach: () => { x(0.2, 900, 0.1); x(0.14, 1300, 0.07, 0.12); }, giao: () => { k(1800, 0.2, 'triangle', 0.04, 0.95); go(); }, tre: () => lap(3, (i) => k(300 - i * 40, 0.07, 'triangle', 0.05, 0.8, i * 0.09)), trongCanh: () => { k(95, 0.4, 'sine', 0.2, 0.5); x(0.1, 300, 0.14); }, noBo: () => k(210, 0.15, 'sawtooth', 0.03, 0.8), gachRoi: () => lap(3, (i) => x(0.06, 600, 0.12, i * 0.1, 2)),
  thachNhu: () => lap(3, (i) => k(1700 + i * 420, 0.22, 'sine', 0.03, 0.98, i * 0.07)), doiTo: () => lap(7, (i) => k(3200 + Math.random() * 900, 0.04, 'square', 0.015, 0.7, i * 0.05)), vongTieng: () => lap(3, (i) => x(0.05, 800, 0.12 / (i + 1), i * 0.2, 3)),
  tienGiay: () => x(0.3, 3800, 0.04, 0, 1), huong: () => x(0.4, 600, 0.025), biaNghieng: () => { k(70, 0.3, 'sawtooth', 0.04, 0.8); da(); }, biNgan: () => k(590, 0.4, 'sine', 0.03, 0.85), duaLua: () => k(980, 0.6, 'sine', 0.03, 1.15), songMa: () => k(150, 0.9, 'sine', 0.05, 1.4),
  canLy: () => { k(1046, 0.4, 'sine', 0.04, 0.99); k(1570, 0.3, 'sine', 0.02, 0.99, 0.12); }, soSinhTu: () => lap(5, (i) => x(0.045, 3000, 0.08, i * 0.05)), chuongLon: () => { for (const f of [174, 262, 349]) k(f, 1.6, 'sine', 0.06, 0.98); },
  chuRoi: () => k(1175, 0.2, 'sine', 0.025, 1.02), trangGap: () => lap(2, (i) => x(0.08, 2000, 0.1, i * 0.09)), aiCu: () => k(440, 0.8, 'sine', 0.025, 1.06),
  reCo: () => k(130, 0.2, 'triangle', 0.05, 0.7),
  nen: () => { x(0.16, 700, 0.09, 0, 0.6); k(400, 0.1, 'sine', 0.02, 0.5); },
};
for (const [ten, fn] of Object.entries(VAT)) T['v_' + ten] = fn;

// ---------- thao tác ----------
Object.assign(T, {
  mua: () => { [1046, 1319, 1568].forEach((f, i) => k(f, 0.08, 'triangle', 0.06, 1, i * 0.05)); x(0.1, 6000, 0.08, 0.05, 3); },
  nhanXu: () => { k(1568, 0.07, 'square', 0.025, 1); k(2093, 0.16, 'square', 0.025, 1, 0.06); },
  nhanHon: () => { k(620, 0.18, 'sine', 0.045, 1.8); k(930, 0.22, 'sine', 0.025, 1.5, 0.05); },
  moBang: () => x(0.12, 1600, 0.06, 0, 0.8), dongBang: () => x(0.09, 900, 0.05, 0, 0.8),
  thang: () => [523, 659, 784, 1046, 784, 1046].forEach((f, i) => { k(f, 0.28, 'triangle', 0.08, 1, i * 0.13); k(f / 2, 0.3, 'sine', 0.05, 1, i * 0.13); }),
  thua: () => [440, 392, 330, 262, 196].forEach((f, i) => k(f, 0.5, 'sine', 0.09, 0.95, i * 0.24)),
  hoiSinh: () => { [262, 392, 523, 784].forEach((f, i) => k(f, 0.7, 'sine', 0.07, 1.05, i * 0.1)); x(0.8, 2000, 0.07, 0, 0.5); },
  treoMep: () => { x(0.07, 900, 0.14); k(140, 0.07, 'triangle', 0.06, 0.6); }, leoLen: () => { x(0.14, 700, 0.09); k(200, 0.1, 'triangle', 0.035, 1.5); },
  truotTuong: () => x(0.22, 2400, 0.05, 0, 1.2), doDon: () => { k(1900, 0.18, 'square', 0.05, 0.85); x(0.08, 5000, 0.2, 0, 3); },
  khienVo: () => { x(0.2, 3500, 0.12, 0, 2); k(700, 0.2, 'triangle', 0.06, 0.4); },
  lenCapVK: () => { [392, 523, 659, 784, 1046, 1319].forEach((f, i) => k(f, 0.2, 'triangle', 0.07, 1, i * 0.06)); x(0.5, 4000, 0.1, 0.3, 1); },
  chuoiVo: () => { x(0.18, 2600, 0.18, 0, 2); k(330, 0.22, 'sawtooth', 0.05, 0.35); },
  chuoiXong: () => { [784, 988, 1175].forEach((f, i) => k(f, 0.18, 'sine', 0.07, 1, i * 0.05)); },
});

// ---------- tiếng của vật trong cảnh: phát khi vật bắt đầu phản ứng ----------
let lan = 0;
const nghe = (d) => {
  const g = d.cham ? 1 : 0, b = d.bay > 0 ? 1 : 0, gon = d.gon > 0 ? 1 : 0, r = d.rach || d.do_ || d.tat > 0 ? 1 : 0, dong = Math.abs(d.vg || 0) > 0.6 || (d.kieu === 'hoaDang' && Math.abs(d.vx || 0) > 6) || (d.kieu === 'tienGiay' && d.ds?.some((s) => s.vy < -20)) ? 1 : 0;
  const moi = (g && !d._g) || (b && !d._b) || (gon && !d._gon) || (r && !d._r) || (dong && !d._d);
  d._g = g; d._b = b; d._gon = gon; d._r = r; d._d = dong;
  return moi;
};
// những vật đã tự kêu trong mech.js
const TU_KEU = new Set(['day_leo', 'chuong_gio', 'cua', 'mon', 'reCo', 'dauChan']);
const TU_DONG = new Set(['longXoay', 'noBo', 'chuRoi', 'aiCu', 'songMa', 'thac', 'caChep', 'coRach', 'suong', 'gachRoi', 'chuongLon', 'tuongCao']);
const P0 = {};
const theoDoi = () => {
  const G = IK.G, P = G.P;
  if (!G.M || !P) return;
  for (const d of G.M.trangTri) {
    if (TU_KEU.has(d.kieu) || Math.abs(d.x - P.x) > 220 || Math.abs(d.y - P.y) > 130) continue;
    if (nghe(d) && G.t - (d._luc || -9) > 0.7 && G.t - lan > 0.05) { d._luc = lan = G.t; phat('v_' + (d.kieu === 'chim' ? d.loai || 'chim' : d.kieu)); }
    // vật tự chuyển động (thác, lá bay, chữ rơi...): lại gần thì thỉnh thoảng nghe thấy
    else if (TU_DONG.has(d.kieu) && Math.abs(d.x - P.x) < 70 && G.t - (d._luc || -9) > 3.2 && G.t - lan > 0.4) { d._luc = lan = G.t; phat('v_' + d.kieu); }
  }
  if (G.t < lan - 1) lan = 0;
  // trạng thái người chơi
  const s = { treo: !!P.treo, len: !!P.len, truot: !!P.truot, do_: P.doVe > 0, khien: P.khien > 0 };
  if (s.treo && !P0.treo) phat('treoMep');
  if (s.len && !P0.len) phat('leoLen');
  if (s.truot && !P0.truot) phat('truotTuong');
  if (s.do_ && !P0.do_) phat('doDon');
  if (!s.khien && P0.khien && P.khienT > 0) phat('khienVo');
  Object.assign(P0, s);
  for (const m of G.mobs) {
    if (m.boss || !m.so) continue;
    const gong = m.st === 'gong';
    if (gong && !m._gong && Math.abs(m.x - P.x) < 200) IK.Am.giongQuai(m.so);
    m._gong = gong;
  }
};

// ---------- móc vào game khi đã nạp xong ----------
addEventListener('load', () => {
  const boc = (vat, ten, truoc) => { const cu = vat?.[ten]; if (cu) vat[ten] = function (...a) { truoc(...a); return cu.apply(this, a); }; };
  const buoc = IK.buocTrangTri;
  IK.buocTrangTri = (dt) => { buoc(dt); theoDoi(); };
  boc(IK, 'ha', (m) => { if (!m.daHa && !m.boss && m.so) IK.Am.giongQuai(m.so, true); });
  boc(IK.Save, 'themXu', (n) => { if (n > 0) phat('nhanXu'); });
  boc(IK.UI, 'mo', (ten, ts) => { if (ten === 'ketQua') phat(ts?.thang ? 'thang' : 'thua'); else phat('moBang'); });
  boc(IK.UI, 'dong', () => phat('dongBang'));
});
})();
