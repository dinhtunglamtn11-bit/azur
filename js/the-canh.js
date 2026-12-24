// Khung cảnh mở thư theo châu lục, vẽ pixel. Canh.tao() dựng các lớp, Canh.ve() cho trồi lên.
export const Canh = (() => {
const g = null;
const PI = Math.PI;
let W = 200, H = 360, seed = 1, now = 0, t0 = 0, lop = [], canh = 0;
const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const hs = (i, m = 1) => (((Math.sin(i * 127.1 + 3.7) * 43758.5453) % 1 + 1) % 1) * m;
const ease = (v) => 1 - (1 - Math.max(0, Math.min(1, v))) ** 3;
let x2 = g; // nơi đang vẽ
const o = (c, x, y, w = 1, h = 1) => { x2.fillStyle = c; x2.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h)); };
const dia = (x, y, r, c, ry = r) => { for (let j = -Math.round(ry); j <= ry; j++) { const w = Math.round(r * Math.sqrt(Math.max(0, 1 - (j / (ry || 1)) ** 2))); o(c, x - w, y + j, w * 2 + 1, 1); } };
const da = (pts, c) => { // tô đa giác theo từng hàng, không răng mờ
  const ys = pts.map((p) => p[1]);
  for (let y = Math.floor(Math.min(...ys)); y <= Math.max(...ys); y++) {
    const xs = [];
    for (let i = 0, j = pts.length - 1; i < pts.length; j = i++)
      if ((pts[i][1] > y + .5) !== (pts[j][1] > y + .5)) xs.push(pts[i][0] + (pts[j][0] - pts[i][0]) * (y + .5 - pts[i][1]) / (pts[j][1] - pts[i][1]));
    xs.sort((a, b) => a - b);
    for (let k = 0; k + 1 < xs.length; k += 2) o(c, xs[k], y, Math.max(1, xs[k + 1] - xs[k]), 1);
  }
};
const net = (x0, y0, x1, y1, c, w = 1) => { const n = Math.ceil(Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0))) || 1; for (let i = 0; i <= n; i++) o(c, x0 + (x1 - x0) * i / n - (w - 1) / 2, y0 + (y1 - y0) * i / n - (w - 1) / 2, w, w); };
const may = (x, y, r, c, hi) => { dia(x, y, r, c, r * .5); dia(x - r * .8, y + r * .2, r * .6, c, r * .35); dia(x + r * .9, y + r * .15, r * .7, c, r * .38); dia(x - r * .2, y - r * .3, r * .55, c, r * .4); net(x - r * .5, y - r * .66, x + r * .1, y - r * .7, hi); };
const sao = (x, y, c, to) => { o('#fff', x, y); if (to) { o(c, x - 2, y, 2, 1); o(c, x + 1, y, 2, 1); o(c, x, y - 2, 1, 2); o(c, x, y + 1, 1, 2); } };
const chim = (x, y, f, c, s = 1) => { const d = Math.sin(f) * 3 * s; net(x, y, x - 4 * s, y - d, c, s > 1 ? 2 : 1); net(x, y, x + 4 * s, y - d, c, s > 1 ? 2 : 1); o(c, x - 1, y, 2, 2); };

/* ============ công cụ dựng cảnh ============ */
const BAY = [[0,8,2,10],[12,4,14,6],[3,11,1,9],[15,7,13,5]];
const rgb = (c) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
const pha = (a, b, t) => { const x = rgb(a), y = rgb(b); return '#' + x.map((v, i) => Math.round(v + (y[i] - v) * t).toString(16).padStart(2, '0')).join(''); };
// chuyển màu mịn bằng rắc ô, chia nhiều nấc giữa các màu mốc
function chuyen(y0, y1, moc, x0 = 0, x1 = W) {
  const n = (moc.length - 1) * 6, mau = Array.from({ length: n + 1 }, (_, i) => { const u = i / n * (moc.length - 1), k = Math.min(moc.length - 2, u | 0); return pha(moc[k], moc[k + 1], u - k); });
  y0 = Math.round(y0); y1 = Math.round(y1);
  for (let y = y0; y < y1; y++) {
    const u = (y - y0) / Math.max(1, y1 - y0 - 1) * n, k = Math.min(n - 1, u | 0), f = u - k;
    o(mau[k], x0, y, x1 - x0, 1);
    for (let x = x0; x < x1; x++) if (f * 16 > BAY[y & 3][x & 3]) o(mau[k + 1], x, y);
  }
}
const bong = (x, y, rx, ry = rx * .14, c = '#00000055') => dia(x, y, rx, c, ry);
// điểm lùi về phía điểm tụ (vx, vy)
const lui = (p, k, v) => [p[0] + (v[0] - p[0]) * k, p[1] + (v[1] - p[1]) * k];
// núi: sườn trái sáng, sườn phải tối, sống núi gồ ghề, có thể phủ tuyết
function nui(px, py, rong, chan, sang, toi, tuyet = 0, t1 = '#f4f8ff', t2 = '#a9bede') {
  let a = 0, b = 0, s = 0;
  for (let y = Math.round(py); y < chan; y++) {
    const u = (y - py) / (chan - py), w = rong * Math.pow(u, .92);
    a = Math.max(-3, Math.min(3, a + (rnd() - .5) * 2)); b = Math.max(-3, Math.min(3, b + (rnd() - .5) * 2)); s = Math.max(-6, Math.min(6, s + (rnd() - .46) * 2.4));
    const l = px - w + a * u * 2, r = px + w + b * u * 2, m = Math.max(l, Math.min(r, px + s * Math.min(1, u * 3) + w * .12));
    const phu = tuyet && u < tuyet + Math.sin(y * 1.7) * .03;
    o(phu ? t1 : sang, l, y, m - l, 1); o(phu ? t2 : toi, m, y, r - m, 1);
    if (tuyet && !phu && u < tuyet * 1.7 && y % 3 === 0) { o(t1, m - 3 - rnd() * w * .5, y, 2, 2); }
  }
}
// đất phẳng kéo từ chân trời xuống, vệt càng gần càng to
function dat(y0, moc, vet, n = 260) {
  chuyen(y0, H, moc);
  for (let i = 0; i < n; i++) { const u = rnd() ** .8, y = y0 + 1 + u * (H - y0 - 2); o(vet[i % vet.length], rnd() * W, y, 1 + u * 7 * rnd(), 1 + (u > .7)); }
}
// phản chiếu: lật những gì phía trên mép nước xuống dưới, hơi nhòe ngang
function phanChieu(y0, cao, dam = .42) {
  y0 = Math.round(y0);
  const ch = document.createElement('canvas'); ch.width = W; ch.height = H;
  const c = ch.getContext('2d'); lop.forEach((l) => c.drawImage(l, 0, 0)); c.drawImage(x2.canvas, 0, 0);
  for (let k = 0; k < cao && y0 - 1 - k >= 0; k++) {
    x2.globalAlpha = dam * (1 - k / cao * .7);
    x2.drawImage(ch, 0, y0 - 1 - k, W, 1, Math.round(Math.sin(k * .9) * (1 + k * .04)), y0 + k, W, 1);
  }
  x2.globalAlpha = 1;
}
const gon = (y0, y1, c, n) => { for (let i = 0; i < n; i++) { const u = rnd(), y = y0 + u * (y1 - y0); o(c, rnd() * W, y, 3 + u * 12 * rnd(), 1); } };
const lapLanh = (t, y0, y1, x0, x1, c, n) => { for (let i = 0; i < n; i++) if (Math.sin(t * 2.2 + i * 1.9) > .2) { const u = hs(i + 3); o(c, x0 + hs(i, x1 - x0), y0 + u * (y1 - y0), 2 + u * 5, 1); } };
let G = {}; // số đo dùng chung giữa phần tĩnh và phần động

