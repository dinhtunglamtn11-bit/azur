# InkSoul: luật giải nghĩa và số liệu

Bổ sung cho `THIET-KE-GAME-V3.md`. Khác nhau thì **file này thắng**. Mọi số là số khởi đầu, phải chơi thử rồi chỉnh. Đơn vị sát thương tính ở ải 1, cấp 1, 1 sao; "máu người chơi" là 100.

---

## A. Luật giải nghĩa (đọc trước khi viết code)

### A.1. Từ trong bảng kích hoạt

| Từ | Nghĩa chính xác |
|---|---|
| chí mạng | tỉ lệ gốc 5%, sát thương ×1,8 |
| đỡ đòn, đỡ đúng lúc | đòn đánh của người chơi chạm vào quái hoặc đạn trong 0,15 giây trước khi nó trúng mình; chặn hết sát thương đó. **Không có nút đỡ riêng** |
| điểm yếu | đánh vào lưng, hoặc quái đang choáng |
| đúng nhịp | bấm đòn kế trong 0,1 giây quanh lúc vòng nhịp khép lại |
| quái ướt | quái đang dính Thủy |
| quái lớn | quái lớp Nặng và trùm |
| đánh lưng | người chơi ở phía sau hướng quái đang nhìn |
| dùng tuyệt chiêu | chiêu 1 hoặc chiêu 2 |
| hạ 2 quái liền | hai quái chết cách nhau không quá 3 giây |

### A.2. Mực Dẫn

1. Món đứng ô 1 chỉ **phát** tín hiệu, không dùng ô nhận của chính nó.
2. Bùa ở ô 2, 3, 4 gặp `!` thì nổ và **kết thúc chuỗi**.
3. Trống hồi giữa hai chuỗi: 1,5 giây. Sự kiện tới lúc đang hồi thì bỏ, không xếp hàng.
4. `+` nhân sức tín hiệu ×1,5, cộng dồn tối đa ×2,25.
5. **Nối Chỗ Đứt:** bỏ qua món `x`, tín hiệu giữ nguyên, đi tiếp món sau.
6. **Vọng Âm:** hiệu ứng của ô 3 xảy ra hai lần; tín hiệu chỉ đổi một lần.
7. **Song Chuỗi:** chuỗi thứ hai được chạy khi chuỗi thứ nhất chưa xong.
8. Đá khảm cùng loại với tín hiệu: tín hiệu cuối mạnh thêm 20%.

### A.3. Chết, thắng, rời ải

| Thứ | Chết | Thắng ải |
|---|---|---|
| Xu, nguyền hồn, cấp và sao vũ khí, đá khảm | giữ | giữ |
| Cuốn buff mang vào ải | giữ nguyên cấp | giữ |
| Cuốn buff và cấp buff nhặt trong ải | mất | giữ |
| Nguyên liệu nhặt trong ải | mất một nửa (làm tròn xuống phần mất) | giữ hết |
| Bình máu đã dùng | mất | mất |
| Năng lượng, độ bền đã trừ | không hoàn | không hoàn |

- Cuốn buff mua ở trạm được giữ ngay, chết không mất.
- Đủ 15 cuốn cấp 3 thì nhặt sách được 20 nguyền hồn.
- Chơi lại ải đã thắng: không nhặt cuốn buff, không tăng trần cấp vũ khí.
- Hồi sinh: dùng theo thứ tự Bùa Hộ Mệnh, cuốn Hồi Sinh, rồi mới hỏi trả xu.
- Thoát game giữa ải: lưu ở đầu mỗi map, mở lại thì chơi lại map đó.

### A.4. Máu, mực, độ bền

- Vào ải: đầy máu, 50 mực lực. Mỗi map mới có ít nhất 50 mực.
- Cổng trước trùm hồi 30% máu.
- Độ bền dưới mức trừ (ví dụ còn 5, cần trừ 10) thì **không mang vào được**.
- Vũ khí mới có cấp bằng một nửa trần hiện tại (tối thiểu 1), để mua muộn vẫn dùng được.
- Đủ 5 sao thì nút đập khóa.

