// Kiểm tra từng lá và từng luật: dựng thế cờ, làm đúng một hành động, so kết quả.
import { taoVan, LA, tenGoc } from './luat.js';
import { du, BO7 } from './du.js';
import { taoBot } from './may.js';

let dat = 0; const hong = []; const daThu = new Set();
let v, st, q, toi, dich, idS = 100000;
const traLoi = (i) => { const r = v.chay.next(i); q = r.done ? null : r.value; };
function dung(a = 'trung', b = 'anh') {
  v = taoVan({ bo: [a, b], du, hat: 11, chonTay: [false, false] }); st = v.st;
  let r = v.chay.next(); q = r.value;
  while (!q.luot) traLoi(q.nhieu ? [] : 0);
  toi = st.nguoi[q.nguoi]; dich = st.nguoi[1 - q.nguoi];
  // luôn để người đang đi là bộ a
  if (toi.i !== 0) { const j = q.ds.findIndex((o) => o.v[0] === 'bo'); traLoi(j); traLoi(q.ds.findIndex((o) => o.v[0] === 'xong')); toi = st.nguoi[q.nguoi]; dich = st.nguoi[1 - q.nguoi]; }
  for (const p of st.nguoi) { p.tay.length = 0; p.san.length = 0; p.phep.length = 0; p.boBai.length = 0; p.pb.wound = 0; p.pb.exh = 0; p.pb.guard = false; xx(p, 'p'); p.daPhanUng = false; }
  lamMoi();
}
const xx = (p, mat) => { for (const d of p.xx) { d.kho = 'san'; d.mat = mat; } };
const lamMoi = () => { traLoi(-1); };
const the = (k, chu) => ({ id: idS++, k, chu });
const tay = (p, k) => { const c = the(k, p.i); p.tay.push(c); return c; };
function quan(p, k, them = {}) {
  const conj = !LA[k];
  const u = { id: idS++, k, chu: p.i, dk: p.i, card: conj ? null : the(k, p.i), wound: 0, exh: 0, status: 0, gan: [], charm: [], them: 0, qua: false, camChan: false, banSao: null, ...them };
  if (conj && p.conj[k] > 0) p.conj[k]--;
  p.san.push(u); return u;
}
const phep = (p, k, n = 1, them = {}) => { const s = { k, ban: Array.from({ length: n }, () => ({ card: the(k, p.i), exh: 0, status: 0, wound: 0, ...them })) }; p.phep.push(s); return s; };
const co = (p, u) => p.san.includes(u);
// chọn hành động ở lượt rồi trả lời các câu hỏi theo kịch bản
function lam(loc, kich = []) {
  lamMoi();
  const i = q.ds.findIndex(loc);
  if (i < 0) throw new Error('không có hành động; có: ' + q.ds.map((o) => o.nhan).join(' | '));
  traLoi(i); tiep(kich);
}
function tiep(kich = []) {
  const k = [...kich];
  while (q && !q.luot) {
    let tl;
    if (k.length) {
      const f = k.shift();
      if (q.nhieu) { tl = q.ds.map((o, i) => (f(o, q) ? i : -1)).filter((i) => i >= 0); }
      else { tl = q.ds.findIndex((o) => f(o, q)); if (tl < 0) throw new Error(`không khớp ở câu "${q.chu}": ${q.ds.map((o) => o.nhan).join(' | ')}`); }
    } else {
      const boQua = q.ds.findIndex((o) => o.v === null || o.v === false);
      tl = q.nhieu ? [] : boQua >= 0 ? boQua : 0;
    }
    traLoi(tl);
  }
  if (k.length) throw new Error('còn câu trả lời thừa trong kịch bản');
}
const U = (u) => (o) => o.uid === u.id;
const PB = (p) => (o) => o.pb === p.i;
const CO = (o) => o.v === true;
const DUNG = (k) => (o) => o.k === k;
const BO = (o) => o.v === null || o.v === false;
const LAp = (k) => (o) => o.v[0] === 'la' && o.k === k;
const KH = (k) => (o) => o.v[0] === 'kh' && o.k === k;
const KN = (u) => (o) => o.v[0] === 'kn' && o.uid === u.id;
const TC = (o) => o.v[0] === 'tancong';
const XONG = (o) => o.v[0] === 'bo' || o.v[0] === 'xong';
const ketLuot = (kich) => { lam((o) => o.v[0] === 'bo' || o.v[0] === 'xong', kich); if (q.luot && q.nguoi === toi.i) lam((o) => o.v[0] === 'xong'); };
function het2Luot(kich = []) { // cả hai bỏ qua -> sang vòng mới
  const vong = st.vong; let k = [...kich], n = 0;
  while (q && st.vong === vong && n++ < 30) {
    if (q.luot) { const j = q.ds.findIndex((o) => o.v[0] === 'bo'); traLoi(j >= 0 ? j : q.ds.findIndex((o) => o.v[0] === 'xong')); }
    else if (k.length && k[0].khi(q)) { const f = k.shift(); traLoi(q.nhieu ? q.ds.map((o, i) => (f.chon(o) ? i : -1)).filter((i) => i >= 0) : q.ds.findIndex(f.chon)); }
    else { const b = q.ds.findIndex((o) => o.v === null || o.v === false); traLoi(q.nhieu ? [] : b >= 0 ? b : 0); }
  }
  while (q && !q.luot) traLoi(q.nhieu ? [] : 0);
}
const bang = (a, b, gi) => { if (a !== b) throw new Error(`${gi}: được ${a}, cần ${b}`); };
function thu(ten, lop, f) { try { f(); dat++; for (const k of [].concat(lop || [])) daThu.add(k); } catch (e) { hong.push(`${ten}: ${e.message}`); } }
const sanXX = (p) => p.xx.filter((d) => d.kho === 'san').length;

// ===== luật nền =====
thu('giá xúc xắc: đủ 60 lá trả được bằng xúc xắc của bộ', null, () => {
  const thieu = [];
  for (const b of BO7) { dung(b, b === 'anh' ? 'trung' : 'anh'); for (const t of du[b]) { const k = tenGoc(t); if (!LA[k]) continue; for (const g of [LA[k].g, LA[k].kg ?? '']) if (!v.timXX(toi, g)) thieu.push(`${b}:${k}:${g}`); } }
  bang(thieu.join(','), '', 'không trả được');
});
thu('đánh Tướng không ai chặn: trừ máu, kẻ đánh kiệt sức', null, () => { dung(); const a = quan(toi, 'Iron Worker'); lam(TC, [PB(dich), U(a)]); bang(dich.pb.wound, 2, 'vết thương'); bang(a.exh, 1, 'kiệt'); });
thu('chặn: hai bên gây sát thương, cả hai kiệt sức', null, () => { dung(); const a = quan(toi, 'Hammer Knight'), d = quan(dich, 'Iron Rhino'); d.gan.length = 0; lam(TC, [PB(dich), U(a), U(d)]); bang(co(toi, a), false, 'Hammer chết vì 7 công'); bang(d.wound, 3, 'rhino'); bang(dich.pb.wound, 0, 'tướng'); });
thu('đánh đơn vị: mục tiêu chọn phản đòn', null, () => { dung(); const a = quan(toi, 'Iron Worker'), d = quan(dich, 'Silver Snake', { status: 1 }); lam(TC, [U(d), U(a), BO, CO]); bang(d.wound, 2, 'rắn'); bang(a.wound, 1, 'thợ'); bang(d.exh, 1, 'phản đòn thì kiệt'); });
thu('đánh đơn vị: không phản đòn thì không kiệt', null, () => { dung(); const a = quan(toi, 'Iron Worker'), d = quan(dich, 'Iron Rhino'); lam(TC, [U(d), U(a), BO]); bang(a.wound, 0, 'thợ'); bang(d.exh, 0, 'rhino'); });
thu('Tướng đỡ đòn 1 lần mỗi vòng', null, () => { dung(); const a = quan(toi, 'Iron Worker'), d = quan(dich, 'Gilder'); d.exh = 1; lam(TC, [U(d), U(a), PB(dich)]); bang(dich.pb.wound, 2, 'tướng'); bang(d.wound, 0, 'gilder'); bang(dich.pb.guard, true, 'đã đỡ'); });
thu('đơn vị kiệt sức không được đánh', null, () => { dung(); quan(toi, 'Iron Worker', { exh: 1 }); lamMoi(); bang(q.ds.some(TC), false, 'tấn công'); });
thu('hồi phục, gỡ 1 kiệt sức cuối vòng', null, () => { dung(); const a = quan(toi, 'Hammer Knight', { wound: 3, exh: 2 }); het2Luot(); bang(a.wound, 1, 'hồi 2'); bang(a.exh, 1, 'gỡ 1'); });
thu('rút bù lên 5, hết bài chịu mệt mỏi', null, () => { dung(); toi.rut.length = 0; dich.rut.length = 2; dich.tay.push(...[1, 2, 3, 4, 5].map(() => the('Anchornaut', dich.i))); het2Luot(); bang(toi.pb.wound, 5, 'mệt mỏi 5'); });
thu('thắng khi Tướng đủ vết thương', null, () => { dung(); dich.pb.wound = dich.pb.mau - 1; const a = quan(toi, 'Iron Worker'); lam(TC, [PB(dich), U(a)]); bang(st.xong, true, 'xong'); bang(st.thang, toi.i, 'người thắng'); });
thu('mỗi lượt 1 chính 1 phụ', null, () => { dung(); tay(toi, 'Anchornaut'); tay(toi, 'Anchornaut'); lam(LAp('Anchornaut')); lamMoi(); bang(q.ds.some(LAp('Anchornaut')), false, 'hết hành động chính'); });

