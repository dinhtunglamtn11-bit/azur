// Thẻ 6 sao hiện ra sau khi thư pha lê vỡ: mảnh ghép bay lộn xộn → ghép khít từng mảnh → bừng sáng → tranh cử động.
// Vẽ trên lớp riêng đè lên màn mở thư để tranh giữ đủ nét (192x288).

import { rungMay } from './caidat.js';

const COT = 4, HANG = 6, CW = 192 / COT, CH = 288 / HANG;
const BAY_RA = 0.8, BAT_DAU = 1.2, NHIP = 0.09, DAI = 0.75;
const XONG_GHEP = BAT_DAU + (COT * HANG - 1) * NHIP + DAI;
const R = Math.random;
const kep = (v) => Math.max(0, Math.min(1, v));
const em = (v) => 1 - (1 - v) ** 3;
const nayNhe = (v) => 1 + 2.4 * (v - 1) ** 3 + 1.4 * (v - 1) ** 2; // vượt nhẹ rồi khớp vào

// một mảnh ghép: cạnh trong có ngàm lồi hoặc lõm, mảnh bên cạnh khớp ngược lại
function duongManh(c, r, doc, ngang) {
  const p = new Path2D();
  const x = c * CW, y = r * CH;
  const canh = (x0, y0, x1, y1, chieu) => {
    if (!chieu) { p.lineTo(x1, y1); return; }
    const dx = x1 - x0, dy = y1 - y0, dai = Math.hypot(dx, dy), nx = (dy / dai) * chieu, ny = (-dx / dai) * chieu;
    const q = (t, h) => [x0 + dx * t + nx * h, y0 + dy * t + ny * h];
    p.lineTo(...q(0.36, 0));
    p.bezierCurveTo(...q(0.3, 9), ...q(0.38, 12), ...q(0.5, 12));
    p.bezierCurveTo(...q(0.62, 12), ...q(0.7, 9), ...q(0.64, 0));
    p.lineTo(x1, y1);
  };
  p.moveTo(x, y);
  canh(x, y, x + CW, y, r ? -ngang[r - 1][c] : 0);
  canh(x + CW, y, x + CW, y + CH, c < COT - 1 ? doc[r][c] : 0);
  canh(x + CW, y + CH, x, y + CH, r < HANG - 1 ? ngang[r][c] : 0);
  canh(x, y + CH, x, y, c ? -doc[r][c - 1] : 0);
  p.closePath();
  return p;
}

