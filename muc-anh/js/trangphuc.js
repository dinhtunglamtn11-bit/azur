(() => {
'use strict';
// ---------- 8 trang phục mới: mỗi bộ một món đeo riêng, chỉ để đẹp ----------
const IK = window.IK;
const tp = (ten, gia, ao, ao2, khan, vien, ve) => IK.TRANG_PHUC.push({ ten, gia, mau: { ao, ao2, khan, vien }, ve });
tp('Áo tơi đi mưa', 400, '#8a7a3a', '#5a4e22', '#c8b860', '#e0d080', (B, x, y) => { for (let i = 0; i < 6; i++) B.xuong(x - 2 - i * 2, y - 4, x - 6 - i * 4, y + 18 + (i % 2) * 4, 2.4, 0.8, i % 2 ? '#a89848' : '#7a6a2a'); });
tp('Yếm đào trẩy hội', 500, '#e86888', '#a83c60', '#70c8a0', '#ffe0e8', (B, x, y, t) => { for (let i = 0; i < 3; i++) { const q = (t * 0.5 + i / 3) % 1; B.elip(x - 8 - q * 26, y - 14 + q * 30, 2.4, 1.8, '#ffb0c8'); } });
tp('Giáp đồng Đông Sơn', 900, '#8a6a30', '#5a4418', '#3a8a78', '#e8c060', (B, x, y) => { B.elip(x - 12, y + 4, 9, 9, '#a88038').elip(x - 12, y + 4, 6, 6, '#e8c060').elip(x - 12, y + 4, 2.4, 2.4, '#5a4418'); for (const d of [-3, 3]) B.xuong(x + 2 + d, y - 22, x - 4 + d * 3, y - 36, 1.6, 0.6, '#f0e8d0'); });
tp('Đồ ông Táo', 600, '#d83820', '#901808', '#201818', '#ffc040', (B, x, y, t) => { B.elip(x - 17, y + 10 + Math.sin(t * 4) * 2, 8, 5, '#e86030').da([[x - 24, y + 10], [x - 32, y + 4], [x - 31, y + 16]], '#e86030').diem(x - 13, y + 8, '#201008', 2, 2).xuong(x - 9, y - 24, x + 13, y - 24, 2, 2, '#201818'); });
tp('Áo trăng rằm', 700, '#e8e4c8', '#a8a488', '#6878c8', '#fff8c0', (B, x, y, t) => { for (let i = 0; i < 2; i++) { const a = t * 1.6 + i * 3.14; B.elip(x + Math.cos(a) * 22, y - 6 + Math.sin(a) * 16, 3, 3, '#fff4a0'); } B.elip(x + 2, y - 30, 6, 6, '#fff8c0').elip(x + 5, y - 32, 5, 5, '#6878c8'); });
tp('Áo cờ lau', 700, '#4a7a3a', '#2c4c22', '#f0ecd8', '#b8e080', (B, x, y, t) => { B.xuong(x - 9, y + 14, x - 15, y - 34, 1.6, 1.2, '#8a7a40'); for (let i = 0; i < 4; i++) B.xuong(x - 15, y - 34 + i * 3, x - 27 - i * 2, y - 36 + i * 4 + Math.sin(t * 5 + i) * 2, 2.4, 0.6, '#f0ecd8'); });
tp('Áo chàm Tây Bắc', 800, '#283878', '#141e48', '#c83848', '#40c0b0', (B, x, y) => { B.elip(x - 13, y + 8, 8, 10, '#8a5a30'); for (let i = -1; i < 2; i++) B.xuong(x - 20, y + 8 + i * 5, x - 6, y + 8 + i * 5, 1.4, 1.4, '#c89858'); for (let i = 0; i < 5; i++) B.elip(x - 6 + i * 4, y - 2 + (i % 2) * 2, 1.6, 1.6, '#e8e8f0'); });
tp('Hoàng bào giấy điệp', 2000, '#e8b820', '#a87808', '#c02818', '#fff0a0', (B, x, y, t) => { const q = Math.sin(t * 3) * 3; B.da([[x - 4, y], [x - 24, y + 4 + q], [x - 22, y + 26 - q], [x - 2, y + 14]], '#c02818').xuong(x - 23, y + 6 + q, x - 21, y + 24 - q, 1.4, 1.4, '#ffe060').da([[x - 6, y - 22], [x - 4, y - 31], [x + 1, y - 26], [x + 4, y - 34], [x + 7, y - 26], [x + 12, y - 31], [x + 13, y - 22]], '#ffe060'); });
for (const h of IK.HON) {
  const cu = IK.VE_DAU_AN[h.id];
  IK.VE_DAU_AN[h.id] = (B, hx, hy, vx, vy, t, bay) => { IK.TRANG_PHUC[IK.Save.d.trangPhuc]?.ve?.(B, vx, vy, t); cu?.(B, hx, hy, vx, vy, t, bay); };
}
})();
