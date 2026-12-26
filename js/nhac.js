// Nhạc nền tự soạn, phát bằng bộ tạo âm của trình duyệt: không cần file nhạc, chạy được khi mất mạng.
// Mỗi ô nhịp 4 phách. Giai điệu ghi 'nốt/số phách', '-' là lặng.
import { get } from './caidat.js';
import * as khac from './nhacbai.js';

const doan = (hopAm, o, kieu) => ({ hopAm: hopAm.split(' '), o, ...kieu });

// 1. Hoàng hôn trên biển (Fa trưởng, chậm, có tiếng sóng)
const HH_A = ['A4/2 C5/1 E5/1', 'E5/3 C5/1', 'D5/1.5 F5/.5 D5/2', 'C5/3 -/1', 'F5/2 E5/1 D5/1', 'C5/2 E5/2', 'D5/1.5 C5/.5 Bb4/1 A4/1', 'G4/3 -/1'];
const HH_HOP = 'Fmaj7 Am7 Bbmaj7 C Dm7 Am7 Gm7 C';
const hoangHon = [
  doan('Fmaj7 Bbmaj7 Fmaj7 C', ['-/4', '-/2 A5/2', '-/4', '-/2 G5/2'], { dan: 'chuong', nen: 1, quat: 'phim' }),
  doan(HH_HOP, HH_A, { dan: 'sao', nen: 1, tram: 'dai', tay: 'roi', dap: 'chuong' }),
  doan(HH_HOP, ['A4/1 C5/1 E5/1 G5/1', 'A5/2 G5/1 E5/1', 'F5/1.5 D5/.5 A4/2', 'C5/1 D5/1 E5/2', 'F5/1 A5/1 G5/1 F5/1', 'E5/2 C5/1 A4/1', 'Bb4/1 D5/1 F5/1.5 E5/.5', 'G5/3 -/1'], { dan: 'sao', nen: 1, tay: 'roi', tram: 'dai', be: 1, dap: 'chuong' }),
  doan('Dm7 Bbmaj7 F C Dm7 Bbmaj7 Gm7 A7', ['D5/.5 E5/.5 F5/1 A5/2', 'A5/1.5 F5/.5 D5/2', 'C5/.5 F5/.5 A5/1 C6/2', 'G5/3 E5/1', 'D5/.5 E5/.5 F5/1 A5/1 C6/1', 'Bb5/2 A5/1 F5/1', 'G5/1.5 F5/.5 D5/1 Bb4/1', 'C#5/2 E5/2'], { dan: 'chuong', nen: 1, tay: 'nhip', rai: 'song', tram: 'nhip', be: 1 }),
  doan('Bbmaj7 Am7 Gm7 Fmaj7 Bbmaj7 Am7 Gm7 C', ['-/1 D5/1 A4/2', '-/1 C5/1 G4/2', '-/1 Bb4/1 F4/2', '-/1 A4/1 E5/2', '-/1 F5/1 D5/2', '-/1 E5/1 C5/2', 'Bb4/2 D5/2', 'E5/2 G5/2'], { dan: 'phim', nen: 1, tay: 'thua' }),
  // cao trào: lên một cung
  doan('Bbmaj7 C Am7 Dm7 Gm7 C F Bb', ['F5/1.5 G5/.5 A5/2', 'G5/1.5 A5/.5 C6/2', 'A5/1 G5/1 E5/2', 'F5/1 G5/1 A5/2', 'Bb5/1.5 A5/.5 G5/1 F5/1', 'E5/1 G5/1 C6/2', 'A5/3 C6/1', 'D6/2 Bb5/2'], { dan: 'sao', nen: 1, tay: 'roi', rai: 'song', tram: 'nhip', be: 1, quat: 'phim', len: 2 }),
  doan(HH_HOP, HH_A, { dan: 'phim', nen: 1, tay: 'roi', tram: 'dai', be: 1, vong: 'chuong' }),
  doan('Bbmaj7 C Am7 Dm7 Gm7 C Fmaj7 Fmaj7', ['D5/2 F5/2', 'E5/2 G5/2', 'E5/2 C5/2', 'A4/4', 'Bb4/2 D5/2', 'C5/2 G4/2', 'A4/4', 'F4/4'], { dan: 'sao', nen: 1, tay: 'thua', tram: 'dai', be: 1, quat: 'phim' }),
];

