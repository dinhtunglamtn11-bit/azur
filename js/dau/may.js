// Máy đánh đối thủ: nhận câu hỏi của luat.js, trả đáp án. Chỉ dùng thông tin người chơi thật cũng thấy:
// khi tính trước, bài trên tay đối thủ và thứ tự hai chồng rút đều được xáo ngẫu nhiên trước mỗi lần thử.
//
// phanXa(van)          : chơi theo kinh nghiệm, trả lời ngay
// taoBot(van, cấu hình) : bot theo cấp độ và tính cách; nghi(q) là hàm sinh, tính dần để không đứng hình

// ---- cấp độ: ngau = tỉ lệ đi bừa; thu = số diễn biến được thử cho mỗi câu hỏi; xa = nhìn trước bao nhiêu lượt (mảng: xen kẽ nhiều độ sâu);
//      quen = tỉ lệ đi theo thói quen, không tính; dau = tính cả lúc đầu và cuối vòng;
//      sau = tính luôn mấy lựa chọn đi kèm (mục tiêu, quân ra đòn...); ms = giới hạn thời gian ----
export const CAP_DO = [
  { ma: 'tapsu', ten: 'Tập sự', ngau: .55, thu: 0, xa: 0, sau: 0, ms: 0, moTa: 'Đi theo cảm tính, hay bỏ lỡ nước tốt.' },
  { ma: 'thuong', ten: 'Thường', ngau: 0, thu: 0, xa: 0, sau: 0, ms: 0, moTa: 'Đánh đúng bài bản, không tính trước.' },
  { ma: 'kho', ten: 'Khó', ngau: 0, quen: .5, thu: 30, xa: 2, sau: 0, ms: 400, moTa: 'Một nửa số nước được tính trước đến hết lượt đáp trả của bạn.' },
  { ma: 'caothu', ten: 'Cao thủ', ngau: 0, thu: 60, xa: 2, sau: 0, ms: 900, moTa: 'Nước nào cũng thử trước rồi mới đi.' },
  { ma: 'tongsu', ten: 'Tông sư', ngau: 0, thu: 60, xa: 3, sau: 2, dau: true, ms: 2500, moTa: 'Nhìn xa hơn Cao thủ một lượt, tính cả mục tiêu, giữ xúc xắc và bỏ bài.' },
];
// ---- tính cách: trọng số khi chấm thế cờ ----
export const TINH_CACH = {
  canbang: { ten: 'Cân bằng', danh: 1, thu: 1, san: 1, tay: 1, moTa: 'Không thiên về mặt nào.' },
  tancong: { ten: 'Cuồng công', danh: 1.5, thu: .75, san: .9, tay: .8, moTa: 'Dồn sát thương vào Tướng, ít giữ quân.' },
  phongthu: { ten: 'Phòng thủ', danh: .8, thu: 1.4, san: 1.05, tay: 1, moTa: 'Giữ máu Tướng, chặn nhiều, đánh khi chắc.' },
  kiemsoat: { ten: 'Kiểm soát', danh: .85, thu: 1, san: 1.35, tay: 1.1, moTa: 'Diệt hết quân trên sân rồi mới đánh Tướng.' },
  tichluy: { ten: 'Tích lũy', danh: .85, thu: 1.1, san: 1.1, tay: 1.5, moTa: 'Gom bài và phép, càng về sau càng mạnh.' },
};

