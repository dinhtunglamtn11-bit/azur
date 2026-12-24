// "Bút vẽ" pixel dùng chung cho mọi thẻ (64x96). Mỗi thẻ đăng ký một hàm vẽ, chỉ vẽ khi cần rồi giữ lại.
export const W = 64, H = 96;
export const layer = () => new Array(W * H).fill(null);
export let L;
let seed = 5;
export const gieo = (n) => { seed = n; };
export const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
export const px = (x, y, c) => { x = Math.round(x); y = Math.round(y); if (x >= 0 && y >= 0 && x < W && y < H) L[y * W + x] = c; };
export const rect = (x, y, w, h, c) => { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) px(x + i, y + j, c); };
// c có thể là màu hoặc hàm (x, y) => màu
// x0..y1: khung bao của hình, chỉ dò trong đó cho nhanh
export const paint = (test, c, x0 = 0, y0 = 0, x1 = W - 1, y1 = H - 1) => { for (let y = Math.max(0, Math.floor(y0)); y <= Math.min(H - 1, Math.ceil(y1)); y++) for (let x = Math.max(0, Math.floor(x0)); x <= Math.min(W - 1, Math.ceil(x1)); x++) if (test(x, y)) px(x, y, typeof c === 'function' ? c(x, y) ?? L[y * W + x] : c); };
export const ell = (cx, cy, rx, ry, c) => paint((x, y) => ((x - cx) / rx) ** 2 + ((y - cy) / ry) ** 2 <= 1, c, cx - Math.abs(rx), cy - Math.abs(ry), cx + Math.abs(rx), cy + Math.abs(ry));
export const poly = (p, c) => paint((x, y) => {
  let inside = false;
  for (let i = 0, j = p.length - 1; i < p.length; j = i++)
    if ((p[i][1] > y) !== (p[j][1] > y) && x < (p[j][0] - p[i][0]) * (y - p[i][1]) / (p[j][1] - p[i][1]) + p[i][0]) inside = !inside;
  return inside;
}, c, Math.min(...p.map((q) => q[0])), Math.min(...p.map((q) => q[1])), Math.max(...p.map((q) => q[0])), Math.max(...p.map((q) => q[1])));
export const line = (x0, y0, x1, y1, c) => { const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0)) || 1; for (let i = 0; i <= n; i++) px(x0 + (x1 - x0) * i / n, y0 + (y1 - y0) * i / n, c); };
// nét dày thuôn dọc đường cong bậc hai
export const stroke = (a, b, d, w, c) => { for (let i = 0; i <= 60; i++) { const t = i / 60, u = 1 - t, x = u*u*a[0] + 2*u*t*b[0] + t*t*d[0], y = u*u*a[1] + 2*u*t*b[1] + t*t*d[1], r = w(t); ell(x, y, r, r, typeof c === 'function' ? c(t) : c); } };
export const checker = (x, y) => (x + y) % 2 === 0;
// nền chuyển màu theo dải, ranh giới rắc ô xen kẽ
export const bands = (stops) => paint(() => true, (x, y) => {
  let i = 0;
  while (i + 1 < stops.length && y >= stops[i + 1][0]) i++;
  const next = stops[i + 1];
  return next && next[0] - y <= 3 && checker(x, y) ? next[1] : stops[i][1];
});
// vẽ một lớp riêng rồi ghép xuống, kèm viền đậm quanh hình
export function sprite(base, outline, draw) {
  L = layer(); draw();
  const s = L;
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const i = y * W + x;
    if (s[i]) base[i] = s[i];
    else if (outline && [[1,0],[-1,0],[0,1],[0,-1]].some(([dx, dy]) => x+dx >= 0 && x+dx < W && y+dy >= 0 && y+dy < H && s[(y+dy) * W + x+dx])) base[i] = outline;
  }
  L = base;
}
export const sparkle = (x, y, c, big) => { px(x, y, '#fff'); for (const [dx, dy] of [[1,0],[-1,0],[0,1],[0,-1]]) { px(x+dx, y+dy, c); if (big) px(x+dx*2, y+dy*2, c); } };

