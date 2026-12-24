// Thẻ 6 sao châu Đại Dương: núi đá Uluṟu, Úc.
import { hash, dither, surface } from './canh.js';
import { W, H, tron, o, doan, lopVe, da, tanLa, bauTroi, damMay, khung, canhSong } from './the-sao6-but.js';

// đường đỉnh của khối đá
const SUON = [[4, 178], [10, 150], [18, 126], [30, 114], [46, 108], [60, 111], [72, 102], [92, 99], [108, 103], [122, 98], [142, 104], [156, 108], [168, 120], [178, 144], [188, 178]];
function dinh(x) {
  let k = 1;
  while (k < SUON.length - 1 && x > SUON[k][0]) k++;
  const [x0, y0] = SUON[k - 1], [x1, y1] = SUON[k];
  return tron(y0 + ((y1 - y0) * (x - x0)) / (x1 - x0) + (hash(x >> 2, 14) - 0.5) * 2);
}

function khoiDa(s) {
  for (let x = 4; x <= 188; x++) {
    const top = dinh(x);
    for (let y = top; y <= 182; y++) {
      const cx = x + tron(Math.sin(y / 11 + x / 30) * 2 + (y - top) * (x - 96) / 420);
      const ranh = hash(cx >> 1, 3) > 0.74 || cx % 23 === 0; // rãnh nước chảy dọc
      const n = hash(cx >> 2, y >> 3, 15) + dither(x, y) * 0.5;
      let c = x < 70 ? (n > 0.6 ? '#ff9c4c' : '#ee7438') : x < 134 ? (n > 0.66 ? '#e86c34' : n < 0.2 ? '#b8422c' : '#d05630') : n > 0.6 ? '#b8442e' : '#96302c';
      if (ranh && y > top + 3) c = x < 70 ? '#c24c2c' : x < 134 ? '#8c2c28' : '#6a1c28';
      if (y - top < 2) c = '#ffc468';
      if (y > 170 + dither(x, y) * 8) c = '#7a2630';
      s.set(x, y, c);
    }
  }
  for (const [x, y, w, h] of [[40, 160, 9, 13], [66, 168, 14, 8], [124, 152, 6, 20], [150, 166, 11, 9]]) { // hang hốc
    for (let j = 0; j < h; j++) { const r = tron((w / 2) * Math.sqrt(1 - ((h - 1 - j) / h) ** 2)); s.rect(x - r, y + j, r * 2 + 1, 1, '#4a141c'); s.set(x - r - 1, y + j, '#ffb060'); }
  }
}

function sa(s, x, y, r) { // bụi cỏ gai spinifex
  for (let i = 0; i < r * 4; i++) {
    const g = -Math.PI * (0.05 + 0.9 * hash(x, i, 5)), dai = r * (0.6 + hash(y, i, 6) * 0.6);
    doan(s, x, y, x + Math.cos(g) * dai, y + Math.sin(g) * dai, ['#e8c860', '#b89840', '#8c7c34', '#f8e088'][i % 4]);
  }
}

function cayCo(s, x, y, cao) { // cây sồi sa mạc thân trắng
  for (let j = 0; j < cao; j++) { const dx = tron(Math.sin(j / 8) * 3); s.rect(x + dx, y - j, 3, 1, '#c8b4a0'); s.set(x + dx + 2, y - j, '#7a5c54'); }
  for (const [dx, dy, r] of [[-10, 8, 7], [8, 6, 9], [0, -4, 10], [-4, 16, 5], [12, 18, 5]]) {
    doan(s, x + 1, y - cao + 20, x + dx, y - cao + dy, '#7a5c54');
    tanLa(s, x + dx, y - cao + dy, r, ['#2c3c28', '#4c5c30', '#8c8c3c']);
  }
}

let luu;
function veTinh() {
  if (luu) return luu;
  const troi = bauTroi(['#120c3c', '#241868', '#482880', '#84388c', '#c4487c', '#f46c5c', '#ff9c58', '#ffcc78'], {
    cao: 172, troi: [152, 56, 14, ['#c890b0', '#f0d8d8', '#fff0e0', '#fffaf2'], null],
    vet: [[12, 70, 62, '#a8408c'], [34, 76, 74, '#d85878'], [96, 86, 66, '#ff8060'], [10, 42, 34, '#54307c']],
  });
  for (let y = 9; y < 62; y++) for (let x = 9; x < W - 9; x++) if (hash(x, y, 27) > 0.99 && Math.hypot(x - 152, y - 56) > 20) troi.set(x, y, hash(x, y, 28) > 0.7 ? '#ffffff' : '#b8a8e8');
  const canh = surface(W, H);
  const dat = (s) => s.onto(canh);
  dat(lopVe((s) => da(s, [[0, 176], [14, 168], [30, 172], [46, 170], [150, 174], [164, 164], [180, 170], [192, 166], [192, 192], [0, 192]], '#64245c')));
  dat(lopVe((s) => khoiDa(s), '#4a1224'));
  dat(lopVe((s) => { // đất đỏ
    for (let x = 0; x < W; x++) {
      const top = tron(181 + Math.sin(x / 19) * 2);
      for (let y = top; y < H; y++) {
        const n = hash(x >> 1, y >> 1, 29) + dither(x, y) * 0.3;
        s.set(x, y, y - top < 1 ? '#ff9c50' : y > 200 ? (n > 0.7 ? '#a8381c' : '#8a2a18') : n > 0.75 ? '#d86028' : n < 0.2 ? '#a83820' : '#c24c22');
      }
    }
    da(s, [[78, 222], [90, 196], [98, 184], [101, 184], [116, 196], [128, 222]], (x, y) => (hash(x, y >> 1, 33) > 0.8 ? '#f8a860' : '#e47c40')); // đường mòn
    for (let i = 0; i < 46; i++) {
      const x = tron(hash(i, 101) * 192), y = 186 + tron(hash(i, 102) ** 0.7 * 30);
      if (Math.abs(x - 100) < 8 + (y - 186) * 0.6) continue;
      sa(s, x, y, 2 + tron(((y - 184) / 32) * 6));
    }
  }));
  dat(lopVe((s) => { cayCo(s, 20, 214, 60); cayCo(s, 176, 210, 42); sa(s, 12, 218, 12); sa(s, 40, 221, 9); sa(s, 160, 219, 11); sa(s, 186, 222, 10); }, '#2a101c'));
  const tren = khung({ ten: 'Uluṟu', phong: 'Georgia, "Times New Roman", serif', co: 40, be: ['#0c6a70', '#08525a', '#063c44', '#14808a'], bong: '#021a1c' });
  luu = { troi: troi.canvas(), canh: canh.canvas(), tren };
  return luu;
}

