// Thẻ 6 sao châu Á: Vạn Lý Trường Thành (万里长城).
import { hash, surface } from './canh.js';
import { W, H, tron, o, doan, lopVe, gach, GACH_SANG, GACH_TOI, GACH_THAN, thong, nui, bauTroi, damMay, khung, canhSong } from './the-sao6-but.js';

// ---------- tường thành ----------
// p = [[x, y mặt đường, nửa bề rộng, chiều cao]], đi từ xa đến gần
function thanh(s, p) {
  let daDi = 0;
  for (let k = 1; k < p.length; k++) {
    const [x0, y0, r0, h0] = p[k - 1], [x1, y1, r1, h1] = p[k];
    const dx = x1 - x0, dy = y1 - y0, dai = Math.hypot(dx, dy), n = Math.ceil(dai * 1.6);
    const nx = -dy / dai, ny = dx / dai;
    const tai = (t) => [x0 + dx * t, y0 + dy * t, r0 + (r1 - r0) * t, h0 + (h1 - h0) * t];
    const bau = (x, y, r, ve) => { for (let i = -tron(r); i <= tron(r); i++) { const v = tron(r * 0.5 * Math.sqrt(Math.max(0, 1 - (i / (r + 0.4)) ** 2))); for (let j = -v; j <= v; j++) ve(tron(x) + i, tron(y) + j); } };
    for (let i = 0; i <= n; i++) { // mặt tường
      const [x, y, r, h] = tai(i / n);
      bau(x, y, r, (a, b) => { for (let j = 1; j <= h; j++) s.set(a, b + j, j >= h - 1 ? '#3a2018' : gach(a, b + j, j > h * 0.55 ? GACH_TOI : GACH_THAN)); });
    }
    for (let i = 0; i <= n; i++) { // mặt đường lát đá
      const [x, y, r] = tai(i / n);
      bau(x, y, r, (a, b) => s.set(a, b, hash(a >> 1, b >> 1, 8) > 0.82 ? '#b8865e' : hash(a, b, 9) > 0.9 ? '#e8bc8c' : '#cc9a6e'));
    }
    for (const phia of [-1, 1]) { // tường chắn và lỗ châu mai hai mép
      for (let i = 0; i <= n; i++) {
        const [x, y, r] = tai(i / n), a = tron(x + nx * phia * r), b = tron(y + ny * phia * r * 0.75);
        const cao = Math.max(1, tron(r * 0.22)), chuKy = Math.max(3, r * 0.6);
        for (let j = 0; j <= cao; j++) s.set(a, b - j, j === cao ? '#f6d4a2' : '#c08a60');
        s.set(a, b + 1, '#6a4230');
        if ((daDi + (dai * i) / n) % chuKy < chuKy * 0.5) {
          for (let j = cao; j <= cao * 2 + 1; j++) for (let q = 0; q < Math.max(1, tron(r * 0.16)); q++) s.set(a + q, b - j, j > cao * 2 ? '#ffe8b8' : q === 0 ? '#e8b888' : '#a87450');
        }
      }
    }
    daDi += dai;
  }
}

