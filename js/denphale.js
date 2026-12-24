// Đền pha lê: nền mở thư quý (Gem). veDen vẽ phần đứng yên, veDenDong vẽ sao, vòng sáng, pha lê mỗi khung.
const hop = (g, c, x, y, w = 1, h = 1) => { g.fillStyle = c; g.fillRect(Math.round(x), Math.round(y), w, h); };
const thoi = (g, c, x, y, r) => { for (let j = -r; j <= r; j++) hop(g, c, x - (r - Math.abs(j)), y + j, (r - Math.abs(j)) * 2 + 1, 1); };
const sang = (g, x, y, r, mau) => { const s = g.createRadialGradient(x, y, 1, x, y, r); s.addColorStop(0, mau); s.addColorStop(1, `${mau.slice(0, 7)}00`); g.fillStyle = s; g.fillRect(x - r, y - r, r * 2, r * 2); };

export function veDen(g, W, H) {
  const s = g.createLinearGradient(0, 0, 0, H);
  ['#0a0824', '#2a1660', '#12093a'].forEach((c, i) => s.addColorStop(i / 2, c));
  g.fillStyle = s; g.fillRect(0, 0, W, H);
  sang(g, W / 2, H * 0.48, Math.min(W, H) * 0.8, '#6a7aff44');
  g.fillStyle = '#1c1350'; g.beginPath(); g.moveTo(0, H); g.lineTo(W * 0.21, H - 52); g.lineTo(W * 0.79, H - 52); g.lineTo(W, H); g.fill();
  for (const x of [7, W - 7]) {
    hop(g, '#4a3a90', x - 6, 36, 13, H - 74); hop(g, '#6a58c0', x - 6, 36, 4, H - 74);
    hop(g, '#9fdcff', x - 9, 30, 19, 6); hop(g, '#9fdcff', x - 9, H - 40, 19, 6);
  }
}

export function veDenDong(g, W, H, t) {
  for (let i = 0; i < 46; i++) hop(g, Math.sin(t * 2 + i) > 0.3 ? '#fff' : '#7d8ad0', (i * 73) % W, (i * 41) % (H * 0.68));
  g.strokeStyle = '#9fdcffaa'; g.lineWidth = 2;
  for (const [r, q] of [[62, 0.5], [48, -0.8], [32, 1.1]]) { g.beginPath(); g.ellipse(W / 2, H - 30, r, r * 0.28, 0, t * q, t * q + 4.6); g.stroke(); }
  [[24, 30], [W - 24, 26], [W / 2, 20], [26, H - 30], [W - 26, H - 28]].forEach(([x, y], i) => {
    const n = y + Math.sin(t * 1.5 + i) * 4;
    sang(g, x, n, 16, i % 2 ? '#d58aff88' : '#63c8ff88');
    thoi(g, i % 2 ? '#d58aff' : '#63c8ff', x, n, 7); thoi(g, '#fff', x - 2, n - 2, 2);
  });
  // bụi sáng bay lên
  for (let i = 0; i < 36; i++) {
    const p = (t * (0.06 + (i % 4) * 0.02) + i * 0.137) % 1;
    const to = i % 5 ? 1 : 2;
    g.globalAlpha = Math.sin(p * Math.PI);
    hop(g, '#cdf3ff', (i * 53) % W + Math.sin(t + i) * 4, H - p * H * 0.8, to, to);
  }
  g.globalAlpha = 1;
}

// ----- hiệu ứng lúc mở thư quý -----
// mỗi lần ấn thêm một tia sáng từ pha lê chiếu vào lá thư
export function veTia(g, W, H, cx, cy, n, t) {
  const nguon = [[24, 30], [W - 24, 26], [W / 2, 20], [26, H - 30], [W - 26, H - 28], [7, cy], [W - 7, cy], [7, cy - 70], [W - 7, cy + 70]];
  g.save(); g.globalCompositeOperation = 'lighter'; g.lineCap = 'round';
  nguon.slice(0, n).forEach(([x, y], i) => {
    const mau = i % 2 ? '#d58aff' : '#63c8ff';
    const tho = 0.75 + 0.25 * Math.sin(t * 9 + i * 2);
    for (const [rong, dam, c] of [[9, 0.18, mau], [4, 0.4, mau], [1.5, 0.9, '#fff']]) { g.strokeStyle = c; g.globalAlpha = dam * tho; g.lineWidth = rong; g.beginPath(); g.moveTo(x, y); g.lineTo(cx, cy); g.stroke(); }
    g.globalAlpha = 1;
    sang(g, x, y, 14, `${mau}cc`);
  });
  g.restore();
}
// vòng dưới sàn dựng thành cột sáng; manh 0..1
export function veCot(g, W, H, t, manh) {
  if (manh <= 0) return;
  g.save(); g.globalCompositeOperation = 'lighter';
  const rong = 56 * manh;
  const s = g.createLinearGradient(W / 2 - rong, 0, W / 2 + rong, 0);
  s.addColorStop(0, '#63c8ff00'); s.addColorStop(0.5, '#a8b8ff66'); s.addColorStop(1, '#63c8ff00');
  g.fillStyle = s; g.fillRect(W / 2 - rong, 0, rong * 2, H - 24);
  g.lineWidth = 2;
  for (let i = 0; i < 6; i++) {
    const p = (t * 0.45 + i / 6) % 1;
    g.strokeStyle = i % 2 ? '#d58aff' : '#9fdcff';
    g.globalAlpha = (1 - p) * manh;
    g.beginPath(); g.ellipse(W / 2, H - 30 - p * H * 0.8, 62 - p * 24, (62 - p * 24) * 0.26, 0, 0, Math.PI * 2); g.stroke();
  }
  g.restore();
}
// pha lê xoay quanh thẻ: gọi một lần trước thẻ (truoc = false) và một lần sau thẻ
export function vePhaLeQuay(g, cx, cy, rx, t, truoc) {
  for (let i = 0; i < 6; i++) {
    const a = t * 1.1 + (i * Math.PI) / 3;
    const s = Math.sin(a);
    if ((s >= 0) !== truoc) continue;
    const x = cx + Math.cos(a) * rx;
    const y = cy + s * rx * 0.32;
    const mau = i % 2 ? '#d58aff' : '#63c8ff';
    sang(g, x, y, 13, `${mau}99`);
    const r = Math.round(5 + s * 2);
    thoi(g, mau, Math.round(x), Math.round(y), r); thoi(g, '#fff', Math.round(x) - 1, Math.round(y) - 2, Math.max(1, r - 4));
  }
}
