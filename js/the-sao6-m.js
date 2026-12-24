// Thẻ 6 sao châu Mỹ: Machu Picchu (tiếng Quechua: Machu Pikchu), Peru.
import { hash, dither, surface } from './canh.js';
import { W, H, tron, o, doan, lopVe, da, nui, tanLa, bauTroi, damMay, khung, canhSong } from './the-sao6-but.js';

const daXay = (x, y, sang) => {
  const hang = y >> 2, lech = x + (hang & 1) * 3;
  if ((y & 3) === 0 || lech % 6 === 0) return sang ? '#6c6064' : '#46404c';
  const n = hash((lech / 6) | 0, hang, 13) + dither(x, y) * 0.2;
  return sang ? (n > 0.66 ? '#dcd0bc' : n < 0.25 ? '#a89c94' : '#c4b6a6') : n > 0.66 ? '#8c8490' : n < 0.25 ? '#5c5666' : '#746c7a';
};

// nhà đá không mái, đầu hồi nhọn, cửa hình thang
function nha(s, x, day, w, h) {
  const nhon = tron(w * 0.34), hong = tron(w * 0.4);
  da(s, [[x + w, day], [x + w, day - h], [x + w + hong, day - h - 3], [x + w + hong, day - 3]], (a, b) => daXay(a, b, false));
  da(s, [[x, day], [x, day - h], [x + (w >> 1), day - h - nhon], [x + w, day - h], [x + w, day]], (a, b) => daXay(a, b, true));
  doan(s, x, day - h, x + (w >> 1), day - h - nhon, '#f0e8d4'); doan(s, x + (w >> 1), day - h - nhon, x + w, day - h, '#8c8078');
  const cua = (a, y, r, c) => { for (let j = 0; j < c; j++) s.rect(a - r + (j < c / 2 ? 1 : 0), y + j, r * 2 + (j < c / 2 ? -1 : 1), 1, '#241c28'); s.rect(a - r, y - 1, r * 2 + 1, 1, '#f0e8d4'); };
  if (w >= 14) { cua(x + (w >> 1), day - tron(h * 0.6), 2, tron(h * 0.6)); if (w >= 18) for (const k of [4, w - 4]) cua(x + k, day - h + 2, 1, 4); }
  else cua(x + (w >> 1), day - h + 3, 1, h - 3);
}

// ruộng bậc thang: tường đá bên dưới, cỏ bên trên
function bac(s, x0, x1, y, cao, lech = 0) {
  for (let x = x0; x <= x1; x++) {
    const top = tron(y + Math.sin(x / 26 + lech) * 3);
    for (let j = 0; j < 4; j++) s.set(x, top + j, j === 0 ? '#d4e878' : hash(x, top + j, 17) > 0.7 ? '#a8c848' : '#7ca438');
    for (let j = 4; j < cao; j++) s.set(x, top + j, j === cao - 1 ? '#2c3424' : daXay(x, top + j, x < 100));
  }
}

