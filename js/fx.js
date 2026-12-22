// Hiệu ứng: mảnh pixel bắn ra, biển báo chuỗi đúng.
import { get } from './caidat.js';
import { beep } from './am.js';

const still = () => get('motion') !== 'bat' || matchMedia('(prefers-reduced-motion:reduce)').matches;
const COLORS = ['#ffd447', '#e8573f', '#57b84a', '#4aa3df', '#f08ac0'];

export function burst(anchor, count = 20) {
  if (!anchor || still()) return;
  const r = anchor.getBoundingClientRect();
  const layer = document.createElement('div');
  layer.className = 'burst';
  layer.style.left = `${r.left + r.width / 2}px`;
  layer.style.top = `${Math.min(innerHeight - 40, Math.max(40, r.top + r.height / 2))}px`;
  for (let i = 0; i < count; i++) {
    const p = document.createElement('i');
    const a = Math.random() * Math.PI * 2;
    const d = 50 + Math.random() * 110;
    p.style.cssText = `--x:${Math.cos(a) * d}px;--y:${Math.sin(a) * d - 40}px;background:${COLORS[i % COLORS.length]};animation-delay:${Math.random() * 80}ms`;
    layer.append(p);
  }
  document.body.append(layer);
  setTimeout(() => layer.remove(), 1000);
}

export function banner(text) {
  beep([523, 659, 784, 1047, 784, 1047]);
  const el = document.createElement('div');
  el.className = 'banner';
  el.setAttribute('role', 'status');
  el.textContent = `★ ${text} ★`;
  document.body.append(el);
  setTimeout(() => el.remove(), 1700);
}
