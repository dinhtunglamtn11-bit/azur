// 47 quái còn lại (số 4 đến 50). Mỗi con một dáng và một cách đánh riêng.
(() => {
'use strict';
const IK = window.IK;
const G = IK.G;
const C = IK.QC;
const AI = IK.AI_QUAI;
const { kep, em } = IK;
const T = IK.themQuai;
const PI = Math.PI;

// ---------- khung dáng dùng chung ----------
// tiến độ tay đánh: lấy đà thì giơ ra sau, đánh thì quật tới
const gocTay = (s, nghi = 0.5) => (s.st === 'gong' ? nghi - em(s.k * 1.6) * 3 : s.st === 'danh' ? nghi - 3 + em(s.k * 2.6) * 3.9 : s.st === 'nghi' ? nghi + (1 - s.k) * 0.8 : nghi + Math.sin(s.t * 3) * 0.1);
// người / quỷ dáng người. o: {da, ao, quan, cao (hệ số), to, gu (lom khom), dau(B, x, y), cam(B, x, y, goc), sau(B, vai), mat, chan (1 chân)}
function nguoiVe(B, s, o) {
  const h = o.cao || 1, w = o.to || 1, gu = o.gu || 0;
  const c = s.di ? Math.sin(s.buoc * 9) : 0;
  const hong = -20 * h - Math.abs(c) * 1.5, vx = gu * 8 + (s.st === 'gong' ? -3 : s.st === 'danh' ? 4 : 0), vy = hong - 18 * h + gu * 4;
  o.sau?.(B, vx, vy, hong);
  const chan = (lech, p, col) => { const gx = lech + p * 4, gy = hong * 0.5; B.xuong(lech * 0.5, hong, gx, gy, 3.6 * w, 3 * w, col).xuong(gx, gy, lech + p * 8, -2 - Math.max(0, p) * 3, 3 * w, 2.4 * w, col).xuong(lech + p * 8, -1.5, lech + p * 8 + 5, -1.5, 2.2, 1.6, '#15101a'); };
  const toi = IK.pha(o.quan, '#000000', 0.35);
  if (o.chan) chan(0, c * 0.4, o.quan); else { chan(-4, -c, toi); chan(4, c, o.quan); }
  const tay = (goc, col, dai = 11) => { const gx = vx + Math.sin(goc) * dai, gy = vy + 2 + Math.cos(goc) * dai, ex = gx + Math.sin(goc + 0.5) * dai, ey = gy + Math.cos(goc + 0.5) * dai; B.xuong(vx, vy + 2, gx, gy, 3.4 * w, 2.8 * w, col).xuong(gx, gy, ex, ey, 2.8 * w, 2.2 * w, col).elip(ex, ey, 2.4 * w, 2.4 * w, o.da); return [ex, ey, goc]; };
  tay(-0.4 - c * 0.5, IK.pha(o.ao, '#000000', 0.3));
  B.xuong(0, hong, vx, vy, 6 * w, 7.5 * w, o.ao).xuong(-2, hong - 2, vx - 2, vy + 2, 3 * w, 3.5 * w, IK.pha(o.ao, '#000000', 0.2));
  B.xuong(-6 * w, hong - 1, 6 * w, hong - 2, 2, 2, o.that || '#3a2418');
  const dx = vx + 3 + gu * 3, dy = vy - 9 * h + gu * 3;
  if (o.dau) o.dau(B, dx, dy, s);
  else { B.elip(dx, dy, 7, 7, o.da); B.diem(dx + 2, dy - 2, o.mat || '#181226', 2, 3).diem(dx + 6, dy - 2, o.mat || '#181226', 1, 3); }
  const [ex, ey, g] = tay(gocTay(s, o.nghi ?? 0.5) , o.ao);
  o.cam?.(B, ex, ey, PI / 2 - g - 0.5, s);
  return [ex, ey];
}
// thú bốn chân. o: {than, bung, dai, cao, dau(B,x,y,s), duoi(B,x,y,s), lung(B,s)}
function thuVe(B, s, o) {
  const l = o.dai || 14, cao = o.cao || 12, lao = s.st === 'danh', gong = s.st === 'gong';
  const y = -cao - (gong ? -3 * s.k : 0), c = s.di || lao ? Math.sin(s.buoc * 14) : 0;
  const chan = (x, p, col) => { const bx = x + (lao ? (x < 0 ? -7 : 7) : p * 5); B.xuong(x, y + 3, (x + bx) / 2 - (x < 0 ? 2 : -1), y * 0.45, 3.4, 2.4, col).xuong((x + bx) / 2 - (x < 0 ? 2 : -1), y * 0.45, bx, -1 - Math.max(0, p) * 4, 2.4, 1.8, col); };
  const toi = IK.pha(o.than, '#000000', 0.35);
  chan(-l * 0.6, -c, toi); chan(l * 0.6, c, toi);
  o.duoi?.(B, -l, y - 2, s);
  B.xuong(-l * 0.6, y, l * 0.55, y - 2 + (gong ? 3 * s.k : 0), cao * 0.55, cao * 0.62, o.than).xuong(-l * 0.5, y + 3, l * 0.4, y + 2, cao * 0.25, cao * 0.3, o.bung || o.than);
  o.lung?.(B, s, y);
  chan(-l * 0.45, c, o.than); chan(l * 0.45, -c, o.than);
  o.dau(B, l + 3 + (lao ? 3 : 0), y - 5 + (gong ? 6 * s.k : 0), s);
}
const matDo = (s, c = '#ffd040') => (s.st === 'gong' || s.st === 'danh' ? '#ff4a28' : c);
const rang = (B, x, y, mo) => { for (let i = 0; i < 3; i++) B.da([[x + i * 3, y], [x + i * 3 + 2.5, y], [x + i * 3 + 1.2, y + 2 + mo]], '#f4ecd8'); };

// ---------- công cụ hành vi ----------
const lamCham = (t) => { G.P.chamT = Math.max(G.P.chamT || 0, t); };
const dinhDoc = (t = 3) => { const P = G.P; P.doc = Math.max(P.doc, t); };
const dapDat = (m, r, sat) => { IK.rungMan(3); IK.bui(m.x, m.y, 16); IK.vong(m.x, m.y - 4, m.mau, r, 4, 0.3); IK.Am.phat('trong'); const P = G.P; if (Math.abs(P.x - m.x) < r && P.dat && Math.abs(P.y - m.y) < 20) IK.dau({ sat: sat ?? m.dmg, tuX: m.x, nguon: m, loai: 'moi' }); };
const goiDong = (m, so, toiDa = 3) => { if (G.mobs.filter((q) => q.hp > 0 && q.chu === m).length >= toiDa || G.mobs.filter((q) => q.hp > 0 && q.thuc).length >= 6) return; const x = m.x + (Math.random() < 0.5 ? -30 : 30); const xx = IK.dungDuoc(x, m.y + 1) && !IK.dac(x, m.y - 8) ? x : m.x; const q = IK.themMob(so, xx, m.y, { thuc: true, trieu: true }); q.chu = m; };
// tia chiếu: báo rồi quét đường thẳng tới người
const tia = (m, x, y, goc, dai, mau) => {
  let l = 0; while (l < dai && !IK.dac(x + Math.cos(goc) * l, y + Math.sin(goc) * l)) l += 8;
  IK.vfx({ dur: 0.25, ve(g, a) { g.globalCompositeOperation = 'lighter'; g.globalAlpha = 1 - a.t / a.dur; g.strokeStyle = mau; g.lineWidth = 6; g.beginPath(); g.moveTo(x, y); g.lineTo(x + Math.cos(goc) * l, y + Math.sin(goc) * l); g.stroke(); g.strokeStyle = '#ffffff'; g.lineWidth = 2; g.stroke(); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over'; } });
  const P = G.P, px = P.x - x, py = P.y - 16 - y, doc = px * Math.cos(goc) + py * Math.sin(goc);
  if (doc > 0 && doc < l && Math.abs(-px * Math.sin(goc) + py * Math.cos(goc)) < 11) IK.dau({ sat: m.dmg, tuX: m.x, nguon: m, loai: 'dan' });
};

// ========== ải 2 ==========
T(4, { ten: 'Chó Đá', lop: 'vua', w: 30, h: 22, khung: [112, 80, 56, 72], mau: '#a8b0b8', ai: 'vo', tam: 120, nhay: 230, gong: 0.6, sang: '#d8e0e8',
  ve(B, m, s) { thuVe(B, s, { than: '#6a7078', bung: '#848a92', dai: 15, cao: 14, duoi: (B, x, y) => B.xuong(x + 2, y, x - 7, y - 8, 3, 2, '#6a7078').elip(x - 8, y - 10, 3.5, 3.5, '#848a92'), dau: (B, x, y, s) => { B.elip(x, y, 10, 9, '#747a82').elip(x + 7, y + 3, 6, 4.5, '#848a92'); B.da([[x - 7, y - 5], [x - 5, y - 16], [x + 1, y - 7]], '#6a7078'); B.diem(x + 2, y - 3, s.st === 'cho' && !s.di ? '#2a2c30' : matDo(s), 3, 3); rang(B, x + 4, y + 5, s.st === 'danh' ? 3 : 0); B.xuong(x - 7, y + 6, x + 2, y + 8, 2, 2, '#c0342c').elip(x - 1, y + 10, 2.5, 2.5, '#e8c547'); }, lung: (B, s, y) => { B.diem(-6, y - 5, '#4a5058', 7, 1).diem(2, y - 1, '#4a5058', 1, 6).diem(-10, y - 2, '#6a9a58', 4, 2); } }); } });
T(5, { ten: 'Bù Nhìn', lop: 'vua', w: 22, h: 34, khung: [112, 96, 56, 88], mau: '#d8b060',
  ai(m, dt, c) {
    if (m.st === 'cho') { m.dir = Math.sign(c.dx) || 1; if (c.thay && c.xa < 130 && Math.abs(c.dy) < 40 && m.cd <= 0) C.gong(m, 0.7); }
    else if (m.st === 'gong') { if (m.tt <= 0) { C.vao(m, 'danh', 1.3); m.nhip = 0; } }
    else if (m.st === 'danh') { m.nhip -= dt; if (m.nhip <= 0) { m.nhip = 0.35; m.trung = false; IK.Am.phat('vung'); } C.di(m, Math.sign(c.dx) * 55, dt); C.cham2(m, 20, m.dmg * 0.7); }
    else if (m.tt <= 0) { C.vao(m, 'cho', 0); m.cd = 1; }
    if (m.st === 'danh' && m.tt <= 0) C.vao(m, 'nghi', 1.4);
  },
  ve(B, m, s) {
    const quay = s.st === 'danh' ? s.t * 24 : s.st === 'gong' ? s.k * s.k * 8 : Math.sin(s.t * 1.5) * 0.15;
    B.xuong(0, -30, 0, -1, 2.4, 2.4, '#6a4a2c').xuong(-7, -1, 7, -1, 2, 2, '#4a3420');
    B.da([[-10, -46], [10, -46], [13, -20], [6, -26], [0, -18], [-6, -26], [-13, -20]], '#8a6a3c').diem(-5, -38, '#c0342c', 6, 6).diem(3, -30, '#3a5a8a', 5, 5);
    for (let i = -8; i <= 8; i += 4) B.xuong(i, -22, i * 1.3, -14 + Math.sin(s.t * 5 + i), 0.8, 0.5, '#e8c860');
    for (let k = 0; k < 2; k++) { const a = quay + k * PI, cx = Math.cos(a) * 28, cy = Math.sin(a) * (s.st === 'danh' ? 9 : 22); B.xuong(0, -42, cx, -42 + cy, 2, 1.6, '#a87840'); for (const d of [-3, 0, 3]) B.xuong(cx, -42 + cy, cx * 1.22, -42 + cy * 1.22 + d, 0.9, 0.4, '#e8c860'); }
    B.elip(0, -55, 9, 8.5, '#d8b878').diem(1, -57, matDo(s, '#181226'), 3, 3).diem(7, -57, matDo(s, '#181226'), 2, 3); for (let i = 0; i < 4; i++) B.diem(1 + i * 2.5, -51 + (i % 2), '#5a3a20');
    B.da([[-16, -60], [0, -74], [16, -60], [0, -63]], '#c89a48').xuong(-15, -60, 15, -60, 1, 1, '#8a6a2c');
  } });
T(6, { ten: 'Ma Trơi', lop: 'bay', w: 16, h: 18, khung: [80, 80, 40, 60], mau: '#7dffd0', sang: '#e0fff4', ai: 'banXa', xuyenTuong: true, tam: 190, gong: 0.7, nhip: 2.4, v: 95, kieuDan: 'lua',
  ve(B, m, s) {
    const y = -20 + Math.sin(s.t * 4) * 2, to = s.st === 'gong' ? 1 + s.k * 0.4 : 1;
    for (let i = 4; i >= 0; i--) B.elip(-i * 5 - 2, y + Math.sin(s.t * 8 - i) * i * 1.4, (8 - i * 1.3) * to, (8 - i * 1.3) * to, i > 2 ? '#1c6a5a' : '#2fae8a');
    B.da([[-8, y - 3], [-2, y - 19 - Math.sin(s.t * 9) * 3], [2, y - 8], [7, y - 14 - Math.sin(s.t * 7) * 2], [9, y - 2]], '#3ac8a0');
    B.elip(0, y, 10 * to, 9.5 * to, '#5ae8c0').elip(1, y + 1, 7, 6.5, '#c8fff0');
    B.diem(1, y - 2, '#0c3a30', 3, 4).diem(6, y - 2, '#0c3a30', 2, 4).diem(3, y + 4, '#0c3a30', 4, s.st === 'danh' ? 3 : 1);
  } });

// ========== ải 3 ==========
T(7, { ten: 'Sói Xám', lop: 'nhe', w: 30, h: 20, khung: [120, 80, 56, 72], mau: '#b8b0c8',
  ai(m, dt, c) { // đi đàn: mỗi con giữ một phía rồi thay nhau lao vào
    m.phia ??= G.mobs.filter((q) => q.so === 7).indexOf(m) % 2 ? 1 : -1;
    if (m.st === 'cho' && c.thay && c.xa < 200 && Math.abs(c.dy) < 60) {
      const dich = c.P.x + m.phia * 62;
      m.dir = Math.sign(c.dx) || 1;
      if (Math.abs(dich - m.x) > 12 && m.cd > 0.3) { m.di = true; if (!C.di(m, Math.sign(dich - m.x) * 95, dt)) m.phia *= -1; }
      else if (m.cd <= 0 && c.xa < 110 && !G.mobs.some((q) => q !== m && q.so === 7 && q.st === 'danh')) C.gong(m, 0.45);
    } else if (m.st === 'gong') { if (m.tt <= 0) { C.vao(m, 'danh', 0.42); IK.Am.phat('vung'); } }
    else if (m.st === 'danh') { C.di(m, m.dir * 230, dt); C.cham(m, 24, 26); if (m.tt <= 0) { C.vao(m, 'nghi', 0.5); m.phia *= -1; } }
    else if (m.st === 'nghi') { if (m.tt <= 0) { C.vao(m, 'cho', 0); m.cd = IK.rnd(0.9, 2); } }
    else AI.can(m, dt, c);
  },
  ve(B, m, s) { thuVe(B, s, { than: '#6a6478', bung: '#b8b0c0', dai: 17, cao: 13, duoi: (B, x, y, s) => B.xuong(x + 3, y, x - 12, y - 4 + Math.sin(s.t * 6) * 3, 4, 1, '#6a6478').xuong(x - 6, y - 2, x - 14, y - 6 + Math.sin(s.t * 6) * 3, 2.4, 0.6, '#c8c0d0'), dau: (B, x, y, s) => { B.elip(x, y, 8.5, 7.5, '#76708a').da([[x + 3, y - 4], [x + 17, y + 2], [x + 16, y + 5], [x + 3, y + 6]], '#8a84a0').da([[x - 7, y - 4], [x - 6, y - 15], [x, y - 6]], '#5a5468').da([[x - 1, y - 6], [x + 3, y - 15], [x + 5, y - 5]], '#76708a'); B.elip(x + 16, y + 2, 2, 2, '#1a1620'); B.diem(x + 2, y - 3, matDo(s), 4, 2); rang(B, x + 7, y + 5, s.st === 'danh' ? 3 : 0); }, lung: (B, s, y) => { for (let i = -8; i < 8; i += 4) B.da([[i, y - 6], [i - 2, y - 12], [i + 4, y - 7]], '#4a4458'); } }); } });
T(8, { ten: 'Ma Trành', lop: 'vua', w: 16, h: 32, khung: [96, 96, 48, 88], mau: '#c8e8d0',
  ai(m, dt, c) { // vẫy gọi dụ người lại gần bụi rồi lao ra cào
    if (m.st === 'cho') { m.dir = Math.sign(c.dx) || 1; m.mo = IK.tron(m.mo ?? 0.8, c.xa < 80 ? 1 : 0.55, dt * 4); if (c.xa > 90 && c.xa < 190) { m.vay = true; m.di = true; C.di(m, -m.dir * 16, dt); } else m.vay = false; if (c.xa <= 80 && Math.abs(c.dy) < 40 && m.cd <= 0) C.gong(m, 0.5); }
    else if (m.st === 'gong') { m.mo = 1; if (m.tt <= 0) { C.vao(m, 'danh', 0.35); IK.Am.phat('vung'); } }
    else if (m.st === 'danh') { C.di(m, m.dir * 190, dt); C.cham(m, 30, 34); if (m.tt <= 0) C.vao(m, 'nghi', 0.9); }
    else if (m.tt <= 0) { C.vao(m, 'cho', 0); m.cd = 1; }
  },
  ve(B, m, s) {
    nguoiVe(B, s, { da: '#c8e8d8', ao: '#5a7a70', quan: '#38504c', mat: '#102a24', gu: 0.4, nghi: m.vay ? -2.2 + Math.sin(s.t * 8) * 0.5 : 0.6,
      dau: (B, x, y, s) => { B.elip(x, y, 7, 7.5, '#c8e8d8').da([[x - 8, y - 2], [x - 6, y - 9], [x + 3, y - 10], [x + 8, y - 3], [x + 2, y - 5], [x - 3, y + 1], [x - 9, y + 16], [x - 13, y + 10]], '#141c28'); B.diem(x + 1, y - 2, matDo(s, '#102a24'), 3, 4).diem(x + 6, y - 2, matDo(s, '#102a24'), 1, 4).diem(x + 2, y + 4, '#102a24', 4, 2); },
      cam: (B, x, y) => { for (const d of [-3, 0, 3]) B.xuong(x, y, x + 7, y + d, 0.8, 0.3, '#e8fff4'); } });
  } });
T(9, { ten: 'Trăn Rừng', lop: 'vua', w: 24, h: 20, khung: [144, 128, 48, 110], mau: '#8ac060', tuRoi: true,
  khoiTao(m) { let y = m.y; while (y > m.y0 - 140 && !IK.dac(m.x, y - 20)) y -= 8; m.tranY = y - 6; m.san = m.y; if (m.y - m.tranY > 46) { m.y = m.tranY; m.treo = true; } },
  ai(m, dt, c) {
    if (m.treo) { m.mo = 0.85; if (c.xa < 26 && c.P.y > m.y) { if (m.st !== 'gong') C.gong(m, 0.4); else if (m.tt <= 0) { m.treo = false; m.vy = 60; C.vao(m, 'danh', 1.5); m.mo = undefined; IK.Am.phat('vung'); } } return; }
    if (m.st === 'danh') { C.roi(m, dt); C.cham2(m, 16); if (m.dat) C.vao(m, 'nghi', 0.6); return; }
    C.roi(m, dt);
    if (m.st === 'gong' && m.tt <= 0) { C.vao(m, 'danh', 0.3); m.quan = true; }
    if (m.quan && m.st === 'danh') { if (C.cham(m, 40, 24)) lamCham(1.6); if (m.tt <= 0) { m.quan = false; C.vao(m, 'nghi', 1); } return; }
    if (m.st === 'nghi') { if (m.tt <= 0) C.vao(m, 'cho', 0); return; }
    if (m.st === 'cho') { m.dir = Math.sign(c.dx) || 1; if (c.xa < 38 && m.cd <= 0) { m.cd = 2; C.gong(m, 0.55); } else if (c.xa < 180) { m.di = true; C.di(m, m.dir * 30, dt); } }
  },
  ve(B, m, s) {
    const treo = m.treo, than = '#4a8a3c', sang = '#7ab050', bung = '#d8d890';
    if (treo) { B.xuong(-4, -84, -2, -60, 5, 5.5, than); for (let i = 0; i < 9; i++) B.elip(Math.sin(i * 0.9 + s.t * 1.5) * 6, -60 + i * 6.5, 5.5 - i * 0.1, 5, i % 2 ? than : sang); const hy = 0 + Math.sin(s.t * 2) * 2; B.elip(2, hy, 8, 7, than).diem(3, hy - 2, matDo(s), 3, 2).diem(7, hy - 2, matDo(s), 2, 2).xuong(2, hy + 6, 4, hy + 11, 0.7, 0.3, '#e8403a'); return; }
    const lao = s.st === 'danh', c = s.t * (s.di ? 9 : 2);
    for (let i = 10; i >= 1; i--) B.elip(14 - i * 5, -5 + Math.sin(c - i * 0.8) * (s.di ? 3 : 1.5), 6 - i * 0.35, 5.5 - i * 0.3, i % 2 ? than : sang);
    const hx = lao ? 34 : 18 - (s.st === 'gong' ? s.k * 8 : 0), hy = lao ? -14 : -20 - (s.st === 'gong' ? s.k * 6 : 0);
    B.xuong(12, -6, hx - 4, hy + 2, 5.5, 5, than).xuong(13, -6, hx - 3, hy + 4, 2.4, 2.4, bung);
    B.elip(hx, hy, 9, 7, sang).diem(hx + 2, hy - 3, matDo(s), 3, 2); if (s.st !== 'cho') { B.da([[hx + 4, hy], [hx + 13, hy - 4], [hx + 11, hy + 1], [hx + 13, hy + 6], [hx + 4, hy + 3]], '#8a2430'); rang(B, hx + 6, hy - 3, 2); } else B.xuong(hx + 8, hy + 2, hx + 13 + Math.sin(s.t * 14) * 2, hy + 3, 0.6, 0.3, '#e8403a');
  } });

// ========== ải 4 ==========
T(10, { ten: 'Kền Kền', lop: 'bay', w: 28, h: 20, khung: [128, 96, 64, 64], mau: '#b88a78', ai: 'bayBo', gong: 0.8, v: 250, tocDo: 45, cd: 1.6,
  ve(B, m, s) {
    const vo = s.st === 'danh' ? -0.2 : Math.sin(s.t * (s.st === 'gong' ? 16 : 5)), y = -20;
    const canh = (d, c) => B.da([[d, y], [-8 + d, y - 8 - vo * 14], [-34 + d, y - 6 - vo * 24], [-28 + d, y + 2 - vo * 14], [-32 + d, y + 6 - vo * 10], [-18 + d, y + 4 - vo * 6], [-20 + d, y + 11], [-4 + d, y + 8]], c);
    canh(8, '#2c2028');
    B.elip(0, y + 2, 13, 9, '#4a3440').elip(2, y + 5, 8, 5, '#5a4450').da([[-10, y], [-24, y + 8], [-10, y + 8]], '#3a2830');
    B.xuong(9, y - 2, 17, y - 10, 3, 2.6, '#d89a88').elip(9, y - 1, 5, 4, '#e8e0d0');
    B.elip(19, y - 11, 6, 5.5, '#d89a88').da([[23, y - 12], [32, y - 9], [27, y - 4], [27, y - 9]], '#e0b850').diem(20, y - 13, matDo(s, '#181226'), 3, 2);
    canh(-2, '#5a404c');
    for (const x of [-2, 4]) B.xuong(x, y + 9, x + 1, y + 16, 1, 0.8, '#e0b850');
  } });
T(11, { ten: 'Khỉ Đá', lop: 'xa', w: 20, h: 28, khung: [112, 96, 56, 88], mau: '#b0a498', ai: 'banXa', nem: true, gong: 0.65, nhip: 2, tam: 220, kieuDan: 'da', dan: { r: 5 },
  ve(B, m, s) {
    nguoiVe(B, s, { da: '#c8b8a8', ao: '#7a7068', quan: '#5a524c', that: '#5a524c', cao: 0.85, gu: 0.8, nghi: 0.3,
      sau: (B, vx, vy, hong) => { B.xuong(-4, hong, -16, hong - 4, 2.4, 2, '#7a7068').xuong(-16, hong - 4, -18, hong - 16 + Math.sin(s.t * 3) * 3, 2, 1.6, '#7a7068'); },
      dau: (B, x, y, s) => { B.elip(x - 6, y - 1, 3.5, 4, '#7a7068').elip(x, y, 8.5, 8, '#8a8078').elip(x + 3, y + 2, 6, 5.5, '#c8b8a8').diem(x + 1, y - 2, matDo(s, '#181226'), 3, 3).diem(x + 6, y - 2, matDo(s, '#181226'), 2, 3).diem(x + 3, y + 5, '#4a3428', 4, 1); B.diem(x - 4, y - 8, '#6a9a58', 6, 2); },
      cam: (B, x, y, g, s) => { if (s.st !== 'danh') B.elip(x + 2, y - 2, 5, 5, '#a89c90').diem(x, y - 4, '#d8ccc0', 3, 2); } });
  } });
T(12, { ten: 'Ong Vò Vẽ', lop: 'nhe', bay: true, w: 14, h: 12, khung: [64, 64, 32, 44], mau: '#ffd84a',
  khoiTao(m) { if (!m.con) for (let i = 0; i < 2; i++) G.mobs.push(IK.taoQuai(12, m.x + (i ? 18 : -18), m.y - 14, { con: true, trieu: true })); m.y -= 30; m.y0 = m.y; m.hp = m.hpMax = Math.ceil(m.hpMax * 0.45); m.dmg *= 0.6; },
  ai(m, dt, c) {
    m.dir = Math.sign(c.dx) || m.dir;
    if (m.st === 'cho') { const gan = c.xa < 160; C.bayToi(m, (gan ? c.P.x - m.dir * 36 : m.x0) + Math.sin(G.t * 3 + m.lech) * 22, (gan ? c.P.y - 30 : m.y0) + Math.cos(G.t * 4 + m.lech) * 16, 80, dt); if (gan && m.cd <= 0 && c.xa < 55) C.gong(m, 0.4); }
    else if (m.st === 'gong') { if (m.tt <= 0) { C.vao(m, 'danh', 0.3); const a = Math.atan2(c.P.y - 16 - m.y, c.dx); m.vx = Math.cos(a) * 190; m.vy = Math.sin(a) * 190; } }
    else if (m.st === 'danh') { m.x += m.vx * dt; m.y += m.vy * dt; if (C.cham2(m, 7)) dinhDoc(2); if (m.tt <= 0) { C.vao(m, 'cho', 0); m.cd = IK.rnd(1.5, 3); m.vx = m.vy = 0; } }
  },
  ve(B, m, s) {
    const y = -12, v = Math.sin(s.t * 60);
    B.elip(-4, y - 9 - v * 3, 9, 4, '#c8e0f8').elip(3, y - 10 + v * 3, 7, 3.5, '#e8f4ff');
    B.elip(-8, y + 2, 8, 6.5, '#e8b020').diem(-12, y - 3, '#2a1c10', 3, 10).diem(-6, y - 4, '#2a1c10', 3, 12).da([[-15, y + 1], [-23, y + 4], [-15, y + 5]], '#2a1c10');
    B.elip(1, y, 5.5, 5, '#3a2814').elip(9, y - 1, 6, 5.5, '#f0c030').diem(10, y - 3, matDo(s, '#181226'), 3, 3).xuong(10, y - 6, 15, y - 11, 0.6, 0.4, '#2a1c10');
  } });

// ========== ải 5 ==========
T(13, { ten: 'Cáo Con', lop: 'nhe', w: 24, h: 17, khung: [112, 72, 52, 64], mau: '#ff9a5a', ai: 'can', duoi: 82, tocDo: 30, tam: 46, gong: 0.4, lao: 180, dai: 0.3, sau: 0.6, taoDon: 22,
  ve(B, m, s) { thuVe(B, s, { than: '#d8682c', bung: '#f4e0c0', dai: 12, cao: 11, duoi: (B, x, y, s) => { const d = Math.sin(s.t * 7) * 3; B.xuong(x + 2, y, x - 10, y - 8 + d, 3.5, 6, '#d8682c').elip(x - 12, y - 10 + d, 4, 4, '#fff4e0'); }, dau: (B, x, y, s) => { B.elip(x, y, 8, 7, '#e8782c').da([[x + 2, y], [x + 14, y + 3], [x + 3, y + 6]], '#f4e0c0').da([[x - 7, y - 3], [x - 7, y - 16], [x, y - 6]], '#d8682c').da([[x, y - 6], [x + 5, y - 15], [x + 6, y - 3]], '#e8782c'); B.diem(x + 2, y - 2, matDo(s, '#181226'), 3, 3).elip(x + 13, y + 3, 1.6, 1.6, '#1a1014'); } }); } });
T(14, { ten: 'Yêu Nữ Áo Trắng', lop: 'xa', w: 18, h: 34, khung: [112, 104, 56, 96], mau: '#e8f0ff', sang: '#ffffff',
  ai(m, dt, c) { // tàng hình trong sương, hiện ra mới ném được
    m.dir = Math.sign(c.dx) || m.dir;
    if (m.st === 'cho') { m.mo = IK.tron(m.mo ?? 0.14, c.xa < 50 ? 0.8 : 0.14, dt * 4); if (c.xa < 70) { m.di = true; C.di(m, -m.dir * 50, dt); } else if (c.xa > 140) { m.di = true; C.di(m, m.dir * 40, dt); } if (c.xa < 190 && Math.abs(c.dy) < 80 && m.cd <= 0) C.gong(m, 0.75); }
    else if (m.st === 'gong') { m.mo = IK.tron(m.mo, 1, dt * 10); if (m.tt <= 0) { C.vao(m, 'danh', 0.3); for (const d of [-0.2, 0.2]) C.ban(m, { goc: Math.atan2(c.P.y - 16 - (m.y - 24), c.dx) + d, v: 120, duoi: 0.6 }); IK.Am.phat('thoi'); } }
    else if (m.tt <= 0) { if (m.st === 'danh') C.vao(m, 'nghi', 0.7); else { C.vao(m, 'cho', 0); m.cd = 1.8; } }
  },
  ve(B, m, s) {
    const y = -6 + Math.sin(s.t * 2.5) * 2, w = Math.sin(s.t * 3) * 3, gio = s.st === 'gong' ? em(s.k) : 0;
    B.da([[-8, -40 + y], [8, -40 + y], [13 + w, y + 2], [6, y - 4], [0, y + 4], [-7, y - 3], [-15 - w, y + 3]], '#e8ecf8').da([[-7, -38 + y], [-2, -38 + y], [-6 - w, y - 2], [-11 - w, y]], '#c0c8e0').diem(-7, -28 + y, '#c0342c', 14, 2);
    B.elip(1, -49 + y, 7, 7.5, '#f8e8e4').da([[-8, -49 + y], [-5, -58 + y], [5, -58 + y], [8, -52 + y], [1, -54 + y], [-4, -44 + y], [-6 - w, -12 + y], [-16 - w, -8 + y], [-11, -34 + y]], '#10101c');
    B.diem(3, -50 + y, matDo(s, '#8a1c30'), 3, 2).diem(8, -50 + y, matDo(s, '#8a1c30'), 1, 2).diem(5, -45 + y, '#c0203c', 3, 1);
    B.xuong(3, -36 + y, 15, -30 + y - gio * 18, 3, 4, '#e8ecf8').elip(16, -30 + y - gio * 19, 2, 2, '#f8e8e4');
    if (gio > 0.3) B.elip(20, -34 + y - gio * 18, 4 * gio, 4 * gio, '#a0c8ff');
  } });
T(15, { ten: 'Nhện Đầm', lop: 'vua', w: 28, h: 20, khung: [128, 80, 64, 72], mau: '#b080c8', ai: 'banXa', gong: 0.6, nhip: 2.6, tam: 170, v: 130,
  banRa(m, c) { C.ban(m, { v: 140, r: 6, mau: '#e8e8f8', khiTrung: () => { if (IK.dau({ sat: m.dmg * 0.6, tuX: m.x, nguon: null, loai: 'dan' })) { lamCham(2.5); IK.chu(G.P.x, G.P.y - 46, 'Dính tơ!', '#e8e8f8', 9); } } }); },
  ve(B, m, s) {
    const c = s.di ? s.buoc * 12 : s.t * 2, nhac = s.st === 'gong' ? s.k * 5 : 0;
    for (const sau of [1, 0]) for (let i = 0; i < 4; i++) { const x = -10 + i * 7, p = Math.sin(c + i * 1.7 + sau * 3) * (s.di ? 4 : 1); const gx = x * 1.9 + (sau ? 3 : -3), gy = -26 + sau * 3; B.xuong(x * 0.5, -13, gx, gy - nhac, 2, 1.6, sau ? '#241430' : '#4a2c58').xuong(gx, gy - nhac, x * 2.6 + p, -1, 1.6, 0.7, sau ? '#241430' : '#4a2c58'); }
    B.elip(-10, -16 - nhac, 14, 12, '#3a2048').elip(-12, -19 - nhac, 8, 6, '#5a3870').da([[-14, -24 - nhac], [-6, -18 - nhac], [-14, -12 - nhac], [-10, -18 - nhac]], '#e8403a');
    B.elip(8, -12, 9, 8, '#4a2c58'); for (const [x, y, r] of [[11, -15, 2], [15, -12, 1.6], [8, -16, 1.4], [14, -17, 1]]) B.elip(x, y, r, r, matDo(s, '#ff70a0'));
    B.da([[13, -8], [19, -6], [15, -2]], '#e8dcc8').da([[9, -7], [13, -3], [10, -1]], '#e8dcc8');
  } });
T(16, { ten: 'Đom Đóm Ma', lop: 'nhe', bay: true, w: 14, h: 14, khung: [64, 64, 32, 44], mau: '#d8ff70', sang: '#f8ffd0',
  ai(m, dt, c) { // áp sát rồi nổ
    if (m.st === 'cho') { if (c.xa < 180) { C.bayToi(m, c.P.x + Math.sin(G.t * 5 + m.lech) * 10, c.P.y - 18, 62, dt); if (Math.hypot(c.dx, c.P.y - 16 - m.y) < 30) C.gong(m, 0.8); } else C.bayToi(m, m.x0, m.y0, 30, dt); }
    else if (m.st === 'gong' && m.tt <= 0) { IK.noHieu(m.x, m.y - 8, 36, '#d8ff70', 'lua'); if (Math.hypot(G.P.x - m.x, G.P.y - 16 - m.y + 8) < 38) IK.dau({ sat: m.dmg * 1.6, tuX: m.x, loai: 'moi' }); m.hp = 0; IK.ha(m, { src: 'moi', dir: 1 }); }
  },
  ve(B, m, s) {
    const y = -12, gong = s.st === 'gong', chop = gong && Math.sin(s.t * (20 + s.k * 40)) > 0, v = Math.sin(s.t * 40), to = gong ? 1 + s.k * 0.6 : 1;
    B.elip(-2, y - 8 - v * 3, 7, 3.5, '#a0c8b8').elip(5, y - 9 + v * 3, 6, 3, '#c0e0d0');
    B.elip(-7, y + 1, 7 * to, 6 * to, chop ? '#ffffff' : gong ? '#ff9a3c' : '#d8ff50').elip(-8, y, 3.5, 3, '#ffffff');
    B.elip(2, y - 1, 5, 4.5, '#2a3020').elip(8, y - 2, 4.5, 4.5, '#3a4028').diem(8, y - 4, '#ff5a3a', 3, 3);
  } });

// ========== ải 6 ==========
T(17, { ten: 'Đỉa Khổng Lồ', lop: 'vua', w: 28, h: 14, khung: [112, 64, 56, 54], mau: '#a86a8a',
  ai(m, dt, c) { // bò tới, chộp được thì bám hút máu, né để rũ ra
    const P = G.P;
    if (m.bam > 0) { m.bam -= dt; m.x = P.x - P.dir * 6; m.y = P.y - 6; m.nhip = (m.nhip || 0) - dt; if (m.nhip <= 0) { m.nhip = 0.6; if (IK.dau({ sat: m.dmg * 0.35, loai: 'doc' })) m.hp = Math.min(m.hpMax, m.hp + 6); } if (P.ne > 0 || m.bam <= 0 || m.trang > 0) { m.bam = 0; m.vx = -P.dir * 160; m.y = P.y - 8; C.vao(m, 'nghi', 1.6); } return; }
    if (m.st === 'cho') { m.dir = Math.sign(c.dx) || 1; if (c.xa < 190) { m.di = true; C.di(m, m.dir * 26, dt); } if (c.xa < 56 && Math.abs(c.dy) < 30 && m.cd <= 0) C.gong(m, 0.55); }
    else if (m.st === 'gong') { if (m.tt <= 0) { C.vao(m, 'danh', 0.4); IK.Am.phat('vung'); } }
    else if (m.st === 'danh') { C.di(m, m.dir * 160, dt); if (!m.trung && Math.abs(P.x - m.x) < 16 && Math.abs(P.y - m.y) < 24 && P.ne <= 0 && P.batTu <= 0) { m.trung = true; m.bam = 2.4; IK.chu(P.x, P.y - 46, 'Bị bám! Né để rũ', '#ff9ac0', 9); } if (m.tt <= 0) C.vao(m, 'nghi', 1); }
    else if (m.tt <= 0) { C.vao(m, 'cho', 0); m.cd = 1.5; }
  },
  ve(B, m, s) {
    const c = s.t * (s.di ? 8 : 2), dan = s.st === 'danh' ? 1.4 : s.st === 'gong' ? 1 - s.k * 0.35 : 1 + Math.sin(c) * 0.12;
    for (let i = 7; i >= 0; i--) { const x = (10 - i * 4.6) * dan, r = 8.5 - Math.abs(i - 3) * 1.2; B.elip(x, -r + (s.st === 'gong' ? -i * s.k * 0.6 : 0), r * 0.8, r, i % 2 ? '#4a2038' : '#6a2c4c'); B.diem(x - 1, -r * 1.7, '#8a4a6a', 3, 1); }
    const hx = 15 * dan; B.elip(hx, -7, 6, 7, '#6a2c4c').elip(hx + 4, -7, 3, 4 + (s.st === 'danh' ? 2 : 0), '#e8708a'); for (const d of [-3, 0, 3]) B.diem(hx + 4, -7 + d, '#fff0f0'); B.diem(hx - 1, -13, matDo(s, '#ffd0e0'), 2, 2);
  } });
T(18, { ten: 'Cóc Tía', lop: 'xa', w: 26, h: 18, khung: [112, 80, 56, 70], mau: '#c060d0', ai: 'banXa', nem: true, gong: 0.7, nhip: 2.4, tam: 190, dungYen: true,
  dan: { r: 6, mau: '#c060f0', khiTrung: (d) => { if (IK.dau({ sat: d.sat, tuX: d.x - d.vx, loai: 'dan' })) dinhDoc(3); } },
  ve(B, m, s) {
    const g = s.st === 'gong' ? s.k : 0, t = Math.sin(s.t * 3);
    B.elip(-14, -6, 9, 6, '#4a1c58').xuong(-14, -6, -20, -1, 3, 2, '#4a1c58').xuong(12, -10, 17, -1, 3, 2, '#5a2468');
    B.elip(-2, -15, 17, 13, '#6a2878').elip(0, -10, 13 + g * 4, 7 + g * 6 + t * 0.6, '#d8a0c0');
    for (const [x, y] of [[-12, -22], [-4, -26], [-16, -14], [3, -23]]) B.elip(x, y, 2.6, 2.4, '#a850b8').diem(x - 1, y - 2, '#e8a0f0');
    B.elip(10, -20, 9, 8, '#7a3088'); for (const x of [7, 15]) B.elip(x, -27, 4, 4, '#8a3c98').elip(x + 1, -27, 2.4, 2.4, matDo(s, '#ffe040')).diem(x + 1, -28, '#181226', 1, 3);
    B.xuong(9, -15, 19, -16, s.st === 'danh' ? 3.5 : 0.8, s.st === 'danh' ? 3 : 0.8, '#2a0c30');
    B.xuong(4, -6, 6, -1, 3, 3, '#7a3088').diem(2, -2, '#d8a0c0', 8, 2);
  } });
T(19, { ten: 'Xác Trôi', lop: 'vua', w: 18, h: 32, khung: [112, 104, 56, 92], mau: '#7ab0a0',
  khoiTao(m) { m.anNup = true; m.st = 'an'; },
  ai(m, dt, c) { // nằm chìm, tới gần thì trồi lên
    if (m.st === 'an') { if (c.xa < 70 && Math.abs(c.dy) < 40) { C.vao(m, 'gong', 0.8); IK.Am.phat('nuoc'); IK.bao({ kieu: 'tron', x: m.x, y: m.y - 3, r: 13, t: 0.8 }); } return; }
    if (m.moc === undefined) { if (m.st === 'gong') { if (m.tt <= 0) { m.moc = 0; m.anNup = false; C.vao(m, 'nghi', 0.4); IK.hat('giot', m.x, m.y - 4, '#80c0b0', 24, 130, 0.6, -PI / 2, 2); if (Math.abs(c.P.x - m.x) < 16 && Math.abs(c.P.y - m.y) < 30) IK.dau({ sat: m.dmg, tuX: m.x, loai: 'cham' }); } } return; }
    AI.can(m, dt, c);
  }, duoi: 30, tam: 34, gong: 0.6, dai: 0.3, sau: 1,
  ve(B, m, s) {
    nguoiVe(B, s, { da: '#8ab8a8', ao: '#4a7680', quan: '#3a5c68', gu: 0.6, mat: '#e8fff0', nghi: 1.1,
      dau: (B, x, y, s) => { B.elip(x, y, 7.5, 7.5, '#8ab8a8').da([[x - 8, y - 3], [x - 4, y - 9], [x + 5, y - 8], [x + 8, y - 1], [x + 1, y - 4], [x - 2, y + 6], [x - 8, y + 10]], '#204a42'); B.diem(x + 2, y - 1, '#e8fff0', 3, 3).diem(x + 3, y, '#265248').diem(x + 2, y + 4, '#265248', 5, s.st === 'danh' ? 3 : 2); },
      sau: (B, vx, vy) => { B.xuong(vx - 2, vy, vx - 9, vy + 14 + Math.sin(s.t * 3) * 2, 1.5, 0.6, '#3a7a50'); } });
    for (let i = 0; i < 3; i++) B.diem(-6 + i * 6, -14 + ((s.t * 30 + i * 9) % 14), '#a0d8d0', 1, 3);
  } });

// ========== ải 7 ==========
T(20, { ten: 'Cua Đá', lop: 'nang', w: 34, h: 24, khung: [128, 88, 64, 76], mau: '#e08860', khien: true, ai: 'can', duoi: 30, tocDo: 14, tam: 40, gong: 0.7, dai: 0.3, sau: 1.2, taoDon: 40,
  ve(B, m, s) {
    const c = s.di ? Math.sin(s.buoc * 8) * 3 : 0, gong = s.st === 'gong' ? s.k : 0, danh = s.st === 'danh';
    for (let i = 0; i < 3; i++) { const x = -14 + i * 9, p = i % 2 ? c : -c; B.xuong(x, -14, x - 7 + p, -12, 3, 2.5, '#8a3c28').xuong(x - 7 + p, -12, x - 9 + p, -1, 2.5, 1, '#8a3c28'); }
    B.elip(-6, -22, 20, 15, '#7a6a64').elip(-8, -26, 14, 9, '#9a8a80'); for (const [x, y] of [[-18, -30], [-8, -35], [3, -31]]) B.da([[x - 4, y + 4], [x, y - 3], [x + 4, y + 4]], '#b8a89c'); B.diem(-16, -20, '#5a9a68', 6, 3).diem(-2, -14, '#4a3c38', 1, 6);
    B.elip(8, -13, 10, 7, '#b0543c'); for (const x of [9, 15]) B.xuong(x, -18, x + 1, -24, 1.4, 1.4, '#b0543c').elip(x + 1, -25, 2.6, 2.6, '#fff4e0').diem(x + 1, -26, matDo(s, '#181226'), 2, 2);
    const cx = danh ? 34 : 20 - gong * 8, cy = danh ? -10 : -18 - gong * 14;
    B.xuong(12, -10, cx - 6, cy, 4, 4.5, '#a04c34').elip(cx + 2, cy - 2, 10, 11, '#c86848').da([[cx + 4, cy - 12], [cx + 16, cy - 6], [cx + 8, cy - 4]], '#e08860').da([[cx + 6, cy + 1], [cx + 15, cy + (danh ? 0 : 5)], [cx + 4, cy + 7]], '#e08860').diem(cx - 2, cy - 8, '#f0a880', 5, 2);
  } });
T(21, { ten: 'Cá Bay', lop: 'bay', w: 24, h: 14, khung: [96, 64, 48, 40], mau: '#90c8f0',
  khoiTao(m) { m.y0 = m.y + 24; m.cho = Math.random() * 2; },
  ai(m, dt, c) { // nhảy vòng cung ngang qua bục
    if (m.st === 'cho') { m.mo = 0.35; m.dir = Math.sign(c.dx) || 1; C.bayToi(m, m.x0, m.y0, 50, dt); if (c.xa < 140 && Math.abs(c.P.y - m.y0) < 70 && m.cd <= 0) C.gong(m, 0.6); }
    else if (m.st === 'gong') { m.mo = 1; if (m.tt <= 0) { C.vao(m, 'danh', 1.1); m.x1 = m.x; m.y1 = m.y; m.dx_ = kep(c.dx * 2, -200, 200); IK.hat('giot', m.x, m.y, '#90c8ff', 12, 90, 0.5); IK.Am.phat('nuoc'); } }
    else if (m.st === 'danh') { const k = 1 - m.tt / 1.1; const nx = m.x1 + m.dx_ * k; if (!IK.dac(nx, m.y - 4)) m.x = nx; m.y = m.y1 - Math.sin(k * PI) * 70; m.goc = k; C.cham2(m, 12); if (m.tt <= 0) { C.vao(m, 'cho', 0); m.cd = 1.4; m.x0 = m.x; m.trung = false; } }
  },
  ve(B, m, s) {
    const y = -12 + (s.st === 'danh' ? (s.k - 0.5) * 6 : 0), v = Math.sin(s.t * 14);
    B.da([[-12, y], [-24, y - 9 + v * 2], [-20, y], [-24, y + 9 + v * 2]], '#3a78b0').da([[-4, y - 4], [2, y - 16 - v * 4], [10, y - 5]], '#a8d8f8');
    B.elip(1, y, 15, 8, '#5a9cc8').elip(3, y + 3, 11, 4, '#e0f0f8').elip(12, y - 1, 7, 6.5, '#6aacd8');
    B.elip(13, y - 3, 3, 3, '#fff8e0').diem(13, y - 4, matDo(s, '#181226'), 2, 3).diem(16, y + 3, '#1c3a58', 4, 1);
    for (let x = -6; x < 8; x += 5) B.diem(x, y - 2, '#3a78b0', 2, 2); B.da([[-2, y + 4], [4, y + 13 + v * 3], [9, y + 5]], '#a8d8f8');
  } });
T(22, { ten: 'Sứa Lửa', lop: 'bay', w: 18, h: 22, khung: [80, 96, 40, 64], mau: '#ff8a70', sang: '#ffd0b8',
  ai(m, dt, c) { // lơ lửng lên xuống, chạm là bỏng
    const nhip = Math.sin(G.t * 1.3 + m.lech);
    C.bayToi(m, m.x0 + Math.sin(G.t * 0.4 + m.lech) * 46 + (c.xa < 150 ? Math.sign(c.dx) * 30 : 0), m.y0 + nhip * 26, 34, dt);
    m.trung = false; C.cham2(m, 9);
  },
  ve(B, m, s) {
    const nhip = 1 + Math.sin(s.t * 3) * 0.14, y = -26;
    for (let i = -3; i <= 3; i++) { let px = i * 4, py = y + 6; for (let j = 1; j <= 5; j++) { const x = i * 4 + Math.sin(s.t * 4 + j + i) * j * 0.9, yy = y + 6 + j * 6; B.xuong(px, py, x, yy, 1.4, 0.8, j % 2 ? '#ff6a50' : '#ffb060'); px = x; py = yy; } }
    B.elip(0, y, 15 * nhip, 12 / nhip, '#d84a48').elip(0, y - 3, 11 * nhip, 7 / nhip, '#ff7a58').elip(-4, y - 6, 4, 2.5, '#ffc8a0');
    B.diem(-3, y + 1, '#fff4c0', 3, 3).diem(5, y + 1, '#fff4c0', 3, 3);
  } });

// ========== ải 8 ==========
T(23, { ten: 'Lính Sóng', lop: 'vua', w: 18, h: 32, khung: [112, 104, 56, 92], mau: '#70b8ff', sang: '#c8ecff',
  ai(m, dt, c) { // tan thành vũng rồi tụ lại sau lưng người
    if (m.st === 'tan') { if (!m.anNup) IK.hu('tan', m.x, m.y); m.anNup = true; if (m.tt <= 0) { const x = c.P.x - c.P.dir * 30; if (IK.dungDuoc(x, c.P.y + 1) && !IK.dac(x, c.P.y - 8)) { m.x = x; m.y = c.P.y; } m.anNup = false; m.dir = Math.sign(c.P.x - m.x) || 1; C.gong(m, 0.6); IK.hu('tan', m.x, m.y); IK.hat('giot', m.x, m.y - 10, '#70b8ff', 20, 100, 0.5); } return; }
    if (m.st === 'nghi' && m.tt <= 0 && c.xa > 40) { C.vao(m, 'tan', 0.9); IK.hat('giot', m.x, m.y - 14, '#70b8ff', 20, 100, 0.5); return; }
    AI.can(m, dt, c);
  }, duoi: 42, tam: 44, gong: 0.55, dai: 0.3, sau: 0.9, taoDon: 46,
  ve(B, m, s) {
    nguoiVe(B, s, { da: '#a8dcff', ao: '#2a6ab0', quan: '#1c4a80', that: '#a8dcff', mat: '#ffffff',
      dau: (B, x, y) => { B.elip(x, y, 7, 7, '#70b8ff').da([[x - 8, y - 2], [x - 2, y - 14], [x + 2, y - 8], [x + 9, y - 11], [x + 6, y - 2]], '#c8ecff').diem(x + 2, y - 1, '#ffffff', 3, 2).diem(x + 7, y - 1, '#ffffff', 1, 2); },
      cam: (B, x, y, g) => { const ex = x + Math.cos(g) * 24, ey = y + Math.sin(g) * 24; B.xuong(x, y, ex, ey, 1.4, 1.2, '#c8ecff').da([[ex, ey - 4], [ex + 9, ey], [ex, ey + 4]], '#ffffff'); } });
    for (let x = -14; x <= 14; x += 5) B.elip(x, -2 + Math.sin(s.t * 6 + x) * 1.5, 3.5, 2.5, '#a8dcff');
  } });
T(24, { ten: 'Rắn Nước', lop: 'xa', w: 18, h: 30, khung: [96, 96, 40, 86], mau: '#40d0b0', ai: 'banXa', dungYen: true, gong: 0.65, nhip: 2.2, v: 155, tam: 220, so: 2, toe: 0.12, dan: { mau: '#80d8ff' },
  ve(B, m, s) {
    const g = s.st === 'gong' ? s.k : 0, t = s.t * 3;
    for (let i = 0; i < 3; i++) B.elip(0, -4 - i * 5, 15 - i * 3.5, 4.5, i % 2 ? '#1c8a78' : '#2aa890');
    let px = 0, py = -16; for (let i = 1; i <= 5; i++) { const x = Math.sin(t + i) * 3 - g * i * 1.6 + (s.st === 'danh' ? i * 2.4 : 0), y = -16 - i * 7; B.xuong(px, py, x, y, 6 - i * 0.3, 5.7 - i * 0.3, '#2aa890').xuong(px + 2, py, x + 2, y, 2, 2, '#e8e8a0'); px = x; py = y; }
    B.elip(px + 3, py - 2, 9, 7, '#38c0a0').diem(px + 4, py - 5, matDo(s, '#181226'), 3, 3); B.da([[px + 8, py - 1], [px + 17, py - 1 - g * 4], [px + 15, py + 3 + g * 3]], '#38c0a0'); B.da([[px - 4, py - 4], [px - 10, py - 12], [px + 1, py - 8]], '#f0d060');
  } });
T(25, { ten: 'Ba Ba Gai', lop: 'nang', w: 32, h: 22, khung: [128, 88, 64, 76], mau: '#a8b058',
  ai(m, dt, c) { // co mai rồi lăn tới, dội tường thì quay lại một lần
    if (m.st === 'cho') { m.dir = Math.sign(c.dx) || 1; if (c.xa < 180 && Math.abs(c.dy) < 40 && m.cd <= 0) C.gong(m, 0.8); else if (c.xa < 220) { m.di = true; C.di(m, m.dir * 16, dt); } }
    else if (m.st === 'gong') { if (m.tt <= 0) { C.vao(m, 'danh', 1.6); m.doi = 0; m.giap = 0.75; IK.Am.phat('vungNang'); } }
    else if (m.st === 'danh') { if (!C.di(m, m.dir * 190, dt)) { if (++m.doi > 1) m.tt = 0; else { m.dir *= -1; m.trung = false; IK.rungMan(2); IK.bui(m.x, m.y, 8); } } if (Math.random() < dt * 20) IK.bui(m.x - m.dir * 16, m.y, 1); C.cham2(m, 16); if (m.tt <= 0) { C.vao(m, 'nghi', 1.6); m.giap = 0; } }
    else if (m.tt <= 0) { C.vao(m, 'cho', 0); m.cd = 1.2; }
  },
  ve(B, m, s) {
    if (s.st === 'danh') { const a = s.t * 16; B.elip(0, -20, 20, 20, '#4a5a2c').elip(0, -20, 14, 14, '#6a7a3c'); for (let i = 0; i < 8; i++) { const q = a + i * 0.785; B.da([[Math.cos(q - 0.2) * 18, -20 + Math.sin(q - 0.2) * 18], [Math.cos(q) * 28, -20 + Math.sin(q) * 28], [Math.cos(q + 0.2) * 18, -20 + Math.sin(q + 0.2) * 18]], '#e8dca8'); } B.elip(Math.cos(a) * 7, -20 + Math.sin(a) * 7, 5, 5, '#8a9a50'); return; }
    const co = s.st === 'gong' ? s.k : 0, c = s.di ? Math.sin(s.buoc * 7) * 3 : 0;
    for (const x of [-16, 12]) B.xuong(x, -8, x + c, -1, 4.5, 3.5, '#8a8a58');
    B.elip(-2, -18, 22, 15, '#4a5a2c').elip(-4, -22, 16, 9, '#6a7a3c').xuong(-22, -10, 18, -10, 3, 3, '#c8b878'); for (let i = -16; i <= 12; i += 9) B.da([[i - 4, -28], [i, -39 - co * 4], [i + 4, -28]], '#e8dca8');
    const hx = 24 - co * 14; B.xuong(14, -13, hx, -14, 4.5, 4.5, '#a8a868').elip(hx + 3, -15, 7.5, 6.5, '#b8b878').diem(hx + 4, -18, matDo(s, '#181226'), 3, 3).diem(hx + 7, -13, '#4a4a2c', 4, 1);
  } });
T(26, { ten: 'Ếch Sét', lop: 'xa', w: 24, h: 18, khung: [112, 80, 56, 70], mau: '#ffe860', ai: 'vo', tam: 130, nhay: 270, gong: 0.6, sau: 1,
  khiDap(m) { for (const d of [-1, 1]) IK.setNoi(m.x, m.y - 4, m.x + d * 46, m.y - 2, '#ffe95a'); IK.Am.phat('L'); if (Math.abs(G.P.x - m.x) < 48 && Math.abs(G.P.y - m.y) < 18) IK.dau({ sat: m.dmg, tuX: m.x, loai: 'moi' }); },
  ve(B, m, s) {
    const bay = s.st === 'danh', g = s.st === 'gong' ? s.k : 0, y = -14 + g * 4;
    B.elip(-11, y + 5, 9, 5, '#2a7a5c').xuong(-12, y + 5, bay ? -28 : -20, bay ? y + 12 : -1, 3.5, 2, '#2a7a5c').xuong(11, y + 4, bay ? 20 : 16, bay ? y + 10 : -1, 3, 2, '#38906c');
    B.elip(0, y, 15, 11 - g * 2, '#38906c').elip(3, y + 4, 10, 6, '#f0e890').da([[-10, y - 4], [-2, y - 8], [-5, y - 2], [3, y - 6]], '#ffe95a');
    B.elip(10, y - 6, 8, 7, '#48a880'); for (const x of [7, 15]) B.elip(x, y - 13, 3.8, 3.8, '#48a880').elip(x + 1, y - 13, 2.2, 2.2, matDo(s, '#ffe040')).diem(x + 1, y - 14, '#181226', 1, 3);
    B.diem(8, y - 2, '#14382c', 10, 1);
    if (g > 0.4) for (const [x, yy] of [[-12, y - 14], [18, y - 2], [0, y - 18]]) B.xuong(x, yy, x + 3, yy + 5 + Math.sin(s.t * 40 + x) * 3, 0.9, 0.9, '#fff8a0');
  } });

// ========== ải 9 ==========
const linhAn = { da: '#d8a888', ao: '#4a3048', quan: '#2c2030', that: '#c89a40' };
const muAn = (B, x, y, s, mau = '#8a8698') => { B.elip(x, y, 7, 7, linhAn.da).diem(x + 2, y - 1, matDo(s, '#181226'), 2, 3).diem(x + 6, y - 1, matDo(s, '#181226'), 1, 3); B.da([[x - 8, y - 2], [x, y - 12], [x + 8, y - 3]], mau).xuong(x - 9, y - 2, x + 9, y - 3, 1.2, 1.2, '#c89a40').xuong(x, y - 12, x - 5, y - 17, 1.4, 0.5, '#c0342c'); };
const giao = (B, x, y, g, l = 34) => { const c = Math.cos(g), sn = Math.sin(g); B.xuong(x - c * 14, y - sn * 14, x + c * l, y + sn * l, 1.3, 1.3, '#8a5c34').da([[x + c * l - sn * 3, y + sn * l + c * 3], [x + c * (l + 12), y + sn * (l + 12)], [x + c * l + sn * 3, y + sn * l - c * 3]], '#d8d4e4').xuong(x + c * (l - 2), y + sn * (l - 2), x + c * (l - 8), y + sn * (l - 8) + 4, 1, 0.6, '#c0342c'); };
T(27, { ten: 'Lính Ân', lop: 'vua', w: 18, h: 32, khung: [144, 104, 64, 92], mau: '#c8a0d0', ai: 'can', duoi: 40, tocDo: 30, tam: 56, gong: 0.6, dai: 0.3, sau: 0.9, taoDon: 60,
  ve(B, m, s) { nguoiVe(B, s, { ...linhAn, nghi: 1.2, dau: muAn, cam: (B, x, y, g, s) => giao(B, s.st === 'danh' ? x + 8 : x - (s.st === 'gong' ? 8 * s.k : 0), y, s.st === 'gong' || s.st === 'danh' ? 0.02 : -0.5) }); } });
T(28, { ten: 'Kỵ Binh', lop: 'nang', w: 36, h: 36, khung: [160, 128, 80, 116], mau: '#e0a060',
  ai(m, dt, c) { // lùi lấy đà rồi xông ngang cả màn
    if (m.st === 'cho') { m.dir = Math.sign(c.dx) || 1; if (c.xa < 230 && Math.abs(c.dy) < 40 && m.cd <= 0) { C.gong(m, 1); IK.bao({ x: m.dir > 0 ? m.x : m.x - 220, y: m.y - 30, w: 220, h: 30, t: 1 }); IK.Am.phat('gam'); } else if (c.xa < 260) { m.di = true; C.di(m, m.dir * 22, dt); } }
    else if (m.st === 'gong') { if (m.tt <= 0) C.vao(m, 'danh', 1.3); }
    else if (m.st === 'danh') { m.di = true; if (!C.di(m, m.dir * 215, dt)) m.tt = 0; C.cham(m, 40, 40, m.dmg * 1.2); if (Math.random() < dt * 30) IK.bui(m.x - m.dir * 18, m.y, 2); if (m.tt <= 0) C.vao(m, 'nghi', 1.4); }
    else if (m.tt <= 0) { C.vao(m, 'cho', 0); m.cd = 1.5; }
  },
  ve(B, m, s) {
    const chay = s.st === 'danh';
    thuVe(B, { ...s, di: s.di || chay }, { than: '#6a3c28', bung: '#8a5434', dai: 22, cao: 24, duoi: (B, x, y, s) => B.xuong(x + 4, y - 4, x - 12, y + 8 + Math.sin(s.t * 9) * 3, 4, 1.5, '#201410'), dau: (B, x, y, s) => { B.xuong(x - 9, y + 2, x, y - 14, 7, 5, '#6a3c28').elip(x + 2, y - 16, 6, 7, '#6a3c28').xuong(x + 3, y - 14, x + 14, y - 8, 4.5, 3, '#7a4a30').da([[x - 4, y - 20], [x - 3, y - 30], [x + 3, y - 21]], '#4a2818'); B.xuong(x - 8, y - 4, x - 2, y - 20, 3, 1.5, '#201410'); B.diem(x + 3, y - 18, matDo(s, '#181226'), 3, 3).diem(x + 13, y - 8, '#201410', 3, 2); }, lung: (B, s, y) => { B.da([[-14, y - 12], [8, y - 13], [10, y + 2], [-16, y + 2]], '#8a2430').diem(-12, y - 1, '#e8c547', 20, 2); } });
    const y = -42; B.xuong(-4, y, 6, y + 14, 4, 3, '#2c2030').xuong(-4, y, -1, y - 16, 6, 7, '#4a3048'); muAn(B, 1, y - 26, s);
    const g = chay ? 0.06 : s.st === 'gong' ? -0.2 - s.k * 0.3 : -0.9; B.xuong(0, y - 14, 9, y - 9, 3, 2.4, '#4a3048'); giao(B, 10, y - 9, g, 40);
  } });
T(29, { ten: 'Cung Thủ Giặc', lop: 'xa', w: 18, h: 32, khung: [128, 104, 56, 92], mau: '#a0c060', ai: 'banXa', gong: 0.8, nhip: 2.6, tam: 240,
  banRa(m, c) { const a = Math.atan2(c.P.y - 16 - (m.y - 24), c.dx); for (let i = 0; i < 3; i++) IK.vfx({ dur: i * 0.18 + 0.001, het: () => { if (m.hp <= 0 || m.st_choang > 0) return; C.ban(m, { goc: a, v: 190, kieu: 'ten', sat: m.dmg * 0.7 }); IK.Am.phat('cungBan'); } }); },
  ve(B, m, s) {
    nguoiVe(B, s, { ...linhAn, ao: '#3c4a2c', nghi: s.st === 'gong' || s.st === 'danh' ? -0.2 : 0.8, dau: (B, x, y, s) => muAn(B, x, y, s, '#6a7a3c'),
      sau: (B, vx, vy) => { B.xuong(vx - 8, vy - 6, vx - 3, vy + 12, 3, 3, '#6a4028'); for (const d of [-2, 0, 2]) B.xuong(vx - 8 + d, vy - 6, vx - 11 + d, vy - 13, 0.6, 0.6, '#e8e0d0'); },
      cam: (B, x, y, g, s) => { const k = s.st === 'gong' ? s.k : 0; B.xuong(x, y - 14, x + 6, y, 1.4, 1.8, '#8a5c34').xuong(x + 6, y, x, y + 14, 1.8, 1.4, '#8a5c34').xuong(x, y - 14, x - k * 9, y, 0.4, 0.4, '#f0e8d0').xuong(x - k * 9, y, x, y + 14, 0.4, 0.4, '#f0e8d0'); if (k > 0) B.xuong(x - k * 9, y, x + 16 - k * 6, y, 0.7, 0.7, '#e8dcc0'); } });
  } });

// ========== ải 10 ==========
T(30, { ten: 'Âm Binh', lop: 'nhe', w: 16, h: 28, khung: [112, 96, 56, 84], mau: '#90e8c0', ai: 'can', duoi: 56, tocDo: 30, tam: 34, gong: 0.45, dai: 0.25, sau: 0.6, taoDon: 34,
  khoiTao(m) { m.mo = 0.82; m.hp = m.hpMax = Math.ceil(m.hpMax * 0.7); },
  ve(B, m, s) { nguoiVe(B, s, { da: '#b0f0d0', ao: '#2a5a50', quan: '#1c3c38', cao: 0.85, mat: '#eafff4', nghi: 0.7, dau: (B, x, y, s) => { B.elip(x, y, 6.5, 6.5, '#b0f0d0').diem(x + 1, y - 2, '#0c2c24', 3, 3).diem(x + 6, y - 2, '#0c2c24', 1, 3).diem(x + 2, y + 3, '#0c2c24', 4, 1); B.da([[x - 7, y - 3], [x, y - 10], [x + 7, y - 3]], '#3a7a68'); }, cam: (B, x, y, g) => { B.xuong(x, y, x + Math.cos(g) * 17, y + Math.sin(g) * 17, 1.6, 0.6, '#c8d8d0'); } }); for (let i = -6; i <= 6; i += 4) B.elip(i, -2 + Math.sin(s.t * 5 + i), 3, 3, '#3a8a70'); } });
T(31, { ten: 'Thạch Nỏ', lop: 'xa', w: 24, h: 26, khung: [128, 96, 56, 84], mau: '#c8b890', ai: 'banXa', dungYen: true, gong: 0.9, nhip: 2, tam: 280,
  banRa(m) { C.ban(m, { dy: 22, v: 240, kieu: 'ten', r: 5, sat: m.dmg * 1.3 }); IK.Am.phat('cungBan'); IK.rungMan(1); },
  ve(B, m, s) {
    const k = s.st === 'gong' ? s.k : 0, a = s.st === 'gong' || s.st === 'danh' ? kep(Math.atan2(G.P.y - 16 - (m.y - 22), Math.abs(G.P.x - m.x)), -0.6, 0.6) : -0.1;
    B.da([[-16, 0], [-12, -18], [12, -18], [16, 0]], '#6a6470').diem(-12, -10, '#4a4450', 24, 1).diem(-3, -18, '#4a4450', 1, 8).elip(0, -22, 9, 9, '#7a7480').diem(2, -25, matDo(s, '#80e0ff'), 4, 4);
    const c = Math.cos(a), sn = Math.sin(a), P = (l, b) => [c * l - sn * b, -34 + sn * l + c * b];
    B.xuong(...P(-18, 0), ...P(20, 0), 3, 3, '#6a4028').xuong(...P(14, -16), ...P(20, 0), 2, 3, '#c8983c').xuong(...P(20, 0), ...P(14, 16), 3, 2, '#c8983c').xuong(...P(14, -16), ...P(14 - k * 24, 0), 0.6, 0.6, '#f0e8d0').xuong(...P(14 - k * 24, 0), ...P(14, 16), 0.6, 0.6, '#f0e8d0');
    if (s.st !== 'danh') B.xuong(...P(14 - k * 24, -1), ...P(30 - k * 10, -1), 1, 1, '#e8dcc0').da([P(28 - k * 10, -4), P(36 - k * 10, -1), P(28 - k * 10, 2)], '#d8d4e4');
  } });
T(32, { ten: 'Lính Khiên', lop: 'nang', w: 24, h: 34, khung: [128, 104, 64, 92], mau: '#c89a50', khien: true,
  ai(m, dt, c) { // đứng chắn trước đồng bọn, húc khiên khi tới gần
    const ban = G.mobs.find((q) => q !== m && !q.boss && q.hp > 0 && q.so !== 32 && Math.abs(q.x - m.x) < 120 && Math.abs(q.y - m.y) < 30);
    if (ban && m.st === 'cho' && c.xa > 40) { m.dir = Math.sign(c.dx) || 1; const dich = ban.x + m.dir * 26; if (Math.abs(dich - m.x) > 6) { m.di = true; C.di(m, Math.sign(dich - m.x) * 34, dt); } return; }
    AI.can(m, dt, c);
  }, duoi: 24, tocDo: 14, tam: 34, gong: 0.6, lao: 110, dai: 0.35, sau: 1.1, taoDon: 30,
  ve(B, m, s) {
    nguoiVe(B, s, { ...linhAn, ao: '#5a3a28', to: 1.2, cao: 1.05, nghi: 0.9, dau: (B, x, y, s) => muAn(B, x - 2, y, s, '#a87840'), cam: (B, x, y, g) => { B.xuong(x - 2, y, x + 8, y - 10, 1.4, 1, '#d8d4e4'); } });
    const x = 14 + (s.st === 'danh' ? 8 : s.st === 'gong' ? -4 * s.k : 0);
    B.da([[x - 5, -54], [x + 8, -51], [x + 10, -14], [x + 2, -4], [x - 5, -14]], '#8a5c34').da([[x - 2, -50], [x + 5, -48], [x + 7, -16], [x + 2, -10], [x - 2, -16]], '#a87840').elip(x + 2, -31, 5, 7, '#e8c547').elip(x + 2, -31, 2.4, 3.4, '#c0342c').diem(x - 4, -52, '#e8c547', 11, 2);
  } });
T(33, { ten: 'Gà Trắng', lop: 'vua', w: 20, h: 22, khung: [112, 80, 56, 70], mau: '#ffffff', sang: '#ffffff',
  ai(m, dt, c) { // gáy gọi thêm lính, bình thường thì chạy trốn
    m.dir = Math.sign(c.dx) || m.dir;
    if (m.st === 'cho') { if (c.xa < 70) { m.di = true; if (!C.di(m, -m.dir * 70, dt)) m.dir *= -1; } if (c.xa < 210 && m.cd <= 0) C.gong(m, 1); }
    else if (m.st === 'gong') { if (m.tt <= 0) { C.vao(m, 'danh', 0.5); IK.Am.keu(700, 0.5, 'sawtooth', 0.07, 1.5); IK.vong(m.x, m.y - 18, '#fff0a0', 60, 2, 0.5); goiDong(m, 30, 3); if (c.xa < 36) C.cham2(m, 20); } }
    else if (m.tt <= 0) { C.vao(m, 'cho', 0); m.cd = 4; }
  },
  ve(B, m, s) {
    const gay = s.st === 'gong' || s.st === 'danh' ? 1 : 0, c = s.di ? Math.sin(s.buoc * 16) * 5 : 0;
    B.xuong(-2, -12, -3 - c, -1, 1.2, 1.2, '#e8a030').xuong(5, -12, 6 + c, -1, 1.2, 1.2, '#e8a030');
    for (let i = 0; i < 4; i++) B.xuong(-10, -20, -24 - i * 2, -36 + i * 8 + Math.sin(s.t * 3 + i) * 2, 3.5, 1, i % 2 ? '#e8e8f0' : '#ffffff');
    B.elip(0, -18, 13, 10, '#f4f4f8').elip(-2, -17, 9, 6, '#d8d8e4').xuong(8, -20, 12 - gay * 3, -32 - gay * 4, 5, 4, '#ffffff');
    const hx = 13 - gay * 3, hy = -34 - gay * 4;
    B.elip(hx, hy, 6, 6, '#ffffff').da([[hx - 4, hy - 4], [hx - 2, hy - 12], [hx + 1, hy - 7], [hx + 3, hy - 11], [hx + 5, hy - 4]], '#d8302c').da([[hx + 5, hy - 2], [hx + 13, hy - gay * 4], [hx + 5, hy + 2]], '#e8b030'); if (gay) B.da([[hx + 5, hy + 1], [hx + 11, hy + 5], [hx + 3, hy + 4]], '#c88820'); B.elip(hx + 3, hy + 5, 2, 3.5, '#d8302c').diem(hx + 1, hy - 2, matDo(s, '#181226'), 2, 2);
  } });

// ========== ải 11 ==========
T(34, { ten: 'Người Đá', lop: 'nang', w: 26, h: 36, khung: [144, 112, 72, 100], mau: '#90e8d0', ai: 'can', duoi: 22, tocDo: 10, tam: 44, gong: 0.85, dai: 0.35, sau: 1.3, taoDon: 48,
  khoiTao(m) { m.giapTruoc = true; }, khiDanh(m) { dapDat(m, 56, m.dmg * 0.8); },
  ve(B, m, s) {
    const c = s.di ? Math.sin(s.buoc * 4) * 3 : 0, gio = s.st === 'gong' ? em(s.k * 1.4) : 0, dap = s.st === 'danh' ? 1 : 0;
    for (const [x, p] of [[-10, -c], [10, c]]) B.xuong(x, -26, x + p, -3, 7, 8, '#4a4658').elip(x + p + 2, -3, 9, 4, '#3a3648');
    B.da([[-18, -28], [16, -28], [24, -52], [12, -68], [-14, -68], [-24, -50]], '#5a5668').da([[-14, -34], [0, -34], [4, -60], [-12, -62]], '#76728a');
    B.elip(-18, -46, 8, 10, '#90e8d0').elip(-19, -48, 4, 5, '#e0fff4'); // lõi sau lưng
    B.diem(-2, -46, '#38344a', 14, 2).diem(6, -44, '#38344a', 2, 14);
    B.elip(10, -70, 10, 9, '#6a6678').diem(12, -73, matDo(s, '#ffd040'), 4, 3).diem(18, -73, matDo(s, '#ffd040'), 2, 3).diem(8, -77, '#4a4658', 14, 3);
    const tx = dap ? 34 : 24 - gio * 8, ty = dap ? -8 : -30 - gio * 52;
    B.xuong(14, -60, tx - 4, (ty - 60) / 2, 7, 6, '#6a6678').xuong(tx - 4, (ty - 60) / 2, tx, ty, 6, 7, '#76728a').elip(tx, ty, 10, 9, '#86829a').diem(tx - 5, ty - 6, '#a8a4bc', 6, 2);
  } });
T(35, { ten: 'Dơi Hang', lop: 'nhe', bay: true, w: 20, h: 12, khung: [96, 64, 48, 40], mau: '#c090d0',
  khoiTao(m) { let y = m.y; while (y > m.y0 - 130 && !IK.dac(m.x, y - 14)) y -= 8; m.y = m.y0 = y; },
  ai(m, dt, c) { // ngủ trên trần, nghe tiếng động mạnh thì lao tới
    const P = G.P, on = Math.abs(P.vx) > 100 || !!P.don || P.dap > 0 || P.ne > 0;
    if (m.st === 'cho') { C.bayToi(m, m.x0, m.y0, 60, dt); if (c.xa < 150 && (on || c.xa < 40) && m.cd <= 0) C.gong(m, 0.4); }
    else if (m.st === 'gong') { m.dir = Math.sign(c.dx) || 1; if (m.tt <= 0) { const a = Math.atan2(P.y - 14 - m.y, c.dx); C.vao(m, 'danh', 0.7); m.vx = Math.cos(a) * 210; m.vy = Math.sin(a) * 210; IK.Am.keu(2600, 0.15, 'square', 0.03, 0.7); } }
    else if (m.st === 'danh') { m.x += m.vx * dt; m.y += m.vy * dt; m.vy -= 260 * dt; C.cham2(m, 10); if (m.tt <= 0) { C.vao(m, 'cho', 0); m.cd = 1.2; m.vx = m.vy = 0; } }
  },
  ve(B, m, s) {
    const ngu = s.st === 'cho' && Math.abs(m.y - m.y0) < 4, y = -10;
    if (ngu) { B.xuong(0, y - 14, 0, y - 8, 1, 1, '#824a86').da([[-2, y - 9], [-10, y - 5], [-11, y + 3], [-7, y + 12], [-1, y + 9]], '#94529e').da([[2, y - 9], [10, y - 5], [11, y + 3], [7, y + 12], [1, y + 9]], '#824a86'); B.xuong(-9, y - 4, -6, y + 10, 0.7, 0.5, '#4a2450').xuong(9, y - 4, 6, y + 10, 0.7, 0.5, '#4a2450').xuong(0, y - 8, 0, y + 6, 1.2, 1, '#4a2450'); B.elip(0, y + 10, 5.5, 5, '#aa6cae'); B.da([[-5, y + 12], [-6, y + 20], [-1, y + 14]], '#aa6cae').da([[5, y + 12], [6, y + 20], [1, y + 14]], '#aa6cae'); B.diem(-4, y + 9, '#1a0c18', 3, 1).diem(2, y + 9, '#1a0c18', 3, 1).diem(-2, y + 6, '#f4ecd8', 1, 2).diem(2, y + 6, '#f4ecd8', 1, 2); return; }
    const v = Math.sin(s.t * 26);
    for (const d of [-1, 1]) B.da([[d * 4, y - 2], [d * 14, y - 10 - v * 10], [d * 26, y - 4 - v * 12], [d * 20, y - 1 - v * 5], [d * 22, y + 5 - v * 4], [d * 13, y + 2], [d * 10, y + 7], [d * 4, y + 3]], '#94529e');
    B.elip(0, y + 1, 7, 6.5, '#aa6cae'); B.da([[-5, y - 4], [-6, y - 13], [-1, y - 5]], '#aa6cae').da([[5, y - 4], [6, y - 13], [1, y - 5]], '#aa6cae'); B.diem(-3, y - 1, matDo(s), 2, 2).diem(2, y - 1, matDo(s), 2, 2).diem(-2, y + 3, '#f4ecd8', 1, 3).diem(2, y + 3, '#f4ecd8', 1, 3);
  } });
T(36, { ten: 'Rết Đá', lop: 'nang', w: 30, h: 16, khung: [160, 80, 80, 66], mau: '#e8a060',
  ai(m, dt, c) { // chui xuống sàn rồi trồi lên ngay chỗ người đứng
    if (m.st === 'cho') { m.dir = Math.sign(c.dx) || 1; m.di = c.xa < 200; if (m.di) C.di(m, m.dir * 36, dt); if (c.xa < 180 && Math.abs(c.dy) < 40 && m.cd <= 0) { C.vao(m, 'chui', 1); IK.bui(m.x, m.y, 16); IK.Am.phat('chanDa'); } }
    else if (m.st === 'chui') { m.anNup = true; if (m.tt <= 0) { const x = c.P.x; if (IK.dungDuoc(x, c.P.y + 1) && !IK.dac(x, c.P.y - 8)) { m.x = x; m.y = c.P.y; } C.gong(m, 0.8); IK.bao({ x: m.x - 22, y: m.y - 8, w: 44, h: 8, t: 0.8, up: () => { if (Math.random() < 0.4) IK.bui(m.x + IK.rnd(-16, 16), m.y, 1); } }); } }
    else if (m.st === 'gong') { m.anNup = true; if (m.tt <= 0) { m.anNup = false; C.vao(m, 'danh', 0.3); IK.hat('manh', m.x, m.y - 4, '#8a7868', 20, 160, 0.6, -PI / 2, 2); IK.rungMan(3); IK.Am.phat('voGo'); if (Math.abs(G.P.x - m.x) < 24 && Math.abs(G.P.y - m.y) < 30) IK.dau({ sat: m.dmg, tuX: m.x, nguon: m, loai: 'cham' }); } }
    else if (m.tt <= 0) { if (m.st === 'danh') C.vao(m, 'nghi', 1.6); else { C.vao(m, 'cho', 0); m.cd = 2.2; } }
  },
  ve(B, m, s) {
    const c = s.t * (s.di ? 12 : 3), troi = s.st === 'danh' ? 1 - s.k : s.st === 'nghi' ? 0 : 0;
    for (let i = 8; i >= 0; i--) { const x = 22 - i * 7, y = -10 - Math.sin(c - i * 0.7) * 2 - troi * Math.max(0, 5 - i) * 7; B.xuong(x, y + 3, x - 4 + Math.sin(c * 2 - i) * 3, -1, 1.6, 0.8, '#c87838').xuong(x, y + 3, x + 3 - Math.sin(c * 2 - i) * 3, -1, 1.4, 0.7, '#8a4c24'); B.elip(x, y, 6.5, 7, i % 2 ? '#6a5048' : '#86685c').diem(x - 3, y - 6, '#a88c7c', 5, 2); }
    const hy = -13 - troi * 36; B.elip(28, hy, 8, 8, '#9a7868').diem(29, hy - 4, matDo(s), 4, 3).da([[33, hy - 2], [44, hy - 6], [40, hy + 1]], '#e8a060').da([[33, hy + 3], [44, hy + 8], [40, hy + 1]], '#e8a060').xuong(30, hy - 7, 38, hy - 18 + Math.sin(s.t * 8) * 2, 0.8, 0.4, '#e8a060');
  } });
T(37, { ten: 'Mắt Đá', lop: 'xa', w: 20, h: 26, khung: [96, 112, 48, 90], mau: '#ff7a90',
  ai(m, dt, c) { // quay chậm theo người rồi chiếu tia
    C.bayToi(m, m.x0, m.y0 - 24 + Math.sin(G.t + m.lech) * 6, 24, dt);
    const dich = Math.atan2(c.P.y - 16 - (m.y - 14), c.dx);
    m.goc ??= dich;
    if (m.st !== 'gong' || m.tt > 0.3) { let d = Math.atan2(Math.sin(dich - m.goc), Math.cos(dich - m.goc)); m.goc += kep(d, -dt * 1.1, dt * 1.1); }
    m.dir = Math.cos(m.goc) >= 0 ? 1 : -1;
    if (m.st === 'cho') { if (c.xa < 210 && m.cd <= 0) C.gong(m, 1.1); }
    else if (m.st === 'gong') { if (m.tt <= 0) { C.vao(m, 'danh', 0.3); tia(m, m.x, m.y - 14, m.goc, 300, '#ff5a78'); IK.Am.phat('L'); } else if (Math.random() < 0.5) IK.hat('sao', m.x + Math.cos(m.goc) * 14, m.y - 14 + Math.sin(m.goc) * 14, '#ff9aa8', 1, 20, 0.2); }
    else if (m.tt <= 0) { C.vao(m, 'cho', 0); m.cd = 1.8; }
  },
  ve(B, m, s) {
    const y = -28, a = Math.atan2(Math.sin(m.goc || 0), Math.abs(Math.cos(m.goc || 0))), g = s.st === 'gong' ? s.k : 0;
    for (let i = 0; i < 6; i++) { const q = s.t + i * 1.047; B.elip(Math.cos(q) * 23, y + Math.sin(q) * 23, 3.5, 3.5, '#7a7080'); }
    B.elip(0, y, 17, 17, '#5a5064').elip(-3, y - 4, 11, 10, '#76687e').elip(3, y, 12, 11, '#f0e8f0');
    B.elip(4 + Math.cos(a) * 5, y + Math.sin(a) * 5, 6, 6, g > 0.5 ? '#ff3a58' : '#c04a78').elip(5 + Math.cos(a) * 7, y + Math.sin(a) * 7, 2.6, 2.6, '#181226').diem(4 + Math.cos(a) * 4, y - 3 + Math.sin(a) * 5, '#ffffff', 2, 2);
    B.da([[-10, y - 13], [3, y - 17], [15, y - 8 - (1 - g) * 2], [2, y - 10]], '#4a4054');
  } });

// ========== ải 12 ==========
T(38, { ten: 'Ma Đói', lop: 'vua', w: 16, h: 30, khung: [112, 96, 56, 86], mau: '#b0c870',
  ai(m, dt, c) { if (c.xa < 190) m.lau = Math.min(10, (m.lau || 0) + dt); m.nhanh = 1 + (m.lau || 0) * 0.14; AI.can(m, dt * (m.st === 'cho' ? 1 : 1 + (m.lau || 0) * 0.05), c); if ((m.lau || 0) > 5 && Math.random() < dt * 8) IK.hat('lua', m.x, m.y - 16, '#ff5a30', 1, 12, 0.3); }, duoi: 34, tam: 30, gong: 0.55, dai: 0.25, sau: 0.6, taoDon: 34,
  ve(B, m, s) { nguoiVe(B, s, { da: '#a8b878', ao: '#5a5438', quan: '#38342a', to: 0.72, gu: 0.9, nghi: 1, dau: (B, x, y, s) => { B.elip(x, y, 8, 8.5, '#a8b878').elip(x + 2, y - 1, 3, 3.5, '#1c2410').elip(x + 7, y - 1, 2, 3.5, '#1c2410').diem(x + 2, y - 2, matDo(s, '#d8ff60'), 2, 2); B.elip(x + 4, y + 5, 3.5, s.st === 'danh' ? 4 : 2, '#1c2410'); for (const d of [-5, -1, 3]) B.xuong(x + d, y - 7, x + d - 3, y - 14, 0.7, 0.3, '#3a3a2c'); }, sau: (B, vx, vy, hong) => { B.elip(3, hong - 4, 8, 7, '#b8c888'); }, cam: (B, x, y) => { for (const d of [-2, 1, 4]) B.xuong(x, y, x + 8, y + d, 0.8, 0.3, '#e8f0c8'); } }); } });
T(39, { ten: 'Xương Khô', lop: 'nhe', w: 16, h: 30, khung: [112, 96, 56, 86], mau: '#f0e8d0', sang: '#ffffff', duoi: 36, tocDo: 24, tam: 34, gong: 0.5, dai: 0.25, sau: 0.8, taoDon: 36,
  khoiTao(m) { m.khiSapChet = () => { if (m.dungLai) return true; m.dungLai = true; m.hp = 1; m.anNup = true; C.vao(m, 'dong', 2.2); IK.hat('manh', m.x, m.y - 12, '#e8e0c8', 14, 100, 0.7); IK.Am.phat('voGo'); return false; }; },
  ai(m, dt, c) { if (m.st === 'dong') { if (m.tt <= 0) { m.anNup = false; m.hp = Math.ceil(m.hpMax * 0.6); C.vao(m, 'nghi', 0.5); IK.Am.phat('go'); IK.vong(m.x, m.y - 14, '#c0ffc0', 24, 2); } return; } AI.can(m, dt, c); },
  ve(B, m, s) {
    const x_ = '#e8e0c8';
    if (s.st === 'dong') { const n = kep(s.k * 1.4 - 0.4, 0, 1); B.elip(6 - n * 4, -6 - n * 32, 7, 6.5, x_).diem(6 - n * 4, -8 - n * 32, '#1a1408', 3, 3); for (let i = 0; i < 7; i++) { const x = -16 + i * 5; B.xuong(x * (1 - n * 0.7), -2 - n * i * 4, x * (1 - n * 0.7) + 7, -4 - n * i * 4 - (i % 3), 1.6, 1.6, x_); } return; }
    const c = s.di ? Math.sin(s.buoc * 9) : 0;
    for (const [d, p] of [[-4, -c], [4, c]]) B.xuong(d, -20, d + p * 4, -11, 1.8, 1.4, x_).xuong(d + p * 4, -11, d + p * 7, -1, 1.4, 1.2, x_).diem(d + p * 7, -2, x_, 5, 2);
    B.xuong(0, -20, 1, -38, 1.6, 1.6, x_).elip(0, -20, 5, 2.5, x_); for (let i = 0; i < 4; i++) B.xuong(-5 + i * 0.4, -35 + i * 4, 8 - i * 0.6, -36 + i * 4, 1.1, 1.1, x_);
    B.elip(3, -45, 7.5, 7, x_).elip(2, -40, 5, 3, '#d8ccb0').elip(4, -46, 2.2, 2.6, '#1a1408').elip(9, -46, 1.6, 2.6, '#1a1408').diem(4, -46, matDo(s, '#90ff90'), 2, 2).diem(3, -40, '#1a1408', 7, 1);
    const g = gocTay(s, 0.6), gx = 2 + Math.sin(g) * 11, gy = -34 + Math.cos(g) * 11, ex = gx + Math.sin(g + 0.5) * 11, ey = gy + Math.cos(g + 0.5) * 11;
    B.xuong(1, -35, gx, gy, 1.5, 1.3, x_).xuong(gx, gy, ex, ey, 1.3, 1.1, x_).xuong(ex, ey, ex + Math.sin(g + 1.2) * 16, ey + Math.cos(g + 1.2) * 16, 1.8, 0.7, '#a89878');
  } });
T(40, { ten: 'Đèn Ma', lop: 'xa', bay: true, w: 18, h: 22, khung: [80, 96, 40, 66], mau: '#a0ffc0',
  ai(m, dt, c) { // né người, hồi máu cho quái khác
    const ban = G.mobs.find((q) => q !== m && !q.boss && q.so !== 40 && q.hp > 0 && q.hp < q.hpMax && Math.abs(q.x - m.x) < 150);
    const tx = c.xa < 80 ? m.x - Math.sign(c.dx) * 60 : ban ? ban.x : m.x0, ty = (ban ? ban.y - 48 : m.y0 - 20) + Math.sin(G.t * 2 + m.lech) * 8;
    C.bayToi(m, tx, ty, 46, dt);
    if (ban && m.st === 'cho' && m.cd <= 0) C.gong(m, 0.8);
    else if (m.st === 'gong') { if (m.tt <= 0) { C.vao(m, 'danh', 0.4); if (ban) { ban.hp = Math.min(ban.hpMax, ban.hp + Math.round(ban.hpMax * 0.35)); IK.setNoi(m.x, m.y - 12, ban.x, ban.y - ban.h / 2, '#a0ffc0'); IK.chu(ban.x, ban.y - ban.h - 8, '+hồi', '#a0ffc0', 8); } } }
    else if (m.st === 'danh' && m.tt <= 0) { C.vao(m, 'cho', 0); m.cd = 2.6; }
    if (c.xa < 30) { m.trung = false; C.cham2(m, 8); }
  },
  ve(B, m, s) {
    const y = -24 + Math.sin(s.t * 3) * 2, g = s.st === 'gong' ? s.k : 0;
    B.xuong(0, y - 24, 0, y - 16, 0.8, 0.8, '#3a2c20').da([[-6, y - 18], [6, y - 18], [9, y - 15], [-9, y - 15]], '#2a4a38');
    B.elip(0, y, 13 + g * 3, 15, '#c8e8d0').elip(0, y, 8, 12, '#e8fff0').elip(1, y + 1, 4 + g * 3, 6 + g * 3, '#60ff90'); for (const d of [-9, -3, 4, 10]) B.xuong(d, y - 12, d, y + 12, 0.4, 0.4, '#7aa890');
    B.diem(-4, y - 3, '#0c3020', 3, 4).diem(4, y - 3, '#0c3020', 3, 4).diem(-1, y + 7, '#0c3020', 4, 2); B.da([[-9, y + 15], [9, y + 15], [6, y + 18], [-6, y + 18]], '#2a4a38');
    for (let i = -1; i <= 1; i++) B.xuong(i * 4, y + 18, i * 5 + Math.sin(s.t * 4 + i) * 3, y + 30, 1, 0.6, '#a0d8b8');
  } });

// ========== ải 13 ==========
T(41, { ten: 'Quỷ Một Giò', lop: 'vua', w: 20, h: 32, khung: [112, 112, 56, 100], mau: '#e87060', ai: 'vo', tam: 190, nhay: 240, gong: 0.45, sau: 0.55, cd: 0.3, khiDap(m) { dapDat(m, 34, m.dmg); },
  ve(B, m, s) { nguoiVe(B, { ...s, di: s.st === 'danh' }, { da: '#c85a4a', ao: '#7a2c2c', quan: '#3a1c1c', chan: true, cao: 1.1, to: 1.1, mat: '#ffe040', nghi: s.st === 'danh' ? -2 : 0.3, dau: (B, x, y, s) => { B.elip(x, y, 8, 8, '#c85a4a').da([[x - 2, y - 7], [x + 2, y - 18], [x + 5, y - 7]], '#f0e0b0').elip(x + 4, y - 1, 3.5, 3, '#fff4c0').diem(x + 4, y - 2, '#181226', 2, 3); rang(B, x, y + 4, 2); B.xuong(x - 8, y - 4, x - 13, y + 8, 2.4, 0.8, '#3a1414'); }, cam: (B, x, y, g) => B.xuong(x, y, x + Math.cos(g) * 18, y + Math.sin(g) * 18, 2, 5, '#6a4028').elip(x + Math.cos(g) * 18, y + Math.sin(g) * 18, 5, 5, '#8a5c34') }); } });
T(42, { ten: 'Ma Cà Rồng', lop: 'bay', w: 14, h: 14, khung: [80, 80, 40, 52], mau: '#ff8aa0',
  ai(m, dt, c) { // đầu lìa thân bay lượn, lượn vòng rồi cắn
    m.dir = Math.sign(c.dx) || m.dir;
    if (m.st === 'cho') { const gan = c.xa < 180, a = G.t * 2 + m.lech; C.bayToi(m, (gan ? c.P.x : m.x0) + Math.cos(a) * 62, (gan ? c.P.y - 40 : m.y0) + Math.sin(a) * 26, 105, dt); if (gan && m.cd <= 0) C.gong(m, 0.5); }
    else if (m.st === 'gong') { if (m.tt <= 0) { C.vao(m, 'danh', 0.45); const a = Math.atan2(c.P.y - 22 - m.y, c.dx); m.vx = Math.cos(a) * 240; m.vy = Math.sin(a) * 240; } }
    else if (m.st === 'danh') { m.x += m.vx * dt; m.y += m.vy * dt; if (C.cham2(m, 8)) m.hp = Math.min(m.hpMax, m.hp + 8); if (m.tt <= 0) { C.vao(m, 'cho', 0); m.cd = 1.6; m.vx = m.vy = 0; } }
  },
  ve(B, m, s) {
    const y = -14, mo = s.st === 'danh' || s.st === 'gong' ? 4 : 1;
    for (let i = 0; i < 4; i++) B.xuong(-2 - i, y + 7, -8 - i * 4 + Math.sin(s.t * 7 + i) * 3, y + 18 + i * 2, 1.6, 0.4, i % 2 ? '#c02848' : '#e8607a');
    for (let i = 0; i < 3; i++) B.xuong(-5, y - 3 + i * 3, -18 - i * 2, y - 8 + i * 7 + Math.sin(s.t * 9 + i) * 3, 2.6, 0.5, '#181020');
    B.elip(0, y, 10, 10, '#d8d0e8').da([[-11, y - 2], [-6, y - 12], [6, y - 11], [10, y - 4], [2, y - 6], [-4, y + 3]], '#181020');
    B.diem(1, y - 2, '#ff2848', 3, 3).diem(7, y - 2, '#ff2848', 2, 3); B.elip(5, y + 5, 4, mo, '#4a0818').diem(2, y + 4, '#ffffff', 1, 3).diem(7, y + 4, '#ffffff', 1, 3);
  } });
T(43, { ten: 'Lính Cai Ngục', lop: 'vua', w: 22, h: 34, khung: [160, 112, 64, 100], mau: '#c0b0d0', ai: 'banXa', gong: 0.75, nhip: 2.4, tam: 150,
  banRa(m, c) { // quăng xích kéo người lại
    C.ban(m, { dy: 22, v: 230, r: 5, t: 0.75, khiTrung: () => { if (IK.dau({ sat: m.dmg, tuX: m.x, nguon: null, loai: 'dan', hat: false })) { const P = G.P; P.bat = 0.28; P.don = null; P.vx = Math.sign(m.x - P.x) * 320; P.vy = -120; P.dat = false; IK.setNoi(m.x, m.y - 22, P.x, P.y - 18, '#d8d0e8'); } },
      ve: (g, d) => { g.strokeStyle = '#0b0816'; g.lineWidth = 3; g.beginPath(); g.moveTo(m.x + m.dir * 10, m.y - 22); g.lineTo(d.x, d.y); g.stroke(); g.strokeStyle = '#a8a0b8'; g.lineWidth = 1.5; g.setLineDash([3, 2]); g.stroke(); g.setLineDash([]); g.fillStyle = '#ff6a28'; g.beginPath(); g.arc(d.x, d.y, 4.5, 0, 7); g.fill(); g.fillStyle = '#e8e0f0'; g.beginPath(); g.arc(d.x, d.y, 3, 0, 7); g.fill(); } }); },
  ve(B, m, s) { nguoiVe(B, s, { da: '#9a8ab0', ao: '#2c2438', quan: '#1c1826', to: 1.2, cao: 1.08, mat: '#ff5a40', nghi: s.st === 'gong' ? -2.4 + Math.sin(s.t * 16) * 0.5 : 0.4, dau: (B, x, y, s) => { B.elip(x, y, 8, 8, '#9a8ab0').da([[x - 10, y - 3], [x - 6, y - 12], [x + 7, y - 12], [x + 10, y - 3]], '#1c1826').diem(x - 9, y - 4, '#c0342c', 19, 2).diem(x + 2, y, matDo(s, '#181226'), 3, 2).diem(x + 3, y + 5, '#181226', 6, 2); }, cam: (B, x, y, g, s) => { for (let i = 1; i <= 5; i++) B.elip(x + Math.sin(s.t * 3 + i) * 2 - (s.st === 'gong' ? i * 3 : 0), y + i * (s.st === 'gong' ? -1 : 3.6), 2, 2, i % 2 ? '#a8a0b8' : '#6a6478'); B.elip(x - (s.st === 'gong' ? 17 : 0), y + (s.st === 'gong' ? -6 : 22), 4.5, 4.5, '#c8c0d8'); } }); } });

// ========== ải 14 ==========
const quyThu = (s, o) => ({ da: o.da, ao: o.ao, quan: '#3a2418', to: 1.3, cao: 1.15, that: '#c89a40', ...o });
T(44, { ten: 'Quỷ Đầu Trâu', lop: 'nang', w: 28, h: 40, khung: [160, 128, 72, 116], mau: '#e86040',
  ai(m, dt, c) { // cúi đầu húc, húc qua là gãy bục tạm
    if (m.st === 'cho') { m.dir = Math.sign(c.dx) || 1; if (c.xa < 170 && Math.abs(c.dy) < 40 && m.cd <= 0) { C.gong(m, 0.8); IK.Am.phat('gam'); } else if (c.xa < 210) { m.di = true; C.di(m, m.dir * 24, dt); } }
    else if (m.st === 'gong') { if (Math.random() < dt * 16) IK.bui(m.x - m.dir * 8, m.y, 1); if (m.tt <= 0) C.vao(m, 'danh', 0.9); }
    else if (m.st === 'danh') { m.di = true; if (!C.di(m, m.dir * 200, dt)) { m.tt = 0; IK.rungMan(5); IK.bui(m.x + m.dir * 16, m.y - 16, 16); IK.trangThai(m, 'choang', 1.2); } for (const v of G.vat) if (v.hp > 0 && Math.abs(v.x - m.x - m.dir * 16) < 18 && Math.abs(v.y - m.y) < 40) v.pha(v, 30); C.cham(m, 34, 40, m.dmg * 1.2); if (m.tt <= 0 && m.st === 'danh') C.vao(m, 'nghi', 1.3); }
    else if (m.tt <= 0) { C.vao(m, 'cho', 0); m.cd = 1.4; }
  },
  ve(B, m, s) { const huc = s.st === 'danh' || s.st === 'gong'; nguoiVe(B, s, quyThu(s, { da: '#8a3428', ao: '#4a2418', gu: huc ? 1 : 0.2, dau: (B, x, y, s) => { B.elip(x, y, 10, 9.5, '#6a3020').elip(x + 8, y + 4, 7, 5.5, '#9a5c48').diem(x + 11, y + 3, '#2a0c08', 2, 2); B.xuong(x - 3, y - 7, x - 12, y - 15, 2.6, 1.6, '#e8dcb8').xuong(x - 12, y - 15, x - 8, y - 22, 1.6, 0.5, '#e8dcb8').xuong(x + 4, y - 8, x + 14, y - 14, 2.6, 1.6, '#f4ecc8').xuong(x + 14, y - 14, x + 13, y - 22, 1.6, 0.5, '#f4ecc8'); B.diem(x + 3, y - 3, matDo(s), 4, 3); B.elip(x + 11, y + 10, 3, 3, '#e8c547').elip(x + 11, y + 10, 1.4, 1.4, '#6a3020'); }, cam: (B, x, y, g) => { const c = Math.cos(g), sn = Math.sin(g); B.xuong(x - c * 8, y - sn * 8, x + c * 28, y + sn * 28, 2, 2, '#5a3a24').xuong(x + c * 24 - sn * 9, y + sn * 24 + c * 9, x + c * 32 + sn * 9, y + sn * 32 - c * 9, 3, 3, '#a8a4b8'); } })); } });
T(45, { ten: 'Quỷ Mặt Ngựa', lop: 'nang', w: 24, h: 40, khung: [160, 128, 72, 116], mau: '#a080e0',
  ai(m, dt, c) { // áp sát sau lưng thì đá hậu, xa thì nhảy tới
    if (m.st === 'cho') { m.dir = Math.sign(c.dx) || 1; if (c.xa < 44 && Math.abs(c.dy) < 40 && m.cd <= 0) { m.kieu = 'da'; C.gong(m, 0.5); } else if (c.xa < 180 && m.cd <= 0 && m.dat) { m.kieu = 'nhay'; C.gong(m, 0.65); } else if (c.xa < 210) { m.di = true; C.di(m, m.dir * 30, dt); } }
    else if (m.st === 'gong') { if (m.tt <= 0) { if (m.kieu === 'nhay') { C.vao(m, 'danh', 1.2); m.vy = -320; m.vx = kep(c.dx / 0.7, -240, 240); m.dat = false; } else C.vao(m, 'danh', 0.3); IK.Am.phat('vung'); } }
    else if (m.st === 'danh') { if (m.kieu === 'nhay') { C.di(m, m.vx, dt, true); C.cham2(m, 14); if (m.dat && m.tt < 1.1) { m.vx = 0; dapDat(m, 46, m.dmg); C.vao(m, 'nghi', 1.1); } } else C.cham(m, 46, 38, m.dmg); if (m.st === 'danh' && m.tt <= 0) C.vao(m, 'nghi', 1); }
    else if (m.tt <= 0) { C.vao(m, 'cho', 0); m.cd = 1.3; }
  },
  ve(B, m, s) { const da = m.kieu === 'da' && s.st === 'danh'; nguoiVe(B, s, quyThu(s, { da: '#5a4478', ao: '#282048', nghi: 0.4, dau: (B, x, y, s) => { B.elip(x, y, 7.5, 9, '#4a3468').xuong(x + 2, y + 1, x + 13, y + 11, 6, 4, '#5a4478').diem(x + 13, y + 10, '#1a0c28', 2, 2).da([[x - 4, y - 7], [x - 3, y - 18], [x + 2, y - 8]], '#4a3468').xuong(x - 5, y - 8, x - 12, y + 10, 3.5, 1, '#e8e0f8'); B.diem(x + 2, y - 3, matDo(s), 3, 3); }, cam: (B, x, y, g) => giao(B, x, y, g, 26) })); if (da) B.xuong(0, -26, 24, -24, 5, 4, '#282048').elip(28, -24, 6, 5, '#1a0c28'); } });
T(46, { ten: 'Phán Quan', lop: 'xa', w: 20, h: 36, khung: [128, 112, 56, 100], mau: '#e8c860', ai: 'banXa', gong: 0.8, nhip: 3, tam: 240, xuyenTuong: true, dungYen: true,
  banRa(m) { // viết sổ, đánh dấu: dấu nổ sau một lúc ở đúng chỗ người đứng
    const P = G.P, x = P.x, y = P.y - 14;
    IK.bao({ kieu: 'tron', x, y, r: 22, t: 1.1, no: () => { IK.noHieu(x, y, 30, '#ff5a40', 'lua'); if (Math.hypot(G.P.x - x, G.P.y - 14 - y) < 24) IK.dau({ sat: m.dmg * 1.4, tuX: x, loai: 'moi' }); } });
    IK.chu(x, y - 26, '判', '#ff7a5a', 16); IK.Am.phat('set');
  },
  ve(B, m, s) { nguoiVe(B, s, { da: '#d8b090', ao: '#6a1c24', quan: '#2a1018', to: 1.15, cao: 1.1, that: '#e8c547', nghi: 0.9, dau: (B, x, y, s) => { B.elip(x, y, 7.5, 7.5, '#d8b090').da([[x - 8, y - 4], [x - 7, y - 14], [x + 6, y - 14], [x + 8, y - 4]], '#181018').xuong(x - 14, y - 9, x + 14, y - 10, 1.4, 1.4, '#181018').diem(x - 1, y - 9, '#e8c547', 3, 3).diem(x + 2, y - 2, matDo(s, '#181226'), 3, 2).diem(x + 1, y - 4, '#181018', 6, 1); B.da([[x + 1, y + 3], [x + 8, y + 3], [x + 6, y + 18 + Math.sin(s.t * 2)], [x + 2, y + 12]], '#181018'); }, cam: (B, x, y, g, s) => { const viet = s.st === 'gong'; B.xuong(x, y, x + 6 + (viet ? Math.sin(s.t * 30) * 3 : 0), y + 11, 1.2, 0.6, '#c29a6a').elip(x + 6, y + 11, 2, 2.5, '#d8302c'); }, sau: (B, vx, vy) => { B.da([[vx + 6, vy + 6], [vx + 22, vy + 3], [vx + 23, vy + 14], [vx + 7, vy + 17]], '#e9e2cf').diem(vx + 10, vy + 8, '#3a2c20', 10, 1).diem(vx + 10, vy + 11, '#c0342c', 8, 1); } }); } });

// ========== ải 15 ==========
T(47, { ten: 'Bóng Mực', lop: 'vua', w: 16, h: 30, khung: [112, 96, 56, 86], mau: '#8a84f0', ai: 'can', duoi: 70, tocDo: 30, tam: 38, gong: 0.4, dai: 0.22, sau: 0.5, taoDon: 40,
  khoiTao(m) { m.combo = 0; },
  khiDanh(m) { m.combo = (m.combo + 1) % 3; if (m.combo) m.cd = 0; }, cd: 0.1,
  ve(B, m, s) { nguoiVe(B, s, { da: '#2a2058', ao: '#181040', quan: '#100a2c', that: '#8a84f0', mat: '#ffffff', nghi: 0.6, dau: (B, x, y) => { B.elip(x, y, 7, 7, '#181040').elip(x - 3, y - 9, 3.5, 3.5, '#181040').xuong(x - 6, y - 3, x - 16, y + 2 + Math.sin(s.t * 7) * 3, 2, 0.6, '#5a52d0').diem(x + 2, y - 2, matDo(s, '#ffffff'), 3, 2).diem(x + 7, y - 2, matDo(s, '#ffffff'), 1, 2); }, cam: (B, x, y, g) => { const c = Math.cos(g), sn = Math.sin(g); B.xuong(x - c * 8, y - sn * 8, x + c * 20, y + sn * 20, 1.2, 1.2, '#5a52d0').xuong(x + c * 20, y + sn * 20, x + c * 30, y + sn * 30, 3.5, 0.5, '#bcb8ff'); } }); for (let i = 0; i < 3; i++) B.diem(-8 + i * 7, -10 + ((s.t * 24 + i * 11) % 12), '#8a84f0', 2, 3); } });
T(48, { ten: 'Trang Rách', lop: 'nhe', bay: true, w: 16, h: 14, khung: [64, 64, 32, 44], mau: '#f4eeda', sang: '#ffffff',
  khoiTao(m) { if (!m.con) for (let i = 0; i < 2; i++) G.mobs.push(IK.taoQuai(48, m.x + (i ? 22 : -22), m.y - 8, { con: true, trieu: true })); m.y -= 34; m.y0 = m.y; m.hp = m.hpMax = Math.ceil(m.hpMax * 0.45); m.dmg *= 0.7; },
  ai(m, dt, c) { // bay thành đàn, xoáy tới cắt ngang
    if (m.st === 'cho') { const gan = c.xa < 180; C.bayToi(m, (gan ? c.P.x : m.x0) + Math.cos(G.t * 2.4 + m.lech) * 54, (gan ? c.P.y - 26 : m.y0) + Math.sin(G.t * 3.1 + m.lech) * 30, 90, dt); if (gan && m.cd <= 0 && c.xa < 90) C.gong(m, 0.5); }
    else if (m.st === 'gong') { if (m.tt <= 0) { C.vao(m, 'danh', 0.6); const a = Math.atan2(c.P.y - 16 - m.y, c.dx); m.vx = Math.cos(a) * 200; m.vy = Math.sin(a) * 200; m.dir = Math.sign(m.vx) || 1; IK.Am.phat('thoi'); } }
    else if (m.st === 'danh') { m.x += m.vx * dt; m.y += m.vy * dt; C.cham2(m, 9); if (m.tt <= 0) { C.vao(m, 'cho', 0); m.cd = IK.rnd(1.4, 2.8); m.vx = m.vy = 0; } }
  },
  ve(B, m, s) {
    const y = -12, a = s.st === 'danh' ? s.t * 30 : Math.sin(s.t * 5) * 0.5 + (s.st === 'gong' ? s.k * 6 : 0), c = Math.cos(a), sn = Math.sin(a);
    const P = (x, yy) => [x * c - yy * sn, y + x * sn + yy * c];
    B.da([P(-11, -9), P(3, -11), P(6, -6), P(12, -7), P(9, 3), P(12, 10), P(-3, 8), P(-6, 11), P(-10, 4)], '#f4eeda').da([P(-11, -9), P(-2, -2), P(-10, 4)], '#d0c4a8');
    for (let i = -1; i <= 1; i++) B.xuong(...P(-5, i * 4), ...P(6, i * 4 - 1), 0.6, 0.6, '#4a3c70'); B.elip(...P(2, -1), 2.4, 2.4, matDo(s, '#8a84f0'));
  } });
T(49, { ten: 'Chữ Sống', lop: 'vua', w: 22, h: 22, khung: [96, 96, 48, 80], mau: '#bcb8ff',
  khoiTao(m) { m.chu = IK.chon(['山', '火', '人', '心', '木']); m.y0 = m.y; },
  ai(m, dt, c) { // bay lên trên đầu người rồi rơi xuống thành bẫy
    if (m.st === 'cho') { C.bayToi(m, m.x0, m.y0, 40, dt); if (c.xa < 160 && m.cd <= 0) { C.vao(m, 'len', 0.8); } }
    else if (m.st === 'len') { m.bay = true; const ty = Math.max(c.P.y - 92, 30); C.bayToi(m, c.P.x, ty, 190, dt); if (m.tt <= 0) { C.gong(m, 0.55); const san = IK.sanDuoi(m.x, m.y) ?? c.P.y; IK.bao({ x: m.x - 13, y: san - 6, w: 26, h: 6, t: 0.55 }); } }
    else if (m.st === 'gong') { if (m.tt <= 0) { C.vao(m, 'danh', 1.4); m.bay = false; m.vy = 80; } }
    else if (m.st === 'danh') { C.roi(m, dt); if (!m.dat) C.cham2(m, 12, m.dmg * 1.3); if (m.dat) { C.vao(m, 'nghi', 2); IK.rungMan(3); IK.bui(m.x, m.y, 12); IK.Am.phat('trong'); IK.World_vetMuc(m.x, m.y); for (const d of [-1, 1]) IK.danQuai({ x: m.x + d * 12, y: m.y - 5, vx: d * 110, vy: 0, sat: m.dmg * 0.6, nguon: null, mau: '#8a84f0', t: 0.7 }); } }
    else { C.roi(m, dt); if (m.tt <= 0) { C.vao(m, 'cho', 0); m.cd = 2.4; m.bay = true; m.x0 = m.x; m.y0 = m.y - 40; m.trung = false; } }
  },
  tuRoi: true,
  ve(B, m, s) {
    const y = -22, k = (m.chu.codePointAt(0) % 5), c = matDo(s, '#8a84f0'), g = s.st === 'nghi' ? 0.85 : 1;
    const net = (x0, y0, x1, y1) => B.xuong(x0 * g, y + y0 * g, x1 * g, y + y1 * g, 3.6, 2.6, '#181040').xuong(x0 * g, y + y0 * g, x1 * g, y + y1 * g, 1.4, 0.8, c);
    if (k === 0) { net(0, -18, 0, 14); net(-15, -2, -15, 14); net(15, -2, 15, 14); net(-15, 14, 15, 14); }
    else if (k === 1) { net(0, -18, -2, 0); net(-2, 0, -15, 16); net(0, 0, 15, 16); net(-12, -9, -8, -1); net(13, -11, 8, -3); }
    else if (k === 2) { net(1, -17, -3, 0); net(-3, 0, -16, 16); net(0, -4, 6, 7); net(6, 7, 17, 16); }
    else if (k === 3) { net(-6, -3, -8, 12); net(-8, 12, 9, 13); net(9, 13, 12, 4); net(0, -16, 4, -8); net(-15, 0, -11, 8); net(14, -6, 17, 3); }
    else { net(0, -18, 0, 17); net(-15, -6, 15, -6); net(-2, -4, -15, 12); net(2, -4, 15, 12); }
    B.diem(-7, y - 5, '#ffffff', 4, 4).diem(4, y - 5, '#ffffff', 4, 4).diem(-5, y - 4, '#181040', 2, 3).diem(6, y - 4, '#181040', 2, 3);
  } });
T(50, { ten: 'Mực Khổng Lồ', lop: 'nang', w: 34, h: 30, khung: [144, 112, 72, 96], mau: '#8a70e0', ai: 'vo', tam: 120, nhay: 210, gong: 0.75, sau: 1.1, khiDap(m) { dapDat(m, 30 * (m.co || 1), m.dmg); },
  khoiTao(m) { if (m.co) { m.w *= m.co; m.h *= m.co; m.hp = m.hpMax = Math.ceil(m.hpMax * 0.35); m.dmg *= 0.7; } m.khiChet = () => { if (m.co) return; for (const d of [-1, 1]) { const q = IK.themMob(50, m.x + d * 12, m.y - 6, { co: 0.62, thuc: true, trieu: true }); q.vx = d * 120; } }; },
  ve(B, m, s) {
    const co = m.co || 1, nen = s.st === 'gong' ? 1 - s.k * 0.3 : s.st === 'danh' ? 1.15 : 1 + Math.sin(s.t * 4) * 0.05, h = 48 * nen * co, w = 32 * co / Math.sqrt(nen);
    B.elip(0, -h * 0.45, w, h * 0.55, '#1c1048').elip(-w * 0.2, -h * 0.6, w * 0.65, h * 0.35, '#2c1c6c').elip(-w * 0.4, -h * 0.75, w * 0.25, h * 0.13, '#7a62d0');
    for (let i = -2; i <= 2; i++) B.elip(i * w * 0.45, -5 * co + Math.sin(s.t * 5 + i), 9 * co, 6 * co, '#1c1048');
    for (const [x, r] of [[0.1, 7], [0.55, 5]]) B.elip(w * x, -h * 0.62, r * co, r * co, '#f4f0ff').elip(w * x + 2, -h * 0.62, r * co * 0.5, r * co * 0.55, matDo(s, '#181040'));
    B.elip(w * 0.3, -h * 0.34, 11 * co, (s.st === 'danh' ? 9 : 4) * co, '#08041c');
    for (let i = 0; i < 3; i++) B.elip(-w * 0.6 + i * w * 0.55, -h * 0.9 + ((s.t * 14 + i * 13) % (h * 0.5)), 2.6, 3.6, '#4a34a8');
  } });
})();
