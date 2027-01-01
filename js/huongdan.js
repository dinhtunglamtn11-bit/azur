// Hướng dẫn chơi Thiên Cơ: một trận mẫu tự chạy (Trung đấu Hàn), phụ đề tiếng Việt, đọc bằng giọng của máy nếu bật.
// Mỗi bước gồm lời giải thích và các thay đổi trên bàn. Bàn ở bước n được dựng lại từ đầu nên nhảy chương thoải mái.
// Lá, công, máu, giá trong kịch bản phải đúng như sàn đấu (test.html kiểm lại).
import { veTruoc, matSau } from './bobai-hinh.js';
import { LA } from './bobai-ds.js';
import { vePhuKien } from './dau/the-ve-phukien.js';

const LOAI = { N: 'tunhien', H: 'mehoac', E: 'lenghi', I: 'aoanh' }, MAT = { p: 'manh', c: 'lop', b: 'coban' };
export const timLa = (ten) => LA.find((x) => x.ten === ten);

export const CHUONG = ['Mục tiêu', 'Bài và bàn', 'Xúc xắc', 'Một lượt', 'Tấn công', 'Sang vòng', 'Thắng thua', 'Xây bộ'];

const TT = 'Chiến Thần Nhị Lang', TH = 'Công Chúa Bari';
const CL = 'Cự Linh Thần Chùy', TR = 'Thợ Rèn Can Tương', TV = 'Tinh Vệ Ngậm Đá';
const CM = 'Thần Cung Chu Mông', DT = 'Đồng Tử Nhân Sâm', BD = 'Bà Đồng Múa Quạt';
const KC = 'Kim Chung Hộ Thể', DTIEN = 'Đào Tiên Trợ Lực', TTBT = 'Trống Trận Báo Thù';

