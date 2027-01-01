# InkSoul: đồ họa, hiệu ứng, tương tác

Đi cùng `THIET-KE-GAME-V3.md` và `LUAT-VA-SO-LIEU-INKSOUL.md`. Về **luật và số** thì theo hai file đó; về **hình, chuyển động, tiếng** thì theo file này.

---

## 1. Quy chuẩn hình

### 1.1. Cỡ (điểm ảnh, màn logic cao 216, phóng 2 lần)

| Thứ | Thân cao | Ô khung |
|---|---|---|
| Thư sinh và mọi Linh Thể | khoảng 40 | 136 × 104, chân ở (56, 86) |
| Quái nhẹ, bay | 16 đến 28 | 64 × 64 |
| Quái vừa, bắn xa | 32 đến 44 | 96 × 96 |
| Quái nặng | 48 đến 64 | 128 × 112 |
| Trùm | 80 đến 140 | tới 256 × 192, được ghép từ nhiều mảnh |
| Vật trang trí | 8 đến 48 | theo vật |
| Ảnh món đồ, vũ khí | 24 × 24 | |
| Bìa cuốn buff | 48 × 64 | |
| Ô gạch | 16 × 16 | |

### 1.2. Cách vẽ
- Viền tối 1 điểm (không dùng đen tuyền, dùng tím than `#0b0816`), 3 đến 5 sắc độ mỗi chất liệu.
- Nguồn sáng chính từ trên trái; đèn trong cảnh hắt thêm viền sáng cùng màu đèn lên người đi ngang.
- Không làm mờ, không phóng lẻ, không trộn cỡ điểm ảnh.
- Bóng đổ elip dưới chân, nhỏ và nhạt dần khi nhảy cao.
- Đọc được trên điện thoại: **nhân vật và quái phải sáng hơn nền rõ rệt**; thử chuyển ảnh sang xám vẫn phân biệt được.
- Dáng mỗi Linh Thể và mỗi quái nhận ra được chỉ từ **bóng đen**.

### 1.3. Màu theo hồn (mỗi hồn một dải 4 bậc sức mạnh, đậm dần cùng tông)

| Hồn | Màu chính | Hồn | Màu chính |
|---|---|---|---|
| Bút Thần | tím `#8a84f0` | Dạ Trạch | chàm `#4a6fb5` |
| Phù Đổng | cam sắt `#e8843c` | Yết Kiêu | xanh biển `#2fb5c4` |
| Thuận Thiên | vàng kim `#e8c547` | Bà Triệu | đỏ son `#d94f4f` |
| Nỏ Thần | hổ phách `#d9a036` | Chử Đạo | ngọc `#3fbf8f` |
| Thạch Sanh | nâu đồng `#b5763a` | An Tiêm | dưa hấu `#e8607a` |
| Trương Chi | xanh khói `#8fb8c9` | Chú Cuội | xanh lá `#7fbf4a` |

### 1.4. Màu theo cảnh
Mỗi ải một bảng màu riêng (nền, gạch, ánh sáng, mực). Ít nhất **4 lớp cuộn khác tốc độ**: trời, xa, gần, sau lưng; thêm một lớp tiền cảnh mờ che rất ít.

---

## 2. Chuyển động

### 2.1. Số khung tối thiểu cho mỗi Linh Thể

| Động tác | Khung | Ghi chú |
|---|---|---|
| đứng thở | 6 | tóc, áo, khăn bay |
| chạy | 8 | có bụi ở khung chạm đất |
| phanh, quay đầu | 3 | |
| lấy đà nhảy, bay lên, đỉnh, rơi, đáp | 2, 2, 1, 2, 3 | đáp cao thì khuỵu sâu |
| nhảy lần hai | 6 | lộn một vòng |
| né | 6 | để lại 3 bóng mờ |
| leo dây, leo thang | 6 | |
| bám tường, tuột, đạp tường | 2, 2, 3 | vụn gạch rơi khi tuột |
| bám mép, leo lên | 2, 5 | |
| đu dây | 5 góc | thân nghiêng theo dây |
| đỡ đúng lúc | 4 | tia lửa ở điểm chạm |
| bị đau, bị hất, đứng dậy | 2, 3, 4 | |
| chết | 8 | tan thành mực |
| mỗi đòn thường | lấy đà 2, vung 2, hết tầm 1, thu 2 | khung vung có vệt nhòe vẽ sẵn |
| mỗi tuyệt chiêu | 8 đến 14 | |
| đổi hồn | 4 | hình cũ vỡ thành mực, hình mới tụ lại; **không khóa điều khiển** |
| đứng yên lâu | 8 | mỗi hồn một kiểu: mài mực, lau nỏ, vuốt nón... |

