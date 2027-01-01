// Chiến dịch: 10 chương, 52 màn (chương 8-10 là bản mở rộng). Sửa màn ở đây, không phải sửa mã luật.
//   ten, anh : tên đối thủ và lá lấy làm chân dung (tên lá phải có trong các file the-<bộ>-thongtin.js)
//   bo       : bộ bài đối thủ dùng;  doi: [[bỏ ra, thêm vào]...] đổi loại lá (tên gốc, mỗi loại 3 bản)
//   cap      : cấp độ bot 0 Tập sự, 1 Thường, 2 Khó, 3 Cao thủ, 4 Tông sư;  tc: tính cách (xem may.js)
//   san      : bàn đấu;  loi: lời chào
//   phe      : ưu thế của đối thủ { mau, san: [quân có sẵn], phep: [phép có sẵn], rut: số lá rút tới, xxManh: xúc xắc mặt mạnh mỗi vòng, hoiTuong }
//   chung    : luật của sàn { nuiLua, suongMu, thieng, thuyTrieu, trangTron, sanHep }
//   mucTieu  : cách thắng riêng { loai: 'tru' | 'baove' | 'phaan' | 'theco', vong };  pheTa: quân có sẵn của người chơi
//   phe.pha  : trùm nhiều pha [{ duoi, ten, moTa, anh, san, phep, kn, chung, tuong, mau }];  phe.kn, phe.lui: chiêu tự ra của trùm
//   bo: 'guong' = đối thủ dùng đúng bộ bài của người chơi;  chương có moSau: [chương, màn] thì mở khi đã qua màn đó
//   sao2, sao3 : điều kiện sao thứ hai, thứ ba: ['mau', n] máu Tướng còn từ n; ['vong', n] thắng trong n vòng; ['ha', n] hạ từ n đơn vị
export const MO_HET = false; // true: mở sẵn mọi màn để thử