// c: số chương · chu: lời · lam: thay đổi trên bàn · sang: chỗ được làm sáng ('T0','T1', tên lá, 'xx0','tay1'…)
// xem: phóng to một lá · he: bảng sức mạnh bốn hệ · xay: màn xây bộ
export const BUOC = [
  { c: 0, chu: 'Thiên Cơ là trận đấu thẻ hai người. Đây là một trận mẫu: bạn cầm bộ Trung ở dưới, đối thủ cầm bộ Hàn ở trên.' },
  { c: 0, chu: 'Mỗi bên có một lá Tướng. Ai làm Tướng đối thủ nhận đủ sát thương, bằng số máu của Tướng, thì thắng.', sang: ['T0', 'T1'] },
  { c: 0, chu: 'Tướng Trung Nhị Lang có 11 máu, Công Chúa Bari của Hàn có 21 máu. Máu đã được cân để các bộ ngang sức.', sang: ['T0', 'T1'] },

  { c: 1, chu: 'Đây là một lá đồng minh. Mặt trước là tranh và tên. Mặt sau ghi đủ thông tin. Trong sàn đấu, giữ lá để xem.', xem: CL },
  { c: 1, chu: 'Số công bên trái là sát thương lá gây ra. Số máu bên phải là sát thương lá chịu được. Nhận đủ thì bị hạ.', xem: CL },
  { c: 1, chu: 'Dòng giá cho biết phải trả những xúc xắc nào. Bên dưới là kĩ năng riêng, và số Hồi phục gỡ được mỗi cuối vòng.', xem: CL },
  { c: 1, chu: 'Mỗi bộ có 30 lá rút và 10 viên xúc xắc. Đầu trận, mỗi người chọn 5 lá khác nhau làm tay đầu.', sang: ['tay0', 'tay1'],
    lam: [['tay', 0, [CL, TR, KC, DTIEN, TTBT]], ['tay', 1, ['Búp Rơm Kết Hình', 'Chỉ Đỏ Tiếp Sinh', CM, DT, 'Ngọc Cáo Bất Tử']]] },
  { c: 1, chu: 'Đồng minh ở lại sân để đánh và chặn. Phép hành động dùng một lần rồi bỏ. Phép gắn dán lên một đơn vị.', sang: ['tay0'] },
  { c: 1, chu: 'Phép đặt sẵn nằm lại trên bàn để dùng nhiều vòng. Phép phản ứng dùng được ngay khi đối thủ đang hành động.', sang: ['tay0'] },

  { c: 2, chu: 'Đầu mỗi vòng, hai bên tung xúc xắc. Xúc xắc là năng lượng để trả giá cho lá bài và kĩ năng.', sang: ['xx0', 'xx1'],
    lam: [['xx', 0, 'Np Nc Nc Nc Nb Ep Ec Ec Eb Eb'], ['xx', 1, 'Hp Hc Hc Hb Hb Ep Ec Ec Ec Eb']] },
  { c: 2, chu: 'Mỗi viên thuộc một hệ: Tự Nhiên, Lễ Nghi, Mê Hoặc hoặc Ảo Ảnh. Bộ Trung dùng Tự Nhiên và Lễ Nghi.', sang: ['xx0'] },
  { c: 2, chu: 'Mỗi viên ra một trong ba mặt: mạnh, lớp hoặc cơ bản. Mặt mạnh hiếm nhất nhưng trả thay được hai mặt kia.', sang: ['xx0'] },
  { c: 2, chu: 'Giá ghi "mặt lớp" thì cần mặt lớp hoặc mạnh đúng hệ. Giá ghi "cơ bản" thì viên nào cũng trả được.', sang: ['xx0'] },
  { c: 2, chu: 'Viên mặt mạnh còn có sức mạnh riêng theo hệ. Dùng sức mạnh tốn viên đó và 1 hành động phụ.', he: true },

  { c: 3, chu: 'Một đồng xu quyết định ai đi trước. Lần này bạn đi trước. Mỗi lượt được 1 hành động chính và 1 hành động phụ.', sang: ['T0'] },
  { c: 3, chu: 'Hành động chính: đánh một lá, tấn công, hoặc bỏ qua. Hành động phụ: kĩ năng Tướng, sức mạnh xúc xắc, thiền.' },
  { c: 3, chu: 'Bạn đánh Cự Linh Thần Chùy, công 3 máu 4. Giá là 1 Lễ Nghi mặt mạnh, 1 Tự Nhiên mặt lớp và 1 viên bất kì.',
    lam: [['ra', 0, CL, 'Ep Nc Nb']], sang: [CL, 'xx0'] },
  { c: 3, chu: 'Xúc xắc đã trả sẽ mờ đi, vòng sau mới dùng lại được.', sang: ['xx0'] },
  { c: 3, chu: 'Bạn khóa viên Tự Nhiên mặt mạnh để dành cho lá phản ứng. Khóa không tốn hành động. Hết lượt của bạn.',
    lam: [['khoa', 0, 'Np']], sang: ['xx0'] },
  { c: 3, chu: 'Đối thủ đánh Thần Cung Chu Mông, công 3 máu 3, cũng trả đúng giá bằng xúc xắc.',
    lam: [['ra', 1, CM, 'Ep Hc Hb']], sang: [CM, 'xx1'] },
  { c: 3, chu: 'Lượt bạn. Đánh thêm Thợ Rèn Can Tương, công 2 máu 2, trả 2 viên bất kì.',
    lam: [['ra', 0, TR, 'Eb Eb']], sang: [TR] },

  { c: 4, chu: 'Đơn vị chưa kiệt sức thì tấn công được. Đối thủ cho Chu Mông đánh một đơn vị của bạn: Thợ Rèn.', sang: [CM, TR],
    lam: [['lao', CM, TR]] },
  { c: 4, chu: 'Đánh đơn vị chỉ được cử 1 kẻ. Bên bị đánh có thể để đơn vị đó phản đòn, hoặc cho Tướng đỡ thay, mỗi vòng 1 lần.', sang: [TR, 'T0'] },
  { c: 4, chu: 'Bạn cho Tướng đỡ để giữ Thợ Rèn. Đòn của Chu Mông chuyển sang Nhị Lang.', sang: ['T0'],
    lam: [['lao', CM, 'T0']] },
  { c: 4, chu: 'Bạn dùng lá phản ứng Kim Chung Hộ Thể bằng viên đã khóa: chặn hết sát thương, còn phản lại 1.',
    lam: [['dung', 0, KC, 'Np'], ['hong', CM, 1], ['met', CM]], sang: [CM, 'xx0'] },
  { c: 4, chu: 'Chu Mông đã tấn công nên nhận dấu kiệt sức. Đơn vị kiệt sức không tấn công và không chặn được.', sang: [CM] },
  { c: 4, chu: 'Lượt bạn. Cự Linh đánh thẳng Tướng. Chu Mông kiệt sức nên không ra chặn được.', sang: [CL, 'T1'],
    lam: [['lao', CL, 'T1']] },
  { c: 4, chu: 'Công Chúa Bari nhận 3 sát thương. Cự Linh tấn công xong cũng kiệt sức.',
    lam: [['hong', 'T1', 3], ['met', CL]], sang: ['T1'] },
  { c: 4, chu: 'Đối thủ đưa Đồng Tử Nhân Sâm ra sân, công 0 máu 3, để có quân chặn đòn.',
    lam: [['ra', 1, DT, 'Ec Hc']], sang: [DT] },
  { c: 4, chu: 'Hành động phụ: kĩ năng Tướng của bạn, bỏ 1 lá trên tay để gây 1 sát thương lên Đồng Tử.',
    lam: [['bo', 0, TTBT], ['lao', 'T0', DT], ['hong', DT, 1]], sang: ['T0', DT] },
  { c: 4, chu: 'Hành động chính cùng lượt: đặt phép Đào Tiên Trợ Lực lên bàn. Nó nằm đó chờ bạn kích hoạt.',
    lam: [['dat', 0, DTIEN, 'Nc Ec']], sang: [DTIEN] },
  { c: 4, chu: 'Đối thủ bỏ qua, rồi bạn cũng bỏ qua. Hai người bỏ qua liên tiếp thì hết vòng.' },

  { c: 5, chu: 'Cuối vòng, đơn vị hồi sát thương theo số Hồi phục và gỡ 1 dấu kiệt sức. Chu Mông và Đồng Tử lành lại.',
    lam: [['hoi']], sang: [CM, DT] },
  { c: 5, chu: 'Đầu vòng mới, xúc xắc đã dùng được tung lại. Viên chưa dùng thì bạn chọn giữ hoặc tung lại.',
    lam: [['xx', 0, 'Nc Nc Nc Nb Nb Ec Ec Ec Eb Eb'], ['xx', 1, 'Hp Hc Hc Hc Hb Ep Ec Ec Eb Eb']], sang: ['xx0', 'xx1'] },
  { c: 5, chu: 'Mỗi người được bỏ bớt lá không cần, rồi rút cho đủ 5 lá. Chồng rút hết thì mỗi lá thiếu gây 1 sát thương lên Tướng mình.',
    lam: [['rut', 0, [TV, 'Thiết Chưởng', 'Thổ Nạp Dưỡng Khí', TTBT, KC]], ['rut', 1, ['Tiếng Khóc Cuối Cùng', 'Bà Đồng Múa Quạt']]], sang: ['tay0', 'tay1'] },
  { c: 5, chu: 'Quyền đi trước đổi sang người kia. Đối thủ đi trước, cho Chu Mông đánh Tướng bạn.', sang: [CM, 'T0'],
    lam: [['lao', CM, 'T0']] },
  { c: 5, chu: 'Đánh Tướng thì được cử nhiều kẻ, mỗi kẻ bị chặn nhiều nhất 1 đơn vị. Bạn cho Cự Linh ra chặn.', sang: [CL],
    lam: [['lao', CL, CM]] },
  { c: 5, chu: 'Hai bên gây sát thương cùng lúc, Chu Mông bị hạ. Cự Linh có Cảnh giác nên phản đòn không bị kiệt sức.',
    lam: [['hong', CM, 3], ['hong', CL, 3]], sang: [CM, CL] },
  { c: 5, chu: 'Đối thủ phản ứng ngay với Tiếng Khóc Cuối Cùng: đơn vị vừa bị hạ, gây 2 sát thương lên Tướng bạn.',
    lam: [['chet', CM], ['dung', 1, 'Tiếng Khóc Cuối Cùng', 'Ep'], ['hong', 'T0', 2]], sang: ['T0', 'xx1'] },
  { c: 5, chu: 'Lượt bạn. Thiền: bỏ 1 lá để đổi 1 viên sang mặt mạnh hoặc lớp. Bạn đổi một viên Tự Nhiên lên mặt mạnh.',
    lam: [['bo', 0, 'Thổ Nạp Dưỡng Khí'], ['doi', 0, 'Nb', 'Np']], sang: ['xx0'] },
  { c: 5, chu: 'Rồi đánh Tinh Vệ Ngậm Đá. Kĩ năng khi vào sân: gây 1 sát thương lên một đơn vị khác.',
    lam: [['ra', 0, TV, 'Nb'], ['lao', TV, DT], ['hong', DT, 1]], sang: [TV, DT] },
  { c: 5, chu: 'Đối thủ đưa Bà Đồng Múa Quạt ra sân, công 0 máu 2.',
    lam: [['ra', 1, BD, 'Ec']], sang: [BD] },
  { c: 5, chu: 'Lượt bạn. Dùng sức mạnh Tự Nhiên của viên mặt mạnh: gây 1 sát thương lên Bà Đồng.',
    lam: [['tra', 0, 'Np'], ['hong', BD, 1]], sang: [BD, 'xx0'] },
  { c: 5, chu: 'Cự Linh và Thợ Rèn cùng đánh Tướng. Đồng Tử chặn Cự Linh, Bà Đồng chặn Thợ Rèn.',
    lam: [['lao', CL, 'T1'], ['lao', TR, 'T1'], ['lao', DT, CL], ['lao', BD, TR]], sang: [CL, TR, DT, BD] },
  { c: 5, chu: 'Cả hai quân chặn đều bị hạ. Tướng đối thủ không mất máu, nhưng sân của họ đã trống.',
    lam: [['hong', DT, 3], ['hong', BD, 2], ['chet', DT], ['chet', BD], ['met', CL], ['met', TR]], sang: [CL, TR] },
  { c: 5, chu: 'Đối thủ bỏ qua. Bạn kích hoạt Đào Tiên: lá xoay ngang, Tinh Vệ được cộng 2 công đến hết lượt.',
    lam: [['xoay', 0, DTIEN], ['cong', TV, 2]], sang: [DTIEN, TV] },
  { c: 5, chu: 'Tinh Vệ từ 0 công thành 2 công, đánh Tướng. Không còn ai chặn: Công Chúa Bari nhận thêm 2.',
    lam: [['lao', TV, 'T1'], ['hong', 'T1', 2], ['met', TV]], sang: ['T1'] },

  { c: 6, chu: 'Vài vòng sau, Công Chúa Bari đã nhận 18 sát thương, và trên sân không còn quân nào chặn.',
    lam: [['hoi'], ['hong', 'T1', 13]], sang: ['T1'] },
  { c: 6, chu: 'Cự Linh đánh thẳng Tướng, gây 3 sát thương. Đủ 21, bạn thắng trận.',
    lam: [['lao', CL, 'T1'], ['hong', 'T1', 3], ['met', CL]], sang: ['T1'], thang: true },
  { c: 6, chu: 'Để ván không kéo mãi, từ vòng 10 là Tử chiến: cuối mỗi vòng cả hai Tướng chịu sát thương, mỗi vòng một nặng.' },

  { c: 7, chu: 'Bạn có thể tự xây bộ: 1 Tướng, 30 lá trộn từ 7 tộc, mỗi loại nhiều nhất 3 bản, và 10 viên xúc xắc.', xay: true },
  { c: 7, chu: 'Nhớ chọn hệ xúc xắc khớp với giá các lá trong bộ, nếu không sẽ không đánh ra được.', xay: true },
  { c: 7, chu: 'Vậy là xong. Vào một bộ rồi bấm Vào sàn đấu. Chương 1 chơi miễn phí.', xay: true },
];

