// Bản đồ ô gạch nhiều tầng. Mỗi ván: đi ngẫu nhiên trên lưới 6 cột x 3 tầng để ra đường chính,
// gắn thêm vài phòng nhánh có rương, cuối đường là đầm trùm. Phòng nào cũng chừa sẵn cửa nên luôn đi được.
(() => {
'use strict';
const O = 16, RC = 20, RH = 12, COT = 8, TANG = 3; // cỡ ô, cỡ phòng (ô), lưới phòng
const DAT = 1, SAN_GO = 2, CHONG = 3;

// '#' đá, '-' sàn gỗ (nhảy xuyên lên được, bấm xuống để thả người), '^' chông, b bọ, q quạ, R rương
const MAU_PHONG = {
  dau: { ten: 'Cổng làng', o: ['', '', '', '', '', '', '.............----', '', '..............R', '....##', '####################', '####################'] },
  san: { ten: 'Sân rộng', o: ['', '', '', '....q.........q', '', '.........----', '...---........---', '', '', '......b.......b', '####################', '####################'] },
  bac: { ten: 'Bậc đá', o: ['', '', '........q', '', '', '.........b', '.......------', '....###......###', '....###......###', '..b.###...b..###', '####################', '####################'] },
  ham: { ten: 'Hầm thấp', o: ['', '..################', '..################', '..################', '...##############', '....####....####', '', '', '', '.....b.....b..b', '####################', '####################'] },
  chong: { ten: 'Hố chông', o: ['', '', '', '.........q', '', '', '.....---....---', '', '', '..................', '####^^^^####^^^^####', '####################'] },
  thap: { ten: 'Tháp gỗ', o: ['', '', '.............R', '............-----', '....q', '.......----', '..............q', '..----', '', '.........b..b', '####################', '####################'] },
  cot: { ten: 'Rừng cột', o: ['', '', '......q......q', '', '', '...##.........##', '...##...##....##', '...##...##....##', '...##...##....##', '...##.b.##..b.##', '####################', '####################'] },
  gac: { ten: 'Gác hai tầng', o: ['', '', '', '.......q', '', '.....b.....b', '..----------------', '', '', '....b.....b....b', '####################', '####################'] },
  cau: { ten: 'Cầu treo', o: ['', '', '....q.......q', '', '', '', '', '', '', '..---..--..--..---', '##^^^^^^^^^^^^^^^^##', '####################'] },
  hang: { ten: 'Hang đá', o: ['', '####....####....####', '##........##......##', '#..................#', '.......q', '....---.....---', '###..............###', '####............####', '.........##', '.....b...##...b', '####################', '####################'] },
  kho: { ten: 'Kho bí mật', o: ['', '', '', '', '', '.........R', '.......------', '', '...---......---', '.....b.......b', '####################', '####################'] },
  mieu: { ten: 'Miếu cổ', o: ['', '######........######', '###..............###', '', '', '', '', '.........R', '.......######', '.....##########', '####################', '####################'] },
};
const THUONG = ['san', 'bac', 'ham', 'chong', 'thap', 'cot', 'gac', 'cau', 'hang'];

const tron = (a) => { for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };

function duong() { // lưới phòng: khoá "cột,tầng" -> { cua: {L,R,U,D}, loai }
  const luoi = new Map();
  const them = (c, t, loai) => { const p = { c, t, loai, cua: {} }; luoi.set(`${c},${t}`, p); return p; };
  const noi = (a, b) => {
    if (b.c > a.c) { a.cua.R = b.cua.L = true; } else if (b.c < a.c) { a.cua.L = b.cua.R = true; }
    else if (b.t > a.t) { a.cua.D = b.cua.U = true; } else { a.cua.U = b.cua.D = true; }
  };
  let p = them(0, Math.random() * TANG | 0, 'dau'), doc = 0;
  const chinh = [p];
  while (p.c < 5) {
    const huong = tron([-1, 1]).find((d) => p.t + d >= 0 && p.t + d < TANG && !luoi.has(`${p.c},${p.t + d}`));
    const len = huong && doc < 2 && Math.random() < (doc ? 0.35 : 0.7);
    const q = len ? them(p.c, p.t + huong) : them(p.c + 1, p.t);
    doc = len ? doc + 1 : 0;
    noi(p, q); chinh.push(q); p = q;
  }
  const cuoi = them(6, p.t, 'trum');
  noi(p, cuoi);
  let nhanh = 0;
  for (const a of tron(chinh.slice(1, -1))) {
    if (nhanh >= 3) break;
    for (const [dc, dt] of tron([[0, 1], [0, -1], [1, 0], [-1, 0]])) {
      const c = a.c + dc, t = a.t + dt;
      if (c < 0 || c > 5 || t < 0 || t >= TANG || luoi.has(`${c},${t}`)) continue;
      noi(a, them(c, t, nhanh % 2 ? 'mieu' : 'kho')); nhanh++; break;
    }
  }
  let bai = [];
  for (const q of luoi.values()) if (!q.loai) { if (!bai.length) bai = tron([...THUONG]); q.loai = bai.pop(); }
  return { luoi, cuoi };
}

function tao() {
  const { luoi, cuoi } = duong();
  const cot = COT * RC, hang = TANG * RH;
  const o = new Uint8Array(cot * hang).fill(DAT), xich = new Uint8Array(cot * hang);
  const M = { cot, hang, rong: cot * O, cao: hang * O, o, xich, phong: [], quai: [], ruong: [], den: [] };
  const dat = (x, y, v) => { if (x >= 0 && y >= 0 && x < cot && y < hang) o[y * cot + x] = v; };

  for (const p of luoi.values()) {
    if (p.loai === 'trum') continue;
    const m = MAU_PHONG[p.loai], x0 = p.c * RC, y0 = p.t * RH, C = p.cua;
    const phong = { c: p.c, t: p.t, ten: m.ten, x0: x0 * O, y0: y0 * O, x1: (x0 + RC) * O, y1: (y0 + RH) * O, cua: C, ben: 1 };
    M.phong.push(phong);
    const g = [];
    for (let y = 0; y < RH; y++) g.push([...(m.o[y] || '').padEnd(RC, '.').slice(0, RC)]);
    for (let x = 0; x < RC; x++) if (p.t > 0) g[0][x] = '#';
    for (let y = 0; y < RH - 2; y++) { g[y][0] = '#'; g[y][RC - 1] = '#'; }
    for (const [co, x] of [[C.L, 0], [C.R, RC - 1]]) if (co) for (let y = 7; y < 10; y++) g[y][x] = '.';
    // chừa lối ngay sau cửa
    for (const [co, x] of [[C.L, 1], [C.R, RC - 2]]) if (co) for (let y = 7; y < 10; y++) if (g[y][x] === '#') g[y][x] = '.';
    if (C.U) for (let y = 0; y < 10; y++) for (let x = 8; x <= 10; x++) if (g[y][x] === '#') g[y][x] = '.';
    if (C.U) for (let x = 8; x <= 10; x++) if (g[10][x] === '^') g[10][x] = '#'; // chân dây không có chông
    if (C.D) for (let x = 8; x <= 11; x++) { g[10][x] = '-'; g[11][x] = '.'; for (let y = 1; y < 10; y++) if (g[y][x] === '#') g[y][x] = '-'; }
    for (let y = 0; y < RH; y++) for (let x = 0; x < RC; x++) {
      const ch = g[y][x], tx = x0 + x, ty = y0 + y;
      dat(tx, ty, ch === '#' ? DAT : ch === '-' ? SAN_GO : ch === '^' ? CHONG : 0);
      const at = { x: tx * O + 8, y: (ty + 1) * O };
      if (ch === 'b') M.quai.push({ loai: 'bo', ...at });
      if (ch === 'q') M.quai.push({ loai: 'qua', x: at.x, y: at.y });
      if (ch === 'R') M.ruong.push(at);
    }
    // xích nối tầng: cột thứ 9 của phòng
    if (C.U) for (let y = 0; y < 10; y++) xich[(y0 + y) * cot + x0 + 9] = 1;
    if (C.D) for (let y = 10; y < 12; y++) xich[(y0 + y) * cot + x0 + 9] = 1;
    M.den.push({ x: (x0 + 4) * O, y: (y0 + (p.t ? 1 : 3)) * O });
    if (p.loai === 'dau') M.vao = { x: (x0 + 4) * O, y: (y0 + 9) * O };
  }

  // đầm trùm: rộng gấp đôi
  const x0 = cuoi.c * RC, y0 = cuoi.t * RH, rong = RC * 2;
  for (let y = 0; y < RH; y++) for (let x = 0; x < rong; x++) {
    const tuong = y >= 10 || (x === 0 && !(y >= 7)) || x === rong - 1 || (y === 0 && cuoi.t > 0);
    const go = y === 6 && ((x >= 7 && x <= 11) || (x >= 27 && x <= 31));
    dat(x0 + x, y0 + y, tuong ? DAT : go ? SAN_GO : 0);
  }
  M.trum = { x0: x0 * O, x1: (x0 + rong) * O - O, san: (y0 + 10) * O };
  M.phong.push({ c: 6, t: cuoi.t, ten: 'Đầm Bọ Chúa', x0: x0 * O, y0: y0 * O, x1: (x0 + rong) * O, y1: (y0 + RH) * O, cua: cuoi.cua, ben: 2 });
  M.quai.push({ loai: 'chua', x: M.trum.x1 - 150, y: M.trum.san });
  M.den.push({ x: M.trum.x0 + 90, y: (y0 + 2) * O }, { x: M.trum.x1 - 130, y: (y0 + 2) * O });
  return M;
}

// vẽ sẵn cả bản đồ một lần (độ phân giải gấp đôi)
function ve(M, S, cv) {
  cv.width = M.rong * S; cv.height = M.cao * S;
  const g = cv.getContext('2d');
  g.setTransform(S, 0, 0, S, 0, 0);
  const ho = (c, x, y, w, h) => { g.fillStyle = c; g.fillRect(x, y, w, h); };
  let hat = 12345;
  const nn = () => (hat = (hat * 16807) % 2147483647) / 2147483647;
  for (const p of M.phong) { // tường nền phía sau mỗi phòng
    const rong = p.x1 - p.x0, cao = p.y1 - p.y0;
    for (let y = 0; y < cao; y += 8) for (let x = (y / 8 % 2) * -8; x < rong; x += 16) {
      const lung = p.t === 0 && y < 70 + Math.sin((p.x0 + x) / 37) * 24; // tầng trên hở trời
      if (lung) continue;
      ho(nn() < 0.5 ? '#171231' : '#1a1537', p.x0 + Math.max(0, x), p.y0 + y, Math.min(15, rong - x), 7);
    }
    for (let x = 40; x < rong - 30; x += 92) { // cột và cửa sổ trăng
      ho('#221b45', p.x0 + x, p.y0 + (p.t ? 0 : 84), 10, cao - (p.t ? 0 : 84)); ho('#342a63', p.x0 + x, p.y0 + (p.t ? 0 : 84), 2, cao - (p.t ? 0 : 84));
      if (p.t && x + 60 < rong) {
        const wx = p.x0 + x + 38, wy = p.y0 + 44;
        ho('#2c2454', wx - 2, wy - 2, 22, 32); ho('#3c2c60', wx, wy, 18, 28); ho('#6a4a80', wx + 2, wy + 14, 14, 12); ho('#171231', wx + 8, wy, 2, 28); ho('#171231', wx, wy + 12, 18, 2);
      }
    }
  }
  const { cot, hang, o } = M;
  const lay = (x, y) => (x < 0 || y < 0 || x >= cot || y >= hang ? DAT : o[y * cot + x]);
  for (let ty = 0; ty < hang; ty++) for (let tx = 0; tx < cot; tx++) {
    const v = lay(tx, ty), x = tx * O, y = ty * O;
    if (v === DAT) {
      const ho_ = (dx, dy) => lay(tx + dx, ty + dy) !== DAT;
      const ria = ho_(0, -1) || ho_(0, 1) || ho_(-1, 0) || ho_(1, 0) || ho_(-1, -1) || ho_(1, -1);
      if (!ria) { ho('#08060f', x, y, O, O); if (nn() < 0.08) ho('#120e22', x + nn() * 12, y + nn() * 12, 3, 2); continue; }
      ho('#2a2249', x, y, O, O);
      ho('#372d60', x, y, 8 + (ty % 2) * 7, 7); ho('#322956', x + (ty % 2) * 8 + 1, y + 8, 7, 7);
      ho('#140f27', x, y + 7, O, 1); ho('#140f27', x + (ty % 2 ? 7 : 9), y, 1, 7); ho('#140f27', x + (ty % 2 ? 1 : 3), y + 8, 1, 8); ho('#140f27', x, y + 15, O, 1);
      for (let i = 0; i < 3; i++) ho(nn() < 0.5 ? '#1c1636' : '#463a74', x + nn() * 13, y + nn() * 13, 2, 1);
      if (ho_(0, -1)) { // mặt đứng được: viền sáng, rêu, cỏ
        ho('#9d8ad8', x, y, O, 1.5); ho('#5a4a94', x, y + 1.5, O, 1.5); ho('#234656', x, y + 3, O, 1);
        for (let i = 0; i < O; i += 2) if (nn() < 0.35) { const c = 2 + nn() * 5; ho(c > 5 ? '#5aa090' : '#2d5a68', x + i, y - c, 1, c); if (nn() < 0.3) ho('#234656', x + i, y + 3, 1, 2 + nn() * 5); }
      }
      if (ho_(0, 1)) { ho('#0b0818', x, y + 14, O, 2); if (nn() < 0.3) { const c = 3 + nn() * 9; ho('#2a2249', x + 3 + nn() * 8, y + 16, 2, c); } }
      if (ho_(-1, 0)) ho('#6a58a8', x, y, 1.5, O);
      if (ho_(1, 0)) ho('#4a3c80', x + 14.5, y, 1.5, O);
    } else if (v === SAN_GO) {
      ho('#0b0816', x, y - 0.5, O, 7); ho('#5a3a5e', x + 0.5, y, 15, 5); ho('#b48ac0', x + 0.5, y, 15, 1); ho('#2e1e38', x + 3, y + 3, 9, 0.5); ho('#d8b060', x + 1.5, y + 2, 1, 1);
      if (tx % 3 === 0) ho('#3a2848', x + 6, y + 6, 2, 5);
    } else if (v === CHONG) {
      for (let i = 0; i < 3; i++) for (let k = 0; k < 11; k++) ho(k > 7 ? '#f4efe0' : k > 3 ? '#9a8cc8' : '#4a3a7a', x + i * 5 + 0.5 + k * 0.18, y + 15 - k, Math.max(0.5, 4.5 - k * 0.4), 1);
    }
  }
  for (let ty = 0; ty < hang; ty++) for (let tx = 0; tx < cot; tx++) if (M.xich[ty * cot + tx]) {
    for (let y = 0; y < O; y += 5) { const x = tx * O + 8, yy = ty * O + y; ho('#0b0816', x - 3, yy, 6, 6); ho(y % 10 ? '#8a7a9c' : '#c2b4d4', x - 2, yy + 0.5, 4, 5); ho('#1a1430', x - 0.5, yy + 1.5, 1, 3); }
  }
}

window.BanDo = { tao, ve, O, DAT, SAN_GO, CHONG };
})();
