// Nhạc và tiếng riêng của màn gacha, tạo bằng mã (không tải file). Chạy riêng với nhạc nền.
import { heSo } from './caidat.js';

let ctx;
let ra; // đường chung của một lần mở màn
let tiengRa; // đường của tiếng mở thẻ, theo thanh "Tiếng mở thẻ, quay thẻ"
let nhacRa; // đường riêng của nhạc, để hạ xuống khi mở thẻ hiếm
let dich; // nốt đang tạo đi vào đường nào
let moRa; // đường của tiếng mở thẻ, để tiếng cũ tắt khi tiếng mới tới
let vaoLai = 0; // giờ nhạc được vào lại
let vang; // đường vọng của hiệu ứng
let vangNhac; // đường vọng của nhạc nền: đi qua nhacRa nên tắt cùng nhạc
let nhieu; // tiếng xào dùng chung cho vút, nứt, giấy
let hen = 0;
let buocNhac = 0;
let luc = 0; // giờ của nốt nhạc kế tiếp
let he = 1; // hệ số to: hiệu ứng nổi hơn nhạc
let nhiet = 0; // độ bốc của nhạc: 0..4 căng dần khi ấn thư, 5 là bùng nổ
let quy = false; // đang mở thư quý: nhạc và tiếng riêng

const hz = (n) => 440 * 2 ** ((n - 69) / 12); // số nốt MIDI ra tần số

function mayPhat() {
  ctx = new AudioContext();
  const nen = ctx.createDynamicsCompressor();
  nen.threshold.value = -16;
  nen.ratio.value = 8;
  nen.attack.value = 0.004; // để đầu tiếng trống còn "đập"
  nen.release.value = 0.18;
  // đẩy to vừa phải rồi bo nhẹ đỉnh: đầy mà không sạn
  const day = ctx.createGain();
  day.gain.value = 1.5;
  const bo = ctx.createWaveShaper();
  bo.curve = Float32Array.from({ length: 1025 }, (_, i) => Math.tanh(i / 512 - 1) * 1.15);
  bo.oversample = '2x';
  nen.connect(day).connect(bo).connect(ctx.destination);
  ctx.ra = nen;
  nhieu = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate);
  const d = nhieu.getChannelData(0);
  for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  document.addEventListener('visibilitychange', () => { if (!ra) return; if (document.hidden) ctx.suspend(); else ctx.resume(); });
}

// một nốt: vào nhanh rồi tắt dần
function not(f, t, dai, to, kieu = 'sine', vong = 0, toi = f) {
  const o = ctx.createOscillator();
  const g = ctx.createGain();
  o.type = kieu;
  o.frequency.setValueAtTime(f, t);
  if (toi !== f) o.frequency.exponentialRampToValueAtTime(toi, t + dai);
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(to * he, t + 0.006);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dai);
  if (kieu === 'sawtooth') { // bớt chói
    const loc = ctx.createBiquadFilter();
    loc.type = 'lowpass';
    loc.frequency.value = Math.min(6000, 500 + f * 5);
    o.connect(loc).connect(g).connect(dich);
  } else o.connect(g).connect(dich);
  if (vong) { const v = ctx.createGain(); v.gain.value = vong; g.connect(v).connect(dich === nhacRa ? vangNhac : vang); }
  o.start(t);
  o.stop(t + dai + 0.05);
}
// chuông: nốt chính kèm một bội âm cao
const chuong = (n, t, to, dai = 1.1) => { not(hz(n), t, dai, to, 'sine', 0.6); not(hz(n) * 2.76, t, dai * 0.4, to * 0.25, 'sine', 0.4); };

// tiếng xào lọc theo dải, trượt từ f0 tới f1
function xao(t, dai, to, f0, f1 = f0, q = 1) {
  const s = ctx.createBufferSource();
  const loc = ctx.createBiquadFilter();
  const g = ctx.createGain();
  s.buffer = nhieu;
  loc.type = 'bandpass';
  loc.Q.value = q;
  loc.frequency.setValueAtTime(f0, t);
  loc.frequency.exponentialRampToValueAtTime(f1, t + dai);
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(to * he, t + Math.min(0.01, dai / 3));
  g.gain.exponentialRampToValueAtTime(0.0001, t + dai);
  s.connect(loc).connect(g).connect(dich);
  s.start(t, Math.random() * 0.5);
  s.stop(t + dai + 0.05);
}

