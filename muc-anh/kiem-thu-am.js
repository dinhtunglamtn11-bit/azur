// Kiểm âm thanh: dựng từng tiếng và từng bản nhạc ra bộ đệm (không ra loa), đo có tiếng thật, không vỡ, không trùng nhau.
// Chạy trong game: await (await import('./kiem-thu-am.js')).chay()
export async function chay() {
  const IK = window.IK, A = IK.Am, loi = [];
  const do_ = (d) => { let to = 0, s = 0; for (let i = 0; i < d.length; i++) { const v = Math.abs(d[i]); to = Math.max(to, v); s += v * v; } return { to, rms: Math.sqrt(s / d.length) }; };
  const van = (d) => { // dấu vân: năng lượng và số lần đổi dấu theo 24 đoạn
    const n = 24, b = Math.floor(d.length / n), a = [];
    for (let j = 0; j < n; j++) { let e = 0, z = 0; for (let i = j * b + 1; i < (j + 1) * b; i++) { e += Math.abs(d[i]); if ((d[i] > 0) !== (d[i - 1] > 0)) z++; } a.push(Math.round(e / b * 400), Math.round(z / 40)); }
    return a.join(',');
  };
  const can = [];
  for (const h of IK.HON) for (const id of h.chieu) can.push('c_' + id);
  for (const vk of IK.VK) can.push('vk_' + vk.cam);
  for (const ma of Object.keys(IK.TRUM)) can.push('ra_' + ma, 'gd_' + ma);
  for (const ds of IK.RIENG) for (const k of ds) if (k !== 'reCo') can.push('v_' + k);
  for (const ten of new Set(can)) if (!A.TIENG[ten]) loi.push('thiếu tiếng ' + ten);

  const vans = new Map();
  let soTieng = 0;
  for (const ten of Object.keys(A.TIENG)) {
    const d = await A.thuTieng(() => A.TIENG[ten](), 2.2), r = do_(d), v = van(d);
    soTieng++;
    if (r.to < 0.008) loi.push(`${ten}: gần như không nghe thấy (${r.to.toFixed(3)})`);
    if (r.to > 1) loi.push(`${ten}: vỡ tiếng (${r.to.toFixed(2)})`);
    if (/^(c_|ra_|gd_|vk_)/.test(ten)) { if (vans.has(v)) loi.push(`${ten} giống hệt ${vans.get(v)}`); vans.set(v, ten); }
    // tiếng từng đòn: phép so này thô nên chỉ đòi các đòn trong cùng một cây phải khác nhau
    if (ten.startsWith('don_')) { const khoa = ten.replace(/\d+$/, '') + v; if (vans.has(khoa)) loi.push(`${ten} giống hệt ${vans.get(khoa)}`); vans.set(khoa, ten); }
  }
  for (let so = 1; so <= 95; so++) for (const chet of [false, true]) { const r = do_(await A.thuTieng(() => A.giongQuai(so, chet), 1)); soTieng++; if (r.to < 0.008) loi.push(`quái ${so} ${chet ? 'chết' : 'gồng'}: không có tiếng`); }

  const N = A.NHAC, nhacVan = new Map(), ds = [];
  for (let so = 1; so <= 30; so++) for (let ban = 1; ban <= 5; ban++) ds.push([so, ban]);
  for (let so = 1; so <= 3; so++) ds.push([so, 0]);
  for (const [so, ban] of ds) {
    const b = N.lapBai(IK.AI[so - 1].nhac, so, ban || undefined);
    const d = await A.thuTieng(() => { let t = 0.02; for (let i = 0; i < 48; i++) { N.danh(b, i, t); t += b.buoc; } }, 48 * b.buoc + 1.5);
    const r = do_(d), v = van(d), ten = `ải ${so} bản ${ban}`;
    if (r.rms < 0.004) loi.push(`${ten}: nhạc quá nhỏ`);
    if (r.to > 1) loi.push(`${ten}: nhạc vỡ (${r.to.toFixed(2)})`);
    if (nhacVan.has(v)) loi.push(`${ten} giống hệt ${nhacVan.get(v)}`);
    nhacVan.set(v, ten);
  }
  // mọi vũ khí đều phải phát được cả tiếng vung lẫn tiếng trúng
  for (const v of IK.VK) for (const ten of ['trung', 'trungNang']) { try { const r = do_(await A.thuTieng(() => A.TIENG[ten](v.cam, true), 1)); soTieng++; if (r.to < 0.008) loi.push(`${ten} ${v.cam}: không nghe thấy`); } catch (e) { loi.push(`${ten} ${v.cam}: ${e.message}`); } }
  return { soTieng, soBai: ds.length, loi };
}
