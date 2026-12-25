# Vẽ hình tiến độ "lớn dần" cho các mục chưa có hình riêng

Bạn nhận được file zip này là để **tự làm từ đầu đến cuối**. Mọi thứ cần dùng đều nằm trong thư mục này.

## Bối cảnh
OCASO là app học ngoại ngữ, chủ yếu dùng trên điện thoại Android. Mỗi mục học có một cảnh pixel chuyển động, **càng học càng phát triển**, chạm vào thì có phản ứng. Ảnh mẫu trong `anh-mau/` (mỗi ảnh là 4 mốc: 0%, 30%, 65%, 100%):
- HSK: cây (đào, liễu, phong, tùng, đa, ngân hạnh theo cấp).
- HSKK: vườn hoa và chim.
- BC: bến cảng.
- IELTS: hải đăng.

## Việc của bạn
4 mục dưới đây chưa có hình riêng (đang mượn cây của HSK). Hãy làm cho mỗi mục **một chủ đề cảnh riêng**, mỗi nhóm một biến thể.

| Mục | Nhóm (biến thể) và số chủ đề | Gợi ý (được đề xuất khác) |
|---|---|---|
| TOPIK (tiếng Hàn) | Giai đoạn 0: 8 · Giai đoạn 1: 30 | làng hanok, đèn lồng, vườn hồng |
| JLPT (tiếng Nhật) | Giai đoạn 0: 8 · Giai đoạn 1: 35 | đường cổng torii lên núi, đền, hoa anh đào |
| DELF (tiếng Pháp) | Giai đoạn 0: 6 · Giai đoạn 1: 30 | phố Pháp, tiệm bánh, vườn oải hương, lâu đài |
| TOEIC (tiếng Anh) | Ngữ pháp: 10 · Từ vựng: 5 · Đọc: 5 · Nghe: 4 | sân bay, ga tàu, tòa nhà văn phòng |

Tổng cộng 10 cảnh. Bốn chủ đề phải khác hẳn nhau và khác 4 cảnh đang có (không phải cây, vườn hoa, bến cảng, hải đăng).

## Yêu cầu
- Độ chi tiết bằng hoặc hơn ảnh mẫu: trời, lớp xa, lớp gần, chiều sâu, ánh sáng.
- Phát triển liên tục theo tiến độ; nhìn 0%, 30%, 65%, 100% phải thấy khác rõ. 0% vẫn đẹp, không trống trơn.
- Mỗi chủ đề ứng với một phần nhìn thấy được (một nhà, một đèn, một toa...), đủ chỗ cho số chủ đề trong bảng, kể cả 35.
- Chủ đề đã qua bài kiểm tra (`passed[i]`) thì phần đó được trang trí thêm (sáng đèn, nở hoa, cắm cờ...). Qua hết thì cả cảnh có điểm nhấn ăn mừng.
- Chạm vào phần của chủ đề thì hiện tên chủ đề; chạm nền có hiệu ứng nhỏ.
- Chuyển động nhẹ, không giật, không chói; máy yếu vẫn mượt. Tôn trọng giảm chuyển động.
- Tự thiết kế, không chép tranh có bản quyền.

## Kỹ thuật
- Đọc trước: `js/canh.js` (bút vẽ, `live()`), `js/ben.js` (mẫu gần nhất: `harborScene`, `lightScene`), `js/cay.js`, `js/vuon.js`.
- Mỗi mục một file trong `canh-moi/`: `topik.js`, `jlpt.js`, `delf.js`, `toeic.js`.
- Mỗi file xuất `scene(bienThe, topics, passed, names)`: `bienThe` là số thứ tự nhóm (từ 0), `topics` là mảng tiến độ 0..1. Trả về cùng dạng với `harborScene` để `live()` chạy được.
- Import bút vẽ từ `../js/canh.js`. Không sửa file trong `js/`.
- `canh-moi/xem.html`: chọn mục, chọn nhóm, thanh kéo tiến độ, nút đánh dấu đã qua kiểm tra.

## Cách làm việc
- Trả lời người dùng bằng tiếng Việt, gọi là "bạn", từ giản dị, ngắn gọn.
- Đề xuất nhanh chủ đề cho cả 4 mục, rồi **làm TOPIK trước và dừng cho người dùng duyệt**. Được duyệt thì làm tiếp JLPT, DELF, TOEIC.
- Kiểm tra bằng trình duyệt ở màn dọc điện thoại 375x812, chụp 4 mốc tiến độ gửi người dùng. Không chạy được thì nói rõ, đừng báo là đã kiểm tra.
- Chỉ dừng chương trình do chính bạn chạy.
- Xong thì gói `canh-moi/` thành zip và gửi lại.
