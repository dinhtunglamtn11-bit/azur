// Tên app chỉ đặt ở đây (và manifest.webmanifest cho màn hình chính).
export const APP_NAME = 'OCASO';

// ----- Xu: mọi con số chỉnh ở đây -----
export const XU = {
  tile: [60, 20, 12, 6, 2], // câu đúng nào cũng được xu: tỉ lệ (%) ra 1..5 xu
  moc: new Date(2026, 11, 26).getTime(), // từ mốc này làm lại câu cũ vẫn được xu, mỗi lần một dòng riêng
  heSoKho: 2, // câu khó: điền, viết, nối, sắp xếp
  heSoThi: 3, // câu trong đề thi thử
};

// Quà một lần cho tài khoản Google mới đăng nhập lần đầu
// boXu, boNgoc: xu và ngọc tặng cho mỗi tộc bài (cả 7 tộc)
export const QUA_MOI = { xu: 100, gem: 15, boXu: 100, boNgoc: 15 };
// tài khoản đã học từ trước ngày này được tặng bù một lần cho đủ quà ở trên
export const HAN_TANG_BU = new Date(2026, 11, 28).getTime();

// ----- Gem: kiếm theo mốc, chỉ để quay thẻ 4-5 sao -----
export const GEM = {
  cau: 40, // cứ đúng đủ 40 câu khác nhau trong một ngày được 'phu' Gem, không giới hạn số lần
  lien: 20, sua: 10, mon: 15, phu: 1, // các nhiệm vụ ngày khác, mỗi cái 'phu' Gem
  chuoi: 3, // mỗi 7 ngày học liền
  chang: 3, // đỗ bài kiểm tra chặng (mỗi bài một lần)
  cap: 15, // đỗ hết các đề cuối một cấp HSK, hoặc một giai đoạn Hàn, Nhật, Pháp
};

// ----- Thưởng mỗi lần ĐỖ một đề kết khóa (làm lại đỗ vẫn được): Gem, và ngọc của tộc theo tiếng của đề -----
// Đúng hết đề thì gấp đôi. Chỉ tính đề nộp từ mốc 'tu'. Bài thi thử và bài luyện thêm không tính.
export const DE_KHOA = { gem: 20, ngoc: 20, tu: new Date(2026, 11, 26).getTime() };
export const laDeKhoa = (r) => r.kind === 'thi' && r.ok && r.at >= DE_KHOA.tu && /^(hsk\/HSK|(topik|jlpt|delf)\/\w+ giai đoạn) \d · đề \d+$/.test(r.deck || '');

// 2 nếu đúng hết đề ('given' dạng 'đúng/tổng'), không thì 1
export const heSoDe = (r) => { const [dung, tong] = String(r.given).split('/').map(Number); return tong && dung === tong ? 2 : 1; };

// ----- Ngọc bộ bài (game đấu thẻ): tính riêng cho từng bộ, từ ngày NGAY_BO -----
export const NGAY_BO = '20261224';
export const NGOC = {
  cau: 20, // cứ đúng 20 câu khác nhau trong ngày +1
  lien: 20, // đúng 20 câu liên tiếp +1
  sua: 10, // làm đúng lại 10 câu sai từ hôm trước +1
  tu: 10, cauNghe: 30, tuThuong: 2, // đúng 10 câu từ vựng (bộ BC/HSKK/TOEIC: 30 câu) +2
  baiCau: 10, bai: 2, // xong một bài mới (từ 10 câu) đúng từ 80% +2
  de: 5, // đỗ bài chặng hoặc đề thi +5
  soNgay: 5, ngayThuong: 15, // cứ 5 ngày có học +15
  dau: 20, // lần đầu học môn của bộ +20
};

// ----- Bộ Lạc Hồng: chỉ kiếm được bằng câu ôn đúng ("Ôn tập" ở sảnh, "Làm lại câu đang sai" trong Sổ) -----
export const LAC_HONG = {
  xu: 3, // mỗi câu: xu Lạc Hồng gấp 3 số Coin gốc của câu đó (bù vì số câu ôn mỗi ngày có hạn)
  cau: 10, // ngọc: cứ đúng 10 câu ôn khác nhau trong ngày +1
  du: 10, thuong: 2, // đủ 10 câu trong ngày thì thêm +2
};

// ----- Đề thi thử: mỗi phần có số câu, số phút, điểm mỗi câu -----
export const THI = {
  dat: 0.6, // đạt khi được từ 60% tổng điểm
  phan: [
    { id: 'chon', ten: 'Trắc nghiệm, đúng/sai', dang: ['mc', 'tf'], cau: 15, phut: 12, diem: 2 },
    { id: 'dien', ten: 'Điền và viết', dang: ['fill'], cau: 10, phut: 12, diem: 3 },
    { id: 'ghep', ten: 'Nối và sắp xếp', dang: ['match', 'order'], cau: 10, phut: 12, diem: 3 },
    { id: 'nghe', ten: 'Nghe', dang: ['nghe'], cau: 10, phut: 8, diem: 2 },
  ],
};

// ----- Sảnh: các bài kiểm tra theo ngày học -----
// khi: ngày trong tháng (dương lịch) có bài; cuoi: ra vào ngày cuối tháng; ngay: ôn mấy ngày lịch trước đó; cau: số câu; xu: hệ số xu.
export const BAI = [
  { id: '2', sao: 2, ten: 'Ôn 3 ngày', ngay: 3, cau: 50, xu: 3, khi: [4, 7, 10, 13, 16, 19, 22, 25, 28, 31] },
  { id: '3', sao: 3, ten: 'Ôn 7 ngày', ngay: 7, cau: 120, xu: 4, khi: [8, 15, 22, 29] },
  { id: '4', sao: 4, ten: 'Ôn 14 ngày', ngay: 14, cau: 150, xu: 5, khi: [15, 29] },
  { id: '5', sao: 5, mau: 'ba', ten: 'Ôn 21 ngày', ngay: 21, cau: 180, xu: 6, khi: [22] },
  { id: '5t', sao: 5, mau: 'thang', ten: 'Ôn cả tháng', ngay: 30, cau: 320, xu: 8, khi: [], cuoi: true },
];
export const TYLE_YEU = 0.7; // phần câu sai và câu đã lưu trong mỗi bài
export const NHO = 3; // đúng liên tiếp mấy ngày khác nhau thì coi là thuộc
export const TU_MOI_NGAY = 3;
// ngày học đầu tiên: chuỗi ngày và lịch bài kiểm tra tính từ đây, ngày học trước đó không đếm
export const NGAY_DAU = '20261224';
// ngày đầu tiên phát từ mới
export const TU_TU = '20261225';
