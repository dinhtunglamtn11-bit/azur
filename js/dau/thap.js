// Leo tháp: 10 tầng liền, máu giữ nguyên sang tầng sau, thắng mỗi tầng được chọn 1 trong 3 phần thưởng.
// Trạng thái một lượt leo: { ta, hat, tang (0-9), wound, them: { mã lá: số bản thêm }, bua: [mã bùa], thuong: [...] | null }
export const SO_TANG = 10;
export const HOI_SAU_TANG = 5; // máu hồi sau mỗi tầng
export const HOI_NGHI = 8; // máu hồi thêm khi chọn nghỉ ngơi
export const BUA = [
  { ma: 'binhmau', ten: 'Bình Máu Tiên', moTa: '+4 máu tối đa', phe: { mau: 4 } },
  { ma: 'tuithu', ten: 'Túi Thư Không Đáy', moTa: 'Mỗi vòng rút tới 6 lá', phe: { rut: 6 } },
  { ma: 'xxthieng', ten: 'Xúc Xắc Thiêng', moTa: 'Mỗi vòng 1 xúc xắc tự lên mặt mạnh', phe: { xxManh: 1 } },
  { ma: 'khiendong', ten: 'Khiên Đồng Cổ', moTa: 'Mỗi vòng tướng của bạn được giảm 1 sát thương đầu tiên', phe: { giap: 1 } },
  { ma: 'canhsen', ten: 'Cánh Sen Hồi Xuân', moTa: 'Cuối mỗi vòng tướng của bạn hồi 1 máu', phe: { hoiTuong: 1 } },
  { ma: 'hoton', ten: 'Tượng Núi Hộ Thân', moTa: 'Vào trận có sẵn 1 Sơn Tinh trên sân', phe: { san: ['Son Tinh'] } },
  { ma: 'anthanh', ten: 'Ấn Thần Thánh', moTa: 'Đổi 2 xúc xắc thành xúc xắc Thần Thánh (sức mạnh: +2 công)', xx: 'D' },
  { ma: 'donghocat', ten: 'Đồng Hồ Cát', moTa: 'Đổi 2 xúc xắc thành xúc xắc Thời Gian (sức mạnh: gỡ 1 kiệt sức)', xx: 'T' },
  { ma: 'cobinh', ten: 'Cờ Lệnh Xuất Quân', moTa: 'Vào trận có sẵn lá riêng của tướng trên bàn phép', rieng: true },
];
export const rieng = { trung: 'Summon Iron Rhino', anh: 'Summon Silver Snake', nhat: 'Summon Blue Jaguar', han: 'Fear', phap: 'Summon Seaside Raven', nghe: 'Summon Masked Wolf', viet: 'Trong Dong' };
const CO_SAN = { han: 'Summon Blood Puppet' }; // lá riêng của bộ Hàn là phép hành động, thay bằng phép đặt sẵn
const LUAT = [{ nuiLua: 1 }, { suongMu: 1 }, { thieng: 1 }, { thuyTrieu: 1 }, { trangTron: 2 }, { sanHep: 4 }];
const ngau = (hat) => { let s = (hat % 2147483646) || 1; for (let i = 0; i < 3; i++) s = (s * 48271) % 2147483647; return { rnd: () => (s = (s * 48271) % 2147483647) / 2147483647 }; };
const lay = (r, a) => a[Math.floor(r.rnd() * a.length)];
// đối thủ của tầng: suy từ hạt giống của lượt leo nên xem trước hay chơi lại đều ra như nhau
export function tangCua(t, tang = t.tang) {
  const r = ngau(t.hat + tang * 7919), bo = ['trung', 'anh', 'nhat', 'han', 'phap', 'nghe', 'viet'].filter((b) => b !== t.ta);
  const thuTu = bo.map((b, i) => [ngau(t.hat + i * 131).rnd(), b]).sort((a, b) => a[0] - b[0]).map((x) => x[1]); // 6 bộ xoay vòng, không gặp trùng liền nhau
  const k = [0, 1, 2, 3, null, 4, 5, 0, 1, null][tang], b = k === null ? null : thuTu[k];
  if (tang === 4) return { quai: lay(r, ['ngutinh', 'moctinh', 'chantinh']), mau: -18, cap: 0, san: 'longcung' };
  if (tang === 9) return { trum: lay(r, [[7, 4], [8, 5]]), mau: 0, cap: 3 };
  const cap = [0, 1, 1, 1, 0, 2, 2, 2, 3][tang], mau = [-6, -5, -3, -1, 0, -2, -1, 0, 0][tang];
  return { bo: b, cap, mau, chung: tang === 3 || tang === 6 || tang === 8 ? lay(r, LUAT) : {}, tc: lay(r, ['canbang', 'tancong', 'phongthu', 'kiemsoat', 'tichluy']) };
}
// xúc xắc và lá của lượt leo
export function xucXac(t, XX_BO) { let x = XX_BO[t.ta].map((l) => l.repeat(5)).join(''); for (const m of t.bua) { const b = BUA.find((y) => y.ma === m); if (b?.xx) { const i = x.indexOf(XX_BO[t.ta][0]), j = x.lastIndexOf(XX_BO[t.ta][1]); x = [...x].map((c, n) => (n === i || n === j ? b.xx : c)).join(''); } } return x; }
export const boBai = (t, du, LA, tenGoc) => { const k = Object.fromEntries(du[t.ta].map(tenGoc).filter((x) => LA[x]).map((x) => [x, 3])); for (const [x, n] of Object.entries(t.them)) k[x] = (k[x] ?? 0) + n; return k; };
const traDuoc = (gia, loai) => gia.split(' ').filter((x) => x && !/b$/.test(x)).every((x) => x.split('|').some((o) => loai.has(o[0])));
export function mauToiDa(t, du, mauCanBang) { return du[t.ta].find((x) => x.loai === 'Tướng').mau + (mauCanBang?.[t.ta] ?? 0) + t.bua.reduce((s, m) => s + (BUA.find((b) => b.ma === m)?.phe?.mau ?? 0), 0); }
// 3 phần thưởng: tầng 3, 5, 8 là bùa, các tầng khác là lá bài (nhận 2 bản)
export function phanThuong(t, du, LA, tenGoc, XX_BO) {
  const r = ngau(t.hat + 555 + t.tang * 3571), ra = [];
  if ([2, 4, 7].includes(t.tang)) { const ds = BUA.filter((b) => !t.bua.includes(b.ma)); while (ra.length < 3 && ds.length) ra.push({ bua: ds.splice(Math.floor(r.rnd() * ds.length), 1)[0].ma }); return ra; }
  const loai = new Set(xucXac(t, XX_BO)), cua = new Set(du[t.ta].map(tenGoc));
  const ds = ['trung', 'anh', 'nhat', 'han', 'phap', 'nghe', 'viet', 'tiepvien'].flatMap((b) => du[b]).filter((x) => { const k = tenGoc(x); return LA[k] && !cua.has(k) && !/lá riêng/.test(x.loai) && traDuoc(LA[k].g, loai) && traDuoc(LA[k].kg ?? '', loai) && !(t.them[k] >= 4); });
  // ưu tiên lá tiếp viện của chính bộ mình ở lần đầu
  const tv = du.tiepvien.find((x) => x.nguon === t.ta); if (tv && !t.them[tenGoc(tv)] && t.tang <= 3) { ra.push({ la: tenGoc(tv) }); }
  while (ra.length < 3 && ds.length) { const x = ds.splice(Math.floor(r.rnd() * ds.length), 1)[0], k = tenGoc(x); if (!ra.some((y) => y.la === k)) ra.push({ la: k }); }
  return ra;
}
// cấu hình máy luật cho tầng đang đứng
export function cauHinhTang(t, { du, LA, tenGoc, XX_BO, mauCanBang = null, CHUONG, cauHinhMan }) {
  const g = tangCua(t), phe0 = { mau: mauCanBang?.[t.ta] ?? 0, vetThuong: t.wound, san: [], phep: [] };
  for (const m of t.bua) { const b = BUA.find((x) => x.ma === m); if (!b) continue; for (const [k, v] of Object.entries(b.phe ?? {})) { if (Array.isArray(v)) phe0[k].push(...v); else phe0[k] = k === 'rut' ? v : (phe0[k] ?? 0) + v; } if (b.rieng) phe0.phep.push(CO_SAN[t.ta] ?? rieng[t.ta]); }
  const chinh = { bai: [boBai(t, du, LA, tenGoc), null], xxRieng: [xucXac(t, XX_BO), null] };
  if (g.quai) return { ...chinh, bo: [t.ta, g.quai], quai: true, phe: [phe0, { mau: g.mau }], chung: {} };
  if (g.trum) { const c = cauHinhMan(CHUONG[g.trum[0]].man[g.trum[1]], t.ta, { LA, tenGoc, du, mauCanBang }); return { ...chinh, bo: c.bo, phe: [phe0, c.phe[1]], chung: c.chung, bai: [chinh.bai[0], c.bai[1]] }; }
  return { ...chinh, bo: [t.ta, g.bo], phe: [phe0, { mau: g.mau + (mauCanBang?.[g.bo] ?? 0) }], chung: g.chung };
}
export const leoMoi = (ta, hat) => ({ ta, hat, tang: 0, wound: 0, them: {}, bua: [], thuong: null });
// thắng tầng: hồi máu, bày phần thưởng. nhan: chọn phần thưởng thứ i, hoặc -1 để nghỉ ngơi
export function thangTang(t, conWound, dulieu) { const m = { ...t, wound: Math.max(0, conWound - HOI_SAU_TANG) }; if (t.tang >= SO_TANG - 1) return { ...m, xong: true, thuong: null }; return { ...m, thuong: phanThuong(t, dulieu.du, dulieu.LA, dulieu.tenGoc, dulieu.XX_BO) }; }
export function nhanThuong(t, i) {
  const m = { ...t, them: { ...t.them }, bua: [...t.bua], tang: t.tang + 1, thuong: null }, x = t.thuong?.[i];
  if (!x) m.wound = Math.max(0, m.wound - HOI_NGHI);
  else if (x.la) m.them[x.la] = (m.them[x.la] ?? 0) + 2; else m.bua.push(x.bua);
  return m;
}
