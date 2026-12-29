/* LUẬN NGHỀ NGHIỆP v1 (24/12/2026) – theo LN04 "EMI CAREER DESTINY".
 * Hai lớp tách riêng: (1) huyền học Đông – Tây và tên gọi (biểu tượng tham khảo); (2) đánh giá thực tế từ câu trả lời của người dùng
 * (Holland RIASEC, kỹ năng tự đánh giá, giá trị nghề nghiệp, kinh nghiệm). Không gộp hai lớp thành một con số.
 * Bảng nhóm nghề, vai trò, ý nghĩa con số là tóm lược AI/phổ thông, ghi rõ nhãn. */
if (typeof L_ === 'undefined' && typeof require === 'function') require('./loi.js');
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory(require('./luan_nc.js'));
  else root.LuanNN = factory(root.LuanNC);
})(typeof self !== 'undefined' ? self : this, function (NC) {
  const X = NC._; const { HANH_CAN, TEN_NHOM, TRAIT, NHOM, muc, SRC } = X;

  // ===== RIASEC =====
  const RIASEC = {
    R: [L_('nghe.riasec.r.thuc-te-ky-thuat'), [L_('nghe.riasec.r.thuc-te-ky-thuat~2'), L_('nghe.riasec.r.thuc-te-ky-thuat~3'), L_('nghe.riasec.r.thuc-te-ky-thuat~4')]],
    I: [L_('nghe.riasec.i.nghien-cuu-phan-tich'), [L_('nghe.riasec.i.nghien-cuu-phan-tich~2'), L_('nghe.riasec.i.nghien-cuu-phan-tich~3'), L_('nghe.riasec.i.nghien-cuu-phan-tich~4')]],
    A: [L_('nghe.riasec.a.nghe-thuat-sang-tao'), [L_('nghe.riasec.a.nghe-thuat-sang-tao~2'), L_('nghe.riasec.a.nghe-thuat-sang-tao~3'), L_('nghe.riasec.a.nghe-thuat-sang-tao~4')]],
    S: [L_('nghe.riasec.s.xa-hoi-ho-tro'), [L_('nghe.riasec.s.xa-hoi-ho-tro~2'), L_('nghe.riasec.s.xa-hoi-ho-tro~3'), L_('nghe.riasec.s.xa-hoi-ho-tro~4')]],
    E: [L_('nghe.riasec.e.quan-ly-kinh-doanh'), [L_('nghe.riasec.e.quan-ly-kinh-doanh~2'), L_('nghe.riasec.e.quan-ly-kinh-doanh~3'), L_('nghe.riasec.e.quan-ly-kinh-doanh~4')]],
    C: [L_('nghe.riasec.c.nghiep-vu-quy-trinh'), [L_('nghe.riasec.c.nghiep-vu-quy-trinh~2'), L_('nghe.riasec.c.nghiep-vu-quy-trinh~3'), L_('nghe.riasec.c.nghiep-vu-quy-trinh~4')]] };
  const KY_NANG = ['Tư duy phân tích', 'Giải quyết vấn đề', 'Giao tiếp', 'Đàm phán', 'Quản lý', 'Sáng tạo', 'Kỷ luật', 'Khả năng học hỏi', 'Kiến thức chuyên môn'];
  const GIA_TRI = ['Thu nhập', 'Sự ổn định', 'Quyền tự chủ', 'Địa vị và sự công nhận', 'Cơ hội phát triển', 'Cống hiến xã hội', 'Cân bằng công việc – gia đình'];
  const HOC_KN = { 'Tư duy phân tích': L_('nghe.hoc-kn.tu-duy-phan-tich'), 'Giải quyết vấn đề': L_('nghe.hoc-kn.giai-quyet-van-de'), 'Giao tiếp': L_('nghe.hoc-kn.giao-tiep'), 'Đàm phán': L_('nghe.hoc-kn.dam-phan'), 'Quản lý': L_('nghe.hoc-kn.quan-ly'), 'Sáng tạo': L_('nghe.hoc-kn.sang-tao'), 'Kỷ luật': L_('nghe.hoc-kn.ky-luat'), 'Khả năng học hỏi': L_('nghe.hoc-kn.kha-nang-hoc-hoi'), 'Kiến thức chuyên môn': L_('nghe.hoc-kn.kien-thuc-chuyen-mon') };

  // ===== 10 NHÓM NGHỀ (tóm lược AI + kiến thức nghề nghiệp phổ thông) =====
  const NHOM_NGHE = [
    { ten: L_('nghe.nhom-nghe.ten'), ri: 'CEI', kn: ['Tư duy phân tích', 'Kỷ luật', 'Đàm phán'], cc: L_('nghe.nhom-nghe.cc'), uu: L_('nghe.nhom-nghe.uu'), kho: L_('nghe.nhom-nghe.kho'), co: L_('nghe.nhom-nghe.co'), hanh: ['Kim', 'Thủy'], sao: ['Vũ Khúc', 'Thiên Phủ', 'Thái Âm', 'Lộc Tồn'], nhom: ['TAI', 'QUAN'], gt: ['Thu nhập', 'Sự ổn định', 'Địa vị và sự công nhận'], tu: /tài chính|ngân hàng|kế toán|đầu tư|kiểm toán|tín dụng|thẩm định|chứng khoán/i },
    { ten: L_('nghe.nhom-nghe.ten~2'), ri: 'ES', kn: ['Giao tiếp', 'Đàm phán'], cc: L_('nghe.nhom-nghe.cc~2'), uu: L_('nghe.nhom-nghe.uu~2'), kho: L_('nghe.nhom-nghe.kho~2'), co: L_('nghe.nhom-nghe.co~2'), hanh: ['Thủy', 'Hỏa'], sao: ['Tham Lang', 'Thái Dương', 'Cự Môn', 'Vũ Khúc'], nhom: ['TAI', 'THUC', 'TY'], gt: ['Thu nhập', 'Quyền tự chủ', 'Cơ hội phát triển'], tu: /bán hàng|kinh doanh|sales|thị trường|khách hàng/i },
    { ten: L_('nghe.nhom-nghe.ten~3'), ri: 'ESC', kn: ['Quản lý', 'Giao tiếp', 'Giải quyết vấn đề'], cc: L_('nghe.nhom-nghe.cc~3'), uu: L_('nghe.nhom-nghe.uu~3'), kho: L_('nghe.nhom-nghe.kho~3'), co: L_('nghe.nhom-nghe.co~3'), hanh: ['Thổ', 'Kim'], sao: ['Tử Vi', 'Thiên Phủ', 'Thiên Tướng', 'Thái Dương'], nhom: ['QUAN', 'AN'], gt: ['Địa vị và sự công nhận', 'Sự ổn định', 'Cơ hội phát triển'], tu: /quản lý|quản trị|nhân sự|điều hành|giám đốc|trưởng phòng/i },
    { ten: L_('nghe.nhom-nghe.ten~4'), ri: 'IRC', kn: ['Tư duy phân tích', 'Giải quyết vấn đề', 'Khả năng học hỏi'], cc: L_('nghe.nhom-nghe.cc~4'), uu: L_('nghe.nhom-nghe.uu~4'), kho: L_('nghe.nhom-nghe.kho~4'), co: L_('nghe.nhom-nghe.co~4'), hanh: ['Hỏa', 'Kim', 'Thủy'], sao: ['Thiên Cơ', 'Cự Môn', 'Thái Âm', 'Phá Quân'], nhom: ['THUC', 'AN'], gt: ['Cơ hội phát triển', 'Thu nhập', 'Quyền tự chủ'], tu: /công nghệ|phần mềm|lập trình|dữ liệu|kỹ thuật|kỹ sư|IT|data/i },
    { ten: L_('nghe.nhom-nghe.ten~5'), ri: 'ISE', kn: ['Tư duy phân tích', 'Kiến thức chuyên môn', 'Giao tiếp'], cc: L_('nghe.nhom-nghe.cc~5'), uu: L_('nghe.nhom-nghe.uu~5'), kho: L_('nghe.nhom-nghe.kho~5'), co: L_('nghe.nhom-nghe.co~5'), hanh: ['Thủy', 'Mộc'], sao: ['Thiên Cơ', 'Thiên Lương', 'Cự Môn', 'Thái Âm'], nhom: ['AN', 'THUC'], gt: ['Quyền tự chủ', 'Cơ hội phát triển', 'Địa vị và sự công nhận'], tu: /nghiên cứu|phân tích|tư vấn|chuyên gia/i },
    { ten: L_('nghe.nhom-nghe.ten~6'), ri: 'SAI', kn: ['Giao tiếp', 'Khả năng học hỏi', 'Kiến thức chuyên môn'], cc: L_('nghe.nhom-nghe.cc~6'), uu: L_('nghe.nhom-nghe.uu~6'), kho: L_('nghe.nhom-nghe.kho~6'), co: L_('nghe.nhom-nghe.co~6'), hanh: ['Mộc', 'Thủy'], sao: ['Thiên Lương', 'Thái Dương', 'Thiên Đồng', 'Thiên Cơ'], nhom: ['AN', 'THUC'], gt: ['Cống hiến xã hội', 'Cân bằng công việc – gia đình', 'Sự ổn định'], tu: /giáo|đào tạo|giảng|tâm lý|huấn luyện|coach/i },
    { ten: L_('nghe.nhom-nghe.ten~7'), ri: 'AES', kn: ['Sáng tạo', 'Giao tiếp'], cc: L_('nghe.nhom-nghe.cc~7'), uu: L_('nghe.nhom-nghe.uu~7'), kho: L_('nghe.nhom-nghe.kho~7'), co: L_('nghe.nhom-nghe.co~7'), hanh: ['Hỏa', 'Mộc'], sao: ['Tham Lang', 'Thái Dương', 'Thiên Đồng', 'Cự Môn'], nhom: ['THUC'], gt: ['Quyền tự chủ', 'Cơ hội phát triển'], tu: /truyền thông|marketing|thiết kế|nội dung|báo chí|sáng tạo/i },
    { ten: L_('nghe.nhom-nghe.ten~8'), ri: 'RCE', kn: ['Kỷ luật', 'Quản lý', 'Giải quyết vấn đề'], cc: L_('nghe.nhom-nghe.cc~8'), uu: L_('nghe.nhom-nghe.uu~8'), kho: L_('nghe.nhom-nghe.kho~8'), co: L_('nghe.nhom-nghe.co~8'), hanh: ['Thổ', 'Kim', 'Thủy'], sao: ['Thiên Phủ', 'Vũ Khúc', 'Thất Sát', 'Thiên Tướng'], nhom: ['QUAN', 'TAI'], gt: ['Sự ổn định', 'Thu nhập'], tu: /sản xuất|vận hành|logistics|kho|chuỗi cung ứng|nhà máy/i },
    { ten: L_('nghe.nhom-nghe.ten~9'), ri: 'CIE', kn: ['Kỷ luật', 'Tư duy phân tích', 'Kiến thức chuyên môn'], cc: L_('nghe.nhom-nghe.cc~9'), uu: L_('nghe.nhom-nghe.uu~9'), kho: L_('nghe.nhom-nghe.kho~9'), co: L_('nghe.nhom-nghe.co~9'), hanh: ['Kim', 'Thổ'], sao: ['Liêm Trinh', 'Thiên Tướng', 'Cự Môn', 'Thiên Lương'], nhom: ['QUAN', 'AN'], gt: ['Sự ổn định', 'Địa vị và sự công nhận'], tu: /pháp|luật|tuân thủ|rủi ro|kiểm soát|pháp chế/i },
    { ten: 'Khởi nghiệp – Kinh doanh độc lập', ri: 'EAR', kn: ['Đàm phán', 'Quản lý', 'Sáng tạo'], cc: L_('nghe.nhom-nghe.cc~10'), uu: L_('nghe.nhom-nghe.uu~10'), kho: L_('nghe.nhom-nghe.kho~10'), co: L_('nghe.nhom-nghe.co~10'), hanh: [], sao: ['Thất Sát', 'Phá Quân', 'Tham Lang', 'Tử Vi'], nhom: ['TAI', 'TY', 'THUC'], gt: ['Quyền tự chủ', 'Thu nhập'], tu: /kinh doanh riêng|khởi nghiệp|chủ|startup|tự kinh doanh/i }];
  const VAI_TRO = [
    [L_('nghe.vai-tro.chu-doanh-nghiep'), 'EA', ['Quản lý', 'Đàm phán'], 'kinhDoanh'], [L_('nghe.vai-tro.giam-doc-dieu-hanh'), 'EC', ['Quản lý', 'Giải quyết vấn đề'], 'quanLy'], [L_('nghe.vai-tro.quan-ly-cap-trung'), 'ESC', ['Quản lý', 'Giao tiếp'], 'quanLy'],
    [L_('nghe.vai-tro.chuyen-gia-chuyen-mon'), 'IR', ['Kiến thức chuyên môn', 'Khả năng học hỏi'], 'chuyenMon'], [L_('nghe.vai-tro.chuyen-vien-phan-tich'), 'IC', ['Tư duy phân tích', 'Kỷ luật'], 'chuyenMon'], ['Tư vấn', 'ISE', ['Giao tiếp', 'Kiến thức chuyên môn'], 'chuyenMon'],
    [L_('nghe.vai-tro'), 'ES', ['Đàm phán', 'Giao tiếp'], 'kinhDoanh'], [L_('nghe.vai-tro.nha-nghien-cuu'), 'IA', ['Tư duy phân tích', 'Khả năng học hỏi'], 'chuyenMon'], [L_('nghe.vai-tro.nha-sang-tao'), 'AE', ['Sáng tạo'], 'chuyenMon'], [L_('nghe.vai-tro.quan-ly-van-hanh'), 'CRE', ['Kỷ luật', 'Quản lý'], 'quanLy']];

  // ===== THẦN SỐ HỌC (Pythagoras) =====
  const BANG = { A: 1, J: 1, S: 1, B: 2, K: 2, T: 2, C: 3, L: 3, U: 3, D: 4, M: 4, V: 4, E: 5, N: 5, W: 5, F: 6, O: 6, X: 6, G: 7, P: 7, Y: 7, H: 8, Q: 8, Z: 8, I: 9, R: 9 };
  const NGUYEN_AM = 'AEIOUY';
  const rut = (n) => { while (n > 9 && ![11, 22, 33].includes(n)) n = String(n).split('').reduce((a, b) => a + +b, 0); return n; };
  const boDau = (s) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd').replace(/Đ/g, 'D').toUpperCase().replace(/[^A-Z ]/g, '');
  const tong = (s, loc) => rut([...s].filter((c) => c !== ' ' && loc(c)).reduce((a, c) => a + BANG[c], 0));
  const Y_SO = { 1: L_('nghe.y-so.1'), 2: L_('nghe.y-so.2'), 3: L_('nghe.y-so.3'), 4: L_('nghe.y-so.4'), 5: L_('nghe.y-so.5'), 6: L_('nghe.y-so.6'), 7: L_('nghe.y-so.7'), 8: L_('nghe.y-so.8'), 9: L_('nghe.y-so.9'), 11: L_('nghe.y-so.11'), 22: L_('nghe.y-so.22'), 33: L_('nghe.y-so.33') };
  function thanSo(hoTen, o) {
    const s = boDau(hoTen || ''); const g = o.goc || o; const lp = rut(rut(g.ngay) + rut(g.thang) + rut(g.nam));
    const r = { lifePath: lp, birthday: rut(g.ngay) };
    if (s.trim()) Object.assign(r, { expression: tong(s, () => true), soulUrge: tong(s, (c) => NGUYEN_AM.includes(c)), personality: tong(s, (c) => !NGUYEN_AM.includes(c)), tenKhongDau: s.trim() });
    return r;
  }
  // âm vận: bằng (không dấu, huyền) – trắc (sắc, hỏi, ngã, nặng)
  function amVan(hoTen) {
    return (hoTen || '').trim().split(/\s+/).filter(Boolean).map((t) => { const d = t.normalize('NFD'); const trac = /[\u0301\u0309\u0303\u0323]/.test(d); return { tieng: t, van: trac ? 'T' : 'B' }; });
  }

  // ===== CHIÊM TINH NGHỀ NGHIỆP =====
  const NT = { Lửa: L_('nghe.nt.lua'), Đất: L_('nghe.nt.dat'), Khí: L_('nghe.nt.khi'), Nước: L_('nghe.nt.nuoc') };
  const VAI_SAO = { 'Mặt Trời': L_('nghe.vai-sao.mat-troi'), 'Mặt Trăng': L_('nghe.vai-sao.mat-trang'), 'Sao Thủy': L_('nghe.vai-sao.sao-thuy'), 'Sao Hỏa': L_('nghe.vai-sao.sao-hoa'), 'Sao Mộc': L_('nghe.vai-sao.sao-moc'), 'Sao Thổ': L_('nghe.vai-sao.sao-tho') };

  // ===== TÍNH TOÁN CHÍNH =====
  function lap(yc, D) {
    const o = yc.o; const hs = X.hoSo(o, D); const d = hs.diem;
    const tt = yc.thucTe || {}; const coTraLoi = !!(tt.riasec && Object.values(tt.riasec).some((v) => v.some((x) => x !== 3)));
    // lớp thực tế
    const ri = Object.fromEntries(Object.keys(RIASEC).map((k) => [k, coTraLoi ? Math.round(((tt.riasec[k].reduce((a, b) => a + b, 0) / 3 - 1) / 4) * 100) : null]));
    const maHolland = coTraLoi ? Object.entries(ri).sort((a, b) => b[1] - a[1]).slice(0, 3).map((x) => x[0]).join('') : '';
    const kn = tt.kyNang || {}; const coKN = Object.values(kn).some((x) => x !== 3);
    const gt = tt.giaTri || {}; const coGT = Object.values(gt).some((x) => x !== 3);
    // lớp huyền học
    const ttProf = { quanLy: d.QUAN + d.AN * 0.5, chuyenMon: d.THUC + d.AN * 0.5, kinhDoanh: d.TAI * (hs.nhuoc ? 0.6 : 1) + d.TY * 0.3 };
    const saoNghe = ['Mệnh', 'Quan Lộc', 'Tài Bạch', 'Thiên Di'].flatMap((c) => hs.saoCung(c));
    const huyen = (g) => { let s = 0; s += g.nhom.reduce((a, n) => a + Math.min(d[n], 2), 0) / g.nhom.length; s += g.hanh.filter((h) => hs.hy.includes(h)).length * 0.5; s += g.sao.filter((x) => saoNghe.includes(x)).length * 0.6; if (g.ten.startsWith('Khởi nghiệp')) s += hs.vuong ? 0.6 : hs.nhuoc ? -0.4 : 0; return s; };
    const diemH = NHOM_NGHE.map(huyen); const hangH = [...diemH].sort((a, b) => b - a); const nhanH = (g) => { const v = huyen(g); return v >= hangH[2] ? 'ủng hộ' : v >= hangH[5] ? 'trung tính' : L_('nghe.lap.nhan-h'); };
    const thuc = (g) => { if (!coTraLoi && !coKN) return null; const a = coTraLoi ? [...g.ri].reduce((s, k, i) => s + ri[k] * [1, 0.7, 0.5][i], 0) / [1, 0.7, 0.5].slice(0, g.ri.length).reduce((x, y) => x + y, 0) : null; const b = coKN ? (g.kn.reduce((s, k) => s + (kn[k] || 3), 0) / g.kn.length - 1) / 4 * 100 : null; return Math.round(a !== null && b !== null ? a * 0.65 + b * 0.35 : a ?? b); };
    const mucTieu = (g) => { const ds = []; if (yc.hoSo?.huong === 'kinhDoanh' && g.ten.startsWith('Khởi nghiệp')) ds.push(L_('nghe.lap.muc-tieu')); if (coGT) { const hop = g.gt.filter((x) => (gt[x] || 3) >= 4); if (hop.length) ds.push(L_('nghe.lap.muc-tieu~2') + hop.join(', ')); } if (yc.hoSo && g.tu.test([yc.hoSo.chuyenNganh, yc.hoSo.congViec].join(' '))) ds.push(L_('nghe.lap.muc-tieu~3')); return ds.join('; '); };
    const lyDo = (g) => [coTraLoi ? `sở thích ${[...g.ri].map((k) => RIASEC[k][0] + ' ' + ri[k]).join(', ')}` : '', g.nhom.filter((n) => d[n] >= 1).length ? L_('nghe.lap.ly-do') + g.nhom.filter((n) => d[n] >= 1).map((n) => TEN_NHOM[n]).join(', ') : '', g.hanh.filter((h) => hs.hy.includes(h)).length ? L_('nghe.lap.ly-do~2') + g.hanh.filter((h) => hs.hy.includes(h)).join(', ') : '', g.sao.filter((x) => saoNghe.includes(x)).length ? L_('nghe.lap.ly-do~3') + g.sao.filter((x) => saoNghe.includes(x)).join(', ') : ''].filter(Boolean).join('; ');
    const nhomNghe = NHOM_NGHE.map((g) => ({ ...g, thucTe: thuc(g), huyenHoc: nhanH(g), diemHuyen: huyen(g), mucTieu: mucTieu(g), lyDo: lyDo(g) })).sort((a, b) => (b.thucTe ?? -1) - (a.thucTe ?? -1) || b.diemHuyen - a.diemHuyen);
    const vaiTro = VAI_TRO.map(([ten, code, kns, kieu]) => ({ ten, thucTe: coTraLoi || coKN ? Math.round(((coTraLoi ? [...code].reduce((s, k) => s + ri[k], 0) / code.length : 50) * 0.6 + (coKN ? (kns.reduce((s, k) => s + (kn[k] || 3), 0) / kns.length - 1) / 4 * 100 : 50) * 0.4)) : null, huyenHoc: ttProf[kieu] >= 2 ? 'ủng hộ' : ttProf[kieu] >= 1 ? 'trung tính' : L_('nghe.lap.vai-tro.huyen-hoc'), kieu })).sort((a, b) => (b.thucTe ?? 0) - (a.thucTe ?? 0));
    // thần số, tên
    const ts = thanSo(yc.hoTen, o); const av = amVan(yc.hoTen);
    // chiêm tinh
    let ct = null; if (yc.noiSinh && D.TayPhuong) { try { ct = D.TayPhuong.banDoSao({ ...o, muiGio: 7, viDo: yc.noiSinh.vi, kinhDo: yc.noiSinh.kinh }); } catch (e) { ct = null; } }
    // Kinh Dịch
    const queBM = D.Dich.theoThoiGian({ nam: o.nam, thang: o.thang, ngay: o.ngay, gio: o.gio, phut: o.phut || 0 });
    const now = yc.bayGio; const queHoi = now ? D.Dich.theoThoiGian(now) : null;
    // timeline
    const giai = [['Hiện tại', 0, 0], ['1–3 năm tới', 1, 3], ['3–5 năm tới', 3, 5], ['5–10 năm tới', 5, 10]].map(([ten, a, b]) => {
      const y = o.namXet + Math.round((a + b) / 2); const v = hs.rTT.daiVan.find((x) => y >= x.tuNam && y <= x.denNam) || hs.rTT.daiVan[hs.rTT.daiVan.length - 1];
      const [c, ch] = v.canChi.split(' '); const nh = NHOM[NC.thapThan(hs.nc, c)]; const nhan = X.vanNhan(hs, c, ch); const xung = v.quanHe.some((q) => /xung/i.test(q.loai));
      const FOCUS = { AN: L_('nghe.lap.giai.focus.an'), THUC: L_('nghe.lap.giai.focus.thuc'), TY: L_('nghe.lap.giai.focus.ty'), QUAN: nhan === 'nên củng cố' ? L_('nghe.lap.giai.focus.quan') : L_('nghe.lap.giai.focus.quan~2'), TAI: nhan === 'nên củng cố' ? L_('nghe.lap.giai.focus.tai') : L_('nghe.lap.giai.focus.tai~2') };
      const cDH = hs.rTV.cung.find((x) => x.daiHan && hs.tuoi(y) >= x.daiHan[0] && hs.tuoi(y) <= x.daiHan[1]);
      let doi = !!xung, trongTam = FOCUS[nh] + (xung ? L_('nghe.lap.giai.trong-tam') : '');
      if (b <= 3) { const ys = hs.rTT.luuNien.filter((l) => l.nam >= o.namXet + a && l.nam <= o.namXet + (b || 0)); if (ys.length) doi = false, trongTam = ys.map((l) => { const [lc, lch] = l.canChi.split(' '); const ln = NHOM[NC.thapThan(hs.nc, lc)]; const lnh = X.vanNhan(hs, lc, lch); return `${l.nam} ${l.canChi} (${lnh}): ${({ AN: L_('nghe.lap.giai.trong-tam.an'), THUC: L_('nghe.lap.giai.trong-tam.thuc'), TY: L_('nghe.lap.giai.trong-tam.ty'), QUAN: lnh === 'nên củng cố' ? L_('nghe.lap.giai.trong-tam.quan') : L_('nghe.lap.giai.trong-tam.quan~2'), TAI: lnh === 'nên củng cố' ? L_('nghe.lap.giai.trong-tam.tai') : L_('nghe.lap.giai.trong-tam.tai~2') })[ln]}`; }).join('; ') + L_('nghe.lap.giai.trong-tam~2', v.canChi, FOCUS[nh]); }
      return { ten, nam: a === 0 ? `${o.namXet}` : `${o.namXet + a}–${o.namXet + b}`, van: v.canChi, nhan, trongTam, doi, daiHan: cDH ? cDH.ten : '' };
    });
    // roadmap
    const knThieu = coKN ? Object.entries(kn).sort((a, b) => a[1] - b[1]).slice(0, 3).map((x) => x[0]) : [];
    const knThieuTT = { QUAN: 'Kỷ luật', AN: 'Khả năng học hỏi', THUC: 'Sáng tạo', TAI: 'Đàm phán', TY: 'Giao tiếp' }[hs.xep[hs.xep.length - 1][0]];
    const huong = yc.hoSo?.huong || ({ quanLy: 'quanLy', chuyenMon: 'chuyenMon', kinhDoanh: 'kinhDoanh' })[Object.entries(ttProf).sort((a, b) => b[1] - a[1])[0][0]];
    return { hs, ri, maHolland, coTraLoi, coKN, coGT, kn, gt, nhomNghe, vaiTro, ts, av, ct, queBM, queHoi, giai, knThieu: knThieu.length ? knThieu : [knThieuTT], knThieuNguon: knThieu.length ? L_('nghe.lap.kn-thieu-nguon') : L_('nghe.lap.kn-thieu-nguon~2'), huong, ttProf, saoNghe };
  }

  // ===== BÁO CÁO 14 MỤC =====
  function baoCao(yc, D) {
    const r = lap(yc, D); const hs = r.hs; const o = yc.o; const P = [];
    const sn = X.suNghiep(hs, D); const cd = X.chanDung(hs, D);
    const TEN_H = { quanLy: 'quản lý', chuyenMon: 'chuyên môn', kinhDoanh: 'kinh doanh' };
    const thieu = []; if (!yc.hoTen) thieu.push(L_('nghe.bao-cao')); if (!yc.noiSinh) thieu.push(L_('nghe.bao-cao~2')); if (!r.coTraLoi) thieu.push(L_('nghe.bao-cao~3')); if (!r.coKN) thieu.push(L_('nghe.bao-cao~4')); if (!yc.hoSo?.congViec) thieu.push(L_('nghe.bao-cao~5'));
    P.push({ ten: L_('nghe.bao-cao.ten'), tom: cd.tom, muc: cd.muc.slice(0, 1) });
    P.push({ ten: L_('nghe.bao-cao.ten~2'), tom: L_('nghe.bao-cao.tom', sn.tom, r.maHolland ? L_('nghe.bao-cao.tom~2', r.maHolland, [...r.maHolland].map((k) => RIASEC[k][0]).join(', ')) : L_('nghe.bao-cao.tom~3')), muc: [
      muc(L_('nghe.bao-cao.muc', hs.diem.TY + (hs.vuong ? 1 : 0) > 2 ? L_('nghe.bao-cao.muc~2') : hs.diem.AN + hs.diem.QUAN > 2 ? L_('nghe.bao-cao.muc~3') : L_('nghe.bao-cao.muc~4')), [SRC.TBCT, SRC.TTT], 'AI', L_('nghe.bao-cao.muc~5')),
      muc(L_('nghe.bao-cao.muc~6', r.saoNghe.filter((x) => ['Thất Sát', 'Phá Quân', 'Tham Lang', 'Thiên Cơ'].includes(x)).length > r.saoNghe.filter((x) => ['Thiên Phủ', 'Thiên Tướng', 'Thiên Lương', 'Thái Âm', 'Thiên Đồng'].includes(x)).length ? L_('nghe.bao-cao.muc~7') : L_('nghe.bao-cao.muc~8'), r.saoNghe.join(', ') || '—'), [SRC.TTL('Mệnh, Quan Lộc, Tài Bạch, Thiên Di'), SRC.TV02], 'B', '')] });
    P.push({ ten: L_('nghe.bao-cao.ten~3'), tom: `${TRAIT[hs.xep[0][0]][0]}; ${TRAIT[hs.xep[1][0]][0]}.`, muc: [
      muc(L_('nghe.bao-cao.muc~9', TEN_NHOM[hs.xep[0][0]], TRAIT[hs.xep[0][0]][0]), [SRC.TBCT, SRC.TTT], 'B', L_('nghe.bao-cao.muc~10')),
      ...(r.coKN ? [muc(L_('nghe.bao-cao.muc~11', Object.entries(r.kn).sort((a, b) => b[1] - a[1]).slice(0, 3).map((x) => x[0]).join(', ')), ['Tự đánh giá kỹ năng của người dùng', 'LN04 – Skills Assessment'], 'B', L_('nghe.bao-cao.muc~12'))] : [])] });
    P.push({ ten: L_('nghe.bao-cao.ten~4'), tom: TRAIT[hs.xep[0][0]][1] + '.', muc: [muc(L_('nghe.bao-cao.muc~13', TRAIT[hs.xep[0][0]][1], TEN_NHOM[hs.xep[hs.xep.length - 1][0]]), [SRC.TBCT, SRC.TTT], 'AI', L_('nghe.bao-cao.muc~14')), ...(r.coKN ? [muc(L_('nghe.bao-cao.muc~15', r.knThieu.join(', ')), ['Tự đánh giá kỹ năng', 'LN04'], 'B', '')] : [])] });
    P.push({ ten: L_('nghe.bao-cao.ten~5'), tom: L_('nghe.bao-cao.tom~4', r.ttProf.quanLy.toFixed(1), r.ttProf.chuyenMon.toFixed(1), r.ttProf.kinhDoanh.toFixed(1)), muc: [sn.muc[0], sn.muc[1], ...(r.coTraLoi ? [muc(L_('nghe.bao-cao.muc~16', r.ri.E, r.ri.S), ['Holland – lý thuyết RIASEC', 'Câu trả lời của người dùng'], 'B', r.ri.E >= 60 ? L_('nghe.bao-cao.muc~17') : L_('nghe.bao-cao.muc~18'))] : [])] });
    P.push({ ten: L_('nghe.bao-cao.ten~6'), tom: r.coTraLoi || r.coKN ? L_('nghe.bao-cao.tom~5', r.nhomNghe.slice(0, 3).map((g) => g.ten).join('; ')) : L_('nghe.bao-cao.tom~6'), nhomNghe: r.nhomNghe, muc: [] });
    P.push({ ten: L_('nghe.bao-cao.ten~7'), tom: L_('nghe.bao-cao.tom~7'), vaiTro: r.vaiTro, muc: [] });
    P.push({ ten: L_('nghe.bao-cao.ten~8'), tom: r.coTraLoi ? `Mã Holland: ${r.maHolland}.` : L_('nghe.bao-cao.tom~8'), riasec: r.ri, muc: [] });
    P.push({ ten: L_('nghe.bao-cao.ten~9'), tom: `${r.knThieu.join(', ')} (${r.knThieuNguon}).`, muc: r.knThieu.map((k) => muc(`${k}: ${HOC_KN[k]}.`, ['LN04 – Career Development Roadmap', r.coKN ? 'Tự đánh giá kỹ năng' : SRC.TBCT], r.coKN ? 'B' : 'AI', '')) });
    P.push({ ten: L_('nghe.bao-cao.ten~10'), tom: yc.hoTen ? L_('nghe.bao-cao.tom~9', r.ts.tenKhongDau) : L_('nghe.bao-cao.tom~10'), thanSo: r.ts, amVan: r.av, muc: [
      muc(L_('nghe.bao-cao.muc~19', r.ts.lifePath, Y_SO[r.ts.lifePath], r.ts.birthday, Y_SO[r.ts.birthday]), ['TY03 – Thần số học', 'Thần số học Pythagoras (phương pháp phổ thông)'], 'B', ''),
      ...(yc.hoTen ? [muc(L_('nghe.bao-cao.muc~20', r.ts.expression, Y_SO[r.ts.expression], r.ts.soulUrge, Y_SO[r.ts.soulUrge], r.ts.personality, Y_SO[r.ts.personality]), ['TY03', 'Thần số học Pythagoras'], 'B', ''),
        muc(`Âm vận: ${r.av.map((x) => x.tieng + ' (' + (x.van === 'B' ? 'bằng' : 'trắc') + ')').join(' – ')}. ${r.av.every((x) => x.van === 'B') ? L_('nghe.bao-cao.muc~21') : r.av.every((x) => x.van === 'T') ? L_('nghe.bao-cao.muc~22') : L_('nghe.bao-cao.muc~23')}`, ['Quy tắc thanh điệu tiếng Việt (bằng: không dấu, huyền; trắc: sắc, hỏi, ngã, nặng)', 'LN04 – Name Career Analysis'], 'B', ''),
        muc(L_('nghe.bao-cao.muc~24'), ['LN04 – mục V'], 'D', '')] : []),
      muc(L_('nghe.bao-cao.muc~25'), ['LN04 – mục V, XII'], 'AI', '')] });
    const ctMuc = [];
    if (r.ct) { const s = r.ct.sao; const get = (t) => s.find((x) => x.ten === t); const nha = (t) => (r.ct.nha.find((x) => x.ten === t) || {}).nha;
      ['Mặt Trời', 'Mặt Trăng', 'Sao Thủy', 'Sao Hỏa', 'Sao Mộc', 'Sao Thổ'].forEach((t) => { const x = get(t); ctMuc.push(muc(`${t} ở ${x.cung} (${x.nguyenTo}), nhà ${nha(t)} – ${VAI_SAO[t]}: ${NT[x.nguyenTo]}.`, ['TY01 – Chiêm tinh', 'astronomy-engine (tính vị trí)'], 'C', '')); });
      if (r.ct.mocMoc) ctMuc.push(muc(L_('nghe.bao-cao~6', r.ct.mocMoc.cung, r.ct.mc.cung, r.ct.mc.nguyenTo, NT[r.ct.mc.nguyenTo]), ['TY01 – Chiêm tinh', 'astronomy-engine'], 'C', ''));
      const nhaCV = [2, 6, 10].map((n) => `nhà ${n}: ${r.ct.nha.filter((x) => x.nha === n).map((x) => x.ten).join(', ') || 'trống'}`).join('; ');
      ctMuc.push(muc(L_('nghe.bao-cao~7', nhaCV), ['TY01 – Chiêm tinh', 'Whole Sign houses'], 'C', ''));
      const goc = r.ct.goc.filter((g) => /Sao Thổ|Sao Mộc|Sao Hỏa|Sao Thủy|Mặt Trời/.test(g)).slice(0, 5); if (goc.length) ctMuc.push(muc(L_('nghe.bao-cao~8', goc.join('; ')), ['TY01', 'astronomy-engine'], 'C', ''));
    } else ctMuc.push(muc(L_('nghe.bao-cao~9'), ['LN04 – mục IV.2'], 'D', ''));
    const qMuc = [muc(L_('nghe.bao-cao.q-muc', r.queBM.queChu.ten, D.Luan.yChinhHao((D.KD && D.KD(r.queBM.queChu.so) || {}).qt || '', r.queBM.queChu.so)), [SRC.KD, 'Thiệu Khang Tiết – Mai Hoa Dịch Số (KD02)'], 'B', L_('nghe.bao-cao.q-muc~2'))];
    if (r.queHoi) { const q = r.queHoi; const xh = /TỐT|thuận/i.test(q.ketCuc) && !/khắc Thể|Dụng khắc/i.test(q.theDung) ? L_('nghe.bao-cao.xh') : /Dụng khắc Thể|khắc Thể/i.test(q.theDung) ? L_('nghe.bao-cao.xh~2') : q.queBien.ten !== q.queChu.ten ? L_('nghe.bao-cao.xh~3') : L_('nghe.bao-cao.xh~4'); qMuc.push(muc(L_('nghe.bao-cao~10', q.queChu.ten, q.queBien.ten, q.haoDong, xh), [SRC.KD, 'Mai Hoa Dịch Số – thể dụng (KD02)'], 'B', L_('nghe.bao-cao~11'))); }
    P.push({ ten: L_('nghe.bao-cao.ten~11'), tom: L_('nghe.bao-cao.tom~11'), giai: r.giai, muc: [...sn.muc.slice(4), ...qMuc, ...ctMuc] });
    P.push({ ten: L_('nghe.bao-cao.ten~12'), tom: r.giai.filter((g) => g.nhan === 'nên củng cố' || g.doi).map((g) => `${g.ten} (${g.nam}): ${g.trongTam}`).join(' | ') || L_('nghe.bao-cao.tom~12'), muc: [] });
    const h = TEN_H[r.huong];
    P.push({ ten: L_('nghe.bao-cao.ten~13'), tom: `Hướng chính: ${h}${yc.hoSo?.huong ? L_('nghe.bao-cao.tom~13') : L_('nghe.bao-cao.tom~14')}.`, roadmap: [
      [L_('nghe.bao-cao.roadmap.giai-doan-1-0-12-thang'), [L_('nghe.bao-cao.roadmap.giai-doan-1-0-12-thang~2', r.knThieu.join(', ')), L_('nghe.bao-cao.roadmap.giai-doan-1-0-12-thang~3', r.knThieu.map((k) => HOC_KN[k]).join('; ')), L_('nghe.bao-cao.roadmap.giai-doan-1-0-12-thang~4'), yc.hoSo?.muc1 ? L_('nghe.bao-cao.roadmap.giai-doan-1-0-12-thang~5', yc.hoSo.muc1) : '']],
      [L_('nghe.bao-cao.roadmap.giai-doan-2-1-3-nam'), [L_('nghe.bao-cao.roadmap.giai-doan-2-1-3-nam~2', r.nhomNghe[0].ten), L_('nghe.bao-cao.roadmap.giai-doan-2-1-3-nam~3', h === 'quản lý' ? L_('nghe.bao-cao.roadmap.giai-doan-2-1-3-nam~4') : h === 'kinh doanh' ? L_('nghe.bao-cao.roadmap.giai-doan-2-1-3-nam~5') : L_('nghe.bao-cao.roadmap.giai-doan-2-1-3-nam~6') + r.nhomNghe[0].cc), L_('nghe.bao-cao.roadmap.giai-doan-2-1-3-nam~7'), `Theo vận: ${r.giai[1].trongTam}.`, yc.hoSo?.muc3 ? L_('nghe.bao-cao.roadmap.giai-doan-2-1-3-nam~8', yc.hoSo.muc3) : '']],
      [L_('nghe.bao-cao.roadmap.giai-doan-3-3-5-nam'), [L_('nghe.bao-cao.roadmap.giai-doan-3-3-5-nam~2', h === 'quản lý' ? 'quản lý' : h === 'kinh doanh' ? L_('nghe.bao-cao.roadmap.giai-doan-3-3-5-nam~3') : 'chuyên gia'), L_('nghe.bao-cao.roadmap.giai-doan-3-3-5-nam~4'), L_('nghe.bao-cao.roadmap.giai-doan-3-3-5-nam~5'), `Theo vận: ${r.giai[2].trongTam}.`, yc.hoSo?.muc5 ? L_('nghe.bao-cao.roadmap.giai-doan-3-3-5-nam~6', yc.hoSo.muc5) : '']]], muc: [] });
    P.push({ ten: L_('nghe.bao-cao.ten~14'), tom: L_('nghe.bao-cao.tom~15', r.coTraLoi ? L_('nghe.bao-cao.tom~16', r.nhomNghe[0].ten) : L_('nghe.bao-cao.tom~17'), r.nhomNghe.filter((g) => g.huyenHoc === 'ủng hộ').map((g) => g.ten).join('; ') || L_('nghe.bao-cao.tom~18')), muc: [muc(L_('nghe.bao-cao.muc~26'), ['LN04 – mục X', 'LN02 – bộ máy định hướng'], 'AI', L_('nghe.bao-cao.muc~27'))] });
    return { phan: P, thieu, r };
  }

  // ===== PHIÊN 35 (26/12/2026): ĐỊNH HƯỚNG CHO CON theo lứa tuổi =====
  // Lời luận dùng lại câu đã có trong loi_luan.js; lời riêng cho trẻ là các khóa "tre.*" (để trống thì trang ẩn). Danh sách khóa: loi luan/khoa_can_viet_phien_35.md
  const LUA = {
    'mam-non': { ten: 'Mầm non (3–6 tuổi)', tu: 3, den: 6, riasec: false },
    'tieu-hoc': { ten: 'Tiểu học (6–11 tuổi)', tu: 6, den: 11, riasec: false },
    'thcs': { ten: 'THCS (11–15 tuổi)', tu: 11, den: 15, riasec: true },
    'thpt': { ten: 'THPT (15–18 tuổi)', tu: 15, den: 18, riasec: true },
    'sinh-vien': { ten: 'Sinh viên, sắp ra trường (18–23 tuổi)', tu: 18, den: 23, riasec: true } };
  const luaTheoTuoi = (t) => (t < 6 ? 'mam-non' : t < 11 ? 'tieu-hoc' : t < 15 ? 'thcs' : t < 18 ? 'thpt' : 'sinh-vien');
  const tuoiTron = (o, nay) => nay.nam - o.nam - (nay.thang < o.thang || (nay.thang === o.thang && nay.ngay < o.ngay) ? 1 : 0);
  // Câu hỏi: [nhãn, nhóm thập thần tương ứng để đối chiếu với lá số]
  const MON = { 'tieu-hoc': ['Toán', 'Tiếng Việt', 'Tiếng Anh', 'Khoa học', 'Lịch sử và Địa lí', 'Tin học', 'Mĩ thuật', 'Âm nhạc', 'Thể dục'], thcs: ['Toán', 'Ngữ văn', 'Tiếng Anh', 'Khoa học tự nhiên', 'Lịch sử và Địa lí', 'Công nghệ', 'Tin học', 'Mĩ thuật', 'Âm nhạc', 'Thể dục'], thpt: ['Toán', 'Ngữ văn', 'Tiếng Anh', 'Vật lí', 'Hóa học', 'Sinh học', 'Lịch sử', 'Địa lí', 'Tin học', 'Công nghệ'] };
  const HOI = {
    'mam-non': { nangKhieu: ['{Con} làm tốt việc nào?', [['Hát, nhún nhảy theo nhạc', 'THUC'], ['Vẽ, tô màu, nặn', 'THUC'], ['Kể lại chuyện, nói nhiều từ mới', 'THUC'], ['Nhớ lâu, thuộc bài thơ nhanh', 'AN'], ['Xếp hình, lắp ghép', 'TAI'], ['Chạy nhảy, leo trèo khéo', 'TY'], ['Rủ bạn chơi, phân vai', 'QUAN']]], soThich: ['{Con} thích chơi gì nhất?', [['Xem sách tranh', 'AN'], ['Đóng vai', 'THUC'], ['Chơi ngoài trời', 'TY'], ['Bán hàng, nấu ăn đồ chơi', 'TAI'], ['Chơi theo luật, xếp hàng', 'QUAN']]], tinhCach: ['{Con} thường như thế nào?', [['Hay hỏi vì sao', 'AN'], ['Thích tự làm', 'TY'], ['Dễ hòa với bạn mới', 'TY'], ['Giữ nếp, thích có thứ tự', 'QUAN'], ['Hay nghĩ ra trò mới', 'THUC']]] },
    'tieu-hoc': { nangKhieu: ['{Con} nổi bật ở việc nào?', [['Vẽ, thủ công', 'THUC'], ['Hát, chơi nhạc cụ', 'THUC'], ['Kể chuyện, thuyết trình', 'THUC'], ['Đọc sách, ghi nhớ', 'AN'], ['Tính nhẩm, đố vui', 'TAI'], ['Lắp ráp, làm thí nghiệm', 'TAI'], ['Thể thao', 'TY'], ['Làm lớp trưởng, tổ trưởng', 'QUAN']]], soThich: ['Lúc rảnh {con} thích làm gì?', [['Đọc truyện, tìm hiểu điều mới', 'AN'], ['Vẽ, làm đồ thủ công', 'THUC'], ['Chơi đội nhóm', 'TY'], ['Nuôi con vật, trồng cây', 'TAI'], ['Cờ, trò chơi có luật', 'QUAN']]], tinhCach: ['{Con} thường như thế nào?', [['Tự giác làm bài', 'QUAN'], ['Tò mò, hay hỏi', 'AN'], ['Thích nói trước lớp', 'THUC'], ['Biết để dành, tính toán', 'TAI'], ['Thích làm cùng bạn', 'TY'], ['Thích tự làm một mình', 'TY']]] },
    'thcs': { nangKhieu: ['{Con} nổi bật ở việc nào?', [['Vẽ, thiết kế, quay dựng', 'THUC'], ['Viết, nói trước đám đông', 'THUC'], ['Đọc sâu, tự tìm tài liệu', 'AN'], ['Giải toán, lập trình', 'TAI'], ['Sửa đồ, làm thí nghiệm', 'TAI'], ['Thể thao', 'TY'], ['Tổ chức việc của lớp', 'QUAN']]], soThich: ['Lúc rảnh {con} thích làm gì?', [['Đọc, xem kênh kiến thức', 'AN'], ['Làm nội dung, nghệ thuật', 'THUC'], ['Chơi thể thao, đội nhóm', 'TY'], ['Bán đồ nhỏ, gây quỹ lớp', 'TAI'], ['Hoạt động Đội, câu lạc bộ', 'QUAN']]], tinhCach: ['{Con} thường như thế nào?', [['Có kế hoạch, đúng hạn', 'QUAN'], ['Suy nghĩ kỹ rồi mới làm', 'AN'], ['Thích thể hiện ý riêng', 'THUC'], ['Thực tế, thích thấy kết quả', 'TAI'], ['Trọng bạn bè', 'TY'], ['Độc lập', 'TY']]] },
    'thpt': { nangKhieu: ['{Con} mạnh ở việc nào?', [['Sáng tạo, thiết kế, viết', 'THUC'], ['Thuyết trình, tranh luận', 'THUC'], ['Nghiên cứu, đọc tài liệu', 'AN'], ['Tính toán, phân tích số liệu', 'TAI'], ['Thực hành, kỹ thuật', 'TAI'], ['Thể thao, làm việc đội nhóm', 'TY'], ['Dẫn dắt, tổ chức', 'QUAN']]], soThich: ['{Con} muốn công việc sau này có gì?', [['Được học sâu', 'AN'], ['Được sáng tạo', 'THUC'], ['Thu nhập, kết quả rõ', 'TAI'], ['Nề nếp, ổn định', 'QUAN'], ['Tự chủ, làm cùng đồng đội', 'TY']]], tinhCach: ['{Con} thường như thế nào?', [['Có kế hoạch, đúng hạn', 'QUAN'], ['Suy nghĩ kỹ rồi mới làm', 'AN'], ['Thích thể hiện ý riêng', 'THUC'], ['Thực tế', 'TAI'], ['Độc lập', 'TY']]] },
    'sinh-vien': { nangKhieu: ['{Con} đã làm tốt việc nào?', [['Sáng tạo, viết, thiết kế', 'THUC'], ['Thuyết trình, truyền đạt', 'THUC'], ['Nghiên cứu, viết báo cáo', 'AN'], ['Phân tích số liệu, tài chính', 'TAI'], ['Bán hàng, thương lượng', 'TAI'], ['Phối hợp nhóm, tình nguyện', 'TY'], ['Quản lý dự án, câu lạc bộ', 'QUAN']]], soThich: ['{Con} muốn môi trường làm việc thế nào?', [['Được đào tạo bài bản', 'AN'], ['Nhiều không gian sáng tạo', 'THUC'], ['Kết quả, thu nhập rõ', 'TAI'], ['Quy trình, ổn định', 'QUAN'], ['Tự chủ, đồng đội tốt', 'TY']]], tinhCach: ['{Con} thường như thế nào?', [['Có kế hoạch, đúng hạn', 'QUAN'], ['Thích tìm hiểu kỹ', 'AN'], ['Hay đưa ý tưởng', 'THUC'], ['Thực tế', 'TAI'], ['Độc lập', 'TY']]] } };
  const CACH_HOC = [['nhin', 'Nhìn: tranh, sơ đồ, video'], ['nghe', 'Nghe và nói: thảo luận, đọc thành tiếng'], ['lam', 'Làm: thực hành, vận động'], ['doc', 'Đọc và viết: ghi chép, tóm tắt']];
  // Tổ hợp môn xét tuyển quen dùng (dữ kiện, không phải lời luận)
  const KHOI = [['A00', ['Toán', 'Vật lí', 'Hóa học']], ['A01', ['Toán', 'Vật lí', 'Tiếng Anh']], ['B00', ['Toán', 'Hóa học', 'Sinh học']], ['C00', ['Ngữ văn', 'Lịch sử', 'Địa lí']], ['D01', ['Toán', 'Ngữ văn', 'Tiếng Anh']], ['D07', ['Toán', 'Hóa học', 'Tiếng Anh']], ['D14', ['Ngữ văn', 'Lịch sử', 'Tiếng Anh']], ['D15', ['Ngữ văn', 'Địa lí', 'Tiếng Anh']]];
  const DIEM_MON = { gioi: 2, thich: 1.5, 'ca-hai': 3, khong: -1 };
  const RIASEC_TRE = Object.fromEntries(Object.keys(RIASEC).map((k) => [k, [RIASEC[k][0], [1, 2, 3].map((i) => L_(`tre.riasec.${k.toLowerCase()}~${i}`))]]));
  const { NANG_KHIEU, NUOI, DUONG_SINH } = X;
  const kd = (s) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd').replace(/Đ/g, 'D').toLowerCase().replace(/\s+/g, '-');

  /** yc: {o (đủ giờ, namXet), hoTen, lua, ai: 'cha-me'|'con', nay:{nam,thang,ngay}, traLoi:{mon:{},nangKhieu:[],soThich:[],tinhCach:[],cachHoc,nganh}, riasec:{R:[..]}|null} */
  function theoLua(yc, D) {
    const L1 = LUA[yc.lua], tl = yc.traLoi || {}, o = yc.o; const H = HOI[yc.lua];
    const r = lap({ o, hoTen: yc.hoTen, thucTe: L1.riasec && yc.riasec ? { riasec: yc.riasec } : {}, hoSo: { chuyenNganh: tl.nganh || '' } }, D); const hs = r.hs; const P = [];
    const [n1, n2] = [hs.xep[0][0], hs.xep[1][0]]; const cd = X.chanDung(hs, D);
    let sao = hs.saoCung('Mệnh'), muon = false; if (!sao.length) { sao = hs.saoCung('Thiên Di'); muon = true; }
    const tre = (id, canCu) => { const t = L_('tre.' + id); return t ? [muc(t, canCu || [], 'AI', '')] : []; }; // khóa trống: không hiện
    const xung = (s) => (yc.lua === 'mam-non' ? s : s.replace(/(^|[^\p{L}])([Bb])é(?!\p{L})/gu, (_, t, b) => t + (b === 'B' ? 'Con' : 'con'))); // từ tiểu học gọi "con"
    // 1. thiên hướng
    P.push({ ma: 'thien-huong', ten: 'Thiên hướng tự nhiên theo lá số', tom: cd.tom, muc: [cd.muc[0], ...sao.flatMap((s) => tre('tinh-cach.' + kd(s), [SRC.TTL('Mệnh')]).map((x) => ({ ...x, nhanDinh: xung(muon ? x.nhanDinh.replace('ở cung Mệnh', '(cung Thiên Di chiếu về Mệnh)') : x.nhanDinh) }))), // Mệnh vô chính diệu: ghi đúng nơi có sao
      muc(L_('nghe.bao-cao.muc~19', r.ts.lifePath, Y_SO[r.ts.lifePath], r.ts.birthday, Y_SO[r.ts.birthday]), ['TY03 – Thần số học', 'Thần số học Pythagoras (phương pháp phổ thông)'], 'B', '')] });
    // 2. điều gia đình quan sát, đối chiếu với lá số
    const chonNhom = {}; const kQua = ['nangKhieu', 'soThich', 'tinhCach'].map((k) => { const ds = (tl[k] || []).map((i) => H[k][1][i]).filter(Boolean); ds.forEach(([, n]) => { chonNhom[n] = (chonNhom[n] || 0) + (k === 'nangKhieu' ? 2 : 1); }); return [k, ds.map((x) => x[0])]; });
    const nhomTL = Object.entries(chonNhom).sort((a, b) => b[1] - a[1]).map((x) => x[0]); const gap = nhomTL.slice(0, 2).filter((n) => n === n1 || n === n2);
    const monDs = (loai) => Object.entries(tl.mon || {}).filter(([, v]) => loai.includes(v)).map(([m]) => m);
    const thay = [['Môn học giỏi', monDs(['gioi', 'ca-hai'])], ['Môn học thích', monDs(['thich', 'ca-hai'])], ['Năng khiếu', kQua[0][1]], ['Sở thích', kQua[1][1]], ['Tính cách', kQua[2][1]], ['Cách học hợp', (CACH_HOC.find((x) => x[0] === tl.cachHoc) || []).slice(1)], ['Ngành quan tâm', tl.nganh ? [tl.nganh] : []]].filter(([, ds]) => ds.length).map(([a, ds]) => [a, ds.join('; ')]);
    P.push({ ma: 'quan-sat', ten: 'Điều gia đình và con quan sát được', tom: !thay.length ? L_('tre.quan-sat') : !nhomTL.length ? '' : gap.length ? L_('tre.quan-sat~2', gap.map((n) => NANG_KHIEU[n]).join('; ')) : L_('tre.quan-sat~3', NANG_KHIEU[nhomTL[0]], NANG_KHIEU[n1]), thay, muc: [] });
    // 3. năng khiếu: điều quan sát được đứng trước, lá số bổ sung
    const boi = [...new Set([...gap, ...nhomTL.slice(0, 1), n1, n2])].slice(0, 3);
    P.push({ ma: 'nang-khieu', ten: 'Năng khiếu nên bồi dưỡng', tom: '', muc: boi.flatMap((n) => [muc(`${NANG_KHIEU[n][0].toLocaleUpperCase('vi')}${NANG_KHIEU[n].slice(1)} (${[nhomTL.includes(n) ? 'câu trả lời' : '', n === n1 || n === n2 ? `lá số, nhóm ${TEN_NHOM[n]}` : ''].filter(Boolean).join(' và ')}).`, [nhomTL.includes(n) ? 'Câu trả lời của gia đình' : '', SRC.TBCT, SRC.TTT], nhomTL.includes(n) && (n === n1 || n === n2) ? 'B' : 'AI', ''), ...tre(`nang-khieu.${yc.lua}.${n.toLowerCase()}`)]) });
    // 4. nhóm ngành, khối
    const khoi = MON[yc.lua] && yc.lua === 'thpt' ? KHOI.map(([k, ms]) => ({ khoi: k, mon: ms.join(', '), diem: ms.reduce((a, m) => a + (DIEM_MON[(tl.mon || {})[m]] || 0), 0), tl: ms.filter((m) => (tl.mon || {})[m]).length })).sort((a, b) => b.diem - a.diem) : null;
    P.push({ ma: 'nganh', ten: yc.lua === 'thpt' ? 'Khối thi và nhóm ngành hợp' : 'Nhóm ngành để khám phá', tom: r.coTraLoi ? L_('nghe.bao-cao.tom~5', r.nhomNghe.slice(0, 3).map((g) => g.ten).join('; ')) : L1.riasec ? L_('nghe.bao-cao.tom~6') : L_('tre.nganh'), nhomNghe: L1.riasec ? r.nhomNghe : r.nhomNghe.slice(0, 5), khoi: khoi && khoi.some((k) => k.tl) ? khoi.slice(0, 5) : null, thieuKhoi: !!khoi && !khoi.some((k) => k.tl), riasec: r.coTraLoi ? r.ri : null, maHolland: r.maHolland, muc: tre('nganh.' + yc.lua) });
    // 5. ngoại khóa
    P.push({ ma: 'ngoai-khoa', ten: 'Hoạt động ngoại khóa gợi ý', tom: '', muc: [...boi.slice(0, 2).flatMap((n) => { const x = tre(`ngoai-khoa.${yc.lua}.${n.toLowerCase()}`); return x.length ? x : [muc(`Nhóm hoạt động: ${NANG_KHIEU[n]}.`, [SRC.TBCT], 'AI', '')]; }),
      muc(hs.hy.length ? L_('nc.ve-con~4', hs.hy.join(', '), hs.hy.map((h) => DUONG_SINH[h]).join('; ')) : L_('nc.ve-con~5'), [SRC.TBCT + ' (hỷ dụng)', SRC.CT], 'AI', '')] });
    // 6. cha mẹ đồng hành
    P.push({ ma: 'dong-hanh', ten: 'Cách cha mẹ đồng hành', tom: '', muc: [...sao.filter((s) => NUOI[s]).map((s) => muc(`${s}${muon ? ' (cung Thiên Di chiếu về Mệnh)' : ' ở cung Mệnh'}: ${NUOI[s]}.`, [SRC.TTL('Mệnh'), SRC.TV02], 'AI', '')), ...tre(`nuoi-day.${yc.lua}.${kd(X.HANH_CAN[hs.nc])}`), ...(tl.cachHoc ? tre('cach-hoc.' + tl.cachHoc) : []), muc(L_('nc.con-cai.muc~3'), ['LN02 – nguyên tắc luận cho trẻ'], 'AI', '')] });
    // 7. mốc đại vận, tiểu vận trong tuổi học (tuổi mụ theo sách; tuổi tròn để đối chiếu cấp học)
    const nhanGZ = (gz) => { const [c, ch] = gz.split(' '); return { nhom: NHOM[NC.thapThan(hs.nc, c)], nhan: X.vanNhan(hs, c, ch) }; };
    const daiVan = hs.rTT.daiVan.filter((v) => v.tuNam <= o.nam + 23).map((v) => ({ nam: `${v.tuNam}–${v.denNam}`, tuoi: `${Math.max(0, v.tuNam - o.nam)}–${v.denNam - o.nam}`, canChi: v.canChi, ...nhanGZ(v.canChi) })).map((v) => ({ ...v, goiY: NANG_KHIEU[v.nhom] }));
    const tv = Object.fromEntries(hs.rTT.tieuVan().map((x) => [x.nam, x.canChi])); const doiVan = new Set(hs.rTT.daiVan.map((v) => v.tuNam));
    const CAP = { 6: 'vào lớp 1', 11: 'vào lớp 6', 15: 'vào lớp 10', 18: 'tốt nghiệp THPT, chọn ngành', 22: 'tuổi thường ra trường' };
    const tungNam = []; for (let y = o.nam + L1.tu; y <= o.nam + L1.den; y++) { const ln = D.TuTru.lapLaSo({ ...o, namLuuNien: y }).luuNien[0]; const a = nhanGZ(ln.canChi); tungNam.push({ nam: y, tuoi: y - o.nam, luuNien: ln.canChi, nhan: a.nhan, tieuVan: tv[y] || '', nhanTV: tv[y] ? nhanGZ(tv[y]).nhan : '', moc: [CAP[y - o.nam] || '', doiVan.has(y) ? 'bước vào đại vận mới' : ''].filter(Boolean).join('; ') }); }
    P.push({ ma: 'moc', ten: 'Mốc đại vận, tiểu vận trong tuổi học', tom: L_('tre.moc'), daiVan, tungNam, muc: tre('moc.' + yc.lua) });
    const tuoi = yc.nay ? tuoiTron(o, yc.nay) : null;
    return { lua: L1, phan: P, r, tuoi, lech: tuoi !== null && luaTheoTuoi(tuoi) !== yc.lua ? LUA[luaTheoTuoi(tuoi)].ten : '', quaTuoi: tuoi !== null && tuoi > 23 };
  }

  // ===== LỜI KHUYÊN NGHỀ NGHIỆP cho người lớn (gọn): dùng lại câu của báo cáo 14 mục =====
  function loiKhuyen(yc, D) {
    const b = baoCao({ o: yc.o, hoTen: yc.hoTen, hoSo: {}, thucTe: {} }, D), hs = b.r.hs; const [n1, n2] = [hs.xep[0][0], hs.xep[1][0]];
    const them = (id) => { const t = L_('nghe.loi-khuyen.' + id); return t ? [muc(t, [], 'AI', '')] : []; };
    const giai = b.r.giai.map((g) => { const loai = g.doi ? 'doi' : g.nhan === 'thuận' ? 'tien' : g.nhan === 'nên củng cố' ? 'giu' : 'cho'; return { ...g, loai, nen: { doi: L_('nghe.bao-cao.xh~3'), tien: L_('nghe.bao-cao.xh'), giu: L_('nghe.bao-cao.xh~2'), cho: L_('nghe.bao-cao.xh~4') }[loai] }; });
    return { r: b.r, phan: [
      { ma: 'manh', ten: 'Điểm mạnh theo lá số', tom: b.phan[2].tom, muc: [...b.phan[2].muc, ...them('diem-manh.' + n1.toLowerCase()), ...them('diem-manh.' + n2.toLowerCase())] },
      { ma: 'thoi-diem', ten: 'Khi nào nên thay đổi, khi nào nên giữ ổn định', tom: '', giai, muc: them('thoi-diem.' + giai[0].loai) },
      { ma: 'tranh', ten: 'Việc nên tránh', tom: b.phan[3].tom, muc: [...b.phan[3].muc.map((m) => ({ ...m, hanhDong: '' })), ...them('nen-tranh.' + n1.toLowerCase()), muc(L_('nghe.bao-cao.muc~27'), ['LN04 – nguyên tắc'], 'AI', '')] }] };
  }
  return { baoCao, lap, RIASEC, KY_NANG, GIA_TRI, thanSo, amVan, Y_SO, NT, VAI_SAO, LUA, HOI, MON, CACH_HOC, RIASEC_TRE, luaTheoTuoi, tuoiTron, theoLua, loiKhuyen, kd };
});
