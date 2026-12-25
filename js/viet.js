// Tập viết chữ Hán, chữ Nhật: vẽ tay rồi so hình với chữ mẫu.
// Chữ Hán: viết xong cả chữ mới chấm theo thứ tự nét (netchu.js); chữ chưa có dữ liệu thì so hình dáng.
import { glyph as hinh } from './icons.js';
import { beep } from './am.js';
import { record } from './kho.js';
import { chenLai, mucTu } from './ontap.js';
import { burst } from './fx.js';
import { esc } from './md.js';
import { speak, chiChu } from './doc.js';
import { get, set } from './caidat.js';
import { langOf } from './tudien.js';
import { loadStrokes, medians, gradeStrokes } from './netchu.js';

const N = 64;
const FONT = '"KaiTi","STKaiti","Kaiti SC","Yu Mincho","Microsoft YaHei","Noto Sans CJK SC",serif';
export const PASS = 0.72;

// chỉ có dữ liệu nét chữ Trung, nên tiếng khác chưa mời viết tay
export const writable = (word) => (get('tieng') !== 'Trung' ? [] : [...word]).filter((c) => /[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}ー]/u.test(c));

// Đưa hình về cùng khung để viết to nhỏ, lệch chỗ vẫn so được.
export function normalize(mask) {
  let x0 = N; let y0 = N; let x1 = -1; let y1 = -1;
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) if (mask[y * N + x]) { x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); }
  const out = new Uint8Array(N * N);
  if (x1 < 0) return out;
  const size = Math.max(x1 - x0 + 1, y1 - y0 + 1);
  // chữ dẹt như "一" giữ nguyên tỉ lệ
  const scale = 52 / size;
  const ox = (N - (x1 - x0 + 1) * scale) / 2;
  const oy = (N - (y1 - y0 + 1) * scale) / 2;
  for (let y = 0; y < N; y++) {
    for (let x = 0; x < N; x++) {
      const sx = Math.floor((x - ox) / scale) + x0;
      const sy = Math.floor((y - oy) / scale) + y0;
      if (sx >= x0 && sx <= x1 && sy >= y0 && sy <= y1) out[y * N + x] = mask[sy * N + sx];
    }
  }
  return out;
}

function grow(mask, r) {
  const out = new Uint8Array(N * N);
  for (let y = 0; y < N; y++) {
    for (let x = 0; x < N; x++) {
      if (!mask[y * N + x]) continue;
      for (let dy = -r; dy <= r; dy++) {
        for (let dx = -r; dx <= r; dx++) {
          const a = x + dx; const b = y + dy;
          if (a >= 0 && b >= 0 && a < N && b < N && dx * dx + dy * dy <= r * r) out[b * N + a] = 1;
        }
      }
    }
  }
  return out;
}

const inside = (a, b) => {
  let hit = 0; let all = 0;
  for (let i = 0; i < a.length; i++) if (a[i]) { all++; if (b[i]) hit++; }
  return all ? hit / all : 0;
};

// Gọt nét về còn một điểm ảnh (Zhang–Suen) để so đường nét chứ không so độ đậm.
export function thin(mask) {
  const m = Uint8Array.from(mask);
  const at = (x, y) => (x >= 0 && y >= 0 && x < N && y < N ? m[y * N + x] : 0);
  for (let changed = true; changed;) {
    changed = false;
    for (const step of [0, 1]) {
      const drop = [];
      for (let y = 0; y < N; y++) {
        for (let x = 0; x < N; x++) {
          if (!m[y * N + x]) continue;
          const p = [at(x, y - 1), at(x + 1, y - 1), at(x + 1, y), at(x + 1, y + 1), at(x, y + 1), at(x - 1, y + 1), at(x - 1, y), at(x - 1, y - 1)];
          const near = p.reduce((a, b) => a + b, 0);
          const turns = p.filter((v, i) => !v && p[(i + 1) % 8]).length;
          const [n, , e, , s, , w] = p;
          const side = step ? !(n && e && w) && !(n && s && w) : !(n && e && s) && !(e && s && w);
          if (near >= 2 && near <= 6 && turns === 1 && side) drop.push(y * N + x);
        }
      }
      for (const i of drop) m[i] = 0;
      if (drop.length) changed = true;
    }
  }
  return m;
}