/* ---------- chữ pixel tiếng Việt ---------- */
export const GLYPH = {
  A: ['0110','1001','1111','1001','1001'], C: ['0111','1000','1000','1000','0111'], D: ['1110','1001','1001','1001','1110'],
  'Đ': ['01110','01001','11101','01001','01110'], G: ['0111','1000','1011','1001','0111'], H: ['1001','1001','1111','1001','1001'],
  I: ['111','010','010','010','111'], M: ['10001','11011','10101','10001','10001'], N: ['1001','1101','1011','1001','1001'],
  O: ['0110','1001','1001','1001','0110'], T: ['11111','00100','00100','00100','00100'], U: ['1001','1001','1001','1001','0110'],
  Y: ['10001','01010','00100','00100','00100'], ' ': ['00','00','00','00','00'],
  E: ['1111','1000','1110','1000','1111'], P: ['1110','1001','1110','1000','1000'], L: ['1000','1000','1000','1000','1111'],
};
export const MARK = { '^': [[1,-3],[2,-3],[0,-2],[3,-2]], '/': [[2,-2],[3,-3]], '?': [[1,-4],[2,-4],[2,-3],[1,-2]], '.': [[1,6],[2,6]] };
// mỗi chữ: [chữ cái, dấu]
export function word(letters, y, c, shadow) {
  const width = letters.reduce((s, [ch]) => s + GLYPH[ch][0].length + 1, -1);
  let x = Math.floor((W - width) / 2);
  for (const [ch, mark = ''] of letters) {
    const rows = GLYPH[ch];
    const dots = rows.flatMap((r, j) => [...r].flatMap((v, i) => v === '1' ? [[i, j]] : []));
    const shift = rows[0].length === 3 ? -1 : 0;
    for (const m of mark) for (const [i, j] of MARK[m]) dots.push([i + shift, j]);
    for (const [i, j] of dots) px(x + i + 1, y + j + 1, shadow);
    for (const [i, j] of dots) px(x + i, y + j, c);
    x += rows[0].length + 1;
  }
}

/* ---------- khung và bệ tên ---------- */
export function frame(k, line1, line2) {
  const top = (x) => 68 + Math.round(((x - 31.5) / 29) ** 2 * 5);
  paint((x, y) => y >= top(x), k.plate);
  for (let x = 0; x < W; x++) { px(x, top(x), k.trim); px(x, top(x) - 1, k.dark); }
  paint((x, y) => x < 2 || x > 61 || y < 2 || y > 93, k.dark);
  paint((x, y) => (x === 2 || x === 61) && y >= 2 && y <= 93 || (y === 2 || y === 93) && x >= 2 && x <= 61, k.trim);
  paint((x, y) => (x === 0 || x === 63 || y === 0 || y === 95), k.edge);
  // hoa văn cuộn ở đỉnh
  for (const s of [-1, 1]) {
    const x = (n) => (s < 0 ? 31 - n : 32 + n);
    for (const [i, j] of [[0,3],[0,4],[1,5],[2,5],[3,4],[3,3],[2,3],[5,3],[6,3]]) px(x(i), j, k.trim);
    for (const [i, j] of [[4,4],[4,5]]) { px(x(27 - (i - 4)), j, k.trim); px(x(24), 90 - (j - 4), k.trim); }
  }
  word(line1, 74, k.text, k.dark);
  word(line2, 84, k.text, k.dark);
}


/* ================= 24 thẻ châu Á thêm sau ================= */
// thêm chữ cái và dấu để viết được mọi tên tiếng Việt
Object.assign(GLYPH, {
  B: ['1110','1001','1110','1001','1110'], K: ['1001','1010','1100','1010','1001'], R: ['1110','1001','1110','1010','1001'],
  S: ['0111','1000','0110','0001','1110'], V: ['10001','10001','10001','01010','00100'], X: ['1001','1001','0110','1001','1001'],
});
Object.assign(MARK, { '\\': [[1,-3],[2,-2]], '~': [[0,-2],[1,-3],[2,-2],[3,-3]], v: [[0,-3],[1,-2],[2,-2],[3,-3]], h: [[4,-1],[4,0]], '-': [[0,-2],[1,-2],[2,-2],[3,-2]] });
export const DAU = { '\u0302': '^', '\u0306': 'v', '\u031b': 'h', '\u0301': '/', '\u0300': '\\', '\u0309': '?', '\u0303': '~', '\u0323': '.', '\u0304': '-' };
// "Phượng" -> [['P'],['H'],['U','h'],['O','h.'],['N'],['G']]
export const tach = (s) => { const ra = []; for (const c of s.normalize('NFD')) { if (DAU[c]) ra[ra.length - 1][1] += DAU[c]; else ra.push([c.toUpperCase(), '']); } return ra; };
// dấu thanh đứng trên mũ (ấ, ầ, ắ...) thì nhích lên
export function chuViet(s, y, c, bong) {
  const ds = tach(s);
  const rong = ds.reduce((n, [ch]) => n + GLYPH[ch][0].length + 1, -1);
  let x = Math.floor((W - rong) / 2);
  for (const [ch, dau] of ds) {
    const rows = GLYPH[ch];
    const dots = rows.flatMap((r, j) => [...r].flatMap((v, i) => v === '1' ? [[i, j]] : []));
    const lech = rows[0].length === 3 ? -1 : 0;
    const coMu = /[\^v]/.test(dau);
    for (const m of dau) for (const [i, j] of MARK[m]) dots.push([i + (m === 'h' ? (rows[0].length === 3 ? -2 : 0) : lech), j - (coMu && /[\/\\?~]/.test(m) ? 2 : 0)]);
    for (const [i, j] of dots) px(x + i + 1, y + j + 1, bong);
    for (const [i, j] of dots) px(x + i, y + j, c);
    x += rows[0].length + 1;
  }
}

