// Màn mở thẻ của game đấu thẻ: chọn 6 trong 9 phong bì rồi ấn mở từng cái.
// Mỗi bộ có hai cặp màu: một cho lượt quay bằng xu, một cho lượt quay bằng ngọc (thêm vòng phép và cột sáng).
// Mặt lá do nơi gọi vẽ (ve(la) trả canvas 64x96, xem bobai-hinh.js).
import { still } from './mothu.js';
import { rungMay } from './caidat.js';
import { amGacha as am } from './nhacgacha.js';

// [màu chính, màu nhấn]
export const MAU_BO = {
  trung: { xu: ['#c0342c', '#ffd978'], ngoc: ['#6e1420', '#7ff0c8'] },
  anh: { xu: ['#2f5fc0', '#e8eefc'], ngoc: ['#1a2c66', '#ffcf5a'] },
  nhat: { xu: ['#d8648e', '#ffe0ea'], ngoc: ['#5e2444', '#9fdcff'] },
  han: { xu: ['#239474', '#d8fff0'], ngoc: ['#104438', '#ff9a7a'] },
  phap: { xu: ['#8a5cd0', '#eee0ff'], ngoc: ['#34205e', '#ff7ab8'] },
  nghe: { xu: ['#a87f1c', '#ffe9a8'], ngoc: ['#24242e', '#63e0ff'] },
  viet: { xu: ['#b84824', '#ffe0a0'], ngoc: ['#521c0e', '#90d0ff'] },
};

const AN = [2, 2, 3, 4, 5]; // số lần ấn để mở theo số sao
// vết nứt, ánh sáng và tiếng tăng theo bậc như Bảo Các, chỉ dồn vào ít lần ấn hơn vì ở đây mở 6 thư
const NAC = [3, 4, 5, 7, 9];
const MAU_HIEM = ['#fff3d8', '#7dff9a', '#63c8ff', '#d58aff', '#ffd23c'];
const muc = (lan) => (lan <= 3 ? 0 : lan === 4 ? 1 : lan === 5 ? 2 : lan <= 7 ? 3 : 4);
const clamp = (v) => Math.max(0, Math.min(1, v));
const ease = (v) => 1 - (1 - clamp(v)) ** 3;
const nay = (v) => { v = clamp(v); return 1 + 2.7 * (v - 1) ** 3 + 1.7 * (v - 1) ** 2; };
const mix = (a, b, t) => a + (b - a) * t;
const R = Math.random;
// pha màu hex với đen (t < 0) hoặc trắng (t > 0)
const pha2 = (hex, t) => `#${[1, 3, 5].map((i) => Math.round(mix(parseInt(hex.slice(i, i + 2), 16), t < 0 ? 0 : 255, Math.abs(t))).toString(16).padStart(2, '0')).join('')}`;
const chuThich = (m) => (m.moi ? 'Được lá mới!' : m.ban ? `Đủ bản thứ ${m.ban}!` : `${((m.co - 1) % m.can) + 1}/${m.can} mảnh`);

