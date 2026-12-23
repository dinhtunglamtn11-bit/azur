// Vẽ lộ trình uốn lượn: mỗi chặng là một nút trên đường, đi từ trên xuống.
import { esc } from './md.js';

const LUON = [28, 16, 28, 40];

// chặng: { href, glyph, name, note, cls, x, attrs }; không có href là còn khóa
export function road(stops) {
  let k = 0;
  const at = stops.map((s) => s.x ?? LUON[k++ % 4]);
  return `<ol class="path road">${stops.map((s, i) => {
    const x = at[i]; const to = at[i + 1];
    const cls = [s.cls, s.href ? '' : 'locked', x > 50 ? 'flip' : ''].filter(Boolean).join(' ');
    const tag = s.href ? 'a' : 'span';
    return `<li class="${cls}" style="--x:${x}%">
      ${to === undefined ? '' : `<svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path d="M${x} 0 C${x} 55 ${to} 45 ${to} 100"/></svg>`}
      <${tag} class="node"${s.href ? ` href="${s.href}"` : ' aria-disabled="true"'}${s.attrs || ''}><span class="dot" aria-hidden="true">${s.glyph}</span><span class="label"><b>${esc(s.name)}</b><small>${esc(s.note)}</small></span></${tag}></li>`;
  }).join('')}</ol>`;
}
