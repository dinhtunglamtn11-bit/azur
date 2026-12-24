// Nước động trong lịch ở Sảnh: gợn sóng khi máy đứng yên, nghiêng máy thì nước dồn về phía thấp.
// Mỗi ô ngày có học là một khung vẽ nhỏ; mực nước theo lượng học ngày đó.

// [tên, màu mặt nước, màu đáy, màu viền sóng]; trên và đáy giống nhau là nước một màu
export const MAU = [
  ['Xanh biển', '#3b6f86', '#3b6f86', '#8cc3d3'],
  ['Đại dương', '#59cfd0', '#1d4e89', '#c2f4f1'],
  ['Ngọc lục', '#8be3a8', '#0f6b5f', '#d9ffe6'],
  ['Hoàng hôn', '#ffc36b', '#b0386b', '#ffe6bf'],
  ['Tím mộng', '#c3a3ff', '#46307f', '#eadfff'],
  ['Anh đào', '#ffb0cb', '#a23a78', '#ffe0ec'],
  ['Cầu vồng', '#ffd166', '#3a6fd8', '#ffffff'],
];
const GIUA = { 'Cầu vồng': ['#ef6f8e', '#8a63d2'] };
const MUC = { muc1: 0.28, muc2: 0.48, muc3: 0.68, muc4: 0.86 };
const KHOA = 'azur.nuoc';

const nho = () => { try { return JSON.parse(localStorage.getItem(KHOA)) || {}; } catch { return {}; } };
const ghi = (v) => { try { localStorage.setItem(KHOA, JSON.stringify({ ...nho(), ...v })); } catch { /* dùng tạm */ } };

// Độ dốc mặt nước từ cảm biến trọng lực; góc là hướng xoay màn hình. Dương: nước dâng bên phải.
export function doDoc(g, goc = 0) {
  const ngang = { 0: g.x, 90: -g.y, 180: -g.x, 270: g.y }[((goc % 360) + 360) % 360] ?? g.x;
  return Math.max(-0.55, Math.min(0.55, -(ngang || 0) / 9.8));
}

const GIOT = '<path d="M12 3c4 5 6 8 6 11a6 6 0 0 1-12 0c0-3 2-6 6-11z"/>';
const DUNG = '<path d="M8 5v14M16 5v14"/>';
const CHAY = '<path d="M7 5l12 7-12 7z"/>';
export const nutNuoc = `<span class="nuoc-nut">
  <button type="button" class="chip" data-nuoc="mau"><svg viewBox="0 0 24 24" aria-hidden="true">${GIOT}</svg></button>
  <button type="button" class="chip" data-nuoc="dung"><svg viewBox="0 0 24 24" aria-hidden="true"></svg></button></span>`;