let luu;
function veTinh() {
  if (luu) return luu;
  const troi = bauTroi(['#1c4a8c', '#2c74b0', '#48a0c4', '#80c4c8', '#c0e0c0', '#f4ecb0', '#ffdc90'], {
    cao: 150, troi: [42, 52, 15, ['#ffe890', '#ffd23c', '#ffe878', '#fffbd0'], '#b4d8b8'],
    vet: [[92, 30, 62, '#70b4d0'], [120, 44, 50, '#b8e0e0'], [8, 90, 46, '#d8ecc8']],
  });
  const canh = surface(W, H);
  const dat = (s) => s.onto(canh);
  dat(lopVe((s) => nui(s, [[0, 100], [26, 82], [50, 112], [76, 120], [150, 104], [170, 74], [192, 90]], ['#4c6c94', '#5c80a0', '#7096a8', '#a8c8bc'], { hat: 3, suong: '#d8ecd8' })));
  // đỉnh Huayna Picchu dựng đứng
  dat(lopVe((s) => {
    nui(s, [[0, 156], [30, 138], [56, 150], [78, 112], [96, 60], [106, 36], [116, 44], [124, 74], [136, 82], [146, 76], [160, 122], [192, 134]], ['#163828', '#225040', '#306a4a', '#6ca45c'], { rung: 260, co: 5, hat: 6 });
    for (let i = 0; i < 60; i++) { const x = 92 + tron(hash(i, 71) * 40), y = 52 + tron(hash(i, 72) * 62); doan(s, x, y, x - 1, y + 3 + (i % 4), i % 2 ? '#8c9088' : '#5c6c68'); } // vách đá
  }, '#122c24'));
  // nền thành phố và ruộng bậc thang
  dat(lopVe((s) => {
    for (let x = 0; x < W; x++) for (let y = tron(146 + Math.sin(x / 30) * 4); y < H; y++) s.set(x, y, hash(x >> 1, y >> 1, 19) > 0.75 ? '#8cac40' : '#6c9434');
    for (let i = 0; i < 6; i++) bac(s, 0, 58 - i * 6, 142 + i * 11, 11, 1);
    for (let i = 0; i < 5; i++) bac(s, 140 + i * 5, W - 1, 148 + i * 11, 11, 4);
    bac(s, 52, 146, 158, 9, 2);
  }));
  dat(lopVe((s) => { // khu nhà đá, xa nhỏ gần to
    for (const [x, y, w, h] of [[62, 150, 10, 8], [78, 147, 11, 9], [94, 150, 9, 8], [108, 146, 12, 10], [126, 150, 10, 9]]) nha(s, x, y, w, h);
    for (const [x, y, w, h] of [[56, 172, 16, 12], [80, 168, 14, 11], [104, 174, 20, 15], [134, 170, 14, 11]]) nha(s, x, y, w, h);
    // đền Mặt Trời tường tròn
    da(s, [[92, 197], [92, 180], [98, 176], [112, 176], [118, 180], [118, 197]], (x, y) => daXay(x, y, x < 108));
    s.rect(101, 182, 8, 7, '#241c28'); s.rect(100, 180, 10, 2, '#f0e8d4');
  }, '#2c2430'));
  dat(lopVe((s) => {
    bac(s, 34, 164, 196, 12, 5); bac(s, 0, 190, 209, 14, 0);
    for (const [x, y, r] of [[8, 214, 11], [22, 220, 9], [180, 212, 12], [166, 220, 8], [190, 196, 8]]) tanLa(s, x, y, r, ['#14382c', '#245840', '#4c8c48']);
    for (let i = 0; i < 70; i++) { // hoa dại
      const x = tron(hash(i, 81) * 190), y = 212 + tron(hash(i, 82) * 10);
      s.set(x, y, ['#ff6c9c', '#ffd23c', '#ffffff'][i % 3]); s.set(x, y + 1, '#245840');
    }
  }));
  const tren = khung({ ten: 'Machu Pikchu', phong: 'Georgia, "Times New Roman", serif', be: ['#a05a14', '#80440e', '#62320a', '#b86c1c'], bong: '#200e00' });
  luu = { troi: troi.canvas(), canh: canh.canvas(), tren };
  return luu;
}

function lama(g, x, y, t, i, phai) { // lạc đà không bướu, thỉnh thoảng cúi gặm cỏ
  const cui = Math.sin(t * 0.8 + i * 2.6) > 0.3, d = phai ? 1 : -1;
  const o1 = (a, b, w, h, c) => { g.fillStyle = c; g.fillRect(phai ? x + a : x - a - w, y + b, w, h); };
  o1(0, 0, 11, 6, '#f4e8d0'); o1(1, -1, 8, 1, '#fffaf0'); o1(-1, 1, 1, 3, '#d8c4a0');
  for (const a of [1, 3, 7, 9]) o1(a, 6, 1, 5, '#b89c78');
  if (cui) { o1(10, 3, 3, 6, '#f4e8d0'); o1(11, 8, 4, 3, '#e8d4b0'); }
  else { o1(9, -7, 3, 8, '#f4e8d0'); o1(9, -10, 5, 4, '#fffaf0'); o1(9, -12, 1, 2, '#b89c78'); o1(12, -12, 1, 2, '#b89c78'); o1(12, -9, 1, 1, '#2a1c1c'); }
  o1(3, 0, 4, 4, d > 0 ? '#e8402c' : '#2c70c0'); o1(3, 2, 4, 1, '#ffd23c'); // thảm trên lưng
}