// ===== bộ Trung (Coal) =====
thu('Expand Energy', 'Expand Energy', () => { dung(); tay(toi, 'Expand Energy'); lam(LAp('Expand Energy')); bang(toi.tay.length, 2, 'tay'); bang(sanXX(toi), 9, 'trả 1 xx'); });
thu('Strengthen + Focus 2', 'Strengthen', () => { dung(); const a = quan(toi, 'Iron Worker'); phep(toi, 'Strengthen', 3); lam(KH('Strengthen'), [U(a)].slice(0, 0)); bang(v.cong(a), 5, 'công 2+3'); ketLuot(); bang(v.cong(a), 2, 'hết lượt'); });
thu('Cover', 'Cover', () => { dung('anh', 'trung'); const a = quan(toi, 'Silver Snake', { status: 3 }), d = quan(dich, 'Iron Worker'); tay(dich, 'Cover'); lam(TC, [U(d), U(a), PB(dich), DUNG('Cover')]); bang(dich.pb.wound, 0, 'chặn hết'); bang(a.wound, 1, 'phản 1'); });
thu('Chant of Revenge', 'Chant of Revenge', () => { dung(); const s = phep(toi, 'Chant of Revenge'); const a = quan(toi, 'Anchornaut'), d = quan(dich, 'Iron Rhino'); lam(TC, [U(d), U(a), BO, CO]); bang(s.ban[0].status, 1, 'có dấu'); traLoi(-1); lam(KH('Chant of Revenge'), [PB(dich)]); bang(dich.pb.wound, 1, 'tướng'); bang(s.ban[0].status, 0, 'tiêu dấu'); });
thu('Summon Iron Rhino + Focus giảm giá', 'Summon Iron Rhino', () => { dung(); phep(toi, 'Summon Iron Rhino', 3); lam(KH('Summon Iron Rhino')); bang(toi.san.some((u) => u.k === 'Iron Rhino'), true, 'gọi'); bang(sanXX(toi), 6, '6-2=4 xúc xắc'); });
thu('Anchornaut ném', 'Anchornaut', () => { dung(); const d = quan(dich, 'Mist Spirit'); tay(toi, 'Anchornaut'); lam(LAp('Anchornaut'), [U(d)]); bang(co(dich, d), false, 'hạ quân 1 máu'); });
thu('Iron Worker rút thêm', 'Iron Worker', () => { dung(); quan(toi, 'Iron Worker', { exh: 2 }); toi.tay.push(...[1, 2, 3, 4, 5].map(() => the('Anchornaut', toi.i))); het2Luot([{ khi: (c) => /Rút Thêm/.test(c.chu), chon: (o) => o.v === 2 }]); bang(toi.tay.length, 7, 'tay 5+2'); });
thu('Hammer Knight dư chấn', 'Hammer Knight', () => { dung(); const a = quan(toi, 'Hammer Knight'), d = quan(dich, 'Gilder'), e = quan(dich, 'Mist Spirit'); e.exh = 1; lam(TC, [U(d), U(a), BO, BO, BO, U(e)]); bang(co(dich, e), false, 'dư chấn hạ quân thứ hai'); });
thu('Hammer Knight không kiệt khi phản đòn', 'Hammer Knight', () => { dung('anh', 'trung'); const a = quan(toi, 'Gilder'), d = quan(dich, 'Hammer Knight'); lam(TC, [U(d), U(a), BO, CO]); bang(d.exh, 0, 'alert'); });
thu('One Hundred Blades', 'One Hundred Blades', () => { dung(); const a = quan(dich, 'Gilder'), b = quan(dich, 'Mist Spirit'), m = quan(toi, 'Iron Worker'); tay(toi, 'One Hundred Blades'); toi.rut.push(the('Cover', toi.i)); lam(LAp('One Hundred Blades'), [PB(dich)]); bang(dich.pb.wound, 1, 'tướng'); bang(a.wound, 1, 'gilder'); bang(co(dich, b), false, 'linh'); bang(m.wound, 0, 'quân mình'); bang(toi.tay.length, 1, 'rút 1'); });
thu('Close Combat', 'Close Combat', () => { dung(); const a = quan(toi, 'Hammer Knight'), d = quan(dich, 'Iron Rhino'); tay(toi, 'Close Combat'); lam(LAp('Close Combat'), [(o) => o.v === 'exh']); bang(d.wound, 3, 'sát thương = công'); bang(a.exh, 1, 'kiệt'); });
thu('Tướng Coal: Slash', 'Coal Roarkwin', () => { dung(); const d = quan(dich, 'Mist Spirit'); tay(toi, 'Cover'); lam((o) => o.tuong, [PB(dich)]); bang(co(dich, d), false, 'hạ'); bang(toi.tay.length, 0, 'bỏ 1 lá'); bang(toi.pb.exh, 0, 'không kiệt'); });
thu('Slash khi đối thủ không có quân thì vào Tướng', 'Coal Roarkwin', () => { dung(); tay(toi, 'Cover'); lam((o) => o.tuong, [PB(dich)]); bang(dich.pb.wound, 1, 'tướng'); });
thu('Iron Rhino: khổng lồ và sát thế', 'Iron Rhino', () => { dung(); const a = quan(toi, 'Iron Rhino'), d = quan(dich, 'Mist Spirit'); lam(TC, [PB(dich), U(a)]); bang(d.wound, 0, 'quân 1 máu không chặn được'); bang(dich.pb.wound, 7, 'thẳng vào tướng'); dung(); const a2 = quan(toi, 'Iron Rhino'), d2 = quan(dich, 'Gilder'); lam(TC, [U(d2), U(a2)]); bang(dich.pb.wound, 2, 'overkill 2'); });

// ===== bộ Anh (Maeoni) =====
thu('Call Upon the Realms', 'Call Upon the Realms', () => { dung('anh', 'trung'); xx(toi, 'b'); tay(toi, 'Call Upon the Realms'); const p = (o) => o.mat === 'p'; lam(LAp('Call Upon the Realms'), [p, p, p]); bang(toi.xx.filter((d) => d.mat === 'p').length, 3, 'đổi 3'); });
thu('Summon Silver Snake + Focus 2', 'Summon Silver Snake', () => { dung('anh', 'trung'); phep(toi, 'Summon Silver Snake', 3); lam(KH('Summon Silver Snake')); const u = toi.san.find((x) => x.k === 'Silver Snake'); bang(u.status, 2, '2 dấu'); bang(v.cong(u), 2, 'công = dấu'); });
thu('Silver Snake nuốt chửng', 'Silver Snake', () => { dung('anh', 'trung'); const a = quan(toi, 'Silver Snake', { status: 1 }), d = quan(dich, 'Anchornaut'); lam(TC, [U(d), U(a), BO]); bang(a.status, 2, '+1'); });
thu('Refresh', 'Refresh', () => { dung('anh', 'trung'); const a = quan(toi, 'Gilder', { exh: 2 }); tay(toi, 'Refresh'); lam(LAp('Refresh')); bang(a.exh, 0, 'tỉnh'); });
thu('Empower + Tụ Lực', 'Empower', () => { dung('anh', 'trung'); const a = quan(toi, 'Gilder', { status: 1 }), d = quan(dich, 'Iron Rhino'); phep(toi, 'Empower', 2); lam(KH('Empower'), [U(a), (o) => o.v === 2, U(d)]); bang(a.status, 0, 'gỡ hết'); bang(d.wound, 2, 'sát thương'); });
thu('Hypnotize', 'Hypnotize', () => { dung('anh', 'trung'); const a = quan(toi, 'Silver Snake', { status: 2 }); quan(dich, 'Iron Rhino'); phep(toi, 'Hypnotize'); lam(KH('Hypnotize'), []); lam(TC, [PB(dich), U(a)]); bang(dich.pb.wound, 2, 'không bị chặn'); });
thu('Open Memories', 'Open Memories', () => { dung('anh', 'trung'); tay(toi, 'Open Memories'); toi.rut.length = 0; toi.rut.push(the('Refresh', toi.i), the('Molten Gold', toi.i)); lam(LAp('Open Memories'), [DUNG('Refresh')]); bang(toi.tay[0].k, 'Refresh', 'lấy đúng lá'); bang(toi.rut.length, 1, 'còn 1'); });
thu('Molten Gold', 'Molten Gold', () => { dung('anh', 'trung'); const d = quan(dich, 'Iron Rhino'); d.gan.push(the('Root Armor', dich.i)); tay(toi, 'Molten Gold'); lam(LAp('Molten Gold')); bang(d.wound, 3, 'đặt dấu, giáp không chặn'); });
thu('Transfer', 'Transfer', () => { dung('anh', 'trung'); const a = quan(toi, 'Gilder', { exh: 1 }), b = quan(toi, 'Silver Snake', { status: 1 }); tay(toi, 'Transfer'); lam(LAp('Transfer'), [(o) => o.uid === a.id && o.f === 'exh']); bang(a.exh, 0, 'rời'); bang(b.exh, 1, 'đến'); });
thu('Golden Veil', 'Golden Veil', () => { dung('trung', 'anh'); const d = quan(dich, 'Gilder'); tay(dich, 'Golden Veil'); quan(toi, 'Iron Worker'); lam((o) => o.v[0] === 'xx' && o.loaiXX === 'N', [U(d), DUNG('Golden Veil')]); bang(d.wound, 0, 'bị hủy'); bang(dich.tay.length, 0, 'đã dùng'); });
thu('Summon Gilder + 1 sát thương', 'Summon Gilder', () => { dung('anh', 'trung'); const d = quan(dich, 'Anchornaut'); phep(toi, 'Summon Gilder'); lam(KH('Summon Gilder'), [U(d)]); bang(co(dich, d), false, 'hạ'); bang(toi.san[0].k, 'Gilder', 'gọi'); });
thu('Gilder: đỡ đòn và di sản', 'Gilder', () => { dung('trung', 'anh'); const a = quan(toi, 'Hammer Knight'), t = quan(dich, 'Silver Snake'), g = quan(dich, 'Gilder'); lam(TC, [U(t), U(a), U(g), BO].slice(0, 3).concat([U(t)])); bang(co(dich, g), false, 'gilder đỡ rồi chết'); bang(t.wound, 0, 'mục tiêu an toàn'); bang(t.status, 1, 'di sản'); });
thu('Tướng Maeoni: Command Strike', 'Maeoni Viper', () => { dung('anh', 'trung'); const a = quan(toi, 'Silver Snake', { status: 3 }), d = quan(dich, 'Iron Rhino'); lam((o) => o.tuong, [U(d)]); bang(d.wound, 3, 'bằng công'); bang(toi.pb.exh, 1, 'kiệt'); bang(a.exh, 0, 'quân không kiệt'); });

