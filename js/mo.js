// Màn mở app: mặt trời lặn, màu chảy xuống chữ; thuyền lướt qua hết là tải xong, bấm để vào.
// Script thường (không phải module) để chạy ngay, trước khi app tải xong.
(() => {
  const mo = document.getElementById('mo');
  if (!mo) return;
  let tat = false;
  try { tat = JSON.parse(localStorage.getItem('azur.caidat'))?.motion === 'tat'; } catch { /* dùng mặc định */ }
  if (tat || matchMedia('(prefers-reduced-motion:reduce)').matches) { mo.remove(); return; }

  const TOI_THIEU = 1000; // đủ cho mặt trời lặn xong
  const batDau = performance.now();
  let xong = false;
  const san = () => {
    if (xong) return;
    xong = true;
    setTimeout(() => mo.classList.add('san'), Math.max(0, TOI_THIEU - (performance.now() - batDau)));
  };
  window.daTai = san;
  // lỗi tải thì sau 10 giây vẫn cho vào để thấy thông báo
  setTimeout(san, 10000);

  mo.addEventListener('click', () => {
    if (!mo.classList.contains('san') || mo.classList.contains('vao')) return;
    mo.classList.add('vao');
    setTimeout(() => {
      mo.remove();
      // cho các thẻ của sảnh trồi lên lại
      const man = document.getElementById('man');
      if (man.className === 'enter') { man.className = ''; void man.offsetWidth; man.className = 'enter'; }
    }, 350);
  });
  mo.focus();
})();