const CANH = [];

/* ---------- Châu Á: tháp trên mỏm đá giữa hồ núi ---------- */
function thap(cx, chan, co) {
  let y = chan;
  o('#6a4a5a', cx - 20 * co, y - 4 * co, 40 * co, 4 * co); o('#a8808a', cx - 20 * co, y - 4 * co, 40 * co, 1); y -= 4 * co;
  for (let i = 0; i < 5; i++) {
    const w = (30 - i * 4.2) * co, h = (12 - i) * co, mw = w / 2 + 8 * co;
    o('#b8464a', cx - w / 2, y - h, w * .62, h); o('#7a2a3c', cx - w / 2 + w * .62, y - h, w * .38, h);
    for (const dx of [-.3, -.02, .26]) { o('#3a1020', cx + dx * w - co, y - h * .78, 2.6 * co, h * .6); o('#ffd878', cx + dx * w - co + 1, y - h * .7, Math.max(1, 1.4 * co), h * .45); }
    const yr = y - h;
    da([[cx - mw, yr - 1], [cx - w * .36, yr - 6 * co], [cx + w * .36, yr - 6 * co], [cx + mw, yr - 1], [cx + mw - 4, yr + 1], [cx - mw + 4, yr + 1]], '#2a1c40');
    net(cx - mw, yr - 1, cx - w * .36, yr - 6 * co, '#e89aa4'); net(cx - w * .36, yr - 6 * co, cx + w * .36, yr - 6 * co, '#c47a92');
    net(cx - mw, yr - 1, cx - mw - 3 * co, yr - 4 * co, '#2a1c40', 2); net(cx + mw, yr - 1, cx + mw + 3 * co, yr - 4 * co, '#2a1c40', 2);
    y = yr - 5 * co;
  }
  net(cx, y, cx, y - 14 * co, '#f2c14e', 2); for (let k = 0; k < 3; k++) dia(cx, y - (3 + k * 3.5) * co, (3 - k * .6) * co, '#ffd76a', 1);
}
function cayDao(goc, h, chan, co) {
  const X = (n) => goc + n * h * co, Y = (n) => chan + n * co;
  bong(X(8), Y(1), 20 * co);
  da([[X(-5), Y(2)], [X(3), Y(-8)], [X(8), Y(-40)], [X(5), Y(-76)], [X(10), Y(-76)], [X(16), Y(-40)], [X(13), Y(-8)], [X(20), Y(2)]], '#2e1422');
  net(X(12), Y(-44), X(42), Y(-64), '#2e1422', 3); net(X(10), Y(-68), X(30), Y(-94), '#2e1422', 3); net(X(9), Y(-58), X(-8), Y(-82), '#2e1422', 3);
  for (const [a, b, r] of [[-8,-86,12],[8,-84,14],[30,-96,13],[44,-68,13],[56,-60,8],[22,-60,9],[18,-98,10],[34,-78,9]]) {
    dia(X(a + 2), Y(b + 3), r * co, '#7a2e62', r * co * .8); dia(X(a), Y(b), r * co * .92, '#c4588a', r * co * .72); dia(X(a - 3 * h), Y(b - 3), r * co * .55, '#ef8cb2', r * co * .45);
    for (let i = 0; i < r * 2; i++) { const px = X(a) + (rnd() - .6 * h) * r * co * 1.4, py = Y(b) + (rnd() - .75) * r * co; o('#ffc8de', px, py, 2, 2); o('#fff4f8', px, py); }
  }
}
CANH.push({ ten: 'Châu Á', mau: '#ffb3c8',
  dung(L) {
    const hz = Math.round(H * .64), tx = W * .27, co = Math.max(.9, Math.min(1.35, H / 340));
    G = { hz, tx, sx: W * .7, sy: H * .3 };
    L(() => { chuyen(0, hz, ['#1c1248', '#3c2168', '#743680', '#c0567a', '#f28a70', '#ffc890']);
      for (let i = 0; i < 70; i++) { const y = rnd() * hz * .45; sao(rnd() * W, y, '#b8a0ff', i % 17 === 0); }
      dia(G.sx, G.sy, 36, '#ffd9a01c'); dia(G.sx, G.sy, 28, '#ffd9a030'); dia(G.sx, G.sy, 21, '#fff0cc');
      for (const [a, b, r] of [[-7,-5,5],[6,3,6],[-2,9,3]]) dia(G.sx + a, G.sy + b, r, '#f6dcae'); });
    L(() => { for (const [x, h, w] of [[.06,.2,.2],[.4,.27,.24],[.62,.18,.2],[.9,.3,.26]]) nui(W * x, hz - H * h, Math.max(50, W * w), hz, '#9a5a94', '#7c4484'); chuyen(hz - 16, hz, ['#9a5a94', '#d88a96']); });
    L(() => { for (const [x, h, w] of [[-.02,.17,.18],[.74,.2,.2],[1.05,.15,.2]]) nui(W * x, hz - H * h, Math.max(46, W * w), hz, '#62336c', '#472458');
      for (const [x, y, w] of [[.62, 14, .3], [.7, 9, .34], [.46, 5, .24], [.02, 7, .2]]) { o('#f2b4b866', W * x, hz - y, W * w, 2); o('#ffd8d040', W * x + 12, hz - y - 2, W * w - 30, 2); } });
    L(() => { // hồ và phản chiếu núi
      chuyen(hz, H, ['#e89a88', '#a85c8c', '#56336e', '#22163f']); phanChieu(hz, H - hz, .5); o('#ffd8c0', 0, hz, W, 1); gon(hz + 3, H, '#ffc8b833', 60); });
    L(() => { // mỏm đá cắm xuống hồ, tháp đứng trên đỉnh phẳng
      const dinh = hz - 30 * co, nuoc = hz + 12;
      da([[tx - 62 * co, nuoc], [tx - 44 * co, hz - 8], [tx - 32 * co, dinh + 8], [tx - 26 * co, dinh], [tx + 26 * co, dinh], [tx + 36 * co, dinh + 12], [tx + 44 * co, hz - 6], [tx + 66 * co, nuoc]], '#5a3054');
      da([[tx + 8 * co, dinh], [tx + 26 * co, dinh], [tx + 36 * co, dinh + 12], [tx + 44 * co, hz - 6], [tx + 66 * co, nuoc], [tx + 18 * co, nuoc], [tx + 22 * co, hz - 8]], '#361c3e');
      for (let i = 0; i < 46; i++) { const u = rnd(), y = dinh + 3 + u * (nuoc - dinh - 6), x = tx + (rnd() - .5) * (56 + u * 56) * co; net(x, y, x + 2, y + 3 + rnd() * 5, i % 3 ? '#2c1634' : '#8a5070'); }
      o('#3e5a48', tx - 27 * co, dinh - 1, 54 * co, 3); for (let i = 0; i < 26; i++) dia(tx + (rnd() - .5) * 60 * co, dinh + rnd() * 3, 2 + rnd() * 2, i % 2 ? '#2e4a3c' : '#56785a', 2);
      thap(tx, dinh, co);
      phanChieu(nuoc, Math.min(H - nuoc, 90), .34); o('#ffd8c055', tx - 66 * co, nuoc, 134 * co, 1); });
    L(() => { // hai bờ gần
      const b = H - 26;
      da([[0, H * .84], [W * .1, H * .86], [W * .22, H * .93], [W * .3, H], [0, H]], '#1e0e28'); net(0, H * .84, W * .1, H * .86, '#74406a'); net(W * .1, H * .86, W * .22, H * .93, '#74406a');
      da([[W, H * .82], [W * .86, H * .85], [W * .74, H * .93], [W * .66, H], [W, H]], '#1e0e28'); net(W, H * .82, W * .86, H * .85, '#74406a'); net(W * .86, H * .85, W * .74, H * .93, '#74406a');
      cayDao(8, 1, Math.min(b, H * .88), co); cayDao(W - 8, -1, Math.min(b, H * .87), co * 1.05); });
  },
  song(t) {
    const { hz } = G;
    for (let i = 0; i < 7; i++) if (Math.sin(t * 3 + i * 2) > -.3) o('#ffe8c066', G.sx - 14 + Math.sin(t * 1.5 + i) * 6 + hs(i, 10), hz + 8 + i * 9, 18 - i, 1);
    lapLanh(t, hz + 4, H - 4, 0, W, '#ffd8e055', 40);
    net(0, 5, W, 12, '#2a1018');
    for (let i = 0; i < 4; i++) { const gx = W * (i + .5) / 4, dai = 12 + (i % 2) * 12, x = gx + Math.sin(t * 1.4 + i * 1.7) * 3, y = 12 + dai; net(gx, 8, x, y - 7, '#2a1018'); dia(x, y, 11, '#ff8a3c26'); o('#f2c14e', x - 3, y - 8, 7, 2); dia(x, y, 6, '#c8283a', 6); dia(x - 2, y - 1, 3, '#ff6a4a', 5); o('#ffd27a', x - 1, y - 3, 2, 7); o('#f2c14e', x - 3, y + 6, 7, 2); o('#f2c14e', x, y + 8, 1, 5); }
    for (let i = 0; i < 34; i++) { const y = (t * (12 + i % 5 * 4) + hs(i, H)) % H, x = (hs(i + 9, W) + Math.sin(t * 1.3 + i) * 14 + t * 6) % W, l = Math.sin(t * 3 + i) > 0; o('#ffb6d0', x, y, l ? 3 : 2, l ? 1 : 2); o('#fff0f6', x, y); }
  } });

