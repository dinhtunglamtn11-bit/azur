// Sảnh chờ: màn đầu tiên. Bảng giờ bay là các bài kiểm tra hôm nay.
import { BAI, APP_NAME, TU_MOI_NGAY } from './cauhinh.js';
import { esc } from './md.js';
import { all, put } from './kho.js';
import { speak } from './doc.js';
import { langOf } from './tudien.js';
import { plane } from './icons.js';
import { dangToi, get, langMenu } from './caidat.js';
import { day } from './xu.js';
import { planDay, mastery, studyDays, position, wordsOfDay, keyOf } from './lich.js';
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
  const plan = { day: today, made: Date.now(), ...planDay({ rows, saved, words, wordDays, today }) };
  if (plan.tests.length) { try { localStorage.setItem(key, JSON.stringify(plan)); } catch { /* dùng tạm */ } }
  return plan;
}

// Danh sách ngày đã phát từ. Ngày nào chỉ mở app mà không làm câu nào thì hôm sau phát lại từ đó.
async function wordDays(rows, words) {
  const today = day();
  const studied = new Set(studyDays(rows, today));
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
  const n = studyDays(rows, day()).length + 1;
  const given = await wordDays(rows, words);
  const plan = todayPlan(rows, saved, words, given);
  const answered = new Set(rows.filter((r) => r.he && r.at >= plan.made).map((r) => keyOf(r.deck, r.qid)));
  const tests = plan.tests.map((t) => {
    const level = BAI.find((b) => b.id === t.id);
    const left = t.items.filter((i) => !answered.has(keyOf(i.deck, i.qid)));
    return { level, left, total: t.items.length, done: t.items.length - left.length };
  });
  const p = position(n);
  const slot = given.indexOf(day());
  const today = slot < 0 ? [] : wordsOfDay(words, slot + 1);
  const writes = mastery(rows).filter((e) => !e.done && e.qid.startsWith('viet-'));
  const milestone = (d) => [...BAI].reverse().find((b) => b.ngay > 1 && b.khi.includes(d));
  const html = `<header class="top lounge"><h1>${APP_NAME}</h1>${langMenu()}
    <button class="key" data-set="sang" data-value="${dangToi() ? 'sang' : 'toi'}" aria-label="Đổi sáng tối">${dangToi() ? '☀' : '☾'}</button>
    <a class="key" href="#/caidat" aria-label="Cài đặt">⚙</a></header>
  <section class="card board-fly">${tests.some((t) => t.left.length) ? '<i class="ring" aria-hidden="true"></i>' : ''}<h2>Hôm nay</h2><p class="hint">Ngày ${n}</p>
    ${tests.length ? tests.map((t, i) => `<div class="flight">${stars(t.level)}<span class="name"><b>${t.level.ten}</b><small>${t.done}/${t.total} câu · xu ×${t.level.xu}</small></span>
      ${t.left.length ? `<button class="chip" data-fly="${i}">${t.done ? 'Tiếp' : 'Bay'} ▶</button>` : '<span class="landed">✔ Xong</span>'}</div>`).join('')
    : `<p>${n < 2 ? 'Bài kiểm tra bắt đầu từ ngày mai.' : 'Chưa có câu nào để ra bài.'}</p>`}
    <p class="need" aria-live="polite"></p></section>
  <a class="big bay" href="#/hoc" aria-label="Vào học" title="Vào học"><i class="ring" aria-hidden="true"></i><i class="quet" aria-hidden="true"></i>${plane()}</a>
  <section class="card"><h2>Từ mới</h2>
    ${today.length ? today.map((w) => `<div class="day-word"><p><b class="word">${esc(w.word)}</b> <span class="sound">${esc(w.pinyin)}</span><br>${esc(w.meaning)}</p>
      <div class="chips"><button class="chip" data-say="${esc(w.word)}">🔊 Nghe</button>${saveButton('kho', `tu-${w.word}`)}</div></div>`).join('')
    : `<p class="hint">${words.length ? 'Đã hết từ.' : 'Chưa có từ.'}</p>`}</section>
  ${writes.length ? `<button class="big plain" data-write>✍ Ôn viết ${writes.length} chữ</button>` : ''}
  <section class="card"><h2>30 ngày</h2><ol class="route">${Array.from({ length: 31 }, (_, i) => i + 1).map((d) => {
    const m = milestone(d);
    return `<li class="${d < p ? 'past' : ''} ${d === p ? 'here' : ''}" ${d === p ? 'aria-current="step"' : ''}>${d === p ? plane() : `<b>${d}</b>`}${m ? `<small class="sao ${m.mau || ''}">★${m.sao}</small>` : ''}</li>`;
  }).join('')}</ol></section>
  <nav class="menu"><a class="chip" href="#/so">☆ Sổ</a><a class="chip" href="#/kho">▤ Kho từ</a><a class="chip" href="#/thongke">▦ Thống kê</a><a class="chip" href="#/xu"><span class="coin"></span> Xu</a></nav>`;
  return {
    html,
    bind(box) {
      box.querySelectorAll('[data-say]').forEach((b) => b.addEventListener('click', () => speak(b.dataset.say, langOf(b.dataset.say), 0.85)));
      box.querySelectorAll('[data-fly]').forEach((b) => b.addEventListener('click', async () => {
        b.disabled = true;
        const t = tests[b.dataset.fly];
        const { found } = await resolve(t.left, ctx.load);
        const list = [...new Set(found.map((f) => f.entry))];
        if (!list.length) { box.querySelector('.need').textContent = 'Không tìm lại được câu của bài này (nội dung đã đổi).'; return; }
        ctx.quiz(list, '#/', { he: t.level.xu, full: true });
      }));
      box.querySelector('[data-write]')?.addEventListener('click', async () => {
        const { words: list } = await resolve(writes, ctx.load);
        if (list.length) ctx.write(list.map((w) => ({ ...w.word, deck: w.deck })), '#/');
      });
    },
  };
}
