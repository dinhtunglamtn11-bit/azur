// 8 vũ khí đánh theo hướng bấm ("thế") và bậc vũ khí.
// Thế: đang chạy + ĐÁNH, giữ LÊN + ĐÁNH, giữ XUỐNG + ĐÁNH.
(() => {
'use strict';
const IK = window.IK, G = IK.G, PI = Math.PI;

// ---------- bậc vũ khí ----------
IK.BAC = [
  { ten: 'Phàm', mau: '#b8c0c8', he: 1, gia: 1, tiLe: 6 },
  { ten: 'Lương', mau: '#6ad080', he: 1.04, gia: 1.4, tiLe: 3 },
  { ten: 'Linh', mau: '#b890ff', he: 1.08, gia: 2.2, tiLe: 1.6 },
  { ten: 'Thần', mau: '#ffc040', he: 1.13, gia: 3.6, tiLe: 0.7 },
];
const BAC = {
  but: 0, noGo: 0, songDao: 0, phuGiay: 0,
  guom: 1, donGanh: 1, na: 1, ong: 1, daoDa: 1, liem: 1, gayTre: 1, quat: 1, nghien: 1, tre: 1, sao: 1, cauLiem: 1,
  roi: 2, riuTieu: 2, mac: 2, noLien: 2, lao: 2, duc: 2, dayThung: 2, nonLa: 2, denLong: 2, chuyDa: 2, noGach: 2, phiTieu: 2, nhiKhuc: 2,
  cung: 3, dan: 3, songKiem: 3, chuong: 3, anNgoc: 3, kich: 3, denTroi: 3,
};

// ---------- thế ----------
// don: dáng đánh; he: hệ số sát thương đòn; vx/vy: đẩy người; giang: bổ xuống; lo: lơ lửng (giây)
// vung: [{dx, r, t, he, choang, mau, kb}] nổ sát thương; dan: [{goc, v, g, kieu, t, xuyen, he, r}]; hoi: máu
const vu = (dx, r, t, he, o = {}) => ({ dx, r, t, he, ...o });
const da = (goc, v, kieu, o = {}) => ({ goc, v, kieu, t: 0.6, xuyen: 2, he: 0.8, r: 7, ...o });
const sang = (chay, len, xuong) => ({ chay, len, xuong });
const the = (ten, don, o = {}) => ({ ten, don, ...o });

const moi = (v, bac, the_) => { IK.VK.push({ tam: 40, ...v, the: the_ }); BAC[v.id] = bac; };
moi({ id: 'thangLong', ten: 'Thương Thăng Long', he: 'can', mult: 1.15, toc: 'v', don: ['dam', 'quet', 'damLao'], cam: 'thangLong', tam: 60, xuyen: true, mo: 'Thương rồng: lao, hất trời, cắm đất.' }, 3, sang(
  the('Long Xuyên', 'damLao', { he: 1.7, vx: 330, vung: [vu(52, 34, 0.14, 0.6)] }),
  the('Thăng Long', 'boCao', { he: 1.3, vy: -340, vung: [vu(24, 40, 0.12, 0.9, { kb: 40 })] }),
  the('Giáng Long', 'nenLon', { he: 1.6, giang: true, vung: [vu(0, 60, 0.3, 1.2, { choang: 0.8 })] })));
moi({ id: 'buaLoi', ten: 'Búa Đôi Lôi', he: 'can', mult: 1.45, toc: 'c', don: ['chemXuong', 'boCao'], cam: 'buaLoi', tam: 42, choang: true, mo: 'Búa sấm: lốc xoáy, gọi sét, dậm đất.' }, 3, sang(
  the('Lốc Búa', 'xoayTron', { he: 1.2, vx: 210, vung: [vu(0, 48, 0.12, 0.7), vu(0, 48, 0.26, 0.7)] }),
  the('Gọi Sét', 'boCao', { he: 1, vung: [vu(46, 34, 0.25, 1.4, { set: true }), vu(96, 34, 0.38, 1.2, { set: true })] }),
  the('Dậm Đất', 'nenLon', { he: 1.5, giang: true, vung: [vu(-48, 36, 0.2, 1, { choang: 0.6 }), vu(48, 36, 0.2, 1, { choang: 0.6 })] })));
moi({ id: 'songQuyen', ten: 'Quyền Võ Vật', he: 'dong', mult: 0.9, toc: 'rn', don: ['dam', 'dam', 'hat', 'quet'], cam: 'songQuyen', tam: 28, mo: 'Tay không: cước bay, đấm móc, vật đất.' }, 1, sang(
  the('Cước Bay', 'damLao', { he: 1.8, vx: 300, vy: -130 }),
  the('Đấm Móc Trời', 'hat', { he: 1.7, vy: -300, vung: [vu(20, 30, 0.08, 0.7)] }),
  the('Vật Đất', 'nen', { he: 2, vung: [vu(26, 38, 0.18, 1.1, { choang: 1 })] })));
moi({ id: 'mocDay', ten: 'Móc Câu Dây', he: 'dong', mult: 1, toc: 'n', don: ['quet', 'keo', 'quatVong'], cam: 'mocDay', tam: 62, keo: true, mo: 'Kéo địch, đu lên cao, quét đất.' }, 2, sang(
  the('Móc Kéo', 'keo', { he: 1.4, vung: [vu(84, 40, 0.1, 0.8, { kb: -230 })] }),
  the('Đu Dây', 'hat', { he: 1, vy: -420, vung: [vu(0, 34, 0.05, 0.6)] }),
  the('Quét Chân', 'quet', { he: 1.2, vx: 160, vung: [vu(30, 40, 0.14, 0.8, { choang: 0.7 })] })));
moi({ id: 'batHuong', ten: 'Cung Bát Hướng', he: 'xa', mult: 1.05, toc: 'v', don: ['cung', 'cungManh'], cam: 'batHuong', dan: 'ten', mo: 'Bắn lên trời, bắn xuống đất, vừa lùi vừa bắn.' }, 3, sang(
  the('Hồi Mã Tiễn', 'banNoManh', { vx: -260, vy: -170, dan: [da(0.16, 380, 'ten'), da(0, 400, 'ten'), da(-0.16, 380, 'ten')] }),
  the('Xạ Nhật', 'banNo', { dan: [da(-PI / 2, 420, 'ten', { he: 1.3 }), da(-PI / 2 - 0.3, 390, 'ten'), da(-PI / 2 + 0.3, 390, 'ten')] }),
  the('Mưa Tên', 'banNo', { lo: 0.35, dan: [da(PI * 0.5, 400, 'ten'), da(PI * 0.36, 400, 'ten'), da(PI * 0.22, 400, 'ten')] })));
moi({ id: 'phaoTre', ten: 'Ống Pháo Tre', he: 'xa', mult: 1.3, toc: 'c', don: ['thoi', 'thoiManh'], cam: 'phaoTre', dan: 'ten', mo: 'Pháo nổ: bắn vòng cung, đặt mìn, giật lùi.' }, 2, sang(
  the('Giật Lùi', 'thoiManh', { vx: -310, dan: [da(0, 330, 'da', { he: 1.4, no: 40, t: 0.45 })] }),
  the('Pháo Thăng Thiên', 'thoi', { dan: [da(-1.05, 330, 'da', { g: 520, no: 44, t: 1.3, he: 1.5 })] }),
  the('Mìn Pháo', 'nen', { vung: [vu(16, 46, 0.9, 1.8, { mau: '#ff9a30', min: true })] })));
moi({ id: 'butTran', ten: 'Bút Trận Đồ', he: 'phap', mult: 1.1, toc: 'v', don: ['quet', 'hat', 'xoayTron'], cam: 'butTran', tam: 46, mo: 'Vẽ trận hồi máu, dựng cột mực, lướt để vệt.' }, 3, sang(
  the('Vệt Mực', 'damLao', { he: 1.3, vx: 320, vung: [vu(10, 30, 0.06, 0.5), vu(40, 30, 0.14, 0.5), vu(70, 30, 0.22, 0.5)] }),
  the('Cột Mực', 'boCao', { he: 1, vung: [vu(52, 30, 0.14, 1.2, { cot: true, kb: 30 }), vu(92, 30, 0.26, 1, { cot: true }), vu(132, 30, 0.38, 0.9, { cot: true })] }),
  the('Trận Sinh', 'nen', { hoi: 6, choLai: 5, vung: [vu(0, 62, 0.15, 0.6), vu(0, 62, 0.55, 0.6), vu(0, 62, 0.95, 0.6)] })));
moi({ id: 'daiLua', ten: 'Dải Lụa', he: 'phap', mult: 1, toc: 'v', don: ['quatDay', 'quatDay', 'quatVong'], cam: 'daiLua', tam: 68, mo: 'Lụa dài: cuốn địch, hất trời, múa vòng.' }, 1, sang(
  the('Cuốn Lụa', 'quatDay', { he: 1.3, vung: [vu(72, 36, 0.12, 0.8, { kb: -200 })] }),
  the('Hất Lụa', 'hat', { he: 1.3, vy: -220, vung: [vu(34, 44, 0.14, 1, { kb: 20 })] }),
  the('Múa Lụa', 'quatVong', { he: 1, vung: [vu(0, 70, 0.1, 0.7), vu(0, 70, 0.3, 0.7)] })));
for (const v of IK.VK) v.bac = BAC[v.id] ?? 0;
IK.heSoBac = (id) => IK.BAC[IK.vk(id)?.bac ?? 0].he;
IK.giaVk = (v) => Math.round(IK.GIA.vuKhi * IK.BAC[v.bac].gia / 10) * 10;
IK.chonVk = (ds) => { let x = Math.random() * ds.reduce((s, v) => s + IK.BAC[v.bac].tiLe, 0); return ds.find((v) => (x -= IK.BAC[v.bac].tiLe) <= 0) || ds[ds.length - 1]; };
IK.nhanBac = (v) => { const e = document.createElement('span'), b = IK.BAC[v.bac]; e.textContent = `◆ ${b.ten}`; e.style.cssText = `color:${b.mau};font-size:.86em;font-weight:700;display:block`; return e; };
IK.moTaThe = (v) => {
  if (!v.the) return null;
  const e = document.createElement('p'); e.className = 'nho';
  e.textContent = `Chạy + ĐÁNH: ${v.the.chay?.ten} · LÊN + ĐÁNH: ${v.the.len?.ten} · XUỐNG + ĐÁNH: ${v.the.xuong?.ten}`;
  return e;
};

// ---------- ra thế ----------
const DAI_THE = { rn: 0.34, n: 0.38, v: 0.44, c: 0.54 };
const sat = (P, he) => IK.HE[P.vk.he].goc * P.vk.mult * he * IK.satCo();
function banThe(P, d) {
  const goc = P.dir > 0 ? d.goc : PI - d.goc, mau = IK.mauMuc();
  IK.banNguoi({ x: P.x + P.dir * 10, y: P.y - 20, vx: Math.cos(goc) * d.v, vy: Math.sin(goc) * d.v, g: d.g || 0, r: d.r, kieu: d.kieu, mau: mau[3], mauSang: mau[5], t: d.t, xuyen: d.no ? 1 : d.xuyen, sat: sat(P, d.he), src: 'don',
    khiTrung: d.no ? undefined : (m, v) => IK.Player.trung(m, { sat: v.sat, ket: true, dir: Math.sign(v.vx) || P.dir, laDan: true }),
    khiHet: d.no ? (v) => { IK.noHieu(v.x, v.y, d.no, '#ff9a30', 'lua'); IK.noVung(v.x, v.y, d.no, { sat: v.sat, src: 'don' }); IK.Am.phat('H'); IK.rungMan(3); } : undefined });
}
function noThe(P, q) {
  const dir = P.dir, ox = P.x, oy = P.y;
  const tai = () => (q.min || q.set || q.cot ? [ox + dir * q.dx, oy] : [P.x + dir * q.dx, P.y]);
  const mau = q.mau || (q.set ? '#ffe95a' : IK.mauMuc()[3]);
  IK.vfx({ dur: q.t, ve(g) { if (!q.min) return; g.fillStyle = '#0b0816'; g.fillRect(ox + dir * q.dx - 5, oy - 9, 10, 9); g.fillStyle = Math.sin(G.t * 30) > 0 ? '#ff5030' : '#8a2a18'; g.fillRect(ox + dir * q.dx - 3, oy - 7, 6, 6); },
    het() {
      const [x, y] = tai();
      if (q.set) { IK.setDanhXuong(x, y, mau); IK.Am.phat('set'); }
      if (q.cot) IK.vfx({ dur: 0.35, ve(g, a) { const k = 1 - a.t / a.dur; g.globalAlpha = k; g.fillStyle = '#0b0816'; g.fillRect(x - 9, y - 62, 18, 62); g.fillStyle = mau; g.fillRect(x - 6 * k, y - 60, 12 * k, 60); g.globalAlpha = 1; } });
      for (const m of IK.trongVung(x, y - 18, q.r)) { IK.danh(m, { sat: sat(P, q.he), src: 'don', xuyen: true, dir: Math.sign(m.x - x) || dir, kb: q.kb ?? 90, ket: true }); if (q.choang && !m.boss) IK.trangThai(m, 'choang', q.choang); }
      for (const v of G.vat) if (v.hp > 0 && Math.abs(v.x - x) < q.r && Math.abs(v.y - y) < 40) v.pha(v, sat(P, q.he), dir);
      IK.vong(x, y - 16, mau, q.r, 3, 0.25); IK.hat('manh', x, y - 6, mau, 8, 90, 0.35);
      if (q.min) { IK.noHieu(x, y - 10, q.r, mau, 'lua'); IK.rungMan(4); IK.Am.phat('H'); }
    } });
}
// gọi từ player.js khi bấm đánh; trả về true nếu đã ra thế
IK.danhThe = (P) => {
  const ds = P.vk.the;
  if (!ds) return false;
  const giu = G.giu;
  let ke = P.ne > 0 && ds.ne ? 'ne' : giu.len && ds.len ? 'len' : giu.xuong && ds.xuong ? 'xuong' : !P.dat && ds.khong ? 'khong' : giu.trai !== giu.phai && Math.abs(P.vx) > 80 && ds.chay ? 'chay' : null;
  return !!ke && IK.raThe(P, ke);
};
IK.raThe = (P, ke) => {
  const ds = P.vk.the;
  P.choThe ||= {};
  if (P.choThe[ke] > G.t) return false; // chưa hồi thế thì đánh thường
  const t = ds[ke], move = IK.MOVES[t.don];
  P.choThe[ke] = G.t + (t.choLai || 0.9);
  const dai = DAI_THE[P.vk.toc];
  P.don = { i: 0, t: 0, dai, move: t.vx > 0 ? { ...move, luot: [t.vx * 0.4, t.vx] } : move, ket: true, trung: new Set(), ban: false, so: 0, khong: !P.dat, the: t };
  P.chuoi = 0;
  if (t.vy) { P.vy = t.vy; P.dat = false; P.bayT = G.t + 0.3; }
  if (t.vx < 0) { P.vx = P.dir * t.vx; P.khoa = 0.22; P.donLui = G.t + 0.22; }
  if (t.giang && !P.dat) { P.giang = true; P.vy = 400; P.vx = 0; }
  if (t.lo) { P.vy = -120; }
  if (t.hoi) IK.hoiMau(t.hoi, true);
  for (const d of t.dan || []) banThe(P, d);
  for (const q of t.vung || []) noThe(P, q);
  IK.chu(P.x, P.y - 46, t.ten, IK.BAC[P.vk.bac].mau, 9);
  return true;
};
const trungCu = IK.Player.trung;
IK.Player.trung = (m, o) => { const t = G.P.don?.the; trungCu(m, t && !o.laDan ? { ...o, sat: o.sat * (t.he || 1) } : o); };

// ---------- hình và tiếng ----------
const giong = { thangLong: 'mac', buaLoi: 'riu', songQuyen: 'gam', mocDay: 'cauLiem', batHuong: 'cung', phaoTre: 'ong', butTran: 'but', daiLua: 'day' };
for (const [m, c] of Object.entries(giong)) for (const bang of [IK.Hero.DANG, IK.Hero.CHAY, IK.DAI_VK]) bang[m] = bang[c];
Object.assign(IK.VE_VK, {
  thangLong: ({ day, da: d, tua, sang }) => { day(-18, 40, 1.7, 1.7, '#8a2c24'); for (const l of [-6, 6, 18, 30]) day(l, l + 3, 2.3, 2.3, '#e8c547'); day(38, 43, 3.6, 3, '#e8c547'); d([[42, -3], [52, -6], [62, 0], [52, 6], [42, 3]], sang || '#d8fff0'); d([[40, -3], [46, -10], [50, -5]], '#ffc040'); d([[40, 3], [46, 10], [50, 5]], '#ffc040'); tua(37, '#ff5a3a'); },
  buaLoi: ({ day, da: d, sang }) => { day(-9, 24, 1.8, 1.8, '#4a2c24'); day(-11, -8, 2.6, 2.6, '#ffc040'); d([[22, -12], [36, -10], [36, 10], [22, 12]], '#5a6a8a'); d([[24, -9], [30, -8], [30, -1], [24, -2]], '#98b0d8'); d([[34, -8], [28, 1], [33, 1], [27, 9], [37, -1], [32, -1]], sang || '#ffe95a'); },
  songQuyen: ({ B, P, day }) => { day(-3, 4, 3.4, 3.6, '#c0342c'); day(-4, -2, 3.8, 3.8, '#e8c547'); const a = P(6); B.elip(a[0], a[1], 4, 4, '#d8453a').elip(a[0] - 1, a[1] - 1, 1.8, 1.8, '#ff8a70'); },
  mocDay: ({ B, P, day, t }) => { day(-6, 8, 1.8, 1.8, '#6a4028'); let p = P(8); for (let i = 1; i <= 5; i++) { const q = P(8 + i * 7, Math.sin(i + t * 6) * 3); B.xuong(p[0], p[1], q[0], q[1], 0.8, 0.8, '#c8b888'); p = q; } B.xuong(...P(43), ...P(52, -3), 2, 1.6, '#a8b0c0').xuong(...P(52, -3), ...P(50, 8), 1.6, 1.2, '#a8b0c0').xuong(...P(50, 8), ...P(44, 6), 1.2, 0.5, '#d8e0f0'); },
  batHuong: ({ B, P, s }) => { const k = s.keo || 0; for (const d of [-1, 1]) B.xuong(...P(0, d * 3), ...P(6, d * 14), 2.2, 1.6, '#7a3ab0').xuong(...P(6, d * 14), ...P(-3, d * 24), 1.6, 0.8, '#ffc040').xuong(...P(-3, d * 24), ...P(-5 - k * 13, 0), 0.5, 0.5, '#f4f0ff'); const c = P(1); B.elip(c[0], c[1], 3.6, 3.6, '#ffc040').elip(c[0], c[1], 1.6, 1.6, '#ff5a3a'); },
  phaoTre: ({ day, da: d, t }) => { day(-8, 28, 4.4, 4.4, '#8aa838'); day(-8, 28, 1.2, 1.2, '#d0e070', -2, -2); for (const l of [-6, 6, 18]) day(l, l + 2, 5.2, 5.2, '#c0342c'); day(27, 31, 5.4, 5.4, '#e8c547'); d([[31, -3], [37 + Math.sin(t * 20) * 2, 0], [31, 3]], '#ff9a30'); },
  butTran: ({ day, da: d, tua, t }) => { day(-14, 26, 2.4, 2.4, '#c8a060'); day(-16, -13, 3.2, 3.2, '#e8c547'); day(25, 29, 4.4, 4.4, '#c0342c'); d([[29, -6], [38, -7], [50, 0], [38, 7], [29, 6]], '#1c1038'); d([[31, -3], [40, -3], [45, 0], [34, 0]], '#6a50c8'); tua(-16, '#3fbf8f'); },
  daiLua: ({ B, P, day, t, s }) => { day(-4, 6, 2, 2, '#e8c547'); let p = P(6); const gian = s.gian || 0; for (let i = 1; i <= 9; i++) { const q = P(6 + i * (4.4 + gian * 2), Math.sin(i * 0.8 - t * 8) * (7 - gian * 5)); B.xuong(p[0], p[1], q[0], q[1], 3.4 - i * 0.2, 3.2 - i * 0.2, i % 2 ? '#ff6a9a' : '#ffa0c0'); p = q; } },
});
})();
