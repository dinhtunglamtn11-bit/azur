# Vẽ 600 thẻ Bảo Các mới theo 6 bộ bài Thiên Cơ

Bạn nhận được file zip này là để **tự làm từ đầu đến cuối**. Mọi thứ cần dùng đều nằm trong thư mục này.

## Việc của bạn
Vẽ 600 thẻ sưu tầm mới, mỗi bộ bài 100 thẻ, theo đúng phong cách thẻ Bảo Các trong `anh-mau/bao-cac/`. Chỉ vẽ hình và viết truyện thẻ. Không làm luật chơi, quay thẻ hay giá tiền.

## Cách làm việc
- Trả lời người dùng bằng tiếng Việt, gọi là "bạn", từ giản dị, ngắn gọn.
- Cứ làm liên tục, **không cần chờ duyệt**. Sau mỗi đợt 10 thẻ báo một dòng và gửi ảnh xem thử. Người dùng góp ý thì sửa theo.
- Làm lần lượt từng bộ, xong hẳn một bộ mới sang bộ sau: trung, anh, nhat, han, phap, nghe.
- Nếu sắp hết hạn mức hoặc phải dừng: đóng gói những gì đã xong và ghi `TIEN-DO.md` (đã xong gì, làm tiếp từ đâu).
- Không sửa các file trong `js/`; chỉ tạo file mới trong `ve-moi/`.

## Đọc trước khi vẽ
- `anh-mau/bao-cac/`: 5 thẻ Bảo Các thật, mỗi mức sao một thẻ. **Đây là chuẩn phong cách và độ chi tiết.**
- `anh-mau/thien-co/`: toàn bộ lá đấu của 6 bộ. Chỉ để nắm tinh thần và màu từng bộ, không vẽ lại.
- `js/the-but.js`: bút vẽ pixel 64x96 (rect, ell, poly, line, stroke, sprite, bands, frame, chuViet...).
- `js/the-ve-a.js`, `js/the-ve-them.js`: code vẽ thẻ Bảo Các mẫu.
- `js/the.js`: tên 160 thẻ Bảo Các đã có (không được trùng).
- `js/dau/the-<bộ>-thongtin.js`: tên lá đấu của bộ (không được trùng).
- `js/dau/the-ve-chung.js`: bảng màu từng bộ (`MAU_BO`). Bộ trung không có ở đó, dùng: trim #ffd978, edge #c0342c, plate #5a1418, dark #220406, text #fff4c8.

## Chủ đề theo bộ
- **trung** (Thiết Nhân, đỏ): thần thoại và kiếm hiệp Trung Hoa, lò rèn, sắt thép, trống trận, đạo sĩ, linh thú.
- **anh** (Ngân Xà, lam): truyền thuyết Anh, vua Arthur, hiệp sĩ, pháp sư, rồng và mãng xà, vàng và thánh tích.
- **nhat** (Sương Vệ, hồng): yokai và truyện cổ Nhật, sương mù, miêu yêu, tengu, đền thờ, bùa chú, bướm.
- **han** (Huyết Lâm, xanh ngọc): truyện cổ Hàn, bà đồng, mặt nạ, hồ ly, chỉ đỏ, búp rơm, rừng đêm.
- **phap** (Vân Hải, tím): cổ tích Pháp, tiên nữ, quạ, cú, mèo đi hia, hoa hồng gai, ấn sáp.
- **nghe** (Bóng Viros, vàng trên nền đen): biển khơi, thuyền ma, trăng đỏ, sói biển, nhện đen, cảng buôn.

## Số thẻ và độ hiếm (mỗi bộ 100 thẻ)
| Sao | Số thẻ | Nội dung |
|---|---|---|
| 1 | 38 | con vật nhỏ, đồ vật, người thường |
| 2 | 25 | con vật lớn, thợ giỏi, pháp khí |
| 3 | 19 | linh thú, anh hùng |
| 4 | 12 | nhân vật huyền thoại |
| 5 | 6 | thần, chúa tể của chủ đề |

Sao càng cao thì nền, ánh sáng và chi tiết càng công phu; nhìn là phân biệt được.

## Yêu cầu hình
- Cỡ 64x96, vẽ bằng code với bút trong `the-but.js`, không dùng ảnh ngoài.
- Mỗi thẻ: nền riêng kể được một cảnh, nhân vật chính rõ ở giữa có viền đậm, vài chi tiết phụ, khung và bệ tên màu của bộ.
- Hai thẻ bất kỳ phải khác nhau rõ về dáng và bố cục. Không được chỉ đổi màu một hình thành thẻ mới.
- Nhân vật mặc kín đáo.
- Tự thiết kế. Được lấy cảm hứng từ truyện dân gian, không chép nhân vật hay tranh có bản quyền.
- Tên tiếng Việt có dấu, ngắn, vừa bệ tên (hai dòng), không trùng nhau và không trùng thẻ cũ.

## Giao nộp: `ve-moi/<bộ>/`
- `danh-sach.md`: tên, số sao, một câu tả hình cho cả 100 thẻ.
- `ve-1.js` đến `ve-10.js`: mỗi file 10 thẻ, đăng ký bằng `show(hàm vẽ, 'Thẻ <tên>')` như file mẫu (import từ `../../js/the-but.js`).
- `truyen.md`: mỗi thẻ 3 đoạn truyện (hé lộ, giữa, đầy đủ), mỗi đoạn 1-2 câu.
- `xem.html`: bày toàn bộ thẻ phóng to, lọc theo số sao.

Cuối cùng gói `ve-moi/` thành một file zip và gửi lại.

## Trình tự cho mỗi bộ
1. Viết `danh-sach.md` đủ 100 tên.
2. Vẽ 5 thẻ đầu, mỗi mức sao một thẻ, tự so với ảnh mẫu; chưa đạt thì sửa cho đạt rồi mới vẽ tiếp.
3. Vẽ từng đợt 10 thẻ. Sau mỗi đợt, tự render ra ảnh để kiểm tra: không lỗi, chữ không tràn, không hai thẻ giống nhau. Không render được thì nói rõ, đừng báo là đã kiểm tra.
4. Viết truyện.
