// Đợt 2: 5 cơ chế cho ải 26-30 và 5 phòng giải đố nữa.
(() => {
'use strict';
const IK = window.IK, G = IK.G, O = IK.O;
const A = IK.Am;
const { them, nut, o, tron, tg, khung } = IK.PHONG_TOOL;
const elip = (g, c, x, y, rx, ry) => { g.fillStyle = c; g.beginPath(); g.ellipse(x, y, Math.max(0, rx), Math.max(0, ry), 0, 0, 7); g.fill(); };

Object.assign(IK.COCHE, {
  muaTen: { // mưa tên: vạch đỏ báo trước rồi tên trút xuống
    khoiTao(M, m) { m.t = 2.5; m.ds = []; },
    buoc(m, dt) {
      const P = G.P;
      m.t -= dt;
      if (m.t <= 0) { m.t = IK.rnd(3, 4.4); const x = P.x + IK.rnd(-30, 30); for (let i = -1; i <= 1; i++) m.ds.push({ x: x + i * 44, y: P.y, t: 0.9 + Math.abs(i) * 0.2 }); A.phat('cungBan'); }
      for (const q of m.ds) {
        q.t -= dt;
        if (q.t > 0 || q.xong) continue;
        q.xong = true;
        if (Math.abs(P.x - q.x) < 16 && Math.abs(P.y - q.y) < 40 && P.ne <= 0) IK.dau({ sat: 9, loai: 'moi', tuX: q.x + 1 });
        for (const w of G.mobs) if (!w.boss && w.hp > 0 && Math.abs(w.x - q.x) < 18 && Math.abs(w.y - q.y) < 30) IK.danh(w, { sat: 14, src: 'moi' });
        IK.hat('manh', q.x, q.y - 3, '#d8b860', 8, 80, 0.4);
      }
      m.ds = m.ds.filter((q) => q.t > -0.4);
    },
    veTren(g, m) {
      for (const q of m.ds) {
        if (q.t > 0) { g.fillStyle = `rgba(255,90,50,${0.25 + 0.2 * Math.sin(G.t * 20)})`; g.fillRect(q.x - 16, q.y - 3, 32, 3); }
        if (q.t < 0.25) for (let i = -2; i <= 2; i++) { const y = q.y - Math.max(0, q.t) * 500 - (i & 1) * 9; o(g, '#f0d890', q.x + i * 6, y - 16, 1.6, 16); tg(g, '#f0f4ff', [[q.x + i * 6 - 2, y - 3], [q.x + i * 6 + 0.8, y + 3], [q.x + i * 6 + 3.6, y - 3]]); }
      }
    },
  },
  toOng: { // tổ ong: đánh vào thì ong bay ra đốt quái quanh đó
    khoiTao(M, m) {
      m.ds = IK.diemSan(M, 7, 71 + M.so).map((d) => ({ ...d, y: d.y - 34, con: 0, cho: 0, nhip: 0 }));
      for (const d of m.ds) IK.themVat({ x: d.x, y: d.y + 9, w: 18, h: 20, hp: 1, batTu: true,
        ve(g) { o(g, '#4a3018', d.x - 0.5, d.y - 22, 1.5, 12); elip(g, '#0b0816', d.x, d.y - 1, 10, 12); elip(g, d.cho > 0 ? '#8a7048' : '#d8a030', d.x, d.y - 1, 8.8, 10.8); for (let i = -2; i <= 2; i++) o(g, '#8a5a18', d.x - 7, d.y - 1 + i * 4, 14, 1); elip(g, '#281400', d.x, d.y + 3, 2.4, 2.8); },
        khiTrung() { if (d.cho > 0) return; d.cho = 9; d.con = 5; d.nhip = 0; A.phat('H'); IK.hat('manh', d.x, d.y, '#ffd040', 10, 80, 0.5); } });
    },
    buoc(m, dt) {
      for (const d of m.ds) {
        d.cho -= dt;
        if (d.con <= 0) continue;
        d.con -= dt; d.nhip -= dt;
        if (d.nhip > 0) continue;
        d.nhip = 0.5;
        for (const q of IK.trongVung(d.x, d.y + 20, 90)) { IK.danh(q, { sat: q.boss ? 3 : 7, src: 'moi', khongKB: true }); IK.hat('sao', q.x, q.y - q.h / 2, '#ffd040', 5, 60, 0.3); }
      }
    },
    veTren(g, m) { for (const d of m.ds) if (d.con > 0) for (let i = 0; i < 14; i++) { const a = G.t * (3 + i % 3) + i * 1.7, r = 14 + (i * 13) % 56, x = d.x + Math.cos(a) * r, y = d.y + 14 + Math.sin(a * 1.6) * r * 0.45; o(g, '#281800', x - 1.5, y - 1, 3, 2); o(g, '#ffe040', x - 0.5, y - 1, 1, 2); o(g, 'rgba(255,255,255,.7)', x - 1, y - 2.4, 2, 1.2); } },
  },
  gachLun: { // gạch mục: đạp lên một lúc thì sập, lát sau mọc lại
    khoiTao(M, m) { m.ds = IK.cacCho(M, 12, 77 + M.so).map((d) => ({ ...d, co: true, t: 0, hoi: 0 })); for (const d of m.ds) IK.datTam(M, d, 2); },
    buoc(m, dt) {
      const P = G.P;
      for (const d of m.ds) {
        const x = d.tx * O, y = d.ty * O, dung = d.co && P.dat && P.x > x - 5 && P.x < x + 53 && Math.abs(P.y - y) < 3;
        if (d.co && (dung || d.t > 0)) { d.t += dt; if (d.t > 0.8) { d.co = false; d.t = 0; d.hoi = 3; IK.datTam(G.M, d, 0); IK.hat('manh', x + 24, y + 3, '#c06038', 14, 80, 0.6); A.phat('chanDa'); } }
        else if (!d.co && (d.hoi -= dt) <= 0 && !(P.x > x - 6 && P.x < x + 54 && P.y > y && P.y - 28 < y + 16)) { d.co = true; IK.datTam(G.M, d, 2); IK.hat('bui', x + 24, y, '#e8a070', 8, 40, 0.4); }
      }
    },
    ve(g, m) {
      for (const d of m.ds) {
        const x = d.tx * O, y = d.ty * O, rung = d.t > 0 ? Math.sin(G.t * 50) * 1.2 : 0;
        if (!d.co) { g.globalAlpha = 0.2; o(g, '#e8a070', x, y, 48, 2); g.globalAlpha = 1; continue; }
        for (let i = 0; i < 3; i++) { o(g, '#0b0816', x + i * 16 - 0.5 + rung, y - 1, 17, 9); o(g, '#b85430', x + i * 16 + 0.5 + rung, y, 15, 7); o(g, '#e8905c', x + i * 16 + 0.5 + rung, y, 15, 1.6); if (d.t > 0.3) o(g, '#280c04', x + i * 16 + 6 + rung, y, 1.4, 7); }
      }
    },
  },
  suoiPhun: { // cột nước phun theo nhịp, nâng người lên cao
    khoiTao(M, m) { m.ds = IK.diemSan(M, 9, 83 + M.so).map((d, i) => ({ ...d, lech: i * 0.9, manh: 0 })); },
    buoc(m, dt) {
      const P = G.P;
      for (const d of m.ds) {
        const p = (G.t + d.lech) % 4;
        const moi = p > 2.4 ? 1 : 0;
        if (moi && !d.manh && Math.abs(d.x - P.x) < 160) A.phat('nuoc');
        d.manh = moi; d.sap = p > 1.8 && !moi;
        if (d.manh && Math.abs(P.x - d.x) < 14 && P.y <= d.y + 2 && P.y > d.y - 120) { P.vy = -250; P.dat = false; P.bayT = G.t + 0.2; P.nhay2 = true; }
      }
    },
    veTren(g, m) {
      for (const d of m.ds) {
        elip(g, '#2c6478', d.x, d.y - 1, 13, 3);
        if (d.sap) for (let i = 0; i < 4; i++) tron(g, '#c8f0ff', d.x - 7 + i * 5, d.y - 3 - Math.abs(Math.sin(G.t * 12 + i)) * 5, 1.6);
        if (!d.manh) continue;
        g.fillStyle = 'rgba(150,220,255,.45)'; g.fillRect(d.x - 10, d.y - 112, 20, 112);
        g.fillStyle = 'rgba(230,250,255,.8)'; for (let i = 0; i < 12; i++) g.fillRect(d.x - 8 + (i * 7) % 16, d.y - ((G.t * 240 + i * 23) % 112) - 8, 1.6, 9);
        elip(g, '#e0f8ff', d.x, d.y - 112, 15 + Math.sin(G.t * 18) * 2, 5);
      }
    },
  },
  bongQue: { // vệt trăng qua lại: đứng trong đó thì hồi máu
    khoiTao(M, m) { m.ds = IK.diemSan(M, 6, 89 + M.so).map((d, i) => ({ ...d, goc: d.x, lech: i * 2 })); m.t = 0; },
    buoc(m, dt) {
      const P = G.P;
      m.t -= dt;
      for (const d of m.ds) {
        d.x = d.goc + Math.sin(G.t * 0.7 + d.lech) * 44;
        if (m.t <= 0 && Math.abs(P.x - d.x) < 18 && Math.abs(P.y - d.y) < 40) { m.t = 1.2; IK.hoiMau(2, true); IK.hat('sao', P.x, P.y - 20, '#fff4b0', 6, 40, 0.5); A.keu(1046, 0.2, 'sine', 0.04, 1.2); }
      }
    },
    veTren(g, m) { for (const d of m.ds) { g.fillStyle = 'rgba(255,244,176,.16)'; g.beginPath(); g.moveTo(d.x - 8, d.y - 130); g.lineTo(d.x + 8, d.y - 130); g.lineTo(d.x + 20, d.y); g.lineTo(d.x - 20, d.y); g.fill(); elip(g, 'rgba(255,244,176,.55)', d.x, d.y - 1, 19, 3); for (let i = 0; i < 4; i++) tron(g, '#fffce0', d.x - 12 + i * 8, d.y - 8 - (G.t * 16 + i * 19) % 60, 0.9); } },
  },
});

// ---------- 5 phòng giải đố ----------
const bang = (g, r, chu, rong = 100) => { khung(g, r.x0 + 160 - rong / 2, r.san - 84, rong, 22); IK.chuVien(g, chu, r.x0 + 160, r.san - 68, 10, '#3a2414'); };
const the = (g, v, chu, nen = '#e9dfc0', rong = 30) => { khung(g, v.x - rong / 2, v.y - 26, rong, 20, nen); IK.chuVien(g, chu, v.x, v.y - 12, 8, '#3a2414'); };

// Đá Số: nhớ vị trí các số rồi đánh theo thứ tự
them('daSo', 'Nhớ Đá Số', 'Nhớ số trên từng hòn đá. Số úp xuống thì đánh từ 1 đến 6.', 'Chỉ cần nhớ 1, 2, 3 trước. Đúng tới đâu đá giữ sáng tới đó.', {
  khoiTao(r) {
    this.datLai(r);
    for (let i = 0; i < 6; i++) nut(r, 74 + i * 40, 0, 20, 24, (g, v) => {
      const hien = r.xem > 0 || r.q[i] < r.ke;
      IK.PV.da(g, v.x, v.y, hien ? r.q[i] : '?');
    }, () => {
      if (r.xem > 0 || r.q[i] < r.ke) return;
      if (r.q[i] !== r.ke) return r.sai('Sai thứ tự!');
      A.keu(360 + r.ke * 80, 0.14, 'triangle', 0.1, 1.1);
      if (++r.ke > 6) r.thang();
    });
  },
  vaoPhong(r) { r.xem = 4; },
  datLai(r) { r.q = IK.xao([1, 2, 3, 4, 5, 6]); r.ke = 1; r.xem = 4; },
  buoc(r, dt) { r.xem -= dt; },
  ve(g, r) { bang(g, r, r.xem > 0 ? `Nhớ đi! ${Math.ceil(r.xem)}` : `Tìm số ${Math.min(6, r.ke)}`); },
});

// Đong Nước: hai gáo 5 và 3, lấy đúng 4
them('dongNuoc', 'Đong Nước', 'Có gáo 5 và gáo 3. Đong sao cho gáo 5 còn đúng 4 bát.', 'Đầy gáo 5, sang gáo 3, đổ gáo 3, sang tiếp, đầy gáo 5 rồi sang lần nữa.', {
  khoiTao(r) {
    this.datLai(r);
    const lam = (f) => () => { f(); r.so++; A.phat('nuoc'); if (r.a === 4) r.thang(); else if (r.so >= 12) r.sai('Cạn nước rồi!'); };
    [['Đầy 5', () => { r.a = 5; }], ['Đầy 3', () => { r.b = 3; }], ['Đổ 5', () => { r.a = 0; }], ['Đổ 3', () => { r.b = 0; }], ['5 → 3', () => { const n = Math.min(r.a, 3 - r.b); r.a -= n; r.b += n; }], ['3 → 5', () => { const n = Math.min(r.b, 5 - r.a); r.b -= n; r.a += n; }]]
      .forEach(([chu, f], i) => nut(r, 66 + i * 42, 0, 30, 26, (g, v) => the(g, v, chu, i > 3 ? '#c8e0e8' : '#e9dfc0', 34), lam(f)));
  },
  datLai(r) { r.a = 0; r.b = 0; r.so = 0; },
  ve(g, r) {
    for (const [x, max, co] of [[120, 5, r.a], [190, 3, r.b]]) {
      const cao = max * 7;
      o(g, '#0b0816', r.x0 + x - 13, r.san - 36 - cao, 26, cao + 3); o(g, '#3a2c48', r.x0 + x - 11, r.san - 35 - cao, 22, cao); o(g, '#60b8e8', r.x0 + x - 11, r.san - 35 - co * 7, 22, co * 7);
      for (let i = 1; i < max; i++) o(g, 'rgba(255,255,255,.35)', r.x0 + x - 11, r.san - 35 - i * 7, 6, 1);
      IK.chuVien(g, `${co}/${max}`, r.x0 + x + 27, r.san - 38, 9, '#c8f0ff');
    }
    IK.chuVien(g, `Lượt còn ${12 - r.so}`, r.x0 + 160, r.san - 86, 8, '#ffd877');
  },
});

// Khóa Ba Số: suy luận từ số đúng chỗ, sai chỗ
them('khoaSo', 'Khóa Ba Số', 'Ba số khác nhau từ 1 đến 6. Đánh ô để đổi số, đánh chuông để thử.', '"Đúng chỗ" là số và vị trí đều đúng. "Lệch" là có số đó nhưng ở ô khác.', {
  khoiTao(r) {
    this.datLai(r);
    for (let i = 0; i < 3; i++) nut(r, 100 + i * 46, 0, 26, 28, (g, v) => { khung(g, v.x - 13, v.y - 28, 26, 22); IK.chuVien(g, String(r.q[i]), v.x, v.y - 13, 12, '#3a2414'); }, () => { r.q[i] = r.q[i] % 6 + 1; A.phat('nhat'); });
    nut(r, 252, 0, 18, 24, (g, v) => IK.PV.chieng(g, v.x, v.y - 4), () => {
      let dung = 0, lech = 0;
      r.q.forEach((v, i) => { if (r.ma[i] === v) dung++; else if (r.ma.includes(v)) lech++; });
      A.phat('chieng');
      if (dung === 3) return r.thang();
      r.nk.push(`${r.q.join(' ')}  →  ${dung} đúng chỗ, ${lech} lệch`);
      if (r.nk.length >= 8) r.sai('Khóa đổi mã!');
    });
  },
  datLai(r) { r.ma = IK.xao([1, 2, 3, 4, 5, 6]).slice(0, 3); r.q = [1, 2, 3]; r.nk = []; },
  ve(g, r) {
    const ds = r.nk.slice(-4);
    khung(g, r.x0 + 84, r.san - 106, 152, 58, '#2a2038');
    IK.chuVien(g, `Còn ${8 - r.nk.length} lần thử`, r.x0 + 160, r.san - 96, 7, '#ffd877');
    ds.forEach((s, i) => IK.chuVien(g, s, r.x0 + 160, r.san - 85 + i * 10, 7, '#e8e0ff'));
  },
});

// Qua Sông: đưa sói, dê, rau sang bờ phải
const VAT = ['Sói', 'Dê', 'Rau'];
them('quaSong', 'Đò Qua Sông', 'Đưa Sói, Dê, Rau sang bờ phải. Đò chở một thứ. Đừng để Sói với Dê, Dê với Rau ở lại một mình.', 'Chở Dê trước. Lúc cần thì chở Dê quay về.', {
  khoiTao(r) {
    this.datLai(r);
    VAT.forEach((ten, i) => nut(r, 74 + i * 38, 0, 26, 28, (g, v) => the(g, v, ten, r.bo[i] === r.do ? '#e9dfc0' : '#5a5068'), () => {
      if (r.bo[i] !== r.do) return;
      A.phat('nhat'); r.cho_ = r.cho_ === i ? -1 : i;
    }));
    nut(r, 236, 0, 34, 28, (g, v) => the(g, v, 'Chèo', '#c8e0e8', 36), () => {
      r.do ^= 1; if (r.cho_ >= 0) r.bo[r.cho_] = r.do; r.cho_ = -1; r.so++; A.phat('nuoc');
      const vang = (i) => r.bo[i] !== r.do;
      if (r.bo.every((b) => b === 1)) return r.thang();
      if (vang(0) && vang(1) && r.bo[0] === r.bo[1]) return r.sai('Sói ăn mất Dê!');
      if (vang(1) && vang(2) && r.bo[1] === r.bo[2]) r.sai('Dê ăn mất Rau!');
    });
  },
  datLai(r) { r.bo = [0, 0, 0]; r.do = 0; r.cho_ = -1; r.so = 0; },
  ve(g, r) {
    const x = r.x0, y = r.san;
    o(g, '#1c4860', x + 92, y - 62, 136, 16); for (let i = 0; i < 6; i++) o(g, '#80c8e0', x + 96 + i * 22 + Math.sin(G.t * 2 + i) * 4, y - 56 + (i % 2) * 5, 10, 1.4);
    const dx = x + (r.do ? 200 : 120);
    tg(g, '#8a5c34', [[dx - 22, y - 56], [dx + 22, y - 56], [dx + 14, y - 46], [dx - 14, y - 46]]);
    if (r.cho_ >= 0) IK.chuVien(g, VAT[r.cho_], dx, y - 59, 8, '#ffd877');
    VAT.forEach((ten, i) => { if (i !== r.cho_) IK.chuVien(g, ten, x + (r.bo[i] ? 256 : 62), y - 74 + i * 11, 8, ['#c8c0d8', '#fff0d0', '#a8e070'][i]); });
    IK.chuVien(g, 'Bờ trái', x + 62, y - 88, 8, '#ffd877'); IK.chuVien(g, 'Bờ phải', x + 256, y - 88, 8, '#ffd877');
  },
});

// Tháp Đĩa: chuyển 3 đĩa sang cọc phải
them('thapDia', 'Xếp Tháp Đĩa', 'Chuyển cả ba đĩa sang cọc phải. Đĩa to không được nằm trên đĩa nhỏ.', 'Đĩa nhỏ sang phải, đĩa vừa vào giữa, đĩa nhỏ vào giữa, rồi đĩa to sang phải.', {
  khoiTao(r) {
    this.datLai(r);
    for (let i = 0; i < 3; i++) nut(r, 90 + i * 70, 0, 40, 34, (g, v) => {
      o(g, '#0b0816', v.x - 3, v.y - 40, 6, 40); o(g, i === 2 ? '#e0b24c' : '#8a5c34', v.x - 2, v.y - 39, 4, 39); o(g, '#0b0816', v.x - 24, v.y - 4, 48, 5); o(g, '#6a4428', v.x - 23, v.y - 3, 46, 3);
      r.coc[i].forEach((n, k) => { const w = 14 + n * 10, y = v.y - 11 - k * 8 - (r.cam === i && k === r.coc[i].length - 1 ? 10 : 0); o(g, '#0b0816', v.x - w / 2 - 1, y - 1, w + 2, 9); o(g, ['#d8453a', '#3a8ad8', '#4aa858'][n - 1], v.x - w / 2, y, w, 7); });
    }, () => {
      if (r.cam < 0) { if (r.coc[i].length) { r.cam = i; A.phat('nhat'); } return; }
      const tu = r.coc[r.cam], den = r.coc[i];
      if (r.cam !== i) {
        if (den.length && den[den.length - 1] < tu[tu.length - 1]) { r.cam = -1; return r.sai('Đĩa to đè đĩa nhỏ!'); }
        den.push(tu.pop()); r.so++; A.phat('chanDa');
      }
      r.cam = -1;
      if (r.coc[2].length === 3) r.thang(); else if (r.so >= 12) r.sai('Quá số bước!');
    });
  },
  datLai(r) { r.coc = [[3, 2, 1], [], []]; r.cam = -1; r.so = 0; },
  ve(g, r) { bang(g, r, `Còn ${12 - r.so} bước`, 80); },
});
IK.PHONG_MOI.push('daSo', 'dongNuoc', 'khoaSo', 'quaSong', 'thapDia');
})();