function chuot(g, x, day, t, pha, to) { // kangaroo nhảy
  const p = (t * 1.5 + pha) % 1, y = day - tron(Math.sin(p * Math.PI) * 11 * to), dap = p < 0.2 || p > 0.8;
  const o1 = (a, b, w, h, c = '#2e0c14') => { g.fillStyle = c; g.fillRect(x + tron(a * to), y + tron(b * to), Math.max(1, tron(w * to)), Math.max(1, tron(h * to))); };
  o1(0, -10, 9, 7); o1(3, -13, 8, 5); o1(9, -18, 4, 8); o1(10, -21, 6, 5); o1(10, -25, 2, 4); o1(13, -24, 2, 3);
  o1(-4, -6, 5, 3); o1(-9, -4, 6, 2); o1(-12, -3, 4, 2);
  o1(2, -5, 5, 4); o1(dap ? 3 : 7, -2, 3, dap ? 4 : 2); o1(dap ? 3 : 8, dap ? 2 : 0, 6, 2); o1(12, -13, 2, 4); o1(12, -10, 4, 1);
  o1(13, -20, 1, 1, '#ffd090');
}

export function ve() {
  const anh = veTinh();
  const may = [damMay(58, 51, ['#ffd0a8', '#f07c80', '#a84484']), damMay(40, 57, ['#ffc8b0', '#e07088', '#843c88'])];
  return canhSong({
    troi: anh.troi, canh: anh.canh, tren: anh.tren,
    lapLanh: [[152, 56], [40, 26], [96, 40], [72, 104], [122, 100]],
    duoi(g, t) {
      for (let i = 0; i < 34; i++) {
        const s = Math.sin(t * 2.6 + i * 1.9);
        if (s < 0.4) continue;
        g.fillStyle = '#ffffff'; g.fillRect(10 + tron(hash(i, 111) * 170), 10 + tron(hash(i, 112) * 56), 1, 1);
      }
      may.forEach((m, i) => g.drawImage(m, tron(((t * (3.5 - i) + 20 + i * 120) % (W + 70)) - 62), [40, 62][i]));
    },
    giua(g, t) {
      // đá đổi sắc theo nắng: rực đỏ rồi tím dần
      const q = Math.sin(t * 0.7);
      g.save(); g.beginPath();
      for (let x = 4; x <= 188; x += 2) g.rect(x, dinh(x), 2, 180 - dinh(x));
      g.clip();
      g.fillStyle = q > 0 ? `rgba(255,150,40,${q * 0.3})` : `rgba(90,30,130,${-q * 0.34})`; g.fillRect(0, 90, W, 92);
      g.restore();
      // đàn vẹt hồng galah
      for (let i = 0; i < 8; i++) {
        const x = tron(W + 20 - ((t * 16 + i * 11 + (i % 3) * 7) % (W + 120))), y = 72 + (i % 4) * 8 + tron(Math.sin(t * 2 + i) * 3), v = [-3, -1, 2, -1][Math.floor(t * 8 + i) % 4];
        g.fillStyle = '#ff7c9c'; g.fillRect(x, y, 5, 2); g.fillStyle = '#ffffff'; g.fillRect(x, y - 1, 2, 1);
        g.fillStyle = '#b8b0c8'; g.fillRect(x + 2, y + (v < 0 ? v : 2), 2, Math.abs(v)); g.fillRect(x + 5, y, 2, 1);
      }
      chuot(g, tron(((t * 17) % (W + 60)) - 30), 201, t, 0, 1);
      chuot(g, tron(((t * 17 + 34) % (W + 60)) - 30), 196, t, 0.45, 0.7);
      // bụi đỏ và đom đóm
      for (let i = 0; i < 22; i++) {
        const p = (t * (0.05 + (i % 4) * 0.01) + i * 0.337) % 1;
        g.fillStyle = i % 3 ? 'rgba(255,150,90,.55)' : '#ffe890';
        g.fillRect(tron(hash(i, 121) * 176 + 8 + Math.sin(t + i) * 6), tron(206 - p * 60), i % 3 ? 2 : 1, 1);
      }
    },
  });
}
