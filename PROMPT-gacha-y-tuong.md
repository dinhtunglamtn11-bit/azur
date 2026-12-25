# Nghĩ và làm bản thử các kiểu gacha mới

Bạn nhận được file zip này là để **tự làm từ đầu đến cuối**. Mọi thứ cần tham khảo đều nằm trong thư mục này.

## Bối cảnh
OCASO là app học ngoại ngữ (web/PWA, chủ yếu dùng trên điện thoại Android). Học đúng thì được xu, ngọc; dùng để quay thẻ sưu tầm pixel 1-5 sao. Mỗi lần quay được vài **mảnh** thẻ, đủ mảnh thì có thẻ. **Không có tiền thật**: chỉ có xu kiếm bằng học.

## Việc của bạn
Đề xuất các kiểu quay thẻ **khác hẳn** hai kiểu đang có, rồi làm bản thử chơi được. Được tham khảo cái đã làm về độ chau chuốt (ánh sáng, chuyển động, âm thanh, cảm giác hồi hộp), nhưng **hình thức, thao tác và cách thức phải khác**.

## Đã có rồi, không làm lại
1. **Bảo Các:** phong bì, thư. Chọn 3 trong 9, ấn nhiều lần để mở, vệt laser sau thư, khăn bàn và nến. Thẻ 6 sao: thư pha lê vỡ ra rồi ghép hình.
2. **Thiên Cơ:** ấn giữ chồng bài giữa để triệu hồi, ngọc bay thành vòng, chọn 6 trong 9 lá úp, chạm lật từng lá, cuối cùng bày cả 6.

Vì vậy **không dùng**: phong bì, chọn N trong 9, ấn nhiều lần để mở, ấn giữ triệu hồi, lật bài úp, vòng ngọc hay cổng xoay, phá ấn, ghép mảnh bay. Đổi màu hay đổi hình một trong các kiểu trên cũng không tính là kiểu mới.

## Gợi ý hướng khác (không bắt buộc, nghĩ thêm càng tốt)
- Câu cá: quăng cần, chờ phao động, kéo đúng lúc.
- Vườn: gieo hạt, tưới, cây nở ra thẻ (có thể chờ qua ngày).
- Đèn trời: viết chữ vừa học lên đèn, thả, đèn mang quà về.
- Máy gắp hoặc máy bóng quay tay.
- Đào khảo cổ: chổi quét từng lớp đất, lộ dần hiện vật.
- Chuyến tàu hoặc thuyền buồm: chọn bến, đi và mang hàng về.
- Nấu ăn, pha trà: phối nguyên liệu ra thẻ.
- Bản đồ sao: nối các sao thành chòm.

Ưu tiên kiểu mà người chơi **làm một việc bằng tay** (kéo, vuốt, vẽ, lắc, canh giờ) và kiểu gắn được với việc học.

## Luật chung cho mọi kiểu
- Tỉ lệ rõ ràng, ghi ngay trên màn: quay xu ra 1/2/3 sao = 42/34/24%; quay ngọc ra 4/5 sao = 70/30%.
- Khéo tay hay canh giờ **không làm đổi tỉ lệ** và không làm mất xu khi trượt; kết quả định sẵn lúc trừ xu.
- Một lượt quay xong trong khoảng 15-30 giây; có nút bỏ qua.
- Thoát giữa chừng không mất mảnh.
- Không dùng chiêu gây ức chế: suýt trúng giả, đếm ngược ép mua, phạt vì nghỉ học.
- Âm thanh tạo bằng Web Audio, không tải file ngoài. Có nút tắt tiếng.
- Tôn trọng cài đặt giảm chuyển động của máy.

## Kỹ thuật
- Mỗi kiểu là một file HTML tự chạy (HTML, CSS, JS thuần, canvas), không cần cài gì, không thư viện ngoài.
- Chạy được trên màn dọc điện thoại 375x812 và máy tính bảng, điều khiển bằng ngón tay.
- Thẻ thưởng trong bản thử dùng ảnh ở `anh-mau/`.
- `tham-khao/` là code và bản thử cũ, chỉ để đọc (không chạy riêng được).

## Cách làm việc
- Trả lời người dùng bằng tiếng Việt, gọi là "bạn", từ giản dị, ngắn gọn.
- Cứ làm liên tục, không cần chờ duyệt. Người dùng góp ý thì sửa.
- Không sửa file trong `tham-khao/`; chỉ tạo file mới trong `gacha-moi/`.
- Kiểm tra từng bản thử bằng trình duyệt nếu có; không chạy được thì nói rõ, đừng báo là đã thử.
- Chỉ dừng chương trình do chính bạn chạy.

## Trình tự
1. Viết `gacha-moi/y-tuong.md`: **8 ý tưởng**, mỗi cái gồm tên, thao tác, diễn biến một lượt, khác gì hai kiểu cũ, độ khó làm.
2. Chọn **4 ý hay và khác nhau nhất**, làm bản thử: `gacha-moi/1-<tên>.html` đến `4-<tên>.html`. Xong bản nào gửi bản đó kèm ảnh chụp.
3. Làm `gacha-moi/index.html` dẫn tới 4 bản, gói `gacha-moi/` thành zip và gửi lại.
4. Nói ngắn gọn bạn thấy bản nào hay nhất và vì sao.