// bàn sau khi làm xong bước n
export function banO(n) {
  const b = {
    tuong: [{ ten: TT, mau: 11, hong: 0 }, { ten: TH, mau: 21, hong: 0 }],
    san: [[], []], phep: [[], []], tay: [[], []], xx: [[], []], lao: [],
  };
  const tim = (ten) => (ten === 'T0' ? b.tuong[0] : ten === 'T1' ? b.tuong[1] : [...b.san[0], ...b.san[1]].find((u) => u.ten === ten));
  const can = (x, gi) => { if (!x) throw new Error('Kịch bản thiếu ' + gi); return x; };
  const vien = (ben, ma) => can(b.xx[ben].find((x) => !x.dung && x.ma === ma), `xúc xắc ${ma} bên ${ben}`);
  const tra = (ben, gia) => gia.split(' ').forEach((g) => { const d = vien(ben, g); d.dung = true; d.khoa = false; });
  const boTay = (ben, ten) => { const i = b.tay[ben].indexOf(ten); can(i >= 0, `lá ${ten} trên tay`); b.tay[ben].splice(i, 1); };
  for (let s = 0; s <= n; s++) {
    b.lao = [];
    for (const [viec, x, y, z] of BUOC[s].lam ?? []) {
      if (viec === 'tay') b.tay[x] = [...y];
      else if (viec === 'rut') b.tay[x].push(...y);
      else if (viec === 'bo') boTay(x, y);
      else if (viec === 'xx') b.xx[x] = y.split(' ').map((ma) => ({ ma, dung: false, khoa: false }));
      else if (viec === 'tra') tra(x, y);
      else if (viec === 'khoa') vien(x, y).khoa = true;
      else if (viec === 'doi') vien(x, y).ma = z;
      else if (viec === 'dung') { boTay(x, y); tra(x, z); }
      else if (viec === 'dat') { boTay(x, y); tra(x, z); b.phep[x].push({ ten: y, met: false }); }
      else if (viec === 'xoay') can(b.phep[x].find((p) => p.ten === y && !p.met), `phép ${y}`).met = true;
      else if (viec === 'ra') {
        boTay(x, y); tra(x, z);
        const la = can(timLa(y), y);
        b.san[x].push({ ten: y, cong: la.cong, them: 0, mau: la.mau, hoi: la.hoiPhuc ?? 0, hong: 0, met: false });
      } else if (viec === 'lao') { can(tim(x), x); can(tim(y), y); b.lao.push([x, y]); }
      else if (viec === 'hong') can(tim(x), x).hong += y;
      else if (viec === 'cong') can(tim(x), x).them += y;
      else if (viec === 'met') can(tim(x), x).met = true;
      else if (viec === 'chet') { can(tim(x), x); for (const i of [0, 1]) b.san[i] = b.san[i].filter((u) => u.ten !== x); }
      else if (viec === 'hoi') {
        for (const u of [...b.san[0], ...b.san[1]]) { u.hong = Math.max(0, u.hong - u.hoi); u.met = false; u.them = 0; }
        for (const p of [...b.phep[0], ...b.phep[1]]) p.met = false;
      }
    }
  }
  return b;
}