- Vừa đi vừa đánh: **chân vẫn bước**, thân trên đánh.
- Tóc, khăn, tà áo, dây đeo có chuyển động trễ theo sau.
- Chân chạm đất đúng nền, không trượt.

### 2.2. Quái và trùm
- Quái: đứng 4, đi 6, **lấy đà 3 (dễ thấy)**, đánh 3, bị đau 2, chết 6. Mỗi quái một cách chết.
- Trùm: thêm cảnh xuất hiện 2 đến 3 giây (bỏ qua được), đổi giai đoạn có biến hình, chết có cảnh riêng. Có bộ phận chuyển động độc lập (đuôi, rễ, cánh).

---

## 3. Hiệu ứng

### 3.1. Một đòn đánh gồm bốn nhịp
1. **Lấy đà:** 1 đến 2 khung, gom vài hạt mực về đầu vũ khí.
2. **Chạm:** vệt chém hiện **cùng khung** với tay vung; khựng 0,015 giây (đòn nhẹ), 0,035 (hạ quái), 0,05 (đòn kết).
3. **Văng:** tia, giọt mực, mảnh vỡ bay theo hướng đánh; quái lóe trắng 1 đến 2 khung và giật lùi.
4. **Tan:** vệt mực đọng rồi nhạt trong 0,2 đến 0,6 giây.

| Mức | Rung màn | Hạt |
|---|---|---|
| đòn thường | 1 điểm | 4 đến 8 |
| chí mạng, đòn kết | 3 điểm | 12 đến 20, số sát thương to |
| chiêu 2, trùm nện đất | 5 điểm, 0,25 giây | tới 40, sóng xung kích |

### 3.2. Tín hiệu: phân biệt bằng cả hình lẫn màu

| Tín hiệu | Màu | Hình hạt | Trên quái | Tiếng |
|---|---|---|---|---|
| Hỏa | cam đỏ | lưỡi lửa nhọn, bay lên | viền cháy, khói | phừng |
| Thủy | xanh lam | giọt tròn, rơi | đọng nước, nhỏ giọt | tõm |
| Lôi | vàng trắng | đường gãy khúc | giật, lóe | rẹt |
| Độc | lục tím | bong bóng | bọt sủi, ám xanh | xèo |

Chuỗi chạy: tia mực nhảy lần lượt qua 4 biểu tượng trên thanh chuỗi, ô đứt thì tia vỡ tại đó.

### 3.3. 24 tuyệt chiêu, mỗi chiêu một hình riêng

| Chiêu | Hình | Chiêu | Hình |
|---|---|---|---|
| Long Xà Bút | nét thảo hình rồng kéo theo người | Mặc Hải | sóng mực dâng từ chân, có cá chép bóng |
| Roi Sắt Quật | vòng roi đỏ nung, tia lửa | Ngựa Sắt | ngựa giáp phun lửa, vết cháy |
| Kiếm Khí Lam Sơn | lưỡi sáng vàng cong | Hoàn Kiếm | gươm xoay, rùa vàng hiện lúc thu về |
| Xuyên Vân Tiễn | tên khoan mây, vòng khí | Liên Châu Nỏ | mai rùa sáng, mưa tên quạt |
| Tên Bắn Đại Bàng | tên kèm lông chim xoáy | Niêu Cơm | niêu bốc khói thơm, hạt sáng |
| Tiếng Sáo Vọng | vòng sóng có nốt nhạc | Khúc Sầu | mưa lất phất, lá rơi, màu cảnh nhạt đi |
| Dạ Hành Bộ | tan thành đom đóm đêm | Tàn Ảnh | bóng chàm mắt sáng |
| Lướt Sóng | vệt nước hai bên | Độn Thổ | đất nứt chạy tới, cột nước đất phun |
| Song Kiếm Phong | hai vòng lụa đỏ | Voi Trận | voi chiến, bụi mù, đất rung |
| Nón Thần | nón phóng to, hào quang ngọc | Gậy Trấn Địa | trận đồ tròn dưới đất |
| Mưa Hạt | hạt đen nảy, mầm nhú | Dưa Lăn | dưa khổng lồ vỡ tung ruột đỏ |
| Rìu Đốn Củi | rìu xoay, dăm gỗ | Gốc Đa | rễ trồi, tán lá và trăng non |

