// Màn quay thẻ của Thiên Cơ: giữ chồng bài giữa để triệu hồi, chọn 6 trong 9 lá, chạm lật từng lá rồi bày cả 6.
// Cả màn nằm trong shadow root nên kiểu chữ, nút ở đây không lẫn với app.
import './bobai-hinh.js';
import { giaSale, giaHtml, dangSale } from './sale.js';
import { vePhuKien, TOC } from './dau/the-ve-phukien.js';
import { canManhBo, QUAY_BO } from './bobai.js';
import { heSo, rungMay } from './caidat.js';
import { still } from './mothu.js';
import { amGacha as am } from './nhacgacha.js';

// màu nền lấy đúng màu mặt sau từng tộc
export const TONG = {
  trung: { ten: 'Trung', edge: '#c0342c', plate: '#5a1418', dark: '#220406', trim: '#ffd978', text: '#fff4c8', xx: ['tunhien', 'lenghi'] },
  anh: { ten: 'Anh', edge: '#2f5fc0', plate: '#14244e', dark: '#060c24', trim: '#e8eefc', text: '#f4f8ff', xx: ['tunhien', 'mehoac'] },
  nhat: { ten: 'Nhật', edge: '#e0709a', plate: '#52203a', dark: '#22081a', trim: '#ffe0ea', text: '#fff4f6', xx: ['tunhien', 'aoanh'] },
  han: { ten: 'Hàn', edge: '#2aa884', plate: '#0f3c34', dark: '#031a16', trim: '#d8fff0', text: '#f0fff8', xx: ['mehoac', 'lenghi'] },
  phap: { ten: 'Pháp', edge: '#8a5cd0', plate: '#2c1a52', dark: '#110828', trim: '#eee0ff', text: '#faf4ff', xx: ['mehoac', 'aoanh'] },
  nghe: { ten: 'Nghề', edge: '#b8902c', plate: '#1c1c22', dark: '#08080c', trim: '#ffe9a8', text: '#fff6d8', xx: ['lenghi', 'aoanh'] },
  viet: { ten: 'Lạc Hồng', edge: '#c8502c', plate: '#5a2010', dark: '#200a04', trim: '#ffe0a0', text: '#fff4d8', xx: ['thoigian', 'dongcam'] },
};
// mục 4-5 sao: tông chính giữ nguyên, thêm các màu đứng cạnh nó trên vòng màu
const PHU = {
  trung: ['#ff7a1a', '#ff2a7a', '#ffd23c'], anh: ['#20c8e8', '#7a50f0', '#40f0b0'], nhat: ['#c060f0', '#ff7a6a', '#ffc0f0'],
  han: ['#30d0e8', '#7ae040', '#e8ff70'], phap: ['#e850c8', '#5070ff', '#ff90e0'], nghe: ['#ff7a20', '#d8e040', '#ffd23c'],
  viet: ['#ff8a20', '#2c9cc0', '#ffd23c'],
};

