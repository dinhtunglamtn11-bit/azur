// Nhánh E "Chuyện Chưa Kể": ải 16-20, 15 quái (51-65) và 5 trùm. Nạp sau boss2, chet, bienhoa, them, canhphu*.
(() => {
'use strict';
const IK = window.IK, G = IK.G, TC = IK.TC, { kep, em } = IK, PI = Math.PI;
const { banQuat, vongDan, lao, dapNhay, goiBay, muaRoi, chuoiCot, hieuMau, bayLuon, haCanh, khongLo, vuKhiDai, mat, trongA } = IK.TroT;
const Q = IK.themQuai, T = IK.themTrum;
const do_ = (s) => s.st === 'gong' || s.st === 'danh';

// ---------- 5 ải ----------
const ai = (so, ten, canh, mau, coChe, moCoChe, trum, tenTrum, quai, khung, nhac, truyen, thang) => IK.AI.push({ so, ten, nhanh: 'E', canh, mau, coChe, moCoChe, trum, tenTrum, quai, khung, nhac, truyen, thang });
ai(16, 'Rừng Tre Trăm Đốt', 'rung', ['#0a140c', '#1c3a24', '#7a9a58', '#2c4a30', '#203a24', '#122416', '#3a3420', '#5c5230', '#a8c848'], 're', 'Rễ tre mọc thành bục, chém thì sập', 'phuOng', 'Phú Ông Đốt Tre', [51, 52, 53], [5, 3], 'sao',
  ['Anh Khoai đọc khắc nhập, trăm đốt tre dính liền.', 'Mực tràn vào câu chú, Phú Ông mọc đốt khắp người.', 'Phải tìm lại câu khắc xuất.'], 'Khắc xuất! Trăm đốt tre rời ra, lời hứa được giữ.');
ai(17, 'Vườn Thị', 'lang', ['#160c18', '#3a1c34', '#d88a48', '#4a2a3c', '#38202e', '#22141e', '#43302a', '#66483a', '#c8b040'], 'bui', 'Bụi rậm che cả người lẫn quái', 'diGhe', 'Mụ Dì Ghẻ', [54, 55, 56], [6, 3], 'danBau',
  ['Quả thị thơm rơi vào bị bà hàng nước.', 'Mụ Dì Ghẻ uống mực, nấu cả vườn thành vại mắm.', 'Cô Tấm vẫn chờ trong quả thị.'], 'Cô Tấm bước ra, miếng trầu têm cánh phượng còn nguyên.');
ai(18, 'Cung Trăng', 'vach', ['#04061c', '#141c50', '#8a90d0', '#2a3270', '#202660', '#141844', '#3c4068', '#5c6498', '#d8e0ff'], 'gio', 'Gió trăng đổi hướng, thổi lệch cú nhảy', 'thiemThu', 'Thiềm Thừ Nuốt Trăng', [57, 58, 59], [3, 5], 'sao',
  ['Cuội bay lên trăng cùng gốc đa.', 'Con cóc ba chân thấy trăng sáng thì nuốt.', 'Đêm rằm mà trời tối đen.'], 'Trăng tròn trở lại, trẻ con rước đèn khắp làng.');
ai(19, 'Cổng Thiên Đình', 'nuiTan', ['#141c48', '#324e8c', '#a88c68', '#36467c', '#2a386a', '#222c54', '#464a68', '#7a80a8', '#ffd877'], 'daLo', 'Mây đá rơi, sàn rung', 'thienLoi', 'Thiên Lôi', [60, 61, 62], [4, 4], 'trong',
  ['Trời hạn ba năm, Cóc lên kiện.', 'Lính trời say mực, không nhận đơn.', 'Gõ trống trời, đòi mưa.'], 'Trời đổ mưa. Từ đó cóc nghiến răng là trời mưa.');
ai(20, 'Thủy Phủ', 'bien', ['#02101c', '#0a3448', '#2c9a98', '#14505c', '#0e3e4c', '#082834', '#1c3c44', '#2e6068', '#70e8c8'], 'trieu', 'Nước dâng rút theo nhịp', 'giaoLong', 'Giao Long', [63, 64, 65], [6, 3], 'danDay',
  ['Đáy biển có điện ngọc của vua Thủy.', 'Giao long cướp ngôi, nuốt viên ngọc sáng.', 'Lặn xuống lấy lại ánh sáng cho biển.'], 'Ngọc về điện, sóng biển lặng như tờ.');
IK.NHANH.E = { ten: 'Chuyện Chưa Kể', ai: [16, 17, 18, 19, 20], thuong: 'phụ kiện, áo và bùa' };

// trang trí riêng: mượn đồ đã vẽ của ải hợp cảnh
for (const i of [1, 2, 4, 8, 7]) IK.RIENG.push(IK.RIENG[i - 1]);
for (const i of [1, 2, 4, 8, 7]) IK.CANH_AM.push(IK.CANH_AM[i - 1]);
IK.Am.NHAC.AI.push(
  ['Trăm đốt tre', [0, 2, 5, 7, 9], 196, 0.3, 'sao', '0.0.3.5.4.2.0...', '7.5.4.2.3.4.5...', 'T.m.T.mm'],
  ['Miếng trầu têm', [0, 2, 5, 7, 10], 175, 0.38, 'danBau', '4...3.2.3...0...', '5..4.2..3...0...', 'm...m.m.'],
  ['Rước đèn đêm rằm', [0, 2, 4, 7, 9], 233, 0.32, 'sao', '2.4.5...4.2.0...', '5.7.8.7.5.4.2...', 'T..mT.m.'],
  ['Trống trời', [0, 3, 5, 7, 10], 165, 0.26, 'trong', '0.0.4...5.4.3...', '7...5.4.5...0...', 'TmTmT.mm'],
  ['Đáy biển ngọc', [0, 2, 3, 7, 8], 147, 0.42, 'danDay', '0...4...3...1...', '5...4...1...0...', 'm.......'],
);

// ---------- quái ải 16 ----------
Q(51, { ten: 'Măng Nhọn', lop: 'xa', w: 18, h: 26, khung: [80, 90, 40, 80], mau: '#b8e060', sang: '#eaffb0', ai: 'banXa', dungYen: true, tam: 210, gong: 0.7, nhip: 2.2, v: 150, kieuDan: 'ten', so: 3, toe: 0.26,
  ve(B, m, s) {
    const g = s.st === 'gong' ? s.k : 0, y = -g * 3;
    for (let i = 0; i < 5; i++) { const w = 17 - i * 3, yy = y - 4 - i * 10; B.da([[-w, yy + 4], [-2, yy - 16 - g * 3], [w, yy + 4]], i % 2 ? '#a8c848' : '#c8e070').xuong(-w * 0.8, yy + 3, w * 0.8, yy + 3, 1.2, 1.2, '#7a5a30'); }
    for (const d of [-1, 1]) B.da([[d * 12, -2], [d * 24, -14 - g * 8], [d * 14, -9]], '#78a838');
    B.elip(-5, y - 17, 3.5, 4, '#fff8e0').elip(6, y - 17, 3.5, 4, '#fff8e0').diem(-4, y - 18, mat(s, '#201808'), 3, 4).diem(6, y - 18, mat(s, '#201808'), 3, 4);
    B.xuong(-4, y - 8, 5, y - 8 + g * 2, 1.5, 1.5, '#3a2410');
  } });
Q(52, { ten: 'Đốt Tre Sống', lop: 'vua', w: 18, h: 34, khung: [120, 110, 60, 100], mau: '#c8d858', sang: '#f4ffb0', ai: 'can', tam: 44, duoi: 50, gong: 0.55, dai: 0.35, sau: 0.8,
  ve(B, m, s) {
    const c = s.di ? Math.sin(s.buoc * 9) * 6 : 0, g = s.st === 'gong' ? s.k : 0, d = s.st === 'danh';
    for (const [x, p] of [[-7, -c], [7, c]]) B.xuong(x, -24, x + p, -2, 4.5, 4, '#8aa838').xuong(x + p, -3, x + p + 7, -2, 3, 2, '#5a6a20');
    const nghieng = d ? 7 : -g * 6;
    for (let i = 0; i < 3; i++) { const x = nghieng * i / 2, yy = -24 - i * 15; B.xuong(x, yy, x + nghieng / 3, yy - 14, 9, 9, i % 2 ? '#c8d860' : '#a8c048').xuong(x - 10, yy - 13, x + 10 + nghieng / 3, yy - 13, 2, 2, '#f0f0a0'); }
    const hx = nghieng * 1.4, hy = -74;
    B.elip(hx, hy, 11, 9, '#d8e878').da([[hx - 4, hy - 7], [hx - 20, hy - 18], [hx - 10, hy - 4]], '#78b838').da([[hx + 3, hy - 8], [hx + 16, hy - 22], [hx + 9, hy - 3]], '#98d048');
    B.diem(hx + 1, hy - 2, mat(s, '#241808'), 3, 3).diem(hx + 7, hy - 2, mat(s, '#241808'), 2, 3);
    const a = d ? -0.2 : -1.9 + g * -0.5;
    B.xuong(hx - 2, -52, hx + Math.cos(a) * 34, -52 + Math.sin(a) * 34, 4, 3, '#e0d870').xuong(hx + Math.cos(a) * 34, -52 + Math.sin(a) * 34, hx + Math.cos(a) * 46, -52 + Math.sin(a) * 46, 3, 0.6, '#fff8c0');
  } });
Q(53, { ten: 'Sẻ Mực', lop: 'bay', w: 18, h: 14, khung: [90, 70, 45, 50], mau: '#e8c890', sang: '#fff0d0', ai: 'bayBo', tocDo: 70, v: 220, gong: 0.55,
  ve(B, m, s) {
    const vo = Math.sin(s.t * 18) * 10, y = -14;
    B.da([[-4, y - 2], [-22, y - 14 + vo], [-12, y + 2]], '#a87848').xuong(-10, y + 2, -22, y + 8, 4, 1, '#8a6038');
    B.elip(0, y, 12, 10, '#d0a068').elip(3, y + 4, 8, 6, '#f8e8c8').elip(9, y - 7, 7, 7, '#c89058');
    B.da([[14, y - 9], [24, y - 6], [14, y - 3]], '#ffc040').elip(10, y - 9, 2.6, 2.6, '#fff8e0').diem(10, y - 10, mat(s, '#201008'), 2, 3);
    B.da([[-2, y - 4], [-16, y - 18 - vo], [6, y]], '#e0b878');
  } });

// ---------- quái ải 17 ----------
Q(54, { ten: 'Quả Thị Lăn', lop: 'nhe', w: 22, h: 22, khung: [80, 80, 40, 70], mau: '#ffc83a', sang: '#fff0a0', ai: 'vo', tam: 130, gong: 0.55, nhay: 230,
  ve(B, m, s) {
    const g = s.st === 'gong' ? s.k : 0, bep = 1 - g * 0.3, r = 19, y = -r * bep;
    B.elip(0, y, r * (1 + g * 0.2), r * bep, '#f0a820').elip(-4, y - 4, r * 0.7, r * 0.62 * bep, '#ffc83a').elip(-8, y - 8, 5, 4, '#fff0a0');
    for (const d of [-9, 0, 9]) B.da([[d - 5, y - r * bep + 3], [d, y - r * bep - 6], [d + 5, y - r * bep + 3]], '#5a9a38');
    B.xuong(0, y - r * bep, 4, y - r * bep - 10, 2, 1.4, '#6a4a20');
    B.diem(2, y - 2, mat(s, '#2a1404'), 4, 6).diem(12, y - 2, mat(s, '#2a1404'), 3, 6).xuong(2, y + 9, 13, y + 7, 1.6, 1.6, '#7a3408');
  } });
Q(55, { ten: 'Quạ Gian', lop: 'bay', w: 24, h: 18, khung: [110, 90, 55, 64], mau: '#8a70c8', sang: '#c8b0ff', ai: 'bayBo', tocDo: 62, v: 240, gong: 0.65,
  ve(B, m, s) {
    const vo = Math.sin(s.t * 11) * 14, y = -18;
    B.da([[-2, y - 4], [-30, y - 22 + vo], [-24, y - 6 + vo * 0.5], [-10, y + 4]], '#3c2a64');
    for (const d of [-4, 2, 8]) B.xuong(-10, y + 3, -30, y + d + 6, 3, 0.8, '#4a3478');
    B.elip(0, y, 15, 12, '#5a4490').elip(12, y - 9, 9, 8.5, '#6a50a8');
    B.da([[18, y - 13], [36, y - 7], [18, y - 4]], '#e0b840').elip(13, y - 11, 3, 3, '#ffe060').diem(13, y - 12, mat(s, '#180820'), 2, 3);
    B.da([[-4, y - 6], [-20, y - 28 - vo], [-2, y - 20 - vo * 0.5], [10, y - 2]], '#7a5cc0');
  } });
Q(56, { ten: 'Vại Mắm', lop: 'nang', w: 30, h: 34, khung: [130, 120, 65, 110], mau: '#d88a48', sang: '#ffc890', ai: 'can', tam: 46, duoi: 26, gong: 0.8, dai: 0.4, sau: 1.2,
  ve(B, m, s) {
    const c = s.di ? Math.sin(s.buoc * 6) * 4 : 0, g = s.st === 'gong' ? s.k : 0, d = s.st === 'danh';
    for (const [x, p] of [[-14, -c], [14, c]]) B.xuong(x, -16, x + p, -2, 6, 5, '#6a3a20');
    const n = d ? 8 : -g * 6;
    B.elip(n / 2, -36, 30, 27, '#a85a30').elip(n / 2 - 4, -40, 22, 20, '#c87840').elip(n / 2 - 14, -48, 6, 9, '#e8a868');
    B.xuong(n - 17, -61, n + 17, -61, 5, 5, '#8a4a28');
    const nap = -68 - g * 10;
    B.elip(n, nap, 19, 6, '#c8a060').elip(n, nap - 5, 6, 4, '#8a6a3a');
    if (do_(s)) for (const x of [-12, 0, 12]) B.elip(n + x, -63 - g * 3, 4, 3, '#a8c040');
    B.elip(n + 2, -38, 6, 6, '#fff0d0').elip(n + 17, -38, 5, 6, '#fff0d0').diem(n + 3, -40, mat(s, '#2a1004'), 3, 4).diem(n + 17, -40, mat(s, '#2a1004'), 3, 4);
    B.xuong(n + 1, -23, n + 18, -24 + g * 4, 2.5, 2.5, '#4a1c08');
  } });

// ---------- quái ải 18 ----------
Q(57, { ten: 'Thỏ Chày', lop: 'vua', w: 18, h: 30, khung: [130, 110, 60, 100], mau: '#f0f0ff', sang: '#ffffff', ai: 'can', tam: 46, duoi: 62, gong: 0.55, dai: 0.3, sau: 0.9,
  ve(B, m, s) {
    const c = s.di ? Math.sin(s.buoc * 11) * 7 : 0, g = s.st === 'gong' ? s.k : 0, d = s.st === 'danh';
    for (const [x, p] of [[-6, -c], [7, c]]) B.xuong(x, -20, x + p, -3, 5, 4, '#c8c8e0').elip(x + p + 4, -3, 7, 3.5, '#e8e8f8');
    B.elip(0, -30, 13, 16, '#e8e8f8').elip(3, -26, 8, 10, '#ffffff').elip(-12, -22, 6, 6, '#ffffff');
    B.elip(3, -52, 11, 10, '#f4f4ff');
    for (const [x, a] of [[-2, -0.35], [8, 0.1]]) { B.xuong(x, -60, x + Math.sin(a - g * 0.6) * 22, -60 - 24, 4.5, 3, '#e8e8f8').xuong(x, -63, x + Math.sin(a - g * 0.6) * 17, -78, 1.6, 1, '#ffa0b8'); }
    B.diem(5, -55, mat(s, '#c02858'), 3, 4).diem(11, -55, mat(s, '#c02858'), 2, 4).diem(13, -49, '#ff90a8', 3, 2);
    const a = d ? 0.3 : -2 - g * 0.6, x1 = 4 + Math.cos(a) * 32, y1 = -34 + Math.sin(a) * 32;
    B.xuong(4, -34, x1, y1, 3, 3, '#b08850').xuong(x1 - Math.sin(a) * 9, y1 + Math.cos(a) * 9, x1 + Math.sin(a) * 9, y1 - Math.cos(a) * 9, 7, 7, '#d8b070');
  } });
Q(58, { ten: 'Cóc Con', lop: 'nhe', w: 24, h: 17, khung: [90, 70, 45, 60], mau: '#a0e070', sang: '#d8ffb0', ai: 'vo', tam: 120, gong: 0.5, nhay: 260,
  ve(B, m, s) {
    const g = s.st === 'gong' ? s.k : 0, bay = !m.dat, bep = bay ? 1.1 : 1 - g * 0.28;
    for (const d of [-1, 1]) B.xuong(d * 10, -10, d * 22, bay ? -2 : -14 * bep, 5, 3.5, '#68a848').xuong(d * 22, bay ? -2 : -14 * bep, d * 18, -2, 3.5, 2.5, '#68a848');
    B.elip(0, -13 * bep, 18, 13 * bep, '#80c050').elip(3, -9 * bep, 12, 7 * bep, '#e8f0a8');
    for (const x of [-9, -2]) B.elip(x, -19 * bep, 2.5, 2, '#5a9038');
    for (const x of [2, 13]) B.elip(x, -25 * bep, 6, 6, '#a0e070').elip(x + 1, -26 * bep, 3.5, 3.5, '#fff8c0').diem(x + 1, -27 * bep, mat(s, '#182008'), 2, 4);
    B.xuong(4, -13 * bep, 17, -14 * bep, 1.2, 1.2, '#285018');
  } });
Q(59, { ten: 'Sao Lạnh', lop: 'xa', bay: true, w: 18, h: 18, khung: [80, 80, 40, 58], mau: '#a8e0ff', sang: '#ffffff', ai: 'banXa', xuyenTuong: true, tam: 200, gong: 0.7, nhip: 2.3, v: 115,
  ve(B, m, s) {
    const y = -18 + Math.sin(s.t * 3) * 2, to = s.st === 'gong' ? 1 + s.k * 0.35 : 1, q = s.t * (do_(s) ? 5 : 1.2);
    for (let i = 0; i < 5; i++) { const a = q + i * PI * 2 / 5, p = (r, da) => [Math.cos(a + da) * r * to, y + Math.sin(a + da) * r * to]; B.da([p(7, -0.6), p(19, 0), p(7, 0.6)], i % 2 ? '#78c0f0' : '#c0ecff'); }
    B.elip(0, y, 10 * to, 10 * to, '#d8f4ff').elip(-2, y - 2, 5, 5, '#ffffff').diem(0, y - 2, mat(s, '#103050'), 3, 4).diem(6, y - 2, mat(s, '#103050'), 2, 4);
  } });

// ---------- quái ải 19 ----------
Q(60, { ten: 'Thiên Binh', lop: 'vua', w: 20, h: 34, khung: [150, 120, 70, 108], mau: '#ffd860', sang: '#fff4b0', ai: 'can', tam: 52, duoi: 38, gong: 0.65, dai: 0.35, sau: 1, khien: true,
  ve(B, m, s) {
    const c = s.di ? Math.sin(s.buoc * 8) * 5 : 0, g = s.st === 'gong' ? s.k : 0, d = s.st === 'danh';
    for (const [x, p] of [[-7, -c], [7, c]]) B.xuong(x, -26, x + p, -3, 5, 4.5, '#3a4a90').xuong(x + p, -3, x + p + 9, -3, 4, 3, '#c89a30');
    B.xuong(0, -26, 2, -50, 12, 14, '#e8b838').xuong(-12, -28, 12, -29, 3, 3, '#c0342c');
    for (let i = 0; i < 3; i++) B.xuong(-9, -46 + i * 6, 11, -46 + i * 6, 1, 1, '#fff0a0');
    B.elip(3, -64, 10, 10, '#f0c8a0').da([[-9, -68], [3, -84], [15, -68]], '#d8a828').xuong(-9, -68, 15, -68, 2.5, 2.5, '#c0342c').elip(3, -85, 3, 4, '#ff4a3a');
    B.diem(5, -65, mat(s, '#201008'), 3, 3).diem(11, -65, mat(s, '#201008'), 2, 3);
    vuKhiDai(B, d ? 24 : 8 - g * 14, d ? -42 : -46, d ? 0.05 : -1.25 + g * 0.3, 40, '#8a4a28', (p) => B.da([p(38, -7), p(56, 0), p(38, 7)], '#e8f0ff').da([p(34, -5), p(40, 0), p(34, 5)], '#c0342c'));
    B.elip(d ? -6 : 14, -40, 11, 15, '#c0342c').elip(d ? -6 : 14, -40, 7, 10, '#ffd860').elip(d ? -6 : 14, -40, 3, 4, '#c0342c');
  } });
Q(61, { ten: 'Trống Sấm', lop: 'xa', w: 28, h: 30, khung: [110, 100, 55, 90], mau: '#ff7a5a', sang: '#ffc0a0', ai: 'banXa', dungYen: true, tam: 220, gong: 0.85, nhip: 2.6, v: 120, so: 4, toe: 0.3,
  ve(B, m, s) {
    const g = s.st === 'gong' ? s.k : 0, rung = s.st === 'danh' ? Math.sin(s.t * 60) * 2 : 0;
    for (const x of [-16, 16]) B.xuong(x, -16, x * 1.4, -2, 4, 3, '#8a5a30');
    B.elip(rung, -34, 27, 24, '#a82c24').elip(rung, -34, 20, 18, '#f0e0b0').elip(rung, -34, 7, 6, '#ffd040');
    for (let i = 0; i < 10; i++) { const a = i * PI / 5; B.elip(rung + Math.cos(a) * 23.5, -34 + Math.sin(a) * 21, 2, 2, '#ffd860'); }
    B.diem(rung - 10, -41, mat(s, '#3a1008'), 4, 5).diem(rung + 7, -41, mat(s, '#3a1008'), 4, 5).xuong(rung - 7, -24, rung + 9, -24, 1.6 + g * 3, 1.6 + g * 3, '#7a1c10');
    for (const d of [-1, 1]) { const a = -PI / 2 + d * (1.1 - g * 0.8), x = d * 25 + Math.cos(a) * 16, y = -44 + Math.sin(a) * 16; B.xuong(d * 25, -44, x, y, 2.5, 2.5, '#d8b070').elip(x, y, 5, 5, '#c0342c'); }
  } });
Q(62, { ten: 'Mây Giận', lop: 'bay', w: 30, h: 18, khung: [120, 90, 60, 60], mau: '#b8c8ff', sang: '#e8f0ff', ai: 'bayBo', tocDo: 50, v: 190, gong: 0.8,
  ve(B, m, s) {
    const y = -20 + Math.sin(s.t * 3) * 2, g = s.st === 'gong' ? s.k : 0, c = do_(s) ? '#6870a8' : '#a8b4e0';
    for (const [x, dy, r] of [[-18, 3, 11], [-6, -6, 15], [11, -3, 13], [21, 5, 9], [2, 5, 15]]) B.elip(x, y + dy, r * (1 + g * 0.15), r * 0.82, c);
    B.elip(-8, y - 10, 8, 6, '#e8f0ff').diem(2, y - 3, mat(s, '#181c40'), 4, 5).diem(13, y - 3, mat(s, '#181c40'), 4, 5).xuong(0, y - 9, 8, y - 6, 1.5, 1.5, '#282c50').xuong(19, y - 9, 12, y - 6, 1.5, 1.5, '#282c50');
    if (do_(s)) B.da([[-4, y + 12], [6, y + 12], [0, y + 20], [8, y + 20], [-6, y + 34], [-1, y + 23], [-9, y + 23]], '#ffe840');
  } });

// ---------- quái ải 20 ----------
Q(63, { ten: 'Tôm Binh', lop: 'vua', w: 22, h: 30, khung: [150, 110, 70, 100], mau: '#ff8a6a', sang: '#ffc8b0', ai: 'can', tam: 58, duoi: 48, gong: 0.6, dai: 0.3, sau: 0.9,
  ve(B, m, s) {
    const c = s.di ? Math.sin(s.buoc * 12) * 5 : 0, g = s.st === 'gong' ? s.k : 0, d = s.st === 'danh';
    for (const [x, p] of [[-8, -c], [1, c], [9, -c]]) B.xuong(x, -22, x + p + 3, -2, 2.6, 1.6, '#c84830');
    for (let i = 4; i >= 0; i--) B.elip(-8 - i * 5 + (4 - i), -24 + i * i * 0.9 - (4 - i) * 4, 10 - i, 11 - i, i % 2 ? '#e86848' : '#ff8a6a');
    B.da([[-34, -10], [-48, -2], [-30, -2]], '#ffb090');
    B.elip(5, -46, 12, 14, '#ff8a6a').elip(8, -42, 7, 9, '#ffd0b8');
    B.da([[10, -58], [30, -64], [14, -52]], '#e86848').xuong(12, -57, -16, -76 - c, 0.8, 0.5, '#ffb090').xuong(14, -57, 34, -78 + c, 0.8, 0.5, '#ffb090');
    B.elip(12, -51, 4, 4, '#fff8e0').diem(12, -53, mat(s, '#200808'), 3, 4);
    vuKhiDai(B, d ? 22 : 2 - g * 16, -36, d ? 0 : -0.5 - g * 0.2, 42, '#2a8a88', (p) => { B.da([p(40, -2.5), p(58, 0), p(40, 2.5)], '#c8fff0'); for (const k of [-7, 7]) B.xuong(...p(36, 0), ...p(52, k), 1.6, 1, '#c8fff0'); });
  } });
Q(64, { ten: 'Cua Tướng', lop: 'nang', w: 36, h: 26, khung: [150, 100, 75, 90], mau: '#f05838', sang: '#ffb090', ai: 'can', tam: 50, duoi: 30, gong: 0.75, dai: 0.4, sau: 1.1,
  ve(B, m, s) {
    const c = s.di ? Math.sin(s.buoc * 10) * 4 : 0, g = s.st === 'gong' ? s.k : 0, d = s.st === 'danh';
    for (const t of [-1, 1]) for (let i = 0; i < 3; i++) { const x = t * (16 + i * 7); B.xuong(t * 14, -20, x + t * 8, -18 + c * (i % 2 ? 1 : -1), 3, 2.5, '#b83820').xuong(x + t * 8, -18 + c * (i % 2 ? 1 : -1), x + t * 11, -2, 2.5, 1, '#b83820'); }
    B.elip(0, -26, 32, 19, '#d84830').elip(-3, -31, 25, 13, '#f06848').elip(-12, -36, 7, 4, '#ffa080');
    B.da([[-12, -42], [-6, -56], [0, -44], [6, -58], [12, -42]], '#ffd040');
    for (const x of [-2, 14]) B.xuong(x, -38, x + 2, -48, 2.4, 2, '#f06848').elip(x + 2, -50, 4.5, 4.5, '#fff8e0').diem(x + 2, -52, mat(s, '#200404'), 3, 4);
    const kep_ = (x, y, to, mo) => B.elip(x, y, 14 * to, 11 * to, '#f05838').da([[x + 6 * to, y - 8 * to], [x + 26 * to, y - (7 + mo) * to], [x + 10 * to, y - 1]], '#ff8a60').da([[x + 6 * to, y + 7 * to], [x + 25 * to, y + mo * to], [x + 10 * to, y]], '#ff8a60');
    B.xuong(-22, -26, -36, -40, 5, 4, '#c84028'); kep_(-40, -46, 0.75, 4);
    const x = d ? 48 : 34 - g * 12, y = d ? -20 : -34 - g * 18;
    B.xuong(22, -26, x, y, 6, 5, '#c84028'); kep_(x, y, 1.15, d ? 1 : 5 + g * 6);
  } });
Q(65, { ten: 'Sứa Đèn', lop: 'xa', bay: true, w: 22, h: 24, khung: [90, 100, 45, 66], mau: '#c8a0ff', sang: '#f0e0ff', ai: 'banXa', tam: 190, gong: 0.75, nhip: 2.4, v: 100, so: 2, toe: 0.4,
  ve(B, m, s) {
    const nhip = Math.sin(s.t * 4), g = s.st === 'gong' ? s.k : 0, y = -28 + nhip * 2;
    for (let i = -2; i <= 2; i++) { let px = i * 7, py = y + 6; for (let k = 1; k <= 4; k++) { const x = i * 7 + Math.sin(s.t * 5 + k + i) * 4, yy = y + 6 + k * 7; B.xuong(px, py, x, yy, 2.4 - k * 0.4, 2 - k * 0.35, i % 2 ? '#a878e8' : '#80e8e0'); px = x; py = yy; } }
    const w = 20 + nhip * 2 + g * 4;
    B.da([[-w, y + 8], [-w * 0.85, y - 9], [0, y - 20 - g * 4], [w * 0.85, y - 9], [w, y + 8]], '#b890f8').elip(0, y - 6, w * 0.6, 9, '#d8c0ff').elip(0, y - 9, 6 + g * 4, 5 + g * 3, '#fff8a0');
    B.diem(-3, y - 1, mat(s, '#280c50'), 3, 4).diem(9, y - 1, mat(s, '#280c50'), 3, 4);
  } });

// ---------- trùm ải 16: Phú Ông Đốt Tre ----------
T('phuOng', { ten: 'Phú Ông Đốt Tre', w: 52, h: 92, khung: [260, 230, 130, 215], mau: '#c8e050', sang: '#f4ffb0',
  ai(m, dt, c) { if (c.xa > 90) m.x = trongA(m, m.x + m.dir * 30 * dt, 30); },
  don: [
    chuoiCot('mang', { n: 7, cao: 50, hieu: hieuMau('#b8e060', 'manh') }),
    { ten: 'quat', gd: 1, bao: 0.7, dai: 0.35, nghi: 1.1, khoiDong(m) { IK.bao({ x: m.dir > 0 ? m.x : m.x - 110, y: m.A.san - 46, w: 110, h: 46, t: 0.7 }); }, danh() { IK.Am.phat('vungNang'); IK.rungMan(4); }, buoc(m) { TC.cham(m, m.x + m.dir * 56, m.A.san, 108, 46, m.dmgNang); } },
    muaRoi('dot', 4, '#a8c048'),
    { ten: 'phi', gd: 1, bao: 0.7, dai: 0.4, nghi: 1.1, danh(m) { IK.Am.phat('cungBan'); banQuat(m, { n: m.gd === 2 ? 7 : 4, toe: 0.16, v: 170, kieu: 'ten', mau: '#e0f070', y: m.y - 60 }); } },
    goiBay('goi', 51, { gd: 2 }),
  ],
  khiGD2(m) { IK.chu(m.x, m.y - 120, 'Khắc nhập!', '#e0ff70', 14); },
  ve(B, m, s) {
    const gd2 = m.gd === 2;
    khongLo(B, m, s, { da: '#e8c098', ao: gd2 ? '#4a6a20' : '#7a3a78', quan: '#e8dcc0', that: '#ffd860',
      sau: (B, x, y) => { if (gd2) for (const d of [-26, -16, 18, 28]) for (let i = 0; i < 4; i++) B.xuong(x + d + i * d / 14, y + 20 - i * 17, x + d + (i + 1) * d / 14, y + 6 - i * 17, 4, 4, i % 2 ? '#c8d860' : '#98b038'); },
      than: (B, x, y) => { for (let i = 0; i < 4; i++) B.elip(x + 2, y + 6 + i * 8, 2.4, 2.4, '#ffd860'); },
      dau: (B, x, y, s) => { B.elip(x, y, 14, 14, '#e8c098').xuong(x - 14, y - 10, x + 14, y - 10, 5, 5, '#2a1c30').elip(x, y - 15, 9, 6, '#2a1c30').elip(x + 13, y - 12, 3, 3, '#ffd860');
        B.diem(x + 2, y - 3, mat(s, '#201008'), 4, 4).diem(x + 10, y - 3, mat(s, '#201008'), 3, 4).xuong(x + 2, y + 5, x + 14, y + 4, 2.4, 1, '#3a2418').xuong(x + 4, y + 8, x + 6, y + 18, 1.4, 0.5, '#3a2418').xuong(x + 12, y + 7, x + 14, y + 16, 1.4, 0.5, '#3a2418'); },
      cam: (B, x, y, g) => vuKhiDai(B, x, y, g, 50, '#a8c048', (p) => { for (let i = 0; i < 4; i++) B.xuong(...p(i * 13 - 6, -4), ...p(i * 13 - 6, 4), 1.6, 1.6, '#f4f8a0'); B.da([p(50, -4), p(66, 0), p(50, 4)], '#f0f8c0'); }) });
  } });

// ---------- trùm ải 17: Mụ Dì Ghẻ ----------
T('diGhe', { ten: 'Mụ Dì Ghẻ', w: 46, h: 84, khung: [260, 220, 130, 205], mau: '#e86a9a', sang: '#ffb0d0',
  ai(m, dt, c) { if (c.xa < 110) m.x = trongA(m, m.x - m.dir * 34 * dt, 30); else if (c.xa > 190) m.x = trongA(m, m.x + m.dir * 34 * dt, 30); },
  don: [
    { ten: 'nem', gd: 1, bao: 0.7, dai: 0.6, nghi: 1.1, danh(m) { IK.Am.phat('thoi'); for (let i = 0; i < (m.gd === 2 ? 4 : 2); i++) IK.QC.nem(m, { bay: 0.8 + i * 0.14, mau: '#e8b040', sat: m.dmg * 0.8, r: 6 }); } },
    { ten: 'quet', gd: 1, bao: 0.65, dai: 0.3, nghi: 1.1, khoiDong(m) { IK.bao({ x: m.dir > 0 ? m.x : m.x - 96, y: m.A.san - 36, w: 96, h: 36, t: 0.65 }); }, danh() { IK.Am.phat('vung'); }, buoc(m) { TC.cham(m, m.x + m.dir * 50, m.A.san, 94, 36, m.dmgNang); } },
    chuoiCot('mam', { n: 6, cao: 44, hieu: hieuMau('#a8c040', 'giot') }),
    { ten: 'the', gd: 1, bao: 0.75, dai: 0.4, nghi: 1.2, danh(m) { IK.Am.phat('gam'); vongDan(m, m.gd === 2 ? 14 : 9, 105, '#ff7ab0'); } },
    goiBay('goiQua', 55, { gd: 2 }),
  ],
  khiGD2(m) { IK.chu(m.x, m.y - 112, 'Con Cám đâu!', '#ff8ac0', 14); },
  ve(B, m, s) {
    const g = s.st === 'gong' ? em(s.k * 1.4) : 0, d = s.st === 'danh', t = s.t, gd2 = m.gd === 2;
    const n = d ? 9 : -g * 7, ao = gd2 ? '#5a1838' : '#8a2a58';
    B.da([[-30, -2], [-16, -54], [18, -54], [32, -2]], gd2 ? '#2a1024' : '#3a1c3c').da([[-22, -2], [-10, -40], [6, -2]], '#4a2850');
    B.xuong(0, -46, n, -84, 17, 16, ao).xuong(-16, -50, 17, -52, 4, 4, '#e8b040').xuong(n - 4, -82, n + 6, -56, 3, 3, '#ffd880');
    const hx = n + 5, hy = -108;
    B.elip(hx - 7, hy - 6, 17, 16, '#1c1424').elip(hx - 18, hy - 16, 9, 9, '#1c1424').xuong(hx - 26, hy - 24, hx - 8, hy - 12, 1.4, 1.4, '#ffd860').elip(hx + 2, hy + 2, 13, 14, gd2 ? '#c8d0b0' : '#f0c8a8');
    B.xuong(hx - 1, hy - 6, hx + 8, hy - 3, 1.8, 1, '#2a1020').xuong(hx + 16, hy - 8, hx + 10, hy - 3, 1.8, 1, '#2a1020').diem(hx + 2, hy - 2, mat(s, '#3a0c20'), 4, 3).diem(hx + 10, hy - 2, mat(s, '#3a0c20'), 3, 3);
    B.xuong(hx + 3, hy + 9, hx + 12, hy + 8 + g * 3, 2 + g * 2, 2 + g * 2, '#c02040');
    const a = s.st === 'gong' ? -1.2 - g * 1.2 : d ? 0.35 : 0.5 + Math.sin(t * 2) * 0.1, ex = n + Math.cos(a) * 34, ey = -74 + Math.sin(a) * 34;
    B.xuong(n - 2, -74, ex, ey, 9, 6, ao).elip(ex, ey, 5, 5, '#f0c8a8');
    vuKhiDai(B, ex, ey, a - 0.3, 34, '#8a5a30', (p) => B.da([p(30, -4), p(56, -16), p(60, 0), p(56, 16), p(30, 4)], '#d8b060'));
  } });

// ---------- trùm ải 18: Thiềm Thừ Nuốt Trăng ----------
T('thiemThu', { ten: 'Thiềm Thừ Nuốt Trăng', w: 80, h: 62, khung: [280, 200, 140, 180], mau: '#90e0a0', sang: '#d8ffd0',
  don: [
    dapNhay('nhay', { nghi: 1.1 }),
    { ten: 'luoi', gd: 1, bao: 0.75, dai: 0.4, nghi: 1.2, khoiDong(m) { IK.bao({ x: m.dir > 0 ? m.x : m.x - 170, y: m.A.san - 34, w: 170, h: 24, t: 0.75 }); }, danh() { IK.Am.phat('vungNang'); }, buoc(m) { TC.cham(m, m.x + m.dir * 86, m.A.san - 8, 168, 26, m.dmgNang); },
    },
    { ten: 'phun', gd: 1, bao: 0.7, dai: 0.5, nghi: 1.1, danh(m) { IK.Am.phat('thoi'); banQuat(m, { n: m.gd === 2 ? 7 : 5, toe: 0.2, v: 130, mau: '#b8ff70', r: 5.5, y: m.y - 40 }); } },
    muaRoi('trang', 5, '#f0f0c0', { gd: 2 }),
    goiBay('goiCoc', 58, { toiDa: 2 }),
  ],
  khiGD2(m) { IK.chu(m.x, m.y - 100, 'Nuốt trăng!', '#e8ffb0', 14); },
  ve(B, m, s) {
    const g = s.st === 'gong' ? s.k : 0, d = s.st === 'danh', gd2 = m.gd === 2, tho = Math.sin(s.t * 3) * 2 + g * 8, bay = m.y < m.A.san - 6;
    const da = gd2 ? '#4a9870' : '#5a8a48', sang = gd2 ? '#70c090' : '#80b058';
    for (const x of [-1, 1]) B.xuong(x * 34, -34, x * 62, bay ? -6 : -44 + g * 10, 15, 10, da).xuong(x * 62, bay ? -6 : -44 + g * 10, x * 52, -4, 10, 7, da).elip(x * 58, -4, 14, 5, sang);
    B.elip(0, -44 - tho / 2, 54, 40 + tho, da).elip(-6, -54 - tho, 40, 24, sang);
    B.elip(8, -28, 36 + tho, 22 + tho / 2, gd2 ? '#f8f8c8' : '#d8e0a0');
    if (gd2) B.elip(8, -28, 18, 14, '#fffce0').elip(3, -32, 4, 4, '#e8dca0');
    for (const [x, y, r] of [[-34, -54, 5], [-18, -76, 4], [-44, -38, 4], [6, -82, 3.5]]) B.elip(x, y - tho / 2, r, r, '#3a6030');
    for (const x of [8, 38]) B.elip(x, -82 - tho, 13, 13, sang).elip(x + 3, -84 - tho, 8, 8, '#fff4b0').diem(x + 4, -90 - tho, mat(s, '#182008'), 3, 12);
    if (d && m.don?.ten === 'luoi') B.xuong(32, -42, 130, -22, 7, 5, '#e85870').elip(132, -22, 10, 8, '#ff7a90');
    else if (do_(s)) B.elip(30, -48, 22, 9 + g * 7, '#3a1018').xuong(14, -44, 42, -42, 4, 3, '#e85870');
    else B.xuong(4, -52, 52, -54, 2.5, 2.5, '#284820');
  } });

// ---------- trùm ải 19: Thiên Lôi ----------
T('thienLoi', { ten: 'Thiên Lôi', w: 54, h: 92, khung: [280, 240, 140, 220], mau: '#ffe040', sang: '#fff8b0',
  ai(m, dt, c) { if (c.xa > 100) m.x = trongA(m, m.x + m.dir * 34 * dt, 30); },
  don: [
    { ten: 'set', gd: 1, bao: 0.7, dai: 0.6, nghi: 1.2, khoiDong(m, c) { for (let i = 0; i < (m.gd === 2 ? 5 : 3); i++) TC.cot(m, trongA(m, c.P.x + (i - (m.gd === 2 ? 2 : 1)) * 56, 16), 26, 150, 0.75 + i * 0.1, m.dmg, (x, y) => { IK.setNoi(x, y - 170, x, y, '#ffe95a'); IK.hat('sao', x, y - 6, '#fff8a0', 14, 120, 0.5); IK.Am.phat('trong'); }); } },
    dapNhay('bua', { nghi: 1.2 }),
    lao('loi', { v: 320, cao: 46 }),
    { ten: 'trong', gd: 2, bao: 0.8, dai: 0.4, nghi: 1.3, danh(m) { IK.Am.phat('trong'); IK.rungMan(7); vongDan(m, 14, 120, '#ffe95a'); TC.song(m, m.x, 170); TC.song(m, m.x, -170); } },
    goiBay('goiLinh', 60, { gd: 2, toiDa: 1 }),
  ],
  khiGD2(m) { IK.chu(m.x, m.y - 122, 'Sấm rền!', '#fff070', 14); },
  ve(B, m, s) {
    const gd2 = m.gd === 2;
    khongLo(B, m, s, { da: gd2 ? '#7a90d8' : '#5a70b8', ao: '#c84028', quan: '#e8b838', that: '#ffe860',
      sau: (B, x, y) => { for (let i = 0; i < 7; i++) { const a = PI + i * PI / 6 + Math.sin(s.t * 2) * 0.05, px = x + Math.cos(a) * 42, py = y + Math.sin(a) * 42; B.elip(px, py, 9, 9, '#a82c24').elip(px, py, 6, 6, gd2 ? '#fff080' : '#f0e0b0'); } },
      than: (B, x, y) => { B.da([[x - 3, y + 2], [x + 8, y + 2], [x + 1, y + 13], [x + 9, y + 13], [x - 6, y + 30], [x - 1, y + 17], [x - 8, y + 17]], '#ffe840'); },
      dau: (B, x, y, s) => { B.elip(x, y, 15, 15, gd2 ? '#7a90d8' : '#5a70b8'); for (const d of [-1, 1]) B.da([[x + d * 6, y - 11], [x + d * 20, y - 27], [x + d * 14, y - 7]], '#f0e8c0');
        B.da([[x - 14, y - 6], [x - 4, y - 24], [x + 6, y - 15], [x + 14, y - 8], [x, y - 10]], '#ff6a28').diem(x + 2, y - 4, mat(s, '#fff8a0'), 5, 5).diem(x + 11, y - 4, mat(s, '#fff8a0'), 4, 5).da([[x + 1, y + 6], [x + 20, y + 4], [x + 12, y + 14]], '#e8b030'); },
      cam: (B, x, y, g) => vuKhiDai(B, x, y, g, 38, '#8a5a30', (p) => B.da([p(30, -17), p(52, -14), p(52, 14), p(30, 17)], '#c8d0e8').da([p(36, -17), p(42, -17), p(42, 17), p(36, 17)], '#ffd860')) });
  } });

// ---------- trùm ải 20: Giao Long ----------
T('giaoLong', { ten: 'Giao Long', w: 70, h: 66, khung: [320, 220, 160, 190], mau: '#50e0c8', sang: '#c8fff0', bay: true,
  ai(m, dt, c) { bayLuon(m, dt, c, 40); },
  don: [
    { ...lao('luot', { v: 350, cao: 48 }), khoiDong(m) { IK.bao({ x: m.A.x0, y: m.A.san - 48, w: m.A.x1 - m.A.x0, h: 48, t: 0.8 }); }, buoc(m, dt) { haCanh(m, dt); m.x = trongA(m, m.x + m.dir * 350 * dt, m.w / 2); TC.cham(m, m.x + m.dir * 14, m.A.san, m.w + 14, 46, m.dmgNang); IK.bui(m.x - m.dir * 40, m.A.san, 2); } },
    { ten: 'nuoc', gd: 1, bao: 0.75, dai: 0.5, nghi: 1.1, danh(m) { IK.Am.phat('nuoc'); banQuat(m, { n: m.gd === 2 ? 9 : 5, toe: 0.15, v: 155, mau: '#70d8ff', r: 5, y: m.y - 46 }); } },
    chuoiCot('xoay', { n: 7, cao: 62, hieu: hieuMau('#60e8e0', 'giot') }),
    { ten: 'song', gd: 1, bao: 0.8, dai: 0.4, nghi: 1.3, danh(m) { IK.Am.phat('nuoc'); IK.rungMan(6); TC.song(m, m.x, 150); TC.song(m, m.x, -150); } },
    { ten: 'ngoc', gd: 2, bao: 0.9, dai: 0.5, nghi: 1.4, danh(m) { IK.Am.phat('gam'); vongDan(m, 16, 95, '#fff4a0'); vongDan(m, 8, 150, '#c8fff0', 0.2); } },
  ],
  khiGD2(m) { IK.chu(m.x, m.y - 100, 'Ngọc rực sáng!', '#a0fff0', 14); },
  ve(B, m, s) {
    const g = s.st === 'gong' ? s.k : 0, gd2 = m.gd === 2, t = s.t, c1 = gd2 ? '#30a8a0' : '#2c7878', c2 = gd2 ? '#60e8d0' : '#48b0a0';
    const tam = (i) => [-96 + i * 11, -36 + Math.sin(t * 4 - i * 0.55) * (13 - i * 0.6) - (i > 9 ? (i - 9) * 9 : 0)];
    for (let i = 0; i < 12; i++) { const [x, y] = tam(i), [x2, y2] = tam(i + 1), r = 6 + Math.min(i, 9) * 1.3; B.xuong(x, y, x2, y2, r, r + 1, i % 2 ? c1 : c2); B.da([[x - 3, y - r], [x + 2, y - r - 11], [x + 7, y - r]], '#ff9a50'); B.xuong(x, y + r * 0.6, x2, y2 + r * 0.6, 3, 3, '#e8f8c8'); }
    B.da([[-94, -36], [-122, -56], [-108, -34], [-124, -14]], '#ff9a50');
    for (const x of [-40, 8]) B.xuong(x, -26, x + 10, -8, 6, 4, c1).xuong(x + 10, -8, x + 20, -10, 3, 1, '#f0f8d0');
    const [hx0, hy0] = tam(12), hx = hx0 + (s.st === 'danh' ? 8 : -g * 8), hy = hy0 - 6;
    B.elip(hx, hy, 20, 17, c2).da([[hx + 6, hy - 12], [hx + 42, hy - 4], [hx + 40, hy + 3], [hx + 8, hy + 2]], c2);
    const ha = do_(s) ? 10 + g * 7 : 3;
    B.da([[hx + 6, hy + 4], [hx + 40, hy + 4 + ha], [hx + 34, hy + 10 + ha], [hx + 2, hy + 14]], c1);
    for (const d of [16, 24, 32]) B.da([[hx + d, hy + 2], [hx + d + 3, hy + 8], [hx + d + 6, hy + 2]], '#ffffff');
    for (const d of [-6, 4]) B.xuong(hx + d, hy - 12, hx + d - 16, hy - 34, 3.5, 2, '#f0e8b0').xuong(hx + d - 9, hy - 24, hx + d - 4, hy - 36, 2, 1, '#f0e8b0');
    B.elip(hx + 8, hy - 7, 5.5, 5, '#fff4a0').diem(hx + 9, hy - 9, mat(s, '#082820'), 3, 6);
    B.xuong(hx + 38, hy - 5, hx + 46 + Math.sin(t * 5) * 6, hy + 16, 1.4, 0.6, '#ffd860').xuong(hx + 4, hy + 12, hx - 8, hy + 30, 3, 0.8, '#ff9a50');
    B.elip(hx + 50, hy + 8 + Math.sin(t * 3) * 3, gd2 ? 9 : 6, gd2 ? 9 : 6, '#fff8d0').elip(hx + 48, hy + 6 + Math.sin(t * 3) * 3, 3, 3, '#ffffff');
  } });

// ---------- tiếng gầm trùm ----------
IK.themGam({ phuOng: [120, 0.9, 'square', 0.6, 900], diGhe: [520, 0.8, 'sawtooth', 1.5, 2000], thiemThu: [58, 1.2, 'square', 1.6, 260], thienLoi: [90, 1.1, 'sawtooth', 0.4, 2800], giaoLong: [75, 1.4, 'sine', 1.9, 800] });

// ---------- cảnh chết: mỗi con một kiểu ----------
const CQ = IK.CHET_Q, CT = IK.CHET_R;
const vun = (c, cot, hang, o) => c.luoi(cot, hang, (i, j, n, u, v) => o(c.k(0.1, 1), u, v, c.r(n), n));
CQ[51] = (c) => vun(c, 1, 5, (k, u, v, r) => ({ y: -(1 - v) * 40 * k, x: (r - 0.5) * 50 * k, r: (r - 0.5) * 4 * k, a: c.mo() }));
CQ[52] = (c) => vun(c, 1, 4, (k, u, v, r, n) => ({ y: (1 - v) * c.H * em(k) - 14 * Math.sin(PI * k), x: (n % 2 ? 1 : -1) * 22 * k, r: (n % 2 ? 1.6 : -1.6) * k, a: c.mo() }));
CQ[53] = (c) => { c.ep(1 - c.k(0, 0.4), 1 - c.k(0, 0.4), { a: 1 }); c.ban(18, ['#e8c890', '#8a6038'], 0.1, 0, c.cy, { v: 50, nang: 40, den: 1 }); };
CQ[54] = (c) => { c.nga(c.p * 9, { x: 40 * c.k(0, 1), a: c.mo() }); c.ban(14, ['#ffc83a', '#5a9a38'], 0.3, 0, c.cy, { v: 70, nang: 160 }); };
CQ[55] = (c) => { c.ve({ y: c.san * c.k(0.1, 0.6), r: 7 * c.k(0, 0.6), a: c.mo() }); c.ban(22, ['#3c2a64', '#7a5cc0'], 0.05, 0, c.cy, { v: 55, nang: 25, den: 1 }); };
CQ[56] = (c) => { vun(c, 4, 4, (k, u, v, r) => ({ x: (u - 0.5) * 70 * k, y: (v - 0.6) * 60 * k + 70 * k * k, r: (r - 0.5) * 6 * k, a: c.mo() })); c.tron('#8aa030', 0, c.san - 1, c.W * c.k(0.2, 0.6), c.mo(0.8), 3); };
CQ[57] = (c) => { c.ve({ y: -110 * c.k(0.2, 1) ** 2, sx: 1 - c.k(0.5, 1) * 0.7, mau: '#ffffff', pha: c.k(0, 0.4), a: c.mo() }); c.vong('#e8e8ff', 0, c.san - 1, c.W * c.k(0.1, 0.5), 4, 2, c.mo(0.3)); };
CQ[58] = (c) => { const k = c.k(0, 0.3); c.ep(1 + k * 0.6, 1 - k * 0.8, { a: c.mo(0.6) }); c.ban(20, ['#a0e070', '#e8f0a8'], 0.25, 0, c.san - 6, { v: 75, nang: 180 }); };
CQ[59] = (c) => { c.ve({ r: c.p * 14, sx: c.mo(0.1), sy: c.mo(0.1) }); c.ban(24, ['#ffffff', '#a8e0ff'], 0.35, 0, c.cy, { v: 90, nang: 0 }); };
CQ[60] = (c) => { c.nga(-em(c.k(0, 0.5)) * 1.5, { a: c.mo(), mau: '#ffd860', pha: c.k(0.4, 0.8) }); c.ban(16, ['#ffd860', '#fff4b0'], 0.5, -c.H * 0.5, c.san - 4, { v: 40, nang: -60, den: 1 }); };
CQ[61] = (c) => { c.ep(1 + Math.sin(c.k(0, 0.3) * PI) * 0.4, 1 - c.k(0.3, 0.5) * 0.9, { a: c.mo(0.6) }); for (let i = 0; i < 3; i++) { const k = c.k(i * 0.15, i * 0.15 + 0.5); if (k > 0 && k < 1) c.vong('#ffc0a0', 0, c.cy, k * 40, k * 34, 2, 1 - k); } };
CQ[62] = (c) => { vun(c, 3, 2, (k, u, v) => ({ x: (u - 0.5) * 60 * k, y: (v - 0.5) * 14 * k, sx: 1 - k * 0.5, sy: 1 - k * 0.5, a: c.mo(0.4) })); for (let i = 0; i < 16; i++) { const k = c.k(0.3, 1), x = c.L + c.W * c.r(i), y = c.cy + k * (c.san - c.cy) * (0.6 + c.r(i + 20)); if (k > 0 && y < c.san) c.net('#90c8ff', 1.2, [[x, y], [x, y + 5]], 1); } };
CQ[63] = (c) => { c.nga(-c.k(0, 0.35) * 1.2, { y: -30 * Math.sin(PI * c.k(0, 0.6)), mau: '#ff3a20', pha: c.k(0.1, 0.5), a: c.mo(0.65) }); c.ban(10, ['#ffb090', '#c8fff0'], 0.4, 0, c.cy, { v: 50, nang: 90 }); };
CQ[64] = (c) => { const k = c.k(0.2, 1); vun(c, 3, 1, (q, u) => ({ x: (u - 0.5) * 80 * k, y: -20 * Math.sin(PI * k) + (u === 0.5 ? 14 * k : 0), r: (u - 0.5) * 3 * k, a: c.mo(0.7) })); c.ban(18, ['#f05838', '#ffd040'], 0.2, 0, c.cy, { v: 70, nang: 150 }); };
CQ[65] = (c) => { c.ve({ y: -40 * c.k(0, 1), sx: 1 + c.k(0, 0.4) * 0.3, mau: '#fff8a0', pha: c.k(0, 0.3), a: c.mo(0.3) }); for (let i = 0; i < 12; i++) { const k = c.k(0.15 + c.r(i) * 0.3, 1); if (k > 0) c.vong('#e0d0ff', c.L + c.W * c.r(i + 9), c.cy - k * 40, 1 + 3 * c.r(i + 3), 1 + 3 * c.r(i + 3), 1, 1 - k); } };
const no = (c, mau, t) => { for (let i = 0; i < 3; i++) { const k = c.k(t + i * 0.1, t + i * 0.1 + 0.4); if (k > 0 && k < 1) c.vong(mau, 0, c.cy, k * c.W * 1.6, k * c.H, 3 * (1 - k), 1 - k); } };
CT.phuOng = (c) => { c.ve({ x: Math.sin(c.p * 120) * 3 * c.mo(0.3), a: 1 - c.k(0.25, 0.35) }); if (c.p > 0.3) vun(c, 2, 6, (q, u, v, r, n) => { const k = c.k(0.3 + (n % 6) * 0.03, 0.85); return { x: (u - 0.5) * 120 * em(k) * (0.4 + r), y: (1 - v) * c.H * k - 34 * Math.sin(PI * k), r: (r - 0.5) * 7 * k, a: c.mo(0.85) }; }); c.ban(30, ['#c8e050', '#ffd860'], 0.3, 0, c.cy, { v: 90, nang: 140, den: 1 }); };
CT.diGhe = (c) => { const k = c.k(0.25, 0.7); c.ep(1 + k * 0.5, 1 - k * 0.95, { mau: '#7a2858', pha: k, a: c.mo(0.8) }); c.tron('#a8c040', 0, c.san - 1, c.W * 0.8 * k, c.mo(0.85), 5); c.ban(26, ['#ff8ac0', '#e8b040'], 0.4, 0, c.san - 10, { v: 70, nang: -40, den: 1 }); no(c, '#ff8ac0', 0.45); };
CT.thiemThu = (c) => { const phong = c.k(0, 0.4); c.ep(1 + phong * 0.3, 1 + phong * 0.2, { a: 1 - c.k(0.4, 0.45), mau: '#fffce0', pha: phong }); no(c, '#fffce0', 0.4); const len = em(c.k(0.45, 0.9)); c.tron('#fff4c0', 0, c.cy - 120 * len, 14 * c.k(0.4, 0.55), c.mo(0.92)); c.tron('#fffce8', -3, c.cy - 120 * len - 3, 8 * c.k(0.4, 0.55), c.mo(0.92)); c.ban(34, ['#90e0a0', '#fff4b0'], 0.42, 0, c.cy, { v: 100, nang: 90, den: 1 }); };
CT.thienLoi = (c) => { c.ve({ a: 1 - c.k(0.55, 0.65), mau: '#fff8a0', pha: Math.sin(c.p * 60) > 0 ? 0.9 : 0.1 }); for (let i = 0; i < 5; i++) { const t = 0.12 + i * 0.1; if (c.p > t && c.p < t + 0.09) { const x = (c.r(i) - 0.5) * c.W; c.net('#ffe840', 4, [[x, c.T - 120], [x + 12, c.cy - 50], [x - 8, c.cy - 20], [x, c.san]]); c.net('#ffffff', 1.4, [[x, c.T - 120], [x + 12, c.cy - 50], [x - 8, c.cy - 20], [x, c.san]]); } } no(c, '#ffe840', 0.55); c.ban(36, ['#ffe840', '#ffffff'], 0.58, 0, c.cy, { v: 120, nang: 60, den: 1 }); };
CT.giaoLong = (c) => { vun(c, 8, 1, (q, u) => { const k = c.k(0.15 + (1 - u) * 0.4, 0.75 + (1 - u) * 0.25); return { y: (c.san - c.cy) * k * k + Math.sin(u * 9 + c.p * 20) * 6 * (1 - k), r: (u - 0.5) * k, sy: 1 - k * 0.6, a: 1 - k * k }; }); c.ban(30, ['#70d8ff', '#c8fff0'], 0.35, 0, c.san - 6, { v: 90, nang: 160, den: 1 }); c.tron('#fff8d0', c.L + c.W * 0.9, c.T - 40 * c.k(0.4, 0.9), 8, c.k(0.3, 0.45) * c.mo(0.92)); no(c, '#a0fff0', 0.6); };

// ---------- cảnh ra mắt và đổi giai đoạn ----------
const RA = IK.RA_TRUM, GD = IK.GD_TRUM;
RA.phuOng = (c) => { for (let i = 0; i < 6; i++) { const k = c.k(i * 0.08, i * 0.08 + 0.25); c.o(i % 2 ? '#c8d860' : '#98b038', -8, c.san - (i + 1) * 13 - 90 * (1 - em(k)), 16, 12, k * (1 - c.k(0.62, 0.72))); } c.ve({ a: c.k(0.62, 0.78), mau: '#c8e050', pha: 1 - c.k(0.72, 0.95) }); c.ban(24, ['#c8e050', '#78b838'], 0.62, 0, c.cy, { v: 80, nang: 100, den: 1 }); };
RA.diGhe = (c) => { c.tron('#2a0c20', 0, c.san - 1, c.W * c.k(0, 0.3), 1 - c.k(0.75, 0.95), 5); c.ep(0.4 + 0.6 * em(c.k(0.3, 0.75)), em(c.k(0.2, 0.7)) * (1 + 0.12 * Math.sin(c.k(0.7, 0.9) * PI)), { a: c.k(0.2, 0.3) }); c.ban(22, ['#ff8ac0', '#a8c040'], 0.25, 0, c.san - 4, { v: 50, nang: -50, den: 1 }); };
RA.thiemThu = (c) => { c.tron('#fff4c0', 0, c.cy - 70 + 70 * c.k(0.35, 0.55), 26, c.k(0, 0.15) * (1 - c.k(0.55, 0.65))); const k = c.k(0.3, 0.55); c.ve({ y: -200 * (1 - k * k), a: c.k(0.28, 0.34) }); const s = c.k(0.55, 0.9); if (s > 0 && s < 1) c.vong('#d8ffd0', 0, c.san - 2, 20 + 130 * s, 5 + 14 * s, 3 * (1 - s), 1 - s); c.bui(0.55, 0, c.W * 1.6); };
RA.thienLoi = (c) => { c.o('#05030c', -90, c.T - 60, 180, c.san - c.T + 60, 0.55 * (1 - c.k(0.45, 0.6))); if (c.p > 0.4 && c.p < 0.55) { c.net('#ffe840', 6, [[10, c.T - 160], [-14, c.cy - 40], [8, c.cy - 10], [0, c.san]]); c.net('#ffffff', 2, [[10, c.T - 160], [-14, c.cy - 40], [8, c.cy - 10], [0, c.san]]); } c.ve({ a: c.k(0.48, 0.55), mau: '#ffffff', pha: 1 - c.k(0.55, 0.85) }); c.ban(26, ['#ffe840', '#ffffff'], 0.5, 0, c.san - 8, { v: 100, nang: 60, den: 1 }); };
RA.giaoLong = (c) => { for (let i = 0; i < 4; i++) c.vong('#70d8ff', 0, c.san - 2, (20 + i * 22) * ((c.p * 2 + i / 4) % 1), 6, 2, 1 - c.k(0.6, 0.8)); const k = em(c.k(0.25, 0.7)); c.xen([[-600, -600], [600, -600], [600, c.san + 1], [-600, c.san + 1]], () => c.ve({ y: (c.H + 50) * (1 - k), x: Math.sin(c.p * 14) * 14 * (1 - k) })); c.ban(30, ['#c8fff0', '#70d8ff'], 0.3, 0, c.san - 4, { v: 90, nang: 150, den: 1 }); };
for (const [id, mau] of [['phuOng', '#e0ff70'], ['diGhe', '#ff5a9a'], ['thiemThu', '#fffce0'], ['thienLoi', '#fff070'], ['giaoLong', '#a0fff0']]) GD[id] = (c) => {
  const k = c.k(0.15, 0.85), p = Math.sin(c.k(0, 1) * PI);
  for (let i = 0; i < 10; i++) { const a = i * PI / 5 + c.p * 3, r = c.W * (1.3 - k); c.net(mau, 2, [[Math.cos(a) * r, c.cy + Math.sin(a) * r], [Math.cos(a) * r * 0.6, c.cy + Math.sin(a) * r * 0.6]], p); }
  c.ep(1 + p * 0.14, 1 + p * 0.14, { x: Math.sin(c.p * 90) * 2 * p, mau, pha: p * 0.75 });
  no(c, mau, 0.55);
};

// ---------- cảnh ải cho bản đồ và tranh truyện (khung 120 x 40) ----------
const o = (g, c, x, y, w, h) => { g.fillStyle = c; g.fillRect(x, y, w, h); };
const tron = (g, c, x, y, r, ry = r) => { g.fillStyle = c; g.beginPath(); g.ellipse(x, y, r, ry, 0, 0, 7); g.fill(); };
const da = (g, c, pts) => { g.fillStyle = c; g.beginPath(); pts.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.fill(); };
const nen = (g, a, b, c) => { const s = g.createLinearGradient(0, 0, 0, 40); s.addColorStop(0, a); s.addColorStop(1, b); g.fillStyle = s; g.fillRect(0, 0, 120, 40); o(g, c, 0, 35, 120, 5); };
IK.CANH_VE.push(
  (g) => { nen(g, '#0c1c12', '#6a8a50', '#24341c'); tron(g, '#f4f0c0', 96, 9, 5); for (let i = 0; i < 22; i++) { const x = (i * 29) % 118 + 1, h = 16 + (i * 7) % 18, c = i % 3 ? '#8aac40' : '#5a7a30'; for (let y = 36; y > 36 - h; y -= 5) { o(g, c, x, y - 4.4, 1.8, 4.4); o(g, '#e0f090', x - 0.3, y - 4.6, 2.4, 0.5); } for (const d of [-1, 1]) da(g, '#a8d050', [[x + 1, 37 - h], [x + 1 + d * 6, 39 - h], [x + 1 + d * 2, 36 - h]]); } },
  (g) => { nen(g, '#2a1430', '#e09050', '#4a3020'); tron(g, '#ffe8b0', 24, 16, 7); for (const x of [46, 84]) { o(g, '#6a3a28', x, 24, 22, 12); da(g, '#c87838', [[x - 4, 25], [x + 11, 14], [x + 26, 25]]); o(g, '#ffd060', x + 8, 28, 5, 8); } for (const x of [10, 108]) { o(g, '#4a2c18', x - 1.5, 18, 3, 18); for (const [a, b, r] of [[0, 15, 9], [-7, 20, 6], [7, 20, 6]]) tron(g, '#3c6830', x + a, b, r); for (const [a, b] of [[-5, 16], [3, 12], [6, 21], [-2, 22]]) tron(g, '#ffc83a', x + a, b, 1.7); } for (const x of [34, 76]) { tron(g, '#a85a30', x, 33, 4, 4.5); o(g, '#c8a060', x - 4, 28, 8, 1.5); } },
  (g) => { nen(g, '#04061c', '#3a4290', '#2c3060'); tron(g, '#d8d8a8', 60, 19, 16); tron(g, '#fff8d8', 60, 19, 14); for (const [x, y, r] of [[54, 14, 3], [66, 23, 4], [56, 26, 2]]) tron(g, '#e8dcb0', x, y, r); o(g, '#3a2c20', 59, 17, 2.4, 13); for (const [x, y, r] of [[60, 14, 6], [55, 18, 4], [66, 18, 4]]) tron(g, '#2c5a48', x, y, r); for (let i = 0; i < 26; i++) o(g, '#ffffff', (i * 47) % 120, (i * 11) % 30, 0.7, 0.7); for (const [x, y] of [[12, 30], [96, 28]]) for (const [a, b, r] of [[0, 0, 6], [8, 2, 5], [-7, 2, 4]]) tron(g, '#8890c8', x + a, y + b, r, r * 0.6); },
  (g) => { nen(g, '#2a3c80', '#ffe0b0', '#c8c8e8'); for (const [x, y] of [[8, 34], [30, 37], [92, 36], [112, 33]]) for (const [a, b, r] of [[0, 0, 7], [9, 2, 6], [-8, 2, 5]]) tron(g, '#f4f0ff', x + a, y + b, r, r * 0.65); for (const x of [40, 74]) { o(g, '#c0342c', x, 14, 6, 22); o(g, '#ffd860', x - 1, 14, 8, 2); o(g, '#ffd860', x - 1, 33, 8, 2); } da(g, '#d8a828', [[30, 15], [42, 6], [78, 6], [90, 15]]); o(g, '#c0342c', 36, 14, 48, 3); da(g, '#ffd860', [[48, 7], [60, 1], [72, 7]]); tron(g, '#a82c24', 60, 27, 6); tron(g, '#f0e0b0', 60, 27, 4); },
  (g) => { nen(g, '#031824', '#1c7078', '#0c3038'); for (let i = 0; i < 4; i++) da(g, 'rgba(160,255,230,.10)', [[18 + i * 26, 0], [28 + i * 26, 0], [20 + i * 26, 36], [2 + i * 26, 36]]); o(g, '#2a6a70', 44, 22, 32, 14); da(g, '#48a098', [[38, 23], [60, 9], [82, 23]]); for (const x of [46, 58, 70]) o(g, '#c8fff0', x, 26, 4, 10); tron(g, '#fff8d0', 60, 7, 3); for (const [x, c] of [[10, '#ff8a6a'], [24, '#c8a0ff'], [96, '#ff8a6a'], [110, '#70e8c8']]) for (const d of [-3, 0, 3]) { g.strokeStyle = c; g.lineWidth = 1.2; g.beginPath(); g.moveTo(x, 36); g.quadraticCurveTo(x + d, 29, x + d * 1.8, 22 + Math.abs(d)); g.stroke(); } for (let i = 0; i < 16; i++) { g.strokeStyle = '#a0e8ff'; g.lineWidth = 0.5; g.beginPath(); g.arc((i * 41) % 118, (i * 13) % 32, 0.8 + (i % 3) * 0.4, 0, 7); g.stroke(); } },
);
})();