### A.5. Ghép đồ

Hai món giống nhau cùng độ hiếm + 3 nguyên liệu = món đó ở độ hiếm cao hơn. Đồ phụ cần Đồng Đỏ; áo và bùa cần Giấy Dó; lên Báu cần thêm 1 Mực Tàu. Quý: tín hiệu của món mạnh +15%. Báu: +30% và được đổi **một** ô `x` thành `=`. Trùm nào cũng rơi 1 Mực Tàu ở lần thắng đầu.

### A.6. Cuốn buff 12 đến 15

Bốn cuốn bẻ luật phải mở ở Miếu Hồn (150 nguyền hồn mỗi cuốn) và đã tới đúng ải ghi ở bảng, thì mới xuất hiện để nhặt. "Từ ải" tính theo **số ải đã đi**.

---

## B. Tín hiệu và bùa

| Tín hiệu | Cuối chuỗi gây |
|---|---|
| Hỏa | 6 mỗi giây trong 3 giây |
| Thủy | chậm 40% trong 2 giây |
| Lôi | 10 sát thương, choáng 0,5 giây |
| Độc | 4 mỗi giây trong 5 giây, cộng dồn 3 lớp |

Sát thương tín hiệu nhân ×(1 + 0,4 × (ải đang đi − 1)) để không vô dụng ở ải sau.

**Ô `!` của bùa**, tính theo loại hiệu ứng:

| Loại | Số liệu | Các ô thuộc loại này |
|---|---|---|
| Nổ vùng | 35 sát thương, bán kính 3 ô | nổ điện, nổ lửa, rồng lửa, sấm vùng, cột lửa, biển lửa, nổ sét lửa, trăng lửa, nổ độc, âm binh lửa |
| Lan | 20 sát thương, sang 3 quái | sét lan, chùm sét, nước giật điện, âm binh sét, độc lan |
| Khống chế | choáng hoặc chậm 70% trong 1,5 giây | giật choáng, mưa chậm, sóng nước, trận chậm, trận choáng, đóng băng, tê liệt, trăng lạnh, đẩy lùi |
| Kéo dài | vùng 3 giây, 8 sát thương mỗi nửa giây | trận độc, khói độc, hơi nước, bóng độc, âm binh độc |
| Hồi | 12 máu trong 3 giây | hồi máu dần, hút máu, giải độc (kèm xóa độc), đổi độc thành máu |
| Khiên | chặn 25 sát thương trong 4 giây | khiên lửa, khiên băng |
| Tài nguyên | 15 mực; hoặc hồi chiêu giảm 3 giây; hoặc chiêu kế không tốn mực | hồi mực, giảm hồi chiêu, thêm 1 chiêu |
| Hồi sinh nhỏ | hồi 15% máu, 1 lần mỗi map | hồi sinh nhỏ |

---

## C. 12 Linh Thể: đòn gốc, chiêu, nâng cấp

### C.1. 24 tuyệt chiêu (chiêu 1: 20 mực, 6 giây; chiêu 2: 35 mực, 12 giây)

