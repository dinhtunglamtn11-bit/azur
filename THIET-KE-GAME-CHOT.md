# Mực Ảnh (tên tạm): bản chốt game

Ngày 30/12/2026. Chưa viết code. Thay cho phần "Vòng Ngũ Hành" trong `THIET-KE-GAME-MOI.md`.

Dấu **(đề xuất)** là chỗ mình thêm hoặc đổi, bạn chưa chốt. Không có dấu là đã bàn và đồng ý.

---

## 1. Game là gì

Hành động đi ngang trên điện thoại, lối chơi kiểu Dead Cells. Nhân vật là thư sinh cầm bút lông, thế giới vẽ bằng mực. Học chỉ giúp có thêm tiền.

- **Trước trận:** chọn 1 vũ khí, 1 đồ phụ, 1 áo, 1 bùa và **xếp thứ tự** 4 món thành chuỗi.
- **Trong trận:** đánh, né, nhặt đồ tạm và cuốn nâng cấp ngẫu nhiên, chọn nhánh đường.
- **Đường đi:** mỗi ải 4 màn và 1 trùm; qua 5 ải gặp trùm cuối, tùy nhánh.
- **Chết:** mất đồ tạm, cuốn nâng cấp, một nửa nguyên liệu vừa nhặt.
- **Đồ:** có thanh trường tồn, vào map bị trừ, đồ hiếm trừ nhanh. Hết thanh thì khóa đến khi bảo trì. Có bộ cơ bản miễn phí, không hao.
- **Tài nguyên:** tiền game (học được bao nhiêu Coin thì thêm bấy nhiêu, cách tính bàn sau), nguyền hồn (chỉ kiếm khi chơi), năng lượng (vào map).

## 2. Mực Dẫn: luật giai đoạn 1

1. Bốn món xếp thành chuỗi thẳng, vị trí 1 đến 4. Loại đồ nào đứng đâu cũng được.
2. Món ở **vị trí 1** khi gặp đúng sự kiện thì phát ra một tín hiệu.
3. Tín hiệu đi lần lượt 2, 3, 4. Mỗi món nhận được thì **chuyển hóa**, **khuếch đại**, **truyền** hoặc **tiêu thụ**.
4. Món không nhận được thì **đứt**, chuỗi dừng.
5. Không truyền ngược, không nhảy cóc, không rẽ nhánh. Sát thương do chuỗi gây ra không khởi phát chuỗi mới.
6. Mỗi lúc chỉ 1 chuỗi, tối đa 2 giây.
7. **(đề xuất)** Chuỗi dừng ở đâu thì tín hiệu lúc đó vẫn đánh vào quái. Đứt vẫn có tác dụng, nhưng nhỏ hơn.

Bốn tín hiệu: **Hỏa** (cháy), **Thủy** (làm chậm), **Lôi** (choáng), **Độc** (mất máu dần).

## 3. Tám món giai đoạn 1 (chốt tạm 30/12, chơi thử rồi chỉnh)

Mỗi món có 3 quy tắc nhận, nhận được 3 trong 4 tín hiệu.

| Món | Loại | Đứng đầu: khi nào → phát gì | Nhận Hỏa | Nhận Thủy | Nhận Lôi | Nhận Độc |
|---|---|---|---|---|---|---|
| Kiếm Than | Vũ khí | đòn trúng thứ 3 → Hỏa | khuếch đại | đứt | → Hỏa | → Hỏa |
| Cung Mộc | Vũ khí | tên trúng thứ 2 → Độc | → Độc | → Độc | đứt | khuếch đại |
| Quạt Sương | Đồ phụ | quạt trúng → Thủy | → Thủy | khuếch đại | truyền | đứt |
| Chuông Hồi Âm | Đồ phụ | đủ 5 đòn liền → Lôi | đứt | → Lôi | khuếch đại | → Lôi |
| Áo Gai | Áo | bị đánh → Độc | truyền | → Độc | → Độc | đứt |
| Giáp Thạch | Áo | né thành công → Thủy | → Lôi | đứt | truyền | → Thủy |
| Bùa Lôi | Bùa | hạ quái → Lôi | tiêu thụ: nổ điện | tiêu thụ: giật choáng | tiêu thụ: sét lan 3 con | đứt |
| Bùa Sinh | Bùa | đánh trúng trên không → Hỏa | tiêu thụ: nổ lửa | tiêu thụ: hồi máu dần | đứt | tiêu thụ: hút máu |

