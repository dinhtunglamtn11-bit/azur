// Đồng xu chọn người đi trước: hai mặt Mặt Trời / Mặt Trăng và cảnh tung (lộn trên dưới, rơi, nảy, lóe sáng).

// Mặt Trời đỏ son viền vàng, Mặt Trăng đen viền bạc: khác hẳn nhau cả khi xu đang lộn
const MAU = {
  troi: { vien: ['#fff6c8', '#b8860b', '#ffe27a'], nen: ['#ff8266', '#c81e16', '#f2483a'], net: '#ffd36a', bong: '#6a0c06', hinh: ['#fff8c8', '#ffdc6a', '#f0b830'], canh: ['#8a6408', '#e0ac2c'] },
  trang: { vien: ['#ffffff', '#9aa0ae', '#e4e7ee'], nen: ['#4a4a58', '#0e0e14', '#2a2a36'], net: '#c4c8d8', bong: '#000000', hinh: ['#ffffff', '#e8ebf4', '#b8bdcc'], canh: ['#8c92a0', '#c4c8d4'] },
};

function veMat(troi, co) {
  const p = troi ? MAU.troi : MAU.trang;
  const c = document.createElement('canvas'); c.width = c.height = co;
  const x = c.getContext('2d'); x.scale(co / 200, co / 200); x.translate(100, 100);
  const tron = (r, m) => { x.beginPath(); x.arc(0, 0, r, 0, 7); x.fillStyle = m; x.fill(); };
  const chuyen = (a, b, d) => { const l = x.createLinearGradient(-70, -80, 70, 80); l.addColorStop(0, a); l.addColorStop(.5, b); l.addColorStop(1, d); return l; };
  tron(99, chuyen(...p.vien));
  tron(88, chuyen(p.vien[1], p.vien[0], p.vien[1]));
  tron(84, chuyen(...p.nen));
  x.strokeStyle = p.net; x.lineWidth = 2; for (const r of [78, 60]) { x.beginPath(); x.arc(0, 0, r, 0, 7); x.stroke(); }
  // hoa văn quanh mép: chấm và hình thoi xen kẽ
  x.fillStyle = p.net;
  for (let i = 0; i < 24; i++) {
    x.save(); x.rotate(i * Math.PI / 12); x.beginPath();
    if (i % 2) x.arc(0, -69, 3, 0, 7);
    else { x.moveTo(0, -76); x.lineTo(4, -69); x.lineTo(0, -62); x.lineTo(-4, -69); }
    x.fill(); x.restore();
  }
  // hình chính khắc nổi: bóng tối lệch xuống, mặt sáng ở trên
  for (const [dx, m] of [[2.5, p.bong], [0, chuyen(...p.hinh)]]) {
    x.save(); x.translate(dx, dx); x.fillStyle = m;
    if (troi) {
      for (let i = 0; i < 12; i++) { x.save(); x.rotate(i * Math.PI / 6); x.beginPath(); x.moveTo(-6, -30); x.lineTo(0, i % 2 ? -46 : -55); x.lineTo(6, -30); x.fill(); x.restore(); }
      x.beginPath(); x.arc(0, 0, 28, 0, 7); x.fill();
    } else {
      x.beginPath(); x.arc(0, 0, 46, Math.PI * .29, Math.PI * 1.71); x.bezierCurveTo(-2, -26, -2, 26, 46 * Math.cos(Math.PI * .29), 46 * Math.sin(Math.PI * .29)); x.fill();
      for (const [a, b, r] of [[26, -10, 10], [33, 18, 6]]) { x.beginPath(); for (let i = 0; i < 10; i++) { const q = i * Math.PI / 5 - Math.PI / 2, rr = i % 2 ? r * .45 : r; x.lineTo(a + Math.cos(q) * rr, b + Math.sin(q) * rr); } x.fill(); }
    }
    x.restore();
  }
  if (troi) { x.strokeStyle = p.net; x.lineWidth = 3; x.beginPath(); x.arc(0, 0, 18, 0, 7); x.stroke(); }
  // vệt bóng
  x.beginPath(); x.arc(0, 0, 99, 0, 7); x.clip(); const s = x.createLinearGradient(-90, -90, 30, 30); s.addColorStop(0, '#ffffff88'); s.addColorStop(.55, '#ffffff00'); x.fillStyle = s; x.fillRect(-100, -100, 200, 200);
  return c;
}
const kho = {};
const mat = (ma) => (kho[ma] ??= veMat(ma === 'troi', 512));

// hình một mặt xu để đặt lên nút chọn
export function hinhXu(ma) {
  const c = document.createElement('canvas'); c.width = c.height = 128; c.getContext('2d').drawImage(mat(ma), 0, 0, 128, 128);
  return c;
}

const BAY = 1700, NAY = 320, LOE = 650;
export const XU_MS = BAY + NAY + 900;

