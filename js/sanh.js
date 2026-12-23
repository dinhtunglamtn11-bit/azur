// Sảnh chờ: màn đầu tiên. Bảng giờ bay là các bài kiểm tra hôm nay.
import { BAI, APP_NAME, TU_MOI_NGAY, NGAY_DAU } from './cauhinh.js';
import { esc } from './md.js';
import { all, put } from './kho.js';
import { speak, chiChu } from './doc.js';
import { langOf } from './tudien.js';
import { plane, glyph } from './icons.js';
import { dangToi, get, langMenu } from './caidat.js';
import { day } from './xu.js';
import { planDay, mastery, studyDays, monthOf, levelsOn, wordsOfDay, keyOf, dayPower } from './lich.js';
import { loadSaved, saveButton } from './so.js';
import { resolve } from './onlai.js';

export const PLAN_KEY = 'azur.baihom';

// Đề của hôm nay được lập một lần rồi giữ nguyên, để làm dở vẫn làm tiếp được.
export function todayPlan(rows, saved, words, wordDays) {
  const today = day();
  // mỗi tiếng một đề riêng
  const key = `${PLAN_KEY}.${get('tieng')}`;
  try {
    const old = JSON.parse(localStorage.getItem(key));
    if (old?.day === today) return old;
  } catch { /* lập lại */ }
  const plan = { day: today, made: Date.now(), ...planDay({ rows, saved, words, wordDays, today, tu: NGAY_DAU }) };
  if (plan.tests.length) { try { localStorage.setItem(key, JSON.stringify(plan)); } catch { /* dùng tạm */ } }
  return plan;
}

// Danh sách ngày đã phát từ. Ngày nào chỉ mở app mà không làm câu nào thì hôm sau phát lại từ đó.
async function wordDays(rows, words) {
  const today = day();
  const studied = new Set(studyDays(rows, today, NGAY_DAU));
  const key = get('tieng') === 'Trung' ? '_tu' : `_tu:${get('tieng')}`;
  const old = (await all('so')).find((r) => r.key === key)?.days || [];
  const days = old.filter((d) => d === today || studied.has(d));
  if (!days.includes(today) && words.length > days.length * TU_MOI_NGAY) days.push(today);
  if (days.join() !== old.join()) await put('so', { key, days, at: Date.now() }).catch(() => {});
  return days;
}

const stars = (b) => `<span class="sao ${b.mau || ''}" aria-label="${b.sao} sao">${'★'.repeat(b.sao)}</span>`;

