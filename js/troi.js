// Cảnh nền động của từng phong cách. Mỗi tiếng góp công trình và hiệu ứng riêng.
// Chỉ vẽ ở sảnh và màn chọn mục; màn làm bài dùng nền trơn cho dễ đọc và đỡ tốn máy.
import { get, dangToi, theme } from './caidat.js';

let canvas = null;
let frame = 0;
let shown = false;

// c: tower (bóng công trình), accent, light, pink, red, face, glass
const p = (tower, accent, light, pink, red, face, glass) => ({ tower, accent, light, pink, red, face, glass });

// Hoàng hôn: mỗi tiếng một bầu trời
const SKY = {
  Trung: {
    sang: { bands: ['#3a0f2e', '#621538', '#8f1f3c', '#bd2f3a', '#e0483a', '#f27238', '#fba143', '#ffcf5e'], city: '#5c1630', ground: '#2e1420', road: '#43202e', clouds: ['#c4434f', '#f27a5c'], stars: 10, ...p('#2b0a18', '#ffb53a', '#ffd45a', '#d4486a', '#e8342c', '#fff3c4', '#ff8a5c') },
    toi: { bands: ['#0d0512', '#16081c', '#200b26', '#2b0f2e', '#371334', '#451839', '#541e3c', '#66263f'], city: '#170712', ground: '#10060c', road: '#22101c', clouds: ['#3c1838', '#4d2040'], stars: 60, ...p('#080206', '#ffb53a', '#ffd45a', '#d4486a', '#e8342c', '#fff3c4', '#ffd45a') },
  },
  Anh: {
    sang: { bands: ['#14316b', '#1d478c', '#2a62ab', '#3d80c6', '#59a0dc', '#7dbcea', '#a9d6f2', '#d8eef8'], city: '#2c4a78', ground: '#22304a', road: '#31425f', clouds: ['#e8f4ff', '#ffffff'], stars: 0, ...p('#17233d', '#ffb53a', '#ffd45a', '#d4486a', '#c8402c', '#fff3c4', '#cfe4ff') },
    toi: { bands: ['#03081a', '#051028', '#081837', '#0c2146', '#112b56', '#183766', '#204476', '#2b5286'], city: '#081126', ground: '#070d1a', road: '#121c30', clouds: ['#182c54', '#223a68'], stars: 70, ...p('#030710', '#ffb53a', '#ffd45a', '#d4486a', '#c8402c', '#fff3c4', '#ffd45a') },
  },
  // chiều thu Seoul: tím hồng sang cam
  Hàn: {
    sang: { bands: ['#2b2a6b', '#4a3a86', '#73479a', '#a4569c', '#d46a8e', '#f0857a', '#fbaa76', '#ffd29a'], city: '#4a2a5c', ground: '#2a1c3a', road: '#3c2a50', clouds: ['#c86aa0', '#f59a8a'], stars: 14, ...p('#1d1232', '#4fd0c0', '#ffd45a', '#e86a9a', '#d8432c', '#fff3c4', '#a8e0ff') },
    toi: { bands: ['#080618', '#0e0a24', '#151032', '#1e1642', '#291c52', '#352362', '#432b70', '#53347c'], city: '#0f0a22', ground: '#0a0718', road: '#181130', clouds: ['#241a4a', '#30225c'], stars: 70, ...p('#05030f', '#4fd0c0', '#ffd45a', '#e86a9a', '#c8402c', '#fff3c4', '#ffd45a') },
  },
  // sáng mùa hoa anh đào: hồng phấn và xanh nhạt
  Nhật: {
    sang: { bands: ['#6f9fd8', '#8db4e2', '#adc8ea', '#cdd6ee', '#e8d8ea', '#f7d3de', '#fcd0d0', '#ffe0cc'], city: '#8a6a92', ground: '#4a3050', road: '#5e4266', clouds: ['#ffe4ee', '#ffffff'], stars: 0, ...p('#3a2648', '#e8503a', '#ffd45a', '#ff9ab8', '#d8382c', '#fff6e8', '#e8f4ff') },
    toi: { bands: ['#050a1e', '#0a1030', '#111842', '#1a2054', '#262864', '#383070', '#4e3878', '#66427e'], city: '#10102c', ground: '#0a0a1e', road: '#181838', clouds: ['#242458', '#34306a'], stars: 60, ...p('#04040e', '#e8503a', '#ffd45a', '#d86a94', '#c8382c', '#fff3c4', '#ffd45a') },
  },
  // hoàng hôn Paris: xanh lam đến vàng mật
  Pháp: {
    sang: { bands: ['#1c3f7a', '#2f5a96', '#4f7aae', '#7a9ac0', '#a8b4c4', '#d4c2b0', '#f2cc8e', '#ffdc7a'], city: '#5a4a6a', ground: '#33283c', road: '#463852', clouds: ['#e8b890', '#ffe0b0'], stars: 6, ...p('#2c2036', '#e8b33a', '#ffd45a', '#d4486a', '#c8402c', '#fff3c4', '#cfe4ff') },
    toi: { bands: ['#040a1c', '#08112c', '#0d193e', '#132250', '#1a2c60', '#24366c', '#324074', '#464a78'], city: '#0b1128', ground: '#070b1a', road: '#121a34', clouds: ['#1a2650', '#263260'], stars: 70, ...p('#04060f', '#e8b33a', '#ffd45a', '#d4486a', '#c8402c', '#fff3c4', '#ffd45a') },
  },
};

