// Đặc tính riêng và 3 dạng của 50 vũ khí; 15 buff mới; 4 đá khảm mới.
(() => {
'use strict';
const IK = window.IK, G = IK.G, PI = Math.PI;
const A = IK.Am;
const fx = (dur, ve, o = {}) => IK.vfx({ dur, ve, ...o });
const sau = (t, fn) => IK.vfx({ dur: t, ve() {}, het: fn });
const tron = (g, c, a, b, r, ry = r) => { g.fillStyle = c; g.beginPath(); g.ellipse(a, b, Math.max(0, r), Math.max(0, ry), 0, 0, 7); g.fill(); };
const them = (m, v, o = {}) => (m.hp > 0 ? IK.danh(m, { sat: v, src: 'moi', xuyen: true, khongKB: true, ...o }) : 0);
const giua = (m) => m.y - m.h / 2;
const gan = (m, r, tru = m) => IK.trongVung(m.x, giua(m), r).filter((q) => q !== tru);
const choang = (m, t) => { if (!m.boss && m.hp > 0) IK.trangThai(m, 'choang', t); };
const chu = (m, s, mau) => IK.chu(m.x, m.y - m.h - 8, s, mau, 8);
const vong = (px, py, r, mau) => IK.vong(px, py, mau, r, 3, 0.25);
const P_ = (v) => Math.round(v * 100);
const PT = [1, 1.5, 2.2];

// viên linh bay đuổi mục tiêu
function linh(x0, y0, sat, mau, tre = 0.25) {
  let x = x0, y = y0, t = 0, muc = null;
  fx(2, (g) => { tron(g, mau, x, y, 3.6); tron(g, '#fff', x - 1, y - 1, 1.4); }, { up(dt, a) {
    t += dt;
    if (t < tre) { y -= 50 * dt; return; }
    muc = muc && muc.hp > 0 ? muc : IK.gan(x, y, 240);
    if (!muc) return;
    const dx = muc.x - x, dy = giua(muc) - y, d = Math.hypot(dx, dy) || 1;
    x += (dx / d) * 260 * dt; y += (dy / d) * 260 * dt;
    if (d < 10) { them(muc, sat); IK.hat('sao', x, y, mau, 6, 70, 0.3); a.t = a.dur; }
  } });
}
const cotSang = (m, v, mau, t = 0.45) => sau(t, () => { if (m.hp <= 0) return; fx(0.25, (g, a) => { g.globalAlpha = 1 - a.t / a.dur; g.fillStyle = mau; g.fillRect(m.x - 5, G.camY, 10, m.y - G.camY); g.globalAlpha = 1; }); them(m, v); });

// id: [tên đặc tính, mô tả theo sức mạnh p, màu, móc]
// móc: he = hệ số sát thương đòn; trung/ha/vung/moi/dau = khi trúng, khi hạ, khi vung, mỗi khung hình, khi bị đánh
const DT = {
  but: ['Điểm Nhãn', (p) => `Đòn thứ 5 chắc chắn chí mạng +${P_(0.6 * p)}%`, '#8a84f0', { he: (m, o, P) => ((P.dt.n = (P.dt.n || 0) + 1) % 5 === 0 ? 1.6 + 0.6 * (P.dt.p - 1) : 1) }],
  nghien: ['Mực Đổ', (p) => `Đòn nện để lại vũng mực gây ${P_(0.2 * p)}% mỗi nhịp`, '#5a3ca8', { trung: (m, o, P, p) => { if (!o.ket) return; const x = m.x, y = m.y; let nhip = 0; fx(2.5, (g) => tron(g, 'rgba(60,30,130,.8)', x, y - 1, 26, 4), { up(dt) { if ((nhip -= dt) > 0) return; nhip = 0.5; for (const q of IK.trongVung(x, y - 8, 28)) { them(q, o.sat * 0.2 * p); IK.trangThai(q, 'cham', 0.6, 0.4); } } }); } }],
  guom: ['Chém Đạn', (p) => `Vung là chém sạch đạn địch, rộng ${Math.round(40 * p)}`, '#60d8a0', { vung: (P, d, p) => IK.chemDan(P.x - 10 + (P.dir < 0 ? -40 * p : 0), P.y - 30 - 10 * p, P.x + 10 + (P.dir > 0 ? 40 * p : 0), P.y + 4) }],
  roi: ['Đầu Roi', (p) => `Trúng ở xa mạnh thêm ${P_(0.35 * p)}%`, '#c8c8d8', { he: (m, o, P) => (Math.abs(m.x - P.x) > 46 ? 1 + 0.35 * P.dt.p : 1) }],
  tre: ['Đốt Tre Mọc', (p) => `Đòn kết đâm măng từ đất dưới ${Math.round(2 + p)} quái gần`, '#88c040', { trung: (m, o, P, p) => { if (!o.ket) return; for (const q of [m, ...gan(m, 80)].slice(0, Math.round(2 + p))) { fx(0.35, (g, a) => { const h = 34 * Math.sin((a.t / a.dur) * PI); g.fillStyle = '#88c040'; g.fillRect(q.x - 3, q.y - h, 6, h); g.fillStyle = '#e0f890'; g.fillRect(q.x - 3, q.y - h * 0.66, 6, 1.4); g.fillRect(q.x - 3, q.y - h * 0.33, 6, 1.4); }); them(q, o.sat * 0.35); } } }],
  donGanh: ['Cân Hai Đầu', (p) => `Đánh luôn cả kẻ sau lưng, ${P_(0.4 * p)}% lực`, '#d8a860', { trung: (m, o, P, p) => { const q = IK.gan(P.x - (o.dir || P.dir) * 36, P.y - 16, 34, (q) => q !== m); if (q) them(q, o.sat * 0.4 * p, { dir: -o.dir, khongKB: false }); } }],
  riuTieu: ['Đốn Gốc', (p) => `Quái đầy máu chịu thêm ${P_(0.4 * p)}%`, '#b88858', { he: (m, o, P) => (m.hp >= m.hpMax * 0.97 ? 1 + 0.4 * P.dt.p : 1) }],
  mac: ['Phạt Ngọn', (p) => `Quái còn dưới ${P_(0.14 * p)}% máu bị kết liễu (trùm: một nửa)`, '#e05858', { trung: (m, o, P, p) => { if (m.hp > 0 && m.hp < m.hpMax * 0.14 * p * (m.boss ? 0.5 : 1)) { chu(m, 'Phạt', '#ff6a5a'); IK.danh(m, { sat: m.hp + 999, src: 'moi', xuyen: true }); } } }],
  noGo: ['Gỗ Dằm', (p) => `Cứ 3 phát cắm dằm: chảy máu ${P_(0.2 * p)}% trong 3 giây`, '#c89058', { trung: (m, o, P, p) => { if ((m.dam = (m.dam || 0) + 1) % 3) return; for (let i = 1; i <= 6; i++) sau(i * 0.5, () => { if (them(m, o.sat * 0.2 * p)) IK.hat('manh', m.x, giua(m), '#c83838', 4, 50, 0.3); }); } }],
  noLien: ['Lẫy Nóng', (p) => `Trúng liên tục thì bắn nhanh dần, tối đa ${P_(0.2 * p)}%`, '#ff9a40', { trung: (m, o, P) => { P.dt.nong = Math.min(10, (P.dt.nong || 0) + 1); P.dt.nguoi = 1.2; }, vung: (P, d, p) => { d.dai *= 1 - Math.min(0.45, 0.02 * (P.dt.nong || 0) * p); }, moi: (P, dt) => { if ((P.dt.nguoi -= dt) <= 0) P.dt.nong = 0; } }],
  cung: ['Xạ Nhật', (p) => `Càng xa càng đau, tối đa +${P_(0.6 * p)}%`, '#ffd860', { he: (m, o, P) => 1 + 0.6 * P.dt.p * Math.min(1, Math.abs(m.x - P.x) / 260) }],
  na: ['Sỏi Nảy', (p) => `Sỏi nảy sang thêm ${Math.round(p)} quái`, '#a8a098', { trung: (m, o, P, p) => { let tu = m; const da = new Set([m]); for (let i = 0; i < Math.round(p); i++) { const q = IK.gan(tu.x, giua(tu), 110, (q) => !da.has(q)); if (!q) break; da.add(q); IK.setNoi(tu.x, giua(tu), q.x, giua(q), '#d8d0c0'); them(q, o.sat * 0.55); tu = q; } } }],
  ong: ['Nọc Độc', (p) => `Trúng cùng một quái 4 lần thì trúng độc nặng ${P_(0.35 * p)}%`, '#90e050', { trung: (m, o, P, p) => { if ((m.noc = (m.noc || 0) + 1) % 4 === 0) { IK.trangThai(m, 'doc', 4, o.sat * 0.35 * p); chu(m, 'Độc', '#b0ff70'); } } }],
  sao: ['Du Dương', (p) => `Sóng sáo làm quái chậm ${P_(Math.min(0.8, 0.25 * p))}%`, '#8fd8e8', { trung: (m, o, P, p) => { IK.trangThai(m, 'cham', 1.8, Math.min(0.8, 0.25 * p)); } }],
  dan: ['Đàn Ngân', (p) => `Mỗi 4 lần trúng ngân một vòng ${P_(0.5 * p)}% quanh người`, '#e8a860', { trung: (m, o, P, p) => { if ((P.dt.n = (P.dt.n || 0) + 1) % 4) return; vong(P.x, P.y - 16, 70, '#e8a860'); A.keu(392, 0.5, 'sawtooth', 0.05, 1); for (const q of IK.trongVung(P.x, P.y - 16, 70)) them(q, o.sat * 0.5 * p, { khongKB: false, dir: Math.sign(q.x - P.x) || 1 }); } }],
  lao: ['Ghim Đất', (p) => `Lao ghim quái tại chỗ ${(0.5 * p).toFixed(1)} giây`, '#a0b8c8', { trung: (m, o, P, p) => { if (m.boss || m.ghim > G.t) return; m.ghim = G.t + 3; choang(m, 0.5 * p); fx(0.5 * p, (g) => { g.fillStyle = '#8a5c34'; g.fillRect(m.x - 1, m.y - 16, 2, 16); tron(g, '#c8d8e0', m.x, m.y - 17, 2.4); }); } }],
  songDao: ['Song Ảnh', (p) => `Mỗi đòn có bóng chém theo ${P_(0.22 * p)}%`, '#c8e0ff', { trung: (m, o, P, p) => sau(0.12, () => { if (them(m, o.sat * 0.22 * p)) fx(0.15, (g, a) => { g.strokeStyle = '#c8e0ff'; g.globalAlpha = 1 - a.t / a.dur; g.beginPath(); g.moveTo(m.x - 12, giua(m) - 9); g.lineTo(m.x + 12, giua(m) + 9); g.stroke(); g.globalAlpha = 1; }); }) }],
  daoDa: ['Đâm Lén', (p) => `Đâm sau lưng mạnh thêm ${P_(0.6 * p)}%`, '#687890', { he: (m, o, P) => (m.dir && Math.sign(m.x - P.x) === m.dir ? 1 + 0.6 * P.dt.p : 1) }],
  cauLiem: ['Móc Về', (p) => `Đòn kết lôi mọi quái trong ${Math.round(70 * p)} lại gần`, '#d0a048', { trung: (m, o, P, p) => { if (!o.ket) return; for (const q of IK.trongVung(P.x + P.dir * 50, P.y - 16, 70 * p)) { if (q.boss) continue; const x = P.x + P.dir * (24 + Math.random() * 18); if (!IK.dac(x, q.y - 8)) { IK.setNoi(q.x, giua(q), x, giua(q), '#d0a048'); q.x = x; } } } }],
  duc: ['Đục Khoét', (p) => `Mỗi lần trúng khoét thêm giáp: +${P_(0.06 * p)}% mỗi vết, 8 vết`, '#b0a8c0', { he: (m, o, P) => { m.duc = Math.min(8, (m.duc || 0) + 1); return 1 + 0.06 * P.dt.p * (m.duc - 1); } }],
  songKiem: ['Kiếm Khí Kép', (p) => `Đòn kết phóng hai lưỡi khí ${P_(0.5 * p)}%`, '#a0f0ff', { trung: (m, o, P, p) => { if (!o.ket || P.dt.cho > G.t) return; P.dt.cho = G.t + 0.8; for (const dy of [-10, 6]) { let x = P.x + P.dir * 14; const d = P.dir, y = P.y - 18 + dy, da = new Set(); fx(0.55, (g) => { g.strokeStyle = '#a0f0ff'; g.lineWidth = 2.4; g.beginPath(); g.arc(x - d * 8, y, 11, d > 0 ? -1.1 : PI - 1.1, d > 0 ? 1.1 : PI + 1.1); g.stroke(); }, { up(dt) { x += d * 300 * dt; for (const q of IK.trongVung(x, y, 10)) if (!da.has(q)) { da.add(q); them(q, o.sat * 0.5 * p); } } }); } } }],
  dayThung: ['Trói Chân', (p) => `Đòn kết buộc hai quái vào nhau: con này đau, con kia chịu ${P_(0.3 * p)}%`, '#d8c088', { trung: (m, o, P, p) => { if (o.ket) { const q = IK.gan(m.x, giua(m), 130, (q) => q !== m); if (q) { m.troi = { q, den: G.t + 4 }; q.troi = { q: m, den: G.t + 4 }; fx(4, (g) => { if (m.hp <= 0 || q.hp <= 0) return; g.strokeStyle = '#d8c088'; g.lineWidth = 1; g.beginPath(); g.moveTo(m.x, giua(m)); g.quadraticCurveTo((m.x + q.x) / 2, Math.max(m.y, q.y), q.x, giua(q)); g.stroke(); }); } } if (m.troi?.den > G.t) them(m.troi.q, o.sat * 0.3 * p); } }],
  liem: ['Gặt Lúa', (p) => `Hạ quái hồi ${Math.round(3 * p)} máu`, '#e8d860', { ha: (m, P, p) => { IK.hoiMau(Math.round(3 * p), true); IK.hat('la', m.x, giua(m), '#e8d860', 8, 60, 0.6); } }],
  phuGiay: ['Bùa Nổ', (p) => `Dán bùa: sau 1,2 giây nổ ${P_(0.6 * p)}%`, '#f0e0a0', { trung: (m, o, P, p) => { if (m.bua > G.t) return; m.bua = G.t + 1.6; fx(1.2, (g) => { g.fillStyle = '#f0e0a0'; g.fillRect(m.x - 3, m.y - m.h - 9, 6, 9); g.fillStyle = '#c0342c'; g.fillRect(m.x - 1, m.y - m.h - 7, 2, 5); }, { het() { const x = m.x, y = giua(m); IK.noHieu(x, y, 28, '#ffb040', 'lua'); for (const q of IK.trongVung(x, y, 28)) them(q, o.sat * 0.6 * p); } }); } }],
  gayTre: ['Gậy Đập Lưng', (p) => `${P_(Math.min(0.6, 0.12 * p))}% làm choáng khi trúng`, '#a8d060', { trung: (m, o, P, p) => { if (Math.random() < Math.min(0.6, 0.12 * p)) { choang(m, 1); chu(m, 'Choáng', '#fff080'); } } }],
  nonLa: ['Nón Quay Về', (p) => `Đòn kết thả nón bay vòng quanh người ${Math.round(2 * p)} giây`, '#e8d890', { trung: (m, o, P, p) => { if (!o.ket || P.dt.cho > G.t) return; const T = 2 * p; P.dt.cho = G.t + T; let t = 0, nhip = 0; fx(T, (g) => { const x = G.P.x + Math.cos(t * 5) * 44, y = G.P.y - 18 + Math.sin(t * 5) * 14; tron(g, '#0b0816', x, y, 11, 4.4); tron(g, '#e8d890', x, y - 1, 9.6, 3.4); }, { up(dt) { t += dt; if ((nhip -= dt) > 0) return; const x = G.P.x + Math.cos(t * 5) * 44, y = G.P.y - 18 + Math.sin(t * 5) * 14; const ds = IK.trongVung(x, y, 16); if (ds.length) { nhip = 0.3; for (const q of ds) them(q, o.sat * 0.3); } } }); } }],
  quat: ['Gió Bạt', (p) => `Quạt thổi bay quái xa hơn ${P_(p)}%`, '#c8f0e0', { trung: (m, o, P, p) => { if (!m.boss) { m.vx = (o.dir || P.dir) * 260 * p; m.vy = -90; } } }],
  denLong: ['Đom Đóm', (p) => `Mỗi 3 lần trúng thả ${Math.round(p)} đom đóm tìm quái`, '#d8ff60', { trung: (m, o, P, p) => { if ((P.dt.n = (P.dt.n || 0) + 1) % 3 === 0) for (let i = 0; i < Math.round(p); i++) linh(P.x + (i - 0.5) * 12, P.y - 40, o.sat * 0.35, '#d8ff60', 0.25 + i * 0.12); } }],
  chuong: ['Chuông Tỉnh', (p) => `Đang khỏe: mỗi 6 giây tiếng chuông choáng quái quanh ${Math.round(60 * p)}`, '#e8c050', { moi: (P, dt, p) => { if ((P.dt.n = (P.dt.n || 0) + dt) < 6) return; const ds = IK.trongVung(P.x, P.y - 16, 60 * p); if (!ds.length) return; P.dt.n = 0; vong(P.x, P.y - 16, 60 * p, '#e8c050'); A.phat('chuong'); for (const q of ds) choang(q, 1.2); } }],
  anNgoc: ['Ngọc Ấn', (p) => `Trúng trùm hoặc quái to mạnh thêm ${P_(0.3 * p)}%`, '#50e0b0', { he: (m, o, P) => (m.boss || m.lop === 'nang' ? 1 + 0.3 * P.dt.p : 1) }],
  chuyDa: ['Chấn Địa', (p) => `Đòn kết rung đất: ${P_(0.4 * p)}% tới quái đứng gần mặt đất`, '#98a890', { trung: (m, o, P, p) => { if (!o.ket || P.dt.cho > G.t) return; P.dt.cho = G.t + 1; IK.rungMan(6); for (const d of [-1, 1]) for (let i = 1; i <= 4; i++) sau(i * 0.06, () => { const x = m.x + d * i * 28; IK.hat('bui', x, m.y, '#a8a088', 8, 80, 0.4); for (const q of IK.trongVung(x, m.y - 8, 16)) them(q, o.sat * 0.4 * p); }); } }],
  kich: ['Đâm Xâu', (p) => `Mỗi quái thêm trong một đòn mạnh hơn ${P_(0.2 * p)}%`, '#d8e0f0', { he: (m, o, P) => { if (P.dt.don !== P.don) { P.dt.don = P.don; P.dt.n = 0; } return 1 + 0.2 * P.dt.p * P.dt.n++; } }],
  noGach: ['Tên Đôi Đồng Tâm', (p) => `Hai tên cùng trúng một quái: nổ thêm ${P_(0.45 * p)}%`, '#b0e060', { trung: (m, o, P, p) => { if (G.t - (m.doi || -9) < 0.15) { m.doi = -9; chu(m, 'Đồng Tâm', '#d0ff80'); them(m, o.sat * 0.45 * p); } else m.doi = G.t; } }],
  phiTieu: ['Lá Cuốn', (p) => `Né xong, ${(1.5 * p).toFixed(1)} giây đầu phi tiêu mạnh +50%`, '#60c870', { moi: (P, dt, p) => { if (P.ne > 0) P.dt.la = G.t + 1.5 * p; }, he: (m, o, P) => (P.dt.la > G.t ? 1.5 : 1) }],
  nhiKhuc: ['Côn Trên Không', (p) => `Đánh khi đang bay mạnh +${P_(0.3 * p)}% và nảy người lên`, '#e0b060', { he: (m, o, P) => (P.dat ? 1 : 1 + 0.3 * P.dt.p), trung: (m, o, P) => { if (!P.dat && P.vy > -60) { P.vy = -150; P.bayT = G.t + 0.15; } } }],
  denTroi: ['Thả Đèn', (p) => `Hạ quái thì đèn bay lên, rơi xuống nổ ${Math.round(30 * p)}`, '#ff8a4a', { ha: (m, P, p) => { const x = m.x, y = m.y; fx(1.2, (g, a) => { const q = a.t / a.dur, yy = y - 14 - Math.sin(q * PI) * 70; tron(g, '#ff8a4a', x, yy, 6, 8); tron(g, '#fff0a0', x, yy + 2, 2.4); }, { het() { IK.noHieu(x, y - 14, 36, '#ff8a4a', 'lua'); IK.noVung(x, y - 14, 36, { sat: 30 * p * IK.satCo(), src: 'moi' }); } }); } }],
  thangLong: ['Long Khí', (p) => `Đầy máu thì mạnh +${P_(0.3 * p)}%`, '#40f0c0', { he: (m, o, P) => (P.hp >= P.toiDa * 0.9 ? 1 + 0.3 * P.dt.p : 1) }],
  buaLoi: ['Tích Điện', (p) => `Mỗi 5 lần trúng gọi sét đánh ${Math.round(p + 1)} quái`, '#ffe95a', { trung: (m, o, P, p) => { if ((P.dt.n = (P.dt.n || 0) + 1) % 5) return; for (const q of [m, ...gan(m, 130)].slice(0, Math.round(p + 1))) { IK.setDanhXuong(q.x, q.y - 4, '#ffe95a'); them(q, o.sat * 0.7); } A.phat('set'); } }],
  songQuyen: ['Liên Hoàn', (p) => `Đánh không ngừng: mỗi đòn trúng +${P_(0.03 * p)}%, tối đa 20`, '#ff6a58', { he: (m, o, P) => { if (!(P.dt.den > G.t)) P.dt.n = 0; P.dt.den = G.t + 1.6; P.dt.n = Math.min(20, P.dt.n + 1); if (P.dt.n % 5 === 0) IK.chu(P.x, P.y - 50, `Liên hoàn ${P.dt.n}`, '#ff8a70', 8); return 1 + 0.03 * P.dt.p * P.dt.n; } }],
  mocDay: ['Đu Đà', (p) => `Chạy nhanh khi đánh: mạnh +${P_(0.35 * p)}%`, '#c8b888', { he: (m, o, P) => (Math.abs(P.vx) > 100 || !P.dat ? 1 + 0.35 * P.dt.p : 1) }],
  batHuong: ['Tứ Phía', (p) => `Bị từ 3 quái vây: tên mạnh +${P_(0.4 * p)}%`, '#b878ff', { he: (m, o, P) => (IK.trongVung(P.x, P.y - 16, 150).length >= 3 ? 1 + 0.4 * P.dt.p : 1) }],
  phaoTre: ['Pháo Dây', (p) => `Trúng thì pháo nhỏ nổ lách tách ${Math.round(2 + p)} lần`, '#ff5030', { trung: (m, o, P, p) => { if (P.dt.cho > G.t) return; P.dt.cho = G.t + 0.5; const x = m.x, y = giua(m); for (let i = 1; i <= Math.round(2 + p); i++) sau(i * 0.14, () => { const a = x + IK.rnd(-22, 22), b = y + IK.rnd(-18, 10); IK.noHieu(a, b, 14, '#ff5030', 'lua'); for (const q of IK.trongVung(a, b, 16)) them(q, o.sat * 0.18); A.keu(700, 0.04, 'square', 0.07, 0.4); }); } }],
  butTran: ['Trận Đồ', (p) => `Đứng yên 1 giây vẽ trận: quái trong trận chịu +${P_(0.35 * p)}%`, '#3fbf8f', { moi: (P, dt, p) => { P.dt.yen = Math.abs(P.vx) < 8 && P.dat ? (P.dt.yen || 0) + dt : 0; if (P.dt.yen > 1 && !(P.dt.tran > G.t)) { const x = P.x, y = P.y; P.dt.tran = G.t + 5; P.dt.tx = x; fx(5, (g) => { g.strokeStyle = '#3fbf8f'; g.lineWidth = 1.4; g.beginPath(); g.ellipse(x, y - 1, 90, 9, 0, 0, 7); g.stroke(); g.beginPath(); g.ellipse(x, y - 1, 60, 6, 0, G.t, G.t + 4.4); g.stroke(); }); } }, he: (m, o, P) => (P.dt.tran > G.t && Math.abs(m.x - P.dt.tx) < 90 ? 1 + 0.35 * P.dt.p : 1) }],
  daiLua: ['Lụa Đào', (p) => `Cứ 4 lần trúng được một lớp khiên ${Math.round(10 * p)}`, '#ff8ab0', { trung: (m, o, P, p) => { if ((P.dt.n = (P.dt.n || 0) + 1) % 4) return; P.khien = Math.max(P.khien || 0, Math.round(10 * p)); P.khienT = 5; P.khienMau = '#ff8ab0'; vong(P.x, P.y - 16, 24, '#ff8ab0'); } }],
  daiDao: ['Trảm Tướng', (p) => `Một mình đối mặt một quái: mạnh +${P_(0.45 * p)}%`, '#e0ecff', { he: (m, o, P) => (IK.trongVung(m.x, giua(m), 110).length <= 1 ? 1 + 0.45 * P.dt.p : 1) }],
  noThan: ['Móng Rùa Vàng', (p) => `Mỗi 8 lần trúng, cột sáng từ trời ${P_(1.2 * p)}%`, '#ffd040', { trung: (m, o, P, p) => { if ((P.dt.n = (P.dt.n || 0) + 1) % 8 === 0) cotSang(m, o.sat * 1.2 * p, '#ffe890', 0.3); } }],
  songPhu: ['Cuồng Nộ', (p) => `Máu càng thấp càng mạnh, tối đa +${P_(0.6 * p)}%`, '#ff4040', { he: (m, o, P) => 1 + 0.6 * P.dt.p * (1 - P.hp / P.toiDa) }],
  khanRan: ['Gió Đồng', (p) => `Đánh trúng rút ngắn hồi chiêu ${(0.15 * p).toFixed(2)} giây`, '#e8e0d0', { trung: (m, o, P, p) => { const h = P.hoi[P.hon.id]; if (h) { h[0] -= 0.15 * p; h[1] -= 0.15 * p; } } }],
  danBauAm: ['Tri Âm', (p) => `Trúng là hồi thêm ${Math.round(2 * p)} mực`, '#70c8f0', { trung: (m, o, P, p) => { if (!(P.dt.cho > G.t)) { P.dt.cho = G.t + 0.25; IK.themMuc(Math.round(2 * p)); } } }],
  conTamKhuc: ['Phản Côn', (p) => `Bị đánh thì côn quét trả ${Math.round(30 * p)} và đỡ ${P_(Math.min(0.6, 0.15 * p))}%`, '#d88858', { dau: (o, P, p) => { vong(P.x, P.y - 16, 50, '#d88858'); for (const q of IK.trongVung(P.x, P.y - 16, 50)) them(q, 30 * p * IK.satCo(), { khongKB: false, dir: Math.sign(q.x - P.x) || 1 }); return { ...o, sat: o.sat * (1 - Math.min(0.6, 0.15 * p)) }; } }],
};
IK.DAC_TINH = DT;
IK.DANG_VK_TEN = ['Thường', 'Linh Khí', 'Huyền Thoại'];
IK.DANG_VK_DK = [null, { cap: 10, gia: 300 }, { cap: 20, gia: 800 }];
const dangV = IK.dangVk = (id) => IK.Save.d?.vk?.[id]?.dang || 1;

// ---------- móc vào trận ----------
const hienTai = () => {
  const P = G.P, id = P?.vk?.id, d = DT[id];
  if (!d) return null;
  if (P.dtId !== id) { P.dtId = id; P.dt = {}; }
  const f = dangV(id);
  P.dt.p = PT[f - 1];
  return { P, m: d[3], p: PT[f - 1], f };
};
let trongMoc = false;
const boc = (fn) => { if (trongMoc) return; trongMoc = true; try { fn(); } finally { trongMoc = false; } };
const DA_MOI = { phong: (m, o) => { if (!m.boss) { m.vx = (o.dir || G.P.dir) * 240; m.vy = -80; } }, tho: () => { if (Math.random() < 0.15) { const P = G.P; P.khien = Math.max(P.khien || 0, 8); P.khienT = 4; P.khienMau = '#c8a060'; } } };
const trungCu = IK.Player.trung;
IK.Player.trung = (m, o) => {
  const h = hienTai();
  if (!h || trongMoc) return trungCu(m, o);
  const P = G.P;
  let k = h.m.he ? h.m.he(m, o, P) : 1;
  k *= IK.BAC ? [1, 1.06, 1.14][h.f - 1] : 1;
  // đá mới và buff đánh
  if (P.da.includes('kim') && Math.random() < 0.1) { k *= 2; IK.chu(m.x, m.y - m.h - 6, 'Kim', '#fff0a0', 9); }
  if (IK.buffV('matTinh') && Math.random() * 100 < IK.buffV('matTinh')) { k *= 1.8; IK.chu(m.x, m.y - m.h - 6, 'Chí mạng', '#ffd040', 9); }
  if (o.ket) k *= 1 + IK.buffV('donNang') / 100;
  if (m.boss) k *= 1 + IK.buffV('sanTrum') / 100;
  const o2 = { ...o, sat: o.sat * k };
  trungCu(m, o2);
  boc(() => {
    h.m.trung?.(m, o2, P, h.p);
    for (const da of P.da) DA_MOI[da]?.(m, o2);
  });
};
const danhCu = IK.danh;
IK.danh = (m, o) => {
  const song = m.hp > 0, r = danhCu(m, o);
  if (song && m.hp <= 0 && G.P && G.run) {
    const h = hienTai(), P = G.P, x = m.x, y = m.y;
    h?.m.ha?.(m, P, h.p);
    if (P.da.includes('moc')) IK.hoiMau(2, true);
    if (IK.buffV('taiLoc') && !m.trieu) { IK.Save.d.hon += IK.buffV('taiLoc'); IK.Save.ghi(); IK.chu(x, y - 30, `+${IK.buffV('taiLoc')} nguyền hồn`, '#ffd040', 8); }
    if (IK.buffV('tanDu')) { IK.vong(x, y - 10, '#a0c8ff', 70, 3, 0.3); for (const q of IK.trongVung(x, y - 10, 70)) IK.trangThai(q, 'cham', 2, IK.buffV('tanDu') / 100); }
  }
  return r;
};
const dauCu = IK.dau;
IK.dau = (o) => {
  const P = G.P;
  if (!P || P.hp <= 0 || G.xong || P.ne > 0.05 || P.batTu > 0 || P.anNup > 0) return dauCu(o);
  if (o.loai === 'moi' && IK.buffV('daDay')) o = { ...o, sat: o.sat * (1 - IK.buffV('daDay') / 100) };
  const h = hienTai();
  if (h?.m.dau) boc(() => { o = h.m.dau(o, P, h.p); });
  const r = dauCu(o);
  if (r !== false) {
    if (IK.buffV('vungBuoc')) P.bat *= 1 - IK.buffV('vungBuoc') / 100;
    if (IK.buffV('gaiNhim')) boc(() => { for (const q of IK.trongVung(P.x, P.y - 16, 54)) them(q, IK.buffV('gaiNhim') * IK.satCo()); IK.vong(P.x, P.y - 16, '#c8e060', 54, 3, 0.25); });
  }
  return r;
};
const moiCu = IK.tuLuc;
IK.tuLuc = (P, dt) => {
  moiCu(P, dt);
  const h = hienTai();
  if (h) {
    h.m.moi?.(P, dt, h.p);
    if (P.don && P.don !== P.donCu) { P.donCu = P.don; h.m.vung?.(P, P.don, h.p); }
    if (h.f > 1 && Math.random() < dt * (h.f > 2 ? 16 : 6)) IK.hat('sao', P.x + P.dir * IK.rnd(10, 26), P.y - IK.rnd(8, 30), DT[P.vk.id][2], 1, 18, 0.4, -PI / 2, 0.5);
  }
  const di = (k) => { const nx = P.x + P.vx * dt * k; if (!IK.than || !IK.than(nx, P.y)) P.x = nx; };
  if (IK.buffV('chanGio') && P.dat && Math.abs(P.vx) > 40 && !P.don) di(IK.buffV('chanGio') / 100);
  if (IK.buffV('luotXa') && P.ne > 0) di(IK.buffV('luotXa') / 100);
  if (IK.buffV('caoChan') && P.vy < -260 && P.vyCu >= -100) P.vy *= 1 + IK.buffV('caoChan') / 100;
  P.vyCu = P.vy;
  if (IK.buffV('suoiMuc')) IK.themMuc(IK.buffV('suoiMuc') * dt);
  if (IK.buffV('khienSom') && P.mapKhien !== G.M) { P.mapKhien = G.M; P.khien = Math.max(P.khien || 0, IK.buffV('khienSom')); P.khienT = 20; P.khienMau = '#a0d8ff'; }
  if (IK.buffV('thuocHay') && P.binhCu > IK.Save.d.binh) IK.hoiMau(IK.buffV('thuocHay'), true);
  P.binhCu = IK.Save.d.binh;
};

// ---------- hình vũ khí theo dạng ----------
const DS = Object.keys(DT);
IK.VE_TIEN = (B, s, x, y, ga, dai) => {
  const id = s.vk.id, f = dangV(id);
  if (f < 2 || !DT[id]) return;
  const mau = DT[id][2], sang = IK.pha(mau, '#ffffff', 0.55), kieu = DS.indexOf(id) % 5, c = Math.cos(ga), sn = Math.sin(ga);
  const P = (l, v = 0) => [x + c * l - sn * v, y + sn * l + c * v];
  const n = f > 2 ? 4 : 2, t = s.gio;
  for (let i = 0; i < n; i++) {
    const l = dai * (0.45 + i * 0.6 / n);
    if (kieu === 0) B.elip(...P(l), 2.2, 2.2, mau).elip(...P(l), 0.9, 0.9, sang);
    else if (kieu === 1) B.da([P(l - 3, -1), P(l + 1, -8 - (f > 2 ? 3 : 0)), P(l + 3, -1)], mau);
    else if (kieu === 2) B.xuong(...P(l, -5), ...P(l + 2, 5), 1.4, 1.4, i % 2 ? sang : mau);
    else if (kieu === 3) B.xuong(...P(l, Math.sin(t * 8 + i) * 5), ...P(l + dai * 0.2, Math.sin(t * 8 + i + 1) * 5), 1.8, 0.8, mau);
    else B.da([P(l - 3), P(l, -3.4), P(l + 3), P(l, 3.4)], i % 2 ? sang : mau);
  }
  if (f > 2) {
    const dinh = P(dai + 3);
    for (let i = 0; i < 3 + (kieu % 3); i++) { const a = t * (3 + kieu) + i * PI * 2 / (3 + (kieu % 3)); B.elip(dinh[0] + Math.cos(a) * 8, dinh[1] + Math.sin(a) * 8, 1.8, 1.8, i % 2 ? sang : mau); }
  }
};

// ---------- phần giao diện ----------
IK.THEM_VK = (v, ui) => {
  const d = DT[v.id], vd = ui.D().vk[v.id], f = vd.dang || 1, dk = IK.DANG_VK_DK[f];
  const gia = dk && Math.round(dk.gia * IK.BAC[v.bac].gia / 10) * 10;
  return [
    ui.el('h3', '', `Đặc tính riêng: ${d[0]}`),
    ...IK.DANG_VK_TEN.map((ten, i) => ui.p(`${ten}${i + 1 === f ? ' ✓' : ''}: ${d[1](PT[i])}${i ? ` · sát thương +${[0, 6, 14][i]}%` : ''}`, i + 1 === f ? '' : 'mo')),
    dk ? ui.hang(ui.nutMua(`Tiến hóa ${IK.DANG_VK_TEN[f]} (cần cấp ${dk.cap})`, gia, () => { if (vd.cap < dk.cap || !ui.Sv.tra(gia)) return false; vd.dang = f + 1; }, { tat: vd.cap < dk.cap })) : ui.p('Đã là Huyền Thoại.', 'mo'),
  ];
};
IK.THEM_HON = (h, ui) => {
  const d = ui.Sv.honCua(h.id), f = d.dang || 1, dk = IK.DANG_DK[f];
  const gia = dk && Math.round(dk.gia * IK.BAC[h.bac].gia / 10) * 10;
  return [
    ui.el('h3', '', `Dạng: ${IK.DANG_TEN[f - 1]}`),
    ui.p('Linh Hóa: chiêu mạnh +20%, hồi nhanh 15%, ngoại hình mới.', f === 2 ? '' : 'mo'),
    ui.p(`Huyền Thoại: chiêu mạnh +45%, hồi nhanh 30%, ngoại hình lộng lẫy, mỗi chiêu kèm phép "${IK.HUYEN_THOAI[h.id][0]}".`, f === 3 ? '' : 'mo'),
    dk ? ui.hang(ui.nutMua(`Tiến hóa ${IK.DANG_TEN[f]} (cần cấp ${dk.cap})`, gia, () => { if (d.cap < dk.cap || !ui.Sv.traHon(gia)) return false; d.dang = f + 1; }, { hon: true, tat: d.cap < dk.cap })) : ui.p('Đã là Huyền Thoại.', 'mo'),
  ];
};

// ---------- 15 buff mới ----------
const bf = (id, ten, gia, mo, tuAi, bia) => IK.BUFF.push({ id, ten, gia, mo, tuAi, bia });
bf('matTinh', 'Mắt Tinh', [8, 14, 20], (v) => `${v}% đòn thành chí mạng`, 1, 'mat');
bf('donNang', 'Đòn Nặng', [20, 35, 55], (v) => `Đòn kết chuỗi mạnh +${v}%`, 1, 'ta');
bf('chanGio', 'Chân Gió', [12, 20, 30], (v) => `Chạy nhanh hơn ${v}%`, 1, 'gio');
bf('caoChan', 'Cẳng Cò', [8, 14, 20], (v) => `Nhảy cao hơn ${v}%`, 1, 'co');
bf('suoiMuc', 'Suối Mực', [1, 2, 3], (v) => `Tự hồi ${v} mực mỗi giây`, 2, 'suoi');
bf('taiLoc', 'Tài Lộc', [1, 2, 3], (v) => `Mỗi quái hạ được thêm ${v} nguyền hồn`, 2, 'dong');
bf('vungBuoc', 'Vững Bước', [35, 60, 85], (v) => `Bị đánh ít loạng choạng hơn ${v}%`, 2, 'goc');
bf('khienSom', 'Áo Sương', [20, 35, 50], (v) => `Vào map có khiên ${v}`, 3, 'suong');
bf('thuocHay', 'Thuốc Hay', [10, 20, 30], (v) => `Uống bình hồi thêm ${v} máu`, 3, 'thuoc');
bf('daDay', 'Da Dày', [25, 45, 65], (v) => `Bẫy và địa hình làm đau ít hơn ${v}%`, 3, 'rua');
bf('gaiNhim', 'Gai Nhím', [20, 35, 55], (v) => `Bị đánh thì gai đâm quái quanh ${v}`, 4, 'nhim');
bf('tanDu', 'Hơi Lạnh', [30, 45, 60], (v) => `Hạ quái làm chậm quái quanh ${v}%`, 4, 'bang');
bf('luotXa', 'Lướt Xa', [20, 35, 50], (v) => `Né đi xa hơn ${v}%`, 4, 'song');
bf('sanTrum', 'Gan Hùm', [12, 22, 32], (v) => `Đánh trùm mạnh +${v}%`, 5, 'hum');
bf('chieuNang', 'Phép Sâu', [15, 25, 40], (v) => `Tuyệt chiêu mạnh +${v}%`, 5, 'phep');
const o = (g, c, x, y, w, h) => { g.fillStyle = c; g.fillRect(x, y, w, h); };
const tg = (g, c, pts) => { g.fillStyle = c; g.beginPath(); pts.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.fill(); };
const net = (g, c, w, pts) => { g.strokeStyle = c; g.lineWidth = w; g.lineCap = 'round'; g.beginPath(); pts.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.stroke(); };
Object.assign((IK.BIA ||= {}), {  // trang xem hoạt ảnh không nạp ui.js
  mat: (g) => { tron(g, '#f4f0e0', 24, 28, 16, 10); tron(g, '#c8382c', 24, 28, 7); tron(g, '#100808', 24, 28, 3); for (const x of [12, 24, 36]) net(g, '#f4f0e0', 1.6, [[x, 16], [x + (x - 24) * 0.25, 9]]); },
  ta: (g) => { tg(g, '#8a8a98', [[10, 26], [38, 26], [34, 44], [14, 44]]); net(g, '#d8d8e8', 3, [[18, 25], [18, 15], [30, 15], [30, 25]]); net(g, '#ffd040', 1.6, [[8, 48], [40, 48]]); },
  gio: (g) => { for (const [y, l] of [[18, 26], [28, 32], [38, 20]]) net(g, '#a0f0e0', 3, [[8, y], [8 + l, y], [6 + l, y - 5], [2 + l, y - 3]]); },
  co: (g) => { net(g, '#f0f0f8', 3, [[20, 12], [30, 26], [20, 36], [24, 46]]); net(g, '#e89030', 2.4, [[17, 46], [30, 46]]); tron(g, '#f0f0f8', 20, 13, 6); tg(g, '#e89030', [[25, 11], [38, 15], [25, 16]]); },
  suoi: (g) => { for (let i = 0; i < 3; i++) net(g, ['#c8b0ff', '#8a60e8', '#5a38b0'][i], 3, [[8, 26 + i * 8], [16, 20 + i * 8], [24, 26 + i * 8], [32, 20 + i * 8], [40, 26 + i * 8]]); tron(g, '#c8b0ff', 24, 12, 4); },
  dong: (g) => { for (const [x, y] of [[18, 36], [30, 30], [22, 20]]) { tron(g, '#ffd040', x, y, 10); o(g, '#8a5c10', x - 3, y - 3, 6, 6); } },
  goc: (g) => { o(g, '#8a5c34', 18, 14, 12, 24); tg(g, '#6a4020', [[18, 34], [6, 46], [18, 42], [24, 48], [30, 42], [42, 46], [30, 34]]); tron(g, '#4a9a44', 24, 13, 11, 7); },
  suong: (g) => { tg(g, '#a0d8ff', [[16, 12], [32, 12], [42, 24], [34, 28], [34, 46], [14, 46], [14, 28], [6, 24]]); for (const [x, y] of [[19, 24], [30, 34], [20, 40]]) tron(g, '#ffffff', x, y, 2); },
  thuoc: (g) => { tg(g, '#c87838', [[16, 22], [32, 22], [38, 36], [32, 46], [16, 46], [10, 36]]); o(g, '#8a5020', 18, 16, 12, 6); o(g, '#f4e8c8', 17, 30, 14, 9); net(g, '#3a8a48', 3, [[24, 16], [32, 8], [38, 11]]); },
  rua: (g) => { tron(g, '#4a8a48', 24, 28, 17, 14); for (const [x, y] of [[24, 24], [16, 31], [32, 31]]) tron(g, '#88c060', x, y, 5); tron(g, '#4a8a48', 24, 45, 5); },
  nhim: (g) => { for (let i = 0; i < 9; i++) { const a = PI + i * PI / 8; net(g, '#e0e0c0', 2.4, [[24, 36], [24 + Math.cos(a) * 20, 36 + Math.sin(a) * 22]]); } tron(g, '#8a6a48', 24, 36, 12, 9); tron(g, '#100808', 31, 35, 1.8); },
  bang: (g) => { for (let i = 0; i < 3; i++) { const a = i * PI / 3; net(g, '#c8ecff', 3, [[24 - Math.cos(a) * 17, 28 - Math.sin(a) * 17], [24 + Math.cos(a) * 17, 28 + Math.sin(a) * 17]]); } tron(g, '#ffffff', 24, 28, 5); },
  song: (g) => { for (let i = 0; i < 3; i++) tg(g, `rgba(160,190,255,${0.35 + i * 0.3})`, [[10 + i * 10, 16], [22 + i * 10, 28], [10 + i * 10, 40]]); },
  hum: (g) => { tron(g, '#e08028', 24, 28, 16, 15); for (const x of [-12, 12]) tron(g, '#e08028', 24 + x, 15, 6); for (const x of [-10, 0, 10]) o(g, '#281408', 23 + x, 15, 3, 9); for (const x of [-7, 7]) tron(g, '#fff0a0', 24 + x, 28, 3); tron(g, '#fff0d8', 24, 38, 8, 5); },
  phep: (g) => { tg(g, '#ffd860', [[24, 8], [29, 22], [43, 24], [32, 32], [36, 46], [24, 38], [12, 46], [16, 32], [5, 24], [19, 22]]); tron(g, '#8a60e8', 24, 29, 6); },
});

// ---------- 4 đá khảm mới ----------
Object.assign(IK.DA, { phong: { ten: 'Đá Phong', mau: '#a0f0d0' }, tho: { ten: 'Đá Thổ', mau: '#c8a060' }, kim: { ten: 'Đá Kim', mau: '#ffe8a0' }, moc: { ten: 'Đá Mộc', mau: '#70c850' } });
IK.DA_MO_TA = 'Phong: hất quái · Thổ: 15% được khiên · Kim: 10% đòn gấp đôi · Mộc: hạ quái hồi 2 máu.';
})();