// ---------- màn hình ----------
// 'luot' đổi mỗi lần vẽ lại hay bấm dừng, để tiếng đọc cũ (bị cắt cũng báo "đọc xong") không tự chuyển bước
let buoc = 0, chay = true, noi = false, hen = null, lop = null, luot = 0;

const tao = (tag, cls, chu) => { const e = document.createElement(tag); if (cls) e.className = cls; if (chu !== undefined) e.textContent = chu; return e; };
const hinh = (ten) => { const c = veTruoc({ ten }); c.setAttribute('role', 'img'); c.setAttribute('aria-label', ten); return c; };
const synth = () => globalThis.speechSynthesis;
const giongViet = () => synth()?.getVoices().find((v) => /^vi([-_]|$)/i.test(v.lang));

export function manHuongDan() {
  return {
    html: '<header class="top"><h1>Hướng dẫn</h1></header>',
    bind: () => mo(),
  };
}

function dong() {
  clearTimeout(hen);
  if (noi) synth()?.cancel();
  lop?.remove();
  lop = null;
  removeEventListener('hashchange', roiMan);
}
function roiMan() {
  if (location.hash === '#/bobai/huongdan') return;
  dong();
  buoc = 0; chay = true;
}

function mo() {
  dong();
  addEventListener('hashchange', roiMan);
  lop = tao('div', 'hd');
  lop.innerHTML = `<div class="hd-dau"><a class="hd-nut2" href="#/bobai" aria-label="Quay lại">✕</a><b>Hướng dẫn chơi</b><button type="button" class="hd-nut2" data-hd="noi"></button></div>
    <div class="hd-chuong">${CHUONG.map((t, i) => `<button type="button" data-ch="${i}">${i + 1}. ${t}</button>`).join('')}</div>
    <div class="hd-ban"></div>
    <div class="hd-duoi"><p class="hd-loi" aria-live="polite"></p><p class="hd-bao"></p>
      <div class="hd-dk"><button type="button" data-hd="lui" aria-label="Bước trước">⏮</button><button type="button" data-hd="chay"></button><button type="button" data-hd="toi" aria-label="Bước sau">⏭</button><span></span></div></div>`;
  lop.addEventListener('click', bam);
  document.body.append(lop);
  synth()?.getVoices();
  ve();
}