// Các phong cách còn lại
const LOOK = {
  nongtrai: {
    sang: { bands: ['#4aa8e0', '#62b8e8', '#7cc8ee', '#98d6f2', '#b4e2f4', '#cdecf2'], far: '#8fce6a', mid: '#64b044', near: '#4a9434', soil: '#8a5a32', clouds: ['#ffffff', '#eaf7ff'], stars: 0, ...p('#6b3a1c', '#e8a13a', '#ffd45a', '#f08aa0', '#c8402c', '#fff6df', '#fff6df') },
    toi: { bands: ['#0b1030', '#101842', '#172254', '#1f2d66', '#293a76', '#344884'], far: '#2c5a30', mid: '#214824', near: '#19381c', soil: '#2f1f12', clouds: ['#2a3668', '#36447a'], stars: 60, ...p('#120a06', '#c98a30', '#ffd45a', '#b0607a', '#8a2c20', '#f3ecc8', '#ffd45a') },
  },
  sotay: {
    sang: { paper: '#f4ecd8', rule: '#d9ccaa', margin: '#e09a8a', ink: '#2b2118', leaf: ['#b8402c', '#c98a30', '#6b8a3a'], ...p('#5a4a38', '#b8402c', '#e8c060', '#c86878', '#b8402c', '#fffaf0', '#fffaf0') },
    toi: { paper: '#1b1712', rule: '#352e22', margin: '#6a3a30', ink: '#e8dcc0', leaf: ['#a8503c', '#a87a30', '#5a7a3a'], ...p('#8d7c60', '#d8684a', '#ffd45a', '#c86878', '#d8684a', '#2b251d', '#ffd45a') },
  },
  bay: {
    sang: { bands: ['#7fb0d8', '#96c0e0', '#aed0e8', '#c6deee', '#dcebf2'], wall: '#1a2338', frame: '#0b1020', city: '#5a6e90', apron: '#45506a', clouds: ['#ffffff', '#eef4fa'], stars: 0, ...p('#2c3a58', '#ffb627', '#ffd45a', '#d4486a', '#c8402c', '#fff3c4', '#dcebf2') },
    toi: { bands: ['#04060f', '#080c1a', '#0c1226', '#111a32', '#17223e'], wall: '#0e1626', frame: '#05080f', city: '#161f36', apron: '#10172a', clouds: ['#1a2440', '#222e50'], stars: 40, ...p('#05080f', '#ffb627', '#ffd45a', '#d4486a', '#c8402c', '#fff3c4', '#ffd45a') },
  },
  troi: {
    sang: { bands: ['#3d9be9', '#55aef0', '#70c2f5', '#93d5f8', '#bde8fb', '#def4fd'], sea: ['#ffffff', '#e3f4ff', '#c4e4fb'], rock: '#7a6a8a', grass: '#6cc45a', stars: 0, ...p('#35508a', '#ffd447', '#ffd45a', '#ff8fb0', '#e8503a', '#fff8e0', '#e3f4ff') },
    toi: { bands: ['#040c1e', '#07122c', '#0b1a3c', '#10244c', '#162e5c', '#1d386a'], sea: ['#3a5488', '#2a406e', '#1c2e56'], rock: '#2e2840', grass: '#24523a', stars: 80, ...p('#05080f', '#ffd447', '#ffd45a', '#c86890', '#b8402c', '#f3ecc8', '#ffd45a') },
  },
  // máy cầm tay: chỉ bốn sắc xanh
  may: {
    sang: { shade: ['#c7d6a1', '#a3b877', '#62793f', '#1f2e14'], stars: 0, ...p('#62793f', '#1f2e14', '#c7d6a1', '#62793f', '#1f2e14', '#dbe7bc', '#c7d6a1') },
    toi: { shade: ['#161e0e', '#2c3a1c', '#5c7038', '#b8d27a'], stars: 40, ...p('#5c7038', '#b8d27a', '#dcecb6', '#7d9455', '#b8d27a', '#161e0e', '#dcecb6') },
  },
};

