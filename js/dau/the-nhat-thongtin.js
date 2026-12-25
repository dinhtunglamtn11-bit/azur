// Thông tin kĩ năng BỘ 3 · Tiếng Nhật. Mặt sau lá bài đọc chữ từ file này.
// Luật đấu chưa chốt: sửa sao, công, máu, kĩ năng ở đây, không phải vẽ lại.
//   ten      : phải trùng khớp tên đăng ký trong the-ve-nhat.js (đổi tên thì đổi cả hai nơi)
//   sao      : 1-5 (đề xuất, file Excel không ghi)
//   cong/mau : null = lá không phải đơn vị, không có chỉ số
//   goc      : tên lá tương ứng trong file Excel (Ashes Reborn), để đối chiếu
export const THE_NHAT = [
  { ten: 'Công Chúa Otohime', bo: 'nhat', sao: 5, loai: 'Tướng', cong: null, mau: 16, hoiPhuc: null,
    kiNang: 'Thuỷ Cầu Long Cung', gia: '1 hành động phụ + xoay tướng + 1 Tự Nhiên (mặt lớp)', moTa: 'Gây 2 sát thương lên một đơn vị chỉ định.', oSanDau: 8, oPhep: 4, goc: 'Aradel Summergaard (Water Blast)' },
  { ten: 'Miêu Yêu Lửa Xanh', bo: 'nhat', sao: 4, loai: 'Linh thú triệu hồi', cong: 1, mau: 2, hoiPhuc: 0,
    kiNang: 'Ánh Nhìn Thôi Miên', gia: 'Được gọi bằng Phù Chú Gọi Miêu', moTa: 'Khi được tuyên bố tấn công, được chọn một đơn vị địch: nó không thể chặn hay đỡ đòn đến hết lượt.', goc: 'Blue Jaguar' },
  { ten: 'Phù Chú Gọi Miêu', bo: 'nhat', sao: 4, loai: 'Phép đặt sẵn · lá riêng của tướng', cong: null, mau: null, hoiPhuc: null,
    kiNang: 'Gọi Miêu Yêu', gia: 'Đặt: 1 hành động chính', moTa: 'Dùng 1 hành động chính, xoay lá, trả 2 xúc xắc cơ bản: gọi 1 Miêu Yêu Lửa Xanh ra sân.', goc: 'Summon Blue Jaguar' },
  { ten: 'Bách Quỷ Dạ Hành', bo: 'nhat', sao: 3, loai: 'Phép hành động', cong: null, mau: null, hoiPhuc: null,
    kiNang: 'Đoàn Yêu Tràn Phố', gia: '1 hành động phụ + 1 Ảo Ảnh và 1 Tự Nhiên (mặt mạnh)', moTa: 'Gây sát thương lên một đơn vị, bằng số đơn vị bạn đang có trên sân. Được rút 1 lá.', goc: 'Out of the Mist' },
  { ten: 'Bão Sương Lốc Xoáy', bo: 'nhat', sao: 3, loai: 'Phép hành động', cong: null, mau: null, hoiPhuc: null,
    kiNang: 'Cuồng Phong Quét Trận', gia: '1 hành động chính + 1 Ảo Ảnh và 1 Tự Nhiên (mặt lớp)', moTa: 'Gây 1 sát thương lên tất cả đơn vị của đối thủ. Được rút 1 lá.', goc: 'Mist Typhoon' },
  { ten: 'Tanuki Khổng Lồ', bo: 'nhat', sao: 3, loai: 'Phép gắn', cong: null, mau: null, hoiPhuc: null,
    kiNang: 'Lá Thần Hoá To', gia: '1 hành động chính + 1 Tự Nhiên (mặt lớp) + 1 cơ bản', moTa: 'Chỉ gắn lên đơn vị có công từ 2 trở xuống: +4 công, +4 máu. Phép đối thủ không tác động được lá này. Bỏ lá này vào cuối vòng.', goc: 'Massive Growth' },
  { ten: 'Gương Thần Soi Nước', bo: 'nhat', sao: 2, loai: 'Phép gắn', cong: null, mau: null, hoiPhuc: null,
    kiNang: 'Phản Chiếu Hư Không', gia: '1 hành động phụ + 1 Ảo Ảnh hoặc 1 Thời Gian (mặt lớp)', moTa: 'Gắn lên một đơn vị: đơn vị đó bị coi như không có kĩ năng nào. Bỏ lá này vào cuối vòng.', goc: 'Reflections in the Water' },
  { ten: 'Giáp Rễ Cổ Thụ', bo: 'nhat', sao: 2, loai: 'Phép gắn', cong: null, mau: null, hoiPhuc: null,
    kiNang: 'Vỏ Cây Hộ Thân', gia: '1 hành động phụ + 1 Tự Nhiên (mặt lớp)', moTa: 'Gắn lên một đơn vị: +1 máu. Mỗi khi bị gây sát thương, ngăn 1 sát thương (vẫn hoạt động khi kiệt sức).', goc: 'Root Armor' },
  { ten: 'Daruma Trừng Mắt', bo: 'nhat', sao: 2, loai: 'Phép hành động', cong: null, mau: null, hoiPhuc: null,
    kiNang: 'Nhìn Cứng Người', gia: '1 hành động chính + 2 Ảo Ảnh (mặt lớp)', moTa: 'Đặt 2 dấu kiệt sức lên một đơn vị.', goc: 'Steady Gaze' },
  { ten: 'Sư Thầy Bướm Mộng', bo: 'nhat', sao: 2, loai: 'Linh thú triệu hồi', cong: 1, mau: 1, hoiPhuc: 0,
    kiNang: 'Từ Bi Hồi Sức', gia: 'Được gọi bằng Lồng Đèn Gọi Bướm', moTa: 'Được đỡ đòn cho đơn vị khác đang bị đánh. Khi bị hạ, được gỡ 1 dấu bị thương khỏi một đơn vị hoặc tướng (vẫn hoạt động khi kiệt sức).', goc: 'Butterfly Monk' },
  { ten: 'Mộc Linh Gốc Cây', bo: 'nhat', sao: 1, loai: 'Linh thú triệu hồi', cong: 1, mau: 1, hoiPhuc: 0,
    kiNang: 'Linh Hồn Nhỏ', gia: 'Được gọi bằng Chuông Gió Gọi Linh', moTa: 'Không có kĩ năng.', goc: 'Mist Spirit' },
  { ten: 'Chuông Gió Gọi Linh', bo: 'nhat', sao: 1, loai: 'Phép đặt sẵn', cong: null, mau: null, hoiPhuc: null,
    kiNang: 'Gọi Mộc Linh', gia: 'Đặt: 1 hành động chính', moTa: 'Dùng 1 hành động chính, xoay lá, trả 1 Ảo Ảnh (mặt lớp): gọi 1 Mộc Linh Gốc Cây. Trả thêm 1 cơ bản để gọi thêm 1 con.', goc: 'Summon Mist Spirit' },
  { ten: 'Lồng Đèn Gọi Bướm', bo: 'nhat', sao: 1, loai: 'Phép đặt sẵn', cong: null, mau: null, hoiPhuc: null,
    kiNang: 'Gọi Sư Thầy', gia: 'Đặt: 1 hành động chính', moTa: 'Dùng 1 hành động chính, xoay lá, trả 1 Tự Nhiên (mặt mạnh): gọi 1 Sư Thầy Bướm Mộng ra sân.', goc: 'Summon Butterfly Monk' },
  { ten: 'Quạt Tengu Đổi Gió', bo: 'nhat', sao: 1, loai: 'Phép đặt sẵn', cong: null, mau: null, hoiPhuc: null,
    kiNang: 'Xoay Chiều Gió', gia: 'Đặt: 1 hành động chính + 1 Ảo Ảnh (mặt lớp)', moTa: 'Dùng 1 hành động phụ, xoay lá: đổi 2 xúc xắc trong kho sẵn dùng sang mặt tuỳ ý.', goc: 'Shifting Mist' },
];