function bam(e) {
  const ch = e.target.closest('[data-ch]'), nut = e.target.closest('[data-hd]');
  if (ch) {
    buoc = BUOC.findIndex((x) => x.c === +ch.dataset.ch); chay = true;
    delete lop.querySelector('.hd-ban').dataset.hong; // nhảy chương thì không hiện số trừ dồn
    return ve();
  }
  if (!nut) return;
  const viec = nut.dataset.hd;
  if (viec === 'lui') { buoc = Math.max(0, buoc - 1); chay = false; }
  else if (viec === 'toi') { buoc = Math.min(BUOC.length - 1, buoc + 1); chay = false; }
  else if (viec === 'chay') {
    if (buoc === BUOC.length - 1) { buoc = 0; chay = true; }
    else if (chay) { // dừng tại chỗ: tắt tiếng đọc, không vẽ lại bàn
      chay = false; luot++;
      clearTimeout(hen);
      synth()?.cancel();
      nut.textContent = '▶ Chạy tiếp';
      return undefined;
    } else chay = true;
  }
  else if (viec === 'noi') {
    noi = !noi;
    if (!noi) synth()?.cancel();
    const bao = !noi ? '' : !synth() ? 'Máy này không đọc được thành tiếng.' : synth().getVoices().length && !giongViet() ? 'Máy chưa có giọng tiếng Việt. Vào cài đặt giọng nói của máy để tải thêm.' : '';
    if (bao) noi = false;
    ve();
    lop.querySelector('.hd-bao').textContent = bao;
    return undefined;
  }
  return ve();
}

