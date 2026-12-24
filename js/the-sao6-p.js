// Thẻ 6 sao châu Phi: Kim tự tháp Giza (أهرامات الجيزة), Ai Cập.
import { hash, dither, surface } from './canh.js';
import { W, H, tron, o, doan, lopVe, da, bauTroi, khung, canhSong } from './the-sao6-but.js';

// kim tự tháp: mặt nắng và mặt tối, xếp từng hàng đá, chóp vàng
function thap(s, cx, day, cao, nua) {
  const gay = tron(nua * 0.28); // cạnh giữa lệch phải
  for (let y = day - cao; y <= day; y++) {
    const k = (y - day + cao) / cao, trai = tron(cx - nua * k), phai = tron(cx + nua * k), giua = tron(cx + gay * k);
    for (let x = trai; x <= phai; x++) {
      const nang = x <= giua, hang = (y - day + 400) % 4;
      const n = hash((x + ((y >> 2) & 1) * 3) >> 3, y >> 2, 5) + dither(x, y) * 0.2;
      let c = nang ? (n > 0.7 ? '#ffd48a' : n < 0.25 ? '#d89450' : '#f0b468') : n > 0.7 ? '#9a5a4c' : n < 0.25 ? '#643444' : '#7e4648';
      if (hang === 0) c = nang ? '#b87440' : '#52283a';
      if (x === giua) c = '#ffe8b0';
      if (k < 0.13) c = nang ? (x < giua - 2 ? '#fff4b0' : '#ffd23c') : '#c8881c';
      s.set(x, y, c);
    }
    s.set(trai, y, '#ffdc98');
  }
}

function cha(s, x, y) { // cây chà là
  const ngon = [];
  for (let j = 0; j < 44; j++) { const dx = tron((j / 44) ** 2 * 9); s.rect(x + dx, y - j, 3, 1, j % 4 === 0 ? '#2a1018' : '#5a2c28'); s.set(x + dx, y - j, '#8a4c34'); ngon[0] = [x + dx + 1, y - j]; }
  const [a, b] = ngon[0];
  for (const [dx, dy] of [[-20, 6], [-17, -7], [-7, -13], [8, -12], [19, -4], [20, 9]]) {
    for (let i = 0; i <= 20; i++) {
      const t = i / 20, px = tron(a + dx * t), py = tron(b + dy * t + Math.sin(t * Math.PI) * -5);
      s.set(px, py, '#2c4830'); s.set(px, py + 1, '#1c3028');
      if (i % 2) for (let k = 1; k <= tron((1 - t) * 5) + 1; k++) { s.set(px + tron(k * 0.4), py + k, k > 2 ? '#1c3028' : '#3c6038'); }
    }
  }
  o(s, a - 2, b + 3, 2, '#a8501c'); o(s, a + 2, b + 3, 2, '#c86c20');
}

function nhanSu(s) { // tượng Nhân Sư nhìn nghiêng
  const da1 = (x, y) => ((y & 3) === 0 ? '#a8643c' : hash(x >> 2, y >> 2, 8) > 0.7 ? '#f0b870' : '#d89458');
  da(s, [[14, 204], [14, 186], [22, 178], [52, 176], [62, 180], [62, 204]], da1); // thân
  o(s, 22, 190, 11, (x, y) => (x + y < 208 ? '#f0b870' : '#c07c48'));
  da(s, [[50, 204], [52, 182], [58, 170], [74, 172], [72, 204]], da1); // ngực
  s.rect(62, 196, 28, 8, '#e4a464'); s.rect(62, 196, 28, 2, '#ffd090'); for (const k of [82, 86]) s.rect(k, 200, 1, 4, '#8a4c30'); // hai chân trước
  da(s, [[48, 178], [54, 152], [62, 147], [72, 149], [76, 158], [78, 178], [70, 172], [56, 172]], (x, y) => (y % 5 < 2 ? '#3c5c9c' : '#e8b048')); // khăn sọc
  da(s, [[62, 156], [73, 154], [76, 162], [79, 166], [75, 168], [75, 174], [68, 177], [62, 172]], '#e8a868'); // mặt
  doan(s, 68, 160, 72, 160, '#3a1c20'); doan(s, 71, 171, 74, 171, '#8a4030'); s.rect(64, 150, 12, 2, '#ffd23c');
  s.rect(12, 204, 82, 5, '#8a5038'); s.rect(12, 204, 82, 1, '#d89458');
}