// 4. Quán trà (ngũ cung Son, tiếng gảy và tiếng sáo)
const QT_A = ['D5/1 G5/1.5 A5/.5 B5/1', 'B5/.5 A5/.5 G5/1 E5/2', 'E5/1 G5/1 A5/1 G5/1', 'A5/3 -/1', 'B5/1 D6/1 B5/.5 A5/.5 G5/1', 'E5/1.5 D5/.5 B4/2', 'A4/1 B4/1 D5/1 E5/1', 'D5/3 -/1'];
const QT_HOP = 'G Em Cadd9 D G Em Am7 D';
const quanTra = [
  doan('G Em G D', ['-/4', 'D5/1 E5/1 G5/2', '-/4', 'A5/1 G5/1 E5/2'], { dan: 'gay', nen: 1, quat: 'gay', luot: 1 }),
  doan(QT_HOP, QT_A, { dan: 'gay', nen: 1, tay: 'roi', tram: 'dai', dap: 'chuong' }),
  doan(QT_HOP, ['D5/.5 E5/.5 G5/1.5 A5/.5 B5/.5 D6/.5', 'E6/1 D6/.5 B5/.5 G5/2', 'E5/.5 G5/.5 A5/1 B5/.5 A5/.5 G5/1', 'A5/2 D5/1 E5/1', 'G5/1 B5/1 D6/1.5 E6/.5', 'D6/1 B5/1 G5/2', 'E5/.5 D5/.5 E5/1 G5/1 B5/1', 'A5/3 -/1'], { dan: 'sao', nen: 1, tay: 'roi', tram: 'dai', be: 1, quat: 'gay', luot: 1 }),
  doan('Em Bm7 Cadd9 G Em Bm7 Am7 D', ['E5/.5 G5/.5 B5/.5 G5/.5 E5/1 B4/1', 'D5/.5 E5/.5 D5/.5 B4/.5 A4/2', 'E5/.5 G5/.5 E6/1 D6/1 B5/1', 'D6/2 B5/1 A5/1', 'G5/.5 A5/.5 B5/.5 D6/.5 E6/2', 'D6/.5 B5/.5 A5/1 B5/2', 'A5/1 G5/.5 E5/.5 D5/1 E5/1', 'A5/2 D6/2'], { dan: 'gay', nen: 1, tay: 'nhip', tram: 'nhip', go: 1, be: 1 }),
  doan('Cadd9 G Am7 Em Cadd9 G Am7 D', ['E5/3 D5/1', 'B4/4', 'A4/2 E5/2', 'G5/3 E5/1', 'G5/2 A5/1 G5/1', 'D5/4', 'E5/2 D5/1 B4/1', 'A4/4'], { dan: 'sao', nen: 1, tay: 'thua', dap: 'gay' }),
  doan('G D Em Cadd9 G D Am7 Cadd9', ['G5/1 B5/1 D6/2', 'E6/1.5 D6/.5 A5/2', 'B5/.5 D6/.5 E6/1 G6/2', 'E6/1 D6/1 B5/1 A5/1', 'B5/1 D6/.5 E6/.5 D6/1 B5/1', 'A5/1.5 B5/.5 D6/2', 'E6/1 D6/1 A5/1 G5/1', 'G5/4'], { dan: 'gay', nen: 1, tay: 'nhip', rai: 'song', tram: 'nhip', go: 1, be: 1, quat: 'gay', luot: 1, len: 2 }),
  doan(QT_HOP, QT_A, { dan: 'sao', nen: 1, tay: 'roi', tram: 'dai', be: 1, vong: 'gay' }),
  doan('Cadd9 D Bm7 Em Am7 D G G', ['E5/2 G5/2', 'A5/2 D5/2', 'D5/2 B4/2', 'E5/4', 'A4/1 B4/1 D5/2', 'E5/2 D5/2', 'G5/4', 'G4/4'], { dan: 'gay', nen: 1, tay: 'thua', tram: 'dai', be: 1, quat: 'gay' }),
];

