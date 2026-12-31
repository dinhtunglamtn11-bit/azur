// Phong cách riêng của 50 vũ khí: bộ đòn, dáng người, vùng trúng, cách di chuyển, nét vẽ và màu đều khác nhau.
// Vùng trúng tính theo hướng mặt (x ra trước, y âm là lên, gốc ở ngang tay).
(() => {
'use strict';
const IK = window.IK, G = IK.G, PI = Math.PI;
const tron = (a, b, k) => a + (b - a) * k;
const kep = (v, a, b) => Math.max(a, Math.min(b, v));

// ---------- vùng trúng ----------
const Q = (r, a0, a1, o) => ({ k: 'q', r, a0, a1, x: 0, y: 0, ...o });   // hình quạt
const T = (x0, x1, y, h, o) => ({ k: 't', x0, x1, y, h, ...o });          // dải thẳng
const O = (x, y, r, o) => ({ k: 'o', x, y, r, ...o });                    // hình tròn

// ---------- nét vẽ (gốc toạ độ ở ngang tay, mặt hướng phải) ----------
const net = (g, pts, col, w) => { g.strokeStyle = col; g.lineWidth = w; g.lineCap = 'round'; g.lineJoin = 'round'; g.beginPath(); pts.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.stroke(); };
const da = (g, pts, col) => { g.fillStyle = col; g.beginPath(); pts.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.fill(); };
const elip = (g, x, y, rx, ry, col, goc = 0) => { g.fillStyle = col; g.beginPath(); g.ellipse(x, y, Math.max(0.1, rx), Math.max(0.1, ry), goc, 0, 7); g.fill(); };
const vanh = (g, x, y, rx, ry, col, w, a0 = 0, a1 = 7) => { g.strokeStyle = col; g.lineWidth = w; g.beginPath(); g.ellipse(x, y, Math.max(0.1, rx), Math.max(0.1, ry), 0, a0, a1); g.stroke(); };
const diemCung = (r, a, x = 0, y = 0, det = 0.85) => [x + Math.cos(a) * r, y + Math.sin(a) * r * det];
// lưỡi liềm: dày ở đầu, nhọn ở đuôi
const liem = (g, r, a0, a1, day, col, x = 0, y = 0, det = 0.85) => {
  const pts = [];
  for (let i = 0; i <= 14; i++) pts.push(diemCung(r, a0 + (a1 - a0) * i / 14, x, y, det));
  for (let i = 14; i >= 0; i--) pts.push(diemCung(r - day * Math.sin(i / 14 * PI * 0.75), a0 + (a1 - a0) * i / 14, x, y, det));
  da(g, pts, col);
};
const sao = (g, x, y, r, col, goc = 0, n = 4) => { const p = []; for (let i = 0; i < n * 2; i++) { const a = goc + i * PI / n, d = i % 2 ? r * 0.3 : r; p.push([x + Math.cos(a) * d, y + Math.sin(a) * d]); } da(g, p, col); };
const la = (g, x, y, goc, l, col) => { const c = Math.cos(goc), s = Math.sin(goc); da(g, [[x + c * l, y + s * l], [x - s * l * 0.3, y + c * l * 0.3], [x - c * l, y - s * l], [x + s * l * 0.3, y - c * l * 0.3]], col); };
const zic = (g, x0, y0, x1, y1, col, w, n = 6, bien = 4) => { const p = [[x0, y0]]; for (let i = 1; i < n; i++) p.push([tron(x0, x1, i / n) + Math.sin(i * 9 + G.t * 40) * bien, tron(y0, y1, i / n) + Math.cos(i * 7 + G.t * 33) * bien]); p.push([x1, y1]); net(g, p, col, w); };

// ---------- thứ bay ra, rơi xuống, chạy dưới đất ----------
const sau = (t, het) => IK.vfx({ dur: t + 0.001, ve() {}, het });
const trung = (m, d, he, dir, o) => IK.Player.trung(m, { sat: d.sat * he, ket: d.ket, dir, khong: d.khong, laDan: true, ...o });
const vungNo = (d, x, y, r, he, o, da_) => {
  for (const m of IK.trongVung(x, y, r)) { if (da_?.has(m)) continue; da_?.add(m); trung(m, d, he, Math.sign(m.x - x) || G.P.dir, o); }
  for (const q of G.vat) if (q.hp > 0 && Math.abs(q.x - x) < r && Math.abs(q.y - y) < r) q.pha(q, d.sat * he, G.P.dir);
  IK.chemDan(x - r, y - r, x + r, y + r);
};
// đạn riêng: goc theo hướng mặt, hinh(g, v) vẽ quanh (0,0) quay theo hướng bay
function ban(P, d, o) {
  const dir = P.dir, goc = o.goc || 0, v = o.v ?? 360;
  const dan = IK.banNguoi({ x: P.x + dir * (o.x ?? 14), y: P.y - 19 + (o.y ?? 0), vx: Math.cos(goc) * v * dir, vy: Math.sin(goc) * v, g: o.g, t: o.t ?? 0.55, r: o.r ?? 6, xuyen: o.xuyen ?? 1, nay: o.nay, xuyenTuong: o.tuong, duoi: o.duoi, ve: o.ve, kieu: 'rieng', sat: d.sat * (o.he ?? 1), src: 'don', ket: d.ket,
    khiTrung: (m, s) => { trung(m, { ...d, sat: s.sat }, 1, Math.sign(s.vx) || dir, o.trung); o.sauTrung?.(m, s); },
    khiHet: o.no || o.het ? (s) => { if (s.daHet) return; s.daHet = true; if (o.no) { vungNo(d, s.x, s.y, o.no.r, o.no.he); IK.vong(s.x, s.y, o.no.mau, o.no.r, 3, 0.22); IK.hat('manh', s.x, s.y, o.no.mau, 10, 90, 0.35); } o.het?.(s); } : undefined,
    buoc: o.buoc, veRieng: o.hinh });
  return dan;
}
// vật rơi từ trên xuống điểm cách người dx
function roi(P, d, dx, o) {
  const x = P.x + P.dir * dx, y = IK.sanDuoi(x, P.y - 24) ?? P.y, t = o.tre ?? 0.2;
  IK.vfx({ dur: t, ve(g, a) { const k = a.t / a.dur; g.save(); g.translate(x, y - (1 - k * k) * (o.cao ?? 80)); o.hinh(g, k); g.restore(); }, het() {
    vungNo(d, x, y - 10, o.r ?? 26, o.he ?? 1, o.trung, o.chung);
    if (o.sau) IK.vfx({ dur: 0.35, ve(g, a) { g.save(); g.translate(x, y); g.globalAlpha = 1 - a.t / a.dur; o.sau(g, a.t / a.dur); g.restore(); g.globalAlpha = 1; } });
    if (o.rung) IK.rungMan(o.rung);
  } });
}
// đợt sóng chạy dọc mặt đất: n nhịp, mỗi quái chỉ trúng một lần
function chay(P, d, o) {
  const x0 = P.x, y0 = P.y, dir = o.dir ?? P.dir, da_ = new Set();
  for (let i = 0; i < o.n; i++) sau((o.tre ?? 0) + i * (o.nhip ?? 0.06), () => {
    const x = x0 + dir * ((o.x0 ?? 30) + i * o.gap), y = IK.sanDuoi(x, y0 - 20);
    if (y === null) return;
    vungNo(d, x, y - (o.cao ?? 14), o.r ?? 18, o.he ?? 0.7, o.trung, da_);
    IK.vfx({ dur: o.song ?? 0.3, ve(g, a) { const k = a.t / a.dur; g.save(); g.translate(x, y); g.scale(dir, 1); g.globalAlpha = 1 - k * k; o.hinh(g, k, i); g.restore(); g.globalAlpha = 1; } });
  });
}
// lặp lại một nhát sau lưng thời gian (bóng chém, dư âm)
function du(P, d, tre, hinh, he, ve) {
  const x = P.x, y = P.y - 16, dir = P.dir;
  sau(tre, () => {
    IK.vfx({ dur: 0.18, ve(g, a) { g.save(); g.translate(x, y); g.scale(dir, 1); g.globalCompositeOperation = 'lighter'; g.globalAlpha = 1 - a.t / a.dur; ve(g, a.t / a.dur); g.restore(); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over'; } });
    for (const m of G.mobs) if (m.hp > 0 && !m.anNup && chamHinh(m, hinh, x, y, dir)) trung(m, d, he, dir);
  });
}

// ---------- kiểm trúng ----------
function chamHinh(q, h, cx, cy, dir, them = 0) {
  const trai = dir > 0 ? q.x - q.w / 2 - cx : cx - q.x - q.w / 2, phai = trai + q.w, tren = q.y - q.h - cy, duoi = q.y - cy + them;
  if (h.k === 't') return phai >= h.x0 && trai <= h.x1 && duoi >= h.y - h.h && tren <= h.y + h.h;
  if (h.k === 'o') return Math.hypot(kep(h.x, trai, phai) - h.x, kep(h.y, tren, duoi) - h.y) <= h.r;
  for (let i = 0; i <= 2; i++) for (let j = 0; j <= 4; j++) {
    const px = tron(trai, phai, i / 2) - h.x, py = tron(tren, duoi, j / 4) - h.y, r = Math.hypot(px, py);
    if (r > h.r) continue;
    let a = Math.atan2(py, px);
    while (a < h.a0) a += PI * 2;
    if (a <= h.a1 || r < 8) return true;
  }
  return false;
}
IK.phongQuet = (P, don, ti) => {
  const m = don.move, cx = P.x, cy = P.y - 16 * P.tl;
  const k = kep((ti - m.tu) / (m.den - m.tu), 0, 1);
  if (m.lan > 1) { const i = Math.min(m.lan - 1, Math.floor(k * m.lan)); if (i !== don.dot) { don.dot = i; don.trung.clear(); } }
  const to = 1 + (P.hon.id === 'phuDong' ? P.tich.phuDong * 0.03 : 0) + (don.ket && P.hon.id === 'but' && IK.nangHon('but') >= 2 ? 0.2 : 0);
  const them = P.dat ? 0 : 16;
  let x0 = 0, x1 = 0, y0 = 0, y1 = 0;
  for (let h of m.hinh) {
    if (h.tu !== undefined && (k < h.tu || k > (h.den ?? 1))) continue;
    if (to !== 1) h = h.k === 't' ? { ...h, x1: h.x1 * to } : { ...h, r: h.r * to };
    const [a, b, c, e] = h.k === 't' ? [h.x0, h.x1, h.y - h.h, h.y + h.h] : h.k === 'o' ? [h.x - h.r, h.x + h.r, h.y - h.r, h.y + h.r] : [h.x - (h.a1 - h.a0 > 3 ? h.r : 8), h.x + h.r, h.y - h.r, h.y + h.r];
    x0 = Math.min(x0, a); x1 = Math.max(x1, b); y0 = Math.min(y0, c); y1 = Math.max(y1, e);
    for (const q of G.mobs) {
      if (q.hp <= 0 || don.trung.has(q) || q.anNup || !chamHinh(q, h, cx, cy, P.dir, them)) continue;
      if (IK.dac((cx + q.x) / 2, cy) && !q.boss) continue;
      don.trung.add(q);
      const sauLung = Math.sign(q.x - P.x) === -P.dir, dir = sauLung ? -P.dir : P.dir;
      IK.Player.trung(q, { sat: don.sat, ket: don.ket, dir: h.keo ? -dir : dir, khong: don.khong, kb: h.kb ?? m.day });
      if (!q.boss && q.hp > 0 && q.lop !== 'nang') {
        if (h.bay) { q.vy = -h.bay; q.y -= 2; }
        if (h.ha) q.vy = h.ha;
        if (h.keo) q.vx = -dir * h.keo;
        if (h.choang) IK.trangThai(q, 'choang', h.choang);
      }
    }
    for (const q of G.vat) if (q.hp > 0 && !don.trung.has(q) && chamHinh(q, h, cx, cy, P.dir, 6)) { don.trung.add(q); q.pha(q, don.sat, P.dir); }
  }
  const trai = P.dir > 0 ? cx + x0 : cx - x1;
  IK.chemDan(trai, cy + y0, trai + x1 - x0, cy + y1);
  if (don.trung.size >= 3 && !don.ba) { don.ba = true; IK.suKien('trung3'); }
};

// ---------- khung của một đòn ----------
// d('dáng gốc', {tu, den, a:[lấy đà, cuối], voi, ng, hg, luot, lau, w, so, lan, ...}, [vùng], nét, thêm)
const d = (goc, o = {}, hinh = null, ve = null, them = null) => ({ goc, o, hinh, ve, them });
const vao = (s, ve) => ve; // chỗ đặt tên lối đánh cho dễ đọc
const PHAI = IK.PHAI = {};
function phai(id, ten, mau, don) { PHAI[id] = { ten, mau, don }; }

// ═════════ CẬN CHIẾN ═════════
// Bút Lông — thư pháp: mỗi đòn là một nét chữ (chấm, hất, ngang, xoay mực, sổ)
const butNet = (g, pts, m, k, tan) => { const n = Math.max(2, Math.ceil(pts.length * k)), p = pts.slice(0, n); p.forEach((q, i) => i && net(g, [p[i - 1], q], m[1], (1 + 6 * Math.sin(i / pts.length * PI)) * (1 - tan * 0.6))); net(g, p, m[2], 1.2); elip(g, p[n - 1][0], p[n - 1][1], 3 * (1 - tan), 3 * (1 - tan), m[0]); };
phai('but', 'Thư Pháp', ['#2a1a4a', '#7a6ae0', '#e8e4ff'], [
  d('dam', { a: [0.55, 0.25], luot: [0, 110] }, [T(0, 48, 2, 10)], (g, k, t, m) => { butNet(g, [[14, -10], [24, -6], [34, 0], [42, 7], [46, 9]], m, k, t); }),
  d('hat', { a: [2.2, -0.9] }, [Q(42, -1.7, 0.6, { bay: 120 })], (g, k, t, m) => butNet(g, [[10, 14], [22, 10], [32, 2], [38, -10], [40, -24], [36, -30]], m, k, t)),
  d('quet', { a: [3.0, -0.1] }, [T(-30, 52, -2, 14)], (g, k, t, m) => butNet(g, [[-30, -4], [-14, -8], [2, -7], [18, -6], [34, -7], [48, -11], [54, -6]], m, k, t)),
  d('xoayLuot', { luot: [150, 190] }, [O(0, 0, 38)], (g, k, t, m) => { for (let i = 0; i < 3; i++) liem(g, 36 - i * 7, -PI + k * 8 + i * 2.1, -PI + k * 8 + i * 2.1 + 2.4, 7, m[i === 2 ? 2 : 1]); }),
  d('boCao', { bat: 22 }, [T(6, 54, -8, 40, { ha: 260, choang: 0.5 })], (g, k, t, m) => { butNet(g, [[14, -50], [30, -44], [38, -30], [39, -12], [38, 6], [36, 18], [42, 22]], m, k, t); for (let i = 0; i < 6; i++) elip(g, 38 + Math.cos(i * 1.7) * 18 * k, 18 - Math.abs(Math.sin(i * 2.3)) * 14 * k, 2.4 * (1 - t), 2.4 * (1 - t), m[1]); }),
]);

// Nghiên Mực — nện nặng, mực văng thành vũng và cột
const nghienVang = (g, x, k, t, m, co) => { elip(g, x, 17, co * k, 4 * (1 - t), m[0]); for (let i = 0; i < 9; i++) { const a = -PI + i * PI / 8, r = co * (0.5 + (i % 3) * 0.25) * k; elip(g, x + Math.cos(a) * r, 16 + Math.sin(a) * r * 0.9 + t * 14, 3 * (1 - t), 4.5 * (1 - t), m[i % 2 ? 1 : 2]); } };
phai('nghien', 'Giáng Mực', ['#1a0a38', '#6a3cc0', '#c8a8ff'], [
  d('nen', {}, [O(36, 10, 26, { choang: 0.6 })], (g, k, t, m) => nghienVang(g, 36, k, t, m, 24)),
  d('quet', { a: [2.8, 0.6], voi: [3, 17], lau: 1.1, ng: [-0.3, 0.45] }, [T(2, 46, 12, 12, { bay: 90 })], (g, k, t, m) => { for (let i = 0; i < 8; i++) if (i / 8 < k) elip(g, 6 + i * 6, 15 - Math.sin(i) * 3, 6 * (1 - t), (3 + i * 0.6) * (1 - t), m[i % 3 ? 1 : 0]); }),
  d('nenLon', { w: 1.5 }, [O(30, 8, 34), T(30, 92, 14, 8, { bay: 200, tu: 0.5 })], (g, k, t, m) => { nghienVang(g, 30, k, t, m, 36); for (let i = 1; i < 5; i++) { const x = 30 + i * 15, h = 30 * Math.max(0, Math.sin(kep(k * 2 - i * 0.2, 0, 1) * PI * 0.5)) * (1 - t); da(g, [[x - 5, 18], [x, 18 - h], [x + 5, 18]], m[1]); elip(g, x, 18 - h, 3, 3, m[2]); } }),
]);

// Gươm Gỗ — kiếm pháp: chéo trên, chéo dưới, chữ thập
const vetKiem = (g, x0, y0, x1, y1, k, t, m, w) => { const x = tron(x0, x1, k), y = tron(y0, y1, k), nx = -(y1 - y0), ny = x1 - x0, l = Math.hypot(nx, ny) || 1, h = w * (1 - t); da(g, [[x0, y0], [(x0 + x) / 2 + nx / l * h, (y0 + y) / 2 + ny / l * h], [x, y], [(x0 + x) / 2 - nx / l * h * 0.25, (y0 + y) / 2 - ny / l * h * 0.25]], m[1]); net(g, [[x0, y0], [x, y]], m[2], 1.2 * (1 - t)); };
phai('guom', 'Kiếm Chữ Thập', ['#145038', '#48c890', '#e8fff4'], [
  d('chemXuong', { a: [-2.2, 0.8] }, [Q(46, -1.5, 0.9)], (g, k, t, m) => vetKiem(g, 6, -32, 46, 14, k, t, m, 8)),
  d('hat', { a: [1.6, -1.2], lau: 0.85 }, [Q(46, -1.4, 1.1)], (g, k, t, m) => vetKiem(g, 6, 16, 46, -30, k, t, m, 8)),
  d('boCao', { lau: 1.2, bat: 12, w: 1.5, luot: [60, 150] }, [Q(56, -1.3, 1.1)], (g, k, t, m) => { vetKiem(g, 4, -34, 58, 18, k, t, m, 10); vetKiem(g, 4, 18, 58, -34, k, t, m, 10); sao(g, 30, -8, 14 * k * (1 - t), m[2], k * 2); }),
]);

// Roi Sắt — quất ngọn: mạnh ở đầu roi, nổ tia ở xa
const roiDay = (g, k, t, m, y0, cong, xa) => { const p = []; for (let i = 0; i <= 12; i++) { const u = i / 12; p.push([8 + u * xa * k, y0 * (1 - u) + Math.sin(u * PI * 1.6 + k * 5) * cong * (1 - k * 0.6) * u]); } net(g, p, m[0], 4 * (1 - t)); net(g, p, m[1], 2 * (1 - t)); if (k > 0.8) sao(g, p[12][0], p[12][1], 12 * (1 - t), m[2], G.t * 9, 6); };
phai('roi', 'Roi Đầu Nổ', ['#3a3448', '#c0b8d8', '#fff6c0'], [
  d('quatDay', { a: [-3.3, 0.1] }, [T(8, 46, 0, 8, { kb: 20 }), O(72, 0, 16, { tu: 0.6, choang: 0.4 })], (g, k, t, m) => roiDay(g, k, t, m, -34, 14, 70)),
  d('quet', { a: [2.9, -0.2], lau: 0.9 }, [T(-46, 66, 14, 8, { bay: 110 })], (g, k, t, m) => { vanh(g, 8, 15, 58 * k, 9, m[0], 4 * (1 - t), -0.3, PI + 0.3); vanh(g, 8, 15, 58 * k, 9, m[1], 1.6, -0.3, PI + 0.3); }),
  d('quatVong', { lan: 2, w: 0.8, lau: 1.15 }, [Q(68, -2.6, 0.5)], (g, k, t, m) => { for (let i = 0; i < 2; i++) { const u = kep(k * 2 - i, 0, 1); if (u > 0) { liem(g, 62 - i * 12, -2.8 + i, -2.8 + i + 3 * u, 3, m[i + 1]); const [x, y] = diemCung(62 - i * 12, -2.8 + i + 3 * u); sao(g, x, y, 9 * (1 - t), m[2], G.t * 12); } } }),
]);

// Sào Tre — côn pháp: chọc liên hoàn, chống sào đá bổng, quay chong chóng
phai('tre', 'Côn Chong Chóng', ['#3a5a18', '#9cc840', '#f0ffc0'], [
  d('dam', { a: [0.05, -0.05], voi: [0, 22], lan: 3, w: 0.5, luot: [0, 50] }, [T(10, 62, -2, 9, { kb: 20 })], (g, k, t, m) => { for (let i = 0; i < 3; i++) if (k * 3 > i) { const y = -10 + i * 8, l = 62 * kep(k * 3 - i, 0, 1); net(g, [[14, y], [l, y]], m[1], 3 * (1 - t)); sao(g, l, y, 7 * (1 - t), m[2]); } }),
  d('hat', { a: [1.5, -1.4], bat: 14 }, [Q(52, -1.9, 1.2, { bay: 210 })], (g, k, t, m) => { net(g, [[20, 18], [30, -10 - 26 * k]], m[1], 5 * (1 - t)); for (let i = 0; i < 3; i++) net(g, [[24 + i * 7, 16], [24 + i * 7, 16 - 30 * k + i * 5]], m[2], 1); vanh(g, 20, 17, 14 * k, 3, m[2], 1.4); }),
  d('xoayTron', { lan: 4, w: 0.45, lau: 1.3 }, [O(14, -2, 44, { kb: 30 })], (g, k, t, m) => { const a = k * 24; vanh(g, 16, -4, 40, 38, m[0], 2); for (let i = 0; i < 4; i++) { const b = a - i * 0.45; g.globalAlpha *= 0.75; net(g, [[16 - Math.cos(b) * 40, -4 - Math.sin(b) * 38], [16 + Math.cos(b) * 40, -4 + Math.sin(b) * 38]], m[i ? 1 : 2], 4 - i * 0.7); } }),
]);

// Đòn Gánh — quảy hai đầu: hai thúng quật hai phía
const thung = (g, x, y, r, m) => { elip(g, x, y, r, r * 0.8, m[0]); vanh(g, x, y - r * 0.3, r, r * 0.35, m[2], 1.4); net(g, [[x - r, y - r * 0.3], [x, y - r * 1.7], [x + r, y - r * 0.3]], m[1], 0.9); };
phai('donGanh', 'Quang Gánh', ['#5a3c18', '#d8a860', '#ffe8c0'], [
  d('haiPhia', {}, [O(34, 2, 18), O(-34, 2, 18)], (g, k, t, m) => { for (const s of [-1, 1]) { const a = -2.4 + 2.8 * k, x = s * Math.abs(Math.cos(a * 0.5)) * 36, y = Math.sin(a) * 26; liem(g, 36, s > 0 ? -2.2 : PI + 2.2, (s > 0 ? -2.2 : PI + 2.2) + s * 2.6 * k, 6, m[1]); thung(g, x, y, 8 * (1 - t), m); } }),
  d('quetNguoc', { a: [-0.4, 2.8], lan: 2, w: 0.7 }, [O(0, -22, 34, { bay: 100 })], (g, k, t, m) => { vanh(g, 0, -26, 34, 12, m[1], 2 * (1 - t)); for (let i = 0; i < 2; i++) { const a = k * 11 + i * PI; thung(g, Math.cos(a) * 34, -26 + Math.sin(a) * 12, 7 * (1 - t), m); } }),
  d('nenLon', { w: 1.6, luot: [0, 90] }, [O(30, 12, 26, { choang: 0.6 }), O(-30, 12, 26, { choang: 0.6 })], (g, k, t, m) => { for (const x of [-34, 34]) { thung(g, x, tron(-30, 12, k), 10, m); if (k > 0.7) { vanh(g, x, 17, 28 * (k - 0.5), 6, m[2], 2 * (1 - t)); for (let i = 0; i < 4; i++) elip(g, x - 12 + i * 8, 14 - 20 * t - (i % 2) * 6, 2, 1.2, m[1]); } } }),
]);

// Rìu Tiều Phu — đốn: chém chéo sâu, bổ gốc văng dăm gỗ
const dam_ = (g, x, y, k, t, col) => { for (let i = 0; i < 7; i++) { const a = -2.6 + i * 0.45, r = 8 + 20 * k + (i % 2) * 5; la(g, x + Math.cos(a) * r, y + Math.sin(a) * r + t * 20, a + t * 5, 4.5 * (1 - t), col); } };
phai('riuTieu', 'Đốn Củi', ['#4a2810', '#c87830', '#ffe0a0'], [
  d('chemXuong', { a: [-2.7, 0.7], lau: 1.05 }, [Q(42, -1.7, 1.0, { kb: 140 })], (g, k, t, m) => { liem(g, 40, -2.3, -2.3 + 3.2 * k, 20 * (1 - t), m[1]); liem(g, 42, -2.3, -2.3 + 3.2 * k, 4, m[2]); if (k > 0.6) dam_(g, 36, 8, k, t, m[0]); }),
  d('quet', { a: [3.0, 0.5], lau: 1.1, ng: [-0.25, 0.5] }, [T(-10, 48, 12, 9, { bay: 70 })], (g, k, t, m) => { liem(g, 46, PI * 0.95, PI * 0.95 - 2.9 * k, 14 * (1 - t), m[1], 0, 0, 0.3); liem(g, 48, PI * 0.95, PI * 0.95 - 2.9 * k, 4, m[2], 0, 0, 0.3); if (k > 0.7) dam_(g, 42, 12, k, t, m[2]); }),
  d('boCao', { w: 1.6, giu: true }, [T(12, 46, -6, 36, { ha: 240, choang: 0.7 })], (g, k, t, m) => { da(g, [[22, -52], [38, -52 + 70 * k], [30, -52 + 58 * k], [24, -52 + 70 * k]], m[1]); net(g, [[30, -50], [32, -50 + 66 * k]], m[2], 2); if (k > 0.8) { net(g, [[32, 18], [18, 14], [8, 18]], m[0], 2); net(g, [[32, 18], [48, 13], [62, 18]], m[0], 2); dam_(g, 32, 14, k, t, m[2]); } }),
]);

// Mác Phạt Bờ — trường binh: đâm sâu, rồi phạt ngang tầm thấp và lao mũi
phai('mac', 'Trường Mác', ['#501818', '#e05850', '#ffd8c8'], [
  d('dam', { a: [-0.05, -0.02], voi: [-3, 23] }, [T(14, 72, -4, 7)], (g, k, t, m) => { const l = 76 * k; da(g, [[20, -8], [l - 14, -10], [l, -4], [l - 14, 2], [20, 0]], m[1]); net(g, [[24, -4], [l, -4]], m[2], 1.4); vanh(g, l - 18, -4, 3, 11 * (1 - t), m[2], 1.2); }),
  d('quet', { a: [3.2, 0.25], voi: [2, 18] }, [Q(66, -0.25, 0.75, { bay: 130 }), T(10, 66, 13, 8)], (g, k, t, m) => { liem(g, 66, -0.5, -0.5 + 1.3 * k, 9, m[1], 0, 4, 0.55); liem(g, 68, -0.5, -0.5 + 1.3 * k, 3, m[2], 0, 4, 0.55); }),
  d('damLao', { luot: [0, 330], w: 1.5, lau: 1.15 }, [T(10, 78, -4, 12, { kb: 220 })], (g, k, t, m) => { da(g, [[-30, -12], [84 * k, -4], [-30, 4], [0, -4]], m[0]); da(g, [[-10, -8], [80 * k, -4], [-10, 0]], m[1]); for (let i = 0; i < 4; i++) net(g, [[-36 - i * 6, -18 + i * 9], [-6, -18 + i * 9]], m[2], 1); }),
]);

// Song Đao Lá Liễu — múa hai lưỡi: X, vòng tròn đôi, lướt xuyên
phai('songDao', 'Song Đao Lá Liễu', ['#1c4a58', '#70d8e8', '#f0ffff'], [
  d('chemXuong', { a: [-1.8, 0.7], lau: 0.85, lan: 2, w: 0.55 }, [Q(36, -1.6, 1.2, { kb: 15 })], (g, k, t, m) => { vetKiem(g, 6, -24, 40, 12, kep(k * 2, 0, 1), t, m, 5); if (k > 0.5) vetKiem(g, 6, 12, 40, -24, k * 2 - 1, t, m, 5); }),
  d('quetNguoc', { a: [0.2, -2.6], lau: 0.85, lan: 2, w: 0.55 }, [Q(36, -1.8, 1.0)], (g, k, t, m) => { for (const s of [-1, 1]) { liem(g, 32 + s * 6, s * 1.4, s * 1.4 - s * 2.8 * k, 6, m[s > 0 ? 1 : 2]); const [x, y] = diemCung(32 + s * 6, s * 1.4 - s * 2.8 * k); la(g, x, y, k * 9 * s, 6 * (1 - t), m[2]); } }),
  d('xoayLuot', { luot: [210, 230], lan: 3, w: 0.45 }, [O(8, 0, 32, { kb: 10 })], (g, k, t, m) => { for (let i = 0; i < 9; i++) { const a = k * 16 + i * 0.7, r = 14 + (i % 3) * 9; la(g, Math.cos(a) * r - i * 2 * k, Math.sin(a) * r * 0.7, a + 1.5, 6 * (1 - t), m[i % 3]); } vanh(g, 0, 0, 30, 20, m[1], 1); }),
]);

// Dao Đá — thích khách: đâm chớp nhoáng, lướt xuyên ra sau lưng rồi chém trả
const luot_ = (P, dx) => { const x = P.x + P.dir * dx; if (!IK.dac(x, P.y - 8) && !IK.dac((P.x + x) / 2, P.y - 8)) { for (let i = 0; i < 5; i++) IK.hat('muc', tron(P.x, x, i / 4), P.y - 16, '#1a2028', 3, 20, 0.35); P.x = x; } };
phai('daoDa', 'Ám Sát', ['#141c24', '#607890', '#d8f0ff'], [
  d('dam', { a: [0.5, 0.0], voi: [2, 16], lau: 0.7, luot: [0, 150] }, [T(0, 30, 0, 9, { kb: 10 })], (g, k, t, m) => { net(g, [[4, -2], [8 + 30 * k, -2]], m[2], 1.6 * (1 - t)); sao(g, 8 + 30 * k, -2, 5 * (1 - t), m[1], 0.8); }),
  d('dam', { a: [-0.8, 0.5], voi: [4, 17], lau: 0.7, luot: [0, 150], ng: [0.1, 0.6] }, [T(0, 30, 4, 11, { kb: 10 })], (g, k, t, m) => { net(g, [[6, -16], [10 + 26 * k, -16 + 26 * k]], m[2], 1.6 * (1 - t)); net(g, [[2, -12], [20 * k, -12 + 18 * k]], m[1], 1); }),
  d('hat', { a: [2.8, -0.4], w: 1.4, lau: 1.1 }, [T(-64, 30, 0, 16, { kb: 10 })], (g, k, t, m) => { g.globalCompositeOperation = 'source-over'; da(g, [[-62, -4], [0, -14 * (1 - t)], [20, -2], [0, 6]], m[0]); g.globalCompositeOperation = 'lighter'; net(g, [[-60, -2], [28 * k, -4]], m[2], 1.4); liem(g, 28, -1.8, -1.8 + 3 * k, 5, m[1]); }, (P) => luot_(P, 52)),
]);

// Câu Liêm — móc: chém vòng cung trên, móc ngược lôi về, giật chân
const moc_ = (g, x, y, m, s) => { vanh(g, x, y, s, s, m[2], 2.4, -0.4, PI * 1.25); vanh(g, x, y, s * 0.55, s * 0.55, m[1], 1.4, -0.4, PI); };
phai('cauLiem', 'Móc Giật', ['#4a3408', '#d0a040', '#fff0c0'], [
  d('quet', { a: [-2.6, 0.2], voi: [6, 18] }, [Q(58, -1.9, 0.35, { kb: 30 })], (g, k, t, m) => { liem(g, 56, -2.2, -2.2 + 2.5 * k, 4, m[1]); const [x, y] = diemCung(56, -2.2 + 2.5 * k); moc_(g, x, y, m, 9 * (1 - t)); }),
  d('keo', {}, [T(10, 68, 0, 12, { keo: 260 })], (g, k, t, m) => { const x = 70 - 50 * k; net(g, [[8, -2], [x, -2]], m[0], 3); moc_(g, x, -2, m, 9 * (1 - t)); for (let i = 0; i < 3; i++) net(g, [[x + 8 + i * 9, -12 + i * 10], [x + 18 + i * 9, -12 + i * 10]], m[2], 1); }),
  d('damDuoi', { a: [1.2, -0.3], voi: [20, 5], w: 1.4 }, [T(-6, 62, 14, 8, { bay: 250, keo: 90 })], (g, k, t, m) => { const x = 62 - 44 * k; vanh(g, 30, 14, 32, 7, m[1], 2 * (1 - t), 0, PI); moc_(g, x, 13, m, 10); net(g, [[x, 14], [x - 6, 14 - 30 * k]], m[2], 2 * (1 - t)); }),
]);

// Đục Đá — khoan phá: đục nhịp dồn vào một điểm, đóng cọc
phai('duc', 'Đục Phá', ['#40384c', '#b8a8d0', '#ffffff'], [
  d('dam', { a: [0.2, 0.1], voi: [6, 15], lan: 3, w: 0.42, lau: 1.1 }, [T(4, 36, 0, 8, { kb: 12 })], (g, k, t, m) => { const s = (k * 3) % 1; sao(g, 34, -2, 6 + 9 * s, m[2], s * 3, 5); vanh(g, 34, -2, 4 + 10 * s, 4 + 10 * s, m[1], 1.4 * (1 - s)); }),
  d('chemXuong', { a: [-1.2, 1.2], voi: [10, 13], lau: 0.9, giu: true }, [T(6, 40, 6, 14, { ha: 200 })], (g, k, t, m) => { da(g, [[24, -20], [30, -20 + 36 * k], [36, -20]], m[1]); for (let i = 0; i < 3; i++) net(g, [[20 + i * 10, -30], [20 + i * 10, -30 + 16 * k]], m[2], 1); }),
  d('damDuoi', { w: 1.8, lau: 1.2, luot: [0, 120] }, [T(4, 48, -2, 18, { choang: 0.8, kb: 190 })], (g, k, t, m) => { for (let i = 0; i < 6; i++) { const a = -1.25 + i * 0.5; net(g, [[34 + Math.cos(a) * 6, Math.sin(a) * 6], [34 + Math.cos(a) * (10 + 26 * k), Math.sin(a) * (10 + 26 * k)]], m[i % 2 ? 1 : 2], 3 * (1 - t)); } elip(g, 34, 0, 8 * (1 - k), 8 * (1 - k), m[2]); }),
]);

// Song Kiếm Trúc — kiếm vũ: nhiều nét chéo, nhảy xoay, mưa lá trúc
phai('songKiem', 'Vũ Trúc Kiếm', ['#0c4a40', '#50e0b0', '#eafff8'], [
  d('chemXuong', { a: [-2.0, 0.6], lau: 0.8 }, [Q(46, -1.5, 0.8)], (g, k, t, m) => { vetKiem(g, 4, -30, 48, 6, k, t, m, 6); vetKiem(g, 2, -18, 42, 16, k, t, m, 4); }),
  d('quetNguoc', { a: [0.4, -2.4], lau: 0.8 }, [Q(46, -1.6, 1.0, { bay: 80 })], (g, k, t, m) => { vetKiem(g, 4, 18, 48, -18, k, t, m, 6); vetKiem(g, 2, 6, 42, -30, k, t, m, 4); }),
  d('hat', { a: [2.6, -1.5], bat: 18, lau: 0.9 }, [T(0, 40, -26, 26, { bay: 170 })], (g, k, t, m) => { for (let i = 0; i < 3; i++) vetKiem(g, 8 + i * 9, 14, 14 + i * 9, -48, kep(k * 1.6 - i * 0.2, 0, 1), t, m, 4); }),
  d('xoayTron', { lan: 2, w: 0.8, lau: 1.2, bat: 10 }, [O(0, -4, 50)], (g, k, t, m) => { for (let i = 0; i < 2; i++) liem(g, 46, i * PI + k * 9, i * PI + k * 9 + 2.2, 8, m[1]); for (let i = 0; i < 10; i++) { const a = i * 0.63 + k * 3, r = 20 + 32 * k; la(g, Math.cos(a) * r, Math.sin(a) * r * 0.8 - 4, a, 6 * (1 - t), m[2]); } }),
]);

// Dây Thừng — quăng thòng lọng, giật lại, quật vòng trên đầu
phai('dayThung', 'Thòng Lọng', ['#5a4420', '#d8c088', '#fff4d8'], [
  d('quatDay', { a: [-2.8, 0] }, [O(66, -2, 17, { keo: 170 })], (g, k, t, m) => { const x = 66 * k; net(g, [[8, -6], [x * 0.5, -18 * (1 - k) - 4], [x, -2]], m[1], 2); vanh(g, x, -2, 13 * (1 - t * 0.5), 9 * (1 - t * 0.5), m[2], 2.2); }),
  d('keo', { lau: 0.9 }, [T(0, 58, 4, 14, { keo: 230 })], (g, k, t, m) => { const p = []; for (let i = 0; i <= 10; i++) p.push([6 + i * 6, 4 + Math.sin(i * 1.3 + G.t * 30) * 5 * (1 - k)]); net(g, p, m[1], 2.4 * (1 - t)); da(g, [[20 - 12 * k, -6], [8 - 8 * k, 4], [20 - 12 * k, 14]], m[2]); }),
  d('quatVong', { lan: 3, w: 0.55, lau: 1.35, a: [-3.6, 2.6] }, [O(0, -20, 46, { kb: 40 })], (g, k, t, m) => { const a = k * 19; vanh(g, 0, -30, 44, 13, m[0], 1.4); net(g, [[0, -24], [Math.cos(a) * 44, -30 + Math.sin(a) * 13]], m[1], 2); vanh(g, Math.cos(a) * 44, -30 + Math.sin(a) * 13, 9, 7, m[2], 2 * (1 - t)); }),
]);

// Liềm Cỏ — gặt: cắt sát đất, móc vòng, lưỡi liềm bay
phai('liem', 'Liềm Gặt', ['#3c4a10', '#c8d848', '#fbffc8'], [
  d('quet', { a: [2.7, 0.3], lau: 0.85, hg: [-15, -13], ng: [0.1, 0.55] }, [T(-8, 44, 12, 9)], (g, k, t, m) => { liem(g, 42, PI * 0.9, PI * 0.9 - 2.8 * k, 11, m[1], 0, 11, 0.32); for (let i = 0; i < 7; i++) if (i / 7 < k) net(g, [[-4 + i * 7, 18], [-2 + i * 7 + 4 * t, 9 - (i % 3) * 3 - 8 * t]], m[0], 1.4); }),
  d('chemXuong', { a: [-2.6, 0.9] }, [Q(40, -2.0, 1.2, { keo: 80 })], (g, k, t, m) => { liem(g, 38, -2.4, -2.4 + 3.6 * k, 14 * (1 - t), m[1]); const [x, y] = diemCung(30, -2.4 + 3.6 * k); liem(g, 12, k * 4, k * 4 + 3, 6, m[2], x, y, 1); }),
  d('vayNguoc', { a: [1.4, -1.6], voi: [4, 19], lau: 1.3, ban: 1, so: 2, w: 0.7 }, null, null, (P, dn) => ban(P, dn, { v: 300, t: 0.9, ve: 0.34, xuyen: 9, r: 11, tuong: true, hinh: (g, v) => { g.rotate(v.tuoi * 26); liem(g, 11, 0, 4.2, 6, '#c8d848', 0, 0, 1); liem(g, 12, 0.2, 4, 2, '#fbffc8', 0, 0, 1); } })),
]);

// Phủ (búa) Giấy — phù lục: ném bùa theo ba kiểu: thẳng, chụm trên đất, ba lá toả
const bua = (col) => (g, v) => { g.rotate(Math.sin(v.tuoi * 22) * 0.4); g.fillStyle = '#f4e8b8'; g.fillRect(-4, -7, 8, 14); g.fillStyle = col; g.fillRect(-1, -5, 2, 10); g.fillRect(-3, -3, 6, 2); };
phai('phuGiay', 'Phù Lục', ['#7a1c10', '#ff6040', '#ffe8b0'], [
  d('nemPhu', { so: 1 }, null, null, (P, dn) => ban(P, dn, { v: 300, t: 0.6, r: 7, no: { r: 22, he: 0, mau: '#ff6040' }, hinh: bua('#c82818') })),
  d('nemNon', { so: 2, w: 0.6 }, null, null, (P, dn) => { for (const dy of [-8, 6]) ban(P, dn, { v: 250, y: dy, goc: -dy * 0.02, g: 190, t: 0.8, he: 1, hinh: bua('#c82818') }); }),
  d('vayXoay', { so: 1, w: 1.5 }, null, null, (P, dn) => { for (const goc of [-0.5, 0, 0.5]) ban(P, dn, { goc, v: 210, t: 0.55, no: { r: 36, he: 0.6, mau: '#ffb050' }, buoc: (v) => { v.vx *= 0.97; v.vy *= 0.97; }, hinh: bua('#e85810') }); }),
]);

// Gậy Tre — đả cẩu: gõ đầu, ngáng chân, chống gậy tung cước
phai('gayTre', 'Đả Cẩu Bổng', ['#2c4c10', '#88c838', '#e8ffb0'], [
  d('nen', { a: [-2.4, 0.5], tu: 0.36, den: 0.56, lau: 0.85 }, [T(16, 52, -10, 24, { choang: 0.4, ha: 150 })], (g, k, t, m) => { liem(g, 46, -2.0, -2.0 + 2.4 * k, 4, m[1]); sao(g, 44, 4, 11 * kep(k * 3 - 2, 0, 1) * (1 - t), m[2], 0.4, 6); }),
  d('quet', { a: [2.4, 0.6], hg: [-16, -14], lau: 0.85 }, [T(6, 54, 13, 7, { bay: 190 })], (g, k, t, m) => { net(g, [[8, 14], [10 + 46 * k, 15]], m[1], 5 * (1 - t)); vanh(g, 30, 14, 26 * k, 5, m[2], 1.4 * (1 - t)); }),
  d('damLao', { a: [1.4, 1.1], voi: [8, 6], bat: 20, luot: [0, 200], w: 1.5 }, [O(28, -10, 22, { kb: 240 })], (g, k, t, m) => { net(g, [[0, 18], [10, -14]], m[0], 3); for (let i = 0; i < 3; i++) liem(g, 26 + i * 6, -0.9, -0.9 + 1.8 * k, 4 - i, m[i % 2 + 1], 4, -10, 1); elip(g, 14 + 22 * k, -10, 6 * (1 - t), 4 * (1 - t), m[2]); }),
]);

// Nón Lá — đĩa bay: ném đi về, ném vòng cao, xoay nón quanh người
const non = (r) => (g, v) => { const s = Math.cos(v.tuoi * 30); elip(g, 0, 0, r, r * 0.38, '#c8a860'); elip(g, s * r * 0.3, -1, r * 0.55, r * 0.2, '#f4e0a0'); da(g, [[-r * 0.45, -1], [0, -r * 0.55], [r * 0.45, -1]], '#e8cc80'); vanh(g, 0, 0, r, r * 0.38, '#806830', 1); };
phai('nonLa', 'Nón Quay', ['#6a5420', '#e8d090', '#fff8d8'], [
  d('nemNon', { so: 2, w: 0.6 }, null, null, (P, dn) => ban(P, dn, { v: 330, t: 1.2, ve: 0.24, xuyen: 9, r: 10, tuong: true, hinh: non(11) })),
  d('nemPhu', { so: 2, w: 0.6, a: [-3.2, -0.6] }, null, null, (P, dn) => ban(P, dn, { goc: -0.55, v: 320, g: 620, t: 1.3, xuyen: 9, r: 10, tuong: true, hinh: non(10), buoc: (v) => { if (v.tuoi > 0.6 && !v.lai) { v.lai = true; v.vx *= -0.8; v.trung.clear(); } } })),
  d('xoayTron', { lan: 3, w: 0.5, lau: 1.2 }, [O(0, -6, 36, { kb: 90 })], (g, k, t, m) => { vanh(g, 0, -6, 34, 17, m[0], 1.4); for (let i = 0; i < 2; i++) { const a = k * 17 + i * PI; g.save(); g.translate(Math.cos(a) * 34, -6 + Math.sin(a) * 17); non(9)(g, { tuoi: k }); g.restore(); liem(g, 34, a - 1.4, a, 4, m[2], 0, -6, 0.5); } }),
]);

// Quạt Nan — gió: ba lá gió toả, lưỡi gió bổ đôi, lốc xoáy đi xa
const gio = (col, col2, r) => (g, v) => { liem(g, r, -1.3, 1.3, r * 0.5, col, -r * 0.6, 0, 1); liem(g, r + 1, -1.0, 1.0, 1.6, col2, -r * 0.6, 0, 1); };
phai('quat', 'Quạt Gió', ['#1c6858', '#a0e8d0', '#f4fffc'], [
  d('vay', { so: 1.6 }, [Q(34, -1.2, 1.0, { kb: 180 })], (g, k, t, m) => { for (let i = 0; i < 4; i++) liem(g, 16 + i * 9 * k, -1.1, 1.1, 2.4, m[i % 2 + 1]); }, (P, dn) => { for (const goc of [-0.22, 0, 0.22]) ban(P, dn, { goc, v: 250, t: 0.42, xuyen: 2, r: 8, he: 0.55, hinh: gio('#a0e8d0', '#f4fffc', 8) }); }),
  d('vayNguoc', { so: 2, w: 0.7 }, null, null, (P, dn) => { for (const s of [-1, 1]) ban(P, dn, { goc: s * 0.5, v: 270, t: 0.6, xuyen: 3, r: 10, buoc: (v, dt) => { v.vy -= s * 340 * dt; }, hinh: gio('#60c8b0', '#f4fffc', 11) }); }),
  d('vayXoay', { so: 3, w: 0.55, lau: 1.2 }, null, null, (P, dn) => ban(P, dn, { v: 110, t: 1.2, xuyen: 99, r: 17, he: 1, tuong: true, buoc: (v) => { if (Math.floor(v.tuoi / 0.26) !== v.dot) { v.dot = Math.floor(v.tuoi / 0.26); v.trung.clear(); } }, hinh: (g, v) => { g.rotate(-Math.atan2(v.vy, v.vx)); for (let i = 0; i < 7; i++) vanh(g, Math.sin(v.tuoi * 14 + i) * 3, 16 - i * 6, 5 + i * 2.6, 2.6, i % 2 ? '#a0e8d0' : '#f4fffc', 1.4); } })),
]);

// Đèn Lồng — hoả đăng: đèn thả lửng rồi nổ, vệt lửa bò đất, chùm ba đèn
const den = (r) => (g, v) => { g.rotate(-Math.atan2(v.vy, v.vx)); elip(g, 0, 0, r, r * 1.15, '#e83820'); elip(g, 0, 0, r * 0.55, r * 0.9, '#ff9838'); elip(g, 0, 0, r * 0.25, r * 0.4, '#fff0a0'); g.fillStyle = '#c89020'; g.fillRect(-r * 0.6, -r * 1.3, r * 1.2, 2); g.fillRect(-r * 0.6, r * 1.1, r * 1.2, 2); };
phai('denLong', 'Đèn Lồng Lửa', ['#7a1808', '#ff7828', '#ffe890'], [
  d('lacDen', { so: 1 }, null, null, (P, dn) => ban(P, dn, { v: 130, g: -60, t: 0.95, r: 8, no: { r: 30, he: 0.5, mau: '#ff7828' }, hinh: den(6) })),
  d('lacDen', { so: 1, a: [-1.2, 1.1], voi: [8, 17] }, [Q(30, -0.6, 1.4)], null, (P, dn) => chay(P, dn, { n: 5, gap: 17, nhip: 0.07, song: 0.55, he: 1, cao: 10, hinh: (g, k, i) => { for (let j = 0; j < 3; j++) { const h = (14 + (i % 2) * 6) * (1 - k) * (1 - j * 0.28); da(g, [[-6 + j * 4, 0], [-2 + j * 4 + Math.sin(G.t * 20 + i + j) * 2, -h], [2 + j * 4, 0]], ['#ff7828', '#ffb030', '#ffe890'][j]); } } })),
  d('lacDenManh', { so: 2, w: 0.8 }, null, null, (P, dn) => { for (let i = 0; i < 3; i++) ban(P, dn, { goc: -1.0 + i * 0.4, v: 150, t: 1.3, r: 8, duoi: 5, he: 0.8, no: { r: 26, he: 0.4, mau: '#ffb030' }, hinh: den(5) }); }),
]);

// Chuông Đồng — âm trận: vòng quanh người, sóng dội đất, chuông úp
const chuongHinh = (g, m, r) => { da(g, [[-r * 0.55, -r], [r * 0.55, -r], [r * 0.75, 0], [r, r * 0.35], [-r, r * 0.35], [-r * 0.75, 0]], m[1]); vanh(g, 0, -r, r * 0.2, r * 0.2, m[2], 1.6); net(g, [[-r * 0.6, -r * 0.2], [r * 0.6, -r * 0.2]], m[2], 1.2); };
phai('chuong', 'Chuông Trận', ['#6a4808', '#e8b840', '#fff4c0'], [
  d('gongChuong', { so: 1 }, [O(0, -2, 54, { kb: 130 })], (g, k, t, m) => { for (let i = 0; i < 3; i++) { const u = kep(k * 1.5 - i * 0.22, 0, 1); if (u > 0) vanh(g, 0, -2, 56 * u, 46 * u, m[i % 2 + 1], (4 - i) * (1 - t)); } }),
  d('dapAn', { so: 1, a: [-2.4, 1.3] }, [O(20, 14, 20)], null, (P, dn) => { for (const dir of [-1, 1]) chay(P, dn, { dir, n: 4, gap: 24, x0: 26, nhip: 0.08, he: 0.8, r: 19, hinh: (g, k) => { vanh(g, 0, 0, 7 + 10 * k, 16 * (1 - k * 0.5), '#e8b840', 2.4, PI, PI * 2); vanh(g, 0, 0, 4 + 7 * k, 9, '#fff4c0', 1.2, PI, PI * 2); } }); }),
  d('gongChuongManh', { so: 1, w: 1.4, lau: 1.15 }, [O(0, -4, 44)], (g, k, t, m) => vanh(g, 0, -4, 48 * k, 40 * k, m[2], 2 * (1 - t)), (P, dn) => roi(P, dn, 62, { tre: 0.25, cao: 100, r: 30, he: 1.2, rung: 5, trung: { nang: true }, hinh: (g) => chuongHinh(g, ['', '#e8b840', '#fff4c0'], 18), sau: (g, k) => { chuongHinh(g, ['', '#e8b840', '#fff4c0'], 18); vanh(g, 0, 4, 20 + 30 * k, 8, '#fff4c0', 2); } })),
]);

// Ấn Ngọc — ấn quyết: triện nhỏ, ba triện nối đuôi, đại ấn trời giáng
const trien = (g, s, a = 1) => { g.fillStyle = '#0c5040'; g.fillRect(-s, -s, s * 2, s * 2); g.strokeStyle = '#50e0b0'; g.lineWidth = 1.6; g.strokeRect(-s, -s, s * 2, s * 2); net(g, [[-s * 0.55, -s * 0.4], [s * 0.55, -s * 0.4]], '#d0ffee', 1.4); net(g, [[0, -s * 0.4], [0, s * 0.55]], '#d0ffee', 1.4); net(g, [[-s * 0.55, s * 0.2], [s * 0.55, s * 0.55]], '#d0ffee', 1.4); };
const anNen = (g, k) => { g.strokeStyle = '#50e0b0'; g.lineWidth = 2; const s = 14 + 14 * k; g.strokeRect(-s, -3, s * 2, 5); g.strokeRect(-s * 0.6, -6, s * 1.2, 4); };
phai('anNgoc', 'Ấn Quyết', ['#0c5040', '#50e0b0', '#d0ffee'], [
  d('dapAn', { so: 1 }, null, null, (P, dn) => { const m = IK.gan(P.x + P.dir * 60, P.y - 16, 100); roi(P, dn, m ? (m.x - P.x) * P.dir : 52, { tre: 0.14, cao: 60, r: 26, hinh: (g) => trien(g, 9), sau: anNen }); }),
  d('gay', { so: 1, w: 0.7 }, null, null, (P, dn) => { const chung = new Set(); for (let i = 0; i < 3; i++) sau(i * 0.09, () => roi(P, dn, 38 + i * 40, { tre: 0.13, cao: 45, r: 24, he: 1, chung, hinh: (g) => trien(g, 7), sau: anNen })); }),
  d('dapAnManh', { so: 1, w: 1.5, lau: 1.2 }, null, null, (P, dn) => roi(P, dn, 56, { tre: 0.3, cao: 120, r: 46, he: 1, rung: 6, trung: { nang: true }, hinh: (g, k) => { trien(g, 14 + 6 * k); vanh(g, 0, 0, 30 - 8 * k, 30 - 8 * k, '#d0ffee', 1); }, sau: (g, k) => { anNen(g, k * 2); trien(g, 20 * (1 - k * 0.4)); } })),
]);

// Chùy Đá — địa chấn: quật ngang đẩy văng, nện nứt đất chạy xa
const gai = (col, col2) => (g, k, i) => { const h = (16 + (i % 2) * 8) * Math.sin(Math.min(1, k * 2.2) * PI * 0.5); da(g, [[-10, 1], [-5, -h * 0.6], [0, -h], [4, -h * 0.45], [10, 1]], col); da(g, [[-4, 0], [0, -h], [2, 0]], col2); };
phai('chuyDa', 'Địa Chấn', ['#3a4438', '#98a890', '#e8f0d8'], [
  d('quet', { a: [3.1, -0.3], voi: [3, 18], lau: 1.1, ng: [-0.4, 0.5] }, [Q(52, -0.9, 0.9, { kb: 320, bay: 80 })], (g, k, t, m) => { liem(g, 50, -1.4, -1.4 + 2.4 * k, 22 * (1 - t), m[0]); liem(g, 52, -1.4, -1.4 + 2.4 * k, 6, m[1]); const [x, y] = diemCung(46, -1.4 + 2.4 * k); elip(g, x, y, 9, 9, m[1]); elip(g, x - 2, y - 2, 4, 4, m[2]); }),
  d('nenLon', { w: 1.6, lau: 1.15 }, [O(34, 8, 28, { choang: 0.8 })], (g, k, t, m) => { vanh(g, 34, 18, 34 * k, 6, m[2], 3 * (1 - t)); }, (P, dn) => chay(P, dn, { n: 5, gap: 20, x0: 52, nhip: 0.07, he: 0.6, song: 0.45, trung: { kb: 40 }, hinh: gai('#98a890', '#e8f0d8') })),
]);

// Kích Thiên — phương thiên kích: chẻ trên, quét lưỡi nguyệt, đâm vọt lên trời
phai('kich', 'Phương Thiên Kích', ['#283058', '#90a8e8', '#f0f4ff'], [
  d('nen', { a: [-2.9, 0.35], dat: false, lau: 0.85, tu: 0.36 }, [Q(68, -1.6, 0.5)], (g, k, t, m) => { liem(g, 66, -1.9, -1.9 + 2.4 * k, 6, m[1]); const [x, y] = diemCung(62, -1.9 + 2.4 * k); liem(g, 13, k * 3 - 2, k * 3 + 1.2, 7, m[2], x, y, 1); }),
  d('quet', { a: [-3.0, 0.1], lau: 1.05 }, [Q(62, -2.9, 0.6, { kb: 160 })], (g, k, t, m) => { liem(g, 58, -PI, -PI + 3.6 * k, 20 * (1 - t), m[0]); liem(g, 61, -PI, -PI + 3.6 * k, 5, m[2]); }),
  d('boCao', { a: [1.9, -1.55], voi: [2, 20], bat: 26, w: 1.5, lau: 1.1 }, [T(4, 40, -38, 42, { bay: 300 })], (g, k, t, m) => { const y = 14 - 90 * k; da(g, [[8, 16], [18, y + 14], [24, y], [30, y + 14], [40, 16]], m[0]); da(g, [[18, 16], [24, y], [30, 16]], m[1]); liem(g, 11, PI * 0.15, PI * 0.85, 5, m[2], 24, y + 8, 1); for (let i = 0; i < 3; i++) net(g, [[6 + i * 18, 16], [6 + i * 18, y + 30 + i * 6]], m[2], 1); }),
]);

// Côn Nhị Khúc — quay đĩa: vụt liên tiếp, vòng số 8, đập thốc
const khuc = (g, x, y, a, m) => { const c = Math.cos(a) * 8, s = Math.sin(a) * 8; net(g, [[x - c, y - s], [x + c, y + s]], m[1], 4); net(g, [[x - c, y - s], [x + c, y + s]], m[2], 1); };
phai('nhiKhuc', 'Nhị Khúc Liên Hoàn', ['#5a3008', '#e0a050', '#fff0c8'], [
  d('chemXuong', { a: [-2.8, 0.4], lau: 0.8 }, [Q(42, -1.8, 0.8, { kb: 25 })], (g, k, t, m) => { liem(g, 38, -2.4, -2.4 + 3 * k, 3, m[1]); for (let i = 0; i < 3; i++) { const a = -2.4 + 3 * Math.max(0, k - i * 0.13), [x, y] = diemCung(38, a); g.globalAlpha *= 0.8; khuc(g, x, y, a * 3, m); } }),
  d('quet', { a: [2.9, -0.4], lau: 0.8 }, [Q(42, -0.9, 1.3, { kb: 25 })], (g, k, t, m) => { const a = 1.8 - 3 * k, [x, y] = diemCung(38, a); liem(g, 38, 1.8, a, 3, m[1]); khuc(g, x, y, a * 4, m); }),
  d('hat', { a: [2.2, -2.2], lan: 3, w: 0.45, lau: 1.1 }, [Q(42, -1.6, 1.6, { kb: 8 })], (g, k, t, m) => { const p = []; for (let i = 0; i <= 24; i++) { const u = i / 24 * k * 9; p.push([24 + Math.sin(u) * 18, -2 + Math.sin(u * 2) * 15]); } net(g, p.slice(-10), m[1], 2); khuc(g, ...p[p.length - 1], k * 30, m); }),
  d('xoayTron', { bat: 12, w: 1.3, luot: [120, 150] }, [O(10, -4, 44, { bay: 130 })], (g, k, t, m) => { for (let i = 0; i < 3; i++) { const a = k * 14 + i * 2.1; liem(g, 40, a - 1.2, a, 3, m[1]); const [x, y] = diemCung(40, a); khuc(g, x, y, a * 2, m); } }),
]);

// Thương Thăng Long — thương rồng: đâm, rồng uốn quét, lao hoá rồng
const rong = (g, xa, y, k, t, m) => { const p = []; for (let i = 0; i <= 16; i++) { const u = i / 16; p.push([u * xa * k, y + Math.sin(u * 9 - k * 7) * 9 * u]); } p.forEach((q, i) => i && net(g, [p[i - 1], q], m[1], (2 + i * 0.45) * (1 - t))); const [x, yy] = p[16]; da(g, [[x - 4, yy - 8], [x + 14, yy - 2], [x + 6, yy + 1], [x + 12, yy + 6], [x - 4, yy + 7]], m[1]); elip(g, x + 3, yy - 3, 1.8, 1.8, m[2]); net(g, [[x - 2, yy - 7], [x - 12, yy - 15]], m[2], 1.6); net(g, [[x + 4, yy - 6], [x - 3, yy - 17]], m[2], 1.6); };
phai('thangLong', 'Long Thương', ['#065848', '#30d8a8', '#ffe890'], [
  d('dam', { a: [0.1, -0.1], voi: [-4, 22] }, [T(14, 72, -4, 8)], (g, k, t, m) => { net(g, [[14, -4], [74 * k, -4]], m[2], 2 * (1 - t)); for (let i = 0; i < 3; i++) liem(g, 6 + i * 3, -1.2, 1.2, 3, m[1], 30 + i * 16 * k, -4, 1); }),
  d('quet', { a: [2.9, -0.5], lau: 1.05 }, [T(-28, 64, -4, 22)], (g, k, t, m) => rong(g, 62, -2, k, t, m)),
  d('damLao', { luot: [0, 340], w: 1.5, lau: 1.2 }, [T(6, 92, -6, 15, { kb: 200 })], (g, k, t, m) => { rong(g, 88, -6, k, t, m); vanh(g, 20, -6, 6, 18 * k, m[2], 1.4 * (1 - t)); vanh(g, 44, -6, 5, 13 * k, m[2], 1); }),
]);

// Búa Đôi Lôi — lôi chùy: nện phóng điện, lốc sét
phai('buaLoi', 'Lôi Chùy', ['#283868', '#70a8ff', '#fff890'], [
  d('chemXuong', { a: [-2.9, 1.2], lau: 1.0, giu: true }, [O(32, 8, 24, { choang: 0.4 })], (g, k, t, m) => { if (k > 0.5) { for (let i = 0; i < 4; i++) zic(g, 32, 14, 32 + Math.cos(-PI + i * 1.05) * 34, 14 + Math.sin(-PI + i * 1.05) * 30, m[2], 2 * (1 - t)); elip(g, 32, 14, 10 * (1 - t), 7 * (1 - t), m[1]); } liem(g, 36, -2.2, -2.2 + 3 * k, 9, m[0]); }),
  d('boCao', { lan: 2, w: 0.8, a: [-3.2, 2.8], xoay: 2, lau: 1.15 }, [O(0, -6, 44, { bay: 120 })], (g, k, t, m) => { for (let i = 0; i < 2; i++) liem(g, 40, i * PI + k * 10, i * PI + k * 10 + 2, 9, m[1]); for (let i = 0; i < 4; i++) { const a = k * 10 + i * 1.6; zic(g, 0, -6, Math.cos(a) * 46, -6 + Math.sin(a) * 34, m[2], 1.4 * (1 - t), 5, 5); } }),
]);

// Quyền Võ Vật — quyền cước: đấm thẳng, móc, đá bổng, đá tảo
const nam = (g, x, y, r, m) => { elip(g, x, y, r, r * 0.8, m[1]); elip(g, x + r * 0.3, y - 1, r * 0.45, r * 0.35, m[2]); for (let i = 0; i < 3; i++) net(g, [[x - r - 8 - i * 3, y - 5 + i * 5], [x - r, y - 5 + i * 5]], m[0], 1.4); };
phai('songQuyen', 'Quyền Cước', ['#801808', '#ff6848', '#ffe0c0'], [
  d('dam', { a: [0.0, 0.0], voi: [0, 22], lau: 0.75 }, [T(4, 34, -10, 9, { kb: 20 })], (g, k, t, m) => nam(g, 8 + 26 * k, -10, 6 * (1 - t), m)),
  d('dam', { a: [0.4, -0.15], voi: [-2, 24], lau: 0.75, ng: [-0.3, 0.55] }, [T(4, 38, 0, 9, { kb: 30 })], (g, k, t, m) => { nam(g, 8 + 30 * k, 0, 7.5 * (1 - t), m); vanh(g, 38, 0, 4, 9 * k, m[2], 1.2 * (1 - t)); }),
  d('hat', { a: [1.8, -1.6], voi: [6, 16], bat: 14 }, [T(2, 32, -18, 24, { bay: 220 })], (g, k, t, m) => { liem(g, 30, 1.4, 1.4 - 2.9 * k, 10 * (1 - t), m[1]); const [x, y] = diemCung(28, 1.4 - 2.9 * k); elip(g, x, y, 6, 5, m[2]); }),
  d('quet', { a: [3.0, 0.0], voi: [3, 20], luot: [0, 190], bat: 10, w: 1.5, lau: 1.1 }, [Q(46, -0.9, 0.9, { kb: 300 })], (g, k, t, m) => { liem(g, 44, -2.6, -2.6 + 3.4 * k, 12, m[0]); liem(g, 44, -2.6, -2.6 + 3.4 * k, 5, m[1]); if (k > 0.7) sao(g, 42, 0, 15 * (1 - t), m[2], 0.3, 7); }),
]);

// Móc Câu Dây — ngư ông: quăng câu, giật người tới, quay chì
phai('mocDay', 'Câu Kéo', ['#203c50', '#68b8d8', '#e0f8ff'], [
  d('quatDay', { a: [-3.0, -0.2], voi: [4, 20] }, [O(80, -6, 15, { keo: 320 }), T(20, 72, -6, 4, { kb: 0 })], (g, k, t, m) => { const x = 82 * k; net(g, [[8, -12], [x * 0.5, -34 * (1 - k) - 6], [x, -6]], m[2], 0.9); moc_(g, x, -5, m, 7); vanh(g, x, -6, 12 * (1 - k), 12 * (1 - k), m[1], 1); }),
  d('keo', { luot: [0, 300], lau: 0.95 }, [T(0, 46, 0, 14, { kb: 150 })], (g, k, t, m) => { net(g, [[84, -10], [10, -4]], m[2], 0.9 * (1 - k)); for (let i = 0; i < 4; i++) net(g, [[-12 - i * 8, -14 + i * 8], [4 - i * 4, -14 + i * 8]], m[1], 1.4); da(g, [[16, -9], [44 * k + 14, 0], [16, 9]], m[1]); }),
  d('quatVong', { a: [-3.6, 2.7], lan: 2, w: 0.8, lau: 1.2 }, [Q(60, -3.6, 0.6)], (g, k, t, m) => { const a = -3.5 + 4.1 * k, [x, y] = diemCung(56, a); liem(g, 56, -3.5, a, 2.5, m[1]); net(g, [[0, -4], [x, y]], m[2], 0.9); elip(g, x, y, 6, 6, m[0]); vanh(g, x, y, 6, 6, m[2], 1.2); }),
]);

// Bút Trận — trận đồ: vẽ vòng tròn, gạch chéo, mở bát quái
const bagua = (g, x, y, r, goc, m, w) => { const p = []; for (let i = 0; i <= 8; i++) p.push([x + Math.cos(goc + i * PI / 4) * r, y + Math.sin(goc + i * PI / 4) * r * 0.85]); net(g, p, m, w); for (let i = 0; i < 8; i++) { const a = goc + i * PI / 4 + PI / 8, c = Math.cos(a), s = Math.sin(a) * 0.85; net(g, [[x + c * r * 0.62 - s * 5, y + s * r * 0.62 + c * 4], [x + c * r * 0.62 + s * 5, y + s * r * 0.62 - c * 4]], m, w); } };
phai('butTran', 'Trận Đồ', ['#084838', '#3fcf98', '#d8ffe8'], [
  d('quet', { a: [-2.8, 2.6], xoay: 1, lau: 1.05 }, [O(24, -6, 30)], (g, k, t, m) => { vanh(g, 26, -6, 28, 24, m[1], 3.4 * (1 - t), -PI / 2, -PI / 2 + PI * 2 * k); const [x, y] = diemCung(28, -PI / 2 + PI * 2 * k, 26, -6); elip(g, x, y, 3.6, 3.6, m[2]); }),
  d('hat', { a: [1.5, -1.3], lan: 2, w: 0.65 }, [Q(56, -0.8, 0.8)], (g, k, t, m) => { vetKiem(g, 14, -26, 56, 16, kep(k * 2, 0, 1), t, m, 4); if (k > 0.5) vetKiem(g, 14, 16, 56, -26, k * 2 - 1, t, m, 4); elip(g, 35, -5, 4 * (1 - t), 4 * (1 - t), m[2]); }),
  d('xoayTron', { w: 1.4, lau: 1.25, lan: 2 }, [O(0, 4, 58)], (g, k, t, m) => { bagua(g, 0, 8, 58 * k, k * 2, m[1], 2 * (1 - t)); bagua(g, 0, 8, 34 * k, -k * 3, m[2], 1.2); for (let i = 0; i < 8; i++) { const [x, y] = diemCung(58 * k, k * 2 + i * PI / 4, 0, 8); net(g, [[x, y], [x, y - 22 * (1 - t)]], m[2], 1.4); } }),
]);

// Dải Lụa — vũ điệu: lụa uốn sóng, xoáy tròn ốc, hai dải toả hai bên
const lua = (g, pts, m, t) => { net(g, pts, m[0], 7 * (1 - t)); net(g, pts, m[1], 4 * (1 - t)); net(g, pts.map(([x, y]) => [x, y - 1.5]), m[2], 1.2); };
phai('daiLua', 'Vũ Lụa', ['#8a1850', '#ff78b0', '#ffe4f0'], [
  d('quatDay', { a: [-2.2, 0.5] }, [T(8, 80, 0, 16, { kb: 20 })], (g, k, t, m) => { const p = []; for (let i = 0; i <= 22; i++) { const u = i / 22; p.push([8 + u * 74 * k, Math.sin(u * 11 - k * 9) * 13 * u]); } lua(g, p, m, t); }),
  d('quetNguoc', { a: [1.6, -2.0], lan: 3, w: 0.5, lau: 1.15 }, [O(44, -6, 28, { bay: 110 })], (g, k, t, m) => { const p = []; for (let i = 0; i <= 40; i++) { const u = i / 40 * k, a = u * 17; p.push([44 + Math.cos(a) * 28 * u, -6 + Math.sin(a) * 24 * u]); } lua(g, p, m, t); }),
  d('quatVong', { lan: 2, w: 0.8, lau: 1.2 }, [T(-60, 60, -12, 22, { keo: 110 })], (g, k, t, m) => { for (const s of [-1, 1]) { const p = []; for (let i = 0; i <= 18; i++) { const u = i / 18; p.push([s * u * 60 * k, -12 + Math.sin(u * 8 + s * G.t * 14) * 16 * (1 - u * 0.4)]); } lua(g, p, m, t); } }),
]);

// Đại Đao — trảm mã: một nhát bổ cực nặng, một nhát quét rộng chậm
phai('daiDao', 'Khai Sơn Đao', ['#283048', '#a8c0f0', '#ffffff'], [
  d('nenLon', { dat: false, w: 1.3, lau: 1.1 }, [Q(58, -1.9, 1.3, { ha: 300, kb: 120 })], (g, k, t, m) => { liem(g, 56, -2.5, -2.5 + 3.8 * k, 28 * (1 - t), m[0]); liem(g, 60, -2.5, -2.5 + 3.8 * k, 13 * (1 - t), m[1]); liem(g, 62, -2.5, -2.5 + 3.8 * k, 3, m[2]); if (k > 0.85) { net(g, [[40, 18], [52, 8], [48, 0]], m[2], 2 * (1 - t)); net(g, [[46, 18], [66, 12]], m[2], 2 * (1 - t)); } }),
  d('quet', { a: [3.4, -0.6], voi: [1, 19], lau: 1.15, ng: [-0.45, 0.55] }, [Q(64, -0.55, 0.55, { kb: 300 }), T(-40, 30, -2, 14)], (g, k, t, m) => { liem(g, 64, PI * 0.85, PI * 0.85 - PI * 1.1 * k, 16 * (1 - t), m[1], 0, -2, 0.42); liem(g, 66, PI * 0.85, PI * 0.85 - PI * 1.1 * k, 4, m[2], 0, -2, 0.42); }),
]);

// Song Phủ — cối xay: hai rìu quay như cối, xoáy trên không
const riuQ = (g, x, y, a, m) => { g.save(); g.translate(x, y); g.rotate(a); net(g, [[-9, 0], [8, 0]], m[0], 2.4); da(g, [[4, -8], [11, -5], [11, 5], [4, 8], [6, 0]], m[1]); net(g, [[11, -5], [11, 5]], m[2], 1.4); g.restore(); };
phai('songPhu', 'Cối Xay Rìu', ['#501808', '#ff8038', '#ffe8b0'], [
  d('chemXuong', { a: [-2.4, 1.0], lan: 2, w: 0.6 }, [Q(40, -1.8, 1.2, { kb: 40 })], (g, k, t, m) => { for (let i = 0; i < 2; i++) { const u = kep(k * 1.5 - i * 0.4, 0, 1); liem(g, 36 - i * 9, -2.2, -2.2 + 3.4 * u, 9, m[1 + i]); riuQ(g, ...diemCung(36 - i * 9, -2.2 + 3.4 * u), u * 9, m); } }),
  d('hat', { a: [2.4, -2.0], bat: 24, lan: 2, w: 0.6 }, [O(16, -22, 28, { bay: 190 })], (g, k, t, m) => { for (const s of [-1, 1]) { const x = 16 + s * 14 * Math.cos(k * 8), y = 10 - 50 * k + s * 8; riuQ(g, x, y, k * 18 * s, m); vanh(g, x, y, 12, 12, m[1], 1); } }),
  d('xoayTron', { lan: 4, w: 0.42, lau: 1.4, luot: [90, 110] }, [O(0, -2, 40, { keo: 60 })], (g, k, t, m) => { const a = k * 26; vanh(g, 0, -2, 38, 26, m[1], 2); for (let i = 0; i < 2; i++) { const b = a + i * PI; riuQ(g, Math.cos(b) * 36, -2 + Math.sin(b) * 24, b + 1.6, m); liem(g, 38, b - 1.6, b, 6, m[2], 0, -2, 0.68); } }),
]);

// Khăn Rằn Võ — khăn thấm nước: quất chớp, đá xoáy, xoắn khăn quật
const karo = (g, x0, y0, x1, y1, w, t) => { net(g, [[x0, y0], [x1, y1]], '#f0ece0', w * (1 - t)); for (let i = 1; i < 7; i++) if (i % 2) { const x = tron(x0, x1, i / 7), y = tron(y0, y1, i / 7); elip(g, x, y, w * 0.38, w * 0.38, '#282428'); } };
phai('khanRan', 'Khăn Quất', ['#302830', '#c8c0b0', '#ffffff'], [
  d('quatDay', { a: [-2.0, -0.1], lau: 0.8 }, [O(50, -8, 14, { choang: 0.25, kb: 40 }), T(4, 42, -6, 8)], (g, k, t, m) => { karo(g, 6, -8, 6 + 44 * k, -8 + Math.sin(k * PI) * -8, 5, t); if (k > 0.85) sao(g, 52, -8, 11 * (1 - t), m[2], 0.5, 8); }),
  d('dam', { a: [1.6, -0.3], voi: [3, 17], xoay: 1, luot: [0, 170], lau: 0.9 }, [Q(40, -1.0, 1.0, { kb: 200 })], (g, k, t, m) => { liem(g, 34, -PI, -PI + 4.4 * k, 9, m[1]); liem(g, 24, -PI + 0.6, -PI + 0.6 + 4 * k, 5, m[2]); elip(g, ...diemCung(32, -PI + 4.4 * k), 6, 4.5, m[0]); }),
  d('quet', { a: [3.1, -0.2], lan: 2, w: 0.7, lau: 1.1 }, [T(-20, 56, -4, 16, { keo: 90 })], (g, k, t, m) => { const p = []; for (let i = 0; i <= 20; i++) { const u = i / 20 * k; p.push([4 + u * 56, -4 + Math.sin(u * 20) * 9 * (1 - u)]); } net(g, p, m[1], 5 * (1 - t)); net(g, p.map(([x, y]) => [x, -8 - y]), m[0], 2.4); }),
]);

// Đàn Bầu — âm ba: ba làn sóng âm dây rung, tấu khúc toả
const not_ = (g, col, s = 1) => { elip(g, -2 * s, 2 * s, 3.4 * s, 2.6 * s, col, -0.4); net(g, [[1 * s, 2 * s], [1 * s, -8 * s], [5 * s, -5 * s]], col, 1.4); };
phai('danBauAm', 'Âm Ba', ['#12405c', '#70c8f0', '#f0fcff'], [
  d('gay', { so: 1.3 }, null, null, (P, dn) => { for (const s of [-1, 1]) ban(P, dn, { v: 230, t: 0.7, xuyen: 3, tuong: true, r: 8, he: 0.75, buoc: (v, dt) => { v.vy = Math.cos(v.tuoi * 15) * 160 * s; }, hinh: (g, v) => { g.rotate(-Math.atan2(v.vy, v.vx)); not_(g, s > 0 ? '#70c8f0' : '#f0fcff'); vanh(g, -6, 0, 3, 6, '#70c8f0', 1, -1.2, 1.2); } }); }),
  d('gongChuongManh', { so: 1, a: [-1.6, -1.9], voi: [6, 12], w: 1.3 }, null, null, (P, dn) => { for (let i = 0; i < 3; i++) sau(i * 0.09, () => ban(P, dn, { v: 210, t: 0.7, xuyen: 9, tuong: true, r: 12 + i * 3, he: 0.5, hinh: (g) => { for (let j = 0; j < 2; j++) vanh(g, -j * 7, 0, 7 + i * 2, 15 + i * 4, j ? '#70c8f0' : '#f0fcff', 2 - j * 0.7, -1.1, 1.1); } })); }),
]);

// Côn Tam Khúc — ba khúc vươn xa: chẻ, quật vòng cung, xoay chắn
const tamKhuc = (g, pts, m) => pts.forEach((p, i) => { if (!i) return; const q = pts[i - 1]; net(g, [[tron(q[0], p[0], 0.12), tron(q[1], p[1], 0.12)], [tron(q[0], p[0], 0.88), tron(q[1], p[1], 0.88)]], i % 2 ? m[1] : m[0], 4.4); net(g, [q, p], m[2], 0.8); });
phai('conTamKhuc', 'Tam Khúc', ['#6a2810', '#e89060', '#ffe8d0'], [
  d('quet', { a: [-2.7, 0.5], voi: [5, 19] }, [Q(62, -1.8, 0.7)], (g, k, t, m) => { const a = -2.3 + 2.8 * k; tamKhuc(g, [[2, -4], diemCung(22, a + 0.5 * (1 - k)), diemCung(42, a), diemCung(62, a - 0.5 * (1 - k))], m); liem(g, 62, -2.3, a, 4, m[1]); }),
  d('quetNguoc', { a: [2.4, -0.3], voi: [4, 20], lau: 1.05 }, [T(4, 64, 8, 14, { bay: 150 })], (g, k, t, m) => { tamKhuc(g, [[4, 2], [22, 2 + 16 * (1 - k)], [42, 14 - 4 * k], [62 * Math.max(0.5, k), 14 - 16 * k]], m); vanh(g, 34, 14, 32 * k, 6, m[2], 1.4 * (1 - t)); }),
  d('quatVong', { lan: 3, w: 0.5, lau: 1.25 }, [O(6, -6, 48, { kb: 50 })], (g, k, t, m) => { const a = k * 20; tamKhuc(g, [[6, -6], diemCung(17, a, 6, -6), diemCung(32, a - 0.6, 6, -6), diemCung(46, a - 1.2, 6, -6)], m); liem(g, 46, a - 3.4, a - 1.2, 5, m[1], 6, -6); }),
]);

// ═════════ BẮN XA ═════════
const ten = (col, col2, l = 16) => (g) => { net(g, [[-l, 0], [2, 0]], col, 1.6); da(g, [[6, 0], [0, -3], [0, 3]], col2); net(g, [[-l, 0], [-l - 4, -3]], col2, 1); net(g, [[-l, 0], [-l - 4, 3]], col2, 1); };
// Nỏ Gỗ — chắc tay: một mũi mạnh, hai mũi chụm, cọc xuyên đẩy lùi
phai('noGo', 'Nỏ Cọc', ['#4a2c10', '#c89058', '#f0e0c0'], [
  d('banNo', { so: 1 }, null, null, (P, dn) => ban(P, dn, { v: 420, t: 0.4, hinh: ten('#c89058', '#f0e0c0', 12) })),
  d('banNo', { so: 2, w: 0.6, ng: [0.1, -0.12] }, null, null, (P, dn) => { for (const s of [-1, 1]) ban(P, dn, { y: s * 4, goc: -s * 0.05, v: 400, t: 0.45, hinh: ten('#c89058', '#f0e0c0', 10) }); }),
  d('banNoManh', { so: 1, w: 1.6, lau: 1.15, luot: [0, -90] }, null, null, (P, dn) => { ban(P, dn, { v: 340, t: 0.6, xuyen: 6, r: 9, trung: { kb: 300 }, hinh: (g) => { da(g, [[14, 0], [4, -6], [-14, -4], [-14, 4], [4, 6]], '#8a5c30'); da(g, [[14, 0], [4, -6], [4, 6]], '#f0e0c0'); net(g, [[-14, 0], [-28, 0]], '#c89058', 2); } }); IK.rungMan(2); }),
]);
// Nỏ Liên Châu — xả đạn: ba phát nối nhau, chùm loe, mưa tên
phai('noLien', 'Liên Châu', ['#7a3c08', '#ff9a40', '#ffe8b8'], [
  d('banNo', { so: 2.2, w: 0.45 }, null, null, (P, dn) => { for (let i = 0; i < 3; i++) sau(i * 0.055, () => ban(P, dn, { y: (i - 1) * 3, v: 460, t: 0.36, hinh: (g) => { net(g, [[-9, 0], [3, 0]], '#ff9a40', 1.8); elip(g, 3, 0, 1.8, 1.8, '#ffe8b8'); } })); }),
  d('banNo', { so: 2.2, w: 0.45, a: [0.3, 0.1] }, null, null, (P, dn) => { for (let i = 0; i < 4; i++) ban(P, dn, { goc: -0.18 + i * 0.12, v: 400, t: 0.34, he: 1, hinh: ten('#ff9a40', '#ffe8b8', 7) }); }),
  d('banNoManh', { so: 3, w: 0.45, a: [-0.6, -0.8], lau: 1.2, ng: [-0.1, -0.3] }, null, null, (P, dn) => { for (let i = 0; i < 7; i++) sau(i * 0.035, () => ban(P, dn, { goc: -0.75 + (i % 3) * 0.1, v: 290 + i * 14, g: 640, t: 1.1, hinh: ten('#ffb860', '#ffe8b8', 8) })); }),
]);
// Cung Tre — cầu vồng: bắn thẳng căng, bắn vọng, tên chẻ ba giữa đường
phai('cung', 'Thần Xạ', ['#6a5008', '#ffd860', '#fffbe0'], [
  d('cung', { so: 1 }, null, null, (P, dn) => ban(P, dn, { v: 520, t: 0.6, xuyen: 2, hinh: (g) => { ten('#e8c060', '#fffbe0', 20)(g); net(g, [[-34, 0], [-18, 0]], '#ffd860', 0.8); } })),
  d('cung', { so: 1, a: [-0.7, -0.75], ng: [-0.2, -0.35] }, null, null, (P, dn) => ban(P, dn, { goc: -0.72, v: 390, g: 560, t: 1.3, he: 1, xuyen: 3, r: 8, hinh: ten('#e8c060', '#ffd860', 18), no: { r: 22, he: 0.4, mau: '#ffd860' } })),
  d('cungManh', { so: 2, w: 0.75 }, null, null, (P, dn) => ban(P, dn, { v: 380, t: 0.7, xuyen: 3, r: 8, hinh: (g) => { ten('#ffd860', '#ffffff', 22)(g); elip(g, 0, 0, 8, 3, 'rgba(255,216,96,.35)'); }, buoc: (v) => { if (v.tuoi > 0.16 && !v.che) { v.che = true; for (const s of [-1, 1]) sau(0, () => IK.banNguoi({ x: v.x, y: v.y, vx: v.vx, vy: s * 130, t: 0.45, r: 6, xuyen: 2, kieu: 'rieng', sat: v.sat * 0.7, khiTrung: v.khiTrung, veRieng: ten('#ffd860', '#fffbe0', 14) })); } } })),
]);
// Ná Cao Su — sỏi nảy: viên nảy đất, viên nảy tường, tảng đá lăn
const soi = (r) => (g, v) => { g.rotate(v.tuoi * 14); da(g, [[-r, -r * 0.4], [-r * 0.3, -r], [r * 0.8, -r * 0.6], [r, r * 0.3], [r * 0.2, r], [-r * 0.8, r * 0.6]], '#a8a098'); elip(g, -r * 0.3, -r * 0.35, r * 0.35, r * 0.3, '#e0dcd0'); };
phai('na', 'Sỏi Nảy', ['#48443c', '#b8b0a0', '#f0ece0'], [
  d('na', { so: 1 }, null, null, (P, dn) => ban(P, dn, { goc: -0.08, v: 320, g: 560, nay: 3, t: 1.2, xuyen: 2, hinh: soi(3.4) })),
  d('na', { so: 1, a: [0.5, 0.45], voi: [8, 15], ng: [0.1, 0.25] }, null, null, (P, dn) => ban(P, dn, { goc: 0.55, v: 360, g: 320, nay: 3, t: 1.0, xuyen: 2, hinh: soi(3) })),
  d('na', { so: 1, a: [-0.45, -0.45], ng: [-0.2, -0.3] }, null, null, (P, dn) => { for (const goc of [-0.5, -0.15]) ban(P, dn, { goc, v: 280, g: 620, nay: 1, t: 1.0, hinh: soi(3) }); }),
  d('naManh', { so: 1, w: 1.5, lau: 1.15 }, null, null, (P, dn) => ban(P, dn, { v: 200, g: 500, nay: 4, t: 1.4, r: 11, xuyen: 6, trung: { kb: 200 }, hinh: soi(9) })),
]);
// Ống Xì Đồng — độc châm: một kim cực nhanh, ba kim chụm, đám khói độc
const kim = (g) => { net(g, [[-11, 0], [6, 0]], '#d8ffb0', 1); elip(g, -12, 0, 3, 2.4, '#60a830'); };
phai('ong', 'Độc Châm', ['#285008', '#90e050', '#e8ffd0'], [
  d('thoi', { so: 1, lau: 0.85 }, null, null, (P, dn) => ban(P, dn, { v: 540, t: 0.35, r: 4, hinh: kim })),
  d('thoi', { so: 2.4, w: 0.45, a: [0.15, 0.05] }, null, null, (P, dn) => { for (const goc of [-0.14, 0, 0.14]) ban(P, dn, { goc, v: 430, t: 0.4, r: 4, hinh: kim }); }),
  d('thoiManh', { so: 2, w: 0.55, lau: 1.2 }, null, null, (P, dn) => ban(P, dn, { v: 130, t: 1.0, xuyen: 99, r: 19, tuong: true, buoc: (v) => { v.vx *= 0.965; if (Math.floor(v.tuoi / 0.3) !== v.dot) { v.dot = Math.floor(v.tuoi / 0.3); v.trung.clear(); } }, hinh: (g, v) => { for (let i = 0; i < 7; i++) { const a = i * 0.9 + v.tuoi * 3, r = 6 + v.tuoi * 13; elip(g, Math.cos(a) * r * 0.8, Math.sin(a) * r * 0.55, 7 - v.tuoi * 3, 6 - v.tuoi * 3, i % 2 ? 'rgba(144,224,80,.55)' : 'rgba(90,150,40,.6)'); } } })),
]);
// Sáo Trúc — khúc nhạc: nốt đơn lượn sóng, nốt đôi bay chéo, vòng hoà âm
phai('sao', 'Khúc Sáo', ['#14586a', '#8fd8e8', '#f0fdff'], [
  d('thoi', { so: 1 }, null, null, (P, dn) => ban(P, dn, { v: 200, t: 0.95, xuyen: 3, tuong: true, r: 8, buoc: (v) => { v.vy = Math.sin(v.tuoi * 13) * 130; }, hinh: (g, v) => { g.rotate(-Math.atan2(v.vy, v.vx)); not_(g, '#8fd8e8', 1.2); } })),
  d('thoi', { so: 1.4, w: 0.7, a: [-0.5, -0.4] }, null, null, (P, dn) => { for (const goc of [-0.42, 0.3]) ban(P, dn, { goc, v: 230, t: 0.6, xuyen: 2, tuong: true, buoc: (v, dt) => { v.vy -= v.vy * dt * 4; }, hinh: (g, v) => { g.rotate(-Math.atan2(v.vy, v.vx)); not_(g, '#f0fdff'); not_(g, '#8fd8e8', 0.6); } }); }),
  d('thoiManh', { so: 1, w: 1.3 }, [O(0, -4, 40)], (g, k, t, m) => vanh(g, 0, -4, 44 * k, 36 * k, m[1], 2 * (1 - t)), (P, dn) => ban(P, dn, { v: 150, t: 0.9, xuyen: 9, tuong: true, r: 16, hinh: (g, v) => { g.rotate(-Math.atan2(v.vy, v.vx) + v.tuoi * 5); vanh(g, 0, 0, 14, 14, '#8fd8e8', 1.6); for (let i = 0; i < 4; i++) { g.save(); g.rotate(i * PI / 2); g.translate(14, 0); not_(g, '#f0fdff', 0.8); g.restore(); } } })),
]);
// Đàn Nguyệt — tiếng trăng: lưỡi nguyệt âm bay thẳng, cặp nguyệt cắt chéo
phai('dan', 'Nguyệt Âm', ['#6a3808', '#e8a860', '#ffeccc'], [
  d('gay', { so: 1 }, null, null, (P, dn) => ban(P, dn, { v: 260, t: 0.6, xuyen: 4, r: 11, tuong: true, hinh: (g, v) => { const r = 9 + v.tuoi * 12; liem(g, r, -1.4, 1.4, 6, '#e8a860', -r * 0.5, 0, 1.2); liem(g, r + 1, -1.1, 1.1, 2, '#ffeccc', -r * 0.5, 0, 1.2); } })),
  d('gayManh', { so: 2, w: 0.75, a: [-2.2, -1.3] }, [O(0, -4, 34)], (g, k, t, m) => { for (let i = 0; i < 8; i++) { const a = i * PI / 4; net(g, [diemCung(12, a), diemCung(12 + 24 * k, a)], m[2], 1.4 * (1 - t)); } }, (P, dn) => { for (const s of [-1, 1]) ban(P, dn, { goc: s * 0.55, v: 260, t: 0.7, xuyen: 6, r: 10, tuong: true, buoc: (v, dt) => { v.vy -= s * 420 * dt; }, hinh: (g) => { liem(g, 11, -2.2, 2.2, 7, '#ffd890', 0, 0, 1); elip(g, -3, 0, 3, 3, '#fff6e0'); } }); }),
]);
// Lao Tre — phóng lao: lao xiên cắm đất, phóng thẳng, lao rơi từ trời
const laoH = (g) => { net(g, [[-18, 0], [10, 0]], '#8aa838', 2.6); da(g, [[20, 0], [9, -4], [9, 4]], '#e0ecf0'); net(g, [[-12, 0], [-18, -5]], '#c8382c', 1.4); net(g, [[-9, 0], [-15, 5]], '#c8382c', 1.4); };
phai('lao', 'Phóng Lao', ['#304808', '#90b848', '#e8f8c0'], [
  d('nemLao', { so: 1 }, null, null, (P, dn) => ban(P, dn, { goc: -0.34, v: 350, g: 520, t: 1.3, xuyen: 3, r: 7, hinh: laoH, trung: { kb: 180 }, het: (v) => { const x = v.x, y = v.y, a = Math.atan2(v.vy, v.vx); IK.vfx({ dur: 0.8, ve(g, o) { g.globalAlpha = Math.min(1, (o.dur - o.t) * 3); g.save(); g.translate(x, y); g.rotate(a); laoH(g); g.restore(); g.globalAlpha = 1; } }); } })),
  d('nemLaoManh', { so: 1, w: 1.2, luot: [0, 80] }, null, null, (P, dn) => ban(P, dn, { v: 560, t: 0.42, xuyen: 6, r: 8, trung: { kb: 260 }, hinh: (g) => { laoH(g); for (let i = 1; i < 4; i++) vanh(g, -10 - i * 9, 0, 2, 4 + i, '#e8f8c0', 1); } })),
  d('nemPhuManh', { so: 1, w: 1.3, a: [-3.0, -1.4], voi: [2, 19], ng: [-0.3, -0.25], lau: 1.15 }, null, null, (P, dn) => { const chung = new Set(); for (let i = 0; i < 3; i++) sau(i * 0.08, () => roi(P, dn, 56 + i * 36, { tre: 0.22, cao: 110, r: 22, chung, hinh: (g) => { g.rotate(PI / 2); laoH(g); }, sau: (g, k) => { g.rotate(PI / 2); g.translate(-10 + 4 * k, 0); laoH(g); } })); }),
]);
// Cung Bát Hướng — tám phương: xoè quạt trước sau, nổ tám hướng
const tenMa = ten('#b878ff', '#f0e0ff', 12);
phai('batHuong', 'Bát Hướng', ['#3c1468', '#b878ff', '#f0e0ff'], [
  d('cung', { so: 2, w: 0.65 }, null, null, (P, dn) => { for (const goc of [-0.3, 0, 0.3, PI]) ban(P, dn, { goc, v: 400, t: 0.45, x: goc === PI ? -10 : 14, hinh: tenMa }); }),
  d('cungManh', { so: 1.5, w: 0.8, a: [-1.4, -1.5] }, [O(0, -4, 30)], (g, k, t, m) => bagua(g, 0, -4, 40 * k, k * 2, m[1], 1.6 * (1 - t)), (P, dn) => { for (let i = 0; i < 8; i++) ban(P, dn, { goc: i * PI / 4, x: 0, v: 340, t: 0.5, xuyen: 2, hinh: tenMa }); }),
]);
// Ống Pháo — pháo nổ: đạn thẳng nổ, đạn cối cầu vồng, tràng pháo chuột
const phao = (g, v) => { g.rotate(v.tuoi * 3); g.fillStyle = '#c8382c'; g.fillRect(-7, -3.5, 14, 7); g.fillStyle = '#e8c547'; g.fillRect(-7, -3.5, 2.4, 7); g.fillRect(3, -3.5, 2, 7); sao(g, -10, 0, 3 + Math.sin(v.tuoi * 60) * 2, '#fff0a0'); };
phai('phaoTre', 'Pháo Nổ', ['#801008', '#ff5030', '#ffe890'], [
  d('thoi', { so: 1 }, null, null, (P, dn) => ban(P, dn, { v: 290, t: 0.55, r: 7, no: { r: 30, he: 0.45, mau: '#ff5030' }, hinh: phao })),
  d('thoiManh', { so: 1, a: [-0.9, -0.75], ng: [-0.3, -0.35], w: 1.3, luot: [0, -110] }, null, null, (P, dn) => ban(P, dn, { goc: -0.95, v: 340, g: 620, t: 1.6, r: 9, no: { r: 46, he: 0.7, mau: '#ffb030' }, hinh: phao })),
  d('nemPhu', { so: 2, w: 0.55 }, null, null, (P, dn) => chay(P, dn, { n: 6, gap: 17, x0: 24, nhip: 0.07, r: 20, he: 1, song: 0.25, hinh: (g, k, i) => { sao(g, 0, -6 - (i % 2) * 8, 13 * (1 - k), '#ff5030', i, 6); sao(g, 0, -6 - (i % 2) * 8, 7 * (1 - k), '#ffe890', -i, 5); } })),
]);
// Nỏ Thần — thần cơ: tên vàng xuyên thấu, ba tên tụ một điểm, thiên tiễn
const tenVang = (g) => { ten('#ffd040', '#fff8d0', 18)(g); elip(g, -4, 0, 12, 2.6, 'rgba(255,208,64,.3)'); };
phai('noThan', 'Thần Cơ Nỏ', ['#7a5000', '#ffd040', '#fff8d0'], [
  d('banNo', { so: 1 }, null, null, (P, dn) => ban(P, dn, { v: 500, t: 0.45, xuyen: 5, hinh: tenVang })),
  d('banNo', { so: 2, w: 0.65 }, null, null, (P, dn) => { for (const s of [-1, 0, 1]) ban(P, dn, { goc: s * 0.3, v: 370, t: 0.6, he: 0.7, buoc: (v, dt) => { v.vy -= s * 390 * dt; }, hinh: tenVang }); }),
  d('banNoManh', { so: 2, w: 0.7, lau: 1.15 }, null, null, (P, dn) => { const chung = new Set(); ban(P, dn, { v: 430, t: 0.5, xuyen: 8, r: 9, hinh: (g) => { tenVang(g); vanh(g, 2, 0, 3, 9, '#fff8d0', 1.4); } }); for (let i = 0; i < 4; i++) sau(0.08 + i * 0.05, () => roi(P, dn, 44 + i * 34, { tre: 0.16, cao: 100, r: 20, he: 0.8, chung, hinh: (g) => { g.rotate(PI / 2); tenVang(g); }, sau: (g, k) => sao(g, 0, -4, 10 * (1 - k), '#ffd040') })); }),
]);
// Cung Tre Đôi — song tiễn: hai tên song song, hai tên chéo gặp nhau
phai('noGach', 'Song Tiễn', ['#3c6010', '#b0e060', '#f0ffd0'], [
  d('cung', { so: 2, w: 0.55 }, null, null, (P, dn) => { for (const y of [-6, 6]) ban(P, dn, { y, v: 420, t: 0.55, hinh: ten('#b0e060', '#f0ffd0', 14) }); }),
  d('cungManh', { so: 2, w: 0.7, a: [-0.15, 0.1] }, null, null, (P, dn) => { for (const s of [-1, 1]) ban(P, dn, { goc: s * 0.42, v: 320, t: 0.7, xuyen: 2, buoc: (v, dt) => { v.vy -= s * 500 * dt; }, hinh: (g) => { ten('#d0ff80', '#ffffff', 14)(g); net(g, [[-20, 0], [-32, 0]], '#b0e060', 2); } }); }),
]);
// Phi Tiêu Lá — ám khí: hai lá chụm, lá xoáy đi về, ba lá toả, mưa lá
const laBay = (col) => (g, v) => { g.rotate(v.tuoi * 28); la(g, 0, 0, 0, 7, col); net(g, [[-7, 0], [7, 0]], '#e8ffd8', 0.8); };
phai('phiTieu', 'Phi Diệp', ['#0c5018', '#60c870', '#e0ffd8'], [
  d('na', { so: 2, w: 0.55, lau: 0.9 }, null, null, (P, dn) => { for (const s of [-1, 1]) ban(P, dn, { goc: s * 0.04, y: s * 3, v: 430, t: 0.42, hinh: laBay('#60c870') }); }),
  d('nemPhu', { so: 1.5, w: 0.7, ban: 1 }, null, null, (P, dn) => ban(P, dn, { v: 310, t: 1.0, ve: 0.22, xuyen: 9, r: 9, tuong: true, hinh: laBay('#98e060') })),
  d('nemNon', { so: 1.6, w: 0.6 }, null, null, (P, dn) => { for (const goc of [-0.3, 0, 0.3]) ban(P, dn, { goc, v: 390, t: 0.38, hinh: laBay('#60c870') }); }),
  d('vayXoay', { so: 2, w: 0.45, bat: 14, lau: 1.15 }, null, null, (P, dn) => { for (let i = 0; i < 6; i++) sau(i * 0.03, () => ban(P, dn, { goc: -0.5 + i * 0.22, v: 300, t: 0.55, duoi: 4, hinh: laBay(i % 2 ? '#60c870' : '#c8e860') })); }),
]);
// Đèn Trời — thiên đăng: đèn bay lên rồi sà xuống, đèn nổ pháo hoa
const denT = (r) => (g, v) => { g.rotate(-Math.atan2(v.vy, v.vx)); da(g, [[-r, -r], [r, -r], [r * 0.7, r], [-r * 0.7, r]], '#ff8a4a'); da(g, [[-r * 0.5, -r], [r * 0.5, -r], [r * 0.35, r], [-r * 0.35, r]], '#ffd890'); elip(g, 0, r + 2, 2, 3 + Math.sin(v.tuoi * 30), '#fff0a0'); };
phai('denTroi', 'Thiên Đăng', ['#8a2c08', '#ff8a4a', '#ffe0b0'], [
  d('lacDen', { so: 2, w: 0.55 }, null, null, (P, dn) => { for (let i = 0; i < 2; i++) ban(P, dn, { goc: -1.25 + i * 0.3, v: 190, g: 260, t: 1.5, r: 8, duoi: 6, xuyen: 1, no: { r: 22, he: 0.35, mau: '#ff8a4a' }, hinh: denT(6) }); }),
  d('lacDen', { so: 1, a: [1.2, -0.2] }, null, null, (P, dn) => ban(P, dn, { v: 90, t: 1.1, r: 11, xuyen: 1, no: { r: 40, he: 0.7, mau: '#ffd890' }, buoc: (v, dt) => { v.vx += P.dir * 300 * dt; }, hinh: denT(9) })),
  d('lacDenManh', { so: 1.5, w: 0.8, lau: 1.15 }, null, null, (P, dn) => ban(P, dn, { goc: -0.75, v: 260, g: 250, t: 0.75, r: 9, hinh: denT(8), het: (s) => { const x = s.x, y = s.y; for (let i = 0; i < 8; i++) { const a = i * PI / 4; IK.banNguoi({ x, y, vx: Math.cos(a) * 170, vy: Math.sin(a) * 170, g: 220, t: 0.55, r: 6, xuyen: 1, kieu: 'rieng', sat: dn.sat * 0.5, khiTrung: (m, v) => trung(m, dn, 0.5, Math.sign(v.vx) || 1), veRieng: (g) => { elip(g, 0, 0, 3, 3, i % 2 ? '#ff5030' : '#ffd040'); net(g, [[-9, 0], [0, 0]], '#ffe0b0', 1); } }); } IK.vong(x, y, '#ffd890', 30, 3, 0.25); } })),
]);

// ---------- gắn vào vũ khí ----------
// hệ số cân lại theo số đo (kiem-thu-phong.js) để sức đánh một mục tiêu gần bằng trước
const CAN = { noLien: 1.35, na: 0.76, sao: 0.66, dan: 0.77, lao: 0.82, phuGiay: 0.76, anNgoc: 0.8, noGach: 1.85, batHuong: 0.4, phaoTre: 0.73, noThan: 0.8, nonLa: 1.75, danBauAm: 0.63, nghien: 1.22, dayThung: 1.18, mocDay: 1.35, songDao: 0.82, kich: 0.86, denTroi: 0.83 };
const TOC = IK.TOC;
for (const vk of IK.VK) {
  const p = PHAI[vk.id];
  if (!p) continue;
  const toc = TOC[vk.toc], n0 = vk.don.length;
  // giữ sức sát thương mỗi giây như cũ: chia lại theo số lần trúng và độ dài từng đòn
  let cu = 0; for (let i = 0; i < n0; i++) cu += (toc.nhip[i] ?? toc.nhip[toc.nhip.length - 1]) / n0;
  const ds = p.don.map((x, i) => {
    const goc = IK.MOVES[x.goc], o = x.o;
    const m = { ...goc, ...o, bat: o.bat ?? 0, luot: o.luot || goc.luot, lau: o.lau || 1, phong: vk.id, mau: p.mau, netRieng: x.ve, hinh: x.hinh, ra: x.them, lan: o.lan || 1, manh: i === p.don.length - 1 && p.don.length > 1 };
    m.ban = x.them && !x.hinh ? 1 : 0;
    if (x.them && !x.hinh) m.vet = null;
    m.vet = x.ve ? 'rieng' : null;
    for (const k of ['a', 'voi', 'ng', 'hg']) m[k] = o[k] || goc[k];
    if (o.giu !== undefined) m.giu = o.giu;
    return m;
  });
  let tong = 0, lau = 0;
  ds.forEach((m) => { m.w = m.w || 1; tong += m.w * (m.so || (m.hinh ? m.lan : 1)); lau += m.lau * (m.manh ? 1.2 : 1); });
  const S = cu * lau / tong * (CAN[vk.id] || 1);
  vk.don = ds.map((m, i) => { m.nhip = m.w * S; IK.MOVES[`${vk.id}${i + 1}`] = m; return `${vk.id}${i + 1}`; });
  vk.phai = p.ten;
  vk.mo = `${p.ten} — ${vk.mo}`;
}
// ---------- chiêu theo hướng bấm: dáng riêng cho từng chiêu của từng cây ----------
// [góc vũ khí đầu, cuối, tay đầu, cuối, nghiêng đầu, cuối, hông đầu, cuối, số vòng xoay]
const THE = {
  thangLong: { chay: [0.3, -0.05, -6, 23, -0.4, 0.75, -20, -13], len: [2.4, -1.75, 0, 20, 0.4, -0.3, -16, -29], xuong: [-1.6, 1.5, 4, 18, -0.45, 0.55, -30, -12] },
  buaLoi: { chay: [-3.1, 6.3, 8, 14, -0.1, 0.35, -18, -22, 2], len: [1.6, -1.57, 2, 17, 0.35, -0.42, -14, -30], xuong: [-3.9, 1.6, 4, 12, -0.5, 0.9, -30, -9] },
  songQuyen: { chay: [2.9, 0.1, 0, 22, -0.45, -0.2, -20, -25], len: [2.3, -1.65, 3, 19, 0.6, -0.35, -13, -30], xuong: [-2.4, 1.35, 3, 15, -0.3, 0.95, -28, -8] },
  mocDay: { chay: [2.6, -0.1, 4, 16, 0.2, 0.7, -12, -15], len: [0.6, -1.9, 6, 21, 0.25, -0.2, -18, -28], xuong: [-0.2, 1.1, 20, 4, 0.5, -0.35, -16, -23] },
  batHuong: { chay: [-0.5, 0.35, 12, 18, 0.35, -0.55, -15, -24], len: [-0.9, -1.55, 12, 19, -0.1, -0.5, -18, -14], xuong: [0.4, 1.5, 10, 18, 0.1, 0.65, -24, -26] },
  phaoTre: { chay: [-0.35, 0.3, 14, 4, 0.3, -0.6, -13, -20], len: [-0.5, -1.25, 6, 16, 0.1, -0.45, -11, -13], xuong: [-1.6, 1.55, 4, 16, -0.3, 0.8, -26, -8] },
  butTran: { chay: [2.9, 0.5, 2, 21, 0.55, 0.85, -14, -12], len: [1.9, -1.5, 9, 17, 0.3, -0.25, -12, -30], xuong: [-1.57, 1.57, 8, 14, -0.1, 0.4, -30, -9, 0] },
  daiLua: { chay: [-2.9, 0.4, 3, 21, -0.35, 0.45, -24, -20], len: [2.5, -2.0, 6, 16, 0.3, -0.35, -15, -29], xuong: [-3.1, 6.2, 12, 16, 0.05, 0.1, -23, -23, 2] },
  daiDao: { tu: [-3.8, 1.5, 2, 16, -0.55, 0.9, -29, -8], ne: [0.8, -2.9, 16, 8, 0.5, -0.45, -13, -25], len: [2.7, -1.9, 0, 18, 0.55, -0.4, -10, -30] },
  noThan: { tu: [-0.15, -0.35, 18, 8, -0.1, -0.45, -17, -13], ne: [0.3, 0.0, 8, 17, -0.45, -0.2, -14, -19], khong: [0.8, 1.15, 10, 18, 0.5, 0.35, -26, -26] },
  songPhu: { khong: [-3.1, 6.3, 12, 15, 0.1, 0.2, -25, -25, 2], tu: [-3.1, 9.4, 6, 18, 0.45, 0.6, -15, -13, 3], ne: [2.9, -0.6, 0, 20, 0.85, 0.3, -9, -20] },
  khanRan: { ne: [-2.6, -0.15, 2, 22, -0.5, 0.35, -24, -18], khong: [2.4, 0.7, 4, 14, -0.6, -0.35, -26, -20], chay: [0.2, 2.9, 22, 3, 0.6, -0.25, -12, -24] },
  danBauAm: { tu: [-2.9, -1.57, 3, 18, -0.35, -0.3, -15, -30], len: [1.57, -1.57, 5, 15, 0.2, -0.2, -13, -28], ne: [-0.2, -0.9, 16, 5, -0.4, -0.55, -20, -22] },
  conTamKhuc: { tu: [-3.1, 9.4, 14, 18, -0.1, 0.25, -19, -21, 3], khong: [-3.6, 1.6, 6, 17, -0.4, 0.7, -28, -14], xuong: [2.8, 0.55, 3, 18, -0.2, 0.75, -15, -11] },
};
const theCu = IK.raThe;
IK.raThe = (P, ke) => {
  const p = PHAI[P.vk.id], mauCu = IK.mauMuc;
  if (p) { const [t, c, sg] = p.mau; IK.mauMuc = () => [t, t, c, c, c, sg, sg]; } // vòng nổ, đạn của chiêu lấy màu của cây
  const ok = theCu(P, ke);
  IK.mauMuc = mauCu;
  if (!ok || !p || !P.don?.the) return ok;
  const m = { ...P.don.move }, t = THE[P.vk.id]?.[ke];
  if (t) {
    m.a = [t[0], t[1]]; m.voi = [t[2], t[3]]; m.ng = [t[4], t[5]]; m.hg = [t[6], t[7]];
    m.xoay = t[8] || 0;
  }
  // mỗi hướng bấm mượn nét của một đòn khác nhau trong bộ của cây
  const ds = p.don.filter((x) => x.ve), k = Object.keys(P.vk.the).indexOf(ke);
  if (ds.length && m.vet) { m.netRieng = ds[(ds.length - 1 - k + ds.length * 3) % ds.length].ve; m.mau = p.mau; m.vet = 'rieng'; }
  P.don.move = m;
  return ok;
};

// ---------- thế đứng và thế chạy của từng cây ----------
// TAN: [hông, đùi trước, gối trước, đùi sau, gối sau, nghiêng thêm, tay phụ x, y (so với vai)]
const TAN = IK.TAN = {
  but: [-24, 0.25, 0, -0.2, -0.25, 0.02, -9, 9], nghien: [-21, 0.65, -0.1, -0.55, -0.45, 0.08], guom: [-22, 0.55, -0.15, -0.45, -0.35, 0.04, -10, 2], roi: [-23, 0.35, 0.05, -0.35, -0.3, -0.05, 6, 12],
  tre: [-20, 0.8, -0.35, -0.6, -0.5, 0.05], donGanh: [-22, 0.45, -0.25, -0.45, -0.55, 0.1], riu: [-23, 0.6, 0, -0.5, -0.25, -0.08, -6, 12], mac: [-19, 0.95, -0.45, -0.75, -0.4, 0.12], no: [-21, 0.5, -0.05, -0.4, -0.6, -0.06],
  noLien: [-18, 0.85, -0.6, -0.3, -1.2, 0.14], cung: [-24, 0.4, 0.1, -0.4, -0.25, -0.08], na: [-23, 0.15, -0.1, -0.5, -0.9, -0.03], ong: [-20, 0.7, -0.5, -0.45, -0.8, 0.16], sao: [-25, 0.12, 0, -0.1, -0.15, -0.04],
  dan: [-16, 1.35, -0.3, -0.2, -1.5, 0], lao: [-23, 0.75, 0.1, -0.65, -0.3, -0.14, 10, 4], dao: [-17, 1.05, -0.75, -0.55, -1.0, 0.28], gam: [-14, 1.35, -1.1, -0.45, -1.35, 0.4], cauLiem: [-22, 0.5, -0.1, -0.55, -0.45, 0.14],
  duc: [-19, 0.75, -0.3, -0.7, -0.7, 0.22, 8, 6], kiem: [-21, 1.2, -1.3, -0.35, -0.3, -0.02, -11, -4], day: [-23, 0.3, 0, -0.55, -0.4, 0.06, 7, 0], liem: [-18, 0.9, -0.55, -0.5, -0.75, 0.32], phu: [-25, 0.18, 0.05, -0.18, -0.2, -0.06, 9, -8],
  gay: [-21, 0.4, -0.55, -0.7, -0.35, 0.15], nonLa: [-23, 0.55, 0.15, -0.15, -0.55, -0.1, -8, 6], quat: [-25, 0.05, 0.05, -0.45, -0.75, -0.08, -10, -10], den: [-24, 0.2, -0.05, -0.12, -0.2, 0.08], chuong: [-20, 0.85, -0.2, -0.85, -0.2, 0, -7, 5],
  an: [-24, 0.35, 0, -0.35, -0.25, -0.02, 10, -4], chuy: [-20, 0.75, 0.05, -0.75, -0.35, -0.12], kich: [-22, 0.2, 0.05, -0.65, -0.25, -0.1, -9, 3], cungDoi: [-18, 1.1, -0.8, -0.75, -0.55, -0.04], tieu: [-19, 0.6, -0.65, -0.65, -0.95, 0.2, -10, 8],
  nhiKhuc: [-20, 0.65, -0.35, -0.55, -0.65, 0.04, 11, -2], denTroi: [-25, 0.1, -0.05, -0.25, -0.4, -0.06, 8, -12], thangLong: [-18, 1.15, -0.65, -0.9, -0.2, 0.08, -8, 8], buaLoi: [-22, 0.7, 0.2, -0.7, 0.05, -0.05], songQuyen: [-19, 0.65, -0.5, -0.5, -0.7, 0.12, 12, -3],
  mocDay: [-21, 0.4, -0.3, -0.75, -0.55, -0.12], batHuong: [-22, 0.9, -0.15, -0.55, -0.3, -0.18], phaoTre: [-15, 1.45, -0.5, -0.15, -1.55, 0.1], butTran: [-21, 0.95, -0.9, -0.25, -0.2, -0.04, 9, -14], daiLua: [-25, 0.45, -0.7, -0.05, -0.05, -0.12, -12, -12],
  daiDao: [-21, 0.85, -0.05, -0.9, -0.3, 0.02], noThan: [-23, 0.5, 0.1, -0.5, -0.15, -0.1], songPhu: [-18, 0.95, -0.35, -0.95, -0.55, 0.2], khanRan: [-23, 0.75, -0.95, -0.2, -0.3, 0.06, 9, 3], danBauAm: [-17, 1.25, -0.6, -0.55, -0.6, -0.08], conTamKhuc: [-21, 0.3, -0.15, -0.8, -0.65, 0.1, -10, -6],
};
// 20 cây trước đây mượn dáng cây khác, giờ có dáng cầm và kiểu chạy riêng
// DANG: [góc, tay, tay cao, nghiêng, góc khi chạy, nghiêng khi chạy] · CHAY: [sải, hông, nhún, vung, đưa tay]
const RIENG = {
  chuy: [[-2.75, 5, -4, -0.05, -2.9, 0.34], [0.65, 21, 5, 0.04, 1]], kich: [[-1.57, 9, 5, -0.02, -0.6, 0.3], [0.95, 24, 2, 0.02, 1]], cungDoi: [[0.55, 10, 2, 0.02, 0.2, 0.42], [1.2, 20, 3, 0.04, 4]],
  tieu: [[-0.3, 8, 0, 0.1, 3.0, 0.62], [1.35, 18, 2, 0.14, 6]], nhiKhuc: [[2.2, 6, 3, 0.04, 2.5, 0.22], [1.0, 22, 3, 0.45, 3]], denTroi: [[-1.45, 10, -5, -0.05, -1.7, 0.08], [0.6, 25, 1.5, 0.06, 2]],
  thangLong: [[-0.55, 7, 9, 0.08, 0.1, 0.55], [1.3, 20, 2.5, 0.03, 2]], buaLoi: [[1.75, 8, 6, 0.1, 2.0, 0.4], [0.85, 20, 5, 0.22, 7]], songQuyen: [[-0.45, 11, -3, 0.12, 0.3, 0.45], [1.15, 21, 3.5, 0.6, 8]],
  mocDay: [[0.35, 7, 8, -0.02, 2.4, 0.28], [0.9, 22, 3, 0.2, 5]], batHuong: [[-1.57, 8, -6, -0.06, 1.9, 0.34], [1.1, 24, 2, 0.04, 2]], phaoTre: [[0.25, 6, 9, 0.14, -0.35, 0.48], [0.7, 19, 4, 0.02, 1]],
  butTran: [[-1.9, 8, -2, -0.04, 2.95, 0.52], [1.25, 19, 2, 0.12, 4]], daiLua: [[0.7, 10, 0, -0.1, 3.05, 0.12], [0.8, 25, 3.5, 0.35, 6]], daiDao: [[2.65, 4, 5, 0.06, 2.85, 0.5], [0.95, 21, 4, 0.05, 3]],
  noThan: [[-0.75, 9, -2, -0.08, -1.3, 0.18], [0.75, 23, 2, 0.02, 1]], songPhu: [[0.45, 9, 4, 0.16, 2.2, 0.55], [1.15, 19, 4.5, 0.3, 7]], khanRan: [[1.55, 5, 4, 0.03, 2.9, 0.58], [1.4, 19, 2.5, 0.5, 6]],
  danBauAm: [[0.05, 6, 8, -0.05, -0.15, 0.1], [0.7, 24, 1.5, 0.01, 0]], conTamKhuc: [[-0.9, 8, 3, 0.05, -2.4, 0.4], [1.05, 22, 3, 0.25, 5]],
};
for (const [cam, [dang, chayDang]] of Object.entries(RIENG)) { IK.Hero.DANG[cam] = dang; IK.Hero.CHAY[cam] = chayDang; }

// ---------- tiếng: mỗi đòn một tiếng, theo cách đòn đó đánh ----------
const LECH = { na4: 130, phuGiay1: 1250, gayTre3: 210, songQuyen1: 170, phaoTre2: 95, daiLua1: 1700, noThan1: 2100 }; // vài đòn nghe trùng nhau, thêm nốt đuôi
for (const vk of IK.VK) {
  const p = PHAI[vk.id], goc = IK.TIENG_VK?.[vk.cam];
  if (!p || !goc) continue;
  const [dai, tan, to, am, kieu] = goc;
  vk.don.forEach((ten, i) => {
    const m = IK.MOVES[ten], x = p.don[i], cao = 2 ** (i * 2.5 / 12);
    const nang = m.w >= 1.3 || /^nen/.test(x.goc), keo = (m.hinh || []).some((h) => h.keo), bay = (m.hinh || []).some((h) => h.bay);
    const nhip = Math.round(m.lan > 1 ? m.lan : !m.hinh && m.so >= 2 ? m.so : 1);
    m.am = `don_${ten}`;
    IK.Am.TIENG[m.am] = () => {
      const { keu, xao } = IK.Am, gian = Math.min(0.09, 0.22 / nhip);
      for (let n = 0; n < nhip; n++) {
        const t = n * gian, c = cao * (1 + n * 0.07);
        xao(dai * (1 + i * 0.45) / (nhip > 1 ? 1.8 : 1), tan * c, to * (nhip > 1 ? 0.8 : 1), t, 1 + (i % 3) * 0.6);
        if (am) keu(am * c, dai * 1.2 * (1 + i * 0.6), kieu, 0.035 + i * 0.006, 0.75, t);
      }
      if (nang) { keu(62 + i * 7, 0.28, 'sine', 0.16, 0.5, 0.03); xao(0.16, 320, to * 0.9, 0.03); }
      if (keo) keu((am || 300) * 0.7, 0.2, 'triangle', 0.06, 2.4, 0.04);
      if (bay) xao(0.22, tan * 0.5, to * 0.7, 0.05, 0.4);
      if (m.xoay) xao(dai, tan * cao * 0.7, to * 0.7, dai * 0.8, 2);
      keu(360 * 2 ** (((IK.VK.indexOf(vk) * 5 + i * 9) % 37) / 12), 0.09, ['sine', 'triangle', 'square'][(IK.VK.indexOf(vk) + i) % 3], 0.045, 0.6 + (i % 4) * 0.35, 0.015); // nốt riêng của cây và của đòn
      if (LECH[ten]) keu(LECH[ten], 0.3, 'triangle', 0.07, 1.5, 0.12);
      if (p.don.length > 1 && i === p.don.length - 1) keu((am || 420) * 2, 0.18, 'sine', 0.035, 1, 0.06); // đòn kết ngân thêm
    };
  });
}
// vẽ nét riêng (hero.js gọi khi move.vet === 'rieng')
IK.veNetRieng = (g, s, x, y, dir) => {
  const m = s.move, ti = s.ti, het = m.den + 0.18;
  if (!m.netRieng || ti < m.tu || ti > het) return;
  const k = kep(Math.pow(kep((ti - m.tu) / (m.den - m.tu), 0, 1), 0.6) + 0.08, 0, 1), tan = kep((ti - m.den) / 0.18, 0, 1);
  g.save(); g.translate(x, y - 16); g.scale(dir, 1); g.globalCompositeOperation = 'lighter'; g.globalAlpha = 1 - tan;
  m.netRieng(g, k, tan, m.mau);
  g.restore(); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over';
};
// đạn riêng
const veDanCu = IK.veDanNguoi;
IK.veDanNguoi = (g) => {
  const tatCa = G.dan;
  G.dan = tatCa.filter((v) => v.kieu !== 'rieng'); veDanCu(g); G.dan = tatCa;
  for (const v of tatCa) if (v.kieu === 'rieng') { g.save(); g.translate(v.x, v.y); g.rotate(Math.atan2(v.vy, v.vx)); v.veRieng(g, v); g.restore(); }
};
})();