| Chiêu | Số liệu |
|---|---|
| Long Xà Bút | lướt 5 ô, 30, thêm 1 nét |
| Mặc Hải | bán kính 4 ô, 40, chậm 2 giây, mỗi nét nổ +12 |
| Roi Sắt Quật | vòng bán kính 2,5 ô, 32, hất văng |
| Ngựa Sắt | lao 8 ô, 48, để lại lửa 2 giây |
| Kiếm Khí Lam Sơn | bay 7 ô, 30, xuyên |
| Hoàn Kiếm | đi và về, 28 mỗi lượt |
| Xuyên Vân Tiễn | xuyên 3, 34 |
| Liên Châu Nỏ | tích 0,6 giây, 3 tên + 1 mỗi móng (tối đa 8), 14 mỗi tên |
| Tên Bắn Đại Bàng | 36, ghim quái bay 1,5 giây |
| Niêu Cơm | đứng 4 giây, hồi 5 máu và 5 mực mỗi giây khi ở gần, 1 lần mỗi map |
| Tiếng Sáo Vọng | 22, đẩy lùi 3 ô |
| Khúc Sầu | bán kính 4 ô, khựng 2 giây (trùm 0,5 giây), 15 |
| Dạ Hành Bộ | ra sau lưng quái gần nhất trong 6 ô, đòn kế chí mạng |
| Tàn Ảnh | bóng 3 giây, chém 3 lần, 16 mỗi lần |
| Lướt Sóng | trượt 6 ô, 24, làm ướt 3 giây |
| Độn Thổ | ẩn tối đa 1 giây không bị đánh, trồi lên 45 |
| Song Kiếm Phong | xoay 3 nhát, 12 mỗi nhát, không rơi khi xoay |
| Voi Trận | quét ngang màn, 45, đẩy quái |
| Nón Thần | nổ bán kính 3 ô, 28, mỗi ấn +14 |
| Gậy Trấn Địa | trận 2 giây, chậm 50%, 8 mỗi nửa giây |
| Mưa Hạt | 6 hạt, mỗi hạt 9, nổ sau 1 giây |
| Dưa Lăn | lăn 10 ô, 50, nảy tường 1 lần |
| Rìu Đốn Củi | bay vòng cung rồi về, 18 mỗi lượt |
| Gốc Đa | trói bán kính 4 ô 2 giây (trùm chỉ chậm), 24 |

Chiêu nhân theo cấp vũ khí đang cầm. Trùm chịu khựng, trói tối đa 0,5 giây.

### C.2. Cơ chế riêng

| Linh Thể | Số liệu |
|---|---|
| Bút Thần | nét tối đa 3, tồn tại 6 giây, đòn kết nổ +8 mỗi nét |
| Nỏ Thần | móng tối đa 5, bắn xa hơn nửa màn tích 2 |
| Phù Đổng | mỗi đòn trúng liên tiếp +4% cỡ và sát thương, tối đa 5, mất sau 2 giây |
| Thuận Thiên | đỡ được thì đòn kế ×1,6 và xuyên khiên |
| Thạch Sanh | trúng điểm yếu +15% mỗi lần, tối đa 4, trượt điểm yếu thì mất |
| Trương Chi | đúng nhịp 3 lần liền thì sóng âm ×2 |
| Dạ Trạch | 1,5 giây sau né hoặc lướt, đòn vào lưng là chí mạng |
| Yết Kiêu | đánh quái ướt +25% |
| Bà Triệu | đánh trên không giữ đà, tối đa 4 đòn mỗi lần rời đất |
| Chử Đạo | 3 đòn trúng 1 ấn, tối đa 3 |
| An Tiêm | đòn thứ 4 gieo hạt, hạt nổ sau 1,5 giây, 18 |
| Chú Cuội | 30% quái chết rụng lá, nhặt hồi 4 máu |

### C.3. Nâng Linh Thể (80, 120, 200, 300 nguyền hồn)

