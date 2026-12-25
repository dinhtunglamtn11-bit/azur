// Chỗ lưu của sàn đấu cần mang theo giữa các máy: sao chiến dịch và các bộ bài tự xây.
// Không nạp mô-đun nào khác để đồng bộ và sao lưu dùng được ngay khi mở app.
export const KHOA_BO = 'san.bodau'; // mảng 3 chỗ, mỗi chỗ một bộ hoặc null
const KHOA_LUC = 'san.bodau.luc'; // lúc sửa lần cuối của từng chỗ
const KHOA_SAO = 'san.tiendo'; // { 'chương-màn': bit các sao đã đạt }
export const SO_BO = 3;

const doc = (k) => { try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } };
const ghi = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* máy không cho lưu */ } };

export const docSao = () => doc(KHOA_SAO) || {};

// các bộ đang có: [{ i, d, at }]; bộ lưu từ trước khi có đồng bộ chưa ghi giờ thì coi như rất cũ
export function docBoLuu() {
  const ds = doc(KHOA_BO), luc = doc(KHOA_LUC);
  return Array.from({ length: SO_BO }, (_, i) => ({ i, d: ds?.[i], at: luc?.[i] || 1 })).filter((x) => x.d);
}

export function ghiBo(i, d, at = Date.now()) {
  const ds = doc(KHOA_BO) || [], luc = doc(KHOA_LUC) || [];
  for (let k = 0; k < SO_BO; k++) { ds[k] ??= null; luc[k] ??= null; }
  ds[i] = d; luc[i] = at;
  ghi(KHOA_BO, ds); ghi(KHOA_LUC, luc);
}

// sao chỉ cộng thêm, không bao giờ mất
export function ghiSao(them) {
  if (!Object.keys(them).length) return;
  const sao = docSao();
  for (const [k, m] of Object.entries(them)) sao[k] = (sao[k] || 0) | m;
  ghi(KHOA_SAO, sao);
}

// nạp file sao lưu: thay bằng đúng những gì trong file
export function thaySan({ sao, bodau }) {
  if (sao) ghi(KHOA_SAO, sao);
  if (bodau) for (let i = 0; i < SO_BO; i++) { const x = bodau.find((b) => b.i === i); ghiBo(i, x?.d ?? null, x?.at ?? Date.now()); }
}