// bộ gõ: trống cái, trống con, chũm chọe
const trong = (t, to = 0.5) => { not(160, t, 0.24, to, 'sine', 0, 50); xao(t, 0.025, to * 0.3, 2200); };
const con = (t, to = 0.22) => { xao(t, 0.14, to, 1900, 1400, 0.7); not(200, t, 0.08, to * 0.7, 'triangle', 0, 120); };
const chum = (t, to = 0.16, dai = 1.1) => xao(t, dai, to, 7500, 4500, 0.5);
// nhịp trầm tròn như trống định âm (không dùng tiếng xào, không răng cưa)
const no = (t, to = 0.5, dai = 0.6) => { not(98, t, dai, to, 'sine', 0.2, 65); not(196, t, dai * 0.45, to * 0.3, 'sine', 0.3, 131); };
// hợp âm ấm ngân dài
const ngan = (ds, t, to, dai) => ds.forEach((n, i) => { not(hz(n), t + i * 0.015, dai, to, 'triangle', 0.35); not(hz(n) * 1.004, t + i * 0.015, dai, to * 0.6, 'sine', 0.35); });
// kèn: hai sóng răng cưa lệch nhau cho dày
const ken = (n, t, to, dai = 0.3) => { not(hz(n), t, dai, to, 'sawtooth', 0.25); not(hz(n) * 1.006, t, dai, to * 0.8, 'sawtooth'); };

// tiếng kèn hiệu trong trẻo
const coi = (t, dai = 0.22, to = 0.1) => { for (const n of [81, 84, 88]) chuong(n, t, to * 0.5, dai + 0.4); };
// tiếng dâng cao dần
const keo = (t, dai, to = 0.1) => { not(220, t, dai, to * 0.7, 'sine', 0.3, 880); not(330, t, dai, to * 0.4, 'sine', 0.3, 1320); };

// bản EDM La thứ, 150 nhịp/phút, đếm theo móc kép: mỗi ô 16, vòng 8 ô
const HOA = [[57, 60, 64], [57, 60, 64], [53, 57, 60], [53, 57, 60], [48, 52, 55], [48, 52, 55], [55, 59, 62], [52, 56, 59]];
const MOC = 0.1;
// ----- thư quý: huyền bí, chậm, chuông pha lê và hợp xướng nền -----
// giọng hát ngân: hai sóng lệch nhau, vào chậm ra chậm
function hoi(n, t, dai, to) {
  for (const [lech, kieu, k] of [[0.996, 'triangle', 1], [1.004, 'triangle', 1], [2.001, 'sine', 0.3]]) {
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.type = kieu;
    o.frequency.value = hz(n) * lech;
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(to * k * he, t + dai * 0.4);
    g.gain.setValueAtTime(to * k * he, t + dai * 0.6);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dai);
    o.connect(g).connect(dich);
    const v = ctx.createGain(); v.gain.value = 0.5; g.connect(v).connect(dich === nhacRa ? vangNhac : vang);
    o.start(t);
    o.stop(t + dai + 0.05);
  }
}
const phaLe = (n, t, to, dai = 1.4) => { not(hz(n), t, dai, to, 'sine', 0.9); not(hz(n) * 2.01, t, dai * 0.5, to * 0.3, 'sine', 0.6); not(hz(n) * 5.4, t, 0.12, to * 0.12); };
// Rê thứ, mỗi hợp âm 16 bước, bước 0,19 giây
const HOA_QUY = [[50, 57, 65], [46, 53, 62], [43, 50, 58], [45, 52, 61]];
const BUOC_QUY = 0.19;
function choiQuy() {
  const i = buocNhac % 64;
  const k = i % 16;
  const hop = HOA_QUY[(i / 16) | 0];
  if (k === 0) { for (const n of hop) hoi(n + 12, luc, BUOC_QUY * 17, 0.045); not(hz(hop[0] - 12), luc, BUOC_QUY * 14, 0.14, 'sine'); }
  const moc = [0, 3, 6, 8, 11, 14].indexOf(k);
  if (moc >= 0) phaLe([hop[0], hop[2], hop[1], hop[0] + 12, hop[2], hop[1]][moc] + 24, luc, 0.05);
  if (k % 8 === 0 || k % 8 === 2) not(75, luc, 0.3, 0.3, 'sine', 0.2, 45); // nhịp tim
  if (nhiet >= 1 && k % 2) phaLe(hop[k % 3] + 36, luc, 0.012 + nhiet * 0.004, 0.5);
  if (nhiet >= 3 && k % 4 === 2) not(75, luc, 0.3, 0.25, 'sine', 0.2, 45);
}

