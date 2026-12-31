// 5 Linh Thể mới, bậc Linh Thể, và 3 dạng: Thường → Linh Hóa → Huyền Thoại.
(() => {
'use strict';
const IK = window.IK, G = IK.G, PI = Math.PI;
const A = IK.Am, k = A.keu, x = A.xao;
const L = (H, T, Lo, D) => ({ H, T, L: Lo, D });
const cr = () => 1 + IK.buffV('netSau') / 100;
const fx = (dur, ve, o = {}) => IK.vfx({ dur, ve, ...o });
const sau = (t, fn) => IK.vfx({ dur: t, ve() {}, het: fn });
const poly = (g, c, pts) => { g.fillStyle = c; g.beginPath(); pts.forEach(([a, b], i) => (i ? g.lineTo(a, b) : g.moveTo(a, b))); g.fill(); };
const tron = (g, c, a, b, r, ry = r) => { g.fillStyle = c; g.beginPath(); g.ellipse(a, b, Math.max(0, r), Math.max(0, ry), 0, 0, 7); g.fill(); };
const san = (px, py) => IK.sanDuoi(px, py - 20) ?? py;
const quanh = (r = 420) => G.mobs.filter((m) => m.hp > 0 && !m.anNup && Math.abs(m.x - G.P.x) < r && Math.abs(m.y - G.P.y) < 200);
const danh = (m, v, o = {}) => IK.danh(m, { sat: v, src: 'moi', xuyen: true, dir: Math.sign(m.x - G.P.x) || 1, ...o });
const vung = (px, py, r, v, o = {}) => IK.noVung(px, py, r, { sat: v, src: 'chieu', xuyen: true, ...o });
const satNen = (v) => v * IK.satCo();
const choang = (m, t) => { if (!m.boss && m.hp > 0) IK.trangThai(m, 'choang', t); };
const xoaDan = (px, py, r) => IK.chemDan(px - r, py - r, px + r, py + r);

// ---------- 5 Linh Thể mới ----------
const hon = (h) => { IK.HON.push(h); IK.CHAO_HON[h.id] = h.chao; };
hon({ id: 'auCo', ten: 'Âu Cơ', he: 'phap', mau: '#ffd0a0', moAi: 26, coChe: 'Bọc Trứng: có trứng hộ thân, bị đánh thì trứng vỡ đỡ đòn và nổ. Trứng tự mọc lại.', chieu: ['trungNo', 'canhTien'], idle: 'anTiem',
  skin: { ao: '#e8d8c0', ao2: '#c0a078', quan: '#8a5a48', vien: '#ff9a70', khan: '#e8704a', toc: '#241418', da: '#f8d8bc', mu: 'mieTien', deo: 'lua' },
  phat: { su: 'dau', can: 1, ra: 'T' }, luat: L('x', 'T', '+', 'T'), nang: ['Trứng mọc nhanh hơn', 'Trứng tối đa 4', 'Trứng vỡ làm choáng', 'Trứng vỡ hồi 5 máu'], cat: 'Âu Cơ', chao: 'Con ngoan, mẹ đi cùng.' });
hon({ id: 'lacLong', ten: 'Lạc Long Quân', he: 'can', mau: '#40a0d8', moAi: 27, coChe: 'Triều Rồng: chạy thì triều dâng, đầy triều thì đòn kế phóng rồng nước.', chieu: ['rongCuon', 'thuyTrieu'], idle: 'phuDong',
  skin: { ao: '#186080', ao2: '#0c3c54', quan: '#12283c', vien: '#90f0e0', khan: '#e0c850', toc: '#101820', da: '#c8986c', mu: 'sungRong', deo: 'giap', to: 1.08 },
  phat: { su: 'trung', can: 4, ra: 'T' }, luat: L('=', '+', 'T', 'x'), nang: ['Triều đầy nhanh hơn', 'Rồng xuyên tường', 'Rồng làm ướt', 'Phóng rồng hồi 6 mực'], cat: 'Lạc Long', chao: 'Sóng đã lên. Đi thôi.' });
hon({ id: 'chuTeu', ten: 'Chú Tễu', he: 'dong', mau: '#ff8a50', moAi: 22, coChe: 'Bóng Rối: mỗi đòn trúng được con rối diễn lại chậm một nhịp.', chieu: ['dayRoi', 'baRoi'], idle: 'truongChi',
  skin: { ao: '#c84830', ao2: '#8a2818', quan: '#e8d8b0', vien: '#ffe070', khan: '#3a8a50', toc: '#181010', da: '#f4c098', mu: 'chomTeu', deo: 'gay' },
  phat: { su: 'trung', can: 3, ra: 'H' }, luat: L('+', 'x', '=', 'H'), nang: ['Rối diễn mạnh hơn', 'Rối đánh lan rộng', 'Rối làm chậm', 'Đòn kết được diễn hai lần'], cat: 'Chú Tễu', chao: 'Trống nổi lên rồi, mời bà con!' });
hon({ id: 'cauCoc', ten: 'Cậu Cóc', he: 'xa', mau: '#90d860', moAi: 28, coChe: 'Gọi Bạn: cứ 5 đòn trúng, gọi lần lượt Cua (kẹp choáng), Ong (đốt độc), Hổ (vồ mạnh).', chieu: ['cauMua', 'cocNhay'], idle: 'chuCuoi',
  skin: { ao: '#5a8a30', ao2: '#38601c', quan: '#6a5030', vien: '#e8f8a0', khan: '#d8a030', toc: '#141c10', da: '#b8d088', mu: 'mayCoc', deo: 'gui', to: 0.84 },
  phat: { su: 'trung', can: 5, ra: 'D' }, luat: L('x', 'D', '+', '='), nang: ['Chỉ cần 4 đòn', 'Bạn đánh mạnh hơn', 'Gọi bạn hồi 4 mực', 'Mỗi lần gọi hai bạn'], cat: 'Cậu Cóc', chao: 'Cậu ông Trời đây, có gì cứ gọi.' });
hon({ id: 'trangQuynh', ten: 'Trạng Quỳnh', he: 'phap', mau: '#b8b0e8', moAi: 24, coChe: 'Mẹo Bẫy: né thì để lại bẫy, quái giẫm vào bị choáng.', chieu: ['quatMeo', 'nemTien'], idle: 'but',
  skin: { ao: '#3a3468', ao2: '#242048', quan: '#1c1a30', vien: '#e8e0b0', khan: '#6860a8', toc: '#181420', da: '#eac8a0', mu: 'khanNho', deo: 'nghien' },
  phat: { su: 'ne', can: 3, ra: 'L' }, luat: L('L', '=', 'x', '+'), nang: ['Bẫy lâu hơn', 'Được đặt 3 bẫy', 'Bẫy nổ lan', 'Quái sập bẫy rơi mực'], cat: 'Trạng Quỳnh', chao: 'Để ta bày cho một mẹo.' });

Object.assign(IK.VE_MU, {
  mieTien: (B, dx, dy, s, sk, toc) => { toc(); B.xuong(dx - 8, dy + 2, dx - 11, dy + 18, 3, 1.4, sk.toc).elip(dx - 1, dy - 10, 5, 4, sk.toc); for (const [a, b] of [[-7, -9], [0, -14], [7, -9]]) B.elip(dx + a, dy + b, 2.2, 2.2, sk.vien); },
  sungRong: (B, dx, dy, s, sk, toc) => { toc(); B.xuong(dx - 7, dy - 5, dx + 7, dy - 6, 2.4, 2.4, sk.khan); for (const d of [-1, 1]) B.xuong(dx + d * 5, dy - 7, dx + d * 11, dy - 17, 2.2, 1.2, '#f0e8c0').xuong(dx + d * 9, dy - 13, dx + d * 16, dy - 15, 1.2, 0.6, '#f0e8c0'); },
  chomTeu: (B, dx, dy, s, sk) => { B.elip(dx + 1, dy - 11, 3.4, 4.4, sk.toc).xuong(dx - 2, dy - 8, dx + 4, dy - 8, 1.6, 1.6, '#e83830'); for (const d of [-7, 8]) B.elip(dx + d, dy - 3, 2.6, 3.4, sk.toc); B.elip(dx + 6, dy + 3, 2, 1.6, '#ff7860'); },
  mayCoc: (B, dx, dy, s, sk, toc) => { toc(); B.elip(dx, dy - 8, 19, 5, '#3c7a34').elip(dx - 2, dy - 10, 14, 3.4, '#5aa048').xuong(dx, dy - 11, dx + 1, dy - 17, 1.6, 1, '#8aa84a'); for (const d of [-7, 9]) B.elip(dx + d, dy - 15, 4.6, 4.6, '#90d860').elip(dx + d + 1, dy - 15, 2, 2.6, '#101804'); },
  khanNho: (B, dx, dy, s, sk, toc) => { toc(); B.da([[dx - 9, dy - 3], [dx - 8, dy - 12], [dx + 6, dy - 14], [dx + 9, dy - 5]], sk.khan); for (const d of [-1, 1]) B.xuong(dx - 7, dy - 6 + d * 2, dx - 17 - Math.sin(s.gio * 6 + d) * 2, dy + d * 5, 2, 0.8, sk.khan); },
});

// ---------- 10 chiêu ----------
const chieu = (id, ten, dang, dur, o) => (IK.SKILL[id] = { ten, dang, dur, khoa: true, ...o });
const toi = (s, truoc, moc) => truoc < moc && s.t >= moc;
chieu('trungNo', 'Trứng Nở Chim Tiên', 'nem', 0.5, {
  bat() { A.phat('c_trungNo'); },
  buoc(P, s, dt, truoc) {
    if (!toi(s, truoc, 0.24)) return;
    for (let i = 0; i < 3; i++) {
      const dir = P.dir, x0 = P.x, y0 = P.y - 24, tx = P.x + dir * (50 + i * 48), ty = san(tx, P.y);
      fx(0.55 + i * 0.1, (g, a) => { const q = a.t / a.dur, px = IK.tron(x0, tx, q), py = IK.tron(y0, ty - 7, q) - Math.sin(q * PI) * 50; tron(g, '#0b0816', px, py, 6, 8); tron(g, '#fff0d8', px, py, 4.8, 6.8); tron(g, '#ff9a70', px - 1, py - 1, 1.6); },
        { het() { vung(tx, ty - 14, 32, s.k * 30); IK.hat('manh', tx, ty - 8, '#fff0d8', 10, 110, 0.4); for (const d of [-1, 1]) { fx(0.45, (g, a) => { const q = a.t / a.dur, px = tx + d * q * 70, py = ty - 14 - q * 60, v = Math.sin(a.t * 30) * 5; poly(g, '#ffd0a0', [[px, py], [px - 9, py - 6 + v], [px - 2, py + 3]]); poly(g, '#ffd0a0', [[px, py], [px + 9, py - 6 + v], [px + 2, py + 3]]); }); vung(tx + d * 30, ty - 34, 22, s.k * 12); } } });
    }
  },
});
chieu('canhTien', 'Cánh Tiên Hạ Giới', 'goi', 0.9, {
  bat(P) { A.phat('c_canhTien'); P.batTu = Math.max(P.batTu || 0, 0.9); IK.hoiMau(12, true); },
  buoc(P, s, dt, truoc) {
    P.vy = Math.min(P.vy, s.t < 0.3 ? -130 : 10); P.bayT = G.t + 0.1;
    for (let i = 0; i < 5; i++) if (toi(s, truoc, 0.25 + i * 0.12)) {
      for (const d of [-1, 1]) { const px = P.x + d * (18 + i * 22), py = san(px, P.y + 40); fx(0.4, (g, a) => { const q = a.t / a.dur, y = py - 110 * (1 - q); g.save(); g.translate(px + Math.sin(q * 9) * 6, y); g.rotate(Math.sin(q * 8 + d)); tron(g, '#fff8f0', 0, 0, 3, 9); tron(g, '#ff9a70', 0, 4, 1.2, 4); g.restore(); }, { het() { vung(px, py - 14, 22, s.k * 15); } }); }
    }
  },
});
chieu('rongCuon', 'Rồng Cuộn Sóng', 'lao', 0.6, {
  bat(P) { A.phat('c_rongCuon'); P.batTu = 0.7; },
  buoc(P, s, dt, truoc) {
    s.van = s.t > 0.12 && s.t < 0.52 ? 360 : 0; P.vx = s.van * P.dir; P.vy = 0;
    if (!s.van) return;
    for (const m of IK.trongVung(P.x + P.dir * 22, P.y - 18, 34)) {
      s.trung ||= new Set(); if (!s.trung.has(m)) { s.trung.add(m); danh(m, s.k * 40, { src: 'chieu' }); }
      if (!m.boss && !IK.dac(m.x + P.dir * 12, m.y - 8)) m.x = P.x + P.dir * 30; // cuốn theo
    }
    if (Math.random() < 0.9) { const px = P.x, py = P.y - 18, d = P.dir, p = s.t * 40; fx(0.25, (g, a) => { const q = 1 - a.t / a.dur; tron(g, '#186080', px, py + Math.sin(p) * 10, 11 * q); tron(g, '#90f0e0', px + d * 3, py + Math.sin(p) * 10 - 3, 5 * q); }); }
  },
});
chieu('thuyTrieu', 'Thủy Triều Hai Ngả', 'dat', 0.8, {
  bat() { A.phat('c_thuyTrieu'); },
  buoc(P, s, dt, truoc) {
    if (!toi(s, truoc, 0.3)) return;
    IK.rungMan(6);
    const x0 = P.x, y0 = P.y;
    for (const d of [-1, 1]) for (let i = 0; i < 6; i++) sau(0.01 + i * 0.07, () => {
      const px = x0 + d * (24 + i * 32), py = san(px, y0);
      fx(0.35, (g, a) => { const q = a.t / a.dur, h = 30 * Math.sin(q * PI) + 4; poly(g, '#186080', [[px - 18, py], [px - 6 * d, py - h], [px + 16 * d, py - h * 0.8], [px + 6 * d, py - h * 0.55], [px + 18, py]]); tron(g, '#e0fcff', px + 8 * d, py - h * 0.85, 4 * (1 - q) + 1); });
      for (const m of IK.trongVung(px, py - 16, 24)) { IK.trangThai(m, 'uot', 3); danh(m, s.k * 24, { src: 'chieu', kb: 170, dir: d }); }
    });
  },
});
chieu('dayRoi', 'Giật Dây Rối', 'goi', 0.7, {
  bat() { A.phat('c_dayRoi'); },
  buoc(P, s, dt, truoc) {
    if (!toi(s, truoc, 0.22)) return;
    const tx = P.x + P.dir * 60, ds = quanh(220);
    for (const m of ds) {
      const x0 = m.x, y0 = m.y - m.h / 2;
      fx(0.45, (g, a) => { g.strokeStyle = '#ffe070'; g.lineWidth = 1; g.globalAlpha = 1 - a.t / a.dur; g.beginPath(); g.moveTo(m.x, m.y - m.h / 2); g.lineTo(m.x + (tx - m.x) * 0.2, G.camY); g.stroke(); g.globalAlpha = 1; });
      if (!m.boss) { m.x = tx + IK.rnd(-14, 14); if (IK.dac(m.x, m.y - 8)) m.x = x0; choang(m, 1.6); }
      IK.hat('sao', x0, y0, '#ffe070', 4, 60, 0.3);
    }
    sau(0.3, () => { for (const m of ds) if (m.hp > 0) danh(m, s.k * 34, { src: 'chieu' }); IK.rungMan(4); });
  },
});
chieu('baRoi', 'Ba Con Rối', 'goi', 0.8, {
  bat() { A.phat('c_baRoi'); },
  buoc(P, s, dt, truoc) {
    for (let i = 0; i < 3; i++) if (toi(s, truoc, 0.15 + i * 0.18)) {
      const d = P.dir, y0 = P.y, mau = ['#c84830', '#3a8a50', '#e0a830'][i];
      let px = P.x + d * 12, t = 0;
      fx(1.6, (g) => { const py = san(px, y0), n = Math.abs(Math.sin(t * 14)) * 7; poly(g, '#0b0816', [[px - 8, py - n], [px - 6, py - 18 - n], [px + 6, py - 18 - n], [px + 8, py - n]]); poly(g, mau, [[px - 6, py - 2 - n], [px - 4, py - 16 - n], [px + 4, py - 16 - n], [px + 6, py - 2 - n]]); tron(g, '#f4c098', px, py - 22 - n, 5.4); tron(g, '#181010', px + d * 2, py - 23 - n, 1.2); },
        { up(dt2, a) { t += dt2; px += d * (110 + i * 20) * dt2; const py = san(px, y0); if (t > 0.2 && (IK.trongVung(px, py - 14, 14).length || t > 1.4 || IK.dac(px + d * 8, py - 12))) { vung(px, py - 14, 36, s.k * 32); IK.noHieu(px, py - 14, 36, mau, 'lua'); a.t = a.dur; } } });
    }
  },
});
chieu('cauMua', 'Cóc Cầu Mưa', 'goi', 0.8, {
  bat() { A.phat('c_cauMua'); },
  buoc(P, s, dt, truoc) {
    if (!toi(s, truoc, 0.3)) return;
    const x0 = P.x + P.dir * 70, y0 = P.y;
    let nhip = 0;
    fx(4, (g, a) => { const q = a.t > 3.5 ? (4 - a.t) * 2 : 1; g.globalAlpha = q; for (const [d, r] of [[-40, 18], [-14, 24], [18, 22], [44, 16]]) tron(g, '#4a5070', x0 + d, y0 - 108, r, r * 0.6); g.fillStyle = '#a0e0ff'; for (let i = 0; i < 24; i++) g.fillRect(x0 - 60 + (i * 37) % 120, y0 - 96 + ((a.t * 260 + i * 41) % 92), 1.4, 7); g.globalAlpha = 1; },
      { up(dt2) { nhip -= dt2; if (nhip > 0) return; nhip = 0.5; for (const m of IK.trongVung(x0, y0 - 30, 74)) { IK.trangThai(m, 'uot', 2); IK.trangThai(m, 'cham', 0.8, 0.5); danh(m, s.k * 9, { src: 'chieu', khongKB: true }); } } });
  },
});
chieu('cocNhay', 'Cóc Tổ Giậm Trời', 'nen', 0.9, {
  bat(P) { A.phat('c_cocNhay'); P.batTu = 1; },
  buoc(P, s, dt, truoc) {
    if (!toi(s, truoc, 0.1)) return;
    const tx = P.x + P.dir * 80, ty = san(tx, P.y);
    fx(0.6, (g, a) => { const q = a.t / a.dur, y = ty - 200 * (1 - q * q); tron(g, '#0b0816', tx, y - 22, 36, 26); tron(g, '#5a8a30', tx, y - 22, 33, 23); tron(g, '#e8f8a0', tx, y - 12, 20, 11); for (const d of [-15, 15]) { tron(g, '#90d860', tx + d, y - 44, 11); tron(g, '#101804', tx + d, y - 44, 4.5, 6); } },
      { het() { vung(tx, ty - 18, 60, s.k * 66, { nang: true }); IK.rungMan(9); IK.hat('bui', tx, ty - 2, '#c8d0a0', 24, 160, 0.7); for (const m of IK.trongVung(tx, ty - 18, 60)) choang(m, 1); } });
  },
});
chieu('quatMeo', 'Quạt Mẹo', 'gio', 0.55, {
  bat() { A.phat('c_quatMeo'); },
  buoc(P, s, dt, truoc) {
    if (!toi(s, truoc, 0.2)) return;
    const x0 = P.x, y0 = P.y - 20, d = P.dir;
    fx(0.35, (g, a) => { const q = a.t / a.dur; g.strokeStyle = '#e8e0ff'; for (let i = 0; i < 4; i++) { g.lineWidth = 3 - i * 0.6; g.globalAlpha = (1 - q); g.beginPath(); g.arc(x0, y0, 20 + q * 90 + i * 12, d > 0 ? -0.8 : PI - 0.8, d > 0 ? 0.8 : PI + 0.8); g.stroke(); } g.globalAlpha = 1; });
    IK.chemDan(Math.min(x0, x0 + d * 150), y0 - 60, Math.max(x0, x0 + d * 150), y0 + 40);
    for (const m of IK.trongVung(x0 + d * 70, y0, 80)) { danh(m, s.k * 28, { src: 'chieu', kb: 340, dir: d }); choang(m, 0.9); }
  },
});
chieu('nemTien', 'Ném Tiền Như Mưa', 'nem', 0.7, {
  bat() { A.phat('c_nemTien'); },
  buoc(P, s, dt, truoc) {
    for (let i = 0; i < 10; i++) if (toi(s, truoc, 0.12 + i * 0.05)) {
      let px = P.x + P.dir * 10, py = P.y - 26, vy = -150 + (i % 5) * 45, nay = 0;
      const d = P.dir, vx = 150 + (i % 3) * 60;
      fx(1.4, (g, a) => { const w = Math.abs(Math.cos(a.t * 16)) * 4 + 1; tron(g, '#0b0816', px, py, w + 1, 5); tron(g, '#ffd040', px, py, w, 4); },
        { up(dt2, a) { vy += 520 * dt2; px += d * vx * dt2; py += vy * dt2; if (IK.dac(px, py)) { py -= vy * dt2; vy = -Math.abs(vy) * 0.6; if (++nay > 2) a.t = a.dur; } const m = IK.trongVung(px, py, 9)[0]; if (m) { danh(m, s.k * 9, { src: 'chieu' }); A.keu(1500, 0.05, 'square', 0.04, 1.3); if (m.hp <= 0 && G.run) IK.Save.themXu?.(1); a.t = a.dur; } } });
    }
  },
});
Object.assign(A.TIENG, {
  c_trungNo: () => { for (let i = 0; i < 3; i++) { x(0.06, 1800, 0.14, 0.2 + i * 0.12, 2); k(900 + i * 140, 0.18, 'sine', 0.09, 1.7, 0.24 + i * 0.12); } },
  c_canhTien: () => { [784, 988, 1175, 1568, 1976].forEach((f, i) => k(f, 0.7, 'sine', 0.05, 1, i * 0.11)); },
  c_rongCuon: () => { k(70, 0.6, 'sawtooth', 0.14, 2.4); x(0.55, 600, 0.2, 0.05, 3); },
  c_thuyTrieu: () => { x(1.1, 340, 0.26, 0, 2.2); k(55, 0.8, 'sine', 0.22, 0.7, 0.2); },
  c_dayRoi: () => { for (let i = 0; i < 4; i++) k(330 * (1 + i * 0.25), 0.09, 'triangle', 0.1, 0.6, i * 0.06); x(0.08, 500, 0.2, 0.3, 1); },
  c_baRoi: () => { for (let i = 0; i < 6; i++) { k(i % 2 ? 170 : 240, 0.07, 'square', 0.09, 0.8, i * 0.1); } x(0.2, 2500, 0.06, 0.62, 1); },
  c_cauMua: () => { for (let i = 0; i < 3; i++) k(196, 0.16, 'sawtooth', 0.09, 0.65, i * 0.2); x(1.4, 3200, 0.07, 0.5, 1); },
  c_cocNhay: () => { k(120, 0.35, 'square', 0.1, 2.6); k(46, 0.7, 'sine', 0.3, 0.5, 0.55); x(0.4, 500, 0.24, 0.55, 0.6); },
  c_quatMeo: () => { x(0.3, 1500, 0.22, 0, 3); k(520, 0.2, 'triangle', 0.05, 0.4, 0.05); },
  c_nemTien: () => { for (let i = 0; i < 8; i++) k(2100 + (i * 7 % 5) * 190, 0.08, 'square', 0.04, 1.05, i * 0.05); },
});
Object.assign(IK.HINH_CHIEU, {
  trungNo: (c) => { c.tron('#fff0d8', 17, 30, 11); c.tron('#ffd0a0', 33, 34, 8); c.net('#c0603c', 2, [[11, 26], [17, 32], [14, 36], [21, 40]]); c.da('#ff9a70', [[30, 16], [20, 6], [30, 9], [42, 3], [36, 16]]); },
  canhTien: (c) => { for (const d of [-1, 1]) for (let i = 0; i < 3; i++) c.net(i ? '#fff8f0' : '#ff9a70', 3.4, [[24, 26], [24 + d * (12 + i * 4), 10 + i * 8], [24 + d * (20 - i * 2), 24 + i * 8]]); c.tron('#ffd060', 24, 25, 4); },
  rongCuon: (c) => { c.net('#40a0d8', 6, [[4, 34], [10, 20], [20, 18], [26, 30], [34, 34], [42, 24]]); c.da('#90f0e0', [[38, 16], [47, 20], [44, 28], [36, 24]]); c.cham('#102030', 42, 21, 1.6); c.net('#f0e8c0', 2, [[40, 16], [38, 8]]); },
  thuyTrieu: (c) => { for (const d of [-1, 1]) c.da('#40a0d8', [[24, 42], [24 + d * 8, 16], [24 + d * 21, 12], [24 + d * 14, 24], [24 + d * 22, 42]]); c.net('#e0fcff', 2, [[4, 42], [44, 42]]); c.tron('#e0c850', 24, 10, 4); },
  dayRoi: (c) => { for (const a of [10, 24, 38]) { c.net('#ffe070', 1.4, [[24, 4], [a, 28]]); c.tron('#f4c098', a, 31, 4.5); c.da('#c84830', [[a - 5, 44], [a, 34], [a + 5, 44]]); } c.net('#8a5c34', 3, [[16, 4], [32, 4]]); },
  baRoi: (c) => { ['#c84830', '#3a8a50', '#e0a830'].forEach((m, i) => { const a = 10 + i * 14, b = 22 + (i % 2) * 6; c.tron('#f4c098', a, b, 5); c.da(m, [[a - 6, b + 18], [a - 3, b + 5], [a + 3, b + 5], [a + 6, b + 18]]); c.cham('#181010', a + 2, b - 1, 1.2); }); },
  cauMua: (c) => { c.tron('#4a5070', 16, 14, 9); c.tron('#4a5070', 30, 12, 11); for (let i = 0; i < 5; i++) c.net('#a0e0ff', 1.8, [[10 + i * 7, 24], [7 + i * 7, 32]]); c.tron('#90d860', 24, 40, 7); c.cham('#101804', 21, 37, 1.4); c.cham('#101804', 28, 37, 1.4); },
  cocNhay: (c) => { c.tron('#5a8a30', 24, 26, 15); c.tron('#e8f8a0', 24, 32, 8); for (const a of [15, 33]) { c.tron('#90d860', a, 12, 6); c.cham('#101804', a, 12, 2.4); } c.net('#c8d0a0', 2.4, [[2, 44], [14, 40]]); c.net('#c8d0a0', 2.4, [[46, 44], [34, 40]]); },
  quatMeo: (c) => { c.da('#e8e0b0', [[14, 38], [4, 14], [16, 6], [30, 6], [36, 14]]); for (const a of [6, 16, 28, 35]) c.net('#8a5c34', 1.4, [[14, 38], [a, 10]]); for (let i = 0; i < 3; i++) c.net('#b8b0e8', 2.4, [[32 + i * 5, 20], [36 + i * 5, 29], [32 + i * 5, 38]]); },
  nemTien: (c) => { for (const [a, b, r] of [[12, 36, 8], [24, 22, 7], [37, 12, 6], [36, 34, 7], [12, 14, 5]]) { c.tron('#ffd040', a, b, r); c.da('#8a5c10', [[a - 2, b - 2], [a + 2, b - 2], [a + 2, b + 2], [a - 2, b + 2]]); } },
});

// ---------- cơ chế riêng ----------
const BAN = ['cua', 'ong', 'ho'];
function goiBan(P, m, sat, kieu, manh) {
  const px = m.x, py = m.y - m.h / 2, d = Math.sign(m.x - P.x) || 1;
  if (kieu === 'cua') { fx(0.4, (g, a) => { const q = 1 - a.t / a.dur; for (const s of [-1, 1]) { tron(g, '#c86838', px + s * (10 + q * 16), py, 7, 6); poly(g, '#ffa878', [[px + s * (10 + q * 16), py - 5], [px + s * (q * 12), py - 9], [px + s * (6 + q * 14), py]]); } }); danh(m, sat * manh); choang(m, 1); A.keu(260, 0.1, 'square', 0.08, 0.6); }
  else if (kieu === 'ong') { fx(1.2, (g, a) => { for (let i = 0; i < 7; i++) { const q = a.t * 9 + i * 0.9; g.fillStyle = '#ffe040'; g.fillRect(m.x + Math.cos(q) * 14, m.y - m.h / 2 + Math.sin(q * 1.6) * 9, 3, 2); } }); danh(m, sat * 0.5 * manh); if (m.hp > 0) IK.trangThai(m, 'doc', 4, sat * 0.25 * manh); A.keu(220, 0.3, 'sawtooth', 0.05, 1.05); }
  else { fx(0.35, (g, a) => { const q = a.t / a.dur, hx = px - d * 60 * (1 - q), hy = py - 24 * Math.sin(q * PI); tron(g, '#e08028', hx, hy, 17, 10); tron(g, '#e08028', hx + d * 15, hy - 5, 8); for (let i = -1; i < 2; i++) { g.fillStyle = '#281408'; g.fillRect(hx + i * 9, hy - 9, 2.4, 14); } tron(g, '#fff0c0', hx + d * 17, hy - 2, 3.4); }); danh(m, sat * 1.8 * manh, { kb: 220, dir: d }); IK.rungMan(3); A.keu(110, 0.25, 'sawtooth', 0.12, 0.6); }
}
const trungCu = IK.Player.trung;
let dangPhu = false;
const BAC_HON = { but: 0, no: 1, phuDong: 3, thuanThien: 3, thachSanh: 2, truongChi: 1, daTrach: 2, yetKieu: 1, baTrieu: 2, chuDao: 2, anTiem: 1, chuCuoi: 0, sonTinh: 3, tamCam: 2, langLieu: 0, auCo: 3, lacLong: 3, chuTeu: 1, cauCoc: 0, trangQuynh: 0 };
for (const h of IK.HON) h.bac = BAC_HON[h.id] ?? 1;
const dangH = IK.dangHon = (id) => IK.Save.honCua(id).dang || 1;
IK.Player.trung = (m, o) => {
  const P = G.P, h = P.hon.id, cap = (n) => IK.nangHon(h) >= n;
  if (!dangPhu) o = { ...o, sat: o.sat * IK.BAC[P.hon.bac].he };
  trungCu(m, o);
  if (dangPhu) return;
  dangPhu = true;
  if (h === 'chuTeu') {
    const px = m.x, py = m.y - m.h / 2, v = o.sat * 0.3 * (cap(2) ? 1.3 : 1) * cr(), r = cap(3) ? 34 : 18;
    for (let i = 0; i < (o.ket && cap(5) ? 2 : 1); i++) sau(0.55 + i * 0.25, () => { for (const q of IK.trongVung(px, py, r)) { danh(q, v, { khongKB: true }); if (cap(4)) IK.trangThai(q, 'cham', 1, 0.4); } fx(0.25, (g, a) => { g.globalAlpha = 0.75 * (1 - a.t / a.dur); tron(g, '#ff8a50', px, py - 8, 6); poly(g, '#ff8a50', [[px - 7, py + 10], [px, py - 3], [px + 7, py + 10]]); g.globalAlpha = 1; }); });
  } else if (h === 'cauCoc') {
    if (++P.tich.cauCoc >= (cap(2) ? 4 : 5)) {
      P.tich.cauCoc = 0;
      for (let i = 0; i < (cap(5) ? 2 : 1); i++) goiBan(P, m, o.sat * cr(), BAN[(P.banI = (P.banI || 0) + 1) % 3], cap(3) ? 1.35 : 1);
      if (cap(4)) IK.themMuc(4);
    }
  } else if (h === 'lacLong' && P.tich.lacLong >= 100) {
    P.tich.lacLong = 0;
    const d = P.dir, v = o.sat * 1.6 * cr();
    let px = P.x + d * 16; const py = P.y - 18, da = new Set();
    fx(0.8, (g, a) => { for (let i = 6; i >= 0; i--) tron(g, i % 2 ? '#40a0d8' : '#186080', px - d * i * 9, py + Math.sin(a.t * 22 - i) * 6, 10 - i); tron(g, '#90f0e0', px + d * 6, py - 4, 4); },
      { up(dt2, a) { px += d * 260 * dt2; for (const q of IK.trongVung(px, py, 18)) if (!da.has(q)) { da.add(q); danh(q, v, { dir: d, kb: 160 }); if (cap(4)) IK.trangThai(q, 'uot', 3); } if (!cap(3) && IK.dac(px + d * 8, py)) a.t = a.dur; } });
    if (cap(5)) IK.themMuc(6);
    A.keu(140, 0.3, 'sine', 0.16, 2);
  }
  dangPhu = false;
};
const trungMax = (P) => (IK.nangHon('auCo') >= 3 ? 4 : 3) + (dangH('auCo') === 3 ? 1 : 0);
const dauCu = IK.dau;
IK.dau = (o) => {
  const P = G.P;
  if (P && P.hon.id === 'auCo' && P.tich.auCo > 0 && P.hp > 0 && !G.xong && P.ne <= 0.05 && !(P.batTu > 0) && !(P.anNup > 0)) {
    P.tich.auCo--; P.batTu = 0.6;
    const v = satNen(30) * cr();
    for (const m of IK.trongVung(P.x, P.y - 16, 56)) { danh(m, v, { kb: 200 }); if (IK.nangHon('auCo') >= 4) choang(m, 1); }
    if (IK.nangHon('auCo') >= 5) IK.hoiMau(5, true);
    IK.vong(P.x, P.y - 16, '#fff0d8', 56, 5, 0.35); IK.hat('manh', P.x, P.y - 20, '#fff0d8', 14, 120, 0.5); A.keu(620, 0.2, 'triangle', 0.12, 0.6);
    return false;
  }
  return dauCu(o);
};
const tuLucCu = IK.tuLuc;
IK.tuLuc = (P, dt) => {
  tuLucCu(P, dt);
  const h = P.hon.id;
  if (h === 'auCo') {
    if (P.trungT === undefined) { P.tich.auCo = 3; P.trungT = 0; }
    if (P.tich.auCo < trungMax(P) && (P.trungT += dt) > (IK.nangHon('auCo') >= 2 ? 6 : 8) / cr()) { P.trungT = 0; P.tich.auCo++; A.keu(1180, 0.12, 'sine', 0.05, 1.3); }
    for (let i = 0; i < P.tich.auCo; i++) if (Math.random() < dt * 30) { const a = G.t * 2.4 + i * PI * 2 / P.tich.auCo; IK.hat('sao', P.x + Math.cos(a) * 20, P.y - 20 + Math.sin(a) * 9, '#fff0d8', 1, 4, 0.12); }
  } else if (h === 'lacLong' && P.dat && P.tich.lacLong < 100) {
    P.tich.lacLong = Math.min(100, P.tich.lacLong + Math.abs(P.vx) * dt * (IK.nangHon('lacLong') >= 2 ? 0.24 : 0.17) * cr());
    if (P.tich.lacLong >= 100) { IK.vong(P.x, P.y - 16, '#90f0e0', 30, 3, 0.3); A.keu(660, 0.15, 'sine', 0.08, 1.5); }
  } else if (h === 'trangQuynh') {
    const ne = P.ne > 0;
    if (ne && !P.neTruoc) {
      P.bayDs = (P.bayDs || []).filter((b) => b.t < b.dur);
      if (P.bayDs.length >= (IK.nangHon('trangQuynh') >= 3 ? 3 : 2)) P.bayDs[0].t = P.bayDs[0].dur;
      const px = P.x, py = san(P.x, P.y), v = satNen(34) * cr();
      let tre = 0.4;
      const b = IK.vfx({ dur: IK.nangHon('trangQuynh') >= 2 ? 14 : 8, ve(g) { poly(g, '#0b0816', [[px - 12, py], [px - 8, py - 6], [px + 8, py - 6], [px + 12, py]]); for (let i = -2; i <= 2; i++) poly(g, '#b8b0e8', [[px + i * 4 - 2, py - 3], [px + i * 4, py - 9], [px + i * 4 + 2, py - 3]]); },
        up(dt2, a) { if ((tre -= dt2) > 0 || !IK.trongVung(px, py - 8, 12).length) return; const r = IK.nangHon('trangQuynh') >= 4 ? 48 : 22; for (const m of IK.trongVung(px, py - 8, r)) { danh(m, v); choang(m, 1.3); } IK.noHieu(px, py - 8, r, '#b8b0e8', 'lua'); A.keu(300, 0.15, 'square', 0.1, 0.5); if (IK.nangHon('trangQuynh') >= 5) IK.themMuc(5); a.t = a.dur; } });
      if (b) P.bayDs.push(b);
    }
    P.neTruoc = ne;
  }
};

// ---------- 3 dạng ----------
IK.DANG_TEN = ['Thường', 'Linh Hóa', 'Huyền Thoại'];
IK.DANG_DK = [null, { cap: 3, gia: 250 }, { cap: 5, gia: 500 }];
const kiem = (px, py, a) => (g) => { g.save(); g.translate(px, py); g.rotate(a); poly(g, '#0b0816', [[-12, -3], [16, 0], [-12, 3]]); poly(g, '#ffe070', [[-10, -1.6], [13, 0], [-10, 1.6]]); g.restore(); };
const roiXuong = (tx, ty, t, ve, het) => fx(t, (g, a) => { const q = a.t / a.dur; ve(g, tx, ty - 180 * (1 - q * q), q); }, { het });
// Huyền Thoại: mỗi người một phép riêng, kèm theo mỗi lần tung chiêu. [tên, việc làm]
const HT = {
  but: ['Vạn Nét', (P, v) => { for (const m of quanh()) { m.net = 4; m.netT = 6; sau(0.7, () => { if (m.hp > 0) { danh(m, v); m.net = 0; IK.noHieu(m.x, m.y - m.h / 2, 24, '#8a84f0', 'lua'); } }); } }],
  no: ['Trời Mưa Tên Thần', (P, v) => { quanh().slice(0, 6).forEach((m, i) => roiXuong(m.x, m.y - m.h / 2, 0.3 + i * 0.08, (g, a, b) => { g.fillStyle = '#f0d890'; g.fillRect(a - 1, b - 22, 2.4, 22); poly(g, '#fff', [[a - 3, b], [a, b + 7], [a + 3, b]]); }, () => { if (m.hp > 0) danh(m, v); })); }],
  phuDong: ['Ngựa Sắt Phun Lửa', (P, v) => { const x0 = P.x, y0 = P.y, d = P.dir; for (let i = 0; i < 8; i++) sau(0.05 + i * 0.07, () => { const px = x0 + d * (30 + i * 28), py = san(px, y0); IK.noHieu(px, py - 10, 22, '#ff7a20', 'lua'); for (const m of IK.trongVung(px, py - 12, 22)) { danh(m, v * 0.5); if (m.hp > 0) { m.st_chay = 3; m.chayDps = v * 0.15; } } }); }],
  thuanThien: ['Ba Gươm Hộ Thể', (P, v) => { let t = 0, nhip = 0; fx(6, (g) => { for (let i = 0; i < 3; i++) { const a = t * 4 + i * PI * 2 / 3; kiem(G.P.x + Math.cos(a) * 34, G.P.y - 18 + Math.sin(a) * 22, a + PI / 2)(g); } }, { up(dt2) { t += dt2; nhip -= dt2; if (nhip > 0) return; nhip = 0.4; for (const m of IK.trongVung(G.P.x, G.P.y - 18, 40)) danh(m, v * 0.22, { khongKB: true }); xoaDan(G.P.x, G.P.y - 18, 36); } }); }],
  thachSanh: ['Đàn Thần Lui Giặc', (P) => { for (const m of quanh()) choang(m, 2.5); for (let i = 0; i < 3; i++) sau(0.01 + i * 0.25, () => { IK.vong(G.P.x, G.P.y - 16, '#ffd8a0', 90 + i * 60, 3, 0.6); A.keu(294 + i * 98, 0.5, 'triangle', 0.1, 1); }); }],
  truongChi: ['Sáo Sầu Thiên Cổ', (P, v) => { let nhip = 0; fx(4, (g, a) => { g.fillStyle = '#c8eaf8'; for (let i = 0; i < 9; i++) { const q = (a.t * 0.8 + i / 9) % 1, px = G.P.x + Math.cos(i * 2.3 + a.t) * q * 150, py = G.P.y - 20 + Math.sin(i * 1.7 + a.t) * q * 70; g.fillRect(px, py - 7, 1.4, 8); tron(g, '#c8eaf8', px - 2, py + 1, 2.6, 2); } }, { up(dt2) { nhip -= dt2; if (nhip > 0) return; nhip = 0.6; for (const m of quanh(150)) { IK.trangThai(m, 'cham', 0.8, 0.65); danh(m, v * 0.14, { khongKB: true }); } xoaDan(G.P.x, G.P.y - 20, 130); } }); }],
  daTrach: ['Nón Gậy Tiên', (P) => { P.batTu = Math.max(P.batTu || 0, 2.5); P.manDem = 3; fx(2.5, (g) => { const px = G.P.x, py = G.P.y - 46; poly(g, '#0b0816', [[px - 26, py + 4], [px, py - 14], [px + 26, py + 4]]); poly(g, '#e8d890', [[px - 23, py + 3], [px, py - 12], [px + 23, py + 3]]); g.strokeStyle = 'rgba(200,220,255,.6)'; g.lineWidth = 1.4; g.beginPath(); g.arc(px, G.P.y - 18, 30, PI, PI * 2); g.stroke(); }); }],
  yetKieu: ['Long Cung Dâng Nước', (P, v) => { const y0 = P.y; let nhip = 0; fx(3, (g, a) => { const q = Math.min(1, a.t * 3, (3 - a.t) * 3); g.fillStyle = 'rgba(47,181,196,.28)'; g.fillRect(G.cam, y0 - 34 * q, G.V, 40); g.fillStyle = '#c8f8ff'; for (let i = 0; i < 20; i++) tron(g, '#c8f8ff', G.cam + (i * 53 + a.t * 30) % G.V, y0 - ((a.t * 30 + i * 11) % 34) * q, 1.4); }, { up(dt2) { nhip -= dt2; if (nhip > 0) return; nhip = 0.5; for (const m of quanh(200)) if (m.y > y0 - 34) { IK.trangThai(m, 'uot', 2); danh(m, v * 0.18, { khongKB: true }); } } }); }],
  baTrieu: ['Voi Chín Ngà', (P, v) => { const d = P.dir, y0 = P.y, da = new Set(); let px = P.x - d * 60; fx(1.3, (g, a) => { const n = Math.abs(Math.sin(a.t * 14)) * 4, py = y0 - n; tron(g, '#0b0816', px, py - 30, 34, 24); tron(g, '#8a8498', px, py - 30, 32, 22); tron(g, '#8a8498', px + d * 30, py - 40, 15); for (const o of [-20, -4, 12]) { g.fillStyle = '#6a6478'; g.fillRect(px + o, py - 14, 10, 14); } for (let i = 0; i < 3; i++) poly(g, '#fff8e0', [[px + d * 36, py - 34 + i * 5], [px + d * (58 - i * 5), py - 30 + i * 8], [px + d * 36, py - 30 + i * 5]]); g.fillStyle = '#d94f4f'; g.fillRect(px - 16, py - 58, 30, 10); }, { up(dt2) { px += d * 280 * dt2; for (const m of IK.trongVung(px + d * 30, y0 - 24, 34)) if (!da.has(m)) { da.add(m); danh(m, v * 1.2, { kb: 300, dir: d }); if (!m.boss) m.vy = -240; IK.rungMan(3); } } }); }],
  chuDao: ['Nón Phép Che Trời', (P, v) => { const px = P.x, py = P.y; let nhip = 0; fx(5, (g, a) => { g.globalAlpha = Math.min(1, (5 - a.t) * 2); g.fillStyle = 'rgba(63,191,143,.18)'; g.beginPath(); g.arc(px, py, 58, PI, PI * 2); g.fill(); g.strokeStyle = '#c8ffe8'; g.lineWidth = 2; g.beginPath(); g.arc(px, py, 58, PI, PI * 2); g.stroke(); for (let i = 1; i < 5; i++) { g.beginPath(); g.moveTo(px, py - 58); g.lineTo(px - 58 + i * 23, py); g.lineWidth = 0.6; g.stroke(); } g.globalAlpha = 1; }, { up(dt2) { nhip -= dt2; xoaDan(px, py - 26, 54); if (nhip > 0) return; nhip = 0.5; for (const m of IK.trongVung(px, py - 24, 58)) danh(m, v * 0.2, { kb: 200, dir: Math.sign(m.x - px) || 1 }); } }); }],
  anTiem: ['Dưa Thần Giáng', (P, v) => { const tx = P.x + P.dir * 70, ty = san(tx, P.y); roiXuong(tx, ty - 20, 0.7, (g, a, b) => { tron(g, '#0b0816', a, b, 30, 25); tron(g, '#2c6a30', a, b, 28, 23); for (const o of [-14, 0, 14]) tron(g, '#4a9a44', a + o, b, 4, 21 - Math.abs(o) * 0.3); }, () => { vung(tx, ty - 18, 56, v * 2.2); IK.hat('manh', tx, ty - 16, '#ff5a60', 30, 180, 0.7); IK.rungMan(8); IK.hoiMau(12, true); }); }],
  chuCuoi: ['Cây Đa Hồi Xuân', () => { let nhip = 0; const px = G.P.x, py = G.P.y; fx(6, (g, a) => { const q = Math.min(1, a.t * 2.5, (6 - a.t) * 2); g.globalAlpha = 0.85 * q; g.fillStyle = '#6a4a30'; g.fillRect(px - 5, py - 54 * q, 10, 54 * q); for (const [o, b, r] of [[-22, -54, 17], [2, -66, 22], [24, -52, 16]]) tron(g, '#4a9a44', px + o, py + b * q, r * q, r * 0.75 * q); g.globalAlpha = 1; }, { up(dt2) { nhip -= dt2; if (nhip > 0) return; nhip = 1; if (Math.abs(G.P.x - px) < 50) { IK.hoiMau(4, true); IK.hat('la', G.P.x, G.P.y - 30, '#c8f090', 6, 30, 0.6); } } }); }],
  sonTinh: ['Núi Chồng Núi', (P, v) => { const x0 = P.x, y0 = P.y; for (const d of [-1, 1]) for (let i = 1; i <= 3; i++) sau(i * 0.14, () => { const px = x0 + d * i * 34, py = san(px, y0), h = 20 + i * 14; fx(1.1, (g, a) => { const q = Math.min(1, a.t * 8, (1.1 - a.t) * 4); poly(g, '#3c6a4a', [[px - 18, py], [px - 4, py - h * q], [px + 8, py - h * 0.6 * q], [px + 18, py]]); poly(g, '#e8f4e8', [[px - 8, py - h * 0.7 * q], [px - 4, py - h * q], [px + 1, py - h * 0.75 * q]]); }); vung(px, py - h / 2, 24, v * 0.8); IK.rungMan(i + 1); }); }],
  tamCam: ['Phượng Hoàng Cung', (P, v) => { for (let i = 0; i < 10; i++) sau(0.2 + i * 0.22, () => { const ds = quanh(); if (!ds.length) return; const m = IK.chon(ds), px = m.x, py = m.y - m.h / 2, d = i % 2 ? 1 : -1; fx(0.25, (g, a) => { const q = 1 - a.t / a.dur, hx = px - d * 70 * q, hy = py - 60 * q; poly(g, '#ff5a80', [[hx - d * 6, hy], [hx - d * 22, hy - 12], [hx - d * 18, hy + 8]]); tron(g, '#ffd040', hx, hy, 8, 5); tron(g, '#fff0a0', hx + d * 6, hy - 3, 3.4); }); danh(m, v * 0.45); }); }],
  langLieu: ['Mâm Cỗ Tiên Vương', (P) => { P.khien = Math.max(P.khien || 0, 60); P.khienT = 8; P.khienMau = '#ffe890'; IK.themMuc(30); fx(1.2, (g, a) => { const q = Math.min(1, a.t * 4), px = G.P.x, py = G.P.y - 62 - a.t * 10; g.globalAlpha = Math.min(1, (1.2 - a.t) * 3); tron(g, '#c0342c', px, py + 8, 28 * q, 6 * q); tron(g, '#f4f0e4', px - 10, py + 2, 9 * q, 7 * q); g.fillStyle = '#3c7a34'; g.fillRect(px + 3, py - 8 * q, 15 * q, 14 * q); g.globalAlpha = 1; }); }],
  auCo: ['Trăm Trứng Trăm Con', (P, v) => { P.tich.auCo = trungMax(P); for (const m of quanh(180)) sau(0.15 + Math.random() * 0.4, () => { if (m.hp > 0) { danh(m, v * 0.7); IK.hat('manh', m.x, m.y - m.h / 2, '#fff0d8', 10, 90, 0.4); } }); IK.hoiMau(8, true); }],
  lacLong: ['Long Thần Xuất Thủy', (P, v) => { const d = P.dir, py = P.y - 60, da = new Set(); let px = d > 0 ? G.cam - 40 : G.cam + G.V + 40; fx(1.6, (g, a) => {
    // thân rồng liền nét: vây lưng, bụng vàng, vảy; đầu có hàm, sừng, râu
    const than = Array.from({ length: 34 }, (_, i) => [px - d * i * 6.5, py + Math.sin(a.t * 9 - i * 0.27) * 34, Math.max(2.5, 13 - i * 0.33)]);
    for (let i = 33; i >= 0; i--) { const [x, y, r] = than[i]; if (i % 3 === 1) poly(g, '#e0c850', [[x - 5, y - r + 2], [x - d * 5, y - r - 8], [x + 5, y - r + 2]]); tron(g, '#0b0816', x, y, r + 1.6); }
    for (let i = 33; i >= 0; i--) { const [x, y, r] = than[i]; tron(g, '#186080', x, y, r); tron(g, '#40a0d8', x, y - r * 0.25, r * 0.7); tron(g, '#e8f8c0', x, y + r * 0.55, r * 0.4); if (i % 2 === 0) tron(g, '#90f0e0', x, y - r * 0.2, 1.8); }
    for (const i of [8, 22]) { const [x, y, r] = than[i]; poly(g, '#186080', [[x, y + r - 2], [x - d * 9, y + r + 10], [x - d * 3, y + r + 9], [x + d * 1, y + r + 13], [x + d * 6, y + r - 2]]); }
    const hy = than[0][1], X = (n) => px + d * n;
    poly(g, '#0b0816', [[X(-10), hy - 14], [X(12), hy - 13], [X(34), hy - 5], [X(33), hy + 1], [X(12), hy + 1], [X(28), hy + 9], [X(24), hy + 14], [X(-8), hy + 13]]);
    poly(g, '#40a0d8', [[X(-8), hy - 12], [X(11), hy - 11], [X(31), hy - 4], [X(30), hy - 1], [X(6), hy + 1], [X(-6), hy + 2]]);
    poly(g, '#186080', [[X(-6), hy + 3], [X(8), hy + 3], [X(25), hy + 10], [X(22), hy + 12], [X(-6), hy + 11]]);
    for (const n of [14, 20, 26]) poly(g, '#ffffff', [[X(n), hy], [X(n + 2), hy + 5], [X(n + 4), hy]]);
    for (const n of [0, 8]) poly(g, '#f0e8c0', [[X(n), hy - 11], [X(n - 20), hy - 30], [X(n - 12), hy - 22], [X(n - 14), hy - 33], [X(n - 6), hy - 20], [X(n + 5), hy - 11]]);
    tron(g, '#ffd040', X(8), hy - 6, 4); tron(g, '#201008', X(9), hy - 6, 1.8);
    g.strokeStyle = '#e0c850'; g.lineWidth = 1.6; for (const s of [-1, 1]) { g.beginPath(); g.moveTo(X(30), hy - 3); g.quadraticCurveTo(X(46), hy - 3 + s * 16, X(22), hy + s * 24 + Math.sin(a.t * 14) * 4); g.stroke(); }
  }, { up(dt2, a) { px += d * 340 * dt2; const hy = py + Math.sin(a.t * 9) * 34; for (const m of G.mobs) if (m.hp > 0 && !da.has(m) && Math.abs(m.x - px) < 30 && Math.abs(m.y - m.h / 2 - hy) < 90) { da.add(m); danh(m, v * 1.3, { dir: d, kb: 180 }); IK.trangThai(m, 'uot', 3); } xoaDan(px, hy, 40); } }); IK.rungMan(6); }],
  chuTeu: ['Thủy Đình Mở Hội', (P, v) => { for (let n = 0; n < 3; n++) sau(0.35 + n * 0.45, () => { for (const m of quanh(240)) { const px = m.x, py = m.y - m.h - 6; fx(0.3, (g, a) => { const y = py + a.t * 40; poly(g, '#c84830', [[px - 8, y - 16], [px + 8, y - 16], [px, y]]); tron(g, '#f4c098', px, y - 20, 6); }); danh(m, v * 0.4, { khongKB: true }); } A.keu(150 + n * 30, 0.12, 'sine', 0.2, 0.5); }); }],
  cauCoc: ['Trời Phải Nghe', (P, v) => { quanh().forEach((m, i) => sau(0.1 + i * 0.09, () => { if (m.hp <= 0) return; IK.setDanhXuong(m.x, m.y - 4, '#e8f8a0'); A.phat('set'); danh(m, v); choang(m, 0.8); })); }],
  trangQuynh: ['Trạng Nguyên Đại Mẹo', (P, v) => { for (const m of quanh(200)) { if (!m.boss) { m.vy = -330; choang(m, 1.6); } const px = m.x; sau(0.75, () => { if (m.hp > 0) { danh(m, v * 0.9); IK.noHieu(px, m.y - 8, 26, '#b8b0e8', 'lua'); } }); fx(0.75, (g) => { poly(g, '#b8b0e8', [[px - 14, m.A?.san ?? P.y], [px, (m.A?.san ?? P.y) - 8], [px + 14, m.A?.san ?? P.y]]); }); } }],
};
IK.HUYEN_THOAI = HT;
IK.heChieu = (P) => IK.BAC[P.hon.bac].he * [1, 1.2, 1.45][dangH(P.hon.id) - 1] * (1 + IK.buffV('chieuNang') / 100);
const chieuCu = IK.Player.chieu;
IK.Player.chieu = (i) => {
  const ok = chieuCu(i);
  if (!ok) return ok;
  const P = G.P, h = P.hon.id, f = dangH(h);
  // (hệ số sức chiêu theo bậc và dạng nằm ở IK.heChieu, để áp dụng ngay khi chiêu bắt đầu)
  P.hoi[h][i] *= [1, 0.85, 0.7][f - 1];
  if (f === 3) {
    const [ten, lam] = HT[h];
    IK.chu(P.x, P.y - 60, ten, '#ffd860', 13);
    IK.vong(P.x, P.y - 16, '#ffd860', 46, 4, 0.4);
    lam(P, satNen(38) * IK.BAC[P.hon.bac].he);
  }
  return ok;
};

// ---------- ngoại hình theo dạng ----------
// Linh Hóa: áo đổi sắc + một món riêng. Huyền Thoại: áo lộng lẫy + món lớn hơn. Mỗi người một kiểu.
const PI2 = PI * 2;
const ORN = {
  but: (B, x, y, t, f) => { for (let i = 0; i < f + (f > 2 ? 1 : 0); i++) { const a = t * 2 + i * PI2 / (f + 1); B.elip(x + Math.cos(a) * 20, y - 2 + Math.sin(a) * 12, 3.2, 3.2, '#1c1040').elip(x + Math.cos(a) * 20 - 1, y - 3 + Math.sin(a) * 12, 1.2, 1.2, '#b8b0ff'); } if (f > 2) B.xuong(x - 10, y + 14, x - 24, y - 26, 3, 3, '#e0b24c').da([[x - 28, y - 24], [x - 30, y - 42], [x - 18, y - 30]], '#1c1040'); },
  no: (B, x, y, t, f) => { B.elip(x - 9, y + 4, 9 + f, 11 + f, '#8a7030').elip(x - 9, y + 4, 5, 7, '#c8a848'); if (f > 2) for (let i = -2; i <= 2; i++) B.xuong(x - 9, y - 2, x - 9 + i * 10, y - 28 + Math.abs(i) * 5, 1, 1, '#f0d890').da([[x - 11 + i * 10, y - 26 + Math.abs(i) * 5], [x - 9 + i * 10, y - 33 + Math.abs(i) * 5], [x - 7 + i * 10, y - 26 + Math.abs(i) * 5]], '#fff'); },
  phuDong: (B, x, y, t, f) => { for (let i = 0; i < 3 + f; i++) { const a = x - 8 - i * 3, h = 8 + f * 4 + Math.sin(t * 14 + i * 2) * 4; B.da([[a - 3, y + 14 - i * 4], [a - 8 - (f > 2 ? 6 : 0), y + 14 - i * 4 - h], [a + 3, y + 10 - i * 4]], i % 2 ? '#ffd040' : '#ff6a20'); } if (f > 2) B.da([[x - 4, y - 14], [x + 2, y - 30], [x + 8, y - 14]], '#ff6a20').elip(x + 2, y - 15, 5, 2.4, '#b8b0c0'); },
  thuanThien: (B, x, y, t, f) => { for (let i = 0; i < (f > 2 ? 5 : 2); i++) { const a = -2.7 + i * (f > 2 ? 0.55 : 1.6); B.xuong(x - 6 + Math.cos(a) * 14, y + 2 + Math.sin(a) * 14, x - 6 + Math.cos(a) * 28, y + 2 + Math.sin(a) * 28, 2.2, 0.6, '#ffe070'); } if (f > 2) B.elip(x + 2, y - 24, 8, 2.4, '#ffd040'); },
  thachSanh: (B, x, y, t, f) => { B.elip(x - 14, y + 6, 8 + f, 6 + f, '#8a5a30').xuong(x - 12, y + 2, x + 2, y - 18, 2, 1.6, '#c89058'); if (f > 2) { B.elip(x - 14, y + 6, 4, 4, '#ffd860'); for (let i = 0; i < 4; i++) { const q = (t * 0.7 + i / 4) % 1; B.elip(x - 14 - q * 16, y - q * 30, 2, 1.6, '#ffe8b0').xuong(x - 12.6 - q * 16, y - q * 30, x - 12.6 - q * 16, y - 6 - q * 30, 0.6, 0.6, '#ffe8b0'); } } },
  truongChi: (B, x, y, t, f) => { let px = x - 6, py = y; for (let i = 1; i <= 4 + f * 2; i++) { const nx = x - 6 - i * 4, ny = y + Math.sin(t * 4 - i * 0.7) * (3 + f); B.xuong(px, py, nx, ny, 2.6, 2.4, i % 2 ? '#c8eaf8' : '#8fb8c9'); px = nx; py = ny; } if (f > 2) B.elip(x - 10, y - 24, 9, 9, '#e8f8ff').elip(x - 7, y - 26, 7, 7, '#5a8098'); },
  daTrach: (B, x, y, t, f) => { B.da([[x - 2, y - 2], [x - 16 - f * 5, y + 22 + Math.sin(t * 6) * 2], [x - 8 - f * 3, y + 16], [x - 6, y + 24], [x + 2, y + 6]], '#1c2850'); for (let i = 0; i < f * 2; i++) B.elip(x - 6 - (i * 7) % 24, y + 20 - (i * 11) % 26, 1.2, 1.2, '#e8f0ff'); if (f > 2) B.da([[x - 14, y - 16], [x + 1, y - 34], [x + 16, y - 16]], '#e8d890').xuong(x - 14, y - 16, x + 16, y - 16, 1.4, 1.4, '#b89848'); },
  yetKieu: (B, x, y, t, f) => { for (let i = 0; i < f; i++) B.da([[x - 6, y + i * 9 - 6], [x - 20 - f * 3, y + i * 9 - 14 + Math.sin(t * 5 + i) * 3], [x - 14, y + i * 9 + 2]], '#80e8f0'); if (f > 2) B.xuong(x - 8, y + 16, x - 20, y - 28, 1.8, 1.8, '#c8d8e0').xuong(x - 26, y - 24, x - 16, y - 30, 1.4, 1.4, '#ffd860').xuong(x - 26, y - 24, x - 30, y - 34, 1.4, 0.6, '#ffd860').xuong(x - 20, y - 28, x - 23, y - 40, 1.4, 0.6, '#ffd860').xuong(x - 16, y - 30, x - 16, y - 38, 1.4, 0.6, '#ffd860'); },
  baTrieu: (B, x, y, t, f) => { const q = Math.sin(t * 7) * 3; B.da([[x - 2, y - 2], [x - 22 - f * 5, y - 2 + q], [x - 18 - f * 4, y + 10 + q], [x - 26 - f * 5, y + 20 - q], [x - 2, y + 10]], f > 2 ? '#ff6a40' : '#d94f4f'); if (f > 2) for (const d of [-1, 1]) B.xuong(x + 2 + d * 6, y - 20, x + 2 + d * 15, y - 32, 2.6, 0.6, '#fff8e0'); },
  chuDao: (B, x, y, t, f) => { for (let i = 0; i < f * 2; i++) { const a = -t * 1.4 + i * PI2 / (f * 2), px = x - 4 + Math.cos(a) * 24, py = y + Math.sin(a) * 20; B.da([[px - 3, py - 5], [px + 3, py - 5], [px + 3, py + 5], [px - 3, py + 5]], '#f4ecc0').xuong(px, py - 3, px, py + 3, 1, 1, '#c0342c'); } if (f > 2) B.elip(x + 2, y - 26, 13, 3.4, '#3fbf8f').da([[x - 7, y - 26], [x + 2, y - 36], [x + 11, y - 26]], '#c8ffe8'); },
  anTiem: (B, x, y, t, f) => { for (let i = 0; i < 2 + f; i++) { const a = -2.9 + i * 0.5, px = x - 8 + Math.cos(a) * (18 + f * 3), py = y + 4 + Math.sin(a) * (18 + f * 3); B.xuong(x - 8, y + 4, px, py, 1.2, 0.8, '#3c7a34').elip(px, py, 4, 3, i % 2 ? '#4a9a44' : '#6ac058'); if (f > 2) B.elip(px + 3, py + 3, 3, 3, '#e8485a'); } },
  chuCuoi: (B, x, y, t, f) => { B.elip(x - 14, y - 4, 9 + f * 2, 9 + f * 2, '#fff4b0').elip(x - 10, y - 7, 8 + f, 8 + f, '#c8b868'); if (f > 2) { B.xuong(x - 14, y + 8, x - 17, y - 20, 2.6, 1.4, '#8a6438'); for (const [a, b] of [[-24, -20], [-16, -28], [-8, -21], [-28, -10]]) B.elip(x + a, y + b, 5, 4, '#5aa848'); } },
  sonTinh: (B, x, y, t, f) => { for (let i = 0; i < f; i++) { const a = x - 10 - i * 7, h = 22 - i * 4 + (f > 2 ? 10 : 0); B.da([[a - 9, y + 16], [a, y + 16 - h], [a + 9, y + 16]], i % 2 ? '#4a7a54' : '#6a9a70').da([[a - 3, y + 22 - h], [a, y + 16 - h], [a + 3, y + 22 - h]], '#f0fcf0'); } if (f > 2) B.elip(x + 2, y - 26, 3.4, 3.4, '#ffd860').xuong(x - 8, y - 24, x + 12, y - 28, 1, 1, '#c8e8ff'); },
  tamCam: (B, x, y, t, f) => { const q = Math.sin(t * 5) * 4; for (let i = 0; i < f + (f > 2 ? 2 : 0); i++) B.xuong(x - 6, y + 4, x - 24 - f * 3, y - 14 + i * 8 + q, 3, 0.8, ['#ff5a80', '#ffd040', '#60c8a0'][i % 3]).elip(x - 24 - f * 3, y - 14 + i * 8 + q, 2.2, 2.2, '#fff0c0'); if (f > 2) B.da([[x - 5, y - 20], [x - 3, y - 30], [x + 2, y - 23], [x + 5, y - 33], [x + 8, y - 22]], '#ffd040'); },
  langLieu: (B, x, y, t, f) => { B.da([[x - 26 - f, y - 2], [x - 8, y - 2], [x - 8, y + 16], [x - 26 - f, y + 16]], '#3c7a34').xuong(x - 17, y - 2, x - 17, y + 16, 1.4, 1.4, '#e8d890').xuong(x - 26, y + 7, x - 8, y + 7, 1.4, 1.4, '#e8d890'); if (f > 2) { B.elip(x - 17, y - 8, 11, 6, '#f4f0e4'); for (let i = 0; i < 3; i++) { const q = (t + i / 3) % 1; B.elip(x - 22 + i * 6, y - 16 - q * 16, 2 * (1 - q) + 0.6, 2 * (1 - q) + 0.6, '#f0f0f0'); } } },
  auCo: (B, x, y, t, f) => { const v = Math.sin(t * 4) * 3; for (let i = 0; i < f + 1; i++) B.da([[x - 5, y + 2], [x - 18 - f * 6 + i * 3, y - 18 + i * 9 + v], [x - 14 - f * 3, y - 6 + i * 10 + v * 0.5], [x - 4, y + 10]], i % 2 ? '#ffd0a0' : '#fff8f0'); if (f > 2) B.elip(x + 2, y - 24, 10, 2.6, '#ff9a70').elip(x + 2, y - 27, 3, 4, '#fff0d8'); },
  lacLong: (B, x, y, t, f) => { let px = x - 6, py = y + 14; for (let i = 1; i <= 3 + f * 2; i++) { const a = 1.8 + i * 0.42, nx = x - 10 + Math.cos(a) * (16 + f * 4), ny = y - 2 + Math.sin(a) * (18 + f * 4) + Math.sin(t * 5 - i) * 1.6; B.xuong(px, py, nx, ny, 7 - i * 0.6, 6.4 - i * 0.6, i % 2 ? '#40a0d8' : '#186080'); px = nx; py = ny; } if (f > 2) B.elip(px, py, 6, 5, '#40a0d8').xuong(px, py - 3, px - 4, py - 12, 1.4, 0.6, '#f0e8c0').xuong(px + 3, py - 3, px + 6, py - 11, 1.4, 0.6, '#f0e8c0').diem(px + 1, py - 2, '#ffd040', 2, 2); },
  chuTeu: (B, x, y, t, f) => { for (let i = 0; i < f - 1; i++) { const a = x - 18 - i * 4, b = y - 10 + i * 18 + Math.sin(t * 6 + i * 2) * 3; B.xuong(a, y - 34, a, b - 7, 0.5, 0.5, '#ffe070').elip(a, b - 4, 4.4, 4.4, '#f4c098').da([[a - 5, b + 9], [a, b - 1], [a + 5, b + 9]], i ? '#3a8a50' : '#c84830'); } if (f > 2) B.xuong(x - 30, y - 34, x - 4, y - 36, 1.8, 1.8, '#8a5c34').da([[x - 4, y - 20], [x + 2, y - 32], [x + 9, y - 20]], '#ffe070'); else B.xuong(x - 24, y - 34, x - 10, y - 34, 1.4, 1.4, '#8a5c34'); },
  cauCoc: (B, x, y, t, f) => { B.elip(x - 15, y + 8, 9 + f, 7 + f, '#78b048').elip(x - 18, y + 1, 3.4, 3.4, '#90d860').diem(x - 19, y, '#101804', 2, 2); if (f > 2) { for (let i = 0; i < 3; i++) { const a = t * 3 + i * PI2 / 3; B.elip(x - 2 + Math.cos(a) * 24, y - 6 + Math.sin(a) * 14, 3, 2.4, ['#c86838', '#ffe040', '#e08028'][i]); } B.da([[x - 7, y - 20], [x - 5, y - 29], [x, y - 23], [x + 3, y - 31], [x + 6, y - 23], [x + 10, y - 29], [x + 11, y - 20]], '#ffd860'); } },
  trangQuynh: (B, x, y, t, f) => { for (let i = 0; i < 2 + f * 2; i++) { const a = -3 + i * 0.32; B.xuong(x - 8, y + 6, x - 8 + Math.cos(a) * (18 + f * 3), y + 6 + Math.sin(a) * (18 + f * 3), 2.6, 3.4, i % 2 ? '#e8e0b0' : '#b8b0e8'); } if (f > 2) B.xuong(x - 9, y - 22, x + 13, y - 23, 2, 2, '#1c1a30').da([[x - 3, y - 23], [x - 1, y - 31], [x + 6, y - 31], [x + 8, y - 23]], '#3a3468').elip(x - 12, y - 20, 3, 4, '#e8e0b0').elip(x + 16, y - 21, 3, 4, '#e8e0b0'); },
};
for (const h of IK.HON) {
  const cu = IK.VE_DAU_AN[h.id];
  IK.VE_DAU_AN[h.id] = (B, hx, hy, vx, vy, t, bay) => { const f = dangH(h.id); if (f > 1) ORN[h.id](B, vx, vy, t, f); cu?.(B, hx, hy, vx, vy, t, bay); };
}
const nguoiCu = IK.Hero.nguoi;
const nho = {};
IK.Hero.nguoi = (s) => {
  const h = s.hon, f = dangH(h.id);
  if (f < 2) return nguoiCu(s);
  const skin = (nho[h.id + f] ||= { ...h.skin, ao: IK.pha(h.skin.ao, h.mau, f > 2 ? 0.5 : 0.28), ao2: IK.pha(h.skin.ao2, h.mau, f > 2 ? 0.35 : 0.15), vien: f > 2 ? '#ffd860' : IK.pha(h.skin.vien, '#ffffff', 0.4), khan: f > 2 ? '#ffd860' : h.skin.khan, to: (h.skin.to || 1) * (f > 2 ? 1.06 : 1) });
  s.hon = { ...h, skin };
  const B = nguoiCu(s);
  s.hon = h;
  return B;
};
})();