// Công trình ở đường chân trời
const LANDMARKS = {
  // chùa tháp nhiều tầng, tháp truyền hình Thượng Hải, đèn lồng
  Trung({ W, rect, t }, ground, c) {
    const a = Math.round(W * 0.4);
    for (let i = 0; i < 4; i++) {
      const w = 22 - i * 4;
      const y = ground - 9 - i * 8;
      rect(c.tower, a - w / 2 + 3, y, w - 6, 9);
      rect(c.accent, a - w / 2, y, w, 2);
      rect(c.tower, a - w / 2 - 2, y - 1, 3, 2);
      rect(c.tower, a + w / 2 - 1, y - 1, 3, 2);
      rect(c.light, a - 1, y + 4, 2, 3);
    }
    rect(c.accent, a - 1, ground - 45, 2, 7);
    const b = Math.round(W * 0.88);
    rect(c.tower, b, ground - 46, 2, 46);
    rect(c.tower, b - 4, ground - 8, 2, 8);
    rect(c.tower, b + 4, ground - 8, 2, 8);
    for (const [y, r] of [[ground - 18, 5], [ground - 34, 4], [ground - 47, 2]]) {
      for (let dy = -r; dy <= r; dy++) rect(c.pink, b + 1 - (r - Math.abs(dy) / 2), y + dy, (r - Math.abs(dy) / 2) * 2, 1);
    }
    for (let i = 0; i < 3; i++) {
      const x = W * (0.56 + i * 0.07);
      const y = ground - 30 + Math.sin(t / 700 + i * 2) * 2;
      rect(c.accent, x + 1, y - 2, 3, 2);
      rect(c.red, x, y, 5, 6);
      rect(c.light, x + 2, y + 1, 1, 4);
      rect(c.accent, x + 2, y + 6, 1, 3);
    }
  },
  // Big Ben và cầu tháp London
  Anh({ W, rect }, ground, c) {
    const a = Math.round(W * 0.38);
    rect(c.tower, a, ground - 42, 10, 42);
    rect(c.tower, a - 1, ground - 45, 12, 3);
    rect(c.face, a + 2, ground - 38, 6, 6);
    rect(c.tower, a + 4, ground - 37, 1, 3);
    rect(c.tower, a + 4, ground - 35, 3, 1);
    for (let i = 0; i < 4; i++) rect(c.tower, a + 1 + i, ground - 49 - i * 2, 8 - i * 2, 2);
    for (let y = ground - 28; y < ground - 4; y += 5) rect(c.glass, a + 3, y, 1, 3);
    const left = Math.round(W * 0.62);
    const right = left + 30;
    for (const x of [left, right]) {
      rect(c.tower, x, ground - 30, 8, 30);
      rect(c.tower, x + 2, ground - 34, 4, 4);
      rect(c.tower, x + 3, ground - 38, 2, 4);
      rect(c.glass, x + 3, ground - 24, 2, 4);
    }
    rect(c.red, left - 14, ground - 11, right - left + 36, 3);
    rect(c.tower, left + 8, ground - 27, right - left - 8, 2);
    for (let i = 1; i <= 7; i++) {
      rect(c.red, left - i * 2, ground - 26 + i * 2, 2, 2);
      rect(c.red, right + 6 + i * 2, ground - 26 + i * 2, 2, 2);
    }
  },
  // cổng cung Gyeongbok mái cong và tháp Namsan trên đồi
  Hàn({ W, rect }, ground, c) {
    const a = Math.round(W * 0.42);
    rect(c.tower, a - 17, ground - 11, 34, 11);
    for (const x of [-11, -2, 7]) rect(c.light, a + x, ground - 7, 4, 7);
    for (const [y, half] of [[ground - 16, 23], [ground - 28, 17]]) {
      rect(c.tower, a - half, y, half * 2, 3);
      rect(c.tower, a - half + 4, y - 3, half * 2 - 8, 3);
      rect(c.tower, a - half - 3, y - 2, 4, 2);
      rect(c.tower, a + half - 1, y - 2, 4, 2);
      rect(c.accent, a - half + 2, y + 3, half * 2 - 4, 1);
      if (y === ground - 16) { rect(c.tower, a - 13, y - 9, 26, 6); for (let x = -10; x < 10; x += 5) rect(c.red, a + x, y - 8, 2, 5); }
    }
    const b = Math.round(W * 0.82);
    for (let i = 0; i < 9; i++) rect(c.tower, b - 22 + i * 2, ground - i * 2, 46 - i * 4, 2);
    rect(c.tower, b, ground - 48, 2, 30);
    rect(c.tower, b - 4, ground - 39, 10, 5);
    rect(c.light, b - 3, ground - 37, 8, 1);
    rect(c.pink, b, ground - 55, 2, 7);
  },
  // núi Phú Sĩ đỉnh tuyết, cổng torii và chùa năm tầng
  Nhật({ W, rect }, ground, c) {
    const m = Math.round(W * 0.56);
    const tall = 38;
    for (let i = 0; i < tall; i++) {
      const half = 8 + (tall - 1 - i) * 0.9 + (i < 8 ? (8 - i) * 2 : 0);
      rect(c.tower, m - half, ground - i - 1, half * 2, 1);
      if (i > 26) rect(c.face, m - half, ground - i - 1, half * 2, 1);
    }
    for (let k = -2; k <= 2; k++) rect(c.face, m + k * 5 - 1, ground - 27, 3, 3 + (k & 1) * 3);
    const t0 = Math.round(W * 0.3);
    for (const x of [t0, t0 + 17]) rect(c.red, x, ground - 18, 3, 18);
    rect(c.red, t0 - 4, ground - 21, 28, 3);
    rect(c.tower, t0 - 5, ground - 23, 30, 2);
    rect(c.red, t0 - 1, ground - 15, 22, 2);
    const g = Math.round(W * 0.88);
    for (let i = 0; i < 5; i++) {
      const w = 20 - i * 2;
      rect(c.tower, g - w / 2 + 3, ground - 7 - i * 7, w - 6, 7);
      rect(c.red, g - w / 2, ground - 8 - i * 7, w, 2);
    }
    rect(c.accent, g - 1, ground - 44, 2, 8);
  },
  // tháp Eiffel và Khải Hoàn Môn
  Pháp({ W, rect, t }, ground, c) {
    const a = Math.round(W * 0.66);
    for (let i = 0; i < 46; i++) {
      const half = i < 14 ? 12 - i * 0.5 : i < 28 ? 5 - (i - 14) * 0.2 : 1.5;
      const y = ground - i - 1;
      if (i < 9) { rect(c.tower, a - half, y, 4, 1); rect(c.tower, a + half - 4, y, 4, 1); }
      else rect(c.tower, a - half, y, half * 2, 1);
    }
    rect(c.tower, a - 9, ground - 15, 18, 2);
    rect(c.tower, a - 6, ground - 29, 12, 2);
    rect(c.tower, a - 0.5, ground - 54, 1, 8);
    // đèn nhấp nháy dọc thân tháp
    for (let i = 0; i < 6; i++) if (Math.sin(t / 250 + i * 2.3) > 0.4) rect(c.light, a - 3 + ((i * 5) % 7), ground - 12 - i * 6, 1, 1);
    const b = Math.round(W * 0.34);
    rect(c.tower, b, ground - 22, 26, 22);
    rect(c.tower, b - 2, ground - 26, 30, 4);
    rect(c.accent, b, ground - 20, 26, 1);
    for (let i = 0; i < 12; i++) { const half = i < 9 ? 5 : 5 - (i - 8); rect(c.road, b + 13 - half, ground - i - 1, half * 2, 1); }
  },
};

