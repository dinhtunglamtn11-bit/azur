// Vườn hoa và chim: hình tiến độ của HSKK, mỗi cấp một cảnh.
// Sơ: giàn hoa giấy buổi sáng. Trung: giàn tử đằng buổi chiều. Cao: mộc lan đêm trăng.
import { hash, dither, surface, gradient, sprite, cloudSprite, BUTTERFLY, vuonName } from './canh.js';
import { TROI_BUOI, MAY_BUOI, nhuom, thienThe } from './buoi.js';

const S = 340, GOC = 268; // cạnh tranh, mặt đất
const clamp = (v) => Math.max(0, Math.min(1, v));

const dot = (s, cx, cy, r, c) => {
  for (let y = -r; y <= r; y++) for (let x = -r; x <= r; x++) if (x * x + y * y <= r * r + r * 0.5) s.set(cx + x, cy + y, c);
};

const TROI = {
  so: { troi: ['#8cc9ef', '#a9d9f3', '#c9e8f4', '#eaf2e6', '#fdeccd'], doi: ['#b9d6cf', '#9cc9a6'], rao: ['#f4ead8', '#d5c3a4', '#e8d9bd'], co: ['#a6dc6c', '#8acb55', '#73b847', '#5c9c3c'], da: ['#efe3cc', '#d9c8a8', '#b7a488'] },
  trung: { troi: ['#6f7cc0', '#a98bc4', '#e59aa0', '#f8bd7c', '#ffe0a0'], doi: ['#b48ab0', '#8f7a9c'], rao: ['#e8cdb4', '#c2a08a', '#d8b9a0'], co: ['#c2cc66', '#9fb350', '#869c46', '#6b803a'], da: ['#f2dcc0', '#d8bb9c', '#a8896e'] },
  cao: { troi: ['#0d1236', '#161d4a', '#222c62', '#34407a', '#4d5890'], doi: ['#2f3a6c', '#263258'], rao: ['#7c84a8', '#575e82', '#6a7298'], co: ['#4f8a6a', '#35684f', '#2b5644', '#214436'], da: ['#b4bad2', '#8e95b4', '#646b8c'] },
};

const BUOI_GOC = { so: 0, trung: 1, cao: 2 };

function nen(id, buoi) {
  const goc = BUOI_GOC[id];
  const doi = buoi !== goc;
  const m = TROI[id];
  const s = surface(S, S);
  gradient(s, doi ? TROI_BUOI[buoi] : m.troi, 240);
  if (doi) thienThe(s, buoi, 278, buoi === 1 ? 150 : 56, 170, 20);
  else if (id === 'so') { dot(s, 278, 52, 24, '#fff2c4'); dot(s, 278, 52, 17, '#ffe27a'); }
  if (!doi && id === 'trung') { dot(s, 286, 150, 30, '#ffd9a0'); dot(s, 286, 150, 22, '#ffb347'); }
  if (!doi && id === 'cao') {
    for (let i = 0; i < 90; i++) s.set(Math.floor(hash(i, 1, 7) * S), Math.floor(hash(i, 2, 7) * 170), i % 5 ? '#aab4e8' : '#ffffff');
    dot(s, 170, 112, 38, '#6f7ab0'); dot(s, 170, 112, 32, '#f4f2dc');
    for (const [x, y, r] of [[158, 102, 6], [182, 122, 8], [164, 128, 4]]) dot(s, x, y, r, '#dcdac4');
  }
  const troi = doi ? s.data.slice() : null;
  for (const [k, [base, amp, len, seed]] of [[196, 22, 38, 1], [214, 16, 27, 4]].entries()) {
    for (let x = 0; x < S; x++) {
      const top = Math.round(base - amp * (0.7 * Math.sin(x / len + seed) + 0.3 * Math.sin(x / (len * 0.4))));
      for (let y = top; y < GOC; y++) s.set(x, y, m.doi[k]);
    }
  }
  const [go, bong, thanh] = m.rao;
  for (let x = 4; x < S; x += 16) { s.rect(x, 222, 7, 46, go); s.rect(x + 5, 224, 2, 44, bong); s.rect(x + 2, 219, 3, 3, go); }
  s.rect(0, 232, S, 5, thanh); s.rect(0, 252, S, 5, thanh);
  const [vien, sang, co, toi] = m.co;
  for (let y = GOC - 6; y < S; y++) for (let x = 0; x < S; x++) {
    const n = hash(x, y, 2) + dither(x, y) * 0.3;
    s.set(x, y, y === GOC - 6 ? vien : n > 0.72 ? sang : n < 0.2 ? toi : co);
  }
  for (let i = 0; i < 6; i++) {
    const y = 276 + i * 12, w = 18 + i * 7, x = 170 - w + Math.round(Math.sin(i * 1.7) * 6);
    for (let j = 0; j < 7; j++) s.rect(x + (j === 0 || j === 6 ? 3 : 0), y + j, w * 2 - (j === 0 || j === 6 ? 6 : 0), 1, j < 2 ? m.da[0] : j > 4 ? m.da[2] : m.da[1]);
  }
  nhuom(s, goc, buoi, troi);
  return s.canvas();
}

