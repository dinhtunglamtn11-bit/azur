// Máy luật đấu thẻ (theo Ashes Reborn, chữ kĩ năng lấy từ file Excel). Không đụng màn hình.
// Cách dùng: const van = taoVan(cauHinh); let r = van.chay.next(); r.value là câu hỏi cần người chơi trả lời;
// gọi van.chay.next(đápÁn) để đi tiếp. Đáp án: chỉ số trong r.value.ds (hoặc mảng chỉ số nếu r.value.nhieu).
// Công, máu, hồi phục, số ô đọc từ file dữ liệu the-<bộ>-thongtin.js. Giá xúc xắc nằm trong bảng LA bên dưới.

export const TEN_XX = { N: 'Tự Nhiên', H: 'Mê Hoặc', E: 'Lễ Nghi', I: 'Ảo Ảnh', S: 'Đồng Cảm', T: 'Thời Gian', D: 'Thần Thánh' };
export const TEN_MAT = { p: 'mặt mạnh', c: 'mặt lớp', b: 'cơ bản' };
// Cộng trừ máu Tướng để 7 bộ ngang sức hơn (đo bằng can_bo.mjs). Bật "Luật gốc" thì không dùng. Số liệu lá vẫn giữ đúng Excel.
export const MAU_CAN_BANG = { trung: -4, anh: 5, nhat: -2, han: 2, phap: 3, nghe: 0, viet: -4 };
export const XX_BO = { trung: ['N', 'E'], anh: ['N', 'H'], nhat: ['N', 'I'], han: ['H', 'E'], phap: ['H', 'I'], nghe: ['E', 'I'], viet: ['T', 'S'] };

// ---------- bảng lá: loại, giá chơi (g), hành động chơi (hd: 'c' chính, 'p' phụ, 'r' phản ứng) ----------
// ready: kh = hành động kích hoạt, kg = giá kích hoạt. Giá: 'Nc' lớp, 'Np' mạnh, '2b' cơ bản, 'Hc|Sc' một trong hai.
const A = (g, hd = 'c') => ({ t: 'dongminh', g, hd });
const P = (g, hd = 'c') => ({ t: 'phep', g, hd });
const S = (g, hd, kh, kg) => ({ t: 'sanphep', g, hd, kh, kg });
const G = (g, hd) => ({ t: 'gan', g, hd });
const R = (g) => ({ t: 'phanung', g, hd: 'r' });
export const LA = {
  'Expand Energy': P('1b'), 'Strengthen': S('Nc Ec', 'c', 'p', ''), 'Cover': R('Np'), 'Chant of Revenge': S('Ec', 'p', 'p', ''),
  'Summon Iron Rhino': S('Nc', 'c', 'c', '6b'), 'Anchornaut': A('1b'), 'Iron Worker': A('2b'), 'Hammer Knight': A('Ep Nc 1b'),
  'One Hundred Blades': P('2b'), 'Close Combat': P('Np'),
  'Call Upon the Realms': P(''), 'Summon Silver Snake': S('', 'c', 'c', 'Hp Np'), 'Refresh': P('Hc 1b'), 'Empower': S('1b', 'p', 'c', 'Nc|Sc'),
  'Hypnotize': S('', 'c', 'p', 'Hc Hc'), 'Open Memories': P('Hc 1b'), 'Molten Gold': P('Nc Nc'), 'Transfer': P('Hc 1b'), 'Golden Veil': R('Hp'),
  'Summon Gilder': S('Hc', 'c', 'c', 'Nc'),
  'Shifting Mist': S('Ic', 'c', 'p', ''), 'Summon Mist Spirit': S('', 'c', 'c', 'Ic'), 'Summon Blue Jaguar': S('', 'c', 'c', '2b'),
  'Reflections in the Water': G('Ic|Tc', 'p'), 'Mist Typhoon': P('Ic Nc'), 'Out of the Mist': P('Ip Np', 'p'), 'Root Armor': G('Nc', 'p'),
  'Steady Gaze': P('Ic Ic'), 'Massive Growth': G('Nc 1b', 'c'), 'Summon Butterfly Monk': S('', 'c', 'c', 'Np'),
  'Fear': P('1b'), 'Blood Transfer': S('', 'c', 'p', 'Hc Ec'), 'Summon Blood Puppet': S('', 'c', 'c', 'Ec'), 'Cut the Strings': S('', 'c', 'c', 'Ec 1b'),
  'Undying Heart': G('Hc', 'p'), 'Redirect': R('Hp'), 'Final Cry': R('Ep'), 'Blood Archer': A('Ep Hc 1b'), 'Living Doll': A('Ec Hc|Sc'), 'Blood Shaman': A('Ec'),
  'Purge': S('', 'c', 'c', 'Hc'), 'Abundance': S('Ic', 'c', 'c', ''), 'Summon Three-Eyed Owl': S('', 'c', 'c', 'Hc'), 'Summon Seaside Raven': S('', 'c', 'c', '3b'),
  'Hidden Power': P('Ic'), 'Seal': P('Hc Ic'), 'Strange Copy': R('Ip|Sp'), 'Sympathy Pain': R('Hp|Sp'), 'Rose Fire Dancer': A('Ic 1b'), 'Enchanted Violinist': A('Hc'),
  'Small Sacrifice': S('', 'c', 'c', 'Ec'), 'Summon Masked Wolf': S('1b', 'p', 'p', 'Ic'), 'Summon False Demon': S('', 'c', 'c', 'Ic 1b'),
  'Sleight of Hand': P('Ip 1b'), 'Bound Soul': P('Ec'), 'Resummon': S('', 'c', 'c', 'Ec Ic'), 'Summon Sleeping Widows': R('Ec Ec'),
  // ---- bản mở rộng: bộ 7 Lạc Hồng ----
  'Trong Dong': S('1b', 'p', 'p', 'Sc'), 'Thanh Giong': A('Tp Sc'), 'Boc Trung': S('', 'c', 'c', 'Tc'), 'Son Tinh': A('Sc 1b'), 'Chu Cuoi': A('Sc'),
  'No Than': R('Tc Sc'), 'Thuy Tinh': P('Tc 1b'), 'Tu Thuc': P('Tp 1b'), 'Khanh Da': S('', 'c', 'p', 'Tc'), 'Banh Chung': P('Sc'),
  // ---- bản mở rộng: lá tiếp viện của 6 bộ cũ ----
  'Dai Thanh': A('Np Ec 1b'), 'Robin Hood': A('Nc Hc'), 'Momotaro': A('Ic 1b'), 'Ho Gia': A('Ep Hc'), 'Ga Trong': A('Ic'), 'Hai Dang': S('Ic', 'p', 'p', ''),
  'Shadow Strike': R('Ip'), 'Fade Away': G('Ic', 'c'), 'Stormwind Sniper': A('Ec Ic'),
};
const PHU_GAN = { 'Root Armor': { mau: 1 }, 'Undying Heart': { mau: 1, hoi: 1 }, 'Massive Growth': { cong: 4, mau: 4 } };
const FLEETING = ['Reflections in the Water', 'Massive Growth'];
const SPELL_GUARD = ['Massive Growth', 'Summon Silver Snake'];
// kĩ năng in trên đơn vị; true = vẫn hoạt động khi kiệt sức
const KN = {
  'Anchornaut': { throw: false }, 'Iron Worker': { overtime: true }, 'Hammer Knight': { aftershock: false, alert: false },
  'Blood Archer': { bloodshot: false }, 'Living Doll': { painlink: false }, 'Blood Shaman': { bloodritual: true },
  'Rose Fire Dancer': { distract: false }, 'Enchanted Violinist': { song: false }, 'Stormwind Sniper': { ambush: false, concealed: false },
  'Iron Rhino': { gigantic: false, overkill: false }, 'Gilder': { unitguard: false, inheritance: true },
  'Silver Snake': { consume: true, congX: true }, 'Blue Jaguar': { gaze: false }, 'Mist Spirit': {},
  'Butterfly Monk': { unitguard: false, mend: true }, 'Blood Puppet': { cursed: false, selfinflict: false },
  'Three-Eyed Owl': { peer: false, memorydrain: false }, 'Seaside Raven': { prey: false, quickstrike: false },
  'Masked Wolf': {}, 'Sleeping Widow': {}, 'False Demon': { nightmare: false },
  'Thanh Giong': { londan: true }, 'Son Tinh': { unitguard: false, alert: false }, 'Chu Cuoi': { ladathan: false }, 'Rong Con': { khithe: true }, 'Trung Rong': { batdong: true, no: true }, 'Chim Lac': { theodan: true },
  'Dai Thanh': { candauvan: false }, 'Robin Hood': { cuop: false }, 'Momotaro': { donglong: true }, 'Ho Gia': { unitguard: false, mend: true }, 'Ga Trong': { gaysang: false },
  'Nguoi Cam Den': { batdong: true }, 'An Do': { batdong: true, an: true, ando: true }, 'An Xanh': { batdong: true, an: true, anxanh: true }, 'An Vang': { batdong: true, an: true, anvang: true },
  'Phan Than': {}, 'Manh Gio': { unitguard: false }, 'Ca Con': {}, 'Re Quai': { unitguard: false },
};
export const AN = ['An Do', 'An Xanh', 'An Vang'];
// bảng chiêu của quái khổng lồ (tên, mô tả cho màn hình; phần chạy ở CHIEU bên dưới)
export const CHIEU_QUAI = {
  quay: ['Quẫy Đuôi', '2 sát thương lên đơn vị khỏe nhất của bạn (không có quân thì lên tướng)'], song: ['Sóng Thần', 'đặt 1 kiệt sức lên 2 đơn vị khỏe nhất, 1 sát thương lên tướng'],
  nuot: ['Nuốt Chửng', 'hạ đơn vị yếu nhất của bạn và hồi 2 máu (không có quân thì 3 sát thương lên tướng)'], cacon: ['Gọi Bầy', 'gọi 2 Cá Con Răng Nhọn'],
  bay: ['Cả Bầy Lao Vào', '1 sát thương lên tướng, thêm 1 cho mỗi quân của quái'], resiet: ['Rễ Siết', '1 sát thương và 1 kiệt sức lên đơn vị khỏe nhất (không có quân thì 2 sát thương lên tướng)'],
  mocre: ['Mọc Rễ', 'gọi 2 Rễ Quái biết đỡ đòn'], hutnhua: ['Hút Nhựa', '2 sát thương lên tướng và hồi 2 máu'], baola: ['Bão Lá', '1 sát thương lên mỗi đơn vị của bạn'],
  quatcanh: ['Quật Cành', '3 sát thương lên đơn vị khỏe nhất (không có quân thì lên tướng)'], phunlua: ['Phun Lửa', '1 sát thương lên mỗi đơn vị của bạn và lên tướng'],
  quatduoi: ['Quật Đuôi', '3 sát thương lên đơn vị khỏe nhất (không có quân thì lên tướng)'], gam: ['Gầm Thét', 'chiêu gây sát thương kế tiếp mạnh thêm 2'], laodau: ['Lao Đầu', '3 sát thương lên tướng'],
};
export const GOI = {
  'Summon Iron Rhino': 'Iron Rhino', 'Summon Silver Snake': 'Silver Snake', 'Summon Gilder': 'Gilder', 'Summon Blue Jaguar': 'Blue Jaguar',
  'Summon Mist Spirit': 'Mist Spirit', 'Summon Butterfly Monk': 'Butterfly Monk', 'Summon Blood Puppet': 'Blood Puppet',
  'Summon Three-Eyed Owl': 'Three-Eyed Owl', 'Summon Seaside Raven': 'Seaside Raven', 'Summon Masked Wolf': 'Masked Wolf',
  'Summon False Demon': 'False Demon', 'Summon Sleeping Widows': 'Sleeping Widow', 'Trong Dong': 'Chim Lac', 'Boc Trung': 'Trung Rong',
};
const SO_GOI = {
  'Iron Rhino': 1, 'Silver Snake': 1, 'Gilder': 2, 'Blue Jaguar': 2, 'Mist Spirit': 10, 'Butterfly Monk': 2, 'Blood Puppet': 5,
  'Three-Eyed Owl': 2, 'Seaside Raven': 1, 'Masked Wolf': 5, 'False Demon': 2, 'Sleeping Widow': 6, 'Chim Lac': 6, 'Trung Rong': 3,
};
const GOI_KEM = { 'Trung Rong': { 'Rong Con': 3 } }; // quân đi kèm trong chồng gọi
export const TU_CHIEN = 10; // vòng bắt đầu Tử chiến
export const GOI_Y_TAY = {
  trung: ['Chant of Revenge', 'Hammer Knight', 'Iron Worker', 'Anchornaut', 'Strengthen'],
  anh: ['Summon Silver Snake', 'Summon Gilder', 'Open Memories', 'Empower', 'Call Upon the Realms'],
  nhat: ['Summon Blue Jaguar', 'Summon Mist Spirit', 'Summon Butterfly Monk', 'Shifting Mist', 'Steady Gaze'],
  han: ['Summon Blood Puppet', 'Blood Transfer', 'Blood Archer', 'Living Doll', 'Undying Heart'],
  phap: ['Summon Seaside Raven', 'Summon Three-Eyed Owl', 'Abundance', 'Rose Fire Dancer', 'Purge'],
  nghe: ['Summon Masked Wolf', 'Summon False Demon', 'Small Sacrifice', 'Resummon', 'Summon Sleeping Widows'],
  viet: ['Trong Dong', 'Boc Trung', 'Thanh Giong', 'Khanh Da', 'Son Tinh'],
};

export const tenGoc = (t) => t.goc.split(' (')[0];
const khoDL = new WeakMap();
function docDL(du) {
  if (!khoDL.has(du)) { const m = {}; for (const k of Object.keys(du)) for (const t of du[k]) m[tenGoc(t)] = t; khoDL.set(du, m); }
  return khoDL.get(du);
}
// chép thế cờ của hai bên; lá bài không đổi trong ván nên dùng chung được
function chepNguoi(nguoi) {
  const xm = new Map();
  const ra = nguoi.map((p) => ({ ...p, pb: { ...p.pb }, rut: [...p.rut], tay: [...p.tay], boBai: [...p.boBai], loai: [...p.loai], conj: { ...p.conj },
    xx: p.xx.map((d) => { const e = { ...d }; xm.set(d, e); return e; }), phep: p.phep.map((s) => ({ k: s.k, ban: s.ban.map((b) => ({ ...b })) })) }));
  ra.forEach((p, i) => { p.san = nguoi[i].san.map((u) => ({ ...u, gan: [...u.gan], charm: u.charm.map((d) => xm.get(d)), banSao: u.banSao && { ...u.banSao } })); });
  return ra;
}
class HetVan { }
class BiHuy { }

