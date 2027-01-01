// Các màn Ôn lại, Xu, Thống kê (dựng nội dung và gắn nút).
import { glyph } from './icons.js';
import { XU, NHO, NGAY_DAU } from './cauhinh.js';
import { rightAnswer } from './cham.js';
import { esc } from './md.js';
import { all, replaceAll } from './kho.js';
import { docSao, docBoLuu, thaySan, docTT } from './santien.js';
import { beep } from './am.js';
import { get, set, SETTINGS } from './caidat.js';
import { schedule, resolve } from './onlai.js';
import { keyOf } from './lich.js';
import { dongNgay } from './sale.js';
import { loadSaved, saveButton } from './so.js';
import { cauViet } from './ontap.js';
import { PLAN_KEY } from './sanh.js';
import { syncCard, bindSync, syncing, forgetSync } from './dongbo.js';
import { balance, gemBalance, avBalance, transfer, refund, day } from './xu.js';
import { thuongGem } from './gem.js';
import { BO, xuBo, ngocCon } from './xubo.js';
import { stats, backup, readBackup } from './thongke.js';

const head = (title) => `<header class="top"><a class="key" href="#/" aria-label="Quay lại">${glyph('lui')}</a><h1 class="muc">${title}</h1><a class="key" href="#/caidat" aria-label="Cài đặt">${glyph('cai')}</a></header>`;
const when = (at) => new Date(at).toLocaleString('vi-VN', { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' });
const percent = (t) => (t.n ? Math.round((t.ok / t.n) * 100) : 0);
const KIND = { mc: 'Trắc nghiệm', tf: 'Đúng/sai', fill: 'Điền, viết', order: 'Sắp xếp', match: 'Nối', nghe: 'Nghe', viet: 'Tập viết chữ' };

const SAI_MOI_LAN = 30; // số câu sai làm lại mỗi lần bấm
const TU_MOI_LAN = 60; // Kho từ hiện thêm mỗi lần

// Sổ ghi chú: câu đã lưu, và các câu đang sai chưa thuộc.
export async function bookScreen(ctx) {
  const saved = (await loadSaved()).filter((r) => ctx.inLang(r.deck, r.qid));
  const rows = (await all('luot')).filter((r) => ctx.inLang(r.deck, r.qid));
  const wrong = schedule(rows).filter((e) => !e.done).sort((a, b) => b.wrong - a.wrong);
  const describe = async (items) => {
    const { found, words } = await resolve(items, ctx.load);
    return {
      entries: [...new Set(found.map((f) => f.entry))],
      rows: [
        ...found.map((f) => {
          const { q } = f.entry;
          const left = q.kind === 'match' ? q.left.find((l) => l.id === f.qid) : null;
          return { ...f, text: left ? left.text : q.listen ? `Nghe: ${q.listen.text}` : q.text, answer: left ? q.right.find((r) => r.key === left.key).text : q.kind === 'mau' ? q.sample : rightAnswer(q) };
        }),
        ...words.map((w) => ({ ...w, text: `Viết chữ: ${w.word.meaning}`, answer: `${w.word.word} ${w.word.pinyin}` })),
      ],
    };
  };
  const mine = await describe(saved);
  const bad = await describe(wrong.slice(0, 60));
  // câu hôm nay đã làm đúng thì xếp cuối (đúng thêm trong ngày không được tính), để bấm lại là ra câu khác
  const homNay = day();
  const cho = [...wrong].sort((a, b) => (a.right === homNay) - (b.right === homNay));
  // chỉ đếm và làm những câu còn tìm lại được (nội dung đổi thì câu cũ có thể mất)
  const con = new Set((await describe(cho.slice(0, 60))).rows.map((r) => keyOf(r.deck, r.qid)));
  const lamLai = cho.filter((e) => con.has(keyOf(e.deck, e.qid))).slice(0, SAI_MOI_LAN);
  const card = (r, note) => `<article class="card q"><p>${esc(r.text)}</p><details><summary>${note}xem đáp án</summary><p class="good">${esc(r.answer)}</p></details>${saveButton(r.deck, r.qid)}</article>`;
  const html = `${head('Sổ')}
    ${mine.entries.length ? `<button class="big" data-act="quiz">▶ Luyện ${mine.rows.length} mục đã lưu</button>` : ''}
    ${lamLai.length ? `<button class="big" data-act="sai">▶ Làm lại ${lamLai.length} câu ${wrong.length > SAI_MOI_LAN ? 'sai nhiều nhất' : 'đang sai'}</button>` : ''}
    <h2 class="sub center">Đã lưu (${saved.length})</h2>
    ${mine.rows.map((r) => card(r, '')).join('') || '<p class="card center">Chưa lưu gì.</p>'}
    <h2 class="sub center">Đang sai (${wrong.length > 60 ? wrong.length : bad.rows.length})</h2>
    ${bad.rows.map((r) => card(r, `Sai ${r.wrong} lần · đúng liền ${r.streak}/${NHO} · `)).join('')}`;
  return {
    html,
    bind(box) {
      box.querySelector('[data-act="quiz"]')?.addEventListener('click', () => ctx.quiz(mine.entries, '#/so', { full: true }));
      box.querySelector('[data-act="sai"]')?.addEventListener('click', async (e) => {
        e.currentTarget.disabled = true;
        // lamLai đã xếp sẵn thứ tự: không xáo (trừ khi bạn bật xáo trong Cài đặt)
        const { found, words } = await resolve(lamLai, ctx.load);
        const list = [...new Set(found.map((f) => f.entry)), ...words.map((w) => cauViet(w.word, w.deck))];
        ctx.quiz(list, '#/so', { full: true, mix: false, on: true });
      });
    },
  };
}

// Kho từ vựng toàn bộ: tìm theo chữ, pinyin hoặc nghĩa.
export async function vocabStore(ctx) {
  await loadSaved();
  const list = await ctx.allWords();
  const plain = (s) => s.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase();
  const keys = list.map((w) => plain(`${w.word} ${w.pinyin} ${w.meaning}`));
  const row = (w) => `<article class="card"><p><b class="word">${esc(w.word)}</b> <span class="sound">${esc(w.pinyin)}</span></p><p>${esc(w.meaning)}</p>${saveButton('kho', `tu-${w.word}`)} <button class="chip ico-btn" data-doc="${esc(w.word)}" aria-label="Nghe" title="Nghe">${glyph('loa')}</button></article>`;
  let hits = list;
  let hien = 0;
  // lấy thêm một trang; chỉ dựng phần mới để máy không phải vẽ lại cả danh sách
  const trang = () => hits.slice(hien, (hien += TU_MOI_LAN)).map(row).join('');
  const dem = () => `${hits.length} từ${hits.length > hien ? `, đang hiện ${hien} từ đầu` : ''}`;
  const show = (q) => {
    hits = q ? list.filter((_, i) => keys[i].includes(plain(q))) : list;
    hien = 0;
    const rows = trang();
    return `<p class="hint">${dem()}</p>${rows}`;
  };
  return {
    html: `${head('Kho từ')}<input class="blank" type="search" placeholder="Tìm chữ, pinyin hoặc nghĩa" aria-label="Tìm từ"><div class="list vocab">${show('')}</div><button class="big plain" data-them${hits.length > hien ? '' : ' hidden'}>Xem thêm</button>`,
    bind(box) {
      const vocab = box.querySelector('.vocab');
      const them = box.querySelector('[data-them]');
      box.querySelector('input').addEventListener('input', (e) => {
        vocab.innerHTML = show(e.target.value.trim());
        them.hidden = hits.length <= hien;
      });
      them.addEventListener('click', () => {
        vocab.insertAdjacentHTML('beforeend', trang());
        vocab.querySelector('.hint').textContent = dem();
        them.hidden = hits.length <= hien;
      });
    },
  };
}

// mỗi bộ một dòng: tên, xu bộ, ngọc bộ
export const theBo = (ledger, luot, H) => {
  const xu = xuBo(ledger);
  const ngoc = ngocCon(ledger, luot);
  return `<ul class="bo-vi">${BO.map((b) => `<li style="--bo:${b.mau}"><a href="#/bobai/${b.id}"><span>${esc(b.ten)}</span><span>${H.icon(`xu-${b.id}`, 'Xu bộ')} <b>${xu[b.id]}</b></span><span>${H.icon(`ngoc-${b.id}`, 'Ngọc bộ')} <b>${ngoc[b.id]}</b></span></a></li>`).join('')}</ul>`;
};

export async function coinScreen(ctx) {
  await thuongGem().catch(() => 0);
  const ledger = await all('xu');
  const have = avBalance(ledger);
  const codes = ledger.filter((r) => r.type === 'chuyen').reverse();
  const dong = (lop, ten, so) => `<div><span class="quay-dong"><i class="${lop}" aria-hidden="true"></i></span><b>${so}</b><small>${ten}</small></div>`;
  const html = `${head('Ngân Khố')}${dongNgay()}
    <section class="card score"><div class="ba-dong">${dong('coin', 'Coin', balance(ledger))}${dong('gem', 'Gem', gemBalance(ledger))}${dong('av', 'Xu AVION', have)}</div>
      <a class="big" href="#/the">✦ Bảo Các</a></section>
    <section class="card"><h2>Xu và ngọc bộ bài</h2><p class="hint">Bấm vào một bộ để xem bộ bài Thiên Cơ.</p>${theBo(ledger, await all('luot'), await import('./bobai-hinh.js'))}</section>
    <section class="card"><h2>Chuyển xu sang AVION</h2>
      <p><i class="av" aria-hidden="true"></i> <b>${have}</b> Xu AVION</p><p class="hint">Có khi bán thẻ đã ghép đủ, bán bản thừa hoặc thắng trận đấu bài.</p>
      <input class="blank" type="number" inputmode="numeric" min="1" max="${have}" placeholder="Số xu muốn chuyển" aria-label="Số xu muốn chuyển" ${have ? '' : 'disabled'}>
      <button class="big" data-act="make" ${have ? '' : 'disabled'}>Tạo mã xu</button>
      <p class="hint">Tạo mã là trừ xu ngay.</p><p class="need" aria-live="polite"></p></section>
    ${codes.length ? '<h2 class="sub">Mã đã tạo</h2>' : ''}
    ${codes.map((r) => `<article class="card"><p class="code-line">${esc(r.code)}</p><p class="hint">${-(r.av || r.xu)} ${r.av ? '<i class="av" role="img" aria-label="Xu AVION"></i>' : 'xu'} · ${when(r.at)}${r.refunded ? ' · đã hoàn lại' : ''}</p>
      ${r.refunded ? '' : `<div class="chips"><button class="chip" data-copy="${esc(r.code)}">⧉ Sao chép</button><button class="chip" data-refund="${r.id}">↺ Hoàn lại</button></div>`}</article>`).join('')}`;
  return {
    html,
    bind(box) {
      const input = box.querySelector('input');
      let busy = false;
      box.querySelector('[data-act="make"]').addEventListener('click', async () => {
        if (busy) return;
        busy = true;
        const code = await transfer(Number(input.value));
        busy = false;
        if (!code) { box.querySelector('.need').textContent = `Nhập số xu từ 1 đến ${have}.`; return; }
        beep([988, 1319, 1568]);
        ctx.redraw();
      });
      box.querySelectorAll('[data-copy]').forEach((b) => b.addEventListener('click', async () => {
        try { await navigator.clipboard.writeText(b.dataset.copy); b.textContent = '✔ Đã sao chép'; } catch { b.textContent = 'Không sao chép được, hãy chép tay'; }
      }));
      box.querySelectorAll('[data-refund]').forEach((b) => b.addEventListener('click', async () => {
        // hỏi lại: chỉ hoàn khi chắc chắn chưa nhập bên AVION
        if (!b.dataset.sure) { b.dataset.sure = '1'; b.textContent = 'Chắc chắn CHƯA nhập vào AVION? Bấm lần nữa'; return; }
        await refund(Number(b.dataset.refund));
        ctx.redraw();
      }));
    },
  };
}

export async function statsScreen(ctx) {
  const rows = (await all('luot')).filter((r) => ctx.inLang(r.deck, r.qid));
  const s = stats(rows, Date.now(), NGAY_DAU);
  const top = Math.max(1, ...s.recent.map((d) => d.n));
  // danh sách dài chỉ hiện 3 dòng đầu, bấm mới hiện hết
  const gon = (dong) => (dong.length > 3 ? `${dong.slice(0, 3).join('')}<div class="tk-an" hidden>${dong.slice(3).join('')}</div><button type="button" class="chip tk-them" aria-expanded="false">Xem tất cả ${dong.length} ▾</button>` : dong.join(''));
  // bộ bài, dạng câu vừa làm xếp trước
  const moi = (map, khoa) => { const luc = new Map(); for (const r of rows) { const k = khoa(r); if (!(luc.get(k) > r.at)) luc.set(k, r.at); } return [...map].sort((a, b) => luc.get(b[0]) - luc.get(a[0])); };
  // một phần: tên bên trái, thanh ở giữa, rồi % và số lượt thẳng cột
  const table = (title, rows) => (rows.length ? `<section class="card tk"><h2>${title}<small>đúng · lượt</small></h2>${gon(rows.map(([name, t]) => `<div class="tk-dong"><span>${esc(name)}</span><div class="prog"><b style="width:${percent(t)}%"></b></div><b>${percent(t)}%</b><small>${t.n}</small></div>`))}</section>` : '');
  const ngay = (d) => `${Number(d.date.slice(6))}/${Number(d.date.slice(4, 6))}`;
  const tron = `<svg viewBox="0 0 100 100" role="img" aria-label="Đúng ${percent(s)}%"><circle cx="50" cy="50" r="42" class="nen"/><circle cx="50" cy="50" r="42" class="day" pathLength="100" stroke-dasharray="${percent(s)} 100"/><text x="50" y="54">${percent(s)}%</text><text x="50" y="70" class="nho">đúng</text></svg>`;
  const byLang = new Map();
  for (const [id, t] of s.byDeck) {
    const name = ctx.lang(id) && `Tiếng ${ctx.lang(id)}`;
    if (!name) continue;
    const sum = byLang.get(name) || { n: 0, ok: 0 };
    byLang.set(name, { n: sum.n + t.n, ok: sum.ok + t.ok });
  }
  const worst = schedule(rows).sort((a, b) => b.wrong - a.wrong).slice(0, 5);
  const found = await resolve(worst, ctx.load);
  const worstRows = [
    ...found.found.map((f) => [f.wrong, f.entry.q.kind === 'match' ? f.entry.q.left.find((l) => l.id === f.qid)?.text : f.entry.q.listen?.text || f.entry.q.text]),
    ...found.words.map((w) => [w.wrong, w.word.word]),
  ].sort((a, b) => b[0] - a[0]);
  const html = `${head('Thống kê')}
    <section class="card tk tk-tong">${tron}<dl><div><dt>Lượt trả lời</dt><dd>${s.n}</dd></div><div><dt>Ngày đã học</dt><dd>${s.days}</dd></div><div><dt>Ngày liên tiếp</dt><dd>${s.streak}</dd></div></dl></section>
    <section class="card tk"><h2>14 ngày gần đây<small>số lượt trả lời</small></h2>
      <div class="tk-do"><div class="tk-truc"><span>${top}</span><span>${Math.round(top / 2)}</span><span>0</span></div>
      <div class="tk-cot">${s.recent.map((d) => `<div title="${ngay(d)}: ${d.ok}/${d.n} đúng"><i style="height:${(d.n / top) * 100}%"><u style="height:${percent(d)}%"></u></i></div>`).join('')}</div></div>
      <div class="tk-moc"><span>${ngay(s.recent[0])}</span><span>${ngay(s.recent[7])}</span><span>Hôm nay</span></div>
      <p class="tk-chu"><span class="dung"></span>Trả lời đúng<span class="sai"></span>Trả lời sai</p></section>
    ${byLang.size > 1 ? table('Theo ngôn ngữ', [...byLang]) : ''}
    ${table('Theo bộ bài', moi(s.byDeck, (r) => r.deck).map(([id, t]) => [ctx.name(id), t]).filter(([n]) => n))}
    ${table('Theo dạng câu', moi(s.byKind, (r) => r.kind).map(([k, t]) => [KIND[k] || k, t]))}
    ${worstRows.length ? `<section class="card tk"><h2>Hay sai nhất</h2><ol class="tk-sai">${gon(worstRows.map(([n, text]) => `<li><span class="clamp">${esc(text)}</span><b>${n} lần</b></li>`))}</ol></section>` : ''}
    ${s.exams.length ? `<section class="card tk"><h2>Đề thi thử</h2>${gon(s.exams.slice(-8).reverse().map((e) => `<div class="row"><span>${esc(ctx.group(e.deck))} · ${when(e.at)}</span><b class="${e.ok ? 'good' : 'bad'}">${esc(e.given)}</b></div>`))}</section>` : ''}`;
  return {
    html,
    bind(box) {
      box.querySelectorAll('.tk-them').forEach((b) => b.addEventListener('click', () => {
        const an = b.parentElement.querySelector('.tk-an');
        an.hidden = !an.hidden;
        b.setAttribute('aria-expanded', String(!an.hidden));
        b.textContent = an.hidden ? `Xem tất cả ${b.parentElement.querySelectorAll('.tk-dong, li, .row').length} ▾` : 'Thu gọn ▴';
      }));
    },
  };
}

// Đồng bộ và sao lưu, nằm trong màn Cài đặt.
export const dataCard = () => `<section class="card"><h2>Dữ liệu</h2>
  ${syncCard()}
  <div class="cd-dong"><span>Sao lưu</span><div class="cd-nut">
    <button type="button" class="chip" data-act="save" aria-label="Xuất file sao lưu" title="Xuất file sao lưu">⬇</button>
    <label class="chip filepick" aria-label="Nạp file sao lưu" title="Nạp file sao lưu">⬆<input type="file" accept=".json,application/json" hidden></label></div></div>
  <p class="need" aria-live="polite"></p></section>`;

export function bindData(box, ctx) {
  bindSync(box);
  box.querySelector('[data-act="save"]').addEventListener('click', async () => {
    const caidat = Object.fromEntries(SETTINGS.map((x) => [x.id, get(x.id)]));
    const data = backup(await all('luot'), await all('xu'), caidat, Date.now(), await all('so'), { sao: docSao(), bodau: docBoLuu(), tt: docTT() });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([JSON.stringify(data)], { type: 'application/json' }));
    a.download = `ocaso-sao-luu-${day()}.json`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 2000);
  });
  const note = box.querySelector('.need');
  box.querySelector('input[type="file"]').addEventListener('change', async (e) => {
    const file = e.target.files[0];
    e.target.value = '';
    if (!file) return;
    const data = readBackup(await file.text());
    if (!data) { note.textContent = 'File này không phải bản sao lưu của OCASO hoặc bị hỏng. Dữ liệu cũ giữ nguyên.'; return; }
    note.innerHTML = `File ngày ${when(data.luc)}: ${data.luot.length} lượt trả lời. Nạp sẽ <b>thay toàn bộ</b> dữ liệu đang có.${syncing() ? ' Đang đồng bộ nên dữ liệu trên mạng sẽ được gộp thêm vào.' : ''} <button class="chip">Đồng ý thay</button>`;
    note.querySelector('button').addEventListener('click', async () => {
      try {
        await replaceAll(data);
        await forgetSync();
        thaySan(data);
        for (const key of Object.keys(localStorage)) if (key.startsWith(PLAN_KEY)) localStorage.removeItem(key);
        for (const [id, v] of Object.entries(data.caidat || {})) if (SETTINGS.some((x) => x.id === id)) set(id, v);
        ctx.redraw();
      } catch { note.textContent = 'Không nạp được. Dữ liệu cũ giữ nguyên.'; }
    });
  });
}