/* ---------- Châu Âu: lâu đài trên vách đá bên hồ băng ---------- */
function thapTron(cx, chan, w, cao, mai) {
  const da1 = ['#7c88b4', '#8b97c2', '#7984b0', '#646e9c', '#4e5784', '#3c446c'];
  for (let i = 0; i < w; i++) o(da1[Math.min(5, i / w * 6 | 0)], cx - w / 2 + i, chan - cao, 1, cao);
  for (let y = chan - cao + 5; y < chan; y += 5) for (let x = cx - w / 2 + (y % 2) * 2; x < cx + w / 2; x += 5) o('#00000028', x, y, 3, 1);
  o('#39406a', cx - w / 2 - 2, chan - cao, w + 4, 3); o('#aab6dc', cx - w / 2 - 2, chan - cao, w * .5, 1);
  const hm = w * 1.55;
  for (let k = 0; k < hm; k++) { const r = (w / 2 + 3) * (k + 1) / hm, y = chan - cao - hm + k; o(pha(mai, '#ffffff', .18), cx - r, y, r * .8, 1); o(mai, cx - r * .2, y, r * .7, 1); o(pha(mai, '#000000', .4), cx + r * .5, y, r * .5, 1); }
  net(cx - w / 2 - 2, chan - cao - 1, cx - 1, chan - cao - hm, '#eef4ff'); // viền tuyết
  net(cx, chan - cao - hm, cx, chan - cao - hm - 7, '#c9b070'); o('#d8323c', cx + 1, chan - cao - hm - 7, 6, 3);
  for (let y = chan - cao + 9; y < chan - 7; y += 13) { o('#232848', cx - w * .16 - 1, y - 1, 5, 8); o('#ffd878', cx - w * .16, y, 3, 6); o('#fff3c0', cx - w * .16, y, 1, 3); }
}
function thong(x, chan, cao, c) {
  bong(x, chan, cao * .26, 2);
  o('#241420', x - 1, chan - cao * .2, 3, cao * .2);
  for (let i = 0; i < 4; i++) { const w = cao * (.34 - i * .06), y = chan - cao * (.16 + i * .19); da([[x - w, y], [x, y - cao * .28], [x, y]], c); da([[x, y], [x, y - cao * .28], [x + w, y]], pha(c, '#000000', .35));
    net(x - w, y - 1, x, y - cao * .28, '#dceaff'); o('#aebfe6', x - w * .5, y - 1, w * .5, 1); }
}
CANH.push({ ten: 'Châu Âu', mau: '#a9d4ff',
  dung(L) {
    const hz = Math.round(H * .66), m = W * .66, co = Math.max(.85, Math.min(1.25, H / 340));
    G = { hz, m, co };
    L(() => { chuyen(0, hz, ['#060a20', '#0c1440', '#19285e', '#2c4680', '#52709f', '#8ba2c8']);
      for (let i = 0; i < 110; i++) sao(rnd() * W, rnd() * hz * .6, '#8fb0ff', i % 17 === 0);
      dia(W * .2, H * .2, 24, '#cfe0ff1c'); dia(W * .2, H * .2, 16, '#eef4ff'); dia(W * .2 + 7, H * .2 - 5, 14, '#0f1a46'); });
    L(() => { for (const [x, h, w] of [[.08,.27,.3],[.34,.19,.22],[.56,.25,.26],[.94,.31,.3]]) nui(W * x, hz - H * h, Math.max(56, W * w), hz, '#52699c', '#35497c', .36); chuyen(hz - 14, hz, ['#52699c', '#a8bcdc']); });
    L(() => { dat(hz, ['#c4d4f0', '#98aed8', '#6a84b8'], ['#e8f0ff', '#8ca2cc'], 90);
      for (let i = 0; i < W / 6; i++) { const x = i * 6 + rnd() * 6, c = 9 + rnd() * 9; da([[x - c * .3, hz + 2], [x, hz - c], [x + c * .3, hz + 2]], i % 2 ? '#1c3450' : '#24405e'); } });
    L(() => { // vách đá liền đất, lâu đài đứng trên đỉnh phẳng
      const ho = hz + 24, dinh = hz - 34 * co;
      da([[m - 92 * co, ho], [m - 70 * co, hz - 2], [m - 58 * co, dinh + 6], [m - 50 * co, dinh], [m + 50 * co, dinh], [m + 60 * co, dinh + 10], [m + 72 * co, hz - 4], [m + 98 * co, ho]], '#4a5580');
      da([[m + 16 * co, dinh], [m + 50 * co, dinh], [m + 60 * co, dinh + 10], [m + 72 * co, hz - 4], [m + 98 * co, ho], [m + 34 * co, ho], [m + 40 * co, hz - 8]], '#2b335a');
      for (let i = 0; i < 70; i++) { const u = rnd(), y = dinh + 4 + u * (ho - dinh - 8), x = m + (rnd() - .5) * (100 + u * 76) * co; net(x, y, x + 3, y + 3 + rnd() * 6, i % 3 ? '#242b4e' : '#7c88b4'); }
      for (const [a, b, w] of [[-56,0,20],[-66,22,16],[52,12,18],[70,34,14],[-30,30,12]]) { o('#eef4ff', m + a * co, dinh + b * co, w * co, 2); o('#b8c8ea', m + a * co + 2, dinh + b * co + 2, w * co - 4, 1); }
      o('#eef4ff', m - 52 * co, dinh - 1, 104 * co, 3);
      const c = co;
      o('#646e9c', m - 34 * c, dinh - 30 * c, 68 * c, 30 * c); o('#4e5784', m + 14 * c, dinh - 30 * c, 20 * c, 30 * c);
      for (let x = m - 34 * c; x < m + 32 * c; x += 8 * c) { o('#646e9c', x, dinh - 35 * c, 5 * c, 5 * c); o('#eef4ff', x, dinh - 35 * c, 5 * c, 1); }
      for (let y = dinh - 26 * c; y < dinh; y += 5) for (let x = m - 34 * c + (y % 2) * 3; x < m + 32 * c; x += 7) o('#00000022', x, y, 4, 1);
      thapTron(m + 6 * c, dinh - 26 * c, 18 * c, 46 * c, '#7a3a72'); thapTron(m - 16 * c, dinh - 28 * c, 12 * c, 26 * c, '#4a548c');
      thapTron(m - 38 * c, dinh, 16 * c, 52 * c, '#66407e'); thapTron(m + 38 * c, dinh, 16 * c, 44 * c, '#66407e');
      dia(m - 6 * c, dinh - 11 * c, 7 * c, '#1a1e38'); o('#1a1e38', m - 13 * c, dinh - 11 * c, 15 * c, 11 * c); o('#ffb85a', m - 10 * c, dinh - 9 * c, 9 * c, 9 * c); o('#7a4020', m - 6 * c, dinh - 9 * c, 1, 9 * c);
      // bậc thang đá từ cổng xuống bờ hồ
      let x = m - 6 * c, y = dinh + 1;
      for (let i = 0; y < ho - 2; i++) { const huong = (i / 5 | 0) % 2 ? 1 : -1; o('#c8d6f4', x - 4, y, 9 + i * .3, 1); o('#232a4a', x - 4, y + 1, 9 + i * .3, 1); x += huong * 3; y += 3; } });
    L(() => { const ho = hz + 24;
      chuyen(ho, H, ['#7e98c8', '#3c5690', '#152450']); phanChieu(ho, Math.min(H - ho, 140), .45); o('#e8f2ff', 0, ho, W, 1); gon(ho + 3, H, '#cfe0ff30', 50);
      // bờ tuyết gần và rừng thông mọc trên bờ
      da([[0, H * .84], [W * .14, H * .87], [W * .28, H * .95], [W * .34, H], [0, H]], '#d4e2fa'); da([[W, H * .83], [W * .84, H * .87], [W * .72, H * .95], [W * .64, H], [W, H]], '#c4d4f2');
      for (const [x, y, c] of [[30, .9, 46], [8, .93, 76], [52, .96, 34]]) thong(x, H * y, c * co, '#14344a');
      for (const [x, y, c] of [[W - 30, .89, 52], [W - 8, .93, 84], [W - 56, .96, 34]]) thong(x, H * y, c * co, '#14344a'); });
  },
  song(t) {
    const { hz, m, co } = G;
    x2.globalCompositeOperation = 'lighter';
    for (let x = 0; x < W; x += 2) { const y = H * .1 + Math.sin(x * .025 + t * .4) * 16 + Math.sin(x * .07 - t * .7) * 6, cao = 24 + Math.sin(x * .05 + t) * 12; o('#1fdc9a10', x, y, 2, cao); o('#3ad0e016', x, y + cao * .55, 2, cao * .45); o('#8a5cff0c', x, y - 9, 2, 12); }
    x2.globalCompositeOperation = 'source-over';
    lapLanh(t, hz + 28, H - 4, 0, W, '#dceaff55', 26);
    for (let i = 0; i < 7; i++) if (Math.sin(t * 5 + i * 2.3) > 0) o('#ffd87844', m - 40 * co + hs(i, 74) * co, hz + 40 + i * 6, 5, 1);
    for (let i = 0; i < 80; i++) { const to = i % 8 === 0 ? 2 : 1, y = (t * (10 + i % 6 * 5) + hs(i, H)) % H, x = (hs(i + 31, W) + Math.sin(t + i) * 7 + W) % W; o('#ffffff', x, y, to, to); }
  } });

