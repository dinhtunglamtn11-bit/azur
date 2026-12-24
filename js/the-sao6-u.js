// Thẻ 6 sao châu Âu: Đấu trường La Mã (Colosseo), Ý.
import { hash, dither, surface } from './canh.js';
import { W, H, tron, o, lopVe, da, bauTroi, damMay, khung, canhSong } from './the-sao6-but.js';

const CX = 96, R = 82, DAY = 196; // tâm, nửa bề ngang, chân tường
const TANG = 26; // cao mỗi tầng
const DA = ['#8a5c44', '#b8845c', '#d8a878', '#f2cc9a', '#ffe6bc'];
const cong = (x) => Math.sqrt(Math.max(0, 1 - ((x - CX) / (R + 1)) ** 2)); // 1 ở giữa, 0 ở hai mép
const chan = (x) => DAY + tron(cong(x) * 12);
// số tầng còn lại: bên trái nguyên vẹn, bên phải đổ dần
const conTang = (x) => (x < 108 ? 4 : x < 118 ? 4 - (x - 108) / 12 : x < 140 ? 3 : x < 148 ? 3 - (x - 140) / 9 : 2);
const dinh = (x) => tron(chan(x) - conTang(x) * TANG + (conTang(x) % 1 ? (hash(x >> 2, 4) - 0.5) * 6 : 0));

const khoi = (x, y, sang) => {
  const hang = y >> 2, lech = x + (hang & 1) * 3;
  if ((y & 3) === 0 || lech % 7 === 0) return DA[Math.max(0, sang - 1)];
  const n = hash((lech / 7) | 0, hang, 3) + dither(x, y) * 0.2;
  return DA[Math.max(0, Math.min(4, sang + (n > 0.74 ? 1 : n < 0.2 ? -1 : 0)))];
};
const sangTai = (x) => (x < 42 ? 3 : x < 134 ? 2 : 1); // nắng từ bên trái

// vòm cửa: trả về danh sách vòm để thắp đèn
function vom(s, a, day, rong, cao, sang) {
  const r = rong / 2;
  for (let i = -Math.ceil(r) - 1; i <= Math.ceil(r) + 1; i++) for (let j = 0; j <= cao + 1; j++) {
    const y = day - j, v = j - (cao - r);
    const trong = Math.abs(i) <= r && (v <= 0 || i * i + v * v <= r * r);
    const ria = Math.abs(i) <= r + 1 && (v <= 0 || i * i + v * v <= (r + 1.4) ** 2);
    if (trong) s.set(a + i, y, i > r - 2 ? '#6a3c2a' : j > cao * 0.6 ? '#2c140e' : '#44221a');
    else if (ria) s.set(a + i, y, i < 0 ? DA[Math.min(4, sang + 2)] : DA[Math.max(0, sang - 1)]);
  }
}

function dauTruong(s, den) {
  // tường trong lộ ra ở phía đổ
  for (let x = 100; x <= CX + R - 6; x++) {
    const top = chan(x) - 3 * TANG - 2 + tron((hash(x >> 3, 7) - 0.5) * 8) + (x > 146 ? 6 : 0);
    for (let y = top; y < chan(x); y++) s.set(x, y, khoi(x + 2, y, y < top + 3 ? 2 : 1));
  }
  for (let k = 0; k < 7; k++) for (const t of [1, 2]) { const x = 112 + k * 10; if (chan(x) - t * TANG - 22 < dinh(x)) vom(s, x, chan(x) - t * TANG - 6, 6, 13, 1); }
  for (let x = CX - R; x <= CX + R; x++) for (let y = dinh(x); y < chan(x); y++) s.set(x, y, khoi(x, y, sangTai(x)));
  // gờ ngang giữa các tầng
  for (let x = CX - R; x <= CX + R; x++) for (let t = 1; t <= 3; t++) {
    const y = chan(x) - t * TANG;
    if (y < dinh(x)) continue;
    s.set(x, y - 2, DA[4]); s.set(x, y - 1, DA[Math.min(4, sangTai(x) + 1)]); s.set(x, y, DA[0]); s.set(x, y + 1, DA[0]);
  }
  for (let x = CX - R; x <= CX + R; x++) { s.set(x, dinh(x), DA[4]); s.set(x, dinh(x) + 1, DA[3]); }
  // vòm chia theo góc: càng ra mép càng hẹp
  for (let k = -7; k <= 7; k++) {
    const g = (k / 7.6) * (Math.PI / 2), x = tron(CX + R * Math.sin(g)), rong = Math.max(3, tron(11 * Math.cos(g)));
    const sang = sangTai(x);
    for (let t = 0; t < 3; t++) {
      const day = chan(x) - t * TANG - 3;
      if (day - 22 < dinh(x)) continue;
      vom(s, x, day, rong, 17, sang);
      if (rong > 4) den.push([x, day, rong]);
    }
    // cột nửa giữa hai vòm
    const gx = tron(CX + R * Math.sin(g + Math.PI / 15.2));
    if (gx < CX + R) for (let y = dinh(gx) + 2; y < chan(gx); y++) { s.set(gx, y, DA[Math.min(4, sangTai(gx) + 1)]); s.set(gx + 1, y, DA[Math.max(0, sangTai(gx) - 1)]); }
    // tầng trên cùng: cửa sổ vuông
    if (chan(x) - 4 * TANG + 4 >= dinh(x) && rong > 3) for (let i = 0; i < Math.max(2, rong - 4); i++) for (let j = 0; j < 9; j++) s.set(x - ((rong - 4) >> 1) + i, chan(x) - 4 * TANG + 8 + j, j < 2 ? '#2c140e' : '#44221a');
  }
}