const GOI_MOI = ['Trong Dong', 'Boc Trung'];
const GIA_THEM = { 'Nguoi Cam Den': 16, 'An Do': 9, 'An Xanh': 8, 'An Vang': 9, 'Trung Rong': 6, 'Thanh Giong': 3 };
export function phanXa(van) {
  const { st, cong, mau, DL, khoaDV } = van;
  let keHoach = null, daThu = 0, daThien = 0;
  const con = (u) => mau(u) - u.wound;
  // quân đặc biệt của bản mở rộng: người cầm đèn, ấn, trứng, quân đang lớn đáng giá hơn chỉ số in trên lá
  const giaTri = (u) => cong(u) * 2 + con(u) + (u.card ? 2 : 0) + (GIA_THEM[u.k] ?? 0);
  const sao = (k) => DL[k]?.sao ?? 1;

  function tinhDanh(i, chiTuong = false) {
    const p = st.nguoi[i], q = st.nguoi[1 - i];
    const san = p.san.filter((u) => !u.exh && !van.batDong(u)), thu = q.san.filter((u) => !u.exh && !van.batDong(u));
    const conTuong = q.pb.mau - q.pb.wound;
    // đánh Tướng: bỏ những quân sẽ chết vô ích khi bị chặn
    let ds = san.filter((a) => cong(a) > 0 && !thu.some((d) => cong(d) >= con(a) && con(d) > cong(a)));
    const tong = san.reduce((s, a) => s + cong(a), 0);
    const chanDuoc = thu.map(() => 0).length;
    const lotQua = [...san].map(cong).sort((a, b) => b - a).slice(chanDuoc).reduce((s, x) => s + x, 0);
    if (lotQua >= conTuong) ds = san.filter((a) => cong(a) > 0);
    let diemTuong = ds.reduce((s, a) => s + cong(a), 0) * (conTuong <= tong ? 3 : 1.4) - thu.length;
    let tot = ds.length && diemTuong > 0 ? { muc: 'pb', quan: ds.map((u) => u.id), diem: diemTuong } : null;
    if (st.mucTieu?.loai === 'phaan' && van.conAn(q.i)) tot = null; // còn Ấn thì Tướng không mất máu
    if (chiTuong) return tot ?? { muc: 'pb', quan: san.filter((a) => cong(a) > 0).map((u) => u.id), diem: 0 };
    for (const t of q.san) {
      if (t.dk !== i && van.co(t, 'concealed')) continue;
      for (const a of san) {
        if (cong(a) <= 0) continue;
        const haDuoc = cong(a) >= con(t), song = t.exh || cong(t) < con(a) || (haDuoc && van.co(a, 'quickstrike'));
        const diem = haDuoc ? giaTri(t) - (song ? 0 : giaTri(a)) + 1 : song ? cong(a) * 0.6 - 1 : -giaTri(a);
        if (diem > 0 && (!tot || diem > tot.diem)) tot = { muc: t.id, quan: [a.id], diem };
      }
    }
    return tot;
  }

  function diemLuot(o, p, q) { return o.canhBao ? -2 : diemNuoc(o, p, q); }
  function diemNuoc(o, p, q) {
    const u1 = q.san.some((u) => con(u) === 1);
    const [loai, x] = o.v;
    if (loai === 'khoa') return -99;
    if (loai === 'bo') return 1;
    if (loai === 'xong') return 2;
    if (loai === 'thien') return p.rut.length > 12 && p.xx.filter((d) => d.kho === 'san' && d.mat === 'b').length >= 4 && van.st.vong < 3 ? 3 : -1;
    if (loai === 'tancong') { keHoach = daThu < 2 ? tinhDanh(p.i) : null; return keHoach ? 45 + Math.min(40, keHoach.diem * 3) : -1; }
    if (loai === 'tuong') return p.pb.k === 'Coal Roarkwin' ? (p.tay.length > 2 || u1 ? 40 : -1) : p.pb.k === 'Maeoni Viper' ? (p.san.some((u) => !u.exh && cong(u) >= 2) && q.san.length ? 60 : -1) : p.pb.k === 'Aradel Summergaard' ? (q.san.length ? 65 : -1) : p.pb.k === 'Noah Redmoon' ? 40 : p.pb.k === 'Lac Long Quan' ? (p.san.filter((u) => !u.exh && !van.batDong(u)).length >= 2 && van.st.hd?.c ? 90 : -1) : 35;
    if (loai === 'xx') {
      if (x.loai === 'N') return u1 ? 74 : q.san.length ? 12 : -1;
      if (x.loai === 'H') return q.san.some((u) => cong(u) >= 2) ? 22 : -1;
      if (x.loai === 'I') return 14;
      if (x.loai === 'S') return 13;
      if (x.loai === 'T') return p.san.some((u) => u.exh === 1 && cong(u) >= 2) ? 48 : 8;
      if (x.loai === 'D') return p.san.some((u) => !u.exh && !van.batDong(u)) && van.st.hd?.c ? 47 : -1;
      return p.pb.mau - p.pb.wound > 4 ? 10 : -1;
    }
    if (loai === 'kn') {
      if (o.kn === 'bloodshot') return u1 && con(x) > 1 ? 55 : -1;
      if (o.kn === 'painlink') return 70;
      if (o.kn === 'distract') return q.san.some((u) => !u.exh) ? 50 : -1;
      if (o.kn === 'song') return 55;
      if (o.kn === 'ladathan') return 45;
      return q.i !== x.chu ? -1 : 65; // tự tổn: gỡ Hình Nhân của địch đặt sang mình
    }
    const k = o.k;
    if (loai === 'kh') {
      if (GOI_MOI.includes(k)) return 88;
      if (k.startsWith('Summon')) return k === 'Summon Blood Puppet' ? 72 : 88;
      const n = p.san.filter((u) => !u.exh && cong(u) > 0).length;
      return {
        'Strengthen': n ? 46 : -1, 'Chant of Revenge': 66, 'Empower': p.san.length ? 40 : -1, 'Hypnotize': n ? 24 : -1, 'Shifting Mist': 6,
        'Blood Transfer': p.pb.wound && p.san.some((u) => con(u) > 2) ? 34 : -1,
        'Cut the Strings': p.san.some((u) => con(u) > 2) && q.san.some((u) => u.gan.length) ? 30 : -1,
        'Purge': 28, 'Abundance': p.rut.length >= 2 && (q.rut.length < 2 || p.tay.length < 4) ? 32 : -1,
        'Small Sacrifice': u1 && p.san.some((u) => !u.card) ? 52 : -1, 'Resummon': -1,
        'Khanh Da': p.san.some((u) => u.exh === 1 && cong(u) >= 2) ? 60 : 4, 'Hai Dang': 58,
      }[k] ?? 20;
    }
    // đánh lá từ tay
    const mine = p.san.length, dich = q.san.length;
    const bang = {
      'Expand Energy': p.tay.length <= 2 ? 30 : -1, 'One Hundred Blades': dich ? 86 : 42, 'Close Combat': dich && p.san.some((u) => !u.exh && cong(u) >= 2 && con(u) > 1) ? 56 : -1,
      'Call Upon the Realms': 5, 'Refresh': p.san.some((u) => u.exh && cong(u) >= 2) ? 34 : -1, 'Open Memories': 36, 'Molten Gold': dich ? 76 : -1,
      'Transfer': -1, 'Mist Typhoon': u1 || dich >= 3 ? 80 : -1, 'Out of the Mist': mine >= 2 && dich ? 62 : -1, 'Steady Gaze': q.san.some((u) => !u.exh && cong(u) >= 2) ? 54 : -1,
      'Fear': dich && mine >= 2 && q.san.some((u) => giaTri(u) >= 8) ? 38 : -1, 'Hidden Power': 30, 'Seal': q.phep.length ? 26 : -1,
      'Thuy Tinh': q.san.some((u) => !u.exh && cong(u) >= 2) ? 56 : -1, 'Tu Thuc': q.san.some((u) => giaTri(u) >= 8 && !van.batDong(u)) ? 63 : -1, 'Banh Chung': mine >= 2 ? 60 : 38,
      'Sleight of Hand': 68, 'Bound Soul': 44,
      'Root Armor': mine ? 48 : -1, 'Undying Heart': mine ? 46 : -1, 'Massive Growth': p.san.some((u) => !u.exh && cong(u) <= 2) ? 52 : -1,
      'Reflections in the Water': q.san.some((u) => ['Silver Snake', 'Iron Rhino', 'Three-Eyed Owl'].includes(khoaDV(u))) ? 50 : -1, 'Fade Away': q.san.some((u) => giaTri(u) >= 6) ? 66 : -1,
    };
    if (k in bang) return bang[k];
    if (o.phep !== undefined || k.startsWith('Summon') || ['Strengthen', 'Chant of Revenge', 'Empower', 'Hypnotize', 'Shifting Mist', 'Blood Transfer', 'Cut the Strings', 'Purge', 'Abundance', 'Small Sacrifice', 'Resummon', 'Khanh Da', 'Hai Dang', ...GOI_MOI].includes(k)) {
      const n = p.phep.find((s) => s.k === k)?.ban.length ?? 0;
      return n >= 2 ? 12 : k.startsWith('Summon') || GOI_MOI.includes(k) ? 82 - n * 20 : 42 - n * 20;
    }
    return 78 + sao(k); // đồng minh
  }

  const dv = (o) => (o.v && typeof o.v === 'object' && 'gan' in o.v ? o.v : null);
  const max = (ds, f) => ds.reduce((tot, o, i) => { const d = f(o, i); return d > tot[1] ? [i, d] : tot; }, [-1, -Infinity])[0];

  return function tra(q) {
    const toi = q.nguoi, p = st.nguoi[toi], dich = st.nguoi[1 - toi], ds = q.ds;
    const boQua = ds.findIndex((o) => o.v === null);
    if (q.luot) { const i = max(ds, (o) => diemLuot(o, p, dich)); if (ds[i].tancong) daThu++; if (ds[i].xong || ds[i].bo) { daThu = 0; keHoach = null; } return i; }
    if (q.nhieu) {
      if (q.y === 'quandanh') { if (keHoach?.muc !== 'pb') { const k = tinhDanh(toi, true); keHoach = k; } return ds.map((o, i) => [o, i]).filter(([o]) => keHoach?.quan.includes(o.uid)).map(([, i]) => i); }
      if (q.y === 'tunglai') return ds.map((o, i) => [o, i]).filter(([o]) => o.mat === 'b').map(([, i]) => i);
      if (q.y === 'tay') return ds.map((o, i) => [o, i]).filter(([o]) => o.goiY).map(([, i]) => i);
      return [];
    }
    switch (q.y) {
      case 'muctieu': { keHoach ??= tinhDanh(toi); const i = ds.findIndex((o) => (keHoach?.muc === 'pb' ? o.v === 'pb' : o.uid === keHoach?.muc && o.v)); return i >= 0 ? i : boQua; }
      case 'quandanh1': {
        const i = ds.findIndex((o) => o.uid === keHoach?.quan[0]); if (i >= 0) return i;
        const t = van.timDV(q.muc); if (!t) return boQua;
        return max(ds, (o) => { const a = dv(o); if (!a) return 0; const ha = cong(a) >= con(t), song = t.exh || cong(t) < con(a); return ha ? giaTri(t) - (song ? 0 : giaTri(a)) + 1 : song && cong(a) ? .5 : -giaTri(a); });
      }
      case 'matxu': return 0;
      case 'ditruoc': return 0;
      case 'phanung': return ds[0].k === 'Strange Copy' && st.nguoi[0].san.length + st.nguoi[1].san.length < 2 ? ds.length - 1 : 0;
      case 'dau': { const i = ds.findIndex((o) => o.v === 'exh'); return i; }
      case 'so': return 0;
      case 'thien': { const i = ds.findIndex((o) => o.v?.[0] === 'rut'); const xau = p.xx.some((d) => d.kho === 'san' && d.mat === 'b'); if (i >= 0 && xau && p.rut.length > 6 && daThien < 2) { daThien++; return i; } daThien = 0; return boQua; }
      case 'gokiet': return max(ds, (o) => (dv(o) ? giaTri(o.v) + (o.v.exh === 1 ? 10 : 0) : 6));
      case 'chieu': return 0;
      case 'rut': return max(ds, (o) => (o.v <= p.rut.length ? o.v : -o.v));
      case 'rutthem': return max(ds, (o) => (p.rut.length >= 4 ? o.v : -o.v));
      case 'doimat': return max(ds, (o) => (o.v === null ? 0 : o.matCu === 'b' && o.mat === 'p' ? 3 : o.matCu === 'b' ? 2 : -1));
      case 'habac': return max(ds, (o) => (o.nhan.includes('mạnh') ? 2 : 1));
      case 'timbai': return max(ds, (o) => (o.k ? sao(o.k) : -1));
      case 'bobai': return max(ds, (o) => -sao(o.k));
      case 'kietthay': return 0;
      case 'chan': {
        const a = van.timDV(q.don); if (!a) return boQua;
        const nguy = p.pb.mau - p.pb.wound <= cong(a) + 2;
        return max(ds, (o) => {
          const d = dv(o); if (!d) return nguy ? -100 : 0;
          const song = con(d) > cong(a), ha = !d.exh && cong(d) >= con(a);
          if (song && ha) return 100 - giaTri(d);
          if (song) return 60 - giaTri(d);
          if (ha && giaTri(a) >= giaTri(d)) return 40 - giaTri(d);
          return nguy ? 20 - giaTri(d) : -giaTri(d);
        });
      }
      case 'do': {
        const a = van.timDV(q.don), t = van.timDV(q.mucTieu); if (!a || !t) return boQua;
        const chet = cong(a) >= con(t);
        return max(ds, (o) => {
          if (o.v === 'pb') return chet && giaTri(t) >= cong(a) * 2 && p.pb.mau - p.pb.wound > cong(a) + 5 ? 10 : -1;
          if (o.v === null) return 0;
          return chet && con(o.v) > cong(a) ? 20 : chet && giaTri(o.v) < giaTri(t) ? 8 : -1;
        });
      }
      case 'phandon': return 0;
      case 'thutu': return 0;
      case 'chuyen': return boQua >= 0 ? boQua : 0;
      case 'gogan': return max(ds, (o) => (o.v === null ? 0 : o.chuSan !== toi ? 5 : -1));
      case 'hysinh': return max(ds, (o) => (dv(o) ? con(o.v) * 10 - cong(o.v) : -100));
      case 'thehang': return max(ds, (o) => (dv(o) ? con(o.v) * 3 - giaTri(o.v) : -100));
      case 'goilai': return max(ds, (o) => (khoaDV(o.v) === 'False Demon' ? 2 : 1));
      case 'chep': return max(ds, (o) => giaTri(o.v) + (o.chuSan === toi ? -1 : 0));
      case 'loi': {
        const i = max(ds, (o) => {
          if (o.v === null) return -5;
          if (o.pb !== undefined) return o.pb === toi ? 50 : -100;
          if (dv(o)) return o.v.dk === toi ? giaTri(o.v) + (o.v.exh ? 0 : 3) : -100;
          return 1;
        });
        return i;
      }
      default: {
        // gây hại: ưu tiên quân địch mạnh và sắp chết, rồi Tướng địch; tránh đánh quân mình
        return max(ds, (o) => {
          if (o.v === null) return -5;
          if (o.pb !== undefined) return o.pb === toi ? -100 : 30;
          if (dv(o)) return o.v.dk === toi ? -50 - giaTri(o.v) : 20 + giaTri(o.v) + (con(o.v) <= 2 ? 25 - con(o.v) * 5 : 0);
          return o.chuSan === toi ? -10 : 1;
        });
      }
    }
  };
}