/* ---------- Châu Phi: kim tự tháp và hố nước lúc hoàng hôn ---------- */
function kimTu(cx, chan, h, vp) {
  const trai = [cx - h * 1.1, chan], phai = [cx + h * .55, chan], sau = lui(phai, .3, vp), dinh = [cx, chan - h];
  da([[phai[0], chan + 1], [sau[0] + h * .9, chan + h * .1], [trai[0] + h * .4, chan + h * .16]], '#4a142455');
  da([trai, dinh, phai], '#c8603c'); da([phai, dinh, sau], '#722640');
  for (let y = dinh[1] + 5; y < chan; y += 5) { const u = (y - dinh[1]) / h; net(cx - h * 1.1 * u + 1, y, cx + h * .55 * u - 1, y, '#a84a36'); net(cx + h * .55 * u, y, cx + (sau[0] - cx) * u, y - (chan - sau[1]) * u, '#5a1c34'); }
  net(trai[0], trai[1], dinh[0], dinh[1], '#ffb060'); net(dinh[0], dinh[1], phai[0], phai[1], '#f09048');
}
function huou(x, chan, c, co, cui) {
  const X = (n) => x + n * co, Y = (n) => chan + n * co;
  bong(X(8), Y(0), 16 * co, 2);
  for (const [a, b] of [[0, -1], [5, 1], [14, -1], [19, 1]]) { da([[X(a), Y(-22)], [X(a + 3.4), Y(-22)], [X(a + b + 1.4), Y(-11)], [X(a + 1.4), Y(0)], [X(a), Y(0)], [X(a + b), Y(-11)]], c); }
  da([[X(-2), Y(-28)], [X(8), Y(-27)], [X(22), Y(-22)], [X(22), Y(-18)], [X(10), Y(-17)], [X(-1), Y(-19)]], c);
  const dau = cui ? [-20, -14] : [-11, -52];
  da([[X(-2), Y(-27)], [X(dau[0] + 2), Y(dau[1])], [X(dau[0] + 6), Y(dau[1] + 1)], [X(6), Y(-24)]], c);
  da([[X(dau[0] - 6), Y(dau[1] + 3)], [X(dau[0]), Y(dau[1] - 3)], [X(dau[0] + 6), Y(dau[1] - 1)], [X(dau[0] + 3), Y(dau[1] + 4)]], c);
  for (const k of [1, 4]) { net(X(dau[0] + k), Y(dau[1] - 2), X(dau[0] + k + 1), Y(dau[1] - 7), c); o(c, X(dau[0] + k), Y(dau[1] - 8), 2, 2); }
  net(X(22), Y(-21), X(26), Y(-11), c); o(c, X(25), Y(-11), 3, 4);
  for (let i = 0; i < 14; i++) o('#8a3428', X(rnd() * 20), Y(-26 + rnd() * 8), 2 * co, 2);
}
function keo(x, chan, cao, c) {
  bong(x + cao * .25, chan + 1, cao * .42, cao * .05, '#2a061055');
  da([[x - cao * .05, chan], [x, chan - cao * .5], [x + cao * .05, chan - cao * .5], [x + cao * .07, chan]], c);
  net(x, chan - cao * .48, x - cao * .24, chan - cao * .86, c, 3); net(x + cao * .03, chan - cao * .48, x + cao * .3, chan - cao * .82, c, 3); net(x + cao * .01, chan - cao * .5, x + cao * .08, chan - cao * .92, c, 2);
  for (const [a, b, r] of [[-.26, -.88, .27], [.32, -.85, .29], [.06, -.98, .34]]) { dia(x + a * cao, chan + b * cao, r * cao, c, cao * .065); dia(x + a * cao - 3, chan + b * cao - 3, r * cao * .72, c, cao * .055); net(x + (a - r * .6) * cao, chan + b * cao - cao * .075, x + (a + r * .2) * cao, chan + b * cao - cao * .09, '#c85030'); }
}
CANH.push({ ten: 'Châu Phi', mau: '#ffc15c',
  dung(L) {
    const hz = Math.round(H * .64), sx = W * .6, co = Math.max(.85, Math.min(1.3, H / 340)), vp = [sx, hz];
    G = { hz, sx, co, ho: hz + 30 * co };
    L(() => { chuyen(0, hz, ['#2a0c3a', '#6a1c4a', '#b0343e', '#e8622c', '#ffa030', '#ffd25a']);
      dia(sx, hz - 30, 56, '#ffd04a20'); dia(sx, hz - 30, 44, '#ffd04a38'); dia(sx, hz - 30, 33, '#ffe870'); dia(sx, hz - 30, 26, '#fff4ae');
      for (const [y, x, w] of [[hz - 62, sx - 70, 66], [hz - 44, sx + 6, 90], [hz - 20, sx - 96, 70], [hz - 88, sx + 20, 52]]) { o('#8a2444', x, y, w, 2); o('#8a2444', x + 8, y - 2, w * .6, 2); o('#ff9a50', x + 3, y + 2, w - 6, 1); } });
    L(() => { for (let x = 0; x < W; x++) { const y = hz - 4 - Math.max(0, Math.sin(x * .021) * 8 + Math.sin(x * .057) * 3); o('#8a2c3c', x, y, 1, hz - y + 1); } });
    L(() => { dat(hz, ['#b8503a', '#94382f', '#5e2024', '#340f18'], ['#d87040', '#702828', '#48161c'], 420);
      kimTu(W * .2, hz + 9, 66 * co, vp); kimTu(W * .42, hz + 4, 40 * co, vp); kimTu(W * .88, hz + 6, 52 * co, vp); });
    L(() => { // hố nước phản chiếu trời và đàn hươu
      const y0 = G.ho;
      huou(W * .66, y0 - 2, '#48121c', co * 1.05, false); huou(W * .8, y0 + 1, '#48121c', co * .85, true); keo(W * .93, y0 - 1, 60 * co, '#38101a');
      const hc = 34 * co, ch = document.createElement('canvas'); ch.width = W; ch.height = H; const truoc = x2; x2 = ch.getContext('2d');
      chuyen(y0, y0 + hc, ['#ffb850', '#e0603a', '#7a2448']); phanChieu(y0, hc, .55); x2 = truoc;
      for (let k = 0; k < hc; k++) { const u = (k + .5) / hc, nua = W * .34 * Math.sqrt(1 - (2 * u - 1) ** 2), cx = W * .6 + Math.sin(k * .8) * 2; x2.drawImage(ch, cx - nua, y0 + k, nua * 2, 1, cx - nua, y0 + k, nua * 2, 1); o('#3a1018', cx - nua - 2, y0 + k, 2, 1); o('#3a1018', cx + nua, y0 + k, 2, 1); if (k === 0) o('#3a1018', cx - nua, y0 - 1, nua * 2, 1); } });
    L(() => { keo(22, H * .88, 132 * co, '#1a050c');
      da([[0, H * .93], [W * .3, H * .91], [W * .62, H * .96], [W, H * .92], [W, H], [0, H]], '#22080e');
      for (let i = 0; i < 90; i++) { const x = rnd() * W, y = H * .93 + rnd() * H * .06, c = 5 + rnd() * 9; net(x, y, x + (rnd() - .5) * 6, y - c, i % 4 ? '#22080e' : '#6a2418'); } });
  },
  song(t) {
    const { hz, sx, ho, co } = G;
    for (let i = 0; i < 9; i++) chim((t * 9 + i * 13 + (i % 3) * 5) % (W + 60) - 30, H * .17 + Math.abs(i - 4) * 5 + Math.sin(t + i) * 2, t * 7 + i, '#38081a', .8);
    for (let i = 0; i < 8; i++) if (Math.sin(t * 3 + i * 1.6) > -.4) o('#fff0a0aa', sx - 16 + Math.sin(t * 1.4 + i) * 7 + hs(i, 14), ho + 4 + i * 3.6 * co, 20 - i, 1);
    for (let i = 0; i < W; i += 3) { const cao = 4 + hs(i, 10), lac = Math.sin(t * 1.8 + i * .08) * (cao * .25); net(i, H - 1, i + lac, H - 6 - cao, i % 5 ? '#1a050c' : '#5a1c14'); }
    for (let i = 0; i < 30; i++) { const x = (hs(i, W) + t * (5 + i % 4 * 3)) % W, y = hz - 30 + hs(i + 40, H - hz) + Math.sin(t * 1.5 + i) * 5; if (Math.sin(t * 2.5 + i * 2) > -.2) o(i % 3 ? '#ffc24a' : '#fff0a0', x, y); }
  } });

