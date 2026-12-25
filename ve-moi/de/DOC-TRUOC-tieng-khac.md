# Soạn đề kiểm tra kết khóa cho TOPIK, JLPT, DELF, IELTS, TOEIC

Bạn nhận được file zip này là để **tự làm từ đầu đến cuối**. Mọi thứ cần dùng đều nằm trong thư mục này.

## Việc của bạn
App học ngoại ngữ cho người Việt đã có đề kết khóa cho HSK (tiếng Trung). Các mục dưới đây chưa có, hãy soạn.

| Mục | Nội dung lấy từ | Số đề | Câu mỗi đề | Thời gian |
|---|---|---|---|---|
| TOPIK giai đoạn 0 (chữ viết, phát âm) | `noidung/topik/*_S0_*` | 3 | 100 | 60 phút |
| TOPIK giai đoạn 1 | `noidung/topik/*_S0_*`, `*_S1_*` | 5 | 200 | 150 phút |
| JLPT giai đoạn 0 (kana) | `noidung/jlpt/*_S0_*` | 3 | 100 | 60 phút |
| JLPT giai đoạn 1 (N5) | `noidung/jlpt/` | 5 | 200 | 150 phút |
| DELF giai đoạn 0 | `noidung/delf/*_S0_*` | 3 | 100 | 60 phút |
| DELF giai đoạn 1 (A1) | `noidung/delf/` | 5 | 200 | 150 phút |
| IELTS (từ vựng, ngữ pháp, đọc) | `noidung/tienganh/` | 5 | 200 | 150 phút |
| TOEIC | `noidung/toeic/` | 5 | 200 | 150 phút |

Số câu là mức tối thiểu. Đề chỉ làm bằng đọc, **không có câu nghe**.

## Định dạng: giống `mau/HSK4_De1.md`
```
# Bài kiểm tra <mục> – Đề số 1/5

> Thời gian làm bài: 150 phút · Tổng số câu: 200 · Mỗi câu chỉ có một đáp án đúng.

Câu 1: <câu hỏi>
A. ...
B. ...
C. ...
D. ...
Đáp án: B
Giải thích: ...
Tag: <mục>, Đề 1, <dạng>
```
- `<dạng>`: Từ vựng, Ngữ pháp, Đọc hiểu, Dịch câu, Cách đọc; giai đoạn 0 dùng Chữ viết, Phát âm.
- Đọc hiểu: đoạn văn đặt dưới dòng bắt đầu bằng `**Bài đọc`, các câu hỏi của đoạn đó đi ngay sau và có Tag `Đọc hiểu`.
- Tỉ lệ đề 200 câu: Từ vựng 70, Ngữ pháp 60, Đọc hiểu 40, Dịch câu 20, Cách đọc 10. IELTS, TOEIC bỏ Cách đọc, dồn vào Đọc hiểu.
- Tên file trong `thicuoi/`: `TOPIK_GD0_De1.md`, `TOPIK_GD1_De1.md`, `JLPT_GD1_De1.md`, `DELF_GD1_De1.md`, `IELTS_De1.md`, `TOEIC_De1.md`.

## Quy tắc
- Chỉ hỏi những gì đã dạy trong nội dung của mục và giai đoạn đó. Trải đều mọi bài, không dồn vào vài bài đầu.
- Không chép nguyên câu bài tập trong `noidung/`; viết câu mới.
- Mỗi câu chỉ **một** đáp án đúng. Đáp án nhiễu cùng loại, hợp lý, nhưng chắc chắn sai.
- Không lặp câu giữa các đề. Vị trí đáp án đúng chia đều A, B, C, D.
- Đề xếp từ dễ đến khó. Câu hỏi và giải thích bằng tiếng Việt.
- TOEIC phỏng theo dạng Part 5, 6, 7; không chép đề thi thật.
- Thấy lỗi trong bài học thì ghi vào `loi-bai-hoc.md`.

## Cách làm việc
- Trả lời người dùng bằng tiếng Việt, gọi là "bạn", từ giản dị, ngắn gọn.
- Làm **TOPIK giai đoạn 1 đề 1 trước, gửi và dừng cho người dùng duyệt**. Được duyệt thì làm liên tục, mỗi lần xong một đề báo một dòng.
- Sau mỗi đề chạy `perl kiem.pl 200 thicuoi/TOPIK_GD1_De1.md` (đề giai đoạn 0 là 100). Không còn dòng `LỖI` mới coi là xong. Không chạy được thì nói rõ.
- Tự giải lại câu mà không nhìn đáp án, chỗ lệch thì sửa.
- Ghi `TIEN-DO.md`. Khi dừng, gói `thicuoi/`, `TIEN-DO.md`, `loi-bai-hoc.md` thành zip và gửi lại.
