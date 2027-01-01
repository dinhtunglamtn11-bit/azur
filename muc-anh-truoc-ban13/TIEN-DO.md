# InkSoul: tiến độ (30/12/2026)

## Chạy game

Bấm đúp `muc-anh\Choi-InkSoul.bat`, hoặc:

```powershell
powershell -ExecutionPolicy Bypass -File .\serve.ps1
```

rồi mở `http://localhost:8123/muc-anh/index.html`. Mở thẳng `index.html` không qua máy chủ thì trình duyệt chặn phần hiệu ứng `pixelfx`.

Bàn phím: A D chạy, Space nhảy, J đánh, L né, U và I chiêu, O đổi hồn, R uống bình máu.

Muốn xem nhanh: vào **Cài đặt**, có nút cộng xu, cộng hồn, mở mọi ải và hồn.

## Cách hiểu chữ "chơi được" ở đây

Máy tự bấm trong trình duyệt trên máy tính, không báo lỗi. **Chưa có người thật chơi**, nên độ khó, cảm giác tay và độ vui chưa được kiểm.

## Đếm thực tế

| Thứ | Cần | Có | Đã thử thế nào |
|---|---|---|---|
| Linh Thể | 12 | 12 | dùng cả 12 |
| Tuyệt chiêu | 24 | 24 | cả 24 tốn mực và gây được sát thương lên hình nộm |
| Vũ khí | 30 | 30 | cả 30 đánh trúng và gây sát thương |
| Đồ phụ, áo, bùa | 40 | 40 (14 + 13 + 13) | thử riêng từng món bằng hành động thật trong game: đủ điều kiện thì kích, chưa đủ thì không (`kiem-thu-do.js`, 40/40) |
| Cuốn buff, mỗi cuốn một bìa | 15 | 15 | đo từng cuốn ở cả 3 cấp; Nét Sâu đo trên cả 12 hồn (`kiem-thu-buff.js`, 26/26) |
| Quái | 50 | 50 | từng con đánh và bị hạ |
| Trùm | 15 | 15 | dùng đủ chiêu, qua giai đoạn 2, hạ được (ép máu xuống để thử nhanh) |
| Ải (4 map + map trùm) | 15 | 15 | bấm ngẫu nhiên trên cả 75 map |
| Nhánh | 4 | 4 | thử đủ 24 thứ tự |
| Phòng đặc biệt | 12 | 12 | máy giải được cả 12; cả 12 hồn đánh trúng được mọi nút |

Cũng có: chuỗi Mực Dẫn 4 ô, Tủ Đồ và ô lưu bộ đồ, cửa hàng, trang phục, tiền, năng lượng, độ bền, cấp và sao vũ khí, khảm đá, ghép đồ, hướng dẫn 7 bước, lưu tiến trình, nhạc và tiếng.

## Làm thêm đợt này

