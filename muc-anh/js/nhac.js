// Nhạc nền: 30 ải, mỗi ải một chủ đề riêng chơi thành 5 bản (map 1 đến 4 và map trùm), thêm 3 bản cho sảnh, Đình Làng, Thư Phòng.
// Câu nhạc tự viết, thang năm âm. Số là bậc trong thang (0 là âm gốc), dấu chấm là nghỉ.
(() => {
'use strict';
const IK = window.IK;
const { keu, xao, nhacCu: CU, ra, sanSang, coNhac } = IK.Am;
const BAC = [0, 2, 5, 7, 9], NAM = [0, 3, 5, 7, 10], XUAN = [0, 2, 4, 7, 9], OAN = [0, 2, 3, 7, 8], U = [0, 1, 5, 7, 8];
const TRE = [0, 2, 4, 7, 11], SEN = [0, 4, 5, 7, 11], HOA = [0, 1, 4, 7, 8], BANG = [0, 2, 6, 7, 9], TRANG = [0, 4, 6, 9, 11];

// [tên chủ đề, thang, âm gốc Hz, một nhịp (giây), nhạc cụ đáp, câu A (16 nhịp), câu B (16 nhịp), trống (8 nhịp: T cái, c chiêng nhỏ, m mõ)]
const AI = [
  ['Lá rừng thức', BAC, 196, 0.34, 'sao', '0.2.3.5.4.3.2...', '5.4.3.2.3.0.....', 'T..m..m.'],
  ['Sân đình vắng', NAM, 175, 0.4, 'danBau', '3...2.0.1...2...', '4..3.2..0...1...', 'm...m.m.'],
  ['Cọp gầm đèo gió', NAM, 165, 0.3, 'trong', '0.0.3..2.0..3.4.', '5.5.4..3.4..2.0.', 'T.T.m.T.'],
  ['Cánh chim vách đá', BAC, 220, 0.3, 'sao', '0234.5..7.5.4...', '6.7.5.4.3.4.2...', 'T...c...'],
  ['Sương đầm cáo', OAN, 185, 0.42, 'danBau', '4...3.2....3.1..', '2..1.0....2.4...', '....m...'],
  ['Đò khuya', NAM, 156, 0.44, 'sao', '0..2..3...2..0..', '3..4..5...3..2..', 'T.......'],
  ['Sóng cửa biển', XUAN, 196, 0.32, 'tranh', '0.135.3.1.246.4.', '5.3.1.3.4.2.0...', 'T..c..T.'],
  ['Núi Tản dâng', BAC, 147, 0.36, 'sao', '0...2...3.4.5...', '7...5...4.3.2.0.', 'T...T.c.'],
  ['Cờ rách trên đồng', NAM, 175, 0.27, 'trong', '00.03.00.45.4.3.', '55.57.55.43.2.0.', 'TmTTmTmT'],
  ['Trống thành Loa', XUAN, 185, 0.31, 'trong', '3..33.5.4..3.2..', '0..22.3.5..4.3..', 'T.mmT.c.'],
  ['Giọt đá trong hang', U, 147, 0.46, 'tranh', '0.....2.....4...', '3.....1.....0...', '......m.'],
  ['Gò mối lập lòe', OAN, 165, 0.4, 'sao', '4.3.4...2.1.2...', '5.4.5...3.2.0...', 'm.....m.'],
  ['Cầu chia hai cõi', U, 175, 0.43, 'danBau', '2..3..4..3..2...', '1..2..0.........', 'c.......'],
  ['Chuông điện Diêm', U, 131, 0.3, 'trong', '0.00.0.2.22.2.3.', '4.44.4.3.33.1.0.', 'c.T.T.TT'],
  ['Nghiên mực vỡ đôi', OAN, 139, 0.28, 'danBau', '0.4.3.4.1.5.4.5.', '7.6.5.4.3.2.1.0.', 'T.TmT.cm'],
  ['Trăm đốt khua nhau', TRE, 208, 0.26, 'tranh', '0.0.5.0.2.2.7.2.', '4.45.4.2.20.....', 'm.mm.m.m'],
  ['Quả thị rụng', TRE, 165, 0.48, 'sao', '5.....4..2......', '3..2..4.....0...', '..m.....'],
  ['Gương trăng', TRANG, 233, 0.45, 'tranh', '0.2.4.7...6.....', '9...7...4.2.....', 'c.......'],
  ['Sấm cửa trời', BANG, 131, 0.25, 'trong', '000.5..5000.7...', '5.6.7.8.99..5...', 'TTm.TTcT'],
  ['Rồng cuộn đáy nước', HOA, 147, 0.38, 'danBau', '0.1.2.1.0...3...', '4.3.2.3.5.......', 'T.....c.'],
  ['Trăm chân bò dốc', HOA, 175, 0.23, 'tranh', '0123012345234...', '5432543210121...', 'm.m.T.mm'],
  ['Sen nở trong bùn', SEN, 196, 0.41, 'sao', '2...4.3.2...0...', '3...5.4.3.2.....', '.......c'],
  ['Tuyết không tiếng', BANG, 220, 0.52, 'danBau', '7.......5.......', '4.......6...2...', '........'],
  ['Đe búa đỏ lửa', HOA, 156, 0.28, 'trong', '0..00..03..33.0.', '5..55..04..30...', 'T..cT.mc'],
  ['Trang sách mốc', SEN, 139, 0.47, 'danDay', '4.2.....3.1.....', '5.....3.2.4.....', 'm...m...'],
  ['Nỏ thần gãy lẫy', U, 185, 0.26, 'trong', '0..0.3.30..0.5..', '7.5.3.5.7..8.7..', 'TmTmT.cc'],
  ['Rừng tràm đêm', U, 123, 0.5, 'sao', '0...........2...', '3.....4.....1...', '....m.m.'],
  ['Gạch đỏ Chăm', HOA, 165, 0.35, 'danDay', '0.3.4.3.5.4.3...', '7.5.4.3.4.......', 'T.c.m.c.'],
  ['Mái chèo chợ nổi', TRE, 185, 0.33, 'danBau', '0.4.2.4.1.5.3.5.', '6.4.5.3.4.2.0...', 'T.m.T.mm'],
  ['Gặm mòn vầng trăng', TRANG, 175, 0.24, 'tranh', '0.10.21.32.43.5.', '9.89.78.67.45.0.', 'mmTmmmTc'],
];
const PHU = [
  ['Thư sinh cầm bút', BAC, 196, 0.42, 'sao', '0..2..3.5...3...', '4..3..2.0.......', '........'],
  ['Chợ sớm đình làng', XUAN, 220, 0.32, 'tranh', '0.2.320.3.5.653.', '5.6.532.3.2.0...', 'T.m.m.m.'],
  ['Đèn dầu thư phòng', BAC, 165, 0.5, 'danBau', '3.....2...0.....', '1.....2...3.....', '........'],
];
const BAN = ['mở đường', 'lên đường', 'đối đáp', 'gấp rút', 'trùm'];

let bai = null, hen = null;
const tanSo = (thang, goc, bac) => goc * 2 ** ((thang[((bac % 5) + 5) % 5] + 12 * Math.floor(bac / 5)) / 12);
// dạng bài: A A' B A, mỗi đoạn 16 nhịp
function danh(b, i, tre) {
  const [, thang, goc, nhip, dap, A, B, trong] = b.ai, v = b.ban, doan = Math.floor(i / 16) % 4, o = i % 16;
  const cau = doan === 2 ? B : A, kyTu = cau[o], chinh = CU[b.nc] || CU.tranh, phu = CU[dap] || CU.sao;
  const not = (bac, g = goc) => tanSo(thang, g, bac);
  if (kyTu !== '.') {
    const bac = +kyTu;
    if (v === 1) { if (o % 2 === 0 || doan === 2) chinh(not(bac), tre, 0.08); }
    else if (v === 2) { chinh(not(bac), tre, 0.078); if (doan === 1 && o % 4 === 0) phu(not(bac + 2), tre, 0.035); }
    else if (v === 3) (doan % 2 ? phu : chinh)(not(doan % 2 ? bac + 2 : bac), tre, doan % 2 ? 0.065 : 0.078);
    else if (v === 4) { chinh(not(bac), tre, 0.075); chinh(not(bac + (o % 4 === 0 ? 2 : 1)), tre + b.buoc / 2, 0.038); }
    else { chinh(not(bac, goc / 2), tre, 0.085); phu(not(bac), tre, 0.045); }
  }
  // đáp câu vào chỗ nghỉ
  if (v === 3 && kyTu === '.' && o % 4 === 3) phu(not(+(A[o - 3] === '.' ? 0 : A[o - 3]) + 4), tre, 0.04);
  // nền trầm
  const tram = doan === 2 ? 3 : 0;
  if (v === 1 && o === 0) keu(not(tram, goc / 4), nhip * 20, 'sine', 0.07, 1, tre, ra());
  if (v === 2 && o % 4 === 0) keu(not([0, 3, 2, 3][o / 4] + tram, goc / 4), nhip * 3, 'triangle', 0.075, 0.99, tre, ra());
  if (v === 3 && o % 8 === 0) { keu(not(tram, goc / 4), nhip * 8, 'sine', 0.07, 1, tre, ra()); keu(not(tram + 3, goc / 2), nhip * 7, 'sine', 0.028, 1, tre, ra()); }
  if (v === 4 && o % 2 === 0) keu(not(o % 8 === 6 ? tram + 3 : tram, goc / 4), b.buoc * 1.6, 'triangle', 0.08, 0.9, tre, ra());
  if (v === 5 && o % 2 === 0) keu(not(tram, goc / 4), b.buoc * 1.4, 'sawtooth', 0.05, 0.9, tre, ra());
  // trống
  const t = trong[i % 8];
  if (v >= 2 && v <= 4) {
    if (t === 'T') { keu(82, 0.28, 'sine', 0.13, 0.5, tre, ra()); xao(0.07, 260, 0.08, tre, 1, ra()); }
    if (t === 'm') keu(640, 0.06, 'triangle', 0.05, 0.7, tre, ra());
    if (t === 'c') for (const f of [392, 587]) keu(f, 0.7, 'sine', 0.025, 0.98, tre, ra());
    if (v === 4) { if (i % 2) xao(0.035, 5000, 0.022, tre, 4, ra()); if (i % 8 === 7) keu(120, 0.12, 'sine', 0.09, 0.6, tre + b.buoc / 2, ra()); }
  }
  if (v === 5) {
    if (i % 2 === 0) { keu(76, 0.3, 'sine', 0.17, 0.5, tre, ra()); xao(0.08, 260, 0.13, tre, 1, ra()); }
    if (t !== '.') keu(118, 0.14, 'sine', 0.1, 0.6, tre + b.buoc / 2, ra());
    if (i % 16 === 0) for (const [f, to] of [[147, 0.06], [221, 0.035], [299, 0.025]]) keu(f, 1.8, 'sine', to, 0.98, tre, ra());
    if (doan === 3 && o >= 12) xao(0.06, 900 + o * 180, 0.09, tre, 2, ra());
  }
}
// so: ải 1..30; ban: 1..5 (true nghĩa là 5). Không có ban thì là bản sảnh (so 1..3).
function lapBai(kieu, so = 1, ban) {
  if (ban === true) ban = 5;
  const sanh = !ban, ai = sanh ? PHU[(so - 1) % 3] : AI[(so - 1) % AI.length], v = sanh ? (so === 2 ? 2 : 3) : ban;
  return { ai, nc: kieu, ban: v, so, sanh, i: 0, t: 0, buoc: ai[3] * [1.15, 1, 1.02, 0.82, 0.66][v - 1] };
}
function choiNhac(kieu, so, ban) {
  bai = kieu ? lapBai(kieu, so, ban) : null;
  if (!hen) hen = setInterval(nhipGoi, 200);
}
function nhipGoi() {
  const luc = sanSang();
  if (!bai || luc === null || document.hidden || !coNhac()) return;
  if (bai.t < luc) bai.t = luc + 0.05;
  while (bai.t < luc + 0.45) { danh(bai, bai.i++, bai.t - luc); bai.t += bai.buoc; }
}
IK.Am.choiNhac = choiNhac;
IK.Am.NHAC = { AI, PHU, BAN, lapBai, danh, tenBai: (so, ban) => `${AI[so - 1][0]} · ${BAN[ban - 1]}` };
})();
