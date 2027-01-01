// Lưu tiến trình vào localStorage và mọi phép tính về ví, đồ, vũ khí.
(() => {
'use strict';
const IK = window.IK;
const KHOA = 'inksoul.v1';
const moi = () => ({
  v: 1, xu: 0, hon: 0, mat: { giayDo: 0, dongDo: 0, mucTau: 0 }, da: { H: 0, T: 0, L: 0, D: 0, huyet: 0, pha: 0 },
  nl: 5, nlLuc: Date.now(), binh: 0,
  linhThe: { but: { cap: 1, c1: 0, c2: 0 }, no: { cap: 1, c1: 0, c2: 0 } },
  vk: {}, do: {}, // vk[id] = {cap, xp, sao, truot, da:[], ben}; do[id] = {q:[n,n,n], ben:[..]}
  cong: {}, // cổng đã mua bằng xu: cong[id] = true
  sach: {}, moSach: {}, daQua: [], hienQua: {}, // daQua: số ải đã thắng theo thứ tự đi
  bo: { hon: ['but', 'no'], vk: { but: 'but', no: 'noGo' }, phu: 'quatMo', ao: 'aoToi', bua: 'buaNgai', hiem: { phu: 0, ao: 0, bua: 0 }, thuTu: ['soul', 'phu', 'ao', 'bua'] },
  boLuu: [], dangChoi: null, tram: null, huongDan: false, dauAn: {},
  cai: { hieuUng: true, rung: true, hoatCanh: true, coSo: 1, nhac: 0.5, tieng: 0.8 },
  rungNgay: '', trangPhuc: 0, hocXu: 0,
  luot: null, rl: 1, moDau: 0, // lượt đang đi: {qua: [ải đã thắng], cua: [ải sau mỗi cửa]}; moDau: ải mở đầu lượt tới
  muc: 0, theoMuc: [[], [], []], // mức độ đang chơi; daQua là của mức này, theoMuc cất của các mức khác
});
let D = moi();
const doc = () => {
  let cuKieu = false;
  try {
    const s = JSON.parse(localStorage.getItem(KHOA));
    cuKieu = !!s && s.v === 1 && !s.rl;
    if (s && s.v === 1) { D = { ...moi(), ...s }; D.cai = { ...moi().cai, ...s.cai }; D.bo = { ...moi().bo, ...s.bo }; D.mat = { ...moi().mat, ...s.mat }; D.da = { ...moi().da, ...s.da }; }
  } catch { /* dữ liệu hỏng thì chơi mới */ }
  for (const h of Object.values(IK.HE)) Save.coVk(h.coBan);
  if (cuKieu) { Save.ketLuot(false); D.rl = 1; ghi(); } // bản lưu trước khi đổi sang kiểu từng lượt
  if (D.luot && !D.luot.cua) { D.luot.cua = D.dangChoi ? [D.dangChoi.so] : Save.rutCua(D.luot.qua.length); ghi(); } // lượt đang dở từ kiểu chọn nhánh cũ
};
const ghi = () => { try { localStorage.setItem(KHOA, JSON.stringify(D)); } catch { /* máy chặn lưu */ } };

const Save = IK.Save = {
  get d() { return D; },
  doc, ghi,
  xoa() { D = moi(); for (const h of Object.values(IK.HE)) Save.coVk(h.coBan); ghi(); },
  coBan: (id) => Object.values(IK.HE).some((h) => h.coBan === id),
  soAi: () => D.daQua.length,
  // ---------- lượt chơi: 5 chặng, mỗi chặng một ải có trùm, qua cửa nào đi ải đó; chết là hết lượt ----------
  tenCua(so) {
    if (so <= 2) return { ten: 'Khởi Đầu', thuong: '' };
    if (IK.CUOI.includes(so)) return { ten: 'Trùm cuối', thuong: '' };
    return Object.values(IK.NHANH).find((n) => n.ai.includes(so)) || { ten: '', thuong: '' };
  },
  tangCua: (so) => IK.TANG.findIndex((t) => t.flat().includes(so)),
  // rút hai cửa cho chặng thứ i: mỗi cửa một nhóm riêng nếu chặng có hai nhóm
  rutCua(i) {
    const t = IK.TANG[i];
    if (!t || i === 0) return i === 0 ? [Save.moDau()] : [];
    if (t.length === 2) return t.map((nhom) => nhom[Math.random() * nhom.length | 0]);
    const ds = [...t[0]], ra = [];
    while (ra.length < 2) ra.push(ds.splice(Math.random() * ds.length | 0, 1)[0]);
    return ra.sort((a, b) => a - b);
  },
  moDau() { // người mới luôn vào ải 1; đã rút thì giữ nguyên tới hết lượt
    if (!Save.daTungQua().length) return 1;
    if (!D.moDau) { D.moDau = Math.random() < 0.5 ? 1 : 2; ghi(); }
    return D.moDau;
  },
  cua: () => (D.luot ? D.luot.cua : [Save.moDau()]),
  chonDuoc: (so) => Save.cua().includes(so),
  // độ khó tính theo chặng đang đi
  soAiDangDi(so) {
    const l = D.luot;
    if (!l) return Math.max(0, Save.tangCua(so)) + 1;
    const i = l.qua.indexOf(so);
    return i >= 0 ? i + 1 : l.qua.length + 1;
  },
  tranCap: () => Math.min(30, 4 * (D.luot?.qua.length || 0) + 4),
  // hết lượt: vũ khí về cấp 1, mất sách; chết hoặc bỏ lượt thì mất thêm nguyên liệu, đá và bình máu
  ketLuot(chet) {
    D.luot = null; D.moDau = 0; D.dangChoi = null; D.tram = null; D.sach = {};
    for (const v of Object.values(D.vk)) Object.assign(v, { cap: 1, xp: 0, sao: 1, truot: 0, da: [] });
    if (chet) { D.mat = moi().mat; D.da = moi().da; D.binh = 0; }
    ghi();
  },
  honMo(id) {
    const h = IK.hon(id);
    if (h.moAi === 0) return true;
    const qua = Save.daTungQua(); // linh thể mở rồi thì giữ ở mọi mức
    if (h.moAi === 15) return [5, 8, 11, 14].every((s) => qua.includes(s)); // xong 4 nhánh
    return qua.includes(h.moAi);
  },
  daTungQua: () => [...new Set([...D.daQua, ...D.theoMuc.flat()])],
  // cổng đang chặn ải này (null là vào được): chưa mua, và cũng chưa từng qua ải đó
  congKhoa(so) {
    const c = IK.congCua(so);
    if (!c || D.cong[c.id] || Save.daTungQua().includes(so)) return null;
    // lượt đã bước qua cửa này từ trước thì cho đi tiếp, không kẹt giữa đường
    if (D.luot?.cua?.length === 1 && D.luot.cua[0] === so) return null;
    return c;
  },
  muaCong(id) {
    const c = IK.CONG.find((x) => x.id === id);
    if (!c || D.cong[id] || !Save.tra(c.gia)) return false;
    D.cong[id] = true; ghi(); return true;
  },
  honCua(id) { return (D.linhThe[id] ||= { cap: 1, c1: 0, c2: 0 }); },

  // ---------- vũ khí ----------
  coVk(id) {
    if (!D.vk[id]) D.vk[id] = { cap: D.luot?.qua.length ? Math.floor(Save.tranCap() / 2) : 1, xp: 0, sao: 1, truot: 0, da: [], ben: 100 };
    return D.vk[id];
  },
  vkDungDuoc: (id) => !!D.vk[id], // đồ không có độ bền
  themXp(id, xp) { // trả về true nếu lên cấp
    const v = D.vk[id];
    if (!v || v.cap >= Save.tranCap()) return false;
    v.xp += xp;
    let len = false;
    while (v.cap < Save.tranCap() && v.xp >= 8 + 4 * v.cap) { v.xp -= 8 + 4 * v.cap; v.cap++; len = true; }
    if (v.cap >= Save.tranCap()) v.xp = 0;
    return len;
  },
  giaNang: (id) => 10 + 3 * D.vk[id].cap, // trả bằng nguyền hồn
  nangVk(id) {
    const v = D.vk[id];
    if (v.cap >= Save.tranCap() || !Save.traHon(Save.giaNang(id))) return false;
    v.cap++; v.xp = 0; ghi(); return true;
  },
  dapSao(id) { // trả về {ra, len} hoặc null nếu không đập được
    const v = D.vk[id];
    if (v.sao >= 5 || !Save.traHon(IK.GIA.dap)) return null;
    let r = Math.random() * 100, ra = 1;
    for (let i = 0; i < 5; i++) { r -= IK.SAO_TI[i]; if (r <= 0) { ra = i + 1; break; } }
    let len = false;
    if (ra > v.sao) { v.sao = ra; v.truot = 0; len = true; } else if (++v.truot >= 9) { v.sao++; v.truot = 0; len = true; ra = v.sao; }
    ghi();
    return { ra, len };
  },
  oKham: (id) => (D.vk[id].sao >= 3 ? 2 : 1),
  heSoVk(id) { const v = D.vk[id] || { cap: 1, sao: 1 }; return (1 + 0.05 * (v.cap - 1)) * IK.SAO_HE[v.sao - 1] * (IK.heSoBac?.(id) ?? 1); },

  // ---------- tiền ----------
  tra(n) { if (!(n >= 0) || D.xu < n) return false; D.xu -= n; ghi(); return true; },
  traHon(n) { if (!(n >= 0) || D.hon < n) return false; D.hon -= n; ghi(); return true; },
  themXu(n) { D.xu += Math.max(0, Math.round(n)); ghi(); },
  nangLuong() { // cập nhật hồi theo giờ: 4 giờ một điểm
    const moc = 4 * 3600e3;
    if (D.nl >= 5) { D.nlLuc = Date.now(); return D.nl; }
    const them = Math.floor((Date.now() - D.nlLuc) / moc);
    if (them > 0) { D.nl = Math.min(5, D.nl + them); D.nlLuc = D.nl >= 5 ? Date.now() : D.nlLuc + them * moc; ghi(); }
    return D.nl;
  },

  // ---------- đồ ----------
  doCua(id) { return (D.do[id] ||= { q: [0, 0, 0], ben: [100, 100, 100] }); },
  laDoCoBan: (id) => Object.values(IK.CO_BAN_DO).includes(id),
  coDo(id, hiem = 0) { return (hiem === 0 && Save.laDoCoBan(id)) || Save.doCua(id).q[hiem] > 0; },
  hiemCao(id) { const d = Save.doCua(id); return d.q[2] ? 2 : d.q[1] ? 1 : 0; },
  themDo(id, hiem = 0) { const d = Save.doCua(id); if (!d.q[hiem]) d.ben[hiem] = 100; d.q[hiem]++; ghi(); },
  doDungDuoc(id, hiem) {
    if (!Save.coDo(id, hiem)) return false;
    return true;
  },
  // ghép: hai món cùng loại + 3 nguyên liệu -> độ hiếm cao hơn
  congThuc(id, hiem) {
    const nl = IK.item(id).nhom === 'phu' ? 'dongDo' : 'giayDo';
    return { nl, so: 3, mucTau: hiem === 1 ? 1 : 0 };
  },
  ghep(id, hiem) {
    if (hiem > 1) return false;
    const d = Save.doCua(id), c = Save.congThuc(id, hiem);
    if (d.q[hiem] < 2 || D.mat[c.nl] < c.so || D.mat.mucTau < c.mucTau) return false;
    d.q[hiem] -= 2; D.mat[c.nl] -= c.so; D.mat.mucTau -= c.mucTau; Save.themDo(id, hiem + 1); return true;
  },

  // ---------- kiểm tra bộ đồ trước khi vào ải ----------
  chuanBo() { // sửa bộ đang chọn cho hợp lệ (đồ hỏng hay mất thì về bộ cơ bản)
    const b = D.bo;
    b.hon = b.hon.filter((h) => Save.honMo(h));
    for (const h of ['but', 'no']) if (b.hon.length < 2 && !b.hon.includes(h)) b.hon.push(h);
    for (const id of b.hon) {
      const he = IK.hon(id).he, v = b.vk[id];
      if (!v || IK.vk(v).he !== he || !Save.vkDungDuoc(v)) b.vk[id] = IK.HE[he].coBan;
      Save.coVk(b.vk[id]);
    }
    for (const n of ['phu', 'ao', 'bua']) {
      if (!b[n] || !Save.doDungDuoc(b[n], b.hiem[n])) { b[n] = IK.CO_BAN_DO[n]; b.hiem[n] = 0; }
    }
    return b;
  },
  boCoBan() {
    const b = D.bo;
    return b.hon.every((h) => Save.coBan(b.vk[h])) && ['phu', 'ao', 'bua'].every((n) => b.hiem[n] === 0 && Save.laDoCoBan(b[n]));
  },
  // năng lượng trừ một lần mỗi lượt. Hết năng lượng thì bộ cơ bản vẫn đi được (nửa hồn).
  vaoAi(so, trongLuot) {
    const b = Save.chuanBo();
    Save.nangLuong();
    const mienPhi = !trongLuot && D.nl < 1 && Save.boCoBan();
    if (!trongLuot && !mienPhi) {
      if (D.nl < 1) return { duoc: false };
      if (D.nl >= 5) D.nlLuc = Date.now();
      D.nl--;
    }
    ghi();
    return { duoc: true, mienPhi };
  },
};
Save.doc();
})();
