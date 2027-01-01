// Vẽ nhân vật và quái: mỗi khung dựng lại bộ khớp rồi tô từng điểm ảnh, tự thêm viền tối và viền sáng.
(() => {
'use strict';
const mau = new Map();
const rgb = (hex) => {
  let v = mau.get(hex);
  if (v === undefined) {
    const n = parseInt(hex.slice(1), 16);
    v = (255 << 24 | (n & 255) << 16 | (n & 0xff00) | (n >> 16)) >>> 0;
    mau.set(hex, v);
  }
  return v;
};

function tam(w, h, ox, oy) {
  const cv = document.createElement('canvas');
  cv.width = w; cv.height = h;
  const g = cv.getContext('2d');
  const anh = g.createImageData(w, h);
  const d = new Uint32Array(anh.data.buffer);
  const tmp = new Uint32Array(w * h);
  const dat = (x, y, c) => { if (x >= 0 && y >= 0 && x < w && y < h) d[y * w + x] = c; };

  const B = {
    cv, ox, oy,
    xoa() { d.fill(0); },
    // hình con nhộng: đoạn thẳng có bán kính đổi dần
    xuong(x0, y0, x1, y1, r0, r1, c) {
      const col = rgb(c); x0 += ox; y0 += oy; x1 += ox; y1 += oy;
      const r = Math.max(r0, r1), dx = x1 - x0, dy = y1 - y0, l = dx * dx + dy * dy || 1;
      for (let y = Math.floor(Math.min(y0, y1) - r); y <= Math.max(y0, y1) + r; y++) {
        for (let x = Math.floor(Math.min(x0, x1) - r); x <= Math.max(x0, x1) + r; x++) {
          const k = Math.max(0, Math.min(1, ((x + 0.5 - x0) * dx + (y + 0.5 - y0) * dy) / l));
          const rr = r0 + (r1 - r0) * k, ex = x + 0.5 - x0 - dx * k, ey = y + 0.5 - y0 - dy * k;
          if (ex * ex + ey * ey <= rr * rr) dat(x, y, col);
        }
      }
    },
    elip(cx, cy, rx, ry, c) {
      const col = rgb(c); cx += ox; cy += oy;
      for (let y = Math.floor(cy - ry); y <= cy + ry; y++) for (let x = Math.floor(cx - rx); x <= cx + rx; x++) {
        const a = (x + 0.5 - cx) / rx, b = (y + 0.5 - cy) / ry;
        if (a * a + b * b <= 1) dat(x, y, col);
      }
    },
    da(pts, c) { // đa giác
      const col = rgb(c);
      const p = pts.map(([x, y]) => [x + ox, y + oy]);
      const ys = p.map((q) => q[1]);
      for (let y = Math.floor(Math.min(...ys)); y <= Math.max(...ys); y++) {
        const cat = [];
        for (let i = 0; i < p.length; i++) {
          const [ax, ay] = p[i], [bx, by] = p[(i + 1) % p.length];
          if ((ay <= y + 0.5) !== (by <= y + 0.5)) cat.push(ax + (y + 0.5 - ay) / (by - ay) * (bx - ax));
        }
        cat.sort((a, b) => a - b);
        for (let i = 0; i + 1 < cat.length; i += 2) for (let x = Math.round(cat[i]); x < Math.round(cat[i + 1]); x++) dat(x, y, col);
      }
    },
    diem(x, y, c, rong = 1, cao = 1) { const col = rgb(c); for (let j = 0; j < cao; j++) for (let i = 0; i < rong; i++) dat(Math.round(x + ox) + i, Math.round(y + oy) + j, col); },
    // viền tối bao ngoài, viền sáng phía trên phải (ánh trăng), viền ấm phía dưới trái (ánh đèn)
    xong(vien, sang, am, trang) {
      tmp.set(d);
      const v = rgb(vien), s = sang && rgb(sang), a = am && rgb(am), t = rgb('#ffffff');
      for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
        const i = y * w + x;
        const l = x > 0 ? tmp[i - 1] : 0, r = x < w - 1 ? tmp[i + 1] : 0, u = y > 0 ? tmp[i - w] : 0, n = y < h - 1 ? tmp[i + w] : 0;
        if (!tmp[i]) { if (l || r || u || n) d[i] = v; }
        else if (trang) d[i] = t;
        else if (s && (!u || !r)) d[i] = s;
        else if (a && (!n || !l)) d[i] = a;
      }
      g.putImageData(anh, 0, 0);
      return B;
    },
  };
  return B;
}

const huong = (x, y, a, l) => [x + Math.sin(a) * l, y + Math.cos(a) * l]; // góc 0 là chĩa xuống, dương là ra trước
const tron = (a, b, k) => a + (b - a) * k;
const em = (k) => 1 - (1 - Math.max(0, Math.min(1, k))) ** 3;

// ---------- thư sinh ----------
const NG = tam(150, 120, 68, 100);

// tư thế: hong (độ cao hông), nghieng (thân), chân [đùi, ống], góc vũ khí a (0 là chĩa ra trước, âm là giơ lên),
// voi (tay vươn), h1 h2 (đặt thẳng hai bàn tay khi leo trèo), cat (vũ khí giắt sau lưng)
function tuDanh(s, p) { // ba vũ khí, mỗi thứ một lối đánh. u: lấy đà, k: vung, r: thu về
  const d = s.don, u = em(s.dt / d.tu), k = em((s.dt - d.tu) / (d.den - d.tu)), r = em((s.dt - d.den) / (d.dai - d.den));
  const lay = s.dt < d.tu, ve_ = s.dt > d.den;
  const di = (a, b, c) => (lay ? tron(a, b, u) : tron(b, c, k)); // từ a lấy đà tới b rồi vung tới c
  p.truoc = [0.55 + k * 0.35, 0.05]; p.sau = [-0.55 - k * 0.3, -0.75]; p.tayY = 4;
  if (s.vk === 1) { // quạt: phẩy cổ tay, đòn ba xoay như múa
    const bang = [[-1.15, -1.9, 0.15], [0.15, 1.1, -1.1], [-1.1, -3.0, 0.1]][s.n];
    p.a = di(...bang) - (ve_ ? 0.2 * r : 0);
    p.voi = s.n === 2 ? di(7, 6, 15) : di(7, 5, 10);
    p.nghieng = di(0.05, -0.08, 0.16); p.hong = -24;
    p.truoc = [0.35, -0.05]; p.sau = [-0.35, -0.45];
    if (s.n === 2) { p.hong = -26; p.truoc = [0.2, -0.1]; p.sau = [-0.25, -0.35]; }
  } else if (s.vk === 2) { // nghiên: gồng người kéo ra sau, nện, khựng rồi mới nhấc lên
    const bang = [[-2.35, -3.45, 1.15], [-0.6, -1.75, 1.35]][s.n];
    p.a = di(...bang); p.voi = di(4, 5, 13); p.tayY = 2;
    p.nghieng = di(0.05, s.n ? -0.2 : -0.3, s.n ? 0.8 : 0.68);
    p.hong = di(-23, s.n ? -27 : -19, s.n ? -14 : -16);
    p.truoc = [di(0.3, 0.45, 1.05), di(0, -0.1, 0.1)]; p.sau = [di(-0.3, -0.5, -0.95), di(-0.3, -0.7, -0.9)];
    if (ve_) { const n = Math.max(0, r * 2 - 1); p.a = tron(bang[2], -0.7, n); p.nghieng = tron(p.nghieng, 0.1, n); p.hong = tron(p.hong, -23, n); }
  } else if (s.n === 0) { // bút: đâm
    p.a = lay ? 0.1 : 0.04; p.voi = di(8, 1, 19) - (ve_ ? 7 * r : 0);
    p.nghieng = di(0.07, -0.14, 0.45); p.hong = -22 + k * 3;
    p.truoc = [0.55 + k * 0.6, 0.05]; p.sau = [-0.5 - k * 0.5, -0.6 - k * 0.2];
  } else if (s.n === 1) { // bút: hất từ dưới lên
    p.a = di(0.8, 2.6, -1.3) - (ve_ ? 0.18 * r : 0); p.voi = di(8, 6, 14);
    p.nghieng = di(0.07, 0.3, -0.12); p.hong = di(-23, -20, -24);
  } else { // bút: xoay người rồi bổ xuống
    p.a = di(-1.3, -2.95, 1.3) + (ve_ ? 0.08 * r : 0); p.voi = di(8, 6, 14);
    p.nghieng = di(0.07, -0.32, 0.64); p.hong = di(-23, -26, -18);
  }
  if (!s.dat) { p.truoc = [1.1, -0.4]; p.sau = [-0.3, -1.3]; p.hong = -26; }
}

function tuThe(s) {
  const t = s.gio, vk = s.vk || 0, tho = Math.sin(t * 2.6);
  // đứng: bút chúc ngược ra sau, quạt che trước ngực, nghiên vác vai
  const p = { hong: -24 + tho * 0.9, nghieng: [0.07, 0.03, 0.02][vk] + tho * 0.012, truoc: [0.22, 0.02], sau: [-0.24, -0.3], a: [2.55, -1.15, -2.4][vk] + tho * 0.035, voi: [6, 7, 2][vk], tayY: [7, 1, -3][vk] + tho * 0.6, dau: 0, h1: null, h2: null, cat: false };
  if (s.st === 'chay') {
    const c = s.chay, sai = [1, 0.7, 0.75][vk];
    const chan = (q) => { const d = Math.sin(q) * 0.95 * sai + 0.15; return [d, d - 0.25 - Math.max(0, Math.cos(q)) * 1.5 * sai]; };
    Object.assign(p, {
      hong: [-23, -24, -21][vk] - Math.abs(Math.cos(c)) * [3, 1.5, 4][vk], nghieng: [0.34, 0.16, 0.44][vk], truoc: chan(c), sau: chan(c + Math.PI),
      a: [2.78, -0.95, -2.55][vk] + Math.sin(c * 2) * [0.08, 0.12, 0.06][vk], voi: [7 + Math.sin(c) * 3, 8, 3][vk], tayY: [8, 2, -2][vk] });
  } else if (s.st === 'leo') { // bám dây: hai tay thay nhau nắm, hai chân quặp dây
    const c = Math.sin(s.chay);
    Object.assign(p, { hong: -22, nghieng: 0.02, truoc: [1.05 + c * 0.35, -0.5], sau: [0.75 - c * 0.35, -0.9], cat: true, h1: [10, -49 + c * 5], h2: [8, -48 - c * 5] });
  } else if (s.st === 'truot') { // trượt tường: một tay chống vách, một tay giữ thăng bằng
    Object.assign(p, { hong: -23, nghieng: -0.14, truoc: [1.15, -0.25], sau: [0.15, -0.75], cat: true, h1: [10, -45 + Math.sin(t * 30) * 0.5], h2: [-9, -24] });
  } else if (s.st === 'treo') { // treo mép: hai tay túm mép, chân đung đưa
    const l = Math.sin(t * 2.4) * 0.12;
    Object.assign(p, { hong: -2, nghieng: 0.02, truoc: [0.3 + l, -0.1 + l], sau: [-0.1 + l, -0.55 + l], cat: true, h1: [9, -29], h2: [7, -28] });
  } else if (s.st === 'leomep') { // đu người leo lên
    const k = s.len, giua = Math.sin(k * Math.PI);
    Object.assign(p, { hong: tron(-2, -22, k), nghieng: 0.1 + giua * 0.55, truoc: [0.3 + giua * 1.4, -0.2 - giua * 0.6], sau: [-0.2 - giua * 0.3, -0.5 - giua * 0.5], cat: true, h1: [8, tron(-29, -9, k)], h2: [4, tron(-28, -10, k)] });
  } else if (s.st === 'phanh') { // khựng chân, người ngả ra sau
    Object.assign(p, { hong: -21, nghieng: -0.26, truoc: [0.9, 0.55], sau: [-0.1, -0.95] });
  } else if (s.st === 'nhay') {
    Object.assign(p, { hong: -26, nghieng: 0.14, truoc: [1.25, -0.35], sau: [-0.2, -1.35], a: [2.3, -0.6, -2.6][vk], voi: [8, 9, 4][vk], tayY: 2 });
  } else if (s.st === 'roi') {
    Object.assign(p, { hong: -25, nghieng: 0.02, truoc: [0.65, 0.15], sau: [-0.5, -1.0], a: [-0.95, -1.6, -2.0][vk] + Math.sin(t * 20) * 0.05, voi: [8, 10, 4][vk], tayY: -2 });
  } else if (s.st === 'ne') {
    Object.assign(p, { hong: -14, nghieng: 0.9, truoc: [1.6, -0.3], sau: [0.6, -1.5], a: 2.9, voi: 6, tayY: 8 });
  } else if (s.st === 'dau') {
    Object.assign(p, { hong: -22, nghieng: -0.42, truoc: [0.7, 0.4], sau: [-0.3, -0.5], a: 2.1, voi: 4, tayY: 0, dau: -2 });
  } else if (s.st === 'danh') {
    if (s.giang) Object.assign(p, { a: 1.35, voi: 8, nghieng: 0.5, hong: -24, truoc: [1.3, -0.9], sau: [-0.2, -1.5], tayY: -2 }); // bổ từ trên không
    else tuDanh(s, p);
  }
  if (s.dap > 0) { const k = s.dap / 0.14; p.hong += 8 * k; p.nghieng += 0.18 * k; p.truoc = [p.truoc[0] + 0.7 * k, p.truoc[1] - 0.4 * k]; p.sau = [p.sau[0] + 0.4 * k, p.sau[1] - 0.9 * k]; }
  return p;
}

function nguoi(s) {
  const p = tuThe(s), B = NG;
  B.xoa();
  const hx = 0, hy = p.hong;
  const co = huong(hx, hy, Math.PI - p.nghieng, 19); // cổ
  const vai = [tron(hx, co[0], 0.82), tron(hy, co[1], 0.82)];
  const chan = (goc, lech, toi) => {
    const goi = huong(hx + lech, hy + 1, goc[0], 12), co2 = huong(goi[0], goi[1], goc[1], 12);
    B.xuong(hx + lech, hy + 1, goi[0], goi[1], 3.8, 3, toi ? '#171a33' : '#262b52');
    B.xuong(goi[0], goi[1], co2[0], co2[1], 3, 2.4, toi ? '#10121f' : '#1c1f38');
    B.xuong(goi[0] + (co2[0] - goi[0]) * 0.45, goi[1] + (co2[1] - goi[1]) * 0.45, co2[0], co2[1], 2.8, 2.6, toi ? '#4a4038' : '#8d7b62'); // xà cạp
    B.xuong(co2[0] - 1, co2[1] + 0.5, co2[0] + 4, co2[1] + 0.5, 2.2, 1.6, '#15101a'); // giày
  };
  const ga = p.a;
  const ban = [vai[0] + Math.cos(ga) * p.voi * 0.75 + 3, vai[1] + p.tayY + Math.sin(ga) * p.voi * 0.6]; // tay cầm bút
  const tay = (den, sang) => {
    const gx = (vai[0] + den[0]) / 2 - 2.5, gy = (vai[1] + den[1]) / 2 + 2.5; // khuỷu
    B.xuong(vai[0], vai[1], gx, gy, 3.6, 3, sang ? '#3b5ea8' : '#233766');
    B.xuong(gx, gy, den[0], den[1], 3.4, 2.4, sang ? '#3b5ea8' : '#233766');
    B.da([[gx - 2, gy], [gx + 3, gy + 1], [(gx + den[0]) / 2 - 1, (gy + den[1]) / 2 + 8]], sang ? '#2f4c8c' : '#1b2a4e'); // ống tay rộng
    B.elip(den[0], den[1], 2.3, 2.3, sang ? '#f2c9a0' : '#b98e74');
  };
  const bay = Math.sin(s.gio * 8) * 1.5 + (s.st === 'chay' ? 6 : s.st === 'nhay' ? 4 : 0);

  // vũ khí: 0 bút lông, 1 quạt giấy, 2 nghiên đá cán dài
  function veVuKhi(tx, ty, ga) {
  const ban = [tx, ty];
  const c = Math.cos(ga), sn = Math.sin(ga), tren = (l, lech = 0) => [ban[0] + c * l - sn * lech, ban[1] + sn * l + c * lech];
  const day = (l0, l1, r0, r1, col) => B.xuong(...tren(l0), ...tren(l1), r0, r1, col);
  if (s.vk === 1) {
    const mo = s.st === 'danh' ? 1.05 : 0.5, nan = (g2, r) => [ban[0] + Math.cos(ga + g2) * r, ban[1] + Math.sin(ga + g2) * r];
    const vanh = [-1, -0.6, -0.2, 0.2, 0.6, 1].map((k) => nan(k * mo, 21));
    B.da([ban, ...vanh], '#efe8d8');
    for (let i = 0; i < 5; i++) B.xuong(...vanh[i], ...vanh[i + 1], 1.2, 1.2, '#d8354a');
    for (const k of [-1, -0.5, 0, 0.5, 1]) B.xuong(...ban, ...nan(k * mo, 19), 0.6, 0.6, '#7a4a2c');
    B.elip(...ban, 2, 2, '#e0b24c');
  } else if (s.vk === 2) {
    day(-10, 24, 1.8, 1.8, '#5a3a2c'); day(-12, -9, 2.6, 2.6, '#e0b24c');
    day(24, 36, 8.5, 8.5, '#4a3f69'); day(26, 34, 5, 5, '#2a2244'); day(28, 32, 3, 3, '#0e0a1c');
    day(22, 24, 6, 6, '#e0b24c'); B.diem(...tren(33, -6), '#9d8ad8', 3, 2);
  } else {
    day(-11, 24, 1.5, 1.5, '#7a4a2c'); day(-11, 23, 0.6, 0.6, '#b87a48');
    day(-13, -11, 2.2, 2.2, '#e0b24c'); B.xuong(...tren(-13), ...tren(-17, 3 + Math.sin(s.gio * 7) * 2), 0.8, 0.8, '#d8354a');
    day(23, 27, 3, 3, '#e0b24c'); day(27, 33, 4.2, 3.4, '#efe8d8'); day(33, 40, 3.4, 0.5, '#2a1c2e'); day(31, 35, 2.4, 1.4, '#ff7a2f');
  }
  }
  if (p.cat) veVuKhi(vai[0] - 7, vai[1] + 7, -2.05); // giắt sau lưng, hai tay rảnh để leo
  tay(p.h2 || (s.vk === 1 ? [vai[0] - 4, vai[1] + 13] : [ban[0] - Math.cos(ga) * 7 - 2, ban[1] - Math.sin(ga) * 7 + 1]), false);
  chan(p.sau, -2, true);
  // tà áo sau bay theo đà
  B.da([[hx - 4, hy - 4], [hx + 2, hy - 4], [hx - 4 - bay, hy + 12], [hx - 10 - bay * 1.4, hy + 9]], '#1d2d58');
  chan(p.truoc, 2, false);
  // thân áo
  B.xuong(hx, hy - 1, vai[0], vai[1], 5.6, 6.6, '#2f4c8c');
  B.xuong(hx - 2, hy - 3, vai[0] - 2, vai[1] + 1, 3, 3.6, '#253d73');
  B.da([[hx - 6, hy - 3], [hx + 6, hy - 3], [hx + 8 - bay * 0.3, hy + 9], [hx + 2, hy + 7], [hx - 3 - bay * 0.6, hy + 10], [hx - 7 - bay * 0.6, hy + 7]], '#2f4c8c'); // vạt áo
  B.da([[hx + 1, hy - 2], [hx + 4, hy - 2], [hx + 5 - bay * 0.3, hy + 9], [hx + 2, hy + 7]], '#e9e2cf'); // nẹp áo
  B.xuong(vai[0] + 4, vai[1] - 3, hx + 3, hy - 5, 1.2, 1.2, '#e9e2cf'); // cổ chéo
  B.xuong(hx - 5.5, hy - 3, hx + 5.5, hy - 4, 2, 2, '#b98a2e'); // đai
  B.diem(hx - 4, hy - 5, '#ffd877', 9, 1);
  B.xuong(hx + 3, hy - 3, hx + 4 - bay * 0.5, hy + 6, 1.1, 0.8, '#c0342c'); B.elip(hx + 4 - bay * 0.5, hy + 8, 2, 2.4, '#e0b24c'); // ngọc bội
  // bầu mực sau lưng
  B.elip(hx - 8, hy - 2, 3.6, 4.4, '#5a3a2c'); B.diem(hx - 9, hy - 8, '#c9a25a', 3, 2); B.diem(hx - 10, hy - 4, '#8a5c42', 2, 3);
  // đầu
  const [dx, dy] = [co[0] + 1 + p.dau, co[1] - 6];
  B.elip(dx, dy, 7, 7.4, '#f2c9a0');
  B.elip(dx - 1.5, dy + 2.5, 5, 4.5, '#e3b18a'); B.elip(dx + 1.5, dy + 1, 4.8, 4.8, '#f7d5ae');
  B.da([[dx - 8, dy + 4], [dx - 7.5, dy - 5], [dx - 1, dy - 9.5], [dx + 6, dy - 7], [dx + 8, dy - 2], [dx + 3, dy - 3.5], [dx, dy - 1], [dx - 2, dy + 3], [dx - 4, dy + 7]], '#181226'); // tóc
  B.elip(dx - 2, dy - 10.5, 3.6, 3.4, '#181226'); // búi
  B.xuong(dx - 7, dy - 12.5, dx + 3, dy - 9, 0.7, 0.7, '#e0b24c'); // trâm
  B.diem(dx - 5, dy - 8, '#4a3b6e', 4, 1); B.diem(dx + 1, dy - 7, '#4a3b6e', 3, 1);
  B.xuong(dx - 6.5, dy - 3, dx + 6.5, dy - 4.5, 1, 1, '#d8354a'); // khăn trán
  if (s.st === 'dau') { B.diem(dx + 2, dy, '#181226', 4, 1); } else { B.diem(dx + 3, dy - 1, '#181226', 2, 3); B.diem(dx + 3, dy - 1, '#ffffff'); B.diem(dx + 2, dy - 3, '#181226', 4, 1); }
  B.diem(dx + 4, dy + 4, '#a85a58', 2, 1);
  // khăn cổ
  B.xuong(co[0] - 4, co[1] + 1, co[0] + 4, co[1], 2.6, 2.6, '#d8354a'); B.diem(co[0] - 3, co[1] - 1, '#ff6b72', 6, 1);
  if (!p.cat) veVuKhi(ban[0], ban[1], ga);
  tay(p.h1 || ban, true);
  B.xong('#0b0816', '#9fb4ff', null, s.trang);
  return { anh: B };
}

// ---------- bọ mực ----------
const BO = tam(100, 80, 50, 66);
function bo(s) {
  const B = BO, t = s.gio + s.lech;
  B.xoa();
  const gong = s.st === 'gong', lao = s.st === 'lao', k = gong ? Math.min(1, 1 - s.t / 0.55) : 0;
  const nen = lao ? 0.78 : 1 - k * 0.22 + Math.sin(t * 6) * 0.03, dai = lao ? 1.28 : 1 + k * 0.08;
  const cy = -15 * nen - 2;
  const chan = (x, pha, toi) => {
    const buoc = lao ? 7 : Math.sin(t * 11 + pha) * (gong ? 1 : 4), nhac = gong ? 0 : Math.max(0, Math.cos(t * 11 + pha)) * 3;
    const goi = [x * 1.5 + buoc * 0.4, cy - 1 - nhac], ban = [x * 1.9 + buoc, -1 - nhac];
    B.xuong(x * dai, cy + 5, goi[0], goi[1], 2.6, 1.8, toi ? '#140d26' : '#251846');
    B.xuong(goi[0], goi[1], ban[0], ban[1], 1.8, 0.8, toi ? '#140d26' : '#251846');
  };
  chan(-9, 0, true); chan(1, 2.1, true); chan(11, 4.2, true);
  B.elip(-5 * dai, cy, 15 * dai, 12 * nen, '#1b1133'); // mai
  B.elip(-6 * dai, cy - 2, 12 * dai, 8.5 * nen, '#2c1d52');
  B.elip(-8 * dai, cy - 5, 6 * dai, 3.4 * nen, '#46327c'); B.diem(-11 * dai, cy - 7 * nen, '#8d74d6', 3, 1);
  B.xuong(-5 * dai, cy - 11 * nen, -3 * dai, cy + 8 * nen, 0.6, 0.6, '#100a22');
  for (let i = 0; i < 4; i++) { const x = (-15 + i * 7) * dai, y = cy - 10 * nen + Math.abs(i - 1.5) * 2; B.da([[x - 2.5, y + 2], [x - 1 - i, y - 7 - Math.sin(t * 5 + i) * 1.5 - k * 3], [x + 2.5, y + 2]], '#2c1d52'); }
  const hx = 11 * dai, hy = cy + 3 + k * 2;
  B.elip(hx, hy, 8, 7.5 * nen, '#160e2c');
  const ham = lao ? 4 : 1.5 + Math.sin(t * 9) + k * 3;
  for (const d of [-1, 1]) B.da([[hx + 5, hy + d * 2], [hx + 14, hy + d * ham + 2], [hx + 11, hy + d * ham * 0.4 + 1], [hx + 4, hy + d * 4 + 1]], '#e6dcc8');
  const mat = gong || lao ? '#ff3355' : '#c9a8ff';
  B.diem(hx + 1, hy - 4, mat, 3, 3); B.diem(hx + 5, hy - 3, mat, 2, 2); B.diem(hx + 2, hy - 4, '#ffffff');
  chan(-12, 3.1, false); chan(-1, 5.2, false); chan(9, 1, false);
  B.xong('#05030d', '#a58cf0', '#5b3a8e', s.trang);
  return { anh: B };
}

// ---------- quạ giấy ----------
const QUA = tam(120, 100, 60, 50);
function qua(s) {
  const B = QUA, t = s.gio + s.lech;
  B.xoa();
  const gong = s.st === 'gong', lao = s.st === 'lao';
  const vo = lao ? 0.85 : Math.sin(t * (gong ? 24 : 10));
  const canh = (lech, c1, c2) => {
    const goc = [lech, -2];
    const giua = lao ? [-14 + lech, -12] : [-6 + lech, -6 - vo * 15];
    const mut = lao ? [-32 + lech, -13] : [-19 + lech, -3 - vo * 26];
    B.da([goc, giua, mut, [mut[0] + 7, mut[1] + 9], [giua[0] + 1, giua[1] + 9], [lech - 7, 4]], c1);
    B.da([goc, giua, mut, [giua[0] + 2, giua[1] + 4]], c2);
    B.xuong(goc[0], goc[1], mut[0], mut[1], 0.6, 0.4, '#6f6678');
  };
  canh(8, '#6f6880', '#948da4');
  B.da([[-8, -1], [-24, -5 + Math.sin(t * 6) * 2], [-18, 1], [-25, 7], [-7, 6]], '#a8a0b2'); // đuôi
  B.da([[-11, 0], [0, -8], [12, -3], [8, 8], [-4, 9]], '#e8e0cc'); // thân
  B.da([[-11, 0], [2, 2], [8, 8], [-4, 9]], '#bdb3a8');
  B.xuong(-11, 0, 8, 8, 0.6, 0.6, '#857a80'); B.xuong(-11, 0, 12, -3, 0.6, 0.6, '#857a80');
  B.da([[7, -6], [13, -14], [21, -9], [14, -1]], '#f6efdc'); // đầu
  B.da([[13, -14], [11, -21], [17, -12]], '#d8354a');
  B.da([[19, -11], [lao ? 34 : 29, -6], [18, -5]], '#d8472f'); B.xuong(20, -8, 27, -7, 0.5, 0.5, '#7a1d18');
  B.diem(14, -10, gong || lao ? '#ff2244' : '#1c1430', 3, 3); B.diem(15, -10, '#ffffff');
  B.diem(-1, -3, '#b02a3a', 4, 4); // ấn đỏ
  for (const x of [-2, 4]) B.xuong(x, 8, x + (lao ? -5 : 1), 14, 0.7, 0.6, '#3a2830');
  canh(-2, '#b4adc2', '#ece6f2');
  B.xong('#171023', '#ffffff', '#8a6d9c', s.trang);
  return { anh: B };
}

window.Ve = { nguoi, bo, qua };
})();