function choiNhac() {
  if (ctx.state !== 'running') return;
  if (luc < ctx.currentTime) luc = ctx.currentTime + 0.1;
  while (luc < ctx.currentTime + 0.6) {
    he = 1;
    dich = nhacRa;
    if (quy) { choiQuy(); buocNhac++; luc += BUOC_QUY; continue; }
    const i = buocNhac % 128;
    const k = i % 16;
    const o8 = (i / 16) | 0;
    const hop = HOA[o8];
    if (k % 4 === 0) trong(luc, 0.55); // trống cái đập đều
    if (k === 4 || k === 12) { con(luc, 0.22); xao(luc + 0.012, 0.11, 0.2, 1300, 1100, 1.2); } // vỗ tay
    if (k % 4 === 2) xao(luc, 0.12, 0.12, 9000, 7000, 0.7);
    else if (nhiet >= 1) xao(luc, 0.03, 0.05, 10000);
    if (k % 4) not(hz(hop[0] - (k % 4 === 2 ? 12 : 24)), luc, MOC * 0.95, 0.16, 'sawtooth'); // bass nảy giữa hai nhát trống
    if (k % 4 === 2) for (const n of hop) ken(n + 12, luc, 0.035, MOC * 1.6);
    const moc = [0, 3, 6, 8, 11, 14].indexOf(k);
    if (moc >= 0) {
      const n = [hop[0], hop[1], hop[2], hop[0] + 12, hop[2], hop[1]][moc] + 12;
      ken(n, luc, nhiet >= 5 ? 0.11 : 0.06, MOC * 2);
      if (nhiet >= 4) ken(n + 12, luc, 0.045, MOC * 2);
    }
    // đang ấn thư: trống con cuộn dồn theo độ hiếm; cuối vòng cũng dồn
    if (nhiet < 5 && ((nhiet >= 2 && k % 2 === 0) || (nhiet >= 3) || (o8 === 7 && k >= 8))) con(luc, 0.07 + nhiet * 0.015);
    if (o8 === 7 && k === 0) keo(luc, MOC * 16, 0.07);
    if (i === 0) chum(luc, 0.14);
    buocNhac++;
    luc += MOC;
  }
}

// nhạc nhường chỗ: tắt nhanh, lặng 'lang' giây, rồi vào lại từ đầu câu (trễ thêm một nhịp), nhỏ trước rồi to dần thật chậm
let nin = false; // đang mở thư: nhạc nền im cho tới màn tổng kết
function nhuong(t, lang) {
  if (nin) return;
  vaoLai = Math.max(vaoLai, t + lang + (quy ? 2.2 : 0.8)); // thư quý đợi lâu hơn
  const g = nhacRa.gain;
  g.cancelScheduledValues(t);
  g.setTargetAtTime(0.0001, t, 0.04);
  g.setValueAtTime(0.04, vaoLai);
  g.exponentialRampToValueAtTime(1, vaoLai + (quy ? 7 : 5));
  luc = vaoLai;
  buocNhac = 0;
  nhiet = 0;
}
// tiếng mở thẻ mới thì tiếng mở thẻ trước tắt đi, không chồng lên nhau
function duongMoi(t) {
  moRa?.gain.setTargetAtTime(0, t, 0.05);
  moRa = ctx.createGain();
  moRa.connect(tiengRa);
  dich = moRa;
}
// các nốt cùng giọng La thứ, dùng cho tiếng ấn thư cao dần
const GIONG = [57, 60, 62, 64, 67, 69, 72, 74, 76, 79, 81, 84, 86, 88];
const bac = (i) => GIONG[Math.min(i, GIONG.length - 1)];

