// Cảnh tiến độ trong thư mục canh-moi/: màn nào dùng cảnh nào. Chỉ nạp cảnh khi mở màn đó.
// Màn không có ở đây giữ hình cũ (cây HSK, bến cảng BC, hải đăng IELTS từ vựng và ngữ pháp).
const CANH_CUA = {
  'topik/Giai đoạn 0': '25-canh-dieu',
  'topik/Giai đoạn 1': '11-cho-dem',
  'topik/Giai đoạn 2': '06-dai-thien-van',
  'topik/Giai đoạn 3': '05-hang-pha-le',
  'jlpt/Giai đoạn 0': '27-ao-ca-chep',
  'jlpt/Giai đoạn 1': '28-xuong-robot',
  'jlpt/Giai đoạn 2': '22-cap-treo',
  'jlpt/Giai đoạn 3': '07-lang-tuyet',
  'delf/Giai đoạn 0': '13-ca-phe-meo',
  'delf/Giai đoạn 1': '10-vong-quay',
  'delf/Giai đoạn 2': '02-khinh-khi-cau',
  'delf/Giai đoạn 3': '03-coi-xay-gio',
  'toeic/Nghe': '24-dan-nhac',
  'toeic/Đọc': '12-thu-vien',
  'toeic/Từ vựng': '29-to-ong',
  'toeic/Ngữ pháp': '20-kim-tu-thap',
  'tienganh/Writing': '16-cau-treo',
  'tienganh/Speaking': '21-cho-noi',
  'tienganh/Listening': '01-ran-san-ho',
  'tienganh/Reading': '08-dao-bay',
};

import { buoiTheoGio } from './buoi.js';

export const coCanhMoi = (khoa) => khoa in CANH_CUA;
export const canhMoi = async (khoa) => (await import(`../canh-moi/${CANH_CUA[khoa]}.js`)).scene;

// Kiểu cảnh theo giờ máy (cùng khung giờ với buoiTheoGio trong buoi.js): 6h–17h ban ngày, 17h–19h chiều, còn lại là đêm.
// Cảnh không có kiểu của giờ đó (đài thiên văn lúc nào cũng đêm) thì lấy kiểu đầu.
export const kieuTheoGio = (scene, gio = new Date().getHours()) => Math.max(0, scene.gio.indexOf(buoiTheoGio(gio)));
