// Script LibreSprite vẽ thư sinh cầm bút: 34 khung 136x104, chân đặt tại (56, 86).
// Chạy bằng muc-anh/art/dung.ps1. Thứ tự khung: đứng 0-3, chạy 4-11, ba đòn 12-23, nhảy 24, rơi 25.
var W = 136, H = 104, OX = 56, OY = 86;

var MAU = {
  H: '#1b1430', h: '#43336b', r: '#c92f45', R: '#ff6b72', s: '#f2c9a0', S: '#c98f74', l: '#ffe2c0', w: '#ffffff', e: '#181226', m: '#a85a58',
  g: '#d9a63e', G: '#ffe08a', b: '#2f4c8c', B: '#4a74c8', n: '#1e2f5c', N: '#152244', c: '#ece5d2', C: '#b9ae9c',
  p: '#2a3058', P: '#191d38', t: '#9a8669', T: '#5f4f43', o: '#1a1420', O: '#4a384c', d: '#7a4a2c', D: '#bd8450', k: '#2a1c2e', f: '#ff7a2f', F: '#ffc061'
};

// ---- phần vẽ tay từng điểm ----
var DAU = [ // đầu nhìn sang phải, cổ ở giữa đáy
  '.....HHHH...........',
  '....HhhhHH..........',
  '....HhHHhH..........',
  '...ggHHHHHgg........',
  '....GHHHHHHH........',
  '...HHhhhhhhHHH......',
  '..HHhhhhhhhhhHH.....',
  '.HHhhHHHHHHhhhHH....',
  '.HHrrrrrrrrrrrrrr...',
  'HHHRRRRRRRRRRRRrr...',
  'HHHHHHHsHsssHssH....',
  'HHHHHSHsssssssss....',
  'HHHHSSslsseesseel...',
  'HHHHSsllssewssewll..',
  '.HHHSsllssssssslls..',
  '.HHH.SslssssssssS...',
  '.HH..SssssssmmsS....',
  '..H...SSssssssS.....',
  '........SSSSS.......'
];
var THAN = [ // thân áo, vai ở trên, đai ở dưới
  '.....cccccc.....',
  '...bbbcssccbB...',
  '..nbbbbccccbBB..',
  '.nnbbbbbcccbbBB.',
  '.nnbbbbbbcccbBB.',
  'Nnnbbbbbbbccbbb.',
  'Nnnbbbbbbbbccbb.',
  'Nnnbbbbbbbbbcbb.',
  '.Nnbbbbbbbbbcbb.',
  '.Nnbbbbbbbbbccb.',
  '.NnbbbbbbbbbbcB.',
  '.gggggggggggggg.',
  '.gGGGGgggGGGGGg.',
  '.Nnbbbbbbbbbbcb.'
];
var BAU = [ // bầu mực đeo sau lưng
  '..Gg..',
  '..dd..',
  '.dDDd.',
  'dDDDDd',
  'dggggd',
  'dDDDDd',
  'ddDDdd',
  '.dddd.'
];
var GIAY = ['.OOOO....', 'oooOOOO..', 'oooooooOO', 'ooooooooo'];

