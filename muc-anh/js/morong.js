// Mở rộng: 3 Linh Thể mới (6 chiêu), 6 vũ khí, 4 cơ chế địa hình.
(() => {
'use strict';
const IK = window.IK, G = IK.G, PI = Math.PI;
const A = IK.Am, k = A.keu, x = A.xao;
const L = (H, T, Lo, D) => ({ H, T, L: Lo, D });

// ---------- 3 Linh Thể ----------
const hon = (h) => { IK.HON.push(h); IK.CHAO_HON[h.id] = h.chao; };
hon({ id: 'sonTinh', ten: 'Sơn Tinh', he: 'can', mau: '#58b868', moAi: 21, coChe: 'Dâng Núi: cứ 4 đòn trúng, đá trồi đánh thêm.', chieu: ['nuiDang', 'tanVien'], idle: 'phuDong',
  skin: { ao: '#2c6a3c', ao2: '#18422a', quan: '#4a3a22', vien: '#e8d890', khan: '#e0b24c', toc: '#141410', da: '#c8905c', mu: 'longChim', deo: 'gui', to: 1.05 },
  phat: { su: 'trung', can: 4, ra: 'L' }, luat: L('+', 'L', 'L', 'x'), nang: ['Chỉ cần 3 đòn', 'Đá trồi làm choáng', 'Đá trồi lan sang quái cạnh', 'Đá trồi hồi 4 mực'], cat: 'Sơn Tinh', chao: 'Nước dâng tới đâu, núi cao tới đó.' });
hon({ id: 'tamCam', ten: 'Cô Tấm', he: 'phap', mau: '#ff9ab8', moAi: 17, coChe: 'Vàng Anh: cứ 3 đòn trúng, chim vàng mổ thêm.', chieu: ['vangAnh', 'trauCau'], idle: 'anTiem',
  skin: { ao: '#e8608a', ao2: '#a83058', quan: '#3a2030', vien: '#fff0c0', khan: '#60c8a0', toc: '#181018', da: '#f8d4b4', mu: 'moQua', deo: 'lua' },
  phat: { su: 'trung', can: 3, ra: 'T' }, luat: L('T', '+', 'x', 'D'), nang: ['Chim mổ mạnh +30%', 'Chim mổ làm chậm', 'Chim mổ hồi 3 mực', 'Hai chim một lượt'], cat: 'Cô Tấm', chao: 'Miếng trầu têm cánh phượng, mời cô.' });
hon({ id: 'langLieu', ten: 'Lang Liêu', he: 'dong', mau: '#d8c060', moAi: 16, coChe: 'Gói Bánh: đòn kết cho một lớp khiên.', chieu: ['banhGiay', 'banhChung'], idle: 'thachSanh',
  skin: { ao: '#8a7a2c', ao2: '#5a4e18', quan: '#3a2c1c', vien: '#c8f090', khan: '#4a9a44', toc: '#1c140c', da: '#e0b088', mu: 'khanXep', deo: 'gay' },
  phat: { su: 'ne', can: 2, ra: 'D' }, luat: L('=', 'D', 'D', '+'), nang: ['Khiên giữ lâu hơn', 'Khiên dày +50%', 'Đòn kết hồi 4 mực', 'Đòn kết hồi 3 máu'], cat: 'Lang Liêu', chao: 'Bánh còn nóng, ăn rồi hãy đi.' });

Object.assign(IK.VE_MU, {
  longChim: (B, dx, dy, s, sk, toc) => { toc(); B.xuong(dx - 7, dy - 5, dx + 7, dy - 6, 2, 2, sk.khan); for (const [a, c] of [[-0.9, '#ffffff'], [-0.35, '#e0b24c'], [0.2, '#d8483a']]) B.da([[dx - 2 + a * 4, dy - 6], [dx - 6 + a * 16, dy - 22 + Math.sin(s.gio * 5 + a) * 1.5], [dx + 3 + a * 4, dy - 7]], c); },
  moQua: (B, dx, dy, s, sk, toc) => { toc(); B.da([[dx - 9, dy - 3], [dx - 6, dy - 11], [dx + 2, dy - 13], [dx + 9, dy - 7], [dx + 8, dy - 4], [dx + 1, dy - 7]], '#2a1c30'); B.elip(dx + 1, dy - 11, 2.6, 2.6, '#ff9ab8'); B.xuong(dx - 7, dy, dx - 9, dy + 16, 3.4, 2, sk.toc); },
  khanXep: (B, dx, dy, s, sk, toc) => { toc(); for (let i = 0; i < 3; i++) B.xuong(dx - 8, dy - 4 - i * 2.4, dx + 8, dy - 6 - i * 2.4, 1.8, 1.8, i % 2 ? '#3a7a34' : sk.khan); B.elip(dx, dy - 12, 6, 2.4, '#2c5a28'); },
});
Object.assign(IK.VE_DAU_AN, {
  sonTinh: (B, hx, hy, vx, vy) => { B.da([[vx - 24, vy + 10], [vx - 15, vy - 20], [vx - 9, vy - 8], [vx - 4, vy - 16], [vx + 1, vy + 10]], '#4a6a58').da([[vx - 18, vy - 10], [vx - 15, vy - 20], [vx - 11, vy - 11]], '#e8f4e8'); },
  tamCam: (B, hx, hy, vx, vy, t) => { const y = vy - 20 + Math.sin(t * 3) * 3; B.elip(vx - 15, y, 5, 4, '#ffd040').elip(vx - 11, y - 3, 3, 3, '#ffe880').da([[vx - 8, y - 4], [vx - 4, y - 3], [vx - 8, y - 1]], '#e87830').da([[vx - 18, y - 1], [vx - 24, y - 6 + Math.sin(t * 12) * 4], [vx - 14, y + 1]], '#e8a820'); },
  langLieu: (B, hx, hy, vx, vy) => { B.da([[vx - 22, vy - 6], [vx - 6, vy - 8], [vx - 4, vy + 8], [vx - 20, vy + 10]], '#4a8a3c').xuong(vx - 21, vy + 1, vx - 5, vy, 1.2, 1.2, '#e8d890').xuong(vx - 14, vy - 7, vx - 12, vy + 9, 1.2, 1.2, '#e8d890').elip(vx - 13, vy - 13, 8, 5, '#f4f0e4'); },
});

// cơ chế riêng: chạy sau mỗi đòn trúng
const cr = () => 1 + IK.buffV('netSau') / 100;
const trungCu = IK.Player.trung;
let dangPhu = false;
IK.Player.trung = (m, o) => {
  trungCu(m, o);
  const P = G.P, h = P.hon.id, cap = (n) => IK.nangHon(h) >= n;
  if (dangPhu) return;
  dangPhu = true;
  if (h === 'sonTinh' || h === 'tamCam') {
    const can = h === 'sonTinh' ? (cap(2) ? 3 : 4) : 3;
    if (++P.tich[h] >= can) {
      P.tich[h] = 0;
      if (h === 'sonTinh') {
        const ds = cap(4) ? IK.trongVung(m.x, m.y - 10, 46) : [m];
        if (!ds.includes(m)) ds.push(m);
        for (const q of ds) { IK.danh(q, { sat: o.sat * 0.5 * cr(), src: 'moi', dir: o.dir, xuyen: true }); if (cap(3) && !q.boss) IK.trangThai(q, 'choang', 0.6); }
        if (cap(5)) IK.themMuc(4);
        daTroi(m.x, m.y);
      } else {
        const n = cap(5) ? 2 : 1;
        for (let i = 0; i < n; i++) { IK.danh(m, { sat: o.sat * 0.4 * (cap(2) ? 1.3 : 1) * cr() / n, src: 'moi', dir: o.dir, xuyen: true }); chimMo(m.x, m.y - m.h / 2, i ? -1 : 1); }
        if (cap(3)) IK.trangThai(m, 'cham', 1.5, 0.4);
        if (cap(4)) IK.themMuc(3);
      }
    }
  } else if (h === 'langLieu' && o.ket) {
    const v = Math.round(20 * (cap(3) ? 1.5 : 1) * cr());
    P.khien = Math.max(P.khien || 0, v); P.khienT = cap(2) ? 6 : 4; P.khienMau = '#d8f070';
    if (cap(4)) IK.themMuc(4);
    if (cap(5)) IK.hoiMau(3, true);
  }
  dangPhu = false;
};

// ---------- hình dùng chung ----------
const fx = (dur, ve) => IK.vfx({ dur, ve });
const poly = (g, c, pts) => { g.fillStyle = c; g.beginPath(); pts.forEach(([a, b], i) => (i ? g.lineTo(a, b) : g.moveTo(a, b))); g.fill(); };
const tron = (g, c, a, b, r, ry = r) => { g.fillStyle = c; g.beginPath(); g.ellipse(a, b, Math.max(0, r), Math.max(0, ry), 0, 0, 7); g.fill(); };
function daTroi(px, py, to = 1) {
  fx(0.45, (g, a) => { const q = a.t / a.dur, len = Math.min(1, q * 4), h = 26 * to * len; g.globalAlpha = q > 0.6 ? (1 - q) / 0.4 : 1;
    poly(g, '#3a4a40', [[px - 13 * to, py], [px - 5 * to, py - h * 0.75], [px, py - h], [px + 7 * to, py - h * 0.6], [px + 13 * to, py]]);
    poly(g, '#7a9a80', [[px - 5 * to, py - h * 0.75], [px, py - h], [px + 2, py - h * 0.3], [px - 7 * to, py]]); g.globalAlpha = 1; });
  IK.hat('manh', px, py - 4, '#8a9a80', 8, 90, 0.5);
}
const conChim = (g, a, b, d, t) => { tron(g, '#ffd040', a, b, 6, 4.5); tron(g, '#ffe880', a + d * 5, b - 3, 3.4); poly(g, '#e87830', [[a + d * 8, b - 4], [a + d * 12, b - 2], [a + d * 8, b - 1]]); poly(g, '#e8a820', [[a - d * 2, b - 1], [a - d * 9, b - 7 + Math.sin(t * 30) * 6], [a + d * 3, b]]); g.fillStyle = '#201004'; g.fillRect(a + d * 5.5, b - 4, 1.2, 1.2); };
function chimMo(px, py, d) { fx(0.3, (g, a) => { const q = a.t / a.dur; conChim(g, px - d * 40 * (1 - q), py - 30 * (1 - q), d, a.t); }); }

// ---------- 6 chiêu ----------
const chieu = (id, ten, dang, dur, o) => (IK.SKILL[id] = { ten, dang, dur, khoa: true, ...o });
const toi = (s, truoc, moc) => truoc < moc && s.t >= moc;
const nhan = (s, v) => v * s.k;
const vung = (px, py, r, v, o = {}) => IK.noVung(px, py, r, { sat: v, src: 'chieu', xuyen: true, ...o });

chieu('nuiDang', 'Núi Dâng', 'dat', 0.55, {
  bat() { A.phat('vungNang'); },
  buoc(P, s, dt, truoc) {
    for (let i = 0; i < 5; i++) if (toi(s, truoc, 0.18 + i * 0.07)) {
      const px = P.x + P.dir * (34 + i * 36), py = IK.sanDuoi(px, P.y - 20) ?? P.y;
      daTroi(px, py, 1.1 + i * 0.22); vung(px, py - 16, 30, nhan(s, 24), { nang: i === 4 }); IK.rungMan(2 + i); A.keu(90 - i * 9, 0.18, 'square', 0.12, 0.5);
    }
  },
});
chieu('tanVien', 'Tản Viên Giáng Thế', 'goi', 1.1, {
  bat(P) { A.phat('gam'); P.batTu = 1.1; },
  buoc(P, s, dt, truoc) {
    if (toi(s, truoc, 0.15)) {
      const px = P.x + P.dir * 110, py = IK.sanDuoi(px, P.y - 20) ?? P.y;
      s.cho = [px, py];
      fx(1.5, (g, a) => { const roi = Math.min(1, a.t / 0.5), y = py - 240 * (1 - roi * roi), q = a.t > 1.1 ? 1 - (a.t - 1.1) / 0.4 : 1;
        g.globalAlpha = q; poly(g, '#24382c', [[px - 85, y], [px - 45, y - 52], [px - 25, y - 40], [px, y - 96], [px + 28, y - 46], [px + 52, y - 62], [px + 85, y]]);
        poly(g, '#4a7a54', [[px - 45, y - 52], [px - 25, y - 40], [px, y - 96], [px - 4, y], [px - 85, y]]); poly(g, '#e8f4e8', [[px - 13, y - 70], [px, y - 96], [px + 13, y - 70], [px + 4, y - 75], [px - 3, y - 68]]);
        g.globalAlpha = 1; });
    }
    if (toi(s, truoc, 0.65) && s.cho) {
      const [px, py] = s.cho;
      vung(px, py - 24, 100, nhan(s, 120), { nang: true, choang: 1.2 }); IK.rungMan(9); A.phat('trong'); IK.hu('bangNo', px, py, P.dir);
      for (let i = -3; i <= 3; i++) if (i) daTroi(px + i * 30, py, 1.2);
    }
  },
});
chieu('vangAnh', 'Vàng Anh Gọi Bạn', 'ban', 0.5, {
  bat() { A.phat('thoi'); },
  buoc(P, s, dt, truoc) {
    for (let i = 0; i < 5; i++) if (toi(s, truoc, 0.12 + i * 0.06)) {
      const chim = { x: P.x, y: P.y - 26, d: P.dir, goc: (i - 2) * 0.5, tuoi: 0, hit: false };
      A.keu(1300 + i * 190, 0.1, 'sine', 0.07, 1.4);
      IK.vfx({ dur: 1.1, up(dt2, a) {
        if (chim.hit) return;
        chim.tuoi += dt2;
        const m = IK.gan(chim.x, chim.y, 220);
        const gx = m && chim.tuoi > 0.18 ? Math.atan2(m.y - m.h / 2 - chim.y, m.x - chim.x) : (chim.d > 0 ? chim.goc : PI - chim.goc);
        chim.x += Math.cos(gx) * 260 * dt2; chim.y += Math.sin(gx) * 260 * dt2; if (m) chim.d = Math.sign(m.x - chim.x) || chim.d;
        if (m && Math.abs(m.x - chim.x) < m.w / 2 + 6 && Math.abs(m.y - m.h / 2 - chim.y) < m.h / 2 + 6) { chim.hit = true; a.dur = a.t + 0.05; vung(chim.x, chim.y, 16, nhan(s, 15)); IK.hat('sao', chim.x, chim.y, '#ffe060', 10, 90, 0.4); }
      }, ve(g, a) { if (!chim.hit) conChim(g, chim.x, chim.y, chim.d, a.t); } });
    }
  },
});
chieu('trauCau', 'Trầu Têm Cánh Phượng', 'goi', 0.8, {
  bat() { A.phat('chieng'); },
  buoc(P, s, dt, truoc) {
    if (!toi(s, truoc, 0.3)) return;
    const px = P.x, py = P.y - 16;
    vung(px, py, 115, nhan(s, 60), { nang: true, kb: 200 });
    for (const m of IK.trongVung(px, py, 115)) IK.trangThai(m, 'cham', 3, 0.5);
    IK.hoiMau(18); IK.rungMan(4); IK.hu('hoiSinh', P.x, P.y);
    fx(1, (g, a) => { const q = a.t / a.dur, r = 115 * Math.min(1, q * 2.2); g.globalAlpha = 1 - q; g.strokeStyle = '#ff9ab8'; g.lineWidth = 4 * (1 - q); g.beginPath(); g.arc(px, py, r, 0, 7); g.stroke();
      for (let i = 0; i < 14; i++) { const c = i * PI / 7 + a.t * 2.4, a1 = px + Math.cos(c) * r, b1 = py + Math.sin(c) * r * 0.7; g.save(); g.translate(a1, b1); g.rotate(c); poly(g, i % 2 ? '#60c870' : '#ff6a90', [[-9, 0], [0, -5], [11, 0], [0, 5]]); g.restore(); } g.globalAlpha = 1; });
  },
});
chieu('banhGiay', 'Bánh Giầy Lăn', 'nem', 0.5, {
  bat() { A.phat('vungNang'); },
  buoc(P, s, dt, truoc) {
    if (!toi(s, truoc, 0.22)) return;
    const b = { x: P.x + P.dir * 14, y: P.y - 15, d: P.dir, trung: new Set() };
    IK.vfx({ dur: 1.3, up(dt2, a) {
      b.x += b.d * 210 * dt2;
      if (IK.dac(b.x + b.d * 15, b.y)) b.d = -b.d;
      const san = IK.sanDuoi(b.x, b.y, 8); b.y = san ? Math.min(b.y + 300 * dt2, san - 15) : b.y + 180 * dt2;
      for (const m of IK.trongVung(b.x, b.y, 18)) if (!b.trung.has(m)) { b.trung.add(m); IK.danh(m, { sat: nhan(s, 34), src: 'chieu', xuyen: true, dir: b.d, kb: 160 }); A.keu(150, 0.1, 'sine', 0.14, 0.6); }
    }, ve(g, a) { const q = a.t / a.dur; g.save(); g.translate(b.x, b.y); g.rotate(b.d * a.t * 13); g.globalAlpha = q > 0.85 ? (1 - q) / 0.15 : 1; tron(g, '#0b0816', 0, 0, 16); tron(g, '#f4f0e4', 0, 0, 14.5); tron(g, '#d8d0b8', 3, 3, 9); tron(g, '#fffdf4', -5, -5, 4); g.fillStyle = '#4a9a44'; g.fillRect(-14, -2, 28, 3); g.restore(); g.globalAlpha = 1; } });
  },
});
chieu('banhChung', 'Bánh Chưng Trời Ban', 'goi', 1, {
  bat(P) { A.phat('chieng'); P.batTu = 0.8; },
  buoc(P, s, dt, truoc) {
    for (let i = 0; i < 3; i++) if (toi(s, truoc, 0.2 + i * 0.2)) {
      const px = P.x + P.dir * (50 + i * 62), py = IK.sanDuoi(px, P.y - 20) ?? P.y;
      fx(0.9, (g, a) => { const roi = Math.min(1, a.t / 0.28), y = py - 170 * (1 - roi * roi), q = a.t > 0.6 ? 1 - (a.t - 0.6) / 0.3 : 1; g.globalAlpha = q;
        g.fillStyle = '#0b0816'; g.fillRect(px - 24, y - 37, 48, 37); g.fillStyle = '#3c7a34'; g.fillRect(px - 22, y - 35, 44, 34); g.fillStyle = '#5aa048'; g.fillRect(px - 22, y - 35, 44, 8); g.fillStyle = '#e8d890'; g.fillRect(px - 11, y - 35, 3, 34); g.fillRect(px + 8, y - 35, 3, 34); g.fillRect(px - 22, y - 20, 44, 3); g.globalAlpha = 1; });
      IK.vfx({ dur: 0.28, ve() {}, het() { vung(px, py - 18, 40, nhan(s, 44), { nang: true }); IK.rungMan(5); A.keu(60 + i * 8, 0.3, 'triangle', 0.2, 0.5); IK.hat('bui', px, py - 2, '#c8d0a0', 14, 110, 0.6); } });
    }
    if (toi(s, truoc, 0.8)) { P.khien = Math.max(P.khien || 0, 30); P.khienT = 6; P.khienMau = '#d8f070'; }
  },
});

Object.assign(A.TIENG, {
  c_nuiDang: () => { for (let i = 0; i < 5; i++) { k(120 - i * 14, 0.14, 'square', 0.1, 0.5, i * 0.08); x(0.1, 420, 0.14, i * 0.08, 1); } },
  c_tanVien: () => { k(44, 1.4, 'sawtooth', 0.12, 1.5); x(1.1, 260, 0.24, 0, 0.6); k(70, 0.9, 'sine', 0.26, 0.4, 0.55); },
  c_vangAnh: () => { for (let i = 0; i < 6; i++) k(1500 + (i % 3) * 320, 0.07, 'sine', 0.08, 1.5, i * 0.07); },
  c_trauCau: () => { [523, 659, 784, 1047].forEach((f, i) => k(f, 1, 'triangle', 0.06, 1, i * 0.09)); x(0.5, 5200, 0.04, 0.1, 2); },
  c_banhGiay: () => { k(130, 0.5, 'sine', 0.2, 0.7); x(0.7, 700, 0.12, 0.05, 1); },
  c_banhChung: () => { for (let i = 0; i < 3; i++) { k(82 + i * 10, 0.35, 'sine', 0.24, 0.45, i * 0.2 + 0.25); x(0.15, 900, 0.18, i * 0.2 + 0.25, 1); } },
});

// ---------- biểu tượng chiêu ----------
Object.assign(IK.HINH_CHIEU, {
  nuiDang: (c) => { c.da('#4a7a54', [[4, 42], [12, 24], [18, 42]]); c.da('#6a9a70', [[14, 42], [25, 14], [33, 42]]); c.da('#8aba88', [[28, 42], [38, 6], [46, 42]]); c.net('#e8d890', 2, [[3, 44], [45, 44]]); },
  tanVien: (c) => { c.da('#3c6a4a', [[3, 40], [15, 18], [20, 26], [28, 6], [36, 24], [40, 20], [46, 40]]); c.da('#e8f4e8', [[23, 16], [28, 6], [33, 17], [28, 14]]); c.net('#ffd060', 2.4, [[8, 4], [12, 12]]); c.net('#ffd060', 2.4, [[42, 3], [39, 12]]); },
  vangAnh: (c) => { for (const [a, b] of [[14, 14], [32, 24], [15, 36]]) { c.tron('#ffd040', a, b, 6); c.da('#e87830', [[a + 5, b - 2], [a + 11, b], [a + 5, b + 2]]); c.da('#e8a820', [[a - 2, b], [a - 11, b - 8], [a + 2, b - 4]]); c.cham('#201004', a + 2, b - 2, 1.2); } },
  trauCau: (c) => { c.da('#3c8a44', [[24, 44], [6, 26], [12, 10], [24, 16], [36, 10], [42, 26]]); c.net('#c8f090', 1.8, [[24, 40], [24, 18]]); c.tron('#ff6a90', 24, 24, 6); c.tron('#ffd0a0', 24, 8, 4); },
  banhGiay: (c) => { c.tron('#f4f0e4', 27, 26, 16); c.tron('#d8d0b8', 30, 29, 8); c.net('#4a9a44', 3, [[12, 26], [42, 26]]); c.net('#d8c060', 2, [[3, 16], [10, 18]]); c.net('#d8c060', 2, [[2, 30], [9, 30]]); },
  banhChung: (c) => { c.da('#3c7a34', [[8, 14], [40, 14], [40, 42], [8, 42]]); c.net('#e8d890', 3, [[18, 14], [18, 42]]); c.net('#e8d890', 3, [[30, 14], [30, 42]]); c.net('#e8d890', 3, [[8, 28], [40, 28]]); c.net('#ffd060', 2, [[16, 3], [16, 9]]); c.net('#ffd060', 2, [[32, 3], [32, 9]]); },
});

// ---------- 6 vũ khí ----------
const vk = (id, ten, he, mult, toc, don, o) => IK.VK.push({ id, ten, he, mult, toc, don, tam: 40, ...o });
vk('chuyDa', 'Chùy Đá Tản', 'can', 1.55, 'c', ['nen', 'nenLon'], { cam: 'chuy', tam: 48, choang: true, phaKhien: true, mo: 'Nặng, choáng và phá khiên.' });
vk('kich', 'Kích Thiên', 'can', 1.2, 'v', ['dam', 'quet', 'boCao'], { cam: 'kich', tam: 60, xuyen: true, rong: true, mo: 'Đâm xuyên, quét rộng.' });
vk('noGach', 'Cung Tre Đôi', 'xa', 1.05, 'v', ['cung', 'cungManh'], { cam: 'cungDoi', dan: 'ten', soDan: 2, mo: 'Hai tên một phát.' });
vk('phiTieu', 'Phi Tiêu Lá', 'xa', 0.65, 'rn', ['na', 'na', 'na', 'naManh'], { cam: 'tieu', dan: 'kim', soDan: 2, mo: 'Ném nhanh hai lá.' });
vk('nhiKhuc', 'Côn Nhị Khúc', 'dong', 0.95, 'rn', ['chemXuong', 'quet', 'hat', 'xoayTron'], { cam: 'nhiKhuc', tam: 42, choang: false, khongKhi: true, mo: 'Quay liên tục, mạnh trên không.' });
vk('denTroi', 'Đèn Trời', 'phap', 1.15, 'c', ['lacDen', 'lacDen', 'lacDenManh'], { cam: 'denTroi', dan: 'lua', soDan: 2, mo: 'Thả hai đốm lửa đuổi theo.' });
const giong = { chuy: 'nghien', kich: 'mac', cungDoi: 'cung', tieu: 'na', nhiKhuc: 'dao', denTroi: 'den' };
for (const [moi, cu] of Object.entries(giong)) for (const bang of [IK.Hero.DANG, IK.Hero.CHAY, IK.DAI_VK]) bang[moi] = bang[cu];
Object.assign(IK.VE_VK, {
  chuy: ({ day, da, sang }) => { day(-8, 30, 1.9, 1.9, '#6a4028'); day(-10, -7, 2.8, 2.8, '#e0b24c'); day(28, 40, 7.5, 7.5, '#6a7a72'); da([[29, -9], [40, -10], [42, 0], [40, 10], [29, 9]], '#8a9a90'); for (const [a, b] of [[32, -10], [39, -11], [32, 10], [39, 11], [44, 0]]) da([[a - 2, b * 0.8], [a, b * 1.25], [a + 2, b * 0.8]], sang || '#d8e8dc'); },
  kich: ({ day, da, tua, sang }) => { day(-16, 38, 1.6, 1.6, '#4a2c24'); day(36, 39, 3, 3, '#e8c547'); da([[39, -2.5], [56, 0], [39, 2.5]], sang || '#e8f0ff'); da([[36, -3], [42, -12], [50, -9], [44, -7], [42, -2]], '#b4b0c4'); da([[36, 3], [40, 9], [34, 8]], '#b4b0c4'); tua(34, '#3fbf8f'); },
  cungDoi: ({ B, P, s }) => { const q = s.keo || 0; for (const d of [-1, 1]) B.xuong(...P(2, 0), ...P(-3, d * 18), 2.2, 1, '#8aa84a').xuong(...P(6, 0), ...P(1, d * 14), 1.6, 0.8, '#c8d870').xuong(...P(-3, d * 18), ...P(-4 - q * 12, 0), 0.5, 0.5, '#f0e8d0'); B.xuong(...P(-10, -2), ...P(14, -2), 0.7, 0.7, '#d8c090').xuong(...P(-10, 2), ...P(14, 2), 0.7, 0.7, '#d8c090'); },
  tieu: ({ da }) => { for (const [a, b] of [[0, -4], [3, 2]]) { da([[a, b], [a + 8, b - 4], [a + 17, b], [a + 8, b + 4]], '#5aa048'); da([[a + 2, b], [a + 15, b - 0.6], [a + 15, b + 0.6]], '#d8f090'); } },
  nhiKhuc: ({ B, P, day, t }) => { day(-6, 13, 2.2, 2.2, '#8a5a30'); day(-7, -5, 2.6, 2.6, '#e0b24c'); const g = Math.sin(t * 11) * 9, a = P(13), b = P(18, 5 + g * 0.4), c = P(33, 9 + g); B.xuong(a[0], a[1], b[0], b[1], 0.8, 0.8, '#c8c4d8').xuong(b[0], b[1], c[0], c[1], 2.2, 2.2, '#8a5a30').elip(c[0], c[1], 2.8, 2.8, '#e0b24c'); },
  denTroi: ({ B, P, t }) => { const [ax, ay] = P(16), y = ay + 2 + Math.sin(t * 4) * 1.5; B.xuong(...P(-2), ax, ay, 0.8, 0.8, '#6a4028'); B.da([[ax - 8, y + 9], [ax - 10, y - 3], [ax - 5, y - 10], [ax + 5, y - 10], [ax + 10, y - 3], [ax + 8, y + 9]], '#ff8a4a').da([[ax - 5, y + 7], [ax - 6, y - 3], [ax, y - 8], [ax + 6, y - 3], [ax + 5, y + 7]], '#ffd060').elip(ax, y + 4, 2.6, 3.4, '#fff8d0').xuong(ax - 8, y + 9, ax + 8, y + 9, 1.2, 1.2, '#8a3a20'); },
});

// ---------- 4 cơ chế địa hình ----------
const nguoi = () => G.P;
Object.assign(IK.COCHE, {
  bang: { // sàn băng: trượt theo đà
    khoiTao(M, m) { m.v = 0; },
    buoc(m, dt) {
      const P = nguoi(), muon = P.vx || 0;
      m.v = P.dat && P.ne <= 0 ? m.v + (muon - m.v) * Math.min(1, dt * 2.2) : muon; // đang lăn thì không bị băng ghìm lại
      const du = m.v - muon;
      if (P.dat && P.hp > 0 && !P.chieuDang && Math.abs(du) > 4) { const nx = P.x + du * dt; if (!IK.than(nx, P.y)) P.x = nx; else m.v = muon; if (Math.random() < dt * 12) IK.hat('bui', P.x, P.y - 1, '#d8f4ff', 1, 20, 0.35); }
    },
    veTren(g) { g.fillStyle = '#e8f8ff'; for (let i = 0; i < 46; i++) { const px = G.cam + ((i * 79 + G.t * (14 + i % 5 * 4)) % (G.V + 20)) - 10, py = G.camY + ((i * 53 + G.t * (26 + i % 3 * 9)) % IK.VH); g.fillRect(px, py, 1.2, 1.2); } },
  },
  sen: { // lá sen nảy người lên cao
    khoiTao(M, m) { m.ds = IK.diemSan(M, 8, 31 + M.so).map((d) => ({ ...d, nen: 0 })); },
    buoc(m, dt) {
      const P = nguoi();
      for (const d of m.ds) { d.nen = Math.max(0, d.nen - dt * 3); if (P.dat && Math.abs(P.x - d.x) < 15 && Math.abs(P.y - d.y) < 4) { P.vy = -430; P.dat = false; P.neKhong = 0; d.nen = 1; A.phat('nhay'); IK.hat('giot', d.x, d.y - 4, '#a0e8ff', 10, 90, 0.5); }
        for (const q of G.mobs) if (!q.boss && !q.bay && q.dat && Math.abs(q.x - d.x) < 13 && Math.abs(q.y - d.y) < 4 && q.lop !== 'nang') { q.vy = -260; q.dat = false; d.nen = 1; } }
    },
    ve(g, m) { for (const d of m.ds) { const y = d.y - 3 + d.nen * 2; tron(g, '#0b0816', d.x, y, 17 + d.nen * 3, 4.6); tron(g, '#3a9a58', d.x, y, 16 + d.nen * 3, 3.6); tron(g, '#6ac880', d.x - 4, y - 1, 7, 1.6); for (const a of [-4, 0, 4]) poly(g, '#ff9ac0', [[d.x + 9 + a - 2, y - 1], [d.x + 9 + a * 1.4, y - 9 + Math.abs(a) * 0.5], [d.x + 9 + a + 2, y - 1]]); } },
  },
  luaPhun: { // miệng lửa phun theo nhịp, đốt cả quái
    khoiTao(M, m) { m.t = 0; m.ds = IK.diemSan(M, 9, 57 + M.so).map((d, i) => ({ ...d, lech: i * 0.9, cho: 0 })); },
    buoc(m, dt) {
      m.t += dt;
      const P = nguoi();
      for (const d of m.ds) {
        const p = (m.t + d.lech) % 4.2; d.bao = p > 2.2 && p < 3; d.phun = p >= 3;
        d.cho -= dt;
        if (!d.phun) continue;
        if (d.cho <= 0 && Math.abs(P.x - d.x) < 13 && P.y > d.y - 52 && P.y - 26 < d.y) { d.cho = 1; IK.dau({ sat: 10, loai: 'moi', tuX: d.x }); }
        for (const q of G.mobs) if (!q.boss && !(q.khongLua > G.t) && Math.abs(q.x - d.x) < 14 && Math.abs(q.y - d.y) < 30) { q.khongLua = G.t + 1.2; IK.danh(q, { sat: 16, src: 'moi' }); }
      }
    },
    ve(g, m) { for (const d of m.ds) { tron(g, '#0b0816', d.x, d.y - 1, 13, 3.4); tron(g, d.bao || d.phun ? '#ff7a28' : '#6a2c20', d.x, d.y - 1, 10, 2.2);
      if (d.bao && Math.sin(G.t * 28) > 0) { g.fillStyle = '#ffd060'; for (const a of [-5, 0, 5]) g.fillRect(d.x + a, d.y - 8 - Math.abs(a), 1.5, 4); }
      if (d.phun) for (const [w, h, c] of [[11, 52, '#e8501c'], [7, 42, '#ff9a30'], [3.5, 28, '#ffe890']]) poly(g, c, [[d.x - w, d.y - 2], [d.x - w * 0.4 + Math.sin(G.t * 21 + d.x) * 2, d.y - h * 0.6], [d.x + Math.sin(G.t * 17) * 3, d.y - h - Math.sin(G.t * 31) * 4], [d.x + w * 0.5, d.y - h * 0.5], [d.x + w, d.y - 2]]); } },
  },
  sam: { // sét đánh chỗ đang đứng, có báo trước
    khoiTao(M, m) { m.t = 4; },
    buoc(m, dt) {
      m.t -= dt;
      if (m.t > 0) return;
      m.t = IK.rnd(3.5, 6);
      const P = nguoi(), px = P.x, py = IK.sanDuoi(px, P.y - 6) ?? P.y;
      IK.bao({ kieu: 'tron', x: px, y: py - 6, r: 17, t: 1 });
      IK.vfx({ dur: 1, ve() {}, het() { IK.setDanhXuong(px, py, '#ffe95a'); A.phat('set'); IK.rungMan(3); if (IK.chamNguoi(px, py, 30, 60)) IK.dau({ sat: 11, loai: 'moi', tuX: px + 1 });
        for (const q of G.mobs) if (!q.boss && Math.abs(q.x - px) < 24 && Math.abs(q.y - py) < 40) IK.danh(q, { sat: 22, src: 'moi', choang: 0.7 }); } });
    },
    veTren(g, m) { if (m.t < 1.2) { g.globalAlpha = 0.1; g.fillStyle = '#fff8a0'; g.fillRect(G.cam - 10, G.camY - 10, G.V + 20, IK.VH + 20); g.globalAlpha = 1; } g.strokeStyle = 'rgba(190,210,255,.35)'; g.lineWidth = 0.7; g.beginPath(); for (let i = 0; i < 60; i++) { const px = G.cam + ((i * 61) % (G.V + 20)), py = G.camY + ((i * 37 + G.t * 320) % IK.VH); g.moveTo(px, py); g.lineTo(px - 3, py + 9); } g.stroke(); },
  },
});
})();
