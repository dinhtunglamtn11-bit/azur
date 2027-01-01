# Bản thiết kế game mới (tên tạm: Mực Ảnh)

Bản nháp ngày 29/12/2026. Chưa viết code.

Ký hiệu: **[Chốt]** là bạn đã đồng ý. **[Đề xuất]** là ý của mình, bạn chưa chốt. **[Bỏ ngỏ]** là chưa bàn xong.

---

## 1. Tóm tắt

Game hành động đi ngang trên điện thoại, lối chơi theo kiểu Dead Cells: đánh nhanh, né, nhiều nhánh đường, mỗi lượt gặp đồ và nâng cấp ngẫu nhiên. Khác ở chỗ người chơi **chọn sẵn đồ từ tủ đồ** trước khi vào trận, và phải **tính toán để phối đồ**.

- **[Chốt]** Đây là game riêng, không phải Thiên Cơ.
- **[Chốt]** Trong game không có câu hỏi hay bài học. Việc học chỉ giúp có thêm tiền.
- **[Chốt]** Chơi chủ yếu trên điện thoại.
- **[Đề xuất]** Cầm ngang, nút ảo.

## 2. Thế giới và hình ảnh

- **[Chốt]** Nhân vật chính là một thư sinh cầm bút lông, thế giới vẽ bằng mực.
- **[Chốt]** Đồ họa theo phong cách Dead Cells.
- **[Đề xuất]** Pixel, nền tối, ánh sáng rực, đòn đánh có vệt sáng. Nhân vật, quái, màn đều tự vẽ, không dùng hình của Dead Cells. Vẽ bằng code nên đơn giản hơn bản gốc.

## 3. Vòng chơi

```
Học bài → có tiền → mua đồ / nâng cấp / bảo trì
                          ↓
              Xếp đồ ở tủ → tốn năng lượng vào map
                          ↓
        Đánh qua các ải, nhặt đồ và cuốn nâng cấp
                          ↓
            Thắng hoặc chết → mang nguyên liệu về
```

## 4. Cấu trúc một lượt

- **[Chốt]** Mỗi ải có 5 màn: 4 màn thường, màn 5 là trùm.
- **[Chốt]** Có nhiều nhánh rẽ.
- **[Chốt]** Qua 5 ải thì gặp trùm cuối (trùm thứ 6). Trùm cuối nào tùy nhánh đang đi.

```
Ải 1 ──► Ải 2a ──► Ải 3a ──► Ải 4a ──► Ải 5a ──► Trùm cuối A
     └─► Ải 2b ──► Ải 3b ──► Ải 4b ──► Ải 5b ──► Trùm cuối B
```
(Sơ đồ chỉ để minh họa. **[Bỏ ngỏ]** số nhánh, chỗ rẽ, nhánh có nhập lại không.)

- Một lượt đầy đủ khoảng 26 màn, ước chừng 40–60 phút.
- **[Đề xuất]** Lưu giữa chừng, thoát ra vào lại chơi tiếp.

## 5. Điều khiển và chiến đấu

- **[Đề xuất]** Di chuyển, nhảy, lăn né, đánh thường, đồ phụ, 2 chiêu.
- **[Đề xuất]** Đòn đánh có cảm giác nặng tay: khựng nhẹ khi trúng, rung màn, quái bật lùi.
- **[Đề xuất]** Vũ khí khác loại thì lối đánh khác: kiếm nhanh, búa choáng, cung xa, quạt đánh lan.

## 6. Đồ đạc

### 6.1. Mang vào trận
- **[Chốt]** 1 vũ khí, 1 đồ phụ, 1 áo, 1 bùa, lấy từ tủ đồ.
- **[Chốt]** Đồ mua được, nâng cấp được, ghép được.

### 6.2. Thanh trường tồn
- **[Chốt]** Mỗi lần vào map, đồ mang theo bị trừ một phần thanh.
- **[Chốt]** Đồ càng hiếm, càng mạnh thì trừ càng nhanh.
- **[Chốt]** Dùng tiền để bảo trì.
- **[Chốt]** Hết thanh thì đồ không mất, chỉ bị khóa đến khi bảo trì.
- **[Chốt]** Luôn có một bộ đồ cơ bản miễn phí, không hao.

### 6.3. Bậc và nâng cấp
- **[Đề xuất]** 5 bậc: thường, tốt, hiếm, sử thi, huyền thoại.
- **[Đề xuất]** Cường hóa +1 đến +15. Thất bại chỉ mất nguyên liệu, không vỡ đồ.
- **[Đề xuất]** 3 món giống nhau ghép thành 1 món bậc cao hơn.
- **[Đề xuất]** Phân rã đồ thừa lấy nguyên liệu.
- **[Đề xuất]** Cửa hàng chỉ bán bậc thấp và trung. Huyền thoại phải đánh trùm lấy mảnh.
- **[Đề xuất]** Mỗi vùng có trần cấp, để tiền không thay được tay nghề.

## 7. Cơ chế phối đồ: Vòng Ngũ Hành **[Đề xuất, chưa chốt]**