// ---------- tháp canh ----------
function mai(s, cx, y, rong) { // mái ngói cong kiểu Trung Hoa
  const cao = Math.max(3, tron(rong * 0.24));
  for (let j = 0; j < cao; j++) {
    const nua = tron(rong * (0.3 + 0.24 * (j / cao) ** 1.6));
    for (let i = -nua; i <= nua; i++) s.set(cx + i, y + j, j === 0 ? '#c8b0c0' : (i + 200) % 3 === 0 ? '#2c2440' : i < 0 ? '#6a5a7c' : '#4c3e62');
  }
  const mep = tron(rong * 0.54);
  for (let i = -mep; i <= mep; i++) { s.set(cx + i, y + cao, '#e8b93c'); s.set(cx + i, y + cao + 1, '#7a1c14'); }
  for (const d of [-1, 1]) { s.set(cx + d * (mep + 1), y + cao - 1, '#e8b93c'); s.set(cx + d * (mep + 2), y + cao - 2, '#ffe27a'); s.set(cx + d * tron(rong * 0.3), y - 1, '#ffe27a'); }
}
function thap(s, cx, day, w, h, lau) {
  const x = cx - (w >> 1), y = day - h, hong = Math.max(2, tron(w * 0.3)), nghieng = Math.max(1, tron(hong * 0.45));
  for (let i = 0; i < w; i++) for (let j = 0; j < h; j++) s.set(x + i, y + j, gach(x + i, y + j, GACH_SANG));
  for (let i = 0; i < hong; i++) for (let j = 0; j < h; j++) s.set(x + w + i, y + j - tron((nghieng * i) / hong), gach(x + w + i, y + j, GACH_TOI));
  // chân đá và gờ nhô
  for (let j = 0; j < Math.max(2, h >> 3); j++) for (let i = -1; i <= w; i++) s.set(x + i, day - 1 - j, gach((x + i) >> 1, (day - j) >> 1, GACH_THAN));
  const go = Math.max(1, h >> 4);
  for (let i = -2; i < w + 2; i++) { for (let j = 0; j < go; j++) s.set(x + i, y + j, '#ffe2b0'); s.set(x + i, y + go, '#6a4230'); }
  for (let i = 0; i < hong + 2; i++) for (let j = 0; j < go; j++) s.set(x + w + i, y + j - tron((nghieng * i) / hong), '#b8865e');
  // răng cưa
  const rang = Math.max(2, tron(w / 9)), caoRang = Math.max(2, tron(h / 10));
  for (let i = -2; i < w + 2; i += rang * 2) for (let q = 0; q < rang && i + q < w + 2; q++) for (let j = 1; j <= caoRang; j++) s.set(x + i + q, y - j, j === caoRang ? '#fff0c4' : '#dca874');
  // cửa vòm
  const so = w >= 30 ? 3 : w >= 16 ? 2 : 1, cr = Math.max(1, tron(w / 14)), cc = Math.max(3, tron(h / 6));
  const cua = [];
  for (let k = 0; k < so; k++) {
    const a = tron(x + (w * (k + 1)) / (so + 1)), b = tron(y + h * 0.24) + cr;
    for (let i = -cr - 1; i <= cr + 1; i++) for (let j = -cr - 1; j <= cc; j++) {
      const trong = (j >= 0 && Math.abs(i) <= cr && j < cc) || (j < 0 && i * i + j * j <= cr * cr + cr * 0.6);
      const ria = (j >= 0 && j <= cc && Math.abs(i) <= cr + 1) || (j < 0 && i * i + j * j <= (cr + 1) ** 2 + cr);
      if (trong) s.set(a + i, b + j, '#22100c'); else if (ria) s.set(a + i, b + j, i < 0 || j < 0 ? '#fbdcaa' : '#8a5c3e');
    }
    cua.push([a, b, cr, cc]);
  }
  // cổng dưới của tháp lớn
  if (w >= 30) { const a = x + (w >> 1); for (let j = -6; j < 12; j++) for (let i = -6; i <= 6; i++) if (j >= 0 || i * i + j * j <= 38) s.set(a + i, day - 13 + j, Math.abs(i) > 4 || j < -4 ? '#8a5c3e' : '#22100c'); }
  // lầu gỗ đỏ lợp ngói
  if (!lau) return { cua, dinh: y - caoRang };
  const lw = tron(w * 0.66), lh = Math.max(7, tron(h * 0.28)), ly = y - caoRang - lh + 2, lx = cx - (lw >> 1) + 1;
  for (let i = 0; i < lw; i++) for (let j = 0; j < lh; j++) s.set(lx + i, ly + j, i % 6 === 0 ? '#5a140e' : j < 2 ? '#e8b93c' : i < lw / 3 ? '#c23a24' : '#a02a1a');
  for (let i = 3; i < lw - 3; i += 6) for (let j = 4; j < lh; j++) { s.set(lx + i, ly + j, '#2a0c08'); s.set(lx + i + 1, ly + j, '#2a0c08'); }
  const dinhMai = ly - tron(lw * 0.3) - 1;
  mai(s, cx + 1, dinhMai, tron(lw * 1.22));
  return { cua, dinh: dinhMai - 1 };
}