// Hiệu ứng theo tiếng: Trung cánh hoa đào, Anh mưa nhẹ, Hàn lá phong đỏ, Nhật hoa anh đào, Pháp lá vàng
const FALL = { Trung: ['#ffb7c9', '#ff8fa8', '#ffd9e2'], Nhật: ['#ffd0e0', '#ff9ec0', '#ffffff'], Hàn: ['#e8402c', '#ff7a30', '#ffb03a'], Pháp: ['#e8a92c', '#c87a20', '#ffd45a'] };
function weather({ W, H, rect, t, lang }, mono) {
  const fall = FALL[lang];
  if (fall) {
    const leaf = lang === 'Hàn' || lang === 'Pháp';
    for (let i = 0; i < 22; i++) {
      const y = (t / (70 + (i % 5) * 12) + i * 47) % (H + 10) - 5;
      const x = (i * 61 + Math.sin(t / 600 + i) * 8 + t / 240) % W;
      const flip = leaf && Math.floor(t / 300 + i) % 2;
      rect(mono || fall[i % 3 ? 0 : 1], x, y, flip ? 3 : 2, leaf && !flip ? 2 : 1);
      rect(mono || fall[2], x + 1, y + 1, 1, leaf ? 2 : 1);
    }
    return;
  }
  for (let i = 0; i < 46; i++) {
    const y = (t / (9 + (i % 4)) + i * 83) % (H + 20) - 10;
    const x = (((i * 37 - y * 0.25) % W) + W) % W;
    rect(mono || 'rgba(190,220,255,.55)', x, y, 1, 3);
  }
}

const stars = ({ W, rect, t }, n, height, color = '#fff') => {
  for (let i = 0; i < n; i++) if ((t / 400 + i) % 5 > 1) rect(color, (i * 37) % W, (i * 53) % Math.max(1, Math.round(height)), 1, 1);
};

function bands({ W, rect }, colors, height) {
  const band = Math.ceil(height / colors.length);
  colors.forEach((color, i) => {
    rect(color, 0, i * band, W, i === colors.length - 1 ? height - i * band : band);
    // rắc điểm để hai dải màu hòa vào nhau
    if (i) for (let x = 0; x < W; x += 2) { rect(color, x, i * band - 1, 1, 1); rect(color, x + 1, i * band - 3, 1, 1); }
  });
}

const cloud = ({ disc }, color, x, y) => { disc(color, x, y, 9, 3); disc(color, x - 7, y + 2, 6, 2); disc(color, x + 8, y + 2, 8, 2); disc(color, x + 2, y - 3, 5, 3); };
const clouds = (s, colors, h) => {
  cloud(s, colors[0], (s.t / 260) % (s.W + 48) - 24, h * 0.4);
  cloud(s, colors[1], (s.t / 430 + 80) % (s.W + 48) - 24, h * 0.62);
};

function plane({ rect }, x, y, body = '#fff', tail = '#e8503a', wing = '#b9c8de') {
  const part = (dx, dy, w, h, color) => rect(color, x + dx, y + dy, w, h);
  part(0, 3, 16, 4, body); part(14, 4, 3, 2, body); part(1, 0, 3, 4, tail); part(6, 6, 5, 3, wing);
  part(6, 8, 2, 2, wing); part(12, 4, 2, 1, '#3a8fe8'); part(0, 6, 16, 1, wing);
}

