// 30 hiệu ứng mới, khóa trùng với id chiêu trong game (24) và tên sự kiện (6).
import * as a from './chieu1.js';
import * as b from './chieu2.js';
import * as c from './sukien.js';

export default { ...a, ...b, ...c };
// hiệu ứng bay xa về phía trước: dời gốc sang trái cho khỏi bị cắt mép
for (const m of [a.kiemKhi, a.xuyenVan, b.nonThan, b.voiTran]) m.meta.origin = [88, 136];