export function ve() {
  const anh = veTinh();
  const may = [damMay(64, 33, ['#ffffff', '#eef8f4', '#b8d8d4']), damMay(50, 44, ['#ffffff', '#f0faf6', '#b8d8d4']), damMay(40, 9, ['#ffffff', '#fff4d8', '#c8d8d0'])];
  return canhSong({
    troi: anh.troi, canh: anh.canh, tren: anh.tren,
    lapLanh: [[42, 52], [106, 40], [160, 30], [20, 34]],
    duoi(g, t) {
      may.slice(2).forEach((m) => g.drawImage(m, tron(((t * 3 + 130) % (W + 70)) - 62), 20));
    },
    giua(g, t) {
      // mây luồn qua thung lũng
      g.globalAlpha = 0.72;
      g.drawImage(may[0], tron(((t * 4) % (W + 90)) - 70), 110);
      g.drawImage(may[1], tron(W - ((t * 3 + 60) % (W + 70))), 126);
      g.drawImage(may[1], tron(((t * 2.4 + 150) % (W + 70)) - 56), 90);
      g.globalAlpha = 1;
      // đại bàng condor lượn vòng
      for (const [ban, pha, cy, to] of [[58, 0, 56, 1], [36, 3, 84, 0.6]]) {
        const goc = t * 0.45 + pha, x = tron(120 + Math.cos(goc) * ban), y = tron(cy + Math.sin(goc) * ban * 0.3), v = tron(Math.sin(t * 2 + pha) * 2 * to), s = tron(13 * to);
        g.fillStyle = '#1c1420';
        for (let i = 0; i <= s; i++) { const dy = y - tron((i / s) * v); g.fillRect(x - i, dy, 1, i < s / 3 ? 3 : 2); g.fillRect(x + i, dy, 1, i < s / 3 ? 3 : 2); }
        for (const i of [0, 2]) { g.fillRect(x - s - 2, y - v - 1 + i, 3, 1); g.fillRect(x + s, y - v - 1 + i, 3, 1); }
        g.fillStyle = '#ffffff'; g.fillRect(x - 1, y + 1, 3, 1);
      }
      lama(g, 34, 194, t, 0, true);
      lama(g, 154, 195, t, 1, false);
      lama(g, tron(66 + Math.sin(t * 0.25) * 18), 198, t, 2, Math.cos(t * 0.25) > 0);
      // bướm và đốm nắng
      for (let i = 0; i < 9; i++) {
        const x = tron(20 + hash(i, 91) * 150 + Math.sin(t * 0.9 + i * 2) * 12), y = tron(170 + hash(i, 92) * 36 + Math.sin(t * 1.7 + i) * 8), mo = Math.floor(t * 8 + i) % 2 ? 2 : 1;
        g.fillStyle = ['#ff9c2c', '#ff6c9c', '#ffffff'][i % 3]; g.fillRect(x - mo, y, mo, 2); g.fillRect(x + 1, y, mo, 2);
        g.fillStyle = '#2a1c1c'; g.fillRect(x, y, 1, 2);
      }
      for (let i = 0; i < 16; i++) {
        const p = (t * 0.08 + i * 0.217) % 1;
        if (Math.sin(t * 4 + i) > 0) { g.fillStyle = '#fff8b0'; g.fillRect(tron(14 + hash(i, 93) * 164), tron(200 - p * 110), 1, 1); }
      }
    },
  });
}
