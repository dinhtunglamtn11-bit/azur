// Bản đồ: ghép phòng ô gạch, kiểm tra đi được, vẽ sẵn gạch và các lớp cảnh xa.
(() => {
'use strict';
const IK = window.IK;
const O = IK.O, S = IK.S, RC = 20, RH = 12;
const DAT = 1, SAN = 2, CHONG = 3, NUOC = 4;

// '#' đá, '-' sàn gỗ (nhảy xuyên lên, bấm xuống để thả), '^' chông, 'm' chỗ quái đất, 'b' chỗ quái bay, 'R' rương, 'v' vại, 'x' xích/dây
const P = (ten, ...o) => ({ ten, o });
const PHONG = {
  dau: P('Lối vào', '', '', '', '', '', '', '.............----', '', '', '....##', '####################', '####################'),
  cuoi: P('Cổng ải', '', '', '', '', '....----....', '', '..----......----', '', '.v...............v', '....................', '####################', '####################'),
  san: P('Sân rộng', '', '', '', '....b.........b', '', '.........----', '...---........---', '', '', '.v....m.......m..v', '####################', '####################'),
  bac: P('Bậc đá', '', '', '........b', '', '', '.........m', '.......------', '....###......###', '....###......###', '..m.###...m..###', '####################', '####################'),
  ham: P('Hầm thấp', '', '..################', '..################', '..################', '...##############', '....####....####', '', '', '', '.....m.....m..m.v', '####################', '####################'),
  chong: P('Hố chông', '', '', '', '.........b', '', '', '.....---....---', '', '', '.......m..........', '####^^^^####^^^^####', '####################'),
  thap: P('Tháp gỗ', '', '', '.............R', '............-----', '....b', '.......----', '..............b', '..----', '', '.v.......m..m', '####################', '####################'),
  cot: P('Rừng cột', '', '', '......b......b', '', '', '...##.........##', '...##...##....##', '...##...##....##', '...##...##....##', '...##.m.##..m.##', '####################', '####################'),
  gac: P('Gác hai tầng', '', '', '', '.......b', '', '.....m.....m', '..----------------', '', '', '.v..m.....m....m', '####################', '####################'),
  cau: P('Cầu treo', '', '', '....b.......b', '', '', '', '', '', '', '..---..-m..--..---', '##^^^^^^^^^^^^^^^^##', '####################'),
  hang: P('Vòm đá', '', '####....####....####', '##........##......##', '#..................#', '.......b', '....---.....---', '###..............###', '####............####', '.........##', '.....m...##...m', '####################', '####################'),
  bacThang: P('Thang đá', '', '', '', '..............m', '............######', '', '.......m', '......####', '', '..##.........m', '####################', '####################'),
  doi: P('Đôi vách', '', '', '.......x....x', '.......x....x', '....##.x....x.##', '....##.x....x.##', '....##........##', '....##..-m-...##', '....##........##', '.........m', '####################', '####################'),
  nuoc: P('Vũng sâu', '', '', '', '....b.....b', '', '......x.....x', '......x.....x', '.....-x-...-x-', '', '..m..............m', '####~~~~~~~~~~~~####', '####################'),
  leo: P('Giàn dây', '', '.....x.......x', '.....x.......x', '.....x..---..x', '.....x.......x', '..--------.---', '.....x.......x', '.....x.......x', '..................', '.v....m....m....v', '####################', '####################'),
  kho: P('Kho bí mật', '', '', '', '', '', '.........R', '.......------', '', '...---......---', '.v...m.......m...v', '####################', '####################'),
  mieu: P('Miếu cổ', '', '######........######', '###..............###', '', '', '', '', '.........R', '.......######', '..v..##########..v', '####################', '####################'),
};
const THUONG = ['san', 'bac', 'ham', 'chong', 'thap', 'cot', 'gac', 'cau', 'hang', 'bacThang', 'doi', 'leo'];

// ---------- sinh bản đồ ----------
// ai: dòng trong IK.AI; so: map 1..4; phongDo: loại phòng đặc biệt (hoặc null); 5: đấu trường trùm
function tao(ai, so, hat, phongDo) {
  const r = IK.hatGiong(hat);
  const xao = (a) => { for (let i = a.length - 1; i > 0; i--) { const j = r() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
  if (so === 5) return dauTruong(ai, r);
  const [COT, TANG] = ai.khung;
  const doc = TANG > COT; // ải leo cao
  const luoi = new Map();
  const them = (c, t, loai) => { const p = { c, t, loai, cua: {} }; luoi.set(`${c},${t}`, p); return p; };
  const noi = (a, b) => {
    if (b.c > a.c) { a.cua.R = b.cua.L = true; } else if (b.c < a.c) { a.cua.L = b.cua.R = true; }
    else if (b.t > a.t) { a.cua.D = b.cua.U = true; } else { a.cua.U = b.cua.D = true; }
  };
  let chinh = [], p;
  if (doc) { // đi từ đáy lên đỉnh, mỗi tầng đi ngang một hai phòng
    p = them(r() * COT | 0, TANG - 1, 'dau'); chinh.push(p);
    while (p.t > 0) {
      const d = xao([-1, 1]).find((d) => p.c + d >= 0 && p.c + d < COT && !luoi.has(`${p.c + d},${p.t}`));
      if (d && r() < 0.75) { const q = them(p.c + d, p.t); noi(p, q); chinh.push(q); p = q; }
      const q = them(p.c, p.t - 1); noi(p, q); chinh.push(q); p = q;
    }
    p.loai = 'cuoi';
  } else {
    p = them(0, r() * TANG | 0, 'dau'); chinh.push(p);
    let len = 0;
    while (p.c < COT - 1) {
      const d = xao([-1, 1]).find((d) => p.t + d >= 0 && p.t + d < TANG && !luoi.has(`${p.c},${p.t + d}`));
      const doiTang = d && len < 2 && r() < (len ? 0.3 : 0.55);
      const q = doiTang ? them(p.c, p.t + d) : them(p.c + 1, p.t);
      len = doiTang ? len + 1 : 0;
      noi(p, q); chinh.push(q); p = q;
    }
    p.loai = 'cuoi';
  }
  // phòng nhánh có rương
  let nhanh = 0;
  for (const a of xao(chinh.slice(1, -1))) {
    if (nhanh >= 2) break;
    for (const [dc, dt] of xao([[0, 1], [0, -1], [1, 0], [-1, 0]])) {
      const c = a.c + dc, t = a.t + dt;
      if (c < 0 || c >= COT || t < 0 || t >= TANG || luoi.has(`${c},${t}`)) continue;
      noi(a, them(c, t, nhanh % 2 ? 'mieu' : 'kho')); nhanh++; break;
    }
  }
  const uuTien = ai.coChe === 'nuocSau' || ai.coChe === 'trieu' || ai.coChe === 'dang' ? ['nuoc', 'leo', 'cau', 'gac', 'thap', 'nuoc'] : [];
  let bai = [];
  for (const q of chinh.slice(1, -1).concat([...luoi.values()].filter((q) => !q.loai))) {
    if (q.loai) continue;
    if (!bai.length) bai = xao([...THUONG, ...uuTien]);
    q.loai = bai.pop();
  }
  // phòng đặc biệt thay một phòng trên đường chính (map 2..4)
  if (phongDo) { const ds = chinh.slice(1, -1).filter((q) => !q.cua.U && !q.cua.D); const q = ds.length ? ds[ds.length >> 1] : chinh[chinh.length >> 1]; q.loai = 'do'; }

  const cot = COT * RC, hang = TANG * RH;
  const M = dung(cot, hang, ai, so);
  const lat = [];
  for (const q of luoi.values()) {
    const m = q.loai === 'do' ? PHONG.san : PHONG[q.loai], x0 = q.c * RC, y0 = q.t * RH, C = q.cua;
    const phong = { c: q.c, t: q.t, ten: q.loai === 'do' ? 'Phòng đặc biệt' : m.ten, loai: q.loai, x0: x0 * O, y0: y0 * O, x1: (x0 + RC) * O, y1: (y0 + RH) * O, cua: C, lat: q.loai !== 'dau' && q.loai !== 'cuoi' && q.loai !== 'do' && r() < 0.5 };
    M.phong.push(phong);
    const g = [];
    for (let y = 0; y < RH; y++) {
      let d = (q.loai === 'do' ? (y >= 10 ? '####################' : '') : m.o[y] || '').padEnd(RC, '.').slice(0, RC);
      if (phong.lat) d = [...d].reverse().join('');
      g.push([...d]);
    }
    for (let x = 0; x < RC; x++) if (q.t > 0) g[0][x] = '#';
    for (let y = 0; y < RH - 2; y++) { g[y][0] = '#'; g[y][RC - 1] = '#'; }
    for (const [co, x] of [[C.L, 0], [C.R, RC - 1]]) if (co) for (let y = 7; y < 10; y++) g[y][x] = '.';
    for (const [co, x] of [[C.L, 1], [C.R, RC - 2]]) if (co) for (let y = 7; y < 10; y++) if (g[y][x] === '#') g[y][x] = '.';
    if (C.U) { for (let y = 0; y < 10; y++) for (let x = 8; x <= 10; x++) if (g[y][x] === '#') g[y][x] = '.'; for (let x = 8; x <= 10; x++) if (g[10][x] === '^' || g[10][x] === '~') g[10][x] = '#'; }
    if (C.D) for (let x = 8; x <= 11; x++) { g[10][x] = '-'; g[11][x] = '.'; for (let y = 1; y < 10; y++) if (g[y][x] === '#') g[y][x] = '-'; }
    for (let y = 0; y < RH; y++) for (let x = 0; x < RC; x++) lat.push([x0 + x, y0 + y, g[y][x]]);
    for (let y = 0; y < 10; y++) { if (C.U) M.xich[(y0 + y) * cot + x0 + 9] = 1; }
    if (C.D) for (let y = 10; y < 12; y++) M.xich[(y0 + y) * cot + x0 + 9] = 1;
    M.den.push({ x: (x0 + 4) * O, y: (y0 + (q.t ? 1 : 3)) * O });
    if (q.loai === 'dau') M.vao = { x: (x0 + 5) * O, y: (y0 + 9) * O }; // đứng trên bậc đá của phòng đầu (cột 4–5): đứng dưới là lọt vào trong đá, không đi được
    if (q.loai === 'cuoi') M.cong = { x: (x0 + 14) * O, y: (y0 + 10) * O };
    if (q.loai === 'do') M.phongDo = phong;
  }
  for (const [x, y, ch] of lat) dat(M, x, y, ch);
  taoKhe(M, luoi, xao);
  return M;
}

// Khe lăn: cửa ngang giữa hai phòng bị hạ xuống còn cao một ô, dài bốn ô; chỉ lăn mới chui qua.
// Mỗi map tối đa hai khe: một khe vào ngách rương, một khe trên đường chính.
function taoKhe(M, luoi, xao) {
  const ngach = (q) => q.loai === 'kho' || q.loai === 'mieu';
  const cap = [...luoi.values()].filter((q) => q.cua.R).map((q) => [q, luoi.get(`${q.c + 1},${q.t}`)]).filter(([a, b]) => b && a.loai !== 'do' && b.loai !== 'do');
  const chon = [xao(cap.filter(([a, b]) => ngach(a) || ngach(b)))[0], xao(cap.filter(([a, b]) => !ngach(a) && !ngach(b)))[0]].filter(Boolean);
  for (const [a] of chon) {
    const X = (a.c + 1) * RC, y = a.t * RH + 9;
    for (let x = X - 2; x <= X + 1; x++) {
      for (const [dy, v] of [[-2, DAT], [-1, DAT], [0, 0], [1, DAT]]) { M.o[(y + dy) * M.cot + x] = v; M.xich[(y + dy) * M.cot + x] = 0; }
      M.kheO.add(y * M.cot + x);
    }
    // hai đầu khe phải trống và phẳng, không thì lăn đụng bậc đất rồi dội ngược ra
    for (const x of [X - 4, X - 3, X + 2, X + 3]) for (const [dy, v] of [[-2, 0], [-1, 0], [0, 0], [1, DAT]]) { M.o[(y + dy) * M.cot + x] = v; M.xich[(y + dy) * M.cot + x] = 0; }
    const k = { x0: (X - 2) * O, x1: (X + 2) * O, tran: y * O, san: (y + 1) * O };
    M.khe.push(k);
    const ngoai = (v) => v.x < k.x0 - O || v.x > k.x1 + O || v.y < k.tran - 2 * O || v.y > k.san + 1;
    M.quai = M.quai.filter(ngoai); M.vai = M.vai.filter(ngoai);
  }
}

function dung(cot, hang, ai, so) {
  return { ai, so, cot, hang, rong: cot * O, cao: hang * O, o: new Uint8Array(cot * hang).fill(DAT), xich: new Uint8Array(cot * hang), phong: [], quai: [], ruong: [], den: [], vai: [], khe: [], kheO: new Set(), vao: null, cong: null };
}
function dat(M, x, y, ch) {
  if (x < 0 || y < 0 || x >= M.cot || y >= M.hang) return;
  M.o[y * M.cot + x] = ch === '#' ? DAT : ch === '-' ? SAN : ch === '^' ? CHONG : ch === '~' ? NUOC : 0;
  const at = { x: x * O + 8, y: (y + 1) * O };
  if (ch === 'm') M.quai.push({ bay: false, ...at });
  if (ch === 'b') M.quai.push({ bay: true, ...at });
  if (ch === 'R') M.ruong.push(at);
  if (ch === 'v') M.vai.push(at);
  if (ch === 'x') M.xich[y * M.cot + x] = 1;
}

function dauTruong(ai, r) {
  const cot = 40, hang = 14;
  const M = dung(cot, hang, ai, 5);
  for (let y = 0; y < hang; y++) for (let x = 0; x < cot; x++) M.o[y * cot + x] = y >= 12 || x === 0 || x === cot - 1 ? DAT : 0;
  const go = (x0, x1, y) => { for (let x = x0; x <= x1; x++) M.o[y * cot + x] = SAN; };
  go(4, 9, 8); go(30, 35, 8); go(16, 23, 6); go(9, 12, 4); go(27, 30, 4);
  for (const x of [13, 26]) for (let y = 0; y < 9; y++) M.xich[y * cot + x] = 1;
  M.vao = { x: 4 * O, y: 12 * O };
  M.phong.push({ c: 0, t: 0, ten: ai.tenTrum, loai: 'trum', x0: 0, y0: 0, x1: cot * O, y1: hang * O, cua: {} });
  M.trum = { x0: O, x1: (cot - 1) * O, san: 12 * O };
  M.den.push({ x: 7 * O, y: 2 * O }, { x: 33 * O, y: 2 * O });
  M.cong = { x: (cot - 4) * O, y: 12 * O, khoa: true };
  return M;
}

// Kiểm tra đi từ lối vào tới cổng: loang qua ô trống, đi lên tối đa 5 ô tính từ chỗ tựa gần nhất.
function diDuoc(M) {
  if (!M.cong) return true;
  const { cot, hang, o, xich } = M;
  const v = (x, y) => (x < 0 || y < 0 || x >= cot || y >= hang ? DAT : o[y * cot + x]);
  const trong = (x, y) => v(x, y) !== DAT && (v(x, y - 1) !== DAT || M.kheO.has(y * cot + x)); // khe lăn cao một ô vẫn qua được
  const tua = (x, y) => v(x, y + 1) === DAT || v(x, y + 1) === SAN || xich[y * cot + x] || (y > 0 && xich[(y - 1) * cot + x]);
  const best = new Int8Array(cot * hang).fill(-1);
  const bd = [Math.floor(M.vao.x / O), Math.floor(M.vao.y / O) - 1];
  const dich = [Math.floor(M.cong.x / O), Math.floor(M.cong.y / O) - 1];
  const q = [[...bd, 5]];
  best[bd[1] * cot + bd[0]] = 5;
  while (q.length) {
    const [x, y, n] = q.pop();
    if (x === dich[0] && y === dich[1]) return true;
    for (const [dx, dy] of [[1, 0], [-1, 0], [0, -1], [0, 1]]) {
      const nx = x + dx, ny = y + dy;
      if (!trong(nx, ny)) continue;
      let m = tua(x, y) ? 5 : n;
      if (dy < 0) m -= 1; else if (dx) m -= 0.34;
      if (dy > 0) m = Math.max(0, Math.min(m, 3));
      if (tua(nx, ny)) m = 5;
      if (m < 0) { if (dy < 0) continue; m = 0; }
      const k = ny * cot + nx, mm = Math.floor(m);
      if (mm > best[k]) { best[k] = mm; q.push([nx, ny, m]); }
    }
  }
  return false;
}
function taoChac(ai, so, hat, phongDo) {
  for (let i = 0; i < 40; i++) { const M = tao(ai, so, hat + i * 101, phongDo); if (diDuoc(M)) { M.thuLan = i; return M; } }
  const M = tao(ai, so, hat, phongDo); // cùng lắm thì thả một dây thẳng tới cổng
  const x = Math.floor(M.cong.x / O);
  for (let y = 1; y < Math.floor(M.cong.y / O); y++) M.xich[y * M.cot + x] = 1;
  M.thuLan = 40;
  return M;
}

// ---------- vẽ gạch sẵn một lần ----------
function veGach(M, cv) {
  cv.width = M.rong * S; cv.height = M.cao * S;
  const g = cv.getContext('2d');
  g.setTransform(S, 0, 0, S, 0, 0);
  const mau = M.ai.mau, gach = mau[6], sang = mau[7], reu = mau[8];
  const toi = IK.pha(gach, '#000000', 0.45), dem = IK.pha(gach, '#000000', 0.7), vien = IK.pha(sang, '#ffffff', 0.35);
  const ho = (c, x, y, w, h) => { g.fillStyle = c; g.fillRect(x, y, w, h); };
  const nn = IK.hatGiong(M.ai.so * 7919 + M.so);
  const trongNha = ['hang', 'thanh', 'diaNguc', 'naiHa', 'nghien'].includes(M.ai.canh);
  const nen1 = IK.pha(mau[5], gach, 0.3), nen2 = IK.pha(mau[5], gach, 0.42);
  for (const p of M.phong) { // tường nền phía sau: kín trong hang, lỗ chỗ ngoài trời
    if (p.loai === 'trum') continue;
    const rong = p.x1 - p.x0, cao = p.y1 - p.y0;
    for (let y = 0; y < cao; y += 8) for (let x = (y / 8 % 2) * -8; x < rong; x += 16) {
      const nghieng = Math.sin((p.x0 + x) / 37) * 24;
      if (!trongNha && (p.t === 0 || y < 100 + nghieng)) continue;
      if (nn() < 0.06) continue;
      ho(nn() < 0.5 ? nen1 : nen2, p.x0 + Math.max(0, x), p.y0 + y, Math.min(15, rong - x), 7);
    }
    if (trongNha) for (let x = 40; x < rong - 30; x += 92) { ho(IK.pha(mau[5], gach, 0.7), p.x0 + x, p.y0, 10, cao); ho(IK.pha(gach, sang, 0.3), p.x0 + x, p.y0, 2, cao); for (let y = 20; y < cao; y += 46) ho(IK.pha(mau[5], mau[2], 0.3), p.x0 + x + 34, p.y0 + y, 16, 22); }
  }
  const { cot, hang, o } = M;
  const lay = (x, y) => (x < 0 || y < 0 || x >= cot || y >= hang ? DAT : o[y * cot + x]);
  for (let ty = 0; ty < hang; ty++) for (let tx = 0; tx < cot; tx++) {
    const v = lay(tx, ty), x = tx * O, y = ty * O;
    if (v === DAT) {
      const tr = (dx, dy) => lay(tx + dx, ty + dy) !== DAT;
      const ria = tr(0, -1) || tr(0, 1) || tr(-1, 0) || tr(1, 0) || tr(-1, -1) || tr(1, -1);
      if (!ria) { ho(dem, x, y, O, O); if (nn() < 0.08) ho(toi, x + nn() * 12, y + nn() * 12, 3, 2); continue; }
      ho(gach, x, y, O, O);
      ho(IK.pha(gach, sang, 0.45), x, y, 8 + (ty % 2) * 7, 7); ho(IK.pha(gach, sang, 0.25), x + (ty % 2) * 8 + 1, y + 8, 7, 7);
      ho(toi, x, y + 7, O, 1); ho(toi, x + (ty % 2 ? 7 : 9), y, 1, 7); ho(toi, x + (ty % 2 ? 1 : 3), y + 8, 1, 8); ho(toi, x, y + 15, O, 1);
      for (let i = 0; i < 3; i++) ho(nn() < 0.5 ? toi : sang, x + nn() * 13, y + nn() * 13, 2, 1);
      if (nn() < 0.035) { // hoa văn trống đồng khắc trên gạch
        g.strokeStyle = sang; g.lineWidth = 0.7;
        for (const r of [2, 4.5, 6.5]) { g.beginPath(); g.arc(x + 8, y + 8, r, 0, 7); g.stroke(); }
      }
      if (tr(0, -1)) {
        ho(vien, x, y, O, 1.5); ho(sang, x, y + 1.5, O, 1.5); ho(IK.pha(reu, '#000000', 0.5), x, y + 3, O, 1);
        for (let i = 0; i < O; i += 2) if (nn() < 0.35) { const c = 2 + nn() * 5; ho(c > 5 ? reu : IK.pha(reu, '#000000', 0.4), x + i, y - c, 1, c); if (nn() < 0.3) ho(IK.pha(reu, '#000000', 0.5), x + i, y + 3, 1, 2 + nn() * 5); }
      }
      if (tr(0, 1)) { ho(dem, x, y + 14, O, 2); if (nn() < 0.3) ho(gach, x + 3 + nn() * 8, y + 16, 2, 3 + nn() * 9); }
      if (tr(-1, 0)) ho(IK.pha(sang, '#ffffff', 0.12), x, y, 1.5, O);
      if (tr(1, 0)) ho(sang, x + 14.5, y, 1.5, O);
    } else if (v === SAN) {
      ho('#0b0816', x, y - 0.8, O, 7.6); ho('#6a4434', x, y, O, 5.8); ho('#c29a6a', x, y, O, 1.1); ho('#8a5c40', x, y + 1.1, O, 1); ho('#3a2420', x, y + 4.6, O, 1.2); ho('#2e1e1c', x + 2, y + 3, 7, 0.5); ho('#2e1e1c', x + 9, y + 2.2, 5, 0.5); ho('#2e1e1c', x + 15.2, y, 0.8, 5.8); ho('#e8c060', x + 1.5, y + 2, 1.2, 1.2); ho('#e8c060', x + 12.5, y + 2, 1.2, 1.2);
      if (tx % 3 === 0) { ho('#0b0816', x + 3.5, y + 6, 5, 3); for (let i = 0; i < 6; i++) { ho('#0b0816', x + 4 + i * 1.4, y + 7 + i, 3.4, 2); ho('#7a5038', x + 4.6 + i * 1.4, y + 7 + i, 2, 1); } ho('#4a3028', x + 3.5, y + 6, 3, 9); }
    } else if (v === CHONG) {
      for (let i = 0; i < 3; i++) for (let k = 0; k < 11; k++) ho(k > 7 ? '#f4efe0' : k > 3 ? '#a89070' : '#5a4434', x + i * 5 + 0.5 + k * 0.18, y + 15 - k, Math.max(0.5, 4.5 - k * 0.4), 1);
    }
  }
  for (let ty = 0; ty < hang; ty++) for (let tx = 0; tx < cot; tx++) if (M.xich[ty * cot + tx]) {
    const x = tx * O + 8;
    const day = M.ai.canh === 'rung' || M.ai.canh === 'dam' || M.ai.canh === 'deo';
    for (let y = 0; y < O; y += 5) {
      const yy = ty * O + y;
      if (day) { ho('#0b0816', x - 2.5, yy, 5, 6); ho('#4a7a3c', x - 1.5, yy, 3, 6); ho('#7ab050', x - 1.5, yy, 1, 6); if (y === 5) { ho('#6a9c44', x + 1.5, yy, 4, 2); ho('#5a8c3c', x - 5, yy + 3, 4, 2); } } else { ho('#0b0816', x - 3, yy, 6, 6); ho(y % 10 ? '#8a7a7c' : '#c8bcc4', x - 2, yy + 0.5, 4, 5); ho('#1a1420', x - 0.5, yy + 1.5, 1, 3); }
    }
  }
}

// ---------- cảnh xa: trời + 2 lớp bóng + 1 lớp gần, vẽ sẵn theo từng kiểu ----------
const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
const rgbArr = (h) => [1, 3, 5].map((i) => parseInt(h.substr(i, 2), 16));
function bauTroi(w, h, c1, c2, c3) {
  const [cv, g] = IK.tam(w, h);
  const moc = [[0, rgbArr(c1)], [0.55, rgbArr(c2)], [0.9, rgbArr(c3)], [1, rgbArr(IK.pha(c3, c1, 0.5))]];
  const anh = g.createImageData(w, h);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const k = IK.kep(y / h + (BAYER[(y & 3) * 4 + (x & 3)] / 16 - 0.5) * 0.07, 0, 1);
    let i = 1; while (i < moc.length - 1 && moc[i][0] < k) i++;
    const [a, ca] = moc[i - 1], [b, cb] = moc[i], m = Math.round((k - a) / (b - a) * 6) / 6;
    const p = (y * w + x) * 4;
    for (let c = 0; c < 3; c++) anh.data[p + c] = ca[c] + (cb[c] - ca[c]) * m;
    anh.data[p + 3] = 255;
  }
  g.putImageData(anh, 0, 0);
  return cv;
}
// mỗi kiểu vẽ một lớp: g, rộng, đáy, màu, viền, ngẫu nhiên
const HINH = {
  nui(g, w, day, cao, mau, vien, nn) {
    const pha = [nn() * 9, nn() * 9, nn() * 9];
    for (let x = 0; x < w; x += 2) {
      const y = Math.round((day - cao * (0.55 + Math.sin(x / 130 + pha[0]) * 0.3 + Math.sin(x / 47 + pha[1]) * 0.14 + Math.abs(Math.sin(x / 19 + pha[2])) * 0.06)) / 2) * 2;
      g.fillStyle = mau; g.fillRect(x, y, 2, 600); g.fillStyle = vien; g.fillRect(x, y, 2, 2);
    }
  },
  cay(g, w, day, cao, mau, vien, nn) { // cổ thụ tán tròn
    for (let x = -20; x < w; x += 50 + nn() * 80) {
      const c = cao * (0.6 + nn() * 0.6), t = 7 + nn() * 9;
      g.fillStyle = mau; g.fillRect(x - t / 2, day - c, t, c + 200);
      for (let i = 0; i < 9; i++) { const rx = x + (nn() - 0.5) * 70, ry = day - c + (nn() - 0.5) * 34, r = 14 + nn() * 20; g.fillStyle = mau; g.beginPath(); g.arc(rx, ry, r, 0, 7); g.fill(); g.fillStyle = vien; g.fillRect(rx - r * 0.6, ry - r, r, 2); }
      g.strokeStyle = mau; g.lineWidth = 2; for (let i = 0; i < 4; i++) { const lx = x + (nn() - 0.5) * 60; g.beginPath(); g.moveTo(lx, day - c); g.quadraticCurveTo(lx + 4, day - c * 0.6, lx + (nn() - 0.5) * 8, day - c * (0.3 + nn() * 0.4)); g.stroke(); }
    }
  },
  nha(g, w, day, cao, mau, vien, nn) { // đình làng mái cong, cau
    for (let x = 10; x < w; x += 110 + nn() * 90) {
      const rong = 60 + nn() * 50, c = cao * (0.3 + nn() * 0.3);
      g.fillStyle = mau; g.fillRect(x, day - c, rong, c + 200);
      g.beginPath(); g.moveTo(x - 18, day - c + 4); g.quadraticCurveTo(x, day - c - 6, x + 10, day - c - 24); g.lineTo(x + rong - 10, day - c - 24); g.quadraticCurveTo(x + rong, day - c - 6, x + rong + 18, day - c + 4); g.fill();
      g.fillStyle = vien; g.fillRect(x + 10, day - c - 25, rong - 20, 2); g.fillRect(x - 18, day - c + 2, 8, 2); g.fillRect(x + rong + 10, day - c + 2, 8, 2);
      g.fillStyle = '#c8783c'; if (nn() < 0.6) g.fillRect(x + rong * 0.3, day - c + 14, 8, 10);
      const cx = x + rong + 34; g.fillStyle = mau; g.fillRect(cx, day - cao * 0.8, 3, cao); for (let i = 0; i < 7; i++) { g.strokeStyle = mau; g.lineWidth = 3; g.beginPath(); g.moveTo(cx + 1, day - cao * 0.8); g.quadraticCurveTo(cx + (i - 3) * 9, day - cao * 0.8 - 14, cx + (i - 3) * 16, day - cao * 0.8 + 6); g.stroke(); }
    }
  },
  vach(g, w, day, cao, mau, vien, nn) { // cột đá dựng đứng
    for (let x = -30; x < w; x += 46 + nn() * 80) {
      const rong = 22 + nn() * 44, c = cao * (0.5 + nn());
      g.fillStyle = mau; g.beginPath(); g.moveTo(x, day + 200); g.lineTo(x + rong * 0.1, day - c * 0.7); g.lineTo(x + rong * 0.35, day - c); g.lineTo(x + rong * 0.8, day - c * 0.92); g.lineTo(x + rong, day + 200); g.fill();
      g.fillStyle = vien; g.fillRect(x + rong * 0.35, day - c, rong * 0.4, 2); for (let i = 0; i < 5; i++) g.fillRect(x + rong * (0.2 + nn() * 0.6), day - c * nn() * 0.8, 1.5, 6 + nn() * 16);
    }
  },
  lau(g, w, day, cao, mau, vien, nn) { // lau sậy và cây chết
    for (let x = 0; x < w; x += 5 + nn() * 7) { const c = cao * (0.2 + nn() * 0.35); g.fillStyle = mau; g.fillRect(x, day - c, 1.5, c + 200); if (nn() < 0.3) { g.fillStyle = vien; g.fillRect(x - 1, day - c - 7, 3, 8); } }
    for (let x = 30; x < w; x += 190 + nn() * 140) { g.strokeStyle = mau; g.lineWidth = 7; g.beginPath(); g.moveTo(x, day + 40); g.quadraticCurveTo(x - 10, day - cao * 0.5, x + 8, day - cao); g.stroke(); g.lineWidth = 3; for (let i = 0; i < 5; i++) { const y = day - cao * (0.4 + i * 0.13); g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + (i % 2 ? 26 : -26), y - 6, x + (i % 2 ? 36 : -36), y - 26); g.stroke(); } }
  },
  thuyen(g, w, day, cao, mau, vien, nn) { // bờ sông, cột thuyền, sóng
    for (let x = 0; x < w; x += 120 + nn() * 130) { g.fillStyle = mau; g.beginPath(); g.moveTo(x, day - 18); g.quadraticCurveTo(x + 40, day + 14, x + 90, day - 18); g.lineTo(x + 76, day + 6); g.lineTo(x + 14, day + 6); g.fill(); g.fillRect(x + 42, day - cao * 0.8, 3, cao * 0.8); g.beginPath(); g.moveTo(x + 45, day - cao * 0.78); g.quadraticCurveTo(x + 84, day - cao * 0.55, x + 45, day - cao * 0.28); g.fill(); g.fillStyle = vien; g.fillRect(x + 4, day - 18, 82, 1.5); }
    for (let y = 0; y < 5; y++) for (let x = (y % 2) * 14; x < w; x += 28) { g.strokeStyle = vien; g.lineWidth = 1; g.beginPath(); g.arc(x, day + 10 + y * 9, 9, Math.PI * 1.15, Math.PI * 1.85); g.stroke(); }
    g.fillStyle = mau; g.fillRect(0, day + 34, w, 200);
  },
  song_(g, w, day, cao, mau, vien, nn) { // sóng biển cuộn kiểu Đông Hồ
    g.fillStyle = mau; g.fillRect(0, day - cao * 0.2, w, 300);
    for (let x = 0; x < w; x += 46) { const c = cao * (0.2 + nn() * 0.3); g.fillStyle = mau; g.beginPath(); g.moveTo(x - 24, day - cao * 0.2); g.quadraticCurveTo(x, day - cao * 0.2 - c, x + 22, day - cao * 0.2 - c * 0.7); g.quadraticCurveTo(x + 8, day - cao * 0.2 - c * 0.5, x + 26, day - cao * 0.2); g.fill(); g.strokeStyle = vien; g.lineWidth = 1.5; g.beginPath(); g.moveTo(x - 24, day - cao * 0.2); g.quadraticCurveTo(x, day - cao * 0.2 - c, x + 22, day - cao * 0.2 - c * 0.7); g.stroke(); }
  },
  luaTre(g, w, day, cao, mau, vien, nn) { // cờ trận, giáo, tre cháy
    for (let x = 0; x < w; x += 22 + nn() * 46) { const c = cao * (0.4 + nn() * 0.6); g.fillStyle = mau; g.fillRect(x, day - c, 2.5, c + 200); if (nn() < 0.3) { g.beginPath(); g.moveTo(x + 2, day - c); g.lineTo(x + 30, day - c + 8 + nn() * 8); g.lineTo(x + 18, day - c + 16); g.lineTo(x + 28, day - c + 26); g.lineTo(x + 2, day - c + 24); g.fill(); g.fillStyle = vien; g.fillRect(x + 2, day - c, 24, 1.5); } else { g.beginPath(); g.moveTo(x - 3, day - c); g.lineTo(x + 1, day - c - 10); g.lineTo(x + 5, day - c); g.fill(); } }
    g.fillStyle = mau; g.fillRect(0, day - 10, w, 300);
  },
  thanh(g, w, day, cao, mau, vien, nn) { // tường thành xoáy ốc và vọng gác
    for (let x = 0; x < w; x += 20) { g.fillStyle = mau; g.fillRect(x, day - cao * 0.4 - 9, 13, 12); g.fillStyle = vien; g.fillRect(x, day - cao * 0.4 - 9, 13, 1.5); }
    g.fillStyle = mau; g.fillRect(0, day - cao * 0.4, w, 300);
    for (let x = 60; x < w; x += 230 + nn() * 120) { const c = cao * (0.8 + nn() * 0.3); g.fillStyle = mau; g.fillRect(x, day - c, 46, c); g.beginPath(); g.moveTo(x - 16, day - c + 2); g.quadraticCurveTo(x + 23, day - c - 8, x + 23, day - c - 28); g.quadraticCurveTo(x + 23, day - c - 8, x + 62, day - c + 2); g.fill(); g.fillStyle = vien; g.fillRect(x - 16, day - c, 78, 2); g.fillStyle = '#d8883c'; g.fillRect(x + 18, day - c + 16, 10, 12); }
    g.fillStyle = vien; for (let y = 0; y < 60; y += 11) for (let x = (y % 2) * 17; x < w; x += 34) g.fillRect(x, day - cao * 0.4 + 10 + y, 18, 1);
  },
  dong(g, w, day, cao, mau, vien, nn) { // thạch nhũ trên dưới
    for (let x = 0; x < w; x += 16 + nn() * 34) { const c = 20 + nn() * cao * 0.7, r = 7 + nn() * 14; g.fillStyle = mau; g.beginPath(); g.moveTo(x - r, 0); g.lineTo(x, c); g.lineTo(x + r, 0); g.fill(); g.beginPath(); g.moveTo(x - r + 9, day + 30); g.lineTo(x + 9, day - c * 0.6); g.lineTo(x + r + 9, day + 30); g.fill(); g.fillStyle = vien; g.fillRect(x, c - 8, 1.5, 8); }
    g.fillStyle = mau; g.fillRect(0, day + 24, w, 300);
  },
  mo(g, w, day, cao, mau, vien, nn) { // gò mối, bia, cây khô
    HINH.lau(g, w, day, cao * 0.7, mau, vien, nn);
    for (let x = 10; x < w; x += 40 + nn() * 60) { g.fillStyle = mau; if (nn() < 0.5) { const c = 14 + nn() * 18; g.fillRect(x, day - c, 12, c); g.beginPath(); g.arc(x + 6, day - c, 6, Math.PI, 0); g.fill(); g.fillStyle = vien; g.fillRect(x + 3, day - c + 3, 6, 1); g.fillRect(x + 5, day - c + 5, 2, 7); } else { g.beginPath(); g.ellipse(x + 10, day, 18 + nn() * 14, 10 + nn() * 12, 0, Math.PI, 0); g.fill(); } }
    g.fillStyle = mau; g.fillRect(0, day, w, 300);
  },
  cauAm(g, w, day, cao, mau, vien, nn) { // cầu vòm, đèn lồng trắng
    for (let x = 0; x < w; x += 190) { g.strokeStyle = mau; g.lineWidth = 16; g.beginPath(); g.arc(x + 95, day + 40, 92, Math.PI * 1.08, Math.PI * 1.92); g.stroke(); g.strokeStyle = vien; g.lineWidth = 1.5; g.beginPath(); g.arc(x + 95, day + 40, 101, Math.PI * 1.1, Math.PI * 1.9); g.stroke(); g.fillStyle = mau; for (let i = 0; i < 9; i++) g.fillRect(x + 12 + i * 21, day - 56 - Math.sin((i / 8) * Math.PI) * 22, 3, 18); g.fillRect(x + 92, day - cao, 4, cao - 40); g.fillStyle = '#d8e0c8'; g.fillRect(x + 89, day - cao + 6, 10, 12); }
    g.fillStyle = mau; g.fillRect(0, day + 20, w, 300);
  },
  diaNguc(g, w, day, cao, mau, vien, nn) { // cột đồng, xích, ngai
    for (let x = 30; x < w; x += 90 + nn() * 60) { const c = cao * (0.9 + nn() * 0.6); g.fillStyle = mau; g.fillRect(x, day - c, 20, c + 200); g.fillRect(x - 5, day - c, 30, 8); g.fillStyle = vien; for (let y = day - c + 14; y < day; y += 20) g.fillRect(x, y, 20, 2); g.strokeStyle = mau; g.lineWidth = 2.5; g.beginPath(); g.moveTo(x + 24, day - c + 6); g.quadraticCurveTo(x + 55, day - c + 60, x + 92, day - c + 10); g.stroke(); }
    g.fillStyle = mau; g.fillRect(0, day - 8, w, 300);
  },
  trang(g, w, day, cao, mau, vien, nn) { // trang giấy bay và dòng mực
    for (let i = 0; i < w / 26; i++) { const x = nn() * w, y = day - nn() * cao * 1.6, r = 8 + nn() * 22; g.save(); g.translate(x, y); g.rotate((nn() - 0.5) * 1.4); g.fillStyle = mau; g.fillRect(-r / 2, -r * 0.7, r, r * 1.4); g.fillStyle = vien; for (let k = 0; k < 4; k++) g.fillRect(-r / 2 + 3, -r * 0.5 + k * r * 0.28, r * (0.3 + nn() * 0.4), 1); g.restore(); }
    HINH.nui(g, w, day + 16, cao * 0.5, mau, vien, nn);
  },
};
const CANH = { rung: ['nui', 'cay', 'cay'], lang: ['nui', 'nha', 'nha'], deo: ['nui', 'vach', 'cay'], vach: ['nui', 'vach', 'vach'], dam: ['nui', 'lau', 'lau'], song: ['nui', 'cay', 'thuyen'], bien: ['nui', 'vach', 'song_'], nuiTan: ['nui', 'nui', 'song_'], chienTruong: ['nui', 'luaTre', 'luaTre'], thanh: ['nui', 'thanh', 'thanh'], hang: ['dong', 'dong', 'dong'], mo: ['nui', 'mo', 'mo'], naiHa: ['nui', 'cauAm', 'cauAm'], diaNguc: ['nui', 'diaNguc', 'diaNguc'], nghien: ['nui', 'trang', 'trang'] };
let K = null;
function taoCanh(M) {
  const ai = M.ai, mau = ai.mau, nn = IK.hatGiong(ai.so * 131 + 7);
  const rong = 900 * S, cao = 216 * S;
  const lop = (kieu, i, m, v, day, c) => {
    const [cv, g] = IK.tam(rong, cao);
    g.scale(S, S);
    HINH[kieu](g, 900, day, c, m, v, nn);
    g.setTransform(1, 0, 0, 1, 0, 0);
    const s = g.createLinearGradient(0, cao * 0.35, 0, cao);
    s.addColorStop(0, `rgba(${IK.rgb(mau[2])},0)`); s.addColorStop(1, `rgba(${IK.rgb(mau[2])},${[0.45, 0.28, 0.14][i]})`);
    g.globalCompositeOperation = 'source-atop'; g.fillStyle = s; g.fillRect(0, 0, rong, cao);
    return cv;
  };
  const k = CANH[ai.canh] || CANH.rung;
  const sao = []; for (let i = 0; i < 90; i++) sao.push([nn(), nn() * 0.55, nn() < 0.1 ? 1.5 : 1, nn() * 9]);
  const truoc = []; for (let x = 60; x < M.rong * 1.5; x += 130 + nn() * 200) truoc.push([x, nn() * 9, 18 + nn() * 26]);
  const cu = K;
  K = {
    ai, sao, truoc,
    troi: bauTroi(480, 216, mau[0], mau[1], mau[2]),
    xa: lop(k[0], 0, mau[3], IK.pha(mau[3], mau[2], 0.45), 150, 80),
    giua: lop(k[1], 1, mau[4], IK.pha(mau[4], mau[2], 0.3), 176, 90),
    gan: lop(k[2], 2, mau[5], IK.pha(mau[5], mau[2], 0.2), 204, 66),
  };
  if (cu) for (const c of [cu.troi, cu.xa, cu.giua, cu.gan, cu.toi]) if (c) c.width = c.height = 0; // trả bộ nhớ hình của map cũ
}
function veSau(g, cam, camY, t, W) {
  const H = 216, ai = K.ai;
  g.drawImage(K.troi, 0, 0, K.troi.width, H, 0, 0, W, H);
  if (ai.canh !== 'hang') {
    g.fillStyle = '#e6dcff';
    for (const [x, y, c, p] of K.sao) { g.globalAlpha = 0.3 + 0.55 * Math.abs(Math.sin(t * 1.3 + p)); g.fillRect((((x * 560 - cam * 0.03) % 560) + 560) % 560, y * H, c, c); }
    g.globalAlpha = 1;
    const tx = W * 0.72 - cam * 0.02;
    const trang = ai.canh === 'diaNguc' ? '#ff6a3a' : ai.canh === 'nghien' ? '#b898ff' : ai.canh === 'naiHa' ? '#ff9a9a' : '#fff0cc';
    IK.quang(g, tx, 46, 80, IK.rgb(trang), 0.3);
    g.fillStyle = trang; g.beginPath(); g.arc(tx, 46, 19, 0, 7); g.fill();
    g.fillStyle = 'rgba(160,120,90,.28)'; for (const [x, y, r] of [[-6, -5, 4], [5, 5, 6], [3, -9, 3]]) { g.beginPath(); g.arc(tx + x, 46 + y, r, 0, 7); g.fill(); }
    for (let i = 0; i < 5; i++) { // mây kiểu Đông Hồ
      const x = (((i * 167 - t * (3 + i % 3) - cam * 0.06) % 760) + 760) % 760 - 120, y = 22 + (i * 31) % 66;
      g.globalAlpha = 0.28; g.fillStyle = IK.pha(ai.mau[2], '#ffffff', 0.25);
      for (let j = 0; j < 6; j++) g.fillRect(x + Math.abs(j - 3) * 9, y + j * 2, 80 - Math.abs(j - 3) * 18, 2);
    }
    g.globalAlpha = 1;
  }
  const lop = (cv, he, heY) => {
    const w = 900, x = ((cam * he) % w + w) % w, y = Math.round(-camY * heY);
    g.drawImage(cv, 0, 0, cv.width, cv.height, -x, y, w, 216);
    if (x > w - W) g.drawImage(cv, 0, 0, cv.width, cv.height, w - x, y, w, 216);
  };
  lop(K.xa, 0.1, 0.02); lop(K.giua, 0.24, 0.04);
  for (let i = 0; i < 4; i++) IK.quang(g, ((i * 173 - cam * 0.35 + t * 5) % 700 + 700) % 700 - 100, 150 + (i % 2) * 14, 70, IK.rgb(ai.mau[2]), 0.1);
  lop(K.gan, 0.42, 0.06);
}
function veTruoc(g, cam, t, W) {
  const H = 216, c = K.ai.canh;
  g.fillStyle = '#05030a';
  if (c !== 'hang' && c !== 'thanh') for (const [x, p, cao] of K.truoc) {
    const sx = x - cam * 1.35;
    if (sx < -40 || sx > W + 40) continue;
    g.globalAlpha = 0.7;
    for (let j = -3; j <= 3; j++) { const h = cao - Math.abs(j) * 4; for (let i = 0; i < h; i += 2) g.fillRect(sx + j * 4 + (i / h) ** 2 * (Math.sin(t * 1.5 + p + j) * 4 + j * 3), H - i, i > h * 0.6 ? 1.5 : 2.5, 2); }
  }
  g.globalAlpha = 1;
  // thời tiết riêng từng cảnh
  const roi = { rung: ['#6ac070', 16, 12], lang: ['#c8a060', 10, 9], deo: ['#e8884a', 18, 22], vach: ['#f4f0e8', 14, 40], dam: ['#c8e0d8', 8, 5], song: ['#80a8d8', 26, 120], bien: ['#d0f0ff', 16, 60], nuiTan: ['#90b8f0', 50, 180], chienTruong: ['#ff9a4a', 26, -24], thanh: ['#c8b0a0', 10, 14], hang: ['#908898', 8, 40], mo: ['#e8e0c0', 14, 10], naiHa: ['#ff5a70', 18, 14], diaNguc: ['#ff7a2a', 34, -30], nghien: ['#a89cf8', 30, -12] }[c];
  if (roi && IK.hieuUng() !== 0) {
    const [mau, so, v] = roi, mua = c === 'nuiTan' || c === 'song';
    g.fillStyle = mau;
    for (let i = 0; i < so; i++) {
      const x = ((i * 91 - cam * 1.1 - t * (mua ? 30 : 14 + i % 5 * 4)) % (W + 40) + W + 40) % (W + 40) - 20;
      const y = ((i * 53 + t * (v + i % 4 * Math.abs(v) * 0.2)) % H + H) % H;
      const lat = Math.sin(t * 4 + i);
      g.globalAlpha = mua ? 0.35 : 0.65;
      if (mua) g.fillRect(x, y, 0.7, 7); else g.fillRect(x + lat * 3, y, lat > 0 ? 2.5 : 1.5, lat > 0 ? 1.5 : 2);
    }
    g.globalAlpha = 1;
  }
  if (!K.toi || K.toiW !== W) {
    const [cv, q] = IK.tam(W, H);
    const s = q.createRadialGradient(W / 2, H / 2, H * 0.45, W / 2, H / 2, W * 0.66);
    s.addColorStop(0, 'rgba(4,2,12,0)'); s.addColorStop(1, 'rgba(4,2,12,.6)');
    q.fillStyle = s; q.fillRect(0, 0, W, H);
    K.toi = cv; K.toiW = W;
  }
  g.drawImage(K.toi, 0, 0);
}

const vang = new Map();
IK.quang = (g, x, y, r, mau, do_ = 1) => { // vầng sáng cộng màu
  let c = vang.get(mau);
  if (!c) {
    const [cv, q] = IK.tam(128, 128);
    const s = q.createRadialGradient(64, 64, 0, 64, 64, 64);
    s.addColorStop(0, `rgba(${mau},1)`); s.addColorStop(0.35, `rgba(${mau},.38)`); s.addColorStop(1, `rgba(${mau},0)`);
    q.fillStyle = s; q.fillRect(0, 0, 128, 128);
    vang.set(mau, (c = cv));
  }
  g.globalCompositeOperation = 'lighter';
  g.globalAlpha = IK.kep(do_, 0, 1);
  g.drawImage(c, x - r, y - r, r * 2, r * 2);
  g.globalAlpha = 1;
  g.globalCompositeOperation = 'source-over';
};

function veKhe(M, cv) {
  const g = cv.getContext('2d'), mau = M.ai.mau, nn = IK.hatGiong(M.ai.so * 331 + M.so);
  g.setTransform(S, 0, 0, S, 0, 0);
  for (const k of M.khe) {
    g.fillStyle = 'rgba(2,1,8,.55)'; g.fillRect(k.x0, k.tran, k.x1 - k.x0, O);
    g.fillStyle = mau[8];
    for (let x = k.x0; x < k.x1; x += 3) g.fillRect(x, k.tran, 2, 1 + (nn() * 4 | 0));
    g.fillStyle = IK.pha(mau[7], '#ffffff', 0.5);
    for (const [x, d] of [[k.x0 - 7, 1], [k.x1 + 7, -1]]) for (let i = 0; i < 2; i++) for (let j = -3; j <= 3; j++) g.fillRect(x + d * (i * 4 - Math.abs(j)), k.tran + 8 + j, 1.5, 1);
  }
}
IK.World = { tao: taoChac, veGach: (M, cv) => { veGach(M, cv); veKhe(M, cv); }, taoCanh, veSau, veTruoc, diDuoc, DAT, SAN, CHONG, NUOC, PHONG };
})();