/* ---------- Châu Mỹ: đền bậc thang giữa rừng ---------- */
function denBac(cx, chan, co, vp) {
  const n = 7, th = 13 * co;
  bong(cx + 16 * co, chan + 1, 86 * co, 7, '#06241c66');
  for (let i = 0; i < n; i++) {
    const wb = (132 - i * 14) * co, wt = wb - 8 * co, y = chan - i * th;
    const bl = [cx - wb / 2, y], br = [cx + wb / 2, y], tl = [cx - wt / 2, y - th], tr = [cx + wt / 2, y - th];
    const k = .14, br2 = lui(br, k, vp), tr2 = lui(tr, k, vp);
    da([br, br2, tr2, tr], '#59503c'); // mặt hông
    da([bl, br, tr, tl], '#a89266'); // mặt trước
    o('#d8c590', tl[0], tl[1], wt, 2); net(tr[0], tr[1], tr2[0], tr2[1], '#8a7c58', 2);
    o('#80704e', bl[0] + 1, y - 2, wb - 2, 2);
    for (let x = tl[0] + 5; x < tr[0] - 4; x += 9) { o('#80704e', x, y - th + 4, 4, th - 8); o('#c4b07e', x, y - th + 4, 4, 1); }
    for (let k2 = 0; k2 < 14 * co; k2++) o(k2 % 3 ? '#8a7a54' : '#c8b482', bl[0] + 4 + rnd() * (wb - 8), y - 1 - rnd() * (th - 2), 1 + rnd() * 2, 1);
    if (i < 3) for (let m = 0; m < 5; m++) { const x = bl[0] + rnd() * wb; dia(x, y - 1, 2 + rnd() * 2, '#3e7a3c', 2); net(x, y, x + 1, y + 3 + rnd() * 4, '#2e6030'); }
  }
  // cầu thang dốc, chân rộng đỉnh hẹp
  const dinh = chan - n * th, a = 17 * co, b = 10 * co;
  da([[cx - a - 3, chan], [cx + a + 3, chan], [cx + b + 2, dinh], [cx - b - 2, dinh]], '#6a5c40');
  da([[cx - a, chan], [cx + a, chan], [cx + b, dinh], [cx - b, dinh]], '#d0bc88');
  for (let y = chan - 3; y > dinh; y -= 4) { const u = (chan - y) / (chan - dinh), w = a + (b - a) * u; o('#7c6c4a', cx - w, y, w * 2, 1); o('#eadab0', cx - w, y - 1, w * 2, 1); }
  // điện thờ trên đỉnh
  const w = 40 * co, h = 24 * co;
  const br = [cx + w / 2, dinh], tr = [cx + w / 2, dinh - h];
  da([br, lui(br, .14, vp), lui(tr, .14, vp), tr], '#59503c'); o('#a89266', cx - w / 2, dinh - h, w, h);
  o('#1c140c', cx - 6 * co, dinh - 16 * co, 12 * co, 16 * co); o('#ff9a3c', cx - 2 * co, dinh - 6 * co, 4 * co, 5 * co);
  for (const s of [-13, 13]) { o('#80704e', cx + s * co - 3, dinh - 18 * co, 6, 14 * co); }
  o('#d8c590', cx - w / 2 - 4, dinh - h - 4 * co, w + 8, 4 * co); for (let x = cx - w / 2; x < cx + w / 2 - 2; x += 7 * co) { o('#a89266', x, dinh - h - 11 * co, 4 * co, 7 * co); o('#d8c590', x, dinh - h - 11 * co, 4 * co, 1); }
}
function tan(x, chan, r, c) { dia(x, chan - r * .5, r, c, r * .72); dia(x - r * .25, chan - r * .72, r * .6, pha(c, '#c8ff90', .16), r * .42); for (let i = 0; i < r; i++) o(pha(c, '#d8ffa0', .34), x - r * .6 + rnd() * r, chan - r * .95 + rnd() * r * .5, 2, 1); }
function la(x, y, goc, dai, c, gan) {
  const dx = Math.cos(goc), dy = Math.sin(goc), m = [x + dx * dai * .5, y + dy * dai * .5], e = [x + dx * dai, y + dy * dai], w = dai * .2;
  da([[x, y], [m[0] - dy * w, m[1] + dx * w], e, [m[0] + dy * w, m[1] - dx * w]], c); net(x, y, e[0], e[1], gan);
  for (let k = .25; k < .85; k += .15) for (const s of [-1, 1]) net(x + dx * dai * k, y + dy * dai * k, x + dx * dai * (k + .12) - s * dy * w * .7, y + dy * dai * (k + .12) + s * dx * w * .7, gan);
}
CANH.push({ ten: 'Châu Mỹ', mau: '#8ff0b0',
  dung(L) {
    const hz = Math.round(H * .66), cx = W * .38, co = Math.max(.75, Math.min(1.15, H / 340, W / 200)), chan = hz + 22 * co, vp = [W * .72, hz];
    G = { hz, co, chan, tx: W * .84, ty: hz - 86 * co, ho: hz + 14 };
    L(() => { chuyen(0, hz, ['#0c2c4c', '#13607a', '#24a098', '#6ccc9c', '#c8e89a', '#fbf2a8']); dia(W * .66, H * .24, 30, '#fff8c020'); dia(W * .66, H * .24, 20, '#fff6b8'); });
    L(() => { for (const [x, h, w] of [[.1,.25,.28],[.55,.18,.24],[.98,.29,.3]]) nui(W * x, hz - H * h, Math.max(54, W * w), hz, '#4a9e88', '#348072'); chuyen(hz - 20, hz, ['#4a9e88', '#a8dcae']);
      may(W * .2, hz - H * .12, 18, '#dcf8e2', '#ffffff'); may(W * .76, hz - H * .1, 24, '#dcf8e2', '#ffffff'); });
    L(() => { dat(hz, ['#3e8a54', '#27683e', '#123e2a'], ['#5cb060', '#1e5434'], 200);
      for (let i = 0; i < W / 7; i++) tan(i * 7 + rnd() * 7, hz + 5, 8 + rnd() * 9, i % 2 ? '#1e6448' : '#2a7a52'); });
    L(() => { // vách đá có thác, chân vách chạm hồ
      const { tx, ty, ho } = G;
      da([[tx - 34, ho], [tx - 26, ty + 40], [tx - 20, ty + 4], [tx - 8, ty], [W, ty - 8], [W, ho]], '#2f6a58');
      da([[tx + 16, ty - 2], [W, ty - 8], [W, ho], [tx + 24, ho]], '#1e4a42');
      for (let i = 0; i < 90; i++) { const x = tx - 24 + rnd() * (W - tx + 24), y = ty + 4 + rnd() * (ho - ty - 8); net(x, y, x + 2, y + 2 + rnd() * 7, i % 3 ? '#1c443c' : '#4a8a6c'); }
      for (let x = tx - 22; x < W; x += 8) tan(x, ty + (x < tx + 4 ? 5 : 1), 7 + rnd() * 5, '#2a7a4a');
      o('#123430', tx - 2, ty, 16, 6); });
    L(() => { // sân đá và đường lát phối cảnh dẫn tới đền
      da([[cx - 92 * co, chan + 6], [cx - 62 * co, chan - 6], [cx + 80 * co, chan - 6], [cx + 112 * co, chan + 6]], '#7c7452');
      da([[cx - 19 * co, chan], [cx + 19 * co, chan], [cx + 56 * co, H], [cx - 52 * co, H]], '#8e845c');
      for (let k = 0, y = chan + 4; y < H; k++, y += 4 + k * 1.6) { const u = (y - chan) / (H - chan), a = cx + (-19 - 33 * u) * co, b = cx + (19 + 37 * u) * co; net(a, y, b, y, '#5e573c'); for (let x = a + (k % 2) * 6; x < b; x += 10 + u * 18) net(x, y, x + (x - cx) * .03, y + 3 + u * 7, '#5e573c'); }
      for (let i = 0; i < 60; i++) { const u = rnd(), y = chan + u * (H - chan); dia(cx + (rnd() - .5) * (40 + u * 70) * co, y, 1 + u * 2, i % 2 ? '#4a8a44' : '#a89c70', 1); }
      denBac(cx, chan, co, vp); });
    L(() => { // bụi rậm mọc từ đất, che hai góc chân đền
      for (const [x, y, r] of [[6, .83, 26], [cx - 82 * co, .8, 15], [34, .9, 22], [cx + 88 * co, .815, 14], [W - 18, .84, 30], [W - 58, .93, 24], [W * .16, .97, 26]]) { bong(x, H * y, r * 1.1, 4, '#041c1466'); tan(x, H * y + 2, r, '#155a38'); }
      da([[0, H * .9], [W * .22, H * .94], [W * .26, H], [0, H]], '#0c3424'); da([[W, H * .9], [W * .74, H * .95], [W * .7, H], [W, H]], '#0c3424');
      for (const [x, y, s] of [[-2, H, 1], [W + 2, H, -1]]) for (let i = 0; i < 6; i++) la(x, y, s > 0 ? -1.55 + i * .27 : -1.6 - i * .27, (50 + (i % 3) * 14) * co, i % 2 ? '#14603a' : '#1e7a44', '#62c46c');
      for (let i = 0; i < 4; i++) { la(-6, -6, .2 + i * .34, 44 + (i % 2) * 14, i % 2 ? '#0c3a2c' : '#145034', '#348a52'); la(W + 6, -6, 2.94 - i * .34, 44 + (i % 2) * 16, i % 2 ? '#0c3a2c' : '#145034', '#348a52'); } });
  },
  song(t) {
    const { tx, ty, ho, hz } = G, y1 = ho + 2;
    o('#8fd8f0', tx, ty + 2, 12, y1 - ty - 2); o('#c8f0fc', tx + 2, ty + 2, 4, y1 - ty - 2);
    for (let i = 0; i < 40; i++) { const y = ty + 2 + (t * (55 + i % 5 * 14) + hs(i, y1 - ty)) % (y1 - ty - 2); o(i % 3 ? '#ffffff' : '#4aa8d8', tx + hs(i + 7, 11), y, 1, Math.min(7, y1 - y)); }
    dia(tx + 6, y1 + 4, 28, '#2a8a9a', 6); dia(tx + 6, y1 + 4, 22, '#4ab0c0', 4); o('#9adce8', tx + 4, y1 + 5, 4, 3);
    for (let i = 0; i < 8; i++) dia(tx + 6 + Math.sin(t * 2 + i * 2) * 10, y1 + Math.sin(t * 3 + i) * 2, 3 + i % 3, '#e8fcffbb', 2);
    for (let k = 0; k < 2; k++) o('#c8f4ff88', tx + 6 - 12 - ((t * 9 + k * 8) % 14), y1 + 5 + k, 3, 1), o('#c8f4ff88', tx + 6 + 12 + ((t * 9 + k * 8) % 14), y1 + 5 + k, 3, 1);
    for (const [k, c] of [[0, '#e8403a'], [1, '#2a8ae0'], [2, '#f2b428']]) { const x = (t * (16 + k * 4) + k * 80) % (W + 80) - 40, y = H * (.11 + k * .06) + Math.sin(t * 2 + k) * 5; chim(x, y, t * 8 + k, c, 1.6); o(c, x - 7, y + 1, 6, 2); o('#fff', x + 2, y - 1, 2, 2); }
    for (let i = 0; i < 26; i++) { const x = hs(i, W) + Math.sin(t * .8 + i) * 9, y = hz - 10 + hs(i + 2, H - hz) + Math.cos(t + i) * 6; if (Math.sin(t * 3 + i * 1.7) > 0) { dia(x, y, 2, '#d8ff7a44'); o('#f4ffb0', x, y); } }
  } });

