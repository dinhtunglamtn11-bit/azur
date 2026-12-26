// Mọi tùy chỉnh khai báo ở đây. Thêm 1 mục vào mảng là màn Cài đặt tự hiện.
export const TIENG = ['Trung', 'Anh', 'Hàn', 'Nhật', 'Pháp'];

// Sáu tông của giao diện Hoàng hôn trên biển (data-theme=d2, data-tone=e1…e6)
export const TONG = [['e1', 'Đào'], ['e2', 'Oải hương'], ['e3', 'Hổ phách'], ['e4', 'Biển ngọc'], ['e5', 'Anh đào'], ['e6', 'Đêm xanh']];

export const SETTINGS = [
  { id: 'tieng', nhom: 'Việc học', ten: 'Tiếng đang học', macDinh: 'Trung', chon: TIENG.map((t) => [t, t]) },
  { id: 'socau', nhom: 'Việc học', ten: 'Số câu mỗi lượt', macDinh: '20', chon: [['10', '10'], ['20', '20'], ['50', '50'], ['0', 'Tất cả']] },
  { id: 'tron', nhom: 'Việc học', ten: 'Trộn câu hỏi', macDinh: 'tat', chon: [['bat', 'Bật'], ['tat', 'Tắt']] },
  { id: 'cham', nhom: 'Việc học', ten: 'Hiện đáp án', macDinh: 'ngay', chon: [['ngay', 'Sau mỗi câu'], ['nop', 'Khi làm xong']] },
  { id: 'netmo', nhom: 'Việc học', ten: 'Nét mờ khi đồ chữ', macDinh: 'bat', chon: [['bat', 'Bật'], ['tat', 'Tắt']] },
  { id: 'sonet', nhom: 'Việc học', ten: 'Số thứ tự nét', macDinh: 'tat', chon: [['bat', 'Bật'], ['tat', 'Tắt']] },
  { id: 'dongho', nhom: 'Việc học', ten: 'Đồng hồ khi làm bài', macDinh: '0', chon: [['0', 'Tắt'], ['5', '5 phút'], ['10', '10 phút'], ['20', '20 phút']] },
  { id: 'tocdo', nhom: 'Bài nghe', ten: 'Tốc độ đọc', macDinh: '0.85', chon: [['0.6', 'Chậm'], ['0.85', 'Vừa'], ['1.1', 'Nhanh']] },
  { id: 'sang', nhom: 'Giao diện', ten: 'Sáng tối', macDinh: 'may', chon: [['sang', 'Sáng'], ['toi', 'Tối'], ['may', 'Theo máy']] },
  ...TIENG.map((tieng) => ({ id: `theme_${tieng.toLowerCase()}`, nhom: 'Giao diện', ten: `Phong cách tiếng ${tieng}`, macDinh: 'e1',
    chon: [...TONG, ['hoanghon', 'Sân bay'], ['nongtrai', 'Nông trại'], ['sotay', 'Sổ tay'], ['bay', 'Bảng giờ bay'], ['troi', 'Trời xanh'], ['may', 'Máy cầm tay']] })),
  { id: 'size', nhom: 'Giao diện', ten: 'Cỡ chữ', macDinh: 'vua',
    chon: [['nho', 'Nhỏ'], ['vua', 'Vừa'], ['lon', 'Lớn']] },
  { id: 'font', nhom: 'Giao diện', ten: 'Phông chữ', macDinh: 'auto',
    chon: [['auto', 'Theo phong cách'], ['pixel', 'Pixel'], ['thuong', 'Thường']] },
  { id: 'nhac', nhom: 'Nhạc nền', ten: 'Nhạc nền', macDinh: 'tat', chon: [['bat', 'Bật'], ['tat', 'Tắt']] },
  { id: 'nhacbai', nhom: 'Nhạc nền', ten: 'Bài nhạc', macDinh: 'lan', chon: [['lan', 'Lần lượt'], ['ngau', 'Ngẫu nhiên'], ['hoanghon', 'Hoàng hôn trên biển'], ['songnho', 'Sóng nhỏ'], ['dammay', 'Đám mây trôi'], ['quantra', 'Quán trà'], ['vuontruc', 'Vườn trúc'], ['muadem', 'Mưa đêm'], ['sangsom', 'Sáng sớm'], ['phoden', 'Phố đèn'], ['duongbay', 'Đường bay'], ['saokhuya', 'Sao khuya'], ['laroi', 'Lá rơi'], ['benthuyen', 'Bến thuyền'], ['domdom', 'Đom đóm'], ['tuyetdau', 'Tuyết đầu mùa'], ['doigio', 'Đồi gió'], ['hiennha', 'Hiên nhà'], ['trangram', 'Trăng rằm'], ['caphe', 'Cà phê sáng'], ['rungmua', 'Rừng sau mưa'], ['chuyentau', 'Chuyến tàu']] },
  { id: 'tonhac', nhom: 'Nhạc nền', ten: 'Độ to của nhạc', macDinh: '50', keo: true },
  { id: 'motion', nhom: 'App', ten: 'Chuyển động', macDinh: 'bat', chon: [['bat', 'Bật'], ['tat', 'Tắt']] },
  { id: 'sound', nhom: 'App', ten: 'Tiếng hiệu ứng', macDinh: 'bat', chon: [['bat', 'Bật'], ['tat', 'Tắt']] },
  // thanh kéo 0–100; với tiếng hiệu ứng và nhạc, 50 là mức bình thường, 100 to gấp đôi
  { id: 'tobam', nhom: 'App', ten: 'Tiếng bấm nút', macDinh: '50', keo: true },
  { id: 'todap', nhom: 'App', ten: 'Đúng sai, thưởng', macDinh: '50', keo: true },
  { id: 'tothe', nhom: 'App', ten: 'Tiếng mở thẻ, quay thẻ', macDinh: '50', keo: true },
  { id: 'nhacthe', nhom: 'App', ten: 'Nhạc mở thẻ, quay thẻ', macDinh: '50', keo: true },
  { id: 'todoc', nhom: 'App', ten: 'Giọng đọc', macDinh: '100', keo: true },
  { id: 'rung', nhom: 'App', ten: 'Rung', macDinh: 'bat', chon: [['bat', 'Bật'], ['tat', 'Tắt']] },
];

