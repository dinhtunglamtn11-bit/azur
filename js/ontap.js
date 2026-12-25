// Ôn tập mỗi ngày ở Sảnh: lấy những gì đã làm ở ngày học gần nhất trước hôm nay, trộn các dạng, thêm viết chữ.
import { day } from './xu.js';
import { keyOf } from './lich.js';

export const ON = { cau: 50, viet: 10, xu: 2 }; // tối đa mỗi bài, trong đó tối đa 10 câu viết; coin nhân đôi

// Tự chấm chữ viết tay: sai thì viết lại 5 lần, quên thì 15 lần, ngay trong đợt đó.
export const LAI = { sai: 5, quen: 15 };
const CHANG = 5;
// Kết quả cả từ nhiều chữ: quên nặng hơn sai.
export const mucTu = (ds) => (ds.includes('quen') ? 'quen' : ds.includes('sai') ? 'sai' : 'dung');
// Xếp các lượt viết lại lên đầu phần còn lại: liền nhau từng chặng 5 lần, giữa hai chặng chen một câu khác.
// lam(lần, tổng, có chữ mờ): dựng một lượt viết lại.
export function chenLai(conLai, lam, muc) {
  const rest = [...conLai];
  const ra = [];
  for (let i = 0; i < LAI[muc]; i += 1) {
    if (i && i % CHANG === 0 && rest.length) ra.push(rest.shift());
    ra.push(lam(i + 1, LAI[muc], i % CHANG === 0));
  }
  return [...ra, ...rest];
}

const shuffle = (a, rand) => a.map((x) => [rand(), x]).sort((p, q) => p[0] - q[0]).map((p) => p[1]);
// chỉ tính câu làm thật: không lấy bài kiểm tra chặng, đề thi thử, điểm tổng của Listening/Reading
const hoc = (r) => !['kiemtra', 'thi'].includes(r.kind) && r.sec !== 'lr-diem';

// Trả { ngay, items }: ngày được ôn và các câu của ngày đó, câu sai đứng trước.
export function chonCau(rows, today = day(), tu = '', rand = Math.random) {
  let ngay = '';
  for (const r of rows) {
    const d = day(r.at);
    if (hoc(r) && d < today && d >= tu && d > ngay) ngay = d;
  }
  const cau = new Map();
  for (const r of ngay ? rows : []) {
    if (!hoc(r) || day(r.at) !== ngay) continue;
    const key = keyOf(r.deck, r.qid);
    const c = cau.get(key) || { deck: r.deck, qid: r.qid, sai: false };
    if (!r.ok) c.sai = true;
    cau.set(key, c);
  }
  const all = shuffle([...cau.values()], rand);
  return { ngay, items: [...all.filter((c) => c.sai), ...all.filter((c) => !c.sai)] };
}

const HAN = /^\p{Script=Han}{1,4}$/u;
// Chữ Hán xuất hiện trong một câu đã làm: từ được hỏi nghĩa, hoặc đáp án đúng.
export function chuTrong(entry) {
  const { item, q } = entry;
  const ra = [];
  if (item.id?.startsWith('tu-')) ra.push(item.id.slice(3));
  if (q.kind === 'fill') ra.push(...q.blanks.map((b) => b[0]));
  if (q.kind === 'mc') ra.push(...q.options.filter((o) => q.keys.includes(o.key)).map((o) => o.text.replace(/[。.]$/, '')));
  return ra.map((s) => String(s).trim()).filter((s) => HAN.test(s));
}

export const cauViet = (w, deck) => ({
  deck,
  item: { id: `viet-${w.word}`, passage: '', guide: '', bank: [] },
  section: { kind: 'Ôn tập', num: '', title: 'Viết chữ', key: 'viet' },
  q: { kind: 'viet', text: `${w.meaning} · ${w.pinyin}`, word: w.word, note: '', explain: '' },
});

// Ghép bài: tối đa ON.viet câu viết (chữ đã tập viết trước, rồi chữ có trong câu đã làm), còn lại là câu thường.
export function ghepBai({ found, words }, dict, viet, rand = Math.random) {
  const chu = new Map();
  const them = (word, deck, w) => { const e = w || dict.get(word); if (chu.size < ON.viet && e && !chu.has(word) && viet(word)) chu.set(word, cauViet(e, deck)); };
  for (const w of words) them(w.word.word, w.deck, w.word);
  const thuong = [...new Set(found.map((f) => f.entry))];
  for (const e of shuffle(thuong, rand)) for (const c of chuTrong(e)) them(c, 'kho');
  return shuffle([...thuong.slice(0, ON.cau - chu.size), ...chu.values()], rand);
}

// Mã của mọi câu trong bài đã ghép (bảng nối tính từng cặp), để biết đã làm tới đâu.
// c: số thứ tự câu trong bài.
export const khoaBai = (list) => list.flatMap((e, c) => (e.q.kind === 'match' ? e.q.left.map((l) => ({ deck: e.deck, qid: l.id, c })) : [{ deck: e.deck, qid: e.item.id, c }]));
// Dựng lại đúng những câu còn lại của bài.
export const lamTiep = ({ found, words }, rand = Math.random) => shuffle([...new Set(found.map((f) => f.entry)), ...words.map((w) => cauViet(w.word, w.deck))], rand);
