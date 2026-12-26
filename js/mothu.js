// Màn mở thư: chọn 3 trong 9 phong bì, ấn vào phong bì, thư mở thì cảnh trồi lên và mảnh thẻ bay vào ô.
import { get } from './caidat.js';
import { Canh } from './the-canh.js';
import { CHAU } from './the.js';
import { veDen, veDenDong, veTia, veCot, vePhaLeQuay } from './denphale.js';
import { amGacha as am } from './nhacgacha.js';
import { gheThe } from './ghep.js';

const AN = [3, 4, 5, 7, 9, 9]; // số lần ấn để mở theo số sao
const MAU = ['#fff3d8', '#7dff9a', '#63c8ff', '#d58aff', '#ffd23c', '#ff7ab8'];
const LUOI = { 1: [1, 1], 4: [2, 2], 6: [2, 3], 8: [2, 4], 10: [2, 5], 12: [3, 4] };
const clamp = (v) => Math.max(0, Math.min(1, v));
const ease = (v) => 1 - (1 - clamp(v)) ** 3;
const nay = (v) => { v = clamp(v); return 1 + 2.7 * (v - 1) ** 3 + 1.7 * (v - 1) ** 2; };
const mix = (a, b, t) => a + (b - a) * t;
const muc = (n) => (n <= 3 ? 0 : n === 4 ? 1 : n === 5 ? 2 : n <= 7 ? 3 : 4);
const SAO = ['....#....', '...###...', '...###...', '#########', '.#######.', '..#####..', '..#####..', '.###.###.', '.##...##.'];
const R = Math.random;
const LON = [{ x: -9, y: 2, goc: -0.42 }, { x: 5, y: -6, goc: 0.3 }, { x: -2, y: -1, goc: -0.06 }];

export const still = () => get('motion') !== 'bat' || matchMedia('(prefers-reduced-motion:reduce)').matches;

