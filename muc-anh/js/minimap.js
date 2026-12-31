// Mini map của màn đang đi, góc phải trên. Phòng đã vào hiện rõ, phòng kề hiện mờ, phòng chưa tới gần thì ẩn.
// Chạm vào để phóng to giữa màn hình, chạm lần nữa để thu lại.
(() => {
'use strict';
const IK = window.IK;
let to = false, khung = null, duoi = 0; // khung: vùng bấm (đơn vị hình của game); duoi: chỗ trống ngay dưới map nhỏ

const tren = () => { // đặt ngay dưới nút tạm dừng
  const cv = document.querySelector('#man'), nut = document.querySelector('[data-nut="dung"]');
  if (!cv || !nut) return 26;
  const r = cv.getBoundingClientRect(), b = nut.getBoundingClientRect();
  if (!r.height || !b.height) return 26;
  return Math.max(6, Math.min(60, (b.bottom - r.top) / r.height * IK.H + 3));
};

IK.veMiniMap = (g, G) => {
  const M = G.M, P = G.P, r = G.run;
  if (!M || !P || !r || !M.phong.length) { khung = null; return; }
  const dau = M.phong[0].loai === 'trum';
  const oDay = M.phong.find((p) => P.x >= p.x0 && P.x < p.x1 && P.y - 8 >= p.y0 && P.y - 8 < p.y1);
  if (oDay) oDay.thay = true;
  // kích thước một phòng trên map nhỏ
  const rongP = dau ? M.rong : 320, caoP = dau ? M.cao : 192;
  const soCot = Math.round(M.rong / rongP), soTang = Math.round(M.cao / caoP);
  const cw = to ? Math.min(46, 260 / soCot, (150 / soTang) * 1.6) : dau ? 56 : Math.min(13, 70 / soCot);
  const ch = cw * (dau ? M.cao / M.rong : 0.62);
  const w = cw * soCot, h = ch * soTang;
  const x0 = to ? (IK.W - w) / 2 : IK.W - w - 7, y0 = to ? (IK.H - h) / 2 : Math.max(tren(), 47); // dưới tên ải và số nguyền hồn
  khung = { x: x0 - 4, y: y0 - 4, w: w + 8, h: h + 8 };
  duoi = to ? 0 : y0 + h + 14;
  const X = (x) => x0 + (x / rongP) * cw, Y = (y) => y0 + (y / caoP) * ch;

  g.globalAlpha = to ? 0.92 : 0.72;
  g.fillStyle = '#05030c'; g.fillRect(khung.x, khung.y, khung.w, khung.h);
  g.strokeStyle = '#8a70f0'; g.lineWidth = 0.7; g.strokeRect(khung.x, khung.y, khung.w, khung.h);
  g.globalAlpha = 1;

  const ke = (p) => M.phong.some((q) => q.thay && ((q.t === p.t && ((q.c === p.c - 1 && p.cua.L) || (q.c === p.c + 1 && p.cua.R))) || (q.c === p.c && ((q.t === p.t - 1 && p.cua.U) || (q.t === p.t + 1 && p.cua.D)))));
  const thay = (x, y) => M.phong.find((p) => x >= p.x0 && x <= p.x1 && y > p.y0 && y <= p.y1)?.thay;
  const vien = Math.max(0.6, cw * 0.09);
  for (const p of M.phong) {
    if (!p.thay && !ke(p)) continue;
    const x = X(p.x0), y = Y(p.y0), dang = p === oDay;
    g.fillStyle = dang ? '#6a58c8' : p.thay ? '#3c3478' : '#1c1838';
    g.fillRect(x + vien, y + vien, cw - 2 * vien, ch - 2 * vien);
    // lối nối sang phải và xuống dưới
    g.fillStyle = p.thay ? '#3c3478' : '#1c1838';
    if (p.cua.R) g.fillRect(x + cw - vien, y + ch * 0.55, vien * 2, ch * 0.2);
    if (p.cua.D) g.fillRect(x + cw * 0.42, y + ch - vien, cw * 0.16, vien * 2);
  }
  const cham = (x, y, mau, c) => { g.fillStyle = '#05030c'; g.fillRect(x - c / 2 - 0.6, y - c / 2 - 0.6, c + 1.2, c + 1.2); g.fillStyle = mau; g.fillRect(x - c / 2, y - c / 2, c, c); };
  const c = to ? 5 : 2.6;
  for (const k of M.khe) if (thay(k.x0, k.san) || thay(k.x1, k.san)) cham(X((k.x0 + k.x1) / 2), Y(k.san - 8), '#c8c0ff', c * 0.6); // khe lăn
  for (const ru of r.ruong || []) if (!ru.mo && thay(ru.x, ru.y)) cham(X(ru.x), Y(ru.y - 8), '#ffd877', c);
  if (M.cong && (dau || thay(M.cong.x, M.cong.y) || M.phong.some((p) => p.loai === 'cuoi' && ke(p)))) cham(X(M.cong.x), Y(M.cong.y - 10), M.cong.khoa ? '#ff8a8a' : '#6aff9a', c + 0.6);
  if (G.boss && G.boss.hp > 0) cham(X(G.boss.x), Y(G.boss.y - 16), '#ff4a5a', c + 1.4);
  if (Math.sin(G.t * 7) > -0.5) cham(X(P.x), Y(P.y - 14), '#ffffff', c);
  if (to) {
    IK.chuVien(g, 'Trắng: bạn · Xanh: cổng ra · Vàng: rương · Tím: khe lăn', IK.W / 2, khung.y + khung.h + 9, 6, '#c8c0ff');
    IK.chuVien(g, 'Chạm vào bản đồ để đóng', IK.W / 2, khung.y - 4, 6, '#ffffff');
  }
};

// chạm hoặc bấm phím M để phóng to, thu lại
addEventListener('pointerdown', (e) => {
  const cv = document.querySelector('#man');
  if (!khung || !cv || IK.UI?.dangMo || !document.body.classList.contains('trongTran') || e.target.closest?.('[data-nut],button,#can')) return;
  const r = cv.getBoundingClientRect();
  const x = (e.clientX - r.left) / r.width * IK.W, y = (e.clientY - r.top) / r.height * IK.H;
  if (x < khung.x - 6 || x > khung.x + khung.w + 6 || y < khung.y - 6 || y > khung.y + khung.h + 6) return;
  to = !to; e.preventDefault(); e.stopPropagation();
}, true);
addEventListener('keydown', (e) => { if (e.code === 'KeyB' && !IK.UI?.dangMo) to = !to; });
IK.miniMap = { dong: () => { to = false; }, get to() { return to; }, get khung() { return khung; }, get duoi() { return duoi; } };
})();