let luu;
function veTinh() {
  if (luu) return luu;
  const troi = bauTroi(['#0c0a30', '#1a1450', '#34206c', '#602c7c', '#a8406c', '#e86850', '#ff9c50', '#ffce70'], {
    cao: 170, troi: [132, 118, 24, ['#ff9c58', '#ffc860', '#ffe488', '#fff6c0'], '#f07058'],
  });
  // dải Ngân Hà và sao
  for (let y = 9; y < 90; y++) for (let x = 9; x < W - 9; x++) {
    const d = Math.abs(y - (78 - x * 0.34) + Math.sin(x / 17) * 4);
    if (d < 16 && hash(x, y, 21) > 0.8 + d / 90) troi.set(x, y, hash(x, y, 22) > 0.85 ? '#ffffff' : d < 6 ? '#a890d8' : '#6a58a8');
    else if (hash(x, y, 23) > 0.992) troi.set(x, y, '#e8dcff');
  }
  const canh = surface(W, H);
  const dat = (s) => s.onto(canh);
  dat(lopVe((s) => { thap(s, 166, 168, 46, 42); thap(s, 34, 170, 62, 52); }, '#3a1c38'));
  dat(lopVe((s) => thap(s, 96, 180, 112, 80), '#2a1028'));
  dat(lopVe((s) => { // cát nhiều lớp
    for (const [goc, bien, nhip, toi, giua, sang] of [[172, 4, 31, '#a85838', '#c87844', '#f0a860'], [190, 6, 23, '#8a4434', '#b0643c', '#e09454']]) {
      for (let x = 0; x < W; x++) {
        const top = tron(goc + Math.sin(x / nhip + goc) * bien);
        for (let y = top; y < H; y++) {
          const van = Math.sin((y - top) / 2.2 + Math.sin(x / 13) * 2);
          s.set(x, y, y - top < 2 ? sang : van > 0.8 && hash(x >> 2, y, goc) > 0.4 ? toi : giua);
        }
      }
    }
  }));
  // Nhân Sư, chà là và sông ở gần: vẽ riêng để đàn lạc đà đi phía sau
  const gan = surface(W, H);
  const datGan = (s) => s.onto(gan);
  const su = lopVe((s) => nhanSu(s), '#2a1020').canvas();
  datGan(lopVe((s) => {
    cha(s, 160, 204); cha(s, 174, 212);
    for (let x = 100; x < W; x++) { // khúc sông Nin soi bóng
      const top = 204 + tron(Math.max(0, 128 - x) * 0.5 + Math.sin(x / 11));
      for (let y = top; y < H; y++) s.set(x, y, y === top ? '#ffd890' : (y + tron(Math.sin(x / 6) * 2)) % 4 === 0 ? '#d86858' : y < top + 6 ? '#5a3870' : '#342464');
    }
    for (let i = 0; i < 40; i++) { const x = 104 + tron(hash(i, 31) * 84), y = 201 + tron(hash(i, 32) * 6) + tron(Math.max(0, 128 - x) * 0.5); doan(s, x, y, x + (i % 3) - 1, y - 6, i % 2 ? '#3c6038' : '#22382a'); }
  }));
  const tren = khung({ ten: 'أهرامات الجيزة', phong: '"Noto Naskh Arabic", "Traditional Arabic", "Segoe UI", serif', be: ['#1c3c8c', '#142e6e', '#0e2152', '#2c50a4'], bong: '#040a20' });
  const truoc = document.createElement('canvas');
  truoc.width = W; truoc.height = H;
  const tg = truoc.getContext('2d');
  tg.drawImage(su, 0, 6); // Nhân Sư hạ thấp, chừa dải cát giữa nó và đàn lạc đà
  tg.drawImage(gan.canvas(), 0, 0);
  luu = { troi: troi.canvas(), canh: canh.canvas(), truoc, tren };
  return luu;
}

