// Giao diện sàn đấu: hỏi - đáp với máy luật (LU), đối thủ máy (MY), vẽ bàn và hiệu ứng.
(() => {
  const $ = (id) => document.getElementById(id);
  const tao = (tag, cls, chu) => { const e = document.createElement(tag); if (cls) e.className = cls; if (chu !== undefined) e.textContent = chu; return e; };
  const nutBam = (chu, cls, f) => { const b = tao('button', cls, chu); b.type = 'button'; if (f) b.addEventListener('click', f); return b; };
  const BO = [['trung', 'Tiếng Trung'], ['anh', 'Tiếng Anh'], ['nhat', 'Tiếng Nhật'], ['han', 'Tiếng Hàn'], ['phap', 'Tiếng Pháp'], ['nghe', 'BC + HSKK + TOEIC'], ['viet', 'Lạc Hồng']];
  const DU = { trung: TT_trung.THE_TRUNG, anh: TT_anh.THE_ANH, nhat: TT_nhat.THE_NHAT, han: TT_han.THE_HAN, phap: TT_phap.THE_PHAP, nghe: TT_nghe.THE_NGHE, viet: TT_viet.THE_VIET, tiepvien: TT_them.THE_TIEPVIEN, dacbiet: TT_them.THE_DACBIET, ...TT_them.THE_QUAI };
  const LOAI = { N: 'tunhien', H: 'mehoac', E: 'lenghi', I: 'aoanh', S: 'dongcam', T: 'thoigian', D: 'thanthanh' }, MAT = { p: 'manh', c: 'lop', b: 'coban' };
  const SUC_MANH = {
    N: 'Gây 1 sát thương lên một đơn vị.', H: 'Đặt xúc xắc lên đơn vị đối thủ: -1 công đến hết vòng.',
    I: 'Hạ 2 xúc xắc đang sẵn của đối thủ, mỗi viên 1 bậc.', E: 'Đưa 1 đồng minh từ chồng bỏ về tay, rồi Tướng mình chịu 1 sát thương.',
    S: 'Gỡ 1 dấu bị thương khỏi một đơn vị hoặc Tướng của bạn.', T: 'Gỡ 1 dấu kiệt sức khỏi một đơn vị hoặc một phép đặt sẵn của bạn.', D: 'Một đơn vị của bạn được +2 công đến hết lượt.',
  };
  const nho = (k, v) => { try { if (v === undefined) return localStorage.getItem('san.' + k); localStorage.setItem('san.' + k, v); } catch { return null; } return null; };
  const hop = (v, ds, md) => (ds.includes(v) ? v : md);
  const MA_BO = BO.map((b) => b[0]);
  // bộ tự xây (app lưu); tt.ta là tên tộc hoặc 'rieng0'..'rieng2'
  const RIENG = window.BODAU?.() ?? [];
  const BO_TA = [...BO, ...RIENG.map((r) => [r.ma, r.ten])];
  const cuaTa = () => { const r = RIENG.find((x) => x.ma === tt.ta); return r ? { ta: r.d.tuong, rieng: r.d } : { ta: tt.ta }; };
  // âm lượng lấy từ Cài đặt của app; mức 50 ở đó bằng mức gốc của sàn đấu
  const GOC = { nhac: .45, tieng: .7 };
  const amApp = (loai) => GOC[loai] * window.AMTHANH.doc(loai) / 50;
  const tt = {
    san: hop(nho('san'), SAN.SAN.map((s) => s.ma), 'thiendinh'), ta: hop(nho('ta'), BO_TA.map((b) => b[0]), 'trung'), dich: hop(nho('dich'), MA_BO, 'anh'),
    muc: hop(nho('muc'), ['man', 'thuthach', 'may', 'hai'], 'man'), cap: +(nho('cap') ?? 2), tc: hop(nho('tc'), Object.keys(MY.TINH_CACH), 'canbang'), tuChon: nho('tuChon') === '1',
    nhanh: nho('nhanh') === '1', toNhac: amApp('nhac'), toTieng: amApp('tieng'), bai: nho('bai') ?? 'auto', hoiBo: nho('hoiBo') !== '0', goc: nho('goc') === '1', nhacTH: nho('nhacTH') !== '0', mach: nho('mach') !== '0', chuong: +(nho('chuong') ?? 0),
  };
  if (!MY.CAP_DO[tt.cap]) tt.cap = 2;
  if (!MAN.CHUONG[tt.chuong]) tt.chuong = 0;
  // tiến độ chiến dịch: { 'chương-màn': mặt nạ bit của 3 sao }
  let tienDo = {}; try { tienDo = JSON.parse(nho('tiendo')) || {}; } catch { tienDo = {}; }
  const demSao = (m) => [1, 2, 4].filter((b) => m & b).length;
  const daQua = (c, m) => !!((tienDo[`${c}-${m}`] || 0) & 1);
  const daMo = (c, m) => MAN.MO_HET || (m > 0 ? daQua(c, m - 1) : MAN.CHUONG[c].moSau ? daQua(...MAN.CHUONG[c].moSau) : c === 0 || daQua(c - 1, MAN.CHUONG[c - 1].man.length - 1));

  // ---- thử thách: leo tháp đang dở, quái đã hạ, thế cờ đã giải ----
  const docJ = (k, md) => { try { return JSON.parse(nho(k)) ?? md; } catch { return md; } };
  let thap = docJ('thap', null), daHa = docJ('quai', {}), daGiai = docJ('co', {}), kyLuc = +(nho('kyluc') ?? 0) || 0;
  const luuThap = (t) => { thap = t; nho('thap', t ? JSON.stringify(t) : ''); };
  const DL_LUAT = { du: DU, LA: LU.LA, tenGoc: LU.tenGoc, XX_BO: LU.XX_BO };
  const canBang = (c) => (c.cb ? LU.MAU_CAN_BANG : null);
  const QUAI = [['ngutinh', 'Ngư Tinh', 'longcung', 'Biển này là của ta. Thuyền nào qua cũng phải nộp mạng.'], ['moctinh', 'Mộc Tinh', 'rungtrang', 'Rễ ta ăn sâu nghìn năm. Ngươi nhổ nổi không?'], ['chantinh', 'Chằn Tinh', 'nuilua', 'Lâu lắm rồi mới có người tự tìm tới miệng ta!']];
  const lanThu = {}, xemGiai = new Set(); // thế cờ: số lần thử và đã xem lời giải chưa (trong phiên chơi này)
  const tuongCua = (b) => DU[b].find((t) => t.loai === 'Tướng');
  // "màn" dùng cho các chế độ ngoài chiến dịch: cùng dạng với một màn trong man-thongtin.js để phần hiển thị dùng chung
  function manThuThach(c) {
    if (c.quai) { const q = QUAI.find((x) => x[0] === c.quai); return { loaiTT: 'quai', ten: q[1], anh: q[1], san: q[2], loi: q[3], trum: true, cap: 1, tc: 'canbang', bo: c.quai, phe: {}, nhac: 'sanquai' }; }
    if (c.co !== undefined) { const t = CO.THE_CO[c.co]; return { loaiTT: 'co', ten: t.ten, anh: tuongCua(t.bo[1]).ten, san: t.san, loi: t.loi ?? 'Một lượt để kết thúc.', cap: 1, tc: 'canbang', bo: t.bo[1], theCo: c.co, mucTieu: { loai: 'theco' }, phe: {}, nhac: 'theco' }; }
    if (c.thap) {
      const g = THAP.tangCua(c.thap), so = `Tầng ${c.thap.tang + 1}`;
      if (g.trum) { const m = MAN.CHUONG[g.trum[0]].man[g.trum[1]]; return { ...m, loaiTT: 'thap', ten: `${so}: ${m.ten}`, san: m.san ?? MAN.CHUONG[g.trum[0]].san, cap: g.cap }; }
      if (g.quai) { const q = QUAI.find((x) => x[0] === g.quai); return { loaiTT: 'thap', ten: `${so}: ${q[1]}`, anh: q[1], san: q[2], loi: q[3], trum: true, cap: 1, tc: 'canbang', bo: g.quai, phe: {}, nhac: 'sanquai' }; }
      return { loaiTT: 'thap', ten: `${so}: ${tuongCua(g.bo).ten}`, anh: tuongCua(g.bo).ten, san: SAN.SAN.find((x) => x.bo === g.bo)?.ma ?? 'thiendinh', loi: 'Muốn lên nữa thì qua ta đã.', cap: g.cap, tc: g.tc, bo: g.bo, phe: {}, chung: g.chung, nhac: 'leothap' };
    }
    return null;
  }

  // ---- nhạc nền ----
  const NHAC = NH.taoMayPhat(); NHAC.datTo('nhac', tt.toNhac); NHAC.datTo('tieng', tt.toTieng);
  // nhạc theo tình huống trong trận: xét sau mỗi nước đi; vào và ra ở hai mức khác nhau, và giữ mỗi bài ít nhất `giuNhac` ms để không nhảy qua lại
  let thHT = null, daThua = false, lucDoi = -1e9, henNhac = null, giuNhac = 14000;
  // nhớ là mình từng nguy kịch; xét lại từng nước cả khi phát lại ván (hoàn tác, mở lại ván dở)
  function nhoNguy() { const [a, b] = van.st.nguoi.map((p) => (p.pb.mau - p.pb.wound) / p.pb.mau); if (cheDo === 'may' && a <= .3 && a < b) daThua = true; }
  function tinhHuong() {
    const st = van.st; if (st.xong || !tt.nhacTH || manHT?.loaiTT === 'co' || manHT?.theCo !== undefined) return null;
    const [a, b] = st.nguoi.map((p) => (p.pb.mau - p.pb.wound) / p.pb.mau), quan = st.nguoi[0].san.length + st.nguoi[1].san.length, muc = (ma, vao, ra) => (thHT === ma ? ra : vao);
    nhoNguy();
    if (st.vong >= 10) return 'tuchien';
    if (cheDo === 'may') { // chơi hai người chung máy thì không có "phe mình"
      if (daThua && a >= b) return 'loinguoc';
      if (a <= muc('nguykich', .3, .4)) return 'nguykich';
      if (manHT?.trum && b <= .5) return 'trumno';
      if (b <= muc('thuathang', .3, .4)) return 'thuathang';
    }
    return quan >= muc('dongquan', 8, 6) ? 'dongquan' : null;
  }
  const nhacSanh = () => (tt.muc === 'thuthach' ? 'leothap' : tt.muc === 'thuvien' ? 'thuvien' : tt.muc === 'man' ? 'bando' : 'sanh');
  // ván kéo dài thì đổi gió: vòng 4-5 và 8-9 dùng bài khác, vòng 6-7 về bài của bàn đấu
  const doiGio = () => { const v = van.st.vong; return !tt.nhacTH || van.st.xong || v < 4 || v === 6 || v === 7 || v > 9 ? null : ((cauHinh.hat || 0) + (v > 7 ? 1 : 0)) % 2 ? 'chophep' : 'gioduongxa'; };
  // sau mỗi nước đi: đổi bài nếu tình huống đổi
  function capNhatNhac() {
    clearTimeout(henNhac); if (!van || van.st.xong || !$('caiDat').hidden || tt.bai !== 'auto') return;
    const cu = thHT, moi = tinhHuong(), con = giuNhac - (performance.now() - lucDoi);
    if (moi === cu) { doiNhac(); return; }
    if (con > 0) henNhac = setTimeout(capNhatNhac, con + 20); else doiNhac();
  }
  function doiNhac(ma) {
    clearTimeout(henNhac);
    if (ma) { NHAC.phat(ma); return; }
    const sanh = !van || !$('caiDat').hidden; if (sanh) { NHAC.phat(nhacSanh()); return; }
    if (tt.bai === 'auto') { const th = tinhHuong(); if (th !== thHT) { thHT = th; lucDoi = performance.now(); } if (th) { NHAC.phat(th); return; } }
    NHAC.phat(tt.bai !== 'auto' && NTT.BAI_NHAC.some((b) => b.ma === tt.bai) ? tt.bai : manHT?.nhac ? manHT.nhac : manHT?.trum ? (['6-5', '9-4'].includes(cauHinh.man?.join('-')) ? 'trumcuoi' : 'trum') : doiGio() ?? (cheDo === 'hai' ? 'giaohuu' : SAN.nhacSan(sanHT())));
  }
  addEventListener('pointerdown', () => NHAC.danhThuc(), true); addEventListener('keydown', () => NHAC.danhThuc(), true);
  document.addEventListener('visibilitychange', () => NHAC.ngu(document.hidden));

  // ---- hình (vẽ một lần, chép ra khi cần) ----
  const kho = new Map();
  const nhoHinh = (k, f) => { if (!kho.has(k)) kho.set(k, f()); const cv = kho.get(k); if (!cv) return tao('canvas'); const c = tao('canvas'); c.width = cv.width; c.height = cv.height; c.getContext('2d').drawImage(cv, 0, 0); return c; };
  const hinhLa = (ten) => nhoHinh('la:' + ten, () => BUT.veThe(ten));
  const pk = (ma) => nhoHinh('pk:' + ma, () => PK.vePhuKien(ma));
  const tr = (ma, k = 0) => nhoHinh(`tr:${ma}:${k}`, () => TR.veTran(ma, k));
  const icon = (ma) => nhoHinh('nut:' + ma, () => NUT.veNut(ma) ?? HM.veMan(ma));
  const chanDung = (ten, vien) => nhoHinh(`cd:${ten}:${vien}`, () => HM.veChanDung(ten, vien));
  const khungHU = (ma, k) => nhoHinh(`hu:${ma}:${k}`, () => TR.veTran('hu-' + ma, k) ?? HM.veMan('hu-' + ma, k));
  const hinhXX = (d) => pk(`xx-${LOAI[d.loai]}-${MAT[d.mat]}`);

  let van = null, hoiHT = null, bot = null, xem = 0, cheDo = 'may', cauHinh = null, manHT = null, lichSu = [], moc = [], hen = null, ketLuot = false, phien = 0, conGoiY = Infinity, pheHT = [{}, {}];

  // ---- nền ----
  const nen = $('nen'), hat = $('hat'); let rongNen = 480, khungHat = 0;
  const sanHT = () => manHT?.san ?? (manHT && cauHinh.man ? MAN.CHUONG[cauHinh.man[0]].san : tt.san);
  const veNen = () => { rongNen = Math.max(360, Math.min(680, Math.round(SAN.CAO * innerWidth / Math.max(1, innerHeight)))); for (const c of [nen, hat]) { c.width = rongNen; c.height = SAN.CAO; c.style.objectFit = 'cover'; } SAN.veSan(nen.getContext('2d'), sanHT(), rongNen); };
  const itChuyenDong = document.documentElement.dataset.motion === 'tat' || matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!itChuyenDong) setInterval(() => document.hidden || SAN.veHat(hat.getContext('2d'), sanHT(), rongNen, ++khungHat), 120);

  // ---- ván đấu ----
  const chon = new Set();
  const TEN = () => (cheDo === 'may' ? [cauHinh?.dongDoi ? `Người ${((van?.st.nguoi[0].lan ?? 1) + 1) % 2 + 1}` : 'Bạn', manHT?.ten ?? 'Máy'] : ['Người 1', 'Người 2']);
  const luotToi = () => !!hoiHT && hoiHT.nguoi === xem && !(cheDo === 'may' && hoiHT.nguoi === 1);
  const luu = () => { if (van) nho('van6', van.st.xong ? '' : JSON.stringify({ c: cauHinh, l: lichSu })); };

  function taoVanMoi(c) {
    clearTimeout(hen); phien++; cauHinh = c; cheDo = c.cheDo; xem = 0; lichSu = []; moc = []; ketLuot = false; chon.clear(); daThua = false;
    manHT = c.man ? MAN.CHUONG[c.man[0]].man[c.man[1]] : manThuThach(c); conGoiY = manHT ? c.goiY ?? 3 : Infinity;
    const bu = (b) => (c.cb ? { mau: LU.MAU_CAN_BANG[b] ?? 0 } : {}); // cb 2: hai bên máu cân bằng; true: ván lưu khi chỉ người chơi được chỉnh; không có: máu gốc
    const T0 = { chonTay: [c.tuChon, cheDo === 'hai' && c.tuChon] }, dl = { ...DL_LUAT, mauCanBang: canBang(c), theCo: CO.THE_CO };
    let luat;
    if (c.co !== undefined) luat = { ...T0, bo: CO.THE_CO[c.co].bo, theCo: CO.THE_CO[c.co].theCo, mucTieu: { loai: 'theco' } };
    else if (c.quai) luat = { ...T0, bo: [c.ta, c.quai], quai: true, phe: [bu(c.ta), {}] };
    else if (c.thap) luat = { ...T0, ...THAP.cauHinhTang(c.thap, { ...dl, CHUONG: MAN.CHUONG, cauHinhMan: MAN.cauHinhMan }) };
    else if (manHT) { luat = { ...T0, ...MAN.cauHinhMan(manHT, c.ta, dl) }; if (c.cb === true) luat.phe = [bu(c.ta), MAN.pheMan(manHT, null)]; }
    else luat = { ...T0, bo: [c.ta, c.dich], phe: [bu(c.ta), bu(c.dich)] };
    van = LU.taoVan({ du: DU, hat: c.hat, tenNguoi: TEN(), ...luat }); pheHT = luat.phe ?? [{}, {}];
    // bộ tự xây thay bài và xúc xắc của phe mình (thế cờ bày sẵn thì giữ nguyên)
    if (c.rieng && !luat.theCo) {
      luat.bai = [c.rieng.la, luat.bai?.[1] ?? null];
      luat.xxRieng = [['N', 'H', 'E', 'I', 'S', 'T'].map((k) => k.repeat(c.rieng.xx[k] || 0)).join(''), luat.xxRieng?.[1] ?? null];
    }
    van = LU.taoVan({ du: DU, hat: c.hat, tenNguoi: TEN(), ...luat }); pheHT = luat.phe ?? [{}, {}];
    bot = MY.taoBot(van, { cap: manHT ? manHT.cap : c.cap ?? 1, tinhCach: manHT ? manHT.tc : c.tc, hat: (c.hat % 99991) + 1 });
    const r = van.chay.next(); hoiHT = r.done ? null : r.value; veNen();
  }
  function dongHet() { for (const id of ['caiDat', 'man', 'phong', 'tam', 'che', 'kq', 'bai', 'hoi', 'mach', 'bieu']) $(id).hidden = true; $('fx').replaceChildren(); $('mui').replaceChildren(); $('dong').hidden = false; yDinh = null; doiNhac(); }
  const hatMoi = () => Math.floor(Math.random() * 2147483000) + 1;
  // app chặn lại hỏi thuê lá trước khi vào trận (window.CUA ở nap.js)
  function moVan(c) { if (window.CUA) window.CUA(c, () => vaoTran(c)); else vaoTran(c); }
  function vaoTran(c) {
    thHT = null; lucDoi = -1e9;
    c = { ...c, cb: tt.goc ? 0 : 2 };
    amThanh('batdau'); taoVanMoi(c); dongHet(); { const k = chiSoCo(); if (k !== null) lanThu[k] = (lanThu[k] ?? 0) + 1; }
    luu(); // lưu ngay từ đầu trận: tải lại trang trước nước đầu tiên vẫn vào đúng ván này
    const vao = () => tiep(van.st.suKien.splice(0), new Map());
    if (manHT) { ve(); bieuNgu(manHT.ten, chuMT() ?? manHT.loi, chanDung(manHT.anh, manHT.trum ? '#ff6040' : '#ffd978'), manHT.trum ? 'trum' : '', manHT.trum ? 2300 : 1700); const ma = phien; hen = setTimeout(() => { if (ma === phien) khiRanh(vao); }, T(manHT.trum ? 2300 : 1700)); if (manHT.trum) { phat($('tuong-1').getBoundingClientRect(), 'giang', 300); amThanh('trum'); } } else vao();
  }
  const batDau = () => moVan({ ...cuaTa(), dich: tt.dich, cheDo: tt.muc === 'hai' ? 'hai' : 'may', tuChon: tt.tuChon, cap: tt.cap, tc: tt.tc, hat: hatMoi() });
  const vaoMan = (c, m) => moVan({ ...cuaTa(), cheDo: 'may', tuChon: tt.tuChon, man: [c, m], hat: hatMoi() });
  const dauLai = () => moVan({ ...cauHinh, goiY: undefined, hat: cauHinh.thap ? cauHinh.hat : hatMoi() });
  const vaoQuai = (ma, dongDoi) => moVan({ ...cuaTa(), cheDo: 'may', tuChon: tt.tuChon, quai: ma, dongDoi, hat: hatMoi() });
  const vaoTang = () => moVan({ ta: thap.ta, cheDo: 'may', tuChon: tt.tuChon, thap, hat: (thap.hat + thap.tang * 104729) % 2147483000 + 1 });
  const vaoCo = (i) => moVan({ ta: CO.THE_CO[i].bo[0], cheDo: 'may', co: i, hat: 7 });
  const chiSoCo = () => cauHinh?.co ?? (manHT?.theCo !== undefined ? manHT.theCo : null); // đang chơi thế cờ nào
  function tiepTucVanCu() {
    let d; try { d = JSON.parse(nho('van6')); } catch { return false; }
    if (!d) return false;
    try {
      taoVanMoi(d.c);
      if ((d.c.man || d.c.quai || d.c.thap || d.c.co !== undefined) && !manHT) return false;
      for (const a of d.l) { if (!hoiHT) break; lichSu.push(a); const r = van.chay.next(a); hoiHT = r.done ? null : r.value; nhoNguy(); }
    } catch (e) { console.error(e); nho('van6', ''); return false; }
    van.st.suKien.length = 0; xem = cheDo === 'may' ? 0 : -1;
    dongHet(); if (xem < 0) xem = 0;
    tiep([], new Map(), true); return true;
  }

  // q: câu hỏi mà nút bấm thuộc về; nút cũ (bấm đúp, bấm trễ) không được trả lời thay cho câu hỏi mới
  function traLoi(dapAn, q = hoiHT) {
    if (!hoiHT || q !== hoiHT) return;
    if (hoiHT.nhieu ? !Array.isArray(dapAn) : !hoiHT.ds[dapAn]) return;
    const truoc = viTri();
    $('mach').hidden = true; $('mui').replaceChildren(); $('luot').classList.remove('nghi');
    if (!luotToi()) moc = []; else if (hoiHT.luot && !hoiHT.tuDong) moc.push(lichSu.length); // bước "Kết thúc lượt" game tự bấm hộ thì không tính là một lần lùi
    lichSu.push(dapAn);
    let r;
    try { r = van.chay.next(dapAn); } catch (e) { console.error(e); baoLoi(e); return; }
    hoiHT = r.done ? null : r.value; chon.clear();
    const su = van.st.suKien.splice(0);
    // đã lộ thông tin ẩn (rút bài, tung xúc xắc, thấy bài đối thủ) hoặc qua lượt thì không hoàn tác được nữa
    if (su.some((e) => ['rut', 'xay', 'tung', 'luot', 'vong', 'xu'].includes(e.t)) || van.st.xong || (hoiHT?.rieng && hoiHT.ds.length === 1)) moc = [];
    luu(); tiep(su, truoc);
  }
  function tiep(su, truoc, tiepVanCu = false) {
    clearTimeout(hen); $('hoi').hidden = true; $('bai').hidden = true; dongLa(true);
    ve(); hieuUng(su, truoc); veMui(); capNhatNhac();
    if (van.st.xong) { hoiHT = null; hen = setTimeout(ketThuc, T(1300)); return; }
    if (!hoiHT) return;
    // đợi đồng xu rơi xong mới hỏi tiếp
    if (su.some((e) => e.t === 'xu')) { const ma = phien; hen = setTimeout(() => { if (ma === phien) tiep([], new Map(), tiepVanCu); }, T(XU.XU_MS)); return; }
    if (cheDo === 'may' && hoiHT.nguoi === 1) {
      const nhin = su.some((e) => ['dung', 'danh', 'kichhoat', 'tuong', 'kinang', 'sucmanh', 'ha', 'thuong', 'vaosan'].includes(e.t));
      mayNghi(T(su.some((e) => e.t === 'dung') ? 1300 : nhin ? 850 : 160));
      return;
    }
    if (cheDo === 'hai' && (hoiHT.nguoi !== xem || tiepVanCu)) { manChe(); return; }
    hoi();
  }
  // hoàn tác: dựng lại ván từ đầu tới ngay trước hành động vừa rồi của mình
  const luiDuoc = () => moc.length > 0 && luotToi();
  function hoanTac() {
    if (!luiDuoc()) { thongBao('Chưa hoàn tác được: chỉ lùi được trong lượt của mình, khi chưa rút bài hay lộ bài ẩn.', 3200); return; }
    const conMoc = moc.slice(0, -1), l = lichSu.slice(0, moc[moc.length - 1]), nhin = xem;
    dongLa(true); $('hoi').hidden = true; $('bai').hidden = true; $('mach').hidden = true; $('mui').replaceChildren(); yDinh = null;
    taoVanMoi({ ...cauHinh, goiY: conGoiY === Infinity ? undefined : conGoiY });
    for (const a of l) { lichSu.push(a); const r = van.chay.next(a); hoiHT = r.done ? null : r.value; nhoNguy(); }
    van.st.suKien.length = 0; xem = nhin; moc = conMoc; amThanh('lui'); luu(); ve(); hoi(); capNhatNhac();
  }
  // bot tính dần từng ít một để màn hình không đứng; trả lời sau ít nhất `tre` ms
  function nghiDan(b, q, xong) {
    const ma = phien, g = b.nghi(q); let r = { done: false };
    const buoc = () => {
      if (ma !== phien || hoiHT !== q) return;
      const t = performance.now();
      try { while (!r.done && performance.now() - t < 12) r = g.next(); } catch (e) { console.error(e); r = { done: true, value: MY.phanXa(van)(q) }; }
      if (r.done) xong(r.value); else hen = setTimeout(buoc, 0);
    };
    buoc();
  }
  // ván đứng chờ khi đang đọc lá to, mở menu, bảng luật, nhật ký hay ra sảnh
  const dangXem = () => ['caiDat', 'phong', 'tam', 'man'].some((id) => !$(id).hidden);
  function khiRanh(viec) { const ma = phien, thu = () => { if (ma !== phien) return; if (dangXem()) hen = setTimeout(thu, 150); else viec(); }; thu(); }
  function mayNghi(tre) {
    const ma = phien, t0 = Date.now(), q = hoiHT;
    $('luot').classList.add('nghi');
    hen = setTimeout(() => nghiDan(bot, q, (v) => { hen = setTimeout(() => { khiRanh(() => { if (hoiHT === q) traLoi(v); }); }, Math.max(0, tre - (Date.now() - t0))); }), Math.min(tre, 60));
  }
  // gợi ý nước đi cho người chơi, dùng bot cấp Cao thủ và chỉ những gì người chơi thấy
  function goiY() {
    if (!luotToi() || conGoiY <= 0) { if (conGoiY <= 0) thongBao('Đã hết lượt gợi ý ở màn này.'); return; }
    if (chiSoCo() !== null) { xemLoiGiai(); return; }
    if (dangGoiY === hoiHT) return; dangGoiY = hoiHT;
    const q = hoiHT, b = MY.taoBot(van, { cap: 3, hat: (Date.now() % 9973) + 1 }); thongBao('Đang tính…', 60000);
    nghiDan(b, q, (v) => {
      dangGoiY = null;
      if (q.nhieu ? !Array.isArray(v) : !q.ds[v]) { thongBao('Chưa có gợi ý.'); return; }
      conGoiY--; if (manHT) { const so = document.querySelector('#nut-goiy small'); if (so) so.textContent = conGoiY; cauHinh.goiY = conGoiY; luu(); }
      const nhan = q.nhieu ? (v.length ? v.map((i) => q.ds[i].nhan).join(', ') : 'không chọn gì') : q.ds[v].nhan;
      const sau = (b.nghi.diem?.find((x) => x.v === v)?.chuoi ?? []).slice(1).map((x) => (typeof x === 'string' ? x.split('|')[0] : x.map((id) => van.timDV(id)).filter(Boolean).map(van.tenDV).join(', '))).filter(Boolean);
      thongBao(`Nên: ${[nhan, ...sau].join(' → ')}${manHT ? ` (còn ${conGoiY} gợi ý)` : ''}`, 6000);
      document.querySelectorAll('.nen').forEach((e) => e.classList.remove('nen'));
      for (const i of q.nhieu ? v : [v]) {
        const o = q.ds[i], k = o.v === null ? null : khoaO(o);
        if (k) document.querySelectorAll(`[data-k="${k}"]`).forEach((e) => e.classList.add('nen'));
        document.querySelectorAll(`#hoi [data-i="${i}"], #baiHop [data-i="${i}"]`).forEach((e) => e.classList.add('nen'));
        const nut = o.tancong ? 'nutDanh' : o.thien ? 'nutThien' : o.bo || o.xong ? 'nutHet' : null; if (nut) $(nut)?.classList.add('nen');
      }
    });
  }
  function xemLoiGiai() {
    const k = chiSoCo(), h = $('tamHop'), c = tao('div', 'hangchon'), ol = tao('ol', 'chu'); ol.style.cssText = 'padding-left:1.6em;text-align:left';
    const hien = () => { if (ol.children.length) return; xemGiai.add(k); // bấm đúp không được gỡ nhầm nút đóng
      for (const x of CO.THE_CO[k].giai) ol.append(tao('li', '', x)); c.firstChild.remove(); };
    c.append(nutBam('Cho xem lời giải', 'nutchon', hien), nutBam('Để tôi thử thêm', 'nutchon chinh', () => { $('tam').hidden = true; }));
    h.replaceChildren(tao('h2', '', 'Thế cờ này có lời giải'), tao('p', 'chu', 'Bạn thắng được dù đối thủ chặn hay đỡ kiểu nào. Dùng nút hoàn tác để thử nhiều cách.'), ol, c); $('tam').hidden = false;
  }
  let henBao = null, dangGoiY = null;
  function thongBao(chu, ms = 2500) { const m = $('mach'); m.textContent = chu; m.hidden = false; clearTimeout(henBao); henBao = setTimeout(() => { m.hidden = true; }, ms); }

  function manChe() {
    const n = hoiHT.nguoi, h = $('cheHop');
    h.replaceChildren(tao('h2', '', `Đưa máy cho ${TEN()[n]}`), tao('p', 'chu', 'Người còn lại đừng nhìn. Bấm khi đã sẵn sàng.'),
      nutBam('Tôi sẵn sàng', 'nutchon chinh', () => { $('che').hidden = true; xem = n; ve(); hoi(); }));
    xem = -1; ve(); xem = 1 - n; $('che').hidden = false;
  }
  function baoLoi(e) {
    const h = $('tamHop');
    h.replaceChildren(tao('h2', '', 'Ván đấu gặp lỗi'), tao('p', 'chu', String(e.message || e)), nutBam('Mở bảng chọn', 'nutchon', () => { $('tam').hidden = true; moSanh(); }));
    $('tam').hidden = false; nho('van6', '');
  }

  // ---- hỏi người chơi ----
  const khoaO = (o) => (o.uid !== undefined ? 'u' + o.uid : o.cid !== undefined ? 'c' + o.cid : o.phep ? `p${o.chuSan ?? hoiHT.nguoi}:${o.phep}` : o.pb !== undefined ? 'pb' + o.pb : o.die !== undefined ? 'd' + o.die : o.tuong ? 'pb' + hoiHT.nguoi : null);
  const timLC = (f) => hoiHT.ds.findIndex(f);
  const nhieuHopLe = () => hoiHT.toiThieu === undefined || (chon.size >= hoiHT.toiThieu && chon.size <= hoiHT.toiDa);
  const xacNhan = (q) => { if (q === hoiHT && nhieuHopLe()) traLoi([...chon], q); };
  // ý định từ kéo thả: { quan: đơn vị ra đòn, muc: mục tiêu đòn đánh, dich: mục tiêu của lá phép }
  let yDinh = null;
  function theoYDinh(q) {
    const y = yDinh; if (!y) return false; const tim = (k) => { const ds = q.ds.map((o, i) => (o.v !== null && khoaO(o) === k ? i : -1)).filter((i) => i >= 0); return ds.length === 1 ? ds[0] : -1; };
    if (q.y === 'muctieu') { const i = y.muc ? tim(y.muc) : -1; if (i >= 0) { traLoi(i, q); return true; } if (!y.quan) yDinh = null; return false; }
    yDinh = null;
    if (q.y === 'quandanh1' && y.quan) { const i = tim('u' + y.quan); if (i >= 0) { traLoi(i, q); return true; } }
    else if (q.y === 'quandanh' && y.quan) { const i = tim('u' + y.quan); if (i >= 0) { chon.add(i); if (q.ds.length === 1) { traLoi([i], q); return true; } } }
    else if (y.dich) { const i = tim(y.dich); if (i >= 0 && !q.nhieu) { traLoi(i, q); return true; } }
    return false;
  }
  function hoi() {
    const q = hoiHT;
    if (!q || !luotToi()) return;
    if (q.luot) yDinh = null; else if (theoYDinh(q)) return;
    if (q.luot) {
      const iXong = timLC((o) => o.xong);
      if (iXong >= 0 && (ketLuot || q.ds.filter((o) => !o.an).length === 1)) { ketLuot = false; q.tuDong = true; hen = setTimeout(() => traLoi(iXong), 60); return; }
      ketLuot = false; danhDau(); if (cheDo === 'may' && nho('hd') !== '1') huongDan(); return;
    }
    if (q.y === 'tunglai') { q.ds.forEach((o, i) => { if (o.mat === 'b') chon.add(i); }); }
    if (['tay', 'timbai', 'bodau', 'bobai'].includes(q.y)) veChonBai(); else veThanhHoi();
    danhDau();
  }
  function veChonBai() {
    const q = hoiHT, h = $('baiHop'), luoi = tao('div', 'baichon'), cuoi = tao('div', 'hangchon');
    const tieuDe = tao('h2', '', (cheDo === 'hai' ? TEN()[q.nguoi] + ': ' : '') + q.chu);
    const xn = nutBam('', 'nutchon chinh', () => xacNhan(q));
    const cap = () => {
      [...luoi.children].forEach((b) => b.setAttribute('aria-pressed', String(chon.has(+b.dataset.i))));
      xn.textContent = q.toiThieu === undefined ? (chon.size ? `Bỏ ${chon.size} lá` : 'Không bỏ lá nào') : `Xác nhận (${chon.size}/${q.toiDa})`;
      xn.disabled = !nhieuHopLe();
    };
    q.ds.forEach((o, i) => {
      if (o.v === null) { cuoi.append(nutBam(o.nhan, 'nutchon', () => traLoi(i, q))); return; }
      const t = van.DL[o.k], b = tao('button'); b.type = 'button'; b.dataset.i = i;
      b.append(hinhLa(t.ten), tao('span', '', t.ten + (o.goiY ? ' ★' : '')));
      nhanGiu(b, () => { if (hoiHT !== q) return; if (!q.nhieu) { traLoi(i, q); return; } if (chon.has(i)) chon.delete(i); else chon.add(i); cap(); }, () => phongLa(t));
      luoi.append(b);
    });
    if (q.y === 'tay') cuoi.append(nutBam('Dùng gợi ý ★', 'nutchon', () => { chon.clear(); q.ds.forEach((o, i) => { if (o.goiY) chon.add(i); }); cap(); }));
    if (q.nhieu) cuoi.append(xn);
    cuoi.append(nutBam('Xem bàn', 'nutchon', () => { $('bai').hidden = true; thanhMoLai(); }));
    if (luiDuoc()) cuoi.append(nutBam('Hoàn tác', 'nutchon', hoanTac));
    h.replaceChildren(tieuDe, tao('small', '', 'Bấm để chọn · giữ lâu (hoặc chuột phải) để xem chi tiết'), luoi, cuoi);
    cap(); $('bai').hidden = false;
  }
  // ai hạ được ai nếu a đánh d (phan: d có phản đòn)
  function ketCuoc(a, d, phan) {
    const giap = (u) => (van.co(u, 'armored') ? 1 : 0), con = (u) => van.mau(u) - u.wound;
    const haD = van.cong(a) - giap(d) >= con(d) && van.cong(a) > 0;
    const haA = phan && !(van.co(a, 'quickstrike') && haD) && van.cong(d) - giap(a) >= con(a) && van.cong(d) > 0;
    return [haD, haA];
  }
  const NOI = { 11: ['đổi mạng', ''], 10: ['hạ được, mình sống', 'tot'], '01': ['mất quân, không hạ được', 'xau'], '00': ['không ai bị hạ', ''] };
  const noi = (minhHa, minhMat) => NOI[`${+minhHa}${+minhMat}`];
  function duDoan(q, o) {
    const a = q.don !== undefined ? van.timDV(q.don) : null, t = q.mucTieu !== undefined ? van.timDV(q.mucTieu) : null;
    const u = o.v && typeof o.v === 'object' && 'gan' in o.v ? o.v : null;
    if (q.y === 'quandanh1' && u) { const m = van.timDV(q.muc); if (!m) return null; const [h, c] = ketCuoc(u, m, !m.exh); return noi(h, c); }
    if (!a) return null;
    if (q.y === 'chan') { if (!u) { const p = van.st.nguoi[q.nguoi], n = van.cong(a); return [`Tướng chịu ${n}`, n >= p.pb.mau - p.pb.wound ? 'xau' : '']; } const [mat, ha] = ketCuoc(a, u, !u.exh); return noi(ha, mat); }
    if (q.y === 'do' && t) { if (u) { const [mat, ha] = ketCuoc(a, u, true); return noi(ha, mat); } if (o.v === null) return ketCuoc(a, t, false)[0] ? ['quân bị đánh sẽ mất', 'xau'] : ['quân bị đánh vẫn sống', 'tot']; }
    if (q.y === 'phandon' && t) { const [mat, ha] = ketCuoc(a, t, o.v === true); return o.v ? noi(ha, mat) : mat ? ['mất quân', 'xau'] : ['không kiệt sức', '']; }
    return null;
  }
  // mũi tên từ kẻ đánh tới mục tiêu
  function mui(ds, mau = '#ff5066') {
    const g = $('mui'); g.replaceChildren(); const NS = 'http://www.w3.org/2000/svg';
    for (const [x, y] of ds) {
      const a = document.querySelector(`[data-k="${x}"]`)?.getBoundingClientRect(), b = document.querySelector(`[data-k="${y}"]`)?.getBoundingClientRect(); if (!a || !b) continue;
      const x0 = a.left + a.width / 2, y0 = a.top + a.height / 2, x1 = b.left + b.width / 2, y1 = b.top + b.height / 2, cx = (x0 + x1) / 2 + (y1 - y0) * .18, cy = (y0 + y1) / 2 - (x1 - x0) * .18;
      const p = document.createElementNS(NS, 'path'); p.setAttribute('d', `M${x0} ${y0} Q${cx} ${cy} ${x1} ${y1}`); p.setAttribute('stroke', mau); g.append(p);
      const goc = Math.atan2(y1 - cy, x1 - cx), d = (r, s) => `${x1 + Math.cos(goc + s) * r},${y1 + Math.sin(goc + s) * r}`;
      const t = document.createElementNS(NS, 'polygon'); t.setAttribute('points', [d(4, 0), d(-18, .45), d(-18, -.45)].join(' ')); t.setAttribute('fill', mau); g.append(t);
    }
  }
  function veMui() { if (hoiHT?.don !== undefined) mui([['u' + hoiHT.don, hoiHT.mucTieu !== undefined ? 'u' + hoiHT.mucTieu : 'pb' + hoiHT.nguoi]]); }

  function thanhMoLai() {
    const t = $('hoi'); t.className = '';
    t.replaceChildren(nutBam('Quay lại chọn bài', 'nutchon chinh', () => { t.hidden = true; $('bai').hidden = false; })); t.hidden = false;
  }
  function veThanhHoi() {
    const q = hoiHT, t = $('hoi'), dauHoi = tao('div', 'dau-hoi'), lua = tao('div', 'chonlua'), phai = tao('span');
    phai.style.cssText = 'display:flex;gap:4px';
    if (!q.luot && luiDuoc()) { const l = nutBam(undefined, '', hoanTac); l.append(icon('lui')); l.title = 'Hoàn tác'; l.setAttribute('aria-label', 'Hoàn tác'); phai.append(l); }
    phai.append(nutBam('⇅', '', () => t.classList.toggle('tren')), nutBam('👁', '', () => t.classList.toggle('thu')));
    dauHoi.append(tao('b', '', (cheDo === 'hai' ? TEN()[q.nguoi] + ': ' : '') + q.chu), phai);
    const cac = [];
    q.ds.forEach((o, i) => {
      const b = nutBam(undefined, 'nutchon', () => {
        if (hoiHT !== q) return;
        if (!q.nhieu) { traLoi(i, q); return; }
        if (chon.has(i)) chon.delete(i); else chon.add(i);
        capChon();
      });
      if (o.die !== undefined && o.mat === undefined) { const d = timXucXac(o.die); if (d) { b.append(hinhXX(d)); b.classList.add('xxc'); } }
      else if (o.loaiXX && o.mat) { b.append(pk(`xx-${LOAI[o.loaiXX]}-${MAT[o.mat]}`)); b.classList.add('xxc'); }
      else if (o.k && van.DL[o.k]) b.append(hinhLa(van.DL[o.k].ten));
      else if (q.y === 'matxu') { b.append(XU.hinhXu(o.v)); b.classList.add('xu'); }
      b.append(tao('span', '', o.nhan)); const dd = duDoan(q, o); if (dd) b.append(tao('span', 'dd ' + dd[1], dd[0])); b.dataset.i = i; cac.push(b); lua.append(b);
    });
    let xn = null;
    if (q.nhieu) { xn = nutBam('', 'nutchon chinh', () => xacNhan(q)); lua.append(xn); }
    function capChon() {
      for (const b of cac) b.setAttribute('aria-pressed', String(chon.has(+b.dataset.i)));
      if (xn) xn.textContent = `Xác nhận (${chon.size})`;
      if (xn && q.y === 'quandanh') { const p = van.st.nguoi[1 - q.nguoi], tong = [...chon].reduce((a, i) => a + van.cong(q.ds[i].v), 0); xn.textContent = `Đánh ${chon.size} quân · tối đa ${tong} sát thương (Tướng còn ${p.pb.mau - p.pb.wound})`; }
      danhDau();
    }
    // hỏi về đồng xu thì đặt giữa màn để vẫn thấy bài trên tay
    t.replaceChildren(dauHoi, lua); t.className = q.y === 'matxu' || q.y === 'ditruoc' ? 'giua' : ''; t.hidden = false;
    t.capChon = capChon; if (q.nhieu) capChon();
    datThanh();
  }
  // đặt thanh hỏi ở mép trên hay dưới, bên nào che ít mục tiêu hơn
  function datThanh() {
    const t = $('hoi'), muc = hoiHT.ds.flatMap((o) => { const k = o.v === null ? null : khoaO(o); return k ? [...document.querySelectorAll(`#giua [data-k="${k}"]`)] : []; }).map((e) => e.getBoundingClientRect());
    if (!muc.length) return;
    const che = () => { const h = t.getBoundingClientRect(); return muc.filter((r) => { const x = r.left + r.width / 2, y = r.top + r.height / 2; return x > h.left && x < h.right && y > h.top && y < h.bottom; }).length; };
    const duoi = che(); if (!duoi) return;
    t.classList.add('tren'); if (che() >= duoi) t.classList.remove('tren');
  }
  const timXucXac = (id) => van.st.nguoi.flatMap((p) => p.xx).find((d) => d.id === id);
  // tô sáng những thứ bấm được
  function danhDau() {
    for (const e of document.querySelectorAll('.duoc,.muctieu,.daChon')) e.classList.remove('duoc', 'phu-hd', 'muctieu', 'daChon');
    for (const e of document.querySelectorAll('.loaihd')) e.remove();
    if (!luotToi()) return;
    hoiHT.ds.forEach((o, i) => {
      const k = o.v === null || o.an ? null : khoaO(o); if (!k) return;
      for (const e of document.querySelectorAll(`[data-k="${k}"]`)) { e.classList.add(chon.has(i) ? 'daChon' : hoiHT.luot ? 'duoc' : 'muctieu'); if (hoiHT.luot && o.hd === 'p') e.classList.add('phu-hd'); if (hoiHT.luot && o.hd && e.classList.contains('o') && !e.querySelector('.loaihd')) { const d = tao('span', 'loaihd'); d.append(icon(o.hd === 'c' ? 'chinh-co' : 'phu-co')); e.append(d); } }
    });
  }
  // bấm vào một thứ trên bàn
  function bamBan(k, chiTiet) {
    if (luotToi() && !hoiHT.luot) {
      const ids = hoiHT.ds.map((o, i) => (o.v !== null && khoaO(o) === k ? i : -1)).filter((i) => i >= 0);
      if (ids.length) {
        if (hoiHT.nhieu) { if (chon.has(ids[0])) chon.delete(ids[0]); else chon.add(ids[0]); $('hoi').capChon?.(); return; }
        if (ids.length === 1) { traLoi(ids[0]); return; }
      }
    }
    chiTiet();
  }
  // bấm: bam();  giữ lâu hoặc chuột phải: giu();  kéo (nếu có): keo = { duoc(), dich(): các khóa thả được, vung: id vùng thả, tha(khóa, trênTay) }
  function nhanGiu(el, bam, giu, keo) {
    let h = null, daGiu = false;
    el.addEventListener('pointerdown', (e) => {
      daGiu = false; if (e.button !== 0) return;
      h = setTimeout(() => { daGiu = true; giu(); }, 480);
      if (!keo?.duoc()) return;
      const x0 = e.clientX, y0 = e.clientY, ma = e.pointerId; let bong = null, trenK = null;
      const dich = () => keo.dich?.() ?? [];
      const di = (m) => {
        if (m.pointerId !== ma) return;
        if (!bong) {
          if (Math.hypot(m.clientX - x0, m.clientY - y0) < 12) return;
          clearTimeout(h); daGiu = true; amThanh('keo');
          // lá nghiêng trên tay: khung bao to hơn lá, nên lấy cỡ thật của lá
          const r0 = { width: el.offsetWidth, height: el.offsetHeight }, cv = el.querySelector('canvas'), c = tao('canvas'); c.width = cv.width; c.height = cv.height; c.getContext('2d').drawImage(cv, 0, 0);
          bong = tao('div', 'bong'); bong.append(c); bong.style.width = r0.width + 'px'; bong.style.height = r0.height + 'px'; document.body.append(bong); el.classList.add('dangkeo');
          for (const k of dich()) document.querySelectorAll(`[data-k="${k}"]`).forEach((x) => x.classList.add('nhan-keo')); if (keo.vung) $(keo.vung)?.classList.add('nhan-keo');
        }
        bong.style.left = m.clientX + 'px'; bong.style.top = m.clientY + 'px';
        const k = document.elementsFromPoint(m.clientX, m.clientY).map((x) => x.closest?.('[data-k]')).find((x) => x && x !== el)?.dataset.k ?? null;
        if (k !== trenK) { document.querySelectorAll('.tren-dich').forEach((x) => x.classList.remove('tren-dich')); trenK = k; if (k && dich().includes(k)) document.querySelectorAll(`[data-k="${k}"]`).forEach((x) => x.classList.add('tren-dich')); }
      };
      const xong = (m) => {
        if (m.pointerId !== ma) return;
        removeEventListener('pointermove', di); removeEventListener('pointerup', xong); removeEventListener('pointercancel', xong);
        if (!bong) return; bong.remove(); el.classList.remove('dangkeo'); document.querySelectorAll('.nhan-keo,.tren-dich').forEach((x) => x.classList.remove('nhan-keo', 'tren-dich'));
        setTimeout(() => { daGiu = false; }, 0);
        if (m.type === 'pointercancel') return;
        const tay = $('tayTa').getBoundingClientRect(); if (keo.duoc() && keo.tha(trenK && dich().includes(trenK) ? trenK : null, m.clientY > tay.top + 4)) amThanh('tha'); else amThanh('sai');
      };
      addEventListener('pointermove', di); addEventListener('pointerup', xong); addEventListener('pointercancel', xong);
    });
    for (const n of ['pointerup', 'pointerleave', 'pointercancel']) el.addEventListener(n, () => clearTimeout(h));
    el.addEventListener('contextmenu', (e) => { e.preventDefault(); clearTimeout(h); if (!daGiu) { daGiu = true; giu(); } });
    el.addEventListener('click', () => { if (daGiu) { daGiu = false; return; } bam(); });
  }
  const timNuoc = (loc) => (trongLuot() ? hoiHT.ds.findIndex(loc) : -1);
  const khoaDich = () => { const q = van.st.nguoi[1 - xem]; return ['pb' + q.i, ...q.san.map((u) => 'u' + u.id)]; };
  const khoaMoi = () => ['pb0', 'pb1', ...van.st.nguoi.flatMap((p) => p.san.map((u) => 'u' + u.id))];
  // kéo một nước đi (đánh lá, kích hoạt phép, sức mạnh xúc xắc) lên bàn hoặc thẳng vào mục tiêu
  const keoNuoc = (loc, vung, thaDauCung) => ({
    duoc: () => timNuoc(loc) >= 0, dich: khoaMoi, vung,
    tha: (k, trenTay) => { if (!k && (trenTay || !thaDauCung)) return false; const q = hoiHT, i = timNuoc(loc); lamNuoc(q.ds[i], i, q, k ? { dich: k } : null); return true; },
  });
  const keoQuan = (u) => ({
    duoc: () => !u.exh && !van.batDong(u) && timNuoc((o) => o.tancong) >= 0, dich: khoaDich,
    tha: (k) => { if (!k) return false; const q = hoiHT, i = timNuoc((o) => o.tancong); yDinh = { quan: u.id, muc: k }; traLoi(i, q); return true; },
  });

  // ---- xem chi tiết và hành động ----
  const coSo = (t) => t.cong !== null || t.mau !== null;
  // lá lật được: mặt trước là tranh, mặt sau là chữ kĩ năng đặt đè lên nền pixel
  function laLat(t) {
    const b = nutBam(undefined, 'lat'), trong = tao('div', 'trong'), mt = tao('div', 'mt'), ms = tao('div', 'ms'); b.setAttribute('aria-pressed', 'false'); b.setAttribute('aria-label', `${t.ten}: bấm để lật`);
    mt.append(hinhLa(t.ten)); ms.append(nhoHinh(`sau:${t.bo}:${t.sao}:${coSo(t)}`, () => (t.bo === 'trung' ? VE.veMatSau(t.sao, coSo(t)) : CH.veMatSau(t.bo, t.sao, coSo(t)))));
    const o = (k, cls) => { const h = VE.O_CHU[k], d = tao('div', 'chu-o ' + cls); d.style.cssText = `left:${h.x / .64}%;top:${h.y / .96}%;width:${h.w / .64}%;height:${h.h / .96}%`; ms.append(d); return d; };
    const ten = o('ten', 'ten'); ten.append(tao('b', '', t.ten), tao('small', '', t.loai.split(' · ')[0]));
    const than = o('than', 'than'); than.append(tao('b', '', t.kiNang), tao('span', 'gia', t.gia), tao('span', '', t.moTa));
    if (coSo(t)) { o('cong', 'so2').textContent = t.cong ?? '–'; o('mau', 'so2').textContent = t.mau ?? '–'; }
    trong.append(mt, ms); b.append(trong);
    b.addEventListener('click', () => { const sau = b.getAttribute('aria-pressed') !== 'true'; b.setAttribute('aria-pressed', String(sau)); amThanh('lat'); b.dispatchEvent(new Event('lat')); });
    // chữ vừa khít ô: giảm cỡ dần đến khi hết tràn
    b.vua = () => { const w = b.clientWidth; for (const [d, tu] of [[ten, w * .072], [than, w * .066], ...[...ms.querySelectorAll('.so2')].map((x) => [x, w * .1])]) { let c = tu; d.style.fontSize = c + 'px'; while (c > 6 && (d.scrollHeight > d.clientHeight + 1 || d.scrollWidth > d.clientWidth + 1)) { c -= .5; d.style.fontSize = c + 'px'; } } };
    return b;
  }
  const mucTT = (tieuDe, ...con) => { const d = tao('div', 'muc'); if (tieuDe) d.append(tao('b', '', tieuDe)); d.append(...con.filter(Boolean)); return d; };
  const dongTT = (hinh, dam, chu) => { const d = tao('div', 'dong2'), c = tao('span'); if (dam) c.append(tao('b', '', dam + (chu ? ': ' : ''))); if (chu) c.append(document.createTextNode(chu)); d.append(hinh, c); return d; };
  const bangChiSo = (cac) => { const d = tao('div', 'chiso'); for (const [cls, ten, so] of cac) if (so !== null && so !== undefined) { const x = tao('span', cls, ten + ' '); x.append(tao('b', '', so)); d.append(x); } return d; };
  function mucKhoa(goc) {
    const ds = (TK.KHOA_LA[goc] ?? []).map((ma) => { const x = TR.TU_KHOA.find((k) => k[0] === ma); return x && dongTT(tr('tk-' + ma), x[1], TK.NGHIA[ma]); }).filter(Boolean);
    return ds.length ? mucTT('Từ khóa', ...ds) : null;
  }
  let laDang = null;
  function dongLa(im) { if ($('phong').hidden) return; $('phong').hidden = true; laDang = null; if (!im) amThanh('dong'); }
  // t: dữ liệu lá (hoặc null khi xem xúc xắc);  hinh: hình thay cho lá;  chiSo, muc: phần thông tin thêm;  hanhDong: [nhãn, hàm]
  const mauTuong = (t) => t.mau + (tt.goc ? 0 : LU.MAU_CAN_BANG[t.bo] ?? 0);
  function moLa({ t = null, mau = null, hinh = null, tieuDe = '', phu = '', chiSo = null, muc = [], hanhDong = [], lyDo = '', tra = null, hu = null }) {
    const to = $('to'), trai = tao('div', 'cotla'), phai = tao('div', 'ttla'), cuon = tao('div', 'cuon'); let lat = null, chinh = '';
    if (t?.loai === 'Tướng') { const m = mau ?? mauTuong(t); if (mau === null && m !== t.mau) chinh = `Máu gốc là ${t.mau}, chỉnh thành ${m} để các bộ bài ngang sức hơn. Muốn chơi máu gốc: Cài đặt, bật Luật gốc.`; t = { ...t, mau: m }; }
    if (t) {
      lat = laLat(t); const nhac = tao('span', 'lat-nhac'), chu = tao('span', '', 'Bấm lá để đọc mặt sau'); nhac.append(icon('lat'), chu); trai.append(lat, nhac);
      lat.addEventListener('lat', () => { chu.textContent = lat.getAttribute('aria-pressed') === 'true' ? 'Bấm lá để xem lại tranh' : 'Bấm lá để đọc mặt sau'; });
    } else { hinh.style.cssText = 'width:55%;height:auto'; trai.append(hinh); }
    cuon.append(tao('h2', '', tieuDe || t.ten), tao('small', '', phu || `${t.loai} · ${'★'.repeat(t.sao)}`));
    const cs = chiSo ?? (t && coSo(t) ? [['c', 'Công', t.cong], ['m', 'Máu', t.mau], ['h', 'Hồi', t.hoiPhuc]] : null); if (cs) cuon.append(bangChiSo(cs));
    if (chinh) cuon.append(tao('p', 'chu', chinh));
    if (tra) cuon.append(tra);
    if (lyDo) cuon.append(tao('p', 'lydo', '✋ ' + lyDo));
    cuon.append(...muc.filter(Boolean));
    if (t) { cuon.append(mucTT(t.kiNang, tao('p', '', t.moTa), t.gia ? tao('small', '', 'Giá: ' + t.gia) : null)); const k = mucKhoa(LU.tenGoc(t)); if (k) cuon.append(k); }
    phai.append(cuon);
    const hd = tao('div', 'hanhdong'); for (const [nhan, f] of hanhDong) hd.append(nutBam(nhan, 'nutchon chinh', () => { dongLa(true); f(); }));
    if (hu) hd.append(nutBam('Xem hiệu ứng', 'nutchon', () => { phat((lat ?? trai).getBoundingClientRect(), hu, 0, 1.05); amThanh('phep'); }));
    if (hd.children.length) phai.append(hd);
    const x = nutBam('✕', 'dongla', () => dongLa()); x.setAttribute('aria-label', 'Đóng'); to.replaceChildren(trai, phai, x);
    const moi = $('phong').hidden; $('phong').hidden = false; laDang = { t }; lat?.vua(); if (moi) { amThanh('mo'); if (!itChuyenDong) to.animate?.([{ transform: 'translateX(60px)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 180, easing: 'ease-out' }); }
  }
  const phongLa = (t) => moLa({ t, hu: HM.HIEU_UNG_RIENG[LU.tenGoc(t)] ?? HU.HIEU_UNG[t.ten] });
  const hanhDongCua = (loc) => (luotToi() && hoiHT.luot ? hoiHT.ds.map((o, i, _, q = hoiHT) => (loc(o) ? [o.nhan, () => lamNuoc(o, i, q)] : null)).filter(Boolean) : []);
  function lamNuoc(o, i, q, y = null) {
    if (!o.canhBao) { yDinh = y; traLoi(i, q); return; }
    const h = $('tamHop'), c = tao('div', 'hangchon');
    c.append(nutBam('Vẫn dùng', 'nutchon', () => { $('tam').hidden = true; yDinh = y; traLoi(i, q); }), nutBam('Thôi', 'nutchon chinh', () => { $('tam').hidden = true; }));
    h.replaceChildren(tao('h2', '', o.nhan), tao('p', 'chu', '⚠ ' + o.canhBao), c); $('tam').hidden = false;
  }
  // hàng xúc xắc sẽ bị trừ khi trả giá
  function seTra(p, gia) {
    const ds = gia ? van.timXX(p, gia) : null; if (!ds?.length) return null;
    const d = tao('div', 'setra'); d.append(tao('span', '', 'Sẽ trả:'), ...ds.map(hinhXX)); return d;
  }
  const trongLuot = () => luotToi() && !!hoiHT.luot;

  function chiTietTay(p, c) {
    const t = van.DL[c.k], hd = hanhDongCua((o) => o.cid === c.id && o.v[0] === 'la');
    moLa({ t, hanhDong: hd, lyDo: !hd.length && trongLuot() ? van.lyDo.la(p, c, hoiHT.hd) || '' : '', tra: hd.length ? seTra(p, LU.LA[c.k].g) : null });
  }
  function chiTietPhep(p, s) {
    const t = van.DL[s.k], cuaToi = p.i === xem, hd = cuaToi ? hanhDongCua((o) => o.v[0] === 'kh' && o.phep === s.k) : [];
    const san = s.ban.filter((b) => !b.exh).length, dau = s.ban.reduce((a, b) => a + b.status, 0), thuongTich = s.ban.reduce((a, b) => a + b.wound, 0);
    moLa({ t, hanhDong: hd, tra: hd.length ? seTra(p, van.giaKichHoat(p, s.k)) : null,
      lyDo: cuaToi && !hd.length && trongLuot() ? van.lyDo.kh(p, s, s.ban.find((b) => !b.exh) || s.ban[0], hoiHT.hd) || '' : '',
      muc: [mucTT('Trên bàn phép', bangChiSo([['k', 'Số bản', s.ban.length], ['h', 'Sẵn sàng', san]]), dau ? dongTT(pk('dau-trangthai'), `${dau} dấu trạng thái`) : null, thuongTich ? dongTT(pk('dau-bithuong'), `${thuongTich} dấu bị thương`, 'không ảnh hưởng tới phép.') : null)] });
  }
  const soVoi = (nay, goc) => (goc === 'X' || goc === nay || goc === null || goc === undefined ? nay : `${nay} (gốc ${goc})`);
  function chiTietQuan(p, u) {
    const t = van.DL[van.khoaDV(u)], cua = p.i === xem;
    const dau = [
      u.exh && dongTT(pk('dau-kietsuc'), `${u.exh} kiệt sức`, 'không đánh, chặn, đỡ hay phản đòn; mỗi cuối vòng gỡ 1.'), u.wound && dongTT(pk('dau-bithuong'), `${u.wound} bị thương`, `cuối vòng hồi ${van.hoi(u)}.`),
      u.status && dongTT(pk('dau-trangthai'), `${u.status} trạng thái`), u.charm.length && dongTT(pk('xx-mehoac-manh'), 'Bị mê hoặc', `-${u.charm.length} công đến hết vòng.`), u.them && dongTT(icon('tancong'), `+${u.them} công`, 'đến hết lượt.'),
      u.qua && dongTT(icon('tancong'), 'Xuyên phá', 'không thể bị chặn hay đỡ lượt này.'), u.camChan && dongTT(icon('do'), 'Bị khóa', 'không thể chặn hay đỡ lượt này.'), u.banSao && dongTT(icon('lat'), 'Đang biến hình', `lá gốc là ${van.ten(u.k)}.`), u.chu !== u.dk && dongTT(icon('quan'), 'Của đối phương', 'quân này do bên kia đặt sang.'),
    ].filter(Boolean);
    const gan = u.gan.map((g) => { const x = van.DL[g.k], b = nutBam(undefined, 'dong2', () => phongLa(x)), c = tao('span'); c.append(tao('b', '', x.ten + ': '), document.createTextNode(x.moTa)); b.append(hinhLa(x.ten), c); return b; });
    const hd = cua ? hanhDongCua((o) => o.v[0] === 'kn' && o.uid === u.id).map(([n, f]) => ['Dùng ' + n.split(': ').slice(1).join(': '), f]) : [], iD = timNuoc((o) => o.tancong), q = hoiHT;
    if (cua && iD >= 0 && !u.exh && !van.batDong(u)) hd.push(['Tấn công bằng quân này', () => { yDinh = { quan: u.id }; traLoi(iD, q); }]);
    if (!cua && iD >= 0 && !van.co(u, 'concealed')) hd.push(['Đánh mục tiêu này', () => { yDinh = { muc: 'u' + u.id }; traLoi(iD, q); }]);
    const coKN = cua && trongLuot() && ['Blood Archer', 'Living Doll', 'Rose Fire Dancer', 'Enchanted Violinist', 'Blood Puppet', 'Chu Cuoi'].includes(van.khoaDV(u)) && !hd.some(([n]) => n.startsWith('Dùng'));
    moLa({ t, hanhDong: hd, lyDo: coKN ? 'Kĩ năng: ' + (van.lyDo.dv(p, u, hoiHT.hd) || '') : '', chiSo: [['c', 'Công', soVoi(van.cong(u), t.cong)], ['m', 'Máu', `${van.mau(u) - u.wound}/${van.mau(u)}`], ['h', 'Hồi', soVoi(van.hoi(u), t.hoiPhuc)]],
      muc: [dau.length && mucTT('Tình trạng', ...dau), gan.length && mucTT('Đang gắn', ...gan)] });
  }
  function chiTietTuong(p) {
    const t = van.DL[p.pb.k], cua = p.i === xem, hd = cua ? hanhDongCua((o) => o.tuong) : [], iD = timNuoc((o) => o.tancong), q = hoiHT;
    const chieu = p.chieu !== undefined ? t.chieu.map((x) => dongTT(icon(x === p.chieu ? 'pha' : 'quai'), LU.CHIEU_QUAI[x][0] + (x === p.chieu ? ' (sắp ra)' : ''), LU.CHIEU_QUAI[x][1] + '.')) : [];
    if (!cua && iD >= 0) hd.push(['Đánh Tướng này', () => { yDinh = { muc: 'pb' + p.i }; traLoi(iD, q); }]);
    const luat = p.i === 1 && manHT ? [...(chuMT() ? ['Mục tiêu: ' + chuMT()] : []), ...MAN.moTaMan(manHT, van.ten, p.pb.mau)] : [];
    moLa({ t, mau: p.pb.mau, hanhDong: hd, lyDo: cua && trongLuot() && !hd.length ? van.lyDo.tuong(p, hoiHT.hd) || '' : '', chiSo: [['m', 'Máu', `${Math.max(0, p.pb.mau - p.pb.wound)}/${p.pb.mau}`], ['k', 'Ô quân', p.oSan], ['k', 'Ô phép', p.oPhep]],
      muc: [mucTT('Tình trạng', dongTT(icon('do'), p.pb.guard ? 'Đã đỡ đòn vòng này' : 'Còn đỡ được 1 đòn vòng này', 'Tướng có thể chịu đòn thay cho quân.'), p.pb.exh ? dongTT(pk('dau-kietsuc'), 'Kiệt sức', 'chưa dùng lại được kĩ năng.') : null), chieu.length && mucTT('Các chiêu', ...chieu), luat.length && mucTT('Luật riêng của màn', ...luat.map((l) => tao('p', '', '• ' + l)))] });
  }
  // hàng xúc xắc cỡ to: trên điện thoại các viên ở góc bàn quá nhỏ để bấm trúng
  function chonXX(p, d) {
    const h = tao('div', 'chonxx');
    for (const x of xepXX(p)) { const b = nutBam(undefined, (x.kho === 'san' ? '' : 'dung') + (x.khoa ? ' bikhoa' : ''), () => chiTietXX(p, x)); b.setAttribute('aria-label', `${LU.TEN_XX[x.loai]} ${LU.TEN_MAT[x.mat]}`); b.setAttribute('aria-pressed', String(x.id === d.id)); b.append(hinhXX(x)); h.append(b); }
    return h;
  }
  function chiTietXX(p, d) {
    const hd = p.i === xem ? hanhDongCua((o) => o.die === d.id) : [], coSM = hd.some(([n]) => n.startsWith('Sức mạnh'));
    moLa({ hinh: hinhXX(d), tieuDe: `Xúc xắc ${LU.TEN_XX[d.loai]}`, phu: `${LU.TEN_MAT[d.mat]} · ${d.kho === 'san' ? 'đang sẵn' : d.kho === 'tren' ? 'đang nằm trên đơn vị' : 'đã dùng, vòng sau tung lại'}${d.khoa ? ' · đã khóa' : ''}`, hanhDong: hd,
      lyDo: p.i === xem && trongLuot() && d.kho === 'san' && !coSM ? van.lyDo.xx(p, d, hoiHT.hd) || '' : '',
      muc: [mucTT(p.i === xem && cheDo === 'may' ? 'Xúc xắc của bạn' : `Xúc xắc của ${TEN()[p.i]}`, chonXX(p, d)), mucTT('Sức mạnh (mặt mạnh, tốn hành động phụ)', tao('p', '', SUC_MANH[d.loai])), mucTT('Ba loại mặt', ...['p', 'c', 'b'].map((m) => dongTT(hinhXX({ loai: d.loai, mat: m }), LU.TEN_MAT[m], { p: 'trả được mọi giá cùng loại, dùng được sức mạnh.', c: 'trả được giá mặt lớp và cơ bản.', b: 'chỉ trả được giá cơ bản.' }[m]))), mucTT('Khóa', tao('p', '', 'Khóa để game không lấy viên này trả giá. Xúc xắc khóa vẫn trả được cho lá phản ứng.'))] });
  }
  function bangDS(tieuDe, cac) {
    const h = $('tamHop'), luoi = tao('div', 'baichon');
    for (const [k, chu] of cac) { const t = van.DL[k], b = tao('button'); b.type = 'button'; b.append(hinhLa(t.ten), tao('span', '', chu ?? t.ten)); b.addEventListener('click', () => phongLa(t)); luoi.append(b); }
    h.replaceChildren(tao('h2', '', tieuDe), cac.length ? luoi : tao('p', 'chu', 'Chưa có lá nào.'), nutBam('Đóng', 'nutchon', () => { $('tam').hidden = true; }));
    $('tam').hidden = false;
  }
  function bangNhatKy() {
    const h = $('tamHop'), ds = tao('div', 'chu');
    for (const d of (van?.st.nhatKy ?? []).slice(-80).reverse()) ds.append(tao('div', '', d));
    h.replaceChildren(tao('h2', '', 'Nhật ký (mới nhất ở trên)'), ds, nutBam('Đóng', 'nutchon', () => { $('tam').hidden = true; }));
    $('tam').hidden = false;
  }
  const LUAT = [
    ['Thắng', 'Làm Tướng đối thủ nhận đủ sát thương bằng máu của nó.'],
    ['Đầu vòng', 'Tung xúc xắc đã dùng, được bỏ bớt lá, rút cho đủ 5. Hết chồng rút: mỗi lá thiếu gây 1 sát thương lên Tướng mình.'],
    ['Lượt', 'Mỗi lượt có 1 hành động chính (đánh lá hoặc kích hoạt loại chính, tấn công, hoặc bỏ qua) và 1 hành động phụ (loại phụ, sức mạnh xúc xắc, thiền). Hai người bỏ qua liên tiếp thì hết vòng.'],
    ['Xúc xắc', 'Mặt mạnh trả được cho mặt lớp và cơ bản; "cơ bản" thì xúc xắc nào cũng trả được.'],
    ['Đánh Tướng', 'Chọn nhiều đơn vị. Đối thủ chặn mỗi kẻ đánh bằng tối đa 1 đơn vị chưa kiệt sức; bên chặn phải phản đòn.'],
    ['Đánh đơn vị', 'Chỉ 1 kẻ đánh. Đối thủ có thể cho Tướng đỡ (1 lần mỗi vòng) hoặc đơn vị Hộ Vệ đỡ; không đỡ thì mục tiêu được chọn phản đòn.'],
    ['Kiệt sức', 'Đơn vị đã đánh hoặc phản đòn nhận 1 dấu kiệt sức: không đánh, chặn, đỡ, phản và mất kĩ năng (trừ loại vẫn hoạt động).'],
    ['Hồi sức', 'Cuối vòng mỗi đơn vị gỡ sát thương theo chỉ số Hồi và gỡ 1 kiệt sức. Bạn chọn xúc xắc muốn tung lại.'],
    ['Tử chiến', `Từ vòng ${LU.TU_CHIEN}, cuối mỗi vòng cả hai Tướng chịu 1, 2, 3... sát thương để ván luôn kết thúc. Cùng gục thì ai còn nhiều máu hơn thắng.`],
    ['Chiến dịch', 'Thắng màn trước mới mở màn sau. Mỗi màn có 3 sao, sao đã lấy thì giữ mãi. Mỗi trận có 3 gợi ý (nút bóng đèn); đấu tự do thì không giới hạn.'],
    ['Khóa xúc xắc', 'Bấm vào xúc xắc đang sẵn rồi chọn Khóa để game không lấy nó trả giá trong lượt. Xúc xắc khóa vẫn trả được cho lá phản ứng.'],
    ['Xem lá', 'Bấm một lá: lá to hiện bên phải cùng mọi thông tin. Bấm lá to để lật đọc mặt sau, bấm ra ngoài để về bàn đấu. Khi đang chọn mục tiêu thì giữ lâu hoặc bấm chuột phải để xem.'],
    ['Kéo thả', 'Kéo lá từ tay lên sân để đánh, thả thẳng vào mục tiêu nếu lá cần mục tiêu. Kéo quân vào Tướng hoặc quân địch để tấn công. Kéo phép hay xúc xắc mặt mạnh vào mục tiêu cũng được.'],
    ['Màu viền', 'Xanh lá: dùng hành động chính. Xanh dương: dùng hành động phụ. Đỏ: mục tiêu chọn được. Vàng: đã chọn.'],
    ['Máu Tướng', 'Đã chỉnh cho 7 bộ ngang sức hơn: ' + BO.map(([b, ten]) => `${ten} ${DU[b].find((t) => t.loai === 'Tướng').mau + (LU.MAU_CAN_BANG[b] ?? 0)}`).join(', ') + '. Bật Luật gốc trong Cài đặt để chơi máu gốc.'],
    ['Mục tiêu riêng', 'Một số màn không cần hạ Tướng: trụ đủ số vòng, giữ Người Cầm Đèn sống, phá 3 Ấn, hoặc thắng ngay trong một lượt. Mục tiêu và tiến độ ghi ở giữa bàn.'],
    ['Trùm nhiều pha', 'Vạch vàng trên thanh máu là chỗ trùm đổi pha: gọi thêm quân, đổi luật sàn, có chiêu mới. Một đòn không làm trùm mất máu quá vạch đó.'],
    ['Quái khổng lồ', 'Quái không dùng bài và xúc xắc. Mỗi vòng ra 2 chiêu, dưới nửa máu thì 3. Chiêu kế tiếp luôn được báo trước ở góc phải.'],
    ['Leo tháp', 'Mười tầng liền, máu giữ nguyên sang tầng sau (hồi 5 mỗi tầng). Thắng thì chọn một phần thưởng, hoặc nghỉ để hồi thêm 8 máu. Thua là leo lại từ đầu.'],
    ['Hoàn tác', 'Nút mũi tên vòng (phím Z) lùi lại hành động vừa làm trong lượt của mình. Không lùi được khi đã rút bài, thấy bài ẩn, đối thủ đã đáp lại hoặc đã qua lượt.'],
    ['Phím tắt', '1-9 xem lá trên tay, F lật lá, A tấn công, E hết lượt, H gợi ý, L nhật ký, Z hoàn tác, Esc đóng hoặc mở menu.'],
  ];
  function bangLuat() {
    const h = $('tamHop'), ds = tao('div', 'chu');
    for (const [a, b] of LUAT) { const p = tao('p'); p.append(tao('b', '', a + ': '), document.createTextNode(b)); ds.append(p); }
    h.replaceChildren(tao('h2', '', 'Cách chơi'), ds, nutBam('Đóng', 'nutchon', () => { $('tam').hidden = true; }));
    $('tam').hidden = false;
  }

  // ---- vẽ bàn ----
  const dau = (ma, x, y, so) => { const d = tao('span', 'dau'); d.style.left = x; d.style.top = y; d.append(ma.startsWith('nut:') ? icon(ma.slice(4)) : pk(ma)); if (so > 1) d.append(tao('b', '', so)); return d; };
  const oThe = (k, hinh, nhan) => { const o = tao('button', 'o'); o.type = 'button'; o.dataset.k = k; o.setAttribute('aria-label', nhan); o.append(hinh); return o; };
  function oQuan(p, u) {
    const t = van.DL[van.khoaDV(u)];
    const o = oThe('u' + u.id, hinhLa(t.ten), t.ten);
    if (u.exh) o.classList.add('met');
    const cGoc = typeof t.cong === 'number' ? t.cong : null, cNay = van.cong(u);
    o.append(tao('span', 'so cong' + (cGoc !== null && cNay > cGoc ? ' tang' : cGoc !== null && cNay < cGoc ? ' giam' : ''), cNay), tao('span', 'so mau', van.mau(u) - u.wound));
    if (u.exh) o.append(dau('dau-kietsuc', '-6%', '-4%', u.exh));
    if (u.wound) o.append(dau('dau-bithuong', '70%', '-4%', u.wound));
    if (u.status) o.append(dau('dau-trangthai', '32%', '-8%', u.status));
    if (u.gan.length) o.append(dau('nut:gan', '-6%', '28%', u.gan.length));
    if (u.charm.length) o.append(dau(`xx-mehoac-manh`, '70%', '28%'));
    if (u.qua) o.append(dau('nut:tancong', '32%', '28%'));
    if (van.batDong(u)) o.classList.add('batdong');
    nhanGiu(o, () => bamBan('u' + u.id, () => chiTietQuan(p, u)), () => chiTietQuan(p, u), p.i === xem ? keoQuan(u) : null);
    return o;
  }
  function oPhep(p, s) {
    const t = van.DL[s.k], k = `p${p.i}:${s.k}`, o = oThe(k, hinhLa(t.ten), t.ten);
    const san = s.ban.filter((b) => !b.exh).length, st = s.ban.reduce((a, b) => a + b.status, 0);
    if (!san) o.classList.add('met');
    if (s.ban.length > 1) o.append(tao('span', 'so dem', `${san}/${s.ban.length}`));
    if (!san) o.append(dau('dau-kietsuc', '-6%', '-4%'));
    if (st) o.append(dau('dau-trangthai', '70%', '-4%', st));
    nhanGiu(o, () => bamBan(k, () => chiTietPhep(p, s)), () => chiTietPhep(p, s), p.i === xem ? keoNuoc((x) => x.v[0] === 'kh' && x.phep === s.k, null, false) : null);
    return o;
  }
  function oTay(p, c) {
    const t = van.DL[c.k], o = oThe('c' + c.id, hinhLa(t.ten), t.ten);
    nhanGiu(o, () => bamBan('c' + c.id, () => chiTietTay(p, c)), () => chiTietTay(p, c), keoNuoc((x) => x.v[0] === 'la' && x.cid === c.id, 'nuaTa', true));
    return o;
  }
  // mặt đối thủ đang hiện: trùm đổi pha thì đổi mặt
  const matDich = () => { const p = van.st.nguoi[1]; return (p.pha ? pheHT[1].pha[p.pha - 1].anh : null) ?? manHT?.anh ?? van.ten(p.pb.k); };
  const tenDich = () => { const p = van.st.nguoi[1], f = p.pha ? pheHT[1].pha[p.pha - 1] : null; return f?.tuong ? van.ten(f.tuong) : manHT.ten; };
  // mục tiêu của màn và tiến độ
  function chuMT() { const m = van?.st.mucTieu; return m ? MAN.chuMucTieu(m) : null; }
  function tienMT() {
    const st = van.st, m = st.mucTieu; if (!m) return null; const den = st.nguoi[0].san.find((u) => u.k === 'Nguoi Cam Den');
    return { tru: `Trụ vững ${Math.min(st.vong, m.vong)}/${m.vong} vòng`, baove: `Giữ đèn ♥${den ? van.mau(den) - den.wound : 0} · vòng ${Math.min(st.vong, m.vong)}/${m.vong}`, phaan: `Còn ${st.nguoi[1].san.filter((u) => LU.AN.includes(u.k)).length} Ấn`, theco: 'Thắng trong lượt này' }[m.loai];
  }
  function veMucTieu() {
    let mt = $('mt'), ls = $('ls'); if (!mt) { mt = tao('span'); mt.id = 'mt'; ls = tao('span'); ls.id = 'ls'; $('vach').prepend(mt); $('vach').insertBefore(ls, $('luot').nextSibling); const xem1 = () => chiTietTuong(van.st.nguoi[1]); mt.addEventListener('click', xem1); ls.addEventListener('click', xem1); }
    const t = tienMT(); mt.replaceChildren(...(t ? [icon('muctieu'), tao('span', '', t)] : [])); mt.title = chuMT() ?? '';
    ls.replaceChildren(...Object.entries(van.st.chung).filter(([, n]) => n).map(([k, n]) => { const x = tao('span'); x.append(icon('luat-' + k)); x.title = MAN.chuSan({ [k]: n })[0]; return x; }));
    ls.style.filter = van.st.chung.thuyTrieu && van.st.vong % 2 ? 'hue-rotate(140deg)' : '';
  }
  // quái: chiêu sắp ra, thay cho chỗ xúc xắc
  function khungChieu(p) {
    const d = tao('button', 'chieu'), so = van.soChieu(p), cham = tao('span', 'cham'); d.type = 'button'; for (let i = 0; i < so; i++) cham.append(tao('i', i < p.daDi ? 'het' : ''));
    const [ten, mo] = LU.CHIEU_QUAI[p.chieu] ?? ['', '']; d.append(tao('b', '', p.daDi >= so ? 'Đã hết chiêu vòng này' : `Sắp ra: ${ten}`)); if (p.daDi < so) d.append(tao('small', '', mo + (p.gam && !['cacon', 'mocre', 'gam'].includes(p.chieu) ? ' (đang gầm: +2)' : ''))); else d.append(tao('small', '', `Vòng sau mở đầu bằng ${ten}`)); d.append(cham);
    d.addEventListener('click', () => chiTietTuong(p)); return d;
  }
  function khoiTuong(p) {
    const k = tao('button', 'tuong' + (van.st.pha === 'luot' && van.st.luot === p.i ? ' toi' : '')); k.type = 'button'; k.dataset.k = 'pb' + p.i; k.id = 'tuong-' + p.i;
    const la = Math.max(0, p.pb.mau - p.pb.wound), man = p.i === 1 && manHT, thanh = tao('span', 'thanh' + (la <= p.pb.mau * .35 ? ' nguy' : '')), i = tao('i'), phu = [van.st.vong > 0 && !['matxu', 'ditruoc'].includes(hoiHT?.y) && van.st.dau === p.i && 'đi trước', p.pha !== undefined && `pha ${p.pha + 1}/${pheHT[p.i].pha.length + 1}`, p.pb.guard && 'đã đỡ', p.pb.exh && 'kiệt sức'].filter(Boolean).join(' · ');
    i.style.width = Math.min(100, 100 * la / p.pb.mau) + '%'; thanh.append(i);
    if (p.pha !== undefined) pheHT[p.i].pha.forEach((f, n) => { if (f.duoi && n >= p.pha) { const u = tao('u'); u.style.left = f.duoi * 100 + '%'; thanh.append(u); } });
    thanh.append(tao('span', '', `♥ ${la}/${p.pb.mau}`)); // chữ nằm trên vạch chia pha
    k.append(man ? chanDung(matDich(), manHT.trum ? '#ff6040' : '#ffd978') : tr('cd-' + p.bo), tao('b', man && tenDich().length > 16 ? 'dai' : '', man ? tenDich() : cheDo === 'may' ? (p.i ? 'Máy' : 'Bạn') : TEN()[p.i]), tao('span', 'phu' + (phu ? '' : ' tentuong'), phu || (man ? '' : van.ten(p.pb.k))), thanh);
    nhanGiu(k, () => bamBan('pb' + p.i, () => chiTietTuong(p)), () => chiTietTuong(p));
    return k;
  }
  // ba chồng bài thu thành ba nút nhỏ: rút, bỏ, gọi
  function chong(p) {
    const c = tao('div', 'chong'), goi = Object.entries(p.conj), dem = (ds) => Object.entries(ds.reduce((a, x) => { a[x.k] = (a[x.k] || 0) + 1; return a; }, {})).sort((a, b) => van.ten(a[0]).localeCompare(van.ten(b[0]))).map(([k, n]) => [k, `${van.ten(k)}${n > 1 ? ' ×' + n : ''}`]);
    const xemRut = p.i === xem && xem >= 0 && $('che').hidden;
    for (const [ic, so, nhan, f] of [['rut', p.rut.length, 'Chồng rút', () => (xemRut ? bangDS('Lá còn trong chồng rút (không theo thứ tự)', dem(p.rut)) : thongBao(`Chồng rút của ${TEN()[p.i]} còn ${p.rut.length} lá.`))], ['bo', p.boBai.length, 'Chồng bỏ', () => bangDS(`Chồng bỏ của ${TEN()[p.i]}`, dem(p.boBai))], ['goi', goi.reduce((a, [, n]) => a + n, 0), 'Quân triệu hồi', () => bangDS('Quân triệu hồi còn lại', goi.map(([k, n]) => [k, `${van.ten(k)} ×${n}`]))]]) {
      const b = nutBam(undefined, '', f); b.title = nhan; b.setAttribute('aria-label', `${nhan}: ${so}`); b.append(icon(ic), tao('span', '', so)); if (ic === 'rut' && so <= 5) b.style.color = '#ffb050'; c.append(b);
    }
    return c;
  }
  const xepXX = (p) => { const thu = { san: 0, tren: 1, dung: 2 }; return [...p.xx].sort((a, b) => thu[a.kho] - thu[b.kho] || a.loai.localeCompare(b.loai) || 'pcb'.indexOf(a.mat) - 'pcb'.indexOf(b.mat)); };
  function khoXX(p) {
    const h = tao('div', 'xx' + (p.i === xem || xem < 0 ? '' : ' nho'));
    for (const d of xepXX(p)) {
      const b = tao('button', (d.kho === 'san' ? '' : 'dung') + (d.khoa ? ' bikhoa' : '')); b.type = 'button'; b.dataset.k = 'd' + d.id; b.setAttribute('aria-label', `${LU.TEN_XX[d.loai]} ${LU.TEN_MAT[d.mat]}`);
      b.append(hinhXX(d)); nhanGiu(b, () => bamBan('d' + d.id, () => chiTietXX(p, d)), () => chiTietXX(p, d), p.i === xem ? keoNuoc((x) => x.v[0] === 'xx' && x.die === d.id, null, false) : null); h.append(b);
    }
    return h;
  }
  const nhom = (...e) => { const d = tao('div'); d.style.cssText = 'display:flex;flex-direction:column;gap:var(--khe);align-items:center;width:100%'; d.append(...e); return d; };
  function ve() {
    for (const el of [...document.querySelectorAll('.hang'), $('trai'), $('phai')]) el.replaceChildren();
    if (!van) { $('luot').textContent = 'Chọn bộ bài rồi bấm Ván mới'; return; }
    const st = van.st, che = xem < 0 || !$('che').hidden, toi = che ? 0 : xem;
    const ta = st.nguoi[toi], di = st.nguoi[1 - toi];
    for (const [p, hau, laTa] of [[di, 'Dich', false], [ta, 'Ta', true]]) {
      for (const u of p.san) $('quan' + hau).append(oQuan(p, u));
      for (const s of p.phep) $('phep' + hau).append(oPhep(p, s));
      $('phep' + hau).dataset.o = p.oPhep; $('nhanQuan' + hau).replaceChildren(icon('quan'), tao('span', '', `${p.san.length}/${p.oSan}`)); $('nhanPhep' + hau).replaceChildren(icon('phep'), tao('span', '', `${p.phep.length}/${p.oPhep}`));
      $('trong' + hau).textContent = p.san.length ? '' : laTa ? 'Chưa có quân. Kéo lá đồng minh vào đây.' : 'Chưa có quân';
      if (!laTa) for (const c of p.tay) { void c; const o = tao('div', 'o'); o.append(pk('up-' + p.bo)); $('tayDich').append(o); }
      else for (const c of p.tay) { if (!che) $('tayTa').append(oTay(p, c)); else { const o = tao('div', 'o'); o.append(pk('up-' + p.bo)); $('tayTa').append(o); } }
    }
    const nho2 = tao('div', 'nutnho');
    for (const [ic, nhan, f] of [['menu', 'Menu', moMenu], ['goiy', 'Gợi ý nước đi', goiY], ['nhatky', 'Nhật ký', bangNhatKy], ['lui', 'Hoàn tác', hoanTac]]) { const b = nutBam('', '', f); b.id = 'nut-' + ic; b.setAttribute('aria-label', nhan); b.title = nhan; b.append(icon(ic)); if (ic === 'lui') b.classList.toggle('mo', !luiDuoc()); if (ic === 'goiy' && manHT && chiSoCo() === null) b.append(tao('small', '', conGoiY)); nho2.append(b); }
    $('trai').append(nhom(khoiTuong(di), ...(di.chieu === undefined ? [chong(di)] : [])), nho2, nhom(...(ta.chieu === undefined ? [chong(ta)] : []), khoiTuong(ta)));
    $('nuaDich').firstElementChild.hidden = !di.oPhep;

    const lenh = tao('div', 'lenh'), cua = luotToi() && !!hoiHT.luot;
    const qNut = hoiHT;
    const nutL = (id, ic, chu, cls, i) => { const b = nutBam(undefined, cls, () => { if (i >= 0 && hoiHT === qNut) { const bo = id === 'nutHet' && !!qNut.ds[i].bo; if (bo && tt.hoiBo && !b.dataset.chac && qNut.ds.some((o) => o.hd === 'c' && !o.bo && !o.canhBao)) { b.dataset.chac = '1'; b.lastChild.textContent = 'Bấm lần nữa'; thongBao('Bạn còn hành động chính chưa dùng.', 2600); setTimeout(() => { delete b.dataset.chac; b.lastChild.textContent = chu; }, 2600); return; } ketLuot = bo; traLoi(i, qNut); } }); b.id = id; b.append(icon(ic), tao('span', '', chu)); b.disabled = i < 0; lenh.append(b); return b; };
    nutL('nutDanh', 'tancong', 'Tấn công', '', cua ? timLC((o) => o.tancong) : -1);
    nutL('nutThien', 'thien', 'Thiền', '', cua ? timLC((o) => o.thien) : -1);
    const iBo = cua ? timLC((o) => o.bo) : -1, iXong = cua ? timLC((o) => o.xong) : -1;
    nutL('nutHet', 'hetluot', iBo >= 0 ? 'Bỏ lượt' : 'Hết lượt', 'chinh', iBo >= 0 ? iBo : iXong);
    $('phai').append(di.chieu !== undefined ? khungChieu(di) : khoXX(di), lenh, ta.chieu !== undefined ? khungChieu(ta) : khoXX(ta)); veMucTieu();

    const l = $('luot'); l.replaceChildren();
    const ai = hoiHT ? hoiHT.nguoi : st.luot;
    if (st.xong) l.textContent = 'Ván đã kết thúc';
    else if (!st.vong) l.textContent = 'Chuẩn bị bài';
    else {
      l.append(tao('span', '', `Vòng ${st.vong} · ${cheDo === 'may' ? (ai === 0 ? (cauHinh.dongDoi ? `Lượt ${TEN()[0]}` : 'Lượt của bạn') : hoiHT?.y === 'chieu' ? `${tenDich()} ra chiêu` : `${TEN()[1]} đang nghĩ`) : 'Lượt ' + TEN()[ai]}`));
      if (hoiHT?.luot && luotToi()) for (const [c, cls, chu] of [[hoiHT.hd.c, 'c', 'Chính'], [hoiHT.hd.p, 'p', 'Phụ']]) { const x = tao('span', `hd ${cls}${c > 0 ? '' : ' het'}`, chu + (c > 1 ? ' ×' + c : '')); x.title = c > 0 ? 'Còn dùng được' : 'Đã dùng'; l.append(x); }
    }
    let tin = $('tin'); if (!tin) { tin = tao('span'); tin.id = 'tin'; tin.addEventListener('click', bangNhatKy); $('vach').append(tin); }
    const mach = tt.mach && !che ? machNuoc() : ''; tin.classList.toggle('mach', !!mach);
    tin.textContent = mach || st.nhatKy.filter((d) => !d.startsWith('—')).slice(-1)[0] || '';
    tin.hidden = !tin.textContent;
    for (const b of document.querySelectorAll('.tuong b')) vuaChu(b); vuaChu(tin);
    co(); danhDau();
  }
  // chữ dài trên máy nhỏ: thu cỡ chữ cho vừa khung thay vì cắt mất chữ; nhớ kết quả để khỏi đo lại
  const coChu = new Map();
  function vuaChu(e) {
    if (e.hidden || !e.textContent) return;
    const k = `${e.id}|${e.className}|${e.textContent}|${innerWidth}x${innerHeight}|${e.parentElement.clientWidth}|${e.id === 'tin' ? $('luot').offsetWidth + '|' + ($('mt')?.offsetWidth ?? 0) : ''}`;
    e.style.fontSize = coChu.get(k) ?? ''; if (coChu.has(k)) return;
    const tran = () => e.scrollWidth > e.clientWidth + 1 || e.scrollHeight > e.clientHeight + 4;
    let c = parseFloat(getComputedStyle(e).fontSize); while (c > 8 && tran()) e.style.fontSize = (c -= .5) + 'px';
    if (coChu.size > 400) coChu.clear(); coChu.set(k, e.style.fontSize);
  }
  // một câu nhắc việc nên làm trong lượt
  function machNuoc() {
    if (!trongLuot()) return '';
    const ds = hoiHT.ds.filter((o) => !o.an && !o.canhBao), co1 = (f) => ds.some(f), { c, p } = hoiHT.hd;
    if (c > 0) { const v = [co1((o) => o.v[0] === 'la' && o.hd === 'c') && 'đánh lá', co1((o) => o.v[0] === 'kh' && o.hd === 'c') && 'kích hoạt phép', co1((o) => o.tancong) && 'kéo quân đi đánh'].filter(Boolean); return v.length ? `Có thể ${v.join(', ')}` : 'Không còn nước chính, có thể bỏ lượt'; }
    if (p > 0 && co1((o) => o.hd === 'p' && !o.thien)) return 'Còn hành động phụ: thứ có viền xanh dương';
    return 'Xong việc, bấm Hết lượt';
  }
  // chỉnh cỡ lá cho vừa: phép xếp hai hàng, quân to nhất có thể, tay bài chồng mép khi đông
  function co() {
    const dat = (o, w) => { o.style.width = w + 'px'; o.style.height = Math.floor(w * 1.5) + 'px'; o.style.setProperty('--o-w', w + 'px'); };
    for (const id of ['phepDich', 'phepTa']) { const h = $(id), cot = Math.ceil((+h.dataset.o || 4) / 2), H = h.clientHeight, w = Math.max(16, Math.floor((H - 4) / 2 / 1.5) - 1); h.style.width = cot * w + (cot - 1) * 4 + 'px'; for (const o of h.children) dat(o, w); }
    for (const id of ['quanDich', 'quanTa']) { // một hàng, hoặc hai hàng khi như vậy lá to hơn rõ
      const h = $(id), n = h.children.length; if (!n) continue; const khe = parseFloat(getComputedStyle(h).columnGap) || 0, W = h.clientWidth - 1, H = h.clientHeight;
      const vua = (hang) => { const cot = Math.ceil(n / hang); return Math.floor(Math.min(((H - khe * (hang - 1)) / hang) * .97 / 1.5, (W - khe * (cot - 1)) / cot)); };
      const hai = vua(2) > vua(1) * 1.12, w = vua(hai ? 2 : 1), cot = Math.ceil(n / 2); h.style.paddingInline = hai ? Math.max(0, Math.floor((W - cot * w - khe * (cot - 1)) / 2) - 1) + 'px' : ''; for (const o of h.children) dat(o, w);
    }
    for (const id of ['tayDich', 'tayTa']) {
      const h = $(id), n = h.children.length; if (!n) continue; const w = Math.floor(h.clientHeight / 1.5), khe = id === 'tayDich' ? -w * .35 : 6, buoc = n > 1 ? Math.min(w + khe, (h.clientWidth - w) / (n - 1)) : 0;
      h.style.gap = '0'; [...h.children].forEach((o, i) => { dat(o, w); o.style.marginLeft = i ? Math.floor(buoc - w) + 'px' : '0'; });
      if (id === 'tayTa') xoe(h);
    }
  }

  // tay mình xòe hình quạt: lá đè nhau một phần, hai bên nghiêng và thấp dần
  function xoe(h) {
    const n = h.children.length, w = Math.floor(h.clientHeight / 1.5 * .92), cao = Math.floor(w * 1.5);
    const buoc = n > 1 ? Math.min(w * .72, (h.clientWidth - w * 1.75) / (n - 1)) : 0, giua = (n - 1) / 2, goc = Math.min(6, 28 / Math.max(1, n - 1));
    [...h.children].forEach((o, i) => {
      const d = i - giua, xa = giua ? d / giua : 0;
      o.style.width = w + 'px'; o.style.height = cao + 'px'; o.style.setProperty('--o-w', w + 'px'); o.style.marginLeft = i ? Math.floor(buoc - w) + 'px' : '0';
      o.style.setProperty('--xoay', (d * goc).toFixed(1) + 'deg'); o.style.setProperty('--ha', Math.round(cao * (.1 * xa * xa - .08)) + 'px');
    });
  }

  // ---- hiệu ứng ----
  const viTri = () => { const m = new Map(); for (const e of document.querySelectorAll('[data-k]')) m.set(e.dataset.k, e.getBoundingClientRect()); return m; };
  const T = (ms) => (tt.nhanh ? ms * .5 : ms);
  function phat(r, ma, tre = 0, to = 1.15) {
    if (!r || !ma) return; amThanh({ hoimau: 'hoi', no: 'ha', huyet: 'trung', chem: 'trung', rutbai: 'rut', xucxac: 'xx', suongmu: 'gio' }[ma] ?? ma, tre); if (itChuyenDong) return;
    setTimeout(() => {
      const cv = tao('canvas'); cv.width = 48; cv.height = 48; const g = cv.getContext('2d');
      const c = Math.max(r.width, r.height) * to;
      cv.style.cssText = `left:${r.left + r.width / 2 - c / 2}px;top:${r.top + r.height / 2 - c / 2}px;width:${c}px;height:${c}px`;
      let k = 0; const veK = () => { g.clearRect(0, 0, 48, 48); g.drawImage(khungHU(ma, k), 0, 0); };
      $('fx').append(cv); veK(); const h = setInterval(() => { if (++k >= 6) { clearInterval(h); cv.remove(); } else veK(); }, T(110));
    }, T(tre));
  }
  function soNoi(r, chu, mau, tre = 0, to = 1) {
    if (!r) return;
    setTimeout(() => {
      const s = tao('span', 'noi', chu); s.style.cssText = `left:${r.left + r.width / 2 - 14}px;top:${r.top + r.height * .25}px;color:${mau}`;
      $('fx').append(s);
      s.animate?.([{ transform: 'translateY(0) scale(.4)', opacity: 1 }, { transform: `translateY(-10px) scale(${1.5 * to})`, opacity: 1, offset: .2 }, { transform: `translateY(-14px) scale(${to})`, opacity: 1, offset: .6 }, { transform: `translateY(-44px) scale(${to})`, opacity: 0 }], { duration: T(1100), easing: 'ease-out' });
      setTimeout(() => s.remove(), T(1100));
    }, T(tre));
  }
  // đạn phép bay từ lá ra đòn tới mục tiêu
  function dan(tu, den, loai, tre) {
    if (!tu || !den || itChuyenDong) return;
    setTimeout(() => {
      const cv = tao('canvas'); cv.width = 16; cv.height = 16; const g = cv.getContext('2d'), c = Math.max(26, Math.min(64, innerHeight * .07));
      const p = (r) => [r.left + r.width / 2 - c / 2, r.top + r.height / 2 - c / 2], [x0, y0] = p(tu), [x1, y1] = p(den);
      cv.style.cssText = `left:0;top:0;width:${c}px;height:${c}px`; $('fx').append(cv);
      let k = 0; const veK = () => { g.clearRect(0, 0, 16, 16); g.drawImage(nhoHinh(`dan:${loai}:${k % 4}`, () => HM.veMan('dan-' + loai, k % 4)), 0, 0); k++; }; veK(); const h = setInterval(veK, 60);
      const t = T(280); cv.animate?.([{ transform: `translate(${x0}px, ${y0}px) scale(.5)` }, { transform: `translate(${(x0 + x1) / 2}px, ${(y0 + y1) / 2 - 40}px) scale(1.25)` }, { transform: `translate(${x1}px, ${y1}px) scale(1)` }], { duration: t, easing: 'ease-in' });
      setTimeout(() => { clearInterval(h); cv.remove(); }, t);
    }, T(tre));
  }
  // mảnh vỡ pixel
  const hn = $('hatno'), hg = hn.getContext('2d'); let manh = [], dangVe = false;
  function vo(r, mau, n = 14, tre = 0) {
    if (!r || itChuyenDong) return;
    setTimeout(() => {
      if (hn.width !== innerWidth || hn.height !== innerHeight) { hn.width = innerWidth; hn.height = innerHeight; }
      const c = Math.max(3, Math.round(innerHeight / 130));
      for (let i = 0; i < n && manh.length < 260; i++) { const a = Math.random() * 6.28, v = 1.5 + Math.random() * 4.5; manh.push({ x: r.left + r.width / 2, y: r.top + r.height / 2, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 2, s: c * (1 + (i % 2)), m: mau[i % mau.length], d: 26 + Math.random() * 20 }); }
      if (!dangVe) { dangVe = true; requestAnimationFrame(veManh); }
    }, T(tre));
  }
  function veManh() {
    hg.clearRect(0, 0, hn.width, hn.height);
    manh = manh.filter((p) => p.d-- > 0);
    for (const p of manh) { p.x += p.vx; p.y += p.vy; p.vy += .22; hg.globalAlpha = Math.min(1, p.d / 14); hg.fillStyle = p.m; hg.fillRect(Math.round(p.x), Math.round(p.y), p.s, p.s); }
    hg.globalAlpha = 1; if (manh.length) requestAnimationFrame(veManh); else dangVe = false;
  }
  function rung(tre = 0) { if (itChuyenDong) return; setTimeout(() => { const s = $('san'); s.classList.remove('rung'); void s.offsetWidth; s.classList.add('rung'); setTimeout(() => s.classList.remove('rung'), 340); }, T(tre)); }
  let henBieu = null;
  function bieuNgu(chu, phu, hinh, lop = '', ms = 900) {
    const b = $('bieu'), d = tao('div', '', chu); if (phu) d.append(tao('small', '', phu)); b.replaceChildren(...(hinh ? [hinh] : []), d); b.className = lop; b.hidden = false;
    b.animate?.([{ opacity: 0, transform: 'translateY(-50%) scaleY(.2)' }, { opacity: 1, transform: 'translateY(-50%) scaleY(1)', offset: .15 }, { opacity: 1, transform: 'translateY(-50%) scaleY(1)', offset: .85 }, { opacity: 0, transform: 'translateY(-50%) scaleY(.2)' }], { duration: T(ms), easing: 'ease-out' });
    clearTimeout(henBieu); henBieu = setTimeout(() => { b.hidden = true; }, T(ms));
  }
  // ---- đồng xu chọn người đi trước ----
  const tungXu = (ra) => { amThanh('xu'); XU.tungXu($('fx'), ra, { he: tt.nhanh ? .5 : 1, dung: itChuyenDong, keu: () => { amThanh('xu'); amThanh('sao'); } }); };

  // ---- âm thanh tổng hợp: [kiểu sóng, tần số đầu, tần số cuối, giây, độ to, trễ] ----
  const TIENG = {
    lui: [['triangle', 520, 300, .12, .12], ['triangle', 300, 220, .12, .1, .09]], lat: [['noise', 1400, 4200, .12, .3], ['triangle', 420, 760, .09, .1, .05]], mo: [['triangle', 520, 880, .1, .11], ['noise', 2600, 5200, .09, .12]], dong: [['triangle', 720, 430, .09, .09]], keo: [['noise', 900, 2400, .08, .22]], tha: [['square', 190, 90, .08, .1], ['noise', 700, 300, .07, .25]], sai: [['square', 196, 185, .09, .05], ['square', 165, 156, .12, .05, .09]],
    chon: [['triangle', 660, 880, .07, .1]], sao: [['sine', 1046, 1568, .22, .14], ['sine', 1568, 2093, .25, .07, .08]], vong: [['sine', 196, 194, .9, .2], ['sine', 392, 390, .7, .09], ['sine', 541, 538, .5, .05]], canhbao: [['sawtooth', 110, 104, .5, .13], ['sawtooth', 116, 110, .5, .1, .25]],
    lua: [['noise', 500, 1800, .4, .5], ['sawtooth', 130, 60, .3, .08]], bang: [['sine', 2100, 1500, .22, .1], ['triangle', 3100, 2400, .16, .06, .05], ['noise', 5200, 7000, .14, .16]], set: [['noise', 3500, 300, .3, .5], ['sawtooth', 900, 70, .18, .12]], gio: [['noise', 400, 1500, .3, .45], ['noise', 1500, 500, .28, .4, .2]], hon: [['sine', 520, 260, .55, .12], ['sine', 546, 268, .55, .08]], long: [['sawtooth', 85, 190, .32, .14], ['noise', 300, 900, .4, .3]], kiemvu: [['noise', 4200, 2000, .07, .3], ['noise', 4600, 2100, .07, .3, .09], ['noise', 5000, 2200, .07, .3, .18]], bongma: [['sine', 160, 90, .5, .2], ['triangle', 233, 220, .45, .07]], hoahong: [['triangle', 784, 1175, .16, .1], ['triangle', 988, 1480, .2, .08, .09]], trieuhoi: [['triangle', 262, 523, .2, .12], ['sine', 523, 1046, .28, .1, .1]], cuonghoa: [['square', 330, 660, .16, .06], ['square', 494, 988, .18, .05, .08]], mehoac: [['sine', 700, 1100, .16, .1], ['sine', 1100, 700, .2, .1, .13]], kietsuc: [['triangle', 420, 170, .32, .13]], giang: [['sawtooth', 65, 130, .5, .16], ['noise', 200, 1200, .5, .35]],
    nuoc: [['noise', 300, 1400, .5, .5], ['sine', 180, 90, .4, .12]], donghoquay: [['square', 1200, 1190, .03, .06], ['square', 900, 890, .03, .06, .12], ['square', 1200, 1190, .03, .06, .24], ['sine', 700, 180, .5, .09]], notrung: [['noise', 3000, 900, .08, .35], ['noise', 3400, 1200, .06, .3, .14], ['triangle', 523, 1046, .25, .12, .28]], danchim: [['sine', 1500, 2100, .09, .08], ['sine', 1700, 2400, .09, .08, .13], ['noise', 900, 2200, .25, .18]], anhsang: [['sine', 784, 1568, .3, .1], ['sine', 1175, 2350, .35, .07, .08], ['triangle', 1568, 1568, .3, .05, .2]], luaholy: [['noise', 700, 2600, .35, .35], ['sine', 330, 660, .3, .08], ['sine', 349, 700, .3, .06, .05]], quatduoi: [['noise', 1800, 200, .22, .5], ['square', 90, 45, .2, .16, .14]],
    xu: [['triangle', 2200, 2100, .09, .12], ['sine', 3100, 3000, .25, .07, .07]], nut: [['square', 520, 620, .05, .05]], la: [['triangle', 300, 620, .12, .16]], phep: [['sine', 420, 980, .22, .14], ['triangle', 640, 1300, .2, .07, .06]],
    danh: [['sawtooth', 260, 90, .12, .13]], trung: [['square', 170, 55, .13, .15], ['noise', 0, 0, .1, .16]], nang: [['square', 110, 36, .28, .22], ['noise', 0, 0, .22, .24]],
    ha: [['sawtooth', 330, 60, .36, .13], ['noise', 0, 0, .18, .1, .06]], hoi: [['sine', 520, 780, .13, .13], ['sine', 780, 1050, .16, .11, .1]], khien: [['triangle', 900, 1400, .1, .13], ['triangle', 1400, 900, .12, .09, .08]],
    xx: [['noise', 0, 0, .05, .15], ['noise', 0, 0, .05, .13, .09], ['noise', 0, 0, .05, .11, .19]], luot: [['triangle', 523, 523, .1, .12], ['triangle', 784, 784, .16, .12, .1]], rut: [['noise', 0, 0, .05, .06]],
    batdau: [['square', 392, 392, .1, .08], ['square', 523, 523, .1, .08, .1], ['square', 659, 659, .2, .08, .2]], trum: [['sawtooth', 98, 92, .6, .15], ['sawtooth', 147, 139, .6, .1, .1], ['sawtooth', 196, 185, .8, .1, .4]],
    thang: [523, 659, 784, 1047].map((f, i) => ['square', f, f, .2, .09, i * .13]), thua: [392, 349, 311, 233].map((f, i) => ['triangle', f, f * .97, .3, .15, i * .2]),
  };
  let nhieu = null; const lanCuoi = {};
  function amThanh(ma, tre = 0) {
    const ac = NHAC.ac; if (!ac || ac.state !== 'running' || tt.toTieng <= 0 || !TIENG[ma]) return;
    try {
      if (!nhieu) { nhieu = ac.createBuffer(1, ac.sampleRate, ac.sampleRate); const d = nhieu.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; }
      const luc = ac.currentTime + T(tre) / 1000; if (Math.abs(luc - (lanCuoi[ma] ?? -9)) < .045) return; lanCuoi[ma] = luc;
      for (const [kieu, f0, f1, dai, to, treo = 0] of TIENG[ma]) {
        const g = ac.createGain(), t = luc + treo; g.gain.setValueAtTime(.0001, t); g.gain.linearRampToValueAtTime(to, t + Math.min(.012, dai * .2)); g.gain.exponentialRampToValueAtTime(.0006, t + dai); g.connect(NHAC.ngoRa);
        // tiếng xì có tần số lọc thì đi qua bộ lọc: gió, lửa, giấy...
        if (kieu === 'noise') { const n = ac.createBufferSource(); n.buffer = nhieu; if (f0) { const l = ac.createBiquadFilter(); l.type = 'bandpass'; l.Q.value = 1.1; l.frequency.setValueAtTime(f0, t); l.frequency.exponentialRampToValueAtTime(Math.max(40, f1), t + dai); n.connect(l); l.connect(g); } else n.connect(g); n.start(t, Math.random() * .3); n.stop(t + dai); }
        else { const n = ac.createOscillator(); n.type = kieu; n.frequency.setValueAtTime(f0, t); n.frequency.exponentialRampToValueAtTime(Math.max(20, f1), t + dai); n.connect(g); n.start(t); n.stop(t + dai); }
      }
    } catch { /* máy không có âm thanh thì thôi */ }
  }
  function loe(ten, ai, phanUng) {
    for (const x of $('fx').querySelectorAll('.loe')) x.remove();
    const d = tao('div', 'loe'); d.append(hinhLa(ten), tao('span', '', `${TEN()[ai]} ${phanUng ? 'phản ứng' : 'đánh'}: ${ten}`));
    $('fx').append(d); d.animate?.([{ opacity: 0, transform: 'translate(-50%, -50%) scale(.5) rotateY(80deg)' }, { opacity: 1, transform: 'translate(-50%, -50%) scale(1.05) rotateY(0)', offset: .25 }, { opacity: 1, transform: 'translate(-50%, -50%) scale(1)', offset: .8 }, { opacity: 0, transform: 'translate(-50%, -50%) scale(.9)' }], { duration: T(1150) });
    setTimeout(() => d.remove(), T(1130));
  }
  const maHU = (k) => HM.HIEU_UNG_RIENG[k] ?? HU.HIEU_UNG[van.DL[k]?.ten];
  const loaiCua = (k) => { const g = LU.LA[k]; const m = `${g?.kg ?? ''} ${g?.g ?? ''}`.match(/[NHEISTD](?=[cp])/); return m ? m[0] : 'Q'; };
  const phanTu = (k) => document.querySelector(`[data-k="${k}"]`);
  // diễn lại các sự kiện theo thứ tự: nguồn ra đòn -> đạn bay -> trúng -> bị hạ
  function hieuUng(su, truoc) {
    if (!su.length) return;
    const sau = viTri(), o = (k) => sau.get(k) || truoc.get(k);
    const kDV = (e) => (e.uid !== undefined ? 'u' + e.uid : e.pb !== undefined ? 'pb' + e.pb : null);
    let tre = 0, nguon = null, loai = 'Q', tan = false, danCuoi = -999;
    const treDung = su.some((e) => e.t === 'dung') ? 350 : 0;
    for (const e of su) {
      const r = kDV(e) ? o(kDV(e)) : null;
      if (e.t === 'vong') { amThanh(e.n >= LU.TU_CHIEN ? 'canhbao' : 'vong'); bieuNgu(`Vòng ${e.n}`, e.n >= LU.TU_CHIEN ? `Tử chiến: cuối vòng mỗi Tướng mất ${e.n - LU.TU_CHIEN + 1} máu` : van.st.nguoi.some((p) => p.chieu === undefined && p.rut.length < 5) && !van.st.xong ? 'Sắp hết bài, coi chừng mệt mỏi' : '', null, '', 1000); }
      else if (e.t === 'xu') { tungXu(e.ra); }
      else if (e.t === 'tung') { amThanh('xx'); if (!itChuyenDong) document.querySelectorAll('.xx button:not(.dung) canvas').forEach((c, i) => c.animate?.([{ transform: `rotate(${i % 2 ? 540 : -540}deg) scale(.3)` }, { transform: 'rotate(0) scale(1.2)', offset: .8 }, { transform: 'none' }], { duration: T(450 + (i % 5) * 70), easing: 'ease-out' })); }
      else if (e.t === 'luot') { if (cheDo === 'may' && e.p === 0 && van.st.pha === 'luot') { amThanh('luot'); if (!su.some((x) => x.t === 'vong')) bieuNgu(cauHinh.dongDoi ? `Lượt của ${TEN()[0]}` : 'Lượt của bạn', cauHinh.dongDoi ? 'Chuyền máy cho bạn cùng phe' : '', null, '', cauHinh.dongDoi ? 1100 : 750); } }
      else if (e.t === 'dung') {
        nguon = o(`p${e.p}:${e.k}`) || o('pb' + e.p); loai = loaiCua(e.k); tan = false; amThanh(LU.LA[e.k]?.t === 'dongminh' ? 'la' : 'phep', tre);
        if (!(cheDo === 'may' && e.p === 0 && !e.phanUng)) loe(van.ten(e.k), e.p, e.phanUng); phat(nguon, maHU(e.k), tre + 120); tre = Math.max(tre, treDung);
      } else if (e.t === 'vaosan') {
        const u = van.timDV(e.uid); if (!u) continue; const el = phanTu('u' + e.uid); phat(r, maHU(u.k) || 'trieuhoi', tre, 1.3); amThanh('la', tre);
        if (!itChuyenDong) el?.animate?.([{ transform: 'translateY(-60%) scale(1.5)', opacity: 0 }, { transform: 'translateY(0) scale(.94)', opacity: 1, offset: .7 }, { transform: 'none' }], { duration: T(420), delay: T(tre), fill: 'backwards', easing: 'ease-in' }); vo(r, ['#c8a878', '#e8d8b0', '#907050'], 10, tre + 300);
      } else if (e.t === 'kichhoat') { nguon = o(`p${e.p}:${e.k}`); loai = loaiCua(e.k); tan = false; phat(nguon, maHU(e.k), tre); amThanh('phep', tre); tre += 160; }
      else if (e.t === 'tuong') { nguon = o('pb' + e.p); loai = { trung: 'E', anh: 'K', nhat: 'N', han: 'E', phap: 'H', nghe: 'I', viet: 'S' }[van.st.nguoi[e.p].bo] ?? 'Q'; tan = false; phat(nguon, maHU(e.k), tre, 1.3); amThanh('phep', tre); tre += 180; }
      else if (e.t === 'kinang') { nguon = o('u' + e.uid); loai = loaiCua(e.k); tan = false; phat(nguon, maHU(e.k), tre); amThanh('phep', tre); tre += 160; }
      else if (e.t === 'sucmanh') { nguon = o('pb' + e.p); loai = e.loai; tan = false; phat(nguon, 'xucxac', tre); amThanh('phep', tre); tre += 140; }
      else if (e.t === 'khai') { const den = e.muc.startsWith?.('pb') ? e.muc : 'u' + e.muc; mui(e.uids.map((id) => ['u' + id, den])); const ma = phien; setTimeout(() => { if (ma === phien && hoiHT?.don === undefined) $('mui').replaceChildren(); }, T(900)); }
      else if (e.t === 'danh') {
        tan = true; nguon = null; amThanh('danh', tre); const a = phanTu('u' + e.uid), den = o(typeof e.muc === 'string' ? e.muc : 'u' + e.muc), ra = a?.getBoundingClientRect();
        if (!itChuyenDong && a && den && ra) { a.style.zIndex = 5; a.animate?.([{ transform: 'none' }, { transform: `translate(${(ra.left - den.left) * .08}px, ${(ra.top - den.top) * .08}px) scale(1.08)`, offset: .25 }, { transform: `translate(${(den.left - ra.left) * .75}px, ${(den.top - ra.top) * .75}px) scale(1.18)`, offset: .55 }, { transform: 'none' }], { duration: T(520), delay: T(tre), easing: 'ease-in' }); setTimeout(() => { a.style.zIndex = ''; }, T(tre + 540)); }
        else if (!a && o('u' + e.uid) && den) dan(o('u' + e.uid), den, 'K', tre);
        tre += 270;
      } else if (e.t === 'thuong') {
        if (nguon && r && !tan && nguon !== r && !e.met && !e.lua) { if (tre - danCuoi > 200) danCuoi = tre; dan(nguon, r, loai, danCuoi); tre = danCuoi + 270; }
        const nang = e.n >= 3 || e.pb !== undefined; phat(r, e.lua ? 'lua' : tan ? 'chem' : { N: 'no', E: 'huyet', H: 'hoahong', I: 'bongma', S: 'nuoc', T: 'donghoquay', D: 'anhsang' }[loai] ?? 'chem', tre, nang ? 1.35 : 1.05); soNoi(r, '-' + e.n, '#ff6070', tre, nang ? 1.25 : 1); vo(r, e.lua ? ['#ff7020', '#ffd040'] : ['#ff4060', '#ffa0a8', '#ffffff'], 6 + e.n * 4, tre); amThanh(nang ? 'nang' : 'trung', tre);
        if (nang) rung(tre); if (tan) tre += 60;
      } else if (e.t === 'hoi') { phat(r, 'hoimau', tre); soNoi(r, '+' + e.n, '#70f0a0', tre); amThanh('hoi', tre); }
      else if (e.t === 'khien') { phat(r, 'khien', tre); vo(r, ['#80d8ff', '#ffffff'], 10, tre + 200); amThanh('khien', tre); tre += 120; }
      else if (e.t === 'kiet') phat(r, 'kietsuc', tre + 200);
      else if (e.t === 'manh' || e.t === 'dau' || e.t === 'gan') { if (r) phat(r, e.k ? maHU(e.k) ?? 'cuonghoa' : 'cuonghoa', tre); }
      else if (e.t === 'me') phat(r, 'mehoac', tre);
      else if (e.t === 'ha') { const cu = truoc.get('u' + e.uid) || r; phat(cu, 'no', tre + 130, 1.3); phat(cu, 'hon', tre + 420); vo(cu, ['#ffd978', '#a8a0c0', '#ffffff', '#604878'], 26, tre + 150); amThanh('ha', tre + 130); tre += 170; }
      else if (e.t === 'dauphep') phat(o(`p${e.p}:Chant of Revenge`), 'cuonghoa', tre);
      else if (e.t === 'rut') amThanh('rut', tre);
      else if (e.t === 'no') { phat(truoc.get('u' + e.uid) || r, 'notrung', tre, 1.4); tre += 500; }
      else if (e.t === 'chieu') { nguon = null; tan = true; const hu = HM.HU_CHIEU[e.k]; bieuNgu(LU.CHIEU_QUAI[e.k][0], '', chanDung(matDich(), '#ff6040'), 'trum', 950); phat(o('pb' + e.p), hu, tre, 1.5); if (['baola', 'phunlua', 'song'].includes(e.k)) phat($('nuaTa').getBoundingClientRect(), hu, tre + 250, .9); rung(tre + 250); tre += 420; }
      else if (e.t === 'trum') { nguon = null; tan = true; phat(o('pb' + e.p), HM.HU_CHIEU[e.k], tre, 1.4); if (e.k === 'lua') phat($(e.p === xem ? 'nuaDich' : 'nuaTa').getBoundingClientRect(), 'luaholy', tre + 200, .9); tre += 260; }
      else if (e.t === 'pha') { const f = pheHT[e.p].pha[e.n - 1]; bieuNgu(f.ten, f.moTa, chanDung(f.anh, '#ff6040'), 'trum', 2400); amThanh('trum', tre); phat(o('pb' + e.p), 'giang', tre, 1.7); rung(tre); vo(o('pb' + e.p), ['#ffd040', '#ff6040', '#ffffff'], 40, tre + 200); if (f.chung) veNen(); tre += 700; }
      else if (e.t === 'thien') phat(o('pb' + e.p), 'xucxac', tre);
    }
  }
  function ketThuc() {
    const w = van.st.thang, h = $('kqHop'), thang = cheDo === 'may' ? w === 0 : w !== 'hoa';
    const ma = w === 'hoa' ? 'kq-hoa' : thang ? 'kq-thang' : 'kq-thua';
    let chu = w === 'hoa' ? 'Hòa' : cheDo === 'may' ? (w === 0 ? 'Bạn thắng!' : `${TEN()[1]} thắng`) : `${TEN()[w]} thắng!`;
    const mt = van.st.mucTieu; if (mt && w === 0 && van.st.nguoi[1].pb.wound < van.st.nguoi[1].pb.mau) chu = { tru: 'Bạn đã trụ vững!', baove: 'Ngọn đèn vẫn sáng!', phaan: 'Ba Ấn đã vỡ!', theco: 'Giải được rồi!' }[mt.loai]; else if (mt && w === 1) chu = { tru: 'Chưa trụ được', baove: 'Ngọn đèn đã tắt', phaan: `${TEN()[1]} thắng`, theco: 'Chưa giải được' }[mt.loai];
    h.replaceChildren(tao('h2', '', chu), tr(ma)); doiNhac(thang ? 'thang' : 'thua');
    const c = tao('div', 'hangchon');
    if (manHT?.loaiTT) { ketThuThach(w, h, c); h.append(c); $('hoi').hidden = true; $('kq').hidden = false; return; }
    // thắng máy thì app tính thưởng (window.THUONG ở nap.js)
    const thuong = (sao) => {
      const dong = tao('p', 'chu', ''); h.append(dong);
      window.THUONG?.({ ta: cauHinh.ta, rieng: cauHinh.rieng, man: cauHinh.man, sao, trum: !!manHT?.trum, cap: cauHinh.cap ?? 1 }).then((t) => { dong.textContent = t; }, console.error);
    };
    if (manHT) {
      const [ci, mi] = cauHinh.man, k = `${ci}-${mi}`;
      if (w === 0) {
        const s = MAN.tinhSao(manHT, van, { xemGiai: xemGiai.has(manHT.theCo), lan: lanThu[manHT.theCo] }), hang = tao('div', 'saos'), ul = tao('ul'), cu = tienDo[k] || 0;
        tienDo[k] = cu | s.reduce((a, x, i) => a | (x ? 1 << i : 0), 0); nho('tiendo', JSON.stringify(tienDo));
        s.forEach((x, i) => { hang.append(tr(x ? 'sao-co' : 'sao-trong')); ul.append(tao('li', '', `${x ? '✓' : '✗'} ${i ? MAN.chuSao(i === 1 ? manHT.sao2 : manHT.sao3, MAN.tiLeMau(van.DL[van.st.nguoi[0].pb.k].mau, van.st.nguoi[0].pb.mau)) : 'Thắng trận'}`)); });
        [...hang.children].forEach((e, i) => { if (s[i]) amThanh('sao', 250 + i * 260); if (s[i]) e.animate?.([{ transform: 'scale(0) rotate(-180deg)' }, { transform: 'scale(1.5) rotate(20deg)', offset: .7 }, { transform: 'none' }], { duration: 450, delay: 250 + i * 260, fill: 'backwards' }); });
        h.append(hang, ul); thuong(s);
        const tiepTheo = MAN.CHUONG[ci].man[mi + 1] ? [ci, mi + 1] : MAN.CHUONG[ci + 1] ? [ci + 1, 0] : null;
        if (tiepTheo) c.append(nutBam(tiepTheo[1] ? 'Màn tiếp theo' : 'Sang chương mới', 'nutchon chinh', () => { $('kq').hidden = true; tt.chuong = tiepTheo[0]; nho('chuong', tt.chuong); moSanh(); xemMan(...tiepTheo); }));
        else h.append(tao('p', 'chu', 'Bạn đã phá đảo chiến dịch!'));
        if (!itChuyenDong) for (let i = 0; i < 6; i++) vo({ left: innerWidth * (.15 + .14 * i), top: innerHeight * .3, width: 1, height: 1 }, ['#ffd040', '#ff6890', '#70f0a0', '#80d8ff'], 26, i * 170);
      } else h.append(tao('p', 'chu', 'Mẹo: ' + MEO[van.st.vong % MEO.length]));
    } else { h.append(tao('p', 'chu', `Ván kéo dài ${van.st.vong} vòng.`)); if (cheDo === 'may' && w === 0) thuong(); }
    c.append(nutBam('Đấu lại', 'nutchon' + (manHT && w === 0 ? '' : ' chinh'), dauLai), nutBam(manHT ? 'Bản đồ' : 'Đổi bộ bài', 'nutchon', () => { $('kq').hidden = true; moSanh(); }), nutBam('Xem bàn', 'nutchon', () => { $('kq').hidden = true; }));
    h.append(c); $('hoi').hidden = true; $('kq').hidden = false;
  }
  const phaoHoa = () => { if (!itChuyenDong) for (let i = 0; i < 6; i++) vo({ left: innerWidth * (.15 + .14 * i), top: innerHeight * .3, width: 1, height: 1 }, ['#ffd040', '#ff6890', '#70f0a0', '#80d8ff'], 26, i * 170); };
  function ketThuThach(w, h, c) {
    const veSanhTT = nutBam('Thử thách', 'nutchon', () => { $('kq').hidden = true; tt.muc = 'thuthach'; nho('muc', tt.muc); moSanh(); }), xemBan = nutBam('Xem bàn', 'nutchon', () => { $('kq').hidden = true; });
    if (manHT.loaiTT === 'quai') {
      if (w === 0) { const cu = daHa[cauHinh.quai]; daHa[cauHinh.quai] = Math.min(cu ?? 99, van.st.vong); nho('quai', JSON.stringify(daHa)); h.append(tao('p', 'chu', `Hạ ${manHT.ten} trong ${van.st.vong} vòng.${cu && van.st.vong < cu ? ' Kỷ lục mới!' : ''}`)); phaoHoa(); }
      else h.append(tao('p', 'chu', 'Mẹo: nhìn chiêu báo trước. Sắp có Phun Lửa hay Bão Lá thì đừng ra quân yếu, sắp có Nuốt Chửng thì ra một quân rẻ để làm mồi.'));
      c.append(nutBam('Đấu lại', 'nutchon chinh', dauLai), veSanhTT, xemBan); return;
    }
    if (manHT.loaiTT === 'co') {
      const k = cauHinh.co; if (w === 0) { daGiai[k] = xemGiai.has(k) ? daGiai[k] ?? 1 : 2; nho('co', JSON.stringify(daGiai)); h.append(tao('p', 'chu', xemGiai.has(k) ? 'Đã xem lời giải.' : `Tự giải sau ${lanThu[k]} lần thử.`)); phaoHoa(); const sau = CO.THE_CO.findIndex((_, i) => i > k && !daGiai[i]); if (sau >= 0) c.append(nutBam('Thế cờ tiếp theo', 'nutchon chinh', () => { $('kq').hidden = true; vaoCo(sau); })); }
      else h.append(tao('p', 'chu', 'Bày lại và thử cách khác. Nút bóng đèn cho xem lời giải.'));
      c.append(nutBam(w === 0 ? 'Chơi lại' : 'Bày lại', 'nutchon' + (w === 0 ? '' : ' chinh'), dauLai), veSanhTT, xemBan); return;
    }
    // leo tháp: chỉ ghi nhận một lần cho mỗi tầng
    const t = cauHinh.thap, dung = thap && thap.hat === t.hat && thap.tang === t.tang && !thap.thuong && !thap.xong;
    if (w === 0) {
      if (dung) { const m = THAP.thangTang(thap, van.st.nguoi[0].pb.wound, DL_LUAT); kyLuc = Math.max(kyLuc, t.tang + 1); nho('kyluc', kyLuc); luuThap(m.xong ? null : m); }
      phaoHoa();
      if (t.tang >= THAP.SO_TANG - 1) { h.append(tao('p', 'chu', 'Bạn đã lên tới đỉnh tháp!')); c.append(veSanhTT, xemBan); return; }
      h.append(tao('p', 'chu', `Qua tầng ${t.tang + 1}. Hồi ${THAP.HOI_SAU_TANG} máu.`)); c.append(nutBam('Nhận thưởng', 'nutchon chinh', () => { $('kq').hidden = true; moSanh(); chonThuong(); }), xemBan);
    } else { if (dung) luuThap(null); h.append(tao('p', 'chu', `Lượt leo dừng ở tầng ${t.tang + 1}. Kỷ lục của bạn: qua ${kyLuc} tầng.`)); c.append(veSanhTT, xemBan); }
  }
  // ---- màn chọn phần thưởng của Leo tháp ----
  function chonThuong() {
    if (!thap?.thuong) return; const h = $('tamHop'), ds = tao('div', 'thuongs'), nhan = (i) => { amThanh('sao'); luuThap(THAP.nhanThuong(thap, i)); $('tam').hidden = true; veSanh(); };
    thap.thuong.forEach((x, i) => {
      if (x.bua) { const b0 = THAP.BUA.find((y) => y.ma === x.bua), b = nutBam(undefined, '', () => nhan(i)); b.append(icon('bua-' + x.bua), tao('b', '', b0.ten), tao('small', '', b0.moTa)); ds.append(b); return; }
      const t = Object.values(DU).flat().find((y) => LU.tenGoc(y) === x.la), b = nutBam(undefined, ''); b.append(hinhLa(t.ten), tao('b', '', t.ten + ' ×2'), tao('small', '', t.kiNang)); nhanGiu(b, () => nhan(i), () => phongLa(t)); ds.append(b);
    });
    const c = tao('div', 'hangchon'); c.append(nutBam(`Nghỉ ngơi: hồi ${THAP.HOI_NGHI} máu`, 'nutchon', () => nhan(-1)));
    h.replaceChildren(tao('h2', '', `Phần thưởng tầng ${thap.tang + 1}`), tao('small', '', thap.thuong[0].la ? 'Chọn 1 lá, nhận 2 bản vào bộ bài. Giữ lâu hoặc chuột phải để đọc kĩ năng.' : 'Chọn 1 bùa, có tác dụng tới hết lượt leo.'), ds, c); $('tam').hidden = false;
  }
  const MEO = [
    'đừng dùng hết quân để đánh khi đối thủ còn quân chưa kiệt sức, giữ lại một quân để chặn.', 'diệt quân nhiều công trước khi nó kịp đánh, Tướng địch để sau.',
    'cho Tướng đỡ một đòn mỗi vòng là cách rẻ nhất để cứu quân quý.', 'hết chồng rút là mất máu mỗi vòng: đừng thiền bằng chồng rút quá nhiều.',
    'phép đặt sẵn dùng được mỗi vòng, đặt càng sớm càng lời.', 'giữ một xúc xắc mặt mạnh cho lá phản ứng trước khi kết thúc lượt.', 'thử đổi bộ bài: mỗi bộ mạnh yếu khác nhau với từng đối thủ.',
  ];

  // ---- sảnh và chiến dịch ----
  function moSanh() { $('caiDat').hidden = false; $('tam').hidden = true; dongLa(true); $('dong').hidden = !van; $('tiepTuc').hidden = !!van || !nho('van6'); veSanh(); doiNhac(); }
  function veSanh() {
    for (const b of $('theMuc').children) b.setAttribute('aria-selected', String(b.dataset.muc === tt.muc));
    const dau = tt.muc === 'may' || tt.muc === 'hai';
    $('mucMan').hidden = tt.muc !== 'man'; $('mucTuDo').hidden = !dau; $('batDau').hidden = !dau; $('mucThuVien').hidden = tt.muc !== 'thuvien'; $('mucThuThach').hidden = tt.muc !== 'thuthach';
    for (const e of document.querySelectorAll('.chiMay')) e.hidden = tt.muc !== 'may';
    $('moTaCap').textContent = tt.muc === 'may' ? `${MY.CAP_DO[tt.cap].ten}: ${MY.CAP_DO[tt.cap].moTa} ${MY.TINH_CACH[tt.tc].ten}: ${MY.TINH_CACH[tt.tc].moTa}` : 'Hai người ngồi cạnh nhau, chuyền máy khi tới lượt.';
    if (tt.muc === 'thuvien') veThuVien(); if (tt.muc === 'thuthach') veThuThach();
    if (tt.muc !== 'man') return;
    const ds = $('dsChuong'); ds.replaceChildren();
    MAN.CHUONG.forEach((c, i) => {
      const b = nutBam(undefined, daMo(i, 0) ? '' : 'khoa', () => { tt.chuong = i; nho('chuong', i); veSanh(); }); b.setAttribute('aria-pressed', String(i === tt.chuong));
      const cv = nhoHinh('canh:' + c.san, () => { const x = tao('canvas'); x.width = 480; x.height = SAN.CAO; SAN.veSan(x.getContext('2d'), c.san, 480); return x; }); cv.className = 'canh';
      b.append(cv, tao('span', '', c.ten), tao('small', '', `★ ${c.man.reduce((a, _, m) => a + demSao(tienDo[`${i}-${m}`] || 0), 0)}/${c.man.length * 3}`));
      if (!daMo(i, 0)) { const k = icon('khoa'); k.className = 'o-khoa'; b.append(k); }
      ds.append(b);
    });
    const dm = $('dsMan'); dm.replaceChildren();
    MAN.CHUONG[tt.chuong].man.forEach((m, i) => {
      const mo = daMo(tt.chuong, i), b = nutBam(undefined, (m.trum ? 'trum' : '') + (mo && !daQua(tt.chuong, i) ? ' tiep' : ''), () => xemMan(tt.chuong, i)); b.disabled = !mo;
      const mat = chanDung(m.anh, m.trum ? '#ff6040' : '#ffd978'); mat.className = 'mat'; const g1 = icon(mo ? 'cap-' + m.cap : 'khoa'); g1.className = 'goc'; b.append(mat, g1);
      if (m.trum) { const g2 = icon('trum'); g2.className = 'goc2'; b.append(g2); }
      b.append(tao('span', '', `${i + 1}. ${m.ten}`), hangSao(tienDo[`${tt.chuong}-${i}`] || 0)); dm.append(b);
    });
  }
  // ---- thử thách ----
  const chonBoCua = (nhan, ds = BO_TA) => { const l = tao('label', '', nhan + ' '), s = tao('select'); for (const [ma, t] of ds) s.append(new Option(t, ma)); s.value = ds === BO ? cuaTa().ta : tt.ta; s.addEventListener('change', () => { tt.ta = s.value; $('boTa').value = s.value; nho('ta', s.value); veSanh(); }); l.append(s); return l; };
  let dongDoi = nho('dongdoi') === '1';
  function veThuThach() {
    const goc = $('mucThuThach'), khoi = (ic, ten, mo) => { const d = tao('div', 'khoi'), h = tao('h3'); h.append(icon(ic), tao('span', '', ten)); d.append(h, tao('p', '', mo)); return d; }; goc.replaceChildren();
    // leo tháp
    const a = khoi('thap', 'Leo tháp', `Mười tầng liền, máu giữ nguyên sang tầng sau. Thắng mỗi tầng được thêm lá hoặc bùa.${kyLuc ? ` Kỷ lục: qua ${kyLuc} tầng.` : ''}`), hang = tao('div', 'hangchon');
    if (thap) {
      const g = tao('div', 'tangs'); for (let i = 0; i < THAP.SO_TANG; i++) { const x = tao('span', i < thap.tang || (i === thap.tang && thap.thuong) ? 'qua' : i === thap.tang ? 'nay' : ''); const tg = THAP.tangCua(thap, i); x.append(tg.trum ? icon('trum') : tg.quai ? icon('quai') : document.createTextNode(i + 1)); g.append(x); } a.append(g);
      const tuong = THAP.mauToiDa(thap, DU, tt.goc ? null : LU.MAU_CAN_BANG), tomTat = tao('div', 'buas'), the1 = (hinh, chu) => { const x = tao('span'); x.append(hinh, tao('span', '', chu)); tomTat.append(x); };
      the1(icon('nghi'), `${BO.find((b) => b[0] === thap.ta)[1]} · ♥ ${tuong - thap.wound}/${tuong}`); for (const b of thap.bua) { const x = THAP.BUA.find((y) => y.ma === b); the1(icon('bua-' + b), `${x.ten}: ${x.moTa}`); }
      for (const [k, n] of Object.entries(thap.them)) { const t = Object.values(DU).flat().find((y) => LU.tenGoc(y) === k), x = nutBam(undefined, '', () => phongLa(t)); const sp = tao('span'); const cv = chanDung(t.ten); sp.append(cv, tao('span', '', `${t.ten} ×${n}`)); x.append(sp); tomTat.append(x); } a.append(tomTat);
      if (thap.thuong) hang.append(nutBam('Nhận thưởng', 'nutchon chinh', chonThuong)); else { const m = manThuThach({ thap }); hang.append(nutBam(`Vào ${m.ten}`, 'nutchon chinh', vaoTang)); const l = MAN.chuSan(m.chung); if (l.length) hang.append(tao('small', '', '⚠ ' + l.join(', '))); }
      hang.append(nutBam('Bỏ lượt leo', 'nutchon', (e) => { const b = e.currentTarget; if (b.dataset.chac) { luuThap(null); veSanh(); } else { b.dataset.chac = '1'; b.textContent = 'Bấm lần nữa để bỏ'; } }));
    } else hang.append(chonBoCua('Bộ của tôi', BO), nutBam('Bắt đầu leo', 'nutchon chinh', () => { luuThap(THAP.leoMoi(cuaTa().ta, hatMoi() % 1000000 + 1)); vaoTang(); }));
    a.append(hang);
    // săn quái
    const b = khoi('quai', 'Săn quái khổng lồ', 'Quái không dùng bài, chiêu kế tiếp luôn được báo trước. Đánh một mình, hoặc hai người cùng phe thay nhau đi từng lượt.'), lq = tao('div', 'luoiQ'), hq = tao('div', 'hangchon');
    for (const [ma, ten, , loi] of QUAI) { const n = nutBam(undefined, daHa[ma] ? 'xong' : '', () => vaoQuai(ma, dongDoi)), c = tao('span'); c.append(tao('b', '', ten), tao('small', '', `♥ ${DU[ma][0].mau}${daHa[ma] ? ` · đã hạ trong ${daHa[ma]} vòng` : ''}`)); n.title = loi; n.append(chanDung(ten, '#ff6040'), c); lq.append(n); }
    const l2 = tao('label', '', ''), ck = tao('input'); ck.type = 'checkbox'; ck.checked = dongDoi; ck.addEventListener('change', () => { dongDoi = ck.checked; nho('dongdoi', dongDoi ? '1' : '0'); }); l2.append(ck, document.createTextNode(' Hai người cùng phe')); hq.append(chonBoCua('Bộ của tôi'), l2); b.append(hq, lq);
    // thế cờ
    const d = khoi('co', 'Thế cờ', `Bày sẵn bàn, thắng ngay trong một lượt. Thế nào cũng có lời giải chắc thắng. Đã giải ${Object.keys(daGiai).length}/${CO.THE_CO.length}.`), lc = tao('div', 'luoiQ');
    CO.THE_CO.forEach((t, i) => { const n = nutBam(undefined, daGiai[i] ? 'xong' : '', () => vaoCo(i)), c = tao('span'); c.append(tao('b', '', `${i + 1}. ${t.ten}`), tao('small', '', `${BO.find((x) => x[0] === t.bo[0])[1]}${daGiai[i] === 2 ? ' · tự giải ★' : daGiai[i] ? ' · đã giải' : ''}`)); const cv = chanDung(tuongCua(t.bo[0]).ten); cv.className = 'nho'; n.append(cv, c); lc.append(n); }); d.append(lc);
    goc.append(a, b, d);
  }
  // ---- thư viện thẻ: xem mọi lá hai mặt và bảng từ khóa ----
  let locThe = 'trung';
  function veThuVien() {
    const loc = $('locThe'), ds = $('dsThe'); loc.replaceChildren();
    for (const [ma, ten] of [...BO, ['tiepvien', 'Tiếp viện'], ['dacbiet', 'Quân đặc biệt'], ['tukhoa', 'Từ khóa'], ['nhac', 'Nhạc nền']]) { const b = nutBam(ten, '', () => { locThe = ma; amThanh('chon'); veThuVien(); }); b.setAttribute('aria-pressed', String(ma === locThe)); loc.append(b); }
    ds.className = locThe === 'tukhoa' || locThe === 'nhac' ? 'dstk' : 'baichon'; ds.replaceChildren();
    if (locThe === 'tukhoa') { for (const [ma, ten] of TR.TU_KHOA) ds.append(dongTT(tr('tk-' + ma), ten, TK.NGHIA[ma])); return; }
    if (locThe === 'nhac') { for (const b of NTT.BAI_NHAC) { const n = nutBam(undefined, 'dong2', () => doiNhac(b.ma)), c = tao('span'); c.append(tao('b', '', b.ten), document.createTextNode(` · ${Math.round(NH.doDai(b))} giây`), ...(b.khi ? [tao('br'), tao('small', '', b.khi)] : [])); n.append(icon('nhacnen'), c); ds.append(n); } return; }
    for (const t of [...DU[locThe], ...(locThe === 'dacbiet' ? QUAI.flatMap((q) => DU[q[0]]) : [])].sort((a, b) => (b.loai === 'Tướng') - (a.loai === 'Tướng') || b.sao - a.sao)) { const b = nutBam(undefined, '', () => phongLa(t)); b.append(hinhLa(t.ten), tao('span', '', t.ten)); ds.append(b); }
  }

  // ---- menu trong trận và cài đặt ----
  function hangCaiDat() {
    const d = tao('div', 'caidat');
    const truot = (nhan, k, loai) => { const l = tao('label', '', nhan), i = tao('input'); i.type = 'range'; i.min = 0; i.max = 100; i.value = window.AMTHANH.doc(loai); i.setAttribute('aria-label', nhan); i.addEventListener('input', () => { window.AMTHANH.ghi(loai, +i.value); tt[k] = amApp(loai); NHAC.datTo(loai, tt[k]); }); if (loai === 'tieng') i.addEventListener('change', () => amThanh('la')); l.append(i); d.append(l); };
    truot('Nhạc nền', 'toNhac', 'nhac'); truot('Tiếng động', 'toTieng', 'tieng');
    const l = tao('label', '', 'Bài nhạc khi đấu '), sl = tao('select'); sl.append(new Option('Tự đổi theo bàn đấu và tình huống', 'auto')); for (const b of NTT.BAI_NHAC) if (b.lap !== false) sl.append(new Option(b.ten, b.ma)); sl.value = tt.bai; sl.addEventListener('change', () => { tt.bai = sl.value; nho('bai', tt.bai); if ($('caiDat').hidden) doiNhac(); else if (tt.bai !== 'auto') doiNhac(tt.bai); }); l.append(sl); d.append(l);
    for (const [k, nhan] of [['nhanh', 'Diễn hiệu ứng nhanh gấp đôi'], ['mach', 'Nhắc việc nên làm trong lượt'], ['hoiBo', 'Hỏi lại khi bỏ lượt mà còn hành động chính'], ['nhacTH', 'Nhạc đổi theo tình huống trong trận'], ['goc', 'Luật gốc (máu Tướng chưa chỉnh cân bằng)']]) { const x = tao('label', '', nhan), i = tao('input'); i.type = 'checkbox'; i.checked = tt[k]; i.addEventListener('change', () => { tt[k] = i.checked; nho(k, tt[k] ? '1' : '0'); amThanh('nut'); if (k === 'nhacTH' && $('caiDat').hidden) doiNhac(); if (k === 'goc' && van && $('caiDat').hidden) thongBao('Áp dụng từ ván sau.', 2600); if (k === 'mach' && van && $('hoi').hidden && $('bai').hidden) ve(); }); x.append(i); d.append(x); }
    return d;
  }
  function moMenu() {
    const h = $('tamHop'), trongTran = !!van && $('caiDat').hidden, c = tao('div', 'hangchon'), dong = () => { $('tam').hidden = true; };
    const them = (nhan, f, cls = 'nutchon') => c.append(nutBam(nhan, cls, f));
    if (trongTran) { them('Tiếp tục', dong, 'nutchon chinh'); them('Cách chơi', bangLuat); them('Xem hướng dẫn', () => { dong(); huongDan(); }); if (!cauHinh.thap) them(chiSoCo() !== null ? 'Bày lại' : 'Đấu lại', () => { dong(); dauLai(); }); them('Về sảnh', () => { dong(); moSanh(); }); } else them('Đóng', dong, 'nutchon chinh');
    h.replaceChildren(tao('h2', '', trongTran ? 'Tạm dừng' : 'Cài đặt'), ...(NHAC.dangPhat ? [tao('small', '', `Đang phát: ${NTT.BAI_NHAC.find((b) => b.ma === NHAC.dangPhat)?.ten}`)] : []), hangCaiDat(), c); $('tam').hidden = false; amThanh('mo');
  }

  // ---- hướng dẫn cho người mới: chỉ từng chỗ trên bàn ----
  const BUOC_HD = [
    ['#tuong-1', 'Mục tiêu', 'Đây là Tướng đối thủ. Rút cạn thanh máu của nó là thắng. Tướng của bạn ở góc dưới.'],
    ['#phai .xx:last-child', 'Xúc xắc để trả giá', 'Mỗi lá cần trả bằng xúc xắc. Mặt mạnh thay được mặt lớp và cơ bản. Bấm một viên để xem sức mạnh hoặc khóa nó lại.'],
    ['#tayTa', 'Bài trên tay', 'Bấm một lá để phóng to ở bên phải, bấm tiếp vào lá to để đọc mặt sau, bấm ra ngoài để quay lại. Muốn đánh thì kéo lá lên sân, hoặc bấm nút Đánh.'],
    ['#nuaTa', 'Sân của bạn', 'Bên trái là phép đặt sẵn, bên phải là quân. Quân nào xám và có dấu ngủ là đang kiệt sức, chưa đánh được.'],
    ['#nuaDich', 'Tấn công', 'Kéo quân của bạn thả vào Tướng hoặc quân địch để đánh. Game báo trước ai sẽ bị hạ.'],
    ['#luot', 'Mỗi lượt hai việc', 'Một hành động Chính (viền xanh lá) và một hành động Phụ (viền xanh dương). Dùng xong thì chuyển lượt.'],
    ['.lenh', 'Ba nút lệnh', 'Tấn công. Thiền: bỏ bài để đổi mặt xúc xắc. Bỏ lượt hoặc Hết lượt: chuyển sang đối thủ. Hai bên cùng bỏ lượt thì sang vòng mới.'],
    ['.nutnho', 'Cần giúp?', 'Bóng đèn gợi ý nước đi. Mũi tên vòng lùi lại nếu lỡ tay. Menu có âm thanh, cách chơi và xem lại hướng dẫn này.'],
  ];
  function huongDan(k = 0) {
    const hd = $('hdan'), xong = () => { hd.hidden = true; hd.replaceChildren(); nho('hd', '1'); amThanh('dong'); };
    if (k >= BUOC_HD.length) { xong(); return; }
    const [sel, tieuDe, chu] = BUOC_HD[k], e = document.querySelector(sel); if (!e) { huongDan(k + 1); return; }
    const b = e.getBoundingClientRect(), lo = tao('div', 'lo'), loi = tao('div', 'loi'), nut = tao('div'); lo.style.cssText = `left:${b.left - 5}px;top:${b.top - 5}px;width:${b.width + 10}px;height:${b.height + 10}px`;
    nut.append(nutBam('Bỏ qua', 'nutchon', xong), nutBam(k === BUOC_HD.length - 1 ? 'Vào chơi' : `Tiếp (${k + 1}/${BUOC_HD.length})`, 'nutchon chinh', () => { amThanh('chon'); huongDan(k + 1); }));
    loi.append(tao('b', '', tieuDe), tao('p', '', chu), nut); hd.replaceChildren(lo, loi); hd.hidden = false;
    // đặt hộp chữ ở phía còn trống nhất
    const w = loi.offsetWidth, h = loi.offsetHeight, g = 14, kep = (v, m) => Math.max(8, Math.min(m, v)), X = kep(b.left + b.width / 2 - w / 2, innerWidth - w - 8), Y = kep(b.top + b.height / 2 - h / 2, innerHeight - h - 8);
    const [x, y] = innerWidth - b.right > w + g * 2 ? [b.right + g, Y] : b.left > w + g * 2 ? [b.left - w - g, Y] : b.top > h + g * 2 ? [X, b.top - h - g] : [X, kep(b.bottom + g, innerHeight - h - 8)];
    loi.style.left = x + 'px'; loi.style.top = y + 'px';
  }

  const hangSao = (m) => { const d = tao('div', 'saos'); for (const b of [1, 2, 4]) d.append(tr(m & b ? 'sao-co' : 'sao-trong')); return d; };
  function xemMan(ci, mi) {
    const tuongTa = DU[cuaTa().ta].find((t) => t.loai === 'Tướng'), boD = (x) => (x.bo === 'guong' ? cuaTa().ta : x.bo), dkMau = (d) => MAN.chuSao(d, MAN.tiLeMau(tuongTa.mau, mauTuong(tuongTa)));
    const m = MAN.CHUONG[ci].man[mi], h = $('manHop'), d = tao('div'), cap = tao('div', 'capbot'), ten = (k) => DU[Object.keys(DU).find((b) => DU[b].some((t) => LU.tenGoc(t) === k))].find((t) => LU.tenGoc(t) === k).ten;
    cap.append(icon('cap-' + m.cap), tao('span', '', `${MY.CAP_DO[m.cap].ten} · ${MY.TINH_CACH[m.tc].ten}`));
    const dk = tao('ul'); [['Thắng trận', 1], [dkMau(m.sao2), 2], [dkMau(m.sao3), 4]].forEach(([c, b]) => { const li = tao('li'); li.append(tr((tienDo[`${ci}-${mi}`] || 0) & b ? 'sao-co' : 'sao-trong'), tao('span', '', c)); dk.append(li); });
    d.append(tao('h2', '', `Màn ${ci + 1}-${mi + 1}: ${m.ten}`), tao('q', '', m.loi), cap, tao('small', '', m.theCo !== undefined ? 'Thế cờ' : `Bộ bài: ${BO.find((b) => b[0] === boD(m))[1]}`)); if (m.mucTieu) { const x = tao('p'); x.style.cssText = 'display:flex;gap:7px;align-items:center;color:#ffd978'; const ic = icon('muctieu'); ic.style.cssText = 'width:22px;height:22px;flex:none'; x.append(ic, tao('span', '', MAN.chuMucTieu(m.mucTieu))); d.append(x); }
    const luat = MAN.moTaMan(m, ten, DU[boD(m)].find((t) => t.loai === 'Tướng').mau + MAN.pheMan(m, tt.goc ? null : LU.MAU_CAN_BANG[boD(m)] ?? 0).mau); if (luat.length) { const u = tao('ul'); for (const l of luat) u.append(tao('li', '', '⚠ ' + l)); d.append(u); }
    d.append(dk);
    const chonBo = tao('label', '', 'Bộ của tôi '), s = tao('select'); s.id = 'boMan'; for (const [ma, t] of BO_TA) s.append(new Option(t, ma)); s.value = tt.ta; s.addEventListener('change', () => { tt.ta = s.value; $('boTa').value = s.value; nho('ta', s.value); xemMan(ci, mi); $('boMan').focus(); }); chonBo.append(s);
    const c = tao('div', 'hangchon'); c.append(...(m.theCo === undefined ? [chonBo] : []), nutBam('Vào trận', 'nutchon chinh', () => vaoMan(ci, mi)), nutBam('Đóng', 'nutchon', () => { $('man').hidden = true; })); d.append(c);
    h.replaceChildren(chanDung(m.anh, m.trum ? '#ff6040' : '#ffd978'), d); $('man').hidden = false;
  }

  // ---- bảng chọn ----
  const dsSan = $('dsSan');
  for (const s of SAN.SAN) {
    const b = tao('button'); b.type = 'button'; b.dataset.ma = s.ma;
    const c = tao('canvas'); c.width = 480; c.height = SAN.CAO; SAN.veSan(c.getContext('2d'), s.ma, 480);
    b.append(c, tao('span', '', s.ten));
    b.addEventListener('click', () => { tt.san = s.ma; nho('san', s.ma); veNen(); danhDauSan(); });
    dsSan.append(b);
  }
  const danhDauSan = () => { for (const b of dsSan.children) b.setAttribute('aria-pressed', String(b.dataset.ma === tt.san)); };
  for (const [id, khoa] of [['boTa', 'ta'], ['boDich', 'dich']]) {
    const s = $(id); for (const [ma, ten] of (khoa === 'ta' ? BO_TA : BO)) s.append(new Option(ten, ma)); s.value = tt[khoa];
    s.addEventListener('change', () => { tt[khoa] = s.value; nho(khoa, s.value); });
  }
  for (const b of $('theMuc').children) b.addEventListener('click', () => { tt.muc = b.dataset.muc; if (tt.muc !== 'thuvien') nho('muc', tt.muc); amThanh('nut'); veSanh(); doiNhac(); });
  MY.CAP_DO.forEach((c, i) => $('cap').append(new Option(c.ten, i))); $('cap').value = tt.cap; $('cap').addEventListener('change', () => { tt.cap = +$('cap').value; nho('cap', tt.cap); veSanh(); });
  for (const [k, c] of Object.entries(MY.TINH_CACH)) $('tc').append(new Option(c.ten, k)); $('tc').value = tt.tc; $('tc').addEventListener('change', () => { tt.tc = $('tc').value; nho('tc', tt.tc); veSanh(); });
  $('tuChon').checked = tt.tuChon; $('tuChon').addEventListener('change', () => { tt.tuChon = $('tuChon').checked; nho('tuChon', tt.tuChon ? '1' : '0'); });
  $('batDau').addEventListener('click', batDau);
  $('tiepTuc').hidden = !nho('van6'); $('tiepTuc').addEventListener('click', () => {
    // ván dở cũng qua cửa thuê: sang ngày khác phải thuê lại mới đấu tiếp
    let c; try { c = JSON.parse(nho('van6')).c; } catch { c = null; }
    const tiep = () => { if (!tiepTucVanCu()) $('tiepTuc').hidden = true; };
    if (window.CUA && c) window.CUA(c, tiep); else tiep();
  });
  $('xemLuat').addEventListener('click', bangLuat);
  $('moCaiDat').addEventListener('click', moMenu);
  $('dong').addEventListener('click', () => { $('caiDat').hidden = true; doiNhac(); });
  const toanMan = async () => { const d = document.documentElement; try { if (document.fullscreenElement) { await document.exitFullscreen(); return; } await d.requestFullscreen?.(); await screen.orientation?.lock?.('landscape'); } catch { /* máy không cho xoay hoặc không có toàn màn hình */ } };
  for (const id of ['toanMan', 'xoayNgang']) $(id).addEventListener('click', toanMan);
  if (!document.documentElement.requestFullscreen) { $('toanMan').hidden = true; $('xoayNgang').hidden = true; }
  // đang trong ván thì giữ màn hình không tắt
  let den = null; const giuSang = async () => { try { if (!document.hidden && van && !van.st.xong && !den) { den = await navigator.wakeLock?.request('screen') ?? null; den?.addEventListener('release', () => { den = null; }); } } catch { den = null; } };
  addEventListener('pointerup', giuSang); document.addEventListener('visibilitychange', giuSang);
  $('phong').addEventListener('click', (e) => { if (e.target === $('phong')) dongLa(); }); // bấm ngoài lá to thì về bàn đấu
  for (const id of ['tam', 'man']) $(id).addEventListener('click', (e) => { if (e.target === $(id)) $(id).hidden = true; });
  // phím tắt trên máy tính
  addEventListener('keydown', (e) => {
    if (/^(INPUT|SELECT)$/.test(e.target.tagName) || e.ctrlKey || e.metaKey || e.altKey) return;
    if (e.key === 'Escape') { if (!$('hdan').hidden) return; if (!$('phong').hidden) dongLa(); else if (!$('man').hidden) $('man').hidden = true; else if (!$('tam').hidden) $('tam').hidden = true; else if (van && $('caiDat').hidden) moMenu(); return; }
    if (!$('phong').hidden) { if (e.key === 'f' || e.key === 'F') document.querySelector('#to .lat')?.click(); return; }
    if ([...document.querySelectorAll('.lop, #hdan')].some((x) => !x.hidden && x.id !== 'xoay')) return;
    const k = e.key.toLowerCase(), so = +e.key;
    if (k === 'a') $('nutDanh')?.click(); else if (k === 'e') $('nutHet')?.click(); else if (k === 'h') goiY(); else if (k === 'l') bangNhatKy(); else if (k === 'z') hoanTac(); else if (so >= 1 && so <= 9) $('tayTa').children[so - 1]?.click();
  });
  addEventListener('resize', () => { veNen(); if (van) ve(); veMui(); if (hoiHT && luotToi()) danhDau(); });

  // để kiểm thử tự động
  window.__san = { vaoQuai, vaoTang, vaoCo, chonThuong, THAP, get thap() { return thap; }, set thap(v) { luuThap(v); }, hoanTac, capNhatNhac, set giuNhac(v) { giuNhac = v; }, get luiDuoc() { return luiDuoc(); }, get van() { return van; }, get hoi() { return hoiHT; }, traLoi, batDau, tt, may: (() => { let v0 = null, f = null; const nhoTL = new WeakMap(); return (q) => { if (van !== v0) { v0 = van; f = MY.phanXa(van); } if (!nhoTL.has(q)) nhoTL.set(q, f(q)); return nhoTL.get(q); }; })(), vaoMan, moLa, MAN, NHAC, NH, nhac: NTT.BAI_NHAC, get man() { return manHT; }, get tienDo() { return tienDo; }, get xem() { return xem; } };

  veNen(); danhDauSan(); ve(); moSanh();
})();