export const CHUONG = [
  { ma: 'trung', ten: 'Cổng Thiên Đình', san: 'thiendinh', man: [
    { ten: 'Tinh Vệ', anh: 'Tinh Vệ Ngậm Đá', bo: 'trung', cap: 0, tc: 'canbang', mauCan: -7, phe: { mau: -5 }, loi: 'Ném đá lấp biển còn được, thắng bạn thì cũng thế thôi!', sao2: ['mau', 8], sao3: ['vong', 6] },
    { ten: 'Can Tương', anh: 'Thợ Rèn Can Tương', bo: 'trung', cap: 0, tc: 'phongthu', phe: { mau: -2 }, loi: 'Kiếm tốt phải tôi lâu. Trận này cũng vậy.', sao2: ['mau', 8], sao3: ['ha', 3] },
    { ten: 'Sư Kim Chung', anh: 'Kim Chung Hộ Thể', bo: 'trung', cap: 1, tc: 'phongthu', phe: { mau: -3 }, loi: 'Thân này như chuông đồng, cứ đánh thử xem.', sao2: ['mau', 7], sao3: ['vong', 6] },
    { ten: 'Cự Linh Thần', anh: 'Cự Linh Thần Chùy', bo: 'trung', cap: 1, tc: 'tancong', phe: { mau: -2 }, doi: [['Expand Energy', 'Blood Shaman']], loi: 'Tránh đường, không thì ăn chùy!', sao2: ['mau', 7], sao3: ['ha', 5] },
    { ten: 'Nhị Lang Thần', anh: 'Chiến Thần Nhị Lang', bo: 'trung', cap: 2, tc: 'canbang', trum: true, san: 'trtrung', phe: { phep: ['Chant of Revenge'] }, loi: 'Con mắt thứ ba đã thấy trước nước đi của ngươi.', sao2: ['mau', 6], sao3: ['vong', 6] },
  ] },
  { ma: 'anh', ten: 'Đại Sảnh Bàn Tròn', san: 'bantron', man: [
    { ten: 'Yêu Tinh Thợ Vàng', anh: 'Tiểu Yêu Thợ Vàng', bo: 'anh', cap: 1, tc: 'phongthu', phe: {}, loi: 'Vàng của ta, đừng hòng chạm vào!', sao2: ['mau', 9], sao3: ['vong', 7] },
    { ten: 'Nàng Đàn Tiên', anh: 'Đàn Tiên Mê Hoặc', bo: 'anh', cap: 1, tc: 'kiemsoat', phe: { phep: ['Hypnotize'] }, loi: 'Nghe hết khúc nhạc này rồi hãy đánh nhé.', sao2: ['mau', 9], sao3: ['ha', 3] },
    { ten: 'Merlin', anh: 'Merlin Sách Phép', bo: 'anh', cap: 1, tc: 'tichluy', phe: { rut: 6 }, loi: 'Trang sách tiếp theo ghi rằng bạn sẽ thua.', sao2: ['mau', 8], sao3: ['vong', 7] },
    { ten: 'Rồng Lambton', anh: 'Mãng Xà Lambton', bo: 'anh', cap: 2, tc: 'tancong', phe: { phep: ['Summon Silver Snake'] }, doi: [['Transfer', 'Root Armor']], loi: 'Khè... mỗi quân ngã xuống, ta lại lớn thêm.', sao2: ['mau', 8], sao3: ['ha', 5] },
    { ten: 'Vua Arthur', anh: 'Vua Arthur Thánh Kiếm', bo: 'anh', cap: 2, tc: 'canbang', trum: true, san: 'tranh', phe: { mau: 2, san: ['Gilder'], phep: ['Empower'] }, loi: 'Rút được kiếm khỏi đá chưa phải là xong đâu.', sao2: ['mau', 7], sao3: ['vong', 7] },
  ] },
  { ma: 'nhat', ten: 'Đền Anh Đào', san: 'anhdao', man: [
    { ten: 'Mộc Linh', anh: 'Mộc Linh Gốc Cây', bo: 'nhat', cap: 1, tc: 'canbang', phe: { mau: -3 }, loi: '(lắc đầu kêu lách cách)', sao2: ['mau', 8], sao3: ['ha', 6] },
    { ten: 'Tengu Đổi Gió', anh: 'Quạt Tengu Đổi Gió', bo: 'nhat', cap: 2, tc: 'tichluy', phe: {}, loi: 'Gió đổi chiều rồi, xúc xắc cũng vậy.', sao2: ['mau', 8], sao3: ['vong', 6] },
    { ten: 'Daruma', anh: 'Daruma Trừng Mắt', bo: 'nhat', cap: 2, tc: 'kiemsoat', phe: { xxManh: 1 }, doi: [['Shifting Mist', 'Seal']], xx: 'NNNNIIIIHH', loi: 'Ngã bảy lần, đứng dậy tám lần. Còn bạn?', sao2: ['mau', 7], sao3: ['ha', 5] },
    { ten: 'Miêu Yêu', anh: 'Miêu Yêu Lửa Xanh', bo: 'nhat', cap: 2, tc: 'tancong', phe: { mau: -2, phep: ['Summon Blue Jaguar'] }, loi: 'Meo. Nhìn vào mắt ta là hết cử động được.', sao2: ['mau', 7], sao3: ['vong', 6] },
    { ten: 'Công Chúa Otohime', anh: 'Công Chúa Otohime', bo: 'nhat', cap: 3, tc: 'kiemsoat', trum: true, san: 'longcung', phe: { mau: 2, phep: ['Summon Butterfly Monk'] }, chung: { thieng: 1 }, loi: 'Đã xuống Long Cung thì đừng vội về.', sao2: ['mau', 6], sao3: ['vong', 8] },
  ] },
  { ma: 'han', ten: 'Cung Đình Hàn', san: 'hanok', man: [
    { ten: 'Đồng Tử Nhân Sâm', anh: 'Đồng Tử Nhân Sâm', bo: 'han', cap: 2, tc: 'phongthu', phe: {}, loi: 'Đau của tớ, cậu cầm giúp nhé!', sao2: ['mau', 6], sao3: ['vong', 6] },
    { ten: 'Bà Đồng Múa Quạt', anh: 'Bà Đồng Múa Quạt', bo: 'han', cap: 2, tc: 'kiemsoat', phe: { san: ['Blood Shaman'] }, loi: 'Thần linh nói hôm nay không phải ngày của cháu.', sao2: ['mau', 6], sao3: ['ha', 5] },
    { ten: 'Hình Nhân Rơm', anh: 'Hình Nhân Bị Nguyền', bo: 'han', cap: 2, tc: 'tancong', san: 'rungtrang', phe: { phep: ['Summon Blood Puppet'], mau: 1 }, loi: '(tiếng rơm cọ vào nhau sột soạt)', sao2: ['mau', 6], sao3: ['vong', 6] },
    { ten: 'Chu Mông', anh: 'Thần Cung Chu Mông', bo: 'han', cap: 3, tc: 'tancong', phe: { xxManh: 1 }, doi: [['Cut the Strings', 'Bound Soul']], loi: 'Mũi tên này chưa từng trượt.', sao2: ['mau', 6], sao3: ['ha', 5] },
    { ten: 'Công Chúa Bari', anh: 'Công Chúa Bari', bo: 'han', cap: 3, tc: 'canbang', trum: true, san: 'trhan', phe: { san: ['Living Doll'] }, loi: 'Ta đã đi hết cõi âm rồi quay về. Ngươi thì sao?', sao2: ['mau', 5], sao3: ['vong', 7] },
  ] },
  { ma: 'phap', ten: 'Lâu Đài Hoa Hồng', san: 'vuonhong', man: [
    { ten: 'Mèo Đi Hia', anh: 'Chú Mèo Đi Hia', bo: 'phap', cap: 3, tc: 'canbang', phe: { mau: 1 }, loi: 'Kính chào! Xin phép được giả làm quân của ngài.', sao2: ['mau', 8], sao3: ['vong', 6] },
    { ten: 'Nghệ Sĩ Vĩ Cầm', anh: 'Nghệ Sĩ Vĩ Cầm', bo: 'phap', cap: 3, tc: 'kiemsoat', phe: { mau: 2, san: ['Enchanted Violinist'] }, loi: 'Khúc bi ai này viết riêng cho quân của bạn.', sao2: ['mau', 8], sao3: ['ha', 5] },
    { ten: 'Cú Thần', anh: 'Cú Thần Ba Mắt', bo: 'phap', cap: 3, tc: 'tichluy', san: 'rungtrang', phe: { mau: 1, phep: ['Summon Three-Eyed Owl'], xxManh: 1 }, loi: 'Lá trên tay bạn... ta thấy hết rồi.', sao2: ['mau', 7], sao3: ['vong', 7] },
    { ten: 'Vũ Nữ Lửa Hồng', anh: 'Vũ Nữ Lửa Hồng', bo: 'phap', cap: 3, tc: 'tancong', san: 'nuilua', phe: { san: ['Rose Fire Dancer'] }, chung: { nuiLua: 1 }, doi: [['Purge', 'Steady Gaze']], loi: 'Nhảy trên dung nham, ai chậm chân người đó cháy!', sao2: ['mau', 5], sao3: ['vong', 5] },
    { ten: 'Tiên Nữ Mélusine', anh: 'Tiên Nữ Mélusine', bo: 'phap', cap: 4, tc: 'canbang', trum: true, san: 'trphap', phe: { mau: 1, phep: ['Summon Seaside Raven'], rut: 6 }, loi: 'Thứ bảy đừng nhìn ta. Hôm nay thì cứ nhìn cho kỹ.', sao2: ['mau', 6], sao3: ['vong', 7] },
  ] },
  { ma: 'nghe', ten: 'Bến Cảng Đêm', san: 'bencang', man: [
    { ten: 'Lái Buôn Nhanh Tay', anh: 'Lái Buôn Nhanh Tay', bo: 'nghe', cap: 3, tc: 'tichluy', phe: { rut: 6 }, loi: 'Mua ba tặng một, thua không trả lại nhé.', sao2: ['mau', 8], sao3: ['vong', 6] },
    { ten: 'Xạ Thủ Cột Buồm', anh: 'Xạ Thủ Cột Buồm', bo: 'nghe', cap: 3, tc: 'tancong', mauCan: -4, phe: { san: ['Stormwind Sniper'] }, loi: 'Bạn không thấy tôi. Tôi thì thấy bạn.', sao2: ['mau', 7], sao3: ['ha', 5] },
    { ten: 'Nhện Hầm Tàu', anh: 'Nhện Đen Hầm Tàu', bo: 'nghe', cap: 3, tc: 'kiemsoat', phe: { san: ['Sleeping Widow'], mau: -2 }, loi: '(tiếng tơ căng trong bóng tối)', sao2: ['mau', 7], sao3: ['ha', 6] },
    { ten: 'Quỷ Mũi Tàu', anh: 'Quỷ Giả Mũi Tàu', bo: 'nghe', cap: 4, tc: 'tancong', san: 'nuituyet', mauCan: -4, phe: { phep: ['Summon False Demon'] }, chung: { suongMu: 1 }, loi: 'Tàu này không có bến về.', sao2: ['mau', 7], sao3: ['vong', 6] },
    { ten: 'Thuyền Chủ Trăng Đỏ', anh: 'Thuyền Chủ Trăng Đỏ', bo: 'nghe', cap: 4, tc: 'canbang', trum: true, san: 'trnghe', phe: { phep: ['Summon Masked Wolf'] }, loi: 'Trăng đỏ lên rồi. Nhổ neo!', sao2: ['mau', 6], sao3: ['vong', 6] },
  ] },
  { ma: 'cuoi', ten: 'Đỉnh Vô Cực', san: 'vcdinh', man: [
    { ten: 'Arthur Tái Chiến', anh: 'Vua Arthur Thánh Kiếm', bo: 'anh', cap: 4, tc: 'tancong', trum: true, san: 'vctron', mauCan: -1, phe: { mau: 2, phep: ['Summon Silver Snake', 'Empower'], san: ['Gilder'] }, loi: 'Lần này cả Bàn Tròn đứng sau ta.', sao2: ['mau', 6], sao3: ['vong', 7] },
    { ten: 'Bari Tái Chiến', anh: 'Công Chúa Bari', bo: 'han', cap: 4, tc: 'kiemsoat', trum: true, san: 'vchan', phe: { san: ['Living Doll'], phep: ['Summon Blood Puppet'] }, loi: 'Lời nguyền cũ, nợ mới.', sao2: ['mau', 6], sao3: ['ha', 6] },
    { ten: 'Mélusine Tái Chiến', anh: 'Tiên Nữ Mélusine', bo: 'phap', cap: 4, tc: 'tichluy', trum: true, san: 'vchoa', phe: { mau: 1, phep: ['Summon Seaside Raven', 'Summon Three-Eyed Owl'], rut: 6 }, loi: 'Hoa hồng đẹp nhất là lúc sắp tàn.', sao2: ['mau', 6], sao3: ['vong', 7] },
    { ten: 'Otohime Tái Chiến', anh: 'Công Chúa Otohime', bo: 'nhat', cap: 4, tc: 'canbang', trum: true, san: 'vcbien', phe: { mau: -2, phep: ['Summon Blue Jaguar'] }, chung: { thieng: 1 }, loi: 'Chiếc hộp ta tặng, ngươi đã mở chưa?', sao2: ['mau', 5], sao3: ['vong', 8] },
    { ten: 'Trăng Đỏ Tái Chiến', anh: 'Thuyền Chủ Trăng Đỏ', bo: 'nghe', cap: 4, tc: 'tancong', trum: true, san: 'vctau', mauCan: -4, phe: { mau: 1, phep: ['Summon Masked Wolf', 'Summon False Demon'] }, chung: { suongMu: 1 }, loi: 'Chuyến tàu cuối. Không có vé về.', sao2: ['mau', 5], sao3: ['vong', 6] },
    { ten: 'Nhị Lang Vô Cực', anh: 'Chiến Thần Nhị Lang', bo: 'trung', cap: 4, tc: 'canbang', trum: true, san: 'vcdinh', phe: { phep: ['Summon Iron Rhino'] }, chung: { nuiLua: 1 }, loi: 'Ngươi đã lên tới đỉnh. Giờ đánh đổ nó đi.', sao2: ['mau', 4], sao3: ['vong', 5] },
  ] },
  // ==================== bản mở rộng ====================
  { ma: 'rung', ten: 'Rừng Không Ngủ', san: 'rungtrang', moSau: [1, 4], man: [
    { ten: 'Hồn Canh Miếu', anh: 'Hồn Canh Miếu', bo: 'nghe', cap: 2, tc: 'tancong', mucTieu: { loai: 'tru', vong: 5 }, phe: { mau: 14 }, loi: 'Miếu này chỉ mở cửa khi trời sáng. Ráng mà chờ.', sao2: ['mau', 6], sao3: ['ha', 8] },
    { ten: 'Quan Rước Đèn', anh: 'Quan Rước Đèn', bo: 'phap', cap: 2, tc: 'kiemsoat', mucTieu: { loai: 'baove', vong: 5 }, pheTa: { san: ['Nguoi Cam Den'] }, phe: { mau: 10 }, loi: 'Tắt ngọn đèn kia đi, đoàn rước này là của ta!', sao2: ['mau', 8], sao3: ['ha', 5] },
    { ten: 'Thầy Pháp Ba Ấn', anh: 'Thầy Pháp Ba Ấn', bo: 'han', cap: 2, tc: 'canbang', mucTieu: { loai: 'phaan' }, phe: { san: ['An Do', 'An Xanh', 'An Vang'] }, loi: 'Còn một lá bùa thì ngươi chưa chạm được vào ta.', sao2: ['mau', 7], sao3: ['vong', 6] },
    { ten: 'Kiếm Khách Dưới Trăng', anh: 'Kiếm Khách Dưới Trăng', bo: 'nhat', cap: 1, tc: 'canbang', mucTieu: { loai: 'theco' }, theCo: 0, nhac: 'theco', loi: 'Một ván cờ dở, một lượt để kết thúc.', sao2: ['giai'], sao3: ['lan', 5] },
    { ten: 'Cửu Vĩ Hồ', anh: 'Cửu Vĩ Hồ', bo: 'han', cap: 2, tc: 'kiemsoat', trum: true, san: 'trcao', nhac: 'cuuviho', phe: { mau: -2, pha: [
      { duoi: 2 / 3, ten: 'Lửa Hồ Ly', moTa: 'gọi 2 Phân Thân Hồ Ly; đầu mỗi vòng đốt 1 sát thương lên mỗi quân của bạn', anh: 'Cửu Vĩ Hồ Nổi Lửa', san: ['Phan Than', 'Phan Than'], kn: ['lua'] },
      { duoi: 1 / 3, ten: 'Chín Đuôi Xòe', moTa: 'gọi 1 Phân Thân; đầu mỗi vòng gọi thêm 1 Phân Thân và mê hoặc quân khỏe nhất của bạn', anh: 'Cửu Vĩ Hồ Chín Đuôi', san: ['Phan Than'], kn: ['me', 'goiphanthan'] }] }, loi: 'Nghìn năm tu luyện, ta chưa từng thua người phàm.', sao2: ['mau', 5], sao3: ['vong', 7] },
  ] },
  { ma: 'trang', ten: 'Đài Trăng Khuyết', san: 'daitrang', moSau: [7, 4], man: [
    { ten: 'Lái Đò Nước Lớn', anh: 'Lái Đò Nước Lớn', bo: 'nghe', cap: 1, tc: 'canbang', chung: { thuyTrieu: 1 }, phe: {}, loi: 'Nước lên thì chèo, nước ròng thì đánh.', sao2: ['mau', 7], sao3: ['vong', 6] },
    { ten: 'Người Sói Đêm Rằm', anh: 'Người Sói Đêm Rằm', bo: 'phap', cap: 2, tc: 'tancong', chung: { trangTron: 2 }, phe: { mau: 1 }, loi: 'Trăng sắp tròn rồi. Ngươi nghe thấy không?', sao2: ['mau', 7], sao3: ['ha', 5] },
    { ten: 'Lính Gác Cầu', anh: 'Lính Gác Cầu', bo: 'anh', cap: 2, tc: 'phongthu', chung: { sanHep: 4 }, phe: { san: ['Gilder'] }, loi: 'Cầu hẹp, mỗi lượt chỉ vài người qua.', sao2: ['mau', 7], sao3: ['vong', 7] },
    { ten: 'Bóng Trong Gương', anh: 'Bóng Trong Gương', bo: 'guong', cap: 2, tc: 'canbang', phe: {}, loi: 'Ta biết ngươi định làm gì. Vì ta là ngươi.', sao2: ['mau', 6], sao3: ['ha', 5] },
    { ten: 'Song Tướng Giữ Đài', anh: 'Vua Arthur Thánh Kiếm', bo: 'anh', cap: 2, tc: 'canbang', phe: { mau: -11, pha: [{ duoi: 0, ten: 'Tiên Nữ Mélusine vào trận', moTa: 'tướng thứ hai thay chỗ khi tướng thứ nhất gục', anh: 'Tiên Nữ Mélusine', tuong: 'Saria Guideman', mau: -8, san: ['Gilder'] }] }, loi: 'Hạ được ta thì còn nàng ấy nữa.', sao2: ['mau', 5], sao3: ['vong', 7] },
    { ten: 'Thần Thời Gian', anh: 'Thần Thời Gian', bo: 'viet', cap: 2, tc: 'tichluy', trum: true, san: 'trgio', nhac: 'thoigian', phe: { mau: -5, lui: true, pha: [
      { duoi: 1 / 2, ten: 'Kim Đồng Hồ Gãy', moTa: 'gọi 2 Mảnh Thời Gian; đầu mỗi vòng đóng băng 2 quân khỏe nhất của bạn', anh: 'Thần Thời Gian Cạn Cát', san: ['Manh Gio', 'Manh Gio'], kn: ['ngung'] }] }, loi: 'Ngươi đã thua ta ở ngày mai rồi.', sao2: ['mau', 5], sao3: ['vong', 8] },
  ] },
  { ma: 'viet', ten: 'Đất Lạc Hồng', san: 'trongdong', moSau: [8, 5], man: [
    { ten: 'Chú Cuội', anh: 'Chú Cuội Cây Đa', bo: 'viet', cap: 2, tc: 'phongthu', phe: { mau: -2 }, loi: 'Tôi nói thật đấy, trận này bạn thắng chắc!', sao2: ['mau', 7], sao3: ['vong', 6] },
    { ten: 'Thủy Tinh', anh: 'Thủy Tinh Dâng Nước', bo: 'viet', cap: 2, tc: 'kiemsoat', chung: { thuyTrieu: 1 }, phe: { rut: 6, mau: -1 }, loi: 'Nước dâng tới đâu, ta tới đó.', sao2: ['mau', 6], sao3: ['ha', 5] },
    { ten: 'Sơn Tinh', anh: 'Sơn Tinh', bo: 'viet', cap: 2, tc: 'phongthu', phe: { mau: -4, san: ['Son Tinh'] }, loi: 'Nước lên bao nhiêu, núi cao bấy nhiêu.', sao2: ['mau', 6], sao3: ['vong', 7] },
    { ten: 'Gióng Phù Đổng', anh: 'Gióng Phù Đổng', bo: 'viet', cap: 3, tc: 'tancong', phe: { san: ['Thanh Giong'], xxManh: 1 }, loi: 'Mẹ ra mời sứ giả vào đây cho con!', sao2: ['mau', 5], sao3: ['vong', 6] },
    { ten: 'Lạc Long Quân', anh: 'Lạc Long Quân', bo: 'viet', cap: 3, tc: 'canbang', trum: true, san: 'trviet', phe: { mau: -3, pha: [
      { duoi: 1 / 2, ten: 'Rồng Hiện Nguyên Hình', moTa: 'gọi 1 Rồng Con, thêm 1 Trống Đồng; Dung nham trào lên từ sàn đấu', anh: 'Rồng Con', san: ['Rong Con'], phep: ['Trong Dong'], chung: { nuiLua: 1 } }] }, loi: 'Năm mươi con theo ta xuống biển. Còn ngươi theo ai?', sao2: ['mau', 5], sao3: ['vong', 7] },
  ] },
];