const KEY = 'azur.caidat';

// nhớ bản đã giải: nhiều màn hỏi cài đặt hàng nghìn lần liền nhau
let raw;
let parsed = {};
function load() {
  try {
    const now = localStorage.getItem(KEY);
    if (now !== raw) { parsed = JSON.parse(now) || {}; raw = now; }
    return parsed;
  } catch { return {}; }
}

// Đổi sang giao diện mới một lần: phong cách lưu từ trước được bỏ, muốn dùng lại thì chọn trong Cài đặt.
(function sangD2() {
  try {
    const old = load();
    if (old.d2) return;
    const kept = Object.fromEntries(Object.entries(old).filter(([k]) => k !== 'theme' && !k.startsWith('theme_')));
    localStorage.setItem(KEY, JSON.stringify({ ...kept, d2: 1 }));
  } catch { /* không lưu được thì dùng mặc định */ }
})();

export function get(id) {
  const s = SETTINGS.find((x) => x.id === id);
  // bản cũ chỉ có một phong cách chung ('theme'): dùng nó cho cả hai tiếng tới khi chọn lại
  const v = load()[id] ?? (id.startsWith('theme_') ? load().theme : undefined);
  if (s.keo) {
    // bản cũ chỉnh độ to nhạc bằng ba mức Nhỏ, Vừa, To
    const so = v ?? (id === 'tonhac' ? { 1: '25', 2: '50', 3: '85' }[load().nhacam] : undefined);
    return /^\d+$/.test(so) && +so <= 100 ? String(so) : s.macDinh;
  }
  return s.chon.some(([k]) => k === v) ? v : s.macDinh;
}

export function set(id, value) {
  try { localStorage.setItem(KEY, JSON.stringify({ ...load(), [id]: value })); } catch { /* không lưu được thì dùng tạm */ }
  apply();
}

// hệ số to của một loại tiếng hiệu ứng: 1 là mức bình thường, 0 là im
export const heSo = (id) => (get('sound') === 'bat' ? Number(get(id)) / 50 : 0);
export const rungMay = (kieu) => { if (get('rung') === 'bat') globalThis.navigator?.vibrate?.(kieu); };

const mayToi = globalThis.matchMedia?.('(prefers-color-scheme:dark)');
export const dangToi = () => get('sang') === 'toi' || (get('sang') === 'may' && Boolean(mayToi?.matches));
// máy đổi sáng tối thì app đổi theo
mayToi?.addEventListener?.('change', () => apply());

// Ngăn chọn tiếng ở thanh trên: thu gọn, bấm mới xổ ra.
export function langMenu() {
  const now = get('tieng');
  const { chon } = SETTINGS.find((s) => s.id === 'tieng');
  return `<details class="lang"><summary class="key">${now}</summary><div class="card">${chon.map(([v, label]) => `<button class="chip ${v === now ? 'on' : ''}" aria-pressed="${v === now}" data-set="tieng" data-value="${v}">${label}</button>`).join('')}</div></details>`;
}
// bấm ra ngoài thì ngăn tự đóng
globalThis.document?.addEventListener('click', (e) => {
  for (const d of document.querySelectorAll('.lang[open]')) if (!d.contains(e.target)) d.open = false;
});

// phong cách đang dùng là phong cách của tiếng đang học
export const theme = () => get(`theme_${get('tieng').toLowerCase()}`);

export function apply() {
  document.documentElement.dataset.mode = dangToi() ? 'toi' : 'sang';
  for (const s of SETTINGS) document.documentElement.dataset[s.id] = get(s.id);
  const look = theme();
  const d2 = TONG.some(([k]) => k === look);
  document.documentElement.dataset.theme = d2 ? 'd2' : look;
  document.documentElement.dataset.tone = d2 ? look : '';
  const bg = getComputedStyle(document.documentElement).getPropertyValue('--bg').trim();
  document.querySelector('meta[name="theme-color"]').content = bg || '#33355e';
}