const CSS_QUAY = `
:host{position:fixed;inset:0;z-index:60;display:block;overflow:hidden;font-family:system-ui,'Segoe UI',sans-serif;touch-action:none;user-select:none;-webkit-user-select:none;-webkit-touch-callout:none}
*{box-sizing:border-box;margin:0;padding:0;-webkit-tap-highlight-color:transparent}
#nen{position:relative;height:100%;overflow:hidden;color:var(--text);background:radial-gradient(circle at 50% 46%,var(--plate) 0,var(--plate) 30%,var(--dark) 100%)}
canvas{image-rendering:pixelated;display:block}
/* tia và lưới thoi như mặt sau lá bài */
#tia,#luoi{position:fixed;inset:-60%;pointer-events:none}
#tia{background:repeating-conic-gradient(from 0deg,color-mix(in srgb,var(--edge) 34%,transparent) 0 5deg,transparent 5deg 18deg);-webkit-mask:radial-gradient(circle,#000 0,transparent 46%);mask:radial-gradient(circle,#000 0,transparent 46%);animation:xoay 60s linear infinite}
#luoi{background:repeating-linear-gradient(45deg,#0004 0 2px,transparent 2px 26px),repeating-linear-gradient(-45deg,#0004 0 2px,transparent 2px 26px)}
.ngoc #tia{background:repeating-conic-gradient(var(--edge) 0 6deg,transparent 6deg 15deg,var(--phu1) 15deg 19deg,transparent 19deg 30deg,var(--edge) 30deg 36deg,transparent 36deg 45deg,var(--phu2) 45deg 49deg,transparent 49deg 60deg);opacity:.5;animation-duration:36s}
.ngoc #mau{position:fixed;inset:0;pointer-events:none;background:radial-gradient(60% 40% at 12% 18%,color-mix(in srgb,var(--phu1) 55%,transparent),transparent),radial-gradient(55% 40% at 90% 78%,color-mix(in srgb,var(--phu2) 55%,transparent),transparent),radial-gradient(40% 30% at 85% 15%,color-mix(in srgb,var(--phu3) 40%,transparent),transparent);animation:tho 4s ease-in-out infinite alternate}
@keyframes xoay{to{transform:rotate(360deg)}}
@keyframes tho{to{opacity:.55;transform:scale(1.12)}}
#app{position:relative;height:100%;display:flex;flex-direction:column;max-width:480px;margin:0 auto;padding:10px}
button{font:inherit;font-weight:800;color:var(--text);background:#0006;border:2px solid var(--edge);border-radius:12px;min-height:40px;padding:4px 10px;cursor:pointer}
button.chon{background:var(--edge);border-color:var(--trim)}
/* hai nút kiểu Bảo Các: Khai Phong đỏ, Khai Ấn xanh, icon riêng của tộc */
#loai{display:flex;gap:10px}
#loai button{flex:1;display:flex;gap:7px;align-items:center;justify-content:center;white-space:nowrap;min-height:52px;border:3px solid #f2cd6e;background:#b8283a;color:#fff3d8;font-size:1.05rem;box-shadow:0 4px 0 #0007;position:relative;overflow:hidden}
#loai button.ngoc-nut{background:#2f5fc4;border-color:#9fdcff}
#loai button:not(.chon){opacity:.5;box-shadow:none}
#loai canvas{width:22px;height:22px}
#loai small{font-size:.9rem;opacity:.9}
#loai small s{opacity:.6}
#loai button{position:relative}
#loai .sale{position:absolute;top:0;right:0;z-index:2;background:#ffd447;color:#7a0c1c;font:800 .6rem/1.4 system-ui,sans-serif;letter-spacing:.06em;border-radius:0 0 0 6px;padding:0 5px}
@media (max-width:440px){#loai button{font-size:.88rem;gap:4px;padding-left:4px;padding-right:4px}#loai canvas{width:18px;height:18px}#loai small{font-size:.8rem}}
#loai .ngoc-nut.chon{animation:kq-loe 2.6s ease-in-out infinite}
#loai .ngoc-nut.chon::after{content:'';position:absolute;top:0;bottom:0;left:-40%;width:28%;background:linear-gradient(90deg,#fff0,#fff8,#fff0);transform:skewX(-20deg);animation:kq-luot 2.6s ease-in-out infinite;pointer-events:none}
@keyframes kq-loe{0%,45%,100%{border-color:#9fdcff;box-shadow:0 4px 0 #0007,0 0 0 0 #63c8ff00}65%{border-color:#fff;box-shadow:0 4px 0 #0007,0 0 6px 3px #9fdcff,0 0 18px 6px #8a5cffaa}}
@keyframes kq-luot{0%,45%{left:-40%}85%,100%{left:130%}}
#ten{text-align:center;margin-top:10px;font-size:1.25rem;font-weight:900;color:var(--trim);text-shadow:0 2px 0 var(--dark);letter-spacing:.04em}
#san{position:relative;flex:1;min-height:0}
#chong,#xx>*,.la,.bui{position:absolute}
#chong{left:50%;top:50%;width:132px;height:198px;margin:-99px 0 0 -66px}
#chong canvas{position:absolute;width:100%;height:100%;border-radius:8px;box-shadow:0 8px 20px #0009}
#xx>*{left:50%;top:50%;width:48px;height:48px;margin:-24px;filter:drop-shadow(0 0 6px var(--trim))}
.la{width:27vmin;max-width:104px;aspect-ratio:2/3;perspective:600px;cursor:pointer;transform:translate(-50%,-50%)}
.la>div{position:relative;width:100%;height:100%;transform-style:preserve-3d;transition:transform .45s cubic-bezier(.3,1.5,.5,1),translate .2s}
.la canvas{position:absolute;width:100%;height:100%;backface-visibility:hidden;border-radius:6px}
.la .truoc{transform:rotateY(180deg)}
/* lá đã chọn: nhấc lên, to hơn, viền trắng - vàng, đánh số; lá chưa chọn tối đi */
.la>div{transition:transform .45s cubic-bezier(.3,1.5,.5,1),translate .2s,scale .2s,filter .25s}
.la.nhac{z-index:2}
.la.nhac>div{translate:0 -12px;scale:1.09}
.la.nhac canvas{box-shadow:0 0 0 3px #fff,0 0 0 7px #ffd23c,0 0 24px 10px #ffd23caa}
.dang-chon .la:not(.nhac):not(.don):not(.mo)>div{filter:brightness(.42) saturate(.6)}
.dang-chon .la:not(.nhac)::before,.dang-chon .la:not(.nhac)::after{display:none}
.la.lat>div{transform:rotateY(180deg)}
.la.mo{opacity:.18;pointer-events:none;transition:opacity .4s}
/* lá còn úp trên bàn: bập bềnh, nghiêng nhẹ, thỉnh thoảng có vệt sáng lướt qua; lệch nhịp nhau */
@media (prefers-reduced-motion:no-preference){
  .la:not(.don):not(.lat):not(.mo){--tre:0s;animation:bap 2.6s var(--tre) ease-in-out infinite}
  .la:not(.don):not(.lat):not(.mo)::after{content:'';position:absolute;inset:0;border-radius:6px;pointer-events:none;background:linear-gradient(115deg,transparent 40%,#ffffff70 50%,transparent 60%) 200% 0/260% 100% no-repeat;animation:vet 3.4s var(--tre) ease-in-out infinite backwards}

  .la.nhac::after{translate:0 -12px;scale:1.09}
  /* lá úp của Khai Ấn: bay bổng và phồng nhẹ, viền nhiều màu chạy quanh, sao chớp tắt trên mặt lá */
  .ngoc .la:not(.don):not(.lat):not(.mo){animation-name:bong;animation-duration:3s}
  .ngoc .la:not(.don):not(.lat):not(.mo)::before{content:'';position:absolute;inset:-4px;z-index:-1;border-radius:10px;background:conic-gradient(from var(--g),#fff3b0,var(--trim),var(--phu1),#ffd75e,var(--phu2),#fff3b0);box-shadow:0 0 16px var(--phu1);animation:quet 2.4s var(--tre) linear infinite}
  .ngoc .la:not(.don):not(.lat):not(.mo)::after{background:radial-gradient(circle at 18% 14%,#fff 0 1.5px,#fff0 5px),radial-gradient(circle at 83% 31%,#fff7c0 0 2px,#fff0 6px),radial-gradient(circle at 27% 73%,#fff 0 1.5px,#fff0 5px),radial-gradient(circle at 74% 88%,#fff7c0 0 2px,#fff0 6px);animation:lap 1.5s var(--tre) ease-in-out infinite}
  .ngoc .la.nhac::before{translate:0 -12px;scale:1.09}
}
@keyframes bap{50%{translate:0 -6px;rotate:1.6deg}}
@keyframes bong{50%{translate:0 -7px;scale:1.045}}
@keyframes lap{0%,100%{opacity:0}50%{opacity:1}}
.la.bo{opacity:0}
.la.don{max-width:none;transition:left .45s cubic-bezier(.3,1.25,.5,1),top .45s cubic-bezier(.3,1.25,.5,1),height .45s ease,rotate .45s ease,opacity .4s}
.la.don canvas{box-shadow:0 6px 14px #000a}
.la.cat small{display:none}
/* chồng bài chờ chạm */
@media (prefers-reduced-motion:no-preference){
  .la.moi>div{animation:nhip 1.3s ease-in-out infinite}
  .la.moi::before{content:'';position:absolute;inset:0;z-index:-1;border-radius:10px;border:3px solid #ffe9a8;box-shadow:0 0 18px 4px #ffd75e99;animation:lan-ra 1.3s ease-out infinite;pointer-events:none}
}
@keyframes nhip{50%{scale:1.045;filter:brightness(1.18) drop-shadow(0 0 16px #ffd75e)}}
@keyframes lan-ra{from{opacity:1;scale:1}to{opacity:0;scale:1.3}}
/* lá 4-5 sao: viền sáng nhẹ, thở chậm, chỉ có trong lượt quay */
.la.quy canvas.truoc{outline:1px solid #ffe9a8;animation:vien 2.2s ease-in-out infinite}
.la.quy5 canvas.truoc{outline-color:#ffd23c}
@keyframes vien{0%,100%{box-shadow:0 0 5px 1px #ffe9a899,0 0 10px 2px var(--trim)}50%{box-shadow:0 0 9px 2px #ffd75e,0 0 18px 4px var(--trim)}}
.la small span{display:block;overflow:hidden;text-overflow:ellipsis}
.la.xep small{left:-9px;right:-9px;top:calc(100% + 3px)}
.la small{position:absolute;left:-12px;right:-12px;top:100%;text-align:center;white-space:nowrap;font-size:.66rem;font-weight:800;text-shadow:0 1px 2px #000;line-height:1.15}
.no{position:absolute;inset:-35%;z-index:-1;pointer-events:none}
.bui{left:50%;top:50%;width:8px;height:8px;pointer-events:none}
#vi{display:flex;gap:18px;justify-content:center;align-items:center;font-weight:800;color:var(--text)}
#vi span{display:flex;gap:6px;align-items:center}
#vi canvas{width:18px;height:18px}
#bao{position:absolute;left:0;right:0;bottom:4%;text-align:center;font-weight:800;text-shadow:0 1px 3px #000;pointer-events:none;z-index:6}
#chong.thieu{filter:grayscale(.8) brightness(.6);cursor:default}
button:focus-visible,#chong:focus-visible,.la:focus-visible{outline:3px solid #fff;outline-offset:3px}
#chong{cursor:pointer;z-index:3}
/* khung ngọc phủ cả sân: khi phóng to thu nhỏ, ngọc vẫn lấy giữa sân làm tâm */
#xx{position:absolute;inset:0;pointer-events:none}
@media (prefers-reduced-motion:no-preference){#chong.san-sang canvas:nth-child(2){animation:moi 1.6s ease-in-out infinite}}
@keyframes moi{50%{scale:1.04;filter:brightness(1.18) drop-shadow(0 0 14px var(--trim))}}
#ve{position:absolute;left:10px;top:50%;translate:0 -50%;min-height:36px;padding:2px 10px}
#dau{position:relative;margin-top:10px}
#bai{position:absolute;right:0;top:50%;translate:0 -50%;min-height:36px;padding:2px 10px;font-size:.85rem}
#dau #ten{margin-top:0;padding:6px 0;font-size:1.05rem}
#chop{position:fixed;inset:0;background:#fff;opacity:0;pointer-events:none}

/* ===== 4-5 sao: Đài Tinh Tú, trời đêm thay cho mặt bàn ===== */
#nen.ngoc{background:linear-gradient(180deg,var(--dark) 0,color-mix(in srgb,var(--plate) 70%,#000) 55%,var(--plate) 100%)}
.ngoc #tia,.ngoc #luoi{display:none}
#troi{position:fixed;inset:0;pointer-events:none;overflow:hidden;display:none}
.ngoc #troi{display:block}
#troi i{position:absolute;border-radius:50%;background:#fff;box-shadow:0 0 6px var(--trim);animation:nhay 2.4s ease-in-out infinite alternate}
@keyframes nhay{from{opacity:.15;scale:.6}to{opacity:1;scale:1.2}}
#troi b{position:absolute;left:-30%;width:160%;height:20%;border-radius:50%;filter:blur(26px);opacity:.5;animation:suong 7s ease-in-out infinite alternate}
#troi b:nth-of-type(1){top:6%;rotate:-18deg;background:linear-gradient(90deg,transparent,var(--phu1),transparent)}
#troi b:nth-of-type(2){top:34%;rotate:14deg;background:linear-gradient(90deg,transparent,var(--phu2),var(--edge),transparent);animation-delay:-3s}
#troi b:nth-of-type(3){top:74%;rotate:-8deg;background:linear-gradient(90deg,transparent,var(--phu3),transparent);animation-delay:-5s;opacity:.3}
@keyframes suong{from{translate:-12% 0}to{translate:12% 6%}}
#noi{position:absolute;left:50%;top:50%;width:300px;height:300px;margin:-150px 0 0 -150px;overflow:visible;pointer-events:none;display:none}
#noi path{fill:none;stroke-width:2;stroke-linejoin:round}
#noi path:first-child{stroke:var(--trim);opacity:.18}
#noi path:last-child{stroke:var(--trim);stroke-dasharray:1;stroke-dashoffset:1;filter:drop-shadow(0 0 6px var(--phu1))}
.ngoc #noi.hien{display:block}
#be{position:absolute;left:50%;top:50%;width:0;height:0;pointer-events:none;display:none}
.ngoc #be.hien{display:block}
#be u{position:absolute;left:-58px;top:-170px;width:116px;height:310px;opacity:.55;background:linear-gradient(0deg,color-mix(in srgb,var(--trim) 65%,transparent),transparent 85%);clip-path:polygon(12% 100%,88% 100%,100% 0,0 0);transform-origin:bottom;animation:cot 1.1s .2s cubic-bezier(.3,.6,.2,1) backwards,sang 4s 1.3s ease-in-out infinite}
@keyframes cot{from{opacity:0;transform:scaleY(0)}}
#be s{animation:moc .8s ease-out backwards}
@keyframes moc{from{opacity:0;translate:0 30px}}
.ngoc #noi.hien{animation:hien 1s .3s ease-out backwards}
@keyframes hien{from{opacity:0}}
.ngoc #troi{animation:hien .9s ease-out}
/* nền Khai Ấn: sao băng, đốm sáng bay lên, vòng phép xoay sau lá */
#troi u,#troi s{position:absolute;text-decoration:none}
#troi u{width:120px;height:2px;border-radius:2px;background:linear-gradient(90deg,transparent,var(--trim),#fff);rotate:35deg;opacity:0;animation:bang 6s linear infinite}
#troi s{bottom:-12px;border-radius:2px;background:var(--trim);box-shadow:0 0 8px 2px var(--phu1);rotate:45deg;animation:len 8s linear infinite}
@keyframes bang{0%{translate:0 0;opacity:0}3%{opacity:1}16%{translate:290px 203px;opacity:0}100%{translate:290px 203px;opacity:0}}
@keyframes len{0%{translate:0 0;opacity:0}15%{opacity:.9}100%{translate:30px -78vh;opacity:0}}
#be em{position:absolute;border-radius:50%;pointer-events:none}
#be em:nth-of-type(1){left:-172px;top:-178px;width:344px;height:344px;background:repeating-conic-gradient(var(--trim) 0 2deg,transparent 2deg 15deg);-webkit-mask:radial-gradient(closest-side,transparent 88%,#000 89% 97%,transparent 98%);mask:radial-gradient(closest-side,transparent 88%,#000 89% 97%,transparent 98%);opacity:.75;animation:hien 1s ease-out,xoay 26s linear infinite}
#be em:nth-of-type(2){left:-146px;top:-152px;width:292px;height:292px;border:2px dashed var(--trim);opacity:.5;animation:hien 1s ease-out,xoay 18s linear infinite reverse}
#be em:nth-of-type(3){left:-150px;top:-156px;width:300px;height:300px;background:radial-gradient(closest-side,color-mix(in srgb,var(--trim) 45%,transparent),color-mix(in srgb,var(--phu1) 30%,transparent) 55%,transparent);animation:tho 2.6s ease-in-out infinite alternate}
@media (prefers-reduced-motion:reduce){#troi u,#troi s,#be em{animation:none}}
#be s{position:absolute;left:-100px;width:200px;border-radius:50%;text-decoration:none;border:3px solid var(--trim);background:linear-gradient(var(--edge),var(--plate))}
#be s:nth-of-type(1){top:142px;height:34px;box-shadow:0 10px 0 var(--dark),0 0 26px var(--phu1)}
#be s:nth-of-type(2){top:134px;left:-72px;width:144px;height:24px}
@keyframes sang{50%{opacity:.85}}
.ngoc #chong{width:150px;height:225px;margin:-118px 0 0 -75px}
.ngoc #chong.san-sang{animation:lo 5s ease-in-out infinite}
.ngoc #chong.san-sang canvas{animation:none}
.ngoc #chong.san-sang::before{content:'';position:absolute;inset:-6px;border-radius:14px;background:conic-gradient(from var(--g),#fff3b0,var(--trim),var(--phu1),#ffd75e,var(--phu2),#fff3b0);animation:quet 3s linear infinite,hien .9s ease-out backwards;box-shadow:0 0 28px var(--phu1)}
.ngoc #chong.san-sang::after{content:'';position:absolute;inset:0;border-radius:8px;background:linear-gradient(115deg,transparent 40%,#ffffffb0 50%,transparent 60%) 200% 0/260% 100% no-repeat;animation:vet 2.8s .9s ease-in-out infinite backwards;pointer-events:none}
@keyframes quet{to{--g:360deg}}
/* không lặp ảnh, nên đầu và cuối vòng vệt sáng đều nằm ngoài lá: không khựng giữa chừng */
@keyframes vet{0%{background-position:200% 0}70%,100%{background-position:-100% 0}}
@keyframes lo{50%{translate:0 -12px}} /* bắt đầu và kết thúc tại chỗ nên không giật */
`;

