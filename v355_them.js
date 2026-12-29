/* v3.5.5 (run63, 29/12/2026): lời mới và nút gửi. Nạp ngay sau loi.js, trước luan.js và trang_chu.js.
 * Không đụng loi_luan.js, kd384.js. Lời khuyên là lời của trang, viết theo hình ảnh trong sách ghi ở nguồn. */
(function (g) {
  // ---- Nghĩa 30 tên mệnh nạp âm. Đối chiếu DH-0074, tr. 219–221; DH-0165, tr. 34–35; DH-0080, tr. 571.
  const MENH = {
    'Hải Trung Kim': 'vàng trong biển', 'Lô Trung Hỏa': 'lửa trong lò', 'Đại Lâm Mộc': 'cây rừng lớn', 'Lộ Bàng Thổ': 'đất ven đường', 'Kiếm Phong Kim': 'kim loại nơi mũi kiếm',
    'Sơn Đầu Hỏa': 'lửa trên đỉnh núi', 'Giản Hạ Thủy': 'nước dưới khe', 'Thành Đầu Thổ': 'đất trên tường thành', 'Bạch Lạp Kim': 'kim loại trong cây nến', 'Dương Liễu Mộc': 'cây dương liễu',
    'Tuyền Trung Thủy': 'nước trong suối', 'Ốc Thượng Thổ': 'đất trên mái nhà', 'Tích Lịch Hỏa': 'lửa sấm sét', 'Tùng Bách Mộc': 'cây tùng, cây bách', 'Trường Lưu Thủy': 'dòng nước chảy dài',
    'Sa Trung Kim': 'vàng trong cát', 'Sơn Hạ Hỏa': 'lửa dưới chân núi', 'Bình Địa Mộc': 'cây ở đồng bằng', 'Bích Thượng Thổ': 'đất trên vách nhà', 'Kim Bạch Kim': 'vàng dát mỏng',
    'Phú Đăng Hỏa': 'lửa ngọn đèn', 'Thiên Hà Thủy': 'nước trên trời', 'Đại Dịch Thổ': 'khu đất rộng lớn', 'Thoa Xuyến Kim': 'vàng trang sức', 'Tang Đố Mộc': 'cây dâu',
    'Đại Khê Thủy': 'nước khe lớn', 'Sa Trung Thổ': 'đất trong cát', 'Thiên Thượng Hỏa': 'lửa trên trời', 'Thạch Lựu Mộc': 'cây thạch lựu', 'Đại Hải Thủy': 'nước biển lớn',
  };
  // Chỗ các sách ghi khác nhau thì nêu thêm
  const MENH_KHAC = {
    'Bạch Lạp Kim': 'Có sách giải là hợp kim của thiếc và chì.', 'Trường Lưu Thủy': 'Có sách ghi là nước nguồn, hoặc nước sông lớn.',
    'Kim Bạch Kim': 'Có sách ghi là vàng pha bạc.', 'Đại Dịch Thổ': 'Có sách ghi là đất ruộng vườn.',
  };
  MENH['Lư Trung Hỏa'] = MENH['Lô Trung Hỏa']; // hai cách đọc cùng một chữ, tutru.js dùng Lư
  const tenMenh = (nap) => (MENH[nap] ? `${nap}, nghĩa là ${MENH[nap]}` : nap);
  const MENH_LOI = 'Tên mệnh là một hình ảnh đẹp của văn hóa xưa, không quyết định bạn là ai.';
  const MENH_NGUON = ['Hà Đồ Trong Văn Minh Đại Việt, tr. 219–221', 'Lục Hào Xu Cát Tị Hung, tr. 34–35', 'Kinh Dịch Và Hệ Nhị Phân, tr. 571'];

  // ---- Lời khuyên cho 15 quẻ mà lời quẻ không có chữ đoán. [lời, trang Ngô Tất Tố, trang Phan Bội Châu]; cả hai trang đều là đoạn Đại Tượng.
  const QUE = {
    9: ['Gió còn ở trên cao, mưa chưa xuống tới đất: việc lớn cần thêm thời gian. Tuần này, bạn thử bồi đắp một điều nhỏ, như đọc vài trang sách hay nói năng mềm mỏng hơn với người nhà.', 238, 149],
    10: ['Đi bên điều khó mà vẫn yên, nhờ giữ lễ và biết chỗ đứng của mình. Trước một cuộc nói chuyện khó, bạn thử nghe trọn ý người kia rồi hãy trả lời.', 250, 157],
    14: ['Niềm vui và thành quả sáng hơn khi được chia sẻ. Tuần này, bạn thử cảm ơn một người đã giúp mình, và đáp lại bằng một việc cụ thể.', 300, 200],
    15: ['Biết mình có gì mà không cần phô ra. Tuần này, bạn thử nhường lời khen cho một người đã làm lặng lẽ.', 312, 209],
    16: ['Tiếng sấm đầu mùa đánh thức mặt đất, lòng người cũng vui lên. Bạn thử rủ cả nhà ăn một bữa cơm, mở một bài nhạc quen và nhắc một kỷ niệm đẹp về ông bà.', 324, 216],
    20: ['Gió đi khắp mặt đất, chạm tới từng nơi. Trước khi quyết một việc, bạn thử dành một ngày chỉ để quan sát, rồi hỏi thêm ý kiến người trong cuộc.', 373, 251],
    21: ['Sấm đi cùng chớp: càng có sức mạnh, càng cần sáng suốt. Với việc đang vướng, bạn thử viết ra đâu là sự thật, đâu là suy đoán, rồi gỡ từng chỗ cho công bằng.', 386, 259],
    22: ['Lửa dưới chân núi làm cỏ cây thêm đẹp, nhưng chỉ soi được gần. Bạn thử chăm chút một việc nhỏ trong tầm tay, còn việc lớn thì xem thật kỹ rồi hãy quyết.', 399, 266],
    23: ['Núi đứng vững nhờ nền đất dày bên dưới. Lúc này nên giữ gốc hơn là mở rộng. Bạn thử sắp xếp lại góc nhà, và hỏi thăm một người vẫn âm thầm đỡ mình.', 410, 274],
    28: ['Nước dâng cao mà cây vẫn đứng: có lúc ta cần vững lòng với điều mình tin là đúng. Bạn thử chọn một việc quan trọng nhất để giữ, và nhờ người thân đỡ giúp một việc khác.', 475, 321],
    29: ['Nước chảy từng giọt, lâu ngày thành sông. Khi đường đi còn khó, bạn thử giữ một thói quen tốt thật nhỏ và làm đều mỗi ngày.', 486, 330],
    35: ['Mặt trời lên khỏi mặt đất, ánh sáng vốn có lại hiện ra. Tuần này, bạn thử làm một việc giúp mình tốt hơn, như học thêm một kỹ năng hay sửa một thói quen nhỏ.', 560, 382],
    51: ['Tiếng sấm nhắc ta tỉnh táo, rồi trời lại quang. Gặp chuyện bất ngờ, bạn thử dừng một nhịp, thở chậm, rồi xem lại một điều mình có thể chuẩn bị tốt hơn.', 781, 543],
    55: ['Sấm và chớp cùng đến: vừa thấy rõ, vừa làm được. Lúc đang thuận, bạn thử làm xong một việc còn để đó, sau khi đã xem kỹ đầu đuôi.', 828, 575],
    64: ['Lửa và nước chưa ở đúng chỗ, nên việc chưa xong, và vẫn còn đường để đi tiếp. Bạn thử xếp lại mọi việc cho đúng nơi, đúng lúc, rồi làm từ bước gần nhất.', 929, 656],
  };
  const khuyenQue = (so) => (QUE[so] ? QUE[so][0] : '');
  const nguonQue = (so) => (QUE[so] ? [`Lời khuyên của trang, gợi từ lời Đại Tượng: Ngô Tất Tố – Kinh Dịch, tr. ${QUE[so][1]}; Phan Bội Châu – Quốc văn Chu Dịch diễn giải, tr. ${QUE[so][2]}`] : []);

  // ---- Ngày một số nhà có tục kiêng. ky: 'Tam Nương' hoặc 'Nguyệt Kỵ' (danh sách ngày: hàm KY ở trang_chu.js)
  const tenNgayAm = (n) => (n <= 10 ? 'mùng ' : 'ngày ') + n;
  const nhacKy = (n, ky) => (ky ? `Hôm ấy là ${tenNgayAm(n)} âm lịch. Một số nhà có tục kiêng ngày này, gọi là ngày ${ky}. Nếu gia đình mình giữ tục, bạn chọn ngày khác cho nhẹ lòng.` : '');
  const KY_NGUON = 'Xem Ngày Tốt Xấu, tr. 14–15; Tử Vi Khảo Luận, tr. 267';

  // ---- Cuối kết quả: đọc tiếp và gửi cho người nhà
  const VN = 'van-nien-2027/', D = {
    tuoi: [VN + 'tuoi', 'Xem kỹ hơn theo năm sinh của bạn'], xong: [VN + 'xong', 'Ai hợp xông đất nhà mình?'], huong: [VN + 'huong', 'Mùng 1 đi hướng nào, giờ nào?'], ngay: [VN + 'ngay', 'Ngày đẹp tháng Giêng'],
    mau: [VN + 'mau', 'Màu hợp với bạn'], giap: [VN + 'giap', 'Tuổi của bạn gặp năm Đinh Mùi ra sao?'], chon: ['chon-ngay', 'Chọn ngày cho việc sắp tới'], khan: ['tm-van-khan', 'Bài văn khấn cho dịp này'],
    lich: ['lich-van-nien', 'Xem lịch vạn niên'], queNgay: ['lich-van-nien', 'Quẻ của hôm nay'], queSinh: ['tong-quan', 'Quẻ theo ngày giờ sinh của bạn'], gieo: ['gieo-que', 'Gieo một quẻ cho việc đang cân nhắc'],
    tuVi: ['tu-vi', 'Xem lá số Tử Vi'], tuTru: ['tu-tru', 'Xem lá số Tứ Trụ'], tong: ['tong-quan', 'Xem Tổng hòa lá số'],
  };
  const DOC = {
    'nam-sinh': [], nam: ['giap', 'xong'], tuoi: ['giap', 'xong', 'mau'], xong: ['huong', 'ngay'], huong: ['xong', 'ngay'], ngay: ['chon', 'khan'], giap: ['tuoi', 'xong', 'mau'], mau: ['giap', 'tuoi'],
    'chon-ngay': ['khan', 'lich'], lich: ['khan', 'chon'], 'van-khan': ['lich', 'chon'], 'gieo-que': ['queNgay', 'queSinh'], 'tong-quan': ['tuVi', 'tuTru', 'gieo'], 'tu-vi': ['tuTru', 'tong'], 'tu-tru': ['tuVi', 'tong'], 'phuong-tay': ['tong', 'gieo'], 'luan-nc': ['tong', 'chon'],
  };
  const nutGui = (hash) => `<span class="tm-cs" data-cs="${hash}"><button type="button" class="ghost" data-cs-nut>Gửi cho người nhà</button><span class="ref" role="status"></span></span>`;
  const cuoi = (loai, hash) => { const ds = (DOC[loai] || []).map((k) => D[k]); return `<div class="v5-cuoi">${ds.length ? `<p class="tm-nho">Đọc tiếp</p><ul>${ds.map(([h, t]) => `<li><a href="#${h}">${t}</a></li>`).join('')}</ul>` : ''}${nutGui(hash)}</div>`; };
  const chep = async (s) => { try { await navigator.clipboard.writeText(s); return true; } catch (e) { const o = document.createElement('textarea'); o.value = s; o.style.cssText = 'position:fixed;opacity:0'; document.body.append(o); o.select(); let ok = false; try { ok = document.execCommand('copy'); } catch (e2) { /* không chép được */ } o.remove(); return ok; } };
  // Liên kết chỉ chứa tên mục, không chứa ngày sinh. Máy không có bảng chia sẻ thì chép liên kết; chép không được thì hiện liên kết để chép tay.
  const gui = async (nut) => { const h = nut.closest('.tm-cs'), o = h.querySelector('[role=status]'), url = location.href.split('#')[0] + '#' + h.dataset.cs;
    if (navigator.share) { try { await navigator.share({ title: document.title, url }); return; } catch (e) { if (e.name === 'AbortError') return; } }
    o.textContent = (await chep(url)) ? 'Đã sao chép liên kết. Bạn dán vào tin nhắn để gửi nhé.' : 'Bạn chép liên kết này để gửi: ' + url; };
  if (typeof document !== 'undefined') document.addEventListener('click', (e) => { const b = e.target.closest('[data-cs-nut]'); if (b) { gui(b); return; }
    const a = e.target.closest('.v5-cuoi a'); if (a && a.getAttribute('href') === location.hash) { e.preventDefault(); g.dispatchEvent(new Event('hashchange')); } }); // đang ở đúng địa chỉ đó thì vẫn đưa tới mục

  g.EMI_V355 = { MENH, MENH_KHAC, MENH_LOI, MENH_NGUON, tenMenh, QUE, khuyenQue, nguonQue, nhacKy, tenNgayAm, KY_NGUON, D, DOC, nutGui, cuoi };
  if (typeof module === 'object' && module.exports) module.exports = g.EMI_V355;
})(typeof self !== 'undefined' ? self : globalThis);
