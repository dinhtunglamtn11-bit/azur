// Hiệu ứng pixel từ bộ pixelfx (MIT, xem pixelfx/LICENSE). Đây là module nên nạp sau các file khác;
// game gọi qua window.HieuUng, chưa nạp xong thì dùng hiệu ứng cũ.
import { createFrame, clearFrame, createFx, composite } from './pixelfx/core/index.js';
import * as chem from './pixelfx/fx/melee/sword-slash.js';
import * as bo from './pixelfx/fx/melee/heavy-cleave.js';
import * as trung from './pixelfx/fx/impacts/hit-spark.js';
import * as chiMang from './pixelfx/fx/impacts/crit-hit.js';
import * as dongDat from './pixelfx/fx/impacts/ground-slam.js';
import * as tan from './pixelfx/fx/spawn/poof.js';
import * as dam from './pixelfx/fx/melee/thrust.js';
import * as bua from './pixelfx/fx/melee/hammer-smash.js';
import * as thienThach from './pixelfx/fx/fire/meteor.js';
import * as bangNo from './pixelfx/fx/ice/frost-nova.js';
import * as setDanh from './pixelfx/fx/lightning/lightning-strike.js';
import * as mayDoc from './pixelfx/fx/nature/poison-cloud.js';

import moi from './fx-moi/index.js';
const MUC = ['#241a70', '#3b34a0', '#5a52d0', '#8a84f0', '#bcb8ff', '#e8e8ff', '#ffffff'];
const LOAI = {
  // truoc: bỏ đoạn lấy đà của hiệu ứng (nhân vật đã tự vung), để nó chạm đúng lúc đòn chạm
  chem: { mod: chem, o: { palette: MUC }, truoc: 0.035 },
  bo: { mod: bo, o: {}, truoc: 0.32 },
  trung: { mod: trung, o: {} },
  chiMang: { mod: chiMang, o: {} },
  dongDat: { mod: dongDat, o: {}, mo: 0.65 },  // mờ bớt để còn thấy trùm
  tan: { mod: tan, o: { palette: ['#0b0816', '#241a44', '#45357a', '#7a62b8', '#c9b8ff', '#ffffff'] } },
  dam: { mod: dam, o: { palette: MUC }, truoc: 0.05 },
  bua: { mod: bua, o: {}, truoc: 0.14 },
  thienThach: { mod: thienThach, o: {} },
  bangNo: { mod: bangNo, o: {} },
  setDanh: { mod: setDanh, o: {} },
  mayDoc: { mod: mayDoc, o: {}, mo: 0.8 },
};

for (const [ten, mod] of Object.entries(moi)) LOAI[ten] = { mod, o: {} };
let ds = [];
// hiệu ứng xong thì cất tấm vẽ để dùng lại: tạo mới liên tục làm iPhone đầy bộ nhớ hình
const kho = new Map();
const lay = (w, h) => {
  let cv = kho.get(`${w}x${h}`)?.pop();
  if (!cv) { cv = document.createElement('canvas'); cv.width = w; cv.height = h; }
  return cv;
};
const cat = (cv) => {
  const k = `${cv.width}x${cv.height}`, a = kho.get(k) || [];
  if (a.length < 3) { a.push(cv); kho.set(k, a); } else cv.width = cv.height = 0;
};
window.HieuUng = {
  // x, y: điểm dưới chân của hiệu ứng; dir: quay trái hay phải
  them(ten, x, y, dir = 1, song, theo, mau) { // song: tự tắt sau chừng ấy giây (hiệu ứng lặp); theo: người để hiệu ứng đi cùng
    if (ds.filter((h) => h.ten === ten).length >= 3) return;
    const { mod, o, mo = 1, truoc = 0 } = LOAI[ten], [w, h] = mod.meta.size, [ox, oy] = mod.meta.origin;
    const cv = lay(w, h), g = cv.getContext('2d'); // putImageData ghi đè cả tấm nên khỏi xóa
    const fx = createFx(mod, { ...o, ...(mau && { palette: mau }), seed: Math.random() * 1e6 | 0 }); // mau: bảng màu theo bậc mực
    for (let t = truoc; t > 0.0001; t -= 1 / 60) fx.update(Math.min(t, 1 / 60));
    if (theo) { x -= theo.x; y -= theo.y; } // giữ độ lệch so với người
    ds.push({ ten, theo, fx, f: createFrame(w, h, -ox, -oy), cv, g, anh: g.createImageData(w, h), x, y, dir, ox, oy, mo, con: song, cho: 0, so: 0, daVe: false });
    if (ds.length > 14) cat(ds.shift().cv);
  },
  buoc(dt) {
    for (const h of ds) { h.fx.update(dt); h.cho += dt; if (h.con !== undefined && (h.con -= dt) <= 0) h.fx.stop(); }
    ds = ds.filter((h) => !h.fx.done() || void cat(h.cv));
  },
  ve(g) {
    for (const h of ds) {
      // ghép điểm ảnh khá nặng: tối đa 30 lần/giây và cách nhau ít nhất 2 khung, khung còn lại dán lại tấm cũ
      if (!h.daVe || (++h.so >= 2 && h.cho >= 0.03)) {
        clearFrame(h.f);
        h.fx.draw(h.f);
        composite(h.f, h.anh.data);
        h.g.putImageData(h.anh, 0, 0);
        h.daVe = true; h.so = 0; h.cho = 0;
      }
      g.save();
      g.globalAlpha = h.mo;
      g.translate((h.theo?.x ?? 0) + h.x, (h.theo?.y ?? 0) + h.y);
      g.scale(h.dir, 1);
      g.drawImage(h.cv, -h.ox, -h.oy);
      g.restore();
    }
  },
  xoa() { for (const h of ds) cat(h.cv); ds = []; },
  get so() { return ds.length; },
};
