// Khung quay "cổng hư không": vòng phép ở giữa, 4 lá thư (2 thường, 2 quý) xoay quanh, ra sau thì nấp sau vòng.
import { still } from './mothu.js';

export function khungQuay(cv) {
  const g = cv.getContext('2d');
  const W = cv.width;
  const H = cv.height;
  const o = (c, x, y, w = 1, h = 1) => { g.fillStyle = c; g.fillRect(Math.round(x), Math.round(y), w, h); };
  const tron = (c, x, y, r, ry = r) => { for (let j = -ry; j <= ry; j++) { const w = Math.round(r * Math.sqrt(1 - (j / (ry + .5)) ** 2)); o(c, x - w, y + j, w * 2 + 1, 1); } };
  const thoi = (c, x, y, r) => { for (let j = -r; j <= r; j++) o(c, x - (r - Math.abs(j)), y + j, (r - Math.abs(j)) * 2 + 1, 1); };
  const da = (c, ...d) => { g.fillStyle = c; g.beginPath(); g.moveTo(...d[0]); d.slice(1).forEach((p) => g.lineTo(...p)); g.fill(); };
  const nen = (...m) => { const s = g.createLinearGradient(0, 0, 0, H); m.forEach((c, i) => s.addColorStop(i / (m.length - 1), c)); g.fillStyle = s; g.fillRect(0, 0, W, H); };
  const sang = (x, y, r, mau) => { const s = g.createRadialGradient(x, y, 1, x, y, r); s.addColorStop(0, mau); s.addColorStop(1, mau.slice(0, 7) + '00'); g.fillStyle = s; g.fillRect(x - r, y - r, r * 2, r * 2); };
  const suong = (t, y, c, n = 7) => { for (let i = 0; i < n; i++) { const x = ((i * 47 + t * (6 + i % 3 * 4)) % (W + 80)) - 40; sang(x, y + Math.sin(t + i) * 4 + (i % 3) * 5, 30, c); } };
  const bui = (t, n, c, cao) => { for (let i = 0; i < n; i++) { const p = (t * (.06 + i % 4 * .02) + i * .137) % 1; g.globalAlpha = Math.sin(p * Math.PI); o(c, (i * 53) % W + Math.sin(t + i) * 4, cao - p * cao * .8, i % 5 ? 1 : 2, i % 5 ? 1 : 2); } g.globalAlpha = 1; };
  const MAU = {
    coin: { vien: '#7a5a34', than: '#f1dcae', duoi: '#e6cc98', ben: '#dcc08a', nap: '#fae8c0' },
    gem: { vien: '#e6f4ff', than: '#2c3a86', duoi: '#24306e', ben: '#1d2860', nap: '#3d51ad' },
  };
  function thu(loai, x, y, k = 1, goc = 0) {
    const m = MAU[loai];
    g.save(); g.translate(x, y); g.rotate(goc); g.scale(k, k);
    o('#0007', -20, -12, 46, 32); o(m.vien, -23, -16, 46, 32); o(m.than, -22, -15, 44, 30);
    da(m.duoi, [-22, 15], [0, -1], [22, 15]); da(m.ben, [-22, -15], [0, 3], [-22, 15]); da(m.ben, [22, -15], [0, 3], [22, 15]);
    da(m.nap, [-22, -15], [0, 4], [22, -15]);
    if (loai === 'coin') { tron('#8e1f24', 0, 3, 6); tron('#c0343a', 0, 2, 5); o('#e86a62', -3, 0, 3, 3); }
    else { thoi('#f2cd6e', 0, 3, 8); thoi('#63c8ff', 0, 3, 6); thoi('#cdf3ff', -1, 2, 3); }
    g.restore();
  }
  function ru(x, y, k, c) { const d = [[1, 0, 1, 7], [0, 1, 5, 1], [4, 1, 1, 4], [0, 4, 3, 1], [2, 6, 3, 1]]; d.forEach(([a, b, w, h], i) => { if ((i + k) % 4) o(c, x + a - 2, y + b - 3, w, h); }); }
  function cong(t) {
    const cx = W / 2, cy = H / 2;
    nen('#05020f', '#170a33', '#090418');
    for (let i = 0; i < 50; i++) o(Math.sin(t * 2 + i) > .5 ? '#cbb6ff' : '#4a3a78', (i * 73) % W, (i * 41) % H);
    sang(cx, cy, 96, '#7a2ad0aa');
    for (let k = 0; k < 4; k++) for (let i = 0; i < 46; i++) { const r = 30 + i * 1.3, a = k * Math.PI / 2 + i * .15 - t * .9; g.globalAlpha = .8 - i / 60; o(k % 2 ? '#63ffd8' : '#c77bff', cx + Math.cos(a) * r, cy + Math.sin(a) * r * .85, i < 20 ? 3 : 2, 2); }
    g.globalAlpha = 1;
    // 4 lá thư: nửa sau vẽ trước vòng phép nên nấp sau nó, nửa trước vẽ đè lên
    const la = Array.from({ length: 4 }, (_, i) => ({ i, a: t * .55 + i * Math.PI / 2 })).sort((p, q) => Math.sin(p.a) - Math.sin(q.a));
    const veLa = (truoc) => la.filter(({ a }) => (Math.sin(a) >= 0) === truoc).forEach(({ i, a }) => {
        const s = Math.sin(a), x = cx + Math.cos(a) * 62, y = cy + s * 34, loai = i % 2 ? 'gem' : 'coin';
        sang(x, y, 27, loai === 'gem' ? '#63c8ff77' : '#ffc86b66');
        thu(loai, x, y + Math.sin(t * 2 + i) * 2, .75 + s * .2, Math.cos(a) * .2);
    });
    veLa(false);
    // vòng phép
    g.globalAlpha = .96; tron('#1c0b3a', cx, cy, 41); g.globalAlpha = 1;
    const loe = .5 + .5 * Math.sin(t * 1.6);
    sang(cx, cy, 52, loe > .5 ? '#d9b8ffaa' : '#b98cff88');
    const vong = (r, buoc, to, c, q) => { for (let a = 0; a < 6.283; a += buoc / r) o(c, cx + Math.cos(a + q) * r - 1, cy + Math.sin(a + q) * r - 1, to, to); };
    vong(40, 1.5, 2, '#ffd86b', 0); vong(35, 5, 2, '#ffd86b', t * .5); vong(29, 1.2, 1, '#ffe9a8', 0); vong(15, 1.2, 1, '#c8fff0', 0);
    g.lineWidth = 1;
    for (const [q, c] of [[t * .35, '#ffe9a8'], [-t * .35, '#8affe0']]) for (let k = 0; k < 2; k++) {
      g.strokeStyle = c; g.beginPath();
      for (let i = 0; i <= 4; i++) { const a = q + k * Math.PI / 4 + i * Math.PI / 2; g[i ? 'lineTo' : 'moveTo'](cx + Math.cos(a) * 28, cy + Math.sin(a) * 28); }
      g.stroke();
    }
    for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4 - t * .5; ru(cx + Math.cos(a) * 22, cy + Math.sin(a) * 22, i, '#fff1b0'); }
    sang(cx, cy, 14 + loe * 6, '#ffffffee'); thoi('#fff', cx, cy, 3 + Math.round(loe * 2));
    veLa(true);
    suong(t, H - 8, '#7a4ad044'); bui(t, 34, '#d9c4ff', H);
  }
  const ve = (t) => { g.imageSmoothingEnabled = false; cong(t); };
  ve(1);
  if (still()) return;
  let daGan = false;
  const khung = (ms) => {
    // rời màn thì thôi vẽ
    if (cv.isConnected) { daGan = true; ve(ms / 1000); } else if (daGan) return;
    requestAnimationFrame(khung);
  };
  requestAnimationFrame(khung);
}