### Ví dụ
- **Phản đòn:** Chuông (Lôi) → Áo Gai (Độc) → Kiếm (Hỏa) → Bùa Sinh: **nổ lửa**.
- **Sét:** Kiếm (Hỏa) → Giáp (Lôi) → Quạt (truyền) → Bùa Lôi: **sét lan**.
- **Khống chế:** Quạt (Thủy) → Cung (Độc) → Giáp (Thủy) → Bùa Lôi: **giật choáng**.
- **Đứt:** Kiếm (Hỏa) → Chuông: không nhận Hỏa, dừng ngay ở món 2.

## 4. Số tổ hợp

### 4.1. Với 8 món (mỗi loại 2)
- Cách chọn đồ: 2 × 2 × 2 × 2 = **16 bộ**.
- Cách xếp một bộ: 4 × 3 × 2 × 1 = **24 thứ tự**.
- Tổng: 16 × 24 = **384 chuỗi**.

Máy đã chạy thử cả 384 chuỗi theo bảng ở mục 3:

| Chuỗi đi tới | Số chuỗi | Tỉ lệ |
|---|---|---|
| chỉ món 1 (đứt ngay) | 104 | 27% |
| món 2 | 136 | 35% |
| món 3 | 75 | 20% |
| đủ 4 món | 69 | 18% |

- Có **148 chuỗi (39%)** kết thúc bằng một cú bộc phát của bùa, trong đó **32 chuỗi** bộc phát đúng ở vị trí 4.
- Bộ nào trong 16 bộ cũng có ít nhất 1 thứ tự chạy đủ 4 món; bộ nhiều nhất có 8.

Đã thử phương án mỗi món chỉ **2 quy tắc nhận**: đủ 4 món chỉ còn **19 chuỗi (5%)**, đứt ngay **200 chuỗi (52%)**, và có bộ không thứ tự nào chạy đủ. Vì vậy chọn 3 quy tắc.

Số trên chỉ tính chuỗi nối được hay không, chưa nói chuỗi nào mạnh hay vui.

### 4.2. Khi thêm đồ
Công thức: **24 × n⁴**, với n là số món mỗi loại.

| Món mỗi loại | Tổng số món | Số chuỗi |
|---|---|---|
| 2 | 8 | 384 |
| 5 | 20 | 15.000 |
| 10 | 40 | 240.000 |
| 20 | 80 | 3.840.000 |

Số chuỗi không phải số lối chơi. Nhiều chuỗi sẽ na ná nhau; khác rõ nhất là do **món đứng đầu** (quyết định cách đánh) và **cú kết**.

## 5. Hai giai đoạn

| | Giai đoạn 1: cơ bản | Giai đoạn 2: đầy đủ |
|---|---|---|
| Tín hiệu | 4 | Thêm Phong, Thổ, Hơi nước, Axit, Huyết, Hư không, Mộc… |
| Thao tác | Truyền, chuyển hóa, khuếch đại, tiêu thụ | Thêm chặn, giữ tín hiệu khi hồi chiêu |
| Trang bị | 8 món | Nhiều món, đa dụng và chuyên biệt |
| Chuỗi cùng lúc | 1 | 2, tăng được bằng nâng cấp |
| Tích lũy | Không | Dấu trên tín hiệu và dấu trong món |
| Cuốn nâng cấp **(đề xuất)** | Chọn 1 trong 3, tăng sức | Bẻ luật: vị trí 3 chạy hai lần, Thủy gặp Lôi thì lan… |
| Đường đi | 1 ải 5 màn | Nhánh rẽ, 5 ải, trùm cuối |
| Ngũ Hành | Không | Xét sau |

Giai đoạn 2 lấy theo tài liệu "Mực Dẫn 1.0" của bạn (xử lý hồi chiêu, quái chết giữa chuỗi, đổi đồ, chết hoặc chuyển màn). Máy xử lý ở giai đoạn 1 phải để sẵn chỗ, giai đoạn 2 chỉ thêm dữ liệu và luật.

Khi làm giai đoạn 2 nhớ sửa: phải có món **tạo ra** mọi tín hiệu mà món khác tiêu thụ, và mọi tín hiệu phải nằm trong một bảng chung.

## 6. Còn bỏ ngỏ
- Game nằm trong app OCASO (viết JavaScript) hay làm riêng bằng Godot. **(đề xuất)** nằm trong app.
- Cách tính tiền, giá đồ, số năng lượng mỗi ngày.
- Nguyền hồn dùng vào những việc gì.
- Danh sách cuốn nâng cấp, quái, trùm, số nhánh.
- Độ khó và tên chính thức.