// Cụm điểm liền nhau lớn nhất của a không nằm gần b: dấu hiệu thiếu nét hoặc thừa nét.
function stray(a, near) {
  const left = a.map((v, i) => (v && !near[i] ? 1 : 0));
  let worst = 0;
  for (let i = 0; i < left.length; i++) {
    if (!left[i]) continue;
    const stack = [i];
    left[i] = 0;
    let size = 0;
    while (stack.length) {
      const p = stack.pop();
      size++;
      for (const d of [-1, 1, -N, N, -N - 1, -N + 1, N - 1, N + 1]) if (left[p + d]) { left[p + d] = 0; stack.push(p + d); }
    }
    worst = Math.max(worst, size);
  }
  return worst;
}

// Điểm 0..1: nét mẫu được phủ bao nhiêu, và nét vẽ có nằm đúng chỗ không.
export function score(target, ink) {
  const t = thin(normalize(target));
  const u = thin(normalize(ink));
  const cover = inside(t, grow(u, 3));
  const exact = inside(u, grow(t, 3));
  const total = cover + exact ? (2 * cover * exact) / (cover + exact) : 0;
  // thiếu hoặc thừa hẳn một nét thì không cho đạt dù phần còn lại giống
  const off = Math.max(stray(t, grow(u, 4)), stray(u, grow(t, 4)));
  return off >= 5 ? Math.min(total, PASS - 0.02) : total;
}

function maskOf(draw) {
  const c = document.createElement('canvas');
  c.width = c.height = N;
  const g = c.getContext('2d', { willReadFrequently: true });
  draw(g);
  const data = g.getImageData(0, 0, N, N).data;
  const out = new Uint8Array(N * N);
  for (let i = 0; i < N * N; i++) out[i] = data[i * 4 + 3] > 100 ? 1 : 0;
  return out;
}

export function glyph(g, char, size) {
  g.font = `${size * 0.8}px ${FONT}`;
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.fillText(char, size / 2, size / 2 + size * 0.03);
}

export const targetMask = (char) => maskOf((g) => glyph(g, char, N));

export function strokeMask(strokes, side) {
  return maskOf((g) => {
    g.scale(N / side, N / side);
    g.lineWidth = side * 0.035;
    g.lineCap = g.lineJoin = 'round';
    for (const s of strokes) {
      g.beginPath();
      s.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y)));
      if (s.length === 1) g.lineTo(s[0][0] + 0.1, s[0][1]);
      g.stroke();
    }
  });
}

const SIDE = 300;

function grid(g) {
  g.clearRect(0, 0, SIDE, SIDE);
  g.strokeStyle = '#c9a36a';
  g.lineWidth = 2;
  g.setLineDash([6, 6]);
  g.beginPath();
  g.moveTo(SIDE / 2, 0); g.lineTo(SIDE / 2, SIDE); g.moveTo(0, SIDE / 2); g.lineTo(SIDE, SIDE / 2);
  g.stroke();
  g.setLineDash([]);
}

// Đã hiện kết quả rồi, người học bấm ✓ hoặc ✗ để chốt; chốt xong tự sang chữ tiếp.
const CHO = 250; // đủ để thấy mình vừa chọn gì
function judge(note, canvas, info, onPick, quen) {
  note.innerHTML = `<p>${info}</p><div class="judge"><button class="mark yes" aria-label="Đúng">✓</button><button class="mark no" aria-label="Sai">✗</button>${quen ? '<button class="mark quen">Quên</button>' : ''}</div>`;
  const buttons = [...note.querySelectorAll('.mark')];
  buttons.forEach((b, i) => b.addEventListener('click', () => {
    const ok = i === 0;
    const muc = ['dung', 'sai', 'quen'][i];
    buttons.forEach((x) => { x.disabled = true; x.classList.toggle('picked', x === b); });
    beep(ok ? [523, 659, 784, 1047] : [196, 147]);
    if (ok) burst(canvas, 24);
    onPick?.(ok, muc);
  }));
}