function la(s, x, y, huong) {
  for (let i = 0; i < 6; i++) {
    const h = i === 0 || i === 5 ? 1 : 3;
    for (let j = 0; j < h; j++) s.set(x + i * huong, y - (h >> 1) + j + (i >> 2), j === 0 && h > 1 ? '#8fd05a' : i % 5 === 0 ? '#2f6b2c' : '#4f9a3a');
  }
}

// cột gỗ và chậu đất nung ở gốc
function cotVaChau(s, cao) {
  for (const x of [76, 256]) {
    s.rect(x, cao, 9, GOC + 2 - cao, '#5a3620'); s.rect(x + 1, cao + 1, 7, GOC - cao, '#a9714a'); s.rect(x + 1, cao + 1, 2, GOC - cao, '#cf9a6c');
  }
  for (const x of [80, 260]) {
    s.rect(x - 14, GOC - 12, 29, 5, '#d9784a'); s.rect(x - 14, GOC - 12, 29, 1, '#f2a06c');
    for (let j = 0; j < 16; j++) s.rect(x - 12 + (j >> 2), GOC - 7 + j, 25 - (j >> 2) * 2, 1, j > 13 ? '#8a3f24' : '#bd5f38');
  }
}

// dây leo dài dần theo moc (0..1); trả về các điểm đã có dây
function leo(s, day, moc, p) {
  const den = Math.min(day.length, Math.max(p > 0 ? 6 : 3, Math.round(moc * day.length)));
  for (let i = 0; i < den; i++) {
    const [x, y] = day[i];
    s.rect(x, y, 3, 3, '#3f6b28'); s.set(x, y, '#6ba33e');
    if (i % 2 === 0) la(s, x + 1, y, i % 4 === 0 ? 1 : -1);
    if (i % 3 === 1) la(s, x, y + 5, i % 2 ? -1 : 1);
    if (i % 5 === 0 && moc > 0.4) la(s, x + 2, y - 6, i % 10 ? 1 : -1);
  }
  if (p > 0.015 && den < day.length) { const [x, y] = day[den - 1]; la(s, x, y - 3, 1); la(s, x + 1, y - 3, -1); }
  return day.slice(0, den);
}

// ----- Sơ cấp: hoa giấy trên vòm -----
const vom = (x) => Math.round(96 - 40 * Math.sin((clamp((x - 78) / 184)) * Math.PI));
const HOA = [['#8e1456', '#c92a78', '#f25a9c', '#ff9cc4'], ['#a02a3a', '#dd4b52', '#ff7a6a', '#ffb4a0'], ['#6c1c86', '#9b37b4', '#c466d8', '#e6a6f0']];

function chumHoa(s, x, y, k) {
  const [vien, toi, chinh, sang] = HOA[k];
  for (const [dx, dy] of [[0, -3], [-3, 2], [3, 2]]) {
    dot(s, x + dx, y + dy, 3, vien);
    dot(s, x + dx, y + dy, 2, chinh);
    s.set(x + dx - 1, y + dy - 1, sang); s.set(x + dx, y + dy - 1, sang); s.set(x + dx + 1, y + dy + 1, toi);
  }
  s.rect(x - 1, y, 2, 2, '#fff1a0');
}