// ---- chấm điểm thế cờ cho người i ----
// Trọng số học từ hơn 1.000 ván bot tự đấu (hồi quy trên kết quả thắng thua), quy về đơn vị "1 máu Tướng".
const TS = { nguy: 98, cong: 1.1, congKiet: .12, mauQuan: .8, quan: 1.65, kiet2: .7, hoi: 2.2, nguoiRom: 5.8, phep: 3.6, phep2: 2.1, phepKiet: .4, tay: 2.1, hetBai: 2.6, xx: 1, xxManh: .1, doDon: .5 };
// quân của bản mở rộng cần chấm khác: trứng sắp nở, Gióng đang lớn, người cầm đèn, ấn
const CHAM_THEM = {
  'Trung Rong': () => 6, 'Thanh Giong': (u) => (3 - Math.min(3, u.status)) * 1.1,
  'Nguoi Cam Den': (u, van) => 14 + (van.mau(u) - u.wound) * 4, 'An Do': (u, van) => 10 + (van.mau(u) - u.wound) * 2.5, 'An Xanh': (u, van) => 9 + (van.mau(u) - u.wound) * 2.5, 'An Vang': (u, van) => 10 + (van.mau(u) - u.wound) * 2.5,
};
export function chamDiem(van, i, tc = TINH_CACH.canbang) {
  const { st } = van;
  if (st.xong) return st.thang === 'hoa' ? -60 : st.thang === i ? 1000 - st.vong : -1000 + st.vong;
  const benh = (p) => { const h = p.pb.mau - p.pb.wound; return h - TS.nguy / (h + 1) - (p.pb.guard ? TS.doDon : 0); };
  const quan = (p) => {
    let s = 0;
    for (const u of p.san) {
      if (van.khoaDV(u) === 'Blood Puppet') { s -= TS.nguoiRom; continue; }
      const c = van.cong(u);
      let d = TS.quan + Math.min(van.mau(u) - u.wound, 6) * TS.mauQuan + Math.min(van.hoi(u), 3) * TS.hoi * .5 + c * (u.exh ? TS.congKiet : TS.cong) + (u.exh > 1 ? -TS.kiet2 * (c + 1) : 0) + (u.k === 'Silver Snake' ? 0 : u.status * .4);
      if (u.k in CHAM_THEM) d += CHAM_THEM[u.k](u, van);
      if (u.gan.some((g) => g.k === 'Fade Away')) d *= .15;
      s += d;
    }
    return s;
  };
  const phep = (p) => p.phep.reduce((s, x) => s + TS.phep + (x.ban.length - 1) * TS.phep2 - x.ban.reduce((a, b) => a + Math.min(b.exh, 2) * TS.phepKiet - b.status, 0), 0);
  const tay = (p) => (Math.min(p.tay.length, 4) + Math.max(0, p.tay.length - 4) * .3) * TS.tay - Math.max(0, 6 - p.rut.length) * TS.hetBai;
  const xx = (p) => p.xx.reduce((s, d) => s + (d.kho === 'san' ? TS.xx + (d.mat === 'p' ? TS.xxManh : 0) : 0), 0);
  const a = st.nguoi[i], b = st.nguoi[1 - i];
  // trụ vững, bảo vệ: người chơi lo sống sót, đối thủ dồn sức đánh
  if (st.mucTieu && ['tru', 'baove'].includes(st.mucTieu.loai)) tc = i ? { ...tc, danh: tc.danh * 1.3, thu: tc.thu * .4 } : { ...tc, danh: .25, thu: 1.7, san: 1.1 };
  return tc.thu * benh(a) - tc.danh * benh(b) + tc.san * (quan(a) - quan(b)) + tc.tay * (tay(a) + phep(a) - tay(b) - phep(b)) + xx(a) - xx(b);
}

