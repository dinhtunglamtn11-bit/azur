// Bộ phát nhạc: đọc bản nhạc trong nhac-thongtin.js, tổng hợp sẵn cả bài vào bộ nhớ rồi lặp liền mạch (nhẹ máy khi chơi).
import { BAI_NHAC } from './nhac-thongtin.js';

const HZ = (m) => 440 * 2 ** ((m - 69) / 12);
const TAN = 22050; // tần số lấy mẫu, đủ cho nhạc kiểu máy chơi game cũ

// ---- đọc bản nhạc thành danh sách nốt: { t: bước bắt đầu, dai: số bước, m: số MIDI } ----
export function docGiaiDieu(bai, doan) {
  const ra = []; let t = 0, cuoi = null;
  for (const o of bai[doan].split('|')) {
    const b = o.trim().split(/\s+/);
    if (b.length !== bai.nhip) throw new Error(`${bai.ma} ${doan}: ô nhịp "${o.trim()}" có ${b.length} bước, cần ${bai.nhip}`);
    for (const x of b) {
      if (x === '-') { if (cuoi) cuoi.dai++; } else if (x === '.') cuoi = null;
      else {
        const k = +x[0] - 1; if (!(k >= 0 && k < bai.thang.length)) throw new Error(`${bai.ma} ${doan}: nốt lạ ${x}`);
        const quang = (x.match(/'/g) ?? []).length - (x.match(/,/g) ?? []).length;
        cuoi = { t, dai: 1, m: bai.goc + bai.thang[k] + 12 * quang }; ra.push(cuoi);
      }
      t++;
    }
  }
  return ra;
}
export function docHopAm(bai, doan) {
  return bai['h' + doan].split(' ').map((h) => { const r = parseInt(h, 10), k = h.slice(-1); return { goc: r, not: [0, k === 'M' ? 4 : 3, 7].map((x) => r + x) }; });
}

// ---- tổng hợp âm bằng tính toán trực tiếp: mỗi nốt được cộng thẳng vào mảng mẫu, cả bài dựng xong trong khoảng 0,1 giây ----
const VI = 2 * Math.PI, BANG = 2048, khoBang = new Map();
// một chu kì sóng, chỉ giữ các hài dưới ngưỡng nên không rít; loc = tần số làm tối tiếng
function bangSong(kieu, f, loc) {
  const so = Math.max(1, Math.min(40, Math.floor(TAN * .45 / f))), khoa = `${kieu}:${so}:${loc ? Math.round(12 * Math.log2(loc / f)) : 'x'}`;
  if (!khoBang.has(khoa)) {
    const b = new Float32Array(BANG + 1);
    for (let k = 1; k <= so; k++) {
      let a = kieu === 'sine' ? (k === 1 ? 1 : 0) : kieu === 'saw' ? .64 / k : k % 2 === 0 ? 0 : kieu === 'square' ? 1.27 / k : (k % 4 === 1 ? .81 : -.81) / (k * k);
      if (!a) continue; if (loc) a /= 1 + (k * f / loc) ** 2;
      for (let i = 0; i <= BANG; i++) b[i] += a * Math.sin(VI * k * i / BANG);
    }
    khoBang.set(khoa, b);
  }
  return khoBang.get(khoa);
}
// am: ngân đều rồi tắt;  gay: gảy rồi tắt dần
function am(ra, kieu, f, t, dai, to, { vao = .01, tat = .08, loc = 0, lech = 0, rung = 0 } = {}) {
  const b = bangSong(kieu, f, loc), i0 = Math.floor(t * TAN), n = Math.min(ra.length - i0, Math.ceil((dai + tat) * TAN)), nV = vao * TAN, nD = Math.max(nV, dai * TAN), nT = tat * TAN, buoc = f * 2 ** (lech / 1200) * BANG / TAN; let p = 0;
  for (let i = 0; i < n; i++) { const e = i < nV ? i / nV : i < nD ? 1 : Math.max(0, 1 - (i - nD) / nT); ra[i0 + i] += b[p | 0] * to * e; p += rung && i > TAN * .3 ? buoc * (1 + rung * Math.min(1, (i / TAN - .3) * 3) * Math.sin(VI * 5.2 * i / TAN)) : buoc; if (p >= BANG) p -= BANG; }
}
function gay(ra, kieu, f, t, dai, to, loc = 0) {
  const b = bangSong(kieu, f, loc), i0 = Math.floor(t * TAN), n = Math.min(ra.length - i0, Math.ceil(dai * TAN)), buoc = f * BANG / TAN, giam = Math.exp(-6.2 / (dai * TAN)), nV = .005 * TAN; let p = 0, e = to;
  for (let i = 0; i < n; i++) { ra[i0 + i] += b[p | 0] * e * (i < nV ? i / nV : 1); e *= giam; p += buoc; while (p >= BANG) p -= BANG; }
}
const DAN = {
  sao(r, f, t, d) { am(r, 'triangle', f, t, d * .95, .3, { vao: .035, tat: .07, rung: d > .5 ? .008 : 0 }); am(r, 'sine', f * 2, t, d * .9, .05, { vao: .05 }); }, // sáo
  tranh(r, f, t, d) { gay(r, 'triangle', f, t, Math.max(.7, d * 1.3), .34); gay(r, 'saw', f, t, .22, .07, 2200); gay(r, 'sine', f * 3, t, .12, .05); }, // đàn tranh
  chuong(r, f, t, d) { gay(r, 'sine', f, t, Math.max(1.3, d * 1.6), .3); gay(r, 'sine', f * 2.76, t, .5, .06); gay(r, 'sine', f * 5.4, t, .16, .025); }, // chuông
  phong(r, f, t, d) { for (const l of [-7, 6]) am(r, 'saw', f, t, d * .92, .1, { vao: .03, tat: .06, loc: 1900, lech: l }); am(r, 'square', f, t, d * .92, .035, { vao: .03, loc: 1500 }); }, // phong cầm
  xung(r, f, t, d) { am(r, 'square', f, t, d * .86, .11, { vao: .006, tat: .04, loc: 3200 }); am(r, 'square', f, t, d * .8, .05, { vao: .006, tat: .04, loc: 2600, lech: 9 }); }, // sóng vuông kiểu máy chơi game
};
// bộ gõ: dựng mẫu một lần rồi chép
const khoGo = {};
function mauGo(x) {
  if (khoGo[x]) return khoGo[x];
  const lam = (giay, f) => { const b = new Float32Array(Math.ceil(giay * TAN)); f(b); return b; }; let g = 7; const xi = () => (g = (g * 16807) % 2147483647) / 1073741823 - 1;
  const bum = (b, f0, f1, dai, to) => { let p = 0; for (let i = 0; i < b.length && i < dai * TAN; i++) { const u = i / (dai * TAN), f = f0 * (f1 / f0) ** Math.min(1, u / .6); p += VI * f / TAN; b[i] += Math.sin(p) * to * Math.exp(-6 * u) * Math.min(1, i / 20); } };
  // tiếng xì lọc đơn giản: cao = giữ phần gắt, thấp = giữ phần trầm
  const nhieu = (b, dai, to, cao) => { let a = 0, a2 = 0; for (let i = 0; i < b.length && i < dai * TAN; i++) { const v = xi(); a += (v - a) * (cao ? .5 : .12); a2 += (a - a2) * .3; b[i] += (cao ? v - a : a - a2 * .5) * to * Math.exp(-6 * i / (dai * TAN)); } };
  return (khoGo[x] = {
    k: () => lam(.2, (b) => bum(b, 130, 46, .2, .5)), s: () => lam(.14, (b) => { nhieu(b, .13, .2, true); nhieu(b, .1, .3, false); bum(b, 210, 150, .08, .12); }), h: () => lam(.05, (b) => nhieu(b, .045, .1, true)), m: () => lam(.06, (b) => bum(b, 920, 760, .06, .14)),
    T: () => lam(.42, (b) => { bum(b, 95, 52, .42, .5); nhieu(b, .05, .3, false); }), t: () => lam(.1, (b) => bum(b, 340, 240, .1, .18)), c: () => lam(.5, (b) => gay(b, 'sine', 2350, 0, .5, .035)),
  }[x] ?? (() => new Float32Array(1)))();
}
const go = (ra, x, t) => { const m = mauGo(x), i0 = Math.floor(t * TAN); for (let i = 0; i < m.length && i0 + i < ra.length; i++) ra[i0 + i] += m[i] * TO_GO; };
// mỗi chữ là một bước; hai mẫu thay nhau từng ô nhịp. k trống cái, s trống con, h chũm chọe, m mõ, T trống đại, t mặt trống nhỏ
const TRONG = {
  khong: null,
  nhe: { 8: ['k...h...', 'k...h.h.'], 6: ['k..h..', 'k..h.h'] },
  mo: { 8: ['k..m..m.', 'k..m.mm.'], 6: ['k..m..', 'k.mm..'] },
  janggu: { 6: ['T..t.t', 'T.tt..'], 8: ['T..t..t.', 'T.t.t...'] },
  hanh: { 6: ['k.hs.h', 'k.hs.h'], 8: ['k.h.s.h.', 'k.h.s.hh'] },
  van: { 6: ['k.h.h.', 'k.h.h.'], 8: ['k.h.h.h.', 'k.h.h.h.'] },
  vua: { 8: ['k.h.s.h.', 'k.hks.h.'], 6: ['k.hs.h', 'k.hs.h'] },
  manh: { 8: ['T.hks.hk', 'T.hks.sk'], 6: ['T.hs.k', 'T.hs.s'] },
};
const TO_DEM = 1.9, TO_GO = 1.7; // độ to của bè đệm và bộ gõ so với giai điệu
const DUOI = 2.5; // giây, phần vang sau nốt cuối

// dựng một đoạn (8 ô) kèm đuôi vang
function* dungDoan(bai, doan) {
  const b = bai.buoc / 1000, N = bai.nhip, hop = docHopAm(bai, doan), dai = hop.length * N * b, ra = new Float32Array(Math.ceil((dai + DUOI) * TAN)), chinh = new Float32Array(ra.length);
  for (const n of docGiaiDieu(bai, doan)) { DAN[bai.dan](chinh, HZ(n.m), n.t * b, n.dai * b); yield; }
  // tiếng vang của giai điệu
  const tre = Math.round(b * 3 * TAN), uot = bai.dem === 'nen' || bai.dan === 'chuong' ? .34 : .2, vang = new Float32Array(ra.length);
  for (let i = 0; i < ra.length; i++) { if (i >= tre) vang[i] = chinh[i - tre] + vang[i - tre] * .28; ra[i] = chinh[i] + vang[i] * uot; }
  yield;
  for (const [o, h] of hop.entries()) {
    const tO = o * N * b, hai = (x) => { let m = bai.goc + x; while (m > 66) m -= 12; while (m < 55) m += 12; return m; }, tram = (x) => { let m = bai.goc + x; while (m > 47) m -= 12; while (m < 36) m += 12; return m; };
    const [a1, a2, a3] = h.not.map(hai).sort((x, y) => x - y), T1 = tram(h.goc), T5 = tram(h.goc + 7);
    // bè đệm: rai = rải đều, thua = rải thưa, nen = ngân dài, van = điệu van, nay = nhấn nảy
    if (bai.dem === 'rai') (N === 8 ? [a1, a2, a3, a2, a1 + 12, a3, a2, a3] : [a1, a2, a3, a1 + 12, a3, a2]).forEach((x, i) => gay(ra, 'triangle', HZ(x), tO + i * b, b * 1.9, .1 * TO_DEM));
    else if (bai.dem === 'thua') [[0, a1], [2, a2], [N === 8 ? 4 : 3, a3], [N - 2, a2]].forEach(([i, x]) => gay(ra, 'triangle', HZ(x), tO + i * b, b * 2.6, .1 * TO_DEM));
    else if (bai.dem === 'nen') for (const x of [a1, a2, a3]) am(ra, 'triangle', HZ(x), tO, N * b * .96, .055 * TO_DEM, { vao: .25, tat: .25, loc: 1100 });
    else if (bai.dem === 'van') { for (const i of N === 6 ? [2, 4] : [2, 4, 6]) for (const x of [a1, a2, a3]) am(ra, 'triangle', HZ(x), tO + i * b, b * .8, .06 * TO_DEM, { tat: .05 }); }
    else if (bai.dem === 'nay') { for (const i of N === 8 ? [2, 3, 6, 7] : [2, 5]) for (const x of [a1, a2, a3]) am(ra, 'square', HZ(x), tO + i * b, b * .45, .022 * TO_DEM, { vao: .004, tat: .03, loc: 1800 }); }
    // bè trầm: thêm quãng tám để loa điện thoại vẫn nghe được
    const day = (i, m, d, to = .3) => { am(ra, 'triangle', HZ(m), tO + i * b, d * b, to, { vao: .012, tat: .05 }); am(ra, 'sine', HZ(m + 12), tO + i * b, d * b * .6, to * .22, { vao: .012 }); };
    if (bai.tram === 'thong') { day(0, T1, N === 8 ? 3.6 : 2.7); day(N === 8 ? 4 : 3, T5, N === 8 ? 3.4 : 2.5, .22); }
    else if (bai.tram === 'nhay') { const g = N === 8 ? 2 : 3; for (let i = 0; i < N; i += g) day(i, (i / g) % 2 ? T5 : T1, g * .7); }
    else if (bai.tram === 'van') day(0, o % 2 ? T5 : T1, 1.8);
    else if (bai.tram === 'don') for (let i = 0; i < N; i++) day(i, i % 4 === 3 ? T5 : T1, .72, i % 2 ? .19 : .28);
    const mau = TRONG[bai.trong]?.[N]; if (mau) [...mau[(o + (o === 7 ? 1 : 0)) % 2]].forEach((x, i) => { if (x !== '.') go(ra, x, tO + i * b); });
    yield;
  }
  return { ra, dai };
}
export function doDai(bai) { return [...bai.thuTu].reduce((s, d) => s + bai['h' + d].split(' ').length * bai.nhip, 0) * bai.buoc / 1000; }

// ghép các đoạn thành bài; đuôi vang được gập về đầu để chỗ nối vòng lặp không hụt; đưa mọi bài về cùng độ to
export function dungBai(ma) { const g = dungDan(ma); let r = g.next(); while (!r.done) r = g.next(); return r.value; }
// bản dựng từng ít một: nhường máy sau mỗi `muc` ms để màn hình không đứng; trả null nếu `con()` sai (đã đổi bài)
async function dungNen(ma, con, muc = 8) {
  const g = dungDan(ma); let t = performance.now();
  for (;;) { const r = g.next(); if (r.done) return r.value; if (performance.now() - t > muc) { await new Promise((ok) => setTimeout(ok, 0)); if (!con()) return null; t = performance.now(); } }
}
function* dungDan(ma) {
  const bai = BAI_NHAC.find((x) => x.ma === ma); if (!bai) return null;
  const doan = {}; for (const d of new Set(bai.thuTu)) doan[d] = yield* dungDoan(bai, d);
  const lap = bai.lap !== false, tong = doDai(bai), n = Math.round((tong + (lap ? 0 : DUOI)) * TAN), ra = new Float32Array(n); let t = 0;
  for (const d of bai.thuTu) { const x = doan[d].ra, i0 = Math.round(t * TAN); for (let i = 0; i < x.length; i++) { const k = i0 + i; if (k < n) ra[k] += x[i]; else if (lap) ra[k - n] += x[i]; } t += doan[d].dai; yield; }
  let s = 0, dinh = 0; for (const x of ra) { s += x * x; const a = Math.abs(x); if (a > dinh) dinh = a; }
  yield;
  const he = Math.min(.13 / Math.sqrt(s / n), .9 / dinh); for (let i = 0; i < n; i++) ra[i] *= he;
  return { mau: ra, tan: TAN, lap };
}

// ---- máy phát ----
export function taoMayPhat() {
  let ac = null, gN = null, gT = null, dang = null, muon = null, luotTai = 0, dangTai = null, to = { nhac: .5, tieng: .7 };
  const kho = new Map();
  const mo = () => {
    if (!ac) { const A = window.AudioContext || window.webkitAudioContext; if (!A) return null; ac = new A(); gN = ac.createGain(); gT = ac.createGain(); gN.gain.value = to.nhac; gT.gain.value = to.tieng; gN.connect(ac.destination); gT.connect(ac.destination); }
    return ac;
  };
  const tat = (x, giay = .7) => { if (!x) return; const t = ac.currentTime; x.g.gain.cancelScheduledValues(t); x.g.gain.setValueAtTime(x.g.gain.value, t); x.g.gain.linearRampToValueAtTime(0, t + giay); try { x.n.stop(t + giay + .05); } catch { /* đã dừng */ } };
  async function phat(ma) {
    muon = ma; if (!ac || ac.state !== 'running' || dangTai === ma) return; // đang dựng dở đúng bài này thì chờ, không dựng lại từ đầu
    if (dang && dang.ma === ma) { luotTai++; dangTai = null; return; } // quay về bài đang phát: bỏ bài đang dựng dở
    if (!ma || to.nhac <= 0) { luotTai++; dangTai = null; tat(dang); dang = null; return; }
    const luot = ++luotTai; dangTai = ma;
    try {
      if (!kho.has(ma)) { await new Promise((ok) => setTimeout(ok, 30)); const b = await dungNen(ma, () => luot === luotTai); if (!b) return; const buf = ac.createBuffer(1, b.mau.length, b.tan); buf.copyToChannel(b.mau, 0); kho.set(ma, { buf, lap: b.lap }); if (kho.size > 6) kho.delete([...kho.keys()].find((k) => k !== ma && k !== 'sanh')); }
      if (luot !== luotTai || muon !== ma) return;
      const { buf, lap } = kho.get(ma), n = ac.createBufferSource(), g = ac.createGain(), t = ac.currentTime;
      n.buffer = buf; n.loop = lap; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(1, t + (lap ? .8 : .05)); n.connect(g); g.connect(gN); n.start(t);
      tat(dang); dang = { ma, n, g };
    } catch (e) { console.warn('không phát được nhạc', e); } finally { if (luot === luotTai) dangTai = null; }
  }
  return {
    phat,
    // gọi khi người chơi chạm lần đầu: trình duyệt chỉ cho phát tiếng sau đó
    async danhThuc() { if (!mo()) return; if (ac.state !== 'running') { try { await ac.resume(); } catch { return; } } if (muon && !dang) phat(muon); },
    ngu(an) { if (!ac) return; if (an) ac.suspend(); else ac.resume().then(() => { if (muon && !dang) phat(muon); }); },
    datTo(loai, v) { to[loai] = v; if (!ac) return; const g = loai === 'nhac' ? gN : gT; g.gain.setTargetAtTime(v, ac.currentTime, .05); if (loai === 'nhac') { if (v <= 0) { tat(dang, .2); dang = null; } else if (muon && !dang) phat(muon); } },
    get ac() { return ac; }, get ngoRa() { return gT; }, get dangPhat() { return dang?.ma ?? null; }, get muon() { return muon; },
  };
}
