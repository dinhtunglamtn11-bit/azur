// Chiến dịch: 7 chương, 36 màn. Sửa màn ở đây, không phải sửa mã luật.
//   ten, anh : tên đối thủ và lá lấy làm chân dung (tên lá phải có trong các file the-<bộ>-thongtin.js)
//   bo       : bộ bài đối thủ dùng;  doi: [[bỏ ra, thêm vào]...] đổi loại lá (tên gốc, mỗi loại 3 bản)
//   cap      : cấp độ bot 0 Tập sự, 1 Thường, 2 Khó, 3 Cao thủ, 4 Tông sư;  tc: tính cách (xem may.js)
//   san      : bàn đấu;  loi: lời chào
//   phe      : ưu thế của đối thủ { mau, san: [quân có sẵn], phep: [phép có sẵn], rut: số lá rút tới, xxManh: xúc xắc mặt mạnh mỗi vòng, hoiTuong }
//   chung    : luật của sàn { nuiLua, suongMu, thieng }
//   sao2, sao3 : điều kiện sao thứ hai, thứ ba: ['mau', n] máu Tướng còn từ n; ['vong', n] thắng trong n vòng; ['ha', n] hạ từ n đơn vị
export const MO_HET = false; // true: mở sẵn mọi màn để thử

export const CHUONG = [
  { ma: 'trung', ten: 'Cổng Thiên Đình', san: 'thiendinh', man: [
    { ten: 'Tinh Vệ', anh: 'Tinh Vệ Ngậm Đá', bo: 'trung', cap: 0, tc: 'canbang', mauCan: -7, phe: { mau: -5 }, loi: 'Ném đá lấp biển còn được, thắng bạn thì cũng thế thôi!', sao2: ['mau', 8], sao3: ['vong', 6] },
    { ten: 'Can Tương', anh: 'Thợ Rèn Can Tương', bo: 'trung', cap: 0, tc: 'phongthu', phe: { mau: -2 }, loi: 'Kiếm tốt phải tôi lâu. Trận này cũng vậy.', sao2: ['mau', 8], sao3: ['ha', 3] },
    { ten: 'Sư Kim Chung', anh: 'Kim Chung Hộ Thể', bo: 'trung', cap: 1, tc: 'phongthu', phe: { mau: -3 }, loi: 'Thân này như chuông đồng, cứ đánh thử xem.', sao2: ['mau', 7], sao3: ['vong', 6] },
    { ten: 'Cự Linh Thần', anh: 'Cự Linh Thần Chùy', bo: 'trung', cap: 1, tc: 'tancong', phe: { mau: -2 }, doi: [['Expand Energy', 'Blood Shaman']], loi: 'Tránh đường, không thì ăn chùy!', sao2: ['mau', 7], sao3: ['ha', 5] },
    { ten: 'Nhị Lang Thần', anh: 'Chiến Thần Nhị Lang', bo: 'trung', cap: 2, tc: 'canbang', trum: true, phe: { phep: ['Chant of Revenge'] }, loi: 'Con mắt thứ ba đã thấy trước nước đi của ngươi.', sao2: ['mau', 6], sao3: ['vong', 6] },
  ] },
  { ma: 'anh', ten: 'Đại Sảnh Bàn Tròn', san: 'bantron', man: [
    { ten: 'Yêu Tinh Thợ Vàng', anh: 'Tiểu Yêu Thợ Vàng', bo: 'anh', cap: 1, tc: 'phongthu', phe: {}, loi: 'Vàng của ta, đừng hòng chạm vào!', sao2: ['mau', 9], sao3: ['vong', 7] },
    { ten: 'Nàng Đàn Tiên', anh: 'Đàn Tiên Mê Hoặc', bo: 'anh', cap: 1, tc: 'kiemsoat', phe: { phep: ['Hypnotize'] }, loi: 'Nghe hết khúc nhạc này rồi hãy đánh nhé.', sao2: ['mau', 9], sao3: ['ha', 3] },
    { ten: 'Merlin', anh: 'Merlin Sách Phép', bo: 'anh', cap: 1, tc: 'tichluy', phe: { rut: 6 }, loi: 'Trang sách tiếp theo ghi rằng bạn sẽ thua.', sao2: ['mau', 8], sao3: ['vong', 7] },
    { ten: 'Rồng Lambton', anh: 'Mãng Xà Lambton', bo: 'anh', cap: 2, tc: 'tancong', phe: { phep: ['Summon Silver Snake'] }, doi: [['Transfer', 'Root Armor']], loi: 'Khè... mỗi quân ngã xuống, ta lại lớn thêm.', sao2: ['mau', 8], sao3: ['ha', 5] },
    { ten: 'Vua Arthur', anh: 'Vua Arthur Thánh Kiếm', bo: 'anh', cap: 2, tc: 'canbang', trum: true, phe: { mau: 2, san: ['Gilder'], phep: ['Empower'] }, loi: 'Rút được kiếm khỏi đá chưa phải là xong đâu.', sao2: ['mau', 7], sao3: ['vong', 7] },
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
    { ten: 'Công Chúa Bari', anh: 'Công Chúa Bari', bo: 'han', cap: 3, tc: 'canbang', trum: true, phe: { san: ['Living Doll'] }, loi: 'Ta đã đi hết cõi âm rồi quay về. Ngươi thì sao?', sao2: ['mau', 5], sao3: ['vong', 7] },
  ] },
  { ma: 'phap', ten: 'Lâu Đài Hoa Hồng', san: 'vuonhong', man: [
    { ten: 'Mèo Đi Hia', anh: 'Chú Mèo Đi Hia', bo: 'phap', cap: 3, tc: 'canbang', phe: { mau: 1 }, loi: 'Kính chào! Xin phép được giả làm quân của ngài.', sao2: ['mau', 8], sao3: ['vong', 6] },
    { ten: 'Nghệ Sĩ Vĩ Cầm', anh: 'Nghệ Sĩ Vĩ Cầm', bo: 'phap', cap: 3, tc: 'kiemsoat', phe: { mau: 2, san: ['Enchanted Violinist'] }, loi: 'Khúc bi ai này viết riêng cho quân của bạn.', sao2: ['mau', 8], sao3: ['ha', 5] },
    { ten: 'Cú Thần', anh: 'Cú Thần Ba Mắt', bo: 'phap', cap: 3, tc: 'tichluy', san: 'rungtrang', phe: { mau: 1, phep: ['Summon Three-Eyed Owl'], xxManh: 1 }, loi: 'Lá trên tay bạn... ta thấy hết rồi.', sao2: ['mau', 7], sao3: ['vong', 7] },
    { ten: 'Vũ Nữ Lửa Hồng', anh: 'Vũ Nữ Lửa Hồng', bo: 'phap', cap: 3, tc: 'tancong', san: 'nuilua', phe: { san: ['Rose Fire Dancer'] }, chung: { nuiLua: 1 }, doi: [['Purge', 'Steady Gaze']], loi: 'Nhảy trên dung nham, ai chậm chân người đó cháy!', sao2: ['mau', 5], sao3: ['vong', 5] },
    { ten: 'Tiên Nữ Mélusine', anh: 'Tiên Nữ Mélusine', bo: 'phap', cap: 4, tc: 'canbang', trum: true, phe: { mau: 1, phep: ['Summon Seaside Raven'], rut: 6 }, loi: 'Thứ bảy đừng nhìn ta. Hôm nay thì cứ nhìn cho kỹ.', sao2: ['mau', 6], sao3: ['vong', 7] },
  ] },
  { ma: 'nghe', ten: 'Bến Cảng Đêm', san: 'bencang', man: [
    { ten: 'Lái Buôn Nhanh Tay', anh: 'Lái Buôn Nhanh Tay', bo: 'nghe', cap: 3, tc: 'tichluy', phe: { rut: 6 }, loi: 'Mua ba tặng một, thua không trả lại nhé.', sao2: ['mau', 8], sao3: ['vong', 6] },
    { ten: 'Xạ Thủ Cột Buồm', anh: 'Xạ Thủ Cột Buồm', bo: 'nghe', cap: 3, tc: 'tancong', mauCan: -4, phe: { san: ['Stormwind Sniper'] }, loi: 'Bạn không thấy tôi. Tôi thì thấy bạn.', sao2: ['mau', 7], sao3: ['ha', 5] },
    { ten: 'Nhện Hầm Tàu', anh: 'Nhện Đen Hầm Tàu', bo: 'nghe', cap: 3, tc: 'kiemsoat', phe: { san: ['Sleeping Widow'], mau: -2 }, loi: '(tiếng tơ căng trong bóng tối)', sao2: ['mau', 7], sao3: ['ha', 6] },
    { ten: 'Quỷ Mũi Tàu', anh: 'Quỷ Giả Mũi Tàu', bo: 'nghe', cap: 4, tc: 'tancong', san: 'nuituyet', mauCan: -4, phe: { phep: ['Summon False Demon'] }, chung: { suongMu: 1 }, loi: 'Tàu này không có bến về.', sao2: ['mau', 7], sao3: ['vong', 6] },
    { ten: 'Thuyền Chủ Trăng Đỏ', anh: 'Thuyền Chủ Trăng Đỏ', bo: 'nghe', cap: 4, tc: 'canbang', trum: true, phe: { phep: ['Summon Masked Wolf'] }, loi: 'Trăng đỏ lên rồi. Nhổ neo!', sao2: ['mau', 6], sao3: ['vong', 6] },
  ] },
  { ma: 'cuoi', ten: 'Đỉnh Vô Cực', san: 'nuituyet', man: [
    { ten: 'Arthur Tái Chiến', anh: 'Vua Arthur Thánh Kiếm', bo: 'anh', cap: 4, tc: 'tancong', trum: true, san: 'bantron', mauCan: -1, phe: { mau: 2, phep: ['Summon Silver Snake', 'Empower'], san: ['Gilder'] }, loi: 'Lần này cả Bàn Tròn đứng sau ta.', sao2: ['mau', 6], sao3: ['vong', 7] },
    { ten: 'Bari Tái Chiến', anh: 'Công Chúa Bari', bo: 'han', cap: 4, tc: 'kiemsoat', trum: true, san: 'hanok', phe: { san: ['Living Doll'], phep: ['Summon Blood Puppet'] }, loi: 'Lời nguyền cũ, nợ mới.', sao2: ['mau', 6], sao3: ['ha', 6] },
    { ten: 'Mélusine Tái Chiến', anh: 'Tiên Nữ Mélusine', bo: 'phap', cap: 4, tc: 'tichluy', trum: true, san: 'vuonhong', phe: { mau: 1, phep: ['Summon Seaside Raven', 'Summon Three-Eyed Owl'], rut: 6 }, loi: 'Hoa hồng đẹp nhất là lúc sắp tàn.', sao2: ['mau', 6], sao3: ['vong', 7] },
    { ten: 'Otohime Tái Chiến', anh: 'Công Chúa Otohime', bo: 'nhat', cap: 4, tc: 'canbang', trum: true, san: 'longcung', phe: { mau: -2, phep: ['Summon Blue Jaguar'] }, chung: { thieng: 1 }, loi: 'Chiếc hộp ta tặng, ngươi đã mở chưa?', sao2: ['mau', 5], sao3: ['vong', 8] },
    { ten: 'Trăng Đỏ Tái Chiến', anh: 'Thuyền Chủ Trăng Đỏ', bo: 'nghe', cap: 4, tc: 'tancong', trum: true, san: 'bencang', mauCan: -4, phe: { mau: 1, phep: ['Summon Masked Wolf', 'Summon False Demon'] }, chung: { suongMu: 1 }, loi: 'Chuyến tàu cuối. Không có vé về.', sao2: ['mau', 5], sao3: ['vong', 6] },
    { ten: 'Nhị Lang Vô Cực', anh: 'Chiến Thần Nhị Lang', bo: 'trung', cap: 4, tc: 'canbang', trum: true, san: 'nuilua', phe: { phep: ['Summon Iron Rhino'] }, chung: { nuiLua: 1 }, loi: 'Ngươi đã lên tới đỉnh. Giờ đánh đổ nó đi.', sao2: ['mau', 4], sao3: ['vong', 5] },
  ] },
];

