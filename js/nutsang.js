// Nút bài đang học trên lộ trình: màu theo 6 bộ bài (BC, HSKK, TOEIC dùng màu bộ Nghề),
// mỗi bộ một hoa văn chìm; lâu lâu nhấn xuống,
// bật lên rồi có vệt sáng quét qua. Phần chuyển động nằm ở style.css (.nut-sang).

import { BO, boCua } from './xubo.js';

const canh = (d, nhuy, mau) => [0, 72, 144, 216, 288].map((a) => `<path transform="rotate(${a})" d="${d}"/>`).join('') + `<circle r="${nhuy}" fill="${mau}"/>`;

// nền khung bài đang học: đủ đậm để chữ trắng đọc rõ
const NEN = { trung: '#a82a22', anh: '#1f4696', han: '#0e6b52', nhat: '#a33a66', phap: '#5a2f94', nghe: '#75560f' };

// sáng, tối, trắng ngà, hoa văn; màu chính lấy đúng màu bộ bài (vẽ quanh gốc 0,0)
const KIEU = {
  trung: ['#f08a7c', '#6e150f', '#fff1ee', (t) => `<path d="M-4-27h8v5h-8zM-4 22h8v5h-8zM-6 27h3v10h-3zM3 27h3v10h-3z"/><ellipse rx="24" ry="22"/><ellipse rx="11" ry="22" fill="none" stroke="${t}" stroke-width="2.5"/>`], // đèn lồng
  anh: ['#8fb0f5', '#14306e', '#f0f5ff', () => '<path d="M-25 16L-29-14L-13 0L0-24L13 0L29-14L25 16ZM-25 20h50v7h-50z"/><circle cx="-29" cy="-17" r="4"/><circle cy="-27" r="4"/><circle cx="29" cy="-17" r="4"/>'], // vương miện
  han: ['#93e8cc', '#0e5c46', '#effff9', (t) => canh('M0 0C-20-8-20-32 0-28C20-32 20-8 0 0Z', 6, t)], // hoa mugunghwa
  nhat: ['#ffc2d5', '#94345a', '#fff4f7', (t) => canh('M0 0C-17-9-19-27-6-31L0-24L6-31C19-27 17-9 0 0Z', 5, t)], // hoa anh đào
  phap: ['#cdb0f7', '#48247e', '#f7f1ff', () => '<path fill-rule="evenodd" d="M-2-32h4l3 26l10 24l9 14h-13C8 22-8 22-11 32h-13l9-14l10-24ZM-7 2L-10 12h20L7 2Z"/>'], // tháp Eiffel
  nghe: ['#f5da8c', '#6b4f0e', '#fffaea', () => '<path d="M-12-24h24v11h-6v-5h-12v5h-6z"/><rect x="-28" y="-14" width="56" height="40" rx="6"/><path d="M-28 2h56v4h-56z" fill="#6b4f0e"/>'], // cặp công việc
};

