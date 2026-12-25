// Nút bài đang học trên lộ trình: màu theo 6 bộ bài (BC, HSKK, TOEIC dùng màu bộ Nghề),
// mỗi bộ một hoa văn chìm; lâu lâu nhấn xuống,
// bật lên rồi có vệt sáng quét qua. Phần chuyển động nằm ở style.css (.nut-sang).

import { BO, boCua } from './xubo.js';

const canh = (d, nhuy, mau) => [0, 72, 144, 216, 288].map((a) => `<path transform="rotate(${a})" d="${d}"/>`).join('') + `<circle r="${nhuy}" fill="${mau}"/>`;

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
export function lamNutSang(root, hash, tieng) {
  const [, trang, id] = decodeURIComponent(hash).split('/');
  const bo = ((trang === 'hoc' || trang === 'bo') && boCua(id || '')) || boCua('kho', tieng);
  const kieu = KIEU[bo];
  if (!kieu) return;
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