/* ---------- Châu Đại Dương: bãi biển dưới chòm Nam Thập ---------- */
function dua(x, chan, cao, nghieng) {
  bong(x + 14, chan + 2, cao * .34, 3, '#3a204055');
  const tx = x + nghieng, ty = chan - cao;
  for (let i = 0; i < 16; i++) { const u = i / 16, v = (i + 1.3) / 16, w = 6 - u * 2.6; net(x + nghieng * u * u, chan - cao * u, x + nghieng * v * v, chan - cao * v, i % 2 ? '#5a3020' : '#8a5434', Math.round(w)); }
  for (const g0 of [-3, -2.45, -1.85, -1.25, -.65, -.05, .45]) { let px = tx, py = ty, a = g0; const c = g0 < -1.5 ? '#1c7a54' : '#125c46';
    for (let k = 0; k < 11; k++) { const nx = px + Math.cos(a) * cao * .06, ny = py + Math.sin(a) * cao * .06; net(px, py, nx, ny, '#2a9a62', 2); const d = cao * .09 * (1 - k / 13); net(nx, ny, nx - 2, ny + d, c, 2); net(nx, ny, nx + 3, ny + d * .7, c); px = nx; py = ny; a += (Math.cos(g0) < 0 ? -.13 : .13); } }
  dia(tx - 2, ty + 3, 3, '#8a5a2a'); dia(tx + 3, ty + 4, 3, '#5a3418');
}
CANH.push({ ten: 'Châu Đại Dương', mau: '#7fe8ff',
  dung(L) {
    const hz = Math.round(H * .56), sx = W * .42, co = Math.max(.85, Math.min(1.3, H / 340)), bai = H * .78;
    G = { hz, sx, co, bai, mep: (x) => bai + Math.sin(x * .028) * 9 + (x / W) * 16 };
    L(() => { chuyen(0, hz, ['#080e38', '#19256a', '#423e94', '#a85c9a', '#f8907a', '#ffc680']);
      for (let i = 0; i < 80; i++) sao(rnd() * W, rnd() * hz * .45, '#9ab8ff');
      for (const [a, b] of [[.76, .06], [.76, .2], [.69, .12], [.82, .11], [.79, .15]]) sao(W * a, H * b, '#bfe0ff', true);
      dia(sx, hz - 3, 34, '#ffe0a026'); dia(sx, hz - 3, 22, '#ffe8a8'); dia(sx, hz - 3, 17, '#fff6d0');
      for (const [y, x, w] of [[hz - 30, sx - 80, 70], [hz - 18, sx + 14, 84], [hz - 52, sx + 40, 46]]) { o('#8a4c94', x, y, w, 2); o('#8a4c94', x + 10, y - 2, w * .5, 2); o('#ffb090', x + 3, y + 2, w - 6, 1); } });
    L(() => { chuyen(hz, H, ['#e8a090', '#6a74b0', '#2a6ca8', '#1a8ca8', '#3ab8b8']); o('#ffe8d0', 0, hz, W, 1); gon(hz + 3, bai, '#ffffff26', 80); });
    L(() => { // đảo núi lửa nằm trên đường chân trời, có bóng nước
      const x = W * .76;
      da([[x - 66, hz], [x - 34, hz - 20], [x - 12, hz - 46], [x + 6, hz - 46], [x + 24, hz - 24], [x + 64, hz]], '#4c2a66');
      da([[x + 2, hz - 46], [x + 6, hz - 46], [x + 24, hz - 24], [x + 64, hz], [x + 14, hz]], '#321c50');
      net(x - 66, hz, x - 34, hz - 20, '#e07a94'); net(x - 34, hz - 20, x - 12, hz - 46, '#e07a94'); o('#ff9a5a', x - 11, hz - 47, 17, 2);
      for (let i = 0; i < 24; i++) dia(x - 58 + rnd() * 112, hz - 2, 3 + rnd() * 3, '#23204a', 3);
      phanChieu(hz, 46, .4); o('#ffe8d066', x - 68, hz, 136, 1); });
    L(() => { // bãi cát
      for (let x = 0; x < W; x++) { const y = G.mep(x); o('#c89878', x, y, 1, 7); o('#e8c090', x, y + 7, 1, H - y - 7); }
      for (let i = 0; i < 500; i++) { const x = rnd() * W, y = G.mep(x) + 8 + rnd() * (H - G.mep(x) - 8); o(['#f8dcae', '#c8986c', '#d8a878'][i % 3], x, y, 1 + (i % 9 === 0), 1); }
      for (let i = 0; i < 9; i++) { const x = rnd() * W, y = G.mep(x) + 14 + rnd() * 40; bong(x, y + 2, 5, 1.5, '#6a3a4055'); if (i % 3 === 0) { for (let k = -2; k < 3; k++) net(x, y + 2, x + k * 2.4, y - 3, k % 2 ? '#ff9a8a' : '#ffc0b0'); } else dia(x, y, 2 + rnd() * 3, i % 2 ? '#8a6a70' : '#f4e0d0', 2); }
      dua(W * .1, H * .86, 118 * co, 26 * co); dua(W * .04, H * .9, 84 * co, -2); dua(W * .93, H * .9, 96 * co, -24 * co);
      for (const [x, y, c] of [[W * .1, .87, '#1c5a48'], [W * .93, .91, '#1c5a48']]) for (let i = 0; i < 9; i++) la2(x, H * y, -3 + i * .35, 14 + rnd() * 10, c); });
  },
  song(t) {
    const { hz, sx, mep } = G;
    for (let i = 0; i < 22; i++) { const u = i / 22, y = hz + 3 + u * (G.bai - hz - 8), w = 6 + u * 30 + Math.sin(t * 3 + i * 1.7) * 6; if (Math.sin(t * 2.4 + i * 2.1) > -.5) o(i % 2 ? '#ffe8b0cc' : '#ffc890aa', sx - w / 2 + Math.sin(t * 1.3 + i) * 4, y, w, 1); }
    lapLanh(t, hz + 6, G.bai - 6, 0, W, '#cfeeff66', 34);
    const day = (Math.sin(t * 1.3) + 1) / 2; // sóng vỗ vào rồi rút
    for (let x = 0; x < W; x++) { const y = mep(x) + Math.sin(x * .12 + t * 2) * 1.5, xa = 3 + day * 9;
      o('#4ac4c0aa', x, y, 1, xa); o('#ffffff', x, y + xa, 1, 2); if ((x * 7 + (t * 8 | 0)) % 13 < 5) o('#ffffffaa', x, y + xa - 3);
      o('#e8ffff88', x, mep(x) - 10 + day * 8 + Math.sin(x * .07 - t) * 2); }
    const nhip = (t % 5) / 1.2; // cá nhảy
    if (nhip < 1) { const x = W * .6 + nhip * 34, y = hz + 36 - Math.sin(nhip * PI) * 26; dia(x, y, 5, '#2a3a6a', 2); da([[x - 4, y], [x - 9, y - 3], [x - 9, y + 3]], '#2a3a6a'); o('#ffc890', x - 1, y - 2, 4, 1); if (nhip < .15 || nhip > .85) for (let i = -2; i < 3; i++) o('#ffffff', W * (nhip < .5 ? .6 : .6) + (nhip > .5 ? 34 : 0) + i * 4, hz + 36 - Math.abs(i) % 2 * 4, 2, 2); }
  } });