export const BAI = [
  { id: 'hoanghon', ten: 'Hoàng hôn trên biển', nhip: 68, song: 1, doan: hoangHon },
  khac.SONG_NHO,
  khac.DAM_MAY,
  { id: 'quantra', ten: 'Quán trà', nhip: 76, doan: quanTra },
  khac.VUON_TRUC, khac.MUA_DEM, khac.SANG_SOM, khac.PHO_DEN, khac.DUONG_BAY, khac.SAO_KHUYA,
  khac.LA_ROI, khac.BEN_THUYEN, khac.DOM_DOM, khac.TUYET_DAU_MUA, khac.DOI_GIO,
  khac.HIEN_NHA, khac.TRANG_RAM, khac.CA_PHE, khac.RUNG_SAU_MUA, khac.CHUYEN_TAU,
];

const NOT = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };
const so = (ten) => NOT[ten[0]] + (ten[1] === '#' ? 1 : ten[1] === 'b' ? -1 : 0);
export const midi = (nốt) => { const m = /^([A-G][#b]?)(\d)$/.exec(nốt); return so(m[1]) + (+m[2] + 1) * 12; };
const QUANG = { '': [0, 4, 7], m: [0, 3, 7], 7: [0, 4, 7, 10], m7: [0, 3, 7, 10], maj7: [0, 4, 7, 11], add9: [0, 4, 7, 14] };
export function hopAm(ten) {
  const m = /^([A-G][#b]?)(maj7|add9|m7|m|7)?$/.exec(ten);
  return { goc: so(m[1]), quang: QUANG[m[2] || ''] };
}
export const phach = (o) => o.split(' ').map((x) => { const [n, d] = x.split('/'); return { not: n === '-' ? null : midi(n), dai: Number(d) }; });

// tay trái: [phách, ngân mấy phách, nấc]; nấc đếm trên hợp âm, 0 là nốt gốc
const TAY = {
  roi: [0, 1, 2, 3, 4, 3, 2, 1].map((k, j) => [j / 2, 0.5, [k]]),
  nhip: [[0, 1, [0]], [1, 1, [1, 2]], [2, 1, [2]], [3, 0.5, [1, 3]], [3.5, 0.5, [2]]],
  thua: [[0, 2, [0]], [1, 1, [2]], [2, 1, [3]], [3, 1, [2]]],
  du: [[0, 1.5, [0]], [1.5, 0.5, [2]], [2, 1.5, [3]], [3.5, 0.5, [2]]],
  rong: [0, 2, 4, 5].map((k, j) => [j, 4 - j, [k]]),
  lech: [[0, 1.5, [0]], [1.5, 1, [1, 2, 3]], [3.5, 0.5, [1, 2, 3]]],
};
const nac = (quang, k) => { const ba = quang.slice(0, 3); return ba[k % 3] + 12 * Math.floor(k / 3); };
// bè dưới: nốt của hợp âm thấp hơn giai điệu một quãng ba tới sáu
export function beDuoi(not, goc, quang) {
  const co = new Set(quang.map((q) => (goc + q) % 12));
  for (let n = not - 3; n >= not - 9; n -= 1) if (co.has(n % 12)) return n;
  return null;
}

const CAO = 86; // nốt cao nhất cho giai điệu (Rê quãng 6)

// đổi bản nhạc thành danh sách tiếng [lúc nào (giây), dài bao lâu, nhạc cụ, nốt, độ to]
export function soan(bai) {
  const giay = 60 / bai.nhip;
  const ds = [];
  let o0 = 0;
  // bài lắc lư (jazz): nốt lệch nửa phách được đẩy lùi một chút
  const lac = (b) => (bai.lac && b % 1 === 0.5 ? b + 0.16 : b);
  let manh = 1; // độ mạnh của ô nhịp đang soạn
  // đầu ô nhấn rõ, nốt lệch phách đánh nhẹ
  const nhan = (b) => (b === 0 ? 1.1 : b % 1 ? 0.86 : 1);
  const them = (b, dai, cu, not, to) => ds.push({ t: o0 * 4 + lac(b), dai, cu, not, to: to * manh * nhan(b) });
  for (const [k, d] of bai.doan.entries()) {
    const sau = bai.doan[k + 1];
    const cao = d.rai === 'song' && Boolean(d.quat); // đoạn cao trào: đủ mọi tiếng ngay từ đầu
    let len = d.len || 0;
    // đoạn nào giai điệu lên cao quá (chói tai) thì cả đoạn xuống một quãng tám
    const dinh = Math.max(...d.o.flatMap((o) => phach(o).map((p) => p.not || 0)));
    const ha = dinh + len > CAO ? 12 : 0;
    d.o.forEach((o, i) => {
      const dau = i === 0;
      const het = !sau && i === d.o.length - 1; // ô cuối cùng của bài
      // mỗi đoạn là một câu: nổi dần tới giữa rồi lắng xuống
      manh = (0.84 + 0.22 * Math.sin((Math.PI * (i + 0.5)) / d.o.length)) * (cao ? 1.08 : 1);
      // tiếng phụ vào dần chứ không ập vào cùng lúc
      const vao = (o2) => cao || i >= o2;
      const h = hopAm(d.hopAm[i]);
      const goc = h.goc + len;
      let b = 0;
      for (const p of phach(o)) {
        if (p.not !== null) {
          them(b, p.dai, d.dan, p.not + len - ha, 1);
          const be = d.be && vao(2) && p.dai >= 0.5 ? beDuoi(p.not + len - ha, goc, h.quang) : null;
          if (be !== null) them(b, p.dai, d.dan, be, 0.5);
          // giai điệu ngân dài thì bè khác đáp lại
          if (d.dap && vao(2) && p.dai >= 2 && !het) [2, 1, 0].forEach((k, j) => them(b + p.dai / 2 + j * 0.5, 0.5, d.dap, 60 + goc + nac(h.quang, k), 0.35));
          if (d.vong) them(b + 0.75, p.dai, d.vong, p.not + len - ha, 0.25);
        }
        b += p.dai;
      }
      if (d.nen) for (const q of h.quang) them(0, 4, 'nen', 48 + goc + q, 1);
      if (d.tay && !het) for (const [luc, ngan, ks] of TAY[d.tay]) for (const k of ks) them(luc, ngan, 'trai', 48 + goc + nac(h.quang, k), luc ? 0.75 : 1);
      // gảy cả hợp âm ở đầu ô nhịp, các nốt cách nhau một chút như lướt dây
      if (d.quat && i % 2 === 0 && !het) [...h.quang.slice(0, 3), 12, 16].forEach((q, j) => them(j * 0.09, 2, d.quat, 60 + goc + (q === 16 ? 12 + h.quang[1] : q), 0.4));
      // lướt ngũ cung dẫn vào đoạn mới
      if (d.luot && dau) [0, 2, 4, 7, 9, 12, 14].forEach((q, j) => them(j * 0.08, 1, 'gay', 67 + len + q, 0.28 + j * 0.03));
      if (d.rai && vao(2) && !het) {
        const nac = [...h.quang.slice(0, 3), 12];
        const mau = d.rai === 'song' ? [0, 1, 2, 3, 2, 1, 2, 1] : [0, 2, 3, 2];
        mau.forEach((k, j) => them(j * (4 / mau.length), 4 / mau.length, 'rai', 60 + goc + nac[k], j ? 0.8 : 1));
      }
      const tram = 36 + goc + (goc < 4 ? 12 : 0);
      if (d.tram === 'dai') them(0, 4, 'tram', tram, 1);
      if (d.tram === 'nhip') { them(0, 2, 'tram', tram, 1); them(2, 2, 'tram', tram + 7, 0.8); }
      // tiếng trầm đi từng phách, nốt cuối nhích nửa cung dẫn sang ô sau
      if (d.tram === 'di') [0, h.quang[1], 7, 11].forEach((q, j) => them(j, 1, 'tram', tram + q, j ? 0.75 : 1));
      // ô chuyển đoạn: ba nốt đi lên dẫn vào hợp âm đầu của đoạn sau
      if (sau && i === d.o.length - 1) {
        const toi = hopAm(sau.hopAm[0]);
        [0, 1, 2].forEach((n, j) => them(2.5 + j * 0.5, 0.5, 'rai', 60 + toi.goc + (sau.len || 0) + toi.quang[n], 0.6 + j * 0.2));
      }
      // kết: rải hợp âm cuối và để ngân
      if (het) {
        h.quang.slice(0, 3).forEach((q, j) => them(j * 0.25, 4, 'phim', 60 + goc + q, 0.6));
        them(0, 7, 'nen', 48 + goc, 1);
      }
      if (het) { /* ô cuối bỏ trống nhịp trống */ } else if (d.go === 'go') { them(1, 0.25, 'go', 72, 1); them(3, 0.25, 'go', 72, 0.7); them(3.5, 0.25, 'go', 76, 0.45); }
      if (d.go === 'lofi') { them(0, 0.3, 'trong', 36, 1); them(2.5, 0.3, 'trong', 36, 0.7); them(1, 0.2, 'choi', 0, 1); them(3, 0.2, 'choi', 0, 1); }
      if (d.go === 'jazz') [0, 1, 1.5, 2, 3, 3.5].forEach((b) => them(b, 0.1, 'choi', 0, b % 1 ? 0.35 : b % 2 ? 0.8 : 0.5));
      if (bai.mua && i % 2 === 0) them(0, 8, 'mua', 0, 1);
      if (bai.song && i % 2 === 0) them(0, 8, 'song', 0, 1);
      o0 += 1;
    });
  }
  // ba ô cuối chậm dần tới hơn một phần ba
  const moc = o0 * 4 - 12;
  const toiGiay = (b) => (b <= moc ? b : b + (0.35 * Math.min(b - moc, 12) ** 2) / 24 + 0.35 * Math.max(0, b - moc - 12)) * giay;
  // lệch nhau vài phần trăm giây cho giống người đàn; dùng số giả ngẫu nhiên để lần nào cũng như nhau
  let hat = 1;
  const lech = () => { hat = (hat * 16807) % 2147483647; return hat / 2147483647 - 0.5; };
  for (const e of ds) {
    const dau = toiGiay(e.t);
    e.dai = toiGiay(e.t + e.dai) - dau;
    e.t = ['trong', 'choi', 'go', 'song', 'mua'].includes(e.cu) ? dau : Math.max(0, dau + lech() * 0.022);
  }
  ds.sort((a, b) => a.t - b.t);
  return { ds, dai: toiGiay(o0 * 4) };

}

// Nhạc cụ: độ to, lên tiếng, tắt dần và các lớp âm [kiểu sóng, bội tần, tỉ lệ]
const CU = {
  sao: { to: 0.15, len: 0.12, ngan: 0.35, lop: [['sine', 1, 1], ['sine', 2, 0.06]], rung: 4.5 },
  chuong: { to: 0.11, len: 0.02, tat: 2.2, lop: [['sine', 1, 1], ['sine', 2, 0.1]] },
  phim: { to: 0.14, len: 0.025, tat: 2.6, lop: [['sine', 1, 1], ['triangle', 2, 0.08]] },
  gay: { to: 0.17, len: 0.015, tat: 1.4, lop: [['triangle', 1, 1], ['sine', 2, 0.1]], loc: 1800 },
  trai: { to: 0.07, len: 0.02, tat: 1.6, lop: [['triangle', 1, 1], ['sine', 2, 0.15]], loc: 1500 },
  rai: { to: 0.045, len: 0.02, tat: 1.3, lop: [['triangle', 1, 1]], loc: 1400 },
  nen: { to: 0.042, len: 0.9, ngan: 1.2, lop: [['triangle', 1, 0.7], ['sine', 1.004, 1]], loc: 1100 },
  tram: { to: 0.12, len: 0.06, ngan: 0.4, lop: [['sine', 1, 1], ['triangle', 2, 0.2]], loc: 700 },
  hop: { to: 0.1, len: 0.015, tat: 2.8, lop: [['sine', 1, 1], ['sine', 2, 0.12]] },
  go: { to: 0.03, len: 0.006, tat: 0.1, lop: [['sine', 1, 1]] },
};

// vị trí trái (-) phải (+) của từng nhạc cụ
const BEN = { sao: 0.08, chuong: 0.3, phim: -0.08, gay: -0.12, trai: -0.3, rai: 0.4, hop: 0.3, go: 0.35 };

// dựng đường âm thanh: tiếng khô và tiếng vang trộn lại
export function dungPhong(ctx, ra) {
  const vao = ctx.createGain();
  const vang = ctx.createConvolver();
  const n = Math.floor(ctx.sampleRate * 1.8);
  const xung = ctx.createBuffer(2, n, ctx.sampleRate);
  for (let c = 0; c < 2; c++) { const x = xung.getChannelData(c); for (let i = 0; i < n; i++) x[i] = (Math.random() * 2 - 1) * (1 - i / n) ** 3; }
  vang.buffer = xung;
  const uot = ctx.createGain();
  uot.gain.value = 0.28;
  // lọc bớt tiếng cao cho cả bản, kể cả tiếng vang
  const em = ctx.createBiquadFilter();
  em.type = 'lowpass';
  em.frequency.value = 3200;
  em.Q.value = 0.5;
  em.connect(ra);
  vao.connect(em);
  vao.connect(vang).connect(uot).connect(em);
  const on = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate);
  const y = on.getChannelData(0);
  for (let i = 0; i < y.length; i++) y[i] = Math.random() * 2 - 1;
  return { vao, on };
}

export function phat(ctx, phong, e, t) {
  const g = ctx.createGain();
  if (e.cu === 'song') {
    // sóng biển: tiếng ồn trầm dâng lên rồi rút
    const src = ctx.createBufferSource();
    src.buffer = phong.on;
    src.loop = true;
    const f = ctx.createBiquadFilter();
    f.type = 'lowpass';
    f.frequency.setValueAtTime(250, t);
    f.frequency.linearRampToValueAtTime(900, t + e.dai * 0.4);
    f.frequency.linearRampToValueAtTime(250, t + e.dai);
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(0.045, t + e.dai * 0.4);
    g.gain.linearRampToValueAtTime(0, t + e.dai);
    src.connect(f).connect(g).connect(phong.vao);
    src.start(t);
    src.stop(t + e.dai);
    return;
  }
  if (e.cu === 'mua' || e.cu === 'choi') {
    // tiếng mưa rơi đều và tiếng chổi quét trống: cùng làm từ tiếng ồn
    const mua = e.cu === 'mua';
    const src = ctx.createBufferSource();
    src.buffer = phong.on;
    src.loop = true;
    const f = ctx.createBiquadFilter();
    f.type = 'bandpass';
    f.frequency.value = mua ? 1200 : 2600;
    f.Q.value = 0.4;
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime((mua ? 0.014 : 0.02) * e.to, t + (mua ? 0.5 : 0.02));
    if (mua) g.gain.setValueAtTime(0.014, t + e.dai - 0.01);
    g.gain.linearRampToValueAtTime(0, t + e.dai + (mua ? 0.5 : 0));
    src.connect(f).connect(g).connect(phong.vao);
    src.start(t, Math.random());
    src.stop(t + e.dai + 0.6);
    return;
  }
  if (e.cu === 'trong') {
    const o = ctx.createOscillator();
    o.frequency.setValueAtTime(130, t);
    o.frequency.exponentialRampToValueAtTime(45, t + 0.12);
    g.gain.setValueAtTime(0.16 * e.to, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + 0.22);
    o.connect(g).connect(phong.vao);
    o.start(t);
    o.stop(t + 0.24);
    return;
  }
  const c = CU[e.cu];
  const to = c.to * e.to * Math.min(1, 2 ** (-(e.not - 72) / 18));
  const het = c.tat ? t + c.tat : t + e.dai + c.ngan;
  g.gain.setValueAtTime(0, t);
  g.gain.linearRampToValueAtTime(to, t + c.len);
  if (c.tat) g.gain.exponentialRampToValueAtTime(0.0005, het);
  else { g.gain.setValueAtTime(to, t + Math.max(c.len, e.dai * 0.85)); g.gain.linearRampToValueAtTime(0, het); }
  let dau = g;
  if (c.loc) {
    dau = ctx.createBiquadFilter();
    dau.type = 'lowpass';
    dau.frequency.value = c.loc;
    dau.connect(g);
  }
  if (ctx.createStereoPanner) {
    const ben = ctx.createStereoPanner();
    // hợp âm nền tỏa theo độ cao, nhạc cụ khác đứng một chỗ
    ben.pan.value = e.cu === 'nen' ? ((e.not % 5) - 2) * 0.22 : BEN[e.cu] || 0;
    g.connect(ben).connect(phong.vao);
  } else g.connect(phong.vao);
  const f = 440 * 2 ** ((e.not - 69) / 12);
  for (const [kieu, boi, phan] of c.lop) {
    const o = ctx.createOscillator();
    o.type = kieu;
    o.frequency.value = f * boi;
    const nho = ctx.createGain();
    nho.gain.value = phan;
    o.connect(nho).connect(dau);
    if (c.rung) {
      const lfo = ctx.createOscillator();
      const sau = ctx.createGain();
      lfo.frequency.value = c.rung;
      sau.gain.setValueAtTime(0, t);
      sau.gain.linearRampToValueAtTime(f * boi * 0.006, t + 0.5);
      lfo.connect(sau).connect(o.frequency);
      lfo.start(t);
      lfo.stop(het);
    }
    o.start(t);
    o.stop(het + 0.02);
  }
}

// ---- bộ phát ----
const to = (muc) => Math.max(0.0001, (Number(muc) / 50) * 0.6); // thanh kéo 0–100 ra độ to thật
let ctx;
let cong; // độ to chung
let phong; // đường âm của bài đang phát
let bai; // { i, ds, dai, goc, k }
let chon;
let tui = []; // các bài chưa phát trong lượt ngẫu nhiên này
// bốc ngẫu nhiên, hết lượt mới lặp lại
function boc(truoc) {
  if (!tui.length) tui = BAI.map((_, i) => i).filter((i) => i !== truoc);
  return tui.splice(Math.floor(Math.random() * tui.length), 1)[0];
}
let yen = 0; // lúc máy đọc xong gần nhất
let dangNghi = true;
let moiBat = true; // lần phát đầu sau khi vào app hoặc vừa bật nhạc
let muc; // mức độ to đang dùng
const LEN = 8; // số giây để nhạc to dần
let hen;

function mo(i) {
  phong?.ra.disconnect();
  const ra = ctx.createGain();
  ra.connect(cong);
  phong = { ...dungPhong(ctx, ra), ra };
  bai = { i, ...soan(BAI[i]), goc: ctx.currentTime + 0.3, k: 0 };
}

// phải im khi: đang mở thư gacha (có nhạc riêng), máy đang đọc, đang ở bài nghe IELTS, hoặc app bị khuất
function canIm() {
  const s = globalThis.speechSynthesis;
  if (s?.speaking || s?.pending) yen = Date.now();
  return document.hidden || !!document.querySelector('.mothu') || Date.now() - yen < 1500 || /^#\/(lr\/Listening\/\d+\/.|bo\/toeic-Nghe-|thi\/toeic)/.test(location.hash);
}

function nhip() {
  const im = canIm();
  if (im !== dangNghi) {
    dangNghi = im;
    const t = ctx.currentTime;
    cong.gain.cancelScheduledValues(t);
    if (im) {
      cong.gain.setTargetAtTime(0, t, 0.08);
      setTimeout(() => { if (dangNghi) ctx.suspend(); }, 400);
    } else {
      ctx.resume();
      muc = get('tonhac');
      if (moiBat) {
        // vào từ rất khẽ rồi to dần, không bật ra đột ngột
        moiBat = false;
        cong.gain.setValueAtTime(0.005, t);
        cong.gain.exponentialRampToValueAtTime(to(muc), t + LEN);
      } else cong.gain.setTargetAtTime(to(muc), t, 0.4);
    }
  }
  if (im) return;
  while (bai.k < bai.ds.length && bai.goc + bai.ds[bai.k].t < ctx.currentTime + 1.5) {
    const e = bai.ds[bai.k++];
    // máy bị chậm thì bỏ tiếng đã trễ, không dồn lại một lúc
    if (bai.goc + e.t > ctx.currentTime - 0.1) phat(ctx, phong, e, Math.max(ctx.currentTime, bai.goc + e.t));
  }
  if (ctx.currentTime > bai.goc + bai.dai + 5) mo(chon === 'lan' ? (bai.i + 1) % BAI.length : chon === 'ngau' ? boc(bai.i) : bai.i);
}

// gọi mỗi khi vẽ lại màn hình: bật, tắt, đổi bài, đổi độ to theo Cài đặt
export function sync() {
  if (get('nhac') !== 'bat') {
    if (!hen) return;
    clearInterval(hen);
    hen = 0;
    phong.ra.disconnect();
    phong = null;
    bai = null;
    dangNghi = true;
    moiBat = true;
    cong.gain.cancelScheduledValues(ctx.currentTime);
    cong.gain.value = 0;
    ctx.suspend();
    return;
  }
  // trình duyệt chỉ cho phát sau khi người dùng đã chạm vào trang
  if (navigator.userActivation && !navigator.userActivation.hasBeenActive) return;
  try {
    if (!ctx) {
      ctx = new AudioContext();
      const nen = ctx.createDynamicsCompressor();
      nen.connect(ctx.destination);
      cong = ctx.createGain();
      cong.gain.value = 0;
      cong.connect(nen);
    }
    const moi = get('nhacbai');
    if (!bai || moi !== chon) {
      chon = moi;
      const i = moi === 'ngau' ? boc(bai?.i) : BAI.findIndex((b) => b.id === moi);
      ctx.resume();
      mo(Math.max(0, i));
      dangNghi = true;
    }
    if (!dangNghi && muc !== get('tonhac')) {
      muc = get('tonhac');
      cong.gain.cancelScheduledValues(ctx.currentTime);
      cong.gain.setTargetAtTime(to(muc), ctx.currentTime, 0.1);
    }
    if (!hen) hen = setInterval(nhip, 200);
    nhip();
  } catch { /* máy không phát được tiếng */ }
}

globalThis.document?.addEventListener('click', () => { if (!hen) sync(); });
globalThis.document?.addEventListener('visibilitychange', () => { if (hen) nhip(); });
