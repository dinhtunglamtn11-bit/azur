// Lá bổ sung của bản mở rộng. Kĩ năng tự thiết kế, không có trong file Excel.
// THE_TIEPVIEN : mỗi bộ cũ 1 lá, gặp trong phần thưởng Leo tháp. nguon = bộ của lá.
// THE_DACBIET  : quân chỉ có trong màn chơi (ấn, người cầm đèn, quân của trùm và quái).
// THE_QUAI     : quái khổng lồ (Săn quái). chieu: bảng chiêu, mã trùng bảng CHIEU trong luat.js.
export const THE_TIEPVIEN = [
  { ten: 'Đại Thánh Cân Đẩu Vân', bo: 'trung', nguon: 'trung', sao: 5, loai: 'Đồng minh', cong: 3, mau: 2, hoiPhuc: 1,
    kiNang: 'Cân Đẩu Vân', gia: '1 hành động chính + 1 Tự Nhiên (mặt mạnh) + 1 Lễ Nghi (mặt lớp) + 1 cơ bản', moTa: 'Cân đẩu vân: tấn công và hạ được quân địch thì không bị kiệt sức.', goc: 'Dai Thanh' },
  { ten: 'Robin Hood Rừng Xanh', bo: 'anh', nguon: 'anh', sao: 4, loai: 'Đồng minh', cong: 2, mau: 2, hoiPhuc: 1,
    kiNang: 'Lấy Của Người Giàu', gia: '1 hành động chính + 1 Tự Nhiên và 1 Mê Hoặc (mặt lớp)', moTa: 'Khi vào sân, nếu đối thủ có nhiều lá trên tay hơn bạn thì rút 2 lá.', goc: 'Robin Hood' },
  { ten: 'Momotaro Quả Đào', bo: 'nhat', nguon: 'nhat', sao: 4, loai: 'Đồng minh', cong: 2, mau: 2, hoiPhuc: 1,
    kiNang: 'Ba Người Bạn Đường', gia: '1 hành động chính + 1 Ảo Ảnh (mặt lớp) + 1 cơ bản', moTa: 'Đồng lòng: +1 công khi bạn có từ 2 đơn vị khác trên sân.', goc: 'Momotaro' },
  { ten: 'Hổ Già Hút Tẩu', bo: 'han', nguon: 'han', sao: 4, loai: 'Đồng minh', cong: 3, mau: 3, hoiPhuc: 0,
    kiNang: 'Chuyện Ngày Xửa Xưa', gia: '1 hành động chính + 1 Lễ Nghi (mặt mạnh) + 1 Mê Hoặc (mặt lớp)', moTa: 'Đỡ đòn: được đỡ thay cho đơn vị khác. Chữa lành: khi bị hạ, gỡ 1 dấu bị thương khỏi một đơn vị hoặc tướng.', goc: 'Ho Gia' },
  { ten: 'Gà Trống Gô-loa', bo: 'phap', nguon: 'phap', sao: 3, loai: 'Đồng minh', cong: 1, mau: 2, hoiPhuc: 1,
    kiNang: 'Gáy Sáng', gia: '1 hành động chính + 1 Ảo Ảnh (mặt lớp)', moTa: 'Khi vào sân, được gỡ 1 dấu kiệt sức khỏi một đơn vị khác của bạn.', goc: 'Ga Trong' },
  { ten: 'Hải Đăng Dẫn Lối', bo: 'nghe', nguon: 'nghe', sao: 3, loai: 'Phép đặt sẵn', cong: null, mau: null, hoiPhuc: null,
    kiNang: 'Ánh Đèn Trong Sương', gia: 'Đặt: 1 hành động phụ + 1 Ảo Ảnh (mặt lớp)', moTa: 'Dùng 1 hành động phụ, xoay lá: nếu trên tay có từ 3 lá trở xuống thì rút 1 lá.', goc: 'Hai Dang' },
];
const db = (ten, goc, cong, mau, hoiPhuc, kiNang, moTa, sao = 1) => ({ ten, bo: 'dich', sao, loai: 'Quân đặc biệt', cong, mau, hoiPhuc, kiNang, gia: 'Chỉ có trong màn chơi', moTa, goc });
export const THE_DACBIET = [
  db('Người Cầm Đèn', 'Nguoi Cam Den', 0, 8, 1, 'Giữ Lửa Đêm Dài', 'Bất động: không tấn công, chặn, đỡ hay phản đòn. Nếu người này bị hạ, bạn thua.', 3),
  db('Ấn Đỏ', 'An Do', 0, 4, 0, 'Tiếp Sức', 'Bất động. Còn Ấn này, quân cùng phe được +1 công. Còn bất kì Ấn nào, tướng cùng phe không chịu sát thương.', 3),
  db('Ấn Xanh', 'An Xanh', 0, 4, 0, 'Chữa Lành', 'Bất động. Cuối mỗi vòng, quân khác cùng phe được gỡ hết dấu bị thương. Còn bất kì Ấn nào, tướng cùng phe không chịu sát thương.', 3),
  db('Ấn Vàng', 'An Vang', 0, 4, 0, 'Trừng Phạt', 'Bất động. Đầu mỗi vòng, gây 1 sát thương lên đơn vị khỏe nhất của đối thủ. Còn bất kì Ấn nào, tướng cùng phe không chịu sát thương.', 3),
  db('Phân Thân Hồ Ly', 'Phan Than', 2, 1, 0, 'Bóng Cáo', 'Không có kĩ năng.', 2),
  db('Mảnh Thời Gian', 'Manh Gio', 1, 2, 0, 'Kim Đồng Hồ Gãy', 'Đỡ đòn: được đỡ thay cho đơn vị khác.', 2),
  db('Cá Con Răng Nhọn', 'Ca Con', 1, 1, 0, 'Bầy Cá Đói', 'Mỗi con còn trên sân làm Cả Bầy Lao Vào mạnh thêm 1.', 1),
  db('Rễ Quái', 'Re Quai', 0, 3, 1, 'Quấn Chặt', 'Đỡ đòn: được đỡ thay cho đơn vị khác.', 1),
];
const quai = (ten, goc, mau, sao, moTa, chieu) => ({ ten, bo: 'dich', sao, loai: 'Tướng', cong: null, mau, hoiPhuc: null, kiNang: 'Quái khổng lồ', gia: 'Không dùng bài và xúc xắc', moTa, oSanDau: 6, oPhep: 0, goc, chieu });
export const THE_QUAI = {
  ngutinh: [quai('Ngư Tinh', 'Ngu Tinh', 32, 4, 'Mỗi vòng ra 2 chiêu, báo trước chiêu kế tiếp. Còn từ nửa máu trở xuống thì ra 3 chiêu.', ['quay', 'song', 'nuot', 'cacon', 'bay'])],
  moctinh: [quai('Mộc Tinh', 'Moc Tinh', 36, 4, 'Mỗi vòng ra 2 chiêu, báo trước chiêu kế tiếp. Còn từ nửa máu trở xuống thì ra 3 chiêu.', ['resiet', 'mocre', 'hutnhua', 'baola', 'quatcanh'])],
  chantinh: [quai('Chằn Tinh', 'Chan Tinh', 34, 5, 'Mỗi vòng ra 2 chiêu, báo trước chiêu kế tiếp. Còn từ nửa máu trở xuống thì ra 3 chiêu.', ['phunlua', 'quatduoi', 'nuot', 'gam', 'laodau'])],
};
// tên hình đối thủ vẽ trong the-ve-dich.js (chỉ là chân dung, không phải lá bài)
export const TEN_DOITHU = ['Hồn Canh Miếu', 'Quan Rước Đèn', 'Thầy Pháp Ba Ấn', 'Kiếm Khách Dưới Trăng', 'Cửu Vĩ Hồ', 'Cửu Vĩ Hồ Nổi Lửa', 'Cửu Vĩ Hồ Chín Đuôi', 'Lái Đò Nước Lớn', 'Người Sói Đêm Rằm', 'Lính Gác Cầu', 'Bóng Trong Gương', 'Thần Thời Gian', 'Thần Thời Gian Cạn Cát'];