const HTML_QUAY = `<div id="nen"><div id="tia"></div><div id="luoi"></div><div id="mau"></div><div id="troi"><b></b><b></b><b></b></div>
<div id="app">
  <div class="hang" id="loai"></div>
  <div id="dau"><button type="button" id="ve" aria-label="Quay lại">◂</button><div id="ten"></div><button type="button" id="bai">Bộ bài</button></div>
  <div id="vi"></div>
  <div id="san"><div id="be"><em></em><em></em><em></em><u></u><s></s><s></s></div><svg id="noi" viewBox="-150 -150 300 300"><path/><path pathLength="1"/></svg><div id="chong" tabindex="0" role="button" aria-label="Giữ để triệu hồi"></div><div id="xx"></div><p id="bao" aria-live="polite"></p></div>
</div>
<div id="chop"></div>
</div>`;

// góc xoay của vệt sáng viền lá: khai báo bằng mã vì @property không chạy trong shadow root
try { CSS.registerProperty({ name: '--g', syntax: '<angle>', inherits: false, initialValue: '0deg' }); } catch { /* đã khai báo */ }

export const chuThich = (m, can) => (m.moi ? 'Lá mới!' : m.ban ? `Đủ bản thứ ${m.ban}!` : `${((m.co - 1) % can) + 1}/${can} mảnh`);

let R; // shadow root của màn đang mở
let C; // { quay(loai), vi(), ve(la) } do nơi gọi đưa vào
let KQ = []; // 6 mảnh của lượt đang mở
let DU = { xu: false, ngoc: false };
let cham = false; // người dùng tắt hiệu ứng
let vuot = false;
const $ = (id) => R.getElementById(id);
const doi = (ms) => new Promise((r) => setTimeout(r, cham ? 0 : ms));
const hinh = (ma) => vePhuKien(ma);

// số xu, ngọc đang có; không đủ thì chồng bài xám đi, không giữ được
async function veVi() {
  const vi = await C.vi();
  if (!R) return;
  DU = { xu: vi.xu >= giaSale(QUAY_BO.xu.gia), ngoc: vi.ngoc >= giaSale(QUAY_BO.ngoc.gia) };
  $('vi').replaceChildren(...['xu', 'ngoc'].map((l) => {
    const n = document.createElement('span'), so = document.createElement('b');
    const anh = hinh(`${l}-${bo}`); anh.setAttribute('aria-label', l === 'xu' ? 'Xu bộ' : 'Ngọc bộ');
    so.textContent = vi[l]; n.append(anh, so); return n;
  }));
  const cho = pha === 'vao' || pha === 'cho';
  $('chong').classList.toggle('thieu', cho && !DU[loai]);
  $('bao').textContent = cho && !DU[loai] ? (loai === 'xu' ? 'Chưa đủ xu, học thêm nhé.' : 'Chưa đủ ngọc, học thêm nhé.') : '';
}

