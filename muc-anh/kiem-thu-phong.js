// Đo lối đánh của từng vũ khí: đứng yên bấm ĐÁNH liên tục, ghi sát thương, chỗ nào trúng, người di chuyển ra sao.
// Chạy: (await import('./kiem-thu-phong.js')).chay()
export async function chay() {
  const T = window.thu, IK = T.IK, S = IK.Save, G = T.G;
  const cu = localStorage.getItem('inksoul.v1'), ngauNhien = Math.random;
  let hat = 7;
  const gieo = () => { hat = 7; Math.random = () => (hat = (hat * 16807) % 2147483647) / 2147483647; };
  // chỗ đặt bia: [dx, dy]
  const BIA = [[24, 0], [50, 0], [80, 0], [120, 0], [180, 0], [-34, 0], [40, -56], [0, -60]];
  const kq = {};
  for (const v of IK.VK) {
    gieo();
    S.xoa(); S.d.huongDan = true; T.moHet(); T.thaHet();
    T.vaoAi(1, 5, { bo: { hon: ['but', 'no'], phu: 'quatMo', ao: 'aoToi', bua: 'buaNgai', hiem: { phu: 0, ao: 0, bua: 0 }, thuTu: ['soul', 'phu', 'ao', 'bua'] } });
    G.boss = null; G.mobs.length = 0; G.vat.length = 0; G.cc = null; T.buoc(60);
    const P = G.P; P.vk = v; P.da = []; P.dir = 1; S.d.vk[v.id] ||= {}; P.dt = {}; P.dtId = null;
    const x0 = P.x, y0 = P.y;
    const bia = BIA.map(([dx, dy]) => { const m = IK.themMob(1, x0 + dx, y0 + dy, {}); m.def = { ...m.def, ai: () => {} }; m.xuatHien = 0; m.hp = 1e9; m.hpMax = 1e9; m.bay = true; return m; });
    const giu = () => bia.forEach((m, i) => { m.x = x0 + BIA[i][0]; m.y = y0 + BIA[i][1]; m.vx = m.vy = 0; m.dir = -1; m.st_choang = 0; });
    let xaX = 0, caoY = 0;
    for (let k = 0; k < 600; k++) {
      if (k % 12 === 0) T.bam('danh'); if (k % 12 === 4) T.tha('danh');
      giu(); T.buoc(1); P.hp = P.toiDa; G.dung = 0;
      xaX = Math.max(xaX, Math.abs(P.x - x0)); caoY = Math.max(caoY, y0 - P.y);
      if (Math.abs(P.x - x0) > 60 && !P.don) { P.x = x0; P.y = y0; }
    }
    const st = bia.map((m) => Math.round(1e9 - m.hp));
    kq[v.id] = { st, tong: st.reduce((a, b) => a + b, 0), gan: st[0], xaX: Math.round(xaX), caoY: Math.round(caoY) };
    await new Promise((r) => setTimeout(r));
  }
  Math.random = ngauNhien;
  localStorage.setItem('inksoul.v1', cu); S.doc(); T.Game.veNha();
  return kq;
}