// mỗi cảnh vẽ từ trên xuống; h là đường chân trời, rest là màu nền của phong cách ở phần dưới
const SCENES = {
  // sân bay lúc hoàng hôn: tháp điều khiển, đường băng, vệt khói; đêm có sao băng
  hoanghon(s, h, night) {
    const { W, H, rect, disc, t, lang } = s;
    const c = SKY[lang][night ? 'toi' : 'sang'];
    bands(s, c.bands, h);
    stars(s, c.stars, h * (night ? 0.8 : 0.35));
    const sun = Math.round(W * 0.72);
    if (night) {
      disc('#f3ecc8', sun, Math.round(h * 0.3), 9);
      disc(c.bands[2], sun + 4, Math.round(h * 0.3) - 3, 8);
      // sao băng vụt qua mỗi vài giây
      const q = (t % 5200) / 700;
      if (q < 1) for (let i = 0; i < 9; i++) rect(i < 3 ? '#fff' : '#8fa3c8', W * 0.55 - q * 60 + i * 2, h * 0.12 + q * 30 - i, 2, 1);
    } else {
      disc('#ffe79a', sun, h - 24, 17);
      for (let i = 0; i < 4; i++) rect(c.bands[6], sun - 20, h - 22 + i * 5, 40, 1 + Math.floor(i / 2));
    }
    clouds(s, c.clouds, h);
    for (let i = 0; i * 8 < W + 8; i++) {
      const tall = 8 + ((i * 29) % 17);
      const x = i * 8 - 2;
      rect(c.city, x, h - tall, 7, tall);
      for (let y = h - tall + 3; y < h - 2; y += 4) if ((i + y) % 3) rect('#ffd45a', x + 2, y, 1, 1);
    }
    LANDMARKS[lang](s, h, c);
    // trời thấp thì tháp ngắn lại, khỏi cụt đầu
    const tall = Math.max(12, Math.min(50, h - 40));
    const top = h - tall;
    rect(c.tower, 12, top, 6, tall);
    rect(c.tower, 7, top - 10, 16, 11);
    rect('#7fe0ff', 9, top - 7, 12, 4);
    rect(c.tower, 14, top - 17, 2, 7);
    rect(Math.floor(t / 500) % 2 ? '#ff4040' : '#6a1a2a', 13, top - 20, 4, 3);
    rect(c.ground, 0, h, W, H - h);
    rect(c.road, 0, h + 8, W, 12);
    for (let x = -14 + ((t / 60) % 14); x < W; x += 14) rect('#ffe9b0', x, h + 14, 7, 1);
    for (let i = 0; i * 9 < W; i++) rect((i + Math.floor(t / 220)) % 4 ? '#8a6a2a' : '#ffd45a', i * 9 + 2, h + 5, 2, 2);
    const px = (t / 45) % (W + 120) - 40;
    const py = h * 0.24 + Math.sin(t / 600) * 3;
    for (let i = 1; i < 30; i++) if ((i + Math.floor(t / 120)) % 6) rect(night ? 'rgba(255,255,255,.22)' : 'rgba(255,255,255,.55)', px - i * 2, py + 6, 2, 1);
    plane(s, px, py);
    if (Math.floor(t / 300) % 2) rect('#ff4040', px, py + 1, 2, 2);
  },

  // đồi ruộng, cối xay gió, gà, bướm; đêm đom đóm
  nongtrai(s, h, night, rest) {
    const { W, H, rect, disc, t, lang } = s;
    const c = LOOK.nongtrai[night ? 'toi' : 'sang'];
    bands(s, c.bands, h);
    stars(s, c.stars, h * 0.6);
    disc(night ? '#f3ecc8' : '#ffe066', W * 0.76, h * 0.26, night ? 8 : 11);
    if (night) disc(c.bands[1], W * 0.76 + 4, h * 0.26 - 3, 7);
    clouds(s, c.clouds, h);
    for (let x = 0; x < W + 40; x += 46) disc(c.far, x, h, 34, 17);
    LANDMARKS[lang](s, h - 6, c);
    for (let x = 22; x < W + 40; x += 56) disc(c.mid, x, h + 9, 40, 15);
    // cối xay gió
    const mx = 18;
    for (let i = 0; i < 22; i++) rect(c.face, mx - 3 - i / 5, h - 22 + i, 7 + (i / 5) * 2, 1);
    rect(c.red, mx - 5, h - 26, 11, 4);
    for (let k = 0; k < 4; k++) {
      const a = t / 900 + (k * Math.PI) / 2;
      for (let r = 2; r < 17; r++) rect(c.tower, mx + Math.cos(a) * r, h - 22 + Math.sin(a) * r, 2, 2);
    }
    rect(c.near, 0, h + 8, W, 14);
    for (let x = 0; x < W; x += 9) { rect(c.soil, x, h + 14, 5, 2); rect(night ? '#5c4330' : '#ffd15c', x + 1, h + 12, 1, 2); }
    rect(rest, 0, h + 22, W, H - h - 22);
    for (let x = 2; x < W; x += 11) rect(c.tower, x, h + 2, 2, 8);
    rect(c.tower, 0, h + 4, W, 1);
    // hai con gà đi qua đi lại
    for (let i = 0; i < 2; i++) {
      const span = W - 20;
      const way = (t / 110 + i * span * 0.9) % (span * 2);
      const x = way < span ? way + 8 : span * 2 - way + 8;
      const dir = way < span ? 1 : -1;
      const y = h + 13 + i * 3 - (Math.floor(t / 180 + i) % 2);
      rect(i ? '#fff6df' : '#ffd23a', x, y, 6, 5);
      rect(i ? '#fff6df' : '#ffd23a', x + (dir > 0 ? 4 : -1), y - 3, 3, 4);
      rect('#e8703a', x + (dir > 0 ? 7 : -3), y - 1, 2, 1);
      rect(c.soil, x + 2, y + 5, 1, 2); rect(c.soil, x + 4, y + 5, 1, 2);
    }
    for (let i = 0; i < (night ? 18 : 4); i++) {
      const x = (i * 41 + t / (night ? 260 : 90) + Math.sin(t / 500 + i) * 9) % W;
      const y = h * (night ? 0.55 : 0.6) + ((i * 29) % Math.max(8, h * 0.45)) + Math.sin(t / 350 + i * 2) * 4;
      if (night) { if ((t / 300 + i) % 4 > 1.4) rect('#e8ff8a', x, y, 2, 2); continue; }
      const flap = Math.floor(t / 140 + i) % 2 ? 3 : 1;
      rect(i % 2 ? '#ff8fb0' : '#ffb03a', x - flap, y, flap, 2); rect(i % 2 ? '#ff8fb0' : '#ffb03a', x + 1, y, flap, 2);
    }
  },

  // trang vở, hình vẽ tay, máy bay giấy, lá rơi; đêm có đèn bàn hắt sáng
  sotay(s, h, night, rest) {
    const { W, H, rect, disc, t, lang } = s;
    const c = LOOK.sotay[night ? 'toi' : 'sang'];
    rect(c.paper, 0, 0, W, H);
    if (night) for (const [r, a] of [[90, 0.04], [62, 0.05], [38, 0.07]]) disc(`rgba(255,212,120,${a})`, W * 0.82, 8, r);
    for (let y = 10; y < H; y += 10) rect(c.rule, 0, y, W, 1);
    rect(c.margin, 9, 0, 1, H);
    // mặt trời hoặc trăng vẽ bằng bút
    const sx = W * 0.8; const sy = h * 0.3;
    for (let a = 0; a < 40; a++) rect(c.ink, sx + Math.cos(a / 6.4) * 9, sy + Math.sin(a / 6.4) * 9, 1, 1);
    for (let k = 0; k < 8; k++) {
      const a = k * 0.785 + t / 4000;
      for (let r = 12; r < 17; r++) rect(c.ink, sx + Math.cos(a) * r, sy + Math.sin(a) * r, 1, 1);
    }
    LANDMARKS[lang](s, h, c);
    for (let x = 0; x < W; x++) {
      rect(c.ink, x, h + Math.round(Math.sin(x / 13) * 3), 1, 1);
      if (x % 3) rect(c.ink, x, h + 9 + Math.round(Math.sin(x / 9 + 2) * 2), 1, 1);
    }
    rect(rest, 0, h + 18, W, H - h - 18);
    const px = (t / 55) % (W + 80) - 30;
    const py = h * 0.45 + Math.sin(t / 500) * 9;
    for (let i = 1; i < 14; i++) rect(c.ink, px - i * 5, h * 0.45 + Math.sin((t - i * 280) / 500) * 9 + 3, 2, 1);
    for (let i = 0; i < 9; i++) { rect('#fffaf0', px + i * 2, py + i * 0.35, 2, 8 - i * 0.8); rect(c.ink, px + i * 2, py + i * 0.35, 2, 1); }
    rect(c.ink, px, py + 3, 17, 1);
    for (let i = 0; i < 12; i++) {
      const y = (t / (60 + (i % 4) * 15) + i * 71) % (H + 10) - 5;
      const x = (i * 53 + Math.sin(t / 500 + i) * 10 + W) % W;
      const turn = Math.floor(t / 260 + i) % 2;
      rect(c.leaf[i % 3], x, y, turn ? 3 : 2, turn ? 2 : 3);
    }
  },

  // nhà ga nhìn qua cửa kính: máy bay cất cánh, bảng chữ lật, hành khách đi qua
  bay(s, h, night, rest) {
    const { W, H, rect, disc, t, lang } = s;
    const c = LOOK.bay[night ? 'toi' : 'sang'];
    bands(s, c.bands, h);
    stars(s, c.stars, h * 0.7);
    if (night) disc('#f3ecc8', W * 0.82, h * 0.22, 7);
    clouds(s, c.clouds, h);
    for (let i = 0; i * 10 < W; i++) rect(c.city, i * 10, h - 6 - ((i * 23) % 11), 8, 6 + ((i * 23) % 11));
    LANDMARKS[lang](s, h - 4, c);
    rect(c.apron, 0, h - 4, W, 16);
    for (let x = 0; x < W; x += 12) rect('#ffd45a', x, h + 4, 6, 1);
    for (let i = 0; i * 7 < W; i++) rect((i + Math.floor(t / 200)) % 5 ? '#6a7ab0' : '#3ddc84', i * 7, h + 9, 2, 2);
    // máy bay chạy đà rồi ngẩng lên
    const q = (t % 9000) / 9000;
    plane(s, q * (W + 60) - 30, q < 0.4 ? h - 8 : h - 8 - (q - 0.4) ** 1.6 * (h * 1.6));
    for (let x = 0; x <= W; x += 34) rect(c.frame, x, 0, 2, h + 12);
    rect(c.frame, 0, h + 12, W, 3);
    rect(c.wall, 0, h + 15, W, H - h - 15);
    rect(rest, 0, h + 34, W, H - h - 34);
    // bảng chữ lật
    const cells = Math.min(14, Math.floor((W - 12) / 7));
    const x0 = (W - cells * 7) / 2;
    for (let i = 0; i < cells; i++) {
      const flip = (Math.floor(t / 90) + i * 7) % 40 < 6;
      rect(c.frame, x0 + i * 7, h + 18, 6, 9);
      rect(flip ? '#ffe9b0' : c.accent, x0 + i * 7 + 1, flip ? h + 22 : h + 20 + ((i * 3) % 3), 4, flip ? 1 : 2);
      rect(c.accent, x0 + i * 7 + 2, h + 23, 2 + (i % 2), 2);
    }
    for (let i = 0; i < 3; i++) {
      const x = (t / (75 + i * 30) + i * 90) % (W + 20) - 10;
      const step = Math.floor(t / 220 + i) % 2;
      rect(c.frame, x, h + 3 - step, 4, 4); rect(c.frame, x - 1, h + 7 - step, 6, 8);
      rect(c.frame, x + step, h + 15 - step, 2, 3); rect(c.frame, x + 3 - step, h + 15 - step, 2, 3);
      rect(i % 2 ? '#e8503a' : '#3a8fe8', x + 6, h + 11 - step, 3, 5);
    }
  },

  // biển mây, đảo bay, khinh khí cầu, chim; đêm cực quang
  troi(s, h, night, rest) {
    const { W, H, rect, disc, t, lang } = s;
    const c = LOOK.troi[night ? 'toi' : 'sang'];
    bands(s, c.bands, h + 16);
    stars(s, c.stars, h);
    if (night) {
      for (let x = 0; x < W; x += 2) {
        const top = h * 0.14 + Math.sin(x / 17 + t / 1400) * 9 + Math.sin(x / 7 - t / 900) * 4;
        rect('rgba(90,255,180,.16)', x, top, 2, 26); rect('rgba(140,120,255,.16)', x, top + 14, 2, 22); rect('rgba(160,255,210,.4)', x, top, 2, 2);
      }
      disc('#f3ecc8', W * 0.84, h * 0.18, 7);
    } else disc('#ffe79a', W * 0.82, h * 0.22, 11);
    // đảo bay mang công trình của tiếng đang học
    const bob = Math.round(Math.sin(t / 900) * 2);
    for (let i = 0; i < 18; i++) rect(c.rock, W * 0.3 + i * 2, h - 6 + bob + i, W * 0.66 - i * 4, 1);
    LANDMARKS[lang](s, h - 6 + bob, c);
    rect(c.grass, W * 0.29, h - 7 + bob, W * 0.68, 3);
    // khinh khí cầu
    for (let i = 0; i < 2; i++) {
      const x = i ? (t / 380) % (W + 40) - 20 : 17;
      const y = h * (i ? 0.2 : 0.55) + Math.sin(t / 800 + i * 3) * 4;
      const color = i ? c.pink : c.red;
      disc(color, x, y, 8, 9); rect(c.accent, x - 2, y - 9, 4, 18);
      rect(c.tower, x - 3, y + 10, 1, 4); rect(c.tower, x + 2, y + 10, 1, 4); rect('#8a5a32', x - 3, y + 14, 6, 4);
    }
    for (let i = 0; i < 5; i++) {
      const x = (t / 70 + i * 9) % (W + 60) - 30;
      const y = h * 0.34 + Math.abs(i - 2) * 4 + Math.sin(t / 300 + i) * 1.5;
      const up = Math.floor(t / 200 + i) % 2;
      rect(c.tower, x - 3, y - up, 3, 1); rect(c.tower, x, y, 1, 1); rect(c.tower, x + 1, y - up, 3, 1);
    }
    for (let layer = 0; layer < 3; layer++) {
      const step = 18;
      for (let x = -step + ((t / (260 - layer * 70)) % step); x < W + step; x += step) disc(c.sea[2 - layer], x, h + 14 + layer * 8, 12, 7);
      rect(c.sea[2 - layer], 0, h + 16 + layer * 8, W, 8);
    }
    rect(rest, 0, h + 40, W, H - h - 40);
  },

  // cảnh trò chơi bốn sắc xanh, cuộn ngang, một bạn phi công nhỏ chạy bộ
  may(s, h, night, rest) {
    const { W, H, rect, disc, t, lang } = s;
    const c = LOOK.may[night ? 'toi' : 'sang'];
    const [bg, soft, mid, ink] = c.shade;
    rect(bg, 0, 0, W, H);
    stars(s, c.stars, h * 0.7, ink);
    rect(ink, W * 0.78, h * 0.2, 11, 11);
    if (night) rect(bg, W * 0.78 + 4, h * 0.2 - 2, 9, 9);
    for (let i = 0; i < 3; i++) {
      const x = W - ((t / 200 + i * 67) % (W + 40)) + 10;
      const y = h * (0.3 + i * 0.12);
      rect(soft, x, y, 18, 5); rect(soft, x + 4, y - 4, 9, 4);
    }
    for (let x = -((t / 160) % 40); x < W + 40; x += 40) for (let i = 0; i < 10; i++) rect(soft, x + i * 2, h - i * 2, 40 - i * 4, 2);
    LANDMARKS[lang](s, h, c);
    for (let x = -((t / 45) % 62); x < W + 20; x += 62) { rect(mid, x + 3, h - 6, 3, 6); rect(mid, x, h - 14, 9, 9); rect(soft, x + 2, h - 12, 3, 3); }
    rect(ink, 0, h, W, 2);
    for (let x = -((t / 22) % 10); x < W; x += 10) { rect(mid, x, h + 2, 8, 5); rect(soft, x + 1, h + 3, 3, 1); rect(mid, x + 5, h + 8, 8, 5); }
    rect(rest, 0, h + 14, W, H - h - 14);
    // phi công nhỏ, thỉnh thoảng nhảy
    const jump = t % 3200 < 600 ? Math.sin(((t % 3200) / 600) * Math.PI) * 12 : 0;
    const px = Math.round(W * 0.16);
    const py = h - 13 - jump;
    const leg = Math.floor(t / 130) % 2;
    rect(ink, px + 1, py, 6, 2); rect(ink, px, py + 2, 9, 2); rect(soft, px + 2, py + 3, 5, 3); rect(ink, px + 5, py + 3, 1, 1);
    rect(mid, px + 2, py + 6, 5, 4); rect(ink, px - 1, py + 6 + leg, 3, 2);
    rect(ink, px + 1 + leg * 2, py + 10, 2, 3); rect(ink, px + 6 - leg * 2, py + 10, 2, 3);
  },
};

