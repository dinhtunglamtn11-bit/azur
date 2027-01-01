// Hoạt cảnh tuyệt chiêu: mỗi lần ra chiêu, thời gian gần như đứng lại, mực tụ về, rồi nổ bung và trôi chậm.
// Chỉ đổi nhịp và hình, không đổi sát thương hay thời lượng chiêu tính theo giờ trong game.
(() => {
'use strict';
const IK = window.IK;
const G = IK.G;
const PI = Math.PI;
const kep = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const em = (k) => 1 - (1 - k) * (1 - k);
const nhau = (i) => { const s = Math.sin(i * 91.7 + 13.1) * 43758.5453; return s - Math.floor(s); };

const CC = IK.CC = {};
CC.bat = () => IK.Save.d.cai?.hoatCanh !== false;

// nang: chiêu thứ hai (tốn nhiều mực) nên dài và mạnh hơn
CC.mo = (P, ten, i) => {
  if (!CC.bat()) return;
  const nang = i === 1;
  G.cc = { t: 0, tu: nang ? 0.36 : 0.24, cham: nang ? 0.5 : 0.34, ra: 0.22, nang, ten, hon: P.hon, mau: IK.mauHon(P.hon), no: false, hinh: null };
  IK.Am.keu(nang ? 46 : 62, nang ? 0.8 : 0.55, 'sine', 0.2, 0.55);
  IK.Am.xao(nang ? 0.45 : 0.3, 500, 0.07, 0, 0.7);
};
const dai = (c) => c.tu + c.cham + c.ra;
// gọi mỗi khung thật: trả về hệ số thời gian của game
CC.nhip = (dt) => {
  const c = G.cc;
  if (!c) return 1;
  c.t += dt;
  if (!c.no && c.t >= c.tu) { // bung chiêu
    c.no = true;
    IK.rungMan(c.nang ? 6 : 4);
    IK.rungMay?.(c.nang ? 70 : 40);
    IK.Am.keu(c.nang ? 38 : 50, c.nang ? 0.9 : 0.6, 'triangle', 0.24, 0.4);
    IK.Am.xao(0.5, 220, c.nang ? 0.18 : 0.12, 0, 0.6);
    const P = G.P;
    IK.hat('muc', P.x, P.y - 16, '#0a0618', c.nang ? 40 : 24, 190, 0.7);
    IK.hat('lua', P.x, P.y - 16, c.mau, c.nang ? 34 : 20, 150, 0.8);
  }
  if (c.t >= dai(c)) { G.cc = null; return 1; }
  if (c.t < c.tu) return 0.05;
  if (c.t < c.tu + c.cham) return c.nang ? 0.24 : 0.32;
  return 0.32 + 0.68 * ((c.t - c.tu - c.cham) / c.ra);
};
CC.tat = () => { G.cc = null; };

const manh = (c) => Math.min(1, c.t / 0.08) * (c.t > c.tu + c.cham ? 1 - (c.t - c.tu - c.cham) / c.ra : 1);

// phóng máy quay về phía người ra chiêu
CC.may = (g) => {
  const c = G.cc;
  if (!c) return;
  const P = G.P, z = 1 + (c.nang ? 0.26 : 0.17) * em(kep(c.t / c.tu)) * manh(c);
  g.translate(P.x, P.y - 20); g.scale(z, z); g.translate(-P.x, -(P.y - 20));
};

// vẽ trong thế giới, sau cảnh nền và trước nhân vật: tối nền, ấn mực sau lưng
CC.sau = (g) => {
  const c = G.cc;
  if (!c) return;
  const P = G.P, k = manh(c), x = P.x, y = P.y - 20;
  g.fillStyle = `rgba(6,3,18,${(c.nang ? 0.68 : 0.55) * k})`;
  g.fillRect(x - 900, y - 600, 1800, 1200);
  IK.quang(g, x, y, c.nang ? 110 : 80, IK.rgb(c.mau), 0.55 * k);
  // vòng bút lông vẽ dần quanh người
  const ve = em(kep(c.t / (c.tu * 0.9)));
  g.lineCap = 'round';
  for (let i = 0; i < (c.nang ? 3 : 2); i++) {
    const R = 30 + i * 13, a0 = -PI / 2 + i * 2.1 + c.t * (i % 2 ? -1.4 : 1.4);
    for (let j = 0; j < 14; j++) {
      const a = a0 + (j / 14) * PI * 1.75 * ve, b = a0 + ((j + 1) / 14) * PI * 1.75 * ve;
      g.strokeStyle = i === 1 ? '#ffffff' : c.mau; g.globalAlpha = k * (0.25 + 0.6 * j / 14) * (i ? 0.6 : 1); g.lineWidth = (1 - j / 16) * (i ? 2.5 : 5);
      g.beginPath(); g.arc(x, y, R, a, b); g.stroke();
    }
  }
  g.globalAlpha = 1;
};

// vẽ trong thế giới, trên nhân vật: mực tụ về rồi nổ bung
CC.truoc = (g) => {
  const c = G.cc;
  if (!c) return;
  const P = G.P, x = P.x, y = P.y - 20;
  if (c.t < c.tu) { // tụ lực
    const k = c.t / c.tu;
    for (let i = 0; i < (c.nang ? 34 : 22); i++) {
      const a = nhau(i) * PI * 2, q = (k * 1.6 + nhau(i + 40)) % 1, r1 = 74 * (1 - q) + 8, r2 = r1 + 14 * (1 - q) + 3;
      g.strokeStyle = i % 3 ? c.mau : '#ffffff'; g.globalAlpha = q * 0.9; g.lineWidth = 1.4;
      g.beginPath(); g.moveTo(x + Math.cos(a) * r1, y + Math.sin(a) * r1); g.lineTo(x + Math.cos(a) * r2, y + Math.sin(a) * r2); g.stroke();
    }
    g.globalAlpha = 1;
    IK.quang(g, x, y, 10 + 16 * k, '255,255,255', 0.5 * k);
  } else { // bung
    const k = kep((c.t - c.tu) / 0.45);
    if (k < 1) {
      for (let i = 0; i < (c.nang ? 3 : 2); i++) {
        const q = kep(k * 1.35 - i * 0.16);
        if (q <= 0 || q >= 1) continue;
        g.strokeStyle = i ? c.mau : '#ffffff'; g.globalAlpha = 1 - q; g.lineWidth = (c.nang ? 7 : 5) * (1 - q) + 0.5;
        g.beginPath(); g.ellipse(x, y, em(q) * (c.nang ? 170 : 120), em(q) * (c.nang ? 110 : 80), 0, 0, 7); g.stroke();
        g.beginPath(); g.ellipse(x, P.y, em(q) * (c.nang ? 130 : 90), em(q) * 9, 0, 0, 7); g.stroke();
      }
      // tia mực bắn ra
      for (let i = 0; i < (c.nang ? 18 : 12); i++) {
        const a = i * PI * 2 / (c.nang ? 18 : 12) + nhau(i) * 0.3, r1 = 14 + em(k) * (60 + 50 * nhau(i + 7)), w = (c.nang ? 6 : 4) * (1 - k);
        g.fillStyle = i % 2 ? c.mau : '#0b0618'; g.globalAlpha = 1 - k;
        g.beginPath(); g.moveTo(x + Math.cos(a - 0.5) * w, y + Math.sin(a - 0.5) * w); g.lineTo(x + Math.cos(a) * r1, y + Math.sin(a) * r1 * 0.7); g.lineTo(x + Math.cos(a + 0.5) * w, y + Math.sin(a + 0.5) * w); g.fill();
      }
      g.globalAlpha = 1;
    }
  }
};

// vẽ trên màn hình: viền điện ảnh, dải mực có hình Linh Thể và tên chiêu
CC.man = (g, W, H) => {
  const c = G.cc;
  if (!c) return;
  const k = manh(c), vao = em(kep(c.t / 0.16)), bar = 14 * em(kep(c.t / 0.12)) * k;
  g.fillStyle = '#04020c';
  g.fillRect(0, 0, W, bar); g.fillRect(0, H - bar, W, bar);
  const y = 46, x0 = -W * 0.62 * (1 - vao);
  g.save();
  g.globalAlpha = k;
  g.translate(x0, 0);
  g.fillStyle = 'rgba(6,3,18,.9)';
  g.beginPath(); g.moveTo(0, y - 17); g.lineTo(W * 0.64, y - 23); g.lineTo(W * 0.58, y + 17); g.lineTo(0, y + 23); g.fill();
  g.fillStyle = c.mau;
  g.beginPath(); g.moveTo(0, y - 19); g.lineTo(W * 0.66, y - 26); g.lineTo(W * 0.645, y - 23); g.lineTo(0, y - 17); g.fill();
  g.beginPath(); g.moveTo(0, y + 23); g.lineTo(W * 0.58, y + 17); g.lineTo(W * 0.55, y + 21); g.lineTo(0, y + 26); g.fill();
  for (let i = 0; i < 12; i++) { g.globalAlpha = k * 0.35; g.fillStyle = i % 2 ? '#ffffff' : c.mau; g.fillRect((nhau(i) * W * 0.7 + c.t * 520) % (W * 0.6), y - 16 + nhau(i + 3) * 32, 18 + 22 * nhau(i + 9), 0.8); }
  g.globalAlpha = k;
  // hình Linh Thể to, chụp dáng tung chiêu
  if (!c.hinh && G.P.sHinh) {
    const B = IK.Hero.nguoi(G.P.sHinh), [cv, gc] = IK.tam(B.w, B.h);
    gc.drawImage(B.cv, 0, 0);
    c.hinh = { cv, ox: B.ox, oy: B.oy };
  }
  if (c.hinh) {
    g.save();
    g.beginPath(); g.moveTo(0, y - 40); g.lineTo(W * 0.64, y - 40); g.lineTo(W * 0.58, y + 17); g.lineTo(0, y + 23); g.clip();
    g.imageSmoothingEnabled = false;
    const to = 1.55, hx = 44 + 10 * em(kep(c.t / dai(c))), hy = y + 42;
    g.drawImage(c.hinh.cv, hx - c.hinh.ox / 2 * to, hy - c.hinh.oy / 2 * to, c.hinh.cv.width / 2 * to, c.hinh.cv.height / 2 * to);
    g.restore();
  }
  const tx = 88 + 16 * (1 - vao);
  IK.chuVien(g, c.ten, tx, y + 4, c.nang ? 17 : 14, '#fff6dc', 'left');
  IK.chuVien(g, c.hon.ten, tx, y - 12, 7, c.mau, 'left');
  // dấu ấn son
  if (c.t > c.tu * 0.6) {
    const q = em(kep((c.t - c.tu * 0.6) / 0.12)), s = 16 * (2 - q), sx = W * 0.53, sy = y;
    g.globalAlpha = k * q;
    g.fillStyle = '#c0242c'; g.fillRect(sx - s / 2, sy - s / 2, s, s);
    g.strokeStyle = '#ffd877'; g.lineWidth = 0.8; g.strokeRect(sx - s / 2 + 1.5, sy - s / 2 + 1.5, s - 3, s - 3);
    IK.chuVien(g, c.nang ? '絕' : '招', sx, sy + s * 0.3, s * 0.8, '#ffe9c0');
  }
  g.restore();
  // chớp một cái lúc bung
  const chop = c.t - c.tu;
  if (chop >= 0 && chop < 0.1) { g.globalAlpha = 0.3 * (1 - chop / 0.1); g.fillStyle = c.nang ? '#ffffff' : c.mau; g.fillRect(0, 0, W, H); g.globalAlpha = 1; }
};
})();
