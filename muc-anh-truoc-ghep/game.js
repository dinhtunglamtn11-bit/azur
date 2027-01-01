// InkSoul, bản chơi thử. bando.js dựng bản đồ, ve.js vẽ nhân vật và quái, canh.js vẽ cảnh xa,
// file này lo điều khiển, va chạm, luật đánh và hiệu ứng.
(() => {
'use strict';
const cv = document.getElementById('man');
const g = cv.getContext('2d');
const S = 2, H = 216, Z = 1.2, VH = H / Z, O = BanDo.O; // VH: chiều cao thế giới nhìn thấy
let W = 384, V = 320;

function coMan() {
  const tile = Math.max(1.6, Math.min(2.4, innerWidth / Math.max(1, innerHeight)));
  W = Math.round(H * tile);
  V = Math.ceil(W / Z);
  cv.width = W * S; cv.height = H * S;
  const k = Math.min(innerWidth / W, innerHeight / H);
  cv.style.width = `${W * k}px`; cv.style.height = `${H * k}px`;
}
addEventListener('resize', coMan);
coMan();

// ---------- điều khiển ----------
const giu = { trai: false, phai: false, len: false, xuong: false, nhay: false };
const bam = { nhay: 0, danh: 0, ne: 0 }; // nhớ cú bấm một lúc để bấm sớm vẫn ăn
const bamNut = (ten) => { bam[ten] = 0.16; if (K.xong) lamLai(); };

const PHIM = { ArrowLeft: 'trai', KeyA: 'trai', ArrowRight: 'phai', KeyD: 'phai', ArrowUp: 'len', KeyW: 'len', ArrowDown: 'xuong', KeyS: 'xuong', Space: 'nhay', KeyJ: 'danh', KeyK: 'ne', ShiftLeft: 'ne' };
addEventListener('keydown', (e) => {
  if (e.code === 'KeyQ') return doiVuKhi();
  const i = ['Digit1', 'Digit2', 'Digit3', 'Digit4'].indexOf(e.code);
  if (i >= 0) return K.chon ? chonCuon(i) : dungChieu(i);
  if (e.code === 'KeyG') return goiQuai();
  if (e.code === 'KeyH') { boMoi = !boMoi; window.HieuUng?.xoa(); chu(P.x, P.y - 48, boMoi ? 'Hiệu ứng mới' : 'Hiệu ứng cũ', '#ffd877', 10); return; }
  if (e.code === 'KeyM') { thuSuc(); return; }
  if (e.code === 'KeyV') { hinhMoi = !hinhMoi; chu(P.x, P.y - 48, hinhMoi ? 'Hình mới (LibreSprite)' : 'Hình cũ', '#ffd877', 10); return; }
  const p = PHIM[e.code];
  if (!p) return;
  e.preventDefault();
  if (p in giu) giu[p] = true;
  if (!e.repeat && p in bam) bamNut(p);
});
addEventListener('keyup', (e) => { const p = PHIM[e.code]; if (p in giu) giu[p] = false; });
addEventListener('blur', () => { for (const k in giu) giu[k] = false; });

function nut(id, xuong, len, di) {
  const el = document.getElementById(id);
  let tay = null;
  el.addEventListener('pointerdown', (e) => { e.preventDefault(); tay = e.pointerId; try { el.setPointerCapture(tay); } catch { /* bỏ qua */ } el.classList.add('an'); xuong(e, el); });
  if (di) el.addEventListener('pointermove', (e) => { if (e.pointerId === tay) di(e, el); });
  const tha = (e) => { if (e.pointerId !== tay) return; tay = null; el.classList.remove('an'); len(); };
  el.addEventListener('pointerup', tha);
  el.addEventListener('pointercancel', tha);
}
const can = (e, el) => { // cần gạt 4 hướng
  const r = el.getBoundingClientRect(), x = (e.clientX - r.left) / r.width * 2 - 1, y = (e.clientY - r.top) / r.height * 2 - 1;
  giu.trai = x < -0.22; giu.phai = x > 0.22; giu.len = y < -0.45; giu.xuong = y > 0.45;
  el.style.setProperty('--x', `${Math.max(-1, Math.min(1, x)) * 30}px`); el.style.setProperty('--y', `${Math.max(-1, Math.min(1, y)) * 30}px`);
};
nut('di', can, () => { giu.trai = giu.phai = giu.len = giu.xuong = false; const el = document.getElementById('di'); el.style.setProperty('--x', '0px'); el.style.setProperty('--y', '0px'); }, can);
nut('danh', () => bamNut('danh'), () => {});
nut('nhay', () => { giu.nhay = true; bamNut('nhay'); }, () => { giu.nhay = false; });
nut('ne', () => bamNut('ne'), () => {});
cv.addEventListener('pointerdown', (e) => {
  if (K.xong) return lamLai();
  const r = cv.getBoundingClientRect(), x = (e.clientX - r.left) / r.width * W, y = (e.clientY - r.top) / r.height * H;
  if (!K.chon) { // chạm vào ô chiêu ở giữa đáy màn
    const j = Math.floor((x - (W / 2 - 56)) / 28);
    if (y > H - 30 && j >= 0 && j < 4) dungChieu(j);
    else if (y > H - 30 && x > W / 2 - 112 && x < W / 2 - 60) doiVuKhi();
    return;
  }
  const i = Math.floor((x - (W / 2 - 150)) / 100);
  if (y > 60 && y < 160 && i >= 0 && i < 3) chonCuon(i);
});
addEventListener('contextmenu', (e) => e.preventDefault());

// hiệu ứng pixelfx (hieuung.js); phím H đổi qua lại để so với bộ cũ
let boMoi = true, hinhMoi = true;
const HU = () => (boMoi ? window.HieuUng : null);

// ---------- âm thanh ----------
let ac = null, on = null;
function keu(tan, dai, kieu = 'square', to = 0.05, truot = 0.5) {
  try {
    ac ||= new AudioContext();
    if (ac.state === 'suspended') ac.resume();
    const t = ac.currentTime, o = ac.createOscillator(), v = ac.createGain();
    o.type = kieu;
    o.frequency.setValueAtTime(tan, t);
    o.frequency.exponentialRampToValueAtTime(Math.max(30, tan * truot), t + dai);
    v.gain.setValueAtTime(to, t);
    v.gain.exponentialRampToValueAtTime(0.001, t + dai);
    o.connect(v).connect(ac.destination);
    o.start(t); o.stop(t + dai);
  } catch { /* máy không cho phát tiếng */ }
}
function xao(dai, loc, to) { // tiếng xào: gió chém, va chạm
  try {
    ac ||= new AudioContext();
    if (!on) { on = ac.createBuffer(1, ac.sampleRate * 0.4, ac.sampleRate); const d = on.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; }
    const t = ac.currentTime, s = ac.createBufferSource(), f = ac.createBiquadFilter(), v = ac.createGain();
    s.buffer = on; f.type = 'bandpass';
    f.frequency.setValueAtTime(loc, t); f.frequency.exponentialRampToValueAtTime(loc * 0.3, t + dai);
    v.gain.setValueAtTime(to, t); v.gain.exponentialRampToValueAtTime(0.001, t + dai);
    s.connect(f).connect(v).connect(ac.destination);
    s.start(t); s.stop(t + dai);
  } catch { /* máy không cho phát tiếng */ }
}

// ---------- thế giới ----------
let M, P, E, HAT, CHU, K, KHAN, VONG, BONG, RUONG, SONG, PHEP, DAN;
const anhDo = document.createElement('canvas'); // bản đồ vẽ sẵn
const gm = anhDo.getContext('2d');

const oTai = (x, y) => { const tx = Math.floor(x / O), ty = Math.floor(y / O); return tx < 0 || ty < 0 || tx >= M.cot || ty >= M.hang ? BanDo.DAT : M.o[ty * M.cot + tx]; };
const dac = (x, y) => oTai(x, y) === BanDo.DAT;
const doDuoc = (x, y) => { const v = oTai(x, y); return v === BanDo.DAT || v === BanDo.SAN_GO; }; // đứng lên được
const thanVuong = (x, y, cao) => [1, cao / 2, cao - 1].some((h) => dac(x - 6, y - h) || dac(x + 6, y - h));
const coXich = (x, y) => { // trả về hoành độ giữa dây xích nếu đang chạm
  for (const dx of [0, -8, 8]) { const tx = Math.floor((x + dx) / O), ty = Math.floor(y / O); if (tx >= 0 && ty >= 0 && tx < M.cot && ty < M.hang && M.xich[ty * M.cot + tx]) return tx * O + 8; }
  return null;
};
const sanDuoi = (x, y) => { for (let i = 0; i < 14; i++) { const t = (Math.floor(y / O) + i) * O; if (t >= y - 1 && doDuoc(x, t + 1)) return t; } return null; };

const CUON = [ // cuốn nâng cấp mở từ rương, chọn 1 trong 3
  { ten: 'Mực Đậm', mo: 'Đòn đánh +25%', ap: () => { P.he += 0.25; } },
  { ten: 'Thiết Bì', mo: 'Máu +30 và hồi đầy', ap: () => { P.toiDa += 30; P.mau = P.tre = P.toiDa; } },
  { ten: 'Khinh Công', mo: 'Né hồi nhanh gấp đôi', ap: () => { P.neHoi *= 0.5; } },
  { ten: 'Hút Mực', mo: 'Hạ quái hồi 6 máu', ap: () => { P.hut += 6; } },
  { ten: 'Nét Dài', mo: 'Tầm đánh xa hơn', ap: () => { P.tam += 10; } },
];
function chonCuon(i) {
  const c = K.chon?.[i];
  if (!c) return;
  c.ap(); K.chon = null;
  chu(P.x, P.y - 44, c.ten, '#ffd877', 12); vongSang(P.x, P.y - 16, '#ffd877', 46, 4, 0.5);
  keu(520, 0.35, 'triangle', 0.06, 2);
}

const DON = [ // năm đòn Bút Lông: thời gian, lúc trúng, sát thương, tầm; luot: tốc độ lao tới [trước, lúc vung]; sau: trúng cả sau lưng
  { dai: 0.26, tu: 0.07, den: 0.14, mau: 12, tam: 40, day: 70, luot: [0, 130] }, // đâm
  { dai: 0.26, tu: 0.07, den: 0.14, mau: 12, tam: 40, day: 70, luot: [45, 45] }, // hất
  { dai: 0.3, tu: 0.1, den: 0.18, mau: 14, tam: 52, day: 130, luot: [0, 40], sau: true }, // quét ngang
  { dai: 0.36, tu: 0.06, den: 0.26, mau: 18, tam: 46, day: 60, luot: [170, 170], sau: true }, // xoay lướt
  { dai: 0.52, tu: 0.22, den: 0.32, mau: 34, tam: 54, day: 230, luot: [60, 120] }, // bật cao bổ xuống
];


// ---------- bậc mực: sức mạnh càng cao, màu chiêu càng đậm nhưng vẫn trong tông của vũ khí ----------
const MOC_BAC = [1, 1.5, 2, 2.5]; // hệ số sát thương bắt đầu mỗi bậc
const MAU_BAC = [ // theo vũ khí rồi theo bậc; bảy màu từ tối đến sáng
  [ // Bút Lông: tím
    ['#3a3488', '#5a52c0', '#7a72e0', '#a29cf4', '#c8c4ff', '#ecebff', '#ffffff'],
    ['#2c1a86', '#4426c0', '#6a3cf0', '#8e62ff', '#b898ff', '#eadfff', '#ffffff'],
    ['#240a68', '#3a0c9c', '#5614cc', '#7a24f0', '#aa62ff', '#e4ccff', '#ffffff'],
    ['#14043c', '#220660', '#34088a', '#4c0cb4', '#7a1ee0', '#d9a8ff', '#ffffff'],
  ],
  [ // Quạt Giấy: ngọc
    ['#14565a', '#238a86', '#3cb8a8', '#6ee0c8', '#a8f4e0', '#e4fff6', '#ffffff'],
    ['#064e48', '#087a66', '#0ca884', '#28d8a4', '#7cf4c8', '#d6ffee', '#ffffff'],
    ['#03382e', '#045a42', '#067c52', '#0aa862', '#3ce08c', '#c4ffdc', '#ffffff'],
    ['#021e16', '#033424', '#044a30', '#066a3c', '#12a050', '#a8ffc4', '#ffffff'],
  ],
  [ // Nghiên Đá: hổ phách
    ['#6a4a0c', '#a87818', '#dca62c', '#ffd050', '#ffe690', '#fff6d4', '#ffffff'],
    ['#6a2c04', '#a84c08', '#e47410', '#ff9c20', '#ffc660', '#ffeccc', '#ffffff'],
    ['#561404', '#8a2404', '#c23a04', '#f0540a', '#ff8a3c', '#ffdcc0', '#ffffff'],
    ['#2e0a06', '#4c100a', '#70180c', '#98240e', '#cc3a14', '#ffb894', '#ffffff'],
  ],
];
const bacMuc = () => MOC_BAC.filter((m) => P.he >= m).length - 1; // 0..3
const mauMuc = () => MAU_BAC[P.vk][bacMuc()];
const rgb = (h) => [1, 3, 5].map((i) => parseInt(h.substr(i, 2), 16)).join(',');
function thuSuc() { P.he = MOC_BAC[(bacMuc() + 1) % MOC_BAC.length]; } // chỉ để thử: nhảy sang bậc kế
const nutSuc = document.getElementById('suc');
nutSuc.addEventListener('pointerdown', (e) => { e.preventDefault(); e.stopPropagation(); thuSuc(); });

// ---------- vũ khí: phím Q hoặc chạm ô vũ khí để đổi ----------
const VUKHI = [
  { ten: 'Bút Lông', mau: '#bcb8ff', don: DON }, // cận chiến, chuỗi năm đòn
  { ten: 'Quạt Giấy', mau: '#f4efe0', don: [ // đánh xa, vừa đi vừa đánh, máu sát thương thấp
    { dai: 0.3, tu: 0.09, den: 0.16, mau: 9, tam: 0, day: 60 },
    { dai: 0.3, tu: 0.09, den: 0.16, mau: 9, tam: 0, day: 60 },
    { dai: 0.46, tu: 0.18, den: 0.26, mau: 11, tam: 0, day: 90 },
  ] },
  { ten: 'Nghiên Đá', mau: '#8fa8f0', don: [ // chậm, rất mạnh, đang vung không bị hất; trên không thì bổ xuống
    { dai: 0.72, tu: 0.34, den: 0.44, mau: 38, tam: 46, day: 200 },
    { dai: 0.86, tu: 0.42, den: 0.52, mau: 55, tam: 52, day: 280 },
  ] },
];
const vk = () => VUKHI[P.vk];
function doiVuKhi() {
  if (K.xong || K.chon || P.mau <= 0) return;
  P.vk = (P.vk + 1) % VUKHI.length;
  P.don = -1; P.chuoi = 0; P.giang = false;
  chu(P.x, P.y - 46, vk().ten, vk().mau, 11); vongSang(P.x, P.y - 16, vk().mau, 26, 2);
  keu(440, 0.12, 'triangle', 0.04, 1.6);
}
function phong(goc, d, nang) { // phiến gió mực của quạt
  DAN.push({ x: P.x + P.dir * 12, y: P.y - 17, vx: Math.cos(goc) * 270 * P.dir, vy: Math.sin(goc) * 270, t: 0.7, d, nang, trung: new Set(), mau: mauMuc(), bac: bacMuc() });
}
function danBay(dt) {
  for (const v of DAN) {
    v.t -= dt; v.x += v.vx * dt; v.y += v.vy * dt;
    if (dac(v.x, v.y)) { v.t = 0; hat('muc', v.x - v.vx * 0.02, v.y, '#0a0618', 6, 60, 0.5); continue; }
    for (const q of E) {
      const to = q.loai === 'chua' ? 24 : 0;
      if (q.mau > 0 && !v.trung.has(q) && Math.abs(q.x - v.x) < 14 + to && Math.abs(q.y - 8 - to - v.y) < 18 + to) { v.trung.add(q); danhTrung(q, v.d, v.nang); }
    }
    for (const r of RUONG) if (!r.mo && Math.abs(r.x - v.x) < 14 && Math.abs(r.y - 8 - v.y) < 18) { moRuong(r); v.t = 0; }
  }
  DAN = DAN.filter((v) => v.t > 0);
}
function moRuong(r) {
  r.mo = true;
  K.chon = [...CUON].sort(() => Math.random() - 0.5).slice(0, 3);
  hat('lua', r.x, r.y - 10, '#ff7a2f', 20, 80, 0.8); keu(330, 0.3, 'triangle', 0.06, 2);
}
function giangXuong() { // nghiên bổ từ trên không chạm đất
  P.giang = false; P.cho = 0.3;
  window.HieuUng?.them('bua', P.x, P.y, P.dir, undefined, null, ['#0c0806', ...mauMuc()]);
  vongSang(P.x, P.y - 3, mauMuc()[3], 58, 3); // vòng chấn động đổi màu theo bậc
  PHEP.push({ t: 0, x: P.x, y: P.y, r: 80, mau: Math.round(48 * P.he) });
  K.rung = 12; bui(P.x, P.y, 24); loang(P.x, P.y, '#06030f', 36); vongSang(P.x, P.y - 4, '#8fa8f0', 70, 5, 0.3);
  xao(0.4, 300, 0.35); keu(80, 0.3, 'square', 0.08, 0.4);
}

const MAU_QUAI = { bo: 42, qua: 28, chua: 420 };
function quai(loai, x, y) {
  const q = { loai, x, y, goc: x, cao: y, vx: 0, vy: 0, dir: -1, mau: MAU_QUAI[loai], toiDa: MAU_QUAI[loai], st: 'cho', t: Math.random(), trang: 0, trung: false, lech: Math.random() * 9, tre: 1 };
  if (loai === 'bo') { // đặt xuống sàn, đo đoạn sàn nó được bò
    while (!doDuoc(q.x, q.y + 1) && q.y < M.cao) q.y += O;
    const di = (d) => { let px = q.x; while (doDuoc(px + d * 12, q.y + 1) && !dac(px + d * 12, q.y - 4) && !dac(px + d * 12, q.y - 14) && Math.abs(px - q.x) < 160) px += d * 4; return px; };
    q.min = di(-1); q.max = di(1); q.cao = q.y;
  }
  if (loai === 'chua') { q.min = M.trum.x0 + 48; q.max = M.trum.x1 - 56; q.san = M.trum.san; q.t = 1; }
  return q;
}

function lamLai() {
  M = BanDo.tao();
  BanDo.ve(M, S, anhDo);
  const { x, y } = M.vao;
  const vkCu = P?.vk || 0; // chơi ván mới vẫn giữ vũ khí đang cầm
  P = { x, y, vx: 0, vy: 0, dir: 1, mau: 100, tre: 100, toiDa: 100, he: 1, neHoi: 1, hut: 0, tam: 0, dat: true, roi: 0, ne: 0, neCho: 0, don: -1, dt: 0, chuoi: 0, cho: 0, daTrung: new Set(), dau: 0, bat: 0, chay: 0, dap: 0, buoc: 0, leo: false, nhay2: true, tha: 0 };
  E = M.quai.map((q) => quai(q.loai, q.x, q.y));
  RUONG = M.ruong.map((r) => { let ry = r.y; while (!doDuoc(r.x, ry + 1) && ry < M.cao) ry += O; return { x: r.x, y: ry, mo: false }; });
  HAT = []; CHU = []; VONG = []; BONG = []; SONG = [];
  window.HieuUng?.xoa();
  Object.assign(P, { khoa: 0, nhaDay: 0, nhaMep: 0, bamT: 0, bamD: 0, quayT: 0, treoT: 0, treo: null, len: null, truot: 0, phanh: false, giat: 0, bacCu: 0 });
  PHEP = []; DAN = [];P.cd = [0, 0, 0, 0]; P.vk = vkCu; P.giang = false;
  KHAN = Array.from({ length: 11 }, () => ({ x, y: y - 24, px: x, py: y - 24 }));
  K = { cam: Math.max(0, x - V / 2), camY: Math.max(0, Math.min(M.cao - VH, y - VH * 0.66)), chon: null, rung: 0, dung: 0, cham: 0, gio: 0, xong: null, choXong: 0, neDep: 0, loe: 0, mauLoe: '#fff', phong: 0, combo: 0, comboT: 0, tham: new Set() };
}

// ---------- hạt ----------
// kiểu: tia (vệt sáng), muc (giọt đọng lại), lua (tàn bay lên), bui
function hat(kieu, x, y, mau, so, luc = 90, song = 0.45, goc = null, xoe = Math.PI * 2) {
  for (let i = 0; i < so; i++) {
    const a = goc === null ? Math.random() * Math.PI * 2 : goc + (Math.random() - 0.5) * xoe, v = luc * (0.35 + Math.random());
    const t = song * (0.5 + Math.random());
    HAT.push({ kieu, x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - (kieu === 'muc' ? 70 : kieu === 'bui' ? 10 : 0), t, t0: t, mau, c: Math.random() < 0.3 ? 2 : 1.5 });
  }
}
function loang(x, y, mau, co) { // vết mực bám lên gạch
  gm.save();
  gm.globalCompositeOperation = 'source-atop';
  gm.fillStyle = mau;
  for (let i = 0; i < co; i++) gm.fillRect(Math.round((x + (Math.random() - 0.5) * co) * S), Math.round((y + Math.random() * 4) * S), 3 + Math.random() * 8, 3);
  gm.restore();
}
const vongSang = (x, y, mau, r, day = 3, song = 0.25) => VONG.push({ x, y, mau, r, day, t: song, t0: song });
const chu = (x, y, s, mau, co = 9) => CHU.push({ x, y, s, mau, co, t: 0.75, vx: (Math.random() - 0.5) * 30, vy: -60 });
const bui = (x, y, so, ngang = 0) => { for (let i = 0; i < so; i++) hat('bui', x + (Math.random() - 0.5) * 10, y - 1, '#8a80b8', 1, 18, 0.4, ngang || (Math.random() < 0.5 ? Math.PI : 0), 0.6); };
const datKhan = () => { for (const k of KHAN) { k.x = k.px = P.x; k.y = k.py = P.y - 24; } };
const conTrum = () => E.some((q) => q.loai === 'chua' && q.mau > 0);

// ---------- đánh nhau ----------
// ---------- tuyệt chiêu (bản xem thử hiệu ứng) ----------
const CHIEU = [
  { ten: 'Hỏa', mau: '#ff7a2f', hoi: 3 },
  { ten: 'Băng', mau: '#8fe4ff', hoi: 3 },
  { ten: 'Lôi', mau: '#c9a8ff', hoi: 3 },
  { ten: 'Độc', mau: '#b8e040', hoi: 4 },
];
function dungChieu(i) {
  const hu = window.HieuUng;
  if (!hu || K.xong || K.chon || P.mau <= 0 || P.cd[i] > 0) return;
  P.cd[i] = CHIEU[i].hoi;
  // nhắm quái gần nhất phía trước mặt, không có thì đánh ra trước 80
  const muc = E.filter((q) => q.mau > 0 && (q.x - P.x) * P.dir > 0 && Math.abs(q.x - P.x) < 200 && Math.abs(q.y - P.y) < 90).sort((a, b) => Math.abs(a.x - P.x) - Math.abs(b.x - P.x))[0];
  const x = muc ? muc.x : P.x + P.dir * 80;
  const y = sanDuoi(x, (muc ? muc.y : P.y) - 2) ?? P.y;
  const no = (t, nx, ny, r, mau, nhe) => PHEP.push({ t, x: nx, y: ny, r, mau, nhe });
  if (i === 0) { hu.them('thienThach', x, y, P.dir); no(0.62, x, y, 70, 45); }
  if (i === 1) { const s = sanDuoi(P.x, P.y - 2) ?? P.y; hu.them('bangNo', P.x, s, P.dir); no(0.75, P.x, s, 104, 30); }
  if (i === 2) { hu.them('setDanh', x, y, P.dir); for (const t of [0.76, 1.04, 1.26]) no(t, x, y, 46, 18, t > 0.8); }
  if (i === 3) { hu.them('mayDoc', x, y, P.dir, 4); for (let k = 1; k <= 8; k++) no(k * 0.5, x, y, 95, 6, true); }
  chu(P.x, P.y - 44, CHIEU[i].ten, CHIEU[i].mau, 12);
  keu(300 + i * 90, 0.3, 'triangle', 0.05, 2);
}
function phepNo(dt) {
  for (const p of PHEP) {
    p.t -= dt;
    if (p.t > 0) continue;
    for (const q of E) if (q.mau > 0 && Math.abs(q.x - p.x) < p.r && Math.abs(q.y - p.y) < 80) danhTrung(q, { mau: p.mau, day: 0 }, false, p.nhe);
    if (!p.nhe) K.rung = Math.max(K.rung, 8);
  }
  PHEP = PHEP.filter((p) => p.t > 0);
}
function goiQuai() { // để thử chiêu: thả vài con bọ trước mặt
  for (const d of [60, 95, 130]) if (!dac(P.x + P.dir * d, P.y - 10)) E.push(quai('bo', P.x + P.dir * d, P.y - 2));
}

function danhTrung(q, d, nang, nhe) { // nhe: sát thương rỉ, không khựng hình
  const sat = Math.round(d.mau * P.he), chua = q.loai === 'chua';
  q.mau -= sat;
  q.trang = 0.11;
  if (!chua) { // trùm nặng, không bị đẩy hay choáng
    q.vx = P.dir * d.day * (q.loai === 'qua' ? 0.8 : 1);
    if (q.loai === 'qua') q.vy = -50;
    if (nang || q.st === 'gong') { q.st = 'choang'; q.t = nang ? 0.55 : 0.3; }
  }
  if (!nhe) { K.dung = nang ? 0.05 : 0.015; K.rung = nang ? 7 : 3; }
  K.phong = Math.max(K.phong, nang ? 0.05 : 0.015);
  K.combo++; K.comboT = 2.2;
  const x = q.x - P.dir * 5, y = q.y - 10, goc = P.dir > 0 ? 0 : Math.PI;
  if (nhe) hat('lua', x, y, '#b8e040', 3, 30, 0.4);
  else if (HU()) HU().them(nang ? 'chiMang' : 'trung', x, y + (nang ? 26 : 20), P.dir);
  else hat('tia', x, y, nang ? '#ffb347' : '#fff2cc', nang ? 16 : 8, nang ? 230 : 160, 0.22, goc, 1.8);
  hat('muc', x, y, '#0a0618', nang ? 16 : 6, nang ? 130 : 80, 0.7, goc - 0.5 * P.dir, 1.6);
  if (nang) { K.loe = 0.07; K.mauLoe = '#ffdca8'; }
  if (!HU()) { if (nang) { hat('lua', x, y, '#ff7a2f', 18, 80, 0.7); vongSang(x, y, '#ffb347', 34, 4); } vongSang(x, y, '#ffffff', nang ? 20 : 12, 2, 0.12); }
  chu(q.x, q.y - (chua ? 56 : 26), String(sat), nang ? '#ffb347' : '#ffffff', nang ? 13 : 9);
  xao(nang ? 0.2 : 0.09, nang ? 700 : 1500, nang ? 0.25 : 0.14);
  keu(nang ? 110 : 190, nang ? 0.2 : 0.07, 'square', nang ? 0.08 : 0.035, 0.4);
  if (q.mau <= 0) {
    hat('muc', q.x, q.y - 10, '#0a0618', 34, 150, 0.9);
    hat('lua', q.x, q.y - 10, q.loai === 'bo' ? '#a98bff' : '#f4efe0', 22, 70, 0.9);
    if (HU()) HU().them('tan', q.x, q.y, P.dir);
    else vongSang(q.x, q.y - 10, '#a98bff', 44, 3, 0.35);
    if (q.loai !== 'qua') loang(q.x, q.y, '#06030f', 30);
    if (P.hut && P.mau < P.toiDa) { P.mau = Math.min(P.toiDa, P.mau + P.hut); chu(P.x, P.y - 40, `+${P.hut}`, '#7dffa0'); }
    if (chua) { for (const k of E) if (k !== q) k.mau = 0; SONG = []; K.cham = 1.2; K.rung = 14; chu(q.x, q.y - 70, 'Hạ trùm!', '#7ff0ff', 16); }
    K.dung = Math.max(K.dung, 0.035);
    xao(0.3, 500, 0.2); keu(90, 0.25, 'sawtooth', 0.05, 0.4);
  }
}

function nhanDon(sat, tuX) {
  if (P.mau <= 0) return false;
  if (P.ne > 0.07) { // né đẹp: chậm lại một nhịp
    if (K.neDep <= 0) { K.neDep = 0.6; K.cham = 0.45; chu(P.x, P.y - 40, 'Né!', '#7ff0ff', 12); vongSang(P.x, P.y - 14, '#7ff0ff', 40, 2, 0.4); keu(600, 0.25, 'sine', 0.06, 2); }
    return false;
  }
  if (P.dau > 0) return false;
  P.mau -= sat; P.dau = 0.8; P.leo = false; P.treo = P.len = null; P.nhaDay = P.nhaMep = 0.5;
  if (!(P.vk === 2 && P.don >= 0)) { // đang vung nghiên thì chịu đòn mà không bị cắt
    P.bat = 0.22; P.don = -1; P.giang = false;
    P.vx = Math.sign(P.x - tuX || 1) * 140; P.vy = -150; P.dat = false;
  }
  K.rung = 8; K.dung = 0.1; K.loe = 0.12; K.mauLoe = '#ff3355'; K.combo = 0;
  hat('tia', P.x, P.y - 16, '#ff5a6e', 14, 180, 0.3);
  vongSang(P.x, P.y - 16, '#ff5a6e', 28, 3);
  chu(P.x, P.y - 40, `-${sat}`, '#ff5a6e', 11);
  xao(0.18, 500, 0.3); keu(150, 0.22, 'sawtooth', 0.07, 0.3);
  if (P.mau <= 0) { P.mau = 0; K.choXong = 0.9; hat('muc', P.x, P.y - 14, '#2f4c8c', 40, 160, 1); }
  return true;
}

// ---------- nhân vật ----------
function nhanVat(dt) {
  P.ne -= dt; P.neCho -= dt; P.dau -= dt; P.bat -= dt; P.cho -= dt; P.roi -= dt; P.dap -= dt; P.tha -= dt; P.giat -= dt;
  if (bacMuc() !== P.bacCu) { // đổi bậc mực: báo cho người chơi
    P.bacCu = bacMuc(); const c = mauMuc()[4];
    chu(P.x, P.y - 50, `Mực bậc ${P.bacCu + 1}`, c, 11); vongSang(P.x, P.y - 16, c, 34, 3);
  }
  nutSuc.textContent = `Mạnh ${bacMuc() + 1}/4 (M)`;
  if (P.cho <= 0 && P.don < 0) P.chuoi = 0;
  P.khoa -= dt; P.nhaDay -= dt; P.nhaMep -= dt; P.bamT -= dt; P.quayT -= dt;
  const song = P.mau > 0;
  const di = song ? (giu.phai ? 1 : 0) - (giu.trai ? 1 : 0) : 0;
  const doc = song ? (giu.xuong ? 1 : 0) - (giu.len ? 1 : 0) : 0;
  if (treoMep(dt, di)) return;

  // bám dây: bấm ↑↓, hoặc cứ nhảy chạm vào dây là tự bám
  if (!P.leo && !P.giang && P.nhaDay <= 0 && P.bat <= 0 && P.don < 0 && P.ne <= 0 && (doc || (!P.dat && P.vy > -150 && (!di || P.vy > 0)))) {
    const x = doc > 0 ? coXich(P.x, P.y + 2) ?? (P.dat ? null : coXich(P.x, P.y - 14)) : coXich(P.x, P.y - 14);
    if (x !== null) { P.leo = true; P.x = x; P.vx = P.vy = 0; bui(x, P.y - 24, 3); keu(520, 0.04, 'square', 0.02, 0.8); }
  }
  if (P.leo && di && !doc && doDuoc(P.x, P.y + 1)) P.leo = false; // chân chạm sàn thì bước ra

  if (song && bam.ne > 0 && P.neCho <= 0 && P.bat <= 0) {
    bam.ne = 0; P.ne = 0.32; P.neCho = 0.32 + 0.35 * P.neHoi; P.don = -1; P.leo = false;
    P.cho = 0.75; // lăn xong vẫn nối tiếp chuỗi chém
    if (di) P.dir = di;
    bui(P.x, P.y, 8, P.dir > 0 ? Math.PI : 0);
    xao(0.18, 1100, 0.12);
  }
  if (song && bam.danh > 0 && P.don < 0 && P.ne <= 0 && P.bat <= 0) {
    bam.danh = 0; P.leo = false;
    if (di) P.dir = di;
    if (P.vk === 2 && !P.dat) { P.giang = true; P.vy = 380; P.vx = 0; P.chuoi = 0; }
    else { P.don = P.chuoi % vk().don.length; P.dt = 0; P.daTrung.clear(); }
  }

  // nhảy: từ đất, từ xích, hoặc nhảy thêm lần hai trên không
  if (song && bam.nhay > 0 && P.bat <= 0) {
    const tuDat = P.dat || P.roi > 0 || P.leo;
    if (P.dat && doc > 0 && oTai(P.x, P.y + 1) === BanDo.SAN_GO) { bam.nhay = 0; P.tha = 0.22; P.dat = false; }
    else if (!tuDat && P.bamT > 0) { bam.nhay = 0; dapTuong(P.bamD); } // đạp tường bật ra
    else if (tuDat || P.nhay2) {
      if (P.leo) { P.nhaDay = 0.25; if (di) { P.vx = di * 150; P.dir = di; P.khoa = 0.2; } } // đu văng khỏi dây
      bam.nhay = 0; P.ne = 0; P.leo = false;
      if (!tuDat) { P.nhay2 = false; vongSang(P.x, P.y, '#9fb4ff', 16, 2); }
      P.vy = tuDat ? -318 : -285; P.dat = false; P.roi = 0;
      bui(P.x, P.y, 7);
      keu(tuDat ? 260 : 380, 0.09, 'triangle', 0.025, 1.8);
    }
  }
  if (!giu.nhay && P.vy < -120 && P.bat <= 0) P.vy = -120; // thả nút sớm thì nhảy thấp
  if (P.dat && doc > 0 && oTai(P.x, P.y + 1) === BanDo.SAN_GO && !P.leo) { P.tha = 0.22; P.dat = false; }

  if (P.leo) { P.vx = 0; P.vy = doc > 0 ? 200 : doc * 118; P.nhay2 = true; } // leo lên từ tốn, tụt xuống nhanh
  else if (P.ne > 0) { P.vx = P.dir * 250; P.vy = 0; }
  else if (P.bat > 0) { /* đang bị hất */ }
  else if (P.giang) { P.vx = 0; P.vy = Math.max(P.vy, 380); }
  else if (P.don >= 0) {
    const d = vk().don[P.don];
    if (P.vk === 1) { P.vx = di * 100; if (di) P.dir = di; } // quạt: vừa đi vừa phất
    else if (P.vk === 2) P.vx = P.dat ? 0 : di * 60;
    else P.vx = P.dat ? (P.dt < d.den ? P.dir * d.luot[P.dt < d.tu ? 0 : 1] : 0) : di * 90;
    if (!P.dat && P.dt < d.den && P.vy > 0) P.vy *= Math.pow(0.002, dt); // đánh trên không thì treo lại một nhịp
  } else if (P.khoa <= 0) { // vừa đạp tường hay đu dây thì giữ đà một nhịp
    // tăng tốc nhanh, buông ra thì trượt một chút rồi dừng
    const dich = di * 132, gia = (di ? (Math.sign(P.vx) === -di ? 2200 : 1100) : 1400) * dt;
    P.vx += Math.max(-gia, Math.min(gia, dich - P.vx));
    if (di) { if (di !== P.dir && P.dat) { P.quayT = 0.09; bui(P.x, P.y, 4, di > 0 ? Math.PI : 0); } P.dir = di; }
  }
  P.phanh = P.dat && P.don < 0 && P.ne <= 0 && (P.quayT > 0 || (Math.abs(P.vx) > 45 && di !== Math.sign(P.vx)));

  if (P.don >= 0) {
    const d = vk().don[P.don], nang = P.don === vk().don.length - 1;
    const truocDt = P.dt;
    P.dt += dt;
    if (P.vk === 1 && truocDt < d.tu && P.dt >= d.tu) { // quạt: phóng phiến gió, đòn cuối ra ba phiến
      for (const goc of nang ? [-0.2, 0, 0.2] : [0]) phong(goc, d, nang);
      xao(0.14, 2600, 0.1);
      P.giat = 0.1; if (P.dat) bui(P.x - P.dir * 3, P.y, nang ? 10 : 5, P.dir > 0 ? Math.PI : 0); // giật lùi một nhịp theo luồng gió
    }
    if (P.vk === 2 && truocDt < d.tu && P.dt >= d.tu) { // nghiên: nện đất, chấn động quanh chỗ nện
      window.HieuUng?.them('bua', P.x, P.y, P.dir, undefined, null, ['#0c0806', ...mauMuc()]);
      if (P.dat) vongSang(P.x + P.dir * 34, P.y - 3, mauMuc()[3], nang ? 46 : 34, 3); // vòng chấn động đổi màu theo bậc
      if (P.dat) { const x = P.x + P.dir * 34; PHEP.push({ t: 0.02, x, y: P.y, r: nang ? 66 : 48, mau: Math.round((nang ? 24 : 16) * P.he) }); bui(x, P.y, 18); loang(x, P.y, '#06030f', 26); }
      K.rung = Math.max(K.rung, 8); xao(0.3, 350, 0.3); keu(70, 0.25, 'square', 0.07, 0.4);
    }
    if (P.vk === 0 && truocDt < d.tu && P.dt >= d.tu) {
      // đòn ba trên đất dùng nhát bổ lửa (có nứt đất), còn lại dùng nhát chém
      HU()?.them(nang && P.dat ? 'bo' : P.don === 0 ? 'dam' : 'chem', P.x, P.y, P.dir, undefined, nang && P.dat ? null : P, nang && P.dat ? ['#0b0618', ...mauMuc()] : mauMuc()); // vệt đâm, chém đi theo người
      if (P.don === 3) HU()?.them('chem', P.x, P.y, -P.dir, undefined, P, mauMuc()); // đòn xoay quét cả sau lưng
      xao(nang ? 0.22 : 0.12, nang ? 900 : 2200, nang ? 0.2 : 0.09);
      if (nang && P.dat) { const x = P.x + P.dir * 30; bui(x, P.y, 12); hat('lua', x, P.y - 4, '#ff7a2f', 20, 90, 0.8, -Math.PI / 2, 2.2); vongSang(x, P.y - 3, '#ff8a3a', 30, 3); K.rung = Math.max(K.rung, 4); loang(x, P.y, '#2a0f10', 14); }
    }
    if (P.vk !== 1 && P.dt >= d.tu && P.dt <= d.den) {
      const tren = nang ? 38 : 32, duoi = P.dat ? tren : 52; // trên không thì quét cả xuống dưới chân
      for (const q of E) {
        if (q.mau <= 0 || P.daTrung.has(q)) continue;
        const to = q.loai === 'chua' ? 26 : 0;
        const x = (q.x - P.x) * P.dir, y = (q.y - 8 - to) - (P.y - 16);
        if (x > (d.sau ? -(d.tam + P.tam) : -12) - to && x < d.tam + P.tam + 8 + to && y > -tren - to && y < duoi + to && !dac((P.x + q.x) / 2, P.y - 16)) { P.daTrung.add(q); danhTrung(q, d, nang); }
      }
      for (const r of RUONG) {
        const x = (r.x - P.x) * P.dir;
        if (!r.mo && x > -10 && x < d.tam + P.tam && Math.abs(r.y - P.y) < 26) moRuong(r);
      }
    }
    if (P.dt >= d.dai) { P.chuoi = nang ? 0 : P.don + 1; P.don = -1; P.cho = 0.45; }
  }

  // di chuyển và va vào gạch
  const vyTruoc = P.vy, dang = P.dat;
  if (P.ne <= 0 && !P.leo) P.vy = Math.min(420, P.vy + 900 * dt);
  // trượt tường: đang rơi mà ép vào vách
  P.truot = 0;
  if (song && di && P.vy > 0 && !dang && !P.leo && !P.giang && P.don < 0 && P.ne <= 0 && P.bat <= 0 && P.khoa <= 0 && dac(P.x + di * 8, P.y - 8) && dac(P.x + di * 8, P.y - 22)) {
    P.truot = P.bamD = di; P.dir = di; P.bamT = 0.12; P.vy = Math.min(P.vy, 55);
    if (Math.random() < dt * 22) hat('bui', P.x + di * 6, P.y - 30, '#8a80b8', 1, 16, 0.4);
  }
  const nx = P.x + P.vx * dt;
  if (!thanVuong(nx, P.y, 28)) P.x = nx;
  else {
    const d = Math.sign(P.vx);
    while (!thanVuong(P.x + d, P.y, 28)) P.x += d;
    P.vx = 0;
  }
  if (song && di && !dang && !P.leo && !P.giang && P.don < 0 && P.ne <= 0 && P.bat <= 0 && P.nhaMep <= 0 && P.vy >= -60) timMep(di);
  const truoc = P.y;
  P.y += P.vy * dt;
  P.dat = false;
  if (P.vy < 0) {
    if (dac(P.x - 5, P.y - 28) || dac(P.x + 5, P.y - 28)) { P.y = (Math.floor((P.y - 28) / O) + 1) * O + 28; P.vy = 0; }
    if (P.leo && coXich(P.x, P.y - 2) === null) { P.y = Math.ceil((P.y - 1) / O) * O; P.vy = 0; P.leo = false; P.dat = true; } // leo hết dây thì đứng lên sàn
  } else {
    const t = Math.floor(P.y / O) * O;
    if (truoc <= t + 0.5) for (const dx of [-5, 5]) {
      const v = oTai(P.x + dx, P.y);
      if (v === BanDo.DAT || (v === BanDo.SAN_GO && P.tha <= 0 && !P.leo)) { P.y = t; P.vy = 0; P.dat = true; P.leo = false; }
    }
    if (P.leo && coXich(P.x, P.y - 2) === null && coXich(P.x, P.y - 20) === null) P.leo = false;
  }
  if (P.dat) P.nhay2 = true;
  if (P.giang && (P.dat || P.leo)) { if (P.dat) giangXuong(); else P.giang = false; }
  if (P.dat && !dang && vyTruoc > 200) { P.dap = 0.14; bui(P.x, P.y, 10); keu(90, 0.08, 'sine', 0.05, 0.6); }
  if (dang && !P.dat && P.vy >= 0 && P.tha <= 0) P.roi = 0.1; // vừa bước khỏi mép vẫn nhảy được
  if (P.dat && Math.abs(P.vx) > 20 && (P.don < 0 || P.vk === 1) && P.ne <= 0) { // cầm quạt thì đánh vẫn bước
    P.chay += dt * 12;
    const nhip = Math.floor(P.chay / Math.PI);
    if (nhip !== P.buoc) { P.buoc = nhip; bui(P.x - P.dir * 4, P.y, 3, P.dir > 0 ? Math.PI : 0); xao(0.05, 400, 0.05); }
  }
  if (P.leo && P.vy) P.chay += dt * 9;
  if (oTai(P.x, P.y - 3) === BanDo.CHONG && P.dau <= 0) { // chông: mất máu và nảy lên
    const ne = P.ne; P.ne = 0;
    if (nhanDon(12, P.x + P.dir)) { P.vy = -300; P.nhay2 = true; } else P.ne = ne;
  }
}

// ---------- bám mép, đạp tường ----------
function dapTuong(d) { // d: phía có tường
  P.vy = -300; P.vx = -d * 165; P.dir = -d; P.khoa = 0.17; P.bamT = 0; P.nhay2 = true; P.dat = false;
  bui(P.x + d * 6, P.y - 10, 7, d > 0 ? Math.PI : 0); keu(320, 0.09, 'triangle', 0.03, 1.7);
}
function timMep(d) { // tay chạm mép gạch phía trước thì bám lại
  const tx = Math.floor((P.x + d * 9) / O), mat = d > 0 ? tx * O : (tx + 1) * O, x = mat - d * 6.5;
  if (Math.abs(P.x - x) > 5) return;
  for (let ty = Math.ceil((P.y - 38) / O); ty * O <= P.y - 18; ty++) {
    const top = ty * O, mx = tx * O + 8;
    if (!dac(mx, top + 2) || dac(mx, top - 2) || dac(mx, top - 18) || dac(P.x, top - 2) || thanVuong(x, top + 28, 28)) continue;
    P.treo = { d, mat, top }; P.treoT = 0; P.x = x; P.y = top + 28; P.vx = P.vy = 0; P.dir = d; P.nhay2 = true; P.truot = 0;
    bui(mat, top, 5); keu(200, 0.06, 'square', 0.03, 0.6);
    return;
  }
}
function treoMep(dt, di) { // trả về true khi đang treo hoặc đang leo, lúc đó bỏ qua điều khiển thường
  if (P.len) {
    const L = P.len;
    L.t += dt;
    const k = Math.min(1, L.t / 0.3);
    P.y = L.y0 + (L.y1 - L.y0) * Math.min(1, k / 0.65);
    P.x = L.x0 + (L.x1 - L.x0) * Math.max(0, (k - 0.55) / 0.45);
    if (k >= 1) { P.len = null; P.dat = true; bui(P.x, P.y, 6); }
    return true;
  }
  const T = P.treo;
  if (!T) return false;
  P.treoT += dt; P.vx = P.vy = 0; P.dat = false; P.chay = 0;
  if (bam.nhay > 0 && di === -T.d) { bam.nhay = 0; P.treo = null; P.nhaMep = 0.25; dapTuong(T.d); return true; }
  if (bam.nhay > 0 || (giu.len && P.treoT > 0.12)) {
    bam.nhay = 0; P.treo = null; P.nhaMep = 0.3;
    const x1 = T.mat + T.d * 8;
    if (!thanVuong(x1, T.top, 28)) P.len = { t: 0, x0: P.x, y0: P.y, x1, y1: T.top };
    else P.vy = -300;
    return true;
  }
  if (giu.xuong) { P.treo = null; P.nhaMep = 0.3; P.nhaDay = 0.2; return false; }
  return true;
}

// ---------- quái ----------
function quaiChay(q, dt) {
  q.trang -= dt; q.t -= dt;
  const dx = P.x - q.x, dy = (P.y - 14) - q.y;
  if (q.loai === 'chua') return trumChay(q, dt, dx);
  if (Math.abs(dx) > 260 || Math.abs(dy) > 130) { q.st = 'cho'; q.vx = 0; return; } // ở xa thì nghỉ
  const thay = !dac((q.x + P.x) / 2, (q.y + P.y) / 2 - 12);
  if (q.st === 'choang') {
    if (q.t <= 0) { q.st = 'cho'; q.t = 0.3; }
    q.vx *= Math.pow(0.02, dt);
  } else if (q.loai === 'bo') {
    if (q.st === 'cho') {
      q.vx *= Math.pow(0.001, dt);
      if (q.x <= q.min + 1) q.dir = 1; else if (q.x >= q.max - 1) q.dir = -1;
      if (Math.abs(q.vx) < 30) q.x += q.dir * 22 * dt;
      if (q.t <= 0 && thay && Math.abs(dx) < 95 && Math.abs(P.y - q.y) < 30) { q.st = 'gong'; q.t = 0.55; q.dir = Math.sign(dx) || 1; keu(130, 0.3, 'sawtooth', 0.025, 1.6); }
    } else if (q.st === 'gong') {
      q.vx = 0;
      if (Math.random() < dt * 20) bui(q.x - q.dir * 8, q.y, 1, q.dir > 0 ? Math.PI : 0);
      if (q.t <= 0) { q.st = 'lao'; q.t = 0.38; q.trung = false; bui(q.x, q.y, 8); }
    } else if (q.st === 'lao') {
      q.vx = q.dir * 210;
      if (Math.random() < dt * 40) bui(q.x - q.dir * 12, q.y, 1, q.dir > 0 ? Math.PI : 0);
      if (!q.trung && Math.abs(dx) < 17 && Math.abs(P.y - q.y) < 18) q.trung = nhanDon(12, q.x);
      if (q.t <= 0) { q.st = 'cho'; q.t = 0.9; q.vx = 0; }
    }
    q.x = Math.max(q.min, Math.min(q.max, q.x + q.vx * dt));
    return;
  } else {
    if (q.st === 'cho') {
      q.vx *= Math.pow(0.001, dt);
      q.dir = Math.sign(dx) || 1;
      const nx = q.x + (q.goc - q.x) * dt * 0.8, ny = q.y + (q.cao + Math.sin(K.gio * 3 + q.lech) * 6 - q.y) * dt * 3;
      if (!dac(nx, ny)) { q.x = nx; q.y = ny; }
      q.vy = 0;
      if (q.t <= 0 && thay && Math.abs(dx) < 140) { q.st = 'gong'; q.t = 0.6; keu(700, 0.2, 'square', 0.018, 1.4); }
    } else if (q.st === 'gong') {
      q.vx *= Math.pow(0.001, dt);
      q.dir = Math.sign(dx) || 1;
      if (q.t <= 0) {
        const xa = Math.hypot(dx, dy) || 1;
        q.st = 'lao'; q.t = 0.55; q.trung = false; q.vx = dx / xa * 210; q.vy = dy / xa * 210;
        xao(0.25, 1800, 0.08);
      }
    } else if (q.st === 'lao') {
      const ny = q.y + q.vy * dt;
      if (!dac(q.x, ny + Math.sign(q.vy) * 6)) q.y = ny;
      if (Math.random() < dt * 30) hat('lua', q.x - q.dir * 10, q.y, '#f4efe0', 1, 20, 0.5);
      if (!q.trung && Math.abs(dx) < 16 && Math.abs(dy) < 18) q.trung = nhanDon(10, q.x);
      if (q.t <= 0) { q.st = 'cho'; q.t = 1.1; q.goc = q.x; }
    }
  }
  const nx = q.x + q.vx * dt;
  if (!dac(nx + Math.sign(q.vx) * 8, q.y - 4)) q.x = nx;
}

// trùm: lao húc, nhảy dộng tạo sóng đất (nhảy qua hoặc lăn qua), còn nửa máu thì gọi quạ
function trumChay(q, dt, dx) {
  if (P.x < M.trum.x0 + 40 || Math.abs(P.y - q.san) > 130) return;
  const du = q.mau < q.toiDa / 2;
  if (du && !q.goi) { q.goi = true; E.push(quai('qua', q.x - 80, q.san - 108), quai('qua', q.x + 30, q.san - 96)); chu(q.x, q.y - 66, 'Gọi quạ!', '#ff5a6e', 12); keu(80, 0.6, 'sawtooth', 0.09, 0.6); }
  if (q.st === 'cho') {
    q.dir = Math.sign(dx) || 1;
    q.x += q.dir * 26 * dt;
    if (q.t <= 0) { q.kieu = Math.random() < 0.5 ? 'lao' : 'nhay'; q.st = 'gong'; q.t = du ? 0.55 : 0.75; keu(70, 0.5, 'sawtooth', 0.07, 1.8); }
  } else if (q.st === 'gong') {
    if (q.t <= 0) {
      q.trung = false;
      if (q.kieu === 'lao') { q.st = 'lao'; q.t = 0.75; q.vx = q.dir * (du ? 260 : 220); }
      else { q.st = 'bay'; q.vy = -330; q.vx = Math.max(-170, Math.min(170, dx / 0.73)); bui(q.x, q.y, 16); }
    }
  } else if (q.st === 'lao') {
    if (Math.random() < dt * 60) bui(q.x - q.dir * 30, q.y, 1, q.dir > 0 ? Math.PI : 0);
    if (!q.trung && Math.abs(dx) < 34 && P.y > q.y - 36) q.trung = nhanDon(18, q.x);
    if (q.t <= 0) { q.st = 'cho'; q.t = du ? 0.6 : 1.1; q.vx = 0; }
  } else if (q.st === 'bay') {
    q.vy += 900 * dt; q.y += q.vy * dt;
    if (!q.trung && Math.abs(dx) < 32 && Math.abs(P.y - q.y) < 30) q.trung = nhanDon(16, q.x);
    if (q.y >= q.san) {
      q.y = q.san; q.vy = q.vx = 0; q.st = 'cho'; q.t = du ? 0.7 : 1.2;
      SONG.push({ x: q.x, vx: -170, t: 1.6 }, { x: q.x, vx: 170, t: 1.6 });
      K.rung = 11; bui(q.x, q.y, 26); if (HU()) HU().them('dongDat', q.x, q.y); else vongSang(q.x, q.y - 4, '#c9a8ff', 60, 5, 0.35); xao(0.4, 300, 0.35); loang(q.x, q.y, '#1a0c30', 24);
    }
  } else { q.st = 'cho'; q.t = 0.5; }
  q.x = Math.max(q.min, Math.min(q.max, q.x + q.vx * dt));
}

function khanBay(dt) { // khăn: chuỗi đốt, đốt đầu dính cổ, các đốt sau bay theo gió
  const dau = KHAN[0];
  dau.x = P.x - P.dir * 2; dau.y = P.y - (P.ne > 0 ? 14 : 24);
  for (let i = 1; i < KHAN.length; i++) {
    const p = KHAN[i], vx = (p.x - p.px) * 0.86, vy = (p.y - p.py) * 0.86;
    p.px = p.x; p.py = p.y;
    p.x += vx - P.dir * 22 * dt + Math.sin(K.gio * 9 - i * 0.8) * 0.12;
    p.y += vy + 26 * dt + Math.cos(K.gio * 7 - i * 0.9) * 0.14;
  }
  for (let lan = 0; lan < 3; lan++) for (let i = 1; i < KHAN.length; i++) {
    const a = KHAN[i - 1], b = KHAN[i], dx = b.x - a.x, dy = b.y - a.y, xa = Math.hypot(dx, dy) || 1;
    if (xa > 2.6) { b.x = a.x + dx / xa * 2.6; b.y = a.y + dy / xa * 2.6; }
  }
}

function buoc(dt) {
  K.rung *= Math.pow(0.001, dt);
  K.phong *= Math.pow(0.0005, dt);
  K.loe -= dt;
  for (const k in bam) bam[k] -= dt;
  if (K.xong) { K.gio += dt * 0.3; return; }
  if (K.chon) return; // đang chọn cuốn thì game đứng yên
  if (K.dung > 0) { K.dung -= dt; return; } // khựng khi trúng đòn
  K.neDep -= dt; K.comboT -= dt;
  if (K.comboT <= 0) K.combo = 0;
  if (K.cham > 0) { K.cham -= dt; dt *= 0.35; }
  K.gio += dt;
  nhanVat(dt);
  khanBay(dt);
  if (P.ne > 0 && (!BONG.length || BONG[BONG.length - 1].t < 0.19)) BONG.push({ x: P.x, y: P.y, dir: P.dir, t: 0.24 });
  for (const b of BONG) b.t -= dt;
  BONG = BONG.filter((b) => b.t > 0);
  for (const q of E) if (q.mau > 0) { quaiChay(q, dt); q.tre += (q.mau / q.toiDa - q.tre) * Math.min(1, dt * 6); }
  P.tre += (P.mau - P.tre) * Math.min(1, dt * 3);
  for (const s of SONG) {
    s.t -= dt; s.x += s.vx * dt;
    if (s.x < M.trum.x0 || s.x > M.trum.x1) s.t = 0;
    if (Math.random() < dt * 30) bui(s.x, M.trum.san, 1);
    if (Math.abs(s.x - P.x) < 9 && P.y > M.trum.san - 14 && P.y < M.trum.san + 4 && P.ne <= 0.07) nhanDon(14, s.x);
  }
  SONG = SONG.filter((s) => s.t > 0);
  window.HieuUng?.buoc(dt);
  phepNo(dt);
  danBay(dt);
  for (let i = 0; i < 4; i++) P.cd[i] -= dt;
  for (const h of HAT) {
    h.t -= dt;
    if (h.kieu === 'muc') h.vy += 420 * dt;
    else if (h.kieu === 'lua') { h.vy -= 60 * dt; h.vx *= Math.pow(0.1, dt); h.vy *= Math.pow(0.2, dt); }
    else { h.vx *= Math.pow(h.kieu === 'tia' ? 0.01 : 0.05, dt); h.vy *= Math.pow(0.02, dt); }
    h.x += h.vx * dt; h.y += h.vy * dt;
    if (h.kieu === 'muc' && dac(h.x, h.y)) { h.t = 0; loang(h.x, h.y - 2, h.mau, 3); }
  }
  HAT = HAT.filter((h) => h.t > 0);
  for (const v of VONG) v.t -= dt;
  VONG = VONG.filter((v) => v.t > 0);
  for (const c of CHU) { c.t -= dt; c.vy += 140 * dt; c.x += c.vx * dt; c.y += c.vy * dt; }
  CHU = CHU.filter((c) => c.t > 0);
  if (K.choXong > 0) { K.choXong -= dt; if (K.choXong <= 0) K.xong = 'thua'; }
  if (P.mau > 0 && !conTrum() && P.x > M.trum.x1 - 50 && Math.abs(P.y - M.trum.san) < 8) K.xong = 'thang';
  const ph = phongHienTai();
  if (ph) K.tham.add(ph);
  // camera theo cả hai chiều
  const dx = Math.max(0, Math.min(M.rong - V, P.x - V / 2 + P.dir * 30));
  const dy = Math.max(0, Math.min(M.cao - VH, P.y - VH * 0.66 + (giu.xuong && P.dat ? 50 : giu.len && P.dat ? -40 : 0)));
  K.cam += (dx - K.cam) * Math.min(1, dt * 6);
  K.camY += (dy - K.camY) * Math.min(1, dt * 6);
}
const phongHienTai = () => M.phong.find((p) => P.x >= p.x0 && P.x < p.x1 && P.y - 8 >= p.y0 && P.y - 8 < p.y1);

// ---------- vẽ (tọa độ thế giới, camera đã dời sẵn) ----------
const hop = (v) => Math.round(v * S) / S;
const o = (c, x, y, w = 1, h = 1) => { g.fillStyle = c; g.fillRect(hop(x), hop(y), w, h); };

function dan(hinh, x, y, dir, xoay = 0, tamY = 0, to = 1) { // dán hình đã dựng, chân đặt tại x,y
  g.save();
  g.translate(hop(x), hop(y));
  g.scale(dir * to, to);
  if (xoay) { g.translate(0, -tamY); g.rotate(xoay); g.translate(0, tamY); }
  g.drawImage(hinh.cv, -hinh.ox / S, -hinh.oy / S, hinh.cv.width / S, hinh.cv.height / S);
  g.restore();
}

const trangThai = () => (P.mau <= 0 ? 'dau' : P.len ? 'leomep' : P.treo ? 'treo' : P.ne > 0 ? 'ne' : P.don >= 0 || P.giang ? 'danh' : P.bat > 0 ? 'dau' : P.leo ? 'leo' : P.truot ? 'truot' : !P.dat ? (P.vy < 0 ? 'nhay' : 'roi') : P.phanh ? 'phanh' : Math.abs(P.vx) > 20 ? 'chay' : 'dung');
// đòn ba: bút xoay cả người lấy đà, quạt quay tít như múa
function dangDanh() {
  let xoay = 0, ngang = P.dir;
  if (P.don === 3 && P.vk === 0) { const c = Math.cos(P.dt / vk().don[3].dai * Math.PI * 4); ngang = P.dir * (c < 0 ? -1 : 1) * Math.max(0.35, Math.abs(c)); } // xoay hai vòng
  if (P.don === 2 && P.vk === 1) { const c = Math.cos(Math.min(1, P.dt / vk().don[2].den) * Math.PI * 2); ngang = P.dir * (c < 0 ? -1 : 1) * Math.max(0.25, Math.abs(c)); }
  return { xoay, ngang };
}

function veKhan() {
  for (const vien of [true, false]) for (let i = KHAN.length - 1; i > 0; i--) {
    const a = KHAN[i - 1], b = KHAN[i], day = 3.6 - i * 0.26;
    for (let k = 0; k <= 1; k += 0.25) {
      const x = a.x + (b.x - a.x) * k, y = a.y + (b.y - a.y) * k;
      if (vien) o('#0b0816', x - day / 2 - 0.5, y - day / 2 - 0.5, day + 1, day + 1);
      else { o(i % 4 < 2 ? '#e8465a' : '#b8304c', x - day / 2, y - day / 2, day, day); o('#ff8a8c', x - day / 2, y - day / 2, day, 0.5); }
    }
  }
}

// vệt chém: dải lưỡi liềm chạy theo đầu bút
const CUNG = [[-2.25, 1.25], [1.55, -1.95], [2.9, -0.4], [-3.1, 3.1], [-2.85, 1.3]];
function veVet() {
  if (P.don < 0 || P.vk !== 0) return;
  const d = DON[P.don], het = d.den + 0.1;
  if (P.dt < d.tu || P.dt > het) return;
  const k = Math.max(0.6, Math.min(1, (P.dt - d.tu) / (d.den - d.tu))), tan = Math.max(0, (P.dt - d.den) / 0.1), nang = P.don === 4;
  const [a0, a1] = CUNG[P.don];
  const dau = a0 + (a1 - a0) * (1 - (1 - k) ** 3), duoi = a0 + (dau - a0) * Math.min(0.92, tan + 0.05);
  const r = d.tam + P.tam - 9, day = nang ? 19 : 12;
  g.save();
  g.translate(hop(P.x + P.dir * 4), hop(P.y - 17));
  g.scale(P.dir, 0.82); // ép dẹt cho vệt ôm sát người
  g.globalCompositeOperation = 'lighter';
  const liem = (rn, dy, mau) => {
    g.fillStyle = mau;
    g.beginPath();
    for (let i = 0; i <= 16; i++) { const a = duoi + (dau - duoi) * i / 16; g.lineTo(Math.cos(a) * rn, Math.sin(a) * rn); }
    for (let i = 16; i >= 0; i--) { const a = duoi + (dau - duoi) * i / 16, rt = rn - dy * Math.sin((i / 16) * Math.PI * 0.72); g.lineTo(Math.cos(a) * rt, Math.sin(a) * rt); }
    g.fill();
  };
  g.globalAlpha = 1 - tan;
  liem(r + 4, day + 6, nang ? 'rgba(255,70,20,.35)' : 'rgba(110,90,255,.3)');
  liem(r + 1, day, nang ? 'rgba(255,140,40,.75)' : 'rgba(160,150,255,.65)');
  liem(r, day * 0.45, nang ? '#ffe2a0' : '#eef0ff');
  g.fillStyle = '#ffffff';
  g.fillRect(Math.cos(dau) * r - 1.5, Math.sin(dau) * r - 1.5, 3, 3);
  g.restore();
  g.globalAlpha = 1;
  Canh.quang(g, P.x + P.dir * (4 + Math.cos(dau) * r), P.y - 17 + Math.sin(dau) * r * 0.82, nang ? 34 : 20, nang ? '255,140,50' : '150,140,255', 0.7 * (1 - tan));
}

const ngoai = (x, y, le = 60) => x < K.cam - le || x > K.cam + V + le || y < K.camY - le || y > K.camY + VH + le;

function bongDat(x, y, r) {
  g.fillStyle = 'rgba(2,1,8,.55)';
  g.beginPath(); g.ellipse(x, y + 1.5, r, 2.6, 0, 0, 7); g.fill();
}

function veQuai(q) {
  if (ngoai(q.x, q.y)) return;
  const gong = q.st === 'gong', run = gong ? Math.sin(K.gio * 70) * 0.8 : 0;
  const san = sanDuoi(q.x, q.y);
  if (san !== null) bongDat(q.x, san, q.loai === 'chua' ? 40 : q.loai === 'bo' ? 17 : Math.max(5, 12 - (san - q.y) / 12));
  if (q.loai === 'chua') { // Bọ Chúa: bọ mực phóng to, đội mão
    Canh.quang(g, q.x, q.y - 22, 70, gong ? '255,40,70' : '130,80,255', gong ? 0.5 : 0.3);
    dan(Ve.bo({ gio: K.gio * 0.6, lech: q.lech, st: q.st === 'bay' ? 'lao' : q.st, t: q.t * 0.7, trang: q.trang > 0 }).anh, q.x + run * 2, q.y, q.dir, 0, 0, 2.5);
    const mx = q.x + q.dir * 15, my = q.y - 39;
    o('#0b0816', mx - 11, my - 1, 22, 9); o('#e8b450', mx - 9, my + 3, 18, 4);
    for (const d of [-9, -2, 5]) { o('#e8b450', mx + d, my - 3, 4, 7); o('#d8354a', mx + d + 1, my - 2, 2, 2); }
    if (gong) chuVien(q.kieu === 'nhay' ? '▲' : '!', q.x, q.y - 70, 16, '#ff3355');
    return;
  }
  if (gong) Canh.quang(g, q.x, q.y - 9, 30, '255,40,70', 0.55);
  const s = { gio: K.gio, lech: q.lech, st: q.st, t: q.t, trang: q.trang > 0 };
  if (q.loai === 'bo') { Canh.quang(g, q.x, q.y - 9, 24, '130,90,255', 0.22); dan(Ve.bo(s).anh, q.x + run, q.y, q.dir); }
  else dan(Ve.qua(s).anh, q.x + run, q.y, q.dir, q.st === 'lao' ? Math.atan2(q.vy, Math.abs(q.vx)) : q.st === 'choang' ? -0.4 : 0);
  if (gong) { const n = 1 + Math.abs(Math.sin(K.gio * 14)) * 0.5; o('#0b0816', q.x - 2.5 * n, q.y - 40, 5 * n, 15); o('#ff3355', q.x - 1.5 * n, q.y - 39, 3 * n, 8); o('#ff3355', q.x - 1.5 * n, q.y - 29, 3 * n, 3); }
  if (q.mau < q.toiDa) {
    const x = q.x, y = q.y - (q.loai === 'bo' ? 30 : 24);
    o('#05030c', x - 13, y, 26, 4); o('#3a1c2c', x - 12, y + 1, 24, 2);
    o('#ffd0a0', x - 12, y + 1, Math.max(0, 24 * q.tre), 2); o('#ff4d66', x - 12, y + 1, Math.max(1, 24 * q.mau / q.toiDa), 2);
  }
}

function veVat(t) { // đèn lồng, rương, cổng
  for (const d of M.den) {
    if (ngoai(d.x, d.y)) continue;
    const lac = Math.sin(t * 1.7 + d.x) * 2, x = d.x + lac, y = d.y + 14;
    o('#0b0816', d.x, d.y, 1, 14);
    Canh.quang(g, x, y + 8, 58 + Math.sin(t * 11 + d.x) * 2, '255,125,55', 0.55);
    o('#e8b450', x - 4, y - 1, 9, 2); o('#b02c28', x - 5, y + 1, 11, 3); o('#e8472c', x - 7, y + 4, 15, 8); o('#b02c28', x - 5, y + 12, 11, 3); o('#e8b450', x - 4, y + 15, 9, 2);
    o('#ff9a3c', x - 4, y + 4, 9, 8); o('#ffd27a', x - 2, y + 5, 5, 6); o('#e8b450', x, y + 17, 1, 4); o('#d8354a', x - 1, y + 21, 3, 5);
  }
  for (const r of RUONG) {
    const { x, y } = r;
    if (ngoai(x, y)) continue;
    if (!r.mo) Canh.quang(g, x, y - 8, 30 + Math.sin(t * 3) * 3, '255,200,90', 0.5);
    o('#0b0816', x - 12, y - 15, 24, 15); o('#7a4a2c', x - 11, y - 10, 22, 9); o('#b87a48', x - 11, y - 10, 22, 1);
    if (r.mo) { o('#2a1810', x - 10, y - 12, 20, 3); o('#7a4a2c', x - 11, y - 20, 22, 6); } else o('#96603a', x - 11, y - 14, 22, 4);
    for (const d of [-8, 6]) o('#e8b450', x + d, y - (r.mo ? 10 : 14), 2, r.mo ? 9 : 13);
    o('#ffd877', x - 2, y - 10, 4, 4);
  }
  const cx = M.trum.x1 - 36, san = M.trum.san, mo = !conTrum();
  if (!ngoai(cx, san, 80)) {
    if (mo) Canh.quang(g, cx + 15, san - 24, 60, '110,230,255', 0.7);
    o('#05030d', cx + 5, san - 44, 21, 44);
    if (mo) for (let i = 0; i < 26; i++) { const a = t * 2 + i * 0.7, r = (i % 9) + 1; o(i % 3 ? '#7ff0ff' : '#ffffff', cx + 15 + Math.cos(a) * r, san - 22 + Math.sin(a) * r * 2, 1.5, 1.5); }
    for (const d of [-1, 26]) { o('#6e2228', cx + d, san - 52, 6, 52); o('#a83a38', cx + d + 4, san - 52, 1.5, 52); }
    o('#a83a38', cx - 5, san - 48, 41, 4); o('#241830', cx - 11, san - 60, 53, 5); o('#4a3a6e', cx - 11, san - 60, 53, 1);
  }
}

function veHat() {
  for (const h of HAT) {
    const { x, y } = h, k = h.t / h.t0;
    if (ngoai(x, y, 20)) continue;
    if (h.kieu === 'tia') {
      g.strokeStyle = h.mau; g.lineWidth = 0.5 + k * 1.5;
      g.beginPath(); g.moveTo(x, y); g.lineTo(x - h.vx * 0.045, y - h.vy * 0.045); g.stroke();
    } else if (h.kieu === 'muc') o(h.mau, x, y, h.c + 0.5, h.c + 0.5);
    else if (h.kieu === 'lua') { Canh.quang(g, x, y, 5, h.mau === '#ff7a2f' ? '255,120,40' : '190,160,255', 0.6 * k); o(k > 0.6 ? '#fff0c0' : h.mau, x, y, h.c, h.c); }
    else { g.globalAlpha = k * 0.55; const r = (1 - k) * 4 + 1.5; o(h.mau, x - r / 2, y - r / 2, r, r * 0.7); g.globalAlpha = 1; }
  }
  g.globalCompositeOperation = 'lighter';
  for (const v of VONG) {
    const k = 1 - v.t / v.t0;
    g.globalAlpha = 1 - k; g.strokeStyle = v.mau; g.lineWidth = v.day * (1 - k) + 0.5;
    g.beginPath(); g.arc(v.x, v.y, v.r * (0.2 + 0.8 * (1 - (1 - k) ** 2)), 0, 7); g.stroke();
  }
  g.globalAlpha = 1;
  g.globalCompositeOperation = 'source-over';
}

function chuVien(s, x, y, co, mau, canh = 'center') {
  g.font = `800 ${co}px system-ui,sans-serif`; g.textAlign = canh;
  g.lineWidth = 2.5; g.strokeStyle = '#0b0816'; g.lineJoin = 'round';
  g.strokeText(s, x, y); g.fillStyle = mau; g.fillText(s, x, y);
}

function banDoNho() { // chỉ hiện phòng đã qua và cửa dẫn đi tiếp
  const ow = 9, oh = 7, x0 = W - 8 - 8 * ow, y0 = 22;
  const hienTai = phongHienTai();
  for (const p of K.tham) {
    const x = x0 + p.c * ow, y = y0 + p.t * oh, w = p.ben * ow - 2;
    o('#0b0816', x - 0.5, y - 0.5, w + 1, oh - 1);
    o(p === hienTai ? '#ffd877' : p.ben > 1 ? '#c2306a' : '#6a58a8', x, y, w, oh - 2);
    if (p.cua.R) o('#9d8ad8', x + w, y + 2, 2, 1); if (p.cua.L) o('#9d8ad8', x - 2, y + 2, 2, 1);
    if (p.cua.U) o('#9d8ad8', x + 3, y - 2, 1, 2); if (p.cua.D) o('#9d8ad8', x + 3, y + oh - 2, 1, 2);
  }
}

function giaoDien() {
  o('#0b0816', 8, 8, 112, 13); o('#d8b060', 9, 9, 110, 0.5); o('#d8b060', 9, 19.5, 110, 0.5);
  o('#3a1c2c', 11, 11, 106, 7);
  o('#ffd0a0', 11, 11, 106 * P.tre / P.toiDa, 7); o('#e83c58', 11, 11, 106 * P.mau / P.toiDa, 7); o('#ff8a9a', 11, 11, 106 * P.mau / P.toiDa, 2);
  chuVien(`${Math.ceil(P.mau)}`, 14, 17.5, 7, '#ffffff', 'left');
  for (let i = 0; i < vk().don.length; i++) {
    const bat = i < (P.don >= 0 ? P.don + 1 : P.chuoi), x = 14 + i * 11;
    g.fillStyle = '#0b0816'; g.beginPath(); g.moveTo(x, 23); g.lineTo(x + 5, 27.5); g.lineTo(x, 32); g.lineTo(x - 5, 27.5); g.fill();
    g.fillStyle = bat ? (i === vk().don.length - 1 ? '#ff7a2f' : '#fff2cc') : '#3a3458'; g.beginPath(); g.moveTo(x, 24.5); g.lineTo(x + 3.5, 27.5); g.lineTo(x, 30.5); g.lineTo(x - 3.5, 27.5); g.fill();
  }
  chuVien(phongHienTai()?.ten || '', W - 9, 17, 10, '#f2ead8', 'right');
  { const x = W / 2 - 112, y = H - 27; // ô vũ khí
    o('#0b0816', x, y, 52, 23); o(vk().mau, x + 1, y + 1, 50, 1); o('#1c1634', x + 1, y + 2, 50, 20);
    chuVien(vk().ten, x + 26, y + 13, 7, vk().mau); chuVien('Q đổi', x + 26, y + 20.5, 5.5, '#cfc8ff'); }
  CHIEU.forEach((c, i) => { // bốn ô chiêu, phần tối là còn đang hồi
    const x = W / 2 - 56 + i * 28, y = H - 27, cho = Math.max(0, P.cd[i] / c.hoi);
    o('#0b0816', x + 1, y, 26, 23); o(c.mau, x + 2, y + 1, 24, 1); o('#1c1634', x + 2, y + 2, 24, 20);
    chuVien(c.ten, x + 14, y + 13, 7.5, c.mau); chuVien(`${i + 1}`, x + 14, y + 20.5, 5.5, '#cfc8ff');
    if (cho) { g.globalAlpha = 0.65; o('#05030c', x + 2, y + 2, 24, 20 * cho); g.globalAlpha = 1; }
  });
  banDoNho();
  const trum = E.find((q) => q.loai === 'chua');
  if (trum.mau > 0 && P.x > M.trum.x0 + 40 && Math.abs(P.y - M.trum.san) < 130) {
    const w = 180, x = W / 2 - w / 2;
    chuVien('BỌ CHÚA', W / 2, 16, 9, '#ff9aaa');
    o('#0b0816', x - 2, 20, w + 4, 9); o('#3a1c2c', x, 22, w, 5); o('#c2306a', x, 22, w * Math.max(0, trum.mau / trum.toiDa), 5); o('#ff8ac0', x, 22, w * Math.max(0, trum.mau / trum.toiDa), 1.5);
  }
  if (K.combo > 1) {
    const nay = 1 + Math.max(0, K.comboT - 2) * 2;
    chuVien(`${K.combo}`, 30, 56, 18 * nay, K.combo > 6 ? '#ffb347' : '#fff2cc'); chuVien('liên đòn', 30, 66, 7, '#cfc8ff');
    o('#ffb347', 15, 70, 30 * Math.max(0, K.comboT / 2.2), 1.5);
  }
}

function ve() {
  const cam = hop(K.cam), camY = hop(K.camY), t = K.gio;
  g.setTransform(S, 0, 0, S, 0, 0);
  g.imageSmoothingEnabled = false;
  Canh.sau(g, cam, t, W, Math.max(0, (M.cao - VH - camY) * 0.1));
  g.save();
  g.scale(Z, Z);
  if (K.phong > 0.002) { // giật máy quay lại gần khi trúng đòn
    const px = P.x - cam, py = P.y - 16 - camY;
    g.translate(px, py); g.scale(1 + K.phong, 1 + K.phong); g.translate(-px, -py);
  }
  if (K.rung > 0.3) g.translate(hop((Math.random() - 0.5) * K.rung), hop((Math.random() - 0.5) * K.rung));
  g.translate(-cam, -camY);
  g.drawImage(anhDo, Math.round(cam * S), Math.round(camY * S), V * S, Math.ceil(VH * S), cam, camY, V, Math.ceil(VH * S) / S);
  veVat(t);
  for (const q of E) if (q.mau > 0) veQuai(q);
  if (P.mau > 0) {
    const san = sanDuoi(P.x, P.y);
    if (san !== null) bongDat(P.x, san, Math.max(5, 12 - (san - P.y) / 10));
    Canh.quang(g, P.x, P.y - 18, 46, '120,140,255', 0.18);
    const s = { di: Math.abs(P.vx) > 20, st: trangThai(), giang: P.giang, len: P.len ? Math.min(1, P.len.t / 0.3) : 0, vk: P.vk, gio: t, chay: P.chay, n: P.giang ? 0 : P.don, don: P.giang ? vk().don[0] : P.don >= 0 ? vk().don[P.don] : null, dt: P.giang ? vk().don[0].tu : P.dt, dat: P.dat, dap: Math.max(0, P.dap), trang: P.dau > 0.66 };
    // quạt: đòn ba bật người lên xoay, ra đòn khi đứng yên thì giật lùi (chỉ đổi hình, không đổi vị trí thật)
    const nhac = P.vk === 1 && P.don === 2 && P.dat ? Math.sin(Math.min(1, P.dt / vk().don[2].dai) * Math.PI) * 14 : 0
      + (P.vk === 0 && P.don === 4 && P.dat ? Math.sin(Math.min(1, P.dt / vk().don[4].tu) * Math.PI) * 18 : 0); // bút: bật cao rồi bổ, chạm đất đúng lúc trúng
    const giat = P.vk === 1 && P.giat > 0 && !s.di ? P.dir * 3 * (P.giat / 0.1) : 0;
    g.save(); g.translate(-Math.round(giat), -Math.round(nhac));
    veKhan();
    const hinh = (hinhMoi && window.NhanVat?.hinh(s)) || Ve.nguoi(P.vk === 0 && !P.giang && P.don >= 0 ? { ...s, n: [0, 1, 1, 1, 2][P.don] } : s).anh;
    if (P.ne > 0) {
      for (const b of BONG) { g.globalAlpha = b.t * 2; dan(hinh, b.x, b.y, b.dir); }
      g.globalAlpha = 1;
      dan(hinh, P.x, P.y, P.dir, (1 - P.ne / 0.32) * Math.PI * 2, 12);
    } else {
      g.globalAlpha = P.dau > 0 && Math.floor(t * 20) % 2 ? 0.45 : 1;
      const { xoay, ngang } = dangDanh();
      dan(hinh, P.x - (P.leo ? P.dir * 4 : 0), P.y, ngang, xoay, 16);
      g.globalAlpha = 1;
    }
    g.restore();
    if (!HU()) veVet();
  }
  for (const s of SONG) { // sóng đất
    const y = M.trum.san;
    Canh.quang(g, s.x, y - 5, 20, '190,130,255', 0.8);
    for (let i = 0; i < 4; i++) { const c = 12 - i * 2.5; o(i ? '#8d74d6' : '#f0e8ff', s.x - Math.sign(s.vx) * i * 5, y - c, 4, c); }
  }
  window.HieuUng?.ve(g);
  for (const v of DAN) { // phiến gió: lưỡi liềm giấy quay mặt theo hướng bay
    const a = Math.atan2(v.vy, v.vx), r = v.nang ? 13 : 10;
    Canh.quang(g, v.x, v.y, r * 2.2, rgb(v.mau[3]), 0.55);
    g.save(); g.translate(v.x, v.y); g.rotate(a); g.globalAlpha = Math.min(1, v.t * 4);
    for (const [mau, lui, day] of [[v.mau[v.bac === 3 ? 3 : 2], 9, 0.9], [v.mau[v.bac === 3 ? 5 : 4], 4, 0.75], [v.mau[6], 0, 0.5]]) {
      g.fillStyle = mau; g.beginPath(); g.arc(-lui, 0, r, -1.35, 1.35); g.arc(-lui - r * day, 0, r, 0.9, -0.9, true); g.fill();
    }
    g.restore();
  }
  veHat();
  for (const c of CHU) { g.globalAlpha = Math.min(1, c.t * 3); chuVien(c.s, c.x, c.y, c.co, c.mau); }
  g.globalAlpha = 1;
  g.restore();
  Canh.truoc(g, cam, t, W);

  if (K.loe > 0) { g.globalAlpha = Math.min(0.45, K.loe * 4); o(K.mauLoe, 0, 0, W, H); g.globalAlpha = 1; }
  if (K.cham > 0) { g.globalAlpha = 0.12; o('#2a8cff', 0, 0, W, H); g.globalAlpha = 1; }
  if (P.mau > 0 && P.mau <= 30) { g.globalAlpha = 0.12 + Math.sin(t * 5) * 0.06; o('#ff2040', 0, 0, W, H); g.globalAlpha = 1; }
  giaoDien();
  if (t < 5) { g.globalAlpha = Math.min(1, 5 - t); chuVien('Space nhảy (2 lần) · J đánh · K né · ↑↓ leo xích, ↓ thả người', W / 2, 48, 7.5, '#e0d8ff'); chuVien('Q đổi vũ khí · 1 2 3 4 tuyệt chiêu · G gọi quái · H đổi hiệu ứng · V hình cũ/mới', W / 2, 59, 7.5, '#e0d8ff'); g.globalAlpha = 1; }
  if (K.chon) {
    g.globalAlpha = 0.72; o('#05030c', 0, 0, W, H); g.globalAlpha = 1;
    chuVien('Chọn một cuốn', W / 2, 46, 14, '#ffd877');
    K.chon.forEach((c, i) => {
      const x = W / 2 - 148 + i * 100;
      o('#d8b060', x, 62, 96, 96); o('#1c1634', x + 2, 64, 92, 92); o('#e9e2cf', x + 36, 74, 24, 30); o('#c0342c', x + 33, 72, 30, 4); o('#c0342c', x + 33, 102, 30, 4);
      for (let j = 0; j < 5; j++) o('#4a3b6e', x + 40, 79 + j * 4.5, 16 - (j % 2) * 5, 1.5);
      chuVien(c.ten, x + 48, 121, 10, '#fff2cc'); chuVien(c.mo, x + 48, 137, 6.5, '#cfc8ff'); chuVien(`${i + 1}`, x + 48, 151, 7, '#8d74d6');
    });
  }
  if (K.xong) {
    g.globalAlpha = 0.7; o('#05030c', 0, 0, W, H); g.globalAlpha = 1;
    o('#d8b060', W / 2 - 80, H / 2 - 34, 160, 0.5); o('#d8b060', W / 2 - 80, H / 2 + 22, 160, 0.5);
    chuVien(K.xong === 'thang' ? 'Qua ải!' : 'Gục ngã', W / 2, H / 2 - 6, 24, K.xong === 'thang' ? '#7ff0ff' : '#ff5a6e');
    chuVien(`${Math.round(t)} giây · chạm để chơi bản đồ mới`, W / 2, H / 2 + 14, 9, '#f2ead8');
  }
}

lamLai();
Canh.tao(M.rong, 178, H);

let cu = performance.now(), du = 0;
function vong(now) {
  requestAnimationFrame(vong); // hẹn khung sau trước, để một lỗi lẻ không làm đen cả game
  du += Math.min(0.1, (now - cu) / 1000);
  cu = now;
  const doc = matchMedia('(orientation:portrait) and (pointer:coarse)').matches;
  while (du >= 1 / 60) { du -= 1 / 60; if (!doc) buoc(1 / 60); }
  ve();
}
requestAnimationFrame(vong);

// để thử máy: xem trạng thái và cho game chạy nhanh từng đoạn
window.thu = { mauMuc, get P() { return P; }, get E() { return E; }, get K() { return K; }, get M() { return M; }, giu, bamNut, lamLai, ve, chay(giay) { for (let i = 0; i < giay * 60; i++) buoc(1 / 60); ve(); } };
})();