### 3.4. Hiệu ứng khác phải có
Đá khảm (màu lóe trên lưỡi vũ khí), sao vũ khí (3 sao có viền sáng, 5 sao có hạt bay), lên cấp, đập sao (búa gõ 3 nhịp, sao hiện từng cái), nhặt đồ, mở rương, hồi máu, hồi sinh, qua cổng, chết, trạng thái choáng, chậm, cháy, độc trên cả người chơi.

### 3.5. Giới hạn
- Giữ 60 khung mỗi giây trên điện thoại tầm trung: tối đa khoảng 250 hạt, dùng lại đối tượng.
- Hiệu ứng **không được che** dấu báo đòn của trùm và đạn quái. Dấu báo luôn vẽ trên cùng, màu đỏ cam dành riêng.
- Không lóe toàn màn quá 3 lần mỗi giây.
- Cài đặt: giảm hiệu ứng, tắt rung, chỉnh cỡ số sát thương.
- Được dùng và đổi màu module của pixelfx; chỗ thiếu tự viết cùng phong cách.

---

## 4. Tương tác với cảnh (trang trí, có hồn)

### 4.1. Luật chung
- Vật trang trí **không chặn đường, không gây sát thương, không cho thưởng cày được**.
- Phản ứng với người chơi, quái, đạn và chiêu (nổ gần thì mạnh hơn).
- Đung đưa làm như con lắc có tắt dần: lực đẩy theo tốc độ đi ngang, khoảng 2 giây thì yên. Vải, cỏ làm như lò xo.
- Chỉ tính những vật đang trên màn.
- Vật **nguy hiểm hoặc dùng được** phải có viền sáng hoặc dấu riêng để không lẫn với trang trí.

### 4.2. Dùng chung mọi ải
1. Đèn lồng treo: đi hoặc nhảy qua thì **đung đưa**, ánh sáng lắc theo.
2. Cỏ, lau: rẽ ra khi đi qua, chém thì đứt ngọn bay.
3. Rèm, cờ, phướn: lay theo người và gió, dạt mạnh khi lướt.
4. Dây xích, dây leo: lắc khi chạm, kêu leng keng.
5. Chum, vại, giỏ tre: chém vỡ, mảnh văng, đôi khi rơi ít mực.
6. Vũng nước: bắn tóe, gợn sóng, phản chiếu bóng.
7. Bụi, lá khô: tung lên khi chạy, né, đáp.
8. Chim, bướm, đom đóm, cóc: giật mình bay hoặc nhảy đi khi tới gần.
9. Mạng nhện: rách khi đi qua.
10. Nến, đuốc: ngọn lửa ngả theo gió khi lướt qua, tắt rồi cháy lại.
11. Cửa gỗ, cửa tre: đẩy kẽo kẹt, né vào thì bật tung và hất quái sau cửa.
12. Chuông gió, mõ treo: chạm là kêu.
13. Bàn ghế, đống sách: xô đổ, giấy bay.
14. Sàn gỗ mục: lún nhẹ, kêu cọt kẹt.
15. Bùn, tuyết, tro: để lại dấu chân mờ dần.
16. Vết mực: đòn đánh vẩy mực lên tường, đọng rồi phai.

### 4.3. Riêng từng ải (mỗi ải ít nhất 3)

