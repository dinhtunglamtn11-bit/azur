// Mọi tùy chỉnh khai báo ở đây. Thêm 1 mục vào mảng là màn Cài đặt tự hiện.
export const SETTINGS = [
  { id: 'tieng', nhom: 'Việc học', ten: 'Tiếng đang học', macDinh: 'Trung', chon: [['Trung', 'Trung'], ['Anh', 'Anh']] },
  { id: 'socau', nhom: 'Việc học', ten: 'Số câu mỗi lượt', macDinh: '20', chon: [['10', '10'], ['20', '20'], ['50', '50'], ['0', 'Tất cả']] },
  { id: 'tron', nhom: 'Việc học', ten: 'Trộn câu hỏi', macDinh: 'tat', chon: [['bat', 'Bật'], ['tat', 'Tắt']] },
  { id: 'cham', nhom: 'Việc học', ten: 'Hiện đáp án', macDinh: 'ngay', chon: [['ngay', 'Sau mỗi câu'], ['nop', 'Khi làm xong']] },
  { id: 'netmo', nhom: 'Việc học', ten: 'Nét mờ khi đồ chữ', macDinh: 'bat', chon: [['bat', 'Bật'], ['tat', 'Tắt']] },
  { id: 'sonet', nhom: 'Việc học', ten: 'Số thứ tự nét', macDinh: 'tat', chon: [['bat', 'Bật'], ['tat', 'Tắt']] },
  { id: 'dongho', nhom: 'Việc học', ten: 'Đồng hồ khi làm bài', macDinh: '0', chon: [['0', 'Tắt'], ['5', '5 phút'], ['10', '10 phút'], ['20', '20 phút']] },
  { id: 'tocdo', nhom: 'Bài nghe', ten: 'Tốc độ đọc', macDinh: '0.85', chon: [['0.6', 'Chậm'], ['0.85', 'Vừa'], ['1.1', 'Nhanh']] },
  { id: 'tudoc', nhom: 'Bài nghe', ten: 'Tự đọc khi sang câu', macDinh: 'bat', chon: [['bat', 'Bật'], ['tat', 'Tắt']] },
  { id: 'sang', nhom: 'Giao diện', ten: 'Sáng tối', macDinh: 'may', chon: [['sang', 'Sáng'], ['toi', 'Tối'], ['may', 'Theo máy']] },
  ...['Trung', 'Anh'].map((tieng) => ({ id: `theme_${tieng.toLowerCase()}`, nhom: 'Giao diện', ten: `Phong cách tiếng ${tieng}`, macDinh: 'hoanghon',
    chon: [['hoanghon', 'Hoàng hôn'], ['nongtrai', 'Nông trại'], ['sotay', 'Sổ tay'], ['bay', 'Bảng giờ bay'], ['troi', 'Trời xanh'], ['may', 'Máy cầm tay']] })),
  { id: 'size', nhom: 'Giao diện', ten: 'Cỡ chữ', macDinh: 'vua',
    chon: [['nho', 'Nhỏ'], ['vua', 'Vừa'], ['lon', 'Lớn']] },
  { id: 'font', nhom: 'Giao diện', ten: 'Phông chữ', macDinh: 'pixel',
    chon: [['pixel', 'Pixel'], ['thuong', 'Thường']] },
  { id: 'motion', nhom: 'App', ten: 'Chuyển động', macDinh: 'bat', chon: [['bat', 'Bật'], ['tat', 'Tắt']] },
  { id: 'sound', nhom: 'App', ten: 'Âm thanh', macDinh: 'bat', chon: [['bat', 'Bật'], ['tat', 'Tắt']] },
];

const KEY = 'azur.caidat';

function load() {
  try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch { return {}; }
}

export function get(id) {
  const s = SETTINGS.find((x) => x.id === id);
  // bản cũ chỉ có một phong cách chung ('theme'): dùng nó cho cả hai tiếng tới khi chọn lại
  const v = load()[id] ?? (id.startsWith('theme_') ? load().theme : undefined);
  return s.chon.some(([k]) => k === v) ? v : s.macDinh;
}

export function set(id, value) {
  try { localStorage.setItem(KEY, JSON.stringify({ ...load(), [id]: value })); } catch { /* không lưu được thì dùng tạm */ }
  apply();
}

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
  document.documentElement.dataset.theme = theme();
  const bg = getComputedStyle(document.documentElement).getPropertyValue('--bg').trim();
  document.querySelector('meta[name="theme-color"]').content = bg || '#bfe3ff';
}