- **Màu chiêu:** 4 màu mua bằng xu cho từng Linh Thể (màn chi tiết hồn).
- **Thư Phòng đi lại được:** sách lên giá theo ải đã thắng, 5 tranh kiểu Đông Hồ treo dần, hồn đã mở đứng quanh phòng, 8 món trang trí mua bằng xu.
- **Tranh truyện và nhạc:** thắng ải nào mở tranh, truyện, nhạc ải và nhạc trùm của ải đó.
- **Rương ngày:** mỗi ngày mở một lần (theo ngày của máy).
- **Đình Làng:** gà chạy, ghế đá ngồi nghỉ hồi máu, câu cá ở ao, lời chào đổi theo tiến độ và theo hồn, thợ rèn gõ búa, bà hàng nước rót chè, lái buôn bày hàng.
- **Tương tác map:** chém dây cho đèn hoặc khúc gỗ rơi (nhiều nhất 2 chỗ mỗi map, map 1 đến 4); lửa lan theo cỏ; sét truyền qua vũng nước; Thủy dập lửa, tắt đèn.
- **Tiếng cảnh nền** riêng cho 15 ải.
- **Hình:** 12 kiểu đứng lâu riêng; mỗi loại vũ khí một kiểu chạy; đỡ đúng lúc, trúng đòn, gượng dậy, tiếp đất nặng; vũ khí 3 sao phát sáng, 5 sao rơi hạt; đá khảm loé; hiệu ứng chậm, độc, hồi máu, hồi sinh; đập sao ba nhịp búa.
- **Nút bấm:** vòng quét hồi chiêu, rung khi thiếu mực.
- **Cảnh chết riêng:** 50 quái và 15 trùm mỗi con một kiểu (`js/chet.js`), xem chậm được ở trang hoạt ảnh. Quái 0,9 giây, trùm 2,4 giây, máy quay lia sang trùm. Đã soát hình từng con và hạ thử cả trong game.
- **Sửa lỗi cũ:** Ma Trơi đang bắn 6 viên một lượt thay vì 1, và Rắn Nước bị trộn số thứ tự với số viên đạn.
- **Hoạt cảnh tuyệt chiêu** (`js/chieucanh.js`): mỗi lần ra chiêu, thời gian chậm lại, nền tối, máy quay zoom, dải tên chiêu có hình Linh Thể và ấn son, rồi mực nổ bung. Chiêu 1 khoảng 0,8 giây, chiêu 2 khoảng 1,1 giây. Tắt được trong Cài đặt. Sát thương không đổi.
- **Né xuyên:** lướt qua là vại vỡ; cửa gỗ (có sẵn từ trước) né vào thì bật tung.
- **Số khung:** đếm số hình khác nhau hiện ra trong mỗi động tác: Linh Thể 276/276, quái 300/300 đạt mức tối thiểu (`kiem-thu-khung.js`). Đây là hình chuyển động bằng code; phần của quái có tính cả nhịp nhún, chồm mới thêm.
- **Sửa lỗi:** Trống Đồng cần tới 25 đòn thay vì 5; cuốn Nét Sâu không có tác dụng với 6 trong 12 hồn (An Dương Vương, Thuận Thiên, Dạ Trạch, Bà Triệu, Chử Đạo, Chú Cuội).
- **Nghiệm thu hình** (`kiem-thu-hinh.js`): 50 quái và 12 hồn không còn cặp nào bóng đen trùng quá 82%; không con nào chìm vào nền 15 ải (chênh độ sáng từ 35); 6 quái + 2 chiêu lớn: 10,9 ms một khung ở mức 95% (máy tính này, chưa đo trên điện thoại); vệt chém hiện đúng lúc gây sát thương; chân không còn lún khi chạy.
- **Biểu tượng:** nguyền hồn, xu, giấy dó, đồng đỏ, mực tàu, đá khảm, năng lượng hiện bằng hình khi đi kèm số (`js/bieutuong.js`); 4 ô chuỗi hiện hình món đồ và mặt hồn.
- **Tiếng động** (`js/tieng.js`): riêng cho 24 tuyệt chiêu, 33 loại vũ khí, 15 trùm (ra mắt, đổi giai đoạn), 50 quái (lấy đà, bị hạ), vật trong cảnh và thao tác.
- **Nhạc** (`js/nhac.js`): 15 ải, mỗi ải một chủ đề chơi thành 5 bản (map 1 đến 4 và trùm), thêm 3 bản cho sảnh, Đình Làng, Thư Phòng. Nghe lại ở Tàng Thư.
- **Chuỗi và lên cấp** (`js/hieuthem.js`): tia mực nhảy qua 4 ô, ô đứt thì vỡ; vũ khí lên cấp có cột sáng.
- **Kiểm âm** (`kiem-thu-am.js`): 304 tiếng và 78 bản dựng ra được, có tiếng, không vỡ; chưa ai nghe bằng tai.
- **Biểu tượng chiêu** (`js/chieuhinh.js`): 24 hình riêng trên nút bấm (hiện số giây khi hồi) và ở màn chi tiết Linh Thể.
- **Biểu tượng nút** (`js/chieuhinh.js`): Đánh, Nhảy, Né, Đổi, Bình chỉ có hình; nút theo tình huống có hình kèm chữ ngắn. Sửa lỗi nút theo tình huống không cập nhật ở Thư Phòng.
- **Nâng đồ họa** (`js/dohoa.js`): đất đá 4 chất liệu theo ải, đồ nền bám đất, hốc và cột trong nhà, ánh đèn hắt lên gạch, sương, tia trăng, đom đóm; khung máu, ô chuỗi, nút và bảng viền đồng. Đã đo: không quái/hồn nào chìm nền, khung 95% khoảng 10-11 ms trên máy này; dựng một map mất khoảng 0,1-0,16 giây. Chưa thử trên điện thoại thật.
- **Nâng hình nhân vật, quái, trùm**: `IK.pix.xong` tô khối tự động (viền sáng, bóng, đường tách bộ phận, giữ nguyên mắt); vẽ thêm chi tiết cho Chằn Tinh, Quỷ Không Đầu, Dơi Hang lúc đậu. Đã đo: 15 trận trùm không lỗi, khung 95% dưới 6 ms; cảnh 6 quái và 2 chiêu khoảng 11 ms trên máy này.
- **Chi tiết quái và trùm** (`js/chitiet.js`): 50 quái và 15 trùm có thêm vảy, lông, nứt đá, giáp, nếp áo, xích, lá bùa theo từng con.
- **Biểu tượng nút menu** (`js/chieuhinh.js`): nút trong các bảng có hình kèm chữ; nút mua giữ hình xu / nguyền hồn ở cạnh giá.
- **Đình Làng, chân dung, bản đồ** (`js/canhvat.js`): vẽ lại giếng, miếu, trống, mèo, cổng, ghế, gà; người làng có đồ riêng; khuôn mặt cho 12 hồn và 4 người làng; 15 cảnh ải trên bản đồ; ô Xếp chuỗi có hình món đồ.
- **Vẽ nốt đồ còn đơn giản** (`js/canhphu.js`, `js/canhphu2.js`): đồ trong 12 phòng đặc biệt, Thư Phòng và đồ bày trí, thuyền, sách, cửa, giá nỏ, bia, thân cây, ván bục, rương, bìa game, biểu tượng tab; tranh truyện ba bức mỗi ải.
- **Vẽ nốt đợt cuối** (`js/canhphu3.js`): năm tranh Đông Hồ, cảnh 15 ải, bảng câu đố, đồ trang trí nhỏ, cơ chế ải, vại, ao cá.
- **Đổi hồn:** hình cũ vỡ thành mảnh mực, hình mới tụ lại (0,34 giây, không khóa điều khiển).
- **Trùm:** 15 cảnh ra mắt và 15 cảnh đổi giai đoạn, mỗi con một kiểu (`js/bienhoa.js`); xem ở trang hoạt ảnh, mục Trùm.
- **Trang xem hoạt ảnh:** `xem-hoat-anh.html` (chọn nhân vật, vũ khí, động tác, tốc độ, xem khung trúng đòn).