// ===== bộ Nhật (Aradel) =====
thu('Shifting Mist', 'Shifting Mist', () => { dung('nhat', 'anh'); xx(toi, 'b'); phep(toi, 'Shifting Mist'); const p = (o) => o.mat === 'p'; lam(KH('Shifting Mist'), [p, p]); bang(toi.xx.filter((d) => d.mat === 'p').length, 2, 'đổi 2'); });
thu('Summon Mist Spirit + gọi thêm', 'Summon Mist Spirit', () => { dung('nhat', 'anh'); phep(toi, 'Summon Mist Spirit'); lam(KH('Summon Mist Spirit'), [CO]); bang(toi.san.filter((u) => u.k === 'Mist Spirit').length, 2, '2 linh'); });
thu('Summon Blue Jaguar', 'Summon Blue Jaguar', () => { dung('nhat', 'anh'); phep(toi, 'Summon Blue Jaguar'); lam(KH('Summon Blue Jaguar')); bang(toi.san[0].k, 'Blue Jaguar', 'gọi'); });
thu('Blue Jaguar ánh nhìn', 'Blue Jaguar', () => { dung('nhat', 'anh'); const a = quan(toi, 'Blue Jaguar'), d = quan(dich, 'Gilder'); lam(TC, [PB(dich), U(a), U(d)]); bang(dich.pb.wound, 1, 'không chặn được'); bang(d.wound, 0, 'gilder'); });
thu('Reflections in the Water', 'Reflections in the Water', () => { dung('nhat', 'trung'); const a = quan(dich, 'Iron Rhino'); tay(toi, 'Reflections in the Water'); lam(LAp('Reflections in the Water')); bang(v.co(a, 'gigantic'), false, 'mất kĩ năng'); het2Luot(); bang(a.gan.length, 0, 'fleeting'); });
thu('Mist Typhoon', 'Mist Typhoon', () => { dung('nhat', 'anh'); const a = quan(dich, 'Gilder'), m = quan(toi, 'Mist Spirit'); tay(toi, 'Mist Typhoon'); toi.rut.push(the('Root Armor', toi.i)); lam(LAp('Mist Typhoon'), [CO]); bang(a.wound, 1, 'địch'); bang(m.wound, 0, 'mình'); bang(toi.tay.length, 1, 'rút'); });
thu('Out of the Mist', 'Out of the Mist', () => { dung('nhat', 'trung'); quan(toi, 'Mist Spirit'); quan(toi, 'Mist Spirit'); quan(toi, 'Mist Spirit'); const d = quan(dich, 'Iron Rhino'); tay(toi, 'Out of the Mist'); lam(LAp('Out of the Mist'), [U(d)]); bang(d.wound, 3, 'X = 3 quân'); });
thu('Root Armor', 'Root Armor', () => { dung('nhat', 'anh'); const a = quan(toi, 'Butterfly Monk'); tay(toi, 'Root Armor'); lam(LAp('Root Armor')); bang(v.mau(a), 2, '+1 máu'); quan(dich, 'Gilder'); ketLuot(); lam((o) => o.v[0] === 'xx' && o.loaiXX === 'N', [U(a)]); bang(a.wound, 0, 'giáp chặn 1'); });
thu('Steady Gaze', 'Steady Gaze', () => { dung('nhat', 'trung'); const d = quan(dich, 'Iron Rhino'); tay(toi, 'Steady Gaze'); lam(LAp('Steady Gaze')); bang(d.exh, 2, '2 kiệt'); });
thu('Massive Growth chỉ gắn công ≤2', 'Massive Growth', () => { dung('nhat', 'trung'); const a = quan(toi, 'Mist Spirit'); quan(dich, 'Iron Rhino'); tay(toi, 'Massive Growth'); lam(LAp('Massive Growth')); bang(v.cong(a), 5, 'công'); bang(v.mau(a), 5, 'máu'); het2Luot(); bang(v.cong(a), 1, 'hết vòng'); });
thu('Summon Butterfly Monk', 'Summon Butterfly Monk', () => { dung('nhat', 'anh'); phep(toi, 'Summon Butterfly Monk'); lam(KH('Summon Butterfly Monk')); bang(toi.san[0].k, 'Butterfly Monk', 'gọi'); });
thu('Butterfly Monk chữa lành khi bị hạ', 'Butterfly Monk', () => { dung('nhat', 'anh'); toi.pb.wound = 2; const m = quan(toi, 'Butterfly Monk'); quan(dich, 'Gilder'); lam((o) => o.v[0] === 'xx' && o.loaiXX === 'N', [U(m), PB(toi)]); bang(toi.pb.wound, 1, 'gỡ 1'); });
thu('Mist Spirit', 'Mist Spirit', () => { dung('nhat', 'anh'); const a = quan(toi, 'Mist Spirit'); bang(v.cong(a), 1, 'công'); bang(v.mau(a), 1, 'máu'); });
thu('Tướng Aradel: Water Blast', 'Aradel Summergaard', () => { dung('nhat', 'trung'); const d = quan(dich, 'Iron Rhino'); lam((o) => o.tuong); bang(d.wound, 2, '2'); bang(toi.pb.exh, 1, 'kiệt'); });

// ===== bộ Hàn (Jessa) =====
thu('Fear', 'Fear', () => { dung('han', 'trung'); toi.pb.wound = 5; const a = quan(toi, 'Blood Archer'), d = quan(dich, 'Iron Rhino'); tay(toi, 'Fear'); lam(LAp('Fear'), [BO].slice(0, 0)); bang(co(toi, a), false, 'hạ'); bang(toi.pb.wound, 3, 'hồi theo recover 2'); bang(co(dich, d), false, 'loại địch'); });
thu('Blood Transfer', 'Blood Transfer', () => { dung('han', 'trung'); toi.pb.wound = 3; const a = quan(toi, 'Blood Archer'); phep(toi, 'Blood Transfer'); lam(KH('Blood Transfer'), [PB(toi)]); bang(a.wound, 2, 'tự chịu'); bang(toi.pb.wound, 2, 'gỡ 1'); });
thu('Summon Blood Puppet đặt sang địch', 'Summon Blood Puppet', () => { dung('han', 'trung'); phep(toi, 'Summon Blood Puppet'); lam(KH('Summon Blood Puppet'), [PB(dich)]); bang(dich.san[0]?.k, 'Blood Puppet', 'ở sân địch'); });
thu('Blood Puppet: lời nguyền cuối vòng', 'Blood Puppet', () => { dung('han', 'trung'); quan(dich, 'Blood Puppet', { chu: toi.i }); het2Luot(); bang(dich.pb.wound, 1, 'địch bị nguyền'); });
thu('Blood Puppet: tự tổn', 'Blood Puppet', () => { dung('trung', 'han'); const b = quan(toi, 'Blood Puppet', { chu: dich.i }); lam(KN(b)); bang(b.wound, 1, 'tự chịu 1'); });
thu('Cut the Strings', 'Cut the Strings', () => { dung('han', 'trung'); const a = quan(toi, 'Blood Archer'), d = quan(dich, 'Gilder'); d.gan.push(the('Massive Growth', toi.i)); d.gan.length = 0; d.gan.push(the('Root Armor', dich.i)); phep(toi, 'Cut the Strings'); lam(KH('Cut the Strings'), [(o) => o.uid === d.id]); bang(a.wound, 2, 'tự chịu'); bang(d.gan.length, 0, 'bỏ lá gắn'); });
thu('Undying Heart', 'Undying Heart', () => { dung('han', 'anh'); const a = quan(toi, 'Blood Shaman'); tay(toi, 'Undying Heart'); lam(LAp('Undying Heart')); bang(v.mau(a), 3, '+1 máu'); bang(v.hoi(a), 2, '+1 hồi'); dung('han', 'anh'); const b = quan(toi, 'Blood Shaman', { wound: 2 }); b.gan.push(the('Undying Heart', toi.i)); const e = quan(dich, 'Silver Snake', { status: 3 }); lam(TC, [U(e), U(b), BO, CO, CO]); bang(toi.tay.some((c) => c.k === 'Blood Shaman'), true, 'về tay'); });
thu('Redirect', 'Redirect', () => { dung('trung', 'han'); const s = quan(dich, 'Blood Archer'); s.gan.push(the('Root Armor', dich.i)); tay(dich, 'Redirect'); const a = quan(toi, 'Iron Worker'); lam(TC, [PB(dich), U(a), BO, DUNG('Redirect')]); bang(dich.pb.wound, 0, 'tướng an toàn'); bang(s.wound, 2, 'đơn vị chịu đủ, giáp không chặn'); });
thu('Final Cry', 'Final Cry', () => { dung('trung', 'han'); const m = quan(dich, 'Living Doll'); m.wound = 2; tay(dich, 'Final Cry'); quan(toi, 'Iron Worker'); lam((o) => o.v[0] === 'xx' && o.loaiXX === 'N', [U(m), BO, DUNG('Final Cry')]); bang(toi.pb.wound, 2, '2 sát thương'); });
thu('Blood Archer: Blood Shot, tự chết vẫn bắn', 'Blood Archer', () => { dung('han', 'trung'); const a = quan(toi, 'Blood Archer', { wound: 2 }), d = quan(dich, 'Iron Rhino'); lam(KN(a), [BO]); bang(co(toi, a), false, 'chết'); bang(d.wound, 1, 'vẫn bắn'); });
thu('Living Doll: Pain Link', 'Living Doll', () => { dung('han', 'trung'); const a = quan(toi, 'Living Doll', { wound: 1 }); lam(KN(a), [PB(dich)]); bang(a.wound, 0, 'gỡ'); bang(dich.pb.wound, 1, 'sang tướng'); });
thu('Blood Shaman: Huyết Tế', 'Blood Shaman', () => { dung('han', 'trung'); toi.pb.wound = 2; const a = quan(toi, 'Blood Shaman'); xx(toi, 'c'); toi.xx[0].mat = 'p'; toi.xx[5].mat = 'c'; phep(toi, 'Cut the Strings'); lam(KH('Cut the Strings'), [CO, (o) => o.die !== undefined]); bang(toi.pb.wound, 1, 'gỡ 1'); });
thu('Tướng Jessa: khi có quân bị hạ', 'Jessa Na Ni', () => { dung('han', 'trung'); const d = quan(dich, 'Anchornaut'); quan(toi, 'Blood Archer'); lam((o) => o.v[0] === 'kn', [U(d), PB(dich)]); bang(dich.pb.wound, 1, 'khóc'); });

