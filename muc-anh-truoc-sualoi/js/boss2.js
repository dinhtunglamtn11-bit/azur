// 14 trùm còn lại (ải 2 đến 15). Khung chung ở boss.js.
(() => {
'use strict';
const IK = window.IK;
const G = IK.G;
const TC = IK.TC;
const { kep, em } = IK;
const PI = Math.PI;
const T = IK.themTrum;

// ---------- công cụ đòn ----------
const trongA = (m, x, le = 20) => kep(x, m.A.x0 + le, m.A.x1 - le);
const huong = (m, c) => Math.atan2(c.P.y - 16 - (m.y - m.h * 0.6), c.P.x - m.x);
const banQuat = (m, o) => { // chùm đạn hình quạt
  const x = o.x ?? m.x + m.dir * m.w / 2, y = o.y ?? m.y - m.h * 0.6, a0 = o.goc ?? Math.atan2(G.P.y - 16 - y, G.P.x - x), n = o.n ?? 3;
  for (let i = 0; i < n; i++) { const a = a0 + (i - (n - 1) / 2) * (o.toe ?? 0.22); IK.danQuai({ x, y, vx: Math.cos(a) * (o.v ?? 130), vy: Math.sin(a) * (o.v ?? 130), sat: o.sat ?? m.dmg * 0.7, mau: o.mau ?? m.mau, r: o.r ?? 4.5, kieu: o.kieu, g: o.g, nguon: null }); }
};
const vongDan = (m, n, v, mau, lech = 0) => { for (let i = 0; i < n; i++) { const a = i / n * PI * 2 + lech; IK.danQuai({ x: m.x, y: m.y - m.h / 2, vx: Math.cos(a) * v, vy: Math.sin(a) * v, sat: m.dmg * 0.6, mau, nguon: null }); } };
// lao ngang: báo đường lao rồi phóng
const lao = (ten, o = {}) => ({ ten, gd: o.gd || 1, bao: o.bao ?? 0.8, dai: o.dai ?? 0.8, nghi: o.nghi ?? 1.2,
  khoiDong(m) { IK.bao({ x: m.dir > 0 ? m.x : m.x - 260, y: m.A.san - (o.cao || 34), w: 260, h: o.cao || 34, t: o.bao ?? 0.8 }); },
  danh() { IK.Am.phat('vungNang'); },
  buoc(m, dt) { m.x = trongA(m, m.x + m.dir * (o.v || 300) * dt, m.w / 2); TC.cham(m, m.x + m.dir * 10, m.A.san, m.w + 14, o.cao || 34, m.dmgNang); IK.bui(m.x - m.dir * m.w / 2, m.A.san, 2); } });
// nhảy đập xuống chỗ người, tỏa sóng sàn
const dapNhay = (ten, o = {}) => ({ ten, gd: o.gd || 1, bao: o.bao ?? 0.8, dai: 0.75, nghi: o.nghi ?? 1.3,
  khoiDong(m, c) { m.tam.x0 = m.x; m.tam.x1 = trongA(m, c.P.x, m.w / 2); IK.bao({ x: m.tam.x1 - m.w / 2, y: m.A.san - 14, w: m.w, h: 14, t: (o.bao ?? 0.8) + 0.6 }); },
  buoc(m, dt, c, k) { const q = Math.min(1, k / 0.8); m.x = IK.tron(m.tam.x0, m.tam.x1, q); m.y = m.A.san - Math.sin(q * PI) * 90; if (q >= 1 && !m.tam.no) { m.tam.no = true; m.y = m.A.san; IK.rungMan(6); IK.Am.phat('trong'); IK.bui(m.x, m.y, 30); IK.vong(m.x, m.y - 6, m.mau, 60, 5); TC.cham(m, m.x, m.A.san, m.w + 10, 30, m.dmgNang); TC.song(m, m.x + 20, 150); TC.song(m, m.x - 20, -150); o.them?.(m); } },
  xong(m) { m.y = m.A.san; } });
// gọi quái phụ
const goiBay = (ten, so, o = {}) => ({ ten, gd: o.gd || 1, bao: 0.9, dai: 0.4, nghi: 1.3,
  duoc: (m) => G.mobs.filter((q) => !q.boss && q.hp > 0).length < (o.toiDa || 2),
  danh(m) { IK.Am.phat(o.tieng || 'gam'); IK.vong(m.x, m.y - m.h / 2, m.mau, 90, 3, 0.6); for (const d of [-1, 1]) TC.goi(m, so, trongA(m, m.x + d * 80, 24), m.A.san); } });
// mưa vật rơi
const muaRoi = (ten, n, mau, o = {}) => ({ ten, gd: o.gd || 1, bao: 0.7, dai: 0.6, nghi: o.nghi ?? 1.3,
  danh(m, c) { for (let i = 0; i < n; i++) TC.roiDa(m, trongA(m, c.P.x + (i - (n - 1) / 2) * 44 + IK.rnd(-12, 12), 14), 0.8 + i * 0.12, m.dmg, mau); } });
// cột nổ nối nhau từ trùm ra
const chuoiCot = (ten, o = {}) => ({ ten, gd: o.gd || 1, bao: 0.7, dai: 0.5, nghi: o.nghi ?? 1.3,
  khoiDong(m) { for (let i = 0; i < (o.n || 7); i++) TC.cot(m, trongA(m, m.x + m.dir * (40 + i * 34), 14), 24, o.cao || 56, 0.7 + i * 0.13, m.dmg, o.hieu); } });
const hieuMau = (mau, kieu) => (x, y) => { IK.hat(kieu || 'lua', x, y - 4, mau, 16, 150, 0.5, -PI / 2, 0.6); IK.Am.phat('nuoc'); };
const bayLuon = (m, dt, c, cao = 90) => { const tx = trongA(m, c.P.x - (c.dx > 0 ? 100 : -100), 40), ty = m.A.san - cao + Math.sin(G.t * 2) * 12; m.x += kep(tx - m.x, -70 * dt, 70 * dt); m.y += kep(ty - m.y, -90 * dt, 90 * dt); };
const haCanh = (m, dt) => { m.y += (m.A.san - m.y) * Math.min(1, dt * 8); };

// dáng người khổng lồ dùng chung
function khongLo(B, m, s, o) {
  const k = s.st === 'gong' ? em(s.k * 1.4) : 0, danh = s.st === 'danh', c = Math.sin(s.buoc * 3) * 3;
  const hong = -34, vx = 3 + (danh ? 8 : -k * 6), vy = hong - 34;
  o.sau?.(B, vx, vy);
  const toi = IK.pha(o.quan, '#000000', 0.35);
  for (const [x, p, col] of [[-10, -c, toi], [10, c, o.quan]]) B.xuong(x * 0.6, hong, x + p, -17, 8, 7, col).xuong(x + p, -17, x + p * 1.6, -4, 7, 5.5, col).xuong(x + p * 1.6, -3, x + p * 1.6 + 11, -3, 5, 3.5, '#15101a');
  const goc = s.st === 'gong' ? 0.4 - k * 3 : danh ? -2.6 + em(s.k * 2.4) * 3.4 : 0.4 + Math.sin(s.t * 2) * 0.1;
  const tay = (g, col, sang) => { const gx = vx + Math.sin(g) * 22, gy = vy + 6 + Math.cos(g) * 22, ex = gx + Math.sin(g + 0.5) * 20, ey = gy + Math.cos(g + 0.5) * 20; B.xuong(vx, vy + 6, gx, gy, 8, 6.5, col).xuong(gx, gy, ex, ey, 6.5, 5, sang ? o.da : IK.pha(o.da, '#000000', 0.3)).elip(ex, ey, 6, 6, sang ? o.da : IK.pha(o.da, '#000000', 0.3)); return [ex, ey]; };
  tay(-0.5 - c * 0.05, IK.pha(o.ao, '#000000', 0.3));
  B.xuong(0, hong, vx, vy, 15, 20, o.ao).xuong(-5, hong - 4, vx - 6, vy + 6, 6, 8, IK.pha(o.ao, '#000000', 0.22));
  B.xuong(-15, hong - 1, 15, hong - 3, 4, 4, o.that || '#c89a40');
  o.than?.(B, vx, vy, hong);
  o.dau?.(B, vx + 4, vy - 19, s);
  const [ex, ey] = tay(goc, o.ao, true);
  o.cam?.(B, ex, ey, PI / 2 - goc - 0.5, s);
}
const vuKhiDai = (B, x, y, g, l, can, dau) => { const c = Math.cos(g), sn = Math.sin(g); B.xuong(x - c * 16, y - sn * 16, x + c * l, y + sn * l, 2.6, 2.6, can); dau((a, b) => [x + c * a - sn * b, y + sn * a + c * b]); };
const mat = (s, c = '#ffd040') => (s.st === 'gong' || s.st === 'danh' ? '#ff4a28' : c);

IK.TroT = { banQuat, vongDan, lao, dapNhay, goiBay, muaRoi, chuoiCot, hieuMau, bayLuon, haCanh, khongLo, vuKhiDai, mat, trongA };
// ========== ải 2: Chằn Tinh ==========
T('chanTinh', { ten: 'Chằn Tinh', w: 54, h: 90, khung: [260, 220, 130, 205], mau: '#ff7a3a', sang: '#ffc890',
  ai(m, dt, c) { if (c.xa > 80) m.x = trongA(m, m.x + m.dir * 26 * dt, 30); },
  don: [
    chuoiCot('phunLua', { n: 6, cao: 40, hieu: hieuMau('#ff7a2a') }),
    { ten: 'lua', gd: 1, bao: 0.7, dai: 0.5, nghi: 1, danh(m, c) { IK.Am.phat('thoi'); banQuat(m, { n: m.gd === 2 ? 7 : 5, toe: 0.17, v: 140, mau: '#ff8a3a', y: m.y - 70 }); } },
    { ten: 'vo', gd: 1, bao: 0.65, dai: 0.3, nghi: 1.2, khoiDong(m) { IK.bao({ x: m.dir > 0 ? m.x : m.x - 90, y: m.A.san - 50, w: 90, h: 50, t: 0.65 }); }, buoc(m) { TC.cham(m, m.x + m.dir * 46, m.A.san, 88, 50, m.dmgNang); }, danh() { IK.rungMan(4); IK.Am.phat('vungNang'); } },
    dapNhay('nhay', { gd: 2 }),
  ],
  khiGD2(m) { m.ran = true; IK.hat('muc', m.x, m.y - 50, '#2a4a20', 60, 160, 1); IK.chu(m.x, m.y - 120, 'Hiện nguyên hình!', '#8aff7a', 13); },
  ve(B, m, s) {
    const rn = m.gd === 2, da = rn ? '#4a7a38' : '#b06848';
    khongLo(B, m, s, { da, ao: rn ? '#2c4a24' : '#5a2c24', quan: rn ? '#1c3418' : '#2c1c1c',
      than: (B, vx, vy, hong) => { for (let i = 0; i < 3; i++) for (let j = 0; j < 3 - (i & 1); j++) B.elip(vx - 7 + j * 8 + (i & 1) * 4, vy + 8 + i * 7, 3, 2.4, IK.pha(da, i & 1 ? '#000000' : '#ffd8a0', 0.22)); for (let i = 0; i < 7; i++) B.da([[-16 + i * 5, hong + 1], [-10 + i * 5, hong + 1], [-14 + i * 5 + Math.sin(s.t * 3 + i), hong + 16 + (i % 2) * 5]], i % 2 ? '#4a7a34' : '#6a9a44'); B.elip(vx - 9, vy + 3, 9, 7, '#46622c').elip(vx - 12, vy, 4, 3, '#6a8a40'); for (let i = 0; i < 4; i++) B.da([[vx - 16 + i * 4, vy - 1 - i * 2], [vx - 19 + i * 6, vy - 15 - (i % 2) * 5], [vx - 11 + i * 4, vy - 3 - i * 2]], '#e8d8b0'); },
      sau: (B) => { if (!rn) { for (let i = 0; i < 5; i++) { const x = -15 - i * 1.5, y = -66 + i * 9; B.da([[x + 6, y - 4], [x - 12, y - 6 + Math.sin(s.t * 2 + i)], [x + 6, y + 5]], i % 2 ? '#3c5a2a' : '#567a36'); } return; } let px = -10, py = -30; for (let i = 1; i < 8; i++) { const x = -10 - i * 11, y = -30 + Math.min(26, i * 7) + Math.sin(s.t * 4 + i) * 4; B.xuong(px, py, x, y, 10 - i, 9.4 - i, i % 2 ? '#3c6a30' : '#8ab848'); px = x; py = y; } },
      dau: (B, x, y, s) => { B.elip(x, y, 15, 14, da).elip(x + 7, y + 6, 10, 7, IK.pha(da, '#ffffff', 0.12)); for (const d of [-1, 1]) B.xuong(x + d * 7 - 1, y - 10, x + d * 15 - 2, y - 22, 4, 1, '#e8d8b0'); B.da([[x - 12, y - 4], [x - 22, y - 10], [x - 11, y + 4]], da); B.elip(x + 15, y + 2, 4.5, 3.5, IK.pha(da, '#000000', 0.18)); B.elip(x + 17, y + 6, 2.6, 2.6, '#e8b840').elip(x + 17, y + 6, 1.2, 1.2, '#3a1808'); B.xuong(x + 1, y - 7, x + 16, y - 6, 2, 1.4, IK.pha(da, '#000000', 0.4)); B.diem(x + 3, y - 4, mat(s), 6, 4).diem(x + 12, y - 4, mat(s), 4, 4); const h = s.st === 'gong' || s.st === 'danh' ? 8 : 3; B.elip(x + 9, y + 8, 7, h / 2 + 1, '#1a0808'); for (let i = 0; i < 4; i++) B.da([[x + 3 + i * 3.4, y + 8 - h / 2], [x + 6 + i * 3.4, y + 8 - h / 2], [x + 4.5 + i * 3.4, y + 11 - h / 2]], '#f4ecd8'); if (!rn) B.da([[x - 16, y + 2], [x - 12, y - 14], [x, y - 16], [x - 6, y - 4], [x - 8, y + 16]], '#181010'); },
      cam: rn ? (B, x, y) => { for (const d of [-5, 0, 5]) B.xuong(x, y, x + 14, y + d, 2, 0.5, '#e8f0c0'); } : (B, x, y, g) => vuKhiDai(B, x, y, g, 40, '#5a3a24', (P) => B.da([P(26, -4), P(46, -14), P(56, 0), P(46, 14), P(26, 4)], '#9a96a8').xuong(...P(46, -12), ...P(55, 0), 1.6, 1.6, '#e8e4f0').xuong(...P(55, 0), ...P(46, 12), 1.6, 1.6, '#e8e4f0')) });
  } });

// ========== ải 3: Hổ Thành Tinh ==========
T('hoTinh', { ten: 'Hổ Thành Tinh', w: 76, h: 50, khung: [260, 160, 120, 140], mau: '#ffa040', sang: '#ffe0a0',
  ai(m, dt, c) { if (c.xa > 100) m.x = trongA(m, m.x + m.dir * 40 * dt, 40); else if (c.xa < 50) m.x = trongA(m, m.x - m.dir * 40 * dt, 40); m.mo = m.gd === 2 ? 0.5 : 1; },
  don: [
    { ...dapNhay('vo', { bao: 0.75, nghi: 1.1 }), gong(m) { m.mo = 1; } },
    lao('cao', { v: 330, cao: 36 }),
    { ten: 'gam', gd: 1, bao: 0.9, dai: 0.4, nghi: 1.2, khoiDong(m) { m.mo = 1; IK.bao({ kieu: 'tron', x: m.x, y: m.A.san - 24, r: 80, t: 0.9 }); }, danh(m, c) { IK.Am.phat('gam'); IK.rungMan(7); for (let i = 0; i < 3; i++) IK.vong(m.x, m.y - 30, '#ffe0a0', 50 + i * 30, 4 - i, 0.5); if (c.xa < 84 && c.P.y > m.A.san - 60) { if (IK.dau({ sat: m.dmg * 0.8, tuX: m.x, loai: 'moi' })) { c.P.chamT = 2; c.P.don = null; IK.chu(c.P.x, c.P.y - 46, 'Khựng!', '#ffe0a0', 10); } } } },
    { ...goiBay('dan', 7, { gd: 2, toiDa: 1 }) },
  ],
  ve(B, m, s) {
    const g = s.st === 'gong' ? s.k : 0, lao_ = s.st === 'danh', chay = Math.sin(s.t * (lao_ ? 22 : 5));
    const y = -34 + g * 9, cam = '#e07820', soc = '#241008';
    const chan = (x, p, col) => { B.xuong(x, y + 6, x + p * 7 - 3, -16, 8, 6, col).xuong(x + p * 7 - 3, -16, x + p * 13, -3, 6, 5, col).elip(x + p * 13 + 3, -3, 7, 4, col); };
    chan(-28, -chay, '#a85818'); chan(26, chay, '#a85818');
    let px = -40, py = y - 4; for (let i = 1; i <= 6; i++) { const x = -40 - i * 9, yy = y - 4 - i * 4 + Math.sin(s.t * 4 + i * 0.8) * 5; B.xuong(px, py, x, yy, 5.5 - i * 0.4, 5 - i * 0.4, i % 2 ? cam : soc); px = x; py = yy; }
    B.xuong(-30, y, 24, y - 6, 18, 21, cam).xuong(-24, y + 10, 20, y + 8, 8, 9, '#f4e0c0');
    for (let i = 0; i < 6; i++) B.da([[-32 + i * 11, y - 19 - i], [-28 + i * 11, y - 3], [-24 + i * 11, y - 20 - i]], soc);
    chan(-20, chay, cam); chan(32, -chay, cam);
    const hx = 46 + (lao_ ? 8 : 0), hy = y - 14 + g * 12;
    B.elip(hx, hy, 19, 17, cam).elip(hx + 8, hy + 7, 12, 9, '#f4e0c0');
    for (const d of [-9, 8]) B.da([[hx + d - 6, hy - 12], [hx + d - 2, hy - 25], [hx + d + 5, hy - 14]], cam).diem(hx + d - 2, hy - 19, soc, 3, 4);
    for (const d of [-8, 0, 8]) B.da([[hx + d - 2, hy - 16], [hx + d, hy - 7], [hx + d + 2, hy - 16]], soc);
    B.elip(hx + 2, hy - 3, 4.5, 3, '#fff4a0').elip(hx + 14, hy - 3, 3.5, 3, '#fff4a0').diem(hx + 2, hy - 5, mat(s, '#181008'), 2, 4).diem(hx + 14, hy - 5, mat(s, '#181008'), 2, 4);
    B.elip(hx + 16, hy + 4, 4, 3, soc);
    if (s.st !== 'nghi' && s.st !== 'ngu') { B.elip(hx + 11, hy + 14, 9, 7, '#4a0c10'); for (const d of [-6, 0, 6]) B.da([[hx + 9 + d, hy + 8], [hx + 13 + d, hy + 8], [hx + 11 + d, hy + 14]], '#ffffff'); } else B.xuong(hx + 6, hy + 11, hx + 17, hy + 10, 0.8, 0.8, soc);
    for (const d of [-2, 3]) B.xuong(hx + 14, hy + 7 + d, hx + 30, hy + 4 + d * 3, 0.4, 0.4, '#ffffff');
  } });

// ========== ải 4: Đại Bàng Tinh ==========
T('daiBang', { ten: 'Đại Bàng Tinh', w: 60, h: 46, khung: [300, 200, 150, 130], mau: '#d8a860', sang: '#ffe8b0', bay: true,
  ai(m, dt, c) { bayLuon(m, dt, c, 84); },
  don: [
    { ten: 'quap', gd: 1, bao: 0.85, dai: 1, nghi: 1.6, khoiDong(m, c) { m.tam.x = c.P.x; m.tam.y = Math.min(c.P.y, m.A.san); IK.bao({ kieu: 'tron', x: m.tam.x, y: m.tam.y - 12, r: 20, t: 0.85 }); }, danh(m) { m.tam.x0 = m.x; m.tam.y0 = m.y; IK.Am.phat('vungNang'); }, buoc(m, dt, c, k) { const q = k < 0.45 ? em(k / 0.45) : 1; m.x = IK.tron(m.tam.x0, m.tam.x, q); m.y = IK.tron(m.tam.y0, m.tam.y, q); if (k < 0.6 && TC.cham(m, m.x, m.y + 4, 40, 30, m.dmgNang)) { c.P.vy = -330; c.P.dat = false; } if (k > 0.6) m.y -= 120 * dt; } },
    { ten: 'quat', gd: 1, bao: 0.75, dai: 1.2, nghi: 1.1, danh() { IK.Am.phat('thoi'); }, buoc(m, dt, c) { const d = Math.sign(c.dx) || 1; if (!IK.dac(c.P.x + d * 8, c.P.y - 8)) c.P.x = kep(c.P.x + d * 62 * dt, m.A.x0 + 8, m.A.x1 - 8); if (Math.random() < dt * 40) IK.hat('tia', m.x + d * 30, m.y + IK.rnd(-10, 60), '#e8f0ff', 1, 260, 0.6, d > 0 ? 0 : PI, 0.2); m.tam.t = (m.tam.t || 0) - dt; if (m.tam.t <= 0) { m.tam.t = 0.34; banQuat(m, { n: 1, v: 170, kieu: 'ten', mau: '#d8a860', x: m.x, y: m.y - 20 }); } } },
    { ten: 'long', gd: 1, bao: 0.7, dai: 0.4, nghi: 1.1, danh(m) { banQuat(m, { n: m.gd === 2 ? 9 : 6, toe: 0.2, v: 150, kieu: 'ten', mau: '#e8c078', x: m.x, y: m.y - 24 }); IK.Am.phat('cungBan'); } },
    { ...lao('luot', { gd: 2, v: 340, cao: 46 }), khoiDong(m) { m.tam.y = m.y; IK.bao({ x: m.A.x0, y: m.A.san - 46, w: m.A.x1 - m.A.x0, h: 46, t: 0.8 }); }, buoc(m, dt) { haCanh(m, dt); m.x = trongA(m, m.x + m.dir * 340 * dt, 30); TC.cham(m, m.x, m.y + 4, 70, 40, m.dmgNang); } },
  ],
  ve(B, m, s) {
    const g = s.st === 'gong' ? s.k : 0, vo = Math.sin(s.t * (s.st === 'danh' ? 14 : 6)), y = -34;
    const canh = (d, c1, c2, lech) => { const dy = -vo * 30 - g * 26; B.da([[d * 8, y - 8], [d * 34 + lech, y - 30 + dy * 0.7], [d * 66 + lech, y - 26 + dy], [d * 60 + lech, y - 12 + dy * 0.6], [d * 64 + lech, y - 4 + dy * 0.5], [d * 46 + lech, y - 4 + dy * 0.2], [d * 46 + lech, y + 8 + dy * 0.2], [d * 28, y + 4], [d * 26, y + 14], [d * 8, y + 8]], c1); for (let i = 1; i < 6; i++) B.xuong(d * 10, y - 4, d * (18 + i * 9) + lech, y - 14 + i * 4 + dy * (1 - i * 0.14), 2, 0.8, c2); };
    canh(1, '#4a3020', '#2c1a10', 8);
    for (const d of [-8, 0, 8]) B.xuong(-18, y + 8, -44, y + 24 + d, 6, 2, '#5a3c24');
    B.elip(0, y + 4, 24, 18, '#7a5030').elip(5, y + 11, 16, 10, '#d8b880');
    for (const x of [-6, 8]) { B.xuong(x, y + 18, x + 2, y + 30 - g * 6, 4, 3, '#e0a830'); for (const d of [-5, 0, 6]) B.xuong(x + 2, y + 30 - g * 6, x + 2 + d, y + 38 - g * 6, 2, 0.6, '#c88820'); }
    B.xuong(14, y - 4, 26, y - 20, 10, 8, '#f4ecd8').elip(30, y - 24, 12, 11, '#f4ecd8');
    B.da([[36, y - 29], [54, y - 25], [48, y - 12], [45, y - 20], [36, y - 18]], '#e8b030').diem(40, y - 24, '#8a5a10', 6, 1);
    B.elip(32, y - 27, 4, 3.4, '#ffd040').diem(32, y - 28, mat(s, '#181008'), 3, 3).xuong(25, y - 33, 37, y - 31, 1.6, 0.8, '#3a2414');
    for (let i = 0; i < 3; i++) B.xuong(24 - i * 3, y - 32 + i * 2, 12 - i * 5, y - 40 + i * 4, 2.5, 0.6, '#d8a860');
    canh(-1, '#6a4428', '#4a2c18', 0);
  } });

// ========== ải 5: Hồ Tinh ==========
function veHo(B, m, s, that) {
  const y = -30 + (s.st === 'gong' ? s.k * 6 : 0), lao_ = s.st === 'danh', chay = Math.sin(s.t * (lao_ ? 20 : 4)), da = that && m.gd === 2 ? '#f4d8c8' : '#f4f0f8';
  for (let t = 0; t < 9; t++) { const a = -2.2 - t * 0.19, sw = Math.sin(s.t * 2.4 + t) * 0.2; let px = -22, py = y - 2; for (let i = 1; i <= 5; i++) { const x = px + Math.cos(a + sw * i * 0.5) * 11, yy = py + Math.sin(a + sw * i * 0.5) * 11; B.xuong(px, py, x, yy, [3, 5, 6, 5, 3][i - 1], [5, 6, 5, 3, 0.6][i - 1], i > 3 ? '#e8507a' : t % 2 ? '#c8c0d8' : da); px = x; py = yy; } }
  for (const [x, p] of [[-18, -chay], [18, chay], [-10, chay], [24, -chay]]) B.xuong(x, y + 4, x + p * 5 - 2, -13, 5, 3.6, da).xuong(x + p * 5 - 2, -13, x + p * 9 + 1, -2, 3.6, 3, da);
  B.xuong(-20, y, 18, y - 4, 13, 15, da).xuong(-14, y + 8, 14, y + 6, 5, 6, '#d8d0e8');
  const hx = 32 + (lao_ ? 6 : 0), hy = y - 18;
  B.xuong(18, y - 6, hx - 2, hy + 4, 10, 8, da).elip(hx, hy, 13, 12, da).da([[hx + 6, hy - 2], [hx + 24, hy + 6], [hx + 6, hy + 10]], '#e8e0f0').elip(hx + 23, hy + 6, 2.4, 2.4, '#1a1020');
  for (const d of [-7, 5]) B.da([[hx + d - 5, hy - 8], [hx + d - 3, hy - 26], [hx + d + 4, hy - 10]], da).da([[hx + d - 3, hy - 12], [hx + d - 2, hy - 21], [hx + d + 1, hy - 12]], '#e8507a');
  B.xuong(hx - 1, hy - 3, hx + 6, hy - 1, 1.6, 0.8, mat(s, '#c0204a')).xuong(hx + 10, hy - 2, hx + 13, hy - 1, 1.4, 0.8, mat(s, '#c0204a')).diem(hx + 2, hy - 10, '#e8507a', 4, 4);
}
T('hoTinhChin', { ten: 'Hồ Tinh Chín Đuôi', w: 62, h: 52, khung: [260, 220, 130, 190], mau: '#ff80a8', sang: '#ffd0e0',
  ai(m, dt, c) { if (c.xa > 110) m.x = trongA(m, m.x + m.dir * 40 * dt, 36); },
  don: [
    { ten: 'phanThan', gd: 1, bao: 0.8, dai: 0.5, nghi: 2.2, duoc: (m) => !m.bong?.some((v) => v.hp > 0), danh(m, c) {
      const xs = [-1, 0, 1].map((i) => trongA(m, (m.A.x0 + m.A.x1) / 2 + i * 110, 40)).sort(() => Math.random() - 0.5);
      IK.hat('muc', m.x, m.y - 26, '#e8d0e8', 30, 120, 0.7); m.x = xs[0];
      m.bong = xs.slice(1).map((x) => IK.themVat({ x, y: m.A.san, w: 56, h: 48, hp: 1, tb: 1, ve(g, v) { if (v.hp <= 0) return; v.B ??= IK.pix(260, 220, 130, 190); v.B.xoa(); veHo(v.B, m, { t: G.t + 1, st: 'nghi', k: 0 }, false); v.B.xong('#0b0816', '#ffd0e0'); g.globalAlpha = 0.92; IK.dan(g, v.B, v.x, v.y, Math.sign(G.P.x - v.x) || 1); g.globalAlpha = 1; }, khiPha(v) { IK.hat('muc', v.x, v.y - 24, '#e8d0e8', 30, 130, 0.7); IK.noHieu(v.x, v.y - 24, 40, '#ff80a8', 'lua'); if (Math.hypot(G.P.x - v.x, G.P.y - v.y) < 70) IK.dau({ sat: m.dmg, tuX: v.x, loai: 'moi' }); } }));
      IK.chu(m.x, m.y - 90, 'Con thật mới có bóng', '#ffd0e0', 9);
    } },
    { ten: 'lua', gd: 1, bao: 0.75, dai: 0.6, nghi: 1, danh(m) { vongDan(m, m.gd === 2 ? 14 : 10, 90, '#ff80c8', G.t); IK.Am.phat('phep'); } },
    lao('vuot', { v: 300, cao: 34, bao: 0.7 }),
    muaRoi('hoaLua', 4, '#ff70a0', { gd: 2 }),
  ],
  luon(m, dt) { if (!m.bong) return; for (const v of m.bong) if (v.hp > 0) { v.tb -= dt; if (v.tb <= 0) { v.tb = IK.rnd(2, 3); banQuat(m, { x: v.x, y: v.y - 36, n: 1, v: 110, mau: '#d8a0c8' }); } } },
  ve(B, m, s) { veHo(B, m, s, true); },
});

// ========== ải 6: Ma Da ==========
T('maDa', { ten: 'Ma Da', w: 48, h: 74, khung: [260, 200, 130, 180], mau: '#50d0c0', sang: '#b0fff0',
  don: [
    { ten: 'lan', gd: 1, bao: 0.9, dai: 0.5, nghi: 1.4, khoiDong(m, c) { m.anThan = true; m.tam.x = trongA(m, c.P.x, 30); IK.hat('giot', m.x, m.A.san - 10, '#50d0c0', 30, 140, 0.6); IK.Am.phat('nuoc'); IK.bao({ x: m.tam.x - 34, y: m.A.san - 10, w: 68, h: 10, t: 0.9 }); }, danh(m) { m.anThan = false; m.x = m.tam.x; IK.hat('giot', m.x, m.A.san - 10, '#80e8ff', 50, 220, 0.8, -PI / 2, 1.6); IK.Am.phat('nuoc'); TC.cham(m, m.x, m.A.san, 66, 60, m.dmgNang); }, xong(m) { m.anThan = false; } },
    { ten: 'keo', gd: 1, bao: 0.8, dai: 0.7, nghi: 1.3, khoiDong(m) { IK.bao({ x: m.dir > 0 ? m.x : m.x - 180, y: m.A.san - 20, w: 180, h: 20, t: 0.8 }); }, danh(m) { IK.Am.phat('vung'); }, buoc(m, dt, c, k) { m.tam.l = Math.sin(Math.min(1, k * 1.2) * PI) * 180; const tx = m.x + m.dir * m.tam.l; if (!m.tam.bat && Math.abs(c.P.x - tx) < 14 && c.P.y > m.A.san - 22 && c.P.ne <= 0) { if (IK.dau({ sat: m.dmg, loai: 'moi' })) m.tam.bat = true; } if (m.tam.bat && k > 0.5) c.P.x = kep(c.P.x - m.dir * 240 * dt, m.A.x0 + 8, m.A.x1 - 8); } },
    chuoiCot('cotNuoc', { n: 7, hieu: hieuMau('#80e8ff', 'giot') }),
    goiBay('diaDoi', 17, { gd: 2, tieng: 'nuoc' }),
  ],
  tren(g, m, s) { if (m.don?.ten === 'keo' && m.st === 'danh') { const y = m.A.san - 8, x1 = m.x + m.dir * (m.tam.l || 0); g.lineCap = 'round'; for (const [c, w] of [['#0b0816', 8], ['#3a8a7a', 5]]) { g.strokeStyle = c; g.lineWidth = w; g.beginPath(); g.moveTo(m.x, m.y - 36); g.quadraticCurveTo((m.x + x1) / 2, y + 10, x1, y); g.stroke(); } g.lineCap = 'butt'; g.fillStyle = '#b0fff0'; g.beginPath(); g.arc(x1, y, 5, 0, 7); g.fill(); } if (m.anThan && m.tam) { g.fillStyle = 'rgba(80,208,192,.5)'; g.beginPath(); g.ellipse(m.tam.x, m.A.san - 1, 26 + Math.sin(G.t * 20) * 3, 4, 0, 0, 7); g.fill(); } },
  ve(B, m, s) {
    khongLo(B, m, s, { da: '#70b8a8', ao: '#1c4a4c', quan: '#102c34', that: '#3a7a50',
      sau: (B, vx, vy) => { for (let i = 0; i < 6; i++) B.xuong(vx - 10 + i * 3, vy - 20, vx - 36 + i * 8 + Math.sin(s.t * 3 + i) * 6, vy + 30, 3.5, 0.8, i % 2 ? '#0c2a24' : '#1c4a34'); },
      dau: (B, x, y, s) => { B.elip(x, y, 13, 14, '#8ac8b4').da([[x - 15, y - 2], [x - 10, y - 16], [x + 6, y - 17], [x + 14, y - 6], [x + 3, y - 9], [x - 2, y + 4], [x - 14, y + 24]], '#08201c'); B.elip(x + 3, y - 1, 4, 5, '#062018').elip(x + 11, y - 1, 3, 5, '#062018').diem(x + 3, y - 3, mat(s, '#e0fff0'), 3, 3).diem(x + 11, y - 3, mat(s, '#e0fff0'), 2, 3); B.elip(x + 7, y + 9, 4, s.st === 'gong' ? 6 : 2.5, '#062018'); },
      than: (B, vx, vy, hong) => { for (let i = 0; i < 5; i++) B.diem(-10 + i * 6, hong - 10 - ((s.t * 20 + i * 13) % 24), '#90e8d8', 2, 4); },
      cam: (B, x, y) => { for (const d of [-7, -2, 3, 8]) B.xuong(x, y, x + 15, y + d, 2.2, 0.5, '#b0e8d8'); } });
    for (let x = -34; x <= 34; x += 8) B.elip(x, -3 + Math.sin(s.t * 5 + x) * 2, 7, 5, x % 16 ? '#2a8a8a' : '#50d0c0');
  } });

// ========== ải 7: Ngư Tinh ==========
T('nguTinh', { ten: 'Ngư Tinh', w: 92, h: 62, khung: [300, 190, 150, 165], mau: '#60b0e8', sang: '#c0e8ff',
  don: [
    { ten: 'hut', gd: 1, bao: 0.9, dai: 1.6, nghi: 1.5, danh() { IK.Am.phat('thoi'); }, buoc(m, dt, c) { const d = Math.sign(c.dx) || 1; if (c.xa > 20) c.P.x = kep(c.P.x - d * (m.gd === 2 ? 85 : 66) * dt, m.A.x0 + 8, m.A.x1 - 8); if (Math.random() < dt * 50) { const x = m.x + d * IK.rnd(60, 180), y = m.y - IK.rnd(0, 80); IK.hat('giot', x, y, '#c0e8ff', 1, 4, 0.4); } if (c.xa < 58 && c.P.y > m.A.san - 50) { m.trung = false; TC.cham(m, m.x + m.dir * 40, m.A.san, 46, 44, m.dmgNang); } } },
    { ten: 'phun', gd: 1, bao: 0.75, dai: 0.9, nghi: 1.1, danh() { IK.Am.phat('nuoc'); }, buoc(m, dt, c, k) { m.tam.t = (m.tam.t || 0) - dt; if (m.tam.t <= 0) { m.tam.t = m.gd === 2 ? 0.09 : 0.13; const x = m.x + m.dir * 44, y = m.y - 30; IK.danQuai({ x, y, vx: m.dir * (60 + k * 170), vy: -190, g: 380, sat: m.dmg * 0.6, mau: '#80d8ff', r: 5, nguon: null }); } } },
    { ...dapNhay('quay', { nghi: 1.4 }) },
    { ...lao('lao', { gd: 2, v: 260, cao: 46, bao: 0.9 }) },
  ],
  ve(B, m, s) {
    const g = s.st === 'gong' ? s.k : 0, mo = s.don === 'hut' || s.don === 'phun' ? (s.st === 'danh' ? 1 : g) : 0, w = Math.sin(s.t * 3), y = -38;
    B.da([[-44, y], [-78, y - 36 + w * 6], [-62, y - 2], [-80, y + 30 - w * 6]], '#1c4a80').da([[-18, y - 24], [-2, y - 62 - w * 3], [8, y - 42], [20, y - 52], [28, y - 28]], '#2a6aa8');
    B.elip(-6, y, 46, 33, '#3a7ab8').elip(0, y + 13, 36, 17, '#c8e0e8').elip(28, y - 4, 28, 28, '#4a90c8');
    for (let i = 0; i < 4; i++) for (let j = 0; j < 3; j++) B.xuong(-34 + i * 14 + (j % 2) * 6, y - 18 + j * 9, -28 + i * 14 + (j % 2) * 6, y - 12 + j * 9, 2, 0.8, '#2a5a94');
    const h = 8 + mo * 18; B.da([[30, y + 2], [62, y - h], [66, y + 2], [62, y + h + 8]], '#0c1430');
    for (let i = 0; i < 5; i++) { B.da([[38 + i * 5, y - h * 0.25 - i * h * 0.16], [42 + i * 5, y - h * 0.3 - i * h * 0.16], [40 + i * 5, y - h * 0.25 - i * h * 0.16 + 7]], '#f4ffff').da([[38 + i * 5, y + 3 + i * h * 0.18], [42 + i * 5, y + 4 + i * h * 0.18], [40 + i * 5, y - 4 + i * h * 0.18]], '#e0f0f8'); }
    B.elip(34, y - 17, 9, 9, '#fff8d8').elip(36, y - 17, 4.5, 4.5, mat(s, '#181830')).diem(34, y - 20, '#ffffff', 3, 3).xuong(24, y - 28, 45, y - 24, 3, 1.4, '#1c4a80');
    B.da([[-4, y + 16], [14, y + 42 + w * 5], [18, y + 18]], '#2a6aa8');
    B.xuong(52, y - 24, 72, y - 34 + w * 4, 1.6, 0.6, '#c0e8ff').xuong(54, y + h + 4, 70, y + h + 14 - w * 4, 1.6, 0.6, '#c0e8ff');
  } });

// ========== ải 8: Thủy Tinh ==========
T('thuyTinh', { ten: 'Thủy Tinh', w: 40, h: 82, khung: [260, 230, 130, 200], mau: '#4ac0ff', sang: '#d0f0ff', bay: true,
  ai(m, dt, c) { bayLuon(m, dt, c, 18); },
  don: [
    { ten: 'giao', gd: 1, bao: 0.75, dai: 0.5, nghi: 1.1, danh(m, c) { m.tam.n = 0; }, buoc(m, dt, c, k) { if (k > m.tam.n * 0.3 && m.tam.n < (m.gd === 2 ? 4 : 3)) { m.tam.n++; banQuat(m, { n: 1, v: 250, kieu: 'ten', r: 6, mau: '#80e0ff', sat: m.dmg }); IK.Am.phat('cungBan'); } } },
    { ten: 'set', gd: 1, bao: 0.9, dai: 0.4, nghi: 1.2, khoiDong(m, c) { const n = m.gd === 2 ? 5 : 3; for (let i = 0; i < n; i++) { const x = trongA(m, c.P.x + (i - (n - 1) / 2) * 58, 12); TC.cot(m, x, 20, 180, 0.9 + (i % 2) * 0.25, m.dmgNang, (x, y) => { IK.setNoi(x, y - 200, x, y, '#ffe95a'); IK.setNoi(x - 20, y - 2, x + 20, y - 2, '#80e0ff'); IK.Am.phat('set'); IK.loe('#c0e8ff', 0.05); }); } } },
    { ten: 'song', gd: 1, bao: 0.8, dai: 0.6, nghi: 1.2, danh(m) { TC.song(m, m.x + m.dir * 20, m.dir * 170); IK.Am.phat('nuoc'); }, buoc(m, dt, c, k) { if (m.gd === 2 && k > 0.7 && !m.tam.h) { m.tam.h = true; TC.song(m, m.x + m.dir * 20, m.dir * 170); } } },
    muaRoi('bangRoi', 5, '#80d0ff', { gd: 2 }),
  ],
  ve(B, m, s) {
    khongLo(B, m, s, { da: '#a8d0e8', ao: '#1c5a9a', quan: '#123a6a', that: '#e8c547',
      sau: (B, vx, vy) => { B.da([[vx - 8, vy - 6], [vx + 6, vy - 4], [vx - 20 + Math.sin(s.t * 2) * 6, vy + 66], [vx - 52 + Math.sin(s.t * 2.4) * 8, vy + 54], [vx - 30, vy + 10]], '#2a7ac0'); },
      dau: (B, x, y, s) => { B.elip(x, y, 11, 12, '#b8dcf0').da([[x - 13, y - 2], [x - 10, y - 12], [x - 16, y - 24], [x - 4, y - 14], [x, y - 28], [x + 5, y - 14], [x + 15, y - 22], [x + 11, y - 6], [x + 2, y - 8]], '#e8c547').elip(x, y - 17, 3, 3, '#4ac0ff'); B.diem(x + 2, y - 2, mat(s, '#103a6a'), 4, 3).diem(x + 9, y - 2, mat(s, '#103a6a'), 2, 3); B.da([[x, y + 5], [x + 11, y + 5], [x + 8, y + 26 + Math.sin(s.t * 3) * 2], [x + 3, y + 17]], '#e8f8ff'); },
      cam: (B, x, y, g) => vuKhiDai(B, x, y, g, 42, '#8ac8e8', (P) => { B.da([P(40, -5), P(60, 0), P(40, 5)], '#e0f8ff'); for (const d of [-1, 1]) B.xuong(...P(38, 0), ...P(46, d * 12), 2.4, 2, '#4ac0ff').xuong(...P(46, d * 12), ...P(56, d * 9), 2, 0.6, '#c0f0ff'); }) });
    for (let i = 0; i < 9; i++) B.elip(-32 + i * 8, -2 + Math.sin(s.t * 4 + i) * 3, 8, 6, i % 2 ? '#2a7ac0' : '#4ac0ff').diem(-34 + i * 8, -7 + Math.sin(s.t * 4 + i) * 3, '#e0f8ff', 4, 1);
  } });

// ========== ải 9: Tướng Giặc Ân ==========
T('tuongAn', { ten: 'Tướng Giặc Ân', w: 56, h: 92, khung: [300, 230, 140, 210], mau: '#ff8a50', sang: '#ffd0a0',
  ai(m, dt, c) { if (c.xa > 100) m.x = trongA(m, m.x + m.dir * 32 * dt, 30); },
  don: [
    lao('xungPhong', { v: 320, cao: 50, bao: 0.9, nghi: 1.5 }),
    { ten: 'chem', gd: 1, bao: 0.65, dai: 0.35, nghi: 0.9, khoiDong(m) { IK.bao({ x: m.dir > 0 ? m.x : m.x - 110, y: m.A.san - 56, w: 110, h: 56, t: 0.65 }); }, danh(m) { IK.Am.phat('vungNang'); IK.rungMan(4); if (m.gd === 2) TC.song(m, m.x + m.dir * 40, m.dir * 180); }, buoc(m) { TC.cham(m, m.x + m.dir * 56, m.A.san, 108, 56, m.dmgNang); } },
    goiBay('goiLinh', 27, { toiDa: 1 }),
    { ten: 'ten', gd: 2, bao: 0.9, dai: 0.8, nghi: 1.2, khoiDong(m, c) { for (let i = 0; i < 9; i++) TC.cot(m, trongA(m, m.A.x0 + 30 + i * 46 + IK.rnd(-10, 10), 12), 18, 150, 0.9 + (i % 3) * 0.28, m.dmg, (x, y) => { IK.hat('manh', x, y - 3, '#c8a060', 8, 80, 0.5); IK.vfx({ dur: 0.6, ve(g, a) { g.globalAlpha = 1 - a.t / a.dur; for (const d of [-6, 0, 6]) { g.fillStyle = '#0b0816'; g.fillRect(x + d - 1, y - 18, 3, 18); g.fillStyle = '#c8a060'; g.fillRect(x + d, y - 17, 1, 17); g.fillStyle = '#c0342c'; g.fillRect(x + d - 1, y - 20, 3, 4); } g.globalAlpha = 1; } }); }); IK.Am.phat('cungBan'); } },
  ],
  ve(B, m, s) {
    khongLo(B, m, s, { da: '#c89070', ao: '#8a2430', quan: '#2c1820', that: '#e8c547',
      sau: (B, vx, vy) => { B.da([[vx - 8, vy - 4], [vx + 4, vy - 2], [vx - 22 + Math.sin(s.t * 3) * 5, vy + 58], [vx - 46 + Math.sin(s.t * 3.4) * 7, vy + 46]], '#5a1018'); for (const d of [0, 1]) B.xuong(vx - 14 - d * 10, vy + 10, vx - 22 - d * 14, vy - 40, 1.4, 1.4, '#6a4028').da([[vx - 22 - d * 14, vy - 40], [vx - 44 - d * 14 + Math.sin(s.t * 6 + d) * 3, vy - 34], [vx - 22 - d * 14, vy - 24]], '#c0342c'); },
      than: (B, vx, vy, hong) => { B.da([[vx - 17, vy + 4], [vx + 17, vy + 2], [13, hong - 8], [-13, hong - 8]], '#6a5a50'); for (let j = 0; j < 3; j++) for (let i = -2; i <= 2; i++) B.diem(i * 6 + vx * 0.5, vy + 12 + j * 7, '#c8a868', 4, 3); B.elip(vx, vy + 14, 7, 7, '#e8c547').elip(vx, vy + 14, 3, 3, '#c0342c'); },
      dau: (B, x, y, s) => { B.elip(x, y, 11, 11, '#c89070').da([[x - 13, y - 1], [x - 10, y - 15], [x + 9, y - 16], [x + 14, y - 3]], '#8a8698').xuong(x - 14, y - 3, x + 15, y - 5, 2.4, 2.4, '#e8c547').da([[x - 4, y - 15], [x + 2, y - 30], [x + 6, y - 15]], '#e8c547').xuong(x + 2, y - 29, x - 16 - Math.sin(s.t * 4) * 3, y - 30, 3, 0.6, '#c0342c'); B.diem(x + 2, y, mat(s, '#181008'), 4, 3).diem(x + 9, y, mat(s, '#181008'), 3, 3).xuong(x, y - 3, x + 13, y - 1, 1.6, 1.6, '#181008'); B.da([[x - 2, y + 5], [x + 12, y + 5], [x + 9, y + 20], [x + 2, y + 15]], '#181008'); },
      cam: (B, x, y, g) => vuKhiDai(B, x, y, g, 44, '#5a3024', (P) => B.da([P(42, -5), P(70, -11), P(84, 2), P(66, 5), P(44, 5)], '#c8c4d8').xuong(...P(46, 0), ...P(76, -4), 1.6, 0.8, '#ffffff').xuong(...P(40, -8), ...P(40, 8), 3, 3, '#e8c547')) });
  } });

// ========== ải 10: Bạch Kê Tinh ==========
T('bachKe', { ten: 'Bạch Kê Tinh', w: 58, h: 78, khung: [260, 230, 120, 205], mau: '#ffe070', sang: '#ffffff',
  ai(m, dt, c) { if (c.xa > 90) m.x = trongA(m, m.x + m.dir * 30 * dt, 30); },
  don: [
    { ten: 'gay', gd: 1, bao: 1, dai: 0.8, nghi: 1.5, khoiDong(m, c) { for (let i = 0; i < (m.gd === 2 ? 6 : 4); i++) TC.roiDa(m, trongA(m, i ? IK.rnd(m.A.x0 + 20, m.A.x1 - 20) : c.P.x, 16), 1.2 + i * 0.16, m.dmg, '#8a8470'); }, danh(m) { IK.Am.keu(720, 0.8, 'sawtooth', 0.09, 1.4); IK.rungMan(6); for (let i = 0; i < 3; i++) IK.vong(m.x + m.dir * 30, m.y - 66, '#fff0a0', 40 + i * 30, 4 - i, 0.6); } },
    { ten: 'mo', gd: 1, bao: 0.6, dai: 0.7, nghi: 0.9, danh(m) { m.tam.n = 0; }, buoc(m, dt, c, k) { if (k > m.tam.n * 0.33 && m.tam.n < 3) { m.tam.n++; m.trung = false; m.x = trongA(m, m.x + m.dir * 24, 30); IK.Am.phat('vung'); IK.bui(m.x + m.dir * 44, m.A.san, 4); } TC.cham(m, m.x + m.dir * 40, m.A.san, 40, 56, m.dmg); } },
    { ten: 'long', gd: 1, bao: 0.7, dai: 0.4, nghi: 1.1, danh(m) { banQuat(m, { n: 7, toe: 0.24, v: 120, mau: '#ffffff', y: m.y - 40 }); IK.Am.phat('thoi'); } },
    dapNhay('dap', { gd: 2 }),
  ],
  ve(B, m, s) {
    const gay = s.don === 'gay', g = s.st === 'gong' ? s.k : s.st === 'danh' && gay ? 1 : 0, mo = s.st === 'danh' && s.don === 'mo' ? Math.abs(Math.sin(s.k * PI * 3)) : 0, c = Math.sin(s.buoc * 5) * 4;
    for (const [x, p] of [[-10, -c], [12, c]]) { B.xuong(x, -30, x + p, -4, 4, 3, '#e8a030'); for (const d of [-7, 2, 11]) B.xuong(x + p, -4, x + p + d, -1, 2.2, 0.8, '#c88020'); }
    for (let i = 0; i < 7; i++) { const a = -2.1 - i * 0.2 + Math.sin(s.t * 2 + i) * 0.08; B.xuong(-26, -50, -26 + Math.cos(a) * 36, -50 + Math.sin(a) * 36, 6, 4, i % 2 ? '#e0e0f0' : '#ffffff').xuong(-26 + Math.cos(a) * 36, -50 + Math.sin(a) * 36, -26 + Math.cos(a - 0.6) * 58, -50 + Math.sin(a - 0.6) * 58, 4, 0.8, i % 2 ? '#ffffff' : '#d0d0e8'); }
    B.elip(-4, -46, 30, 24, '#f4f4f8').elip(-10, -44, 20, 14, '#d0d0e0').elip(8, -38, 18, 14, '#ffffff');
    for (let i = 0; i < 4; i++) B.xuong(-24 + i * 8, -50, -38 + i * 8, -34, 4, 1, '#c0c0d8');
    const hx = 30 - g * 12 + mo * 20, hy = -92 - g * 8 + mo * 54;
    B.xuong(16, -52, hx - 2, hy + 6, 13, 9, '#ffffff').elip(hx, hy, 13, 12, '#ffffff');
    B.da([[hx - 10, hy - 7], [hx - 7, hy - 24], [hx - 2, hy - 13], [hx + 2, hy - 26], [hx + 6, hy - 12], [hx + 11, hy - 20], [hx + 12, hy - 6]], '#d8302c');
    B.da([[hx + 10, hy - 5], [hx + 30, hy + 1 - g * 7], [hx + 10, hy + 3]], '#e8b030').da([[hx + 10, hy + 3], [hx + 26, hy + 8 + g * 7], [hx + 5, hy + 9]], '#c88820');
    B.elip(hx + 5, hy + 14, 4, 9, '#d8302c').elip(hx + 4, hy - 3, 4, 4, '#ffe040').diem(hx + 4, hy - 4, mat(s, '#181008'), 3, 3).xuong(hx - 2, hy - 8, hx + 11, hy - 6, 1.6, 1, '#8a1c18');
    B.xuong(-14, -52, -34 - g * 8, -44 - g * 26 + Math.sin(s.t * 3) * 3, 9, 2, '#e8e8f4');
  } });

// ========== ải 11: Cự Thạch Tinh (chỉ hở lõi sau lưng) ==========
T('cuThach', { ten: 'Cự Thạch Tinh', w: 72, h: 96, khung: [300, 230, 150, 210], mau: '#60e8c0', sang: '#b0ffe0',
  khoiTao(m) { m.giapTruoc = true; },
  ai(m, dt, c) { if (c.xa > 80) m.x = trongA(m, m.x + m.dir * 14 * dt, 36); },
  don: [
    { ten: 'dam', gd: 1, bao: 1, dai: 0.5, nghi: 1.8, khoiDong(m) { IK.bao({ x: m.x - 90, y: m.A.san - 14, w: 180, h: 14, t: 1 }); }, danh(m) { IK.rungMan(8); IK.Am.phat('trong'); IK.bui(m.x, m.A.san, 40); TC.cham(m, m.x, m.A.san, 180, 14, m.dmgNang); TC.song(m, m.x + 90, 140); TC.song(m, m.x - 90, -140); } },
    { ten: 'nem', gd: 1, bao: 0.8, dai: 0.9, nghi: 1.4, danh(m) { m.tam.n = 0; }, buoc(m, dt, c, k) { if (k > m.tam.n * 0.34 && m.tam.n < (m.gd === 2 ? 3 : 2)) { m.tam.n++; const x = m.x + m.dir * 30, y = m.y - 110, t = 0.9, gv = 400; IK.danQuai({ x, y, vx: (c.P.x - x) / t, vy: (c.P.y - 10 - y - 0.5 * gv * t * t) / t, g: gv, sat: m.dmg, mau: '#9a90a8', r: 8, kieu: 'da', nguon: null }); IK.Am.phat('vungNang'); } } },
    muaRoi('daLo', 4, '#7a7488', { nghi: 1.6 }),
    { ...lao('lan', { gd: 2, v: 230, cao: 60, bao: 1, nghi: 2 }) },
  ],
  ve(B, m, s) {
    const g = s.st === 'gong' ? em(s.k * 1.4) : 0, dap = s.st === 'danh', c = Math.sin(s.buoc * 2) * 3;
    for (const [x, p] of [[-20, -c], [20, c]]) B.xuong(x, -40, x + p, -8, 14, 16, '#4a4658').elip(x + p + 4, -6, 19, 7, '#3a3648');
    B.da([[-36, -44], [32, -44], [46, -92], [24, -124], [-26, -124], [-48, -88]], '#5a5668').da([[-28, -56], [4, -52], [10, -108], [-24, -110]], '#76728a');
    for (const [x, y] of [[-30, -118], [-6, -132], [20, -122]]) B.da([[x - 12, y + 8], [x - 2, y - 12], [x + 12, y + 6]], '#6a6678');
    const lo = m.gd === 2 ? '#ffd040' : '#60e8c0';
    B.elip(-36, -82, 15, 18, '#1c2c30').elip(-37, -82, 10, 13 + Math.sin(s.t * 4), lo).elip(-39, -86, 4, 5, '#ffffff'); // lõi sau lưng
    B.diem(-4, -84, '#38344a', 26, 3).diem(14, -80, '#38344a', 3, 30).diem(-20, -60, lo, 2, 8);
    B.elip(18, -124, 20, 18, '#6a6678').diem(20, -130, mat(s, '#ffd040'), 7, 5).diem(32, -130, mat(s, '#ffd040'), 4, 5).diem(12, -138, '#3a3648', 28, 5).diem(20, -116, '#1c1a28', 16, 4 + (s.st === 'gong' ? 5 : 0));
    for (const d of [-1, 1]) { const tx = dap ? d * 58 + 4 : d * (48 - g * 14), ty = dap ? -10 : -48 - g * 96; B.xuong(d * 34, -106, tx * 0.94, (ty - 106) / 2, 13, 11, d < 0 ? '#4a4658' : '#6a6678').xuong(tx * 0.94, (ty - 106) / 2, tx, ty, 11, 13, d < 0 ? '#56525e' : '#76728a').elip(tx, ty, 18, 16, d < 0 ? '#5a5668' : '#86829a').diem(tx - 8, ty - 10, '#a8a4bc', 10, 3); }
  } });

// ========== ải 12: Quỷ Nhập Tràng ==========
T('quyNhapTrang', { ten: 'Quỷ Nhập Tràng', w: 46, h: 86, khung: [260, 220, 130, 195], mau: '#a0e050', sang: '#e0ffb0',
  ai(m, dt, c) { if (c.xa > 60) m.x = trongA(m, m.x + m.dir * 24 * dt, 26); },
  don: [
    { ten: 'chetGia', gd: 1, bao: 0.7, dai: 1.6, nghi: 1.2, duoc: (m) => m.lanDon++ % 3 === 2, khoiDong(m) { IK.chu(m.x, m.y - 100, '...', '#c0c0c0', 14); IK.Am.phat('ha'); }, buoc(m, dt, c, k) { if (k > 0.55 && !m.tam.bao) { m.tam.bao = true; IK.bao({ kieu: 'tron', x: m.x, y: m.A.san - 30, r: 70, t: 0.7 }); } if (k > 0.99 - dt && !m.tam.no) { m.tam.no = true; IK.Am.phat('gam'); IK.noHieu(m.x, m.A.san - 30, 74, '#a0e050', 'doc'); if (Math.hypot(c.P.x - m.x, c.P.y - m.A.san + 16) < 76) IK.dau({ sat: m.dmgNang, tuX: m.x, loai: 'moi' }); } } },
    { ...dapNhay('nhayXac', { bao: 0.65, nghi: 0.9 }) },
    { ten: 'cao', gd: 1, bao: 0.6, dai: 0.6, nghi: 1, buoc(m, dt, c, k) { if (k > 0.5 && !m.tam.h) { m.tam.h = true; m.trung = false; IK.Am.phat('vung'); } m.x = trongA(m, m.x + m.dir * 110 * dt, 26); TC.cham(m, m.x + m.dir * 34, m.A.san, 56, 56, m.dmg); }, danh() { IK.Am.phat('vung'); } },
    goiBay('goiXuong', 39, { toiDa: 2 }),
    chuoiCot('tayMo', { gd: 2, n: 8, cao: 40, hieu: hieuMau('#a0e050', 'manh') }),
  ],
  ve(B, m, s) {
    if (s.don === 'chetGia' && s.st === 'danh' && s.k < 0.95) {
      const run = s.k > 0.55 ? Math.sin(s.t * 60) * 2 : 0;
      B.xuong(-46 + run, -10, 20 + run, -12, 12, 15, '#4a5440').elip(38 + run, -13, 13, 12, '#8aa878').diem(36, -17, '#1a2010', 8, 2).diem(46, -17, '#1a2010', 4, 2).xuong(-44, -8, -70, -4, 7, 5, '#38382c').xuong(0, -18, 8, -36 - (s.k > 0.55 ? 16 : 0), 5, 4, '#8aa878'); return;
    }
    khongLo(B, m, s, { da: '#8aa878', ao: '#c8c0a8', quan: '#4a4438', that: '#6a5a40',
      than: (B, vx, vy, hong) => { B.diem(-8, hong - 22, '#5a1a14', 9, 12).diem(4, hong - 8, '#5a1a14', 6, 5); for (let i = -2; i <= 2; i++) B.da([[i * 6 - 3, hong], [i * 6 + 3, hong], [i * 6 + Math.sin(s.t * 3 + i) * 3, hong + 12]], '#b0a890'); },
      dau: (B, x, y, s) => { B.elip(x, y, 13, 13, '#8aa878').da([[x - 15, y], [x - 10, y - 14], [x + 4, y - 15], [x - 2, y - 7], [x - 5, y + 6], [x - 15, y + 22]], '#1a1810'); B.elip(x + 3, y - 2, 4.5, 4, '#1a2010').elip(x + 11, y - 2, 3.5, 4, '#1a2010').diem(x + 2, y - 4, mat(s, '#e0ff60'), 4, 4).diem(x + 10, y - 4, mat(s, '#e0ff60'), 3, 4); B.elip(x + 7, y + 8, 6, s.st === 'gong' ? 6 : 3, '#2a0808'); for (let i = 0; i < 3; i++) B.diem(x + 3 + i * 3.5, y + 6, '#e8e8c8', 2, 3); B.diem(x - 4, y - 9, '#e8e0c8', 14, 3); },
      cam: (B, x, y) => { for (const d of [-7, -2, 3, 8]) B.xuong(x, y, x + 16, y + d, 2, 0.4, '#d8e0b0'); } });
  } });

// ========== ải 13: Thần Trùng ==========
const danhDau = (m, x, y, t, sat) => { IK.bao({ kieu: 'tron', x, y, r: 24, t, no: () => { IK.noHieu(x, y, 30, '#e04060', 'lua'); if (Math.hypot(G.P.x - x, G.P.y - 14 - y) < 26) IK.dau({ sat, tuX: x, loai: 'moi' }); } }); IK.vfx({ dur: t, ve(g, a) { IK.chuVien(g, String(Math.ceil(t - a.t)), x, y + 5, 15, '#ffb0c0'); } }); };
T('thanTrung', { ten: 'Thần Trùng', w: 50, h: 66, khung: [300, 220, 150, 170], mau: '#e04868', sang: '#ffc0d0', bay: true,
  ai(m, dt, c) { bayLuon(m, dt, c, 46); },
  don: [
    { ten: 'ghiSo', gd: 1, bao: 0.6, dai: 1.2, nghi: 1.4, danh(m) { m.tam.n = 0; }, buoc(m, dt, c, k) { if (k > m.tam.n * 0.3 && m.tam.n < (m.gd === 2 ? 4 : 3)) { m.tam.n++; danhDau(m, c.P.x, c.P.y - 14, 1.3, m.dmgNang); IK.Am.phat('go'); } } },
    { ten: 'voDan', gd: 1, bao: 0.75, dai: 1, nghi: 1.1, danh() { IK.Am.phat('phep'); }, buoc(m, dt, c, k) { m.tam.t = (m.tam.t || 0) - dt; if (m.tam.t <= 0) { m.tam.t = 0.2; vongDan(m, m.gd === 2 ? 6 : 4, 85, '#ff6080', k * 3); } } },
    { ...lao('luot', { v: 300, cao: 44 }), buoc(m, dt) { haCanh(m, dt); m.x = trongA(m, m.x + m.dir * 300 * dt, 26); TC.cham(m, m.x, m.y + 2, 60, 50, m.dmgNang); } },
    goiBay('goiXac', 42, { gd: 2, toiDa: 1 }),
  ],
  ve(B, m, s) {
    const g = s.st === 'gong' ? s.k : 0, vo = Math.sin(s.t * 7), y = -38 + Math.sin(s.t * 2) * 3;
    for (const d of [-1, 1]) { const c = d < 0 ? '#2a0c24' : '#3c1230'; B.da([[d * 8, y - 10], [d * 40, y - 36 - vo * 16 - g * 14], [d * 66, y - 20 - vo * 20 - g * 14], [d * 50, y - 12 - vo * 10], [d * 58, y + 6 - vo * 10], [d * 34, y - 2], [d * 36, y + 18], [d * 8, y + 8]], c); for (const k of [[64, -20], [56, 6], [36, 18]]) B.xuong(d * 8, y - 4, d * k[0], y + k[1] - vo * 10, 1.6, 0.6, '#8a2448'); }
    B.da([[-18, y - 14], [18, y - 14], [26, y + 30], [12, y + 22], [2, y + 40], [-10, y + 24], [-26, y + 32]], '#160818').elip(0, y - 6, 17, 18, '#28102c');
    B.elip(4, y - 28, 14, 14, '#e8dcd0').da([[-12, y - 28], [-10, y - 46], [8, y - 46], [18, y - 34], [6, y - 36]], '#160818');
    B.elip(1, y - 30, 4.5, 4, '#160818').elip(12, y - 30, 3.5, 4, '#160818').diem(0, y - 32, mat(s, '#ff5070'), 3, 3).diem(11, y - 32, mat(s, '#ff5070'), 3, 3).diem(-1, y - 20, '#160818', 14, 2); for (let i = 0; i < 4; i++) B.diem(i * 3.6, y - 21, '#160818', 1, 4);
    B.da([[10, y - 2], [34, y - 6 - g * 8], [36, y + 14 - g * 8], [12, y + 18]], '#e9e2cf'); for (let i = 0; i < 3; i++) B.diem(16, y + 3 + i * 4 - g * 8, i ? '#3a2c20' : '#c0342c', 15, 1);
  } });

// ========== ải 14: Quỷ Không Đầu (đầu bay riêng) ==========
const veDauQuy = (g, v) => {
  if (G.boss && G.boss.hp <= 0) return;
  v.B ??= IK.pix(80, 80, 40, 50); const B = v.B; B.xoa();
  const t = G.t, y = -12;
  for (let i = 0; i < 5; i++) B.xuong(-4 - i, y + 6, -10 - i * 4 + Math.sin(t * 6 + i) * 3, y + 16 + i, 2.4, 0.5, '#181020');
  B.elip(0, y, 14, 14, '#c85a4a'); for (const d of [-1, 1]) B.xuong(d * 7, y - 10, d * 16, y - 22, 3.5, 0.8, '#f0e0b0');
  B.elip(-4, y - 2, 4, 3.5, '#fff4c0').elip(7, y - 2, 4, 3.5, '#fff4c0').diem(-4, y - 3, '#181008', 3, 3).diem(7, y - 3, '#181008', 3, 3);
  B.elip(2, y + 7, 8, 4 + Math.sin(t * 8), '#2a0808'); for (const d of [-4, 1, 6]) B.da([[d, y + 4], [d + 3, y + 4], [d + 1.5, y + 8]], '#ffffff');
  B.xong('#0b0816', '#ffc890', null, v.trang > 0);
  IK.dan(g, B, v.x, v.y, Math.sign(G.P.x - v.x) || 1);
  IK.quang(g, v.x, v.y - 12, 20, '255,90,40', 0.35);
};
T('khongDau', { ten: 'Quỷ Không Đầu', w: 52, h: 82, khung: [280, 220, 140, 200], mau: '#ff6a40', sang: '#ffc890',
  khoiTao(m) { m.hoT = 0; },
  ai(m, dt, c) { if (c.xa > 70) m.x = trongA(m, m.x + m.dir * 28 * dt, 28); },
  don: [
    { ten: 'bua', gd: 1, bao: 0.75, dai: 0.4, nghi: 1.2, khoiDong(m) { IK.bao({ x: m.dir > 0 ? m.x : m.x - 100, y: m.A.san - 50, w: 100, h: 50, t: 0.75 }); }, danh(m) { IK.rungMan(5); IK.Am.phat('vungNang'); TC.song(m, m.x + m.dir * 60, m.dir * 160); }, buoc(m) { TC.cham(m, m.x + m.dir * 50, m.A.san, 96, 50, m.dmgNang); } },
    lao('huc', { v: 280, cao: 50, bao: 0.85 }),
    chuoiCot('xich', { n: 7, cao: 66, hieu: hieuMau('#ff8a40') }),
    dapNhay('nhay', { gd: 2 }),
  ],
  khiGD2(m) { // đầu lìa ra bay riêng, đánh đầu cũng mất máu trùm
    m.dau = IK.themVat({ x: m.x, y: m.y - 80, w: 30, h: 28, hp: 1, batTu: true, t: 2, ve: veDauQuy, khiTrung(v, sat) { if (G.t < m.hoT - 3.88 || m.hp <= 0) return; m.hoT = G.t + 4; IK.danh(m, { sat: sat * 0.8, src: 'moi', dir: Math.sign(m.x - v.x) || 1, xuyen: true }); } });
    IK.chu(m.x, m.y - 110, 'Đánh cái đầu để phá giáp thân!', '#ffc890', 10);
  },
  luon(m, dt) {
    const v = m.dau; if (!v) return;
    m.giap = G.t < m.hoT ? 0 : 0.75;
    const tx = trongA(m, G.P.x + Math.sin(G.t * 1.3) * 90, 20), ty = m.A.san - 36 + Math.sin(G.t * 2.1) * 28;
    v.x += kep(tx - v.x, -70 * dt, 70 * dt); v.y += kep(ty - v.y, -60 * dt, 60 * dt);
    v.t -= dt; if (v.t <= 0) { v.t = 2.6; banQuat(m, { x: v.x, y: v.y - 10, n: 1, v: 120, mau: '#ff7a40', r: 6 }); }
  },
  ve(B, m, s) {
    khongLo(B, m, s, { da: '#b85040', ao: '#4a1c1c', quan: '#241010', that: '#d09030',
      sau: (B, vx, vy) => { for (let i = 0; i < 8; i++) B.elip(vx - 18 - i * 6, vy + 6 + i * 5 + Math.sin(s.t * 3 + i), 3.4, 3.4, i % 2 ? '#a8a0b8' : '#6a6478'); },
      than: (B, vx, vy, hong) => { for (let i = 0; i < 5; i++) B.da([[-18 + i * 7.4, hong], [-11 + i * 7.4, hong], [-12 + i * 7.4, hong + 17], [-17 + i * 7.4, hong + 17]], i % 2 ? '#5a586a' : '#76748a').diem(-16 + i * 7.4, hong + 13, '#d09030', 3, 2); for (const d of [-1, 1]) { B.elip(vx + d * 17, vy + 3, 9, 8, '#66647c').elip(vx + d * 17 - 1, vy, 5, 3, '#9a98ae'); B.da([[vx + d * 13, vy - 2], [vx + d * 25, vy - 14], [vx + d * 22, vy + 2]], '#d8d4e4'); } B.xuong(vx - 16, vy + 2, vx + 8, vy + 30, 2.4, 2.4, '#3a2418'); for (let i = 0; i < 6; i++) B.elip(vx - 15 + i * 4.6, vy + 3 + i * 5.2, 1.6, 1.6, '#e8b840'); B.elip(vx, vy + 14, 9, 10, '#1a0808').elip(vx - 3, vy + 11, 2.6, 2.6, mat(s, '#ffd040')).elip(vx + 4, vy + 11, 2.6, 2.6, mat(s, '#ffd040')).diem(vx - 5, vy + 18, '#e8e0c0', 11, 3); },
      dau: (B, x, y, s) => { B.elip(x - 4, y + 12, 9, 4, '#2a0808').elip(x - 4, y + 11, 6, 2.4, '#8a1c18'); for (let i = 0; i < 6; i++) { const k = (s.t * 1.6 + i * 0.37) % 1; B.elip(x - 4 + Math.sin(i * 2 + s.t * 3) * 6, y + 8 - k * 22, 4 - k * 3, 5 - k * 3.6, k < 0.5 ? '#ff7a30' : '#ffd040'); } if (m.gd === 1) { B.elip(x - 2, y - 6, 11, 11, '#c85a4a'); for (const d of [-1, 1]) B.xuong(x - 2 + d * 6, y - 14, x - 2 + d * 13, y - 24, 3, 0.8, '#f0e0b0'); B.diem(x - 1, y - 9, mat(s, '#fff0a0'), 4, 3).diem(x + 6, y - 9, mat(s, '#fff0a0'), 2, 3); } },
      cam: (B, x, y, g) => vuKhiDai(B, x, y, g, 38, '#3a2418', (P) => B.da([P(24, -4), P(50, -20), P(60, 2), P(50, 20), P(36, 6), P(24, 4)], '#8a8698').xuong(...P(50, -18), ...P(60, 2), 2, 2, '#e8e4f0').xuong(...P(60, 2), ...P(50, 18), 2, 2, '#e8e4f0')) });
  } });

// ========== ải 15: Hắc Mực (bắt chước hồn đang dùng) ==========
const MAU_HE = { can: '#8a84f0', xa: '#e8b450', coDong: '#60d0a0', phap: '#d070e0' };
T('hacMuc', { ten: 'Hắc Mực', w: 40, h: 72, khung: [280, 220, 140, 190], mau: '#8a70f0', sang: '#f0ecff',
  sau(g, m) { IK.quang(g, m.x, m.y - 40, 62 + Math.sin(G.t * 3) * 6, '170,140,255', 0.75); },
  ai(m, dt, c) { m.hon = c.P.hon; if (c.xa > 90) m.x = trongA(m, m.x + m.dir * 40 * dt, 24); },
  don: [
    { ten: 'batChuoc', gd: 1, bao: 0.75, dai: 0.6, nghi: 1.1, khoiDong(m, c) { m.hon = c.P.hon; m.tam.he = c.P.hon.he; IK.chu(m.x, m.y - 100, `Bắt chước ${c.P.hon.ten}`, '#c8c0ff', 9); if (m.tam.he === 'can' || m.tam.he === 'coDong') IK.bao({ x: m.dir > 0 ? m.x : m.x - 150, y: m.A.san - 40, w: 150, h: 40, t: 0.75 }); }, danh(m, c) { IK.Am.phat('phep'); const h = m.tam.he; if (h === 'xa') { banQuat(m, { n: 5, toe: 0.14, v: 230, kieu: 'ten', mau: MAU_HE.xa, sat: m.dmg }); } else if (h === 'phap') { vongDan(m, 12, 100, MAU_HE.phap); TC.cot(m, c.P.x, 30, 100, 0.6, m.dmgNang); } else TC.song(m, m.x + m.dir * 30, m.dir * 220); }, buoc(m, dt) { const h = m.tam.he; if (h === 'can') TC.cham(m, m.x + m.dir * 40, m.A.san, 80, 46, m.dmgNang); else if (h === 'coDong') { m.x = trongA(m, m.x + m.dir * 250 * dt, 24); TC.cham(m, m.x, m.A.san, 44, 46, m.dmgNang); } } },
    { ten: 'xoaTrang', gd: 1, bao: 1, dai: 0.6, nghi: 1.4, khoiDong(m, c) { const trai = c.P.x < (m.A.x0 + m.A.x1) / 2, w = (m.A.x1 - m.A.x0) * 0.55; TC.vung(trai ? m.A.x0 : m.A.x1 - w, m.A.san - 60, w, 60, 1, m.dmgNang, () => { IK.Am.phat('nuoc'); IK.loe('#4a2a8a', 0.12); }); } },
    { ten: 'gai', gd: 1, bao: 0.8, dai: 0.5, nghi: 1.2, khoiDong(m, c) { for (let i = -2; i <= 2; i++) TC.cot(m, trongA(m, c.P.x + i * 48, 14), 20, 60, 0.8 + Math.abs(i) * 0.16, m.dmg, hieuMau('#8a70f0', 'muc')); } },
    { ...lao('tanBong', { v: 340, cao: 46, bao: 0.7, nghi: 0.9 }), gd: 2 },
    goiBay('sinhBong', 47, { gd: 2, toiDa: 1 }),
    muaRoi('chuRoi', 6, '#8a70f0', { gd: 2 }),
  ],
  ve(B, m, s) {
    const h = m.hon || G.P?.hon || IK.HON[0], he = h.he, c = MAU_HE[he] || '#8a84f0', g = s.st === 'gong' ? em(s.k * 1.4) : 0;
    khongLo(B, m, s, { da: '#1c1040', ao: '#140a30', quan: '#0c0620', that: c,
      sau: (B, vx, vy) => { for (let i = 0; i < 9; i++) { const a = -1.4 - i * 0.28 + Math.sin(s.t * 2 + i) * 0.18, l = 34 + (i % 3) * 14 + g * 12; B.xuong(vx - 6, vy + 10, vx - 6 + Math.cos(a) * l, vy + 10 + Math.sin(a) * l, 7, 0.8, i % 2 ? '#1c1048' : '#2c1c6c'); } },
      than: (B, vx, vy, hong) => { for (let i = 0; i < 6; i++) B.diem(-13 + i * 5, hong - 30 + ((s.t * 18 + i * 9) % 30), '#8a70f0', 2, 4); B.elip(vx, vy + 12, 5, 7, c).elip(vx, vy + 11, 2, 3, '#ffffff'); },
      dau: (B, x, y, s) => { B.elip(x, y, 11, 12, '#140a30').elip(x - 4, y - 14, 5, 5, '#140a30').diem(x + 1, y - 3, mat(s, '#ffffff'), 5, 3).diem(x + 9, y - 3, mat(s, '#ffffff'), 3, 3); B.xuong(x - 9, y - 5, x - 26, y + 4 + Math.sin(s.t * 5) * 4, 3, 0.6, c); if (m.gd === 2) B.diem(x + 4, y + 5, '#ff5a7a', 8, 2); },
      cam: (B, x, y, gc) => vuKhiDai(B, x, y, gc, 36, '#3a2a70', (P) => { if (he === 'xa') { B.xuong(...P(8, -18), ...P(16, 0), 2, 3, c).xuong(...P(16, 0), ...P(8, 18), 3, 2, c).xuong(...P(8, -18), ...P(8, 18), 0.6, 0.6, '#ffffff'); } else if (he === 'phap') { B.elip(...P(46, 0), 10, 10, c).elip(...P(46, 0), 5, 5, '#ffffff'); } else if (he === 'coDong') B.da([P(32, -3), P(58, -5), P(66, 3), P(34, 4)], '#c8c0ff').xuong(...P(34, 0), ...P(58, 0), 1, 1, c); else B.da([P(30, -4), P(42, -10), P(62, 0), P(42, 10), P(30, 4)], c).da([P(46, -4), P(62, 0), P(46, 4)], '#e8e4ff'); }) });
    for (let x = -26; x <= 26; x += 9) B.elip(x, -2 + Math.sin(s.t * 6 + x), 7, 4, '#140a30');
  } });
})();
