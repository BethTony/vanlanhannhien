/* v3.5.3 (run54): tab Lời khuyên phong thủy, tên sách và các ghi chú Boss Tổng duyệt ngày 27/12/2026.
 * Lời văn nằm ở loi_luan.js, khóa tc54.…; tệp này chỉ giữ thứ tự, nguồn và phần hiển thị. Nạp sau loi.js. */
(function (g) {
  const TEN = {
    'PD-0075': '100 Hỏi Đáp Về Phong Thủy Nhà Ở Hiện Đại', 'PD-0187': 'Thuật Phong Thủy Xưa Và Nay', 'PA-0050': 'Phong Thủy Địa Lý Tả Ao Chính Tông, tập 1', 'PA-0060': 'Xây Dựng Nhà Ở Theo Phong Thủy, Thiên Văn, Địa Lý',
    'PD-0118': 'Kỹ Thuật Làm Nhà Theo Phong Tục Và Văn Hóa Phương Đông', 'PD-0076': '1000 Câu Hỏi Về Phong Thủy Ứng Dụng', 'PD-0151': 'Phong Thủy Học (Tuệ Duyên)', 'PD-0173': 'Phong Thủy Để Thành Công',
    'PD-0074': 'Sắp Xếp Nhà Cửa Theo Phong Thủy', 'PD-0198': 'Ý Nghĩa Của Phong Thủy Đối Với Tình Yêu Gia Đình', 'PD-0191': 'Trang Trí Nội Thất Theo Quan Niệm Phong Thủy', 'PD-0194': 'Tìm Hiểu Phong Thủy (Nguyễn Phúc Hoàng Tùng)',
    'PD-0160': 'Phong Thủy Thực Vật', 'PD-0034': 'Phong Thủy Huyền Không Phi Tinh', 'PD-0144': 'Phong Thủy – Nghệ Thuật Bài Trí Nhà Cửa Theo Khoa Học Phương Đông', 'PD-0003': 'Bát Trạch Minh Kính', 'PD-0100': 'Phong Thủy Nhập Môn',
    'PA-0061': 'Địa Lý Dương Trạch (Quảng Đức)', 'PD-0017': 'Huyền Không Dịch Quái Trạch Nhật Thực Vụ', 'PA-0036': 'Mộ Táng Phong Thủy Toàn Thư',
    'XN-0010': 'Cẩm Nang Chọn Ngày Lành Tháng Tốt', 'BP-0011': 'Lịch Việt Nam Và Cổ Học Phương Đông', 'XN-0007': 'Chọn Việc Theo Lịch Âm', 'XN-0020': 'Nghi Lễ Động Thổ', 'XN-0048': 'Xem Ngày Tốt Xấu',
    'DH-0021': 'Tự Điển Tử Vi Đẩu Số, Thần Số Học', 'DH-0154': 'Hoàng Cực Tính Danh Học', 'DT-0016': 'Thiệu Vĩ Hoa, Trần Viên – Dự Đoán Theo Tứ Trụ',
    'ML-0016': 'Mệnh Lý Nan Đề', 'ML-0028': 'Bát Tự Cao Cấp 1', 'ML-0038': 'Danh Tính Học Toàn Thư', 'ML-0048': 'Nghiên Cứu Văn Hóa Truyền Thống Dự Báo Theo Tử Bình', 'ML-0051': 'Quản Kiến Tử Bình bình chú', 'ML-0059': 'Tam Mệnh Thông Hội',
    'ML-0070': 'Trích Thiên Tủy Bình Chú', 'ML-0085': 'Tử Bình Chân Thuyên bình chú', 'ML-0090': 'Tự Xem Vận Mệnh Theo Tứ Trụ', 'ML-0120': 'Lập Và Giải Tử Vi', 'ML-0143': 'Sổ Tử Vi Nghiệm (Quản Xuân Thịnh)', 'ML-0231': 'Đẩu Số Tinh Thành, tập 1',
  };
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]), L = (k) => g.L_('tc54.' + k);
  // 'PD-0075:192 (giường); PD-0118:111' → tên sách và trang
  const sach = (s) => s.split('; ').map((x) => { const m = /^([A-Z]{2}-\d{4}):([^(]+?)(\s\(.*\))?$/.exec(x); return `${TEN[m[1]]}, tr. ${m[2]}${m[3] || ''}`; }).join('; ');
  const nguon = (s, them) => `<p class="dan-cuoi">Nguồn: ${esc(sach(s) + (them ? '; ' + them : ''))}.</p>`;
  const doan = (k, lop) => `<p${lop ? ` class="${lop}"` : ''}>${esc(L(k))}</p>`, dam = (k) => `<p data-k="${k}">${esc(L(k)).replace(/^([^.]+\.)/, '<b>$1</b>')}</p>`;

  const PHAN = [
    ['Việc nên làm trước, nhà nào cũng làm được', [['pt.a1', 'PD-0076:417; PD-0151:28'], ['pt.a2', 'PD-0076:417; PD-0151:173; PD-0173:54'], ['pt.a3', 'PD-0074:38; PD-0198:28'], ['pt.a4', 'PD-0075:257; PD-0191:120']]],
    ['Từng khu trong nhà', [['pt.b1', 'PD-0187:44; PD-0194:32'], ['pt.b2', 'PD-0076:83; PD-0075:131'], ['pt.b3', 'PD-0075:173; PD-0160:272'], ['pt.b4', 'PD-0075:192; PD-0076:329'], ['pt.b5', 'PD-0075:192 (giường); PD-0118:111 (cửa chính)'], ['pt.b6', 'PD-0075:229 (mới có một sách)'], ['pt.b7', 'PD-0075:229; PD-0151:164; PD-0194:74'], ['pt.b8', 'PD-0075:223; PD-0034:165'], ['pt.b9', 'PD-0075:119; PD-0173:48']]],
    ['Cây xanh và màu sắc', [['pt.c1', 'PD-0160:18; PD-0187:17'], ['pt.c2', 'PD-0160:272; PD-0198:2'], ['pt.c3', 'PD-0144:98 (mới có một sách)'], ['pt.c4', 'PD-0173:121; PD-0194:14']]],
    ['Cung phi và hướng nhà', [['dc8', 'PD-0003:118; PD-0100:115', 'Tính cung phi theo ai'], ['dc9', 'PA-0061:32; PD-0017:47; PA-0036:51 (“đo vài lần” là lời EMI)', 'Đo hướng nhà']]],
  ];
  const tenMuc = (k, t) => t || /^[^.]+/.exec(L(k))[0];
  const htmlPhongThuy = () => `<article class="the"><h2>Lời khuyên phong thủy</h2>${doan('pt.0')}${nguon('PD-0075:3; PD-0187:7; PA-0050:9; PA-0060:40; PD-0118:77')}</article>`
    + PHAN.map(([ten, ds]) => `<article class="the pt-muc"><h3>${ten}</h3>${ds.map(([k, , t]) => (t ? `<p data-k="${k}"><b>${t}.</b> ${esc(L(k))}</p>` : dam(k))).join('')}<p class="dan-cuoi">Nguồn: ${ds.map(([k, n, t]) => esc(`${tenMuc(k, t)}: ${sach(n)}`)).join('. ')}.</p></article>`).join('')
    + `<article class="the">${doan('pt.z')}</article>`;

  // Ghi chú cho lịch và chọn ngày
  const hoangDao = () => `<p class="ref">${esc(L('dc2').replace('EMI xếp ngày hoàng đạo theo tháng tiết khí.', 'Vận lành an nhiên xếp ngày hoàng đạo theo tháng tiết khí.'))}</p>` + nguon('XN-0007:41; XN-0048:271');
  const tenGio = () => doan('dc6', 'ref') + nguon('BP-0011:111; XN-0020:22; XN-0048:271');
  const htmlChonNgay = () => `<div class="the" id="cn-ghi-chu"><h3>Ghi chú khi chọn ngày</h3>${['dc2', 'dc3', 'dc5', 'dc6'].map((k) => doan(k)).join('')}<p class="dan-cuoi">Nguồn: ${esc(`Ngày hoàng đạo: ${sach('XN-0007:41; XN-0048:271')}. Trực Thành: ${sach('XN-0010:129; BP-0011:111')}. Khai trương: ${sach('XN-0007:60; XN-0010:184')}. Tên giờ: ${sach('BP-0011:111; XN-0020:22; XN-0048:271')}`)}.</p></div>`;
  // Tháng tạp khí không can nào thấu: câu chính, năm cách xử lý, câu khép
  const htmlTapKhi = () => `<div class="the" id="tap-khi"><h3>Tháng tạp khí không can nào thấu</h3><p>${esc(g.L_('tutru.lap-la-so.ghi-chu~3'))}</p><details><summary>Năm cách xử lý</summary><div class="trong"><ol>${[1, 2, 3, 4, 5].map((i) => `<li>${esc(L('tk2.' + i)).replace(/^([^:.,]+)/, '<b>$1</b>')}</li>`).join('')}</ol>${doan('tk3')}<p class="dan-cuoi">Nguồn: ${esc(`Cách 1: ${sach('ML-0085:98; ML-0070:49; ML-0016:3')}. Cách 2: ${sach('ML-0028:70–71; DT-0016:360')} (hai sách cùng một dòng Thiệu Vĩ Hoa). Cách 3: ${sach('ML-0059:94; ML-0051:38')}. Cách 4: ${sach('ML-0085:100; ML-0070:49')}. Cách 5: ${sach('ML-0090:72')} (mới có một sách)`)}.</p></div></details></div>`;
  const htmlNhuan = () => `<div id="gc-nhuan">${doan('dc7', 'ref')}${nguon('DH-0021:67; ML-0120:55; ML-0143:10', 'Muốn Luận Đoán Đúng Số Tử Vi, tr. 5; Tử Vi Chỉ Nam, tr. 6')}</div>`;
  const mo = (ten, html) => `<details><summary>${ten}</summary><div class="trong">${html}</div></details>`;
  const htmlNamBanCau = () => mo('Người sinh ở Nam bán cầu', doan('dc10') + nguon('ML-0231:19'));
  const htmlNguCach = () => mo('Ngũ cách (tính tên theo số nét)', doan('dc11') + nguon('ML-0038:257; DH-0154:158, 161'));
  g.PhongThuy = { TEN, sach, nguon, PHAN, htmlPhongThuy, hoangDao, tenGio, htmlChonNgay, htmlTapKhi, htmlNhuan, htmlNamBanCau, htmlNguCach };
})(typeof self !== 'undefined' ? self : globalThis);