// the: { cv, song } của thẻ 6 sao; am: bộ tiếng gacha; tinh: tắt hiệu ứng
export function gheThe(cha, kyQuan, the, am, tinh, xong) {
  const box = document.createElement('div');
  box.className = 'ghep';
  box.innerHTML = `<canvas role="img" tabindex="0" aria-label="${kyQuan.viet}"></canvas>
    <div class="ghep-chu" aria-live="polite" hidden><p class="the-sao dasac">${Array.from({ length: 6 }, (_, i) => `<i style="--i:${i}">★</i>`).join('')}</p><p class="ghep-ten"></p><p class="ghep-viet"></p><button type="button">✓ Nhận</button></div>`;
  cha.append(box);
  const cv = box.querySelector('canvas'), g = cv.getContext('2d');
  const chu = box.querySelector('.ghep-chu'), nut = box.querySelector('button');
  box.querySelector('.ghep-ten').textContent = kyQuan.ten;
  box.querySelector('.ghep-viet').textContent = kyQuan.viet;

  let W = 0, H = 0, rong = 0, cao = 0, tx = 0, ty = 0;
  const co = () => {
    const dpr = Math.min(2, devicePixelRatio || 1);
    W = innerWidth; H = innerHeight;
    cv.width = W * dpr; cv.height = H * dpr;
    g.setTransform(dpr, 0, 0, dpr, 0, 0);
    rong = Math.min(W * 0.82, 400, (H - 210) / 1.5);
    cao = rong * 1.5;
    tx = (W - rong) / 2;
    ty = Math.max(16, (H - cao - 180) / 2);
    chu.style.top = `${ty + cao + 10}px`;
  };

  const chan = () => (R() < 0.5 ? 1 : -1);
  const doc = Array.from({ length: HANG }, () => Array.from({ length: COT - 1 }, chan));
  const ngang = Array.from({ length: HANG - 1 }, () => Array.from({ length: COT }, chan));
  const thuTu = [...Array(COT * HANG).keys()].sort(() => R() - 0.5);
  const manh = [];
  for (let r = 0; r < HANG; r++) for (let c = 0; c < COT; c++) {
    manh.push({ c, r, p: duongManh(c, r, doc, ngang), ax: R(), ay: R(), goc: (R() - 0.5) * 4, lac: R() * 6.283, tre: thuTu[r * COT + c], khop: false });
  }

  let now = 0, truoc, chay = true, sang = false, hat = [];
  const no = (x, y, n, manhNo = 120) => {
    for (let i = 0; i < n; i++) {
      const a = R() * 6.283, v = manhNo * (0.3 + R());
      hat.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, song: 0.4 + R(), mau: `hsl(${R() * 360} 100% ${70 + R() * 20}%)`, to: 2 + R() * 3 });
    }
  };

  function ve(dt) {
    const t = now, k = rong / 192;
    g.clearRect(0, 0, W, H);
    the.song(sang && !tinh ? now - XONG_GHEP + 1 : 1); // tranh đứng yên lúc ghép, xong mới cử động
    const tam = [tx + rong / 2, ty + cao / 2];
    if (t >= XONG_GHEP) {
      if (!sang) {
        sang = true;
        if (!tinh) { am.tieng('cach'); am.tieng('bung', 5); no(tam[0], tam[1], 140, 260); rungMay([30, 40, 90]); }
        chu.hidden = false;
        nut.focus();
      }
      const p = kep((t - XONG_GHEP) / 0.7);
      // hào quang đa sắc bừng lên quanh thẻ
      g.save(); g.translate(...tam); g.globalCompositeOperation = 'lighter';
      for (let i = 0; i < 16; i++) {
        const a = now * 0.3 + (i / 16) * 6.283, d = Math.hypot(W, H);
        g.fillStyle = `hsla(${i * 45 + now * 60},95%,70%,${0.14 * p})`;
        g.beginPath(); g.moveTo(0, 0); g.lineTo(Math.cos(a - 0.08) * d, Math.sin(a - 0.08) * d); g.lineTo(Math.cos(a + 0.08) * d, Math.sin(a + 0.08) * d); g.fill();
      }
      g.restore();
      g.save();
      g.shadowColor = `hsl(${now * 90} 100% 70%)`; g.shadowBlur = 26 + Math.sin(now * 3) * 8 + (1 - p) * 60;
      g.imageSmoothingEnabled = false;
      g.drawImage(the.cv, tx, ty, rong, cao);
      g.restore();
      if (p < 1) { g.fillStyle = `rgba(255,255,255,${(1 - p) * 0.85})`; g.fillRect(tx, ty, rong, cao); }
    } else {
      // khung chờ mờ
      g.strokeStyle = 'rgba(207,235,255,.35)'; g.lineWidth = 2; g.strokeRect(tx, ty, rong, cao);
      // mảnh đã khớp nằm dưới, mảnh còn bay nằm trên
      const xep = [...manh].sort((a, b) => kep((t - BAT_DAU - b.tre * NHIP) / DAI) - kep((t - BAT_DAU - a.tre * NHIP) / DAI));
      for (const m of xep) {
        const v = kep((t - BAT_DAU - m.tre * NHIP) / DAI);
        const ra = em(kep(t / BAY_RA));
        const dx = (m.c + 0.5) * CW * k + tx, dy = (m.r + 0.5) * CH * k + ty; // chỗ đúng
        const lx = 30 + m.ax * (W - 60) + Math.sin(now * 2 + m.lac) * 6, ly = 40 + m.ay * (H - 120) + Math.cos(now * 1.7 + m.lac) * 6; // chỗ lộn xộn
        const bx = tam[0] + (lx - tam[0]) * ra, by = tam[1] + (ly - tam[1]) * ra;
        const h = v ? nayNhe(v) : 0;
        const x = bx + (dx - bx) * h, y = by + (dy - by) * h;
        const goc = m.goc * ra * (1 - em(v));
        const to = k * (1 + Math.sin(v * Math.PI) * 0.25);
        g.save();
        g.translate(x, y); g.rotate(goc); g.scale(to, to); g.translate(-(m.c + 0.5) * CW, -(m.r + 0.5) * CH);
        if (v < 1) { g.shadowColor = `hsl(${m.tre * 15 + now * 120} 100% 70%)`; g.shadowBlur = 14; g.fillStyle = '#1a1030'; g.fill(m.p); g.shadowBlur = 0; }
        g.save(); g.clip(m.p); g.imageSmoothingEnabled = false; g.drawImage(the.cv, 0, 0); g.restore();
        g.lineWidth = v < 1 ? 1.6 : 0.8;
        g.strokeStyle = v < 1 ? '#ffffff' : 'rgba(255,255,255,.7)';
        g.stroke(m.p);
        g.restore();
        if (v >= 1 && !m.khop) {
          m.khop = true;
          no(dx, dy, 6, 70);
          if (m.tre % 3 === 0) { am.tieng('dap', m.tre / 3); rungMay(8); }
        }
      }
    }
    hat = hat.filter((q) => (q.song -= dt) > 0);
    for (const q of hat) { q.x += q.vx * dt; q.y += q.vy * dt; q.vx *= 0.95; q.vy = q.vy * 0.95 + 60 * dt; g.globalAlpha = kep(q.song * 2); g.fillStyle = q.mau; g.fillRect(q.x, q.y, q.to, q.to); }
    g.globalAlpha = 1;
  }

  const khung = (ms) => {
    if (!chay) return;
    const dt = Math.min(0.05, (ms - (truoc ?? ms)) / 1000);
    truoc = ms; now += dt; ve(dt);
    requestAnimationFrame(khung);
  };
  const go = () => {
    if (!chay) return;
    chay = false;
    removeEventListener('resize', co);
    box.remove();
  };
  nut.addEventListener('click', () => { go(); xong(); });
  addEventListener('resize', co);
  co();
  if (tinh) now = XONG_GHEP + 1;
  ve(0);
  requestAnimationFrame(khung);
  // để chạy thử từng bước khi cửa sổ đang ẩn
  box.thu = { buoc: (giay) => { for (let i = 0; i < giay * 30; i++) { now += 1 / 30; ve(1 / 30); } return sang; } };
  return go;
}
