// Dữ liệu trong máy (IndexedDB): 'luot' là các lượt trả lời, 'xu' là sổ xu.
// Mỗi kho một cơ sở dữ liệu riêng: khỏi phải nâng cấp (nâng cấp bị treo khi còn tab cũ đang mở).
import { get } from './caidat.js';
const STORES = { luot: ['azur', { autoIncrement: true }], xu: ['azur-xu', { keyPath: 'id', autoIncrement: true }], so: ['azur-so', { keyPath: 'key' }], dongbo: ['azur-dongbo', { keyPath: 'uid' }] };
const dbs = {};
function open(store) {
  const [name, options] = STORES[store];
  dbs[store] ||= new Promise((resolve, reject) => {
    const req = indexedDB.open(name, 1);
    req.onupgradeneeded = () => req.result.createObjectStore(store, options);
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => { delete dbs[store]; reject(req.error); };
  });
  return dbs[store];
}

const run = async (store, mode, work) => {
  const t = (await open(store)).transaction(store, mode);
  const req = work(t.objectStore(store));
  return new Promise((done, fail) => {
    t.oncomplete = () => done(req?.result);
    t.onerror = t.onabort = () => fail(t.error);
  });
};

// Lịch sử trả lời và sổ xu có thể lên vài vạn dòng, đọc lại sau mỗi câu thì giật. Đọc một lần rồi giữ trong bộ nhớ.
const GIU = ['luot', 'xu'];
const nho = {};
const channel = globalThis.BroadcastChannel ? new BroadcastChannel('azur-luot') : null;
// tab khác vừa ghi thì đọc lại
if (channel) channel.onmessage = (e) => { for (const s of GIU.includes(e.data) ? [e.data] : GIU) delete nho[s]; };
const changed = (store) => { if (GIU.includes(store)) channel?.postMessage(store); };
const read = (store) => run(store, 'readonly', (s) => s.getAll());

export const all = async (store) => {
  try {
    if (!GIU.includes(store)) return await read(store);
    nho[store] ||= read(store);
    return (await nho[store]).slice();
  } catch {
    delete nho[store];
    return [];
  }
};
// ai cần biết máy vừa ghi thêm (để đồng bộ)
const writers = [];
export const onWrite = (fn) => writers.push(fn);
const told = (store) => { for (const fn of writers) fn(store); };

export async function add(store, row) {
  const before = nho[store];
  const key = await run(store, 'readwrite', (s) => s.add(row));
  if (GIU.includes(store)) {
    // sổ xu đánh số dòng tự động: dòng giữ trong bộ nhớ cũng phải có số
    if (before && nho[store] === before) (await before).push(store === 'xu' ? { ...row, id: key } : { ...row });
    else delete nho[store];
    changed(store);
  }
  told(store);
  return key;
}
const write = (store, work) => run(store, 'readwrite', work).then((out) => { if (GIU.includes(store)) { delete nho[store]; changed(store); } told(store); return out; });
export const addMany = (store, rows) => write(store, (s) => { for (const row of rows) s.add(row); });
export const put = (store, row) => write(store, (s) => s.put(row));
export const del = (store, key) => write(store, (s) => s.delete(key));

const fill = (store, rows) => write(store, (s) => { s.clear(); for (const row of rows) s.add(row); });

// Thay toàn bộ dữ liệu khi nạp file sao lưu; hỏng giữa chừng thì trả lại dữ liệu cũ.
export async function replaceAll({ luot, xu, so = [] }) {
  const data = { luot, xu, so };
  const old = {};
  for (const store of Object.keys(data)) old[store] = await run(store, 'readonly', (s) => s.getAll());
  try {
    for (const store of Object.keys(data)) await fill(store, data[store]);
  } catch (e) {
    for (const store of Object.keys(data)) await fill(store, old[store]).catch(() => {});
    throw e;
  }
}

const listeners = [];
export const onRecord = (fn) => listeners.push(fn);

export async function record(row) {
  // kho từ chung không thuộc bộ nào: ghi tiếng đang học để biết tính xu, ngọc cho bộ bài nào
  const full = { ...row, at: Date.now(), ...(row.deck === 'kho' ? { ng: get('tieng') } : {}) };
  try { await add('luot', full); } catch { return; /* máy không cho lưu: vẫn làm bài được */ }
  for (const fn of listeners) fn(full);
}

// Mã của mọi câu đã từng trả lời đúng.
export async function answeredRight() {
  return new Set((await all('luot')).filter((r) => r.ok).map((r) => r.qid));
}
