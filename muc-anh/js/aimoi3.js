// Nhánh G "Cõi Xưa": ải 26-30, 15 quái (81-95) và 5 trùm. Nạp sau aimoi2.
(() => {
'use strict';
const IK = window.IK, G = IK.G, TC = IK.TC, { em } = IK, PI = Math.PI;
const { banQuat, vongDan, lao, dapNhay, goiBay, muaRoi, chuoiCot, hieuMau, vuKhiDai, mat, trongA } = IK.TroT;
const Q = IK.themQuai, T = IK.themTrum;
const ban = (s) => s.st === 'gong' || s.st === 'danh';
const G_ = (s) => (s.st === 'gong' ? s.k : 0);

// ---------- 5 ải ----------
const ai = (so, ten, canh, mau, coChe, moCoChe, trum, tenTrum, quai, khung, nhac, truyen, thang) => IK.AI.push({ so, ten, nhanh: 'G', canh, mau, coChe, moCoChe, trum, tenTrum, quai, khung, nhac, truyen, thang });
ai(26, 'Thành Cổ Loa', 'thanh', ['#14100c', '#3c2c1c', '#c8a060', '#584020', '#40301a', '#261c10', '#4a3c2c', '#6c5a40', '#d8b860'], 'muaTen', 'Mưa tên trút xuống, thấy vạch thì tránh', 'tuongNo', 'Tướng Nỏ Ma', [81, 82, 83], [6, 3], 'trong',
  ['Chín vòng thành ốc còn in dấu nỏ.', 'Một viên tướng ma giữ lẫy nỏ giả.', 'Đêm nào tên cũng bay ra ngoài thành.'], 'Nỏ im tiếng, dân Cổ Loa ngủ yên.');
ai(27, 'Rừng U Minh', 'dam', ['#06100c', '#10281c', '#8ac860', '#1c3c24', '#142e1c', '#0a1c10', '#28341c', '#42542c', '#a8e060'], 'toOng', 'Đánh tổ ong cho ong đốt quái', 'tranThan', 'Trăn Thần', [84, 85, 86], [6, 3], 'sao',
  ['Rừng tràm mọc trên nước đỏ.', 'Con trăn già quấn hết lối đi ghe.', 'Người gác rừng nhờ bạn mở đường.'], 'Ghe xuồng qua lại, mật ong đầy tổ.');
ai(28, 'Tháp Gạch Đỏ', 'mo', ['#1c0c08', '#36170e', '#e8a070', '#582517', '#401b11', '#2c110a', '#5c2c1c', '#8a442c', '#f0c090'], 'gachLun', 'Gạch mục: đứng lâu là sập', 'tuongDa', 'Hộ Pháp Đá', [87, 88, 89], [5, 4], 'danDay',
  ['Tháp gạch không vữa đứng ngàn năm.', 'Tượng hộ pháp bị mực làm cho nổi giận.', 'Nó không còn nhận ra ai.'], 'Tượng đá ngồi lại, tháp lại nghe tiếng trống lễ.');
ai(29, 'Chợ Nổi', 'dam', ['#0c1828', '#245070', '#f0c878', '#2c6478', '#204c5c', '#122c38', '#3c3c34', '#5c5c4c', '#f0d890'], 'suoiPhun', 'Cột nước phun đẩy bạn lên cao', 'bachTuoc', 'Bạch Tuộc Mực', [90, 91, 92], [6, 3], 'danBau',
  ['Chợ nổi họp từ lúc trời chưa sáng.', 'Tám cái vòi đen kéo ghe xuống đáy.', 'Tiếng rao đã tắt ba hôm.'], 'Tiếng rao lại vang, ghe đầy trái chín.');
ai(30, 'Cung Quảng Hàn', 'vach', ['#0a0c24', '#20285c', '#f8f0c0', '#4c5490', '#383e74', '#20244c', '#484c70', '#6c72a0', '#fff4b0'], 'bongQue', 'Đứng trong bóng trăng thì được hồi máu', 'chuotChua', 'Chuột Chúa Gặm Trăng', [93, 94, 95], [5, 4], 'sao',
  ['Trăng mỗi đêm một khuyết thêm.', 'Chuột chúa gặm vỡ cả gốc đa.', 'Chú Cuội đang chờ người giúp.'], 'Trăng tròn trở lại, rước đèn khắp làng.');
IK.NHANH.G = { ten: 'Cõi Xưa', ai: [26, 27, 28, 29, 30], thuong: 'phụ kiện, áo và bùa' };
for (const i of [10, 3, 4, 3, 5]) { IK.RIENG.push(IK.RIENG[i - 1]); IK.CANH_AM.push(IK.CANH_AM[i - 1]); }
IK.Am.NHAC.AI.push(
  ['Loa thành trống trận', [0, 2, 5, 7, 9], 147, 0.24, 'trong', '0.0.4.0.2.3.0...', '4.4.3.2.0.2.4...', 'TmT.TmTm'],
  ['Tràm đêm', [0, 3, 5, 7, 8], 175, 0.38, 'sao', '2..4..3..0......', '4..5..4..2..0...', '..m...m.'],
  ['Gạch đỏ', [0, 1, 4, 5, 7], 165, 0.3, 'danDay', '0.1.4.1.0.4.5...', '7.5.4.1.0.1.0...', 'T..mT.m.'],
  ['Rao sớm', [0, 2, 4, 7, 9], 220, 0.32, 'danBau', '4.2.4.5.4.2.0...', '2.4.5.7.5.4.2...', 'm.m.T.m.'],
  ['Trăng khuyết', [0, 2, 3, 7, 9], 247, 0.42, 'sao', '7...4...2.3.0...', '9...7...4.3.2...', '....m...'],
);

// ---------- quái ----------
const chan = (B, s, xa, cao, mau) => { const c = s.di ? Math.sin(s.buoc * 7) * 4 : 0; for (const [x, p] of [[-xa, -c], [xa, c]]) B.xuong(x, -cao, x + p, -3, 4, 3.4, mau); };
const haiMat = (B, s, x, y, mau, kh = 6) => { B.diem(x, y, mat(s, mau), 3, 4).diem(x + kh, y, mat(s, mau), 3, 4); };
Q(81, { ten: 'Lính Nỏ', lop: 'xa', w: 20, h: 34, khung: [130, 100, 62, 88], mau: '#e0b860', sang: '#fff0a8', ai: 'banXa', tam: 220, gong: 0.7, nhip: 2.2, so: 2, v: 190, toe: 0.08,
  ve(B, m, s) { const g = G_(s); chan(B, s, 6, 22, '#4a3820'); B.xuong(0, -20, 0, -44, 9, 10, '#8a6830').xuong(-10, -26, 10, -26, 3, 3, '#c0342c').elip(2, -54, 9, 9, '#d8b890').da([[-10, -56], [2, -70], [14, -56]], '#c89838'); haiMat(B, s, 3, -55, '#201408'); B.xuong(8, -36, 30 - g * 6, -36, 3, 2, '#6a4428').xuong(24 - g * 6, -48, 24 - g * 6, -24, 2, 2, '#e0b24c').xuong(24 - g * 6, -48, 12 - g * 8, -36, 0.5, 0.5, '#f4f0e0').xuong(24 - g * 6, -24, 12 - g * 8, -36, 0.5, 0.5, '#f4f0e0'); } });
Q(82, { ten: 'Gà Gáy', lop: 'nhe', w: 24, h: 24, khung: [90, 90, 45, 76], mau: '#f4e8d0', sang: '#ffffff', ai: 'vo', tam: 130, gong: 0.45, nhay: 250,
  ve(B, m, s) { const g = G_(s), y = -20 + g * 3; for (const x of [-4, 6]) B.xuong(x, y + 8, x + (s.di ? Math.sin(s.t * 18 + x) * 4 : 0), -1, 1.6, 1.4, '#e8a030'); B.da([[-10, y], [-26, y - 18], [-20, y - 4], [-28, y + 2], [-10, y + 6]], '#3a6a58').elip(0, y, 13, 11, '#f4e8d0').elip(-3, y + 1, 8, 5, '#d8c8a8').elip(10, y - 10, 7, 8, '#fff8e8').da([[6, y - 16], [9, y - 24], [11, y - 18], [15, y - 23], [15, y - 14]], '#d8342c').da([[16, y - 10], [25, y - 8 - g * 3], [16, y - 6]], '#ffb030'); B.diem(11, y - 12, mat(s, '#201008'), 3, 3); } });
Q(83, { ten: 'Khiên Đồng', lop: 'nang', w: 30, h: 38, khung: [140, 120, 66, 108], mau: '#b8a860', sang: '#f0e0a0', ai: 'can', tam: 46, duoi: 26, gong: 0.8, dai: 0.4, sau: 1.3,
  ve(B, m, s) { const g = G_(s), d = s.st === 'danh'; chan(B, s, 10, 24, '#3c3018'); B.xuong(-4, -24, -2, -52, 13, 15, '#6a5830').elip(-2, -64, 10, 10, '#c8a878').da([[-14, -66], [-2, -80], [10, -66]], '#8a7830'); haiMat(B, s, -1, -65, '#201408', 5); const x = d ? 30 : 18 - g * 8; B.elip(x, -38, 14, 24, '#a89040').elip(x, -38, 10, 18, '#c8b060').elip(x, -38, 4, 4, '#f4e8a0'); for (let i = 0; i < 8; i++) { const a = i * PI / 4; B.diem(x + Math.cos(a) * 7 - 1, -38 + Math.sin(a) * 13 - 1, '#6a5820', 2, 2); } } });
Q(84, { ten: 'Đỉa Rừng', lop: 'nhe', w: 26, h: 14, khung: [100, 60, 50, 50], mau: '#8ab048', sang: '#d0f080', ai: 'can', tam: 56, duoi: 50, gong: 0.5, lao: 180, dai: 0.35, sau: 0.8,
  ve(B, m, s) { const g = G_(s); for (let i = 4; i >= 0; i--) { const co = Math.sin(s.t * 7 - i) * (s.di ? 4 : 1.4); B.elip(10 - i * 8, -7 - Math.max(0, co) - (i === 0 ? g * 9 : 0), 7 - i * 0.6, 6 - i * 0.6, i % 2 ? '#3c4c20' : '#56682c'); } B.elip(14, -9 - g * 9, 5, 5, '#701828').elip(14, -9 - g * 9, 2.4, 2.4, '#200408'); B.diem(9, -15 - g * 9, mat(s, '#d8f080'), 3, 3); } });
Q(85, { ten: 'Đom Đóm Lửa', lop: 'bay', w: 18, h: 16, khung: [80, 80, 40, 56], mau: '#d8ff60', sang: '#fffff0', ai: 'bayBo', tocDo: 70, v: 240, gong: 0.55,
  ve(B, m, s) { const g = G_(s), y = -16 + Math.sin(s.t * 6) * 2, vo = Math.sin(s.t * 40) * 4; for (const d of [-1, 1]) B.elip(-2 + d * 3, y - 10 + vo * d, 10, 4, '#c8e8f0'); B.elip(-8, y + 2, 9 + g * 3, 8 + g * 3, '#d8ff50').elip(-8, y + 2, 5, 4, '#fffff0').elip(3, y, 7, 6, '#382818').elip(11, y - 2, 5, 5, '#584028').xuong(12, y - 6, 17, y - 13, 0.6, 0.4, '#584028'); B.diem(11, y - 4, mat(s, '#ffb030'), 3, 3); } });
Q(86, { ten: 'Tràm Ma', lop: 'xa', w: 24, h: 36, khung: [110, 120, 55, 108], mau: '#a89878', sang: '#e8e0c0', ai: 'banXa', dungYen: true, tam: 205, gong: 0.85, nhip: 2.6, so: 3, v: 115, toe: 0.3,
  ve(B, m, s) { const g = G_(s), l = Math.sin(s.t * 1.6) * 2; for (const x of [-12, 0, 12]) B.xuong(x * 0.4, -12, x, -1, 4, 2, '#584830'); B.xuong(0, -10, l, -48, 9, 7, '#b8a888').xuong(-3, -20, l - 4, -44, 1, 1, '#786848'); for (const [x, y, r] of [[-20, -62, 11], [0, -74, 14], [20, -60, 11], [2, -56, 12]]) B.elip(l + x, y - g * 3, r, r * 0.8, '#3c6a30').elip(l + x - 3, y - 3 - g * 3, r * 0.5, r * 0.35, '#6a9a48'); B.xuong(l - 6, -30, l - 22, -40 - g * 12, 2.6, 1, '#b8a888').xuong(l + 6, -32, l + 22, -42 - g * 12, 2.6, 1, '#b8a888'); haiMat(B, s, l - 5, -34, '#201408', 8); B.elip(l + 1, -24, 4, 3 + g * 3, '#201408'); } });
Q(87, { ten: 'Gạch Nung', lop: 'nang', w: 30, h: 34, khung: [130, 100, 62, 90], mau: '#e07848', sang: '#ffb888', ai: 'can', tam: 44, duoi: 28, gong: 0.8, dai: 0.4, sau: 1.2,
  ve(B, m, s) { const g = G_(s), d = s.st === 'danh', c = s.di ? Math.sin(s.buoc * 5) * 4 : 0; const gach = (x, y, w, h) => B.da([[x, y], [x + w, y], [x + w, y + h], [x, y + h]], '#b85430').xuong(x + 1, y + 1.5, x + w - 1, y + 1.5, 1, 1, '#e8905c'); gach(-18 - c, -14, 14, 13); gach(4 + c, -14, 14, 13); gach(-20, -30, 20, 15); gach(1, -30, 19, 15); gach(-17, -46, 34, 15); gach(-10, -62 - g * 4, 22, 15); haiMat(B, s, -4, -57 - g * 4, '#ffe060', 9); gach(d ? 22 : 18 - g * 6, d ? -28 : -44 - g * 18, 16, 14); gach(-34, -42, 14, 14); } });
Q(88, { ten: 'Dơi Tháp', lop: 'bay', w: 22, h: 16, khung: [110, 80, 55, 56], mau: '#b87860', sang: '#ffc8a8', ai: 'bayBo', tocDo: 78, v: 250, gong: 0.5,
  ve(B, m, s) { const vo = Math.sin(s.t * 14) * 12, y = -18; for (const d of [-1, 1]) B.da([[d * 6, y - 4], [d * 22, y - 16 + vo], [d * 34, y - 8 + vo], [d * 26, y - 2 + vo * 0.6], [d * 20, y + 4 + vo * 0.4], [d * 14, y], [d * 6, y + 6]], '#5a2c24'); B.elip(0, y, 9, 10, '#8a4c3c').da([[-8, y - 6], [-7, y - 18], [-2, y - 9]], '#8a4c3c').da([[8, y - 6], [7, y - 18], [2, y - 9]], '#8a4c3c'); haiMat(B, s, -5, y - 5, '#ffe860', 7); B.da([[-3, y + 3], [-1, y + 8], [1, y + 3], [3, y + 8], [4, y + 3]], '#fff8f0'); } });
Q(89, { ten: 'Vũ Nữ Đá', lop: 'vua', w: 18, h: 36, khung: [140, 120, 70, 108], mau: '#d8a888', sang: '#ffe0c8', ai: 'can', tam: 50, duoi: 52, gong: 0.55, dai: 0.3, sau: 0.9,
  ve(B, m, s) { const g = G_(s), d = s.st === 'danh', q = Math.sin(s.t * (d ? 14 : 3)); chan(B, s, 6, 24, '#a87058'); B.da([[-12, -28], [12, -28], [18, -10], [0, -18], [-18, -10]], '#c04830').xuong(0, -26, q * 2, -48, 6, 8, '#c89078').elip(q * 3, -60, 8, 9, '#d8a888').da([[q * 3 - 10, -64], [q * 3, -84], [q * 3 + 10, -64]], '#e0b24c'); haiMat(B, s, q * 3 - 3, -61, '#381810', 5); for (const k of [-1, 1]) { const x = k * (20 + (d ? 8 : 0)), y = -48 - k * q * 10 - g * 10; B.xuong(k * 7, -44, x * 0.6, -36, 3, 2.6, '#c89078').xuong(x * 0.6, -36, x, y, 2.6, 2, '#c89078').elip(x, y, 4, 4, '#e0b24c'); } } });
Q(90, { ten: 'Cua Đồng', lop: 'nhe', w: 28, h: 18, khung: [100, 70, 50, 58], mau: '#c86838', sang: '#ffa878', ai: 'can', tam: 60, duoi: 56, gong: 0.55, lao: 170, dai: 0.35, sau: 0.9,
  ve(B, m, s) { const g = G_(s), d = s.st === 'danh'; for (const k of [-1, 1]) for (let i = 0; i < 3; i++) { const x = k * (10 + i * 5), c = s.di ? Math.sin(s.t * 16 + i + k) * 3 : 0; B.xuong(k * (6 + i * 3), -10, x + c, -15, 2, 1.6, '#8a3c18').xuong(x + c, -15, x + k * 4 + c, -1, 1.6, 0.8, '#8a3c18'); } B.elip(0, -13, 17, 10, '#a85428').elip(-3, -16, 9, 5, '#d8783c'); for (const k of [-1, 1]) { const x = k * (20 + (d ? 6 : 0)), y = -18 - g * 14; B.xuong(k * 12, -14, x, y, 3, 2.6, '#a85428').elip(x, y - 3, 6, 5, '#d8783c').da([[x, y - 6], [x + k * 8, y - 12 - g * 3], [x + k * 5, y - 3]], '#d8783c'); } for (const x of [-4, 5]) { B.xuong(x, -20, x, -27, 1.2, 1.2, '#8a3c18'); B.diem(x - 1, -30, mat(s, '#180800'), 3, 3); } } });
Q(91, { ten: 'Rối Nước', lop: 'xa', w: 22, h: 34, khung: [100, 110, 50, 96], mau: '#f0c878', sang: '#fff0c0', ai: 'banXa', tam: 195, gong: 0.75, nhip: 2.4, v: 135, nem: true, kieuDan: 'da',
  ve(B, m, s) { const g = G_(s), n = Math.sin(s.t * 3) * 3; B.elip(0, -3, 18, 4, '#80c8e0').elip(n, -20, 12, 15, '#c0342c').xuong(n - 10, -22, n + 10, -22, 2.4, 2.4, '#e8c547').elip(n, -42, 11, 11, '#f4d8b0').elip(n, -53, 5, 6, '#201410').elip(n - 6, -40, 2.4, 1.8, '#ff8a80').elip(n + 8, -40, 2.4, 1.8, '#ff8a80'); haiMat(B, s, n - 2, -45, '#201008', 7); B.xuong(n - 2, -37, n + 6, -37, 0.8, 0.8, '#a82820').xuong(n - 8, -28, n - 20, -34 + n, 2.6, 2, '#f4d8b0').xuong(n + 8, -28, n + 22 - g * 14, -38 - g * 18, 2.6, 2, '#f4d8b0'); if (s.st === 'gong') B.elip(n + 22 - g * 14, -42 - g * 18, 4 + g * 3, 4 + g * 3, '#60c8ff'); } });
Q(92, { ten: 'Cò Ma', lop: 'bay', w: 22, h: 24, khung: [120, 100, 60, 72], mau: '#e8f0f8', sang: '#ffffff', ai: 'bayBo', tocDo: 60, v: 265, gong: 0.75,
  ve(B, m, s) { const g = G_(s), vo = Math.sin(s.t * 8) * 14, y = -22; B.da([[-4, y - 4], [-30, y - 14 - vo], [-10, y + 4]], '#b8c8d8').elip(0, y, 13, 8, '#e8f0f8').xuong(-6, y + 6, -16, y + 20, 0.9, 0.7, '#d89030').xuong(0, y + 6, -8, y + 22, 0.9, 0.7, '#d89030').xuong(8, y - 3, 13 - g * 6, y - 16, 3, 2.4, '#e8f0f8').elip(15 - g * 6, y - 19, 5, 4.4, '#f8fcff').da([[19 - g * 6, y - 20], [34 - g * 6, y - 16 + g * 4], [18 - g * 6, y - 16]], '#f0a830').da([[0, y - 3], [-14, y - 24 + vo], [10, y + 2]], '#f8fcff'); B.diem(15 - g * 6, y - 21, mat(s, '#101828'), 3, 3); } });
Q(93, { ten: 'Thỏ Đêm', lop: 'nhe', w: 20, h: 24, khung: [80, 100, 40, 86], mau: '#c8c0f8', sang: '#f0e8ff', ai: 'vo', tam: 150, gong: 0.4, nhay: 280,
  ve(B, m, s) { const g = G_(s), y = -14 + g * 4, tai = m.dat ? 0 : 8; for (const x of [2, 9]) B.xuong(x, y - 14, x - 4 - tai, y - 30 + tai + g * 6, 3.4, 2, '#b0a8e0').xuong(x, y - 15, x - 3 - tai * 0.8, y - 27 + tai + g * 6, 1.4, 0.8, '#ffb0c8'); B.elip(-4, y, 13, 11 - g * 2, '#9890c8').elip(-16, y - 2, 4, 4, '#f4f0ff').elip(7, y - 8, 9, 8.5, '#c0b8f0'); for (const x of [-8, 6]) B.elip(x, -2, 6, 2.6, '#d8d0ff'); haiMat(B, s, 6, y - 11, '#ff2850', 6); } });
Q(94, { ten: 'Chuột Mực', lop: 'nhe', w: 28, h: 16, khung: [110, 60, 55, 48], mau: '#8878b8', sang: '#c8b8f0', ai: 'can', tam: 72, duoi: 76, gong: 0.4, lao: 215, dai: 0.3, sau: 0.6,
  ve(B, m, s) { const g = G_(s), c = s.di || s.st === 'danh' ? Math.sin(s.t * 20) * 5 : 0, y = -10 + g * 3; B.xuong(-14, y, -30, y - 6 + Math.sin(s.t * 8) * 4, 2, 1, '#d890a0').xuong(-30, y - 6 + Math.sin(s.t * 8) * 4, -40, y - 14, 1, 0.5, '#d890a0'); for (const [x, p] of [[-8, c], [8, -c]]) B.xuong(x, y + 3, x + p, -1, 2.4, 1.6, '#382858'); B.elip(-2, y, 15, 8, '#4c3c78').elip(13, y - 3, 8, 6, '#604c90').da([[18, y - 6], [27, y - 1], [18, y + 1]], '#604c90').elip(9, y - 10, 4.5, 5, '#7860a8').elip(9, y - 10, 2.2, 2.6, '#d890a0').elip(27, y - 1, 1.6, 1.6, '#ffb0c0'); B.diem(15, y - 6, mat(s, '#ff5070'), 3, 3); } });
Q(95, { ten: 'Cuội Ma', lop: 'vua', w: 20, h: 36, khung: [140, 110, 68, 100], mau: '#a0d8b0', sang: '#e0fff0', ai: 'can', tam: 52, duoi: 42, gong: 0.6, dai: 0.3, sau: 1,
  ve(B, m, s) { const g = G_(s), d = s.st === 'danh'; chan(B, s, 6, 22, '#2c4c48'); B.xuong(0, -22, 0, -46, 9, 9, '#48786c').xuong(-9, -26, 9, -26, 3, 3, '#e0b24c').elip(2, -57, 9, 9, '#c8e8d8').da([[-9, -60], [2, -70], [13, -60]], '#705838'); haiMat(B, s, 3, -58, '#10241c', 5); B.elip(-18, -40, 11, 11, '#5a9a48').elip(-20, -44, 6, 5, '#88c860').xuong(-18, -30, -6, -36, 2, 2, '#705838'); vuKhiDai(B, d ? 22 : 2 - g * 10, d ? -30 : -44 - g * 10, d ? 0.6 : -1.9 - g * 0.4, 26, '#705838', (p) => B.da([p(18, -2), p(26, -2), p(30, 11), p(16, 12)], '#d0d8e8')); } });

// ---------- 5 trùm ----------
const gaoThet = (m, chu, mau) => IK.chu(m.x, m.y - m.h - 30, chu, mau, 14);
const duoiTheo = (v, cach) => (m, dt, c) => { if (c.xa > cach) m.x = trongA(m, m.x + m.dir * v * dt, m.w / 2); };
const giuXa = (v, gan, xa) => (m, dt, c) => { if (c.xa < gan) m.x = trongA(m, m.x - m.dir * v * dt, 30); else if (c.xa > xa) m.x = trongA(m, m.x + m.dir * v * dt, 30); };
const quetGan = (ten, rong, cao, tieng) => ({ ten, gd: 1, bao: 0.7, dai: 0.32, nghi: 1.1, khoiDong(m) { IK.bao({ x: m.dir > 0 ? m.x : m.x - rong, y: m.A.san - cao, w: rong, h: cao, t: 0.7 }); }, danh() { IK.Am.phat(tieng); IK.rungMan(4); }, buoc(m) { TC.cham(m, m.x + m.dir * (rong / 2 + 2), m.A.san, rong - 4, cao, m.dmgNang); } });
const quat = (ten, tieng, n2, n1, toe, v, mau, cao, them = {}) => ({ ten, gd: 1, bao: 0.7, dai: 0.5, nghi: 1.1, danh(m) { IK.Am.phat(tieng); banQuat(m, { n: m.gd === 2 ? n2 : n1, toe, v, mau, y: m.y - cao, ...them }); } });
const vong = (ten, tieng, n2, n1, v, mau) => ({ ten, gd: 1, bao: 0.8, dai: 0.4, nghi: 1.2, danh(m) { IK.Am.phat(tieng); vongDan(m, m.gd === 2 ? n2 : n1, v, mau); } });

T('tuongNo', { ten: 'Tướng Nỏ Ma', w: 50, h: 92, khung: [280, 230, 140, 212], mau: '#e8c060', sang: '#fff4b0', ai: giuXa(44, 110, 210),
  don: [quat('lienNo', 'cungBan', 7, 4, 0.1, 210, '#f0d890', 56, { kieu: 'ten' }), quetGan('chem', 108, 50, 'vungNang'), lao('xong', { v: 340, cao: 56 }),
    muaRoi('muaTenT', 8, '#d8b860'), chuoiCot('cocDong', { n: 7, cao: 50, hieu: hieuMau('#e0c070', 'manh') }), goiBay('goiLinh', 81, { gd: 2, toiDa: 2 }), vong('tronTen', 'cungBan', 18, 12, 140, '#f0d890')],
  khiGD2(m) { gaoThet(m, 'Giương nỏ!', '#ffe080'); },
  ve(B, m, s) {
    const g = G_(s), t = s.t, gd2 = m.gd === 2, c = s.di ? Math.sin(t * 6) * 8 : 0, giap = gd2 ? '#a8481c' : '#8a7030';
    for (const [x, p] of [[-12, -c], [12, c]]) B.xuong(x, -40, x + p, -6, 10, 8, '#3c2c14').elip(x + p + 4, -5, 10, 5, '#584020');
    B.da([[-22, -38], [-40 - Math.sin(t * 3) * 4, -8], [-6, -30]], '#801c20').da([[-20, -40], [-26, -84], [26, -84], [20, -40]], giap);
    for (let i = 0; i < 4; i++) for (let j = 0; j < 3; j++) B.elip(-14 + j * 14, -76 + i * 10, 6, 4, '#c8a848');
    B.xuong(-24, -44, 24, -44, 5, 5, '#c0342c').elip(-26, -80, 12, 9, '#c8a848').elip(26, -80, 12, 9, '#c8a848').elip(2, -100, 14, 14, '#b8d8c8').da([[-16, -104], [2, -128], [20, -104]], '#c8a848').xuong(2, -126, -10 - Math.sin(t * 5) * 4, -134, 4, 1, '#d8342c');
    for (const x of [-4, 8]) B.diem(x, -102, mat(s, gd2 ? '#ff6020' : '#203028'), 4, 4);
    const nx = 34 + (s.st === 'danh' ? 8 : -g * 10), ny = -66 - g * 6;
    B.xuong(16, -68, nx, ny, 7, 5, giap).xuong(nx - 14, ny, nx + 30, ny, 5, 4, '#6a4428').xuong(nx + 18, ny - 28, nx + 24, ny, 3, 3, '#e0b24c').xuong(nx + 24, ny, nx + 18, ny + 28, 3, 3, '#e0b24c').xuong(nx + 18, ny - 28, nx - 4 - g * 6, ny, 0.8, 0.8, '#fff8e0').xuong(nx + 18, ny + 28, nx - 4 - g * 6, ny, 0.8, 0.8, '#fff8e0').da([[nx + 30, ny - 4], [nx + 42, ny], [nx + 30, ny + 4]], '#f0f4ff');
  } });
T('tranThan', { ten: 'Trăn Thần', w: 100, h: 60, khung: [320, 200, 160, 176], mau: '#a8d850', sang: '#e8ff90', ai: duoiTheo(40, 120),
  don: [lao('truonT', { v: 350, cao: 46 }), quetGan('quatDuoi', 118, 40, 'vungNang'), quat('phunNocT', 'thoi', 7, 5, 0.15, 150, '#a8e040', 62, { r: 5 }),
    muaRoi('quaRung', 6, '#6a9a30', { gd: 2 }), chuoiCot('reNhon', { n: 7, cao: 54, hieu: hieuMau('#8ac048', 'la') }), dapNhay('quanMinh', { nghi: 1.2 }), goiBay('goiDia', 84, { gd: 2, toiDa: 2 })],
  khiGD2(m) { gaoThet(m, 'Trăn lột xác!', '#d0ff70'); },
  ve(B, m, s) {
    const g = G_(s), t = s.t, gd2 = m.gd === 2, than = gd2 ? '#7a9a30' : '#4a6a28', bung = gd2 ? '#e8d860' : '#c8c870';
    for (let i = 11; i >= 0; i--) {
      const x = 16 - i * 11, y = -16 - Math.abs(Math.sin(t * 3 + i * 0.6)) * (i < 7 ? 8 : 4), r = 17 - i * 0.9;
      B.elip(x, y, r, r, i % 2 ? than : '#5a7c30').elip(x, y + r * 0.55, r * 0.7, r * 0.32, bung).elip(x - 1, y - r * 0.5, r * 0.4, r * 0.3, '#2c3c14');
    }
    const hx = 56 + (s.st === 'danh' ? 14 : -g * 14), hy = -52 - g * 12 + Math.sin(t * 2.6) * 3;
    B.xuong(18, -18, 38, -44, 16, 13, than).xuong(38, -44, hx, hy, 13, 12, than).elip(hx + 8, hy, 21, 14, than).elip(hx + 4, hy - 8, 13, 6, '#6a9038');
    const ha = ban(s) ? 6 + g * 10 : 2;
    B.da([[hx + 8, hy + 4], [hx + 32, hy + 2 + ha], [hx + 24, hy + 10 + ha], [hx + 4, hy + 12]], bung).xuong(hx + 28, hy + 3, hx + 44, hy + 3 + Math.sin(t * 16) * 3, 1.2, 0.8, '#e83850').da([[hx + 18, hy + 3], [hx + 21, hy + 11], [hx + 24, hy + 3]], '#ffffff');
    B.elip(hx + 10, hy - 6, 6, 5, '#ffe040').diem(hx + 10, hy - 10, mat(s, '#281800'), 2, 8);
  } });
T('tuongDa', { ten: 'Hộ Pháp Đá', w: 72, h: 100, khung: [290, 240, 145, 222], mau: '#e89870', sang: '#ffd0b0', ai: duoiTheo(30, 90),
  don: [quetGan('tatDa', 116, 58, 'vungNang'), dapNhay('dapThap', { nghi: 1.3 }), chuoiCot('gachTroi', { n: 7, cao: 60, hieu: hieuMau('#e07848', 'manh') }),
    muaRoi('gachRoi', 7, '#c06038'), vong('tronDa', 'gam', 14, 9, 105, '#ffb890'),
    { ten: 'chanDong', gd: 2, bao: 0.9, dai: 0.4, nghi: 1.4, danh(m) { IK.Am.phat('gam'); IK.rungMan(8); TC.song(m, m.x, 170); TC.song(m, m.x, -170); } }],
  khiGD2(m) { gaoThet(m, 'Đá nứt, mắt cháy!', '#ffb080'); },
  ve(B, m, s) {
    const g = s.st === 'gong' ? em(s.k * 1.4) : 0, d = s.st === 'danh', t = s.t, gd2 = m.gd === 2, c = s.di ? Math.sin(t * 5) * 7 : 0;
    const da = gd2 ? '#a85438' : '#b87458', toi = '#7a4434';
    for (const [x, p] of [[-24, -c], [24, c]]) B.xuong(x, -42, x + p, -8, 17, 14, toi).elip(x + p + 4, -7, 17, 8, da);
    B.da([[-34, -38], [-40, -86], [-16, -96], [16, -96], [40, -86], [34, -38]], da).da([[-20, -80], [0, -88], [20, -80], [0, -52]], '#d89070').xuong(-32, -44, 32, -44, 6, 6, '#e0b24c').da([[-10, -44], [0, -14], [10, -44]], '#c04830');
    if (gd2) for (const [x, y] of [[-22, -70], [18, -60], [-8, -52]]) B.xuong(x, y, x + 8, y + 10, 1.4, 1, '#ffb040').xuong(x + 8, y + 10, x + 3, y + 18, 1, 0.6, '#ffb040');
    B.elip(0, -112, 20, 18, da).da([[-22, -122], [-14, -144], [-6, -128], [0, -150], [6, -128], [14, -144], [22, -122]], '#e0b24c').elip(0, -103, 11, 5, toi);
    for (const x of [-11, 5]) B.diem(x, -116, mat(s, gd2 ? '#ffd040' : '#301810'), 6, 4);
    for (const k of [-1, 1]) { const x = k === 1 ? (d ? 70 : 50 - g * 16) : -50, y = k === 1 ? (d ? -40 : -58 - g * 56) : -46 + Math.sin(t * 2) * 3; B.xuong(k * 36, -82, x, y, 13, 11, da).elip(x, y, 15, 15, toi).elip(x - 3, y - 4, 7, 6, da); }
  } });
T('bachTuoc', { ten: 'Bạch Tuộc Mực', w: 90, h: 88, khung: [300, 230, 150, 212], mau: '#c870d8', sang: '#f0b8ff', ai: duoiTheo(36, 130),
  don: [quetGan('quatVoi', 124, 46, 'vungNang'), quat('phunMuc', 'nuoc', 9, 6, 0.16, 130, '#3c2070', 50, { r: 7 }), chuoiCot('voiMoc', { n: 8, cao: 66, hieu: hieuMau('#a860c0', 'muc') }),
    vong('bongBong', 'nuoc', 15, 10, 95, '#b0e0ff'), dapNhay('dapNuoc', { nghi: 1.2 }), muaRoi('gheVo', 6, '#8a6038', { gd: 2 }), goiBay('goiCua', 90, { gd: 2, toiDa: 2 })],
  khiGD2(m) { gaoThet(m, 'Mực đặc cả sông!', '#e0a0ff'); },
  ve(B, m, s) {
    const g = G_(s), t = s.t, gd2 = m.gd === 2, da = gd2 ? '#7a2890' : '#8a3ca0';
    for (let i = 0; i < 8; i++) {
      let x = -28 + i * 8, y = -34;
      const k = i < 4 ? -1 : 1, lan = i < 4 ? 3 - i : i - 4;
      for (let j = 1; j <= 4; j++) { const nx = x + k * (6 + lan * 4) + Math.sin(t * 3 + i + j) * 5, ny = j === 4 && lan > 1 ? -12 - Math.sin(t * 4 + i) * 10 - g * 20 : -34 + j * 8 + Math.sin(t * 5 + i * 2 + j) * 2; B.xuong(x, y, nx, ny, 9 - j * 1.6, 8 - j * 1.6, i % 2 ? da : '#6a2c80').elip(nx, ny + 2, 1.6, 1.6, '#f0b8d8'); x = nx; y = ny; }
    }
    const hy = -68 - g * 6 + Math.sin(t * 2) * 3;
    B.elip(0, hy, 38 + g * 4, 34 + g * 3, da).elip(-10, hy - 16, 18, 10, '#b060c8').da([[-30, hy - 20], [-44, hy - 38], [-18, hy - 30]], da).da([[30, hy - 20], [44, hy - 38], [18, hy - 30]], da);
    for (const x of [-4, 24]) B.elip(x, hy + 4, 11, 12, '#fff8d0').diem(x + 1, hy - 1, mat(s, gd2 ? '#ff2870' : '#200830'), 6, 10);
    B.elip(12, hy + 22, 6 + g * 4, 4 + g * 5, '#280838');
  } });
T('chuotChua', { ten: 'Chuột Chúa Gặm Trăng', w: 80, h: 80, khung: [300, 220, 150, 200], mau: '#a898e8', sang: '#e8e0ff', ai: duoiTheo(62, 100),
  don: [lao('phong', { v: 390, cao: 50 }), dapNhay('nhayTrang', { nghi: 1 }), quetGan('quatDuoiC', 110, 34, 'vung'), quat('namTrang', 'thoi', 8, 5, 0.18, 165, '#fff0a0', 50, { r: 7 }),
    muaRoi('trangVo', 8, '#f0e8a0'), vong('rangNhon', 'gam', 16, 10, 125, '#fff4c0'), goiBay('goiChuot', 94, { gd: 2, toiDa: 3 })],
  khiGD2(m) { gaoThet(m, 'Ta nuốt cả trăng!', '#fff0a0'); },
  ve(B, m, s) {
    const g = G_(s), t = s.t, gd2 = m.gd === 2, c = s.di || s.st === 'danh' ? Math.sin(t * 13) * 10 : 0, long = gd2 ? '#5c3c90' : '#544880';
    let x = -40, y = -30;
    for (let i = 1; i <= 6; i++) { const nx = x - 14, ny = -30 - Math.sin(t * 4 + i * 0.7) * 12 - i * 3; B.xuong(x, y, nx, ny, 7 - i, 6 - i, '#d890a8'); x = nx; y = ny; }
    for (const [fx, p] of [[-28, c], [18, -c]]) B.xuong(fx, -28, fx + p, -5, 9, 6, '#342c58').elip(fx + p + 4, -4, 9, 4, '#d890a8');
    B.elip(-8, -40, 42, 30, long).elip(-16, -54, 22, 12, '#7868a8').elip(2, -26, 24, 12, '#b0a0d0');
    const hx = 36 + (s.st === 'danh' ? 10 : -g * 8), hy = -52 - g * 6;
    B.elip(hx, hy, 22, 19, long).da([[hx + 10, hy - 12], [hx + 40, hy + 4], [hx + 12, hy + 14]], long).elip(hx + 40, hy + 4, 4, 4, '#ff90b0');
    for (const d of [-14, 4]) B.elip(hx + d, hy - 22, 12, 13, long).elip(hx + d, hy - 22, 7, 8, '#d890a8');
    const ha = ban(s) ? 4 + g * 8 : 2;
    B.da([[hx + 24, hy + 9], [hx + 27, hy + 18 + ha], [hx + 31, hy + 10]], '#fff8d0').da([[hx + 31, hy + 10], [hx + 35, hy + 17 + ha], [hx + 37, hy + 8]], '#fff8d0');
    for (const [a, b] of [[30, -10], [34, 4], [30, 16]]) B.xuong(hx + 30, hy + 4, hx + 30 + a, hy + 4 + b + Math.sin(t * 7 + b), 0.7, 0.4, '#f0e8ff');
    for (const d of [-2, 13]) B.elip(hx + d, hy - 6, 5, 5, gd2 ? '#ffe040' : '#ff6080').diem(hx + d, hy - 8, '#200010', 2, 4);
    B.elip(hx - 30, hy + 30, 13, 13, '#fff4b0').elip(hx - 24, hy + 25, 8, 8, long);
  } });
IK.themGam({ tuongNo: [130, 1.1, 'square', 0.7, 900], tranThan: [95, 1.6, 'sawtooth', 2.2, 2600], tuongDa: [58, 1.5, 'square', 0.4, 260], bachTuoc: [190, 1.4, 'sine', 3, 800], chuotChua: [610, 0.9, 'sawtooth', 1.4, 4200] });

// ---------- cảnh chết, ra mắt, đổi giai đoạn: mỗi con một kiểu ----------
const CQ = IK.CHET_Q, CT = IK.CHET_R;
const vun = (c, cot, hang, o) => c.luoi(cot, hang, (i, j, n, u, v) => o(c.k(0.1, 1), u, v, c.r(n), n));
const no = (c, mau, t) => { for (let i = 0; i < 3; i++) { const k = c.k(t + i * 0.1, t + i * 0.1 + 0.4); if (k > 0 && k < 1) c.vong(mau, 0, c.cy, k * c.W * 1.6, k * c.H, 3 * (1 - k), 1 - k); } };
// lính nỏ: tên găm tứ phía
CQ[81] = (c) => { c.nga(-em(c.k(0.1, 0.45)) * 1.5, { a: c.mo(0.8) }); for (let i = 0; i < 8; i++) { const k = c.k(0.1 + i * 0.04, 0.7), a = c.r(i) * 7; if (k > 0) c.net('#f0d890', 1.4, [[Math.cos(a) * 60 * k, c.cy + Math.sin(a) * 40 * k], [Math.cos(a) * (60 * k + 9), c.cy + Math.sin(a) * (40 * k + 6)]], c.mo(0.6)); } };
CQ[82] = (c) => { c.ve({ y: -50 * Math.sin(PI * c.k(0, 0.6)), r: -c.p * 14, a: 1 - c.k(0.5, 0.65) }); for (let i = 0; i < 16; i++) { const k = c.k(0.45, 1); if (k > 0) c.o(i % 3 ? '#f4e8d0' : '#d8342c', (c.r(i) - 0.5) * 70 * k + Math.sin(k * 9 + i) * 5, c.cy - 30 * c.r(i + 2) + k * k * 40, 5, 2.4, 1 - k); } };
CQ[83] = (c) => { c.ve({ a: c.mo(0.6), sy: 1 - c.k(0.45, 0.9) * 0.4 }); const k = c.k(0.05, 0.6); c.vong('#f0e0a0', 10 + 70 * k, c.san - 14, 12, 14, 3, c.mo(0.8)); c.bui(0.5, 20, c.W); };
CQ[84] = (c) => { c.ep(1 + c.k(0, 0.6) * 1.2, 1 - c.k(0, 0.6) * 0.85, { a: c.mo(0.7) }); for (let i = 0; i < 6; i++) { const k = c.k(0.3, 1); if (k > 0) c.tron('#701828', (i - 2.5) * 12 * (1 + k), c.san - 2 - 14 * Math.sin(PI * k) * c.r(i), 3 * (1 - k)); } };
CQ[85] = (c) => { c.ve({ a: 1 - c.k(0.1, 0.3) }); c.tron('#d8ff50', 0, c.cy, 26 * Math.sin(PI * c.k(0, 0.5)), c.mo(0.3)); for (let i = 0; i < 14; i++) { const k = c.k(0.2, 1); if (k > 0) { const a = i * 0.45; c.tron('#fffff0', Math.cos(a + k * 3) * 36 * k, c.cy + Math.sin(a + k * 3) * 36 * k - 20 * k, 2, (1 - k) * (0.5 + 0.5 * Math.sin(c.p * 40 + i))); } } };
CQ[86] = (c) => { vun(c, 1, 4, (k, u, v) => ({ x: (v - 0.4) * 70 * k * k, y: (1 - v) * c.H * k * k * 0.8, r: (0.8 - v) * 1.8 * k, a: c.mo(0.75) })); for (let i = 0; i < 18; i++) { const k = c.k(c.r(i) * 0.3, 1); if (k > 0) c.o('#6a9a48', (c.r(i + 3) - 0.5) * 80 + Math.sin(k * 7 + i) * 8, c.cy - 34 + k * 62, 4, 3, c.mo(0.7)); } };
CQ[87] = (c) => { vun(c, 3, 5, (k, u, v, r) => { const q = c.k((1 - v) * 0.35, (1 - v) * 0.35 + 0.5); return { x: (u - 0.5) * 30 * q * (1 + r), y: (1 - v) * c.H * q * q, r: (r - 0.5) * 2.4 * q, a: c.mo(0.8) }; }); c.bui(0.45, c.H * 0.4, c.W * 1.3); };
CQ[88] = (c) => { c.ve({ y: (c.san - c.cy) * c.k(0.1, 0.6) ** 2, r: PI * c.k(0, 0.4), sx: 1 - c.k(0.2, 0.6) * 0.5, a: c.mo(0.7) }); c.ban(14, ['#5a2c24', '#ffc8a8'], 0.55, 0, c.san - 3, { v: 45, nang: 90 }); };
CQ[89] = (c) => { c.ve({ sx: Math.cos(c.k(0, 0.6) * 14), a: 1 - c.k(0.55, 0.65) }); if (c.p > 0.55) vun(c, 3, 5, (q, u, v, r) => { const k = c.k(0.55, 1); return { x: (u - 0.5) * 60 * k, y: (1 - v) * c.H * k * k, r: (r - 0.5) * 5 * k, a: 1 - k }; }); no(c, '#e0b24c', 0.4); };
CQ[90] = (c) => { c.ve({ r: PI * em(c.k(0.05, 0.4)), y: -26 * Math.sin(PI * c.k(0.05, 0.4)), a: c.mo() }); for (let i = 0; i < 5; i++) { const k = c.k(0.45 + i * 0.06, 1); if (k > 0) c.vong('#e0f4ff', (i - 2) * 8, c.san - 20 - k * 30, 3 + i % 2, 3 + i % 2, 1, 1 - k); } };
CQ[91] = (c) => { const k = c.k(0.25, 0.9); c.xen([[-300, -300], [300, -300], [300, c.san], [-300, c.san]], () => c.ve({ y: c.H * 1.1 * k, x: Math.sin(c.p * 20) * 4, r: Math.sin(c.p * 14) * 0.3 })); for (let i = 0; i < 3; i++) c.vong('#80c8e0', 0, c.san - 1, 10 + 40 * ((c.p * 2 + i / 3) % 1), 5, 1.6, c.mo(0.7)); };
CQ[92] = (c) => { c.ve({ x: 40 * c.k(0.2, 1), y: -90 * c.k(0.2, 1) ** 2, a: 1 - c.k(0.3, 0.8), mau: '#ffffff', pha: c.k(0, 0.3) }); for (let i = 0; i < 9; i++) { const k = c.k(0.15, 1); if (k > 0) c.o('#f8fcff', (c.r(i) - 0.5) * 60 + Math.sin(k * 6 + i * 2) * 10, c.cy - 16 + k * (c.san - c.cy + 14), 8, 2.4, c.mo(0.75)); } };
CQ[93] = (c) => { for (let i = 0; i < 3; i++) c.ve({ x: (i - 1) * 40 * em(c.k(0.1, 0.8)), y: -20 * Math.sin(PI * c.k(0.1, 0.8)), a: (i === 1 ? 1 - c.k(0.2, 0.4) : 0.55 * c.mo(0.3)), mau: '#e8e0ff', pha: 0.7 }); c.ban(14, ['#fff4b0', '#c8c0f8'], 0.5, 0, c.cy, { v: 55, nang: -40, den: 1 }); };
CQ[94] = (c) => { const k = c.k(0.2, 0.8); c.ve({ sx: 1 - k * 0.3, sy: 1 - k, a: 1 - k }); c.tron('#2c1c58', 0, c.san - 1, c.W * (0.2 + k * 0.8), c.mo(0.8), 4); for (let i = 0; i < 4; i++) { const q = c.k(0.3 + i * 0.1, 1); if (q > 0) c.o('#4c3c78', (i - 1.5) * 34 * q, c.san - 5, 6, 3, 1 - q); } };
CQ[95] = (c) => { c.ve({ a: c.mo(0.3), y: -30 * c.k(0.3, 1), mau: '#e0fff0', pha: c.k(0.1, 0.5) }); const k = c.k(0.1, 1); c.tron('#fff4b0', 0, c.cy - 30 - 50 * k, 9, c.mo(0.7)); c.ban(16, ['#5a9a48', '#88c860'], 0.3, -18, c.cy - 8, { v: 50, nang: 70, den: 1 }); };
CT.tuongNo = (c) => { c.nga(-em(c.k(0.2, 0.55)) * 1.4, { a: c.mo(0.85) }); c.bui(0.55, -c.H * 0.5, c.W * 1.6); for (let i = 0; i < 22; i++) { const k = c.k(0.05 + c.r(i) * 0.4, 0.55 + c.r(i) * 0.4); if (k > 0 && k < 1) { const x = (c.r(i + 3) - 0.5) * 220, y = c.san - 170 * (1 - k); c.net('#f0d890', 1.6, [[x, y], [x - 4, y - 16]]); } } no(c, '#ffe080', 0.6); };
CT.tranThan = (c) => { vun(c, 10, 1, (q, u) => { const k = c.k((1 - u) * 0.4, (1 - u) * 0.4 + 0.5); return { y: Math.sin(u * 12 + c.p * 20) * 16 * (1 - k) + 10 * k, x: Math.cos(u * 9) * 30 * k, sx: 1 - k, sy: 1 - k, a: 1 - k }; }); c.ban(44, ['#a8d850', '#e8ff90'], 0.2, 0, c.cy, { v: 90, nang: -40, den: 1 }); no(c, '#d0ff70', 0.65); };
CT.tuongDa = (c) => { const rung = Math.sin(c.p * 120) * 3 * c.k(0, 0.4) * (1 - c.k(0.4, 0.45)); if (c.p < 0.45) c.ve({ x: rung }); else vun(c, 5, 7, (q, u, v, r) => { const k = c.k(0.45 + (1 - v) * 0.1, 1); return { x: (u - 0.5) * 140 * k * (0.5 + r), y: (1 - v) * c.H * k * k, r: (r - 0.5) * 6 * k, a: c.mo(0.8) }; }); c.bui(0.6, c.H * 0.5, c.W * 2); c.ban(30, ['#ffb040', '#e89870'], 0.45, 0, c.cy, { v: 110, nang: 160 }); no(c, '#ffd0b0', 0.45); };
CT.bachTuoc = (c) => { c.ep(1 + Math.sin(c.k(0, 0.6) * 22) * 0.18 * c.mo(0.5), 1 - c.k(0.5, 0.9) * 0.9, { a: 1 - c.k(0.75, 0.9), mau: '#1c0c38', pha: c.k(0.1, 0.6) }); c.tron('#1c0c38', 0, c.san, c.W * 1.2 * c.k(0.3, 0.9), c.mo(0.9), 8); c.ban(46, ['#3c2070', '#c870d8'], 0.55, 0, c.cy, { v: 140, nang: 120, den: 1 }); no(c, '#f0b8ff', 0.6); };
CT.chuotChua = (c) => { c.ve({ x: Math.sin(c.p * 26) * 40 * c.mo(0.5), r: c.p * 10 * c.k(0.2, 0.6), sx: 1 - c.k(0.45, 0.65), sy: 1 - c.k(0.45, 0.65), a: 1 - c.k(0.6, 0.66) }); const k = c.k(0.4, 1); if (k > 0) { c.tron('#fff4b0', 0, c.cy - 70 * em(k), 6 + 26 * em(k), c.mo(0.85)); c.vong('#fffce0', 0, c.cy - 70 * em(k), 16 + 60 * k, 16 + 60 * k, 3 * (1 - k), 1 - k); } c.ban(40, ['#fff0a0', '#a898e8'], 0.55, 0, c.cy, { v: 100, nang: -20, den: 1 }); };
const RA = IK.RA_TRUM, GD = IK.GD_TRUM;
RA.tuongNo = (c) => { for (let i = 0; i < 14; i++) { const k = c.k(0.02 + i * 0.02, 0.25 + i * 0.02); if (k > 0) { const x = (i - 7) * 13; c.net('#d8b860', 2, [[x, c.san - 90 * (1 - k)], [x, c.san - 90 * (1 - k) - 14]], 1 - c.k(0.6, 0.8)); } } c.ve({ a: c.k(0.45, 0.7), y: -40 * (1 - em(c.k(0.45, 0.75))) }); no(c, '#ffe080', 0.6); };
RA.tranThan = (c) => { const k = em(c.k(0.1, 0.8)); c.tron('#0a1c10', -c.W * 0.3, c.san, c.W, 0.8 * (1 - c.k(0.8, 0.95)), 6); c.xen([[-600, -600], [600, -600], [600, c.san + 1], [-600, c.san + 1]], () => c.ve({ y: (c.H + 10) * (1 - k), x: Math.sin(c.p * 24) * 10 * (1 - k) })); c.bui(0.8, 0, c.W); };
RA.tuongDa = (c) => { const k = c.k(0.1, 0.45); c.ve({ y: -200 * (1 - k * k) }); c.bui(0.45, 0, c.W * 2); no(c, '#ffb080', 0.45); c.ban(30, ['#c06038', '#ffd0b0'], 0.45, 0, c.san - 4, { v: 130, nang: 200 }); };
RA.bachTuoc = (c) => { c.tron('#1c0c38', 0, c.san - 1, c.W * c.k(0, 0.35), 1 - c.k(0.7, 0.95), 8); const k = em(c.k(0.3, 0.75)); c.xen([[-600, -600], [600, -600], [600, c.san + 1], [-600, c.san + 1]], () => c.ve({ y: c.H * (1 - k), sx: 1.3 - 0.3 * k })); c.ban(34, ['#b0e0ff', '#3c2070'], 0.35, 0, c.san - 4, { v: 110, nang: 200, den: 1 }); };
RA.chuotChua = (c) => { c.tron('#fff4b0', 0, c.cy - 40, 40 * (1 - c.k(0.5, 0.75)), c.k(0, 0.15) * (1 - c.k(0.55, 0.75))); for (let i = 0; i < 3; i++) { const k = c.k(0.1 + i * 0.12, 0.25 + i * 0.12); if (k > 0 && k < 1) c.net('#e8e0ff', 3, [[-60 + i * 50, c.cy - 70], [-40 + i * 50 + 30 * k, c.cy - 70 + 90 * k]], 1); } c.ve({ a: c.k(0.55, 0.7), sx: 0.3 + 0.7 * em(c.k(0.55, 0.8)) }); no(c, '#fff0a0', 0.65); };
for (const [id, mau, kieu] of [['tuongNo', '#ffe080', 0], ['tranThan', '#d0ff70', 1], ['tuongDa', '#ffb080', 2], ['bachTuoc', '#e0a0ff', 3], ['chuotChua', '#fff0a0', 4]]) GD[id] = (c) => {
  const p = Math.sin(c.k(0, 1) * PI);
  for (let i = 0; i < 16; i++) {
    const q = (c.p * 1.6 + c.r(i)) % 1, a = i * PI / 8;
    if (kieu === 0) c.net(mau, 2, [[Math.cos(a) * 90 * (1 - q), c.cy + Math.sin(a) * 70 * (1 - q)], [Math.cos(a) * 90 * (1 - q) * 1.2, c.cy + Math.sin(a) * 70 * (1 - q) * 1.2]], p);
    else if (kieu === 1) c.o(mau, (c.r(i + 3) - 0.5) * c.W * 1.4 + Math.sin(q * 8) * 8, c.cy - c.H * 0.6 + q * c.H, 5, 3, p);
    else if (kieu === 2) c.o(mau, (c.r(i + 3) - 0.5) * c.W * 1.4, c.san - q * q * c.H, 6, 6, p * (1 - q));
    else if (kieu === 3) c.vong(mau, (c.r(i + 3) - 0.5) * c.W, c.san - q * c.H * 1.3, 3 + i % 3, 3 + i % 3, 1.4, p);
    else c.tron(mau, Math.cos(a + c.p * 6) * (30 + 40 * q), c.cy + Math.sin(a + c.p * 6) * (30 + 40 * q), 2.4, p);
  }
  c.ep(1 + p * 0.15, 1 + p * 0.12, { x: Math.sin(c.p * 70) * 2.4 * p, mau, pha: p * 0.65 });
  no(c, mau, 0.55);
};

// ---------- cảnh ải cho bản đồ và tranh truyện (khung 120 x 40) ----------
const o = (g, c, x, y, w, h) => { g.fillStyle = c; g.fillRect(x, y, w, h); };
const tron = (g, c, x, y, r, ry = r) => { g.fillStyle = c; g.beginPath(); g.ellipse(x, y, r, ry, 0, 0, 7); g.fill(); };
const da = (g, c, pts) => { g.fillStyle = c; g.beginPath(); pts.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.fill(); };
const nen = (g, a, b, c) => { const s = g.createLinearGradient(0, 0, 0, 40); s.addColorStop(0, a); s.addColorStop(1, b); g.fillStyle = s; g.fillRect(0, 0, 120, 40); o(g, c, 0, 35, 120, 5); };
IK.CANH_VE.push(
  (g) => { nen(g, '#20180c', '#c89850', '#40301a'); for (const [y, x, w] of [[28, 6, 108], [20, 24, 72], [12, 42, 36]]) { o(g, '#584020', x, y, w, 8); for (let i = x; i < x + w; i += 8) o(g, '#8a6c3c', i, y - 3, 4, 3); } da(g, '#c0342c', [[60, 0], [74, 3], [60, 6]]); o(g, '#e0b24c', 59, 0, 1.4, 10); },
  (g) => { nen(g, '#08140c', '#4a7a48', '#3a1c10'); for (let i = 0; i < 9; i++) { const x = 6 + i * 14; o(g, '#c8b898', x, 10, 2, 26); tron(g, '#1c4420', x + 1, 10 + (i % 3) * 2, 9, 7); } for (let i = 0; i < 22; i++) o(g, '#d8ff60', (i * 47) % 118, (i * 13) % 34, 1.4, 1.4); },
  (g) => { nen(g, '#2c100c', '#e89860', '#4c2014'); for (const [x, h] of [[30, 24], [62, 32], [94, 20]]) { for (let k = 0; k < 4; k++) o(g, k % 2 ? '#a84428' : '#8a3420', x - 14 + k * 3, 36 - (k + 1) * h / 4, 28 - k * 6, h / 4); da(g, '#e0b24c', [[x - 3, 36 - h], [x, 30 - h], [x + 3, 36 - h]]); o(g, '#200c08', x - 3, 28, 6, 8); } },
  (g) => { nen(g, '#245070', '#f0c878', '#1c5468'); tron(g, '#fff0b0', 60, 24, 9); for (const [x, c] of [[24, '#c0342c'], [62, '#3a8a50'], [98, '#c87830']]) { da(g, '#5c3c20', [[x - 17, 30], [x + 17, 30], [x + 11, 37], [x - 11, 37]]); for (let i = -2; i <= 2; i++) tron(g, c, x + i * 5, 28 - (i % 2 ? 0 : 3), 2.8); o(g, '#8a6438', x + 12, 12, 1.2, 18); tron(g, c, x + 12, 12, 2.4); } },
  (g) => { nen(g, '#0a0c24', '#3c4480', '#4c5490'); tron(g, '#fff4b0', 82, 18, 15); tron(g, '#d8cc80', 76, 13, 3); tron(g, '#d8cc80', 88, 23, 4); o(g, '#3c2c38', 30, 18, 4, 18); for (const [x, y, r] of [[22, 16, 9], [34, 10, 11], [44, 18, 8]]) tron(g, '#3a7a68', x, y, r); for (let i = 0; i < 24; i++) o(g, '#ffffff', (i * 37) % 118, (i * 11) % 30, 1, 1); },
);
})();
