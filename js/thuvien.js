// Gom file thành bộ bài. Thêm mục mới: tạo thư mục trong noidung và thêm 1 dòng ở muc.json.

// TOEIC chia theo kỹ năng; tên từng chủ đề ghi sẵn ở đây vì file câu hỏi là .json
const TOEIC = {
  NguPhap: ['Ngữ pháp', ['Thì và thể', 'Bị động và sai khiến', 'Câu điều kiện và đảo ngữ', 'Giả định', 'Mệnh đề quan hệ', 'Mệnh đề phân từ', 'Danh động từ và nguyên mẫu', 'Hòa hợp chủ ngữ và động từ', 'Liên từ và giới từ', 'Từ loại và so sánh']],
  TuVung: ['Từ vựng', ['Nhân sự', 'Tài chính', 'Logistics', 'Văn phòng và hợp đồng', 'Tổng hợp']],
  Doc: ['Đọc', ['Part 6 · Điền đoạn văn', 'Part 7 · Đoạn đơn', 'Part 7 · Đoạn kép', 'Part 7 · Đoạn ba', 'Tổng hợp nâng cao']],
  Nghe: ['Nghe', ['Part 2 · Hỏi đáp', 'Part 3 · Hội thoại', 'Part 3 · Ba người, hàm ý, bảng biểu', 'Part 4 · Bài nói']],
};

export function describeFile({ muc, file }) {
  const base = file.replace(/\.(md|json)$/i, '');
  const t = base.match(/^(BaiTap|LyThuyet|TheTu)_TOEIC_(NguPhap|TuVung|Doc|Nghe)_(\d+)$/);
  if (t) {
    const [nhom, ten] = TOEIC[t[2]];
    return { muc, nhom, so: +t[3], laTaiLieu: t[1] !== 'BaiTap', ten: ten[+t[3] - 1] };
  }
  // IELTS chia theo kỹ năng
  const k = base.match(/^IELTS_ChuDe(\d+)_(Listening|Reading|Writing|Speaking)_/);
  if (k) return { muc, nhom: k[2], so: +k[1], laTaiLieu: false };
  // bài ôn tích lũy: ôn 4 bài, đứng ngay sau bài cuối trong 4 bài đó
  const on = base.match(/^BaiTap_S(\d+)_R(\d+)/);
  if (on) return { muc, nhom: `Giai đoạn ${on[1]}`, so: on[2] * 4 + 0.5, on: +on[2], laTaiLieu: false, ten: `Ôn tập bài ${on[2] * 4 - 3}–${on[2] * 4}` };
  // Hàn, Nhật, Pháp: S = giai đoạn, L = bài
  const s = base.match(/^(BaiTap|LyThuyet|TheTu)_S(\d+)_L(\d+)/);
  if (s) return { muc, nhom: `Giai đoạn ${s[2]}`, so: +s[3], laTaiLieu: s[1] !== 'BaiTap' };
  let m = base.match(/^(BaiTap|TuVung_NguPhap)_HSK(\d+)_ChuDe(\d+)/);
  if (m) return { muc, nhom: `HSK ${m[2]}`, so: +m[3], laTaiLieu: m[1] !== 'BaiTap' };
  m = base.match(/^GiaiDoan(\d+)_ChuDe(\d+)/);
  if (m) return { muc, nhom: `Giai đoạn ${m[1]}`, so: +m[2], laTaiLieu: false };
  m = base.match(/^(BaiTap|KienThuc_TuVung)_ChuDe(\d+)/);
  if (m) return { muc, nhom: 'Chủ đề', so: +m[2], laTaiLieu: m[1] !== 'BaiTap' };
  return { muc, nhom: 'Khác', so: 0, laTaiLieu: true, ten: base === 'LoTrinh_TongQuan' ? 'Lộ trình' : base.replace(/_/g, ' ') };
}

export function buildDecks(list) {
  const decks = new Map();
  for (const entry of list) {
    if (entry.muc === 'hskk') continue; // HSKK có màn riêng (hskk.js)
    const d = describeFile(entry);
    const id = `${d.muc}-${d.nhom}-${d.so || entry.file}`.replace(/\s+/g, '');
    if (!decks.has(id)) decks.set(id, { id, muc: d.muc, nhom: d.nhom, so: d.so, on: d.on, ten: d.ten, files: [] });
    if (!decks.get(id).ten && entry.dau) decks.get(id).ten = titleFromText(entry.dau);
    decks.get(id).files.push({ path: `noidung/${entry.muc}/${entry.file}`, name: entry.file, laTaiLieu: d.laTaiLieu });
  }
  return [...decks.values()].sort((a, b) => a.nhom.localeCompare(b.nhom, 'vi') || a.so - b.so);
}

// Tên chủ đề lấy từ chính nội dung file.
export function titleFromText(text) {
  const bold = text.match(/^\*\*Chủ đề \d+:\*\*\s*(.+)$/m);
  if (bold) return bold[1].trim();
  const h1 = text.match(/^# .*?CHỦ ĐỀ \d+\s*:\s*(.+)$/im) || text.match(/^# Chủ đề \d+:\s*(.+?)(\s*–.*)?$/m);
  return h1 ? h1[1].replace(/\s*[–-]\s*(Đề bài|Lời giải)\s*$/i, '').replace(/\s*[（(].*[)）]\s*$/, '').trim() : '';
}