function la2(x, y, goc, dai, c) { const e = [x + Math.cos(goc) * dai, y + Math.sin(goc) * dai]; da([[x - 2, y], [(x + e[0]) / 2 - 2, (y + e[1]) / 2 - 3], e, [x + 2, y]], c); net(x, y, e[0], e[1], '#3a9a66'); }

return {
  ten: CANH.map((c) => c.ten),
  tao(i, w, h) { W = w; H = h; lop = []; G = {}; seed = 101 + i * 977; CANH[i].dung((ve) => { const c = document.createElement('canvas'); c.width = W; c.height = H; x2 = c.getContext('2d'); ve(); lop.push(c); }); return { lop, G }; },
  // vẽ cả cảnh vào ctx; phần động nằm dưới lớp tiền cảnh
  ve(i, canh, t, ctx, p) {
    G = canh.G; x2 = ctx; ctx.imageSmoothingEnabled = false; ctx.globalAlpha = 1;
    ctx.fillStyle = '#000'; ctx.fillRect(0, 0, W, H);
    canh.lop.forEach((l, k) => {
      const v = !k ? 1 : 1 - (1 - Math.max(0, Math.min(1, (p - k * .14) / .8))) ** 3;
      ctx.drawImage(l, 0, Math.round((1 - v) * H * (.3 + k * .14)));
      if (k === canh.lop.length - 2) CANH[i].song(t);
    });
    if (p < .5) { ctx.globalAlpha = 1 - p / .5; ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, W, H); ctx.globalAlpha = 1; }
  },
};
})();
