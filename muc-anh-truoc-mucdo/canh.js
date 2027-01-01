// Cảnh đêm nhiều lớp. Các lớp tĩnh vẽ sẵn một lần ở độ phân giải gấp đôi, lớp động vẽ mỗi khung.
(() => {
'use strict';
const S = 2;
const tam = (w, h) => { const c = document.createElement('canvas'); c.width = Math.ceil(w); c.height = Math.ceil(h); return [c, c.getContext('2d')]; };
let hat = 7;
const nn = () => (hat = (hat * 16807) % 2147483647) / 2147483647;
const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];

const den = new Map();
function quang(g, x, y, r, mau, do_ = 1) { // vầng sáng cộng màu, vẽ sẵn theo màu
  let c = den.get(mau);
  if (!c) {
    const [cv, q] = tam(128, 128);
    const s = q.createRadialGradient(64, 64, 0, 64, 64, 64);
    s.addColorStop(0, `rgba(${mau},1)`); s.addColorStop(0.35, `rgba(${mau},.38)`); s.addColorStop(1, `rgba(${mau},0)`);
    q.fillStyle = s; q.fillRect(0, 0, 128, 128);
    den.set(mau, (c = cv));
  }
  g.globalCompositeOperation = 'lighter';
  g.globalAlpha = do_;
  g.drawImage(c, x - r, y - r, r * 2, r * 2);
  g.globalAlpha = 1;
  g.globalCompositeOperation = 'source-over';
}

function bauTroi(w, h) { // chuyển màu theo bậc có rắc hạt cho ra chất pixel
  const [cv, g] = tam(w, h);
  const moc = [[0, [8, 7, 26]], [0.35, [27, 20, 62]], [0.6, [62, 33, 84]], [0.78, [128, 56, 92]], [0.86, [190, 92, 90]], [1, [60, 30, 62]]];
  const anh = g.createImageData(cv.width, cv.height);
  for (let y = 0; y < cv.height; y++) for (let x = 0; x < cv.width; x++) {
    const k = Math.min(1, Math.max(0, y / cv.height + (BAYER[(y & 3) * 4 + (x & 3)] / 16 - 0.5) * 0.05));
    let i = 1; while (i < moc.length - 1 && moc[i][0] < k) i++;
    const [a, ca] = moc[i - 1], [b, cb] = moc[i], m = Math.round((k - a) / (b - a) * 5) / 5;
    const p = (y * cv.width + x) * 4;
    for (let c = 0; c < 3; c++) anh.data[p + c] = ca[c] + (cb[c] - ca[c]) * m;
    anh.data[p + 3] = 255;
  }
  g.putImageData(anh, 0, 0);
  return cv;
}

function trang() {
  const [cv, g] = tam(100, 100);
  const o = (x, y, r, c) => { g.fillStyle = c; for (let j = -r; j <= r; j++) { const w = Math.round(Math.sqrt(r * r - j * j)); g.fillRect(x - w, y + j, w * 2, 1); } };
  o(50, 50, 44, '#f7d9ae'); o(52, 48, 41, '#ffe9c4'); o(54, 45, 33, '#fff3d8');
  for (const [x, y, r] of [[38, 40, 9], [62, 60, 12], [55, 28, 5], [34, 64, 6], [70, 38, 4], [48, 72, 4]]) { o(x, y, r, '#ecd2a8'); o(x + 1, y + 1, r - 2, '#f5dfb8'); }
  return cv;
}

function nui(w, h, day, cao, mau, vien, suong, seed, thap) {
  const [cv, g] = tam(w, h);
  hat = seed;
  const pha = [nn() * 9, nn() * 9, nn() * 9];
  const dinh = (x) => day - cao * (0.55 + Math.sin(x / 130 + pha[0]) * 0.3 + Math.sin(x / 47 + pha[1]) * 0.14 + Math.abs(Math.sin(x / 19 + pha[2])) * 0.06);
  for (let x = 0; x < cv.width; x += 2) {
    const y = Math.round(dinh(x) / 2) * 2;
    g.fillStyle = mau; g.fillRect(x, y, 2, h - y);
    g.fillStyle = vien; g.fillRect(x, y, 2, 2);
    if (nn() < 0.12) g.fillRect(x, y + 4 + nn() * 40, 2, 2 + nn() * 10);
    if (nn() < 0.07) { const c = 8 + nn() * 14; g.fillStyle = mau; for (let i = 0; i < c; i += 3) g.fillRect(x - i / 3, y - c + i, 2 + i / 1.5, 3); } // thông
  }
  if (thap) for (let x = 320; x < cv.width; x += 700) { // bảo tháp
    let y = dinh(x) + 6, r = 30;
    for (let i = 0; i < 5; i++) {
      g.fillStyle = mau; g.fillRect(x - r / 2, y - 16, r, 16);
      g.beginPath(); g.moveTo(x - r, y - 14); g.quadraticCurveTo(x - r / 2, y - 18, x, y - 24); g.quadraticCurveTo(x + r / 2, y - 18, x + r, y - 14); g.fill();
      g.fillStyle = '#ffb45c'; if (i < 4) g.fillRect(x - 2, y - 11, 4, 6);
      y -= 19; r -= 4;
    }
    g.fillStyle = vien; g.fillRect(x - 1, y - 16, 2, 16);
  }
  const s = g.createLinearGradient(0, day - cao * 0.5, 0, h);
  s.addColorStop(0, `rgba(${suong},0)`); s.addColorStop(1, `rgba(${suong},.55)`);
  g.globalCompositeOperation = 'source-atop';
  g.fillStyle = s; g.fillRect(0, 0, w, h);
  return cv;
}

function dat(dai, cao) {
  const [cv, g] = tam(dai * S, cao * S);
  const o = (c, x, y, w, h) => { g.fillStyle = c; g.fillRect(x, y, w, h); };
  hat = 99;
  o('#0e0b1d', 0, 0, cv.width, cv.height);
  for (let hang = 0, y = 6; y < cv.height; hang++, y += 18) {
    for (let x = -hang * 17 % 34; x < cv.width; x += 34) {
      const w = 28 + (nn() * 8 | 0) - 2, toi = hang > 1;
      o(toi ? '#141028' : '#231c40', x, y, w, 15);
      o(toi ? '#1b1634' : '#372d60', x + 1, y, w - 2, 2);
      o('#0a0816', x, y + 13, w, 2);
      for (let i = 0; i < 5; i++) o(nn() < 0.5 ? '#0e0b1d' : '#2e2552', x + 2 + nn() * (w - 6), y + 3 + nn() * 9, 2 + nn() * 3, 2);
    }
  }
  o('#2c2450', 0, 0, cv.width, 7); o('#9d8ad8', 0, 0, cv.width, 2); o('#5a4a94', 0, 2, cv.width, 2);
  for (let x = 0; x < cv.width; x += 3) if (nn() < 0.3) { o('#1f3b4a', x, 5, 3, 2 + nn() * 7); if (nn() < 0.3) o('#3d7a72', x, 4, 2, 2); }
  return cv;
}

let K = null;
function tao(DAI, SAN, H) {
  const rong = 560 * S;
  const sao = []; hat = 5;
  for (let i = 0; i < 110; i++) sao.push([nn(), nn() * 0.55, nn() < 0.1 ? 3 : 2, nn() * 9]);
  const co = []; hat = 31;
  for (let x = 4; x < DAI; x += 7 + nn() * 16) co.push([x, 3 + nn() * 7, nn() * 9]);
  const truc = []; hat = 63;
  for (let x = 20; x < DAI; x += 46 + nn() * 80) truc.push([x, 70 + nn() * 80, nn() * 9]);
  const truoc = []; hat = 17;
  for (let x = 80; x < DAI * 1.4; x += 150 + nn() * 220) truoc.push([x, nn() * 9, 22 + nn() * 30]);
  K = {
    DAI, SAN, H, sao, co, truc, truoc,
    troi: bauTroi(rong, SAN * S + 8), trang: trang(), dat: dat(DAI, H - SAN + 8),
    xa: nui(rong + DAI * 0.12 * S, H * S, 300, 150, '#2e2257', '#6a4a8c', '150,80,130', 11),
    giua: nui(rong + DAI * 0.28 * S, H * S, 340, 110, '#1f1843', '#4a3a7a', '120,70,140', 23, true),
    gan: nui(rong + DAI * 0.45 * S, H * S, 372, 70, '#151031', '#2e2458', '70,50,110', 47),
  };
}

const o = (g, c, x, y, w, h) => { g.fillStyle = c; g.fillRect(x, y, w, h); };
const hop = (v) => Math.round(v * S) / S;

function sau(g, cam, t, W, dy = 0) { // dy: camera nâng lên thì lớp gần tụt xuống theo mặt đất
  g.drawImage(K.troi, 0, 0, W * S, K.troi.height, 0, 0, W, K.troi.height / S);
  for (const [x, y, c, p] of K.sao) { g.globalAlpha = 0.35 + 0.65 * Math.abs(Math.sin(t * 1.3 + p)); o(g, '#e6dcff', hop((((x * 560 - cam * 0.03) % 560) + 560) % 560), hop(y * K.SAN), c / S, c / S); }
  g.globalAlpha = 1;
  const tx = hop(W * 0.7 - cam * 0.03);
  quang(g, tx, 48, 95, '255,200,150', 0.45);
  g.drawImage(K.trang, tx - 25, 23, 50, 50);
  for (let i = 0; i < 6; i++) { // mây trôi
    const x = hop((((i * 137 - t * (3 + i % 3) - cam * 0.06) % 700) + 700) % 700 - 100), y = 24 + (i * 29) % 70;
    g.globalAlpha = 0.45;
    for (let j = 0; j < 7; j++) o(g, j < 3 ? '#8a5a9a' : '#4a3572', x + Math.abs(j - 3) * 9 + (j % 2) * 5, y + j, 90 - Math.abs(j - 3) * 20, 1);
  }
  g.globalAlpha = 1;
  const lop = (cv, he) => g.drawImage(cv, Math.round(cam * he * S), 0, W * S, cv.height, 0, 0, W, cv.height / S);
  lop(K.xa, 0.12); lop(K.giua, 0.28);
  for (let i = 0; i < 5; i++) quang(g, ((i * 173 - cam * 0.35 + t * 5) % 700 + 700) % 700 - 100, K.SAN - 30 + (i % 2) * 14, 70, '130,100,190', 0.13); // sương
  g.save();
  g.translate(0, dy * 0.45);
  lop(K.gan, 0.45);
  o(g, '#151031', 0, K.H - 1, W, 80);
  g.restore();
  g.save();
  g.translate(0, dy);
  // trúc đung đưa
  for (const [x, cao, p] of K.truc) {
    const sx = x - cam * 0.72;
    if (sx < -40 || sx > W + 40) continue;
    const lac = Math.sin(t * 0.9 + p) * 3;
    for (let i = 0; i < cao; i += 3) {
      const nghieng = (i / cao) ** 2 * lac, y = K.SAN - i - 3;
      o(g, i % 27 < 3 ? '#35305c' : '#161232', hop(sx + nghieng), y, 3, 3);
      if (i % 27 < 3) o(g, '#2a2650', hop(sx + nghieng), y, 1, 3);
      if (i % 27 === 0 && i > cao * 0.4) {
        for (const d of [-1, 1]) for (let j = 0; j < 12; j++) o(g, '#1d1940', hop(sx + nghieng + d * (j + 2) + (d > 0 ? 1 : 0)), hop(y - 4 + j * j / 18 + Math.sin(t * 2 + p + j) * 0.4), 1.5, j < 8 ? 2 : 1);
      }
    }
  }
  g.restore();
}

function den_long(g, x, SAN, t, p) {
  o(g, '#0c0918', x, SAN - 74, 3, 74); o(g, '#2b2148', x, SAN - 74, 1, 74); o(g, '#0c0918', x - 2, SAN - 6, 7, 6);
  o(g, '#0c0918', x, SAN - 74, 19, 2.5);
  const lac = Math.sin(t * 1.7 + p) * 2, lx = hop(x + 16 + lac), ly = SAN - 64;
  o(g, '#1a1226', x + 16, SAN - 73, 1, 9);
  const nhay = 0.92 + Math.sin(t * 11 + p) * 0.05 + Math.sin(t * 23 + p) * 0.03;
  quang(g, lx, ly + 8, 52 * nhay, '255,120,50', 0.6);
  o(g, '#e8b450', lx - 4, ly - 1, 9, 2); o(g, '#b02c28', lx - 5, ly + 1, 11, 3); o(g, '#e8472c', lx - 7, ly + 4, 15, 8); o(g, '#b02c28', lx - 5, ly + 12, 11, 3); o(g, '#e8b450', lx - 4, ly + 15, 9, 2);
  o(g, '#ff9a3c', lx - 4, ly + 4, 9, 8); o(g, '#ffd27a', lx - 2, ly + 5, 5, 6); o(g, '#fff0c0', lx - 1, ly + 7, 3, 2);
  for (const d of [-4, 0, 4]) o(g, '#8a1f20', lx + d, ly + 2, 0.5, 12);
  o(g, '#e8b450', lx, ly + 17, 1, 4); o(g, '#d8354a', lx - 1, ly + 21, 3, 5);
  quang(g, lx, SAN + 2, 30, '255,130,60', 0.28 * nhay); // hắt xuống đất
}

function giua(g, cam, t, W, BE, mo, HO) {
  const SAN = K.SAN;
  const trong = (x, le = 0) => HO.some(([a, b]) => x > a - le && x < b + le);
  for (let x = 180, i = 0; x < K.DAI; x += 260, i++) { const sx = hop(x - cam); if (sx > -70 && sx < W + 50 && !trong(x, 24)) den_long(g, sx, SAN, t, i * 2.1); }
  let tu = 0; // đất vẽ từng khúc, chừa hố
  for (const [a, b] of [...HO, [K.DAI, K.DAI]]) {
    const x0 = Math.max(tu, cam), x1 = Math.min(a, cam + W);
    if (x1 > x0) {
      g.drawImage(K.dat, Math.round(x0 * S), 0, Math.round((x1 - x0) * S), K.dat.height, hop(x0 - cam), SAN, x1 - x0, K.dat.height / S);
      if (x0 === tu && tu) o(g, '#6a58a8', hop(x0 - cam), SAN, 2, 60);
      if (x1 === a && a < K.DAI) o(g, '#6a58a8', hop(x1 - cam) - 2, SAN, 2, 60);
    }
    tu = b;
  }
  for (const [a, b] of HO) { // đáy hố tối, mực bốc lên
    if (b < cam || a > cam + W) continue;
    o(g, '#04020a', hop(a - cam), SAN + 16, b - a, 60);
    quang(g, (a + b) / 2 - cam, SAN + 46, (b - a) * 0.7, '130,80,220', 0.35 + Math.sin(t * 2 + a) * 0.08);
  }
  for (const [x, c, p] of K.co) { // cỏ lay
    const sx = x - cam;
    if (sx < -5 || sx > W + 5 || trong(x, 6)) continue;
    for (let j = -1; j <= 1; j++) for (let i = 0; i < c - Math.abs(j) * 2; i++) o(g, i > c - 4 ? '#5aa090' : '#234656', hop(sx + j * 2 + (i / c) ** 2 * (Math.sin(t * 2 + p) * 2 + j * 2)), SAN - i, 1, 1);
  }
  for (const b of BE) { // bệ gỗ treo dây
    const x = hop(b.x - cam);
    if (x > W || x + b.w < 0) continue;
    for (const d of [4, b.w - 6]) for (let y = b.y - 30; y < b.y; y += 3) o(g, y % 6 ? '#5a4668' : '#3a2c48', x + d + ((y / 3) % 2) * 0.5, y, 1.5, 2.5);
    o(g, '#0b0816', x - 1, b.y - 1, b.w + 2, 11);
    for (let i = 0; i < b.w; i += 13) {
      const w = Math.min(12, b.w - i);
      o(g, '#4a3154', x + i, b.y, w, 8); o(g, '#b48ac0', x + i, b.y, w, 1); o(g, '#6e4a78', x + i, b.y + 1, w, 1.5);
      o(g, '#2e1e38', x + i + 2, b.y + 4, w - 5, 0.5); o(g, '#2e1e38', x + i + 4, b.y + 6, w - 7, 0.5);
      o(g, '#d8b060', x + i + 1.5, b.y + 2.5, 1, 1);
    }
    for (let i = 8; i < b.w; i += 23) o(g, '#234656', x + i, b.y + 9, 1.5, 4 + (i % 7));
  }
  const cx = hop(K.DAI - 46 - cam); // cổng
  if (cx < W + 40) {
    if (mo) { quang(g, cx + 15, SAN - 24, 60, '110,230,255', 0.7); }
    o(g, '#05030d', cx + 5, SAN - 44, 21, 44);
    if (mo) for (let i = 0; i < 26; i++) { const a = t * 2 + i * 0.7, r = (i % 9) + 1; o(g, i % 3 ? '#7ff0ff' : '#ffffff', hop(cx + 15 + Math.cos(a) * r), hop(SAN - 22 + Math.sin(a) * r * 2), 1.5, 1.5); }
    for (const d of [-1, 26]) { o(g, '#6e2228', cx + d, SAN - 52, 6, 52); o(g, '#a83a38', cx + d + 4, SAN - 52, 1.5, 52); o(g, '#241830', cx + d - 1, SAN - 5, 8, 5); }
    o(g, '#a83a38', cx - 5, SAN - 48, 41, 4); o(g, '#e8b450', cx + 11, SAN - 56, 9, 8);
    o(g, '#241830', cx - 11, SAN - 60, 53, 5); o(g, '#4a3a6e', cx - 11, SAN - 60, 53, 1); o(g, '#241830', cx - 15, SAN - 63, 7, 4); o(g, '#241830', cx + 39, SAN - 63, 7, 4);
  }
}

function truocMat(g, cam, t, W) {
  const H = K.H;
  for (const [x, p, cao] of K.truoc) { // bụi lau đen sát ống kính
    const sx = x - cam * 1.4;
    if (sx < -40 || sx > W + 40) continue;
    for (let j = -3; j <= 3; j++) {
      const c = cao - Math.abs(j) * 4;
      for (let i = 0; i < c; i += 2) o(g, '#05030d', hop(sx + j * 4 + (i / c) ** 2 * (Math.sin(t * 1.5 + p + j) * 4 + j * 3)), H - i, i > c * 0.6 ? 1.5 : 2.5, 2);
    }
  }
  for (let i = 0; i < 22; i++) { // cánh hoa rơi
    const x = ((i * 91 - cam * 1.1 - t * (14 + i % 5 * 4)) % (W + 40) + W + 40) % (W + 40) - 20;
    const y = (i * 53 + t * (11 + i % 4 * 5)) % (H - 30);
    const lat = Math.sin(t * 4 + i);
    o(g, i % 3 ? '#e88ab0' : '#ffc4d8', hop(x + lat * 3), hop(y), lat > 0 ? 3 : 1.5, lat > 0 ? 1.5 : 2);
  }
  for (let i = 0; i < 14; i++) { // đom đóm
    const x = ((i * 137 - cam * 0.9 + Math.sin(t * 0.7 + i) * 26) % (W + 40) + W + 40) % (W + 40) - 20;
    const y = K.SAN - 20 - ((i * 31) % 60) + Math.sin(t * 1.3 + i * 2) * 9;
    const sang = Math.max(0, Math.sin(t * 2 + i * 1.7));
    if (sang > 0.05) { quang(g, x, y, 7, '200,255,150', sang * 0.8); o(g, '#f0ffc0', hop(x), hop(y), 1, 1); }
  }
  if (!K.toi || K.toi.width !== W) { // tối bốn góc
    const [cv, q] = tam(W, H);
    const s = q.createRadialGradient(W / 2, H / 2, H * 0.45, W / 2, H / 2, W * 0.66);
    s.addColorStop(0, 'rgba(4,2,12,0)'); s.addColorStop(1, 'rgba(4,2,12,.72)');
    q.fillStyle = s; q.fillRect(0, 0, W, H);
    K.toi = cv;
  }
  g.drawImage(K.toi, 0, 0);
}

window.Canh = { tao, sau, giua, truoc: truocMat, quang };
})();
