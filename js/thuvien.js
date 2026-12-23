// Gom file thành bộ bài. Thêm mục mới: tạo thư mục trong noidung và thêm 1 dòng ở muc.json.

export function describeFile({ muc, file }) {
  const base = file.replace(/\.(md|json)$/i, '');
  // IELTS chia theo kỹ năng
  const k = base.match(/^IELTS_ChuDe(\d+)_(Listening|Reading|Writing|Speaking)_/);
  if (k) return { muc, nhom: k[2], so: +k[1], laTaiLieu: false };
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
    const d = describeFile(entry);
    const id = `${d.muc}-${d.nhom}-${d.so || entry.file}`.replace(/\s+/g, '');
    if (!decks.has(id)) decks.set(id, { id, muc: d.muc, nhom: d.nhom, so: d.so, ten: d.ten, files: [] });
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