export function batNuoc(the) {
  if (!the) return;
  const o = [...the.querySelectorAll('.route li.hoc')].map((li) => {
    const cv = document.createElement('canvas');
    cv.className = 'nuoc';
    cv.setAttribute('aria-hidden', 'true');
    li.prepend(cv);
    const muc = MUC[[...li.classList].find((c) => MUC[c])] || 0.28;
    return { cv, muc, pha: Math.random() * 6 };
  });
  const lich = the.querySelector('.route');
  if (o.length) lich.classList.add('co-nuoc');

  const luu = nho();
  let mau = MAU[luu.mau] ? luu.mau : 0;
  // máy hoặc app đang giảm chuyển động thì mặc định đứng yên; bạn bấm chạy thì theo bạn
  let dung = luu.dung ?? (document.documentElement.dataset.motion === 'tat' || Boolean(globalThis.matchMedia?.('(prefers-reduced-motion: reduce)').matches));
  let dich = 0; let doc = 0; let van = 0; let truoc = 0; let khung = 0; let thay = true; let nghe = false;

  const nghieng = (e) => {
    const g = e.accelerationIncludingGravity;
    if (g && g.x != null) dich = doDoc(g, screen.orientation?.angle || 0);
  };
  const dangNghe = (on) => {
    if (on === nghe) return;
    nghe = on;
    globalThis[on ? 'addEventListener' : 'removeEventListener']('devicemotion', nghieng);
  };

  const veMot = (x, t) => {
    const { cv } = x;
    const w = cv.clientWidth; const h = cv.clientHeight;
    if (!w || !h) return;
    const ti = Math.min(2, globalThis.devicePixelRatio || 1);
    if (cv.width !== Math.round(w * ti)) { cv.width = Math.round(w * ti); cv.height = Math.round(h * ti); }
    const c = cv.getContext('2d');
    c.setTransform(ti, 0, 0, ti, 0, 0);
    c.clearRect(0, 0, w, h);
    const [ten, tren, day, vien] = MAU[mau];
    const nen = h * (1 - x.muc);
    const song = dung ? 0 : 1.6 + Math.min(4, Math.abs(van) * 90);
    const y = (px) => nen - (dung ? 0 : doc) * (px - w / 2)
      + song * Math.sin(px / 17 + t * 2.1 + x.pha) + song * 0.5 * Math.sin(px / 9 - t * 1.4 + x.pha * 2);
    const to = c.createLinearGradient(0, Math.max(0, nen - 4), 0, h);
    to.addColorStop(0, tren);
    (GIUA[ten] || []).forEach((m, i) => to.addColorStop((i + 1) / 3, m));
    to.addColorStop(1, day);
    c.beginPath();
    c.moveTo(0, h);
    for (let px = 0; px < w; px += 4) c.lineTo(px, y(px));
    c.lineTo(w, y(w));
    c.lineTo(w, h);
    c.closePath();
    c.fillStyle = to;
    c.globalAlpha = 0.92;
    c.fill();
    c.globalAlpha = 1;
    c.beginPath();
    c.moveTo(0, y(0));
    for (let px = 4; px < w; px += 4) c.lineTo(px, y(px));
    c.lineTo(w, y(w));
    c.strokeStyle = vien;
    c.lineWidth = 1.5;
    c.stroke();
  };
  const ve = (t) => o.forEach((x) => veMot(x, t));

  const lap = (ms) => {
    khung = 0;
    if (!the.isConnected) { dangNghe(false); return; }
    if (dung) return;
    // 30 hình mỗi giây là đủ mượt, đỡ tốn pin
    if (thay && ms - truoc > 32) {
      truoc = ms;
      // lò xo: nước sánh qua lại rồi mới lắng
      van = (van + (dich - doc) * 0.06) * 0.9;
      doc += van;
      ve(ms / 1000);
    }
    khung = requestAnimationFrame(lap);
  };
  const chay = () => {
    dangNghe(!dung && o.length > 0);
    if (dung) { cancelAnimationFrame(khung); khung = 0; ve(0); } else if (!khung) khung = requestAnimationFrame(lap);
  };

  const nutMau = the.querySelector('[data-nuoc="mau"]');
  const nutDung = the.querySelector('[data-nuoc="dung"]');
  const nhan = () => {
    const [ten, tren, day] = MAU[mau];
    nutMau.style.setProperty('--mau-tren', tren);
    nutMau.style.setProperty('--mau-day', day);
    nutMau.title = `Màu nước: ${ten}. Bấm để đổi`;
    nutMau.setAttribute('aria-label', nutMau.title);
    nutDung.querySelector('svg').innerHTML = dung ? CHAY : DUNG;
    nutDung.title = dung ? 'Cho nước chuyển động' : 'Dừng chuyển động';
    nutDung.setAttribute('aria-label', nutDung.title);
    nutDung.setAttribute('aria-pressed', String(dung));
  };
  nutMau?.addEventListener('click', () => { mau = (mau + 1) % MAU.length; ghi({ mau }); nhan(); if (dung) ve(0); });
  nutDung?.addEventListener('click', () => { dung = !dung; ghi({ dung }); nhan(); chay(); });
  if (nutMau && nutDung) nhan();

  // lịch khuất khỏi màn hình thì thôi vẽ
  if (globalThis.IntersectionObserver) new IntersectionObserver((e) => { thay = e[e.length - 1].isIntersecting; }).observe(lich);
  if (globalThis.ResizeObserver) new ResizeObserver(() => { if (dung) ve(0); }).observe(lich);
  ve(0);
  chay();
}