// bộ bài thật của đối thủ ở một màn: null nếu dùng bộ mặc định
export function baiCuaMan(man, dsLa, tenGoc, LA) {
  if (!man.doi) return null;
  const kieu = Object.fromEntries(dsLa.map(tenGoc).filter((k) => LA[k]).map((k) => [k, 3]));
  for (const [bo, them] of man.doi) { delete kieu[bo]; kieu[them] = 3; }
  return kieu;
}
const CHU_SAN = { nuiLua: (n) => `Dung nham: cuối vòng mỗi Tướng chịu ${n} sát thương`, suongMu: (n) => `Sương mù: mỗi vòng ${n} xúc xắc mặt mạnh của mỗi bên tụt bậc`, thieng: (n) => `Suối thiêng: cuối vòng mỗi Tướng hồi ${n} máu`,
  thuyTrieu: () => 'Thủy triều: vòng lẻ mọi quân -1 công, vòng chẵn mọi quân +1 công', trangTron: (n) => `Trăng tròn: vòng 3, 6, 9 mọi quân +${n} công`, sanHep: (n) => `Đấu trường hẹp: mỗi bên tối đa ${n} quân` };
export const chuSan = (chung) => Object.entries(chung ?? {}).filter(([, n]) => n).map(([k, n]) => CHU_SAN[k](n));
// mục tiêu riêng bằng chữ
export const chuMucTieu = (m) => (m ? { tru: `Trụ vững hết vòng ${m.vong} (hạ Tướng địch cũng thắng)`, baove: `Giữ Người Cầm Đèn sống hết vòng ${m.vong} (hạ Tướng địch cũng thắng)`, phaan: 'Phá cả 3 Ấn. Còn Ấn thì Tướng địch không mất máu', theco: 'Hạ Tướng địch ngay trong lượt này' }[m.loai] : null);
const CHU_KN = { lua: 'Đầu mỗi vòng: 1 sát thương lên mỗi quân của bạn', me: 'Đầu mỗi vòng: quân khỏe nhất của bạn bị 1 kiệt sức', ngung: 'Đầu mỗi vòng: 2 quân khỏe nhất của bạn bị 1 kiệt sức', goiphanthan: 'Đầu mỗi vòng: gọi 1 Phân Thân Hồ Ly', goimanh: 'Đầu mỗi vòng: gọi 1 Mảnh Thời Gian' };
export const chuPha = (f) => (f.pha ?? []).map((x, i) => `${x.duoi ? `Pha ${i + 2}, còn ${Math.round(x.duoi * 100)}% máu` : 'Khi gục'}: ${x.ten}, ${x.moTa}`);
// cấu hình máy luật cho một màn: dùng chung cho màn hình và các bài thử
export function cauHinhMan(man, ta, { LA, tenGoc, du, mauCanBang = null, theCo = [] }) {
  const bo = man.bo === 'guong' ? ta : man.bo, bu = (b) => (mauCanBang ? { mau: mauCanBang[b] ?? 0 } : {});
  if (man.theCo !== undefined && theCo[man.theCo]) { const t = theCo[man.theCo]; return { bo: t.bo, theCo: t.theCo, mucTieu: man.mucTieu }; }
  return { bo: [ta, bo], bai: [null, baiCuaMan(man, du[bo], tenGoc, LA)], xxRieng: [null, man.xx ?? null], phe: [{ ...bu(ta), ...man.pheTa }, pheMan(man, mauCanBang ? mauCanBang[bo] ?? 0 : null)], chung: man.chung ?? {}, mucTieu: man.mucTieu ?? null };
}
// mô tả luật riêng của màn bằng chữ
// ưu thế của đối thủ trong một màn. bu: mức cộng trừ máu cân bằng của bộ bài (null khi chơi Luật gốc); mauCan: mức riêng của màn khi chơi máu cân bằng
export const pheMan = (man, bu = null) => ({ ...man.phe, mau: bu === null ? man.phe?.mau ?? 0 : man.mauCan ?? (man.phe?.mau ?? 0) + bu });
export function moTaMan(man, ten, mauDich = null) {
  const f = man.phe ?? {}, ra = [];
  if (man.theCo !== undefined) return ['Thế cờ bày sẵn: bạn dùng bộ bài và quân đã cho, không dùng bộ của mình'];
  if (mauDich !== null) ra.push(`Tướng địch có ${mauDich} máu`);
  if (man.bo === 'guong') ra.push('Địch dùng đúng bộ bài của bạn');
  if (f.san?.length) ra.push('Có sẵn trên sân: ' + f.san.map(ten).join(', '));
  if (f.phep?.length) ra.push('Có sẵn phép: ' + [...new Set(f.phep)].map((k) => ten(k) + (f.phep.filter((x) => x === k).length > 1 ? ` ×${f.phep.filter((x) => x === k).length}` : '')).join(', '));
  if (f.rut) ra.push(`Địch rút tới ${f.rut} lá mỗi vòng`);
  if (f.xxManh) ra.push(`Địch có sẵn ${f.xxManh} xúc xắc mặt mạnh mỗi vòng`);
  if (f.hoiTuong) ra.push(`Tướng địch hồi ${f.hoiTuong} máu mỗi vòng`);
  if (man.doi) ra.push('Bài lạ: ' + man.doi.map(([, k]) => ten(k)).join(', '));
  if (f.lui) ra.push('Quay lui: cuối vòng 3, 6, 9 máu địch trở về mức đầu vòng đó');
  for (const k of f.kn ?? []) ra.push(CHU_KN[k]);
  ra.push(...chuSan(man.chung), ...chuPha(f));
  return ra;
}
// điều kiện "còn từ n máu" hạ theo tỉ lệ khi Tướng của bạn bị bớt máu để cân bằng
export const tiLeMau = (goc, nay) => Math.min(1, nay / goc);
const nguongMau = (n, tl) => Math.max(1, Math.round(n * tl));
export const chuSao = (d, tl = 1) => ({ mau: `Tướng còn từ ${nguongMau(d[1], tl)} máu`, vong: `Thắng trong ${d[1]} vòng`, ha: `Hạ từ ${d[1]} đơn vị địch`, giai: 'Không xem lời giải', lan: `Giải được trong ${d[1]} lần thử` }[d[0]]);
// số sao đạt được khi thắng
export function tinhSao(man, van, them = {}) { // them: { xemGiai, lan } cho màn thế cờ
  const p = van.st.nguoi[0], dat = (d) => (d[0] === 'giai' ? !them.xemGiai : d[0] === 'lan' ? (them.lan ?? 1) <= d[1] : d[0] === 'mau' ? p.pb.mau - p.pb.wound >= nguongMau(d[1], tiLeMau(van.DL[p.pb.k].mau, p.pb.mau)) : d[0] === 'vong' ? van.st.vong <= d[1] : van.st.ha[0] >= d[1]);
  return [true, dat(man.sao2), dat(man.sao3)];
}