function ve() {
  if (!lop) return;
  clearTimeout(hen);
  luot++;
  synth()?.cancel();
  const s = BUOC[buoc], b = banO(buoc), sang = new Set(s.sang ?? []);
  veBan(lop.querySelector('.hd-ban'), s, b, sang);
  lop.querySelector('.hd-loi').textContent = s.chu;
  lop.querySelector('.hd-bao').textContent = '';
  const het = buoc === BUOC.length - 1;
  const nut = lop.querySelector('[data-hd="chay"]');
  nut.textContent = het ? '↺ Xem lại' : chay ? '⏸ Dừng' : '▶ Chạy tiếp';
  lop.querySelector('[data-hd="noi"]').textContent = noi ? '🔊 Đang đọc' : '🔈 Đọc lời';
  lop.querySelector('.hd-dk span').textContent = `${buoc + 1}/${BUOC.length}`;
  lop.querySelectorAll('[data-ch]').forEach((e) => {
    const dang = +e.dataset.ch === s.c;
    e.classList.toggle('dang', dang);
    if (dang) e.parentElement.scrollLeft = e.offsetLeft - (e.parentElement.clientWidth - e.offsetWidth) / 2;
  });
  tiep(s, het);
}

// tự sang bước sau: đọc xong (nếu bật giọng) hoặc đủ thời gian đọc chữ
function tiep(s, het) {
  const sau = () => { if (!lop || !chay || het) return; buoc++; ve(); };
  const cho = 3200 + s.chu.length * 55;
  if (noi && synth()) {
    const u = new SpeechSynthesisUtterance(s.chu);
    u.lang = 'vi-VN';
    const g = giongViet();
    if (g) u.voice = g;
    if (chay) {
      const lan = luot;
      u.onend = () => { if (lan === luot && chay) { clearTimeout(hen); hen = setTimeout(sau, 700); } };
      hen = setTimeout(sau, cho * 3); // phòng máy không báo đọc xong
    }
    synth().speak(u);
  } else if (chay) hen = setTimeout(sau, cho);
}