const mat = new Map(); // tiếng → ảnh nền của mặt nút
function veMat(bo) {
  if (!mat.has(bo)) {
    const [s, t, w, hoa] = KIEU[bo];
    const m = BO.find((b) => b.id === bo).mau;
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="38 46 124 124">
<defs><linearGradient id="v" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${w}"/><stop offset=".5" stop-color="${s}"/><stop offset="1" stop-color="${m}"/></linearGradient>
<radialGradient id="f" cx=".4" cy=".3" r=".8"><stop offset="0" stop-color="${s}"/><stop offset=".6" stop-color="${m}"/><stop offset="1" stop-color="${t}"/></radialGradient></defs>
<circle cx="100" cy="108" r="62" fill="url(#v)"/>
<circle cx="100" cy="108" r="55" fill="none" stroke="${t}" stroke-width="3.5" stroke-dasharray="0 10.8" stroke-linecap="round"/>
<circle cx="100" cy="108" r="48" fill="url(#f)" stroke="${w}" stroke-width="2.5"/>
<g transform="translate(100 108)" fill="${w}" opacity=".34">${hoa(t)}</g>
<path d="M60 96C64 72 82 63 100 63C118 63 136 72 140 96C126 82 112 79 100 79C88 79 74 82 60 96Z" fill="#fff" opacity=".35"/>
</svg>`;
    mat.set(bo, `url("data:image/svg+xml,${encodeURIComponent(svg)}")`);
  }
  return mat.get(bo);
}

// hash: '#/hoc/<môn>' hay '#/bo/<bộ bài>'; màn khác thì theo tiếng đang học
// ---- Vừa học xong rồi quay ra đường học: tia lửa chạy theo nét, ô mới nổ sáng (một lần) ----
const NHO = 'azur.daxong'; // mỗi đường học: tên các ô đã xong ở lần xem trước
const docNho = () => { try { return JSON.parse(localStorage.getItem(NHO)) || {}; } catch { return {}; } };
const ghiNho = (khoa, ten) => { try { localStorage.setItem(NHO, JSON.stringify({ ...docNho(), [khoa]: ten })); } catch { /* không lưu được thì thôi */ } };
const tenO = (li) => li.querySelector('.label b')?.textContent || '';
// Một đường học có thể mở bằng nhiều địa chỉ (#/hoc/hsk và #/hoc/hsk/HSK%201): đường cả mục
// nhận theo môn và hai ô đầu, đường trong chủ đề nhận theo địa chỉ.
export function khoaDuong(hash, li) {
  const [, trang, muc] = hash.split('/');
  return trang === 'hoc' ? `${muc}|${tenO(li[0])}|${li[1] ? tenO(li[1]) : ''}` : hash;
}
const tinh = () => document.documentElement.dataset.motion === 'tat' || Boolean(globalThis.matchMedia?.('(prefers-reduced-motion:reduce)').matches);

// thêm một đốm sáng hay vòng sáng vào ô, chạy xong tự gỡ
function dom(li, lop, x, y, khung, kieu) {
  const e = document.createElement('i');
  e.className = lop;
  e.setAttribute('aria-hidden', 'true');
  e.style.left = x;
  e.style.top = y;
  li.append(e);
  e.animate(khung, { fill: 'both', easing: 'ease-out', ...kieu });
  setTimeout(() => e.remove(), (kieu.delay || 0) + kieu.duration + 200); // hẹn giờ gỡ: tab khuất vẫn dọn được
}
const toa = (li, x, y, so, xa, tre, lop = 'cb-tia') => {
  for (let i = 0; i < so; i += 1) {
    const g = (i / so) * Math.PI * 2;
    dom(li, lop, x, y, [{ translate: '0 0', scale: 1, opacity: 1 }, { translate: `${Math.cos(g) * xa}px ${Math.sin(g) * xa}px`, scale: 0.2, opacity: 0 }], { duration: 600, delay: tre, fill: 'forwards' });
  }
};

function chuyenBai(li, tu, dang) {
  const CHO = 900, DOAN = 500; // ms: chờ ô cũ đóng khung, rồi mỗi đoạn đường
  // ô vừa xong đóng khung màu tộc
  li[tu].querySelector('.dot').animate([{ borderColor: 'transparent', scale: 1 }, { borderColor: getComputedStyle(li[tu].querySelector('.dot')).borderColor, scale: 1.2, offset: 0.6 }, { scale: 1 }], { duration: 500, delay: 300, fill: 'backwards' });
  li[tu].querySelector('.label').animate([{ borderColor: 'transparent' }, {}], { duration: 500, delay: 300, fill: 'backwards' });
  for (let k = tu; k < dang; k += 1) {
    const ve = li[k].querySelector(':scope > svg.noi');
    if (!ve) continue;
    const tre = CHO + (k - tu) * DOAN;
    ve.animate([{ clipPath: 'inset(-8px -8px 100% -8px)' }, { clipPath: 'inset(-8px -8px -8px -8px)' }], { duration: DOAN, delay: tre, fill: 'both' });
    // đầu tia lửa đi đúng theo đường cong, khớp với phần nét đã hiện
    const [x0, , , , , , to] = ve.querySelector('path').getAttribute('d').match(/[\d.]+/g).map(Number);
    const khung = [];
    for (let i = 0; i <= 12; i += 1) {
      const t = i / 12, u = 1 - t;
      const y = 3 * u * u * t * 55 + 3 * u * t * t * 45 + t * t * t * 100;
      const x = x0 * (u * u * u + 3 * u * u * t) + to * (3 * u * t * t + t * t * t);
      khung.push({ left: `${x}%`, top: `${32 + y * 0.96}px`, opacity: i === 0 || i === 12 ? 0 : 1, offset: Math.min(1, y / 100) });
    }
    dom(li[k], 'cb-dau', `${x0}%`, '32px', khung, { duration: DOAN, delay: tre, easing: 'linear' });
    for (let i = 1; i < 6; i += 1) toa(li[k], khung[i * 2].left, khung[i * 2].top, 5, 18, tre + khung[i * 2].offset * DOAN);
  }
  // tới nơi: ô tròn đáp xuống, hai vòng sáng, khung bài đổi màu từ trái sang
  const den = CHO + (dang - tu) * DOAN;
  const nut = li[dang].querySelector('.dot'), bang = li[dang].querySelector('.label');
  const x = 'var(--x)', y = `${nut.offsetTop + nut.offsetHeight / 2}px`;
  nut.animate([{ transform: 'translate(-50%,0) scale(2.2)', opacity: 0 }, { transform: 'translate(-50%,0) scale(.85)', opacity: 1, offset: 0.6 }, { transform: 'translate(-50%,0) scale(1)', opacity: 1 }], { duration: 550, delay: den, fill: 'backwards' });
  dom(li[dang], 'cb-vong', x, y, [{ scale: 0.6, opacity: 1 }, { scale: 2.3, opacity: 0 }], { duration: 700, delay: den + 320, fill: 'forwards' });
  dom(li[dang], 'cb-vong', x, y, [{ scale: 0.6, opacity: 1 }, { scale: 2.3, opacity: 0 }], { duration: 700, delay: den + 500, fill: 'forwards' });
  toa(li[dang], x, y, 16, 70, den + 320, 'cb-tia trang');
  const nen = getComputedStyle(li[dang].parentElement).getPropertyValue('--toc-nen');
  // ngôi sao không phải ô đang học: khung chỉ lóe màu tộc rồi trở lại bình thường
  if (!li[dang].classList.contains('current')) {
    bang.animate([{ background: nen, color: '#fff', boxShadow: '0 0 18px 4px #ffd98a' }, { background: nen, color: '#fff', offset: 0.6 }, {}], { duration: 1400, delay: den + 320 });
    for (const chu of bang.children) chu.animate([{ color: '#fff' }, { color: '#fff', offset: 0.6 }, {}], { duration: 1400, delay: den + 320 });
    return;
  }
  const the = getComputedStyle(li[dang].parentElement).getPropertyValue('--card') || '#46305f';
  const phu = { backgroundImage: `linear-gradient(90deg,${nen} 50%,${the} 50%)`, backgroundSize: '200% 100%', backgroundColor: 'transparent' };
  bang.animate([{ ...phu, backgroundPosition: '100% 0' }, { ...phu, backgroundPosition: '0 0' }], { duration: 500, delay: den + 320, fill: 'backwards' });
}

// Nét liền chạy một lần từ ô đã học gần nhất xuống ô đang học, bắt đầu khi ô đang học hiện ra trên màn.
function noiDuong(root) {
  for (const path of root.querySelectorAll('.path')) {
    if (path.dataset.noi) continue;
    path.dataset.noi = '1';
    const li = [...path.children];
    // trạm truyện đọc nằm giữa đường: đã học ô trước thì đoạn đi tiếp cũng liền
    li.forEach((x, i) => { if (x.classList.contains('story') && li[i - 1]?.classList.contains('done')) x.classList.add('da-noi'); });
    let dang = li.findIndex((x) => x.classList.contains('current'));
    // xong chủ đề cuối thì không còn ô đang học: đích là ngôi sao kết thúc khóa
    if (dang < 0) {
      const sao = li.findIndex((x) => x.classList.contains('goal') && !x.classList.contains('done'));
      const truoc = li.slice(0, Math.max(0, sao)).filter((x) => !x.classList.contains('story')).pop();
      if (truoc?.classList.contains('done')) dang = sao;
    }
    let tu = dang - 1;
    while (tu >= 0 && !li[tu].classList.contains('done')) tu -= 1;
    // so với lần xem trước để biết có ô nào vừa học xong
    const khoa = khoaDuong(globalThis.location?.hash || '', li);
    const xong = li.filter((x) => x.classList.contains('done')).map(tenO);
    const cu = docNho()[khoa];
    const vuaXong = Boolean(cu) && tu >= 0 && !cu.includes(tenO(li[tu]));
    if (!vuaXong || tinh()) ghiNho(khoa, xong);
    if (tu < 0) continue;
    for (let k = tu; k < dang; k += 1) {
      const svg = li[k].querySelector(':scope > svg');
      if (!svg) continue;
      const ve = svg.cloneNode(true);
      ve.classList.add('noi');
      ve.style.setProperty('--tre', `${((k - tu) * 0.6).toFixed(1)}s`);
      svg.after(ve);
      li[k].classList.add('cho-noi'); // bên dưới còn nét đứt, nét liền chạy đè lên
    }
    const lon = vuaXong && !tinh();
    const chay = () => { if (lon) { chuyenBai(li, tu, dang); ghiNho(khoa, xong); } else path.classList.add('chay'); };
    // vừa học xong thì cuộn tới chỗ đó cho thấy
    if (lon) setTimeout(() => li[tu].scrollIntoView({ block: 'center', behavior: 'smooth' }), 400);
    if (!globalThis.IntersectionObserver) { chay(); continue; }
    const nhin = new IntersectionObserver((ds) => { if (ds.some((d) => d.isIntersecting)) { nhin.disconnect(); chay(); } });
    nhin.observe(li[dang].querySelector('.dot'));
  }
}

export function lamNutSang(root, hash, tieng) {
  const [, trang, id] = decodeURIComponent(hash).split('/');
  const bo = (trang === 'hskk' && boCua('hskk')) || ((trang === 'hoc' || trang === 'bo') && boCua(id || '')) || boCua('kho', tieng);
  const kieu = KIEU[bo];
  if (!kieu) return;
  // màu tộc cho cả đường: viền ô đã học, nền khung bài đang học, ngôi sao đích
  for (const path of root.querySelectorAll('.path')) {
    path.style.setProperty('--toc', kieu[0]);
    path.style.setProperty('--toc-toi', kieu[1]);
    path.style.setProperty('--toc-nga', kieu[2]);
    path.style.setProperty('--toc-nen', NEN[bo]);
  }
  noiDuong(root);
  for (const dot of root.querySelectorAll('.path li.current .dot')) {
    if (dot.classList.contains('nut-sang')) continue;
    const [s, t, w] = kieu;
    dot.classList.add('nut-sang');
    dot.style.setProperty('--ns-sang', s);
    dot.style.setProperty('--ns-toi', t);
    dot.style.setProperty('--ns-nga', w);
    dot.style.setProperty('--ns-mat', veMat(bo));
    dot.innerHTML = `<span class="ns-quet"></span><b>${dot.innerHTML}</b><i></i><i></i><i></i>`;
  }
}
