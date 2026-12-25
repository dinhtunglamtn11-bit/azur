// Thông tin kĩ năng BỘ 4 · Tiếng Hàn. Mặt sau lá bài đọc chữ từ file này.
// Luật đấu chưa chốt: sửa sao, công, máu, kĩ năng ở đây, không phải vẽ lại.
//   ten      : phải trùng khớp tên đăng ký trong the-ve-han.js (đổi tên thì đổi cả hai nơi)
//   sao      : 1-5 (đề xuất, file Excel không ghi)
//   cong/mau : null = lá không phải đơn vị, không có chỉ số
//   goc      : tên lá tương ứng trong file Excel (Ashes Reborn), để đối chiếu
export const THE_HAN = [
  { ten: 'Công Chúa Bari', bo: 'han', sao: 5, loai: 'Tướng', cong: null, mau: 19, hoiPhuc: null,
    kiNang: 'Tiếng Gọi Vong Linh', gia: '1 xúc xắc cơ bản · 1 lần mỗi lượt', moTa: 'Sau khi có một đơn vị bị hạ, được gây 1 sát thương lên một tướng.', oSanDau: 4, oPhep: 4, goc: 'Jessa Na Ni (Screams of the Departed)' },
  { ten: 'Mặt Nạ Kinh Hoàng', bo: 'han', sao: 4, loai: 'Phép hành động · lá riêng của tướng', cong: null, mau: null, hoiPhuc: null,
    kiNang: 'Hiến Một, Đuổi Một', gia: '1 hành động chính + 1 xúc xắc cơ bản', moTa: 'Hạ một đơn vị của bạn. Nếu đã hạ, gỡ khỏi tướng của bạn số dấu bị thương bằng chỉ số hồi phục của đơn vị đó, rồi loại một đơn vị địch khỏi sân.', goc: 'Fear' },
  { ten: 'Thần Cung Chu Mông', bo: 'han', sao: 4, loai: 'Đồng minh', cong: 3, mau: 3, hoiPhuc: 2,
    kiNang: 'Mũi Tên Máu', gia: '1 hành động chính + 1 Lễ Nghi (mặt mạnh) + 1 Mê Hoặc (mặt lớp) + 1 cơ bản', moTa: 'Dùng 1 hành động phụ, đặt 1 dấu bị thương lên chính lá này: gây 1 sát thương lên một đơn vị.', goc: 'Blood Archer' },
  { ten: 'Ngọc Cáo Bất Tử', bo: 'han', sao: 3, loai: 'Phép gắn', cong: null, mau: null, hoiPhuc: null,
    kiNang: 'Tim Ngọc Không Tắt', gia: '1 hành động phụ + 1 Mê Hoặc (mặt lớp)', moTa: 'Gắn lên một đơn vị: +1 máu, +1 hồi phục. Nếu là đồng minh, khi bị hạ được đưa về tay chủ (vẫn hoạt động khi kiệt sức).', goc: 'Undying Heart' },
  { ten: 'Bà Đồng Múa Quạt', bo: 'han', sao: 3, loai: 'Đồng minh', cong: 0, mau: 2, hoiPhuc: 1,
    kiNang: 'Lễ Máu', gia: '1 hành động chính + 1 Lễ Nghi (mặt lớp)', moTa: 'Khi bị hạ bởi phép, kĩ năng hoặc sức mạnh xúc xắc của chính bạn: gỡ 1 dấu bị thương khỏi tướng rồi nâng 1 xúc xắc lên một bậc (vẫn hoạt động khi kiệt sức).', goc: 'Blood Shaman' },
  { ten: 'Đồng Tử Nhân Sâm', bo: 'han', sao: 3, loai: 'Đồng minh', cong: 0, mau: 3, hoiPhuc: 1,
    kiNang: 'Nối Đau', gia: '1 hành động chính + 1 Lễ Nghi (mặt lớp) + 1 Mê Hoặc hoặc Đồng Cảm (mặt lớp)', moTa: 'Dùng 1 hành động phụ: chuyển 1 dấu bị thương từ lá này sang một tướng.', goc: 'Living Doll' },
  { ten: 'Chỉ Đỏ Tiếp Sinh', bo: 'han', sao: 2, loai: 'Phép đặt sẵn', cong: null, mau: null, hoiPhuc: null,
    kiNang: 'Truyền Sinh Lực', gia: 'Đặt: 1 hành động chính', moTa: 'Dùng 1 hành động phụ, xoay lá, trả 1 Mê Hoặc và 1 Lễ Nghi (mặt lớp): gây 2 sát thương lên một đơn vị của bạn. Nếu đã gây, được gỡ 2 dấu bị thương khỏi một đơn vị khác của bạn, hoặc 1 dấu khỏi tướng.', goc: 'Blood Transfer' },
  { ten: 'Búp Rơm Kết Hình', bo: 'han', sao: 2, loai: 'Phép đặt sẵn', cong: null, mau: null, hoiPhuc: null,
    kiNang: 'Gọi Hình Nhân', gia: 'Đặt: 1 hành động chính', moTa: 'Dùng 1 hành động chính, xoay lá, trả 1 Lễ Nghi (mặt lớp): đặt 1 Hình Nhân Bị Nguyền lên sân của một người chơi, kể cả đối thủ.', goc: 'Summon Blood Puppet' },
  { ten: 'Kéo Vàng Cắt Dây', bo: 'han', sao: 2, loai: 'Phép đặt sẵn', cong: null, mau: null, hoiPhuc: null,
    kiNang: 'Cắt Đứt Phép Gắn', gia: 'Đặt: 1 hành động chính', moTa: 'Dùng 1 hành động chính, xoay lá, trả 1 Lễ Nghi (mặt lớp) + 1 cơ bản: gây 2 sát thương lên một đơn vị của bạn. Nếu đã gây, được bỏ một phép gắn.', goc: 'Cut the Strings' },
  { ten: 'Tiếng Khóc Cuối Cùng', bo: 'han', sao: 2, loai: 'Phép phản ứng', cong: null, mau: null, hoiPhuc: null,
    kiNang: 'Lời Trăng Trối', gia: '1 Lễ Nghi (mặt mạnh)', moTa: 'Dùng sau khi một đơn vị của bạn bị hạ: gây 2 sát thương lên một tướng.', goc: 'Final Cry' },
  { ten: 'Bùa Đỏ Thế Mạng', bo: 'han', sao: 1, loai: 'Phép phản ứng', cong: null, mau: null, hoiPhuc: null,
    kiNang: 'Đổi Hướng Đòn', gia: '1 Mê Hoặc (mặt mạnh)', moTa: 'Dùng khi tướng của bạn bị gây sát thương và bạn có đơn vị: một đơn vị của bạn nhận sát thương đó thay.', goc: 'Redirect' },
  { ten: 'Hình Nhân Bị Nguyền', bo: 'han', sao: 1, loai: 'Linh thú triệu hồi', cong: 0, mau: 2, hoiPhuc: 0,
    kiNang: 'Lời Nguyền Bám Thân', gia: 'Được gọi bằng Búp Rơm Kết Hình', moTa: 'Cuối mỗi vòng, đặt 1 dấu bị thương lên tướng của người đang giữ nó. Người đó có thể dùng 1 hành động phụ + 1 cơ bản để gây 1 sát thương lên chính lá này.', goc: 'Blood Puppet' },
];
