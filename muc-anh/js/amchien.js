// Âm thanh chiến đấu nhiều lớp: gió vung, cú va, tiếng trầm cho nặng tay, chất kim / gỗ / mực / dây / phép riêng
// từng vũ khí, thêm chút vang. Vẫn tự tổng hợp, không dùng file. Ghi đè tiếng cũ cùng tên trong IK.Am.TIENG.
(() => {
'use strict';
const IK = window.IK, T = IK.Am.TIENG;

// ---------- đồ nghề ----------
const bo = new WeakMap(); // mỗi ngữ cảnh âm thanh một bộ: vang và đường méo
function may() {
  if (IK.Am.sanSang() === null) return null;
  const { ac, ra, on } = IK.Am.loi();
  let b = bo.get(ac);
  if (!b) {
    const dai = Math.floor(ac.sampleRate * 0.45), ir = ac.createBuffer(2, dai, ac.sampleRate);
    for (let c = 0; c < 2; c++) { const d = ir.getChannelData(c); for (let i = 0; i < dai; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / dai) ** 3; }
    const vang = ac.createConvolver(), ve = ac.createGain();
    vang.buffer = ir; ve.gain.value = 0.35; vang.connect(ve).connect(ra);
    const meo = new Float32Array(1024);
    for (let i = 0; i < 1024; i++) meo[i] = Math.tanh((i / 512 - 1) * 2.6);
    bo.set(ac, (b = { vang, meo, luc: {} }));
  }
  return { ac, ra, on, ...b, t: ac.currentTime };
}
const lech = (f, k = 0.06) => f * (1 + (Math.random() * 2 - 1) * k); // mỗi lần hơi khác, nghe không bị máy móc
function noi(m, nguon, v, o) { // nối: (méo) -> âm lượng -> loa, có gửi vang
  let n = nguon;
  if (o.meo) { const s = m.ac.createWaveShaper(); s.curve = m.meo; n.connect(s); n = s; }
  n.connect(v); v.connect(m.ra);
  if (o.vang) { const g = m.ac.createGain(); g.gain.value = o.vang; v.connect(g).connect(m.vang); }
}
function bao(v, t, to, dai, vao = 0.003) {
  v.gain.setValueAtTime(0.0001, t);
  v.gain.linearRampToValueAtTime(to, t + vao);
  v.gain.exponentialRampToValueAtTime(0.0008, t + dai);
}
// tiếng ồn qua bộ lọc: loai 'bandpass' | 'lowpass' | 'highpass'
function on(m, tre, dai, f0, f1, to, o = {}) {
  const t = m.t + tre, s = m.ac.createBufferSource(), f = m.ac.createBiquadFilter(), v = m.ac.createGain();
  s.buffer = m.on; s.loop = true; f.type = o.loai || 'bandpass'; f.Q.value = o.q ?? 1;
  f.frequency.setValueAtTime(lech(f0), t); f.frequency.exponentialRampToValueAtTime(Math.max(40, f1), t + dai);
  bao(v, t, to, dai, o.vao);
  s.connect(f); noi(m, f, v, o);
  s.start(t, Math.random() * 0.5); s.stop(t + dai + 0.02);
}
function am(m, tre, dai, f0, f1, to, o = {}) {
  const t = m.t + tre, s = m.ac.createOscillator(), v = m.ac.createGain(), f = lech(f0, o.lech ?? 0.05);
  s.type = o.kieu || 'sine';
  s.frequency.setValueAtTime(f, t); s.frequency.exponentialRampToValueAtTime(Math.max(28, f * f1 / f0), t + dai);
  bao(v, t, to, dai, o.vao);
  noi(m, s, v, o);
  s.start(t); s.stop(t + dai + 0.02);
}
const tram = (m, tre, f, dai, to) => am(m, tre, dai, f, f * 0.35, to); // cú thụp ở bụng
const tach = (m, tre, to) => on(m, tre, 0.016, 5200, 4000, to, { loai: 'highpass', vao: 0.001 }); // tiếng chạm sắc
const kim = (m, tre, f, dai, to, vang = 0.5) => { // kim loại: các bội âm lệch nhau
  [1, 2.76, 4.07, 5.4].forEach((k, i) => am(m, tre, dai / (1 + i * 0.5), f * k, f * k * 0.995, to / (1 + i * 0.8), { vang, lech: 0.02 }));
};
const go = (m, tre, f, to) => { on(m, tre, 0.07, f, f * 0.8, to * 1.6, { q: 9 }); am(m, tre, 0.09, f * 0.5, f * 0.32, to, { kieu: 'triangle' }); };
const nhuyen = (m, tre, to) => { on(m, tre, 0.16, 1400, 180, to, { loai: 'lowpass', q: 6 }); on(m, tre + 0.03, 0.1, 600, 220, to * 0.6, { q: 4 }); }; // mực bắn

// ---------- chất của từng vũ khí ----------
// [chất, độ nặng 0..1, tần số riêng]
const VK = {
  but: ['muc', 0.4, 900], nghien: ['da', 1, 80], guom: ['kim', 0.55, 1500], roi: ['sat', 0.75, 420], tre: ['go', 0.6, 520], donGanh: ['go', 0.75, 330],
  riu: ['kim', 0.9, 620], mac: ['kim', 0.6, 1100], no: ['ten', 0.3, 240], noLien: ['ten', 0.12, 520], cung: ['ten', 0.55, 180], na: ['cao', 0.2, 300],
  ong: ['thoi', 0.1, 700], sao: ['nhac', 0.2, 784], dan: ['nhac', 0.5, 196], lao: ['ten', 0.75, 130], dao: ['kim', 0.25, 2300], gam: ['kim', 0.2, 2900],
  cauLiem: ['kim', 0.55, 900], duc: ['kim', 0.45, 760], kiem: ['kim', 0.4, 1750], day: ['day', 0.5, 110], liem: ['kim', 0.4, 1350], phu: ['phep', 0.35, 440],
  gay: ['go', 0.5, 640], nonLa: ['phep', 0.3, 300], quat: ['gio', 0.35, 500], den: ['lua', 0.35, 260], chuong: ['chuong', 0.8, 262], an: ['da', 0.85, 98],
};

// ---------- tiếng vung và bắn ----------
const VUNG = {
  muc(m, w, f, n) { on(m, 0, 0.13 + n * 0.03, 2400, 420, 0.3, { q: 1.4, vao: 0.03 }); on(m, 0.02, 0.1, 900, 200, 0.16, { loai: 'lowpass', q: 5 }); },
  kim(m, w, f) { on(m, 0, 0.1 + w * 0.12, 5200 - w * 2600, 800 - w * 500, 0.24 + w * 0.12, { q: 2.2, vao: 0.025 }); am(m, 0.015, 0.14 + w * 0.1, f, f * 0.94, 0.028, { kieu: 'triangle', vang: 0.4 }); if (w > 0.7) on(m, 0, 0.22, 500, 120, 0.25, { loai: 'lowpass', vao: 0.05 }); },
  go(m, w) { on(m, 0, 0.16 + w * 0.1, 1100 - w * 500, 250, 0.34, { q: 1.2, vao: 0.04 }); am(m, 0.02, 0.16, 190 - w * 60, 90, 0.07, { kieu: 'triangle' }); },
  da(m, w) { on(m, 0, 0.3, 320, 90, 0.42, { loai: 'lowpass', vao: 0.09 }); am(m, 0.02, 0.26, 130, 55, 0.14, { vao: 0.06 }); },
  sat(m, w, f) { on(m, 0, 0.2, 2200, 380, 0.34, { q: 2, vao: 0.05 }); for (let i = 0; i < 4; i++) kim(m, 0.02 + i * 0.028, f * (1 + i * 0.13), 0.05, 0.022, 0.2); },
  day(m, w, f) { on(m, 0, 0.17, 500, 3200, 0.22, { q: 2.5, vao: 0.12 }); tach(m, 0.16, 0.5); on(m, 0.16, 0.06, 3400, 900, 0.3, { q: 1 }); am(m, 0, 0.18, f, f * 0.8, 0.07, { kieu: 'sawtooth' }); },
  ten(m, w, f) { // tiếng dây bật rồi tên xé gió
    if (w > 0.5) on(m, 0, 0.06, 900, 1400, 0.12, { q: 8, vao: 0.04 });
    am(m, 0, 0.09 + w * 0.12, f * 2, f, 0.13 + w * 0.08, { kieu: 'triangle', meo: w > 0.5 });
    tach(m, 0, 0.22 + w * 0.2); go(m, 0, f * 4, 0.07);
    on(m, 0.015, 0.1 + w * 0.14, 4200 - w * 2000, 1200, 0.16, { q: 3, vao: 0.02 });
    if (w > 0.6) tram(m, 0, 110, 0.16, 0.22);
  },
  cao(m, w, f) { am(m, 0, 0.11, f * 0.8, f * 2.6, 0.12, { kieu: 'sawtooth', vao: 0.05 }); am(m, 0.1, 0.09, f * 2.4, f * 0.9, 0.16, { kieu: 'square' }); tach(m, 0.1, 0.3); on(m, 0.11, 0.09, 2600, 900, 0.14, { q: 4 }); }, // kéo dây chun rồi bật
  nhac(m, w, f, n) { const g = [1, 1.125, 1.5, 1.667][n % 4]; [1, 2].forEach((k) => am(m, 0, 0.26 + w * 0.2, f * g * k, f * g * k * 1.01, 0.1 / k, { kieu: w > 0.4 ? 'triangle' : 'sine', vang: 0.7, vao: 0.02 })); on(m, 0, 0.14, f * 4, f * 3, 0.08, { q: 6 }); },
  phep(m, w, f) { on(m, 0, 0.18, 600, 3000, 0.2, { q: 2, vao: 0.08 }); am(m, 0, 0.2, f, f * 2.2, 0.07, { kieu: 'triangle', vang: 0.6 }); on(m, 0.05, 0.08, 3800, 2600, 0.1, { q: 3 }); },
  thoi(m, w, f) { on(m, 0, 0.07, 1500, 3800, 0.34, { q: 1.4, vao: 0.02 }); am(m, 0.03, 0.1, f * 1.7, f, 0.09, { kieu: 'sine' }); }, // phì một hơi qua ống
  gio(m, w) { on(m, 0, 0.3, 350, 1600, 0.4, { q: 0.8, vao: 0.14 }); on(m, 0.06, 0.2, 2600, 900, 0.14, { q: 2.5, vao: 0.05 }); },
  lua(m, w, f) { on(m, 0, 0.3, 500, 1900, 0.28, { loai: 'lowpass', q: 3, vao: 0.1 }); am(m, 0, 0.22, f, f * 1.7, 0.05, { kieu: 'sawtooth', vang: 0.4 }); for (let i = 0; i < 4; i++) tach(m, 0.05 + i * 0.045, 0.08); },
  chuong(m, w, f) { kim(m, 0, f, 1.1, 0.14, 0.8); tram(m, 0, 90, 0.3, 0.28); on(m, 0, 0.05, 1200, 600, 0.2, { q: 1 }); },
};
for (const [cam, [chat, w, f]] of Object.entries(VK)) {
  // nang: đòn mạnh; buoc: đòn thứ mấy trong chuỗi (càng cuối càng cao và gắt)
  T['vk_' + cam] = (nang, buoc = 0) => {
    const m = may();
    if (!m) return;
    const nac = Math.min(4, buoc), ww = nang ? Math.min(1, w + 0.3) : w;
    VUNG[chat](m, ww, f * (1 + (chat === 'nhac' ? 0 : nac * 0.045)), nac);
    if (nang) { tram(m, 0.01, 120 - w * 50, 0.2, 0.2); on(m, 0, 0.2, 900, 150, 0.2, { loai: 'lowpass', vao: 0.04 }); }
  };
}

// ---------- tiếng trúng đòn ----------
const TRUNG = {
  muc(m, w, f, k) { nhuyen(m, 0, 0.34 * k); tach(m, 0, 0.3 * k); },
  kim(m, w, f, k) { tach(m, 0, 0.55 * k); on(m, 0, 0.07 + w * 0.05, 3600, 900, 0.4 * k, { q: 0.9, meo: true }); kim(m, 0, f * 0.8, 0.12 + w * 0.14, 0.05 * k, 0.4); on(m, 0.02, 0.09, 800, 200, 0.22 * k, { loai: 'lowpass', q: 4 }); },
  go(m, w, f, k) { tach(m, 0, 0.3 * k); go(m, 0, f, 0.22 * k); go(m, 0.012, f * 0.55, 0.12 * k); },
  da(m, w, f, k) { on(m, 0, 0.16, 900, 120, 0.6 * k, { loai: 'lowpass', meo: true }); for (let i = 0; i < 4; i++) on(m, 0.03 + i * 0.025, 0.04, 1600 - i * 250, 700, 0.18 * k, { q: 3 }); },
  sat(m, w, f, k) { tach(m, 0, 0.45 * k); kim(m, 0, f, 0.22, 0.09 * k, 0.4); on(m, 0, 0.1, 1800, 300, 0.4 * k, { meo: true }); },
  day(m, w, f, k) { tach(m, 0, 0.7 * k); on(m, 0, 0.08, 4200, 800, 0.4 * k); },
  ten(m, w, f, k) { tach(m, 0, 0.4 * k); go(m, 0, 340 - w * 160, 0.18 * k); on(m, 0, 0.06, 1500, 300, 0.3 * k, { loai: 'lowpass' }); },
  cao(m, w, f, k) { tach(m, 0, 0.45 * k); am(m, 0, 0.09, 700, 220, 0.12 * k, { kieu: 'square' }); on(m, 0, 0.05, 2200, 700, 0.3 * k, { q: 3 }); },
  nhac(m, w, f, k) { am(m, 0, 0.18, f * 1.5, f * 1.49, 0.08 * k, { vang: 0.6 }); on(m, 0, 0.09, 1400, 500, 0.24 * k, { q: 1.5 }); },
  phep(m, w, f, k) { on(m, 0, 0.14, 2600, 300, 0.36 * k, { q: 1.2, meo: true }); am(m, 0, 0.16, f * 3, f, 0.07 * k, { vang: 0.5 }); },
  gio(m, w, f, k) { on(m, 0, 0.09, 3800, 900, 0.34 * k, { q: 1.4 }); tach(m, 0, 0.3 * k); },
  thoi(m, w, f, k) { tach(m, 0, 0.3 * k); am(m, 0, 0.07, f * 1.6, f * 0.6, 0.09 * k, { kieu: 'triangle' }); on(m, 0.01, 0.06, 2400, 700, 0.24 * k, { q: 5 }); },
  lua(m, w, f, k) { on(m, 0, 0.2, 1800, 250, 0.42 * k, { loai: 'lowpass', meo: true }); for (let i = 0; i < 5; i++) tach(m, 0.02 + i * 0.03, 0.12 * k); },
  chuong(m, w, f, k) { kim(m, 0, f * 1.5, 0.45, 0.08 * k, 0.6); on(m, 0, 0.08, 900, 200, 0.3 * k, { loai: 'lowpass' }); },
};
const gian = (m, ten, s) => { if (m.t - (m.luc[ten] ?? -9) < s) return true; m.luc[ten] = m.t; return false; }; // đánh nhiều con một lúc không dồn tiếng
function trung(nang, cam, ket) {
  const m = may();
  if (!m || gian(m, 'trung' + +nang, 0.035)) return;
  const [chat, w, f] = VK[cam] || VK.but;
  TRUNG[chat](m, w, f, nang ? 1.2 : 0.9);
  tram(m, 0, 150 - w * 70, 0.08 + w * 0.07, 0.2 + w * 0.18); // đòn nào cũng có độ đầm theo sức nặng
  if (nang) { tram(m, 0.005, 95, 0.22, 0.42); on(m, 0, 0.22, 700, 80, 0.36, { loai: 'lowpass', meo: true, vang: 0.3 }); tach(m, 0.001, 0.3); }
  if (ket) { am(m, 0, 0.45, 62, 34, 0.4); on(m, 0.02, 0.3, 2400, 200, 0.16, { q: 0.7, vang: 0.8 }); }
}
T.trung = (cam, ket) => trung(false, cam, ket);
T.trungNang = (cam, ket) => trung(true, cam, ket);

// ---------- hạ quái, người chơi, đỡ và né ----------
const lop = (ten, fn, s) => { T[ten] = (...a) => { const m = may(); if (!m || (s && gian(m, ten, s))) return; fn(m, ...a); }; };
lop('ha', (m) => {
  nhuyen(m, 0, 0.4); tram(m, 0, 130, 0.18, 0.34); on(m, 0.02, 0.25, 500, 90, 0.3, { loai: 'lowpass', meo: true, vang: 0.5 }); am(m, 0.01, 0.2, 420, 90, 0.06, { kieu: 'sawtooth' });
  m.luc.chuoiHa = m.t - (m.luc.haTruoc ?? -9) < 0.6 ? (m.luc.chuoiHa || 0) + 1 : 0; m.luc.haTruoc = m.t;
  if (m.luc.chuoiHa > 0) { const f = 520 * 1.19 ** Math.min(6, m.luc.chuoiHa); am(m, 0.05, 0.16, f, f, 0.09, { kieu: 'triangle', vang: 0.5, lech: 0 }); }
}, 0.03);
lop('dau', (m) => { tach(m, 0, 0.5); tram(m, 0, 170, 0.22, 0.55); on(m, 0, 0.18, 1100, 140, 0.45, { loai: 'lowpass', meo: true }); am(m, 0.01, 0.24, 220, 80, 0.14, { kieu: 'sawtooth', meo: true }); am(m, 0.02, 0.3, 1050, 980, 0.03, { vang: 0.6 }); });
lop('doDon', (m) => { tach(m, 0, 0.7); kim(m, 0, 1400, 0.55, 0.16, 0.8); kim(m, 0.015, 2100, 0.35, 0.07, 0.6); tram(m, 0, 130, 0.12, 0.3); }, 0.08);
lop('ne', (m) => { on(m, 0, 0.2, 600, 2600, 0.24, { q: 1.2, vao: 0.07 }); on(m, 0.03, 0.14, 300, 140, 0.12, { loai: 'lowpass' }); });
lop('neDep', (m) => { on(m, 0, 0.35, 3800, 600, 0.18, { q: 2, vang: 0.8 }); [880, 1320, 1760].forEach((f, i) => am(m, i * 0.04, 0.3, f, f * 1.02, 0.07, { vang: 0.8, lech: 0 })); tram(m, 0, 90, 0.2, 0.2); }, 0.1);
lop('dap', (m) => { tram(m, 0, 110, 0.1, 0.26); on(m, 0, 0.1, 500, 120, 0.22, { loai: 'lowpass' }); });
lop('khienVo', (m) => { tach(m, 0, 0.6); for (let i = 0; i < 6; i++) kim(m, i * 0.02, 1800 + Math.random() * 1600, 0.14, 0.04); on(m, 0, 0.2, 3000, 700, 0.25, { vang: 0.5 }); });
lop('canhNang', (m) => { am(m, 0, 0.55, 62, 120, 0.2, { kieu: 'sawtooth', meo: true, vao: 0.3 }); on(m, 0, 0.5, 150, 900, 0.22, { q: 2, vao: 0.35 }); }, 0.15);
lop('canh', (m) => { am(m, 0, 0.3, 140, 250, 0.07, { kieu: 'sawtooth', vao: 0.18 }); on(m, 0, 0.26, 400, 1500, 0.08, { q: 3, vao: 0.18 }); }, 0.08);
lop('lienKich', (m, n) => { const bac = n >= 50 ? 3 : n >= 25 ? 2 : 1; for (let i = 0; i <= bac; i++) am(m, i * 0.06, 0.22, 440 * 1.26 ** (i + bac), 440 * 1.26 ** (i + bac), 0.1, { kieu: 'triangle', vang: 0.6, lech: 0 }); on(m, 0, 0.3, 1000, 5000, 0.08, { vao: 0.2 }); });
// tiếng cho các tật của quái mức cao
lop('noXac', (m) => { tach(m, 0, 0.5); tram(m, 0, 140, 0.45, 0.44); on(m, 0, 0.5, 2000, 80, 0.38, { loai: 'lowpass', meo: true, vang: 0.6 }); }, 0.08);
lop('khienMuc', (m) => { kim(m, 0, 700, 0.3, 0.1, 0.6); on(m, 0, 0.08, 2600, 900, 0.2, { q: 4 }); }, 0.05);
lop('gaiMuc', (m) => { for (let i = 0; i < 6; i++) on(m, i * 0.012, 0.09, 4800 - i * 400, 1500, 0.14, { q: 5 }); am(m, 0, 0.2, 500, 120, 0.09, { kieu: 'square' }); }, 0.1);
lop('mucRoi', (m) => { tram(m, 0, 100, 0.3, 0.34); nhuyen(m, 0, 0.32); on(m, 0, 0.3, 600, 70, 0.2, { loai: 'lowpass', vang: 0.5 }); }, 0.06);
lop('lanBong', (m) => { on(m, 0, 0.3, 2200, 200, 0.2, { q: 2, vang: 0.7 }); am(m, 0, 0.3, 300, 80, 0.08, { vang: 0.6 }); }, 0.1);
})();
