// InkSoul: lõi chung. Mọi file khác gắn vào window.IK.
window.IK = window.IK || {};
(() => {
'use strict';
const IK = window.IK;
IK.THU = ['localhost', '127.0.0.1', '[::1]', ''].includes(location.hostname); // nút thử chỉ hiện khi chạy trên máy tính
IK.S = 2; IK.H = 216; IK.Z = 1.2; IK.VH = 216 / 1.2; IK.O = 16; IK.W = 384; IK.V = 320;
IK.kep = (v, a, b) => (v < a ? a : v > b ? b : v);
IK.tron = (a, b, k) => a + (b - a) * k;
IK.em = (k) => 1 - (1 - IK.kep(k, 0, 1)) ** 3;
IK.rnd = (a = 1, b) => (b === undefined ? Math.random() * a : a + Math.random() * (b - a));
IK.chon = (a) => a[Math.random() * a.length | 0];
IK.xao = (a) => { for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
IK.hatGiong = (s) => { let h = (s % 2147483646) + 1; return () => (h = (h * 16807) % 2147483647) / 2147483647; };
IK.rgb = (h) => [1, 3, 5].map((i) => parseInt(h.substr(i, 2), 16)).join(',');
// pha màu được gọi rất nhiều lần mỗi khung nên tính thẳng trên số, không cắt chuỗi
const kenh = (a, b, k) => { const v = Math.round(a + (b - a) * k); return v < 0 ? 0 : v > 255 ? 255 : v; };
IK.pha = (h1, h2, k) => {
  const a = parseInt(h1.slice(1, 7), 16), b = parseInt(h2.slice(1, 7), 16);
  return '#' + (0x1000000 | kenh(a >> 16, b >> 16, k) << 16 | kenh(a >> 8 & 255, b >> 8 & 255, k) << 8 | kenh(a & 255, b & 255, k)).toString(16).slice(1);
};
IK.tam = (w, h) => { const c = document.createElement('canvas'); c.width = Math.ceil(w); c.height = Math.ceil(h); return [c, c.getContext('2d')]; };

// ---------- vẽ điểm ảnh: dựng hình vào bộ đệm rồi tự thêm viền ----------
const bang = new Map();
const so = (hex) => {
  let v = bang.get(hex);
  if (v === undefined) { const n = parseInt(hex.slice(1), 16); v = (255 << 24 | (n & 255) << 16 | (n & 0xff00) | (n >> 16)) >>> 0; bang.set(hex, v); }
  return v;
};
// pha nhanh một điểm màu (ABGR) về ánh sáng ấm hoặc bóng lạnh, k từ 0 đến 256
const pha32 = (c, r, g, b, k) => (255 << 24
  | (((c >>> 16) & 255) * (256 - k) + b * k >> 8) << 16
  | (((c >>> 8) & 255) * (256 - k) + g * k >> 8) << 8
  | ((c & 255) * (256 - k) + r * k >> 8)) >>> 0;
const sangLen = (c, k) => pha32(c, 255, 240, 205, k);
const toiDi = (c, k) => pha32(c, 22, 10, 52, k);
// khối cho hình: viền sáng trên trái, bóng dưới phải, vạch tách giữa các bộ phận.
// Chỉ tô lên mảng màu (điểm có từ 2 láng giềng cùng màu) nên mắt, đốm sáng giữ nguyên.
// (trai, phai, dinh, day): khung bao phần có nét
function toKhoi(d, tmp, w, h, trai, phai, dinh, day) {
  const cao = day - dinh || 1;
  const dai = Math.max(3, Math.min(9, Math.round(cao / 12))), cheo = w + 1; // bề rộng dải khối theo cỡ hình
  const tong = tmp.length, xa = (j) => (j < 0 || j >= tong ? 0 : tmp[j]);
  for (let y = Math.max(1, dinh); y <= Math.min(h - 2, day); y++) for (let x = Math.max(1, trai); x <= Math.min(w - 2, phai); x++) {
    const i = y * w + x, c = tmp[i];
    if (!c) continue;
    const l = tmp[i - 1], r = tmp[i + 1], u = tmp[i - w], n = tmp[i + w];
    if ((l === c) + (r === c) + (u === c) + (n === c) < 2) continue;
    let m = c;
    if (!u || !l) m = sangLen(c, !u && !l ? 112 : 78);
    else if (!n || !r) m = toiDi(c, 104);
    else if (!xa(i - 2 * w) || (x > 1 && !tmp[i - 2])) m = sangLen(c, 34);
    else if (!xa(i + 2 * w) || (x < w - 2 && !tmp[i + 2])) m = toiDi(c, 56);
    else if (u !== c && l === c && r === c) m = toiDi(c, 46); // mép trên của bộ phận nằm dưới bộ phận khác
    else if (n !== c) m = toiDi(c, 30);
    const k = (y - dinh) / cao; // càng gần chân càng tối
    if (k > 0.55) m = toiDi(m, (k - 0.55) * 110 | 0);
    // dải khối trong từng bộ phận: cạnh dưới phải tối, cạnh trên trái sáng
    if (m === c) for (let j = 2; j <= dai; j++) {
      if (xa(i + j * cheo) !== c || xa(i + j * w) !== c) { m = toiDi(c, j <= dai / 2 ? 58 : 32); break; }
      if (xa(i - j * cheo) !== c) { m = sangLen(c, j <= dai / 2 ? 40 : 20); break; }
    }
    d[i] = m;
  }
}
// w x h: cỡ khung; (ox, oy): điểm gốc (thường là chân) trong khung
IK.pix = function (w, h, ox, oy) {
  const [cv, g] = IK.tam(w, h);
  const anh = g.createImageData(w, h), d = new Uint32Array(anh.data.buffer), tmp = new Uint32Array(w * h);
  let loc = null; // đang tô hoạ tiết: chỉ ghi lên điểm có màu này
  const dat = (x, y, c) => { if (x >= 0 && y >= 0 && x < w && y < h && (loc === null || d[y * w + x] === loc)) d[y * w + x] = c; };
  const B = {
    cv, ox, oy, w, h,
    xoa() { d.fill(0); return B; },
    // đoạn thẳng bo tròn, bán kính đổi dần từ r0 đến r1
    xuong(x0, y0, x1, y1, r0, r1, c) {
      const col = so(c); x0 += B.ox; y0 += B.oy; x1 += B.ox; y1 += B.oy;
      const r = Math.max(r0, r1), dx = x1 - x0, dy = y1 - y0, l = dx * dx + dy * dy || 1;
      const xa = Math.max(0, Math.floor(Math.min(x0, x1) - r)), xb = Math.min(w - 1, Math.max(x0, x1) + r);
      const ya = Math.max(0, Math.floor(Math.min(y0, y1) - r)), yb = Math.min(h - 1, Math.max(y0, y1) + r);
      for (let y = ya; y <= yb; y++) for (let x = xa; x <= xb; x++) {
        const k = Math.max(0, Math.min(1, ((x + 0.5 - x0) * dx + (y + 0.5 - y0) * dy) / l));
        const rr = r0 + (r1 - r0) * k, ex = x + 0.5 - x0 - dx * k, ey = y + 0.5 - y0 - dy * k;
        if (ex * ex + ey * ey <= rr * rr && (loc === null || d[y * w + x] === loc)) d[y * w + x] = col;
      }
      return B;
    },
    elip(cx, cy, rx, ry, c) {
      const col = so(c); cx += B.ox; cy += B.oy;
      for (let y = Math.floor(cy - ry); y <= cy + ry; y++) for (let x = Math.floor(cx - rx); x <= cx + rx; x++) {
        const a = (x + 0.5 - cx) / rx, b = (y + 0.5 - cy) / ry;
        if (a * a + b * b <= 1) dat(x, y, col);
      }
      return B;
    },
    da(pts, c) { // đa giác
      const col = so(c), p = pts.map(([x, y]) => [x + B.ox, y + B.oy]);
      let y0 = 1e9, y1 = -1e9;
      for (const q of p) { if (q[1] < y0) y0 = q[1]; if (q[1] > y1) y1 = q[1]; }
      for (let y = Math.max(0, Math.floor(y0)); y <= Math.min(h - 1, y1); y++) {
        const cat = [];
        for (let i = 0; i < p.length; i++) {
          const [ax, ay] = p[i], [bx, by] = p[(i + 1) % p.length];
          if ((ay <= y + 0.5) !== (by <= y + 0.5)) cat.push(ax + (y + 0.5 - ay) / (by - ay) * (bx - ax));
        }
        cat.sort((a, b) => a - b);
        for (let i = 0; i + 1 < cat.length; i += 2) for (let x = Math.round(cat[i]); x < Math.round(cat[i + 1]); x++) dat(x, y, col);
      }
      return B;
    },
    diem(x, y, c, rong = 1, cao = 1) { const col = so(c); for (let j = 0; j < cao; j++) for (let i = 0; i < rong; i++) dat(Math.round(x + B.ox) + i, Math.round(y + B.oy) + j, col); return B; },
    // vẽ fn nhưng chỉ giữ lại những điểm rơi đúng lên màu c (hoạ tiết không lan sang bộ phận khác)
    tren(c, fn) { loc = so(c) >>> 0; try { fn(); } finally { loc = null; } return B; },
    // vien: viền tối bao ngoài; sang: sáng phía trên; am: tối/ấm phía dưới; trang: chớp trắng khi trúng đòn
    xong(vien = '#0b0816', sang = null, am = null, trang = false) {
      tmp.set(d);
      const v = so(vien), s = sang && so(sang), a = am && so(am), t = so('#ffffff');
      // hình chỉ chiếm một phần tấm vẽ: đo khung bao rồi chỉ xử lý trong đó cho nhẹ máy
      let trai = w, phai = -1, dinh = h, day = -1;
      for (let y = 0, i = 0; y < h; y++) for (let x = 0; x < w; x++, i++) if (tmp[i]) { if (x < trai) trai = x; if (x > phai) phai = x; if (y < dinh) dinh = y; day = y; }
      if (!trang) toKhoi(d, tmp, w, h, trai, phai, dinh, day);
      for (let y = Math.max(0, dinh - 1); y <= Math.min(h - 1, day + 1); y++) for (let x = Math.max(0, trai - 1); x <= Math.min(w - 1, phai + 1); x++) {
        const i = y * w + x;
        const l = x > 0 ? tmp[i - 1] : 0, r = x < w - 1 ? tmp[i + 1] : 0, u = y > 0 ? tmp[i - w] : 0, n = y < h - 1 ? tmp[i + w] : 0;
        if (!tmp[i]) { if (l || r || u || n) d[i] = v; }
        else if (trang) d[i] = t;
        else if (s && !u) d[i] = s;
        else if (a && !n) d[i] = a;
      }
      g.putImageData(anh, 0, 0);
      return B;
    },
  };
  return B;
};
// dán hình đã dựng lên màn, gốc đặt tại (x, y), dir lật trái phải
IK.dan = (g, B, x, y, dir = 1, to = 1, xoay = 0, tamY = 0, lat = 1) => {
  g.save();
  g.translate(Math.round(x * 2) / 2, Math.round(y * 2) / 2);
  g.scale(dir * to, to * lat);
  if (xoay) { g.translate(0, -tamY); g.rotate(xoay); g.translate(0, tamY); }
  g.drawImage(B.cv, -B.ox / IK.S, -B.oy / IK.S, B.cv.width / IK.S, B.cv.height / IK.S);
  g.restore();
};
IK.chuVien = (g, s, x, y, co, mau, canh = 'center') => {
  g.font = `800 ${co}px system-ui,sans-serif`; g.textAlign = canh; g.lineJoin = 'round';
  g.lineWidth = Math.max(2, co * 0.22); g.strokeStyle = '#0b0816';
  g.strokeText(s, x, y); g.fillStyle = mau; g.fillText(s, x, y);
};
})();