const still = () => get('motion') === 'tat' || matchMedia('(prefers-reduced-motion: reduce)').matches;

function draw(t) {
  const scale = innerWidth < 600 ? 3 : 4;
  const W = Math.ceil(innerWidth / scale);
  const H = Math.ceil(innerHeight / scale);
  if (canvas.width !== W || canvas.height !== H) { canvas.width = W; canvas.height = H; }
  const g = canvas.getContext('2d');
  const night = dangToi();
  const rect = (color, x, y, w, h) => { g.fillStyle = color; g.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h)); };
  const disc = (color, cx, cy, r, ry = r) => {
    for (let y = -ry; y <= ry; y++) { const half = Math.round(r * Math.sqrt(1 - (y * y) / (ry * ry + 0.5))); rect(color, cx - half, cy + y, half * 2, 1); }
  };
  const s = { W, H, rect, disc, t, lang: get('tieng') };
  const look = theme();
  const rest = getComputedStyle(document.documentElement).getPropertyValue('--bg').trim();
  SCENES[look]?.(s, Math.round(H * 0.37), night, rest);
  const mono = look === 'may' ? LOOK.may[night ? 'toi' : 'sang'].shade[2] : '';
  weather(s, mono);
}

function loop(now, last = 0) {
  if (!shown) return;
  const due = now - last > 60;
  if (due && !document.hidden) draw(now + 4000);
  frame = requestAnimationFrame((t) => loop(t, due ? now : last));
}

