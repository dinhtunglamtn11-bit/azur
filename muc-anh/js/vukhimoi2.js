// 6 vũ khí có thêm ba kiểu bấm mới: GIỮ ĐÁNH rồi thả (tụ lực), NÉ rồi ĐÁNH, NHẢY rồi ĐÁNH.
(() => {
'use strict';
const IK = window.IK, G = IK.G, PI = Math.PI;
const vu = (dx, r, t, he, o = {}) => ({ dx, r, t, he, ...o });
const da = (goc, v, kieu, o = {}) => ({ goc, v, kieu, t: 0.6, xuyen: 2, he: 0.8, r: 7, ...o });
const the = (ten, don, o = {}) => ({ ten, don, ...o });
const moi = (v, bac, the_) => { IK.VK.push({ tam: 40, ...v, bac, the: the_ }); };
const quat = (n, v, kieu, toe, o) => Array.from({ length: n }, (_, i) => da((i - (n - 1) / 2) * toe, v, kieu, o));

moi({ id: 'daiDao', ten: 'Đại Đao Khai Sơn', he: 'can', mult: 1.5, toc: 'c', don: ['chemXuong', 'quet'], cam: 'daiDao', tam: 52, choang: true, mo: 'Đao nặng: tụ lực bổ núi, né rồi phản đòn.' }, 3, {
  tu: the('Khai Sơn', 'nenLon', { he: 2.6, choLai: 0.6, vung: [vu(40, 44, 0.2, 1.4, { choang: 1 }), vu(96, 40, 0.34, 1.1, { cot: true }), vu(146, 36, 0.48, 0.9, { cot: true })] }),
  ne: the('Phản Trảm', 'quetNguoc', { he: 1.7, vx: 220, vung: [vu(34, 44, 0.1, 1)] }),
  len: the('Nhấc Đao', 'boCao', { he: 1.4, vy: -300, vung: [vu(28, 38, 0.12, 0.8, { kb: 30 })] }),
});
moi({ id: 'noThan', ten: 'Nỏ Thần Loa Thành', he: 'xa', mult: 1.1, toc: 'v', don: ['banNo', 'banNo', 'banNoManh'], cam: 'noThan', dan: 'ten', mo: 'Tụ lực vạn tiễn, lăn rồi tán xạ, trên không bắn chúc.' }, 3, {
  tu: the('Vạn Tiễn', 'banNoManh', { choLai: 0.8, dan: [...quat(7, 410, 'ten', 0.07, { he: 0.9, xuyen: 4 }), ...quat(5, 340, 'ten', 0.16)] }),
  ne: the('Tán Xạ', 'banNo', { vx: -190, dan: quat(5, 370, 'ten', 0.22) }),
  khong: the('Trụ Tiễn', 'banNo', { lo: 0.3, choLai: 0.5, dan: [da(PI * 0.2, 420, 'ten'), da(PI * 0.28, 420, 'ten')] }),
});
moi({ id: 'songPhu', ten: 'Song Phủ Cối Xay', he: 'can', mult: 1.15, toc: 'v', don: ['chemXuong', 'hat', 'xoayTron'], cam: 'songPhu', tam: 40, mo: 'Hai rìu: xoáy trên không, tụ lực thành lốc.' }, 2, {
  khong: the('Cối Xay', 'xoayTron', { he: 1.1, lo: 0.3, choLai: 0.7, vung: [vu(0, 46, 0.08, 0.7), vu(0, 46, 0.2, 0.7), vu(0, 46, 0.32, 0.7)] }),
  tu: the('Bão Phủ', 'xoayLuot', { he: 1.3, vx: 280, choLai: 0.6, vung: [vu(0, 52, 0.1, 0.9), vu(0, 52, 0.24, 0.9), vu(0, 52, 0.38, 1.1)] }),
  ne: the('Lăn Chém', 'quet', { he: 1.5, vx: 250 }),
});
moi({ id: 'khanRan', ten: 'Khăn Rằn Võ', he: 'dong', mult: 0.95, toc: 'n', don: ['quatDay', 'dam', 'quet'], cam: 'khanRan', tam: 46, mo: 'Nhẹ và nhanh: quất gió, đá xoáy, lướt trói.' }, 1, {
  ne: the('Quất Gió', 'quatDay', { he: 1.5, dan: [da(0, 260, 'gio', { he: 1.1, t: 0.7, xuyen: 4, r: 11 })] }),
  khong: the('Đá Xoáy', 'damLao', { he: 1.6, vx: 260, vy: -110, choLai: 0.7 }),
  chay: the('Lướt Trói', 'keo', { he: 1.2, vx: 240, vung: [vu(52, 40, 0.14, 0.7, { choang: 1.1, kb: -80 })] }),
});
moi({ id: 'danBauAm', ten: 'Đàn Bầu Âm Ba', he: 'phap', mult: 1.05, toc: 'n', don: ['gongChuong', 'gongChuongManh'], cam: 'danBauAm', dan: 'song', mo: 'Tụ tiếng đàn thành sóng lớn, dựng cột âm.' }, 2, {
  tu: the('Đại Âm', 'gongChuongManh', { choLai: 0.8, dan: [da(0, 190, 'songToa', { he: 2.4, t: 1.1, xuyen: 9, r: 28 })], vung: [vu(0, 66, 0.2, 1.1, { choang: 0.8 })] }),
  len: the('Âm Trụ', 'gongChuong', { vung: [vu(48, 32, 0.12, 1.2, { cot: true }), vu(-48, 32, 0.12, 1.2, { cot: true }), vu(96, 30, 0.28, 1, { cot: true })] }),
  ne: the('Lướt Âm', 'gongChuong', { vx: -200, dan: quat(3, 280, 'song', 0.28, { he: 0.9, xuyen: 3 }) }),
});
moi({ id: 'conTamKhuc', ten: 'Côn Tam Khúc', he: 'dong', mult: 1.05, toc: 'n', don: ['quet', 'quetNguoc', 'quatVong'], cam: 'conTamKhuc', tam: 56, mo: 'Tụ lực múa côn, giáng từ trên, quét gốc.' }, 2, {
  tu: the('Cuồng Phong', 'xoayTron', { he: 1.4, choLai: 0.6, vung: [vu(0, 62, 0.08, 0.8), vu(0, 62, 0.2, 0.8), vu(0, 70, 0.32, 1.2, { kb: 220 })] }),
  khong: the('Giáng Côn', 'nen', { he: 1.5, giang: true, vung: [vu(0, 52, 0.3, 1, { choang: 0.7 })] }),
  xuong: the('Quét Gốc', 'quet', { he: 1.3, vung: [vu(44, 40, 0.14, 0.9, { choang: 0.9 }), vu(-44, 40, 0.14, 0.9, { choang: 0.9 })] }),
});

const giong = { daiDao: 'mac', noThan: 'noLien', songPhu: 'riu', khanRan: 'day', danBauAm: 'sao', conTamKhuc: 'gayTre' };
for (const [m, c] of Object.entries(giong)) for (const bang of [IK.Hero.DANG, IK.Hero.CHAY, IK.DAI_VK]) bang[m] = bang[c] || bang.guom;
Object.assign(IK.VE_VK, {
  daiDao: ({ day, da: d, tua, sang }) => { day(-20, 24, 1.9, 1.9, '#5a2c1c'); day(22, 27, 4, 4, '#e8c547'); d([[27, -5], [52, -9], [60, -1], [50, 7], [27, 5]], '#8a96b0'); d([[30, -3], [50, -6], [55, -2], [30, 0]], sang || '#e0ecff'); d([[40, 6], [44, 12], [48, 6]], '#e8c547'); tua(-18, '#d8342c'); },
  noThan: ({ B, P, day, s }) => { day(-8, 22, 3, 2.4, '#7a5028'); day(20, 24, 3.4, 3.4, '#e8c547'); const k = s.keo || 0; for (const q of [-1, 1]) B.xuong(...P(20), ...P(14, q * 13), 2.4, 1.4, '#e8c547').xuong(...P(14, q * 13), ...P(6 - k * 8, 0), 0.5, 0.5, '#fff8e0'); day(8, 30, 0.9, 0.9, '#f0f4ff', 0, -3); day(8, 30, 0.9, 0.9, '#f0f4ff', 0, 3); },
  songPhu: ({ day, da: d, sang }) => { day(-10, 18, 1.8, 1.8, '#4a2c1c'); d([[14, -3], [24, -12], [30, -4], [24, 0]], '#98a8c0'); d([[14, 3], [24, 12], [30, 4], [24, 0]], '#98a8c0'); d([[22, -10], [28, -4], [24, -3]], sang || '#f0f8ff'); day(-12, -9, 2.6, 2.6, '#c0342c'); },
  khanRan: ({ B, P, day, t }) => { day(-3, 4, 2.6, 2.6, '#e8e0d0'); let p = P(4); for (let i = 1; i <= 7; i++) { const q = P(4 + i * 5.4, Math.sin(i * 0.9 - t * 9) * 5); B.xuong(p[0], p[1], q[0], q[1], 3, 2.8, i % 2 ? '#282830' : '#f4f0e8'); p = q; } },
  danBauAm: ({ B, P, day, da: d, t }) => { day(-12, 34, 3.6, 3, '#5a3020'); day(-12, 34, 0.5, 0.5, '#f4f0e0', 0, -4); B.xuong(...P(30, -3), ...P(36, -14), 1.2, 0.8, '#e8c547'); const a = P(36, -15); B.elip(a[0], a[1], 3.4, 3.4, '#c87830'); d([[-12, -4], [-16, 0], [-12, 4]], '#e8c547'); const s2 = P(10 + (t * 30) % 20, -8); B.elip(s2[0], s2[1], 1.4, 1.4, '#c8f0ff'); },
  conTamKhuc: ({ B, P, day, t }) => { day(-8, 12, 2.2, 2.2, '#8a3424'); const a = P(17, Math.sin(t * 7) * 5), b = P(34, -Math.sin(t * 7) * 6), c = P(50, Math.sin(t * 7 + 2) * 8); B.xuong(...P(12), ...a, 0.6, 0.6, '#c8c8d0').xuong(...a, ...P(30, -Math.sin(t * 7) * 3), 2.2, 2.2, '#8a3424').xuong(...P(30, -Math.sin(t * 7) * 3), ...b, 0.6, 0.6, '#c8c8d0').xuong(...b, ...c, 2.2, 2.2, '#8a3424').elip(c[0], c[1], 2.6, 2.6, '#e8c547'); },
});
const moTaCu = IK.moTaThe;
const TEN = { tu: 'GIỮ ĐÁNH rồi thả', ne: 'NÉ rồi ĐÁNH', khong: 'NHẢY rồi ĐÁNH', chay: 'Chạy + ĐÁNH', len: 'LÊN + ĐÁNH', xuong: 'XUỐNG + ĐÁNH' };
IK.moTaThe = (v) => { const e = moTaCu(v); if (e) e.textContent = Object.entries(v.the).map(([k, t]) => `${TEN[k]}: ${t.ten}`).join(' · '); return e; };

// tụ lực: giữ nút đánh, đủ lâu thì sáng, thả ra là đánh. Gọi mỗi khung hình từ player.js.
IK.tuLuc = (P, dt) => {
  const t = P.vk?.the?.tu;
  if (!t) { P.tu = 0; return; }
  if (G.giu.danh && P.bat <= 0) {
    const truoc = P.tu || 0;
    P.tu = truoc + dt;
    if (truoc < 0.6 && P.tu >= 0.6) { IK.Am.keu(880, 0.18, 'triangle', 0.12, 1.6); IK.vong(P.x, P.y - 18, IK.BAC[P.vk.bac].mau, 30, 4, 0.3); }
    if (P.tu > 0.2 && Math.random() < dt * (P.tu >= 0.6 ? 40 : 14)) IK.hat('sao', P.x + IK.rnd(-16, 16), P.y - IK.rnd(0, 34), IK.BAC[P.vk.bac].mau, 1, 30, 0.35, -PI / 2, 0.6);
  } else {
    if (P.tu >= 0.6 && P.bat <= 0 && P.ne <= 0) IK.raThe(P, 'tu');
    P.tu = 0;
  }
};
})();