// noi: chỗ gắn cảnh; he: hệ số thời gian (0.5 = nhanh gấp đôi); dung: không chuyển động; keu: phát tiếng
export function tungXu(noi, ra, { he = 1, dung = false, keu = () => {} } = {}) {
  const hop = document.createElement('div'); hop.className = 'dongxu';
  const c = document.createElement('canvas'), chu = document.createElement('b');
  chu.textContent = ra === 'troi' ? 'Mặt Trời!' : 'Mặt Trăng!';
  hop.append(c, chu); noi.append(hop);
  const W = innerWidth, H = innerHeight, d = devicePixelRatio || 1, g = c.getContext('2d');
  c.width = W * d; c.height = H * d; g.scale(d, d);
  const sao = Array.from({ length: 60 }, () => [Math.random() * W, Math.random() * H, .6 + Math.random() * 1.6, Math.random() * 6]);
  const R = Math.min(W, H) * .2, cx = W / 2, cy = H / 2, cao = Math.max(0, Math.min(cy - R * 1.25 - 4, H * .34));
  const nua = ra === 'troi' ? 12 : 13; // bắt đầu từ Mặt Trời, lật lẻ lần thì ra Mặt Trăng
  const t0 = performance.now();
  let daRoi = false, con = true;
  const vong = (r0, r1, mau) => { const q = g.createRadialGradient(cx, cy, r0, cx, cy, r1); q.addColorStop(0, `${mau}00`); q.addColorStop(.55, mau + '2a'); q.addColorStop(1, `${mau}00`); g.fillStyle = q; g.beginPath(); g.arc(cx, cy, r1, 0, 7); g.fill(); };
  function loe(n) { // n: 0 → 1 kể từ lúc xu đứng yên
    const tat = 1 - n;
    const q = g.createRadialGradient(cx, cy, R * .8, cx, cy, R * (1.4 + n * 1.6));
    q.addColorStop(0, `rgba(255,236,160,${.85 * tat})`); q.addColorStop(1, 'rgba(255,200,60,0)');
    g.fillStyle = q; g.beginPath(); g.arc(cx, cy, R * (1.4 + n * 1.6), 0, 7); g.fill();
    g.strokeStyle = `rgba(255,248,210,${tat})`; g.lineWidth = R * .16 * tat + 1; g.beginPath(); g.arc(cx, cy, R * (1.05 + 1.7 * (1 - tat * tat)), 0, 7); g.stroke();
    g.strokeStyle = `rgba(255,217,120,${.8 * tat})`; g.lineWidth = 2;
    for (let i = 0; i < 16; i++) { const a = i * Math.PI / 8, r = R * (1.15 + n * 1.5), dai = R * .5 * tat; g.beginPath(); g.moveTo(cx + Math.cos(a) * r, cy + Math.sin(a) * r); g.lineTo(cx + Math.cos(a) * (r + dai), cy + Math.sin(a) * (r + dai)); g.stroke(); }
  }
  function ve(t) {
    if (!con) return;
    const tg = dung ? BAY + NAY + LOE : (t - t0) / he;
    g.clearRect(0, 0, W, H);
    for (const [x, y, r, p] of sao) { g.globalAlpha = .3 + .6 * Math.abs(Math.sin(t / 900 + p)); g.fillStyle = '#fff'; g.fillRect(x, y, r, r); }
    g.globalAlpha = 1;
    vong(R * 1.1, R * 1.9, '#ffffff');
    const p = Math.min(1, Math.max(0, tg / BAY)), n = (tg - BAY) / NAY;
    let y = cy - 4 * p * (1 - p) * cao, to = 1 + .25 * Math.sin(p * Math.PI), goc = (p * (2 - p) * .35 + p * .65) * nua * Math.PI;
    let hien = Math.round(goc / Math.PI) % 2 ? 'trang' : 'troi';
    if (p >= 1) { goc = 0; hien = ra; y = n < 1 ? cy - Math.sin(n * Math.PI) * R * .28 : cy; }
    if (n >= 1) {
      if (!daRoi) { daRoi = true; keu(); }
      const l = (tg - BAY - NAY) / LOE;
      if (l < 1 && !dung) loe(l);
    }
    chu.style.visibility = n >= 1 ? 'visible' : 'hidden';
    const ep = Math.abs(Math.cos(goc)), day = Math.abs(Math.sin(goc)) * R * .14, r = R * to;
    g.save(); g.translate(cx, y);
    // bề dày: vài lớp viền (vàng hoặc bạc theo mặt) lệch nhau khi xu nghiêng
    for (let i = 6; i >= 1; i--) { g.fillStyle = MAU[hien].canh[i % 2 ? 0 : 1]; g.beginPath(); g.ellipse(0, day * (i / 6 - .5), r, Math.max(.5, r * ep), 0, 0, 7); g.fill(); }
    g.translate(0, -day * .5); g.scale(1, Math.max(.02, ep)); g.drawImage(mat(hien), -r, -r, r * 2, r * 2);
    g.restore();
    requestAnimationFrame(ve);
  }
  ve(t0);
  setTimeout(() => { con = false; hop.remove(); }, XU_MS * he);
}