// cấu hình thêm:
//   bai: [null | { tênGốc: số bản }]  bộ bài riêng (30 lá) thay cho bộ mặc định
//   tayDau: [null | [5 tên gốc]]      5 lá đầu gợi ý riêng
//   xxRieng: [null | 'NNNNNEEEEE']    10 xúc xắc riêng
//   phe: [{ mau, san, phep, rut, xxManh, hoiTuong }]  ưu thế riêng của từng bên (dùng cho màn chơi)
//   chung: { nuiLua, suongMu, thieng, thuyTrieu, trangTron, sanHep }  luật chung của sàn đấu
//   phe[i].pha: [{ duoi, ten, kn, san, phep, chung, tuong, ... }]  trùm nhiều pha: máu còn từ `duoi` (tỉ lệ) thì sang pha; mỗi lần không mất máu quá ngưỡng
//   phe[i].kn: ['lua', 'me', 'ngung', 'goiphanthan', 'goimanh', 'lui']  chiêu tự ra của trùm; phe[i].vetThuong, giap: cho Leo tháp
//   mucTieu: { loai: 'tru' | 'baove' | 'phaan' | 'theco', vong }  cách thắng riêng của người chơi 0
//   theCo: thế cờ bày sẵn (xem baySan), theCo.hd: số hành động { c, p } của lượt đó;  quai: true nếu bên 1 là quái khổng lồ (không bài, không xúc xắc)
//   tu: thế cờ đã chụp, ván sẽ đi tiếp từ đó; im: true = không ghi nhật ký, sự kiện (cho máy tính thử)
export function taoVan(cauHinh) {
  const { bo, du, hat = Date.now() % 2147483646 + 1, chonTay = [true, true], tenNguoi = ['Người 1', 'Người 2'],
    bai = [null, null], tayDau = [null, null], xxRieng = [null, null], phe = [{}, {}], chung = {}, mucTieu = null, theCo = null, quai = false, tu = null, im = false } = cauHinh;
  let seed = tu ? tu.seed : (hat % 2147483646) || 1;
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const xao = (a) => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  let idSau = tu ? tu.idSau : 1;
  const DL = docDL(du); // tên gốc -> dữ liệu lá (tên Việt, công, máu...)
  const ten = (k) => DL[k]?.ten ?? k;

  const st = { vong: 0, dau: 0, luot: 0, xong: false, thang: null, nguoi: [], nhatKy: [], suKien: [], pha: 'chuanbi', hd: null, soLuot: 0, ha: [0, 0], chung: { ...(tu ? tu.chung : chung) }, mucTieu }; // ha: số đơn vị địch mỗi bên đã làm rơi
  const ghi = (s) => { if (im) return; st.nhatKy.push(s); if (st.nhatKy.length > 300) st.nhatKy.shift(); };
  const bao = (e) => { if (im) return; st.suKien.push(e); if (st.suKien.length > 400) st.suKien.shift(); };
  const doi = (i) => 1 - i;

  if (tu) Object.assign(st, { vong: tu.vong, dau: tu.dau, soLuot: tu.soLuot, dauVongTruoc: tu.dauVongTruoc, nguoi: chepNguoi(tu.nguoi) });
  else st.nguoi = bo.map((b, i) => {
    const ds = du[b], tuong = ds.find((t) => t.loai === 'Tướng');
    const la = [];
    const kieu = bai[i] ?? Object.fromEntries(ds.filter((t) => t !== tuong && LA[tenGoc(t)]).map((t) => [tenGoc(t), 3]));
    for (const [k, so] of Object.entries(kieu)) for (let n = 0; n < so; n++) la.push({ id: idSau++, k, chu: i });
    const conj = {};
    for (const k of Object.keys(kieu)) if (GOI[k]) { conj[GOI[k]] = SO_GOI[GOI[k]]; Object.assign(conj, GOI_KEM[GOI[k]]); }
    const xx = [];
    if (XX_BO[b]) for (let n = 0; n < 10; n++) xx.push({ id: idSau++, chu: i, loai: xxRieng[i]?.[n] ?? XX_BO[b][n < 5 ? 0 : 1], mat: 'b', kho: 'dung' });
    return {
      i, bo: b, pb: { id: 'pb' + i, k: tenGoc(tuong), wound: phe[i]?.vetThuong ?? 0, exh: 0, guard: false, mau: tuong.mau + (phe[i]?.mau ?? 0) },
      oSan: chung.sanHep ? Math.min(chung.sanHep, tuong.oSanDau) : tuong.oSanDau, oPhep: tuong.oPhep, rut: xao(la), tay: [], boBai: [], loai: [], san: [], phep: [], conj, xx,
      daPhanUng: false, daJessa: false, ...(phe[i]?.pha ? { pha: 0 } : {}), ...(phe[i]?.giap ? { giap: phe[i].giap } : {}), ...(quai && i === 1 ? { chieu: null, daDi: 0, gam: 0 } : {}),
    };
  });

  // ---------- tra cứu ----------
  const moiDV = () => [...st.nguoi[0].san, ...st.nguoi[1].san];
  const timDV = (id) => moiDV().find((u) => u.id === id);
  const conSan = (u) => !!u && st.nguoi[u.dk].san.includes(u);
  const khoaDV = (u) => u.banSao?.k ?? u.k;
  const tenDV = (u) => ten(u.banSao?.k ?? u.k);
  const matKN = (u) => u.gan.some((g) => g.k === 'Reflections in the Water');
  const co = (u, kn) => {
    if (matKN(u)) return false;
    if (kn === 'armored') return u.gan.some((g) => g.k === 'Root Armor');
    if (kn === 'undying') return u.gan.some((g) => g.k === 'Undying Heart');
    const d = KN[khoaDV(u)];
    if (!d || !(kn in d)) return false;
    return d[kn] || u.exh === 0;
  };
  const phu = (u, f) => u.gan.reduce((s, g) => s + (PHU_GAN[g.k]?.[f] ?? 0), 0);
  const goc = (u, f) => { if (u.banSao) return u.banSao[f]; const d = DL[u.k]; const v = f === 'hoi' ? d.hoiPhuc : d[f]; return v === 'X' ? (co(u, 'congX') ? u.status : 0) : (v ?? 0); };
  // ---- bản mở rộng: chỉ số thay đổi theo từ khóa, theo sàn đấu ----
  const batDong = (u) => !!KN[khoaDV(u)]?.batdong; // ấn, trứng, người cầm đèn: không đánh, chặn, đỡ, phản đòn
  const conAn = (i) => st.nguoi[i].san.some((u) => AN.includes(u.k));
  function congSan() { // luật sàn cộng trừ công của mọi quân
    let n = 0; const c = st.chung;
    if (c.thuyTrieu) n += st.vong % 2 ? -1 : 1;
    if (c.trangTron && st.vong % 3 === 0) n += c.trangTron;
    return n;
  }
  function congThem(u) {
    if (batDong(u)) return 0;
    let n = congSan(); const d = KN[khoaDV(u)];
    if (d?.londan && co(u, 'londan')) n += Math.min(3, u.status);
    if (d?.khithe && co(u, 'khithe') && u.status) n += 1;
    if (d?.theodan && co(u, 'theodan') && st.nguoi[u.dk].san.some((x) => x !== u && khoaDV(x) === 'Chim Lac')) n += 1;
    if (d?.donglong && co(u, 'donglong') && st.nguoi[u.dk].san.length > 2) n += 1;
    if (st.nguoi[u.dk].san.some((x) => x.k === 'An Do')) n += 1;
    return n;
  }
  const cong = (u) => Math.max(0, goc(u, 'cong') + phu(u, 'cong') + u.them - u.charm.length + congThem(u));
  const mau = (u) => goc(u, 'mau') + phu(u, 'mau') + (khoaDV(u) === 'Thanh Giong' && co(u, 'londan') ? Math.min(3, u.status) : 0);
  const hoi = (u) => goc(u, 'hoi') + phu(u, 'hoi');
  const moTaDV = (u) => `${tenDV(u)} (${cong(u)}/${mau(u) - u.wound})`;

  // ---------- hỏi người chơi ----------
  function* hoiCau(nguoi, chu, ds, them = {}) { const i = yield { nguoi, chu, ds, ...them }; return ds[i]?.v; }
  function* chonMot(nguoi, chu, ds, them = {}) {
    if (!ds.length) return undefined;
    if (ds.length === 1 && !them.khongTuDong) return ds[0].v;
    return yield* hoiCau(nguoi, chu, ds, them);
  }
  function* coKhong(nguoi, chu, them = {}) { return yield* hoiCau(nguoi, chu, [{ v: true, nhan: 'Có' }, { v: false, nhan: 'Không' }], them); }
  function* chonNhieu(nguoi, chu, ds, them = {}) {
    if (!ds.length) return [];
    const r = yield { nguoi, chu, ds, nhieu: true, ...them };
    return [...new Set(r ?? [])].filter((i) => ds[i]).map((i) => ds[i].v);
  }

  // ---------- thắng thua ----------
  function kiemThang() {
    if (st.xong) return;
    const chet = st.nguoi.map((p) => p.pb.wound >= p.pb.mau && !conPha(p));
    if (mucTieu && !(chet[0] || chet[1])) {
      if (mucTieu.loai === 'baove' && !st.nguoi[0].san.some((u) => u.k === 'Nguoi Cam Den')) chet[0] = true;
      if (mucTieu.loai === 'phaan' && !conAn(1)) chet[1] = true;
    }
    if (chet[0] || chet[1]) { st.xong = true; st.thang = chet[0] && chet[1] ? 'hoa' : (chet[0] ? 1 : 0); bao({ t: 'het', thang: st.thang }); throw new HetVan(); }
  }

  const ketThuc = (ai) => { st.xong = true; st.thang = ai; bao({ t: 'het', thang: ai }); throw new HetVan(); };

  // ---------- trùm nhiều pha ----------
  const conPha = (p) => p.pha !== undefined && p.pha < phe[p.i].pha.length;
  const nguongPha = (p) => Math.ceil(p.pb.mau * (1 - phe[p.i].pha[p.pha].duoi)); // số dấu bị thương chạm ngưỡng
  // thuộc tính của phe đang có hiệu lực: pha sau đè pha trước
  const F = (i, k) => { const p = st.nguoi[i], f = phe[i] ?? {}; if (p.pha) for (let n = p.pha - 1; n >= 0; n--) if (k in f.pha[n]) return f.pha[n][k]; return f[k]; };
  // đặt dấu bị thương lên Tướng: qua đây để tính Ấn bảo vệ, giáp của Leo tháp và ngưỡng đổi pha. Trả về số dấu thật sự đặt
  function themThuong(p, n, { boGiap = false } = {}) {
    if (mucTieu?.loai === 'phaan' && p.i === 1 && conAn(1)) { bao({ t: 'khien', pb: p.i }); return 0; }
    if (p.giap && !boGiap && n > 0) { const x = Math.min(p.giap, n); p.giap -= x; n -= x; bao({ t: 'khien', pb: p.i }); }
    if (conPha(p)) n = Math.min(n, Math.max(0, nguongPha(p) - p.pb.wound));
    p.pb.wound += n;
    return n;
  }
  const quanManh = (i, them = () => true) => st.nguoi[i].san.filter((u) => !batDong(u) && them(u)).sort((a, b) => cong(b) * 2 + mau(b) - b.wound - (cong(a) * 2 + mau(a) - a.wound) || a.id - b.id);
  function* trieuDB(i, k, status = 0) { const p = st.nguoi[i]; p.conj[k] ??= 0; if (p.san.length >= p.oSan) return null; const u = yield* vaoSan(taoDV(k, i, i), i); if (u && status) u.status = status; return u; }
  function* kiemPha() {
    for (const p of st.nguoi) while (!st.xong && conPha(p) && p.pb.wound >= nguongPha(p)) {
      const f = phe[p.i].pha[p.pha++];
      if (f.tuong) { p.pb.k = f.tuong; p.pb.mau = DL[f.tuong].mau + (f.mau ?? 0); p.pb.wound = 0; }
      p.pb.exh = 0; p.pb.guard = false; Object.assign(st.chung, f.chung);
      bao({ t: 'pha', p: p.i, n: p.pha }); ghi(`${tenP(p)}: ${f.ten}!`);
      for (const k of f.san ?? []) { if (LA[k]) { if (p.san.length < p.oSan) yield* vaoSan(taoDV(k, p.i, p.i, { id: idSau++, k, chu: p.i }), p.i); } else yield* trieuDB(p.i, k); }
      for (const k of f.phep ?? []) { let x = p.phep.find((y) => y.k === k); if (!x) { if (p.phep.length >= p.oPhep) continue; x = { k, ban: [] }; p.phep.push(x); } x.ban.push({ card: { id: idSau++, k, chu: p.i }, exh: 0, status: 0, wound: 0 }); }
      yield* kiemMau(); kiemThang();
    }
  }
  // chiêu tự ra của trùm ở đầu mỗi vòng
  const KN_TRUM = {
    *lua(i, ng) { ghi('Lửa hồ ly: 1 sát thương lên mỗi đơn vị đối phương.'); bao({ t: 'trum', p: i, k: 'lua' }); yield* thuongCungLuc(st.nguoi[doi(i)].san.map((u) => ({ u, n: 1, ng }))); },
    *me(i) { const u = quanManh(doi(i), (x) => !x.exh)[0]; if (u) { bao({ t: 'trum', p: i, k: 'me' }); ghi(`${tenDV(u)} bị mê hoặc.`); kiet(u); } },
    *ngung(i) { for (const u of quanManh(doi(i), (x) => !x.exh).slice(0, 2)) { bao({ t: 'trum', p: i, k: 'ngung' }); ghi(`${tenDV(u)} bị đóng băng thời gian.`); kiet(u); } },
    *goiphanthan(i) { bao({ t: 'trum', p: i, k: 'goi' }); yield* trieuDB(i, 'Phan Than'); },
    *goimanh(i) { bao({ t: 'trum', p: i, k: 'goi' }); yield* trieuDB(i, 'Manh Gio'); },
  };
  function* dauVongTrum() {
    for (const p of st.nguoi) {
      for (const k of F(p.i, 'kn') ?? []) if (KN_TRUM[k]) { try { yield* KN_TRUM[k](p.i, { loai: 'kinang', ai: p.i }); } catch (e) { if (!(e instanceof BiHuy)) throw e; } }
      if (p.san.some((u) => u.k === 'An Vang')) { const u = quanManh(doi(p.i))[0]; if (u) { bao({ t: 'trum', p: p.i, k: 'an' }); ghi('Ấn Vàng trừng phạt.'); yield* thuongDV(u, 1, { loai: 'kinang', ai: p.i }); } }
    }
    yield* kiemMau(); kiemThang(); yield* kiemPha();
  }

  // ---------- xúc xắc ----------
  const HANG = { b: 0, c: 1, p: 2 };
  const tung = (d) => { const x = Math.floor(rnd() * 6); d.mat = x === 0 ? 'p' : x < 4 ? 'c' : 'b'; };
  const xxSan = (p) => p.xx.filter((d) => d.kho === 'san');
  const tachGia = (g) => g.split(' ').filter(Boolean).map((s) => (/^\d+b$/.test(s) ? Array(parseInt(s, 10)).fill(null) : [s.split('|').map((o) => ({ loai: o[0], mat: o[1] }))])).flat();
  // chọn xúc xắc trả giá: null nếu không đủ. uuTien: loại muốn dùng mặt mạnh
  function timXX(p, gia, { dungManh = null, boKhoa = false } = {}) {
    const can = tachGia(gia), dung = new Set(), tu = xxSan(p).filter((d) => boKhoa || !d.khoa); // xúc xắc bị khóa để dành cho phản ứng
    const hop = (d, o) => d.loai === o.loai && HANG[d.mat] >= HANG[o.mat];
    const rieng = can.filter(Boolean).sort((a, b) => HANG[b[0].mat] - HANG[a[0].mat]);
    for (const c of rieng) {
      const ds = tu.filter((d) => !dung.has(d) && c.some((o) => hop(d, o))).sort((a, b) => (dungManh === a.loai ? -1 : 0) - (dungManh === b.loai ? -1 : 0) || HANG[a.mat] - HANG[b.mat]);
      if (!ds.length) return null;
      dung.add(ds[0]);
    }
    const coban = can.filter((c) => !c).length;
    const con = tu.filter((d) => !dung.has(d)).sort((a, b) => HANG[a.mat] - HANG[b.mat]);
    if (con.length < coban) return null;
    con.slice(0, coban).forEach((d) => dung.add(d));
    return [...dung];
  }
  function tra(p, gia, tuy) {
    const ds = timXX(p, gia, tuy);
    if (!ds) throw new Error('Không đủ xúc xắc cho giá ' + gia);
    for (const d of ds) { d.kho = 'dung'; d.khoa = false; }
    if (ds.length) bao({ t: 'traxx', p: p.i, ids: ds.map((d) => d.id) });
    return ds;
  }
  const doiMat = function* (p, soLan, lyDo) {
    for (let n = 0; n < soLan; n++) {
      const ds = [];
      for (const d of xxSan(p)) for (const m of ['p', 'c']) if (d.mat !== m) ds.push({ v: [d, m], nhan: `${TEN_XX[d.loai]} ${TEN_MAT[d.mat]} → ${TEN_MAT[m]}`, die: d.id, mat: m, loaiXX: d.loai, matCu: d.mat });
      // gộp lựa chọn giống nhau
      const thay = new Set(), gon = ds.filter((o) => { const k = o.loaiXX + o.matCu + o.mat; if (thay.has(k)) return false; thay.add(k); return true; });
      if (!gon.length) return;
      const r = yield* hoiCau(p.i, `${lyDo}: đổi mặt xúc xắc (còn ${soLan - n} lần)`, [...gon, { v: null, nhan: 'Thôi' }], { y: 'doimat' });
      if (!r) return;
      r[0].mat = r[1]; bao({ t: 'doixx', p: p.i, id: r[0].id });
    }
  };

  // ---------- bài ----------
  function rutBai(p, n) {
    let thieu = 0;
    for (let i = 0; i < n; i++) { if (p.rut.length) { p.tay.push(p.rut.pop()); bao({ t: 'rut', p: p.i }); } else thieu++; }
    return thieu;
  }
  function boTrenCung(p) { const c = p.rut.pop(); if (c) { p.boBai.push(c); bao({ t: 'xay', p: p.i, k: c.k }); ghi(`${tenP(p)} bỏ ${ten(c.k)} từ chồng rút.`); } return c; }
  const tenP = (p) => tenNguoi[typeof p === 'number' ? p : p.i];
  const roiTay = (p, c) => { p.tay.splice(p.tay.indexOf(c), 1); };
  const boVao = (c) => st.nguoi[c.chu].boBai.push(c);

  function* coTheRut(p) { if (p.rut.length && (yield* coKhong(p.i, 'Rút 1 lá?', { y: 'loi' }))) rutBai(p, 1); }

  // ---------- phản ứng ----------
  function* phanUng(i, loaiKN, chu, kiem = () => true) {
    const p = st.nguoi[i];
    if (p.daPhanUng || st.xong) return null;
    const ds = [];
    for (const k of loaiKN) { const c = p.tay.find((x) => x.k === k); if (c && timXX(p, LA[k].g, { boKhoa: true }) && kiem(k)) ds.push({ v: c, nhan: `Dùng ${ten(k)}`, cid: c.id, k }); }
    if (!ds.length) return null;
    const c = yield* hoiCau(i, chu, [...ds, { v: null, nhan: 'Không dùng' }], { y: 'phanung' });
    if (!c) return null;
    p.daPhanUng = true; roiTay(p, c); tra(p, LA[c.k].g, { boKhoa: true }); bao({ t: 'dung', p: i, k: c.k, phanUng: true }); ghi(`${tenP(p)} phản ứng: ${ten(c.k)}.`);
    return c;
  }

  // ---------- chọn mục tiêu (qua đây để tính Ẩn Mình và Golden Veil) ----------
  const chonDuoc = (u, ai) => !(u.dk !== ai && co(u, 'concealed'));
  const luaDV = (ds) => ds.map((u) => ({ v: u, nhan: moTaDV(u), uid: u.id, chuSan: u.dk }));
  const luaPB = (ds) => ds.map((i) => ({ v: 'pb' + i, nhan: `Tướng ${ten(st.nguoi[i].pb.k)} (${tenP(i)})`, pb: i, chuSan: i }));
  function* chanChiDinh(ai, u) {
    if (u && u.dk !== ai) {
      const c = yield* phanUng(u.dk, ['Golden Veil'], `${tenDV(u)} bị đối thủ chỉ định. Dùng Áo Choàng Hoàng Kim để hủy?`);
      if (c) { boVao(c); bao({ t: 'khien', uid: u.id }); throw new BiHuy(); }
    }
  }
  function* mucDV(ai, chu, loc = () => true, { tuyChon = false, y = 'hai', tongLoc = null } = {}) {
    const ds = moiDV().filter((u) => chonDuoc(u, ai) && loc(u));
    if (!ds.length) return null;
    const lua = luaDV(ds); if (tuyChon) lua.push({ v: null, nhan: 'Bỏ qua' });
    const u = yield* chonMot(ai, chu, lua, { y });
    yield* chanChiDinh(ai, u);
    return u ?? null;
  }
  function* mucDVhoacPB(ai, chu, locDV, pbs, y = 'hai', tuyChon = false) {
    const lua = [...luaDV(moiDV().filter((u) => chonDuoc(u, ai) && locDV(u))), ...luaPB(pbs)];
    if (tuyChon && lua.length) lua.push({ v: null, nhan: 'Bỏ qua' });
    const v = yield* chonMot(ai, chu, lua, { y });
    if (v && typeof v !== 'string') yield* chanChiDinh(ai, v);
    return v;
  }
  function* mucNguoi(ai, chu, y = 'hai') { return yield* hoiCau(ai, chu, [doi(ai), ai].map((i) => ({ v: i, nhan: i === ai ? 'Bản thân' : 'Đối thủ', pb: i, chuSan: i })), { y }); }

  // ---------- đơn vị vào / rời sân ----------
  const taoDV = (k, chu, dk, card = null) => ({ id: idSau++, k, chu, dk, card, wound: 0, exh: 0, status: 0, gan: [], charm: [], them: 0, qua: false, camChan: false, banSao: null });
  function* vaoSan(u, ai) {
    const p = st.nguoi[u.dk];
    if (p.san.length >= p.oSan) { if (u.card) boVao(u.card); else st.nguoi[u.chu].conj[u.k]++; ghi(`Sân đầy, ${tenDV(u)} bị bỏ.`); return null; }
    p.san.push(u); bao({ t: 'vaosan', uid: u.id }); ghi(`${tenDV(u)} vào sân của ${tenP(p)}.`);
    const toi = u.dk;
    try {
      if (co(u, 'throw')) { const m = yield* mucDV(toi, `${tenDV(u)}: gây 1 sát thương lên đơn vị khác?`, (x) => x !== u, { tuyChon: true }); if (m) yield* thuongDV(m, 1, { loai: 'kinang', ai: toi }); }
      if (co(u, 'cuop') && st.nguoi[doi(toi)].tay.length > st.nguoi[toi].tay.length) { ghi(`${tenDV(u)} lấy của người giàu: rút 2 lá.`); rutBai(st.nguoi[toi], 2); }
      if (co(u, 'gaysang')) { const m = yield* mucDV(toi, `${tenDV(u)}: gỡ 1 kiệt sức khỏi đơn vị của bạn?`, (x) => x !== u && x.dk === toi && x.exh > 0, { tuyChon: true, y: 'loi' }); if (m) { m.exh--; bao({ t: 'tinh', uid: m.id }); } }
      if (co(u, 'ambush')) { const v = yield* mucDVhoacPB(toi, `${tenDV(u)}: gây 1 sát thương lên một Tướng?`, () => false, [doi(toi), toi], 'hai', true); if (v) yield* thuongPB(+v.slice(2), 1, { loai: 'kinang', ai: toi }); }
      if (co(u, 'prey')) { const m = yield* mucDV(toi, `${tenDV(u)}: hạ một đơn vị có máu từ 2 trở xuống?`, (x) => mau(x) <= 2, { tuyChon: true }); if (m) yield* ha(m, { loai: 'kinang', ai: toi }); }
      if (co(u, 'nightmare')) { const m = yield* mucDV(toi, `${tenDV(u)}: gây 1 sát thương lên đơn vị đang kiệt sức?`, (x) => x.exh > 0, { tuyChon: true }); if (m) yield* thuongDV(m, 1, { loai: 'kinang', ai: toi }); }
      if (co(u, 'peer')) { const q = st.nguoi[doi(toi)]; if (q.tay.length) { const c = q.tay[Math.floor(rnd() * q.tay.length)]; yield* hoiCau(toi, `${tenDV(u)} nhìn thấy trên tay đối thủ: ${ten(c.k)}`, [{ v: 1, nhan: 'Đã xem' }], { rieng: true }); } }
    } catch (e) { if (!(e instanceof BiHuy)) throw e; }
    return u;
  }
  function* goiRa(chu, k, dk = chu) {
    const p = st.nguoi[chu];
    if (!(p.conj[k] > 0) || st.nguoi[dk].san.length >= st.nguoi[dk].oSan) return null;
    p.conj[k]--;
    return yield* vaoSan(taoDV(k, chu, dk), chu);
  }
  // gỡ khỏi sân (chưa tính kích hoạt), trả về ảnh chụp
  function thaoRa(u) {
    const p = st.nguoi[u.dk];
    p.san.splice(p.san.indexOf(u), 1);
    for (const d of u.charm) d.kho = 'dung';
    u.charm = [];
    for (const g of u.gan) boVao(g);
  }
  function veChoCu(u, denTay = false, loaiBo = false) {
    if (!u.card) st.nguoi[u.chu].conj[u.k]++;
    else if (denTay) st.nguoi[u.card.chu].tay.push(u.card);
    else if (loaiBo) st.nguoi[u.card.chu].loai.push(u.card);
    else boVao(u.card);
  }
  function* ha(u, ng, { loaiBo = false } = {}) {
    if (!conSan(u)) return false;
    const anh = { dk: u.dk, hoi: hoi(u), mend: co(u, 'mend'), inh: co(u, 'inheritance'), ritual: co(u, 'bloodritual'), undying: co(u, 'undying'), ten: tenDV(u), dongMinh: !!u.card };
    bao({ t: 'ha', uid: u.id }); st.ha[doi(u.dk)]++; thaoRa(u); ghi(`${anh.ten} bị hạ.`);
    let veTay = false;
    if (anh.undying && anh.dongMinh && !loaiBo) veTay = yield* coKhong(u.card.chu, `${anh.ten} có Bất Tử: đưa về tay?`, { y: 'loi' });
    veChoCu(u, veTay, loaiBo);
    const i = anh.dk;
    try {
      if (anh.inh) { const m = yield* mucDV(i, `Di Sản của ${anh.ten}: đặt 1 dấu trạng thái lên đơn vị nào?`, () => true, { tuyChon: true, y: 'loi' }); if (m) { m.status++; bao({ t: 'dau', uid: m.id }); } }
    } catch (e) { if (!(e instanceof BiHuy)) throw e; }
    try {
      if (anh.mend) {
        const v = yield* mucDVhoacPB(i, `Chữa Lành của ${anh.ten}: gỡ 1 dấu bị thương?`, (x) => x.wound > 0, [i, doi(i)].filter((j) => st.nguoi[j].pb.wound > 0), 'loi', true);
        if (v) go(v, 1);
      }
    } catch (e) { if (!(e instanceof BiHuy)) throw e; }
    if (anh.ritual && ng.ai === i && ['phep', 'kinang', 'xucxac'].includes(ng.loai)) {
      const p = st.nguoi[i], ds = xxSan(p).filter((d) => d.mat !== 'p');
      const dung = (p.pb.wound > 0 || ds.length > 0) && (yield* coKhong(i, `Huyết Tế của ${anh.ten}: gỡ 1 dấu bị thương khỏi Tướng của bạn rồi nâng 1 xúc xắc?`, { y: 'loi' }));
      if (dung) go('pb' + i, 1);
      const d = dung && (yield* chonMot(i, 'Huyết Tế: nâng 1 xúc xắc lên một bậc', ds.map((x) => ({ v: x, nhan: `${TEN_XX[x.loai]} ${TEN_MAT[x.mat]}`, die: x.id })), { y: 'loi' }));
      if (d) d.mat = d.mat === 'b' ? 'c' : 'p';
    }
    // "after"
    for (const x of st.nguoi[doi(i)].san) if (co(x, 'consume')) { x.status++; bao({ t: 'dau', uid: x.id }); }
    if (anh.dongMinh) for (const s of st.nguoi[i].phep) if (s.k === 'Chant of Revenge') for (const c of s.ban) if (!c.exh && !c.status) { c.status = 1; bao({ t: 'dauphep', p: i }); }
    for (const n of [st.luot, doi(st.luot)]) {
      const p = st.nguoi[n];
      if (p.pb.k === 'Jessa Na Ni' && !p.daJessa && st.pha === 'luot' && timXX(p, '1b', { boKhoa: true }) && !p.pb.exh) {
        const v = yield* hoiCau(n, 'Tiếng Gọi Vong Linh (Bari): trả 1 xúc xắc cơ bản để gây 1 sát thương lên một Tướng?', [...luaPB([doi(n), n]), { v: null, nhan: 'Không' }], { y: 'phanung' });
        if (v) {
          p.daJessa = true; tra(p, '1b', { boKhoa: true }); yield* thuongPB(+v.slice(2), 1, { loai: 'kinang', ai: n });
        }
      }
    }
    const c = yield* phanUng(i, ['Final Cry', 'Summon Sleeping Widows'], `${anh.ten} vừa bị hạ. Phản ứng?`, (k) => k === 'Final Cry' || (st.nguoi[i].conj['Sleeping Widow'] > 0 && st.nguoi[i].san.length < st.nguoi[i].oSan));
    if (c) {
      boVao(c);
      if (c.k === 'Final Cry') { const v = yield* mucDVhoacPB(i, 'Tiếng Khóc Cuối Cùng: gây 2 sát thương lên một Tướng', () => false, [doi(i), i]); yield* thuongPB(+v.slice(2), 2, { loai: 'phep', ai: i }); }
      else { yield* goiRa(i, 'Sleeping Widow'); yield* goiRa(i, 'Sleeping Widow'); }
    }
    return true;
  }
  function* kiemMau() { for (const u of moiDV()) if (conSan(u) && u.wound >= mau(u)) yield* ha(u, { loai: 'khac', ai: null }); }

  // ---------- sát thương, hồi ----------
  function go(v, n) {
    if (typeof v === 'string') { const p = st.nguoi[+v.slice(2)]; const x = Math.min(n, p.pb.wound); p.pb.wound -= x; if (x) bao({ t: 'hoi', pb: p.i, n: x }); }
    else { const x = Math.min(n, v.wound); v.wound -= x; if (x) bao({ t: 'hoi', uid: v.id, n: x }); }
  }
  function* thuongDV(u, n, ng, { boGiap = false } = {}) {
    if (!conSan(u) || n <= 0) return 0;
    if (!boGiap && co(u, 'armored')) { n -= 1; bao({ t: 'khien', uid: u.id }); }
    if (n <= 0) return 0;
    u.wound += n; bao({ t: 'thuong', uid: u.id, n }); ghi(`${tenDV(u)} chịu ${n} sát thương.`);
    if (u.wound >= mau(u)) yield* ha(u, ng);
    return n;
  }
  // nhiều đơn vị chịu sát thương CÙNG LÚC: đặt hết dấu rồi mới xét ai bị hạ; người đang đi chọn thứ tự khi thứ tự có ý nghĩa
  function* thuongCungLuc(ds) {
    const trung = [];
    for (const { u, n, ng } of ds) {
      if (!conSan(u) || n <= 0) continue;
      let x = n;
      if (co(u, 'armored')) { x--; bao({ t: 'khien', uid: u.id }); }
      if (x <= 0) continue;
      u.wound += x; bao({ t: 'thuong', uid: u.id, n: x }); ghi(`${tenDV(u)} chịu ${x} sát thương.`); trung.push({ u, ng });
    }
    for (;;) {
      const chet = trung.filter(({ u }) => conSan(u) && u.wound >= mau(u));
      if (!chet.length) return;
      let c = chet[0];
      if (chet.length > 1 && chet.some(({ u }) => ['mend', 'inheritance', 'bloodritual', 'undying'].some((k) => co(u, k)))) {
        c = yield* hoiCau(st.luot, 'Cùng bị hạ: xử lý đơn vị nào trước?', chet.map((x) => ({ v: x, nhan: moTaDV(x.u), uid: x.u.id, chuSan: x.u.dk })), { y: 'thutu' });
      }
      yield* ha(c.u, c.ng);
    }
  }
  function* datThuong(u, n, ng) { if (!conSan(u)) return; u.wound += n; bao({ t: 'thuong', uid: u.id, n }); if (u.wound >= mau(u)) yield* ha(u, ng); }
  function* thuongPB(i, n, ng, { gac = false } = {}) {
    const p = st.nguoi[i];
    if (n <= 0 || st.xong) return 0;
    if (gac) { // Tướng đang đỡ đòn tấn công
      const c = yield* phanUng(i, ['Cover'], `Tướng đỡ đòn sẽ chịu ${n} sát thương. Dùng Kim Chung Hộ Thể?`);
      if (c) { boVao(c); bao({ t: 'khien', pb: i }); if (ng.don && conSan(ng.don) && chonDuoc(ng.don, i)) { try { yield* chanChiDinh(i, ng.don); yield* thuongDV(ng.don, 1, { loai: 'phep', ai: i }); } catch (e) { if (!(e instanceof BiHuy)) throw e; } } return 0; }
    }
    if (p.san.length) {
      const c = yield* phanUng(i, ['Redirect'], `Tướng của bạn sắp chịu ${n} sát thương. Dùng Bùa Đỏ Thế Mạng?`);
      if (c) {
        boVao(c);
        const u = yield* chonMot(i, 'Chọn đơn vị chịu thay', luaDV(p.san), { y: 'thehang' });
        if (u) { yield* thuongDV(u, n, ng, { boGiap: true }); return 0; }
      }
    }
    n = themThuong(p, n); if (!n) return 0;
    bao({ t: 'thuong', pb: i, n }); ghi(`Tướng ${ten(p.pb.k)} chịu ${n} sát thương.`);
    kiemThang();
    yield* dongCam(i, ng.ai);
    return n;
  }
  function* dongCam(i, ai) {
    if (ai === null || ai === undefined || ai === i) return;
    const c = yield* phanUng(i, ['Sympathy Pain'], 'Tướng của bạn bị thương. Dùng Hồng Gai Đồng Cảm (2 sát thương trả lại)?');
    if (!c) return;
    boVao(c);
    try { const v = yield* mucDVhoacPB(i, 'Hồng Gai Đồng Cảm: gây 2 sát thương', (x) => x.dk === ai, [ai]); if (typeof v === 'string') yield* thuongPB(ai, 2, { loai: 'phep', ai: i }); else if (v) yield* thuongDV(v, 2, { loai: 'phep', ai: i }); } catch (e) { if (!(e instanceof BiHuy)) throw e; }
  }
  const danh = function* (v, n, ng) { if (typeof v === 'string') yield* thuongPB(+v.slice(2), n, ng); else if (v) yield* thuongDV(v, n, ng); };
  const kiet = (u, n = 1) => { u.exh += n; bao({ t: 'kiet', uid: u.id }); };

  // ---------- chơi lá ----------
  const oPhepCho = (p, k) => p.phep.find((s) => s.k === k) || (p.phep.length < p.oPhep);
  const soBan = (p, k) => p.phep.find((s) => s.k === k)?.ban.length ?? 0;
  function lyDoKhongChoi(p, c, hdCon) {
    const d = LA[c.k];
    if (d.hd === 'r') return 'Lá phản ứng: chỉ dùng được khi đúng điều kiện.';
    if (!hdCon[d.hd]) return d.hd === 'c' ? 'Bạn đã dùng hành động chính.' : 'Bạn đã dùng hành động phụ.';
    if (!timXX(p, d.g)) return 'Không đủ xúc xắc.';
    if (d.t === 'dongminh' && p.san.length >= p.oSan) return 'Sân đã đầy.';
    if (d.t === 'sanphep' && !oPhepCho(p, c.k)) return 'Hết ô phép.';
    if (d.t === 'gan' && !moiDV().some((u) => chonDuoc(u, p.i) && (c.k !== 'Massive Growth' || cong(u) <= 2))) return 'Không có đơn vị để gắn.';
    const q = st.nguoi[doi(p.i)];
    const can = {
      'Close Combat': () => p.san.some((u) => !u.exh) && moiDV().filter((u) => chonDuoc(u, p.i)).length > 1,
      'Refresh': () => moiDV().some((u) => u.exh && chonDuoc(u, p.i)),
      'Molten Gold': () => q.san.some((u) => chonDuoc(u, p.i)),
      'Fear': () => p.san.length > 0,
      'Out of the Mist': () => p.rut.length > 0 || (p.san.length > 0 && moiDV().some((u) => chonDuoc(u, p.i))),
      'Steady Gaze': () => moiDV().some((u) => chonDuoc(u, p.i)),
      'Seal': () => st.nguoi.some((x) => x.phep.length),
      'Bound Soul': () => p.boBai.some((x) => LA[x.k].t === 'dongminh'),
      'Transfer': () => cacToken(p.i).length > 0,
      'Call Upon the Realms': () => xxSan(p).length > 0,
      'Thuy Tinh': () => q.san.some((u) => chonDuoc(u, p.i)), 'Tu Thuc': () => moiDV().some((u) => chonDuoc(u, p.i) && !batDong(u)), 'Banh Chung': () => p.rut.length > 0,
    }[c.k];
    if (can && !can()) return 'Chưa có mục tiêu hợp lệ.';
    return null;
  }
  // token có thể chuyển: [người, nguồn, loại, đích...]
  function theCua(i) {
    const p = st.nguoi[i];
    return [...p.san.map((u) => ({ o: u, dv: true, ten: tenDV(u) })), ...p.phep.flatMap((s) => s.ban.map((b, n) => ({ o: b, dv: false, ten: `${ten(s.k)} #${n + 1}`, k: s.k })))];
  }
  function cacToken(ai) {
    const ra = [];
    for (const i of [0, 1]) {
      const the = theCua(i).filter((t) => (t.dv ? chonDuoc(t.o, ai) : !(i !== ai && SPELL_GUARD.includes(t.k))));
      if (the.length < 2) continue;
      for (const t of the) for (const [f, nhan] of [['wound', 'bị thương'], ['exh', 'kiệt sức'], ['status', 'trạng thái']]) {
        if (t.o[f] > 0) ra.push({ i, tu: t, f, nhan });
      }
    }
    return ra;
  }

  function* choiLa(p, c) {
    const d = LA[c.k], toi = p.i, ng = { loai: 'phep', ai: toi };
    roiTay(p, c); tra(p, d.g);
    bao({ t: 'dung', p: toi, k: c.k }); ghi(`${tenP(p)} đánh ${ten(c.k)}.`);
    if (d.t === 'dongminh') { yield* vaoSan(taoDV(c.k, c.chu, toi, c), toi); return; }
    if (d.t === 'sanphep') {
      let s = p.phep.find((x) => x.k === c.k);
      if (!s) { s = { k: c.k, ban: [] }; p.phep.push(s); }
      s.ban.push({ card: c, exh: 0, status: 0, wound: 0 });
      return;
    }
    if (d.t === 'gan') {
      let gan = false;
      try {
        const u = yield* mucDV(toi, `${ten(c.k)}: gắn lên đơn vị nào?`, (x) => c.k !== 'Massive Growth' || cong(x) <= 2, { y: ['Root Armor', 'Undying Heart', 'Massive Growth'].includes(c.k) ? 'loi' : 'hai' });
        if (u && conSan(u)) { u.gan.push(c); gan = true; bao({ t: 'gan', uid: u.id, k: c.k }); yield* kiemMau(); }
      } finally { if (!gan) boVao(c); }
      return;
    }
    try { yield* PHEP[c.k](p, ng, toi, doi(toi)); } finally { boVao(c); }
  }

  const PHEP = {
    *'Expand Energy'(p) { while (p.tay.length < 2 && p.rut.length) rutBai(p, 1); },
    *'One Hundred Blades'(p, ng, toi, dich) {
      const v = yield* mucDVhoacPB(toi, 'Bách Kiếm: gây 1 sát thương lên một Tướng', () => false, [dich, toi]);
      yield* danh(v, 1, ng);
      yield* thuongCungLuc(st.nguoi[dich].san.map((u) => ({ u, n: 1, ng })));
      rutBai(p, 1);
    },
    *'Close Combat'(p, ng, toi) {
      const a = yield* mucDV(toi, 'Thiết Chưởng: chọn đơn vị của bạn để ra đòn', (u) => u.dk === toi && !u.exh, { y: 'loi' });
      if (!a) return;
      const m = yield* mucDV(toi, `${tenDV(a)} gây ${cong(a)} sát thương lên ai?`, (u) => u !== a);
      if (m) yield* thuongDV(m, cong(a), ng);
      if (!conSan(a)) return;
      const k = yield* hoiCau(toi, `${tenDV(a)} nhận 1 dấu gì?`, [{ v: 'exh', nhan: '1 dấu kiệt sức' }, { v: 'wound', nhan: '1 dấu bị thương' }], { y: 'dau' });
      if (k === 'exh') kiet(a); else yield* datThuong(a, 1, ng);
    },
    *'Call Upon the Realms'(p) { yield* doiMat(p, 3, 'Bàn Tròn Triệu Tập'); },
    *'Refresh'(p, ng, toi) { const u = yield* mucDV(toi, 'Gỡ mọi dấu kiệt sức khỏi đơn vị', (x) => x.exh > 0, { y: 'loi' }); if (u) { u.exh = 0; bao({ t: 'tinh', uid: u.id }); } },
    *'Open Memories'(p) {
      const thay = new Set(), ds = p.rut.filter((c) => !thay.has(c.k) && thay.add(c.k)).sort((a, b) => (a.k < b.k ? -1 : 1)); // xếp theo tên để không lộ thứ tự chồng rút
      const c = ds.length && (yield* chonMot(p.i, 'Tìm 1 lá trong chồng rút', [...ds.map((x) => ({ v: x, nhan: ten(x.k), k: x.k })), { v: null, nhan: 'Không tìm' }], { y: 'timbai', rieng: true }));
      if (c) { p.rut.splice(p.rut.indexOf(c), 1); p.tay.push(c); xao(p.rut); bao({ t: 'rut', p: p.i }); }
    },
    *'Molten Gold'(p, ng, toi, dich) { const u = yield* mucDV(toi, 'Vàng Nung Chảy: đặt 3 dấu bị thương', (x) => x.dk === dich); if (u) yield* datThuong(u, 3, ng); },
    *'Transfer'(p, ng, toi) {
      const ds = cacToken(toi);
      const t = yield* chonMot(toi, 'Đá Thiêng: chuyển 1 dấu nào?', ds.map((x) => ({ v: x, nhan: `Dấu ${x.nhan} trên ${x.tu.ten} (${x.i === toi ? 'của bạn' : 'đối thủ'})`, uid: x.tu.dv ? x.tu.o.id : undefined, chuSan: x.i, f: x.f })), { y: 'chuyen' });
      if (!t) return;
      if (t.tu.dv) yield* chanChiDinh(toi, t.tu.o);
      const dich2 = theCua(t.i).filter((x) => x.o !== t.tu.o && (x.dv ? chonDuoc(x.o, toi) : !(t.i !== toi && SPELL_GUARD.includes(x.k))));
      const d = yield* chonMot(toi, 'Chuyển sang lá nào?', dich2.map((x) => ({ v: x, nhan: x.ten, uid: x.dv ? x.o.id : undefined, chuSan: t.i })), { y: t.f === 'status' ? 'loi' : 'hai' });
      if (!d) return;
      if (d.dv) yield* chanChiDinh(toi, d.o);
      t.tu.o[t.f]--; d.o[t.f]++; bao({ t: 'dau', uid: d.dv ? d.o.id : undefined }); yield* kiemMau();
    },
    *'Mist Typhoon'(p, ng, toi, dich) { yield* thuongCungLuc(st.nguoi[dich].san.map((u) => ({ u, n: 1, ng }))); yield* coTheRut(p); },
    *'Out of the Mist'(p, ng, toi) { const n = p.san.length; const u = n ? yield* mucDV(toi, `Gây ${n} sát thương lên đơn vị`) : null; if (u) yield* thuongDV(u, n, ng); yield* coTheRut(p); },
    *'Steady Gaze'(p, ng, toi) { const u = yield* mucDV(toi, 'Đặt 2 dấu kiệt sức lên đơn vị', () => true); if (u) kiet(u, 2); },
    *'Fear'(p, ng, toi, dich) {
      const u = yield* mucDV(toi, 'Mặt Nạ Kinh Hoàng: hạ một đơn vị của bạn', (x) => x.dk === toi, { y: 'hysinh' });
      if (!u) return;
      const h = hoi(u);
      if (!(yield* ha(u, ng))) return;
      go('pb' + toi, h);
      const m = yield* mucDV(toi, 'Loại bỏ một đơn vị của đối thủ', (x) => x.dk === dich);
      if (m && conSan(m)) { bao({ t: 'ha', uid: m.id }); ghi(`${tenDV(m)} bị loại khỏi sân.`); thaoRa(m); veChoCu(m); }
    },
    *'Hidden Power'(p) { rutBai(p, 1); yield* doiMat(p, 5, 'Đũa Tiên'); },
    *'Seal'(p, ng, toi) {
      const ds = [];
      for (const i of [doi(toi), toi]) for (const s of st.nguoi[i].phep) if (!(i !== toi && SPELL_GUARD.includes(s.k))) ds.push({ v: s, nhan: `${ten(s.k)} (${i === toi ? 'của bạn' : 'đối thủ'})`, phep: s.k, chuSan: i });
      const s = yield* chonMot(toi, 'Niêm phong phép đặt sẵn nào?', ds, { y: 'hai' });
      if (s) { for (const b of s.ban) b.exh++; bao({ t: 'niem', k: s.k }); }
    },
    *'Sleight of Hand'(p) { rutBai(p, 3); },
    *'Thuy Tinh'(p, ng, toi, dich) {
      const a = yield* mucDV(toi, 'Thủy Tinh: đặt 1 kiệt sức lên đơn vị đối thủ (1/2)', (x) => x.dk === dich); if (!a) return; kiet(a);
      const b = yield* mucDV(toi, 'Thủy Tinh: đơn vị thứ hai (2/2)?', (x) => x.dk === dich && x !== a, { tuyChon: true }); if (b) kiet(b);
    },
    *'Tu Thuc'(p, ng, toi) {
      const u = yield* mucDV(toi, 'Từ Thức: đưa đơn vị nào rời sân?', (x) => !batDong(x));
      if (u && conSan(u)) { bao({ t: 'ha', uid: u.id }); ghi(`${tenDV(u)} lạc vào cõi tiên.`); thaoRa(u); veChoCu(u, true); }
    },
    *'Banh Chung'(p) { rutBai(p, Math.min(3, 1 + Math.floor(p.san.length / 2))); },
    *'Bound Soul'(p) {
      const thay = new Set(), ds = p.boBai.filter((c) => LA[c.k].t === 'dongminh' && !thay.has(c.k) && thay.add(c.k));
      const c = yield* chonMot(p.i, 'Đưa đồng minh nào về tay?', ds.map((x) => ({ v: x, nhan: ten(x.k), k: x.k })), { y: 'timbai' });
      if (c) { p.boBai.splice(p.boBai.indexOf(c), 1); p.tay.push(c); bao({ t: 'rut', p: p.i }); }
    },
  };

  // ---------- kích hoạt phép đặt sẵn ----------
  const giaKichHoat = (p, k) => (k === 'Summon Iron Rhino' ? `${6 - Math.min(2, soBan(p, k) - 1)}b` : LA[k].kg);
  function lyDoKhongKH(p, s, b, hdCon) {
    const d = LA[s.k];
    if (!hdCon[d.kh]) return d.kh === 'c' ? 'Bạn đã dùng hành động chính.' : 'Bạn đã dùng hành động phụ.';
    if (b.exh) return 'Phép đang kiệt sức.';
    if (!timXX(p, giaKichHoat(p, s.k))) return 'Không đủ xúc xắc.';
    if (s.k === 'Chant of Revenge' && !b.status) return 'Chưa có dấu trạng thái (đợi đồng minh bị hạ).';
    const k = GOI[s.k];
    if (k && k !== 'Blood Puppet' && !(k === 'Gilder' && moiDV().some((u) => chonDuoc(u, p.i))) && (!(p.conj[k] > 0) || p.san.length >= p.oSan)) return p.conj[k] > 0 ? 'Sân đã đầy.' : 'Hết lá triệu hồi.';
    if (k === 'Blood Puppet' && (!(p.conj[k] > 0) || st.nguoi.every((x) => x.san.length >= x.oSan))) return 'Không gọi thêm được.';
    const can = {
      'Strengthen': () => moiDV().some((u) => chonDuoc(u, p.i)), 'Empower': () => p.san.length, 'Hypnotize': () => p.san.length,
      'Blood Transfer': () => p.san.length, 'Cut the Strings': () => p.san.length, 'Small Sacrifice': () => p.san.length,
      'Resummon': () => p.san.some((u) => !u.card && u.chu === p.i), 'Shifting Mist': () => xxSan(p).length > timXX(p, giaKichHoat(p, s.k)).length,
      'Khanh Da': () => p.san.some((u) => u.exh > 0), 'Hai Dang': () => p.tay.length <= 3 && p.rut.length > 0,
    }[s.k];
    if (can && !can()) return 'Chưa có mục tiêu hợp lệ.';
    return null;
  }
  function* kichHoat(p, s, b, hdCon) {
    const k = s.k, toi = p.i, ng = { loai: 'phep', ai: toi }, n = soBan(p, k);
    let dungManh = null;
    if (k === 'Summon Masked Wolf' && n >= 2) {
      const manh = timXX(p, 'Ip');
      if (manh && (yield* coKhong(toi, 'Trả bằng Ảo Ảnh mặt mạnh để được thêm 1 hành động phụ?', { y: 'loi' }))) dungManh = 'I';
    }
    b.exh++;
    const daTra = tra(p, dungManh ? 'Ip' : giaKichHoat(p, k));
    if (k === 'Chant of Revenge') b.status--;
    bao({ t: 'kichhoat', p: toi, k }); ghi(`${tenP(p)} kích hoạt ${ten(k)}.`);
    const dich = doi(toi);
    if (k === 'Summon Iron Rhino') yield* goiRa(toi, 'Iron Rhino');
    else if (k === 'Summon Blue Jaguar') yield* goiRa(toi, 'Blue Jaguar');
    else if (k === 'Summon Butterfly Monk') yield* goiRa(toi, 'Butterfly Monk');
    else if (k === 'Summon Three-Eyed Owl') yield* goiRa(toi, 'Three-Eyed Owl');
    else if (k === 'Summon Seaside Raven') yield* goiRa(toi, 'Seaside Raven');
    else if (k === 'Summon False Demon') yield* goiRa(toi, 'False Demon');
    else if (k === 'Trong Dong') {
      yield* goiRa(toi, 'Chim Lac');
      if (n >= 2 && p.conj['Chim Lac'] > 0 && p.san.length < p.oSan && timXX(p, '1b') && (yield* coKhong(toi, 'Trả thêm 1 cơ bản để gọi thêm Chim Lạc?', { y: 'loi' }))) { tra(p, '1b'); yield* goiRa(toi, 'Chim Lac'); }
    } else if (k === 'Boc Trung') { const u = yield* goiRa(toi, 'Trung Rong'); if (u && n >= 2) u.status = 1; }
    else if (k === 'Khanh Da') {
      const u = yield* mucDV(toi, 'Khánh Đá: gỡ 1 kiệt sức khỏi đơn vị của bạn', (x) => x.dk === toi && x.exh > 0, { y: 'loi' });
      if (u) { u.exh--; bao({ t: 'tinh', uid: u.id }); if (n >= 2) { u.them++; bao({ t: 'manh', uid: u.id }); } }
    } else if (k === 'Hai Dang') rutBai(p, 1);
    else if (k === 'Summon Masked Wolf') {
      yield* goiRa(toi, 'Masked Wolf');
      if (dungManh && daTra.some((d) => d.loai === 'I' && d.mat === 'p')) hdCon.p++;
    } else if (k === 'Summon Silver Snake') {
      const u = yield* goiRa(toi, 'Silver Snake');
      if (u && conSan(u)) u.status += Math.min(2, n - 1);
    } else if (k === 'Summon Gilder') {
      yield* goiRa(toi, 'Gilder');
      const m = yield* mucDV(toi, 'Nhẫn Vàng Gọi Tinh: gây 1 sát thương lên đơn vị?', () => true, { tuyChon: true }); if (m) yield* thuongDV(m, 1, ng);
    } else if (k === 'Summon Mist Spirit') {
      yield* goiRa(toi, 'Mist Spirit');
      if (p.conj['Mist Spirit'] > 0 && p.san.length < p.oSan && timXX(p, '1b') && (yield* coKhong(toi, 'Trả thêm 1 cơ bản để gọi thêm Mộc Linh?', { y: 'loi' }))) { tra(p, '1b'); yield* goiRa(toi, 'Mist Spirit'); }
    } else if (k === 'Summon Blood Puppet') {
      const ds = [dich, toi].filter((i) => st.nguoi[i].san.length < st.nguoi[i].oSan);
      const i = yield* chonMot(toi, 'Đặt Hình Nhân Bị Nguyền lên sân ai?', ds.map((x) => ({ v: x, nhan: x === toi ? 'Sân mình' : 'Sân đối thủ', pb: x, chuSan: x })), { y: 'hai' });
      if (i !== undefined) yield* goiRa(toi, 'Blood Puppet', i);
    } else if (k === 'Strengthen') {
      const u = yield* mucDV(toi, `Đào Tiên: +${n >= 3 ? 3 : 2} công đến hết lượt`, () => true, { y: 'loi' }); if (u) { u.them += n >= 3 ? 3 : 2; bao({ t: 'manh', uid: u.id }); }
    } else if (k === 'Chant of Revenge') {
      const v = yield* mucDVhoacPB(toi, 'Trống Trận Báo Thù: 1 sát thương lên Tướng', () => false, [dich, toi]); yield* danh(v, 1, ng);
    } else if (k === 'Empower') {
      const u = yield* mucDV(toi, 'Chén Thánh: đặt 1 dấu trạng thái', (x) => x.dk === toi, { y: 'loi' });
      if (u) { u.status++; bao({ t: 'dau', uid: u.id }); }
      if (n >= 2) {
        const coDau = st.nguoi[toi].san.filter((x) => x.status > 0);
        if (coDau.length) {
          const x = yield* chonMot(toi, 'Tụ Lực: gỡ dấu trạng thái để gây sát thương?', [...coDau.map((y) => ({ v: y, nhan: `${tenDV(y)} (${y.status} dấu)`, uid: y.id, chuSan: toi })), { v: null, nhan: 'Thôi' }], { y: 'loi', khongTuDong: true });
          if (x) {
            const so = yield* hoiCau(toi, 'Gỡ bao nhiêu dấu?', Array.from({ length: x.status }, (_, i) => ({ v: x.status - i, nhan: String(x.status - i) })), { y: 'so' });
            const m = yield* mucDV(toi, `Gây ${so} sát thương lên đơn vị`); if (m) { x.status -= so; yield* thuongDV(m, so, ng); }
          }
        }
      }
    } else if (k === 'Hypnotize') {
      const u = yield* mucDV(toi, 'Đàn Tiên: đơn vị của bạn không thể bị chặn lượt này', (x) => x.dk === toi, { y: 'loi' }); if (u) { u.qua = true; bao({ t: 'manh', uid: u.id }); }
    } else if (k === 'Shifting Mist') yield* doiMat(p, 2, 'Quạt Tengu');
    else if (k === 'Blood Transfer') {
      const u = yield* mucDV(toi, 'Chỉ Đỏ: 2 sát thương lên đơn vị của bạn', (x) => x.dk === toi, { y: 'hysinh' });
      if (u && (yield* thuongDV(u, 2, ng)) > 0) {
        const v = yield* mucDVhoacPB(toi, 'Gỡ 2 dấu bị thương khỏi đơn vị khác, hoặc 1 khỏi Tướng?', (x) => x.dk === toi && x !== u && x.wound > 0, p.pb.wound ? [toi] : [], 'loi', true);
        if (v) go(v, typeof v === 'string' ? 1 : 2);
      }
    } else if (k === 'Cut the Strings') {
      const u = yield* mucDV(toi, 'Kéo Vàng: 2 sát thương lên đơn vị của bạn', (x) => x.dk === toi, { y: 'hysinh' });
      if (u && (yield* thuongDV(u, 2, ng)) > 0) {
        const ds = moiDV().flatMap((x) => x.gan.filter((g) => !(g.chu !== toi && SPELL_GUARD.includes(g.k))).map((g) => ({ v: [x, g], nhan: `${ten(g.k)} trên ${tenDV(x)}`, uid: x.id, chuSan: x.dk })));
        const r = yield* chonMot(toi, 'Bỏ một phép gắn?', [...ds, { v: null, nhan: 'Thôi' }], { y: 'gogan', khongTuDong: true });
        if (r) { r[0].gan.splice(r[0].gan.indexOf(r[1]), 1); boVao(r[1]); ghi(`Bỏ ${ten(r[1].k)}.`); yield* kiemMau(); }
      }
    } else if (k === 'Purge') {
      const i = yield* mucNguoi(toi, 'Lửa Thiêng Thanh Tẩy: ai bỏ lá trên cùng?'); boTrenCung(st.nguoi[i]);
      if (n >= 2 && timXX(p, '1b') && st.nguoi[i].rut.length && (yield* coKhong(toi, 'Trả 1 cơ bản để bỏ thêm 1 lá?', { y: 'loi' }))) { tra(p, '1b'); boTrenCung(st.nguoi[i]); }
    } else if (k === 'Abundance') {
      const thuong = [0, 0];
      for (const i of [toi, dich]) {
        const q = st.nguoi[i];
        const so = yield* hoiCau(i, `Sừng Dê: rút mấy lá? (mỗi lá không rút = 1 sát thương)`, [2, 1, 0].map((x) => ({ v: x, nhan: `Rút ${x}` })), { y: 'rut' });
        const thieu = rutBai(q, so);
        thuong[i] = 2 - so + thieu;
        if (i === toi) thuong[i] = Math.max(0, thuong[i] - Math.min(2, n - 1));
      }
      for (const i of [dich, toi]) yield* thuongPB(i, thuong[i], { loai: 'phep', ai: toi }); // cùng lúc: người đang đi được xử lý đối thủ trước
    } else if (k === 'Small Sacrifice') {
      const a = yield* mucDV(toi, 'Bỏ Hàng Cứu Tàu: chọn đơn vị của bạn', (x) => x.dk === toi, { y: 'hysinh' });
      if (!a) return;
      const oDich = st.nguoi[dich].san.filter((x) => chonDuoc(x, toi));
      if (n >= 2 && !a.exh && oDich.some((x) => !x.exh) && (yield* coKhong(toi, 'Tụ Lực: đặt kiệt sức lên 2 đơn vị thay vì gây sát thương?', { y: 'kietthay' }))) {
        const m = yield* mucDV(toi, 'Đơn vị đối thủ chưa kiệt sức', (x) => x.dk === dich && !x.exh); if (m) { kiet(a); kiet(m); }
      } else if ((yield* thuongDV(a, 1, ng)) > 0) {
        const m = yield* mucDV(toi, 'Gây 1 sát thương lên đơn vị đối thủ?', (x) => x.dk === dich, { tuyChon: true }); if (m) yield* thuongDV(m, 1, ng);
      }
    } else if (k === 'Resummon') {
      const u = yield* mucDV(toi, 'Đổi Ca: hạ một quân triệu hồi của bạn rồi gọi lại', (x) => x.dk === toi && !x.card && x.chu === toi, { y: 'goilai' });
      if (u) { const kk = u.k; yield* ha(u, ng); yield* goiRa(toi, kk); }
    }
  }

  // ---------- kĩ năng đơn vị và Tướng ----------
  const KN_DV = {
    bloodshot: { ten: 'Huyết Tiễn: tự nhận 1 dấu bị thương, gây 1 sát thương', gia: '', kiet: false },
    painlink: { ten: 'Nối Đau: chuyển 1 dấu bị thương sang một Tướng', gia: '', kiet: false },
    distract: { ten: 'Đánh Lạc: đặt 1 kiệt sức lên đơn vị', gia: '', kiet: true },
    song: { ten: 'Khúc Bi Ai: 1 sát thương lên đơn vị địch', gia: '', kiet: true },
    ladathan: { ten: 'Lá Đa: gỡ 2 dấu bị thương khỏi đơn vị khác, hoặc 1 khỏi tướng', gia: '', kiet: true },
    selfinflict: { ten: 'Tự Tổn: trả 1 cơ bản, tự chịu 1 sát thương', gia: '1b', kiet: false },
  };
  const knCua = (u) => Object.keys(KN_DV).find((k) => co(u, k));
  function lyDoKhongKNDV(p, u, hdCon) {
    const k = knCua(u); if (!k) return 'Không có kĩ năng chủ động (hoặc đang kiệt sức).';
    if (!hdCon.p) return 'Bạn đã dùng hành động phụ.';
    if (u.exh) return 'Đơn vị đang kiệt sức.';
    if (!timXX(p, KN_DV[k].gia)) return 'Không đủ xúc xắc.';
    if (k === 'painlink' && !u.wound) return 'Chưa có dấu bị thương để chuyển.';
    if (k === 'ladathan' && !p.pb.wound && !p.san.some((x) => x !== u && x.wound > 0)) return 'Chưa có ai bị thương.';
    if (k === 'song' && !st.nguoi[doi(p.i)].san.some((x) => chonDuoc(x, p.i))) return 'Đối thủ không có đơn vị.';
    return null;
  }
  function* dungKNDV(p, u) {
    const k = knCua(u), toi = p.i, ng = { loai: 'kinang', ai: toi };
    tra(p, KN_DV[k].gia); if (KN_DV[k].kiet) kiet(u);
    bao({ t: 'kinang', uid: u.id, k: u.k }); ghi(`${tenDV(u)} dùng kĩ năng.`);
    if (k === 'bloodshot') { yield* datThuong(u, 1, ng); const m = yield* mucDV(toi, 'Huyết Tiễn: gây 1 sát thương'); if (m) yield* thuongDV(m, 1, ng); }
    else if (k === 'painlink') { const v = yield* mucDVhoacPB(toi, 'Chuyển 1 dấu bị thương sang Tướng', () => false, [doi(toi), toi]); if (u.wound) { u.wound--; const i = +v.slice(2); if (themThuong(st.nguoi[i], 1)) { bao({ t: 'thuong', pb: i, n: 1 }); kiemThang(); yield* dongCam(i, toi); } } }
    else if (k === 'distract') { const m = yield* mucDV(toi, 'Đánh Lạc: đặt 1 kiệt sức'); if (m) kiet(m); }
    else if (k === 'song') { const m = yield* mucDV(toi, 'Khúc Bi Ai: gây 1 sát thương', (x) => x.dk === doi(toi)); if (m) { const i = m.dk; yield* thuongDV(m, 1, ng); if (!conSan(m)) boTrenCung(st.nguoi[i]); } }
    else if (k === 'selfinflict') yield* thuongDV(u, 1, ng);
    else if (k === 'ladathan') { const v = yield* mucDVhoacPB(toi, 'Lá Đa: gỡ dấu bị thương khỏi ai?', (x) => x.dk === toi && x !== u && x.wound > 0, p.pb.wound ? [toi] : [], 'loi'); if (v) go(v, typeof v === 'string' ? 1 : 2); }
  }
  const TUONG = {
    'Coal Roarkwin': { gia: '', kiet: false, ok: (p) => p.tay.length ? null : 'Cần 1 lá trên tay để bỏ.' },
    'Maeoni Viper': { gia: '2b', kiet: true, ok: (p) => p.san.some((u) => !u.exh) ? null : 'Cần một đơn vị chưa kiệt sức.' },
    'Aradel Summergaard': { gia: 'Nc', kiet: true, ok: () => moiDV().length ? null : 'Chưa có đơn vị nào trên sân.' },
    'Saria Guideman': { gia: 'Hc', kiet: true, ok: (p) => p.rut.length ? null : 'Chồng rút đã hết.' },
    'Lac Long Quan': { gia: 'Sc', kiet: true, ok: (p) => p.san.some((u) => !batDong(u)) ? null : 'Chưa có đơn vị nào trên sân.' },
    'Noah Redmoon': { gia: '1b', kiet: true, ok: (p) => st.nguoi[doi(p.i)].phep.some((s) => s.ban.some((b) => !b.exh)) ? null : 'Đối thủ không có phép chưa kiệt sức.' },
  };
  function lyDoKhongTuong(p, hdCon) {
    const d = TUONG[p.pb.k];
    if (!d) return quai && p.i === 1 ? 'Quái tự ra chiêu.' : 'Kĩ năng tự kích hoạt khi có đơn vị bị hạ.';
    if (!hdCon.p) return 'Bạn đã dùng hành động phụ.';
    if (d.kiet && p.pb.exh) return 'Tướng đang kiệt sức.';
    if (!timXX(p, d.gia)) return 'Không đủ xúc xắc.';
    return d.ok(p);
  }
  function* dungTuong(p) {
    const k = p.pb.k, toi = p.i, dich = doi(toi), ng = { loai: 'kinang', ai: toi };
    const d = TUONG[k];
    tra(p, d.gia); if (d.kiet) p.pb.exh++;
    bao({ t: 'tuong', p: toi, k }); ghi(`${tenP(p)} dùng kĩ năng Tướng ${ten(k)}.`);
    if (k === 'Coal Roarkwin') {
      const c = yield* chonMot(toi, 'Bỏ 1 lá trên tay', p.tay.map((x) => ({ v: x, nhan: ten(x.k), cid: x.id, k: x.k })), { y: 'bobai', rieng: true });
      roiTay(p, c); boVao(c);
      const i = yield* mucNguoi(toi, 'Chém ai?');
      const ds = st.nguoi[i].san.filter((u) => chonDuoc(u, toi));
      if (st.nguoi[i].san.length) { if (ds.length) { const m = yield* mucDV(toi, 'Gây 1 sát thương', (u) => u.dk === i); if (m) yield* thuongDV(m, 1, ng); } }
      else yield* thuongPB(i, 1, ng);
    } else if (k === 'Maeoni Viper') {
      const a = yield* mucDV(toi, 'Chọn đơn vị của bạn (lấy công)', (u) => u.dk === toi && !u.exh, { y: 'loi' });
      if (!a) return;
      const m = yield* mucDV(toi, `Gây ${cong(a)} sát thương lên đơn vị`); if (m) yield* thuongDV(m, cong(a), ng);
    } else if (k === 'Aradel Summergaard') { const m = yield* mucDV(toi, 'Thuỷ Cầu Long Cung: gây 2 sát thương'); if (m) yield* thuongDV(m, 2, ng); }
    else if (k === 'Saria Guideman') {
      if (yield* coKhong(toi, 'Rút 1 lá?', { y: 'loi' })) { rutBai(p, 1); if (yield* coKhong(toi, 'Bắt một người bỏ lá trên cùng chồng rút?', { y: 'loi' })) { const i = yield* mucNguoi(toi, 'Ai bỏ lá?'); boTrenCung(st.nguoi[i]); } }
    } else if (k === 'Lac Long Quan') {
      const a = yield* mucDV(toi, 'Lạc Long Quân: +1 công cho đơn vị nào? (1/2)', (u) => u.dk === toi && !batDong(u), { y: 'loi' }); if (!a) return; a.them++; bao({ t: 'manh', uid: a.id });
      const b = yield* mucDV(toi, 'Lạc Long Quân: đơn vị thứ hai? (2/2)', (u) => u.dk === toi && u !== a && !batDong(u), { tuyChon: true, y: 'loi' }); if (b) { b.them++; bao({ t: 'manh', uid: b.id }); }
    }
    else if (k === 'Noah Redmoon') {
      const q = st.nguoi[dich], ds = q.phep.flatMap((s) => s.ban.filter((b) => !b.exh).slice(0, 1).map((b) => ({ v: b, nhan: ten(s.k), phep: s.k, chuSan: dich })));
      const b = yield* chonMot(toi, 'Đặt kiệt sức lên phép nào của đối thủ?', ds, { y: 'hai' });
      if (b) { b.exh++; bao({ t: 'niem' }); }
    }
  }

  // ---------- sức mạnh xúc xắc ----------
  function lyDoKhongXX(p, d, hdCon) {
    if (d.kho !== 'san' || d.mat !== 'p') return 'Chỉ xúc xắc mặt mạnh mới dùng được sức mạnh.';
    if (!hdCon.p) return 'Bạn đã dùng hành động phụ.';
    const q = st.nguoi[doi(p.i)];
    if (d.loai === 'N' && !moiDV().some((u) => chonDuoc(u, p.i))) return 'Chưa có đơn vị nào.';
    if (d.loai === 'H' && !q.san.some((u) => !u.charm.length && chonDuoc(u, p.i))) return 'Đối thủ không có đơn vị phù hợp.';
    if (d.loai === 'I' && !xxSan(q).some((x) => x.mat !== 'b')) return 'Đối thủ không có xúc xắc để hạ bậc.';
    if (d.loai === 'S' && !p.pb.wound && !p.san.some((u) => u.wound > 0)) return 'Chưa có ai bị thương.';
    if (d.loai === 'T' && !p.san.some((u) => u.exh > 0) && !p.phep.some((s) => s.ban.some((b) => b.exh > 0))) return 'Chưa có lá nào kiệt sức.';
    if (d.loai === 'D' && !p.san.some((u) => !batDong(u))) return 'Bạn chưa có đơn vị nào.';
    if (d.loai === 'E' && !p.boBai.some((c) => LA[c.k].t === 'dongminh')) return 'Chồng bỏ không có đồng minh.';
    return null;
  }
  function* sucManh(p, d) {
    const toi = p.i, dich = doi(toi), ng = { loai: 'xucxac', ai: toi };
    d.kho = 'dung'; d.khoa = false; bao({ t: 'sucmanh', p: toi, loai: d.loai }); ghi(`${tenP(p)} dùng sức mạnh ${TEN_XX[d.loai]}.`);
    if (d.loai === 'N') { const m = yield* mucDV(toi, 'Tự Nhiên: gây 1 sát thương'); if (m) yield* thuongDV(m, 1, ng); }
    else if (d.loai === 'S') { const v = yield* mucDVhoacPB(toi, 'Đồng Cảm: gỡ 1 dấu bị thương', (u) => u.dk === toi && u.wound > 0, p.pb.wound ? [toi] : [], 'loi'); if (v) go(v, 1); }
    else if (d.loai === 'T') {
      const ds = [...p.san.filter((u) => u.exh > 0).map((u) => ({ v: u, nhan: moTaDV(u), uid: u.id, chuSan: toi })), ...p.phep.filter((s) => s.ban.some((b) => b.exh > 0)).map((s) => ({ v: s.ban.find((b) => b.exh > 0), nhan: ten(s.k), phep: s.k, chuSan: toi }))];
      const v = yield* chonMot(toi, 'Thời Gian: gỡ 1 dấu kiệt sức', ds, { y: 'gokiet' }); if (v) { v.exh--; bao({ t: 'tinh', uid: v.id }); }
    } else if (d.loai === 'D') { const m = yield* mucDV(toi, 'Thần Thánh: +2 công đến hết lượt', (u) => u.dk === toi && !batDong(u), { y: 'loi' }); if (m) { m.them += 2; bao({ t: 'manh', uid: m.id }); } }
    else if (d.loai === 'H') { const m = yield* mucDV(toi, 'Mê Hoặc: -1 công đến hết vòng', (u) => u.dk === dich && !u.charm.length); if (m) { d.kho = 'tren'; m.charm.push(d); bao({ t: 'me', uid: m.id }); } }
    else if (d.loai === 'I') {
      const q = st.nguoi[dich];
      const da = new Set();
      for (let n = 0; n < 2; n++) {
        const ds = xxSan(q).filter((x) => x.mat !== 'b' && !da.has(x));
        const x = yield* chonMot(toi, `Ảo Ảnh: hạ bậc xúc xắc đối thủ (${n + 1}/2)`, ds.map((y) => ({ v: y, nhan: `${TEN_XX[y.loai]} ${TEN_MAT[y.mat]}`, die: y.id })), { y: 'habac' });
        if (!x) break;
        x.mat = x.mat === 'p' ? 'c' : 'b'; da.add(x); bao({ t: 'doixx', p: dich, id: x.id });
      }
    } else {
      const thay = new Set(), ds = p.boBai.filter((c) => LA[c.k].t === 'dongminh' && !thay.has(c.k) && thay.add(c.k));
      const c = yield* chonMot(toi, 'Lễ Nghi: đưa đồng minh nào về tay?', ds.map((x) => ({ v: x, nhan: ten(x.k), k: x.k })), { y: 'timbai' });
      if (c) { p.boBai.splice(p.boBai.indexOf(c), 1); p.tay.push(c); bao({ t: 'rut', p: toi }); yield* thuongPB(toi, 1, ng); }
    }
  }

  // ---------- thiền ----------
  const coTheThien = (p) => xxSan(p).length > 0 && (p.tay.length > 0 || p.rut.length > 0 || p.phep.length > 0);
  function* thien(p) {
    bao({ t: 'thien', p: p.i }); ghi(`${tenP(p)} thiền.`);
    for (;;) {
      const ds = [...p.tay.map((c) => ({ v: ['tay', c], nhan: `Bỏ trên tay: ${ten(c.k)}`, cid: c.id, k: c.k }))];
      if (p.rut.length) ds.push({ v: ['rut'], nhan: 'Bỏ lá trên cùng chồng rút' });
      for (const s of p.phep) ds.push({ v: ['phep', s], nhan: `Bỏ phép đặt sẵn: ${ten(s.k)}`, phep: s.k, chuSan: p.i });
      ds.push({ v: null, nhan: 'Xong' });
      const r = yield* hoiCau(p.i, 'Thiền: bỏ 1 lá để đổi 1 xúc xắc', ds, { y: 'thien', rieng: true });
      if (!r) return;
      if (r[0] === 'tay') { roiTay(p, r[1]); boVao(r[1]); }
      else if (r[0] === 'rut') boTrenCung(p);
      else { const b = r[1].ban.reduce((a, c) => (c.exh - c.status > a.exh - a.status ? c : a)); r[1].ban.splice(r[1].ban.indexOf(b), 1); boVao(b.card); // bỏ bản đang kiệt sức trước
        if (!r[1].ban.length) p.phep.splice(p.phep.indexOf(r[1]), 1); }
      yield* doiMat(p, 1, 'Thiền');
    }
  }

  // ---------- tấn công ----------
  const duocChan = (a, d) => !d.exh && !d.camChan && !batDong(d) && !(co(a, 'gigantic') && mau(d) <= 1);
  function* tanCong(p) {
    const toi = p.i, q = st.nguoi[doi(toi)], san = p.san.filter((u) => !u.exh && !batDong(u));
    const dich = [{ v: 'pb', nhan: `Đánh Tướng ${ten(q.pb.k)}`, pb: q.i, chuSan: q.i }, ...q.san.filter((u) => chonDuoc(u, toi)).map((u) => ({ v: u, nhan: `Đánh ${moTaDV(u)}`, uid: u.id, chuSan: u.dk })), { v: null, nhan: 'Thôi, không đánh' }];
    const muc = yield* hoiCau(toi, 'Tấn công mục tiêu nào?', dich, { y: 'muctieu' });
    if (!muc) return false;
    let ds;
    if (muc === 'pb') ds = yield* chonNhieu(toi, 'Chọn các đơn vị ra đòn', luaDV(san), { y: 'quandanh' });
    else { const a = yield* chonMot(toi, 'Chọn 1 đơn vị ra đòn', [...luaDV(san), { v: null, nhan: 'Thôi' }], { y: 'quandanh1', muc: muc.id, khongTuDong: true }); ds = a ? [a] : []; }
    if (!ds.length) return false;
    bao({ t: 'khai', uids: ds.map((u) => u.id), muc: muc === 'pb' ? 'pb' + q.i : muc.id });
    ghi(`${tenP(p)} tấn công ${muc === 'pb' ? 'Tướng' : tenDV(muc)} bằng ${ds.map(tenDV).join(', ')}.`);
    // khi tuyên bố tấn công
    for (const a of ds) if (conSan(a) && co(a, 'gaze')) {
      try { const m = yield* mucDV(toi, `Ánh Nhìn của ${tenDV(a)}: đơn vị nào không thể chặn/đỡ?`, (u) => u.dk === q.i, { tuyChon: true }); if (m) { m.camChan = true; bao({ t: 'kiet', uid: m.id }); } } catch (e) { if (!(e instanceof BiHuy)) throw e; }
    }
    // phản ứng của bên thủ
    const c = yield* phanUng(q.i, ['Shadow Strike', 'Strange Copy', 'No Than'], 'Đối thủ tuyên bố tấn công. Phản ứng?', (k) => (k === 'No Than' ? true : k === 'Shadow Strike' ? p.san.some((u) => !ds.includes(u) && chonDuoc(u, q.i)) : q.san.length > 0));
    if (c) {
      boVao(c);
      try {
        if (c.k === 'Shadow Strike') { const m = yield* mucDV(q.i, 'Đòn Lén: 3 sát thương lên đơn vị không tấn công', (u) => u.dk === toi && !ds.includes(u)); if (m) yield* thuongDV(m, 3, { loai: 'phep', ai: q.i }); }
        else if (c.k === 'No Than') yield* thuongCungLuc(ds.map((u) => ({ u, n: 1, ng: { loai: 'phep', ai: q.i } })));
        else {
          const a = yield* mucDV(q.i, 'Mèo Đi Hia: đơn vị nào của bạn biến hình?', (u) => u.dk === q.i, { y: 'loi' });
          const b = a && (yield* mucDV(q.i, 'Chép theo đơn vị nào?', () => true, { y: 'chep' }));
          if (b && conSan(a)) { a.banSao = { k: khoaDV(b), cong: goc(b, 'cong'), mau: goc(b, 'mau'), hoi: goc(b, 'hoi') }; bao({ t: 'manh', uid: a.id }); ghi('Một đơn vị đã biến hình.'); yield* kiemMau(); }
        }
      } catch (e) { if (!(e instanceof BiHuy)) throw e; }
    }
    ds = ds.filter(conSan);
    if (!ds.length) return true;
    if (muc === 'pb') {
      const chan = new Map(), daDung = new Set();
      for (const a of ds) {
        if (a.qua) continue;
        const co_ = q.san.filter((d) => !daDung.has(d) && duocChan(a, d));
        if (!co_.length) continue;
        const d = yield* chonMot(q.i, `Chặn ${moTaDV(a)} bằng đơn vị nào?`, [...luaDV(co_), { v: null, nhan: 'Không chặn' }], { y: 'chan', don: a.id });
        if (d) { chan.set(a, d); daDung.add(d); bao({ t: 'chan', uid: d.id, don: a.id }); }
      }
      const cho = [...ds];
      while (cho.length) {
        const a = yield* chonMot(toi, 'Đánh cặp nào trước?', cho.map((u) => ({ v: u, nhan: `${moTaDV(u)}${chan.has(u) ? ' ⟷ ' + moTaDV(chan.get(u)) : ' → Tướng'}`, uid: u.id, chuSan: toi })), { y: 'thutu' });
        cho.splice(cho.indexOf(a), 1);
        if (!conSan(a)) continue;
        const d = chan.get(a);
        if (d && conSan(d)) yield* giaoChien(a, d, !d.exh);
        else {
          bao({ t: 'danh', uid: a.id, muc: 'pb' + q.i });
          yield* thuongPB(q.i, cong(a), { loai: 'tancong', ai: toi, don: a });
          if (conSan(a)) kiet(a);
        }
      }
    } else {
      const a = ds[0];
      if (!conSan(muc)) return true;
      const gac = [];
      if (!q.pb.guard && !a.qua) gac.push({ v: 'pb', nhan: `Tướng đỡ (chịu ${cong(a)} sát thương)`, pb: q.i, chuSan: q.i });
      for (const d of q.san) if (!a.qua && d !== muc && co(d, 'unitguard') && duocChan(a, d)) gac.push({ v: d, nhan: `${moTaDV(d)} đỡ`, uid: d.id, chuSan: q.i });
      const g = gac.length ? yield* hoiCau(q.i, `${tenDV(a)} đánh ${tenDV(muc)}. Đỡ đòn?`, [...gac, { v: null, nhan: 'Không đỡ' }], { y: 'do', don: a.id, mucTieu: muc.id }) : null;
      if (g === 'pb') {
        q.pb.guard = true; bao({ t: 'danh', uid: a.id, muc: 'pb' + q.i });
        yield* thuongPB(q.i, cong(a), { loai: 'tancong', ai: toi, don: a }, { gac: true });
        if (conSan(a)) kiet(a);
      } else if (g) yield* giaoChien(a, g, true);
      else {
        const phan = !muc.exh && !batDong(muc) && (yield* coKhong(q.i, `${moTaDV(muc)} phản đòn ${moTaDV(a)}?`, { y: 'phandon', don: a.id, mucTieu: muc.id }));
        yield* giaoChien(a, muc, phan);
      }
    }
    return true;
  }
  function* giaoChien(a, d, phan) {
    const na = cong(a), nd = phan ? cong(d) : 0, nhanh = co(a, 'quickstrike'), ai = a.dk, bi = d.dk;
    const after = co(a, 'aftershock'), over = co(a, 'overkill'), alert = co(d, 'alert'), nhao = co(a, 'candauvan');
    bao({ t: 'danh', uid: a.id, muc: d.id });
    const danhD = { u: d, n: na, ng: { loai: 'tancong', ai, don: a } }, danhA = { u: a, n: nd, ng: { loai: 'tancong', ai: bi } };
    if (nhanh) { yield* thuongCungLuc([danhD]); if (phan && conSan(d)) yield* thuongCungLuc([danhA]); }
    else yield* thuongCungLuc(phan ? [danhD, danhA] : [danhD]);
    const haDuoc = !conSan(d);
    if (haDuoc && conSan(a)) {
      if (after) { try { const m = yield* mucDV(ai, 'Dư Chấn: gây 1 sát thương?', () => true, { tuyChon: true }); if (m) yield* thuongDV(m, 1, { loai: 'kinang', ai }); } catch (e) { if (!(e instanceof BiHuy)) throw e; } }
      if (over) yield* thuongPB(bi, 2, { loai: 'kinang', ai });
    }
    if (conSan(a) && !(haDuoc && nhao)) kiet(a);
    if (phan && conSan(d) && !alert) kiet(d);
  }

  // nước đi hợp luật nhưng dễ tự hại: gây hại khi đối thủ không có mục tiêu, hoặc trợ lực khi chỉ có quân địch
  const HAI_DV = ['Molten Gold', 'Steady Gaze', 'Out of the Mist', 'Reflections in the Water', 'Fade Away', 'Close Combat', 'Mist Typhoon'], LOI_DV = ['Root Armor', 'Undying Heart', 'Massive Growth', 'Strengthen', 'Refresh'];
  function canhBao(p, o) {
    const [loai, x] = o.v, q = st.nguoi[doi(p.i)], dichCo = q.san.some((u) => chonDuoc(u, p.i));
    const hai = (loai === 'la' && HAI_DV.includes(x.k)) || (loai === 'xx' && x.loai === 'N') || (loai === 'tuong' && ['Aradel Summergaard', 'Maeoni Viper'].includes(p.pb.k)) || (loai === 'kn' && ['bloodshot', 'distract'].includes(o.kn));
    if (hai && !dichCo) return loai === 'la' && x.k === 'Mist Typhoon' ? 'Đối thủ không có đơn vị nào để trúng đòn.' : 'Đối thủ không có đơn vị nào để nhắm: hiệu ứng sẽ rơi vào quân của bạn.';
    if (loai === 'la' && x.k === 'Seal' && !q.phep.some((s) => !SPELL_GUARD.includes(s.k))) return 'Đối thủ không có phép nào niêm phong được: phép của bạn sẽ bị niêm phong.';
    if ((loai === 'la' || loai === 'kh') && LOI_DV.includes(o.k)) {
      const hop = (u) => (o.k === 'Massive Growth' ? cong(u) <= 2 : o.k === 'Refresh' ? u.exh > 0 : true);
      if (!p.san.some(hop)) return 'Bạn không có quân phù hợp: chỉ có thể dùng lên quân đối thủ.';
    }
    if (loai === 'kh' && x.k === 'Summon Gilder' && (!(p.conj.Gilder > 0) || p.san.length >= p.oSan)) return 'Không gọi thêm Tiểu Yêu được: chỉ gây 1 sát thương.';
    if (loai === 'la' && x.k === 'Out of the Mist' && !p.san.length) return 'Bạn chưa có quân: chỉ được rút 1 lá.';
    if (loai === 'kh' && x.k === 'Summon Blood Puppet' && q.san.length >= q.oSan) return 'Sân đối thủ đã đầy: Hình Nhân sẽ vào sân của bạn.';
    return null;
  }

  // ---------- một lượt ----------
  function* motLuot(i) {
    const p = st.nguoi[i], hdCon = { ...(theCo?.hd ?? { c: 1, p: 1 }) };
    st.luot = i; st.hd = hdCon; st.soLuot++; p.lan = (p.lan ?? 0) + 1;
    for (const q of st.nguoi) { q.daPhanUng = false; q.daJessa = false; }
    bao({ t: 'luot', p: i });
    let daBo = false;
    for (;;) {
      const ds = [];
      for (const c of p.tay) if (!lyDoKhongChoi(p, c, hdCon)) ds.push({ v: ['la', c], nhan: `Đánh ${ten(c.k)}`, cid: c.id, k: c.k, hd: LA[c.k].hd });
      for (const s of p.phep) { const b = s.ban.find((x) => !lyDoKhongKH(p, s, x, hdCon)); if (b) ds.push({ v: ['kh', s, b], nhan: `Kích hoạt ${ten(s.k)}`, phep: s.k, k: s.k, hd: LA[s.k].kh }); }
      for (const u of p.san) if (!lyDoKhongKNDV(p, u, hdCon)) ds.push({ v: ['kn', u], nhan: `${tenDV(u)}: ${KN_DV[knCua(u)].ten}`, uid: u.id, kn: knCua(u), hd: 'p' });
      if (!lyDoKhongTuong(p, hdCon)) ds.push({ v: ['tuong'], nhan: 'Kĩ năng Tướng', tuong: true, hd: 'p' });
      const thay = new Set();
      for (const d of xxSan(p)) if (!lyDoKhongXX(p, d, hdCon)) { ds.push({ v: ['xx', d], nhan: `Sức mạnh ${TEN_XX[d.loai]}`, die: d.id, loaiXX: d.loai, hd: 'p', trung: thay.has(d.loai) }); thay.add(d.loai); }
      if (hdCon.p && coTheThien(p)) ds.push({ v: ['thien'], nhan: 'Thiền', thien: true, hd: 'p' });
      if (hdCon.c && p.san.some((u) => !u.exh && !batDong(u))) ds.push({ v: ['tancong'], nhan: 'Tấn công', tancong: true, hd: 'c' });
      if (hdCon.c) ds.push({ v: ['bo'], nhan: 'Bỏ qua (không làm hành động chính)', bo: true, hd: 'c' });
      else ds.push({ v: ['xong'], nhan: 'Kết thúc lượt', xong: true });
      for (const o of ds) { const c = canhBao(p, o); if (c) o.canhBao = c; }
      // tùy chọn ẩn: khóa / mở khóa một xúc xắc, không tốn hành động
      for (const d of xxSan(p)) ds.push({ v: ['khoa', d], nhan: d.khoa ? 'Mở khóa xúc xắc' : 'Khóa, để dành cho phản ứng', die: d.id, an: true });
      const chon = yield { nguoi: i, chu: 'Lượt của bạn', ds, luot: true, hd: { ...hdCon } };
      const o = ds[chon]; if (!o) continue;
      const [loai, x, y] = o.v;
      if (loai === 'xong') break;
      if (loai === 'khoa') { x.khoa = !x.khoa; continue; }
      if (loai === 'bo') { hdCon.c--; daBo = true; ghi(`${tenP(p)} bỏ qua hành động chính.`); bao({ t: 'bo', p: i }); }
      else {
        try {
          if (loai === 'tancong') { if (yield* tanCong(p)) hdCon.c--; }
          else {
            hdCon[o.hd]--;
            if (loai === 'la') yield* choiLa(p, x);
            else if (loai === 'kh') yield* kichHoat(p, x, y, hdCon);
            else if (loai === 'kn') yield* dungKNDV(p, x);
            else if (loai === 'tuong') yield* dungTuong(p);
            else if (loai === 'xx') yield* sucManh(p, x);
            else if (loai === 'thien') yield* thien(p);
          }
        } catch (e) { if (!(e instanceof BiHuy)) throw e; ghi('Hiệu ứng bị hủy.'); }
        yield* kiemMau(); kiemThang(); yield* kiemPha();
      }
    }
    for (const u of moiDV()) { u.them = 0; u.qua = false; u.camChan = false; if (u.banSao) u.banSao = null; }
    yield* kiemMau(); kiemThang(); yield* kiemPha();
    return daBo;
  }

  // ---------- quái khổng lồ: không bài, không xúc xắc; mỗi vòng ra vài chiêu, chiêu kế tiếp luôn được báo trước ----------
  const soChieu = (p) => (p.pb.wound * 2 >= p.pb.mau ? 3 : 2);
  function rutChieu(p, cu = null) { const ds = DL[p.pb.k].chieu.filter((k) => k !== cu && !(['cacon', 'mocre'].includes(k) && p.san.length >= p.oSan - 1) && !(k === 'gam' && p.gam)); return ds[Math.floor(rnd() * ds.length)]; }
  const CHIEU = {
    *danhManh(n, ng) { const u = quanManh(0)[0]; if (u) yield* thuongDV(u, n, ng); else yield* thuongPB(0, n, ng); },
    *moiQuan(n, ng) { yield* thuongCungLuc(st.nguoi[0].san.map((u) => ({ u, n, ng }))); },
  };
  function* raChieu(p, k) {
    const ng = { loai: 'kinang', ai: p.i }, g = ['cacon', 'mocre', 'gam'].includes(k) ? 0 : p.gam; if (g) p.gam = 0;
    if (k === 'quay') yield* CHIEU.danhManh(2 + g, ng);
    else if (k === 'quatduoi' || k === 'quatcanh') yield* CHIEU.danhManh(3 + g, ng);
    else if (k === 'song') { for (const u of quanManh(0).slice(0, 2)) kiet(u); yield* thuongPB(0, 1 + g, ng); }
    else if (k === 'nuot') { const ds = quanManh(0), u = ds[ds.length - 1]; if (u) { if (yield* ha(u, ng)) go('pb' + p.i, 2); if (g) yield* thuongPB(0, g, ng); } else yield* thuongPB(0, 3 + g, ng); }
    else if (k === 'cacon' || k === 'mocre') for (let n = 0; n < 2; n++) yield* trieuDB(p.i, k === 'cacon' ? 'Ca Con' : 'Re Quai');
    else if (k === 'bay') yield* thuongPB(0, 1 + p.san.length + g, ng);
    else if (k === 'resiet') { const u = quanManh(0)[0]; if (u) { kiet(u); yield* thuongDV(u, 1 + g, ng); } else yield* thuongPB(0, 2 + g, ng); }
    else if (k === 'hutnhua') { yield* thuongPB(0, 2 + g, ng); go('pb' + p.i, 2); }
    else if (k === 'baola') yield* CHIEU.moiQuan(1 + g, ng);
    else if (k === 'phunlua') { yield* CHIEU.moiQuan(1 + g, ng); yield* thuongPB(0, 1 + g, ng); }
    else if (k === 'laodau') yield* thuongPB(0, 3 + g, ng);
    else if (k === 'gam') p.gam = 2;
  }
  function* luotQuai(p) {
    st.luot = p.i; st.hd = { c: 0, p: 0 }; st.soLuot++;
    for (const q of st.nguoi) { q.daPhanUng = false; q.daJessa = false; }
    if (p.daDi >= soChieu(p)) { ghi(`${ten(p.pb.k)} nghỉ lấy sức.`); return true; }
    bao({ t: 'luot', p: p.i });
    const k = p.chieu; yield { nguoi: p.i, chu: `${ten(p.pb.k)} ra chiêu`, ds: [{ v: k, nhan: CHIEU_QUAI[k][0] }], y: 'chieu' };
    p.daDi++; p.chieu = null; bao({ t: 'chieu', p: p.i, k }); ghi(`${ten(p.pb.k)}: ${CHIEU_QUAI[k][0]}.`);
    try { yield* raChieu(p, k); } catch (e) { if (!(e instanceof BiHuy)) throw e; }
    p.chieu = rutChieu(p, k);
    yield* kiemMau(); kiemThang(); yield* kiemPha();
    return false;
  }

  // ---------- thế cờ bày sẵn ----------
  // theCo: { ta: { con, tay: [k], san: [k | { k, exh, wound, status, gan: [k] }], phep: [k | { k, exh, status }], xx: 'NpNcEb', rut: [k], bo: [k], conj: {k: n}, exh }, dich: {...} }
  function baySan() {
    st.vong = theCo.vong ?? 1;
    for (const p of st.nguoi) {
      const f = theCo[p.i ? 'dich' : 'ta'], la = (k) => ({ id: idSau++, k, chu: p.i });
      p.pb.wound = p.pb.mau - f.con; p.pb.exh = f.exh ?? 0; p.pb.guard = !!f.guard;
      p.tay = (f.tay ?? []).map(la); p.rut = (f.rut ?? []).map(la).reverse(); p.boBai = (f.bo ?? []).map(la); Object.assign(p.conj, f.conj);
      p.san = (f.san ?? []).map((x) => { const o = typeof x === 'string' ? { k: x } : x, u = taoDV(o.k, p.i, p.i, LA[o.k] ? la(o.k) : null); p.conj[o.k] ??= 0; u.exh = o.exh ?? 0; u.wound = o.wound ?? 0; u.status = o.status ?? 0; u.gan = (o.gan ?? []).map(la); return u; });
      p.phep = []; for (const x of f.phep ?? []) { const o = typeof x === 'string' ? { k: x } : x; let s = p.phep.find((y) => y.k === o.k); if (!s) { s = { k: o.k, ban: [] }; p.phep.push(s); } s.ban.push({ card: la(o.k), exh: o.exh ?? 0, status: o.status ?? 0, wound: 0 }); }
      const xx = (f.xx ?? '').match(/../g) ?? []; p.xx = xx.map((c) => ({ id: idSau++, chu: p.i, loai: c[0], mat: c[1], kho: 'san' }));
    }
  }

  // ---------- một vòng ----------
  function* chuanBi() {
    st.pha = 'chuanbi';
    for (const p of st.nguoi) for (const d of p.xx) { d.khoa = false; if (d.kho === 'dung') { d.kho = 'san'; tung(d); } }
    bao({ t: 'tung' });
    st.dauVongTruoc = st.nguoi.map((p) => p.pb.wound); // để Thần Thời Gian quay lui
    if (phe[0]?.giap) st.nguoi[0].giap = phe[0].giap;
    if (quai) { const p = st.nguoi[1]; p.daDi = 0; p.chieu ??= rutChieu(p); st.dau = 0; }
    else if (st.vong === 1) {
      // tung đồng xu: người 1 chọn mặt, đối thủ nhận mặt còn lại; ra mặt ai thì người đó quyết
      const TEN_XU = { troi: 'Mặt Trời', trang: 'Mặt Trăng' };
      const mat = yield* hoiCau(0, 'Chọn một mặt đồng xu, đối thủ lấy mặt còn lại', Object.entries(TEN_XU).map(([v, nhan]) => ({ v, nhan })), { y: 'matxu' });
      const ra = rnd() < .5 ? 'troi' : 'trang', w = ra === mat ? 0 : 1;
      bao({ t: 'xu', ra, nguoi: w });
      st.dau = yield* hoiCau(w, `Đồng xu ra ${TEN_XU[ra]}, bạn được chọn. Ai đi trước?`, [{ v: w, nhan: 'Tôi đi trước' }, { v: doi(w), nhan: 'Đối thủ đi trước' }], { y: 'ditruoc' });
      ghi(`Đồng xu ra ${TEN_XU[ra]}.`); // ghi sau khi xu đã rơi để không lộ trước
    }
    const thu = [st.dau, doi(st.dau)];
    for (const i of thu) {
      const p = st.nguoi[i];
      if (p.tay.length && st.vong > 1) {
        const bo_ = yield* chonNhieu(i, 'Bỏ bớt lá trên tay trước khi rút? (có thể không bỏ)', p.tay.map((c) => ({ v: c, nhan: ten(c.k), cid: c.id, k: c.k })), { y: 'bodau', rieng: true });
        for (const c of bo_) { roiTay(p, c); boVao(c); }
      }
    }
    // luật riêng của màn: xúc xắc mặt mạnh có sẵn, sương mù hạ bậc
    for (const p of st.nguoi) {
      for (const d of xxSan(p).filter((x) => x.mat !== 'p').slice(0, F(p.i, 'xxManh') ?? 0)) d.mat = 'p';
      if (st.chung.suongMu) for (const d of xxSan(p).filter((x) => x.mat === 'p').slice(0, st.chung.suongMu)) d.mat = 'c';
    }
    const thieu = thu.map((i) => rutBai(st.nguoi[i], Math.max(0, (quai && i === 1 ? 0 : F(i, 'rut') ?? 5) - st.nguoi[i].tay.length)));
    // mệt mỏi: lần lượt từng dấu
    for (let n = 0; n < Math.max(...thieu); n++) for (let j = 0; j < 2; j++) if (n < thieu[j]) { const p = st.nguoi[thu[j]]; if (!themThuong(p, 1, { boGiap: true })) continue; bao({ t: 'thuong', pb: p.i, n: 1, met: true }); ghi(`${tenP(p)} hết bài: 1 sát thương mệt mỏi.`); kiemThang(); }
    for (const i of thu) {
      const p = st.nguoi[i];
      for (const u of [...p.san]) if (co(u, 'overtime') && p.rut.length) {
        const so = yield* hoiCau(i, `${tenDV(u)} (Rút Thêm): rút thêm mấy lá?`, [2, 1, 0].map((x) => ({ v: x, nhan: `Rút ${x}` })), { y: 'rutthem' });
        rutBai(p, so);
      }
    }
    for (const i of thu) for (const u of [...st.nguoi[i].san]) if (co(u, 'memorydrain')) {
      const q = st.nguoi[doi(i)];
      if (!q.tay.length) continue;
      const c = yield* chonMot(q.i, `${tenDV(u)} (Rút Trí Nhớ): chọn 1 lá trên tay để bỏ`, q.tay.map((x) => ({ v: x, nhan: ten(x.k), cid: x.id, k: x.k })), { y: 'bobai', rieng: true });
      roiTay(q, c); boVao(c); ghi(`${tenP(q)} bỏ ${ten(c.k)}.`);
    }
    yield* dauVongTrum();
  }
  // hai Tướng cùng chịu sát thương; nếu cùng gục thì ai còn nhiều máu hơn trước đó sẽ thắng
  function thuongHaiTuong(n) {
    const con = st.nguoi.map((p) => p.pb.mau - p.pb.wound);
    for (const p of st.nguoi) { const x = themThuong(p, n); if (x) bao({ t: 'thuong', pb: p.i, n: x, lua: true }); }
    if (con.every((x) => x <= n) && con[0] !== con[1]) st.nguoi[con[0] > con[1] ? 0 : 1].pb.wound = st.nguoi[con[0] > con[1] ? 0 : 1].pb.mau - 1;
    kiemThang();
  }
  function* hoiSuc() {
    st.pha = 'hoisuc';
    for (const u of moiDV()) if (hoi(u) > 0) go(u, hoi(u));
    for (const p of st.nguoi) {
      for (const u of p.san) u.exh = Math.max(0, u.exh - 1);
      for (const s of p.phep) for (const b of s.ban) b.exh = Math.max(0, b.exh - 1);
      p.pb.exh = Math.max(0, p.pb.exh - 1); p.pb.guard = false;
    }
    for (const i of [st.dau, doi(st.dau)]) {
      const p = st.nguoi[i], ds = xxSan(p);
      const bo_ = yield* chonNhieu(i, 'Chọn xúc xắc muốn tung lại ở vòng sau', ds.map((d) => ({ v: d, nhan: `${TEN_XX[d.loai]} ${TEN_MAT[d.mat]}`, die: d.id, loaiXX: d.loai, mat: d.mat })), { y: 'tunglai' });
      for (const d of bo_) d.kho = 'dung';
    }
    for (const u of moiDV()) { for (const d of u.charm) d.kho = 'dung'; u.charm = []; }
    // hiệu ứng cuối vòng
    st.pha = 'cuoivong';
    for (const i of [st.dau, doi(st.dau)]) {
      for (const u of [...st.nguoi[i].san]) {
        if (!conSan(u)) continue;
        if (u.gan.some((g) => g.k === 'Fade Away')) { yield* ha(u, { loai: 'khac', ai: null }, { loaiBo: true }); continue; }
        if (co(u, 'cursed')) yield* thuongPB_dat(u.dk, 1);
        if (co(u, 'londan') && u.status < 3) { u.status++; bao({ t: 'manh', uid: u.id }); ghi(`${tenDV(u)} lớn thêm.`); }
        if (co(u, 'no') && conSan(u)) { // trứng nở: đổi thành Rồng Con ngay tại chỗ
          const q = st.nguoi[u.chu], dau = u.status; bao({ t: 'no', uid: u.id }); thaoRa(u); veChoCu(u);
          const x = q.conj['Rong Con'] > 0 ? yield* goiRa(u.chu, 'Rong Con', u.dk) : null; if (x) x.status = dau;
        }
        if (co(u, 'anxanh')) for (const x of st.nguoi[i].san) if (x !== u && x.wound) go(x, x.wound);
      }
      for (const u of moiDV().filter((x) => x.dk === i)) for (const g of [...u.gan]) if (FLEETING.includes(g.k)) { u.gan.splice(u.gan.indexOf(g), 1); boVao(g); }
      yield* kiemMau();
    }
    if (st.chung.nuiLua) { ghi(`Dung nham trào lên: mỗi Tướng chịu ${st.chung.nuiLua} sát thương.`); thuongHaiTuong(st.chung.nuiLua); }
    // luật thêm để ván luôn kết thúc: hết bài mà tay còn đủ 5 lá thì luật gốc không gây mệt mỏi, hai bên có thể bỏ qua mãi
    if (st.vong >= TU_CHIEN) { const n = st.vong - TU_CHIEN + 1; ghi(`Tử chiến: mỗi Tướng chịu ${n} sát thương.`); thuongHaiTuong(n); }
    kiemThang();
    yield* kiemPha();
    if (mucTieu?.vong && st.vong >= mucTieu.vong) { ghi(mucTieu.loai === 'tru' ? 'Bạn đã trụ vững!' : 'Người cầm đèn đã an toàn!'); ketThuc(0); }
    for (const p of st.nguoi) { const n = (F(p.i, 'hoiTuong') ?? 0) + (st.chung.thieng ?? 0); if (n) go('pb' + p.i, n); }
    // Thần Thời Gian: cuối vòng 3, 6, 9 trả vết thương của mình về mức đầu vòng
    if (st.vong % 3 === 0) for (const p of st.nguoi) if (F(p.i, 'lui') && p.pb.wound > st.dauVongTruoc[p.i]) { const n = p.pb.wound - st.dauVongTruoc[p.i]; ghi(`Thời gian quay lui: xóa ${n} vết thương của ${ten(p.pb.k)}.`); bao({ t: 'trum', p: p.i, k: 'lui' }); go('pb' + p.i, n); }
    st.dau = doi(st.dau);
  }
  function* thuongPB_dat(i, n) { const p = st.nguoi[i]; n = themThuong(p, n); if (!n) return; bao({ t: 'thuong', pb: i, n }); ghi(`Lời nguyền: Tướng ${ten(p.pb.k)} nhận ${n} dấu bị thương.`); }

  // quân và phép có sẵn từ đầu ván (màn chơi)
  function datSan() {
    for (const p of st.nguoi) {
      const f = phe[p.i] ?? {};
      const layLa = (k) => { const n = p.rut.findIndex((c) => c.k === k); return n >= 0 ? p.rut.splice(n, 1)[0] : { id: idSau++, k, chu: p.i }; };
      for (const k of f.san ?? []) if (p.san.length < p.oSan) { if (!LA[k] && p.conj[k] > 0) p.conj[k]--; else if (!LA[k]) p.conj[k] ??= 0; p.san.push(taoDV(k, p.i, p.i, LA[k] ? layLa(k) : null)); }
      for (const k of f.phep ?? []) { let x = p.phep.find((y) => y.k === k); if (!x) { if (p.phep.length >= p.oPhep) continue; x = { k, ban: [] }; p.phep.push(x); } x.ban.push({ card: layLa(k), exh: 0, status: 0, wound: 0 }); }
    }
  }
  function* chay() {
    try {
      if (!tu && theCo) baySan();
      else if (!tu) {
        datSan();
        // 5 lá đầu
        for (const i of [0, 1]) {
          const p = st.nguoi[i];
          const thay = new Set(), khac = p.rut.filter((c) => !thay.has(c.k) && thay.add(c.k));
          const goiY = [...(tayDau[i] ?? GOI_Y_TAY[p.bo] ?? [])].filter((k) => khac.some((c) => c.k === k));
          for (const c of khac) if (goiY.length < 5 && !goiY.includes(c.k)) goiY.push(c.k);
          let chon = [];
          if (quai && i === 1) continue;
          if (chonTay[i]) chon = yield* chonNhieu(i, 'Chọn 5 lá khác nhau làm tay đầu', khac.map((c) => ({ v: c, nhan: ten(c.k), k: c.k, goiY: goiY.includes(c.k) })), { y: 'tay', toiThieu: 5, toiDa: 5, rieng: true });
          if (chon.length !== 5) chon = goiY.map((k) => khac.find((c) => c.k === k));
          for (const c of chon) { p.rut.splice(p.rut.indexOf(c), 1); p.tay.push(c); }
        }
      }
      let noi = tu;
      for (;;) {
        let ai, boLien = 0, an = 0;
        if (noi) { ({ ai, boLien, an } = noi); noi = null; }
        else if (theCo && !st.soLuot) ai = 0;
        else {
          st.vong++; bao({ t: 'vong', n: st.vong }); ghi(`— Vòng ${st.vong} —`);
          yield* chuanBi();
          ai = st.dau;
        }
        st.pha = 'luot';
        while (boLien < 2) {
          if (!im) { api.anh = { nguoi: chepNguoi(st.nguoi), vong: st.vong, dau: st.dau, soLuot: st.soLuot, seed, idSau, ai, boLien, an, chung: { ...st.chung }, dauVongTruoc: st.dauVongTruoc }; api.tuAnh = []; }
          const daBo = quai && ai === 1 ? yield* luotQuai(st.nguoi[1]) : yield* motLuot(ai);
          if (mucTieu?.loai === 'theco') { ghi('Hết lượt mà chưa hạ được đối thủ.'); ketThuc(1); }
          boLien = daBo ? boLien + 1 : 0;
          ai = doi(ai);
          if (++an > 200) break;
        }
        yield* hoiSuc();
      }
    } catch (e) { if (!(e instanceof HetVan)) throw e; }
    return st.thang;
  }
  // xáo những gì người `toi` không được thấy (tay + chồng rút đối thủ, thứ tự chồng rút của mình) để máy không nhìn trộm
  function xaoAn(toi, hatMoi) {
    seed = (hatMoi % 2147483646) || 1;
    const q = st.nguoi[doi(toi)], n = q.tay.length, theoId = (a, b) => a.id - b.id, het = xao([...q.tay, ...q.rut].sort(theoId)); // xếp lại trước khi xáo để kết quả không lộ thứ tự thật
    q.tay.splice(0, n, ...het.slice(0, n)); q.rut.splice(0, q.rut.length, ...het.slice(n));
    xao(st.nguoi[toi].rut.sort(theoId));
  }

  // thông tin cho màn hình
  const api = {
    st, ten, tenDV, cong, mau, hoi, co, khoaDV, DL, timDV, batDong, conAn, conPha, nguongPha, F, congSan, soChieu,
    lyDo: {
      la: (p, c, hd) => lyDoKhongChoi(p, c, hd), kh: (p, s, b, hd) => lyDoKhongKH(p, s, b, hd),
      tuong: (p, hd) => lyDoKhongTuong(p, hd), dv: (p, u, hd) => lyDoKhongKNDV(p, u, hd), xx: (p, d, hd) => lyDoKhongXX(p, d, hd),
    },
    giaKichHoat, timXX, xaoAn, cauHinh, anh: null, tuAnh: null,
  };
  const dong = chay(); let daMo = false;
  api.chay = { next(v) { if (daMo) api.tuAnh?.push(v); daMo = true; return dong.next(v); } };
  // dựng lại ván ở đúng câu hỏi hiện tại (từ đầu lượt), để tính thử
  api.nhanBan = () => {
    if (!api.anh) return null;
    const v = taoVan({ ...cauHinh, tu: api.anh, im: true });
    let r = v.chay.next();
    for (const a of api.tuAnh) r = v.chay.next(a);
    return { van: v, r };
  };
  return api;
}
