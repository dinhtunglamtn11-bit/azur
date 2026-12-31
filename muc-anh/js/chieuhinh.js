// 24 biểu tượng tuyệt chiêu, vẽ trong ô 48 x 48. Dùng cho nút bấm và màn chi tiết Linh Thể.
(() => {
'use strict';
const IK = window.IK;
const PI = Math.PI;
const vien = '#0b0816';

const bo = (g) => {
  const duong = (pts, dong) => { g.beginPath(); pts.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); if (dong) g.closePath(); };
  return {
    da(mau, pts) { duong(pts, true); g.strokeStyle = vien; g.lineWidth = 3; g.stroke(); g.fillStyle = mau; g.fill(); },
    net(mau, w, pts) { duong(pts); g.strokeStyle = vien; g.lineWidth = w + 2.4; g.stroke(); g.strokeStyle = mau; g.lineWidth = w; g.stroke(); },
    tron(mau, x, y, r) { g.beginPath(); g.arc(x, y, r, 0, 7); g.strokeStyle = vien; g.lineWidth = 2.6; g.stroke(); g.fillStyle = mau; g.fill(); },
    cham(mau, x, y, r) { g.beginPath(); g.arc(x, y, r, 0, 7); g.fillStyle = mau; g.fill(); },
    cung(mau, w, x, y, r, a0, a1) { g.beginPath(); g.arc(x, y, r, a0, a1); g.strokeStyle = vien; g.lineWidth = w + 2.4; g.stroke(); g.strokeStyle = mau; g.lineWidth = w; g.stroke(); },
    bau(mau, x, y, rx, ry, a = 0) { g.beginPath(); g.ellipse(x, y, rx, ry, a, 0, 7); g.strokeStyle = vien; g.lineWidth = 2.6; g.stroke(); g.fillStyle = mau; g.fill(); },
    ten(x, y, goc, dai, mau = '#e8d8a0') { // mũi tên
      g.save(); g.translate(x, y); g.rotate(goc);
      this.net(mau, 2, [[-dai / 2, 0], [dai / 2 - 4, 0]]); this.da('#e8f4ff', [[dai / 2 + 3, 0], [dai / 2 - 5, -4], [dai / 2 - 5, 4]]);
      this.da('#d8354a', [[-dai / 2, 0], [-dai / 2 - 4, -4], [-dai / 2 + 3, -1]]); this.da('#d8354a', [[-dai / 2, 0], [-dai / 2 - 4, 4], [-dai / 2 + 3, 1]]);
      g.restore();
    },
  };
};

const HINH = IK.HINH_CHIEU = {
  longXa(c) { // nét thảo hình rồng
    c.net('#8a84f0', 6, [[5, 38], [12, 28], [20, 34], [28, 36], [32, 28], [24, 22], [20, 16], [26, 10], [35, 12]]);
    c.da('#c8c4ff', [[32, 8], [44, 10], [40, 15], [44, 19], [34, 18]]); c.cham('#ff5a3a', 37, 12, 1.8); c.net('#c8c4ff', 1.6, [[34, 8], [32, 3]]); c.net('#c8c4ff', 1.6, [[38, 9], [40, 4]]);
  },
  macHai(c) { // sóng mực, cá chép
    c.da('#3c2c8a', [[3, 44], [5, 28], [12, 16], [24, 11], [33, 15], [34, 23], [28, 20], [23, 22], [25, 30], [34, 34], [45, 32], [45, 44]]);
    c.net('#c8c4ff', 2.2, [[10, 26], [16, 17], [26, 14], [32, 17]]); c.bau('#ff8a3a', 35, 25, 6, 3.4, -0.6); c.da('#ff8a3a', [[30, 29], [27, 34], [33, 32]]); c.cham(vien, 38, 23, 1.2);
  },
  roiSat(c) { // vòng roi nung đỏ
    c.cung('#e8602c', 5, 24, 25, 15, -0.3, PI * 1.65); c.cung('#ffd060', 1.6, 24, 25, 15, 0.4, PI * 1.2);
    c.net('#6a4028', 5, [[36, 14], [44, 6]]); for (const [x, y] of [[7, 12], [6, 36], [42, 40], [24, 4]]) c.da('#ffd060', [[x, y - 3.5], [x + 2, y], [x, y + 3.5], [x - 2, y]]);
  },
  nguaSat(c) { // đầu ngựa giáp phun lửa
    c.da('#8a92a8', [[14, 44], [13, 28], [18, 16], [17, 6], [23, 12], [27, 7], [28, 14], [40, 26], [37, 33], [27, 29], [28, 44]]);
    c.net('#4a5270', 2, [[20, 17], [30, 22]]); c.cham('#ffd040', 24, 19, 2.4);
    c.da('#ff6a2a', [[38, 29], [46, 28], [42, 33], [47, 38], [36, 36], [33, 31]]); c.da('#ffd060', [[37, 31], [42, 32], [37, 34]]); c.da('#d8354a', [[14, 30], [5, 22], [12, 22], [6, 12], [18, 17]]);
  },
  kiemKhi(c) { // lưỡi sáng cong
    c.da('#ffd860', [[10, 6], [28, 10], [40, 24], [28, 38], [10, 42], [22, 32], [27, 24], [22, 16]]);
    c.net('#fffbe0', 2.4, [[16, 9], [31, 16], [36, 24], [31, 32], [16, 39]]); for (const y of [15, 24, 33]) c.net('#ffd860', 2, [[3, y], [14, y]]);
  },
  hoanKiem(c) { // gươm và rùa vàng
    c.bau('#c8902c', 24, 36, 16, 8); c.bau('#ffd060', 24, 34, 10, 5); c.tron('#c8902c', 42, 35, 4); c.cham(vien, 43, 34, 1);
    c.da('#e8f4ff', [[24, 2], [28, 8], [27, 25], [21, 25], [20, 8]]); c.net('#ffd060', 3.5, [[15, 27], [33, 27]]); c.net('#8a5434', 3.5, [[24, 28], [24, 33]]);
  },
  xuyenVan(c) { // tên khoan mây
    for (const [x, y, r] of [[30, 14, 6], [36, 18, 5], [16, 30, 6], [23, 35, 5]]) c.tron('#c8d8f0', x, y, r);
    c.ten(23, 25, -PI / 4, 32);
  },
  lienChau(c) { // mai rùa sáng, ba tên xoè quạt
    for (const [a, x, y] of [[-0.55, 31, 13], [0, 33, 24], [0.55, 31, 35]]) c.ten(x, y, a, 16);
    c.da('#c8902c', [[4, 24], [8, 13], [16, 11], [18, 24], [16, 37], [8, 35]]); c.net('#ffe890', 1.6, [[8, 19], [14, 24], [8, 29]]);
  },
  banDaiBang(c) { // tên kèm lông chim xoáy
    c.ten(24, 24, -PI / 4, 34, '#c8a060');
    for (const [x, y, a] of [[13, 13, 0.5], [34, 33, -0.6], [38, 22, 1.3]]) { c.bau('#e8d8b0', x, y, 7, 2.6, a); c.net('#8a6a40', 0.8, [[x - Math.cos(a) * 6, y - Math.sin(a) * 6], [x + Math.cos(a) * 6, y + Math.sin(a) * 6]]); }
  },
  nieuCom(c) { // niêu cơm bốc khói
    c.net('#f4ecd8', 2.4, [[18, 15], [15, 10], [19, 6], [16, 2]]); c.net('#f4ecd8', 2.4, [[30, 15], [33, 10], [29, 6], [32, 2]]);
    c.da('#8a5438', [[9, 24], [39, 24], [42, 33], [36, 43], [12, 43], [6, 33]]); c.net('#b87850', 4, [[8, 24], [40, 24]]);
    for (const [x, y] of [[17, 20], [24, 18], [31, 20]]) c.tron('#ffffff', x, y, 4);
  },
  saoVong(c) { // vòng sóng và nốt nhạc
    for (const r of [9, 16, 23]) c.cung('#8fe0ff', 2.2, 8, 30, r, -1.1, 0.7);
    c.bau('#ffffff', 28, 15, 4, 3, -0.4); c.net('#ffffff', 2, [[31.5, 14], [31.5, 3], [39, 6]]); c.bau('#ffffff', 8, 30, 4.5, 3.5, -0.4); c.net('#ffffff', 2, [[12, 29], [12, 15]]);
  },
  khucSau(c) { // mưa lất phất, lá rơi
    for (const [x, y] of [[10, 4], [22, 8], [36, 3], [6, 22], [40, 18], [30, 22]]) c.net('#80b0e0', 1.8, [[x, y], [x - 4, y + 10]]);
    c.da('#c87838', [[13, 36], [21, 27], [33, 29], [36, 38], [25, 44], [17, 42]]); c.net('#6a3c1c', 1.4, [[14, 41], [33, 31]]);
  },
  daHanh(c) { // tan thành đom đóm
    c.da('#1c2c5a', [[14, 44], [17, 24], [24, 10], [31, 22], [27, 30], [33, 44]]); c.da('#2a3c78', [[20, 14], [28, 12], [29, 21], [23, 23]]);
    for (const [x, y, r] of [[36, 10, 3], [41, 22, 2.4], [35, 30, 2], [43, 34, 1.6], [39, 42, 2.6], [30, 5, 1.8], [9, 14, 2]]) { c.cham('rgba(190,255,120,.35)', x, y, r * 2.2); c.cham('#e8ff90', x, y, r); }
  },
  tanAnh(c) { // hai bóng chàm mắt sáng
    for (const [dx, m] of [[-8, '#3a4a8a'], [7, '#141c48']]) { c.da(m, [[24 + dx - 10, 45], [24 + dx - 8, 24], [24 + dx - 3, 16], [24 + dx + 5, 17], [24 + dx + 9, 26], [24 + dx + 10, 45]]); c.tron(m, 24 + dx + 1, 12, 7.5); }
    c.cham('#60f0ff', 30, 11, 2); c.cham('#60f0ff', 36, 12, 1.7);
  },
  luotSong(c) { // vệt nước hai bên
    c.da('#2aa8c8', [[4, 8], [22, 17], [38, 22], [20, 20]]); c.da('#2aa8c8', [[4, 40], [22, 31], [38, 26], [20, 28]]);
    c.da('#c8f4ff', [[26, 14], [46, 24], [26, 34], [31, 24]]); for (const y of [17, 24, 31]) c.net('#80e0f0', 2, [[5, y], [17, y]]);
  },
  docTho(c) { // đất nứt, cột đất phun
    c.da('#6a4a30', [[3, 34], [17, 31], [24, 37], [31, 31], [45, 34], [45, 45], [3, 45]]); c.net(vien, 2, [[10, 36], [18, 41], [24, 37], [30, 42], [38, 37]]);
    c.da('#a87848', [[17, 31], [19, 14], [24, 6], [29, 15], [31, 31], [24, 36]]); for (const [x, y, r] of [[11, 20, 3.5], [38, 16, 3], [33, 7, 2.4], [13, 9, 2]]) c.da('#c8985c', [[x - r, y], [x, y - r], [x + r, y + 1], [x, y + r]]);
  },
  songKiemPhong(c) { // hai kiếm, hai vòng lụa đỏ
    c.cung('#e8384c', 3.5, 24, 24, 19, -1.2, 1.2); c.cung('#e8384c', 3.5, 24, 24, 19, PI - 1.2, PI + 1.2);
    for (const s of [-1, 1]) { c.net('#e8f4ff', 3.5, [[24 - s * 11, 36], [24 + s * 12, 9]]); c.net('#ffd060', 3, [[24 - s * 13, 29], [24 - s * 5, 36]]); }
  },
  voiTran(c) { // đầu voi chiến, đất rung
    c.bau('#8a92a0', 11, 21, 8, 11, -0.2); c.bau('#8a92a0', 37, 21, 8, 11, 0.2); c.bau('#a8b0bc', 24, 19, 12, 13);
    c.net('#a8b0bc', 7, [[24, 24], [24, 36], [29, 40]]); c.net('#fff4d8', 3, [[18, 29], [14, 37], [9, 36]]); c.net('#fff4d8', 3, [[30, 29], [35, 36], [40, 33]]);
    c.da('#d8354a', [[18, 8], [24, 4], [30, 8], [24, 15]]); c.cham(vien, 19, 19, 1.8); c.cham(vien, 29, 19, 1.8); c.net('#c8985c', 2.4, [[5, 45], [14, 42], [22, 46], [32, 43], [43, 45]]);
  },
  nonThan(c) { // nón lá toả ngọc
    for (let i = 0; i < 7; i++) { const a = PI + 0.25 + i * (PI - 0.5) / 6; c.net('#7dffc8', 2, [[24 + Math.cos(a) * 18, 30 + Math.sin(a) * 18], [24 + Math.cos(a) * 24, 30 + Math.sin(a) * 24]]); }
    c.da('#e8dca8', [[4, 32], [24, 12], [44, 32], [24, 37]]); c.da('#c8b878', [[24, 12], [44, 32], [24, 37]]); c.net('#8a7a44', 1.4, [[14, 27], [24, 29], [34, 27]]); c.net('#3fbf8f', 2.4, [[12, 34], [18, 44], [30, 44], [36, 34]]);
  },
  gayTran(c) { // gậy cắm, trận đồ tròn
    c.bau('#1c5a48', 24, 37, 21, 9); g2(c, '#7dffc8', 24, 37, 14, 5.5);
    for (let i = 0; i < 6; i++) { const a = i * PI / 3; c.cham('#c8ffe8', 24 + Math.cos(a) * 18, 37 + Math.sin(a) * 7, 1.6); }
    c.net('#8a6a34', 4, [[24, 37], [24, 10]]); c.tron('#3fbf8f', 24, 8, 6); c.cham('#e8fff4', 22, 6, 2); c.net('#d8354a', 2.4, [[24, 15], [32, 19], [30, 24]]);
  },
  muaHat(c) { // hạt đen nảy, mầm nhú
    for (const [x, y, a] of [[11, 9, 0.5], [26, 5, -0.4], [39, 13, 0.7], [17, 22, -0.6], [33, 25, 0.3]]) { c.bau('#241820', x, y, 3, 5, a); c.cham('#e8708a', x - 1, y - 1.5, 1.2); }
    c.net('#5aaa3c', 3, [[24, 45], [24, 35]]); c.da('#7ac850', [[24, 37], [13, 30], [15, 39]]); c.da('#7ac850', [[24, 35], [35, 28], [34, 38]]); c.net('#8a6a40', 3, [[9, 45], [39, 45]]);
  },
  duaLan(c) { // dưa vỡ ruột đỏ
    c.bau('#2c6a30', 24, 26, 19, 17); c.bau('#f0f4d0', 27, 24, 14, 13); c.bau('#e8384c', 27, 24, 11.5, 10.5);
    for (const [x, y] of [[22, 20], [31, 21], [26, 26], [20, 27], [32, 29]]) c.bau('#241820', x, y, 1.2, 2, 0.4);
    c.net('#7ac850', 2.4, [[8, 17], [6, 27], [10, 37]]); c.net('#e8384c', 2, [[40, 8], [45, 4]]); c.net('#e8384c', 2, [[43, 18], [47, 17]]);
  },
  riuCui(c) { // rìu xoay, dăm gỗ
    c.cung('#f4e8c8', 2, 24, 24, 20, 0.2, 2.1); c.cung('#f4e8c8', 2, 24, 24, 20, PI + 0.2, PI + 2.1);
    c.net('#8a5434', 4.5, [[13, 37], [33, 13]]); c.da('#b8bcc8', [[25, 8], [36, 4], [42, 14], [41, 24], [34, 17], [28, 16]]); c.net('#f0f4ff', 1.8, [[36, 8], [40, 20]]);
    for (const [x, y] of [[9, 14], [38, 38], [27, 42]]) c.da('#c89a60', [[x, y - 3], [x + 4, y], [x - 1, y + 3]]);
  },
  gocDa(c) { // gốc đa và trăng non
    c.da('#6a4a30', [[18, 24], [30, 24], [28, 36], [38, 45], [28, 42], [24, 46], [20, 42], [9, 45], [20, 36]]); c.net('#8a6a44', 1.6, [[14, 20], [13, 38]]); c.net('#8a6a44', 1.6, [[34, 20], [35, 36]]);
    for (const [x, y, r] of [[13, 19, 8], [35, 19, 8], [24, 13, 10]]) c.tron('#3a8a40', x, y, r); c.cham('#8ac858', 20, 10, 3);
    c.da('#fff0b0', [[37, 2], [44, 5], [45, 12], [41, 16], [42, 9], [39, 5]]);
  },
};
function g2(c, mau, x, y, rx, ry) { const pts = []; for (let i = 0; i <= 20; i++) pts.push([x + Math.cos(i * PI / 10) * rx, y + Math.sin(i * PI / 10) * ry]); c.net(mau, 1.4, pts); }

IK.HINH_CHIEU = HINH;

// ---------- biểu tượng các nút bấm ----------
const nguoiTe = (c, mau) => c.da(mau, [[17, 45], [20, 30], [16, 24], [21, 16], [29, 18], [33, 27], [30, 30], [27, 25], [28, 34], [36, 44], [30, 46], [24, 36], [23, 46]]);
const NUT = {
  danh(c) { // lưỡi đao vung
    c.cung('#ffd0a0', 3, 20, 28, 19, -1.9, 0.5); c.da('#e8f4ff', [[14, 30], [36, 6], [43, 4], [41, 12], [19, 35]]); c.net('#d8ac5c', 4, [[10, 28], [21, 39]]); c.net('#8a5434', 4.5, [[13, 35], [6, 43]]);
  },
  nhay(c) { c.da('#8fe0ff', [[24, 4], [40, 22], [31, 22], [31, 30], [17, 30], [17, 22], [8, 22]]); c.net('#f4ecd8', 3, [[13, 37], [24, 33], [35, 37]]); c.net('#c8b890', 3, [[9, 45], [39, 45]]); },
  ne(c) { nguoiTe(c, '#c8f4ff'); c.tron('#c8f4ff', 30, 11, 6); for (const [y, x] of [[14, 3], [26, 2], [37, 5]]) c.net('#80d8f0', 2.4, [[x, y], [x + 10, y]]); },
  doi(c) { // hai hồn xoay chỗ
    c.cung('#7dffa0', 4, 24, 24, 17, -2.7, -0.5); c.da('#7dffa0', [[44, 11], [40, 25], [31, 16]]); c.cung('#e8b450', 4, 24, 24, 17, 0.44, 2.64); c.da('#e8b450', [[4, 37], [8, 23], [17, 32]]);
    c.tron('#f4ecd8', 24, 24, 6); c.cham(vien, 22, 23, 1.3); c.cham(vien, 26, 23, 1.3);
  },
  binh(c) { c.tron('#e8405a', 24, 32, 13); c.tron('#e8405a', 24, 16, 7); c.net('#d8ac5c', 4, [[19, 21], [29, 21]]); c.da('#8a5434', [[21, 5], [27, 5], [28, 10], [20, 10]]); c.cham('#ffb0bc', 19, 28, 3.5); c.net('#ffffff', 2.4, [[21, 34], [29, 34]]); c.net('#ffffff', 2.4, [[25, 30], [25, 38]]); },
  cauCa(c) { c.net('#c29a6a', 3, [[6, 44], [36, 6]]); c.net('#f4ecd8', 1, [[36, 6], [38, 27]]); c.bau('#ff8a3a', 34, 36, 9, 5.5); c.da('#ff8a3a', [[42, 36], [47, 30], [47, 42]]); c.cham(vien, 30, 34.5, 1.4); },
  giatCan(c) { c.net('#c29a6a', 3, [[6, 44], [14, 18], [34, 6]]); c.net('#f4ecd8', 1.2, [[34, 6], [34, 24]]); c.bau('#ff8a3a', 34, 32, 5, 8); c.da('#ff8a3a', [[34, 39], [28, 46], [40, 46]]); c.cham(vien, 34, 28, 1.4); c.net('#ffd877', 3, [[44, 8], [44, 20]]); c.cham('#ffd877', 44, 26, 2); },
  nghi(c) { c.net('#8a5434', 4, [[7, 34], [41, 34]]); c.net('#8a5434', 3.5, [[12, 36], [12, 45]]); c.net('#8a5434', 3.5, [[36, 36], [36, 45]]); c.tron('#f4ecd8', 16, 18, 6); c.da('#6a78d8', [[10, 32], [13, 25], [22, 24], [32, 28], [39, 27], [40, 32]]); c.net('#c8ecff', 2, [[29, 8], [36, 8], [29, 16], [36, 16]]); },
  cua(c) { c.da('#8a5434', [[10, 45], [10, 8], [30, 4], [30, 45]]); c.cham('#ffd877', 25, 26, 2.4); c.da('#7dffa0', [[30, 22], [38, 22], [38, 16], [47, 26], [38, 36], [38, 30], [30, 30]]); },
  tuDo(c) { c.da('#a8683c', [[8, 6], [40, 6], [40, 42], [8, 42]]); c.net('#5a3424', 2, [[24, 8], [24, 40]]); c.cham('#ffd877', 20, 24, 2.4); c.cham('#ffd877', 28, 24, 2.4); c.net('#5a3424', 3, [[11, 43], [11, 47]]); c.net('#5a3424', 3, [[37, 43], [37, 47]]); },
  sach(c) { c.da('#f4e8c8', [[4, 11], [15, 8], [24, 13], [33, 8], [44, 11], [44, 39], [33, 36], [24, 41], [15, 36], [4, 39]]); c.net('#8a6a40', 2, [[24, 14], [24, 40]]); for (const y of [18, 24, 30]) { c.net('#8a3c28', 1.2, [[9, y], [19, y + 1]]); c.net('#8a3c28', 1.2, [[29, y + 1], [39, y]]); } },
  but(c) { c.da('#f4e8c8', [[6, 28], [42, 28], [40, 44], [8, 44]]); c.net('#1a1040', 2, [[12, 36], [20, 33], [26, 39], [34, 35]]); c.net('#c29a6a', 4.5, [[40, 4], [24, 22]]); c.da('#1a1040', [[26, 20], [21, 18], [15, 30], [29, 24]]); },
  honDai(c) { c.da('#8fe0ff', [[24, 3], [34, 18], [36, 28], [30, 34], [18, 34], [12, 28], [15, 17], [20, 20]]); c.cham('#ffffff', 24, 26, 5); c.da('#d8354a', [[8, 37], [40, 37], [37, 45], [11, 45]]); c.net('#ffd877', 2.4, [[9, 37], [39, 37]]); },
  tranh(c) { c.da('#e8c060', [[5, 8], [43, 8], [43, 40], [5, 40]]); c.da('#f4e8c8', [[9, 12], [39, 12], [39, 36], [9, 36]]); c.cham('#d8354a', 31, 19, 4); c.da('#3a7a5c', [[10, 35], [20, 20], [27, 30], [31, 26], [38, 35]]); },
  trangTri(c) { c.net('#f4ecd8', 1.4, [[24, 2], [24, 9]]); c.da('#e8b430', [[16, 9], [32, 9], [30, 13], [18, 13]]); c.bau('#e8384c', 24, 25, 14, 13); c.net('#ffd877', 1.4, [[18, 15], [15, 25], [18, 35]]); c.net('#ffd877', 1.4, [[30, 15], [33, 25], [30, 35]]); c.da('#e8b430', [[18, 37], [30, 37], [30, 40], [18, 40]]); c.net('#e8384c', 2.4, [[24, 41], [24, 47]]); },
  nuoc(c) { c.da('#6ac8ff', [[24, 3], [35, 20], [31, 28], [24, 30], [17, 28], [13, 20]]); c.cham('#e8f8ff', 20, 21, 3); c.da('#a8683c', [[8, 33], [40, 33], [35, 45], [13, 45]]); c.net('#d8a878', 3, [[9, 33], [39, 33]]); },
  trong(c) { c.da('#c8483c', [[8, 16], [40, 16], [44, 30], [40, 44], [8, 44], [4, 30]]); c.bau('#f4e0b0', 24, 16, 16, 6); for (const x of [12, 20, 28, 36]) c.cham('#ffd877', x, 40, 1.8); c.net('#c29a6a', 3, [[30, 14], [43, 3]]); c.tron('#ffd877', 43, 4, 3); },
  meo(c) { c.da('#e8a050', [[8, 6], [18, 14], [30, 14], [40, 6], [41, 28], [34, 40], [14, 40], [7, 28]]); c.cham(vien, 17, 24, 2.6); c.cham(vien, 31, 24, 2.6); c.da('#d8607c', [[21, 30], [27, 30], [24, 34]]); for (const s of [-1, 1]) { c.net('#f4ecd8', 1, [[24 + s * 8, 32], [24 + s * 21, 30]]); c.net('#f4ecd8', 1, [[24 + s * 8, 35], [24 + s * 20, 38]]); } },
  quan(c) { c.da('#c8a060', [[5, 20], [24, 6], [43, 20]]); c.net('#8a5434', 3, [[10, 22], [10, 44]]); c.net('#8a5434', 3, [[38, 22], [38, 44]]); c.da('#8a5434', [[6, 34], [42, 34], [42, 39], [6, 39]]); c.bau('#f4ecd8', 18, 29, 5, 4); c.net('#f4ecd8', 1.6, [[22, 27], [27, 25]]); c.bau('#7ac850', 31, 30, 4, 3.5); },
  buon(c) { c.net('#c29a6a', 3, [[4, 12], [44, 12]]); for (const x of [12, 36]) { c.net('#f4ecd8', 1.2, [[x, 12], [x - 7, 30]]); c.net('#f4ecd8', 1.2, [[x, 12], [x + 7, 30]]); c.da('#a8783c', [[x - 9, 30], [x + 9, 30], [x + 6, 42], [x - 6, 42]]); c.tron('#ffd877', x, 27, 4); } },
  ren(c) { c.da('#9a9cb0', [[5, 28], [40, 28], [44, 32], [32, 34], [30, 40], [36, 45], [13, 45], [18, 40], [17, 34]]); c.net('#8a5434', 4, [[34, 24], [20, 8]]); c.da('#d8d4e4', [[12, 10], [22, 2], [28, 9], [18, 17]]); c.cham('#ffd877', 38, 22, 2); c.cham('#ff8a3a', 42, 16, 1.6); },
  ruong(c) { c.da('#a8683c', [[6, 20], [11, 10], [37, 10], [42, 20], [42, 42], [6, 42]]); c.net('#e8c060', 3, [[6, 22], [42, 22]]); c.net('#5a3424', 3, [[14, 12], [14, 41]]); c.net('#5a3424', 3, [[34, 12], [34, 41]]); c.da('#ffd877', [[20, 19], [28, 19], [28, 29], [20, 29]]); c.cham(vien, 24, 24, 1.8); },
  cong(c) { c.net('#a8683c', 5, [[11, 18], [11, 45]]); c.net('#a8683c', 5, [[37, 18], [37, 45]]); c.da('#c8483c', [[2, 15], [8, 6], [40, 6], [46, 15], [38, 18], [10, 18]]); c.da('#7dffa0', [[18, 30], [25, 30], [25, 25], [33, 33], [25, 41], [25, 36], [18, 36]]); },
  boQua(c) { c.da('#ffd877', [[6, 10], [24, 24], [6, 38]]); c.da('#ffd877', [[22, 10], [40, 24], [22, 38]]); c.net('#ffd877', 4, [[43, 11], [43, 37]]); },
  goiY(c) { c.tron('#ffe870', 24, 19, 13); c.da('#ffe870', [[18, 28], [30, 28], [29, 35], [19, 35]]); c.net('#c8c4d8', 3, [[19, 39], [29, 39]]); c.net('#c8c4d8', 3, [[21, 44], [27, 44]]); c.net('#d89828', 2, [[20, 27], [21, 19], [24, 23], [27, 19], [28, 27]]); for (const [x, y, x2, y2] of [[4, 18, 8, 18], [40, 18, 44, 18], [9, 5, 12, 8], [39, 5, 36, 8]]) c.net('#ffe870', 2, [[x, y], [x2, y2]]); },
  khac(c) { c.tron('#ffd877', 24, 24, 16); c.net('#5a3424', 5, [[24, 13], [24, 27]]); c.cham('#5a3424', 24, 35, 3); },
};
// tên hành động -> hình; tên lạ dùng dấu chấm than
const THEO_TEN = { 'Câu cá': 'cauCa', 'Thu cần': 'cauCa', 'Giật cần!': 'giatCan', 'Ngồi nghỉ': 'nghi', 'Lên đường': 'cua', 'Tủ Đồ': 'tuDo', 'Tàng Thư': 'sach', 'Án thư': 'but', 'Ông Đồ': 'but', 'Hồn Đài': 'honDai', 'Miếu Hồn': 'honDai', 'Xem tranh': 'tranh', 'Trang trí': 'trangTri', 'Uống nước': 'nuoc', 'Gõ trống': 'trong', 'Vuốt mèo': 'meo', 'Bà Hàng Nước': 'quan', 'Lái Buôn': 'buon', 'Thợ Rèn': 'ren', 'Rương đồ': 'ruong', 'Rời làng': 'cong', 'Bỏ qua': 'boQua' };
// ---------- hình cho nút trong các bảng menu ----------
const rang = (c, mau, x, y, r1, r2, n) => c.da(mau, Array.from({ length: n * 2 }, (_, i) => { const a = i * Math.PI / n, r = i % 2 ? r2 : r1; return [x + Math.cos(a) * r, y + Math.sin(a) * r]; }));
Object.assign(NUT, {
  quayLai(c) { c.da('#ffd877', [[6, 24], [24, 8], [24, 17], [42, 17], [42, 31], [24, 31], [24, 40]]); },
  trai(c) { c.da('#ffd877', [[10, 24], [32, 6], [32, 42]]); },
  phai(c) { c.da('#ffd877', [[38, 24], [16, 6], [16, 42]]); },
  xu(c) { c.tron('#e8b830', 24, 24, 18); c.tron('#ffd860', 24, 24, 13); c.da('#8a5a10', [[20, 20], [28, 20], [28, 28], [20, 28]]); },
  hon(c) { c.da('#3ac8a0', [[24, 3], [35, 20], [38, 31], [31, 43], [17, 43], [10, 31], [14, 19], [19, 24]]); c.bau('#c8fff0', 24, 32, 9, 8); c.cham('#0c3a30', 21, 31, 2); c.cham('#0c3a30', 28, 31, 2); },
  choi(c) { c.tron('#c8483c', 24, 24, 19); c.da('#fff4d8', [[18, 13], [36, 24], [18, 35]]); },
  lai(c) { c.net('#7dffa0', 5, [[36, 16], [28, 9], [17, 10], [10, 18], [10, 30], [17, 38], [29, 39], [37, 32]]); c.da('#7dffa0', [[30, 18], [43, 8], [42, 23]]); },
  nha(c) { c.da('#c8483c', [[4, 23], [24, 6], [44, 23]]); c.da('#e9e2cf', [[10, 23], [38, 23], [38, 43], [10, 43]]); c.da('#8a5434', [[20, 29], [28, 29], [28, 43], [20, 43]]); },
  dinh(c) { c.da('#a8483c', [[2, 22], [10, 16], [24, 8], [38, 16], [46, 22], [38, 24], [10, 24]]); for (const x of [12, 22, 32]) c.da('#c8a060', [[x, 24], [x + 4, 24], [x + 4, 41], [x, 41]]); c.da('#9a9cb0', [[6, 41], [42, 41], [42, 45], [6, 45]]); },
  banDo(c) { c.da('#e9e2cf', [[5, 11], [17, 7], [31, 12], [43, 8], [43, 38], [31, 42], [17, 37], [5, 41]]); c.net('#8a5434', 1.5, [[17, 8], [17, 36]]); c.net('#8a5434', 1.5, [[31, 13], [31, 41]]); c.net('#c0342c', 2.4, [[10, 32], [17, 24], [25, 29], [36, 18]]); c.cham('#c0342c', 37, 17, 3.5); },
  chuoi(c) { for (const [x, y] of [[13, 34], [24, 24], [35, 14]]) { c.tron('#c8c4d8', x, y, 8.5); c.cham('#2a2440', x, y, 4); } },
  caiDat(c) { rang(c, '#c8c4d8', 24, 24, 20, 14, 8); c.tron('#8a86a0', 24, 24, 8); c.cham(vien, 24, 24, 3.5); },
  nhac(c) { c.net('#ffd877', 4, [[19, 35], [19, 9], [38, 6], [38, 31]]); c.bau('#ffd877', 13, 36, 7, 5.5); c.bau('#ffd877', 32, 32, 7, 5.5); },
  tat(c) { c.da('#c8c4d8', [[6, 18], [14, 18], [24, 9], [24, 39], [14, 30], [6, 30]]); c.net('#ff5a5a', 4, [[30, 18], [43, 31]]); c.net('#ff5a5a', 4, [[43, 18], [30, 31]]); },
  loa(c) { c.da('#c8c4d8', [[6, 18], [14, 18], [24, 9], [24, 39], [14, 30], [6, 30]]); c.net('#ffd877', 3, [[30, 17], [34, 24], [30, 31]]); c.net('#ffd877', 3, [[35, 11], [42, 24], [35, 37]]); },
  mang(c) { c.net('#8a5434', 3, [[17, 16], [18, 8], [30, 8], [31, 16]]); c.da('#b87840', [[10, 16], [38, 16], [43, 42], [5, 42]]); c.da('#8a5434', [[10, 16], [38, 16], [34, 27], [14, 27]]); c.cham('#ffd877', 24, 27, 3.5); },
  ao(c) { c.da('#c8483c', [[15, 7], [20, 7], [24, 13], [28, 7], [33, 7], [44, 17], [37, 24], [34, 21], [34, 43], [14, 43], [14, 21], [11, 24], [4, 17]]); c.net('#ffd877', 2.4, [[14, 31], [34, 31]]); },
  luu(c) { c.da('#4a8ac0', [[7, 7], [35, 7], [41, 13], [41, 41], [7, 41]]); c.da('#e9e2cf', [[13, 24], [35, 24], [35, 41], [13, 41]]); c.da('#c8c4d8', [[15, 7], [31, 7], [31, 17], [15, 17]]); },
  len(c) { c.da('#7dffa0', [[24, 5], [42, 24], [32, 24], [32, 43], [16, 43], [16, 24], [6, 24]]); },
  sao(c) { rang(c, '#ffd860', 24, 25, 21, 9, 5); c.cham('#fff4c0', 21, 21, 3); },
  go(c) { c.da('#60b0e8', [[24, 4], [36, 15], [24, 28], [12, 15]]); c.da('#ff8a6a', [[15, 33], [33, 33], [24, 45]]); c.net('#ff8a6a', 5, [[24, 26], [24, 34]]); },
  kham(c) { c.da('#60b0e8', [[14, 8], [34, 8], [43, 18], [24, 42], [5, 18]]); c.da('#c8ecff', [[16, 11], [28, 11], [20, 19], [10, 18]]); },
  ghep(c) { c.da('#c89a48', [[4, 8], [18, 8], [18, 22], [4, 22]]); c.da('#c89a48', [[30, 8], [44, 8], [44, 22], [30, 22]]); c.net('#f4ecd8', 3, [[11, 22], [22, 31]]); c.net('#f4ecd8', 3, [[37, 22], [26, 31]]); c.da('#ffd860', [[15, 29], [33, 29], [33, 45], [15, 45]]); },
  chon(c) { c.tron('#3aa860', 24, 24, 19); c.net('#f4fff0', 5.5, [[14, 25], [21, 32], [35, 16]]); },
  them(c) { c.tron('#3a8ac0', 24, 24, 19); c.net('#f4fbff', 5.5, [[24, 13], [24, 35]]); c.net('#f4fbff', 5.5, [[13, 24], [35, 24]]); },
  xoa(c) { c.da('#c8483c', [[11, 15], [37, 15], [34, 44], [14, 44]]); c.da('#e87060', [[8, 9], [40, 9], [40, 15], [8, 15]]); c.net('#e87060', 3, [[18, 8], [19, 4], [29, 4], [30, 8]]); for (const x of [19, 29]) c.net('#5a1a14', 2.4, [[x, 21], [x, 38]]); },
  hoi(c) { c.tron('#8a70e0', 24, 24, 19); c.net('#fff4d8', 4.5, [[18, 18], [21, 13], [28, 13], [31, 18], [29, 23], [24, 26], [24, 30]]); c.cham('#fff4d8', 24, 37, 3); },
  chien(c) { c.net('#d8d4e4', 4, [[9, 7], [34, 33]]); c.net('#d8d4e4', 4, [[39, 7], [14, 33]]); c.net('#e8b830', 4, [[29, 39], [40, 28]]); c.net('#e8b830', 4, [[8, 28], [19, 39]]); c.net('#8a5434', 4, [[35, 35], [42, 42]]); c.net('#8a5434', 4, [[13, 35], [6, 42]]); },
  dung(c) { for (const x of [11, 28]) c.da('#ffd877', [[x, 9], [x + 9, 9], [x + 9, 39], [x, 39]]); },
  rung(c) { c.da('#4a4464', [[15, 6], [33, 6], [33, 42], [15, 42]]); c.da('#a8a4c8', [[18, 11], [30, 11], [30, 34], [18, 34]]); c.net('#ffd877', 3, [[8, 16], [5, 24], [8, 32]]); c.net('#ffd877', 3, [[40, 16], [43, 24], [40, 32]]); },
  chu(c) { c.da('#e9e2cf', [[8, 6], [40, 6], [40, 42], [8, 42]]); c.net('#2a2440', 4, [[15, 36], [24, 12], [33, 36]]); c.net('#2a2440', 3, [[19, 28], [29, 28]]); },
  doiSach(c) { NUT.sach(c); c.tron('#3a8ac0', 36, 35, 10); c.net('#f4fbff', 2.4, [[31, 33], [40, 33], [37, 30]]); c.net('#f4fbff', 2.4, [[41, 38], [32, 38], [35, 41]]); },
});
// xét lần lượt, mẫu nào khớp trước thì dùng
const MAU_NUT = [
  [/rương/i, 'ruong'], [/^‹ Quay lại/, 'quayLai'], [/^‹$/, 'trai'], [/^›$/, 'phai'],
  [/^Xóa/, 'xoa'], [/^Thôi|^Không|^Hủy/, 'quayLai'],
  [/^\+/, 'them'], [/^Mở mọi/, 'them'], [/^Xem lại hướng dẫn/, 'hoi'],
  [/^Đổi 3 cuốn/, 'doiSach'],
  [/^Chơi tiếp|^Đi tiếp/, 'choi'], [/^Thử lại/, 'lai'],
  [/^Lên đường|^Rời làng/, 'cong'], [/Đình Làng/, 'dinh'], [/màn chính|^Về nhà/, 'nha'], [/bản đồ/, 'banDo'],
  [/^Vào ải|đấu trùm/, 'chien'], [/Thư Phòng/, 'but'], [/^Tranh/, 'tranh'],
  [/^Tủ Đồ|Bảo trì đồ/, 'tuDo'], [/^Hồn Đài/, 'honDai'], [/Hồn và vũ khí|Đồ mang theo/, 'mang'], [/^Tàng Thư/, 'sach'],
  [/[Cc]huỗi/, 'chuoi'], [/^Cửa hàng/, 'quan'], [/^Cài đặt/, 'caiDat'],
  [/^Nhạc:/, 'nhac'], [/^Tắt$/, 'tat'],
  [/^Lưu/, 'luu'], [/^Mặc|^Đang mặc/, 'ao'], [/^Thêm/, 'them'],
  [/^Đập sao/, 'sao'], [/^Gỡ/, 'go'], [/^Khảm/, 'kham'], [/^Ghép/, 'ghep'], [/^Bảo trì/, 'ren'], [/^Nâng|^Lên cấp/, 'len'],
  [/✓$/, 'chon'],
  [/năng lượng/, 'trong'], [/^Bình máu/, 'nuoc'], [/cuốn sách/, 'sach'],
  [/^(Nhạc|Âm|Tiếng|Hiệu ứng âm)[^:]*: tắt/i, 'tat'], [/^(Nhạc|Âm|Tiếng|Hiệu ứng âm)[^:]*:/i, 'loa'], [/^Rung[^:]*:/i, 'rung'], [/^Hiệu ứng:/, 'sao'], [/^Hoạt cảnh[^:]*:/, 'tranh'], [/^Số [^:]*:/, 'chu'], [/^[^:]*chữ[^:]*:/i, 'chu'], [/^[^:]+: /, 'caiDat'],
  [/^Đóng|^Tiếp|^Được|^Đồng ý|^Ừ|^OK/i, 'chon'],
];
IK.kieuNutBang = (ten) => MAU_NUT.find(([re]) => re.test(ten))?.[1] || null;
IK.iconNut = (ten) => { const k = IK.kieuNutBang(ten); if (!k) return null; const c = IK.anhNut(k); c.className = 'ch ic'; c.setAttribute('aria-hidden', 'true'); return c; };
IK.HINH_NUT = NUT;
IK.kieuNut = (ten) => THEO_TEN[ten] || (ten.startsWith('Gợi ý') ? 'goiY' : 'khac');
IK.anhNut = (kieu) => {
  const c = document.createElement('canvas');
  c.width = c.height = 96; c.className = 'ch';
  const g = c.getContext('2d'); g.scale(2, 2); g.lineCap = g.lineJoin = 'round'; NUT[kieu](bo(g));
  return c;
};
for (const k of ['danh', 'nhay', 'ne', 'doi', 'binh']) {
  const el = document.querySelector(`[data-nut=${k}]`);
  if (!el) continue;
  el.setAttribute('aria-label', el.textContent); el.title = el.textContent;
  el.replaceChildren(IK.anhNut(k));
}
IK.veChieu = (g, id) => { g.save(); g.lineCap = g.lineJoin = 'round'; HINH[id]?.(bo(g)); g.restore(); };
// canvas để gắn vào nút hoặc bảng
IK.anhChieu = (id) => {
  const c = document.createElement('canvas');
  c.width = c.height = 96; c.className = 'ch';
  c.title = IK.SKILL?.[id]?.ten || id; c.setAttribute('role', 'img'); c.setAttribute('aria-label', c.title);
  const g = c.getContext('2d'); g.scale(2, 2); IK.veChieu(g, id);
  return c;
};
const css = document.createElement('style');
css.textContent = 'canvas.ch{pointer-events:none;width:82%;height:82%;display:block;background:none}b canvas.ch{display:inline-block;width:2.2em;height:2.2em;vertical-align:-0.75em;margin-right:.3em}'
  + '[data-nut=c1]>canvas.ch,[data-nut=c2]>canvas.ch{position:absolute;inset:9%}span.cho{position:relative;z-index:1;font-size:1.6em;font-weight:800;text-shadow:0 0 3px #000,0 0 3px #000,0 0 6px #000;pointer-events:none}';
css.textContent += '#binh{position:fixed}#binh[data-so]::after{content:attr(data-so);position:absolute;right:-2px;bottom:-2px;min-width:1.4em;line-height:1.4em;border-radius:1em;background:#05030c;border:1px solid #ff8a98;font-weight:800}#tt{gap:6px;align-items:center}#tt>canvas.ch{width:30px;height:30px;flex:none}';
css.textContent += 'button>canvas.ch.ic{display:inline-block;width:1.7em;height:1.7em;vertical-align:-0.45em;margin:-0.15em .4em -0.15em 0;flex:none}button:disabled>canvas.ch.ic{filter:grayscale(1);opacity:.6}';
document.head.append(css);
})();