// nền trời, sao; trả lại lớp nền để vẽ tiếp lên
export function nen(hat, stops, chamMau = '#ffffff', so = 30) {
  gieo(hat); bands(stops);
  for (let i = 0; i < so; i++) px(4 + rnd() * 56, 4 + rnd() * 42, rnd() > .7 ? '#ffffff' : chamMau);
  return L;
}
export const trang = (x, y, r, c, nen2) => { ell(x, y, r + 3, r + 3, (i, j) => checker(i, j) ? nen2 : null); ell(x, y, r, r, c); };
export const doi = (base, c, sang, y = 63, vien = '#1c1420') => sprite(base, vien, () => { poly([[0,y+3],[14,y],[30,y+2],[48,y-1],[64,y+3],[64,80],[0,80]], c); line(2, y+3, 14, y+1, sang); line(14, y+1, 30, y+3, sang); line(30, y+3, 48, y, sang); line(48, y, 61, y+3, sang); });
export const coDai = (c, ds) => { for (const [x, y] of ds) { line(x, y, x, y - 4, c); line(x, y, x - 2, y - 3, c); line(x, y, x + 2, y - 3, c); } };
export const hoa = (ds, canh, nhuy) => { for (const [x, y] of ds) { for (const [a, b] of [[1,0],[-1,0],[0,1],[0,-1]]) px(x + a, y + b, canh); px(x, y, nhuy); } };
// mắt to long lanh
export const mat = (x, y, r = 2.4, mau = '#1c1014') => { ell(x, y, r, r + .3, mau); px(x - 1, y - 1, '#ffffff'); if (r > 2) { px(x, y - 1, '#ffffff'); px(x + 1, y + 1, '#c8d8ff'); } };
export const maHong = (x, y) => { rect(x - 1, y, 3, 1, '#f08a94'); px(x, y + 1, '#f08a94'); };
export const lapLanh = (ds, c, to) => { for (const [x, y] of ds) sparkle(x, y, c, to); };
export const xong = (k, ten1, ten2) => { frame(k, [], []); chuViet(ten1, 74, k.text, k.dark); chuViet(ten2, 84, k.text, k.dark); };

/* ---------- 2 sao trở lên: nền cầu kỳ hơn ---------- */
export const may = (x, y, r, c, hi) => { ell(x, y, r, r*.5, c); ell(x - r*.4, y - r*.35, r*.55, r*.4, c); ell(x + r*.45, y - r*.2, r*.5, r*.35, c); line(x - r*.6, y - r*.55, x - r*.2, y - r*.65, hi); };
export const toaSang = (cx, cy, c, so = 16, tu = 12) => { for (let k = 0; k < so; k++) { const a = k * Math.PI * 2 / so; poly([[cx + Math.cos(a - .07) * tu, cy + Math.sin(a - .07) * tu], [cx + Math.cos(a) * 46, cy + Math.sin(a) * 46], [cx + Math.cos(a + .07) * tu, cy + Math.sin(a + .07) * tu]], c); } };

/* ---------- nhân vật: đầu người kiểu chibi ---------- */
export function dauNguoi(base, cx, cy, da, { rx = 11, ry = 11, mau = '#3a2418' } = {}) {
  sprite(base, mau, () => ell(cx, cy, rx, ry, da));
}
export const matNguoi = (cx, cy, mau = '#2c1c1c', cach = 5) => { for (const s of [-1, 1]) { mat(cx + s * cach, cy, 2, mau); maHong(cx + s * (cach + 3), cy + 4); } line(cx - 2, cy + 6, cx, cy + 7, '#8a3830'); line(cx, cy + 7, cx + 2, cy + 6, '#8a3830'); };

const MAU = new Map(); // tên thẻ -> hàm vẽ
const DA_VE = new Map(); // tên thẻ -> canvas đã vẽ
export const the = (ten, ve) => MAU.set(ten, ve);
export const show = (ve, nhan) => the(nhan.slice(4), ve); // 'Thẻ X' -> 'X'
export const cacTen = () => [...MAU.keys()];

export function veThe(ten) {
  if (DA_VE.has(ten)) return DA_VE.get(ten);
  const ve = MAU.get(ten);
  if (!ve) return null;
  L = layer(); ve();
  const cv = document.createElement('canvas');
  cv.width = W; cv.height = H; cv.setAttribute('role', 'img'); cv.setAttribute('aria-label', `Thẻ ${ten}`);
  const g = cv.getContext('2d');
  L.forEach((c, i) => { if (c) { g.fillStyle = c; g.fillRect(i % W, Math.floor(i / W), 1, 1); } });
  DA_VE.set(ten, cv);
  return cv;
}