// ===== bộ Pháp (Saria) =====
thu('Purge + Focus', 'Purge', () => { dung('phap', 'anh'); phep(toi, 'Purge', 2); const n = dich.rut.length; lam(KH('Purge'), [PB(dich), CO]); bang(dich.rut.length, n - 2, 'bỏ 2'); });
thu('Abundance + Focus 2', 'Abundance', () => { dung('phap', 'anh'); phep(toi, 'Abundance', 3); dich.rut.length = 1; toi.rut.length = 0; lam(KH('Abundance'), [(o) => o.v === 2, (o) => o.v === 2]); bang(toi.pb.wound, 0, '2 thiếu, giảm 2'); bang(dich.pb.wound, 1, 'thiếu 1'); bang(dich.tay.length, 1, 'rút được 1'); });
thu('Summon Three-Eyed Owl', 'Summon Three-Eyed Owl', () => { dung('phap', 'anh'); phep(toi, 'Summon Three-Eyed Owl'); tay(dich, 'Refresh'); lam(KH('Summon Three-Eyed Owl')); bang(toi.san[0].k, 'Three-Eyed Owl', 'gọi'); });
thu('Three-Eyed Owl: rút trí nhớ', 'Three-Eyed Owl', () => { dung('phap', 'anh'); quan(toi, 'Three-Eyed Owl'); dich.tay.push(...[1, 2, 3, 4, 5].map(() => the('Refresh', dich.i))); toi.tay.push(...[1, 2, 3, 4, 5].map(() => the('Purge', toi.i))); het2Luot(); bang(dich.tay.length, 4, 'bỏ 1'); });
thu('Summon Seaside Raven + săn mồi', 'Summon Seaside Raven', () => { dung('phap', 'anh'); const d = quan(dich, 'Gilder'); phep(toi, 'Summon Seaside Raven'); lam(KH('Summon Seaside Raven'), [U(d)]); bang(co(dich, d), false, 'hạ quân máu ≤2'); });
thu('Seaside Raven: đánh trước', 'Seaside Raven', () => { dung('phap', 'anh'); const a = quan(toi, 'Seaside Raven'), d = quan(dich, 'Gilder'); d.gan.push(the('Massive Growth', dich.i)); d.gan[0].k = 'Root Armor'; const e = quan(dich, 'Silver Snake', { status: 4, wound: 1 }); lam(TC, [U(e), U(a), BO, CO]); bang(co(dich, e), false, 'rắn chết'); bang(a.wound, 0, 'không bị phản'); });
thu('Hidden Power', 'Hidden Power', () => { dung('phap', 'anh'); xx(toi, 'c'); tay(toi, 'Hidden Power'); toi.rut.push(the('Seal', toi.i)); const p = (o) => o.mat === 'p'; lam(LAp('Hidden Power'), [p, p, p, p, p]); bang(toi.xx.filter((d) => d.mat === 'p').length, 5, 'đổi 5'); bang(toi.tay.length, 1, 'rút 1'); });
thu('Seal', 'Seal', () => { dung('phap', 'anh'); const s = phep(dich, 'Empower', 2); tay(toi, 'Seal'); lam(LAp('Seal')); bang(s.ban.every((b) => b.exh === 1), true, 'mọi bản'); });
thu('Seal không tác động Spell Guard', 'Seal', () => { dung('phap', 'anh'); phep(dich, 'Summon Silver Snake'); tay(toi, 'Seal'); lamMoi(); const s = phep(dich, 'Empower'); lam(LAp('Seal')); bang(dich.phep[0].ban[0].exh, 0, 'được bảo vệ'); bang(s.ban[0].exh, 1, 'phép thường'); });
thu('Strange Copy', 'Strange Copy', () => { dung('trung', 'phap'); const r = quan(toi, 'Iron Rhino'), w = quan(dich, 'Rose Fire Dancer'); tay(dich, 'Strange Copy'); lam(TC, [PB(dich), U(r), DUNG('Strange Copy')]); bang(v.tenDV(w), v.tenDV(r), 'chép tên'); });
thu('Sympathy Pain', 'Sympathy Pain', () => { dung('trung', 'phap'); tay(dich, 'Sympathy Pain'); const a = quan(toi, 'Iron Worker'); lam(TC, [PB(dich), U(a), DUNG('Sympathy Pain'), PB(toi)]); bang(toi.pb.wound, 2, 'trả 2'); });
thu('Rose Fire Dancer', 'Rose Fire Dancer', () => { dung('phap', 'trung'); const a = quan(toi, 'Rose Fire Dancer'), d = quan(dich, 'Iron Rhino'); lam(KN(a), [U(d)]); bang(d.exh, 1, 'địch kiệt'); bang(a.exh, 1, 'mình kiệt'); });
thu('Enchanted Violinist', 'Enchanted Violinist', () => { dung('phap', 'trung'); const a = quan(toi, 'Enchanted Violinist'), d = quan(dich, 'Anchornaut'); const n = dich.rut.length; lam(KN(a)); bang(co(dich, d), false, 'hạ'); bang(dich.rut.length, n - 1, 'bỏ 1 lá'); });
thu('Tướng Saria', 'Saria Guideman', () => { dung('phap', 'anh'); const n = dich.rut.length; toi.rut.push(the('Seal', toi.i)); lam((o) => o.tuong, [CO, CO, PB(dich)]); bang(toi.tay.length, 1, 'rút'); bang(dich.rut.length, n - 1, 'địch bỏ'); });

// ===== bộ Nghề (Noah) =====
thu('Small Sacrifice', 'Small Sacrifice', () => { dung('nghe', 'anh'); const a = quan(toi, 'False Demon'), d = quan(dich, 'Gilder'); phep(toi, 'Small Sacrifice'); lam(KH('Small Sacrifice'), [U(d)]); bang(a.wound, 1, 'mình'); bang(d.wound, 1, 'địch'); });
thu('Small Sacrifice Focus: đặt kiệt sức', 'Small Sacrifice', () => { dung('nghe', 'anh'); const a = quan(toi, 'False Demon'), d = quan(dich, 'Gilder'); phep(toi, 'Small Sacrifice', 2); lam(KH('Small Sacrifice'), [CO]); bang(a.exh, 1, 'mình'); bang(d.exh, 1, 'địch'); });
thu('Summon Masked Wolf + thêm hành động phụ', 'Summon Masked Wolf', () => { dung('nghe', 'anh'); phep(toi, 'Summon Masked Wolf', 2); lam(KH('Summon Masked Wolf'), [CO]); lamMoi(); bang(q.hd.p, 1, 'còn hành động phụ'); bang(toi.san[0].k, 'Masked Wolf', 'gọi'); });
thu('Summon False Demon + ác mộng', 'Summon False Demon', () => { dung('nghe', 'anh'); const d = quan(dich, 'Gilder', { exh: 1 }); phep(toi, 'Summon False Demon'); lam(KH('Summon False Demon'), [U(d)]); bang(d.wound, 1, 'đánh quân kiệt'); });
thu('False Demon', 'False Demon', () => { dung('nghe', 'anh'); const a = quan(toi, 'False Demon'); bang(v.co(a, 'nightmare'), true, 'có'); });
thu('Sleight of Hand', 'Sleight of Hand', () => { dung('nghe', 'anh'); tay(toi, 'Sleight of Hand'); lam(LAp('Sleight of Hand')); bang(toi.tay.length, 3, 'rút 3'); });
thu('Bound Soul', 'Bound Soul', () => { dung('nghe', 'anh'); toi.boBai.push(the('Stormwind Sniper', toi.i), the('Seal', toi.i)); tay(toi, 'Bound Soul'); lam(LAp('Bound Soul')); bang(toi.tay[0].k, 'Stormwind Sniper', 'về tay'); });
thu('Resummon', 'Resummon', () => { dung('nghe', 'anh'); const a = quan(toi, 'False Demon', { wound: 1 }), d = quan(dich, 'Gilder', { exh: 1 }); phep(toi, 'Resummon'); lam(KH('Resummon'), [U(d)]); const m = toi.san[0]; bang(m.k, 'False Demon', 'quay lại'); bang(m.wound, 0, 'mới'); bang(d.wound, 1, 'ác mộng lại'); });
thu('Summon Sleeping Widows', 'Summon Sleeping Widows', () => { dung('trung', 'nghe'); const m = quan(dich, 'Masked Wolf'); tay(dich, 'Summon Sleeping Widows'); quan(toi, 'Iron Worker'); lam((o) => o.v[0] === 'xx' && o.loaiXX === 'N', [U(m), DUNG('Summon Sleeping Widows')]); bang(dich.san.filter((u) => u.k === 'Sleeping Widow').length, 2, '2 nhện'); });
thu('Sleeping Widow', 'Sleeping Widow', () => { dung('nghe', 'anh'); const a = quan(toi, 'Sleeping Widow'); bang(v.cong(a), 2, 'công'); bang(v.mau(a), 1, 'máu'); });
thu('Shadow Strike', 'Shadow Strike', () => { dung('trung', 'nghe'); const a = quan(toi, 'Iron Worker'), r = quan(toi, 'Iron Rhino'); tay(dich, 'Shadow Strike'); lam(TC, [PB(dich), U(a), DUNG('Shadow Strike')]); bang(r.wound, 3, 'quân không đánh'); });
thu('Fade Away: đồng minh bị loại khỏi ván', 'Fade Away', () => { dung('nghe', 'trung'); const d = quan(dich, 'Hammer Knight'); tay(toi, 'Fade Away'); lam(LAp('Fade Away')); het2Luot(); bang(co(dich, d), false, 'bị hạ'); bang(dich.loai.length, 1, 'loại'); });
thu('Stormwind Sniper: phục kích và ẩn mình', 'Stormwind Sniper', () => { dung('nghe', 'trung'); tay(toi, 'Stormwind Sniper'); lam(LAp('Stormwind Sniper'), [PB(dich)]); bang(dich.pb.wound, 1, 'ambush'); ketLuot(); lamMoi(); bang(q.ds.some((o) => o.v[0] === 'xx' && o.loaiXX === 'N'), false, 'không chỉ định được'); });
thu('Masked Wolf', 'Masked Wolf', () => { dung('nghe', 'anh'); const a = quan(toi, 'Masked Wolf'); bang(v.cong(a), 2, 'công'); });
thu('Tướng Noah', 'Noah Redmoon', () => { dung('nghe', 'anh'); const s = phep(dich, 'Empower'); lam((o) => o.tuong); bang(s.ban[0].exh, 1, 'kiệt'); bang(toi.pb.exh, 1, 'noah kiệt'); });

// ===== sức mạnh xúc xắc, thiền =====
thu('Sức mạnh Charm', null, () => { dung('anh', 'trung'); const d = quan(dich, 'Iron Rhino'); lam((o) => o.v[0] === 'xx' && o.loaiXX === 'H'); bang(v.cong(d), 6, '-1 công'); het2Luot(); bang(v.cong(d), 7, 'hết vòng'); });
thu('Sức mạnh Illusion', null, () => { dung('nhat', 'trung'); lam((o) => o.v[0] === 'xx' && o.loaiXX === 'I', []); bang(dich.xx.filter((d) => d.mat === 'p').length, 8, 'hạ 2'); });
thu('Sức mạnh Ceremonial', null, () => { dung('trung', 'anh'); toi.boBai.push(the('Anchornaut', toi.i)); lam((o) => o.v[0] === 'xx' && o.loaiXX === 'E'); bang(toi.tay.length, 1, 'về tay'); bang(toi.pb.wound, 1, 'mất 1'); });
thu('Thiền', null, () => { dung(); xx(toi, 'b'); tay(toi, 'Cover'); lam((o) => o.thien, [DUNG('Cover'), (o) => o.mat === 'p', BO]); bang(toi.tay.length, 0, 'bỏ'); bang(toi.xx.filter((d) => d.mat === 'p').length, 1, 'đổi'); });

