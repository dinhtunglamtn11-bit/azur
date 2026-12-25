# Vẽ tranh minh họa cho từ vựng

Bạn nhận được file zip này là để **tự làm từ đầu**. Mọi thứ cần dùng đều nằm trong thư mục này.

## Bối cảnh
OCASO là app học 5 thứ tiếng (Trung, Anh, Nhật, Hàn, Pháp), người học là người Việt, chủ yếu dùng trên điện thoại Android. Mỗi từ vựng cần một tranh minh họa để nhìn là nhớ nghĩa.

## Việc của bạn
Vẽ tranh cho từng mục trong `tu-vung/tranh.json`, đồ họa chi tiết và chuyển động nhẹ như thẻ 6 sao trong `anh-mau/`.

- `tranh.json`: **9773 tranh**, phủ 11403 từ. Mỗi mục: `ma` (mã tranh), `nghia` (nghĩa tiếng Việt), `tu` (các từ dùng chung tranh này, ở một hay nhiều tiếng).
- `tu-vung/*.tsv`: danh sách gốc từng tiếng, để tra thêm.
- Một nghĩa chỉ vẽ **một lần**, dùng chung cho mọi tiếng.

Khối lượng này rất lớn, không xong trong một phiên. Cứ làm lần lượt, ghi tiến độ, phiên sau làm tiếp.

## Cách làm việc
- Trả lời người dùng bằng tiếng Việt, gọi là "bạn", từ giản dị, ngắn gọn.
- Làm đợt đầu **20 tranh** rồi dừng cho người dùng duyệt phong cách. Được duyệt thì làm liên tục, mỗi đợt 20 tranh, báo một dòng kèm ảnh xem thử.
- Không sửa file trong `js/` và `tu-vung/`; chỉ tạo file mới trong `tranh-moi/`.
- Đợt đầu chọn đủ loại để thử phong cách: đồ vật, con vật, người, hành động, cảm xúc, thời gian, khái niệm trừu tượng. Sau đó đi theo thứ tự trong `tranh.json`.

## Phong cách
- Cỡ 192x288, pixel, vẽ bằng code như `js/the-sao6-*.js`: nền có chiều sâu (trời, xa, gần), ánh sáng và bóng đổ, chất liệu rõ, nhiều chi tiết nhỏ.
- Chuyển động nhẹ (mây trôi, đèn lung linh, nước gợn...), không giật, không chói.
- Ảnh mẫu là chuẩn về **độ chi tiết, ánh sáng, chiều sâu**. Riêng **viền cầu vồng, bệ tên, hàng sao thì bỏ**: chỉ một khung mảnh màu vàng, tranh tràn hết phần còn lại. **Không vẽ chữ hay số**, vì tranh dùng chung cho nhiều tiếng.

## Tranh phải giúp nhớ nghĩa
- Nhìn tranh đoán được nghĩa. Chủ thể chính to, rõ, ở giữa; chi tiết phụ không lấn át.
- Đồ vật, con vật: vẽ đúng nó trong bối cảnh quen thuộc.
- Hành động: vẽ người đang làm việc đó, đúng khoảnh khắc dễ nhận nhất.
- Từ trừu tượng (vì vậy, đã, chỉ có...): vẽ một tình huống cụ thể làm bật nghĩa; dùng lại một kiểu hình quen cho các từ cùng loại.
- Từ gần nghĩa phải khác nhau rõ (ví dụ "cái áo" và "mặc áo").
- Nghĩa mơ hồ thì xem từ gốc; vẫn không chắc thì ghi vào `hoi-lai.md`, đừng đoán.
- Nội dung phù hợp mọi lứa tuổi, nhân vật mặc kín đáo, không chép nhân vật hay tranh có bản quyền.
- Không được chỉ đổi màu một tranh để thành tranh khác.

## Kỹ thuật
- Đọc trước: `js/the-sao6-but.js` (đồ nghề), `js/the-sao6.js` (cách ghép nền, lớp tĩnh, chuyển động), `js/canh.js` (bút vẽ).
- Mỗi file `tranh-moi/dot-<số>.js` chứa 20 tranh, xuất một đối tượng `{ tv0001: hàm, ... }`, mỗi hàm trả về cùng dạng như `ve()` trong các file thẻ 6 sao.
- Đồ dùng lặp lại (người, cây, nhà, đồ đạc) viết vào `tranh-moi/do-nghe.js` để các tranh cùng một phong cách và đỡ dài.
- `tranh-moi/xem.html`: bày tranh kèm nghĩa và từ, tìm theo mã.

## Kiểm tra và giao nộp
- Sau mỗi đợt tự render ra ảnh và xem lại: không lỗi, đúng nghĩa, không hai tranh giống nhau. Không render được thì nói rõ, đừng báo là đã kiểm tra.
- `tranh-moi/TIEN-DO.md`: đã xong mã nào, làm tiếp từ đâu.
- Khi dừng, gói `tranh-moi/` thành zip và gửi lại.
