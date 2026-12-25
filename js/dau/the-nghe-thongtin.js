// Thông tin kĩ năng BỘ 6 · BC + HSKK + TOEIC. Mặt sau lá bài đọc chữ từ file này.
// Luật đấu chưa chốt: sửa sao, công, máu, kĩ năng ở đây, không phải vẽ lại.
//   ten      : phải trùng khớp tên đăng ký trong the-ve-nghe.js (đổi tên thì đổi cả hai nơi)
//   sao      : 1-5 (đề xuất, file Excel không ghi)
//   cong/mau : null = lá không phải đơn vị, không có chỉ số
//   goc      : tên lá tương ứng trong file Excel (Ashes Reborn), để đối chiếu
export const THE_NGHE = [
  { ten: 'Thuyền Chủ Trăng Đỏ', bo: 'nghe', sao: 5, loai: 'Tướng', cong: null, mau: 16, hoiPhuc: null,
    kiNang: 'Bóng Đêm Khoá Phép', gia: '1 hành động phụ + xoay tướng + 1 xúc xắc cơ bản', moTa: 'Đặt 1 dấu kiệt sức lên một phép đặt sẵn chưa kiệt sức của một đối thủ.', oSanDau: 7, oPhep: 4, goc: 'Noah Redmoon (Shadow Target)' },
  { ten: 'Còi Sương Gọi Sói', bo: 'nghe', sao: 4, loai: 'Phép đặt sẵn · lá riêng của tướng', cong: null, mau: null, hoiPhuc: null,
    kiNang: 'Gọi Sói Biển', gia: 'Đặt: 1 hành động phụ + 1 xúc xắc cơ bản', moTa: 'Dùng 1 hành động phụ, xoay lá, trả 1 Ảo Ảnh (mặt lớp): gọi 1 Sói Biển Che Mặt. Có từ 2 bản trên bàn phép và trả bằng mặt mạnh: được thêm 1 hành động phụ.', goc: 'Summon Masked Wolf' },
  { ten: 'Thuyền Ma Sương Mù', bo: 'nghe', sao: 4, loai: 'Phép gắn', cong: null, mau: null, hoiPhuc: null,
    kiNang: 'Tan Vào Sương', gia: '1 hành động chính + 1 Ảo Ảnh (mặt lớp)', moTa: 'Gắn lên một đơn vị: hạ đơn vị đó vào cuối vòng. Nếu là đồng minh thì loại hẳn khỏi ván.', goc: 'Fade Away' },
  { ten: 'Xạ Thủ Cột Buồm', bo: 'nghe', sao: 3, loai: 'Đồng minh', cong: 2, mau: 1, hoiPhuc: 1,
    kiNang: 'Phục Kích Từ Cao', gia: '1 hành động chính + 1 Lễ Nghi và 1 Ảo Ảnh (mặt lớp)', moTa: 'Khi vào sân, được gây 1 sát thương lên một tướng. Ẩn mình: đối thủ không thể chỉ định lá này bằng đòn đánh, phép, kĩ năng hay sức mạnh xúc xắc.', goc: 'Stormwind Sniper' },
  { ten: 'Lái Buôn Nhanh Tay', bo: 'nghe', sao: 3, loai: 'Phép hành động', cong: null, mau: null, hoiPhuc: null,
    kiNang: 'Tráo Hàng', gia: '1 hành động chính + 1 Ảo Ảnh (mặt mạnh) + 1 cơ bản', moTa: 'Rút 3 lá.', goc: 'Sleight of Hand' },
  { ten: 'Đòn Lén Móc Neo', bo: 'nghe', sao: 3, loai: 'Phép phản ứng', cong: null, mau: null, hoiPhuc: null,
    kiNang: 'Đánh Úp', gia: '1 Ảo Ảnh (mặt mạnh)', moTa: 'Dùng khi đối thủ tuyên bố tấn công: gây 3 sát thương lên một đơn vị của họ đang không tấn công.', goc: 'Shadow Strike' },
  { ten: 'Bỏ Hàng Cứu Tàu', bo: 'nghe', sao: 2, loai: 'Phép đặt sẵn', cong: null, mau: null, hoiPhuc: null,
    kiNang: 'Thí Nhỏ Được Lớn', gia: 'Đặt: 1 hành động chính', moTa: 'Dùng 1 hành động chính, xoay lá, trả 1 Lễ Nghi (mặt lớp): gây 1 sát thương lên một đơn vị của bạn, rồi được gây 1 lên một đơn vị địch. Từ 2 bản, nếu cả hai chưa kiệt sức: đặt kiệt sức thay sát thương.', goc: 'Small Sacrifice' },
  { ten: 'Đổi Ca Trực Đêm', bo: 'nghe', sao: 2, loai: 'Phép đặt sẵn', cong: null, mau: null, hoiPhuc: null,
    kiNang: 'Gọi Lại', gia: 'Đặt: 1 hành động chính', moTa: 'Dùng 1 hành động chính, xoay lá, trả 1 Lễ Nghi và 1 Ảo Ảnh (mặt lớp): hạ một linh thú triệu hồi của bạn rồi đưa chính nó trở lại sân.', goc: 'Resummon' },
  { ten: 'Kiện Hàng Có Nhện', bo: 'nghe', sao: 2, loai: 'Phép phản ứng', cong: null, mau: null, hoiPhuc: null,
    kiNang: 'Ổ Nhện Bung Ra', gia: '2 Lễ Nghi (mặt lớp)', moTa: 'Dùng sau khi một đơn vị của bạn bị hạ: gọi 2 Nhện Đen Hầm Tàu ra sân.', goc: 'Summon Sleeping Widows' },
  { ten: 'Quỷ Giả Mũi Tàu', bo: 'nghe', sao: 2, loai: 'Linh thú triệu hồi', cong: 2, mau: 2, hoiPhuc: 0,
    kiNang: 'Ác Mộng', gia: 'Được gọi bằng Tượng Gỗ Hóa Quỷ', moTa: 'Khi vào sân, được gây 1 sát thương lên một đơn vị đang kiệt sức.', goc: 'False Demon' },
  { ten: 'Sói Biển Che Mặt', bo: 'nghe', sao: 1, loai: 'Linh thú triệu hồi', cong: 2, mau: 1, hoiPhuc: 0,
    kiNang: 'Sói Con Trung Thành', gia: 'Được gọi bằng Còi Sương Gọi Sói', moTa: 'Không có kĩ năng.', goc: 'Masked Wolf' },
  { ten: 'Nhện Đen Hầm Tàu', bo: 'nghe', sao: 1, loai: 'Linh thú triệu hồi', cong: 2, mau: 1, hoiPhuc: 0,
    kiNang: 'Nọc Ngủ Yên', gia: 'Được gọi bằng Kiện Hàng Có Nhện', moTa: 'Không có kĩ năng.', goc: 'Sleeping Widow' },
  { ten: 'Tượng Gỗ Hóa Quỷ', bo: 'nghe', sao: 1, loai: 'Phép đặt sẵn', cong: null, mau: null, hoiPhuc: null,
    kiNang: 'Gọi Quỷ Giả', gia: 'Đặt: 1 hành động chính', moTa: 'Dùng 1 hành động chính, xoay lá, trả 1 Ảo Ảnh (mặt lớp) + 1 cơ bản: gọi 1 Quỷ Giả Mũi Tàu ra sân.', goc: 'Summon False Demon' },
  { ten: 'Phao Cứu Đồng Đội', bo: 'nghe', sao: 1, loai: 'Phép hành động', cong: null, mau: null, hoiPhuc: null,
    kiNang: 'Vớt Người Về', gia: '1 hành động chính + 1 Lễ Nghi (mặt lớp)', moTa: 'Tìm trong chồng bỏ của bạn một đồng minh và đưa về tay.', goc: 'Bound Soul' },
];
