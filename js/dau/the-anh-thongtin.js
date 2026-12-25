// Thông tin kĩ năng BỘ 2 · Tiếng Anh. Mặt sau lá bài đọc chữ từ file này.
// Luật đấu chưa chốt: sửa sao, công, máu, kĩ năng ở đây, không phải vẽ lại.
//   ten      : phải trùng khớp tên đăng ký trong the-ve-anh.js (đổi tên thì đổi cả hai nơi)
//   sao      : 1-5 (đề xuất, file Excel không ghi)
//   cong/mau : null = lá không phải đơn vị, không có chỉ số
//   goc      : tên lá tương ứng trong file Excel (Ashes Reborn), để đối chiếu
export const THE_ANH = [
  { ten: 'Vua Arthur Thánh Kiếm', bo: 'anh', sao: 5, loai: 'Tướng', cong: null, mau: 20, hoiPhuc: null,
    kiNang: 'Hiệu Lệnh Vương Triều', gia: '1 hành động phụ + xoay tướng + 2 xúc xắc cơ bản', moTa: 'Chọn một đơn vị chưa kiệt sức của bạn. Gây lên một đơn vị chỉ định lượng sát thương bằng công của đơn vị đã chọn.', oSanDau: 4, oPhep: 5, goc: 'Maeoni Viper (Command Strike)' },
  { ten: 'Mãng Xà Lambton', bo: 'anh', sao: 4, loai: 'Linh thú triệu hồi', cong: 'X', mau: 4, hoiPhuc: 3,
    kiNang: 'Nuốt Hồn Lớn Mạnh', gia: 'Được gọi bằng Tù Và Gọi Rồng', moTa: 'Sau khi một đơn vị địch bị hạ, đặt 1 dấu lên lá này. Công X bằng số dấu đang có. Cả hai vẫn hoạt động khi lá kiệt sức.', goc: 'Silver Snake' },
  { ten: 'Tù Và Gọi Rồng', bo: 'anh', sao: 4, loai: 'Phép đặt sẵn · lá riêng của tướng', cong: null, mau: null, hoiPhuc: null,
    kiNang: 'Gọi Mãng Xà', gia: 'Đặt: 1 hành động chính', moTa: 'Dùng 1 hành động chính, xoay lá, trả 1 Mê Hoặc và 1 Tự Nhiên (mặt mạnh): gọi 1 Mãng Xà Lambton. Có 2 bản trên bàn phép: rắn được 1 dấu; 3 bản: thêm 1 dấu nữa. Phép đối thủ không tác động được lá này.', goc: 'Summon Silver Snake' },
  { ten: 'Merlin Sách Phép', bo: 'anh', sao: 3, loai: 'Phép hành động', cong: null, mau: null, hoiPhuc: null,
    kiNang: 'Mở Kho Ký Ức', gia: '1 hành động chính + 1 Mê Hoặc (mặt lớp) + 1 cơ bản', moTa: 'Tìm trong chồng rút 1 lá tuỳ ý và đưa lên tay, rồi xáo lại chồng rút.', goc: 'Open Memories' },
  { ten: 'Chén Thánh Ban Lực', bo: 'anh', sao: 3, loai: 'Phép đặt sẵn', cong: null, mau: null, hoiPhuc: null,
    kiNang: 'Phước Lành Dồn Tụ', gia: 'Đặt: 1 hành động phụ + 1 xúc xắc cơ bản', moTa: 'Dùng 1 hành động chính, xoay lá, trả 1 Tự Nhiên hoặc 1 Đồng Cảm (mặt lớp): đặt 1 dấu lên một đơn vị của bạn. Từ 2 bản: được gỡ tuỳ ý số dấu trên một đơn vị của bạn, rồi gây ngần ấy sát thương lên một đơn vị.', goc: 'Empower' },
  { ten: 'Vàng Nung Chảy', bo: 'anh', sao: 3, loai: 'Phép hành động', cong: null, mau: null, hoiPhuc: null,
    kiNang: 'Rót Vàng Nóng', gia: '1 hành động chính + 2 Tự Nhiên (mặt lớp)', moTa: 'Đặt 3 dấu bị thương lên một đơn vị địch.', goc: 'Molten Gold' },
  { ten: 'Áo Choàng Hoàng Kim', bo: 'anh', sao: 2, loai: 'Phép phản ứng', cong: null, mau: null, hoiPhuc: null,
    kiNang: 'Màn Vàng Hộ Vệ', gia: '1 Mê Hoặc (mặt mạnh)', moTa: 'Dùng khi đối thủ chỉ định đơn vị của bạn bằng phép, kĩ năng hoặc sức mạnh xúc xắc. Huỷ hiệu ứng đó và phần còn lại của nó.', goc: 'Golden Veil' },
  { ten: 'Đàn Tiên Mê Hoặc', bo: 'anh', sao: 2, loai: 'Phép đặt sẵn', cong: null, mau: null, hoiPhuc: null,
    kiNang: 'Khúc Đàn Ru Mộng', gia: 'Đặt: 1 hành động chính', moTa: 'Dùng 1 hành động phụ, xoay lá, trả 2 Mê Hoặc (mặt lớp): đến hết lượt, một đơn vị của bạn không thể bị chặn hay đỡ đòn.', goc: 'Hypnotize' },
  { ten: 'Đá Thiêng Đổi Chỗ', bo: 'anh', sao: 2, loai: 'Phép hành động', cong: null, mau: null, hoiPhuc: null,
    kiNang: 'Hoán Chuyển', gia: '1 hành động chính + 1 Mê Hoặc (mặt lớp) + 1 cơ bản', moTa: 'Chuyển 1 dấu từ một lá (không phải tướng) sang một lá khác (không phải tướng) do cùng người chơi điều khiển.', goc: 'Transfer' },
  { ten: 'Nhẫn Vàng Gọi Tinh', bo: 'anh', sao: 2, loai: 'Phép đặt sẵn', cong: null, mau: null, hoiPhuc: null,
    kiNang: 'Gọi Thợ Vàng', gia: 'Đặt: 1 hành động chính + 1 Mê Hoặc (mặt lớp)', moTa: 'Dùng 1 hành động chính, xoay lá, trả 1 Tự Nhiên (mặt lớp): gọi 1 Tiểu Yêu Thợ Vàng. Được gây 1 sát thương lên một đơn vị.', goc: 'Summon Gilder' },
  { ten: 'Bàn Tròn Triệu Tập', bo: 'anh', sao: 1, loai: 'Phép hành động', cong: null, mau: null, hoiPhuc: null,
    kiNang: 'Hội Quân', gia: '1 hành động chính', moTa: 'Đổi 3 xúc xắc trong kho sẵn dùng sang mặt tuỳ ý.', goc: 'Call Upon the Realms' },
  { ten: 'Suối Tiên Hồi Sức', bo: 'anh', sao: 1, loai: 'Phép hành động', cong: null, mau: null, hoiPhuc: null,
    kiNang: 'Tỉnh Táo', gia: '1 hành động chính + 1 Mê Hoặc (mặt lớp) + 1 cơ bản', moTa: 'Gỡ toàn bộ dấu kiệt sức khỏi một đơn vị.', goc: 'Refresh' },
  { ten: 'Tiểu Yêu Thợ Vàng', bo: 'anh', sao: 1, loai: 'Linh thú triệu hồi', cong: 0, mau: 2, hoiPhuc: 0,
    kiNang: 'Đỡ Đòn Để Lại Vàng', gia: 'Được gọi bằng Nhẫn Vàng Gọi Tinh', moTa: 'Được đỡ đòn cho đơn vị khác đang bị đánh. Khi bị hạ, được đặt 1 dấu lên một đơn vị (vẫn hoạt động khi kiệt sức).', goc: 'Gilder' },
];