let bo = 'nhat', loai = 'xu', pha = 'cho', nap = 0, giu = false, goc = 0, lan = 0;

// ===== tiếng động, tạo bằng máy, theo nút Âm thanh trong Cài đặt =====
let may, on0;
const mo = () => {
  const he = heSo('tothe'); if (!he) return null;
  try {
    may ||= new AudioContext(); may.resume();
    if (!may.loa) { may.loa = may.createGain(); may.loa.connect(may.destination); }
    may.loa.gain.value = he;
    return may;
  } catch { return null; }
};
// một nốt: f -> f2 trong dai giây, bắt đầu sau tre giây
function ton(f, { tre = 0, dai = 0.18, kieu = 'sine', to = 0.05, f2 = f } = {}) {
  const c = mo(); if (!c) return;
  const t = c.currentTime + 0.01 + tre, o = c.createOscillator(), g = c.createGain();
  o.type = kieu; o.frequency.setValueAtTime(f, t); o.frequency.exponentialRampToValueAtTime(Math.max(20, f2), t + dai);
  g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(to, t + 0.012); g.gain.exponentialRampToValueAtTime(0.0008, t + dai);
  o.connect(g).connect(c.loa); o.start(t); o.stop(t + dai + 0.03);
}
// tiếng gió/giấy: nhiễu lọc quét từ f sang f2
function gio(f, f2, { tre = 0, dai = 0.18, to = 0.09 } = {}) {
  const c = mo(); if (!c) return;
  if (!on0) { on0 = c.createBuffer(1, c.sampleRate, c.sampleRate); const d = on0.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; }
  const t = c.currentTime + 0.01 + tre, n = c.createBufferSource(), l = c.createBiquadFilter(), g = c.createGain();
  n.buffer = on0; l.type = 'bandpass'; l.Q.value = 1.2; l.frequency.setValueAtTime(f, t); l.frequency.exponentialRampToValueAtTime(f2, t + dai);
  g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(to, t + dai * 0.3); g.gain.exponentialRampToValueAtTime(0.0008, t + dai);
  n.connect(l).connect(g).connect(c.loa); n.start(t, Math.random() * 0.5); n.stop(t + dai + 0.03);
}
const chuoi = (ds, buoc, kieu = 'triangle', to = 0.05, dai = 0.3) => ds.forEach((f, i) => ton(f, { tre: i * buoc, kieu, to, dai }));
// tiếng rền lên dần khi giữ
let ren = null;
function renLen(muc) {
  const c = mo(); if (!c) return;
  if (!ren) { const o = c.createOscillator(), o2 = c.createOscillator(), g = c.createGain(); o.type = 'sawtooth'; o2.type = 'sine'; g.gain.value = 0.0001; const l = c.createBiquadFilter(); l.type = 'lowpass'; l.frequency.value = 900; o.connect(l).connect(g); o2.connect(g); g.connect(c.loa); o.start(); o2.start(); ren = { o, o2, g }; }
  const t = c.currentTime;
  ren.o.frequency.setTargetAtTime(70 + muc * 260, t, 0.04); ren.o2.frequency.setTargetAtTime((140 + muc * 700) * (loai === 'ngoc' ? 2 : 1), t, 0.04); ren.g.gain.setTargetAtTime(0.008 + muc * 0.035, t, 0.04);
}
function renTat() { if (!ren) return; const { o, o2, g } = ren, t = may.currentTime; ren = null; g.gain.setTargetAtTime(0.0001, t, 0.05); o.stop(t + 0.3); o2.stop(t + 0.3); }
const TIENG = {
  bayVao: (i) => { gio(500, 2600, { tre: i * 0.085, dai: 0.22 }); ton(220 + i * 40, { tre: i * 0.085 + 0.5, dai: 0.07, kieu: 'triangle', to: 0.06, f2: 120 }); },
  moDai: () => chuoi([523, 659, 784, 1047, 1319], 0.09, 'sine', 0.05, 0.9),
  xong: () => chuoi([392, 523, 784], 0.07),
  bung: () => { ton(160, { dai: 0.55, to: 0.18, f2: 35 }); gio(3000, 300, { dai: 0.6, to: 0.16 }); chuoi([523, 784, 1047, 1568], 0.06, 'square', 0.025, 0.35); },
  chia: (i) => gio(1800, 700, { tre: i * 0.07, dai: 0.12, to: 0.07 }),
  chon: (n) => { ton(440 + n * 110, { kieu: 'triangle', to: 0.08, dai: 0.14 }); ton(880 + n * 220, { tre: 0.03, to: 0.03 }); },
  boChon: () => ton(300, { kieu: 'triangle', to: 0.06, dai: 0.12, f2: 180 }),
  gom: () => { for (let i = 0; i < 6; i++) gio(900, 2200, { tre: i * 0.06, dai: 0.09, to: 0.08 }); },
  rut: () => gio(700, 3200, { dai: 0.24, to: 0.1 }),
  xuong: () => { gio(2000, 500, { dai: 0.2, to: 0.06 }); ton(180, { tre: 0.2, dai: 0.08, kieu: 'triangle', to: 0.05, f2: 90 }); },
  hoi: () => { for (let i = 0; i < 9; i++) ton(300 + i * 55, { tre: i * 0.075, dai: 0.09, kieu: 'square', to: 0.022 }); gio(300, 3500, { dai: 0.7, to: 0.07 }); },
  lat: (sao) => {
    gio(2500, 900, { dai: 0.07, to: 0.12 });
    if (sao < 4) chuoi([[660, 880], [660, 880, 1109], [660, 880, 1109, 1319]][sao - 1], 0.07);
    else { ton(98, { dai: 0.7, to: 0.16, f2: 55 }); chuoi([523, 659, 784, 1047, 784, 1047, 1319], 0.085, 'square', 0.03, 0.4); chuoi([1047, 1319, 1568, 2093], 0.085, 'sine', 0.045, 1); if (sao === 5) chuoi([2093, 2637, 3136, 2637, 3136], 0.07, 'sine', 0.025, 0.5); }
  },
  bayLa: () => { for (let i = 0; i < 6; i++) { gio(1500, 3000, { tre: i * 0.07, dai: 0.1, to: 0.06 }); ton([523, 587, 659, 784, 880, 1047][i], { tre: i * 0.07 + 0.3, kieu: 'triangle', to: 0.05, dai: 0.3 }); } },
  chonBo: () => chuoi([392, 587, 784], 0.05),
};