// ---- các đáp án đáng thử cho một câu hỏi ----
const khacNhau = (ds) => { const thay = new Set(); return ds.filter((x) => { const k = [...x].sort((a, b) => a - b).join(); if (thay.has(k)) return false; thay.add(k); return true; }); };
function dapAn(van, q, goc) {
  const { ds } = q;
  if (q.nhieu) {
    if (q.y === 'tunglai') { // tung lại: chỉ mặt cơ bản / cả mặt lớp / không viên nào / mặt cơ bản và mặt lớp của từng loại
      const loc = (f) => ds.map((o, i) => [o, i]).filter(([o]) => f(o)).map(([, i]) => i), loai = [...new Set(ds.map((o) => o.loaiXX))];
      return khacNhau([goc, loc((o) => o.mat !== 'p'), [], ...loai.map((l) => loc((o) => o.mat === 'b' || (o.mat === 'c' && o.loaiXX === l)))]);
    }
    if (q.y === 'bodau') { // bỏ bớt: không bỏ / từng lá / hai lá
      const ra = [goc, []]; for (let i = 0; i < ds.length; i++) { ra.push([i]); if (ds.length <= 5) for (let j = i + 1; j < ds.length; j++) ra.push([i, j]); } return khacNhau(ra);
    }
    if (q.y !== 'quandanh') return [goc];
    // đánh Tướng: thử mọi nhóm quân khi ít, hoặc các nhóm mạnh nhất khi đông
    const co = ds.map((o, i) => [i, van.cong(o.v)]).filter(([, c]) => c > 0).sort((a, b) => b[1] - a[1]).map(([i]) => i);
    const ra = [goc];
    if (co.length <= 4) for (let m = 1; m < 1 << co.length; m++) ra.push(co.filter((_, j) => m >> j & 1));
    else for (let n = 1; n <= co.length; n++) { ra.push(co.slice(0, n)); if (n > 1) ra.push(co.slice(co.length - n)); }
    return khacNhau(ra);
  }
  const thay = new Set(), ra = [goc];
  thay.add(ds[goc].nhan + (ds[goc].chuSan ?? ''));
  ds.forEach((o, i) => {
    const k = o.nhan + (o.chuSan ?? ''); // hai lá giống hệt nhau chỉ thử một
    if (thay.has(k) || o.trung || o.an) return; thay.add(k); ra.push(i);
  });
  return ra;
}

