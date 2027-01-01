// 24 tuyệt chiêu (mỗi chiêu một hình riêng), hạt của An Tiêm, bóng tự chém, và cách vẽ mọi loại đạn.
(() => {
'use strict';
const IK = window.IK;
const G = IK.G;
const { kep } = IK;
const toi = (s, truoc, moc) => truoc < moc && s.t >= moc; // vừa đi qua mốc thời gian
const san = (x, y) => IK.sanDuoi(x, y - 3) ?? y;
const sat = (s, v) => v * s.k;
const danh = (m, v, o = {}) => IK.danh(m, { sat: v, src: 'chieu', xuyen: true, ...o });
const vung = (x, y, r, v, o = {}) => IK.noVung(x, y, r, { sat: v, src: 'chieu', xuyen: true, ...o });
const sang = (g) => { g.globalCompositeOperation = 'lighter'; };
const het = (g) => { g.globalCompositeOperation = 'source-over'; g.globalAlpha = 1; };
const fx = (dur, ve, up) => IK.vfx({ dur, ve, up });

// ---------- bóng tự chém (Tàn Ảnh, và chí mạng cấp 5 của Dạ Trạch) ----------
function bong(x, y, dir, soLan, v, song) {
  let lan = 0, t = 0;
  const hinh = G.P.hinhCuoi;
  IK.vfx({
    dur: song, up(dt, a) {
      t += dt;
      const m = IK.gan(x, y - 16, 90);
      if (m) a.dir = Math.sign(m.x - x) || dir;
      if (t >= 0.2 && lan < soLan && a.t >= lan * (song / soLan)) { lan++; a.chem = 0.18; for (const q of IK.trongVung(x + a.dir * 24, y - 16, 36)) danh(q, v, { dir: a.dir, khongKhung: true }); IK.Am.phat('vung'); }
      a.chem -= dt;
    }, ve(g, a) {
      g.globalAlpha = 0.55 * Math.min(1, (song - a.t) * 3);
      if (hinh) { g.filter = 'brightness(0.5) sepia(1) hue-rotate(180deg) saturate(4)'; IK.dan(g, hinh, x, y, a.dir || dir); g.filter = 'none'; }
      g.globalAlpha = 1;
      g.fillStyle = '#c8e0ff'; g.fillRect(x + (a.dir || dir) * 2, y - 27, 1.5, 1.5);
      if (a.chem > 0) { sang(g); g.strokeStyle = '#7aa8ff'; g.lineWidth = 4 * a.chem / 0.18; g.beginPath(); g.arc(x, y - 16, 28, (a.dir || dir) > 0 ? -1.2 : Math.PI - 1.2, (a.dir || dir) > 0 ? 1.1 : Math.PI + 1.1); g.stroke(); het(g); }
    },
  });
}
IK.bongChem = (m, v) => bong(m.x - G.P.dir * 20, m.y, G.P.dir, 1, v, 0.5);

// ---------- hạt dưa của An Tiêm ----------
IK.gieoHat = (x, y, o = {}) => {
  const c = IK.nangHon('anTiem'), k = IK.satCo() * (1 + IK.buffV('netSau') / 100);
  const h = { x, y: san(x, y), t: o.t ?? 1.5, r: c >= 3 ? 40 : 28, v: o.v ?? 18 * k, lan: o.lan || 0 };
  IK.vfx({
    dur: h.t, hatDua: h, ve(g, a) {
      const k2 = a.t / a.dur;
      g.fillStyle = '#0b0816'; g.beginPath(); g.ellipse(h.x, h.y - 2.5, 3.5 + k2, 3 + k2, 0, 0, 7); g.fill();
      g.fillStyle = '#2a3a1c'; g.beginPath(); g.ellipse(h.x, h.y - 2.5, 2.5 + k2, 2 + k2, 0, 0, 7); g.fill();
      g.strokeStyle = '#7fbf4a'; g.lineWidth = 1; g.beginPath(); g.moveTo(h.x, h.y - 4); g.quadraticCurveTo(h.x - 2, h.y - 6 - k2 * 6, h.x + 2, h.y - 7 - k2 * 8); g.stroke();
      if (k2 > 0.6) IK.quang(g, h.x, h.y - 3, 12, '232,96,122', (k2 - 0.6) * 2 * (0.6 + 0.4 * Math.sin(a.t * 30)));
    },
    het() {
      if (h.daNo) return;
      h.daNo = true;
      IK.noHieu(h.x, h.y - 6, h.r, '#e8607a', 'lua');
      IK.hat('manh', h.x, h.y - 4, '#3a7a3c', 6, 100, 0.6); IK.hat('giot', h.x, h.y - 6, '#e8607a', 10, 110, 0.6);
      for (const q of vung(h.x, h.y - 10, h.r, h.v, { khongKhung: true })) if (c >= 4) IK.trangThai(q, 'cham', 2, 0.5);
      if (c >= 5 && h.lan < 3) for (const a of G.vfx) if (a.hatDua && !a.hatDua.daNo && Math.abs(a.hatDua.x - h.x) < 90) { a.hatDua.lan = h.lan + 1; a.dur = Math.min(a.dur, a.t + 0.15); }
      IK.suKien('hatNo');
    },
  });
};

const S = IK.SKILL = {};
const chieu = (id, ten, dang, dur, o) => (S[id] = { ten, dang, dur, khoa: true, ...o });

// ===== Bút Thần =====
chieu('longXa', 'Long Xà Bút', 'luot', 0.3, {
  bat(P, s) { s.trung = new Set(); s.vet = []; P.batTu = 0.34; IK.Am.phat('vungNang'); },
  buoc(P, s) {
    P.vx = P.dir * 265; P.vy = 0;
    s.vet.push([P.x, P.y - 16]);
    for (const m of IK.trongVung(P.x, P.y - 16, 22)) if (!s.trung.has(m)) { s.trung.add(m); danh(m, sat(s, 30), { dir: P.dir }); m.net = Math.min(P.diemToiDa || 3, (m.net || 0) + 1); m.netT = 6; }
  },
  xong(P, s) {
    P.vx = P.dir * 60;
    const v = s.vet, mau = s.mau;
    fx(0.5, (g, a) => { // nét thảo hình rồng kéo theo người
      const k = 1 - a.t / a.dur;
      for (const [w, c, lech] of [[11, mau[1], 0], [6, mau[3], 0], [2, mau[5], -1.5]]) {
        g.strokeStyle = c; g.lineWidth = w * k; g.lineCap = 'round'; g.beginPath();
        v.forEach(([x, y], i) => { const yy = y + Math.sin(i * 0.8 + a.t * 14) * 8 * (1 - i / v.length * 0.3) + lech; i ? g.lineTo(x, yy) : g.moveTo(x, yy); });
        g.stroke();
      }
      g.lineCap = 'butt';
      const [x, y] = v[v.length - 1] || [0, 0], d = P.dir;
      g.globalAlpha = k; g.fillStyle = mau[4]; g.beginPath(); g.moveTo(x, y - 8); g.lineTo(x + d * 14, y - 1); g.lineTo(x, y + 6); g.fill();
      g.strokeStyle = mau[5]; g.lineWidth = 1.2; g.beginPath(); g.moveTo(x + d * 4, y - 6); g.quadraticCurveTo(x - d * 2, y - 16, x - d * 12, y - 14); g.moveTo(x + d * 10, y + 1); g.quadraticCurveTo(x + d * 16, y + 10, x + d * 6, y + 11); g.stroke();
      g.fillStyle = '#ff5a6e'; g.fillRect(x + d * 4, y - 3, 2, 2); g.globalAlpha = 1;
    });
  },
});
chieu('macHai', 'Mặc Hải', 'dat', 0.55, {
  bat() { IK.Am.phat('nuoc'); },
  buoc(P, s, dt, truoc) {
    if (!toi(s, truoc, 0.22)) return;
    const x = P.x, y = P.y, r = 80, mau = s.mau;
    IK.hu('bangNo', x, y, P.dir);
    for (const m of IK.trongVung(x, y - 20, r)) {
      const n = m.net || 0; m.net = 0;
      danh(m, sat(s, 40 + 12 * n), { dir: Math.sign(m.x - x) || 1 });
      IK.trangThai(m, 'cham', 2, 0.5);
      if (n) IK.vong(m.x, m.y - m.h / 2, '#b8a8ff', 14 + n * 7, 3);
    }
    IK.rungMan(5); IK.Am.phat('trong');
    fx(0.9, (g, a) => { // sóng mực dâng từ chân, có cá chép bóng
      const k = a.t / a.dur, len = Math.min(1, a.t * 5), mo = k > 0.6 ? 1 - (k - 0.6) / 0.4 : 1;
      g.globalAlpha = 0.85 * mo;
      for (const [cao, c, pha] of [[46, mau[1], 0], [32, mau[2], 2], [18, mau[0], 4]]) {
        g.fillStyle = c; g.beginPath(); g.moveTo(x - r * len, y);
        for (let i = -r * len; i <= r * len; i += 5) g.lineTo(x + i, y - cao * len * (1 - (i / r) ** 2 * 0.7) * (0.75 + 0.25 * Math.sin(i * 0.13 + a.t * 11 + pha)));
        g.lineTo(x + r * len, y); g.fill();
        g.strokeStyle = mau[4]; g.lineWidth = 1; g.stroke();
      }
      for (const [d, t0] of [[-1, 0.05], [1, 0.2]]) { // hai con cá chép bóng
        const u = kep((k - t0) / 0.55, 0, 1), cx = x + d * (u * 130 - 65), cy = y - 16 - Math.sin(u * Math.PI) * 46, g2 = Math.atan2(-Math.cos(u * Math.PI) * 46 * Math.PI, d * 130);
        if (u <= 0 || u >= 1) continue;
        g.save(); g.translate(cx, cy); g.rotate(g2); g.fillStyle = '#05030c'; g.beginPath(); g.ellipse(0, 0, 13, 5, 0, 0, 7); g.fill(); g.beginPath(); g.moveTo(-11, 0); g.lineTo(-20, -7); g.lineTo(-17, 0); g.lineTo(-20, 7); g.fill(); g.fillStyle = mau[5]; g.fillRect(7, -2, 2, 2); g.restore();
      }
      g.globalAlpha = 1;
    });
    IK.hat('muc', x, y - 8, '#1a1060', 40, 200, 0.8, -Math.PI / 2, 2.6);
  },
});

// ===== Phù Đổng =====
chieu('roiSat', 'Roi Sắt Quật', 'xoay', 0.45, {
  khoa: true,
  bat() { IK.Am.phat('vungNang'); },
  buoc(P, s, dt, truoc) {
    if (P.vy > 0) P.vy *= 0.8;
    if (toi(s, truoc, 0.14)) {
      const x = P.x, y = P.y - 16;
      for (const m of vung(x, y, 40, sat(s, 32), { kb: 260 })) if (!m.boss) { m.vy = -160; m.tung = 0.3; }
      IK.chemDan(x - 40, y - 40, x + 40, y + 30); IK.rungMan(3);
      fx(0.4, (g, a) => { // vòng roi đỏ nung
        const k = a.t / a.dur, q = k * 9;
        sang(g);
        for (const [w, c, r] of [[9, '#8a1c0c', 38], [5, '#ff5a1c', 39], [2, '#ffd877', 40]]) { g.strokeStyle = c; g.lineWidth = w * (1 - k); g.beginPath(); g.ellipse(x, y, r, r * 0.55, 0, q - 4.6, q); g.stroke(); }
        het(g);
      });
      IK.hat('tia', x, y, '#ffb050', 22, 220, 0.3);
    }
  },
});
chieu('nguaSat', 'Ngựa Sắt', 'ban', 0.6, {
  xong(P, s) { const x = P.x + P.dir * 56, y = san(x, P.y); IK.hu('thienThach', x, y, P.dir); IK.vfx({ dur: 0.62, het: () => { vung(x, y - 16, 46, sat(s, 20), { nang: true }); IK.rungMan(4); IK.Am.phat('trungNang'); } }); },
  van: 215,
  bat(P, s) { s.trung = new Set(); P.batTu = 0.65; s.lua = 0; IK.Am.phat('gam'); },
  buoc(P, s, dt) {
    for (const m of IK.trongVung(P.x + P.dir * 14, P.y - 16, 30)) if (!s.trung.has(m)) { s.trung.add(m); danh(m, sat(s, 48), { dir: P.dir, kb: 240, nang: true }); }
    s.lua += dt;
    if (s.lua > 0.06) {
      s.lua = 0;
      const x = P.x - P.dir * 8, y = san(P.x, P.y);
      IK.vungNguoi({ x, y: y - 6, r: 12, t: 2, nhip: 0.5, moi: (m) => { IK.trangThai(m, 'chay', 1.5, 5 * s.k); }, ve: (g, v) => { // vết cháy
        const k = Math.min(1, v.t);
        g.fillStyle = `rgba(20,8,4,${0.6 * k})`; g.fillRect(x - 8, y - 1.5, 16, 2);
        for (let i = -1; i <= 1; i++) { const c = (5 + Math.sin(G.t * 13 + i * 2 + x) * 3) * k; g.fillStyle = '#ff6a20'; g.beginPath(); g.moveTo(x + i * 5 - 3, y); g.lineTo(x + i * 5, y - c - 3); g.lineTo(x + i * 5 + 3, y); g.fill(); g.fillStyle = '#ffd877'; g.fillRect(x + i * 5 - 1, y - c * 0.5, 2, c * 0.5); }
        IK.quang(g, x, y - 4, 16, '255,120,40', 0.4 * k);
      } });
    }
    IK.hat('lua', P.x + P.dir * 26, P.y - 24, '#ff7a2f', 2, 60, 0.4, P.dir > 0 ? 0 : Math.PI, 0.7);
  },
});
S.nguaSat.ve = (g, P) => { // ngựa giáp vẽ quanh người
  const d = P.dir, x = P.x, y = P.y, c = Math.sin(P.chieuDang.t * 36);
  g.save(); g.translate(x, y); g.scale(d, 1);
  g.strokeStyle = '#0b0816'; g.lineWidth = 6; g.lineCap = 'round';
  const chan = (x0, a) => { g.beginPath(); g.moveTo(x0, -10); g.lineTo(x0 + a * 7, -4); g.lineTo(x0 + a * 9, 0); g.stroke(); };
  chan(-13, -c); chan(-9, c); chan(9, c); chan(13, -c);
  g.strokeStyle = '#4a4658'; g.lineWidth = 3; chan(-13, -c); chan(-9, c); chan(9, c); chan(13, -c);
  g.fillStyle = '#0b0816'; g.beginPath(); g.ellipse(0, -12, 20, 9.5, 0, 0, 7); g.fill();
  g.fillStyle = '#6a6478'; g.beginPath(); g.ellipse(0, -12, 18.5, 8, 0, 0, 7); g.fill();
  g.fillStyle = '#e8843c'; g.fillRect(-9, -19, 17, 3); g.fillStyle = '#ffd877'; for (let i = -8; i < 8; i += 4) g.fillRect(i, -15, 2, 2);
  g.fillStyle = '#6a6478'; g.beginPath(); g.moveTo(11, -17); g.lineTo(21, -31); g.lineTo(31, -27); g.lineTo(31, -22); g.lineTo(22, -21); g.lineTo(17, -8); g.fill();
  g.fillStyle = '#ffcc40'; g.fillRect(23, -28, 2.5, 2);
  g.fillStyle = '#ff5a1c'; for (let i = 0; i < 6; i++) { g.beginPath(); g.moveTo(13 + i * 1.6, -19 - i * 2); g.lineTo(5 + i - Math.random() * 5, -24 - i * 2); g.lineTo(15 + i * 1.6, -23 - i * 2); g.fill(); }
  g.beginPath(); g.moveTo(-17, -15); g.quadraticCurveTo(-30, -20 + c * 3, -32, -6); g.quadraticCurveTo(-24, -12, -17, -9); g.fill();
  g.restore(); g.lineCap = 'butt';
  IK.quang(g, x + d * 30, y - 24, 16, '255,130,40', 0.8);
};

// ===== Thuận Thiên =====
const luoiSang = (g, v, mau) => { const d = Math.sign(v.vx); sang(g); for (const [r, c, w] of [[17, mau[2], 7], [16, mau[4], 4], [15, '#ffffff', 1.5]]) { g.strokeStyle = c; g.lineWidth = w; g.beginPath(); g.arc(v.x - d * 10, v.y, r, d > 0 ? -1.3 : Math.PI - 1.3, d > 0 ? 1.3 : Math.PI + 1.3); g.stroke(); } IK.quang(g, v.x, v.y, 22, '255,220,110', 0.6); het(g); };
chieu('kiemKhi', 'Kiếm Khí Lam Sơn', 'nem', 0.3, {
  buoc(P, s, dt, truoc) {
    if (!toi(s, truoc, 0.14)) return;
    IK.Am.phat('cungBan'); IK.Am.phat('chieng');
    IK.hu('setDanh', P.x + P.dir * 80, san(P.x + P.dir * 80, P.y), P.dir);
    IK.banNguoi({ x: P.x + P.dir * 12, y: P.y - 18, vx: P.dir * 310, vy: 0, sat: sat(s, 30), mauM: s.mau, kieu: 'kiemKhi', t: 112 / 310 + 0.05, xuyen: 99, r: 14, xuyenTuong: false, src: 'chieu', phaKhien: true });
  },
});
chieu('hoanKiem', 'Hoàn Kiếm', 'nem', 0.35, {
  buoc(P, s, dt, truoc) {
    if (!toi(s, truoc, 0.16)) return;
    IK.Am.phat('vungNang');
    const v = IK.banNguoi({ x: P.x + P.dir * 12, y: P.y - 18, vx: P.dir * 300, vy: 0, sat: sat(s, 28), kieu: 'guomXoay', t: 1.6, ve: 0.38, xuyen: 99, r: 12, xuyenTuong: true, src: 'chieu', phaKhien: true });
    v.khiHet = () => fx(0.9, (g, a) => { // rùa vàng hiện lúc thu về
      const x = G.P.x, y = G.P.y + 4 - a.t * 6, k = 1 - a.t / a.dur;
      g.globalAlpha = k; g.fillStyle = '#e8c547'; g.beginPath(); g.ellipse(x, y, 17, 8, 0, Math.PI, 0); g.fill();
      g.fillRect(x - 18, y - 1, 36, 3); g.beginPath(); g.ellipse(x + G.P.dir * 21, y - 2, 5, 4, 0, 0, 7); g.fill(); for (const d of [-13, 9]) g.fillRect(x + d, y + 1, 5, 4);
      g.strokeStyle = '#7a5a10'; g.lineWidth = 0.8; for (const r of [4, 8, 12]) { g.beginPath(); g.ellipse(x, y, r, r * 0.5, 0, Math.PI, 0); g.stroke(); }
      IK.quang(g, x, y - 4, 30, '255,215,90', 0.5 * k); g.globalAlpha = 1;
    });
  },
});

// ===== Nỏ Thần =====
chieu('xuyenVan', 'Xuyên Vân Tiễn', 'ban', 0.4, {
  buoc(P, s, dt, truoc) {
    if (!toi(s, truoc, 0.2)) return;
    IK.Am.phat('cungBan'); IK.rungMan(3); if (P.dat) IK.bui(P.x - P.dir * 6, P.y, 8);
    IK.banNguoi({ x: P.x + P.dir * 16, y: P.y - 19, vx: P.dir * 450, vy: 0, sat: sat(s, 34), kieu: 'khoanMay', mauM: s.mau, t: 0.6, xuyen: 3 + (IK.nangHon('no') >= 3 ? 1 : 0), r: 10, src: 'chieu', phaKhien: true, kb: 160 });
  },
});
chieu('lienChau', 'Liên Châu Nỏ', 'ban', 1.0, {
  bat(P, s) { s.so = Math.min(8, 3 + P.tich.no); if (P.tich.no > 0) s.k *= 1 + IK.buffV('netSau') / 100; P.tich.no = 0; s.ban = 0; },
  buoc(P, s, dt, truoc) {
    if (s.t < 0.6) { if (Math.random() < 0.5) { const a = Math.random() * 7; IK.hat('lua', P.x + P.dir * 14 + Math.cos(a) * 16, P.y - 19 + Math.sin(a) * 16, s.mau[4], 1, 8, 0.15); } return; }
    if (toi(s, truoc, 0.6)) {
      IK.Am.phat('cungBan'); IK.rungMan(4);
      for (let i = 0; i < s.so; i++) { const a = (i - (s.so - 1) / 2) * 0.085; IK.banNguoi({ x: P.x + P.dir * 14, y: P.y - 19, vx: Math.cos(a) * 390 * P.dir, vy: Math.sin(a) * 390, sat: sat(s, 14), kieu: 'tenSang', mauM: s.mau, t: 0.6, xuyen: 1, src: 'chieu', phaKhien: true, kb: 90 }); }
    }
  },
});
S.lienChau.ve = (g, P) => { if (P.chieuDang.t < 0.75) { g.save(); g.translate(P.x - P.dir * 10, P.y - 22); g.globalAlpha = Math.min(1, P.chieuDang.t * 3); sang(g); g.strokeStyle = '#ffd877'; g.lineWidth = 1.2; for (const r of [8, 14, 19]) { g.beginPath(); g.ellipse(0, 0, r, r * 1.15, 0, 0, 7); g.stroke(); } for (let i = 0; i < 6; i++) { g.beginPath(); g.moveTo(Math.cos(i * 1.047) * 8, Math.sin(i * 1.047) * 9); g.lineTo(Math.cos(i * 1.047) * 19, Math.sin(i * 1.047) * 22); g.stroke(); } g.restore(); het(g); } }; // mai rùa sáng

// ===== Thạch Sanh =====
chieu('banDaiBang', 'Tên Bắn Đại Bàng', 'banLen', 0.45, {
  buoc(P, s, dt, truoc) {
    if (!toi(s, truoc, 0.2)) return;
    IK.Am.phat('cungBan');
    const m = IK.gan(P.x + P.dir * 80, P.y - 60, 170, (m) => (m.x - P.x) * P.dir > -10);
    const a = m ? Math.atan2(m.y - m.h / 2 - (P.y - 20), m.x - P.x) : (P.dir > 0 ? -0.75 : Math.PI + 0.75);
    IK.banNguoi({ x: P.x + P.dir * 10, y: P.y - 22, vx: Math.cos(a) * 420, vy: Math.sin(a) * 420, sat: sat(s, 36), kieu: 'daiBang', t: 0.7, xuyen: 2, r: 10, src: 'chieu', phaKhien: true, sauTrung: (q) => { if (q.bay) { IK.trangThai(q, 'choang', 1.5); q.ghim = 1.5; } } });
  },
});
chieu('nieuCom', 'Niêu Cơm', 'dat', 0.4, {
  duoc: () => !G.run.daNieu,
  bat() { G.run.daNieu = true; },
  buoc(P, s, dt, truoc) {
    if (!toi(s, truoc, 0.2)) return;
    const x = P.x + P.dir * 22, y = san(x, P.y);
    IK.Am.phat('hoiMau');
    let tich = 0;
    IK.vungNguoi({ x, y: y - 10, r: 46, t: 4, nhip: 99, up(v, dt) {
      tich += dt;
      if (tich >= 1) { tich -= 1; if (Math.abs(G.P.x - x) < 46 && Math.abs(G.P.y - y) < 40) { IK.hoiMau(5 * s.k); IK.themMuc(5); } }
      if (Math.random() < dt * 8) IK.hat('sao', x + (Math.random() - 0.5) * 30, y - 8 - Math.random() * 20, '#ffe9b0', 1, 8, 0.8);
      if (Math.random() < dt * 10) IK.hat('bui', x + (Math.random() - 0.5) * 8, y - 14, '#f0e8d0', 1, 16, 0.9, -Math.PI / 2, 0.4);
    }, ve(g) {
      g.fillStyle = '#0b0816'; g.beginPath(); g.ellipse(x, y - 7, 11, 8, 0, 0, 7); g.fill();
      g.fillStyle = '#8a4a2c'; g.beginPath(); g.ellipse(x, y - 7, 10, 7, 0, 0, 7); g.fill();
      g.fillStyle = '#c87840'; g.fillRect(x - 8, y - 11, 6, 2); g.fillStyle = '#4a2414'; g.fillRect(x - 9, y - 14, 18, 3); g.fillRect(x - 2, y - 17, 4, 3);
      g.fillStyle = '#ffd877'; g.fillRect(x - 6, y - 6, 12, 1);
      IK.quang(g, x, y - 10, 30 + Math.sin(G.t * 4) * 3, '255,220,140', 0.35);
    } });
  },
});

// ===== Trương Chi =====
chieu('saoVong', 'Tiếng Sáo Vọng', 'thoi', 0.45, {
  buoc(P, s, dt, truoc) {
    if (!toi(s, truoc, 0.12)) return;
    IK.Am.phat('saoThoi'); IK.Am.keu(1175, 0.4, 'sine', 0.06, 1.05, 0.1);
    for (let i = 0; i < 3; i++) IK.banNguoi({ x: P.x + P.dir * (14 - i * 9), y: P.y - 20, vx: P.dir * 210, vy: 0, sat: i ? 0 : sat(s, 22), kieu: 'vongNot', mauM: s.mau, t: 0.55, xuyen: 99, r: 18, xuyenTuong: true, src: 'chieu', kb: 260, nhe: !!i, phaKhien: true, khiTrung: i ? () => {} : undefined });
  },
});
chieu('khucSau', 'Khúc Sầu', 'thoi', 0.7, {
  bat() { IK.Am.phat('saoThoi'); IK.Am.keu(523, 0.9, 'sine', 0.07, 0.8, 0.2); },
  buoc(P, s, dt, truoc) {
    if (!toi(s, truoc, 0.25)) return;
    for (const m of vung(P.x, P.y - 20, 80, sat(s, 15), { khongKhung: true })) IK.trangThai(m, 'choang', 2);
    fx(2, (g, a) => { // mưa lất phất, lá rơi, cảnh nhạt đi
      const k = Math.min(1, a.t * 4, (2 - a.t) * 2);
      g.fillStyle = `rgba(90,110,130,${0.28 * k})`; g.fillRect(G.cam - 20, G.camY - 20, G.V + 40, IK.VH + 40);
      g.strokeStyle = `rgba(190,215,235,${0.55 * k})`; g.lineWidth = 0.6; g.beginPath();
      for (let i = 0; i < 60; i++) { const x = G.cam + ((i * 67 + a.t * 30) % (G.V + 40)) - 20, y = G.camY + ((i * 41 + a.t * 190) % IK.VH); g.moveTo(x, y); g.lineTo(x - 2, y + 7); }
      g.stroke();
      g.fillStyle = `rgba(190,150,80,${k})`;
      for (let i = 0; i < 12; i++) { const x = G.cam + (i * 113) % G.V + Math.sin(a.t * 3 + i) * 12, y = G.camY + ((i * 53 + a.t * 45) % IK.VH); g.save(); g.translate(x, y); g.rotate(a.t * 3 + i); g.fillRect(-3, -1, 6, 2.4); g.restore(); }
    });
  },
});

// ===== Dạ Trạch =====
chieu('daHanh', 'Dạ Hành Bộ', null, 0.12, {
  buoc() {},
  bat(P) {
    const domDom = (x, y) => fx(0.5, (g, a) => { const k = 1 - a.t / a.dur; for (let i = 0; i < 12; i++) { const q = i * 0.9 + a.t * 6, r = 6 + a.t * 40 * (0.4 + (i % 4) / 4); IK.quang(g, x + Math.cos(q) * r, y - 16 + Math.sin(q * 1.3) * r * 0.8, 5, '170,230,140', k); } });
    domDom(P.x, P.y);
    const m = IK.gan(P.x, P.y - 16, 96);
    if (m) {
      let x = m.x - m.dir * (m.w / 2 + 12);
      if (IK.than(x, m.y)) x = m.x + m.dir * (m.w / 2 + 12);
      if (!IK.than(x, m.bay ? m.y + 6 : m.y)) { P.x = x; P.y = m.bay ? m.y + 6 : m.y; P.dir = Math.sign(m.x - x) || P.dir; }
    } else IK.Player.doiX(P.dir * 80);
    P.vx = P.vy = 0; P.batTu = 0.35; P.chiMangKe = true; P.manDem = 2;
    domDom(P.x, P.y); IK.Am.phat('ne'); IK.Am.phat('neDep');
  },
});
chieu('tanAnh', 'Tàn Ảnh', null, 0.1, {
  buoc() {},
  bat(P, s) { bong(P.x, P.y, P.dir, 3, sat(s, 16), 3); IK.hat('muc', P.x, P.y - 18, '#101a40', 16, 80, 0.6); IK.Am.phat('ne'); for (const m of IK.trongVung(P.x, P.y - 16, 120)) m.nham = { x: P.x, y: P.y, t: 2.5 }; },
});

// ===== Yết Kiêu =====
chieu('luotSong', 'Lướt Sóng', 'luot', 0.34, {
  van: 285,
  bat(P, s) { s.trung = new Set(); P.batTu = 0.36; IK.Am.phat('nuoc'); },
  buoc(P, s) {
    for (const m of IK.trongVung(P.x, P.y - 16, 24)) if (!s.trung.has(m)) { s.trung.add(m); IK.trangThai(m, 'uot', 3 * (IK.nangHon('yetKieu') >= 2 ? 1.6 : 1)); danh(m, sat(s, 24), { dir: P.dir }); }
    const x = P.x, y = P.y, d = P.dir;
    fx(0.3, (g, a) => { const k = 1 - a.t / a.dur; g.fillStyle = `rgba(90,200,230,${k * 0.8})`; g.beginPath(); g.moveTo(x - d * 8, y); g.quadraticCurveTo(x, y - 20 * k - 2, x + d * 6, y - 8 * k); g.lineTo(x + d * 4, y); g.fill(); g.fillStyle = `rgba(230,250,255,${k})`; g.fillRect(x - 2, y - 16 * k - 2, 4, 1.5); });
    IK.hat('giot', x - d * 4, y - 3, '#70d0f0', 2, 90, 0.5, -Math.PI / 2 - d * 0.8, 1);
  },
});
chieu('docTho', 'Độn Thổ', null, 1.0, {
  khoa: true,
  bat(P) { P.anNup = 1.0; IK.hat('manh', P.x, P.y - 4, '#8a6a48', 16, 120, 0.6, -Math.PI / 2, 2); IK.Am.phat('nuoc'); },
  buoc(P, s, dt, truoc) {
    P.vx = 0;
    if (s.t < 0.9) {
      const di = (G.giu.phai ? 1 : 0) - (G.giu.trai ? 1 : 0);
      if (di) { P.dir = di; if (IK.dungDuoc(P.x + di * 8, P.y + 1)) IK.Player.doiX(di * 140 * dt); }
      if (Math.random() < dt * 30) IK.hat('manh', P.x + (Math.random() - 0.5) * 16, P.y - 2, '#8a6a48', 1, 60, 0.4, -Math.PI / 2, 1);
      if (s.t > 0.2 && (G.bam.danh > 0 || G.bam.nhay > 0)) { G.bam.danh = G.bam.nhay = 0; s.t = 0.9; }
      P.anNup = 1 - s.t + 0.05;
    }
    if (s.t >= 0.9 && !s.troi) {
      s.troi = true; P.anNup = 0; P.vy = -250; P.dat = false; P.batTu = 0.3;
      const ds = vung(P.x, P.y - 16, 34, sat(s, 45), { nang: true });
      for (const m of ds) if (!m.boss) { m.vy = -200; m.tung = 0.35; }
      if (ds.length) IK.suKien('troiLen');
      const x = P.x, y = P.y;
      fx(0.4, (g, a) => { const k = a.t / a.dur, c = Math.sin(Math.min(1, k * 1.6) * Math.PI / 2) * 52; g.globalAlpha = 1 - k; g.fillStyle = '#3a90c0'; g.beginPath(); g.moveTo(x - 18, y); g.lineTo(x - 5, y - c); g.lineTo(x + 6, y - c * 0.8); g.lineTo(x + 18, y); g.fill(); g.fillStyle = '#7a5a3c'; g.fillRect(x - 24 - k * 10, y - 4 - k * 14, 6, 5); g.fillRect(x + 18 + k * 10, y - 4 - k * 18, 7, 5); g.globalAlpha = 1; });
      IK.hat('giot', x, y - 6, '#70d0f0', 24, 180, 0.6, -Math.PI / 2, 1.6); IK.rungMan(4); IK.Am.phat('trungNang');
    }
  },
});
S.docTho.ve = (g, P) => { if (P.anNup > 0) { const x = P.x, y = P.y; g.strokeStyle = '#d8b888'; g.lineWidth = 1.2; g.beginPath(); for (let i = -14; i <= 14; i += 4) g.lineTo(x + i, y - 1 - Math.abs(Math.sin(i + G.t * 20)) * 3); g.stroke(); IK.quang(g, x, y - 2, 18, '60,180,200', 0.5); } };

// ===== Bà Triệu =====
chieu('songKiemPhong', 'Song Kiếm Phong', 'xoay', 0.6, {
  khoa: true,
  bat(P, s) { s.n = 0; IK.Am.phat('vung'); },
  buoc(P, s, dt, truoc) {
    P.vy = 0;
    for (const moc of [0.1, 0.27, 0.44]) if (toi(s, truoc, moc)) { vung(P.x, P.y - 16, 36, sat(s, 12), { kb: 40 }); IK.chemDan(P.x - 36, P.y - 52, P.x + 36, P.y + 16); IK.Am.phat('vung'); }
  },
});
S.songKiemPhong.ve = (g, P) => { // hai vòng lụa đỏ
  const t = P.chieuDang.t, x = P.x, y = P.y - 16;
  for (let v = 0; v < 2; v++) for (const [w, c] of [[5, '#8a1a24'], [2.5, '#e8404c'], [0.8, '#ffd877']]) { g.strokeStyle = c; g.lineWidth = w; g.beginPath(); const q = t * 24 + v * Math.PI; for (let i = 0; i <= 18; i++) { const a = q - i * 0.19, r = 32 - i * 0.4; const px = x + Math.cos(a) * r, py = y + Math.sin(a) * r * 0.36 + (v ? 7 : -7) + Math.sin(i * 0.7 + t * 30) * 2; i ? g.lineTo(px, py) : g.moveTo(px, py); } g.stroke(); }
};
chieu('voiTran', 'Voi Trận', 'goi', 0.6, {
  bat() { IK.Am.phat('gam'); IK.Am.keu(200, 0.8, 'sawtooth', 0.08, 1.8, 0.2); },
  buoc(P, s, dt, truoc) {
    if (!toi(s, truoc, 0.2)) return;
    const d = P.dir, y = san(P.x, P.y);
    let x = d > 0 ? G.cam - 50 : G.cam + G.V + 50;
    const trung = new Set();
    fx((G.V + 140) / 340, (g, a) => { // voi chiến, bụi mù, đất rung
      const c = Math.sin(a.t * 18);
      g.save(); g.translate(x, y); g.scale(d, 1);
      for (const [dx, p] of [[-22, c], [-12, -c], [10, -c], [20, c]]) { g.fillStyle = '#0b0816'; g.fillRect(dx - 6, -24 - Math.max(0, p) * 4, 12, 24); g.fillStyle = '#6a5a70'; g.fillRect(dx - 5, -24 - Math.max(0, p) * 4, 10, 23); }
      g.fillStyle = '#0b0816'; g.beginPath(); g.ellipse(-2, -36, 34, 21, 0, 0, 7); g.fill(); g.fillStyle = '#7a6a80'; g.beginPath(); g.ellipse(-2, -36, 32, 19, 0, 0, 7); g.fill();
      g.beginPath(); g.ellipse(30, -40, 15, 15, 0, 0, 7); g.fill(); g.strokeStyle = '#7a6a80'; g.lineWidth = 7; g.beginPath(); g.moveTo(42, -36); g.quadraticCurveTo(52, -22 + c * 4, 46 + c * 3, -10); g.stroke();
      g.strokeStyle = '#f4ecd8'; g.lineWidth = 3; g.beginPath(); g.moveTo(38, -30); g.quadraticCurveTo(50, -22, 58, -30); g.stroke();
      g.fillStyle = '#5a4a62'; g.beginPath(); g.ellipse(24, -40, 8, 11, 0, 0, 7); g.fill(); g.fillStyle = '#ffd877'; g.fillRect(36, -45, 3, 2);
      g.fillStyle = '#c02c34'; g.fillRect(-20, -55, 30, 14); g.fillStyle = '#ffd877'; g.fillRect(-20, -43, 30, 2); for (let i = -18; i < 10; i += 6) g.fillRect(i, -52, 3, 3);
      g.restore();
    }, (dt) => {
      x += d * 340 * dt;
      for (const m of IK.trongVung(x, y - 30, 34)) if (!trung.has(m)) { trung.add(m); danh(m, sat(s, 45), { dir: d, kb: 320, nang: true }); }
      IK.bui(x - d * 20, y, 3); IK.rungMan(2);
      if (Math.random() < dt * 14) IK.Am.phat('dap');
    });
  },
});

// ===== Chử Đạo =====
chieu('nonThan', 'Nón Thần', 'nem', 0.45, {
  bat(P, s) { s.an = P.tich.chuDao; P.tich.chuDao = 0; },
  buoc(P, s, dt, truoc) {
    if (!toi(s, truoc, 0.2)) return;
    const x = P.x + P.dir * 46, y = P.y - 18, an = s.an, r = 48 + an * 6;
    vung(x, y, r, sat(s, 28 + 14 * an * (1 + IK.buffV('netSau') / 100)), { nang: an > 0 });
    IK.rungMan(2 + an); IK.Am.phat('chuong'); IK.vong(x, y, '#7fffd0', r, 5, 0.4);
    IK.hat('sao', x, y, '#c8ffe8', 12 + an * 6, 130, 0.6);
    fx(0.55, (g, a) => { // nón phóng to, hào quang ngọc
      const k = a.t / a.dur, to = r * 0.5 + r * 0.6 * IK.em(k * 2), yy = y - 34 + IK.em(k * 2.4) * 34;
      g.globalAlpha = 1 - Math.max(0, k - 0.5) * 2;
      IK.quang(g, x, yy, to * 1.4, '63,230,170', 0.5 * (1 - k));
      g.fillStyle = '#0b0816'; g.beginPath(); g.moveTo(x - to - 1.5, yy + 6); g.lineTo(x, yy - to * 0.55 - 1.5); g.lineTo(x + to + 1.5, yy + 6); g.fill();
      g.fillStyle = '#f0e4b0'; g.beginPath(); g.moveTo(x - to, yy + 5); g.lineTo(x, yy - to * 0.55); g.lineTo(x + to, yy + 5); g.fill();
      g.strokeStyle = '#8a7a44'; g.lineWidth = 0.7; for (let i = -3; i <= 3; i++) { g.beginPath(); g.moveTo(x, yy - to * 0.55); g.lineTo(x + i * to / 3.2, yy + 5); g.stroke(); }
      g.fillStyle = '#3fbf8f'; g.fillRect(x - to, yy + 4, to * 2, 2); g.globalAlpha = 1;
    });
    if (an >= (IK.nangHon('chuDao') >= 2 ? 4 : 3) && IK.nangHon('chuDao') >= 5) tran(x, san(x, P.y), s);
  },
});
function tran(x, y, s) {
  IK.vungNguoi({ x, y: y - 14, r: 54, t: 2.05, nhip: 0.5, moi: (m) => { IK.trangThai(m, 'cham', 0.7, 0.5); danh(m, sat(s, 8), { khongKhung: true }); }, ve: (g, v) => { IK.veTran(g, x, y, 54, '#4fe0a8', G.t, Math.min(1, v.t * 3, (v.t0 - v.t) * 6)); IK.chuVien(g, '☯', x, y - 3, 9, '#c8ffe8'); } });
}
chieu('gayTran', 'Gậy Trấn Địa', 'dat', 0.45, {
  buoc(P, s, dt, truoc) {
    if (!toi(s, truoc, 0.2)) return;
    const x = P.x + P.dir * 30, y = san(x, P.y);
    IK.Am.phat('trong'); IK.rungMan(3); IK.bui(x, y, 12);
    tran(x, y, s);
  },
});

// ===== An Tiêm =====
chieu('muaHat', 'Mưa Hạt', 'nem', 0.4, {
  buoc(P, s, dt, truoc) {
    if (!toi(s, truoc, 0.18)) return;
    IK.Am.phat('vung');
    for (let i = 0; i < 6; i++) {
      const dich = P.x + P.dir * (26 + i * 17), sx = P.x + P.dir * 10, sy = P.y - 26, dy = san(dich, P.y), bay = 0.3 + i * 0.03;
      fx(bay, (g, a) => { const k = a.t / bay, x = sx + (dich - sx) * k, y = sy + (dy - sy) * k - Math.sin(k * Math.PI) * 40; g.fillStyle = '#0b0816'; g.beginPath(); g.ellipse(x, y, 3, 4, k * 8, 0, 7); g.fill(); g.fillStyle = '#4a2a18'; g.fillRect(x - 1, y - 2, 2, 3); });
      IK.vfx({ dur: bay, het: () => IK.gieoHat(dich, dy, { t: 1, v: sat(s, 9) }) });
    }
  },
});
chieu('duaLan', 'Dưa Lăn', 'dat', 0.5, {
  buoc(P, s, dt, truoc) {
    if (!toi(s, truoc, 0.22)) return;
    IK.Am.phat('trong');
    let d = P.dir, x = P.x + d * 22, y = P.y, vy = 0, di = 0, nay = 1, goc = 0, da = false;
    const trung = new Set(), r = 17;
    const vo = () => { if (da) return; da = true; IK.noHieu(x, y - r, 44, '#e8607a', 'lua'); IK.hat('manh', x, y - r, '#3a8a3c', 16, 160, 0.8); IK.hat('giot', x, y - r, '#ff5a70', 30, 170, 0.7); IK.hat('manh', x, y - r, '#1a1010', 10, 120, 0.8); vung(x, y - r, 40, sat(s, 20)); };
    IK.vfx({ dur: 1.6, up(dt, a) {
      if (da) return;
      vy = Math.min(380, vy + 900 * dt);
      const ny = y + vy * dt;
      if (IK.dungDuoc(x, ny + 1) && vy > 0) { y = Math.floor((ny + 1) / IK.O) * IK.O; vy = 0; } else y = ny;
      const nx = x + d * 200 * dt;
      if (IK.dac(nx + d * r, y - r)) { if (nay-- > 0) { d = -d; trung.clear(); IK.Am.phat('dap'); } else vo(); } else { x = nx; di += 200 * dt; }
      goc += d * 200 * dt / r;
      for (const m of IK.trongVung(x, y - r, r + 2)) if (!trung.has(m)) { trung.add(m); danh(m, sat(s, 50), { dir: d, kb: 200, nang: true }); }
      if (Math.random() < dt * 30) IK.bui(x - d * 10, y, 1);
      if (di >= 160 || a.t > a.dur - 0.05 || y > G.M.cao) vo();
    }, ve(g) {
      if (da) return;
      g.save(); g.translate(x, y - r); g.rotate(goc);
      g.fillStyle = '#0b0816'; g.beginPath(); g.arc(0, 0, r + 1, 0, 7); g.fill();
      g.fillStyle = '#3a8a3c'; g.beginPath(); g.arc(0, 0, r, 0, 7); g.fill();
      g.strokeStyle = '#1c5a22'; g.lineWidth = 3; for (let i = 0; i < 4; i++) { const q = i * 0.785; g.beginPath(); g.moveTo(Math.cos(q) * r, Math.sin(q) * r); g.quadraticCurveTo(Math.sin(q) * 6, -Math.cos(q) * 6, -Math.cos(q) * r, -Math.sin(q) * r); g.stroke(); }
      g.restore(); g.fillStyle = 'rgba(255,255,255,.35)'; g.fillRect(x - 8, y - r - 11, 5, 3);
    } });
  },
});

// ===== Chú Cuội =====
chieu('riuCui', 'Rìu Đốn Củi', 'nem', 0.35, {
  buoc(P, s, dt, truoc) {
    if (!toi(s, truoc, 0.15)) return;
    IK.Am.phat('vungNang');
    IK.banNguoi({ x: P.x + P.dir * 12, y: P.y - 22, vx: P.dir * 260, vy: -170, g: 340, sat: sat(s, 18), kieu: 'riuBay', t: 1.8, ve: 0.45, xuyen: 99, r: 11, xuyenTuong: true, src: 'chieu', phaKhien: true });
  },
});
chieu('gocDa', 'Gốc Đa', 'goi', 0.6, {
  bat() { IK.Am.phat('voGo'); },
  buoc(P, s, dt, truoc) {
    if (!toi(s, truoc, 0.25)) return;
    const x = P.x, y = san(P.x, P.y);
    const ds = vung(x, y - 20, 80, sat(s, 24), { khongKhung: true });
    for (const m of ds) { if (m.boss) IK.trangThai(m, 'cham', 2, 0.5); else IK.trangThai(m, 'troi', 2); }
    IK.rungMan(3); IK.Am.phat('trong');
    const goc = ds.map((m) => [m.x, m.y, m.w]);
    fx(2, (g, a) => { // rễ trồi, tán lá và trăng non
      const k = Math.min(1, a.t * 5), mo = Math.min(1, (2 - a.t) * 3);
      g.globalAlpha = mo;
      g.fillStyle = '#4a3420'; g.beginPath(); g.moveTo(x - 9, y); g.lineTo(x - 3, y - 56 * k); g.lineTo(x + 4, y - 56 * k); g.lineTo(x + 9, y); g.fill();
      for (const [dx, dy, r] of [[-20, -60, 15], [0, -70, 19], [20, -60, 15], [-8, -55, 12], [12, -52, 11]]) { g.fillStyle = '#2a5a2c'; g.beginPath(); g.arc(x + dx * k, y + dy * k, r * k, 0, 7); g.fill(); g.fillStyle = '#5a9a3c'; g.beginPath(); g.arc(x + dx * k - 3, y + dy * k - 4, r * 0.55 * k, 0, 7); g.fill(); }
      g.fillStyle = '#fff0b0'; g.beginPath(); g.arc(x + 26, y - 82, 7, 0, 7); g.fill(); g.fillStyle = '#2a5a2c'; g.beginPath(); g.arc(x + 29.5, y - 84, 6.5, 0, 7); g.fill(); IK.quang(g, x + 26, y - 82, 18, '255,240,170', 0.4 * mo);
      g.strokeStyle = '#6a4a2c'; g.lineWidth = 2.5; for (const [rx, ry, w] of goc) { g.beginPath(); g.moveTo(x, y + 2); g.quadraticCurveTo((x + rx) / 2, y + 10, rx - w / 2 * k, ry); g.quadraticCurveTo(rx, ry - 18 * k, rx + w / 2, ry - 6 * k); g.stroke(); }
      g.globalAlpha = 1;
    });
    IK.hat('la', x, y - 60, '#7fbf4a', 20, 60, 1.4);
  },
});

// ---------- vẽ đạn của người chơi ----------
const muiTen = (g, v, dai, than, mui, day = 1.4) => { g.save(); g.translate(v.x, v.y); g.rotate(Math.atan2(v.vy, v.vx)); g.fillStyle = '#0b0816'; g.fillRect(-dai, -day, dai, day * 2); g.fillStyle = than; g.fillRect(-dai + 1, -day / 2, dai - 2, day); g.fillStyle = mui; g.beginPath(); g.moveTo(-2, -day - 1.6); g.lineTo(5, 0); g.lineTo(-2, day + 1.6); g.fill(); g.fillRect(-dai, -day - 1, 4, 1.5); g.fillRect(-dai, day - 0.5, 4, 1.5); g.restore(); };
const DAN = {
  ten(g, v) { muiTen(g, v, 14, '#c29a6a', v.mauSang || '#f0f0ff'); sang(g); g.fillStyle = v.mau; g.globalAlpha = 0.4; g.fillRect(v.x - Math.sign(v.vx) * 26 - 6, v.y - 0.5, 18, 1); het(g); },
  tenNang(g, v) { IK.quang(g, v.x, v.y, 16, IK.rgb(v.mau || '#ffd877'), 0.6); muiTen(g, v, 20, '#e8c547', '#ffffff', 2.2); },
  tenSang(g, v) { IK.quang(g, v.x, v.y, 12, IK.rgb(v.mauM[3]), 0.7); muiTen(g, v, 13, v.mauM[4], '#ffffff'); },
  da(g, v) { g.fillStyle = '#0b0816'; g.beginPath(); g.arc(v.x, v.y, 3.6, 0, 7); g.fill(); g.fillStyle = '#b0a8b8'; g.beginPath(); g.arc(v.x, v.y, 2.5, 0, 7); g.fill(); g.fillStyle = v.mau; g.globalAlpha = 0.4; g.fillRect(v.x - v.vx * 0.03, v.y - v.vy * 0.03, 3, 3); g.globalAlpha = 1; },
  kim(g, v) { muiTen(g, v, 9, '#c2a8e8', '#d080ff', 0.8); if (Math.random() < 0.3) IK.hat('bong', v.x, v.y, '#a860e0', 1, 8, 0.3); },
  song(g, v) { const d = Math.sign(v.vx); sang(g); g.strokeStyle = v.mauSang || v.mau; g.lineWidth = 1.6; for (let i = 0; i < 3; i++) { g.globalAlpha = 1 - i * 0.3; g.beginPath(); g.arc(v.x - d * (i * 7 + 6), v.y, v.r, d > 0 ? -0.9 : Math.PI - 0.9, d > 0 ? 0.9 : Math.PI + 0.9); g.stroke(); } het(g); },
  songToa(g, v) { const d = Math.sign(v.vx), r = v.r * (0.7 + v.tuoi * 0.9); sang(g); for (const [w, c] of [[4, v.mau], [1.4, '#ffffff']]) { g.strokeStyle = c; g.lineWidth = w; g.beginPath(); g.ellipse(v.x, v.y, r * 0.45, r, 0, d > 0 ? -1.4 : Math.PI - 1.4, d > 0 ? 1.4 : Math.PI + 1.4); g.stroke(); } het(g); },
  vongNot(g, v) { DAN.songToa(g, { ...v, mau: v.mauM[3] }); IK.chuVien(g, v.r % 2 ? '♪' : '♫', v.x, v.y - 8 + Math.sin(v.tuoi * 20) * 6, 10, v.mauM[5]); },
  lao(g, v) { muiTen(g, v, 26, '#b8a860', '#f0f0ff', 1.6); },
  phu(g, v) { g.save(); g.translate(v.x, v.y); g.rotate(v.tuoi * 18); g.fillStyle = '#0b0816'; g.fillRect(-5, -7, 10, 14); g.fillStyle = '#f0d860'; g.fillRect(-4, -6, 8, 12); g.fillStyle = '#c0342c'; g.fillRect(-1, -4, 2, 8); g.fillRect(-3, -1, 6, 1.5); g.restore(); IK.quang(g, v.x, v.y, 12, IK.rgb(v.mau), 0.6); },
  non(g, v) { const rx = v.r + 2; g.fillStyle = '#0b0816'; g.beginPath(); g.ellipse(v.x, v.y, rx + 1, 6, 0, 0, 7); g.fill(); g.fillStyle = '#e8dca8'; g.beginPath(); g.ellipse(v.x, v.y, rx, 5, 0, 0, 7); g.fill(); g.strokeStyle = '#8a7a44'; g.lineWidth = 0.7; for (let i = 0; i < 4; i++) { const q = v.tuoi * 24 + i * 1.57; g.beginPath(); g.moveTo(v.x, v.y); g.lineTo(v.x + Math.cos(q) * rx, v.y + Math.sin(q) * 5); g.stroke(); } IK.quang(g, v.x, v.y, rx * 2, IK.rgb(v.mau), 0.35); },
  gio(g, v) { const a = Math.atan2(v.vy, v.vx); IK.quang(g, v.x, v.y, 18, IK.rgb(v.mau), 0.55); g.save(); g.translate(v.x, v.y); g.rotate(a); g.globalAlpha = Math.min(1, v.t * 5); for (const [c, lui, day] of [[v.mau, 8, 0.9], [v.mauSang, 3, 0.75], ['#ffffff', 0, 0.5]]) { const r = v.nang ? 12 : 9; g.fillStyle = c; g.beginPath(); g.arc(-lui, 0, r, -1.35, 1.35); g.arc(-lui - r * day, 0, r, 0.9, -0.9, true); g.fill(); } g.restore(); g.globalAlpha = 1; },
  lua(g, v) { IK.quang(g, v.x, v.y, 14, '255,150,60', 0.8); g.fillStyle = '#ffd877'; g.beginPath(); g.arc(v.x, v.y, 3, 0, 7); g.fill(); g.fillStyle = v.mau; g.beginPath(); g.arc(v.x, v.y - 1, 1.6, 0, 7); g.fill(); if (Math.random() < 0.6) IK.hat('lua', v.x, v.y, '#ff7a2a', 1, 10, 0.3); },
  kiem(g, v) { luoiSang(g, v, ['', '', '#c89a30', '', '#fff0b0']); },
  kiemKhi(g, v) { luoiSang(g, v, v.mauM); IK.hat('sao', v.x - Math.sign(v.vx) * 12, v.y + (Math.random() - 0.5) * 24, '#fff0b0', 1, 10, 0.3); },
  guomXoay(g, v) { IK.quang(g, v.x, v.y, 20, '255,220,110', 0.6); g.save(); g.translate(v.x, v.y); g.rotate(v.tuoi * 26); g.fillStyle = '#0b0816'; g.fillRect(-13, -3, 27, 6); g.fillStyle = '#f4dca0'; g.fillRect(-5, -2, 17, 4); g.fillStyle = '#ffffff'; g.fillRect(-5, -0.5, 17, 1); g.fillStyle = '#e8c547'; g.fillRect(-7, -5, 2.5, 10); g.fillStyle = '#7a3024'; g.fillRect(-12, -1.5, 5, 3); g.restore(); },
  khoanMay(g, v) { const d = Math.sign(v.vx); sang(g); g.strokeStyle = v.mauM[5]; for (let i = 0; i < 4; i++) { g.lineWidth = 1.6 - i * 0.3; g.globalAlpha = 0.9 - i * 0.2; g.beginPath(); g.ellipse(v.x - d * (8 + i * 13), v.y, 3 + i, 8 + i * 3, 0, 0, 7); g.stroke(); } het(g); IK.quang(g, v.x, v.y, 20, IK.rgb(v.mauM[3]), 0.8); muiTen(g, v, 24, v.mauM[4], '#ffffff', 2.4); },
  daiBang(g, v) { muiTen(g, v, 20, '#c29a6a', '#ffd877', 1.8); if (Math.random() < 0.8) IK.hat('la', v.x - v.vx * 0.03, v.y - v.vy * 0.03, Math.random() < 0.5 ? '#f4efe0' : '#b5763a', 1, 40, 0.5); g.strokeStyle = 'rgba(255,220,160,.6)'; g.lineWidth = 0.8; g.beginPath(); for (let i = 0; i < 10; i++) g.lineTo(v.x - v.vx * 0.006 * i + Math.sin(i + v.tuoi * 30) * 4, v.y - v.vy * 0.006 * i + Math.cos(i + v.tuoi * 30) * 4); g.stroke(); },
  riuBay(g, v) { g.save(); g.translate(v.x, v.y); g.rotate(v.tuoi * 20 * Math.sign(v.vx || 1)); g.fillStyle = '#0b0816'; g.fillRect(-11, -2.5, 20, 5); g.fillStyle = '#8a5a30'; g.fillRect(-10, -1.5, 18, 3); g.fillStyle = '#c8c4d8'; g.beginPath(); g.moveTo(3, -2); g.lineTo(12, -4); g.quadraticCurveTo(15, 5, 8, 10); g.lineTo(4, 3); g.fill(); g.restore(); if (Math.random() < 0.5) IK.hat('manh', v.x, v.y, '#c29a6a', 1, 50, 0.4); },
};
IK.veDanNguoi = (g) => { for (const v of G.dan) (DAN[v.kieu] || DAN.ten)(g, v); };
})();
