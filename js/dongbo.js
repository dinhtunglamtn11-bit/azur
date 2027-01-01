// Tự đồng bộ việc học qua Firebase. Máy vẫn là nơi lưu chính: mất mạng vẫn học, có mạng thì gộp.
import { FIREBASE } from './dongbo-cauhinh.js';
import { facts, plan, packets, keyOf, quaMoi, quaBu } from './gop.js';
import { all, put, del, add, addMany, onWrite } from './kho.js';
import { tombs, saveTombs } from './so.js';
import { seenSet, markSeen } from './lotrinh.js';
import { docSao, docBoLuu, ghiSao, ghiBo, docTT, ghiTT } from './santien.js';

const SDK = 'https://www.gstatic.com/firebasejs/12.10.0/';
const FLAG = 'azur.dongbo';
const on = () => { try { return localStorage.getItem(FLAG) === '1'; } catch { return false; } };
const setFlag = (v) => { try { if (v) localStorage.setItem(FLAG, '1'); else localStorage.removeItem(FLAG); } catch { /* dùng tạm */ } };

let sdk = null; // { auth, db, a: module đăng nhập, f: module dữ liệu }
let loading = null;
let user = null;
let note = '';
let changed = () => {};
let running = false;
let again = false;
let timer = 0;
const watchers = new Set();
const tell = (text = note) => { note = text; for (const fn of watchers) fn(); };

const explain = (e) => ({
  'auth/unauthorized-domain': 'Địa chỉ app chưa được thêm vào Authorized domains của Firebase.',
  'auth/popup-blocked': 'Trình duyệt chặn cửa sổ đăng nhập. Hãy cho phép rồi bấm lại.',
  'auth/popup-closed-by-user': 'Bạn đã đóng cửa sổ đăng nhập.',
  'auth/operation-not-allowed': 'Firebase chưa bật đăng nhập Google.',
  'permission-denied': 'Firebase từ chối: kiểm tra lại luật bảo mật của Firestore.',
  'resource-exhausted': 'Hết lượt miễn phí hôm nay, mai tự đồng bộ tiếp.',
}[e?.code] || 'Chưa đồng bộ được, sẽ thử lại khi có mạng.');

function load() {
  loading ||= (async () => {
    const [app, a, f] = await Promise.all(['firebase-app.js', 'firebase-auth.js', 'firebase-firestore.js'].map((n) => import(SDK + n)));
    const root = app.initializeApp(FIREBASE);
    const auth = a.getAuth(root);
    sdk = { auth, db: f.getFirestore(root), a, f };
    a.onAuthStateChanged(auth, (u) => {
      user = u;
      tell('');
      if (u) sync();
    });
    return sdk;
  })().catch((e) => { loading = null; throw e; });
  return loading;
}

const within = (work, ms = 30000) => Promise.race([work, new Promise((_, no) => setTimeout(() => no(new Error('cham')), ms))]);

const readLocal = async () => ({ luot: await all('luot'), xu: await all('xu'), so: await all('so'), xoa: tombs(), xem: [...seenSet()], sao: docSao(), bodau: docBoLuu(), tt: docTT() });

async function apply(local, incoming) {
  const p = plan(local, incoming);
  if (p.luot.length) await addMany('luot', p.luot);
  if (p.xuThem.length) await addMany('xu', p.xuThem);
  for (const row of p.xuSua) await put('xu', row);
  for (const row of p.so.values()) await put('so', row);
  for (const key of p.soBo) await del('so', key);
  saveTombs(p.xoa);
  for (const id of p.xem) markSeen(id);
  ghiSao(p.sao);
  for (const r of p.bodau.values()) ghiBo(r.i, r.d, r.at);
  ghiTT(p.tt);
  return p.luot.length + p.xuThem.length + p.xuSua.length + p.so.size + p.soBo.size + p.xem.length + Object.keys(p.sao).length + p.bodau.size + Object.keys(p.tt).length;
}

