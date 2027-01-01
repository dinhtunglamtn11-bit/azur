// Đồ bày trí mua được trong Thư Phòng: cùng vị trí cũ, thêm chi tiết.
(() => {
'use strict';
const IK = window.IK, G = IK.G, T = IK.Them;
const VIEN = '#0b0816', VANG = '#e8b450';
const o = (g, c, x, y, w, h) => { g.fillStyle = c; g.fillRect(x, y, w, h); };
const bau = (g, c, x, y, rx, ry, a = 0) => { g.fillStyle = c; g.beginPath(); g.ellipse(x, y, rx, ry, a, 0, 7); g.fill(); };
const tron = (g, c, x, y, r) => bau(g, c, x, y, r, r);
const tg = (g, c, pts) => { g.fillStyle = c; g.beginPath(); pts.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.closePath(); g.fill(); };
const net = (g, c, w, pts) => { g.strokeStyle = c; g.lineWidth = w; g.lineCap = g.lineJoin = 'round'; g.beginPath(); pts.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.stroke(); };
const vong = (g, c, w, x, y, rx, ry = rx, a0 = 0, a1 = 7) => { g.strokeStyle = c; g.lineWidth = w; g.beginPath(); g.ellipse(x, y, rx, ry, 0, a0, a1); g.stroke(); };
const hop = (g, c, x, y, w, h) => { o(g, VIEN, x - 1, y - 1, w + 2, h + 2); o(g, c, x, y, w, h); o(g, IK.pha(c, '#ffffff', 0.22), x, y, w, Math.min(1, h)); };
const hinh = (g, c, ve) => { g.fillStyle = c; g.beginPath(); ve(); g.fill(); };

Object.assign(T.VE_DO, {
  den(g, y) {
    for (const x of [190, 420]) {
      net(g, VIEN, 1, [[x, y - 160], [x, y - 114]]); IK.quang(g, x, y - 100, 46, '255,125,55', 0.6);
      bau(g, VIEN, x, y - 100, 11, 13); bau(g, '#d8453a', x, y - 100, 10, 12); bau(g, '#ff8a4a', x, y - 100, 5, 9);
      for (const r of [4, 8]) vong(g, '#8a2420', 0.6, x, y - 100, r, 12);
      hop(g, VANG, x - 6, y - 114, 12, 3); hop(g, VANG, x - 6, y - 89, 12, 3); IK.chuVien(g, '福', x, y - 97, 8, '#ffd877');
      for (const a of [-2, 0, 2]) net(g, '#d8354a', 0.8, [[x + a, y - 86], [x + a * 1.6 + Math.sin(G.t * 2 + x) * 1.5, y - 76]]);
      tron(g, VANG, x, y - 85, 1.6);
    }
  },
  sen(g, y) {
    const x = 160;
    bau(g, 'rgba(0,0,0,.35)', x, y, 12, 2);
    const binh = (c, k) => hinh(g, c, () => { g.moveTo(x - 6 - k, y - 1 + k); g.bezierCurveTo(x - 15 - k, y - 8, x - 7 - k, y - 15, x - 3 - k, y - 20 - k); g.lineTo(x + 3 + k, y - 20 - k); g.bezierCurveTo(x + 7 + k, y - 15, x + 15 + k, y - 8, x + 6 + k, y - 1 + k); });
    binh(VIEN, 1); binh('#2a6a8a', 0);
    vong(g, '#a8d8e8', 0.8, x, y - 9, 8, 4, 0.2, 2.9); net(g, '#ffffff', 0.8, [[x - 8, y - 10], [x - 5, y - 15]]); hop(g, '#c8983c', x - 4.5, y - 22, 9, 2);
    for (const [dx, h] of [[-9, 34], [2, 45], [10, 30]]) {
      net(g, '#4a8a4c', 1.2, [[x, y - 22], [x + dx * 0.5, y - h * 0.8], [x + dx, y - h]]);
      const cy = y - h - 2;
      for (const [a, c] of [[-1.1, '#e8709a'], [1.1, '#e8709a'], [-0.55, '#ff9ac0'], [0.55, '#ff9ac0'], [0, '#ffc8dc']]) bau(g, c, x + dx + Math.sin(a) * 4, cy - Math.cos(a) * 3, 2, 4.8, a);
      tron(g, '#ffd877', x + dx, cy, 1.4);
    }
    bau(g, '#3a8a50', x - 13, y - 25, 8, 3.2, -0.4); net(g, '#a8d8a0', 0.5, [[x - 19, y - 23], [x - 7, y - 28]]);
  },
  chieu(g, y) {
    const x = 300;
    hop(g, '#c8a860', x - 44, y - 3, 88, 3);
    for (let i = -42; i < 42; i += 6) o(g, '#a8884a', x + i, y - 3, 0.6, 3);
    for (const d of [-44, 38]) hop(g, '#a8382c', x + d, y - 3, 6, 3);
    for (let i = -28; i <= 28; i += 14) { tg(g, '#a8382c', [[x + i - 4, y - 1.5], [x + i, y - 3], [x + i + 4, y - 1.5], [x + i, y]]); tron(g, '#3a6a8a', x + i, y - 1.5, 0.9); }
  },
  trong(g, y) {
    const x = 125;
    bau(g, 'rgba(0,0,0,.35)', x, y, 22, 2.5); hop(g, '#4a2c1c', x - 17, y - 6, 34, 5);
    const than = (c, k) => hinh(g, c, () => { g.moveTo(x - 15 - k, y - 7); g.quadraticCurveTo(x - 8 - k, y - 18, x - 17.5 - k, y - 30 - k); g.lineTo(x + 17.5 + k, y - 30 - k); g.quadraticCurveTo(x + 8 + k, y - 18, x + 15 + k, y - 7); });
    than(VIEN, 1.2); than('#8a6a28', 0);
    for (const a of [-26, -20, -11]) o(g, '#c8a040', x - 11, y + a, 22, 1.2);
    for (let i = -9; i <= 9; i += 4) net(g, '#5a4010', 0.6, [[x + i, y - 25], [x + i + 2, y - 21]]);
    net(g, '#e8c870', 1, [[x - 12, y - 28], [x - 9, y - 19]]);
    bau(g, VIEN, x, y - 31, 19.5, 5.2); bau(g, '#c8a040', x, y - 31, 18.5, 4.4);
    for (const r of [4, 9, 14]) vong(g, '#6a4a14', 0.6, x, y - 31, r, r * 0.23);
    tron(g, '#fff0b0', x, y - 31, 1.6);
  },
  meo(g, y) {
    const x = 352, q = Math.sin(G.t * 2) * 3;
    bau(g, 'rgba(0,0,0,.35)', x, y, 16, 2);
    const duoi = [[x + 8, y - 5], [x + 15 + q, y - 9], [x + 13 + q, y - 19]];
    net(g, VIEN, 4.4, duoi); net(g, '#d8984c', 2.8, duoi);
    bau(g, VIEN, x, y - 7, 11, 7.5); bau(g, '#d8984c', x, y - 7, 10, 6.5);
    for (const a of [-2, 2, 6]) net(g, '#8a5020', 1.2, [[x + a, y - 13], [x + a + 1, y - 9]]);
    bau(g, '#f4dcb0', x - 4, y - 4, 4, 3);
    for (const d of [-12, -3]) tg(g, VIEN, [[x + d - 3, y - 15], [x + d, y - 23], [x + d + 3, y - 15]]);
    tron(g, VIEN, x - 7.5, y - 13, 6.5); tron(g, '#d8984c', x - 7.5, y - 13, 5.6);
    for (const d of [-11.5, -3.5]) tg(g, '#e89898', [[x + d - 1.2, y - 17], [x + d, y - 20.5], [x + d + 1.2, y - 17]]);
    for (const d of [-10, -5]) vong(g, VIEN, 0.7, x + d, y - 13.5, 1.6, 1.4, 0.3, 2.8);
    o(g, '#e86878', x - 8.2, y - 11.5, 1.4, 1);
    for (const s of [-1, 1]) for (const k of [0, 1.6]) net(g, '#f4e8d0', 0.4, [[x - 7.5 + s * 2, y - 10.5 + k], [x - 7.5 + s * 9, y - 11.5 + k * 2]]);
    o(g, '#d8354a', x - 10, y - 8.5, 6, 1.4); tron(g, VANG, x - 7, y - 7, 1.4);
  },
});
})();
