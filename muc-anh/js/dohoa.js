// Lớp đồ họa nâng cấp: gạch theo chất liệu từng ải, đồ nền bám đất, ánh sáng và không khí.
(() => {
'use strict';
const IK = window.IK;
const W0 = IK.World, O = IK.O, S = IK.S;
const { DAT, SAN, CHONG } = W0;
const pha = IK.pha;
const DEN = '#000000', TRANG = '#ffffff';

const CHAT = { rung: 'dat', lang: 'dat', deo: 'dat', dam: 'dat', song: 'dat', mo: 'dat', chienTruong: 'dat', vach: 'da', bien: 'da', nuiTan: 'da', hang: 'da', thanh: 'gach', diaNguc: 'gach', naiHa: 'gach', nghien: 'giay' };
const TRONG_NHA = ['hang', 'thanh', 'diaNguc', 'naiHa', 'nghien'];
// màu đất đá riêng từng cảnh: thân, sáng, phủ mặt
const TONG = {
  rung: ['#3c3430', '#7a6a50', '#5aa850'], lang: ['#4a3830', '#8c6e50', '#a8a448'], deo: ['#4e3028', '#96604a', '#d87838'],
  dam: ['#2e3c38', '#607c70', '#7cb088'], song: ['#2c3250', '#5a689a', '#5c9878'], mo: ['#38382e', '#74745a', '#94a860'],
  chienTruong: ['#4a2a22', '#94543a', '#b89040'], vach: ['#322e48', '#68628a', '#8c88ac'], bien: ['#2c4050', '#5c8498', '#d8c890'],
  nuiTan: ['#2a3056', '#5864a0', '#6ab0c8'], hang: ['#34303c', '#6c6478', '#70a898'], thanh: ['#4c382c', '#9a7858', '#a89060'],
  diaNguc: ['#40202a', '#8c3c40', '#ff8a3a'], naiHa: ['#3c2038', '#7c4464', '#e85870'], nghien: ['#2c2450', '#6050a0', '#e8e0cc'],
};

const bo = (g) => ({
  o(c, x, y, w, h) { g.fillStyle = c; g.fillRect(x, y, w, h); },
  tron(c, x, y, r) { g.fillStyle = c; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); },
  bau(c, x, y, rx, ry, a0 = 0, a1 = 7) { g.fillStyle = c; g.beginPath(); g.ellipse(x, y, rx, ry, 0, a0, a1); g.fill(); },
  da(c, pts) { g.fillStyle = c; g.beginPath(); pts.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.fill(); },
  net(c, w, x0, y0, cx, cy, x1, y1) { g.strokeStyle = c; g.lineWidth = w; g.lineCap = 'round'; g.beginPath(); g.moveTo(x0, y0); g.quadraticCurveTo(cx, cy, x1, y1); g.stroke(); },
});

// ---------- ruột khối đất đá ----------
const RUOT = {
  dat(v, x, y, t, nn) {
    v.o(t.than, x, y, O, O);
    v.o(pha(t.than, t.sang, 0.18), x, y + 3 + (x / O % 3), O, 2); v.o(pha(t.than, DEN, 0.2), x, y + 10 + (x / O % 2), O, 2);
    for (let i = 0; i < 3; i++) { const px = x + 2 + nn() * 12, py = y + 2 + nn() * 12, r = 1 + nn() * 2; v.bau(pha(t.than, DEN, 0.35), px, py + 0.8, r * 1.2, r); v.bau(pha(t.than, t.sang, 0.4 + nn() * 0.3), px, py, r, r * 0.75); }
    if (nn() < 0.07) v.net(pha(t.sang, DEN, 0.3), 1, x + 2, y + 2, x + 12, y + 6, x + 6 + nn() * 8, y + 15);
  },
  da(v, x, y, t, nn) {
    v.o(pha(t.than, DEN, 0.35), x, y, O, O);
    const lech = (y / O % 2) * 5;
    for (const [dx, dy, w, h] of [[0, 0, 9, 8], [9, 0, 7, 8], [0, 8, 6, 8], [6, 8, 10, 8]]) {
      const c = pha(t.than, t.sang, 0.1 + nn() * 0.35), x0 = x + dx + 0.5, y0 = y + dy + 0.5, ww = w - 1, hh = h - 1, k = 1.5 + nn() * 1.5 + lech * 0.1;
      v.da(c, [[x0 + k, y0], [x0 + ww - 1, y0], [x0 + ww, y0 + k], [x0 + ww, y0 + hh - 1], [x0 + ww - k, y0 + hh], [x0 + 1, y0 + hh], [x0, y0 + hh - k], [x0, y0 + k]]);
      v.o(pha(c, TRANG, 0.16), x0 + k, y0, ww - k - 1.5, 1);
    }
  },
  gach(v, x, y, t, nn) {
    v.o(pha(t.than, DEN, 0.4), x, y, O, O);
    const le = (y / O % 2) * 8;
    for (let h = 0; h < 2; h++) for (let k = -1; k < 2; k++) {
      const x0 = Math.max(x, x + k * 16 + (h ? 8 : 0) + le % 16), x1 = Math.min(x + O, x + k * 16 + (h ? 8 : 0) + le % 16 + 15);
      if (x1 - x0 < 1) continue;
      const c = pha(t.than, t.sang, 0.15 + nn() * 0.25);
      v.o(c, x0, y + h * 8, x1 - x0, 7); v.o(pha(c, TRANG, 0.14), x0, y + h * 8, x1 - x0, 1); v.o(pha(c, DEN, 0.25), x0, y + h * 8 + 6, x1 - x0, 1);
    }
    for (let i = 0; i < 2; i++) v.o(pha(t.than, DEN, 0.3), x + nn() * 13, y + nn() * 13, 2, 1.5);
  },
  giay(v, x, y, t, nn) {
    v.o(t.than, x, y, O, O);
    for (let i = 0; i < 4; i++) { const c = pha(t.than, t.sang, 0.12 + nn() * 0.22); v.o(c, x, y + i * 4, O, 3); v.o(pha(c, TRANG, 0.18), x, y + i * 4, O, 0.5); }
    if (nn() < 0.14) v.net('#0e0828', 1.5 + nn() * 2, x + 2, y + 4, x + 8, y + 1 + nn() * 12, x + 14, y + 10);
  },
};

// ---------- mặt trên ----------
function matTren(v, x, y, t, chat, nn, hoTrai, hoPhai) {
  const phu = t.phu, toi = pha(phu, DEN, 0.45), sang = pha(phu, TRANG, 0.35);
  if (chat === 'gach') { // đá kè viền
    v.o('#0b0816', x, y - 0.5, O, 6); v.o(pha(t.sang, TRANG, 0.12), x, y, O - 0.7, 4.5); v.o(pha(t.sang, TRANG, 0.45), x, y, O - 0.7, 1.2); v.o(pha(t.sang, DEN, 0.3), x, y + 3.5, O - 0.7, 1);
    if (nn() < 0.25) v.o(phu, x + nn() * 10, y - 0.5, 3 + nn() * 4, 1.5);
  } else if (chat === 'giay') {
    v.o('#0b0816', x, y - 0.5, O, 5); v.o(phu, x, y, O, 3.5); v.o(TRANG, x, y, O, 1); v.o(pha(phu, DEN, 0.3), x, y + 3.5, O, 1);
    if (nn() < 0.2) v.bau('#1a1040', x + 3 + nn() * 10, y + 1.5, 2 + nn() * 3, 1.3);
  } else { // cỏ, rêu, tuyết, cát phủ mép, rủ xuống lượn sóng
    v.o(toi, x, y, O, 4.5);
    for (let i = 0; i < O; i += 4) v.bau(toi, x + i + 2, y + 4.5, 2.2, 1 + nn() * (chat === 'da' ? 1.5 : 3), 0, Math.PI);
    v.o(phu, x, y, O, 3);
    for (let i = 0; i < O; i += 4) v.bau(phu, x + i + 2, y + 3, 2, 0.6 + nn() * 1.6, 0, Math.PI);
    v.o(sang, x, y, O, 1);
    if (hoTrai) v.bau(phu, x + 1, y + 2.5, 2.5, 3.5);
    if (hoPhai) v.bau(phu, x + O - 1, y + 2.5, 2.5, 3.5);
    const coCo = chat === 'dat';
    for (let i = 0; i < O; i += 2) if (nn() < (coCo ? 0.28 : 0.07)) { const c = 1.5 + nn() * (coCo ? 4.5 : 2); v.net(c > 4 ? sang : phu, 0.8, x + i, y + 0.5, x + i + (nn() - 0.5) * 2, y - c * 0.6, x + i + (nn() - 0.5) * 4, y - c); }
    if (coCo && nn() < 0.06) { const fx = x + 3 + nn() * 10; v.o(toi, fx, y - 4, 0.8, 4); v.tron(nn() < 0.5 ? '#f4e8c8' : '#e88898', fx + 0.4, y - 4.5, 1.3); }
  }
}

// ---------- đồ nền đứng trên mặt đất, màu chìm để không lẫn với quái ----------
const NEN = {
  rung(v, x, y, c, s, nn) {
    for (let i = 0; i < 3 + nn() * 3; i++) { const bx = x + (nn() - 0.5) * 22, h = 26 + nn() * 52, ng = (nn() - 0.5) * 8; v.net(c, 2.6, bx, y, bx, y - h * 0.5, bx + ng, y - h); for (let j = 1; j < 4; j++) v.o(s, bx - 1.6 + ng * j * j / 16, y - h * j / 4, 3.4, 1); for (let j = 0; j < 4; j++) { const d = j % 2 ? 1 : -1, ly = y - h + j * 5; v.da(c, [[bx + ng, ly], [bx + ng + d * 6, ly - 2], [bx + ng + d * 13, ly + 3], [bx + ng + d * 5, ly + 1.5]]); } }
  },
  lang(v, x, y, c, s, nn) {
    if (nn() < 0.45) { v.o(c, x - 1, y - 40, 2.5, 40); v.da(c, [[x - 18, y], [x - 12, y - 20], [x, y - 32], [x + 12, y - 20], [x + 18, y]]); for (let i = -3; i <= 3; i++) v.net(s, 0.7, x, y - 30, x + i * 3, y - 16, x + i * 5, y - 2); }
    else { for (let i = -3; i <= 3; i++) { v.o(c, x + i * 7, y - 15 - (i % 2) * 2, 2.5, 17); v.o(s, x + i * 7, y - 15 - (i % 2) * 2, 2.5, 1); } v.o(c, x - 22, y - 11, 46, 2); v.o(c, x - 22, y - 5, 46, 2); }
  },
  deo(v, x, y, c, s, nn) {
    NEN.vach(v, x + 10, y, c, s, nn);
    v.net(c, 4, x - 6, y, x - 16, y - 24, x + 2, y - 42);
    for (let i = 0; i < 3; i++) { const ty = y - 26 - i * 10; v.bau(c, x + (i % 2 ? 9 : -10), ty, 14 - i * 2, 5); v.o(s, x + (i % 2 ? 3 : -16), ty - 4, 10, 1); }
  },
  vach(v, x, y, c, s, nn) {
    for (let i = 0; i < 3; i++) { const bx = x + (i - 1) * 13 + (nn() - 0.5) * 8, r = 7 + nn() * 11; v.da(c, [[bx - r, y], [bx - r * 0.75, y - r * 0.8], [bx - r * 0.1, y - r * 1.2], [bx + r * 0.7, y - r * 0.7], [bx + r, y]]); v.net(s, 1, bx - r * 0.7, y - r * 0.8, bx - r * 0.3, y - r * 1.15, bx + r * 0.2, y - r * 1.05); }
  },
  dam(v, x, y, c, s, nn) {
    for (let i = 0; i < 11; i++) { const bx = x + (nn() - 0.5) * 34, h = 10 + nn() * 30, ng = (nn() - 0.5) * 12; v.net(c, 1.2, bx, y, bx, y - h * 0.6, bx + ng, y - h); if (nn() < 0.35) v.bau(s, bx + ng, y - h, 1.6, 4.5); }
    v.bau(c, x + 20, y - 1, 9, 2.5);
  },
  song(v, x, y, c, s, nn) { if (nn() < 0.6) return NEN.dam(v, x, y, c, s, nn); for (const [dx, h] of [[-12, 30], [0, 22], [13, 36]]) { v.o(c, x + dx - 2, y - h, 5, h); v.o(s, x + dx - 2, y - h, 5, 1.5); v.net(s, 0.8, x + dx, y - h + 7, x + dx + 6, y - h + 14, x + dx + 13, y - h + 10); } },
  mo(v, x, y, c, s, nn) {
    if (nn() < 0.5) { const h = 16 + nn() * 14; v.o(c, x - 8, y - h, 16, h); v.bau(c, x, y - h, 8, 7, Math.PI, 0); v.o(s, x - 5, y - h + 2, 10, 1); v.o(s, x - 1, y - h + 6, 2, 9); v.o(c, x - 11, y - 3, 22, 3); }
    else { v.bau(c, x, y, 24, 17, Math.PI, 0); v.net(s, 1, x - 16, y - 11, x - 4, y - 19, x + 10, y - 14); v.o(c, x - 1, y - 28, 2, 12); v.o(s, x - 2.5, y - 29, 5, 2); }
  },
  chienTruong(v, x, y, c, s, nn) {
    for (let i = 0; i < 3; i++) { const bx = x + (nn() - 0.5) * 30, h = 24 + nn() * 26, ng = (nn() - 0.5) * 20; v.net(c, 2, bx, y, bx + ng * 0.5, y - h * 0.5, bx + ng, y - h); v.da(s, [[bx + ng - 2.5, y - h], [bx + ng, y - h - 8], [bx + ng + 2.5, y - h]]); if (!i) v.da(c, [[bx + ng, y - h + 2], [bx + ng + 17, y - h + 6], [bx + ng + 11, y - h + 10], [bx + ng + 16, y - h + 16], [bx + ng - 1, y - h + 15]]); }
    v.tron(c, x + 16, y - 6, 8); v.tron(s, x + 16, y - 6, 2.5);
  },
};
NEN.bien = NEN.nuiTan = NEN.vach;

function tuongTrong(v, g, M, p, t, nn) { // tường trong nhà / hang: kín, có cột và hốc sáng
  const mau = M.ai.mau, rong = p.x1 - p.x0, cao = p.y1 - p.y0, c1 = pha(mau[5], t.than, 0.3), c2 = pha(mau[5], t.than, 0.45);
  v.o(pha(mau[5], DEN, 0.2), p.x0, p.y0, rong, cao);
  for (let y = 0; y < cao; y += 10) for (let x = (y / 10 % 2) * -10; x < rong; x += 20) if (nn() > 0.04) v.o(nn() < 0.5 ? c1 : c2, p.x0 + Math.max(0, x) + 0.5, p.y0 + y + 0.5, Math.min(19, rong - x) - 0.5, 9);
  const toi = g.createLinearGradient(0, p.y0, 0, p.y1);
  toi.addColorStop(0, 'rgba(0,0,0,.55)'); toi.addColorStop(0.45, 'rgba(0,0,0,0)'); toi.addColorStop(1, 'rgba(0,0,0,.35)');
  g.fillStyle = toi; g.fillRect(p.x0, p.y0, rong, cao);
  for (let x = 46; x < rong - 60; x += 96) {
    const cx = p.x0 + x, hx = cx + 52, hy = p.y0 + 62;
    v.o(pha(mau[5], DEN, 0.35), cx - 1, p.y0, 14, cao); v.o(pha(t.than, t.sang, 0.3), cx, p.y0, 12, cao); v.o(pha(t.than, t.sang, 0.55), cx, p.y0, 2, cao);
    for (const dy of [28, cao - 44]) { v.o(pha(t.than, t.sang, 0.5), cx - 3, p.y0 + dy, 18, 5); v.o('#0b0816', cx - 3, p.y0 + dy + 5, 18, 1.5); }
    v.o('#08050f', hx - 13, hy, 26, 40); v.bau('#08050f', hx, hy, 13, 13, Math.PI, 0);
    const s = g.createRadialGradient(hx, hy + 34, 2, hx, hy + 20, 30);
    s.addColorStop(0, `rgba(${IK.rgb(mau[2])},.55)`); s.addColorStop(1, `rgba(${IK.rgb(mau[2])},0)`);
    g.fillStyle = s; g.fillRect(hx - 12, hy - 10, 24, 50);
    for (let i = -1; i <= 1; i++) v.o(pha(t.than, DEN, 0.3), hx + i * 7 - 0.75, hy - 11 + Math.abs(i) * 4, 1.5, 51 - Math.abs(i) * 4);
  }
}

function veGach(M, cv) {
  cv.width = M.rong * S; cv.height = M.cao * S;
  const g = cv.getContext('2d');
  g.setTransform(S, 0, 0, S, 0, 0);
  const v = bo(g), canh = M.ai.canh, chat = CHAT[canh] || 'dat', tong = TONG[canh] || TONG.rung;
  const t = { than: tong[0], sang: tong[1], phu: tong[2] };
  const nn = IK.hatGiong(M.ai.so * 7919 + M.so);
  const { cot, hang, o } = M;
  const lay = (x, y) => (x < 0 || y < 0 || x >= cot || y >= hang ? DAT : o[y * cot + x]);
  const trongNha = TRONG_NHA.includes(canh);

  if (trongNha) { for (const p of M.phong) if (p.loai !== 'trum') tuongTrong(v, g, M, p, t, nn); }
  // đồ nền bám trên nền đất
  const veNen = NEN[canh];
  if (veNen) {
    const c = pha(M.ai.mau[5], M.ai.mau[4], 0.35), s = pha(c, M.ai.mau[2], 0.35);
    let cach = 2;
    for (let ty = 3; ty < hang; ty++) for (let tx = 2; tx < cot - 2; tx++) {
      if (lay(tx, ty) !== DAT || lay(tx, ty - 1) === DAT || lay(tx, ty - 2) === DAT) continue;
      if (--cach > 0 || lay(tx - 1, ty) !== DAT || lay(tx + 1, ty) !== DAT) continue;
      veNen(v, tx * O + 8, ty * O + 1, c, s, nn);
      cach = 5 + (nn() * 8 | 0);
    }
  }
  // bóng tiếp giáp trong khoảng trống
  const bong = (x, y, w, h, x0, y0, x1, y1, a) => { const s = g.createLinearGradient(x0, y0, x1, y1); s.addColorStop(0, `rgba(3,2,10,${a})`); s.addColorStop(1, 'rgba(3,2,10,0)'); g.fillStyle = s; g.fillRect(x, y, w, h); };
  for (let ty = 0; ty < hang; ty++) for (let tx = 0; tx < cot; tx++) {
    if (lay(tx, ty) === DAT) continue;
    const x = tx * O, y = ty * O;
    if (lay(tx, ty - 1) === DAT) bong(x, y, O, 11, x, y, x, y + 11, 0.5);
    if (lay(tx - 1, ty) === DAT) bong(x, y, 8, O, x, y, x + 8, y, 0.38);
    if (lay(tx + 1, ty) === DAT) bong(x + 8, y, 8, O, x + O, y, x + 8, y, 0.38);
  }
  // khối đặc, rồi phủ tối theo độ sâu (mờ dần, không thành ô vuông)
  const sau = new Uint8Array(cot * hang).fill(3);
  for (let ty = 0; ty < hang; ty++) for (let tx = 0; tx < cot; tx++) if (lay(tx, ty) !== DAT) sau[ty * cot + tx] = 0;
  for (let k = 1; k < 3; k++) for (let ty = 0; ty < hang; ty++) for (let tx = 0; tx < cot; tx++) {
    if (sau[ty * cot + tx] !== 3) continue;
    for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [-1, -1], [1, -1], [-1, 1]]) {
      const x = tx + dx, y = ty + dy;
      if (x >= 0 && y >= 0 && x < cot && y < hang && sau[y * cot + x] === k - 1) { sau[ty * cot + tx] = k; break; }
    }
  }
  const [lop, q] = IK.tam(M.rong * S, M.cao * S);
  q.setTransform(S, 0, 0, S, 0, 0);
  const vq = bo(q);
  for (let ty = 0; ty < hang; ty++) for (let tx = 0; tx < cot; tx++) if (lay(tx, ty) === DAT) RUOT[chat](vq, tx * O, ty * O, t, nn);
  const [bt, b] = IK.tam(cot, hang);
  const anh = b.createImageData(cot, hang);
  for (let i = 0; i < cot * hang; i++) { anh.data.set([6, 4, 14, [0, 0, 120, 205][sau[i]]], i * 4); }
  b.putImageData(anh, 0, 0);
  q.setTransform(1, 0, 0, 1, 0, 0);
  q.globalCompositeOperation = 'source-atop';
  q.imageSmoothingEnabled = true;
  q.drawImage(bt, 0, 0, cv.width, cv.height);
  g.setTransform(1, 0, 0, 1, 0, 0); g.drawImage(lop, 0, 0); g.setTransform(S, 0, 0, S, 0, 0);
  lop.width = lop.height = bt.width = bt.height = 0; // trả bộ nhớ ngay: iPhone giới hạn tổng bộ nhớ hình
  // viền cạnh, mặt trên, sàn gỗ, chông
  for (let ty = 0; ty < hang; ty++) for (let tx = 0; tx < cot; tx++) {
    const o1 = lay(tx, ty), x = tx * O, y = ty * O;
    if (o1 === DAT) {
      const tr = (dx, dy) => lay(tx + dx, ty + dy) !== DAT;
      if (tr(-1, 0)) { v.o('#0b0816', x - 0.5, y, 1.2, O); v.o(pha(t.sang, TRANG, 0.2), x + 0.7, y, 1.2, O); }
      if (tr(1, 0)) { v.o('#0b0816', x + O - 0.7, y, 1.2, O); v.o(pha(t.sang, DEN, 0.1), x + O - 1.9, y, 1.2, O); }
      if (tr(0, 1)) {
        v.o('#0b0816', x, y + O - 1.5, O, 2); v.o(pha(t.than, DEN, 0.3), x, y + O - 3, O, 1.5);
        if (nn() < 0.3) { const h = 3 + nn() * 9, px = x + 2 + nn() * 11; if (chat === 'dat') v.net(pha(t.phu, DEN, 0.45), 0.9, px, y + O, px + 3, y + O + h * 0.6, px + (nn() - 0.5) * 5, y + O + h); else v.da(pha(t.than, DEN, 0.25), [[px - 2.5, y + O], [px + 2.5, y + O], [px, y + O + h]]); }
      }
      if (tr(0, -1)) matTren(v, x, y, t, chat, nn, tr(-1, 0), tr(1, 0));
      else if (chat === 'gach' && sau[ty * cot + tx] === 1 && nn() < 0.03) { g.strokeStyle = pha(t.sang, DEN, 0.1); g.lineWidth = 0.7; for (const r of [2, 4.5, 6.5]) { g.beginPath(); g.arc(x + 8, y + 8, r, 0, 7); g.stroke(); } }
    } else if (o1 === SAN) {
      v.o('#0b0816', x, y - 0.8, O, 7.8); v.o('#6a4638', x + 0.4, y, 15.2, 5.5); v.o('#d8ac74', x + 0.4, y, 15.2, 1.2); v.o('#4a2e28', x + 0.4, y + 4, 15.2, 1.5);
      v.o('#8a5c44', x + 2 + nn() * 5, y + 2, 4 + nn() * 5, 0.6); v.o('#e8c060', x + 1.5, y + 2, 1.2, 1.2); v.o('#e8c060', x + 13.5, y + 2, 1.2, 1.2);
      if (tx % 3 === 0) { v.da('#3a2420', [[x + 5, y + 6], [x + 11, y + 6], [x + 7, y + 12], [x + 5, y + 12]]); }
      bong(x, y + 7, O, 7, x, y + 7, x, y + 14, 0.35);
    } else if (o1 === CHONG) {
      v.o('#1a1018', x, y + 13, O, 3);
      for (let i = 0; i < 3; i++) { const px = x + i * 5 + 3; v.da('#0b0816', [[px - 3, y + 15], [px + 0.8, y + 3], [px + 3.5, y + 15]]); v.da('#b8a488', [[px - 2, y + 15], [px + 0.6, y + 5], [px + 0.6, y + 15]]); v.da('#6a5848', [[px + 0.6, y + 5], [px + 2.5, y + 15], [px + 0.6, y + 15]]); v.o('#f8f2e0', px, y + 5, 1.2, 3); }
    }
  }
  // dây leo, xích
  const la = canh === 'rung' || canh === 'dam' || canh === 'deo';
  for (let ty = 0; ty < hang; ty++) for (let tx = 0; tx < cot; tx++) if (M.xich[ty * cot + tx]) {
    const x = tx * O + 8;
    for (let y = 0; y < O; y += 5) {
      const yy = ty * O + y;
      if (la) { v.o('#0b0816', x - 2.5, yy, 5, 6); v.o('#4a7a3c', x - 1.5, yy, 3, 6); v.o('#7ab050', x - 1.5, yy, 1, 6); if (y === 5) { v.bau('#6a9c44', x + 4, yy + 1, 3.5, 1.6); v.bau('#5a8c3c', x - 4, yy + 4, 3.5, 1.6); } } else { v.o('#0b0816', x - 3, yy, 6, 6); v.o(y % 10 ? '#8a7a7c' : '#c8bcc4', x - 2, yy + 0.5, 4, 5); v.o('#1a1420', x - 0.5, yy + 1.5, 1, 3); }
    }
  }
  // ánh đèn lồng hắt lên tường và nền (nướng sẵn, không tốn khi chơi)
  g.globalCompositeOperation = 'source-atop';
  for (const d of M.den) {
    const mau = canh === 'naiHa' || canh === 'mo' ? '150,230,180' : '255,160,80';
    const s = g.createRadialGradient(d.x, d.y + 20, 4, d.x, d.y + 50, 120);
    s.addColorStop(0, `rgba(${mau},.24)`); s.addColorStop(0.5, `rgba(${mau},.09)`); s.addColorStop(1, `rgba(${mau},0)`);
    g.fillStyle = s; g.fillRect(d.x - 120, d.y - 70, 240, 250);
  }
  g.globalCompositeOperation = 'source-over';
}

