// Đề thi thử TOEIC: phần Nghe (Part 2–4) rồi phần Đọc (Part 5–7). Câu cùng một đoạn luôn đi liền nhau.
// Không làm Part 1 (nghe tả tranh): bạn chốt bỏ.
import { startExam } from './thi.js';

// part: lấy câu nào; cau: khoảng bao nhiêu câu
export const TOEIC_DE = [
  { ten: 'Nghe', phut: 45, diem: 1, part: [
    { cau: 25, lay: (e) => e.nhom === 'Nghe' && e.so === 1 },
    { cau: 39, lay: (e) => e.nhom === 'Nghe' && (e.so === 2 || e.so === 3) },
    { cau: 30, lay: (e) => e.nhom === 'Nghe' && e.so === 4 },
  ] },
  { ten: 'Đọc', phut: 75, diem: 1, part: [
    { cau: 30, lay: (e) => e.nhom === 'Ngữ pháp' || (e.nhom === 'Đọc' && e.so === 5 && !e.item.passage) },
    { cau: 16, lay: (e) => e.nhom === 'Đọc' && e.so === 1 },
    { cau: 54, lay: (e) => e.nhom === 'Đọc' && e.so >= 2 && e.so <= 4 },
  ] },
];

// gom câu cùng đoạn, xáo các nhóm rồi lấy đủ số câu (không cắt đôi một đoạn)
export function chonNhom(list, cau, rand = Math.random) {
  const nhom = new Map();
  for (const e of list) {
    const k = e.item.doan || e.item.passage || e.item.id;
    nhom.set(k, [...(nhom.get(k) || []), e]);
  }
  // bốc ngẫu nhiên có khi hụt vài câu, nên bốc lại tối đa 20 lần và giữ lượt đầy nhất
  let best = [];
  for (let lan = 0; lan < 20 && best.length < cau; lan += 1) {
    const xao = [...nhom.values()].map((g) => [rand(), g]).sort((a, b) => a[0] - b[0]).map((x) => x[1]);
    const out = [];
    for (const g of xao) if (out.length + g.length <= cau) out.push(...g);
    if (out.length > best.length) best = out;
  }
  return best;
}

export const toeicExam = (pool, rand = Math.random) => TOEIC_DE.map((p) => ({ ...p, list: p.part.flatMap((x) => chonNhom(pool.filter(x.lay), x.cau, rand)) })).filter((p) => p.list.length);

export function toeicIntro(pool) {
  const parts = toeicExam(pool);
  const html = `<header class="top"><a class="key" href="#/hoc/toeic" aria-label="Quay lại">‹</a><h1>Thi thử TOEIC</h1><span class="key ghost"></span></header>
    <section class="card">${parts.map((p) => `<p class="row"><span>${p.ten}</span><b>${p.list.length} câu · ${p.phut} phút</b></p>`).join('')}</section>
    <p class="hint center">Bài nghe chỉ phát một lần.</p>
    <button class="big" data-act="thi">▶ Bắt đầu</button>`;
  return {
    html,
    bind: (box) => box.querySelector('[data-act="thi"]').addEventListener('click', () => startExam(box, { key: 'toeic/thithu', title: 'Thi thử TOEIC', parts, back: '#/hoc/toeic' })),
  };
}
