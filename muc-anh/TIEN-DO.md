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

## Số hiện tại (30/12/2026)

20 Linh Thể, 40 tuyệt chiêu, 50 vũ khí, 40 đồ phụ/áo/bùa, 30 cuốn buff, 10 đá khảm, 12 trang phục, 95 quái, 30 trùm, 30 ải. Bảng bên dưới là số của đợt đầu.

Lượt soát cuối: `kiem-thu`, `-do`, `-buff`, `-linh`, `-tacdung`, `-am`, `-hinh`, `-khung` đều đạt. Sửa: Thuốc Hay không chạy; trang xem hoạt ảnh chỉ thấy 12 hồn và 50 quái; vẽ lại rồng Long Thần. Bài hình chụp ở map ngẫu nhiên nên thỉnh thoảng vẫn báo vài nhân vật chìm trước núi tuyết ải 23.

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

- Không còn lỗi nào đã biết mà chưa sửa (31/12/2026). Ba lỗi ghi trước đây: nút che trùm (nút tự mờ), hồn chìm nền ải 23 (đã làm tối nền), nút đè nhau trên màn gần vuông (đo lại không thấy nút chồng nhau; nút đè lên người hoặc trùm thì tự mờ).
- Bấm ngẫu nhiên 63.000 bước qua 30 ải (map 1, 3, 5), đổi đủ 50 vũ khí: không có lỗi.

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

- **Đợt mở rộng 2**: 3 Linh Thể (Sơn Tinh, Cô Tấm, Lang Liêu) và 6 chiêu, 6 vũ khí, 4 cơ chế (`js/morong.js`); ải 21-25 nhánh F, quái 66-80, 5 trùm (`js/aimoi2.js`). Kiểm thử máy đạt, chưa chơi tay.

- **Đợt cơ chế và vũ khí thế**: ải 16-20 và 25 có cơ chế riêng (bục tre theo nhịp, thị rụng, trăng nhẹ, trống trời, xoáy nước, vũng mực); 5 phòng giải đố mới (`js/cochemoi.js`), ải từ 16 luôn có một phòng. 8 vũ khí đánh theo hướng bấm và 4 bậc Phàm/Lương/Linh/Thần cho cả 44 vũ khí (`js/vukhimoi.js`). Bậc khác với sao: bậc cố định theo món (sát thương +0/4/8/13%, giá mua và tỉ lệ rơi theo bậc). Kiểm thử máy đạt, chưa chơi tay.
- **Đợt mở rộng 3**: nhánh G ải 26-30, quái 81-95, 5 trùm (`js/aimoi3.js`); 5 cơ chế (mưa tên, tổ ong, gạch sập, suối phun, bóng trăng) và 5 phòng giải đố (`js/cochemoi2.js`); 6 vũ khí có kiểu bấm mới: giữ rồi thả, né rồi đánh, nhảy rồi đánh (`js/vukhimoi2.js`). Kiểm thử máy đạt, chưa chơi tay.
- **20 Linh Thể, bậc và 3 dạng** (`js/honmoi2.js`): 5 Linh Thể mới (Âu Cơ, Lạc Long Quân, Chú Tễu, Cậu Cóc, Trạng Quỳnh), 10 chiêu; mỗi người bậc Phàm/Lương/Linh/Thần; tiến hóa Linh Hóa rồi Huyền Thoại (chiêu mạnh hơn, hồi nhanh hơn, phép riêng, ngoại hình riêng).
- **Đặc tính riêng cho 50 vũ khí, 3 dạng; thêm 15 buff và 4 đá khảm** (`js/dactinh.js`). Sửa lỗi cũ: màn chi tiết của 6 vũ khí thế mới nhất bị lỗi khi mở. Kiểm thử mới `kiem-thu-linh.js`. Chưa chơi tay, chưa cân bằng.
- **8 trang phục mới** (`js/trangphuc.js`), tổng 12, mỗi bộ một món đeo riêng.
- **Nhạc ải 16-30:** thêm 15 chủ đề riêng (trước đó dùng lại nhạc ải 1-15). Giờ 153 bản, `kiem-thu-am` đạt; chưa nghe bằng tai.

