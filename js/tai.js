// Chọn file bài cần giữ sẵn trên máy, của tiếng đang học: quanh bài đang học trên mỗi đường
// (1 bài trước, bài đang học, DU bài sau). Bài khác mở tới đâu tải tới đó, đã mở rồi thì máy tự giữ.
import { baiPath } from './nguphap.js';
import { storyFile } from './truyen.js';

export const DU = 3; // số bài kế tiếp được tải trước

// Bảng từ gộp chứa một file bài: mỗi môn một file, riêng HSK mỗi cấp một file cho nhẹ.
export const khoCua = (path) => {
  const [, muc, file] = path.split('/');
  const cap = muc === 'hsk' && file.match(/_HSK(\d+)_/);
  return `noidung/khotu/${cap ? `hsk-${cap[1]}` : muc}.json`;
};

// mo: mã các bộ đang mở khóa; capMo: các cấp HSK đang mở; dot: đợt Nghe, Đọc IELTS đang học
export function canTai({ decks, danhSach, mucs, tieng, mo, capMo = [], dot = { Listening: 1, Reading: 1 } }) {
  const cua = new Set(mucs.filter((m) => m.ngonNgu === tieng).map((m) => m.id));
  const out = new Set();
  const lay = (d) => {
    for (const f of d.files) {
      out.add(f.path);
      if (f.name.endsWith('.md') && cua.has(d.muc)) out.add(khoCua(f.path)); // bảng từ gộp của bài
      const bai = f.laTaiLieu && baiPath(f.name);
      if (bai) out.add(bai);
    }
  };
  const duong = new Map(); // mỗi cấp, giai đoạn, kỹ năng là một đường
  for (const d of decks) {
    if (!cua.has(d.muc)) continue;
    if (!d.so) { lay(d); continue; }
    const k = `${d.muc}/${d.nhom}`;
    if (!duong.has(k)) duong.set(k, []);
    duong.get(k).push(d);
  }
  const dauTien = new Set(); // môn đã có đường đầu
  const sapThi = [];
  const sapThiNN = [];
  for (const list of duong.values()) {
    const muc = list[0].muc;
    let o = -1;
    list.forEach((d, i) => { if (mo.has(d.id)) o = i; });
    const dau = !dauTien.has(muc);
    dauTien.add(muc);
    // đường chưa đụng tới: đường đầu lấy mấy bài đầu; đường khác đã mở bài 1 thì giữ đúng bài 1
    if (o > 0 || (dau && o === 0)) list.slice(Math.max(0, o - 1), o + DU + 1).forEach(lay);
    else if (dau) list.slice(0, DU).forEach(lay);
    else if (o === 0) lay(list[0]);
    // đề cuối khóa chỉ cần khi sắp học hết cấp
    const cap = muc === 'hsk' && list[0].nhom.match(/\d+/)?.[0];
    const ganHet = o >= 0 && o >= list.length - 1 - DU;
    if (cap && ganHet) sapThi.push(+cap);
    const gd = ['topik', 'jlpt', 'delf'].includes(muc) && ganHet && list[0].nhom.match(/[23]/)?.[0];
    if (gd) sapThiNN.push(`${muc.toUpperCase()}_GD${gd}_`);
  }
  const them = (loc) => { for (const x of danhSach) if (loc(x)) out.add(`noidung/${x.muc}/${x.file}`); };
  them((x) => x.muc === 'thicuoi' && sapThiNN.some((p) => x.file.includes(p)));
  if (tieng === 'Trung') {
    them((x) => x.muc === 'hskk' || (x.muc === 'thicuoi' && sapThi.some((c) => x.file.startsWith(`HSK${c}_`))));
    for (const c of capMo) out.add(storyFile(c));
  }
  if (tieng === 'Anh') {
    // đợt đang học và đợt kế
    const can = Object.entries(dot).flatMap(([ky, n]) => [n, n + 1].map((i) => `${ky}_B${String(i).padStart(2, '0')}_`));
    them((x) => x.muc === 'ielts' && (!/^(Listening|Reading)_B/.test(x.file) || can.some((p) => x.file.startsWith(p))));
  }
  return [...out];
}