// mặt lật ra chỉ có mảnh vừa được, nằm đúng chỗ trong khung tối; đủ mảnh thì hiện cả lá
const LUOI = { 4: [2, 2], 6: [2, 3], 8: [2, 4], 10: [2, 5], 12: [3, 4] };
function manh(tranh, can, thu) {
  // vẽ to gấp 4 để đường chia mảnh thật mảnh
  const cv = document.createElement('canvas'); cv.width = 256; cv.height = 384;
  const g = cv.getContext('2d');
  g.imageSmoothingEnabled = false;
  if (thu >= can) { g.drawImage(tranh, 0, 0, 256, 384); return cv; }
  const [cot, hang] = LUOI[can], w = 64 / cot, h = 96 / hang, k = thu - 1;
  g.fillStyle = TONG[bo].dark; g.fillRect(0, 0, 256, 384);
  // cả lá hiện mờ, không màu, để biết mảnh này của lá nào
  g.drawImage(tranh, 0, 0, 256, 384);
  const anh = g.getImageData(0, 0, 256, 384), d = anh.data;
  for (let i = 0; i < d.length; i += 4) { const s = d[i] * 0.3 + d[i + 1] * 0.59 + d[i + 2] * 0.11; d[i] = d[i + 1] = d[i + 2] = s; }
  g.putImageData(anh, 0, 0);
  g.globalAlpha = 0.45; g.fillStyle = TONG[bo].dark; g.fillRect(0, 0, 256, 384); g.globalAlpha = 1;
  g.strokeStyle = `${TONG[bo].trim}66`; g.lineWidth = 1.5;
  for (let i = 0; i < can; i++) g.strokeRect((i % cot) * w * 4, (i / cot | 0) * h * 4, w * 4, h * 4);
  const x = (k % cot) * w, y = (k / cot | 0) * h;
  g.drawImage(tranh, x, y, w, h, x * 4, y * 4, w * 4, h * 4);
  g.strokeStyle = TONG[bo].trim; g.lineWidth = 3; g.strokeRect(x * 4 + 1.5, y * 4 + 1.5, w * 4 - 3, h * 4 - 3);
  return cv;
}
// mỗi tộc một dáng ngọc, toạ độ trên ô 24x24
const DANG = {
  trung: [[8, 2], [16, 2], [22, 8], [22, 16], [16, 22], [8, 22], [2, 16], [2, 8]], // bát giác
  anh: [[3, 3], [21, 3], [21, 12], [17, 18], [12, 22], [7, 18], [3, 12]], // khiên
  nhat: [[12, 1], [16, 7], [19.5, 12], [20, 16], [17, 20.5], [12, 22.5], [7, 20.5], [4, 16], [4.5, 12], [8, 7]], // giọt sương
  han: [[12, 0.5], [17, 6], [19, 12], [17, 18], [12, 23.5], [7, 18], [5, 12], [7, 6]], // hạt lá
  phap: [[12, 7], [15, 3], [19, 3], [22.5, 7], [22, 12], [12, 22.5], [2, 12], [1.5, 7], [5, 3], [9, 3]], // trái tim
  nghe: [[12, 1], [22, 7], [22, 17], [12, 23], [2, 17], [2, 7]], // lục giác
  viet: [[12, 0.5], [15.5, 4], [20, 4], [20, 8.5], [23.5, 12], [20, 15.5], [20, 20], [15.5, 20], [12, 23.5], [8.5, 20], [4, 20], [4, 15.5], [0.5, 12], [4, 8.5], [4, 4], [8.5, 4]], // mặt trống tám tia
};
const trongHinh = (ds, x, y) => ds.reduce((vao, [ax, ay], i) => { const [bx, by] = ds[(i + 1) % ds.length]; return (ay > y) !== (by > y) && x < ax + (bx - ax) * (y - ay) / (by - ay) ? !vao : vao; }, false);
// t < 0 pha màu tộc với đen (đậm), t > 0 pha với trắng (nhạt)
function ngocSac(t) {
  const cv = document.createElement('canvas'); cv.width = cv.height = 24;
  const g = cv.getContext('2d'), ds = DANG[bo], dich = t < 0 ? 0 : 255;
  const goc = [1, 3, 5].map((n) => parseInt(TONG[bo].edge.slice(n, n + 2), 16)).map((c) => c + (dich - c) * Math.abs(t));
  const mau = (k) => `rgb(${goc.map((c) => Math.round(k < 0 ? c * (1 + k) : c + (255 - c) * k))})`;
  const ben = ds.map(([x, y]) => [12 + (x - 12) * 0.52, 11.5 + (y - 11.5) * 0.52]); // mặt bàn ở giữa
  const trong = (x, y) => x >= 0 && y >= 0 && x < 24 && y < 24 && trongHinh(ds, x + 0.5, y + 0.5);
  for (let y = 0; y < 24; y++) for (let x = 0; x < 24; x++) {
    if (!trong(x, y)) continue;
    let k;
    if (![[1, 0], [-1, 0], [0, 1], [0, -1]].every(([a, b]) => trong(x + a, y + b))) k = -0.72; // viền liền
    else if (trongHinh(ben, x + 0.5, y + 0.5)) k = x + y < 22 ? 0.34 : 0.14;
    else { // các mặt vát: sáng từ góc trên trái
      const a = Math.floor((Math.atan2(y - 11.5, x - 11.5) + Math.PI) / (Math.PI / 4));
      k = [0.22, 0.55, 0.38, 0.05, -0.2, -0.42, -0.3, -0.05][a % 8];
    }
    g.fillStyle = mau(k); g.fillRect(x, y, 1, 1);
  }
  g.fillStyle = '#fff'; for (const [x, y] of [[8, 8], [9, 8], [8, 9]]) g.fillRect(x, y, 1, 1);
  return cv;
}
function dung() {
  lan++; pha = 'cho'; nap = 0; giu = false;
  const m = TONG[bo], s = $('nen').style;
  for (const k of ['edge', 'plate', 'dark', 'trim', 'text']) s.setProperty(`--${k}`, m[k]);
  PHU[bo].forEach((c, i) => s.setProperty(`--phu${i + 1}`, c));
  $('nen').className = loai === 'ngoc' ? 'ngoc' : '';
  $('bao').textContent = '';
  $('loai').replaceChildren(...['xu', 'ngoc'].map((l) => {
    const n = document.createElement('button'); n.type = 'button'; n.className = `${l}-nut${l === loai ? ' chon' : ''}`; n.setAttribute('aria-pressed', l === loai);
    const ten = document.createElement('b'), gia = document.createElement('small'); ten.textContent = l === 'xu' ? 'Khai Phong' : 'Khai Ấn'; gia.innerHTML = giaHtml(QUAY_BO[l].gia) + (dangSale() ? ' <span class="sale">SALE</span>' : '');
    n.append(ten, hinh(`${l}-${bo}`), gia);
    // đang chia, chọn, lật thì không đổi mục kẻo mất đoạn xem
    n.onclick = () => { if (l === loai || ['chia', 'chon', 'lat', 'mo'].includes(pha)) return; loai = l; am.dong(); am.mo(l === 'ngoc'); dung(); };
    return n;
  }));
  $('ten').textContent = TOC[bo].toUpperCase();
  $('san').querySelectorAll('.la,.bui').forEach((n) => n.remove());
  $('san').classList.remove('dang-chon');
  $('chong').hidden = false;
  $('chong').style.transform = '';
  // 5 viên ngọc cùng tông của tộc; màu chuyển dần đậm - nhạt, vẽ sẵn các nấc rồi thay lần lượt
  nac = Array.from({ length: 33 }, (_, i) => ngocSac(-0.55 + 1.25 * i / 32));
  $('xx').replaceChildren(...[0, 1, 2, 3, 4].map(() => { const c = document.createElement('canvas'); c.width = c.height = 24; return c; }));
  doiMau(performance.now());
  veVi();
  vaoMan(lan);
}

// mở đầu: các lá bay vào xếp thành chồng rồi 5 biểu tượng hiện ra
async function vaoMan(luot) {
  pha = 'vao';
  
  $('chong').classList.remove('san-sang');
  $('noi').classList.remove('hien'); $('be').classList.remove('hien');
  hienTu = Infinity;
  for (const n of $('xx').children) n.style.opacity = 0;
  const goc = [-16, 14, -11, 12, -7, 6, -9, 8, 0];
  $('chong').replaceChildren(...goc.map((g, i) => {
    const c = hinh(`up-${bo}`); c.style.rotate = `${g}deg`;
    // xuất phát ngoài màn và còn ẩn trong lúc chờ tới lượt, để không lá nào đứng kẹt ở góc
    const a = i * 2.4, xa = Math.hypot(innerWidth, innerHeight) * 0.75;
    if (!cham) c.animate([{ opacity: 0, translate: `${Math.cos(a) * xa}px ${Math.sin(a) * xa}px`, rotate: `${g + (i % 2 ? 540 : -540)}deg`, scale: '.6' }, { opacity: 1, offset: 0.3 }, { opacity: 1, translate: '0 0', rotate: `${g}deg`, scale: '1' }],
      { duration: 620, delay: i * 85, fill: 'backwards', easing: 'cubic-bezier(.2,.9,.3,1.12)' });
    if (luot === lan) TIENG.bayVao(i);
    return c;
  }));
  await doi(1450);
  if (luot !== lan) return;
  // gom lại còn 3 lá xoè nhẹ
  const ngoc = loai === 'ngoc';
  if (ngoc) {
    // cả chồng xoay thẳng từ từ, khép lại thành một lá rồi mới bỏ các lá nằm dưới
    for (const n of $('chong').children) {
      if (!cham) n.animate([{ rotate: n.style.rotate }, { rotate: '0deg' }], { duration: 650, easing: 'cubic-bezier(.4,0,.2,1)' });
      n.style.rotate = '0deg';
    }
    await doi(650);
    if (luot !== lan) return;
  }
  [...$('chong').children].slice(0, ngoc ? 8 : 6).forEach((n) => n.remove());
  if (ngoc) { $('noi').classList.add('hien'); $('be').classList.add('hien'); TIENG.moDai(); }
  else [...$('chong').children].forEach((n, i) => { n.style.rotate = `${[-9, 8, 0][i]}deg`; });
  if (!ngoc) { TIENG.xong(); bui('50%', '50%', mauBui(), 22, 130); }
  hienTu = performance.now();
  pha = 'cho';
  $('chong').classList.add('san-sang');
  
}

