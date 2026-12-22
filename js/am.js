// Tiếng "bíp" 8-bit tạo bằng máy, không cần file âm thanh.
import { get } from './caidat.js';

let ctx;
export function beep(notes = [660, 990]) {
  if (get('sound') !== 'bat') return;
  try {
    ctx ||= new AudioContext();
    ctx.resume();
    notes.forEach((f, i) => {
      const o = ctx.createOscillator();
      const g = ctx.createGain();
      const t = ctx.currentTime + i * 0.05;
      o.type = 'square';
      o.frequency.value = f;
      g.gain.setValueAtTime(0.04, t);
      g.gain.exponentialRampToValueAtTime(0.001, t + 0.07);
      o.connect(g).connect(ctx.destination);
      o.start(t);
      o.stop(t + 0.08);
    });
  } catch { /* máy không phát được tiếng */ }
}