// kq: 6 mảnh đã quay xong (đã ghi sổ); tiep(): quay thêm, trả 6 mảnh mới hoặc null; xong(): đóng màn
export function moBo(kq, { bo, loai, can, ve, tiep, conDu, xong, nhanTiep = '' }) {
  const cham = still();
  const quy = loai === 'ngoc';
  const [chinh, nhan] = MAU_BO[bo][loai];
  const sua = (ds) => ds.map((m) => ({ ...m, can: can(m.la), cv: ve(m.la) }));
  let thu = sua(kq);

  const box = document.createElement('div');
  box.className = 'mothu';
  box.setAttribute('role', 'dialog');
  box.setAttribute('aria-label', 'Mở thẻ');
  box.innerHTML = `<canvas tabindex="0" aria-label="Chọn 6 phong bì, rồi bấm để mở từng cái"></canvas>
    <div class="mothu-tren"><button type="button" data-act="qua" aria-label="Bỏ qua" title="Bỏ qua">⏭</button></div>
    <div class="mothu-duoi" hidden><button type="button" data-act="tiep">↻ Quay tiếp${nhanTiep ? ` · ${nhanTiep}` : ''}</button><button type="button" data-act="xong">✓ Xong</button></div>`;
  document.body.append(box);
  const san = box.querySelector('canvas');
  const g = san.getContext('2d');
  const duoi = box.querySelector('.mothu-duoi');
  const nutQua = box.querySelector('[data-act="qua"]');
  const nutTiep = box.querySelector('[data-act="tiep"]');

  let W = 200; let H = 340; let K = 1;
  let pha = 'chon';
  let chon = [];
  let vt = 0; let n = 0;
  let now = 0; let t0 = 0; let nhun = 9; let rung = 0; let chop = 0;
  let hat = [];
  let chay = true;
  let ban; // khăn bàn hoặc sàn phép, vẽ sẵn một lần mỗi cỡ màn
  let luc = []; // lúc bốc từng phong bì, để viền sáng tỏa ra
  let xep = []; // mỗi phong bì nằm lệch một chút
  let daVut = 0; let dapXuong = 0; let daXoe = false; let loeLan = 0;

  const dat = (p) => { pha = p; t0 = now; };
  const viTri = (i) => ({ x: W / 2 + (i % 3 - 1) * 62 + xep[i].dx, y: H * 0.48 + ((i / 3 | 0) - 1) * 58 + xep[i].dy });
  const luc9 = () => [0, 1, 2, 3, 4, 5, 6, 7, 8];
  // bày lại 9 phong bì: bay vào, chồng lên nhau rồi tách ra
  const bayThu = () => { chon = []; luc = []; xep = luc9().map(() => ({ dx: R() * 8 - 4, dy: R() * 8 - 4, goc: R() * 0.3 - 0.15 })); daVut = 0; dapXuong = 0; daXoe = false; loeLan = 0; dat(cham ? 'chon' : 'bay'); };
  const o = (c, x, y, w = 1, h = 1) => { g.fillStyle = c; g.fillRect(Math.round(x), Math.round(y), w, h); };

  function co() {
    const k = Math.max(0.5, Math.min(innerWidth / 200, innerHeight / 340));
    W = Math.ceil(innerWidth / k); H = Math.ceil(innerHeight / k);
    // vẽ theo điểm ảnh thật để chữ và lá không bị vỡ
    K = k * Math.min(2, devicePixelRatio || 1);
    san.width = Math.round(W * K); san.height = Math.round(H * K);
    veBan();
  }
  function no(x, y, so, manh = 1, sac = nhan) {
    if (cham) return;
    for (let i = 0; i < so; i++) {
      const a = R() * 6.28;
      const v = (30 + R() * 130) * manh;
      hat.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 25, s: 1 + R() * 2.4, song: 0.5 + R() * 0.9, mau: [sac, chinh, '#fff'][i % 3] });
    }
  }
  function chu(t, x, y, mau, cao = 11) {
    g.font = `800 ${cao}px system-ui, 'Segoe UI', sans-serif`; g.textAlign = 'center';
    g.lineWidth = 2.5; g.strokeStyle = '#000c'; g.strokeText(t, x, y, W - 8);
    g.fillStyle = mau; g.fillText(t, x, y, W - 8);
  }
  // xu: khăn trải bàn theo màu bộ, hoa văn la bàn, nến; ngọc: sàn phép và cột sáng hai bên
  const NEN = () => [{ x: 17, y: 52 }, { x: W - 17, y: 52 }];
  function veBan() {
    ban = document.createElement('canvas');
    ban.width = san.width; ban.height = san.height;
    const b = ban.getContext('2d');
    b.setTransform(K, 0, 0, K, 0, 0);
    const v = (c, x, y, w = 1, h = 1) => { b.fillStyle = c; b.fillRect(Math.round(x), Math.round(y), w, h); };
    const tron = (c, x, y, r, ry = r) => { for (let j = -ry; j <= ry; j++) { const w = Math.round(r * Math.sqrt(1 - (j / (ry + 0.5)) ** 2)); v(c, x - w, y + j, w * 2 + 1, 1); } };
    const thoi = (c, x, y, r) => { for (let j = -r; j <= r; j++) v(c, x - (r - Math.abs(j)), y + j, (r - Math.abs(j)) * 2 + 1, 1); };
    const cx = Math.round(W / 2);
    const cy = Math.round(H * 0.48);
    const nua = Math.min(cx - 3, 108);
    const s = b.createRadialGradient(cx, cy, 10, cx, cy, Math.max(W, H) * 0.7);
    s.addColorStop(0, pha2(chinh, -0.3)); s.addColorStop(1, pha2(chinh, -0.88));
    b.fillStyle = s; b.fillRect(0, 0, W, H);
    const R2 = Math.min(nua - 16, 92);
    const vongCham = (r, buoc, c, to = 1) => { for (let a = 0; a < 6.283; a += buoc / r) v(c, cx + Math.cos(a) * r, cy + Math.sin(a) * r, to, to); };
    if (!quy) {
      v('#0006', cx - nua + 4, 0, nua * 2, H);
      v(pha2(chinh, -0.55), cx - nua, 0, nua * 2, H);
      for (let y = 0; y < H; y += 2) v(pha2(chinh, -0.5), cx - nua, y, nua * 2, 1);
      for (let y = 8; y < H; y += 16) for (let x = cx - nua + 14, i = 0; x < cx + nua - 8; x += 16, i++) thoi(pha2(chinh, -0.4), x + (y % 32 === 8 ? 0 : 8), y, 2);
      for (const d of [-1, 1]) {
        const x = cx + d * (nua - 5);
        v(nhan, x - 2, 0, 5, H); v(pha2(chinh, -0.2), x, 0, 1, H);
        for (let y = 6; y < H; y += 12) { thoi('#fff8', x, y, 3); v(pha2(chinh, -0.55), x, y); }
      }
    }
    b.globalAlpha = 0.5;
    vongCham(R2, 1, nhan); vongCham(R2 - 5, 4, nhan, 2); vongCham(R2 - 11, 1, nhan); vongCham(R2 * 0.45, 3, nhan);
    b.globalAlpha = 0.3;
    for (let k = 0; k < 8; k++) {
      const a = k * Math.PI / 4;
      const dai = k % 2 ? R2 * 0.55 : R2 + 9;
      for (let r = 10; r < dai; r++) { const rong = Math.round((1 - r / dai) * 6); for (let j = -rong; j <= rong; j++) v(j < 0 ? nhan : chinh, cx + Math.cos(a) * r - Math.sin(a) * j, cy + Math.sin(a) * r + Math.cos(a) * j); }
    }
    b.globalAlpha = 1;
    if (quy) return;
    for (const { x, y } of NEN()) {
      tron('#0007', x + 3, y + 22, 13, 4); tron('#8a5f22', x, y + 19, 12, 4); tron('#e0b252', x, y + 17, 11, 3); tron('#8a5f22', x, y + 16, 6, 2);
      v('#d8c9a8', x - 4, y - 4, 9, 20); v('#f6ecd2', x - 4, y - 4, 4, 20); v('#fffaf0', x - 4, y - 4, 9, 2);
      v('#f6ecd2', x - 4, y - 2, 2, 7); v('#d8c9a8', x + 3, y - 2, 2, 11); v('#2a160b', x, y - 7, 1, 4);
    }
    const rai = (i, m) => (((Math.sin(i * 91.7 + 2.3) * 43758.5453) % 1 + 1) % 1) * m;
    for (let i = 0; i < 26; i++) {
      const x = rai(i, W);
      const y = i % 2 ? 8 + rai(i + 40, H * 0.17) : H - 8 - rai(i + 40, H * 0.2);
      v('#0005', x + 1, y + 2, 4, 2); v(i % 5 ? chinh : nhan, x, y, 4, 2); v(nhan, x + 1, y - 1, 2, 2);
    }
  }
  function luaNen() {
    for (const [i, { x, y }] of NEN().entries()) {
      const r = cham ? 0 : Math.sin(now * 9 + i * 2) + Math.sin(now * 23 + i);
      const s = g.createRadialGradient(x, y - 10, 0, x, y - 10, 46 + r * 3);
      s.addColorStop(0, '#ffb8504d'); s.addColorStop(1, '#ffb85000');
      g.fillStyle = s; g.fillRect(x - 52, y - 62, 104, 104);
      const lech = Math.round(r * 0.5);
      o('#ff8a2c', x - 2, y - 13, 5, 6); o('#ff8a2c', x - 1 + lech, y - 16, 3, 3); o('#ffd23c', x - 1, y - 12, 3, 5); o('#ffd23c', x + lech, y - 14, 1, 2); o('#fffbe0', x, y - 10, 1, 3);
    }
  }
  // hoa văn dưới thư lâu lâu lóe sáng
  function loeVong() {
    const q = ((now + 2.8) % 4) / 1.4;
    if (cham || q >= 1) return;
    const lan = Math.floor((now + 2.8) / 4);
    if (lan !== loeLan) { loeLan = lan; am.tieng('lapLanh'); }
    const cy = H * 0.48;
    const r = Math.min(Math.min(W / 2 - 3, 108) - 16, 92);
    g.save(); g.globalCompositeOperation = 'lighter';
    const s = g.createRadialGradient(W / 2, cy, r * 0.3, W / 2, cy, r + 14);
    s.addColorStop(0, `${chinh}00`); s.addColorStop(0.8, `${nhan}55`); s.addColorStop(1, `${chinh}00`);
    g.globalAlpha = Math.sin(q * Math.PI); g.fillStyle = s; g.fillRect(W / 2 - r - 14, cy - r - 14, (r + 14) * 2, (r + 14) * 2);
    g.restore();
  }
  function nen() {
    g.drawImage(ban, 0, 0, W, H);
    if (quy) {
      for (const x of [14, W - 14]) {
        const c = g.createLinearGradient(x - 12, 0, x + 12, 0);
        c.addColorStop(0, `${nhan}00`); c.addColorStop(0.5, `${nhan}55`); c.addColorStop(1, `${nhan}00`);
        g.globalAlpha = cham ? 0.7 : 0.6 + 0.4 * Math.sin(now * 2 + x); g.fillStyle = c; g.fillRect(x - 12, 0, 24, H);
      }
      g.globalAlpha = 1;
    } else luaNen();
    const t = cham ? 0 : now;
    // đốm sáng bay lên
    for (let i = 0; i < 34; i++) {
      const x = (i * 73.7) % W + Math.sin(t + i) * 4;
      const y = H - ((i * 47.3 + t * (8 + i % 5 * 4)) % H);
      g.globalAlpha = 0.25 + 0.35 * Math.abs(Math.sin(t * 2 + i));
      o(nhan, x, y, i % 7 ? 1 : 2, i % 7 ? 1 : 2);
    }
    // quay ngọc: vòng phép hai tam giác lồng nhau quay chậm
    if (quy) {
      g.save(); g.translate(W / 2, H * 0.48); g.strokeStyle = nhan; g.lineWidth = 1;
      const r = Math.min(W / 2 - 6, 100);
      g.globalAlpha = 0.35;
      for (const q of [r, r - 7]) { g.beginPath(); g.arc(0, 0, q, 0, 6.29); g.stroke(); }
      for (const d of [1, -1]) {
        g.save(); g.rotate(t * 0.15 * d + (d > 0 ? 0 : Math.PI / 3));
        g.beginPath();
        for (let i = 0; i < 3; i++) { const a = i * 2.094 - 1.571; g[i ? 'lineTo' : 'moveTo'](Math.cos(a) * (r - 7), Math.sin(a) * (r - 7)); }
        g.closePath(); g.stroke(); g.restore();
      }
      g.restore();
    }
    g.globalAlpha = 1;
  }
  function tia(x, y, so, manh, sac = nhan) {
    g.save(); g.translate(x, y); g.rotate(cham ? 0 : now * 0.4); g.globalCompositeOperation = 'lighter';
    const dai = Math.max(W, H);
    for (let i = 0; i < so; i++) { g.rotate(Math.PI * 2 / so); g.globalAlpha = manh * (i % 2 ? 0.1 : 0.2); g.fillStyle = i % 2 ? chinh : sac; g.beginPath(); g.moveTo(0, 0); g.lineTo(dai, -dai * 0.05); g.lineTo(dai, dai * 0.05); g.fill(); }
    g.restore();
  }
  // viền sáng quanh thư được chọn: xu là khung vàng tỏa ra, ngọc thêm đốm chạy quanh và hình thoi bung ra
  function vienSang(dam, tu) {
    const tho = cham ? 0.8 : 0.75 + 0.25 * Math.sin(now * 4);
    const khung = (ra, day, mau, a) => {
      g.globalAlpha = a;
      const x = -23 - ra, y = -16 - ra, w = 46 + ra * 2, h = 32 + ra * 2;
      o(mau, x, y - day, w, day); o(mau, x, y + h, w, day); o(mau, x - day, y, day, h); o(mau, x + w, y, day, h);
    };
    khung(3, 3, chinh, dam * tho * 0.4); khung(1, 2, nhan, dam * tho * 0.7); khung(0, 1, '#fff', dam);
    if (!cham && quy) {
      const vi = (s) => { let d = ((s % 1) + 1) % 1 * 164; if (d < 50) return [-25 + d, -18]; d -= 50; if (d < 36) return [25, -18 + d]; d -= 36; if (d < 50) return [25 - d, 18]; return [-25, 18 - (d - 50)]; };
      for (let i = 0; i < 3; i++) for (let j = 0; j < 6; j++) { const [x, y] = vi(now * 0.45 + i / 3 - j * 0.018); g.globalAlpha = dam * (1 - j / 6); o(j ? nhan : '#fff', x - 1, y - 1, j ? 2 : 3, j ? 2 : 3); }
      g.lineWidth = 2; g.strokeStyle = nhan;
      for (const tre of [0, 0.16]) {
        const q = (tu - tre) / 0.6;
        if (q <= 0 || q >= 1) continue;
        const r = 24 + ease(q) * 26;
        g.globalAlpha = (1 - q) * dam; g.beginPath(); g.moveTo(0, -r); g.lineTo(r * 1.3, 0); g.lineTo(0, r); g.lineTo(-r * 1.3, 0); g.closePath(); g.stroke();
      }
    } else if (!cham) {
      for (const tre of [0, 0.18]) { const q = (tu - tre) / 0.55; if (q > 0 && q < 1) khung(ease(q) * 16, 2, nhan, (1 - q) * dam); }
    }
    g.globalAlpha = 1;
  }
  // mo: 0 đóng, 1 bật nắp; lan: bậc vết nứt trên niêm (0..9)
  function phongBi(x, y, k, goc = 0, mo = 0, lan = 0, sang = 0, tu = 9, mep = 1) {
    g.save(); g.translate(x, y); g.rotate(goc); g.scale(k, k * mep);
    if (sang > 0) vienSang(sang, tu);
    o('#0007', -20, -12, 46, 32);
    o(nhan, -23, -16, 46, 32);
    o(pha2(chinh, mo > 0.5 ? -0.55 : 0), -22, -15, 44, 30);
    const tam = (c, a, b, d) => { g.fillStyle = c; g.beginPath(); g.moveTo(...a); g.lineTo(...b); g.lineTo(...d); g.fill(); };
    tam(pha2(chinh, -0.12), [-22, 15], [0, -1], [22, 15]);
    tam(pha2(chinh, -0.25), [-22, -15], [0, 3], [-22, 15]); tam(pha2(chinh, -0.25), [22, -15], [0, 3], [22, 15]);
    const dinh = mix(4, -34, mo);
    tam(pha2(chinh, mo > 0.5 ? 0.1 : 0.22), [-22, -15], [0, dinh], [22, -15]);
    g.strokeStyle = nhan; g.lineWidth = 1; g.beginPath(); g.moveTo(-22, -15); g.lineTo(0, dinh); g.lineTo(22, -15); g.stroke();
    if (mo < 0.2) {
      // niêm: xu là dấu sáp, ngọc là viên kim cương
      if (quy) for (const [c, r, dx] of [[nhan, 8, 0], [chinh, 6, 0], ['#fff', 3, -1]]) for (let j = -r; j <= r; j++) o(c, dx - (r - Math.abs(j)), 2 + j, (r - Math.abs(j)) * 2 + 1, 1);
      else { o(pha2(nhan, -0.3), -5, -2, 10, 10); o(nhan, -4, -3, 8, 12); o(nhan, -6, -1, 12, 8); o('#fff', -3, -1, 3, 3); }
      // sáp nứt dần, ánh sáng lọt qua vết nứt theo mức hiếm
      const NUT = [[[0, 2], [2, 0], [3, -2]], [[0, 2], [-2, 4], [-5, 4]], [[0, 2], [2, 5], [2, 8]], [[0, 2], [-2, 0], [-4, -4], [-8, -6]], [[2, 0], [6, 1], [10, -1]], [[2, 5], [6, 8], [11, 9]], [[-5, 4], [-9, 7], [-14, 8]], [[3, -2], [6, -7], [12, -9]], [[-2, 0], [-1, -6], [0, -11]]];
      const mau = MAU_HIEM[muc(lan)];
      for (const d of NUT.slice(0, lan)) for (let k2 = 1; k2 < d.length; k2++) for (let j = 0; j <= 6; j++) {
        const px = mix(d[k2 - 1][0], d[k2][0], j / 6);
        const py = mix(d[k2 - 1][1], d[k2][1], j / 6);
        if (muc(lan)) { g.globalAlpha = 0.35; o(mau, px - 1, py - 1, 3, 3); g.globalAlpha = 1; }
        o(muc(lan) ? '#fff' : '#1a0a0e', px, py, 1, 1);
      }
    }
    g.restore();
  }
  function vong(x, y, r, mau, quay) {
    g.globalAlpha = 0.9;
    const so = Math.round(r * 1.1);
    for (let i = 0; i < so; i++) { const a = quay + i * Math.PI * 2 / so; if (i % 6 < 4) o(mau, x + Math.cos(a) * r, y + Math.sin(a) * r, 2, 2); }
    g.globalAlpha = 1;
  }
  // 9 thư bay từ ngoài màn vào (ngọc: trồi lên từ sàn phép), chồng lên nhau rồi tách ra 9 chỗ
  const dapLuc = (i) => i * 0.08 + 0.4;
  const DU = dapLuc(8);
  const TACH = DU + 0.35;
  function veBay(t) {
    const cx = W / 2;
    const cy = H * 0.48;
    while (daVut < 9 && t >= daVut * 0.08) { daVut++; am.tieng('vut'); }
    if (!daXoe && t >= TACH) { daXoe = true; am.tieng('xoe'); }
    while (dapXuong < 9 && t >= dapLuc(dapXuong)) {
      am.tieng('dap', dapXuong);
      dapXuong++;
      rungMay(8);
      no(cx, cy, 6, 0.3);
      if (dapXuong === 9) { am.tieng('chong'); rung = 0.3; chop = 0.35; no(cx, cy, 40, 0.8); }
    }
    const tach = clamp((t - TACH) / 0.45);
    const nhunChong = dapXuong && !tach ? Math.exp(-(t - dapLuc(dapXuong - 1)) * 14) : 0;
    for (let i = 0; i < 9; i++) {
      const v = (t - i * 0.08) / 0.4;
      if (v <= 0) continue;
      const giua = { x: cx + xep[i].dx * 0.6, y: cy + xep[i].dy * 0.6 - i, goc: xep[i].goc * 2.5 };
      if (tach > 0) {
        const q = viTri(i);
        const d = nay(tach);
        phongBi(mix(giua.x, q.x, d), mix(giua.y, q.y, d), mix(1.3, 1, ease(tach)), mix(giua.goc, xep[i].goc, d));
        continue;
      }
      const d = ease(v);
      const sang = i === 8 && t > DU ? 1 : 0;
      if (quy) {
        const xoay = i * 0.7 + d * Math.PI * 2;
        const vongRa = Math.sin(d * Math.PI);
        phongBi(mix(cx, giua.x, d) + Math.cos(xoay) * vongRa * 70, mix(H - 30, giua.y, d) + Math.sin(xoay) * vongRa * 30, mix(0.2, 1.3, d) * (1 + nhunChong * 0.1), giua.goc + (1 - d) * 3, 0, 0, sang, t - DU);
        continue;
      }
      // mỗi thư một hướng, nhảy cóc quanh vòng cho các phía đan nhau
      const huong = (i * 4 % 9) / 9 * Math.PI * 2 - 1.2;
      const xa = Math.max(W, H) * 0.75;
      phongBi(mix(cx + Math.cos(huong) * xa, giua.x, d), mix(cy + Math.sin(huong) * xa, giua.y, d), mix(1.7, 1.3, d) * (1 + nhunChong * 0.1), giua.goc + (1 - d) * (i % 2 ? 4 : -4), 0, 0, sang, t - DU);
    }
    if (t >= TACH + 0.45) dat('chon');
  }
  function la(m, x, y, k) {
    g.save(); g.translate(x, y); g.scale(k, k);
    g.fillStyle = '#0008'; g.fillRect(-29, -44, 64, 96);
    g.imageSmoothingEnabled = false; g.drawImage(m.cv, -32, -48, 64, 96);
    // vệt sáng quét chéo
    const q = ((now + x * 0.01) % 3) / 0.7;
    if (!cham && q < 1) {
      g.beginPath(); g.rect(-32, -48, 64, 96); g.clip(); g.globalCompositeOperation = 'lighter'; g.fillStyle = '#ffffff44';
      const s = -60 + q * 130; g.beginPath(); g.moveTo(s, -48); g.lineTo(s + 14, -48); g.lineTo(s - 16, 48); g.lineTo(s - 30, 48); g.fill();
    }
    g.restore();
  }

  const nut = () => {
    duoi.hidden = pha !== 'het';
    nutQua.hidden = pha === 'het';
    if (pha === 'het') conDu().then((du) => { nutTiep.disabled = !du; });
  };
  function het() {
    if (pha === 'het') return;
    hat = []; chop = 0; rung = 0;
    dat('het'); nut();
    am.tieng('tong', Math.max(...thu.map((m) => m.la.sao)));
  }
  function boc(i) {
    if (pha !== 'chon' || i < 0 || i > 8 || chon.length >= thu.length) return;
    const da = chon.indexOf(i);
    if (da >= 0) chon.splice(da, 1); else { chon.push(i); luc[i] = now; const q = viTri(i); no(q.x, q.y, 9, 0.4); }
    // tiếng chọn chỉ có 3 bậc, bậc cuối để dành cho phong bì thứ sáu
    am.tieng(da >= 0 ? 'bo' : 'chon', chon.length === thu.length ? 3 : Math.min(2, Math.ceil(chon.length / 2)));
    rungMay(10);
    if (chon.length === thu.length) dat('gom');
  }
  const bac = (lanAn, sao) => Math.round(lanAn * NAC[sao - 1] / AN[sao - 1]);
  function an() {
    if (pha === 'bay') { dat('chon'); return; } // chạm để bỏ qua đoạn bay
    if (pha === 'chon') { boc([0, 1, 2, 3, 4, 5, 6, 7, 8].find((i) => !chon.includes(i))); return; }
    if (pha === 'the') {
      if (now - t0 < 0.7) return;
      if (vt + 1 < thu.length) { vt++; n = 0; dat('cho'); } else het();
      return;
    }
    if (pha !== 'cho') return;
    const s = thu[vt].la.sao;
    n++; nhun = 0;
    const lan = bac(n, s);
    const m = muc(lan);
    am.im();
    am.tieng('nut', { muc: m, lan });
    rungMay(8 + m * 14);
    no(W / 2 + R() * 16 - 8, H * 0.48 + 4, 4 + m * 12 + (lan === 9 ? 70 : 0), 0.5 + m * 0.2, MAU_HIEM[m]);
    if (m >= 3) rung = 0.25 + (m - 3) * 0.15;
    if (lan === 9) chop = 1;
    if (n >= AN[s - 1]) dat('doi');
  }

  function buoc(dt) {
    const t = now - t0;
    const cx = W / 2;
    const cy = H * 0.48;
    nhun += dt; rung = Math.max(0, rung - dt * 0.6); chop = Math.max(0, chop - dt * 1.8);
    g.setTransform(K, 0, 0, K, 0, 0); g.globalAlpha = 1; g.imageSmoothingEnabled = true;
    nen();
    const lac = cham ? 0 : rung * 8;
    g.translate(R() * lac - lac / 2, R() * lac - lac / 2);

    if (pha === 'bay') {
      veBay(t);
    } else if (pha === 'chon' || pha === 'gom') {
      const gom = pha === 'gom' ? (cham ? 1 : ease((t - 0.3) / 0.45)) : 0;
      if (pha === 'chon') { if (!quy) loeVong(); chu(`Chọn phong bì (còn ${thu.length - chon.length})`, cx, cy - 108, nhan, 12); }
      for (const i of luc9().sort((a, b) => chon.includes(a) - chon.includes(b))) {
        const q = viTri(i);
        const thuTu = chon.indexOf(i);
        if (thuTu < 0) {
          if (pha === 'gom') g.globalAlpha = clamp(1 - t / 0.3);
          phongBi(q.x, q.y + (cham ? 0 : Math.sin(now * 2 + i) * 1.2), 1, xep[i].goc);
          g.globalAlpha = 1;
          continue;
        }
        // cái đầu ra giữa, năm cái sau về góc chờ
        const dich = thuTu === 0 ? { x: cx, y: cy, k: 2.2, goc: 0 } : { x: 20 + (thuTu - 1) * 3, y: H - 30 - (thuTu - 1) * 5, k: 0.6, goc: -0.14 };
        const tu = now - luc[i];
        const to = cham ? 1.18 : mix(1, 1.18, nay(tu / 0.3));
        phongBi(mix(q.x, dich.x, gom), mix(q.y - 4, dich.y, gom), mix(to, dich.k, gom), mix(xep[i].goc, dich.goc, gom), 0, 0, 1 - gom, tu);
      }
      if (pha === 'gom' && t > (cham ? 0.05 : 0.8)) { vt = 0; n = 0; dat('cho'); }
    } else if (pha === 'cho' || pha === 'doi' || pha === 'mo') {
      const s = thu[vt].la.sao;
      const lan = bac(n, s);
      const m = muc(lan);
      chu(`${vt + 1}/${thu.length}`, cx, cy - 108, nhan, 12);
      // thư còn chờ xếp bên trái, lá đã mở xếp bên phải
      for (let i = thu.length - 1; i > vt; i--) phongBi(20 + (i - vt - 1) * 3, H - 30 - (i - vt - 1) * 5, 0.6, -0.14);
      for (let i = 0; i < vt; i++) la(thu[i], W - 56 + i * 8, H - 36, 0.34);
      // càng gần lá hiếm, tia và vòng sáng càng nhiều
      if (m >= 1) tia(cx, cy, 8 + m * 4, Math.min(1, 0.35 + m * 0.2), MAU_HIEM[m]);
      for (let i = 0; i < m - 1; i++) vong(cx, cy, 58 + i * 12 + Math.sin(now * 4 + i) * 2, MAU_HIEM[m], now * (i % 2 ? -1.3 : 1.3));
      if (m >= 1 && !cham && R() < m * 0.18) no(cx + R() * 80 - 40, cy + R() * 40 - 20, 1, 0.4, MAU_HIEM[m]);
      const mo = pha === 'mo' ? ease(t / (cham ? 0.1 : 0.4)) : 0;
      if (quy && pha === 'mo') {
        const c = g.createLinearGradient(cx - 40, 0, cx + 40, 0);
        c.addColorStop(0, `${nhan}00`); c.addColorStop(0.5, `${nhan}dd`); c.addColorStop(1, `${nhan}00`);
        g.globalAlpha = mo; g.fillStyle = c; g.fillRect(cx - 40, 0, 80, cy); g.globalAlpha = 1;
      }
      const bop = Math.exp(-nhun * 11) * Math.cos(nhun * 34); // ấn: bẹp rồi nảy
      const nghi = pha === 'cho' && !cham ? Math.sin(now * 2.4) * 2 : 0;
      const rungThu = pha === 'doi' ? Math.sin(t * 50) * (2 + m) : Math.sin(nhun * 40) * Math.exp(-nhun * 7) * (3 + m * 2);
      phongBi(cx + rungThu, cy + nghi + bop * 5, 2.2 * (1 + bop * 0.1), rungThu * 0.012, mo, lan, 0, 9, 1 - bop * 0.14);
      if (pha === 'cho') chu(`Ấn để mở (${n}/${AN[s - 1]})`, cx, cy + 62, '#fff', 10);
      else if (pha === 'doi' && t > (cham ? 0.1 : 0.35 + m * 0.2)) { am.tieng('giay'); dat('mo'); }
      else if (pha === 'mo' && t > (cham ? 0.1 : 0.45)) {
        no(cx, cy - 10, 24 + s * 22, 0.6 + s * 0.12, MAU_HIEM[s - 1]);
        if (s >= 4) { chop = s === 5 ? 1 : 0.5; rung = 0.4; }
        am.tieng('bung', s);
        dat('the');
      }
    } else if (pha === 'the') {
      const m = thu[vt];
      const s = m.la.sao;
      const k = Math.min(1.9, (H - 130) / 96, (W - 40) / 64);
      const v = cham ? 1 : nay(t / 0.4);
      tia(cx, cy, 8 + s * 4, 0.28, MAU_HIEM[s - 1]);
      // vỏ thư rơi xuống
      if (t < 0.7) { g.globalAlpha = 1 - t / 0.7; phongBi(cx, cy + t * H * 0.6, 2.2, t * 0.4, 1); g.globalAlpha = 1; }
      // càng nhiều sao càng nhiều vòng sáng
      for (let i = 0; i < s - 2; i++) {
        g.globalAlpha = 0.7; g.strokeStyle = i % 2 ? '#fff' : nhan; g.lineWidth = 1.2; g.setLineDash([9, 5]);
        g.lineDashOffset = (cham ? 0 : now * (i % 2 ? -24 : 24));
        g.beginPath(); g.arc(cx, cy, (34 * k + 6 + i * 9) * v, 0, 6.29); g.stroke();
      }
      g.setLineDash([]); g.globalAlpha = 1;
      la(m, cx, cy + (cham ? 0 : Math.sin(now * 1.4) * 2), Math.max(0.05, mix(0.3, k, v)));
      if (!cham && s >= 4 && R() < 0.3) no(cx + R() * 120 - 60, cy - 70 + R() * 60, 1, 0.4);
      if (t > 0.45) chu(chuThich(m), cx, cy + 48 * k + 20, m.moi || m.ban ? nhan : '#fff', m.moi ? 13 : 11);
      if (t > 1) chu(vt + 1 < thu.length ? 'Ấn để mở tiếp' : 'Ấn để xem cả 6', cx, cy + 48 * k + 36, '#ffffffaa', 8);
    } else {
      const k = Math.min(1, (W - 12) / 204, (H - 90) / 240);
      chu('ĐÃ MỞ ĐỦ 6 PHONG BÌ', cx, cy - 118 * k - 8, nhan, 12);
      thu.forEach((m, i) => {
        const v = cham ? 1 : nay((t - i * 0.1) / 0.4);
        if (v <= 0) return;
        const x = cx + (i % 3 - 1) * 68 * k;
        const y = cy + (i < 3 ? -57 : 62) * k;
        la(m, x, y, k * v);
        chu(chuThich(m).replace('Được lá mới!', 'Lá mới!'), x, y + 48 * k + 10, m.moi || m.ban ? nhan : '#fff', 8);
      });
    }
    hat = hat.filter((q) => (q.song -= dt) > 0);
    for (const q of hat) { q.x += q.vx * dt; q.y += q.vy * dt; q.vy += 80 * dt; q.vx *= 0.97; g.globalAlpha = clamp(q.song * 2); o(q.mau, q.x, q.y, q.s | 0 || 1, q.s | 0 || 1); }
    g.globalAlpha = 1;
    if (chop > 0 && !cham) { g.globalAlpha = chop * 0.8; o(pha2(nhan, 0.6), -10, -10, W + 20, H + 20); g.globalAlpha = 1; }
  }

  let truoc;
  function khung(ms) {
    if (!chay) return;
    const dt = Math.min(0.05, (ms - (truoc ?? ms)) / 1000);
    truoc = ms; now += dt; buoc(dt);
    requestAnimationFrame(khung);
  }
  function dong() {
    if (!chay) return;
    chay = false;
    removeEventListener('resize', co);
    removeEventListener('hashchange', dong);
    removeEventListener('keydown', phim);
    box.remove();
    am.dong();
    xong();
  }
  function phim(e) {
    if (e.key === 'Escape') dong();
    else if ((e.code === 'Space' || e.key === 'Enter') && e.target === san) { e.preventDefault(); if (!e.repeat) an(); }
  }

  san.addEventListener('pointerdown', (e) => {
    e.preventDefault();
    if (pha !== 'chon') { an(); return; }
    const r = san.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width * W;
    const y = (e.clientY - r.top) / r.height * H;
    const i = [0, 1, 2, 3, 4, 5, 6, 7, 8].find((k) => Math.abs(viTri(k).x - x) <= 29 && Math.abs(viTri(k).y - y) <= 26);
    if (i !== undefined) boc(i);
  });
  nutQua.addEventListener('click', het);
  nutTiep.addEventListener('click', async () => {
    nutTiep.disabled = true;
    const moi = await tiep();
    if (!moi) return;
    thu = sua(moi); vt = 0; n = 0; hat = []; bayThu(); nut(); san.focus();
  });
  box.querySelector('[data-act="xong"]').addEventListener('click', dong);
  addEventListener('resize', co);
  addEventListener('hashchange', dong);
  addEventListener('keydown', phim);
  co();
  am.mo(quy);
  bayThu();
  san.focus();
  requestAnimationFrame(khung);
  // để chạy thử từng bước khi cửa sổ đang ẩn
  box.thu = { an, boc, buoc: (giay) => { for (let i = 0; i < giay * 30; i++) { now += 1 / 30; buoc(1 / 30); } return [pha, vt, n]; } };
  return box;
}