export function taoBot(van, { cap = 1, tinhCach = 'canbang', hat = 7, thoiGian = true } = {}) {
  const c = CAP_DO[cap], tc = TINH_CACH[tinhCach] ?? TINH_CACH.canbang, nhanh = phanXa(van);
  let r0 = hat, huyDanh = -1;
  const rnd = () => (r0 = (r0 * 48271) % 2147483647) / 2147483647;
  const KHONG_TINH = c.dau ? ['tay', 'matxu', 'ditruoc'] : ['tay', 'matxu', 'ditruoc', 'bodau', 'tunglai'];

  function* nghi(q) {
    const goc = nhanh(q);
    if (c.quen && rnd() < c.quen) return goc;
    if (c.ngau && rnd() < c.ngau) {
      if (q.nhieu) return q.y === 'quandanh' ? q.ds.map((_, i) => i).filter(() => rnd() < .6) : goc;
      // đi bừa nhưng không tự phá: chỉ giữa các nước không có hại rõ
      if (q.luot) { const ds = q.ds.map((o, i) => i).filter((i) => !['bo', 'thien', 'khoa'].includes(q.ds[i].v[0]) && !q.ds[i].canhBao); return ds.length ? ds[Math.floor(rnd() * ds.length)] : goc; }
      if (['phanung', 'chan', 'do', 'phandon'].includes(q.y)) return q.ds.length - 1;
      return goc;
    }
    if (!c.thu || q.ds.length < 2 || KHONG_TINH.includes(q.y) || !van.anh) return goc;
    const toi = q.nguoi;
    let goc1 = dapAn(van, q, goc);
    // đã mở đánh rồi thôi trong lượt này thì đừng mở lại, tránh lặp vô ích
    if (q.luot && huyDanh === van.st.soLuot) goc1 = goc1.filter((i) => !q.ds[i].tancong);
    if (goc1.length < 2 && !c.sau) return goc1[0] ?? goc;
    // mỗi nhánh là một chuỗi đáp án: [nước đi, mục tiêu, quân ra đòn...]
    let nhanh1 = goc1.map((v) => [v]);
    for (let t = 0; t < c.sau && nhanh1.length < 70; t++) {
      const moi = [];
      for (const x of nhanh1) { if (x.length !== t + 1 || x.het) { moi.push(x); continue; } moi.push(...noiDai(x, toi)); yield; }
      nhanh1 = moi;
    }
    // chia lượt thử: vòng đầu thử đều, mỗi vòng sau bỏ nửa kém hơn
    let con = nhanh1.map((x) => ({ x, tong: 0, n: 0 }));
    const tatCa = con, soVong = Math.max(1, Math.ceil(Math.log2(con.length))), batDau = Date.now();
    let het = false;
    for (let v = 0; v < soVong && !het; v++) {
      const lan = Math.max(1, Math.round(c.thu / soVong / con.length));
      for (let m = 0; m < lan && !het; m++) {
        const hatM = 1 + Math.floor(rnd() * 2147483000);
        for (const k of con) { k.tong += thu(k.x, toi, hatM); k.n++; yield; }
        if (thoiGian && Date.now() - batDau > c.ms) het = true;
      }
      con.sort((a, b) => b.tong / b.n - a.tong / a.n);
      if (con.length > 2) con = con.slice(0, Math.ceil(con.length / 2));
    }
    const chon = con[0].x[0], o = q.nhieu ? null : q.ds[chon];
    if (((q.y === 'muctieu' || q.y === 'quandanh1') && o.v === null) || (q.y === 'quandanh' && !chon.length)) huyDanh = van.st.soLuot;
    nghi.diem = tatCa.map((k) => ({ v: k.x[0], chuoi: k.x, d: k.tong / k.n, n: k.n })).sort((a, b) => b.n - a.n || b.d - a.d);
    return chon;
  }
  // đáp án của câu hỏi sau ghi bằng nhãn, vì số thứ tự có thể đổi khi bài ẩn được xáo lại
  const nhanCua = (o) => `${o.nhan}|${o.uid ?? ''}|${o.chuSan ?? ''}`;
  function traTheo(q, x) {
    if (Array.isArray(x)) return q.nhieu ? q.ds.map((o, i) => (x.includes(o.uid) ? i : -1)).filter((i) => i >= 0) : -1;
    return q.nhieu ? -1 : q.ds.findIndex((o) => nhanCua(o) === x);
  }
  function di(x, toi, hatM) {
    const b = van.nhanBan(); const w = b.van; w.xaoAn(toi, hatM);
    let r = w.chay.next(x[0]);
    for (let k = 1; k < x.length && !r.done; k++) {
      if (r.value.nguoi !== toi || r.value.luot) break;
      const tl = traTheo(r.value, x[k]); if (tl === -1) break;
      r = w.chay.next(tl);
    }
    return { w, r };
  }
  function noiDai(x, toi) {
    const { w, r } = di(x, toi, 12345), q = r.value;
    if (r.done || q.luot || q.nguoi !== toi || KHONG_TINH.includes(q.y) || ['timbai', 'thien'].includes(q.y)) { x.het = true; return [x]; }
    const ds = dapAn(w, q, phanXa(w)(q)).slice(0, 16);
    return ds.map((v) => [...x, q.nhieu ? v.map((i) => q.ds[i].uid) : nhanCua(q.ds[v])]);
  }
  // thử một chuỗi: phần còn lại chơi bằng phản xạ cho cả hai bên, rồi chấm điểm thế cờ
  function thu(x, toi, hatM) {
    let { w, r } = di(x, toi, hatM);
    const may = phanXa(w), het = van.st.soLuot + (Array.isArray(c.xa) ? c.xa[hatM % c.xa.length] : c.xa);
    for (let k = 0; !r.done && k < 400; k++) {
      if (w.st.soLuot >= het && r.value.luot) break;
      r = w.chay.next(may(r.value));
    }
    return chamDiem(w, toi, tc);
  }
  const bot = (q) => { const g = nghi(q); let r = g.next(); while (!r.done) r = g.next(); return r.value; };
  bot.nghi = nghi;
  return bot;
}
