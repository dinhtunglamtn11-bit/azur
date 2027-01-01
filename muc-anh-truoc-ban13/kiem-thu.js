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
  kt(3, 'thắng trùm thì chọn cửa đi tiếp; đủ 5 trùm thì vũ khí và sách về đầu, đồ đã mở còn nguyên', () => {
    moi(); if (!thangAi(1)) return 'không thắng được ải 1'; T.Game.veNha();
    const c2 = Sv.cua().slice();
    if (c2.length !== 2 || ![3, 4, 5].includes(c2[0]) || ![6, 7, 8].includes(c2[1]) || Sv.chonDuoc(1) || Sv.tranCap() !== 8) return `chặng 2: cửa ${c2}, trần ${Sv.tranCap()}`;
    if (document.querySelectorAll('#bang .duong .the').length !== 0 && IK.UI.man === 'nha') return 'màn nhà còn thẻ ải';
    IK.UI.mo('cong'); if (document.querySelectorAll('#bang .duong .the').length !== 2) return 'không thấy hai cửa'; IK.UI.dong();
    D().vk.but.cap = 5; D().sach = { mucDam: 2 }; Sv.coVk('noGo'); const soVk = Object.keys(D().vk).length;
    const di = [1];
    for (let k = 1; k < 5; k++) {
      const so = Sv.cua()[k % 2], nl = D().nl;
      if (!thangAi(so)) return 'không thắng được ải ' + so; T.Game.veNha(); di.push(so);
    }
    if (![15, 20].includes(di[4])) return 'trùm cuối sai: ' + di;
    return (!D().luot && !D().tram && D().vk.but.cap === 1 && !Object.keys(D().sach).length && D().daQua.join() === di.join() && Object.keys(D().vk).length >= soVk) || JSON.stringify([D().luot, D().vk.but.cap, D().daQua, di]);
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
  kt(6, 'chết là hết lượt: mất sách, cấp, sao, đá, nguyên liệu, bình; giữ xu, nguyền hồn, đồ và hồn đã mở', () => {
    moi(); D().daQua = [1, 2]; T.vaoAi(3, 2); G.run.sach.mucDam = 3; D().sach = { mucDam: 1 };
    Object.assign(D().vk.but, { cap: 4, sao: 3, da: ['H'] }); D().mat.giayDo = 5; D().da.H = 2; D().binh = 2; D().xu = 500; D().hon = 90;
    const giu = () => JSON.stringify([D().xu, D().daQua, Object.keys(D().vk), Object.keys(D().linhThe), D().hon >= 90]); const a = giu();
    G.P.hp = 0; IK.Game.guc(); for (let i = 0; i < 400; i++) T.buoc(1);
    const v = D().vk.but, mat = !D().luot && !D().dangChoi && !Object.keys(D().sach).length && v.cap === 1 && v.sao === 1 && !v.da.length && !D().mat.giayDo && !D().da.H && !D().binh;
    const b = giu(); T.Game.veNha(); return (mat && a === b) || `${a} / ${b} ${JSON.stringify([v, D().mat, D().binh])}`;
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
  kt(11, 'đi nhiều lượt: cửa ngẫu nhiên, đủ 20 ải đều gặp, độ khó theo chặng', () => {
    moi(); const gap = new Set(); D().daQua = [1];
    for (let lan = 0; lan < 400; lan++) {
      D().luot = null; D().moDau = 0;
      let so = Sv.cua()[0];
      for (let i = 0; i < 5; i++) {
        if (Sv.soAiDangDi(so) !== i + 1) return `sai độ khó ải ${so} chặng ${i + 1}`;
        gap.add(so); D().luot ||= { qua: [], cua: [so] }; D().luot.qua.push(so);
        if (i === 4) break;
        const c = D().luot.cua = Sv.rutCua(i + 1);
        if (c.length !== 2 || c[0] === c[1] || c.some((s) => !IK.TANG[i + 1].flat().includes(s))) return 'cửa sai: ' + c;
        so = c[lan & 1];
      }
    }
    return gap.size === 20 || 'chỉ gặp ' + [...gap];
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

  kt(13, 'mức Vừa, Khó khóa tới khi xong mức trước; đổi mức không mất tiến trình mức cũ', () => {
    moi(); if (Sv.moMuc(1) || Sv.moMuc(2) || Sv.doiMuc(1)) return 'chưa thắng gì đã mở';
    D().daQua = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15];
    if (!Sv.moMuc(1) || Sv.moMuc(2)) return 'thắng mức Dễ: chỉ mở Vừa';
    Sv.doiMuc(1); if (D().daQua.length || D().luot || !Sv.honMo('anTiem')) return 'sang Vừa phải đi lại từ ải 1, linh thể giữ nguyên';
    D().daQua = [1, 15]; if (!Sv.moMuc(2)) return 'thắng mức Vừa phải mở Khó';
    Sv.doiMuc(0); if (D().daQua.length !== 15 || !Sv.moMuc(1) || !Sv.moMuc(2)) return 'quay lại Dễ sai: ' + D().daQua.length;
    Sv.doc(); return D().muc === 0 && D().theoMuc[1].includes(15) || 'không lưu';
  });
  kt(14, 'mức càng cao quái càng trâu, đau, lắm tật; hồi máu càng kém', () => {
    const so = [];
    for (const muc of [0, 1, 2]) {
      moi(); D().muc = muc; T.vaoAi(1, 1); const P = G.P; G.mobs.length = 0;
      let tat = 0, hp = 0, st = 0; for (let i = 0; i < 200; i++) { const q = IK.taoQuai(1, 100, 100); if (q.tat2) tat++; hp = q.hpMax; st = q.dmg; }
      P.toiDa = 100; P.hp = 10; IK.hoiMau(40); so.push({ hp, st, tat, hoi: P.hp - 10 }); T.Game.veNha();
    }
    const [a, b, c] = so;
    return (a.tat === 0 && b.tat > 30 && c.tat > b.tat && a.hp < b.hp && b.hp < c.hp && a.st < b.st && b.st < c.st && a.hoi > b.hoi && b.hoi > c.hoi) || JSON.stringify(so);
  });
  kt(15, 'mọi tật quái và trùm mức Khó chạy được, không lỗi', () => {
    moi(); D().muc = 2;
    for (const k of Object.keys(IK.TAT)) {
      T.vaoAi(1, 1); G.mobs.length = 0; G.P.hp = G.P.toiDa = 1e6;
      const q = IK.themMob(1, G.P.x + 40, G.P.y, { khongTat: true }); q.tat2 = [k]; if (k === 'khien') q.lopKhien = 2;
      buoc(120); q.hp = q.hpMax = 500; const truoc = q.hp; IK.danh(q, { sat: 5, src: 'don', dir: 1, xuyen: true });
      if (k === 'khien' && q.hp !== truoc) return 'khiên không chặn';
      buoc(600); IK.ha(q, { src: 'moi', dir: 1 }); buoc(200); T.Game.veNha();
    }
    for (const so of [1, 9, 15, 20]) {
      T.vaoAi(so, 5); const b = G.boss; G.P.x = G.M.trum.x0 + 160; G.P.hp = G.P.toiDa = 1e9; buoc(30); b.st = 'nghi'; b.hien = 0.001; b.batTu = false;
      for (let i = 0; i < 2400; i++) { if (i === 900) b.hp = b.hpMax * 0.25; G.P.hp = 1e9; buoc(1); }
      T.Game.veNha();
    }
    return true;
  });
  kt(16, 'hạ quái và trùm thì ghi vào sổ, chiến tích nhận một lần', () => {
    moi(); if (!thangAi(1)) return 'không thắng được';
    const t = D().tk; if (!t || !t.trum.mocTinh) return 'chưa ghi trùm';
    T.Game.veNha(); IK.UI.dong(); IK.UI.mo('soQuai'); const the = document.querySelectorAll('#bang .soQuai').length; IK.UI.dong();
    if (the !== Object.keys(IK.QUAI).length + Object.keys(IK.TRUM).length) return 'sổ thiếu thẻ: ' + the;
    IK.UI.mo('chienTich'); const nhan = () => [...document.querySelectorAll('#bang button')].find((b) => b.textContent.startsWith('Nhận')); const hon = D().hon;
    if (!nhan()) return 'không có nút nhận'; nhan().click(); const sau = D().hon; const con = document.querySelectorAll('#bang .the').length; IK.UI.dong();
    return (sau > hon && con > 10) || `${hon} -> ${sau}`;
  });

  kt(17, 'mỗi map có khe lăn: đi bộ bị chặn, lăn qua được, quái không chui', () => {
    let tong = 0;
    for (const ai of IK.AI) for (let m = 1; m <= 4; m++) { const M = IK.World.tao(ai, m, ai.so * 977 + m, null); if (M.khe.length > 2) return `ải ${ai.so}.${m}: ${M.khe.length} khe`; tong += M.khe.length; }
    if (tong < IK.AI.length * 4) return 'ít khe quá: ' + tong;
    for (const so of [1, 3, 6, 9]) {
      moi(); T.vaoAi(so, 2); G.P.hp = 1e6; T.buoc(150); const P = G.P, k = G.M.khe[0];
      if (!k) return `ải ${so} không có khe`;
      const dat = () => { T.thaHet(); G.mobs.length = 0; G.shots.length = 0; G.dung = 0; Object.assign(P, { x: k.x0 - 14, y: k.san, vx: 0, vy: 0, ne: 0, neCho: 0, don: null, leo: false, treo: null, len: null, hp: 1e6, toiDa: 1e6, chui: false, khoa: 0, bat: 0, dat: true }); };
      dat(); T.bam('phai'); T.buoc(60); if (P.x > k.x0) return `ải ${so}: đi bộ lọt khe`;
      dat(); T.bam('phai'); T.buoc(2); T.bam('ne'); T.buoc(3); T.tha('ne'); T.bam('nhay'); T.buoc(60); if (P.x <= k.x1) return `ải ${so}: lăn không qua (${Math.round(P.x - k.x0)})`;
      const q = IK.themMob(1, k.x0 - 20, k.san, {}); for (let i = 0; i < 200; i++) IK.QC.di(q, 60, 1 / 60); if (q.x > k.x0 + 2) return `ải ${so}: quái chui qua khe`;
      T.thaHet(); T.Game.veNha();
    }
    return true;
  });
  T.thaHet(); T.Game.canh = 'nha';
  if (cu === null) localStorage.removeItem(KHOA); else localStorage.setItem(KHOA, cu);
  Sv.doc(); T.Game.veNha();
  return ket;
}