// ---- bộ khung điểm ảnh ----
var o;
function xoa() { o = []; for (var i = 0; i < W * H; i++) o[i] = null; }
function diem(x, y, c) { x = Math.round(x); y = Math.round(y); if (x >= 0 && y >= 0 && x < W && y < H) o[y * W + x] = c; }
function tron_(x, y, r, c) { for (var j = Math.floor(y - r); j <= y + r; j++) for (var i = Math.floor(x - r); i <= x + r; i++) if ((i - x) * (i - x) + (j - y) * (j - y) <= r * r + 0.4) diem(i, j, c); }
function chi(x0, y0, x1, y1, r0, r1, c) { var n = Math.ceil(Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0)) * 2) + 1; for (var i = 0; i <= n; i++) { var k = i / n; tron_(x0 + (x1 - x0) * k, y0 + (y1 - y0) * k, r0 + (r1 - r0) * k, c); } }
function da(ds, c) { // tô đa giác
  for (var y = 0; y < H; y++) {
    var cat = [], i, j;
    for (i = 0, j = ds.length - 1; i < ds.length; j = i++) if ((ds[i][1] > y + 0.5) !== (ds[j][1] > y + 0.5)) cat.push(ds[i][0] + (ds[j][0] - ds[i][0]) * (y + 0.5 - ds[i][1]) / (ds[j][1] - ds[i][1]));
    cat.sort(function (a, b) { return a - b; });
    for (i = 0; i + 1 < cat.length; i += 2) for (var x = Math.round(cat[i]); x < Math.round(cat[i + 1]); x++) diem(x, y, c);
  }
}
function dan(anh, x, y, xien) { // dán hình vẽ tay; xien: hàng trên lệch sang phải bao nhiêu điểm
  for (var j = 0; j < anh.length; j++) {
    var lech = Math.round((xien || 0) * (anh.length - 1 - j) / (anh.length - 1));
    for (var i = 0; i < anh[j].length; i++) if (anh[j].charAt(i) !== '.') diem(x + i + lech, y + j, anh[j].charAt(i));
  }
}

// ---- các bộ phận ----
function chan(hx, hy, k, toi) { // k = [gối x, gối y, cổ chân x, cổ chân y] tính từ hông
  var gx = hx + k[0], gy = hy + k[1], cx = hx + k[2], cy = hy + k[3];
  chi(hx, hy + 1, gx, gy, 4.2, 3.2, toi ? 'P' : 'p');
  chi(gx, gy, cx, cy, 3, 2.3, toi ? 'N' : 'P');
  chi(gx + (cx - gx) * 0.4, gy + (cy - gy) * 0.4, cx, cy, 2.6, 2.3, toi ? 'T' : 't');
  if (!toi) chi(gx + (cx - gx) * 0.55, gy + (cy - gy) * 0.55, gx + (cx - gx) * 0.6, gy + (cy - gy) * 0.6, 2.4, 2.4, 'T');
  dan(GIAY, Math.round(cx) - 3, Math.round(cy) - 1);
}
function tay(vx, vy, kx, ky, bx, by, toi) { // vai, khuỷu, bàn tay; ống áo rộng
  chi(vx, vy, kx, ky, 3.4, 2.8, toi ? 'n' : 'b');
  da([[kx - 3, ky - 1], [kx + 2, ky - 2], [bx + 1, by - 1], [bx - 1, by + 1], [kx - 3, ky + 7]], toi ? 'N' : 'n');
  chi(kx, ky, bx, by, 2.8, 1.9, toi ? 'n' : 'B');
  if (!toi) chi(bx - (bx - kx) * 0.18, by - (by - ky) * 0.18, bx - (bx - kx) * 0.12, by - (by - ky) * 0.12, 2.2, 2.2, 'c');
  tron_(bx, by, 2.2, toi ? 'S' : 's');
  if (!toi) diem(bx - 1, by - 1, 'l');
}
function but(x, y, a, phay) { // bút lông: cán, khâu vàng, ngù đỏ, đầu lông thấm mực
  var c = Math.cos(a), s = Math.sin(a);
  function t(l, n) { return [x + c * l - s * (n || 0), y + s * l + c * (n || 0)]; }
  function doan(l0, l1, r0, r1, m, n) { var p = t(l0, n), q = t(l1, n); chi(p[0], p[1], q[0], q[1], r0, r1, m); }
  doan(-10, 22, 1.3, 1.3, 'd'); doan(-9, 20, 0.4, 0.4, 'D', -0.8);
  doan(-12, -10, 2, 2, 'g');
  var p = t(-12), q = t(-16, 4 + (phay || 0)); chi(p[0], p[1], q[0], q[1], 0.9, 0.7, 'r'); tron_(q[0], q[1] + 1, 1.4, 'R');
  doan(21, 25, 2.6, 2.6, 'g'); doan(22, 24, 0.6, 0.6, 'G', -1);
  doan(26, 31, 3.6, 3.1, 'c'); doan(26, 31, 0.8, 0.8, 'w', -1.8);
  doan(31, 34, 2.8, 1.8, 'F'); doan(33, 36, 2, 1, 'f'); doan(35, 39, 1.3, 0.3, 'k');
}