// vòng xúc xắc: giữ càng lâu quay càng nhanh và co lại
let truoc = performance.now(), tieng = 0;
let nac = [];
// ngọc hiện dần từng viên một chỗ. Không làm mờ cả khung #xx: khung mờ thì mọi viên bị ép xuống dưới lá rồi bật lên trên
let hienTu = Infinity;
const raMat = () => { const v = Math.max(0, Math.min(1, (performance.now() - hienTu) / (loai === 'ngoc' ? 1100 : 380))); return 1 - (1 - v) ** 2; };
// mỗi viên lệch nhau 1/5 vòng, một vòng đậm - nhạt - đậm mất 4 giây
function doiMau(t) {
  [...$('xx').children].forEach((n, i) => {
    const k = Math.round((1 - Math.cos((t / 4000 + i / 5) * Math.PI * 2)) / 2 * (nac.length - 1));
    if (n.nac === k && n.bo === bo) return;
    n.nac = k; n.bo = bo;
    const g = n.getContext('2d'); g.clearRect(0, 0, 24, 24); g.drawImage(nac[k], 0, 0);
  });
}
// ngọc bay theo quỹ đạo nghiêng: ra trước thì to và đè lên lá, ra sau thì nhỏ và khuất; các viên nối thành sao 5 cánh
function quyDao() {
  // lúc giữ chỉ co tới mức hai đầu vòng vẫn nằm ngoài mép lá, để đổi lớp trước - sau không bị bật
  const ra = raMat(), ngang = (160 - nap * 30) * (0.7 + 0.3 * ra), doc = (62 + nap * 18) * (0.7 + 0.3 * ra), nghieng = -0.32;
  const cho = [...$('xx').children].map((n, i) => {
    const a = goc * 0.8 + i * Math.PI * 0.4, x = Math.cos(a) * ngang, y = Math.sin(a) * doc, sau = Math.sin(a);
    const X = x * Math.cos(nghieng) - y * Math.sin(nghieng), Y = x * Math.sin(nghieng) + y * Math.cos(nghieng);
    n.style.zIndex = sau > 0 ? 4 : 1;
    n.style.opacity = ra;
    n.style.transform = `translate(${X}px,${Y}px) scale(${0.95 + sau * 0.35 + nap * 0.25})`;
    return `${X.toFixed(1)} ${Y.toFixed(1)}`;
  });
  const d = `M${[0, 2, 4, 1, 3].map((i) => cho[i]).join('L')}Z`;
  const [mo, ve] = $('noi').children;
  mo.setAttribute('d', d); ve.setAttribute('d', d); ve.style.strokeDashoffset = 1 - nap;
}
function khung(t) {
  doiMau(t);
  const dt = Math.min(50, t - truoc) / 1000; truoc = t;
  if (pha === 'cho') {
    nap = Math.max(0, Math.min(1, nap + (giu ? dt / 2.2 : -dt * 2)));
    goc += dt * (0.5 + nap * 9);
    const r = 130 - nap * 62;
    if (loai === 'ngoc') quyDao();
    else [...$('xx').children].forEach((n, i) => { const a = goc + i * Math.PI * 0.4, ra = raMat(), rr = r * (0.3 + 0.7 * ra); n.style.zIndex = ''; n.style.opacity = ra; n.style.transform = `translate(${Math.cos(a) * rr}px,${Math.sin(a) * rr}px) scale(${1 + nap * 0.3})`; });
    $('chong').style.transform = `translate(${(Math.random() - 0.5) * nap * 9}px,${(Math.random() - 0.5) * nap * 9}px) scale(${1 + nap * 0.08})`;
    if (giu) renLen(nap); else renTat();
    if (giu && (tieng -= dt) < 0) { ton((300 + nap * 900) * (loai === 'ngoc' ? 2 : 1), { dai: 0.08, to: 0.03 }); tieng = 0.22 - nap * 0.15; }
    if (nap >= 1) bung();
  }
}

function bui(x, y, mau, n, xa = 160) {
  for (let i = 0; i < n; i++) {
    const e = document.createElement('i'); e.className = 'bui'; e.style.background = mau[i % mau.length]; e.style.left = x; e.style.top = y; e.style.zIndex = 5;
    $('san').append(e);
    const a = Math.random() * 6.28, d = 40 + Math.random() * xa;
    e.animate([{ transform: 'rotate(0)', opacity: 1 }, { transform: `translate(${Math.cos(a) * d}px,${Math.sin(a) * d + 50}px) rotate(400deg)`, opacity: 0 }], { duration: 700 + Math.random() * 500, easing: 'cubic-bezier(.1,.7,.3,1)', fill: 'forwards' }).onfinish = () => e.remove();
  }
}
const mauBui = () => (loai === 'ngoc' ? [TONG[bo].trim, TONG[bo].edge, ...PHU[bo]] : [TONG[bo].trim, TONG[bo].edge, '#fff']);
const chop = (manh) => $('chop').animate([{ opacity: manh }, { opacity: 0 }], { duration: 350 });

async function bung() {
  pha = 'chia'; giu = false;
  const luot = lan;
  renTat();
  const kq = await C.quay(loai);
  if (luot !== lan) return;
  if (!kq) { nap = 0; pha = 'cho'; await veVi(); return; }
  KQ = kq;
  veVi();
  TIENG.bung(); chop(0.7); bui('50%', '50%', mauBui(), 50, 220);
  rungMay(60);
  [...$('xx').children].forEach((n, i) => { const a = i * Math.PI * 0.4 - 1.57; n.animate([{ transform: n.style.transform, opacity: 1 }, { transform: `translate(${Math.cos(a) * 320}px,${Math.sin(a) * 420}px)`, opacity: 0 }], { duration: 600, fill: 'forwards' }); });
  $('chong').hidden = true; $('noi').classList.remove('hien'); $('be').classList.remove('hien'); 
  const san = $('san'), rong = Math.min(san.clientWidth / 3, 130), cao = san.clientHeight / 3;
  const la = [];
  for (let i = 0; i < 9; i++) {
    const n = document.createElement('div'); n.className = 'la';
    const trong = document.createElement('div'); trong.append(hinh(`up-${bo}`)); n.append(trong);
    const x = san.clientWidth / 2 + (i % 3 - 1) * rong, y = cao * (Math.floor(i / 3) + 0.5) + 10;
    n.style.left = `${x}px`; n.style.top = `${y}px`; n.style.height = `${Math.min(cao - 36, 150)}px`; n.style.width = 'auto';
    // lệch nhịp đặt cứng cho từng lá: nếu tính theo thứ tự trong bàn thì hạt bụi bay đi làm nhịp đổi, lá giật
    n.style.setProperty('--tre', `${(i % 3) * 0.45}s`);
    san.append(n); la.push(n);
    n.tabIndex = 0; n.setAttribute('role', 'button'); n.setAttribute('aria-label', `Lá úp ${i + 1}`);
    if (!cham) n.animate([{ left: `${san.clientWidth / 2}px`, top: `${san.clientHeight / 2}px`, rotate: '-200deg', scale: '.4' }, {}], { duration: 420, delay: i * 70, fill: 'backwards', easing: 'cubic-bezier(.2,1.3,.4,1)' });
    TIENG.chia(i);
  }
  await doi(1100);
  if (luot !== lan) return;
  pha = 'chon';
  const chon = new Set();
 
  const nhat = (n) => {
    if (pha !== 'chon' || chon.has(n)) return;
    chon.add(n); n.classList.add('nhac'); $('san').classList.add('dang-chon'); TIENG.chon(chon.size); rungMay(15);
    if (chon.size === 6) lat([...chon], la, luot);
  };
  const boChon = (n) => {
    if (pha !== 'chon' || !chon.delete(n)) return;
    n.classList.remove('nhac'); if (!chon.size) $('san').classList.remove('dang-chon'); TIENG.boChon();
  };
  la.forEach((n) => { n.onkeydown = (e) => { if ((e.key === 'Enter' || e.key === ' ') && !e.repeat) { e.preventDefault(); if (chon.has(n)) boChon(n); else nhat(n); } }; });
  // chạm: chọn hoặc bỏ chọn. Vuốt qua (đã ấn xuống rồi kéo sang lá khác): chỉ chọn thêm.
  // Màn cảm ứng báo "lá vào" trước khi báo "ấn xuống", nên phải chờ ấn xuống mới tính là đang vuốt.
  vuot = false;
  la.forEach((n) => {
    n.onpointerdown = (e) => { if (n.hasPointerCapture?.(e.pointerId)) n.releasePointerCapture(e.pointerId); vuot = true; if (chon.has(n)) boChon(n); else nhat(n); };
    n.onpointerenter = (e) => { if (vuot && e.buttons) nhat(n); };
  });
}

