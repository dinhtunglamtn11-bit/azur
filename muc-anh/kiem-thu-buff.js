// Đo 15 cuốn buff ở cả 3 cấp: con số trong game có đúng con số ghi trên sách không.
// Chạy: (await import('./kiem-thu-buff.js')).chay()
export function chay() {
  const T = window.thu, IK = T.IK, S = IK.Save, G = T.G;
  const cu = localStorage.getItem('inksoul.v1');
  const kq = [];
  const ngauNhien = Math.random;

  const vao = (hon = 'but') => {
    S.xoa(); S.d.huongDan = true; T.moHet();
    T.thaHet();
    T.vaoAi(1, 5, { bo: { hon: [hon, hon === 'no' ? 'but' : 'no'], phu: 'quatMo', ao: 'aoToi', bua: 'buaNgai', hiem: { phu: 0, ao: 0, bua: 0 }, thuTu: ['soul', 'phu', 'ao', 'bua'] } });
    G.boss = null; G.mobs.length = 0; G.vat.length = 0; G.cc = null;
    T.buoc(60);
  };
  // đặt cấp sách rồi vào lại map để game tính lại như thật
  const sach = (id, cap) => { G.run.sach[id] = cap; };
  // sau khi vào lại map thì ra chỗ sàn phẳng (chỗ xuất phát nằm trên bậc đá, bắn ngang sẽ hụt quái đứng dưới)
  const voiSach = (id, cap, hon) => { vao(hon); if (cap) { sach(id, cap); T.vaoMap(1); G.boss = null; G.mobs.length = 0; G.vat.length = 0; Object.assign(G.P, { x: G.M.vao.x + 96, y: G.M.vao.y + 16, vx: 0, vy: 0 }); T.buoc(40); } };
  const quai = (dx = 24) => {
    const m = IK.themMob(1, G.P.x + dx, G.P.y, {});
    m.def = { ...m.def, ai: () => {} }; m.xuatHien = 0; m.hp = m.hpMax = 1e9; m.khiSapChet = null;
    return m;
  };
  const mat = (m) => 1e9 - m.hp;
  const gan = (a, b, sai = 0.03) => Math.abs(a - b) <= Math.max(0.5, Math.abs(b) * sai);
  const do1 = (id, ten, fn) => { // fn(cap) trả về [đo được, mong đợi]
    const loi = [];
    for (const cap of [1, 2, 3]) {
      try { const [a, b] = fn(cap, IK.buff(id).gia[cap - 1]); if (!gan(a, b)) loi.push(`cấp ${cap}: đo ${+a.toFixed(2)}, đúng phải ${+b.toFixed(2)}`); }
      catch (e) { loi.push(`cấp ${cap}: ${e.message}`); }
    }
    kq.push(`${loi.length ? 'HỎNG' : 'ĐẠT '} ${id}${ten ? ' ' + ten : ''}${loi.length ? ': ' + loi.join('; ') : ''}`);
  };
  const donThuong = () => { Math.random = () => 0.99; try { const m = quai(); G.P.dir = 1; T.bam('danh'); T.buoc(3); T.tha('danh'); for (let i = 0; i < 40 && m.hp >= 1e9; i++) T.buoc(1); return mat(m); } finally { Math.random = ngauNhien; T.buoc(40); } };

  do1('mucDam', '', (cap, v) => { voiSach('mucDam', 0); const g = donThuong(); voiSach('mucDam', 0); sach('mucDam', cap); return [donThuong() / g, 1 + v / 100]; });
  do1('giayBen', '', (cap, v) => { voiSach('giayBen', cap); return [G.P.toiDa, 100 * (1 + v / 100)]; });
  do1('chanNhanh', '', (cap, v) => { voiSach('chanNhanh', cap); T.bam('ne'); T.buoc(1); T.tha('ne'); return [G.P.neCho + 1 / 60, 0.3 + 0.35 * (1 - v / 100)]; });
  do1('nghienDay', '', (cap, v) => { voiSach('nghienDay', cap); IK.themMuc(999); return [G.P.muc, 100 + v]; });
  do1('dauCu', '', (cap, v) => { voiSach('dauCu', cap); return [G.P.tich.but, v]; });
  do1('machChieu', '', (cap, v) => { voiSach('machChieu', cap); G.P.muc = 100; IK.Player.chieu(0); return [G.P.hoi.but[0], 6 * (1 - v / 100)]; });
  do1('hutMuc', '', (cap, v) => { voiSach('hutMuc', cap); G.P.hp = 50; IK.ha(quai(150), { src: 'don', dir: 1 }); return [G.P.hp - 50, v]; });
  do1('voCung', '', (cap, v) => { voiSach('voCung', cap); G.P.dau = 0; G.P.batTu = 0; IK.dau({ sat: 40, tuX: G.P.x + 10, loai: 'dan', hat: false }); return [G.P.toiDa - G.P.hp, Math.round(40 * (1 - v / 100))]; });
  do1('hoiSinh', '', (cap, v) => { voiSach('hoiSinh', cap); G.P.dau = 0; G.P.batTu = 0; IK.dau({ sat: 9999, tuX: G.P.x + 10, loai: 'dan' }); for (let i = 0; i < 300 && G.P.hp <= 0; i++) T.buoc(1); return [G.P.hp, G.P.toiDa * v / 100]; });
  do1('dungHe', '', (cap, v) => { voiSach('dungHe', 0); const g = IK.Chuoi.he('H'); voiSach('dungHe', cap); return [IK.Chuoi.he('H') / g, 1 + v / 100]; });
  // chạy một chuỗi có sẵn qua các ô, trả về tên các món đã chạy
  const chuoi = (o, tin = 'H') => { const c = { tin, suc: 1, i: 1, t: 0, o, vet: [] }; IK.Chuoi.dang = [c]; for (let i = 0; i < 40 && !c.xong; i++) IK.Chuoi.buoc(0.25); return c; };
  const o = (luat) => ({ id: 'gia', nhom: 'phu', luat: { H: luat, T: luat, L: luat, D: luat } });
  do1('vongAm', '(ô 3 chạy hai lần)', (cap, v) => { voiSach('vongAm', cap); let lan = 0; for (let i = 0; i < 6; i++) { const c = chuoi([o('+'), o('='), o('+'), o('=')]); if (c.suc > 1.6) lan++; } return [lan, v]; });
  do1('noiDut', '(nhảy qua chỗ đứt)', (cap, v) => { voiSach('noiDut', cap); let lan = 0; for (let i = 0; i < 6; i++) { const c = chuoi([o('='), o('x'), o('='), o('=')]); if (c.vet.some((x) => x.noi)) lan++; } return [lan, v]; });
  do1('nuocDan', '(lan sang quái)', (cap, v) => { voiSach('nuocDan', cap); const m = quai(40); IK.trangThai(m, 'uot', 9); const ds = [0, 1, 2, 3, 4, 5].map((i) => quai(50 + i * 6)); IK.Chuoi.tin(m, 'L', 1); return [ds.filter((q) => mat(q) > 0).length, v]; });
  do1('songChuoi', '(hồi và chạy 2 chuỗi)', (cap, v) => { voiSach('songChuoi', cap); IK.Chuoi.reset(); for (let i = 0; i < 4; i++) IK.suKien('trung'); const d = G.P.hon.phat; for (let i = 0; i < d.can; i++) IK.suKien(d.su); const h = IK.Chuoi.hoi; IK.Chuoi.hoi = 0; for (let i = 0; i < d.can; i++) IK.suKien(d.su); if (IK.Chuoi.dang.length !== 2) throw new Error('chỉ chạy ' + IK.Chuoi.dang.length + ' chuỗi'); return [h, v]; });

  // Nét Sâu: thử cơ chế riêng của cả 12 hồn, phần cộng thêm của cơ chế phải lớn hơn đúng v%
  const RIENG = {
    but: () => { const m = quai(); m.net = 3; m.netT = 6; Math.random = () => 0.99; IK.Player.trung(m, { sat: 0, ket: true, dir: 1 }); return mat(m); },
    sonTinh: () => { G.P.tich.sonTinh = 3; const m = quai(); IK.Player.trung(m, { sat: 1000, dir: m.dir }); return mat(m) - nen(m); },
    tamCam: () => { G.P.tich.tamCam = 2; const m = quai(); IK.Player.trung(m, { sat: 1000, dir: m.dir }); return mat(m) - nen(m); },
    langLieu: () => { G.P.khien = 0; const m = quai(); IK.Player.trung(m, { sat: 10, ket: true, dir: m.dir }); return G.P.khien; },
    auCo: () => { G.P.tich.auCo = 3; G.P.batTu = 0; G.P.ne = 0; const m = quai(); m.x = G.P.x + 20; m.y = G.P.y; const h = m.hp; IK.dau({ sat: 1, tuX: m.x }); G.P.batTu = 0; return h - m.hp; },
    lacLong: () => { G.P.tich.lacLong = 100; const m = quai(); G.vfx.length = 0; IK.Player.trung(m, { sat: 1000, dir: 1 }); const v = G.vfx.find((q) => q.up); m.x = G.P.x + 16; m.y = G.P.y; const h = m.hp; v.up(0.0001, v); return h - m.hp; },
    chuTeu: () => { const m = quai(); G.vfx.length = 0; IK.Player.trung(m, { sat: 1000, dir: m.dir }); const v = G.vfx.find((q) => q.het); const h = m.hp; v.het(); return h - m.hp; },
    cauCoc: () => { G.P.tich.cauCoc = 4; G.P.banI = 2; const m = quai(); IK.Player.trung(m, { sat: 1000, dir: m.dir }); return mat(m) - nen(m); },
    trangQuynh: () => { G.P.bayDs = []; G.P.neTruoc = false; G.P.ne = 0.2; G.vfx.length = 0; IK.tuLuc(G.P, 0.001); G.P.ne = 0; const v = G.vfx.find((q) => q.up); const m = quai(); m.x = G.P.x; m.y = IK.sanDuoi(G.P.x, G.P.y - 20) ?? G.P.y; const h = m.hp; v.up(1, v); return h - m.hp; },
    no: () => { G.P.tich.no = 3; G.P.muc = 100; const m = quai(60); Math.random = () => 0.99; G.P.dir = 1; IK.Player.chieu(1); T.buoc(90); return mat(m); },
    phuDong: () => { G.P.tich.phuDong = 5; const m = quai(); IK.Player.trung(m, { sat: 1000, dir: m.dir }); return mat(m) - nen(m); },
    thuanThien: () => { G.P.dacDo = true; const m = quai(); IK.Player.trung(m, { sat: 1000, dir: m.dir }); return mat(m) - nen(m); },
    thachSanh: () => { G.P.tich.thachSanh = 3; const m = quai(); const yeu = IK.diemYeu; IK.diemYeu = () => true; try { IK.Player.trung(m, { sat: 1000, dir: -m.dir }); } finally { IK.diemYeu = yeu; } return mat(m) - 1100; },
    truongChi: () => { const m = quai(70); G.P.dir = 1; G.P.nhip = 9; G.P.nhipCho = G.t; Math.random = () => 0.99; T.bam('danh'); T.buoc(1); T.tha('danh'); const s = G.dan.find((x) => x.kieu === 'songToa'); return s ? s.sat : 0; },
    daTrach: () => { G.P.manDem = 2; const m = quai(); m.dir = 1; IK.Player.trung(m, { sat: 1000, dir: 1 }); return mat(m); },
    yetKieu: () => { const m = quai(); IK.trangThai(m, 'uot', 9); IK.Player.trung(m, { sat: 1000, dir: m.dir }); return mat(m) - nen(m); },
    baTrieu: () => { const m = quai(); IK.Player.trung(m, { sat: 1000, dir: m.dir, khong: true }); return mat(m); },
    chuDao: () => { G.P.tich.chuDao = 3; G.P.muc = 100; const m = quai(46); Math.random = () => 0.99; G.P.dir = 1; IK.Player.chieu(0); T.buoc(40); return mat(m) - 28 * IK.satCo(); },
    anTiem: () => { IK.gieoHat(G.P.x + 40, G.P.y); return G.vfx.find((a) => a.hatDua).hatDua.v; },
    chuCuoi: () => { G.P.hp = 20; const m = quai(10); Math.random = () => 0.01; IK.ha(m, { src: 'don', dir: 1 }); G.mobs.length = 0; const truoc = G.P.hp; for (let i = 0; i < 200 && G.P.hp === truoc; i++) { const la = G.vfx.find((a) => a.vy !== undefined && a.dur === 9); if (la) { G.P.x = la.x; } T.buoc(1); } return G.P.hp - truoc; },
  };
  // đòn 1000 lên đúng con quái đó khi không có cơ chế riêng
  const nen = (m) => (IK.diemYeu(m, m.dir) && !IK.sauLung(m, m.dir) ? 1100 : 1000);
  for (const h of IK.HON) {
    const f = RIENG[h.id];
    if (!f) { kq.push(`HỎNG netSau ${h.id}: chưa có bài thử`); continue; }
    const lay = (cap) => { voiSach('netSau', cap, h.id); if (G.P.hon.id !== h.id) throw new Error('đang là hồn ' + G.P.hon.id); Math.random = () => 0.99; try { return f(); } finally { Math.random = ngauNhien; } };
    do1('netSau', `(${h.id})`, (cap, v) => { const g = lay(0); if (!(g > 0)) throw new Error('cơ chế không chạy'); return [lay(cap) / g, 1 + v / 100]; });
  }

  Math.random = ngauNhien;
  if (cu === null) localStorage.removeItem('inksoul.v1'); else localStorage.setItem('inksoul.v1', cu);
  S.doc(); IK.Game.veNha();
  return kq;
}
