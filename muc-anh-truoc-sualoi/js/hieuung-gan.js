// Gắn hiệu ứng mới (fx-moi/) vào đúng lúc chiêu ra đòn. [mốc giây trong chiêu, lệch về phía trước]
(() => {
const IK = window.IK;
const MOC = { longXa: [0, 0], macHai: [0.22, 0], roiSat: [0.14, 0], nguaSat: [0, 0], kiemKhi: [0.14, 6], hoanKiem: [0.16, 0], xuyenVan: [0.2, 10], lienChau: [0.38, 8], banDaiBang: [0.2, 6], nieuCom: [0.2, 0], saoVong: [0.12, 6], khucSau: [0.25, 0], daHanh: [0, 0], tanAnh: [0, 0], luotSong: [0, 0], docTho: [0.9, 0], songKiemPhong: [0.1, 0], voiTran: [0.2, 0], nonThan: [0.2, 0], gayTran: [0.2, 0], muaHat: [0.18, 0], duaLan: [0.22, 24], riuCui: [0.15, 6], gocDa: [0.25, 0] };
for (const [id, [moc, lech]] of Object.entries(MOC)) {
  const s = IK.SKILL[id];
  if (!s) continue;
  const cu = s.buoc;
  s.buoc = (P, cd, dt, truoc) => {
    cu?.(P, cd, dt, truoc);
    if (!cd.daHu && cd.t >= moc) { cd.daHu = true; IK.hu(id, P.x + lech * P.dir, P.y, P.dir); }
  };
}
})();