// thẻ 3 sao trở lên: nhịp trầm sâu, chuông đồng ngân, hợp âm ấm; càng nhiều sao càng dày và dài
function nen(t, sao) {
  const nang = sao - 2; // 1..3
  no(t, 0.35 + nang * 0.1, 0.8 + nang * 0.4);
  not(55, t, 1 + nang * 0.5, 0.2 + nang * 0.08); // nền trầm
  [1, 2.02, 2.74].forEach((b, i) => not(110 * b, t, (1.6 + nang * 0.6) / (1 + i * 0.3), (0.09 + nang * 0.025) / (1 + i * 0.6), 'sine', 0.4)); // chuông đồng
  ngan([45, 57, 64, 69, 72, 76].slice(0, 3 + nang), t, 0.05, 1.2 + nang * 0.5);
}

// mỗi mức sao đúng một đoạn giai điệu, khác nhau: [nốt, lúc vào (giây), độ ngân]; càng hiếm càng dài
const DIEU = [
  [[76, 0, 0.6], [81, 0.18, 0.9]],
  [[72, 0, 0.5], [76, 0.16, 0.5], [79, 0.32, 1.1]],
  [[69, 0, 0.4], [72, 0.15, 0.4], [76, 0.3, 0.4], [74, 0.52, 0.4], [81, 0.7, 1.3]],
  [[81, 0, 0.3], [79, 0.14, 0.3], [76, 0.28, 0.5], [72, 0.56, 0.3], [74, 0.7, 0.3], [79, 0.84, 0.5], [84, 1.14, 1.3]],
  [[72, 0, 0.14], [72, 0.14, 0.14], [72, 0.28, 0.14], [76, 0.42, 0.4], [74, 0.76, 0.22], [76, 0.98, 0.22], [79, 1.2, 0.4], [81, 1.55, 0.2], [83, 1.72, 0.2], [84, 1.9, 1.3]],
];

const TIENG = {
  vut: (t) => { nhiet = 0; xao(t, 0.22, 0.14, 400, 3200, 1.2); },
  dap: (t, i = 0) => { not(170 + i * 10, t, 0.14, 0.26, 'sine', 0, 60); xao(t, 0.05, 0.12, 1800); },
  chong: (t) => { no(t, 0.45, 0.8); chum(t, 0.07); ngan([57, 64, 69, 76], t, 0.07, 0.9); },
  xoe: (t) => { for (let i = 0; i < 9; i++) xao(t + i * 0.035, 0.05, 0.18, 2200 + i * 260, 1400, 2); trong(t + 0.32, 0.4); },
  lapLanh: (t) => [93, 96, 100, 105].forEach((n, i) => not(hz(n), t + i * 0.11, 0.5, 0.018, 'sine', 0.7)),
  chon: (t, lan = 1) => { chuong([0, 76, 81, 88][lan], t, 0.18, 0.7); trong(t, 0.25 + lan * 0.1); if (lan === 3) { chum(t, 0.14, 0.8); no(t, 0.35); coi(t, 0.3, 0.07); } },
  bo: (t) => not(hz(69), t, 0.15, 0.1, 'triangle', 0, hz(62)),
  // muc 0..4: càng hiếm càng nặng, cao và vang
  nut: (t, { muc = 0, lan = 1 } = {}) => {
    nhiet = muc;
    keo(t, 0.25 + muc * 0.1, 0.05 + muc * 0.02);
    xao(t, 0.05, 0.1, 2600 + muc * 500, 1400, 3);
    no(t, 0.22 + muc * 0.1, 0.22 + muc * 0.09);
    ngan([bac(lan - 1 + muc)], t, 0.09 + muc * 0.012, 0.25 + muc * 0.08);
    for (let i = 0; i < muc; i++) chuong(bac(6 + muc + i), t + 0.03 + i * 0.05, 0.06 + muc * 0.01, 0.5 + muc * 0.2);
    if (muc >= 3) chum(t, 0.1 + (muc - 3) * 0.08, 0.6);
  },
  giay: (t) => { xao(t, 0.3, 0.22, 4200, 1200, 0.8); xao(t + 0.12, 0.25, 0.15, 500, 6000, 0.8); },
  // lặng từ 1,5 giây (1 sao) tới 3 giây (5 sao)
  bung: (t, sao = 1) => {
    duongMoi(t);
    vaoLai = 0;
    nhuong(t, 1.5 + (sao - 1) * 0.375);
    if (sao >= 3) nen(t, sao);
    else no(t, 0.3 + sao * 0.06, 0.5);
    chum(t, 0.02 + sao * 0.012, 0.6 + sao * 0.2);
    for (const [n, d, dai] of DIEU[sao - 1]) {
      chuong(n + 12, t + d, 0.07, dai + 0.3);
      if (sao >= 4) ken(n, t + d, 0.07, dai); // thẻ hiếm thêm kèn
      else not(hz(n), t + d, dai, 0.11, 'triangle', 0.35);
    }
  },
  cach: (t) => { not(900, t, 0.06, 0.24, 'square', 0, 300); trong(t, 0.4); not(hz(84), t + 0.03, 0.5, 0.11, 'sine', 0.5); },
  // màn cuối: ba thẻ bật ra lần lượt (cách nhau 0,14 giây như hình) rồi chốt một hợp âm lớn
  tong: (t, sao = 1) => {
    duongMoi(t);
    nin = false;
    vaoLai = 0;
    nhuong(t, 1.8 + sao * 0.2);
    [69, 76, 81].forEach((n, i) => { const d = i * 0.14; xao(t + d, 0.12, 0.2, 800, 4000, 1.5); trong(t + d + 0.1, 0.4); chuong(n, t + d + 0.1, 0.14, 0.6); ken(n - 12, t + d + 0.1, 0.07, 0.16); });
    const c = t + 0.55;
    no(c, 0.45, 1);
    chum(c, 0.07, 1.4);
    ngan([57, 64, 69, 72, 76], c, 0.06, 1.6);
  },
};

