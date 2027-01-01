// Lá bài của game đấu thẻ: 7 bộ, 92 lá (6 bộ Ashes Reborn, chủ app đã được đồng ý dùng; bộ Lạc Hồng tự thiết kế). Chữ, số sao, công, máu
// lấy thẳng từ js/dau/the-<bộ>-thongtin.js của gói vẽ thẻ; sửa số ở đó là cả app lẫn sàn đấu đổi theo.
// Mã lá theo tên gốc nên đổi thứ tự không làm lệch mảnh đã quay. Đừng đổi tên gốc ('goc').
import { THE_TRUNG } from './dau/the-trung-thongtin.js';
import { THE_ANH } from './dau/the-anh-thongtin.js';
import { THE_NHAT } from './dau/the-nhat-thongtin.js';
import { THE_HAN } from './dau/the-han-thongtin.js';
import { THE_PHAP } from './dau/the-phap-thongtin.js';
import { THE_NGHE } from './dau/the-nghe-thongtin.js';
import { THE_VIET } from './dau/the-viet-thongtin.js';

const DS = { trung: THE_TRUNG, anh: THE_ANH, nhat: THE_NHAT, han: THE_HAN, phap: THE_PHAP, nghe: THE_NGHE, viet: THE_VIET };

export const LA = Object.entries(DS).flatMap(([bo, ds]) => ds.map((t) => ({ ...t, id: `${bo}:${t.goc.split(' (')[0]}`, bo })));
