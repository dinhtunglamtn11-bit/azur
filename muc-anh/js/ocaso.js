// Nối với OCASO. Game nằm cùng một trang web nên đọc được dữ liệu học lưu trong máy (chỉ đọc).
// Chốt 30/12: 1 Coin học được = 1 xu, hai ví riêng. Đúng 40 câu trong ngày thì mở được rương ngày, thêm 50 xu.
(() => {
'use strict';
const IK = window.IK, Sv = IK.Save, UI = IK.UI;
const CAN = 40; // cùng mốc với nhiệm vụ "cứ đúng 40 câu" của OCASO

// đọc cả một kho của OCASO; chưa có thì trả null và tuyệt đối không tạo kho mới (tạo thiếu bảng là hỏng app học)
const doc = (ten, bang) => new Promise((xong) => {
  let req;
  try { req = indexedDB.open(ten); } catch { xong(null); return; }
  req.onupgradeneeded = () => req.transaction.abort();
  req.onerror = () => xong(null);
  req.onsuccess = () => {
    const db = req.result;
    const het = (kq) => { db.close(); xong(kq); };
    try {
      if (!db.objectStoreNames.contains(bang)) { het(null); return; }
      const r = db.transaction(bang, 'readonly').objectStore(bang).getAll();
      r.onsuccess = () => het(r.result);
      r.onerror = () => het(null);
    } catch { het(null); }
  };
});

// so: sổ Coin, luot: các câu đã trả lời. Chỉ tính Coin kiếm từ việc làm bài ('thuong'), không tính hoàn hay tiêu.
const tinh = (so, luot, now = Date.now()) => {
  const coin = so.reduce((n, r) => n + (r.type === 'thuong' && r.xu > 0 ? r.xu : 0), 0);
  const dau = new Date(now); dau.setHours(0, 0, 0, 0);
  const cuoi = new Date(dau); cuoi.setDate(cuoi.getDate() + 1);
  const dung = new Set();
  for (const r of luot) if (r.ok && !r.self && r.at >= dau && r.at < cuoi && !['viet', 'thi', 'kiemtra'].includes(r.kind)) dung.add(r.qid);
  return { coin, dung: dung.size * (dau.getDate() === 15 ? 2 : 1) }; // ngày 15 mỗi câu tính hai, như OCASO
};

const O = IK.OCASO = { can: CAN, dung: 0, co: false, doc, tinh, dat: () => O.dung >= CAN };

O.dongBo = async () => {
  const [so, luot] = await Promise.all([doc('azur-xu', 'xu'), doc('azur', 'luot')]);
  if (!so && !luot) return; // máy này chưa học bằng OCASO
  const r = tinh(so || [], luot || []);
  O.co = true; O.dung = r.dung;
  const d = Sv.d, them = r.coin - (d.hocXu || 0); // hocXu: số Coin đã đổi sang xu, để không cộng hai lần
  if (so && them > 0) { d.hocXu = r.coin; Sv.themXu(them); UI.thongBao(`+${them} xu từ việc học`); }
  if (UI.man === 'nha' && UI.dangMo) UI.veLai();
};

addEventListener('load', () => O.dongBo());
addEventListener('pageshow', (e) => { if (e.persisted) O.dongBo(); }); // bấm quay lại từ OCASO
document.addEventListener('visibilitychange', () => { if (!document.hidden) O.dongBo(); });
})();
