# Tăng số câu đề kiểm tra kết khóa HSK 4, 5, 6

Bạn nhận được file zip này là để **tự làm từ đầu đến cuối**. Mọi thứ cần dùng đều nằm trong thư mục này.

## Việc của bạn
Viết thêm câu cho 27 đề kết thúc khóa HSK 4, 5, 6 (app học tiếng Trung cho người Việt).

| Cấp | Số đề | Hiện có | Phải đạt mỗi đề | Thời gian làm mới |
|---|---|---|---|---|
| HSK 4 | 8 | 124–147 câu | **200 câu** | 150 phút |
| HSK 5 | 9 | 110–123 câu | **250 câu** | 180 phút |
| HSK 6 | 10 | 130 câu | **300 câu** (không được ít hơn) | 210 phút |

HSK 1, 2, 3 giữ nguyên, không sửa.

## Tỉ lệ dạng câu trong mỗi đề
| Dạng (ghi ở cuối dòng Tag) | HSK 4 | HSK 5 | HSK 6 |
|---|---|---|---|
| Từ vựng | 80 | 90 | 100 |
| Ngữ pháp | 50 | 65 | 80 |
| Dịch câu | 30 | 40 | 50 |
| Đọc hiểu | 28 | 45 | 62 |
| Phiên âm | 12 | 10 | 8 |

Lệch vài câu không sao, tổng phải đủ. Đề cũ đã nhiều hơn mức ở dạng nào thì giữ nguyên câu cũ, bù ít đi ở dạng khác.

## Có gì trong thư mục
- `de-cu/`: 45 đề HSK 1–6 đang dùng. Đây là mẫu định dạng.
- `bai-hoc/`: từ vựng, ngữ pháp, bài tập của HSK 4, 5, 6. Câu mới lấy từ đây.
- `kiem.pl`: công cụ kiểm đề.

## Quy tắc
- **Giữ nguyên mọi câu cũ.** Câu mới xen vào đúng dạng, đúng độ khó; đề xếp từ dễ đến khó; đánh số lại liên tục từ 1.
- Định dạng y như đề cũ: `Câu N:`, các đáp án `A.` `B.` `C.` (`D.`), `Đáp án:`, `Giải thích:`, `Tag: HSK x, Đề n, <dạng>`.
- Đọc hiểu: đoạn văn đặt dưới dòng bắt đầu bằng `**Bài đọc`, các câu hỏi của đoạn đó đi ngay sau và có Tag `Đọc hiểu`.
- Sửa dòng đầu đề (`Thời gian làm bài`, `Tổng số câu`) cho đúng số mới.
- Mỗi câu chỉ **một** đáp án đúng. Đáp án nhiễu cùng loại, hợp lý, nhưng chắc chắn sai.
- Chỉ dùng từ và ngữ pháp của cấp đó trở xuống.
- Không lặp câu giữa các đề, không chỉ đổi một tên riêng để thành câu mới.
- Vị trí đáp án đúng chia đều A, B, C, D.
- HSK 5–6: tăng câu cần suy luận (phân biệt từ gần nghĩa, sắp ý, đọc đoạn dài).
- Thấy lỗi trong bài học hay đề cũ thì sửa trong bản của bạn và ghi vào `loi-da-sua.md`.

## Cách làm việc
- Trả lời người dùng bằng tiếng Việt, gọi là "bạn", từ giản dị, ngắn gọn.
- Làm **HSK 4 đề 1 trước, gửi và dừng cho người dùng duyệt**. Được duyệt thì làm liên tục, mỗi lần xong một đề báo một dòng.
- Sau mỗi đề chạy `perl kiem.pl 200 moi/HSK4_De1.md` (HSK 5 là 250, HSK 6 là 300). Không còn dòng `LỖI` mới coi là xong. Không chạy được thì nói rõ.
- Tự giải lại câu mới mà không nhìn đáp án, chỗ lệch thì sửa.
- Tạo file mới trong `moi/`, cùng tên file đề cũ. Không sửa `de-cu/`.
- Ghi `TIEN-DO.md`. Khi dừng, gói `moi/`, `TIEN-DO.md`, `loi-da-sua.md` thành zip và gửi lại.