function lacDa(g, x, y, t, i) { // lạc đà ở xa nên nhỏ, có người cưỡi; y là mặt cát dưới chân
  const nhip = Math.floor(t * 4 + i) % 2, top = y - 6;
  g.fillStyle = '#3a1428';
  g.fillRect(x, top, 7, 2); g.fillRect(x + 1, top - 1, 2, 1); g.fillRect(x + 4, top - 1, 2, 1);
  g.fillRect(x + 7, top - 2, 1, 3); g.fillRect(x + 8, top - 3, 2, 2);
  for (const [a, b] of [[0, nhip], [2, 1 - nhip], [4, 1 - nhip], [6, nhip]]) g.fillRect(x + a + b, top + 2, 1, 4 - b);
  g.fillStyle = ['#e83c30', '#2c70c0', '#ffd23c'][i % 3]; g.fillRect(x + 3, top - 4, 2, 3);
  g.fillStyle = '#ffe8c8'; g.fillRect(x + 3, top - 5, 2, 1);
}

export function ve() {
  const anh = veTinh();
  return canhSong({
    troi: anh.troi, canh: anh.canh, tren: anh.tren,
    lapLanh: [[96, 68], [40, 30], [160, 46], [34, 108], [110, 24]],
    duoi(g, t) {
      for (let i = 0; i < 40; i++) {
        const s = Math.sin(t * 3 + i * 2.4);
        if (s < 0.3) continue;
        g.fillStyle = s > 0.9 ? '#ffffff' : '#c8b8f0'; g.fillRect(10 + tron(hash(i, 41) * 170), 10 + tron(hash(i, 42) * 70), s > 0.95 ? 2 : 1, s > 0.95 ? 2 : 1);
      }
      for (const [nhip, lech, x0, y0] of [[5, 0, 180, 14], [7.5, 3, 120, 24]]) { // sao băng
        const p = ((t + lech) % nhip) / 0.9;
        if (p > 1) continue;
        for (let i = 0; i < 16; i++) { g.fillStyle = `rgba(255,255,255,${(1 - i / 16) * (1 - p * 0.5)})`; g.fillRect(tron(x0 - p * 90 + i * 2), tron(y0 + p * 36 - i * 0.8), 2, 1); }
      }
    },
    giua(g, t) {
      // chóp vàng toả sáng
      const q = 0.5 + Math.sin(t * 2) * 0.5;
      for (let r = 14; r > 2; r -= 3) { g.fillStyle = `rgba(255,224,120,${0.05 + q * 0.05})`; g.fillRect(96 - r, 72 - (r >> 1), r * 2, r); g.fillRect(96 - (r >> 1), 72 - r, r, r * 2); }
      g.fillStyle = `rgba(255,255,220,${q})`; g.fillRect(95, 56, 2, 12);
      for (let i = 0; i < 4; i++) {
        const x = tron(((t * 4 + i * 17) % (W + 80)) - 40);
        lacDa(g, x, tron(172 + Math.sin(x / 31 + 172) * 4) + 2, t, i);
      }
      g.drawImage(anh.truoc, 0, 0);
      // ánh sông lấp loáng
      for (let i = 0; i < 16; i++) {
        g.fillStyle = `rgba(255,220,150,${0.35 + 0.35 * Math.sin(t * 3 + i)})`;
        g.fillRect(tron(130 + hash(i, 51) * 52 + Math.sin(t * 2 + i) * 3), 208 + (i % 8), 4 + (i % 3) * 2, 1);
      }
      // cát bay và đốm vàng
      for (let i = 0; i < 26; i++) {
        const p = (t * (0.05 + (i % 5) * 0.012) + i * 0.381) % 1;
        g.fillStyle = i % 4 ? 'rgba(255,214,140,.7)' : '#fff4b0';
        g.fillRect(tron(p * 200 - 6), tron(150 + hash(i, 61) * 60 + Math.sin(t * 2 + i) * 4 - p * 14), i % 4 ? 2 : 1, 1);
      }
    },
  });
}
