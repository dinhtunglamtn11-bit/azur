// Cơ chế riêng cho các map mới (ải 16-20, 25) và 5 phòng thử thách giải đố mới.
(() => {
'use strict';
const IK = window.IK, G = IK.G, O = IK.O, PI = Math.PI, { kep } = IK;
const A = IK.Am;
const { them, nut, o, tron, tg, khung } = IK.PHONG_TOOL;
const elip = (g, c, x, y, rx, ry) => { g.fillStyle = c; g.beginPath(); g.ellipse(x, y, Math.max(0, rx), Math.max(0, ry), 0, 0, 7); g.fill(); };

// ---------- 6 cơ chế ----------
const nguoiTrong = (d) => { const P = G.P; return P.x > d.tx * O - 6 && P.x < (d.tx + 3) * O + 6 && P.y > d.ty * O && P.y - 28 < (d.ty + 1) * O; };
Object.assign(IK.COCHE, {
  khac: { // khắc nhập, khắc xuất: bục tre ráp rồi rời theo nhịp
    khoiTao(M, m) { m.t = 0; m.ds = IK.cacCho(M, 12, 61 + M.so).map((d, i) => ({ ...d, lech: (i % 2) * 2.5, co: false })); },
    buoc(m, dt) {
      m.t += dt;
      for (const d of m.ds) {
        const p = (m.t + d.lech) % 5, muon = p < 3.2;
        d.sapRoi = p > 2.4 && muon;
        if (muon === d.co || (muon && nguoiTrong(d))) continue;
        d.co = muon; IK.datTam(G.M, d, muon ? 2 : 0);
        if (Math.abs(d.tx * O - G.P.x) < 180) { IK.hat('la', d.tx * O + 24, d.ty * O, '#c8e070', 5, 50, 0.4); A.keu(muon ? 520 : 330, 0.06, 'square', 0.03, 1); }
      }
    },
    ve(g, m) {
      for (const d of m.ds) {
        const x = d.tx * O, y = d.ty * O, rung = d.sapRoi ? Math.sin(G.t * 40) : 0;
        if (!d.co) { g.globalAlpha = 0.25; for (let i = 0; i < 4; i++) o(g, '#c8e070', x + i * 12 + 2, y + 2 + (i % 2) * 3, 8, 2); g.globalAlpha = 1; continue; }
        for (let i = 0; i < 4; i++) { o(g, '#0b0816', x + i * 12 - 0.5 + rung, y - 1, 13, 8); o(g, i % 2 ? '#a8c048' : '#c8d860', x + i * 12 + 0.5 + rung, y, 11, 6); o(g, '#f0f8a0', x + i * 12 + 10 + rung, y, 1.5, 6); }
      }
    },
  },
  thiRung: { // quả thị rụng: đánh trúng thì được hồi, để rơi trúng thì đau
    khoiTao(M, m) { m.t = 1.5; m.ds = []; },
    buoc(m, dt) {
      const P = G.P;
      m.t -= dt;
      if (m.t <= 0) { m.t = IK.rnd(1.8, 3.2); const x = P.x + IK.rnd(-90, 90); let y = P.y - 40; while (y > P.y - 190 && !IK.dac(x, y - 10)) y -= 8; if (!IK.dac(x, y + 6)) m.ds.push({ x, y, v: 20, lac: Math.random() * 7 }); }
      for (const q of m.ds) {
        q.v = Math.min(150, q.v + 110 * dt); q.y += q.v * dt;
        if (P.don && Math.abs(q.x - P.x) < 40 && q.y > P.y - 62 && q.y < P.y + 4) { q.het = true; IK.hoiMau(5, true); IK.hat('sao', q.x, q.y, '#ffd040', 12, 80, 0.5); A.phat('nhat'); }
        else if (Math.abs(q.x - P.x) < 10 && q.y > P.y - 30 && q.y < P.y) { q.het = true; IK.dau({ sat: 8, loai: 'moi', tuX: q.x + 1 }); }
        else if (IK.dac(q.x, q.y + 6)) { q.het = true; IK.hat('manh', q.x, q.y, '#ffc83a', 8, 70, 0.5); }
        else if (q.y > G.M.cao) q.het = true;
      }
      m.ds = m.ds.filter((q) => !q.het);
    },
    ve(g, m) { for (const q of m.ds) { const x = q.x + Math.sin(G.t * 5 + q.lac) * 1.5; tron(g, '#0b0816', x, q.y, 7.5); tron(g, '#f0a820', x, q.y, 6.3); tron(g, '#ffe070', x - 2, q.y - 2, 2); o(g, '#4a8a30', x - 3, q.y - 8, 6, 2.4); } },
  },
  nheTrang: { // trăng sáng thì người nhẹ, nhảy cao và rơi chậm
    khoiTao(M, m) { m.t = 0; m.sang = false; },
    buoc(m, dt) {
      m.t += dt;
      const sang = m.t % 9 > 4.5;
      if (sang && !m.sang) A.keu(660, 0.6, 'sine', 0.06, 1.5);
      m.sang = sang;
      const P = G.P;
      if (sang && !P.dat && !P.leo && !P.giang) P.vy -= 430 * dt;
    },
    veTren(g, m) {
      if (!m.sang) return;
      g.fillStyle = 'rgba(200,210,255,.10)'; g.fillRect(G.cam - 10, G.camY - 10, G.V + 20, IK.VH + 20);
      g.fillStyle = '#fffce0'; for (let i = 0; i < 30; i++) { const x = G.cam + ((i * 97) % G.V), y = G.camY + IK.VH - ((i * 41 + G.t * (18 + i % 4 * 6)) % IK.VH); g.fillRect(x, y, 1.4, 1.4); }
      IK.chuVien(g, 'Trăng sáng: người nhẹ bẫng', G.cam + G.V / 2, G.camY + 34, 8, '#e8f0ff');
    },
  },
  trongTroi: { // trống trời: đánh vào thì sét choáng quái quanh đó
    khoiTao(M, m) {
      m.ds = IK.diemSan(M, 7, 41 + M.so).map((d) => ({ ...d, cho: 0 }));
      for (const d of m.ds) IK.themVat({ x: d.x, y: d.y, w: 22, h: 24, hp: 1, batTu: true,
        ve(g) { const k = d.cho > 3.6 ? 1.15 : 1; o(g, '#0b0816', d.x - 9, d.y - 7, 3, 7); o(g, '#0b0816', d.x + 6, d.y - 7, 3, 7); tron(g, '#0b0816', d.x, d.y - 15, 12 * k); tron(g, '#a82c24', d.x, d.y - 15, 10.5 * k); tron(g, d.cho > 0 ? '#8a8070' : '#f0e0b0', d.x, d.y - 15, 7 * k); if (d.cho <= 0) tron(g, '#ffd040', d.x, d.y - 15, 2.4); },
        khiTrung() {
          if (d.cho > 0) return;
          d.cho = 4; A.phat('trong'); IK.rungMan(3); IK.vong(d.x, d.y - 15, '#ffe95a', 100, 4, 0.4);
          for (const q of G.mobs) if (!q.boss && q.hp > 0 && Math.hypot(q.x - d.x, q.y - d.y) < 100) { IK.setDanhXuong(q.x, q.y - 4, '#ffe95a'); IK.danh(q, { sat: 20, src: 'moi', choang: 1.4 }); }
        } });
    },
    buoc(m, dt) { for (const d of m.ds) d.cho -= dt; },
  },
  xoay: { // xoáy nước hút cả người lẫn quái
    khoiTao(M, m) { m.ds = IK.diemSan(M, 8, 53 + M.so); },
    buoc(m, dt) {
      const P = G.P;
      for (const d of m.ds) {
        const dx = d.x - P.x;
        if (Math.abs(dx) < 80 && Math.abs(P.y - d.y) < 34 && P.hp > 0 && P.ne <= 0 && Math.abs(dx) > 3) { const nx = P.x + Math.sign(dx) * 46 * dt; if (!IK.than(nx, P.y)) P.x = nx; }
        for (const q of G.mobs) { const qx = d.x - q.x; if (!q.boss && !q.bay && q.lop !== 'nang' && Math.abs(qx) < 80 && Math.abs(q.y - d.y) < 20 && Math.abs(qx) > 4 && !IK.dac(q.x + Math.sign(qx) * 9, q.y - 8)) q.x += Math.sign(qx) * 30 * dt; }
      }
    },
    ve(g, m) { for (const d of m.ds) for (let i = 0; i < 3; i++) { const k = 1 - ((G.t * 0.8 + i / 3) % 1); g.strokeStyle = `rgba(150,240,230,${0.8 * (1 - k)})`; g.lineWidth = 1.3; g.beginPath(); g.ellipse(d.x, d.y - 2, 6 + k * 40, 2 + k * 9, 0, G.t * 4 + i, G.t * 4 + i + PI * 1.5); g.stroke(); } },
  },
  mucLoang: { // vũng mực loang rồi co: đứng trong thì chậm
    khoiTao(M, m) { m.ds = IK.diemSan(M, 10, 67 + M.so).map((d, i) => ({ ...d, lech: i * 1.3, r: 0 })); },
    buoc(m, dt) {
      const P = G.P;
      for (const d of m.ds) {
        d.r = 8 + 34 * Math.max(0, Math.sin((G.t + d.lech) * 0.9));
        if (P.dat && Math.abs(P.x - d.x) < d.r && Math.abs(P.y - d.y) < 4) { P.chamT = Math.max(P.chamT || 0, 0.15); if (Math.random() < dt * 14) IK.hat('muc', P.x, P.y - 2, '#3a2478', 2, 40, 0.4, -PI / 2, 1.2); }
        for (const q of G.mobs) if (!q.boss && !q.bay && Math.abs(q.x - d.x) < d.r && Math.abs(q.y - d.y) < 4) IK.trangThai(q, 'cham', 0.3, 0.4);
      }
    },
    ve(g, m) { for (const d of m.ds) { elip(g, '#0b0816', d.x, d.y - 1, d.r + 1.5, 4); elip(g, '#2c1c68', d.x, d.y - 1, d.r, 3); elip(g, '#6a50c8', d.x - d.r * 0.3, d.y - 2, d.r * 0.25, 1); for (let i = 0; i < 2; i++) tron(g, '#2c1c68', d.x + Math.sin(G.t * 3 + i * 3 + d.lech) * d.r * 0.6, d.y - 3 - ((G.t * 9 + i * 7) % 8), 1.4); } },
  },
});
const gan = (so, coChe, moCoChe) => Object.assign(IK.AI[so - 1], { coChe, moCoChe });
gan(16, 'khac', 'Bục tre khắc nhập, khắc xuất theo nhịp');
gan(17, 'thiRung', 'Thị rụng: đánh trúng thì hồi máu, trúng đầu thì đau');
gan(18, 'nheTrang', 'Trăng sáng thì người nhẹ, nhảy cao');
gan(19, 'trongTroi', 'Đánh trống trời để sét làm choáng quái');
gan(20, 'xoay', 'Xoáy nước hút người và quái');
gan(25, 'mucLoang', 'Vũng mực loang làm chậm chân');

// ---------- 5 phòng thử thách ----------
const bang = (g, r, chu, rong = 90, cao = 82) => { khung(g, r.x0 + 160 - rong / 2, r.san - cao, rong, 24); IK.chuVien(g, chu, r.x0 + 160, r.san - cao + 17, 11, '#3a2414'); };

// Đốt Tre: đổi chỗ cho thấp đến cao
them('dotTre', 'Xếp Đốt Tre', 'Đánh hai cây tre để đổi chỗ. Xếp từ thấp đến cao, trái sang phải.', 'Tìm cây thấp nhất, đổi nó về đầu bên trái. Rồi tới cây thấp nhì.', {
  khoiTao(r) {
    do r.dau = IK.xao([1, 2, 3, 4, 5]); while (r.dau.filter((v, i) => v === i + 1).length > 1);
    this.datLai(r);
    for (let i = 0; i < 5; i++) nut(r, 80 + i * 46, 0, 18, 30, (g, v) => {
      for (let k = 0; k < r.q[i]; k++) { const y = v.y - 9 - k * 9; o(g, '#0b0816', v.x - 6, y - 1, 12, 10); o(g, k % 2 ? '#a8c048' : '#c8d860', v.x - 5, y, 10, 8); o(g, '#f4f8a0', v.x - 6, y, 12, 1.5); }
      if (r.chon === i) IK.quang(g, v.x, v.y - 20, 26, '255,220,90', 0.8);
    }, () => {
      A.keu(300 + r.q[i] * 70, 0.12, 'triangle', 0.12, 1);
      if (r.chon < 0) { r.chon = i; return; }
      [r.q[i], r.q[r.chon]] = [r.q[r.chon], r.q[i]]; if (r.chon !== i) r.so++; r.chon = -1;
      if (r.q.every((v, k) => v === k + 1)) r.thang(); else if (r.so >= 8) r.sai('Hết lượt đổi!');
    });
  },
  datLai(r) { r.q = [...r.dau]; r.chon = -1; r.so = 0; },
  ve(g, r) { bang(g, r, `Còn ${8 - r.so} lượt`); },
});

// Lật Thẻ: tìm đủ 3 cặp
const veThe = [(g, x, y) => tron(g, '#d8453a', x, y, 6), (g, x, y) => tg(g, '#3a8a48', [[x - 7, y + 5], [x, y - 7], [x + 7, y + 5]]), (g, x, y) => tg(g, '#d8a030', [[x, y - 7], [x + 7, y], [x, y + 7], [x - 7, y]])];
them('latThe', 'Lật Thẻ', 'Đánh để lật thẻ. Tìm đủ ba cặp hình giống nhau.', 'Nhớ chỗ của thẻ vừa lật. Lật thẻ mới trước, rồi mới tìm cặp của nó.', {
  khoiTao(r) {
    this.datLai(r);
    for (let i = 0; i < 6; i++) nut(r, 76 + i * 40, 0, 22, 32, (g, v) => {
      const mo = r.mo.includes(i) || r.xongThe[i];
      khung(g, v.x - 10, v.y - 34, 20, 28, mo ? '#f4ecd0' : '#5a3a78');
      if (mo) veThe[r.the[i]](g, v.x, v.y - 20); else tron(g, '#c8a8ff', v.x, v.y - 20, 2.5);
    }, () => {
      if (r.dong > 0 || r.xongThe[i] || r.mo.includes(i)) return;
      A.phat('nhat'); r.mo.push(i);
      if (r.mo.length < 2) return;
      const [a, b] = r.mo;
      if (r.the[a] === r.the[b]) { r.xongThe[a] = r.xongThe[b] = true; r.mo = []; if (r.the.every((_, k) => r.xongThe[k])) r.thang(); }
      else r.dong = 0.9;
    });
  },
  datLai(r) { r.the = IK.xao([0, 0, 1, 1, 2, 2]); r.mo = []; r.xongThe = []; r.dong = 0; r.lan = 0; },
  buoc(r, dt) { if (r.dong > 0 && (r.dong -= dt) <= 0) { r.mo = []; if (++r.lan >= 7) r.sai('Thẻ xáo lại!'); } },
  ve(g, r) { bang(g, r, `Sai còn ${7 - r.lan}`); },
});

// Đố Số: trả lời đúng 4 câu liền
const raDe = (r) => {
  const nhan = Math.random() < 0.4, a = 2 + (Math.random() * 7 | 0), b = 2 + (Math.random() * (nhan ? 5 : 9) | 0), kq = nhan ? a * b : a + b;
  r.de = `${a} ${nhan ? '×' : '+'} ${b} = ?`; r.kq = kq;
  r.dap = IK.xao([kq, kq + 1 + (Math.random() * 3 | 0), Math.max(1, kq - 1 - (Math.random() * 3 | 0))]);
  if (new Set(r.dap).size < 3) r.dap = IK.xao([kq, kq + 2, kq + 5]);
};
them('doSo', 'Đố Số Thầy Đồ', 'Đánh vào tấm thẻ có đáp số đúng. Đúng liền bốn câu.', 'Phép cộng thì đếm tiếp từ số lớn. Phép nhân là cộng nhiều lần.', {
  khoiTao(r) {
    this.datLai(r);
    for (let i = 0; i < 3; i++) nut(r, 100 + i * 60, 0, 28, 30, (g, v) => { khung(g, v.x - 14, v.y - 30, 28, 22); IK.chuVien(g, String(r.dap[i]), v.x, v.y - 14, 12, '#3a2414'); }, () => {
      if (r.dap[i] !== r.kq) { r.sai(); return; }
      A.keu(520 + r.dung * 120, 0.15, 'triangle', 0.1, 1.2);
      if (++r.dung >= 4) r.thang(); else raDe(r);
    });
  },
  datLai(r) { r.dung = 0; raDe(r); },
  ve(g, r) { bang(g, r, r.xong ? 'Giỏi lắm!' : r.de); for (let i = 0; i < 4; i++) tron(g, i < r.dung ? '#ffd877' : '#2a2038', r.x0 + 136 + i * 16, r.san - 48, 4); },
});

// Ba Vòng Trăng: chặn đốm sáng đúng đỉnh
const lechDinh = (a) => Math.abs(((a + PI / 2) % (PI * 2) + PI * 3) % (PI * 2) - PI);
them('vongTrang', 'Ba Vòng Trăng', 'Đánh cột dưới mỗi vầng trăng lúc đốm sáng lên tới đỉnh.', 'Đánh sớm một chút, đòn cần thời gian mới tới. Vòng nào dễ thì làm trước.', {
  khoiTao(r) {
    this.datLai(r);
    for (let i = 0; i < 3; i++) nut(r, 90 + i * 70, 0, 14, 26, (g, v) => { o(g, '#0b0816', v.x - 4, v.y - 26, 8, 26); o(g, r.dung[i] ? '#ffd877' : '#8a84a8', v.x - 2.5, v.y - 24, 5, 22); }, () => {
      if (r.dung[i]) return;
      if (lechDinh(r.goc[i]) < 0.55) { r.dung[i] = true; r.goc[i] = -PI / 2; A.phat('chieng'); if (r.dung.every(Boolean)) r.thang(); }
      else r.sai('Trượt trăng rồi!');
    });
  },
  datLai(r) { r.goc = [0, 2, 4]; r.dung = [false, false, false]; },
  buoc(r, dt) { r.goc.forEach((_, i) => { if (!r.dung[i]) r.goc[i] += dt * [1.9, 2.6, 3.3][i]; }); },
  ve(g, r) {
    for (let i = 0; i < 3; i++) {
      const x = r.x0 + 90 + i * 70, y = r.san - 62;
      g.strokeStyle = '#d8d8f0'; g.lineWidth = 1.5; g.beginPath(); g.arc(x, y, 18, 0, 7); g.stroke();
      o(g, '#ffd877', x - 2, y - 24, 4, 6);
      tron(g, '#0b0816', x + Math.cos(r.goc[i]) * 18, y + Math.sin(r.goc[i]) * 18, 5.5); tron(g, r.dung[i] ? '#ffd877' : '#f4f8ff', x + Math.cos(r.goc[i]) * 18, y + Math.sin(r.goc[i]) * 18, 4);
    }
  },
});

// Gạch Hoa: đứng yên lên các ô theo đúng thứ tự đã sáng
const xO = (i) => 74 + i * 42;
them('gachHoa', 'Gạch Hoa', 'Nhớ thứ tự ô sáng, rồi đứng yên trên từng ô đúng thứ tự. Đánh chuông để xem lại.', 'Chạy ngang qua ô khác không sao, chỉ đứng yên mới tính.', {
  khoiTao(r) {
    r.chuoi = IK.xao([0, 1, 2, 3, 4, 5]).slice(0, 4);
    this.datLai(r);
    nut(r, 46, 40, 16, 18, (g, v) => IK.PV.chieng(g, v.x, v.y), () => this.datLai(r));
  },
  vaoPhong(r) { this.datLai(r); },
  datLai(r) { r.i = 0; r.xem = 0.01; r.dung = 0; r.o = -1; r.truoc = -1; },
  buoc(r, dt, trong) {
    if (r.xem > 0) { r.xem += dt; if (r.xem > 0.6 + r.chuoi.length * 0.7) r.xem = 0; return; }
    if (!trong) return;
    const P = G.P, k = P.dat && Math.abs(P.vx) < 12 && P.y > r.san - 4 ? [0, 1, 2, 3, 4, 5].findIndex((i) => Math.abs(P.x - (r.x0 + xO(i))) < 15) : -1;
    r.dung = k === r.o && k >= 0 ? r.dung + dt : 0; r.o = k;
    if (k < 0) { r.truoc = -1; return; }
    if (r.dung < 0.45 || k === r.truoc) return;
    r.truoc = k;
    if (r.chuoi[r.i] === k) { A.keu(440 + r.i * 110, 0.18, 'sine', 0.1, 1); if (++r.i >= r.chuoi.length) r.thang(); }
    else if (!r.chuoi.slice(0, r.i).includes(k)) r.sai('Sai ô rồi!');
  },
  ve(g, r) {
    const n = r.xem > 0.5 ? Math.floor((r.xem - 0.5) / 0.7) : -1;
    for (let i = 0; i < 6; i++) {
      const x = r.x0 + xO(i), sang = (r.chuoi[n] === i && (r.xem - 0.5) % 0.7 < 0.5) || r.chuoi.slice(0, r.i).includes(i);
      o(g, '#0b0816', x - 17, r.san - 3, 34, 7); o(g, sang ? '#ffd877' : '#7a6a8a', x - 15, r.san - 2, 30, 4); tron(g, sang ? '#fff8d0' : '#a898b8', x, r.san, 2);
      if (sang) IK.quang(g, x, r.san - 4, 24, '255,215,110', 0.7);
      if (r.o === i && r.dung > 0) o(g, '#a0ffd0', x - 15, r.san - 6, 30 * Math.min(1, r.dung / 0.45), 2);
    }
    bang(g, r, r.xem > 0 ? 'Nhìn kỹ…' : `${r.i} / ${r.chuoi.length}`);
  },
});
IK.PHONG_MOI = ['dotTre', 'latThe', 'doSo', 'vongTrang', 'gachHoa'];
})();
