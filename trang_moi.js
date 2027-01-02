/* TRANG CHỦ MỚI + LỊCH VẠN NIÊN v1.0 (phiên 41, 26/12/2026). Phép tính lịch dùng chonngay.js, amlich.js, dich.js; quan hệ tuổi dùng trang_chu.js.
 * Lời luận: loi_luan.js, khóa tc41.… và tc27.… Mọi mốc "hôm nay" tính theo giờ Việt Nam (+7). Nạp sau trang_chu.js. */
(function (root, factory) {
  const M = factory(root); if (typeof module === 'object' && module.exports) module.exports = M; root.TrangMoi = M;
})(typeof self !== 'undefined' ? self : globalThis, function (g) {
  const V5 = g.EMI_V355, T = g.TrangChu, CHI = T.CHI, CAN = T.CAN, NGAY = 86400e3, mod = (a, b) => ((a % b) + b) % b;
  const THU = ['Chủ nhật', 'Thứ Hai', 'Thứ Ba', 'Thứ Tư', 'Thứ Năm', 'Thứ Sáu', 'Thứ Bảy'];
  const TEN_THANG = ['', 'tháng Giêng', 'tháng Hai', 'tháng Ba', 'tháng Tư', 'tháng Năm', 'tháng Sáu', 'tháng Bảy', 'tháng Tám', 'tháng Chín', 'tháng Mười', 'tháng Mười một', 'tháng Chạp'];
  const so = (y, m, d) => Math.round(Date.UTC(y, m - 1, d) / NGAY), tach = (n) => { const t = new Date(n * NGAY); return { y: t.getUTCFullYear(), m: t.getUTCMonth() + 1, d: t.getUTCDate(), thu: t.getUTCDay() }; };
  const bayGio = () => { const t = Date.now() + 7 * 3600e3; return { n: Math.floor(t / NGAY), gio: Math.floor((t % NGAY) / 3600e3) }; };
  const TET = so(2027, 2, 6), NAM_DAU = 1968, NAM_CUOI = 2100; // âm lịch Việt Nam của amlich.js tính từ 1968
  const ty = (s) => String(s).replace(/Tị/g, 'Tỵ'), hoa = (s) => s.charAt(0).toLocaleUpperCase('vi') + s.slice(1);

  // ---- Lịch một ngày
  const LE_DUONG = { '1/1': 'Tết Dương lịch', '30/4': 'Ngày Thống nhất', '1/5': 'Quốc tế Lao động', '2/9': 'Quốc khánh' };
  const LE_AM = { '1/1': 'Tết Nguyên Đán', '15/1': 'Rằm tháng Giêng', '10/3': 'Giỗ Tổ Hùng Vương', '5/5': 'Tết Đoan Ngọ', '15/7': 'Vu Lan', '15/8': 'Tết Trung thu', '23/12': 'Ông Công ông Táo' };
  const TIET = ['Xuân phân', 'Thanh minh', 'Cốc vũ', 'Lập hạ', 'Tiểu mãn', 'Mang chủng', 'Hạ chí', 'Tiểu thử', 'Đại thử', 'Lập thu', 'Xử thử', 'Bạch lộ', 'Thu phân', 'Hàn lộ', 'Sương giáng', 'Lập đông', 'Tiểu tuyết', 'Đại tuyết', 'Đông chí', 'Tiểu hàn', 'Đại hàn', 'Lập xuân', 'Vũ thủy', 'Kinh trập'];
  const cungTroi = (n) => Math.floor(g.Astronomy.SunPosition(new Date(n * NGAY - 7 * 3600e3)).elon / 15);
  const tietKhi = (n) => { const a = cungTroi(n), b = cungTroi(n + 1); return a === b ? '' : TIET[b]; };
  // Việc trong lịch mà chonngay.js chưa dịch: chỉ đổi chữ khi hiển thị ở trang này. Từ chưa rõ nghĩa thì không hiện.
  const DICH = { 平治道涂: 'bình trị đạo đồ (san sửa đường)', 塑绘: 'vẽ tượng, họa chân dung', 出火: 'xuất hỏa (dời bếp)', 拆卸: 'dỡ nhà cũ', 牧养: 'chăn nuôi', 除服: 'xả tang', 成服: 'thành phục (làm lễ mặc áo tang)', 移柩: 'di quan', 破屋: 'dỡ nhà cũ', 坏垣: 'đập tường', 放水: 'tháo nước', 补垣: 'bổ viên (vá tường)', 塞穴: 'lấp hang lỗ', 断蚁: 'đoạn nghĩ (trừ kiến)', 行丧: 'làm tang lễ', 问名: 'vấn danh', 造畜稠: 'làm chuồng gia súc', 谢土: 'tạ lễ đất đai', 启钻: 'cải táng', 教牛马: 'dạy trâu ngựa', 安香: 'an hương (đặt bát hương)', 挂匾: 'quải biển (treo biển)', 安碓磑: 'đặt yên cối xay', 合帐: 'kết màn may áo', 定磉: 'định tảng (đặt đá tảng)', 雕刻: 'chạm khắc', 整手足甲: 'chỉnh thủ túc giáp (cắt sửa móng tay, móng chân)',
    架马: 'dựng giá mộc', 习艺: 'học nghề', 造仓: 'làm kho', 修饰垣墙: 'sửa tường', 纳婿: 'đón rể', 造车器: 'đóng xe', 取渔: 'đánh cá', 开渠: 'khơi mương', 分居: 'ra ở riêng', 开厕: 'làm nhà vệ sinh', 筑堤: 'đắp đê', 普渡: 'cúng phổ độ', 雇佣: 'thuê người', 割蜜: 'lấy mật', 归宁: 'về thăm nhà cha mẹ', 修门: 'sửa cửa',
    // chonngay.js đã dịch sẵn hai từ này (造庙, 斋醮) nên đổi theo chữ Việt nó trả về
    'xây miếu': 'tạo miếu (xây miếu)', 'lập đàn chay': 'trai tiếu (lập đàn chay)' };
  const BO = ['việc khác không nên', 'mọi việc không nên', 'không có việc nên làm riêng'], Y_TE = ['chữa bệnh', 'trị bệnh', '针灸', '探病'];
  const locViec = (ds) => [...new Set(ds.filter((w) => !BO.includes(w) && !Y_TE.includes(w)).map((w) => DICH[w] || w).filter((w) => !/[\u3400-\u9fff]/.test(w)))];
  // can chi tháng âm lịch: tháng Giêng là Dần, can tháng Giêng theo can năm
  const ccThang = (namAm, t) => CAN[mod(mod(namAm - 4, 10) * 2 + 2 + t - 1, 10)] + ' ' + CHI[mod(t + 1, 12)];
  const ngay = (n) => { const t = tach(n), r = g.ChonNgay.ngay(t.y, t.m, t.d), am = g.AmLich.doi(t.y, t.m, t.d), cc = ty(r.canChiNgay);
    return { n, ...t, tenThu: THU[t.thu], am, cc, chi: CHI.indexOf(cc.split(' ')[1]), ccThang: ccThang(am.nam, am.thang), ccNam: T.namSinh(am.nam).cc, than: r.than, truc: r.truc, hoangDao: r.hoangDao === 'Hoàng đạo', nen: locViec(r.nen), kieng: locViec(r.kieng), khongNen: [...r.nen, ...r.kieng].includes('mọi việc không nên'), luoc: [...r.nen, ...r.kieng].some((w) => Y_TE.includes(w)) }; };
  const nhanNgay = (n) => { const t = tach(n), a = g.AmLich.doi(t.y, t.m, t.d), le = [LE_DUONG[`${t.d}/${t.m}`], !a.nhuan && LE_AM[`${a.ngay}/${a.thang}`]].filter(Boolean), tk = tietKhi(n); if (!le.length && a.ngay === 1) le.push('Mùng 1'); if (!le.length && a.ngay === 15) le.push('Rằm'); if (tk) le.push(tk); return le; };
  const gio = (x) => g.ChonNgay.gioTrongNgay(x.y, x.m, x.d).map((q) => ({ chi: ty(q.chi), khung: q.khung.replace('h–', '–'), hoangDao: q.hoangDao, than: q.than }));
  const tenAm = (x) => `${x.am.ngay === 1 ? 'Mùng 1' : x.am.ngay === 15 ? 'Rằm' : 'Ngày ' + x.am.ngay} ${TEN_THANG[x.am.thang]}${x.am.nhuan ? ' nhuận' : ''} năm ${x.ccNam}`;

  // ---- Vận tháng, vận tuần: chỉ xét quan hệ chi, dùng lại hàm của trang_chu.js
  const KD = T.KHONG_DAU, TEN_NHOM = { thuan: 'Thuận', giu: 'Nên giữ nhịp', binh: 'Bình hòa' };
  const nhomThang = (chi) => { const r = T.thangTheoTuoi(chi), co = (ds, t) => ds.some((x) => x[0] === t); return Array.from({ length: 12 }, (_, i) => (co(r.thuan, i + 1) ? 'thuan' : co(r.giu, i + 1) ? 'giu' : 'binh')); };
  let nhoThang = null; const khoangThang = () => { if (nhoThang) return nhoThang; const r = []; for (let n = TET; ; n++) { const t = tach(n), a = g.AmLich.doi(t.y, t.m, t.d); if (a.nam !== 2027) break; if (a.ngay === 1 && !a.nhuan) r[a.thang] = [n, n]; r[a.thang][1] = n; } return (nhoThang = r); };
  const thangMacDinh = (n) => { const t = tach(n), a = g.AmLich.doi(t.y, t.m, t.d); return a.nam === 2027 ? a.thang : 1; };
  const nhomNgay = (chiNgay, chiTuoi) => (chiNgay === chiTuoi ? 'trung' : T.tamHop(chiNgay, chiTuoi) || T.lucHop(chiNgay, chiTuoi) ? 'thuan' : T.xung(chiNgay, chiTuoi) ? 'giu-xung' : T.hai(chiNgay, chiTuoi) ? 'giu-hai' : 'binh-hoa');
  const soCau = (nhom) => { let k = 0; while (g.LOI_LUAN[`tc41.tuan.ngay.${nhom}.${k + 1}`]) k++; return k; };
  const thuHai = (n) => n - mod(tach(n).thu - 1, 7);
  const tuan = (n, chiTuoi) => { const dau = thuHai(n), dem = {}; return { dau, ket: mod(Math.floor((dau + 3) / 7), 3) + 1, ngay: Array.from({ length: 7 }, (_, i) => { const t = tach(dau + i), cc = ty(g.ChonNgay.ngay(t.y, t.m, t.d).canChiNgay), nhom = nhomNgay(CHI.indexOf(cc.split(' ')[1]), chiTuoi), k = (dem[nhom] = (dem[nhom] || 0) + 1); return { ...t, tenThu: THU[t.thu], cc, nhom, cau: mod(k - 1, soCau(nhom)) + 1 }; }) }; };

  // ===================== HIỂN THỊ =====================
  const $ = (i) => document.getElementById(i), esc = T.esc, L = (id, ...a) => esc(g.L_('tc41.' + id, ...a)), dm = (t) => `${t.d}/${t.m}`, dmy = (t) => `${t.d}/${t.m}/${t.y}`;
  const cauDau = (id) => { const s = g.L_('tc27.' + id).split('\n')[0], m = /^[^]*?[.!?](?=\s|$)/.exec(s); return esc(m ? m[0] : s); }, doanDau = (id) => esc(g.L_('tc27.' + id).split('\n')[0]);
  const KHOA = 'emi_nam_sinh', docNam = () => { try { const y = +localStorage.getItem(KHOA); return y >= 1900 && y <= tach(bayGio().n).y ? y : 0; } catch (e) { return 0; } }, ghiNam = (y) => { try { if (y) localStorage.setItem(KHOA, y); else localStorage.removeItem(KHOA); } catch (e) { /* trình duyệt chặn lưu: vẫn xem được trong lần này */ } };
  const chiaSe = (hash) => V5.nutGui(hash); // v3.5.5: nút "Gửi cho người nhà", phần xử lý ở v355_them.js
  const nhanDao = (x) => `<span class="tm-nhan ${x.hoangDao ? 'hd' : 'hac'}">Ngày ${x.hoangDao ? 'Hoàng đạo' : 'Hắc đạo'}</span>`;
  const chipGio = (x) => `<div class="tm-gio">${gio(x).filter((q) => q.hoangDao).map((q) => `<span><b>${q.khung}</b><small>giờ ${q.chi}</small></span>`).join('')}</div>`;
  const luoc = (x) => (x.luoc ? '<p class="ref">Đã lược các câu kiêng kỵ nặng nề về tuổi thọ, sức khỏe và sinh nở trong sách cổ.</p>' : '');
  const viec = (x, n) => { const v = (ds) => (ds.length ? esc(ds.slice(0, n).join(', ')) + (ds.length > n ? '…' : '') : '—'); return `<div class="tm-viec"><div><b class="nen">Nên làm</b>${v(x.nen)}</div><div><b class="tranh">Nên tránh</b>${v(x.kieng)}</div></div>${x.khongNen ? '<p class="ref">Lịch ghi ngày này: mọi việc không nên.</p>' : ''}${luoc(x)}`; };
  const NGUON_LICH = T.nguonSach('Hiệp Kỷ Biện Phương Thư (qua thư viện lunar-javascript)', 'Xem Ngày Tốt Xấu, tr. 14–16');
  const isoNgay = (t) => `${t.y}-${String(t.m).padStart(2, '0')}-${String(t.d).padStart(2, '0')}`;

  let el = null, el2 = null, O = {}, nay = 0, xem = 0, kieu = 'nam', giap = -1, lechTuan = 0;
  const veDem = () => (nay < TET ? L('dem-nguoc', TET - nay) : nay === TET ? L('dem-nguoc.hom-nay') : '');
  const cauThien = (soNgay) => mod(soNgay, 66) + 1; // phiên 42: cùng một ngày luôn ra cùng một câu
  const veHomNay = () => { const x = ngay(xem), k = ['hom-qua', 'hom-nay', 'ngay-mai'], i = xem - nay + 1;
    $('tm-hom-nay').innerHTML = `<div class="tm-ba" role="group">${k.map((t, j) => `<button type="button" class="ghost" data-ngay="${j - 1}" aria-pressed="${i === j}">${L('hom-nay.' + t)}</button>`).join('')}</div>${T.gioiThieu('hom-nay')}
      <div class="tm-hn"><div><div class="tm-hn-dau"><div class="tm-so"><b>${x.d}</b><small>Tháng ${x.m}</small></div><div><h2>${L('hom-nay.' + k[i])}, ${x.tenThu}</h2><p class="tm-am">Âm lịch ${x.am.ngay} tháng ${x.am.thang}${x.am.nhuan ? ' nhuận' : ''} năm ${x.ccNam}</p><p class="ref">Ngày ${x.cc} · tháng ${x.ccThang}</p></div></div>
      <p>${nhanDao(x)} <span class="ref">sao ${esc(x.than)} · trực ${esc(x.truc)}</span></p><p class="tm-nho">Giờ hoàng đạo (giờ đồng hồ)</p>${chipGio(x)}</div>
      <div>${viec(x, 6)}${NGUON_LICH}<p class="tm-hang"><a href="#lich-van-nien/${isoNgay(x)}">Xem lịch tháng →</a>${chiaSe('lich-van-nien/' + isoNgay(x))}</p></div></div><p class="tm-thien" data-thien="${cauThien(xem)}"><b>${esc(g.L_('tc42.thien.nhan'))}</b> <span>${esc(g.L_('tc42.thien.' + cauThien(xem)))}</span></p>`; };
  const nutMuc = (muc, chu, phu = '', nam = 0, gt = '') => `<a class="tm-the" href="#van-nien-2027/${muc}" data-nam="${nam || ''}" data-gt="${gt}"><b>${chu}</b>${phu ? `<span>${phu}</span>` : ''}</a>`;
  const coThe = (y) => y >= 1967 && y <= 2009, coXong = (y) => y >= 1940 && y <= 2009;
  const veNam = (mo) => { const y = docNam(); $('tm-ns').value = y || $('tm-ns').value; $('tm-quen').hidden = !y; $('tm-ns-mt').hidden = $('tm-ns-gt').hidden = !!y; if (!y) { $('tm-ns-kq').innerHTML = ''; return; }
    const s = T.namSinh(y), t = T.tet(y), sao = (gt) => T.SAO[T.saoCua(2027 - y + 1, gt)];
    $('tm-ns-kq').innerHTML = `<details${mo ? ' open' : ''}><summary>${y} – ${s.cc}, con giáp ${T.TEN_GIAP[s.chi]}, mệnh ${V5.tenMenh(s.nap)}</summary><p>${V5.MENH_LOI}${V5.MENH_KHAC[s.nap] ? ' ' + V5.MENH_KHAC[s.nap] : ''}</p>${T.nguonSach(...V5.MENH_NGUON)}${t && y > 1967 ? `<p class="ref">Người sinh trước Tết năm ${y} (trước ngày ${t[0]}/${t[1]}/${y}) thuộc tuổi ${T.namSinh(y - 1).cc}.</p>` : ''}
      <div class="tm-luoi">${coThe(y) ? nutMuc('tuoi', 'Vận năm 2027', `Tuổi ${s.cc}`, y) : nutMuc('giap-' + KD[s.chi], 'Vận năm 2027', `Tuổi ${CHI[s.chi]}`, y)}${coXong(y) ? nutMuc('xong', 'Tuổi xông đất', `Gia chủ ${s.cc}`, y) : ''}${coThe(y) ? nutMuc('sao', 'Sao hạn 2027 – Nam', 'Sao ' + sao('nam'), y, 'nam') + nutMuc('sao', 'Sao hạn 2027 – Nữ', 'Sao ' + sao('nu'), y, 'nu') : ''}${nutMuc('mau-' + { Kim: 'kim', Mộc: 'moc', Thủy: 'thuy', Hỏa: 'hoa', Thổ: 'tho' }[s.hanh], 'Màu hợp mệnh', `Mệnh ${s.hanh}`, y)}</div>${coThe(y) ? '' : '<p class="ref">Sao hạn và thẻ tuổi: từ 18 đến 60 tuổi.</p>'}${V5.cuoi('nam-sinh', 'tm-nam')}</details>`; };
  const veMua = () => { const y = docNam(), o = $('tm-mua');
    if (nay > TET) { o.innerHTML = `<h2>${L('mua.sau-tet.tieu-de')}</h2><div class="the"><p>${L('mua.sau-tet')}</p><div class="tm-luoi"><a class="tm-the" href="#chon-ngay"><b>Chọn ngày</b></a><a class="tm-the" href="#lich-van-nien"><b>Lịch vạn niên</b></a></div><p class="ref">${L('mua.chung')}</p></div>`; return; }
    o.innerHTML = `<h2>${L('tet.tieu-de')}</h2><div class="the"><p>${L('tet.mo-dau')}</p>${T.gioiThieu('tet')}<div class="tm-luoi">${nutMuc('xong', 'Tuổi xông đất', L('tet.xong-dat'), coXong(y) ? y : 0)}${nutMuc('huong', 'Hướng và giờ xuất hành', L('tet.xuat-hanh'))}${nutMuc('ngay', 'Ngày đẹp tháng Giêng', L('tet.ngay-gieng'))}${nutMuc('sao', 'Sao hạn 2027', L('tet.sao-han'), coThe(y) ? y : 0)}</div>
      <h4>Ông Công ông Táo</h4><p><b>${L('tet.ong-tao.ngay')}</b></p><p>${L('tet.ong-tao')}</p></div>
      <h2>Tin theo mùa</h2><div class="tm-doi"><div class="the"><p class="tm-khi">Đang mùa · cận Tết 2027</p><h3>Tuổi xông đất</h3><p>${cauDau('xong-dat.mo-dau')}</p><p><a href="#van-nien-2027/xong" data-nam="${coXong(y) ? y : ''}">Xem tuổi xông đất →</a></p></div><div class="the"><p class="tm-khi">Đang mùa · cận Tết 2027</p><h3>Hướng và giờ xuất hành</h3><p>${doanDau('xuat-hanh.mo-dau')}</p><p><a href="#van-nien-2027/huong">Xem hướng xuất hành →</a></p></div></div>`; };
  // lời vận tháng đã bỏ câu lặp (phiên 42, 43) đứng trước; tháng khác dùng lời gốc tc41
  // run53 (QĐ4): mọi quan hệ giữa chi tuổi và chi tháng; cặp có nhiều quan hệ thì nêu đủ. Hình, phá: ML-0059, tr. 58–59; ML-0090, tr. 14; ML-0048, tr. 92
  const HINH = ['0-3', '2-5', '2-8', '5-8', '1-10', '1-7', '7-10'], PHA = ['0-9', '3-6', '5-8', '2-11', '1-4', '7-10'], TU_HINH = [4, 6, 9, 11];
  const quanHe = (a, b) => { const k = Math.min(a, b) + '-' + Math.max(a, b); return [T.lucHop(a, b) && 'lục hợp', a !== b && T.tamHop(a, b) && 'tam hợp', T.xung(a, b) && 'xung', T.hai(a, b) && 'hại', HINH.includes(k) && 'hình', PHA.includes(k) && 'phá', a === b && 'trùng chi', a === b && TU_HINH.includes(a) && 'tự hình'].filter(Boolean); };
  const nhanQuanHe = (chi, t) => { const q = quanHe(chi, T.chiThang(t)); return q.length > 1 || ['hình', 'phá', 'trùng chi'].includes(q[0]) ? `<p class="ref" data-qh="${q.join()}">Theo sách, tháng ${CHI[T.chiThang(t)]} và tuổi ${CHI[chi]}: ${q.join(', ')}.${q[0] === 'trùng chi' ? ' ' + esc(g.L_('tc54.vt6')) : ''}</p>` : ''; };
  const loiThang = (kd, t) => { const k = `.thang.${kd}.${t}`; return esc(g.L_((['tc43', 'tc42'].find((p) => g.LOI_LUAN[p + k]) || 'tc41') + k)); };
  const nhanNhom = (k, chu) => `<span class="tm-nhan ${k === 'thuan' ? 'hd' : k.startsWith('giu') ? 'giu' : 'hac'}">${chu}</span>`;
  const veGiap = () => { el.querySelectorAll('[data-kieu]').forEach((b) => b.setAttribute('aria-pressed', b.dataset.kieu === kieu)); el.querySelectorAll('[data-giap]').forEach((b) => b.setAttribute('aria-pressed', +b.dataset.giap === giap)); const o = $('tm-giap');
    if (giap < 0) { o.innerHTML = '<p class="ref">Chọn tuổi để xem.</p>'; return; } const c = CHI[giap], kd = KD[giap], dau = `<h3>Tuổi ${c} (${T.TEN_GIAP[giap]})</h3>`;
    if (kieu === 'nam') o.innerHTML = `<div class="the">${dau}${T.thanGiap(giap)}${T.nguonSach(T.SACH.tamTai, 'Bát Trạch, tr. 55–57')}</div>`;
    else if (kieu === 'thang') { const nh = nhomThang(giap), mac = thangMacDinh(nay), kh = khoangThang();
      o.innerHTML = `<div class="the">${dau}<p>${L(`thang.${kd}.mo-dau`)}</p>${nh.map((k, i) => { const t = i + 1, [a, b] = kh[t].map(tach); return `<details class="tm-thang" data-thang="${t}" data-nhom="${k}"${t === mac ? ' open' : ''}><summary><span><b>${hoa(TEN_THANG[t])}</b> · tháng ${CHI[T.chiThang(t)]} <small>${dm(a)}–${dmy(b)}</small></span>${nhanNhom(k, TEN_NHOM[k])}</summary><p>${loiThang(kd, t)}</p>${nhanQuanHe(giap, t)}</details>`; }).join('')}${T.nguonSach(T.SACH.thang, 'hình, phá: Tam Mệnh Thông Hội, tr. 58–59; Tự Xem Vận Mệnh Theo Tứ Trụ, tr. 14; tự hình: Tử Bình – Trúc Lâm Tử (tập 1a), tr. 57; phá: Nghiên Cứu Văn Hóa Truyền Thống Dự Báo Theo Tử Bình, tr. 92; xem nhẹ phá: Trích Thiên Tủy Bình Chú, tr. 24')}</div>`; }
    else { const w = tuan(xem + 7 * lechTuan, giap), d0 = w.ngay[0], d6 = w.ngay[6];
      o.innerHTML = `<div class="the">${dau}<p>${esc(g.L_('tc43.tuan.mo-dau'))}</p><div class="tm-dieu"><button type="button" class="ghost" data-tuan="-1">Tuần trước</button><b id="tm-tuan-ten" aria-live="polite">${dm(d0)}–${dmy(d6)}</b><button type="button" class="ghost" data-tuan="1">Tuần sau</button></div>
        ${w.ngay.map((x) => `<div class="tm-ngay" data-nhom="${x.nhom}" data-cau="${x.cau}"><p><b>${x.tenThu}, ${dm(x)}</b> · ngày ${x.cc} ${nhanNhom(x.nhom, x.nhom === 'trung' ? 'Trùng chi' : x.nhom === 'thuan' ? TEN_NHOM.thuan : x.nhom === 'binh-hoa' ? TEN_NHOM.binh : TEN_NHOM.giu)}</p><p>${L(`tuan.ngay.${x.nhom}.${x.cau}`)}</p></div>`).join('')}<p class="tm-ket">${L('tuan.ket.' + w.ket)}</p><p class="dan-cuoi">${esc(g.L_('tc43.tuan.nguon'))}</p></div>`; } };
  const VIEC_LON = [['Cưới hỏi', 'Chọn ngày', 'chon-ngay', 'cưới hỏi'], ['Làm nhà', 'Chọn ngày động thổ', 'chon-ngay', 'động thổ'], ['Mua xe', 'Chọn ngày', 'chon-ngay', 'giao dịch'], ['Khai trương', 'Chọn ngày', 'chon-ngay', 'khai trương'], ['Sinh con', 'Luận sâu · gia đình', 'sinh-con', ''], ['Đặt tên', 'Luận sâu · đặt tên', 'dat-ten', '']];

  function ve(goc, o = {}) { el = goc; O = o; nay = xem = bayGio().n; const y = docNam(); giap = y ? T.namSinh(y).chi : -1; const nam = tach(nay).y;
    el.innerHTML = `<article class="tm-hero" id="tm-hero"><p class="tm-tren"><span>Mùng 1 Tết: thứ Bảy, 6/2/2027</span> <b id="tm-dem"></b></p><h2>Năm mới Đinh Mùi 2027</h2><p class="tm-phu">${T.PHU_DE}</p>
      <div class="tm-bai"><h3>Tổng quan năm Đinh Mùi 2027</h3>${T.LUU_Y}${T.doanVan('tc44.nam.mo-dau', 2)}<p class="tm-hang"><a class="tm-doc" href="#van-nien-2027">Đọc tiếp trong Vận niên 2027 →</a>${chiaSe('trang-chu')}</p></div></article>
      <form class="tm-nam" id="tm-nam" novalidate><h2>Bạn sinh năm nào?</h2><p>Gõ năm sinh để biết tên mệnh của mình và xem năm Đinh Mùi 2027 gợi điều gì, bằng lời nhẹ nhàng.</p><label for="tm-ns">${L('nam-sinh.nhan')}</label><div><input type="number" id="tm-ns" inputmode="numeric" min="1900" max="${nam}" placeholder="1990" aria-describedby="tm-ns-mt tm-ns-loi"><button type="submit">${L('nam-sinh.nut')}</button></div><p class="ref" id="tm-ns-mt">${L('nam-sinh.mo-ta')}</p><details id="tm-ns-gt"><summary>${esc(g.L_('tc44.gioi-thieu.nam-sinh.nhan'))}</summary>${T.gioiThieu('nam-sinh')}</details><p class="tm-loi" id="tm-ns-loi" role="alert"></p><div id="tm-ns-kq"></div><button type="button" class="ghost" id="tm-quen" hidden>${L('nam-sinh.quen')}</button></form>
      <div class="tm-khung" id="tm-hom-nay"></div><div class="tm-khoi" id="tm-mua"></div><div class="tm-khoi" id="tm-van-khan"></div>
      <div class="tm-khoi" id="tm-tra"><h2>Tra nhanh theo tuổi</h2>${T.gioiThieu('tra-tuoi')}<div class="tm-ba" role="group">${[['nam', 'Vận năm 2027'], ['thang', 'Vận tháng'], ['tuan', 'Vận tuần']].map(([k, t]) => `<button type="button" class="ghost" data-kieu="${k}">${t}</button>`).join('')}</div><div class="tm-12">${CHI.map((c, i) => `<button type="button" class="ghost" data-giap="${i}"><b>${T.TEN_GIAP[i]}</b></button>`).join('')}</div><div id="tm-giap"></div></div>
      <div class="tm-khoi" id="tm-viec-lon"><h2>Chuyện lớn trong đời</h2>${T.gioiThieu('viec-lon')}<div class="tm-6">${VIEC_LON.map(([t, p, d, v]) => `<a class="tm-the" href="#${d}"${v ? ` data-viec="${v}"` : ''}><span><b>${t}</b><small>${p}</small></span></a>`).join('')}</div></div>
      <div class="tm-khoi" id="tm-the-gioi"><h2>Nhìn thế giới</h2>${T.gioiThieu('the-gioi')}<div class="the"><div class="tm-3">${[['Kinh Dịch', 'dong.que-mai-hoa'], ['Tử Vi', 'dong.tu-vi'], ['Phương Tây', 'tay.moc-tinh']].map(([t, k]) => `<div><b>${t}</b><p>${cauDau('nam.' + k)}</p></div>`).join('')}</div><p>${doanDau('nam.du-kien.kinh-te')}</p><p><a href="#van-nien-2027/nam">${L('the-gioi.lien-ket')} →</a></p></div></div>`;
    $('tm-dem').innerHTML = veDem(); $('tm-dem').hidden = nay > TET; veNam(); veHomNay(); veMua(); veGiap(); if ($('tm-van-khan')) $('tm-van-khan').innerHTML = g.V351 ? g.V351.htmlVanKhan() : '';
    if (!el.dataset.nghe) { el.dataset.nghe = 1; el.addEventListener('click', bam); el.addEventListener('submit', nop); } }
  const nop = (e) => { e.preventDefault(); const y = +$('tm-ns').value, ok = Number.isInteger(y) && y >= 1900 && y <= tach(bayGio().n).y; $('tm-ns-loi').textContent = ok ? '' : g.L_('tc41.nam-sinh.loi'); $('tm-ns').setAttribute('aria-invalid', !ok); if (!ok) return; ghiNam(y); giap = T.namSinh(y).chi; veNam(true); veMua(); veGiap(); };
  const bam = (e) => { const b = e.target.closest('button,a'); if (!b) return; const d = b.dataset;
    if (b.id === 'tm-quen') { ghiNam(0); $('tm-ns').value = ''; $('tm-ns-loi').textContent = ''; giap = -1; veNam(); veMua(); veGiap(); $('tm-ns').focus(); }
    else if (d.ngay !== undefined) { xem = nay + +d.ngay; lechTuan = 0; veHomNay(); if (kieu === 'tuan') veGiap(); el.querySelector(`[data-ngay="${d.ngay}"]`).focus(); }
    else if (d.kieu) { kieu = d.kieu; lechTuan = 0; veGiap(); } else if (d.giap !== undefined) { giap = +d.giap; veGiap(); }
    else if (d.tuan) { lechTuan += +d.tuan; veGiap(); el.querySelector(`[data-tuan="${d.tuan}"]`).focus(); }
    else if (d.viec && O.chonViec) O.chonViec(d.viec);
    else if (d.nam) T.dat(+d.nam, d.gt || '');
    else if (g.V351 && (d.vkDip ?? d.vkBan ?? d.vkMo) !== undefined) { const o = $('tm-van-khan'), k = d.vkDip !== undefined ? 'dip' : d.vkBan !== undefined ? 'ban' : 'mo'; o.innerHTML = g.V351.bam(k, +(d.vkDip ?? d.vkBan ?? 0));
      if (k === 'mo' && b.getAttribute('aria-expanded') === 'true') $('vk-bai').scrollIntoView({ block: 'start' }); o.querySelector(k === 'mo' ? '[data-vk-mo]' : `[data-vk-${k}="${k === 'dip' ? d.vkDip : d.vkBan}"]`).focus({ preventScroll: true }); } };

  // ---- Lịch vạn niên
  let thang = null, chon = 0, gioQue = 0;
  function veLich(goc) { el2 = goc; const b = bayGio(); nay = nay || b.n; gioQue = b.gio; const nam = []; for (let y = NAM_DAU; y <= NAM_CUOI; y++) nam.push(`<option>${y}</option>`);
    el2.innerHTML = `<div class="tm-lich"><div class="the tm-l"><div class="tm-dieu"><button type="button" class="ghost" data-lt="-1" aria-label="Tháng trước">‹</button><div><h2 id="lv-ten" aria-live="polite"></h2><p class="ref" id="lv-am"></p></div><button type="button" class="ghost" data-lt="1" aria-label="Tháng sau">›</button></div>${T.gioiThieu('lich')}
      <div class="tm-chon"><label>Tháng<select id="lv-t">${Array.from({ length: 12 }, (_, i) => `<option value="${i + 1}">${i + 1}</option>`).join('')}</select></label><label>Năm<select id="lv-n">${nam.join('')}</select></label><button type="button" class="ghost" id="lv-nay">${L('hom-nay.hom-nay')}</button></div>
      <div class="tm-7 tm-thu" aria-hidden="true">${['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'].map((x) => `<span>${x}</span>`).join('')}</div><div class="tm-7" id="lv-luoi"></div><p class="ref tm-ct"><span><i class="hd">●</i> Ngày hoàng đạo</span><span><i>○</i> Ngày hắc đạo</span><span>Số nhỏ: ngày âm lịch</span></p>${g.PhongThuy.hoangDao()}</div>
      <div class="the" id="lv-ngay"></div>
      <div class="the tm-ca" id="lv-que"><h2>Quẻ trong ngày · Gieo quẻ</h2>${T.gioiThieu('que-ngay')}<p class="ref">${esc(g.L_('que.tu-so.luu-y'))}</p><div class="tm-chon"><label>Giờ lập quẻ<select id="lv-gio">${Array.from({ length: 24 }, (_, i) => `<option value="${i}"${i === gioQue ? ' selected' : ''}>${i}:00 – giờ ${CHI[mod(Math.floor((i + 1) / 2), 12)]}</option>`).join('')}</select></label></div><div id="lv-kq" aria-live="polite"></div></div></div>`;
    el2.addEventListener('click', (e) => { const x = e.target.closest('button'); if (!x) return; if (x.dataset.lt) doiThang(+x.dataset.lt); else if (x.id === 'lv-nay') denNgay(bayGio().n); else if (x.dataset.n) { chon = +x.dataset.n; danhDau(); veChiTiet(); } });
    for (const i of ['lv-t', 'lv-n']) $(i).addEventListener('change', () => { thang = [+$('lv-n').value, +$('lv-t').value]; chonTrong(); veThang(); });
    $('lv-gio').addEventListener('change', () => { gioQue = +$('lv-gio').value; veQue(); }); denNgay(b.n); }
  const chonTrong = () => { const h = tach(bayGio().n); chon = h.y === thang[0] && h.m === thang[1] ? so(h.y, h.m, h.d) : so(thang[0], thang[1], 1); };
  const doiThang = (k) => { const t = tach(so(thang[0], thang[1] + k, 1)); if (t.y < NAM_DAU || t.y > NAM_CUOI) return; thang = [t.y, t.m]; chonTrong(); veThang(); };
  const denNgay = (n) => { const t = tach(n); thang = [t.y, t.m]; chon = n; veThang(); };
  const danhDau = () => el2.querySelectorAll('[data-n]').forEach((x) => x.setAttribute('aria-pressed', +x.dataset.n === chon));
  function veThang() { const [y, m] = thang, a = so(y, m, 1), b = so(y, m + 1, 1), nayN = bayGio().n; $('lv-t').value = m; $('lv-n').value = y; const ds = []; for (let n = a; n < b; n++) ds.push(ngay(n));
    const p = ds[0], q = ds[ds.length - 1], ten = (x) => TEN_THANG[x.am.thang] + (x.am.nhuan ? ' nhuận' : ''); $('lv-ten').textContent = `Tháng ${m} năm ${y}`; $('lv-am').textContent = hoa(p.am.nam === q.am.nam ? (ten(p) === ten(q) ? ten(p) : `${ten(p)} – ${ten(q)}`) + ` năm ${p.ccNam}` : `${ten(p)} năm ${p.ccNam} – ${ten(q)} năm ${q.ccNam}`);
    $('lv-luoi').innerHTML = '<span></span>'.repeat(mod(p.thu - 1, 7)) + ds.map((x) => { const nh = nhanNgay(x.n); return `<button type="button" class="tm-o${x.thu === 0 ? ' cn' : ''}${x.n === nayN ? ' nay' : ''}" data-n="${x.n}" aria-label="${x.tenThu} ${dmy(x)}, âm lịch ${x.am.ngay}/${x.am.thang}, ngày ${x.hoangDao ? 'hoàng đạo' : 'hắc đạo'}${nh.length ? ', ' + nh.join(', ') : ''}"><b>${x.d}</b><small>${x.am.ngay === 1 || x.n === a ? `${x.am.ngay}/${x.am.thang}` : x.am.ngay}</small><i class="${x.hoangDao ? 'hd' : ''}">${x.hoangDao ? '●' : '○'}</i>${nh.length ? `<em>${esc(nh[0])}</em>` : ''}</button>`; }).join(''); danhDau(); veChiTiet(); }
  function veChiTiet() { const x = ngay(chon), nh = nhanNgay(chon).filter((t) => t !== 'Mùng 1' && t !== 'Rằm');
    $('lv-ngay').innerHTML = `<p class="ref">${x.tenThu}, ${dmy(x)}</p><h3>${tenAm(x)}</h3><p>Ngày ${x.cc} · tháng ${x.ccThang} · năm ${x.ccNam}</p><p>${nhanDao(x)}${nh.map((t) => ` <span class="tm-nhan le">${esc(t)}</span>`).join('')} <span class="ref">sao ${esc(x.than)} · trực ${esc(x.truc)}</span></p><p class="tm-nho">Giờ hoàng đạo (giờ đồng hồ)</p>${chipGio(x)}
      <details><summary>Xem cả 12 canh giờ</summary><div class="tm-12g">${gio(x).map((q) => `<span class="${q.hoangDao ? 'hd' : ''}"><b>${q.khung}</b> giờ ${q.chi} <small>${esc(q.than)}, ${q.hoangDao ? 'hoàng đạo' : 'hắc đạo'}</small></span>`).join('')}</div>${g.PhongThuy.tenGio()}</details>${viec(x, 99)}${NGUON_LICH}${V5.cuoi('lich', 'lich-van-nien/' + isoNgay(x))}`;
    const khan = $('lv-ngay').querySelector('.v5-cuoi a[href="#tm-van-khan"]'); if (khan) khan.setAttribute('href', '#tm-van-khan/' + isoNgay(x)); veQue(); }
  const veHinh = (nhan, ten, dong, phu) => { const q = g.QUE64.find((x) => x.ten === ten), hao = (k) => Object.values(g.Dich.QUAI).find((v) => v[0] === k)[2], v = [...hao(q.ha), ...hao(q.thuong)]; return `<div><b>${nhan}</b><div class="vach" role="img" aria-label="Hình quẻ ${esc(ten)}">${v.map((h, i) => `<i class="${h ? 'duong' : 'am'}${dong === i + 1 ? ' dg' : ''}"></i>`).reverse().join('')}</div><strong>${esc(ten)}</strong><span class="ref">${phu}</span></div>`; };
  function veQue() { const x = tach(chon), a = g.AmLich.doi(x.y, x.m, x.d), q = g.Dich.theoThoiGian({ nam: x.y, thang: x.m, ngay: x.d, gio: gioQue, phut: 0 }), k = g.KD384[q.queChu.so - 1], h = k.hao.find((z) => z.vi === q.haoDong), S = (s) => esc(g.Luan ? g.Luan.mem(s) : s), N = (s) => esc(g.Luan ? g.Luan.memNTT(k.so, s) : s), kc = g.QUE64.find((z) => z.so === q.queChu.so);
    $('lv-kq').innerHTML = `<p>Lập quẻ cho ngày ${dmy(x)}, ${gioQue}:00 (âm lịch ${a.ngay}/${a.thang}${a.nhuan ? ' nhuận' : ''} năm ${T.namSinh(a.nam).cc}, giờ ${CHI[mod(Math.floor((gioQue + 1) / 2), 12)]}).</p>
      <div class="que">${veHinh(`Quẻ chủ · quẻ số ${q.queChu.so}`, q.queChu.ten, q.haoDong, `Trên ${kc.thuong}, dưới ${kc.ha} · động hào ${q.haoDong}`)}${veHinh(`Quẻ biến · quẻ số ${q.queBien.so}`, q.queBien.ten, 0, 'hướng tới')}</div>
      <h4>Lời quẻ</h4><p>${N(k.qtN)}</p>${k.dtN ? `<p>${N(k.dtN)}</p>` : ''}${h && h.n ? `<h4>Hào động: ${esc(h.ten)}</h4><p>${N(h.n)}</p>` : ''}<p class="dan-cuoi">Nguồn: Ngô Tất Tố – Kinh Dịch, tr. ${[...new Set([k.qtTr, h && h.tr].filter(Boolean))].join(', ')}</p>
      <h4>Thể và Dụng</h4><p>Thể: ${q.the.quai} (${q.the.hanh}) · Dụng: ${q.dung.quai} (${q.dung.hanh})</p><p>${S(q.theDung)}</p><p>${S(q.ketCuc)}</p><p class="dan-cuoi">Nguồn: Quẻ Mai Hoa</p><p><a href="#gieo-que">Kinh Dịch →</a></p>`; }

  // ---- Gọi từ bộ chuyển tab của trang
  const dipTheoAm = (am) => !am ? '' : (!am.nhuan && am.thang === 12 && am.ngay === 23) ? 'ong_cong_ong_tao' : (am.ngay === 1 || am.ngay === 15) ? 'ram_mung_1' : '';
  function mo(tab, duoi) { if (tab === 'trang-chu' && el && bayGio().n !== nay) ve(el, O);
    if (tab === 'trang-chu') { const m = /^(\d{4})-(\d{1,2})-(\d{1,2})$/.exec(duoi || ''), key = m && dipTheoAm(g.AmLich.doi(+m[1], +m[2], +m[3])); if (key && g.V351 && g.V351.chonDipKhoa && $('tm-van-khan')) $('tm-van-khan').innerHTML = g.V351.chonDipKhoa(key); }
    if (tab === 'lich-van-nien') { const goc = $('lich-van-nien'); if (!el2) veLich(goc); const m = /^(\d{4})-(\d{1,2})(?:-(\d{1,2}))?$/.exec(duoi || ''); if (m && +m[1] >= NAM_DAU && +m[1] <= NAM_CUOI && +m[2] >= 1 && +m[2] <= 12) { const n = so(+m[1], +m[2], +(m[3] || 1)); if (tach(n).m === +m[2]) denNgay(n); } } }
  function veDau(d, chan) { d.innerHTML = `<p class="tm-kh"><b>${L('dau.khau-hieu')}</b></p><p class="tm-nghia">${L('dau.khau-hieu-nghia')}</p><p class="tm-gt">${L('dau.gioi-thieu')}</p>`; chan.textContent = g.L_('tc41.chan-trang') + ' · v3.5.8';
    // chân trang cố định nằm ngay trên thanh tab dưới, kể cả khi chữ tab xuống dòng hoặc máy phóng to chữ
    const nav = document.querySelector('nav'), do_ = () => { document.documentElement.style.setProperty('--cao-nav', nav.offsetHeight + 'px'); }; new ResizeObserver(do_).observe(nav); do_(); }
  return { quanHe, ve, mo, veDau, ngay, nhanNgay, tietKhi, nhomThang, nhomNgay, tuan, khoangThang, thangMacDinh, bayGio, so, tach, cauThien, DICH };
});
