// Đo xem từng buff mới, đá mới và đặc tính vũ khí có THẬT SỰ đổi gì trong trận không.
// Chạy: (await import('./kiem-thu-tacdung.js')).chay()
export async function chay() {
  const T = window.thu, IK = T.IK, S = IK.Save, G = T.G;
  const cu = localStorage.getItem('inksoul.v1'), ngauNhien = Math.random;
  const kq = [];
  let hat = 1, lan = 0;
  const gieo = () => { hat = 7; Math.random = () => (hat = (hat * 16807) % 2147483647) / 2147483647; };
  const vao = () => {
    S.xoa(); S.d.huongDan = true; T.moHet(); T.thaHet();
    T.vaoAi(1, 5, { bo: { hon: ['but', 'no'], phu: 'quatMo', ao: 'aoToi', bua: 'buaNgai', hiem: { phu: 0, ao: 0, bua: 0 }, thuTu: ['soul', 'phu', 'ao', 'bua'] } });
    G.boss = null; G.mobs.length = 0; G.vat.length = 0; G.cc = null; T.buoc(60); G.P.da = [];
  };
  const quai = (dx, hp = 1e9) => { const m = IK.themMob(1, G.P.x + dx, G.P.y, {}); m.def = { ...m.def, ai: () => {} }; m.xuatHien = 0; m.hp = hp; m.hpMax = 1e9; m.khiSapChet = null; return m; };
  const co = (ten, ok, ghi = '') => kq.push(`${ok ? 'ĐẠT ' : 'HỎNG'} ${ten}${ok ? '' : ': ' + ghi}`);
  const voi = (bf, fn) => { gieo(); G.t = ++lan * 1024; vao(); G.vfx.length = 0; G.dung = 0; G.cham = 0; IK.Chuoi.reset(); T.buoc(60); G.t = lan * 1024 + 512; if (bf) G.run.sach[bf] = 3; gieo(); try { return fn(); } finally { Math.random = ngauNhien; T.thaHet(); } };
  const don = (o = {}, boss = false, r = 0.99) => { const m = quai(30); if (boss) m.boss = true; Math.random = () => r; IK.Player.trung(m, { sat: 1000, dir: 1, ket: false, ...o }); const v = 1e9 - m.hp; m.boss = false; return v; };
  const sanh = (bf, ten, fn, hon) => { try { const a = voi(null, fn), b = voi(bf, fn); co(ten, hon(a, b), `không có ${JSON.stringify(a)}, có ${JSON.stringify(b)}`); } catch (e) { co(ten, false, e.message); } };
  const tang = (a, b) => b > a * 1.02 + 0.01, giam = (a, b) => b < a * 0.98;

  sanh('matTinh', 'matTinh', () => don({}, false, 0.01), tang);
  sanh('donNang', 'donNang', () => don({ ket: true }), tang);
  sanh('sanTrum', 'sanTrum', () => don({}, true), tang);
  sanh('chanGio', 'chanGio', () => { const x = G.P.x; T.bam('phai'); T.buoc(40); return G.P.x - x; }, tang);
  sanh('caoChan', 'caoChan', () => { const y = G.P.y; let cao = 0; T.bam('nhay'); for (let i = 0; i < 60; i++) { T.buoc(1); cao = Math.max(cao, y - G.P.y); } return cao; }, tang);
  sanh('luotXa', 'luotXa', () => { const x = G.P.x; G.P.dir = 1; T.bam('ne'); T.buoc(2); T.tha('ne'); T.buoc(20); return Math.abs(G.P.x - x); }, tang);
  sanh('suoiMuc', 'suoiMuc', () => { G.P.muc = 0; T.buoc(120); return G.P.muc; }, tang);
  sanh('taiLoc', 'taiLoc', () => { const x = S.d.hon; const m = quai(200, 1); IK.danh(m, { sat: 50, src: 'moi', xuyen: true }); return S.d.hon - x; }, (a, b) => b >= a + 3);
  sanh('vungBuoc', 'vungBuoc', () => { G.P.batTu = 0; G.P.ne = 0; IK.dau({ sat: 5, tuX: G.P.x + 10, loai: 'dan' }); return G.P.bat; }, giam);
  sanh('khienSom', 'khienSom', () => { T.vaoMap(1); G.mobs.length = 0; T.buoc(5); return G.P.khien || 0; }, (a, b) => b >= 50);
  sanh('thuocHay', 'thuocHay', () => { G.P.hp = 10; S.d.binh = 3; T.buoc(2); T.bam('binh'); T.buoc(3); T.tha('binh'); return G.P.hp; }, (a, b) => b >= a + 25);
  sanh('daDay', 'daDay', () => { G.P.batTu = 0; G.P.ne = 0; const h = G.P.hp; IK.dau({ sat: 40, tuX: G.P.x + 10, loai: 'moi' }); return h - G.P.hp; }, giam);
  sanh('gaiNhim', 'gaiNhim', () => { const m = quai(24); G.P.batTu = 0; G.P.ne = 0; IK.dau({ sat: 5, tuX: m.x, loai: 'dan' }); return 1e9 - m.hp; }, (a, b) => b > a);
  sanh('tanDu', 'tanDu', () => { const m = quai(60), n = quai(80, 1); IK.danh(n, { sat: 50, src: 'moi', xuyen: true }); return m.st === 'cham' || m.st_cham > 0 ? 1 : 0; }, (a, b) => b > a);
  sanh('chieuNang', 'chieuNang', () => { G.P.muc = 200; IK.Player.chieu(0); return G.P.chieuDang?.k || 0; }, tang);

  const da = (k, ten, fn, hon) => { try { const a = voi(null, () => fn()), b = voi(null, () => { G.P.da = [k]; return fn(); }); co(ten, hon(a, b), `không đá ${JSON.stringify(a)}, có đá ${JSON.stringify(b)}`); } catch (e) { co(ten, false, e.message); } };
  da('kim', 'đá Kim', () => don({}, false, 0.05), tang);
  da('phong', 'đá Phong', () => { const m = quai(30); Math.random = () => 0.99; IK.Player.trung(m, { sat: 10, dir: 1 }); return Math.round(Math.abs(m.vx) + Math.abs(m.vy)); }, (a, b) => b > a);
  da('tho', 'đá Thổ', () => { don({}, false, 0.01); return G.P.khien || 0; }, (a, b) => b > a);
  da('moc', 'đá Mộc', () => { G.P.hp = 20; const m = quai(200, 1); IK.danh(m, { sat: 50, src: 'moi', xuyen: true }); return G.P.hp; }, (a, b) => b >= a + 2);

  // đặc tính: mỗi vũ khí một bài, kiểm đúng điều lời mô tả nói
  let P;
  const cam = (id) => { P = G.P; P.vk = IK.vk(id); P.dtId = null; P.don = null; P.batTu = 99; P.dir = 1; T.buoc(1); G.mobs.length = 0; G.vfx.length = 0; };
  const tr = (m, o = {}) => { const h = m.hp; IK.Player.trung(m, { sat: 1000, dir: 1, ket: false, ...o }); return h - m.hp; };
  const mat = (m) => 1e9 - m.hp;
  const q = (dx, hp) => quai(dx, hp);
  const nhieu = (m, n, o) => Array.from({ length: n }, () => tr(m, o));
  const cho = (n) => { for (let i = 0; i < n; i++) { T.buoc(1); P.batTu = 99; } };
  const hon2 = (a, b) => b > a * 1.02 + 0.5;
  const lanCan = (o) => { const m = q(30), n = q(75); tr(m, o); cho(90); return mat(n) > 0; };
  const chem = () => { const goc = IK.chemDan; let n = 0; IK.chemDan = (...x) => { n++; return goc(...x); }; try { T.bam('danh'); T.buoc(3); T.tha('danh'); cho(3); } finally { IK.chemDan = goc; } return n > 0; };
  const BAI = {
    but: () => { const v = nhieu(q(30), 5); return hon2(v[0], v[4]); },
    nghien: () => { const m = q(30); const a = tr(m, { ket: true }); cho(100); return mat(m) > a; },
    guom: () => chem(),
    roi: () => hon2(tr(q(30)), tr(q(90))),
    tre: () => lanCan({ ket: true }),
    donGanh: () => { const sau = q(-36), m = q(30); tr(m); return mat(sau) > 0; },
    riuTieu: () => { const a = q(30), b = q(30); a.hp = 5e8; return hon2(tr(a), tr(b)); },
    mac: () => { const m = q(30); m.hp = 1e8; tr(m, { sat: 1 }); return m.hp <= 0; },
    noGo: () => { const m = q(30); const v = nhieu(m, 3); cho(200); return mat(m) > v[0] + v[1] + v[2]; },
    noLien: () => { const dai = () => { T.bam('danh'); T.buoc(2); T.tha('danh'); const d = P.don?.dai || 0; cho(60); return d; }; const a = dai(); P.dt.nong = 0; nhieu(q(30), 10, { sat: 1 }); P.dt.nguoi = 9; const b = dai(); return a > 0 && b < a * 0.95; },
    cung: () => hon2(tr(q(30)), tr(q(250))),
    na: () => { const m = q(30), n = q(80); tr(m); return mat(n) > 0; },
    ong: () => { const m = q(30); nhieu(m, 4); return m.st_doc > 0; },
    sao: () => { const m = q(30); tr(m); return m.st_cham > 0; },
    dan: () => { const m = q(30), n = q(-50); nhieu(m, 4); return mat(n) > 0; },
    lao: () => { const m = q(30); tr(m); return m.st_choang > 0; },
    songDao: () => { const m = q(30); const a = tr(m); cho(30); return mat(m) > a; },
    daoDa: () => { const a = q(30), b = q(30); a.dir = -1; b.dir = 1; return hon2(tr(a), tr(b)); },
    cauLiem: () => { const m = q(30), n = q(105); const x = n.x; tr(m, { ket: true }); return n.x < x - 10; },
    duc: () => { const v = nhieu(q(30), 6); return hon2(v[0], v[5]); },
    songKiem: () => { const m = q(30), n = q(120); tr(m, { ket: true }); cho(40); return mat(n) > 0; },
    dayThung: () => { const m = q(30), n = q(90); tr(m, { ket: true }); const a = mat(n); tr(m); return mat(n) > a; },
    liem: () => { P.hp = 30; tr(q(30, 1)); return P.hp >= 33; },
    phuGiay: () => { const m = q(30); const a = tr(m); cho(100); return mat(m) > a; },
    gayTre: () => { const m = q(30); Math.random = () => 0; tr(m); return m.st_choang > 0; },
    nonLa: () => { const m = q(30), n = q(-44); n.y -= 6; tr(m, { ket: true }); cho(110); return mat(n) > 0; },
    quat: () => { const m = q(30); tr(m); return Math.abs(m.vx) > 200; },
    denLong: () => { const m = q(30); const v = nhieu(m, 3); cho(120); return mat(m) > v[0] + v[1] + v[2]; },
    chuong: () => { const m = q(30); cho(380); return m.st_choang > 0 || m.st === 'choang'; },
    anNgoc: () => { const a = q(30), b = q(30); b.boss = true; const x = tr(a), y = tr(b); b.boss = false; return hon2(x, y); },
    chuyDa: () => { const m = q(30), n = q(86); tr(m, { ket: true }); cho(40); return mat(n) > 0; },
    kich: () => { P.don = { x: 1 }; const a = tr(q(30)), b = tr(q(50)); P.don = null; return hon2(a, b); },
    noGach: () => { const m = q(30); const a = tr(m), b = tr(m); return b > a * 1.2; },
    phiTieu: () => { const m = q(30); const a = tr(m); G.dung = 0; P.ne = 0.2; T.buoc(1); P.ne = 0; return hon2(a, tr(m)); },
    nhiKhuc: () => { const m = q(30); const a = tr(m); P.dat = false; const b = tr(m); P.dat = true; return hon2(a, b); },
    denTroi: () => { const n = q(70); n.y -= 4; tr(q(70, 1)); cho(90); return mat(n) > 0; },
    thangLong: () => { const m = q(30); P.hp = 20; const a = tr(m); P.hp = P.toiDa; return hon2(a, tr(m)); },
    buaLoi: () => { const m = q(30), n = q(90); nhieu(m, 5); return mat(n) > 0; },
    songQuyen: () => { const v = nhieu(q(30), 8); return hon2(v[0], v[7]); },
    mocDay: () => { const m = q(30); P.vx = 0; const a = tr(m); P.vx = 180; const b = tr(m); P.vx = 0; return hon2(a, b); },
    batHuong: () => { const m = q(30); const a = tr(m); q(50); q(70); return hon2(a, tr(m)); },
    phaoTre: () => { const m = q(30); Math.random = ngauNhien; const a = tr(m); let du = false; for (let i = 0; i < 6 && !du; i++) { cho(70); du = mat(m) > a; if (!du) { P.dt.cho = 0; tr(m); } } return du; },
    butTran: () => { const m = q(30); const a = tr(m); cho(90); return hon2(a, tr(m)); },
    daiLua: () => { P.khien = 0; nhieu(q(30), 4); return P.khien >= 10; },
    daiDao: () => { const m = q(30); const b = tr(m); q(50); q(70); return hon2(tr(m), b); },
    noThan: () => { const m = q(30); const v = nhieu(m, 8); cho(40); return mat(m) > v.reduce((x, y) => x + y, 0); },
    songPhu: () => { const m = q(30); P.hp = P.toiDa; const a = tr(m); P.hp = 10; return hon2(a, tr(m)); },
    khanRan: () => { P.hoi[P.hon.id] = [6, 12]; tr(q(30)); return P.hoi[P.hon.id][0] < 5.95; },
    danBauAm: () => { P.muc = 10; tr(q(30), { sat: 1 }); return P.muc >= 12; },
    conTamKhuc: () => { const m = q(24); P.batTu = 0; P.ne = 0; IK.dau({ sat: 20, tuX: m.x, loai: 'dan' }); return mat(m) > 0; },
  };
  for (const v of IK.VK) {
    const d = IK.DAC_TINH[v.id];
    try {
      voi(null, () => { cam(v.id); Math.random = () => 0.99; co(`đặc tính ${v.id} (${d[0]})`, !!BAI[v.id](), 'không thấy đúng như mô tả'); });
    } catch (e) { co(`đặc tính ${v.id}`, false, e.message); }
    await new Promise((r) => setTimeout(r));
  }
  Math.random = ngauNhien;
  localStorage.setItem('inksoul.v1', cu); S.doc(); T.Game.veNha();
  return kq;
}
