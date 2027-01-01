// Hình minh họa cho nguyền hồn (đốm hồn xanh) và xu (đồng tiền lỗ vuông), thay cho chữ ở mọi màn.
(() => {
'use strict';
const IK = window.IK;

// vẽ trong ô vuông cạnh s, tâm (x, y)
const VE = {
  hon(g, x, y, s) {
    const r = s / 2;
    g.save(); g.translate(x, y); g.lineJoin = 'round';
    g.beginPath(); g.moveTo(-r * 0.05, -r); g.bezierCurveTo(r * 0.15, -r * 0.55, r * 0.8, -r * 0.3, r * 0.72, r * 0.3); g.bezierCurveTo(r * 0.66, r * 1.02, -r * 0.66, r * 1.02, -r * 0.72, r * 0.3); g.bezierCurveTo(-r * 0.78, -r * 0.15, -r * 0.45, -r * 0.2, -r * 0.42, -r * 0.55); g.bezierCurveTo(-r * 0.2, -r * 0.35, -r * 0.25, -r * 0.75, -r * 0.05, -r); g.closePath();
    g.strokeStyle = '#0b0816'; g.lineWidth = s * 0.14; g.stroke(); g.fillStyle = '#3fb8f0'; g.fill();
    g.fillStyle = '#c8f4ff'; g.beginPath(); g.ellipse(0, r * 0.35, r * 0.44, r * 0.4, 0, 0, 7); g.fill();
    g.fillStyle = '#10304a'; for (const d of [-1, 1]) { g.beginPath(); g.ellipse(d * r * 0.19, r * 0.3, r * 0.1, r * 0.17, 0, 0, 7); g.fill(); }
    g.restore();
  },
  xu(g, x, y, s) {
    const r = s / 2 * 0.92;
    g.save(); g.translate(x, y);
    g.fillStyle = '#0b0816'; g.beginPath(); g.arc(0, 0, r * 1.14, 0, 7); g.fill();
    g.fillStyle = '#c8902c'; g.beginPath(); g.arc(0, 0, r, 0, 7); g.fill();
    g.fillStyle = '#ffd877'; g.beginPath(); g.arc(-r * 0.08, -r * 0.08, r * 0.76, 0, 7); g.fill();
    g.fillStyle = '#8a5a14'; g.fillRect(-r * 0.34, -r * 0.34, r * 0.68, r * 0.68);
    g.fillStyle = '#0b0816'; g.fillRect(-r * 0.22, -r * 0.22, r * 0.44, r * 0.44);
    g.restore();
  },
};
// nguyên liệu, đá khảm, năng lượng
const hop = (g, x, y, s, fn) => { g.save(); g.translate(x, y); g.scale(s / 20, s / 20); g.lineJoin = 'round'; g.strokeStyle = '#0b0816'; g.lineWidth = 2.4; fn((mau, pts) => { g.beginPath(); pts.forEach(([a, b], i) => (i ? g.lineTo(a, b) : g.moveTo(a, b))); g.closePath(); g.stroke(); g.fillStyle = mau; g.fill(); }); g.restore(); };
const o = (g, mau, x, y, w, h) => { g.fillStyle = mau; g.fillRect(x, y, w, h); };
Object.assign(VE, {
  giayDo: (g, x, y, s) => hop(g, x, y, s, (da) => { da('#e9dcb4', [[-6, -9], [4, -9], [8, -5], [8, 9], [-6, 9]]); da('#c8b886', [[4, -9], [4, -5], [8, -5]]); for (let i = -3; i <= 5; i += 4) o(g, '#8a7248', -3, i, 8, 1.4); }),
  dongDo: (g, x, y, s) => hop(g, x, y, s, (da) => { da('#b0582c', [[-9, 7], [-6, 0], [6, 0], [9, 7]]); da('#e08a4c', [[-6, 0], [-4, -7], [4, -7], [6, 0]]); o(g, '#ffc890', -3, -5.5, 5, 1.6); o(g, '#ffc890', -5, 2, 7, 1.4); }),
  mucTau: (g, x, y, s) => hop(g, x, y, s, (da) => { da('#2a2440', [[-5, -8], [3, -10], [6, 8], [-2, 10]]); o(g, '#d8b050', -3, -5, 6, 2.2); o(g, '#6a5a9a', -0.5, -1, 1.8, 7); }),
  nl: (g, x, y, s) => hop(g, x, y, s, (da) => { da('#7df08a', [[2, -10], [-7, 2], [-1, 2], [-3, 10], [7, -2], [1, -2]]); }),
});
for (const [k, ten] of [['H', 'daH'], ['T', 'daT'], ['L', 'daL'], ['D', 'daD'], ['pha', 'daPha'], ['huyet', 'daHuyet']]) VE[ten] = (g, x, y, s) => hop(g, x, y, s, (da) => { const mau = IK.DA[k].mau; da(mau, [[0, -10], [8, -3], [5, 8], [-5, 8], [-8, -3]]); da('rgba(255,255,255,.55)', [[0, -10], [-8, -3], [-2, -2]]); o(g, '#ffffff', 2, -4, 2, 2); });
IK.veBieuTuong = (g, loai, x, y, s) => VE[loai](g, x, y, s);

// tìm chỗ viết số lượng: tên đứng sát con số (trước hoặc sau) thì đổi thành hình
const TEN = [['nguyền hồn', 'hon'], ['xu', 'xu'], ['giấy dó', 'giayDo'], ['đồng đỏ', 'dongDo'], ['mực tàu', 'mucTau'], ['năng lượng', 'nl'], ['đá hỏa', 'daH'], ['đá thủy', 'daT'], ['đá lôi', 'daL'], ['đá độc', 'daD'], ['đá phá', 'daPha'], ['đá huyết', 'daHuyet']];
const LOAI = new Map(TEN);
const TU = TEN.map(([ten]) => ten).join('|');
const MAU = new RegExp(`(?<![\\p{L}])(${TU})(?![\\p{L}])(?=\\s*×?\\d)|(?<=\\d\\s?|\\+)(${TU})(?![\\p{L}])`, 'giu');
const tach = (s) => {
  MAU.lastIndex = 0;
  const ds = []; let cuoi = 0, m;
  while ((m = MAU.exec(s))) {
    const loai = LOAI.get(m[0].toLowerCase());
    if (!VE[loai]) continue;
    if (m.index > cuoi) ds.push(s.slice(cuoi, m.index));
    ds.push({ loai, ten: m[0] }); cuoi = m.index + m[0].length;
  }
  if (cuoi < s.length) ds.push(s.slice(cuoi));
  return ds.some((x) => typeof x !== 'string') ? ds : null;
};
IK.tachTien = tach;

// chữ trên canvas
const chuCu = IK.chuVien;
IK.chuVien = (g, s, x, y, co, mau, canh = 'center') => {
  const ds = typeof s === 'string' && tach(s);
  if (!ds) return chuCu(g, s, x, y, co, mau, canh);
  g.font = `800 ${co}px system-ui,sans-serif`;
  const rong = ds.map((p) => (typeof p === 'string' ? g.measureText(p).width : co * 1.15));
  let cx = x - rong.reduce((a, b) => a + b, 0) * (canh === 'center' ? 0.5 : canh === 'right' ? 1 : 0);
  ds.forEach((p, i) => {
    if (typeof p === 'string') chuCu(g, p, cx, y, co, mau, 'left');
    else VE[p.loai](g, cx + co * 0.575, y - co * 0.36, co * 1.05);
    cx += rong[i];
  });
};

// chữ trên các bảng (DOM)
const hinh = ({ loai, ten }) => {
  const c = document.createElement('canvas');
  c.width = c.height = 48; c.className = 'bt';
  c.title = ten[0].toUpperCase() + ten.slice(1); c.setAttribute('role', 'img'); c.setAttribute('aria-label', c.title);
  VE[loai](c.getContext('2d'), 24, 24, 42);
  return c;
};
const doi = (nut) => {
  if (nut.nodeType === 3) {
    const ds = tach(nut.nodeValue);
    if (ds && nut.parentNode && !/^(SCRIPT|STYLE)$/.test(nut.parentNode.nodeName)) nut.replaceWith(...ds.map((p) => (typeof p === 'string' ? document.createTextNode(p) : hinh(p))));
  } else if (nut.nodeType === 1) for (const c of [...nut.childNodes]) doi(c);
};
const css = document.createElement('style');
css.textContent = 'canvas.bt{width:1.25em!important;height:1.25em!important;vertical-align:-0.28em;margin:0 .1em;display:inline-block;position:static;background:none}';
document.head.append(css);
new MutationObserver((ds) => { for (const m of ds) { if (m.type === 'characterData') doi(m.target); else for (const n of m.addedNodes) doi(n); } }).observe(document.body, { childList: true, subtree: true, characterData: true });
doi(document.body);
})();
