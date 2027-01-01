// Tia mực chạy trên thanh chuỗi (ô đứt thì tia vỡ tại đó), biểu tượng 4 tín hiệu, và hiệu ứng vũ khí lên cấp.
(() => {
'use strict';
const IK = window.IK;
const G = IK.G;

// hình bốn tín hiệu trong ô cao 11: lửa nhọn, giọt tròn, đường gãy, bong bóng
IK.veTin = (g, tin, x, y) => {
  const mau = IK.MAU_TIN[tin] || '#ffffff', ve = (pts) => { g.beginPath(); pts.forEach(([a, b], i) => (i ? g.lineTo(x + a, y + b) : g.moveTo(x + a, y + b))); g.closePath(); g.stroke(); g.fill(); };
  g.save(); g.lineJoin = 'round'; g.strokeStyle = '#0b0816'; g.lineWidth = 2; g.fillStyle = '#ffffff';
  if (tin === 'H') ve([[0, -5.5], [2, -2], [4, -3.5], [3.8, 2], [1.5, 4.5], [-2, 4.5], [-4, 2], [-3, -2], [-1.5, 0]]);
  else if (tin === 'T') { g.beginPath(); g.moveTo(x, y - 5.5); g.bezierCurveTo(x + 2, y - 2, x + 4, y, x + 4, y + 1.6); g.arc(x, y + 1.6, 4, 0, Math.PI); g.bezierCurveTo(x - 4, y, x - 2, y - 2, x, y - 5.5); g.stroke(); g.fill(); }
  else if (tin === 'L') ve([[1.5, -5.5], [-3.5, 0.8], [-0.4, 0.8], [-1.8, 5.5], [3.8, -1.4], [0.6, -1.4]]);
  else if (tin === 'D') for (const [dx, dy, r] of [[-1.2, 1, 3.4], [2.8, -2.4, 2], [-2.6, -3.4, 1.3]]) { g.beginPath(); g.arc(x + dx, y + dy, r, 0, 7); g.stroke(); g.fill(); g.fillStyle = mau; g.fillRect(x + dx - r * 0.45, y + dy - r * 0.45, 1, 1); g.fillStyle = '#ffffff'; }
  g.restore();
};

let tcCu = null, so = 0, luc = 0;
// gọi mỗi khung sau khi vẽ 4 ô; x0 là mép ô đầu, mỗi ô cách nhau 30
IK.veTiaChuoi = (g, hien, x0) => {
  if (!hien) { tcCu = null; return; }
  const vet = hien.tc.vet;
  if (hien.tc !== tcCu) { tcCu = hien.tc; so = 1; luc = G.t; }
  if (vet.length > so) {
    so = vet.length; luc = G.t;
    IK.Am.phat(!vet[so - 1].ok ? 'chuoiVo' : so >= 4 || vet[so - 1].bung ? 'chuoiXong' : 'nut');
  }
  const i = so - 1, v = vet[i], dt = G.t - luc;
  if (!v || i < 1 || dt > 0.5) return;
  const tu = x0 + (i - 1) * 30 + 12, den = x0 + i * 30 + 12, y = 11.5;
  const k = Math.min(1, dt / 0.16), x = tu + (den - tu) * k, ny = y - Math.sin(k * Math.PI) * 9;
  const mau = v.ok ? IK.MAU_TIN[v.tin] || '#ffffff' : IK.MAU_TIN[vet[i - 1].tin] || '#ffffff';
  g.save();
  if (k < 1) { // đang nhảy sang ô kế
    for (let j = 5; j >= 0; j--) { const q = Math.max(0, k - j * 0.07), qx = tu + (den - tu) * q, qy = y - Math.sin(q * Math.PI) * 9; g.fillStyle = j ? '#0b0618' : mau; g.globalAlpha = 1 - j * 0.14; g.beginPath(); g.arc(qx, qy, 3.2 - j * 0.4, 0, 7); g.fill(); }
    g.globalAlpha = 1; g.fillStyle = '#ffffff'; g.fillRect(x - 1, ny - 1, 2, 2);
  } else if (v.ok) { // trúng ô: vòng loang
    const p = (dt - 0.16) / 0.34; g.globalAlpha = 1 - p; g.strokeStyle = mau; g.lineWidth = 2; g.beginPath(); g.arc(den, y, 5 + p * 14, 0, 7); g.stroke();
  } else { // ô đứt: tia vỡ
    const p = (dt - 0.16) / 0.34; g.globalAlpha = 1 - p;
    for (let j = 0; j < 9; j++) { const a = j * 0.7 + 0.3, r = 4 + p * (14 + (j % 3) * 5); g.fillStyle = j % 2 ? mau : '#0b0618'; g.fillRect(den + Math.cos(a) * r - 1.5, y + Math.sin(a) * r * 0.7 + p * p * 12 - 1.5, 3, 3); }
    g.strokeStyle = '#ff5a5a'; g.lineWidth = 1.2; g.beginPath(); g.moveTo(den - 8, 4); g.lineTo(den + 2, 11); g.lineTo(den - 3, 14); g.lineTo(den + 8, 20); g.stroke();
  }
  g.restore();
};

// vũ khí lên cấp: cột sáng, vòng mực, biểu tượng vũ khí bay lên
IK.hieuUngLenCap = () => {
  const P = G.P;
  if (!P) return;
  IK.Am.phat('lenCapVK');
  IK.vong(P.x, P.y - 3, '#ffd877', 40, 3, 0.6);
  IK.hat('sao', P.x, P.y - 20, '#fff2b0', 18, 80, 0.9, -Math.PI / 2, 2.6);
  IK.vfx({ dur: 1.1, ve(g, a) {
    const k = a.t / a.dur, mo = Math.min(1, (1 - k) * 2.5), x = P.x, y = P.y;
    g.save(); g.globalCompositeOperation = 'lighter';
    for (const [w, al] of [[26, 0.16], [14, 0.24], [5, 0.45]]) { g.globalAlpha = al * mo; g.fillStyle = '#ffd877'; g.fillRect(x - w / 2, y - 90 * Math.min(1, k * 5), w, 90 * Math.min(1, k * 5)); }
    g.restore();
    g.globalAlpha = mo;
    for (let i = 0; i < 3; i++) { const q = (k * 1.6 + i / 3) % 1, cy = y - 4 - q * 46, r = 15 * (1 - q * 0.5); g.strokeStyle = '#ffd877'; g.lineWidth = 1.5; g.beginPath(); g.ellipse(x, cy, r, r * 0.28, 0, 0, 7); g.stroke(); }
    // mũi tên đi lên
    const ay = y - 52 - Math.min(1, k * 3) * 10;
    g.fillStyle = '#ffd877'; g.strokeStyle = '#0b0816'; g.lineWidth = 2; g.beginPath(); g.moveTo(x, ay - 9); g.lineTo(x + 8, ay); g.lineTo(x + 3, ay); g.lineTo(x + 3, ay + 7); g.lineTo(x - 3, ay + 7); g.lineTo(x - 3, ay); g.lineTo(x - 8, ay); g.closePath(); g.stroke(); g.fill();
    g.globalAlpha = 1;
  } });
};

addEventListener('load', () => {
  const cu = IK.Save.themXp;
  IK.Save.themXp = function (...a) { const len = cu.apply(this, a); if (len && IK.Game.canh === 'tran') IK.hieuUngLenCap(); return len; };
});
})();