function quat(x, y, a, mo) { // quạt giấy: mặt giấy, viền đỏ, nan gỗ, chốt vàng
  function t(g, r) { return [x + Math.cos(a + g) * r, y + Math.sin(a + g) * r]; }
  var i, p, q, mat = [[x, y]];
  for (i = 0; i <= 6; i++) mat.push(t(-mo + i * mo / 3, 19));
  da(mat, 'c');
  for (i = 0; i < 6; i++) { p = t(-mo + i * mo / 3, 19); q = t(-mo + (i + 1) * mo / 3, 19); chi(p[0], p[1], q[0], q[1], 1.1, 1.1, 'r'); p = t(-mo + i * mo / 3, 11); q = t(-mo + (i + 1) * mo / 3, 11); chi(p[0], p[1], q[0], q[1], 0.5, 0.5, 'C'); }
  for (i = 0; i <= 4; i++) { p = t(-mo + i * mo / 2, 17); chi(x, y, p[0], p[1], 0.5, 0.4, 'd'); }
  tron_(x, y, 1.8, 'g');
}

// ---- dựng một khung. p: hong [x,y], nghieng (điểm đẩy vai ra trước), chanT, chanS, tayT, tayS, but góc ----
function khung(p) {
  xoa();
  var hx = OX + p.hong[0], hy = OY + p.hong[1], n = p.nghieng || 0;
  var vx = hx + n, vy = hy - 16 + (p.lun || 0); // vai
  tay(vx - 3, vy + 1, vx - 3 + p.tayS[0], vy + p.tayS[1], vx - 3 + p.tayS[2], vy + p.tayS[3], true);
  chan(hx - 2, hy, p.chanS, true);
  var bay = p.ta || 0; // vạt áo sau tung theo đà
  da([[hx - 6, hy - 4], [hx + 1, hy - 4], [hx - 4 - bay, hy + 12], [hx - 11 - bay * 1.5, hy + 10 - bay * 0.6]], 'N');
  chan(hx + 2, hy, p.chanT, false);
  da([[hx - 7, hy - 3], [hx + 7, hy - 3], [hx + 9 - bay * 0.3, hy + 9], [hx + 3, hy + 6], [hx - 2 - bay * 0.6, hy + 10], [hx - 8 - bay * 0.8, hy + 7]], 'b');
  chi(hx - 5, hy - 1, hx - 7 - bay * 0.6, hy + 6, 1.4, 1, 'n');
  chi(hx + 2, hy - 1, hx + 4 - bay * 0.3, hy + 8, 1.2, 1.2, 'c');
  dan(BAU, Math.round(hx - 13 - bay * 0.2), hy - 8);
  dan(THAN, Math.round(hx - 8), Math.round(vy - 2), n);
  chi(hx + 5, hy - 1, hx + 6 - bay * 0.5, hy + 6, 0.8, 0.6, 'r'); tron_(hx + 6 - bay * 0.5, hy + 8, 1.8, 'g'); diem(hx + 5 - bay * 0.5, hy + 7, 'G');
  dan(DAU, Math.round(vx - 8 + (p.cui || 0)), Math.round(vy - 19));
  chi(vx - 4, vy - 1, vx + 4, vy - 2, 1.8, 1.8, 'r'); diem(vx + 2, vy - 3, 'R'); diem(vx + 3, vy - 3, 'R'); // khăn cổ
  var bx = vx + 2 + p.tayT[2], by = vy + p.tayT[3];
  if (p.quat) quat(bx, by, p.but, p.mo); else but(bx, by, p.but, p.phay);
  tay(vx + 2, vy + 1, vx + 2 + p.tayT[0], vy + p.tayT[1], bx, by, false);
}