const faintLabel = (on) => `Nét mờ: ${on ? 'bật' : 'tắt'}`;
const numberLabel = (on) => `Số nét: ${on ? 'bật' : 'tắt'}`;

// Bảng viết chữ có dữ liệu nét: viết hết rồi bấm chấm, ra phần trăm. guide: chế độ đồ theo (nét mờ tắt, bật được).
// blind: đang trả lời bài, không gợi ý, không số nét.
function strokePad(box, data, { guide, blind, mau, quen, onPass }) {
  box.innerHTML = `<p class="stroke-count"></p><div class="padwrap"><canvas class="pad" width="${SIDE}" height="${SIDE}" aria-label="Bảng viết chữ"></canvas></div>
    <div class="pad-note" aria-live="polite"></div>
    <div class="chips pad-tools">${blind ? '' : '<button class="chip" data-do="faint"></button><button class="chip" data-do="number"></button><button class="chip" data-do="watch">▶ Xem thứ tự nét</button><button class="chip" data-do="hint">✦ Gợi ý nét</button>'}<button class="chip" data-do="undo">↶ Xóa nét</button><button class="chip" data-do="clear">⌫ Viết lại</button></div>
    <button class="big" data-do="check">Chấm chữ</button>`;
  // mau: lượt viết lại đầu chặng, luôn có chữ mờ
  let show = Boolean(mau) || (!blind && guide && get('netmo') === 'bat');
  let over = false;
  const faint = box.querySelector('[data-do="faint"]');
  if (faint) faint.textContent = faintLabel(show);
  let numbers = !blind && get('sonet') === 'bat';
  const number = box.querySelector('[data-do="number"]');
  if (number) number.textContent = numberLabel(numbers);
  let drawn = []; let result = null;
  const canvas = box.querySelector('canvas');
  const g = canvas.getContext('2d');
  const note = box.querySelector('.pad-note');
  const lines = medians(data);
  const shapes = data.strokes.map((d) => new Path2D(d));
  let helped; let live; let anim = 0; let flash = -1;
  const reset = () => { cancelAnimationFrame(anim); anim = 0; over = false; drawn = []; result = null; helped = false; live = null; flash = -1; note.textContent = ''; box.querySelector('.pad-tools').hidden = false; box.querySelector('[data-do="check"]').hidden = false; paint(); };
  // vẽ hình nét theo dữ liệu chữ
  const shape = (i, color) => {
    g.save();
    g.scale(SIDE / 1024, -SIDE / 1024);
    g.translate(0, -900);
    g.fillStyle = color;
    g.fill(shapes[i]);
    g.restore();
  };
  const line = (pts, width, color) => {
    g.strokeStyle = color;
    g.lineWidth = width;
    g.lineCap = g.lineJoin = 'round';
    g.beginPath();
    pts.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y)));
    if (pts.length === 1) g.lineTo(pts[0][0] + 0.1, pts[0][1]);
    g.stroke();
  };
  const px = (pts) => pts.map(([x, y]) => [(x * SIDE) / 100, (y * SIDE) / 100]);
  function paint() {
    grid(g);
    if (show || over) shapes.forEach((_, i) => shape(i, 'rgba(140,100,60,.22)'));
    // khi đã chấm: chữ chuẩn mờ bên dưới, nét tay đè lên; nét sai tô đỏ
    drawn.forEach((s, i) => line(s, 10, result && result.marks[i] !== 'ok' ? '#c23b2e' : '#3b2416'));
    if (!over && flash >= 0 && flash < shapes.length) shape(flash, 'rgba(232,87,63,.75)');
    // số của nét kế tiếp, chỉ khi bật số nét và đang thấy nét mờ hoặc gợi ý
    if (numbers && !over && drawn.length < shapes.length && (show || flash >= 0)) {
      const [x, y] = px(lines[drawn.length])[0];
      g.fillStyle = '#c23b2e';
      g.beginPath(); g.arc(x, y, 11, 0, 7); g.fill();
      g.fillStyle = '#fff';
      g.font = '14px sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle';
      g.fillText(drawn.length + 1, x, y + 1);
    }
    if (live) line(live, 10, '#8a4a22');
    box.querySelector('.stroke-count').textContent = numbers && !over ? `Đã viết ${drawn.length}/${shapes.length} nét` : '';
  }
  // diễn lại cả chữ, từng nét một theo đúng chiều
  function watch() {
    reset();
    helped = true;
    const each = 550;
    let start = null;
    const frame = (now) => {
      if (!canvas.isConnected) return;
      start ??= now;
      const at = Math.floor((now - start) / each);
      const part = Math.min(1, ((now - start) % each) / (each * 0.8));
      grid(g);
      shapes.forEach((_, i) => shape(i, 'rgba(140,100,60,.22)'));
      for (let i = 0; i < Math.min(at, shapes.length); i++) shape(i, '#3b2416');
      if (at >= shapes.length) { anim = 0; note.textContent = 'Giờ đến lượt bạn viết.'; setTimeout(() => { if (canvas.isConnected && !anim && !drawn.length) paint(); }, 700); return; }
      const pts = px(lines[at]);
      const total = pts.slice(1).reduce((n, p, i) => n + Math.hypot(p[0] - pts[i][0], p[1] - pts[i][1]), 0);
      g.save();
      g.scale(SIDE / 1024, -SIDE / 1024); g.translate(0, -900); g.clip(shapes[at]);
      g.setTransform(1, 0, 0, 1, 0, 0);
      g.setLineDash([total * part, total * 2]);
      line(pts, 60, '#c23b2e');
      g.restore();
      anim = requestAnimationFrame(frame);
    };
    anim = requestAnimationFrame(frame);
  }
  // chấm một lần cho cả chữ
  function finish() {
    if (over || anim) return;
    if (!drawn.length) { note.textContent = 'Bạn chưa viết gì.'; return; }
    result = gradeStrokes(drawn.map((s) => s.map(([x, y]) => [(x * 100) / SIDE, (y * 100) / SIDE])), lines);
    over = true;
    flash = -1;
    paint();
    box.querySelector('.pad-tools').hidden = true;
    box.querySelector('[data-do="check"]').hidden = true;
    const count = (kind) => result.marks.filter((m) => m === kind).length;
    const why = [`${result.right}/${result.total} nét đúng`,
      count('thutu') && `${count('thutu')} nét sai thứ tự`, count('nguoc') && `${count('nguoc')} nét ngược chiều`, count('sai') && `${count('sai')} nét sai hình`,
      drawn.length < result.total && `thiếu ${result.total - drawn.length} nét`, drawn.length > result.total && `thừa ${drawn.length - result.total} nét`,
      helped && 'có xem gợi ý'].filter(Boolean).join(' · ');
    judge(note, canvas, `<b>Đúng ${result.pct}%</b><br>${why}`, onPass, quen);
  }
  const point = (e) => {
    const r = canvas.getBoundingClientRect();
    return [((e.clientX - r.left) / r.width) * SIDE, ((e.clientY - r.top) / r.height) * SIDE];
  };
  canvas.addEventListener('pointerdown', (e) => {
    e.preventDefault();
    if (anim || over) return;
    note.textContent = '';
    canvas.setPointerCapture(e.pointerId);
    live = [point(e)];
    paint();
  });
  canvas.addEventListener('pointermove', (e) => { if (live) { live.push(point(e)); paint(); } });
  canvas.addEventListener('pointercancel', () => { live = null; paint(); });
  canvas.addEventListener('pointerup', () => {
    if (!live) return;
    drawn.push(live);
    live = null;
    flash = -1;
    paint();
  });
  box.querySelectorAll('[data-do]').forEach((b) => b.addEventListener('click', () => {
    if (b.dataset.do === 'clear') reset();
    if (b.dataset.do === 'undo' && !over) { drawn.pop(); paint(); }
    if (b.dataset.do === 'check') finish();
    if (b.dataset.do === 'number') { numbers = !numbers; b.textContent = numberLabel(numbers); set('sonet', numbers ? 'bat' : 'tat'); if (!anim) paint(); }
    if (b.dataset.do === 'faint') {
      show = !show;
      b.textContent = faintLabel(show);
      if (guide) set('netmo', show ? 'bat' : 'tat');
      else if (show) helped = true;
      if (!anim) paint();
    }
    if (b.dataset.do === 'watch') watch();
    if (b.dataset.do === 'hint' && !over && !anim && drawn.length < shapes.length) { flash = drawn.length; helped = true; paint(); }
  }));
  reset();
}