// ===== các điểm soát lại =====
thu('Đàn Tiên: cũng không đỡ được khi đánh đơn vị', null, () => { dung('anh', 'trung'); const a = quan(toi, 'Silver Snake', { status: 2 }), d = quan(dich, 'Iron Worker'); phep(toi, 'Hypnotize'); lam(KH('Hypnotize')); lam(TC, [U(d), U(a), BO]); bang(dich.pb.guard, false, 'không được đỡ'); bang(d.wound, 2, 'trúng mục tiêu'); });
thu('Mist Typhoon: được phép không rút', null, () => { dung('nhat', 'anh'); quan(dich, 'Gilder'); tay(toi, 'Mist Typhoon'); lam(LAp('Mist Typhoon'), [BO]); bang(toi.tay.length, 0, 'không rút'); });
thu('Kéo Vàng không gỡ được Massive Growth của địch', null, () => { dung('han', 'nhat'); quan(toi, 'Blood Archer'); const d = quan(dich, 'Mist Spirit'); d.gan.push(the('Massive Growth', dich.i)); phep(toi, 'Cut the Strings'); lam(KH('Cut the Strings')); bang(d.gan.length, 1, 'còn nguyên'); });
thu('Nối Đau kích được Đồng Cảm', null, () => { dung('han', 'phap'); const a = quan(toi, 'Living Doll', { wound: 1 }); tay(dich, 'Sympathy Pain'); lam(KN(a), [PB(dich), DUNG('Sympathy Pain'), PB(toi)]); bang(toi.pb.wound, 2, 'trả 2'); });

// ===== xung đột giữa các kĩ năng =====
const VEIL = DUNG('Golden Veil');
thu('Cùng hạ nhau: cả hai cùng chết, không dư chấn', null, () => { dung('trung', 'trung'); const a = quan(toi, 'Hammer Knight', { wound: 1 }), d = quan(dich, 'Hammer Knight', { wound: 1 }), e = quan(dich, 'Anchornaut'); lam(TC, [U(d), U(a), BO, CO]); bang(co(toi, a), false, 'người đánh'); bang(co(dich, d), false, 'mục tiêu'); bang(e.wound, 0, 'không dư chấn vì đã chết'); });
thu('Sát thương toàn sân đặt cùng lúc, quân gọi ra giữa chừng không dính', null, () => { dung('nhat', 'nghe'); quan(dich, 'Masked Wolf'); quan(dich, 'False Demon'); tay(dich, 'Summon Sleeping Widows'); tay(toi, 'Mist Typhoon'); lam(LAp('Mist Typhoon'), [DUNG('Summon Sleeping Widows'), BO]); bang(dich.san.filter((u) => u.k === 'Sleeping Widow' && !u.wound).length, 2, '2 nhện lành'); bang(dich.san.find((u) => u.k === 'False Demon').wound, 1, 'quỷ dính 1'); });
thu('Người đang đi chọn thứ tự khi có kĩ năng lúc bị hạ', null, () => { dung('nhat', 'nhat'); const m = quan(dich, 'Butterfly Monk'), s = quan(dich, 'Mist Spirit'); tay(toi, 'Mist Typhoon'); lam(LAp('Mist Typhoon'), [U(s), BO]); bang(dich.san.length, 0, 'hạ linh trước thì sư không cứu kịp'); void m; });
thu('Áo Choàng hủy nửa sau của Mặt Nạ, quân đã hi sinh vẫn mất', null, () => { dung('han', 'anh'); toi.pb.wound = 5; const a = quan(toi, 'Blood Archer'), d = quan(dich, 'Silver Snake', { status: 1 }); tay(dich, 'Golden Veil'); tay(toi, 'Fear'); lam(LAp('Fear'), [BO, VEIL]); bang(co(toi, a), false, 'đã hi sinh'); bang(co(dich, d), true, 'rắn còn'); bang(toi.pb.wound, 3, 'vẫn hồi'); });
thu('Áo Choàng hủy lá gắn: lá vào chồng bỏ, không lạc', null, () => { dung('nghe', 'anh'); const d = quan(dich, 'Gilder'); tay(dich, 'Golden Veil'); tay(toi, 'Fade Away'); lam(LAp('Fade Away'), [VEIL]); bang(d.gan.length, 0, 'không gắn'); bang(toi.boBai.length, 1, 'chồng bỏ'); });
thu('Áo Choàng không cản đòn đánh thường', null, () => { dung('trung', 'anh'); const a = quan(toi, 'Iron Worker'), d = quan(dich, 'Gilder'); tay(dich, 'Golden Veil'); lam(TC, [U(d), U(a), BO, BO]); bang(co(dich, d), false, 'vẫn chết'); });
thu('Thuyền Ma + Ngọc Cáo: bị loại khỏi ván, không về tay', null, () => { dung('nghe', 'han'); const d = quan(dich, 'Blood Archer'); d.gan.push(the('Undying Heart', dich.i), the('Fade Away', toi.i)); het2Luot(); bang(co(dich, d), false, 'rời sân'); bang(dich.loai.length, 1, 'loại'); bang(dich.tay.some((c) => c.id === d.card.id), false, 'không về tay'); });
thu('Gương Thần tắt cả kĩ năng lúc bị hạ', null, () => { dung('trung', 'nhat'); dich.pb.wound = 3; const d = quan(dich, 'Butterfly Monk'); d.gan.push(the('Reflections in the Water', toi.i)); const a = quan(toi, 'Iron Worker'); lam(TC, [U(d), U(a), BO, BO]); bang(dich.pb.wound, 3, 'không chữa'); });
thu('Quân đặt sang sân địch: chết thì về đúng chồng gọi của chủ', null, () => { dung('trung', 'han'); const n = dich.conj['Blood Puppet']; const b = quan(toi, 'Blood Puppet', { chu: dich.i, wound: 1 }); dich.conj['Blood Puppet']--; lam(KN(b)); bang(co(toi, b), false, 'hạ'); bang(dich.conj['Blood Puppet'], n, 'về chồng chủ'); bang(toi.conj['Blood Puppet'], undefined, 'không lạc'); });
thu('Đổi Ca không gọi lại được quân của đối thủ', null, () => { dung('nghe', 'han'); quan(toi, 'Blood Puppet', { chu: dich.i }); phep(toi, 'Resummon'); lamMoi(); bang(q.ds.some(KH('Resummon')), false, 'không cho'); });
thu('Mèo Đi Hia: hết lượt trở lại, thương tích quá máu thì chết', null, () => { dung('trung', 'phap'); const r = quan(toi, 'Iron Rhino'), w = quan(dich, 'Rose Fire Dancer'); tay(dich, 'Strange Copy'); const a = quan(toi, 'Iron Worker'); lam(TC, [PB(dich), (o) => o.uid === a.id, DUNG('Strange Copy'), (o) => o.uid === r.id, U(w)]); bang(co(dich, w), true, 'còn sống nhờ 4 máu'); bang(w.wound, 2, 'dính 2'); ketLuot(); bang(co(dich, w), false, 'về 1 máu thì chết'); bang(dich.boBai.some((c) => c.k === 'Rose Fire Dancer'), true, 'đúng lá gốc vào chồng bỏ'); });
thu('Tanuki hết phép: quân quá thương tích thì chết', null, () => { dung('nhat', 'trung'); const a = quan(toi, 'Mist Spirit', { wound: 3 }); a.gan.push(the('Massive Growth', toi.i)); het2Luot(); bang(co(toi, a), false, 'chết khi mất +4 máu'); });
thu('Hồng Gai đáp trả nhau: mỗi người 1 phản ứng một lượt, không lặp vô tận', null, () => { dung('phap', 'phap'); const a = quan(toi, 'Rose Fire Dancer'); for (const p of [toi, dich]) { tay(p, 'Sympathy Pain'); tay(p, 'Sympathy Pain'); } lam(TC, [PB(dich), U(a), DUNG('Sympathy Pain'), PB(toi), DUNG('Sympathy Pain')]); bang(dich.pb.wound, 5, '3 + 2'); bang(toi.pb.wound, 2, '2'); });
thu('Hai bản Báo Thù chỉ nhận mỗi bản 1 dấu', null, () => { dung('trung', 'anh'); const s = phep(toi, 'Chant of Revenge', 2), a = quan(toi, 'Anchornaut'), d = quan(dich, 'Silver Snake', { status: 2 }); lam(TC, [U(d), U(a), BO, CO]); bang(s.ban.map((b) => b.status).join(), '1,1', 'mỗi bản 1'); });
thu('Quân bị hạ thì xúc xắc Mê Hoặc trên nó về kho đã dùng', null, () => { dung('anh', 'trung'); const d = quan(dich, 'Anchornaut'), x = toi.xx.find((y) => y.loai === 'H'); x.kho = 'tren'; d.charm.push(x); tay(toi, 'Molten Gold'); lam(LAp('Molten Gold')); bang(x.kho, 'dung', 'kho'); });
thu('Đánh hai con chung một kẻ chặn đã chết: con sau đánh thẳng', null, () => { dung('trung', 'nhat'); const a = quan(toi, 'Hammer Knight'), b = quan(toi, 'Iron Worker'), c1 = quan(dich, 'Butterfly Monk'), c2 = quan(dich, 'Mist Spirit'); lam(TC, [PB(dich), (o) => [a.id, b.id].includes(o.uid), U(c1), U(c2), U(a), BO, U(c2)]); bang(dich.san.length, 0, 'dư chấn hạ luôn kẻ chặn thứ hai'); bang(dich.pb.wound, 2, 'thợ rèn đánh thẳng 2'); });
thu('Luật màn: dung nham, suối, sương', null, () => { const w = taoVan({ bo: ['trung', 'anh'], du, hat: 3, chonTay: [false, false], phe: [{}, { mau: 3, hoiTuong: 1, rut: 7, xxManh: 10, san: ['Gilder'], phep: ['Empower'] }], chung: { nuiLua: 2 } }); let r = w.chay.next(); const may = (x) => (x.nhieu ? [] : x.luot ? x.ds.findIndex((o) => o.bo || o.xong) : 0); while (w.st.vong < 2 || !r.value.luot) r = w.chay.next(may(r.value)); const [a, b] = w.st.nguoi; bang(a.pb.wound, 2, 'mình chịu 2'); bang(b.pb.wound, 1, 'địch chịu 2 hồi 1'); bang(b.pb.mau, 23, '+3 máu'); bang(b.tay.length, 7, 'rút 7'); bang(b.xx.every((d) => d.mat === 'p'), true, 'mặt mạnh'); bang(b.san.length + b.phep.length, 2, 'có sẵn'); });
thu('Bot không nhìn trộm: đổi bài ẩn thì nước đi không đổi', null, () => {
  let soSanh = 0;
  for (let h = 1; h <= 6; h++) {
    const mo = () => { const w = taoVan({ bo: ['nhat', 'nghe'], du, hat: 50 + h, chonTay: [false, false] }); let r = w.chay.next(); while (!r.value.luot) r = w.chay.next(r.value.nhieu ? [] : 0); return [w, r.value]; };
    const [w1, q1] = mo(), [w2, q2] = mo();
    for (const nguoi of [w2.st.nguoi[1 - q2.nguoi], w2.anh.nguoi[1 - q2.nguoi]]) { const n = nguoi.tay.length, h2 = [...nguoi.rut, ...nguoi.tay]; nguoi.tay.splice(0, n, ...h2.slice(0, n)); nguoi.rut.splice(0, nguoi.rut.length, ...h2.slice(n)); }
    for (const nguoi of [w2.st.nguoi[q2.nguoi], w2.anh.nguoi[q2.nguoi]]) nguoi.rut.reverse();
    bang(taoBot(w1, { cap: 3, hat: h, thoiGian: false })(q1), taoBot(w2, { cap: 3, hat: h, thoiGian: false })(q2), 'nước đi ' + h); soSanh++;
  }
  bang(soSanh, 6, 'số lần');
});