// tiếng riêng của thư quý: leng keng pha lê, rạn nứt trong trẻo, không có tiếng nổ
const DIEU_QUY = [
  [[74, 0, 0.6], [81, 0.3, 0.6], [77, 0.6, 0.6], [86, 0.95, 1.8]],
  [[74, 0, 0.35], [77, 0.2, 0.35], [81, 0.4, 0.35], [86, 0.6, 0.7], [85, 1.0, 0.4], [86, 1.3, 0.4], [89, 1.6, 0.4], [93, 1.95, 2.2]],
];
const TIENG_QUY = {
  vut: (t) => { nhiet = 0; phaLe(86 + Math.floor(Math.random() * 3) * 3, t, 0.04, 0.5); xao(t, 0.25, 0.05, 1500, 7000, 3); },
  dap: (t, i = 0) => phaLe([74, 77, 81, 82, 86, 89, 93, 94, 98][i] || 98, t, 0.1, 0.7),
  chong: (t) => { [62, 69, 74, 81].forEach((n) => hoi(n, t, 1.4, 0.05)); phaLe(98, t, 0.1); not(73, t, 0.8, 0.35, 'sine', 0.2, 55); },
  xoe: (t) => { for (let i = 0; i < 9; i++) phaLe(74 + i * 3, t + i * 0.035, 0.06, 0.5); },
  lapLanh: (t) => [98, 101, 105].forEach((n, i) => phaLe(n, t + i * 0.12, 0.015, 0.6)),
  chon: (t, lan = 1) => { phaLe([0, 81, 86, 93][lan], t, 0.2, 1); not(80, t, 0.3, 0.25, 'sine', 0.2, 50); if (lan === 3) [62, 69, 74, 77].forEach((n) => hoi(n, t, 1.2, 0.05)); },
  bo: (t) => phaLe(74, t, 0.08, 0.4),
  // mỗi lần ấn: một tia sáng chiếu vào, tiếng rạn dâng cao dần
  nut: (t, { muc = 0, lan = 1 } = {}) => {
    nhiet = muc;
    const n = [74, 77, 81, 82, 86, 89, 93, 94, 98][Math.min(8, lan - 1)];
    phaLe(n, t, 0.13 + muc * 0.01, 0.8 + muc * 0.15);
    for (let i = 0; i < 2 + muc; i++) xao(t + i * 0.028, 0.035, 0.14, 5200 + Math.random() * 3000, 4000, 9); // tiếng rạn
    not(hz(n - 36), t, 0.35, 0.2 + muc * 0.04, 'sine', 0.2);
    hoi(n - 12, t, 0.5 + muc * 0.15, 0.02 + muc * 0.01);
  },
  giay: (t) => { keo(t, 0.45, 0.1); for (let i = 0; i < 7; i++) phaLe(86 + i * 2, t + i * 0.05, 0.05, 0.4); },
  // thư bung: một giai điệu chuông trên nền hợp xướng; 5 sao dài và dày hơn
  bung: (t, sao = 4) => {
    duongMoi(t);
    vaoLai = 0;
    nhuong(t, sao >= 5 ? 3.4 : 2.4);
    const nam = sao >= 5 ? 1 : 0;
    not(73, t, 1.2 + nam, 0.35, 'sine', 0.2, 55);
    [50, 62, 69, 74, 77].slice(0, 4 + nam).forEach((n) => hoi(n, t, 2.4 + nam * 1.4, 0.055));
    for (const [n, d, dai] of DIEU_QUY[nam]) { phaLe(n, t + d, 0.14, dai + 0.5); if (nam) hoi(n - 12, t + d, dai + 0.2, 0.04); }
  },
  cach: (t) => { phaLe(98, t, 0.16, 0.8); phaLe(93, t + 0.05, 0.1, 0.8); },
  tong: (t, sao = 4) => {
    duongMoi(t);
    nin = false;
    vaoLai = 0;
    nhuong(t, 1.8 + sao * 0.2);
    [81, 86, 89].forEach((n, i) => phaLe(n, t + i * 0.14 + 0.1, 0.14, 1));
    [50, 62, 69, 74, 77, 81].forEach((n) => hoi(n, t + 0.55, 2.2, 0.045));
  },
};

