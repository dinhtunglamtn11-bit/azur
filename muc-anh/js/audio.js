// Âm thanh và nhạc tự tổng hợp bằng WebAudio (không dùng file ngoài).
(() => {
'use strict';
const IK = window.IK;
let ac = null, onBuf = null, chinh = null, gNhac = null, gTieng = null, ngoai = false;
const cai = () => IK.Save.d.cai;

function mo() {
  try {
    if (!ac) {
      ac = new (window.AudioContext || window.webkitAudioContext)();
      chinh = ac.createDynamicsCompressor(); chinh.connect(ac.destination);
      // ghìm đỉnh khi nhiều tiếng chồng lên nhau, giữ nguyên độ đầm
      chinh.threshold.value = -16; chinh.knee.value = 10; chinh.ratio.value = 6; chinh.attack.value = 0.003; chinh.release.value = 0.18;
      gNhac = ac.createGain(); gTieng = ac.createGain(); gNhac.connect(chinh); gTieng.connect(chinh);
      onBuf = ac.createBuffer(1, ac.sampleRate, ac.sampleRate);
      const d = onBuf.getChannelData(0);
      for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    }
    // iPhone đặt 'interrupted' (không phải 'suspended') sau cuộc gọi hay chuyển app
    if (ac.state !== 'running') ac.resume()?.catch?.(() => { /* chưa cho bật, lần chạm sau thử lại */ });
    gNhac.gain.value = cai().nhac; gTieng.gain.value = cai().tieng;
    return true;
  } catch { return false; }
}
// pointerup, touchend: điện thoại chỉ cho bật tiếng khi nhấc ngón tay
for (const s of ['pointerdown', 'pointerup', 'touchend', 'keydown']) addEventListener(s, mo);

function keu(tan, dai, kieu = 'square', to = 0.05, truot = 0.5, tre = 0, ra) {
  if (sanSang() === null) return;
  const t = ac.currentTime + tre, o = ac.createOscillator(), v = ac.createGain();
  o.type = kieu;
  o.frequency.setValueAtTime(tan, t);
  o.frequency.exponentialRampToValueAtTime(Math.max(30, tan * truot), t + dai);
  v.gain.setValueAtTime(0.0001, t);
  v.gain.linearRampToValueAtTime(to, t + 0.006);
  v.gain.exponentialRampToValueAtTime(0.0008, t + dai);
  o.connect(v).connect(ra || gTieng);
  o.start(t); o.stop(t + dai + 0.02);
}
function xao(dai, loc, to, tre = 0, q = 1, ra) { // tiếng xào qua bộ lọc
  if (sanSang() === null) return;
  const t = ac.currentTime + tre, s = ac.createBufferSource(), f = ac.createBiquadFilter(), v = ac.createGain();
  s.buffer = onBuf; f.type = 'bandpass'; f.Q.value = q;
  f.frequency.setValueAtTime(loc, t); f.frequency.exponentialRampToValueAtTime(Math.max(40, loc * 0.3), t + dai);
  v.gain.setValueAtTime(to, t); v.gain.exponentialRampToValueAtTime(0.001, t + dai);
  s.connect(f).connect(v).connect(ra || gTieng);
  s.start(t, Math.random() * 0.4); s.stop(t + dai + 0.02);
}

// mỗi hành động một tiếng riêng
const TIENG = {
  vung: () => xao(0.11, 2400, 0.13), vungNang: () => xao(0.24, 800, 0.24),
  trung: () => { xao(0.08, 1500, 0.2); keu(190, 0.07, 'square', 0.04, 0.4); },
  trungNang: () => { xao(0.2, 700, 0.3); keu(110, 0.2, 'square', 0.09, 0.4); keu(60, 0.25, 'sine', 0.12, 0.5); },
  ha: () => { xao(0.3, 500, 0.22); keu(90, 0.25, 'sawtooth', 0.05, 0.4); },
  dau: () => { xao(0.18, 500, 0.32); keu(150, 0.22, 'sawtooth', 0.08, 0.3); },
  nhay: () => keu(260, 0.09, 'triangle', 0.03, 1.8), nhay2: () => keu(390, 0.1, 'triangle', 0.03, 1.8),
  ne: () => xao(0.18, 1100, 0.14), neDep: () => keu(600, 0.25, 'sine', 0.07, 2),
  dap: () => keu(90, 0.08, 'sine', 0.06, 0.6), bamDay: () => keu(520, 0.05, 'square', 0.02, 0.8),
  chanDat: () => xao(0.05, 420, 0.05), chanGo: () => keu(120, 0.05, 'triangle', 0.035, 0.7), chanDa: () => xao(0.04, 1200, 0.045), chanNuoc: () => { xao(0.1, 900, 0.07, 0, 3); }, chanCo: () => xao(0.07, 2600, 0.03),
  doiHon: () => { keu(880, 0.06, 'triangle', 0.08, 0.7); keu(587, 0.12, 'triangle', 0.08, 0.8, 0.05); xao(0.15, 1800, 0.08); }, // mõ
  trong: () => { keu(95, 0.35, 'sine', 0.22, 0.45); xao(0.1, 300, 0.18); },
  chieng: () => { for (const [f, v] of [[220, 0.07], [331, 0.04], [447, 0.03]]) keu(f, 1.1, 'sine', v, 0.98); },
  chuong: () => { for (const [f, v] of [[523, 0.07], [1046, 0.03], [1570, 0.02]]) keu(f, 0.9, 'sine', v, 0.99); },
  nhat: () => { keu(660, 0.08, 'triangle', 0.05, 1.2); keu(990, 0.12, 'triangle', 0.05, 1.1, 0.07); },
  ruong: () => { keu(330, 0.15, 'triangle', 0.07, 1.5); keu(494, 0.25, 'triangle', 0.06, 1.3, 0.1); xao(0.2, 900, 0.1); },
  hoiMau: () => { keu(440, 0.2, 'sine', 0.05, 1.5); keu(660, 0.3, 'sine', 0.05, 1.2, 0.1); },
  cap: () => { [523, 659, 784, 1046].forEach((f, i) => keu(f, 0.16, 'triangle', 0.06, 1, i * 0.08)); },
  bua: () => { keu(160, 0.1, 'square', 0.1, 0.5); xao(0.12, 3000, 0.2); }, // búa thợ rèn
  sao: () => keu(1200, 0.25, 'sine', 0.07, 1.4),
  cong: () => { keu(180, 0.7, 'sine', 0.08, 4); xao(0.6, 700, 0.08); },
  loi: () => { keu(220, 0.15, 'square', 0.03, 0.7); },
  canh: () => keu(130, 0.3, 'sawtooth', 0.03, 1.6), // quái lấy đà
  canhNang: () => { keu(70, 0.5, 'sawtooth', 0.09, 1.8); },
  no: () => xao(0.12, 3200, 0.16), cungBan: () => { keu(300, 0.18, 'triangle', 0.07, 0.4); xao(0.14, 2000, 0.1); },
  thoi: () => xao(0.12, 4200, 0.09, 0, 5), dayDan: () => { keu(196, 0.4, 'sawtooth', 0.05, 0.99); keu(294, 0.35, 'triangle', 0.04, 0.99); },
  saoThoi: () => { keu(784, 0.22, 'sine', 0.07, 1.06); keu(1568, 0.18, 'sine', 0.015, 1.06); },
  vo: () => { xao(0.16, 1800, 0.2); keu(300, 0.08, 'square', 0.03, 0.4); }, voGo: () => { xao(0.18, 700, 0.22); keu(150, 0.1, 'triangle', 0.08, 0.5); },
  H: () => { xao(0.35, 900, 0.2, 0, 0.6); keu(140, 0.3, 'sawtooth', 0.04, 2); }, // phừng
  T: () => { keu(500, 0.18, 'sine', 0.09, 0.3); keu(720, 0.12, 'sine', 0.05, 0.4, 0.06); }, // tõm
  L: () => { for (let i = 0; i < 4; i++) xao(0.05, 5000 - i * 700, 0.2, i * 0.03, 4); keu(1400, 0.12, 'square', 0.03, 0.2); }, // rẹt
  D: () => { for (let i = 0; i < 5; i++) keu(200 + Math.random() * 300, 0.07, 'sine', 0.05, 1.8, i * 0.05); xao(0.3, 3500, 0.05); }, // xèo
  nut: () => keu(700, 0.05, 'triangle', 0.035, 1.1), sai: () => { keu(160, 0.2, 'square', 0.05, 0.8); },
  set: () => { xao(0.5, 2500, 0.3, 0, 0.5); keu(60, 0.4, 'sawtooth', 0.12, 0.5); },
  gam: () => { keu(110, 0.7, 'sawtooth', 0.14, 0.5); keu(75, 0.8, 'square', 0.07, 0.7); xao(0.6, 400, 0.15); },
  gay: () => { keu(600, 0.15, 'sawtooth', 0.05, 1.6); keu(960, 0.35, 'sawtooth', 0.05, 0.7, 0.15); },
  nuoc: () => { xao(0.5, 700, 0.2, 0, 1); },
  tim: () => { keu(62, 0.13, 'sine', 0.2, 0.7); keu(55, 0.15, 'sine', 0.14, 0.7, 0.18); },
  go: () => { keu(523, 0.09, 'triangle', 0.12, 0.9); },
};
function phat(ten, ...a) { if (TIENG[ten]) TIENG[ten](...a); }

// ---------- nhạc cụ (bài nhạc ở nhac.js) ----------
const CU = {
  danBau: (f, t, v) => { if (!ac) return; const o = ac.createOscillator(), g = ac.createGain(), lfo = ac.createOscillator(), d = ac.createGain(); o.type = 'triangle'; o.frequency.setValueAtTime(f * 0.94, ac.currentTime + t); o.frequency.exponentialRampToValueAtTime(f, ac.currentTime + t + 0.12); lfo.frequency.value = 5.5; d.gain.value = f * 0.012; lfo.connect(d).connect(o.frequency); g.gain.setValueAtTime(v, ac.currentTime + t); g.gain.exponentialRampToValueAtTime(0.001, ac.currentTime + t + 1.1); o.connect(g).connect(gNhac); o.start(ac.currentTime + t); lfo.start(ac.currentTime + t); o.stop(ac.currentTime + t + 1.2); lfo.stop(ac.currentTime + t + 1.2); },
  sao: (f, t, v) => { keu(f * 2, 0.55, 'sine', v, 1.004, t, gNhac); xao(0.09, f * 4, v * 0.35, t, 6, gNhac); },
  danDay: (f, t, v) => { keu(f / 2, 0.8, 'sawtooth', v * 0.5, 0.995, t, gNhac); keu(f, 0.4, 'triangle', v * 0.6, 0.99, t, gNhac); },
  trong: (f, t, v) => { keu(f, 0.5, 'triangle', v * 0.7, 0.99, t, gNhac); keu(f * 1.5, 0.35, 'sine', v * 0.4, 0.99, t, gNhac); },
  tranh: (f, t, v) => { keu(f, 0.7, 'triangle', v, 0.998, t, gNhac); keu(f * 3.01, 0.15, 'sine', v * 0.25, 1, t, gNhac); },
};
// dựng một đoạn tiếng vào bộ đệm, không phát ra loa (dùng để kiểm thử)
async function thuTieng(fn, dai = 2) {
  const cu = [ac, gTieng, gNhac, onBuf];
  const o = new OfflineAudioContext(1, Math.ceil(22050 * dai), 22050);
  ac = o; ngoai = true; gTieng = o.createGain(); gNhac = o.createGain(); gTieng.connect(o.destination); gNhac.connect(o.destination);
  onBuf = o.createBuffer(1, 22050, 22050); const d = onBuf.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.sin(i * 12.9898) * 43758.5453 % 1;
  try { fn(); } finally { [ac, gTieng, gNhac, onBuf] = cu; ngoai = false; }
  return (await o.startRendering()).getChannelData(0);
}
const sanSang = () => (ac && (ac.state === 'running' || ngoai) ? ac.currentTime : null);
IK.Am = { loi: () => ({ ac, ra: gTieng, on: onBuf }), keu, xao, phat, mo, TIENG, nhacCu: CU, ra: () => gNhac, sanSang, coNhac: () => cai().nhac > 0, thuTieng };
})();