export async function sync() {
  if (!sdk || !user || navigator.onLine === false) return;
  if (running) { again = true; return; }
  running = true;
  tell('Đang đồng bộ…');
  try {
    const { db, f } = sdk;
    const uid = user.uid;
    const box = f.collection(db, 'users', uid, 'goi');
    const meta = (await all('dongbo')).find((m) => m.uid === uid) || { uid, seen: 0, keys: [] };
    // bản cũ đã lướt qua các loại dữ liệu nó chưa hiểu: đọc lại từ đầu một lần
    if (meta.ban !== 3) { meta.seen = 0; meta.ban = 3; }
    const known = new Set(meta.keys);
    // lùi 2 phút phòng gói của máy kia ghi chậm; dòng đã có thì tự bỏ qua
    const snap = await within(f.getDocsFromServer(f.query(box, f.where('luc', '>', f.Timestamp.fromMillis(Math.max(0, meta.seen - 120000))), f.orderBy('luc'))));
    const incoming = snap.docs.flatMap((d) => JSON.parse(d.data().data));
    let got = incoming.length ? await apply(await readLocal(), incoming) : 0;
    const qua = quaMoi(snap.empty && !meta.seen && !meta.keys.length, await all('xu'));
    if (qua) { await add('xu', qua); got += 1; }
    const bu = quaBu(await all('luot'), await all('xu'));
    if (bu) { await add('xu', bu); got += 1; }
    for (const [type, row] of incoming) known.add(keyOf(type, row));
    for (const d of snap.docs) meta.seen = Math.max(meta.seen, d.data().luc.toMillis());
    const mine = [...facts(await readLocal())].filter(([k]) => !known.has(k));
    for (const part of packets(mine.map(([, e]) => e))) {
      await within(f.setDoc(f.doc(box), { luc: f.serverTimestamp(), data: JSON.stringify(part) }));
      for (const [type, row] of part) known.add(keyOf(type, row));
      await put('dongbo', { ...meta, keys: [...known] });
    }
    await put('dongbo', { ...meta, keys: [...known] });
    const now = new Date();
    tell(`${qua ? `Quà người mới: +${qua.xu} Coin, +${qua.gem} Gem. ` : ''}${bu ? `Quà tặng thêm: +${bu.xu} Coin, +${bu.gem} Gem, mỗi tộc bài +${bu.boXu} xu và +${bu.boNgoc} ngọc. ` : ''}Đã đồng bộ lúc ${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`);
    if (got) changed();
  } catch (e) {
    tell(explain(e));
  } finally {
    running = false;
    if (again) { again = false; later(); }
  }
}

function later() {
  clearTimeout(timer);
  timer = setTimeout(sync, 15000);
}

// Gọi một lần khi mở app; chỉ tải Firebase khi máy này đã đăng nhập.
export function startSync(onChanged) {
  changed = onChanged;
  if (!FIREBASE) return;
  const wake = () => { if (on()) load().then(sync).catch((e) => tell(explain(e))); };
  onWrite((store) => { if (on() && store !== 'dongbo') later(); });
  addEventListener('ocaso-doi', () => { if (on()) later(); });
  addEventListener('online', wake);
  document.addEventListener('visibilitychange', wake);
  wake();
}

// Nạp file sao lưu thay dữ liệu máy: quên mốc cũ để tải lại đầy đủ từ mạng.
export async function forgetSync() {
  for (const m of await all('dongbo')) await del('dongbo', m.uid);
}

export const syncing = () => Boolean(FIREBASE) && on();

export const syncCard = () => `<div class="sync"><div class="cd-dong"><span>Đồng bộ</span></div><div></div></div>`;

export function bindSync(root) {
  const card = root.querySelector('.sync');
  if (!card) return;
  const inner = card.lastElementChild;
  const draw = () => {
    if (!card.isConnected) { watchers.delete(draw); return; }
    if (!FIREBASE) { inner.innerHTML = '<p class="hint">Chưa cài đặt, việc học chỉ nằm trên máy này.</p>'; return; }
    inner.innerHTML = user
      ? `<p class="hint">${user.email || ''}</p><button class="big" data-sync="now">⟳ Đồng bộ ngay</button><button class="big plain" data-sync="out">Đăng xuất</button>`
      : `<button class="big" data-sync="in" ${sdk ? '' : 'disabled'}>Đăng nhập bằng Google</button>`;
    inner.insertAdjacentHTML('beforeend', `<p class="hint" aria-live="polite">${note}</p>`);
    inner.querySelector('[data-sync="now"]')?.addEventListener('click', sync);
    inner.querySelector('[data-sync="out"]')?.addEventListener('click', async () => { setFlag(false); await sdk.a.signOut(sdk.auth); });
    // cửa sổ đăng nhập phải mở ngay trong lúc bấm, nên Firebase đã tải sẵn từ trước
    inner.querySelector('[data-sync="in"]')?.addEventListener('click', () => {
      sdk.a.signInWithPopup(sdk.auth, new sdk.a.GoogleAuthProvider()).then(() => { setFlag(true); sync(); }).catch((e) => tell(explain(e)));
    });
  };
  watchers.add(draw);
  draw();
  if (FIREBASE && !sdk) load().then(draw).catch(() => tell('Không tải được Firebase. Kiểm tra mạng rồi mở lại màn này.'));
}