### 7.1. Ba điều luật
1. Mỗi món có một **hành** và một **tính riêng**.
2. Đồ xếp thành vòng tròn 5 ô. Món đứng trước **cho** món đứng sau tính của nó, nếu đúng thứ tự tương sinh: **Mộc → Hỏa → Thổ → Kim → Thủy → Mộc**.
3. Đủ 5 món nối thành vòng kín thì được **bộc phát** vài giây.

Chỉ truyền **một bước**: món sau nhận tính của món ngay trước, không dồn tiếp.

### 7.2. Ví dụ

| Món | Hành | Tính riêng |
|---|---|---|
| Áo Gai | Mộc | độc |
| Kiếm Than | Hỏa | cháy |
| Bùa Đá | Thổ | lá chắn |
| Phi Tiêu Sương | Thủy | làm chậm |

```
Áo Gai (Mộc) ──► Kiếm Than (Hỏa) ──► Bùa Đá (Thổ)
     ▲                                    │
     │                                    ▼
Phi Tiêu (Thủy) ◄──────────────────── [ Ô TRỐNG ]
```

- Kiếm gây cháy + độc (nhận từ áo).
- Lá chắn vỡ thì nổ lửa (nhận từ kiếm).
- Bị đánh thì quái trúng độc + chậm (áo nhận từ phi tiêu).
- Ô trống cần một món hành Kim để kín vòng.

### 7.3. Xếp ngược (tương khắc)
Đặt Thủy ngay trước Hỏa thì kiếm mất cháy, nhưng cứ 5 đòn lại nổ hơi nước một lần. Xếp "sai" có chủ ý cũng là một lối đánh.

### 7.4. Trong trận
- Ô thứ 5 lắp món nhặt được. Chọn giữa **mạnh ngay** và **đủ vòng**.
- Cuốn nâng cấp dán lên **ô**, không dán lên món.
- Dùng nguyền hồn để đổi chỗ hoặc đổi hành, càng đổi nhiều càng đắt.
- Màn xếp đồ có mũi tên sáng chỗ nối được và ghi sẵn món nhận thêm gì.

Phương án đơn giản hơn: chỉ dùng 3 hành (Lửa, Nước, Cây).

## 8. Trong trận: yếu tố ngẫu nhiên

- **[Chốt]** Gặp đồ, cuốn nâng cấp và tính năng ngẫu nhiên, phải phân tích để chọn bộ kỹ năng hợp lý.
- **[Đề xuất]** Mỗi cuốn nâng cấp chọn 1 trong 3, đã chọn thì không đổi.
- **[Đề xuất]** Các cuốn kích nhau. Có cuốn được cái này mất cái kia.
- **[Bỏ ngỏ]** Danh sách cuốn và tính năng cụ thể.

## 9. Chết

- **[Chốt]** Mất đồ tạm, mất cuốn nâng cấp, mất một nửa nguyên liệu vừa nhặt.

## 10. Tiền và nguyên liệu

| Loại | Kiếm từ đâu | Dùng làm gì |
|---|---|---|
| Tiền game | Học: được bao nhiêu Coin thì được thêm bấy nhiêu | Mua đồ, nâng cấp, bảo trì, đổi năng lượng |
| Nguyền hồn | Chỉ kiếm được khi chơi game | Buff và các cơ chế trong game, kiểu "tế bào" của Dead Cells |
| Năng lượng | Tặng sẵn mỗi ngày, đổi thêm bằng tiền game | Vào map |

- **[Chốt]** Tiền game là loại riêng, không trừ Coin.
- **[Chốt]** Có năng lượng để vào map, học thì có thêm.
- **[Bỏ ngỏ]** Cách tính tiền cụ thể (bàn sau), giá đồ, số năng lượng mỗi ngày, tên tiền.

## 11. Thứ tự làm **[Đề xuất]**

1. Đi, nhảy, né, đánh; 1 vũ khí, 3 loại quái, 1 ải 5 màn. Đánh phải đã tay trước.
2. Tủ đồ, 4 ô, thanh trường tồn, tiền từ việc học.
3. Cơ chế phối đồ, cuốn nâng cấp.
4. Nhánh rẽ, thêm ải, trùm cuối.

## 12. Những chỗ cần tìm thêm ý tưởng

1. **Cơ chế phối đồ đặc biệt** (quan trọng nhất). Cần: có chiến thuật, dễ hiểu ngay lần đầu, lúc đánh không phải nhớ.
2. Danh sách cuốn nâng cấp và cách chúng kích nhau.
3. Tính năng trong màn: cửa hàng, rương, thử thách, bí mật.
4. Chủ đề từng ải và trùm.
5. Nguyền hồn dùng vào những việc gì.
6. Độ khó: thư giãn hay khó kiểu Dead Cells.
7. Tên game.

Game để tham khảo: Dead Cells (đánh đấm, nhánh đường), Hades (chọn nâng cấp giữa trận), Backpack Hero và Backpack Battles (xếp đồ), Noita (ghép phép), Slay the Spire (chọn nhánh, phối bộ).