// Chữ có dữ liệu nét thì chấm từng nét; chữ khác (kana...) chấm theo hình dáng.
async function pad(box, char, options) {
  box.dataset.char = char;
  const data = (await loadStrokes())[char];
  if (!box.isConnected || box.dataset.char !== char) return;
  if (data) strokePad(box, data, options);
  else shapePad(box, char, options);
}

// Một bảng viết. guide: hiện chữ mờ để đồ theo.
function shapePad(box, char, { guide, blind, mau, quen, onPass }) {
  const side = 300;
  box.innerHTML = `<p class="hint">Chữ này chưa có dữ liệu nét nên chỉ chấm hình dáng.</p><div class="padwrap"><canvas class="pad" width="${side}" height="${side}" aria-label="Bảng viết chữ"></canvas></div>
    <p class="pad-note" aria-live="polite"></p>
    <div class="chips pad-tools">${blind ? '' : '<button class="chip" data-do="faint"></button>'}<button class="chip" data-do="undo">↶ Xóa nét</button><button class="chip" data-do="clear">⌫ Xóa hết</button></div>
    <button class="big" data-do="check">Chấm chữ</button>`;
  const canvas = box.querySelector('canvas');
  const g = canvas.getContext('2d');
  const note = box.querySelector('.pad-note');
  let strokes = [];
  let live = null;
  let show = Boolean(mau) || (!blind && guide && get('netmo') === 'bat');
  let over = false;
  const faint = box.querySelector('[data-do="faint"]');
  if (faint) faint.textContent = faintLabel(show);
  const paint = () => {
    g.clearRect(0, 0, side, side);
    g.strokeStyle = '#c9a36a';
    g.lineWidth = 2;
    g.setLineDash([6, 6]);
    g.beginPath();
    g.moveTo(side / 2, 0); g.lineTo(side / 2, side); g.moveTo(0, side / 2); g.lineTo(side, side / 2);
    g.stroke();
    g.setLineDash([]);
    if (show) { g.fillStyle = 'rgba(140,100,60,.25)'; glyph(g, char, side); }
    g.strokeStyle = '#3b2416';
    g.lineWidth = 12;
    g.lineCap = g.lineJoin = 'round';
    for (const s of strokes) {
      g.beginPath();
      s.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y)));
      if (s.length === 1) g.lineTo(s[0][0] + 0.1, s[0][1]);
      g.stroke();
    }
  };
  const point = (e) => {
    const r = canvas.getBoundingClientRect();
    return [((e.clientX - r.left) / r.width) * side, ((e.clientY - r.top) / r.height) * side];
  };
  canvas.addEventListener('pointerdown', (e) => {
    e.preventDefault();
    if (over) return;
    canvas.setPointerCapture(e.pointerId);
    live = [point(e)];
    strokes.push(live);
    paint();
  });
  canvas.addEventListener('pointermove', (e) => { if (live) { live.push(point(e)); paint(); } });
  for (const t of ['pointerup', 'pointercancel']) canvas.addEventListener(t, () => { live = null; });
  box.querySelectorAll('[data-do]').forEach((b) => b.addEventListener('click', () => {
    const what = b.dataset.do;
    if (over) return;
    if (what === 'undo') strokes.pop();
    if (what === 'clear') strokes = [];
    if (what === 'faint') { show = !show; b.textContent = faintLabel(show); if (guide) set('netmo', show ? 'bat' : 'tat'); }
    if (what === 'check') {
      if (!strokes.length) { note.textContent = 'Bạn chưa viết gì.'; return; }
      const s = score(targetMask(char), strokeMask(strokes, side));
      const ok = s >= PASS;
      // hiện chữ chuẩn để so rồi mới cho chốt
      over = true;
      show = true;
      judge(note, canvas, `Máy đo: giống ${Math.round(s * 100)}%`, onPass, quen);
    }
    paint();
  }));
  // chờ phông chữ sẵn sàng rồi mới vẽ chữ mẫu
  paint();
  document.fonts?.ready.then(paint);
}