// sức mạnh mặt mạnh của bốn hệ (đúng như sàn đấu)
export const SUC_MANH = [
  ['N', 'Tự Nhiên', 'Gây 1 sát thương lên một đơn vị.'],
  ['H', 'Mê Hoặc', 'Một đơn vị địch bị trừ 1 công đến hết vòng.'],
  ['E', 'Lễ Nghi', 'Lấy một đồng minh từ chồng bỏ về tay, Tướng bạn chịu 1 sát thương.'],
  ['I', 'Ảo Ảnh', 'Hạ bậc 2 viên xúc xắc của đối thủ.'],
];

function veBang(hop, s) {
  const o = tao('div', 'hd-xay');
  if (s.xem) {
    const la = timLa(s.xem), hang = tao('div', 'hd-xem'), truoc = tao('div', 'hd-truoc'), sau = tao('div', 'hd-sau');
    truoc.append(hinh(la.ten), tao('small', '', 'Mặt trước'));
    sau.append(matSau(la), tao('small', '', 'Mặt sau'));
    hang.append(truoc, sau);
    o.append(hang);
  } else {
    for (const [he, ten, lam] of SUC_MANH) {
      const dong = tao('div', 'hd-he'), chu = tao('p');
      chu.append(tao('b', '', ten), lam);
      dong.append(vePhuKien(`xx-${LOAI[he]}-manh`), chu);
      o.append(dong);
    }
  }
  hop.replaceChildren(o);
}

