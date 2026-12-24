// Tên app chỉ đặt ở đây (và manifest.webmanifest cho màn hình chính).
export const APP_NAME = 'OCASO';

// ----- Xu: mọi con số chỉnh ở đây -----
export const XU = {
  xacSuat: 0.3, // khả năng được xu mỗi câu đúng
  it: 1, nhieu: 3, // số xu mỗi lần
  heSoKho: 2, // câu khó: điền, viết, nối, sắp xếp
  heSoThi: 3, // câu trong đề thi thử
};

// ----- Gem: kiếm theo mốc, chỉ để quay thẻ 4-5 sao -----
export const GEM = {
  cau: 40, // cứ đúng đủ 40 câu khác nhau trong một ngày được 'phu' Gem, không giới hạn số lần
  lien: 10, sua: 10, mon: 15, phu: 1, // các nhiệm vụ ngày khác, mỗi cái 'phu' Gem
  chuoi: 3, // mỗi 7 ngày học liền
  chang: 3, // đỗ bài kiểm tra chặng (mỗi bài một lần)
  cap: 15, // đỗ hết các đề cuối một cấp HSK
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
