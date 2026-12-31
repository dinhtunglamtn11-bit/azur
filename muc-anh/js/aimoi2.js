// Nhánh F "Bốn Phương": ải 21-25, 15 quái (66-80) và 5 trùm. Nạp sau aimoi và morong.
(() => {
'use strict';
const IK = window.IK, G = IK.G, TC = IK.TC, { kep, em } = IK, PI = Math.PI;
const { banQuat, vongDan, lao, dapNhay, goiBay, muaRoi, chuoiCot, hieuMau, khongLo, vuKhiDai, mat, trongA } = IK.TroT;
const Q = IK.themQuai, T = IK.themTrum;
const ban = (s) => s.st === 'gong' || s.st === 'danh';
const G_ = (s) => (s.st === 'gong' ? s.k : 0);

// ---------- 5 ải ----------
const ai = (so, ten, canh, mau, coChe, moCoChe, trum, tenTrum, quai, khung, nhac, truyen, thang) => IK.AI.push({ so, ten, nhanh: 'F', canh, mau, coChe, moCoChe, trum, tenTrum, quai, khung, nhac, truyen, thang });
ai(21, 'Núi Tản Viên', 'deo', ['#0c1420', '#1c3440', '#6a9a8a', '#2c4c4a', '#203a36', '#122622', '#38463c', '#56685a', '#88b868'], 'sam', 'Sét đánh chỗ đang đứng, thấy vòng thì chạy', 'retChua', 'Rết Chúa', [66, 67, 68], [6, 3], 'trong',
  ['Rết chúa trăm chân quấn quanh đỉnh núi.', 'Nó nhai cả bậc đá lên đền Tản.', 'Sơn Tinh chờ người dẹp đường.'], 'Đường lên đền thông suốt, núi lại cao thêm.');
ai(22, 'Đầm Sen Trắng', 'dam', ['#081820', '#144048', '#a8d8c0', '#24585a', '#1a4444', '#0e2c2c', '#2c4438', '#44665a', '#78c890'], 'sen', 'Đạp lá sen để nảy lên cao', 'caTre', 'Cá Trê Chúa', [69, 70, 71], [6, 3], 'danBau',
  ['Sen trắng nở giữa đầm xanh.', 'Cá trê chúa quẫy bùn, sen héo cả vạt.', 'Dẹp bùn cho sen nở lại.'], 'Đầm trong, hương sen bay khắp ba làng.');
ai(23, 'Đỉnh Tuyết', 'vach', ['#101c38', '#223860', '#e8f4ff', '#40547c', '#324466', '#263454', '#4a5a7c', '#788cb0', '#e8f8ff'], 'bang', 'Sàn băng trơn, dừng không kịp', 'gauTuyet', 'Gấu Tuyết', [72, 73, 74], [5, 4], 'sao',
  ['Mực lạnh đóng thành băng trên đỉnh núi.', 'Gấu tuyết ngủ quên giữ luôn mùa xuân.', 'Đánh thức nó dậy.'], 'Tuyết tan, hoa đào nở trắng sườn núi.');
ai(24, 'Lò Rèn Núi Lửa', 'mo', ['#180806', '#48180c', '#d85820', '#5c2414', '#401a10', '#24100a', '#44261c', '#6a3a28', '#ffb040'], 'luaPhun', 'Miệng lửa phun theo nhịp', 'hoaLan', 'Hỏa Lân', [75, 76, 77], [6, 3], 'trong',
  ['Thợ rèn xưa đúc ngựa sắt ở đây.', 'Hỏa lân nuốt lửa lò, đe búa tự đập.', 'Lấy lại lửa nghề.'], 'Lò đỏ đều, tiếng búa vang như cũ.');
ai(25, 'Thư Các Bỏ Hoang', 'thanh', ['#0a0618', '#241444', '#8a68c0', '#342060', '#26184a', '#160e30', '#30244c', '#4c3a74', '#c8a8ff'], 'den', 'Đèn dầu tắt thì tối, quái mạnh hơn', 'thuTac', 'Thư Tặc', [78, 79, 80], [5, 4], 'danDay',
  ['Sách truyện mất dần khỏi thư các.', 'Một kẻ trùm khăn gom chữ về làm của riêng.', 'Trang cuối đang nằm trong tay áo nó.'], 'Chữ trở về sách. Chuyện lại được kể.');
IK.NHANH.F = { ten: 'Bốn Phương', ai: [21, 22, 23, 24, 25], thuong: 'phụ kiện, áo và bùa' };
for (const i of [3, 5, 4, 11, 10]) { IK.RIENG.push(IK.RIENG[i - 1]); IK.CANH_AM.push(IK.CANH_AM[i - 1]); }
IK.Am.NHAC.AI.push(
  ['Đỉnh Tản mây vờn', [0, 3, 5, 7, 10], 185, 0.27, 'trong', '0.3.5.7.5.3.0...', '7.8.7.5.3.5.7...', 'Tm.mTm.m'],
  ['Hương sen', [0, 2, 4, 7, 9], 208, 0.4, 'danBau', '4..2.0..3..2....', '5..7.5..4..2....', 'm...m...'],
  ['Tuyết đầu non', [0, 2, 3, 7, 8], 262, 0.36, 'sao', '6...4...3.2.0...', '7...6...4.3.2...', '....m...'],
  ['Búa đe', [0, 3, 5, 6, 7], 131, 0.24, 'trong', '0.0.3.0.4.3.0...', '5.5.4.3.4.0.0...', 'T.TmT.Tm'],
  ['Chữ lạc', [0, 1, 5, 7, 8], 156, 0.34, 'danDay', '0..1..4..3..1...', '5..4..3..1..0...', 'm..T..m.'],
);

// ---------- quái ải 21 ----------
Q(66, { ten: 'Rết Con', lop: 'nhe', w: 28, h: 14, khung: [100, 60, 50, 50], mau: '#ff8a4a', sang: '#ffc090', ai: 'can', tam: 70, duoi: 62, gong: 0.45, lao: 190, dai: 0.35, sau: 0.8,
  ve(B, m, s) {
    for (let i = 5; i >= 0; i--) { const x = 14 - i * 7, y = -9 + Math.sin(s.t * 9 + i) * (s.di ? 2.4 : 1) - (i === 0 ? G_(s) * 6 : 0); for (const d of [-3, 3]) B.xuong(x, y + 2, x + d + Math.sin(s.t * 14 + i) * 2, -1, 1.2, 0.8, '#8a3418'); B.elip(x, y, 6, 6, i % 2 ? '#c84c24' : '#e8682c').elip(x - 1, y - 2, 3, 2, '#ff9a54'); }
    const y = -10 - G_(s) * 6;
    B.xuong(16, y - 4, 26, y - 13, 1, 0.6, '#ffc090').xuong(18, y + 2, 25, y + 4 + G_(s) * 3, 2, 0.8, '#f4e0c0').diem(14, y - 3, mat(s, '#1c0804'), 3, 3);
  } });
Q(67, { ten: 'Cú Sấm', lop: 'bay', w: 22, h: 20, khung: [110, 90, 55, 66], mau: '#b8a870', sang: '#fff0b0', ai: 'bayBo', tocDo: 55, v: 230, gong: 0.7,
  ve(B, m, s) {
    const vo = Math.sin(s.t * 10) * 12, y = -18;
    for (const d of [-1, 1]) B.da([[d * 8, y - 4], [d * 32, y - 14 + vo], [d * 24, y + 2 + vo * 0.5], [d * 9, y + 6]], d < 0 ? '#6a5a38' : '#8a7648');
    B.elip(0, y, 14, 15, '#9a8450').elip(0, y + 4, 9, 9, '#e0cc90').da([[-13, y - 8], [-10, y - 22], [-4, y - 12]], '#9a8450').da([[13, y - 8], [10, y - 22], [4, y - 12]], '#9a8450');
    for (const d of [-6, 6]) B.elip(d, y - 5, 5.5, 5.5, '#fff8d0').diem(d - 1, y - 7, mat(s, '#20180a'), 3, 4);
    B.da([[-3, y], [3, y], [0, y + 7]], '#ffb030');
  } });
Q(68, { ten: 'Tiều Ma', lop: 'vua', w: 20, h: 34, khung: [140, 110, 68, 100], mau: '#90c8a8', sang: '#c8ffe0', ai: 'can', tam: 48, duoi: 40, gong: 0.6, dai: 0.3, sau: 1,
  ve(B, m, s) {
    const c = s.di ? Math.sin(s.buoc * 7) * 5 : 0, g = G_(s), d = s.st === 'danh';
    for (const [x, p] of [[-6, -c], [6, c]]) B.xuong(x, -22, x + p, -3, 4, 3.4, '#3a5a48');
    B.xuong(0, -22, 2, -48, 10, 11, '#5a8a6c').da([[-10, -24], [12, -24], [16, -12], [4, -18], [-12, -10]], '#44705a');
    B.elip(4, -60, 9, 9.5, '#b8e8d0').da([[-12, -62], [4, -74], [20, -62]], '#c8b068').xuong(-12, -62, 20, -62, 1.4, 1.4, '#8a7438');
    B.diem(5, -61, mat(s, '#0c2018'), 3, 4).diem(11, -61, mat(s, '#0c2018'), 2, 4);
    vuKhiDai(B, d ? 20 : -2 - g * 8, d ? -30 : -46 - g * 8, d ? 0.6 : -2 + g * -0.4, 30, '#6a4028', (p) => B.da([p(24, -3), p(36, -3), p(40, 9), p(28, 14), p(25, 4)], '#c8d8e0'));
  } });
// ---------- quái ải 22 ----------
Q(69, { ten: 'Cá Rô Nhảy', lop: 'nhe', w: 26, h: 18, khung: [90, 80, 45, 64], mau: '#a8d878', sang: '#e0ffb8', ai: 'vo', tam: 140, gong: 0.45, nhay: 270,
  ve(B, m, s) {
    const bay = !m.dat, g = G_(s), y = -13 + g * 3, q = Math.sin(s.t * (bay ? 20 : 6)) * 4;
    B.da([[-14, y], [-28, y - 10 + q], [-24, y], [-28, y + 9 + q]], '#5a8a48');
    B.elip(0, y, 18, 12 - g * 2, '#78a858').elip(3, y + 4, 12, 6, '#e8f0c0').da([[-10, y - 9], [-4, y - 21], [0, y - 13], [6, y - 20], [8, y - 10]], '#5a8a48');
    for (const x of [-6, 0]) B.xuong(x, y - 6, x - 2, y + 4, 1, 1, '#5a8a48');
    B.elip(11, y - 3, 5, 5, '#fff8d0').diem(11, y - 5, mat(s, '#102004'), 3, 4).xuong(14, y + 5, 19, y + 3, 1.6, 1.6, '#3a5a20').da([[-2, y + 3], [-10, y + 12], [6, y + 7]], '#c8d868');
  } });
Q(70, { ten: 'Gương Sen', lop: 'xa', w: 24, h: 30, khung: [90, 90, 45, 80], mau: '#ff9ac0', sang: '#ffd0e0', ai: 'banXa', dungYen: true, tam: 215, gong: 0.8, nhip: 2.4, v: 140, so: 5, toe: 0.22,
  ve(B, m, s) {
    const g = G_(s), lac = Math.sin(s.t * 2) * 2;
    B.xuong(0, -2, lac, -26, 3, 3, '#3a7a40');
    for (const [a, c] of [[-1, '#e87098'], [1, '#e87098'], [-0.55, '#ff9ac0'], [0.55, '#ff9ac0']]) B.da([[lac, -24], [lac + a * 28 - 5, -34 + Math.abs(a) * 8], [lac + a * 26, -44 + Math.abs(a) * 10 - g * 6], [lac + a * 9, -36]], c);
    B.elip(lac, -36 - g * 2, 14 + g * 2, 11, '#88b848').elip(lac, -43 - g * 2, 13 + g * 2, 4, '#c8e070');
    for (const x of [-7, 0, 7]) B.elip(lac + x, -43 - g * 2, 2.2, 1.8, '#3a5a18');
    B.diem(lac - 6, -36, mat(s, '#182008'), 3, 4).diem(lac + 4, -36, mat(s, '#182008'), 3, 4);
  } });
Q(71, { ten: 'Chuồn Ớt', lop: 'bay', w: 24, h: 12, khung: [100, 70, 50, 48], mau: '#ff6a58', sang: '#ffb0a0', ai: 'bayBo', tocDo: 82, v: 260, gong: 0.5,
  ve(B, m, s) {
    const vo = Math.sin(s.t * 34) * 6, y = -14;
    for (const [x, d] of [[-2, -1], [7, 1]]) B.elip(x - 6, y - 10 + vo * d, 14, 3.4, '#d8f0ff').elip(x + 2, y - 12 - vo * d, 12, 2.8, '#b8d8f0');
    for (let i = 4; i >= 0; i--) B.elip(-4 - i * 6, y + i * 0.6, 4, 3.4 - i * 0.2, i % 2 ? '#c83828' : '#ff5a48');
    B.elip(4, y, 8, 6, '#e84838').elip(14, y - 2, 6, 6, '#ff7860').elip(17, y - 4, 3.6, 3.6, '#c8ffe0').diem(17, y - 5, mat(s, '#08200c'), 2, 3);
  } });
// ---------- quái ải 23 ----------
Q(72, { ten: 'Người Tuyết', lop: 'xa', w: 24, h: 34, khung: [100, 100, 50, 88], mau: '#d8ecff', sang: '#ffffff', ai: 'banXa', tam: 200, gong: 0.75, nhip: 2.3, nem: true, kieuDan: 'da',
  ve(B, m, s) {
    const c = s.di ? Math.sin(s.buoc * 6) * 2 : 0, g = G_(s);
    B.elip(c, -16, 18, 16, '#c8dcf4').elip(c - 4, -19, 11, 10, '#f4faff').elip(-c, -42, 12, 12, '#e8f4ff');
    B.xuong(-16, -34, 16, -34, 3, 3, '#c0342c').xuong(8, -34, 14, -18, 3, 2, '#c0342c').da([[-13, -50], [-c, -68], [13, -50]], '#8a6a38');
    B.diem(-c - 1, -46, mat(s, '#101828'), 3, 4).diem(-c + 7, -46, mat(s, '#101828'), 3, 4).da([[-c + 6, -41], [-c + 20, -39], [-c + 6, -37]], '#ff8a28');
    const x = s.st === 'danh' ? 28 : 14 - g * 26, y = s.st === 'danh' ? -30 : -40 - g * 18;
    B.xuong(10, -30, x, y, 1.8, 1.4, '#6a4028');
    if (s.st === 'gong') B.elip(x, y - 4, 6 + g * 3, 6 + g * 3, '#ffffff');
  } });
Q(73, { ten: 'Cáo Trắng', lop: 'nhe', w: 30, h: 20, khung: [120, 80, 60, 68], mau: '#f4f8ff', sang: '#c8e0ff', ai: 'can', tam: 90, duoi: 78, gong: 0.4, lao: 220, dai: 0.35, sau: 0.7,
  ve(B, m, s) {
    const lao_ = s.st === 'danh', c = s.di || lao_ ? Math.sin(s.t * 16) * 7 : 0, y = -15 + G_(s) * 4;
    for (const [x, p] of [[-12, c], [10, -c]]) B.xuong(x, y + 2, x + p, -2, 3, 2, '#b8c8e0').xuong(x + 4, y + 2, x + 4 - p, -2, 3, 2, '#e0e8f8');
    B.da([[-14, y - 2], [-34, y - 18 + Math.sin(s.t * 5) * 4], [-44, y - 12], [-34, y - 2], [-14, y + 6]], '#e8f0ff').da([[-38, y - 16], [-44, y - 12], [-36, y - 8]], '#88a8d8');
    B.elip(0, y, 17, 9, '#f0f6ff').elip(17, y - 6, 8.5, 8, '#f8fcff').da([[20, y - 6], [34, y - 2], [20, y + 1]], '#e0e8f8');
    for (const x of [11, 19]) B.da([[x - 4, y - 11], [x, y - 23], [x + 4, y - 11]], '#dce6fa').da([[x - 1.6, y - 13], [x, y - 19], [x + 1.6, y - 13]], '#ff98b0');
    B.diem(19, y - 8, mat(s, '#1840a0'), 3, 3).diem(32, y - 3, '#202838', 3, 3);
  } });
Q(74, { ten: 'Đá Băng', lop: 'nang', w: 32, h: 36, khung: [120, 120, 60, 108], mau: '#80c8ff', sang: '#d0f0ff', ai: 'can', tam: 46, duoi: 24, gong: 0.85, dai: 0.4, sau: 1.3,
  ve(B, m, s) {
    const c = s.di ? Math.sin(s.buoc * 5) * 4 : 0, g = G_(s), d = s.st === 'danh';
    for (const [x, p] of [[-13, -c], [13, c]]) B.xuong(x, -22, x + p, -3, 8, 7, '#4a7ab8');
    B.da([[-26, -24], [-30, -52], [-12, -68], [14, -66], [30, -48], [24, -22]], '#5890d0').da([[-20, -50], [-12, -66], [6, -62], [-4, -38]], '#98d0ff').da([[8, -60], [24, -46], [12, -34]], '#3c68a8');
    for (const [x, y, h] of [[-20, -62, 14], [-4, -68, 20], [16, -64, 12]]) B.da([[x - 5, y + 4], [x, y - h], [x + 5, y + 4]], '#d0f0ff');
    B.diem(2, -52, mat(s, '#08204a'), 5, 4).diem(14, -52, mat(s, '#08204a'), 4, 4);
    const x = d ? 36 : 28 - g * 12, y = d ? -16 : -36 - g * 32;
    B.xuong(20, -46, x, y, 8, 7, '#4a7ab8').elip(x, y, 11, 11, '#98d0ff').xuong(-22, -46, -30, -22 - g * 8, 7, 8, '#3c68a8');
  } });
// ---------- quái ải 24 ----------
Q(75, { ten: 'Than Hồng', lop: 'nhe', w: 20, h: 20, khung: [80, 90, 40, 74], mau: '#ff7a30', sang: '#ffd080', ai: 'vo', tam: 125, gong: 0.6, nhay: 240,
  ve(B, m, s) {
    const g = G_(s), y = -13 + g * 2;
    for (let i = -2; i <= 2; i++) { const h = 14 + Math.sin(s.t * 13 + i * 2) * 5 + g * 9 - Math.abs(i) * 3; B.da([[i * 6 - 4, y - 7], [i * 6 + Math.sin(s.t * 9 + i) * 2, y - 8 - h], [i * 6 + 4, y - 7]], i % 2 ? '#ffd040' : '#ff7a20'); }
    B.da([[-15, y + 8], [-17, y - 6], [-5, y - 13], [10, y - 11], [17, y], [10, y + 11]], '#4a2420').da([[-10, y + 3], [-2, y - 5], [4, y + 2], [-3, y + 6]], '#ff5a20');
    B.diem(-1, y - 4, mat(s, '#ffe890'), 4, 4).diem(8, y - 4, mat(s, '#ffe890'), 3, 4);
  } });
Q(76, { ten: 'Thợ Rèn Ma', lop: 'nang', w: 28, h: 38, khung: [160, 130, 76, 116], mau: '#d89068', sang: '#ffc090', ai: 'can', tam: 56, duoi: 30, gong: 0.85, dai: 0.4, sau: 1.2,
  ve(B, m, s) {
    const c = s.di ? Math.sin(s.buoc * 6) * 4 : 0, g = G_(s), d = s.st === 'danh';
    for (const [x, p] of [[-9, -c], [9, c]]) B.xuong(x, -26, x + p, -3, 6, 5, '#3a2a28');
    B.xuong(0, -26, 3, -56, 14, 18, '#a86848').da([[-10, -48], [14, -48], [12, -16], [-8, -16]], '#5a3a28').xuong(-13, -28, 14, -29, 3, 3, '#e0a830');
    B.elip(6, -74, 11, 11, '#c88860').xuong(-4, -79, 17, -79, 3, 3, '#c0342c').diem(7, -75, mat(s, '#ffe070'), 3, 3).diem(13, -75, mat(s, '#ffe070'), 2, 3).elip(9, -65, 7, 5, '#3a2420');
    vuKhiDai(B, d ? 26 : 4 - g * 14, d ? -34 : -54 - g * 10, d ? 0.5 : -2.1 - g * 0.3, 38, '#6a4028', (p) => B.da([p(32, -15), p(48, -13), p(48, 13), p(32, 15)], '#787484').da([p(44, -13), p(48, -13), p(48, 13), p(44, 13)], '#ff8a30'));
  } });
Q(77, { ten: 'Tàn Lửa', lop: 'xa', bay: true, w: 18, h: 20, khung: [80, 90, 40, 62], mau: '#ffb040', sang: '#fff0b0', ai: 'banXa', xuyenTuong: true, tam: 195, gong: 0.7, nhip: 2.2, v: 125,
  ve(B, m, s) {
    const g = G_(s), y = -20 + Math.sin(s.t * 4) * 2, to = 1 + g * 0.35;
    for (let i = 0; i < 3; i++) B.elip(-10 - i * 5 + Math.sin(s.t * 11 + i) * 3, y + 6 + i * 5, 3 - i * 0.7, 3 - i * 0.7, '#ff7a20');
    B.da([[-12 * to, y], [-7 * to, y - 12], [-3, y - 26 - g * 6 + Math.sin(s.t * 15) * 3], [3, y - 13], [10 * to, y - 18], [13 * to, y], [6, y + 11 * to], [-6, y + 11 * to]], '#ff6a18').elip(0, y, 8 * to, 9 * to, '#ffc838').elip(0, y + 2, 4, 5, '#fff8d0');
    B.diem(-4, y - 3, mat(s, '#5a1400'), 3, 4).diem(3, y - 3, mat(s, '#5a1400'), 3, 4);
  } });
// ---------- quái ải 25 ----------
Q(78, { ten: 'Sách Bay', lop: 'bay', w: 26, h: 18, khung: [100, 80, 50, 56], mau: '#e8d8b0', sang: '#fff8e0', ai: 'bayBo', tocDo: 64, v: 225, gong: 0.55,
  ve(B, m, s) {
    const vo = Math.sin(s.t * 12) * 10, y = -18;
    for (const d of [-1, 1]) B.da([[0, y - 6], [d * 24, y - 14 + vo], [d * 24, y + 4 + vo], [0, y + 9]], '#7a3448').da([[0, y - 5], [d * 20, y - 11 + vo * 0.9], [d * 20, y + 2 + vo * 0.9], [0, y + 7]], '#f4ead0');
    B.xuong(0, y - 7, 0, y + 9, 2.4, 2.4, '#5a2434');
    for (const d of [-1, 1]) for (let i = 0; i < 3; i++) B.xuong(d * 5, y - 2 + i * 3 + vo * 0.25, d * 15, y - 5 + i * 3 + vo * 0.65, 0.5, 0.5, '#8a7a68');
    B.diem(-10, y - 7 + vo * 0.5, mat(s, '#2a1020'), 4, 4).diem(7, y - 7 + vo * 0.5, mat(s, '#2a1020'), 4, 4);
  } });
Q(79, { ten: 'Nghiên Tinh', lop: 'xa', w: 30, h: 22, khung: [100, 80, 50, 68], mau: '#9a80e0', sang: '#d0b8ff', ai: 'banXa', dungYen: true, tam: 210, gong: 0.75, nhip: 2.5, so: 3, v: 120, toe: 0.35,
  ve(B, m, s) {
    const g = G_(s);
    for (const x of [-16, 16]) B.xuong(x, -8, x * 1.2, -2, 4, 3, '#3a2c58');
    B.da([[-24, -8], [-20, -30], [20, -30], [24, -8]], '#5a4490').da([[-20, -28], [-16, -30], [-18, -10], [-22, -10]], '#8a70c8').elip(0, -30, 21, 7, '#7a60b8').elip(0, -30, 15, 4.5, '#140c28');
    for (let i = 0; i < 3; i++) { const q = (s.t * 0.9 + i / 3) % 1; B.elip(-9 + i * 9, -32 - q * (14 + g * 14), 3 * (1 - q) + 1, 3 * (1 - q) + 1, '#2c1c58'); }
    B.elip(-7, -18, 4.5, 4.5 + g, '#fff0c0').elip(8, -18, 4.5, 4.5 + g, '#fff0c0').diem(-7, -20, mat(s, '#180c30'), 3, 4).diem(8, -20, mat(s, '#180c30'), 3, 4);
  } });
Q(80, { ten: 'Bút Gãy', lop: 'vua', w: 16, h: 36, khung: [130, 110, 62, 100], mau: '#c8a070', sang: '#ffe0b0', ai: 'can', tam: 52, duoi: 56, gong: 0.55, dai: 0.3, sau: 0.9,
  ve(B, m, s) {
    const c = s.di ? Math.sin(s.buoc * 10) * 6 : 0, g = G_(s), d = s.st === 'danh', n = d ? 14 : -g * 9;
    B.xuong(-4, -16, -6 - c, -2, 2.4, 2, '#3a2418').xuong(4, -16, 6 + c, -2, 2.4, 2, '#3a2418');
    B.xuong(0, -16, n * 0.5, -46, 6, 6, '#a87848').xuong(-1, -18, n * 0.5 - 2, -44, 1.4, 1.4, '#e0b880').xuong(n * 0.5, -46, n * 0.7 - 4, -54, 6, 3, '#a87848').da([[n * 0.5 - 6, -46], [n * 0.7 - 9, -58], [n * 0.5, -50], [n * 0.7 + 2, -60], [n * 0.5 + 6, -46]], '#8a5c34');
    B.xuong(-8, -14, 8, -14, 3, 3, '#e0b24c').da([[-10, -14], [0, -2 + Math.sin(s.t * 8)], [10, -14]], '#241838');
    B.diem(n * 0.3 - 3, -36, mat(s, '#200c04'), 3, 4).diem(n * 0.3 + 4, -36, mat(s, '#200c04'), 3, 4);
    B.xuong(n * 0.4, -30, n + (d ? 26 : 14 - g * 20), d ? -22 : -36 - g * 14, 2.4, 1.8, '#8a5c34').elip(n + (d ? 28 : 15 - g * 20), d ? -21 : -37 - g * 14, 5, 5, '#241838');
  } });

// ---------- 5 trùm ----------
const gaoThet = (m, chu, mau) => IK.chu(m.x, m.y - m.h - 30, chu, mau, 14);
const duoiTheo = (v, cach) => (m, dt, c) => { if (c.xa > cach) m.x = trongA(m, m.x + m.dir * v * dt, m.w / 2); };
const quetGan = (ten, rong, cao, tieng) => ({ ten, gd: 1, bao: 0.7, dai: 0.32, nghi: 1.1, khoiDong(m) { IK.bao({ x: m.dir > 0 ? m.x : m.x - rong, y: m.A.san - cao, w: rong, h: cao, t: 0.7 }); }, danh() { IK.Am.phat(tieng); IK.rungMan(4); }, buoc(m) { TC.cham(m, m.x + m.dir * (rong / 2 + 2), m.A.san, rong - 4, cao, m.dmgNang); } });

T('retChua', { ten: 'Rết Chúa', w: 96, h: 46, khung: [320, 190, 160, 160], mau: '#ff8a4a', sang: '#ffc890',
  ai: duoiTheo(46, 110),
  don: [lao('truon', { v: 360, cao: 40 }), quetGan('kep', 100, 46, 'vungNang'),
    { ten: 'phunDoc', gd: 1, bao: 0.7, dai: 0.5, nghi: 1.1, danh(m) { IK.Am.phat('thoi'); banQuat(m, { n: m.gd === 2 ? 8 : 5, toe: 0.17, v: 140, mau: '#c8e040', r: 5, y: m.y - 40 }); } },
    muaRoi('daLo', 6, '#8a9a80', { gd: 2 }), goiBay('goiRet', 66, { toiDa: 2 })],
  khiGD2(m) { gaoThet(m, 'Trăm chân nổi giận!', '#ffb060'); },
  ve(B, m, s) {
    const g = G_(s), t = s.t, gd2 = m.gd === 2, d = s.st === 'danh';
    for (let i = 10; i >= 0; i--) {
      const x = 34 - i * 14, y = -26 + Math.sin(t * 6 + i * 0.8) * 4, r = 15 - i * 0.55;
      for (const dx of [-7, 7]) B.xuong(x, y + 6, x + dx + Math.sin(t * 11 + i + dx) * 5, y + 14, 3, 2.4, '#7a2c14').xuong(x + dx + Math.sin(t * 11 + i + dx) * 5, y + 14, x + dx * 1.5, -2, 2.4, 1, '#7a2c14');
      B.elip(x, y, r, r, i % 2 ? (gd2 ? '#c82c20' : '#b84420') : (gd2 ? '#f04428' : '#e06428')).elip(x - 2, y - r * 0.45, r * 0.55, r * 0.3, '#ffa060');
    }
    B.da([[-116, -26], [-140, -44], [-128, -22]], '#f4e0c0');
    const hx = 52 + (d ? 10 : -g * 10), hy = -42 - g * 14;
    B.elip(hx, hy, 19, 17, gd2 ? '#f04428' : '#e06428').elip(hx - 4, hy - 8, 11, 6, '#ffa060');
    for (const k of [-1, 1]) B.xuong(hx + 4, hy - 12, hx + 34, hy - 30 + k * 10 + Math.sin(t * 7 + k) * 4, 2.4, 0.8, '#ffc890');
    const ha = ban(s) ? 8 + g * 9 : 3;
    B.da([[hx + 12, hy + 2], [hx + 36, hy - ha + 4], [hx + 28, hy - ha + 14], [hx + 10, hy + 9]], '#f8e8c8').da([[hx + 8, hy + 12], [hx + 32, hy + ha + 18], [hx + 30, hy + ha + 7], [hx + 14, hy + 8]], '#d8c0a0');
    for (const [x, y] of [[4, -6], [13, -7]]) B.elip(hx + x, hy + y, 4, 4, '#fff060').diem(hx + x, hy + y - 2, mat(s, '#200800'), 2, 4);
  } });

T('caTre', { ten: 'Cá Trê Chúa', w: 90, h: 58, khung: [300, 190, 150, 170], mau: '#90d8c0', sang: '#d0fff0',
  don: [dapNhay('quay', { nghi: 1.1 }), lao('huc', { v: 330, cao: 52 }),
    { ten: 'bot', gd: 1, bao: 0.75, dai: 0.5, nghi: 1.1, danh(m) { IK.Am.phat('nuoc'); vongDan(m, m.gd === 2 ? 13 : 8, 100, '#c8fff0'); } },
    { ten: 'songBun', gd: 1, bao: 0.8, dai: 0.4, nghi: 1.3, danh(m) { IK.Am.phat('nuoc'); IK.rungMan(6); TC.song(m, m.x, 145); TC.song(m, m.x, -145); } },
    chuoiCot('phunNuoc', { n: 6, cao: 70, hieu: hieuMau('#88e0d0', 'giot') }), goiBay('goiCa', 69, { gd: 2, toiDa: 2 })],
  khiGD2(m) { gaoThet(m, 'Quẫy bùn!', '#a0f0d8'); },
  ve(B, m, s) {
    const g = G_(s), t = s.t, gd2 = m.gd === 2, q = Math.sin(t * 4) * 7, da = gd2 ? '#3c6a68' : '#4a7a5c', sang = gd2 ? '#5a9a90' : '#70a878';
    B.da([[-48, -32], [-96, -60 + q], [-82, -32 + q * 0.5], [-96, -6 + q], [-48, -22]], da);
    B.elip(-18, -32, 46, 24, da).elip(18, -36, 44, 33 + g * 3, sang).elip(18, -20, 36, 16 + g * 4, '#d8e8b0');
    B.da([[-40, -52], [-22, -76 + q * 0.3], [6, -66]], da).da([[0, -22], [-20, 0], [14, -12]], da);
    for (const [x, y] of [[-30, -42], [-12, -52], [-4, -36]]) B.elip(x, y, 4, 3, '#2c4a38');
    const ha = ban(s) ? 8 + g * 12 : 3;
    B.da([[30, -34], [66, -30 - ha], [62, -24], [34, -22]], '#2c3c28').da([[32, -20], [62, -18 + ha], [56, -8 + ha], [24, -12]], sang);
    for (const x of [42, 50, 58]) B.da([[x, -28 - ha * 0.6], [x + 3, -21], [x + 6, -28 - ha * 0.6]], '#ffffff');
    for (const [y, dy, l] of [[-36, -22, 46], [-28, -4, 52], [-16, 14, 40]]) B.xuong(56, y, 56 + l * 0.55, y + dy * 0.3, 2.6, 1.8, '#e8d888').xuong(56 + l * 0.55, y + dy * 0.3, 56 + l, y + dy + Math.sin(t * 6 + y) * 6, 1.8, 0.6, '#e8d888');
    B.elip(36, -56, 9, 9, '#fff4a0').diem(36, -60, mat(s, '#102008'), 3, 9);
    B.da([[14, -66], [20, -82], [28, -72], [36, -86], [42, -70], [50, -80], [50, -62]], '#ffd040');
  } });

T('gauTuyet', { ten: 'Gấu Tuyết', w: 70, h: 94, khung: [280, 230, 140, 212], mau: '#c8e8ff', sang: '#ffffff',
  ai: duoiTheo(36, 80),
  don: [quetGan('tat', 112, 56, 'vungNang'), dapNhay('de', { nghi: 1.3 }),
    lao('husc', { v: 300, cao: 60 }),
    { ten: 'tuyetLan', gd: 1, bao: 0.75, dai: 0.4, nghi: 1.2, danh(m) { IK.Am.phat('thoi'); banQuat(m, { n: m.gd === 2 ? 5 : 3, toe: 0.24, v: 135, mau: '#f0f8ff', r: 9, y: m.y - 56 }); } },
    muaRoi('bangNhu', 6, '#a8d8ff', { gd: 2 }), chuoiCot('gaiBang', { n: 7, cao: 52, hieu: hieuMau('#d0f0ff', 'manh') })],
  khiGD2(m) { gaoThet(m, 'Gầm vang núi!', '#d8f4ff'); },
  ve(B, m, s) {
    const g = s.st === 'gong' ? em(s.k * 1.4) : 0, d = s.st === 'danh', t = s.t, gd2 = m.gd === 2, buoc = s.di ? Math.sin(t * 6) * 9 : 0;
    const long = gd2 ? '#c8d8f8' : '#e8f0fc', toi = '#a8b8d8';
    for (const [x, p] of [[-22, -buoc], [20, buoc]]) B.xuong(x, -34, x + p, -8, 16, 13, toi).elip(x + p + 6, -7, 17, 8, long);
    const n = d ? 14 : -g * 8;
    B.elip(n * 0.4, -54, 36 + g * 3, 34, long).elip(n * 0.4 + 8, -48, 22, 22, '#ffffff').elip(-24 + n * 0.3, -66, 17, 18, toi);
    B.xuong(n - 4, -84, n + 16, -82, 6, 6, '#c0342c').xuong(n + 2, -82, n - 4 - Math.sin(t * 4) * 3, -58, 5, 3, '#c0342c');
    const hx = n + 16, hy = -106 + Math.sin(t * 2.4) * 1.5;
    B.elip(hx - 2, hy, 24, 21, long);
    for (const x of [-20, 8]) B.elip(hx + x, hy - 18, 9, 9, long).elip(hx + x, hy - 17, 4.5, 4.5, '#ffa0b8');
    B.elip(hx + 16, hy + 7, 14, 10, '#ffffff').elip(hx + 26, hy + 2, 5, 4, '#2a2c40');
    if (ban(s)) B.elip(hx + 18, hy + 14, 9, 4 + g * 6, '#5a1828').da([[hx + 12, hy + 10], [hx + 15, hy + 17], [hx + 18, hy + 10]], '#ffffff');
    for (const x of [-2, 13]) B.diem(hx + x, hy - 7, mat(s, gd2 ? '#1860ff' : '#141828'), 4, 5);
    const a = s.st === 'gong' ? -1.5 - g * 0.9 : d ? 0.25 : 1.2 + Math.sin(t * 2) * 0.08, ex = n * 0.6 + 22 + Math.cos(a) * 42, ey = -72 + Math.sin(a) * 42;
    B.xuong(n * 0.6 + 14, -74, ex, ey, 14, 12, long).elip(ex, ey, 14, 13, long);
    for (const k of [-7, 0, 7]) B.da([[ex + 9, ey + k - 3], [ex + 21, ey + k + 1], [ex + 9, ey + k + 3]], '#8aa0c8');
  } });

T('hoaLan', { ten: 'Hỏa Lân', w: 84, h: 68, khung: [300, 210, 150, 190], mau: '#ffa030', sang: '#fff0a0',
  ai: duoiTheo(56, 120),
  don: [lao('vo', { v: 370, cao: 54 }), dapNhay('giamDat', { nghi: 1.1 }),
    { ten: 'phunLua', gd: 1, bao: 0.75, dai: 0.55, nghi: 1.2, danh(m) { IK.Am.phat('gam'); banQuat(m, { n: m.gd === 2 ? 9 : 6, toe: 0.12, v: 165, kieu: 'lua', mau: '#ff7a20', r: 6, y: m.y - 56 }); } },
    chuoiCot('cotLua', { n: 7, cao: 72, hieu: hieuMau('#ff8a20', 'lua') }), muaRoi('thanRoi', 6, '#ff6a20', { gd: 2 }),
    { ten: 'vongLua', gd: 2, bao: 0.9, dai: 0.4, nghi: 1.4, danh(m) { IK.Am.phat('gam'); IK.rungMan(6); vongDan(m, 16, 115, '#ffb030'); TC.song(m, m.x, 165); TC.song(m, m.x, -165); } }],
  khiGD2(m) { gaoThet(m, 'Lửa lò bùng cháy!', '#ffb040'); },
  ve(B, m, s) {
    const g = G_(s), t = s.t, gd2 = m.gd === 2, c = s.di || s.st === 'danh' ? Math.sin(t * 11) * 12 : 0, than = gd2 ? '#d83820' : '#c8501c', vay = gd2 ? '#ff7a28' : '#e87820';
    const lua = (x, y, h, r) => B.da([[x - r, y], [x + Math.sin(t * 12 + x) * 4, y - h - Math.sin(t * 17 + x) * 4], [x + r, y]], '#ffb020').da([[x - r * 0.5, y], [x + Math.sin(t * 14 + x) * 3, y - h * 0.6], [x + r * 0.5, y]], '#fff080');
    for (const [x, p] of [[-34, c], [20, -c]]) B.xuong(x, -32, x + p, -5, 9, 7, '#8a2c14').elip(x + p + 4, -5, 10, 5, '#ffd040');
    for (let i = 0; i < 4; i++) lua(-46 - i * 4, -50 + i * 7, 30 - i * 3, 8);
    B.elip(-8, -44, 44, 26, than);
    for (let i = 0; i < 4; i++) for (let j = 0; j < 2; j++) B.elip(-36 + i * 17 + j * 7, -48 + j * 14, 8, 6, vay);
    for (const [x, p] of [[-20, -c], [32, c]]) B.xuong(x, -34, x + p, -5, 10, 8, than).elip(x + p + 5, -5, 11, 6, '#ffd040');
    for (let i = 0; i < 5; i++) lua(-22 + i * 11, -62 - (i > 2 ? i * 3 : 0), 18 + (i % 2) * 8, 7);
    const hx = 46 + (s.st === 'danh' ? 8 : -g * 9), hy = -76 - g * 8;
    for (let i = 0; i < 8; i++) { const a = 1.2 + i * 0.55; B.elip(hx + Math.cos(a) * 23, hy + Math.sin(a) * 23, 9, 9, i % 2 ? '#ffc830' : '#ff8a20'); }
    B.elip(hx, hy, 22, 20, than).elip(hx + 14, hy + 3, 17, 11, vay).xuong(hx - 4, hy - 16, hx - 14, hy - 36, 4, 1.4, '#fff0c0').xuong(hx + 8, hy - 17, hx + 12, hy - 38, 4, 1.4, '#fff0c0');
    const ha = ban(s) ? 5 + g * 10 : 2;
    B.da([[hx + 4, hy + 10], [hx + 30, hy + 9 + ha], [hx + 24, hy + 16 + ha], [hx, hy + 18]], '#8a2014');
    for (const x of [10, 18, 26]) B.da([[hx + x, hy + 10], [hx + x + 3, hy + 16], [hx + x + 6, hy + 10]], '#ffffff');
    for (const [x, y] of [[0, -6], [14, -8]]) B.elip(hx + x, hy + y, 6, 6, '#fff8d0').diem(hx + x + 1, hy + y - 2, mat(s, '#401000'), 3, 5);
    B.elip(hx + 29, hy - 1, 5, 4, '#ffd040');
  } });

T('thuTac', { ten: 'Thư Tặc', w: 48, h: 94, khung: [280, 230, 140, 212], mau: '#c8a8ff', sang: '#f0e0ff',
  ai(m, dt, c) { if (c.xa < 100) m.x = trongA(m, m.x - m.dir * 40 * dt, 30); else if (c.xa > 200) m.x = trongA(m, m.x + m.dir * 40 * dt, 30); },
  don: [
    { ten: 'trangSach', gd: 1, bao: 0.65, dai: 0.5, nghi: 1, danh(m) { IK.Am.phat('cungBan'); banQuat(m, { n: m.gd === 2 ? 9 : 5, toe: 0.19, v: 160, kieu: 'ten', mau: '#f4ead0', y: m.y - 62 }); } },
    { ten: 'chu', gd: 1, bao: 0.8, dai: 0.7, nghi: 1.2, khoiDong(m, c) { for (let i = 0; i < (m.gd === 2 ? 5 : 3); i++) TC.cot(m, trongA(m, c.P.x + (i - (m.gd === 2 ? 2 : 1)) * 62, 16), 28, 130, 0.8 + i * 0.12, m.dmg, (x, y) => { IK.hat('muc', x, y - 8, '#2c1c58', 22, 160, 0.6, -PI / 2, 1.4); IK.Am.phat('nuoc'); }); } },
    quetGan('tayAo', 104, 40, 'vung'),
    { ten: 'vongChu', gd: 1, bao: 0.85, dai: 0.4, nghi: 1.3, danh(m) { IK.Am.phat('gam'); vongDan(m, 12, 100, '#c8a8ff'); if (m.gd === 2) vongDan(m, 12, 155, '#fff0b0', PI / 12); } },
    muaRoi('mucRoi', 7, '#5a3ca8', { gd: 2 }), goiBay('goiSach', 78, { toiDa: 2 }),
  ],
  khiGD2(m) { gaoThet(m, 'Chữ là của ta!', '#e0c0ff'); },
  ve(B, m, s) {
    const g = s.st === 'gong' ? em(s.k * 1.4) : 0, d = s.st === 'danh', t = s.t, gd2 = m.gd === 2, noi = Math.sin(t * 2.2) * 4;
    const ao = gd2 ? '#341858' : '#2c2454', vien = gd2 ? '#ff6ac0' : '#e0b24c';
    for (let i = 0; i < 6; i++) { const a = t * 1.3 + i * PI / 3, x = Math.cos(a) * 58, y = -74 + noi + Math.sin(a) * 30; B.da([[x - 7, y - 8], [x + 8, y - 6], [x + 7, y + 8], [x - 8, y + 6]], '#f4ead0').xuong(x - 4, y - 3, x + 4, y - 2, 0.7, 0.7, '#4a3a60').xuong(x - 4, y + 2, x + 4, y + 3, 0.7, 0.7, '#4a3a60'); }
    B.da([[-36 - noi, -8], [-18, -74 + noi], [16, -76 + noi], [34 + noi, -10], [18, -20], [6, -6], [-6, -22], [-20, -4]], ao).xuong(-2, -72 + noi, 2, -18, 2.4, 2.4, vien).xuong(-18, -50 + noi, 18, -52 + noi, 3.5, 3.5, vien);
    const hx = 4 + (d ? 6 : -g * 5), hy = -94 + noi;
    B.da([[hx - 19, hy + 12], [hx - 16, hy - 12], [hx, hy - 24], [hx + 18, hy - 10], [hx + 16, hy + 12]], gd2 ? '#4a2070' : '#3c3068').elip(hx + 3, hy, 11, 12, '#0c0818');
    for (const x of [-1, 9]) B.diem(hx + x, hy - 4, mat(s, gd2 ? '#ff4a9a' : '#ffe870'), 4, 4);
    const a = s.st === 'gong' ? -0.9 - g : d ? 0.15 : 0.7, ex = 14 + Math.cos(a) * 30, ey = -62 + noi + Math.sin(a) * 30;
    B.xuong(10, -64 + noi, ex, ey, 9, 7, ao).elip(ex, ey, 5, 5, '#d8c8f0');
    vuKhiDai(B, ex, ey, a - 0.5, 34, '#8a5a30', (p) => B.da([p(30, -5), p(40, -4), p(56, 0), p(40, 4), p(30, 5)], '#140c24').da([p(27, -5), p(31, -5), p(31, 5), p(27, 5)], vien));
    B.xuong(-14, -62 + noi, -30, -46 + noi, 8, 6, ao).elip(-32, -44 + noi, 8, 10, '#7a3448').elip(-32, -44 + noi, 5, 7, '#f4ead0');
  } });
IK.themGam({ retChua: [240, 0.9, 'sawtooth', 0.35, 3400], caTre: [66, 1.3, 'triangle', 1.8, 350], gauTuyet: [82, 1.5, 'sawtooth', 0.55, 520], hoaLan: [160, 1.2, 'square', 0.5, 2600], thuTac: [430, 1.1, 'triangle', 0.6, 1600] });

// ---------- cảnh chết, ra mắt, đổi giai đoạn ----------
const CQ = IK.CHET_Q, CT = IK.CHET_R;
const vun = (c, cot, hang, o) => c.luoi(cot, hang, (i, j, n, u, v) => o(c.k(0.1, 1), u, v, c.r(n), n));
const no = (c, mau, t) => { for (let i = 0; i < 3; i++) { const k = c.k(t + i * 0.1, t + i * 0.1 + 0.4); if (k > 0 && k < 1) c.vong(mau, 0, c.cy, k * c.W * 1.6, k * c.H, 3 * (1 - k), 1 - k); } };
CQ[66] = (c) => vun(c, 5, 1, (k, u, v, r) => ({ x: (u - 0.5) * 60 * k, y: -24 * Math.sin(PI * k) * r + 8 * k, r: (r - 0.5) * 6 * k, a: c.mo(0.7) }));
CQ[67] = (c) => { c.ve({ y: c.san * c.k(0.2, 0.7), r: c.p * 5, a: c.mo(), mau: '#ffe840', pha: Math.sin(c.p * 50) > 0 ? 0.8 : 0 }); c.ban(18, ['#b8a870', '#fff0b0'], 0.05, 0, c.cy, { v: 55, nang: 30, den: 1 }); };
CQ[68] = (c) => { c.ep(1 + c.k(0.1, 0.8) * 0.6, 1 - c.k(0.1, 0.8) * 0.9, { a: c.mo(0.5), mau: '#c8ffe0', pha: c.k(0, 0.4) }); c.tron('#c8ffe0', 0, c.cy - 60 * c.k(0.3, 1), 6, c.mo(0.5) * c.k(0.3, 0.4)); };
CQ[69] = (c) => { c.ve({ y: -46 * Math.sin(PI * c.k(0, 0.7)) + 6 * c.k(0.7, 1), r: c.p * 8, a: c.mo() }); c.ban(16, ['#a0e8ff', '#e0ffb8'], 0.65, 0, c.san - 3, { v: 60, nang: 150 }); };
CQ[70] = (c) => { c.ve({ a: 1 - c.k(0.3, 0.45), sx: 1 + c.k(0, 0.3) * 0.3 }); c.ban(30, ['#ff9ac0', '#e87098', '#88b848'], 0.3, 0, c.cy, { v: 65, nang: 70, den: 1 }); };
CQ[71] = (c) => { c.ve({ x: 70 * c.k(0.1, 1) ** 2, y: -30 * Math.sin(c.k(0, 1) * 7), r: c.p * 11, a: c.mo() }); c.ban(12, ['#d8f0ff'], 0.1, 0, c.cy, { v: 45, nang: 20, den: 1 }); };
CQ[72] = (c) => { vun(c, 1, 3, (k, u, v) => ({ x: (v - 0.5) * 36 * k, y: (1 - v) * c.H * em(k) * 0.9, sy: 1 - k * 0.5, sx: 1 + k * 0.3, a: c.mo(0.7) })); c.ban(20, ['#ffffff', '#c8dcf4'], 0.25, 0, c.san - 8, { v: 55, nang: 90 }); };
CQ[73] = (c) => { c.ve({ x: -30 * em(c.k(0, 0.5)), y: -16 * Math.sin(PI * c.k(0, 0.5)), a: c.mo(0.4), mau: '#ffffff', pha: c.k(0.2, 0.6), sx: 1 - c.k(0.5, 1) * 0.8 }); c.ban(22, ['#f4f8ff', '#88a8d8'], 0.45, -28, c.cy, { v: 50, nang: -30, den: 1 }); };
CQ[74] = (c) => { c.ve({ mau: '#ffffff', pha: c.k(0, 0.25), a: 1 - c.k(0.3, 0.36), x: Math.sin(c.p * 90) * 2 * c.mo(0.2) }); if (c.p > 0.3) vun(c, 4, 4, (q, u, v, r) => { const k = c.k(0.3, 1); return { x: (u - 0.5) * 100 * k, y: (v - 0.5) * 70 * k + 60 * k * k, r: (r - 0.5) * 8 * k, a: c.mo(0.75) }; }); c.ban(24, ['#d0f0ff', '#80c8ff'], 0.3, 0, c.cy, { v: 90, nang: 150 }); };
CQ[75] = (c) => { c.ve({ sx: 1 - c.k(0.3, 1), sy: 1 - c.k(0.3, 1) * 0.7, mau: '#1c1414', pha: c.k(0, 0.6) }); c.ban(20, ['#ff7a20', '#ffd040'], 0.05, 0, c.cy, { v: 70, nang: -50, den: 1 }); };
CQ[76] = (c) => { c.nga(em(c.k(0.1, 0.5)) * 1.45, { a: c.mo() }); c.bui(0.5, c.H * 0.6, c.W); c.ban(18, ['#ffb040', '#787484'], 0.5, c.H * 0.6, c.san - 4, { v: 70, nang: 140 }); };
CQ[77] = (c) => { c.ep(1 - c.k(0.2, 0.9), 1 + c.k(0, 0.2) - c.k(0.2, 0.9), { a: c.mo(0.8) }); for (let i = 0; i < 9; i++) { const k = c.k(0.1 + c.r(i) * 0.3, 1); if (k > 0) c.tron('#8a7a78', (c.r(i + 4) - 0.5) * 30, c.cy - k * 46, 3 + 4 * k, (1 - k) * 0.8); } };
CQ[78] = (c) => { c.ve({ y: c.san * c.k(0.3, 0.9), sy: 1 - c.k(0.3, 0.9) * 0.7, a: c.mo() }); for (let i = 0; i < 10; i++) { const k = c.k(0.05 + i * 0.03, 1); if (k > 0) c.o('#f4ead0', (c.r(i) - 0.5) * 90 * k + Math.sin(k * 8 + i) * 6, c.cy - 30 * Math.sin(PI * k) * c.r(i + 2) + (c.san - c.cy) * k * k, 6, 4, 1 - k * k); } };
CQ[79] = (c) => { c.ep(1 + c.k(0, 0.5) * 0.5, 1 - c.k(0.15, 0.7) * 0.85, { a: c.mo(0.7), mau: '#2c1c58', pha: c.k(0, 0.5) }); c.tron('#2c1c58', 0, c.san - 1, c.W * c.k(0.2, 0.7), c.mo(0.8), 4); c.ban(20, ['#5a3ca8', '#140c28'], 0.1, 0, c.cy, { v: 80, nang: 170 }); };
CQ[80] = (c) => vun(c, 1, 2, (k, u, v) => ({ x: (v < 0.5 ? 1 : -1) * 26 * k, y: (v < 0.5 ? c.H * 0.6 * k * k - 18 * Math.sin(PI * k) : 0), r: (v < 0.5 ? 2.2 : -1.3) * k, a: c.mo(0.75) }));
CT.retChua = (c) => { vun(c, 9, 1, (q, u) => { const k = c.k((1 - u) * 0.5, (1 - u) * 0.5 + 0.45); return { y: -30 * Math.sin(PI * k) + (c.san - c.cy) * k * k, x: (u - 0.5) * 50 * k, r: (u - 0.5) * 5 * k, a: 1 - k ** 3 }; }); c.ban(34, ['#ff8a4a', '#c8e040'], 0.2, 0, c.cy, { v: 100, nang: 120, den: 1 }); no(c, '#ffc890', 0.55); };
CT.caTre = (c) => { const k = c.k(0.35, 0.8); c.ve({ y: c.H * k, sx: 1 + Math.sin(c.p * 30) * 0.08 * c.mo(0.4), a: 1 - c.k(0.75, 0.9) }); c.tron('#2c4a38', 0, c.san, c.W * (0.3 + k * 0.6), c.mo(0.9), 6); for (let i = 0; i < 4; i++) c.vong('#c8fff0', 0, c.san - 2, c.W * ((c.p * 1.6 + i / 4) % 1), 7, 2, c.mo(0.7)); c.ban(30, ['#c8fff0', '#70a878'], 0.4, 0, c.san - 8, { v: 90, nang: 150, den: 1 }); };
CT.gauTuyet = (c) => { const ng = em(c.k(0.2, 0.55)); c.nga(ng * 1.45, { a: c.mo(0.85) }); c.bui(0.55, c.H * 0.55, c.W * 1.5); c.ban(36, ['#ffffff', '#c8d8f8'], 0.55, c.H * 0.4, c.san - 6, { v: 90, nang: 80, den: 1 }); for (let i = 0; i < 3; i++) { const k = c.k(0.62 + i * 0.1, 1); if (k > 0) c.net('#d8f4ff', 2, [[c.H * 0.6 + i * 9, c.san - 26 - k * 30], [c.H * 0.6 + i * 9 + 7, c.san - 26 - k * 30], [c.H * 0.6 + i * 9, c.san - 19 - k * 30], [c.H * 0.6 + i * 9 + 7, c.san - 19 - k * 30]], 1 - k); } };
CT.hoaLan = (c) => { c.ve({ mau: '#fff080', pha: c.k(0, 0.4), a: 1 - c.k(0.45, 0.55), sx: 1 + c.k(0.2, 0.45) * 0.2, sy: 1 + c.k(0.2, 0.45) * 0.2 }); no(c, '#ffb030', 0.4); c.ban(40, ['#ff8a20', '#ffe060', '#d83820'], 0.45, 0, c.cy, { v: 130, nang: 60, den: 1 }); for (let i = 0; i < 6; i++) { const k = c.k(0.5 + i * 0.05, 1); if (k > 0) c.tron('#ffc830', (c.r(i) - 0.5) * c.W, c.cy - k * 90, 4 * (1 - k)); } };
CT.thuTac = (c) => { c.ep(1 - c.k(0.3, 0.6) * 0.9, 1 + c.k(0.3, 0.6) * 0.15, { x: Math.sin(c.p * 80) * 3 * c.mo(0.3), a: 1 - c.k(0.55, 0.62) }); for (let i = 0; i < 24; i++) { const k = c.k(0.3 + c.r(i) * 0.25, 1); if (k > 0) { const a = c.r(i + 7) * 7; c.o('#f4ead0', Math.cos(a) * 110 * em(k) * c.r(i + 3), c.cy + Math.sin(a) * 70 * em(k) * c.r(i + 5) - 20 * k, 7, 9, 1 - k * k); } } no(c, '#c8a8ff', 0.55); };
const RA = IK.RA_TRUM, GD = IK.GD_TRUM;
RA.retChua = (c) => { const k = em(c.k(0.1, 0.75)); c.ve({ x: -260 * (1 - k), y: Math.sin(c.p * 30) * 4 * (1 - k) }); c.bui(0.2, -c.W * 0.5, c.W); c.bui(0.75, 0, c.W * 1.4); };
RA.caTre = (c) => { c.tron('#24382c', 0, c.san - 1, c.W * c.k(0, 0.3), 1 - c.k(0.75, 0.95), 7); const k = c.k(0.3, 0.7); c.xen([[-600, -600], [600, -600], [600, c.san + 1], [-600, c.san + 1]], () => c.ve({ y: (c.H + 20) * (1 - em(k)) - 40 * Math.sin(PI * k) })); c.ban(36, ['#c8fff0', '#2c4a38'], 0.3, 0, c.san - 4, { v: 120, nang: 180, den: 1 }); };
RA.gauTuyet = (c) => { const k = c.k(0.3, 0.55); c.tron('#f4faff', 0, c.san - c.H * 0.3 * (1 - k), c.W * 0.55, c.k(0, 0.25) * (1 - k), c.H * 0.35); c.ve({ a: c.k(0.3, 0.45), sy: 0.4 + 0.6 * em(k) + 0.1 * Math.sin(c.k(0.55, 0.75) * PI) }); c.ban(44, ['#ffffff', '#c8dcf4'], 0.35, 0, c.cy, { v: 130, nang: 90, den: 1 }); no(c, '#d8f4ff', 0.55); };
RA.hoaLan = (c) => { for (let i = -3; i <= 3; i++) { const k = c.k(0.05 + Math.abs(i) * 0.04, 0.5); c.da(i % 2 ? '#ffd040' : '#ff7a20', [[i * 16 - 9, c.san], [i * 16 + Math.sin(c.p * 40 + i) * 5, c.san - c.H * 1.1 * k], [i * 16 + 9, c.san]], 1 - c.k(0.55, 0.75)); } c.ve({ a: c.k(0.4, 0.6), mau: '#fff080', pha: 1 - c.k(0.6, 0.85) }); c.ban(36, ['#ff8a20', '#ffe060'], 0.55, 0, c.cy, { v: 110, nang: -30, den: 1 }); };
RA.thuTac = (c) => { c.o('#05020c', -100, c.T - 60, 200, c.san - c.T + 60, 0.5 * (1 - c.k(0.6, 0.8))); for (let i = 0; i < 26; i++) { const k = c.k(c.r(i) * 0.2, 0.5 + c.r(i) * 0.2); if (k > 0 && k < 1) { const a = c.r(i + 9) * 7 + k * 4, r = 120 * (1 - k); c.o('#f4ead0', Math.cos(a) * r - 3, c.cy + Math.sin(a) * r * 0.6 - 4, 7, 9, 1); } } c.ve({ a: c.k(0.5, 0.75), mau: '#c8a8ff', pha: 1 - c.k(0.7, 0.95) }); no(c, '#c8a8ff', 0.6); };
for (const [id, mau] of [['retChua', '#ffb060'], ['caTre', '#a0f0d8'], ['gauTuyet', '#d8f4ff'], ['hoaLan', '#ffb040'], ['thuTac', '#e0c0ff']]) GD[id] = (c) => {
  const p = Math.sin(c.k(0, 1) * PI);
  for (let i = 0; i < 14; i++) { const q = (c.p * 1.8 + c.r(i)) % 1, x = (c.r(i + 5) - 0.5) * c.W * 1.3; c.net(mau, 2, [[x, c.san - q * c.H * 1.2], [x, c.san - q * c.H * 1.2 - 12]], p * (1 - q)); }
  c.ep(1 + p * 0.16, 1 + p * 0.1, { x: Math.sin(c.p * 80) * 2.4 * p, mau, pha: p * 0.7 });
  no(c, mau, 0.5);
};

// ---------- cảnh ải cho bản đồ và tranh truyện (khung 120 x 40) ----------
const o = (g, c, x, y, w, h) => { g.fillStyle = c; g.fillRect(x, y, w, h); };
const tron = (g, c, x, y, r, ry = r) => { g.fillStyle = c; g.beginPath(); g.ellipse(x, y, r, ry, 0, 0, 7); g.fill(); };
const da = (g, c, pts) => { g.fillStyle = c; g.beginPath(); pts.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.fill(); };
const nen = (g, a, b, c) => { const s = g.createLinearGradient(0, 0, 0, 40); s.addColorStop(0, a); s.addColorStop(1, b); g.fillStyle = s; g.fillRect(0, 0, 120, 40); o(g, c, 0, 35, 120, 5); };
IK.CANH_VE.push(
  (g) => { nen(g, '#101c2c', '#5a8a80', '#1c3028'); da(g, '#2c4c48', [[0, 36], [22, 14], [36, 24], [62, 4], [86, 22], [100, 13], [120, 36]]); o(g, '#c0342c', 58, 4, 8, 4); da(g, '#e0b24c', [[55, 5], [62, 0], [69, 5]]); g.strokeStyle = '#ffe870'; g.lineWidth = 1; g.beginPath(); g.moveTo(98, 0); g.lineTo(92, 9); g.lineTo(97, 10); g.lineTo(90, 20); g.stroke(); for (let i = 0; i < 9; i++) tron(g, i % 2 ? '#e06428' : '#b84420', 18 + i * 5, 33 - Math.sin(i * 0.9) * 2, 3.4); },
  (g) => { nen(g, '#0c2430', '#a8d0c0', '#1c4040'); tron(g, '#fff4d0', 98, 8, 5); for (const [x, y] of [[14, 33], [38, 36], [62, 32], [88, 35], [108, 33]]) { tron(g, '#3a8a50', x, y, 11, 3); o(g, '#3a7a40', x + 3, y - 12, 1, 11); for (const a of [-4, 0, 4]) da(g, a ? '#ff9ac0' : '#ffd0e0', [[x + 3, y - 10], [x + 3 + a * 1.6 - 2, y - 17 + Math.abs(a) * 0.6], [x + 3 + a * 1.6 + 2, y - 18 + Math.abs(a) * 0.6]]); } },
  (g) => { nen(g, '#182a50', '#d8ecff', '#e8f4ff'); for (const [x, h, c] of [[22, 26, '#7890b8'], [58, 34, '#5c749c'], [96, 24, '#7890b8']]) { da(g, c, [[x - 28, 36], [x, 36 - h], [x + 28, 36]]); da(g, '#ffffff', [[x - 9, 36 - h * 0.68], [x, 36 - h], [x + 9, 36 - h * 0.68], [x + 3, 36 - h * 0.74], [x - 3, 36 - h * 0.62]]); } for (let i = 0; i < 30; i++) o(g, '#ffffff', (i * 43) % 119, (i * 17) % 34, 1, 1); },
  (g) => { nen(g, '#200a08', '#e06828', '#38140c'); da(g, '#3c1a10', [[10, 36], [44, 10], [54, 10], [90, 36]]); da(g, '#ffb040', [[44, 10], [54, 10], [52, 14], [49, 12], [47, 18]]); for (const [x, y, r] of [[49, 6, 3], [54, 2, 4], [44, 2, 2.6]]) tron(g, '#6a4438', x, y, r); o(g, '#1c100c', 90, 26, 24, 10); o(g, '#ffd040', 98, 29, 8, 7); o(g, '#787484', 14, 29, 14, 3); o(g, '#484454', 18, 32, 6, 4); },
  (g) => { nen(g, '#0c0820', '#4a3480', '#1c1434'); for (const x of [6, 34, 62, 90]) { o(g, '#3c2a50', x, 8, 24, 28); for (const y of [16, 25, 34]) { o(g, '#8a6a48', x, y, 24, 1.4); for (let i = 0; i < 6; i++) o(g, ['#c0485c', '#4a80c0', '#e0b24c', '#5aa878'][(i + x + y) % 4], x + 2 + i * 3.6, y - 6 - (i % 2), 2.6, 6 + (i % 2)); } } for (const [x, y] of [[30, 12], [72, 6], [104, 16]]) o(g, '#f4ead0', x, y, 6, 4); },
);
})();
