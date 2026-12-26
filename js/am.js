// Tiếng chuông nhỏ tạo bằng máy, không cần file âm thanh.
import { heSo } from './caidat.js';

let ctx;
export function beep(notes = [660, 990], loai = 'todap') {
  const he = heSo(loai);
  if (!he) return;
  try {
    ctx ||= new AudioContext();
    ctx.resume();
    // nốt quá trầm (tiếng báo sai) loa điện thoại không phát nổi: đẩy lên một quãng tám, to hơn chút
    const tram = notes.some((f) => f < 250);
    notes.forEach((f, i) => {
      const o = ctx.createOscillator();
      const g = ctx.createGain();
      const t = ctx.currentTime + 0.02 + i * (tram ? 0.1 : 0.05);
      o.type = 'sine';
      o.frequency.value = tram ? f * 2 : f * 0.75;
      g.gain.setValueAtTime(0.0001, t);
      g.gain.linearRampToValueAtTime((tram ? 0.065 : 0.035) * he, t + 0.012);
      g.gain.exponentialRampToValueAtTime(0.001, t + 0.15);
      o.connect(g).connect(ctx.destination);
      o.start(t);
      o.stop(t + 0.17);
    });
  } catch { /* máy không phát được tiếng */ }
}
