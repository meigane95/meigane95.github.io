// Giao diện blog. Nội dung nằm ở bai-viet.js.
(() => {
const $ = s => document.querySelector(s), main = $('#noi-dung'), muc = $('#muc'), nutMuc = $('#mo-muc');
const el = (t, a = {}, ...con) => { const e = document.createElement(t); for (const k in a) if (a[k] != null) e.setAttribute(k, a[k]); e.append(...con); return e; };
const q = new URLSearchParams(location.search), here = location.pathname + location.search;
const ngay = s => s.split('-').reverse().join('/');

// Thanh mục và menu sổ xuống
if ($('.ten').getAttribute('href') === here) $('.ten').setAttribute('aria-current', 'page');
const dong = tru => muc.querySelectorAll('.co-con').forEach(li => { if (!tru || !li.contains(tru)) { li.classList.remove('mo'); li.firstChild.setAttribute('aria-expanded', 'false'); } });
const dangXem = m => m.con ? m.con.some(dangXem) : m.toi === here;
function mucCon(m) {
  if (!m.con) return el('li', {}, el('a', {href: m.toi, 'aria-current': m.toi === here ? 'page' : null}, m.ten));
  const nut = el('button', {'aria-expanded': 'false', class: dangXem(m) ? 'dang-xem' : null}, m.ten);
  const li = el('li', {class: 'co-con'}, nut, el('ul', {}, ...m.con.map(mucCon)));
  nut.onclick = () => { dong(li); nut.setAttribute('aria-expanded', li.classList.toggle('mo')); };
  return li;
}
muc.append(...THANH_MUC.map(mucCon));
nutMuc.onclick = () => nutMuc.setAttribute('aria-expanded', $('#thanh').classList.toggle('mo'));
document.addEventListener('click', e => { if (!e.target.closest('.co-con')) dong(); });
document.addEventListener('keydown', e => { if (e.key !== 'Escape') return; const li = muc.querySelector('.co-con.mo'); dong(); li?.firstChild.focus(); });

const thongTin = b => el('p', {class: 'thong-tin'}, el('time', {datetime: b.ngay}, ngay(b.ngay)), el('a', {href: '/?muc=' + b.muc}, CHUYEN_MUC[b.muc] || b.muc), ...(b.nhan ? [el('span', {}, b.nhan)] : []));
// Tách địa chỉ web và email trong đoạn văn thành liên kết
const chu = s => s.split(/(https?:\/\/[^\s,]+[^\s,.;:!?)]|[\w.+-]+@[\w-]+(?:\.[\w-]+)+)/).map((t, i) => i % 2 ? el('a', {href: t.startsWith('http') ? t : 'mailto:' + t}, ...t.split(/(?<=[^/:]\/)(?=.)/).flatMap((p, k) => k ? [el('wbr'), p] : [p])) : t);
const doan = d => typeof d === 'string' ? el('p', {}, ...chu(d)) : d.h ? el('h2', {}, d.h) : el('figure', {}, el('img', {src: d.anh, alt: d.chu || '', loading: 'lazy'}), ...(d.chu ? [el('figcaption', {}, d.chu)] : []));

function danhSach(ds, tieuDe) {
  main.append(el('h1', {class: tieuDe ? 'tieu-de' : 'an'}, tieuDe || 'Bài viết mới'));
  ds.forEach((b, i) => {
    const link = '/?bai=' + b.ma;
    main.append(el('article', {class: 'bai'},
      el('a', {class: 'anh', href: link, tabindex: '-1', 'aria-hidden': 'true'}, el('img', {src: b.anh, alt: '', width: 800, height: 500, loading: i > 1 ? 'lazy' : null})),
      el('div', {class: 'chu'}, el('h2', {}, el('a', {href: link}, b.ten)), thongTin(b), el('p', {class: 'tom-tat'}, b.tomTat))));
  });
  if (!ds.length) main.append(el('p', {}, 'Mục này chưa có bài viết.'));
}
function trang(b, laBai) {
  document.title = b.ten === 'Meigane' ? 'Meigane' : b.ten + ' | Meigane';
  if (b.khongKhung) { main.classList.add('trong'); main.append(el('h1', {class: 'an'}, b.ten), ...(b.noiDung.length ? [el('div', {class: 'loi'}, ...b.noiDung.map(doan))] : [])); return; }
  const a = el('article', {class: 'doc'}, el('h1', {}, b.ten));
  if (laBai) a.append(thongTin(b));
  if (b.anh) a.append(el('img', {class: 'bia', src: b.anh, alt: '', width: 800, height: 500}));
  a.append(...b.noiDung.map(doan));
  if (b.nut) a.append(el('p', {}, el('a', {class: 'nut', href: b.nut.toi}, b.nut.chu)));
  main.append(a, el('p', {class: 've'}, el('a', {href: '/'}, '← Tất cả bài viết')));
}

if (BANNER_DANG_DUNG.tacGia) $('#tac-gia').textContent = `Ảnh banner: ${BANNER_DANG_DUNG.tacGia}. `;
const ds = [...BAI_VIET].sort((a, b) => b.ngay.localeCompare(a.ngay));
const bai = ds.find(b => b.ma === q.get('bai')), rieng = Object.hasOwn(TRANG, q.get('trang') || '') && TRANG[q.get('trang')], m = q.get('muc');
if (bai) trang(bai, true);
else if (rieng) trang(rieng, false);
else if (m && Object.hasOwn(CHUYEN_MUC, m)) { document.title = CHUYEN_MUC[m] + ' | Meigane'; danhSach(ds.filter(b => b.muc === m), CHUYEN_MUC[m]); }
else if (q.has('bai') || q.has('trang') || m) trang({ten: 'Không tìm thấy trang này', noiDung: ['Đường dẫn có thể đã đổi hoặc bài viết đã được gỡ.']}, false);
else danhSach(TRANG_CHU.length ? TRANG_CHU.map(ma => ds.find(b => b.ma === ma)).filter(Boolean) : ds);
})();