| Linh Thể | Cấp 2 | Cấp 3 | Cấp 4 | Cấp 5 |
|---|---|---|---|---|
| Bút Thần | đòn kết rộng hơn | nét tối đa 4 | đòn kết phá khiên | nổ đủ nét hồi 6 mực |
| Nỏ Thần | móng tối đa 6 | tên thường xuyên 2 | đủ móng: tên nổ | bắn khi đang chạy không chậm |
| Phù Đổng | giữ lâu hơn 1 giây | tối đa 7 | đủ tầng không bị hất | đủ tầng: đòn nện đất |
| Thuận Thiên | cửa sổ đỡ 0,2 giây | đỡ được hồi 5 mực | đỡ đạn thì dội lại | đỡ được thì phóng kiếm khí |
| Thạch Sanh | tối đa 5 | trượt chỉ mất 1 | đủ tầng: xuyên giáp | hạ quái điểm yếu hồi 4 máu |
| Trương Chi | nhịp rộng hơn | cần 2 lần | sóng âm khựng | sóng âm xuyên tường |
| Dạ Trạch | né xong chạy nhanh | thời gian 2,5 giây | chí mạng hồi 3 mực | chí mạng để lại bóng |
| Yết Kiêu | ướt lâu hơn | +35% | đánh quái ướt hồi 1 mực | đòn thường cũng làm ướt |
| Bà Triệu | 5 đòn trên không | né được trên không 2 lần | đòn thứ 4 nện xuống | hạ quái trên không thì nhảy lại |
| Chử Đạo | ấn tối đa 4 | 2 đòn 1 ấn | đủ ấn: hồi 6 máu | tiêu đủ ấn: trận tự dựng |
| An Tiêm | đòn thứ 3 gieo | hạt nổ rộng hơn | hạt làm chậm | hạt nổ lan sang hạt khác |
| Chú Cuội | lá rụng 45% | lá hồi 6 | nhặt lá hồi 8 mực | đủ máu nhặt lá được khiên |

**Nâng tuyệt chiêu** (100, 200): bậc 1 sát thương hoặc hiệu lực +30%; bậc 2 hồi chiêu giảm 20%.

---

## D. Vũ khí

Sát thương gốc = gốc hệ (cận 14, xa 11, cơ động 9, pháp 12) × hệ số vũ khí × nhịp đòn × (1 + 0,05 × (cấp − 1)) × sao.

| Tốc độ | Thời gian một đòn | Số đòn trong combo | Nhịp đòn (hệ số từng đòn) |
|---|---|---|---|
| rất nhanh | 0,22 giây | 4 | 0,8 · 0,8 · 0,9 · 1,6 |
| nhanh | 0,30 giây | 4 | 0,9 · 0,9 · 1 · 1,7 |
| vừa | 0,36 giây | 3 (Bút Lông 5) | 1 · 1,1 · 1,8 |
| chậm | 0,55 giây | 2 | 1,2 · 2 |

- Bút Lông giữ đúng combo đang chơi thử: 12, 12, 14, 18, 34.
- Vũ khí xa và phù phép bắn hoặc ném theo cùng nhịp; đạn bay tối đa 9 ô.
- Mỗi vũ khí phải có dáng cầm và quỹ đạo vung riêng, đúng cột "Nét riêng" ở V3.

**Kinh nghiệm vũ khí:** quái nhẹ 1, vừa 2, nặng 6, trùm 40; lên cấp cần 8 + 4 × cấp. Đã chạm trần thì kinh nghiệm không cộng thêm.

---

## E. Quái

| Lớp | Máu | Sát thương | Quái số |
|---|---|---|---|
| Nhẹ | 30 | 8 | 1, 7, 12, 13, 16, 30, 35, 39, 48 |
| Vừa | 55 | 12 | 4, 5, 8, 9, 15, 17, 19, 23, 27, 33, 38, 41, 43, 47, 49 |
| Nặng | 120 | 20 | 3, 20, 25, 28, 32, 34, 36, 44, 45, 50 |
| Bay | 24 | 9 | 2, 6, 10, 21, 22, 42 |
| Bắn xa | 36 | 10 | 11, 14, 18, 24, 26, 29, 31, 37, 40, 46 |

Nhân theo bảng độ khó ở V3 mục 3.1. Trong một ải, map sau mạnh hơn map trước 8%. Mỗi map thường khoảng 20 quái, không quá 6 con cùng lúc trên màn. Mọi đòn có lấy đà ít nhất 0,35 giây; đạn phải nhìn thấy rõ.

