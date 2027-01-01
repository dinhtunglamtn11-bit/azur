// Thử riêng 40 món đồ: mỗi món đặt đầu chuỗi, làm đúng hành động trong game, xem có tự kích không,
// và làm hành động gần giống nhưng chưa đủ thì không được kích. Chạy: (await import('./kiem-thu-do.js')).chay()
export function chay() {
  const T = window.thu, IK = T.IK, S = IK.Save, G = T.G;
  const cu = localStorage.getItem('inksoul.v1');
  const kq = [];

  let san = 0, x0 = 0;
  const dung = (id, honAi) => {
    const x = IK.item(id);
    S.xoa(); S.d.huongDan = true; T.moHet();
    const bo = { phu: 'quatMo', ao: 'aoToi', bua: 'buaNgai', hiem: { phu: 0, ao: 0, bua: 0 }, thuTu: [x.nhom, 'soul', ...['phu', 'ao', 'bua'].filter((k) => k !== x.nhom)] };
    bo[x.nhom] = id;
    if (honAi) { bo.hon = [honAi, 'but']; }
    if (!S.laDoCoBan(id)) S.themDo(id); // phải có món đó thì game mới cho mang
    T.thaHet();
    T.vaoAi(1, 5, { bo });
    G.boss = null; G.mobs.length = 0; G.vat.length = 0; G.cc = null;
    T.buoc(90);
    G.P.hp = G.P.toiDa = 100; G.P.x = Math.round(G.M.rong * 0.3);
    T.buoc(30);
    san = G.P.y; x0 = G.P.x; G.P.dir = 1;
    G.run.tich10 = 0; G.P.dungYen = 0; G.P.da1 = G.P.da2 = false; G.P.loai.clear(); G.P.lien = 0; // xóa những gì đã tích lúc dàn cảnh
    IK.Chuoi.reset();
  };
  const quai = (dx = 22, o = {}) => {
    const m = IK.themMob(1, G.P.x + dx, G.P.y, {});
    m.def = { ...m.def, ai: () => {} }; m.xuatHien = 0; m.hp = m.hpMax = 1e9; m.khiSapChet = null;
    return Object.assign(m, o);
  };
  const bam = (k, n = 3) => { T.bam(k); T.buoc(n); T.tha(k); };
  const daKich = () => IK.Chuoi.hien?.tc.o[0].phat && IK.Chuoi.hien.tc.o[0].id;
  // đánh lần lượt tới khi đủ số đòn trúng, giữ người và quái đứng yên tại chỗ
  const danhTrung = (so, ds) => {
    let trung = 0, mau = ds.map((m) => m.hp);
    for (let f = 0; f < 900 && trung < so; f++) {
      if (f % 12 === 0) T.bam('danh'); if (f % 12 === 2) T.tha('danh');
      T.buoc(1);
      ds.forEach((m, i) => { m.x = G.P.x + 22; m.y = G.P.y; });
      G.P.x = x0; G.P.dir = 1;
      if (ds[0].hp < mau[0]) trung++;
      mau = ds.map((m) => m.hp);
    }
    T.tha('danh');
    return trung;
  };
  const cho = (giay) => T.buoc(Math.round(giay * 60));
  const boQua = () => { G.P.dau = 0; G.P.batTu = 0; G.P.ne = 0; };
  const trungDon = (sat, o = {}) => { boQua(); IK.dau({ sat, tuX: G.P.x + 20, loai: 'dan', ...o }); T.buoc(1); };
  const neHaiBa = (n) => { for (let i = 0; i < n; i++) { bam('ne'); cho(0.9); } };
  const chieu = (i) => { G.P.muc = 100; G.P.hoi[G.P.hon.id][i] = 0; G.P.chieuDang = null; G.cc = null; const r = IK.Player.chieu(i); cho(1.2); return r; };
  const ha = () => { const m = quai(150); IK.ha(m, { src: 'don', dir: 1 }); T.buoc(2); };
  const nhayDanh = (lan) => {
    const m = quai(22);
    for (let i = 0; i < lan; i++) { bam('nhay', 8); T.tha('nhay'); T.buoc(2); }
    for (let f = 0; f < 30 && !G.P.dat; f++) { m.x = G.P.x + 20; m.y = G.P.y; if (f % 10 === 0) T.bam('danh'); if (f % 10 === 2) T.tha('danh'); T.buoc(1); }
  };
  const roi = (cao, coQuai) => { if (coQuai) quai(4); G.P.y = san - cao; G.P.vy = 0; G.P.dat = false; cho(1); };
  const trungThai = (ten) => { const m = quai(22); IK.trangThai(m, ten, 9, 1); return m; };

  // [đủ điều kiện, chưa đủ điều kiện]
  const THU = {
    quatMo: [() => danhTrung(4, [quai()]), () => danhTrung(3, [quai()])],
    trongDong: [() => danhTrung(5, [quai()]), () => danhTrung(4, [quai()])],
    danBau: [() => { danhTrung(3, [quai()]); cho(1.4); }, () => { danhTrung(2, [quai()]); cho(1.4); }],
    saoGoi: [() => neHaiBa(2), () => neHaiBa(1)],
    moLang: [() => cho(10.6), () => cho(8)],
    congChieng: [() => danhTrung(3, [quai(), quai(), quai()]), () => danhTrung(1, [quai(), quai()])],
    danTranh: [() => { bam('doi'); cho(0.3); }, () => bam('ne')],
    kenBau: [() => { trungDon(55); cho(0.3); }, () => { trungDon(30); cho(0.3); }],
    khen: [() => nhayDanh(2), () => nhayDanh(1)],
    trongCom: [() => { G.P.hp = 50; IK.hoiMau(10); }, () => { IK.hoiMau(10); }],
    lucLac: [() => { T.bam('phai'); cho(3.6); T.tha('phai'); }, () => { T.bam('phai'); cho(1.5); T.tha('phai'); }],
    tuVa: [() => { const m = quai(); m.lop = 'nang'; danhTrung(1, [m]); }, () => danhTrung(1, [quai()])],
    senhTien: [() => { const r = Math.random; Math.random = () => 0.001; try { danhTrung(2, [quai()]); } finally { Math.random = r; } }, () => { const r = Math.random; Math.random = () => 0.999; try { danhTrung(3, [quai()]); } finally { Math.random = r; } }],
    chiengDong: [() => chieu(0), () => chieu(1)],
    aoToi: [() => trungDon(8), () => cho(1)],
    giapMay: [() => { bam('ne'); IK.dau({ sat: 10, tuX: G.P.x + 20, loai: 'dan' }); }, () => { trungDon(8); }],
    giapDong: [() => { trungDon(16); trungDon(16); }, () => trungDon(16)],
    aoTuThan: [() => { bam('doi'); cho(0.3); }, () => bam('ne')],
    aoBaBa: [() => neHaiBa(3), () => neHaiBa(2)],
    aoThe: [() => cho(1.4), () => { T.bam('phai'); cho(0.8); T.tha('phai'); }],
    yemDao: [() => { G.P.hp = 50; IK.hoiMau(10); }, () => { IK.hoiMau(10); }],
    khoGai: [() => trungDon(8), () => trungDon(8, { hat: false })],
    aoCaSa: [() => { const m = quai(22); m.doLuc = G.t; trungDon(8, { nguon: m, loai: 'cham' }); }, () => { const m = quai(22); trungDon(8, { nguon: m, loai: 'cham' }); }],
    giapDaVoi: [() => roi(110), () => roi(30)],
    aoLongNgong: [() => roi(120, true), () => roi(120)],
    aoVoCay: [() => { G.P.doc = 3; cho(1.5); }, () => cho(1.5)],
    longBao: [() => chieu(1), () => chieu(0)],
    buaThienLoi: [() => ha(), () => danhTrung(2, [quai()])],
    buaNgai: [() => nhayDanh(1), () => danhTrung(2, [quai()])],
    anRong: [() => chieu(0), () => bam('ne')],
    buaBinhAn: [() => { trungDon(75); cho(0.3); }, () => { trungDon(55); cho(0.3); }],
    buaTranTrach: [() => cho(2.5), () => { cho(0.9); T.bam('phai'); cho(0.2); T.tha('phai'); cho(0.6); }],
    buaHoMenh: [() => trungDon(500), () => trungDon(50)],
    buaNguSac: [() => { danhTrung(6, [quai()]); G.mobs.length = 0; nhayDanh(1); chieu(0); }, () => danhTrung(2, [quai()])],
    buaHoaLong: [() => { const m = trungThai('chay'); m.hp = 1; danhTrung(1, [m]); }, () => { const m = quai(); m.hp = 1; danhTrung(1, [m]); }],
    buaThuyPhu: [() => danhTrung(1, [trungThai('cham')]), () => danhTrung(2, [quai()])],
    buaNgocRet: [() => danhTrung(1, [trungThai('doc')]), () => danhTrung(2, [quai()])],
    buaNguyetQuang: [() => { bam('doi'); cho(0.3); }, () => bam('ne')],
    buaToNghe: [() => { chieu(0); chieu(1); }, () => { chieu(0); cho(4.5); chieu(1); }],
    buaChieuHon: [() => { for (let i = 0; i < 5; i++) ha(); }, () => { for (let i = 0; i < 4; i++) ha(); }],
  };

  for (const x of IK.ITEM) {
    const t = THU[x.id];
    if (!t) { kq.push(`${x.id}: chưa có bài thử`); continue; }
    try {
      dung(x.id); t[0](); const du = daKich() === x.id;
      dung(x.id); t[1](); const thieu = daKich() === x.id;
      kq.push(`${du && !thieu ? 'ĐẠT ' : 'HỎNG'} ${x.id}${du ? '' : ' (đủ điều kiện mà không kích)'}${thieu ? ' (chưa đủ mà đã kích)' : ''}`);
    } catch (e) { kq.push(`HỎNG ${x.id} (${e.message})`); }
    T.thaHet();
  }

  if (cu === null) localStorage.removeItem('inksoul.v1'); else localStorage.setItem('inksoul.v1', cu);
  S.doc(); IK.Game.veNha();
  return kq;
}