## Ải 16-30 vẽ nốt (30/12/2026)

- `js/chitiet2.js`: lớp chi tiết cho quái 51-95 và 15 trùm. `js/canh2.js`: vẽ lại cảnh ải 16-30 (bản đồ và tranh truyện).
- Kiểm: kiem-thu 13/13, do 40/40, buff 34/34, linh 5/5, tacdung 69/69, am 153 bản nhạc 0 lỗi, hinh không chìm, quái 51-95 đủ số hình 270/270. Trùm vẽ đủ mọi tư thế không lỗi.
- `kiem-thu-linh.js`: cố định hướng quái khi đo sức vũ khí (trước đó Dao Đá đỏ/xanh tùy quái quay mặt).

## 50 vũ khí, 50 lối đánh (30/12/2026)

- `js/phong.js`: mỗi cây có bộ đòn riêng (dáng người, vùng trúng, di chuyển), nét vẽ và màu riêng; cây bắn xa có kiểu đạn và đường bay riêng. Chiêu theo hướng bấm cũng mang nét của cây.
- Sức đánh một mục tiêu được chia lại cho gần mức cũ (đo bằng `kiem-thu-phong.js`); đánh đám đông thì mỗi cây một khác. Chưa cân bằng bằng chơi tay.
- Kiểm: kiem-thu 13/13, do 40/40, buff 34/34, linh 5/5, tacdung 69/69, am 0 lỗi; 150 đòn đều đủ 7 hình trở lên; 50 cây đánh đứng, chạy, lên, xuống, nhảy, né không lỗi.
- `kiem-thu-hinh`: phép đo "chìm nền" đổi giữa các lần chạy (phòng ngẫu nhiên), lúc có lúc không báo vài hình ở ải 23 và 28.

## Dáng riêng của 50 vũ khí (30/12/2026)

- Mỗi cây có thế đứng thủ riêng; 20 cây trước đây mượn dáng cây khác nay có dáng cầm và kiểu chạy riêng.
- 42 chiêu theo hướng bấm (14 cây) có dáng riêng, nét và màu theo cây; bỏ vệt chém tím dùng chung.
- Kiểm: kiem-thu 13/13, do 40/40, buff 34/34, linh 5/5, tacdung 69/69; đứng và chạy của 50 cây đủ số hình 100/100. Chưa chơi tay.

## Tiếng đánh, nền ải 23/28, nút che (30/12/2026)

- Mỗi đòn của 50 vũ khí có tiếng riêng (`js/phong.js`, dựng từ bảng tiếng trong `tieng.js`).
- Nền ải 23 và 28 tối bớt để nhân vật không chìm.
- Nút trên màn hình tự mờ khi người chơi hoặc trùm đứng phía sau (`js/trangchu.js`). Đo 5 cỡ màn hình không thấy nút chồng nhau.
- Kiểm: kiem-thu 13/13; am 611 tiếng, 153 bản nhạc, 0 lỗi (tiếng đòn chỉ đòi khác nhau trong cùng một cây); hinh không còn hình chìm trong lần chạy này. Chưa nghe bằng tai.

## Kiểm lại sau đợt 11 (31/12/2026)

- Thêm vật đeo lưng cho hồn Dạ Trạch (nón) và Bà Triệu (áo choàng) vì hai dáng giống nhau 83% (`js/hero.js`).
- Đạt: kiem-thu 13/13, do 40/40, buff 34/34, linh 5/5, tacdung 69/69, am 611 tiếng / 153 bản nhạc / 0 lỗi, hinh không còn hình chìm hay trùng.
- 50 vũ khí đánh thử đều trúng bia, 150 tiếng đòn đều được gọi, không lỗi.

Lần chạy trên bản đóng zip 13 (31/12/2026): kiem-thu 13/13, do 40/40, buff 34/34, linh 5/5, tacdung 69/69, am 611 tiếng / 153 bản / 0 lỗi, hinh không chìm, không trùng.
