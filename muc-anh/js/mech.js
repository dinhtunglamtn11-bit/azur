// Cơ chế riêng của 15 ải và vật trang trí biết phản ứng (không chặn đường, không gây sát thương, không cho thưởng cày được).
(() => {
'use strict';
const IK = window.IK;
const G = IK.G;
const O = IK.O;
const { kep } = IK;

// ---------- vật đánh được (vại, rễ, đèn...) ----------
// {x, y (đáy), w, h, hp, ve(g, v), khiPha(v), khiTrung(v), batTu}
IK.themVat = (o) => {
  const v = { w: 12, h: 14, hp: 1, trang: 0, ...o };
  v.pha = (q, sat) => {
    q.trang = 0.1;
    q.khiTrung?.(q, sat);
    if (q.batTu) return;
    q.hp -= sat;
    if (q.hp <= 0) { q.hp = 0; q.khiPha?.(q); }
  };
  G.vat.push(v);
  return v;
};

const veVai = (g, v) => IK.MV.vai(g, v);

// ---------- trang trí ----------// mỗi món: {kieu, x, y, goc (lắc), vg (vận tốc lắc), t}
const DECO = IK.DECO = {};
const lac = (d, dt) => { d.vg += (-d.goc * 26 - d.vg * 2.2) * dt; d.goc += d.vg * dt; };
// đẩy con lắc theo người, quái, nổ đi ngang
const chamLac = (d, r, cao, k = 1) => {
  const P = G.P;
  if (Math.abs(P.x - d.x) < r && Math.abs(P.y - 16 - (d.y + cao)) < 26 && Math.abs(P.vx) > 30) d.vg += P.vx * 0.0024 * k;
};
const gan = (d, r, cao = 0) => Math.abs(G.P.x - d.x) < r && Math.abs(G.P.y - 14 - (d.y - cao)) < 30;
const chem = (d, r, cao = 8) => G.P.don && Math.abs(G.P.x + G.P.dir * 22 - d.x) < r && Math.abs(G.P.y - 14 - (d.y - cao)) < 28;
const o = (g, c, x, y, w, h) => { g.fillStyle = c; g.fillRect(x, y, w, h); };
const tron = (g, c, x, y, r) => { g.fillStyle = c; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); };
const tg = (g, c, pts) => { g.fillStyle = c; g.beginPath(); pts.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.fill(); };
const duong = (g, c, w, pts) => { g.strokeStyle = c; g.lineWidth = w; g.beginPath(); pts.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.stroke(); };
// cho: 'treo' (bám trần/cao), 'san' (trên sàn)
const D = (ten, cho, ve, up) => (DECO[ten] = { cho, ve, up });

D('den', 'treo', (g, d) => {
  const x = d.x + Math.sin(d.goc) * 18, y = d.y + Math.cos(d.goc) * 18, mau = d.mau || '255,125,55';
  if (d.cot) { duong(g, '#0b0816', 4.5, [[d.x - 16, d.cot], [d.x - 16, d.y - 3], [d.x + 2, d.y]]); duong(g, '#6a4428', 2.5, [[d.x - 16, d.cot], [d.x - 16, d.y - 3], [d.x + 2, d.y]]); }
  duong(g, '#0b0816', 1, [[d.x, d.y], [x, y]]);
  if (!d.tat) IK.quang(g, x, y + 8, 56 + Math.sin(G.t * 11 + d.x) * 2, mau, 0.5);
  o(g, '#e8b450', x - 4, y - 1, 9, 2); o(g, '#b02c28', x - 5, y + 1, 11, 3); o(g, d.tat ? '#5a2420' : '#e8472c', x - 7, y + 4, 15, 8); o(g, '#b02c28', x - 5, y + 12, 11, 3); o(g, '#e8b450', x - 4, y + 15, 9, 2);
  if (!d.tat) { o(g, '#ff9a3c', x - 4, y + 4, 9, 8); o(g, '#ffd27a', x - 2, y + 5, 5, 6); }
  o(g, '#e8b450', x, y + 17, 1, 4); o(g, '#d8354a', x - 1, y + 21, 3, 5);
}, (d, dt) => { lac(d, dt); chamLac(d, 12, 24, 1.3); });
D('co', 'san', (g, d) => {
  const mau = G.M.ai.mau[8], dut = d.dut > 0;
  for (let j = -3; j <= 3; j++) { const c = (dut ? 3 : 7 + ((j * 5 + d.x) % 6 + 6) % 6) - Math.abs(j); duong(g, j % 2 ? mau : IK.pha(mau, '#000000', 0.4), 1.2, [[d.x + j * 2.2, d.y], [d.x + j * 2.6 + (d.goc * 9 + Math.sin(G.t * 2 + d.x + j) * 0.7) * c / 10, d.y - c * 0.6], [d.x + j * 3 + (d.goc * 16 + Math.sin(G.t * 2 + d.x + j) * 1.4) * c / 10, d.y - c]]); }
}, (d, dt) => {
  lac(d, dt); d.dut -= dt;
  if (gan(d, 10) && Math.abs(G.P.vx) > 20) d.vg += Math.sign(G.P.vx) * dt * 14;
  for (const m of G.mobs) if (Math.abs(m.x - d.x) < 12 && Math.abs(m.y - d.y) < 6 && Math.abs(m.x - (d.mx ?? m.x)) > 0.1) d.vg += dt * 8;
  if (chem(d, 20, 4) && !(d.dut > 0)) { d.dut = 8; IK.hat('la', d.x, d.y - 6, G.M.ai.mau[8], 6, 70, 0.8, -Math.PI / 2, 2); }
});
D('co_phuon', 'treo', (g, d) => { // cờ, phướn
  duong(g, '#0b0816', 2.5, [[d.x - 7, d.y], [d.x + 7, d.y]]);
  const pts = [[d.x - 6, d.y]], pts2 = [];
  for (let i = 1; i <= 4; i++) { const s = Math.sin(G.t * 2.4 + i + d.x) * i * 0.5 + d.goc * i * 6; pts.push([d.x - 6 + s, d.y + i * 7]); pts2.unshift([d.x + 6 + s, d.y + i * 7]); }
  tg(g, d.mau || '#8a2430', [...pts, [pts[4][0] + 6, pts[4][1] - 5], ...pts2, [d.x + 6, d.y]]);
  o(g, '#e8b450', d.x - 2 + d.goc * 8, d.y + 9, 4, 4);
}, (d, dt) => { lac(d, dt); chamLac(d, 10, 16, G.P.ne > 0 ? 3 : 1); });
D('day_leo', 'treo', (g, d) => {
  const n = 6;
  for (let i = 0; i < n; i++) { const k = (i + 1) / n, x = d.x + Math.sin(d.goc) * i * 6 * k + Math.sin(G.t * 1.3 + i + d.x) * k, y = d.y + i * 6; o(g, '#0b0816', x - 2, y, 4, 6); o(g, G.M.ai.canh === 'rung' ? '#4a7a3c' : '#7a6a74', x - 1, y + 0.5, 2, 5); if (i % 2) o(g, G.M.ai.canh === 'rung' ? '#6aa04c' : '#a898a0', x + 1, y + 2, 3, 1.5); }
}, (d, dt) => { lac(d, dt); if (gan(d, 8, -20) && Math.abs(G.P.vx) > 30) { d.vg += G.P.vx * 0.004; if (!d.keu) { d.keu = 1; if (G.M.ai.canh !== 'rung') IK.Am.keu(2200 + Math.random() * 400, 0.12, 'triangle', 0.015, 0.9); } } else d.keu = 0; });
D('vung', 'san', (g, d) => {
  g.fillStyle = 'rgba(90,150,210,.35)'; g.beginPath(); g.ellipse(d.x, d.y + 0.5, 15, 2.2, 0, 0, 7); g.fill();
  g.strokeStyle = 'rgba(200,230,255,.6)'; g.lineWidth = 0.6;
  if (d.gon > 0) { const k = 1 - d.gon; g.beginPath(); g.ellipse(d.x, d.y, 4 + k * 14, 1 + k * 2, 0, 0, 7); g.stroke(); }
  o(g, 'rgba(255,255,255,.35)', d.x - 7 + Math.sin(G.t * 2) * 3, d.y - 0.5, 5, 0.6);
  if (Math.abs(G.P.x - d.x) < 24 && Math.abs(G.P.y - d.y) < 3) { g.globalAlpha = 0.25; o(g, IK.HON ? G.P.hon.mau : '#fff', G.P.x - 4, d.y + 0.5, 8, 2); g.globalAlpha = 1; }
}, (d, dt) => { d.gon -= dt * 1.5; if (gan(d, 14) && Math.abs(G.P.y - d.y) < 3 && Math.abs(G.P.vx) > 30 && !(d.gon > 0.4)) { d.gon = 1; IK.hat('giot', d.x, d.y - 1, '#90c8ff', 5, 60, 0.4, -Math.PI / 2, 1.6); IK.Am.phat('chanNuoc'); } });
D('chim', 'san', (g, d) => { // chim, cóc, sóc: giật mình bỏ chạy
  if (d.bay > 1.6) return;
  const x = d.x + (d.bay ? d.huong * d.bay * 90 : 0), y = d.y - (d.bay ? (d.loai === 'coc' ? Math.abs(Math.sin(d.bay * 9)) * 14 : d.bay * d.bay * 60 + d.bay * 30) : 0), v = d.bay ? Math.sin(G.t * 30) : 0, h = d.huong || 1;
  if (d.loai === 'coc') { tron(g, '#0b0816', x, y - 3, 4); tron(g, '#5a8a3c', x, y - 3, 3); o(g, '#ffe070', x + h * 1.5, y - 6, 1.5, 1.5); }
  else if (d.loai === 'soc') { tron(g, '#0b0816', x, y - 4, 4); tron(g, '#a85a2c', x, y - 4, 3); tron(g, '#c87838', x - h * 4, y - 7, 2.6); tron(g, '#a85a2c', x + h * 3, y - 6, 2.2); }
  else if (d.loai === 'buom') { const yy = y - 12 + Math.sin(G.t * 3 + d.x) * 3, w = Math.abs(Math.sin(G.t * 14)) * 3.5; tg(g, d.mau || '#ffb0d0', [[x, yy], [x - w, yy - 3], [x - w * 0.7, yy + 2]]); tg(g, d.mau || '#ffb0d0', [[x, yy], [x + w, yy - 3], [x + w * 0.7, yy + 2]]); }
  else { tron(g, '#0b0816', x, y - 4, 3.6); tron(g, '#6a5a6a', x, y - 4, 2.7); o(g, '#e8a040', x + h * 2.5, y - 5, 2, 1); duong(g, '#8a7a8a', 1.4, [[x - 2, y - 4], [x - 5, y - 4 - v * 4]]); }
}, (d, dt) => { if (d.bay > 0) { d.bay += dt; if (d.bay > 9) d.bay = 0; } else if (gan(d, 34) || G.mobs.some((m) => Math.abs(m.x - d.x) < 24 && Math.abs(m.y - d.y) < 20 && m.di)) { d.bay = 0.01; d.huong = Math.sign(d.x - G.P.x) || 1; if (d.loai === 'coc') IK.Am.keu(180, 0.1, 'square', 0.02, 1.6); } });
D('mang', 'treo', (g, d) => {
  if (d.rach) { duong(g, 'rgba(220,220,240,.35)', 0.6, [[d.x, d.y], [d.x + 3 + Math.sin(G.t * 2) * 2, d.y + 12]]); return; }
  g.strokeStyle = 'rgba(220,220,240,.4)'; g.lineWidth = 0.5;
  for (let i = 0; i < 6; i++) { const a = i * Math.PI / 5; g.beginPath(); g.moveTo(d.x, d.y); g.lineTo(d.x + Math.cos(a) * 24, d.y + Math.sin(a) * 24); g.stroke(); }
  for (const r of [8, 15, 22]) { g.beginPath(); g.arc(d.x, d.y, r, 0, Math.PI); g.stroke(); }
}, (d) => { if (!d.rach && gan(d, 18, -12)) { d.rach = true; IK.hat('bui', d.x, d.y + 12, '#d8d8f0', 10, 30, 0.8); } });
D('nen', 'san', (g, d) => {
  o(g, '#0b0816', d.x - 3, d.y - 10, 6, 10); o(g, '#e8dcc0', d.x - 2, d.y - 9, 4, 9);
  if (!(d.tat > 0)) { const n = d.goc * 14; tg(g, '#ff8a2a', [[d.x - 2.5, d.y - 10], [d.x + n + Math.sin(G.t * 17 + d.x), d.y - 17], [d.x + 2.5, d.y - 10]]); tg(g, '#ffe080', [[d.x - 1, d.y - 10], [d.x + n * 0.6, d.y - 14], [d.x + 1, d.y - 10]]); IK.quang(g, d.x, d.y - 13, 22, '255,160,70', 0.45); }
}, (d, dt) => { lac(d, dt); d.tat -= dt; if (gan(d, 14) && Math.abs(G.P.vx) > 30) { d.vg += G.P.vx * 0.006; if (G.P.ne > 0) d.tat = 2.5; } });
D('cua', 'san', (g, d) => {
  const mo = d.goc, x = d.x;
  o(g, '#0b0816', x - 8, d.y - 34, 2.5, 34); o(g, '#0b0816', x + 7, d.y - 34, 2.5, 34); o(g, '#0b0816', x - 8, d.y - 36, 17.5, 3);
  const w = 13 * Math.max(0.15, Math.cos(mo)), vx = mo >= 0 ? x - 6 : x + 7 - w;
  if (!d.bung) { o(g, '#6a4428', vx, d.y - 33, w, 33); o(g, '#8a5c38', vx, d.y - 33, 1, 33); for (let i = 1; i < 4; i++) o(g, '#3a2414', vx, d.y - i * 9, w, 1); o(g, '#e8b450', vx + w * 0.7, d.y - 16, 1.5, 3); }
}, (d, dt) => {
  if (d.bung) return;
  lac(d, dt);
  if (gan(d, 9)) {
    if (G.P.ne > 0) { d.bung = true; IK.hat('manh', d.x, d.y - 16, '#8a5c38', 14, 150, 0.7, G.P.dir > 0 ? 0 : Math.PI, 1.4); IK.Am.phat('voGo'); IK.rungMan(2); for (const m of G.mobs) if (!m.boss && (m.x - d.x) * G.P.dir > 0 && Math.abs(m.x - d.x) < 36 && Math.abs(m.y - d.y) < 30) IK.danh(m, { sat: 6 * IK.satCo(), src: 'moi', dir: G.P.dir, kb: 220 }); }
    else if (Math.abs(G.P.vx) > 20) { d.vg += G.P.vx * 0.008; if (!d.keu) { d.keu = 1; IK.Am.keu(300, 0.25, 'sawtooth', 0.015, 1.4); } }
  } else d.keu = 0;
});
D('chuong_gio', 'treo', (g, d) => {
  duong(g, '#0b0816', 1, [[d.x, d.y], [d.x, d.y + 8]]); o(g, '#c8983c', d.x - 6, d.y + 8, 12, 3);
  for (let i = -1; i <= 1; i++) { const s = d.goc * (14 + i * 4) + Math.sin(G.t * 1.7 + i) * 0.6; duong(g, '#e8c870', 1.6, [[d.x + i * 4, d.y + 11], [d.x + i * 4 + s, d.y + 21 + (i ? 0 : 4)]]); }
}, (d, dt) => { lac(d, dt); if (gan(d, 9, -20) && !d.keu) { d.keu = 1; d.vg += (G.P.vx || 80) * 0.006; IK.Am.keu(1568, 0.5, 'sine', 0.025, 0.99); IK.Am.keu(2093, 0.4, 'sine', 0.015, 0.99, 0.08); } else if (!gan(d, 20, -20)) d.keu = 0; });
D('sach', 'san', (g, d) => {
  if (d.do_) { for (let i = 0; i < 4; i++) { g.save(); g.translate(d.x - 10 + i * 7, d.y - 2); g.rotate(i * 0.3 - 0.4); o(g, i % 2 ? '#c0342c' : '#3a5a8a', -4, -1.5, 9, 3); o(g, '#e9e2cf', -3, -0.5, 7, 1); g.restore(); } return; }
  o(g, '#5a3a24', d.x - 11, d.y - 11, 22, 3); o(g, '#3a2414', d.x - 9, d.y - 8, 2, 8); o(g, '#3a2414', d.x + 7, d.y - 8, 2, 8);
  for (let i = 0; i < 4; i++) { o(g, '#0b0816', d.x - 7 + (i % 2), d.y - 15 - i * 3.5, 14, 3.5); o(g, i % 2 ? '#c0342c' : '#3a5a8a', d.x - 6 + (i % 2), d.y - 14.5 - i * 3.5, 12, 2.5); }
}, (d) => { if (!d.do_ && (chem(d, 18) || (gan(d, 10) && G.P.ne > 0))) { d.do_ = true; IK.hat('la', d.x, d.y - 20, '#e9e2cf', 10, 80, 1.2, -Math.PI / 2, 2.6); IK.Am.phat('voGo'); } });
D('mon', 'san', (g, d) => { // sàn gỗ mục
  const l = d.lun || 0; for (let i = -2; i <= 2; i++) { o(g, '#0b0816', d.x + i * 7 - 3.5, d.y - 1 + l * (2 - Math.abs(i)) * 0.6, 7, 3.5); o(g, i % 2 ? '#6a4a30' : '#7a5838', d.x + i * 7 - 3, d.y - 0.5 + l * (2 - Math.abs(i)) * 0.6, 6, 2.5); }
}, (d, dt) => { const tren = gan(d, 16) && Math.abs(G.P.y - d.y) < 2; if (tren && !d.keu) { d.keu = 1; IK.Am.keu(140, 0.18, 'sawtooth', 0.02, 1.3); } if (!tren) d.keu = 0; d.lun = IK.tron(d.lun || 0, tren ? 1.6 : 0, Math.min(1, dt * 12)); });
D('dauChan', 'san', (g, d) => { if (!d.ds) return; for (const s of d.ds) { g.globalAlpha = Math.min(1, s.t / 2) * 0.5; o(g, '#05030c', s.x - 2, s.y - 0.5, 4, 1.2); } g.globalAlpha = 1; }, (d, dt) => { d.ds ||= []; for (const s of d.ds) s.t -= dt; d.ds = d.ds.filter((s) => s.t > 0); d.x = G.P.x; d.y = G.P.y; if (G.P.dat && Math.abs(G.P.vx) > 40 && (!d.ds.length || Math.abs(d.ds[d.ds.length - 1].x - G.P.x) > 11)) d.ds.push({ x: G.P.x, y: G.P.y, t: 4 }); });

// ---------- ba món riêng cho từng ải ----------
const linh = (ten, cho, ve, up) => D(ten, cho, ve, up);
const phanUng = (r, cao, fn) => (d, dt) => { lac(d, dt); const g2 = gan(d, r, cao); if (g2 && !d.cham) { d.cham = 1; fn?.(d); } else if (!g2) d.cham = 0; d.k = IK.tron(d.k || 0, g2 ? 1 : 0, Math.min(1, dt * 6)); if (chem(d, r + 10, cao)) d.vg += dt * 20 * G.P.dir; };
const rung = (mau, n = 8) => (d) => { d.vg += 3; IK.hat('la', d.x, d.y - 20, mau, n, 50, 1.4); };
// 1 rừng
linh('canh', 'treo', (g, d) => { duong(g, '#3a2414', 3, [[d.x - 16, d.y + 2], [d.x + 2 + d.goc * 8, d.y + 10], [d.x + 18, d.y + 8 + d.goc * 14]]); for (let i = 0; i < 5; i++) tron(g, i % 2 ? '#3a8a48' : '#2a6a38', d.x - 8 + i * 7 + d.goc * i * 3, d.y + 8 + (i % 2) * 5 + d.goc * i * 2, 5); }, phanUng(18, -26, rung('#6ac070')));
linh('soc', 'san', (g, d) => { d.loai = 'soc'; DECO.chim.ve(g, d); }, (d, dt) => DECO.chim.up(d, dt));
linh('reCo', 'san', (g, d) => { const c = 1 - (d.k || 0) * 0.6; for (const s of [-1, 1]) duong(g, '#6a4626', 3, [[d.x, d.y], [d.x + s * 9 * c, d.y - 7 * c], [d.x + s * 14 * c + Math.sin(G.t * 2 + s) * 1.5, d.y - 3]]); }, phanUng(22, 4, (d) => IK.Am.phat('chanCo')));
// 2 làng
linh('coiGao', 'san', (g, d) => { const k = d.k || 0; tg(g, '#0b0816', [[d.x - 12, d.y], [d.x - 9, d.y - 12], [d.x + 5, d.y - 12], [d.x + 8, d.y]]); tg(g, '#8a8090', [[d.x - 10, d.y], [d.x - 8, d.y - 11], [d.x + 4, d.y - 11], [d.x + 6, d.y]]); duong(g, '#8a5a30', 3, [[d.x + 18, d.y - 12], [d.x - 2, d.y - 20 + k * 9]]); o(g, '#6a4028', d.x - 5, d.y - 20 + k * 9, 5, 7); o(g, '#3a2414', d.x + 15, d.y - 12, 3, 12); }, phanUng(12, 14, (d) => { if (G.P.vy >= 0) IK.Am.phat('voGo'); IK.hat('bui', d.x - 2, d.y - 12, '#f0e8c8', 8, 30, 0.6); }));
linh('dayPhoi', 'treo', (g, d) => { duong(g, '#0b0816', 1, [[d.x - 24, d.y], [d.x, d.y + 5], [d.x + 24, d.y]]); for (const [dx, m, h] of [[-14, '#c0342c', 14], [0, '#d8d0c0', 11], [13, '#3a5a8a', 16]]) { const s = d.goc * 14 + Math.sin(G.t * 2 + dx) * 1.5; tg(g, m, [[d.x + dx - 5, d.y + 4], [d.x + dx + 5, d.y + 4], [d.x + dx + 5 + s, d.y + 4 + h], [d.x + dx - 5 + s, d.y + 4 + h]]); } }, (d, dt) => { lac(d, dt); chamLac(d, 24, 10, 1.6); });
linh('gieng', 'san', (g, d) => { tg(g, '#0b0816', [[d.x - 14, d.y], [d.x - 13, d.y - 14], [d.x + 13, d.y - 14], [d.x + 14, d.y]]); o(g, '#6a6470', d.x - 12, d.y - 13, 24, 13); for (let i = -12; i < 12; i += 6) o(g, '#4a4450', d.x + i, d.y - 7, 0.8, 7); o(g, '#04020a', d.x - 9, d.y - 14, 18, 2.5); o(g, '#3a2414', d.x - 14, d.y - 30, 2.5, 17); o(g, '#3a2414', d.x + 11.5, d.y - 30, 2.5, 17); tg(g, '#5a2a20', [[d.x - 19, d.y - 28], [d.x, d.y - 40], [d.x + 19, d.y - 28]]); if (d.k > 0.3) { g.globalAlpha = d.k * 0.6; g.strokeStyle = '#a0c8ff'; g.lineWidth = 0.6; for (let i = 0; i < 3; i++) { const r = ((G.t * 14 + i * 8) % 24); g.beginPath(); g.ellipse(d.x, d.y - 16 - r, 4 + r * 0.4, 2, 0, 0, 7); g.stroke(); } g.globalAlpha = 1; } }, phanUng(20, 10, () => { IK.Am.keu(220, 0.9, 'sine', 0.04, 0.6); IK.Am.keu(218, 0.9, 'sine', 0.02, 0.6, 0.35); }));
// 3 đèo
linh('bui', 'san', (g, d) => { const s = Math.sin(G.t * 16) * (d.k || 0) * 2 + d.goc * 6; for (const [dx, dy, r] of [[-11, -7, 9], [0, -11, 11], [11, -7, 9], [-5, -5, 8], [6, -4, 8]]) { tron(g, '#0b0816', d.x + dx + s * (dy / -11), d.y + dy, r); tron(g, dx % 2 ? '#5a6a2c' : '#4a5a24', d.x + dx + s * (dy / -11), d.y + dy, r - 1.2); } }, phanUng(20, 8, (d) => { IK.Am.phat('chanCo'); IK.hat('la', d.x, d.y - 10, '#8aa04a', 6, 60, 0.8); }));
linh('vetCao', 'san', (g, d) => { o(g, '#0b0816', d.x - 7, d.y - 46, 14, 46); o(g, '#4a3020', d.x - 6, d.y - 46, 12, 46); const k = d.k || 0; for (let i = -1; i <= 1; i++) duong(g, k > 0.2 ? `rgba(255,190,90,${k})` : '#2a1810', 1.4, [[d.x - 3 + i * 3.5, d.y - 34], [d.x + 1 + i * 3.5, d.y - 18]]); if (k > 0.3) IK.quang(g, d.x, d.y - 26, 20, '255,160,70', k * 0.5); }, phanUng(26, 24));
linh('daLan', 'san', (g, d) => { d.x2 ??= d.x; g.save(); g.translate(d.x2, d.y - 5); g.rotate((d.x2 - d.x) / 5); tron(g, '#0b0816', 0, 0, 6); tron(g, '#8a8078', 0, 0, 5); o(g, '#b0a89c', -3, -3, 3, 2); g.restore(); }, (d, dt) => { d.x2 ??= d.x; d.vx ||= 0; if (Math.abs(G.P.x - d.x2) < 9 && Math.abs(G.P.y - d.y) < 8 && Math.abs(G.P.vx) > 30) { d.vx = G.P.vx * 1.2; IK.Am.phat('chanDa'); } d.x2 = kep(d.x2 + d.vx * dt, d.x - 30, d.x + 30); d.vx *= Math.pow(0.08, dt); });
// 4 vách
linh('toChim', 'san', (g, d) => { const s = d.goc * 3; for (const [dx, m] of [[-4, '#f4efe0'], [3, '#e8e0cc'], [0, '#f8f4e8']]) { g.fillStyle = m; g.beginPath(); g.ellipse(d.x + dx + s, d.y - 8 - (dx === 0 ? 2 : 0), 3, 4, s * 0.1, 0, 7); g.fill(); } for (let i = -3; i <= 3; i++) duong(g, '#8a6a34', 1.4, [[d.x + i * 4 - 4, d.y - 2], [d.x - i * 2 + 4, d.y - 7]]); o(g, '#6a4a24', d.x - 13, d.y - 4, 26, 3); }, phanUng(20, 6, (d) => { d.vg += 2; IK.Am.keu(1800, 0.1, 'sine', 0.02, 1.3); }));
linh('longXoay', 'treo', (g, d) => { for (let i = 0; i < 5; i++) { const a = G.t * 1.6 + i * 1.3, x = d.x + Math.cos(a) * (10 + i * 4) + d.goc * 20, y = d.y + ((G.t * 12 + i * 17) % 60); g.save(); g.translate(x, y); g.rotate(a); o(g, '#e8d8c0', -4, -0.7, 8, 1.6); o(g, '#8a6a48', -5, -0.3, 10, 0.6); g.restore(); } }, (d, dt) => { lac(d, dt); chamLac(d, 30, 30, 2); });
linh('cauTreo', 'san', (g, d) => { const l = (d.k || 0) * 4; duong(g, '#8a6a44', 1.4, [[d.x - 30, d.y - 16], [d.x, d.y - 10 + l], [d.x + 30, d.y - 16]]); for (let i = -28; i <= 28; i += 8) { const y = d.y - 1 + l * (1 - (i / 30) ** 2); o(g, '#0b0816', d.x + i - 3.5, y, 7, 3); o(g, '#7a5434', d.x + i - 3, y + 0.5, 6, 2); duong(g, '#8a6a44', 0.6, [[d.x + i, y], [d.x + i, d.y - 16 + (6 + l) * (1 - (i / 30) ** 2)]]); } }, phanUng(28, 4, () => IK.Am.keu(160, 0.2, 'sawtooth', 0.02, 1.2)));
// 5 đầm
linh('laSung', 'san', (g, d) => { const l = (d.k || 0) * 2; for (const [dx, r] of [[-11, 8], [7, 10]]) { g.fillStyle = '#0b0816'; g.beginPath(); g.ellipse(d.x + dx, d.y - 1 + l, r + 1, 3, 0, 0, 7); g.fill(); g.fillStyle = '#3a8a58'; g.beginPath(); g.ellipse(d.x + dx, d.y - 1 + l, r, 2.3, 0, 0.3, 6); g.lineTo(d.x + dx, d.y - 1 + l); g.fill(); } tg(g, '#ff9ac0', [[d.x + 7, d.y - 2 + l], [d.x + 3, d.y - 8 + l], [d.x + 7, d.y - 6 + l], [d.x + 11, d.y - 8 + l]]); }, phanUng(18, 4, (d) => IK.hat('giot', d.x, d.y - 2, '#90c8ff', 4, 40, 0.4, -Math.PI / 2, 2)));
linh('suong', 'san', (g, d) => { const k = d.k || 0; g.globalAlpha = 0.16 * (1 - k * 0.7); for (let i = -2; i <= 2; i++) { g.fillStyle = '#d8ece8'; g.beginPath(); g.ellipse(d.x + i * 16 + Math.sin(G.t * 0.6 + i) * 6 + i * k * 18, d.y - 8, 20, 7, 0, 0, 7); g.fill(); } g.globalAlpha = 1; }, phanUng(36, 8));
linh('tuongCao', 'san', (g, d) => { const h = G.P.x > d.x ? 1 : -1; o(g, '#0b0816', d.x - 9, d.y - 6, 18, 6); o(g, '#6a6470', d.x - 8, d.y - 5, 16, 5); tg(g, '#8a848c', [[d.x - 6, d.y - 5], [d.x - 4, d.y - 18], [d.x + 4, d.y - 18], [d.x + 6, d.y - 5]]); tg(g, '#9a949c', [[d.x - 5 + h, d.y - 17], [d.x - 6 + h * 3, d.y - 28], [d.x - 2 + h * 2, d.y - 23], [d.x + 2 + h * 2, d.y - 23], [d.x + 6 + h * 3, d.y - 28], [d.x + 5 + h, d.y - 17], [d.x + h * 8, d.y - 18]]); o(g, '#ff5a40', d.x + h * 3 - 1.5, d.y - 22, 1.5, 1.5); }, () => {});
// 6 sông
linh('thuyen', 'san', (g, d) => { const b = Math.sin(G.t * 1.6 + d.x) * 2, l = (d.k || 0) * 2; g.save(); g.translate(d.x, d.y + b * 0.5 + l); g.rotate(b * 0.03 + d.goc * 0.2); tg(g, '#0b0816', [[-24, -9], [24, -9], [15, 1], [-15, 1]]); tg(g, '#6a4428', [[-22, -8], [22, -8], [14, 0], [-14, 0]]); o(g, '#8a5c38', -22, -8, 44, 1.5); duong(g, '#8a5a30', 1.6, [[6, -8], [22, -22]]); g.restore(); }, phanUng(24, 6));
linh('hoaDang', 'san', (g, d) => { d.x2 ??= d.x; const b = Math.sin(G.t * 2.2 + d.x) * 1.5, y = d.y - 3 + b; tg(g, '#e8708a', [[d.x2 - 8, y - 3], [d.x2 - 4, y + 2], [d.x2 + 4, y + 2], [d.x2 + 8, y - 3], [d.x2 + 3, y - 1], [d.x2, y - 5], [d.x2 - 3, y - 1]]); o(g, '#ffd877', d.x2 - 1, y - 7, 2, 4); IK.quang(g, d.x2, y - 5, 20, '255,170,90', 0.55); }, (d, dt) => { d.x2 ??= d.x; d.vx ||= 0; if (Math.abs(G.P.x - d.x2) < 12 && Math.abs(G.P.y - d.y) < 14) d.vx += (Math.sign(d.x2 - G.P.x) || 1) * dt * 90; d.x2 += d.vx * dt; d.vx *= Math.pow(0.4, dt); d.x2 = kep(d.x2, d.x - 50, d.x + 50); });
linh('caQuay', 'san', (g, d) => { const p = (G.t * 0.7 + d.x * 0.01) % 3; if (p < 0.6 || d.nhay > 0) { const k = d.nhay > 0 ? 1 - d.nhay : p / 0.6, x = d.x - 14 + k * 28, y = d.y - Math.sin(k * Math.PI) * 18; g.save(); g.translate(x, y); g.rotate((k - 0.5) * 2); tg(g, '#0b0816', [[-7, 0], [0, -4], [8, 0], [0, 4]]); tg(g, '#90b8d8', [[-5, 0], [0, -2.5], [6, 0], [0, 2.5]]); tg(g, '#90b8d8', [[-5, 0], [-10, -3], [-10, 3]]); g.restore(); } }, (d, dt) => { d.nhay -= dt * 1.6; if (gan(d, 14) && !(d.nhay > -1)) { d.nhay = 1; IK.hat('giot', d.x, d.y - 2, '#90c8ff', 6, 70, 0.5, -Math.PI / 2, 1.8); IK.Am.phat('T'); } });
// 7 biển
linh('luoi', 'treo', (g, d) => { g.strokeStyle = '#a89878'; g.lineWidth = 0.6; const s = d.goc * 18; for (let i = -3; i <= 3; i++) { g.beginPath(); g.moveTo(d.x + i * 6, d.y); g.quadraticCurveTo(d.x + i * 4 + s * 0.4, d.y + 14, d.x + i * 7 + s, d.y + 28); g.stroke(); } for (let j = 1; j <= 4; j++) { g.beginPath(); g.moveTo(d.x - 18 + s * j / 4, d.y + j * 7); g.quadraticCurveTo(d.x + s * j / 4, d.y + j * 7 + 4, d.x + 18 + s * j / 4, d.y + j * 7); g.stroke(); } for (const i of [-12, 2, 14]) tron(g, '#c86a3c', d.x + i + s * 0.9, d.y + 27, 2.5); }, (d, dt) => { lac(d, dt); chamLac(d, 20, 18, 1.4); });
linh('oc', 'san', (g, d) => { const k = d.k || 0; if (k < 0.5) { o(g, '#e8a890', d.x + 2, d.y - 3, 7, 2.5); o(g, '#0b0816', d.x + 8, d.y - 7, 1, 4); o(g, '#0b0816', d.x + 6, d.y - 6, 1, 3); } tron(g, '#0b0816', d.x, d.y - 5, 6); tron(g, '#c88a5a', d.x, d.y - 5, 5); duong(g, '#8a4a30', 1, [[d.x - 4, d.y - 4], [d.x - 1, d.y - 9], [d.x + 3, d.y - 6], [d.x, d.y - 3], [d.x - 1, d.y - 5]]); }, phanUng(22, 4));
linh('xacThuyen', 'san', (g, d) => { const s = Math.sin(G.t + d.x) * 0.02 + d.goc * 0.08; g.save(); g.translate(d.x, d.y); g.rotate(s); for (const [dx, h] of [[-22, 20], [-12, 30], [0, 34], [13, 26], [24, 14]]) duong(g, '#3a2c28', 3.5, [[dx - 4, 0], [dx, -h * 0.6], [dx + 6, -h]]); duong(g, '#5a4438', 4, [[-30, -5], [32, -3]]); g.restore(); }, phanUng(30, 16, () => IK.Am.keu(110, 0.5, 'sawtooth', 0.02, 1.3)));
// 8 núi Tản
linh('thac', 'treo', (g, d) => { const k = d.k || 0; g.globalAlpha = 0.45; for (let i = 0; i < 9; i++) { const dx = -12 + i * 3, tach = k * (dx < 0 ? -9 : 9); o(g, i % 3 ? '#80b8ff' : '#e0f4ff', d.x + dx, d.y, 2, 34); if (G.P.y - 20 > d.y) o(g, i % 3 ? '#80b8ff' : '#e0f4ff', d.x + dx + tach, d.y + 34, 2, 40); for (let j = 0; j < 3; j++) o(g, '#ffffff', d.x + dx + (j ? tach : 0), d.y + ((G.t * 90 + j * 26 + i * 11) % 74), 1, 4); } g.globalAlpha = 1; }, (d, dt) => { d.k = IK.tron(d.k || 0, Math.abs(G.P.x - d.x) < 16 && G.P.y > d.y && G.P.y < d.y + 100 ? 1 : 0, Math.min(1, dt * 8)); if (d.k > 0.5 && Math.random() < dt * 14) IK.hat('giot', G.P.x, G.P.y - 28, '#90c8ff', 2, 50, 0.4); });
linh('caChep', 'san', (g, d) => { const p = (G.t * 0.5 + d.x * 0.013) % 1, y = d.y - p * 46, x = d.x + Math.sin(p * 9) * 5; if (p < 0.85) { g.save(); g.translate(x, y); g.rotate(-1.3 + Math.sin(p * 18) * 0.3); tg(g, '#e8602c', [[-6, 0], [0, -3], [7, 0], [0, 3]]); tg(g, '#ffd877', [[-5, 0], [-10, -4], [-9, 4]]); g.restore(); } g.globalAlpha = 0.35; o(g, '#80b8ff', d.x - 6, d.y - 50, 12, 50); g.globalAlpha = 1; }, () => {});
linh('bia', 'san', (g, d) => { o(g, '#0b0816', d.x - 10, d.y - 28, 20, 28); o(g, '#6a7078', d.x - 9, d.y - 27, 18, 27); tron(g, '#6a7078', d.x, d.y - 27, 9); const k = d.k || 0; for (let i = 0; i < 4; i++) { o(g, `rgba(${k > 0.2 ? '160,230,255' : '50,56,66'},${k > 0.2 ? k : 1})`, d.x - 5, d.y - 27 + i * 6, 4, 3); o(g, `rgba(${k > 0.2 ? '160,230,255' : '50,56,66'},${k > 0.2 ? k : 1})`, d.x + 2, d.y - 25 + i * 6, 3.5, 3.5); } if (k > 0.3) IK.quang(g, d.x, d.y - 18, 24, '120,200,255', k * 0.4); }, phanUng(22, 16, () => IK.Am.keu(880, 0.5, 'sine', 0.02, 1.1)));
// 9 chiến trường
linh('coRach', 'san', (g, d) => { o(g, '#0b0816', d.x - 1.5, d.y - 52, 3.5, 52); const pts = [[d.x + 2, d.y - 51]]; for (let i = 1; i <= 4; i++) pts.push([d.x + 2 + i * 7, d.y - 51 + Math.sin(G.t * 5 + i + d.x) * i * 0.8]); tg(g, '#a82c24', [...pts, [d.x + 24, d.y - 42], [d.x + 30, d.y - 36], [d.x + 16, d.y - 38], [d.x + 18, d.y - 30], [d.x + 2, d.y - 34]]); o(g, '#e8c547', d.x + 8, d.y - 46, 6, 6); }, () => {});
linh('giao', 'san', (g, d) => { for (const [dx, a, h] of [[-9, -0.25, 34], [2, 0.12, 40], [11, 0.35, 28]]) { const q = a + d.goc * 0.5; const x = d.x + dx + Math.sin(q) * h, y = d.y - Math.cos(q) * h; duong(g, '#6a4a30', 2, [[d.x + dx, d.y], [x, y]]); tg(g, '#c8c4d8', [[x - 2.5, y + 1], [x + Math.sin(q) * 8, y - Math.cos(q) * 8], [x + 2.5, y + 1]]); } }, phanUng(18, 16, (d) => { d.vg += 4; IK.Am.keu(1400, 0.2, 'triangle', 0.02, 0.9); }));
linh('tre', 'san', (g, d) => { for (const [dx, h] of [[-8, 54], [0, 66], [9, 46]]) { let px = d.x + dx, py = d.y; for (let i = 1; i <= 6; i++) { const x = d.x + dx + d.goc * i * i * 1.3 + Math.sin(G.t * 1.2 + dx) * i * 0.2, y = d.y - h * i / 6; duong(g, '#0b0816', 4, [[px, py], [x, y]]); duong(g, '#9a9a48', 2.4, [[px, py], [x, y]]); o(g, '#5a5a24', x - 2, y, 4, 1); px = x; py = y; } for (let i = -1; i <= 1; i += 2) tg(g, '#6a8a30', [[px, py + 4], [px + i * 12, py - 2], [px + i * 6, py + 6]]); } }, (d, dt) => { lac(d, dt); chamLac(d, 16, -20, 1); if (G.P.chieuDang?.id === 'nguaSat' && Math.abs(G.P.x - d.x) < 60) d.vg += G.P.dir * dt * 30; });
// 10 thành
linh('trongCanh', 'san', (g, d) => { const k = d.gon > 0 ? Math.sin(d.gon * 40) * d.gon * 2 : 0; o(g, '#3a2414', d.x - 14, d.y - 30, 3, 30); o(g, '#3a2414', d.x + 11, d.y - 30, 3, 30); tron(g, '#0b0816', d.x, d.y - 18 + k, 13); tron(g, '#a8382c', d.x, d.y - 18 + k, 11.5); tron(g, '#e8d0a0', d.x, d.y - 18 + k, 8.5); g.strokeStyle = '#8a5a30'; g.lineWidth = 0.8; for (const r of [3, 6]) { g.beginPath(); g.arc(d.x, d.y - 18 + k, r, 0, 7); g.stroke(); } }, (d, dt) => { d.gon -= dt; if (chem(d, 18, 18) && !(d.gon > 0.2)) { d.gon = 0.6; IK.Am.phat('trong'); IK.vong(d.x, d.y - 18, '#ffd877', 40, 2, 0.4); for (const m of G.mobs) if (Math.abs(m.x - d.x) < 110 && !m.boss) m.thuc = true; } });
linh('noBo', 'san', (g, d) => { const a = Math.atan2(G.P.y - 20 - (d.y - 18), G.P.x - d.x); d.a = IK.tron(d.a || 0, a, 0.03); o(g, '#3a2414', d.x - 2, d.y - 16, 4, 16); o(g, '#3a2414', d.x - 9, d.y - 3, 18, 3); g.save(); g.translate(d.x, d.y - 18); g.rotate(d.a); o(g, '#0b0816', -11, -3, 23, 6); o(g, '#6a4428', -10, -2, 21, 4); duong(g, '#c8983c', 2, [[7, -11], [12, 0], [7, 11]]); duong(g, '#d8d0c0', 0.6, [[7, -11], [0, 0], [7, 11]]); g.restore(); }, () => {});
linh('gachRoi', 'treo', (g, d) => { for (let i = -2; i <= 2; i++) { o(g, '#0b0816', d.x + i * 8 - 4, d.y, 8, 6); o(g, '#6a5070', d.x + i * 8 - 3.5, d.y + 0.5, 7, 5); } }, (d, dt) => { if ((G.P.truot && Math.abs(G.P.x - d.x) < 60) || gan(d, 24, -30)) if (Math.random() < dt * 8) IK.hat('manh', d.x + (Math.random() - 0.5) * 32, d.y + 6, '#8a7090', 1, 20, 0.8, Math.PI / 2, 0.5); });
// 11 hang
linh('thachNhu', 'treo', (g, d) => { const s = d.goc * 3; for (const [dx, h] of [[-9, 18], [0, 30], [8, 14]]) { tg(g, '#0b0816', [[d.x + dx - 5.5, d.y], [d.x + dx + s, d.y + h + 1.5], [d.x + dx + 5.5, d.y]]); tg(g, '#6a6478', [[d.x + dx - 4, d.y], [d.x + dx + s, d.y + h], [d.x + dx + 4, d.y]]); duong(g, '#a8a2b8', 0.8, [[d.x + dx - 2, d.y], [d.x + dx + s - 0.5, d.y + h - 4]]); } }, (d, dt) => { lac(d, dt); if (G.rung > 2 && Math.abs(G.P.x - d.x) < 160) { d.vg += dt * 16; if (Math.random() < dt * 14) IK.hat('bui', d.x, d.y + 30, '#b0a8c0', 2, 20, 0.8); } });
linh('doiTo', 'treo', (g, d) => { if (d.bay > 4) return; for (let i = 0; i < 5; i++) { const x = d.x - 12 + i * 6 + (d.bay ? (i - 2) * d.bay * 46 : 0), y = d.y + 4 + (i % 2) * 4 + (d.bay ? -Math.sin(d.bay * 3 + i) * 18 + d.bay * 18 : 0), v = d.bay ? Math.sin(G.t * 28 + i) * 4 : 0; tg(g, '#1a1020', [[x, y], [x - 6, y - 2 - v], [x - 3, y + 2], [x, y + 4], [x + 3, y + 2], [x + 6, y - 2 - v]]); if (d.bay) o(g, '#ff5a40', x - 1, y + 1, 1, 1); } }, (d, dt) => { if (d.bay > 0) { d.bay += dt; if (d.bay > 12) d.bay = 0; } else if (Math.abs(G.P.x - d.x) < 44 && Math.abs(G.P.y - d.y) < 110) { d.bay = 0.01; IK.Am.keu(3000, 0.3, 'square', 0.012, 0.6); } });
linh('vongTieng', 'san', (g, d) => { if (d.gon > 0) { g.strokeStyle = `rgba(190,190,220,${d.gon * 0.5})`; g.lineWidth = 0.8; const r = (1 - d.gon) * 34; g.beginPath(); g.arc(d.x, d.y, r, Math.PI, 0); g.stroke(); g.beginPath(); g.arc(d.x, d.y, r * 0.6, Math.PI, 0); g.stroke(); } for (const [dx, h] of [[-8, 6], [1, 9], [9, 5]]) tg(g, '#5a5468', [[d.x + dx - 4, d.y], [d.x + dx, d.y - h], [d.x + dx + 4, d.y]]); }, (d, dt) => { d.gon -= dt * 1.4; if (gan(d, 16) && Math.abs(G.P.vx) > 40 && !(d.gon > 0)) { d.gon = 1; IK.Am.xao(0.08, 1100, 0.04, 0.22); IK.Am.xao(0.08, 900, 0.02, 0.45); } });
// 12 nghĩa địa
linh('tienGiay', 'san', (g, d) => { d.ds ||= [0, 1, 2, 3, 4, 5].map((i) => ({ x: d.x - 14 + i * 6, y: d.y - 1, vy: 0, vx: 0 })); for (const s of d.ds) { o(g, '#e8e0c0', s.x - 2.5, s.y - 2.5, 5, 3); o(g, '#c89a40', s.x - 1, s.y - 2, 2, 2); } }, (d, dt) => { if (!d.ds) return; for (const s of d.ds) { if (Math.abs(G.P.x - s.x) < 12 && Math.abs(G.P.y - s.y) < 8 && Math.abs(G.P.vx) > 40) { s.vy = -60 - Math.random() * 60; s.vx = G.P.vx * (0.5 + Math.random() * 0.5); } s.vy += 200 * dt; s.vy *= Math.pow(0.2, dt); s.x += s.vx * dt; s.y += s.vy * dt; s.vx *= Math.pow(0.3, dt); if (s.y > d.y - 1) { s.y = d.y - 1; s.vy = 0; s.vx *= 0.9; } } });
linh('huong', 'san', (g, d) => { o(g, '#0b0816', d.x - 7, d.y - 6, 14, 6); o(g, '#8a6a40', d.x - 6, d.y - 5, 12, 5); for (const dx of [-3, 0, 3]) { o(g, '#a8382c', d.x + dx, d.y - 17, 0.9, 12); o(g, '#ff8a40', d.x + dx, d.y - 18, 1.2, 1.5); g.strokeStyle = 'rgba(220,220,230,.4)'; g.lineWidth = 0.8; g.beginPath(); g.moveTo(d.x + dx, d.y - 18); const re = (d.k || 0) * (dx <= 0 ? -16 : 16); g.bezierCurveTo(d.x + dx + Math.sin(G.t * 2 + dx) * 5 + re, d.y - 28, d.x + dx - Math.sin(G.t * 2.4) * 6 + re, d.y - 38, d.x + dx + Math.sin(G.t + dx) * 7 + re, d.y - 50); g.stroke(); } }, phanUng(18, 14));
linh('biaNghieng', 'san', (g, d) => { d.ng = Math.min(0.35, (d.ng || 0.04) + (d.k || 0) * 0.002); g.save(); g.translate(d.x, d.y); g.rotate(d.ng * (d.x % 2 ? 1 : -1)); o(g, '#0b0816', -8, -22, 16, 22); o(g, '#70727a', -7, -21, 14, 21); tron(g, '#70727a', 0, -21, 7); o(g, '#3a3c44', -1, -22, 2, 12); o(g, '#3a3c44', -4, -19, 8, 2); g.restore(); }, phanUng(20, 12));
// 13 Nại Hà
linh('biNgan', 'san', (g, d) => { const k = d.k || 0; for (const [dx, h] of [[-9, 14], [0, 19], [8, 12]]) { duong(g, '#3a6a3c', 1, [[d.x + dx, d.y], [d.x + dx + d.goc * 4, d.y - h]]); for (let i = -3; i <= 3; i++) duong(g, '#e8304c', 1, [[d.x + dx + d.goc * 4, d.y - h], [d.x + dx + i * 2.4 * (1 - k * 0.75), d.y - h - 5 * (1 - k * 0.3) - (3 - Math.abs(i)) - k * 2], [d.x + dx + i * 3 * (1 - k * 0.85), d.y - h - 1 - k * 7]]); } }, phanUng(22, 12));
linh('duaLua', 'san', (g, d) => { const k = d.k || 0; for (const s of [-1, 1]) { g.strokeStyle = `rgba(200,230,255,${0.3 + k * 0.4})`; g.lineWidth = 1.4; g.beginPath(); g.moveTo(d.x + s * 14, d.y); const tx = IK.tron(d.x + s * 4, G.P.x + s * 6, k), ty = IK.tron(d.y - 30, G.P.y - 6, k); g.bezierCurveTo(d.x + s * 20, d.y - 14, tx + Math.sin(G.t * 3 + s) * 9, ty - 8, tx, ty); g.stroke(); } }, phanUng(26, 14));
linh('songMa', 'san', (g, d) => { g.globalAlpha = 0.35; for (let i = -1; i <= 1; i++) { const p = (G.t * 0.35 + i * 0.33 + d.x * 0.01) % 1, a = Math.sin(p * Math.PI), x = d.x + i * 20, y = d.y + 7 - a * 4; g.globalAlpha = a * 0.45; g.fillStyle = '#c8e0d0'; g.beginPath(); g.ellipse(x, y, 5, 6, 0, 0, 7); g.fill(); o(g, '#10060c', x - 3, y - 2, 2, 2); o(g, '#10060c', x + 1, y - 2, 2, 2); g.fillStyle = '#10060c'; g.beginPath(); g.ellipse(x, y + 3, 1.6, 2, 0, 0, 7); g.fill(); } g.globalAlpha = 1; }, () => {});
// 14 điện
linh('canLy', 'san', (g, d) => { const a = d.goc * 0.6 + Math.sin(G.t * 0.8) * 0.06; o(g, '#c8983c', d.x - 1.5, d.y - 40, 3, 40); o(g, '#8a6420', d.x - 9, d.y - 3, 18, 3); const ax = Math.cos(a) * 18, ay = Math.sin(a) * 18; duong(g, '#e8c060', 2, [[d.x - ax, d.y - 38 - ay], [d.x + ax, d.y - 38 + ay]]); for (const s of [-1, 1]) { const x = d.x + s * ax, y = d.y - 38 + s * ay; duong(g, '#c8983c', 0.7, [[x - 6, y + 14], [x, y], [x + 6, y + 14]]); g.fillStyle = '#c8983c'; g.beginPath(); g.ellipse(x, y + 14, 8, 3, 0, 0, Math.PI); g.fill(); } }, phanUng(24, 24, (d) => { d.vg += 2; }));
linh('soSinhTu', 'san', (g, d) => { o(g, '#3a1410', d.x - 8, d.y - 14, 16, 14); o(g, '#6a2418', d.x - 14, d.y - 18, 28, 5); o(g, '#e9e2cf', d.x - 12, d.y - 22, 12, 5); o(g, '#e9e2cf', d.x + 0.5, d.y - 22, 12, 5); for (let i = 0; i < 4; i++) { o(g, '#2a1810', d.x - 10 + i * 2.5, d.y - 21, 1, 3); o(g, '#a8241c', d.x + 2 + i * 2.5, d.y - 21, 1, 3); } const k = (G.t * (1 + (d.k || 0) * 5)) % 2; if (k < 1) tg(g, '#f8f4e8', [[d.x, d.y - 18], [d.x + Math.cos(k * Math.PI) * 12, d.y - 22 - Math.sin(k * Math.PI) * 9], [d.x + Math.cos(k * Math.PI) * 12, d.y - 17 - Math.sin(k * Math.PI) * 9]]); }, phanUng(24, 16));
linh('chuongLon', 'treo', (g, d) => { g.save(); g.translate(d.x, d.y); g.rotate(d.goc * 0.4); o(g, '#3a2414', -2, 0, 4, 8); tg(g, '#0b0816', [[-11, 7], [11, 7], [16, 36], [-16, 36]]); tg(g, '#b8862c', [[-10, 8], [10, 8], [14.5, 34], [-14.5, 34]]); o(g, '#e8c060', -7, 10, 3, 22); o(g, '#7a5418', -13, 27, 26, 2); g.restore(); }, (d, dt) => { lac(d, dt); if (d.go > 0) { d.go -= dt; d.vg += Math.sin(G.t * 20) * dt * 14; } });
// 15 nghiên
linh('chuRoi', 'treo', (g, d) => { for (let i = 0; i < 5; i++) { const y = d.y + ((G.t * 14 + i * 23 + d.x) % 100); g.globalAlpha = 0.5; IK.chuVien(g, ['山', '水', '火', '木', '人', '心'][(i + (d.x | 0)) % 6], d.x - 20 + i * 10 + Math.sin(G.t + i) * 4, y, 8, '#8a84f0'); } g.globalAlpha = 1; }, () => {});
linh('trangGap', 'san', (g, d) => { const k = d.k || 0; tg(g, '#d8d0b8', [[d.x - 18, d.y - 2], [d.x, d.y - 2 - k * 16], [d.x, d.y]]); tg(g, '#f4eeda', [[d.x + 18, d.y - 2], [d.x, d.y - 2 - k * 16], [d.x, d.y]]); for (let i = 1; i < 4; i++) duong(g, '#8a7a9a', 0.6, [[d.x - 14 + i * 3, d.y - 2 - i * k * 3], [d.x - 3, d.y - 2 - i * k * 3.5]]); }, phanUng(24, 4, () => IK.Am.xao(0.12, 3000, 0.08)));
linh('aiCu', 'san', (g, d) => { const p = (G.t * 0.12 + d.x * 0.003) % 1, a = Math.max(0, Math.sin(p * Math.PI * 2)); if (a <= 0) return; g.globalAlpha = a * 0.25; const loai = (d.x | 0) % 3; if (loai === 0) { for (const dx of [-20, 0, 18]) { o(g, '#9a90e0', d.x + dx, d.y - 46, 4, 46); tron(g, '#9a90e0', d.x + dx + 2, d.y - 50, 13); } } else if (loai === 1) { o(g, '#9a90e0', d.x - 22, d.y - 28, 44, 28); tg(g, '#9a90e0', [[d.x - 30, d.y - 26], [d.x, d.y - 46], [d.x + 30, d.y - 26]]); } else { for (let i = 0; i < 4; i++) { g.strokeStyle = '#9a90e0'; g.lineWidth = 1.5; g.beginPath(); g.arc(d.x, d.y - 8 - i * 10, 24 - i * 3, Math.PI, 0); g.stroke(); } } g.globalAlpha = 1; }, () => {});

const RIENG = [['canh', 'soc', 'reCo'], ['coiGao', 'dayPhoi', 'gieng'], ['bui', 'vetCao', 'daLan'], ['toChim', 'longXoay', 'cauTreo'], ['laSung', 'suong', 'tuongCao'], ['thuyen', 'hoaDang', 'caQuay'], ['luoi', 'oc', 'xacThuyen'], ['thac', 'caChep', 'bia'], ['coRach', 'giao', 'tre'], ['trongCanh', 'noBo', 'gachRoi'], ['thachNhu', 'doiTo', 'vongTieng'], ['tienGiay', 'huong', 'biaNghieng'], ['biNgan', 'duaLua', 'songMa'], ['canLy', 'soSinhTu', 'chuongLon'], ['chuRoi', 'trangGap', 'aiCu']];
IK.RIENG = RIENG;

// rải trang trí và vại theo từng phòng
IK.raiTrangTri = (M) => {
  const r = IK.hatGiong(M.ai.so * 977 + M.so * 31 + M.cot);
  const ds = [];
  const them = (kieu, x, y, o2) => ds.push({ kieu, x, y, goc: 0, vg: 0, ...o2 });
  // đồ đặt dưới đất chỉ đứng trên sàn thật, không đứng trên sàn tạm (lúc hiện lúc mất) kẻo treo lơ lửng
  const sanThat = (x, y) => { const k = Math.floor(y / O) * M.cot + Math.floor(x / O), v = M.o[k]; return (v === 1 || v === 2) && !M.tam?.has(k); };
  const timSan = (x, y0, y1) => { for (let y = y0; y < y1; y += O) if (sanThat(x, y + 1) && !IK.dac(x, y - 4)) return y; return null; };
  // đồ treo phải có trần hoặc sàn phía trên để bám, không có thì thôi
  const coTran = (x, y) => [x - 12, x, x + 12].every((a) => sanThat(a, y - 1)) && !IK.dac(x, y + 4);
  const timTran = (x, y0, y1) => { for (let y = y0; y < y1; y += O) if (coTran(x, y)) return y; return null; };
  // đồ dưới nước: ải nước sâu thì nổi trên mặt nước, ải khác thì nằm trong ao con xây trên nền
  const NUA_RONG = { cua: 26, caChep: 28, thuyen: 40, hoaDang: 28, caQuay: 28, laSung: 29 }, DUOI_NUOC = new Set(['thuyen', 'hoaDang', 'caQuay', 'laSung']);
  const trong = (x, y) => { const k = Math.floor(y / O) * M.cot + Math.floor(x / O); return !M.o[k] && !M.tam?.has(k); };
  const muc = M.ai.coChe === 'nuocSau' ? M.cao - 2 * O - 9 : null;
  const rieng = RIENG[M.ai.so - 1];
  let so = 0;
  for (const p of M.phong) {
    const rong = p.x1 - p.x0;
    const datSan = (kieu, o2) => { for (let i = 0; i < 8; i++) { const x = Math.round((p.x0 + 28 + r() * (rong - 56)) / 8) * 8, y = timSan(x, p.y0 + O * 3, p.y1); if (y && sanThat(x - 12, y + 1) && sanThat(x + 12, y + 1) && !ds.some((d) => Math.abs(d.x - x) < 26 && Math.abs(d.y - y) < 20)) { them(kieu, x, y, o2); return true; } } return false; };
    const datTreo = (kieu, o2) => { for (let i = 0; i < 8; i++) { const x = Math.round((p.x0 + 36 + r() * (rong - 72)) / 8) * 8, y = timTran(x, p.y0 + O, p.y0 + O * 8); if (y && !ds.some((d) => Math.abs(d.x - x) < 30 && Math.abs(d.y - y) < 20)) { them(kieu, x, y, o2); return; } } };
    // món to: cả bề ngang phải có sàn thật, phía trên trống, không chen vào món khác
    const datRong = (kieu) => {
      const n = NUA_RONG[kieu], cach = (x, y) => !ds.some((d) => Math.abs(d.x - x) < n + 16 && Math.abs(d.y - y) < 46);
      for (let i = 0; i < 24; i++) {
        const x = Math.round((p.x0 + n + 8 + r() * (rong - 2 * n - 16)) / 8) * 8, ds2 = [x - n, x - n / 2, x, x + n / 2, x + n];
        if (muc !== null && DUOI_NUOC.has(kieu) && muc > p.y0 && muc <= p.y1) { // nổi trên nước sâu
          if (ds2.every((a) => trong(a, muc - 6)) && cach(x, muc)) { them(kieu, x, muc); return; }
          continue;
        }
        const y = timSan(x, p.y0 + O * 3, p.y1);
        if (y && ds2.every((a) => sanThat(a, y + 1) && !IK.dac(a, y - 12) && !IK.dac(a, y - 36)) && cach(x, y)) { them(kieu, x, y, { ao: DUOI_NUOC.has(kieu) }); return; }
      }
    };
    // cầu treo đứt: tìm mép sàn có khoảng trống bên cạnh và bên dưới
    const datMep = (kieu) => {
      const mep = [];
      for (let y = p.y0 + O * 3; y < p.y1 - O * 3; y += O) for (let a = p.x0 + O * 2; a < p.x1 - O * 2; a += O) for (const h of [1, -1]) {
        if (sanThat(a - h * 8, y + 1) && sanThat(a - h * 20, y + 1) && !IK.dac(a - h * 8, y - 8) && [y + 4, y + 20, y + 36].every((b) => trong(a + h * 6, b) && trong(a + h * 14, b)) && trong(a + h * 6, y - 8) && !ds.some((d) => Math.abs(d.x - a) < 30 && Math.abs(d.y - y) < 46)) mep.push({ x: a, y, h });
      }
      if (mep.length) { const m = mep[(r() * mep.length) | 0]; them(kieu, m.x, m.y, { h: m.h }); }
    };
    const dat1 = (kieu, o2) => (kieu === 'cauTreo' ? datMep(kieu) : NUA_RONG[kieu] ? datRong(kieu) : (DECO[kieu].cho === 'treo' ? datTreo : datSan)(kieu, o2));
    for (let i = 0; i < (p.loai === 'trum' ? 8 : 3); i++) datSan('co');
    for (const k of [rieng[so % 3], rieng[(so + 1) % 3]]) dat1(k);
    const chung = ['co_phuon', 'day_leo', 'vung', 'chim', 'mang', 'nen', 'cua', 'chuong_gio', 'sach', 'mon'];
    const k = chung[(so * 3 + M.so) % chung.length], k2 = chung[(so * 7 + M.ai.so) % chung.length];
    for (const c of [k, k2]) if (p.loai !== 'trum' || c !== 'cua') dat1(c, c === 'chim' ? { loai: ['chim', 'coc', 'buom'][so % 3] } : undefined);
    so++;
  }
  them('dauChan', 0, 0, { luon: true });
  for (const d of M.den) {
    // đèn lồng: treo vào trần ngay trên, không có trần thì đứng trên cột cắm dưới sàn
    const mau = M.ai.canh === 'naiHa' || M.ai.canh === 'mo' ? '160,220,180' : undefined;
    let tran = null;
    for (let y = Math.floor(d.y / O) * O + O; y > d.y - O * 4 && tran === null; y -= O) if (coTran(d.x, y)) tran = y;
    if (tran !== null) { them('den', d.x, tran, { mau }); continue; }
    const cot = timSan(d.x, d.y + 40, d.y + O * 8);
    if (cot) them('den', d.x, cot - 48, { mau, cot });
  }
  M.trangTri = ds;
  for (const v of M.vai) if (!trongPhongDo(M, v.x, v.y)) IK.themVat({ x: v.x, y: v.y, w: 13, h: 15, hp: 1, neVo: true, kieu: r() < 0.5 ? 1 : 0, ve: veVai, khiPha(q) { IK.hat('manh', q.x, q.y - 8, q.kieu ? '#b89050' : '#8a5438', 12, 130, 0.6); IK.Am.phat('vo'); if (Math.random() < 0.45) { IK.themMuc(8); IK.chu(q.x, q.y - 16, '+8 mực', '#b0a8ff', 8); IK.hat('sao', q.x, q.y - 10, '#b0a8ff', 6, 40, 0.5); } } });
};
const trenMan = (d, le = 80) => d.luon || (d.x > G.cam - le && d.x < G.cam + G.V + le && d.y > G.camY - 120 && d.y < G.camY + IK.VH + 80);
IK.buocTrangTri = (dt) => { for (const d of G.M.trangTri) if (trenMan(d)) DECO[d.kieu].up?.(d, dt); };
IK.veTrangTri = (g) => { for (const d of G.M.trangTri) if (trenMan(d)) DECO[d.kieu].ve(g, d); };

// ========== cơ chế riêng của 15 ải ==========
// mỗi cơ chế: khoiTao(M, m), buoc(m, dt), ve(g, m), veTren(g, m)
const oTrong = (M, tx, ty) => M.o[ty * M.cot + tx] === 0;
const trongVung = () => G.P.x > 0;
// cơ chế không được đặt vào phòng đặc biệt, để câu đố giữ nguyên
const trongPhongDo = (M, x, y) => { const p = M.phongDo; return !!p && x > p.x0 - 56 && x < p.x1 + 8 && y > p.y0 - 8 && y < p.y0 + 12 * O; };
// các dải sàn gỗ / chỗ trống để đặt ô tạm
IK.cacCho = cacCho;
function cacCho(M, so, hat) {
  const r = IK.hatGiong(hat), ds = [];
  for (let thu = 0; thu < 600 && ds.length < so; thu++) {
    const tx = 3 + (r() * (M.cot - 8) | 0), ty = 3 + (r() * (M.hang - 5) | 0);
    let sanY = 0;
    for (let y = ty + 1; y < ty + 6 && y < M.hang; y++) if (M.o[y * M.cot + tx] === 1) { sanY = y; break; }
    if (!sanY || sanY - ty < 3 || sanY - ty > 4) continue;
    let ok = true;
    for (let i = 0; i < 3; i++) for (let j = -2; j <= 0; j++) if (!oTrong(M, tx + i, ty + j) || M.xich[(ty + j) * M.cot + tx + i]) ok = false;
    if (ok && !trongPhongDo(M, tx * O, ty * O) && !ds.some((d) => Math.abs(d.tx - tx) < 7 && Math.abs(d.ty - ty) < 4)) ds.push({ tx, ty });
  }
  return ds;
}
const datTam = IK.datTam = (M, d, v) => { for (let i = 0; i < (d.n || 3); i++) { const k = d.ty * M.cot + d.tx + i; v ? M.tam.set(k, v) : M.tam.delete(k); } };
const nguoiTrong = (d) => { const P = G.P; return P.x > d.tx * O - 6 && P.x < (d.tx + (d.n || 3)) * O + 6 && P.y > d.ty * O && P.y - 28 < (d.ty + 1) * O; };
const diemSan = IK.diemSan = (M, so, hat) => { // các điểm trên sàn
  const r = IK.hatGiong(hat), ds = [];
  for (let thu = 0; thu < 500 && ds.length < so; thu++) {
    const x = 40 + r() * (M.rong - 80), ty = 2 + (r() * (M.hang - 3) | 0), y = ty * O;
    if (IK.dungDuoc(x, y + 1) && !IK.dac(x, y - 8) && !IK.dac(x, y - 40) && Math.abs(x - M.vao.x) > 90 && !trongPhongDo(M, x, y) && !ds.some((d) => Math.abs(d.x - x) < 70 && Math.abs(d.y - y) < 30)) ds.push({ x, y });
  }
  return ds;
};
const nuocVe = (g, muc, mau, dien) => {
  const x0 = G.cam - 10, w = G.V + 20, day = G.camY + IK.VH + 20;
  if (muc > day) return;
  g.fillStyle = mau; g.beginPath(); g.moveTo(x0, day);
  for (let x = x0; x <= x0 + w; x += 8) g.lineTo(x, muc + Math.sin(x * 0.06 + G.t * 2.4) * 2);
  g.lineTo(x0 + w, day); g.fill();
  g.strokeStyle = dien ? '#ffe95a' : 'rgba(200,235,255,.75)'; g.lineWidth = 1.2; g.beginPath();
  for (let x = x0; x <= x0 + w; x += 8) g.lineTo(x, muc + Math.sin(x * 0.06 + G.t * 2.4) * 2);
  g.stroke();
  if (dien) for (let i = 0; i < 6; i++) { const x = x0 + Math.random() * w; IK.quang(g, x, muc + 2, 10, '255,240,100', 0.8); g.beginPath(); g.moveTo(x - 6, muc + 1); g.lineTo(x - 1, muc + 6); g.lineTo(x + 2, muc); g.lineTo(x + 7, muc + 5); g.stroke(); }
};

const CO = IK.COCHE = {
  re: { // rễ mọc thành bục, chém thì sập
    khoiTao(M, m) {
      m.re = cacCho(M, 12, 11 + M.so);
      for (const d of m.re) {
        datTam(M, d, 2);
        d.vat = IK.themVat({ x: d.tx * O + 24, y: d.ty * O + 8, w: 46, h: 10, hp: 1, batTu: true, ve(g, v) {
          if (d.sap > 0) return;
          const rung_ = v.trang > 0 ? Math.sin(G.t * 90) * 1.5 : 0;
          for (const [dy, w, c] of [[2, 7, '#0b0816'], [2, 5, '#6a4626'], [1, 1.2, '#a87a4c']]) duong(g, c, w, [[d.tx * O - 2, d.ty * O + dy + 2], [d.tx * O + 14, d.ty * O + dy + rung_], [d.tx * O + 32, d.ty * O + dy + 2], [d.tx * O + 50, d.ty * O + dy - 1 + rung_]]);
          for (let i = 0; i < 6; i++) { const x = d.tx * O + 3 + i * 8; duong(g, '#3a2414', 0.7, [[x, d.ty * O + 2], [x + 4, d.ty * O + 5]]); if (i % 2) { tron(g, '#3a2414', x + 2, d.ty * O + 3.5, 1.5); tron(g, '#a87a4c', x + 2, d.ty * O + 3.5, 0.6); } }
          for (let i = 0; i < 7; i++) { const x = d.tx * O + 3 + i * 7; tron(g, '#0b0816', x, d.ty * O - 1 - (i % 2), 3); tron(g, i % 2 ? '#4aa858' : '#2a7a44', x, d.ty * O - 1 - (i % 2), 2.3); tron(g, '#8ad870', x - 0.6, d.ty * O - 1.8 - (i % 2), 0.7); }
          duong(g, '#4a3018', 1.5, [[d.tx * O + 12, d.ty * O + 4], [d.tx * O + 9, d.ty * O + 13]]); duong(g, '#4a3018', 1.5, [[d.tx * O + 36, d.ty * O + 4], [d.tx * O + 41, d.ty * O + 11]]);
        }, khiTrung() { if (d.sap > 0) return; d.sap = 4; datTam(M, d, 0); IK.hat('manh', d.tx * O + 24, d.ty * O, '#8a6a48', 14, 100, 0.8); IK.hat('la', d.tx * O + 24, d.ty * O, '#6ac070', 8, 70, 1); IK.Am.phat('voGo'); } });
      }
    },
    buoc(m, dt) { for (const d of m.re) if (d.sap > 0) { d.sap -= dt; if (d.sap <= 0) { if (nguoiTrong(d)) d.sap = 0.5; else { datTam(G.M, d, 2); IK.bui(d.tx * O + 24, d.ty * O, 8); } } } },
  },
  den: { // đèn dầu tắt thì tối, quái mạnh hơn
    khoiTao(M, m) {
      m.den = diemSan(M, 9, 23 + M.so);
      for (const d of m.den) {
        d.tat = false; d.t = IK.rnd(8, 30);
        IK.themVat({ x: d.x, y: d.y, w: 12, h: 24, hp: 1, batTu: true, ve(g) {
          IK.MV.den(g, d.x, d.y, d.tat);
          if (!d.tat) { tg(g, '#ff9a30', [[d.x - 3, d.y - 24], [d.x + Math.sin(G.t * 14 + d.x), d.y - 33], [d.x + 3, d.y - 24]]); tg(g, '#ffe890', [[d.x - 1.3, d.y - 24], [d.x, d.y - 29], [d.x + 1.3, d.y - 24]]); IK.quang(g, d.x, d.y - 26, 44, '255,170,80', 0.5); } else if (Math.sin(G.t * 4) > 0) IK.chuVien(g, '!', d.x, d.y - 28, 8, '#ffd877');
        }, khiTrung() { if (d.tat) { d.tat = false; d.t = IK.rnd(20, 40); IK.hat('lua', d.x, d.y - 28, '#ff9a30', 10, 50, 0.6); IK.Am.phat('H'); } } });
      }
    },
    buoc(m, dt) {
      let toi = false;
      for (const d of m.den) { d.t -= dt; if (!d.tat && d.t <= 0) { d.tat = true; IK.hat('bui', d.x, d.y - 28, '#908890', 6, 20, 0.8); } if (d.tat && Math.hypot(d.x - G.P.x, d.y - G.P.y) < 130) toi = true; }
      m.toiDen = toi; m.mo = IK.tron(m.mo || 0, toi ? 1 : 0, Math.min(1, dt * 3));
    },
    veTren(g, m) { if (m.mo > 0.02) toiQuanh(g, m.mo * 0.82, 70, m.den.filter((d) => !d.tat)); },
  },
  bui: { // bụi rậm che cả người lẫn quái
    khoiTao(M, m) { m.bui = diemSan(M, 14, 31 + M.so); m.an = (p) => m.bui.some((b) => Math.abs(b.x - p.x) < 22 && Math.abs(b.y - p.y) < 8); },
    veTren(g, m) {
      for (const b of m.bui) {
        if (Math.abs(b.x - G.cam - G.V / 2) > G.V) continue;
        const trong = Math.abs(G.P.x - b.x) < 26 && Math.abs(G.P.y - b.y) < 10, quai = G.mobs.some((q) => q.di && Math.abs(q.x - b.x) < 24 && Math.abs(q.y - b.y) < 10);
        const s = (trong && Math.abs(G.P.vx) > 20) || quai ? Math.sin(G.t * 26) * 2 : Math.sin(G.t + b.x) * 0.5;
        g.globalAlpha = trong ? 0.72 : 0.96;
        for (const [dx, dy, r] of [[-18, -9, 11], [-7, -17, 13], [7, -19, 12], [17, -9, 11], [-4, -7, 11], [8, -7, 10]]) { tron(g, '#0b0816', b.x + dx + s, b.y + dy, r); tron(g, dx % 2 ? '#54642a' : '#3e4e20', b.x + dx + s, b.y + dy, r - 1.3); }
        for (let i = 0; i < 6; i++) o(g, '#8aa04a', b.x - 18 + i * 7 + s, b.y - 16 - (i % 3) * 4, 3, 1.5);
        g.globalAlpha = 1;
      }
    },
  },
  gio: { // gió đổi hướng
    khoiTao(M, m) { m.t = 0; m.gio = 0; },
    buoc(m, dt) { m.t += dt; const p = m.t % 12, huong = Math.floor(m.t / 6) % 2 ? -1 : 1; const manh = p % 6 < 1.4 ? 0 : 1; m.huong = huong; m.gio = IK.tron(m.gio, huong * manh * 52, Math.min(1, dt * 3)); if (Math.random() < dt * 25 * Math.abs(m.gio) / 52) IK.hat('bui', G.cam + Math.random() * G.V, G.camY + Math.random() * IK.VH, '#e8f0ff', 1, 30, 0.5, m.gio > 0 ? 0 : Math.PI, 0.1); },
    veTren(g, m) { g.strokeStyle = 'rgba(230,240,255,.3)'; g.lineWidth = 0.7; const k = Math.abs(m.gio) / 52; if (k < 0.05) return; for (let i = 0; i < 16 * k; i++) { const x = G.cam + (((i * 97 + G.t * m.gio * 7) % G.V) + G.V) % G.V, y = G.camY + (i * 41) % IK.VH; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x - m.huong * 12, y - 2, x - m.huong * 24, y + Math.sin(G.t * 3 + i) * 3); g.stroke(); } IK.chuVien(g, m.gio > 0 ? '»»' : '««', G.cam + G.V / 2, G.camY + 34, 10, '#e8f0ff'); },
  },
  suong: { // sương mù và sàn ảo
    khoiTao(M, m) { m.san = cacCho(M, 12, 41 + M.so); for (const d of m.san) { d.p = IK.rnd(6); d.mo = 1; datTam(M, d, 2); } },
    buoc(m, dt) { for (const d of m.san) { const p = (G.t + d.p) % 6, co = p < 4; d.mo = co ? (p > 3.1 ? 0.45 + 0.4 * Math.sin(G.t * 24) : 1) : 0.12; datTam(G.M, d, co ? 2 : 0); } },
    ve(g, m) { for (const d of m.san) { g.globalAlpha = Math.max(0.1, d.mo); const x = d.tx * O, y = d.ty * O; IK.MV.sanDa(g, x, y); IK.quang(g, x + 24, y + 2, 28, '160,230,210', 0.25 * d.mo); g.globalAlpha = 1; } },
    veTren(g) { suongPhu(g, '200,230,225', 0.34, 88); },
  },
  nuocSau: { // nước sâu kéo chân
    khoiTao(M, m) { m.muc = M.cao - 2 * O - 9; },
    buoc(m, dt) { m.trongNuoc = G.P.y > m.muc + 3; if (m.trongNuoc && Math.random() < dt * 9) IK.hat('giot', G.P.x, m.muc, '#80b8ff', 3, 60, 0.4, -Math.PI / 2, 1.4); if (m.trongNuoc && !m.truoc) { IK.Am.phat('nuoc'); IK.hat('giot', G.P.x, m.muc, '#a0d0ff', 12, 110, 0.5, -Math.PI / 2, 1.6); } m.truoc = m.trongNuoc; },
    veTren(g, m) { nuocVe(g, m.muc, 'rgba(30,70,140,.55)'); },
  },
  trieu: { // thủy triều theo nhịp
    khoiTao(M, m) { m.muc = M.cao; m.t = 0; },
    buoc(m, dt) { m.t += dt; const day = G.M.cao - 2 * O, p = (m.t % 16) / 16, k = p < 0.35 ? 0 : p < 0.5 ? (p - 0.35) / 0.15 : p < 0.82 ? 1 : 1 - (p - 0.82) / 0.18; const muc0 = G.M.ai.khung[1] === 1 ? day - 30 : day - 40; m.muc = IK.tron(day + 6, muc0, k); m.sapLen = p > 0.25 && p < 0.35; m.trongNuoc = G.P.y > m.muc + 5; if (m.sapLen && !m.bao) { m.bao = true; IK.Am.phat('nuoc'); } if (!m.sapLen) m.bao = false; },
    veTren(g, m) { nuocVe(g, m.muc, 'rgba(30,110,160,.5)'); if (m.sapLen) IK.chuVien(g, 'Triều sắp lên!', G.cam + G.V / 2, G.camY + 34, 10, '#a0e8ff'); },
  },
  dang: { // nước dâng, nước dẫn điện
    khoiTao(M, m) { m.muc = M.cao - 2 * O + 6; m.t = 0; },
    buoc(m, dt) {
      m.t += dt;
      const P = G.P, day = G.M.cao - 2 * O, p = (m.t % 22) / 22, k = p < 0.2 ? 0 : p < 0.55 ? (p - 0.2) / 0.35 : p < 0.75 ? 1 : 1 - (p - 0.75) / 0.25;
      m.muc = day + 8 - k * 58;
      m.trongNuoc = P.y > m.muc + 4;
      const q = m.t % 5; m.baoDien = q > 3.4 && q < 4.2; m.dien = q >= 4.2 && q < 4.7;
      if (m.dien && !m.truoc) { IK.Am.phat('set'); if (k > 0.05) IK.setDanhXuong(G.cam + Math.random() * G.V, m.muc, '#ffe95a'); }
      m.truoc = m.dien;
      if (m.dien && m.trongNuoc && P.dau <= 0) IK.dau({ sat: 8, loai: 'moi', tuX: P.x + P.dir });
      if (m.dien) for (const s of G.mobs) if (!s.boss && !s.bay && s.y > m.muc + 3 && !(s.khongDien > G.t)) { s.khongDien = G.t + 1; IK.danh(s, { sat: 14, src: 'moi', choang: 0.6 }); }
    },
    veTren(g, m) { nuocVe(g, m.muc, 'rgba(40,80,170,.5)', m.dien); if (m.baoDien && Math.sin(G.t * 30) > 0) { g.strokeStyle = '#ff7a28'; g.lineWidth = 1.5; g.beginPath(); for (let x = G.cam; x < G.cam + G.V; x += 14) { g.moveTo(x, m.muc - 2); g.lineTo(x + 7, m.muc - 2); } g.stroke(); } },
  },
  coc: { // cọc sắt và ngựa gỗ lao ngang
    khoiTao(M, m) { m.t = 3; m.ds = []; },
    buoc(m, dt) {
      m.t -= dt;
      const P = G.P;
      if (m.t <= 0 && P.dat) {
        m.t = IK.rnd(4.5, 7);
        const d = Math.random() < 0.5 ? 1 : -1, y = P.y, x = d > 0 ? G.cam - 30 : G.cam + G.V + 30;
        IK.bao({ x: G.cam, y: y - 18, w: G.V, h: 18, t: 1.1, up(b) { b.x = G.cam; }, no() { m.ds.push({ x: d > 0 ? G.cam - 30 : G.cam + G.V + 30, y, d, trung: false, go: Math.random() < 0.5 }); IK.Am.phat('vungNang'); } });
      }
      for (const c of m.ds) {
        c.x += c.d * 250 * dt;
        if (!c.trung && Math.abs(P.x - c.x) < 17 && P.y > c.y - 16 && P.y - 28 < c.y) c.trung = IK.dau({ sat: 12, loai: 'moi', tuX: c.x - c.d * 9 });
        for (const q of G.mobs) if (!q.boss && !q.bay && q.hp > 0 && Math.abs(q.x - c.x) < 16 && Math.abs(q.y - c.y) < 14 && !(q.bicoc > G.t)) { q.bicoc = G.t + 1; IK.danh(q, { sat: 20, src: 'moi', dir: c.d, kb: 250 }); }
        if (Math.random() < dt * 40) IK.bui(c.x - c.d * 16, c.y, 1);
      }
      m.ds = m.ds.filter((c) => c.x > G.cam - 80 && c.x < G.cam + G.V + 80);
    },
    ve(g, m) { for (const c of m.ds) { g.save(); g.translate(c.x, c.y); g.scale(c.d, 1); if (c.go) { o(g, '#0b0816', -16, -15, 32, 11); o(g, '#8a5c34', -15, -14, 30, 9); tg(g, '#8a5c34', [[10, -12], [18, -24], [28, -20], [20, -8]]); o(g, '#ffd877', 21, -20, 2, 2); for (const dx of [-10, 10]) { tron(g, '#0b0816', dx, -4, 5); tron(g, '#c8983c', dx, -4, 3.5); duong(g, '#0b0816', 1, [[dx + Math.cos(G.t * 20) * 4, -4 + Math.sin(G.t * 20) * 4], [dx - Math.cos(G.t * 20) * 4, -4 - Math.sin(G.t * 20) * 4]]); } } else { for (let i = 0; i < 3; i++) { tg(g, '#0b0816', [[-18, -3 - i * 6 - 3], [20, -3 - i * 6], [-18, -3 - i * 6 + 3]]); tg(g, '#a8a4b8', [[-17, -3 - i * 6 - 2], [17, -3 - i * 6], [-17, -3 - i * 6 + 2]]); } o(g, '#5a3a20', -20, -18, 5, 18); } g.restore(); } },
  },
  tuongXoay: { // tường xoay, bẫy nỏ
    khoiTao(M, m) {
      m.tuong = cacCho(M, 9, 53 + M.so).map((d, i) => ({ ...d, n: 3, p: i % 2 }));
      m.no = diemSan(M, 7, 59 + M.so).map((d) => ({ x: d.x, y: d.y - 13, t: IK.rnd(1, 3), d: Math.random() < 0.5 ? 1 : -1 }));
    },
    buoc(m, dt) {
      const nhip = Math.floor(G.t / 3.5);
      for (const d of m.tuong) { const co = (nhip + d.p) % 2 === 0; if (co && !d.co) { if (!nguoiTrong(d)) { datTam(G.M, d, 2); d.co = true; d.quay = 0.35; } } else if (!co && d.co) { datTam(G.M, d, 0); d.co = false; d.quay = 0.35; } d.quay -= dt; }
      for (const n of m.no) {
        if (Math.abs(n.x - G.P.x) > 190 || Math.abs(n.y - G.P.y) > 90) continue;
        n.t -= dt;
        if (n.t <= 0) { n.t = 3.2; n.d = Math.sign(G.P.x - n.x) || n.d; IK.danQuai({ x: n.x + n.d * 10, y: n.y, vx: n.d * 170, vy: 0, sat: 9, kieu: 'ten', t: 1.6 }); IK.Am.phat('cungBan'); }
      }
    },
    ve(g, m) {
      for (const d of m.tuong) { const x = d.tx * O, y = d.ty * O, h = d.co ? 1 : 0.25, quay = d.quay > 0 ? Math.abs(Math.cos(d.quay * 9)) : 1; g.globalAlpha = d.co ? 1 : 0.25; IK.MV.tuong(g, x + 24, y, 48 * quay); g.globalAlpha = 1; }
      for (const n of m.no) { IK.MV.no(g, n.x, n.y, n.d); if (n.t < 0.5 && Math.sin(G.t * 30) > 0) IK.chuVien(g, '!', n.x, n.y - 9, 9, '#ff6a28'); }
    },
  },
  daLo: { // đá lở, sàn rung
    khoiTao(M, m) { m.t = 4; m.rung = 0; },
    buoc(m, dt) {
      m.t -= dt; const P = G.P;
      if (m.t <= 0) {
        m.t = IK.rnd(5, 8); IK.rungMan(3); IK.Am.xao(0.8, 200, 0.35);
        for (let i = 0; i < 4; i++) {
          const x = kep(P.x + (i ? IK.rnd(-110, 110) : 0), 20, G.M.rong - 20), san = IK.sanDuoi(x, P.y - 6) ?? P.y;
          let tran = san - 20; while (tran > san - 150 && !IK.dac(x, tran - 4)) tran -= 8;
          const tt = 0.9 + i * 0.18;
          IK.bao({ kieu: 'tron', x, y: san - 3, r: 11, t: tt });
          IK.vfx({ dur: tt, ve(g, a) { const k = a.t / a.dur, y = tran + (san - 6 - tran) * k * k; IK.MV.da(g, x, y, 8); }, het() { if (IK.chamNguoi(x, san, 18, 20)) IK.dau({ sat: 11, loai: 'moi', tuX: x }); for (const q of G.mobs) if (!q.boss && Math.abs(q.x - x) < 14 && Math.abs(q.y - san) < 20) IK.danh(q, { sat: 22, src: 'moi', choang: 0.6 }); IK.hat('manh', x, san - 5, '#8a808c', 9, 110, 0.5, -Math.PI / 2, 2.6); IK.bui(x, san, 6); IK.Am.phat('voGo'); } });
        }
      }
    },
  },
  moTroi: { // đứng lâu thì mộ trồi quái
    khoiTao(M, m) { m.t = 0; m.x = 0; m.so = 0; },
    buoc(m, dt) {
      const P = G.P;
      if (Math.abs(P.x - m.x) > 44) { m.x = P.x; m.t = 0; }
      m.t += P.dat ? dt : 0;
      if (m.t > 3.5 && m.so < 8) {
        m.t = -2; m.so++;
        const x = P.x + (P.x % 2 > 1 ? 30 : -30), xx = IK.dungDuoc(x, P.y + 1) && !IK.dac(x, P.y - 8) ? x : P.x, y = P.y;
        IK.bao({ kieu: 'tron', x: xx, y: y - 4, r: 12, t: 1, no() { IK.hat('manh', xx, y - 3, '#6a5a48', 14, 120, 0.6, -Math.PI / 2, 2); IK.themMob(39, xx, y, { thuc: true, trieu: true }); IK.Am.phat('voGo'); } });
      }
    },
    veTren(g, m) { if (m.t > 1.8 && G.P.dat) { const y = G.P.y; g.globalAlpha = Math.min(0.8, (m.t - 1.8) / 1.7); for (let i = -2; i <= 2; i++) { duong(g, '#c8d8a0', 1.3, [[m.x + i * 7, y], [m.x + i * 7 + Math.sin(G.t * 9 + i) * 2, y - 4 - Math.abs(Math.sin(G.t * 5 + i)) * 4]]); } g.globalAlpha = 1; } },
  },
  nhipMo: { // sàn biến mất theo nhịp mõ
    khoiTao(M, m) { m.san = cacCho(M, 16, 61 + M.so).map((d, i) => ({ ...d, p: i % 2 })); m.n = -1; },
    buoc(m) {
      const n = Math.floor(G.t / 1.3);
      if (n !== m.n) { m.n = n; if (n % 2 === 0 && m.san.some((d) => Math.abs(d.tx * O - G.P.x) < 220)) IK.Am.phat('go'); else if (m.san.some((d) => Math.abs(d.tx * O - G.P.x) < 220)) IK.Am.keu(392, 0.08, 'triangle', 0.07, 0.9); }
      for (const d of m.san) { const co = (Math.floor(n / 2) + d.p) % 2 === 0; d.co = co; d.sap = co && n % 2 === 1; datTam(G.M, d, co ? 2 : 0); }
    },
    ve(g, m) { for (const d of m.san) { const x = d.tx * O, y = d.ty * O + (d.sap ? Math.sin(G.t * 40) * 0.8 : 0); g.globalAlpha = d.co ? 1 : 0.16; IK.MV.sanMo(g, x, y, d.sap); g.globalAlpha = 1; } },
  },
  daoTrong: { // gõ chuông thì trọng lực đảo
    khoiTao(M, m) { m.t = 9; m.con = 0; },
    buoc(m, dt) {
      const P = G.P;
      if (m.con > 0) {
        m.con -= dt;
        if (m.con <= 0) { P.tl = 1; P.y -= 28; if (IK.than(P.x, P.y)) P.y += 28; P.vy = 0; P.leo = false; P.treo = null; IK.Am.phat('chuong'); }
      } else {
        m.t -= dt;
        if (m.t <= 1.2 && !m.bao) { m.bao = true; IK.Am.phat('chuong'); for (const d of G.M.trangTri) if (d.kieu === 'chuongLon') d.go = 1.2; }
        if (m.t <= 0) { m.t = 11; m.con = 4.5; m.bao = false; P.tl = -1; P.y -= 28; if (IK.than(P.x, P.y)) P.y += 28; P.vy = 0; P.leo = false; P.treo = null; P.dat = false; IK.Am.phat('chuong'); IK.Am.phat('cong'); IK.rungMan(3); IK.loe('#ffb060', 0.1); }
      }
    },
    veTren(g, m) { if (m.bao) IK.chuVien(g, 'Chuông sắp đảo trời đất!', G.cam + G.V / 2, G.camY + 34, 10, '#ffd877'); if (m.con > 0) { g.fillStyle = 'rgba(255,120,40,.07)'; g.fillRect(G.cam - 10, G.camY - 10, G.V + 20, IK.VH + 20); IK.chuVien(g, `▲ ${Math.ceil(m.con)}`, G.cam + G.V / 2, G.camY + 34, 11, '#ffd877'); } },
  },
  mucXoa: { // mực xóa dần nền, trang cũ hiện lại
    khoiTao(M, m) { m.san = cacCho(M, 16, 71 + M.so).map((d, i) => ({ ...d, p: i * 1.7 })); },
    buoc(m) { for (const d of m.san) { const p = (G.t + d.p) % 9; d.k = p < 5 ? 1 : p < 6 ? 6 - p : p < 8 ? 0 : p - 8; datTam(G.M, d, d.k > 0.25 ? 2 : 0); } },
    ve(g, m) { for (const d of m.san) { const x = d.tx * O, y = d.ty * O, w = 48 * d.k; g.globalAlpha = 0.18; o(g, '#f4eeda', x, y, 48, 5); g.globalAlpha = 1; if (w > 1) { IK.MV.trang(g, x, y, w); if (d.k < 1) IK.hat('muc', x + 24 + (Math.random() - 0.5) * w, y, '#0a0618', Math.random() < 0.2 ? 1 : 0, 20, 0.4); } } },
  },
};
// màn tối có lỗ sáng quanh người và đèn
let lopToi = null;
function toiQuanh(g, mo, r, den) {
  const W = IK.W, H = IK.H;
  if (!lopToi || lopToi[0].width !== W) lopToi = IK.tam(W, H);
  const [cv, q] = lopToi;
  q.globalCompositeOperation = 'source-over';
  q.clearRect(0, 0, W, H); q.fillStyle = `rgba(2,1,8,${mo})`; q.fillRect(0, 0, W, H);
  q.globalCompositeOperation = 'destination-out';
  const lo = (x, y, rr) => { const sx = (x - G.cam) * IK.Z, sy = (y - G.camY) * IK.Z; if (sx < -rr || sx > W + rr) return; const s = q.createRadialGradient(sx, sy, rr * 0.3, sx, sy, rr); s.addColorStop(0, 'rgba(0,0,0,1)'); s.addColorStop(1, 'rgba(0,0,0,0)'); q.fillStyle = s; q.fillRect(sx - rr, sy - rr, rr * 2, rr * 2); };
  lo(G.P.x, G.P.y - 16, r);
  for (const d of den) lo(d.x, d.y - 24, 56);
  for (const s of G.shots) lo(s.x, s.y, 20);
  g.drawImage(cv, G.cam, G.camY, W / IK.Z, H / IK.Z);
}
IK.toiQuanh = toiQuanh;
function suongPhu(g, mau, mo, r) {
  g.save();
  const x = G.P.x, y = G.P.y - 16;
  const s = g.createRadialGradient(x, y, r * 0.55, x, y, r * 1.8);
  s.addColorStop(0, `rgba(${mau},0)`); s.addColorStop(1, `rgba(${mau},${mo})`);
  g.fillStyle = s; g.fillRect(G.cam - 10, G.camY - 10, G.V + 20, IK.VH + 20);
  g.restore();
}

IK.cheCoChe = (M) => { // tạo cơ chế cho map (đấu trường trùm chỉ giữ phần nền nhẹ)
  M.tam = new Map(); M.vet = [];
  const def = CO[M.ai.coChe], m = {};
  if (M.so === 5 && !['nuocSau', 'gio'].includes(M.ai.coChe)) return { m: {}, def: {} };
  def.khoiTao?.(M, m);
  return { m, def };
};
})();