function hoaGiay(s, p) {
  cotVaChau(s, 94);
  for (let x = 68; x <= 272; x++) {
    const y = vom(x);
    s.rect(x, y, 1, 7, '#a9714a'); s.set(x, y, '#cf9a6c'); s.set(x, y + 6, '#5a3620'); s.set(x, y + 7, '#5a3620');
  }
  const trai = [], phai = [];
  for (let y = GOC; y >= 96; y -= 3) { trai.push([80 + Math.round(Math.sin(y / 11) * 6), y]); phai.push([260 - Math.round(Math.sin(y / 13 + 2) * 6), y]); }
  for (let x = 82; x <= 170; x += 3) {
    trai.push([x, vom(x) + Math.round(Math.sin(x / 7) * 4)]);
    phai.push([340 - x, vom(340 - x) + Math.round(Math.sin(x / 8 + 1) * 4)]);
  }
  const no = clamp((p - 0.25) / 0.75);
  for (const [k, day] of [trai, phai].entries()) {
    const co = leo(s, day, clamp(p / 0.6), p);
    for (let i = 4; i < co.length; i++) {
      for (let c = 0; c < 4; c++) {
        if (hash(i, c, k + 11) > no * (i > 55 ? 0.62 : 0.34)) continue;
        const x = co[i][0] + Math.round((hash(i, c, k + 3) - 0.5) * 30), y = co[i][1] + Math.round((hash(i, c, k + 5) - 0.4) * (i > 55 ? 40 : 24));
        chumHoa(s, x, y, hash(i, c, 8) > 0.86 ? 1 : hash(i, c, 9) > 0.93 ? 2 : 0);
      }
    }
  }
  return [[112, 0], [214, 1], [160, 2], [138, 1], [190, 0], [236, 1], [92, 0]].map(([x, quay]) => [x, vom(x) - 18, quay]);
}

// ----- Trung cấp: tử đằng rủ từ giàn ngang -----
// một chuỗi hoa rủ: rộng ở trên, nhọn dần xuống, càng xuống càng nhạt nụ
function chuoi(s, x, y, dai, hat) {
  s.rect(x, y - 2, 1, dai, '#4f7a30');
  for (let j = 0; j < dai; j += 3) {
    const rong = Math.round((1 - j / dai) * 5) + 1;
    for (let i = 0; i < 3; i++) {
      const dx = Math.round((hash(j, i, hat) - 0.5) * rong * 2), cuoi = j / dai;
      dot(s, x + dx, y + j + i, 2, cuoi > 0.7 ? '#7a3fa8' : '#8a5cc8');
      s.rect(x + dx - 1, y + j + i - 1, 2, 2, cuoi > 0.7 ? '#b98ae0' : i ? '#c9a8f4' : '#e8d8ff');
    }
  }
}

function tuDang(s, p) {
  cotVaChau(s, 76);
  s.rect(40, 72, 262, 10, '#5a3620'); s.rect(41, 73, 260, 7, '#a9714a'); s.rect(41, 73, 260, 2, '#cf9a6c');
  for (let x = 52; x < 300; x += 24) { s.rect(x, 66, 7, 20, '#5a3620'); s.rect(x + 1, 67, 5, 18, '#8e5c3a'); }
  const trai = [], phai = [];
  for (let y = GOC; y >= 70; y -= 3) { trai.push([80 + Math.round(Math.sin(y / 9) * 7), y]); phai.push([260 - Math.round(Math.sin(y / 10 + 1) * 7), y]); }
  for (let x = 82; x <= 170; x += 3) { trai.push([x, 70 + Math.round(Math.sin(x / 8) * 5)]); phai.push([340 - x, 70 + Math.round(Math.sin(x / 7 + 2) * 5)]); }
  for (let x = 76; x >= 44; x -= 3) { trai.push([x, 70 + Math.round(Math.sin(x / 8) * 5)]); phai.push([340 - x, 70 + Math.round(Math.sin(x / 7) * 5)]); }
  const moc = clamp(p / 0.6);
  leo(s, trai, moc, p); leo(s, phai, moc, p);
  const no = clamp((p - 0.25) / 0.75);
  const phu = Math.round(moc * 130); // dây đã lan tới đâu thì hoa rủ tới đó
  for (let i = 0, x = 48; x <= 292; x += 11, i++) {
    const gan = Math.abs(x - 170) > 90 - phu;
    if (!gan || hash(i, 3) > no * 1.15) continue;
    chuoi(s, x + Math.round(hash(i, 4) * 6) - 3, 82, Math.round((22 + hash(i, 5) * 62) * (0.45 + 0.55 * no)), i + 2);
  }
  if (p > 0.3) for (let x = 46; x < 300; x += 7) la(s, x, 66 + Math.round(hash(x, 9) * 14), hash(x, 8) > 0.5 ? 1 : -1);
  return [[112, 0], [214, 1], [160, 1], [68, 0], [262, 1], [138, 0], [192, 0]].map(([x, quay]) => [x, 47, quay]);
}