// ---- viền tối bao ngoài và viền sáng ánh trăng ----
function vien() {
  var goc = o.slice(0), i, x, y;
  function co(x, y) { return x >= 0 && y >= 0 && x < W && y < H && goc[y * W + x] !== null; }
  for (y = 0; y < H; y++) for (x = 0; x < W; x++) {
    i = y * W + x;
    if (goc[i] === null) { if (co(x - 1, y) || co(x + 1, y) || co(x, y - 1) || co(x, y + 1)) o[i] = '#0b0816'; }
    else if ((!co(x + 1, y) || !co(x, y - 1)) && 'bBnNpPHtT'.indexOf(goc[i]) >= 0) o[i] = '#8ea4ee';
  }
}

// ---- danh sách tư thế ----
var KHUNG = [], s0 = app.activeSprite;
var i, f;
for (i = 0; i < 4; i++) { // đứng: thở nhẹ, bút chúc ra sau
  var tho = [0, 0, 1, 1][i];
  KHUNG.push({ hong: [0, -27 + tho * 0.6], lun: tho, nghieng: 1, chanT: [3, 12, 5, 25 - tho * 0.6], chanS: [-3, 12, -7, 25 - tho * 0.6], tayS: [-3, 8, -2, 15], tayT: [-1, 8, 3, 13 - tho], but: 2.62 + [0, 0.03, 0.06, 0.03][i], phay: [0, 1, 2, 1][i], ta: [0, 0.4, 0.8, 0.4][i] });
}
var CHAY = [[7, 11, 13, 23], [5, 12, 6, 24], [1, 13, -2, 25], [-4, 12, -10, 22], [-6, 11, -16, 17], [-2, 12, -14, 12], [6, 10, -3, 16], [10, 9, 8, 19]];
var NHUN = [0, 2, 0, -2, 0, 2, 0, -2];
for (f = 0; f < 8; f++) {
  var lac = Math.cos(f / 8 * Math.PI * 2);
  KHUNG.push({ hong: [0, -27 + NHUN[f]], nghieng: 6, cui: 1, chanT: CHAY[f], chanS: CHAY[(f + 4) % 8], tayS: [lac * 5, 7, lac * 11, 11 - Math.abs(lac) * 3], tayT: [-6 - lac, 6, -9 - lac * 3, 11], but: 2.9 + lac * 0.08, phay: NHUN[f], ta: 6 + NHUN[f] * 0.5 });
}
// đòn một: đâm (lấy đà, lao, hết tầm, thu về)
KHUNG.push({ hong: [-3, -26], nghieng: -2, chanT: [6, 11, 9, 24], chanS: [-4, 11, -9, 24], tayT: [-8, 4, -7, 7], tayS: [3, 7, 9, 8], but: 0.08, ta: 0 });
KHUNG.push({ hong: [2, -24], nghieng: 8, cui: 1, chanT: [11, 9, 13, 23], chanS: [-7, 11, -16, 21], tayT: [6, 4, 13, 4], tayS: [-7, 4, -12, 6], but: 0.05, ta: 7 });
KHUNG.push({ hong: [4, -22], nghieng: 11, cui: 2, chanT: [12, 8, 13, 21], chanS: [-8, 11, -19, 20], tayT: [9, 3, 18, 3], tayS: [-8, 2, -15, 1], but: 0.03, ta: 9 });
KHUNG.push({ hong: [2, -25], nghieng: 6, chanT: [9, 10, 11, 24], chanS: [-6, 11, -12, 23], tayT: [3, 7, 9, 8], tayS: [-4, 7, -6, 12], but: 0.3, ta: 3 });
// đòn hai: hất từ dưới sau lên trước
KHUNG.push({ hong: [-2, -23], nghieng: 6, cui: 2, chanT: [9, 9, 9, 22], chanS: [-5, 10, -11, 22], tayT: [-7, 6, -9, 10], tayS: [5, 6, 10, 9], but: 2.6, ta: 1 });
KHUNG.push({ hong: [1, -25], nghieng: 4, chanT: [8, 11, 10, 24], chanS: [-6, 11, -11, 23], tayT: [3, 8, 11, 8], tayS: [-5, 6, -9, 9], but: 0.45, ta: 5 });
KHUNG.push({ hong: [1, -28], nghieng: -2, cui: -1, chanT: [5, 12, 7, 26], chanS: [-4, 12, -9, 25], tayT: [6, -1, 10, -9], tayS: [-6, 5, -12, 5], but: -1.3, ta: 6 });
KHUNG.push({ hong: [0, -27], nghieng: 0, chanT: [4, 12, 6, 25], chanS: [-4, 12, -8, 25], tayT: [5, 2, 9, -3], tayS: [-4, 7, -7, 11], but: -1.05, ta: 2 });
// đòn ba: quét ngang (vặn người ra sau, quét một vòng rộng ra trước)
KHUNG.push({ hong: [-2, -24], nghieng: -4, chanT: [8, 10, 10, 22], chanS: [-6, 10, -12, 22], tayT: [-8, 3, -11, 4], tayS: [5, 4, 11, 5], but: 3.0, ta: -1 });
KHUNG.push({ hong: [0, -23], nghieng: 4, cui: 2, chanT: [10, 9, 11, 21], chanS: [-7, 10, -14, 21], tayT: [1, 9, 6, 11], tayS: [-3, 6, -6, 10], but: 1.25, ta: 3 });
KHUNG.push({ hong: [3, -23], nghieng: 8, cui: 1, chanT: [12, 8, 13, 21], chanS: [-8, 10, -17, 21], tayT: [8, 4, 16, 2], tayS: [-8, 2, -15, 2], but: 0.02, ta: 8 });
KHUNG.push({ hong: [2, -24], nghieng: 5, chanT: [10, 10, 11, 22], chanS: [-6, 11, -13, 22], tayT: [6, 0, 10, -5], tayS: [-6, 5, -10, 8], but: -0.55, ta: 5 });
// đòn bốn: xoay lướt, bút quay một vòng quanh thân
var XOAY = [[-1.57, [2, -3, 5, -6]], [0, [7, 3, 13, 3]], [1.57, [2, 7, 5, 10]], [3.14, [-6, 3, -9, 3]]];
for (i = 0; i < 4; i++) KHUNG.push({ hong: [1, -24], nghieng: [3, 7, 5, 1][i], chanT: [9, 8, 7, 20], chanS: [-6, 10, -15, 19], tayT: XOAY[i][1], tayS: [-7, 2, -13, [0, 2, 4, 1][i]], but: XOAY[i][0], ta: 9 });
// đòn năm: giơ cao quá đầu rồi bổ xuống
KHUNG.push({ hong: [-3, -27], nghieng: -6, cui: -2, chanT: [6, 11, 9, 25], chanS: [-4, 11, -9, 25], tayT: [-2, -7, -5, -14], tayS: [-1, -5, -6, -13], but: -2.8, ta: 1 });
KHUNG.push({ hong: [1, -28], nghieng: 1, chanT: [8, 10, 9, 24], chanS: [-6, 12, -11, 25], tayT: [6, -6, 8, -13], tayS: [4, -4, 6, -12], but: -0.9, ta: 6 });
KHUNG.push({ hong: [4, -19], nghieng: 11, cui: 3, lun: 1, chanT: [12, 7, 11, 18], chanS: [-6, 12, -18, 17], tayT: [8, 6, 13, 10], tayS: [5, 8, 10, 12], but: 0.85, ta: 9 });
KHUNG.push({ hong: [2, -22], nghieng: 7, cui: 1, chanT: [10, 9, 10, 21], chanS: [-6, 11, -13, 21], tayT: [5, 8, 10, 11], tayS: [-2, 8, 0, 14], but: 0.95, ta: 3 });
// nhảy và rơi
KHUNG.push({ hong: [0, -29], nghieng: 3, chanT: [10, 6, 6, 17], chanS: [-2, 12, -11, 20], tayT: [-5, 6, -8, 8], tayS: [7, 1, 10, -6], but: 2.45, ta: -2 });
KHUNG.push({ hong: [0, -28], nghieng: 0, cui: 1, chanT: [6, 10, 8, 23], chanS: [-5, 10, -10, 19], tayT: [5, 0, 7, -7], tayS: [-7, 1, -12, -4], but: -1.1, ta: -5 });