export function closePad() { document.getElementById('viet-pop')?.remove(); }

// Viết ngay trong câu hỏi: lần lượt từng chữ. mau: hiện chữ mờ. xong('dung'|'sai'|'quen') gọi khi viết hết.
export function writeIn(slot, chars, xong, { mau } = {}) {
  const got = [];
  const open = () => pad(slot, chars[got.length], {
    blind: true,
    mau,
    quen: true,
    onPass: (ok, muc) => {
      got.push(muc);
      setTimeout(() => { if (!slot.isConnected) return; if (got.length === chars.length) xong(mucTu(got)); else open(); }, CHO);
    },
  });
  open();
}

// Viết tay để trả lời: lần lượt từng chữ, không hiện chữ mẫu. got giữ kết quả từng chữ nên đóng mở lại vẫn viết tiếp.
export function answerPad(chars, got, onDone) {
  closePad();
  const pop = document.createElement('div');
  pop.id = 'viet-pop';
  pop.setAttribute('role', 'dialog');
  pop.setAttribute('aria-label', 'Viết tay để trả lời');
  pop.innerHTML = `<div class="card sheet"><button class="key close" aria-label="Đóng">${hinh('dong')}</button><p class="word"></p><div class="slot"></div></div>`;
  document.body.append(pop);
  const slot = pop.querySelector('.slot');
  const title = () => { pop.querySelector('.word').textContent = chars.map((c, i) => (got[i] === undefined ? '□' : got[i] ? c : '✗')).join(' '); };
  const open = () => {
    title();
    pad(slot, chars[got.length], {
      blind: true,
      onPass: (ok) => {
        got.push(ok);
        title();
        const last = got.length === chars.length;
        if (last) onDone();
        setTimeout(() => { if (!pop.isConnected) return; if (last) closePad(); else open(); }, CHO);
      },
    });
  };
  pop.addEventListener('click', (e) => { if (e.target === pop || e.target.closest('.close')) closePad(); });
  open();
}

