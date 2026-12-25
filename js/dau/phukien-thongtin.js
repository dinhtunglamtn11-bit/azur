// Chữ cho các lá tham chiếu (lấy theo sheet "Cách chơi" và "Xúc xắc - sức mạnh" trong file Excel).
export const CHU_THAM_CHIEU = {
  'tc-tunhien': { kiNang: 'Gai Rừng', gia: '1 hành động phụ + chuyển 1 xúc xắc mặt mạnh sang kho đã dùng', moTa: 'Gây 1 sát thương lên một đơn vị chỉ định.' },
  'tc-mehoac': { kiNang: 'Làm Mềm Lòng', gia: '1 hành động phụ + đặt xúc xắc mặt mạnh lên đơn vị địch', moTa: 'Đơn vị địch chưa có xúc xắc Mê Hoặc bị -1 công. Cuối vòng chuyển xúc xắc về kho đã dùng.' },
  'tc-aoanh': { kiNang: 'Làm Rối Xúc Xắc', gia: '1 hành động phụ + chuyển 1 xúc xắc mặt mạnh sang kho đã dùng', moTa: 'Chọn một đối thủ: 2 xúc xắc sẵn dùng của họ bị hạ 1 bậc (mạnh → lớp, lớp → cơ bản).' },
  'tc-lenghi': { kiNang: 'Gọi Người Về', gia: '1 hành động phụ + chuyển 1 xúc xắc mặt mạnh sang kho đã dùng', moTa: 'Lấy một đồng minh từ chồng bỏ về tay, sau đó tướng của bạn nhận 1 sát thương.' },
  'tc-vong': { kiNang: 'Trình Tự Một Vòng', gia: 'Chuẩn bị → Lượt chơi → Hồi phục', moTa: 'Chuẩn bị: tung xúc xắc đã dùng, bỏ bài tuỳ ý, rút đủ 5. Lượt: 1 hành động chính, 1 phụ. Hồi phục: hồi máu, gỡ 1 kiệt sức mỗi lá, đổi người đi trước.' },
};
