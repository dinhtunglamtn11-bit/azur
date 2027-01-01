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
  sach: {}, moSach: {}, daQua: [], hienQua: {}, // daQua: số ải đã thắng theo thứ tự đi
  bo: { hon: ['but', 'no'], vk: { but: 'but', no: 'noGo' }, phu: 'quatMo', ao: 'aoToi', bua: 'buaNgai', hiem: { phu: 0, ao: 0, bua: 0 }, thuTu: ['soul', 'phu', 'ao', 'bua'] },
  boLuu: [], dangChoi: null, tram: null, huongDan: false, dauAn: {},
  cai: { hieuUng: true, rung: true, hoatCanh: true, coSo: 1, nhac: 0.5, tieng: 0.8 },
  rungNgay: '', trangPhuc: 0,
  luot: null, rl: 1, // lượt đang đi: {nhanh, qua: [ải đã thắng trong lượt]}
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
};
const ghi = () => { try { localStorage.setItem(KHOA, JSON.stringify(D)); } catch { /* máy chặn lưu */ } };

const Save = IK.Save = {
  get d() { return D; },
  doc, ghi,
  xoa() { D = moi(); for (const h of Object.values(IK.HE)) Save.coVk(h.coBan); ghi(); },
  coBan: (id) => Object.values(IK.HE).some((h) => h.coBan === id),
  soAi: () => D.daQua.length,
  // ---------- lượt chơi: đi một nhánh từ đầu, chết là hết lượt ----------
  nhanhCua(so) {
    if (so <= 2) return { k: 'K', ten: 'Khởi Đầu', ai: [1, 2] };
    for (const [k, n] of Object.entries(IK.NHANH)) if (n.ai.includes(so)) return { k, ten: n.ten, ai: n.ai };
    return { k: 'F', ten: 'Nghiên Mực Vỡ', ai: [so] };
  },
  luotTiep() { // ải kế tiếp của lượt đang đi
    const l = D.luot; if (!l) return null;
    const nh = Save.nhanhCua(l.dau);
    return nh.ai[l.qua.length] ?? null;
  },
  chonDuoc: (so) => (D.luot ? so === Save.luotTiep() : Save.moAi(so) && Save.nhanhCua(so).ai[0] === so),
  // độ khó tính theo ải thứ mấy trong lượt
  soAiDangDi(so) {
    const nh = Save.nhanhCua(so), l = D.luot;
    if (l && l.nhanh === nh.k) { const i = l.qua.indexOf(so); return i >= 0 ? i + 1 : l.qua.length + 1; }
    return nh.ai.indexOf(so) + 1;
  },
  tranCap: () => Math.min(30, 4 * (D.luot?.qua.length || 0) + 4),
  // hết lượt: vũ khí về cấp 1, mất sách; chết hoặc bỏ lượt thì mất thêm nguyên liệu, đá và bình máu
  ketLuot(chet) {
    D.luot = null; D.dangChoi = null; D.tram = null; D.sach = {};
    for (const v of Object.values(D.vk)) Object.assign(v, { cap: 1, xp: 0, sao: 1, truot: 0, da: [] });
    if (chet) { D.mat = moi().mat; D.da = moi().da; D.binh = 0; }
    ghi();
  },
  moAi(so) { // ải đã mở chưa
    if (so === 1) return true;
    if (so === 2) return D.daQua.includes(1);
    if (so === 15) return [5, 8, 11, 14].every((s) => D.daQua.includes(s));
    if ([3, 6, 9, 12, 16].includes(so)) return D.daQua.includes(2);
    return D.daQua.includes(so - 1);
  },
  honMo(id) {
    const h = IK.hon(id);
    if (h.moAi === 0) return true;
    const qua = Save.daTungQua(); // linh thể mở rồi thì giữ ở mọi mức
    if (h.moAi === 15) return [5, 8, 11, 14].every((s) => qua.includes(s)); // xong 4 nhánh
    return qua.includes(h.moAi);
  },
  daTungQua: () => [...new Set([...D.daQua, ...D.theoMuc.flat()])],
  honCua(id) { return (D.linhThe[id] ||= { cap: 1, c1: 0, c2: 0 }); },

  // ---------- vũ khí ----------
  coVk(id) {
    if (!D.vk[id]) D.vk[id] = { cap: D.luot?.qua.length ? Math.floor(Save.tranCap() / 2) : 1, xp: 0, sao: 1, truot: 0, da: [], ben: 100 };
    return D.vk[id];
  },
  vkDungDuoc: (id) => !!D.vk[id] && (Save.coBan(id) || D.vk[id].ben >= 10),
  themXp(id, xp) { // trả về true nếu lên cấp
    const v = D.vk[id];
    if (!v || v.cap >= Save.tranCap()) return false;
    v.xp += xp;
    let len = false;
    while (v.cap < Save.tranCap() && v.xp >= 8 + 4 * v.cap) { v.xp -= 8 + 4 * v.cap; v.cap++; len = true; }
    if (v.cap >= Save.tranCap()) v.xp = 0;
    return len;
  },
  giaNang: (id) => 20 + 5 * D.vk[id].cap,
  nangVk(id) {
    const v = D.vk[id];
    if (v.cap >= Save.tranCap() || !Save.tra(Save.giaNang(id))) return false;
    v.cap++; v.xp = 0; ghi(); return true;
  },
  dapSao(id) { // trả về {ra, len} hoặc null nếu không đập được
    const v = D.vk[id];
    if (v.sao >= 5 || !Save.tra(IK.GIA.dap)) return null;
    let r = Math.random() * 100, ra = 1;
    for (let i = 0; i < 5; i++) { r -= IK.SAO_TI[i]; if (r <= 0) { ra = i + 1; break; } }
    let len = false;
    if (ra > v.sao) { v.sao = ra; v.truot = 0; len = true; } else if (++v.truot >= 9) { v.sao++; v.truot = 0; len = true; ra = v.sao; }
    ghi();
    return { ra, len };
  },
  oKham: (id) => (D.vk[id].sao >= 3 ? 2 : 1),
  heSoVk(id) { const v = D.vk[id]; return (1 + 0.05 * (v.cap - 1)) * IK.SAO_HE[v.sao - 1]; },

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
    return (hiem === 0 && Save.laDoCoBan(id)) || Save.doCua(id).ben[hiem] >= [10, 15, 20][hiem];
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
  // trừ năng lượng và độ bền một lần khi vào ải. Trả về {duoc, mienPhi}
  vaoAi(so) {
    const b = Save.chuanBo(), mienPhi = D.daQua.includes(so) && Save.boCoBan();
    Save.nangLuong();
    if (!mienPhi) {
      if (D.nl < 1) return { duoc: false };
      if (D.nl >= 5) D.nlLuc = Date.now();
      D.nl--;
    }
    const daTru = new Set();
    for (const h of b.hon) { const id = b.vk[h]; if (!Save.coBan(id) && !daTru.has(id)) { daTru.add(id); D.vk[id].ben = Math.max(0, D.vk[id].ben - 10); } }
    for (const n of ['phu', 'ao', 'bua']) if (!(b.hiem[n] === 0 && Save.laDoCoBan(b[n]))) { const d = Save.doCua(b[n]); d.ben[b.hiem[n]] = Math.max(0, d.ben[b.hiem[n]] - [10, 15, 20][b.hiem[n]]); }
    ghi();
    return { duoc: true, mienPhi };
  },
};
Save.doc();
})();
