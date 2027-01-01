// Nhân vật vẽ bằng LibreSprite: art/nhanvat.png (Bút Lông) và art/quat.png (Quạt Giấy).
// Mới có đứng, chạy, nhảy, rơi và đòn đánh. Tư thế chưa vẽ thì trả về null để game dùng hình cũ.
window.NhanVat = (() => {
  const W = 136, H = 104, OX = 56, OY = 86;
  function nap(duong) { // cắt dải ảnh ngang thành từng khung
    const khung = [], anh = new Image();
    anh.onload = () => {
      for (let i = 0; i * W < anh.width; i++) {
        const cv = document.createElement('canvas');
        cv.width = W; cv.height = H;
        cv.getContext('2d').drawImage(anh, i * W, 0, W, H, 0, 0, W, H);
        khung[i] = { cv, ox: OX, oy: OY };
      }
    };
    anh.src = duong;
    return khung;
  }
  const BUT = nap('art/nhanvat.png'), QUAT = nap('art/quat.png');
  const buoc = chay => Math.floor(chay / (Math.PI * 2) * 8) % 8;

  function nhip(s) { // đòn đánh chia bốn nhịp: lấy đà, vung, hết tầm, thu về
    const { tu, den, dai } = s.don;
    const moc = s.vk === 0 && s.n === 4 ? [tu * 0.6, tu] : [tu, (tu + den) / 2]; // đòn bổ giơ cao lâu hơn
    moc.push(den + (dai - den) * 0.5);
    const k = moc.findIndex(m => s.dt < m);
    return k < 0 ? 3 : k;
  }
  function soBut(s) {
    if (s.st === 'dung') return Math.floor(s.gio * 3) % 4;
    if (s.st === 'chay') return 4 + buoc(s.chay);
    if (s.st === 'nhay') return 32;
    if (s.st === 'roi') return 33;
    if (s.st === 'danh' && s.don) return 12 + s.n * 4 + (s.n === 3 ? Math.floor(s.dt / s.don.dai * 8) % 4 : nhip(s)); // đòn xoay: bút quay hai vòng
    return -1;
  }
  function soQuat(s) {
    if (s.st === 'dung') return Math.floor(s.gio * 3) % 4;
    if (s.st === 'chay') return 4 + buoc(s.chay);
    if (s.st === 'nhay') return 12;
    if (s.st === 'roi') return 13;
    if (s.st !== 'danh' || !s.don) return -1;
    const k = nhip(s);
    if (s.n < 2 && !s.dat) return 90 + s.n * 4 + k;
    if (s.n < 2 && s.di) return 26 + s.n * 32 + buoc(s.chay) * 4 + k; // vừa đi vừa phẩy: chân vẫn bước
    return 14 + s.n * 4 + k;
  }
  function hinh(s) {
    if (s.giang) return null;
    if (s.vk === 0) return BUT[soBut(s)] || null;
    if (s.vk === 1) return QUAT[soQuat(s)] || null;
    return null;
  }
  return { hinh };
})();