// ----- Cao cấp: hai cây mộc lan dưới trăng -----
// bông mộc lan hình chén: ba cánh dựng, gốc ánh hồng
const CANH_HOA = [
  '...w...w...',
  '..www.www..',
  '.wwwkwkwww.',
  '.wwkwwwkww.',
  'wwwkwwwkwww',
  'hwwwwwwwwwh',
  '.hhwwwwwhh.',
  '..hhhhhhh..',
  '....ggg....',
];
function mocLanHoa(s, x, y, nu) {
  if (nu) { dot(s, x, y - 2, 2, '#e8b8cc'); s.rect(x - 1, y - 5, 2, 3, '#fbe8ee'); return; }
  const mau = { w: '#fdf4f4', k: '#d9a8c0', h: '#e58aac', g: '#5a7a3a' };
  CANH_HOA.forEach((row, j) => [...row].forEach((c, i) => { if (mau[c]) s.set(x - 5 + i, y - 7 + j, mau[c]); }));
}

function net(s, x0, y0, x1, y1, w) {
  const n = Math.ceil(Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0))) || 1;
  for (let i = 0; i <= n; i++) {
    const x = Math.round(x0 + ((x1 - x0) * i) / n - w / 2), y = Math.round(y0 + ((y1 - y0) * i) / n);
    s.rect(x, y, w, 2, '#6a5468'); s.rect(x, y, 1, 2, '#a88c9c'); s.rect(x + w - 1, y, 1, 2, '#3c2c44');
  }
}

function mocLan(s, p) {
  const bac = p < 0.015 ? 0 : 1 + Math.min(4, Math.floor(clamp(p / 0.6) * 4.99)); // cây chia nhánh thêm theo tiến độ
  const lon = 0.35 + 0.65 * clamp(p / 0.6);
  const mut = [];
  const moc = (x, y, goc, dai, sau, hat) => {
    const x1 = x + Math.sin(goc) * dai, y1 = y - Math.cos(goc) * dai;
    net(s, x, y, x1, y1, Math.max(2, 9 - sau * 2));
    mut.push([Math.round(x1), Math.round(y1), sau]);
    if (sau + 1 >= bac) return;
    for (const [i, lech] of [-0.62, 0.55].entries()) moc(x1, y1, goc * 0.7 + lech + (hash(hat, i, 5) - 0.5) * 0.5, dai * (0.76 + hash(hat, i, 6) * 0.14), sau + 1, hat * 2 + i + 1);
  };
  if (bac) { moc(72, GOC, 0.1, 62 * lon, 0, 3); moc(270, GOC, -0.14, 56 * lon, 0, 17); }
  else for (const x of [72, 270]) { s.rect(x, GOC - 6, 2, 8, '#6a5468'); la(s, x, GOC - 6, 1); la(s, x, GOC - 6, -1); }
  const no = clamp((p - 0.2) / 0.8);
  for (const [i, [x, y, sau]] of mut.entries()) {
    if (sau < 1) continue;
    if (p < 0.45) { la(s, x, y, i % 2 ? 1 : -1); la(s, x, y + 3, i % 2 ? -1 : 1); }
    for (let c = 0; c < 3; c++) {
      if (hash(i, c, 21) > no * (sau > 2 ? 0.9 : 0.6) + (c === 0 && p > 0.12 ? 0.2 : 0)) continue;
      mocLanHoa(s, x + Math.round((hash(i, c, 22) - 0.5) * 24), y + Math.round((hash(i, c, 23) - 0.5) * 20), hash(i, c, 24) > no + 0.15);
    }
  }
  // chim đậu trên các mút cành, chọn những chỗ cách xa nhau
  const cho = [];
  for (const [x, y] of [...mut].sort((a, b) => a[1] - b[1])) {
    if (x > 16 && x < S - 16 && y > 30 && y < 230 && cho.every(([cx, cy]) => Math.abs(cx - x) > 30 || Math.abs(cy + 18 - y) > 24)) cho.push([x, y - 18, x > 170 ? 1 : 0]);
  }
  return cho;
}