// 6 lá đã chọn gom thành chồng chéo; mỗi lần chạm, một lá rút ra lật lên, lá trước đó chui xuống đáy chồng, vẫn ngửa.
// Lật đủ 6 thì bày cả 6 ra một lượt.
let moTiep = null;
function dat(n, x, y, cao, goc, z) { n.style.left = `${x}px`; n.style.top = `${y}px`; n.style.height = `${cao}px`; n.style.rotate = `${goc}deg`; n.style.zIndex = z; }

async function lat(ds, tat, luot) {
  pha = 'lat'; moTiep = null;
  await doi(450);
  if (luot !== lan) return;
  tat.filter((n) => !ds.includes(n)).forEach((n) => { n.classList.add('mo', 'bo'); });
  $('san').classList.remove('dang-chon');
  
  const san = $('san'), W = san.clientWidth, H = san.clientHeight;
  const cao = Math.min(H * 0.56, 300), rong = cao * 2 / 3;
  const lech = [-9, 7, -4, 10, -7, 2];
  ds.forEach((n, i) => {
    n.classList.remove('nhac'); n.classList.add('don');
    // chồng nằm giữa bàn: các lá lệch đều về hai phía của tâm
    dat(n, W / 2 + (5 - i) * 7 - 17, H / 2 - (5 - i) * 6 + 15, cao, lech[i], 10 + (5 - i));
  });
  TIENG.gom();
  await doi(650);
  if (luot !== lan) return;

  // lật lá ít sao trước, giữ lá quý đến cuối
  const kq = [...KQ].sort((a, b) => a.la.sao - b.la.sao);
  let i = 0, dang = null, ban = false;
  // lá đã xem chui xuống đáy chồng, xoè chéo sang hai bên cho lộ mặt ngửa
  const cat = async (n, thu) => {
    n.classList.add('cat'); n.querySelector('.no')?.remove();
    const ben = thu % 2 ? 1 : -1;
    TIENG.xuong();
    dat(n, W / 2 + ben * rong * 0.85, H / 2, cao, ben * 14, 60); // rút sang bên rồi mới luồn xuống
    await doi(240);
    if (luot !== lan) return;
    dat(n, W / 2 + ben * (26 + thu * 7), H / 2 + 12 + thu * 5, cao, ben * (13 + thu * 2), 8 - thu);
  };
  const bay = () => {
    TIENG.bayLa();
    const c = Math.min(H / 2 - 62, (W / 3 - 14) * 1.5);
    ds.forEach((n, k) => {
      n.classList.remove('cat'); n.classList.add('xep'); n.querySelector('.no')?.remove();
      dat(n, W / 2 + (k % 3 - 1) * (W / 3), H * (k < 3 ? 0.25 : 0.73) - 16, c, 0, 5);
    });
  };
  moTiep = async () => {
    if (ban || luot !== lan) return;
    ban = true;
    ds[0].classList.remove('moi');
    if (i === 6) {
      moTiep = null;
      bay();
      await doi(600);
      if (luot !== lan) return;
      pha = 'xong';
      
      return;
    }
    if (dang) await cat(dang, i - 1);
    if (luot !== lan) return;
    const n = ds[i], m = kq[i], c = m.la, quy = c.sao >= 4;
    dang = n;
    // rút lá trên cùng ra, hơi chéo và nhô lên
    dat(n, W / 2, H / 2 - 10, cao * 1.12, i % 2 ? 6 : -6, 60);
    TIENG.rut();
    await doi(260);
    if (quy) { n.animate([{ translate: '0' }, { translate: '-7px 0' }, { translate: '7px 0' }, { translate: '-5px 0' }, { translate: '0' }], { duration: 420, iterations: 2 }); TIENG.hoi(); await doi(700); }
    if (luot !== lan) return;
    const can = canManhBo(c);
    const truoc = manh(C.ve(c), can, ((m.co - 1) % can) + 1); truoc.className = 'truoc';
    n.firstChild.append(truoc); n.classList.add('lat');
    if (quy) n.classList.add('quy', `quy${c.sao}`);
    const no = hinh(`mo-${c.sao}`); no.className = 'no';
    Object.assign(no.style, { width: '170%', height: '170%', mixBlendMode: 'screen', webkitMaskImage: 'radial-gradient(closest-side,#000 40%,transparent)', maskImage: 'radial-gradient(closest-side,#000 40%,transparent)' });
    n.prepend(no);
    // loé lên rồi tắt hẳn, không để sót nét mờ hay hình sao phía sau lá
    no.animate([{ transform: 'scale(.3)', opacity: 0 }, { transform: 'scale(1.2)', opacity: 1, offset: 0.35 }, { transform: 'scale(1)', opacity: 0 }], { duration: 900, fill: 'forwards' }).onfinish = () => no.remove();
    const chu = document.createElement('small'); chu.append(...['★'.repeat(c.sao), c.ten, chuThich(m, can)].map((t) => { const d = document.createElement('span'); d.textContent = t; return d; })); n.append(chu);
    bui(n.style.left, n.style.top, mauBui(), quy ? 46 : 8 + c.sao * 4, quy ? 240 : 130);
    TIENG.lat(c.sao);
    if (quy) { chop(c.sao === 5 ? 0.85 : 0.4); rungMay([40, 40, 120]); $('app').animate([{ translate: '0' }, { translate: '-9px 4px' }, { translate: '8px -5px' }, { translate: '-6px 2px' }, { translate: '0' }], { duration: 380 }); }
    i++;
    await doi(350);
    ban = false;
  };
  pha = 'mo';
  ds[0].classList.add('moi'); // lá trên cùng nhịp nhẹ, vòng sáng lan ra: mời chạm
}