**Nguyền hồn:** quái thường 1, lớp Nặng 5, trùm 60 (ải 1) tăng 10 mỗi ải, phòng đặc biệt 30. Đi hết 15 ải lần đầu được khoảng 3.500, đủ nâng trọn gần 3 hồn.

---

## F. Trùm: hai giai đoạn

Máu theo V3 mục 3.1 (theo số ải đã đi). Đòn thường 14, đòn nặng 24, nhân hệ số sát thương quái. Đòn nặng báo trước ít nhất 0,6 giây. Còn 50% máu sang giai đoạn 2.

| Trùm | Giai đoạn 1 | Giai đoạn 2 thêm |
|---|---|---|
| Mộc Tinh | rễ đâm, quật cành | 3 rễ con hồi máu cho trùm, phải chặt |
| Chằn Tinh | đổi dạng rắn và người, phun lửa | lửa cháy lại trên sàn |
| Hổ Thành Tinh | rình, vồ, gầm | gọi ma trành, tắt một nửa ánh sáng |
| Đại Bàng Tinh | quắp, quạt gió | phá bục, bổ từ trên cao |
| Hồ Tinh | vồ, đuôi quét | chia 3 bóng, chỉ con thật có bóng đổ |
| Ma Da | kéo xuống nước, quăng rong | nước đầy dần, phải đu dây |
| Ngư Tinh | hút, quẫy đuôi | sóng tràn sàn |
| Thủy Tinh | giáo nước, gọi sét | nước dâng từng nấc, nước dẫn điện |
| Tướng Giặc Ân | xung phong, giáo dài | cưỡi ngựa, gọi 2 đợt lính |
| Bạch Kê Tinh | mổ, lao | gáy làm sập bục, gọi âm binh |
| Cự Thạch Tinh | dậm, ném đá, lõi sau lưng | vỡ thành hai nửa, lõi đổi bên |
| Quỷ Nhập Tràng | vồ, bật dậy | chết giả, mộ trồi xương khô |
| Thần Trùng | đánh dấu nổ chậm | hai dấu cùng lúc, chạm trùm để trả dấu |
| Quỷ Không Đầu | thân chém, đầu bay | đầu và thân tách xa, hạ cả hai trong 5 giây |
| Hắc Mực | bắt chước hồn đang dùng | bắt chước cả hai hồn, đổi theo người chơi |

---

## G. Danh sách kiểm logic (phải chạy qua trước khi báo xong)

1. Mỗi hồn đã mở đều có vũ khí dùng được, kể cả khi mọi đồ đều hỏng.
2. Hết năng lượng vẫn chơi được ít nhất một ải đã qua bằng bộ cơ bản.
3. Chơi lại ải không làm buff, trần cấp vũ khí hay số hồn tăng thêm.
4. Một chuỗi Mực Dẫn không bao giờ tự mở chuỗi khác (thử Yếm Đào, Trống Cơm với bùa hồi máu; Bùa Thiên Lôi hạ quái).
5. Đổi hồn liên tục không làm mới hồi chiêu, không nhân đôi nét, móng, ấn.
6. Chết rồi vào lại: cuốn buff đúng như lúc mới vào ải.
7. Không có cách nào làm xu hoặc nguyền hồn âm; bấm mua hai lần nhanh chỉ trừ một lần.
8. Đập sao không bao giờ làm tụt sao.
9. Mỗi phòng đặc biệt giải được bằng mọi cặp hồn đã mở, và bỏ qua được sau 3 lần sai.
10. Mọi ải đi được từ đầu tới cuối: không hố không lối lên, không cửa không mở.
11. Đi 4 nhánh theo thứ tự bất kỳ đều hoàn thành được; độ khó theo số ải đã đi.
12. Đóng tab rồi mở lại: không mất tiến trình, không được hoàn năng lượng hay quay lại kết quả đập sao.