## Chưa làm, hoặc chưa đúng hẳn so với thiết kế

- Nối số Coin học từ app OCASO: đề bài không yêu cầu, game dùng ví riêng.

## Chưa thử

- Điện thoại thật: tốc độ 60 khung, bấm nhiều ngón, rung máy. Trên máy tính, cảnh 6 quái trở lên kèm chiêu lớn mất khoảng 3 ms mỗi khung.
- Nghe nhạc, tiếng và tiếng cảnh nền bằng tai.
- Chơi tay trọn một ải và trọn game.
- Hoạt cảnh tuyệt chiêu khi dùng liên tục lúc đánh thật: có thể thấy lâu, cần người chơi cảm nhận.
- Cân bằng độ khó, giá tiền, lượng nguyền hồn.
- `Choi-InkSoul.bat` chưa bấm thử.

## Lỗi nhỏ còn biết

- Đánh trùm, khi đứng xa nhau, trùm có thể bị nút bên phải che một phần.
- Trên màn tỉ lệ gần vuông, vài nút điều khiển đè lên đồ vật ở góc dưới.

## Mục G (kiểm logic)

Chạy lại: mở game, mở bảng điều khiển của trình duyệt, gõ `(await import('./kiem-thu.js')).chay()` (mất khoảng một phút). Lần chạy cuối: 13/13 đạt.

| # | Nội dung | Kết quả | Giới hạn của phép thử |
|---|---|---|---|
| 1 | Hồn nào cũng có vũ khí dùng được | Đạt | |
| 2 | Hết năng lượng vẫn chơi lại được | Đạt | thử với ải 1 |
| 3 | Chơi lại không tăng buff, trần cấp, số hồn | Đạt | thử với ải 1 |
| 4 | Chuỗi không mở chuỗi khác | Đạt | |
| 5 | Đổi hồn không làm mới hồi chiêu | Đạt | |
| 6 | Chết rồi vào lại, buff như cũ | Đạt | |
| 7 | Xu, hồn không âm; bấm đúp trừ một lần | Đạt | bấm đúp thử ở quầy bình máu |
| 8 | Đập sao không tụt | Đạt | |
| 9 | Phòng đặc biệt giải được bằng mọi cặp hồn; bỏ qua sau 3 lần sai | Đạt | kiểm từng hồn đánh trúng được mọi nút; phòng cần chạy, nhảy thì hồn nào cũng đi như nhau. Không giải tay từng cặp |
| 10 | Mọi ải đi được từ đầu tới cuối | Đạt | kiểm đường đi bằng thuật toán trên 900 map, không phải người chạy thật |
| 11 | 4 nhánh theo thứ tự bất kỳ | Đạt | kiểm luật mở ải, không chơi thật |
| 12 | Đóng tab mở lại không mất, không hoàn | Đạt | giả lập bằng đọc lại dữ liệu đã lưu và tải lại trang |

## File

- Game: `index.html` và `js/`. Phần làm thêm đợt này chủ yếu ở `js/them.js`.
- `index.html` cũ đã bị thay; bản sao ở `ban-thu-cu.html`. Các file cũ khác giữ nguyên.
- `kiem-thu.js` là file kiểm thử, không cần cho game.
- `pixelfx/` giữ nguyên giấy phép MIT và ghi nguồn.
- Chưa commit, chưa push. Không đổi gì ngoài `muc-anh/`.

- **Gắn nốt sáu hiệu ứng pixelfx**: thiên thạch (Ngựa Sắt), vòng băng (Mặc Hải, nổ băng), sét (Kiếm Khí, nổ sét), mây độc (đủ 3 lớp độc), bổ mạnh (đòn kết nặng), khói tan (quái được gọi ra, quái lặn).

- **30 hiệu ứng mới** (`fx-moi/`, xem ở `xem-hieu-ung.html`), gắn vào 24 chiêu và 6 sự kiện (`js/hieuung-gan.js`).
- **Màn đầu mới** (`js/trangchu.js`): lời chào, nút đi tiếp, gợi ý việc nên làm, thanh hành trình 15 ải, bản đồ tô ải nên đi, phím Esc lùi bảng.

- **5 ải mới 16-20** (nhánh E, `js/aimoi.js`): 15 quái (51-65), 5 trùm, cảnh, truyện, nhạc, tiếng gầm, cảnh chết. Đã đánh thử bằng máy, chưa chơi tay.