// ---------- không khí: sương trôi, tia trăng, đom đóm, màu phủ ----------
let kk = null;
function taoKhongKhi(M) {
  const ai = M.ai, rgb = IK.rgb(ai.mau[2]);
  const [suong, q] = IK.tam(512, 80);
  const nn = IK.hatGiong(ai.so * 401);
  for (let i = 0; i < 46; i++) {
    const x = nn() * 512, y = 46 + nn() * 22, r = 22 + nn() * 34;
    for (const dx of [-512, 0, 512]) {
      const s = q.createRadialGradient(x + dx, y, 0, x + dx, y, r);
      s.addColorStop(0, `rgba(${rgb},.11)`); s.addColorStop(1, `rgba(${rgb},0)`);
      q.fillStyle = s; q.fillRect(x + dx - r, y - r * 0.5, r * 2, r);
    }
  }
  const [tia, p] = IK.tam(320, 216);
  for (const [x, w, a] of [[150, 26, 0.09], [196, 12, 0.07], [232, 34, 0.06]]) {
    const s = p.createLinearGradient(0, 0, 0, 200);
    s.addColorStop(0, `rgba(255,236,200,${a})`); s.addColorStop(1, 'rgba(255,236,200,0)');
    p.fillStyle = s; p.beginPath(); p.moveTo(x, 0); p.lineTo(x + w, 0); p.lineTo(x + w - 110, 216); p.lineTo(x - 130, 216); p.fill();
  }
  const [phu, r] = IK.tam(4, 216);
  const s = r.createLinearGradient(0, 0, 0, 216);
  s.addColorStop(0, `rgba(${IK.rgb(ai.mau[0])},.22)`); s.addColorStop(0.55, 'rgba(0,0,0,0)'); s.addColorStop(1, `rgba(${rgb},${ai.canh === 'vach' ? 0 : 0.12})`);
  r.fillStyle = s; r.fillRect(0, 0, 4, 216);
  kk = { canh: ai.canh, suong, tia, phu, do_: ai.canh === 'vach' ? 0.2 : ai.canh === 'dam' ? 0.35 : 1 };
}
const css = document.createElement('style');
css.textContent = `
.nut{background:radial-gradient(circle at 36% 28%,#4a3e86cc,#1c1636b8 55%,#0a0716c8);border:2px solid #d8b87088;box-shadow:inset 0 2px 3px #ffffff2a,inset 0 -4px 8px #0009,0 0 0 2px #05030cb0,0 3px 8px #000a;text-shadow:0 1px 2px #000}
.nut:active,.nut.an{filter:brightness(1.35);transform:scale(.95)}
#di i{background:radial-gradient(circle at 36% 30%,#f2ead8aa,#8a80b866 60%,#3a305cbb);box-shadow:0 2px 6px #000a}
#danh{border-color:#ff9a6ab0;background:radial-gradient(circle at 36% 28%,#8a3e46cc,#3a1a30bb 58%,#10081acc)}
#bang .hop{background:linear-gradient(#1c1638,#120e26);border:2px solid #9a7c48;box-shadow:0 0 0 3px #05030c,0 0 0 4px #5a4a7c,0 14px 44px #000b,inset 0 0 36px #00000066}
#bang .dau{background:linear-gradient(#2e2456,#1c1638);border-bottom:1px solid #9a7c48}
#bang .dau h2{text-shadow:0 2px 0 #05030c,0 0 12px #ffb06055}
#bang button{background:linear-gradient(#43387c,#261e4e);box-shadow:inset 0 1px 0 #ffffff2e,inset 0 -3px 0 #00000045,0 2px 5px #0008;text-shadow:0 1px 1px #000a}
#bang button:active{transform:translateY(1px)}
#bang button.chinh{background:linear-gradient(#d0662a,#8a3410)}
#bang button.the{background:linear-gradient(#2a2252,#181330)}
#bang .the.chon{background:linear-gradient(#54428c,#2e2458);box-shadow:0 0 12px #ffd87788,inset 0 1px 0 #ffffff33}
`;
document.head.append(css);
const goc = { sau: W0.veSau, truoc: W0.veTruoc, canh: W0.taoCanh };
W0.veGach = veGach;
W0.taoCanh = (M) => { goc.canh(M); taoKhongKhi(M); };
const troi = (g, cv, lech, y, W) => { const w = cv.width, x = -(((lech % w) + w) % w); for (let i = x; i < W; i += w) g.drawImage(cv, i, y); };
W0.veSau = (g, cam, camY, t, W) => {
  goc.sau(g, cam, camY, t, W);
  const diu = { vach: 0.24, dam: 0.28 }[kk?.canh]; // hai ải trời sáng: dịu nền để quái không chìm
  if (diu) { g.fillStyle = `rgba(20,14,44,${diu})`; g.fillRect(0, 0, W, 216); }
  if (!kk || IK.hieuUng() === 0) return;
  if (!TRONG_NHA.includes(kk.canh)) { g.globalCompositeOperation = 'lighter'; g.globalAlpha = (0.8 + Math.sin(t * 0.6) * 0.2) * kk.do_; g.drawImage(kk.tia, W * 0.72 - 232 - cam * 0.02, 0); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over'; }
  g.globalAlpha = kk.do_; troi(g, kk.suong, cam * 0.5 + t * 6, 140, W); g.globalAlpha = 1;
};
W0.veTruoc = (g, cam, t, W) => {
  if (kk && IK.hieuUng() !== 0) {
    g.globalAlpha = 0.6 * kk.do_; troi(g, kk.suong, cam * 1.15 - t * 4, 154, W); g.globalAlpha = 1;
    if (['rung', 'dam', 'song', 'mo', 'lang'].includes(kk.canh)) for (let i = 0; i < 12; i++) {
      const x = ((i * 97 - cam * 0.9 + Math.sin(t * 0.7 + i) * 24) % (W + 30) + W + 30) % (W + 30) - 15, y = 80 + (i * 37) % 100 + Math.sin(t * 1.1 + i * 2.3) * 12;
      const a = Math.max(0, Math.sin(t * 2 + i * 1.7));
      IK.quang(g, x, y, 7, '190,255,120', a * 0.5); g.globalAlpha = a; g.fillStyle = '#f0ffb0'; g.fillRect(x - 0.5, y - 0.5, 1.2, 1.2); g.globalAlpha = 1;
    }
  }
  if (kk) g.drawImage(kk.phu, 0, 0, W, 216);
  goc.truoc(g, cam, t, W);
};
})();