// thông tán dù của La Mã
function thongDu(s, x, y, cao, r) {
  for (let j = 0; j < cao; j++) { const dx = tron(Math.sin(j / 9) * 2); s.rect(x + dx, y - j, 3, 1, '#4a2a1c'); s.set(x + dx, y - j, '#7a4a30'); }
  for (const [a, b, q] of [[0, 0, 1], [-0.7, 0.18, 0.7], [0.75, 0.2, 0.7], [0.1, -0.3, 0.75]]) {
    const cx = tron(x + a * r), cy = tron(y - cao + b * r), rx = tron(r * q), ry = tron(r * q * 0.45);
    for (let j = -ry; j <= ry; j++) for (let i = -rx; i <= rx; i++) if ((i / rx) ** 2 + (j / ry) ** 2 <= 1) s.set(cx + i, cy + j, j < -ry / 3 ? (hash(cx + i, cy + j, 2) > 0.5 ? '#7a9a44' : '#5c8038') : hash(cx + i, cy + j, 3) > 0.8 ? '#456830' : j > ry / 3 ? '#1e3020' : '#2e4c2a');
  }
}
function bach(s, x, y, cao) {
  for (let j = 0; j < cao; j++) {
    const r = tron(Math.sin(Math.min(1, (j / cao) * 1.25) * Math.PI * 0.8) * cao * 0.11);
    for (let i = -r; i <= r; i++) s.set(x + i, y - cao + j, i < -r / 3 ? '#4c7440' : i > r / 3 ? '#14241a' : hash(x + i, j, 9) > 0.7 ? '#3a5c34' : '#264028');
  }
}

let luu;
function veTinh() {
  if (luu) return luu;
  const troi = bauTroi(['#1e3a7a', '#2e5ca0', '#4c86c0', '#86b0cc', '#d8cab0', '#ffd89a', '#ffc478'], {
    cao: 176, troi: [44, 62, 17, ['#ffe2a0', '#ffeeb8', '#fff8d8', '#ffffee'], '#a8c4cc'],
    vet: [[96, 34, 60, '#6c9cc8'], [110, 40, 46, '#a8c8d8'], [10, 100, 52, '#e8c8a0'], [130, 92, 54, '#f0c498']],
  });
  const den = [];
  const canh = surface(W, H);
  const dat = (s) => s.onto(canh);
  // đồi và phố xa
  dat(lopVe((s) => {
    for (let x = 0; x < W; x++) {
      const y = tron(150 + Math.sin(x / 23) * 6 + Math.sin(x / 9) * 2);
      for (let j = y; j < H; j++) s.set(x, j, j - y < 2 ? '#b0a8b8' : '#8c849c');
    }
    for (let i = 0; i < 34; i++) {
      const x = tron(hash(i, 1) * 186), w = 6 + tron(hash(i, 2) * 8), h = 5 + tron(hash(i, 3) * 9), y = 168 - h + tron(hash(i, 4) * 8);
      s.rect(x, y, w, h + 30, ['#c89888', '#b8a090', '#a88c94'][i % 3]); s.rect(x - 1, y - 2, w + 2, 2, '#a8584c');
      for (let k = 2; k < w - 1; k += 3) s.rect(x + k, y + 2, 1, 2, '#5c4658');
    }
    for (const [x, y, c] of [[14, 156, 18], [22, 160, 13], [170, 154, 16], [180, 158, 22]]) bach(s, x, y, c);
    o(s, 152, 146, 9, (x, y) => (y < 146 ? (x < 150 ? '#d8d0d8' : '#a898b0') : '#8c849c')); s.rect(151, 133, 2, 5, '#e8d8a0'); // mái vòm nhà thờ
  }));
  dat(lopVe((s) => dauTruong(s, den), '#3a1c14'));
  // quảng trường lát đá
  dat(lopVe((s) => {
    for (let x = 0; x < W; x++) for (let y = chan(x); y < H; y++) {
      const hang = ((y - 190) / 4) | 0, lech = x + (hang & 1) * 5;
      s.set(x, y, y - chan(x) < 2 ? '#3a1c14' : (y & 3) === 0 || lech % 10 === 0 ? '#6c4c44' : hash((lech / 10) | 0, hang) > 0.6 ? '#c09478' : '#a87c68');
    }
    // vài người đi dạo cho thấy đấu trường to đến đâu
    for (const [x, y, c] of [[64, 210, '#c83c30'], [69, 211, '#2c5c9c'], [128, 209, '#e8b030'], [146, 207, '#3c7c4c']]) { s.rect(x, y - 6, 3, 5, c); s.rect(x, y - 9, 3, 3, '#f0c8a0'); s.set(x, y - 1, '#2a1c1c'); s.set(x + 2, y - 1, '#2a1c1c'); }
  }));
  dat(lopVe((s) => {
    bach(s, 17, 216, 74); bach(s, 29, 218, 52); bach(s, 183, 214, 42);
    thongDu(s, 166, 220, 92, 28); thongDu(s, 188, 224, 62, 20);
    for (let i = 0; i < 90; i++) { // bụi hoa anh túc
      const x = tron(hash(i, 11) * 190), y = 204 + tron(hash(i, 12) * 16);
      if (x > 44 && x < 150) continue;
      o(s, x, y, 2, hash(i, 13) > 0.5 ? '#3c6030' : '#2c4824'); s.set(x, y - 2, i % 3 ? '#e83828' : '#ffd040');
    }
  }));
  const tren = khung({ ten: 'Colosseo', phong: 'Georgia, "Times New Roman", serif', be: ['#1c6a3c', '#14522e', '#0e3e22', '#2a8048'], bong: '#04180c' });
  luu = { troi: troi.canvas(), canh: canh.canvas(), tren, den };
  return luu;
}