// ---------- dựng tranh ----------
let luu;
function veTinh() {
  if (luu) return luu;
  const troi = bauTroi(['#1c1a52', '#3a2c78', '#6c3a8e', '#a84a88', '#dc6470', '#f89060', '#ffc070', '#ffe2a0'], {
    cao: 160, troi: [134, 76, 22, ['#ffd68c', '#ffeeb0', '#fff6cc', '#fffdea'], '#ffb482'],
    vet: [[14, 62, 58, '#d0608c'], [30, 66, 66, '#e87878'], [112, 88, 60, '#ff9c6c'], [8, 40, 40, '#7a449a'], [150, 36, 32, '#8a4a9c'], [96, 100, 44, '#ffb470']],
  });

  const canh = surface(W, H);
  const dat = (lop) => lop.onto(canh);
  // núi xa nhất
  dat(lopVe((s) => nui(s, [[0, 112], [22, 92], [40, 108], [58, 98], [86, 122], [110, 112], [160, 118], [192, 96]], ['#8a5c94', '#9a6ca2', '#ac7cac', '#d49ab8'], { hat: 2, suong: '#eeb0ac' })));
  // lớp xa có tường và tháp nhỏ
  dat(lopVe((s) => nui(s, [[0, 136], [30, 124], [60, 116], [80, 104], [98, 122], [128, 94], [150, 110], [172, 116], [192, 108]], ['#4e3470', '#66487e', '#7e5a8e', '#b47ea0'], { rung: 90, co: 4, hat: 4, suong: '#cc8c9c' })));
  dat(lopVe((s) => thanh(s, [[58, 117, 1, 2], [80, 105, 1.4, 3], [98, 121, 1.8, 3], [128, 95, 2, 4], [150, 110, 2.8, 5], [172, 117, 3.4, 6]]), '#5a2e34'));
  dat(lopVe((s) => { thap(s, 80, 108, 7, 9); thap(s, 128, 98, 9, 12); thap(s, 98, 122, 6, 7); }, '#40202c'));
  // lớp giữa
  dat(lopVe((s) => nui(s, [[0, 150], [34, 146], [62, 144], [82, 136], [112, 142], [150, 134], [172, 116], [192, 122]], ['#241a3c', '#38284e', '#4c3660', '#865878'], { rung: 190, co: 6, hat: 9, laThu: [['#6a2438', '#963040', '#c24c44'], ['#7a3c2c', '#a8582c', '#d88438']], suong: '#9a6480' })));
  dat(lopVe((s) => thanh(s, [[172, 117, 3.4, 6], [178, 130, 4.2, 8], [152, 136, 5, 10], [116, 142, 5.6, 11], [84, 136, 6.4, 12], [58, 142, 7, 13]]), '#2c160f'));
  const giua = surface(W, H), k1 = thap(giua, 152, 140, 17, 24), k2 = thap(giua, 86, 141, 20, 28, true);
  giua.outline('#26120c'); dat(giua);
  // lớp gần
  dat(lopVe((s) => nui(s, [[0, 168], [30, 164], [58, 150], [92, 184], [130, 196], [162, 180], [192, 168]], ['#1a0e18', '#2a1a22', '#3e2a28', '#6a4634'], { rung: 210, co: 9, hat: 13, laThu: [['#7a1e16', '#b83220', '#f05c28'], ['#8a4a10', '#c87818', '#ffb028'], ['#1c3428', '#2c5034', '#4c7840']] })));
  dat(lopVe((s) => thanh(s, [[58, 142, 7, 13], [42, 160, 9, 16], [66, 172, 12, 19], [112, 178, 15, 22], [146, 190, 20, 26], [152, 212, 27, 30], [130, 240, 34, 30]]), '#22100a'));
  const gan = surface(W, H), k3 = thap(gan, 36, 176, 42, 50, true), k4 = thap(gan, 116, 180, 16, 22);
  gan.outline('#1e0e08'); dat(gan);
  // thông sát mép, cành phong đỏ góc trên
  dat(lopVe((s) => {
    for (const [x, y, c] of [[12, 214, 26], [26, 220, 20], [182, 206, 34], [170, 218, 22], [52, 222, 18], [74, 226, 14], [191, 222, 26]]) thong(s, x, y, c, ['#10160e', '#1e2c1c', '#365030']);
    for (const [a, b, c, d] of [[6, 20, 30, 26], [30, 26, 46, 22], [22, 25, 34, 36], [6, 32, 18, 44]]) { doan(s, a, b, c, d, '#3a1810'); doan(s, a, b + 1, c, d + 1, '#3a1810'); }
    for (let i = 0; i < 46; i++) {
      const [cx, cy] = [[18, 20], [42, 22], [32, 36], [16, 44], [10, 28]][i % 5];
      const x = tron(cx + (hash(i, 1, 31) - 0.5) * 20), y = tron(cy + (hash(i, 2, 31) - 0.5) * 12);
      const c = ['#8a1a14', '#c82c1c', '#f0582a', '#ff8c2c'][Math.floor(hash(i, 3, 31) * 4)];
      for (const [p, q] of [[0, 0], [-1, 0], [1, 0], [0, -1], [0, 1], [-2, -1], [2, -1], [-1, 2], [1, 2]]) s.set(x + p, y + q, c);
      s.set(x, y, '#ffc860');
    }
  }));

  const tren = khung({ ten: '万里长城', phong: '"KaiTi", "STKaiti", "Noto Serif CJK SC", "SimSun", serif', be: ['#94241a', '#7a1a14', '#601210', '#a02c1e'], bong: '#2a0804' });
  luu = {
    troi: troi.canvas(), canh: canh.canvas(), tren,
    cua: [...k1.cua, ...k2.cua, ...k3.cua, ...k4.cua],
    co: [[36, k3.dinh, 1], [86, k2.dinh, 0.7], [152, k1.dinh, 0.55], [116, k4.dinh, 0.55]],
  };
  return luu;
}

