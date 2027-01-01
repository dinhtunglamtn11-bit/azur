// Kiểm thử mục G. Chạy trong bảng điều khiển của trang: (await import('./kiem-thu.js')).chay()
// Lưu ý: xóa và ghi lại tiến trình đang lưu, rồi trả lại như cũ khi xong.
export function chay() {
  const T = window.thu, IK = window.IK, Sv = IK.Save, G = T.G;
  const KHOA = 'inksoul.v1', cu = localStorage.getItem(KHOA);
  const D = () => Sv.d;
  const ket = [];
  const kt = (so, ten, fn) => { try { const r = fn(); ket.push(`${so}. ${r === true ? 'ĐẠT ' : 'HỎNG'} ${ten}${r === true ? '' : ' -> ' + r}`); } catch (e) { ket.push(`${so}. HỎNG ${ten} -> ${e.stack.split('\n').slice(0, 2).join(' ')}`); } };
  const moi = () => { T.Game.canh = 'nha'; Sv.xoa(); D().huongDan = true; };
  const boQuaBang = () => { if (IK.UI.dangMo) { const b = document.querySelector('#bang button.the'); if (b) b.click(); else IK.UI.dong(); } };
  const buoc = (n) => { for (let i = 0; i < n; i++) { if (IK.UI.dangMo && T.Game.canh === 'tran') boQuaBang(); T.buoc(1); } };
  const thangAi = (so) => { const r = T.vaoAi(so, 5); if (!r.duoc) return false; const b = G.boss; G.P.x = G.M.trum.x0 + 160; G.P.hp = G.P.toiDa = 1e6; buoc(30); b.st = 'nghi'; b.hien = 0.001; b.batTu = false; b.hp = 1; b.giap = 0; G.P.hp = 1e6; for (let i = 0; i < 40 && b.hp > 0; i++) { IK.danh(b, { sat: 9999, src: 'moi', dir: b.dir, xuyen: true }); buoc(20); } buoc(500); return T.Game.canh === 'ket'; };

  kt(1, 'hồn nào cũng có vũ khí dùng được dù đồ hỏng hết', () => {
    moi(); T.moHet(); for (const v of IK.VK) D().vk[v.id].ben = 0;
    for (const h of IK.HON) { D().bo.hon = [h.id, h.id === 'but' ? 'no' : 'but']; const b = Sv.chuanBo(); const v = b.vk[h.id]; if (!Sv.vkDungDuoc(v) || IK.vk(v).he !== h.he) return h.id + ' ' + v; }
    return true;
  });
  kt(2, 'hết năng lượng vẫn chơi lại được ải đã qua bằng bộ cơ bản', () => {
    moi(); D().daQua = [1]; D().nl = 0; D().nlLuc = Date.now();
    const r = T.Game.batDau(1); if (!r.duoc) return 'không vào được';
    if (D().nl !== 0) return 'năng lượng đổi: ' + D().nl; T.Game.veNha(); return true;
  });
  kt(3, 'chơi lại ải không thêm sách, trần cấp vũ khí, số hồn', () => {
    moi(); if (!thangAi(1)) return 'không thắng được lần 1'; T.Game.veNha();
    const a = [JSON.stringify(D().sach), Sv.tranCap(), Object.keys(D().linhThe).length, D().daQua.length, D().mat.mucTau];
    D().nl = 5; if (!thangAi(1)) return 'không thắng được lần 2'; T.Game.veNha();
    const b = [JSON.stringify(D().sach), Sv.tranCap(), Object.keys(D().linhThe).length, D().daQua.length, D().mat.mucTau];
    return JSON.stringify(a) === JSON.stringify(b) || `${a} / ${b}`;
  });
  kt(4, 'chuỗi Mực Dẫn không kích chuỗi khác (mọi món đứng đầu, kể cả Yếm Đào, Trống Cơm, Bùa Thiên Lôi)', () => {
    moi(); T.moHet(); const lot = [];
    for (const it of IK.ITEM) {
      const n = it.nhom; Sv.themDo(it.id, 0);
      Object.assign(D().bo, { phu: 'trongCom', ao: 'yemDao', bua: 'buaThienLoi', hiem: { phu: 0, ao: 0, bua: 0 } });
      for (const id of ['trongCom', 'yemDao', 'buaThienLoi']) Sv.themDo(id, 0);
      D().bo[n] = it.id; D().bo.thuTu = [n, 'soul', ...['phu', 'ao', 'bua'].filter((x) => x !== n)];
      D().dangChoi = null; T.vaoAi(1, 1); G.P.hp = 30;
      for (const tin of ['H', 'T', 'L', 'D']) {
        const q = IK.themMob(1, G.P.x + 30, G.P.y, {}); q.hp = 4;
        IK.Chuoi.reset(); IK.Chuoi.dang.push({ tin, suc: 3, i: 1, t: 0, o: IK.Chuoi.o(), vet: [] });
        for (let i = 0; i < 200; i++) { IK.Chuoi.buoc(1 / 60); IK.buocVung(1 / 60); for (const m of G.mobs) IK.buocTrangThai(m, 1 / 60); }
        const ro = Object.keys(IK.Chuoi.dem); if (ro.length) lot.push(it.id + '/' + tin + ':' + ro);
      }
      T.Game.veNha();
    }
    return !lot.length || lot.slice(0, 8).join(' ');
  });
  kt(5, 'đổi hồn liên tục không hồi chiêu, không nhân đôi điểm tích', () => {
    moi(); T.vaoAi(1, 1); const P = G.P; P.muc = 100; T.bam('c1'); buoc(5); T.thaHet(); buoc(60);
    const id = P.hon.id, hoi0 = P.hoi[id][0]; P.tich[id] = 2;
    for (let i = 0; i < 6; i++) { P.doiHoi = 0; IK.Player.doiHon(); }
    const ok = P.hon.id === id && Math.abs(P.hoi[id][0] - hoi0) < 0.01 && hoi0 > 0 && P.tich[id] === 2; T.Game.veNha();
    return ok || `hồi ${hoi0} -> ${P.hoi[id][0]}, tích ${P.tich[id]}`;
  });
  kt(6, 'chết rồi vào lại: sách đúng như lúc vào ải', () => {
    moi(); D().sach = { mucDam: 1 }; T.vaoAi(1, 2); G.run.sach.mucDam = 3; G.run.sach.giayBen = 2; D().xu = 0;
    G.P.hp = 0; IK.Game.guc(); for (let i = 0; i < 400; i++) T.buoc(1);
    const a = JSON.stringify(D().sach); T.Game.veNha(); D().nl = 5; T.vaoAi(1, 1); const b = JSON.stringify(G.run.sach); T.Game.veNha();
    return (a === '{"mucDam":1}' && b === a) || `${a} / ${b}`;
  });
  kt(7, 'xu và hồn không âm; bấm đúp mua chỉ trừ một lần', () => {
    moi(); D().xu = 30; if (Sv.tra(31) || Sv.tra(-5) || Sv.tra(NaN) || Sv.traHon(1)) return 'trừ được khi thiếu';
    D().xu = 400; D().tram = { so: 1, hang: { vk: [], do: [], sachHet: false } };
    IK.UI.dong(); IK.UI.mo('hangNuoc'); const nut = () => [...document.querySelectorAll('#bang button')].find((b) => b.textContent.startsWith('Bình máu'));
    nut().click(); nut().click(); const r = D().binh === 1 && D().xu === 370; IK.UI.dong();
    return r || `bình ${D().binh}, xu ${D().xu}`;
  });
  kt(8, 'đập sao không bao giờ hạ sao', () => {
    moi(); D().xu = 1e7; const v = D().vk.but; let s = v.sao;
    for (let i = 0; i < 3000 && v.sao < 5; i++) { Sv.dapSao('but'); if (v.sao < s) return 'hạ sao'; s = v.sao; }
    return v.sao === 5 || 'không lên được 5';
  });
  kt(9, 'phòng đặc biệt bỏ qua được sau 3 lần sai', () => {
    moi(); for (const p of IK.PHONGDB) {
      D().dangChoi = null; D().nl = 5; T.vaoAi(1, 2, { phong: p.id }); const r = G.run.phongDB; G.mobs.length = 0; G.P.hp = G.P.toiDa = 1e6; G.P.x = r.x0 + 30; G.P.y = r.san; buoc(5);
      r.sai(); r.sai(); r.sai(); G.P.x = r.x0 + 30; G.P.y = r.san; G.nutTT.length = 0; buoc(1);
      const n = G.nutTT.find((x) => x.ten === 'Bỏ qua'); if (!n) return p.id + ' không có nút bỏ qua'; n.fn(); if (G.M.cong.khoa) return p.id + ' cổng vẫn khóa'; T.Game.veNha();
    }
    return true;
  });
  kt(10, 'mọi map đi được từ đầu tới cổng (900 map)', () => {
    const loi = [], ids = IK.PHONGDB.map((p) => p.id);
    for (const ai of IK.AI) for (let m = 1; m <= 5; m++) for (let h = 0; h < 12; h++) if (!IK.World.diDuoc(IK.World.tao(ai, m, (h * 104729 + ai.so * 31 + m) >>> 0, h % 3 === 0 && m > 1 && m < 5 ? ids[(h + ai.so + m) % 12] : null))) loi.push(ai.so + '.' + m);
    return !loi.length || loi.join(',');
  });
  kt(11, 'bốn nhánh đi thứ tự nào cũng được, độ khó theo số ải đã đi', () => {
    moi(); const nhanh = Object.values(IK.NHANH).map((n) => n.ai);
    const hv = (a) => (a.length < 2 ? [a] : a.flatMap((x, i) => hv([...a.slice(0, i), ...a.slice(i + 1)]).map((r) => [x, ...r])));
    for (const tt of hv([0, 1, 2, 3])) {
      D().daQua = [];
      for (const so of [1, 2, ...tt.flatMap((i) => nhanh[i]), 15]) { if (!Sv.moAi(so)) return `ải ${so} khóa ở thứ tự ${tt}`; if (Sv.soAiDangDi(so) !== D().daQua.length + 1) return 'sai số chặng'; D().daQua.push(so); }
    }
    return true;
  });
  kt(12, 'đóng mở lại trang: không mất tiến trình, không được trả năng lượng hay đập lại sao', () => {
    moi(); D().xu = 500; D().nl = 3; D().nlLuc = Date.now(); T.Game.batDau(1); Sv.dapSao('but');
    const chup = () => JSON.stringify([D().nl, D().xu, D().vk.but.sao, D().vk.but.truot, D().dangChoi && [D().dangChoi.so, D().dangChoi.mapSo]]);
    const a = chup(); Sv.doc(); const b = chup(); T.Game.veNha();
    return a === b || `${a} / ${b}`;
  });

  kt('9b', 'hồn nào cũng đánh trúng mọi nút trong phòng đặc biệt (nên cặp hồn nào cũng giải được)', () => {
    const loi = [];
    for (const h of IK.HON) {
      moi(); T.moHet(); D().bo.hon = [h.id, h.id === 'but' ? 'no' : 'but'];
      for (const p of IK.PHONGDB) {
        D().dangChoi = null; D().nl = 5; T.vaoAi(1, 2, { phong: p.id }); const r = G.run.phongDB; G.mobs.length = 0; G.M.quai = []; G.P.hp = G.P.toiDa = 1e9;
        const nutPhong = G.vat.filter((v) => v.go === undefined && v.x > r.x0 && v.x < r.x1 && v.y > r.y0 && v.y <= r.san + 1 && v.batTu);
        for (const v of nutPhong) {
          let trung = false; const goc = v.khiTrung, x = v.x; v.khiTrung = () => { trung = true; };
          thu: for (const cho of [-1, 2, 4, 6, 12, 18]) for (const dx of [-20, -48, -90, 20]) {
            T.thaHet(); v.x = x; G.mobs.length = 0; G.dan.length = 0; const P = G.P; P.x = x + dx; P.y = r.san; P.vx = P.vy = 0; P.don = null; P.cho = 0; P.dir = dx < 0 ? 1 : -1; P.dat = true; buoc(2);
            if (cho >= 0) { T.bam('nhay'); buoc(cho); }
            T.bam('danh'); buoc(45); T.thaHet(); buoc(30);
            if (trung) break thu;
          }
          v.khiTrung = goc; if (!trung) loi.push(`${h.id}/${p.id}@${Math.round(v.x - r.x0)},${Math.round(r.san - v.y)}`);
        }
        T.Game.veNha();
      }
    }
    return !loi.length || `${loi.length} chỗ: ${loi.slice(0, 10).join(' ')}`;
  });

  T.thaHet(); T.Game.canh = 'nha';
  if (cu === null) localStorage.removeItem(KHOA); else localStorage.setItem(KHOA, cu);
  Sv.doc(); T.Game.veNha();
  return ket;
}
