// 12 phòng đặc biệt: qua phòng bằng trí và khéo. Mọi thao tác là đánh, chạy, nhảy nên hai hồn nào cũng giải được.
(() => {
'use strict';
const IK = window.IK;
const G = IK.G;
const O = IK.O;
const { kep } = IK;

const P12 = IK.PHONGDB = [];
const them = (id, ten, huong, goiY, def) => P12.push({ id, ten, huong, goiY, ...def });

const o = (g, c, x, y, w, h) => { g.fillStyle = c; g.fillRect(x, y, w, h); };
const tron = (g, c, x, y, r) => { g.fillStyle = c; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); };
const tg = (g, c, pts) => { g.fillStyle = c; g.beginPath(); pts.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.fill(); };
const khung = (g, x, y, w, h, nen = '#e9dfc0') => { o(g, '#0b0816', x - 2, y - 2, w + 4, h + 4); o(g, '#8a5c34', x - 1, y - 1, w + 2, h + 2); o(g, nen, x + 1, y + 1, w - 2, h - 2); };

// vật đánh được trong phòng: mỗi lần đánh chỉ tính một lần
const nut = (r, x, y, w, h, ve, fn) => IK.themVat({ x: r.x0 + x, y: r.san - y, w, h, hp: 1, batTu: true, ve, khiTrung(v) { if (r.cho > 0 || r.xong) return; r.cho = 0.32; fn(v); } });
const dat = (r, tx, ty, n, v = 2) => { for (let i = 0; i < n; i++) { const k = (r.y0 / O + ty) * G.M.cot + r.x0 / O + tx + i; v ? G.M.tam.set(k, v) : G.M.tam.delete(k); } };
const veSan = (g, r, tx, ty, n) => { const x = r.x0 + tx * O, y = r.y0 + ty * O; const w = n * O; for (const d of [5, w - 6]) { o(g, '#0b0816', x + d - 1.5, y + 5, 4, 8); o(g, '#6a4428', x + d - 0.5, y + 5, 2, 7); } o(g, '#0b0816', x - 1, y - 1, w + 2, 8); o(g, '#7a5434', x, y, w, 6); o(g, '#c29a6a', x, y, w, 1.2); o(g, '#4a2c1c', x, y + 4.8, w, 1.2); for (let i = 0; i < n; i++) { const a = x + i * O; o(g, '#2e1e1c', a + 15.2, y, 0.8, 6); o(g, '#5a3a24', a + 3, y + 2.6, 7, 0.6); o(g, '#e8c060', a + 1.5, y + 2, 1.3, 1.3); o(g, '#e8c060', a + 12.5, y + 2, 1.3, 1.3); } };

IK.taoPhongDB = (M, id) => {
  const def = P12.find((p) => p.id === id), p = M.phongDo;
  const r = { def, x0: p.x0, y0: p.y0, x1: p.x1, san: p.y0 + 10 * O, sai_: 0, xong: false, vao: false, t: 0, cho: 0, goiY: false, loi: '', loiT: 0 };
  r.sai = (s = 'Chưa đúng!') => { r.sai_++; r.loi = s; r.loiT = 1.6; IK.Am.phat('sai'); IK.rungMan(2); def.datLai?.(r); };
  r.thang = () => { if (r.xong) return; r.xong = true; IK.Am.phat('cong'); IK.loe('#ffd877', 0.1); IK.vong(r.x0 + 160, r.san - 60, '#ffd877', 150, 6, 0.8); IK.hat('sao', r.x0 + 160, r.san - 60, '#ffd877', 40, 120, 1.2); G.M.cong.khoa = false; IK.Game?.thuongPhong(); };
  r.boQua = () => { r.xong = true; r.boRoi = true; G.M.cong.khoa = false; def.datLai?.(r); IK.Am.phat('cong'); };
  M.cong.khoa = true;
  def.khoiTao(r);
  return r;
};
IK.buocPhongDB = (r, dt) => {
  const P = G.P;
  const trong = P.x > r.x0 + 10 && P.x < r.x1 - 10 && P.y > r.y0 && P.y <= r.san + 2;
  if (trong && !r.vao) { r.vao = true; IK.Am.phat('chieng'); G.tenTrum = { ten: r.def.ten, t: 2.2, phu: r.def.huong }; r.def.vaoPhong?.(r); }
  r.trong = trong;
  r.cho -= dt; r.loiT -= dt;
  if (r.xong || !r.vao) return;
  r.t += dt;
  r.def.buoc?.(r, dt, trong);
  // bảng chỉ dẫn ở góc phòng: gợi ý hoặc bỏ qua
  if (trong && Math.abs(P.x - (r.x0 + 30)) < 16 && P.y > r.san - 20) {
    if (r.sai_ >= 3) G.nutTT.push({ ten: 'Bỏ qua', fn: () => r.boQua() });
    else if (!r.goiY) G.nutTT.push({ ten: `Gợi ý (${IK.GIA.goiY} nguyền hồn)`, fn: () => { if (IK.Save.traHon(IK.GIA.goiY)) { r.goiY = true; IK.Am.phat('nhat'); } else IK.chu(P.x, P.y - 48, 'Không đủ nguyền hồn', '#ff8a8a'); } });
  }
};
IK.vePhongDB = (g, r) => {
  const x = r.x0 + 30, y = r.san;
  o(g, '#0b0816', x - 2.5, y - 22, 5, 22); o(g, '#7a4c30', x - 1.5, y - 22, 3, 22); o(g, '#0b0816', x - 7, y - 3, 14, 3); IK.PV.bang(g, x - 11, y - 34, 22, 15, r.sai_ >= 3 ? '#ffd877' : '#e9dfc0'); IK.chuVien(g, r.sai_ >= 3 ? '»' : '?', x, y - 22.5, 11, '#8a2430');
  r.def.ve(g, r);
};
IK.veTrenPhongDB = (g, r) => {
  if (!r.trong || r.xong) return;
  r.def.veTren?.(g, r);
  const cx = G.cam + G.V / 2;
  IK.chuVien(g, r.def.huong, cx, G.camY + 30, 8, '#e8e0ff');
  if (r.goiY) IK.chuVien(g, r.def.goiY, cx, G.camY + 41, 8, '#ffd877');
  if (r.sai_) IK.chuVien(g, `Sai ${r.sai_} lần${r.sai_ >= 3 ? ' — ra bảng góc trái để bỏ qua' : ''}`, cx, G.camY + (r.goiY ? 52 : 41), 8, '#ff9a8a');
  if (r.loiT > 0) IK.chuVien(g, r.loi, cx, r.san - 80, 14, '#ff6a5a');
};

IK.PHONG_TOOL = { them, nut, dat, veSan, khung, o, tron, tg };

// ---------- 1. Gõ Trống ----------
const MAU_TRONG = ['#d8453a', '#3a8ad8', '#4aa858', '#d8a030'];
them('trong', 'Gõ Trống', 'Nghe rồi đánh trống đúng thứ tự. Đánh chiêng để nghe lại.', 'Nhìn số trên đầu trống khi nó sáng: đánh theo đúng thứ tự đó.', {
  khoiTao(r) {
    r.chuoi = Array.from({ length: 5 }, () => Math.random() * 4 | 0); r.i = 0; r.phat = -1; r.sang = [0, 0, 0, 0];
    for (let i = 0; i < 4; i++) nut(r, 92 + i * 56, 0, 26, 30, (g, v) => {
      const k = r.sang[i] > 0 ? 1.12 : 1;
      IK.PV.trong(g, v.x, v.y, MAU_TRONG[i], k, r.sang[i] > 0);
      IK.chuVien(g, String(i + 1), v.x, v.y - 15, 9, '#3a2414');
      if (r.sang[i] > 0) IK.quang(g, v.x, v.y - 18, 34, IK.rgb(MAU_TRONG[i]), 0.8);
    }, () => { if (r.phat >= 0) return; this.keu(r, i); if (r.chuoi[r.i] === i) { if (++r.i >= r.chuoi.length) r.thang(); } else r.sai(); });
    nut(r, 62, 34, 16, 18, (g, v) => IK.PV.chieng(g, v.x, v.y), () => this.datLai(r));
  },
  keu(r, i) { r.sang[i] = 0.3; IK.Am.keu([196, 247, 294, 392][i], 0.35, 'triangle', 0.14, 0.8); },
  vaoPhong(r) { this.datLai(r); },
  datLai(r) { r.i = 0; r.phat = 0; r.tp = 1.4; },
  buoc(r, dt) {
    for (let i = 0; i < 4; i++) r.sang[i] -= dt;
    if (r.phat >= 0) { r.tp -= dt; if (r.tp <= 0) { if (r.phat >= r.chuoi.length) r.phat = -1; else { this.keu(r, r.chuoi[r.phat++]); r.tp = 0.6; } } }
  },
  ve(g, r) { for (let i = 0; i < r.chuoi.length; i++) tron(g, i < r.i ? '#ffd877' : '#2a2038', r.x0 + 128 + i * 16, r.san - 76, 4); },
});

// ---------- 2. Thắp Đèn ----------
them('den', 'Thắp Đèn', 'Thắp đèn giống hình trên tường. Đánh một đèn thì hai đèn bên cũng đổi.', 'Đi từ trái sang: đèn nào sai thì đánh đèn ngay bên phải nó.', {
  khoiTao(r) {
    const lat = (a, i) => { for (const j of [i - 1, i, i + 1]) if (j >= 0 && j < 5) a[j] ^= 1; };
    r.lat = lat; r.dau = [0, 0, 0, 0, 0]; r.dich = [0, 0, 0, 0, 0];
    for (const i of IK.xao([0, 1, 2, 3, 4]).slice(0, 3)) lat(r.dich, i);
    r.den = [...r.dau]; r.so = 0;
    for (let i = 0; i < 5; i++) nut(r, 72 + i * 48, 0, 18, 30, (g, v) => {
      IK.PV.den(g, v.x, v.y, r.den[i]);
    }, () => { lat(r.den, i); IK.Am.phat('H'); r.so++; if (r.den.every((v, j) => v === r.dich[j])) r.thang(); else if (r.so >= 14) r.sai('Đèn tắt hết!'); });
  },
  datLai(r) { r.den = [...r.dau]; r.so = 0; },
  ve(g, r) { IK.PV.bang(g, r.x0 + 106, r.san - 92, 108, 30); for (let i = 0; i < 5; i++) { IK.PV.denMau(g, r.x0 + 120 + i * 20, r.san - 77, r.dich[i]); } IK.chuVien(g, `Lượt còn ${14 - r.so}`, r.x0 + 160, r.san - 52, 7, '#c8c0e0'); },
});

// ---------- 3. Đá Cân ----------
them('can', 'Đá Cân', 'Đánh hoặc đẩy đá lên đĩa cân cho đúng số cân.', 'Chọn các hòn cộng lại đúng bằng số trên cân, đừng để thừa.', {
  khoiTao(r) {
    r.nang = [1, 2, 3, 5]; const chon = IK.xao([0, 1, 2, 3]).slice(0, 2 + (Math.random() * 2 | 0)); r.dich = chon.reduce((s, i) => s + r.nang[i], 0);
    r.da = r.nang.map((w, i) => ({ w, x: 66 + i * 32, v: 0 })); r.yen = 0;
    for (const d of r.da) d.vat = nut(r, d.x, 0, 18, 18, (g, v) => IK.PV.da(g, v.x, v.y, d.w), () => { d.v = G.P.dir * 150; IK.Am.phat('chanDa'); });
  },
  datLai(r) { r.da.forEach((d, i) => { d.x = 66 + i * 32; d.v = 0; d.vat.x = r.x0 + d.x; }); r.yen = 0; },
  buoc(r, dt) {
    const P = G.P;
    let tong = 0, dong = false;
    for (const d of r.da) {
      if (P.y > r.san - 8 && Math.abs(P.x - (r.x0 + d.x)) < 13 && Math.abs(P.vx) > 30) d.v = P.vx * 0.7;
      d.x = kep(d.x + d.v * dt, 50, 300); d.v *= Math.pow(0.03, dt); d.vat.x = r.x0 + d.x;
      if (Math.abs(d.v) > 8) dong = true;
      if (d.x > 212 && d.x < 292) tong += d.w;
    }
    r.tong = tong;
    r.yen = dong ? 0 : r.yen + dt;
    if (r.yen > 0.9) { if (tong === r.dich) r.thang(); else if (tong > r.dich) r.sai('Cân lệch rồi!'); }
  },
  ve(g, r) {
    const x = r.x0 + 252, k = Math.min(1, (r.tong || 0) / r.dich);
    IK.PV.can(g, x, r.san, k);
    IK.PV.bang(g, x - 24, r.san - 100, 48, 24); IK.chuVien(g, `${r.tong || 0} / ${r.dich}`, x, r.san - 83, 12, k === 1 ? '#2a8a3a' : '#8a2430');
    
  },
});

// ---------- 4. Ghép Tranh ----------
let tranh = null;
function veTranh() { // gà trống kiểu Đông Hồ
  const [cv, g] = IK.tam(200, 120);
  g.scale(2, 2);
  o(g, '#e8d8a8', 0, 0, 100, 60); o(g, '#c0342c', 2, 2, 96, 2); o(g, '#c0342c', 2, 56, 96, 2);
  tron(g, '#e8602c', 80, 16, 9);
  for (const [c, x, y] of [['#2a6a48', 14, 16], ['#1c4a8a', 10, 26], ['#c0342c', 16, 34]]) { g.strokeStyle = c; g.lineWidth = 5; g.beginPath(); g.moveTo(38, 36); g.quadraticCurveTo(x, y - 8, x, y + 16); g.stroke(); }
  g.fillStyle = '#c87830'; g.beginPath(); g.ellipse(48, 37, 18, 12, 0, 0, 7); g.fill();
  tg(g, '#d8a030', [[52, 34], [62, 14], [72, 18], [64, 40]]); tron(g, '#d8a030', 67, 17, 7);
  tg(g, '#c0342c', [[62, 12], [65, 4], [68, 10], [72, 5], [73, 13]]); tg(g, '#8a5418', [[73, 16], [82, 19], [72, 21]]); tron(g, '#181018', 69, 15, 1.6);
  o(g, '#8a5418', 43, 47, 3, 9); o(g, '#8a5418', 55, 47, 3, 9); o(g, '#3a8a48', 4, 52, 92, 4);
  g.fillStyle = '#e8c890'; g.beginPath(); g.ellipse(46, 38, 9, 6, 0.3, 0, 7); g.fill();
  return cv;
}
them('tranh', 'Ghép Tranh', 'Nhặt đủ 5 mảnh, rồi đánh hai mảnh để đổi chỗ.', 'Nhìn tranh mẫu nhỏ: ghép đuôi bên trái, đầu gà bên phải.', {
  khoiTao(r) {
    tranh ||= veTranh();
    r.manh = [[80, 0], [130, 52], [190, 0], [250, 52], [285, 0]].map(([x, y]) => ({ x, y, co: false }));
    dat(r, 7, 7, 3); dat(r, 14, 7, 3);
    do r.thu = IK.xao([0, 1, 2, 3, 4]); while (r.thu.every((v, i) => v === i));
    r.chon = -1; r.so = 0; r.du = false;
    for (let i = 0; i < 5; i++) nut(r, 80 + i * 44, 0, 30, 34, (g, v) => {
      if (!r.du) return;
      const n = r.thu[i];
      IK.PV.giaManh(g, v.x, v.y, r.chon === i);
      g.drawImage(tranh, n * 40, 0, 40, 120, v.x - 10, v.y - 43, 20, 30);
    }, () => { if (!r.du) return; IK.Am.phat('nhat'); if (r.chon < 0) r.chon = i; else { [r.thu[i], r.thu[r.chon]] = [r.thu[r.chon], r.thu[i]]; r.chon = -1; r.so++; if (r.thu.every((v, j) => v === j)) r.thang(); else if (r.so >= 9) r.sai('Tranh rối quá!'); } });
  },
  datLai(r) { if (r.xong) return; do r.thu = IK.xao([0, 1, 2, 3, 4]); while (r.thu.every((v, i) => v === i)); r.chon = -1; r.so = 0; },
  buoc(r) {
    if (r.du) return;
    for (const m of r.manh) if (!m.co && Math.abs(G.P.x - (r.x0 + m.x)) < 12 && Math.abs(G.P.y - 14 - (r.san - m.y - 8)) < 22) { m.co = true; IK.Am.phat('nhat'); IK.hat('sao', r.x0 + m.x, r.san - m.y - 8, '#ffd877', 12, 60, 0.6); }
    r.du = r.manh.every((m) => m.co);
  },
  ve(g, r) {
    tranh ||= veTranh();
    khung(g, r.x0 + 135, r.san - 100, 50, 30); g.drawImage(tranh, r.x0 + 136, r.san - 99, 48, 28);
    if (!r.du) { veSan(g, r, 7, 7, 3); veSan(g, r, 14, 7, 3); for (const m of r.manh) if (!m.co) { const x = r.x0 + m.x, y = r.san - m.y - 9 + Math.sin(G.t * 4 + m.x) * 2; IK.PV.manh(g, x, y); IK.quang(g, x, y, 16, '255,220,130', 0.5); } }
  },
});

// ---------- 5. Mực Dâng ----------
const DAY_MUC = [[2, 7, 4], [8, 7, 3], [14, 7, 4], [4, 4, 4], [12, 4, 4], [8, 2, 4]];
them('muc', 'Mực Dâng', 'Lấy đủ 3 ấn son trước khi mực ngập.', 'Lên bục thấp hai bên, sang bục giữa rồi mới lên cao. Nhảy đúp nếu hụt.', {
  khoiTao(r) { for (const [x, y, n] of DAY_MUC) dat(r, x, y, n); this.datLai(r); },
  datLai(r) { r.muc = -22; r.an = [[88, 100], [232, 100], [160, 132]].map(([x, y]) => ({ x, y, co: false })); r.tm = 0; },
  buoc(r, dt, trong) {
    if (!trong) { r.tm = 0; r.muc = -22; return; }
    r.tm += dt;
    if (r.tm > 2) r.muc += dt * 9;
    for (const a of r.an) if (!a.co && Math.abs(G.P.x - (r.x0 + a.x)) < 12 && Math.abs(G.P.y - 14 - (r.san - a.y)) < 20) { a.co = true; IK.Am.phat('chieng'); IK.vong(r.x0 + a.x, r.san - a.y, '#ff5a40', 26, 3); }
    if (r.an.every((a) => a.co)) { r.muc = -22; r.thang(); } else if (G.P.y > r.san - r.muc + 6) r.sai('Ngập mất rồi!');
  },
  ve(g, r) {
    for (const [x, y, n] of DAY_MUC) veSan(g, r, x, y, n);
    for (const a of r.an) if (!a.co && !r.xong) { const x = r.x0 + a.x, y = r.san - a.y + Math.sin(G.t * 3 + a.x) * 1.5; IK.PV.an(g, x, y); IK.quang(g, x, y, 18, '255,90,60', 0.6); }
  },
  veTren(g, r) { if (r.muc <= -20) return; const y = r.san - r.muc; g.fillStyle = 'rgba(10,6,30,.82)'; g.beginPath(); g.moveTo(r.x0, r.san + 40); for (let x = 0; x <= 320; x += 8) g.lineTo(r.x0 + x, y + Math.sin(x * 0.08 + G.t * 3) * 2); g.lineTo(r.x1, r.san + 40); g.fill(); o(g, '#8a84f0', r.x0, y - 0.5, 320, 1); },
});

// ---------- 6. Lẻn Qua ----------
them('len', 'Lẻn Qua', 'Đi tới chuông bên phải. Khi mắt thú mở thì đứng yên, đừng đánh.', 'Mắt sắp mở sẽ có dấu ! — dừng hẳn trước đó. Né không làm phòng này dễ hơn.', {
  // đứng ngoài cửa bắn trúng chuông thì không tính: phải lẻn tới gần
  khoiTao(r) { this.datLai(r); nut(r, 292, 14, 16, 20, (g, v) => IK.PV.chuong(g, v.x, v.y), () => { if (G.P.x > r.x0 + 190) r.thang(); else IK.chu(G.P.x, G.P.y - 48, 'Phải lại gần chuông', '#ff8a8a'); }); },
  datLai(r) { r.mo = false; r.tm = 2.4; if (r.vao && !r.xong) { G.P.x = r.x0 + 40; G.P.y = r.san; G.P.vx = G.P.vy = 0; } },
  buoc(r, dt, trong) {
    if (!trong) return;
    r.tm -= dt;
    if (r.tm <= 0) { r.mo = !r.mo; r.tm = r.mo ? 1.3 : IK.rnd(1.4, 2.6); r.an = 0.18; if (r.mo) IK.Am.keu(150, 0.3, 'sawtooth', 0.05, 0.8); }
    if (r.mo) { r.an -= dt; const P = G.P; if (r.an <= 0 && P.x > r.x0 + 50 && P.x < r.x0 + 270 && (Math.abs(P.vx) > 12 || Math.abs(P.vy) > 40 || P.don || P.chieuDang)) r.sai('Thú dậy!'); }
  },
  ve(g, r) {
    for (let i = 0; i < 4; i++) { const x = r.x0 + 90 + i * 48, y = r.san, p = Math.sin(G.t * 1.6 + i) * 1.2; IK.PV.thu(g, x, y, p, r.mo, i); if (!r.mo && i % 2 === 0) IK.chuVien(g, 'z', x + 8, y - 28 - (G.t * 8 % 8), 7, '#c8c0f0'); }
    if (!r.mo && r.tm < 0.55 && !r.xong && r.trong) IK.chuVien(g, '!', r.x0 + 160, r.san - 40, 18, '#ff6a28');
  },
});

// ---------- 7. Đuổi Ma Trơi ----------
const DUONG_MA = [[70, 18], [150, 62], [250, 20], [250, 66], [160, 100], [70, 66], [200, 18], [112, 66]];
them('ma', 'Đuổi Ma Trơi', 'Chạm đốm lửa 7 lần trước khi nó tắt.', 'Đứng ở bục giữa, từ đó với tới được mọi chỗ. Nhớ còn nhảy đúp và né.', {
  khoiTao(r) { dat(r, 2, 7, 5); dat(r, 13, 7, 5); dat(r, 8, 5, 4); this.datLai(r); },
  datLai(r) { r.so = 0; r.het = 7; r.i = 0; },
  buoc(r, dt, trong) {
    if (!trong) return;
    const [x, y] = DUONG_MA[r.i % DUONG_MA.length];
    r.mx = IK.tron(r.mx ?? r.x0 + x, r.x0 + x, Math.min(1, dt * 5)); r.my = IK.tron(r.my ?? r.san - y, r.san - y, Math.min(1, dt * 5));
    r.het -= dt;
    if (Math.abs(G.P.x - r.mx) < 14 && Math.abs(G.P.y - 16 - r.my) < 22) { r.so++; r.i++; r.het = 6.5 - r.so * 0.35; IK.Am.phat('nhat'); IK.hat('sao', r.mx, r.my, '#a0ffd0', 14, 80, 0.6); if (r.so >= 7) r.thang(); }
    else if (r.het <= 0) r.sai('Lửa tắt!');
  },
  ve(g, r) {
    veSan(g, r, 2, 7, 5); veSan(g, r, 13, 7, 5); veSan(g, r, 8, 5, 4);
    if (r.xong || r.mx === undefined) return;
    const y = r.my + Math.sin(G.t * 6) * 3, s = kep(r.het / 6, 0.35, 1);
    IK.quang(g, r.mx, y, 34 * s, '90,255,180', 0.9); tg(g, '#a0ffd0', [[r.mx - 5 * s, y], [r.mx + Math.sin(G.t * 13) * 2, y - 12 * s], [r.mx + 5 * s, y]]); tron(g, '#eafff4', r.mx, y, 4 * s);
    IK.chuVien(g, `${r.so}/7 · ${Math.ceil(r.het)}s`, r.x0 + 160, r.san - 120, 9, '#a0ffd0');
  },
});

// ---------- 8. Hộ Tống ----------
them('hoTong', 'Hộ Tống', 'Dắt em bé sang phải. Đánh cọc để hạ ván qua hố mực.', 'Hạ ván ngay khi em bé gần tới hố. Đứng gần em thì em mới đi.', {
  khoiTao(r) {
    this.datLai(r);
    [118, 196].forEach((x, i) => nut(r, x - 30, 0, 10, 26, (g, v) => IK.PV.cocVan(g, v.x, v.y, r.van[i] > 0), () => { r.van[i] = 4.5; IK.Am.phat('voGo'); }));
  },
  datLai(r) { r.be = 62; r.van = [0, 0]; },
  buoc(r, dt, trong) {
    r.van = r.van.map((v) => v - dt);
    if (!trong) return;
    const gan = Math.abs(G.P.x - (r.x0 + r.be)) < 62;
    r.di = false;
    const hoTruoc = [118, 196].findIndex((x) => r.be > x - 20 && r.be < x - 12);
    if (gan && !(hoTruoc >= 0 && r.van[hoTruoc] < 1)) { r.be += 26 * dt; r.di = true; }
    const trongHo = [118, 196].findIndex((x) => r.be > x - 11 && r.be < x + 11);
    if (trongHo >= 0 && r.van[trongHo] <= 0) { r.sai('Em bé ngã!'); return; }
    if (r.be >= 272) r.thang();
  },
  ve(g, r) {
    [118, 196].forEach((x, i) => { const X = r.x0 + x; o(g, '#05030c', X - 14, r.san - 1, 28, 5); for (let j = 0; j < 3; j++) tron(g, '#4a38c0', X - 8 + j * 8, r.san + 1 - Math.abs(Math.sin(G.t * 2 + j)) * 2, 1.6); if (r.van[i] > 0) { const rung_ = r.van[i] < 1.2 ? Math.sin(G.t * 40) : 0; IK.PV.vanCau(g, X, r.san, rung_); } });
    const x = r.x0 + r.be, y = r.san - (r.di ? Math.abs(Math.sin(G.t * 9)) * 2 : 0);
    IK.PV.em(g, x, y, r.di);
    IK.PV.nhaRieng(g, r.x0 + 286, r.san);
  },
});

// ---------- 9. Gương Mực ----------
them('guong', 'Gương Mực', 'Bóng đi ngược với bạn. Cho bạn và bóng cùng đứng lên ấn của mình.', 'Đẩy bóng vào tường để nó đứng lại trong khi bạn vẫn đi, từ đó chỉnh khoảng cách.', {
  khoiTao(r) { this.datLai(r); nut(r, 160, 40, 14, 20, (g, v) => IK.PV.guong(g, v.x, v.y), () => r.sai('Làm lại')); },
  datLai(r) { r.bx = r.x0 + 320 - (G.P.x - r.x0); r.bx = kep(r.bx, r.x0 + 180, r.x1 - 20); r.px = G.P.x; r.giu = 0; r.tm = 0; },
  buoc(r, dt, trong) {
    if (!trong) { r.px = G.P.x; return; }
    r.tm += dt;
    const d = G.P.x - r.px; r.px = G.P.x;
    r.bx = kep(r.bx - d, r.x0 + 120, r.x1 - 20);
    const dung = Math.abs(G.P.x - (r.x0 + 84)) < 9 && Math.abs(r.bx - (r.x0 + 268)) < 9 && G.P.dat;
    r.giu = dung ? r.giu + dt : 0;
    if (r.giu > 0.5) r.thang(); else if (r.tm > 60) r.sai('Bóng tan rồi');
  },
  ve(g, r) {
    for (const [x, c] of [[84, '#ffd877'], [268, '#8a84f0']]) { IK.PV.anSan(g, r.x0 + x, r.san, c); IK.quang(g, r.x0 + x, r.san - 4, 22, IK.rgb(c), 0.5); }
    o(g, 'rgba(160,200,255,.25)', r.x0 + 159, r.san - 40, 2, 40);
    if (r.xong || !r.vao) return;
    const hinh = G.P.hinhCuoi;
    if (hinh) { g.globalAlpha = 0.45; IK.dan(g, hinh, r.bx, G.P.y, -G.P.dir); g.globalAlpha = 1; IK.quang(g, r.bx, G.P.y - 16, 24, '130,110,255', 0.4); }
  },
});

// ---------- 10. Cơ Quan Thành ----------
them('coQuan', 'Cơ Quan Thành', 'Xoay cho mọi mũi tên chỉ lên. Mỗi cần xoay tường của nó và tường kế bên.', 'Chỉnh tường ngoài cùng bên trái trước, rồi lần lượt sang phải.', {
  khoiTao(r) {
    r.xoay = (a, i) => { a[i] = (a[i] + 1) % 4; a[(i + 1) % 4] = (a[(i + 1) % 4] + 1) % 4; };
    r.dau = [0, 0, 0, 0];
    do { r.dau = [0, 0, 0, 0]; for (let i = 0; i < 4; i++) for (let k = Math.random() * 3 | 0; k > 0; k--) r.xoay(r.dau, i); } while (r.dau.every((v) => !v));
    this.datLai(r);
    for (let i = 0; i < 4; i++) nut(r, 84 + i * 52, 0, 12, 24, (g, v) => IK.PV.canGat(g, v.x, v.y, ((r.q[i] % 2) - 0.5) * 0.9), () => { r.xoay(r.q, i); r.so++; IK.Am.phat('chanDa'); if (r.q.every((v) => !v)) r.thang(); else if (r.so >= 24) r.sai('Cơ quan kẹt!'); });
  },
  datLai(r) { r.q = [...r.dau]; r.so = 0; },
  ve(g, r) { for (let i = 0; i < 4; i++) { const x = r.x0 + 84 + i * 52, y = r.san - 58; r.goc ??= [0, 0, 0, 0]; r.goc[i] += (((r.q[i] * Math.PI / 2 - r.goc[i]) % 6.283 + 9.425) % 6.283 - 3.1416) * 0.2; IK.PV.tuong(g, x, y, r.q[i]); g.save(); g.translate(x, y); g.rotate(r.goc[i]); tg(g, '#0b0816', [[0, -13], [11, 2], [4, 2], [4, 12], [-4, 12], [-4, 2], [-11, 2]]); tg(g, '#fff4d0', [[0, -10], [7, 0], [2, 0], [2, 10], [-2, 10], [-2, 0], [-7, 0]]); g.restore(); } },
});

// ---------- 11. Đua Thuyền ----------
them('thuyen', 'Đua Thuyền', 'Bấm ĐÁNH đúng nhịp trống để chèo, bấm NHẢY khi có đá. Cần 12 nhịp.', 'Bấm lúc vòng tròn khép vào giữa. Ô đỏ là đá: nhảy thay vì chèo.', {
  khoiTao(r) { this.datLai(r); },
  datLai(r) { r.ok = 0; r.lo = 0; r.nhip = 1.6; r.da = false; r.xuLy = false; r.dan_ = false; r.nhay_ = false; },
  buoc(r, dt, trong) {
    if (!trong) { r.nhip = 1.6; return; }
    r.nhip -= dt;
    const danh = !!G.P.don && !r.dan_, nhay = !G.P.dat && !r.nhay_;
    r.dan_ = !!G.P.don; r.nhay_ = !G.P.dat;
    if (!r.xuLy && (danh || nhay) && Math.abs(r.nhip) < 0.22) {
      r.xuLy = true;
      if (r.da ? nhay : danh) { r.ok++; IK.Am.keu(520 + r.ok * 30, 0.1, 'triangle', 0.08, 1.3); IK.hat('giot', r.x0 + 160, r.san, '#90c8ff', 10, 90, 0.5, -Math.PI / 2, 2); if (r.ok >= 12) r.thang(); }
      else r.xuLy = false;
    }
    if (r.nhip < -0.24) {
      if (!r.xuLy) { r.lo++; IK.Am.phat('sai'); if (r.lo >= 4) { r.sai('Thuyền lật!'); return; } }
      r.nhip = 0.95; r.xuLy = false; r.da = r.ok > 1 && Math.random() < 0.28; IK.Am.phat('go');
    }
  },
  ve(g, r) {
    const x = r.x0 + 160, y = r.san - 66, k = kep(r.nhip, 0, 1);
    IK.PV.bang(g, x - 50, y - 22, 100, 44, r.da ? '#e88070' : '#a8c8e0');
    tron(g, r.da ? '#5a2420' : '#1c4a6a', x, y, 8);
    g.strokeStyle = '#0b0816'; g.lineWidth = 2; g.beginPath(); g.arc(x, y, 8 + k * 13, 0, 7); g.stroke();
    IK.chuVien(g, r.da ? 'NHẢY' : 'CHÈO', x, y - 26, 9, r.da ? '#ff8a70' : '#c8ecff');
    IK.chuVien(g, `${r.ok}/12   trượt ${r.lo}/4`, x, y + 32, 8, '#e8e0ff');
    IK.PV.thuyenRong(g, x, r.san, r.nhip);
  },
});

// ---------- 12. Thả Diều ----------
them('dieu', 'Thả Diều', 'Chạy qua lại giữ diều trong vòng sáng. Gió đẩy diều lệch.', 'Đứng lệch về phía ngược chiều gió, đừng chạy quá đà.', {
  khoiTao(r) { this.datLai(r); },
  datLai(r) { r.giu = 0; r.ngoai = 0; r.kx = r.x0 + 160; r.vx = 0; r.tm = 0; },
  buoc(r, dt, trong) {
    if (!trong) return;
    r.tm += dt;
    r.vong = r.x0 + 160 + Math.sin(r.tm * 0.6) * 70;
    r.gio = Math.sin(r.tm * 0.9) * 24 + Math.sin(r.tm * 2.3) * 8;
    r.vx += ((G.P.x - r.kx) * 2.4 + r.gio - r.vx) * Math.min(1, dt * 2.5);
    r.kx = kep(r.kx + r.vx * dt, r.x0 + 20, r.x1 - 20);
    if (Math.abs(r.kx - r.vong) < 38) { r.giu += dt; r.ngoai = 0; if (r.giu >= 9) r.thang(); } else if (r.tm > 2.5) { r.ngoai += dt; if (r.ngoai > 3.2) r.sai('Đứt dây!'); }
  },
  ve(g, r) {
    if (r.xong || r.vong === undefined) return;
    const y = r.san - 92;
    g.strokeStyle = Math.abs(r.kx - r.vong) < 38 ? '#7dffa0' : '#ffd877'; g.lineWidth = 1.5; g.setLineDash([4, 3]); g.beginPath(); g.arc(r.vong, y, 36, 0, 7); g.stroke(); g.setLineDash([]);
    const ky = y + Math.sin(G.t * 4) * 3;
    g.strokeStyle = 'rgba(230,230,240,.6)'; g.lineWidth = 0.6; g.beginPath(); g.moveTo(G.P.x, G.P.y - 18); g.quadraticCurveTo((G.P.x + r.kx) / 2 + r.gio * 0.4, G.P.y - 30, r.kx, ky); g.stroke();
    IK.PV.dieu(g, r.kx, ky, r.vx * 0.006, Math.abs(r.kx - r.vong) < 38);
    o(g, '#2a2038', r.x0 + 110, r.san - 130, 100, 4); o(g, '#7dffa0', r.x0 + 110, r.san - 130, 100 * r.giu / 9, 4);
    IK.chuVien(g, r.gio > 0 ? 'gió »' : '« gió', r.x0 + 160, r.san - 134, 8, '#c8ecff');
  },
});
})();
