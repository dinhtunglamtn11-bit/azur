// Tranh chuyển động của thẻ 6 sao, mỗi châu một kỳ quan. Đưa mã thẻ, trả cảnh cho live().
import { ve as a } from './the-sao6-a.js';
import { ve as u } from './the-sao6-u.js';
import { ve as p } from './the-sao6-p.js';
import { ve as m } from './the-sao6-m.js';
import { ve as d } from './the-sao6-d.js';

const VE = { a6: a, u6: u, p6: p, m6: m, d6: d };
export const veKyQuan = (id) => VE[id]();

// thẻ 6 sao dạng một canvas, gọi ve(giây) để cử động: dùng trong màn mở thư
export function theDong(id) {
  const d = veKyQuan(id);
  const cv = document.createElement('canvas');
  cv.width = d.w; cv.height = d.h;
  const g = cv.getContext('2d');
  const ve = (t) => { g.drawImage(d.back, 0, 0); d.under(g, t); g.drawImage(d.layer, 0, 0); d.over(g, t); };
  ve(1);
  return { cv, ve };
}