// ---- bộ Quạt Giấy: dùng khi ảnh trống có 98 khung ----
// thứ tự: đứng 0-3, chạy 4-11, nhảy 12, rơi 13, đánh đứng yên 14-25 (đòn*4+nhịp),
// đánh đòn 1-2 khi đang đi 26-89 (đòn*32+bước*4+nhịp), đánh đòn 1-2 trên không 90-97
if (s0.layer(0).celCount > 34) {
  KHUNG = [];
  var q = function (o_) { o_.quat = true; return o_; };
  for (i = 0; i < 4; i++) { var th = [0, 0, 1, 1][i];
    KHUNG.push(q({ hong: [0, -27 + th * 0.6], lun: th, nghieng: 1, chanT: [3, 12, 5, 25 - th * 0.6], chanS: [-3, 12, -6, 25 - th * 0.6], tayS: [-3, 8, -3, 15], tayT: [2, 8, 7, 4 + th], but: -1.25 + [0, 0.08, 0.14, 0.08][i], mo: 0.75, ta: [0, 0.4, 0.8, 0.4][i] })); }
  for (f = 0; f < 8; f++) { var lc = Math.cos(f / 8 * Math.PI * 2);
    KHUNG.push(q({ hong: [0, -27 + NHUN[f]], nghieng: 4, chanT: CHAY[f], chanS: CHAY[(f + 4) % 8], tayS: [lc * 5, 7, lc * 11, 11 - Math.abs(lc) * 3], tayT: [-4, 7, -6 - lc * 2, 10], but: 2.7 + lc * 0.12, mo: 0.55, ta: 6 + NHUN[f] * 0.5 })); }
  KHUNG.push(q({ hong: [0, -29], nghieng: 3, chanT: [10, 6, 6, 17], chanS: [-2, 12, -11, 20], tayT: [-5, 6, -8, 7], tayS: [7, 1, 10, -6], but: 2.5, mo: 0.8, ta: -2 }));
  KHUNG.push(q({ hong: [0, -28], cui: 1, chanT: [6, 10, 8, 23], chanS: [-5, 10, -10, 19], tayT: [5, 0, 8, -6], tayS: [-7, 1, -12, -4], but: -1.4, mo: 1.15, ta: -5 }));
  var DANH = [
    [ // đòn một: ngả ra sau rồi bước lên phẩy tới
      { hong: [-2, -27], nghieng: -3, chanT: [4, 12, 6, 25], chanS: [-3, 12, -7, 25], tayT: [-6, 6, -6, 4], tayS: [4, 6, 9, 7], but: -2.5, mo: 0.6, ta: 0 },
      { hong: [1, -26], nghieng: 5, chanT: [8, 10, 10, 24], chanS: [-5, 11, -11, 23], tayT: [5, 3, 11, -1], tayS: [-4, 6, -7, 10], but: -0.9, mo: 1.0, ta: 3 },
      { hong: [3, -24], nghieng: 9, cui: 1, chanT: [11, 8, 12, 22], chanS: [-7, 11, -15, 21], tayT: [8, 3, 16, 2], tayS: [-7, 3, -13, 4], but: 0.15, mo: 1.15, ta: 7 },
      { hong: [2, -26], nghieng: 5, chanT: [8, 11, 10, 24], chanS: [-5, 11, -11, 23], tayT: [5, 7, 11, 6], tayS: [-3, 7, -5, 12], but: 0.45, mo: 0.9, ta: 3 }
    ],
    [ // đòn hai: thu thấp rồi lùi nửa bước hất ngược lên
      { hong: [-1, -23], nghieng: 6, cui: 2, chanT: [9, 9, 9, 22], chanS: [-5, 10, -10, 22], tayT: [-2, 8, 2, 11], tayS: [5, 6, 10, 9], but: 1.2, mo: 0.6, ta: 1 },
      { hong: [-2, -26], nghieng: 2, chanT: [7, 11, 9, 24], chanS: [-6, 11, -12, 23], tayT: [6, 6, 12, 3], tayS: [-3, 7, -6, 11], but: 0.1, mo: 1.0, ta: 3 },
      { hong: [-4, -29], nghieng: -4, cui: -1, chanT: [6, 12, 10, 27], chanS: [-3, 12, -7, 26], tayT: [6, -2, 11, -9], tayS: [-7, 4, -13, 3], but: -1.25, mo: 1.15, ta: 5 },
      { hong: [-3, -27], nghieng: 0, chanT: [5, 12, 8, 25], chanS: [-4, 12, -8, 25], tayT: [5, 2, 9, -3], tayS: [-5, 6, -8, 10], but: -1.0, mo: 0.9, ta: 2 }
    ],
    [ // đòn ba: nhún, bật lên, xoè tay xoay, đáp xuống
      { hong: [0, -19], nghieng: 6, cui: 3, chanT: [11, 7, 7, 17], chanS: [-2, 11, -12, 16], tayT: [-6, 5, -9, 6], tayS: [-4, 6, -9, 9], but: 2.7, mo: 0.6, ta: -1 },
      { hong: [0, -29], nghieng: 0, cui: -1, chanT: [9, 6, 5, 17], chanS: [-3, 11, -10, 19], tayT: [-1, -5, -3, -11], tayS: [6, 0, 11, -3], but: -2.4, mo: 1.2, ta: 5 },
      { hong: [0, -28], nghieng: 2, chanT: [8, 8, 4, 20], chanS: [-6, 11, -12, 20], tayT: [8, 0, 16, -1], tayS: [-8, 1, -15, 0], but: -0.15, mo: 1.25, ta: 10 },
      { hong: [1, -20], nghieng: 6, cui: 2, chanT: [11, 8, 10, 19], chanS: [-8, 10, -15, 19], tayT: [7, 6, 13, 8], tayS: [-7, 3, -13, 2], but: 0.5, mo: 1.0, ta: 7 }
    ]
  ];
  var ghep = function (goc, them) { var k, r = {}; for (k in goc) r[k] = goc[k]; for (k in them) r[k] = them[k]; return q(r); };
  var n, b, k;
  for (n = 0; n < 3; n++) for (k = 0; k < 4; k++) KHUNG.push(ghep(DANH[n][k], {}));
  for (n = 0; n < 2; n++) for (b = 0; b < 8; b++) for (k = 0; k < 4; k++)
    KHUNG.push(ghep(DANH[n][k], { hong: [0, -27 + NHUN[b]], nghieng: DANH[n][k].nghieng * 0.6 + 2, chanT: CHAY[b], chanS: CHAY[(b + 4) % 8] }));
  for (n = 0; n < 2; n++) for (k = 0; k < 4; k++)
    KHUNG.push(ghep(DANH[n][k], { hong: [0, -28], chanT: [8, 8, 6, 20], chanS: [-4, 11, -11, 20] }));
}

var lop = s0.layer(0);
function so(hex) { return app.pixelColor.rgba(parseInt(hex.substr(1, 2), 16), parseInt(hex.substr(3, 2), 16), parseInt(hex.substr(5, 2), 16), 255); }
var nho = {};
for (f = 0; f < KHUNG.length; f++) {
  khung(KHUNG[f]); vien();
  var img = lop.cel(f).image;
  for (var y = 0; y < H; y++) for (var x = 0; x < W; x++) {
    var m = o[y * W + x];
    if (m === null) continue;
    var hex = m.charAt(0) === '#' ? m : MAU[m];
    if (nho[hex] === undefined) nho[hex] = so(hex);
    img.putPixel(x, y, nho[hex]);
  }
}
console.log('XONG ' + KHUNG.length + ' khung, cel=' + lop.celCount);