// Bảng viết nổi lên trên, dùng khi đang làm bài hoặc đang tra từ.
export function openPad(word, entry) {
  const chars = writable(word);
  if (!chars.length) return;
  closePad();
  const pop = document.createElement('div');
  pop.id = 'viet-pop';
  pop.setAttribute('role', 'dialog');
  pop.setAttribute('aria-label', 'Tập viết');
  pop.innerHTML = `<div class="card sheet"><button class="key close" aria-label="Đóng">${hinh('dong')}</button>
    <p class="word">${esc(word)} <span class="sound">${esc(entry?.pinyin || '')}</span></p>
    <div class="chips which">${chars.map((c, i) => `<button class="chip ${i ? '' : 'on'}" data-i="${i}">${esc(c)}</button>`).join('')}</div><div class="slot"></div></div>`;
  document.body.append(pop);
  const slot = pop.querySelector('.slot');
  const open = (i) => {
    pop.querySelectorAll('.which button').forEach((b) => b.classList.toggle('on', +b.dataset.i === i));
    pad(slot, chars[i], {
      guide: true,
      onPass: () => setTimeout(() => {
        // đóng rồi hoặc đã bấm sang chữ khác thì thôi
        if (!pop.isConnected || pop.querySelector('.which .on')?.dataset.i !== String(i)) return;
        if (i + 1 < chars.length) open(i + 1); else closePad();
      }, CHO),
    });
  };
  pop.addEventListener('click', (e) => {
    if (e.target === pop || e.target.closest('.close')) closePad();
    const b = e.target.closest('.which button');
    if (b) open(+b.dataset.i);
  });
  open(0);
}