export const amGacha = {
  mo(thuQuy = false) {
    try {
      quy = thuQuy;
      nin = false;
      if (!ctx) mayPhat();
      ctx.resume();
      ra = ctx.createGain();
      ra.connect(ctx.ra);
      // nhạc và tiếng chỉnh to nhỏ riêng trong Cài đặt
      tiengRa = ctx.createGain();
      tiengRa.gain.value = heSo('tothe');
      tiengRa.connect(ra);
      const nhacTo = ctx.createGain();
      nhacTo.gain.value = heSo('nhacthe');
      nhacTo.connect(ra);
      nhacRa = ctx.createGain();
      nhacRa.connect(nhacTo);
      moRa = null;
      vaoLai = 0;
      vang = ctx.createDelay(1);
      vang.delayTime.value = 0.23;
      const lai = ctx.createGain();
      lai.gain.value = 0.32;
      vang.connect(lai).connect(vang);
      vang.connect(tiengRa);
      vangNhac = ctx.createDelay(1);
      vangNhac.delayTime.value = 0.23;
      const laiNhac = ctx.createGain();
      laiNhac.gain.value = 0.32;
      vangNhac.connect(laiNhac).connect(vangNhac);
      vangNhac.connect(nhacRa);
      buocNhac = 0;
      nhiet = 0;
      luc = 0;
      clearInterval(hen);
      hen = setInterval(choiNhac, 200);
      choiNhac();
    } catch { ra = null; /* máy không phát được tiếng */ }
  },
  get mucNhac() { return ra ? nhacRa.gain.value : 0; },
  // tắt dần nhạc nền (tiếng ấn, tiếng ra thẻ vẫn kêu); tiếng 'tong' mở lại dần
  im() {
    if (!ra || nin) return;
    nin = true;
    const t = ctx.currentTime;
    const g = nhacRa.gain;
    g.cancelScheduledValues(t);
    g.setValueAtTime(Math.max(0.0001, g.value), t);
    g.exponentialRampToValueAtTime(0.0001, t + 2.5);
  },
  // cho: số giây chờ trước khi phát
  tieng(ten, arg, cho = 0) {
    if (!ra || ctx.state !== 'running') return;
    he = 1.25;
    dich = tiengRa;
    ((quy && TIENG_QUY[ten]) || TIENG[ten])(ctx.currentTime + cho, arg);
  },
  dong() {
    if (!ra) return;
    clearInterval(hen);
    hen = 0;
    const cu = ra;
    ra = null;
    cu.gain.setTargetAtTime(0, ctx.currentTime, 0.08);
    setTimeout(() => { cu.disconnect(); if (!ra) ctx.suspend(); }, 500);
  },
};