export async function loungeScreen(ctx) {
  const rows = (await all('luot')).filter((r) => ctx.inLang(r.deck, r.qid));
  const saved = (await loadSaved()).filter((r) => ctx.inLang(r.deck, r.qid));
  const words = await ctx.dailyWords();
  const n = studyDays(rows, day(), NGAY_DAU).length + 1;
  const given = await wordDays(rows, words);
  // trước và đúng ngày đầu thì chưa có bài kiểm tra, kể cả đề đã lập từ trước
  const chuaToi = day() <= NGAY_DAU;
  const plan = chuaToi ? { tests: [], made: 0 } : todayPlan(rows, saved, words, given);
  const answered = new Set(rows.filter((r) => r.he && r.at >= plan.made).map((r) => keyOf(r.deck, r.qid)));
  const tests = plan.tests.map((t) => {
    const level = BAI.find((b) => b.id === t.id);
    const left = t.items.filter((i) => !answered.has(keyOf(i.deck, i.qid)));
    return { level, left, total: t.items.length, done: t.items.length - left.length };
  });
  const { y, m, d: now, last } = monthOf(day());
  const byDay = new Map();
  for (const r of rows) if (r.kind !== 'kiemtra' && r.kind !== 'thi') byDay.set(day(r.at), [...(byDay.get(day(r.at)) || []), r]);
  const blanks = (new Date(y, m - 1, 1).getDay() + 6) % 7; // tuần bắt đầu từ thứ Hai
  const weekday = ['Chủ nhật', 'Thứ Hai', 'Thứ Ba', 'Thứ Tư', 'Thứ Năm', 'Thứ Sáu', 'Thứ Bảy'][new Date(y, m - 1, now).getDay()];
  const slot = given.indexOf(day());
  const today = slot < 0 ? [] : wordsOfDay(words, slot + 1);
  const writes = mastery(rows).filter((e) => !e.done && e.qid.startsWith('viet-'));
  const milestone = (d) => levelsOn(d, last).reverse().find((b) => b.ngay > 1);
  const html = `<header class="top lounge"><h1><span class="hieu">${APP_NAME}</span></h1>${langMenu()}
    <button class="key" data-set="sang" data-value="${dangToi() ? 'sang' : 'toi'}" aria-label="Đổi sáng tối">${glyph(dangToi() ? 'sang' : 'toi')}</button>
    <a class="key" href="#/caidat" aria-label="Cài đặt">${glyph('cai')}</a></header>
  <section class="card board-fly">${tests.some((t) => t.left.length) ? '<i class="ring" aria-hidden="true"></i>' : ''}<h2>Hôm nay</h2><p class="hint">${weekday}, ${now}/${m}</p>
    ${tests.length ? tests.map((t, i) => `<div class="flight">${stars(t.level)}<span class="name"><b>${t.level.ten}</b><small>${t.done}/${t.total} câu · xu ×${t.level.xu}</small></span>
      ${t.left.length ? `<button class="chip" data-fly="${i}">${t.done ? 'Tiếp' : 'Bay'} ▶</button>` : '<span class="landed">✔ Xong</span>'}</div>`).join('')
    : `<p>${chuaToi ? `Chuỗi ngày học tính từ ${+NGAY_DAU.slice(6)}/${+NGAY_DAU.slice(4, 6)}. Bài kiểm tra có từ hôm sau.` : n < 2 ? 'Bài kiểm tra bắt đầu từ ngày mai.' : 'Chưa có câu nào để ra bài.'}</p>`}
    <p class="need" aria-live="polite"></p></section>
  <a class="big bay" href="#/hoc" aria-label="Vào học" title="Vào học"><i class="ring" aria-hidden="true"></i><i class="quet" aria-hidden="true"></i>${plane()}<b class="chu">Vào học</b></a>
  <section class="card"><h2>Từ mới</h2>
    ${today.length ? today.map((w) => `<div class="day-word"><p><b class="word">${esc(w.word)}</b> <span class="sound">${esc(w.pinyin)}</span><br>${esc(w.meaning)}</p>
      <div class="chips"><button class="chip ico-btn" data-say="${esc(w.word)}" aria-label="Nghe" title="Nghe">${glyph('loa')}</button>${saveButton('kho', `tu-${w.word}`)}</div></div>`).join('')
    : `<p class="hint">${words.length ? 'Đã hết từ.' : 'Chưa có từ.'}</p>`}</section>
  ${writes.length ? `<button class="big plain" data-write>✍ Ôn viết ${writes.length} chữ</button>` : ''}
  <section class="card"><h2>Tháng ${m}/${y}</h2><ol class="route">${['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'].map((w) => `<li class="thu" aria-hidden="true">${w}</li>`).join('')}${'<li class="trong" aria-hidden="true"></li>'.repeat(blanks)}${Array.from({ length: last }, (_, i) => i + 1).map((d) => {
    // ngày trước mốc không đánh dấu sao vì không có bài
    const mark = `${day().slice(0, 6)}${String(d).padStart(2, '0')}` > NGAY_DAU ? milestone(d) : null;
    const p = dayPower(byDay.get(`${day().slice(0, 6)}${String(d).padStart(2, '0')}`) || []);
    // giao diện hoàng hôn luôn hiện số ngày; phong cách cũ giữ dấu ✔ và máy bay
    const cu = d === now ? plane() : p.n ? '<b>✔</b>' : '';
    const inside = `<b class="${cu ? 'so' : ''}">${d}</b>${cu ? `<span class="cu">${cu}</span>` : ''}${mark ? `<small class="sao ${mark.mau || ''}">★${mark.sao}</small>` : ''}${p.vang ? '<i class="vang"></i>' : ''}`;
    const cls = `${d < now ? 'past' : ''} ${d === now ? 'here' : ''} ${p.n ? `hoc muc${p.muc}` : ''}`;
    if (d > now) return `<li class="${cls}">${inside}</li>`;
    const say = `Ngày ${d}/${m}: ${p.n ? `${p.n} câu, đúng ${p.pct}%` : 'chưa học'}`;
    return `<li class="${cls}" ${d === now ? 'aria-current="date"' : ''}><button class="o" data-ngay="${say}" aria-label="${say}">${inside}</button></li>`;
  }).join('')}</ol><p class="ngay hint" aria-live="polite">Nước càng cao là học càng nhiều. Chấm vàng: đúng từ 90%. Bấm một ngày để xem.</p></section>
  <nav class="menu"><a class="chip" href="#/so">☆ Sổ</a><a class="chip" href="#/kho">▤ Kho từ</a><a class="chip" href="#/thongke">▦ Thống kê</a><a class="chip" href="#/xu"><span class="coin"></span> Xu</a></nav>`;
  return {
    html,
    bind(box) {
      box.querySelectorAll('[data-say]').forEach((b) => b.addEventListener('click', () => speak(chiChu(b.dataset.say), langOf(b.dataset.say), 0.85)));
      box.querySelectorAll('[data-fly]').forEach((b) => b.addEventListener('click', async () => {
        b.disabled = true;
        const t = tests[b.dataset.fly];
        const { found } = await resolve(t.left, ctx.load);
        const list = [...new Set(found.map((f) => f.entry))];
        if (!list.length) { box.querySelector('.need').textContent = 'Không tìm lại được câu của bài này (nội dung đã đổi).'; return; }
        ctx.quiz(list, '#/', { he: t.level.xu, full: true });
      }));
      box.querySelectorAll('[data-ngay]').forEach((b) => b.addEventListener('click', () => { box.querySelector('.ngay').textContent = b.dataset.ngay; }));
      box.querySelector('[data-write]')?.addEventListener('click', async () => {
        const { words: list } = await resolve(writes, ctx.load);
        if (list.length) ctx.write(list.map((w) => ({ ...w.word, deck: w.deck })), '#/');
      });
    },
  };
}