// ===== soát lần hai =====
thu('Khóa xúc xắc: không bị lấy trả giá, vẫn trả được phản ứng', null, () => {
  dung('trung', 'nghe'); for (const d of toi.xx) d.mat = 'b'; toi.xx[0].mat = 'p'; toi.xx.slice(1).forEach((d) => { d.kho = 'dung'; });
  tay(toi, 'Anchornaut'); lamMoi(); bang(q.ds.some(LAp('Anchornaut')), true, 'trước khi khóa'); traLoi(q.ds.findIndex((o) => o.an && o.die === toi.xx[0].id)); bang(q.ds.some(LAp('Anchornaut')), false, 'khóa rồi thì không trả được'); bang(q.hd.p + q.hd.c, 2, 'không tốn hành động');
  dung('anh', 'nghe'); const w = quan(dich, 'Masked Wolf'), a = quan(toi, 'Silver Snake', { status: 2 }); dich.xx.forEach((d) => { d.khoa = true; }); tay(dich, 'Summon Sleeping Widows'); lam(TC, [U(w), U(a), BO, BO, DUNG('Summon Sleeping Widows')]); bang(dich.san.length, 2, 'phản ứng dùng được xúc xắc khóa');
});
thu('Cảnh báo khi phép gây hại chỉ có quân mình làm mục tiêu', null, () => { dung('nhat', 'anh'); quan(toi, 'Mist Spirit'); lamMoi(); const n = () => q.ds.find((o) => o.v[0] === 'xx' && o.loaiXX === 'N'); bang(!!n().canhBao, true, 'có cảnh báo'); quan(dich, 'Gilder'); lamMoi(); bang(!!n().canhBao, false, 'có địch thì thôi'); });
thu('Thiền bỏ bản phép đang kiệt sức trước', null, () => { dung(); const s = phep(toi, 'Strengthen', 2); s.ban[0].exh = 1; xx(toi, 'b'); lam((o) => o.thien, [(o) => o.phep === 'Strengthen', BO, BO]); bang(s.ban.length, 1, 'còn 1'); bang(s.ban[0].exh, 0, 'giữ bản sẵn sàng'); });
thu('Sừng Dê: cùng chết thì người đang đi thắng', null, () => { dung('phap', 'anh'); phep(toi, 'Abundance'); for (const p of [toi, dich]) { p.rut.length = 0; p.pb.wound = p.pb.mau - 1; } lam(KH('Abundance'), [(o) => o.v === 0, (o) => o.v === 0]); bang(st.thang, toi.i, 'người thắng'); });

// ===== đúng từng chữ như Excel: "được" = được bỏ qua, "một ... chỉ định" = chọn được cả bên mình =====
const N = (o) => o.v[0] === 'xx' && o.loaiXX === 'N';
thu('Bari: chọn được Tướng nào, hoặc không', null, () => {
  for (const [chon, mk, mt] of [[(o) => o.pb === toi.i, 1, 0], [(o) => o.pb === dich.i, 0, 1], [BO, 0, 0]]) { dung('han', 'trung'); const d = quan(dich, 'Anchornaut'); quan(toi, 'Blood Archer'); lam((o) => o.v[0] === 'kn', [U(d), chon]); bang(toi.pb.wound, mk, 'mình'); bang(dich.pb.wound, mt, 'địch'); bang(toi.daJessa, mk + mt > 0, 'chỉ tính khi đã dùng'); }
});
thu('Tiếng Khóc Cuối Cùng: chọn được Tướng mình', null, () => { dung('trung', 'han'); quan(dich, 'Living Doll', { wound: 2 }); tay(dich, 'Final Cry'); lam(N, [BO, DUNG('Final Cry'), PB(dich)]); bang(dich.pb.wound, 2, 'mình'); bang(toi.pb.wound, 0, 'địch'); });
thu('Vua Arthur: chọn được chính quân ra đòn', null, () => { dung('anh', 'trung'); const a = quan(toi, 'Silver Snake', { status: 1 }), d = quan(dich, 'Iron Rhino'); lam((o) => o.tuong, [U(a)]); bang(a.wound, 1, 'chính nó'); bang(d.wound, 0, 'địch'); });
thu('Quạ Biển: chọn được chính nó', null, () => { dung('phap', 'anh'); phep(toi, 'Summon Seaside Raven'); lam(KH('Summon Seaside Raven'), [(o) => o.chuSan === toi.i]); bang(toi.san.length, 0, 'tự hạ'); });
thu('Vũ Nữ: chọn được chính nó', null, () => { dung('phap', 'trung'); const a = quan(toi, 'Rose Fire Dancer'); quan(dich, 'Iron Rhino'); lam(KN(a), [U(a)]); bang(a.exh, 2, 'hai dấu'); });
thu('Xạ Thủ: được bỏ qua', null, () => { dung('nghe', 'trung'); tay(toi, 'Stormwind Sniper'); lam(LAp('Stormwind Sniper'), [BO]); bang(dich.pb.wound + toi.pb.wound, 0, 'không gây'); bang(toi.san.length, 1, 'vẫn vào sân'); });
thu('Sư Thầy: được bỏ qua', null, () => { dung('nhat', 'anh'); toi.pb.wound = 2; quan(toi, 'Butterfly Monk'); lam(N, [BO]); bang(toi.pb.wound, 2, 'không gỡ'); });
thu('Chỉ Đỏ: được bỏ qua', null, () => { dung('han', 'trung'); toi.pb.wound = 3; const a = quan(toi, 'Blood Archer'); phep(toi, 'Blood Transfer'); lam(KH('Blood Transfer'), [BO]); bang(a.wound, 2, 'tự chịu'); bang(toi.pb.wound, 3, 'không gỡ'); });
thu('Huyết Tế: được bỏ qua', null, () => { dung('han', 'trung'); toi.pb.wound = 2; quan(toi, 'Blood Shaman'); phep(toi, 'Cut the Strings'); lam(KH('Cut the Strings'), [BO]); bang(toi.pb.wound, 2, 'không gỡ'); });
thu('Mở Ký Ức: được không tìm, và không xáo', null, () => { dung('anh', 'trung'); tay(toi, 'Open Memories'); toi.rut.length = 0; toi.rut.push(the('Refresh', toi.i), the('Molten Gold', toi.i), the('Empower', toi.i)); const cu = toi.rut.map((c) => c.id).join(); lam(LAp('Open Memories'), [BO]); bang(toi.tay.length, 0, 'không lấy'); bang(toi.rut.map((c) => c.id).join(), cu, 'giữ thứ tự'); });
thu('Đá Thiêng: chuyển dấu bị thương sang phép đặt sẵn', null, () => { dung('anh', 'trung'); const a = quan(toi, 'Gilder', { wound: 1 }), s = phep(toi, 'Hypnotize'); tay(toi, 'Transfer'); lam(LAp('Transfer')); bang(a.wound, 0, 'rời'); bang(s.ban[0].wound, 1, 'đến'); });
thu('Kim Chung bị Áo Choàng Hoàng Kim hủy phần phản lại, vẫn chặn đủ sát thương', null, () => { dung('anh', 'trung'); const a = quan(toi, 'Silver Snake', { status: 3 }), d = quan(dich, 'Iron Worker'); tay(dich, 'Cover'); tay(toi, 'Golden Veil'); lam(TC, [U(d), U(a), PB(dich), DUNG('Cover'), DUNG('Golden Veil')]); bang(dich.pb.wound, 0, 'chặn'); bang(a.wound, 0, 'không bị phản'); });
thu('Bước Ra Màn Sương khi chưa có quân: vẫn được rút 1 lá', null, () => { dung('nhat', 'trung'); quan(dich, 'Iron Worker'); toi.rut.push(the('Root Armor', toi.i)); tay(toi, 'Out of the Mist'); lam(LAp('Out of the Mist'), [CO]); bang(toi.tay.length, 1, 'rút'); bang(dich.san[0].wound, 0, 'X = 0'); });
thu('Nhẫn Vàng khi sân đầy: vẫn gây 1 sát thương', null, () => { dung('anh', 'trung'); while (toi.san.length < toi.oSan) quan(toi, 'Silver Snake'); const d = quan(dich, 'Iron Rhino'); phep(toi, 'Summon Gilder'); lam(KH('Summon Gilder'), [U(d)]); bang(d.wound, 1, 'gây 1'); bang(toi.san.length, toi.oSan, 'không gọi thêm'); });
thu('Mèo Đi Hia: chép được chính nó', null, () => { dung('trung', 'phap'); const r = quan(toi, 'Iron Rhino'), w = quan(dich, 'Rose Fire Dancer'); tay(dich, 'Strange Copy'); lam(TC, [PB(dich), U(r), DUNG('Strange Copy'), U(w)]); bang(v.tenDV(w), 'Vũ Nữ Lửa Hồng', 'vẫn là nó'); });