// Hoàng hôn trên biển: trời, mặt trời, biển vẽ bằng CSS; ở sảnh thêm mây và một vật chuyển động riêng cho từng tông.
const hinh = (c, box, d) => `<svg class="${c}" viewBox="${box}">${d}</svg>`;
const MAY = '<path d="M0 12q0-6 8-6q2-6 12-5q9 0 10 6q10-1 10 5z"/>';
const CANH = 'M1 6q4-6 7 0q3-6 7 0';
const VAT = {
  e1: () => hinh('thuyen', '0 0 22 22', '<path class="buom" d="M10 0v15H2zM12 4l7 11h-7z"/><path class="than" d="M0 16h22l-4 5H4z"/>'),
  e2: () => hinh('dan-chim', '0 0 74 40', [[29, 0], [15, 9], [44, 10], [1, 20], [58, 21]].map(([x, y]) => `<path transform="translate(${x} ${y})" d="${CANH}"/>`).join('')),
  e3: () => hinh('khi-cau', '0 0 30 44', '<path class="vo" d="M15 0C6 0 1 7 1 14c0 8 9 14 11 19h6c2-5 11-11 11-19C29 7 24 0 15 0z"/><path class="soc" d="M15 0c-5 4-6 10-6 14c0 8 3 14 4 19h4c1-5 4-11 4-19c0-4-1-10-6-14z"/><path class="day" d="M12 33l1 5M18 33l-1 5"/><path class="gio" d="M11 37h8v6h-8z"/>'),
  e4: () => hinh('ca-heo', '0 0 40 24', '<path d="M1 22C5 9 17 2 28 7l4-6 1 9c3 2 4 4 6 6l-7 0c-5-4-11-5-17-1-5 3-8 5-8 9l-2-4z"/>'),
  e5: () => [8, 24, 41, 57, 73, 88].map((x, i) => `<i class="canh-hoa" style="left:${x}%;--tre:${-i * 2.3}s;--lau:${11 + (i % 3) * 3}s"></i>`).join(''),
  e6: () => '<i class="sao-bang"></i><i class="sao-bang hai"></i>',
};

export function sky(on) {
  cancelAnimationFrame(frame);
  shown = on;
  document.documentElement.classList.toggle('co-canh', shown);
  document.querySelector('.trang-tri')?.remove();
  const d2 = /^e\d$/.test(theme());
  if (shown && d2) {
    const el = document.createElement('div');
    el.className = 'trang-tri';
    el.setAttribute('aria-hidden', 'true');
    el.innerHTML = hinh('may m1', '0 0 40 12', MAY) + hinh('may m2', '0 0 40 12', MAY) + VAT[theme()]();
    document.body.prepend(el);
  }
  if (!shown || d2) { canvas?.remove(); canvas = null; return; }
  if (!canvas) {
    canvas = document.createElement('canvas');
    canvas.className = 'troi';
    canvas.setAttribute('aria-hidden', 'true');
    document.body.prepend(canvas);
  }
  draw(4000);
  if (!still()) frame = requestAnimationFrame((t) => loop(t));
}

globalThis.addEventListener?.('resize', () => { if (shown && canvas) draw(performance.now() + 4000); });