// bộ bài thật của đối thủ ở một màn: null nếu dùng bộ mặc định
export function baiCuaMan(man, dsLa, tenGoc, LA) {
  if (!man.doi) return null;
  const kieu = Object.fromEntries(dsLa.map(tenGoc).filter((k) => LA[k]).map((k) => [k, 3]));
  for (const [bo, them] of man.doi) { delete kieu[bo]; kieu[them] = 3; }
  return kieu;
}
const CHU_SAN = { nuiLua: (n) => `Dung nham: cuối vòng mỗi Tướng chịu ${n} sát thương`, suongMu: (n) => `Sương mù: mỗi vòng ${n} xúc xắc mặt mạnh của mỗi bên tụt bậc`, thieng: (n) => `Suối thiêng: cuối vòng mỗi Tướng hồi ${n} máu` };
// mô tả luật riêng của màn bằng chữ
// ưu thế của đối thủ trong một màn. bu: mức cộng trừ máu cân bằng của bộ bài (null khi chơi Luật gốc); mauCan: mức riêng của màn khi chơi máu cân bằng
export const pheMan = (man, bu = null) => ({ ...man.phe, mau: bu === null ? man.phe?.mau ?? 0 : man.mauCan ?? (man.phe?.mau ?? 0) + bu });
export function moTaMan(man, ten, mauDich = null) {
  const f = man.phe ?? {}, ra = [];
  if (mauDich !== null) ra.push(`Tướng địch có ${mauDich} máu`);
  if (f.san?.length) ra.push('Có sẵn trên sân: ' + f.san.map(ten).join(', '));
  if (f.phep?.length) ra.push('Có sẵn phép: ' + [...new Set(f.phep)].map((k) => ten(k) + (f.phep.filter((x) => x === k).length > 1 ? ` ×${f.phep.filter((x) => x === k).length}` : '')).join(', '));
  if (f.rut) ra.push(`Địch rút tới ${f.rut} lá mỗi vòng`);
  if (f.xxManh) ra.push(`Địch có sẵn ${f.xxManh} xúc xắc mặt mạnh mỗi vòng`);
  if (f.hoiTuong) ra.push(`Tướng địch hồi ${f.hoiTuong} máu mỗi vòng`);
  if (man.doi) ra.push('Bài lạ: ' + man.doi.map(([, k]) => ten(k)).join(', '));
  for (const [k, n] of Object.entries(man.chung ?? {})) ra.push(CHU_SAN[k](n));
  return ra;
}
// điều kiện "còn từ n máu" hạ theo tỉ lệ khi Tướng của bạn bị bớt máu để cân bằng
export const tiLeMau = (goc, nay) => Math.min(1, nay / goc);
const nguongMau = (n, tl) => Math.max(1, Math.round(n * tl));
export const chuSao = (d, tl = 1) => ({ mau: `Tướng còn từ ${nguongMau(d[1], tl)} máu`, vong: `Thắng trong ${d[1]} vòng`, ha: `Hạ từ ${d[1]} đơn vị địch` }[d[0]]);
// số sao đạt được khi thắng
export function tinhSao(man, van) {
  const p = van.st.nguoi[0], dat = (d) => (d[0] === 'mau' ? p.pb.mau - p.pb.wound >= nguongMau(d[1], tiLeMau(van.DL[p.pb.k].mau, p.pb.mau)) : d[0] === 'vong' ? van.st.vong <= d[1] : van.st.ha[0] >= d[1]);
  return [true, dat(man.sao2), dat(man.sao3)];
}
