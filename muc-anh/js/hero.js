// Thư sinh và 12 Linh Thể: một bộ khớp chung, mỗi hồn một bộ áo mũ, mỗi vũ khí một dáng cầm và đường vung.
// Khung 160 x 132, chân ở (70, 108). Góc vũ khí: 0 là chĩa ra trước, âm là giơ lên.
(() => {
'use strict';
const IK = window.IK;
const { tron, em, kep } = IK;
const PI = Math.PI;
const huong = (x, y, a, l) => [x + Math.sin(a) * l, y + Math.cos(a) * l];

// ---------- bảng đòn đánh ----------
// tu, den: phần thời gian lấy đà xong và hết tầm (0..1). a, voi, ng (nghiêng), hg (hông): [nghỉ-lấy đà, cuối vung]
// vet: kiểu vệt vẽ khi vung. luot: tốc độ lao [trước, lúc vung]. sau: trúng cả sau lưng. r: hệ số tầm
const M = (tu, den, a, voi, ng, hg, o = {}) => ({ tu, den, a, voi, ng, hg, vet: 'cung', luot: [0, 30], r: 1, day: 70, ...o });
const MOVES = IK.MOVES = {
  dam: M(0.27, 0.54, [0.1, 0.02], [1, 20], [-0.14, 0.45], [-22, -19], { vet: 'dam', luot: [0, 130], r: 1.05 }),
  hat: M(0.27, 0.54, [2.6, -1.3], [6, 14], [0.3, -0.12], [-20, -25], { luot: [45, 45] }),
  quet: M(0.33, 0.6, [3.2, -0.15], [5, 16], [-0.1, 0.35], [-22, -19], { sau: true, r: 1.25, day: 130, luot: [0, 40] }),
  quetNguoc: M(0.33, 0.6, [-0.3, 2.9], [14, 7], [0.3, -0.05], [-20, -23], { r: 1.2, day: 110 }),
  xoayLuot: M(0.17, 0.72, [-3.1, 9.4], [10, 13], [0.2, 0.2], [-21, -21], { sau: true, luot: [170, 170], xoay: 2, r: 1.1 }),
  xoayTron: M(0.25, 0.7, [-3.1, 3.2], [12, 15], [0.15, 0.15], [-22, -22], { sau: true, xoay: 1, r: 1.2, day: 140 }),
  boCao: M(0.42, 0.62, [-2.95, 1.3], [6, 16], [-0.32, 0.64], [-27, -17], { bat: 18, r: 1.3, day: 230, luot: [60, 120] }),
  chemXuong: M(0.3, 0.55, [-2.3, 0.9], [6, 15], [-0.15, 0.3], [-24, -20], { luot: [20, 60] }),
  nen: M(0.47, 0.61, [-3.45, 1.15], [5, 13], [-0.3, 0.68], [-19, -15], { dat: true, day: 200, giu: true }),
  nenLon: M(0.49, 0.6, [-4.0, 1.35], [5, 14], [-0.36, 0.8], [-28, -13], { dat: true, day: 280, bat: 14, giu: true }),
  quatVong: M(0.4, 0.68, [-3.6, 0.5], [8, 16], [-0.2, 0.3], [-23, -20], { vet: 'vong', sau: true, r: 1.15, day: 190 }),
  haiPhia: M(0.3, 0.6, [-3.0, 0.3], [6, 10], [-0.08, 0.18], [-22, -20], { sau: true, vet: 'haiPhia', day: 120 }),
  damLao: M(0.35, 0.65, [0.05, 0], [-2, 22], [-0.25, 0.55], [-22, -15], { vet: 'dam', luot: [0, 240], r: 1.2, day: 170 }),
  keo: M(0.3, 0.62, [-0.1, 0.35], [20, 3], [0.35, -0.2], [-19, -23], { vet: 'dam', r: 1.15, day: -190 }),
  damDuoi: M(0.3, 0.55, [1.7, -0.75], [3, 18], [0.45, -0.05], [-13, -26], { vet: 'cung', luot: [0, 60], day: 60 }),
  quatDay: M(0.36, 0.66, [-3.3, 0.15], [6, 18], [-0.18, 0.28], [-23, -20], { vet: 'day', r: 1.2, day: 40 }),
  // đòn xa: lúc "tu" thì bắn
  banNo: M(0.25, 0.45, [0, -0.06], [15, 11], [0.06, -0.04], [-22, -22], { ban: 1, vet: null }),
  banNoManh: M(0.45, 0.6, [0, -0.25], [15, 7], [0.14, -0.22], [-20, -22], { ban: 1, vet: null, manh: true }),
  cung: M(0.6, 0.7, [0.02, -0.02], [17, 17], [-0.08, -0.12], [-22, -22], { ban: 1, vet: null, keoCung: true }),
  cungManh: M(0.68, 0.76, [-0.02, -0.06], [18, 18], [-0.16, -0.2], [-19, -20], { ban: 1, vet: null, keoCung: true, manh: true }),
  na: M(0.45, 0.6, [-0.1, -0.1], [16, 16], [-0.05, -0.12], [-22, -22], { ban: 1, vet: null, keoCung: true }),
  naManh: M(0.55, 0.68, [-0.2, -0.2], [17, 17], [-0.14, -0.2], [-20, -21], { ban: 1, vet: null, keoCung: true, manh: true }),
  thoi: M(0.3, 0.5, [-0.06, 0], [5, 7], [-0.05, 0.14], [-22, -22], { ban: 1, vet: null, mieng: true }),
  thoiManh: M(0.45, 0.65, [-0.2, 0.05], [5, 8], [-0.22, 0.24], [-23, -20], { ban: 1, vet: null, mieng: true, manh: true }),
  gay: M(0.35, 0.55, [-1.9, -1.9], [8, 8], [-0.05, 0.1], [-19, -19], { ban: 1, vet: null, gay: true }),
  gayManh: M(0.45, 0.65, [-1.9, -1.9], [8, 8], [-0.16, 0.2], [-17, -17], { ban: 1, vet: null, gay: true, manh: true }),
  nemLao: M(0.45, 0.62, [-3.25, 0.25], [2, 19], [-0.3, 0.45], [-22, -18], { ban: 1, vet: null, nem: true }),
  nemLaoManh: M(0.5, 0.66, [-3.4, 0.15], [0, 20], [-0.4, 0.55], [-24, -16], { ban: 1, vet: null, nem: true, manh: true }),
  nemPhu: M(0.33, 0.55, [-2.6, 0.1], [4, 17], [-0.12, 0.2], [-22, -21], { ban: 1, vet: null, nem: true }),
  nemPhuManh: M(0.45, 0.62, [-3.0, 0.1], [3, 19], [-0.22, 0.34], [-24, -20], { ban: 1, vet: null, nem: true, manh: true }),
  nemNon: M(0.35, 0.55, [2.9, -0.2], [4, 18], [-0.08, 0.2], [-22, -21], { ban: 1, vet: null, nem: true }),
  nemNonManh: M(0.45, 0.65, [3.4, -0.3], [3, 19], [-0.2, 0.3], [-21, -23], { ban: 1, vet: null, nem: true, manh: true }),
  vay: M(0.3, 0.53, [-1.9, 0.15], [7, 11], [-0.08, 0.16], [-24, -24], { ban: 1, vet: 'nho' }),
  vayNguoc: M(0.3, 0.53, [1.1, -1.1], [6, 11], [-0.02, 0.14], [-23, -25], { ban: 1, vet: 'nho' }),
  vayXoay: M(0.39, 0.57, [-3.0, 0.1], [8, 15], [-0.1, 0.18], [-26, -24], { ban: 1, vet: 'nho', xoay: 1, bat: 12, manh: true }),
  lacDen: M(0.35, 0.6, [0.9, -0.9], [9, 15], [-0.04, 0.1], [-22, -23], { ban: 1, vet: null }),
  lacDenManh: M(0.45, 0.65, [1.4, -1.6], [8, 16], [-0.14, 0.14], [-22, -25], { ban: 1, vet: null, manh: true }),
  gongChuong: M(0.45, 0.65, [-1.9, -0.2], [6, 15], [-0.18, 0.25], [-24, -20], { ban: 1, vet: null }),
  gongChuongManh: M(0.5, 0.7, [-2.6, 0.1], [5, 16], [-0.28, 0.35], [-27, -19], { ban: 1, vet: null, manh: true, bat: 10 }),
  dapAn: M(0.45, 0.62, [-2.2, 0.9], [10, 16], [-0.2, 0.35], [-25, -19], { ban: 1, vet: null }),
  dapAnManh: M(0.52, 0.68, [-2.6, 1.2], [9, 17], [-0.3, 0.5], [-28, -17], { ban: 1, vet: null, manh: true, bat: 16 }),
};

// dáng nghỉ riêng theo loại vũ khí: góc, độ vươn tay, độ cao tay, độ nghiêng; chạy: góc và nghiêng
const DANG = {
  but: [2.55, 6, 7, 0.07, 2.78, 0.34], nghien: [-2.4, 2, -3, 0.02, -2.55, 0.44], guom: [0.9, 8, 6, 0.06, 2.7, 0.36], roi: [1.25, 7, 7, 0.04, 2.6, 0.3],
  tre: [-2.3, 4, 1, 0.03, -2.6, 0.32], donGanh: [-2.95, 3, -3, 0.05, -3.0, 0.3], riu: [-2.2, 3, 0, 0.05, -2.5, 0.38], mac: [-1.25, 8, 4, 0.02, -0.25, 0.4],
  no: [0.15, 11, 3, 0.05, 0.35, 0.28], noLien: [0.2, 10, 4, 0.06, 0.4, 0.3], cung: [1.45, 9, 5, 0, 2.3, 0.3], na: [0.7, 9, 5, 0.04, 1.0, 0.3], ong: [-0.9, 7, 3, 0.02, 2.7, 0.3], sao: [-0.7, 7, 3, 0, 2.9, 0.24], dan: [-1.0, 8, 4, -0.02, -1.2, 0.2], lao: [-1.45, 6, 0, 0.02, -0.35, 0.32],
  dao: [1.3, 8, 5, 0.18, 2.9, 0.55], gam: [0.5, 9, 6, 0.22, 3.0, 0.6], cauLiem: [-1.8, 6, 3, 0.06, 2.8, 0.4], duc: [1.5, 8, 7, 0.14, 2.8, 0.46], kiem: [2.0, 8, 4, 0.1, 2.85, 0.48], day: [1.7, 7, 8, 0.05, 2.4, 0.38], liem: [-0.6, 7, 4, 0.14, 2.6, 0.45],
  phu: [-0.5, 8, 2, 0.02, 2.2, 0.26], gay: [-1.4, 7, 4, 0, -0.7, 0.3], nonLa: [1.2, 6, 6, 0.02, 2.2, 0.28], quat: [-1.15, 7, 1, 0.03, -0.95, 0.16], den: [-0.35, 10, 2, 0.02, -0.2, 0.22], chuong: [1.55, 8, 7, 0, 1.7, 0.24], an: [-0.1, 9, 4, 0.02, 0.4, 0.26],
};

// ---------- tư thế ----------
function danhPose(s, p) {
  const m = s.move, d = m, x = s.ti; // ti: 0..1 của cả đòn
  const u = em(x / d.tu), k = em((x - d.tu) / (d.den - d.tu)), r = em((x - d.den) / (1 - d.den));
  const lay = x < d.tu;
  const nghi = DANG[s.vk.cam];
  const di = (a, b, c) => (lay ? tron(a, b, u) : tron(b, c, k));
  p.a = di(nghi[0], m.a[0], m.a[1]);
  p.voi = di(nghi[1], m.voi[0], m.voi[1]);
  p.tayY = di(nghi[2], 2, 3);
  p.nghieng = di(0.07, m.ng[0], m.ng[1]);
  p.hong = di(-23, m.hg[0], m.hg[1]);
  if (m.gay) { p.a += lay ? 0 : Math.sin(k * PI * 3) * 0.06; p.gayTay = lay ? 0 : Math.sin(k * PI * 3) * 5; }
  if (x > d.den) { // thu về dáng nghỉ
    const n = m.giu ? Math.max(0, r * 2 - 1) : r * 0.7;
    p.a = tron(p.a, m.xoay ? p.a : nghi[0], n); p.voi = tron(p.voi, nghi[1], n); p.nghieng = tron(p.nghieng, 0.08, n); p.hong = tron(p.hong, -23, n);
  }
  const bc = lay ? u * 0.4 : 0.4 + k * 0.6;
  p.truoc = [0.3 + bc * 0.6, 0.02]; p.sau = [-0.3 - bc * 0.55, -0.4 - bc * 0.45];
  if (m.dat && !lay) { p.truoc = [1.05, 0.1]; p.sau = [-0.95, -0.9]; }
  if (s.di && !m.luot[1]) p.buoc = true;
  if (s.di && (m.ban || x < d.tu)) p.buoc = true; // vừa đi vừa đánh: chân vẫn bước
  if (s.di) p.buoc = true;
  if (!s.dat) { p.truoc = [1.1, -0.4]; p.sau = [-0.3, -1.3]; p.hong = -26; p.buoc = false; }
}

function chanChay(q, sai) { const d = Math.sin(q) * 0.95 * sai + 0.15; return [d, d - 0.25 - Math.max(0, Math.cos(q)) * 1.5 * sai]; }

// sải chân, độ cao hông, độ nhún, biên độ vung, tay đưa khi chạy
const CHAY = {
  but: [0.95, 23, 3, 0.09, 3], nghien: [0.7, 20, 4.5, 0.03, 1], riu: [0.75, 21, 4, 0.05, 2], chuong: [0.7, 22, 4.5, 0.14, 1], guom: [1.0, 23, 2.5, 0.06, 4], roi: [0.9, 23, 3, 0.16, 4],
  tre: [0.85, 22, 3.5, 0.04, 1], donGanh: [0.8, 22, 5, 0.02, 0], mac: [1.0, 22, 2, 0.03, 2], no: [0.85, 21, 1.5, 0.02, 1], noLien: [0.8, 21, 2, 0.03, 1], cung: [1.05, 23, 3, 0.05, 3],
  na: [1.1, 23, 3.5, 0.12, 5], ong: [0.9, 21, 1.5, 0.02, 1], sao: [0.8, 24, 2.5, 0.05, 2], dan: [0.75, 23, 2, 0.02, 0], lao: [1.15, 23, 3, 0.04, 2], dao: [1.2, 19, 2, 0.2, 6],
  gam: [1.25, 17, 1.5, 0.25, 7], cauLiem: [1.0, 21, 2.5, 0.08, 3], duc: [1.1, 19, 2, 0.1, 4], kiem: [1.2, 20, 2.5, 0.18, 6], day: [1.05, 22, 3, 0.3, 5], liem: [1.05, 20, 3, 0.15, 5],
  phu: [0.9, 24, 2, 0.1, 4], gay: [0.8, 23, 4, 0.12, 2], nonLa: [0.9, 23, 3, 0.06, 2], quat: [0.75, 24, 1.5, 0.08, 2], den: [0.65, 24, 1.5, 0.04, 1], an: [0.85, 22, 3, 0.02, 2],
};
// đứng lâu: mỗi Linh Thể một việc riêng (đồ cầm theo vẽ ở doNghi)
const IDLE = {
  but: (t, c) => ({ a: 1.35 + c * 0.12, voi: 9 + Math.cos(t * 4) * 2, hong: -20, nghieng: 0.25, truoc: [0.8, -0.3], sau: [-0.4, -0.7] }), // mài mực
  no: (t, c) => ({ a: -0.3, voi: 9, h2: [6 + c * 5, -26] }), // lau nỏ
  phuDong: (t) => { const an = (t % 2.4) < 1; return { cat: true, hong: -21, h1: [6, -24], h2: an ? [6, -40] : [8, -26], dauY: an ? 1 : 0 }; }, // ăn cơm nắm
  thuanThien: (t, c) => ({ a: -1.5 + c * 0.03, voi: 12, tayY: -2, h2: [8 + c * 2, -34 - Math.abs(c) * 6] }), // lau gươm dựng đứng
  thachSanh: (t) => ({ cat: true, hong: -16, truoc: [1.3, -0.1], sau: [0.2, -1.2], h1: [9, -22 + Math.sin(t * 12) * 2], h2: [-2, -26], dauX: Math.sin(t * 2) }), // gảy đàn
  truongChi: (t) => ({ cat: true, dauX: Math.sin(t * 2), dauY: 1, h1: [11, -37], h2: [5, -36 + Math.sin(t * 9)] }), // thổi sáo
  daTrach: (t) => ({ cat: true, hong: -10 + Math.sin(t * 1.5), nghieng: 0, truoc: [1.55, -0.5], sau: [1.2, -1.7], h1: [7, -12], h2: [-3, -12] }), // ngồi tĩnh tọa
  yetKieu: (t) => { const k = Math.max(0, Math.sin(t * 1.6)); return { cat: true, hong: -24 - k * 2, nghieng: -0.14 * k, h1: [6, -30 - k * 22], h2: [-6, -30 - k * 22], dauY: -k }; }, // vươn vai
  baTrieu: (t, c) => ({ cat: true, nghieng: -0.05, h1: [1, -46 + c], h2: [-8, -42 - c], dauY: 1 }), // buộc lại tóc
  chuDao: (t, c) => { const up = (t % 4) < 1.2; return { a: -1.55, voi: 9, h2: up ? [2, -46 + c] : [-5, -24], nghieng: 0.02 }; }, // chống gậy, sửa nón
  anTiem: (t) => { const an = (t % 2) < 0.8; return { cat: true, h1: [an ? 7 : 10, an ? -39 : -26], h2: [an ? 3 : 4, an ? -38 : -25], nghieng: an ? 0.12 : 0.02 }; }, // ăn dưa
  chuCuoi: (t) => ({ cat: true, hong: -15, nghieng: -0.22, truoc: [1.45, 0.1], sau: [1.0, -0.6], h1: [2, -44], h2: [-6, -20], dauX: -2, dauY: 3 + Math.sin(t * 1.4) }), // ngủ gật
};
function doNghi(B, h, t) {
  if (h === 'but') { B.elip(17, -2, 6, 2.6, '#4a3f69'); B.elip(17, -2.6, 3.6, 1.4, '#14102a'); }
  else if (h === 'no') B.elip(6 + Math.sin(t * 4) * 5, -26, 3, 2.4, '#e8e4d8');
  else if (h === 'phuDong') { const an = (t % 2.4) < 1; B.elip(6, -22, 5, 2.6, '#a8764a'); B.elip(6, -24, 3.6, 2, '#f4f0e4'); if (an) B.elip(7, -41, 2.4, 2.2, '#f4f0e4'); }
  else if (h === 'thuanThien') B.elip(8 + Math.sin(t * 4) * 2, -34 - Math.abs(Math.sin(t * 4)) * 6, 2.6, 2, '#d8354a');
  else if (h === 'thachSanh') { B.elip(1, -21, 6, 5, '#8a5434'); B.xuong(4, -22, 20, -30, 1.4, 1.2, '#4a2c1c'); for (let i = 0; i < 3; i++) B.xuong(-2, -22 + i * 1.6, 19, -31 + i, 0.3, 0.3, '#f0e8d0'); }
  else if (h === 'truongChi') { B.xuong(3, -37, 22, -36, 1.4, 1.4, '#c2a860'); for (let i = 0; i < 2; i++) { const k = (t * 0.8 + i * 0.5) % 1; B.elip(22 + k * 8, -40 - k * 16, 1.6, 1.3, '#c8eaf8'); B.xuong(23.4 + k * 8, -40 - k * 16, 23.4 + k * 8, -45 - k * 16, 0.5, 0.5, '#c8eaf8'); } }
  else if (h === 'daTrach') for (let i = 0; i < 3; i++) { const a = t * 1.3 + i * 2.1; B.elip(Math.cos(a) * 17, -30 + Math.sin(a * 1.4) * 11, 1.4, 1.4, '#d8ff90'); }
  else if (h === 'yetKieu') for (let i = 0; i < 3; i++) { const k = (t * 1.4 + i * 0.33) % 1; B.elip(-9 + i * 8, -40 + k * 36, 1, 1.6, '#90d8f0'); }
  else if (h === 'baTrieu') B.xuong(-8, -46, -14 - Math.sin(t * 5) * 2, -38, 1.2, 0.5, '#ffd877');
  else if (h === 'anTiem') { const an = (t % 2) < 0.8, x = an ? 6 : 8, y = an ? -38 : -26; B.da([[x - 6, y], [x + 6, y], [x, y + 6]], '#e8607a'); B.xuong(x - 6, y + 1, x, y + 6.5, 1.2, 1.2, '#3a8a3c'); B.xuong(x, y + 6.5, x + 6, y + 1, 1.2, 1.2, '#3a8a3c'); }
  else if (h === 'chuCuoi') { for (let i = 0; i < 2; i++) { const k = (t * 0.6 + i * 0.5) % 1, x = 6 + k * 10, y = -46 - k * 14; B.xuong(x, y, x + 3, y, 0.6, 0.6, '#e8f0ff'); B.xuong(x + 3, y, x, y + 3, 0.6, 0.6, '#e8f0ff'); B.xuong(x, y + 3, x + 3, y + 3, 0.6, 0.6, '#e8f0ff'); } }
}

function tuThe(s) {
  const t = s.gio, cam = s.vk.cam, nghi = DANG[cam], tho = Math.sin(t * 2.6);
  const p = { hong: -24 + tho * 0.9, nghieng: nghi[3] + tho * 0.012, truoc: [0.22, 0.02], sau: [-0.24, -0.3], a: nghi[0] + tho * 0.035, voi: nghi[1], tayY: nghi[2] + tho * 0.6, dauX: 0, dauY: 0, h1: null, h2: null, cat: false };
  const nang = cam === 'nghien' || cam === 'riu' || cam === 'chuong';
  switch (s.st) {
    case 'chay': {
      // mỗi loại vũ khí một kiểu chạy: [sải chân, độ cao hông, độ nhún, biên độ vung vũ khí, tay đưa]
      const c = s.chay, [sai, cao, nhun, vung, dua] = CHAY[cam];
      p.hong = -cao - Math.abs(Math.cos(c)) * nhun; p.nghieng = nghi[5];
      p.truoc = chanChay(c, sai); p.sau = chanChay(c + PI, sai);
      p.a = nghi[4] + Math.sin(c * 2) * vung; p.voi = nghi[1] + Math.sin(c) * dua; p.tayY = nghi[2] + 1;
      break;
    }
    case 'ngoi': Object.assign(p, { hong: -13 + tho * 0.4, nghieng: -0.05 + tho * 0.02, truoc: [1.5, 0.05], sau: [1.25, -0.1], cat: true, h1: [9, -16], h2: [5, -15] }); break;
    case 'leo': { const c = Math.sin(s.chay); Object.assign(p, { hong: -22, nghieng: 0.02, truoc: [1.05 + c * 0.35, -0.5], sau: [0.75 - c * 0.35, -0.9], cat: true, h1: [10, -49 + c * 5], h2: [8, -48 - c * 5] }); break; }
    case 'truot': Object.assign(p, { hong: -23, nghieng: -0.14, truoc: [1.15, -0.25], sau: [0.15, -0.75], cat: true, h1: [10, -45 + Math.sin(t * 30) * 0.5], h2: [-9, -24] }); break;
    case 'treo': { const l = Math.sin(t * 2.4) * 0.12; Object.assign(p, { hong: -2, nghieng: 0.02, truoc: [0.3 + l, -0.1 + l], sau: [-0.1 + l, -0.55 + l], cat: true, h1: [9, -29], h2: [7, -28] }); break; }
    case 'leomep': { const k = s.len, g = Math.sin(k * PI); Object.assign(p, { hong: tron(-2, -22, k), nghieng: 0.1 + g * 0.55, truoc: [0.3 + g * 1.4, -0.2 - g * 0.6], sau: [-0.2 - g * 0.3, -0.5 - g * 0.5], cat: true, h1: [8, tron(-29, -9, k)], h2: [4, tron(-28, -10, k)] }); break; }
    case 'quay': Object.assign(p, { hong: -21, nghieng: -0.26, truoc: [0.9, 0.55], sau: [-0.1, -0.95] }); break;
    case 'nhay': Object.assign(p, { hong: -26, nghieng: 0.14, truoc: [1.25, -0.35], sau: [-0.2, -1.35], tayY: 2 }); p.a = nghi[4] - 0.25; break;
    case 'dinh': Object.assign(p, { hong: -24, nghieng: 0.08, truoc: [0.9, -0.6], sau: [-0.3, -1.1] }); break;
    case 'roi': Object.assign(p, { hong: -25, nghieng: 0.02, truoc: [0.65, 0.15], sau: [-0.5, -1.0], tayY: -2 }); p.a = nghi[0] - 0.5 + Math.sin(t * 20) * 0.05; break;
    case 'ne': Object.assign(p, { hong: -14, nghieng: 0.9, truoc: [1.6, -0.3], sau: [0.6, -1.5], a: 2.9, voi: 6, tayY: 8 }); break;
    case 'do': { const k = Math.min(3, (s.ti || 0) * 4 | 0), lui = [0, -0.22, -0.16, -0.06][k]; Object.assign(p, { hong: -20 + [0, 2, 1, 0][k], nghieng: -0.02 + lui, truoc: [0.75, -0.05], sau: [-0.65, -0.55], a: [-1.15, -1.5, -1.7, -1.5][k], voi: [15, 10, 11, 12][k], tayY: 1, dauX: lui * 6 }); break; } // đỡ đúng lúc: 4 khung
    case 'dau': { const k = Math.min(2, (s.ti || 0) * 3 | 0); Object.assign(p, { hong: [-23, -21, -22][k], nghieng: [-0.55, -0.42, -0.2][k], truoc: [[0.5, 0.2], [0.7, 0.4], [0.5, -0.2]][k], sau: [[-0.2, -0.3], [-0.3, -0.5], [-0.5, -0.4]][k], a: [2.5, 2.1, 1.7][k], voi: 4, tayY: 0, dauX: [-3, -2, -1][k] }); break; } // trúng đòn, bị đẩy, gượng lại
    case 'dungDay': { const k = s.ti || 0; Object.assign(p, { hong: tron(-9, -23, k), nghieng: tron(0.7, 0.07, k), truoc: [tron(1.4, 0.22, k), tron(-0.5, 0, k)], sau: [tron(-1.2, -0.24, k), tron(-1.9, -0.3, k)], cat: k < 0.6 }); break; }
    case 'chet': { const k = kep(s.ti, 0, 1); Object.assign(p, { hong: tron(-23, -6, em(k)), nghieng: tron(-0.3, -1.35, em(k)), truoc: [1.3, 0.4], sau: [0.6, 0.1], a: 2.6, voi: 3, dauX: -3 * k, dauY: 2 * k }); break; }
    case 'danh': danhPose(s, p); break;
    case 'chieu': { // dáng tung tuyệt chiêu
      const k = kep(s.ti, 0, 1), kieu = s.dang;
      if (kieu === 'luot') Object.assign(p, { hong: -15, nghieng: 0.75, truoc: [1.3, 0.1], sau: [-1.2, -1.3], a: 0.05, voi: 19, tayY: 3 });
      else if (kieu === 'goi') Object.assign(p, { hong: -25 + em(k * 2) * 2, nghieng: -0.18, truoc: [0.4, 0.05], sau: [-0.4, -0.35], a: -1.6, voi: 15, tayY: -8, h2: [-9, -40] });
      else if (kieu === 'dat') Object.assign(p, { hong: k < 0.4 ? -28 : -13, nghieng: k < 0.4 ? -0.2 : 0.75, truoc: [1.2, 0.1], sau: [-0.9, -0.9], a: k < 0.4 ? -2.6 : 1.45, voi: 13 });
      else if (kieu === 'xoay') Object.assign(p, { hong: -24, nghieng: 0.1, truoc: [0.7, -0.6], sau: [-0.5, -1.1], a: k * PI * 6, voi: 14, tayY: 2 });
      else if (kieu === 'ban') Object.assign(p, { hong: -20, nghieng: k < 0.5 ? -0.14 : -0.3, truoc: [0.75, 0], sau: [-0.75, -0.5], a: -0.04, voi: 17, tayY: 2 });
      else if (kieu === 'banLen') Object.assign(p, { hong: -16, nghieng: -0.3, truoc: [1.3, -0.2], sau: [-0.4, -1.5], a: -0.75, voi: 16, tayY: -3 });
      else if (kieu === 'thoi') Object.assign(p, { hong: -23, nghieng: -0.06 + Math.sin(t * 5) * 0.05, truoc: [0.3, 0], sau: [-0.3, -0.3], a: -0.1, voi: 6, tayY: -6, mieng: true });
      else if (kieu === 'nem') Object.assign(p, { hong: -22, nghieng: k < 0.45 ? -0.35 : 0.45, truoc: [0.8, 0], sau: [-0.7, -0.6], a: k < 0.45 ? -3.2 : 0.3, voi: k < 0.45 ? 3 : 19 });
      else Object.assign(p, { nghieng: 0.2, a: -0.4, voi: 15 });
      break;
    }
    case 'nghi': Object.assign(p, IDLE[s.hon.idle || s.hon.id]?.(t, Math.sin(t * 4), nghi) || { a: nghi[0] - 0.5 + Math.sin(t * 4) * 0.35, h2: [-4, -36] }); break; // đứng lâu: mỗi hồn một kiểu
  }
  const tan = (s.st === 'dung' || s.st === 'dap') && IK.TAN?.[cam]; // đứng thủ: mỗi vũ khí một thế
  if (tan) { p.hong = tan[0] + tho * 0.9; p.truoc = [tan[1], tan[2]]; p.sau = [tan[3], tan[4]]; p.nghieng += tan[5]; if (tan.length > 6) p.h2 = [tan[6], -38 + tan[7] + tho * 0.8]; }
  if (s.st === 'dap' || s.dap > 0) { const k = kep((s.dap || 0) / 0.14, 0, 1.4); p.hong += 8 * k; p.nghieng += 0.18 * k; p.truoc = [p.truoc[0] + 0.7 * k, p.truoc[1] - 0.4 * k]; p.sau = [p.sau[0] + 0.4 * k, p.sau[1] - 0.9 * k]; }
  if (p.buoc) { const c = s.chay; p.truoc = chanChay(c, 0.75); p.sau = chanChay(c + PI, 0.75); p.hong -= Math.abs(Math.cos(c)) * 1.5; }
  return p;
}

// ---------- vẽ vũ khí ----------
// trả về độ dài tới đầu vũ khí (để vẽ vệt đúng chỗ)
const DAI = { but: 40, nghien: 36, guom: 33, roi: 56, tre: 44, donGanh: 30, riu: 34, mac: 52, no: 16, noLien: 18, cung: 20, na: 12, ong: 34, sao: 28, dan: 24, lao: 36, dao: 22, gam: 17, cauLiem: 46, duc: 26, kiem: 32, day: 52, liem: 28, phu: 14, gay: 42, nonLa: 16, quat: 21, den: 30, chuong: 22, an: 18 };
IK.DAI_VK = DAI;
IK.VE_MU = {}; IK.VE_VK = {};
function veVuKhi(B, cam, x, y, ga, t, s) {
  const c = Math.cos(ga), sn = Math.sin(ga);
  const P = (l, b = 0) => [x + c * l - sn * b, y + sn * l + c * b];
  const day = (l0, l1, r0, r1, col, b0 = 0, b1 = b0) => B.xuong(...P(l0, b0), ...P(l1, b1), r0, r1, col);
  const da = (pts, col) => B.da(pts.map(([l, b]) => P(l, b)), col);
  const tua = (l, mau) => B.xuong(...P(l), ...P(l - 4, 3 + Math.sin(t * 7) * 2), 0.8, 0.8, mau);
  const sang = s.sangLuoi; // đá khảm lóe trên lưỡi
  IK.VE_VK[cam]?.({ B, P, day, da, tua, x, y, t, s, sang });
  switch (cam) {
    case 'but': day(-11, 24, 1.5, 1.5, '#7a4a2c'); day(-11, 23, 0.6, 0.6, '#b87a48'); day(-13, -11, 2.2, 2.2, '#e0b24c'); tua(-13, '#d8354a'); day(23, 27, 3, 3, '#e0b24c'); day(27, 33, 4.2, 3.4, '#efe8d8'); day(33, 40, 3.4, 0.5, '#2a1c2e'); day(31, 35, 2.4, 1.4, sang || s.hon.mau); break;
    case 'nghien': day(-10, 24, 1.8, 1.8, '#5a3a2c'); day(-12, -9, 2.6, 2.6, '#e0b24c'); day(24, 36, 8.5, 8.5, '#4a3f69'); day(26, 34, 5, 5, '#2a2244'); day(28, 32, 3, 3, sang || '#0e0a1c'); day(22, 24, 6, 6, '#e0b24c'); B.diem(...P(33, -6), '#9d8ad8', 3, 2); break;
    case 'guom': day(-6, 0, 1.6, 1.6, '#5a2c24'); day(-7, -6, 2.4, 2.4, '#e8c547'); da([[1, -4], [3, 0], [1, 4], [-0.5, 0]], '#e8c547'); da([[2, -2.4], [27, -2], [34, 0], [27, 2], [2, 2.4]], '#c89a50'); da([[3, -0.6], [29, -0.4], [29, 0.6], [3, 0.8]], sang || '#f4dca0'); tua(-7, '#c0342c'); break;
    case 'roi': day(-7, 4, 1.6, 1.6, '#5a2c24'); for (let i = 4; i < 54; i += 6) { day(i, i + 5, 2.2 - i / 60, 2.2 - i / 60, '#6a6470'); day(i + 5, i + 6, 2.6 - i / 60, 2.6 - i / 60, sang || '#c2bcd0'); } day(52, 57, 1.4, 0.4, '#e8e4f0'); tua(-7, '#c0342c'); break;
    case 'tre': day(-14, 44, 2.3, 1.7, '#d8c878'); day(-14, 44, 0.7, 0.5, '#fff0a8', -1, -1); for (const l of [-6, 6, 19, 31]) day(l, l + 1.4, 2.8, 2.8, '#8a7a34'); da([[30, -2], [38, -9], [34, -1]], '#6a9c3c'); da([[40, 1], [48, 8], [42, -1]], sang || '#7fbf4a'); break;
    case 'donGanh': day(-30, 30, 1.8, 1.8, '#a87840'); day(-30, 30, 0.5, 0.5, '#d8a860', -1, -1); for (const l of [-28, 28]) { const [ax, ay] = P(l); B.xuong(ax, ay, ax, ay + 7, 0.5, 0.5, '#c2a880'); B.elip(ax, ay + 11, 5, 4, '#7a5430'); B.elip(ax, ay + 8.5, 5, 1.6, sang || '#c29a58'); } break;
    case 'riu': day(-9, 30, 1.8, 1.8, '#6a4028'); day(-10, -8, 2.4, 2.4, '#3a2418'); da([[22, -2], [34, -2], [38, 6], [33, 13], [26, 12], [25, 5]], '#8a8698'); da([[37, 7], [33, 13], [26, 12], [30, 10]], sang || '#e8e4f0'); da([[24, -2], [32, -2], [30, -7], [26, -7]], '#5a5668'); break;
    case 'mac': day(-16, 36, 1.5, 1.5, '#6a3a28'); day(34, 37, 3, 3, '#e8c547'); da([[37, -2.5], [46, -5], [55, -1], [50, 1], [40, 2.5]], '#b4b0c4'); da([[40, -1], [52, -1.4], [44, 0.6]], sang || '#f4f0ff'); tua(35, '#d8354a'); break;
    case 'no': case 'noLien': day(-6, 14, 2.2, 1.8, '#6a4028'); day(-8, -4, 2.8, 2.6, '#4a2c1c'); day(-2, 13, 0.6, 0.6, '#b87a48', -1.5, -1.5); da([[11, -10], [14, -9], [16, 0], [14, 9], [11, 10], [13, 0]], '#d9a036'); B.xuong(...P(11.5, -9.5), ...P(s.keo ? 2 : 8, 0), 0.5, 0.5, '#f0e8d0'); B.xuong(...P(11.5, 9.5), ...P(s.keo ? 2 : 8, 0), 0.5, 0.5, '#f0e8d0'); day(4, 17, 0.7, 0.7, sang || '#efe8d8', -2, -2); if (cam === 'noLien') { da([[-1, -8], [9, -8], [9, -3], [-1, -3]], '#8a5a30'); day(0, 8, 0.6, 0.6, '#e8c547', -6, -6); } break;
    case 'cung': { const k = s.keo || 0; for (const d of [-1, 1]) { B.xuong(...P(0, d * 3), ...P(3, d * 12), 2, 1.6, '#e8b450'); B.xuong(...P(3, d * 12), ...P(-2, d * 19), 1.6, 0.8, '#b8862c'); B.xuong(...P(-2, d * 19), ...P(-4 - k * 11, 0), 0.4, 0.4, '#f0e8d0'); } day(-1, 1, 2.6, 2.6, '#8a2c24'); if (k > 0.1) { day(-4 - k * 11, 16 - k * 4, 0.7, 0.7, '#efe8d8'); da([[15 - k * 4, -2.5], [20 - k * 4, 0], [15 - k * 4, 2.5]], sang || '#ffd877'); } break; }
    case 'na': { const k = s.keo || 0; day(-5, 4, 1.8, 1.8, '#6a4028'); day(4, 11, 1.3, 1.1, '#8a5a30', 0, -5); day(4, 11, 1.3, 1.1, '#8a5a30', 0, 5); B.xuong(...P(11, -5), ...P(9 - k * 14, 0), 0.6, 0.6, '#d8354a'); B.xuong(...P(11, 5), ...P(9 - k * 14, 0), 0.6, 0.6, '#d8354a'); B.elip(...P(9 - k * 14, 0), 1.8, 1.8, sang || '#8a8698'); break; }
    case 'ong': day(-4, 34, 1.7, 1.7, '#7a8a3c'); day(-4, 34, 0.5, 0.5, '#b8c870', -1, -1); for (const l of [4, 16, 28]) day(l, l + 1.2, 2.2, 2.2, '#3c4a20'); day(32, 35, 2.1, 2.1, sang || '#a860e0'); break;
    case 'sao': day(-6, 28, 1.8, 1.8, '#c2a860'); day(-6, 28, 0.5, 0.5, '#f0dc98', -1, -1); for (const l of [6, 10, 14, 18]) B.diem(...P(l), '#3a2c18'); day(26, 28, 2.2, 2.2, sang || '#8fb8c9'); tua(-6, '#8fb8c9'); break;
    case 'dan': da([[-9, -5], [6, -5], [8, 0], [6, 5], [-9, 5]], '#7a4428'); da([[-6, -3], [3, -3], [3, 3], [-6, 3]], '#c28850'); day(6, 26, 1.4, 1.2, '#4a2818'); for (const b of [-1.4, 0, 1.4]) day(-6, 24, 0.3, 0.3, '#f0e8d0', b, b * 0.6); day(25, 28, 2.2, 2, sang || '#e8c547'); B.elip(...P(-2), 1.6, 1.6, '#2a1810'); break;
    case 'lao': day(-18, 30, 1.3, 1.3, '#b8a860'); for (const l of [-8, 6, 18]) day(l, l + 1, 1.9, 1.9, '#6a5a2c'); day(27, 30, 2.4, 2.4, '#8a2c24'); da([[30, -3], [40, 0], [30, 3]], sang || '#e0dce8'); break;
    case 'dao': day(-5, 1, 1.5, 1.5, '#3a2420'); day(1, 2.5, 3.4, 3.4, '#e8c547'); da([[3, -3], [16, -3.5], [24, 1], [15, 2], [3, 2]], '#b4b0c4'); da([[4, -2], [17, -2.4], [21, 0], [5, -0.6]], sang || '#f4f0ff'); tua(-5, '#d94f4f'); break;
    case 'gam': day(-5, 1, 1.7, 1.7, '#4a3424'); day(1, 2, 2.6, 2.6, '#8a7a60'); da([[2, -3], [8, -3.6], [11, -2], [18, 0], [10, 3], [2, 2.4]], '#6a6876'); da([[4, -1.6], [12, -1], [15, 0], [5, 0.4]], sang || '#c2c0d0'); break;
    case 'cauLiem': day(-12, 36, 1.4, 1.4, '#6a4028'); day(34, 37, 2.6, 2.6, '#e8c547'); B.xuong(...P(37), ...P(46, -2), 1.8, 1.4, '#a8a4b8'); B.xuong(...P(46, -2), ...P(45, 8), 1.4, 1.2, '#a8a4b8'); B.xuong(...P(45, 8), ...P(38, 10), 1.2, 0.4, sang || '#e8e4f0'); break;
    case 'duc': day(-8, 8, 2.4, 2.4, '#6a4028'); day(-10, -8, 3.2, 3.2, '#8a5a30'); day(8, 10, 3, 3, '#e8c547'); day(10, 22, 1.8, 1.8, '#8a8698'); da([[20, -3], [27, -3], [27, 3], [20, 1.8]], sang || '#d8d4e4'); break;
    case 'kiem': day(-5, 1, 1.4, 1.4, '#5a1c20'); day(1, 2.5, 3.8, 3.8, '#e8c547'); da([[3, -1.8], [28, -1.6], [34, 0], [28, 1.6], [3, 1.8]], '#c8c4d8'); da([[4, -0.4], [29, -0.3], [29, 0.4], [4, 0.5]], sang || '#ffffff'); tua(-5, '#ffd877'); break;
    case 'day': { let px = x, py = y; const gian = s.gian || 0; for (let i = 1; i <= 10; i++) { const l = i * (3.4 + gian * 2), b = Math.sin(i * 0.9 + t * 9) * (1 - gian) * 2.5 + (1 - gian) * i * i * 0.09; const q = P(l, b); B.xuong(px, py, ...q, 1.3, 1.3, i % 2 ? '#c2a468' : '#8a7040'); [px, py] = q; } B.elip(px, py, 2.6, 2.6, sang || '#6a5430'); break; }
    case 'liem': day(-6, 12, 1.6, 1.6, '#6a4028'); day(12, 14, 2.4, 2.4, '#e8c547'); B.xuong(...P(14), ...P(24, -3), 2, 1.8, '#a8a4b8'); B.xuong(...P(24, -3), ...P(29, 5), 1.8, 1.2, '#b4b0c4'); B.xuong(...P(29, 5), ...P(24, 12), 1.2, 0.3, sang || '#f4f0ff'); break;
    case 'phu': for (let i = 2; i >= 0; i--) { da([[2 + i * 1.5, -6 - i * 2], [9 + i * 1.5, -6 - i * 2], [13 + i * 1.5, 5 - i * 2], [6 + i * 1.5, 5 - i * 2]], i ? '#c8a838' : '#f0d860'); } da([[6, -3], [8, -3], [10, 3], [8, 3]], sang || '#c0342c'); break;
    case 'gay': day(-10, 36, 1.7, 1.5, '#8a6a34'); for (const l of [2, 16, 28]) day(l, l + 1, 2.2, 2.2, '#4a3418'); B.elip(...P(40), 4, 4, '#3fbf8f'); B.elip(...P(40), 2, 2, sang || '#c8ffe8'); tua(34, '#d8354a'); break;
    case 'nonLa': { const [ax, ay] = P(9); B.da([[ax - 12, ay + 3], [ax, ay - 6], [ax + 12, ay + 3]], '#e8dca8'); B.da([[ax, ay - 6], [ax + 12, ay + 3], [ax + 2, ay + 3]], '#c8b878'); B.xuong(ax - 12, ay + 3, ax + 12, ay + 3, 0.8, 0.8, sang || '#8a7a44'); break; }
    case 'quat': { const mo = s.st === 'danh' ? 1.05 : 0.5, nan = (g2, r) => [x + Math.cos(ga + g2) * r, y + Math.sin(ga + g2) * r]; const vanh = [-1, -0.6, -0.2, 0.2, 0.6, 1].map((k) => nan(k * mo, 21)); B.da([[x, y], ...vanh], '#efe8d8'); for (let i = 0; i < 5; i++) B.xuong(...vanh[i], ...vanh[i + 1], 1.2, 1.2, sang || '#d8354a'); for (const k of [-1, -0.5, 0, 0.5, 1]) B.xuong(x, y, ...nan(k * mo, 19), 0.6, 0.6, '#7a4a2c'); B.elip(x, y, 2, 2, '#e0b24c'); break; }
    case 'den': { day(-6, 26, 1.2, 1.2, '#6a4028'); const [ax, ay] = P(27); const l = Math.sin(t * 4) * 1.5; B.xuong(ax, ay, ax + l, ay + 5, 0.5, 0.5, '#2a1810'); B.elip(ax + l, ay + 11, 6, 6, '#e8472c'); B.elip(ax + l, ay + 11, 3.4, 4.4, '#ff9a3c'); B.elip(ax + l, ay + 11, 1.6, 2.4, sang || '#fff0b0'); B.diem(ax + l - 4, ay + 4, '#e8b450', 9, 2); B.diem(ax + l - 4, ay + 16, '#e8b450', 9, 2); break; }
    case 'chuong': { day(-2, 8, 1.3, 1.3, '#6a4028'); const [ax, ay] = P(12); B.da([[ax - 4, ay - 6], [ax + 4, ay - 6], [ax + 6, ay + 3], [ax + 9, ay + 8], [ax - 9, ay + 8], [ax - 6, ay + 3]], '#c8983c'); B.da([[ax - 3, ay - 5], [ax - 1, ay - 5], [ax - 3, ay + 6], [ax - 6, ay + 6]], sang || '#f4d078'); B.diem(ax - 8, ay + 5, '#8a6420', 17, 1); B.elip(ax, ay + 10, 1.8, 1.8, '#5a4018'); break; }
    case 'an': { const [ax, ay] = P(10); B.da([[ax - 6, ay - 1], [ax + 6, ay - 1], [ax + 6, ay + 8], [ax - 6, ay + 8]], '#3fbf8f'); B.da([[ax - 6, ay - 1], [ax - 2, ay - 1], [ax - 2, ay + 8], [ax - 6, ay + 8]], '#8fe8c4'); B.elip(ax, ay - 4, 3.4, 3, '#2a8a68'); B.diem(ax - 4, ay + 8, sang || '#c0342c', 9, 2); break; }
  }
}

// ---------- mũ và đồ đeo ----------
function veDau(B, sk, dx, dy, s, hon) {
  const t = s.gio, bay = Math.sin(t * 8) * 1.2 + (s.st === 'chay' ? 5 : s.st === 'nhay' ? 3 : 0);
  B.elip(dx, dy, 7, 7.4, sk.da);
  B.elip(dx - 1.5, dy + 2.5, 5, 4.5, IK.pha(sk.da, '#502820', 0.14)); B.elip(dx + 1.5, dy + 1, 4.8, 4.8, IK.pha(sk.da, '#ffffff', 0.12));
  const toc = () => B.da([[dx - 8, dy + 4], [dx - 7.5, dy - 5], [dx - 1, dy - 9.5], [dx + 6, dy - 7], [dx + 8, dy - 2], [dx + 3, dy - 3.5], [dx, dy - 1], [dx - 2, dy + 3], [dx - 4, dy + 7]], sk.toc);
  const bang = (mau) => B.xuong(dx - 6.5, dy - 3, dx + 6.5, dy - 4.5, 1, 1, mau);
  IK.VE_MU[sk.mu]?.(B, dx, dy, s, sk, toc);
  switch (sk.mu) {
    case 'bui': toc(); B.elip(dx - 2, dy - 10.5, 3.6, 3.4, sk.toc); B.xuong(dx - 7, dy - 12.5, dx + 3, dy - 9, 0.7, 0.7, '#e0b24c'); bang(sk.khan); break;
    case 'giap': toc(); B.da([[dx - 8, dy - 3], [dx - 5, dy - 10], [dx + 3, dy - 11], [dx + 8, dy - 6], [dx + 8, dy - 4]], '#b8862c'); B.da([[dx - 5, dy - 9], [dx + 3, dy - 10], [dx + 5, dy - 8], [dx - 4, dy - 7]], '#f0d078'); B.xuong(dx - 1, dy - 11, dx - 4 - bay * 0.6, dy - 17, 1.4, 0.5, '#d8354a'); B.xuong(dx - 8, dy - 3, dx + 8, dy - 4, 1, 1, '#7a5418'); break;
    case 'nonSat': toc(); B.da([[dx - 10, dy - 3], [dx, dy - 13], [dx + 10, dy - 4]], '#7a7484'); B.da([[dx, dy - 13], [dx + 10, dy - 4], [dx + 3, dy - 4]], '#a8a2b4'); B.xuong(dx, dy - 13, dx - 3 - bay, dy - 18, 1.8, 0.6, '#e8843c'); break;
    case 'mien': toc(); B.da([[dx - 7, dy - 5], [dx - 8, dy - 12], [dx - 3, dy - 8], [dx, dy - 14], [dx + 3, dy - 8], [dx + 8, dy - 11], [dx + 6, dy - 5]], '#e8c547'); B.diem(dx - 1, dy - 8, '#d8354a', 2, 2); break;
    case 'khanQuan': toc(); B.da([[dx - 8, dy - 2], [dx - 6, dy - 9], [dx + 4, dy - 10], [dx + 8, dy - 4], [dx + 2, dy - 5]], sk.khan); B.xuong(dx - 7, dy - 4, dx - 13 - bay, dy - 1 + Math.sin(t * 6), 1.8, 0.8, sk.khan); break;
    case 'nonLa': toc(); B.da([[dx - 13, dy - 3], [dx, dy - 13], [dx + 13, dy - 4], [dx, dy - 5.5]], '#e8dca8'); B.da([[dx, dy - 13], [dx + 13, dy - 4], [dx + 1, dy - 5.5]], '#c8b878'); B.xuong(dx - 12, dy - 3, dx + 12, dy - 4, 0.6, 0.6, '#8a7a44'); break;
    case 'trumDau': B.da([[dx - 9, dy + 7], [dx - 8.5, dy - 7], [dx, dy - 11], [dx + 8, dy - 6], [dx + 8, dy - 2], [dx + 1, dy - 4], [dx - 1, dy + 3]], sk.ao2); B.xuong(dx - 1, dy + 3, dx + 7, dy + 3, 3, 2.4, sk.ao); B.xuong(dx - 7, dy - 6, dx - 14 - bay, dy - 3 + Math.sin(t * 7), 1.6, 0.4, sk.khan); break;
    case 'nu': toc(); B.da([[dx - 7, dy - 2], [dx - 12 - bay, dy + 8], [dx - 15 - bay * 1.3, dy + 18], [dx - 8 - bay * 0.5, dy + 12], [dx - 3, dy + 6]], sk.toc); B.elip(dx - 3, dy - 10, 3.4, 3.2, sk.toc); B.da([[dx - 6, dy - 7], [dx - 2, dy - 13], [dx + 2, dy - 8], [dx + 6, dy - 9], [dx + 5, dy - 5]], '#e8c547'); bang('#ffd877'); break;
    case 'khanVan': toc(); B.xuong(dx - 6, dy - 7, dx + 6, dy - 8, 2.8, 2.8, '#3a4a6a'); B.xuong(dx - 6, dy - 9, dx + 5, dy - 10, 1.8, 1.8, '#4a5c80'); break;
  }
  if (s.st === 'dau' || s.st === 'chet') B.diem(dx + 2, dy, '#181226', 4, 1);
  else { const nham = (t % 3.4) < 0.12; if (nham) B.diem(dx + 2, dy, '#181226', 4, 1); else { B.diem(dx + 3, dy - 1, '#181226', 2, 3); B.diem(dx + 3, dy - 1, '#ffffff'); } B.diem(dx + 2, dy - 3, '#181226', 4, 1); }
  B.diem(dx + 4, dy + 4, '#a85a58', 2, 1);
  if (sk.rau) B.da([[dx - 1, dy + 4], [dx + 7, dy + 4], [dx + 4, dy + 12 + Math.sin(t * 3)], [dx + 1, dy + 9]], '#d8d4d0');
}
// món riêng chìa hẳn ra ngoài dáng, để chỉ nhìn bóng đen cũng nhận ra hồn nào
const veDauAn = IK.VE_DAU_AN = {
  but: (B, hx, hy, vx, vy, t, bay) => { B.xuong(vx - 2, vy + 14, vx - 19, vy - 20, 2.2, 2.2, '#8a5c34'); B.da([[vx - 23, vy - 20], [vx - 27 - bay * 0.4, vy - 38], [vx - 16, vy - 25], [vx - 15, vy - 19]], '#2a1c5c'); B.elip(vx - 19, vy - 21, 3.4, 3.4, '#e0b24c'); },
  thuanThien: (B, hx, hy, vx, vy, t, bay) => { B.xuong(hx + 2, hy - 2, hx - 27, hy + 7, 2.6, 1.4, '#e8c547'); B.xuong(hx + 1, hy - 8, hx + 4, hy + 3, 1.6, 1.6, '#c0342c'); B.elip(hx - 28, hy + 8, 2.8, 2.8, '#fff0b0'); },
  yetKieu: (B, hx, hy, vx, vy, t, bay) => { B.xuong(vx + 2, vy + 14, vx - 25, vy - 9, 1.6, 1.6, '#6a7a80'); B.da([[vx - 23, vy - 12], [vx - 36, vy - 18], [vx - 27, vy - 5]], '#c8f0f4'); B.elip(vx - 10, vy + 9, 7.5, 7.5, '#c2a468').elip(vx - 10, vy + 9, 3.4, 3.4, '#104650'); },
  daTrach: (B, hx, hy, vx, vy) => { B.da([[vx - 29, vy - 4], [vx - 15, vy - 24], [vx - 1, vy - 4]], '#e8d890').xuong(vx - 29, vy - 4, vx - 1, vy - 4, 1.4, 1.4, '#b89848').xuong(vx - 15, vy - 24, vx - 19, vy - 5, 0.6, 0.6, '#b89848').xuong(vx - 15, vy - 24, vx - 9, vy - 5, 0.6, 0.6, '#b89848'); }, // nón tiên
  baTrieu: (B, hx, hy, vx, vy, t, bay) => { const q = Math.sin(t * 6) * 2.5; B.da([[vx - 1, vy - 3], [vx - 20 - bay, vy - 9 + q], [vx - 17 - bay, vy + 3], [vx - 27 - bay * 1.4, vy + 12 - q], [vx - 14 - bay, vy + 14], [vx - 21 - bay, vy + 26 + q], [vx - 2, vy + 10]], '#d94f4f'); B.xuong(vx - 1, vy - 3, vx - 20 - bay, vy - 9 + q, 0.9, 0.5, '#ffd877'); }, // áo choàng cưỡi voi
  chuDao: (B, hx, hy, vx, vy, t, bay) => { B.xuong(vx - 13, hy + 16, vx - 13, vy - 34, 1.6, 1.6, '#8a6a34'); B.elip(vx - 13, vy - 37, 5.5, 5.5, '#3fbf8f').elip(vx - 13, vy - 37, 2.4, 2.4, '#c8ffe8'); B.xuong(vx - 13, vy - 32, vx - 22 - bay, vy - 22 + Math.sin(t * 6) * 2, 1.6, 0.6, '#d8354a'); },
  anTiem: (B, hx, hy, vx, vy) => { B.elip(vx - 14, vy + 8, 11, 10, '#2c6a30').elip(vx - 15, vy + 6, 8, 7, '#4a9a44'); B.xuong(vx - 18, vy - 1, vx - 13, vy + 17, 1.2, 1.2, '#1c4a20'); B.xuong(vx - 14, vy - 2, vx - 18, vy - 8, 0.9, 0.9, '#8a6a34'); },
  chuCuoi: (B, hx, hy, vx, vy, t) => { B.da([[vx - 19, vy - 4], [vx - 5, vy - 5], [vx - 5, vy + 16], [vx - 16, vy + 15]], '#a87840'); for (const [x, y, r] of [[-19, -10, 6], [-12, -17, 7], [-23, -19, 5], [-6, -10, 4.5]]) B.elip(vx + x + Math.sin(t * 3 + y) * 0.8, vy + y, r, r * 0.8, '#5a9a3c').elip(vx + x - 1, vy + y - 1, r * 0.5, r * 0.4, '#8ac858'); },
};
function veLung(B, sk, hx, hy, vx, vy, s, hon) { // đồ đeo sau lưng, có chuyển động trễ
  const t = s.gio, bay = Math.sin(t * 8) * 2 + (s.st === 'chay' ? 8 : s.st === 'nhay' || s.st === 'roi' ? 6 : s.st === 'ne' ? 12 : 0);
  veDauAn[hon?.id]?.(B, hx, hy, vx, vy, t, bay);
  switch (sk.deo) {
    case 'choang': B.da([[vx - 3, vy - 2], [vx + 3, vy - 1], [hx - 4 - bay, hy + 12 + Math.sin(t * 6) * 1.5], [hx - 12 - bay * 1.6, hy + 8 + Math.sin(t * 6 + 1) * 2], [hx - 9 - bay, hy - 2]], sk.ao2); break;
    case 'mai': B.elip(vx - 7, vy + 5, 6, 8, '#6a7a3c'); B.elip(vx - 8, vy + 4, 4, 6, '#8a9a50'); B.xuong(vx - 11, vy + 2, vx - 4, vy + 8, 0.6, 0.6, '#3c4820'); break;
    case 'bao': B.da([[vx - 3, vy - 2], [vx + 2, vy], [hx - 6 - bay, hy + 16], [hx - 14 - bay * 1.3, hy + 11]], '#c0342c'); B.xuong(vx - 3, vy - 1, hx - 7 - bay, hy + 14, 0.6, 0.6, '#ffd877'); break;
    case 'khan': B.xuong(vx - 4, vy, vx - 12 - bay, vy + 6 + Math.sin(t * 6) * 2, 2.2, 1.6, sk.khan); B.xuong(vx - 12 - bay, vy + 6 + Math.sin(t * 6) * 2, vx - 18 - bay * 1.5, vy + 4 + Math.sin(t * 6 + 1.4) * 3, 1.6, 0.5, sk.khan); break;
    case 'lua': for (const d of [0, 1]) B.xuong(vx - 3, vy + d * 4, vx - 17 - bay * 1.4, vy + 2 + d * 9 + Math.sin(t * 7 + d * 2) * 3, 2, 0.5, d ? '#ffd877' : '#d94f4f'); break;
    case 'gui': B.da([[vx - 12, vy + 1], [vx - 3, vy], [vx - 3, vy + 13], [vx - 10, vy + 12]], '#a87840'); for (let i = 0; i < 3; i++) B.xuong(vx - 11, vy + 3 + i * 4, vx - 3, vy + 3 + i * 4, 0.5, 0.5, '#6a4824'); B.elip(vx - 8, vy - 1, 3, 2.4, '#5a9a3c'); break;
    case 'bi': B.elip(vx - 7, vy + 8, 5.5, 5.5, '#3a7a3c'); B.xuong(vx - 9, vy + 3, vx - 6, vy + 13, 0.7, 0.7, '#1c4a20'); break;
    case 'day': B.elip(vx - 6, vy + 8, 4.6, 4.6, '#c2a468'); B.elip(vx - 6, vy + 8, 2.2, 2.2, sk.ao2); break;
    case 'gay': B.xuong(vx - 9, vy - 8, vx - 3, vy + 18, 1, 1, '#8a6a34'); B.elip(vx - 9, vy - 9, 2.6, 2.6, '#3fbf8f'); break;
    case 'riu': B.xuong(vx - 10, vy - 5, vx - 2, vy + 14, 1, 1, '#6a4028'); B.da([[vx - 14, vy - 6], [vx - 8, vy - 8], [vx - 7, vy - 2], [vx - 12, vy - 1]], '#8a8698'); break;
    case 'giap': B.elip(vx - 2, vy + 1, 4, 3.4, '#8a8698'); break;
    case 'nghien': B.elip(hx - 8, hy - 2, 3.6, 4.4, '#5a3a2c'); B.diem(hx - 9, hy - 8, '#c9a25a', 3, 2); break;
  }
}

// ---------- dựng cả người ----------
const NG = IK.pix(160, 132, 70, 108);
function nguoi(s) {
  const hon = s.hon, tp = hon.id !== 'npc' && IK.TRANG_PHUC[IK.Save.d.trangPhuc]?.mau, sk = tp ? { ...hon.skin, ...tp } : hon.skin, B = NG;
  const p = tuThe(s);
  B.xoa();
  const hx = 0, hy = p.hong;
  const co = huong(hx, hy, PI - p.nghieng, 19);
  const vai = [tron(hx, co[0], 0.82), tron(hy, co[1], 0.82)];
  const tranTay = !!sk.tran;
  const chan = (goc, lech, toi) => {
    const goi = huong(hx + lech, hy + 1, goc[0], 12), co2 = huong(goi[0], goi[1], goc[1], 12);
    if (s.st === 'chay') co2[1] = Math.min(co2[1], 0); // chân chạy không lún xuống sàn
    B.xuong(hx + lech, hy + 1, goi[0], goi[1], 3.8, 3, toi ? IK.pha(sk.quan, '#000000', 0.3) : sk.quan);
    B.xuong(goi[0], goi[1], co2[0], co2[1], 3, 2.4, toi ? IK.pha(sk.quan, '#000000', 0.5) : IK.pha(sk.quan, '#000000', 0.22));
    B.xuong(tron(goi[0], co2[0], 0.45), tron(goi[1], co2[1], 0.45), co2[0], co2[1], 2.8, 2.6, toi ? '#4a4038' : sk.mu === 'mien' || sk.mu === 'nonSat' ? '#c8a048' : '#8d7b62');
    B.xuong(co2[0] - 1, co2[1] + 0.5, co2[0] + 4, co2[1] + 0.5, 2.2, 1.6, '#15101a');
  };
  const ga = p.a;
  const ban = [vai[0] + Math.cos(ga) * p.voi * 0.75 + 3, vai[1] + p.tayY + Math.sin(ga) * p.voi * 0.6];
  const tay = (den, sang) => {
    const gx = (vai[0] + den[0]) / 2 - 2.5, gy = (vai[1] + den[1]) / 2 + 2.5;
    const ao = sang ? IK.pha(sk.ao, '#ffffff', 0.12) : sk.ao2;
    B.xuong(vai[0], vai[1], gx, gy, 3.6, 3, tranTay ? (sang ? sk.da : IK.pha(sk.da, '#000000', 0.25)) : ao);
    B.xuong(gx, gy, den[0], den[1], 3.2, 2.4, tranTay ? (sang ? sk.da : IK.pha(sk.da, '#000000', 0.25)) : ao);
    if (!tranTay) B.da([[gx - 2, gy], [gx + 3, gy + 1], [(gx + den[0]) / 2 - 1, (gy + den[1]) / 2 + 8]], sang ? sk.ao : sk.ao2);
    else B.xuong(tron(gx, den[0], 0.6), tron(gy, den[1], 0.6), tron(gx, den[0], 0.8), tron(gy, den[1], 0.8), 2.8, 2.8, sk.vien);
    B.elip(den[0], den[1], 2.3, 2.3, sang ? sk.da : IK.pha(sk.da, '#000000', 0.25));
  };
  const bay = Math.sin(s.gio * 8) * 1.5 + (s.st === 'chay' ? 6 : s.st === 'nhay' ? 4 : 0);
  const cam = s.vk.cam;
  const vs = { ...s, keo: 0, gian: 0 };
  if (s.st === 'danh') { const m = s.move; if (m.keoCung) vs.keo = s.ti < m.tu ? em(s.ti / m.tu) : 0; if (m.vet === 'day') vs.gian = s.ti > m.tu && s.ti < m.den + 0.1 ? 1 : 0; }
  if (s.st === 'chieu' && (s.dang === 'ban' || s.dang === 'banLen')) vs.keo = s.ti < 0.5 ? s.ti * 2 : 0;
  veLung(B, sk, hx, hy, vai[0], vai[1], s, hon);
  if (p.cat) veVuKhi(B, cam, vai[0] - 7, vai[1] + 7, -2.05, s.gio, vs);
  const doi = s.vk.doi && !p.cat;
  const tayPhu = p.h2 || (cam === 'cung' || cam === 'na' ? [ban[0] - 2 - vs.keo * 11, ban[1]] : cam === 'quat' || cam === 'an' || cam === 'den' ? [vai[0] - 4, vai[1] + 13] : doi ? [ban[0] - 9, ban[1] + 3] : [ban[0] - Math.cos(ga) * 7 - 2, ban[1] - Math.sin(ga) * 7 + 1 + (p.gayTay || 0)]);
  if (doi) veVuKhi(B, cam, tayPhu[0], tayPhu[1], s.st === 'danh' ? (s.move.xoay ? ga + PI : ga * 0.6 + 1.2) : ga + 0.5, s.gio, vs);
  tay(tayPhu, false);
  chan(p.sau, -2, true);
  B.da([[hx - 4, hy - 4], [hx + 2, hy - 4], [hx - 4 - bay, hy + 12], [hx - 10 - bay * 1.4, hy + 9]], sk.ao2);
  chan(p.truoc, 2, false);
  B.xuong(hx, hy - 1, vai[0], vai[1], 5.6, 6.6, tranTay ? sk.da : sk.ao);
  B.xuong(hx - 2, hy - 3, vai[0] - 2, vai[1] + 1, 3, 3.6, tranTay ? IK.pha(sk.da, '#502820', 0.2) : IK.pha(sk.ao, '#000000', 0.2));
  if (tranTay) { // áo ngắn, hở ngực
    B.xuong(vai[0] - 3, vai[1], hx - 3, hy - 2, 3.4, 4, sk.ao); B.xuong(vai[0] + 4, vai[1] - 2, hx + 4, hy - 4, 1.6, 2, sk.ao);
  }
  B.da([[hx - 6, hy - 3], [hx + 6, hy - 3], [hx + 8 - bay * 0.3, hy + 9], [hx + 2, hy + 7], [hx - 3 - bay * 0.6, hy + 10], [hx - 7 - bay * 0.6, hy + 7]], sk.ao);
  B.da([[hx + 1, hy - 2], [hx + 4, hy - 2], [hx + 5 - bay * 0.3, hy + 9], [hx + 2, hy + 7]], sk.vien);
  if (!tranTay) B.xuong(vai[0] + 4, vai[1] - 3, hx + 3, hy - 5, 1.2, 1.2, sk.vien);
  if (hon.id === 'phuDong' || hon.id === 'thuanThien' || hon.id === 'no') { B.xuong(vai[0] - 3, vai[1] + 3, vai[0] + 4, vai[1] + 2, 2, 2, '#b8b0c0'); for (let i = 0; i < 3; i++) B.diem(tron(hx, vai[0], 0.3 + i * 0.2) + 1, tron(hy, vai[1], 0.3 + i * 0.2), '#e8d890', 3, 1); }
  B.xuong(hx - 5.5, hy - 3, hx + 5.5, hy - 4, 2, 2, '#b98a2e'); B.diem(hx - 4, hy - 5, '#ffd877', 9, 1);
  B.xuong(hx + 3, hy - 3, hx + 4 - bay * 0.5, hy + 6, 1.1, 0.8, sk.khan); B.elip(hx + 4 - bay * 0.5, hy + 8, 2, 2.4, '#e0b24c');
  veDau(B, sk, co[0] + 1 + p.dauX, co[1] - 6 + p.dauY, s, hon);
  B.xuong(co[0] - 4, co[1] + 1, co[0] + 4, co[1], 2.6, 2.6, sk.khan); B.diem(co[0] - 3, co[1] - 1, IK.pha(sk.khan, '#ffffff', 0.3), 6, 1);
  let tayX = ban[0], tayY_ = ban[1];
  if (p.mieng || (s.st === 'danh' && s.move.mieng)) { tayX = co[0] + 8; tayY_ = co[1] - 2; }
  if (!p.cat) veVuKhi(B, cam, tayX, tayY_, ga, s.gio, vs);
  if (!p.cat) IK.VE_TIEN?.(B, s, tayX, tayY_, ga, DAI[cam]);
  tay(p.h1 || [tayX, tayY_], true);
  if (s.st === 'nghi') doNghi(B, hon.idle || hon.id, s.gio);
  B.xong('#0b0816', IK.pha(hon.mau, '#ffffff', 0.45), null, s.trang);
  s.dauVk = [tayX + Math.cos(ga) * DAI[cam], tayY_ + Math.sin(ga) * DAI[cam]];
  s.tayVk = [tayX, tayY_]; s.gocVk = ga;
  return B;
}

// vệt vung: vẽ cùng khung với tay, màu theo bậc sức mạnh
function veVet(g, s, x, y, dir, mau, tam) {
  const m = s.move;
  if (!m || !m.vet) return;
  if (m.vet === 'rieng') return IK.veNetRieng(g, s, x, y, dir);
  const ti = s.ti, het = m.den + 0.16;
  if (ti < m.tu || ti > het) return;
  const k = kep(em((ti - m.tu) / (m.den - m.tu)) + 0.15, 0, 1), tan = Math.max(0, (ti - m.den) / 0.16);
  g.save();
  g.translate(x + dir * 3, y - 18);
  g.scale(dir, 1);
  g.globalCompositeOperation = 'lighter';
  g.globalAlpha = 1 - tan;
  const r = tam;
  const liem = (a0, a1, rn, dy, col, cx = 0) => {
    g.fillStyle = col; g.beginPath();
    for (let i = 0; i <= 14; i++) { const a = a0 + (a1 - a0) * i / 14; g.lineTo(cx + Math.cos(a) * rn, Math.sin(a) * rn * 0.82); }
    for (let i = 14; i >= 0; i--) { const a = a0 + (a1 - a0) * i / 14, rt = rn - dy * Math.sin((i / 14) * PI * 0.72); g.lineTo(cx + Math.cos(a) * rt, Math.sin(a) * rt * 0.82); }
    g.fill();
  };
  const ve3 = (a0, a1, rr, day, cx) => {
    const dau = a0 + (a1 - a0) * k, duoi = a0 + (dau - a0) * Math.min(0.9, tan + 0.06);
    liem(duoi, dau, rr + 3, day + 5, mau[1], cx); liem(duoi, dau, rr + 1, day, mau[3], cx); liem(duoi, dau, rr, day * 0.4, mau[5], cx);
    g.fillStyle = '#ffffff'; g.fillRect((cx || 0) + Math.cos(dau) * rr - 1, Math.sin(dau) * rr * 0.82 - 1, 2.5, 2.5);
  };
  const day = m.manh || m.day > 150 ? 17 : 11;
  if (m.vet === 'dam') {
    const l = r * (0.4 + 0.75 * k), kd = m === MOVES.keo;
    for (const [w, c] of [[9, mau[1]], [5, mau[3]], [2, mau[6]]]) { g.fillStyle = c; g.beginPath(); g.moveTo(8, 1); g.lineTo(l * 0.7, 1 - w / 2); g.lineTo(l + (kd ? -6 : 6), 1); g.lineTo(l * 0.7, 1 + w / 2); g.fill(); }
    for (let i = 0; i < 3; i++) { g.fillStyle = mau[4]; g.fillRect(6 + i * 5, -8 + i * 7, l * 0.45, 1); }
  } else if (m.vet === 'day') {
    const l = r * (0.5 + 0.7 * k);
    g.strokeStyle = mau[3]; g.lineWidth = 3; g.beginPath(); g.moveTo(6, -6);
    g.quadraticCurveTo(l * 0.5, -16 * (1 - k), l, 0); g.stroke();
    g.strokeStyle = mau[6]; g.lineWidth = 1; g.stroke();
  } else if (m.vet === 'haiPhia') {
    ve3(-1.7, 0.7, r - 6, day); ve3(PI + 1.7, PI - 0.7, r - 6, day);
  } else if (m.vet === 'vong') {
    ve3(-PI * 0.9, PI * 1.1, r - 4, day);
  } else if (m.vet === 'nho') {
    ve3(m.a[0], m.a[1], 20, 7);
  } else {
    let a0 = m.a[0], a1 = m.a[1];
    if (Math.abs(a1 - a0) > 5.5) { const goc = a0 + (a1 - a0) * k * k; ve3(goc - 4.2, goc, r - 4, day); }
    else ve3(a0 < -3 ? -2.7 : a0, a1, r - 4, day);
  }
  g.restore();
  g.globalAlpha = 1;
  g.globalCompositeOperation = 'source-over';
}

IK.Hero = { nguoi, veVet, DANG, CHAY, veVuKhi };
})();