function veBan(hop, s, b, sang) {
  if (s.xem || s.he) return veBang(hop, s);
  if (s.xay) {
    const o = tao('div', 'hd-xay');
    const hang = tao('div', 'hd-tuong');
    for (const la of LA.filter((x) => x.loai === 'Tướng')) hang.append(hinh(la.ten));
    const so = tao('div', 'hd-so');
    so.innerHTML = '<span><b>1</b>Tướng</span><span><b>30</b>lá</span><span><b>10</b>xúc xắc</span>';
    const di = tao('a', 'big hd-di', 'Đi xây bộ bài');
    di.href = '#/bobai/xay';
    o.append(hang, so, di);
    hop.replaceChildren(o);
    return;
  }
  const cu = new Set(JSON.parse(hop.dataset.co || '[]')), co = [], truoc = JSON.parse(hop.dataset.hong || '{}'), sau = {};
  const the = (ten, ma, lopThem = '') => {
    const e = tao('div', `hd-la ${lopThem}${sang.has(ma) ? ' sang' : ''}`);
    e.dataset.ma = ma;
    e.append(hinh(ten));
    return e;
  };
  const dau = (e, ma, u) => {
    sau[ma] = u.hong;
    const so = u.cong === undefined ? `♥ ${u.mau - u.hong}/${u.mau}` : `⚔ ${u.cong + u.them} · ♥ ${Math.max(0, u.mau - u.hong)}`;
    e.append(tao('b', u.hong ? 'hd-mau dau' : 'hd-mau', so));
    if (u.met) e.append(tao('i', 'hd-met', 'Kiệt sức'));
    const them = u.hong - (truoc[ma] ?? 0);
    if (ma in truoc && them > 0) e.append(tao('em', 'hd-tru', `−${them}`));
  };
  const ben = (i) => {
    const khu = tao('div', `hd-ben hd-ben${i}`);
    const san = tao('div', 'hd-san');
    const t = b.tuong[i], maT = 'T' + i;
    const eT = the(t.ten, maT, 'tuong');
    dau(eT, maT, t);
    const quan = tao('div', 'hd-quan');
    for (const u of b.san[i]) {
      const e = the(u.ten, u.ten, u.met ? 'met' : '');
      if (!cu.has(u.ten)) e.classList.add('moi');
      co.push(u.ten);
      dau(e, u.ten, u);
      quan.append(e);
    }
    san.append(eT, quan);
    if (b.phep[i].length) {
      const phep = tao('div', 'hd-phep');
      for (const p of b.phep[i]) {
        const e = the(p.ten, p.ten, p.met ? 'xoay' : '');
        e.append(tao('i', 'hd-nhan', p.met ? 'Đã xoay' : 'Đặt sẵn'));
        phep.append(e);
      }
      san.append(phep);
    }
    const xx = tao('div', `hd-xx${sang.has('xx' + i) ? ' sang' : ''}`);
    for (const d of b.xx[i]) {
      const c = vePhuKien(`xx-${LOAI[d.ma[0]]}-${MAT[d.ma[1]]}`);
      if (d.dung) c.className = 'dung';
      else if (d.khoa) c.className = 'khoa';
      xx.append(c);
    }
    const tay = tao('div', `hd-tay${sang.has('tay' + i) ? ' sang' : ''}`);
    for (const ten of b.tay[i]) tay.append(hinh(ten));
    const nhan = tao('small', 'hd-ten', i ? 'Đối thủ · bộ Hàn' : 'Bạn · bộ Trung');
    khu.append(...(i ? [nhan, tay, xx, san] : [san, xx, tay, nhan]));
    return khu;
  };
  hop.replaceChildren(ben(1), ben(0));
  if (s.thang) hop.append(tao('div', 'hd-thang', 'BẠN THẮNG'));
  hop.dataset.co = JSON.stringify(co);
  hop.dataset.hong = JSON.stringify(sau);
  // lá lao về phía mục tiêu rồi quay lại
  if (document.documentElement.dataset.motion === 'tat') return;
  const tim = (ma) => [...hop.querySelectorAll('.hd-la')].find((e) => e.dataset.ma === ma);
  b.lao.forEach(([tu, den], n) => {
    const a = tim(tu), d = tim(den);
    if (!a || !d) return;
    const x = a.getBoundingClientRect(), y = d.getBoundingClientRect();
    a.animate?.([{ transform: 'none' }, { transform: `translate(${(y.left - x.left) * .7}px,${(y.top - x.top) * .7}px) scale(1.08)`, offset: .45 }, { transform: 'none' }],
      { duration: 900, delay: 250 + n * 250, easing: 'ease-in-out' });
  });
}