export function ve() {
  const anh = veTinh();
  const may = [damMay(62, 21, ['#ffffff', '#ffe8cc', '#c8b4c4']), damMay(46, 5, ['#ffffff', '#ffe0c0', '#b8a8c0'])];
  return canhSong({
    troi: anh.troi, canh: anh.canh, tren: anh.tren,
    lapLanh: [[44, 62], [58, 96], [150, 30], [24, 120]],
    duoi(g, t) {
      may.forEach((m, i) => g.drawImage(m, tron(((t * (4 - i) + 40 + i * 110) % (W + 70)) - 62), [28, 60][i]));
    },
    giua(g, t) {
      // đèn vàng trong các vòm thắp lần lượt
      anh.den.forEach(([x, y, rong], i) => {
        const s = Math.sin(t * 1.4 - x / 22 + (y % 7));
        if (s < -0.2) return;
        const w = rong - 4;
        g.fillStyle = `rgba(255,186,70,${0.35 + s * 0.45})`; g.fillRect(x - (w >> 1), y - 9 - (i % 2), Math.max(2, w), 9 + (i % 2));
        g.fillStyle = 'rgba(255,240,170,.8)'; g.fillRect(x, y - 5, 1, 3);
      });
      // bồ câu trắng bay vòng
      for (let i = 0; i < 9; i++) {
        const goc = t * 0.5 + i * 0.7, x = tron(96 + Math.cos(goc) * (62 + (i % 3) * 14)), y = tron(82 + Math.sin(goc) * (20 + (i % 4) * 5) + (i % 3) * 5);
        const v = [-3, -1, 2, -1][Math.floor(t * 8 + i) % 4];
        g.fillStyle = '#6c6c8c'; g.fillRect(x, y + 1, 4, 1);
        g.fillStyle = '#ffffff'; g.fillRect(x, y, 4, 1); g.fillRect(Math.sin(goc) > 0 ? x - 1 : x + 4, y - 1, 1, 1);
        g.fillRect(x + 1, y + (v < 0 ? v : 1), 2, Math.abs(v));
      }
      // cờ tam sắc trên đỉnh
      for (const [x, y] of [[34, 98], [96, 104]]) {
        g.fillStyle = '#3a2418'; g.fillRect(x, y - 16, 1, 16);
        for (let k = 0; k < 18; k++) {
          const dy = y - 16 + tron(Math.sin(t * 6 - k / 3 + x) * (k / 18) * 2.4);
          g.fillStyle = k < 6 ? '#1c9048' : k < 12 ? '#ffffff' : '#e03028'; g.fillRect(x + 1 + k, dy, 1, 9);
        }
      }
      // cánh hoa bay
      for (let i = 0; i < 18; i++) {
        const p = (t * (0.06 + (i % 4) * 0.012) + i * 0.271) % 1;
        const x = tron(-20 + p * 232 + Math.sin(t * 2 + i) * 6), y = tron((i * 29) % 120 + 70 + p * 70 + Math.sin(t * 3 + i) * 3), lat = Math.floor(t * 6 + i) % 2;
        g.fillStyle = ['#ff5a40', '#ffffff', '#ffd040'][i % 3]; g.fillRect(x, y, 2 + lat, 2 - lat);
      }
    },
  });
}