| Ải | Tương tác |
|---|---|
| 1 Rừng Chiên Đàn | cành rung rụng lá; sóc chạy lên cây; rễ co lại khi bị chém |
| 2 Làng Bỏ Hoang | cối giã gạo gõ khi nhảy lên; dây phơi áo bay; giếng vọng tiếng khi đứng gần |
| 3 Đèo Ông Ba Mươi | bụi rậm xào xạc lộ vị trí; vết cào trên thân cây sáng lên; đá lăn lộc cộc |
| 4 Vách Đại Bàng | tổ chim có trứng lung lay; lông rơi xoáy theo gió; cầu treo võng theo bước |
| 5 Đầm Xác Cáo | lá súng chìm nhẹ khi đứng; sương rẽ ra quanh người; tượng cáo quay đầu nhìn theo |
| 6 Bến Sông Đêm | thuyền bập bềnh; đèn hoa đăng trôi dạt khi chạm; cá quẫy dưới chân |
| 7 Cửa Biển | lưới đánh cá đu đưa; ốc rúc vào vỏ; xác thuyền cọt kẹt theo sóng |
| 8 Chân Núi Tản | thác tách ra khi đi xuyên; cá chép vượt nước; bia đá ướt hiện chữ |
| 9 Chiến Trường Sóc | cờ rách phất; giáo cắm đất rung; tre ngả theo ngựa sắt |
| 10 Thành Cổ Loa | trống canh gõ được; nỏ bỏ không xoay theo; gạch rụng khi bám tường |
| 11 Hang Đá Gầm | thạch nhũ rung rơi bụi; dơi túa ra; tiếng bước vọng lại |
| 12 Nghĩa Địa Gò Mối | tiền giấy bay theo người; hương tỏa khói rẽ lối; bia nghiêng dần |
| 13 Cầu Nại Hà | hoa bỉ ngạn khép lại; dải lụa linh hồn quấn chân; sông dưới cầu nổi mặt người |
| 14 Điện Diêm La | cân công lý nghiêng; sổ sinh tử lật trang; chuông lớn rung cả sàn |
| 15 Nghiên Mực Vỡ | chữ rơi thành bậc; trang giấy gập mở theo bước; cảnh ải cũ hiện thoáng |

### 4.4. Đình Làng và Thư Phòng
- Mọi người quay mặt theo người chơi, có câu chào đổi theo tiến độ và theo hồn đang nhập.
- Thợ Rèn đập thật khi nâng cấp; Ông Đồ mài mực; Bà Hàng Nước rót chè; Lái Buôn bày hàng ra chiếu.
- Vuốt ve mèo, gà chạy né, ngồi được lên ghế đá để nghỉ, gõ trống đình, câu cá ở ao làng (chỉ cho vui).
- Thư Phòng: sách mới xếp lên giá khi thắng ải, tranh Đông Hồ treo dần, hồn đã mở đứng quanh phòng.

### 4.5. Tương tác khi chiến đấu
- Đá quái vào tường, vào nhau, xuống hố: thêm sát thương.
- Chém đạn thường để phá; đỡ đúng lúc thì dội lại.
- Chém đứt dây cho đèn, khúc gỗ rơi trúng quái (vật này có viền sáng, **một lần mỗi map**).
- Lửa đốt cháy cỏ lan nhẹ; Lôi truyền qua vũng nước; Thủy dập đèn, lửa.
- Né xuyên cửa, bình: phá luôn.
- Quái cũng làm lay cỏ, đạp nước, đập vỡ đồ: nghe và thấy trước khi nó tới.

### 4.6. Phản hồi trên màn hình
Nút lún khi bấm; vòng hồi chiêu quét; thiếu mực thì nút rung; thanh máu có phần tụt chậm; máu thấp thì viền đỏ thở và tiếng tim; rung máy nhẹ (tắt được) khi trúng đòn và khi đòn kết.

---

## 5. Âm thanh đi kèm
Mỗi hành động có tiếng riêng: bước chân theo nền (gỗ, đá, nước, cỏ), vung, trúng, vỡ từng chất liệu, đổi hồn, từng tuyệt chiêu. Tiếng cảnh nền theo ải. Âm lượng nhạc và tiếng chỉnh riêng. Chỉ dùng âm tự làm hoặc có giấy phép.

---

## 6. Cách làm và cách nghiệm thu
1. Làm **một mẫu hoàn chỉnh** trước: Bút Thần đủ động tác, 1 quái, 1 đoạn map có đủ mục 4.2, 2 tuyệt chiêu. Đạt chuẩn rồi mới nhân rộng.
2. Ảnh sinh bằng công cụ phải sửa tay: nhân vật giữ đúng mặt, áo, cỡ giữa các khung; bỏ điểm thừa; khớp bảng màu.
3. Làm trang xem hoạt ảnh (chọn nhân vật, động tác, tốc độ, hiện khung đòn) để soát.
4. Kiểm từng mục:
   - không khung nào nhảy vị trí chân;
   - vệt chém chạm đúng lúc sát thương được tính;
   - đi ngang đèn thì đèn lắc rồi tự yên;
   - 6 quái và 2 chiêu lớn cùng lúc vẫn 60 khung;
   - chụp màn hình lúc đánh nhau, vẫn chỉ ra được nhân vật, quái, đạn, dấu báo;
   - tắt hiệu ứng và rung trong cài đặt thì game vẫn đủ thông tin.