// thu: 3 mảnh đã quay xong (đã ghi sổ); tiep(): quay thêm, trả 3 mảnh mới hoặc null; xong(): đóng màn
export function moThu(thu, { tiep, conXu, xong, nhanTiep = '', quy = false }) {
  const cham = still();
  const box = document.createElement('div');
  box.className = 'mothu';
  box.setAttribute('role', 'dialog');
  box.setAttribute('aria-label', 'Mở thư');
  box.innerHTML = `<canvas tabindex="0" aria-label="Chọn 3 phong bì, rồi bấm nhiều lần để mở"></canvas>
    <div class="mothu-tren"><button type="button" data-act="qua" aria-label="Bỏ qua" title="Bỏ qua">⏭</button></div>
    <div class="mothu-duoi" hidden><button type="button" data-act="tiep">↻ Quay tiếp${nhanTiep ? ` · ${nhanTiep}` : ''}</button><button type="button" data-act="xong">✓ Xong</button></div>`;
  document.body.append(box);
  const san = box.querySelector('canvas');
  const g = san.getContext('2d');
  // cảnh vẽ khổ nhỏ rồi phóng to (kiểu ô vuông) nên chữ bị nhòe: chữ vẽ riêng một lớp đúng độ nét của màn
  const lopChu = document.createElement('canvas');
  lopChu.className = 'mothu-chu';
  lopChu.setAttribute('aria-hidden', 'true');
  san.after(lopChu);
  const gc = lopChu.getContext('2d');
  const duoi = box.querySelector('.mothu-duoi');
  const nutQua = box.querySelector('[data-act="qua"]');
  const nutTiep = box.querySelector('[data-act="tiep"]');
  const o = (c, x, y, w = 1, h = 1) => { g.fillStyle = c; g.fillRect(x | 0, y | 0, w, h); };

  let W = 200;
  let H = 340;
  let ban;
  let canhs = []; // cảnh nền dựng khi cần, mỗi châu một lần
  // thẻ rơi từ mọi châu nên cảnh nền theo châu của từng thẻ
  const chauSo = () => Math.max(0, CHAU.findIndex((c) => c.id === thu[vt].chau));
  const lopCanh = document.createElement('canvas');
  const cg = lopCanh.getContext('2d');
  let vt = 0;
  let pha = 'chon';
  let chon = []; // số thứ tự các phong bì đã bốc
  let luc = []; // lúc bốc từng cái, để viền vàng tỏa ra
  let xep = []; // mỗi phong bì nằm lệch một chút
  let pop = true;
  let t0 = 0;
  let now = 0;
  let n = 0;
  let hat = [];
  let tuMo = 0; // số giây từ lúc thư mở
  let rung = 0;
  let nhun = 9;
  let chop = 0;
  let dap = false;
  let dapXuong = 0; // số thư đã đáp xuống chồng
  let chay = true;
  let daVut = 0; // số thư đã bay ra
  let daXoe = false;
  let loeLan = 0;

  const dat = (p) => {
    pha = p; t0 = now;
    if (p === 'het') am.tieng('tong', Math.min(5, Math.max(...thu.map((q) => q.sao))));
  };
  // bày lại 9 phong bì; mảnh đã quay sẵn, bốc phong bì nào cũng công bằng
  const bayThu = () => { chon = []; xep = Array.from({ length: 9 }, () => ({ dx: R() * 8 - 4, dy: R() * 8 - 4, goc: R() * 0.3 - 0.15 })); dapXuong = 0; daVut = 0; daXoe = false; loeLan = 0; dat(cham ? 'chon' : 'bay'); };
  const viTri = (i) => ({ x: W / 2 + (i % 3 - 1) * 62 + xep[i].dx, y: H * 0.48 + ((i / 3 | 0) - 1) * 58 + xep[i].dy });
  function boc(i) {
    if (pha !== 'chon' || chon.length >= 3) return;
    const da = chon.indexOf(i);
    if (da >= 0) chon.splice(da, 1); else { chon.push(i); luc[i] = now; }
    am.tieng(da >= 0 ? 'bo' : 'chon', chon.length);
    navigator.vibrate?.(10);
    if (da < 0) { const q = viTri(i); no(q.x, q.y, 10, quy ? '#9fdcff' : '#ffd23c', 0.4); }
    if (chon.length === 3) dat('gom');
  }
  // 9 thư bay từ ngoài màn vào, chồng lên nhau ở giữa rồi tách ra 9 chỗ
  const dapLuc = (i) => i * 0.08 + 0.4;
  const DU = dapLuc(8); // lúc chồng đủ 9 thư
  const TACH = DU + 0.35;
  function veBay(t) {
    const cx = W / 2;
    const cy = H * 0.48;
    while (daVut < 9 && t >= daVut * 0.08) { daVut++; am.tieng('vut'); }
    if (!daXoe && t >= TACH) { daXoe = true; am.tieng('xoe'); }
    while (dapXuong < 9 && t >= dapLuc(dapXuong)) {
      am.tieng('dap', dapXuong);
      dapXuong++;
      navigator.vibrate?.(8);
      no(cx, cy, 6, '#f1dcae', 0.3);
      if (dapXuong === 9) { am.tieng('chong'); rung = 0.3; chop = 0.35; no(cx, cy, 40, quy ? '#9fdcff' : '#ffd23c', 0.8); }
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
        phongBi(mix(giua.x, q.x, d), mix(giua.y, q.y + Math.sin(now * 2 + i) * 1.2, d), mix(1.3, 1, ease(tach)), mix(giua.goc, xep[i].goc, d), 0);
        continue;
      }
      // mỗi thư một hướng, nhảy cóc quanh vòng cho các phía đan nhau
      const huong = (i * 4 % 9) / 9 * Math.PI * 2 - 1.2;
      const xa = Math.max(W, H) * 0.75;
      const d = ease(v);
      const sang = i === 8 && t > DU ? 1 : 0;
      if (quy) {
        // thư quý trồi lên từ vòng sáng dưới sàn, xoáy một vòng rồi về chồng
        const xoay = i * 0.7 + d * Math.PI * 2;
        const vongRa = Math.sin(d * Math.PI);
        phongBi(mix(cx, giua.x, d) + Math.cos(xoay) * vongRa * 70, mix(H - 30, giua.y, d) + Math.sin(xoay) * vongRa * 30, mix(0.2, 1.3, d) * (1 + nhunChong * 0.1), giua.goc + (1 - d) * 3, 0, 0, 1, sang, t - DU);
        continue;
      }
      phongBi(mix(cx + Math.cos(huong) * xa, giua.x, d), mix(cy + Math.sin(huong) * xa, giua.y, d), mix(1.7, 1.3, d) * (1 + nhunChong * 0.1), giua.goc + (1 - d) * (i % 2 ? 4 : -4), 0, 0, 1, sang, t - DU);
    }
    if (t >= TACH + 0.45) dat('chon');
  }
  // vòng tròn phép thuật dưới thư lâu lâu lóe sáng nhẹ (cùng tâm, cùng cỡ với hoa văn trong trangTri)
  function loeVong(t) {
    const q = ((t + 2.8) % 4) / 1.4; // 4 giây một lần, mỗi lần 1,4 giây
    if (cham || q >= 1) return;
    const lan = Math.floor((t + 2.8) / 4);
    if (lan !== loeLan) { loeLan = lan; am.tieng('lapLanh'); }
    const dam = Math.sin(q * Math.PI);
    const cx = Math.round(W / 2);
    const cy = Math.round(H * 0.48);
    const r2 = Math.min(Math.min(cx - 3, 108) - 16, 92);
    g.save(); g.globalCompositeOperation = 'lighter';
    const s = g.createRadialGradient(cx, cy, r2 * 0.3, cx, cy, r2 + 14);
    s.addColorStop(0, '#ffb84000'); s.addColorStop(0.8, '#ffb84038'); s.addColorStop(1, '#ffb84000');
    g.globalAlpha = dam; g.fillStyle = s; g.fillRect(cx - r2 - 14, cy - r2 - 14, (r2 + 14) * 2, (r2 + 14) * 2);
    g.globalAlpha = dam * 0.55;
    for (const [r, buoc, to] of [[r2, 1, 1], [r2 - 5, 4, 2], [r2 - 11, 1, 1], [r2 * 0.45, 3, 1]]) for (let a = 0; a < 6.283; a += buoc / r) o('#ffd86b', Math.round(cx + Math.cos(a) * r), Math.round(cy + Math.sin(a) * r), to, to);
    // ngôi sao tám cánh ở giữa
    g.globalAlpha = dam * 0.4;
    for (let k = 0; k < 8; k++) {
      const a = k * Math.PI / 4;
      const dai = k % 2 ? r2 * 0.55 : r2 + 9;
      for (let r = 10; r < dai; r++) { const rong = Math.round((1 - r / dai) * 6); for (let j = -rong; j <= rong; j++) o(j < 0 ? '#ffd86b' : '#c8862a', Math.round(cx + Math.cos(a) * r - Math.sin(a) * j), Math.round(cy + Math.sin(a) * r + Math.cos(a) * j)); }
    }
    g.restore();
  }
  // 9 phong bì trên bàn; khi đủ 3 thì gom lại: cái đầu ra giữa, hai cái sau về góc chờ
  function veChon(t) {
    const gom = pha === 'gom' ? (cham ? 1 : ease((t - 0.3) / 0.45)) : 0;
    if (pha === 'chon' && !quy) loeVong(t); // đền pha lê không có hoa văn khăn bàn
    for (const i of [...Array(9).keys()].sort((a, b) => chon.includes(a) - chon.includes(b))) {
      const q = viTri(i);
      const thuTu = chon.indexOf(i);
      if (thuTu < 0) {
        if (pha === 'gom') { g.globalAlpha = clamp(1 - t / 0.3); }
        phongBi(q.x, q.y + (cham ? 0 : Math.sin(now * 2 + i) * 1.2), 1, xep[i].goc, 0);
        g.globalAlpha = 1;
        continue;
      }
      const dich = thuTu === 0 ? { x: W / 2, y: H * 0.48, k: 2.1, goc: 0 } : { x: 19 + (thuTu - 1) * 4, y: H - 34 - (thuTu - 1) * 7, k: 0.7, goc: -0.14 };
      const x = mix(q.x, dich.x, gom);
      const y = mix(q.y - 5, dich.y, gom);
      const tu = now - luc[i];
      const to = cham ? 1.22 : mix(1, 1.22, nay(tu / 0.3));
      phongBi(x, y, mix(to, dich.k, gom), mix(xep[i].goc, dich.goc, gom), 0, 0, 1, 1 - gom, pha === 'gom' && thuTu < 2 ? 9 : tu);
    }
    if (pha === 'gom' && t > (cham ? 0.05 : 0.8)) { pop = false; dat('cho'); }
  }
  const nut = () => {
    duoi.hidden = pha !== 'het';
    nutQua.hidden = pha === 'het';
    if (pha === 'het') conXu().then((du) => { nutTiep.disabled = !du; });
  };

  function veBan() {
    ban = document.createElement('canvas');
    ban.width = W;
    ban.height = H;
    const b = ban.getContext('2d');
    if (quy) { veDen(b, W, H); return; } // thư quý mở trong đền pha lê
    for (let x = 0, i = 0; x < W; x += 26, i++) {
      b.fillStyle = ['#4a2a17', '#53301b', '#432514'][i % 3]; b.fillRect(x, 0, 26, H);
      b.fillStyle = '#2a160b'; b.fillRect(x, 0, 1, H);
      for (let k = 0; k < H / 7; k++) { b.fillStyle = R() > 0.5 ? '#5f3a22' : '#3a2010'; b.fillRect(x + 2 + R() * 22 | 0, R() * H | 0, 1, 3 + R() * 12 | 0); }
    }
    const s = b.createRadialGradient(W / 2, H * 0.35, 10, W / 2, H * 0.45, Math.max(W, H) * 0.7);
    s.addColorStop(0, '#ffd28a3a'); s.addColorStop(0.45, '#0000'); s.addColorStop(1, '#000d');
    b.fillStyle = s; b.fillRect(0, 0, W, H);
    trangTri(b);
  }
  // nến đặt ở hai góc trên, lửa vẽ riêng mỗi khung cho lung linh
  const NEN = () => [{ x: 17, y: 52 }, { x: W - 17, y: 52 }];
  function trangTri(b) {
    const v = (c, x, y, w = 1, h = 1) => { b.fillStyle = c; b.fillRect(Math.round(x), Math.round(y), w, h); };
    const tron = (c, x, y, r, ry = r) => { for (let j = -ry; j <= ry; j++) { const w = Math.round(r * Math.sqrt(1 - (j / (ry + 0.5)) ** 2)); v(c, x - w, y + j, w * 2 + 1, 1); } };
    const thoi = (c, x, y, r) => { for (let j = -r; j <= r; j++) v(c, x - (r - Math.abs(j)), y + j, (r - Math.abs(j)) * 2 + 1, 1); };
    const cx = Math.round(W / 2);
    const cy = Math.round(H * 0.48);
    const nua = Math.min(cx - 3, 108);
    // khăn trải bàn đỏ viền vàng, tua rua hai đầu
    v('#0006', cx - nua + 4, 0, nua * 2, H);
    v('#5a1620', cx - nua, 0, nua * 2, H);
    for (let y = 0; y < H; y += 2) v('#641b26', cx - nua, y, nua * 2, 1);
    for (let y = 8; y < H; y += 16) for (let x = cx - nua + 14, i = 0; x < cx + nua - 8; x += 16, i++) thoi('#7a2630', x + (y % 32 === 8 ? 0 : 8), y, 2);
    for (const d of [-1, 1]) {
      const x = cx + d * (nua - 5);
      v('#c8953a', x - 2, 0, 5, H); v('#8a5f22', x, 0, 1, H);
      for (let y = 6; y < H; y += 12) { thoi('#f2cd6e', x, y, 3); v('#5a1620', x, y); }
    }
    // hoa văn tròn kiểu la bàn nằm dưới các phong bì
    const R2 = Math.min(nua - 16, 92);
    const vongCham = (r, buoc, c, to = 1) => { for (let a = 0; a < 6.283; a += buoc / r) v(c, cx + Math.cos(a) * r, cy + Math.sin(a) * r, to, to); };
    vongCham(R2, 1, '#c8953a99'); vongCham(R2 - 5, 4, '#f2cd6e88', 2); vongCham(R2 - 11, 1, '#c8953a66'); vongCham(R2 * 0.45, 3, '#c8953a66');
    for (let k = 0; k < 8; k++) {
      const a = k * Math.PI / 4;
      const dai = k % 2 ? R2 * 0.55 : R2 + 9;
      for (let r = 10; r < dai; r++) { const rong = Math.round((1 - r / dai) * 6); for (let j = -rong; j <= rong; j++) v(j < 0 ? '#c8953a55' : '#8a5f2255', cx + Math.cos(a) * r - Math.sin(a) * j, cy + Math.sin(a) * r + Math.cos(a) * j); }
    }
    // đế và thân nến
    for (const { x, y } of NEN()) {
      tron('#0007', x + 3, y + 22, 13, 4); tron('#8a5f22', x, y + 19, 12, 4); tron('#e0b252', x, y + 17, 11, 3); tron('#8a5f22', x, y + 16, 6, 2);
      v('#d8c9a8', x - 4, y - 4, 9, 20); v('#f6ecd2', x - 4, y - 4, 4, 20); v('#fffaf0', x - 4, y - 4, 9, 2);
      v('#f6ecd2', x - 4, y - 2, 2, 7); v('#d8c9a8', x + 3, y - 2, 2, 11); v('#2a160b', x, y - 7, 1, 4);
    }
    // lọ mực và bút lông (bên trái), cuộn thư buộc nơ (bên phải)
    const gx = 17;
    const gy = Math.round(H * 0.3);
    if (cx - nua > 30) {
      const mx = Math.round((cx - nua) / 2);
      tron('#0007', mx + 4, cy + 18, 15, 5);
      tron('#1c2446', mx, cy + 6, 13, 11); tron('#2e3a6e', mx - 2, cy + 4, 9, 7); v('#8fa4e8', mx - 8, cy, 3, 6); v('#1c2446', mx - 6, cy - 10, 13, 6); v('#c8953a', mx - 7, cy - 11, 15, 2);
      for (let i = 0; i < 44; i++) { const x = mx + 2 + i * 0.55; const y = cy - 12 - i; v('#e8dcc0', x, y, 2, 2); const w = Math.round(Math.sin((i / 44) * Math.PI) * 8); if (i > 8) { v('#fff6e0', x - w, y + 2, w, 1); v('#d8c9a8', x + 2, y - 1, w, 1); } }
      const rx = W - mx;
      tron('#0007', rx + 4, cy + 34, 15, 5);
      v('#e6cc98', rx - 9, cy - 30, 18, 60); v('#f6e6bc', rx - 9, cy - 30, 6, 60); v('#c4a46c', rx + 5, cy - 30, 4, 60);
      for (const y of [cy - 33, cy + 30]) { v('#8a5f22', rx - 12, y, 24, 5); v('#e0b252', rx - 12, y, 24, 2); }
      v('#b8283a', rx - 10, cy - 4, 20, 8); v('#e05a62', rx - 10, cy - 4, 20, 2); tron('#8e1f24', rx, cy, 6); tron('#c0343a', rx - 1, cy - 1, 4); v('#b8283a', rx - 6, cy + 4, 4, 14); v('#b8283a', rx + 2, cy + 4, 4, 11);
    }
    // đồng xu, con dấu sáp rơi, cánh hoa và lá rải quanh
    const rai = (i, m) => (((Math.sin(i * 91.7 + 2.3) * 43758.5453) % 1 + 1) % 1) * m;
    for (const [x, y] of [[cx - 62, 30], [cx - 52, 36], [cx + 58, H - 66], [cx + 48, H - 57], [cx + 66, H - 54]]) { tron('#0007', x + 2, y + 2, 6, 4); tron('#b07c1c', x, y, 6, 4); tron('#f2c14e', x, y - 1, 5, 3); v('#fff0b0', x - 3, y - 2, 3, 1); v('#b07c1c', x, y - 2, 1, 3); }
    tron('#0007', cx - 48, H - 56, 10, 8); tron('#8e1f24', cx - 50, H - 58, 10, 8); tron('#c0343a', cx - 50, H - 59, 7, 5); thoi('#e86a62', cx - 50, H - 59, 3);
    for (let i = 0; i < 26; i++) {
      const tren = i % 2;
      const x = rai(i, W);
      const y = tren ? 8 + rai(i + 40, H * 0.17) : H - 8 - rai(i + 40, H * 0.2);
      const la = i % 5 === 0;
      v('#0005', x + 1, y + 2, 4, 2); v(la ? '#4f8a52' : '#e88aa8', x, y, 4, 2); v(la ? '#7cb86a' : '#ffc4d6', x + 1, y - 1, 2, 2);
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
  function co() {
    const k = Math.max(0.5, Math.min(innerWidth / 200, innerHeight / 340));
    W = san.width = lopCanh.width = Math.ceil(innerWidth / k);
    H = san.height = lopCanh.height = Math.ceil(innerHeight / k);
    const net = Math.min(2, devicePixelRatio || 1);
    lopChu.width = Math.round(innerWidth * net); lopChu.height = Math.round(innerHeight * net);
    veBan();
    canhs = [];
  }
  function no(x, y, so, mau, manh = 1) {
    if (cham) return;
    for (let i = 0; i < so; i++) {
      const a = R() * 6.28;
      const v = (30 + R() * 130) * manh;
      hat.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 25, s: 1 + R() * 2.4, song: 0.5 + R() * 0.9, mau: R() > 0.35 ? mau : '#fff' });
    }
  }

  // viền vàng quanh thư, cách mép 'ra' ô
  function vienVang(ra, day, dam) {
    g.globalAlpha = dam;
    const x = -23 - ra, y = -16 - ra, w = 46 + ra * 2, h = 32 + ra * 2;
    o('#ffd23c', x + 1, y - day, w - 2, day); o('#ffd23c', x + 1, y + h, w - 2, day);
    o('#ffd23c', x - day, y + 1, day, h - 2); o('#ffd23c', x + w, y + 1, day, h - 2);
    o('#ffd23c', x, y, 1, 1); o('#ffd23c', x + w - 1, y, 1, 1); o('#ffd23c', x, y + h - 1, 1, 1); o('#ffd23c', x + w - 1, y + h - 1, 1, 1);
    g.globalAlpha = 1;
  }
  // thư quý được chọn: viền băng xanh tím, đốm sáng chạy quanh
  function vienQuy(dam, tu) {
    const tho = cham ? 0.8 : 0.75 + 0.25 * Math.sin(now * 5);
    const khung = (ra, day, mau, a) => {
      g.globalAlpha = a;
      const x = -23 - ra, y = -16 - ra, w = 46 + ra * 2, h = 32 + ra * 2;
      o(mau, x, y - day, w, day); o(mau, x, y + h, w, day); o(mau, x - day, y, day, h); o(mau, x + w, y, day, h);
    };
    khung(3, 3, '#8a5cff', dam * tho * 0.3); khung(1, 2, '#63c8ff', dam * tho * 0.75); khung(0, 1, '#eafcff', dam);
    if (!cham) {
      // ba đốm sáng chạy quanh viền, có đuôi
      const vi = (s) => { let d = ((s % 1) + 1) % 1 * 164; if (d < 50) return [-25 + d, -18]; d -= 50; if (d < 36) return [25, -18 + d]; d -= 36; if (d < 50) return [25 - d, 18]; return [-25, 18 - (d - 50)]; };
      for (let i = 0; i < 3; i++) for (let j = 0; j < 6; j++) { const [x, y] = vi(now * 0.45 + i / 3 - j * 0.018); g.globalAlpha = dam * (1 - j / 6); o(j ? '#d58aff' : '#fff', x - 1, y - 1, j ? 2 : 3, j ? 2 : 3); }
      // lúc vừa chọn: hai vòng hình thoi bung ra rồi tan
      g.lineWidth = 2;
      for (const tre of [0, 0.16]) {
        const q = (tu - tre) / 0.6;
        if (q <= 0 || q >= 1) continue;
        const r = 24 + ease(q) * 26;
        g.globalAlpha = (1 - q) * dam; g.strokeStyle = tre ? '#d58aff' : '#9fdcff';
        g.beginPath(); g.moveTo(0, -r); g.lineTo(r * 1.3, 0); g.lineTo(0, r); g.lineTo(-r * 1.3, 0); g.closePath(); g.stroke();
      }
    }
    g.globalAlpha = 1;
  }
  function phongBi(x, y, k, goc, mo, lan = 0, mep = 1, sang = 0, tu = 9) {
    g.save(); g.translate(x, y); g.rotate(goc); g.scale(k, k * mep);
    if (sang > 0 && quy) vienQuy(sang, tu);
    else if (sang > 0) {
      const tho = cham ? 0.8 : 0.75 + 0.25 * Math.sin(now * 4);
      vienVang(3, 3, sang * tho * 0.22); vienVang(1, 2, sang * tho * 0.5); vienVang(0, 1, sang);
      // lúc vừa chọn: hai vòng viền tỏa ra rồi tan
      if (!cham) for (const tre of [0, 0.18]) { const q = (tu - tre) / 0.55; if (q > 0 && q < 1) vienVang(ease(q) * 16, 2, (1 - q) * sang); }
    }
    o('#0006', -20, -12, 46, 32);
    // thư quý: giấy xanh đêm viền bạc, niêm kim cương
    const m = quy
      ? { vien: '#e6f4ff', than: '#2c3a86', toi: '#1a2255', duoi: '#24306e', ben: '#1d2860', nap: '#3d51ad', napMo: '#34449a', ke: '#f2cd6e' }
      : { vien: '#7a5a34', than: '#f1dcae', toi: '#b99a6a', duoi: '#e6cc98', ben: '#dcc08a', nap: '#fae8c0', napMo: '#d8bb84', ke: '#8d6b40' };
    o(m.vien, -23, -16, 46, 32);
    o(mo > 0.5 ? m.toi : m.than, -22, -15, 44, 30);
    const tam = (c, a, b, d) => { g.fillStyle = c; g.beginPath(); g.moveTo(...a); g.lineTo(...b); g.lineTo(...d); g.fill(); };
    tam(m.duoi, [-22, 15], [0, -1], [22, 15]); tam(m.ben, [-22, -15], [0, 3], [-22, 15]); tam(m.ben, [22, -15], [0, 3], [22, 15]);
    const dinh = mix(4, -34, mo);
    tam(mo > 0.5 ? m.napMo : m.nap, [-22, -15], [0, dinh], [22, -15]);
    g.strokeStyle = m.ke; g.lineWidth = 1; g.beginPath(); g.moveTo(-22, -15); g.lineTo(0, dinh); g.lineTo(22, -15); g.stroke();
    if (mo < 0.2) {
      if (quy) for (const [c, r, dx] of [['#f2cd6e', 8, 0], ['#63c8ff', 6, 0], ['#cdf3ff', 3, -1]]) for (let j = -r; j <= r; j++) o(c, dx - (r - Math.abs(j)), 2 + j, (r - Math.abs(j)) * 2 + 1, 1);
      else { o('#8e1f24', -5, -2, 10, 10); o('#c0343a', -4, -3, 8, 12); o('#c0343a', -6, -1, 12, 8); o('#e86a62', -3, -1, 3, 3); }
      // sáp nứt dần, ánh sáng lọt qua vết nứt theo mức hiếm
      const NUT = [[[0, 2], [2, 0], [3, -2]], [[0, 2], [-2, 4], [-5, 4]], [[0, 2], [2, 5], [2, 8]], [[0, 2], [-2, 0], [-4, -4], [-8, -6]], [[2, 0], [6, 1], [10, -1]], [[2, 5], [6, 8], [11, 9]], [[-5, 4], [-9, 7], [-14, 8]], [[3, -2], [6, -7], [12, -9]], [[-2, 0], [-1, -6], [0, -11]]];
      const mau = MAU[muc(lan)];
      for (let i = 0; i < lan && i < NUT.length; i++) {
        const d = NUT[i];
        for (let k2 = 1; k2 < d.length; k2++) for (let j = 0; j <= 6; j++) {
          const px = mix(d[k2 - 1][0], d[k2][0], j / 6);
          const py = mix(d[k2 - 1][1], d[k2][1], j / 6);
          if (muc(lan)) { g.globalAlpha = 0.35; o(mau, px - 1, py - 1, 3, 3); g.globalAlpha = 1; }
          o(muc(lan) ? '#fff' : quy ? '#0a1030' : '#4a0e12', px, py, 1, 1);
        }
      }
    }
    g.restore();
  }
  function tiaSang(x, y, so, mau, manh, quay) {
    g.save(); g.translate(x, y); g.rotate(quay); g.globalCompositeOperation = 'lighter';
    const dai = Math.max(W, H);
    for (let i = 0; i < so; i++) { g.rotate(Math.PI * 2 / so); g.globalAlpha = manh * (i % 2 ? 0.08 : 0.15); g.fillStyle = mau; g.beginPath(); g.moveTo(0, 0); g.lineTo(dai, -dai * 0.055); g.lineTo(dai, dai * 0.055); g.fill(); }
    const s = g.createRadialGradient(0, 0, 0, 0, 0, 84);
    s.addColorStop(0, mau); s.addColorStop(1, '#0000');
    g.globalAlpha = manh * 0.6; g.fillStyle = s; g.fillRect(-84, -84, 168, 168);
    g.restore();
  }
  function vong(x, y, r, mau, quay) {
    g.globalAlpha = 0.9;
    const so = Math.round(r * 1.1);
    for (let i = 0; i < so; i++) { const a = quay + i * Math.PI * 2 / so; if (i % 6 < 4) o(mau, x + Math.cos(a) * r, y + Math.sin(a) * r, 2, 2); }
    g.globalAlpha = 1;
  }
  // tên rộng hơn cột thì chia hai dòng ở chỗ hai dòng cân nhau nhất
  function haiDong(t, rong, cao) {
    gc.font = `800 ${cao}px system-ui, 'Segoe UI', sans-serif`;
    const tu = t.split(' ');
    if (tu.length < 2 || gc.measureText(t).width <= rong) return [t];
    const cach = tu.slice(1).map((_, i) => [tu.slice(0, i + 1).join(' '), tu.slice(i + 1).join(' ')]);
    const dai = (c) => Math.max(...c.map((d) => gc.measureText(d).width));
    return cach.reduce((a, b) => (dai(b) < dai(a) ? b : a));
  }
  function chu(t, x, y, mau, cao = 11) {
    gc.setTransform(lopChu.width / W, 0, 0, lopChu.height / H, 0, 0);
    const m = g.getTransform(); // theo đúng phép dời, rung đang áp cho cảnh
    gc.transform(m.a, m.b, m.c, m.d, m.e, m.f);
    gc.globalAlpha = g.globalAlpha;
    gc.font = `800 ${cao}px system-ui, 'Segoe UI', sans-serif`; gc.textAlign = 'center';
    const rong = gc.measureText(t).width; // tên dài quá thì thu chữ cho vừa màn hẹp
    if (rong > W - 8) gc.font = `800 ${cao * (W - 8) / rong}px system-ui, 'Segoe UI', sans-serif`;
    gc.lineJoin = 'round'; gc.lineWidth = 2.5; gc.strokeStyle = '#000d'; gc.strokeText(t, x, y);
    gc.fillStyle = mau; gc.fillText(t, x, y);
  }
  // n ngôi sao vẽ từng ô cho sắc nét, viền đen; (x, y) là giữa hàng sao, cỡ = số ô màn cho một điểm
  // lâu lâu từng sao lật một vòng như đồng xu
  function veSao(n, x, y, mau, co = 1) {
    const trai = Math.round(x - (n * 10 - 1) * co / 2);
    const tren = Math.round(y - 4.5 * co);
    const tu = now - t0 - 1.1; // hiện ra hơn một giây mới lật, rồi 4 giây một lần
    for (let k = 0; k < n; k++) {
      const v = cham || tu < 0 ? 0 : clamp(((tu % 4) - k * 0.14) / 0.5);
      const h = Math.cos(v * Math.PI * 2);
      const hep = Math.max(0.12, Math.abs(h));
      const giua = trai + (k * 10 + 4.5) * co;
      const hinh = (c, dx, dy) => SAO.forEach((hang, j) => { for (let i = 0; i < 9; i++) if (hang[i] === '#') o(c, Math.round(giua + (i - 4.5) * co * hep) + dx, tren + j * co + dy, Math.max(1, Math.ceil(co * hep)), co); });
      for (const [a, b] of [[-1, 0], [1, 0], [0, -1], [0, 1], [1, 1], [-1, 1], [1, -1], [-1, -1]]) hinh('#140a06', a, b);
      hinh(n === 6 ? `hsl(${(k * 60 + now * 120) % 360} 95% 65%)` : mau, 0, 0); // thẻ 6 sao: sao đa sắc
      // mặt sau tối hơn, lúc vừa quay lại thì lóe sáng
      if (h < 0) hinh('#0000004d', 0, 0); else if (v > 0 && v < 1 && h > 0.7) hinh('#ffffff66', 0, 0);
    }
  }
  // thẻ tự sống: vệt sáng quét chéo và đốm sáng nhấp nháy
  function theSong(lech) {
    const q = ((now + lech * 0.01) % 5) / 0.8; // 5 giây quét một lần
    g.save(); g.beginPath(); g.rect(0, 0, 64, 96); g.clip(); g.globalCompositeOperation = 'lighter';
    if (q < 1) {
      const s = -30 + q * 130;
      for (const [d, r, mau] of [[0, 14, '#ffffff55'], [18, 4, '#ffffff33']]) { g.fillStyle = mau; g.beginPath(); g.moveTo(s + d, 0); g.lineTo(s + d + r, 0); g.lineTo(s + d + r - 30, 96); g.lineTo(s + d - 30, 96); g.fill(); }
    }
    [[10, 14], [52, 22], [16, 52], [55, 60], [40, 10], [28, 78]].forEach(([a, b], i) => {
      const v = Math.sin(now * 3 + i * 1.9);
      if (v < 0.55) return;
      const r = v > 0.85 ? 3 : 2;
      g.fillStyle = '#fff6c8'; g.fillRect(a - r, b, r * 2 + 1, 1); g.fillRect(a, b - r, 1, r * 2 + 1);
    });
    g.restore();
  }
  const tuNghieng = (lech) => (cham ? [0, 0] : [Math.sin(now * 0.7 + lech) * 0.8, Math.sin(now * 0.5 + lech + 1) * 0.5]);
  const bayLen = (lech) => (cham ? 0 : Math.sin(now * 0.9 + lech) * 3);
  // vẽ thẻ theo mảnh: mảnh đã có hiện màu, mảnh thiếu chỉ là bóng tối
  function theManh(c, coManh, x, y, k, moi = -1, bay = 1, xien = [0, 0]) {
    const [cot, hang] = LUOI[c.can];
    const w = 64 / cot;
    const h = 96 / hang;
    g.save(); g.translate(x, y); g.transform(1 - Math.abs(xien[0]) * 0.12, xien[0] * 0.07, 0, 1 - Math.abs(xien[1]) * 0.06, 0, 0); g.scale(k, k); g.translate(-32, -48);
    o('#000a', 3, 4, 64, 96);
    if (c.song) { // thẻ 6 sao: tranh cử động, nét mịn hơn nên thu vào khung 64x96
      c.song(cham ? 1 : now);
      g.imageSmoothingEnabled = true; g.drawImage(c.cv, 0, 0, 64, 96); g.imageSmoothingEnabled = false;
    } else g.drawImage(c.cv, 0, 0);
    for (let i = 0; i < c.can; i++) {
      const px = (i % cot) * w;
      const py = (i / cot | 0) * h;
      if (i >= coManh || (i === moi && bay < 1)) { g.fillStyle = '#100a18ee'; g.fillRect(px, py, w, h); }
      if (coManh < c.can) { g.strokeStyle = '#f3d9a466'; g.lineWidth = 0.5; g.strokeRect(px, py, w, h); }
    }
    if (moi >= 0) {
      const px = (moi % cot) * w;
      const py = (moi / cot | 0) * h;
      const v = ease(bay);
      if (bay < 1) {
        const dx = (32 - px - w / 2) * (1 - v);
        const dy = (150 - py) * (1 - v);
        const p = 1 + (1 - v) * 0.7;
        g.save(); g.translate(px + w / 2 + dx, py + h / 2 + dy); g.rotate((1 - v) * 1.4); g.scale(p, p);
        g.drawImage(c.cv, px, py, w, h, -w / 2, -h / 2, w, h); g.strokeStyle = '#fff'; g.lineWidth = 1; g.strokeRect(-w / 2, -h / 2, w, h); g.restore();
      } else if (coManh < c.can) { g.strokeStyle = MAU[c.sao - 1]; g.lineWidth = 1.5; g.globalAlpha = 0.6 + 0.4 * Math.sin(now * 6); g.strokeRect(px + 0.5, py + 0.5, w - 1, h - 1); g.globalAlpha = 1; }
    }
    if (!cham && bay >= 1 && !c.song) theSong(x);
    g.restore();
  }

  // thẻ 6 sao: ấn đủ như thẻ 5 sao thì thư chưa mở mà hoá thành thư pha lê đa sắc, ấn thêm 3 lần mới vỡ
  let daGhep = false;
  let lanPL = 0;
  let goGhep = null;
  function hoaPhaLe() {
    lanPL = 0; hat = []; rung = 0.35; chop = 0.8;
    dat('phale');
    am.im();
    am.tieng('chong');
    no(W / 2, H * 0.48, 90, '#cdf3ff', 1.1);
    navigator.vibrate?.([40, 60, 40]);
  }
  function anPhaLe() {
    if (now - t0 < 0.3 || lanPL >= 3) return;
    lanPL++; nhun = 0; rung = 0.25 + lanPL * 0.2; chop = 0.2 + lanPL * 0.15;
    am.tieng('nut', { muc: 4, lan: 6 + lanPL });
    navigator.vibrate?.(30 * lanPL);
    for (let i = 0; i < 5; i++) no(W / 2 + R() * 30 - 15, H * 0.48 + R() * 20 - 10, 6 + lanPL * 6, `hsl(${R() * 360} 95% 70%)`, 0.6 + lanPL * 0.3);
    if (lanPL === 3) dat('vo');
  }
  function ghep() {
    daGhep = true;
    hat = []; rung = 0; chop = cham ? 0 : 1;
    dat('ghep');
    am.tieng('bung', 5);
    nutQua.hidden = true;
    goGhep = gheThe(box, thu[vt].kyQuan, thu[vt], am, cham, () => { goGhep = null; hat = []; chop = 0; dat('het'); nut(); san.focus(); });
  }
  // thư pha lê: thân trong suốt đổi màu, mặt cắt lấp lánh, sáu sao quay quanh, nứt dần theo số lần ấn
  function thuPhaLe(x, y, k, goc) {
    const mau = (d, s = 70, a = 1) => `hsla(${(now * 90 + d) % 360},95%,${s}%,${a})`;
    const tho = 0.5 + 0.5 * Math.sin(now * 4);
    g.save(); g.translate(x, y); g.rotate(goc); g.scale(k, k);
    g.globalCompositeOperation = 'lighter';
    for (let i = 4; i >= 1; i--) { g.fillStyle = mau(i * 40, 60, 0.07 + tho * 0.03 + lanPL * 0.015); g.fillRect(-22 - i * 4, -15 - i * 4, 44 + i * 8, 30 + i * 8); }
    g.globalCompositeOperation = 'source-over';
    const tam = (c, ...ds) => { g.fillStyle = c; g.beginPath(); ds.forEach(([a, b], i) => (i ? g.lineTo(a, b) : g.moveTo(a, b))); g.fill(); };
    o('#ffffff', -23, -16, 46, 32);
    tam(mau(0, 62), [-22, -15], [22, -15], [0, 3]);
    tam(mau(90, 68), [-22, -15], [0, 3], [-22, 15]);
    tam(mau(180, 68), [22, -15], [0, 3], [22, 15]);
    tam(mau(270, 74), [-22, 15], [0, -1], [22, 15]);
    tam('#ffffff55', [-22, -15], [-6, -15], [-22, 2]); tam('#ffffff38', [-14, 15], [6, -1], [12, 3], [-4, 15]);
    g.strokeStyle = '#ffffff'; g.lineWidth = 0.8;
    g.beginPath(); g.moveTo(-22, -15); g.lineTo(0, 4); g.lineTo(22, -15); g.moveTo(-22, 15); g.lineTo(0, -1); g.lineTo(22, 15); g.stroke();
    // niêm kim cương
    for (const [c, r] of [['#ffffff', 8], [mau(200, 75), 6], ['#ffffff', 2]]) tam(c, [0, 2 - r], [r, 2], [0, 2 + r], [-r, 2]);
    // vết nứt: mỗi lần ấn thêm ba đường sáng toả ra từ giữa
    const NUT = [[[-5, -2], [-12, 0], [-23, -6]], [[4, 5], [9, 11], [15, 16]], [[3, -4], [10, -8], [13, -16]], [[-4, 6], [-13, 9], [-18, 16]], [[7, 2], [15, 0], [23, 5]], [[-2, -6], [-7, -11], [-6, -16]], [[0, 8], [-2, 13], [1, 16]], [[-7, 1], [-16, -3], [-23, 4]], [[6, -1], [14, -6], [23, -9]]];
    g.strokeStyle = '#fff'; g.lineWidth = 1.2;
    for (const d of NUT.slice(0, lanPL * 3)) { g.beginPath(); g.moveTo(0, 2); d.forEach((q) => g.lineTo(...q)); g.stroke(); }
    // đốm lấp lánh và sáu sao quay quanh
    const chopSang = (c, a, b, r) => { o(c, a - r, b, r * 2 + 1, 1); o(c, a, b - r, 1, r * 2 + 1); };
    [[-15, -9], [13, 8], [17, -10], [-12, 10]].forEach(([a, b], i) => { if (Math.sin(now * 5 + i * 1.7) > 0.4) chopSang('#fff', a, b, 3); });
    for (let i = 0; i < 6; i++) { const a = now * 1.3 + (i / 6) * Math.PI * 2; chopSang(mau(i * 60, 75), Math.round(Math.cos(a) * 36), Math.round(Math.sin(a) * 26), 3); o('#fff', Math.round(Math.cos(a) * 36), Math.round(Math.sin(a) * 26), 1, 1); }
    g.restore();
  }

  function an() {
    if (pha === 'bay') { dat('chon'); return; } // chạm để bỏ qua đoạn bay
    if (pha === 'chon') { boc([...Array(9).keys()].find((i) => !chon.includes(i))); return; }
    if (pha === 'manh') {
      if (now - t0 > 0.9) {
        if (vt + 1 < thu.length) { vt++; n = 0; dap = false; pop = true; dat('cho'); } else { dat('het'); nut(); }
      }
      return;
    }
    if (pha === 'phale') { anPhaLe(); return; }
    if (pha !== 'cho' && pha !== 'an') return;
    const can = AN[thu[vt].sao - 1];
    if (n >= can) return;
    n++;
    nhun = 0;
    const m = muc(n);
    am.im(); // từ lần ấn đầu, nhạc nền tắt dần tới khi mở xong cả ba thư
    am.tieng('nut', { muc: m, lan: n });
    navigator.vibrate?.(8 + m * 14);
    no(W / 2 + R() * 16 - 8, H * 0.48 + 4, 4 + m * 12 + (n === 9 ? 70 : 0), MAU[m], 0.5 + m * 0.2);
    if (m >= 3) rung = 0.25 + (m - 3) * 0.15;
    if (n === 8) chop = 0.5;
    if (n === 9) chop = 1;
    dat(n >= can ? 'doi' : 'an');
  }

  function buoc(dt) {
    const t = now - t0;
    const cx = W / 2;
    const cy = H * 0.48;
    const p = thu[vt];
    nhun += dt; rung = Math.max(0, rung - dt * 0.6); chop = Math.max(0, chop - dt * 1.8);
    const m = pha === 'het' ? 0 : muc(n);
    tuMo = pha === 'mo' || pha === 'manh' ? tuMo + dt : 0;
    g.setTransform(1, 0, 0, 1, 0, 0); g.imageSmoothingEnabled = false; g.globalAlpha = 1;
    g.drawImage(ban, 0, 0);
    gc.setTransform(1, 0, 0, 1, 0, 0); gc.clearRect(0, 0, lopChu.width, lopChu.height);
    if (quy) veDenDong(g, W, H, cham ? 1 : now); else luaNen();
    if (tuMo > 0) { const s = chauSo(); Canh.ve(s, canhs[s] ||= Canh.tao(s, W, H), now, cg, cham ? 99 : tuMo); g.drawImage(lopCanh, 0, 0); }
    const lac = cham ? 0 : rung * 8;
    g.translate(Math.round(R() * lac - lac / 2), Math.round(R() * lac - lac / 2));

    if (pha === 'het') {
      const k = Math.min(1.1, (W - 16) / 204);
      o('#0008', 0, 0, W, H);
      chu(quy ? 'THIÊN THƯ GIÁNG LÂM' : 'THƯ ĐÃ MỞ', cx, cy - 66 * k - 16, '#fdf1d6', 12);
      thu.forEach((q, i) => {
        const v = cham ? 1 : nay((t - i * 0.14) / 0.45);
        const x = cx + (i - 1) * 68 * k;
        if (v <= 0) return;
        theManh(q, q.tong, x, cy + bayLen(i * 1.6), k * v, -1, 1, tuNghieng(i * 1.6));
        veSao(q.sao, x, cy + 48 * k + 10, MAU[q.sao - 1]);
        // tên in trên mặt thẻ nhỏ và hay bị mảnh còn thiếu che: ghi lại bên dưới, dài thì xuống hai dòng
        const dong = haiDong(q.ten, 66 * k, 11);
        dong.forEach((d, j) => chu(d, x, cy + 48 * k + 29 + j * 13, q.du ? MAU[q.sao - 1] : '#fff', 11));
        chu(q.du ? 'Ghép xong!' : `${q.tong}/${q.can} mảnh`, x, cy + 48 * k + 29 + dong.length * 13, '#fdf1d6', 9);
      });
    } else if (pha === 'bay') {
      veBay(t);
    } else if (pha === 'chon' || pha === 'gom') {
      veChon(t);
    } else {
      // tia sáng vẽ trước, để thư chờ và thẻ đã nhận nằm đè lên
      if (quy && n && (pha === 'cho' || pha === 'an' || pha === 'doi' || pha === 'mo' || pha === 'phale' || pha === 'vo')) veTia(g, W, H, cx, cy, n, cham ? 0 : now);
      // thư đang chờ bên trái, mảnh đã nhận bên phải
      for (let i = thu.length - 1; i > vt; i--) phongBi(19 + (i - vt - 1) * 4, H - 34 - (i - vt - 1) * 7, 0.7, -0.14, 0);
      for (let i = 0; i < vt; i++) {
        // thẻ đã nhận quăng chéo đè lên nhau
        const l = LON[i % LON.length];
        g.save(); g.translate(W - 28 + l.x, H - 38 + l.y); g.rotate(l.goc); theManh(thu[i], thu[i].tong, 0, 0, 0.36); g.restore();
      }
      if (pha === 'phale' || pha === 'vo' || pha === 'ghep') {
        o(`rgba(5,3,16,${pha === 'phale' ? Math.min(0.55, t * 0.8 + (cham ? 1 : 0)) : 0.72})`, -10, -10, W + 20, H + 20); // đền tối bớt cho thư nổi lên
        if (pha !== 'ghep') {
          const lon = pha === 'vo' ? 1 + ease(t / 0.55) * 0.6 : cham ? 1 : 1 + Math.sin(t * 2.4) * 0.03;
          const bop = Math.exp(-nhun * 11) * Math.cos(nhun * 34);
          const run = pha === 'vo' ? Math.sin(now * 55) * 5 : Math.sin(nhun * 40) * Math.exp(-nhun * 7) * (4 + lanPL * 2);
          tiaSang(cx, cy, 14 + lanPL * 4, `hsl(${(now * 90) % 360} 95% 70%)`, 0.5 + lanPL * 0.15, now * 0.4);
          thuPhaLe(cx + run, cy + (cham ? 0 : Math.sin(now * 2) * 3) + bop * 5, 2.4 * lon * (1 - bop * 0.08), run * 0.012);
          if (!cham && R() < 0.4 + lanPL * 0.2) no(cx + R() * 130 - 65, cy + R() * 90 - 45, 1, `hsl(${R() * 360} 95% 75%)`, 0.5);
          if (pha === 'vo' && t > (cham ? 0.05 : 0.55)) ghep();
        }
      } else if (pha === 'cho' || pha === 'an' || pha === 'doi' || pha === 'mo') {
        if (m >= 1) tiaSang(cx, cy, 8 + m * 4, MAU[m], Math.min(1, 0.35 + m * 0.2), now * (0.3 + m * 0.12));
        for (let i = 0; i < m - 1; i++) vong(cx, cy, 58 + i * 12 + Math.sin(now * 4 + i) * 2, MAU[m], now * (i % 2 ? -1.3 : 1.3));
        if (m >= 1 && R() < m * 0.18) no(cx + R() * 80 - 40, cy + R() * 40 - 20, 1, MAU[m], 0.4);
        const vao = pha === 'cho' && pop ? nay(t / 0.4) : 1;
        const bop = Math.exp(-nhun * 11) * Math.cos(nhun * 34); // ấn: bẹp rồi nảy
        const nghi = pha === 'cho' || pha === 'an' ? Math.sin(now * 2.4) * 2 : 0;
        const rungThu = pha === 'doi' ? Math.sin(t * 50) * (2 + m) : Math.sin(nhun * 40) * Math.exp(-nhun * 7) * (3 + m * 2);
        const mo = pha === 'mo' ? ease(t / (cham ? 0.1 : 0.4)) : 0;
        if (quy) {
          if (pha === 'mo') veCot(g, W, H, now, cham ? 1 : mo);
        }
        phongBi(cx + rungThu, cy + nghi + bop * 5, 2.1 * vao * (1 + bop * 0.1), rungThu * 0.012, mo, n, 1 - bop * 0.14);
        if (pha === 'doi' && t > (cham ? 0.1 : 0.35 + m * 0.2)) { if (p.kyQuan) hoaPhaLe(); else { am.tieng('giay'); dat('mo'); } }
        else if (pha === 'mo' && t > (cham ? 0.1 : 0.45)) { no(cx, cy - 10, 24 + p.sao * 22, MAU[p.sao - 1]); if (p.sao === 5) chop = 1; am.tieng('bung', p.sao); dat('manh'); }
      } else if (pha === 'manh') {
        const k = Math.min(2, (H - 150) / 96, (W - 40) / 64);
        const mau = MAU[p.sao - 1];
        const v = cham ? 1 : nay(t / 0.4);
        const bay = cham ? 1 : clamp((t - 0.45) / 0.5);
        tiaSang(cx, cy, 8 + p.sao * 4, mau, 0.28, now * 0.2);
        if (t < 0.7) { g.globalAlpha = 1 - t / 0.7; phongBi(cx, cy + t * H * 0.6, 2.1, t * 0.4, 1); g.globalAlpha = 1; }
        const vongPL = Math.min(W / 2 - 10, 34 * k + 16) * v;
        if (quy) { veCot(g, W, H, now, cham ? 1 : Math.max(0.45, 1 - t * 0.3)); vePhaLeQuay(g, cx, cy, vongPL, cham ? 1 : now, false); }
        theManh(p, p.tong, cx, cy + bayLen(0), mix(0.3, k, v), p.manh, bay, tuNghieng(0));
        if (quy) vePhaLeQuay(g, cx, cy, vongPL, cham ? 1 : now, true);
        if (bay >= 1 && !dap) {
          dap = true;
          am.tieng('cach');
          const [cot, hang] = LUOI[p.can];
          no(cx + ((p.manh % cot) + 0.5 - cot / 2) * 64 / cot * k, cy + ((p.manh / cot | 0) + 0.5 - hang / 2) * 96 / hang * k, 18, mau, 0.6);
          navigator.vibrate?.(20);
        }
        if (p.du && t > 1 && R() < 0.3) no(cx + R() * 120 - 60, cy - 80 + R() * 40, 1, mau, 0.4);
        veSao(p.sao, cx, cy - 48 * k - 14, mau, 2);
        if (bay >= 1) {
          // tên thẻ một dòng, số mảnh xuống dòng dưới
          chu(p.ten, cx, cy + 48 * k + 18, p.du ? mau : '#fff', 13);
          chu(p.du ? 'Ghép xong!' : `${p.tong}/${p.can} mảnh`, cx, cy + 48 * k + 32, p.du ? mau : '#fdf1d6', 10);
        }
      }
    }
    hat = hat.filter((q) => (q.song -= dt) > 0);
    for (const q of hat) { q.x += q.vx * dt; q.y += q.vy * dt; q.vy += 80 * dt; q.vx *= 0.97; g.globalAlpha = clamp(q.song * 2); o(q.mau, q.x, q.y, q.s | 0 || 1, q.s | 0 || 1); }
    g.globalAlpha = 1;
    if (chop > 0 && !cham) { g.globalAlpha = chop * 0.85; o('#fff8e0', -10, -10, W + 20, H + 20); g.globalAlpha = 1; }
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
    goGhep?.();
    removeEventListener('resize', co);
    removeEventListener('hashchange', dong);
    removeEventListener('keydown', phim);
    box.remove();
    am.dong();
    xong();
  }
  function phim(e) {
    if (pha === 'vo' || pha === 'ghep') return;
    if (e.key === 'Escape') dong();
    else if ((e.code === 'Space' || e.key === 'Enter') && e.target === san) { e.preventDefault(); if (!e.repeat) an(); }
  }

  san.addEventListener('pointerdown', (e) => {
    e.preventDefault();
    if (pha !== 'chon') { an(); return; }
    const r = san.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width * W;
    const y = (e.clientY - r.top) / r.height * H;
    const i = [...Array(9).keys()].find((k) => Math.abs(viTri(k).x - x) <= 29 && Math.abs(viTri(k).y - y) <= 25);
    if (i !== undefined) boc(i);
  });
  nutQua.addEventListener('click', () => {
    hat = []; chop = 0; rung = 0;
    const i = thu.findIndex((q) => q.kyQuan); // bỏ qua vẫn dừng ở thư pha lê, không để lỡ
    if (i >= 0 && !daGhep) { if (pha !== 'phale' && pha !== 'vo') { vt = i; n = AN[5]; hoaPhaLe(); } return; }
    dat('het'); nut();
  });
  nutTiep.addEventListener('click', async () => {
    nutTiep.disabled = true;
    const moi = await tiep();
    if (!moi) return;
    thu = moi; vt = 0; n = 0; hat = []; dap = false; daGhep = false; nutQua.hidden = false; bayThu(); nut(); san.focus();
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