// mo tiếp một màn quay; xong() gọi khi đóng
export function moQuay({ bo: b, loai: l, quay, vi, ve, xong, moBai }) {
  const nhaChu = document.createElement('div');
  nhaChu.className = 'quay-bo';
  nhaChu.setAttribute('role', 'dialog');
  nhaChu.setAttribute('aria-label', 'Quay thẻ');
  R = nhaChu.attachShadow({ mode: 'open' });
  R.innerHTML = `<style>${CSS_QUAY}</style>${HTML_QUAY}`;
  document.body.append(nhaChu);
  // trang phía sau đứng yên khi màn quay đang mở
  const cuon = document.documentElement.style.overflow;
  document.documentElement.style.overflow = 'hidden';
  C = { quay, vi, ve };
  bo = b; loai = l; cham = still(); vuot = false; DU = { xu: false, ngoc: false };

  const nhaTay = () => { giu = false; vuot = false; };
  const phim = (e) => {
    if (e.key === 'Escape') { dong(); return; }
    if (e.key !== 'Enter' && e.key !== ' ') return;
    const dich = e.composedPath()[0];
    if (dich !== $('chong') && dich !== nhaChu && dich !== document.body) return;
    e.preventDefault();
    if (pha === 'cho' && DU[loai]) giu = true;
    else if (!e.repeat && pha === 'mo') moTiep?.();
    else if (!e.repeat && pha === 'xong') dung();
  };
  const SU = { pointerup: nhaTay, pointercancel: nhaTay, blur: nhaTay, keyup: nhaTay, keydown: phim, hashchange: () => dong(), popstate: () => dong() };
  // thêm một mục lịch sử: nút Back của điện thoại đóng màn quay, ở lại màn chọn tộc
  history.pushState({ quay: true }, '');
  let mo = true;
  // giuMuc: giữ mục lịch sử lại để nơi gọi thay nó bằng trang khác
  function dong(giuMuc) {
    if (!mo) return;
    mo = false; lan++; giu = false; renTat();
    for (const [ten, f] of Object.entries(SU)) removeEventListener(ten, f);
    nhaChu.remove();
    document.documentElement.style.overflow = cuon;
    R = null;
    am.dong();
    if (giuMuc !== true && history.state?.quay) history.back();
    xong();
  }
  for (const [ten, f] of Object.entries(SU)) addEventListener(ten, f);

  // sao băng rải ở nửa trên, đốm sáng bay từ dưới lên; lệch giờ nhau
  const troi = $('troi'), them = (the, kieu) => { const n = document.createElement(the); n.style.cssText = kieu; troi.append(n); };
  for (let i = 0; i < 46; i++) { const c = 2 + Math.random() * 3; them('i', `left:${Math.random() * 100}%;top:${Math.random() * 100}%;width:${c}px;height:${c}px;animation-delay:${-Math.random() * 2.4}s`); }
  for (let i = 0; i < 4; i++) them('u', `left:${[-12, 30, 55, 8][i]}%;top:${[6, 2, 22, 40][i]}%;animation-delay:${i * 1.5}s`);
  for (let i = 0; i < 18; i++) { const c = 3 + Math.random() * 4; them('s', `left:${Math.random() * 100}%;width:${c}px;height:${c}px;animation-duration:${6 + Math.random() * 6}s;animation-delay:${-Math.random() * 10}s`); }

  $('chong').addEventListener('pointerdown', (e) => { e.preventDefault(); if (pha === 'cho' && DU[loai]) giu = true; });
  $('san').addEventListener('pointerdown', () => { if (pha === 'mo') moTiep?.(); else if (pha === 'xong') dung(); });
  nhaChu.addEventListener('contextmenu', (e) => e.preventDefault());
  $('ve').onclick = dong;
  $('bai').onclick = () => { dong(true); moBai(); };
  am.mo(loai === 'ngoc');
  nhaChu.tabIndex = -1;
  nhaChu.focus();
  dung();
  truoc = performance.now();
  const chay = (t) => { if (!mo) return; khung(t); requestAnimationFrame(chay); };
  requestAnimationFrame(chay);
  // để chạy thử từng bước
  nhaChu.thu = { bung: () => bung(), chonDu: () => R.querySelectorAll('.la').forEach((n, i) => { if (i < 6) n.onpointerdown({}); }), pha: () => pha, dong };
  return nhaChu;
}

// tranh động ở màn chọn tộc
export function veCanh(cv) {
  const g = cv.getContext('2d'), W = cv.width, H = cv.height, cx = W / 2, cy = 76;
  const lung = Object.keys(TONG).map((id) => vePhuKien(`up-${id}`));
  const o = (c, x, y, w = 1, h = 1) => { g.fillStyle = c; g.fillRect(Math.round(x), Math.round(y), w, h); };
  const tron = (c, x, y, r, ry) => { for (let j = -ry; j <= ry; j++) { const w = Math.round(r * Math.sqrt(1 - (j / (ry + 0.5)) ** 2)); o(c, x - w, y + j, w * 2 + 1, 1); } };
  const sang = (x, y, r, mau) => { const s = g.createRadialGradient(x, y, 1, x, y, r); s.addColorStop(0, mau); s.addColorStop(1, `${mau.slice(0, 7)}00`); g.fillStyle = s; g.fillRect(x - r, y - r, r * 2, r * 2); };
  const vong = (rx, ry, buoc, to, c, q) => { for (let a = 0; a < 6.283; a += buoc / rx) o(c, cx + Math.cos(a + q) * rx, 122 + Math.sin(a + q) * ry, to, to); };
  const ve = (t) => {
    g.imageSmoothingEnabled = false;
    const nen = g.createLinearGradient(0, 0, 0, H);
    ['#070418', '#1c0f42', '#3a1c56', '#0c0820'].forEach((c, i) => nen.addColorStop(i / 3, c));
    g.fillStyle = nen; g.fillRect(0, 0, W, H);
    for (let i = 0; i < 60; i++) o(Math.sin(t * 2 + i * 1.7) > 0.4 ? '#fff4c8' : '#5a4a8a', (i * 73) % W, (i * 37) % 96);
    sang(182, 24, 30, '#ffe9a866'); tron('#fff0b8', 182, 24, 11, 11); tron('#e8d488', 186, 21, 3, 3); tron('#e8d488', 178, 28, 2, 2);
    // núi xa
    for (let x = 0; x < W; x++) { const h = 20 + Math.sin(x / 17) * 8 + Math.sin(x / 7) * 3; o('#1a1038', x, 116 - h, 1, h); }
    o('#100a24', 0, 114, W, H - 114);
    // đài đá và vòng phép
    tron('#05030f', cx, 130, 92, 17); tron('#3a2c60', cx, 124, 90, 16); tron('#241a44', cx, 122, 82, 13);
    vong(70, 11, 2.2, 2, '#ffd86b', t * 0.3); vong(54, 8, 4, 1, '#c8fff0', -t * 0.5); vong(34, 5, 2, 1, '#ffd86b', 0);
    // cột sáng từ giữa đài
    const cot = g.createLinearGradient(0, 122, 0, 10); cot.addColorStop(0, '#ffe9a870'); cot.addColorStop(1, '#ffe9a800');
    g.fillStyle = cot; g.beginPath(); g.moveTo(cx - 16, 122); g.lineTo(cx + 16, 122); g.lineTo(cx + 34, 8); g.lineTo(cx - 34, 8); g.fill();
    const la = lung.map((anh, i) => ({ anh, i, a: t * 0.5 + i * Math.PI * 2 / lung.length })).sort((p, q) => Math.sin(p.a) - Math.sin(q.a));
    const veLa = (truoc) => la.filter(({ a }) => (Math.sin(a) >= 0) === truoc).forEach(({ anh, i, a }) => {
      const s = Math.sin(a), k = 0.4 + s * 0.09, x = cx + Math.cos(a) * 84, y = cy + s * 26 + Math.sin(t * 2 + i) * 2;
      sang(x, y, 24, `${Object.values(TONG)[i].edge}88`);
      g.drawImage(anh, Math.round(x - 32 * k), Math.round(y - 48 * k), Math.round(64 * k), Math.round(96 * k));
    });
    veLa(false);
    const y = cy - 2 + Math.sin(t * 1.5) * 3, n = lung.length, so = Math.floor(t / 1.6) % n;
    sang(cx, y, 46, `${Object.values(TONG)[so].edge}cc`);
    g.save(); g.translate(cx, y); for (const [q, j] of [[-0.14, (so + 4) % n], [0.14, (so + 2) % n], [0, so]]) { g.save(); g.rotate(q); g.drawImage(lung[j], -23, -35, 46, 70); g.restore(); } g.restore();
    veLa(true);
    for (let i = 0; i < 26; i++) { const p = (t * (0.07 + (i % 4) * 0.02) + i * 0.137) % 1; g.globalAlpha = Math.sin(p * Math.PI); o(Object.values(TONG)[i % n].trim, (i * 53) % W + Math.sin(t + i) * 4, 136 - p * 110, i % 5 ? 1 : 2, i % 5 ? 1 : 2); }
    g.globalAlpha = 1;
  };
  ve(1);
  if (still()) return;
  let daGan = false;
  const khung = (ms) => {
    // rời màn thì thôi vẽ
    if (cv.isConnected) { daGan = true; ve(ms / 1000); } else if (daGan) return;
    requestAnimationFrame(khung);
  };
  requestAnimationFrame(khung);
}