// bụi hoa nhỏ dưới đất, mọc thêm theo tiến độ
function luong(s, p, mau) {
  const so = Math.round(4 + p * 60);
  for (let i = 0; i < so; i++) {
    const ben = i % 2, x = ben ? 232 + Math.round(hash(i, 1) * 104) : 4 + Math.round(hash(i, 1) * 104), y = 280 + Math.round(hash(i, 2) * 52);
    const cao = 4 + Math.round(hash(i, 3) * 5), c = mau[Math.floor(hash(i, 4) * mau.length)];
    s.rect(x, y - cao, 1, cao, '#3f7e2c'); s.set(x - 1, y - 2, '#4f9a3a'); s.set(x + 1, y - 3, '#4f9a3a');
    if (p < 0.015) continue;
    s.rect(x - 2, y - cao - 1, 5, 3, c); s.rect(x - 1, y - cao - 2, 3, 5, c); s.set(x, y - cao, '#d98a1a');
  }
}

const CANH = {
  so: { ve: hoaGiay, canhHoa: ['#f25a9c', '#ff9cc4'], dat: ['#ffffff', '#ffd447', '#ff8ab0', '#b7a0ff', '#ff7a4a'], may: ['#ffffff', '#eef8fc', '#d5ecf7'], lac: 0.8 },
  trung: { ve: tuDang, canhHoa: ['#9a6cd8', '#c9a8f4'], dat: ['#ffd447', '#ff9a4a', '#c9a8f4', '#fff2d0'], may: ['#ffe6d0', '#f8c8b0', '#e0a4b4'], lac: 0.8 },
  cao: { ve: mocLan, canhHoa: ['#fdf4f4', '#f0b8cc'], dat: ['#dfe6ff', '#f0b8cc', '#fff2b0'], may: ['#5a659c', '#4a548a', '#3a4478'], lac: 0.5 },
};

// chim đậu: n = ngực, l = lưng, c = cánh, m = mỏ, k = mắt, w = vệt trắng
const CHIM = [
  '......llll....',
  '.....llllll...',
  '.....lllklmm..',
  '....llwwwnm...',
  '...cccllnnn...',
  '..ccccclnnnn..',
  '.cccwcccnnnn..',
  'ccc.cccnnnnn..',
  'cc....nnnnn...',
  'c......m.m....',
];
const BO = [
  { l: '#2f7fd0', c: '#1d548f', n: '#ffb14a', m: '#e8862a', k: '#14202c', w: '#cfe8ff' },
  { l: '#e2503e', c: '#9c2c24', n: '#ffd9a0', m: '#e8a02a', k: '#14202c', w: '#fff0d8' },
  { l: '#f2b51d', c: '#8a6a10', n: '#fff0a8', m: '#d9662a', k: '#14202c', w: '#ffffff' },
  { l: '#3f9e6a', c: '#22663f', n: '#e8f4c0', m: '#e8862a', k: '#14202c', w: '#d8ffe8' },
];

// chim vẽ to gấp đôi để nổi trên nền hoa, có viền tối
function veChim(g, b, y) {
  for (const [dx, dy] of [[-1, 0], [1, 0], [0, -1], [0, 1], [0, 0]]) {
    CHIM.forEach((row, j) => [...row].forEach((c, i) => {
      if (!b.mau[c]) return;
      g.fillStyle = dx || dy ? '#2a1a20' : b.mau[c];
      g.fillRect(b.x - 14 + (b.quay ? row.length - 1 - i : i) * 2 + dx, y + j * 2 + dy, 2, 2);
    }));
  }
}

