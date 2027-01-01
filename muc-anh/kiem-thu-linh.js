// Thử 20 Linh Thể ở cả 3 dạng, 50 đặc tính vũ khí, buff mới, đá mới và màn tiến hóa.
// Chạy: (await import('./kiem-thu-linh.js')).chay()
export async function chay() {
  const T = window.thu, IK = T.IK, S = IK.Save, G = T.G;
  const cu = localStorage.getItem('inksoul.v1');
  const kq = [];
  const bao = (ten, loi) => kq.push(`${loi.length ? 'HỎNG' : 'ĐẠT '} ${ten}${loi.length ? ': ' + loi.slice(0, 8).join('; ') : ''}`);
  const vao = (hon = 'but') => {
    S.xoa(); S.d.huongDan = true; T.moHet(); T.thaHet();
    T.vaoAi(1, 5, { bo: { hon: [hon, hon === 'no' ? 'but' : 'no'], phu: 'quatMo', ao: 'aoToi', bua: 'buaNgai', hiem: { phu: 0, ao: 0, bua: 0 }, thuTu: ['soul', 'phu', 'ao', 'bua'] } });
    G.boss = null; G.mobs.length = 0; G.vat.length = 0; G.cc = null; T.buoc(60);
  };
  const quai = (dx) => { const m = IK.themMob(1, G.P.x + dx, G.P.y, {}); m.def = { ...m.def, ai: () => {} }; m.xuatHien = 0; m.hp = m.hpMax = 1e9; m.khiSapChet = null; return m; };
  const mat = () => G.mobs.reduce((a, m) => a + (1e9 - m.hp), 0);
  const bay = () => { G.mobs.length = 0; [26, 60, 100].forEach(quai); G.P.dir = 1; G.P.hp = G.P.toiDa; G.P.batTu = 99; };

  // 1) chiêu của 20 hồn ở 3 dạng
  const loiChieu = [], bang = {};
  for (const h of IK.HON) {
    const so = [];
    for (const f of [1, 2, 3]) {
      try {
        vao(h.id); const d = S.honCua(h.id); d.cap = 5; d.dang = f;
        let tong = 0;
        for (const i of [0, 1]) {
          bay(); G.P.muc = 200; G.P.hoi[h.id][i] = 0; G.P.chieuDang = null; G.vfx.length = 0;
          if (!IK.Player.chieu(i)) { loiChieu.push(`${h.id} dạng ${f} chiêu ${i + 1} không tung được`); continue; }
          T.buoc(420);
          const s = mat(); tong += s;
          if (f === 1 && !s && !(G.P.khien > 0) && !['nieuCom', 'daHanh'].includes(h.chieu[i])) loiChieu.push(`${h.id} chiêu ${i + 1} không gây gì`);
        }
        so.push(Math.round(tong));
      } catch (e) { loiChieu.push(`${h.id} dạng ${f}: ${e.message}`); }
    }
    bang[h.id] = so;
    if (!(so[2] > so[0])) loiChieu.push(`${h.id} dạng 3 không mạnh hơn dạng 1 (${so})`);
    await new Promise((r) => setTimeout(r));
  }
  bao('chiêu 20 Linh Thể × 3 dạng', loiChieu);

  // 2) đánh thường + đặc tính của 50 vũ khí
  const loiVk = [];
  for (const v of IK.VK) {
    for (const f of [1, 3]) {
      try {
        vao(); S.d.vk[v.id].dang = f;
        G.P.vk = v; G.P.dtId = null; G.P.don = null;
        bay();
        for (let n = 0; n < 24; n++) { T.bam('danh'); T.buoc(4); T.tha('danh'); T.buoc(14); if (n % 8 === 7) { G.mobs.forEach((m, i) => { m.x = G.P.x + [26, 60, 100][i % 3]; m.y = G.P.y; }); } }
        T.buoc(120);
        if (!mat()) loiVk.push(`${v.id} dạng ${f} đánh không trúng`);
        // ép từng móc chạy một lần
        const d = IK.DAC_TINH[v.id][3], P = G.P, m = quai(30), o = { sat: 100, ket: true, dir: 1 };
        P.dt ||= {}; P.dt.p = f === 3 ? 2.2 : 1;
        for (let n = 0; n < 9; n++) { d.he?.(m, o, P); d.trung?.(m, o, P, P.dt.p); }
        d.ha?.(m, P, P.dt.p); d.moi?.(P, 7, P.dt.p); d.dau?.({ sat: 10, tuX: P.x }, P, P.dt.p);
        T.buoc(300);
      } catch (e) { loiVk.push(`${v.id} dạng ${f}: ${e.message}`); }
    }
    await new Promise((r) => setTimeout(r));
  }
  bao('50 vũ khí có đặc tính, chạy ở dạng 1 và 3', loiVk);

  // dạng tiến hóa phải thật sự đổi sức trong trận
  const loiDang = [];
  for (const v of IK.VK) {
    const so = [1, 3].map((f) => { vao(); S.d.vk[v.id].dang = f; G.P.vk = v; G.P.dtId = null; G.P.dt = {}; G.P.da = []; bay(); const m = G.mobs[0], r = Math.random; m.dir = -Math.sign(m.x - G.P.x) || -1; /* quái quay mặt lại: đo như nhau ở hai dạng */ Math.random = () => 0.99; try { IK.Player.trung(m, { sat: 1000, dir: 1, ket: false }); } finally { Math.random = r; } return { s: 1e9 - m.hp, d: IK.dangVk(v.id) }; });
    if (so[1].d !== 3 || !(so[1].s > so[0].s)) loiDang.push(`${v.id} ${so[0].s}→${so[1].s} (dạng ${so[1].d})`);
  }
  bao('dạng 3 của vũ khí đánh mạnh hơn dạng 1', loiDang);

  // 3) buff mới, đá mới
  const loiBf = [];
  const moi = ['matTinh', 'donNang', 'chanGio', 'caoChan', 'suoiMuc', 'taiLoc', 'vungBuoc', 'khienSom', 'thuocHay', 'daDay', 'gaiNhim', 'tanDu', 'luotXa', 'sanTrum', 'chieuNang'];
  try {
    vao();
    for (const id of moi) { if (!IK.buff(id)) loiBf.push('thiếu ' + id); G.run.sach[id] = 3; }
    G.P.da = ['phong', 'tho', 'kim', 'moc'];
    bay();
    for (let n = 0; n < 30; n++) { T.bam('danh'); T.bam('phai'); T.buoc(4); T.tha('danh'); T.buoc(10); T.tha('phai'); }
    const m = quai(30); IK.ha(m, { src: 'don', dir: 1 });
    G.P.batTu = 0; G.P.ne = 0; IK.dau({ sat: 5, tuX: G.P.x + 10, loai: 'moi' });
    T.bam('nhay'); T.buoc(40); T.tha('nhay'); T.bam('ne'); T.buoc(20); T.tha('ne');
    T.vaoMap(1); T.buoc(60);
    if (!(G.P.khien > 0)) loiBf.push('Áo Sương không cho khiên');
  } catch (e) { loiBf.push(e.message); }
  bao('15 buff mới và 4 đá mới', loiBf);

  // 4) màn hình: mua tiến hóa
  const loiUi = [];
  try {
    vao(); T.Game.veNha(); S.d.hon = 9999; S.d.xu = 99999;
    const nut = (chu) => [...document.querySelectorAll('button')].find((b) => b.textContent.includes(chu));
    for (const h of ['auCo', 'but']) {
      S.honCua(h).cap = 5; IK.UI.mo('hon', { id: h });
      for (const ten of ['Linh Hóa', 'Huyền Thoại']) { await new Promise((r) => setTimeout(r, 420)); const b = nut('Tiến hóa ' + ten); if (!b || b.disabled) loiUi.push(`${h}: không bấm được ${ten}`); else b.click(); }
      if (S.honCua(h).dang !== 3) loiUi.push(`${h}: dạng ${S.honCua(h).dang}`);
    }
    S.coVk('noThan').cap = 25; IK.UI.mo('vuKhi', { id: 'noThan' });
    for (const ten of ['Linh Khí', 'Huyền Thoại']) { await new Promise((r) => setTimeout(r, 420)); const b = nut('Tiến hóa ' + ten); if (!b || b.disabled) loiUi.push(`noThan: không bấm được ${ten}`); else b.click(); }
    if (S.coVk('noThan').dang !== 3) loiUi.push(`noThan: dạng ${S.coVk('noThan').dang}`);
    for (const h of IK.HON) { S.honCua(h.id); IK.UI.mo('hon', { id: h.id }); }
    for (const v of IK.VK) { S.coVk(v.id); IK.UI.mo('vuKhi', { id: v.id }); }
    IK.UI.mo('honDai');
  } catch (e) { loiUi.push(e.stack.slice(0, 400)); }
  bao('màn tiến hóa Linh Thể và vũ khí', loiUi);

  localStorage.setItem('inksoul.v1', cu); S.doc(); T.Game.veNha();
  return { kq, bang };
}
