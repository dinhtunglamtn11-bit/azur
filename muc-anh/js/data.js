// Bảng dữ liệu: Linh Thể, vũ khí, item, cuốn buff, ải. Thêm món mới chỉ cần thêm một dòng ở đây.
(() => {
'use strict';
const IK = window.IK;

// ---------- 4 hệ ----------
IK.HE = {
  can: { ten: 'Cận chiến', goc: 14, coBan: 'but' },
  xa: { ten: 'Đánh xa', goc: 11, coBan: 'noGo' },
  dong: { ten: 'Cơ động', goc: 9, coBan: 'songDao' },
  phap: { ten: 'Pháp', goc: 12, coBan: 'phuGiay' },
};

// ---------- 12 Linh Thể ----------
// trang phục thư sinh: chỉ đổi màu cho đẹp, không đổi chỉ số
IK.TRANG_PHUC = [
  { ten: 'Đúng bản Linh Thể', gia: 0 },
  { ten: 'Áo the đỗ trạng', gia: 300, mau: { ao: '#c0342c', ao2: '#7a1c1c', khan: '#ffd877', vien: '#ffd877' } },
  { ten: 'Áo lam thư sinh', gia: 300, mau: { ao: '#3a6aa8', ao2: '#22406c', khan: '#e8e4f0', vien: '#e8e4f0' } },
  { ten: 'Áo mực dạ hành', gia: 800, mau: { ao: '#2a2440', ao2: '#161226', khan: '#8a84f0', vien: '#b8a8ff' } },
];
// mau: màu chính; skin: cách vẽ (áo, tóc, mũ...); luat: hàng trong bảng Mực Dẫn
// khiDung: sự kiện phát tín hiệu khi đứng đầu chuỗi; can: số lần
const hon = (id, ten, he, mau, moAi, coChe, chieu, skin, phat, luat, nang, cat) =>
  ({ id, ten, he, mau, moAi, coChe, chieu, skin, phat, luat, nang, cat });
const L = (H, T, Lo, D) => ({ H, T, L: Lo, D });

IK.HON = [
  hon('but', 'Bút Thần', 'can', '#8a84f0', 0, 'Nét Mực: đòn trúng để lại nét trên quái, đòn kết làm nổ.', ['longXa', 'macHai'],
    { ao: '#2f4c8c', ao2: '#1d2d58', quan: '#262b52', vien: '#e9e2cf', khan: '#d8354a', toc: '#181226', da: '#f2c9a0', mu: 'bui', deo: 'nghien' },
    { su: 'trung', can: 3, ra: 'H' }, L('+', 'x', 'H', 'H'),
    ['Đòn kết rộng hơn', 'Nét tối đa 4', 'Đòn kết phá khiên', 'Nổ đủ nét hồi 6 mực'], 'Lý Công giữ thư viện'),
  hon('no', 'Nỏ Thần', 'xa', '#d9a036', 0, 'Móng Rùa: bắn trúng tích móng.', ['xuyenVan', 'lienChau'],
    { ao: '#8a5a24', ao2: '#5a3818', quan: '#3a2a22', vien: '#f0d890', khan: '#d9a036', toc: '#201414', da: '#e8b98c', mu: 'giap', deo: 'mai' },
    { su: 'trung', can: 2, ra: 'D' }, L('D', 'D', 'x', '+'),
    ['Móng tối đa 6', 'Tên thường xuyên 2', 'Đủ móng: tên nổ', 'Bắn khi chạy không chậm'], 'An Dương Vương'),
  hon('phuDong', 'Phù Đổng', 'can', '#e8843c', 9, 'Lớn Dậy: trúng liên tiếp thì to người, mạnh đòn.', ['roiSat', 'nguaSat'],
    { ao: '#a8481c', ao2: '#6a2c14', quan: '#4a2a1a', vien: '#f0b060', khan: '#e8843c', toc: '#1a1010', da: '#e0a878', mu: 'nonSat', deo: 'giap', to: 1.08 },
    { su: 'haLien', can: 1, ra: 'H' }, L('+', 'L', '=', 'x'),
    ['Giữ tầng lâu hơn 1 giây', 'Tối đa 7 tầng', 'Đủ tầng không bị hất', 'Đủ tầng: đòn kết nện đất'], 'Thánh Gióng'),
  hon('thuanThien', 'Thuận Thiên', 'can', '#e8c547', 15, 'Ý Trời: đỡ đúng lúc thì đòn kế xuyên giáp.', ['kiemKhi', 'hoanKiem'],
    { ao: '#b8902c', ao2: '#7a5c18', quan: '#4a3a20', vien: '#fff0b0', khan: '#c0342c', toc: '#181214', da: '#eec098', mu: 'mien', deo: 'bao' },
    { su: 'do', can: 1, ra: 'L' }, L('L', 'x', '+', 'H'),
    ['Cửa sổ đỡ 0,2 giây', 'Đỡ được hồi 5 mực', 'Đỡ đạn thì dội lại', 'Đỡ được thì phóng kiếm khí'], 'Lê Lợi'),
  hon('thachSanh', 'Thạch Sanh', 'xa', '#b5763a', 4, 'Diệt Yêu: trúng điểm yếu cộng dồn sát thương.', ['banDaiBang', 'nieuCom'],
    { ao: '#6a4020', ao2: '#442814', quan: '#2e2420', vien: '#d8a060', khan: '#3a7a58', toc: '#140c0c', da: '#c89068', mu: 'khanQuan', deo: 'riu', tran: true },
    { su: 'diemYeu', can: 1, ra: 'H' }, L('=', 'H', 'x', '+'),
    ['Tối đa 5 lần', 'Trượt chỉ mất 1', 'Đủ tầng: xuyên giáp', 'Hạ quái điểm yếu hồi 4 máu'], 'Thạch Sanh'),
  hon('truongChi', 'Trương Chi', 'xa', '#8fb8c9', 6, 'Nhịp Sáo: đánh đúng nhịp thì sóng âm to.', ['saoVong', 'khucSau'],
    { ao: '#5a8090', ao2: '#38525e', quan: '#2a3440', vien: '#d8ecf0', khan: '#8fb8c9', toc: '#20202c', da: '#eac4a4', mu: 'nonLa', deo: 'khan' },
    { su: 'dungNhip', can: 3, ra: 'T' }, L('T', '+', 'x', 'T'),
    ['Nhịp rộng hơn', 'Chỉ cần 2 lần đúng nhịp', 'Sóng âm làm khựng', 'Sóng âm xuyên tường'], 'Trương Chi'),
  hon('daTrach', 'Dạ Trạch', 'dong', '#4a6fb5', 2, 'Màn Đêm: né xong đánh lưng là chí mạng.', ['daHanh', 'tanAnh'],
    { ao: '#263a6a', ao2: '#151f42', quan: '#14182c', vien: '#7a9ad8', khan: '#4a6fb5', toc: '#0c0c18', da: '#d8a884', mu: 'trumDau', deo: 'choang' },
    { su: 'danhLung', can: 2, ra: 'D' }, L('x', 'D', '=', '+'),
    ['Né xong chạy nhanh', 'Thời gian 2,5 giây', 'Chí mạng hồi 3 mực', 'Chí mạng để lại bóng'], 'Triệu Quang Phục'),
  hon('yetKieu', 'Yết Kiêu', 'dong', '#2fb5c4', 7, 'Thủy Tính: đánh quái ướt mạnh hơn.', ['luotSong', 'docTho'],
    { ao: '#1c7080', ao2: '#104650', quan: '#123038', vien: '#a0f0f4', khan: '#2fb5c4', toc: '#101418', da: '#b88664', mu: 'khanQuan', deo: 'day', tran: true },
    { su: 'troiLen', can: 1, ra: 'T' }, L('x', '+', 'T', 'T'),
    ['Ướt lâu hơn', '+35% lên quái ướt', 'Đánh quái ướt hồi 1 mực', 'Đòn thường cũng làm ướt'], 'Yết Kiêu'),
  hon('baTrieu', 'Bà Triệu', 'dong', '#d94f4f', 10, 'Cưỡi Gió: đánh trên không không mất đà.', ['songKiemPhong', 'voiTran'],
    { ao: '#b02c30', ao2: '#781a26', quan: '#e0a83c', vien: '#ffd877', khan: '#ffd877', toc: '#141018', da: '#f0c4a0', mu: 'nu', deo: 'lua' },
    { su: 'khong3', can: 1, ra: 'L' }, L('H', 'x', '+', 'L'),
    ['5 đòn trên không', 'Né trên không 2 lần', 'Đòn thứ 4 nện xuống', 'Hạ quái trên không thì nhảy lại'], 'Triệu Thị Trinh'),
  hon('chuDao', 'Chử Đạo', 'phap', '#3fbf8f', 3, 'Phù Ấn: 3 đòn được 1 ấn.', ['nonThan', 'gayTran'],
    { ao: '#2a7a5c', ao2: '#1a503c', quan: '#4a3a2c', vien: '#c8ffe0', khan: '#3fbf8f', toc: '#2a2420', da: '#dca884', mu: 'nonLa', deo: 'gay', tran: true },
    { su: 'du3An', can: 1, ra: 'L' }, L('L', '+', '=', 'x'),
    ['Ấn tối đa 4', '2 đòn được 1 ấn', 'Đủ ấn: hồi 6 máu', 'Tiêu đủ ấn: trận tự dựng'], 'Chử Đồng Tử'),
  hon('anTiem', 'An Tiêm', 'phap', '#e8607a', 12, 'Gieo Hạt: đòn thứ 4 để lại hạt, hạt nổ sau.', ['muaHat', 'duaLan'],
    { ao: '#3a7a3c', ao2: '#245028', quan: '#4a3424', vien: '#ff8aa0', khan: '#e8607a', toc: '#3a3030', da: '#d09870', mu: 'khanVan', deo: 'bi', rau: true },
    { su: 'hatNo', can: 1, ra: 'D' }, L('+', 'D', 'D', 'x'),
    ['Đòn thứ 3 gieo hạt', 'Hạt nổ rộng hơn', 'Hạt làm chậm', 'Hạt nổ lan sang hạt khác'], 'Mai An Tiêm'),
  hon('chuCuoi', 'Chú Cuội', 'phap', '#7fbf4a', 13, 'Lá Thuốc: hạ quái rụng lá, nhặt để hồi.', ['riuCui', 'gocDa'],
    { ao: '#8a6a3c', ao2: '#5a4424', quan: '#3a4a24', vien: '#d8ff90', khan: '#7fbf4a', toc: '#1c1410', da: '#d8a070', mu: 'khanQuan', deo: 'gui', tran: true },
    { su: 'nhatLa', can: 1, ra: 'T' }, L('D', '=', 'T', 'x'),
    ['Lá rụng 45%', 'Lá hồi 6 máu', 'Nhặt lá hồi 8 mực', 'Đủ máu nhặt lá được khiên'], 'Chú Cuội'),
];

// ---------- 30 vũ khí ----------
// toc: rn rất nhanh, n nhanh, v vừa, c chậm. don: tên dáng đánh từng đòn (xem hero.js). dan: loại đạn
const TOC = { rn: { dai: 0.22, so: 4, nhip: [0.8, 0.8, 0.9, 1.6] }, n: { dai: 0.30, so: 4, nhip: [0.9, 0.9, 1, 1.7] }, v: { dai: 0.36, so: 3, nhip: [1, 1.1, 1.8] }, c: { dai: 0.55, so: 2, nhip: [1.2, 2] } };
IK.TOC = TOC;
const vk = (id, ten, he, mult, toc, don, o = {}) => ({ id, ten, he, mult, toc, don, tam: 40, ...o });
IK.VK = [
  vk('but', 'Bút Lông', 'can', 1, 'v', ['dam', 'hat', 'quet', 'xoayLuot', 'boCao'], { cam: 'but', tam: 42, cam2: 0, mo: 'Combo 5 đòn: đâm, hất, quét, xoay lướt, bổ.' }),
  vk('nghien', 'Nghiên Đá', 'can', 1.6, 'c', ['nen', 'nenLon'], { cam: 'nghien', tam: 46, choang: true, mo: 'Nện đất, làm choáng.' }),
  vk('guom', 'Gươm Đồng', 'can', 1.1, 'v', ['chemXuong', 'hat', 'boCao'], { cam: 'guom', tam: 40, doDan: true, mo: 'Chém được cả đạn.' }),
  vk('roi', 'Roi Sắt', 'can', 1.3, 'c', ['quet', 'quatVong'], { cam: 'roi', tam: 66, mo: 'Tầm dài.' }),
  vk('tre', 'Tre Đằng Ngà', 'can', 1.2, 'v', ['quet', 'quetNguoc', 'xoayTron'], { cam: 'tre', tam: 56, rong: true, mo: 'Quét rộng.' }),
  vk('donGanh', 'Đòn Gánh', 'can', 1, 'v', ['haiPhia', 'hat', 'haiPhia'], { cam: 'donGanh', tam: 40, sau: true, mo: 'Hất cả trước lẫn sau.' }),
  vk('riuTieu', 'Rìu Tiều Phu', 'can', 1.5, 'c', ['chemXuong', 'boCao'], { cam: 'riu', tam: 44, phaKhien: true, mo: 'Phá khiên.' }),
  vk('mac', 'Mác Dài', 'can', 1.15, 'v', ['dam', 'dam', 'damLao'], { cam: 'mac', tam: 62, xuyen: true, mo: 'Đâm xuyên.' }),
  vk('noGo', 'Nỏ Gỗ', 'xa', 1, 'n', ['banNo', 'banNo', 'banNo', 'banNoManh'], { cam: 'no', dan: 'ten', mo: 'Bắn thẳng.' }),
  vk('noLien', 'Nỏ Liên Châu', 'xa', 0.6, 'rn', ['banNo', 'banNo', 'banNo', 'banNoManh'], { cam: 'noLien', dan: 'ten', soDan: 3, mo: 'Ba tên một lượt.' }),
  vk('cung', 'Cung Vàng', 'xa', 1.4, 'c', ['cung', 'cungManh'], { cam: 'cung', dan: 'tenNang', xuyen: true, mo: 'Tên nặng, xuyên.' }),
  vk('na', 'Ná Cao Su', 'xa', 0.8, 'n', ['na', 'na', 'na', 'naManh'], { cam: 'na', dan: 'da', mo: 'Đạn nảy tường.' }),
  vk('ong', 'Ống Xì Đồng', 'xa', 0.7, 'n', ['thoi', 'thoi', 'thoi', 'thoiManh'], { cam: 'ong', dan: 'kim', doc: true, mo: 'Kim tẩm độc.' }),
  vk('sao', 'Sáo Trúc', 'xa', 0.9, 'v', ['thoi', 'thoi', 'thoiManh'], { cam: 'sao', dan: 'song', xuyenVat: true, mo: 'Sóng âm xuyên tường.' }),
  vk('dan', 'Đàn Đáy', 'xa', 1.1, 'c', ['gay', 'gayManh'], { cam: 'dan', dan: 'songToa', xuyen: true, mo: 'Sóng âm tỏa rộng.' }),
  vk('lao', 'Lao Tre', 'xa', 1.5, 'c', ['nemLao', 'nemLaoManh'], { cam: 'lao', dan: 'lao', mo: 'Ném theo vòng cung.' }),
  vk('songDao', 'Song Đao', 'dong', 0.8, 'rn', ['chemXuong', 'hat', 'quet', 'xoayLuot'], { cam: 'dao', doi: true, tam: 34, mo: 'Bốn đòn liên hoàn.' }),
  vk('daoDa', 'Dao Găm Đá', 'dong', 0.7, 'rn', ['dam', 'dam', 'hat', 'damLao'], { cam: 'gam', tam: 30, chiMang: 0.25, mo: 'Hay chí mạng.' }),
  vk('cauLiem', 'Câu Liêm', 'dong', 1, 'v', ['quet', 'keo', 'boCao'], { cam: 'cauLiem', tam: 58, keo: true, mo: 'Kéo địch lại gần.' }),
  vk('duc', 'Đục Thuyền', 'dong', 1.2, 'v', ['damDuoi', 'damDuoi', 'hat'], { cam: 'duc', tam: 36, hatLen: true, mo: 'Đâm từ dưới lên.' }),
  vk('songKiem', 'Song Kiếm', 'dong', 0.9, 'n', ['chemXuong', 'quetNguoc', 'hat', 'xoayTron'], { cam: 'kiem', doi: true, tam: 40, khongKhi: true, mo: 'Mạnh khi đánh trên không.' }),
  vk('dayThung', 'Dây Thừng Gai', 'dong', 0.8, 'v', ['quatDay', 'quatDay', 'quatVong'], { cam: 'day', tam: 70, troi: true, mo: 'Trói chân quái.' }),
  vk('liem', 'Liềm Gặt', 'dong', 1.1, 'n', ['chemXuong', 'quet', 'hat', 'quetNguoc'], { cam: 'liem', tam: 38, hut: true, mo: 'Hút máu nhẹ.' }),
  vk('phuGiay', 'Phù Giấy', 'phap', 1, 'v', ['nemPhu', 'nemPhu', 'nemPhuManh'], { cam: 'phu', dan: 'phu', mo: 'Ném phù nổ nhỏ.' }),
  vk('gayTre', 'Gậy Tre', 'phap', 1.1, 'v', ['quet', 'hat', 'xoayTron'], { cam: 'gay', tam: 50, mo: 'Đánh gần cũng được.' }),
  vk('nonLa', 'Nón Lá', 'phap', 1, 'v', ['nemNon', 'nemNon', 'nemNonManh'], { cam: 'nonLa', dan: 'non', mo: 'Bay đi rồi về.' }),
  vk('quat', 'Quạt Giấy', 'phap', 0.8, 'n', ['vay', 'vayNguoc', 'vay', 'vayXoay'], { cam: 'quat', dan: 'gio', mo: 'Phóng lưỡi gió.' }),
  vk('denLong', 'Đèn Lồng', 'phap', 0.9, 'v', ['lacDen', 'lacDen', 'lacDenManh'], { cam: 'den', dan: 'lua', mo: 'Đốm lửa đuổi theo.' }),
  vk('chuong', 'Chuông Đồng', 'phap', 1.2, 'c', ['gongChuong', 'gongChuongManh'], { cam: 'chuong', dan: 'vong', mo: 'Sóng tròn quanh người.' }),
  vk('anNgoc', 'Ấn Ngọc', 'phap', 1.4, 'c', ['dapAn', 'dapAnManh'], { cam: 'an', dan: 'an', mo: 'Ấn đập từ trên xuống.' }),
];
IK.vk = (id) => IK.VK.find((v) => v.id === id);
IK.hon = (id) => IK.HON.find((h) => h.id === id);

// ---------- 40 item Mực Dẫn ----------
// phát: {su: sự kiện, can: số lần, ra: tín hiệu}. nhận: '+', 'x', '=', chữ đổi, '!ten'
const it = (id, ten, nhom, su, can, ra, H, T, Lo, D, mo) => ({ id, ten, nhom, phat: { su, can, ra }, luat: { H, T, L: Lo, D }, mo });
IK.ITEM = [
  it('quatMo', 'Quạt Mo', 'phu', 'trung', 4, 'T', 'T', '+', '=', 'x', 'Mỗi 4 đòn trúng'),
  it('trongDong', 'Trống Đồng', 'phu', 'lien', 1, 'L', 'x', 'L', '+', 'L', '5 đòn liền'),
  it('danBau', 'Đàn Bầu', 'phu', 'dungSauDon', 1, 'T', 'L', '+', 'T', 'x', '3 đòn rồi đứng yên'),
  it('saoGoi', 'Sáo Gọi', 'phu', 'ne', 2, 'D', 'x', 'D', '=', '+', 'Né 2 lần'),
  it('moLang', 'Mõ Làng', 'phu', 'muoiGiay', 1, 'L', '=', 'x', '+', 'H', '10 giây một lần'),
  it('congChieng', 'Cồng Chiêng', 'phu', 'trung3', 1, 'L', 'L', 'L', '+', 'x', 'Trúng 3 quái một đòn'),
  it('danTranh', 'Đàn Tranh', 'phu', 'doiHon', 1, 'T', '=', '+', 'x', 'T', 'Đổi hồn'),
  it('kenBau', 'Kèn Bầu', 'phu', 'nuaMau', 1, 'H', '+', 'x', 'H', '=', 'Máu dưới một nửa'),
  it('khen', 'Khèn', 'phu', 'nhayDupDanh', 1, 'T', 'T', '=', 'T', 'x', 'Nhảy đúp rồi đánh'),
  it('trongCom', 'Trống Cơm', 'phu', 'hoiMau', 1, 'D', 'D', 'x', 'D', '+', 'Hồi máu'),
  it('lucLac', 'Lục Lạc', 'phu', 'chay3s', 1, 'L', 'x', '=', '+', 'L', 'Chạy 3 giây liền'),
  it('tuVa', 'Tù Và', 'phu', 'gapLon', 1, 'H', '+', 'H', '=', 'x', 'Gặp quái lớn'),
  it('senhTien', 'Sênh Tiền', 'phu', 'chiMang', 2, 'H', '=', 'H', 'x', 'H', '2 chí mạng'),
  it('chiengDong', 'Chiêng Đồng', 'phu', 'chieu1', 1, 'L', 'L', '+', 'x', '=', 'Dùng chiêu 1'),

  it('aoToi', 'Áo Tơi', 'ao', 'biDanh', 1, 'D', '=', 'D', 'D', 'x', 'Bị đánh'),
  it('giapMay', 'Giáp Mây', 'ao', 'neDep', 1, 'T', 'L', 'x', '=', 'T', 'Né thành công'),
  it('giapDong', 'Giáp Đồng', 'ao', 'chiu30', 1, 'L', '=', 'L', '+', 'x', 'Chịu 30 sát thương'),
  it('aoTuThan', 'Áo Tứ Thân', 'ao', 'doiHon', 1, 'T', 'T', '+', 'x', '=', 'Đổi hồn'),
  it('aoBaBa', 'Áo Bà Ba', 'ao', 'ne', 3, 'T', 'x', '=', 'T', 'T', 'Né 3 lần'),
  it('aoThe', 'Áo The', 'ao', 'dung1s', 1, 'D', 'D', 'x', '=', '+', 'Đứng yên 1 giây'),
  it('yemDao', 'Yếm Đào', 'ao', 'hoiMau', 1, 'H', '+', 'H', 'x', '=', 'Hồi máu'),
  it('khoGai', 'Khố Gai', 'ao', 'biHat', 1, 'D', 'x', 'D', 'D', '+', 'Bị hất văng'),
  it('aoCaSa', 'Áo Cà Sa', 'ao', 'do', 1, 'L', 'L', '=', '+', 'x', 'Đỡ đòn'),
  it('giapDaVoi', 'Giáp Da Voi', 'ao', 'roiCao', 1, 'L', '=', 'x', 'L', 'L', 'Rơi từ cao'),
  it('aoLongNgong', 'Áo Lông Ngỗng', 'ao', 'dapDich', 1, 'H', '+', 'x', '=', 'H', 'Đáp đất trúng địch'),
  it('aoVoCay', 'Áo Vỏ Cây', 'ao', 'biDoc', 1, 'D', '=', 'D', 'x', '+', 'Bị trúng độc'),
  it('longBao', 'Long Bào', 'ao', 'chieu2', 1, 'H', '+', 'H', 'H', 'x', 'Dùng chiêu 2'),

  it('buaThienLoi', 'Bùa Thiên Lôi', 'bua', 'haQuai', 1, 'L', '!noDien', '!giatChoang', '!setLan', 'x', 'Hạ quái'),
  it('buaNgai', 'Bùa Ngải', 'bua', 'trungKhong', 1, 'H', '!noLua', '!hoiDan', 'x', '!hutMau', 'Đánh trúng trên không'),
  it('anRong', 'Ấn Rồng', 'bua', 'chieu', 1, 'H', '!rongLua', '!muaCham', '!samVung', 'x', 'Dùng tuyệt chiêu'),
  it('buaBinhAn', 'Bùa Bình An', 'bua', 'duoi30', 1, 'T', '!khienLua', '!khienBang', 'x', '!giaiDoc', 'Máu dưới 30%'),
  it('buaTranTrach', 'Bùa Trấn Trạch', 'bua', 'dung2s', 1, 'L', 'x', '!tranCham', '!tranChoang', '!tranDoc', 'Đứng yên 2 giây'),
  it('buaHoMenh', 'Bùa Hộ Mệnh', 'bua', 'chiTu', 1, 'H', '!hoiSinhNho', 'x', '!dayLui', '!doiDoc', 'Đòn chí tử'),
  it('buaNguSac', 'Bùa Ngũ Sắc', 'bua', 'bonLoai', 1, 'D', '!cotLua', '!songNuoc', '!chumSet', 'x', 'Đủ 4 loại đòn'),
  it('buaHoaLong', 'Bùa Hỏa Long', 'bua', 'haChay', 1, 'H', '!bienLua', 'x', '!noSetLua', '!khoiDoc', 'Hạ quái đang cháy'),
  it('buaThuyPhu', 'Bùa Thủy Phủ', 'bua', 'trungCham', 1, 'T', '!hoiNuoc', '!dongBang', '!nuocGiat', 'x', 'Đánh quái bị chậm'),
  it('buaNgocRet', 'Bùa Ngọc Rết', 'bua', 'trungDoc', 1, 'D', 'x', '!docLan', '!teLiet', '!noDoc', 'Đánh quái trúng độc'),
  it('buaNguyetQuang', 'Bùa Nguyệt Quang', 'bua', 'doiHon', 1, 'T', '!trangLua', '!trangLanh', 'x', '!bongDoc', 'Đổi hồn'),
  it('buaToNghe', 'Bùa Tổ Nghề', 'bua', 'haiChieu', 1, 'L', '!hoiMuc', '!giamHoi', '!themChieu', 'x', 'Dùng 2 chiêu liền'),
  it('buaChieuHon', 'Bùa Chiêu Hồn', 'bua', 'ha5', 1, 'D', '!amBinhLua', 'x', '!amBinhSet', '!amBinhDoc', 'Hạ 5 quái'),
];
IK.item = (id) => IK.ITEM.find((i) => i.id === id);
IK.TEN_HIEU_UNG = { noDien: 'Nổ điện', giatChoang: 'Giật choáng', setLan: 'Sét lan', noLua: 'Nổ lửa', hoiDan: 'Hồi máu dần', hutMau: 'Hút máu', rongLua: 'Rồng lửa', muaCham: 'Mưa chậm', samVung: 'Sấm vùng', khienLua: 'Khiên lửa', khienBang: 'Khiên băng', giaiDoc: 'Giải độc', tranCham: 'Trận chậm', tranChoang: 'Trận choáng', tranDoc: 'Trận độc', hoiSinhNho: 'Hồi sinh nhỏ', dayLui: 'Đẩy lùi', doiDoc: 'Đổi độc thành máu', cotLua: 'Cột lửa', songNuoc: 'Sóng nước', chumSet: 'Chùm sét', bienLua: 'Biển lửa', noSetLua: 'Nổ sét lửa', khoiDoc: 'Khói độc', hoiNuoc: 'Hơi nước', dongBang: 'Đóng băng', nuocGiat: 'Nước giật điện', docLan: 'Độc lan', teLiet: 'Tê liệt', noDoc: 'Nổ độc', trangLua: 'Trăng lửa', trangLanh: 'Trăng lạnh', bongDoc: 'Bóng độc', hoiMuc: 'Hồi mực', giamHoi: 'Giảm hồi chiêu', themChieu: 'Thêm 1 chiêu', amBinhLua: 'Âm binh lửa', amBinhSet: 'Âm binh sét', amBinhDoc: 'Âm binh độc' };
IK.TEN_TIN = { H: 'Hỏa', T: 'Thủy', L: 'Lôi', D: 'Độc' };
IK.MAU_TIN = { H: '#ff6a2a', T: '#3aa0ff', L: '#ffe95a', D: '#a860e0' };
IK.CO_BAN_DO = { phu: 'quatMo', ao: 'aoToi', bua: 'buaNgai' };
IK.HIEM = ['Thường', 'Quý', 'Báu'];

// ---------- 15 cuốn buff ----------
const bf = (id, ten, gia, mo, tuAi, bia, an) => ({ id, ten, gia, mo, tuAi, bia, an });
IK.BUFF = [
  bf('mucDam', 'Mực Đậm', [15, 30, 45], (v) => `Sát thương +${v}%`, 1, 'giot'),
  bf('giayBen', 'Giấy Bền', [20, 40, 60], (v) => `Máu +${v}%`, 1, 'giay'),
  bf('chanNhanh', 'Chân Nhanh', [15, 30, 45], (v) => `Hồi né nhanh ${v}%`, 1, 'hai'),
  bf('nghienDay', 'Nghiên Đầy', [20, 40, 60], (v) => `Trần mực +${v}`, 1, 'nghien'),
  bf('netSau', 'Nét Sâu', [20, 40, 60], (v) => `Cơ chế riêng mạnh +${v}%`, 2, 'net'),
  bf('dauCu', 'Dấu Cũ', [1, 2, 3], (v) => `Vào map có sẵn ${v} điểm tích`, 2, 'an'),
  bf('machChieu', 'Mạch Chiêu', [10, 20, 30], (v) => `Hồi chiêu nhanh ${v}%`, 3, 'xoay'),
  bf('hutMuc', 'Hút Mực', [2, 4, 6], (v) => `Hạ quái hồi ${v} máu`, 3, 'butHut'),
  bf('voCung', 'Vỏ Cứng', [10, 18, 25], (v) => `Giảm sát thương ${v}%`, 4, 'mai'),
  bf('hoiSinh', 'Hồi Sinh', [20, 35, 50], (v) => `Chết dậy với ${v}% máu, 1 lần mỗi ải`, 5, 'chimLac'),
  bf('dungHe', 'Đúng Hệ', [20, 40, 60], (v) => `Tín hiệu chuỗi mạnh +${v}%`, 5, 'bonGiot'),
  bf('vongAm', 'Vọng Âm', [1, 2, 3], (v) => `Ô 3 chạy hai lần, ${v} lượt mỗi map`, 6, 'chuong', true),
  bf('nuocDan', 'Nước Dẫn Điện', [2, 3, 4], (v) => `Thủy gặp Lôi thì lan ${v} quái`, 8, 'set', true),
  bf('noiDut', 'Nối Chỗ Đứt', [1, 2, 3], (v) => `Chuỗi nhảy qua chỗ đứt ${v} lần mỗi map`, 9, 'chi', true),
  bf('songChuoi', 'Song Chuỗi', [12, 9, 6], (v) => `Chạy 2 chuỗi cùng lúc, hồi ${v} giây`, 12, 'rong', true),
];
IK.buff = (id) => IK.BUFF.find((b) => b.id === id);

// ---------- 15 ải ----------
// canh: kiểu cảnh xa; mau: [trời trên, trời giữa, chân trời, núi xa, núi giữa, lớp gần, gạch, gạch sáng, rêu]
// coChe: cơ chế map (world.js); khung: hình lưới phòng [cột, tầng]; quai: số quái thường gặp
const ai = (so, ten, nhanh, canh, mau, coChe, moCoChe, trum, tenTrum, quai, khung, nhac, truyen, thang) =>
  ({ so, ten, nhanh, canh, mau, coChe, moCoChe, trum, tenTrum, quai, khung, nhac, truyen, thang });
IK.AI = [
  ai(1, 'Rừng Chiên Đàn', 'chung', 'rung', ['#08101a', '#163040', '#3c6a58', '#1c3a3c', '#142c30', '#0c1c20', '#2c2440', '#4a3c60', '#4aa878'], 're', 'Rễ mọc thành bục, chém thì sập', 'mocTinh', 'Mộc Tinh', [1, 2, 3], [5, 3], 'danBau',
    ['Trang đầu tiên rách ngay giữa rừng chiên đàn.', 'Cây cổ thụ uống phải mực đen, hóa thành Mộc Tinh.', 'Rễ của nó đang bò về phía làng.'], 'Gốc cây đổ xuống, trang sách liền lại: người xưa trồng rừng, rừng che người.'),
  ai(2, 'Làng Bỏ Hoang', 'chung', 'lang', ['#0c0a20', '#2a1c48', '#7a4460', '#2e2250', '#221a42', '#161032', '#3a2a34', '#5c4448', '#6a8a4a'], 'den', 'Đèn dầu tắt thì trời tối, quái mạnh hơn', 'chanTinh', 'Chằn Tinh', [4, 5, 6, 1], [6, 2], 'sao',
    ['Làng này từng đông vui, giờ chỉ còn đèn dầu leo lét.', 'Chằn Tinh chiếm miếu, đêm nào cũng đòi người.', 'Đừng để đèn tắt.'], 'Đèn làng sáng trở lại. Trong trang sách, Thạch Sanh nhặt được bộ cung vàng.'),
  ai(3, 'Đèo Ông Ba Mươi', 'A', 'deo', ['#140a14', '#4a2030', '#b8663c', '#4a2440', '#341a30', '#201020', '#3c2a28', '#60443a', '#8aa04a'], 'bui', 'Bụi rậm che cả người lẫn quái', 'hoTinh', 'Hổ Thành Tinh', [7, 8, 9, 2], [6, 3], 'danBau',
    ['Qua đèo phải gọi hổ bằng Ông Ba Mươi.', 'Con hổ này đã nuốt mực, không còn nghe ai gọi.', 'Nó rình trong bụi.'], 'Đèo yên tiếng gầm, người đi đường lại dám hát.'),
  ai(4, 'Vách Đại Bàng', 'A', 'vach', ['#1a2a5a', '#4a6aa8', '#f0b890', '#4a4a7a', '#383864', '#24244a', '#44384c', '#6a586c', '#9ab060'], 'gio', 'Gió đổi hướng, thổi lệch cú nhảy', 'daiBang', 'Đại Bàng Tinh', [10, 11, 12, 7], [3, 5], 'sao',
    ['Vách đá cao tới mây, công chúa bị quắp lên đây.', 'Gió ở đây không chiều ai.', 'Đại Bàng đang chờ trên đỉnh.'], 'Cánh đại bàng gãy, công chúa theo dây xuống núi.'),
  ai(5, 'Đầm Xác Cáo', 'A', 'dam', ['#0a1018', '#1e3440', '#6a7a80', '#24404a', '#1a303a', '#101e28', '#2a3038', '#46505a', '#70a080'], 'suong', 'Sương mù và sàn ảo', 'hoTinhChin', 'Hồ Tinh', [13, 14, 15, 16], [6, 3], 'danBau',
    ['Đầm này là nơi Lạc Long Quân dìm cáo chín đuôi.', 'Mực tràn, cáo sống lại.', 'Chỉ con thật mới có bóng.'], 'Nước đầm trong lại, chín cái đuôi tan thành sương.'),
  ai(6, 'Bến Sông Đêm', 'B', 'song', ['#04081a', '#101c44', '#3a4a7a', '#182450', '#121c42', '#0a1230', '#262a40', '#40466a', '#4a8070'], 'nuocSau', 'Nước sâu kéo chân, phải bám dây', 'maDa', 'Ma Da', [17, 18, 19, 6], [6, 2], 'sao',
    ['Người chèo đò không dám qua sông sau giờ Tý.', 'Ma Da kéo chân mọi kẻ lội nước.', 'Đi trên cao, bám cho chắc.'], 'Bến đò đỏ đèn, tiếng mái chèo trở lại.'),
  ai(7, 'Cửa Biển', 'B', 'bien', ['#0a1438', '#1c3c74', '#e89070', '#20447a', '#183462', '#0e2248', '#34384c', '#545c78', '#50a0a0'], 'trieu', 'Thủy triều lên xuống theo nhịp', 'nguTinh', 'Ngư Tinh', [20, 21, 22, 19], [6, 3], 'danDay',
    ['Ngư Tinh há miệng là nuốt cả thuyền.', 'Triều lên triều xuống theo nhịp thở của nó.', 'Chờ nước rút mà đi.'], 'Ngư dân ra khơi, trong sóng còn ánh vảy cũ.'),
  ai(8, 'Chân Núi Tản', 'B', 'nuiTan', ['#0c1030', '#283470', '#8a78b0', '#2c3870', '#20285a', '#141a40', '#2e3044', '#4c5070', '#60a860'], 'dang', 'Nước dâng, nước dẫn điện', 'thuyTinh', 'Thủy Tinh', [23, 24, 25, 26], [4, 4], 'trong',
    ['Năm nào Thủy Tinh cũng dâng nước đòi Mỵ Nương.', 'Núi cao thêm, nước lại cao hơn.', 'Sét đánh xuống đâu, nước dẫn tới đó.'], 'Nước rút, núi Tản vẫn đứng đó.'),
  ai(9, 'Chiến Trường Sóc', 'C', 'chienTruong', ['#1a0a10', '#5a1c20', '#e88040', '#4a1c28', '#361420', '#200c16', '#3e2a26', '#62443a', '#8a8a40'], 'coc', 'Cọc sắt và ngựa gỗ lao ngang', 'tuongAn', 'Tướng Giặc Ân', [27, 28, 29, 4], [7, 2], 'trong',
    ['Giặc Ân tràn từ trang sử ra, đông như kiến.', 'Tre làng Gióng đã cháy sém.', 'Phá trận, hạ tướng.'], 'Giặc tan. Một đứa trẻ lên ba cất tiếng nói đầu tiên.'),
  ai(10, 'Thành Cổ Loa', 'C', 'thanh', ['#08101c', '#1c2c4a', '#a86a50', '#242c48', '#1a2038', '#101428', '#343044', '#564c68', '#6a9050'], 'tuongXoay', 'Tường xoay, bẫy nỏ', 'bachKe', 'Bạch Kê Tinh', [30, 31, 32, 33], [5, 3], 'trong',
    ['Thành xây ngày nào đổ đêm ấy.', 'Con gà trắng gáy là đá rơi.', 'Phải bắt nó im tiếng.'], 'Thành đứng vững, Rùa Vàng trao lại cái móng.'),
  ai(11, 'Hang Đá Gầm', 'C', 'hang', ['#06060e', '#141428', '#3a3450', '#1c1a34', '#141228', '#0c0a1c', '#34303c', '#544e60', '#70a0a0'], 'daLo', 'Đá lở, sàn rung', 'cuThach', 'Cự Thạch Tinh', [34, 35, 36, 37], [4, 4], 'trong',
    ['Hang này tự gầm, không cần gió.', 'Đá biết đi, biết ghét người.', 'Lõi của nó nằm sau lưng.'], 'Hang lặng. Trong lõi đá còn một giọt mực xanh.'),
  ai(12, 'Nghĩa Địa Gò Mối', 'D', 'mo', ['#060c10', '#10242a', '#3a5a50', '#14282c', '#0e1e22', '#081418', '#2c2c30', '#48484e', '#789860'], 'moTroi', 'Đứng lâu thì mộ trồi quái', 'quyNhapTrang', 'Quỷ Nhập Tràng', [38, 39, 40, 35], [6, 2], 'danBau',
    ['Mèo đen nhảy qua, người chết bật dậy.', 'Gò mối đùn lên toàn xương.', 'Đừng đứng lâu một chỗ.'], 'Nén hương cuối cùng cháy hết, mộ phần yên lại.'),
  ai(13, 'Cầu Nại Hà', 'D', 'naiHa', ['#12040c', '#3a0c20', '#a03040', '#3a1028', '#280a1e', '#180612', '#382430', '#5a3a4c', '#c04060'], 'nhipMo', 'Sàn biến mất theo nhịp mõ', 'thanTrung', 'Thần Trùng', [41, 42, 43, 38], [8, 2], 'sao',
    ['Cầu bắc qua sông quên, ai qua cũng mất tên.', 'Thần Trùng ghi sổ, tới giờ là gọi.', 'Nghe mõ mà bước.'], 'Sổ cháy một góc, những cái tên được trả về.'),
  ai(14, 'Điện Diêm La', 'D', 'diaNguc', ['#100204', '#3c0808', '#d05020', '#40101a', '#2c0a14', '#1a060c', '#3a2224', '#60363a', '#d09030'], 'daoTrong', 'Gõ chuông thì trọng lực đảo', 'khongDau', 'Quỷ Không Đầu', [44, 45, 46, 39], [5, 3], 'trong',
    ['Điện Diêm Vương bỏ trống ghế.', 'Một con quỷ không đầu ngồi vào xử án.', 'Chuông gõ, trời đất lộn ngược.'], 'Cân công lý thăng bằng trở lại.'),
  ai(15, 'Nghiên Mực Vỡ', 'cuoi', 'nghien', ['#020108', '#0c0620', '#4a2a8a', '#160c34', '#0e0826', '#08041a', '#241c38', '#40325e', '#8a84f0'], 'mucXoa', 'Mực xóa dần nền, trang cũ hiện lại', 'hacMuc', 'Hắc Mực', [47, 48, 49, 50], [6, 3], 'trong',
    ['Đây là nơi mọi chuyện bắt đầu.', 'Hắc Mực đã nuốt quá nhiều chuyện, nên biết bắt chước mọi hồn.', 'Lấy lại trang cuối cùng.'], 'Nghiên mực liền lại. Thư sinh chép tiếp những chuyện chưa kịp quên.'),
];
// mỗi chặng của một lượt: các nhóm ải, mỗi cửa lấy từ một nhóm
IK.TANG = [[[1, 2]], [[3, 4, 5], [6, 7, 8]], [[9, 10, 11], [12, 13, 14]], [[15, 16, 17, 18, 19, 20], [21, 22, 23, 24, 26, 27, 28, 29]], [[25], [30]]];
IK.CUOI = [25, 30]; // hai trùm cuối: hạ một trong hai là xong một mức
IK.NHANH = { A: { ten: 'Rừng Núi', ai: [3, 4, 5], thuong: 'vũ khí' }, B: { ten: 'Sông Biển', ai: [6, 7, 8], thuong: 'đồ phụ và bùa' }, C: { ten: 'Thành Cổ', ai: [9, 10, 11], thuong: 'áo và Mực Tàu' }, D: { ten: 'Âm Giới', ai: [12, 13, 14], thuong: 'đá khảm và nguyền hồn' } };

// cổng mua bằng xu: mua một lần, mở mãi ở cả ba mức. Cửa còn lại của mỗi chặng luôn miễn phí nên không ai bị kẹt.
IK.CONG = [
  { id: 'song', ten: 'Sông Biển', gia: 300, ai: IK.TANG[1][1] },
  { id: 'amGioi', ten: 'Âm Giới', gia: 500, ai: IK.TANG[2][1] },
  { id: 'cuaHai', ten: 'Cửa Hai', gia: 700, ai: IK.TANG[3][1] },
  { id: 'chuot', ten: 'Chuột Chúa', gia: 900, ai: IK.TANG[4][1] },
];
IK.congCua = (so) => IK.CONG.find((c) => c.ai.includes(so));

// độ khó theo số ải đã đi (1..15)
const MAU_Q = [1, 1.3, 1.6, 1.9, 2.2, 2.5, 2.9, 3.3, 3.7, 4.2, 4.7, 5.2, 5.8, 6.4, 7, 7.5, 8, 8.5, 9, 9.6, 10.2, 10.8, 11.4, 12, 12.8, 13.6, 14.4, 15.2, 16, 17];
const ST_Q = [1, 1.15, 1.3, 1.4, 1.5, 1.6, 1.7, 1.8, 1.9, 2.05, 2.2, 2.3, 2.45, 2.6, 2.8, 2.9, 3, 3.1, 3.2, 3.3, 3.4, 3.5, 3.6, 3.7, 3.8, 3.9, 4, 4.1, 4.2, 4.3];
const MAU_T = [600, 900, 1200, 1500, 1800, 2100, 2500, 2900, 3300, 3800, 4300, 4800, 5400, 6000, 8000, 7000, 7600, 8200, 8800, 9600, 10200, 10800, 11400, 12000, 13000, 13800, 14600, 15400, 16200, 17000];
IK.doKho = (n) => { const i = IK.kep(n, 1, 30) - 1; return { n: i + 1, mau: MAU_Q[i], st: ST_Q[i], trum: MAU_T[i] }; };

IK.LOP = { nhe: { mau: 30, st: 8, xp: 1, hon: 1 }, vua: { mau: 55, st: 12, xp: 2, hon: 1 }, nang: { mau: 120, st: 20, xp: 6, hon: 5 }, bay: { mau: 24, st: 9, xp: 1, hon: 1 }, xa: { mau: 36, st: 10, xp: 2, hon: 1 } };

// đá khảm
IK.DA = { H: { ten: 'Đá Hỏa', mau: '#ff6a2a' }, T: { ten: 'Đá Thủy', mau: '#3aa0ff' }, L: { ten: 'Đá Lôi', mau: '#ffe95a' }, D: { ten: 'Đá Độc', mau: '#a860e0' }, huyet: { ten: 'Đá Huyết', mau: '#ff3a5a' }, pha: { ten: 'Đá Phá', mau: '#f0f0ff' } };
IK.SAO_HE = [1, 1.1, 1.2, 1.35, 1.5];
IK.SAO_TI = [40, 30, 18, 9, 3];
IK.GIA = { oLuu: 200, vuKhi: 250, doThuong: 150, doQuy: 500, nangLuong: 40, // xu (từ học): thứ giữ mãi và năng lượng
  dap: 40, da: 60, kham: 30, go: 15, binh: 25, cuon: 60, doi3: 15, goiY: 15 }; // nguyền hồn (từ đánh): thứ chỉ dùng trong lượt
IK.NANG_HON = [80, 120, 200, 300];
IK.NANG_CHIEU = [100, 200];
})();