export function vuonScene(id, p, muon) {
  const canh = CANH[id];
  const buoi = muon ?? BUOI_GOC[id];
  const s = surface(S, S);
  const cho = canh.ve(s, p);
  luong(s, p, canh.dat);
  nhuom(s, BUOI_GOC[id], buoi);
  const so = p < 0.015 ? 0 : Math.max(1, Math.round(p * 7));
  const chim = cho.slice(0, so).map(([x, y, quay], i) => ({ x, y, quay: quay === 1, mau: BO[i % BO.length], nhay: 0 }));
  const roi = () => canh.canhHoa[Math.random() < 0.6 ? 0 : 1];
  return {
    w: S, h: S,
    back: nen(id, buoi),
    layer: s.canvas(),
    ground: GOC,
    sway: p > 0.2 ? canh.lac : 0,
    clouds: [{ image: cloudSprite(1, buoi === BUOI_GOC[id] ? canh.may : MAY_BUOI[buoi].slice(0, 3)), x: 10, y: 14, speed: 2.2 }, { image: cloudSprite(0.7, buoi === BUOI_GOC[id] ? canh.may : MAY_BUOI[buoi].slice(0, 3)), x: 180, y: 4, speed: 1.4 }],
    over(g, t) {
      for (const [i, b] of chim.entries()) {
        const nhip = Math.sin(t * 2.2 + i * 1.9) > 0.86 ? 2 : 0;
        veChim(g, b, b.y - nhip * 2 - Math.round(Math.abs(Math.sin(b.nhay * 12)) * b.nhay * 16));
        b.nhay = Math.max(0, b.nhay - 0.04);
      }
      if (buoi === 2) { // đêm: đom đóm thay cho bướm
        const dom = Math.round(p * 22);
        for (let i = 0; i < dom; i++) {
          if (Math.sin(t * 2 + i * 1.7) < -0.2) continue;
          const x = Math.round(20 + hash(i, 1, 30) * 300 + Math.sin(t * 0.5 + i) * 16), y = Math.round(130 + hash(i, 2, 30) * 180 + Math.cos(t * 0.6 + i) * 10);
          g.fillStyle = 'rgba(255,240,130,.3)'; g.fillRect(x - 2, y - 2, 6, 6);
          g.fillStyle = '#fff6a0'; g.fillRect(x, y, 2, 2);
        }
        return;
      }
      const buom = p < 0.2 ? 0 : p < 0.6 ? 1 : 3;
      for (let i = 0; i < buom; i++) {
        const x = 60 + i * 100 + Math.sin(t * 0.7 + i * 2) * 46, y = 190 + Math.sin(t * 1.3 + i) * 28 - i * 12;
        sprite(g, BUTTERFLY[Math.floor(t * 7 + i) % 2], { a: ['#ffd447', '#ffffff', '#ff9ad0'][i], k: '#3b2416' }, x, y);
      }
    },
    ambient(t, dt, fx) {
      if (p > 0.45 && Math.random() < dt * p * 2.4) fx.emit(1, () => ({ x: 60 + Math.random() * 220, y: 70 + Math.random() * 70, vx: -6 + Math.random() * 8, vy: 14 + Math.random() * 10, wave: 10, life: 12, floor: 300, color: roi(), w: 3, h: 2 }));
    },
    tap(x, y, fx) {
      const b = chim.find((c) => Math.abs(c.x - x) < 18 && Math.abs(c.y + 8 - y) < 20);
      if (b) {
        b.nhay = 1;
        fx.emit(5, (i) => ({ x: b.x + (b.quay ? -10 : 10), y: b.y, vx: (b.quay ? -1 : 1) * (14 + i * 5), vy: -18 - i * 4, life: 1.1, color: id === 'cao' ? '#fff6a0' : '#3b2416', w: 2, h: 3 }));
        return 'Chíp chíp! 加油!';
      }
      if (p > 0.25 && y < 190) {
        fx.shake();
        fx.emit(30, () => ({ x: x + (Math.random() - 0.5) * 60, y: y + (Math.random() - 0.5) * 30, vx: (Math.random() - 0.5) * 30, vy: 12 + Math.random() * 30, wave: 14, life: 5, floor: 304, color: roi(), w: 3, h: 2 }));
        return 'Cánh hoa rơi.';
      }
      return `${vuonName(p)} · ${Math.round(p * 100)}%`;
    },
  };
}