export function ve() {
  const anh = veTinh();
  const may = [damMay(58, 3), damMay(44, 8), damMay(34, 12)];
  return canhSong({
    troi: anh.troi, canh: anh.canh, tren: anh.tren,
    lapLanh: [[140, 58], [24, 70], [170, 190], [72, 30]],
    duoi(g, t) {
      may.forEach((m, i) => g.drawImage(m, tron(((t * (5 - i) + i * 90) % (W + 70)) - 62), [30, 52, 14][i]));
      for (let i = 0; i < 7; i++) { // đàn hạc bay
        const x = tron(((t * 12) % (W + 90)) - 30 - Math.abs(i - 3) * 9), y = 46 + i * 6 + tron(Math.sin(t * 1.5 + i)), v = [-3, -1, 2, -1][Math.floor(t * 6 + i) % 4];
        g.fillStyle = '#2a1434';
        g.fillRect(x, y, 4, 1); g.fillRect(x + 4, y - 1, 2, 1); g.fillRect(x - 2, y, 2, 1);
        g.fillRect(x + 1, y + (v < 0 ? v : 1), 2, Math.abs(v)); g.fillRect(x, y + v, 1, 1);
      }
    },
    giua(g, t) {
      // sương trôi giữa các lớp núi
      for (const [y, v, p, w] of [[126, 5, 0, 70], [152, -3.5, 60, 54], [110, 2.5, 130, 46]]) {
        const vong = W + w, x = tron((((t * v + p) % vong) + vong) % vong - w);
        g.fillStyle = 'rgba(255,218,204,.18)';
        g.fillRect(x, y, w, 3); g.fillRect(x + 8, y - 3, w - 22, 3); g.fillRect(x + 14, y + 3, w - 24, 2);
      }
      // đèn cửa vòm
      anh.cua.forEach(([x, y, cr, cc], i) => {
        g.fillStyle = Math.sin(t * 4 + i * 2.1) > -0.4 ? '#ffc04a' : '#e8862a'; g.fillRect(x - cr, y, cr * 2 + 1, cc - 1);
        g.fillStyle = '#fff0a8'; g.fillRect(x, y + 1, 1, Math.max(1, cc - 3));
        g.fillStyle = 'rgba(255,170,60,.16)'; g.fillRect(x - cr - 3, y - 3, cr * 2 + 7, cc + 6);
      });
      // cờ phấp phới
      anh.co.forEach(([x, y, to], i) => {
        const cot = tron(22 * to), dai = tron(22 * to), cao = tron(11 * to);
        g.fillStyle = '#2a1208'; g.fillRect(x, y - cot, 1, cot);
        g.fillStyle = '#ffd447'; g.fillRect(x - 1, y - cot - 2, 3, 2);
        for (let k = 0; k < dai; k++) {
          const pha = t * 6 - k / 2.6 + i, dy = y - cot + tron(Math.sin(pha) * (k / dai) * 2.6 + (k / dai) * 2);
          g.fillStyle = Math.cos(pha) > 0 ? '#f0402c' : '#b81e16'; g.fillRect(x + 1 + k, dy, 1, cao - tron((k / dai) * cao * 0.4));
          g.fillStyle = '#ffd447'; g.fillRect(x + 1 + k, dy, 1, 1);
        }
      });
      // khói phong hỏa đài
      for (let i = 0; i < 9; i++) {
        const p = (t * 0.16 + i / 9) % 1, r = 2 + tron(p * 7), x = tron(154 + p * 28 + Math.sin(t + i) * 2), y = tron(110 - p * 70);
        g.fillStyle = `rgba(236,224,238,${0.55 * (1 - p)})`;
        g.fillRect(x - r, y - (r >> 1), r * 2, r); g.fillRect(x - (r >> 1), y - r, r, r * 2);
      }
      // lá phong rơi xoay
      for (let i = 0; i < 16; i++) {
        const p = (t * (0.07 + (i % 4) * 0.014) + i * 0.291) % 1;
        const x = tron(210 - p * 230 + Math.sin(t * 2 + i) * 7 + (i % 3) * 14), y = tron((i * 37) % 130 + p * 110), lat = Math.floor(t * 6 + i) % 3;
        g.fillStyle = ['#ff5a28', '#ffb02a', '#e8321e'][i % 3];
        g.fillRect(x, y, 3 - lat, 1 + lat); g.fillRect(x - 1 + lat, y + 1, 2, 1);
      }
      // đốm sáng bay lên
      g.fillStyle = '#fff6b0';
      for (let i = 0; i < 14; i++) {
        const p = (t * 0.11 + i * 0.173) % 1;
        if (Math.sin(t * 5 + i * 3) > 0) g.fillRect(tron(12 + hash(i, 4) * 168 + Math.sin(t + i) * 5), tron(204 - p * 90), 1, 1);
      }
    },
  });
}
