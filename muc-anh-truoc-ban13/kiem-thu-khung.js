// Đếm số hình khác nhau thật sự hiện ra trong mỗi động tác, so với mức tối thiểu trong file đồ họa.
// Mở xem-hoat-anh.html rồi chạy: (await import('./kiem-thu-khung.js')).chay('hon' | 'quai')
export function chay(loai) {
  const IK = window.IK, cv = document.querySelector('#man'), g = cv.getContext('2d');
  const ngau = Math.random;
  const bam = () => { const d = g.getImageData(100, 100, 520, 340).data; let h = 2166136261; for (let i = 0; i < d.length; i += 4) h = Math.imul(h ^ (d[i] << 16 | d[i + 1] << 8 | d[i + 2]), 16777619); return h >>> 0; };
  const dem = (ai, viec, giay) => {
    const s = new Set();
    for (let i = 0; i < 48; i++) { Math.random = () => 0.5; window.xem.chon(loai, ai, viec, 0.01 + (i / 48) * giay); s.add(bam()); Math.random = ngau; }
    return s.size;
  };
  // [mức tối thiểu, độ dài một vòng tính bằng giây]
  const HON = { dung: [6, 2], nghi: [8, 4], chay: [8, 0.55], quay: [3, 0.5], nhay: [2, 0.5], dinh: [1, 0.5], roi: [2, 0.5], dap: [3, 0.49], lon: [6, 0.59], ne: [6, 0.49], leo: [6, 0.7], truot: [2, 0.6], treo: [5, 2], leomep: [5, 0.69], do: [4, 0.49], dau: [2, 0.49], dungDay: [4, 0.99], chet: [8, 1.12] };
  const QUAI = { cho: [4, 2], di: [6, 0.9], gong: [3, 0.99], danh: [3, 0.99], trung: [2, 0.4], chet: [6, 0.98] };
  const thieu = [], nhoNhat = {};
  let tong = 0;
  const ghi = (ai, viec, n, can) => { tong++; const k = viec.split(':')[0]; nhoNhat[k] = Math.min(nhoNhat[k] ?? 99, n); if (n < can) thieu.push(`${ai} ${viec}: ${n}/${can}`); };
  if (loai === 'quai') {
    for (const so of Object.keys(IK.QUAI)) for (const [v, [can, giay]] of Object.entries(QUAI)) ghi(so, v, dem(so, v, giay), can);
  } else {
    for (const h of IK.HON) {
      for (const [v, [can, giay]] of Object.entries(HON)) ghi(h.id, v, dem(h.id, v, giay), can);
      window.xem.chon('hon', h.id);
      const viec = [...document.querySelector('#viec').options].map((o) => o.value);
      for (const v of viec) {
        if (v.startsWith('danh:')) ghi(h.id, v, dem(h.id, v, 0.74), 7);
        if (v.startsWith('chieu:') && IK.SKILL[v.slice(6)].dang) ghi(h.id, v, dem(h.id, v, Math.max(0.4, IK.SKILL[v.slice(6)].dur) - 0.02), 8);
      }
    }
  }
  return { tong, nhoNhat, thieu };
}