// ===== bản mở rộng: bộ 7 Lạc Hồng =====
const XX = (l) => (o) => o.v[0] === 'xx' && o.loaiXX === l;
const V = (a = 'viet', b = 'trung') => dung(a, b);
thu('Lạc Long Quân: +1 công tối đa 2 đơn vị, hết lượt thì mất', 'Lac Long Quan', () => { V(); const a = quan(toi, 'Son Tinh'), b = quan(toi, 'Rong Con'), c = quan(toi, 'Chu Cuoi'); lam((o) => o.tuong, [U(a), U(b)]); bang(v.cong(a), 2, 'a'); bang(v.cong(b), 4, 'b'); bang(v.cong(c), 1, 'c'); ketLuot(); bang(v.cong(a), 1, 'hết lượt'); });
thu('Trống Đồng: gọi 1, hai bản trả thêm gọi 2', 'Trong Dong', () => { V(); phep(toi, 'Trong Dong'); lam(KH('Trong Dong')); bang(toi.san.length, 1, '1 bản'); V(); phep(toi, 'Trong Dong', 2); lam(KH('Trong Dong'), [CO]); bang(toi.san.length, 2, '2 bản'); bang(sanXX(toi), 8, 'xúc xắc'); });
thu('Trống Đồng: là hành động phụ', 'Trong Dong', () => { V(); phep(toi, 'Trong Dong'); lam(KH('Trong Dong')); bang(st.hd.c, 1, 'còn chính'); bang(st.hd.p, 0, 'hết phụ'); });
thu('Chim Lạc: theo đàn', 'Chim Lac', () => { V(); const a = quan(toi, 'Chim Lac'); bang(v.cong(a), 1, 'một mình'); const b = quan(toi, 'Chim Lac'); bang(v.cong(a) + v.cong(b), 4, 'hai con'); });
thu('Gióng Phù Đổng: lớn dần, tối đa 3 dấu', 'Thanh Giong', () => { V(); const a = quan(toi, 'Thanh Giong'); for (let n = 1; n <= 4; n++) { het2Luot(); bang(v.cong(a), 1 + Math.min(3, n), 'công ' + n); bang(v.mau(a), 2 + Math.min(3, n), 'máu ' + n); } });
thu('Gióng Phù Đổng: gỡ dấu thì tụt máu và có thể bị hạ', 'Thanh Giong', () => { V('anh', 'viet'); const a = quan(dich, 'Thanh Giong', { status: 1, wound: 2 }), b = quan(dich, 'Son Tinh'); tay(toi, 'Transfer'); lam(LAp('Transfer'), [(o) => o.f === 'status' && o.uid === a.id]); bang(co(dich, a), false, 'bị hạ'); bang(dich.boBai.some((c) => c.k === 'Thanh Giong'), true, 'về chồng bỏ'); });
thu('Bọc Trăm Trứng: gọi trứng, cuối vòng nở Rồng Con', ['Boc Trung', 'Trung Rong', 'Rong Con'], () => { V(); phep(toi, 'Boc Trung'); lam(KH('Boc Trung')); bang(toi.san[0].k, 'Trung Rong', 'trứng'); het2Luot(); bang(toi.san.length, 1, 'số quân'); bang(toi.san[0].k, 'Rong Con', 'đã nở'); bang(toi.san[0].exh, 0, 'chưa kiệt'); bang(v.cong(toi.san[0]), 3, 'công'); bang(toi.conj['Trung Rong'], 3, 'trứng về chồng gọi'); bang(toi.conj['Rong Con'], 2, 'rồng'); });
thu('Bọc Trăm Trứng 2 bản: Rồng Con +1 công', ['Boc Trung', 'Rong Con'], () => { V(); phep(toi, 'Boc Trung', 2); lam(KH('Boc Trung')); bang(toi.san[0].status, 1, 'dấu'); het2Luot(); bang(v.cong(toi.san[0]), 4, 'khí thế'); });
thu('Trứng Rồng: không đánh, không chặn, không phản đòn', 'Trung Rong', () => { V(); quan(toi, 'Trung Rong'); lamMoi(); bang(q.ds.some(TC), false, 'không đánh'); V('trung', 'viet'); const a = quan(toi, 'Iron Worker'), t = quan(dich, 'Trung Rong'); lam(TC, [PB(dich), U(a)]); bang(dich.pb.wound, 2, 'không chặn được'); V('trung', 'viet'); const b = quan(toi, 'Iron Worker'), t2 = quan(dich, 'Trung Rong'); t2.wound = 1; lam(TC, [U(t2), U(b), BO]); bang(co(dich, t2), false, 'vỡ trứng'); bang(b.wound, 0, 'không phản đòn'); });
thu('Sơn Tinh: đỡ đòn, phản đòn không kiệt', 'Son Tinh', () => { V('trung', 'viet'); const a = quan(toi, 'Iron Worker'), s = quan(dich, 'Son Tinh'), c = quan(dich, 'Chu Cuoi'); lam(TC, [U(c), U(a), U(s)]); bang(s.wound, 2, 'đỡ thay'); bang(s.exh, 0, 'cảnh giác'); bang(a.wound, 1, 'bị phản'); });
thu('Chú Cuội: gỡ 2 của đơn vị khác hoặc 1 của Tướng', 'Chu Cuoi', () => { V(); const c = quan(toi, 'Chu Cuoi'), s = quan(toi, 'Son Tinh', { wound: 3 }); toi.pb.wound = 3; lam(KN(c), [U(s)]); bang(s.wound, 1, 'gỡ 2'); bang(c.exh, 1, 'xoay'); V(); const d = quan(toi, 'Chu Cuoi'); toi.pb.wound = 3; lam(KN(d)); bang(toi.pb.wound, 2, 'gỡ 1'); });
thu('Nỏ Thần: 1 sát thương lên mỗi quân đang tấn công', 'No Than', () => { V('trung', 'viet'); const a = quan(toi, 'Iron Worker'), b = quan(toi, 'Anchornaut'), c = quan(toi, 'Hammer Knight'); tay(dich, 'No Than'); lam(TC, [PB(dich), (o) => o.uid === a.id || o.uid === b.id, DUNG('No Than')]); bang(co(toi, b), v.DL.Anchornaut.mau > 1, 'Tinh Vệ'); bang(c.wound, 0, 'quân không đánh'); bang(a.wound || !co(toi, a), a.wound || true, 'thợ'); bang(sanXX(dich), 8, 'trả 2'); });
thu('Thủy Tinh: kiệt sức 2 đơn vị khác nhau', 'Thuy Tinh', () => { V(); const a = quan(dich, 'Iron Worker'), b = quan(dich, 'Anchornaut'); tay(toi, 'Thuy Tinh'); lam(LAp('Thuy Tinh'), [U(a), U(b)]); bang(a.exh + b.exh, 2, 'kiệt'); });
thu('Từ Thức: linh thú về chồng gọi, đồng minh về tay', 'Tu Thuc', () => { V(); const a = quan(dich, 'Iron Rhino'), n = dich.conj['Iron Rhino']; tay(toi, 'Tu Thuc'); lam(LAp('Tu Thuc')); bang(dich.conj['Iron Rhino'], n + 1, 'chồng gọi'); V(); quan(dich, 'Iron Worker'); tay(toi, 'Tu Thuc'); lam(LAp('Tu Thuc')); bang(dich.tay.length, 1, 'về tay'); bang(dich.san.length, 0, 'rời sân'); });
thu('Khánh Đá: gỡ kiệt sức; 2 bản thì +1 công', 'Khanh Da', () => { V(); const a = quan(toi, 'Rong Con', { exh: 1 }); phep(toi, 'Khanh Da', 2); lam(KH('Khanh Da')); bang(a.exh, 0, 'hết kiệt'); bang(v.cong(a), 4, '+1'); });
thu('Bánh Chưng: rút theo số quân, tối đa 3', 'Banh Chung', () => { for (const [n, r] of [[0, 1], [2, 2], [3, 2], [4, 3], [6, 3]]) { V(); for (let i = 0; i < n; i++) quan(toi, 'Chim Lac'); tay(toi, 'Banh Chung'); lam(LAp('Banh Chung')); bang(toi.tay.length, r, `${n} quân`); } });
thu('Sức mạnh Đồng Cảm: gỡ 1 dấu bị thương', null, () => { V(); toi.pb.wound = 2; lam(XX('S')); bang(toi.pb.wound, 1, 'tướng'); V(); lamMoi(); bang(q.ds.some(XX('S')), false, 'không ai bị thương thì không dùng được'); });
thu('Sức mạnh Thời Gian: gỡ 1 kiệt sức của quân hoặc phép', null, () => { V(); const s = phep(toi, 'Boc Trung', 1, { exh: 1 }); lam(XX('T')); bang(s.ban[0].exh, 0, 'phép'); V(); const a = quan(toi, 'Son Tinh', { exh: 2 }); lam(XX('T')); bang(a.exh, 1, 'quân'); });
thu('Sức mạnh Thần Thánh: +2 công đến hết lượt', null, () => { V(); toi.xx[0].loai = 'D'; const a = quan(toi, 'Son Tinh'); lam(XX('D')); bang(v.cong(a), 3, '+2'); ketLuot(); bang(v.cong(a), 1, 'hết lượt'); });
// ===== lá tiếp viện =====
thu('Đại Thánh: hạ được địch thì không kiệt sức', 'Dai Thanh', () => { V('trung', 'viet'); const a = quan(toi, 'Dai Thanh'), c = quan(dich, 'Chim Lac', { exh: 1 }); lam(TC, [U(c), U(a), BO]); bang(a.exh, 0, 'không kiệt'); V('trung', 'viet'); const b = quan(toi, 'Dai Thanh'); lam(TC, [PB(dich), U(b)]); bang(b.exh, 1, 'đánh Tướng vẫn kiệt'); });
thu('Robin Hood: địch nhiều bài hơn thì rút 2', 'Robin Hood', () => { V('anh', 'viet'); tay(toi, 'Robin Hood'); for (let i = 0; i < 3; i++) tay(dich, 'Son Tinh'); lam(LAp('Robin Hood')); bang(toi.tay.length, 2, 'rút 2'); V('anh', 'viet'); tay(toi, 'Robin Hood'); lam(LAp('Robin Hood')); bang(toi.tay.length, 0, 'không rút'); });
thu('Momotaro: đồng lòng', 'Momotaro', () => { V('nhat', 'viet'); const a = quan(toi, 'Momotaro'); quan(toi, 'Mist Spirit'); bang(v.cong(a), 2, 'mới 1 bạn'); quan(toi, 'Mist Spirit'); bang(v.cong(a), 3, 'đủ 2 bạn'); });
thu('Hổ Già: đỡ đòn và chữa lành', 'Ho Gia', () => { V('trung', 'han'); const a = quan(toi, 'Hammer Knight'), h = quan(dich, 'Ho Gia', { wound: 1 }), k = quan(dich, 'Living Doll'); dich.pb.wound = 2; lam(TC, [U(k), U(a), U(h), PB(dich)]); bang(co(dich, h), false, 'hổ ngã'); bang(dich.pb.wound, 1, 'gỡ 1'); });
thu('Gà Trống: vào sân gỡ kiệt sức quân khác', 'Ga Trong', () => { V('phap', 'viet'); const a = quan(toi, 'Rose Fire Dancer', { exh: 1 }); tay(toi, 'Ga Trong'); lam(LAp('Ga Trong'), [U(a)]); bang(a.exh, 0, 'gỡ'); });
thu('Hải Đăng: tay từ 3 lá trở xuống mới rút', 'Hai Dang', () => { V('nghe', 'viet'); phep(toi, 'Hai Dang'); lam(KH('Hai Dang')); bang(toi.tay.length, 1, 'rút'); V('nghe', 'viet'); phep(toi, 'Hai Dang'); for (let i = 0; i < 4; i++) tay(toi, 'Seal'); lamMoi(); bang(q.ds.some(KH('Hai Dang')), false, '4 lá thì không'); });
// ===== luật sàn, mục tiêu, trùm, quái =====
function dungCH(ch) { v = taoVan({ bo: ['trung', 'anh'], du, hat: 11, chonTay: [false, false], ...ch }); st = v.st; q = v.chay.next().value; while (!q.luot) traLoi(q.nhieu ? [] : 0); toi = st.nguoi[q.nguoi]; dich = st.nguoi[1 - q.nguoi]; if (toi.i !== 0) { traLoi(q.ds.findIndex((o) => o.bo)); traLoi(q.ds.findIndex((o) => o.xong)); toi = st.nguoi[0]; dich = st.nguoi[1]; } for (const p of st.nguoi) xx(p, 'p'); lamMoi(); }
const QUA = (n) => { while (!st.xong && st.vong < n) het2Luot(); };
thu('Thủy triều: vòng lẻ -1, vòng chẵn +1 công', null, () => { dungCH({ chung: { thuyTrieu: 1 } }); const a = quan(toi, 'Iron Worker'); bang(v.cong(a), 1, 'vòng 1'); QUA(2); bang(v.cong(a), 3, 'vòng 2'); });
thu('Trăng tròn: vòng 3 +2 công', null, () => { dungCH({ chung: { trangTron: 2 } }); const a = quan(toi, 'Iron Worker'); bang(v.cong(a), 2, 'vòng 1'); QUA(3); bang(v.cong(a), 4, 'vòng 3'); });
thu('Đấu trường hẹp: tối đa 4 quân', null, () => { dungCH({ chung: { sanHep: 4 } }); toi.san.length = 0; while (toi.san.length < 4) quan(toi, 'Iron Rhino'); toi.tay.length = 0; tay(toi, 'Anchornaut'); lamMoi(); bang(q.ds.some(LAp('Anchornaut')), false, 'đã đầy'); });
thu('Mục tiêu trụ vững: hết vòng 2 thì thắng', null, () => { dungCH({ mucTieu: { loai: 'tru', vong: 2 } }); QUA(3); bang(st.xong, true, 'xong'); bang(st.thang, 0, 'thắng'); bang(st.vong, 2, 'vòng'); });
thu('Mục tiêu bảo vệ: người cầm đèn ngã thì thua', null, () => { dungCH({ mucTieu: { loai: 'baove', vong: 5 }, phe: [{ san: ['Nguoi Cam Den'] }, {}] }); const d = toi.san.find((u) => u.k === 'Nguoi Cam Den'); d.wound = 7; d.gan = []; tay(toi, 'Anchornaut'); lam(LAp('Anchornaut'), [U(d)]); bang(st.thang, 1, 'thua'); });
thu('Mục tiêu phá ấn: tướng không mất máu khi còn ấn, phá hết thì thắng', null, () => { dungCH({ mucTieu: { loai: 'phaan' }, phe: [{}, { san: ['An Do', 'An Xanh', 'An Vang'] }] }); const a = quan(toi, 'Iron Worker'), b = quan(toi, 'Iron Worker'); lam(TC, [PB(dich), U(a)]); bang(dich.pb.wound, 0, 'miễn thương'); dich.san = dich.san.filter((u) => u.k === 'An Do'); dich.san[0].wound = 3; ketLuot(); while (q && q.nguoi !== 0) { const j = q.ds.findIndex((o) => o.bo || o.xong); traLoi(j < 0 ? 0 : j); } lam(TC, [U(dich.san[0]), U(b), BO]); bang(st.thang, 0, 'thắng'); });
thu('Ấn Đỏ cộng công; Ấn Xanh chữa cuối vòng; Ấn Vàng đánh đầu vòng', null, () => { dungCH({ phe: [{}, { san: ['An Do', 'An Xanh', 'An Vang'] }] }); const g = quan(dich, 'Gilder'), r = quan(toi, 'Iron Rhino'), t = quan(toi, 'Anchornaut'); bang(v.cong(g), v.DL.Gilder.cong + 1, 'ấn đỏ'); const e = quan(dich, 'Silver Snake', { status: 3, wound: 2 }); QUA(2); bang(e.wound, 0, 'ấn xanh'); bang(r.wound, 1, 'ấn vàng đánh quân khỏe nhất'); bang(t.wound, 0, 'quân yếu không sao'); });
thu('Trùm nhiều pha: không mất máu quá ngưỡng, sang pha thì gọi quân và đổi luật sàn', null, () => { dungCH({ phe: [{}, { pha: [{ duoi: .5, ten: 'Nổi giận', san: ['Phan Than', 'Phan Than'], chung: { nuiLua: 1 }, kn: ['lua'] }] }] }); const n = Math.ceil(dich.pb.mau / 2), a = quan(toi, 'Iron Rhino', { them: 9 }), b = quan(toi, 'Iron Rhino', { them: 9 }); lam(TC, [PB(dich), (o) => o.uid === a.id || o.uid === b.id]); bang(dich.pb.wound, n, 'chạm ngưỡng'); bang(dich.pha, 1, 'pha'); bang(dich.san.filter((u) => u.k === 'Phan Than').length, 2, 'phân thân'); bang(st.chung.nuiLua, 1, 'luật sàn'); const c = quan(toi, 'Anchornaut'); a.them = b.them = 0; QUA(2); bang(toi.pb.wound, 1, 'dung nham'); bang(co(toi, c), v.DL.Anchornaut.mau > 1, 'lửa hồ ly'); bang(a.wound, 1, 'lửa hồ ly lên tê giác'); });
thu('Hai tướng lần lượt: hết máu tướng đầu thì tướng sau vào', null, () => { dungCH({ phe: [{}, { pha: [{ duoi: 0, ten: 'Đổi tướng', tuong: 'Saria Guideman', mau: -6 }] }] }); dich.pb.wound = dich.pb.mau - 1; const a = quan(toi, 'Iron Rhino'); lam(TC, [PB(dich), U(a)]); bang(st.xong, false, 'chưa hết'); bang(dich.pb.k, 'Saria Guideman', 'đổi tướng'); bang(dich.pb.wound, 0, 'máu mới'); dich.pb.wound = dich.pb.mau - 1; const b = quan(toi, 'Iron Rhino'); ketLuot(); while (q && q.nguoi !== 0) { const j = q.ds.findIndex((o) => o.bo || o.xong); traLoi(j < 0 ? 0 : j); } dich.san.length = 0; lam(TC, [PB(dich), U(b)]); bang(st.thang, 0, 'thắng'); });
thu('Thần Thời Gian: cuối vòng 3 vết thương về mức đầu vòng', null, () => { dungCH({ phe: [{}, { lui: true }] }); dich.pb.wound = 2; QUA(3); bang(dich.pb.wound, 2, 'chưa lui'); dich.pb.wound = 7; QUA(4); bang(dich.pb.wound, 2, 'lui về 2'); });
thu('Leo tháp: vết thương mang sang, giáp chặn 1 mỗi vòng', null, () => { dungCH({ phe: [{ vetThuong: 4, giap: 1 }, {}] }); bang(toi.pb.wound, 4, 'mang sang'); bang(toi.giap, 1, 'giáp'); });
thu('Quái: báo trước chiêu, mỗi vòng 2 chiêu, dưới nửa máu 3 chiêu', null, () => { for (const k of ['ngutinh', 'moctinh', 'chantinh']) { dungCH({ bo: ['trung', k], quai: true }); let ra = 0, truoc; const dem = () => st.nguoi[1].daDi; bang(!!st.nguoi[1].chieu, true, 'báo trước'); while (st.vong === 1 && !st.xong) { if (q.y === 'chieu') { ra++; bang(q.ds[0].v, truoc, 'đúng chiêu đã báo'); traLoi(0); } else { truoc = st.nguoi[1].chieu; const j = q.ds.findIndex((o) => o.bo); traLoi(q.luot ? (j >= 0 ? j : q.ds.findIndex((o) => o.xong)) : q.nhieu ? [] : 0); } truoc = st.nguoi[1].chieu; if (ra > 9) break; } bang(st.xong || ra >= 1, true, k + ' ra chiêu'); } });
thu('Thế cờ: thắng trong lượt, hết lượt thì thua', null, () => { const tc = { ta: { con: 5, san: ['Iron Worker'], xx: 'NpEp', tay: ['Close Combat'] }, dich: { con: 2 } }; v = taoVan({ bo: ['trung', 'anh'], du, hat: 1, theCo: tc, mucTieu: { loai: 'theco' } }); st = v.st; q = v.chay.next().value; toi = st.nguoi[0]; dich = st.nguoi[1]; bang(q.luot, true, 'vào lượt ngay'); bang(toi.tay.length, 1, 'tay'); lam(TC, [PB(dich), () => true]); bang(st.thang, 0, 'thắng'); v = taoVan({ bo: ['trung', 'anh'], du, hat: 1, theCo: tc, mucTieu: { loai: 'theco' } }); st = v.st; q = v.chay.next().value; lam((o) => o.bo); lam((o) => o.xong); bang(st.thang, 1, 'thua'); });

const can = [...Object.keys(LA), 'Iron Rhino', 'Gilder', 'Silver Snake', 'Blue Jaguar', 'Mist Spirit', 'Butterfly Monk', 'Blood Puppet', 'Three-Eyed Owl', 'Seaside Raven', 'Masked Wolf', 'False Demon', 'Sleeping Widow', 'Coal Roarkwin', 'Maeoni Viper', 'Aradel Summergaard', 'Jessa Na Ni', 'Saria Guideman', 'Noah Redmoon', 'Lac Long Quan', 'Chim Lac', 'Trung Rong', 'Rong Con'];
export const ketQua = { dat, hong, thieu: can.filter((k) => !daThu.has(k)) };