// Buổi tập viết theo từ vựng. guide: đồ theo; ngược lại nhìn nghĩa và pinyin rồi tự nhớ.
export function startWriting(box, { deck, words, back, guide }) {
  // hang: các lượt còn phải viết; lượt có 'lai' là lượt viết lại, không ghi điểm
  let hang = words.map((w) => ({ w }));
  let xong = 0;
  let char = 0;
  let good = 0;
  let got = [];
  const word = () => hang[0].w;
  const ketThuc = (muc) => {
    const [u, ...rest] = hang;
    if (!u.lai) {
      if (muc === 'dung') good += 1;
      xong += 1;
      record({ qid: `viet-${u.w.word}`, deck: u.w.deck || deck, sec: 'viet', kind: 'viet', given: '', ok: muc === 'dung' });
      // đồ theo chữ mờ thì không bắt viết lại
      hang = guide || muc === 'dung' ? rest : chenLai(rest, (lan, tong, mau) => ({ w: u.w, lai: { lan, tong, mau } }), muc);
    } else if (muc === 'dung') hang = rest;
    // chưa đạt thì lượt đó không tính, viết lại
    else hang = [{ w: u.w, lai: { ...u.lai, mau: u.lai.mau || muc === 'quen', hong: true } }, ...rest];
    char = 0; got = [];
    if (hang.length) step(); else done();
  };
  const next = (muc) => {
    got.push(muc);
    if (char + 1 < writable(word().word).length) { char += 1; step(); return; }
    ketThuc(mucTu(got));
  };
  const step = () => {
    if (!box.isConnected) return;
    const w = word();
    const chars = writable(w.word);
    const lai = hang[0].lai;
    const mau = guide || lai?.mau;
    box.innerHTML = `<header class="top"><a class="key" href="${back}" aria-label="Thoát">${hinh('dong')}</a>
      <div class="prog"><b style="width:${(xong / words.length) * 100}%"></b></div><span class="count">${lai ? xong : xong + 1}/${words.length}</span></header>
      <section class="card ask writing">
        ${lai ? `<p class="hint viet-lai">${lai.hong ? 'Lượt đó chưa tính · ' : ''}Viết lại lần ${lai.lan}/${lai.tong}</p>` : ''}
        <p class="word">${mau ? esc(w.word) : chars.map((c, i) => (i < char ? esc(c) : '□')).join('')} <span class="sound">${esc(w.pinyin)}</span></p>
        <p>${esc(w.meaning)}</p>
        <p class="hint">${guide ? 'Đồ theo chữ mờ' : 'Nhớ và viết'}${chars.length > 1 ? ` · chữ thứ ${char + 1}/${chars.length}` : ''}</p>
        <button class="chip say ico-btn" aria-label="Nghe" title="Nghe">${hinh('loa')}</button>
        <div class="slot"></div>
        <button class="big plain skip">${guide ? 'Bỏ qua chữ này' : 'Quên'}</button>
      </section>`;
    box.querySelector('.say').addEventListener('click', () => speak(chiChu(w.word), langOf(w.word), 0.85));
    const skip = box.querySelector('.skip');
    // quên thì tính cả từ, khỏi viết nốt các chữ còn lại
    skip.addEventListener('click', () => (guide ? next('sai') : ketThuc('quen')));
    const slot = box.querySelector('.slot');
    pad(slot, chars[char], {
      guide,
      mau: lai?.mau,
      quen: !guide,
      onPass: (ok, muc) => {
        skip.disabled = true;
        // đã thoát màn viết thì không nhảy tiếp
        setTimeout(() => { if (slot.isConnected) next(muc); }, CHO);
      },
    });
    scrollTo(0, 0);
  };
  const done = () => {
    box.innerHTML = `<header class="top"><a class="key" href="${back}" aria-label="Thoát">${hinh('dong')}</a><h1>Kết quả</h1><span class="key ghost"></span></header>
      <section class="card score"><b>${good}/${words.length}</b>từ viết đạt ngay</section><a class="big" href="${back}">Xong</a>`;
    burst(box.querySelector('.score'), 40);
    beep([523, 659, 784, 1047, 1319]);
  };
  step();
}
