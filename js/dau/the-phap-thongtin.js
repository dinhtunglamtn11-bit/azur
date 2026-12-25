// Thông tin kĩ năng BỘ 5 · Tiếng Pháp. Mặt sau lá bài đọc chữ từ file này.
// Luật đấu chưa chốt: sửa sao, công, máu, kĩ năng ở đây, không phải vẽ lại.
//   ten      : phải trùng khớp tên đăng ký trong the-ve-phap.js (đổi tên thì đổi cả hai nơi)
//   sao      : 1-5 (đề xuất, file Excel không ghi)
//   cong/mau : null = lá không phải đơn vị, không có chỉ số
//   goc      : tên lá tương ứng trong file Excel (Ashes Reborn), để đối chiếu
export const THE_PHAP = [
  { ten: 'Tiên Nữ Mélusine', bo: 'phap', sao: 5, loai: 'Tướng', cong: null, mau: 20, hoiPhuc: null,
    kiNang: 'Tiếng Gọi Con Tim', gia: '1 hành động phụ + xoay tướng + 1 Mê Hoặc (mặt lớp)', moTa: 'Được rút 1 lá. Nếu đã rút, được bắt một người chơi bỏ 1 lá trên cùng chồng rút.', oSanDau: 5, oPhep: 4, goc: 'Saria Guideman (Heart\'s Pull)' },
  { ten: 'Lông Quạ Gọi Bầy', bo: 'phap', sao: 4, loai: 'Phép đặt sẵn · lá riêng của tướng', cong: null, mau: null, hoiPhuc: null,
    kiNang: 'Gọi Quạ Biển', gia: 'Đặt: 1 hành động chính', moTa: 'Dùng 1 hành động chính, xoay lá, trả 3 xúc xắc cơ bản: gọi 1 Quạ Biển Hung Hãn ra sân.', goc: 'Summon Seaside Raven' },
  { ten: 'Quạ Biển Hung Hãn', bo: 'phap', sao: 4, loai: 'Linh thú triệu hồi', cong: 3, mau: 2, hoiPhuc: 0,
    kiNang: 'Vồ Mồi Chớp Nhoáng', gia: 'Được gọi bằng Lông Quạ Gọi Bầy', moTa: 'Khi vào sân, được hạ một đơn vị có máu từ 2 trở xuống. Khi tấn công, gây sát thương trước đối phương.', goc: 'Seaside Raven' },
  { ten: 'Chú Mèo Đi Hia', bo: 'phap', sao: 3, loai: 'Phép phản ứng', cong: null, mau: null, hoiPhuc: null,
    kiNang: 'Mượn Áo Thay Hình', gia: '1 Ảo Ảnh hoặc 1 Đồng Cảm (mặt mạnh)', moTa: 'Dùng sau khi đối thủ tuyên bố tấn công: đến hết lượt, một đơn vị của bạn thành bản sao của một đơn vị khác, lấy tên, kĩ năng và chỉ số in trên lá đó (công X thì lấy số hiện tại).', goc: 'Strange Copy' },
  { ten: 'Sừng Dê Sung Túc', bo: 'phap', sao: 3, loai: 'Phép đặt sẵn', cong: null, mau: null, hoiPhuc: null,
    kiNang: 'Lộc Tràn Đầy', gia: 'Đặt: 1 hành động chính + 1 Ảo Ảnh (mặt lớp)', moTa: 'Dùng 1 hành động chính, xoay lá: mọi người rút tối đa 2 lá; mỗi lá không rút được hoặc không rút khiến tướng nhận 1 sát thương. Có 2 bản trên bàn phép: tướng bạn chịu bớt 1; 3 bản: bớt thêm 1.', goc: 'Abundance' },
  { ten: 'Vũ Nữ Lửa Hồng', bo: 'phap', sao: 3, loai: 'Đồng minh', cong: 3, mau: 1, hoiPhuc: 0,
    kiNang: 'Điệu Múa Phân Tâm', gia: '1 hành động chính + 1 Ảo Ảnh (mặt lớp) + 1 cơ bản', moTa: 'Dùng 1 hành động phụ, xoay lá: đặt 1 dấu kiệt sức lên một đơn vị.', goc: 'Rose Fire Dancer' },
  { ten: 'Cú Thần Ba Mắt', bo: 'phap', sao: 2, loai: 'Linh thú triệu hồi', cong: 0, mau: 2, hoiPhuc: 0,
    kiNang: 'Mắt Nhìn Thấu', gia: 'Được gọi bằng Đèn Đêm Gọi Cú', moTa: 'Khi vào sân, xem ngẫu nhiên 1 lá trên tay một đối thủ. Cuối giai đoạn chuẩn bị, một đối thủ phải tự chọn bỏ 1 lá trên tay.', goc: 'Three-Eyed Owl' },
  { ten: 'Đũa Tiên Phép Màu', bo: 'phap', sao: 2, loai: 'Phép hành động', cong: null, mau: null, hoiPhuc: null,
    kiNang: 'Đánh Thức Sức Mạnh', gia: '1 hành động chính + 1 Ảo Ảnh (mặt lớp)', moTa: 'Rút 1 lá. Đổi 5 xúc xắc trong kho sẵn dùng sang mặt tuỳ ý.', goc: 'Hidden Power' },
  { ten: 'Lửa Thiêng Thanh Tẩy', bo: 'phap', sao: 2, loai: 'Phép đặt sẵn', cong: null, mau: null, hoiPhuc: null,
    kiNang: 'Đốt Bài', gia: 'Đặt: 1 hành động chính', moTa: 'Dùng 1 hành động chính, xoay lá, trả 1 Mê Hoặc (mặt lớp): một người chơi bỏ 1 lá trên cùng chồng rút. Có từ 2 bản: được trả thêm 1 cơ bản để họ bỏ thêm 1 lá.', goc: 'Purge' },
  { ten: 'Nghệ Sĩ Vĩ Cầm', bo: 'phap', sao: 2, loai: 'Đồng minh', cong: 1, mau: 1, hoiPhuc: 1,
    kiNang: 'Khúc Ca Buồn', gia: '1 hành động chính + 1 Mê Hoặc (mặt lớp)', moTa: 'Dùng 1 hành động phụ, xoay lá: gây 1 sát thương lên một đơn vị địch. Nếu nó bị hạ, chủ của nó bỏ 1 lá trên cùng chồng rút.', goc: 'Enchanted Violinist' },
  { ten: 'Đèn Đêm Gọi Cú', bo: 'phap', sao: 1, loai: 'Phép đặt sẵn', cong: null, mau: null, hoiPhuc: null,
    kiNang: 'Gọi Cú Thần', gia: 'Đặt: 1 hành động chính', moTa: 'Dùng 1 hành động chính, xoay lá, trả 1 Mê Hoặc (mặt lớp): gọi 1 Cú Thần Ba Mắt ra sân.', goc: 'Summon Three-Eyed Owl' },
  { ten: 'Ấn Sáp Niêm Phong', bo: 'phap', sao: 1, loai: 'Phép hành động', cong: null, mau: null, hoiPhuc: null,
    kiNang: 'Khoá Phép', gia: '1 hành động chính + 1 Mê Hoặc và 1 Ảo Ảnh (mặt lớp)', moTa: 'Chọn một phép đặt sẵn của một người chơi: đặt 1 dấu kiệt sức lên nó và mọi bản cùng tên trên bàn phép của họ.', goc: 'Seal' },
  { ten: 'Hồng Gai Đồng Cảm', bo: 'phap', sao: 1, loai: 'Phép phản ứng', cong: null, mau: null, hoiPhuc: null,
    kiNang: 'Đau Cùng Chịu', gia: '1 Mê Hoặc hoặc 1 Đồng Cảm (mặt mạnh)', moTa: 'Dùng khi đối thủ làm tướng bạn bị thương: gây 2 sát thương lên một đơn vị hoặc tướng của đối thủ đó.', goc: 'Sympathy Pain' },
];
